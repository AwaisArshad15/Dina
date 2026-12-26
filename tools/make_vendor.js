// Builds src/vendor/globe_vendor.js: d3-geo (projection and path) bundled for the browser,
// plus simplified world land and country outlines. Run once: node tools/make_vendor.js
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");
const topo = require("topojson-client");

const out = path.join(__dirname, "..", "src", "vendor");
fs.mkdirSync(out, { recursive: true });

const entry = path.join(__dirname, "entry.js");
fs.writeFileSync(entry, 'export { geoOrthographic, geoMercator, geoEquirectangular, geoPath, geoGraticule10, geoDistance, geoInterpolate } from "d3-geo";\n');
const bundle = esbuild.buildSync({ entryPoints: [entry], bundle: true, minify: true, format: "iife", globalName: "d3geo", write: false });
const lib = bundle.outputFiles[0].text;

function round(c) {
  if (typeof c[0] === "number") return [Math.round(c[0] * 10) / 10, Math.round(c[1] * 10) / 10];
  return c.map(round);
}
const land = JSON.parse(fs.readFileSync(require.resolve("world-atlas/land-110m.json")));
const landGeo = topo.feature(land, land.objects.land);
landGeo.features.forEach(function (f) { f.geometry.coordinates = round(f.geometry.coordinates); });
const countries = JSON.parse(fs.readFileSync(require.resolve("world-atlas/countries-110m.json")));
const border = topo.mesh(countries, countries.objects.countries, function (a, b) { return a !== b; });
border.coordinates = round(border.coordinates);

const code = "/* d3-geo (ISC licence, Mike Bostock) and Natural Earth 1:110m land and borders (public domain) via world-atlas (ISC). */\n" +
  lib + "\nconst WORLD_LAND = " + JSON.stringify(landGeo) + ";\nconst WORLD_BORDERS = " + JSON.stringify(border) + ";\n";
fs.writeFileSync(path.join(out, "00_globe_vendor.js"), code);
console.log("wrote vendor", Math.round(code.length / 1024) + " KB");
