function runLesson(topic, level, done, opts) {
  opts = opts || {};
  const sub = subjectById(topic.subject);
  const beats = level.lesson;
  const answered = {};
  const res = { pRight: 0, pTotal: 0 };
  let i = 0, cleanup = null;

  function leaveBeat() {
    if (cleanup) { cleanup(); cleanup = null; }
    stopSpeech();
  }

  function render() {
    leaveBeat();
    const b = beats[i];
    const dots = beats.map(function (_, k) {
      return '<span class="dot' + (k === i ? " on" : k < i ? " past" : "") + '"></span>';
    }).join("");
    show(
      '<div class="lesson" style="--c:' + sub.color + '">' +
      '<header class="lh"><button class="btn plain sm" id="lx">Leave</button><h2>' + esc(opts.title || topic.title) + '</h2>' +
      '<button class="btn plain sm" id="lvn">Change voice</button><button class="btn plain sm" id="lv">Voice ' + (S.settings.voice ? "on" : "off") + '</button></header>' +
      '<div class="dots" aria-hidden="true">' + dots + '</div>' +
      '<div class="stage" id="stage"></div>' +
      '<p class="cap" id="cap">' + esc(b.say) + '</p>' +
      '<div id="pred"></div>' +
      '<nav class="nav"><button class="btn plain" id="bk"' + (i === 0 ? " disabled" : "") + '>Back</button>' +
      '<button class="btn plain" id="again">Hear it again</button>' +
      '<button class="btn" id="nx">' + (i === beats.length - 1 ? (opts.finish || "Now you try") : "Next") + '</button></nav></div>'
    );
    const stage = document.getElementById("stage");
    if (b.reveal && answered[i]) stage.innerHTML = b.reveal;
    else if (b.svg) stage.innerHTML = b.svg;
    else if (b.draw) cleanup = b.draw(stage) || null;

    const nx = document.getElementById("nx");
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
      document.getElementById("lv").textContent = "Voice on";
      speak("Hello, I am your guide. Shall we explore?");
    });
    document.getElementById("lv").addEventListener("click", function () {
      S.settings.voice = !S.settings.voice;
      saveState();
      if (!S.settings.voice) stopSpeech();
      this.textContent = "Voice " + (S.settings.voice ? "on" : "off");
    });
    document.getElementById("bk").addEventListener("click", function () { if (i > 0) { i--; render(); } });
    document.getElementById("again").addEventListener("click", function () {
      speak(b.say + (b.predict && !answered[i] ? " " + b.predict.q : ""));
    });
    nx.addEventListener("click", function () {
      sfx.tap();
      if (i < beats.length - 1) { i++; render(); }
      else { leaveBeat(); done(res); }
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
        if (b.reveal) { if (cleanup) { cleanup(); cleanup = null; } document.getElementById("stage").innerHTML = b.reveal; }
        nx.disabled = false;
      });
    });
  }

  render();
}
