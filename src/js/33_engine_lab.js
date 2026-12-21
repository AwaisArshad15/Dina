function runLab(topic, cfg, done) {
  const sub = subjectById(topic.subject);
  const ran = {};
  const classified = {};
  let sel = null, mistakes = 0, msg = "";

  function ranCount(id) { return Object.keys(ran[id] || {}).length; }

  function render() {
    const mats = cfg.materials.map(function (m) {
      const isDone = !!classified[m.id];
      return '<button class="chip' + (sel === m.id ? " sel" : "") + (isDone ? " ok" : "") + '" data-mat="' + m.id + '"' + (isDone ? " disabled" : "") + ">" +
        itemIcon(m.icon) + esc(m.label) + (isDone ? " (" + esc(classified[m.id]) + ")" : "") + "</button>";
    }).join("");
    let panel = "";
    if (sel) {
      const m = cfg.materials.filter(function (x) { return x.id === sel; })[0];
      const tests = cfg.tests.map(function (t) {
        return '<button class="btn plain sm" data-test="' + t.id + '">' + esc(t.label) + "</button>";
      }).join("");
      const results = cfg.tests.filter(function (t) { return ran[sel] && ran[sel][t.id]; }).map(function (t) {
        return '<p class="res"><b>' + esc(t.label) + ":</b> " + esc(m.results[t.id]) + "</p>";
      }).join("");
      const classes = cfg.bins.map(function (b) {
        return '<button class="btn sm" data-class="' + b.id + '">It is a ' + esc(b.label.toLowerCase()) + "</button>";
      }).join("");
      panel = '<div class="labpanel"><h3>' + esc(m.label) + '</h3><div class="tests">' + tests + "</div>" + results +
        (ranCount(sel) ? '<p class="cap">What is it?</p><div class="classrow">' + classes + "</div>" : "") + "</div>";
    }
    show(
      '<div class="lesson lab" style="--c:' + sub.color + '"><header class="lh"><h2>' + esc(cfg.title) + "</h2></header>" +
      '<p class="cap">' + esc(sel ? cfg.afterPick : cfg.prompt) + '</p><div class="mats">' + mats + "</div>" + panel +
      '<p class="why" id="lfb">' + esc(msg) + "</p></div>"
    );
    Array.prototype.forEach.call(document.querySelectorAll("[data-mat]"), function (b) {
      b.addEventListener("click", function () { sel = b.getAttribute("data-mat"); msg = ""; sfx.tap(); render(); });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-test]"), function (b) {
      b.addEventListener("click", function () {
        ran[sel] = ran[sel] || {};
        ran[sel][b.getAttribute("data-test")] = true;
        msg = ""; sfx.tap(); render();
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-class]"), function (b) {
      b.addEventListener("click", function () { classify(b.getAttribute("data-class")); });
    });
  }

  function classify(binId) {
    const m = cfg.materials.filter(function (x) { return x.id === sel; })[0];
    if (ranCount(sel) < cfg.minTests) {
      msg = "Run at least " + cfg.minTests + " tests first.";
      sfx.nope(); render(); return;
    }
    if (m.bin === binId) {
      classified[m.id] = cfg.bins.filter(function (b) { return b.id === binId; })[0].label;
      sel = null; msg = ""; sfx.good();
      if (cfg.materials.every(function (x) { return classified[x.id]; })) { done({ mistakes: mistakes }); return; }
    } else {
      mistakes++; msg = cfg.hint; sfx.nope();
    }
    render();
  }

  render();
}
