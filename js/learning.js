/**
 * AptiQuest – Learn Library Controller (48 Topics, 10-Section Structured Lessons)
 */
(function (window, document) {
  'use strict';

  var currentCategory = 'all';
  var currentTopicId = null;

  function getQueryParam(key) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch (e) {
      return null;
    }
  }

  function renderSidebar() {
    var lessons = window.AptiQuestLessons || [];
    var searchVal = (document.getElementById('learn-search').value || '').trim().toLowerCase();
    var user = window.AptiQuest.getActiveUser();

    var filtered = lessons.filter(function (l) {
      var catMatch = currentCategory === 'all' ||
        (currentCategory === 'quant' && l.category === 'Quantitative Aptitude') ||
        (currentCategory === 'logical' && l.category === 'Logical Reasoning') ||
        (currentCategory === 'verbal' && l.category === 'Verbal Ability');
      var textMatch = !searchVal || l.title.toLowerCase().indexOf(searchVal) !== -1;
      return catMatch && textMatch;
    });

    var listEl = document.getElementById('learn-topic-list');
    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="text-muted" style="font-size:0.86rem;padding:12px;">No matching topics found.</div>';
      return;
    }

    listEl.innerHTML = filtered.map(function (l) {
      var isDone = user.completedLessons.indexOf(l.id) !== -1;
      var isActive = l.id === currentTopicId;
      return '<button type="button" class="topic-item-btn ' + (isActive ? 'active' : '') + '" data-topic-id="' + l.id + '">' +
        '<span>' + window.AptiQuest.escapeHTML(l.title) + '</span>' +
        '<span>' + (isDone ? '✅' : '<span class="text-dim" style="font-size:0.74rem;">' + l.category.split(' ')[0] + '</span>') + '</span>' +
        '</button>';
    }).join('');

    listEl.querySelectorAll('.topic-item-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectTopic(btn.getAttribute('data-topic-id'));
      });
    });
  }

  function renderPracticeBlock(lesson, tierKey, label, badgeClass, xpVal) {
    var qObj = lesson.practice && lesson.practice[tierKey];
    if (!qObj) return '';
    var keys = ['A', 'B', 'C', 'D'];
    var blockId = 'inline-q-' + lesson.id + '-' + tierKey;

    return '<div class="inline-q-card" id="' + blockId + '">' +
      '  <div class="flex-between mb-2">' +
      '    <span class="pill-badge ' + badgeClass + '">' + label + ' Practice</span>' +
      '    <span class="text-cyan mono" style="font-size:0.8rem;">+' + xpVal + ' XP</span>' +
      '  </div>' +
      '  <p style="font-weight:600;margin-bottom:10px;">' + window.AptiQuest.escapeHTML(qObj.q) + '</p>' +
      '  <div class="inline-opt-list">' +
      qObj.options.map(function (opt, idx) {
        return '<button type="button" class="inline-opt-btn" data-opt-idx="' + idx + '">' +
          '<strong>' + keys[idx] + '.</strong> ' + window.AptiQuest.escapeHTML(opt) +
          '</button>';
      }).join('') +
      '  </div>' +
      '  <div class="alert-banner hidden mt-2" data-feedback></div>' +
      '</div>';
  }

  function bindPracticeEvents(lesson) {
    ['beginner', 'intermediate', 'advanced'].forEach(function (tierKey) {
      var qObj = lesson.practice && lesson.practice[tierKey];
      if (!qObj) return;
      var block = document.getElementById('inline-q-' + lesson.id + '-' + tierKey);
      if (!block) return;

      var buttons = block.querySelectorAll('.inline-opt-btn');
      var feedbackEl = block.querySelector('[data-feedback]');
      var answered = false;

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (answered) return;
          answered = true;
          var chosen = Number(btn.getAttribute('data-opt-idx'));
          var isCorrect = chosen === qObj.ans;

          buttons.forEach(function (b, idx) {
            b.disabled = true;
            if (idx === qObj.ans) b.classList.add('correct');
            else if (idx === chosen && !isCorrect) b.classList.add('wrong');
          });

          feedbackEl.className = 'alert-banner mt-2 ' + (isCorrect ? 'success' : 'error');
          feedbackEl.innerHTML = '<span>' + (isCorrect ? '✅' : '❌') + '</span>' +
            '<div><strong>' + (isCorrect ? 'Correct!' : 'Not quite.') + '</strong> ' +
            window.AptiQuest.escapeHTML(qObj.exp) + '</div>';
          feedbackEl.classList.remove('hidden');

          var xpMap = { beginner: 10, intermediate: 15, advanced: 25 };
          window.AptiQuest.recordQuestionAttempt({
            questionId: 'lesson_' + lesson.id + '_' + tierKey,
            topicKey: lesson.id,
            topicName: lesson.title,
            category: lesson.category,
            isCorrect: isCorrect,
            timeSpent: 12,
            xpReward: xpMap[tierKey]
          });
        });
      });
    });
  }

  function selectTopic(topicId) {
    var lesson = window.getLessonById(topicId) || (window.AptiQuestLessons || [])[0];
    if (!lesson) return;
    currentTopicId = lesson.id;

    renderSidebar();

    var user = window.AptiQuest.getActiveUser();
    var isCompleted = user.completedLessons.indexOf(lesson.id) !== -1;
    var stage = document.getElementById('learn-lesson-stage');

    stage.innerHTML =
      '<div class="glass-card">' +
      '  <div class="flex-between flex-wrap">' +
      '    <div>' +
      '      <span class="pill-badge cyan mb-2">' + window.AptiQuest.escapeHTML(lesson.category) + '</span>' +
      '      <h1 style="font-size:clamp(1.6rem,3vw,2.2rem);">' + window.AptiQuest.escapeHTML(lesson.title) + '</h1>' +
      '    </div>' +
      '    <div class="flex-center flex-wrap">' +
      '      <a href="practice.html?topic=' + encodeURIComponent(lesson.id) + '" class="btn btn-outline btn-sm">🎯 Practice Arena</a>' +
      '      <button type="button" id="mark-lesson-complete-btn" class="btn ' + (isCompleted ? 'btn-outline' : 'btn-primary') + ' btn-sm">' +
             (isCompleted ? '✅ Completed' : '⚡ Mark Complete (+40 XP)') +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '</div>' +

      '<div class="lesson-section-block">' +
      '  <h3>1. Introduction</h3>' +
      '  <p>' + window.AptiQuest.escapeHTML(lesson.intro) + '</p>' +
      '</div>' +

      '<div class="lesson-section-block">' +
      '  <h3>2. Basic Concept Explanation</h3>' +
      '  <p>' + window.AptiQuest.escapeHTML(lesson.concept) + '</p>' +
      '</div>' +

      '<div class="lesson-section-block">' +
      '  <h3>3. Important Rules</h3>' +
      '  <ul class="rule-list">' +
           lesson.rules.map(function (r) { return '<li>' + window.AptiQuest.escapeHTML(r) + '</li>'; }).join('') +
      '  </ul>' +
      '</div>' +

      '<div class="lesson-section-block">' +
      '  <h3>4. Formula Explanations</h3>' +
         lesson.formulas.map(function (f) {
           return '<div class="formula-highlight-box">' + window.AptiQuest.escapeHTML(f) + '</div>';
         }).join('') +
      '</div>' +

      '<div class="lesson-section-block">' +
      '  <h3>5. Shortcut Techniques</h3>' +
      '  <ul class="rule-list">' +
           lesson.shortcuts.map(function (s) { return '<li>⚡ ' + window.AptiQuest.escapeHTML(s) + '</li>'; }).join('') +
      '  </ul>' +
      '</div>' +

      '<div class="lesson-section-block">' +
      '  <h3>6. Solved Examples</h3>' +
         lesson.examples.map(function (ex, idx) {
           return '<div class="example-box">' +
             '<div style="font-weight:700;color:var(--neon-cyan-light);margin-bottom:6px;">Example ' + (idx + 1) + ': ' + window.AptiQuest.escapeHTML(ex.problem) + '</div>' +
             '<div class="text-secondary">' + window.AptiQuest.escapeHTML(ex.solution) + '</div>' +
             '</div>';
         }).join('') +
      '</div>' +

      '<div class="lesson-section-block">' +
      '  <h3>7. Common Mistakes to Avoid</h3>' +
         lesson.mistakes.map(function (m) {
           return '<div class="mistake-box">⚠️ ' + window.AptiQuest.escapeHTML(m) + '</div>';
         }).join('') +
      '</div>' +

      '<div class="lesson-section-block">' +
      '  <h3>8–10. Tiered Practice Checkpoints</h3>' +
      '  <p class="text-muted mb-3" style="font-size:0.9rem;">Test your understanding immediately across Beginner, Intermediate, and Advanced questions.</p>' +
         renderPracticeBlock(lesson, 'beginner', '8. Beginner', 'emerald', 10) +
         renderPracticeBlock(lesson, 'intermediate', '9. Intermediate', 'cyan', 15) +
         renderPracticeBlock(lesson, 'advanced', '10. Advanced', 'purple', 25) +
      '</div>';

    bindPracticeEvents(lesson);

    document.getElementById('mark-lesson-complete-btn').addEventListener('click', function () {
      var u = window.AptiQuest.getActiveUser();
      if (u.completedLessons.indexOf(lesson.id) === -1) {
        u.completedLessons.push(lesson.id);
        u.coins += 20;
        window.AptiQuest.saveActiveUser(u);
        window.AptiQuest.awardXP(40, 'Completed ' + lesson.title);
        selectTopic(lesson.id);
      } else {
        window.AptiQuest.showToast('You already completed this lesson!', 'info');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.AptiQuest.renderNavbar('learn');
    window.AptiQuest.renderFooter();

    var catParam = getQueryParam('cat');
    if (catParam && ['all', 'quant', 'logical', 'verbal'].indexOf(catParam) !== -1) {
      currentCategory = catParam;
    }

    var catTabs = document.querySelectorAll('.cat-tab');
    catTabs.forEach(function (tab) {
      if (tab.getAttribute('data-cat') === currentCategory) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
      tab.addEventListener('click', function () {
        currentCategory = tab.getAttribute('data-cat');
        catTabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        renderSidebar();
      });
    });

    document.getElementById('learn-search').addEventListener('input', renderSidebar);

    var topicParam = getQueryParam('topic');
    var lessons = window.AptiQuestLessons || [];
    var initialTopic = topicParam && window.getLessonById(topicParam)
      ? topicParam
      : (lessons.find(function (l) {
          return currentCategory === 'all' ||
            (currentCategory === 'quant' && l.category === 'Quantitative Aptitude') ||
            (currentCategory === 'logical' && l.category === 'Logical Reasoning') ||
            (currentCategory === 'verbal' && l.category === 'Verbal Ability');
        }) || lessons[0] || {}).id;

    selectTopic(initialTopic);
  });
})(window, document);

