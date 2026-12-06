/**
 * AptiQuest – Placement Mock Tests Controller
 */
(function (window, document) {
  'use strict';

  var MOCK_CATALOG = [
    {
      id: 'general_campus',
      title: 'General Campus Placement Test',
      category: 'all',
      count: 20,
      minutes: 20,
      desc: 'Balanced campus recruitment simulation covering Quant, Logical Reasoning, and Verbal Ability.'
    },
    {
      id: 'quant_mock',
      title: 'Quantitative Aptitude Test',
      category: 'Quantitative Aptitude',
      count: 15,
      minutes: 18,
      desc: 'Focused numerical problem-solving exam testing speed, formulas, and calculation accuracy.'
    },
    {
      id: 'logical_mock',
      title: 'Logical Reasoning Test',
      category: 'Logical Reasoning',
      count: 15,
      minutes: 15,
      desc: 'Analytical pattern recognition, puzzles, syllogisms, clocks, calendars, and deductions.'
    },
    {
      id: 'verbal_mock',
      title: 'Verbal Ability Test',
      category: 'Verbal Ability',
      count: 15,
      minutes: 15,
      desc: 'Grammar, subject-verb agreement, reading comprehension, para jumbles, and vocabulary.'
    },
    {
      id: 'full_length',
      title: 'Full-Length Mock Test',
      category: 'all',
      count: 30,
      minutes: 30,
      desc: 'Comprehensive 30-question endurance mock test simulating a complete aptitude round.'
    }
  ];

  var activeTest = null;
  var testQuestions = [];
  var answers = [];
  var marked = [];
  var currentQ = 0;
  var timer = null;
  var secondsLeft = 0;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function formatMMSS(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function renderCatalog() {
    var user = window.AptiQuest.getActiveUser();
    var home = document.getElementById('mt-home');
    var exam = document.getElementById('mt-exam');
    var report = document.getElementById('mt-report');
    home.classList.remove('hidden');
    exam.classList.add('hidden');
    report.classList.add('hidden');

    var cardsHTML = '<div class="grid-3 mb-4">' + MOCK_CATALOG.map(function (t) {
      return '<div class="glass-card interactive" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">' +
        '<div>' +
        '  <span class="pill-badge cyan mb-2">' + t.count + ' Qs • ' + t.minutes + ' Mins</span>' +
        '  <h3>' + t.title + '</h3>' +
        '  <p class="text-muted mt-1" style="font-size:0.9rem;">' + t.desc + '</p>' +
        '</div>' +
        '<button type="button" class="btn btn-primary" data-start-mock="' + t.id + '">View Instructions & Start →</button>' +
        '</div>';
    }).join('') + '</div>';

    var historyHTML = '<div class="glass-card"><h3 class="mb-2">Previous Mock Test Attempts</h3>';
    if (!user.mockHistory || user.mockHistory.length === 0) {
      historyHTML += '<p class="text-muted" style="font-size:0.9rem;">No completed mock tests yet. Take a test above to view your score history and topic-wise analytics.</p>';
    } else {
      historyHTML += user.mockHistory.map(function (att, idx) {
        return '<div class="rec-item">' +
          '<div>' +
          '  <div style="font-weight:700;">' + window.AptiQuest.escapeHTML(att.title) + '</div>' +
          '  <div class="text-muted" style="font-size:0.82rem;">' + new Date(att.date).toLocaleString() + ' • Score: ' + att.score + '/' + att.total + ' (' + att.accuracy + '%)</div>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-sm" data-view-attempt="' + idx + '">Review Report</button>' +
          '</div>';
      }).join('');
    }
    historyHTML += '</div>';

    home.innerHTML = cardsHTML + historyHTML;

    home.querySelectorAll('[data-start-mock]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showInstructions(btn.getAttribute('data-start-mock'));
      });
    });

    home.querySelectorAll('[data-view-attempt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-view-attempt'));
        renderSavedReport(user.mockHistory[idx]);
      });
    });
  }

  function showInstructions(testId) {
    activeTest = MOCK_CATALOG.find(function (t) { return t.id === testId; });
    if (!activeTest) return;

    var home = document.getElementById('mt-home');
    home.innerHTML =
      '<div class="glass-card" style="max-width:740px;margin:0 auto;">' +
      '  <span class="pill-badge purple mb-2">📋 EXAMINATION INSTRUCTIONS</span>' +
      '  <h2>' + activeTest.title + '</h2>' +
      '  <p class="text-muted mt-1">' + activeTest.desc + '</p>' +
      '  <ul class="rule-list mt-3">' +
      '    <li><strong>Total Questions:</strong> ' + activeTest.count + ' multiple-choice questions (+1 mark per correct answer, no negative marking).</li>' +
      '    <li><strong>Time Limit:</strong> ' + activeTest.minutes + ' minutes. Test auto-submits when the timer reaches 00:00.</li>' +
      '    <li><strong>Navigation & Review:</strong> Use the Question Palette to jump to any question or flag questions as <em>Marked for Review</em>.</li>' +
      '    <li><strong>Original Content Notice:</strong> Questions are independently created original aptitude problems inspired by campus placement formats.</li>' +
      '  </ul>' +
      '  <div class="flex-between mt-4 flex-wrap">' +
      '    <button type="button" class="btn btn-outline" id="mt-back-btn">← Back to Tests</button>' +
      '    <button type="button" class="btn btn-primary btn-lg" id="mt-begin-btn">Begin Examination ⚡</button>' +
      '  </div>' +
      '</div>';

    document.getElementById('mt-back-btn').addEventListener('click', renderCatalog);
    document.getElementById('mt-begin-btn').addEventListener('click', startExam);
  }

  function startExam() {
    var bank = window.getAptiQuestQuestions().filter(function (q) {
      return activeTest.category === 'all' || q.category === activeTest.category;
    });
    testQuestions = shuffle(bank).slice(0, activeTest.count);
    answers = new Array(testQuestions.length).fill(null);
    marked = new Array(testQuestions.length).fill(false);
    currentQ = 0;
    secondsLeft = activeTest.minutes * 60;

    document.getElementById('mt-home').classList.add('hidden');
    document.getElementById('mt-exam').classList.remove('hidden');

    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      secondsLeft--;
      var el = document.getElementById('mt-timer');
      if (el) {
        el.textContent = formatMMSS(Math.max(0, secondsLeft));
        if (secondsLeft <= 120) el.classList.add('danger');
      }
      if (secondsLeft <= 0) submitExam();
    }, 1000);

    renderExamView();
  }

  function renderExamView() {
    var qObj = testQuestions[currentQ];
    var keys = ['A', 'B', 'C', 'D'];
    var examEl = document.getElementById('mt-exam');

    var paletteHTML = testQuestions.map(function (_, i) {
      var cls = 'palette-btn';
      if (i === currentQ) cls += ' current';
      if (marked[i]) cls += ' marked';
      else if (answers[i] !== null) cls += ' answered';
      return '<button type="button" class="' + cls + '" data-jump="' + i + '">' + (i + 1) + '</button>';
    }).join('');

    examEl.innerHTML =
      '<div class="arena-hud">' +
      '  <div class="hud-stat"><span class="hud-stat-label">' + activeTest.title + '</span><span class="hud-stat-val">Q' + (currentQ + 1) + ' of ' + testQuestions.length + '</span></div>' +
      '  <div class="hud-stat"><span class="hud-stat-label">Answered</span><span class="hud-stat-val text-emerald">' + answers.filter(function (a) { return a !== null; }).length + ' / ' + testQuestions.length + '</span></div>' +
      '  <div class="timer-pill ' + (secondsLeft <= 120 ? 'danger' : '') + '" id="mt-timer">' + formatMMSS(secondsLeft) + '</div>' +
      '</div>' +
      '<div class="exam-layout">' +
      '  <div class="glass-card">' +
      '    <div class="flex-between flex-wrap mb-2">' +
      '      <span class="pill-badge cyan">' + window.AptiQuest.escapeHTML(qObj.topicName) + '</span>' +
      '      <span class="pill-badge purple">' + window.AptiQuest.escapeHTML(qObj.difficulty) + '</span>' +
      '    </div>' +
      '    <h3 style="font-size:1.15rem;line-height:1.5;">' + (currentQ + 1) + '. ' + window.AptiQuest.escapeHTML(qObj.q) + '</h3>' +
      '    <div class="option-grid">' +
      qObj.options.map(function (opt, idx) {
        var sel = answers[currentQ] === idx ? 'selected' : '';
        return '<button type="button" class="option-btn ' + sel + '" data-opt="' + idx + '">' +
          '<span class="option-key">' + keys[idx] + '</span><span>' + window.AptiQuest.escapeHTML(opt) + '</span></button>';
      }).join('') +
      '    </div>' +
      '    <div class="flex-between mt-4 flex-wrap">' +
      '      <div class="flex-center flex-wrap">' +
      '        <button type="button" class="btn btn-outline btn-sm" id="mt-mark-btn">' + (marked[currentQ] ? '🟣 Unmark Review' : '🔖 Mark for Review') + '</button>' +
      '        <button type="button" class="btn btn-ghost btn-sm" id="mt-clear-btn">Clear Choice</button>' +
      '      </div>' +
      '      <div class="flex-center">' +
      '        <button type="button" class="btn btn-outline btn-sm" id="mt-prev-btn" ' + (currentQ === 0 ? 'disabled' : '') + '>← Prev</button>' +
      '        <button type="button" class="btn btn-primary btn-sm" id="mt-next-btn" ' + (currentQ === testQuestions.length - 1 ? 'disabled' : '') + '>Next →</button>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <aside class="glass-card">' +
      '    <h3 style="font-size:1.05rem;">Question Palette</h3>' +
      '    <div class="palette-grid">' + paletteHTML + '</div>' +
      '    <div class="text-muted mb-3" style="font-size:0.78rem;">🟢 Answered &nbsp; 🟣 Marked &nbsp; ⬜ Unvisited</div>' +
      '    <button type="button" class="btn btn-primary" style="width:100%;" id="mt-submit-btn">Submit Mock Test ✓</button>' +
      '  </aside>' +
      '</div>';

    examEl.querySelectorAll('.option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        answers[currentQ] = Number(btn.getAttribute('data-opt'));
        renderExamView();
      });
    });

    examEl.querySelectorAll('[data-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentQ = Number(btn.getAttribute('data-jump'));
        renderExamView();
      });
    });

    document.getElementById('mt-mark-btn').addEventListener('click', function () {
      marked[currentQ] = !marked[currentQ];
      renderExamView();
    });
    document.getElementById('mt-clear-btn').addEventListener('click', function () {
      answers[currentQ] = null;
      renderExamView();
    });
    document.getElementById('mt-prev-btn').addEventListener('click', function () {
      if (currentQ > 0) { currentQ--; renderExamView(); }
    });
    document.getElementById('mt-next-btn').addEventListener('click', function () {
      if (currentQ < testQuestions.length - 1) { currentQ++; renderExamView(); }
    });
    document.getElementById('mt-submit-btn').addEventListener('click', submitExam);
  }

  function submitExam() {
    if (timer) { clearInterval(timer); timer = null; }

    var score = 0;
    var attempted = 0;
    var timeTaken = (activeTest.minutes * 60) - Math.max(0, secondsLeft);
    var topicBreakdown = {};
    var reviewItems = [];

    testQuestions.forEach(function (qObj, idx) {
      var chosen = answers[idx];
      var isCorrect = chosen === qObj.ans;
      if (chosen !== null) attempted++;
      if (isCorrect) score++;

      if (!topicBreakdown[qObj.topicName]) {
        topicBreakdown[qObj.topicName] = { total: 0, correct: 0 };
      }
      topicBreakdown[qObj.topicName].total++;
      if (isCorrect) topicBreakdown[qObj.topicName].correct++;

      reviewItems.push({
        q: qObj.q,
        topicName: qObj.topicName,
        options: qObj.options,
        ans: qObj.ans,
        chosen: chosen,
        isCorrect: isCorrect,
        exp: qObj.exp
      });

      if (chosen !== null) {
        window.AptiQuest.recordQuestionAttempt({
          questionId: qObj.id,
          topicKey: qObj.topicKey,
          topicName: qObj.topicName,
          category: qObj.category,
          isCorrect: isCorrect,
          timeSpent: Math.max(5, Math.round(timeTaken / Math.max(1, attempted))),
          xpReward: 0
        });
      }
    });

    var accuracy = Math.round((score / testQuestions.length) * 100);
    var attemptRecord = {
      id: activeTest.id,
      title: activeTest.title,
      date: new Date().toISOString(),
      score: score,
      total: testQuestions.length,
      attempted: attempted,
      accuracy: accuracy,
      timeTaken: timeTaken,
      topicBreakdown: topicBreakdown,
      reviewItems: reviewItems
    };

    var user = window.AptiQuest.getActiveUser();
    user.mockHistory.unshift(attemptRecord);
    if (user.mockHistory.length > 20) user.mockHistory.length = 20;
    window.AptiQuest.saveActiveUser(user);

    var xpEarned = 60 + score * 12;
    window.AptiQuest.awardXP(xpEarned, 'Completed ' + activeTest.title);

    renderSavedReport(attemptRecord);
  }

  function renderSavedReport(att) {
    document.getElementById('mt-home').classList.add('hidden');
    document.getElementById('mt-exam').classList.add('hidden');
    var rep = document.getElementById('mt-report');
    rep.classList.remove('hidden');

    var keys = ['A', 'B', 'C', 'D'];
    var topicRows = Object.keys(att.topicBreakdown || {}).map(function (tName) {
      var tb = att.topicBreakdown[tName];
      var pct = Math.round((tb.correct / tb.total) * 100);
      return '<div class="topic-bar-row">' +
        '<div class="flex-between" style="font-size:0.86rem;"><span>' + window.AptiQuest.escapeHTML(tName) + '</span>' +
        '<span class="mono">' + tb.correct + '/' + tb.total + ' (' + pct + '%)</span></div>' +
        '<div class="xp-meter-track"><div class="xp-meter-fill" style="width:' + pct + '%"></div></div>' +
        '</div>';
    }).join('');

    rep.innerHTML =
      '<div class="glass-card mb-3">' +
      '  <div class="flex-between flex-wrap">' +
      '    <div><span class="pill-badge emerald mb-2">📝 MOCK TEST REPORT</span><h2>' + window.AptiQuest.escapeHTML(att.title) + '</h2></div>' +
      '    <button type="button" class="btn btn-outline" id="mt-return-btn">← All Mock Tests</button>' +
      '  </div>' +
      '  <div class="grid-4 mt-3" style="gap:12px;">' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">SCORE</div><div class="text-cyan" style="font-size:1.7rem;font-weight:800;">' + att.score + ' / ' + att.total + '</div></div>' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">ACCURACY</div><div class="text-emerald" style="font-size:1.7rem;font-weight:800;">' + att.accuracy + '%</div></div>' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">ATTEMPTED</div><div style="font-size:1.7rem;font-weight:800;">' + att.attempted + ' / ' + att.total + '</div></div>' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">TIME TAKEN</div><div class="text-purple" style="font-size:1.7rem;font-weight:800;">' + formatMMSS(att.timeTaken) + '</div></div>' +
      '  </div>' +
      '</div>' +
      '<div class="glass-card mb-3"><h3 class="mb-3">Topic-Wise Analysis</h3>' + topicRows + '</div>' +
      '<div class="glass-card"><h3 class="mb-3">Answer Key & Explanations</h3>' +
      (att.reviewItems || []).map(function (item, i) {
        return '<div class="inline-q-card">' +
          '<div class="flex-between mb-1"><span class="pill-badge ' + (item.isCorrect ? 'emerald' : (item.chosen === null ? 'amber' : 'rose')) + '">Q' + (i + 1) + ' • ' +
            (item.isCorrect ? 'Correct' : (item.chosen === null ? 'Unanswered' : 'Incorrect')) + '</span>' +
          '<span class="text-muted" style="font-size:0.8rem;">' + window.AptiQuest.escapeHTML(item.topicName) + '</span></div>' +
          '<p style="font-weight:600;">' + window.AptiQuest.escapeHTML(item.q) + '</p>' +
          '<div class="mt-2" style="font-size:0.86rem;">Your Choice: <strong>' + (item.chosen !== null ? keys[item.chosen] + '. ' + window.AptiQuest.escapeHTML(item.options[item.chosen]) : 'None') + '</strong> | ' +
          'Correct: <strong class="text-emerald">' + keys[item.ans] + '. ' + window.AptiQuest.escapeHTML(item.options[item.ans]) + '</strong></div>' +
          '<div class="text-muted mt-1" style="font-size:0.84rem;">💡 ' + window.AptiQuest.escapeHTML(item.exp) + '</div>' +
          '</div>';
      }).join('') +
      '</div>';

    document.getElementById('mt-return-btn').addEventListener('click', renderCatalog);
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.AptiQuest.renderNavbar('mock');
    window.AptiQuest.renderFooter();
    renderCatalog();
  });
})(window, document);

