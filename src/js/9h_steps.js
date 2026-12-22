// Step-by-step animation player and the wet-sand sledge toy. Used by lessons that show how something was made or done.
// drawSteps(el, { steps: [{ cap, svg }] }): one picture per stage. Next step, Back a step, Play all. Each picture arrives with the motion layer.
// drawSledge(el): slide the water on the sand and watch how many pullers the sledge needs.

function drawSteps(el, cfg) {
  const steps = cfg.steps;
  let k = 0, timer = 0, playing = false;
  el.innerHTML = '<div id="stp-pic"></div><div class="stp-bar"><p class="stp-cap" id="stp-cap" aria-live="polite"></p>' +
    '<button class="btn plain sm" id="stp-bk">Back a step</button><button class="btn plain sm" id="stp-pl">Play all</button><button class="btn sm" id="stp-nx">Next step</button></div>';
  const pic = el.querySelector("#stp-pic"), cap = el.querySelector("#stp-cap"), bk = el.querySelector("#stp-bk"), pl = el.querySelector("#stp-pl"), nx = el.querySelector("#stp-nx");
  function show(i, say) {
    k = Math.max(0, Math.min(steps.length - 1, i));
    pic.innerHTML = steps[k].svg;
    cap.textContent = "Step " + (k + 1) + " of " + steps.length + ". " + steps[k].cap;
    bk.disabled = k === 0;
    nx.disabled = k === steps.length - 1;
    motionPlay(pic, { say: steps[k].cap }, k);
    if (say) speak(steps[k].cap);
  }
  function halt() { playing = false; clearTimeout(timer); pl.textContent = k === steps.length - 1 ? "Play again" : "Play all"; }
  function tick() {
    if (!playing) return;
    if (k >= steps.length - 1) { halt(); return; }
    show(k + 1, true);
    timer = setTimeout(tick, Math.max(4200, steps[k].cap.length * 80 + 2600));
  }
  bk.addEventListener("click", function () { halt(); show(k - 1, true); });
  nx.addEventListener("click", function () { halt(); show(k + 1, true); });
  pl.addEventListener("click", function () {
    if (playing) { halt(); return; }
    if (k >= steps.length - 1) show(0, true);
    playing = true;
    pl.textContent = "Pause";
    timer = setTimeout(tick, Math.max(4200, steps[k].cap.length * 80 + 2600));
  });
  show(0, false);
  return function () { playing = false; clearTimeout(timer); };
}

// The sledge toy. wet runs from 0 (dry) to 100 (soaked). Effort is lowest at the middle, a simple model of the Amsterdam experiment.
function sledgeEffort(wet) { return 1 - 0.5 * Math.max(0, 1 - Math.abs(wet - 50) / 50); }

function sledgeSVG(wet) {
  const e = sledgeEffort(wet), pullers = Math.max(4, Math.ceil(8 * e - 0.001)), ink = "#1d2b3a";
  const sand = wet < 15 ? "#ecd49a" : wet < 35 ? "#dcbd80" : wet < 65 ? "#b9965a" : "#8c7048";
  let o = kScene("A sledge with a heavy block on sand. Teams of people pull it.", "#f8e6b8", "#fdf3d8") + kSun(340, 40, 14);
  o += kHills(128, 3, 2, "#e9cf94");
  o += '<rect x="0" y="146" width="400" height="64" fill="' + sand + '"/>';
  o += '<ellipse cx="150" cy="162" rx="' + (6 + wet * 0.5) + '" ry="3" fill="#5a4326" opacity="' + (wet / 160) + '"/>';
  // sledge and block on the right, pullers on the left. They face left and pull.
  o += '<path d="M232 152H336" stroke="' + ink + '" stroke-width="5" stroke-linecap="round"/><path d="M226 150Q226 154 232 154" stroke="' + ink + '" stroke-width="4" fill="none"/>';
  o += '<rect x="246" y="104" width="76" height="46" fill="#e8d3a0" stroke="' + ink + '" stroke-width="2.5"/><path d="M246 126H322M284 104V150" stroke="' + ink + '" stroke-width="1.2" opacity=".35"/>';
  for (let i = 0; i < pullers; i++) {
    const x = 200 - i * (176 / Math.max(7, pullers - 1));
    o += kFigure(x, 152 + (i % 2) * 6, 0.5, { dir: -1, pose: "hold", robe: "#f2ead6", trim: i % 2 ? "#c8432f" : "#2f5fd0" });
  }
  o += '<path d="M232 148Q130 146 24 134" stroke="#8a6a3a" stroke-width="2.2" fill="none"/>';
  o += '<text class="svgt" x="16" y="196" style="font-size:16px">' + pullers + " pullers</text>";
  return o + kCap("Slide to wet the sand") ;
}

function drawSledge(el) {
  let wet = 0;
  function msg(w) {
    if (w < 15) return "Dry sand. The sledge digs in. It takes the most pullers.";
    if (w < 35) return "Getting damper. The sledge starts to slide more easily.";
    if (w < 66) return "Damp and firm. The sledge slides best. About half as many pullers are needed.";
    return "Too wet. The sand does not work as well again.";
  }
  el.innerHTML = '<div id="sl-pic"></div><div class="sl-c"><label for="sl-r"><strong>Water on the sand</strong></label>' +
    '<input id="sl-r" type="range" min="0" max="100" value="0" step="1" aria-describedby="sl-m"><p class="sl-m" id="sl-m" aria-live="polite"></p>' +
    '<p class="sl-n">A simple model of an experiment at the University of Amsterdam. The pictures show the idea, not exact numbers.</p></div>';
  const pic = el.querySelector("#sl-pic"), r = el.querySelector("#sl-r"), m = el.querySelector("#sl-m");
  function paint() { pic.innerHTML = sledgeSVG(wet); m.textContent = msg(wet); }
  r.addEventListener("input", function () { wet = Number(r.value); paint(); });
  paint();
  return function () {};
}
