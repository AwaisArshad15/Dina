// Build engine: tap word and punctuation tiles in order to make a sentence or word.
// cfg: { title, hint, join (set to "" to build one word from parts), rounds: [{ prompt, tiles: [..], answers: [[tokens], ...], hint? }] }
// A tile is accepted if it continues at least one valid answer. Any answer sequence may finish the round.
function runBuild(topic, cfg, done) {
  const sub = subjectById(topic.subject);
  let r = 0, mistakes = 0, msg = "";
  let picked = [];
  let tiles = [];

  function newRound() {
    const rd = cfg.rounds[r];
    picked = [];
    tiles = shuffle(rd.tiles.map(function (t, i) { return { t: t, i: i, used: false }; }));
    msg = "";
  }

  function fits(rd, seq) {
    return rd.answers.some(function (a) {
      if (seq.length > a.length) return false;
      for (let k = 0; k < seq.length; k++) if (a[k] !== seq[k]) return false;
      return true;
    });
  }
  function complete(rd, seq) {
    return rd.answers.some(function (a) { return a.length === seq.length && a.every(function (x, k) { return x === seq[k]; }); });
  }
  function joinTokens(seq) {
    if (cfg.join === "") return seq.join("");
    return seq.join(" ").replace(/ ([,.!?;:])/g, "$1").replace(/ ' /g, "'");
  }

  function render() {
    const rd = cfg.rounds[r];
    show(
      '<div class="lesson" style="--c:' + sub.color + '"><header class="lh"><h2>' + esc(cfg.title) + '</h2><span class="count">' + (r + 1) + " of " + cfg.rounds.length + "</span></header>" +
      '<p class="story">' + esc(rd.prompt) + "</p>" +
      '<p class="built" style="min-height:2.6em;border-bottom:3px dashed ' + sub.color + ';font-size:1.25em">' + esc(joinTokens(picked)) + "</p>" +
      '<div class="opts" style="display:flex!important;flex-direction:row!important;flex-wrap:wrap;gap:10px">' +
      tiles.map(function (t, k) { return '<button class="opt" style="width:auto!important;flex:none!important;min-width:48px;padding:10px 16px"' + (t.used ? " disabled" : "") + ' data-t="' + k + '">' + esc(t.t) + "</button>"; }).join("") +
      '</div><p class="why" id="bfb">' + esc(msg) + '</p><button class="btn plain" id="bundo">Undo</button></div>'
    );
    speak(rd.prompt);
    Array.prototype.forEach.call(document.querySelectorAll("[data-t]"), function (b) {
      b.addEventListener("click", function () {
        const t = tiles[Number(b.getAttribute("data-t"))];
        if (t.used) return;
        const seq = picked.map(function (p) { return p.t; }).concat([t.t]);
        if (!fits(rd, seq)) { mistakes++; msg = rd.hint || cfg.hint; sfx.nope(); render(); return; }
        t.used = true; picked.push(t); msg = ""; sfx.good();
        if (complete(rd, seq)) {
          if (r < cfg.rounds.length - 1) { r++; newRound(); render(); } else { done({ mistakes: mistakes }); }
          return;
        }
        render();
      });
    });
    document.getElementById("bundo").addEventListener("click", function () {
      const last = picked.pop();
      if (last) last.used = false;
      render();
    });
  }

  newRound();
  render();
}
