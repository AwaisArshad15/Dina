function bounceSim(el, boxes, w, h) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 " + w + " " + h);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Particles filling their containers");
  const parts = [];
  const defs = document.createElementNS(ns, "defs");
  defs.innerHTML = '<linearGradient id="bsBench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b27a"/><stop offset="1" stop-color="#b98a52"/></linearGradient>' +
    '<linearGradient id="bsWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcebf7"/><stop offset="1" stop-color="#f1f6fa"/></linearGradient>' +
    '<radialGradient id="bsDot" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#9db8ff"/><stop offset="1" stop-color="#2f5fd0"/></radialGradient>';
  svg.appendChild(defs);
  const bg = document.createElementNS(ns, "rect");
  bg.setAttribute("width", w); bg.setAttribute("height", h); bg.setAttribute("fill", "url(#bsWall)");
  svg.appendChild(bg);
  const bench = document.createElementNS(ns, "rect");
  bench.setAttribute("y", h - 14); bench.setAttribute("width", w); bench.setAttribute("height", 14); bench.setAttribute("fill", "url(#bsBench)");
  svg.appendChild(bench);
  boxes.forEach(function (b) {
    const r = document.createElementNS(ns, "rect");
    r.setAttribute("x", b.x); r.setAttribute("y", b.y);
    r.setAttribute("width", b.w); r.setAttribute("height", b.h);
    r.setAttribute("rx", 8); r.setAttribute("fill", "#e8f4fb"); r.setAttribute("fill-opacity", "0.7");
    r.setAttribute("stroke", "#1d2b3a"); r.setAttribute("stroke-width", 2.5);
    svg.appendChild(r);
    const hl = document.createElementNS(ns, "rect");
    hl.setAttribute("x", b.x + 6); hl.setAttribute("y", b.y + 8); hl.setAttribute("width", 5); hl.setAttribute("height", Math.max(10, b.h - 24)); hl.setAttribute("rx", 2.5);
    hl.setAttribute("fill", "#fff"); hl.setAttribute("opacity", "0.7");
    svg.appendChild(hl);
    for (let i = 0; i < b.n; i++) {
      const c = document.createElementNS(ns, "circle");
      const rad = 6;
      const p = {
        el: c, b: b, rad: rad,
        x: b.x + rad + Math.random() * (b.w - 2 * rad),
        y: b.y + rad + Math.random() * (b.h - 2 * rad),
        vx: (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 50),
        vy: (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 50)
      };
      c.setAttribute("r", rad);
      c.setAttribute("fill", b.color === "#2f5fd0" || !b.color ? "url(#bsDot)" : b.color);
      c.setAttribute("stroke", "#1d2b3a"); c.setAttribute("stroke-width", 1);
      c.setAttribute("cx", p.x); c.setAttribute("cy", p.y);
      svg.appendChild(c);
      parts.push(p);
    }
  });
  el.innerHTML = "";
  el.appendChild(svg);
  if (reduceMotion()) return function () {};
  let raf = 0, last = 0, stopped = false;
  function step(ts) {
    if (stopped) return;
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
    last = ts;
    parts.forEach(function (p) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      const b = p.b;
      if (p.x < b.x + p.rad) { p.x = b.x + p.rad; p.vx = Math.abs(p.vx); }
      if (p.x > b.x + b.w - p.rad) { p.x = b.x + b.w - p.rad; p.vx = -Math.abs(p.vx); }
      if (p.y < b.y + p.rad) { p.y = b.y + p.rad; p.vy = Math.abs(p.vy); }
      if (p.y > b.y + b.h - p.rad) { p.y = b.y + b.h - p.rad; p.vy = -Math.abs(p.vy); }
      p.el.setAttribute("cx", p.x.toFixed(1));
      p.el.setAttribute("cy", p.y.toFixed(1));
    });
    raf = window.requestAnimationFrame(step);
  }
  raf = window.requestAnimationFrame(step);
  return function () { stopped = true; window.cancelAnimationFrame(raf); };
}
