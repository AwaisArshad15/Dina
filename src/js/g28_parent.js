// Parent Zone: gate, backup file, progress list, skip, back and reset per topic.
let pzTab = "science";

function pzGate() {
  const a = 12 + Math.floor(Math.random() * 8), b = 6 + Math.floor(Math.random() * 4);
  show(
    '<div class="soon pz"><div class="tab" style="--c:#1d2b3a;background:#1d2b3a">Parent zone</div>' +
    "<p>For grown-ups. What is " + a + " times " + b + "?</p>" +
    '<input id="pzans" class="pzin" inputmode="numeric" autocomplete="off" aria-label="Answer">' +
    '<p id="pzmsg" class="pzmsg"></p>' +
    '<div class="pzrow"><button class="btn" id="pzgo">Open</button><button class="btn plain" id="pzback">Back</button></div></div>'
  );
  document.getElementById("pzback").addEventListener("click", renderHome);
  function go() {
    if (parseInt(document.getElementById("pzans").value, 10) === a * b) renderParent();
    else document.getElementById("pzmsg").textContent = "Not quite. Try again.";
  }
  document.getElementById("pzgo").addEventListener("click", go);
  document.getElementById("pzans").addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
}

function pzMaxLevel(t) {
  return t.levels.reduce(function (m, l) { return Math.max(m, l.n); }, 0);
}

function pzDropProgressKeys(id) {
  [S.stage, S.resume].forEach(function (o) {
    if (!o) return;
    Object.keys(o).forEach(function (k) { if (k.indexOf(id + "|") === 0) delete o[k]; });
  });
}

function pzTopicRows(subject) {
  return TOPICS.filter(function (t) { return t.subject === subject; }).map(function (t) {
    const ts = S.topics[t.id];
    const max = pzMaxLevel(t);
    const done = ts ? Math.max(ts.lvl - 1, ts.verify ? ts.verify.level : 0) : 0;
    const plays = ts ? ts.plays : 0;
    return '<div class="pzt" data-id="' + esc(t.id) + '"><div class="pzn"><b>' + esc(t.title) + "</b><small>Level " + Math.min(done, max) +
      " of " + max + " done, " + plays + (plays === 1 ? " play" : " plays") + "</small></div>" +
      '<div class="pzb"><button class="btn plain sm" data-act="back" aria-label="Go back a level">Back</button>' +
      '<button class="btn plain sm" data-act="skip" aria-label="Skip a level">Skip</button>' +
      '<button class="btn plain sm" data-act="reset" aria-label="Reset topic">Reset</button></div></div>';
  }).join("");
}

function renderParent(note) {
  const tabs = SUBJECTS.map(function (s) {
    return '<button class="pztab' + (s.id === pzTab ? " on" : "") + '" data-tab="' + s.id + '" style="--c:' + s.color + '">' + esc(s.name) + "</button>";
  }).join("");
  show(
    '<div class="pz pzwrap"><h1>Parent zone</h1>' +
    '<p class="pzmsg" id="pznote">' + esc(note || "") + "</p>" +
    '<section class="pzbox"><h2>Backup</h2><p>Stars: ' + S.stars + ". Save a file to keep progress safe, or load one back. Loading replaces the progress on this device.</p>" +
    '<div class="pzrow"><button class="btn" id="pzsave">Save backup file</button>' +
    '<label class="btn plain" for="pzfile">Load backup file</label><input type="file" id="pzfile" accept=".json,application/json" hidden></div></section>' +
    '<section class="pzbox"><h2>Progress</h2><div class="pztabs">' + tabs + "</div>" +
    '<div id="pzlist">' + pzTopicRows(pzTab) + "</div></section>" +
    '<button class="btn plain" id="pzhome">Back to today</button></div>'
  );
  document.getElementById("pzhome").addEventListener("click", renderHome);
  Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (b) {
    b.addEventListener("click", function () { pzTab = b.getAttribute("data-tab"); renderParent(); });
  });
  document.getElementById("pzsave").addEventListener("click", pzSaveFile);
  document.getElementById("pzfile").addEventListener("change", function (e) { pzLoadFile(e.target.files && e.target.files[0]); });
  Array.prototype.forEach.call(document.querySelectorAll(".pzt [data-act]"), function (b) {
    b.addEventListener("click", function () { pzAct(b.closest(".pzt").getAttribute("data-id"), b.getAttribute("data-act")); });
  });
}

function pzAct(id, act) {
  const t = TOPICS.filter(function (x) { return x.id === id; })[0];
  if (!t) return;
  const max = pzMaxLevel(t);
  if (act === "reset") {
    const row = document.querySelector('.pzt[data-id="' + id + '"]');
    row.querySelector(".pzb").innerHTML = '<span class="pzask">Delete this topic\'s progress?</span><button class="btn sm" data-act="yes">Yes, reset</button><button class="btn plain sm" data-act="no">Keep</button>';
    row.querySelector('[data-act="yes"]').addEventListener("click", function () {
      delete S.topics[id]; pzDropProgressKeys(id); saveState();
      renderParent("Reset: " + t.title + ". Stars are kept.");
    });
    row.querySelector('[data-act="no"]').addEventListener("click", function () { renderParent(); });
    return;
  }
  const ts = topicState(t);
  if (act === "skip") { ts.lvl = Math.min(max + 1, ts.lvl + 1); }
  else if (act === "back") { ts.lvl = Math.max(1, ts.lvl - 1); }
  ts.verify = null;
  pzDropProgressKeys(id);
  saveState();
  renderParent((act === "skip" ? "Skipped a level in " : "Went back a level in ") + t.title + ".");
}

function pzSaveFile() {
  try {
    const d = new Date();
    const stamp = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    const blob = new Blob([JSON.stringify(S)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "dina-explorer-journal-backup-" + stamp + ".json";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    document.getElementById("pznote").textContent = "Backup file saved.";
  } catch (e) {
    document.getElementById("pznote").textContent = "Could not save the file on this device.";
  }
}

function pzValidBackup(o) {
  return !!o && typeof o === "object" && o.v === 1 && typeof o.stars === "number" && o.topics && typeof o.topics === "object" && !Array.isArray(o.topics);
}

function pzLoadFile(f) {
  if (!f) return;
  const r = new FileReader();
  r.onload = function () {
    let o = null;
    try { o = JSON.parse(String(r.result)); } catch (e) { o = null; }
    const note = document.getElementById("pznote");
    if (!pzValidBackup(o)) { note.textContent = "That file is not a backup from this app. Nothing was changed."; return; }
    const box = document.querySelector(".pzbox");
    box.insertAdjacentHTML("beforeend",
      '<div class="pzconfirm"><p>This backup has ' + o.stars + " stars and " + Object.keys(o.topics).length + " topics started. Loading replaces the progress on this device (" + S.stars + " stars, " + Object.keys(S.topics).length + " topics). Save a backup of the current progress first if you want to keep it.</p>" +
      '<div class="pzrow"><button class="btn" id="pzyes">Replace progress</button><button class="btn plain" id="pzno">Cancel</button></div></div>');
    document.getElementById("pzno").addEventListener("click", function () { renderParent(); });
    document.getElementById("pzyes").addEventListener("click", function () {
      o.topics = o.topics || {}; o.days = o.days || {}; o.resume = o.resume || {}; o.stage = o.stage || {};
      o.settings = Object.assign({ voice: true, sound: true }, o.settings || {});
      S = o; saveState();
      renderParent("Backup loaded.");
    });
  };
  r.onerror = function () { document.getElementById("pznote").textContent = "Could not read that file."; };
  r.readAsText(f);
}
