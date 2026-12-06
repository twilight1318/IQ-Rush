/**
 * AptiQuest Firebase Configuration
 * --------------------------------
 * Leave `apiKey` empty to run in LocalStorage Mode (works 100% offline & locally).
 * To enable Firebase Authentication + Cloud Firestore + Global Leaderboard:
 *   1. Create a Firebase project at https://console.firebase.google.com/
 *   2. Enable Email/Password Authentication.
 *   3. Create a Cloud Firestore database and deploy `firestore.rules`.
 *   4. Paste your Web App config values below.
 *
 * Security note: Firebase Web API keys are public project identifiers, NOT admin secrets.
 * Actual data security is enforced by Firestore Security Rules (`firestore.rules`).
 */
window.AptiQuestFirebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

window.isFirebaseConfigured = function () {
  var cfg = window.AptiQuestFirebaseConfig || {};
  return Boolean(cfg.apiKey && cfg.projectId && cfg.appId);
};

