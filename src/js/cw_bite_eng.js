// Bitesize-inspired teaching tools, added to lessons as extra beats: a "Do you know / can you guess"
// prompt with a reveal, a captioned picture gallery, a short timeline activity and "Be a historian"
// skill questions. Content is data (BT_SPECS, pushed by cx_bite_*.js files); this file builds the beats
// and splices them into the topics once all topics exist (cz_bite_apply.js). Original code, original wording.
const BT_SPECS = [];

function btSay(a) { speak(a); }

function btGuessBeat(g) {
  const lead = g.kind === "know" ? "Do you know?" : "Can you guess?";
  return {
    say: lead + " " + g.q,
    draw: function (el) {
      el.innerHTML = '<div class="bt bt-guess"><p class="bt-k">' + lead + '</p><p class="bt-q">' + esc(g.q) + '</p>' +
        '<button class="btn" id="bt-show">Show me</button><p class="bt-a" id="bt-ans" hidden><b>Answer:</b> ' + esc(g.a) + "</p></div>";
      document.getElementById("bt-show").addEventListener("click", function () {
        this.hidden = true;
        document.getElementById("bt-ans").hidden = false;
        sfx.good();
        btSay("The answer is. " + g.a);
      });
      return null;
    }
  };
}

function btGalleryBeat(slides) {
  return {
    say: "Look through the picture gallery. Read each caption.",
    draw: function (el) {
      let k = 0;
      function show() {
        el.innerHTML = '<div class="bt bt-gal"><div class="bt-pic">' + slides[k].svg + '</div>' +
          '<p class="bt-cap">' + esc(slides[k].cap) + '</p>' +
          '<div class="bt-nav"><button class="btn plain sm" id="bt-pv"' + (k === 0 ? " disabled" : "") + '>Back</button>' +
          "<span>Picture " + (k + 1) + " of " + slides.length + '</span>' +
          '<button class="btn plain sm" id="bt-nxt"' + (k === slides.length - 1 ? " disabled" : "") + ">Next picture</button></div></div>";
        document.getElementById("bt-pv").addEventListener("click", function () { if (k > 0) { k--; sfx.tap(); show(); btSay(slides[k].cap); } });
        document.getElementById("bt-nxt").addEventListener("click", function () { if (k < slides.length - 1) { k++; sfx.tap(); show(); btSay(slides[k].cap); } });
      }
      show();
      return null;
    }
  };
}

function btActivityBeat(a) {
  const st = { next: 0, done: false };
  return {
    say: a.title + " " + a.intro,
    draw: function (el) {
      const nx = document.getElementById("nx");
      const n = a.items.length;
      const order = shuffle(a.items.map(function (_, k) { return k; }));
      if (order.every(function (v, k) { return v === k; })) order.reverse();
      function paint(msg) {
        let line = "";
        for (let k = 0; k < st.next; k++) line += "<li><b>" + esc(a.items[k].y) + "</b> " + esc(a.items[k].t) + "</li>";
        const pool = order.filter(function (k) { return k >= st.next; }).map(function (k) {
          return '<button class="btn plain bt-card" data-ord="' + k + '">' + esc(a.items[k].t) + "</button>";
        }).join("");
        el.innerHTML = '<div class="bt bt-act"><p class="bt-k">' + esc(a.title) + "</p>" +
          '<ol class="bt-line">' + line + "</ol>" + (st.done ? "" : '<div class="bt-pool">' + pool + "</div>") +
          '<p class="bt-msg" id="bt-msg">' + esc(msg || (st.done ? a.why : "Tap the card that happened first.")) + "</p></div>";
        Array.prototype.forEach.call(el.querySelectorAll(".bt-card"), function (c) {
          c.addEventListener("click", function () {
            const k = Number(c.getAttribute("data-ord"));
            if (k === st.next) {
              st.next++;
              sfx.good();
              if (st.next === n) { st.done = true; if (nx) nx.disabled = false; paint(); btSay(a.why); return; }
              paint("Yes. Now tap the card that came next.");
            } else {
              sfx.nope();
              document.getElementById("bt-msg").textContent = "Not yet. Which of these happened earlier?";
            }
          });
        });
      }
      if (nx && !st.done) nx.disabled = true;
      paint();
      return null;
    }
  };
}

