const CANVAS_OK = !/jsdom/i.test(navigator.userAgent);

const GLOBE_LABELS = [
  { t: "Africa", lon: 15, lat: 17, k: "land" },
  { t: "Europe", lon: 15, lat: 50, k: "land" },
  { t: "Asia", lon: 90, lat: 45, k: "land" },
  { t: "North America", lon: -100, lat: 45, k: "land" },
  { t: "South America", lon: -60, lat: -12, k: "land" },
  { t: "Australia", lon: 134, lat: -25, k: "land" },
  { t: "Antarctica", lon: 20, lat: -80, k: "land" },
  { t: "Atlantic Ocean", lon: -35, lat: 22, k: "sea" },
  { t: "Pacific Ocean", lon: -150, lat: 5, k: "sea" },
  { t: "Indian Ocean", lon: 78, lat: -20, k: "sea" },
  { t: "Mediterranean Sea", lon: 18, lat: 34.5, k: "sea" }
];

// A drawable globe. draw(lon, lat, scale, pin) centres the view on lon, lat.
function makeGlobe(canvas, w, h) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const proj = d3geo.geoOrthographic().translate([w / 2, h / 2]).clipAngle(90).precision(0.6);
  const path = d3geo.geoPath(proj, ctx);
  const grat = d3geo.geoGraticule10();
  const sphere = { type: "Sphere" };
  const stars = [];
  for (let i = 0; i < 70; i++) stars.push([(i * 97.3) % w, (i * 61.7 + (i * i) % 53) % h, 0.6 + (i % 3) * 0.5]);

  function draw(lon, lat, scale, pin, t) {
    proj.rotate([-lon, -lat]).scale(scale);
    ctx.clearRect(0, 0, w, h);
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#0b1d33");
    sky.addColorStop(1, "#1a3a52");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    stars.forEach(function (s) { ctx.beginPath(); ctx.arc(s[0], s[1], s[2], 0, 6.283); ctx.fill(); });

    const oc = ctx.createRadialGradient(w / 2 - scale * 0.3, h / 2 - scale * 0.35, scale * 0.1, w / 2, h / 2, scale * 1.05);
    oc.addColorStop(0, "#9fd6e6");
    oc.addColorStop(1, "#4f9fc0");
    ctx.beginPath(); path(sphere); ctx.fillStyle = oc; ctx.fill();

    ctx.beginPath(); path(grat); ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); path(WORLD_LAND); ctx.fillStyle = "#cfe0a4"; ctx.fill();
    ctx.strokeStyle = "#1d2b3a"; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.beginPath(); path(WORLD_BORDERS); ctx.strokeStyle = "rgba(29,43,58,0.3)"; ctx.lineWidth = 0.8; ctx.stroke();

    const shade = ctx.createRadialGradient(w / 2 - scale * 0.35, h / 2 - scale * 0.4, scale * 0.2, w / 2, h / 2, scale * 1.02);
    shade.addColorStop(0, "rgba(255,255,255,0.0)");
    shade.addColorStop(1, "rgba(10,25,45,0.38)");
    ctx.beginPath(); path(sphere); ctx.fillStyle = shade; ctx.fill();
    ctx.beginPath(); path(sphere); ctx.strokeStyle = "#1d2b3a"; ctx.lineWidth = 3; ctx.stroke();

    const fs = Math.max(15, Math.min(30, scale * 0.07));
    ctx.font = fs + 'px "Patrick Hand", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    GLOBE_LABELS.forEach(function (L) {
      if (d3geo.geoDistance([L.lon, L.lat], [lon, lat]) > 1.05) return;
      const p = proj([L.lon, L.lat]);
      if (!p) return;
      ctx.lineWidth = 4;
      ctx.strokeStyle = L.k === "sea" ? "rgba(40,100,130,0.85)" : "rgba(251,251,244,0.9)";
      ctx.fillStyle = L.k === "sea" ? "#e8f6fb" : "#1d2b3a";
      ctx.strokeText(L.t, p[0], p[1]);
      ctx.fillText(L.t, p[0], p[1]);
    });

    if (pin) {
      const p = proj([pin.lon, pin.lat]);
      if (p) {
        const pulse = ((t || 0) / 1400) % 1;
        if (pin.drop >= 1) {
          [0, 0.5].forEach(function (o) {
            const q = (pulse + o) % 1;
            ctx.beginPath(); ctx.arc(p[0], p[1], 10 + q * 46, 0, 6.283);
            ctx.strokeStyle = "rgba(240,180,41," + (0.8 * (1 - q)).toFixed(2) + ")"; ctx.lineWidth = 4; ctx.stroke();
          });
        }
        const y = p[1] - (1 - pin.drop) * 140;
        ctx.save();
        ctx.translate(p[0], y);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-26, -26, -22, -58, 0, -58);
        ctx.bezierCurveTo(22, -58, 26, -26, 0, 0);
        ctx.fillStyle = "#f0b429"; ctx.fill();
        ctx.strokeStyle = "#1d2b3a"; ctx.lineWidth = 3.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -36, 8, 0, 6.283); ctx.fillStyle = "#fbfbf4"; ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }
  }
  return { draw: draw };
}
