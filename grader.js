/* Keyword-based grader.
   A question's answer is compared with its key points. A key point counts as
   covered if any of its patterns appears in the (normalised) answer.
   Score = covered key points / key points needed for full credit (q.max). */
(function (root) {
  function normalise(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[‘’‛]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—−]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function grade(q, answer) {
    var text = normalise(answer);
    var words = text ? text.split(' ').length : 0;
    var hits = q.pts.map(function (pt) {
      if (words < 2) { return false; }
      return pt.re.some(function (r) { return r.test(text); });
    });
    var covered = hits.filter(Boolean).length;
    var needed = Math.min(q.max || q.pts.length, q.pts.length);
    var score = Math.min(covered, needed) / needed;
    var points = Math.round(score * 100);           // 0-100; 100 only if every needed idea is covered
    var verdict = covered >= needed ? 'correct' : (covered > 0 ? 'partial' : 'incorrect');
    return { hits: hits, covered: covered, needed: needed, score: score, points: points, verdict: verdict, words: words };
  }

  var api = { grade: grade, normalise: normalise };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  else { root.Grader = api; }
})(typeof window !== 'undefined' ? window : this);
