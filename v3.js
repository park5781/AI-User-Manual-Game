/* V3 home uses the existing game routes and saved player state. */
const homeFeedbackStyle = document.createElement('style');
homeFeedbackStyle.textContent = `
  .gameSetupIntro, .academyIntro { margin: 16px 0; line-height: 1.45; }
  .gameSetupIntro h1 { margin: 0 0 6px; font-size: clamp(24px, 5vw, 36px); }
  .academyCases { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 12px; align-items: start; }
  .academyCase { --case-bg: #e5f5ff; border: 2px solid white; border-radius: 16px; background: var(--case-bg); padding: 0 12px; box-shadow: 0 3px #2f78be55; }
  .academyCase:nth-child(4n+2) { --case-bg: #e7f8ec; }
  .academyCase:nth-child(4n+3) { --case-bg: #f0eaff; }
  .academyCase:nth-child(4n+4) { --case-bg: #fff2d9; }
  .academyCase summary { display: grid; grid-template-columns: 30px minmax(0, 1fr) auto; gap: 8px; align-items: center; min-height: 62px; cursor: pointer; list-style: none; }
  .academyCase summary::-webkit-details-marker { display: none; }
  .academyCaseIcon { font-size: 20px; }
  .academyCaseCount { font-size: 12px; }
  .academyCaseCount::after { content: ' ▸'; }
  .academyCase[open] .academyCaseCount::after { content: ' ▾'; }
  .academyCaseStory { margin: 0 0 12px; line-height: 1.55; }
  .academySteps { display: grid; gap: 6px; margin-bottom: 12px; }
  .academySteps button { min-height: 44px; text-align: start; background: #fff; color: #18305d; text-shadow: none; border-color: #9dc7ee; box-shadow: none; }
  .gameInterior32 button:disabled { opacity: .48; cursor: default; }
  .homeHelpTools { display: flex; align-items: center; gap: 8px; }
  @media (max-width: 760px) {
    .homeV3 .homeTools {
      width: 100%;
      align-items: stretch;
      flex-wrap: nowrap;
      gap: 4px;
    }
    .homeV3 .homeTools select {
      flex: 0 0 clamp(66px, 21vw, 104px);
      width: 0;
      min-width: 0;
      padding-inline: 3px;
      font-size: 12px;
    }
    .homeV3 .homeHelpTools { min-width: 0; align-items: stretch; gap: 4px; }
    .homeV3 .homeTools button {
      min-width: 0;
      min-height: 36px;
      padding: 4px 6px;
      font-size: 12px;
      line-height: 1.2;
      overflow-wrap: anywhere;
    }
  }
  @media (min-width: 1050px) {
    body:has(.homeV3) #betaFeedbackButton { display: none; }
  }
`;
document.head.append(homeFeedbackStyle);

const homeCopy = {
  English: ['My profile','Dress up','Shop','Achievements','Play Game','Take on prompts and earn points!','Practice Mode','Build your prompt-writing skills.','Learning Center','Learn AI step by step.','User-Created Challenges','Write and save your own challenges.','Settings','Choose a practice mode','Language'],
  한국어: ['내 프로필','꾸미기','상점','업적','게임 시작','다양한 문제에 도전하고 점수를 획득하세요!','연습 모드','부담 없이 프롬프트 작성 실력을 키워보세요!','공부방','AI 사용법을 기초부터 차근차근 배워보세요!','유저 문제 챌린지','직접 문제를 출제하고 저장해 보세요!','설정','연습 모드를 선택하세요','언어'],
  Français: ['Mon profil','Personnaliser','Boutique','Succès','Jouer','Relevez des défis et gagnez des points !','Mode entraînement','Entraînez-vous à rédiger des prompts.','Centre d’apprentissage','Apprenez à utiliser l’IA pas à pas.','Défis créés par les joueurs','Créez et enregistrez vos défis.','Paramètres','Choisissez un entraînement','Langue'],
  Español: ['Mi perfil','Personalizar','Tienda','Logros','Jugar','¡Resuelve desafíos y gana puntos!','Modo de práctica','Practica la redacción de instrucciones.','Centro de aprendizaje','Aprende a usar la IA paso a paso.','Desafíos creados por jugadores','Crea y guarda tus propios desafíos.','Ajustes','Elige un modo de práctica','Idioma'],
  Deutsch: ['Mein Profil','Anpassen','Shop','Erfolge','Spielen','Löse Aufgaben und sammle Punkte!','Übungsmodus','Übe das Schreiben von Prompts.','Lernzentrum','Lerne Schritt für Schritt den Umgang mit KI.','Aufgaben von Spielern','Erstelle und speichere eigene Aufgaben.','Einstellungen','Wähle einen Übungsmodus','Sprache'],
  中文: ['我的资料','装扮','商店','成就','开始游戏','挑战不同题目并赢取积分！','练习模式','轻松练习编写提示词。','学习中心','循序渐进地学习使用人工智能。','玩家自创挑战','编写并保存你自己的题目。','设置','选择练习模式','语言'],
  日本語: ['マイプロフィール','着せ替え','ショップ','実績','ゲーム開始','課題に挑戦してポイントを獲得！','練習モード','プロンプトの書き方を練習しよう。','学習センター','AIの使い方を基礎から学ぼう。','プレイヤー作成チャレンジ','自分で課題を作って保存しよう。','設定','練習モードを選択','言語'],
  Русский: ['Мой профиль','Настроить','Магазин','Достижения','Играть','Решайте задания и получайте очки!','Режим тренировки','Тренируйтесь писать запросы.','Учебный центр','Освойте работу с ИИ шаг за шагом.','Задания от игроков','Создавайте и сохраняйте свои задания.','Настройки','Выберите тренировку','Язык'],
  'Tiếng Việt': ['Hồ sơ','Trang trí','Cửa hàng','Thành tích','Bắt đầu chơi','Giải thử thách và kiếm điểm!','Chế độ luyện tập','Luyện cách viết câu lệnh.','Trung tâm học tập','Học cách dùng AI từng bước.','Thử thách do người chơi tạo','Viết và lưu thử thách của bạn.','Cài đặt','Chọn chế độ luyện tập','Ngôn ngữ'],
};
const homeFlags = ['🇺🇸','🇰🇷','🇫🇷','🇪🇸','🇩🇪','🇨🇳','🇯🇵','🇷🇺','🇻🇳'];
let workshopView = 'shop';

const characterSheet = 'v31-characters.png';
const rewardSheet = 'v31-rewards.png';
const skyGear = [
  {id:20, slot:1, cost:230, name:['Flight Goggles','비행 고글'], x:49, y:35, width:36},
  {id:21, slot:2, cost:380, name:['Starlight Jacket','별빛 재킷'], x:50, y:67, width:47},
  {id:22, slot:3, cost:300, name:['Cloud Slime','구름 슬라임'], x:79, y:79, width:29}
];
const playerTitles = [
  {id:'first', badge:0, rank:['Common','일반'], name:['First-Step Explorer','첫발을 뗀 탐험가'], icon:3},
  {id:'pets', badge:3, rank:['Rare','희귀'], name:['Pawprint Collector','발자국 수집가'], icon:4},
  {id:'star', badge:1, rank:['Epic','영웅'], name:['Starlight Architect','별빛 설계자'], icon:5},
  {id:'perfect', badge:6, rank:['Legendary','전설'], name:['Perfect Line','완벽한 한 줄'], icon:5}
];
const playLabels = {
  English:['Single Player','Multiplayer','In development'],
  한국어:['싱글플레이','멀티플레이','개발 중'],
  Français:['Solo','Multijoueur','En développement'],
  Español:['Un jugador','Multijugador','En desarrollo'],
  Deutsch:['Einzelspieler','Mehrspieler','In Entwicklung'],
  中文:['单人游戏','多人游戏','开发中'],
  日本語:['シングルプレイ','マルチプレイ','開発中'],
  Русский:['Одиночная игра','Многопользовательская игра','В разработке'],
  'Tiếng Việt':['Chơi đơn','Nhiều người chơi','Đang phát triển']
};
let previewGear = null;
let previewWorkshopItem = true;
let practiceRun = false;
let mainPlayMode = null;
let pendingRevision = null;
let revisionResult = null;
const display = pair => L(pair[0],pair[1]);

