// Run with: node test.js
// Checks that every model answer earns full credit and that empty / junk / restated-question answers do not.
const fs = require('fs');
const vm = require('vm');
const { grade } = require('./grader.js');

const ctx = { module: { exports: {} } };
vm.createContext(ctx);
for (const f of ['questions-excel.js', 'questions-sql.js']) {
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
}
const Qs = vm.runInContext('QUESTIONS', ctx);

let problems = 0;
console.log('Questions loaded:', Qs.length);
const ns = Qs.map(q => q.n);
for (let i = 1; i <= 70; i++) { if (!ns.includes(i)) { console.log('MISSING question', i); problems++; } }
if (new Set(ns).size !== ns.length) { console.log('DUPLICATE question numbers'); problems++; }

// 1. Model answer must earn full credit
for (const q of Qs) {
  const r = grade(q, q.a);
  if (r.score < 1) { problems++; console.log('Q' + q.n + ' model answer scores ' + r.covered + '/' + r.needed + ' | missed:', q.pts.filter((_, i) => !r.hits[i]).map(p => p.t)); }
}

// 2. Empty / junk answers must score zero
const junk = ['', ' ', 'I do not know', 'banana apple orange', 'blah blah blah blah'];
for (const q of Qs) for (const j of junk) {
  const r = grade(q, j);
  if (r.score > 0) { problems++; console.log('Q' + q.n + ' junk answer "' + j + '" scores ' + r.score); }
}

// 3. Restating the question should not earn a pass
let restate = 0;
for (const q of Qs) {
  const r = grade(q, q.q);
  if (r.verdict === 'correct') { restate++; console.log('Q' + q.n + ' restating the question scores "correct" (' + r.covered + '/' + r.needed + ')'); }
}
console.log('Restated-question false passes:', restate, 'of', Qs.length);

// 4. Student-style answers: [question number, answer, expected verdict]
const samples = [
  [1, 'Excel treated it as a number so the leading zero was dropped. Import it with From Text/CSV and set the column to text.', 'correct'],
  [1, 'It rounded the number.', 'incorrect'],
  [5, 'The copy reads B7 because the reference is relative. Write it as $B$6.', 'correct'],
  [5, 'It reads A6.', 'incorrect'],
  [17, 'The mean is the average and the median is the middle value.', 'correct'],
  [18, 'The mean is higher because the large values pull it up.', 'correct'],
  [18, 'The mean is below the median.', 'incorrect'],
  [27, 'The sum is the number of denied applications and the average is the denial rate.', 'correct'],
  [34, 'It gives the number of unique orders because each order is flagged once.', 'correct'],
  [39, 'No, SELECT only reads the data.', 'correct'],
  [39, 'Yes, it changes the data.', 'incorrect'],
  [46, 'Yes it keeps them because AND is evaluated before OR. Add parentheses around the colors.', 'correct'],
  [46, 'No it does not.', 'incorrect'],
  [50, 'Because comparing to NULL is unknown, not true. Use IS NULL instead.', 'correct'],
  [55, 'COUNT(*) returns 100 and COUNT(phone) returns 80 because it skips NULLs.', 'correct'],
  [55, 'Both return 100.', 'partial'],
  [58, 'WHERE filters rows before grouping and HAVING filters groups after aggregation.', 'correct'],
  [59, 'WHERE, GROUP BY, ORDER BY, LIMIT', 'correct'],
  [59, 'LIMIT, ORDER BY, WHERE, GROUP BY', 'partial'],   // WHERE before GROUP BY is right, the rest is wrong
  [63, 'An inner join returns only matching rows. A left join returns all rows from the left table.', 'correct'],
  [66, 'It gives 1500 because the order total is repeated on each of the three rows.', 'correct'],
  [66, 'It gives 500.', 'incorrect'],
  [66, 'The sum is 1500.', 'partial'],
  [68, 'XLOOKUP returns only the first order, so 1. The join returns 3 rows.', 'correct'],
];
let wrong = 0;
for (const [n, ans, want] of samples) {
  const q = Qs.find(x => x.n === n);
  const r = grade(q, ans);
  if (r.verdict !== want) { wrong++; problems++; console.log('Sample Q' + n + ' expected ' + want + ' got ' + r.verdict + ' (' + r.covered + '/' + r.needed + '): ' + ans); }
}
// 5. Scoring rules: 0-100 scale, 100 only when every needed idea is covered, partial credit in between
const pq = Qs.find(x => x.n === 66);                 // two key ideas
let rr = grade(pq, 'The sum is 1500.');
if (rr.points !== 50 || rr.verdict !== 'partial') { problems++; console.log('Q66 partial should be 50, got', rr.points, rr.verdict); }
rr = grade(Qs.find(x => x.n === 1), 'It becomes a number so the zero is dropped.');   // 1 of 3 ideas
if (rr.points !== 33 || rr.verdict !== 'partial') { problems++; console.log('Q1 one of three ideas should be 33, got', rr.points, rr.verdict); }
rr = grade(Qs.find(x => x.n === 1), 'It becomes a number so the zero is dropped. Import it from text/csv.');   // 2 of 3 ideas
if (rr.points !== 67 || rr.verdict !== 'partial') { problems++; console.log('Q1 two of three ideas should be 67, got', rr.points, rr.verdict); }
for (const q of Qs) {
  const m = grade(q, q.a);
  if (m.points !== 100 || m.verdict !== 'correct') { problems++; console.log('Q' + q.n + ' model answer should be exactly 100'); }
}
for (const [n, ans] of samples) {
  const r = grade(Qs.find(x => x.n === n), ans);
  if (r.points === 100 && r.covered < r.needed) { problems++; console.log('100 awarded without full coverage: Q' + n); }
  if (r.verdict === 'correct' && r.points !== 100) { problems++; console.log('correct but not 100: Q' + n); }
}
console.log('Student-style samples checked:', samples.length, '- unexpected verdicts:', wrong);

console.log(problems === 0 ? 'ALL CHECKS PASSED' : 'PROBLEMS: ' + problems);
process.exit(problems === 0 ? 0 : 1);
