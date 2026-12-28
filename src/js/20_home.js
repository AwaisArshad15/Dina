const GUIDE_LINES = [
  "Three stops on today's expedition. Pick any order.",
  "Ready when you are.",
  "Let's find something new today."
];

function guideLine() {
  return GUIDE_LINES[Math.floor(Date.now() / 86400000) % GUIDE_LINES.length];
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning, Dina" : h < 18 ? "Good afternoon, Dina" : "Good evening, Dina";
}

function levelsDone(t) {
  const ts = S.topics[t.id];
  if (!ts) return 0;
  return Math.max(ts.lvl - 1, ts.verify ? ts.verify.level : 0);
}

function pipsHTML(done) {
  let out = "";
  for (let k = 1; k <= 5; k++) {
    out += '<span class="pip' + (k <= done ? " on" : k === done + 1 ? " now" : "") + '"></span>';
  }
  return out;
}

function stampsHTML() {
  return SUBJECTS.map(function (s) {
    const on = subjectDoneToday(s.id);
    return '<span class="slot' + (on ? " on" : "") + '" style="--c:' + s.color + '" title="' + esc(s.name) + '">' +
      (on ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : "") +
      "</span>";
  }).join("");
}

function renderHome() {
  const tints = { science: "#dfe8fb", social: "#d4ede4", english: "#ecd9f2" };
  const doneCount = SUBJECTS.filter(function (s) { return subjectDoneToday(s.id); }).length;
  const cards = SUBJECTS.map(function (s) {
    const t = nextTopic(s.id);
    const done = subjectDoneToday(s.id);
    const lv = t ? levelsDone(t) : 0;
    const stop = null;
    const thumb = s.id === "social" ? "" : (t ? topicThumb(t.id) : "");
    return '<section class="card' + (done ? " done" : "") + '" style="--c:' + s.color + ';--tint:' + tints[s.id] + '" data-subject="' + s.id + '">' +
      '<span class="tape"></span>' +
      '<div class="scene">' + (thumb || sceneSVG(s.id)) + (done ? '<div class="stamp">Done</div>' : "") + "</div>" +
      '<div class="tab">' + esc(s.name) + "</div>" +
      '<div class="cbody">' +
      '<p class="today">' + (s.id === "social" ? "<b>Time machine</b><br><small>Pick any place in history</small>" : t ? "Today: <b>" + esc(t.title) + "</b>" : s.id === "social" && stop ? "Today: <b>" + esc(stop.title) + "</b><br><small>" + esc(stop.agoText) + "</small>" : "Missions are on the way") + "</p>" +
      '<div class="pips" role="img" aria-label="' + (t ? "Level " + Math.min(5, lv + 1) + " of 5" : "No levels yet") + '">' + (t ? pipsHTML(lv) : "") + "</div>" +
      '<div class="row"><span class="time">' + esc(s.minutes) + "</span>" +
      '<button class="btn' + (done ? " plain" : "") + '" data-start="' + s.id + '"' + (done ? " disabled" : "") + ">" +
      (done ? "Done today" : "Start") + "</button></div></div></section>";
  }).join("");
  show(
    '<header class="top">' +
    '<div class="hi"><div class="gd">' + guideSVG() + "</div>" +
    '<div class="bubble"><h1>' + esc(greeting()) + "</h1><p>" + esc(guideLine()) + "</p></div></div>" +
    '<div class="side"><div class="stamps" role="img" aria-label="' + doneCount + ' of 3 stamps today">' + stampsHTML() + "</div>" +
    '<div class="stars" id="stars">' + starSVG() + "<span>" + S.stars + "</span></div></div></header>" +
    '<main class="missions">' + cards + "</main>" +
    '<footer class="pzlink"><button class="pzopen" id="pzopen">Parent zone</button></footer>'
  );
  document.getElementById("pzopen").addEventListener("click", pzGate);
  Array.prototype.forEach.call(document.querySelectorAll("[data-start]"), function (b) {
    b.addEventListener("click", function () { sfx.tap(); startSubject(b.getAttribute("data-start")); });
  });
}

function renderSoon(id) {
  const s = subjectById(id);
  show(
    '<div class="soon" style="--c:' + s.color + '"><div class="tab">' + esc(s.name) + '</div>' +
    '<p>This mission is not built yet.</p>' +
    '<button class="btn plain" id="back">Back to today</button></div>'
  );
  document.getElementById("back").addEventListener("click", renderHome);
}