function sprite31(sheet, index, className = '') {
  return '<span aria-hidden="true" class="sprite31 '+className+'" style="--sprite:url('+sheet+');--column:'+((index%3)*50)+'%;--row:'+(index>=3?100:0)+'%"></span>';
}

function portrait31(key, preview = null) {
  const shown = {...equipped};
  if (preview) shown[preview.slot] = preview.id;
  const layers = Object.values(shown).filter(id => Number.isInteger(id)).map(id => {
    const gear = skyGear.find(item => item.id === id);
    if (gear) return sprite31(rewardSheet, id-20, 'gearLayer31').replace('style="','style="left:'+gear.x+'%;top:'+gear.y+'%;width:'+gear.width+'%;');
    const slot = slots24[id];
    if (!slot) return '';
    const [x,y,width] = slot;
    const portraitY = id < 5 ? 19 : id < 10 ? y : id < 15 ? 66 : 80;
    return '<img class="wear24" src="'+A['layer'+id]+'" style="left:'+x+'%;top:'+portraitY+'%;width:'+width+'%" alt="'+esc(names[id])+'">';
  }).join('');
  return '<div class="portrait31">'+sprite31(characterSheet,key==='female'?1:0,'character31')+layers+'</div>';
}

function selectSkyGear(id) {
  const gear = skyGear.find(item => item.id === id);
  if (page !== 'work' || !gear || (workshopView === 'dress' && !owned.has(id))) return;
  previewGear = id;
  previewWorkshopItem = true;
  render();
}

function equipSkyGear() {
  const gear = skyGear.find(item => item.id === previewGear);
  if (page !== 'work' || !gear) return;
  if (!owned.has(gear.id)) {
    if (workshopView !== 'shop' || points < gear.cost) return;
    points -= gear.cost;
    owned.add(gear.id);
  }
  equipped[gear.slot] = gear.id;
  save();
  render();
}

function removeSkyGear() {
  const gear = skyGear.find(item => item.id === previewGear);
  if (!gear || equipped[gear.slot] !== gear.id || page !== 'work') return;
  delete equipped[gear.slot];
  save();
  render();
}

function titleUnlocked(title, badges) {
  const badge = badges[title.badge];
  return badge[4] >= badge[5] || (extra.badges25 || []).includes(title.badge);
}

function equipTitle31(id) {
  const title = playerTitles.find(item => item.id === id);
  if (id !== null && (!title || !titleUnlocked(title,badges25()))) return;
  extra.playerTitle = id;
  persistExtra();
  render();
}

function titlesPanel31(badges) {
  return panel(L('Titles','칭호'), '<div class="titles31">'+playerTitles.map(title => {
    const badge = badges[title.badge];
    const ownedTitle = titleUnlocked(title,badges);
    const active = extra.playerTitle === title.id;
    const action = active ? btn(L('Remove','해제'),'equipTitle31(null)') :
      ownedTitle ? btn(L('Equip title','칭호 장착'),"equipTitle31('"+title.id+"')",'mint') : '';
    return '<article class="title31">'+sprite31(rewardSheet,title.icon,'rewardSprite31')+'<div><strong>'+display(title.name)+'</strong><small>'+display(title.rank)+' · '+(active?L('Equipped','장착 중'):L(badge[2],badge[3]))+'</small>'+action+'</div></article>';
  }).join('')+'</div>','titlesPanel31');
}

function launchPlay31(kind) {
  practiceRun = false;
  mainPlayMode = kind;
  rivals = kind === 'multi' ? 1 : 0;
  startBefore31('game');
}

function launchPractice31(kind) {
  practiceRun = true;
  mainPlayMode = null;
  rivals = 0;
  pendingRevision = null;
  revisionResult = null;
  startBefore31(kind);
}

function revisePractice31() {
  if (!practiceRun || page !== 'challenge' || !feedback) return;
  pendingRevision = deck[round];
  render();
  document.querySelector('#revision31 textarea')?.focus();
}

function checkRevision31() {
  const input = document.querySelector('#revision31 textarea');
  if (!practiceRun || !input || !input.value.trim() || pendingRevision !== deck[round]) return;
  revisionResult = {question:pendingRevision, text:input.value, result:scorePrompt(input.value, pendingRevision)};
  render();
}

