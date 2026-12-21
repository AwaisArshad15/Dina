function runQuiz(qs, opts, done) {
  const sub = subjectById(opts.subject);
  let i = 0, correct = 0;
  const tags = [];
  const wrongIdx = [];

  function render() {
    const q = qs[i];
    const options = shuffle([{ t: q.a, ok: true }].concat(q.w.map(function (w) { return { t: w.t, tag: w.tag || "" }; })));
    show(
      '<div class="lesson" style="--c:' + sub.color + '">' +
      '<header class="lh"><h2>' + esc(opts.title) + "</h2><span class=\"count\">" + (i + 1) + " of " + qs.length + "</span></header>" +
      (q.story ? '<p class="story">' + esc(q.story) + "</p>" : "") + '<h3 class="qq">' + esc(q.q) + "</h3>" +
      '<div class="opts">' + options.map(function (o, k) {
        return '<button class="opt" data-k="' + k + '">' + esc(o.t) + "</button>";
      }).join("") + "</div>" +
      '<div id="qfb"></div><nav class="nav"><button class="btn" id="qn" disabled>' + (i === qs.length - 1 ? "Finish" : "Next") + "</button></nav></div>"
    );
    speak((q.story ? q.story + " " : "") + q.q);
    Array.prototype.forEach.call(document.querySelectorAll(".opt"), function (btn) {
      btn.addEventListener("click", function () {
        const o = options[Number(btn.getAttribute("data-k"))];
        Array.prototype.forEach.call(document.querySelectorAll(".opt"), function (x) {
          x.disabled = true;
          if (options[Number(x.getAttribute("data-k"))].ok) x.classList.add("right");
        });
        if (o.ok) { correct++; sfx.good(); }
        else { tags.push(o.tag); wrongIdx.push(i); btn.classList.add("wrong"); sfx.nope(); }
        document.getElementById("qfb").innerHTML = '<p class="why">' + (o.ok ? "Yes. " : "Not quite. ") + esc(q.why) + "</p>";
        document.getElementById("qn").disabled = false;
      });
    });
    document.getElementById("qn").addEventListener("click", function () {
      sfx.tap();
      if (i < qs.length - 1) { i++; render(); }
      else { stopSpeech(); done({ correct: correct, total: qs.length, tags: tags, wrong: wrongIdx }); }
    });
  }

  render();
}
