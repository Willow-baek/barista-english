(() => {
  'use strict';
  const assets = 'assets/docket-cups/';
  const cups = [
    { id: 'ta4', group: 'takeaway', label: 'Mini · 4oz', image: 'paper.png', height: 80, width: 70 },
    { id: 'ta6', group: 'takeaway', label: '6oz', image: 'paper.png', height: 98, width: 82 },
    { id: 'ta8', group: 'takeaway', size: 'Small', image: 'paper.png', height: 116, width: 90 },
    { id: 'ta12', group: 'takeaway', size: 'Medium', image: 'paper.png', height: 144, width: 105 },
    { id: 'ta16', group: 'takeaway', size: 'Large', image: 'paper.png', height: 170, width: 116 },
    { id: 'espresso', group: 'dine', label: 'Espresso cup · Small', image: 'ceramic.png', height: 76, width: 86 },
    { id: 'espresso-large', group: 'dine', label: 'Espresso cup · Large', image: 'ceramic.png', height: 98, width: 110 },
    { id: 'piccolo', group: 'dine', label: 'Piccolo glass · 4oz', image: 'glass.png', height: 92, width: 74 },
    { id: 'latte', group: 'dine', label: 'Latte glass · Small', image: 'glass.png', height: 122, width: 82 },
    { id: 'latte-medium', group: 'dine', label: 'Latte glass · Medium', image: 'glass.png', height: 148, width: 100 },
    { id: 'ceramic', group: 'dine', label: 'Flat white cup · Small', image: 'ceramic.png', height: 110, width: 124 },
    { id: 'cappuccino', group: 'dine', label: 'Cappuccino cup', image: 'ceramic.png', height: 140, width: 158 },
    { id: 'mug', group: 'dine', label: 'Mug · Large', image: 'mug.png', height: 174, width: 174 },
    { id: 'own', group: 'own', label: 'Own / Keep Cup', image: 'own.png', height: 140, width: 100 }
  ];
  const nameSchemes = {
    sml: ['Small', 'Medium', 'Large'], rlg: ['Regular', 'Large', 'Grande'], srl: ['Small', 'Regular', 'Large']
  };
  const oz = { Small: 8, Medium: 12, Large: 16 };
  let scheme = 'sml';
  try { scheme = localStorage.getItem('docketSizeNames') || 'sml'; } catch (_) {}
  if (!nameSchemes[scheme]) scheme = 'sml';
  let api, selectedTicket = null, selectedItem = null, selectedCup = null, nextCupId = 0, group = 'takeaway', dragId = null;
  const placements = new Map();
  const statuses = new Map();
  const revealedAnswers = new Set();
  const completedItems = new Set();
  const escape = text => String(text).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const sizeName = size => nameSchemes[scheme][['Small', 'Medium', 'Large'].indexOf(size)] || size;
  const cupLabel = cup => cup.size ? sizeName(cup.size) + ' · ' + oz[cup.size] + 'oz' : cup.label;
  function expectedCup(ticket, item) {
    if (item.cupRequest === 'Own cup') return 'own';
    const takeaway = item.cupRequest === 'T/A cup' || (!item.cupRequest && ticket.service === 'Takeaway');
    if (takeaway) {
      if (['espresso', 'sm', 'piccolo', 'baby', 'doppio'].includes(item.type.id)) return 'ta4';
      if (['magic', 'lm'].includes(item.type.id)) return 'ta6';
      return { Small: 'ta8', Medium: 'ta12', Large: 'ta16' }[item.size];
    }
    if (item.size === 'Large' || item.cupRequest === 'Mug') return 'mug';
    if (item.type.id === 'lb' && item.size === 'Small') return 'ceramic';
    if (['espresso', 'doppio', 'sm'].includes(item.type.id)) return 'espresso';
    if (['lm', 'baby'].includes(item.type.id)) return 'espresso-large';
    if (item.type.id === 'piccolo') return 'piccolo';
    if (item.type.id === 'cap') return 'cappuccino';
    if (item.type.id === 'fw' || item.cupRequest === 'Ceramic cup') return item.size === 'Medium' ? 'cappuccino' : 'ceramic';
    if (['hc', 'mocha'].includes(item.type.id)) return 'mug';
    return item.size === 'Medium' ? 'latte-medium' : 'latte';
  }
  function normalizeMark(value) {
    const aliases = { DE: 'DC', DEF: 'DC', DECAF: 'DC', ZY: 'LF', AL: 'A', SY: 'Y', S: 'Y', OT: 'O', X1: 'XS', F: 'FW', CAP: 'C', CHAI: 'CH', MAG: 'MAGIC', PIC: 'P', MT: 'MAT', '=': '1=', '!!': 'XH', HOT: 'XH' };
    return [...new Set(value.toUpperCase().split(/[\s/,;+]+/).filter(Boolean).map(token => aliases[token] || token))].sort().join('|');
  }
  function itemSize(ticket, item) {
    if (item.size === 'Small' && ['espresso', 'sm', 'piccolo', 'baby', 'doppio', 'magic', 'lm'].includes(item.type.id)) return '';
    return sizeName(item.size);
  }
  function current() {
    const ticket = api.getTickets().find(t => t.id === selectedTicket);
    return { ticket, item: ticket?.items.find(i => i.id === selectedItem) };
  }
  function completedCount(ticket) { return ticket.items.filter(item => completedItems.has(item.id)).length; }
  function progressText(ticket) {
    const count = completedCount(ticket);
    return count + ' / ' + ticket.items.length + '잔 준비 완료' + (count < ticket.items.length ? ' · 남은 ' + (ticket.items.length - count) + '잔' : '');
  }
  function picture(cup, className = '') {
    if (cup.group === 'takeaway') className += ' paper-cup';
    return '<img class="' + className + '" src="' + assets + cup.image + '" alt="' + escape(cupLabel(cup)) + '" draggable="false" style="width:' + cup.width + 'px;height:' + cup.height + 'px">';
  }
  function needsDoubleCup(ticket, item) {
    return item.type.id === 'lb' && expectedCup(ticket, item).startsWith('ta');
  }
  function renderDockets() {
    const host = document.querySelector('[data-rush-dockets]');
    host.style.setProperty('--docket-count', api.getTickets().length);
    host.innerHTML = api.getTickets().map(ticket => '<article class="rush-docket' + (ticket.id === selectedTicket ? ' selected' : '') + '" data-ticket-id="' + ticket.id + '" draggable="true">' +
      '<div class="docket-grip"><button type="button" data-grip="' + ticket.id + '" aria-label="Order ' + (ticket.printed + 1) + ' 순서 이동" title="순서 이동">⠿</button><span>ORDER #' + (ticket.printed + 1) + '</span></div>' +
      '<div class="rush-ticket-name">' + escape(api.label(ticket)) + '</div><div class="rush-ticket-service">' + ticket.service + '</div>' +
      (ticket.table && ticket.name ? '<div class="docket-table">Table ' + ticket.table + '</div>' : '') +
      '<div class="docket-progress">' + escape(progressText(ticket)) + '</div>' +
      ticket.items.filter(item => item.quantity !== 0).map(item => '<button type="button" class="docket-drink' + (item.id === selectedItem ? ' active' : '') + '" data-drink="' + item.id + '"><strong>' + (item.quantity || 1) + ' × ' + escape(item.type.name) + '</strong><span>' + escape(itemSize(ticket, item)) + '</span><span>' + escape(api.options(item)) + '</span></button>').join('') +
      '</article>').join('');
  }
  function renderWorkbench() {
    const { ticket } = current();
    if (!ticket) return;
    const host = document.getElementById('docketWorkbench');
    host.innerHTML = '<div class="cup-station-head"><strong>' + escape(api.label(ticket)) + '</strong><div class="cup-groups" role="group" aria-label="컵 종류">' +
      [['takeaway','Takeaway'],['dine','Dine-in'],['own','Own cup']].map(([id, label]) => '<button type="button" data-cup-group="' + id + '" aria-pressed="' + (group === id) + '">' + label + '</button>').join('') + '</div></div>' +
      '<div class="cup-palette" data-palette-group="' + group + '">' + cups.filter(cup => cup.group === group).map(cup => '<button type="button" class="cup-pick" data-pick-cup="' + cup.id + '" title="' + escape(cupLabel(cup)) + '"><span class="cup-palette-image">' + picture(cup) + '</span><span>' + escape(cupLabel(cup)) + '</span></button>').join('') + '</div>' +
      '<div class="cup-counter">' + [...placements].filter(([, placement]) => placement.ticketId === ticket.id).map(([id, placement]) => {
        const cup = cups.find(c => c.id === placement.cup);
        return '<div class="cup-place' + (selectedCup === id ? ' active' : '') + '" data-place="' + id + '">' +
          '<div class="cup-on-counter' + (placement.doubleCup ? ' double-cup' : '') + (cup.group === 'own' ? ' has-note' : '') + '">' + (placement.doubleCup ? picture(cup, 'outer-cup') : '') + picture(cup) +
          (cup.group === 'takeaway' ? '<textarea class="cup-handwriting"' + (placement.completedItem ? ' readonly' : '') + ' style="width:' + Math.round(cup.width * .64) + 'px;height:' + Math.round(cup.height * .54) + 'px;bottom:' + Math.round(cup.height * .09) + 'px;font-size:' + (cup.height < 116 ? 11 : 14) + 'px" data-mark-item="' + id + '" aria-label="컵 약어" spellcheck="false">' + escape(placement.marking || '') + '</textarea>' : '') +
          (cup.group === 'own' ? '<label class="keep-cup-note">메모<textarea data-mark-item="' + id + '" aria-label="Keep Cup 메모 약어" spellcheck="false"' + (placement.completedItem ? ' readonly' : '') + '>' + escape(placement.marking || '') + '</textarea></label>' : '') + '</div>' +
          '<div class="placed-cup-label">' + escape(cupLabel(cup)) + '<button type="button" class="cup-remove" data-remove-cup="' + id + '" title="컵 치우기" aria-label="컵 치우기">×</button></div>' +
          (cup.group === 'takeaway' ? '<button type="button" class="cup-double-toggle" data-double-cup="' + id + '" aria-pressed="' + Boolean(placement.doubleCup) + '"' + (placement.completedItem ? ' disabled' : '') + '>' + (placement.doubleCup ? '겹친 컵 2개' : '컵 하나 더 겹치기') + '</button>' : '') +
          '<div class="cup-status" data-status="' + id + '">' + escape(placement.completedItem ? '준비 완료' : statuses.get(id) || '') + '</div></div>';
      }).join('') + '</div><div class="cup-stage-actions"><button type="button" data-check-cups>준비 확인</button><button type="button" data-reveal-cups aria-expanded="' + revealedAnswers.has(ticket.id) + '" aria-controls="cupHints">' + (revealedAnswers.has(ticket.id) ? '힌트 숨기기' : '힌트 보기') + '</button><button type="button" data-clear-cups>컵 치우기</button>' + (completedCount(ticket) === ticket.items.length ? '<button type="button" data-next-docket>다음 도켓</button>' : '') + '</div><div class="cup-round-status">' + escape(progressText(ticket)) + '</div>' + renderHints(ticket);
  }
  function renderHints(ticket) {
    const item = ticket.items.find(item => item.id === selectedItem);
    const cup = item && cups.find(candidate => candidate.id === expectedCup(ticket, item));
    return '<div id="cupHints" class="cup-answers"' + (revealedAnswers.has(ticket.id) ? '' : ' hidden') + '><label class="cup-hint-picker">메뉴 <select data-hint-item><option value="">선택</option>' +
      ticket.items.filter(item => item.quantity !== 0).map(item => '<option value="' + item.id + '"' + (item.id === selectedItem ? ' selected' : '') + '>' + escape(item.type.name + ' · ' + api.options(item)) + '</option>').join('') + '</select></label>' +
      (item ? '<ul><li><strong>' + escape(item.type.name) + '</strong><span>' + escape(cupLabel(cup)) + (needsDoubleCup(ticket, item) ? ' · 같은 크기 컵 2개 겹치기' : '') + '</span><code>' + escape(cup.group === 'dine' ? '컵 마킹 없음' : ['espresso', 'doppio'].includes(item.type.id) ? '마킹 생략 가능' : (cup.group === 'own' ? '메모지: ' : '') + api.marking(item).join(' / ')) + '</code></li></ul>' : '') + '</div>';
  }
  function render() {
    if (!api || !api.getTickets().length) return;
    if (!api.getTickets().some(ticket => ticket.id === selectedTicket)) {
      const earliest = api.getTickets().reduce((first, ticket) => ticket.printed < first.printed ? ticket : first);
      selectedTicket = earliest.id;
      selectedItem = null; selectedCup = null;
      placements.clear(); statuses.clear(); revealedAnswers.clear(); completedItems.clear();
    }
    renderDockets(); renderWorkbench();
  }
  function moveTicket(id, target, before) {
    const ids = api.getTickets().map(ticket => ticket.id);
    if (id === target || !ids.includes(id) || !ids.includes(target)) return;
    ids.splice(ids.indexOf(id), 1);
    ids.splice(ids.indexOf(target) + (before ? 0 : 1), 0, id);
    api.reorder(ids); renderDockets();
  }
  function selectItem(id) {
    const ticket = api.getTickets().find(ticket => ticket.items.some(item => item.id === id));
    if (!ticket) return;
    selectedTicket = ticket.id; selectedItem = id; render();
  }
  function checkCups() {
    const { ticket } = current();
    const prepared = [...placements].filter(([, placement]) => placement.ticketId === ticket.id && !placement.completedItem);
    const owners = new Map();
    function match(index, seen) {
      const placement = prepared[index][1];
      for (const item of ticket.items) {
        if (completedItems.has(item.id) || seen.has(item.id) || placement.cup !== expectedCup(ticket, item)) continue;
        if (needsDoubleCup(ticket, item) && !placement.doubleCup) continue;
        const markingRequired = placement.cup.startsWith('ta') || placement.cup === 'own';
        const blankAllowed = ['espresso','doppio'].includes(item.type.id) && !placement.marking.trim();
        if (markingRequired && !blankAllowed && normalizeMark(placement.marking) !== normalizeMark(api.marking(item).join(' '))) continue;
        seen.add(item.id);
        if (!owners.has(item.id) || match(owners.get(item.id), seen)) { owners.set(item.id, index); return true; }
      }
      return false;
    }
    prepared.forEach((_, index) => match(index, new Set()));
    owners.forEach((index, itemId) => {
      completedItems.add(itemId);
      prepared[index][1].completedItem = itemId;
    });
    const matched = new Set(owners.values());
    prepared.forEach(([id], index) => {
      statuses.set(id, matched.has(index) ? '준비 완료' : '컵 크기·겹치기·마킹·중복을 확인하세요.');
    });
    renderDockets(); renderWorkbench();
  }
  function setup(options) {
    api = options;
    const nav = document.querySelector('nav');
    if (nav && typeof ResizeObserver !== 'undefined') {
      const updateOffsets = () => {
        document.documentElement.style.setProperty('--docket-nav-height', nav.getBoundingClientRect().height + 'px');
        document.documentElement.style.setProperty('--docket-rail-height', document.querySelector('[data-rush-dockets]').getBoundingClientRect().height + 'px');
      };
      const observer = new ResizeObserver(updateOffsets);
      observer.observe(nav); observer.observe(document.querySelector('[data-rush-dockets]'));
      updateOffsets();
    }
    document.querySelectorAll('[name="docket-size-names"]').forEach(input => {
      input.checked = input.value === scheme;
      input.addEventListener('change', () => {
        scheme = input.value;
        try { localStorage.setItem('docketSizeNames', scheme); } catch (_) {}
        statuses.clear(); render();
      });
    });
    const host = document.querySelector('[data-rush-dockets]');
    host.addEventListener('click', event => {
      const item = event.target.closest('[data-drink]');
      if (item) selectItem(item.dataset.drink);
    });
    host.addEventListener('dragstart', event => {
      const ticket = event.target.closest('[data-ticket-id]');
      if (!ticket) return;
      dragId = ticket.dataset.ticketId;
      event.dataTransfer.setData('text/plain', dragId);
      event.dataTransfer.effectAllowed = 'move';
      ticket.classList.add('dragging');
    });
    host.addEventListener('dragover', event => {
      if (!dragId) return;
      event.preventDefault(); event.dataTransfer.dropEffect = 'move';
      host.querySelectorAll('.drop-target').forEach(node => node.classList.remove('drop-target'));
      event.target.closest('[data-ticket-id]')?.classList.add('drop-target');
    });
    host.addEventListener('drop', event => {
      event.preventDefault();
      const target = event.target.closest('[data-ticket-id]');
      if (target && dragId) {
        const rect = target.getBoundingClientRect();
        moveTicket(dragId, target.dataset.ticketId, event.clientX < rect.left + rect.width / 2);
      }
      dragId = null;
    });
    host.addEventListener('dragend', () => {
      dragId = null;
      host.querySelectorAll('.dragging,.drop-target').forEach(node => node.classList.remove('dragging','drop-target'));
    });
    host.addEventListener('keydown', event => {
      const handle = event.target.closest('[data-grip]');
      if (!handle || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const tickets = api.getTickets();
      const index = tickets.findIndex(ticket => ticket.id === handle.dataset.grip);
      const next = index + (event.key === 'ArrowLeft' ? -1 : 1);
      if (tickets[next]) { moveTicket(handle.dataset.grip, tickets[next].id, next < index); host.querySelector('[data-grip="' + handle.dataset.grip + '"]')?.focus(); }
    });
    let touchDrag = null, touchStart = null;
    host.addEventListener('pointerdown', event => {
      const handle = event.target.closest('[data-grip]');
      if (event.pointerType === 'mouse' || !handle) return;
      touchDrag = handle.dataset.grip;
      touchStart = { x: event.clientX, y: event.clientY };
      handle.setPointerCapture(event.pointerId);
      handle.closest('article').classList.add('dragging');
    });
    host.addEventListener('pointermove', event => {
      if (!touchDrag) return;
      const node = host.querySelector('[data-ticket-id="' + touchDrag + '"]');
      node.style.transform = 'translate(' + (event.clientX - touchStart.x) + 'px,' + (event.clientY - touchStart.y) + 'px) rotate(-2deg)';
      node.style.pointerEvents = 'none';
      node.style.zIndex = '2';
    });
    host.addEventListener('pointerup', event => {
      if (!touchDrag) return;
      const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-ticket-id]');
      if (target) moveTicket(touchDrag, target.dataset.ticketId, event.clientX < target.getBoundingClientRect().left + target.offsetWidth / 2);
      touchDrag = null; renderDockets();
    });
    host.addEventListener('pointercancel', () => { touchDrag = null; renderDockets(); });
    const workbench = document.getElementById('docketWorkbench');
    workbench.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.cupGroup) { group = button.dataset.cupGroup; renderWorkbench(); }
      if (button.dataset.selectItem) selectItem(button.dataset.selectItem);
      if (button.dataset.pickCup) {
        selectedCup = 'placed-cup-' + (++nextCupId);
        placements.set(selectedCup, { ticketId: selectedTicket, cup: button.dataset.pickCup, marking: '' });
        statuses.delete('summary-' + selectedTicket); renderWorkbench();
        workbench.querySelector('[data-mark-item="' + selectedCup + '"]')?.focus();
      }
      if (button.dataset.removeCup) { placements.delete(button.dataset.removeCup); statuses.delete(button.dataset.removeCup); statuses.delete('summary-' + selectedTicket); renderWorkbench(); }
      if (button.dataset.doubleCup) {
        const placement = placements.get(button.dataset.doubleCup);
        if (placement && !placement.completedItem) {
          placement.doubleCup = !placement.doubleCup;
          statuses.delete(button.dataset.doubleCup); renderWorkbench();
        }
      }
      if (button.hasAttribute('data-check-cups')) checkCups();
      if (button.hasAttribute('data-next-docket')) {
        const next = [...api.getTickets()].reverse().find(ticket => completedCount(ticket) < ticket.items.length);
        if (next) { selectedTicket = next.id; selectedItem = null; selectedCup = null; render(); }
      }
      if (button.hasAttribute('data-reveal-cups')) {
        if (revealedAnswers.has(selectedTicket)) revealedAnswers.delete(selectedTicket);
        else revealedAnswers.add(selectedTicket);
        renderWorkbench();
      }
      if (button.hasAttribute('data-clear-cups')) { [...placements].filter(([, placement]) => placement.ticketId === selectedTicket).forEach(([id]) => { placements.delete(id); statuses.delete(id); }); statuses.delete('summary-' + selectedTicket); renderWorkbench(); }
    });
    workbench.addEventListener('input', event => {
      const id = event.target.dataset.markItem;
      if (id && placements.has(id) && !placements.get(id).completedItem) { placements.get(id).marking = event.target.value; statuses.delete(id); workbench.querySelector('[data-status="' + id + '"]').textContent = ''; }
    });
    workbench.addEventListener('change', event => {
      if (event.target.hasAttribute('data-hint-item')) { selectedItem = event.target.value || null; renderDockets(); renderWorkbench(); }
    });
  }
  window.DocketPractice = { setup, render, expectedCup, normalizeMark, sizeName };
})();
