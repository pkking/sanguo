/* 三国小英雄 · 游戏逻辑（无依赖，纯静态） */
(function () {
  'use strict';

  var DATA = window.SANGUO_DATA;
  var STORAGE_KEY = 'sanguo-progress-v2';
  var app = document.getElementById('app');

  var SUBJECT_LABEL = { math: '数学', chinese: '语文', english: '英语' };

  // 仅作预告，保持可玩章节、解锁顺序与旧存档一致。
  var previews = [
    ['🏠', '三顾茅庐'], ['🏹', '草船借箭'],
    ['🔥', '赤壁之战'], ['🎼', '空城计']
  ];
  var lines = window.Narration;
  var voice = window.Voice;
  var victories = [['🐴', 'jump'], ['🍑', 'roll'], ['🪶', 'wave'], ['💌', 'fly']];
  var lastVictory = -1;

  var progress = loadProgress();
  var view = { name: 'home' };
  var quiz = null;
  var horse = [0, 1, 2].includes(progress.horse) ? progress.horse : 0;
  var trail = window.Trail;

  /* ---------- 存储 ---------- */

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object' && parsed.completed) return parsed;
    } catch (e) { /* 忽略损坏数据 */ }
    return { completed: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) { /* 隐私模式等情况下忽略 */ }
  }

  function isUnlocked(index) {
    if (index === 0) return true;
    return !!progress.completed[DATA.chapters[index - 1].id];
  }

  /* ---------- 声音 ---------- */

  var audioCtx = null;

  function getAudioCtx() {
    if (audioCtx) return audioCtx;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try { audioCtx = new Ctx(); } catch (e) { audioCtx = null; }
    return audioCtx;
  }

  function playTones(freqs, dur) {
    var ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    var t = ctx.currentTime;
    freqs.forEach(function (f, i) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      var start = t + i * dur * 0.85;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    });
  }

  function playCorrect() { playTones([523.25, 659.25, 783.99], 0.16); }
  function playWrong() { playTones([246.94, 196.0], 0.22); }
  function playWin() { playTones([523.25, 659.25, 783.99, 1046.5], 0.2); }
  function playCombo(level) {
    var base = [659.25, 783.99, 1046.5];
    playTones(base.slice(0, Math.min(level + 1, 3)).concat(level >= 2 ? [1318.5] : []), 0.12);
  }

  /* ---------- 朗读 ---------- */

  function encourage(choices) {
    voice.speak(choices[Math.floor(Math.random() * choices.length)], 'zh-CN', true);
  }

  /* ---------- 工具 ---------- */

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function completedCount() {
    return DATA.chapters.filter(function (c) { return progress.completed[c.id]; }).length;
  }

  /* ---------- 视图切换 ---------- */

  function render() {
    voice.stop();
    if (view.name === 'home') renderHome();
    else if (view.name === 'story') renderStory(view.chapterIndex);
    else if (view.name === 'quiz') renderQuiz();
    else if (view.name === 'reward') renderReward(view.chapterIndex);
    var toggle = app.querySelector('[data-auto-voice]');
    if (toggle) voice.bind(toggle);
    window.scrollTo(0, 0);
  }

  function goHome() {
    quiz = null;
    view = { name: 'home' };
    render();
  }

  function goStory(index) {
    view = { name: 'story', chapterIndex: index };
    render();
  }

  /* ---------- 首页 ---------- */

  function renderHome() {
    var done = completedCount();
    var total = DATA.chapters.length;
    var target = progress.trip && DATA.chapters.findIndex(c => c.id === progress.trip.id);
    if (!Number.isInteger(target) || target < 0 || !isUnlocked(target)) target = done === total ? 0 : done;
    var destination = DATA.chapters[target];
    var html = '' +
      '<header class="hero">' +
        '<h1>' + esc(DATA.title) + '</h1>' +
        '<p>点一匹小马，去' + esc(destination.title === '桃园结义' ? '桃园' : '第 ' + (target + 1) + ' 关') + '送信！</p>' +
        trail.scene(horse) +
      '</header>' +
      '<div class="route-title"><strong>送信路线</strong><button class="btn-speak small" data-auto-voice></button><span>英雄卡 ' + done + ' / ' + total + '</span></div>' +
      '<main class="chapter-list">';

    DATA.chapters.forEach(function (ch, i) {
      var unlocked = isUnlocked(i);
      var finished = !!progress.completed[ch.id];
      var status = progress.trip?.id === ch.id ? '继续送信 · 已走 ' + progress.trip.step + ' 步' : finished ? '已送达 · 再玩一次' : (unlocked ? '听故事，去送信' : '先通过上一关');
      html += '' +
        '<button class="chapter-card' + (unlocked ? '' : ' locked') + (finished ? ' done' : '') + '"' +
        ' data-action="open-chapter" data-index="' + i + '"' + (unlocked ? '' : ' disabled') + '>' +
          '<span class="chapter-num">' + (i + 1) + '</span>' +
          '<span class="chapter-emoji">' + esc(ch.emoji) + '</span>' +
          '<span class="chapter-info">' +
            '<span class="chapter-title">' + esc(ch.title) + '</span>' +
            '<span class="chapter-status">' + (unlocked ? status : '🔒 ' + status) + '</span>' +
          '</span>' +
          (finished ? '<span class="chapter-check">✅</span>' : '') +
        '</button>';
    });

    html += '<section class="roadworks" aria-label="后续故事预告">' +
      '<button class="work-sign" data-action="hear-preview"><span aria-hidden="true">👷‍♂️</span>' +
      '<span><strong>后续故事 · 爸爸施工中 🚧</strong><br>叮叮当！爸爸在给小马铺新路啦！ 🔊</span></button>' +
      '<ul>' + previews.map(function (stop) {
        return '<li><span aria-hidden="true">' + stop[0] + '</span>' + esc(stop[1]) + '</li>';
      }).join('') + '</ul></section></main>' +
      '<footer class="footer">' +
        '<p>答对题目，帮三国英雄过关！</p>' +
        '<p class="app-version">版本 ' + esc(document.querySelector('meta[name="app-version"]')?.content || '开发版') + '</p>' +
      '</footer>';

    app.innerHTML = html;

    app.querySelector('[data-action="hear-preview"]').onclick = () => voice.speak(lines.construction);
    app.querySelectorAll('[data-horse]').forEach(function (btn) {
      btn.onclick = function () {
        horse = Number(btn.dataset.horse);
        progress.horse = horse;
        saveProgress();
        playTones([440, 660], 0.12);
        startQuiz(target);
      };
    });
    app.querySelectorAll('[data-action="open-chapter"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = Number(btn.getAttribute('data-index'));
        if (isUnlocked(i)) goStory(i);
      });
    });
  }

  /* ---------- 故事页 ---------- */

  function renderStory(index) {
    var ch = DATA.chapters[index];
    var html = '' +
      '<header class="topbar">' +
        '<button class="btn-ghost" data-action="home">← 返回</button>' +
        '<span class="topbar-title">第 ' + (index + 1) + ' 关 · ' + esc(ch.title) + '</span>' +
        '<span class="topbar-spacer"></span>' +
      '</header>' +
      '<main class="story-page">' +
        '<div class="story-card">' +
          '<div class="story-emoji">' + esc(ch.emoji) + '</div>' +
          '<h2>' + esc(ch.title) + '</h2>' +
          '<p class="story-text">' + esc(ch.story) + '</p>' +
          '<button class="btn-speak" data-action="speak-story">🔊 听故事</button>' +
        '</div>' +
        '<div class="story-tip">' +
          '<span>🎯 本关共 ' + ch.questions.length + ' 题：' +
            countBySubject(ch.questions) + '</span>' +
        '</div>' +
        '<button class="btn-primary btn-big" data-action="start-quiz">出发！开始答题 🚀</button>' +
      '</main>';

    app.innerHTML = html;

    app.querySelector('[data-action="home"]').addEventListener('click', goHome);
    app.querySelector('[data-action="speak-story"]').addEventListener('click', function () {
      voice.speak(ch.story);
    });
    app.querySelector('[data-action="start-quiz"]').addEventListener('click', function () {
      startQuiz(index);
    });
  }

  function countBySubject(questions) {
    var c = { math: 0, chinese: 0, english: 0 };
    questions.forEach(function (q) { c[q.subject] = (c[q.subject] || 0) + 1; });
    return Object.keys(c).filter(function (k) { return c[k]; }).map(function (k) {
      return SUBJECT_LABEL[k] + ' ' + c[k] + ' 题';
    }).join(' · ');
  }

  /* ---------- 答题 ---------- */

  function startQuiz(chapterIndex) {
    var ch = DATA.chapters[chapterIndex];
    var trip = progress.trip;
    var resume = trip?.id === ch.id && Number.isInteger(trip.step) && trip.step >= 0 && trip.step < ch.questions.length;
    quiz = {
      chapterIndex: chapterIndex,
      index: resume ? trip.step : 0,
      questions: ch.questions,
      streak: resume && [1, 2].includes(trip.streak) ? trip.streak : 0,
      cheer: resume && Number.isInteger(trip.cheer) ? trip.cheer : 0,
      // null keeps the old scoring rule for a chapter that was already in progress.
      firstTryCount: resume ? (trip.firstTryCount ?? null) : 0,
      misses: resume && [1, 2].includes(trip.misses) ? trip.misses : 0,
      draft: resume && typeof trip.draft === 'string' ? trip.draft : '',
      feedback: null,      // null | 'correct' | 'wrong'
      wrongOptions: {},
      spell: null
    };
    view = { name: 'quiz' };
    checkpoint();
    render();
  }

  function checkpoint() {
    progress.trip = {
      id: DATA.chapters[quiz.chapterIndex].id, step: quiz.index, draft: quiz.draft,
      streak: quiz.streak, misses: quiz.misses, cheer: quiz.cheer, firstTryCount: quiz.firstTryCount
    };
    saveProgress();
  }

  // streak 只统计已走过的同科题，不能因当前题答错而中途换掉挑战题。
  function practiceMode() {
    if (quiz.questions[quiz.index].subject === 'english') return 'normal';
    if (quiz.misses === 2) return 'guided';
    return quiz.streak === 2 ? 'challenge' : 'normal';
  }

  function currentQuestion() {
    return window.Practice.select(DATA.chapters[quiz.chapterIndex], quiz.index, practiceMode());
  }

  function recordEnglishMiss() {
    if (quiz.firstTryCount === null || quiz.misses) return;
    quiz.misses = 1;
    checkpoint();
  }

  function retry(q) {
    if (q.subject === 'english') recordEnglishMiss();
    else if (practiceMode() !== 'guided') {
      quiz.misses++;
      if (quiz.misses === 2) {
        quiz.wrongOptions = {};
        quiz.draft = '';
      }
      checkpoint();
      if (quiz.misses === 2) {
        render();
        encourage(lines.retry);
        return;
      }
    }
    encourage(lines.retry);
    showFeedback('wrong', '再试一次吧！');
    if (q.hint) showHint(q.hint);
  }

  function setupSpell(q) {
    var letters = q.word.toLowerCase().split('');
    var tiles = shuffle(letters);
    // 避免洗牌后正好就是答案顺序
    if (tiles.join('') === letters.join('') && letters.length > 1) {
      tiles = shuffle(tiles);
    }
    quiz.spell = { tiles: tiles, picked: [] };
  }

  function renderQuiz() {
    var q = currentQuestion();
    var ch = DATA.chapters[quiz.chapterIndex];
    var total = quiz.questions.length;
    var prompt = q.prompt;
    var mode = practiceMode();
    var badge = mode === 'challenge' ? ' · 小军师挑战' : mode === 'guided' ? ' · 换一题，跟图走' : '';
    var guide = q.diagram ? '<div class="guide" aria-label="从左到右看图">' +
      q.diagram.map(part => '<span>' + esc(part) + '</span>').join('<b aria-hidden="true">→</b>') + '</div>' : '';

    var dots = '';
    for (var i = 0; i < total; i++) {
      var cls = i < quiz.index ? 'dot done' : (i === quiz.index ? 'dot now' : 'dot');
      dots += '<span class="' + cls + '"></span>';
    }

    var html = '' +
      '<header class="topbar">' +
        '<button class="btn-ghost" data-action="quit">← 退出</button>' +
        '<span class="topbar-title">' + esc(ch.title) + '</span>' +
        '<span class="topbar-spacer">' + (quiz.index + 1) + ' / ' + total + '</span>' +
      '</header>' +
      '<aside class="journey">' + trail.scene(horse, quiz.index, total) +
      '<details class="letter"><summary>✉ ' + esc(trail.name(horse)) + '的信 · 点开听故事</summary><p>' + esc(ch.story) + '</p></details></aside>' +
      '<main class="quiz-page">' +
        '<div class="dots">' + dots + '</div>' +
        '<div class="question-card">' +
          '<span class="subject-badge ' + q.subject + '">' + SUBJECT_LABEL[q.subject] + badge + '</span>' +
          '<h2 class="question-prompt">' + esc(prompt) + '</h2>' + guide +
          '<div><button class="btn-speak small" data-action="speak-question">🔊 听一听</button> ' +
          '<button class="btn-speak small" data-auto-voice></button></div>' +
          '<div class="answer-area" id="answer-area"></div>' +
          '<div class="feedback" id="feedback" role="status"></div>' +
          '<div class="hint" id="hint"></div>' +
        '</div>' +
        '<div class="quiz-actions" id="quiz-actions"></div>' +
      '</main>';

    app.innerHTML = html;

    app.querySelector('[data-action="quit"]').addEventListener('click', goHome);
    var speakBtn = app.querySelector('[data-action="speak-question"]');
    if (speakBtn) {
      speakBtn.addEventListener('click', function () {
        voice.speak(lines.question(q), q.subject === 'english' ? 'en-US' : 'zh-CN');
      });
    }

    app.querySelector('summary').onclick = function () {
      if (!this.parentElement.open) voice.speak(ch.story);
      else voice.stop();
    };
    if (quiz.misses === 1 && q.hint) showHint(q.hint);
    if (q.type === 'number' || q.type === 'pair') renderFill(q);
    else if (q.type === 'choice') renderChoice(q);
    else renderSpell(q);
  }

  function celebrate(feedback) {
    // 从其余动画里等概率抽取，连续两题不会重复。
    var pick = Math.floor(Math.random() * (victories.length - (lastVictory < 0 ? 0 : 1)));
    if (lastVictory >= 0 && pick >= lastVictory) pick++;
    lastVictory = pick;
    var [icon, motion] = victories[pick];
    var praise = lines.praise[pick];
    var badge = document.createElement('div');
    badge.className = 'victory ' + motion;
    badge.innerHTML = '<span aria-hidden="true">' + icon + '</span>' + esc(praise);
    feedback.prepend(badge);
  }

  function advance(message) {
    quiz.feedback = 'correct';
    var step = quiz.index + 1;
    var total = quiz.questions.length;
    var firstTry = !quiz.misses;
    var streak = firstTry ? quiz.cheer + 1 : 0;
    var rider = app.querySelector('.rider');
    rider.style.left = step / total * 74 + '%';
    rider.classList.add('gallop');
    app.querySelector('.dot.now').className = 'dot done';
    document.getElementById('hint').hidden = true;
    if (firstTry) playCombo(Math.min(streak - 1, 2)); else playCorrect();
    var feedback = document.getElementById('feedback');
    var comboText = streak >= 3 ? '🔥 连对 ' + streak + ' 题！' : streak === 2 ? '⚡ 连对 2 题！' : '';
    showFeedback('correct', [(message || ''), comboText, step === total ? '到城门啦！' : trail.name(horse) + '又跑了一段！'].filter(Boolean).join(' '));
    celebrate(feedback);
    var q = currentQuestion();
    if (q.subject === 'english') voice.speak(q.word || lines.question(q), 'en-US', true);
    else if (!firstTry) encourage(lines.comeback);
    else voice.speak(streak === 3 ? lines.combo[0] : streak === 5 ? lines.combo[1] : lines.praise[lastVictory], 'zh-CN', true);
    feedback.dataset.streak = streak;
    var cheer = window.Cheer;
    var card = app.querySelector('.question-card');
    if (streak >= 3) cheer.streamers(card); else cheer.stars(card, firstTry ? 12 : 6);
    for (var i = streak >= 3 ? 3 : streak >= 2 ? 2 : streak >= 1 ? 1 : 0; i > 0; i--) {
      var star = document.createElement('span');
      star.className = 'earned-star';
      star.textContent = '★';
      star.style.animationDelay = (i * 90) + 'ms';
      feedback.appendChild(star);
    }
    showNextButton();
    var next = app.querySelector('.quiz-actions button');
    next.scrollIntoView({ block: 'nearest' });
  }

  function renderFill(q) {
    const pair = q.type === 'pair';
    const area = document.getElementById('answer-area');
    const prompt = app.querySelector('.question-prompt');
    const keys = pair ? shuffle(q.options) : Array.from('123456789');
    const limit = pair ? 2 : 3;
    const expected = pair ? q.answer.join('') : q.answer;
    const validDraft = pair
      ? [...quiz.draft].every(c => keys.includes(c)) && new Set(quiz.draft).size === quiz.draft.length
      : /^\d*$/.test(quiz.draft);
    if (!validDraft || quiz.draft.length > limit) quiz.draft = '';
    area.innerHTML = (pair ? '<div class="fill-guide">按顺序填空，每个字只能用一次</div>' : '<div class="result"><output aria-live="polite"></output> ' + esc(q.unit) + '</div>') + '<div class="pad"></div>';
    const pad = area.querySelector('.pad');
    function button(label, action) {
      const btn = document.createElement('button');
      btn.textContent = label;
      btn.onclick = action;
      pad.appendChild(btn);
      return btn;
    }
    function input(value) {
      quiz.draft = value;
      checkpoint();
      showFeedback('', '');
      paint();
    }
    function key(c) {
      const btn = button(c, () => input(quiz.draft + c));
      btn.className = 'key';
    }
    keys.forEach(key);
    const back = button('撤回', () => input(quiz.draft.slice(0, -1)));
    if (!pair) key('0');
    const submit = button('确定', function () {
      if (quiz.draft !== expected) {
        playWrong();
        input('');
        retry(q);
        return;
      }
      pad.hidden = true;
      area.querySelector('.fill-guide')?.remove();
      advance();
    });
    submit.className = pair ? 'confirm wide' : 'confirm';
    function paint() {
      if (pair) {
        let i = 0;
        prompt.textContent = q.prompt.replace(/（ ）/g, () => '（' + (quiz.draft[i++] || '＿') + '）');
      } else {
        area.querySelector('output').textContent = quiz.draft || '？';
      }
      pad.querySelectorAll('.key').forEach(btn => {
        btn.disabled = quiz.draft.length >= limit || (pair && quiz.draft.includes(btn.textContent));
      });
      back.disabled = !quiz.draft;
      submit.disabled = pair ? quiz.draft.length !== limit : !quiz.draft;
    }
    paint();
  }

  function renderChoice(q) {
    var area = document.getElementById('answer-area');
    area.className = 'answer-area choices';
    area.innerHTML = '';

    shuffle(q.options).forEach(function (opt) {
      var btn = document.createElement('button');
      btn.className = 'option';
      btn.textContent = opt;
      if (quiz.feedback === 'correct' && opt === q.answer) btn.classList.add('correct');
      if (quiz.wrongOptions[opt]) btn.classList.add('wrong');
      if (quiz.feedback === 'correct') btn.disabled = true;
      btn.addEventListener('click', function () { onChoose(q, opt, btn); });
      area.appendChild(btn);
    });
  }

  function onChoose(q, opt, btn) {
    if (quiz.feedback === 'correct') return;

    if (opt === q.answer) {
      btn.classList.add('correct');
      app.querySelectorAll('.option').forEach(function (b) { b.disabled = true; });
      advance();
    } else {
      quiz.wrongOptions[opt] = true;
      btn.classList.add('wrong');
      btn.classList.add('shake');
      setTimeout(function () { btn.classList.remove('shake'); }, 500);
      playWrong();
      retry(q);
    }
  }

  function renderSpell(q) {
    var area = document.getElementById('answer-area');
    area.className = 'answer-area spell';
    area.innerHTML = '';

    if (!quiz.spell) setupSpell(q);

    var wordLen = q.word.length;

    var head = document.createElement('div');
    head.className = 'spell-head';
    head.innerHTML = '<span class="spell-emoji">' + esc(q.emoji || '') + '</span>' +
      '<span class="spell-meaning">' + esc(q.meaning || '') + '</span>';
    area.appendChild(head);

    // 答案格子
    var slots = document.createElement('div');
    slots.className = 'spell-slots';
    for (var i = 0; i < wordLen; i++) {
      var slot = document.createElement('span');
      slot.className = 'spell-slot';
      if (quiz.spell.picked[i] !== undefined) {
        slot.textContent = quiz.spell.tiles[quiz.spell.picked[i]];
        slot.classList.add('filled');
      }
      slots.appendChild(slot);
    }
    if (quiz.feedback === 'correct') slots.classList.add('correct');
    area.appendChild(slots);

    // 字母块
    var tilesWrap = document.createElement('div');
    tilesWrap.className = 'spell-tiles';
    quiz.spell.tiles.forEach(function (letter, idx) {
      var used = quiz.spell.picked.indexOf(idx) !== -1;
      var t = document.createElement('button');
      t.className = 'letter-tile' + (used ? ' used' : '');
      t.textContent = letter;
      t.disabled = used || quiz.feedback === 'correct';
      t.addEventListener('click', function () { onPickLetter(q, idx); });
      tilesWrap.appendChild(t);
    });
    area.appendChild(tilesWrap);

    if (quiz.feedback !== 'correct') {
      var clearBtn = document.createElement('button');
      clearBtn.className = 'btn-ghost small';
      clearBtn.textContent = '清空重来';
      clearBtn.addEventListener('click', function () {
        quiz.spell.picked = [];
        quiz.feedback = null;
        renderQuiz();
      });
      area.appendChild(clearBtn);
    }
  }

  function onPickLetter(q, idx) {
    if (quiz.feedback === 'correct') return;
    if (quiz.spell.picked.indexOf(idx) !== -1) return;

    quiz.spell.picked.push(idx);

    if (quiz.spell.picked.length === q.word.length) {
      var guess = quiz.spell.picked.map(function (i) { return quiz.spell.tiles[i]; }).join('');
      if (guess.toLowerCase() === q.word.toLowerCase()) {
        quiz.feedback = 'correct';
        renderSpell(q);
        advance(q.word + ' = ' + q.meaning + '！');
        return;
      } else {
        recordEnglishMiss();
        playWrong();
        encourage(lines.retry);
        var keep = 0;
        while (guess[keep] === q.word.toLowerCase()[keep]) keep++;
        quiz.spell.picked.length = keep;
        renderSpell(q);
        showFeedback('wrong', '下一个字母是 ' + q.word[keep] + '，找找看！');
        return;
      }
    }

    renderSpell(q);
    showFeedback('', '');
  }

  function showFeedback(kind, text) {
    var fb = document.getElementById('feedback');
    if (!fb) return;
    fb.className = 'feedback ' + kind;
    fb.textContent = text;
  }

  function showHint(text) {
    var hint = document.getElementById('hint');
    if (!hint) return;
    hint.className = 'hint shown';
    hint.textContent = '💡 提示：' + text;
  }

  function showNextButton() {
    var actions = document.getElementById('quiz-actions');
    if (!actions) return;
    var isLast = quiz.index === quiz.questions.length - 1;
    actions.innerHTML = '';
    var btn = document.createElement('button');
    btn.className = 'btn-primary btn-big';
    btn.textContent = isLast ? '送出信，领英雄卡 ✉' : '继续赶路 →';
    btn.addEventListener('click', nextQuestion);
    actions.appendChild(btn);
  }

  function nextQuestion() {
    if (!quiz || quiz.feedback !== 'correct') return;
    var motion = victories[lastVictory][1];
    // Commit the score with the new checkpoint, so reloading the same question cannot count it twice.
    quiz.cheer = quiz.misses ? 0 : quiz.cheer + 1;
    if (!quiz.misses && quiz.firstTryCount !== null) quiz.firstTryCount++;
    if (quiz.index === quiz.questions.length - 1) {
      finishChapter();
    } else {
      advanceQuestion();
    }
    app.querySelector('.question-card, .hero-card').classList.add('arrive', motion);
  }

  function advanceQuestion() {
    const subject = quiz.questions[quiz.index].subject;
    const sameSubject = quiz.questions[quiz.index + 1].subject === subject;
    quiz.streak = sameSubject && !quiz.misses && subject !== 'english' ? quiz.streak + 1 : 0;
    quiz.misses = 0;
    quiz.index += 1;
    quiz.draft = '';
    checkpoint();
    quiz.feedback = null;
    quiz.wrongOptions = {};
    quiz.spell = null;
    render();
  }

  function finishChapter() {
    var ch = DATA.chapters[quiz.chapterIndex];
    delete progress.trip;
    progress.completed[ch.id] = true;
    saveProgress();
    view = { name: 'reward', chapterIndex: quiz.chapterIndex };
    var score = quiz.firstTryCount ?? quiz.cheer;
    var perfect = score >= quiz.questions.length;
    var starCount = perfect ? 3 : score >= Math.ceil(quiz.questions.length / 2) ? 2 : 1;
    quiz = null;
    render();
    var card = app.querySelector('.hero-card');
    var rating = document.createElement('p');
    rating.className = 'star-rating' + (perfect ? ' perfect' : '');
    rating.setAttribute('aria-label', perfect ? '全对通关，获得三星' : '获得 ' + starCount + ' 星');
    rating.innerHTML = Array.from({ length: 3 }, (_, i) =>
      '<span' + (i < starCount ? '' : ' class="off"') + '>★</span>').join('') +
      (perfect ? '<b>全对通关！</b>' : '');
    card.after(rating);
    window.Cheer.rain();
    if (perfect) window.Cheer.streamers(card);
    playWin();
    var final = completedCount() === DATA.chapters.length && ch === DATA.chapters.at(-1);
    voice.speak(final ? lines.special : lines.victory[perfect ? 1 : 0], 'zh-CN', true);
  }

  /* ---------- 奖励页 ---------- */

  function renderReward(index) {
    var ch = DATA.chapters[index];
    var isLast = index === DATA.chapters.length - 1;
    var nextIndex = index + 1;
    var hasNext = !isLast && nextIndex < DATA.chapters.length;

    var html = '' +
      '<main class="reward-page">' +
        '<p class="reward-kicker">✉ 信送到啦！这是你的英雄卡</p>' +
        '<div class="hero-card">' +
          '<div class="card-emoji">' + esc(ch.card.emoji) + '</div>' +
          '<div class="card-name">' + esc(ch.card.name) + '</div>' +
          '<div class="card-desc">' + esc(ch.card.desc) + '</div>' +
        '</div>' +
        (isLast
          ? '<div class="final-banner">🏆 太厉害了！你集齐了全部 ' + DATA.chapters.length + ' 张英雄卡，成为三国小英雄！</div>'
          : '') +
        '<div class="reward-actions">' +
          (hasNext ? '<button class="btn-primary btn-big" data-action="next-chapter">继续下一关 →</button>' : '') +
          '<button class="btn-ghost btn-big" data-action="replay">再玩一次</button>' +
          '<button class="btn-ghost btn-big" data-action="home">回到地图</button>' +
        '</div>' +
      '</main>';

    app.innerHTML = html;

    var nextBtn = app.querySelector('[data-action="next-chapter"]');
    if (nextBtn) nextBtn.addEventListener('click', function () { goStory(nextIndex); });
    app.querySelector('[data-action="replay"]').addEventListener('click', function () { startQuiz(index); });
    app.querySelector('[data-action="home"]').addEventListener('click', goHome);
  }

  /* ---------- 启动 ---------- */

  render();
})();
