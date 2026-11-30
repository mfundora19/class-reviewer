/* ═══════════════════════════════════════════════════════════
   ReviewApp · multi-chapter.test.js
   Multi-chapter quiz generation tests for app/js/quiz.js

   Covers: planMultiChapter distribution (total + per-chapter modes,
   remainders, capping, shortfalls), selectMultiChapterQuestions (exact
   counts, no duplicates, unselected chapters excluded), buildPool
   'multichapter' integration, a full start/answer/end lifecycle in the
   new mode, and regression checks that chapter/random pools are unchanged.

   Run with:  node app/tests/multi-chapter.test.js
   ═══════════════════════════════════════════════════════════ */
'use strict';

var logged = [];

var fakeQuestions = [];
['A', 'B', 'C'].forEach(function (ch) {
  for (var i = 0; i < 10; i++) {
    fakeQuestions.push({
      _id: 'q' + ch + i,
      type: 'mcq',
      q: 'Question ' + ch + i,
      options: ['a', 'b', 'c', 'd', 'e'],
      answer: 0,
      tags: ['tag'],
      _cert: 'CERT',
      _chapter: 'Ch ' + ch
    });
  }
});

global.window = {
  ReviewApp: {
    core: {
      utils: {
        // Identity shuffle keeps selection deterministic: extras land on
        // the earliest chapters and pools keep insertion order.
        shuffle: function (arr) { return arr.slice(); }
      }
    },
    content: {
      getManifest: function () { return null; },
      getAll: function () { return fakeQuestions; }
    },
    store: {
      setLastStudy: function () {},
      saveQuizSession: function () {},
      clearQuizSession: function () {},
      addTimeOnTask: function () {},
      logAnswer: function (a) { logged.push(a); }
    },
    toast: function () {}
  }
};

require('../js/quiz.js');

var quiz = global.window.ReviewApp.quiz;
var passed = 0;
var failed = 0;

function expect(label, actual, expected) {
  if (actual === expected) { passed++; return; }
  failed++;
  console.error('FAIL: ' + label + ' — expected ' + expected + ', got ' + actual);
}

function planValues(plan, chapters) {
  return chapters.map(function (ch) { return plan[ch]; }).sort(function (a, b) { return b - a; }).join(',');
}

var CH5 = ['c1', 'c2', 'c3', 'c4', 'c5'];
function plenty(chapters, n) {
  var counts = {};
  chapters.forEach(function (ch) { counts[ch] = n || 100; });
  return counts;
}

/* ── Total mode: even distribution ── */
var r = quiz.planMultiChapter(plenty(CH5), { chapters: CH5, qtyMode: 'total', total: 100 });
expect('total 100/5 values', planValues(r.plan, CH5), '20,20,20,20,20');
expect('total 100/5 plannedTotal', r.plannedTotal, 100);
expect('total 100/5 no shortfall', r.shortfalls.length, 0);

r = quiz.planMultiChapter(plenty(['c1', 'c2', 'c3']), { chapters: ['c1', 'c2', 'c3'], qtyMode: 'total', total: 100 });
expect('total 100/3 values', planValues(r.plan, ['c1', 'c2', 'c3']), '34,33,33');
expect('total 100/3 plannedTotal', r.plannedTotal, 100);

r = quiz.planMultiChapter(plenty(['c1', 'c2', 'c3', 'c4']), { chapters: ['c1', 'c2', 'c3', 'c4'], qtyMode: 'total', total: 50 });
expect('total 50/4 values', planValues(r.plan, ['c1', 'c2', 'c3', 'c4']), '13,13,12,12');

r = quiz.planMultiChapter(plenty(['c1', 'c2', 'c3']), { chapters: ['c1', 'c2', 'c3'], qtyMode: 'total', total: 10 });
expect('total 10/3 values', planValues(r.plan, ['c1', 'c2', 'c3']), '4,3,3');

/* ── Total mode: fewer questions than chapters ── */
r = quiz.planMultiChapter(plenty(CH5), { chapters: CH5, qtyMode: 'total', total: 3 });
expect('total 3/5 plannedTotal', r.plannedTotal, 3);
expect('total 3/5 values', planValues(r.plan, CH5), '1,1,1,0,0');
expect('total 3/5 no shortfall', r.shortfalls.length, 0);

/* ── Total mode: capping + redistribution ── */
r = quiz.planMultiChapter({ A: 5, B: 100, C: 100 }, { chapters: ['A', 'B', 'C'], qtyMode: 'total', total: 100 });
expect('capped A at 5', r.plan.A, 5);
expect('capped plannedTotal', r.plannedTotal, 100);
expect('capped no shortfall', r.shortfalls.length, 0);
expect('capped B+C absorb', r.plan.B + r.plan.C, 95);

