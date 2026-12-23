// Extra Social Studies X1: The rock cycle (geology). 12 levels. Prefix gb.

function gbRockSVG(cap, n) {
  let s = tpBg(cap, "#e9eef2", "#eef1e6");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  const ST = 'stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
  if (n === 1) {
    const box = function (x, y, w, t, c) { return '<rect x="' + (x - w / 2) + '" y="' + (y - 13) + '" width="' + w + '" height="26" rx="8" fill="' + c + '" ' + ST + "/>" + T(x, y + 4, t, 11); };
    const arrow = function (x1, y1, x2, y2, lab, lx, ly) {
      const a = Math.atan2(y2 - y1, x2 - x1), h = 7;
      const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + INK + '" stroke-width="2"/><polygon points="' + x2 + "," + y2 + " " + p1[0] + "," + p1[1] + " " + p2[0] + "," + p2[1] + '" fill="' + INK + '"/>' + T(lx, ly, lab, 9);
    };
    let g = '<g data-seq="0/3" data-rise="6" data-ms="520">' + box(200, 70, 120, "Magma or lava", "#f2c9a0") + box(335, 112, 90, "Igneous", "#c9ccd6") + box(65, 112, 100, "Metamorphic", "#d6c4e2") + box(200, 176, 100, "Sedimentary", "#e8d9a8") + box(50, 176, 80, "Sediments", "#f3ecd0") + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="520">' + arrow(250, 80, 316, 100, "cools", 300, 82) + arrow(138, 168, 107, 128, "heat, pressure", 100, 150) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="520">' + arrow(290, 120, 118, 120, "heat, pressure", 204, 114) + arrow(100, 104, 152, 78, "melts", 112, 84) + arrow(92, 176, 148, 176, "compacts, cements", 118, 196) + "</g>";
    return s + g + kCap(cap);
  }
  const panel = function (x, c) { return '<rect x="' + x + '" y="54" width="112" height="92" rx="8" fill="' + c + '" ' + ST + "/>"; };
  const crystal = function (cx, cy, r, a, c) { const p = []; for (let i = 0; i < 4; i++) { const t = a + i * Math.PI / 2; p.push((cx + r * Math.cos(t) * (i % 2 ? 0.6 : 1)).toFixed(1) + "," + (cy + r * Math.sin(t) * (i % 2 ? 0.6 : 1)).toFixed(1)); } return '<polygon points="' + p.join(" ") + '" fill="' + c + '" stroke="' + INK + '" stroke-width="0.8"/>'; };
  let ig = panel(24, "#9a9aa6");
  [[44, 76, 9, 0.3], [70, 70, 8, 1.2], [96, 80, 9, 2.4], [124, 74, 8, 0.8], [50, 104, 9, 1.9], [80, 100, 10, 0.1], [110, 108, 8, 2.9], [132, 120, 8, 1.5], [60, 130, 8, 0.6], [92, 130, 9, 2.2]].forEach(function (c) { ig += crystal(c[0], c[1], c[2], c[3], "#d9d9e2"); });
  let se = panel(144, "#e8d9a8");
  se += '<rect x="144" y="84" width="112" height="3" fill="#b8a56a"/><rect x="144" y="112" width="112" height="3" fill="#b8a56a"/>';
  se += '<ellipse cx="190" cy="100" rx="13" ry="7" fill="#fbfbf4" ' + ST + '/>';
  [[226, 132, 6], [170, 132, 5], [206, 70, 4]].forEach(function (c) { se += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#a89870" ' + ST + '/>'; });
  let me = panel(264, "#cdbcd9");
  for (let i = 0; i < 6; i++) { me += '<line x1="' + (272 + i * 16) + '" y1="146" x2="' + (292 + i * 16) + '" y2="54" stroke="#6b4a7e" stroke-width="3"/>'; }
  let g = '<g data-seq="0/3" data-rise="6" data-ms="520">' + ig + T(80, 164, "Igneous", 11) + T(80, 176, "crystals every way", 9) + "</g>";
  g += '<g data-seq="1/3" data-rise="6" data-ms="520">' + se + T(200, 164, "Sedimentary", 11) + T(200, 176, "grains, maybe shells", 9) + "</g>";
  g += '<g data-seq="2/3" data-rise="6" data-ms="520">' + me + T(320, 164, "Metamorphic", 11) + T(320, 176, "crystals lined up", 9) + "</g>";
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-UNIT", text: "Oak National Academy, Rocks, weathering and soil: why is geology important? (key stage 3 geography unit): lessons include the rock cycle and the geology of the UK (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-secondary-ks3/units/rocks-weathering-and-soil-why-is-geology-important/lessons/the-rock-cycle" },
    { id: "OAK-RC", text: "Oak National Academy, The rock cycle (key stage 3): there are three types of rock, igneous, sedimentary and metamorphic; igneous rocks are volcanic rocks and examples include basalt, obsidian and granite; sedimentary rocks are formed from sediments and examples include sandstone, limestone and chalk (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-rock-cycle" },
    { id: "OAK-UK", text: "Oak National Academy, The geology of the UK (Year 8): igneous rocks are formed from cooled magma or lava, sedimentary from layers of compressed sediment, metamorphic from intense heat and pressure; England's lowland geology is dominated by sedimentary rocks such as limestone; Scotland's geology is dominated by metamorphic rocks with areas of igneous rock; in the past Britain was close to a plate boundary and there was volcanic activity; granite is igneous (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-geology-of-the-uk" },
    { id: "OAK-IG", text: "Oak National Academy, Igneous rock (key stage 3): melted rock is called lava on Earth's surface and magma underground; some substances form crystals when they freeze; crystal size depends on the rate at which melted rock cools (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/igneous-rock" },
    { id: "OAK-TYPES", text: "Oak National Academy, Types of rocks (Year 8): sedimentary rocks contain distinct grains stuck together and may contain fragments of shell or fossils, or pebbles cemented together; igneous rocks contain crystals that point in many directions; metamorphic rocks contain crystals that mostly line up; marble is metamorphic; example samples are limestone, sandstone and conglomerate, marble and gneiss, granite, basalt and pumice (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/types-of-rocks" },
    { id: "OAK-META", text: "Oak National Academy, Metamorphic rock (key stage 3): metamorphic rock forms when a rock experiences extreme pressure and temperature, particles are pushed together to form crystals, and crystals grow inside solid rock; igneous rock forms by melting, cooling and solidification (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/metamorphic-rock" },
    { id: "OAK-STEPS", text: "Oak National Academy, What are the steps in the rock cycle? (older remote lesson): metamorphic rock is formed when heat and pressure inside the Earth change igneous and sedimentary rock; sedimentary rock forms when the pressure of layers of sediment makes the sediment compact and cement; igneous rock forms when magma or lava cools (checked 23 Dec 2026).", url: "https://thenational.academy/teachers/lessons/what-are-the-steps-in-the-rock-cycle-74v6cr" },
    { id: "OAK-FOS", text: "Oak National Academy, Fossils and the rock cycle (key stage 3, Year 9): fossils are found in sedimentary rock but not in other types of rock; fossils are often the remains of living plants or animals; the rock cycle is a representation of the relationships between rock types, so pupils should not treat it as the cause of rock formation; igneous rock can change into metamorphic rock or melt into a different igneous rock (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/fossils-and-the-rock-cycle" },
    { id: "OAK-Y3", text: "Oak National Academy, Introduction to rocks (Year 3 science, Rocks and soils unit): rock occurs naturally and can be used for different purposes (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/introduction-to-rocks" },
    { id: "NG-RC", text: "National Geographic Education, The Rock Cycle: the rock cycle is a web of processes that outlines how the three major rock types, igneous, metamorphic and sedimentary, form and break down through heat and pressure over time; if a rock is heated further it melts completely and reforms as an igneous rock (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/resource-library-rock-cycle/" },
    { id: "RSC-RC", text: "Royal Society of Chemistry, What is the rock cycle? (ages 11 to 14): a lesson where students use cards to link sedimentary, metamorphic and igneous rocks through the rock cycle (checked 23 Dec 2026).", url: "https://edu.rsc.org/resources/afl-what-is-the-rock-cycle/67.article" },
    { id: "NASH-Y3", text: "Nash Mills primary school, Year 3 rocks knowledge organiser (secondary): says fossils can be found in metamorphic rocks if plants and animals were buried before the rock changed (checked 23 Dec 2026, secondary source).", url: "https://www.nashmills.herts.sch.uk/_site/data/files/migrated/science-knowledge-organisers/year-3-rocks.pdf" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-rockcycle", subject: "social", geo: true, group: "rocks", year: 5, strand: "Geology: The rock cycle", title: "The rock cycle", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "three-kinds-of-rock", [
        { say: "Rock occurs naturally. People use rock for many different purposes.", svg: gbRockSVG("Rock", 0), fact: "Rock occurs naturally and can be used for different purposes (Oak National Academy).", words: [["rock", "a hard natural material made of grains or crystals"], ["geology", "the study of rocks and how Earth is made"]] },
        { say: "There are three types of rock: igneous, sedimentary and metamorphic.", svg: tpCards("Three types", [["Igneous", "From melted rock"], ["Sedimentary", "From sediments"]], ["#8a4a9e", "#c8761f"]), predict: P("How many main types of rock are there?", ["Three", "Seven"], 0, "Three."), fact: "There are three types of rock: igneous, sedimentary and metamorphic (Oak National Academy).", words: [["igneous", "formed from cooled magma or lava"]] },
        { say: "Igneous rocks are volcanic rocks. Basalt, obsidian and granite are examples.", svg: tpCards("Igneous", [["Examples", "Basalt, granite"], ["Also", "Obsidian"]], ["#2f5fd0", "#8a4a9e"]), fact: "Igneous rocks are volcanic rocks; examples include basalt, obsidian and granite (Oak National Academy).", words: [["volcanic", "to do with volcanoes"]] },
        { say: "Sedimentary rocks form from sediments. Sandstone, limestone and chalk are examples. The third kind is metamorphic.", svg: tpCards("Sedimentary", [["Examples", "Sandstone"], ["Also", "Limestone, chalk"]], ["#c8761f", "#17856b"]), fact: "Sedimentary rocks form from sediments; examples include sandstone, limestone and chalk (Oak National Academy).", words: [["sediment", "small pieces of rock and other material that settle in layers"], ["metamorphic", "rock changed by heat and pressure"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Igneous or sedimentary?", hint: "Volcanic rock, or rock from sediments?",
        bins: [{ id: "i", label: "Igneous" }, { id: "s", label: "Sedimentary" }],
        items: [{ id: "a", label: "Basalt", icon: "block", bin: "i" }, { id: "b", label: "Granite", icon: "block", bin: "i" }, { id: "c", label: "Obsidian", icon: "block", bin: "i" }, { id: "d", label: "Sandstone", icon: "paper", bin: "s" }, { id: "e", label: "Limestone", icon: "paper", bin: "s" }, { id: "f", label: "Chalk", icon: "paper", bin: "s" }] }, SORTCFG) }, [
        Q("How many main types of rock are there?", "3", [["2", "number-swap"], ["30", "number-swap"]], "Three.", "OAK-RC"),
        Q("Which of these is a type of rock?", "Igneous", [["Ingenious", "word-guess"], ["Indigo", "word-guess"]], "Igneous.", "OAK-RC"),
        Q("Which is an example of igneous rock?", "Granite", [["Chalk", "material-guess"], ["Limestone", "material-guess"]], "Granite.", "OAK-RC"),
        Q("Which is an example of sedimentary rock?", "Sandstone", [["Basalt", "material-guess"], ["Obsidian", "material-guess"]], "Sandstone.", "OAK-RC"),
        Q("Are igneous rocks volcanic rocks?", "Yes", [["No, they come from the sea", "false-certainty"], ["No, they come from plants", "false-certainty"]], "Volcanic rocks.", "OAK-RC"),
        Q("What does geology mean?", "The study of rocks and how Earth is made", [["The study of stars", "word-guess"], ["The study of maps", "word-guess"]], "Study of rocks.", "OAK-UNIT", true)
      ]),
      lv(2, "observe", "grains-or-crystals", [
        { say: "Look closely at a rock. Sedimentary rocks contain distinct grains stuck together.", svg: gbRockSVG("Grains", 0), fact: "Sedimentary rocks contain distinct grains that are stuck together (Oak National Academy).", words: [["grain", "a tiny piece of rock or sand"]] },
        { say: "They may also contain fragments of shell or fossils, or pebbles cemented together.", svg: tpCards("Sedimentary clues", [["Look for", "Shell pieces"], ["Or", "Pebbles"]], ["#c8761f", "#17856b"]), predict: P("Which rock might hold a shell fragment?", ["Sedimentary", "Igneous"], 0, "Sedimentary."), fact: "Sedimentary rocks may contain fragments of shell or fossils, or pebbles cemented together (Oak National Academy).", words: [["cement", "to stick together firmly"]] },
        { say: "Igneous rocks contain crystals that point in many directions.", svg: tpCards("Igneous clue", [["Look for", "Crystals"], ["Pointing", "Every way"]], ["#2f5fd0", "#8a4a9e"]), fact: "Igneous rocks contain crystals that point in many directions (Oak National Academy).", words: [["crystal", "a solid with flat faces and a regular shape"]] },
        { say: "Metamorphic rocks contain crystals that mostly line up. Marble is a metamorphic rock.", svg: tpCards("Metamorphic clue", [["Look for", "Crystals"], ["Pointing", "Mostly lined up"]], ["#8a4a9e", "#c8432f"]), fact: "Metamorphic rocks contain crystals that mostly line up; marble is metamorphic (Oak National Academy).", words: [["marble", "a metamorphic rock"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Grains or crystals?", hint: "Stuck grains, or crystals?",
        bins: [{ id: "g", label: "Grains stuck together" }, { id: "c", label: "Crystals" }],
        items: [{ id: "a", label: "Limestone with a shell", icon: "paper", bin: "g" }, { id: "b", label: "Sandstone", icon: "paper", bin: "g" }, { id: "c", label: "Conglomerate with pebbles", icon: "beads", bin: "g" }, { id: "d", label: "Granite", icon: "block", bin: "c" }, { id: "e", label: "Marble", icon: "block", bin: "c" }, { id: "f", label: "Gneiss", icon: "block", bin: "c" }] }, SORTCFG) }, [
        Q("What do sedimentary rocks contain?", "Distinct grains stuck together", [["Only lava", "material-guess"], ["Only metal", "material-guess"]], "Stuck grains.", "OAK-TYPES"),
        Q("Which rock type may contain pieces of shell?", "Sedimentary", [["Igneous", "material-guess"], ["Volcanic glass", "material-guess"]], "Sedimentary.", "OAK-TYPES"),
        Q("Which rocks have crystals pointing in many directions?", "Igneous", [["Sedimentary", "material-guess"], ["Metamorphic", "material-guess"]], "Igneous.", "OAK-TYPES"),
        Q("Which rocks have crystals that mostly line up?", "Metamorphic", [["Igneous", "material-guess"], ["Sedimentary", "material-guess"]], "Metamorphic.", "OAK-TYPES"),
        Q("What type of rock is marble?", "Metamorphic", [["Igneous", "material-guess"], ["Sedimentary", "material-guess"]], "Metamorphic.", "OAK-TYPES"),
        Q("What does cement mean here?", "To stick together firmly", [["To melt", "word-guess"], ["To cool", "word-guess"]], "Stick firmly.", "OAK-TYPES", true)
      ]),
      lv(3, "infer", "how-igneous-forms", [
        { say: "Melted rock is called magma underground and lava on the surface.", svg: tpCards("Melted rock", [["Underground", "Magma"], ["On the surface", "Lava"]], ["#c8432f", "#2f5fd0"]), predict: P("What is melted rock on Earth's surface called?", ["Lava", "Magma"], 0, "Lava."), fact: "Melted rock is called lava on Earth's surface and magma underground (Oak National Academy).", words: [["magma", "melted rock underground"], ["lava", "melted rock on the surface"]] },
        { say: "The melting point of rock is very high. So rock must get very hot to melt.", svg: tpChain(["Very hot", "Rock melts"]), fact: "The melting point of rock is very high (Oak National Academy).", words: [["melting point", "the temperature at which a solid melts"]] },
        { say: "Igneous rock forms in three steps: melting, cooling and solidification.", svg: tpChain(["1. Melting", "2. Cooling", "3. Solid"]), fact: "Igneous rock forms by melting, cooling and solidification (Oak National Academy).", words: [["solidify", "to become solid"]] },
        { say: "Some substances form crystals as they freeze. The rate of cooling decides the crystal size.", svg: tpCards("Crystals", [["Forms", "As it cools"], ["Size", "Depends on rate"]], ["#8a4a9e", "#17856b"]), fact: "Crystal size depends on the rate at which melted rock cools (Oak National Academy).", words: [["rate", "how fast something happens"]] }
      ], { engine: "explain", cfg: { title: "How igneous rock forms", hint: "Melt, cool, solid.", cases: [
        { story: "Rocks: from magma to rock.", slots: [
          SL("Melted rock underground is called...", "magma", [["lava", "word-guess"], ["sediment", "word-guess"]], "Magma."),
          SL("Melted rock on the surface is called...", "lava", [["magma", "word-guess"], ["chalk", "word-guess"]], "Lava."),
          SL("When it cools it becomes...", "solid", [["a gas", "material-guess"], ["water", "material-guess"]], "Solid."),
          SL("That makes an... rock", "igneous", [["sedimentary", "material-guess"], ["metamorphic", "material-guess"]], "Igneous.")] },
        { story: "Rocks: crystals in igneous rock.", slots: [
          SL("Some substances form crystals as they...", "freeze", [["grow leaves", "false-certainty"], ["float", "false-certainty"]], "Freeze."),
          SL("Crystal size depends on the rate of...", "cooling", [["drawing", "word-guess"], ["flying", "word-guess"]], "Cooling."),
          SL("Igneous crystals point in many...", "directions", [["countries", "word-guess"], ["colours", "word-guess"]], "Directions."),
          SL("The melting point of rock is very...", "high", [["low", "false-certainty"], ["silly", "word-guess"]], "High.")] }
      ] } }, [
        Q("What is melted rock underground called?", "Magma", [["Lava", "word-guess"], ["Sediment", "word-guess"]], "Magma.", "OAK-IG"),
        Q("What is melted rock on the surface called?", "Lava", [["Magma", "word-guess"], ["Chalk", "word-guess"]], "Lava.", "OAK-IG"),
        Q("Is the melting point of rock low or very high?", "Very high", [["Very low", "false-certainty"], ["The same as ice", "false-certainty"]], "Very high.", "OAK-IG"),
        Q("What decides the size of crystals in igneous rock?", "The rate at which melted rock cools", [["The colour of the sky", "false-certainty"], ["The name of the rock", "false-certainty"]], "Cooling rate.", "OAK-IG"),
        Q("Which steps make igneous rock?", "Melting, cooling and solidification", [["Compacting and cementing", "material-guess"], ["Heat and squeezing a solid", "material-guess"]], "Melt, cool, solidify.", "OAK-META"),
        Q("What does solidify mean?", "To become solid", [["To become a gas", "word-guess"], ["To become invisible", "word-guess"]], "Become solid.", "OAK-META", true)
      ]),
      lv(4, "evidence", "check-rock-claims", [
        { say: "Claim one: marble is an igneous rock. Oak says marble is metamorphic.", svg: tpCards("Check", [["Claim", "Marble: igneous"], ["Oak says", "Metamorphic"]], ["#c8432f", "#17856b"]), fact: "Marble is a metamorphic rock (Oak National Academy).", words: [["claim", "something said to be true"]] },
        { say: "Claim two: fossils are found in every kind of rock. Oak says fossils are found in sedimentary rock, not other types.", svg: tpCards("Check", [["Claim", "Every kind"], ["Oak says", "Sedimentary"]], ["#c8432f", "#17856b"]), fact: "Fossils are found in sedimentary rock, but not in other types of rock (Oak National Academy).", words: [["fossil", "the remains or traces of a living thing from long ago"]] },
        { say: "Claim three: the rock cycle makes rocks form. Oak says the rock cycle is a picture of how rock types relate.", svg: tpCards("Check", [["Claim", "It makes rocks"], ["Oak says", "A picture of links"]], ["#c8432f", "#17856b"]), fact: "The rock cycle is a representation of the relationships between rock types, not the cause of rock formation (Oak National Academy).", words: [["representation", "a picture or model of something"]] },
        { say: "Good geologists check a claim against a source before they believe it.", svg: tpChain(["Claim", "Source", "Decide"]), fact: "Different sources can be compared to check a claim (Oak National Academy).", words: [["evidence", "facts that show something is true"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Rocks: Ana says marble is an igneous rock.", "Is Ana right?", "No, marble is metamorphic", [["Yes, igneous", "overclaim"], ["Yes, sedimentary", "overclaim"]], "Metamorphic.", "OAK-TYPES"),
        CL("Rocks: Ben says granite is metamorphic.", "Is Ben right?", "No, granite is igneous", [["Yes, metamorphic", "overclaim"], ["Yes, sedimentary", "overclaim"]], "Igneous.", "OAK-UK"),
        CL("Rocks: Cleo says the rock cycle is what makes rocks form.", "Is Cleo right?", "No, it is a picture of how the rock types relate", [["Yes, it is the cause", "overclaim"], ["Yes, it is a machine", "overclaim"]], "A picture.", "OAK-FOS")
      ] } }, [
        Q("What type of rock is granite?", "Igneous", [["Sedimentary", "material-guess"], ["Metamorphic", "material-guess"]], "Igneous.", "OAK-UK"),
        Q("Which rock type holds fossils, according to Oak?", "Sedimentary", [["Igneous", "material-guess"], ["Every type", "overclaim"]], "Sedimentary.", "OAK-FOS"),
        Q("What is the rock cycle, according to Oak?", "A representation of how rock types relate", [["The cause of rock formation", "overclaim"], ["A kind of rock", "overclaim"]], "A representation.", "OAK-FOS"),
        Q("What should you do with a claim?", "Check it against a source", [["Believe it at once", "false-certainty"], ["Ignore it", "false-certainty"]], "Check it.", "OAK-FOS"),
        Q("What does fossil mean?", "The remains or traces of a living thing from long ago", [["A new kind of metal", "word-guess"], ["A cooled lava stream", "word-guess"]], "Remains of life.", "OAK-FOS"),
        Q("What does representation mean?", "A picture or model of something", [["A very hard rock", "word-guess"], ["A kind of volcano", "word-guess"]], "A model.", "OAK-FOS", true)
      ]),
      lv(5, "explain", "how-sedimentary-and-metamorphic-form", [
        { say: "Sedimentary rock forms from layers of sediment. Pressure from the layers makes the sediment compact and cement.", svg: tpChain(["Layers of sediment", "Compact", "Cement"]), fact: "Sedimentary rock forms when the pressure of layers of sediment makes the sediment compact and cement (Oak National Academy).", words: [["compact", "to press tightly together"]] },
        { say: "Metamorphic rock starts as an existing rock. Heat and pressure inside the Earth change igneous and sedimentary rock.", svg: tpChain(["Existing rock", "Heat, pressure", "New rock"]), predict: P("What changes a rock into metamorphic rock?", ["Heat and pressure", "Rain only"], 0, "Heat and pressure."), fact: "Metamorphic rock forms when heat and pressure inside the Earth change igneous and sedimentary rock (Oak National Academy).", words: [["pressure", "a pushing or squeezing force"]] },
        { say: "Step by step, the rock experiences extreme pressure and temperature. Particles are pushed together to form crystals.", svg: tpChain(["1. Pressure, heat", "2. Particles together", "3. Crystals"]), fact: "In metamorphic rock, particles are pushed together to form crystals and crystals grow inside solid rock (Oak National Academy).", words: [["particle", "a tiny piece of something"]] },
        { say: "The rock stays solid. It changes without melting. That is different from igneous rock.", svg: tpCards("Solid change", [["Metamorphic", "Stays solid"], ["Igneous", "Melts first"]], ["#8a4a9e", "#2f5fd0"]), fact: "Crystals grow inside solid rock in metamorphic rock; igneous rock forms by melting, cooling and solidification (Oak National Academy).", words: [["solid", "keeping its shape, not a liquid or gas"]] }
      ], { engine: "explain", cfg: { title: "Making rock", hint: "Compact, heat, pressure.", cases: [
        { story: "Rocks: making sedimentary rock.", slots: [
          SL("Sedimentary rock forms from layers of...", "sediment", [["lava", "material-guess"], ["metal", "material-guess"]], "Sediment."),
          SL("Pressure makes the sediment...", "compact", [["fly", "word-guess"], ["sing", "word-guess"]], "Compact."),
          SL("It also cements and sticks...", "together", [["apart", "false-certainty"], ["away", "false-certainty"]], "Together."),
          SL("The result is a... rock", "sedimentary", [["igneous", "material-guess"], ["volcanic", "material-guess"]], "Sedimentary.")] },
        { story: "Rocks: making metamorphic rock.", slots: [
          SL("A rock starts out as an existing...", "rock", [["cloud", "word-guess"], ["river", "word-guess"]], "Rock."),
          SL("Heat and... change it", "pressure", [["music", "word-guess"], ["paint", "word-guess"]], "Pressure."),
          SL("Crystals grow inside solid...", "rock", [["water", "material-guess"], ["air", "material-guess"]], "Rock."),
          SL("The new rock is...", "metamorphic", [["igneous", "material-guess"], ["sedimentary", "material-guess"]], "Metamorphic.")] }
      ] } }, [
        Q("How does sedimentary rock form?", "Layers of sediment are compacted and cemented", [["Magma cools", "material-guess"], ["Crystals line up in solid rock", "material-guess"]], "Compact and cement.", "OAK-STEPS"),
        Q("What changes igneous and sedimentary rock into metamorphic rock?", "Heat and pressure", [["Only wind", "false-certainty"], ["Only rain", "false-certainty"]], "Heat and pressure.", "OAK-STEPS"),
        Q("Does metamorphic rock have to melt first?", "No, crystals grow inside solid rock", [["Yes, always", "false-certainty"], ["Yes, in a volcano", "false-certainty"]], "Stays solid.", "OAK-META"),
        Q("Which is the first step in making metamorphic rock?", "The rock experiences extreme pressure and temperature", [["Lava erupts", "material-guess"], ["Shells settle", "material-guess"]], "Pressure and heat.", "OAK-META"),
        Q("What does compact mean?", "To press tightly together", [["To melt", "word-guess"], ["To fall apart", "word-guess"]], "Press together.", "OAK-STEPS"),
        Q("What does pressure mean?", "A pushing or squeezing force", [["A kind of rock", "word-guess"], ["A very hot liquid", "word-guess"]], "Squeezing force.", "OAK-META", true)
      ]),
      lv(6, "compare", "compare-rock-types", [
        { say: "Compare the three types. Igneous forms from cooled melted rock. Sedimentary forms from layers of compressed sediment. Metamorphic forms from heat and pressure.", svg: gbRockSVG("Three kinds side by side", 0), fact: "Igneous forms from cooled magma or lava, sedimentary from compressed sediment, metamorphic from intense heat and pressure (Oak National Academy).", words: [["compare", "to say how things are alike and different"]] },
        { say: "Look at the UK. England's lowlands are mostly sedimentary rocks such as limestone.", svg: tpCards("England", [["Lowlands", "Sedimentary"], ["Example", "Limestone"]], ["#c8761f", "#17856b"]), predict: P("England's lowland rocks are mostly...", ["Sedimentary", "Igneous"], 0, "Sedimentary."), fact: "England's lowland geology is dominated by sedimentary rocks, such as limestone (Oak National Academy).", words: [["lowland", "low, flat land"]] },
        { say: "Scotland's geology is mostly metamorphic rock, with areas of igneous rock.", svg: tpCards("Scotland", [["Mostly", "Metamorphic"], ["Some", "Igneous"]], ["#8a4a9e", "#2f5fd0"]), fact: "Scotland's geology is dominated by metamorphic rocks with areas of igneous rock (Oak National Academy).", words: [["dominated", "mostly made up of one thing"]] },
        { say: "In the past Britain was close to a plate boundary, and there was volcanic activity. That helps explain the igneous rock.", svg: tpChain(["Plate boundary", "Volcanoes", "Igneous rock"]), fact: "In the past Britain was close to a plate boundary and there was volcanic activity (Oak National Academy).", words: [["plate boundary", "where two tectonic plates meet"]] }
      ], { engine: "explain", cfg: { title: "Rocks of the UK", hint: "England, Scotland, volcanoes.", cases: [
        { story: "Rocks: England and Scotland.", slots: [
          SL("England's lowlands are mostly...", "sedimentary", [["igneous", "material-guess"], ["metamorphic", "material-guess"]], "Sedimentary."),
          SL("One example is...", "limestone", [["granite", "material-guess"], ["marble", "material-guess"]], "Limestone."),
          SL("Scotland is mostly...", "metamorphic", [["sedimentary", "material-guess"], ["liquid", "material-guess"]], "Metamorphic."),
          SL("It also has areas of... rock", "igneous", [["sedimentary", "material-guess"], ["fossil", "word-guess"]], "Igneous.")] },
        { story: "Rocks: Britain and volcanoes long ago.", slots: [
          SL("Britain was once close to a plate...", "boundary", [["bridge", "word-guess"], ["road", "word-guess"]], "Boundary."),
          SL("There was volcanic...", "activity", [["fog", "word-guess"], ["farming", "word-guess"]], "Activity."),
          SL("Volcanic activity makes... rock", "igneous", [["sedimentary", "material-guess"], ["fossil", "word-guess"]], "Igneous."),
          SL("Granite is an... rock", "igneous", [["sedimentary", "material-guess"], ["metamorphic", "material-guess"]], "Igneous.")] }
      ] } }, [
        Q("What are England's lowland rocks mostly?", "Sedimentary", [["Igneous", "material-guess"], ["Metamorphic", "material-guess"]], "Sedimentary.", "OAK-UK"),
        Q("What are Scotland's rocks mostly?", "Metamorphic", [["Sedimentary", "material-guess"], ["Chalk", "material-guess"]], "Metamorphic.", "OAK-UK"),
        Q("Which example is given for England's lowland rocks?", "Limestone", [["Obsidian", "material-guess"], ["Gneiss", "material-guess"]], "Limestone.", "OAK-UK"),
        Q("What was Britain close to in the past?", "A plate boundary", [["The Equator", "place-swap"], ["A desert", "place-swap"]], "A plate boundary.", "OAK-UK"),
        Q("Which type forms from cooled magma or lava?", "Igneous", [["Sedimentary", "material-guess"], ["Metamorphic", "material-guess"]], "Igneous.", "OAK-UK"),
        Q("What does dominated mean?", "Mostly made up of one thing", [["Very small", "word-guess"], ["Not present at all", "word-guess"]], "Mostly one thing.", "OAK-UK", true)
      ]),
      lv(7, "calculate", "rock-sums", [
        { say: "Oak lessons name 4 igneous samples (granite, basalt, pumice, obsidian), 4 sedimentary (limestone, sandstone, chalk, conglomerate) and 2 metamorphic (marble, gneiss). How many samples altogether?", svg: tpChain(["4 + 4 + 2", "= ?"]), predict: P("What is 4 + 4 + 2?", ["10", "8", "12"], 0, "10."), fact: "Oak names granite, basalt, pumice and obsidian (igneous), limestone, sandstone, chalk and conglomerate (sedimentary), marble and gneiss (metamorphic) (Oak National Academy).", words: [["total", "all of them added together"]] },
        { say: "Igneous rock forms in 3 steps. Metamorphic rock forms in 3 steps. How many steps altogether?", svg: tpChain(["3 + 3", "= ?"]), predict: P("What is 3 + 3?", ["6", "9", "33"], 0, "6."), fact: "Igneous rock forms by melting, cooling and solidification; metamorphic by pressure and temperature, crystals pushed together, crystals growing (Oak National Academy).", words: [["altogether", "all added up"]] },
        { say: "Practice numbers, not real figures. Rock A cools for 3 days and rock B for 12 days. How many times longer is B?", svg: tpChain(["12 ÷ 3", "= ?"]), fact: "Practice numbers for dividing; crystal size depends on the rate of cooling (Oak National Academy).", words: [["divide", "to share into equal groups"]] },
        { say: "Out of the 3 main types, 1 holds fossils. How many do not?", svg: tpChain(["3 - 1", "= ?"]), fact: "Fossils are found in sedimentary rock but not in other types of rock (Oak National Academy).", words: [["difference", "what is left after taking away"]] }
      ], { engine: "predict", cfg: { title: "Rock sums", beats: [
        { say: "Four igneous samples, four sedimentary and two metamorphic. Add them.", svg: tpChain(["4 + 4 + 2", "?"]), reveal: tpChain(["4 + 4 + 2", "10 samples"]), predict: P("How many?", ["10", "8", "12"], 0, "10.") },
        { say: "Practice numbers. Rock B cools for 12 days and rock A for 3. How many times longer?", svg: tpChain(["12 ÷ 3", "?"]), reveal: tpChain(["12 ÷ 3", "4 times"]), predict: P("How many times?", ["4", "9", "15"], 0, "4.") },
        { say: "Three main types, and only one holds fossils. How many do not?", svg: tpChain(["3 - 1", "?"]), reveal: tpChain(["3 - 1", "2 types"]), predict: P("How many?", ["2", "4", "3"], 0, "2.") }
      ] } }, [
        Q("What is 4 plus 4 plus 2?", "10", [["8", "calc-slip"], ["12", "calc-slip"]], "10.", "OAK-TYPES"),
        Q("What is 3 plus 3?", "6", [["9", "calc-slip"], ["33", "calc-slip"]], "6.", "OAK-META"),
        Q("What is 12 divided by 3?", "4", [["9", "calc-slip"], ["15", "calc-slip"]], "4.", "OAK-IG"),
        Q("What is 3 minus 1?", "2", [["4", "calc-slip"], ["3", "calc-slip"]], "2.", "OAK-FOS"),
        Q("How many steps form igneous rock in Oak's lesson?", "3", [["2", "number-swap"], ["30", "number-swap"]], "Three.", "OAK-META"),
        Q("What does divide mean?", "To share into equal groups", [["To add up", "word-guess"], ["To double", "word-guess"]], "Equal groups.", "OAK-IG", true)
      ]),
      lv(8, "interpret", "read-a-rock", [
        { say: "Imagine a rock under a hand lens. You see tiny crystals pointing in many directions. Which type is it likely to be?", svg: tpCards("Clue one", [["You see", "Crystals"], ["Pointing", "Every way"]], ["#2f5fd0", "#8a4a9e"]), predict: P("The crystals point every way. Which type?", ["Igneous", "Metamorphic"], 0, "Igneous."), fact: "Igneous rocks contain crystals that point in many directions (Oak National Academy).", words: [["hand lens", "a small magnifying glass"]] },
        { say: "Now a rock where the crystals mostly line up. Which type?", svg: tpCards("Clue two", [["You see", "Crystals"], ["Pointing", "Mostly lined up"]], ["#8a4a9e", "#c8432f"]), predict: P("The crystals line up. Which type?", ["Metamorphic", "Sedimentary"], 0, "Metamorphic."), fact: "Metamorphic rocks contain crystals that mostly line up (Oak National Academy).", words: [["line up", "to sit in a row"]] },
        { say: "A rock made of distinct grains with a piece of shell inside. Which type?", svg: tpCards("Clue three", [["You see", "Grains, a shell"], ["Stuck", "Together"]], ["#c8761f", "#17856b"]), predict: P("Grains and a shell. Which type?", ["Sedimentary", "Igneous"], 0, "Sedimentary."), fact: "Sedimentary rocks contain distinct grains stuck together and may contain fragments of shell (Oak National Academy).", words: [["fragment", "a small broken piece"]] },
        { say: "A clue points to a type. It does not prove it alone. Geologists look at several clues.", svg: tpChain(["One clue", "More clues", "Decide"]), fact: "Rocks can be classified using several features (Oak National Academy).", words: [["classify", "to sort into groups"]] }
      ], { engine: "predict", cfg: { title: "Read a rock", beats: [
        { say: "Crystals pointing in many directions.", svg: tpChain(["Crystals", "Every way"]), reveal: tpChain(["Crystals every way", "Igneous"]), predict: P("Which type?", ["Igneous", "Sedimentary", "Metamorphic"], 0, "Igneous.") },
        { say: "Crystals that mostly line up.", svg: tpChain(["Crystals", "Lined up"]), reveal: tpChain(["Crystals lined up", "Metamorphic"]), predict: P("Which type?", ["Metamorphic", "Igneous", "Sedimentary"], 0, "Metamorphic.") },
        { say: "Grains stuck together, with a shell fragment.", svg: tpChain(["Grains", "Shell"]), reveal: tpChain(["Grains and shell", "Sedimentary"]), predict: P("Which type?", ["Sedimentary", "Igneous", "Metamorphic"], 0, "Sedimentary.") }
      ] } }, [
        Q("A rock has crystals pointing in many directions. What type is it likely to be?", "Igneous", [["Sedimentary", "material-guess"], ["Metamorphic", "material-guess"]], "Igneous.", "OAK-TYPES"),
        Q("A rock has crystals that mostly line up. What type is it likely to be?", "Metamorphic", [["Igneous", "material-guess"], ["Sedimentary", "material-guess"]], "Metamorphic.", "OAK-TYPES"),
        Q("A rock has distinct grains and a piece of shell. What type is it likely to be?", "Sedimentary", [["Igneous", "material-guess"], ["Metamorphic", "material-guess"]], "Sedimentary.", "OAK-TYPES"),
        Q("Which sample is metamorphic?", "Gneiss", [["Granite", "material-guess"], ["Conglomerate", "material-guess"]], "Gneiss.", "OAK-TYPES"),
        Q("What does classify mean?", "To sort into groups", [["To melt", "word-guess"], ["To bury", "word-guess"]], "Sort into groups.", "OAK-TYPES"),
        Q("What is a hand lens?", "A small magnifying glass", [["A kind of rock", "word-guess"], ["A type of volcano", "word-guess"]], "Magnifier.", "OAK-TYPES", true)
      ]),
      lv(9, "distinguish", "why-rock-sources-differ", [
        { say: "Sources can disagree. Oak's key stage 3 lesson says fossils are found in sedimentary rock, but not in other types.", svg: tpCards("Oak says", [["Fossils in", "Sedimentary"], ["Not in", "Other types"]], ["#17856b", "#2f5fd0"]), fact: "Fossils are found in sedimentary rock, but not in other types of rock (Oak National Academy).", words: [["disagree", "to say something different"]] },
        { say: "One school knowledge organiser says fossils can be found in metamorphic rocks if plants and animals were buried before the rock changed. That is a secondary source.", svg: tpCards("A school sheet", [["Says", "Also metamorphic"], ["Type", "Secondary"]], ["#c8761f", "#8a4a9e"]), predict: P("Do these two sources agree about fossils?", ["No, they differ", "Yes, identical"], 0, "They differ."), fact: "A school knowledge organiser (secondary) says fossils can be found in metamorphic rocks if buried before the rock changed (Nash Mills primary school).", words: [["secondary source", "information that is passed on, not first-hand"]] },
        { say: "So the safe sentence is: fossils are mostly found in sedimentary rock. When sources differ, say so.", svg: tpChain(["Sources differ", "Say so", "Safe wording"]), fact: "When two sources differ, say what each says and that they differ.", words: [["reliable", "something you can trust"]] },
        { say: "Where sources agree, trust grows. Oak and National Geographic Education both say there are three major rock types.", svg: tpChain(["Oak", "National Geographic", "Three types"]), fact: "Oak and National Geographic Education both name igneous, metamorphic and sedimentary as the major types (Oak National Academy; National Geographic Education).", words: [["agree", "to say the same thing"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Rocks: Dev says every source gives the same rule for fossils.", "Is Dev right?", "No, Oak says sedimentary only, a school sheet allows some metamorphic rock", [["Yes, they say exactly the same", "overclaim"], ["Yes, no source mentions fossils", "overclaim"]], "They differ.", "NASH-Y3"),
        CL("Rocks: Eve says sources disagree about how many main rock types there are.", "Is Eve right?", "No, Oak and National Geographic Education both say three", [["Yes, they say two", "overclaim"], ["Yes, they say nine", "overclaim"]], "Three.", "NG-RC"),
        CL("Rocks: Fin says a secondary source is always wrong.", "Is Fin right?", "No, but check it against a first-hand or curriculum source", [["Yes, never use it", "overclaim"], ["Yes, it is always right", "overclaim"]], "Check it.", "NASH-Y3")
      ] } }, [
        Q("Where does Oak say fossils are found?", "In sedimentary rock", [["In every rock type", "overclaim"], ["Only in igneous rock", "material-guess"]], "Sedimentary.", "OAK-FOS"),
        Q("What does the school knowledge organiser add about fossils?", "They can be in metamorphic rocks if buried before the rock changed", [["They are never in rocks", "false-certainty"], ["They are only in lava", "false-certainty"]], "Metamorphic too.", "NASH-Y3"),
        Q("How many major rock types do Oak and National Geographic Education name?", "Three", [["Two", "number-swap"], ["Nine", "number-swap"]], "Three.", "NG-RC"),
        Q("What is the safe thing to do when sources differ?", "Say what each says and that they differ", [["Pick one without saying", "false-certainty"], ["Ignore both", "false-certainty"]], "Say they differ.", "NASH-Y3"),
        Q("What does secondary source mean?", "Information passed on, not first-hand", [["A source with no words", "word-guess"], ["A second rock", "word-guess"]], "Passed on.", "NASH-Y3"),
        Q("What does reliable mean?", "Something you can trust", [["Something very loud", "word-guess"], ["Something very old", "word-guess"]], "Trustworthy.", "NG-RC", true)
      ]),
      lv(10, "imagine", "a-rocks-journey", [
        { say: "Imagine a layer of sediment pressed down. It compacts and cements into sedimentary rock.", svg: gbRockSVG("A rock's journey", 1), fact: "Sedimentary rock forms when layers of sediment compact and cement (Oak National Academy).", words: [["journey", "a trip from one place to another"]] },
        { say: "Heat and pressure inside the Earth change it. It becomes metamorphic rock.", svg: gbRockSVG("Change", 1), predict: P("What does heat and pressure turn the rock into?", ["Metamorphic rock", "Fresh sand"], 0, "Metamorphic."), fact: "Heat and pressure inside the Earth change igneous and sedimentary rock into metamorphic rock (Oak National Academy).", words: [["change", "to become different"]] },
        { say: "If it is heated further it melts completely. When the melted rock cools, it reforms as igneous rock.", svg: gbRockSVG("Melt and reform", 1), fact: "If a rock is heated further it melts completely and reforms as an igneous rock (National Geographic Education).", words: [["reform", "to form again"]] },
        { say: "Igneous rock can also change into metamorphic rock, or melt into a different igneous rock. Paths vary. There is no single loop.", svg: tpChain(["Igneous", "Metamorphic or new igneous"]), fact: "Igneous rock can change into metamorphic rock or melt into a different igneous rock (Oak National Academy).", words: [["cycle", "a set of changes that can repeat"]] }
      ], { engine: "explain", cfg: { title: "A rock's journey", hint: "Press, heat, melt, cool.", cases: [
        { story: "Rocks: from sediment onward.", slots: [
          SL("Layers of sediment compact and...", "cement", [["melt", "word-guess"], ["fly", "word-guess"]], "Cement."),
          SL("This makes a... rock", "sedimentary", [["igneous", "material-guess"], ["liquid", "material-guess"]], "Sedimentary."),
          SL("Heat and pressure change it into...", "metamorphic rock", [["lava", "material-guess"], ["sand", "material-guess"]], "Metamorphic."),
          SL("These changes take place inside the...", "Earth", [["Moon", "false-certainty"], ["sea", "false-certainty"]], "Earth.")] },
        { story: "Rocks: melting and cooling.", slots: [
          SL("If heated further the rock...", "melts", [["freezes", "false-certainty"], ["grows", "false-certainty"]], "Melts."),
          SL("Melted rock underground is...", "magma", [["lava", "word-guess"], ["sand", "word-guess"]], "Magma."),
          SL("When it cools it can reform as... rock", "igneous", [["sedimentary", "material-guess"], ["fossil", "word-guess"]], "Igneous."),
          SL("The paths of a rock can...", "vary", [["never change", "false-certainty"], ["only go one way", "false-certainty"]], "Vary.")] }
      ] } }, [
        Q("What turns sediment into sedimentary rock?", "Compacting and cementing", [["Melting", "material-guess"], ["Freezing", "material-guess"]], "Compact and cement.", "OAK-STEPS"),
        Q("What can heat and pressure turn sedimentary rock into?", "Metamorphic rock", [["Lava", "material-guess"], ["Fresh sediment", "material-guess"]], "Metamorphic.", "OAK-STEPS"),
        Q("What happens if a rock is heated further and further?", "It melts and can reform as igneous rock", [["It turns to fossils", "material-guess"], ["It turns to chalk", "material-guess"]], "It melts.", "NG-RC"),
        Q("Can igneous rock change into metamorphic rock?", "Yes", [["No, never", "false-certainty"], ["No, it stays the same", "false-certainty"]], "Yes.", "OAK-FOS"),
        Q("Does every rock follow one single loop?", "No, paths vary", [["Yes, always the same", "false-certainty"], ["Yes, in 3 steps", "false-certainty"]], "Paths vary.", "OAK-FOS"),
        Q("What does reform mean?", "To form again", [["To go away", "word-guess"], ["To be soft", "word-guess"]], "Form again.", "NG-RC", true)
      ]),
      lv(11, "connect", "rocks-joined-up", [
        { say: "Rocks connect to volcanoes. Igneous rocks are volcanic rocks.", svg: tpCards("Volcanoes", [["Magma, lava", "Melted rock"], ["Cools to", "Igneous rock"]], ["#c8432f", "#2f5fd0"]), fact: "Igneous rocks are volcanic rocks (Oak National Academy).", words: [["connect", "to join ideas together"]] },
        { say: "They connect to plate boundaries. Britain was once close to one, with volcanic activity.", svg: tpChain(["Plate boundary", "Volcanoes", "Igneous rock"]), fact: "In the past Britain was close to a plate boundary and there was volcanic activity (Oak National Academy).", words: [["plate boundary", "where two tectonic plates meet"]] },
        { say: "They connect to life long ago. Fossils are often the remains of living plants or animals, and they are found in sedimentary rock.", svg: tpCards("Fossils", [["Remains of", "Plants, animals"], ["Found in", "Sedimentary rock"]], ["#17856b", "#c8761f"]), predict: P("Which rock type mostly holds fossils?", ["Sedimentary", "Igneous"], 0, "Sedimentary."), fact: "Fossils are often the remains of living plants or animals and are found in sedimentary rock (Oak National Academy).", words: [["remains", "what is left of something"]] },
        { say: "They connect to people. Rock occurs naturally and can be used for different purposes.", svg: tpCards("Uses", [["Rock", "Natural"], ["People", "Use it"]], ["#8a4a9e", "#c8432f"]), fact: "Rock occurs naturally and can be used for different purposes (Oak National Academy).", words: [["natural", "not made by people"]] }
      ], { engine: "explain", cfg: { title: "Joining the rocks", hint: "Volcanoes, fossils, people.", cases: [
        { story: "Rocks: earth links.", slots: [
          SL("Igneous rocks are... rocks", "volcanic", [["sea", "word-guess"], ["farm", "word-guess"]], "Volcanic."),
          SL("Britain was once close to a plate...", "boundary", [["bridge", "word-guess"], ["river", "word-guess"]], "Boundary."),
          SL("Volcanic activity there made... rock", "igneous", [["sedimentary", "material-guess"], ["fossil", "word-guess"]], "Igneous."),
          SL("Fossils are found in... rock", "sedimentary", [["igneous", "material-guess"], ["no", "word-guess"]], "Sedimentary.")] },
        { story: "Rocks: life and people links.", slots: [
          SL("Fossils are the remains of living plants or...", "animals", [["rocks", "word-guess"], ["clouds", "word-guess"]], "Animals."),
          SL("Rock occurs...", "naturally", [["only in shops", "false-certainty"], ["only in factories", "false-certainty"]], "Naturally."),
          SL("People use rock for different...", "purposes", [["puddles", "word-guess"], ["planets", "word-guess"]], "Purposes."),
          SL("A geologist studies...", "rocks", [["birds", "word-guess"], ["clocks", "word-guess"]], "Rocks.")] }
      ] } }, [
        Q("What are igneous rocks?", "Volcanic rocks", [["Rocks made only of shell", "material-guess"], ["Rocks made only of sand", "material-guess"]], "Volcanic.", "OAK-RC"),
        Q("What happened near Britain in the past because of a plate boundary?", "Volcanic activity", [["A desert with no rocks", "false-certainty"], ["A polar ice cap only", "false-certainty"]], "Volcanic activity.", "OAK-UK"),
        Q("What are fossils often the remains of?", "Living plants or animals", [["Clouds", "word-guess"], ["Metals", "word-guess"]], "Plants or animals.", "OAK-FOS"),
        Q("Which rock type are fossils found in, according to Oak?", "Sedimentary", [["Igneous", "material-guess"], ["Every type", "overclaim"]], "Sedimentary.", "OAK-FOS"),
        Q("Can rock be used for different purposes?", "Yes", [["No, never", "false-certainty"], ["No, only for fossils", "false-certainty"]], "Yes.", "OAK-Y3"),
        Q("What does natural mean?", "Not made by people", [["Made in a factory", "word-guess"], ["Very expensive", "word-guess"]], "Not made by people.", "OAK-Y3", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-varies-rocks", [
        { say: "Some facts are fixed meanings. Igneous means formed from cooled melted rock. Sedimentary means formed from compressed sediment.", svg: tpCards("Fixed", [["Igneous", "Cooled melted rock"], ["Sedimentary", "Compressed sediment"]], ["#17856b", "#2f5fd0"]), fact: "Igneous rocks form from cooled magma or lava; sedimentary rocks from layers of compressed sediment (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are agreed by several sources. There are three major rock types.", svg: tpChain(["Oak", "National Geographic", "3 types"]), fact: "Oak and National Geographic Education both name three major rock types.", words: [["agreed", "said the same by many"]] },
        { say: "Some facts depend on the case. Whether a rock holds fossils depends on its type and history, and sources word it differently.", svg: tpCards("Varies", [["Fossils", "Mostly sedimentary"], ["Sources", "Word it differently"]], ["#c8432f", "#8a4a9e"]), fact: "Fossils are found in sedimentary rock (Oak National Academy); one school sheet also allows some metamorphic rock (secondary).", words: [["varies", "is not always the same"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, agreed or varies?", hint: "Which kind of fact is it?",
        bins: [{ id: "f", label: "Fixed or agreed" }, { id: "v", label: "Varies by case or source" }],
        items: [{ id: "a", label: "Igneous means formed from cooled melted rock", icon: "paper", bin: "f" }, { id: "b", label: "There are three major rock types", icon: "paper", bin: "f" }, { id: "c", label: "Marble is metamorphic", icon: "paper", bin: "f" }, { id: "d", label: "Which rock types can hold fossils", icon: "pen", bin: "v" }, { id: "e", label: "How big the crystals are", icon: "ruler", bin: "v" }, { id: "f", label: "Which path one rock takes in the cycle", icon: "pen", bin: "v" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "Igneous means formed from cooled melted rock", [["All rocks hold fossils", "false-certainty"], ["Every rock follows one loop", "false-certainty"]], "Fixed meaning.", "OAK-UK"),
        Q("Which fact do several sources agree on?", "There are three major rock types", [["Fossils are always in metamorphic rock", "false-certainty"], ["Every crystal is the same size", "false-certainty"]], "Three types.", "NG-RC"),
        Q("Which depends on the case?", "The size of crystals in igneous rock", [["That marble is metamorphic", "false-certainty"], ["That granite is igneous", "false-certainty"]], "Depends on cooling.", "OAK-IG"),
        Q("Is there one single path every rock follows?", "No, paths vary", [["Yes, always the same", "false-certainty"], ["Yes, in four steps", "false-certainty"]], "Paths vary.", "OAK-FOS"),
        Q("What does varies mean?", "Is not always the same", [["Stays exactly the same", "word-guess"], ["Is very heavy", "word-guess"]], "Not always the same.", "OAK-FOS"),
        Q("What does agreed mean?", "Said the same by many", [["Said by no one", "word-guess"], ["Hidden from view", "word-guess"]], "Same by many.", "NG-RC", true)
      ])
    ]
  });
})();
