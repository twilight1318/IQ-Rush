/**
 * AptiQuest – Formula Book Controller
 * Supports search, topic filter, bookmarks, recently viewed, quick revision mode, and flashcards.
 */
(function (window, document) {
  'use strict';

  var quickRevisionMode = false;
  var flashcardMode = false;
  var flashIdx = 0;
  var flashDeck = [];

  function getFilteredFormulas() {
    var all = window.AptiQuestFormulas || [];
    var query = (document.getElementById('formula-search').value || '').trim().toLowerCase();
    var topic = document.getElementById('formula-topic-filter').value;
    var user = window.AptiQuest.getActiveUser();

    return all.filter(function (f) {
      var topicOk = topic === 'all' ||
        (topic === 'bookmarked' && user.bookmarkedFormulas.indexOf(f.id) !== -1) ||
        f.topic === topic;
      var queryOk = !query ||
        f.name.toLowerCase().indexOf(query) !== -1 ||
        f.topic.toLowerCase().indexOf(query) !== -1 ||
        f.expression.toLowerCase().indexOf(query) !== -1 ||
        f.variables.toLowerCase().indexOf(query) !== -1;
      return topicOk && queryOk;
    });
  }

  function markViewed(formulaId) {
    var user = window.AptiQuest.getActiveUser();
    var list = user.recentFormulas.filter(function (id) { return id !== formulaId; });
    list.unshift(formulaId);
    if (list.length > 6) list.length = 6;
    user.recentFormulas = list;
    window.AptiQuest.saveActiveUser(user);
    renderRecentlyViewed();
  }

  function toggleBookmark(formulaId) {
    var user = window.AptiQuest.getActiveUser();
    var idx = user.bookmarkedFormulas.indexOf(formulaId);
    if (idx === -1) {
      user.bookmarkedFormulas.push(formulaId);
      window.AptiQuest.showToast('Formula bookmarked!', 'success');
    } else {
      user.bookmarkedFormulas.splice(idx, 1);
      window.AptiQuest.showToast('Bookmark removed.', 'info');
    }
    window.AptiQuest.evaluateAchievements(user);
    window.AptiQuest.saveActiveUser(user);
    renderFormulas();
  }

  function renderRecentlyViewed() {
    var el = document.getElementById('recent-formulas-strip');
    var user = window.AptiQuest.getActiveUser();
    var all = window.AptiQuestFormulas || [];

    if (!user.recentFormulas.length) {
      el.innerHTML = '<span class="text-muted" style="font-size:0.84rem;">Click any formula card to add it to Recently Viewed.</span>';
      return;
    }

    el.innerHTML = user.recentFormulas.map(function (id) {
      var f = all.find(function (item) { return item.id === id; });
      if (!f) return '';
      return '<button type="button" class="pill-badge cyan" data-jump-id="' + f.id + '">' +
        window.AptiQuest.escapeHTML(f.name) + '</button>';
    }).join('');

    el.querySelectorAll('[data-jump-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = all.find(function (item) { return item.id === btn.getAttribute('data-jump-id'); });
        if (f) {
          document.getElementById('formula-search').value = f.name;
          renderFormulas();
        }
      });
    });
  }

  function renderFormulas() {
    var grid = document.getElementById('formula-grid');
    var flashStage = document.getElementById('flashcard-stage');
    var list = getFilteredFormulas();
    var user = window.AptiQuest.getActiveUser();

    if (flashcardMode) {
      grid.classList.add('hidden');
      flashStage.classList.remove('hidden');
      flashDeck = list.length ? list : (window.AptiQuestFormulas || []);
      if (flashIdx >= flashDeck.length) flashIdx = 0;
      renderFlashcard();
      return;
    }

    flashStage.classList.add('hidden');
    grid.classList.remove('hidden');

    if (!list.length) {
      grid.innerHTML = '<div class="glass-card"><h3>No formulas match your filter.</h3><p class="text-muted mt-1">Try clearing your search or switching topic filter.</p></div>';
      return;
    }

    grid.innerHTML = list.map(function (f) {
      var isSaved = user.bookmarkedFormulas.indexOf(f.id) !== -1;
      return '<article class="glass-card formula-card" data-formula-card="' + f.id + '">' +
        '  <div class="flex-between">' +
        '    <span class="pill-badge purple">' + window.AptiQuest.escapeHTML(f.topic) + '</span>' +
        '    <button type="button" class="btn btn-ghost btn-sm" data-bm="' + f.id + '" title="Bookmark formula">' +
               (isSaved ? '⭐ Saved' : '☆ Save') +
        '    </button>' +
        '  </div>' +
        '  <h3 style="font-size:1.12rem;">' + window.AptiQuest.escapeHTML(f.name) + '</h3>' +
        '  <div class="formula-math-box">' + window.AptiQuest.escapeHTML(f.expression) + '</div>' +
        (quickRevisionMode ? '' :
          '  <div style="font-size:0.88rem;"><strong>Variables:</strong> <span class="text-secondary">' + window.AptiQuest.escapeHTML(f.variables) + '</span></div>' +
          '  <div style="font-size:0.88rem;"><strong>When to use:</strong> <span class="text-muted">' + window.AptiQuest.escapeHTML(f.whenToUse) + '</span></div>' +
          '  <div class="example-box" style="margin-bottom:0;">' +
          '    <div style="font-size:0.82rem;font-weight:700;color:var(--neon-cyan-light);">Solved Example</div>' +
          '    <div style="font-size:0.86rem;" class="mt-1">' + window.AptiQuest.escapeHTML(f.example) + '</div>' +
          '  </div>') +
        '  <div style="font-size:0.84rem;color:#fde68a;">⚡ <strong>Shortcut:</strong> ' + window.AptiQuest.escapeHTML(f.shortcut) + '</div>' +
        '</article>';
    }).join('');

    grid.querySelectorAll('[data-bm]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleBookmark(btn.getAttribute('data-bm'));
      });
    });

    grid.querySelectorAll('[data-formula-card]').forEach(function (card) {
      card.addEventListener('click', function () {
        markViewed(card.getAttribute('data-formula-card'));
      });
    });
  }

  function renderFlashcard() {
    var stage = document.getElementById('flashcard-stage');
    if (!flashDeck.length) return;
    var f = flashDeck[flashIdx];

    stage.innerHTML =
      '<div class="flashcard-stage">' +
      '  <div class="flex-between mb-3">' +
      '    <span class="pill-badge cyan">Card ' + (flashIdx + 1) + ' of ' + flashDeck.length + '</span>' +
      '    <span class="text-muted" style="font-size:0.86rem;">Click card to flip</span>' +
      '  </div>' +
      '  <div class="flashcard-inner" id="aq-flashcard">' +
      '    <div class="flashcard-face">' +
      '      <span class="pill-badge purple">' + window.AptiQuest.escapeHTML(f.topic) + '</span>' +
      '      <div style="text-align:center;margin:auto 0;">' +
      '        <h2 style="font-size:1.7rem;">' + window.AptiQuest.escapeHTML(f.name) + '</h2>' +
      '        <p class="text-muted mt-2">' + window.AptiQuest.escapeHTML(f.whenToUse) + '</p>' +
      '      </div>' +
      '      <div class="text-cyan" style="text-align:center;font-size:0.86rem;font-weight:600;">Tap to reveal formula & example ↻</div>' +
      '    </div>' +
      '    <div class="flashcard-face flashcard-back">' +
      '      <span class="pill-badge emerald">Answer & Shortcut</span>' +
      '      <div style="margin:auto 0;">' +
      '        <div class="formula-math-box mb-2">' + window.AptiQuest.escapeHTML(f.expression) + '</div>' +
      '        <div style="font-size:0.88rem;" class="mb-2"><strong>Example:</strong> ' + window.AptiQuest.escapeHTML(f.example) + '</div>' +
      '        <div style="font-size:0.84rem;color:#fde68a;">⚡ ' + window.AptiQuest.escapeHTML(f.shortcut) + '</div>' +
      '      </div>' +
      '      <div class="text-muted" style="text-align:center;font-size:0.8rem;">Tap to flip back ↺</div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="flex-between mt-3">' +
      '    <button type="button" class="btn btn-outline" id="fc-prev">← Previous</button>' +
      '    <button type="button" class="btn btn-secondary" id="fc-shuffle">🔀 Shuffle</button>' +
      '    <button type="button" class="btn btn-primary" id="fc-next">Next →</button>' +
      '  </div>' +
      '</div>';

    var card = document.getElementById('aq-flashcard');
    card.addEventListener('click', function () {
      card.classList.toggle('flipped');
      markViewed(f.id);
    });
    document.getElementById('fc-prev').addEventListener('click', function () {
      flashIdx = (flashIdx - 1 + flashDeck.length) % flashDeck.length;
      renderFlashcard();
    });
    document.getElementById('fc-next').addEventListener('click', function () {
      flashIdx = (flashIdx + 1) % flashDeck.length;
      renderFlashcard();
    });
    document.getElementById('fc-shuffle').addEventListener('click', function () {
      flashIdx = Math.floor(Math.random() * flashDeck.length);
      renderFlashcard();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.AptiQuest.renderNavbar('formulas');
    window.AptiQuest.renderFooter();

    var topics = [];
    (window.AptiQuestFormulas || []).forEach(function (f) {
      if (topics.indexOf(f.topic) === -1) topics.push(f.topic);
    });
    var selectEl = document.getElementById('formula-topic-filter');
    topics.forEach(function (t) {
      var opt = document.createElement('option');
      opt.value = t;
      opt.textContent = t;
      selectEl.appendChild(opt);
    });

    document.getElementById('formula-search').addEventListener('input', renderFormulas);
    selectEl.addEventListener('change', renderFormulas);

    var quickBtn = document.getElementById('toggle-quick-rev');
    quickBtn.addEventListener('click', function () {
      quickRevisionMode = !quickRevisionMode;
      quickBtn.className = quickRevisionMode ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
      quickBtn.textContent = quickRevisionMode ? '⚡ Quick Revision: ON' : '⚡ Quick Revision Mode';
      renderFormulas();
    });

    var flashBtn = document.getElementById('toggle-flashcards');
    flashBtn.addEventListener('click', function () {
      flashcardMode = !flashcardMode;
      flashBtn.className = flashcardMode ? 'btn btn-secondary btn-sm' : 'btn btn-outline btn-sm';
      flashBtn.textContent = flashcardMode ? '🃏 Exit Flashcards' : '🃏 Flashcards Mode';
      renderFormulas();
    });

    renderRecentlyViewed();
    renderFormulas();
  });
})(window, document);

