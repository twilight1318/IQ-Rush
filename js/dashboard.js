/**
 * AptiQuest – Student Dashboard Controller
 */
(function (window, document) {
  'use strict';

  function initDashboard() {
    window.AptiQuest.renderNavbar('dashboard');
    window.AptiQuest.renderFooter();

    var user = window.AptiQuest.getActiveUser();
    window.AptiQuest.refreshStreakStatus(user);
    var lvl = window.AptiQuest.getLevelInfo(user.xp);
    var analytics = window.AptiQuestAnalytics.computeAnalytics(user);
    var today = window.AptiQuest.getLocalDateStr();
    var doneToday = Boolean(user.dailyChallenges[today]);

    // Player Header & Level Progress
    var initials = (user.name || 'C').trim().charAt(0).toUpperCase();
    document.getElementById('dash-avatar').textContent = initials;
    document.getElementById('dash-name').textContent = user.name;
    document.getElementById('dash-mode-badge').textContent = user.isGuest
      ? 'Guest Session (LocalStorage)'
      : (window.isFirebaseConfigured() ? 'Cloud Synced Profile' : 'Registered Local Profile');
    document.getElementById('dash-level-badge').textContent = 'Level ' + lvl.level + ' – ' + lvl.title;
    document.getElementById('dash-xp-total').textContent = user.xp + ' XP';
    document.getElementById('dash-coins').textContent = user.coins + ' Coins';
    document.getElementById('dash-xp-bar').style.width = Math.max(3, lvl.progressPct) + '%';
    document.getElementById('dash-xp-next-text').textContent =
      lvl.xpToNext + ' XP needed for Level ' + (lvl.level + 1) + ' (' + lvl.progressPct + '% complete)';

    // Core Stats Cards
    document.getElementById('stat-streak').textContent = user.currentStreak + ' Days';
    document.getElementById('stat-longest-streak').textContent = 'Longest: ' + user.longestStreak + ' Days';
    document.getElementById('stat-attempted').textContent = analytics.attempted;
    document.getElementById('stat-correct-sub').textContent = analytics.correct + ' correct • ' + analytics.incorrect + ' incorrect';
    document.getElementById('stat-accuracy').textContent = analytics.accuracy + '%';
    document.getElementById('stat-avg-time').textContent = 'Avg response: ' + analytics.avgTime + 's';
    document.getElementById('stat-lessons').textContent = user.completedLessons.length + ' / 48';
    document.getElementById('stat-badges-sub').textContent = user.unlockedBadges.length + ' / ' + window.AptiQuest.ACHIEVEMENTS.length + ' badges';

    // Friendly Daily Challenge Reminder + Daily Learning Progress
    var dailyBanner = document.getElementById('dash-daily-banner');
    var todayActivity = (user.stats.weeklyActivity || {})[today] || { questions: 0, xp: 0 };
    document.getElementById('dash-today-qs').textContent = todayActivity.questions + ' / 15 daily target questions';
    var dailyGoalPct = Math.min(100, Math.round((todayActivity.questions / 15) * 100));
    document.getElementById('dash-today-bar').style.width = dailyGoalPct + '%';

    if (doneToday) {
      dailyBanner.className = 'alert-banner success';
      dailyBanner.innerHTML = '<span>✅</span><div><strong>Today\'s Daily Challenge Completed!</strong> Score: ' +
        user.dailyChallenges[today].score + '/' + user.dailyChallenges[today].total +
        ' • Your streak is active at <strong>' + user.currentStreak + ' day(s)</strong>.</div>';
    } else {
      dailyBanner.className = 'alert-banner info';
      dailyBanner.innerHTML = '<span>⚡</span><div style="flex:1;"><strong>Daily Challenge Ready (' + today + ')</strong> — Complete today\'s 10-question sprint to build your streak and earn bonus XP!</div>' +
        '<a href="pages/daily-challenge.html" class="btn btn-primary btn-sm">Start Now →</a>';
    }

    // 7-Day Streak Strip
    var stripEl = document.getElementById('dash-streak-strip');
    var stripHTML = '';
    for (var i = 6; i >= 0; i--) {
      var dStr = window.AptiQuest.addDaysToDateStr(today, -i);
      var status = user.streakHistory[dStr];
      var dObj = new Date(dStr + 'T12:00:00');
      var lbl = dObj.toLocaleDateString(undefined, { weekday: 'short' });
      var cls = 'streak-day-cell';
      var icon = '·';
      if (status === 'done') { cls += ' done'; icon = '🔥'; }
      else if (status === 'freeze') { cls += ' frozen'; icon = '❄️'; }
      if (dStr === today) cls += ' today';
      stripHTML += '<div class="' + cls + '"><div>' + lbl + '</div><div style="font-size:1rem;margin-top:3px;">' + icon + '</div></div>';
    }
    stripEl.innerHTML = stripHTML;

    // Charts
    window.AptiQuestAnalytics.renderWeeklyChart('weekly-activity-chart', 'weekly-chart-fallback', analytics.weeklyDays);
    window.AptiQuestAnalytics.renderTopicChart('topic-perf-chart', 'topic-chart-fallback', analytics.topicArray);

    // Smart Recommendations
    var recEl = document.getElementById('dash-recommendations');
    recEl.innerHTML = analytics.recommendations.map(function (r) {
      return '<div class="rec-item">' +
        '  <div>' +
        '    <div style="font-weight:700;font-size:0.95rem;">' + window.AptiQuest.escapeHTML(r.title) + '</div>' +
        '    <div class="text-muted mt-1" style="font-size:0.86rem;">' + window.AptiQuest.escapeHTML(r.message) + '</div>' +
        '  </div>' +
        '  <div class="flex-center" style="flex-shrink:0;">' +
        '    <a href="' + r.learnHref + '" class="btn btn-outline btn-sm">Review</a>' +
        '    <a href="' + r.practiceHref + '" class="btn btn-primary btn-sm">Practice</a>' +
        '  </div>' +
        '</div>';
    }).join('');

    // Recently Completed Topics & Recommended Topics
    var lessonsCatalog = window.AptiQuestLessons || [];
    var completedEl = document.getElementById('dash-completed-topics');
    if (user.completedLessons.length === 0) {
      completedEl.innerHTML = '<p class="text-muted" style="font-size:0.88rem;">No lessons marked complete yet. Visit the Learn Library and finish your first module!</p>';
    } else {
      completedEl.innerHTML = user.completedLessons.slice(-5).reverse().map(function (id) {
        var found = lessonsCatalog.find(function (l) { return l.id === id; });
        var title = found ? found.title : id;
        return '<a href="pages/learn.html?topic=' + encodeURIComponent(id) + '" class="rec-item">' +
          '<span>📘 ' + window.AptiQuest.escapeHTML(title) + '</span>' +
          '<span class="pill-badge emerald">Completed</span></a>';
      }).join('');
    }

    var recTopicsEl = document.getElementById('dash-next-topics');
    var uncompleted = lessonsCatalog.filter(function (l) {
      return user.completedLessons.indexOf(l.id) === -1;
    }).slice(0, 4);
    recTopicsEl.innerHTML = uncompleted.map(function (l) {
      return '<a href="pages/learn.html?topic=' + encodeURIComponent(l.id) + '" class="rec-item">' +
        '<div><div style="font-weight:600;">' + window.AptiQuest.escapeHTML(l.title) + '</div>' +
        '<div class="text-muted" style="font-size:0.78rem;">' + window.AptiQuest.escapeHTML(l.category) + '</div></div>' +
        '<span class="btn btn-outline btn-sm">Learn →</span></a>';
    }).join('');

    // Achievement Gallery
    var badgeEl = document.getElementById('dash-achievements');
    badgeEl.innerHTML = window.AptiQuest.ACHIEVEMENTS.map(function (b) {
      var unlocked = user.unlockedBadges.indexOf(b.id) !== -1;
      return '<div class="achievement-card ' + (unlocked ? 'unlocked' : 'locked') + '">' +
        '<div class="flex-between"><span class="achievement-icon">' + b.icon + '</span>' +
        '<span class="pill-badge ' + (unlocked ? 'emerald' : '') + '">' + (unlocked ? 'Unlocked' : '+' + b.rewardCoins + ' Coins') + '</span></div>' +
        '<div style="font-weight:700;">' + window.AptiQuest.escapeHTML(b.title) + '</div>' +
        '<div class="text-muted" style="font-size:0.82rem;">' + window.AptiQuest.escapeHTML(b.desc) + '</div>' +
        '</div>';
    }).join('');

    // Streak Freeze Action
    var freezeBtn = document.getElementById('dash-buy-freeze-btn');
    if (freezeBtn) {
      document.getElementById('dash-freeze-count').textContent = user.streakFreezes;
      freezeBtn.addEventListener('click', function () {
        if (window.AptiQuest.buyStreakFreeze()) {
          initDashboard();
        }
      });
    }

    // Guest Sign-in / Logout action
    var authActionBtn = document.getElementById('dash-auth-action');
    if (user.isGuest) {
      authActionBtn.textContent = 'Create Account to Save';
      authActionBtn.onclick = function () { window.location.href = 'register.html'; };
    } else {
      authActionBtn.textContent = 'Sign Out';
      authActionBtn.onclick = function () {
        window.AptiQuestAuth.logoutUser().then(function () {
          window.AptiQuest.showToast('Signed out successfully.', 'info');
          setTimeout(function () { window.location.href = 'index.html'; }, 500);
        });
      };
    }
  }

  document.addEventListener('DOMContentLoaded', initDashboard);
})(window, document);

