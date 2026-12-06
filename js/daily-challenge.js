/**
 * AptiQuest – Daily Challenge & Streak System Controller
 */
(function (window, document) {
  'use strict';

  var dailyQuestions = [];
  var currentIdx = 0;
  var userAnswers = [];
  var timerInterval = null;
  var secondsLeft = 600;
  var totalAllowed = 600;

  function seededRandom(seedStr) {
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h += 0x6D2B79F5;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pickDaily10Questions(dateStr) {
    var bank = window.getAptiQuestQuestions();
    var rng = seededRandom('aptiquest_daily_' + dateStr);

    function shuffled(arr) {
      var copy = arr.slice();
      for (var i = copy.length - 1; i > 0; i--) {
        var j = Math.floor(rng() * (i + 1));
        var tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }

    var beginners = shuffled(bank.filter(function (q) { return q.difficulty === 'Beginner'; }));
    var inters = shuffled(bank.filter(function (q) { return q.difficulty === 'Intermediate'; }));
    var advs = shuffled(bank.filter(function (q) { return q.difficulty === 'Advanced' || q.difficulty === 'Placement Level'; }));

    var selected = [];
    var usedIds = {};
    function takeFrom(pool, count) {
      for (var i = 0; i < pool.length && count > 0; i++) {
        if (!usedIds[pool[i].id]) {
          usedIds[pool[i].id] = true;
          selected.push(pool[i]);
          count--;
        }
      }
    }

    takeFrom(beginners, 3);
    takeFrom(inters, 4);
    takeFrom(advs, 3);

    // Fallback fill to 10 if needed
    if (selected.length < 10) {
      takeFrom(shuffled(bank), 10 - selected.length);
    }
    return selected.slice(0, 10);
  }

  function renderStreakCalendar() {
    var user = window.AptiQuest.getActiveUser();
    window.AptiQuest.refreshStreakStatus(user);
    var todayStr = window.AptiQuest.getLocalDateStr();
    var now = new Date();
    var year = now.getFullYear();
    var month = now.getMonth();
    var daysInMonth = new Date(year, month + 1, 0).getDate();
    var monthName = now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

    document.getElementById('dc-streak-num').textContent = user.currentStreak + ' Days';
    document.getElementById('dc-longest-num').textContent = user.longestStreak + ' Days';
    document.getElementById('dc-freeze-num').textContent = user.streakFreezes;
    document.getElementById('dc-cal-month').textContent = monthName;

    var calEl = document.getElementById('dc-calendar-grid');
    var html = '';
    for (var d = 1; d <= daysInMonth; d++) {
      var dStr = year + '-' + String(month + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      var st = user.streakHistory[dStr];
      var cls = 'cal-day';
      var icon = '';
      if (st === 'done') { cls += ' completed'; icon = ' 🔥'; }
      else if (st === 'freeze') { cls += ' freeze'; icon = ' ❄️'; }
      if (dStr === todayStr) cls += ' today';
      html += '<div class="' + cls + '">' + d + icon + '</div>';
    }
    calEl.innerHTML = html;

    // Milestone rewards UI
    var milestones = [
      { days: 7, key: 'streak_7_reward', label: '7-Day Streak', reward: '+200 XP • +100 Coins' },
      { days: 15, key: 'streak_15_reward', label: '15-Day Streak', reward: '+450 XP • +250 Coins' },
      { days: 30, key: 'streak_30_reward', label: '30-Day Streak', reward: '+1000 XP • +500 Coins' }
    ];
    document.getElementById('dc-milestones').innerHTML = milestones.map(function (m) {
      var claimed = user.claimedRewards.indexOf(m.key) !== -1;
      var pct = Math.min(100, Math.round((user.currentStreak / m.days) * 100));
      return '<div class="glass-card-sm">' +
        '<div class="flex-between"><strong>' + m.label + '</strong>' +
        '<span class="pill-badge ' + (claimed ? 'emerald' : 'amber') + '">' + (claimed ? 'Claimed ✓' : m.reward) + '</span></div>' +
        '<div class="xp-meter-track mt-2" style="height:7px;"><div class="xp-meter-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="text-muted mt-1" style="font-size:0.76rem;">' + Math.min(user.currentStreak, m.days) + ' / ' + m.days + ' days</div>' +
        '</div>';
    }).join('');
  }

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function renderIntroOrCompleted() {
    var user = window.AptiQuest.getActiveUser();
    var today = window.AptiQuest.getLocalDateStr();
    var todayRecord = user.dailyChallenges[today];
    var stage = document.getElementById('dc-stage');

    if (todayRecord) {
      stage.innerHTML =
        '<div class="glass-card">' +
        '  <span class="pill-badge emerald mb-2">✅ COMPLETED FOR ' + today + '</span>' +
        '  <h2>Daily Challenge Complete!</h2>' +
        '  <p class="text-muted mt-1">You scored <strong>' + todayRecord.score + ' / ' + todayRecord.total + '</strong> and earned <strong>+' + todayRecord.xpEarned + ' XP</strong> today.</p>' +
        '  <div class="alert-banner info mt-3"><span>🛡️</span><span>To keep competition fair, Daily Challenge XP can be earned once per local calendar day. Come back tomorrow to extend your streak, or head to the Practice Arena!</span></div>' +
        '  <div class="flex-center flex-wrap mt-3">' +
        '    <a href="practice.html" class="btn btn-primary">🎯 Open Practice Arena</a>' +
        '    <a href="battle.html" class="btn btn-secondary">⚔️ Enter Battle Arena</a>' +
        '  </div>' +
        '</div>';
      return;
    }

    stage.innerHTML =
      '<div class="glass-card">' +
      '  <span class="pill-badge cyan mb-2">🔥 TODAY\'S QUEST • ' + today + '</span>' +
      '  <h2>Daily 10-Question Placement Sprint</h2>' +
      '  <p class="text-muted mt-2">Ready for today\'s challenge? Solve 10 mixed questions progressing from Beginner to Placement Level within 10 minutes to extend your daily streak.</p>' +
      '  <div class="grid-3 mt-3" style="gap:12px;">' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.78rem;">QUESTIONS</div><strong>10 Mixed Topics</strong></div>' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.78rem;">TIME LIMIT</div><strong>10:00 Minutes</strong></div>' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.78rem;">REWARD</div><strong class="text-cyan">Up to +250 XP</strong></div>' +
      '  </div>' +
      '  <button type="button" id="dc-start-btn" class="btn btn-primary btn-lg mt-4">⚡ Start Daily Challenge</button>' +
      '</div>';

    document.getElementById('dc-start-btn').addEventListener('click', startDailyChallenge);
  }

  function startDailyChallenge() {
    var today = window.AptiQuest.getLocalDateStr();
    dailyQuestions = pickDaily10Questions(today);
    currentIdx = 0;
    userAnswers = new Array(dailyQuestions.length).fill(null);
    secondsLeft = totalAllowed;

    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(function () {
      secondsLeft--;
      var timerEl = document.getElementById('dc-timer');
      if (timerEl) {
        timerEl.textContent = formatTime(Math.max(0, secondsLeft));
        if (secondsLeft <= 60) timerEl.classList.add('danger');
      }
      if (secondsLeft <= 0) {
        finishDailyChallenge();
      }
    }, 1000);

    renderQuestion();
  }

  function renderQuestion() {
    var qObj = dailyQuestions[currentIdx];
    var keys = ['A', 'B', 'C', 'D'];
    var stage = document.getElementById('dc-stage');

    stage.innerHTML =
      '<div class="arena-hud">' +
      '  <div class="hud-stat"><span class="hud-stat-label">Question</span><span class="hud-stat-val">' + (currentIdx + 1) + ' / ' + dailyQuestions.length + '</span></div>' +
      '  <div class="hud-stat"><span class="hud-stat-label">Topic</span><span class="hud-stat-val" style="font-size:1rem;">' + window.AptiQuest.escapeHTML(qObj.topicName) + '</span></div>' +
      '  <span class="pill-badge purple">' + window.AptiQuest.escapeHTML(qObj.difficulty) + '</span>' +
      '  <div class="timer-pill ' + (secondsLeft <= 60 ? 'danger' : '') + '" id="dc-timer">' + formatTime(secondsLeft) + '</div>' +
      '</div>' +
      '<div class="glass-card question-stage">' +
      '  <h3 style="font-size:1.18rem;line-height:1.5;">' + window.AptiQuest.escapeHTML(qObj.q) + '</h3>' +
      '  <div class="option-grid">' +
      qObj.options.map(function (opt, idx) {
        var sel = userAnswers[currentIdx] === idx ? 'selected' : '';
        return '<button type="button" class="option-btn ' + sel + '" data-opt="' + idx + '">' +
          '<span class="option-key">' + keys[idx] + '</span>' +
          '<span>' + window.AptiQuest.escapeHTML(opt) + '</span>' +
          '</button>';
      }).join('') +
      '  </div>' +
      '  <div class="flex-between mt-4 flex-wrap">' +
      '    <button type="button" class="btn btn-outline" id="dc-prev-btn" ' + (currentIdx === 0 ? 'disabled' : '') + '>← Previous</button>' +
      '    <div class="flex-center">' +
             (currentIdx < dailyQuestions.length - 1
               ? '<button type="button" class="btn btn-primary" id="dc-next-btn">Next →</button>'
               : '<button type="button" class="btn btn-primary" id="dc-submit-btn">Finish & Submit ✓</button>') +
      '    </div>' +
      '  </div>' +
      '</div>';

    stage.querySelectorAll('.option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        userAnswers[currentIdx] = Number(btn.getAttribute('data-opt'));
        renderQuestion();
      });
    });

    var prevBtn = document.getElementById('dc-prev-btn');
    if (prevBtn) prevBtn.addEventListener('click', function () { currentIdx--; renderQuestion(); });

    var nextBtn = document.getElementById('dc-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', function () { currentIdx++; renderQuestion(); });

    var subBtn = document.getElementById('dc-submit-btn');
    if (subBtn) subBtn.addEventListener('click', finishDailyChallenge);
  }

  function finishDailyChallenge() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }

    var score = 0;
    var timeTaken = totalAllowed - Math.max(0, secondsLeft);
    var avgPerQ = Math.max(5, Math.round(timeTaken / dailyQuestions.length));

    dailyQuestions.forEach(function (qObj, idx) {
      var chosen = userAnswers[idx];
      var isCorrect = chosen === qObj.ans;
      if (isCorrect) score++;
      if (chosen !== null) {
        window.AptiQuest.recordQuestionAttempt({
          questionId: qObj.id,
          topicKey: qObj.topicKey,
          topicName: qObj.topicName,
          category: qObj.category,
          isCorrect: isCorrect,
          timeSpent: avgPerQ,
          xpReward: 0 // Daily XP awarded in lump below to prevent double counting
        });
      }
    });

    var xpEarned = 50 + score * 20;
    var res = window.AptiQuest.completeDailyChallengeRecord({
      score: score,
      total: dailyQuestions.length,
      xpEarned: xpEarned,
      timeTaken: timeTaken
    });

    renderStreakCalendar();

    var keys = ['A', 'B', 'C', 'D'];
    var stage = document.getElementById('dc-stage');
    stage.innerHTML =
      '<div class="glass-card mb-3">' +
      '  <span class="pill-badge emerald mb-2">🏆 DAILY CHALLENGE COMPLETE</span>' +
      '  <h2>Score: ' + score + ' / ' + dailyQuestions.length + ' (' + Math.round((score / dailyQuestions.length) * 100) + '%)</h2>' +
      '  <p class="text-muted mt-1">Time taken: ' + formatTime(timeTaken) + ' • ' +
           (res.alreadyCompleted ? 'Already completed earlier today.' : 'Earned +' + xpEarned + ' Daily Bonus XP & maintained your streak!') + '</p>' +
      '</div>' +
      '<div class="glass-card">' +
      '  <h3 class="mb-3">Detailed Answer Explanations</h3>' +
      dailyQuestions.map(function (qObj, idx) {
        var chosen = userAnswers[idx];
        var isRight = chosen === qObj.ans;
        return '<div class="inline-q-card">' +
          '<div class="flex-between mb-1"><span class="pill-badge ' + (isRight ? 'emerald' : 'rose') + '">Q' + (idx + 1) + ' • ' + (isRight ? 'Correct' : (chosen === null ? 'Skipped' : 'Incorrect')) + '</span>' +
          '<span class="text-muted" style="font-size:0.8rem;">' + window.AptiQuest.escapeHTML(qObj.topicName) + '</span></div>' +
          '<p style="font-weight:600;">' + window.AptiQuest.escapeHTML(qObj.q) + '</p>' +
          '<div class="mt-2" style="font-size:0.88rem;">Your answer: <strong>' + (chosen !== null ? keys[chosen] + '. ' + window.AptiQuest.escapeHTML(qObj.options[chosen]) : 'None') + '</strong> | ' +
          'Correct: <strong class="text-emerald">' + keys[qObj.ans] + '. ' + window.AptiQuest.escapeHTML(qObj.options[qObj.ans]) + '</strong></div>' +
          '<div class="text-muted mt-1" style="font-size:0.86rem;">💡 ' + window.AptiQuest.escapeHTML(qObj.exp) + '</div>' +
          '</div>';
      }).join('') +
      '</div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.AptiQuest.renderNavbar('daily');
    window.AptiQuest.renderFooter();

    document.getElementById('dc-buy-freeze').addEventListener('click', function () {
      if (window.AptiQuest.buyStreakFreeze()) {
        renderStreakCalendar();
      }
    });

    renderStreakCalendar();
    renderIntroOrCompleted();
  });
})(window, document);

