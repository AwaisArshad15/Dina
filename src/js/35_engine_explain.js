function runExplain(topic, cfg, done) {
  const sub = subjectById(topic.subject);
  let c = 0, mistakes = 0, msg = "";
  const filled = {};
  const order = {};

  function key(i) { return c + ":" + i; }

  function render() {
    const cs = cfg.cases[c];
    const next = cs.slots.findIndex(function (_, i) { return !filled[key(i)]; });
    const slots = cs.slots.map(function (s, i) {
      if (filled[key(i)]) {
        return '<div class="eslot"><p class="lead">' + esc(s.lead) + '</p><p class="filled">' + esc(s.a) + "</p></div>";
      }
      if (i !== next) return "";
      if (!order[key(i)]) order[key(i)] = shuffle([{ t: s.a, ok: true }].concat(s.w.map(function (w) { return { t: w.t, tag: w.tag }; })));
      return '<div class="eslot"><p class="lead">' + esc(s.lead) + '</p><div class="opts">' +
        order[key(i)].map(function (o, k) { return '<button class="opt" data-o="' + k + '">' + esc(o.t) + "</button>"; }).join("") + "</div></div>";
    }).join("");
    show(
      '<div class="lesson" style="--c:' + sub.color + '"><header class="lh"><h2>' + esc(cfg.title) + '</h2><span class="count">' + (c + 1) + " of " + cfg.cases.length + "</span></header>" +
      '<p class="story">' + esc(cs.story) + "</p>" + slots + '<p class="why" id="efb">' + esc(msg) + "</p></div>"
    );
    speak(cs.story);
    Array.prototype.forEach.call(document.querySelectorAll("[data-o]"), function (b) {
      b.addEventListener("click", function () {
        const o = order[key(next)][Number(b.getAttribute("data-o"))];
        if (o.ok) {
          filled[key(next)] = true; msg = ""; sfx.good();
          if (cs.slots.every(function (_, i) { return filled[key(i)]; })) {
            if (c < cfg.cases.length - 1) { c++; render(); } else { done({ mistakes: mistakes }); }
            return;
          }
        } else { mistakes++; msg = cs.slots[next].hint || cfg.hint; sfx.nope(); }
        render();
      });
    });
  }

  render();
}
