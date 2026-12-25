// English authoring kit: compact helpers for 12-level grammar and spelling topics. Prefix e.

const E_TAG = { ps: "punct-swap", cp: "comma-place", ap: "apostrophe-place", ts: "term-swap", wp: "word-pick", wo: "word-order", oc: "overclaim", tp: "type-swap", nc: "no-comma", fc: "false-certainty", sw: "spelling-swap", rs: "rule-swap", ms: "meaning-swap", pl: "plural-swap", vs: "verb-swap", ns: "noun-swap", ps2: "pronoun-swap" };
function eSplit(s) { const i = s.lastIndexOf("|"); if (i < 0) return [s, "word-pick"]; const t = s.slice(i + 1); return [s.slice(0, i), E_TAG[t] || t]; }

// Split a sentence into display parts. [ ] marks highlighted words, punctuation becomes its own part.
function EM(str) {
  const out = []; let hi = false;
  str.split(/\s+/).filter(Boolean).forEach(function (tok) {
    let w = tok, closeAfter = false; const trail = [], lead = [];
    while (w.charAt(0) === "[") { hi = true; w = w.slice(1); }
    while (w.charAt(0) === "\u201C") { lead.push("\u201C"); w = w.slice(1); }
    while (w.length && ",.?!;:\u201D]".indexOf(w.charAt(w.length - 1)) >= 0) {
      const c = w.charAt(w.length - 1); w = w.slice(0, -1);
      if (c === "]") closeAfter = true; else trail.unshift(c);
    }
    lead.forEach(function (c) { out.push({ t: c, k: "comma" }); });
    if (w) out.push(hi ? { t: w, k: "adv" } : { t: w });
    trail.forEach(function (c) { out.push(",;:\u201D".indexOf(c) >= 0 || hi ? { t: c, k: "comma" } : { t: c }); });
    if (closeAfter) hi = false;
  });
  return out;
}
function ETOK(str) { return EM(str).map(function (p) { return p.t; }); }
function ESV(m1, cap, m2) { return sentenceSVG(EM(m1), cap, m2 ? EM(m2) : undefined); }

// beat: say, sentence markup, caption, {m2, p: [q, options, correctIndex, why], fact, words}
function EB(say, m1, cap, o) {
  o = o || {};
  const b = { say: say, svg: ESV(m1, cap, o.m2) };
  if (o.p) b.predict = P(o.p[0], o.p[1], o.p[2], o.p[3]);
  if (o.fact) b.fact = o.fact;
  if (o.words) b.words = o.words;
  return b;
}
function EL(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
// quiz list: [q, answer, wrong1|tag, wrong2|tag, why, src, spiral?]
function EQ(list) { return list.map(function (c) { return Q(c[0], c[1], [eSplit(c[2]), eSplit(c[3])], c[4], c[5], c[6]); }); }
// claim list: [story, question, answer, wrong1|tag, wrong2|tag, why, src]
function ECL(list) {
  return { engine: "claim", cfg: { title: "Check the claim", questions: list.map(function (c) { return CL(c[0], c[1], c[2], [eSplit(c[3]), eSplit(c[4])], c[5], c[6]); }) } };
}
// cases: [[story, [[lead, answer, wrong1|tag, wrong2|tag, hint] x4]] x2]
function EEX(title, hint, cases) {
  return { engine: "explain", cfg: { title: title, hint: hint, cases: cases.map(function (c) {
    return { story: c[0], slots: c[1].map(function (s) { return SL(s[0], s[1], [eSplit(s[2]), eSplit(s[3])], s[4]); }) };
  }) } };
}
function eShuffle(tokens) {
  const idx = tokens.map(function (t, i) { return i; });
  idx.sort(function (a, b) { return ((a * 7 + tokens[a].length * 3) % 11) - ((b * 7 + tokens[b].length * 3) % 11) || a - b; });
  let out = idx.map(function (i) { return tokens[i]; });
  if (out.join("\u0001") === tokens.join("\u0001")) out = tokens.slice().reverse();
  return out;
}
// rounds: [prompt, answerSentence, decoyTokens (string), [alternative sentences]]
function EBD(title, hint, rounds, join) {
  const cfg = { title: title, hint: hint, rounds: rounds.map(function (r) {
    const ans = ETOK(r[1]), dec = r[2] ? r[2].split(/\s+/).filter(Boolean) : [];
    const answers = [ans].concat((r[3] || []).map(ETOK));
    return { prompt: r[0], tiles: eShuffle(ans.concat(dec)), answers: answers };
  }) };
  if (join !== undefined) cfg.join = join;
  return { engine: "build", cfg: cfg };
}
// beats: [say, sentenceMarkup, caption, revealMarkup, revealCaption, [q, options, correct, why]]
function EPR(title, beats) {
  return { engine: "predict", cfg: { title: title, beats: beats.map(function (b) {
    return { say: b[0], svg: ESV(b[1], b[2]), reveal: ESV(b[3], b[4]), predict: P(b[5][0], b[5][1], b[5][2], b[5][3]) };
  }) } };
}
const E_SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };
// items: [label, 0|1]
function ESO(title, hint, la, lb, items) {
  const ids = ["a", "b", "c", "d", "e", "f", "g", "h"];
  return { engine: "sort", cfg: Object.assign({ title: title, hint: hint, bins: [{ id: "x", label: la }, { id: "y", label: lb }],
    items: items.map(function (it, i) { return { id: ids[i], label: it[0], icon: "", bin: it[1] ? "y" : "x" }; }) }, E_SORTCFG) };
}
// sources: [[id, text, url]] with check date added
function ESRC(list, date) { return list.map(function (s) { return { id: s[0], text: s[1] + " (checked " + (date || "25 Dec 2026") + ").", url: s[2] }; }); }
// sort into several bins: bins [label...], items [label, binIndex]
function ESON(title, hint, bins, items) {
  const ids = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l"];
  return { engine: "sort", cfg: Object.assign({ title: title, hint: hint, bins: bins.map(function (b, i) { return { id: "b" + i, label: b }; }),
    items: items.map(function (it, i) { return { id: ids[i], label: it[0], icon: "", bin: "b" + it[1] }; }) }, E_SORTCFG) };
}
