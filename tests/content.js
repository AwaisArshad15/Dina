const { newApp, check, summary } = require("./helpers");
const waterStateT = (t) => (t <= 0 ? "solid" : t < 100 ? "liquid" : "gas");

(async () => {
  const app = await newApp();
  const topics = app.dl.TOPICS;
  check("at least one topic registered", topics.length >= 1);
  const ids = topics.map((t) => t.id);
  check("topic ids are unique", new Set(ids).size === ids.length);
  topics.forEach((t) => {
    const tag = t.id + ": ";
    const srcIds = (t.sources || []).map((s) => s.id);
    check(tag + "has a subject, year and title", ["science", "social", "english"].includes(t.subject) && !!t.year && !!t.title);
    check(tag + "has at least one source", srcIds.length >= 1 && t.sources.every((s) => s.text && (s.url || s.unverified)));
    const unver = t.sources.filter((s) => s.unverified).map((s) => s.id);
    if (t.status === "complete") check(tag + "complete topic has no unverified sources", unver.length === 0, unver.join(","));
    else if (unver.length) console.log("NOTE " + tag + "unverified sources still open: " + unver.join(", "));
    const ns = t.levels.map((l) => l.n);
    check(tag + "levels are numbered 1..n in order", ns.every((n, i) => n === i + 1));
    if (t.status === "complete") check(tag + "complete topic has at least five levels", t.levels.length >= 5);
    const skills = t.levels.map((l) => l.skill);
    check(tag + "each level adds a new skill", new Set(skills).size === skills.length);
    const thinks = t.levels.map((l) => l.think);
    check(tag + "each level changes the kind of thinking", new Set(thinks).size === thinks.length);
    t.levels.forEach((l) => {
      const lt = tag + "level " + l.n + ": ";
      check(lt + "has lesson beats with narration", l.lesson.length >= 3 && l.lesson.every((b) => b.say && (b.svg || b.draw)));
      l.lesson.forEach((b) => {
        (b.spots || []).forEach((sp) => check(lt + "pin '" + sp.label + "' has valid position and text", !!sp.label && !!sp.text && ((sp.fx >= 0 && sp.fx <= 1 && sp.fy >= 0 && sp.fy <= 1) || (sp.x >= 0 && sp.x <= 400 && sp.y >= 0 && sp.y <= 210))));
        if (b.fact) check(lt + "key fact is short enough to read", b.fact.length <= 200, b.fact);
        if (b.predict) {
          const p = b.predict;
          check(lt + "prediction has one valid correct option", p.options.length >= 2 && p.correct >= 0 && p.correct < p.options.length && !!p.why);
        }
      });
      const x = l.do;
      check(lt + "has a game of a known kind", !!x && ["sort", "lab", "explain", "claim", "predict", "build", "heat", "cycle"].includes(x.engine));
      if (x.engine === "sort") {
        const c = x.cfg;
        check(lt + "sort items all map to a bin", c.items.every((it) => c.bins.some((b) => b.id === it.bin)));
        check(lt + "every bin has an item", c.bins.every((b) => c.items.some((it) => it.bin === b.id)));
      }
      if (x.engine === "lab") {
        const c = x.cfg;
        check(lt + "lab materials map to a bin and have a result for every test", c.materials.every((m) => c.bins.some((b) => b.id === m.bin) && c.tests.every((t2) => !!m.results[t2.id])));
        check(lt + "every lab bin has a material", c.bins.every((b) => c.materials.some((m) => m.bin === b.id)));
      }
      if (x.engine === "explain") {
        check(lt + "explain slots each have one answer and 2 wrong choices with tags", x.cfg.cases.every((k) => k.slots.every((sl) => !!sl.a && sl.w.length >= 2 && sl.w.every((w) => !!w.tag))));
      }
      if (x.engine === "claim") {
        check(lt + "claim questions have a story, one answer, tagged wrong answers, a known source", x.cfg.questions.every((q) => !!q.story && !!q.a && q.w.length >= 2 && q.w.every((w) => !!w.tag) && srcIds.includes(q.src)));
      }
      if (x.engine === "predict") {
        check(lt + "predict beats each have a valid prediction and a reveal", x.cfg.beats.every((b) => b.predict && b.reveal && b.predict.correct < b.predict.options.length));
      }
      if (x.engine === "heat") {
        check(lt + "heat goals have a prompt, a goal state, and the right change among the options", x.cfg.goals.every((k) => !!k.prompt && ["solid", "liquid", "gas"].includes(k.goal) && k.options.includes(k.change) && k.options.length >= 3 && waterStateT(k.start) !== k.goal));
      }
      if (x.engine === "cycle") {
        check(lt + "cycle steps have a prompt, a known phase, and tagged wrong answers", x.cfg.steps.every((k) => !!k.prompt && ["evap", "cond", "prec", "coll"].includes(k.phase) && !!k.a && k.w.length >= 2 && !k.w.includes(k.a)));
      }
      if (x.engine === "build") {
        const within = (a, tiles) => { const pool = tiles.slice(); return a.every((tk) => { const i = pool.indexOf(tk); if (i < 0) return false; pool.splice(i, 1); return true; }); };
        check(lt + "build rounds: every answer can be made from the tiles given, and a prompt", x.cfg.rounds.every((rd) => !!rd.prompt && rd.answers.length >= 1 && rd.answers.every((a) => within(a, rd.tiles))));
      }
      {
        const seenQ = (global.__qa = global.__qa || {});
        l.quiz.forEach((q) => { const k = t.id + "|" + q.q; if (seenQ[k] !== undefined && seenQ[k] !== q.a) check(lt + "question text is unique per answer: " + q.q, false); seenQ[k] = q.a; });
      }
      if (l.n > 1) check(lt + "quiz spirals back to earlier levels", l.quiz.some((q) => q.spiral));
      check(lt + "quiz has 4 or more questions", l.quiz.length >= 4);
      l.quiz.forEach((q, i) => {
        const qt = lt + "q" + (i + 1) + ": ";
        const texts = [q.a].concat(q.w.map((w) => w.t));
        check(qt + "one correct answer and 2+ distinct wrong answers", q.w.length >= 2 && new Set(texts).size === texts.length && !!q.a);
        check(qt + "has an explanation and a known source", !!q.why && srcIds.includes(q.src));
        check(qt + "wrong answers carry a misconception tag", q.w.every((w) => !!w.tag));
      });
    });
  });
  const stops = app.dl.STOPS;
  check("journey has stops", stops.length >= 2);
  check("journey stop ids are unique", new Set(stops.map((x) => x.id)).size === stops.length);
  stops.forEach((x) => {
    const tg = "stop " + x.id + ": ";
    check(tg + "has a valid place on the globe", x.lat >= -90 && x.lat <= 90 && x.lon >= -180 && x.lon <= 180 && !!x.place);
    check(tg + "has a time, a label and an arrival line", x.ago > 0 && !!x.calendar && !!x.agoText && !!x.arrive);
    check(tg + "has at least one source with a link", x.sources.length >= 1 && x.sources.every((s) => s.id && s.text && /^https:/.test(s.url)));
  });
  const tl = app.dl.TIMELINE;
  check("timeline has events with unique ids", tl.length >= 3 && new Set(tl.map((e) => e.id)).size === tl.length);
  tl.forEach((e) => {
    const tg = "timeline " + e.id + ": ";
    check(tg + "has a year, label, calendar text and icon", Number.isFinite(e.y) && !!e.label && !!e.calendar && !!e.icon);
    if (e.id !== "today") check(tg + "has a source with a link", e.sources.length >= 1 && e.sources.every((s) => s.id && s.text && /^https:/.test(s.url)));
  });
  stops.forEach((x) => { if (x.topic) check("stop " + x.id + ": its lesson topic exists", app.dl.TOPICS.some((t) => t.id === x.topic)); });
  check("no script errors", app.errors.length === 0, app.errors.join(" | "));
  summary();
})();
