(() => {
  const sections = [
    { title: '카페에 들어가서 채용 여부 묻기', lines: [
      ['Me', 'Hi!'],
      ['Me', "How's it going?"],
      ['Me', "I was just wondering if you're hiring any baristas at the moment."],
      ['Staff', 'Are you looking for a job?'],
      ['Me', 'Yeah!'],
      ['Me', 'I actually brought my CV with me.'],
    ] },
    { title: '매니저가 있는지 물어보기', lines: [
      ['Me', 'Is your manager around by any chance?'],
      ['Staff', "Sorry, the manager isn't here today."],
      ['Me', 'No worries!'],
      ['Me', 'When would be a good time to come back?'],
    ] },
    { title: '바리스타 경력 소개하기', lines: [
      ['Manager', 'Do you have any barista experience?'],
      ['Me', 'Yes!'],
      ['Me', "I've worked as a barista in both Korea and Australia."],
      ['Me', 'I used to work at a busy campus café in Brisbane.'],
      ['Me', "I'm quite used to making coffee in a fast-paced environment."],
      ['Me', "I've worked in busy cafés before, so I'm used to working under pressure.", 'me-35'],
      ['Me', 'I can pull shots back to back and steam milk for multiple coffees at once.', 'me-36'],
      ['Me', 'I can split the milk and pour efficiently.', 'me-37'],
    ] },
    { title: '커피 머신 경험 이야기하기', lines: [
      ['Me', "Oh, you're using a La Marzocco!"],
      ['Me', "I'm actually quite familiar with that machine."],
      ['Me', "I've also worked with Slayer and Synesso machines before."],
    ] },
    { title: '바리스타 기술 설명하기', lines: [
      ['Manager', 'Are you comfortable dialling in grinders and doing latte art?'],
      ['Me', 'Absolutely!'],
      ['Me', "I'm comfortable dialling in grinders, texturing milk, and doing latte art."],
      ['Me', "I'm also used to keeping the coffee quality consistent, even during busy rushes."],
    ] },
    { title: '현재 채용 중이 아니라고 할 때', lines: [
      ['Staff', "Sorry, we're not hiring at the moment."],
      ['Me', 'Oh, no worries at all!'],
      ['Me', 'Would it be alright if I left my CV with you anyway?'],
      ['Me', 'Just in case something comes up.'],
      ['Me', "I'd be happy to come in for a trial if you ever need someone."],
    ] },
    { title: '이메일로 이력서를 보내라고 할 때', lines: [
      ['Staff', 'You can send your CV to us by email.'],
      ['Me', 'Sure!'],
      ['Me', 'Is there a specific email address I should send my CV to?'],
    ] },
    { title: '희망 근무 시간 이야기하기', lines: [
      ['Manager', 'How many hours are you looking for?'],
      ['Me', "I'm looking for around 30 hours a week."],
      ['Me', "I'm happy to discuss the roster."],
      ['Me', 'How many hours would I get per week?'],
    ] },
    { title: '비자 및 근무 시작일 이야기하기', lines: [
      ['Manager', 'What kind of visa are you on?'],
      ['Me', "I'm on a working holiday visa."],
      ['Manager', 'When are you available to start?'],
      ['Me', "I'm available to start straight away."],
    ] },
    { title: '트라이얼 제안받았을 때', lines: [
      ['Manager', 'Would you be available to come in for a trial?'],
      ['Me', 'Absolutely!'],
      ['Me', 'What day and time would work best for you?'],
      ['Manager', 'How about tomorrow morning?'],
      ['Me', 'That would be great!'],
    ] },
    { title: '대화 마무리하기', lines: [
      ['Me', 'Thanks so much for your time!'],
      ['Me', 'Have a lovely day!'],
    ] },
  ];

  const koreanByEnglish = {
    'Hi!': '안녕하세요!',
    "How's it going?": '잘 지내세요?',
    "I was just wondering if you're hiring any baristas at the moment.": '혹시 지금 바리스타를 채용하고 계신지 여쭤봐도 될까요?',
    'Are you looking for a job?': '일자리를 찾고 계신가요?',
    'Yeah!': '네!',
    'I actually brought my CV with me.': '사실 이력서를 가지고 왔어요.',
    'Is your manager around by any chance?': '혹시 매니저님 계신가요?',
    "Sorry, the manager isn't here today.": '죄송하지만 오늘은 매니저가 안 계세요.',
    'No worries!': '괜찮아요!',
    'When would be a good time to come back?': '언제 다시 오면 좋을까요?',
    'Do you have any barista experience?': '바리스타 경력이 있나요?',
    'Yes!': '네!',
    "I've worked as a barista in both Korea and Australia.": '한국과 호주에서 바리스타로 일한 적이 있어요.',
    'I used to work at a busy campus café in Brisbane.': '브리즈번의 바쁜 캠퍼스 카페에서 일했었어요.',
    "I'm quite used to making coffee in a fast-paced environment.": '빠르게 돌아가는 환경에서 커피 만드는 데 익숙해요.',
    "I've worked in busy cafés before, so I'm used to working under pressure.": '바쁜 카페에서 일해봐서 압박 속에서 일하는 데 익숙해요.',
    'I can pull shots back to back and steam milk for multiple coffees at once.': '샷을 연달아 추출하고 여러 잔의 우유를 한 번에 스티밍할 수 있어요.',
    'I can split the milk and pour efficiently.': '우유를 나눠서 효율적으로 부을 수 있어요.',
    "Oh, you're using a La Marzocco!": '오, 라 마르조코를 사용하시네요!',
    "I'm actually quite familiar with that machine.": '사실 그 머신에 꽤 익숙해요.',
    "I've also worked with Slayer and Synesso machines before.": '슬레이어와 시네소 머신도 사용해봤어요.',
    'Are you comfortable dialling in grinders and doing latte art?': '그라인더 세팅과 라테 아트에 익숙한가요?',
    'Absolutely!': '물론이죠!',
    "I'm comfortable dialling in grinders, texturing milk, and doing latte art.": '그라인더 세팅, 우유 스티밍, 라테 아트를 자신 있게 할 수 있어요.',
    "I'm also used to keeping the coffee quality consistent, even during busy rushes.": '바쁜 시간에도 커피 품질을 일정하게 유지하는 데 익숙해요.',
    "Sorry, we're not hiring at the moment.": '죄송하지만 지금은 채용하고 있지 않아요.',
    'Oh, no worries at all!': '아, 괜찮아요!',
    'Would it be alright if I left my CV with you anyway?': '그래도 이력서를 맡겨도 될까요?',
    'Just in case something comes up.': '혹시 나중에 자리가 날 수도 있으니까요.',
    "I'd be happy to come in for a trial if you ever need someone.": '나중에 사람이 필요하시면 트라이얼에도 기꺼이 올게요.',
    'You can send your CV to us by email.': '이력서를 이메일로 보내주시면 돼요.',
    'Sure!': '물론이죠!',
    'Is there a specific email address I should send my CV to?': '이력서를 보낼 이메일 주소가 따로 있을까요?',
    'How many hours are you looking for?': '일주일에 몇 시간 정도 일하고 싶으세요?',
    "I'm looking for around 30 hours a week.": '일주일에 30시간 정도 일하고 싶어요.',
    "I'm happy to discuss the roster.": '근무표는 상의할 수 있어요.',
    'How many hours would I get per week?': '일주일에 몇 시간 정도 일하게 될까요?',
    'What kind of visa are you on?': '어떤 비자로 계신가요?',
    "I'm on a working holiday visa.": '워킹홀리데이 비자예요.',
    'When are you available to start?': '언제부터 일할 수 있나요?',
    "I'm available to start straight away.": '바로 시작할 수 있어요.',
    'Would you be available to come in for a trial?': '트라이얼을 하러 올 수 있나요?',
    'What day and time would work best for you?': '언제 오면 가장 좋을까요?',
    'How about tomorrow morning?': '내일 아침은 어때요?',
    'That would be great!': '좋아요!',
    'Thanks so much for your time!': '시간 내주셔서 정말 감사합니다!',
    'Have a lovely day!': '좋은 하루 보내세요!',
  };

  const root = document.getElementById('jobPracticeContent');
  if (!root) return;

  const player = new Audio();
  const status = document.getElementById('jobPracticeStatus');
  const stopButton = document.getElementById('jobPracticeStop');
  const pauseSelect = document.getElementById('jobPracticePause');
  let queue = [];
  let timer = null;
  let activeLine = null;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);

  let meNumber = 0;
  let johnNumber = 0;
  const allLines = sections.flatMap((section, sectionIndex) => section.lines.map(([speaker, text, additionalId]) => {
    const voice = speaker === 'Me' ? 'me' : 'john';
    const number = additionalId ? null : (voice === 'me' ? ++meNumber : ++johnNumber);
    const id = additionalId || `${voice}-${String(number).padStart(2, '0')}`;
    const ko = koreanByEnglish[text];
    if (!ko) throw new Error(`Missing Korean translation: ${text}`);
    return {
      id, speaker, text, ko, sectionIndex,
      audio: `audiio/audio/job-hunting-practice/${id}.m4a?v=20261130-1`,
    };
  }));
  const lineById = new Map(allLines.map(line => [line.id, line]));
  const speakerLabels = { Me: '나', Staff: '직원', Manager: '매니저' };

  root.innerHTML = sections.map((section, sectionIndex) => {
    const rows = allLines.filter(line => line.sectionIndex === sectionIndex).map(line => {
      const right = line.speaker !== 'Me';
      const sound = `<button type="button" class="speak-btn" data-action="original" aria-label="${escapeHtml(line.text)} 듣기"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg></button>`;
      const bubble = `<div class="bubble${right ? ' right' : ''}" data-ko-text="${escapeHtml(line.ko)}" data-en-html="${escapeHtml('"' + line.text + '"')}" tabindex="0" role="button" aria-label="문장 언어 전환">"${escapeHtml(line.text)}"</div>`;
      return `<div class="chat-row job-practice-line" data-line-id="${line.id}">
        <div class="chat-who${right ? ' right' : ''}">${speakerLabels[line.speaker]}</div>
        <div class="bubble-wrap${right ? ' right' : ''}">${right ? bubble + sound : sound + bubble}</div>
      </div>`;
    }).join('');
    return `<section class="job-practice-section" aria-labelledby="job-practice-heading-${sectionIndex}">
      <h3 class="section-label" id="job-practice-heading-${sectionIndex}">${String(sectionIndex + 1).padStart(2, '0')} · ${escapeHtml(section.title)}</h3>
      <div class="chat job-practice-lines">${rows}</div>
    </section>`;
  }).join('');

  function setStatus(message) {
    status.textContent = message;
  }

  function clearActiveLine() {
    if (activeLine) root.querySelector(`[data-line-id="${activeLine}"]`)?.classList.remove('is-playing');
    activeLine = null;
  }

  function stopPlayback() {
    if (timer) clearTimeout(timer);
    timer = null;
    queue = [];
    player.pause();
    player.removeAttribute('src');
    player.load();
    clearActiveLine();
    stopButton.disabled = true;
  }

  function playNext() {
    const next = queue.shift();
    if (!next) {
      stopPlayback();
      setStatus('재생이 끝났어요. 원하는 문장을 다시 누르면 반복해서 들을 수 있어요.');
      return;
    }
    clearActiveLine();
    activeLine = next.line.id;
    root.querySelector(`[data-line-id="${activeLine}"]`)?.classList.add('is-playing');
    player.src = next.src;
    player.playbackRate = typeof playbackSpeed === 'number' ? playbackSpeed : 0.85;
    player.onended = () => {
      clearActiveLine();
      timer = setTimeout(playNext, Number(pauseSelect.value));
    };
    player.onerror = () => {
      stopPlayback();
      setStatus('오디오를 불러오지 못했어요. 인터넷 연결을 확인한 뒤 다시 눌러 주세요.');
    };
    player.play().catch(() => {
      stopPlayback();
      setStatus('재생이 차단됐어요. 화면의 재생 버튼을 다시 눌러 주세요.');
    });
    setStatus(`${speakerLabels[next.line.speaker]} · 문장 재생 중`);
  }

  function startPlayback(items) {
    stopPlayback();
    if (typeof currentAudio !== 'undefined' && currentAudio) currentAudio.pause();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    queue = items.slice();
    if (!queue.length) return;
    stopButton.disabled = false;
    playNext();
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const line = lineById.get(button.closest('[data-line-id]')?.dataset.lineId);
    if (!line) return;
    const action = button.dataset.action;
    if (action === 'original') startPlayback([{ line, src: line.audio }]);
  });

  root.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.bubble[data-ko-text]')) {
      event.preventDefault();
      toggleBubbleLanguage(event.target);
    }
  });

  document.querySelectorAll('[data-job-practice-role]').forEach(button => {
    button.addEventListener('click', () => {
      const role = button.dataset.jobPracticeRole;
      const lines = role === 'all' ? allLines : allLines.filter(line => line.speaker === role);
      startPlayback(lines.map(line => ({ line, src: line.audio })));
    });
  });
  stopButton.addEventListener('click', () => {
    stopPlayback();
    setStatus('재생을 멈췄어요.');
  });
  window.jobHuntPractice = {
    stop: stopPlayback,
    setSpeed: speed => { player.playbackRate = speed; },
  };
  window.addEventListener('pagehide', stopPlayback);
})();
