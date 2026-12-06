/**
 * AptiQuest – Optional Firebase Auth & Cloud Firestore Integration
 * Dynamically loads Firebase v10 compat SDKs ONLY when configured in `js/firebase-config.js`.
 * Zero console errors or wasted requests in LocalStorage mode.
 */
(function (window, document) {
  'use strict';

  var db = null;
  var auth = null;
  var loadPromise = null;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      document.head.appendChild(s);
    });
  }

  function whenReady() {
    if (!window.isFirebaseConfigured || !window.isFirebaseConfigured()) {
      return Promise.resolve(false);
    }
    if (db && auth) return Promise.resolve(true);
    if (loadPromise) return loadPromise;

    var base = 'https://www.gstatic.com/firebasejs/10.14.1/';
    loadPromise = Promise.resolve()
      .then(function () {
        if (typeof window.firebase !== 'undefined') return;
        return loadScript(base + 'firebase-app-compat.js')
          .then(function () { return loadScript(base + 'firebase-auth-compat.js'); })
          .then(function () { return loadScript(base + 'firebase-firestore-compat.js'); });
      })
      .then(function () {
        if (typeof window.firebase === 'undefined') return false;
        if (!window.firebase.apps.length) {
          window.firebase.initializeApp(window.AptiQuestFirebaseConfig);
        }
        auth = window.firebase.auth();
        db = window.firebase.firestore();
        return true;
      })
      .catch(function (err) {
        console.warn('AptiQuest Firebase initialization skipped:', err.message);
        return false;
      });

    return loadPromise;
  }

  function syncProfile(profile) {
    if (!profile || profile.isGuest) return Promise.resolve(false);
    return whenReady().then(function (ready) {
      if (!ready || !auth || !auth.currentUser) return false;
      var uid = auth.currentUser.uid;
      var acc = profile.stats.totalAttempted > 0
        ? Math.round((profile.stats.totalCorrect / profile.stats.totalAttempted) * 100)
        : 0;

      var userDoc = db.collection('users').doc(uid).set(profile, { merge: true });
      var lbDoc = db.collection('leaderboard').doc(uid).set({
        uid: uid,
        name: profile.name,
        xp: Number(profile.xp) || 0,
        level: window.AptiQuest.getLevelInfo(profile.xp).level,
        accuracy: acc,
        longestStreak: Number(profile.longestStreak) || 0,
        currentStreak: Number(profile.currentStreak) || 0,
        weeklyXp: Number((profile.stats.weeklyActivity[window.AptiQuest.getLocalDateStr()] || {}).xp) || 0,
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });

      return Promise.all([userDoc, lbDoc]).then(function () { return true; }).catch(function () { return false; });
    });
  }

  function fetchGlobalLeaderboard(orderByField, limitCount) {
    return whenReady().then(function (ready) {
      if (!ready || !db) return { available: false, rows: [] };
      var field = orderByField || 'xp';
      return db.collection('leaderboard')
        .orderBy(field, 'desc')
        .limit(limitCount || 50)
        .get()
        .then(function (snap) {
          var rows = [];
          snap.forEach(function (doc) { rows.push(doc.data()); });
          return { available: true, rows: rows };
        })
        .catch(function (err) {
          return { available: false, error: err.message, rows: [] };
        });
    });
  }

  window.AptiQuestCloud = {
    isAvailable: function () {
      return Boolean(window.isFirebaseConfigured && window.isFirebaseConfigured());
    },
    whenReady: whenReady,
    getAuth: function () { return auth; },
    getDb: function () { return db; },
    syncProfile: syncProfile,
    fetchGlobalLeaderboard: fetchGlobalLeaderboard
  };
})(window, document);