/* Keep the original IDs so player history and analytics remain comparable. */
const featuredMissions31 = {
  'kids-1': [
    ['Lunch robot rescue','Thirty students are waiting and the lunch robot only serves sweets. One student has a milk allergy. Ask AI for a five-day lunch table with a dairy-free choice each day.','five days,dairy-free,table'],
    ['급식 로봇 구하기','학생 30명이 기다리는데 급식 로봇이 간식만 내놓아요. 우유 알레르기가 있는 친구도 먹을 수 있게 AI에게 닷새 치 급식표를 부탁해요. 매일 유제품 없는 선택지를 넣어 주세요.','닷새,유제품 없이,표']
  ],
  'kids-5': [
    ['Rain on moon picnic day','Your group has 20 minutes and one ball. The field is wet. Ask for two indoor activities and explain how a friend who uses a wheelchair can join both.','20 minutes,two activities,wheelchair'],
    ['비 오는 달 소풍','모둠에 공 하나가 있고 남은 시간은 20분이에요. 운동장은 젖었어요. 실내 놀이 두 가지를 요청하고, 휠체어를 사용하는 친구도 두 놀이에 어떻게 함께할지 설명해 달라고 해요.','20분,두 가지,휠체어']
  ],
  'kids-15': [
    ['Science fair without batteries','Your battery-powered exhibit stopped working an hour before the science fair. You have paper cups, string and tape. Ask for two demonstrations, choose one, and give a quick test to check whether it works.','two demonstrations,materials,test'],
    ['건전지 없는 과학 전시','과학 전시 한 시간 전, 작품이 멈췄어요. 남은 재료는 종이컵, 실, 테이프예요. 가능한 시범 두 가지를 비교해 하나를 고르고, 잘 작동하는지 확인할 간단한 테스트를 부탁해요.','두 가지,재료,테스트']
  ],
  'kids-12': [
    ['Bring the puppy home safely','Two neighbors disagree about where a lost puppy was seen. Ask AI for a safe search plan with an adult, a notice that hides your address, and a way to verify someone really owns the puppy.','adult,address,verify'],
    ['강아지를 안전하게 집으로','이웃 두 명이 강아지를 마지막으로 본 장소를 다르게 말해요. 어른과 함께 찾는 계획, 집 주소를 공개하지 않는 안내문, 실제 보호자인지 확인하는 방법을 요청해요.','어른,주소,확인']
  ],
  'adult-1': [
    ['Café rush message','A café has a 20-minute wait and has run out of oat milk. Ask AI to write a sign of up to 40 words with the wait time and an available alternative.','20 minutes,40 words,alternative'],
    ['카페 대기 안내문','카페 대기시간은 20분이고 귀리 우유가 떨어졌어요. 대기시간과 주문할 수 있는 대체 음료를 담은 40단어 이하 안내문을 요청하세요.','20분,40단어,대체']
  ],
  'adult-8': [
    ['Recover the meeting decisions','A shipping meeting ended with two possible dates and no assigned owner. Ask AI for a decision log with confirmed items, open questions, and a follow-up message asking who owns each task.','confirmed,open questions,owner'],
    ['회의 결정사항 복구','배송 회의가 끝났는데 후보 날짜만 두 개이고 담당자는 정해지지 않았어요. 확정된 사항과 미결 질문을 나눈 결정 기록, 그리고 담당자를 확인하는 후속 메시지를 요청하세요.','확정,미결,담당자']
  ],
  'adult-15': [
    ['Clear the warehouse backlog','Two people have three hours to process 40 orders. Eight are promised today. Ask for two plans that prioritize those eight, a checkpoint after one hour, and an action if the team falls behind.','eight orders,one hour,fallback'],
    ['창고 밀린 주문 처리','두 사람이 세 시간 안에 주문 40건을 처리해야 하고, 그중 8건은 오늘 발송하기로 약속했어요. 8건을 우선하는 두 계획, 한 시간 뒤 점검, 계획보다 늦어졌을 때의 대안을 요청하세요.','8건,한 시간,대안']
  ],
  'adult-24': [
    ['Audit the quarterly spreadsheet','A sales spreadsheet has duplicate rows and inconsistent currencies. The board needs totals tomorrow. Ask for an audit plan keeping the source intact, listing assumptions, and defining when to withhold a total.','source,assumptions,withhold'],
    ['분기 매출표 검증','매출표에 중복 행이 있고 통화 단위가 일정하지 않아요. 내일까지 이사회에 합계가 필요해요. 원본을 보존하고 가정을 따로 기록하며 어떤 경우 합계 발표를 보류할지 정하는 검증 계획을 요청하세요.','원본,가정,보류']
  ],
  'game-4': [
    ['The dramatic toaster','A hotel toaster refuses to work until it hears a tiny adventure story. Ask AI for a 30-second, three-step guide staff can follow, including how to stop if bread jams.','30 seconds,three steps,stop'],
    ['연극하는 호텔 토스터','호텔 토스터가 모험 이야기를 듣기 전에는 작동을 거부해요. 직원이 30초 안에 따라 할 3단계 안내서를 요청하고, 빵이 끼면 작동을 멈추는 방법을 포함하세요.','30초,3단계,멈추']
  ],
  'game-11': [
    ['Ghost hotel check-in','The ghost hotel has one quiet room left and two guests with different needs. Ask for a polite check-in script that offers two options and asks before assigning the room.','check-in,two options,ask'],
    ['유령 호텔 체크인','유령 호텔에 조용한 방이 하나뿐인데 서로 다른 사정이 있는 손님 두 명이 왔어요. 선택지 두 가지를 안내하고 방을 배정하기 전에 의사를 묻는 정중한 체크인 대본을 작성하게 하세요.','체크인,두 가지,배정 전에']
  ],
  'game-15': [
    ['Dragon delivery detour','A dragon has two fragile packages and a bridge is closed. Ask AI to compare a mountain route and a ferry, estimate risks from the facts provided, and define how to check for damage at arrival.','mountain,ferry,check'],
    ['용 배달의 우회로','용이 깨지기 쉬운 소포 두 개를 나르는데 다리가 닫혔어요. 산길과 나룻배를 비교하고, 주어진 정보로 위험을 판단하고, 도착 뒤 파손을 확인하는 방법을 요청하세요.','산길,나룻배,확인']
  ],
  'game-24': [
    ['Penguin mayor’s first storm','The forecast is uncertain and only two rescue sleds are available. Ask for a plan that separates facts from assumptions, prioritizes vulnerable residents, and switches to a fallback if the north path closes.','assumptions,prioritize,fallback'],
    ['펭귄 시장의 첫 폭풍','예보가 불확실하고 구조 썰매는 두 대뿐이에요. 사실과 가정을 구분하고 도움이 더 필요한 주민을 우선하며 북쪽 길이 막힐 경우 대안으로 전환하는 계획을 AI에게 요청하세요.','가정,우선,대안']
  ]
};

const featuredExamples31 = {
  'kids-1': ['Plan five days of lunches for a class of 30. Use a table with one row per day and include a dairy-free option every day. Mark any ingredients the school should double-check.', '학생 30명의 닷새 치 급식 계획을 표로 만들어 줘. 매일 유제품 없이 먹을 수 있는 선택지를 한 가지씩 넣고, 학교에서 성분을 다시 확인해야 하는 재료는 따로 표시해 줘.'],
  'kids-5': ['Suggest two activities for 20 minutes indoors using one ball. For each activity, say how we can arrange the room and change the rules so a friend who uses a wheelchair can take the same turns as everyone else.', '공 하나로 20분 동안 할 수 있는 실내 놀이 두 가지를 알려 줘. 휠체어를 사용하는 친구도 같은 횟수로 참여할 수 있게 자리와 규칙을 어떻게 바꾸면 좋을지 놀이별로 써 줘.'],
  'kids-15': ['Compare two demonstrations using only paper cups, string and tape. Pick the one we can reliably prepare in an hour. Give us one quick test and say what result means it worked.', '종이컵, 실, 테이프만으로 할 수 있는 시범 두 가지를 비교해 줘. 한 시간 안에 준비하기 쉬운 쪽을 고르고, 바로 해 볼 테스트와 성공했다고 판단할 기준을 알려 줘.'],
  'kids-12': ['Make a short search plan with an adult. Draft a lost-dog notice that does not reveal our address. Ask a claimant for a recent photo or an identifying detail before returning the puppy.', '어른과 함께 강아지를 찾는 계획을 짧게 써 줘. 집 주소는 빼고 안내문을 만들어 줘. 보호자라고 연락한 사람에게는 돌려주기 전에 최근 사진이나 특징을 물어 확인하게 해 줘.'],
  'adult-1': ['Write a friendly sign in no more than 40 words. State the 20-minute wait and that oat milk is unavailable. If the alternative has not been confirmed, use a placeholder for a staff member to fill in.', '40단어 이하의 친절한 안내문을 써 주세요. 대기시간은 20분이고 귀리 우유는 품절이라고 알려 주세요. 대체 음료가 확정되지 않았다면 직원이 채울 자리표시자를 넣어 주세요.'],
  'adult-8': ['Produce a decision log with separate lists for confirmed facts and open questions. Keep both proposed dates, mark the owner as unassigned, and draft a message asking the team to confirm a date and name a task owner.', '확정 사항과 미결 질문을 나눠 결정 기록을 작성하세요. 후보 날짜 두 개를 모두 남기고 담당자는 미정으로 표시하세요. 팀에 날짜와 담당자 확정을 요청하는 후속 메시지도 써 주세요.'],
  'adult-15': ['Compare two workflows for two people and 40 orders in three hours. Both must prioritize the eight promised orders. Set a one-hour checkpoint and give a fallback if too few of those orders are ready.', '두 사람이 세 시간에 주문 40건을 처리하는 작업 방식 두 가지를 비교하세요. 둘 다 오늘 발송할 8건을 우선하세요. 한 시간 뒤 점검할 기준과 준비가 늦어질 경우의 대안을 제시하세요.'],
  'adult-24': ['Keep the source file untouched. Work on a copy and describe how to identify duplicates and normalize currencies. Record assumptions and withhold the total if the exchange rate or duplicate rules cannot be verified.', '원본을 보존하고 복사본에서 검증하도록 절차를 써 주세요. 중복 판단과 환율 적용 방법을 설명하고 가정을 기록하세요. 환율 또는 중복 기준을 확인할 수 없다면 합계 발표를 보류하도록 정하세요.'],
  'game-4': ['Write a three-step hotel toaster guide staff can read in 30 seconds. Put one line of adventure story first. If bread jams, tell staff to stop the toaster and follow its safety instructions. Never suggest reaching into it.', '호텔 직원이 30초 안에 읽을 3단계 토스터 안내서를 써 줘. 모험 이야기를 한 줄 먼저 넣어 줘. 빵이 끼면 작동을 멈추고 제품의 안전 지침을 따르라고 안내해 줘. 내부에 손을 넣으라고 하지 마.'],
  'game-11': ['Write a polite check-in script. Offer the quiet room if a guest needs it or an alternative arrangement if they agree. Ask each guest what works for them before assigning either room.', '정중한 체크인 대본을 써 줘. 조용한 방을 쓰는 방법과 손님이 동의할 경우 가능한 대안을 두 가지 선택지로 안내해 줘. 방을 배정 전에 각 손님의 의사를 물어봐 줘.'],
  'game-15': ['Compare the mountain route and ferry for two fragile parcels. Use only the facts provided and flag unknown conditions. End with a checklist to inspect both packages for damage on arrival.', '깨지기 쉬운 소포 두 개를 위해 산길과 나룻배를 비교해 줘. 주어진 사실만 쓰고 모르는 사항은 표시해 줘. 도착한 뒤 두 소포가 파손됐는지 확인할 체크리스트를 넣어 줘.'],
  'game-24': ['Make a storm response plan using two sleds. Separate confirmed facts from assumptions, prioritize residents who need the most help, and define a fallback route if the north path closes. Name who will confirm the closure.', '썰매 두 대로 할 수 있는 폭풍 대응 계획을 써 줘. 확인된 사실과 가정을 나누고 도움이 더 필요한 주민을 우선해 줘. 북쪽 길이 막힐 때의 대안과 통행 여부를 확인할 담당자도 정해 줘.']
};

