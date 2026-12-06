/**
 * AptiQuest – Battle Arena Controller
 * 5 Competitive Modes with Combo Multipliers, Difficulty Progression & Personal Bests
 */
(function (window, document) {
  'use strict';

  var MODES = [
    {
      id: 'speed',
      title: 'Speed Challenge',
      icon: '⚡',
      badge: '20s / Question',
      desc: 'Lightning-fast 10-question blitz across mixed aptitude. Speed multiplies your score!',
      category: 'all',
      count: 10,
      timePerQ: 20
    },
    {
      id: 'math',
      title: 'Mathematics Battle',
      icon: '📐',
      badge: 'Quantitative',
      desc: 'Progressive Quant duel from Beginner warmups to Placement Level traps.',
      category: 'Quantitative Aptitude',
      count: 10,
      timePerQ: 45
    },
    {
      id: 'logic',
      title: 'Logical Reasoning Battle',
      icon: '🧠',
      badge: 'Reasoning',
      desc: 'Crack series, syllogisms, clocks, puzzles, and seating arrangements before the timer drops.',
      category: 'Logical Reasoning',
      count: 10,
      timePerQ: 45
    },
    {
      id: 'verbal',
      title: 'Verbal Challenge',
      icon: '✍️',
      badge: 'Verbal Ability',
      desc: 'Grammar, error spotting, vocabulary, and para jumbles in a rapid-fire battle.',
      category: 'Verbal Ability',
      count: 10,
      timePerQ: 35
    },
    {
      id: 'mixed',
      title: 'Mixed Aptitude Battle',
      icon: '👑',
      badge: 'Grand Gauntlet',
      desc: '12-question ultimate campus placement gauntlet spanning Quant, Logic, and Verbal.',
      category: 'all',
      count: 12,
      timePerQ: 40
    }
  ];

  var activeMode = null;
  var questions = [];
  var qIdx = 0;
  var score = 0;
  var combo = 0;
  var maxCombo = 0;
  var correctCount = 0;
  var timer = null;
  var timeLeft = 0;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function getMultiplier(c) {
    if (c >= 5) return 3;
    if (c >= 3) return 2;
    if (c >= 2) return 1.5;
    return 1;
  }

  function renderModeSelection() {
    var user = window.AptiQuest.getActiveUser();
    var lobby = document.getElementById('ba-lobby');
    lobby.classList.remove('hidden');
    document.getElementById('ba-stage').classList.add('hidden');

    lobby.innerHTML = '<div class="grid-3">' + MODES.map(function (m) {
      var best = (user.battleBestScores && user.battleBestScores[m.id]) || 0;
      return '<div class="glass-card interactive battle-mode-card">' +
        '<div>' +
        '  <div class="flex-between mb-2">' +
        '    <span style="font-size:2rem;">' + m.icon + '</span>' +
        '    <span class="pill-badge purple">' + m.badge + '</span>' +
        '  </div>' +
        '  <h3>' + m.title + '</h3>' +
        '  <p class="text-muted mt-1" style="font-size:0.9rem;">' + m.desc + '</p>' +
        '</div>' +
        '<div>' +
        '  <div class="flex-between mb-2" style="font-size:0.84rem;">' +
        '    <span class="text-muted">' + m.count + ' Questions • ' + m.timePerQ + 's/Q</span>' +
        '    <span class="mono text-amber">Best: ' + best + ' pts</span>' +
        '  </div>' +
        '  <button type="button" class="btn btn-primary" style="width:100%;" data-mode-id="' + m.id + '">⚔️ Start ' + m.title + '</button>' +
        '</div>' +
        '</div>';
    }).join('') + '</div>';

    lobby.querySelectorAll('[data-mode-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        startBattle(btn.getAttribute('data-mode-id'));
      });
    });
  }

  function startBattle(modeId) {
    activeMode = MODES.find(function (m) { return m.id === modeId; });
    if (!activeMode) return;

    var bank = window.getAptiQuestQuestions().filter(function (q) {
      return activeMode.category === 'all' || q.category === activeMode.category;
    });

    // Difficulty progression: sort Beginner -> Intermediate -> Advanced -> Placement Level inside shuffled buckets
    var order = ['Beginner', 'Intermediate', 'Advanced', 'Placement Level'];
    var pool = [];
    order.forEach(function (d) {
      pool = pool.concat(shuffle(bank.filter(function (q) { return q.difficulty === d; })).slice(0, 4));
    });
    if (pool.length < activeMode.count) {
      pool = pool.concat(shuffle(bank));
    }
    // Deduplicate while preserving progression
    var seen = {};
    questions = [];
    pool.forEach(function (q) {
      if (!seen[q.id] && questions.length < activeMode.count) {
        seen[q.id] = true;
        questions.push(q);
      }
    });

    qIdx = 0;
    score = 0;
    combo = 0;
    maxCombo = 0;
    correctCount = 0;

    document.getElementById('ba-lobby').classList.add('hidden');
    document.getElementById('ba-stage').classList.remove('hidden');
    renderBattleQuestion();
  }

  function clearTimer() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function renderBattleQuestion() {
    clearTimer();
    timeLeft = activeMode.timePerQ;
    var qObj = questions[qIdx];
    var mult = getMultiplier(combo);
    var keys = ['A', 'B', 'C', 'D'];
    var stage = document.getElementById('ba-stage');

    stage.innerHTML =
      '<div class="arena-hud">' +
      '  <div class="hud-stat"><span class="hud-stat-label">' + activeMode.title + '</span><span class="hud-stat-val">' + (qIdx + 1) + ' / ' + questions.length + '</span></div>' +
      '  <div class="hud-stat"><span class="hud-stat-label">Battle Score</span><span class="hud-stat-val text-cyan">' + score + ' pts</span></div>' +
      '  <div class="combo-badge">🔥 Combo ' + combo + ' • ' + mult + 'x Multiplier</div>' +
      '  <div class="timer-pill" id="ba-timer">' + timeLeft + 's</div>' +
      '</div>' +
      '<div class="glass-card question-stage">' +
      '  <div class="flex-between mb-2">' +
      '    <span class="pill-badge cyan">' + window.AptiQuest.escapeHTML(qObj.topicName) + '</span>' +
      '    <span class="pill-badge purple">' + window.AptiQuest.escapeHTML(qObj.difficulty) + '</span>' +
      '  </div>' +
      '  <h3 style="font-size:1.18rem;line-height:1.5;">' + window.AptiQuest.escapeHTML(qObj.q) + '</h3>' +
      '  <div class="option-grid" id="ba-options">' +
      qObj.options.map(function (opt, idx) {
        return '<button type="button" class="option-btn" data-opt="' + idx + '">' +
          '<span class="option-key">' + keys[idx] + '</span>' +
          '<span>' + window.AptiQuest.escapeHTML(opt) + '</span>' +
          '</button>';
      }).join('') +
      '  </div>' +
      '  <div id="ba-feedback" class="alert-banner hidden mt-3"></div>' +
      '  <div class="flex-between mt-3">' +
      '    <button type="button" class="btn btn-ghost btn-sm" id="ba-exit-btn">Retreat to Lobby</button>' +
      '    <button type="button" class="btn btn-primary hidden" id="ba-next-btn">' + (qIdx < questions.length - 1 ? 'Next Wave →' : 'Finish Battle 🏆') + '</button>' +
      '  </div>' +
      '</div>';

    timer = setInterval(function () {
      timeLeft--;
      var tEl = document.getElementById('ba-timer');
      if (tEl) {
        tEl.textContent = Math.max(0, timeLeft) + 's';
        if (timeLeft <= 7) tEl.classList.add('danger');
      }
      if (timeLeft <= 0) {
        resolveAnswer(null);
      }
    }, 1000);

    stage.querySelectorAll('.option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        resolveAnswer(Number(btn.getAttribute('data-opt')));
      });
    });

    document.getElementById('ba-exit-btn').addEventListener('click', function () {
      clearTimer();
      renderModeSelection();
    });
  }

  function resolveAnswer(chosenIdx) {
    clearTimer();
    var qObj = questions[qIdx];
    var isCorrect = chosenIdx === qObj.ans;
    var timeSpent = Math.max(1, activeMode.timePerQ - Math.max(0, timeLeft));

    document.querySelectorAll('#ba-options .option-btn').forEach(function (btn, idx) {
      btn.disabled = true;
      if (idx === qObj.ans) btn.classList.add('correct');
      else if (chosenIdx !== null && idx === chosenIdx && !isCorrect) btn.classList.add('wrong');
    });

    var fb = document.getElementById('ba-feedback');
    if (isCorrect) {
      combo++;
      if (combo > maxCombo) maxCombo = combo;
      correctCount++;
      var mult = getMultiplier(combo);
      var pointsEarned = Math.round((100 + timeLeft * 3) * mult);
      score += pointsEarned;
      fb.className = 'alert-banner success mt-3';
      fb.innerHTML = '<span>💥</span><div><strong>Hit! +' + pointsEarned + ' pts (' + mult + 'x Combo)</strong><br>' +
        window.AptiQuest.escapeHTML(qObj.exp) + '</div>';
    } else {
      combo = 0;
      fb.className = 'alert-banner error mt-3';
      fb.innerHTML = '<span>🛡️</span><div><strong>' + (chosenIdx === null ? 'Time Up!' : 'Missed!') + ' Combo Reset</strong><br>' +
        window.AptiQuest.escapeHTML(qObj.exp) + '</div>';
    }
    fb.classList.remove('hidden');

    if (chosenIdx !== null) {
      window.AptiQuest.recordQuestionAttempt({
        questionId: qObj.id,
        topicKey: qObj.topicKey,
        topicName: qObj.topicName,
        category: qObj.category,
        isCorrect: isCorrect,
        timeSpent: timeSpent,
        xpReward: isCorrect ? 18 : 0
      });
    }

    var nextBtn = document.getElementById('ba-next-btn');
    nextBtn.classList.remove('hidden');
    nextBtn.addEventListener('click', function () {
      if (qIdx < questions.length - 1) {
        qIdx++;
        renderBattleQuestion();
      } else {
        finishBattle();
      }
    });
  }

  function finishBattle() {
    clearTimer();
    var user = window.AptiQuest.getActiveUser();
    var prevBest = (user.battleBestScores && user.battleBestScores[activeMode.id]) || 0;
    var isNewRecord = score > prevBest;
    if (isNewRecord) {
      user.battleBestScores[activeMode.id] = score;
    }
    if (maxCombo >= 5 && user.unlockedBadges.indexOf('combo_5') === -1) {
      user.unlockedBadges.push('combo_5');
      user.coins += 75;
      window.AptiQuest.showToast('Badge Unlocked: 💥 Combo Striker (+75 Coins)', 'success');
    }
    window.AptiQuest.saveActiveUser(user);

    var bonusXp = Math.round(score / 40);
    if (bonusXp > 0) window.AptiQuest.awardXP(bonusXp, activeMode.title + ' Bonus');

    var stage = document.getElementById('ba-stage');
    stage.innerHTML =
      '<div class="glass-card question-stage" style="text-align:center;">' +
      '  <span class="pill-badge ' + (isNewRecord ? 'amber' : 'emerald') + ' mb-2">' +
           (isNewRecord ? '👑 NEW PERSONAL BEST!' : '⚔️ BATTLE COMPLETE') + '</span>' +
      '  <h2>' + activeMode.title + '</h2>' +
      '  <div class="gradient-text mt-2" style="font-size:3rem;font-weight:800;">' + score + ' pts</div>' +
      '  <div class="grid-3 mt-3" style="gap:12px;">' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">ACCURACY</div><strong>' + correctCount + ' / ' + questions.length + '</strong></div>' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">MAX COMBO</div><strong class="text-amber">🔥 ' + maxCombo + 'x</strong></div>' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">BONUS XP</div><strong class="text-cyan">+' + bonusXp + ' XP</strong></div>' +
      '  </div>' +
      '  <div class="flex-center flex-wrap mt-4" style="justify-content:center;">' +
      '    <button type="button" class="btn btn-primary" id="ba-replay-btn">Play Again ⚔️</button>' +
      '    <button type="button" class="btn btn-outline" id="ba-modes-btn">All Battle Modes</button>' +
      '  </div>' +
      '</div>';

    document.getElementById('ba-replay-btn').addEventListener('click', function () { startBattle(activeMode.id); });
    document.getElementById('ba-modes-btn').addEventListener('click', renderModeSelection);
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.AptiQuest.renderNavbar('battle');
    window.AptiQuest.renderFooter();
    renderModeSelection();
  });
})(window, document);

