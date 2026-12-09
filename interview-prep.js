(() => {
  const brandAnswerChunks = [
    ['Me', 'One of the reasons I came to Melbourne was', '제가 멜버른에 온 이유 중 하나는'],
    ['Me', 'not just to become a better barista,', '단순히 더 좋은 바리스타가 되기 위해서만이 아니라'],
    ['Me', 'but also to learn how', '어떻게 ~하는지 배우기 위해서이기도 해요.'],
    ['Me', 'a local coffee business can grow into an iconic brand', '로컬 커피 비즈니스가 상징적인 브랜드로 성장할 수 있는지'],
    ['Me', 'that people genuinely connect with.', '사람들이 진심으로 애정을 느끼는'],
    ['Me', 'I feel like you guys have done that really well,', '여러분은 그걸 정말 잘 해낸 것 같아요.'],
    ['Me', "and I'd love to be part of that journey.", '그리고 저도 그 여정에 함께하고 싶어요.'],
  ];

  const groups = {
    employment: [
      { title: '파트타임 지원 · 현재 근무 상황', fullAudio: 'audiio/audio/interview-employment/full.mp3', lines: [
        ['Manager', 'Are you looking for part-time work?', '파트타임 일자리를 찾고 계세요?'],
        ['Me', 'Yes, I’m looking for a part-time barista role. I’d love to pick up a few more shifts.', '네, 파트타임 바리스타 자리를 찾고 있어요. 근무를 몇 번 더 하고 싶어요.'],
        ['Manager', 'Are you working anywhere at the moment?', '지금 일하고 있는 곳이 있어요?'],
        ['Me', 'Yeah, I actually got offers from a few cafés, and I’ve just started working at one of them. The current barista’s staying until the new year, so they suggested I work as an all-rounder for now. I thought it’d be a good chance to see how the whole café runs.', '네, 카페 몇 곳에서 일자리 제안을 받았고 그중 한 곳에서 일하기 시작했어요. 지금 바리스타가 새해까지 일할 예정이라 당분간은 올라운더로 일해보라고 하셨어요. 카페가 전체적으로 어떻게 돌아가는지 배울 좋은 기회라고 생각했어요.'],
        ['Manager', 'What are you looking for in your next role?', '다음 일자리에서는 어떤 일을 하고 싶으세요?'],
        ['Me', 'I’d love to spend more time on the coffee machine and keep my barista skills sharp.', '커피 머신을 더 많이 다루면서 바리스타 감을 유지하고 싶어요.'],
      ] },
    ],
    deep: [
      { title: '자기소개 · 레쥬매에 맞춰 말하기', lines: [
        ['Manager', 'Tell me a bit about yourself.', '본인 소개를 간단히 해주시겠어요?'],
        ['Me', "I'm Willow Baek, a barista with around four years of café experience.", '저는 약 4년의 카페 경력이 있는 바리스타 Willow Baek입니다.'],
        ['Me', 'In Brisbane, I worked at Cafe Dose on the University of Queensland campus and at The Crêpe Nook.', '브리즈번에서는 퀸즐랜드 대학교 캠퍼스의 Cafe Dose와 The Crêpe Nook에서 일했습니다.'],
        ['Me', 'Before that, I worked at PAULY in Seoul.', '그전에는 서울의 PAULY에서 일했습니다.'],
        ['Me', "I'm comfortable with busy service, espresso, milk texturing and latte art.", '바쁜 서비스와 에스프레소 추출, 우유 스티밍, 라테 아트에 익숙합니다.'],
      ] },
      { title: '브리즈번 카페 경력 · 바쁜 서비스', lines: [
        ['Manager', 'What was your role at Cafe Dose?', 'Cafe Dose에서는 어떤 일을 하셨나요?'],
        ['Me', 'I prepared espresso drinks on a La Marzocco Linea and took dine-in and takeaway orders.', '라 마르조코 리네아로 에스프레소 음료를 만들고 매장과 테이크아웃 주문을 받았습니다.'],
        ['Manager', 'How do you handle a busy service?', '바쁠 때는 어떻게 일하시나요?'],
        ['Me', "I'm used to high-volume cafés, including days using five to six kilos of beans.", '하루에 원두 5~6kg을 쓰는 바쁜 카페 환경에도 익숙합니다.'],
        ['Me', 'I keep my station clean, organise orders and communicate clearly with the team.', '작업대를 정리하고 주문을 체계적으로 처리하며 팀과 분명하게 소통합니다.'],
      ] },
      { title: '에스프레소 세팅', lines: [
        ['Manager', 'How do you usually dial in your espresso?', '평소 에스프레소를 어떻게 세팅하세요?'],
        ['Me', 'I usually start with 18 to 20 grams in and 36 to 40 grams out.', '보통 원두 18~20g을 넣고 36~40g을 추출하는 것부터 시작합니다.'],
        ['Me', 'I aim for around 25 to 30 seconds.', '추출 시간은 약 25~30초를 목표로 합니다.'],
        ['Me', 'I dial in at the start of the shift.', '근무 시작할 때 그라인더를 세팅합니다.'],
        ['Me', "At my previous cafés, I didn't weigh every shot during service.", '이전 카페에서는 서비스 중 매 샷을 재지는 않았습니다.'],
        ['Me', "I'm happy to follow your workflow here.", '여기서는 매장 방식에 맞춰 일하겠습니다.'],
        ['Me', "What's your recipe for the Darling Blend?", 'Darling Blend 레시피는 어떻게 되나요?'],
      ] },
      { title: '샷이 너무 빠르거나 느릴 때', note: 'Dose는 바스켓에 넣는 원두 무게, target yield는 컵에 받을 에스프레소의 목표 무게예요. 18g in, 36g out이면 dose는 18g, target yield는 36g입니다.', lines: [
        ['Manager', 'What would you do if the shots were running too fast?', '샷이 너무 빨리 나오면 어떻게 하세요?'],
        ['Me', "I'd check the dose and make sure I'm getting the target yield.", '도징량을 확인하고 목표 추출량이 맞는지 보겠습니다.'],
        ['Me', "If the shots are still running fast, I'd go a little finer, pull another shot and taste it.", '그래도 빠르면 분쇄도를 조금 더 곱게 조절하고 다시 추출해 맛보겠습니다.'],
        ['Manager', 'What would you do if the shots were running too slowly?', '샷이 너무 느리게 나오면 어떻게 하세요?'],
        ['Me', "I'd check the dose and make sure I'm getting the target yield.", '도징량을 확인하고 목표 추출량이 맞는지 보겠습니다.'],
        ['Me', "If the shots are still running slowly, I'd go a little coarser, pull another shot and taste it.", '그래도 느리면 분쇄도를 조금 더 굵게 조절하고 다시 추출해 맛보겠습니다.'],
      ] },
      { title: '강점과 지원 동기', lines: [
        ['Manager', 'What are your strengths as a barista?', '바리스타로서 강점은 무엇인가요?'],
        ['Me', "I'm good at keeping drinks consistent during busy service.", '바쁜 시간에도 음료 품질을 일정하게 유지하는 것이 제 강점입니다.'],
        ['Me', "I've used La Marzocco, Slayer and Synesso machines, and I enjoy dialling in and latte art.", '라 마르조코, 슬레이어, 시네소 머신을 사용해봤고 그라인더 세팅과 라테 아트를 좋아합니다.'],
        ['Manager', 'What would you like to improve?', '어떤 점을 더 배우고 싶나요?'],
        ['Me', "I'd like to learn your house recipes and workflow quickly.", '매장의 레시피와 작업 방식을 빠르게 배우고 싶습니다.'],
        ['Me', "If I'm unsure, I ask and make sure I get it right.", '확실하지 않은 것은 질문하고 정확하게 익히겠습니다.'],
        ['Manager', 'Why do you want to work at Chéri Eatery?', '왜 Chéri Eatery에서 일하고 싶나요?'],
        ['Me', 'I enjoy working with a team that cares about coffee quality and service.', '커피 품질과 서비스에 신경 쓰는 팀에서 일하고 싶습니다.'],
        ['Me', "I'd love to learn your recipes and contribute my experience.", '매장 레시피를 배우고 제 경험도 보태고 싶습니다.'],
      ] },
      { title: '트라이얼에서 물어볼 질문', lines: [
        ['Me', 'Could you walk me through your espresso setup before I pull my first shot?', '첫 샷을 뽑기 전에 머신과 그라인더 세팅을 보여주실 수 있나요?', '첫 샷 전'],
        ['Me', "I've used a Synesso Cyncra before.", '시네소 신크라는 사용해봤습니다.', 'Synesso Hydra'],
        ['Me', 'Which program do you use for the house espresso on the Hydra?', '하이드라에서는 하우스 에스프레소에 어떤 프로그램을 쓰시나요?', 'Synesso Hydra'],
        ['Me', 'Do you weigh every shot during service, or do you do spot checks?', '서비스 중 매 샷을 재나요, 아니면 중간중간 확인하나요?', '서비스 중 샷 계량'],
        ['Me', 'Do you use a separate coffee for batch brew?', '배치브루에 따로 쓰는 원두가 있나요?', '배치브루용 원두'],
        ['Me', "What's your batch brew recipe?", '배치브루 레시피가 어떻게 되나요?', '배치브루 레시피'],
        ['Me', "I haven't used an Übermilk before.", '우버밀크는 사용해본 적이 없습니다.', 'Übermilk'],
        ['Me', 'I usually steam milk by hand.', '보통 우유는 직접 스티밍합니다.', 'Übermilk'],
        ['Me', 'Could you show me how to use it?', '사용법을 보여주실 수 있나요?', 'Übermilk'],
        ['Me', 'Do you have recipes for your signature drinks?', '시그니처 음료 레시피가 따로 있나요?', '시그니처 음료'],
        ['Me', "I'd love to learn how you make them.", '만드는 법을 배우고 싶습니다.', '시그니처 음료'],
      ] },
    ],
    schedule: [
      { title: 'Chéri Eatery · Rebecca의 인터뷰 전화', lines: [
        ['Rebecca', 'Hello Willow, this is Rebecca from Chéri Eatery.', '안녕하세요, Willow 씨. Chéri Eatery의 Rebecca입니다.'],
        ['Rebecca', "I'm calling about your barista application.", '바리스타 지원 건으로 전화드렸어요.'],
        ['Rebecca', 'Is now a good time to talk?', '지금 통화 괜찮으세요?'],
        ['Me', 'Hi Rebecca. Yes, of course.', '안녕하세요, Rebecca. 네, 괜찮습니다.'],
        ['Rebecca', 'Would you be available to come in for an interview or trial?', '면접이나 트라이얼을 하러 오실 수 있나요?'],
        ['Me', "I'm not working at the moment, so I'm available most days.", '현재 일하고 있지 않아 대부분의 날에 가능합니다.'],
        ['Me', 'I live in South Melbourne, so I can get there easily.', 'South Melbourne에 살아서 카페에 쉽게 갈 수 있습니다.'],
        ['Me', 'What day and time would suit you?', '어느 날 몇 시가 편하신가요?'],
        ['Me', 'Could you please confirm the details by text?', '자세한 내용을 문자로 확인해 주실 수 있나요?'],
      ] },
      { title: '주말 러시 · 음료 품질 유지', lines: [
        ['Manager', 'How do you keep drinks consistent during a rush?', '주문이 몰릴 때 음료 품질을 어떻게 일정하게 유지하세요?'],
        ['Me', 'I keep my station organised.', '작업대를 잘 정리해 둡니다.'],
        ['Me', 'I call out anything that needs a double-check, like an oat milk order.', '오트밀크 주문처럼 재확인이 필요한 것은 팀에 바로 알립니다.'],
        ['Me', "If the shots start running differently, I'll check the recipe again.", '샷 흐름이 달라지면 레시피를 다시 확인합니다.'],
        ['Me', "I'll let the other barista know if I adjust the grind.", '분쇄도를 조절하면 다른 바리스타에게도 알립니다.'],
      ] },
      { title: '주말 근무와 추가 시프트', lines: [
        ['Manager', 'Are you available on weekends?', '주말 근무가 가능하신가요?'],
        ['Me', "Yes, I'm usually available both Saturdays and Sundays.", '네, 평소 토요일과 일요일 모두 가능합니다.'],
        ['Me', "I'd also be open to extra shifts at other Darling Group venues.", 'Darling Group의 다른 매장에서 추가 근무하는 것도 가능합니다.'],
      ] },
      { title: '크리스마스와 새해 근무 가능일', note: '12월 28일부터 1월 3일까지는 근무 불가 · 1월 4일부터 다시 가능', lines: [
        ['Manager', 'Are you available over Christmas and New Year?', '크리스마스와 새해 기간에 근무할 수 있나요?'],
        ['Me', "I'm usually available on weekends.", '평소에는 주말 근무가 가능합니다.'],
        ['Me', "My boyfriend's arriving in Australia on the evening of 27 December.", '남자친구가 12월 27일 저녁에 호주에 도착합니다.'],
        ['Me', "We've planned a trip together, so I won't be available from 28 December to 3 January.", '함께 여행하기로 해서 12월 28일부터 1월 3일까지는 근무할 수 없습니다.'],
        ['Me', "I'll be available again from 4 January.", '1월 4일부터 다시 근무할 수 있습니다.'],
      ] },
      { title: '시작일 · 급여 · 근무 시간', lines: [
        ['Manager', 'When would you be able to start?', '언제부터 일을 시작할 수 있나요?'],
        ['Me', "I can start straight away, apart from those dates.", '말씀드린 날짜를 제외하면 바로 시작할 수 있습니다.'],
        ['Me', 'Could I ask what the hourly rate is for this role?', '이 역할의 시급이 얼마인지 여쭤봐도 될까요?'],
        ['Me', 'About how many hours a week would I usually get?', '보통 일주일에 몇 시간 정도 일하게 될까요?'],
      ] },
    ],
    brand: [
      { title: 'Puzzle Coffee · 지원 동기',
        audioIds: ['puzzle-chunk-001', 'puzzle-chunk-002', 'puzzle-chunk-003', 'puzzle-chunk-004', 'puzzle-chunk-005', 'puzzle-chunk-006', 'puzzle-chunk-007'],
        lines: [
          ['Me', 'When I first heard about Puzzle Coffee,', 'Puzzle Coffee를 처음 알게 됐을 때,'],
          ['Me', 'I thought it was more than just a coffee shop.', '단순한 커피숍 이상이라고 생각했어요.'],
          ['Me', 'It was an iconic brand from Melbourne.', '멜버른에서 탄생한 상징적인 브랜드였죠.'],
          ['Me', 'And when I learned about your brand story, I thought,', '그리고 여러분의 브랜드 스토리를 알게 됐을 때 이런 생각이 들었어요.'],
          ['Me', '“Wow, this is exactly what I want to learn about!”', '‘와, 이게 바로 내가 배우고 싶었던 거야!’'],
          ['Me', 'I want to see how a local coffee brand like yours continues to grow,', '여러분과 같은 로컬 커피 브랜드가 어떻게 계속 성장하는지 지켜보고 싶고,'],
          ['Me', 'and I’d love to be part of that journey.', '그 여정에 함께하고 싶어요.'],
        ],
      },
      { title: '멜버른에 온 이유 · 바리스타 멘토',
        audioIds: ['mentor-001', 'mentor-002', 'mentor-003', 'mentor-004', 'mentor-005'],
        lines: [
          ['Me', 'When I was working in Korea,', '제가 한국에서 일할 때,'],
          ['Me', 'my barista mentor had worked as a head barista in Melbourne.', '제 바리스타 멘토는 멜버른에서 헤드 바리스타로 일한 경험이 있었어요.'],
          ['Me', 'He told me Melbourne was the best place for coffee.', '멘토는 커피라면 멜버른이 최고라고 했어요.'],
          ['Me', 'So, of course, I had to come here!', '그래서 당연히 저도 여기 와봐야겠다고 생각했죠!'],
          ['Me', 'That’s actually what brought me here.', '사실 그게 제가 여기 오게 된 이유예요.'],
        ],
      },
      { title: '지원 동기 · 전체 답변', lines: [
        ['Manager', 'Why do you want to work here?', '왜 이곳에서 일하고 싶으세요?'],
        ['Me', brandAnswerChunks.map(([, en]) => en).join(' '), '제가 멜버른에 온 이유 중 하나는 단순히 더 좋은 바리스타가 되기 위해서만은 아니에요. 로컬 커피 비즈니스가 어떻게 사람들이 진심으로 애정을 느끼는 상징적인 브랜드로 성장할 수 있는지 배우고 싶었어요. 여러분은 그걸 정말 잘 해낸 것 같고, 저도 그 여정에 함께하고 싶어요.'],
      ] },
      { title: '멜버른에 온 이유 · 끊어 말하기', lines: [
        ['Manager', 'What brought you to Melbourne?', '어떤 이유로 멜버른에 오게 됐나요?'],
        ...brandAnswerChunks,
      ] },
      { title: '브랜드에 끌린 이유 · 쉬운 답변', lines: [
        ['Manager', 'What attracted you to our brand?', '저희 브랜드의 어떤 점에 매력을 느꼈나요?'],
        ['Me', "I'm interested in more than just making great coffee. I want to learn how a local coffee business builds a strong identity and becomes a brand that people love. I feel like you guys have done that really well, and I'd love to be part of that.", '저는 맛있는 커피를 만드는 것 이상에 관심이 있어요. 지역 커피 비즈니스가 어떻게 뚜렷한 정체성을 쌓아 사람들이 좋아하는 브랜드가 되는지 배우고 싶어요. 여러분은 그걸 정말 잘 해낸 것 같고, 저도 함께하고 싶어요.'],
      ] },
      { title: '핵심 표현', lines: [
        ['Me', 'local coffee business', '지역에 기반을 둔 커피 비즈니스'],
        ['Me', 'iconic brand', '상징적인 브랜드'],
        ['Me', 'homegrown brand', '지역에서 시작해 성장한 브랜드'],
        ['Me', 'established brand', '이미 확고하게 자리 잡은 브랜드'],
        ['Me', 'build a strong brand identity', '뚜렷한 브랜드 정체성을 구축하다'],
        ['Me', 'grow into', '~로 성장하다'],
        ['Me', 'connect with customers', '고객과 유대감을 형성하다'],
        ['Me', 'more than just a coffee shop', '단순한 커피숍 그 이상'],
        ['Me', 'be part of that journey', '그 여정에 함께하다'],
        ['Me', 'be part of its continued growth', '앞으로도 계속되는 성장에 함께하다'],
      ] },
      { title: '바꿔 말할 수 있는 패턴', lines: [
        ['Me', 'One of the reasons I ... was not just to A, but also to B.', '내가 ~한 이유 중 하나는 단순히 A하기 위해서가 아니라 B하기 위해서이기도 하다.'],
        ['Me', "I'm interested in more than just ...", '저는 단순히 ~하는 것 이상에 관심이 있어요.'],
        ['Me', 'I feel like you guys have done that really well.', '여러분은 그걸 정말 잘 해낸 것 같아요.'],
        ['Me', "I'd love to be part of ...", '~의 일원이 되고 싶어요.'],
      ] },
      { title: '추가 연습 문장', lines: [
        ['Me', "I really like how you've built such a strong brand identity.", '여러분이 이렇게 뚜렷한 브랜드 정체성을 구축한 점이 좋아요.'],
        ['Me', "I'd love to learn from an established local brand like yours.", '여러분처럼 이미 자리 잡은 로컬 브랜드에서 배우고 싶어요.'],
        ['Me', 'I want to understand what makes customers keep coming back.', '무엇이 고객들을 계속 다시 찾아오게 만드는지 알고 싶어요.'],
        ['Me', "I'd love to contribute to the brand's continued growth.", '브랜드가 앞으로도 계속 성장하는 데 기여하고 싶어요.'],
      ] },
    ],
  };

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
  const labels = { Me: '나', Manager: '매니저', Rebecca: 'Rebecca' };
  const counters = { me: 0, john: 0 };
  const allLines = [];
  const icon = '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';

  const contentIds = {
    employment: 'interview-employment',
    deep: 'interviewDeepContent',
    schedule: 'interviewScheduleContent',
    brand: 'interviewBrandContent',
  };

  for (const [groupName, sections] of Object.entries(groups)) {
    const root = document.getElementById(contentIds[groupName]);
    let brandLine = 0;
    if (!root) continue;
    root.innerHTML = sections.map(section => {
      const rows = section.lines.map(([speaker, en, ko, topic], lineIndex) => {
        const counter = speaker === 'Me' ? 'me' : 'john';
        const voice = speaker === 'Rebecca' ? 'rebecca' : counter;
        let id;
        let audio;
        if (groupName === 'employment') {
          id = `employment-${String(lineIndex + 1).padStart(3, '0')}`;
          audio = `audiio/audio/interview-employment/${id}.m4a`;
        } else if (groupName === 'brand') {
          id = section.audioIds?.[lineIndex] ?? `brand-${String(++brandLine).padStart(3, '0')}`;
          audio = `audiio/audio/interview-brand/${id}.m4a?v=20261201-1`;
        } else {
          id = section.audioIds?.[lineIndex] ?? `${voice}-${String(++counters[counter]).padStart(3, '0')}`;
          audio = `audiio/audio/interview-prep/${id}.m4a?v=20261130-2`;
        }
        allLines.push({ id, speaker, en, ko, audio });
        const right = speaker !== 'Me';
        const button = `<button type="button" class="speak-btn" data-interview-audio="${audio}" aria-label="${escapeHtml(en)} 듣기">${icon}</button>`;
        const bubble = `<div class="bubble${right ? ' right' : ''}" data-ko-text="${escapeHtml(ko)}" data-en-html="${escapeHtml('"' + en + '"')}" tabindex="0" role="button" aria-label="문장 언어 전환">"${escapeHtml(en)}"</div>`;
        return `<div class="chat-row"><div class="chat-who${right ? ' right' : ''}">${topic ? `<span class="interview-topic">${escapeHtml(topic)}</span>` : labels[speaker]}</div><div class="bubble-wrap${right ? ' right' : ''}">${right ? bubble + button : button + bubble}</div></div>`;
      }).join('');
      const fullAudio = section.fullAudio
        ? `<button type="button" class="speak-btn interview-full-audio" data-interview-audio="${section.fullAudio}">${icon} 전체 대화 듣기</button>`
        : '';
      return `<section class="section"><h2 class="section-label">${escapeHtml(section.title)}</h2>${fullAudio}<div class="chat">${rows}</div>${section.note ? `<p class="interview-note">${escapeHtml(section.note)}</p>` : ''}</section>`;
    }).join('');
    root.addEventListener('click', event => {
      const button = event.target.closest('button[data-interview-audio]');
      if (button) playAudio(button, button.dataset.interviewAudio);
    });
    root.addEventListener('keydown', event => {
      if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.bubble[data-ko-text]')) {
        event.preventDefault();
        toggleBubbleLanguage(event.target);
      }
    });
  }

  window.interviewPrepLines = allLines;
})();
