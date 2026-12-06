/**
 * AptiQuest – Core Application State, Gamification Engine, Persistence & UI Shell
 */
(function (window, document) {
  'use strict';

  var STORAGE_USERS_KEY = 'aptiquest_users_v1';
  var STORAGE_SESSION_KEY = 'aptiquest_session_v1';
  var STORAGE_GUEST_KEY = 'aptiquest_guest_state_v1';

  var LEVELS = [
    { level: 1, title: 'Beginner', minXp: 0 },
    { level: 2, title: 'Learner', minXp: 250 },
    { level: 3, title: 'Problem Solver', minXp: 650 },
    { level: 4, title: 'Strategist', minXp: 1200 },
    { level: 5, title: 'Aptitude Master', minXp: 2000 },
    { level: 6, title: 'Placement Champion', minXp: 3200 },
    { level: 7, title: 'Arena Grandmaster', minXp: 4700 },
    { level: 8, title: 'Placement Legend', minXp: 6500 }
  ];

  var ACHIEVEMENTS = [
    { id: 'first_blood', icon: '⚡', title: 'First Spark', desc: 'Answer your first aptitude question correctly.', rewardCoins: 25 },
    { id: 'scholar_1', icon: '📘', title: 'Concept Explorer', desc: 'Complete your first learning module.', rewardCoins: 40 },
    { id: 'scholar_5', icon: '🎓', title: 'Knowledge Seeker', desc: 'Complete 5 learning modules.', rewardCoins: 100 },
    { id: 'daily_1', icon: '🔥', title: 'Daily Challenger', desc: 'Complete your first Daily Challenge.', rewardCoins: 50 },
    { id: 'streak_7', icon: '🛡️', title: '7-Day Warrior', desc: 'Maintain a 7-day learning streak.', rewardCoins: 150 },
    { id: 'streak_15', icon: '⚔️', title: '15-Day Tactician', desc: 'Maintain a 15-day learning streak.', rewardCoins: 300 },
    { id: 'streak_30', icon: '👑', title: '30-Day Immortal', desc: 'Maintain a 30-day learning streak.', rewardCoins: 600 },
    { id: 'combo_5', icon: '💥', title: 'Combo Striker', desc: 'Hit a 5x answer streak in Battle Arena.', rewardCoins: 75 },
    { id: 'mock_finisher', icon: '🎯', title: 'Placement Ready', desc: 'Complete a full Placement Mock Test.', rewardCoins: 120 },
    { id: 'accuracy_ace', icon: '💎', title: 'Precision Master', desc: 'Reach 80%+ overall accuracy across 25+ questions.', rewardCoins: 150 },
    { id: 'formula_fan', icon: '📐', title: 'Formula Archivist', desc: 'Bookmark 5 formulas in the Formula Book.', rewardCoins: 40 },
    { id: 'xp_2000', icon: '🚀', title: 'Aptitude Master Rank', desc: 'Reach Level 5 (2,000+ Total XP).', rewardCoins: 200 }
  ];

  function getRootPrefix() {
    var attr = document.body && document.body.getAttribute('data-root');
    if (attr) return attr;
    return window.location.pathname.indexOf('/pages/') !== -1 ? '..' : '.';
  }

  function resolvePath(relPath) {
    var prefix = getRootPrefix();
    if (prefix === '.') return relPath;
    return prefix + '/' + relPath;
  }

  function getLocalDateStr(dateObj) {
    var d = dateObj || new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function addDaysToDateStr(dateStr, deltaDays) {
    var parts = dateStr.split('-').map(Number);
    var dt = new Date(parts[0], parts[1] - 1, parts[2]);
    dt.setDate(dt.getDate() + deltaDays);
    return getLocalDateStr(dt);
  }

  function createDefaultProgress(name, email) {
    return {
      uid: 'local_' + Date.now().toString(36),
      name: name || 'Challenger',
      email: email || '',
      avatarColor: 'cyan',
      isGuest: !email,
      createdAt: new Date().toISOString(),
      xp: 0,
      coins: 100,
      streakFreezes: 1,
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: '',
      streakHistory: {}, // { 'YYYY-MM-DD': 'done' | 'freeze' }
      dailyChallenges: {}, // { 'YYYY-MM-DD': { score, total, xpEarned, timeTaken, answers } }
      completedLessons: [], // [topicId]
      bookmarkedFormulas: [], // [formulaId]
      recentFormulas: [], // [formulaId]
      bookmarkedQuestions: [], // [questionId]
      unlockedBadges: [], // [badgeId]
      claimedRewards: [], // ['streak_7', 'streak_15', 'streak_30', 'daily_YYYY-MM-DD', 'weekly_YYYY-Www']
      stats: {
        totalAttempted: 0,
        totalCorrect: 0,
        totalTimeSeconds: 0,
        topicStats: {}, // { topicKey: { name, category, attempted, correct, totalTime } }
        weeklyActivity: {} // { 'YYYY-MM-DD': { questions, xp, minutes } }
      },
      battleBestScores: {}, // { modeId: score }
      mockHistory: [], // [{ id, title, date, score, total, accuracy, timeTaken, topicBreakdown }]
      questionHistory: [] // last 100 attempts
    };
  }

  function safeReadJSON(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function safeWriteJSON(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getUsersMap() {
    return safeReadJSON(STORAGE_USERS_KEY, {});
  }

  function saveUsersMap(map) {
    safeWriteJSON(STORAGE_USERS_KEY, map);
  }

  function getSession() {
    return safeReadJSON(STORAGE_SESSION_KEY, null);
  }

  function setSession(sessionObj) {
    if (!sessionObj) {
      window.localStorage.removeItem(STORAGE_SESSION_KEY);
    } else {
      safeWriteJSON(STORAGE_SESSION_KEY, sessionObj);
    }
  }

  function getActiveUser() {
    var session = getSession();
    if (session && session.email) {
      var users = getUsersMap();
      var userRecord = users[session.email.toLowerCase()];
      if (userRecord && userRecord.profile) {
        return normalizeProfile(userRecord.profile);
      }
    }
    var guest = safeReadJSON(STORAGE_GUEST_KEY, null);
    if (!guest) {
      guest = createDefaultProgress('Guest Challenger', '');
      safeWriteJSON(STORAGE_GUEST_KEY, guest);
    }
    return normalizeProfile(guest);
  }

  function normalizeProfile(profile) {
    var def = createDefaultProgress(profile.name, profile.email);
    var merged = Object.assign({}, def, profile);
    merged.stats = Object.assign({}, def.stats, profile.stats || {});
    merged.stats.topicStats = merged.stats.topicStats || {};
    merged.stats.weeklyActivity = merged.stats.weeklyActivity || {};
    merged.streakHistory = merged.streakHistory || {};
    merged.dailyChallenges = merged.dailyChallenges || {};
    merged.completedLessons = Array.isArray(merged.completedLessons) ? merged.completedLessons : [];
    merged.bookmarkedFormulas = Array.isArray(merged.bookmarkedFormulas) ? merged.bookmarkedFormulas : [];
    merged.recentFormulas = Array.isArray(merged.recentFormulas) ? merged.recentFormulas : [];
    merged.bookmarkedQuestions = Array.isArray(merged.bookmarkedQuestions) ? merged.bookmarkedQuestions : [];
    merged.unlockedBadges = Array.isArray(merged.unlockedBadges) ? merged.unlockedBadges : [];
    merged.claimedRewards = Array.isArray(merged.claimedRewards) ? merged.claimedRewards : [];
    merged.battleBestScores = merged.battleBestScores || {};
    merged.mockHistory = Array.isArray(merged.mockHistory) ? merged.mockHistory : [];
    merged.questionHistory = Array.isArray(merged.questionHistory) ? merged.questionHistory : [];
    return merged;
  }

  function saveActiveUser(profile) {
    var normalized = normalizeProfile(profile);
    var session = getSession();
    if (session && session.email && !normalized.isGuest) {
      var users = getUsersMap();
      var key = session.email.toLowerCase();
      if (users[key]) {
        users[key].profile = normalized;
        saveUsersMap(users);
      }
    } else {
      safeWriteJSON(STORAGE_GUEST_KEY, normalized);
    }

    // Trigger optional Firebase cloud sync if connected
    if (window.AptiQuestCloud && typeof window.AptiQuestCloud.syncProfile === 'function') {
      window.AptiQuestCloud.syncProfile(normalized);
    }

    updateNavUserUI();
    return normalized;
  }

  function getLevelInfo(xp) {
    var totalXp = Math.max(0, Number(xp) || 0);
    var current = LEVELS[0];
    var next = LEVELS[1];

    for (var i = 0; i < LEVELS.length; i++) {
      if (totalXp >= LEVELS[i].minXp) {
        current = LEVELS[i];
        next = LEVELS[i + 1] || null;
      }
    }

    if (!next) {
      // Dynamic infinite progression beyond Level 8 (+2000 XP per level)
      var baseMin = LEVELS[LEVELS.length - 1].minXp;
      var extraLevels = Math.floor((totalXp - baseMin) / 2000);
      var dynLevel = LEVELS.length + extraLevels;
      var dynMin = baseMin + extraLevels * 2000;
      var dynNextMin = dynMin + 2000;
      return {
        level: dynLevel,
        title: 'Mythic Tactician ' + (extraLevels > 0 ? 'Tier ' + (extraLevels + 1) : ''),
        currentXp: totalXp,
        levelStartXp: dynMin,
        nextLevelXp: dynNextMin,
        xpToNext: dynNextMin - totalXp,
        progressPct: Math.min(100, Math.round(((totalXp - dynMin) / (dynNextMin - dynMin)) * 100))
      };
    }

    var span = next.minXp - current.minXp;
    var gained = totalXp - current.minXp;
    return {
      level: current.level,
      title: current.title,
      currentXp: totalXp,
      levelStartXp: current.minXp,
      nextLevelXp: next.minXp,
      xpToNext: Math.max(0, next.minXp - totalXp),
      progressPct: Math.min(100, Math.max(0, Math.round((gained / span) * 100)))
    };
  }

  function evaluateAchievements(profile) {
    var newlyUnlocked = [];
    function unlock(id) {
      if (profile.unlockedBadges.indexOf(id) === -1) {
        profile.unlockedBadges.push(id);
        var badge = ACHIEVEMENTS.find(function (a) { return a.id === id; });
        if (badge) {
          profile.coins += badge.rewardCoins;
          newlyUnlocked.push(badge);
        }
      }
    }

    if (profile.stats.totalCorrect >= 1) unlock('first_blood');
    if (profile.completedLessons.length >= 1) unlock('scholar_1');
    if (profile.completedLessons.length >= 5) unlock('scholar_5');
    if (Object.keys(profile.dailyChallenges).length >= 1) unlock('daily_1');
    if (profile.longestStreak >= 7) unlock('streak_7');
    if (profile.longestStreak >= 15) unlock('streak_15');
    if (profile.longestStreak >= 30) unlock('streak_30');
    if (profile.mockHistory.length >= 1) unlock('mock_finisher');
    if (profile.bookmarkedFormulas.length >= 5) unlock('formula_fan');
    if (profile.xp >= 2000) unlock('xp_2000');

    var acc = profile.stats.totalAttempted > 0
      ? (profile.stats.totalCorrect / profile.stats.totalAttempted) * 100
      : 0;
    if (profile.stats.totalAttempted >= 25 && acc >= 80) unlock('accuracy_ace');

    return newlyUnlocked;
  }

  function recordWeeklyActivity(profile, questionsDelta, xpDelta) {
    var today = getLocalDateStr();
    if (!profile.stats.weeklyActivity[today]) {
      profile.stats.weeklyActivity[today] = { questions: 0, xp: 0 };
    }
    profile.stats.weeklyActivity[today].questions += questionsDelta;
    profile.stats.weeklyActivity[today].xp += xpDelta;
  }

  function awardXP(amount, reason, showFeedback) {
    var user = getActiveUser();
    var oldLevel = getLevelInfo(user.xp).level;
    var gained = Math.max(0, Math.round(amount));
    user.xp += gained;
    recordWeeklyActivity(user, 0, gained);

    var badges = evaluateAchievements(user);
    saveActiveUser(user);

    var newLevel = getLevelInfo(user.xp);
    if (showFeedback !== false && gained > 0) {
      showToast('+' + gained + ' XP' + (reason ? ' • ' + reason : ''), 'success');
    }
    if (newLevel.level > oldLevel) {
      showToast('Level Up! You reached Level ' + newLevel.level + ': ' + newLevel.title, 'success');
    }
    badges.forEach(function (b) {
      showToast('Badge Unlocked: ' + b.icon + ' ' + b.title + ' (+' + b.rewardCoins + ' Coins)', 'success');
    });
    return user;
  }

  function recordQuestionAttempt(opts) {
    var user = getActiveUser();
    var isCorrect = Boolean(opts.isCorrect);
    var topicKey = opts.topicKey || 'general';
    var topicName = opts.topicName || 'General Aptitude';
    var category = opts.category || 'Quantitative';
    var timeSpent = Math.max(1, Number(opts.timeSpent) || 10);
    var xpAmount = isCorrect ? (Number(opts.xpReward) || 15) : 0;

    user.stats.totalAttempted += 1;
    if (isCorrect) user.stats.totalCorrect += 1;
    user.stats.totalTimeSeconds += timeSpent;

    if (!user.stats.topicStats[topicKey]) {
      user.stats.topicStats[topicKey] = {
        name: topicName,
        category: category,
        attempted: 0,
        correct: 0,
        totalTime: 0
      };
    }
    var ts = user.stats.topicStats[topicKey];
    ts.attempted += 1;
    if (isCorrect) ts.correct += 1;
    ts.totalTime += timeSpent;

    user.questionHistory.unshift({
      id: opts.questionId || ('q_' + Date.now()),
      topicKey: topicKey,
      topicName: topicName,
      isCorrect: isCorrect,
      timeSpent: timeSpent,
      at: new Date().toISOString()
    });
    if (user.questionHistory.length > 100) {
      user.questionHistory.length = 100;
    }

    if (xpAmount > 0) {
      user.xp += xpAmount;
      user.coins += 3;
    }
    recordWeeklyActivity(user, 1, xpAmount);

    var badges = evaluateAchievements(user);
    saveActiveUser(user);

    badges.forEach(function (b) {
      showToast('Badge Unlocked: ' + b.icon + ' ' + b.title + ' (+' + b.rewardCoins + ' Coins)', 'success');
    });
    return { user: user, xpAwarded: xpAmount };
  }

  function refreshStreakStatus(user) {
    var today = getLocalDateStr();
    var yesterday = addDaysToDateStr(today, -1);

    // Count contiguous streak ending at today or yesterday
    var anchor = user.streakHistory[today] ? today : (user.streakHistory[yesterday] ? yesterday : null);
    if (!anchor) {
      user.currentStreak = 0;
      return user;
    }

    var count = 0;
    var cursor = anchor;
    while (user.streakHistory[cursor] === 'done' || user.streakHistory[cursor] === 'freeze') {
      if (user.streakHistory[cursor] === 'done') count += 1;
      cursor = addDaysToDateStr(cursor, -1);
    }
    user.currentStreak = count;
    if (count > user.longestStreak) {
      user.longestStreak = count;
    }
    return user;
  }

  function completeDailyChallengeRecord(resultObj) {
    var user = getActiveUser();
    var today = getLocalDateStr();

    // Prevent XP farming for the same local calendar day
    if (user.dailyChallenges[today]) {
      return { alreadyCompleted: true, user: user };
    }

    user.dailyChallenges[today] = {
      score: resultObj.score,
      total: resultObj.total,
      xpEarned: resultObj.xpEarned,
      timeTaken: resultObj.timeTaken,
      completedAt: new Date().toISOString()
    };

    // Check if yesterday was missed by 1 day and user had a streak before — auto-offer or apply freeze if needed
    var yesterday = addDaysToDateStr(today, -1);
    var twoDaysAgo = addDaysToDateStr(today, -2);
    if (!user.streakHistory[yesterday] && user.streakHistory[twoDaysAgo] === 'done' && user.streakFreezes > 0) {
      user.streakHistory[yesterday] = 'freeze';
      user.streakFreezes -= 1;
      showToast('Streak Freeze automatically protected yesterday!', 'info');
    }

    user.streakHistory[today] = 'done';
    user.lastCompletedDate = today;
    refreshStreakStatus(user);

    user.xp += resultObj.xpEarned;
    user.coins += 30 + resultObj.score * 5;
    recordWeeklyActivity(user, 0, resultObj.xpEarned);

    // Streak milestone bonuses
    var milestoneRewards = [
      { days: 7, key: 'streak_7_reward', xp: 200, coins: 100, label: '7-Day Streak Milestone' },
      { days: 15, key: 'streak_15_reward', xp: 450, coins: 250, label: '15-Day Streak Milestone' },
      { days: 30, key: 'streak_30_reward', xp: 1000, coins: 500, label: '30-Day Streak Milestone' }
    ];
    milestoneRewards.forEach(function (m) {
      if (user.currentStreak >= m.days && user.claimedRewards.indexOf(m.key) === -1) {
        user.claimedRewards.push(m.key);
        user.xp += m.xp;
        user.coins += m.coins;
        showToast(m.label + ' Claimed! +' + m.xp + ' XP & +' + m.coins + ' Coins', 'success');
      }
    });

    var badges = evaluateAchievements(user);
    saveActiveUser(user);

    badges.forEach(function (b) {
      showToast('Badge Unlocked: ' + b.icon + ' ' + b.title, 'success');
    });

    return { alreadyCompleted: false, user: user };
  }

  function buyStreakFreeze() {
    var user = getActiveUser();
    var cost = 150;
    if (user.coins < cost) {
      showToast('You need ' + cost + ' Coins to equip a Streak Freeze.', 'warning');
      return false;
    }
    user.coins -= cost;
    user.streakFreezes += 1;
    saveActiveUser(user);
    showToast('Streak Freeze equipped! (' + user.streakFreezes + ' available)', 'success');
    return true;
  }

  function getToastContainer() {
    var el = document.getElementById('aq-toast-container');
    if (!el) {
      el = document.createElement('div');
      el.id = 'aq-toast-container';
      el.className = 'toast-container';
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast(message, type) {
    var container = getToastContainer();
    var toast = document.createElement('div');
    toast.className = 'toast ' + (type || 'info');
    var icon = type === 'success' ? '✨' : type === 'error' ? '⚠️' : type === 'warning' ? '⚡' : '💠';
    toast.innerHTML = '<span>' + icon + '</span><span>' + escapeHTML(message) + '</span>';
    container.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 220);
    }, 3400);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderNavbar(activeKey) {
    var navRoot = document.getElementById('aq-navbar');
    if (!navRoot) return;

    var links = [
      { key: 'home', label: 'Home', href: resolvePath('index.html') },
      { key: 'learn', label: 'Learn', href: resolvePath('pages/learn.html') },
      { key: 'formulas', label: 'Formula Book', href: resolvePath('pages/formulas.html') },
      { key: 'daily', label: 'Daily Challenge', href: resolvePath('pages/daily-challenge.html') },
      { key: 'practice', label: 'Practice Arena', href: resolvePath('pages/practice.html') },
      { key: 'battle', label: 'Battle Arena', href: resolvePath('pages/battle.html') },
      { key: 'mock', label: 'Mock Tests', href: resolvePath('pages/mock-tests.html') },
      { key: 'leaderboard', label: 'Leaderboard', href: resolvePath('pages/leaderboard.html') }
    ];

    var linksHTML = links.map(function (item) {
      var cls = item.key === activeKey ? 'nav-link active' : 'nav-link';
      return '<a class="' + cls + '" href="' + item.href + '">' + item.label + '</a>';
    }).join('');

    navRoot.innerHTML =
      '<nav class="navbar" aria-label="Primary Navigation">' +
      '  <div class="nav-inner">' +
      '    <a class="brand-logo" href="' + resolvePath('index.html') + '">' +
      '      <span class="brand-mark">AQ</span>' +
      '      <span>AptiQuest<span class="brand-sub">Battle Arena</span></span>' +
      '    </a>' +
      '    <div class="nav-links">' + linksHTML + '</div>' +
      '    <div class="nav-actions" id="aq-nav-actions"></div>' +
      '    <button class="mobile-menu-btn" id="aq-mobile-menu-btn" aria-label="Toggle Menu" aria-expanded="false">☰</button>' +
      '  </div>' +
      '</nav>' +
      '<div class="mobile-drawer" id="aq-mobile-drawer">' + linksHTML +
      '  <div class="mt-2" id="aq-mobile-auth-actions"></div>' +
      '</div>';

    var menuBtn = document.getElementById('aq-mobile-menu-btn');
    var drawer = document.getElementById('aq-mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () {
        var isOpen = drawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        menuBtn.textContent = isOpen ? '✕' : '☰';
      });
    }

    updateNavUserUI();
  }

  function updateNavUserUI() {
    var actionsEl = document.getElementById('aq-nav-actions');
    var mobileActionsEl = document.getElementById('aq-mobile-auth-actions');
    if (!actionsEl) return;

    var user = getActiveUser();
    refreshStreakStatus(user);
    var initials = (user.name || 'C').trim().charAt(0).toUpperCase();

    if (user.isGuest) {
      actionsEl.innerHTML =
        '<div class="nav-xp-pill" title="Local Session Progress">' +
        '  <span class="nav-streak">🔥 ' + user.currentStreak + '</span>' +
        '  <span class="nav-xp">⚡ ' + user.xp + ' XP</span>' +
        '</div>' +
        '<a class="btn btn-outline btn-sm" href="' + resolvePath('dashboard.html') + '">Dashboard</a>' +
        '<a class="btn btn-primary btn-sm" href="' + resolvePath('login.html') + '">Login / Register</a>';

      if (mobileActionsEl) {
        mobileActionsEl.innerHTML =
          '<div class="flex-center flex-wrap">' +
          '  <a class="btn btn-outline btn-sm" href="' + resolvePath('dashboard.html') + '">Dashboard</a>' +
          '  <a class="btn btn-primary btn-sm" href="' + resolvePath('login.html') + '">Login</a>' +
          '  <a class="btn btn-secondary btn-sm" href="' + resolvePath('register.html') + '">Register</a>' +
          '</div>';
      }
    } else {
      actionsEl.innerHTML =
        '<div class="nav-xp-pill">' +
        '  <span class="nav-streak">🔥 ' + user.currentStreak + 'd</span>' +
        '  <span class="nav-xp">⚡ ' + user.xp + ' XP</span>' +
        '</div>' +
        '<a class="nav-avatar-btn" href="' + resolvePath('dashboard.html') + '" title="Student Dashboard">' +
        '  <span class="avatar-circle">' + escapeHTML(initials) + '</span>' +
        '  <span>' + escapeHTML(user.name.split(' ')[0]) + '</span>' +
        '</a>' +
        '<a class="btn btn-ghost btn-sm" href="' + resolvePath('pages/profile.html') + '">Profile</a>';

      if (mobileActionsEl) {
        mobileActionsEl.innerHTML =
          '<div class="flex-center flex-wrap">' +
          '  <a class="btn btn-primary btn-sm" href="' + resolvePath('dashboard.html') + '">Dashboard</a>' +
          '  <a class="btn btn-outline btn-sm" href="' + resolvePath('pages/profile.html') + '">Profile & Badges</a>' +
          '</div>';
      }
    }
  }

  function renderFooter() {
    var footerRoot = document.getElementById('aq-footer');
    if (!footerRoot) return;
    footerRoot.innerHTML =
      '<footer class="site-footer">' +
      '  <div class="container">' +
      '    <div class="footer-grid">' +
      '      <div>' +
      '        <a class="brand-logo" href="' + resolvePath('index.html') + '">' +
      '          <span class="brand-mark">AQ</span>' +
      '          <span>AptiQuest<span class="brand-sub">Placement Battle Arena</span></span>' +
      '        </a>' +
      '        <p class="text-muted mt-2" style="font-size:0.88rem;max-width:340px;">' +
      '          A gamified placement aptitude learning arena for mastering Quantitative Aptitude, Logical Reasoning, and Verbal Ability.' +
      '        </p>' +
      '      </div>' +
      '      <div>' +
      '        <h4>Learn</h4>' +
      '        <div class="footer-links">' +
      '          <a href="' + resolvePath('pages/learn.html') + '">Concept Library</a>' +
      '          <a href="' + resolvePath('pages/formulas.html') + '">Formula Book</a>' +
      '          <a href="' + resolvePath('pages/practice.html') + '">Practice Arena</a>' +
      '        </div>' +
      '      </div>' +
      '      <div>' +
      '        <h4>Compete</h4>' +
      '        <div class="footer-links">' +
      '          <a href="' + resolvePath('pages/daily-challenge.html') + '">Daily Challenge</a>' +
      '          <a href="' + resolvePath('pages/battle.html') + '">Battle Arena</a>' +
      '          <a href="' + resolvePath('pages/mock-tests.html') + '">Mock Tests</a>' +
      '          <a href="' + resolvePath('pages/leaderboard.html') + '">Leaderboard</a>' +
      '        </div>' +
      '      </div>' +
      '      <div>' +
      '        <h4>Player Hub</h4>' +
      '        <div class="footer-links">' +
      '          <a href="' + resolvePath('dashboard.html') + '">Student Dashboard</a>' +
      '          <a href="' + resolvePath('pages/profile.html') + '">Profile & Badges</a>' +
      '          <a href="' + resolvePath('login.html') + '">Login</a>' +
      '          <a href="' + resolvePath('register.html') + '">Register</a>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <div class="footer-bottom">' +
      '      <span>© ' + new Date().getFullYear() + ' AptiQuest – Placement Battle Arena. Original educational practice content.</span>' +
      '      <span>' + (window.isFirebaseConfigured && window.isFirebaseConfigured() ? 'Cloud Sync Enabled (Firebase)' : 'Local Storage Mode Active') + '</span>' +
      '    </div>' +
      '  </div>' +
      '</footer>';
  }

  window.AptiQuest = {
    LEVELS: LEVELS,
    ACHIEVEMENTS: ACHIEVEMENTS,
    resolvePath: resolvePath,
    getLocalDateStr: getLocalDateStr,
    addDaysToDateStr: addDaysToDateStr,
    createDefaultProgress: createDefaultProgress,
    getUsersMap: getUsersMap,
    saveUsersMap: saveUsersMap,
    getSession: getSession,
    setSession: setSession,
    getActiveUser: getActiveUser,
    saveActiveUser: saveActiveUser,
    normalizeProfile: normalizeProfile,
    getLevelInfo: getLevelInfo,
    evaluateAchievements: evaluateAchievements,
    awardXP: awardXP,
    recordQuestionAttempt: recordQuestionAttempt,
    refreshStreakStatus: refreshStreakStatus,
    completeDailyChallengeRecord: completeDailyChallengeRecord,
    buyStreakFreeze: buyStreakFreeze,
    showToast: showToast,
    escapeHTML: escapeHTML,
    renderNavbar: renderNavbar,
    updateNavUserUI: updateNavUserUI,
    renderFooter: renderFooter
  };
})(window, document);

