// Geography G1: Map skills (compass, symbols and key, scale, grid references). 12 levels. Prefix gm.

function gmGridSVG(cap, n, sq, dot) {
  const x0 = 70, y0 = 36, cw = 44, ch = 26, cols = 6, rows = 5;
  let s = tpBg(cap, "#e7eef2", "#eef3ec");
  let g = '<rect x="' + x0 + '" y="' + y0 + '" width="' + cols * cw + '" height="' + rows * ch + '" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/>';
  for (let i = 0; i <= cols; i++) g += '<path d="M' + (x0 + i * cw) + " " + y0 + "v" + rows * ch + '" stroke="#2f5fd0" stroke-width="1.6" opacity=".75"/><text class="svgt" x="' + (x0 + i * cw) + '" y="' + (y0 + rows * ch + 16) + '" text-anchor="middle" style="font-size:11px">' + (16 + i) + "</text>";
  for (let j = 0; j <= rows; j++) g += '<path d="M' + x0 + " " + (y0 + j * ch) + "h" + cols * cw + '" stroke="#2f5fd0" stroke-width="1.6" opacity=".75"/><text class="svgt" x="' + (x0 - 8) + '" y="' + (y0 + rows * ch - j * ch + 4) + '" text-anchor="end" style="font-size:11px">' + (48 + j) + "</text>";
  g += '<rect x="' + (x0 + 66) + '" y="' + (y0 + 26) + '" width="22" height="14" rx="3" fill="#c9a06a" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + (x0 + 190) + '" cy="' + (y0 + 90) + '" r="10" fill="#6bbbea" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + (x0 + 232) + '" cy="' + (y0 + 40) + '" r="9" fill="#4f9a3a" stroke="' + INK + '" stroke-width="1.6"/>';
  s += '<g data-seq="0/3" data-rise="6" data-ms="560">' + g + "</g>";
  if (n >= 1 && sq) {
    const hx = x0 + (sq[0] - 16) * cw, hy = y0 + rows * ch - (sq[1] - 48 + 1) * ch;
    s += '<g data-seq="1/3" data-rise="6" data-ms="560"><rect x="' + hx + '" y="' + hy + '" width="' + cw + '" height="' + ch + '" fill="#f0b429" opacity=".55" stroke="' + INK + '" stroke-width="2.4"/>';
    if (dot) s += '<circle cx="' + (hx + dot[0] * cw) + '" cy="' + (hy + ch - dot[1] * ch) + '" r="4" fill="#c8432f" stroke="' + INK + '" stroke-width="1.6"/>';
    s += "</g>";
  }
  if (n >= 2 && sq) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><text class="svgt" x="200" y="204" text-anchor="middle" style="font-size:13px">Along the corridor, then up the stairs</text></g>';
  return s + kCap(cap);
}

function gmCompassSVG(cap, n) {
  let s = tpBg(cap, "#e7eef2", "#eef3ec");
  const cx = 200, cy = 126, r = 58;
  let c = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + cx + " " + (cy - r + 8) + "L" + (cx + 9) + " " + cy + "L" + cx + " " + (cy + r - 8) + "L" + (cx - 9) + " " + cy + 'Z" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/><path d="M' + (cx - r + 8) + " " + cy + "L" + cx + " " + (cy - 9) + "L" + (cx + r - 8) + " " + cy + "L" + cx + " " + (cy + 9) + 'Z" fill="#8a94a0" stroke="' + INK + '" stroke-width="2"/>';
  [["N", cx, cy - r - 8], ["E", cx + r + 14, cy + 5], ["S", cx, cy + r + 18], ["W", cx - r - 14, cy + 5]].forEach(function (p) { c += '<text class="svgt" x="' + p[1] + '" y="' + p[2] + '" text-anchor="middle" style="font-size:16px">' + p[0] + "</text>"; });
  s += '<g data-seq="0/2" data-rise="6" data-ms="560">' + c + "</g>";
  if (n >= 1) {
    const d = 46;
    let b = "";
    [["NE", cx + d, cy - d], ["SE", cx + d, cy + d + 6], ["SW", cx - d, cy + d + 6], ["NW", cx - d, cy - d]].forEach(function (p) { b += '<circle cx="' + p[1] + '" cy="' + (p[2] - 4) + '" r="3" fill="' + INK + '"/><text class="svgt" x="' + (p[1] + (p[1] > cx ? 14 : -14)) + '" y="' + p[2] + '" text-anchor="middle" style="font-size:12px">' + p[0] + "</text>"; });
    s += '<g data-seq="1/2" data-rise="6" data-ms="560">' + b + "</g>";
  }
  return s + kCap(cap);
}

function gmKeySVG(cap, n) {
  let s = tpBg(cap, "#f3efde", "#f8f4e6");
  const rows = [
    ["Building", '<rect x="0" y="-6" width="14" height="12" fill="#1d2b3a"/>'],
    ["Woodland", '<circle cx="7" cy="0" r="8" fill="#4f9a3a" stroke="#1d2b3a" stroke-width="1.6"/>'],
    ["River", '<path d="M-2 0Q4 -7 10 0T22 0" fill="none" stroke="#2f7fd0" stroke-width="3"/>'],
    ["Footpath", '<path d="M-2 0H24" stroke="#17856b" stroke-width="3" stroke-dasharray="5 4"/>'],
    ["Railway", '<path d="M-2 0H24" stroke="#1d2b3a" stroke-width="3"/><path d="M4 -5v10M12 -5v10M20 -5v10" stroke="#1d2b3a" stroke-width="2"/>']
  ];
  rows.forEach(function (r, i) {
    const y = 56 + i * 28;
    s += '<g data-seq="' + i + "/" + rows.length + '" data-rise="6" data-ms="480"><rect x="90" y="' + (y - 14) + '" width="220" height="24" rx="6" fill="#fbfbf4" stroke="' + INK + '" stroke-width="1.6"/><g transform="translate(112 ' + (y - 2) + ')">' + r[1] + '</g><text class="svgt" x="162" y="' + (y + 3) + '" style="font-size:13px">' + r[0] + "</text></g>";
  });
  return s + '<text class="svgt" x="392" y="204" text-anchor="end" style="font-size:10px">Our own example symbols</text>' + kCap(cap);
}

