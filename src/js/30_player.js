function runLesson(topic, level, done, opts) {
  opts = opts || {};
  const sub = subjectById(topic.subject);
  const beats = level.lesson.concat(recapBeat(level.lesson));
  const found = {};
  let curGate = null;
  const answered = {};
  const res = { pRight: 0, pTotal: 0 };
  let i = 0, cleanup = null;
  const rkey = topic.id + "|" + level.n;
  if (S.resume && S.resume[rkey] > 0 && S.resume[rkey] < beats.length - 1) i = S.resume[rkey];
  function keepPlace() { if (!S.resume) S.resume = {}; if (i > 0 && i < beats.length - 1) S.resume[rkey] = i; else delete S.resume[rkey]; saveState(); }

  function leaveBeat() {
    if (cleanup) { cleanup(); cleanup = null; }
    stopSpeech();
  }

  function render() {
    leaveBeat();
    keepPlace();
    SOFT_ID = topic && topic.id;
    const b = beats[i];
    const dots = beats.map(function (_, k) {
      return '<span class="dot' + (k === i ? " on" : k < i ? " past" : "") + '"></span>';
    }).join("");
    show(
      '<div class="lesson" style="--c:' + sub.color + '">' +
      '<header class="lh"><button class="btn plain sm" id="lx">Leave</button><h2>' + esc(opts.title || topic.title) + '</h2>' +
      '<button class="btn plain sm" id="lvn">Change voice</button><button class="btn plain sm' + (S.settings.voice ? "" : " muted") + '" id="lv" aria-pressed="' + (S.settings.voice ? "false" : "true") + '">' + (S.settings.voice ? "Mute voice" : "Unmute voice") + '</button>' +
      '<button class="btn plain sm" id="lmo">Motion ' + (S.settings.motion === false ? "off" : "on") + '</button></header>' +
      '<div class="dots" aria-hidden="true">' + dots + '</div>' +
      '<div class="stage" id="stage"></div>' +
      '<p class="cap" id="cap">' + esc(b.say) + '</p><div id="extra"></div>' +
      '<div id="pred"></div>' +
      '<nav class="nav"><button class="btn plain" id="bk"' + (i === 0 ? " disabled" : "") + '>Back</button>' +
      '<button class="btn plain" id="again">Hear it again</button>' +
      '<button class="btn" id="nx">' + (i === beats.length - 1 ? (opts.finish || "Now you try") : "Next") + '</button></nav></div>'
    );
    const stage = document.getElementById("stage");
    stage.__ixAuto = null;
    if (b.reveal && answered[i]) stage.innerHTML = b.reveal;
    else if (b.svg) stage.innerHTML = b.svg;
    else if (b.draw) cleanup = b.draw(stage) || null;
    if (!b.draw || (b.reveal && answered[i])) motionPlay(stage, b, i);

    const nx = document.getElementById("nx");
    const spots = b.spots || [];
    found[i] = found[i] || {};
    function spotsLeft() { return spots.filter(function (_, k) { return !found[i][k]; }).length; }
    curGate = function () { nx.disabled = !!(b.predict && !answered[i]) || spotsLeft() > 0; };
    renderExtras(b, stage, found[i], function () { curGate(); });
    if (spots.length && spotsLeft() > 0) nx.disabled = true;
    if (b.predict && !answered[i]) {
      nx.disabled = true;
      showPrediction(b.predict, nx, b);
    } else if (b.predict) {
      document.getElementById("pred").innerHTML = '<p class="why">' + esc(b.predict.why) + "</p>";
    }
    speak(b.say + (b.predict && !answered[i] ? " " + b.predict.q : ""));

    document.getElementById("lx").addEventListener("click", function () { leaveBeat(); renderHome(); });
    document.getElementById("lvn").addEventListener("click", function () {
      const n = nextVoiceName();
      if (!n) return;
      S.settings.voiceName = n;
      S.settings.voice = true;
      saveState();
      const mb = document.getElementById("lv");
      mb.textContent = "Mute voice"; mb.classList.remove("muted"); mb.setAttribute("aria-pressed", "false");
      speak("Hello, I am your guide. Shall we explore?");
    });
    document.getElementById("lv").addEventListener("click", function () {
      S.settings.voice = !S.settings.voice;
      saveState();
      if (!S.settings.voice) stopSpeech();
      this.textContent = S.settings.voice ? "Mute voice" : "Unmute voice";
      this.classList.toggle("muted", !S.settings.voice);
      this.setAttribute("aria-pressed", S.settings.voice ? "false" : "true");
    });
    document.getElementById("lmo").addEventListener("click", function () {
      S.settings.motion = S.settings.motion === false;
      saveState();
      this.textContent = "Motion " + (S.settings.motion === false ? "off" : "on");
      if (S.settings.motion === false) motionStop(document.getElementById("stage")); else motionReplay(document.getElementById("stage"));
    });
    document.getElementById("bk").addEventListener("click", function () { if (i > 0) { i--; render(); } });
    document.getElementById("again").addEventListener("click", function () {
      speak(b.say + (b.predict && !answered[i] ? " " + b.predict.q : ""));
      motionReplay(document.getElementById("stage"));
    });
    nx.addEventListener("click", function () {
      sfx.tap();
      if (i < beats.length - 1) { i++; render(); }
      else { leaveBeat(); if (S.resume) { delete S.resume[rkey]; saveState(); } done(res); }
    });
  }

  function showPrediction(p, nx, b) {
    const box = document.getElementById("pred");
    box.innerHTML = '<p class="pq">' + esc(p.q) + '</p><div class="opts">' +
      shuffle(p.options.map(function (o, k) { return { o: o, k: k }; })).map(function (x) {
        return '<button class="opt" data-k="' + x.k + '">' + esc(x.o) + "</button>";
      }).join("") + '</div><div id="pfb"></div>';
    Array.prototype.forEach.call(box.querySelectorAll(".opt"), function (btn) {
      btn.addEventListener("click", function () {
        const k = Number(btn.getAttribute("data-k"));
        const ok = k === p.correct;
        res.pTotal++;
        if (ok) res.pRight++;
        answered[i] = true;
        Array.prototype.forEach.call(box.querySelectorAll(".opt"), function (o) {
          o.disabled = true;
          if (Number(o.getAttribute("data-k")) === p.correct) o.classList.add("right");
        });
        if (!ok) btn.classList.add("wrong");
        ok ? sfx.good() : sfx.nope();
        document.getElementById("pfb").innerHTML = '<p class="why">' + (ok ? "Yes. " : "Good try. ") + esc(p.why) + "</p>";
        if (b.reveal) { if (cleanup) { cleanup(); cleanup = null; } document.getElementById("stage").innerHTML = b.reveal; motionPlay(document.getElementById("stage"), b, i); if (b.spots && b.spots.length) renderExtras(b, document.getElementById("stage"), found[i], function () { curGate(); }); }
        if (curGate) curGate(); else nx.disabled = false;
      });
    });
  }

  render();
}