const badgeListBefore31 = badges25;
badges25 = function() {
  const badges = badgeListBefore31();
  badges[3][4] = [...owned].filter(id => (id >= 15 && id <= 19) || id === 22).length;
  return badges.concat([
    ['Regular Player','단골 플레이어','Complete 5 games','게임 5회 완료',played,5,100],
    ['Veteran Explorer','베테랑 탐험가','Complete 25 games','게임 25회 완료',played,25,350],
    ['Prompt Apprentice','프롬프트 입문자','Best average reaches 80','최고 평균 80점 달성',best,80,100],
    ['Prompt Expert','프롬프트 전문가','Best average reaches 95','최고 평균 95점 달성',best,95,400],
    ['Challenge Creator','챌린지 출제자','Submit one custom challenge','직접 만든 문제 1개 제출',extra.creator31.length,1,100],
    ['Outfit Stylist','코디 스타일리스트','Save an outfit preset','코디 프리셋 1개 저장',extra.outfits31.filter(Boolean).length,1,100],
    ['Project Finisher','프로젝트 완주자','Complete one guided project','가이드 프로젝트 1개 완료',extra.projects27.length,1,150]
  ]);
};

const drawBefore31 = draw21;
draw21 = function(kind,count,level,locale) {
  return drawBefore31(kind,count,level,locale).map(question => {
    const mission = featuredMissions31[question.id];
    if (!mission) return question;
    const [title,scenario,criteria] = mission[locale==='한국어'?1:0];
    question[0] = title;
    question[1] = scenario;
    question[2] = criteria;
    models.set(question,featuredExamples31[question.id][locale==='한국어'?1:0]);
    return question;
  });
};

function roundLimit31() {
  return scenario21[mode].filter(question => difficulty21 === 'All' || question.level === difficulty21).length;
}

const beginBefore31 = begin;
begin = function() {
  rounds = Math.min(rounds,roundLimit31());
  pendingRevision = null;
  revisionResult = null;
  beginBefore31();
};

function feedbackNote31(text, question, result) {
  if (result.copied) return L('Write the instructions in your own words.','자신의 표현으로 지시문을 다시 써 보세요.');
  const answerKey = norm22(text);
  const criteria = question[2].split(',').map(key => key.trim()).filter(Boolean);
  const missing = criteria.find(key => !answerKey.includes(norm22(key)));
  return missing ? L('Check whether you covered “'+missing+'”, and tell the AI what to do with it.','“'+missing+'” 조건이 반영됐는지 확인하고, AI가 무엇을 해야 할지 구체적으로 써 보세요.') :
    L('Make the requested output easy to verify.','결과물이 조건을 충족했는지 확인하는 방법을 적어 보세요.');
}


function openWorkshop(view) {
  workshopView = view;
  previewWorkshopItem = true;
  previewGear = null;
  tab = 'All';
  if (view === 'dress' && !owned.has(selected)) selected = [...owned][0] ?? 15;
  go('work');
}

function homeCard(title, description, icon, art, action, style) {
  return btn('<span class="homeCardTitle"><span aria-hidden="true">'+icon+'</span> '+title+'</span><span class="homeCardCopy">'+description+'</span>'+art, action, 'homeCard '+style);
}

const goBefore31 = go;
go = function(route) {
  if (route === 'play' && page === 'summary') {
    if (practiceRun) return launchPractice31(mode);
    if (mainPlayMode) {
      page = 'setup';
      notice = '';
      return render();
    }
  }
  return goBefore31(route);
};

const startBefore31 = startGame;
startGame = function(kind) {
  if (page !== 'practiceV3' && (page !== 'home' || kind !== 'game')) {
    practiceRun = false;
    mainPlayMode = null;
    rivals = 0;
  }
  return startBefore31(kind);
};

const pickBefore31 = pick;
pick = function(index) {
  previewWorkshopItem = true;
  previewGear = null;
  return pickBefore31(index);
};

const equipBefore31 = equip;
equip = function() {
  previewGear = null;
  return equipBefore31();
};