function gmScaleSVG(cap, n) {
  let s = tpBg(cap, "#f3efde", "#f8f4e6");
  s += '<g data-seq="0/2" data-rise="6" data-ms="560"><text class="svgt" x="40" y="62" style="font-size:12px">1:25,000</text><rect x="40" y="70" width="240" height="22" rx="4" fill="#2f5fd0" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="290" y="86" style="font-size:12px">4 cm = 1 km</text></g>';
  if (n >= 1) s += '<g data-seq="1/2" data-rise="6" data-ms="560"><text class="svgt" x="40" y="126" style="font-size:12px">1:50,000</text><rect x="40" y="134" width="120" height="22" rx="4" fill="#17856b" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="170" y="150" style="font-size:12px">2 cm = 1 km</text></g>';
  return s + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-GEO-KS2", text: "National Curriculum in England, geography, key stage 2: pupils use maps, atlases, globes and digital mapping; use the eight points of a compass, four- and six-figure grid references, and symbols and keys (including Ordnance Survey maps) to build knowledge of the United Kingdom and the wider world (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" },
    { id: "OS-GRIDQG", text: "Ordnance Survey MapZone, grid references quick guide: the grid lines on an OS map are called eastings (along the corridor) and northings (up the stairs); a four-figure reference joins the easting and northing that cross in the bottom left corner of a square; for six figures, divide each side of the square into ten equal sections (checked 22 Dec 2026).", url: "https://www.ordnancesurvey.co.uk/mapzone/assets/doc/Grid-References-Quick-Guide-en.pdf" },
    { id: "OS-MRME", text: "Ordnance Survey, Map reading made easy: maps usually have a key that explains the symbols; OS maps are always printed so that north is at the top; a 1:25,000 map is covered in blue grid lines; the footpath colour is green on 1:25,000 Explorer maps and magenta on 1:50,000 Landranger maps (checked 22 Dec 2026).", url: "https://www.ordnancesurvey.co.uk/documents/resources/map-reading-made-easy.pdf" },
    { id: "OS-PEASY", text: "Ordnance Survey MapZone, Map reading made easy peasy: on a 1:25,000 map every 1 cm represents 25,000 cm, which is 250 metres; that is 4 cm to 1 km, and the grid squares are each 1 km by 1 km; a 1:50,000 map is 2 cm to 1 km (checked 22 Dec 2026).", url: "https://www.ordnancesurvey.co.uk/mapzone/assets/doc/Map-Reading-Made-Easy-Peasy-en.pdf" },
    { id: "OS-SCALES", text: "Ordnance Survey, a beginner's guide to understanding map scales: 1:250,000 shows roads and few other features, ideal for driving; 1:50,000 (OS Landranger) shows roads, large paths and some individual features; 1:25,000 (OS Explorer) shows most paths and individual buildings, enough for walking; 1:1,250 is normally used for building and construction (checked 22 Dec 2026).", url: "https://getoutside.ordnancesurvey.co.uk/guides/understanding-map-scales" },
    { id: "OS-SYMBOLS", text: "Ordnance Survey, a beginner's guide to OS map symbols: the guide explains every symbol on an OS Explorer map (1:25,000); OS Landranger 1:50,000 maps include some different symbols (checked 22 Dec 2026).", url: "https://getoutside.ordnancesurvey.co.uk/guides/guide-to-os-map-symbols" },
    { id: "OS-EXPLAIN", text: "Ordnance Survey, explained in The Great Outdoors magazine: a four-figure grid reference such as 19 45 indicates a 1 km by 1 km square; a six-figure reference such as 192 454 indicates a 100 m by 100 m square; the squares numbered 1 to 4 in the example are 18 45, 19 45, 18 44 and 19 44 (checked 22 Dec 2026).", url: "https://www.thegreatoutdoorsmag.com/skills/navigation/ordnance-survey-understanding-grid-references/" },
    { id: "OS-BOOKLET", text: "Ordnance Survey, map reading booklet: Ordnance Survey uses shapes, colours and symbols to show roads, buildings, rivers and other features; pupils can invent their own symbols for things on their own sketch map (checked 22 Dec 2026).", url: "https://shop.ordnancesurvey.co.uk/content/downloads/map%20reading%20booklet-a5.pdf" },
    { id: "RGS-GRID", text: "Royal Geographical Society, Mapping festival lesson six (Year 6): six-figure grid references give more accurate readings than four-figure ones, because two more figures give the exact location within the grid square (checked 22 Dec 2026).", url: "https://www.rgs.org/media/sqapxgwm/mapskillslesson6lessonplan.pdf" },
    { id: "RAMBLERS", text: "Ramblers, how to read a map: all OS maps are criss-crossed by vertical and horizontal grid lines; four-figure grid references give a rough location that covers the whole grid square (checked 22 Dec 2026).", url: "https://www.ramblers.org.uk/go-walking-hub/how-read-map" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-mapskills", subject: "social", geo: true, year: 4, strand: "Geography: map skills", title: "Map skills", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "why-maps", [
        { say: "A map shows a place from above. It is smaller than the real place, so it needs a few tools to read it.", svg: gmKeySVG("A map needs a key", 5), fact: "Ordnance Survey uses shapes, colours and symbols to show roads, buildings, rivers and other features (Ordnance Survey).", words: [["map", "a drawing of a place seen from above"]] },
        { say: "The key explains what each symbol means. If you see a symbol you do not know, look it up in the key.", svg: gmKeySVG("Look it up in the key", 5), predict: P("What do you do with a symbol you do not know?", ["Look it up in the key", "Ignore it", "Guess"], 0, "Look it up in the key."), fact: "Maps usually have a key that explains the symbols and their meanings (Ordnance Survey).", words: [["key", "a box that explains the symbols on a map"]] },
        { say: "Ordnance Survey maps are always printed so that north is at the top.", svg: gmCompassSVG("North is at the top", 0), fact: "Ordnance Survey maps are always printed so that north is at the top of the sheet (Ordnance Survey).", words: [["north", "the direction at the top of an OS map"]] },
        { say: "The blue grid lines help you find an exact place on the map. The scale tells you how big the real place is.", svg: gmGridSVG("A grid and a scale", 0), fact: "A 1:25,000 map is covered in a series of blue grid lines that help you pinpoint a location (Ordnance Survey).", words: [["scale", "how much smaller the map is than the real place"]] }
      ], { engine: "explain", cfg: { title: "Parts of a map", hint: "Think about what each tool does.", cases: [
        { story: "Map skills: which tool does what on an Ordnance Survey map?", slots: [
          SL("The key tells you...", "what each symbol means", [["how fast to walk", "word-guess"], ["the weather", "word-guess"]], "Symbols."),
          SL("North is at the...", "top of the sheet", [["bottom of the sheet", "place-swap"], ["left of the sheet", "place-swap"]], "Top."),
          SL("The blue lines make a...", "grid", [["river", "word-guess"], ["road", "word-guess"]], "Grid."),
          SL("The scale shows how...", "much smaller the map is than the real place", [["old the map is", "word-guess"], ["warm it is", "word-guess"]], "Scale.")] },
        { story: "Map skills: what kinds of things can a map show?", slots: [
          SL("A map can show...", "roads, buildings and rivers", [["only the sky", "false-certainty"], ["only people", "false-certainty"]], "Features."),
          SL("It shows them using...", "shapes, colours and symbols", [["photographs only", "false-certainty"], ["sounds", "false-certainty"]], "Symbols."),
          SL("We view the place from...", "above", [["underground", "place-swap"], ["the side only", "place-swap"]], "Above."),
          SL("The drawing is...", "smaller than the real place", [["bigger than the real place", "false-certainty"], ["the same size", "false-certainty"]], "Smaller.")] }
      ] } }, [
        Q("Where is north on an Ordnance Survey map?", "At the top of the sheet", [["At the bottom of the sheet", "place-swap"], ["On the right of the sheet", "place-swap"]], "At the top.", "OS-MRME"),
        Q("What explains the symbols on a map?", "The key", [["The scale", "word-guess"], ["The grid", "word-guess"]], "The key.", "OS-MRME"),
        Q("What colour are the grid lines on an OS Explorer map?", "Blue", [["Red", "material-guess"], ["Black", "material-guess"]], "Blue.", "OS-MRME"),
        Q("What does Ordnance Survey use to show roads and rivers?", "Shapes, colours and symbols", [["Photographs only", "false-certainty"], ["Spoken words", "false-certainty"]], "Symbols.", "OS-BOOKLET"),
        Q("What should you do with a symbol you do not know?", "Look it up in the key", [["Guess what it means", "false-certainty"], ["Ignore it", "false-certainty"]], "The key.", "OS-MRME"),
        Q("What is a map?", "A drawing of a place seen from above", [["A kind of photograph from the ground", "word-guess"], ["A story about a journey", "word-guess"]], "From above.", "OS-BOOKLET", true)
      ]),
      lv(2, "observe", "compass-points", [
        { say: "A compass shows direction. The four main points are north, east, south and west.", svg: gmCompassSVG("Four main points", 0), fact: "Pupils use the eight points of a compass (National Curriculum).", words: [["compass", "a tool that shows direction"]] },
        { say: "Between them are four more points: north-east, south-east, south-west and north-west. That makes eight points in all.", svg: gmCompassSVG("Eight points", 1), predict: P("How many compass points are there in all?", ["Eight", "Four", "Twelve"], 0, "Eight."), fact: "The National Curriculum names the eight points of a compass for key stage 2.", words: [["north-east", "the point between north and east"]] },
        { say: "If you head between south and east, you are going south-east.", svg: gmCompassSVG("Between south and east", 1), predict: P("What is between south and east?", ["South-east", "North-west", "South-west"], 0, "South-east."), fact: "South-east is the point between south and east.", words: [["direction", "the way you are going"]] },
        { say: "Opposite points sit across the circle. North is opposite south and east is opposite west.", svg: gmCompassSVG("Opposites", 1), fact: "North is opposite south, east is opposite west.", words: [["opposite", "on the other side"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Main point or in-between?", hint: "Four are main points. Four sit between them.",
        bins: [{ id: "main", label: "Main point" }, { id: "mid", label: "In-between point" }],
        items: [{ id: "n", label: "North", icon: "ruler", bin: "main" }, { id: "e", label: "East", icon: "ruler", bin: "main" }, { id: "s", label: "South", icon: "ruler", bin: "main" }, { id: "ne", label: "North-east", icon: "pen", bin: "mid" }, { id: "sw", label: "South-west", icon: "pen", bin: "mid" }, { id: "nw", label: "North-west", icon: "pen", bin: "mid" }] }, SORTCFG) }, [
        Q("How many points does the National Curriculum name on a compass?", "Eight", [["Four", "number-swap"], ["Sixteen", "number-swap"]], "Eight.", "NC-GEO-KS2"),
        Q("Which direction is opposite north?", "South", [["East", "place-swap"], ["West", "place-swap"]], "South.", "NC-GEO-KS2"),
        Q("Which point is between north and east?", "North-east", [["South-west", "place-swap"], ["North-west", "place-swap"]], "North-east.", "NC-GEO-KS2"),
        Q("Which point is between south and west?", "South-west", [["North-east", "place-swap"], ["South-east", "place-swap"]], "South-west.", "NC-GEO-KS2"),
        Q("Which direction is opposite east?", "West", [["North", "place-swap"], ["South", "place-swap"]], "West.", "NC-GEO-KS2"),
        Q("What does a compass show?", "Direction", [["Distance", "word-guess"], ["Height", "word-guess"]], "Direction.", "NC-GEO-KS2", true)
      ]),
      lv(3, "infer", "symbols-and-key", [
        { say: "Symbols are small pictures or shapes. A key tells you what each one means.", svg: gmKeySVG("A key to read the map", 5), fact: "Ordnance Survey uses different shapes, colours and symbols to show roads, buildings, rivers and other features.", words: [["symbol", "a small picture or shape that stands for something"]] },
        { say: "On an OS Explorer map the public footpaths are green. On an OS Landranger map they are magenta.", svg: tpCards("Footpath colour", [["Explorer", "Green"], ["Landranger", "Magenta"]], ["#17856b", "#8a4a9e"]), predict: P("What colour are footpaths on an OS Explorer map?", ["Green", "Magenta", "Black"], 0, "Green."), fact: "On a 1:25,000 OS Explorer map, public rights of way are green; on a 1:50,000 OS Landranger map they are magenta (Ordnance Survey).", words: [["footpath", "a path for people on foot"]] },
        { say: "Landranger maps include some different symbols from Explorer maps, so always check the key for the map in your hands.", svg: tpChain(["Explorer symbols", "Landranger symbols", "Check the key"]), fact: "OS Landranger 1:50,000 maps include some different symbols from OS Explorer maps (Ordnance Survey).", words: [["Explorer", "the 1:25,000 OS map"]] },
        { say: "You can also invent symbols for your own sketch map. Draw a key so others can read it.", svg: gmKeySVG("Draw your own key", 5), fact: "You can invent your own symbols for things on your own sketch map (Ordnance Survey).", words: [["sketch map", "a quick map you draw yourself"]] }
      ], { engine: "predict", cfg: { title: "Reading symbols", beats: [
        { say: "You see a dashed green line on an Explorer map.", svg: gmKeySVG("A dashed green line", 5), reveal: tpChain(["Dashed green line", "OS Explorer map", "A public footpath"]), predict: P("What is a green line on an Explorer map?", ["A public footpath", "A railway", "A river"], 0, "A footpath.") },
        { say: "The same footpath is shown on a Landranger map.", svg: tpChain(["Landranger map", "?"]), reveal: tpChain(["Landranger map", "Footpaths are magenta"]), predict: P("What colour is it on a Landranger map?", ["Magenta", "Green", "Blue"], 0, "Magenta.") },
        { say: "A symbol you do not know appears.", svg: tpChain(["Unknown symbol", "?"]), reveal: tpChain(["Unknown symbol", "Check the key"]), predict: P("What should you do first?", ["Check the key", "Guess", "Turn the map over"], 0, "Check the key.") }
      ] } }, [
        Q("What colour are public footpaths on an OS Explorer map?", "Green", [["Magenta", "material-guess"], ["Black", "material-guess"]], "Green.", "OS-MRME"),
        Q("What colour are public rights of way on an OS Landranger map?", "Magenta", [["Green", "material-guess"], ["Yellow", "material-guess"]], "Magenta.", "OS-MRME"),
        Q("Which map has some different symbols from the Explorer map?", "The Landranger map", [["No map at all", "false-certainty"], ["A globe", "false-certainty"]], "Landranger.", "OS-SYMBOLS"),
        Q("Who can invent symbols for a sketch map?", "Anyone drawing it", [["Only the government", "false-certainty"], ["Nobody", "false-certainty"]], "You can.", "OS-BOOKLET"),
        Q("Which scale does the Explorer map use?", "1:25,000", [["1:2,500", "number-swap"], ["1:250,000", "number-swap"]], "1:25,000.", "OS-SCALES"),
        Q("What is a symbol?", "A small picture or shape that stands for something", [["A word in a story", "word-guess"], ["A kind of path", "word-guess"]], "Stands for something.", "OS-BOOKLET", true)
      ]),
      lv(4, "evidence", "check-map-claims", [
        { say: "Claim one: north is at the top of an Ordnance Survey map. The OS says they are always printed that way.", svg: gmCompassSVG("North at the top", 0), fact: "Ordnance Survey maps are always printed so that north is at the top of the sheet.", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: every map is drawn at the same scale. The OS has maps at 1:25,000, 1:50,000, 1:250,000 and more.", svg: gmScaleSVG("Two different scales", 1), fact: "OS Explorer is 1:25,000 and OS Landranger is 1:50,000 (Ordnance Survey).", words: [["scale", "how much smaller the map is than the real place"]] },
        { say: "Claim three: a four-figure reference gives an exact spot. The Ramblers say it gives a rough location covering the whole square.", svg: gmGridSVG("A whole square", 1, [18, 50]), fact: "Four-figure grid references give a rough location that covers the grid square (Ramblers).", words: [["exact", "right to the very spot"]] },
        { say: "Claim four: a six-figure reference is more accurate. The RGS says the extra two figures give the location within the square.", svg: gmGridSVG("A spot in the square", 1, [18, 50], [0.6, 0.4]), fact: "Six-figure references give a more accurate reading because two more figures locate the spot within the square (Royal Geographical Society).", words: [["accurate", "close to the true place"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Map skills: Mia says every map in the world uses the same scale.", "Is Mia right?", "No, OS maps come at 1:25,000, 1:50,000 and other scales", [["Yes, all maps use one scale", "overclaim"], ["Yes, but only paper maps", "overclaim"]], "Scales differ.", "OS-SCALES"),
        CL("Map skills: Sam says a four-figure grid reference points to one exact spot.", "Is Sam right?", "No, it covers the whole grid square", [["Yes, it is exact", "overclaim"], ["Yes, to the centimetre", "overclaim"]], "A whole square.", "RAMBLERS"),
        CL("Map skills: Noor says north is at the top of an OS map.", "Is Noor right?", "Yes, OS maps are always printed that way", [["No, it varies on each map", "false-certainty"], ["No, north is at the bottom", "false-certainty"]], "North at top.", "OS-MRME")
      ] } }, [
        Q("Which is more accurate, a four-figure or a six-figure reference?", "Six-figure", [["Four-figure", "word-guess"], ["They are the same", "word-guess"]], "Six-figure.", "RGS-GRID"),
        Q("What does a four-figure reference cover?", "A whole grid square", [["A single door", "overclaim"], ["A whole county", "overclaim"]], "The square.", "RAMBLERS"),
        Q("Do all maps use one scale?", "No, there are several", [["Yes, always", "overclaim"], ["Yes, on paper", "overclaim"]], "Several.", "OS-SCALES"),
        Q("Which direction is at the top of an OS map?", "North", [["South", "place-swap"], ["East", "place-swap"]], "North.", "OS-MRME"),
        Q("What does the Landranger scale read?", "1:50,000", [["1:500", "number-swap"], ["1:500,000", "number-swap"]], "1:50,000.", "OS-SCALES"),
        Q("What does exact mean?", "Right to the very spot", [["Roughly nearby", "word-guess"], ["Far away", "word-guess"]], "Very spot.", "RAMBLERS", true)
      ]),
      lv(5, "explain", "grid-references", [
        { say: "OS maps are covered in blue grid lines. The lines running up and down are called eastings. The lines running across are called northings.", svg: gmGridSVG("Eastings and northings", 0), fact: "The grid lines on an OS map are called eastings (along the corridor) and northings (up the stairs) (Ordnance Survey).", words: [["easting", "a grid line number along the bottom"]] },
        { say: "Remember: along the corridor, then up the stairs. Read the easting first, then the northing.", svg: gmGridSVG("Corridor first", 1, [18, 50]), predict: P("Which do you read first?", ["The easting, along the corridor", "The northing, up the stairs"], 0, "Easting first."), fact: "Always remember: along the corridor, then up the stairs (Ordnance Survey).", words: [["northing", "a grid line number up the side"]] },
        { say: "A square's four-figure reference uses the lines that cross at its bottom left corner. The square shown is easting 18 and northing 50, so 1850.", svg: gmGridSVG("Square 1850", 2, [18, 50]), fact: "Each square has a grid reference from the easting and northing that cross in its bottom left corner (Ordnance Survey).", words: [["grid reference", "numbers that name a square on the map"]] },
        { say: "For six figures, imagine the square cut into ten sections each way. The extra figures say how far along and how far up.", svg: gmGridSVG("Ten parts each way", 2, [18, 50], [0.6, 0.4]), fact: "In your head, divide all sides of the square into ten equal sections to give a six-figure reference (Ordnance Survey).", words: [["six-figure", "a grid reference with three numbers each way"]] }
      ], { engine: "explain", cfg: { title: "Reading a grid reference", hint: "Along the corridor, then up the stairs.", cases: [
        { story: "Map skills: how do you build a four-figure reference?", slots: [
          SL("First read the...", "easting (along)", [["northing (up)", "word-guess"], ["scale", "word-guess"]], "Easting first."),
          SL("Then read the...", "northing (up)", [["easting (along)", "word-guess"], ["key", "word-guess"]], "Northing second."),
          SL("Use the lines that cross at the square's...", "bottom left corner", [["top right corner", "place-swap"], ["centre", "place-swap"]], "Bottom left."),
          SL("Squares 18 and 50 give...", "1850", [["5018", "number-swap"], ["1805", "number-swap"]], "1850.")] },
        { story: "Map skills: what do the extra figures do?", slots: [
          SL("A six-figure reference has...", "six numbers", [["four numbers", "number-swap"], ["two numbers", "number-swap"]], "Six."),
          SL("It splits each square into...", "ten parts each way", [["two parts each way", "number-swap"], ["one part", "number-swap"]], "Ten."),
          SL("It names a spot that is more...", "accurate", [["blurry", "word-guess"], ["random", "word-guess"]], "More accurate."),
          SL("It still starts with the...", "easting", [["scale", "word-guess"], ["key", "word-guess"]], "Easting.")] }
      ] } }, [
        Q("Which grid lines run along the corridor?", "Eastings", [["Northings", "word-guess"], ["Contours", "word-guess"]], "Eastings.", "OS-GRIDQG"),
        Q("Which grid lines go up the stairs?", "Northings", [["Eastings", "word-guess"], ["Scales", "word-guess"]], "Northings.", "OS-GRIDQG"),
        Q("Which number do you read first in a grid reference?", "The easting", [["The northing", "word-guess"], ["The scale", "word-guess"]], "Easting first.", "OS-GRIDQG"),
        Q("Which corner of a square gives its reference?", "Bottom left", [["Top right", "place-swap"], ["Top left", "place-swap"]], "Bottom left.", "OS-GRIDQG"),
        Q("Into how many sections do you divide a square side for six figures?", "Ten", [["Two", "number-swap"], ["Four", "number-swap"]], "Ten.", "OS-GRIDQG"),
        Q("What is a grid reference?", "Numbers that name a place on the map", [["A kind of key", "word-guess"], ["A type of compass", "word-guess"]], "Names a place.", "OS-GRIDQG", true)
      ]),
      lv(6, "compare", "scale-numbers", [
        { say: "On a 1:25,000 map, 4 cm shows 1 km on the ground. Each grid square is 1 km by 1 km.", svg: gmScaleSVG("1:25,000", 0), fact: "On a 1:25,000 map every 1 cm represents 250 metres, which is 4 cm to 1 km; each grid square is 1 km by 1 km (Ordnance Survey).", words: [["kilometre", "a thousand metres"]] },
        { say: "On a 1:50,000 map, only 2 cm shows 1 km. The same walk takes up less paper.", svg: gmScaleSVG("1:50,000", 1), fact: "A 1:50,000 map is 2 cm to 1 km (Ordnance Survey).", words: [["ratio", "a way of comparing two numbers"]] },
        { say: "More detail needs a bigger scale. 1:25,000 shows most paths and buildings. 1:50,000 shows roads and large paths.", svg: tpCards("What each shows", [["1:25,000", "Paths and|buildings"], ["1:50,000", "Roads and|large paths"]], ["#2f5fd0", "#17856b"]), fact: "1:25,000 shows most paths and individual buildings; 1:50,000 shows roads, large paths and some individual features (Ordnance Survey).", words: [["detail", "small features that you can see"]] },
        { say: "Squares tell you the size. A four-figure reference names a 1 km square. A six-figure reference names a 100 m square.", svg: tpCards("Reference size", [["Four-figure", "1 km square"], ["Six-figure", "100 m square"]], ["#8a4a9e", "#c8761f"]), fact: "A four-figure reference indicates a 1 km by 1 km square; a six-figure reference indicates a 100 m by 100 m square (Ordnance Survey).", words: [["metre", "a length of 100 centimetres"]] }
      ], { engine: "explain", cfg: { title: "Scale and size", hint: "Use the cards.", cases: [
        { story: "Map skills: how big are map squares and scales?", slots: [
          SL("On a 1:25,000 map 1 km is...", "4 cm", [["2 cm", "number-swap"], ["40 cm", "number-swap"]], "4 cm."),
          SL("On a 1:50,000 map 1 km is...", "2 cm", [["4 cm", "number-swap"], ["20 cm", "number-swap"]], "2 cm."),
          SL("A grid square is...", "1 km by 1 km", [["100 m by 100 m", "number-swap"], ["10 km by 10 km", "number-swap"]], "1 km."),
          SL("The 1:25,000 map shows...", "more detail", [["less detail", "false-certainty"], ["no detail", "false-certainty"]], "More.")] },
        { story: "Map skills: how precise is each reference?", slots: [
          SL("A four-figure reference names a...", "1 km square", [["100 m square", "number-swap"], ["10 km square", "number-swap"]], "1 km."),
          SL("A six-figure reference names a...", "100 m square", [["1 km square", "number-swap"], ["10 m square", "number-swap"]], "100 m."),
          SL("A kilometre is...", "a thousand metres", [["a hundred metres", "number-swap"], ["ten metres", "number-swap"]], "1,000 m."),
          SL("The more figures, the more...", "precise", [["vague", "word-guess"], ["mysterious", "word-guess"]], "Precise.")] }
      ] } }, [
        Q("How many centimetres show 1 km on a 1:25,000 map?", "4", [["2", "number-swap"], ["40", "number-swap"]], "4 cm.", "OS-PEASY"),
        Q("How many centimetres show 1 km on a 1:50,000 map?", "2", [["4", "number-swap"], ["20", "number-swap"]], "2 cm.", "OS-PEASY"),
        Q("How big is each grid square on these maps?", "1 km by 1 km", [["100 m by 100 m", "number-swap"], ["10 km by 10 km", "number-swap"]], "1 km by 1 km.", "OS-PEASY"),
        Q("What size square does a six-figure reference name?", "100 m by 100 m", [["1 km by 1 km", "number-swap"], ["10 km by 10 km", "number-swap"]], "100 m square.", "OS-EXPLAIN"),
        Q("What does 1 cm stand for on a 1:25,000 map?", "250 metres", [["25 metres", "number-swap"], ["2.5 kilometres", "number-swap"]], "250 m.", "OS-PEASY"),
        Q("How many metres are in a kilometre?", "1,000", [["100", "number-swap"], ["10", "number-swap"]], "1,000.", "OS-PEASY", true)
      ]),
      lv(7, "calculate", "distance-sums", [
        { say: "On a 1:25,000 map 4 cm is 1 km. So 8 cm is 2 km. 8 divided by 4 is 2.", svg: gmScaleSVG("4 cm to 1 km", 0), predict: P("How far is 8 cm on a 1:25,000 map?", ["2 km", "4 km", "8 km"], 0, "2 km."), fact: "On a 1:25,000 map, 4 cm is 1 km (Ordnance Survey).", words: [["distance", "how far it is between two places"]] },
        { say: "On a 1:50,000 map 2 cm is 1 km. So 8 cm is 4 km. 8 divided by 2 is 4.", svg: gmScaleSVG("2 cm to 1 km", 1), predict: P("How far is 8 cm on a 1:50,000 map?", ["4 km", "2 km", "16 km"], 0, "4 km."), fact: "A 1:50,000 map is 2 cm to 1 km (Ordnance Survey).", words: [["divide", "to share equally"]] },
        { say: "Every 1 cm on a 1:25,000 map is 25,000 cm on the ground. That is 250 metres.", svg: tpChain(["1 cm", "25,000 cm", "250 m"]), predict: P("What is 25,000 cm in metres?", ["250 m", "25 m", "2,500 m"], 0, "250 m."), fact: "On a 1:25,000 map every 1 cm represents 25,000 cm, which is 250 metres (Ordnance Survey).", words: [["centimetre", "one hundredth of a metre"]] },
        { say: "Counting squares: each square is 1 km, so a straight line across five squares is 5 km.", svg: gmGridSVG("Count the squares", 1, [18, 50]), predict: P("How far is five 1 km squares in a straight line?", ["5 km", "50 km", "0.5 km"], 0, "5 km."), fact: "Each grid square is 1 km by 1 km, so counting the squares you cross in a straight line estimates the distance (Ordnance Survey).", words: [["estimate", "a careful guess"]] },
        { say: "Check: 12 cm on a 1:25,000 map is 3 km, because 12 divided by 4 is 3.", svg: tpChain(["12 cm", "divide by 4", "3 km"]), predict: P("What is 12 cm on a 1:25,000 map?", ["3 km", "6 km", "48 km"], 0, "3 km."), fact: "Four centimetres is a kilometre, so 12 cm is 3 km on a 1:25,000 map.", words: [["calculate", "to work out by using numbers"]] }
      ], { engine: "predict", cfg: { title: "Distance sums", beats: [
        { say: "A path measures 12 cm on a 1:25,000 map.", svg: tpChain(["12 cm", "?"]), reveal: tpChain(["12 cm", "divide by 4", "3 km"]), predict: P("How long is the path?", ["3 km", "6 km", "48 km"], 0, "3 km.") },
        { say: "A path measures 10 cm on a 1:50,000 map.", svg: tpChain(["10 cm", "?"]), reveal: tpChain(["10 cm", "divide by 2", "5 km"]), predict: P("How long is the path?", ["5 km", "20 km", "10 km"], 0, "5 km.") },
        { say: "A walk crosses six grid squares in a straight line.", svg: gmGridSVG("Six squares", 0), reveal: tpChain(["Six squares", "1 km each", "6 km"]), predict: P("How long is the walk?", ["6 km", "60 km", "0.6 km"], 0, "6 km.") }
      ] } }, [
        Q("How far is 8 cm on a 1:25,000 map?", "2 km", [["4 km", "calc-slip"], ["8 km", "calc-slip"]], "2 km.", "OS-PEASY"),
        Q("How far is 8 cm on a 1:50,000 map?", "4 km", [["2 km", "calc-slip"], ["16 km", "calc-slip"]], "4 km.", "OS-PEASY"),
        Q("How far is 12 cm on a 1:25,000 map?", "3 km", [["6 km", "calc-slip"], ["48 km", "calc-slip"]], "3 km.", "OS-PEASY"),
        Q("How far is 10 cm on a 1:50,000 map?", "5 km", [["20 km", "calc-slip"], ["10 km", "calc-slip"]], "5 km.", "OS-PEASY"),
        Q("How many metres is 25,000 cm?", "250", [["25", "calc-slip"], ["2,500", "calc-slip"]], "250 m.", "OS-PEASY"),
        Q("What is 12 divided by 4?", "3", [["8", "calc-slip"], ["48", "calc-slip"]], "3.", "OS-PEASY", true)
      ]),
      lv(8, "interpret", "choose-a-scale", [
        { say: "Different jobs need different maps. A driver needs roads, not every building.", svg: tpChain(["Driving", "1:250,000", "Roads, few features"]), fact: "1:250,000 shows roads and few other features, ideal for driving (Ordnance Survey).", words: [["feature", "something you can see on a map"]] },
        { say: "A cyclist or holiday-maker uses 1:50,000. It shows roads, large paths and some individual features.", svg: tpChain(["Cycling", "1:50,000", "Roads, large paths"]), fact: "1:50,000 shows roads, large paths and some individual features (Ordnance Survey).", words: [["Landranger", "the 1:50,000 OS map"]] },
        { say: "A walker uses 1:25,000. It shows most paths and individual buildings.", svg: tpChain(["Walking", "1:25,000", "Paths and buildings"]), fact: "1:25,000 shows most paths and individual buildings, with enough detail for walking (Ordnance Survey).", words: [["Explorer", "the 1:25,000 OS map"]] },
        { say: "A builder needs the smallest area in the most detail: 1:1,250.", svg: tpChain(["Building", "1:1,250", "Small area, great detail"]), fact: "1:1,250 shows a small area and is normally used for building and construction (Ordnance Survey).", words: [["construction", "building something"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Which map?", hint: "More detail comes with a bigger scale.",
        bins: [{ id: "road", label: "Roads and few features" }, { id: "path", label: "Paths and buildings" }],
        items: [{ id: "drive", label: "A drive to another city", icon: "ruler", bin: "road" }, { id: "plan", label: "Planning a long road trip", icon: "paper", bin: "road" }, { id: "walk", label: "A walk with a footpath", icon: "pen", bin: "path" }, { id: "farm", label: "Finding a single farm building", icon: "home", bin: "path" }, { id: "hike", label: "A hill walk with paths", icon: "block", bin: "path" }, { id: "ring", label: "Seeing major roads between towns", icon: "ruler", bin: "road" }] }, SORTCFG) }, [
        Q("Which scale is ideal for driving?", "1:250,000", [["1:25,000", "number-swap"], ["1:1,250", "number-swap"]], "1:250,000.", "OS-SCALES"),
        Q("Which scale shows most paths and individual buildings?", "1:25,000", [["1:250,000", "number-swap"], ["1:50,000", "number-swap"]], "1:25,000.", "OS-SCALES"),
        Q("Which scale is normally used for building and construction?", "1:1,250", [["1:50,000", "number-swap"], ["1:250,000", "number-swap"]], "1:1,250.", "OS-SCALES"),
        Q("Which OS map shows roads, large paths and some features?", "Landranger", [["Explorer", "word-guess"], ["None", "word-guess"]], "Landranger.", "OS-SCALES"),
        Q("Which OS map is the 1:25,000 one?", "Explorer", [["Landranger", "word-guess"], ["Globe", "word-guess"]], "Explorer.", "OS-SCALES"),
        Q("What is a feature on a map?", "Something you can see on it", [["A kind of ruler", "word-guess"], ["A type of road sign", "word-guess"]], "Something shown.", "OS-SCALES", true)
      ]),
      lv(9, "distinguish", "explorer-or-landranger", [
        { say: "Explorer and Landranger maps are both Ordnance Survey maps. They differ in scale, symbols and path colours.", svg: tpCards("Two maps", [["Explorer", "1:25,000"], ["Landranger", "1:50,000"]], ["#c8761f", "#8a4a9e"]), fact: "OS Explorer maps are 1:25,000 and OS Landranger maps are 1:50,000 (Ordnance Survey).", words: [["differ", "to be unlike something"]] },
        { say: "On Explorer maps, public rights of way are green. On Landranger maps, they are magenta.", svg: tpCards("Path colour", [["Explorer", "Green"], ["Landranger", "Magenta"]], ["#17856b", "#8a4a9e"]), fact: "Public rights of way are green on 1:25,000 maps and magenta on 1:50,000 maps (Ordnance Survey).", words: [["right of way", "a path the public may use"]] },
        { say: "Some symbols differ, so always check the key for your own map.", svg: tpChain(["Different map", "Different symbols", "Check the key"]), fact: "OS Landranger 1:50,000 maps include some different symbols (Ordnance Survey).", words: [["check", "to make sure"]] },
        { say: "Squares are the same size on both: 1 km by 1 km. But 1 km is 4 cm on one and 2 cm on the other.", svg: gmScaleSVG("Same square, different size", 1), fact: "The grid squares are each 1 km by 1 km; 1 km is 4 cm on a 1:25,000 map and 2 cm on a 1:50,000 map.", words: [["compare", "to look at how things are alike or different"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Map skills: Ben says footpaths are green on every Ordnance Survey map.", "Is Ben right?", "No, on Landranger maps they are magenta", [["Yes, always green", "overclaim"], ["Yes, but only in Wales", "overclaim"]], "Colours differ.", "OS-MRME"),
        CL("Map skills: Ava says 1 km is the same length on Explorer and Landranger maps.", "Is Ava right?", "No, it is 4 cm on one and 2 cm on the other", [["Yes, always 4 cm", "overclaim"], ["Yes, always 2 cm", "overclaim"]], "Lengths differ.", "OS-PEASY"),
        CL("Map skills: Omar says Explorer maps show most paths and individual buildings.", "Is Omar right?", "Yes, at 1:25,000 they do", [["No, they show only roads", "false-certainty"], ["No, they show only the sea", "false-certainty"]], "Paths and buildings.", "OS-SCALES")
      ] } }, [
        Q("Which OS map has green public rights of way?", "The Explorer map", [["The Landranger map", "word-guess"], ["Neither", "word-guess"]], "Explorer.", "OS-MRME"),
        Q("Which OS map has magenta public rights of way?", "The Landranger map", [["The Explorer map", "word-guess"], ["Neither", "word-guess"]], "Landranger.", "OS-MRME"),
        Q("Which scale is the Landranger map?", "1:50,000", [["1:25,000", "number-swap"], ["1:5,000", "number-swap"]], "1:50,000.", "OS-SCALES"),
        Q("How long is a 1 km grid square on a 1:50,000 map?", "2 cm", [["4 cm", "number-swap"], ["20 cm", "number-swap"]], "2 cm.", "OS-PEASY"),
        Q("What should you check when the symbols differ?", "The key", [["The scale only", "word-guess"], ["The compass only", "word-guess"]], "The key.", "OS-SYMBOLS"),
        Q("What does differ mean?", "To be unlike something", [["To be the same", "false-certainty"], ["To be heavy", "word-guess"]], "Unlike.", "OS-SCALES", true)
      ]),
      lv(10, "imagine", "plan-a-route", [
        { say: "Imagine planning a walk. You start in square 17 49 and want to reach square 19 50.", svg: gmGridSVG("Start and finish", 1, [17, 49]), fact: "Grid references name squares so a route can be planned.", words: [["route", "the way you take to get somewhere"]] },
        { say: "Use the compass. The finish is east and a little north of the start. So head east, then north.", svg: gmCompassSVG("East, then north", 1), predict: P("Which way do you head first?", ["East", "West", "South"], 0, "East."), fact: "A compass gives directions such as east and north.", words: [["head", "to go in a direction"]] },
        { say: "Count squares for distance. Two squares east, one square north. At 1 km a square, that is about 3 km.", svg: gmGridSVG("Count the squares", 1, [18, 49]), predict: P("About how far is two squares east plus one north?", ["3 km", "30 km", "300 m"], 0, "3 km."), fact: "Each grid square is 1 km by 1 km, so counting squares crossed gives an estimate of distance (Ordnance Survey).", words: [["estimate", "a careful guess"]] },
        { say: "Check the key for footpaths and hazards, such as a river to cross, before you go.", svg: gmKeySVG("Plan with the key", 5), fact: "The key explains the symbols, such as footpaths, rivers and railways.", words: [["hazard", "something that could be dangerous"]] }
      ], { engine: "explain", cfg: { title: "Plan a route", hint: "Use compass, squares and key.", cases: [
        { story: "Map skills: how do you plan a walk from square 17 49 to square 19 50?", slots: [
          SL("You head...", "east, then north", [["west, then south", "place-swap"], ["only south", "place-swap"]], "East then north."),
          SL("You count the...", "grid squares crossed", [["clouds overhead", "word-guess"], ["footprints", "word-guess"]], "Squares."),
          SL("Each square is...", "1 km", [["100 m", "number-swap"], ["10 km", "number-swap"]], "1 km."),
          SL("You check the key for...", "footpaths and rivers", [["the weather forecast", "false-certainty"], ["the date", "false-certainty"]], "Footpaths.")] },
        { story: "Map skills: how do you describe your finish to a friend?", slots: [
          SL("Use a grid reference such as...", "1950", [["5019", "number-swap"], ["0519", "number-swap"]], "1950."),
          SL("Say the easting...", "first", [["last", "word-guess"], ["never", "word-guess"]], "First."),
          SL("Add a direction such as...", "north-east", [["upside-down", "word-guess"], ["sideways", "word-guess"]], "North-east."),
          SL("For a closer spot use...", "six figures", [["two figures", "number-swap"], ["one figure", "number-swap"]], "Six figures.")] }
      ] } }, [
        Q("Which direction is the finish from the start in this route?", "East and a little north", [["West and a little south", "place-swap"], ["Due south", "place-swap"]], "East then north.", "NC-GEO-KS2"),
        Q("What do you count to estimate distance on a grid map?", "The squares crossed", [["The clouds", "word-guess"], ["The trees", "word-guess"]], "Squares.", "OS-PEASY"),
        Q("What size is each grid square?", "1 km by 1 km", [["10 m by 10 m", "number-swap"], ["50 km by 50 km", "number-swap"]], "1 km.", "OS-PEASY"),
        Q("What should you check in the key for a walk?", "Footpaths and rivers", [["The date", "false-certainty"], ["The time", "false-certainty"]], "Footpaths.", "OS-MRME"),
        Q("Which number comes first in a grid reference?", "The easting", [["The northing", "word-guess"], ["The scale", "word-guess"]], "Easting.", "OS-GRIDQG"),
        Q("What is a route?", "The way you take to get somewhere", [["A kind of key", "word-guess"], ["A type of map scale", "word-guess"]], "The way.", "OS-GRIDQG", true)
      ]),
      lv(11, "connect", "put-it-together", [
        { say: "A sketch map needs a key and north. An OS map adds a scale and a grid.", svg: tpChain(["Sketch map", "Key and north", "OS map adds scale and grid"]), fact: "Pupils use symbols and keys, compass points and grid references, including on Ordnance Survey maps (National Curriculum).", words: [["combine", "to join together"]] },
        { say: "Start with the compass and the key. They tell you the direction and what the symbols mean.", svg: gmCompassSVG("Direction first", 1), fact: "North is at the top of an OS map and the key explains the symbols (Ordnance Survey).", words: [["orientate", "to find which way you are facing"]] },
        { say: "Next use the grid to name where you are. A six-figure reference narrows it to a 100 m square.", svg: gmGridSVG("Name the place", 2, [18, 50], [0.6, 0.4]), predict: P("What does a six-figure reference name?", ["A 100 m square", "A 1 km square", "A whole county"], 0, "100 m."), fact: "A six-figure reference indicates a 100 m by 100 m square (Ordnance Survey).", words: [["pinpoint", "to find the exact place"]] },
        { say: "Finally the scale tells you the distance. 4 cm on a 1:25,000 map is 1 km.", svg: gmScaleSVG("Then the scale", 1), predict: P("What is 4 cm on a 1:25,000 map?", ["1 km", "4 km", "250 m"], 0, "1 km."), fact: "On a 1:25,000 map, 4 cm is 1 km (Ordnance Survey).", words: [["measure", "to find the size of something"]] }
      ], { engine: "predict", cfg: { title: "Using every tool", beats: [
        { say: "You want to know what a green dashed line is.", svg: gmKeySVG("Which tool?", 5), reveal: tpChain(["Green dashed line", "Look in the key", "A public footpath"]), predict: P("Which tool helps?", ["The key", "The scale", "The compass"], 0, "The key.") },
        { say: "You want to tell a friend exactly where a farm is.", svg: gmGridSVG("Which tool?", 1, [18, 50]), reveal: tpChain(["Where is the farm?", "Use the grid", "Easting first, then northing"]), predict: P("Which tool helps?", ["The grid", "The key", "The scale"], 0, "The grid.") },
        { say: "You want to know how far you must walk.", svg: gmScaleSVG("Which tool?", 1), reveal: tpChain(["How far?", "Use the scale", "4 cm = 1 km"]), predict: P("Which tool helps?", ["The scale", "The compass", "The key"], 0, "The scale.") }
      ] } }, [
        Q("Which tool tells you what a symbol means?", "The key", [["The scale", "word-guess"], ["The compass", "word-guess"]], "Key.", "OS-MRME"),
        Q("Which tool tells you how far away a place is?", "The scale", [["The key", "word-guess"], ["The grid", "word-guess"]], "Scale.", "OS-PEASY"),
        Q("Which tool names a place using numbers?", "The grid", [["The key", "word-guess"], ["The compass", "word-guess"]], "Grid.", "OS-GRIDQG"),
        Q("Which tool tells you direction?", "The compass", [["The grid", "word-guess"], ["The scale", "word-guess"]], "Compass.", "NC-GEO-KS2"),
        Q("What does a six-figure reference name?", "A 100 m square", [["A 1 km square", "number-swap"], ["A county", "number-swap"]], "100 m.", "OS-EXPLAIN"),
        Q("What does pinpoint mean?", "To find the exact place", [["To lose a place", "false-certainty"], ["To draw a circle", "word-guess"]], "Exact place.", "RGS-GRID", true)
      ]),
      lv(12, "synthesise", "rules-or-choices", [
        { say: "Some map facts are fixed rules. North is at the top of an OS map. Read the easting before the northing.", svg: tpChain(["North at top", "Easting first", "Fixed rules"]), fact: "OS maps are always printed with north at the top; along the corridor, then up the stairs (Ordnance Survey).", words: [["rule", "something that is always done the same way"]] },
        { say: "Some things are choices. You choose which scale suits your job, and you can invent your own symbols for a sketch map.", svg: tpChain(["Choose a scale", "Invent symbols", "Choices"]), fact: "Different scales suit driving, cycling and walking; you can invent your own symbols for a sketch map (Ordnance Survey).", words: [["choice", "something you decide for yourself"]] },
        { say: "Some things must be checked. Symbols and path colours can differ between maps, so check the key each time.", svg: tpChain(["Different maps", "Different symbols", "Check the key"]), fact: "Landranger maps include some different symbols from Explorer maps (Ordnance Survey).", words: [["verify", "to check that something is right"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Rule or choice?", hint: "Rules never change. Choices depend on the job.",
        bins: [{ id: "rule", label: "A fixed rule" }, { id: "choice", label: "A choice or a check" }],
        items: [{ id: "north", label: "North is at the top of an OS map", icon: "paper", bin: "rule" }, { id: "east", label: "Read the easting first", icon: "paper", bin: "rule" }, { id: "grid", label: "OS grid squares are 1 km by 1 km", icon: "paper", bin: "rule" }, { id: "scale", label: "Which scale to use for a job", icon: "ruler", bin: "choice" }, { id: "sym", label: "Which symbols to draw on a sketch map", icon: "pen", bin: "choice" }, { id: "path", label: "Which colour a path is on this map", icon: "beads", bin: "choice" }] }, SORTCFG) }, [
        Q("Which of these is a fixed rule on OS maps?", "North is at the top", [["Every map has the same scale", "false-certainty"], ["Every path is green", "false-certainty"]], "North at top.", "OS-MRME"),
        Q("Which of these is a choice?", "Which scale suits your job", [["Reading the easting first", "false-certainty"], ["North being at the top", "false-certainty"]], "Scale.", "OS-SCALES"),
        Q("Which number is read first in a grid reference?", "The easting", [["The northing", "word-guess"], ["The scale", "word-guess"]], "Easting.", "OS-GRIDQG"),
        Q("Who is allowed to invent symbols on their own sketch map?", "The person drawing it", [["Only Ordnance Survey", "false-certainty"], ["Nobody", "false-certainty"]], "You can.", "OS-BOOKLET"),
        Q("What should you do when symbols may differ between maps?", "Check the key", [["Guess", "false-certainty"], ["Ignore them", "false-certainty"]], "Check.", "OS-SYMBOLS"),
        Q("What does verify mean?", "To check that something is right", [["To hide something", "word-guess"], ["To draw something", "word-guess"]], "Check.", "OS-SYMBOLS", true)
      ])
    ]
  });
})();
