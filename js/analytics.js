/**
 * AptiQuest – Performance Analytics & Smart Recommendation Engine
 */
(function (window) {
  'use strict';

  function computeAnalytics(user) {
    var attempted = user.stats.totalAttempted || 0;
    var correct = user.stats.totalCorrect || 0;
    var incorrect = Math.max(0, attempted - correct);
    var accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    var avgTime = attempted > 0 ? (user.stats.totalTimeSeconds / attempted).toFixed(1) : '0.0';

    var topicArray = Object.keys(user.stats.topicStats || {}).map(function (key) {
      var t = user.stats.topicStats[key];
      var tAcc = t.attempted > 0 ? Math.round((t.correct / t.attempted) * 100) : 0;
      var tAvg = t.attempted > 0 ? (t.totalTime / t.attempted).toFixed(1) : '0.0';
      return {
        key: key,
        name: t.name || key,
        category: t.category || 'General',
        attempted: t.attempted,
        correct: t.correct,
        accuracy: tAcc,
        avgTime: tAvg
      };
    });

    topicArray.sort(function (a, b) { return b.attempted - a.attempted; });

    var strongTopics = topicArray.filter(function (t) { return t.attempted >= 2 && t.accuracy >= 75; });
    var weakTopics = topicArray.filter(function (t) { return t.attempted >= 2 && t.accuracy < 65; })
      .sort(function (a, b) { return a.accuracy - b.accuracy; });

    // Last 7 local days activity
    var today = window.AptiQuest.getLocalDateStr();
    var weeklyDays = [];
    for (var i = 6; i >= 0; i--) {
      var dateStr = window.AptiQuest.addDaysToDateStr(today, -i);
      var rec = (user.stats.weeklyActivity || {})[dateStr] || { questions: 0, xp: 0 };
      var dObj = new Date(dateStr + 'T12:00:00');
      var dayLabel = dObj.toLocaleDateString(undefined, { weekday: 'short' });
      weeklyDays.push({
        date: dateStr,
        label: dayLabel,
        questions: rec.questions || 0,
        xp: rec.xp || 0
      });
    }

    // Smart recommendations strictly based on real recorded performance
    var recommendations = [];
    weakTopics.slice(0, 3).forEach(function (wt) {
      recommendations.push({
        type: 'weakness',
        topicKey: wt.key,
        title: 'Boost ' + wt.name + ' (' + wt.accuracy + '% accuracy)',
        message: 'Your ' + wt.name + ' accuracy needs improvement. Revisit the ' + wt.name + ' Learning Module and complete 15 practice questions.',
        learnHref: window.AptiQuest.resolvePath('pages/learn.html?topic=' + encodeURIComponent(wt.key)),
        practiceHref: window.AptiQuest.resolvePath('pages/practice.html?topic=' + encodeURIComponent(wt.key))
      });
    });

    if (recommendations.length === 0 && attempted === 0) {
      recommendations.push({
        type: 'starter',
        topicKey: 'percentages',
        title: 'Start Your Placement Foundation',
        message: 'You have not attempted any questions yet. Begin with Percentages in the Learn section or take today\'s Daily Challenge to establish your baseline.',
        learnHref: window.AptiQuest.resolvePath('pages/learn.html?topic=percentages'),
        practiceHref: window.AptiQuest.resolvePath('pages/daily-challenge.html')
      });
    } else if (recommendations.length === 0) {
      recommendations.push({
        type: 'levelup',
        topicKey: 'time-and-work',
        title: 'Keep Expanding Your Coverage',
        message: 'Your current accuracy is ' + accuracy + '%! Challenge yourself with a Placement Mock Test or explore a new topic like Time & Work.',
        learnHref: window.AptiQuest.resolvePath('pages/learn.html?topic=time-and-work'),
        practiceHref: window.AptiQuest.resolvePath('pages/mock-tests.html')
      });
    }

    return {
      attempted: attempted,
      correct: correct,
      incorrect: incorrect,
      accuracy: accuracy,
      avgTime: avgTime,
      topicArray: topicArray,
      strongTopics: strongTopics,
      weakTopics: weakTopics,
      weeklyDays: weeklyDays,
      recommendations: recommendations
    };
  }

  function renderWeeklyChart(canvasId, fallbackId, weeklyDays) {
    var canvas = document.getElementById(canvasId);
    var fallback = document.getElementById(fallbackId);
    if (!canvas) return;

    if (typeof window.Chart !== 'undefined') {
      if (canvas._aqChart) canvas._aqChart.destroy();
      canvas._aqChart = new window.Chart(canvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels: weeklyDays.map(function (d) { return d.label; }),
          datasets: [
            {
              label: 'Questions Practiced',
              data: weeklyDays.map(function (d) { return d.questions; }),
              backgroundColor: 'rgba(6, 182, 212, 0.72)',
              borderColor: '#22d3ee',
              borderWidth: 1,
              borderRadius: 8
            },
            {
              label: 'XP Earned',
              data: weeklyDays.map(function (d) { return d.xp; }),
              backgroundColor: 'rgba(147, 51, 234, 0.55)',
              borderColor: '#a855f7',
              borderWidth: 1,
              borderRadius: 8
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { labels: { color: '#cbd5e1' } }
          },
          scales: {
            x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.08)' } },
            y: { beginAtZero: true, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.08)' } }
          }
        }
      });
      if (fallback) fallback.classList.add('hidden');
    } else if (fallback) {
      canvas.classList.add('hidden');
      fallback.classList.remove('hidden');
      var maxQ = Math.max(5, Math.max.apply(null, weeklyDays.map(function (d) { return d.questions; })));
      fallback.innerHTML = weeklyDays.map(function (d) {
        var w = Math.round((d.questions / maxQ) * 100);
        return '<div class="topic-bar-row">' +
          '<div class="flex-between" style="font-size:0.82rem;"><span>' + d.label + ' (' + d.date + ')</span>' +
          '<span class="mono text-cyan">' + d.questions + ' Qs • ' + d.xp + ' XP</span></div>' +
          '<div class="xp-meter-track"><div class="xp-meter-fill" style="width:' + w + '%"></div></div>' +
          '</div>';
      }).join('');
    }
  }

  function renderTopicChart(canvasId, fallbackId, topicArray) {
    var canvas = document.getElementById(canvasId);
    var fallback = document.getElementById(fallbackId);
    if (!canvas) return;

    var top = topicArray.slice(0, 6);
    if (top.length === 0) {
      canvas.classList.add('hidden');
      if (fallback) {
        fallback.classList.remove('hidden');
        fallback.innerHTML = '<p class="text-muted" style="font-size:0.9rem;">Attempt questions in Practice Arena or Daily Challenge to unlock topic accuracy analytics.</p>';
      }
      return;
    }

    if (typeof window.Chart !== 'undefined') {
      canvas.classList.remove('hidden');
      if (canvas._aqChart) canvas._aqChart.destroy();
      canvas._aqChart = new window.Chart(canvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels: top.map(function (t) { return t.name; }),
          datasets: [{
            label: 'Accuracy (%)',
            data: top.map(function (t) { return t.accuracy; }),
            backgroundColor: top.map(function (t) {
              return t.accuracy >= 75 ? 'rgba(16, 185, 129, 0.72)' : t.accuracy >= 50 ? 'rgba(59, 130, 246, 0.72)' : 'rgba(244, 63, 94, 0.72)';
            }),
            borderRadius: 8
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { min: 0, max: 100, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.08)' } },
            y: { ticks: { color: '#cbd5e1' }, grid: { display: false } }
          }
        }
      });
      if (fallback) fallback.classList.add('hidden');
    } else if (fallback) {
      canvas.classList.add('hidden');
      fallback.classList.remove('hidden');
      fallback.innerHTML = top.map(function (t) {
        return '<div class="topic-bar-row">' +
          '<div class="flex-between" style="font-size:0.84rem;"><span>' + window.AptiQuest.escapeHTML(t.name) + '</span>' +
          '<span class="mono">' + t.accuracy + '% (' + t.correct + '/' + t.attempted + ')</span></div>' +
          '<div class="xp-meter-track"><div class="xp-meter-fill" style="width:' + t.accuracy + '%"></div></div>' +
          '</div>';
      }).join('');
    }
  }

  window.AptiQuestAnalytics = {
    computeAnalytics: computeAnalytics,
    renderWeeklyChart: renderWeeklyChart,
    renderTopicChart: renderTopicChart
  };
})(window);