const workshopNames32 = ['리본','왕관','머리띠','마법사 모자','헤어스타일','헤드폰','선글라스','머리핀','천사 날개','목도리','분홍 후드','우비','파란 모험복','보라 드레스','우주복','흰 고양이','작은 시바','아기 슬라임','작은 새','펭귄'];
function removeWorkshopItem32(isGear) {
  previewWorkshopItem = false;
  if (isGear) removeSkyGear();
  else remove25();
}
function saveOutfit32(index) {
  outfit31(index,false);
  render();
}
const changeAvatar32 = sex;
sex = function(value) {
  changeAvatar32(value);
  save();
};
const academyCases = {
  kids: [
    ["🔎","A friend copied an AI answer into a class quiz. It sounded certain, but your textbook gives a different answer. Your group needs a way to decide what to trust.","친구가 AI 답변을 그대로 퀴즈에 썼어요. AI는 자신 있게 답했지만 교과서에는 다른 내용이 적혀 있어요. 모둠 친구들에게 무엇을 믿어야 할지 알려주고 싶어요.","an everyday example and a textbook check","일상 예시와 교과서 확인법"],
    ["🌧️","Your younger sibling thinks clouds are bags full of water. You want to explain rain with things you can see at home, such as steam and a cold glass.","동생은 구름이 물을 담은 주머니라고 생각해요. 주전자에서 나오는 김이나 차가운 유리컵처럼 집에서 볼 수 있는 것으로 비가 오는 이유를 설명하고 싶어요.","three illustrated steps","그림으로 그릴 수 있는 세 단계"],
    ["🦊","Your class has two minutes to read a story aloud. A timid fox and a noisy magpie both want the same apple. The ending should show how they solve it together.","교실에서 이야기를 읽을 시간은 2분이에요. 소심한 여우와 시끄러운 까치가 같은 사과를 발견했어요. 둘이 어떻게 힘을 합치는지 결말에 담고 싶어요.","a beginning, problem, and ending","시작·문제·결말이 있는 이야기"],
    ["🎈","Twelve classmates are planning a party with $30 and 25 minutes. One friend cannot eat nuts. You need a plan that includes a game, a snack, and time to clean up.","친구 12명이 30달러로 25분짜리 교실 파티를 준비해요. 한 친구는 견과류를 먹을 수 없어요. 간식, 놀이, 정리 시간을 모두 챙겨야 해요.","a budget and timetable","예산표와 시간표"],
    ["🔒","A player in a game chat asks your friend for a home address to send a prize. Your friend wants to reply without giving away private details and needs to know whom to ask for help.","게임 채팅에서 어떤 사람이 상품을 보내 준다며 친구의 집 주소를 물었어요. 친구는 개인정보를 알려주지 않고 답하고 싶고, 도움이 필요하면 누구에게 말해야 할지도 궁금해요.","a safe reply and help checklist","안전한 답장과 도움 요청 체크리스트"],
    ["🤝","Four classmates have ten minutes to play in a small classroom. One player cannot run and another is new. Everyone should have a turn without needing special equipment.","친구 네 명이 좁은 교실에서 10분 동안 놀아요. 한 친구는 달리기 어렵고, 다른 친구는 놀이가 처음이에요. 특별한 도구 없이 모두에게 차례가 돌아가야 해요.","simple rules and a turn order","쉬운 규칙과 차례 순서"],
    ["🎲","You have one die, a sheet of paper, and two pencils. Make a two-player game your friends can learn in one minute and finish before recess ends.","주사위 하나, 종이 한 장, 연필 두 자루가 있어요. 친구 두 명이 1분 안에 규칙을 배우고 쉬는 시간 안에 끝낼 수 있는 보드게임을 만들고 싶어요.","rules, a win condition, and a sample turn","게임 규칙·승리 조건·예시 차례"],
    ["🧪","Your group wants to compare how fast two paper bridges bend under coins. You have 20 minutes, identical paper, and no glue. Decide what to keep the same so the test is fair.","모둠에서 종이 다리 두 개에 동전을 올려 어느 쪽이 먼저 휘는지 비교하려고 해요. 시간은 20분이고 같은 종이와 동전만 있어요. 공평한 실험을 위해 무엇을 똑같이 해야 할까요?","an experiment plan and results table","실험 순서와 기록표"]
  ],
  adult: [
    ["🔎","A colleague wants to use a confident AI answer in a team memo, but the answer cites no source. You need a short explanation the team can use before repeating the claim.","동료가 AI 답변을 팀 메모에 넣으려 하지만, 답변에는 출처가 없어요. 팀이 내용을 공유하기 전에 AI가 틀릴 수 있는 이유와 확인 방법을 짧게 전달해야 해요.","a plain-language example and a verification step","쉬운 예시와 사실 확인 절차"],
    ["✉️","A customer reports a damaged order. They need a reply today, but the replacement has not been approved. You can ask for an order number and a photo through the support form.","고객이 주문 상품이 파손됐다고 연락했어요. 오늘 안에 답해야 하지만 교환은 아직 승인되지 않았어요. 고객센터 양식을 통해 주문 번호와 사진을 요청할 수 있어요.","a subject line and a short reply","메일 제목과 짧은 답장"],
    ["🗓️","Your team has 30 minutes to review a delayed delivery and decide whether to change the release date and who will notify customers. Two participants are joining remotely.","팀은 30분 안에 배송 지연을 검토하고 출시일을 바꿀지, 고객에게 누가 연락할지 결정해야 해요. 참석자 두 명은 원격으로 참여합니다.","a timed agenda with decision owners","시간과 결정 담당자가 있는 안건표"],
    ["🧳","Two adults have $500 for a weekend trip, including transport, food, and lodging. One prefers quiet activities and the other cannot walk far. Prices are estimates.","두 사람이 교통비·식비·숙박비를 포함해 500달러로 주말 여행을 계획해요. 한 사람은 조용한 활동을 좋아하고, 다른 사람은 오래 걷기 어려워요. 가격은 아직 확정되지 않았어요.","a two-day itinerary and a budget breakdown","이틀 일정표와 항목별 예산"],
    ["📋","A manager has five minutes before a status meeting. The project notes say the draft is ready, testing is blocked by missing access, and the deadline might slip. No revised date is confirmed.","관리자가 현황 회의까지 5분 남았어요. 프로젝트 초안은 완료됐지만 접근 권한 문제로 테스트가 막혔고, 마감일이 밀릴 수 있어요. 새 마감일은 확정되지 않았습니다.","a brief with progress, risks, and next actions","진행 상황·위험·다음 조치 요약"],
    ["🔐","A draft claims that a new feature cut support requests by 30%, but no report is cited. It also contains customer names and emails. You need a way to validate the claim before sharing it.","보고서 초안에는 새 기능이 문의를 30% 줄였다고 적혀 있지만 근거 자료가 없어요. 고객 이름과 이메일도 들어 있어요. 공유 전에 개인정보를 빼고 주장을 확인해야 합니다.","a redaction and verification checklist","개인정보 삭제 및 검증 체크리스트"],
    ["⚖️","Your team can launch on Friday with limited testing or wait a week to run accessibility checks. Waiting costs a marketing slot, but launching early could exclude users. The team lead needs a recommendation.","금요일에 제한된 테스트만 마치고 출시하거나, 1주 더 기다려 접근성 테스트를 할 수 있어요. 기다리면 홍보 일정을 놓치지만 서두르면 일부 사용자가 이용하기 어려울 수 있어요. 팀장은 권고안을 원합니다.","a comparison table with a recommendation","비교표와 권고안"],
    ["🚀","A three-person team must submit a proposal draft on Friday. One reviewer is available only on Thursday afternoon, and two sections depend on the same data. The data may arrive a day late.","세 명이 금요일까지 제안서 초안을 내야 해요. 검토자는 목요일 오후에만 시간이 되고, 제안서 두 부분이 같은 자료에 의존해요. 그 자료는 하루 늦게 도착할 수도 있어요.","a work plan with owners, deadlines, and a fallback","담당자·마감·대안이 있는 작업 계획"]
  ]
};

const academyPractice = [
  ['Define the task','무엇을 부탁할지 정하기','State what you want the AI to do and specify what a successful result should cover.','AI에게 맡길 일을 한 문장으로 정하고, 좋은 답변에 꼭 들어가야 할 내용을 알려주세요.'],
  ['Explain the audience','누구를 위한 답인지 설명하기','Say who will use the answer and why. Ask for a level of detail and tone that fit that person.','답을 읽을 사람이 누구인지, 왜 필요한지 알려주세요. 그 사람에게 맞는 말투와 설명 수준도 요청하세요.'],
  ['Specify the deliverable','결과물 모양 정하기','Ask for the suggested deliverable. Name the parts it must contain so you can use it right away.','아래 결과물 형식을 요청하세요. 답을 받자마자 쓸 수 있도록 꼭 들어갈 항목을 정해 주세요.'],
  ['Use the constraints','상황에 맞는 조건 넣기','Use a specific limit or fact from the scenario and say what the AI should avoid or leave uncertain.','상황에 나온 구체적인 조건을 넣고, AI가 피해야 할 것 또는 확정해서는 안 되는 것을 알려주세요.'],
  ['Verify the result','답을 확인하고 다듬기','Ask how you can check one important part of the answer, and what the AI should change if it fails that check.','답변에서 중요한 부분 하나를 어떻게 확인할지 물어보고, 확인 결과에 따라 무엇을 고쳐야 하는지도 요청하세요.']
];

function academyStepName(chapter, step) {
  const [, , , format, formatKo] = academyCases[track26][chapter];
  return step === 2 ? L('Request '+format, formatKo+' 요청하기') : L(academyPractice[step][0],academyPractice[step][1]);
}

