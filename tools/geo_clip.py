#!/usr/bin/env python3
"""Clips Natural Earth land, rivers and lakes (public domain) to the regions in geo_regions.json and writes
src/js/g0_geo_data.js. Usage: python3 tools/geo_clip.py [regionId ...]. Source files are cached in /tmp/ne."""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "src", "js", "g0_geo_data.js")
CACHE = "/tmp/ne"
BASE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/"
os.makedirs(CACHE, exist_ok=True)

def load(name):
    p = os.path.join(CACHE, name + ".geojson")
    if not os.path.exists(p) or os.path.getsize(p) < 1000:
        subprocess.check_call(["curl", "-s", "-m", "300", "-o", p, BASE + name + ".geojson"])
    return json.load(open(p))

def clip_ring(ring, b):
    w, s, e, n = b
    def inside(p, edge):
        return (p[0] >= w) if edge == 0 else (p[0] <= e) if edge == 1 else (p[1] >= s) if edge == 2 else (p[1] <= n)
    def cross(p, q, edge):
        if edge in (0, 1):
            x = w if edge == 0 else e
            t = (x - p[0]) / (q[0] - p[0])
            return [x, p[1] + t * (q[1] - p[1])]
        y = s if edge == 2 else n
        t = (y - p[1]) / (q[1] - p[1])
        return [p[0] + t * (q[0] - p[0]), y]
    pts = ring
    for edge in range(4):
        if not pts: break
        out = []
        prev = pts[-1]
        for cur in pts:
            if inside(cur, edge):
                if not inside(prev, edge): out.append(cross(prev, cur, edge))
                out.append(cur)
            elif inside(prev, edge):
                out.append(cross(prev, cur, edge))
            prev = cur
        pts = out
    return pts

def clip_line(line, b):
    w, s, e, n = b
    out, cur = [], []
    for i in range(len(line) - 1):
        x0, y0 = line[i][:2]; x1, y1 = line[i + 1][:2]
        dx, dy = x1 - x0, y1 - y0
        t0, t1 = 0.0, 1.0
        ok = True
        for p, q in ((-dx, x0 - w), (dx, e - x0), (-dy, y0 - s), (dy, n - y0)):
            if p == 0:
                if q < 0: ok = False; break
            else:
                r = q / p
                if p < 0:
                    if r > t1: ok = False; break
                    t0 = max(t0, r)
                else:
                    if r < t0: ok = False; break
                    t1 = min(t1, r)
        if not ok:
            if len(cur) > 1: out.append(cur)
            cur = []
            continue
        a = [x0 + t0 * dx, y0 + t0 * dy]; c = [x0 + t1 * dx, y0 + t1 * dy]
        if not cur: cur = [a]
        elif abs(cur[-1][0] - a[0]) > 1e-9 or abs(cur[-1][1] - a[1]) > 1e-9:
            out.append(cur); cur = [a]
        cur.append(c)
        if t1 < 1.0:
            out.append(cur); cur = []
    if len(cur) > 1: out.append(cur)
    return out

def rdp(pts, tol):
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, z = stack.pop()
        ax, ay = pts[a]; zx, zy = pts[z]
        dx, dy = zx - ax, zy - ay
        L = (dx * dx + dy * dy) ** 0.5 or 1e-12
        best, bi = 0.0, -1
        for i in range(a + 1, z):
            d = abs(dy * (pts[i][0] - ax) - dx * (pts[i][1] - ay)) / L
            if d > best: best, bi = d, i
        if best > tol:
            keep[bi] = True
            stack.append((a, bi)); stack.append((bi, z))
    return [p for p, k in zip(pts, keep) if k]

def rdp_ring(pts, tol):
    # pts is closed (first == last). Split at the farthest point so the chord is never degenerate.
    if len(pts) < 5: return pts
    x0, y0 = pts[0]
    k = max(range(1, len(pts) - 1), key=lambda i: (pts[i][0] - x0) ** 2 + (pts[i][1] - y0) ** 2)
    a = rdp(pts[:k + 1], tol); b = rdp(pts[k:], tol)
    return a[:-1] + b

