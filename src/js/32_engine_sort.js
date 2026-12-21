function runSort(topic, cfg, done) {
  const sub = subjectById(topic.subject);
  const placed = {};
  let mistakes = 0, picked = null;
  const items = shuffle(cfg.items);

  function render() {
    const left = items.filter(function (it) { return !placed[it.id]; });
    const bins = cfg.bins.map(function (b) {
      const inside = cfg.items.filter(function (it) { return placed[it.id] === b.id; }).map(function (it) {
        return '<span class="chip small">' + itemIcon(it.icon) + esc(it.label) + "</span>";
      }).join("");
      return '<button class="bin" data-bin="' + b.id + '"><span class="bl">' + esc(b.label) + "</span>" + inside + "</button>";
    }).join("");
    const pool = left.map(function (it) {
      return '<button class="chip' + (picked === it.id ? " sel" : "") + '" data-item="' + it.id + '">' +
        itemIcon(it.icon) + esc(it.label) + "</button>";
    }).join("");
    show(
      '<div class="lesson" style="--c:' + sub.color + '"><header class="lh"><h2>' + esc(cfg.title) + "</h2></header>" +
      '<p class="cap">' + esc(picked ? cfg.afterPick : cfg.prompt) + "</p>" +
      '<div class="bins">' + bins + "</div>" +
      '<div class="pool">' + pool + "</div><p class=\"why\" id=\"sfb\"></p></div>"
    );
    Array.prototype.forEach.call(document.querySelectorAll("[data-item]"), function (b) {
      b.addEventListener("click", function () { picked = b.getAttribute("data-item"); sfx.tap(); render(); });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-bin]"), function (b) {
      b.addEventListener("click", function () { place(b.getAttribute("data-bin")); });
    });
  }

  function place(binId) {
    if (!picked) { document.getElementById("sfb").textContent = cfg.afterPick0 || "Pick an item first."; return; }
    const it = cfg.items.filter(function (x) { return x.id === picked; })[0];
    if (it.bin === binId) {
      placed[it.id] = binId; picked = null; sfx.good();
      if (cfg.items.every(function (x) { return placed[x.id]; })) {
        speak("All sorted.");
        done({ mistakes: mistakes });
        return;
      }
      render();
    } else {
      mistakes++; sfx.nope();
      document.getElementById("sfb").textContent = cfg.hint;
    }
  }

  render();
}
