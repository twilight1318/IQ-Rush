/**
 * AptiQuest – Practice Arena Controller
 */
(function (window, document) {
  'use strict';

  var sessionQuestions = [];
  var currentIdx = 0;
  var sessionResults = []; // { qObj, chosen, isCorrect, skipped, timeTaken }
  var questionTimer = null;
  var qSecondsLeft = 60;
  var qStartTime = 0;
  var answeredCurrent = false;

  function getQueryParam(key) {
    try { return new URLSearchParams(window.location.search).get(key); } catch (e) { return null; }
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = copy[i];
      copy[i] = copy[j];
      copy[j] = t;
    }
    return copy;
  }

  function populateFilters() {
    var topicSel = document.getElementById('pa-topic-select');
    var lessons = window.AptiQuestLessons || [];
    lessons.forEach(function (l) {
      var opt = document.createElement('option');
      opt.value = l.id;
      opt.textContent = l.title + ' (' + l.category.split(' ')[0] + ')';
      topicSel.appendChild(opt);
    });

    var topicParam = getQueryParam('topic');
    if (topicParam) topicSel.value = topicParam;
  }

  function startSession() {
    var topic = document.getElementById('pa-topic-select').value;
    var diff = document.getElementById('pa-diff-select').value;
    var count = Number(document.getElementById('pa-count-select').value) || 10;
    var user = window.AptiQuest.getActiveUser();
    var bank = window.getAptiQuestQuestions();

    var filtered = bank.filter(function (q) {
      var topicOk = topic === 'all' ||
        (topic === 'bookmarked' && user.bookmarkedQuestions.indexOf(q.id) !== -1) ||
        q.topicKey === topic;
      var diffOk = diff === 'all' || q.difficulty === diff;
      return topicOk && diffOk;
    });

    if (filtered.length === 0) {
      window.AptiQuest.showToast('No questions matched those filters. Try "All Difficulties"!', 'warning');
      return;
    }

    sessionQuestions = shuffleArray(filtered).slice(0, count);
    currentIdx = 0;
    sessionResults = [];
    document.getElementById('pa-setup-panel').classList.add('hidden');
    document.getElementById('pa-review-panel').classList.add('hidden');
    document.getElementById('pa-arena-panel').classList.remove('hidden');

    renderCurrentQuestion();
  }

  function stopQuestionTimer() {
    if (questionTimer) {
      clearInterval(questionTimer);
      questionTimer = null;
    }
  }

  function renderCurrentQuestion() {
    stopQuestionTimer();
    answeredCurrent = false;
    qSecondsLeft = 60;
    qStartTime = Date.now();

    var qObj = sessionQuestions[currentIdx];
    var user = window.AptiQuest.getActiveUser();
    var isBookmarked = user.bookmarkedQuestions.indexOf(qObj.id) !== -1;
    var keys = ['A', 'B', 'C', 'D'];
    var correctSoFar = sessionResults.filter(function (r) { return r.isCorrect; }).length;
    var xpSoFar = correctSoFar * 15;

    var panel = document.getElementById('pa-arena-panel');
    panel.innerHTML =
      '<div class="arena-hud">' +
      '  <div class="hud-stat"><span class="hud-stat-label">Progress</span><span class="hud-stat-val">' + (currentIdx + 1) + ' / ' + sessionQuestions.length + '</span></div>' +
      '  <div class="hud-stat"><span class="hud-stat-label">Score</span><span class="hud-stat-val text-emerald">' + correctSoFar + ' Correct</span></div>' +
      '  <div class="hud-stat"><span class="hud-stat-label">Session XP</span><span class="hud-stat-val text-cyan">+' + xpSoFar + ' XP</span></div>' +
      '  <div class="timer-pill" id="pa-q-timer">01:00</div>' +
      '</div>' +
      '<div class="glass-card question-stage">' +
      '  <div class="flex-between flex-wrap mb-2">' +
      '    <div class="flex-center flex-wrap">' +
      '      <span class="pill-badge cyan">' + window.AptiQuest.escapeHTML(qObj.topicName) + '</span>' +
      '      <span class="pill-badge purple">' + window.AptiQuest.escapeHTML(qObj.difficulty) + '</span>' +
      '    </div>' +
      '    <button type="button" class="btn btn-ghost btn-sm" id="pa-bm-btn">' + (isBookmarked ? '⭐ Bookmarked' : '☆ Bookmark') + '</button>' +
      '  </div>' +
      '  <h3 style="font-size:1.18rem;line-height:1.5;">' + window.AptiQuest.escapeHTML(qObj.q) + '</h3>' +
      '  <div class="option-grid" id="pa-options">' +
      qObj.options.map(function (opt, idx) {
        return '<button type="button" class="option-btn" data-opt="' + idx + '">' +
          '<span class="option-key">' + keys[idx] + '</span>' +
          '<span>' + window.AptiQuest.escapeHTML(opt) + '</span>' +
          '</button>';
      }).join('') +
      '  </div>' +
      '  <div id="pa-feedback" class="alert-banner hidden mt-3"></div>' +
      '  <div class="flex-between mt-4 flex-wrap">' +
      '    <button type="button" class="btn btn-ghost" id="pa-skip-btn">Skip Question →</button>' +
      '    <div class="flex-center">' +
      '      <button type="button" class="btn btn-outline btn-sm" id="pa-quit-btn">End & Review</button>' +
      '      <button type="button" class="btn btn-primary hidden" id="pa-next-btn">' +
             (currentIdx < sessionQuestions.length - 1 ? 'Next Question →' : 'View Session Review ✓') +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    questionTimer = setInterval(function () {
      qSecondsLeft--;
      var el = document.getElementById('pa-q-timer');
      if (el) {
        el.textContent = '00:' + String(Math.max(0, qSecondsLeft)).padStart(2, '0');
        if (qSecondsLeft <= 15) el.classList.add('danger');
      }
      if (qSecondsLeft <= 0) {
        handleSkip(true);
      }
    }, 1000);

    document.getElementById('pa-bm-btn').addEventListener('click', function () {
      var u = window.AptiQuest.getActiveUser();
      var idx = u.bookmarkedQuestions.indexOf(qObj.id);
      if (idx === -1) {
        u.bookmarkedQuestions.push(qObj.id);
        this.textContent = '⭐ Bookmarked';
        window.AptiQuest.showToast('Question bookmarked!', 'success');
      } else {
        u.bookmarkedQuestions.splice(idx, 1);
        this.textContent = '☆ Bookmark';
        window.AptiQuest.showToast('Bookmark removed.', 'info');
      }
      window.AptiQuest.saveActiveUser(u);
    });

    panel.querySelectorAll('.option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (answeredCurrent) return;
        handleAnswer(Number(btn.getAttribute('data-opt')));
      });
    });

    document.getElementById('pa-skip-btn').addEventListener('click', function () {
      if (!answeredCurrent) handleSkip(false);
    });
    document.getElementById('pa-quit-btn').addEventListener('click', finishSession);
    document.getElementById('pa-next-btn').addEventListener('click', advanceQuestion);
  }

  function handleAnswer(chosenIdx) {
    answeredCurrent = true;
    stopQuestionTimer();
    var qObj = sessionQuestions[currentIdx];
    var isCorrect = chosenIdx === qObj.ans;
    var elapsed = Math.max(1, Math.round((Date.now() - qStartTime) / 1000));

    var xpMap = { Beginner: 10, Intermediate: 15, Advanced: 20, 'Placement Level': 25 };
    var xpReward = xpMap[qObj.difficulty] || 15;

    document.querySelectorAll('#pa-options .option-btn').forEach(function (btn, idx) {
      btn.disabled = true;
      if (idx === qObj.ans) btn.classList.add('correct');
      else if (idx === chosenIdx && !isCorrect) btn.classList.add('wrong');
    });

    var fb = document.getElementById('pa-feedback');
    fb.className = 'alert-banner mt-3 ' + (isCorrect ? 'success' : 'error');
    fb.innerHTML = '<span>' + (isCorrect ? '✅' : '❌') + '</span><div><strong>' +
      (isCorrect ? 'Correct! +' + xpReward + ' XP' : 'Incorrect') + '</strong><br>' +
      window.AptiQuest.escapeHTML(qObj.exp) + '</div>';
    fb.classList.remove('hidden');

    document.getElementById('pa-skip-btn').classList.add('hidden');
    document.getElementById('pa-next-btn').classList.remove('hidden');

    sessionResults.push({
      qObj: qObj,
      chosen: chosenIdx,
      isCorrect: isCorrect,
      skipped: false,
      timeTaken: elapsed
    });

    window.AptiQuest.recordQuestionAttempt({
      questionId: qObj.id,
      topicKey: qObj.topicKey,
      topicName: qObj.topicName,
      category: qObj.category,
      isCorrect: isCorrect,
      timeSpent: elapsed,
      xpReward: xpReward
    });
  }

  function handleSkip(timedOut) {
    answeredCurrent = true;
    stopQuestionTimer();
    var qObj = sessionQuestions[currentIdx];
    var elapsed = Math.max(1, Math.round((Date.now() - qStartTime) / 1000));

    sessionResults.push({
      qObj: qObj,
      chosen: null,
      isCorrect: false,
      skipped: true,
      timeTaken: elapsed
    });

    if (timedOut) {
      window.AptiQuest.showToast('Time expired on question ' + (currentIdx + 1) + ' — marked skipped.', 'warning');
    }
    advanceQuestion();
  }

  function advanceQuestion() {
    if (currentIdx < sessionQuestions.length - 1) {
      currentIdx++;
      renderCurrentQuestion();
    } else {
      finishSession();
    }
  }

  function finishSession() {
    stopQuestionTimer();
    document.getElementById('pa-arena-panel').classList.add('hidden');
    var rev = document.getElementById('pa-review-panel');
    rev.classList.remove('hidden');

    var correctCount = sessionResults.filter(function (r) { return r.isCorrect; }).length;
    var skippedCount = sessionResults.filter(function (r) { return r.skipped; }).length;
    var incorrectCount = sessionResults.length - correctCount - skippedCount;
    var totalTime = sessionResults.reduce(function (s, r) { return s + r.timeTaken; }, 0);
    var keys = ['A', 'B', 'C', 'D'];

    rev.innerHTML =
      '<div class="glass-card mb-3">' +
      '  <span class="pill-badge cyan mb-2">📊 PRACTICE SESSION REVIEW</span>' +
      '  <h2>Session Complete</h2>' +
      '  <div class="grid-4 mt-3" style="gap:12px;">' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">CORRECT</div><div class="text-emerald" style="font-size:1.6rem;font-weight:800;">' + correctCount + '</div></div>' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">INCORRECT</div><div class="text-rose" style="font-size:1.6rem;font-weight:800;">' + incorrectCount + '</div></div>' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">SKIPPED</div><div class="text-amber" style="font-size:1.6rem;font-weight:800;">' + skippedCount + '</div></div>' +
      '    <div class="glass-card-sm"><div class="text-muted" style="font-size:0.76rem;">TOTAL TIME</div><div class="text-cyan" style="font-size:1.6rem;font-weight:800;">' + totalTime + 's</div></div>' +
      '  </div>' +
      '  <div class="flex-center flex-wrap mt-3">' +
      '    <button type="button" id="pa-new-session-btn" class="btn btn-primary">New Practice Session</button>' +
      '    <a href="../dashboard.html" class="btn btn-outline">Back to Dashboard</a>' +
      '  </div>' +
      '</div>' +
      '<div class="glass-card">' +
      '  <h3 class="mb-3">Question-by-Question Review</h3>' +
      sessionResults.map(function (r, idx) {
        var badge = r.isCorrect ? '<span class="pill-badge emerald">Correct</span>' :
          (r.skipped ? '<span class="pill-badge amber">Skipped</span>' : '<span class="pill-badge rose">Incorrect</span>');
        return '<div class="inline-q-card">' +
          '<div class="flex-between mb-1">' + badge +
          '<span class="text-muted mono" style="font-size:0.8rem;">' + window.AptiQuest.escapeHTML(r.qObj.topicName) + ' • ' + r.timeTaken + 's</span></div>' +
          '<p style="font-weight:600;">' + (idx + 1) + '. ' + window.AptiQuest.escapeHTML(r.qObj.q) + '</p>' +
          '<div class="mt-2" style="font-size:0.88rem;">Your answer: <strong>' +
             (r.chosen !== null ? keys[r.chosen] + '. ' + window.AptiQuest.escapeHTML(r.qObj.options[r.chosen]) : 'Skipped') +
          '</strong> | Correct: <strong class="text-emerald">' + keys[r.qObj.ans] + '. ' + window.AptiQuest.escapeHTML(r.qObj.options[r.qObj.ans]) + '</strong></div>' +
          '<div class="text-muted mt-1" style="font-size:0.86rem;">💡 ' + window.AptiQuest.escapeHTML(r.qObj.exp) + '</div>' +
          '</div>';
      }).join('') +
      '</div>';

    document.getElementById('pa-new-session-btn').addEventListener('click', function () {
      rev.classList.add('hidden');
      document.getElementById('pa-setup-panel').classList.remove('hidden');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.AptiQuest.renderNavbar('practice');
    window.AptiQuest.renderFooter();
    populateFilters();
    document.getElementById('pa-start-btn').addEventListener('click', startSession);
  });
})(window, document);

