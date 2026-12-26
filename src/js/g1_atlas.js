// Atlas maps: real coastlines, rivers and lakes (Natural Earth, public domain, clipped per region by tools/geo_clip.py)
// drawn as an illustrated atlas page. A map is plain SVG so it works with the motion layer and the pins.
//
// atlasMap({ region, bbox?, land, sea, fertile:[river names], hills:[{lon,lat,n,w}], labels:[{t,lon,lat,k,s}], marks:[{lon,lat,t,kind}], ghost })
//   returns { open: "<svg ...>...", xy(lon,lat) -> [x,y], close(cap) -> "</svg>" } so scenes can add their own layers.
// k in labels: sea, land, place, river. kind in marks: dot, pyr, star, flag.

function atlasRings(polys) {
  return {
    type: "MultiPolygon",
    coordinates: polys.map(function (rings) {
      return rings.map(function (f) { const r = []; for (let i = 0; i + 1 < f.length; i += 2) r.push([f[i], f[i + 1]]); return r; });
    })
  };
}

function atlasLine(f) { const r = []; for (let i = 0; i + 1 < f.length; i += 2) r.push([f[i], f[i + 1]]); return { type: "LineString", coordinates: r }; }

function atlasProj(region, bbox) {
  const d = GEO_DATA[region];
  const b = bbox || d.bbox;
  const proj = d3geo.geoMercator();
  proj.fitExtent([[6, 6], [394, 204]], { type: "MultiPoint", coordinates: [[b[0], b[1]], [b[2], b[3]]] });
  return proj;
}

