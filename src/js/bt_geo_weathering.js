// Extra Social Studies X2: Weathering and erosion. 12 levels. Prefix gc.

function gcWeatherSVG(cap, n) {
  let s = tpBg(cap, "#e6eef4", "#eef1e6");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  const ST = 'stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
  if (n === 1) {
    // a pebble's journey: cliff, river, sea
    let g = '<g data-seq="0/3" data-rise="6" data-ms="520"><path d="M20,150 L20,70 L110,70 L130,150 Z" fill="#b7a98a" ' + ST + '/><path d="M60,70 L70,100 L58,120" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' + T(70, 62, "Weathering", 11) + T(70, 166, "rock breaks in place", 9) + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="520"><path d="M130,150 Q190,120 250,140 Q290,150 320,134" fill="none" stroke="#2f5fd0" stroke-width="12" stroke-linecap="round" opacity="0.8"/><circle cx="196" cy="128" r="5" fill="#8a7d62" ' + ST + '/><circle cx="244" cy="140" r="4" fill="#8a7d62" ' + ST + '/>' + T(210, 106, "Erosion and transportation", 11) + T(210, 176, "water carries pieces away", 9) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="520"><rect x="320" y="120" width="70" height="40" rx="6" fill="#9cc3dc" ' + ST + '/><ellipse cx="346" cy="150" rx="9" ry="4" fill="#d9c58a" ' + ST + '/><ellipse cx="368" cy="152" rx="8" ry="3.5" fill="#d9c58a" ' + ST + '/>' + T(355, 106, "Deposition", 11) + T(355, 176, "pieces dropped", 9) + "</g>";
    return s + g + kCap(cap);
  }
  const panel = function (x, c) { return '<rect x="' + x + '" y="54" width="112" height="92" rx="8" fill="' + c + '" ' + ST + "/>"; };
  // physical: crack with ice
  let ph = panel(24, "#cfd6dd") + '<path d="M80,58 L74,84 L86,102 L78,124 L82,144" fill="none" stroke="' + INK + '" stroke-width="2.2"/><path d="M76,92 L84,98 L80,110 L78,104 Z" fill="#cfe9f7" ' + ST + "/>";
  // chemical: raindrops on limestone
  let ch = panel(144, "#e8e0c8");
  [[176, 66], [200, 76], [226, 64], [188, 92], [214, 98]].forEach(function (d) { ch += '<path d="M' + d[0] + "," + d[1] + " q-4,8 0,10 q4,-2 0,-10 Z" + '" fill="#2f5fd0" ' + ST + "/>"; });
  ch += '<path d="M152,146 Q170,128 190,134 Q214,122 250,146 Z" fill="#cdbf98" ' + ST + "/>";
  // biological: root in crack
  let bi = panel(264, "#d6dfc4") + '<rect x="284" y="104" width="72" height="42" rx="4" fill="#b9b2a0" ' + ST + '/><path d="M320,104 L320,84" stroke="#17856b" stroke-width="3"/><path d="M320,84 q-14,-12 -22,-4 M320,84 q14,-12 22,-4" fill="none" stroke="#17856b" stroke-width="3"/><path d="M320,104 L314,124 L322,140 M314,124 L302,134" fill="none" stroke="#6b4a2a" stroke-width="2.4"/>';
  let g = '<g data-seq="0/3" data-rise="6" data-ms="520">' + ph + T(80, 164, "Physical", 11) + T(80, 176, "ice in a crack", 9) + "</g>";
  g += '<g data-seq="1/3" data-rise="6" data-ms="520">' + ch + T(200, 164, "Chemical", 11) + T(200, 176, "acid in rainwater", 9) + "</g>";
  g += '<g data-seq="2/3" data-rise="6" data-ms="520">' + bi + T(320, 164, "Biological", 11) + T(320, 176, "roots and burrows", 9) + "</g>";
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-Y3", text: "Oak National Academy, Weathering and erosion of rocks (Year 3 science, Rocks and soils): weathering is the breaking down of rocks on Earth's surface, over time, by natural forces; erosion is when bits of rock and earth are carried away from their original location by natural forces like wind and rain; transportation is when objects are moved from one place to another (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/weathering-and-erosion-of-rocks" },
    { id: "OAK-Y8", text: "Oak National Academy, Weathering and rocks (Year 8 geography): there are three types of weathering, biological, chemical and physical; biological weathering is when rocks are broken up by the roots of plants or animals burrowing into them; chemical weathering is when rocks are broken up by acids in rainwater or when air reacts with minerals in the rocks; physical weathering is when rocks are broken up by changes in temperature, such as when ice forces apart cracks in rock; weathering breaks down rocks and erosion moves the broken pieces; weathering helps form soil (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/weathering-and-rocks" },
    { id: "OAK-Y9", text: "Oak National Academy, Physical weathering and erosion (Year 9 science): weathering is the wearing down or breaking of rocks while they are in place; pupils often think weathering is caused only by the weather and mix up weathering and erosion; small changes caused by weathering and erosion can have large impacts over time (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/physical-weathering-and-erosion" },
    { id: "OAK-LAND", text: "Oak National Academy, Processes creating distinctive landscapes (key stage 4): erosion removes material while weathering breaks it down in place; weathering does not move rock material (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/processes-creating-distinctive-landscapes" },
    { id: "OAK-RIV", text: "Oak National Academy, River processes and landforms (key stage 2 geography): erosion is the process of Earth's surface, such as rock or soil, being worn away and transported from its original site; transportation is where rivers move sand, mud and rocks; deposition is when sand, mud and rocks are dropped by the river; a landform is a natural feature created by a process such as erosion or deposition; rivers can change their course over time due to erosion (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/river-processes-and-landforms" },
    { id: "OAK-RIV3", text: "Oak National Academy, River processes (Year 9 geography): there are four types of erosion, abrasion, hydraulic action, attrition and solution; there are four types of transportation, traction, solution, suspension and saltation; deposition occurs when the river has lost its energy and can no longer carry its load (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/river-processes" },
    { id: "OAK-GLA", text: "Oak National Academy, Glacial processes (key stage 3 geography): glaciers erode the landscape by plucking and abrasion; eroded material called moraine is moved by the glacier in a process called transportation; when the ice melts, moraine is dropped in the process of deposition (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-secondary-ks3/units/ice-and-glaciers-how-are-cold-places-affected-by-a-warming-planet/lessons/glacial-processes" },
    { id: "NG-WEA", text: "National Geographic Education, Weathering: it describes two main types of weathering, chemical and physical; acid rain is an example of chemical weathering; when carbonic acid seeps through limestone underground it can open up huge cracks or hollow out caves; Carlsbad Caverns National Park in New Mexico includes more than 119 limestone caves created by weathering and erosion (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/weathering/" },
    { id: "NG-ERO", text: "National Geographic Education, Erosion (resource collection): it describes erosion as the process where rocks are broken down by natural forces such as wind or water, with two main types, chemical and physical; wind erosion is behind the arches of Arches National Park in Utah (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/resource-library-erosion/" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-weathering", subject: "social", geo: true, group: "rocks", year: 5, strand: "Geology: Weathering and erosion", title: "Weathering and erosion", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "weathering-or-erosion", [
        { say: "Rocks on Earth's surface slowly change. Weathering is the breaking down of rocks, over time, by natural forces.", svg: gcWeatherSVG("Rocks change", 0), fact: "Weathering is the breaking down of rocks on Earth's surface, over time, by natural forces (Oak National Academy).", words: [["weathering", "breaking down rock in place"]] },
        { say: "Weathering happens while the rock stays in place. It does not move the pieces.", svg: tpCards("Weathering", [["Rock", "Breaks in place"], ["Pieces", "Not moved"]], ["#17856b", "#2f5fd0"]), predict: P("Does weathering move rock pieces away?", ["No, it breaks rock in place", "Yes, it carries them off"], 0, "Weathering breaks rock in place."), fact: "Weathering breaks rocks down in place; erosion removes the material (Oak National Academy).", words: [["in place", "staying where it is"]] },
        { say: "Erosion is when bits of rock and earth are carried away by natural forces like wind and rain.", svg: tpCards("Erosion", [["Wind, rain", "Carry bits away"], ["Rock", "Leaves its place"]], ["#c8761f", "#2f5fd0"]), fact: "Erosion is when bits of rock and earth are carried away from their original location by natural forces like wind and rain (Oak National Academy).", words: [["erosion", "carrying bits of rock and earth away"]] },
        { say: "Transportation means moving objects from one place to another. Weathering, erosion and transportation work together.", svg: tpChain(["Weathering", "Erosion", "Transportation"]), fact: "Transportation is when objects are moved from one place to another (Oak National Academy).", words: [["transportation", "moving something from one place to another"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Weathering or erosion?", hint: "Breaks in place, or carried away?",
        bins: [{ id: "w", label: "Weathering" }, { id: "e", label: "Erosion" }],
        items: [{ id: "a", label: "Ice cracks a rock", icon: "block", bin: "w" }, { id: "b", label: "Acid rain wears a rock", icon: "block", bin: "w" }, { id: "c", label: "A root splits a rock", icon: "block", bin: "w" }, { id: "d", label: "Wind carries sand away", icon: "waves", bin: "e" }, { id: "e", label: "Rain washes soil away", icon: "waves", bin: "e" }, { id: "f", label: "A river carries pebbles", icon: "waves", bin: "e" }] }, SORTCFG) }, [
        Q("What is weathering?", "Breaking down rock over time by natural forces", [["Carrying rock away to the sea", "false-certainty"], ["Making new rock from lava", "false-certainty"]], "Breaking down rock.", "OAK-Y3"),
        Q("What does erosion do?", "Carries bits of rock and earth away", [["Melts rock in place", "false-certainty"], ["Stops rock from changing", "false-certainty"]], "Carries bits away.", "OAK-Y3"),
        Q("Which natural forces can carry bits away?", "Wind and rain", [["Magnets and glue", "material-guess"], ["Maps and compasses", "material-guess"]], "Wind and rain.", "OAK-Y3"),
        Q("What is transportation?", "Moving objects from one place to another", [["Breaking rock in place", "word-guess"], ["Freezing water", "word-guess"]], "Moving from place to place.", "OAK-Y3"),
        Q("Does weathering move the pieces of rock?", "No, it breaks rock in place", [["Yes, always far away", "false-certainty"], ["Yes, into space", "false-certainty"]], "In place.", "OAK-LAND"),
        Q("What does in place mean?", "Staying where it is", [["Moving quickly", "word-guess"], ["Falling over", "word-guess"]], "Staying put.", "OAK-LAND", true)
      ]),
      lv(2, "observe", "three-kinds-of-weathering", [
        { say: "There are three types of weathering: biological, chemical and physical.", svg: gcWeatherSVG("Three types", 0), predict: P("How many types of weathering does Oak name?", ["Three", "Seven"], 0, "Three."), fact: "There are three types of weathering: biological, chemical and physical (Oak National Academy).", words: [["biological", "to do with living things"]] },
        { say: "Physical weathering breaks rock because of changes in temperature. Ice can force apart cracks in rock.", svg: tpCards("Physical", [["Cause", "Temperature change"], ["Example", "Ice in cracks"]], ["#2f5fd0", "#8a4a9e"]), fact: "Physical weathering is when rocks are broken up by changes in temperature, such as when ice forces apart cracks in rock (Oak National Academy).", words: [["physical", "to do with forces on materials"]] },
        { say: "Chemical weathering happens when acids in rainwater break up rock, or when air reacts with minerals in the rock.", svg: tpCards("Chemical", [["Cause", "Acid in rain"], ["Or", "Air and minerals"]], ["#c8432f", "#17856b"]), fact: "Chemical weathering is when rocks are broken up by acids in rainwater or when air reacts with minerals in the rocks (Oak National Academy).", words: [["chemical", "to do with how substances interact"]] },
        { say: "Biological weathering happens when plant roots or burrowing animals break up rock.", svg: tpCards("Biological", [["Plants", "Roots in rock"], ["Animals", "Burrowing"]], ["#17856b", "#c8761f"]), fact: "Biological weathering is when rocks are broken up by the roots of plants or from animals burrowing into them (Oak National Academy).", words: [["burrow", "to dig a hole or tunnel"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Which kind of weathering?", hint: "Living things, or not?",
        bins: [{ id: "b", label: "Biological" }, { id: "o", label: "Physical or chemical" }],
        items: [{ id: "a", label: "A root splits rock", icon: "block", bin: "b" }, { id: "b", label: "An animal burrows in", icon: "block", bin: "b" }, { id: "c", label: "Tree roots in a crack", icon: "block", bin: "b" }, { id: "d", label: "Ice forces a crack apart", icon: "block", bin: "o" }, { id: "e", label: "Acid in rainwater", icon: "block", bin: "o" }, { id: "f", label: "Air reacts with minerals", icon: "block", bin: "o" }] }, SORTCFG) }, [
        Q("Which is NOT a type of weathering named by Oak?", "Environmental", [["Chemical", "word-guess"], ["Physical", "word-guess"]], "Environmental.", "OAK-Y8"),
        Q("What does physical weathering involve?", "Changes in temperature such as ice forcing cracks apart", [["Acids in rainwater only", "material-guess"], ["Roots only", "material-guess"]], "Temperature changes.", "OAK-Y8"),
        Q("What does chemical weathering involve?", "Acids in rainwater or air reacting with minerals", [["Ice forcing cracks apart", "material-guess"], ["Burrowing animals", "material-guess"]], "Acid or reactions.", "OAK-Y8"),
        Q("What does biological weathering involve?", "Plant roots or burrowing animals", [["Acid rain only", "material-guess"], ["Only wind", "material-guess"]], "Roots and burrows.", "OAK-Y8"),
        Q("Which is an example of physical weathering?", "Rock breaking when water freezes", [["A root splitting rock", "material-guess"], ["Acid dissolving rock", "material-guess"]], "Freezing water.", "OAK-Y8"),
        Q("What does biological mean?", "To do with living things", [["To do with rocks only", "word-guess"], ["To do with the sea", "word-guess"]], "Living things.", "OAK-Y8", true)
      ]),
      lv(3, "infer", "freeze-thaw-steps", [
        { say: "Water gets into a crack in a rock.", svg: tpChain(["Water in crack"]), fact: "Changes in temperature break up rocks, such as when ice forces apart cracks in rock (Oak National Academy).", words: [["crack", "a thin gap in something hard"]] },
        { say: "When the water freezes it turns to ice. The ice forces the crack apart.", svg: tpChain(["Water in crack", "Freezes to ice", "Crack forced apart"]), predict: P("What happens to a crack when the ice forms in it?", ["It is forced wider", "It closes up"], 0, "It is forced wider."), fact: "Ice forces apart cracks in rock (Oak National Academy).", words: [["freeze", "to turn from liquid to solid ice"]] },
        { say: "This is physical weathering. Small changes like this can have large impacts over time.", svg: tpChain(["Small change", "Repeats", "Large impact"]), fact: "Small changes caused by weathering and erosion can have large impacts over time (Oak National Academy).", words: [["impact", "an effect"]] },
        { say: "Rock that breaks apart in this way can later be moved. That is erosion.", svg: tpChain(["Weathering breaks it", "Erosion moves it"]), fact: "Weathering breaks down rocks and erosion moves the broken pieces (Oak National Academy).", words: [["broken pieces", "bits of rock after weathering"]] }
      ], { engine: "explain", cfg: { title: "Ice in a crack", hint: "Water, freeze, crack.", cases: [
        { story: "Weathering: ice in a crack.", slots: [
          SL("Water gets into a...", "crack", [["cloud", "word-guess"], ["map", "word-guess"]], "Crack."),
          SL("The water freezes into...", "ice", [["steam", "material-guess"], ["sand", "material-guess"]], "Ice."),
          SL("The ice forces the crack...", "apart", [["shut", "false-certainty"], ["warm", "word-guess"]], "Apart."),
          SL("This is... weathering", "physical", [["biological", "material-guess"], ["chemical", "material-guess"]], "Physical.")] },
        { story: "Weathering: small changes add up.", slots: [
          SL("Weathering and erosion make small...", "changes", [["rainbows", "word-guess"], ["roads", "word-guess"]], "Changes."),
          SL("Over time they can have large...", "impacts", [["shops", "word-guess"], ["holes in maps", "word-guess"]], "Impacts."),
          SL("Weathering breaks rock...", "in place", [["on the Moon", "place-swap"], ["in the sea only", "place-swap"]], "In place."),
          SL("Erosion then... the pieces", "moves", [["hides", "word-guess"], ["paints", "word-guess"]], "Moves.")] }
      ] } }, [
        Q("What happens when water freezes in a crack in rock?", "The ice forces the crack apart", [["The crack seals shut", "false-certainty"], ["The rock turns to lava", "false-certainty"]], "Ice forces it apart.", "OAK-Y8"),
        Q("What type of weathering is ice in a crack?", "Physical", [["Chemical", "material-guess"], ["Biological", "material-guess"]], "Physical.", "OAK-Y8"),
        Q("Can small changes from weathering matter over a long time?", "Yes, they can have large impacts", [["No, never", "false-certainty"], ["No, only in one day", "false-certainty"]], "Large impacts.", "OAK-Y9"),
        Q("What happens to rock pieces after weathering breaks them?", "Erosion can move them", [["They turn back into one rock at once", "false-certainty"], ["They disappear", "false-certainty"]], "Erosion moves them.", "OAK-Y8"),
        Q("What does impact mean?", "An effect", [["A crack", "word-guess"], ["A season", "word-guess"]], "An effect.", "OAK-Y9"),
        Q("What does freeze mean?", "To turn from liquid to solid ice", [["To turn to steam", "word-guess"], ["To turn to sand", "word-guess"]], "Turn to ice.", "OAK-Y8", true)
      ]),
      lv(4, "evidence", "check-weathering-claims", [
        { say: "Claim one: weathering is caused only by the weather. Oak says pupils often think this, but it is not right.", svg: tpCards("Check", [["Claim", "Only weather"], ["Oak says", "Common mix-up"]], ["#c8432f", "#17856b"]), fact: "Pupils often equate weathering with breakdown of rock caused only by the weather (Oak National Academy).", words: [["claim", "something said to be true"]] },
        { say: "Claim two: weathering and erosion are the same thing. Oak says weathering breaks rock in place and erosion moves the pieces.", svg: tpCards("Check", [["Claim", "Same thing"], ["Oak says", "Different jobs"]], ["#c8432f", "#17856b"]), fact: "Weathering breaks down rocks and erosion moves the broken pieces (Oak National Academy).", words: [["interchangeably", "as if they meant the same thing"]] },
        { say: "Claim three: weathering moves rock to the sea. Oak says weathering does not move rock material.", svg: tpCards("Check", [["Claim", "Moves rock"], ["Oak says", "Does not"]], ["#c8432f", "#17856b"]), fact: "Weathering does not move rock material; erosion, transportation and deposition do (Oak National Academy).", words: [["material", "the stuff something is made of"]] },
        { say: "Checking a claim against a source is how geographers stay accurate.", svg: tpChain(["Claim", "Source", "Decide"]), fact: "Pupils tend to use weathering and erosion interchangeably, so identify and classify examples (Oak National Academy).", words: [["source", "where information comes from"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Weathering: Maya says weathering and erosion are the same thing.", "Is Maya right?", "No, weathering breaks rock in place and erosion moves pieces", [["Yes, identical", "overclaim"], ["Yes, both are rivers", "overclaim"]], "Different jobs.", "OAK-Y8"),
        CL("Weathering: Omar says weathering is caused only by the weather.", "Is Omar right?", "No, roots, acids and ice all cause it", [["Yes, only wind", "overclaim"], ["Yes, only rain", "overclaim"]], "Not only weather.", "OAK-Y9"),
        CL("Weathering: Lina says weathering carries rock pieces to the sea.", "Is Lina right?", "No, erosion and transportation move pieces", [["Yes, it carries them", "overclaim"], ["Yes, it makes them swim", "overclaim"]], "Weathering does not move.", "OAK-LAND")
      ] } }, [
        Q("Do weathering and erosion mean the same thing?", "No", [["Yes, always", "overclaim"], ["Yes, in rivers", "overclaim"]], "No.", "OAK-Y8"),
        Q("What does weathering do?", "Breaks rock down in place", [["Moves rock pieces away", "false-certainty"], ["Builds mountains", "false-certainty"]], "Breaks in place.", "OAK-LAND"),
        Q("Which process removes material?", "Erosion", [["Weathering", "false-certainty"], ["Freezing", "false-certainty"]], "Erosion.", "OAK-LAND"),
        Q("Is weathering caused only by the weather?", "No, also by roots and acids", [["Yes, only by weather", "overclaim"], ["Yes, only by wind", "overclaim"]], "Not only weather.", "OAK-Y9"),
        Q("What should you do with a claim?", "Check it against a source", [["Believe it", "false-certainty"], ["Ignore it", "false-certainty"]], "Check it.", "OAK-Y9"),
        Q("What does source mean?", "Where information comes from", [["A kind of rock", "word-guess"], ["A cold place", "word-guess"]], "Where info comes from.", "OAK-Y9", true)
      ]),
      lv(5, "explain", "chemical-and-biological", [
        { say: "Rain is slightly acidic. Acids in rainwater can break up rock. This is chemical weathering.", svg: tpChain(["Acid in rain", "Reacts with rock", "Rock breaks up"]), predict: P("What kind of weathering is acid in rainwater?", ["Chemical", "Biological"], 0, "Chemical."), fact: "Chemical weathering is when rocks are broken up by acids in rainwater or when air reacts with minerals in the rocks (Oak National Academy).", words: [["acid", "a substance that can eat away at some materials"]] },
        { say: "Acid rain is an example of chemical weathering. It can cause erosion of the materials it touches.", svg: tpCards("Acid rain", [["Example of", "Chemical"], ["Touches", "Rock and stone"]], ["#c8432f", "#2f5fd0"]), fact: "An example of chemical weathering is acid rain (National Geographic Education).", words: [["precipitation", "water falling from clouds"]] },
        { say: "Limestone caves show chemical weathering. Carbonic acid seeping through limestone can open huge cracks or hollow out caves.", svg: tpChain(["Acid seeps in", "Limestone dissolves", "Cave forms"]), fact: "When carbonic acid seeps through limestone underground it can open up huge cracks or hollow out caves (National Geographic Education).", words: [["limestone", "a sedimentary rock"]] },
        { say: "Biological weathering uses living things. Roots grow into cracks and push rock apart. Animals burrowing break it up too.", svg: gcWeatherSVG("Roots and burrows", 0), fact: "Biological weathering is when rocks are broken up by the roots of plants or from animals burrowing into them (Oak National Academy).", words: [["root", "the part of a plant that grows down into soil"]] }
      ], { engine: "explain", cfg: { title: "Chemical and biological", hint: "Acid, roots, caves.", cases: [
        { story: "Weathering: chemical weathering.", slots: [
          SL("Rainwater can hold an...", "acid", [["engine", "word-guess"], ["anchor", "word-guess"]], "Acid."),
          SL("The acid can break up...", "rock", [["clouds", "word-guess"], ["air only", "false-certainty"]], "Rock."),
          SL("This is... weathering", "chemical", [["physical", "material-guess"], ["biological", "material-guess"]], "Chemical."),
          SL("Acid rain is an example of it", "chemical weathering", [["biological weathering", "material-guess"], ["erosion by wind", "material-guess"]], "Chemical.")] },
        { story: "Weathering: roots and caves.", slots: [
          SL("A plant root grows into a...", "crack", [["cloud", "word-guess"], ["river", "word-guess"]], "Crack."),
          SL("The root pushes the rock...", "apart", [["together", "false-certainty"], ["into space", "false-certainty"]], "Apart."),
          SL("This is... weathering", "biological", [["chemical", "material-guess"], ["physical", "material-guess"]], "Biological."),
          SL("Acid seeping through limestone can hollow out a...", "cave", [["tower", "word-guess"], ["road", "word-guess"]], "Cave.")] }
      ] } }, [
        Q("What kind of weathering is acid in rainwater?", "Chemical", [["Biological", "material-guess"], ["Physical", "material-guess"]], "Chemical.", "OAK-Y8"),
        Q("What is an example of chemical weathering, according to National Geographic Education?", "Acid rain", [["A root in a crack", "material-guess"], ["Wind carrying sand", "material-guess"]], "Acid rain.", "NG-WEA"),
        Q("What can carbonic acid do to limestone?", "Open up cracks or hollow out caves", [["Turn it to metal", "false-certainty"], ["Make it float", "false-certainty"]], "Hollow caves.", "NG-WEA"),
        Q("What does a plant root do to rock?", "Pushes cracks wider", [["Makes it into lava", "false-certainty"], ["Seals it", "false-certainty"]], "Breaks it.", "OAK-Y8"),
        Q("What does acid mean here?", "A substance that can eat away at some materials", [["A kind of wind", "word-guess"], ["A strong cold", "word-guess"]], "Eats away.", "OAK-Y8"),
        Q("What does root mean?", "The part of a plant that grows down into soil", [["The top of a mountain", "word-guess"], ["A kind of cave", "word-guess"]], "Plant part.", "OAK-Y8", true)
      ]),
      lv(6, "compare", "four-words-compared", [
        { say: "Compare the words. Weathering breaks down rock in place.", svg: tpCards("Weathering", [["Does", "Breaks rock"], ["Where", "In place"]], ["#17856b", "#2f5fd0"]), fact: "Weathering breaks down rocks while they are in place (Oak National Academy).", words: [["compare", "to say how things are alike and different"]] },
        { say: "Erosion removes material, wearing away rock or soil and carrying it from its original site.", svg: tpCards("Erosion", [["Does", "Wears away"], ["Where", "Leaves its site"]], ["#c8761f", "#2f5fd0"]), fact: "Erosion is the process of Earth's surface, such as rock or soil, being worn away and transported from its original site (Oak National Academy).", words: [["original site", "the place it started"]] },
        { say: "Transportation moves sand, mud and rocks. Deposition is when they are dropped.", svg: tpCards("Next steps", [["Transportation", "Moves it"], ["Deposition", "Drops it"]], ["#2f5fd0", "#8a4a9e"]), predict: P("What is deposition?", ["Dropping the sand, mud and rocks", "Breaking rock in place"], 0, "Dropping them."), fact: "Transportation is where rivers move sand, mud and rocks; deposition is when they are dropped by the river (Oak National Academy).", words: [["deposition", "dropping material that was carried"]] },
        { say: "A landform is a natural feature made by a process such as erosion or deposition. Rivers can change course over time because of erosion.", svg: gcWeatherSVG("The whole story", 1), fact: "A landform is a natural feature created by a process such as erosion or deposition; rivers can change their course over time due to erosion (Oak National Academy).", words: [["landform", "a natural feature of the land"]] }
      ], { engine: "explain", cfg: { title: "Four words", hint: "Break, carry, move, drop.", cases: [
        { story: "Weathering: match the job.", slots: [
          SL("Breaks rock in place", "weathering", [["deposition", "word-guess"], ["transportation", "word-guess"]], "Weathering."),
          SL("Wears away and carries off", "erosion", [["weathering", "word-guess"], ["deposition", "word-guess"]], "Erosion."),
          SL("Moves sand, mud and rocks", "transportation", [["weathering", "word-guess"], ["a landform", "word-guess"]], "Transportation."),
          SL("Drops what was carried", "deposition", [["erosion", "word-guess"], ["weathering", "word-guess"]], "Deposition.")] },
        { story: "Weathering: landforms and rivers.", slots: [
          SL("A natural feature of the land is a...", "landform", [["landmark map", "word-guess"], ["weather chart", "word-guess"]], "Landform."),
          SL("Erosion and deposition both make...", "landforms", [["clocks", "word-guess"], ["maps", "word-guess"]], "Landforms."),
          SL("Rivers can change their...", "course", [["name", "false-certainty"], ["colour only", "false-certainty"]], "Course."),
          SL("A river can do this because of...", "erosion", [["freezing rain only", "false-certainty"], ["lava", "false-certainty"]], "Erosion.")] }
      ] } }, [
        Q("Which word means dropping material that was carried?", "Deposition", [["Weathering", "word-guess"], ["Erosion", "word-guess"]], "Deposition.", "OAK-RIV"),
        Q("Which word means moving sand, mud and rocks?", "Transportation", [["Weathering", "word-guess"], ["Deposition", "word-guess"]], "Transportation.", "OAK-RIV"),
        Q("What is a landform?", "A natural feature created by a process such as erosion", [["A man-made road", "false-certainty"], ["A kind of weather", "false-certainty"]], "Natural feature.", "OAK-RIV"),
        Q("Why can a river change its course?", "Because of erosion", [["Because of magnets", "false-certainty"], ["Because of maps", "false-certainty"]], "Erosion.", "OAK-RIV"),
        Q("Which does NOT move rock material?", "Weathering", [["Erosion", "false-certainty"], ["Transportation", "false-certainty"]], "Weathering.", "OAK-LAND"),
        Q("What does compare mean?", "To say how things are alike and different", [["To break rock", "word-guess"], ["To count rivers", "word-guess"]], "Alike and different.", "OAK-RIV", true)
      ]),
      lv(7, "calculate", "weathering-sums", [
        { say: "There are 3 types of weathering. 1 of them is physical. How many are not physical?", svg: tpChain(["3 - 1", "= ?"]), predict: P("What is 3 - 1?", ["2", "4", "3"], 0, "2."), fact: "There are three types of weathering: biological, chemical and physical (Oak National Academy).", words: [["subtract", "to take away"]] },
        { say: "Oak names 4 types of river erosion and 4 types of transportation. How many river processes is that?", svg: tpChain(["4 + 4", "= ?"]), predict: P("What is 4 + 4?", ["8", "16", "44"], 0, "8."), fact: "There are four types of erosion and four types of transportation in rivers (Oak National Academy).", words: [["process", "a series of changes that make something happen"]] },
        { say: "Practice numbers, not real figures. A crack widens by 2 millimetres each winter. How wide after 5 winters?", svg: tpChain(["2 x 5", "= ?"]), predict: P("What is 2 x 5?", ["10 mm", "7 mm", "25 mm"], 0, "10 mm."), fact: "Small changes caused by weathering and erosion can have large impacts over time (Oak National Academy).", words: [["millimetre", "one thousandth of a metre"]] },
        { say: "Add them: 3 types of weathering, 4 of erosion and 4 of transportation. How many named processes altogether?", svg: tpChain(["3 + 4 + 4", "= ?"]), fact: "Three types of weathering, four of erosion and four of transportation are named by Oak (Oak National Academy).", words: [["altogether", "all added up"]] }
      ], { engine: "predict", cfg: { title: "Weathering sums", beats: [
        { say: "Three types of weathering. One is physical.", svg: tpChain(["3 - 1", "?"]), reveal: tpChain(["3 - 1", "2 types"]), predict: P("How many are not physical?", ["2", "4", "3"], 0, "2.") },
        { say: "Four types of erosion and four of transportation.", svg: tpChain(["4 + 4", "?"]), reveal: tpChain(["4 + 4", "8 processes"]), predict: P("How many together?", ["8", "16", "44"], 0, "8.") },
        { say: "Practice numbers. A crack widens 2 mm a winter for 5 winters.", svg: tpChain(["2 x 5", "?"]), reveal: tpChain(["2 x 5", "10 mm"]), predict: P("How wide?", ["10 mm", "7 mm", "25 mm"], 0, "10 mm.") }
      ] } }, [
        Q("What is 3 minus 1?", "2", [["4", "calc-slip"], ["3", "calc-slip"]], "2.", "OAK-Y8"),
        Q("What is 4 plus 4?", "8", [["16", "calc-slip"], ["44", "calc-slip"]], "8.", "OAK-RIV3"),
        Q("What is 2 times 5?", "10", [["7", "calc-slip"], ["25", "calc-slip"]], "10.", "OAK-Y9"),
        Q("What is 3 plus 4 plus 4?", "11", [["8", "calc-slip"], ["12", "calc-slip"]], "11.", "OAK-RIV3"),
        Q("How many types of weathering does Oak name?", "3", [["2", "number-swap"], ["30", "number-swap"]], "Three.", "OAK-Y8"),
        Q("What does subtract mean?", "To take away", [["To add on", "word-guess"], ["To double", "word-guess"]], "Take away.", "OAK-Y8", true)
      ]),
      lv(8, "interpret", "read-the-landscape", [
        { say: "Look at a cliff with a crack and a plant growing out of it. Which weathering is likely?", svg: gcWeatherSVG("Read the clues", 0), predict: P("A root is splitting the rock. Which type?", ["Biological", "Chemical"], 0, "Biological."), fact: "Biological weathering is when rocks are broken up by the roots of plants (Oak National Academy).", words: [["clue", "a sign that helps you work something out"]] },
        { say: "A limestone cave with smooth hollows. Acid seeping through the rock is a likely cause.", svg: tpCards("Clue", [["You see", "Cave in limestone"], ["Cause", "Acid, chemical"]], ["#c8432f", "#17856b"]), predict: P("A cave hollowed out of limestone. Which type?", ["Chemical", "Physical"], 0, "Chemical."), fact: "Carbonic acid seeping through limestone can open cracks or hollow out caves (National Geographic Education).", words: [["hollow", "empty inside"]] },
        { say: "A frosty mountain with cracked rock and loose pieces. Ice in cracks is a likely cause.", svg: tpCards("Clue", [["You see", "Cracks, loose pieces"], ["Cause", "Ice, physical"]], ["#2f5fd0", "#8a4a9e"]), predict: P("Ice has forced cracks apart. Which type?", ["Physical", "Biological"], 0, "Physical."), fact: "Ice forces apart cracks in rock (Oak National Academy).", words: [["loose", "not firmly attached"]] },
        { say: "Clues suggest a cause. Weathering often has more than one cause at the same place.", svg: tpChain(["Look", "Think", "Test"]), fact: "Pupils should identify and classify examples of weathering and erosion (Oak National Academy).", words: [["classify", "to sort into groups"]] }
      ], { engine: "predict", cfg: { title: "Read the clues", beats: [
        { say: "A plant root splits a rock.", svg: tpChain(["Root", "Split rock"]), reveal: tpChain(["Root splits rock", "Biological"]), predict: P("Which type?", ["Biological", "Chemical", "Physical"], 0, "Biological.") },
        { say: "Acid rain wears stone.", svg: tpChain(["Acid rain", "Worn stone"]), reveal: tpChain(["Acid rain wears stone", "Chemical"]), predict: P("Which type?", ["Chemical", "Biological", "Physical"], 0, "Chemical.") },
        { say: "Ice forces a crack apart.", svg: tpChain(["Ice", "Crack wider"]), reveal: tpChain(["Ice forces crack", "Physical"]), predict: P("Which type?", ["Physical", "Chemical", "Biological"], 0, "Physical.") }
      ] } }, [
        Q("A root splits a rock. Which type of weathering?", "Biological", [["Chemical", "material-guess"], ["Physical", "material-guess"]], "Biological.", "OAK-Y8"),
        Q("Acid in rain wears stone. Which type?", "Chemical", [["Biological", "material-guess"], ["Physical", "material-guess"]], "Chemical.", "OAK-Y8"),
        Q("Ice forces a crack wider. Which type?", "Physical", [["Chemical", "material-guess"], ["Biological", "material-guess"]], "Physical.", "OAK-Y8"),
        Q("Which rock has caves hollowed out by carbonic acid?", "Limestone", [["Obsidian", "material-guess"], ["Basalt", "material-guess"]], "Limestone.", "NG-WEA"),
        Q("What does classify mean?", "To sort into groups", [["To melt", "word-guess"], ["To bury", "word-guess"]], "Sort into groups.", "OAK-Y9"),
        Q("What does hollow mean?", "Empty inside", [["Very heavy", "word-guess"], ["Very cold", "word-guess"]], "Empty inside.", "NG-WEA", true)
      ]),
      lv(9, "distinguish", "why-weathering-sources-differ", [
        { say: "Sources can use words differently. Oak names three types of weathering: biological, chemical and physical.", svg: tpCards("Oak says", [["Types", "Three"], ["Names", "Bio, chem, physical"]], ["#17856b", "#2f5fd0"]), fact: "Oak names three types of weathering (Oak National Academy).", words: [["differ", "to be different"]] },
        { say: "National Geographic Education names two main types of weathering: chemical and physical.", svg: tpCards("NatGeo says", [["Types", "Two main"], ["Names", "Chemical, physical"]], ["#c8761f", "#8a4a9e"]), predict: P("Do these two sources count the same number of types?", ["No, three and two", "Yes, both three"], 0, "Three and two."), fact: "National Geographic Education describes two main types of weathering, chemical and physical (National Geographic Education).", words: [["main", "most important"]] },
        { say: "Also, a National Geographic collection describes erosion as rocks being broken down. Oak separates the jobs: weathering breaks rock and erosion moves the pieces.", svg: tpCards("Erosion", [["NatGeo collection", "Broken down"], ["Oak", "Carried away"]], ["#c8761f", "#17856b"]), fact: "NatGeo says erosion is rock broken down; Oak says it is wearing away and transporting material (National Geographic Education; Oak National Academy).", words: [["definition", "what a word means"]] },
        { say: "When sources differ, say what each says. Oak is a curriculum source for children, so the app follows Oak's wording.", svg: tpChain(["Sources differ", "Say so", "Follow the curriculum"]), fact: "Oak separates weathering in place from erosion that removes material (Oak National Academy).", words: [["curriculum", "what pupils are taught in school"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Weathering: Sam says every source names exactly three types of weathering.", "Is Sam right?", "No, Oak names three and National Geographic Education names two main types", [["Yes, always three", "overclaim"], ["Yes, always seven", "overclaim"]], "Three and two.", "NG-WEA"),
        CL("Weathering: Tia says two sources defining erosion differently means one is lying.", "Is Tia right?", "No, they may use the word differently", [["Yes, one must lie", "overclaim"], ["Yes, both lie", "overclaim"]], "Different use.", "NG-ERO"),
        CL("Weathering: Raj says Oak's weathering and erosion jobs are the same.", "Is Raj right?", "No, Oak says weathering breaks rock in place and erosion moves pieces", [["Yes, identical jobs", "overclaim"], ["Yes, both are cracks", "overclaim"]], "Different jobs.", "OAK-LAND")
      ] } }, [
        Q("Oak names how many weathering types?", "Three", [["Two", "number-swap"], ["Nine", "number-swap"]], "Three.", "OAK-Y8"),
        Q("How many main types of weathering does National Geographic Education name?", "Two", [["Three", "number-swap"], ["Seven", "number-swap"]], "Two.", "NG-WEA"),
        Q("What is the safe thing to do when sources differ?", "Say what each says and that they differ", [["Pick one silently", "false-certainty"], ["Ignore both", "false-certainty"]], "Say they differ.", "NG-ERO"),
        Q("How does Oak describe erosion?", "Wearing away and transporting material from its original site", [["Only freezing", "material-guess"], ["Only acid", "material-guess"]], "Transporting material.", "OAK-RIV"),
        Q("What does definition mean?", "What a word means", [["A kind of rock", "word-guess"], ["A type of cave", "word-guess"]], "What a word means.", "NG-ERO"),
        Q("What does curriculum mean?", "What pupils are taught in school", [["A cave wall", "word-guess"], ["A type of rain", "word-guess"]], "What is taught.", "OAK-Y8", true)
      ]),
      lv(10, "imagine", "a-pebbles-journey", [
        { say: "Imagine a cliff. Weathering breaks a piece off, in place, into smaller pieces.", svg: gcWeatherSVG("A pebble's journey", 1), fact: "Weathering breaks down rocks while they are in place (Oak National Academy).", words: [["journey", "a trip from one place to another"]] },
        { say: "Rain and a river erode and carry the pieces. Rivers move sand, mud and rocks. This is transportation.", svg: gcWeatherSVG("Carried by water", 1), predict: P("What moves the pieces along a river?", ["Transportation by the river", "Weathering"], 0, "River transportation."), fact: "Transportation is where rivers move sand, mud and rocks (Oak National Academy).", words: [["load", "the material a river carries"]] },
        { say: "When the river loses its energy it can no longer carry its load. The pieces are dropped. This is deposition.", svg: gcWeatherSVG("Dropped at the end", 1), fact: "Deposition occurs when the river has lost its energy and can no longer carry its load (Oak National Academy).", words: [["energy", "the power to make things move"]] },
        { say: "Ice can do this too. Glaciers pluck and scrape the land. The moved material is called moraine, and it is dropped when the ice melts.", svg: tpChain(["Glacier erodes", "Carries moraine", "Ice melts, drops it"]), fact: "Glaciers erode by plucking and abrasion; moraine is moved in transportation and dropped in deposition when the ice melts (Oak National Academy).", words: [["moraine", "material moved and dropped by a glacier"]] }
      ], { engine: "explain", cfg: { title: "A pebble's journey", hint: "Break, carry, drop.", cases: [
        { story: "Weathering: a pebble from cliff to sea.", slots: [
          SL("Weathering breaks rock...", "in place", [["in space", "place-swap"], ["under the sea only", "place-swap"]], "In place."),
          SL("Water erodes and carries the...", "pieces", [["clouds", "word-guess"], ["maps", "word-guess"]], "Pieces."),
          SL("A river moving pieces is...", "transportation", [["deposition", "word-guess"], ["weathering", "word-guess"]], "Transportation."),
          SL("Dropping them is...", "deposition", [["erosion", "word-guess"], ["transportation", "word-guess"]], "Deposition.")] },
        { story: "Weathering: glaciers and moraine.", slots: [
          SL("Glaciers erode by plucking and...", "abrasion", [["painting", "word-guess"], ["farming", "word-guess"]], "Abrasion."),
          SL("The material they carry is called...", "moraine", [["marble", "word-guess"], ["magma", "word-guess"]], "Moraine."),
          SL("The glacier moves it by...", "transportation", [["deposition", "word-guess"], ["weathering", "word-guess"]], "Transportation."),
          SL("When the ice melts it is dropped, called...", "deposition", [["erosion", "word-guess"], ["weathering", "word-guess"]], "Deposition.")] }
      ] } }, [
        Q("What breaks a rock into smaller pieces without moving them?", "Weathering", [["Deposition", "word-guess"], ["Transportation", "word-guess"]], "Weathering.", "OAK-Y3"),
        Q("What is it called when a river moves sand, mud and rocks?", "Transportation", [["Deposition", "word-guess"], ["Weathering", "word-guess"]], "Transportation.", "OAK-RIV"),
        Q("When does deposition happen in a river?", "When the river loses its energy", [["When the river speeds up", "false-certainty"], ["When it freezes into a rock", "false-certainty"]], "Loses energy.", "OAK-RIV3"),
        Q("How do glaciers erode land?", "By plucking and abrasion", [["By acid rain", "material-guess"], ["By wind alone", "material-guess"]], "Plucking, abrasion.", "OAK-GLA"),
        Q("What is moraine?", "Material moved and dropped by a glacier", [["A kind of cave", "word-guess"], ["Melted rock", "word-guess"]], "Glacier material.", "OAK-GLA"),
        Q("What does energy mean here?", "The power to make things move", [["A kind of rock", "word-guess"], ["A cold place", "word-guess"]], "Power to move.", "OAK-RIV3", true)
      ]),
      lv(11, "connect", "weathering-joined-up", [
        { say: "Weathering joins to soil. Weathering helps form soil.", svg: tpCards("Soil", [["Weathering", "Breaks rock"], ["Helps form", "Soil"]], ["#17856b", "#c8761f"]), fact: "Weathering helps form soil (Oak National Academy).", words: [["soil", "the loose top layer of earth where plants grow"]] },
        { say: "It joins to the rock cycle. Broken pieces, or sediment, can compact and cement into sedimentary rock.", svg: tpChain(["Weathering", "Sediment", "Sedimentary rock"]), predict: P("Where do the pieces of sediment come from?", ["Weathered and eroded rock", "Melted lava only"], 0, "Weathered rock."), fact: "Sedimentary rock forms from sediment that is compacted and cemented (Oak National Academy).", words: [["sediment", "small pieces of rock and other material that settle in layers"]] },
        { say: "It joins to rivers. Rivers erode, transport and deposit, and can change course over time.", svg: tpCards("Rivers", [["Erode", "Wear away"], ["Deposit", "Drop load"]], ["#2f5fd0", "#c8761f"]), fact: "Rivers can change their course over time due to erosion (Oak National Academy).", words: [["course", "the path a river takes"]] },
        { say: "It joins to places you can visit. Wind erosion made the arches of Arches National Park in Utah.", svg: tpCards("Wind", [["Arches", "Utah, USA"], ["Made by", "Wind erosion"]], ["#c8761f", "#8a4a9e"]), fact: "Wind erosion is behind the eroded features that give Arches National Park its name (National Geographic Education).", words: [["arch", "a curved opening in rock"]] }
      ], { engine: "explain", cfg: { title: "Joining weathering up", hint: "Soil, rock cycle, rivers, wind.", cases: [
        { story: "Weathering: soil and sediment.", slots: [
          SL("Weathering helps form...", "soil", [["salt", "word-guess"], ["steel", "word-guess"]], "Soil."),
          SL("Broken pieces of rock can become...", "sediment", [["lava", "material-guess"], ["magma", "material-guess"]], "Sediment."),
          SL("Sediment can compact and cement into... rock", "sedimentary", [["igneous", "material-guess"], ["volcanic", "material-guess"]], "Sedimentary."),
          SL("This links weathering to the... cycle", "rock", [["water only", "false-certainty"], ["moon", "false-certainty"]], "Rock cycle.")] },
        { story: "Weathering: rivers and wind.", slots: [
          SL("Rivers can change their...", "course", [["colour at will", "false-certainty"], ["name by law", "false-certainty"]], "Course."),
          SL("They do it through...", "erosion", [["freezing only", "false-certainty"], ["magnets", "false-certainty"]], "Erosion."),
          SL("Wind erosion made the arches of Arches National Park in...", "Utah", [["Cairo", "place-swap"], ["Oslo", "place-swap"]], "Utah."),
          SL("A curved opening in rock is an...", "arch", [["anchor", "word-guess"], ["arrow", "word-guess"]], "Arch.")] }
      ] } }, [
        Q("What does weathering help form?", "Soil", [["Lava", "material-guess"], ["Stars", "material-guess"]], "Soil.", "OAK-Y8"),
        Q("What do compacted and cemented sediments become?", "Sedimentary rock", [["Igneous rock", "material-guess"], ["Magma", "material-guess"]], "Sedimentary rock.", "OAK-Y8"),
        Q("What can erosion do to a river?", "Change its course", [["Stop it flowing for ever", "false-certainty"], ["Turn it to ice only", "false-certainty"]], "Change course.", "OAK-RIV"),
        Q("What made the arches in Arches National Park?", "Wind erosion", [["Acid rain", "material-guess"], ["Lava", "material-guess"]], "Wind erosion.", "NG-ERO"),
        Q("What does soil mean?", "The loose top layer of earth where plants grow", [["A kind of lava", "word-guess"], ["A type of cloud", "word-guess"]], "Top layer of earth.", "OAK-Y8"),
        Q("What does arch mean?", "A curved opening in rock", [["A kind of rain", "word-guess"], ["A cold wind", "word-guess"]], "Curved opening.", "NG-ERO", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-varies-weathering", [
        { say: "Some facts are fixed meanings. Weathering breaks rock in place. Erosion removes material.", svg: tpCards("Fixed", [["Weathering", "Breaks in place"], ["Erosion", "Removes material"]], ["#17856b", "#2f5fd0"]), fact: "Erosion removes material while weathering breaks it down in place (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are counted by a source. Oak counts three types of weathering and National Geographic Education counts two main ones.", svg: tpCards("Counted", [["Oak", "Three"], ["NatGeo", "Two main"]], ["#c8761f", "#8a4a9e"]), fact: "Oak names three types of weathering; National Geographic Education names two main types (Oak National Academy; National Geographic Education).", words: [["counted", "worked out by a source"]] },
        { say: "Some facts depend on the place. What weathers a rock depends on whether there is ice, acid rain or roots.", svg: tpChain(["Ice", "Acid", "Roots"]), fact: "Weathering can be biological, chemical or physical (Oak National Academy).", words: [["depends", "changes with the situation"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, counted or varies?", hint: "Which kind of fact is it?",
        bins: [{ id: "f", label: "Fixed meaning" }, { id: "v", label: "Counted or varies" }],
        items: [{ id: "a", label: "Weathering breaks rock in place", icon: "paper", bin: "f" }, { id: "b", label: "Erosion removes material", icon: "paper", bin: "f" }, { id: "c", label: "Deposition drops material", icon: "paper", bin: "f" }, { id: "d", label: "How many weathering types a source lists", icon: "pen", bin: "v" }, { id: "e", label: "What breaks a rock in a place", icon: "pen", bin: "v" }, { id: "f", label: "How fast a crack widens", icon: "ruler", bin: "v" }] }, SORTCFG) }, [
        Q("Which is a fixed meaning?", "Weathering breaks rock in place", [["All sources count two types", "false-certainty"], ["Every rock cracks in one winter", "false-certainty"]], "Fixed meaning.", "OAK-LAND"),
        Q("Which depends on which source you read?", "How many types of weathering are named", [["That erosion removes material", "false-certainty"], ["That deposition drops material", "false-certainty"]], "Depends on the source.", "NG-WEA"),
        Q("Which depends on the place?", "What weathers the rock there", [["The meaning of erosion", "false-certainty"], ["The meaning of deposition", "false-certainty"]], "Depends on place.", "OAK-Y8"),
        Q("Does every source word weathering the same way?", "No, they can differ", [["Yes, always", "false-certainty"], ["Yes, in every book", "false-certainty"]], "They can differ.", "NG-ERO"),
        Q("What does depends mean?", "Changes with the situation", [["Stays exactly the same", "word-guess"], ["Is very hard", "word-guess"]], "Changes with situation.", "OAK-Y8"),
        Q("What does counted mean here?", "Worked out by a source", [["Hidden from view", "word-guess"], ["Said by no one", "word-guess"]], "Worked out.", "NG-WEA", true)
      ])
    ]
  });
})();