function btHistBeat(h) {
  const st = { done: false };
  return {
    say: "Be a historian. " + h.skill + ". " + h.q,
    draw: function (el) {
      const nx = document.getElementById("nx");
      const opts = shuffle(h.options.map(function (o, k) { return { o: o, k: k }; }));
      el.innerHTML = '<div class="bt bt-hist"><p class="bt-k">Be a historian: ' + esc(h.skill) + '</p><p class="bt-q">' + esc(h.q) + "</p>" +
        '<div class="bt-opts">' + opts.map(function (x) {
          return '<button class="bt-opt" data-k="' + x.k + '"' + (x.k === h.correct ? " data-ok=\"1\"" : "") + ">" + esc(x.o) + "</button>";
        }).join("") + '</div><p class="bt-why" id="bt-why"></p></div>';
      function settle(k) {
        st.done = true;
        Array.prototype.forEach.call(el.querySelectorAll(".bt-opt"), function (o) {
          o.disabled = true;
          if (Number(o.getAttribute("data-k")) === h.correct) o.classList.add("right");
          else if (Number(o.getAttribute("data-k")) === k) o.classList.add("wrong");
        });
        document.getElementById("bt-why").textContent = (k === h.correct ? "Yes. " : "Good try. ") + h.why;
        if (nx) nx.disabled = false;
      }
      if (st.done) { settle(h.correct); } else if (nx) nx.disabled = true;
      Array.prototype.forEach.call(el.querySelectorAll(".bt-opt"), function (o) {
        o.addEventListener("click", function () {
          const k = Number(o.getAttribute("data-k"));
          k === h.correct ? sfx.good() : sfx.nope();
          settle(k);
          btSay(document.getElementById("bt-why").textContent);
        });
      });
      return null;
    }
  };
}

function btApplyAll() {
  const origs = {};
  BT_SPECS.forEach(function (sp) {
    const t = TOPICS.filter(function (x) { return x.id === sp.topic; })[0];
    if (t) origs[sp.topic] = t.levels.map(function (l) { return l.lesson.slice(); });
  });
  BT_SPECS.forEach(function (sp) {
    const topic = TOPICS.filter(function (t) { return t.id === sp.topic; })[0];
    if (!topic) throw new Error("bite spec: unknown topic " + sp.topic);
    if (sp.source && !topic.sources.some(function (s) { return s.id === sp.source.id; })) topic.sources.push(sp.source);
    Object.keys(sp.levels).forEach(function (key) {
      const lvl = levelOf(topic, Number(key));
      if (!lvl) throw new Error("bite spec: no level " + key + " in " + sp.topic);
      const d = sp.levels[key], orig = lvl.lesson.slice(), last = orig.length - 1, ins = [];
      if (d.guess) ins.push({ pos: d.guess.at == null ? 1 : d.guess.at, beat: btGuessBeat(d.guess) });
      if (d.gallery) {
        const slides = d.gallery.refs.map(function (r, k) {
          const src = ((origs[sp.topic][r[0] - 1] || [])[r[1]] || {}).svg;
          if (!src) throw new Error("bite gallery: no picture at " + sp.topic + " " + r.join("/"));
          return { svg: src, cap: d.gallery.caps[k] };
        });
        ins.push({ pos: last, beat: btGalleryBeat(slides) });
      }
      if (d.act) ins.push({ pos: last, beat: btActivityBeat(d.act) });
      if (d.hist) ins.push({ pos: d.hist.at == null ? last : d.hist.at, beat: btHistBeat(d.hist) });
      ins.forEach(function (x, i) { x.i = i; });
      ins.sort(function (a, b) { return (b.pos - a.pos) || (b.i - a.i); });
      ins.forEach(function (x) { lvl.lesson.splice(x.pos, 0, x.beat); });
    });
  });
}