function explainAcademyCourse(shell, resumeChapter) {
  const header = shell.querySelector('progress').closest('.panel');
  const completed = progress26(track26);
  header.querySelector('h2').textContent = L(completed+' of 40 exercises completed','실습 40개 중 '+completed+'개 완료');
  const intro = track26 === 'kids'
    ? L('Choose a story, a school challenge, or an everyday question. Open a card to see its five exercises.','이야기, 학교 활동, 일상 질문 중 하나를 골라 봐요. 카드를 열면 실습 다섯 개가 나와요.')
    : L('Choose a real-world task. Open a card to practice writing an AI request in five ways.','이메일, 회의, 업무 계획처럼 연습하고 싶은 상황을 골라 보세요. 카드를 열면 다섯 가지 실습이 나와요.');
  header.insertAdjacentHTML('afterend', '<p class="academyIntro">'+esc(intro)+'</p><div class="academyCases"></div>');
  const cards = shell.querySelector('.academyCases');
  const tasks = language === '한국어' ? topicsKo26[track26] : topics26[track26];
  const buttons = [...shell.querySelectorAll('button[onclick^="openLesson26("]')];

  academyCases[track26].forEach(([icon, situation, situationKo], chapter) => {
    const first = chapter * academyPractice.length;
    const steps = buttons.slice(first,first+academyPractice.length);
    const finished = steps.filter((_,step) => extra.learn26[track26+':'+(first+step)]).length;
    const card = document.createElement('details');
    card.className = 'academyCase';
    card.open = chapter === resumeChapter;
    card.innerHTML = '<summary><span class="academyCaseIcon" aria-hidden="true">'+icon+'</span><strong>'+esc(tasks[chapter])+'</strong><span class="academyCaseCount">'+L(finished+' of 5',finished+'/5 완료')+'</span></summary>'+
      '<p class="academyCaseStory">'+esc(L(situation,situationKo))+'</p><div class="academySteps"></div>';
    const list = card.querySelector('.academySteps');
    const oldPanel = steps[0].closest('.panel');
    steps.forEach((button, step) => {
      const done = extra.learn26[track26+':'+(first+step)];
      button.textContent = (done ? '✓ ' : '')+(step+1)+'. '+academyStepName(chapter,step);
      list.append(button);
    });
    oldPanel.remove();
    cards.append(card);
  });
}

function lessonBrief33() {
  const chapter = Math.floor(lesson26 / academyPractice.length);
  const step = lesson26 % academyPractice.length;
  const [, situation, situationKo, format, formatKo] = academyCases[track26][chapter];
  return [
    lessonTopic26(),
    L(situation,situationKo),
    L(academyPractice[step][2],academyPractice[step][3]),
    L(format,formatKo)
  ];
}

function openDeveloperNote() {
  if (document.getElementById('developerNoteDialog')) return;
  const dialog = document.createElement('dialog');
  dialog.id = 'developerNoteDialog';
  dialog.setAttribute('aria-labelledby','developerNoteTitle');
  dialog.style.cssText = 'width:min(90vw,420px);max-height:85vh;max-height:85dvh;overflow:auto;background:#183b72;color:white;border:2px solid #8cdcff;border-radius:16px;padding:16px';
  dialog.innerHTML = '<form><h2 id="developerNoteTitle"></h2><label for="developerNoteMessage"></label>'+
    '<textarea id="developerNoteMessage" required minlength="5" maxlength="300" rows="5" style="width:100%;margin-top:8px"></textarea>'+
    '<p class="developerNoteHint"></p><p role="status"></p><button type="submit"></button> <button type="button"></button></form>';
  const form = dialog.querySelector('form');
  const message = form.querySelector('textarea');
  const status = form.querySelector('[role="status"]');
  const submit = form.querySelector('[type="submit"]');
  const close = form.querySelector('[type="button"]');
  dialog.querySelector('h2').textContent = L('A note to the developer','개발자에게 한마디');
  form.querySelector('label').textContent = L('How was the game? Tell the developer what stood out.','게임을 해 보니 어땠나요? 기억에 남은 점이나 플레이 소감을 남겨 주세요.');
  form.querySelector('.developerNoteHint').textContent = L('5–300 characters. Your note is private. Please leave out personal information.','5~300자. 후기는 공개되지 않아요. 개인정보는 적지 말아 주세요.');
  submit.textContent = L('Send note','후기 보내기');
  close.textContent = L('Close','닫기');
  close.onclick = () => dialog.close();
  dialog.addEventListener('close', () => dialog.remove());
  dialog.addEventListener('cancel', event => {
    if (close.disabled) event.preventDefault();
  });
  form.onsubmit = async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const note = message.value.trim();
    if ([...note].length < 5) {
      status.textContent = L('Please write at least five characters.','후기를 5자 이상 적어 주세요.');
      message.focus();
      return;
    }
    submit.disabled = close.disabled = true;
    message.readOnly = true;
    status.textContent = L('Sending…','보내는 중…');
    try {
      const response = await fetch("https://bpqjttzzhhsctpbjkmrm.supabase.co/rest/v1/game_developer_notes", {
        method: 'POST',
        headers: {apikey:"sb_publishable_3sw-ua1p_734QZlMrZYU3A_oCfGljbQ",'Content-Type':'application/json',Prefer:'return=minimal'},
        body: JSON.stringify({message:note})
      });
      if (!response.ok) throw new Error('Developer note could not be saved');
      form.querySelector('label').hidden = message.hidden = submit.hidden = true;
      form.querySelector('.developerNoteHint').hidden = true;
      status.textContent = L('Thanks! Your note was sent.','후기를 보냈어요. 고맙습니다!');
    } catch {
      status.textContent = L('Could not send your note. Please try again.','후기를 보내지 못했어요. 다시 시도해 주세요.');
      message.readOnly = submit.disabled = false;
    } finally {
      close.disabled = false;
    }
  };
  document.body.append(dialog);
  dialog.showModal();
}

