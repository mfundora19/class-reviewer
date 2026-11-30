/* ═══════════════════════════════════════════════════════════
   ReviewApp · study-streak.test.js
   Study streak calculation tests for App.store.studyStreaks.

   Covers: empty history, first day, consecutive runs, broken runs,
   longest-streak retention, same-day sessions counting once, yesterday
   versus today, month/year boundaries, DST transitions, invalid and
   future input, and unsorted timestamps.

   Run with:  node app/tests/study-streak.test.js
   ═══════════════════════════════════════════════════════════ */
'use strict';

global.window = { ReviewApp: {} };

require('../js/store.js');

var store = global.window.ReviewApp.store;
var passed = 0;
var failed = 0;

function expect(label, actual, expected) {
  if (actual === expected) { passed++; return; }
  failed++;
  console.error('FAIL: ' + label + ' — expected ' + expected + ', got ' + actual);
}

// Local noon on a calendar date (month is 1-based). Noon avoids any
// midnight/DST edge in the test data itself.
function day(y, m, d) { return new Date(y, m - 1, d, 12, 0, 0, 0).getTime(); }
function dayStart(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
function daysAgoTs(n, nowTs) {
  var d = new Date(nowTs == null ? Date.now() : nowTs);
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d.getTime();
}

expect('exported', typeof store.studyStreaks, 'function');

/* ── 1. No previous study activity ── */
var r = store.studyStreaks([], day(2026, 5, 10));
expect('1 current', r.current, 0);
expect('1 longest', r.longest, 0);
expect('1 activeDays', r.activeDays, 0);
expect('1 runStart', r.runStart, null);

/* ── 2. First study day ── */
r = store.studyStreaks([day(2026, 5, 10)], day(2026, 5, 10));
expect('2 current', r.current, 1);
expect('2 longest', r.longest, 1);
expect('2 activeDays', r.activeDays, 1);

/* ── 3. Two consecutive days ── */
r = store.studyStreaks([day(2026, 5, 9), day(2026, 5, 10)], day(2026, 5, 10));
expect('3 current', r.current, 2);
expect('3 longest', r.longest, 2);

/* ── 4. Longer run ── */
r = store.studyStreaks([1, 2, 3, 4, 5, 6, 7].map(function (d) { return day(2026, 5, d); }), day(2026, 5, 7));
expect('4 current', r.current, 7);
expect('4 longest', r.longest, 7);

/* ── 5. Missing day breaks the current streak ── */
r = store.studyStreaks([day(2026, 5, 10), day(2026, 5, 9), day(2026, 5, 7)], day(2026, 5, 10));
expect('5 current', r.current, 2);
expect('5 longest', r.longest, 2);

/* ── 6. Longest survives a broken streak ── */
r = store.studyStreaks(
  [day(2026, 5, 10), day(2026, 5, 9), day(2026, 5, 5), day(2026, 5, 4), day(2026, 5, 3)],
  day(2026, 5, 10)
);
expect('6 current', r.current, 2);
expect('6 longest', r.longest, 3);

/* ── 7. Multiple sessions on one day count once ── */
r = store.studyStreaks(
  [new Date(2026, 4, 10, 9).getTime(), new Date(2026, 4, 10, 18).getTime(), new Date(2026, 4, 10, 23, 59).getTime(), day(2026, 5, 9)],
  day(2026, 5, 10)
);
expect('7 current', r.current, 2);
expect('7 activeDays', r.activeDays, 2);

/* ── 8. Yesterday active, today not yet ── */
r = store.studyStreaks([day(2026, 5, 9)], day(2026, 5, 10));
expect('8 current stays alive', r.current, 1);
expect('8 longest', r.longest, 1);

/* ── 9. Nothing since before yesterday ── */
r = store.studyStreaks([day(2026, 5, 8)], day(2026, 5, 10));
expect('9 current broken', r.current, 0);
expect('9 longest kept', r.longest, 1);

/* ── 10. Month boundary (Feb 28 → Mar 1, 2026 is not a leap year) ── */
r = store.studyStreaks([day(2026, 1, 28), day(2026, 2, 1)], day(2026, 2, 1));
expect('10 current', r.current, 1); // Jan 28 and Feb 1 are not consecutive
r = store.studyStreaks([day(2026, 1, 28), day(2026, 2, 1), day(2026, 2, 2)], day(2026, 2, 2));
expect('10 longest run part', r.longest, 2);
r = store.studyStreaks([day(2026, 2, 28), day(2026, 3, 1)], day(2026, 3, 1));
expect('10 month boundary', r.current, 2);

/* ── 11. Year boundary ── */
r = store.studyStreaks([day(2025, 12, 31), day(2026, 0 + 1, 1)], day(2026, 1, 1));
expect('11 year boundary', r.current, 2);
expect('11 longest', r.longest, 2);

/* ── 12. DST transition days still count as consecutive ── */
// Find a local 23/25-hour day by scanning 2026; timezones without DST skip.
var dstPair = null;
(function () {
  var d = new Date(2026, 0, 1, 0, 0, 0, 0);
  var prev = dayStart(d.getTime());
  for (var i = 1; i < 370; i++) {
    d = new Date(2026, 0, 1 + i, 0, 0, 0, 0);
    var cur = dayStart(d.getTime());
    if (cur - prev !== 86400000) { dstPair = [prev, cur]; break; }
    prev = cur;
  }
})();
if (dstPair) {
  r = store.studyStreaks([dstPair[0] + 43200000, dstPair[1] + 43200000], dstPair[1] + 43200000);
  expect('12 DST consecutive', r.current, 2);
  expect('12 DST longest', r.longest, 2);
} else {
  passed++;
  console.log('SKIP: 12 DST transition (no DST in this timezone)');
}

/* ── 13. Unsorted, invalid, and future input ── */
var nowTs = day(2026, 5, 10);
r = store.studyStreaks([null, undefined, 'x', NaN, day(2026, 5, 10), day(2026, 5, 9), day(2026, 5, 10)], nowTs);
expect('13 current', r.current, 2);
expect('13 activeDays', r.activeDays, 2);
r = store.studyStreaks([day(2026, 5, 10), day(2026, 5, 11)], nowTs);
expect('13 future ignored (current)', r.current, 1);
expect('13 future ignored (days)', r.activeDays, 1);

/* ── 14. runStart marks the first day of the ongoing run ── */
r = store.studyStreaks([day(2026, 5, 10), day(2026, 5, 9), day(2026, 5, 8), day(2026, 5, 1)], nowTs);
expect('14 current', r.current, 3);
expect('14 longest', r.longest, 3);
expect('14 runStart', r.runStart, dayStart(day(2026, 5, 8)));

/* ── 15. Defaults to today when nowTs is omitted ── */
var t = Date.now();
r = store.studyStreaks([t]);
expect('15 current defaults to today', r.current, 1);

/* ── 16. Relative streak ending today ── */
var rel = [0, 1, 2].map(function (n) { return daysAgoTs(n); });
r = store.studyStreaks(rel);
expect('16 current', r.current, 3);
expect('16 longest', r.longest, 3);

/* ── Summary ──────────────────────────────────────────────── */
console.log(passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
