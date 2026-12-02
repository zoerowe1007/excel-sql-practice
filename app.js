(function () {
  'use strict';

  var STORE = 'excelSqlPractice.v1';
  var LABEL = { correct: 'Full marks', partial: 'Partial credit', incorrect: 'No credit' };
  var MARK = { correct: '', partial: '', incorrect: '' };
  var LEGACY = { correct: 100, partial: 50, incorrect: 0 };

  var byN = {};
  QUESTIONS.forEach(function (q) { byN[q.n] = q; });
  var TOTAL = QUESTIONS.length;

  /* ---------- saved progress ---------- */
  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORE);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && s.results) { return s; }
      }
    } catch (e) { /* storage unavailable: progress lasts for this visit only */ }
    return { results: {}, last: null };
  }
  function saveState() {
    try { window.localStorage.setItem(STORE, JSON.stringify(data)); } catch (e) { /* ignore */ }
  }
  var data = loadState();
  var ui = { filter: 'all', shuffle: false, order: [], pos: 0 };

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function verdictOf(points) { return points >= 100 ? 'correct' : (points > 0 ? 'partial' : 'incorrect'); }
  function cleanPoints(v) {
    if (typeof v === 'string' && LEGACY.hasOwnProperty(v)) { return LEGACY[v]; }
    var n = Math.round(Number(v));
    return isNaN(n) ? 0 : Math.max(0, Math.min(100, n));
  }
  /* The score actually counted for a question: the student's own score if set, else the automatic one. 0-100. */
  function effective(res) {
    if (!res) { return null; }
    if (res.override !== null && res.override !== undefined) {
      var o = cleanPoints(res.override);
      return { points: o, verdict: verdictOf(o) };
    }
    if (res.auto) {
      var pts = res.auto.points !== undefined ? res.auto.points : Math.round(res.auto.score * 100);
      return { points: pts, verdict: verdictOf(pts) };
    }
    return null;
  }
  function letter(pct) {
    return pct >= 90 ? 'A' : pct >= 80 ? 'B' : pct >= 70 ? 'C' : pct >= 60 ? 'D' : 'F';
  }
  function shuffleInPlace(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function truncate(s, n) { return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  /* ---------- question order ---------- */
  function buildOrder() {
    var list = QUESTIONS.slice();
    if (ui.filter === 'missed') {
      list = list.filter(function (q) {
        var e = effective(data.results[q.n]);
        return !e || e.verdict !== 'correct';
      });
    } else if (ui.filter !== 'all') {
      list = list.filter(function (q) { return q.section === ui.filter; });
    }
    var nums = list.map(function (q) { return q.n; });
    if (ui.shuffle) { shuffleInPlace(nums); }
    ui.order = nums;
  }

  function fillJump() {
    var sel = $('jump');
    sel.innerHTML = '';
    QUESTIONS.forEach(function (q) {
      var o = document.createElement('option');
      o.value = String(q.n);
      var e = effective(data.results[q.n]);
      o.textContent = q.n + '. ' + truncate(q.q, 48) + (e ? '  (' + e.points + ')' : '');
      sel.appendChild(o);
    });
  }


  /* ---------- confetti ---------- */
  var confettiRunning = null;
  function stopConfetti() {
    if (confettiRunning) { confettiRunning(); confettiRunning = null; }
  }
  function confetti(big) {
    stopConfetti();
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
    var canvas = document.createElement('canvas');
    canvas.className = 'confetti';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0;
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    var colors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ff924c', '#2ec4b6', '#f72585'];
    function rand(a, b) { return a + Math.random() * (b - a); }
    var parts = [];
    var burst = big ? 130 : 90;      // per side, shot up from the bottom corners
    var rain = big ? 220 : 140;      // falls from above across the whole width
    var i;
    for (i = 0; i < burst; i++) {
      var left = i % 2 === 0;
      parts.push({
        x: left ? rand(0, W * 0.12) : rand(W * 0.88, W), y: H + rand(0, 30),
        vx: (left ? 1 : -1) * rand(3, 15), vy: -rand(14, 30),
        delay: 0
      });
    }
    for (i = 0; i < rain; i++) {
      parts.push({ x: rand(0, W), y: -rand(10, H * 0.5), vx: rand(-2, 2), vy: rand(1.5, 5), delay: rand(0, 700) });
    }
    parts.forEach(function (p) {
      p.w = rand(7, 13); p.h = rand(4, 8);
      p.rot = rand(0, Math.PI * 2); p.vr = rand(-0.25, 0.25);
      p.wob = rand(0, Math.PI * 2); p.vw = rand(0.05, 0.15);
      p.color = colors[Math.floor(Math.random() * colors.length)];
    });

    var start = performance.now(), last = start, raf = 0, done = false;
    function cleanup() {
      if (done) { return; }
      done = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      if (canvas.parentNode) { canvas.parentNode.removeChild(canvas); }
    }
    function frame(now) {
      var dt = Math.min(40, now - last) / 16.67;
      last = now;
      var t = now - start;
      ctx.clearRect(0, 0, W, H);
      var alive = 0;
      parts.forEach(function (p) {
        if (t < p.delay) { alive++; return; }
        p.vy += 0.32 * dt;
        p.vx *= Math.pow(0.992, dt);
        p.vy *= Math.pow(0.992, dt);
        p.wob += p.vw * dt;
        p.x += (p.vx + Math.sin(p.wob) * 1.2) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y < H + 30) { alive++; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.wob));          // flutter
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (alive === 0 || t > 7000) { cleanup(); return; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    confettiRunning = cleanup;
  }

  /* ---------- stats ---------- */
  function stats() {
    var answered = 0, sum = 0;
    QUESTIONS.forEach(function (q) {
      var e = effective(data.results[q.n]);
      if (e) { answered++; sum += e.points; }
    });
    return { answered: answered, sum: sum, pct: answered ? Math.round(sum / answered) : null };
  }
  function updateStats() {
    var s = stats();
    $('stat-checked').textContent = s.answered + ' of ' + TOTAL + ' checked';
    $('stat-score').textContent = s.answered
      ? (s.answered === TOTAL ? 'Final average: ' : 'Average so far: ') + s.pct + ' / 100 (' + letter(s.pct) + ')'
      : 'Average so far: –';
    $('progress-fill').style.width = (s.answered / TOTAL * 100) + '%';
    $('progressbar').setAttribute('aria-valuenow', String(s.answered));
    var done = s.answered === TOTAL;
    $('complete').hidden = !done;
    if (done) {
      $('complete-title').textContent = 'All ' + TOTAL + ' questions complete!';
      $('complete-detail').textContent = 'Your average grade is ' + s.pct + ' / 100 (' + letter(s.pct) + ').';
    }
    fillJumpKeep();
  }
  function fillJumpKeep() {
    var cur = $('jump').value;
    fillJump();
    if (cur) { $('jump').value = cur; }
  }

  /* ---------- showing a question ---------- */
  function currentQ() { return byN[ui.order[ui.pos]]; }

  function showQuiz() {
    $('summary').hidden = true;
    $('quiz').hidden = false;
  }

  function showQuestion(pos) {
    showQuiz();
    if (!ui.order.length) {
      $('q-section').textContent = '';
      $('q-number').textContent = '';
      $('q-prior').textContent = '';
      $('q-text').textContent = 'Nothing to practice here: every question in this set is already marked correct. Choose another section or open Results.';
      $('answer').value = '';
      $('answer').disabled = true;
      $('check').disabled = true;
      $('skip').disabled = true;
      $('feedback').hidden = true;
      $('prev').disabled = true;
      $('next').disabled = true;
      $('pos').textContent = '';
      return;
    }
    $('answer').disabled = false;
    $('check').disabled = false;
    $('skip').disabled = false;

    ui.pos = Math.max(0, Math.min(pos, ui.order.length - 1));
    var q = currentQ();
    data.last = q.n;
    saveState();

    $('q-section').textContent = q.section;
  $('q-section').setAttribute('data-section', q.section);
    $('q-number').textContent = 'Question ' + q.n;
    $('q-text').textContent = q.q;
    $('jump').value = String(q.n);
    $('pos').textContent = (ui.pos + 1) + ' of ' + ui.order.length;
    $('prev').disabled = ui.pos === 0;
    $('next').textContent = ui.pos === ui.order.length - 1 ? 'See results' : 'Next question →';
    $('next').disabled = false;
    resetHint();

    var res = data.results[q.n];
    $('answer').value = res && res.text ? res.text : '';
    var e = effective(res);
    $('q-prior').textContent = e ? 'Previous score: ' + e.points + ' / 100' : '';
    if (res) { renderFeedback(q, res, false); } else { $('feedback').hidden = true; }
    $('check').textContent = res && res.auto ? 'Check again' : 'Check answer';
  }

  function resetHint() {
    var h = document.querySelector('.hint');
    h.textContent = 'Tip: press Ctrl/Cmd + Enter to check.';
    h.style.color = '';
  }

  function renderFeedback(q, res, moveFocus) {
    var fb = $('feedback');
    fb.hidden = false;
    var e = effective(res);
    var verdictEl = $('verdict');
    var list = $('points');
    list.innerHTML = '';

    if (res.auto) {
      var shown = e.verdict;
      verdictEl.hidden = false;
      verdictEl.className = 'verdict ' + shown;
      verdictEl.textContent = MARK[shown] + e.points + ' / 100 · ' + LABEL[shown] + (res.override !== null && res.override !== undefined ? ' (your score)' : '');
      var a = res.auto;
      var each = Math.round(1000 / a.needed) / 10;
      var autoPts = a.points !== undefined ? a.points : Math.round(a.score * 100);
      var rule = a.needed < q.pts.length
        ? 'Any ' + a.needed + ' of the ' + q.pts.length + ' ideas earn full marks (each is worth ' + each + ' points).'
        : 'Each idea is worth ' + each + ' points; 100 needs every idea.';
      $('points-summary').textContent = 'You covered ' + a.covered + ' of ' + q.pts.length + ' key ideas, so the automatic score is ' + autoPts + ' / 100. ' + rule;
      q.pts.forEach(function (pt, i) {
        var li = document.createElement('li');
        var hit = a.hits[i];
        li.className = hit ? 'hit' : 'miss';
        var mark = document.createElement('span');
        mark.className = 'mark';
        mark.textContent = hit ? '✓' : '✗';
        mark.setAttribute('aria-label', hit ? 'Covered' : 'Not found');
        var txt = document.createElement('span');
        txt.textContent = pt.t;
        li.appendChild(mark);
        li.appendChild(txt);
        list.appendChild(li);
      });
    } else {
      verdictEl.hidden = !e;
      if (e) {
        verdictEl.className = 'verdict ' + e.verdict;
        verdictEl.textContent = MARK[e.verdict] + e.points + ' / 100 · ' + LABEL[e.verdict] + ' (your score)';
      }
      $('points-summary').textContent = 'Compare your thinking with the explanation below, then score yourself from 0 to 100.';
    }

    $('model').textContent = q.a;

    var btns = document.querySelectorAll('.selfgrade button[data-grade]');
    Array.prototype.forEach.call(btns, function (b) {
      var g = b.getAttribute('data-grade');
      var hasOverride = res.override !== null && res.override !== undefined;
      var pressed = g === 'auto' ? !hasOverride : (hasOverride && cleanPoints(res.override) === parseInt(g, 10));
      b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      b.style.fontWeight = pressed ? '700' : '';
      b.hidden = g === 'auto' && !res.auto;
    });

    $('own-score').value = e ? String(e.points) : '';
    if (moveFocus) { fb.focus(); fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  }

  /* ---------- actions ---------- */
  function checkAnswer() {
    var q = currentQ();
    if (!q) { return; }
    var text = $('answer').value;
    if (text.trim().split(/\s+/).length < 2) {
      var h = document.querySelector('.hint');
      h.textContent = 'Type a short answer first, or use "Show the explanation".';
      h.style.color = 'var(--bad)';
      $('answer').focus();
      return;
    }
    resetHint();
    var wasComplete = stats().answered === TOTAL;
    var r = Grader.grade(q, text);
    data.results[q.n] = {
      text: text,
      auto: { hits: r.hits, covered: r.covered, needed: r.needed, score: r.score, points: r.points, verdict: r.verdict },
      override: null
    };
    saveState();
    updateStats();
    $('q-prior').textContent = '';
    $('check').textContent = 'Check again';
    renderFeedback(q, data.results[q.n], true);
    celebrate(r.points === 100, wasComplete);
  }

  /* Confetti for a 100; a bigger burst and a results popup when the last question is completed. */
  function celebrate(gotHundred, wasComplete) {
    var nowComplete = stats().answered === TOTAL;
    if (nowComplete && !wasComplete) { confetti(true); showDone(); }
    else if (gotHundred) { confetti(false); }
  }
  function showDone() {
    var s = stats();
    $('done-title').textContent = 'All ' + TOTAL + ' questions complete!';
    $('done-avg').textContent = 'Your average grade: ' + s.pct + ' / 100 (' + letter(s.pct) + ')';
    $('done-note').textContent = 'That is the average of your score on every question.';
    $('done-dialog').hidden = false;
    $('done-results').focus();
  }
  function closeDone() { $('done-dialog').hidden = true; }

  function showExplanationOnly() {
    var q = currentQ();
    if (!q) { return; }
    var existing = data.results[q.n];
    if (!existing) { existing = { text: $('answer').value, auto: null, override: null, viewed: true }; }
    data.results[q.n] = existing;
    saveState();
    renderFeedback(q, existing, true);
  }

  function selfGrade(g) {
    var q = currentQ();
    if (!q) { return; }
    var res = data.results[q.n] || { text: $('answer').value, auto: null, override: null };
    var before = effective(res);
    var wasComplete = stats().answered === TOTAL;
    res.override = g === 'auto' ? null : cleanPoints(g);
    data.results[q.n] = res;
    saveState();
    updateStats();
    renderFeedback(q, res, false);
    var after = effective(res);
    celebrate(!!after && after.points === 100 && (!before || before.points !== 100), wasComplete);
  }

  function go(delta) {
    var np = ui.pos + delta;
    if (np < 0) { return; }
    if (np >= ui.order.length) { showSummary(); return; }
    showQuestion(np);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function jumpTo(n) {
    if (ui.order.indexOf(n) === -1) {
      ui.filter = 'all';
      $('filter').value = 'all';
      buildOrder();
    }
    showQuestion(ui.order.indexOf(n));
  }

  /* ---------- summary ---------- */
  function showSummary() {
    $('quiz').hidden = true;
    $('summary').hidden = false;
    var s = stats();
    var all = Math.round(s.sum / TOTAL);

    if (!s.answered) {
      $('sum-big').textContent = 'No answers checked yet.';
      $('sum-detail').textContent = 'Answer a few questions and your score will appear here.';
    } else {
      $('sum-big').textContent = s.answered === TOTAL
        ? 'Final average grade: ' + s.pct + ' / 100 (' + letter(s.pct) + ')'
        : s.pct + ' / 100 (' + letter(s.pct) + ') average on the ' + s.answered + ' question' + (s.answered === 1 ? '' : 's') + ' you have checked';
      $('sum-detail').textContent = 'Each question is scored 0 to 100, and the average is shown. If the ' + (TOTAL - s.answered) + ' unchecked questions counted as zero, your overall score would be ' + all + ' / 100 (' + letter(all) + ').';
    }

    var table = $('sum-sections');
    table.innerHTML = '';
    var head = document.createElement('tr');
    ['Section', 'Checked', 'Average score'].forEach(function (h) {
      var th = document.createElement('th');
      th.textContent = h;
      head.appendChild(th);
    });
    table.appendChild(head);
    ['Excel', 'SQL', 'Excel and SQL'].forEach(function (sec) {
      var qs = QUESTIONS.filter(function (q) { return q.section === sec; });
      var n = 0, sum = 0;
      qs.forEach(function (q) {
        var e = effective(data.results[q.n]);
        if (e) { n++; sum += e.points; }
      });
      var tr = document.createElement('tr');
      [sec, n + ' of ' + qs.length, n ? Math.round(sum / n) + ' / 100' : '–'].forEach(function (c) {
        var td = document.createElement('td');
        td.textContent = c;
        tr.appendChild(td);
      });
      table.appendChild(tr);
    });

    var grid = $('grid');
    grid.innerHTML = '';
    QUESTIONS.forEach(function (q) {
      var e = effective(data.results[q.n]);
      var b = document.createElement('button');
      b.type = 'button';
      var num = document.createElement('span');
      num.textContent = String(q.n);
      var sc = document.createElement('small');
      sc.textContent = e ? String(e.points) : '–';
      b.appendChild(num);
      b.appendChild(sc);
      b.className = e ? e.verdict : 'todo';
      b.setAttribute('aria-label', 'Question ' + q.n + ': ' + (e ? e.points + ' out of 100' : 'not checked'));
      b.addEventListener('click', function () { jumpTo(q.n); });
      grid.appendChild(b);
    });
    window.scrollTo({ top: 0 });
  }

  function practiceMissed() {
    ui.filter = 'missed';
    $('filter').value = 'missed';
    buildOrder();
    showQuestion(0);
  }

  function askClear() {
    $('clear-all').hidden = true;
    $('clear-confirm').hidden = false;
    $('clear-no').focus();
  }
  function cancelClear() {
    $('clear-confirm').hidden = true;
    $('clear-all').hidden = false;
    $('clear-all').focus();
  }
  function resetAll() {
    cancelClear();
    stopConfetti();
    closeDone();
    data = { results: {}, last: null };
    saveState();
    ui.filter = 'all';
    $('filter').value = 'all';
    buildOrder();
    updateStats();
    showQuestion(0);
  }

  /* ---------- wire up ---------- */
  $('check').addEventListener('click', checkAnswer);
  $('skip').addEventListener('click', showExplanationOnly);
  $('prev').addEventListener('click', function () { go(-1); });
  $('next').addEventListener('click', function () { go(1); });
  $('answer').addEventListener('keydown', function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); checkAnswer(); }
  });
  Array.prototype.forEach.call(document.querySelectorAll('.selfgrade button[data-grade]'), function (b) {
    b.addEventListener('click', function () { selfGrade(b.getAttribute('data-grade')); });
  });
  $('own-set').addEventListener('click', function () {
    var raw = $('own-score').value.trim();
    var n = Number(raw);
    if (raw === '' || isNaN(n) || n < 0 || n > 100) {
      $('selfgrade-label').textContent = 'Enter a whole score from 0 to 100, then press Set.';
      $('own-score').focus();
      return;
    }
    $('selfgrade-label').textContent = 'Disagree with the automatic score? Set your own (0–100):';
    selfGrade(String(Math.round(n)));
  });
  $('filter').addEventListener('change', function () {
    ui.filter = $('filter').value;
    buildOrder();
    showQuestion(0);
  });
  $('shuffle').addEventListener('change', function () {
    ui.shuffle = $('shuffle').checked;
    buildOrder();
    showQuestion(0);
  });
  $('jump').addEventListener('change', function () { jumpTo(parseInt($('jump').value, 10)); });
  $('show-summary').addEventListener('click', showSummary);
  $('back-to-quiz').addEventListener('click', function () { showQuestion(ui.pos); });
  $('practice-missed').addEventListener('click', practiceMissed);
  $('clear-all').addEventListener('click', askClear);
  $('clear-no').addEventListener('click', cancelClear);
  $('clear-yes').addEventListener('click', resetAll);
  $('complete-results').addEventListener('click', showSummary);
  $('done-results').addEventListener('click', function () { closeDone(); showSummary(); });
  $('done-close').addEventListener('click', closeDone);
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !$('done-dialog').hidden) { closeDone(); }
  });

  /* ---------- start ---------- */
  fillJump();
  buildOrder();
  updateStats();
  var start = data.last && byN[data.last] ? ui.order.indexOf(data.last) : 0;
  showQuestion(start < 0 ? 0 : start);
})();
