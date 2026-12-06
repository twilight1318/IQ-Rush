/**
 * AptiQuest – Leaderboard Controller
 * Supports genuine Firestore Global Rankings when configured,
 * and honest Local Device Profile Rankings when running in LocalStorage mode.
 */
(function (window, document) {
  'use strict';

  var currentFilter = 'xp'; // xp | weekly | monthly | accuracy | streak

  function computeLocalRows() {
    var activeUser = window.AptiQuest.getActiveUser();
    var usersMap = window.AptiQuest.getUsersMap();
    var rows = [];
    var seenIds = {};

    function toRow(profile, isMe) {
      var p = window.AptiQuest.normalizeProfile(profile);
      window.AptiQuest.refreshStreakStatus(p);
      var lvl = window.AptiQuest.getLevelInfo(p.xp);
      var acc = p.stats.totalAttempted > 0
        ? Math.round((p.stats.totalCorrect / p.stats.totalAttempted) * 100)
        : 0;

      // Compute last 7 days & last 30 days XP from real weeklyActivity records
      var today = window.AptiQuest.getLocalDateStr();
      var weeklyXp = 0;
      var monthlyXp = 0;
      for (var i = 0; i < 30; i++) {
        var dStr = window.AptiQuest.addDaysToDateStr(today, -i);
        var dayXp = Number(((p.stats.weeklyActivity || {})[dStr] || {}).xp) || 0;
        if (i < 7) weeklyXp += dayXp;
        monthlyXp += dayXp;
      }

      return {
        uid: p.uid,
        name: p.name,
        level: lvl.level,
        levelTitle: lvl.title,
        xp: p.xp,
        weeklyXp: weeklyXp,
        monthlyXp: monthlyXp,
        accuracy: acc,
        longestStreak: p.longestStreak,
        isMe: isMe
      };
    }

    Object.keys(usersMap).forEach(function (emailKey) {
      var prof = usersMap[emailKey] && usersMap[emailKey].profile;
      if (prof) {
        seenIds[prof.uid] = true;
        rows.push(toRow(prof, prof.uid === activeUser.uid));
      }
    });

    if (!seenIds[activeUser.uid]) {
      rows.push(toRow(activeUser, true));
    }

    return rows;
  }

  function sortRows(rows, filterKey) {
    return rows.slice().sort(function (a, b) {
      if (filterKey === 'weekly') return (b.weeklyXp || 0) - (a.weeklyXp || 0) || b.xp - a.xp;
      if (filterKey === 'monthly') return (b.monthlyXp || 0) - (a.monthlyXp || 0) || b.xp - a.xp;
      if (filterKey === 'accuracy') return b.accuracy - a.accuracy || b.xp - a.xp;
      if (filterKey === 'streak') return b.longestStreak - a.longestStreak || b.xp - a.xp;
      return b.xp - a.xp;
    });
  }

  function renderRows(rows, isCloud) {
    var sorted = sortRows(rows, currentFilter);
    var listEl = document.getElementById('lb-list');
    var modeBanner = document.getElementById('lb-mode-banner');

    if (isCloud) {
      modeBanner.className = 'alert-banner success mb-3';
      modeBanner.innerHTML = '<span>☁️</span><span><strong>Live Cloud Leaderboard (Firebase Firestore):</strong> Showing genuine rankings synced across registered players.</span>';
    } else {
      modeBanner.className = 'alert-banner info mb-3';
      modeBanner.innerHTML = '<span>💾</span><span><strong>Local Device Rankings Mode:</strong> Showing genuine profiles stored on this device only (no fabricated global competitors). Connect Firebase in <code>js/firebase-config.js</code> for live global rankings.</span>';
    }

    if (!sorted.length) {
      listEl.innerHTML = '<div class="glass-card"><p class="text-muted">No leaderboard entries recorded yet.</p></div>';
      return;
    }

    listEl.innerHTML = sorted.map(function (r, idx) {
      var rank = idx + 1;
      var medalCls = rank === 1 ? 'rank-1' : rank === 2 ? 'rank-2' : rank === 3 ? 'rank-3' : '';
      var initials = (r.name || 'C').charAt(0).toUpperCase();
      var metricDisplay = currentFilter === 'weekly' ? (r.weeklyXp || 0) + ' XP (7d)'
        : currentFilter === 'monthly' ? (r.monthlyXp || 0) + ' XP (30d)'
        : currentFilter === 'accuracy' ? r.accuracy + '%'
        : currentFilter === 'streak' ? '🔥 ' + r.longestStreak + 'd'
        : r.xp + ' XP';

      return '<div class="lb-row ' + (r.isMe ? 'me' : '') + '">' +
        '  <div class="rank-medal ' + medalCls + '">#' + rank + '</div>' +
        '  <div class="flex-center">' +
        '    <div class="avatar-circle">' + window.AptiQuest.escapeHTML(initials) + '</div>' +
        '    <div>' +
        '      <div style="font-weight:700;">' + window.AptiQuest.escapeHTML(r.name) + (r.isMe ? ' <span class="pill-badge cyan">You</span>' : '') + '</div>' +
        '      <div class="text-muted" style="font-size:0.78rem;">Level ' + r.level + ' • ' + window.AptiQuest.escapeHTML(r.levelTitle || '') + '</div>' +
        '    </div>' +
        '  </div>' +
        '  <div class="lb-hide-sm text-muted" style="font-size:0.86rem;">Acc: <strong>' + r.accuracy + '%</strong></div>' +
        '  <div class="lb-hide-md text-amber" style="font-size:0.86rem;">🔥 ' + r.longestStreak + 'd streak</div>' +
        '  <div class="lb-hide-sm text-muted mono" style="font-size:0.84rem;">Lv.' + r.level + '</div>' +
        '  <div class="mono text-cyan" style="font-weight:700;text-align:right;">' + metricDisplay + '</div>' +
        '</div>';
    }).join('');
  }

  function loadLeaderboard() {
    if (window.AptiQuestCloud && window.AptiQuestCloud.isAvailable()) {
      var orderField = currentFilter === 'accuracy' ? 'accuracy'
        : currentFilter === 'streak' ? 'longestStreak'
        : currentFilter === 'weekly' ? 'weeklyXp'
        : 'xp';
      var activeUser = window.AptiQuest.getActiveUser();
      window.AptiQuestCloud.fetchGlobalLeaderboard(orderField, 50).then(function (res) {
        if (res.available) {
          var mapped = res.rows.map(function (row) {
            return {
              uid: row.uid,
              name: row.name || 'Player',
              level: row.level || 1,
              levelTitle: window.AptiQuest.getLevelInfo(row.xp || 0).title,
              xp: row.xp || 0,
              weeklyXp: row.weeklyXp || 0,
              monthlyXp: row.xp || 0,
              accuracy: row.accuracy || 0,
              longestStreak: row.longestStreak || 0,
              isMe: row.uid === activeUser.uid
            };
          });
          renderRows(mapped, true);
        } else {
          renderRows(computeLocalRows(), false);
        }
      });
    } else {
      renderRows(computeLocalRows(), false);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.AptiQuest.renderNavbar('leaderboard');
    window.AptiQuest.renderFooter();

    var tabs = document.querySelectorAll('[data-lb-filter]');
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentFilter = btn.getAttribute('data-lb-filter');
        tabs.forEach(function (b) { b.className = 'btn btn-outline btn-sm'; });
        btn.className = 'btn btn-primary btn-sm';
        loadLeaderboard();
      });
    });

    loadLeaderboard();
  });
})(window, document);