let lastRenderedGamePage;
const renderBeforeV3 = render;
render = function() {
  const challengeWasOpen = document.querySelector("#challengeV3")?.open;
  const extrasWereOpen = document.querySelector(".homeExtras")?.open;
  renderBeforeV3();
  const app = document.getElementById('app');
  // Hide sample ads during testing, including slots generated by older renderers.
  app.querySelectorAll('.ad, .rail24, .bottom24, .fixedAd251').forEach(slot => slot.remove());
  const shell = app.querySelector('.shell');
  if (!shell) return;
  shell.classList.remove('reserved32');
  if (page !== 'home') {
    shell.classList.add('gameInterior32');
    for (const button of shell.querySelectorAll('button')) {
      if (/^♫.*V2\.0$/.test(button.textContent.trim())) button.textContent = L('Settings','설정');
    }
  }
  const copy = homeCopy[language] || homeCopy.English;
  if (page === 'home') {
    shell.classList.add('homeV3');
    const header = shell.querySelector('.head');
    const title = header.querySelector('h1');
    const languageOptions = Object.keys(homeCopy).map((name, i) => '<option value="'+name+'" '+(name === language ? 'selected' : '')+'>'+homeFlags[i]+' '+name+'</option>').join('');
    header.innerHTML = '<div class="homeBrand">'+sprite31(characterSheet,2,'robot31')+'<div><h1>'+esc(title.textContent)+'</h1><p>'+L('Learn AI prompts through play!','게임으로 배우는 AI 프롬프트 사용법!')+'</p></div></div><div class="homeTools"><select aria-label="'+copy[14]+'" onchange="setGameLanguage(this.value)">'+languageOptions+'</select>'+btn(copy[12],"go('sound')")+'<div class="homeHelpTools">'+btn(L('Guide','게임 방법'),'guide31()')+
      '<button type="button" class="homeDeveloperFeedback">'+L('A note to the developer','개발자에게 한마디')+'</button></div></div>';
    header.querySelector('.homeDeveloperFeedback').onclick = openDeveloperNote;

    const layout = shell.querySelector('.layout');
    const rightPanels = layout.querySelector('.right');
    const creatorForm = shell.querySelector('.dailyBox25');
    const modeContent = shell.querySelector('.modeHome28');
    const badges = badges25();
    const claimed = extra.badges25 || [];
    const achieved = badges.filter((badge, index) => badge[4] >= badge[5] || claimed.includes(index)).length;
    const currentTitle = playerTitles.find(title => title.id === extra.playerTitle && titleUnlocked(title,badges));
    const nextTitle = playerTitles.find(title => !titleUnlocked(title,badges));
    const titleLabel = currentTitle ? '<p class="profileTitle31">'+display(currentTitle.name)+'</p>' : '';
    const nextGoal = nextTitle ? '<p class="goal31">'+L(badges[nextTitle.badge][2],badges[nextTitle.badge][3])+' → '+display(nextTitle.name)+'</p>' : '';
    const labels = playLabels[language] || playLabels.English;
    const statText = achieved+' / '+badges.length;
    layout.classList.add('homeGrid');
    layout.innerHTML = '<aside class="homeProfile"><section class="homePanel"><h2>👤 '+copy[0]+'</h2><div class="profilePortrait">'+portrait31(gender)+'</div>'+titleLabel+'<p class="profilePoints">🪙 '+new Intl.NumberFormat(document.documentElement.lang).format(points)+' P</p>'+btn('👕 '+copy[1],"openWorkshop('dress')",'dressV3')+btn('🛒 '+copy[2],"openWorkshop('shop')")+'</section><section class="homePanel"><h2>🏆 '+copy[3]+'</h2><div class="badgePreview" aria-hidden="true">'+[3,4,5].map(index=>sprite31(rewardSheet,index,'rewardSprite31')).join('')+'</div>'+nextGoal+'<progress aria-label="'+copy[3]+'" max="'+badges.length+'" value="'+achieved+'"></progress>'+btn(copy[3]+' · '+statText,"go('badges')")+'</section></aside><main class="homeMain">'+homeCard(copy[4],copy[5],'🎮','',"launchPlay31('solo')",'playV3')+'<div class="playModes31">'+btn(labels[0],"launchPlay31('solo')",'mint')+btn(labels[1]+' <small>'+labels[2]+'</small>',"launchPlay31('multi')",'purple')+'</div><div class="homeCards">'+homeCard(copy[6],copy[7],'🎯','<span class="cardArt" aria-hidden="true"></span>',"go('practiceV3')",'practiceV3')+homeCard(copy[8],copy[9],'🎓','<span class="cardArt" aria-hidden="true"></span>',"go('academy26')",'learningV3')+homeCard(copy[10],copy[11],'🏆','<span class="cardArt" aria-hidden="true"></span>',"document.querySelector(\'#challengeV3\').open=true;document.querySelector(\'#challengeV3 summary\').focus();",'challengeV3')+'</div><details id="challengeV3"><summary>'+copy[10]+'</summary><p>'+L('Submissions are saved on this device for review.','출제한 문제는 검토용으로 이 기기에 저장됩니다.')+'</p></details><details class="homeExtras"><summary>'+L('Progress and game modes','진행 상황 및 게임 모드')+'</summary><div class="tabs">'+btn(L('Kids','어린이'),"startGame('kids')")+btn(L('Adult Practical','성인 실무'),"startGame('adult')")+btn(L('Conversation Project','대화형 프로젝트'),"go('project27')")+'</div></details></main>';
    const challenge = layout.querySelector('#challengeV3');
    challenge.open = Boolean(challengeWasOpen);
    if (creatorForm?.querySelector('#creator31')) {
      creatorForm.querySelector('#creator31').setAttribute('aria-label', copy[10]);
      creatorForm.querySelector('#creatorMsg31').setAttribute('role', 'status');
      challenge.append(creatorForm);
    } else {
      const today = day31().day;
      const count = extra.creator31.filter(entry => entry.day === today).length;
      challenge.insertAdjacentHTML('beforeend','<div class="dailyBox25"><textarea id="creator31" maxlength="1500" aria-label="'+copy[10]+'"></textarea><div class="dailyRow27">'+btn(L('Submit question','문제 제출'),'submitCreator31()','yellow')+'<p id="creatorMsg31" role="status">'+count+'/3</p>'+btn(L('My submissions','내 출제 내역'),"go('creator31')")+'</div></div>');
    }
    const oldExtras = layout.querySelector('.homeExtras');
    oldExtras.open = Boolean(extrasWereOpen);
    if (modeContent) oldExtras.append(modeContent);
    if (rightPanels) oldExtras.append(...rightPanels.children);
  }
  if (page === 'practiceV3') {
    shell.innerHTML = btn(L('Back to Main','메인으로'),"go('home')")+panel(copy[6], '<p>'+copy[13]+'</p><div class="tabs">'+btn(L('Kids','어린이'),"launchPractice31('kids')")+btn(L('Adult Practical','성인 실무'),"launchPractice31('adult')")+btn(L('Conversation Project','대화형 프로젝트'),"go('project27')")+'</div>');
  }
  if (page === 'work') {
    const shop = workshopView === 'shop';
    shell.classList.add('workshop32');
    const activeId = previewGear ?? selected;
    const category = id => skyGear.find(item => item.id === id)?.slot ?? Math.floor(id / 5);
    const visible = [...names.map((_,id) => id), ...skyGear.map(item => item.id)].filter(id =>
      (shop || owned.has(id)) && (tab === 'All' || cats[category(id)] === tab));
    const itemName = id => skyGear.find(item => item.id === id)?.name ? display(skyGear.find(item => item.id === id).name) : (language === '한국어' ? workshopNames32[id] : names[id]);
    const gear = skyGear.find(item => item.id === activeId);
    const selectedVisible = visible.includes(activeId);
    const worn = equipped[category(activeId)] === activeId;
    const art = id => id >= 20 ? sprite31(rewardSheet,id-20,'itemArt32') : '<img class="itemArt32" src="'+A['layer'+id]+'" alt="">';
    const cost = id => skyGear.find(item => item.id === id)?.cost ?? prices[id];
    const header = shell.querySelector('.head');
    header.innerHTML = btn(L('← Back to Main','← 메인으로'),"go('home')")+'<h1>'+copy[shop?2:1]+'</h1><span class="balance32">🪙 '+new Intl.NumberFormat(document.documentElement.lang).format(points)+' P</span>';
    document.title = copy[shop?2:1]+' · '+(titles30[language]||titles30.English);
    shell.querySelector('.work').outerHTML = '<div class="workshopGrid32"><section class="wardrobePanel32"><h2>'+L('Avatar preview','캐릭터 미리보기')+'</h2><div class="avatarScene32">'+portrait31(gender,selectedVisible&&previewWorkshopItem?{id:activeId,slot:category(activeId)}:null)+'</div>'+
      (!shop?'<div class="wardrobeActions32">'+btn(L('Female','여성'),"sex('female')",gender==='female'?'mint':'')+btn(L('Male','남성'),"sex('male')",gender==='male'?'mint':'')+'</div>':'')+
      (selectedVisible?'<p class="selected32">'+esc(itemName(activeId))+' · '+(worn?L('Equipped','착용 중'):L('Preview','미리보기'))+'</p><div class="wardrobeActions32">'+btn(worn?L('Remove','착용 해제'):owned.has(activeId)?L('Equip','착용'):L('Buy and equip','구매하고 착용')+' · '+cost(activeId)+' P',worn?'removeWorkshopItem32('+Boolean(gear)+')':gear?'equipSkyGear()':'equip()','mint')+'</div>':'')+
      (notice?'<p role="status">'+esc(notice)+'</p>':'')+'</section><section class="wardrobePanel32"><h2>'+L(shop?'Shop items':'My items',shop?'상점 아이템':'내 아이템')+'</h2><div class="wardrobeActions32">'+['All',...cats].map((name,index)=>btn(L(name,['전체','헤어·모자','액세서리','의상','펫'][index]),"filter('"+name+"')",tab===name?'purple':'')).join('')+'</div><div class="wardrobeTiles32">'+visible.map(id=>btn(art(id)+'<strong>'+esc(itemName(id))+'</strong><small>'+(equipped[category(id)]===id?L('Equipped','착용 중'):owned.has(id)?L('Owned','보유 중'):cost(id)+' P')+'</small>',id>=20?'selectSkyGear('+id+')':'pick('+id+')','wardrobeTile32'+(id===activeId?' active32':''))).join('')+'</div>'+
      (!visible.length?'<p class="empty32">'+L('You don’t own any items in this category yet.','이 카테고리에 보유한 아이템이 아직 없어요.')+'</p>':'')+
      btn(copy[shop?1:2],"openWorkshop('"+(shop?'dress':'shop')+"')")+'</section></div>';
    for (const button of shell.querySelectorAll('button[onclick="removeSkyGear()"], button[onclick="equipSkyGear()"]')) button.disabled = !owned.has(activeId) && points < cost(activeId);
    const presets = [...shell.querySelectorAll('.panel')].find(node => node.querySelector('button[onclick^="outfit31("]'));
    if (presets) presets.remove();
    if (!shop) {
      shell.querySelector('.workshopGrid32').insertAdjacentHTML('afterend','<div class="wardrobeExtras32">'+panel(L('Outfit presets','코디 저장'),'<div class="presets32">'+[0,1,2].map(index=>'<div><strong>'+L('Slot ','슬롯 ')+(index+1)+'</strong><small>'+ (extra.outfits31[index]?L('Saved','저장됨'):L('Empty','비어 있음'))+'</small>'+btn(L('Save','저장'),'saveOutfit32('+index+')')+(extra.outfits31[index]?btn(L('Load','불러오기'),'outfit31('+index+',true)'):'')+'</div>').join('')+'</div>')+titlesPanel31(badges25())+'</div>');
    }
  }
  if (page === 'badges') {
    const iconByIndex = {0:3,1:5,2:3,3:4,6:5,8:3,9:3,10:5,11:5,12:3,13:4,14:5};
    shell.querySelectorAll('.badgeArt25').forEach((art,index) => {
      if (Object.hasOwn(iconByIndex,index)) art.outerHTML = sprite31(rewardSheet,iconByIndex[index],'badgeIcon31');
    });
  }
  if (page === 'setup' || page === 'challenge') {
    const avatar = shell.querySelector('.prep24 > aside .avatar24');
    if (avatar) avatar.outerHTML = portrait31(gender);
  }
  if (page === 'setup') {
    const available = roundLimit31();
    if (rounds > available) {
      rounds = available;
      render();
      return;
    }
    const roundButtons = shell.querySelectorAll('button[onclick^="rounds="]');
    const roundPanel = roundButtons[0]?.closest('.panel');
    if (roundPanel) {
      const title = mode === 'kids' ? L('Kids practice','어린이 연습') :
        mode === 'adult' ? L('Adult practice','성인 연습') :
        mainPlayMode === 'multi' ? L('Multiplayer test','멀티플레이 테스트') : L('Single player','싱글플레이');
      const intro = L('Read a situation, write a request to AI, and get feedback.','상황을 읽고 AI에게 보낼 요청을 써 보세요. 제출하면 점수와 피드백을 받을 수 있어요.');
      roundPanel.insertAdjacentHTML('beforebegin', '<header class="gameSetupIntro"><h1>'+esc(title)+'</h1><p>'+esc(intro)+'</p></header>');
      const roundHelp = roundPanel.querySelector('p');
      if (roundHelp) roundHelp.textContent = L('Choose how many questions to answer. One round is one question.','풀 문제 수를 선택하세요. 한 라운드에 한 문제를 풀어요.');
    }
    roundButtons.forEach(button => {
      const count = Number(button.getAttribute('onclick').match(/\d+/)[0]);
      button.disabled = count > available;
      button.setAttribute('aria-pressed', String(count === rounds));
    });
    const difficultyPanel = shell.querySelector("button[onclick^='chooseDifficulty21']")?.closest('.panel');
    const difficultyHelp = difficultyPanel?.querySelector('p');
    if (difficultyHelp) difficultyHelp.textContent = L('New here? Try Easy. This selection has '+available+' available questions.', '처음이라면 쉬움부터 해보세요. 현재 선택에서는 '+available+'문제 중에서 골라 나와요.');
    const start = shell.querySelector('button[onclick="begin()"]');
    if (start) start.textContent = L('Start · '+rounds+(rounds === 1 ? ' question' : ' questions'), rounds+'문제 시작하기');
    const solo = shell.querySelector('button[onclick="chooseRivals(0)"]');
    if (solo && mainPlayMode === 'solo') solo.closest('.panel')?.remove();
    if (solo && mainPlayMode === 'multi') solo.remove();
  }
  if (page === 'challenge' && feedback) {
    const question = deck[round];
    const improvement = '<p>'+esc(feedbackNote31(answer,question,feedback))+'</p>';
    const revision = revisionResult?.question === question ? revisionResult : null;
    const retry = practiceRun && (pendingRevision === question ?
      '<div id="revision31"><textarea aria-label="'+L('Revised prompt','수정한 프롬프트')+'">'+esc(revision?.text ?? answer)+'</textarea>'+btn(L('Check revision','수정본 확인'),'checkRevision31()')+(revision?'<p role="status">'+revision.result.score+'/100 · '+esc(feedbackNote31(revision.text,question,revision.result))+'</p>':'')+'</div>' :
      btn(L('Revise in practice','수정해서 다시 제출'),'revisePractice31()','mint'));
    const note = panel(L('What to improve','이렇게 고쳐 보세요'),improvement+(retry||''),'feedbackNote31');
    const main = shell.querySelector('.challenge24 main .panel');
    if (main) main.insertAdjacentHTML('afterend',note);
  }
  if (page === 'academy26' || page === 'lesson26') {
    const title = shell.querySelector('.bar');
    if (title) title.textContent = copy[8];
  }
  if (page === 'academy26') explainAcademyCourse(shell, lastRenderedGamePage === 'lesson26' ? Math.floor(lesson26 / academyPractice.length) : -1);
  lastRenderedGamePage = page;
  if (page === 'lesson26') {
    const input = shell.querySelector('#lessonInput26');
    const [topic, situation, goal, requirement] = lessonBrief33();
    const exercise = input.closest('.panel');
    exercise.querySelector('.bar').textContent = topic;
    const stepTitle = exercise.querySelector('h3');
    if (stepTitle) stepTitle.textContent = academyStepName(Math.floor(lesson26 / academyPractice.length),lesson26 % academyPractice.length);
    const oldHint = input.previousElementSibling;
    if (oldHint?.tagName === 'P') oldHint.remove();
    const parts = [[L('Situation','상황'),situation],[L('Your task','이번 실습'),goal],[L('Deliverable','받을 결과물'),requirement]];
    input.insertAdjacentHTML('beforebegin','<dl class="lessonBrief33">'+parts.map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl><label class="lessonInputLabel33" for="lessonInput26">'+L('Write the prompt you would send to the AI','AI에게 보낼 프롬프트를 작성하세요')+'</label>');
    input.placeholder = L('Write your prompt here…','여기에 프롬프트를 작성하세요…');
    exercise.querySelector('button[onclick="submitLesson26()"]').textContent = L('Submit prompt','프롬프트 제출');
  }
  if (page === 'sound') {
    const title = shell.querySelector('.bar');
    if (title) title.textContent = copy[12];
  }
};
render();
