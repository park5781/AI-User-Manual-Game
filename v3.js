/* V3 home uses the existing game routes and saved player state. */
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

function openWorkshop(view) {
  workshopView = view;
  tab = 'All';
  if (view === 'dress' && !owned.has(selected)) selected = [...owned][0] ?? 15;
  go('work');
}

function homeCard(title, description, icon, art, action, style) {
  return btn('<span class="homeCardTitle"><span aria-hidden="true">'+icon+'</span> '+title+'</span><span class="homeCardCopy">'+description+'</span>'+art, action, 'homeCard '+style);
}

const renderBeforeV3 = render;
render = function() {
  const challengeWasOpen = document.querySelector("#challengeV3")?.open;
  const extrasWereOpen = document.querySelector(".homeExtras")?.open;
  renderBeforeV3();
  const shell = document.querySelector('#app .shell');
  if (!shell) return;
  const copy = homeCopy[language] || homeCopy.English;
  if (page === 'home') {
    shell.classList.add('homeV3');
    const header = shell.querySelector('.head');
    const title = header.querySelector('h1');
    const languageOptions = Object.keys(homeCopy).map((name, i) => '<option value="'+name+'" '+(name === language ? 'selected' : '')+'>'+homeFlags[i]+' '+name+'</option>').join('');
    header.innerHTML = '<div class="homeBrand">'+img('logo')+'<div><h1>'+esc(title.textContent)+'</h1><p>'+L('Learn AI prompts through play!','게임으로 배우는 AI 프롬프트 사용법!')+'</p></div></div><div class="homeTools"><select aria-label="'+copy[14]+'" onchange="setGameLanguage(this.value)">'+languageOptions+'</select>'+btn(copy[12],"go('sound')")+btn(L('Guide','게임 방법'),'guide31()')+'</div>';

    const layout = shell.querySelector('.layout');
    const rightPanels = layout.querySelector('.right');
    const creatorForm = shell.querySelector('.dailyBox25');
    const modeContent = shell.querySelector('.modeHome28');
    const badges = badges25();
    const achieved = badges.filter(badge => badge[4] >= badge[5]).length;
    const statText = achieved+' / '+badges.length;
    layout.classList.add('homeGrid');
    layout.innerHTML = '<aside class="homeProfile"><section class="homePanel"><h2>👤 '+copy[0]+'</h2><div class="profilePortrait">'+avatar24(gender)+'</div><p class="profilePoints">🪙 '+new Intl.NumberFormat(document.documentElement.lang).format(points)+' P</p>'+btn('👕 '+copy[1],"openWorkshop('dress')",'dressV3')+btn('🛒 '+copy[2],"openWorkshop('shop')")+'</section><section class="homePanel"><h2>🏆 '+copy[3]+'</h2><div class="badgePreview" aria-hidden="true">🏆 🏅 👑</div><progress aria-label="'+copy[3]+'" max="'+badges.length+'" value="'+achieved+'"></progress>'+btn(copy[3]+' · '+statText,"go('badges')")+'</section></aside><main class="homeMain">'+homeCard(copy[4],copy[5],'🎮','',"startGame('game')",'playV3')+'<div class="homeCards">'+homeCard(copy[6],copy[7],'🎯','<span class="cardArt" aria-hidden="true"></span>',"go('practiceV3')",'practiceV3')+homeCard(copy[8],copy[9],'🎓','<span class="cardArt" aria-hidden="true"></span>',"go('academy26')",'learningV3')+homeCard(copy[10],copy[11],'🏆','<span class="cardArt" aria-hidden="true"></span>',"document.querySelector(\'#challengeV3\').open=true;document.querySelector(\'#challengeV3 summary\').focus();",'challengeV3')+'</div><details id="challengeV3"><summary>'+copy[10]+'</summary><p>'+L('Submissions are saved on this device for review.','출제한 문제는 검토용으로 이 기기에 저장됩니다.')+'</p></details><details class="homeExtras"><summary>'+L('Progress and game modes','진행 상황 및 게임 모드')+'</summary><div class="tabs">'+btn(L('Kids','어린이'),"startGame('kids')")+btn(L('Adult Practical','성인 실무'),"startGame('adult')")+btn(L('Conversation Project','대화형 프로젝트'),"go('project27')")+'</div></details></main>';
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
    shell.innerHTML = btn(L('Back to Main','메인으로'),"go('home')")+panel(copy[6], '<p>'+copy[13]+'</p><div class="tabs">'+btn(L('Kids','어린이'),"startGame('kids')")+btn(L('Adult Practical','성인 실무'),"startGame('adult')")+btn(L('Conversation Project','대화형 프로젝트'),"go('project27')")+'</div>');
  }
  if (page === 'work') {
    const title = shell.querySelector('.head h1');
    if (title) title.textContent = workshopView === 'dress' ? copy[1] : copy[2];
    const stage = shell.querySelector('.stage');
    if (stage) {
      stage.parentElement.classList.toggle('workshopShop', workshopView === 'shop');
      if (workshopView === 'dress') {
        shell.querySelectorAll('.tile').forEach(tile => {
          const item = Number(tile.getAttribute('onclick').match(/\d+/)?.[0]);
          if (!owned.has(item)) tile.remove();
        });
      }
    }
  }
  if (page === 'academy26' || page === 'lesson26') {
    const title = shell.querySelector('.bar');
    if (title) title.textContent = copy[8];
  }
  if (page === 'sound') {
    const title = shell.querySelector('.bar');
    if (title) title.textContent = copy[12];
  }
};
render();
