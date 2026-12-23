// Citizenship stops (X4 to X7): shared compact helpers and pictures. Prefix ct.

const CT_TAG = { wg: "word-guess", ns: "number-swap", fc: "false-certainty", oc: "overclaim", ps: "person-swap", cs: "calc-slip", ms: "material-guess", pl: "place-swap", td: "time-direction" };
function ctSplit(s) { const p = s.split("|"); return [p[0], CT_TAG[p[1]] || "word-guess"]; }
function ctSrc(id, text, url) { return { id: id, text: text + " (checked 23 Dec 2026).", url: url }; }
const CT_SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

// beat: say, svg, fact, [[word, def]], optional [question, right, wrong, why]
function ctB(say, svg, fact, words, pred) {
  const b = { say: say, svg: svg, fact: fact, words: words };
  if (pred) b.predict = P(pred[0], [pred[1], pred[2]], 0, pred[3]);
  return b;
}
function ctSort(title, hint, la, lb, items) {
  const ids = ["a", "b", "c", "d", "e", "f"];
  return { engine: "sort", cfg: Object.assign({ title: title, hint: hint, bins: [{ id: "x", label: la }, { id: "y", label: lb }],
    items: items.map(function (it, i) { return { id: ids[i], label: it[0], icon: it[1], bin: it[2] ? "y" : "x" }; }) }, CT_SORTCFG) };
}
// cases: [[story, [[lead, answer, wrong1, wrong2, hint] x4]] x2]
function ctExp(title, hint, cases) {
  return { engine: "explain", cfg: { title: title, hint: hint, cases: cases.map(function (c) {
    return { story: c[0], slots: c[1].map(function (s) { return SL(s[0], s[1], [ctSplit(s[2]), ctSplit(s[3])], s[4]); }) };
  }) } };
}
// list: [[story, question, answer, wrong1, wrong2, why, src] x3]
function ctClm(list) {
  return { engine: "claim", cfg: { title: "Check the claim", questions: list.map(function (c) {
    return CL(c[0], c[1], c[2], [ctSplit(c[3]), ctSplit(c[4])], c[5], c[6]);
  }) } };
}
// beats: [[say, svg, reveal, question, right, wrong1, wrong2, why] x3]
function ctPrd(title, beats) {
  return { engine: "predict", cfg: { title: title, beats: beats.map(function (b) {
    return { say: b[0], svg: b[1], reveal: b[2], predict: P(b[3], [b[4], b[5], b[6]], 0, b[7]) };
  }) } };
}
// quiz entry: [question, answer, wrong1, wrong2, why, src]
function ctLv(n, think, skill, lesson, doo, quiz) {
  return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz.map(function (q, i) {
    return Q(q[0], q[1], [ctSplit(q[2]), ctSplit(q[3])], q[4], q[5], i === quiz.length - 1 ? true : undefined);
  }) };
}
function ctTopic(id, group, title, strand, sources, levels) {
  defTopic({ id: id, subject: "social", geo: true, group: group, year: 5, strand: strand, title: title, status: "complete", sources: sources, levels: levels });
}

