function bounceSim(el, boxes, w, h) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 " + w + " " + h);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Particles filling their containers");
  const parts = [];
  boxes.forEach(function (b) {
    const r = document.createElementNS(ns, "rect");
    r.setAttribute("x", b.x); r.setAttribute("y", b.y);
    r.setAttribute("width", b.w); r.setAttribute("height", b.h);
    r.setAttribute("rx", 6); r.setAttribute("fill", "#eaf4f8");
    r.setAttribute("stroke", "#1d2b3a"); r.setAttribute("stroke-width", 2.5);
    svg.appendChild(r);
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
      c.setAttribute("fill", b.color || "#2f5fd0");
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