function atlasRand(seed) { let s = seed * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

function atlasHill(x, y, sc, col) {
  return '<g transform="translate(' + x.toFixed(1) + "," + y.toFixed(1) + ") scale(" + sc + ')"><path d="M-7 0L-2 -8L1 -4L4 -9L8 0Z" fill="' + (col || "#cdb583") + '" stroke="#1d2b3a" stroke-width="0.9" stroke-linejoin="round"/><path d="M4 -9L8 0L3 0Z" fill="#1d2b3a" opacity=".16"/></g>';
}

function atlasMark(m, x, y) {
  const ink = "#1d2b3a";
  if (m.kind === "pyr") return '<path d="M' + (x - 7) + " " + (y + 4) + "L" + x + " " + (y - 7) + "L" + (x + 7) + " " + (y + 4) + 'Z" fill="#e7c978" stroke="' + ink + '" stroke-width="1.3" stroke-linejoin="round"/>';
  if (m.kind === "star") return '<path d="M' + x + " " + (y - 8) + "L" + (x + 2.3) + " " + (y - 2.6) + "L" + (x + 8) + " " + (y - 2.4) + "L" + (x + 3.5) + " " + (y + 1.4) + "L" + (x + 5) + " " + (y + 7) + "L" + x + " " + (y + 3.6) + "L" + (x - 5) + " " + (y + 7) + "L" + (x - 3.5) + " " + (y + 1.4) + "L" + (x - 8) + " " + (y - 2.4) + "L" + (x - 2.3) + " " + (y - 2.6) + 'Z" fill="#f0b429" stroke="' + ink + '" stroke-width="1.2" stroke-linejoin="round"/>';
  if (m.kind === "flag") return '<path d="M' + x + " " + (y + 5) + "V" + (y - 11) + '" stroke="' + ink + '" stroke-width="1.5"/><path d="M' + x + " " + (y - 11) + "H" + (x + 10) + "L" + (x + 7) + " " + (y - 7) + "L" + (x + 10) + " " + (y - 3) + "H" + x + 'Z" fill="#c8432f" stroke="' + ink + '" stroke-width="1.1" stroke-linejoin="round"/>';
  return '<circle cx="' + x + '" cy="' + y + '" r="3.6" fill="#c8432f" stroke="' + ink + '" stroke-width="1.4"/>';
}

function atlasScale(proj, bbox) {
  const lat = (bbox[1] + bbox[3]) / 2, lon = (bbox[0] + bbox[2]) / 2;
  const nice = [5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000];
  const p0 = proj([lon, lat]);
  let best = null;
  nice.forEach(function (km) {
    const dl = km / (111.32 * Math.cos(lat * Math.PI / 180));
    const p1 = proj([lon + dl, lat]);
    const px = p1[0] - p0[0];
    if (px <= 84 && px >= 18) best = { km: km, px: px };
  });
  if (!best) return "";
  const x = 14, y = 197;
  return '<g class="atl-scale"><rect x="' + (x - 4) + '" y="' + (y - 11) + '" width="' + (best.px + 46) + '" height="17" rx="8" fill="#fbfbf4" opacity="0.85"/>' +
    '<path d="M' + x + " " + (y - 3) + "V" + (y + 1) + "H" + (x + best.px) + "V" + (y - 3) + '" stroke="#1d2b3a" stroke-width="1.5" fill="none"/>' +
    '<text class="svgt" x="' + (x + best.px + 5) + '" y="' + (y + 1) + '" style="font-size:11px">' + best.km + " km</text></g>";
}

function atlasCompass(x, y) {
  return '<g class="atl-compass" transform="translate(' + x + "," + y + ')"><circle r="12" fill="#fbfbf4" opacity="0.85" stroke="#1d2b3a" stroke-width="1.2"/>' +
    '<path d="M0 -9L3 0L0 9L-3 0Z" fill="#c8432f" stroke="#1d2b3a" stroke-width="0.8"/><path d="M0 -9L3 0L-3 0Z" fill="#1d2b3a"/><text class="svgt" y="-14" text-anchor="middle" style="font-size:10px">N</text></g>';
}

function atlasMap(cfg) {
  const d = GEO_DATA[cfg.region];
  const bbox = cfg.bbox || d.bbox;
  const proj = atlasProj(cfg.region, cfg.bbox);
  const path = d3geo.geoPath(proj);
  const id = kid();
  const sea = cfg.sea || ["#bfe3ec", "#8fc3d6"];
  const landFill = cfg.land || "#efe2b2";
  const ink = "#1d2b3a";
  const xy = function (lon, lat) { const p = proj([lon, lat]); return [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]; };
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cfg.alt || "A map") + '"><defs>' + kGrad(id, [[0, sea[0]], [1, sea[1]]]) +
    '<clipPath id="' + id + 'c"><rect width="400" height="210" rx="8"/></clipPath></defs>';
  o += '<rect width="400" height="210" rx="8" fill="url(#' + id + ')"/>';
  // Waves
  const rnd = atlasRand(cfg.seed || 7);
  for (let i = 0; i < 16; i++) {
    const x = rnd() * 380 + 10, y = rnd() * 190 + 10;
    o += '<path class="kshim" style="animation-delay:' + ((i % 6) * 0.5) + 's" d="M' + x.toFixed(0) + " " + y.toFixed(0) + 'q6 -3 12 0t12 0" stroke="#fff" stroke-width="1.3" fill="none" opacity="0.5" stroke-linecap="round"/>';
  }
  o += '<g clip-path="url(#' + id + 'c)">';
  const landD = path(atlasRings(d.land));
  if (cfg.ghost) o += '<path d="' + landD + '" fill="none" stroke="#1d2b3a" stroke-width="1" stroke-dasharray="3 3" opacity=".35"/>';
  o += '<path d="' + landD + '" fill="none" stroke="#f7f0d8" stroke-width="6" stroke-linejoin="round" opacity="0.85"/>';
  o += '<path d="' + landD + '" fill="' + landFill + '" stroke="' + ink + '" stroke-width="1.5" stroke-linejoin="round"/>';
  // Extra tinted areas (a desert, a forest, a region): polygons in lon and lat
  (cfg.areas || []).forEach(function (a) {
    const g = { type: "Polygon", coordinates: [a.poly.concat([a.poly[0]])] };
    o += '<path d="' + path(g) + '" fill="' + a.fill + '" opacity="' + (a.op || 0.5) + '"' + (a.dash ? ' stroke="' + ink + '" stroke-width="1" stroke-dasharray="4 3"' : "") + "/>";
  });
  // Hills
  (cfg.hills || []).forEach(function (h, k) {
    const r = atlasRand(11 + k * 17);
    for (let i = 0; i < (h.n || 6); i++) {
      const p = proj([h.lon + (r() - 0.5) * (h.w || 1), h.lat + (r() - 0.5) * (h.h || h.w || 1)]);
      o += atlasHill(p[0], p[1], 0.7 + r() * 0.5, h.col);
    }
  });
  // Lakes
  if (d.lakes && d.lakes.length) o += '<path d="' + path(atlasRings(d.lakes)) + '" fill="' + sea[1] + '" stroke="' + ink + '" stroke-width="1.1"/>';
  // Fertile ribbon under named rivers, then the rivers themselves
  const fert = cfg.fertile || [];
  (d.rivers || []).forEach(function (r) {
    if (cfg.rivers === false) return;
    if (cfg.riverNames && cfg.riverNames.indexOf(r.n) < 0) return;
    const p = path(atlasLine(r.p));
    if (!p) return;
    if (fert.indexOf(r.n) >= 0) o += '<path d="' + p + '" fill="none" stroke="' + (cfg.fertileCol || "#9cc77e") + '" stroke-width="' + (cfg.fertileW || 7) + '" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>';
    const w = r.r <= 2 ? 2.4 : r.r <= 4 ? 1.8 : 1.3;
    o += '<path class="mdraw" d="' + p + '" fill="none" stroke="#3b8fb8" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  });
  o += "</g>";
  // Labels
  (cfg.labels || []).forEach(function (L) {
    const p = proj([L.lon, L.lat]);
    const sz = L.s || (L.k === "sea" ? 13 : L.k === "land" ? 14 : 11);
    const col = L.k === "sea" ? "#2f6f8c" : L.k === "river" ? "#2f6f8c" : ink;
    const ital = L.k === "sea" || L.k === "river" ? "font-style:italic;" : "";
    o += '<text class="svgt" x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) + '" text-anchor="middle" style="font-size:' + sz + "px;" + ital + "fill:" + col + ';paint-order:stroke;stroke:#fbfbf4;stroke-width:3px;stroke-linejoin:round"' + (L.rot ? ' transform="rotate(' + L.rot + " " + p[0].toFixed(1) + " " + p[1].toFixed(1) + ')"' : "") + ">" + esc(L.t) + "</text>";
  });
  // Marks
  (cfg.marks || []).forEach(function (m) {
    const p = proj([m.lon, m.lat]);
    o += atlasMark(m, p[0], p[1]);
    if (m.t) o += '<text class="svgt" x="' + (p[0] + (m.dx != null ? m.dx : 9)).toFixed(1) + '" y="' + (p[1] + (m.dy != null ? m.dy : 4)).toFixed(1) + '" text-anchor="' + (m.anchor || "start") + '" style="font-size:11px;paint-order:stroke;stroke:#fbfbf4;stroke-width:3px;stroke-linejoin:round">' + esc(m.t) + "</text>";
  });
  if (cfg.scale !== false) o += atlasScale(proj, bbox);
  if (cfg.compass !== false) o += atlasCompass(378, 24);
  return {
    open: o,
    xy: xy,
    proj: proj,
    close: function (cap) { return kCap(cap || cfg.cap || "Map"); }
  };
}