function renderExtras(b, stage, seen, onChange) {
  const ex = document.getElementById("extra");
  let h = "";
  const spots = b.spots || [];
  if (spots.length) {
    stage.style.position = "relative";
    stage.insertAdjacentHTML("beforeend", spots.map(function (sp, k) {
      return '<button class="pin' + (seen[k] ? " seen" : "") + '" data-k="' + k + '" style="left:0;top:0" aria-label="Look closer ' + (k + 1) + '">' + (seen[k] ? "\u2713" : k + 1) + "</button>";
    }).join(""));
    h += '<p class="lookc" id="lookc"></p>';
    const place = function () {
      const svg = stage.querySelector("svg");
      if (!svg || !stage.isConnected) { window.removeEventListener("resize", place); return; }
      const r = svg.getBoundingClientRect(), sr = stage.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      const sc = Math.min(r.width / vb.width, r.height / vb.height);
      const ox = r.left - sr.left + (r.width - vb.width * sc) / 2, oy = r.top - sr.top + (r.height - vb.height * sc) / 2;
      Array.prototype.forEach.call(stage.querySelectorAll(".pin"), function (pin) {
        const sp = spots[Number(pin.getAttribute("data-k"))];
        const px = sp.fx != null ? sp.fx * vb.width : sp.x, py = sp.fy != null ? sp.fy * vb.height : sp.y;
        pin.style.left = ox + px * sc + "px"; pin.style.top = oy + py * sc + "px";
      });
    };
    window.addEventListener("resize", place);
    setTimeout(place, 0);
    motionPins(stage);
  }
  if (b.fact) h += '<div class="fact"><b>Key fact</b><span>' + esc(b.fact) + "</span></div>";
  if (b.words) h += '<div class="words"><b>Key words</b>' + b.words.map(function (w, k) { return '<button class="wd" data-w="' + k + '">' + esc(w[0]) + "</button>"; }).join("") + '<p class="wdef" id="wdef"></p></div>';
  ex.innerHTML = h;
  function count() { const n = spots.filter(function (_, k) { return seen[k]; }).length; return n; }
  const lc = document.getElementById("lookc");
  if (lc) lc.textContent = count() === spots.length ? "You found them all." : "Tap the numbers to look closer: " + count() + " of " + spots.length + " found.";
  Array.prototype.forEach.call(stage.querySelectorAll(".pin"), function (pin) {
    pin.addEventListener("click", function () {
      const k = Number(pin.getAttribute("data-k"));
      seen[k] = true;
      pin.classList.add("seen"); pin.textContent = "\u2713";
      sfx.good();
      lc.innerHTML = "<b>" + esc(spots[k].label) + ".</b> " + esc(spots[k].text) + "<br><small>" + (count() === spots.length ? "You found them all." : count() + " of " + spots.length + " found.") + "</small>";
      onChange();
    });
  });
  Array.prototype.forEach.call(ex.querySelectorAll(".wd"), function (btn) {
    btn.addEventListener("click", function () {
      const w = b.words[Number(btn.getAttribute("data-w"))];
      document.getElementById("wdef").innerHTML = "<b>" + esc(w[0]) + "</b>: " + esc(w[1]);
    });
  });
}

function recapBeat(lesson) {
  const facts = [], words = [];
  lesson.forEach(function (b) {
    if (b.fact) facts.push(b.fact);
    (b.words || []).forEach(function (w) { words.push(w); });
    (b.spots || []).forEach(function (sp) { facts.push(sp.label + ": " + sp.text); });
  });
  if (!facts.length && !words.length) return [];
  return [{
    say: "Here is your journal page. Read it through, then try the challenge.",
    draw: function (el) {
      el.innerHTML = '<div class="journal"><h3>My journal page</h3>' +
        (facts.length ? "<ul>" + facts.slice(0, 7).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" : "") +
        (words.length ? '<p class="jw"><b>Words:</b> ' + words.slice(0, 6).map(function (w) { return esc(w[0]) + " (" + esc(w[1]) + ")"; }).join("; ") + "</p>" : "") + "</div>";
      return null;
    }
  }];
}