def flat(pts, nd):
    f = []
    for p in pts: f += [round(p[0], nd), round(p[1], nd)]
    return f

def polys(geo):
    for ft in geo["features"]:
        g = ft["geometry"]
        if not g: continue
        if g["type"] == "Polygon": yield g["coordinates"]
        elif g["type"] == "MultiPolygon":
            for pg in g["coordinates"]: yield pg

def do_polys(geo, b, margin, tol, nd):
    cb = [b[0] - margin, b[1] - margin, b[2] + margin, b[3] + margin]
    out = []
    for pg in polys(geo):
        xs = [p[0] for p in pg[0]]; ys = [p[1] for p in pg[0]]
        if max(xs) < cb[0] or min(xs) > cb[2] or max(ys) < cb[1] or min(ys) > cb[3]: continue
        rings = []
        for r in pg:
            c = clip_ring([p[:2] for p in r], cb)
            if len(c) >= 3:
                c = rdp_ring(c + [c[0]], tol)
                if len(c) >= 4: rings.append(flat(c, nd))
        if rings: out.append(rings)
    return out

def do_lines(geo, b, margin, tol, nd):
    cb = [b[0] - margin, b[1] - margin, b[2] + margin, b[3] + margin]
    out = []
    for ft in geo["features"]:
        g = ft["geometry"]
        if not g: continue
        lines = g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]] if g["type"] == "LineString" else []
        pr = ft.get("properties") or {}
        for ln in lines:
            for seg in clip_line(ln, cb):
                seg = rdp(seg, tol)
                if len(seg) >= 2:
                    out.append({"n": pr.get("name") or "", "r": pr.get("scalerank") if pr.get("scalerank") is not None else 5, "p": flat(seg, nd)})
    return out

import math
def frame_bbox(b):
    """The lon/lat box that the 400 x 210 map frame shows when the Mercator projection fits bbox b (same maths as atlasProj)."""
    def my(lat): return math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))
    def ilat(y): return math.degrees(2 * math.atan(math.exp(y)) - math.pi / 2)
    x0, x1 = math.radians(b[0]), math.radians(b[2]); y0, y1 = my(b[1]), my(b[3])
    sc = min(388 / (x1 - x0), 198 / (y1 - y0))
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    hw, hh = 200 / sc, 105 / sc
    return [math.degrees(cx - hw), ilat(cy - hh), math.degrees(cx + hw), ilat(cy + hh)]

regions = json.load(open(os.path.join(HERE, "geo_regions.json")))
only = sys.argv[1:]
data = {}
for rid, cfg in regions.items():
    if only and rid not in only: continue
    focus = cfg["bbox"]; b = frame_bbox(focus); tol = cfg["tol"]; nd = 3 if tol < 0.01 else 2
    margin = max(b[2] - b[0], b[3] - b[1]) * 0.04
    r = {"bbox": focus, "land": do_polys(load("ne_%s_land" % cfg["land"]), b, margin, tol, nd)}
    if cfg.get("rivers"): r["rivers"] = do_lines(load("ne_%s_rivers_lake_centerlines" % cfg["rivers"]), b, margin, tol, nd)
    if cfg.get("lakes"): r["lakes"] = do_polys(load("ne_%s_lakes" % cfg["lakes"]), b, margin, tol, nd)
    data[rid] = r
    print(rid, "land polys", len(r["land"]), "rivers", len(r.get("rivers", [])), "lakes", len(r.get("lakes", [])), file=sys.stderr)
if only and os.path.exists(OUT):
    # keep regions that were not rebuilt
    txt = open(OUT).read()
    old = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
    old.update(data); data = old
js = "// Generated by tools/geo_clip.py from Natural Earth (public domain) land, rivers and lakes. Do not edit.\nconst GEO_DATA = " + json.dumps(data, separators=(",", ":")) + ";\n"
open(OUT, "w").write(js)
print("wrote", OUT, round(len(js) / 1024), "KB", file=sys.stderr)
