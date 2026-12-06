# AptiQuest – The Placement Battle Arena

**AptiQuest** is a dark futuristic, gaming-inspired placement aptitude learning and competitive practice platform built with HTML5, CSS3, JavaScript, Chart.js, LocalStorage, and optional Firebase Authentication + Cloud Firestore.

---

## Features Implemented

- **Homepage (`index.html`)**: Neon gaming hero HUD, live XP/level & streak preview, curriculum pillars, popular topics, daily challenge preview, and honest leaderboard preview.
- **Student Dashboard (`dashboard.html`)**: Gaming profile header, XP level progression bar (Beginner through Placement Champion and beyond), daily goal tracker, 7-day streak strip, Streak Freeze store, Chart.js weekly activity & topic accuracy graphs, smart analytics recommendations, and Achievement Gallery.
- **Learn Library (`pages/learn.html`)**: 48 structured modules across **Quantitative Aptitude (20)**, **Logical Reasoning (15)**, and **Verbal Ability (13)**. Each topic contains all 10 sections: Introduction, Concept Explanation, Important Rules, Formulas, Shortcuts, Solved Examples, Common Mistakes, and interactive Beginner/Intermediate/Advanced checkpoints.
- **Formula Book (`pages/formulas.html`)**: 18 essential formula categories with live search, topic filters, bookmarking, recently viewed strip, Quick Revision Mode, and interactive 3D Flashcards.
- **Daily Challenge & Streak Engine (`pages/daily-challenge.html`)**: Deterministic daily 10-question timed sprint tied to the student's local calendar date (`YYYY-MM-DD`), anti-XP-farming lock per day, full-month Streak Calendar, 7/15/30-day milestone rewards, and Streak Freeze protection.
- **Practice Arena (`pages/practice.html`)**: Topic & difficulty filters (Beginner, Intermediate, Advanced, Placement Level), countdown timer, instant feedback, bookmarking, XP rewards, and detailed end-of-session review.
- **Battle Arena (`pages/battle.html`)**: 5 competitive modes (Speed Challenge, Mathematics Battle, Logical Reasoning Battle, Verbal Challenge, Mixed Aptitude Battle) with up to 3x combo multipliers and personal best tracking.
- **Placement Mock Tests (`pages/mock-tests.html`)**: 5 timed mock exams with exam instructions, question navigation palette, mark-for-review flags, topic-wise accuracy breakdown, and saved attempt history.
- **Leaderboard (`pages/leaderboard.html`)**: Honest local-profile rankings in LocalStorage mode, or live global rankings via Cloud Firestore when Firebase is configured.
- **Authentication & Profile (`login.html`, `register.html`, `pages/profile.html`)**: Full form validation, registration, login, password reset, display name updates, bookmarks, and activity history.

---

## Project Structure

```text
AptiQuest/
├── index.html
├── login.html
├── register.html
├── dashboard.html
├── firestore.rules
├── README.md
├── pages/
│   ├── learn.html
│   ├── formulas.html
│   ├── daily-challenge.html
│   ├── practice.html
│   ├── battle.html
│   ├── mock-tests.html
│   ├── leaderboard.html
│   └── profile.html
├── css/
│   ├── style.css
│   ├── dashboard.css
│   ├── learning.css
│   ├── games.css
│   └── responsive.css
├── js/
│   ├── firebase-config.js
│   ├── firebase-service.js
│   ├── app.js
│   ├── auth.js
│   ├── analytics.js
│   ├── dashboard.js
│   ├── learning.js
│   ├── formulas.js
│   ├── daily-challenge.js
│   ├── practice.js
│   ├── battle.js
│   ├── mock-tests.js
│   └── leaderboard.js
└── data/
    ├── formulas.js
    ├── lessons-quant.js
    ├── lessons-logical.js
    ├── lessons-verbal.js
    ├── lessons.js
    └── questions.js
```

---

## How to Run Locally

You can run AptiQuest immediately in **LocalStorage Mode** (no backend setup required):

### Option 1: Using Python (Recommended)
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 2: Using Node.js
```bash
npx serve .
```

### Option 3: Direct File Open
Open `index.html` directly in any modern browser.

---

## Optional Firebase Setup (Cloud Auth & Global Leaderboard)

To enable **Firebase Authentication**, **Cloud Firestore persistence**, and the **live Global Leaderboard**:

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Add a **Web App** to your project and copy the `firebaseConfig` object.
3. In Firebase Console → **Authentication** → **Sign-in method**, enable **Email/Password**.
4. In Firebase Console → **Firestore Database**, create a database and deploy the rules from `firestore.rules`.
5. Open `js/firebase-config.js` and fill in your project credentials:
   ```js
   window.AptiQuestFirebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_PROJECT.firebaseapp.com",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_PROJECT.appspot.com",
     messagingSenderId: "YOUR_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```
6. Serve the app over HTTP/HTTPS (e.g., `python -m http.server 8000` or Firebase Hosting).