function ctArt(cap, kind) {
  const s = tpBg(cap, "#e8eef3", "#eef1e6");
  const T = function (x, y, t, sz) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="middle" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  const ST = 'stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
  let g = "";
  if (kind === "hall") {
    g += '<g data-seq="0/3" data-rise="6" data-ms="520"><rect x="140" y="100" width="120" height="60" fill="#e6dcc3" ' + ST + '/><path d="M130,100 L200,66 L270,100 Z" fill="#c9bb98" ' + ST + '/>';
    [156, 184, 212, 240].forEach(function (x) { g += '<rect x="' + (x - 5) + '" y="104" width="10" height="56" fill="#fbfbf4" ' + ST + "/>"; });
    g += '<rect x="190" y="132" width="20" height="28" fill="#6b4a2a" ' + ST + "/></g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="520"><path d="M200,66 L200,48 L222,54 L200,60" fill="#2f5fd0" ' + ST + "/></g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="520">' + T(70, 120, "Schools", 10) + T(70, 134, "Libraries", 10) + T(330, 120, "Parks", 10) + T(330, 134, "Rubbish", 10) + T(200, 176, "A council building", 10) + "</g>";
  } else if (kind === "law") {
    g += '<g data-seq="0/3" data-rise="6" data-ms="520"><path d="M120,150 L120,92 Q160,82 200,96 Q240,82 280,92 L280,150 Q240,140 200,152 Q160,140 120,150 Z" fill="#fbfbf4" ' + ST + '/><path d="M200,96 L200,152" ' + ST + ' fill="none"/>';
    g += '<path d="M134,110 Q164,104 190,112 M134,122 Q164,116 190,124 M210,112 Q236,104 266,110 M210,124 Q236,116 266,122" fill="none" stroke="#8a93a0" stroke-width="1.2"/></g>';
    g += '<g data-seq="1/3" data-rise="6" data-ms="520"><path d="M200,60 L200,84 M170,70 L230,70" ' + ST + ' fill="none"/><path d="M170,70 L158,88 L182,88 Z M230,70 L218,88 L242,88 Z" fill="#f0b429" ' + ST + "/></g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="520">' + T(200, 176, "Laws apply to everyone", 10) + "</g>";
  } else if (kind === "coins") {
    g += '<g data-seq="0/3" data-rise="6" data-ms="520">';
    [[110, 3], [190, 5], [270, 2]].forEach(function (c) { for (let i = 0; i < c[1]; i++) g += '<ellipse cx="' + c[0] + '" cy="' + (150 - i * 10) + '" rx="26" ry="8" fill="#f0b429" ' + ST + "/>"; });
    g += "</g>" + '<g data-seq="1/3" data-rise="6" data-ms="520">' + T(110, 176, "Earn", 11) + T(190, 176, "Save", 11) + T(270, 176, "Spend", 11) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="520"><path d="M138,90 L162,90 M218,90 L242,90" ' + ST + ' fill="none"/><path d="M162,90 l-6,-5 M162,90 l-6,5 M218,90 l6,-5 M218,90 l6,5" ' + ST + ' fill="none"/></g>';
  } else if (kind === "stall") {
    g += '<g data-seq="0/3" data-rise="6" data-ms="520"><rect x="110" y="104" width="180" height="50" fill="#d9c58a" ' + ST + '/><path d="M100,104 L110,70 L290,70 L300,104 Z" fill="#c8432f" ' + ST + '/>';
    for (let i = 0; i < 6; i++) g += '<path d="M' + (110 + i * 30) + ",70 L" + (110 + i * 30 - 3) + ',104" stroke="#fbfbf4" stroke-width="6" fill="none"/>';
    g += "</g>" + '<g data-seq="1/3" data-rise="6" data-ms="520"><circle cx="150" cy="120" r="9" fill="#c8761f" ' + ST + '/><circle cx="178" cy="124" r="9" fill="#17856b" ' + ST + '/><circle cx="206" cy="120" r="9" fill="#c8432f" ' + ST + '/><circle cx="234" cy="124" r="9" fill="#f0b429" ' + ST + '/><circle cx="262" cy="120" r="9" fill="#8a4a9e" ' + ST + "/></g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="520">' + T(200, 176, "A shop sells goods to a consumer", 10) + "</g>";
  } else if (kind === "scales") {
    g += '<g data-seq="0/3" data-rise="6" data-ms="520"><path d="M200,60 L200,150 M168,150 L232,150 M140,76 L260,76" ' + ST + ' fill="none"/><path d="M140,76 L126,108 L154,108 Z M260,76 L246,108 L274,108 Z" fill="#fbfbf4" ' + ST + "/></g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="520"><circle cx="140" cy="100" r="8" fill="#17856b" ' + ST + '/><circle cx="260" cy="100" r="8" fill="#17856b" ' + ST + "/></g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="520">' + T(140, 126, "Farmer", 10) + T(260, 126, "Buyer", 10) + T(200, 174, "A fair deal weighs up both sides", 10) + "</g>";
  } else if (kind === "vote") {
    g += '<g data-seq="0/3" data-rise="6" data-ms="520"><rect x="150" y="96" width="100" height="62" rx="4" fill="#2f5fd0" ' + ST + '/><rect x="188" y="88" width="24" height="6" fill="#1d2b3a"/></g>';
    g += '<g data-seq="1/3" data-rise="6" data-ms="520"><rect x="182" y="58" width="36" height="46" fill="#fbfbf4" ' + ST + '/><path d="M190,70 L210,70 M190,80 L210,80 M190,90 L202,90" stroke="#8a93a0" stroke-width="1.4" fill="none"/></g>';
    g += '<g data-seq="2/3" data-rise="6" data-ms="520">' + T(200, 178, "Voters choose people to speak for them", 10) + "</g>";
  }
  return s + g + kCap(cap);
}
