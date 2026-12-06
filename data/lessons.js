/**
 * AptiQuest – Unified Lessons Registry (48 Placement Topics)
 * Combines Quantitative Aptitude (20), Logical Reasoning (15), and Verbal Ability (13).
 */
(function (window) {
  'use strict';

  var quant = window.AptiQuestLessonsQuant || [];
  var logical = window.AptiQuestLessonsLogical || [];
  var verbal = window.AptiQuestLessonsVerbal || [];

  window.AptiQuestLessons = [].concat(quant, logical, verbal);

  window.getLessonById = function (id) {
    return window.AptiQuestLessons.find(function (l) { return l.id === id; }) || null;
  };
})(window);

