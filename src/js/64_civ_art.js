// Shared helpers and pictures for the earliest-civilisation topics (Sumer, Indus, Shang).

function P(q, options, correct, why) { return { q: q, options: options, correct: correct, why: why }; }
function Q(q, a, ws, why, src, spiral) {
  const o = { q: q, a: a, w: ws.map(function (w) { return { t: w[0], tag: w[1] }; }), why: why, src: src };
  if (spiral) o.spiral = true;
  return o;
}
function SL(lead, a, ws, hint) { return { lead: lead, a: a, w: ws.map(function (w) { return { t: w[0], tag: w[1] }; }), hint: hint }; }
function CL(story, q, a, ws, why, src) { const o = Q(q, a, ws, why, src); o.story = story; return o; }

const INK = "#1d2b3a";
function svgOpen(cap, bg) { return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><rect width="400" height="210" rx="8" fill="' + (bg || "#f6ecd0") + '"/>'; }
function svgTitle(cap) { return '<text class="svgt" x="200" y="22" text-anchor="middle" style="font-size:17px">' + esc(cap) + "</text></svg>"; }
function txt(x, y, t, size, anchor, extra) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (size || 15) + "px" + (extra || "") + '">' + esc(t) + "</text>"; }

function riverPath(x1, y1, x2, y2, wob) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return "M" + x1 + " " + y1 + "Q" + (mx + wob) + " " + (my - 30) + " " + mx + " " + my + "T" + x2 + " " + y2;
}