/* ── Total mode: request exceeds availability ── */
r = quiz.planMultiChapter({ A: 5, B: 5 }, { chapters: ['A', 'B'], qtyMode: 'total', total: 20 });
expect('over-request plannedTotal', r.plannedTotal, 10);
expect('over-request shortfall flagged', r.shortfalls.length, 1);

/* ── Per-chapter mode ── */
r = quiz.planMultiChapter(plenty(['c1', 'c2', 'c3']), { chapters: ['c1', 'c2', 'c3'], qtyMode: 'perChapter', perChapter: 10 });
expect('perChapter 10 values', planValues(r.plan, ['c1', 'c2', 'c3']), '10,10,10');
expect('perChapter total', r.plannedTotal, 30);
expect('perChapter no shortfall', r.shortfalls.length, 0);

r = quiz.planMultiChapter({ A: 4, B: 100 }, { chapters: ['A', 'B'], qtyMode: 'perChapter', perChapter: 10 });
expect('perChapter short plan A', r.plan.A, 4);
expect('perChapter full plan B', r.plan.B, 10);
expect('perChapter shortfall flagged', r.shortfalls.length, 1);
expect('perChapter shortfall chapter', r.shortfalls[0].chapter, 'A');

/* ── Dedupe + empty input ── */
r = quiz.planMultiChapter(plenty(['c1', 'c2']), { chapters: ['c1', 'c1', 'c2'], qtyMode: 'total', total: 10 });
expect('dupe chapters plannedTotal', r.plannedTotal, 10);

/* ── selectMultiChapterQuestions ── */
var byChapter = {
  'Ch X': fakeQuestions.filter(function (q) { return q._chapter === 'Ch A'; }),
  'Ch Y': fakeQuestions.filter(function (q) { return q._chapter === 'Ch B'; })
};
var picked = quiz.selectMultiChapterQuestions(byChapter, { 'Ch X': 3, 'Ch Y': 2 });
expect('select count', picked.length, 5);
expect('select X count', picked.filter(function (q) { return q._chapter === 'Ch A'; }).length, 3);
expect('select no dupes', new Set(picked.map(function (q) { return q._id; })).size, 5);

/* ── buildPool multichapter ── */
var pool = quiz.buildPool('multichapter', { cert: 'CERT', chapters: ['Ch A', 'Ch B'], qtyMode: 'total', total: 4 });
expect('pool total count', pool.length, 4);
expect('pool only selected', pool.every(function (q) { return q._chapter === 'Ch A' || q._chapter === 'Ch B'; }), true);
expect('pool A count', pool.filter(function (q) { return q._chapter === 'Ch A'; }).length, 2);
expect('pool no dupes', new Set(pool.map(function (q) { return q._id; })).size, 4);

pool = quiz.buildPool('multichapter', { cert: 'CERT', chapters: ['Ch A', 'Ch B'], qtyMode: 'perChapter', perChapter: 3 });
expect('pool perChapter count', pool.length, 6);
expect('pool perChapter A', pool.filter(function (q) { return q._chapter === 'Ch A'; }).length, 3);

pool = quiz.buildPool('multichapter', { cert: 'CERT', chapters: ['Ch A'], qtyMode: 'total', total: 4 });
expect('pool single chapter count', pool.length, 4);

/* ── Full lifecycle in multichapter mode ── */
logged = [];
pool = quiz.buildPool('multichapter', { cert: 'CERT', chapters: ['Ch A', 'Ch B'], qtyMode: 'perChapter', perChapter: 2 });
var sess = quiz.startQuiz({ mode: 'multichapter', cert: 'CERT', questions: pool });
expect('lifecycle started', !!sess, true);
expect('lifecycle mode', sess.mode, 'multichapter');
expect('lifecycle count', sess.questions.length, 4);
// Answer everything correctly (identity shuffle: _correctShuffled === 0).
for (var i = 0; i < 4; i++) {
  var q = quiz.currentQ();
  quiz.submitAnswer(q._correctShuffled);
  quiz.nextQuestion();
}
var result = quiz.endQuiz();
expect('lifecycle total', result.total, 4);
expect('lifecycle correct', result.correct, 4);
expect('lifecycle score', result.score, 100);
expect('lifecycle logged mode', logged.every(function (a) { return a.mode === 'multichapter'; }), true);

/* ── Regression: existing modes unchanged ── */
var chPool = quiz.buildPool('chapter', { cert: 'CERT', chapter: 'Ch A' });
expect('chapter pool count', chPool.length, 10);
expect('chapter pool filtered', chPool.every(function (qq) { return qq._chapter === 'Ch A'; }), true);

var randPool = quiz.buildPool('random', { cert: 'CERT' });
expect('random pool count', randPool.length, 30);

/* ── Summary ──────────────────────────────────────────────── */
console.log(passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
