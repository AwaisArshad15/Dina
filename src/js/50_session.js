function topicState(t) {
  if (!S.topics[t.id]) S.topics[t.id] = { lvl: 1, verify: null, plays: 0, hist: [] };
  return S.topics[t.id];
}

function subjectDoneToday(id) {
  return !!(S.days[today()] && S.days[today()][id]);
}

function startSubject(id) {
  if (id === "social") { startJourney(); return; }
  const t = nextTopic(id);
  if (!t) { renderSoon(id); return; }
  startTopic(t);
}

function startTopic(t) {
  const ts = topicState(t);
  const day = today();
  if (ts.verify && ts.verify.day !== day) {
    const pool = [];
    t.levels.forEach(function (l) { if (l.n <= ts.verify.level) l.quiz.forEach(function (q) { pool.push(q); }); });
    const picks = shuffle(pool).slice(0, 2);
    runQuiz(picks, { subject: t.subject, title: "Quick recall" }, function (r) {
      const lvlDone = ts.verify.level;
      ts.verify = null;
      if (r.correct === r.total) ts.lvl = lvlDone + 1;
      else ts.lvl = lvlDone;
      saveState();
      playLevel(t, ts);
    });
    return;
  }
  playLevel(t, ts);
}

function playLevel(t, ts) {
  const level = levelOf(t, ts.lvl);
  if (!level) { renderMore(t); return; }
  const skey = t.id + "|" + level.n;
  if (!S.stage) S.stage = {};
  const saved = S.stage[skey] || null;
  function mark(st, lres, sres) { S.stage[skey] = { st: st, lres: lres, sres: sres, q: null }; saveState(); }
  function quizPhase(lres, sres) {
    const prog = saved && saved.st === "quiz" && saved.q ? saved.q : null;
    runQuiz(level.quiz, { subject: t.subject, title: "Quiz round", start: prog, save: function (q) {
      if (S.stage[skey]) { S.stage[skey].q = q; saveState(); }
    } }, function (qres) {
      delete S.stage[skey];
      finishSession(t, ts, level, lres, sres, qres);
    });
  }
  function doPhase(lres) {
    runDo(t, level.do, function (sres) { mark("quiz", lres, sres); quizPhase(lres, sres); });
  }
  if (saved && saved.st === "quiz") { quizPhase(saved.lres, saved.sres); return; }
  if (saved && saved.st === "do") { doPhase(saved.lres); return; }
  runLesson(t, level, function (lres) { mark("do", lres, null); doPhase(lres); });
}

function finishSession(t, ts, level, lres, sres, qres) {
  const day = today();
  const pct = qres.correct / qres.total;
  let stars = 1;
  if (pct >= 0.8) stars++;
  if (pct === 1) stars++;
  const first = !subjectDoneToday(t.subject);
  ts.plays++;
  ts.hist.push({ day: day, lvl: level.n, pct: pct, mistakes: sres.mistakes, tags: qres.tags });
  if (pct >= 0.8) ts.verify = { level: level.n, day: day };
  if (first) {
    S.stars += stars;
    S.days[day] = S.days[day] || {};
    S.days[day][t.subject] = true;
  }
  saveState();
  renderDone(t, level, pct, qres, first ? stars : 0);
}

function renderDone(t, level, pct, qres, earned) {
  const sub = subjectById(t.subject);
  const passed = pct >= 0.8;
  const row = [1, 2, 3].map(function (k) {
    return '<span class="big' + (k <= earned ? "" : " dim") + '">' + starSVG() + "</span>";
  }).join("");
  const msg = passed
    ? "Well done. Come back tomorrow for a quick check, then the next level."
    : "Good effort. You will try this level again next time.";
  show(
    '<div class="soon" style="--c:' + sub.color + '"><div class="tab">' + esc(sub.name) + " done</div>" +
    '<div class="starrow">' + row + "</div>" +
    "<p>" + qres.correct + " of " + qres.total + " right.</p><p>" + esc(msg) + "</p>" +
    (earned ? "" : "<p>You already earned stars in " + esc(sub.name) + " today.</p>") +
    '<div class="guide mid">' + guideSVG() + "</div>" +
    '<button class="btn" id="home">Back to today</button></div>'
  );
  if (earned) sfx.star();
  document.getElementById("home").addEventListener("click", renderHome);
}

function renderMore(t) {
  const sub = subjectById(t.subject);
  show(
    '<div class="soon" style="--c:' + sub.color + '"><div class="tab">' + esc(sub.name) + "</div>" +
    "<p>You have finished every level built so far in " + esc(t.title) + ".</p>" +
    '<button class="btn plain" id="back">Back to today</button></div>'
  );
  document.getElementById("back").addEventListener("click", renderHome);
}

function runDo(t, d, cb) {
  if (d.engine === "sort") return runSort(t, d.cfg, cb);
  if (d.engine === "lab") return runLab(t, d.cfg, cb);
  if (d.engine === "explain") return runExplain(t, d.cfg, cb);
  if (d.engine === "build") return runBuild(t, d.cfg, cb);
  if (d.engine === "heat") return runHeat(t, d.cfg, cb);
  if (d.engine === "cycle") return runCycle(t, d.cfg, cb);
  if (d.engine === "claim") {
    return runQuiz(d.cfg.questions, { subject: t.subject, title: d.cfg.title }, function (r) { cb({ mistakes: r.total - r.correct }); });
  }
  if (d.engine === "predict") {
    return runLesson(t, { lesson: d.cfg.beats }, function (r) { cb({ mistakes: r.pTotal - r.pRight }); }, { title: d.cfg.title, finish: "Quiz round" });
  }
  throw new Error("unknown engine " + d.engine);
}
