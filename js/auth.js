/**
 * AptiQuest – Authentication Manager (LocalStorage + Optional Firebase Auth)
 */
(function (window) {
  'use strict';

  function hashPasswordSimple(pw) {
    // Lightweight client-side hash for local account storage (Firebase handles real hashing in cloud mode)
    var hash = 5381;
    for (var i = 0; i < pw.length; i++) {
      hash = ((hash << 5) + hash) + pw.charCodeAt(i);
    }
    return 'aq_' + (hash >>> 0).toString(16);
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
  }

  function registerUser(opts) {
    var name = String(opts.name || '').trim();
    var email = String(opts.email || '').trim().toLowerCase();
    var password = String(opts.password || '');
    var confirmPassword = String(opts.confirmPassword || '');

    if (name.length < 2) return Promise.reject(new Error('Please enter your full name (at least 2 characters).'));
    if (!validateEmail(email)) return Promise.reject(new Error('Please enter a valid email address.'));
    if (password.length < 6) return Promise.reject(new Error('Password must be at least 6 characters long.'));
    if (password !== confirmPassword) return Promise.reject(new Error('Passwords do not match.'));

    // Firebase Cloud Mode if configured
    if (window.AptiQuestCloud && window.AptiQuestCloud.isAvailable()) {
      return window.AptiQuestCloud.whenReady().then(function (ready) {
        if (!ready) throw new Error('Firebase SDK could not be loaded. Check network connection.');
        var auth = window.AptiQuestCloud.getAuth();
        return auth.createUserWithEmailAndPassword(email, password);
      })
        .then(function (cred) {
          var profile = window.AptiQuest.createDefaultProgress(name, email);
          profile.uid = cred.user.uid;
          profile.isGuest = false;
          var users = window.AptiQuest.getUsersMap();
          users[email] = { passwordHash: hashPasswordSimple(password), profile: profile };
          window.AptiQuest.saveUsersMap(users);
          window.AptiQuest.setSession({ email: email, uid: cred.user.uid, mode: 'firebase' });
          return window.AptiQuestCloud.syncProfile(profile).then(function () { return profile; });
        });
    }

    // LocalStorage Mode
    var users = window.AptiQuest.getUsersMap();
    if (users[email]) {
      return Promise.reject(new Error('An account with this email already exists on this device.'));
    }

    var profile = window.AptiQuest.createDefaultProgress(name, email);
    profile.isGuest = false;
    users[email] = {
      passwordHash: hashPasswordSimple(password),
      profile: profile
    };
    window.AptiQuest.saveUsersMap(users);
    window.AptiQuest.setSession({ email: email, uid: profile.uid, mode: 'local' });
    return Promise.resolve(profile);
  }

  function loginUser(opts) {
    var email = String(opts.email || '').trim().toLowerCase();
    var password = String(opts.password || '');

    if (!validateEmail(email)) return Promise.reject(new Error('Please enter a valid email address.'));
    if (!password) return Promise.reject(new Error('Please enter your password.'));

    if (window.AptiQuestCloud && window.AptiQuestCloud.isAvailable()) {
      return window.AptiQuestCloud.whenReady().then(function (ready) {
        if (!ready) throw new Error('Firebase SDK could not be loaded. Check network connection.');
        var auth = window.AptiQuestCloud.getAuth();
        var db = window.AptiQuestCloud.getDb();
        return auth.signInWithEmailAndPassword(email, password)
          .then(function (cred) {
            return db.collection('users').doc(cred.user.uid).get().then(function (doc) {
              var profile = doc.exists
                ? window.AptiQuest.normalizeProfile(doc.data())
                : window.AptiQuest.createDefaultProgress(email.split('@')[0], email);
              profile.uid = cred.user.uid;
              profile.isGuest = false;
              var users = window.AptiQuest.getUsersMap();
              users[email] = { passwordHash: hashPasswordSimple(password), profile: profile };
              window.AptiQuest.saveUsersMap(users);
              window.AptiQuest.setSession({ email: email, uid: cred.user.uid, mode: 'firebase' });
              return profile;
            });
          });
      });
    }

    var users = window.AptiQuest.getUsersMap();
    var record = users[email];
    if (!record || record.passwordHash !== hashPasswordSimple(password)) {
      return Promise.reject(new Error('Invalid email or password.'));
    }

    window.AptiQuest.setSession({ email: email, uid: record.profile.uid, mode: 'local' });
    return Promise.resolve(window.AptiQuest.normalizeProfile(record.profile));
  }

  function resetPassword(emailInput, newPassword) {
    var email = String(emailInput || '').trim().toLowerCase();
    if (!validateEmail(email)) return Promise.reject(new Error('Please enter a valid email address.'));

    if (window.AptiQuestCloud && window.AptiQuestCloud.isAvailable()) {
      return window.AptiQuestCloud.whenReady().then(function (ready) {
        if (!ready) throw new Error('Firebase SDK could not be loaded.');
        return window.AptiQuestCloud.getAuth().sendPasswordResetEmail(email)
          .then(function () {
            return 'Password reset link sent to ' + email + '.';
          });
      });
    }

    var users = window.AptiQuest.getUsersMap();
    if (!users[email]) {
      return Promise.reject(new Error('No local account found with that email on this device.'));
    }
    if (!newPassword || newPassword.length < 6) {
      return Promise.reject(new Error('Enter a new password (at least 6 characters) to reset locally.'));
    }
    users[email].passwordHash = hashPasswordSimple(newPassword);
    window.AptiQuest.saveUsersMap(users);
    return Promise.resolve('Local account password updated! You can now sign in.');
  }

  function logoutUser() {
    window.AptiQuest.setSession(null);
    if (window.AptiQuestCloud && window.AptiQuestCloud.isAvailable()) {
      var auth = window.AptiQuestCloud.getAuth();
      if (auth && auth.currentUser) {
        return auth.signOut().catch(function () {});
      }
    }
    return Promise.resolve();
  }

  window.AptiQuestAuth = {
    registerUser: registerUser,
    loginUser: loginUser,
    resetPassword: resetPassword,
    logoutUser: logoutUser
  };
})(window);
