// Extra Social Studies X3: Coasts. 12 levels. Prefix gd.

function gdCoastSVG(cap, n) {
  let s = tpBg(cap, "#e3eef5", "#eef1e6");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  const ST = 'stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
  const ROCK = "#d9d2bd";
  if (n === 1) {
    // plan view: headland between two bays
    let g = '<g data-seq="0/2" data-rise="6" data-ms="520"><rect x="20" y="54" width="360" height="100" rx="8" fill="#bcd7e6" ' + ST + '/>';
    g += '<path d="M20,54 L380,54 L380,96 Q330,80 300,90 Q280,96 268,112 Q258,134 210,136 Q162,134 152,112 Q140,96 120,90 Q70,80 20,96 Z" fill="' + ROCK + '" ' + ST + "/></g>";
    g += '<g data-seq="1/2" data-rise="6" data-ms="520">' + T(66, 122, "Bay", 11) + T(210, 118, "Headland", 11) + T(334, 122, "Bay", 11) + T(110, 168, "Bay: land curves inwards", 9) + T(290, 168, "Headland: sticks out", 9) + "</g>";
    return s + g + kCap(cap);
  }
  const names = ["Headland", "Cave", "Arch", "Stack", "Stump"];
  const xs = [14, 92, 170, 248, 326];
  let g = "";
  names.forEach(function (nm, i) {
    const x = xs[i];
    let p = '<rect x="' + x + '" y="54" width="68" height="92" rx="6" fill="#bcd7e6" ' + ST + "/>";
    if (i === 0) p += '<path d="M' + x + ",146 L" + x + ",80 L" + (x + 52) + ",80 L" + (x + 60) + ',146 Z" fill="' + ROCK + '" ' + ST + "/>";
    if (i === 1) p += '<path d="M' + x + ",146 L" + x + ",80 L" + (x + 52) + ",80 L" + (x + 60) + ',146 Z" fill="' + ROCK + '" ' + ST + '/><ellipse cx="' + (x + 44) + '" cy="136" rx="9" ry="12" fill="#3a3f48"/>';
    if (i === 2) p += '<path d="M' + x + ",146 L" + x + ",80 L" + (x + 56) + ",80 L" + (x + 60) + ",146 L" + (x + 46) + ",146 L" + (x + 46) + ",118 Q" + (x + 34) + ",100 " + (x + 22) + ",118 L" + (x + 22) + ',146 Z" fill="' + ROCK + '" ' + ST + "/>";
    if (i === 3) p += '<path d="M' + x + ",146 L" + x + ",118 L" + (x + 16) + ",118 L" + (x + 20) + ',146 Z" fill="' + ROCK + '" ' + ST + '/><path d="M' + (x + 36) + "," + 146 + " L" + (x + 38) + "," + 84 + " L" + (x + 56) + "," + 84 + " L" + (x + 58) + ',146 Z" fill="' + ROCK + '" ' + ST + "/>";
    if (i === 4) p += '<path d="M' + x + ",146 L" + x + ",124 L" + (x + 14) + ",124 L" + (x + 18) + ',146 Z" fill="' + ROCK + '" ' + ST + '/><path d="M' + (x + 38) + ",146 L" + (x + 40) + ",132 L" + (x + 54) + ",132 L" + (x + 56) + ',146 Z" fill="' + ROCK + '" ' + ST + "/>";
    g += '<g data-seq="' + i + '/5" data-rise="6" data-ms="420">' + p + T(x + 34, 164, (i + 1) + " " + nm, 10) + "</g>";
  });
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-CST6", text: "Oak National Academy, Coastal erosion (Year 6 geography, Coasts unit): the coastline is eroded by the actions of the wind, waves and human activity; erosion can create landforms such as caves, arches and sea stacks; waves are the movements of energy across water; erosion is the process of Earth's surface, such as rock or soil, being worn away and transported from its original site (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/coastal-erosion" },
    { id: "OAK-CSTUK", text: "Oak National Academy, The coast of the UK (key stage 2 geography): a headland is a cliff that sticks out into the sea and is surrounded by water on three sides (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-coast-of-the-uk" },
    { id: "OAK-MAP", text: "Oak National Academy, Mapping the coast (key stage 2 geography): maps can help us identify human and physical features of coasts; the UK has a lot of coastline because it includes one large island, part of another, and thousands of smaller islands; a bay is an inlet of the sea where the land curves inwards (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/mapping-the-coast" },
    { id: "OAK-CHG", text: "Oak National Academy, The changing coastline (key stage 2 geography): harder rocks erode more slowly than softer rocks; coastlines made of hard rock create a headland; coastal communities at risk are deeply affected by changes caused by erosion, flooding or sea level rise (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-changing-coastline" },
    { id: "OAK-LINE", text: "Oak National Academy, The UK's coastline (key stage 3 geography): the coastline is where the land meets the sea; the United Kingdom is a range of islands, each with their own coastline (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-uks-coastline" },
    { id: "OAK-Y7", text: "Oak National Academy, Erosional coastal landforms (Year 7 geography): there are four types of erosion, abrasion, hydraulic action, attrition and solution; the geology of a coastline will have an impact on the rate of erosion; coastal landforms such as arches are formed through erosional processes over millions of years; the sequence from a headland to a stump is headland, cave, arch, stack, stump; abrasion is rock carried by waves knocking against a cliff face; attrition is rocks carried by waves knocking against each other; solution is rock dissolved by seawater (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/erosional-coastal-landforms" },
    { id: "OAK-HYD", text: "Oak National Academy, Coastal erosion landforms (key stage 4): hydraulic power is when waves compress air into cracks in the rock, putting pressure on it and causing it to break over time; coastal landforms form over time through erosion and weathering, progressing from caves to arches, which collapse into stacks and eventually erode into stumps (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/coastal-erosion-landforms" },
    { id: "OAK-WAV", text: "Oak National Academy, Wave processes at the coast (key stage 4): the coast is shaped by processes of erosion, listed as hydraulic power, abrasion and attrition, and by transportation of sediment (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/wave-processes-at-the-coast" },
    { id: "OAK-JC", text: "Oak National Academy, Examples of coastal landforms (key stage 4): the Jurassic Coast has landforms of coastal erosion such as headlands and stacks like Old Harry, arches like Durdle Door and coves like Lulworth Cove; Old Harry is a chalk stack at the tip of The Foreland and was once part of the headland; the landforms were formed over millions of years, not quickly (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/examples-of-coastal-landforms" },
    { id: "RGS-COAST", text: "Royal Geographical Society, Coastal landscapes poster: coasts are shaped by erosion, transportation and deposition; erosion is the wearing away of rock along the coastline; transportation is the movement of beach material; deposition is when the sea loses energy and drops the material it has been carrying; Durdle Door in Dorset is an example of an arch (checked 23 Dec 2026).", url: "https://www.rgs.org/media/whigvclr/coastallandscapesposter.pdf" },
    { id: "RGS-JC", text: "Royal Geographical Society, The Jurassic Coast: Durdle Door is a natural coastal arch carved out of Portland Limestone; at the eastern end, towards Studland Bay, the chalk cliffs have been eroded into stacks and pinnacles called Old Harry Rocks; the Jurassic Coast is a World Heritage Site recognised for its rocks, fossils and landforms (checked 23 Dec 2026).", url: "https://rgs.org/schools/resources-for-schools/jurassic-coast" },
    { id: "OS-JC", text: "Ordnance Survey GetOutside, The 10 best geological features along the Jurassic Coast: Old Harry Rocks at the eastern end are formed by chalk of late Cretaceous age and erosion by the sea has created the stacks (checked 23 Dec 2026).", url: "https://getoutside.ordnancesurvey.co.uk/guides/the-10-best-geological-features-along-the-jurassic-coast" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-coasts", subject: "social", geo: true, group: "rocks", year: 5, strand: "Geology: Coasts", title: "Coasts", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "coast-words", [
        { say: "The coastline is where the land meets the sea.", svg: gdCoastSVG("The coast", 1), fact: "The coastline is where the land meets the sea (Oak National Academy).", words: [["coastline", "where the land meets the sea"]] },
        { say: "The UK has a lot of coastline. It includes one large island, part of another and thousands of smaller islands.", svg: tpCards("UK coast", [["Islands", "Thousands"], ["Result", "Lots of coast"]], ["#2f5fd0", "#17856b"]), predict: P("Why does the UK have so much coastline?", ["It is made of many islands", "It has no sea"], 0, "Many islands."), fact: "The UK has a lot of coastline because it includes one large island, part of another, and thousands of smaller islands (Oak National Academy).", words: [["island", "land surrounded by water"]] },
        { say: "A bay is an inlet of the sea where the land curves inwards.", svg: gdCoastSVG("A bay", 1), fact: "A bay is an inlet of the sea where the land curves inwards (Oak National Academy).", words: [["bay", "an inlet of the sea where land curves inwards"]] },
        { say: "A headland is a cliff that sticks out into the sea. It is surrounded by water on three sides.", svg: gdCoastSVG("A headland", 1), fact: "A headland is a cliff that sticks out into the sea and is surrounded by water on three sides (Oak National Academy).", words: [["headland", "a cliff that sticks out into the sea"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Headland or bay?", hint: "Sticks out, or curves in?",
        bins: [{ id: "h", label: "Headland" }, { id: "b", label: "Bay" }],
        items: [{ id: "a", label: "Sticks out into the sea", icon: "block", bin: "h" }, { id: "b", label: "Water on three sides", icon: "waves", bin: "h" }, { id: "c", label: "Made of harder rock", icon: "block", bin: "h" }, { id: "d", label: "Inlet of the sea", icon: "waves", bin: "b" }, { id: "e", label: "Land curves inwards", icon: "waves", bin: "b" }, { id: "f", label: "Sea has cut into the land", icon: "waves", bin: "b" }] }, SORTCFG) }, [
        Q("Where is the coastline?", "Where the land meets the sea", [["Where the sky meets the land", "place-swap"], ["Deep inland", "place-swap"]], "Land meets sea.", "OAK-LINE"),
        Q("Why does the UK have a lot of coastline?", "It includes many islands", [["It has no islands", "false-certainty"], ["It is a desert", "false-certainty"]], "Many islands.", "OAK-MAP"),
        Q("What is a bay?", "An inlet of the sea where the land curves inwards", [["A cliff sticking out into the sea", "word-guess"], ["A flat sandy desert", "word-guess"]], "Inlet.", "OAK-MAP"),
        Q("What is a headland?", "A cliff sticking out into the sea", [["An inlet of the sea", "word-guess"], ["A deep cave", "word-guess"]], "Sticks out.", "OAK-CSTUK"),
        Q("How many sides of a headland are surrounded by water?", "Three", [["One", "number-swap"], ["Nine", "number-swap"]], "Three.", "OAK-CSTUK"),
        Q("What does island mean?", "Land surrounded by water", [["Water surrounded by land", "word-guess"], ["A very tall cliff", "word-guess"]], "Surrounded by water.", "OAK-MAP", true)
      ]),
      lv(2, "observe", "four-ways-waves-erode", [
        { say: "Waves are movements of energy across water. They wear away rock along the coast.", svg: tpCards("Waves", [["What", "Energy moving"], ["Where", "Across water"]], ["#2f5fd0", "#17856b"]), fact: "Waves are the movements of energy across water (Oak National Academy).", words: [["wave", "a movement of energy across water"]] },
        { say: "Oak names four types of coastal erosion: abrasion, hydraulic action, attrition and solution.", svg: tpCards("Four types", [["1", "Abrasion"], ["2", "Hydraulic action"]], ["#8a4a9e", "#c8761f"]), predict: P("How many types of erosion does Oak name here?", ["Four", "Nine"], 0, "Four."), fact: "There are four types of erosion: abrasion, hydraulic action, attrition and solution (Oak National Academy).", words: [["abrasion", "rock carried by waves wearing a cliff down"]] },
        { say: "Hydraulic power means waves compress air into cracks in the rock. The pressure causes the rock to break over time.", svg: tpChain(["Wave hits cliff", "Air squeezed into crack", "Rock breaks over time"]), fact: "Hydraulic power is when waves compress air into cracks in the rock, putting pressure on it and causing it to break over time (Oak National Academy).", words: [["compress", "to squeeze into a smaller space"]] },
        { say: "Attrition is rocks knocking against each other. Solution is rock dissolved by seawater.", svg: tpCards("More types", [["Attrition", "Rocks knock together"], ["Solution", "Seawater dissolves"]], ["#c8432f", "#17856b"]), fact: "Attrition is rocks carried by waves knocking against each other; solution is rock dissolved by seawater (Oak National Academy).", words: [["dissolve", "to mix into a liquid and disappear"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Match the process", hint: "Air in cracks, or rocks knocking?",
        bins: [{ id: "a", label: "Waves force or knock rock" }, { id: "b", label: "Seawater dissolves rock" }],
        items: [{ id: "a", label: "Waves squeeze air into cracks", icon: "waves", bin: "a" }, { id: "b", label: "Rocks knock against each other", icon: "block", bin: "a" }, { id: "c", label: "Rock carried by waves wears the cliff", icon: "block", bin: "a" }, { id: "d", label: "Rock dissolved by seawater", icon: "waves", bin: "b" }, { id: "e", label: "Seawater slowly dissolves rock", icon: "waves", bin: "b" }, { id: "f", label: "Salt water eats into rock", icon: "waves", bin: "b" }] }, SORTCFG) }, [
        Q("What are waves?", "Movements of energy across water", [["Walls of rock", "word-guess"], ["Cracks in cliffs", "word-guess"]], "Energy moving.", "OAK-CST6"),
        Q("How many types of coastal erosion does Oak's Year 7 lesson name?", "Four", [["Two", "number-swap"], ["Nine", "number-swap"]], "Four.", "OAK-Y7"),
        Q("What is hydraulic power?", "Waves compressing air into cracks so rock breaks", [["Rocks knocking together", "material-guess"], ["Seawater dissolving rock", "material-guess"]], "Air in cracks.", "OAK-HYD"),
        Q("What is attrition?", "Rocks carried by waves knocking against each other", [["Waves squeezing air into cracks", "material-guess"], ["Wind blowing sand", "material-guess"]], "Rocks knocking.", "OAK-Y7"),
        Q("What is solution?", "Rock dissolved by seawater", [["Rock frozen in ice", "material-guess"], ["Rock melted by lava", "material-guess"]], "Dissolved.", "OAK-Y7"),
        Q("What does compress mean?", "To squeeze into a smaller space", [["To stretch out", "word-guess"], ["To heat up", "word-guess"]], "Squeeze.", "OAK-HYD", true)
      ]),
      lv(3, "infer", "headland-to-stump", [
        { say: "Start with a headland. It sticks out into the sea.", svg: gdCoastSVG("From headland to stump", 0), fact: "The sequence from a headland to a stump is headland, cave, arch, stack, stump (Oak National Academy).", words: [["sequence", "things in a set order"]] },
        { say: "Waves attack a crack and widen it. Over time the crack becomes a hollowed out cave.", svg: tpChain(["Headland", "Crack widens", "Cave"]), predict: P("What does a crack in a headland become?", ["A cave", "A volcano"], 0, "A cave."), fact: "Caves progress to arches in coastal landforms (Oak National Academy).", words: [["cave", "a large hollow in a cliff"]] },
        { say: "A cave that breaks through the headland makes an arch. The top of an arch can collapse and leave a stack.", svg: tpChain(["Cave", "Arch", "Stack"]), fact: "Caves progress to arches, which collapse into stacks, and eventually erode into stumps (Oak National Academy).", words: [["stack", "a tall column of rock standing in the sea"]] },
        { say: "A stack keeps eroding. Eventually it becomes a stump. This takes millions of years.", svg: tpChain(["Stack", "Eroded", "Stump"]), fact: "Coastal landforms such as arches are formed through erosional processes over millions of years (Oak National Academy).", words: [["stump", "the low part of a stack that is left"]] }
      ], { engine: "explain", cfg: { title: "Headland to stump", hint: "Cave, arch, stack, stump.", cases: [
        { story: "Coasts: the order of landforms.", slots: [
          SL("First comes a...", "headland", [["stump", "word-guess"], ["stack", "word-guess"]], "Headland."),
          SL("Then waves hollow out a...", "cave", [["stump", "word-guess"], ["bay", "word-guess"]], "Cave."),
          SL("The cave breaks through to make an...", "arch", [["island", "word-guess"], ["inlet", "word-guess"]], "Arch."),
          SL("The arch collapses to leave a...", "stack", [["beach", "word-guess"], ["bay", "word-guess"]], "Stack.")] },
        { story: "Coasts: the last steps and time.", slots: [
          SL("The stack erodes to a...", "stump", [["headland", "word-guess"], ["cave", "word-guess"]], "Stump."),
          SL("This takes millions of...", "years", [["minutes", "false-certainty"], ["seconds", "false-certainty"]], "Years."),
          SL("The sequence has... named landforms", "five", [["two", "number-swap"], ["fifty", "number-swap"]], "Five."),
          SL("The sequence begins with a...", "headland", [["stump", "word-guess"], ["arch", "word-guess"]], "Headland.")] }
      ] } }, [
        Q("What is the first landform in Oak's sequence?", "Headland", [["Stump", "word-guess"], ["Arch", "word-guess"]], "Headland.", "OAK-Y7"),
        Q("What does a crack in a headland widen into?", "A cave", [["A volcano", "false-certainty"], ["A river", "false-certainty"]], "Cave.", "OAK-HYD"),
        Q("What does an arch collapse into?", "A stack", [["A cave", "word-guess"], ["A headland", "word-guess"]], "Stack.", "OAK-HYD"),
        Q("What does a stack eventually erode into?", "A stump", [["A bay", "word-guess"], ["A cave", "word-guess"]], "Stump.", "OAK-HYD"),
        Q("How long do arches take to form?", "Millions of years", [["A few minutes", "time-direction"], ["One afternoon", "time-direction"]], "Millions of years.", "OAK-Y7"),
        Q("What does sequence mean?", "Things in a set order", [["Things all mixed up", "word-guess"], ["Things made of lava", "word-guess"]], "Set order.", "OAK-Y7", true)
      ]),
      lv(4, "evidence", "check-coast-claims", [
        { say: "Claim one: caves, arches and stacks form quickly. Oak says they take millions of years.", svg: tpCards("Check", [["Claim", "Quickly"], ["Oak says", "Millions of years"]], ["#c8432f", "#17856b"]), fact: "Coastal landforms at the Jurassic Coast were formed over millions of years, not quickly (Oak National Academy).", words: [["claim", "something said to be true"]] },
        { say: "Claim two: hard rock erodes faster than soft rock. Oak says harder rocks erode more slowly.", svg: tpCards("Check", [["Claim", "Hard erodes faster"], ["Oak says", "Hard erodes slower"]], ["#c8432f", "#17856b"]), fact: "Harder rocks erode more slowly than softer rocks (Oak National Academy).", words: [["resist", "to hold out against"]] },
        { say: "Claim three: only waves erode the coast. Oak says wind, waves and human activity all erode it.", svg: tpCards("Check", [["Claim", "Only waves"], ["Oak says", "Wind, waves, people"]], ["#c8432f", "#17856b"]), fact: "The coastline is eroded by the actions of the wind, waves and human activity (Oak National Academy).", words: [["human activity", "things people do"]] },
        { say: "Check each claim against a source before you believe it.", svg: tpChain(["Claim", "Source", "Decide"]), fact: "The geology of a coastline will have an impact on the rate of erosion (Oak National Academy).", words: [["geology", "the rocks that make up a place"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Coasts: Ben says arches form in a single storm.", "Is Ben right?", "No, they take millions of years", [["Yes, in one storm", "overclaim"], ["Yes, in one hour", "overclaim"]], "Millions of years.", "OAK-JC"),
        CL("Coasts: Cleo says hard rock erodes faster than soft rock.", "Is Cleo right?", "No, harder rock erodes more slowly", [["Yes, always faster", "overclaim"], ["Yes, hard rock melts", "overclaim"]], "Hard is slower.", "OAK-CHG"),
        CL("Coasts: Dev says only waves erode the coast.", "Is Dev right?", "No, wind and human activity also erode it", [["Yes, only waves", "overclaim"], ["Yes, only rain", "overclaim"]], "Not only waves.", "OAK-CST6")
      ] } }, [
        Q("How long do the Jurassic Coast landforms take to form?", "Millions of years", [["One week", "time-direction"], ["One day", "time-direction"]], "Millions of years.", "OAK-JC"),
        Q("Which rock erodes more slowly?", "Harder rock", [["Softer rock", "false-certainty"], ["Neither erodes", "false-certainty"]], "Harder rock.", "OAK-CHG"),
        Q("What erodes the coastline according to Oak?", "Wind, waves and human activity", [["Only wind", "overclaim"], ["Only ice", "overclaim"]], "Several things.", "OAK-CST6"),
        Q("What kind of coastline creates a headland?", "Hard rock", [["Only sand", "material-guess"], ["Only soil", "material-guess"]], "Hard rock.", "OAK-CHG"),
        Q("What does geology mean?", "The rocks that make up a place", [["The weather in a place", "word-guess"], ["The people in a place", "word-guess"]], "The rocks.", "OAK-Y7"),
        Q("What does resist mean?", "To hold out against", [["To fall apart at once", "word-guess"], ["To float away", "word-guess"]], "Hold out.", "OAK-CHG", true)
      ]),
      lv(5, "explain", "why-headlands-and-bays", [
        { say: "Coasts often have both hard rock and soft rock. The sea erodes the softer rock faster.", svg: tpCards("Two rocks", [["Soft rock", "Erodes faster"], ["Hard rock", "Erodes slower"]], ["#c8761f", "#2f5fd0"]), predict: P("Which rock does the sea wear away faster?", ["Softer rock", "Harder rock"], 0, "Softer rock."), fact: "Harder rocks erode more slowly than softer rocks (Oak National Academy).", words: [["erode", "to wear away"]] },
        { say: "The soft rock wears back and forms a bay. The land curves inwards.", svg: gdCoastSVG("A bay forms", 1), fact: "A bay is an inlet of the sea where the land curves inwards (Oak National Academy).", words: [["inlet", "a narrow stretch of sea reaching into land"]] },
        { say: "The hard rock stays and sticks out. This is a headland.", svg: gdCoastSVG("A headland stays", 1), fact: "Coastlines made of hard rock create a headland (Oak National Academy).", words: [["stays", "remains in place"]] },
        { say: "So geology matters. The kind of rock decides the shape of the coast.", svg: tpChain(["Different rocks", "Different rates", "Different shapes"]), fact: "The geology of a coastline will have an impact on the rate of erosion (Oak National Academy).", words: [["rate", "how fast something happens"]] }
      ], { engine: "explain", cfg: { title: "Headlands and bays", hint: "Hard stays, soft wears.", cases: [
        { story: "Coasts: why a headland.", slots: [
          SL("Some rock along a coast is harder and some...", "softer", [["wetter", "word-guess"], ["bluer", "word-guess"]], "Softer."),
          SL("The sea wears away the softer rock...", "faster", [["slower", "false-certainty"], ["never", "false-certainty"]], "Faster."),
          SL("The harder rock sticks out as a...", "headland", [["bay", "word-guess"], ["beach", "word-guess"]], "Headland."),
          SL("Hard rock erodes more...", "slowly", [["quickly", "false-certainty"], ["loudly", "word-guess"]], "Slowly.")] },
        { story: "Coasts: why a bay.", slots: [
          SL("Softer rock wears back, forming a...", "bay", [["cliff", "word-guess"], ["stack", "word-guess"]], "Bay."),
          SL("The land curves...", "inwards", [["outwards", "word-guess"], ["upwards", "word-guess"]], "Inwards."),
          SL("The shape depends on the...", "geology", [["flag", "word-guess"], ["calendar", "word-guess"]], "Geology."),
          SL("Different rocks erode at different...", "rates", [["colours", "word-guess"], ["flags", "word-guess"]], "Rates.")] }
      ] } }, [
        Q("Which rock does the sea wear away faster?", "Softer rock", [["Harder rock", "false-certainty"], ["Neither", "false-certainty"]], "Softer.", "OAK-CHG"),
        Q("What forms where the softer rock wears back?", "A bay", [["A headland", "word-guess"], ["A stack", "word-guess"]], "Bay.", "OAK-MAP"),
        Q("What stays out as the harder rock wears slowly?", "A headland", [["A bay", "word-guess"], ["An inlet", "word-guess"]], "Headland.", "OAK-CHG"),
        Q("What decides how fast a coast erodes?", "The geology of the coast", [["The colour of the sea", "false-certainty"], ["The name of the beach", "false-certainty"]], "Geology.", "OAK-Y7"),
        Q("What does erode mean?", "To wear away", [["To build up", "word-guess"], ["To freeze", "word-guess"]], "Wear away.", "OAK-CST6"),
        Q("What does inlet mean?", "A narrow stretch of sea reaching into land", [["A tall cliff", "word-guess"], ["A flat desert", "word-guess"]], "Sea into land.", "OAK-MAP", true)
      ]),
      lv(6, "compare", "three-coastal-jobs", [
        { say: "The sea does three jobs at the coast: erosion, transportation and deposition.", svg: tpChain(["Erosion", "Transportation", "Deposition"]), fact: "Coasts are shaped by the processes of erosion, transportation and deposition (Royal Geographical Society).", words: [["process", "a series of changes that make something happen"]] },
        { say: "Erosion is the wearing away of rock along the coastline.", svg: tpCards("Erosion", [["Does", "Wears rock away"], ["Where", "Along the coast"]], ["#c8432f", "#2f5fd0"]), fact: "Erosion is the wearing away of rock along the coastline (Royal Geographical Society).", words: [["coastline", "where the land meets the sea"]] },
        { say: "Transportation is the movement of beach material.", svg: tpCards("Transportation", [["Does", "Moves material"], ["Material", "Beach pieces"]], ["#2f5fd0", "#c8761f"]), predict: P("What does transportation do at the coast?", ["Moves beach material", "Builds cliffs from lava"], 0, "Moves material."), fact: "Transportation is the movement of beach material (Royal Geographical Society).", words: [["material", "the stuff something is made of"]] },
        { say: "Deposition is when the sea loses energy and drops the material it has been carrying.", svg: tpCards("Deposition", [["Sea", "Loses energy"], ["Result", "Drops material"]], ["#17856b", "#8a4a9e"]), fact: "Deposition is when the sea loses energy and drops the material it has been carrying (Royal Geographical Society).", words: [["deposition", "dropping material that was carried"]] }
      ], { engine: "explain", cfg: { title: "Three coastal jobs", hint: "Wear, move, drop.", cases: [
        { story: "Coasts: match the job.", slots: [
          SL("Wearing away rock along the coast", "erosion", [["deposition", "word-guess"], ["transportation", "word-guess"]], "Erosion."),
          SL("Moving beach material", "transportation", [["erosion", "word-guess"], ["deposition", "word-guess"]], "Transportation."),
          SL("Dropping material the sea carried", "deposition", [["erosion", "word-guess"], ["weathering", "word-guess"]], "Deposition."),
          SL("Deposition happens when the sea loses...", "energy", [["salt", "word-guess"], ["colour", "word-guess"]], "Energy.")] },
        { story: "Coasts: compare with rivers.", slots: [
          SL("Rivers also do erosion, transportation and...", "deposition", [["weathering", "word-guess"], ["evaporation", "word-guess"]], "Deposition."),
          SL("A river drops its load when it loses...", "energy", [["speed limits", "word-guess"], ["maps", "word-guess"]], "Energy."),
          SL("The sea drops material when it loses...", "energy", [["colour", "word-guess"], ["salt", "word-guess"]], "Energy."),
          SL("These three words work on rivers and...", "coasts", [["clouds", "word-guess"], ["stars", "word-guess"]], "Coasts.")] }
      ] } }, [
        Q("Which word means wearing away rock along the coast?", "Erosion", [["Deposition", "word-guess"], ["Transportation", "word-guess"]], "Erosion.", "RGS-COAST"),
        Q("Which word means the movement of beach material?", "Transportation", [["Erosion", "word-guess"], ["Deposition", "word-guess"]], "Transportation.", "RGS-COAST"),
        Q("When does deposition happen at the coast?", "When the sea loses energy", [["When the sea gains energy", "false-certainty"], ["When the tide is blue", "false-certainty"]], "Loses energy.", "RGS-COAST"),
        Q("How many coastal jobs does the RGS poster name?", "Three", [["Two", "number-swap"], ["Nine", "number-swap"]], "Three.", "RGS-COAST"),
        Q("What does process mean?", "A series of changes that make something happen", [["A kind of rock", "word-guess"], ["A cold wind", "word-guess"]], "Series of changes.", "RGS-COAST"),
        Q("What does material mean?", "The stuff something is made of", [["A wave", "word-guess"], ["A cliff top", "word-guess"]], "The stuff.", "RGS-COAST", true)
      ]),
      lv(7, "calculate", "coast-sums", [
        { say: "Oak's sequence has 5 landforms: headland, cave, arch, stack, stump. How many steps from headland to stump?", svg: tpChain(["5 - 1", "= ?"]), predict: P("What is 5 - 1?", ["4", "6", "5"], 0, "4."), fact: "The sequence from a headland to a stump is headland, cave, arch, stack, stump (Oak National Academy).", words: [["step", "one stage in a series"]] },
        { say: "Oak's Year 7 lesson names 4 types of erosion. The key stage 4 list names 3. What is the difference?", svg: tpChain(["4 - 3", "= ?"]), predict: P("What is 4 - 3?", ["1", "7", "3"], 0, "1."), fact: "Year 7 names four types of erosion; key stage 4 lists hydraulic power, abrasion and attrition (Oak National Academy).", words: [["difference", "what is left after taking away"]] },
        { say: "Practice numbers, not real figures. A cliff loses 2 metres a year. How much after 10 years?", svg: tpChain(["2 x 10", "= ?"]), predict: P("What is 2 x 10?", ["20 m", "12 m", "210 m"], 0, "20 m."), fact: "Coastal communities at risk are deeply affected by erosion, flooding or sea level rise (Oak National Academy).", words: [["retreat", "to move back"]] },
        { say: "The sea has 3 jobs and the coast has 5 landforms in the sequence. How many is that altogether?", svg: tpChain(["3 + 5", "= ?"]), fact: "Three coastal processes and five landforms in Oak's sequence (Royal Geographical Society; Oak National Academy).", words: [["altogether", "all added up"]] }
      ], { engine: "predict", cfg: { title: "Coast sums", beats: [
        { say: "Five landforms in the sequence.", svg: tpChain(["5 - 1", "?"]), reveal: tpChain(["5 - 1", "4 steps"]), predict: P("How many steps?", ["4", "6", "5"], 0, "4.") },
        { say: "Four types of erosion in Year 7, three at key stage 4.", svg: tpChain(["4 - 3", "?"]), reveal: tpChain(["4 - 3", "1 difference"]), predict: P("What is the difference?", ["1", "7", "3"], 0, "1.") },
        { say: "Practice numbers. A cliff loses 2 m a year for 10 years.", svg: tpChain(["2 x 10", "?"]), reveal: tpChain(["2 x 10", "20 m"]), predict: P("How much?", ["20 m", "12 m", "210 m"], 0, "20 m.") }
      ] } }, [
        Q("What is 5 minus 1?", "4", [["6", "calc-slip"], ["5", "calc-slip"]], "4.", "OAK-Y7"),
        Q("What is 4 minus 3?", "1", [["7", "calc-slip"], ["3", "calc-slip"]], "1.", "OAK-WAV"),
        Q("What is 2 times 10?", "20", [["12", "calc-slip"], ["210", "calc-slip"]], "20.", "OAK-CHG"),
        Q("What is 3 plus 5?", "8", [["15", "calc-slip"], ["35", "calc-slip"]], "8.", "RGS-COAST"),
        Q("How many landforms are in Oak's sequence?", "5", [["3", "number-swap"], ["50", "number-swap"]], "Five.", "OAK-Y7"),
        Q("What does retreat mean?", "To move back", [["To move forward", "word-guess"], ["To stay frozen", "word-guess"]], "Move back.", "OAK-CHG", true)
      ]),
      lv(8, "interpret", "read-the-jurassic-coast", [
        { say: "The Jurassic Coast is a World Heritage Site. It is recognised for its rocks, fossils and landforms.", svg: tpCards("Jurassic Coast", [["Status", "World Heritage Site"], ["Famous for", "Rocks, fossils, landforms"]], ["#17856b", "#8a4a9e"]), fact: "The Jurassic Coast is a World Heritage Site recognised for its rocks, fossils and landforms (Royal Geographical Society).", words: [["heritage", "something valued and passed down"]] },
        { say: "Durdle Door is a natural coastal arch. It was carved out of Portland Limestone.", svg: gdCoastSVG("Durdle Door is an arch", 0), predict: P("What landform is Durdle Door?", ["An arch", "A stump"], 0, "An arch."), fact: "Durdle Door is a natural coastal arch carved out of Portland Limestone (Royal Geographical Society).", words: [["limestone", "a sedimentary rock"]] },
        { say: "Old Harry Rocks are chalk. The chalk cliffs have eroded into stacks and pinnacles.", svg: tpCards("Old Harry Rocks", [["Rock", "Chalk"], ["Landforms", "Stacks, pinnacles"]], ["#2f5fd0", "#c8761f"]), fact: "At the eastern end the chalk cliffs have been eroded into stacks and pinnacles called Old Harry Rocks (Royal Geographical Society).", words: [["pinnacle", "a narrow pointed rock"]] },
        { say: "Lulworth Cove is a cove, a small sheltered bay. Oak lists headlands and stacks, arches and coves as erosion landforms here.", svg: gdCoastSVG("Lulworth Cove is a cove", 1), fact: "The Jurassic Coast has headlands and stacks like Old Harry, arches like Durdle Door and coves like Lulworth Cove (Oak National Academy).", words: [["cove", "a small sheltered bay"]] }
      ], { engine: "predict", cfg: { title: "Name the landform", beats: [
        { say: "Durdle Door: a natural opening through a rock headland.", svg: tpChain(["Opening in rock", "Durdle Door"]), reveal: tpChain(["Durdle Door", "Arch"]), predict: P("Which landform?", ["Arch", "Stump", "Cove"], 0, "Arch.") },
        { say: "Old Harry: a chalk column standing in the sea.", svg: tpChain(["Chalk column", "Old Harry"]), reveal: tpChain(["Old Harry", "Stack"]), predict: P("Which landform?", ["Stack", "Arch", "Cove"], 0, "Stack.") },
        { say: "Lulworth Cove: a sheltered inlet of the sea.", svg: tpChain(["Sheltered inlet", "Lulworth Cove"]), reveal: tpChain(["Lulworth Cove", "Cove"]), predict: P("Which landform?", ["Cove", "Stack", "Arch"], 0, "Cove.") }
      ] } }, [
        Q("What is Durdle Door?", "A natural coastal arch", [["A stack", "word-guess"], ["A volcano", "word-guess"]], "An arch.", "RGS-JC"),
        Q("What rock are Old Harry Rocks made of?", "Chalk", [["Basalt", "material-guess"], ["Obsidian", "material-guess"]], "Chalk.", "OS-JC"),
        Q("What are Old Harry Rocks, according to Oak?", "A stack and headland landform", [["A beach", "word-guess"], ["A river mouth", "word-guess"]], "Stack.", "OAK-JC"),
        Q("What is Lulworth Cove?", "A cove", [["An arch", "word-guess"], ["A stump", "word-guess"]], "A cove.", "OAK-JC"),
        Q("What is the Jurassic Coast recognised as?", "A World Heritage Site", [["A desert", "false-certainty"], ["A river", "false-certainty"]], "World Heritage.", "RGS-JC"),
        Q("What does pinnacle mean?", "A narrow pointed rock", [["A flat beach", "word-guess"], ["A wide river", "word-guess"]], "Pointed rock.", "RGS-JC", true)
      ]),
      lv(9, "distinguish", "why-coast-sources-differ", [
        { say: "Oak's Year 7 lesson names four types of coastal erosion: abrasion, hydraulic action, attrition and solution.", svg: tpCards("Year 7 says", [["Types", "Four"], ["Adds", "Solution"]], ["#17856b", "#2f5fd0"]), fact: "There are four types of erosion: abrasion, hydraulic action, attrition and solution (Oak National Academy).", words: [["differ", "to be different"]] },
        { say: "Oak's key stage 4 wave lesson lists three: hydraulic power, abrasion and attrition.", svg: tpCards("Key stage 4 says", [["Types", "Three"], ["Names", "Hydraulic, abrasion, attrition"]], ["#c8761f", "#8a4a9e"]), predict: P("Do these two Oak lessons list the same number?", ["No, four and three", "Yes, both four"], 0, "Four and three."), fact: "The coast is shaped by erosion processes listed as hydraulic power, abrasion and attrition (Oak National Academy).", words: [["list", "a set of things written in order"]] },
        { say: "The sources teach different levels. Younger lessons give the simpler list. Both are accurate for their age.", svg: tpChain(["Younger", "Simpler list", "Older, more detail"]), fact: "Year 7 and key stage 4 lessons describe coastal erosion at different levels (Oak National Academy).", words: [["level", "how advanced something is"]] },
        { say: "Names also differ: hydraulic power and hydraulic action are used for the same idea. When sources differ, say so.", svg: tpChain(["Two names", "Same idea", "Say so"]), fact: "Hydraulic power and hydraulic action both appear in Oak's lessons (Oak National Academy).", words: [["same idea", "two names for one thing"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Coasts: Eli says all Oak lessons list four types of coastal erosion.", "Is Eli right?", "No, Year 7 names four and the key stage 4 wave lesson lists three", [["Yes, all name four", "overclaim"], ["Yes, all name nine", "overclaim"]], "Four and three.", "OAK-WAV"),
        CL("Coasts: Fay says different lists mean one lesson is wrong.", "Is Fay right?", "No, lessons for different ages list different amounts of detail", [["Yes, one must be wrong", "overclaim"], ["Yes, both wrong", "overclaim"]], "Different levels.", "OAK-Y7"),
        CL("Coasts: Gus says hydraulic power and hydraulic action are two separate processes.", "Is Gus right?", "No, Oak uses both names for the same idea", [["Yes, separate", "overclaim"], ["Yes, one is on land", "overclaim"]], "Same idea.", "OAK-HYD")
      ] } }, [
        Q("How many erosion types does the Year 7 lesson name?", "Four", [["Two", "number-swap"], ["Nine", "number-swap"]], "Four.", "OAK-Y7"),
        Q("Which extra type does Year 7 include?", "Solution", [["Deposition", "word-guess"], ["Weathering", "word-guess"]], "Solution.", "OAK-Y7"),
        Q("How many does the key stage 4 wave lesson list?", "Three", [["Four", "number-swap"], ["Seven", "number-swap"]], "Three.", "OAK-WAV"),
        Q("Why might lessons list different numbers?", "They teach different levels of detail", [["Because rocks change names", "false-certainty"], ["Because the sea changes colour", "false-certainty"]], "Different levels.", "OAK-WAV"),
        Q("What does level mean here?", "How advanced something is", [["How wet something is", "word-guess"], ["How old a cliff is", "word-guess"]], "How advanced.", "OAK-Y7"),
        Q("What does differ mean?", "To be different", [["To be the same", "word-guess"], ["To be small", "word-guess"]], "Be different.", "OAK-WAV", true)
      ]),
      lv(10, "imagine", "old-harrys-journey", [
        { say: "Imagine the chalk headland at The Foreland. Waves hit it for thousands of years.", svg: gdCoastSVG("Old Harry's journey", 0), fact: "Old Harry is a chalk stack at the tip of The Foreland and was once part of the headland (Oak National Academy).", words: [["Foreland", "a point of land that sticks out"]] },
        { say: "Waves widen cracks into caves and arches. Parts of the headland fall away.", svg: tpChain(["Cracks", "Cave", "Arch"]), predict: P("What do waves widen cracks into?", ["Caves", "Mountains"], 0, "Caves."), fact: "Waves use hydraulic power and abrasion to erode rock, and over time a crack becomes a hollowed out cave (Oak National Academy).", words: [["hollowed", "made empty inside"]] },
        { say: "An arch collapses. A stack is left standing in the sea. Old Harry was once part of the headland.", svg: tpChain(["Arch collapses", "Stack left", "Old Harry"]), fact: "Old Harry was once part of the headland but is now an isolated stack (Oak National Academy).", words: [["isolated", "standing alone"]] },
        { say: "Later the stack will erode too. New stacks can develop in time. The sea never stops.", svg: tpChain(["Stack erodes", "Stump", "New stacks later"]), fact: "Stacks eventually erode into stumps (Oak National Academy).", words: [["eventually", "after a long time"]] }
      ], { engine: "explain", cfg: { title: "Old Harry's journey", hint: "Headland, cave, arch, stack.", cases: [
        { story: "Coasts: from headland to stack.", slots: [
          SL("Old Harry was once part of a...", "headland", [["beach", "word-guess"], ["river", "word-guess"]], "Headland."),
          SL("Waves widened a crack into a...", "cave", [["lake", "word-guess"], ["road", "word-guess"]], "Cave."),
          SL("The cave broke through to make an...", "arch", [["island", "word-guess"], ["inlet", "word-guess"]], "Arch."),
          SL("When the arch collapsed a... was left", "stack", [["bay", "word-guess"], ["dune", "word-guess"]], "Stack.")] },
        { story: "Coasts: what comes next.", slots: [
          SL("A stack eventually erodes into a...", "stump", [["headland", "word-guess"], ["cave", "word-guess"]], "Stump."),
          SL("The process takes millions of...", "years", [["seconds", "false-certainty"], ["minutes", "false-certainty"]], "Years."),
          SL("Old Harry is made of...", "chalk", [["metal", "material-guess"], ["ice", "material-guess"]], "Chalk."),
          SL("A stack standing alone is...", "isolated", [["crowded", "false-certainty"], ["buried", "false-certainty"]], "Isolated.")] }
      ] } }, [
        Q("What was Old Harry once part of?", "A headland", [["A river", "place-swap"], ["A volcano", "place-swap"]], "Headland.", "OAK-JC"),
        Q("What did the crack in the headland become first?", "A cave", [["A stump", "word-guess"], ["A stack", "word-guess"]], "Cave.", "OAK-HYD"),
        Q("What is Old Harry now?", "A stack", [["An arch", "word-guess"], ["A bay", "word-guess"]], "Stack.", "OAK-JC"),
        Q("What will a stack eventually become?", "A stump", [["A mountain", "false-certainty"], ["A volcano", "false-certainty"]], "Stump.", "OAK-HYD"),
        Q("What does isolated mean?", "Standing alone", [["Very crowded", "word-guess"], ["Very hot", "word-guess"]], "Alone.", "OAK-JC"),
        Q("What does eventually mean?", "After a long time", [["At once", "word-guess"], ["Never", "word-guess"]], "After a long time.", "OAK-HYD", true)
      ]),
      lv(11, "connect", "coasts-joined-up", [
        { say: "Coasts join to the rock cycle. Chalk is a sedimentary rock, and the sea wears it into stacks.", svg: tpCards("Rock cycle", [["Chalk", "Sedimentary"], ["Sea", "Erodes it"]], ["#c8761f", "#2f5fd0"]), fact: "Sedimentary rocks include sandstone, limestone and chalk (Oak National Academy).", words: [["sedimentary", "formed from layers of sediment"]] },
        { say: "Coasts join to weathering. Weathering and erosion shape the coast together.", svg: tpChain(["Weathering", "Erosion", "Coastal landforms"]), predict: P("Do weathering and erosion both shape coasts?", ["Yes, together", "No, neither"], 0, "Together."), fact: "Coastal landforms form over time through erosion and weathering (Oak National Academy).", words: [["together", "with one another"]] },
        { say: "Coasts join to rivers. The same words apply: erosion, transportation and deposition.", svg: tpChain(["Erosion", "Transportation", "Deposition"]), fact: "Coasts are shaped by the processes of erosion, transportation and deposition (Royal Geographical Society).", words: [["apply", "to be true for"]] },
        { say: "Coasts join to people. Coastal communities at risk are deeply affected by erosion, flooding or sea level rise.", svg: tpCards("People", [["Risks", "Erosion, flooding"], ["Also", "Sea level rise"]], ["#c8432f", "#17856b"]), fact: "Coastal communities at risk are deeply affected by changes caused by erosion, flooding or sea level rise (Oak National Academy).", words: [["community", "a group of people living in a place"]] }
      ], { engine: "explain", cfg: { title: "Joining coasts up", hint: "Rocks, weathering, rivers, people.", cases: [
        { story: "Coasts: rocks and weathering.", slots: [
          SL("Chalk is a... rock", "sedimentary", [["igneous", "material-guess"], ["metamorphic", "material-guess"]], "Sedimentary."),
          SL("The sea wears chalk into...", "stacks", [["flags", "word-guess"], ["maps", "word-guess"]], "Stacks."),
          SL("Landforms form through erosion and...", "weathering", [["painting", "word-guess"], ["farming", "word-guess"]], "Weathering."),
          SL("They take millions of...", "years", [["seconds", "false-certainty"], ["minutes", "false-certainty"]], "Years.")] },
        { story: "Coasts: rivers and people.", slots: [
          SL("Rivers and coasts both have erosion, transportation and...", "deposition", [["evaporation", "word-guess"], ["weathering", "word-guess"]], "Deposition."),
          SL("A group of people living in a place is a...", "community", [["comet", "word-guess"], ["canyon", "word-guess"]], "Community."),
          SL("Coastal communities can face erosion and...", "flooding", [["snow only", "false-certainty"], ["silence", "word-guess"]], "Flooding."),
          SL("Another risk is sea level...", "rise", [["flags", "word-guess"], ["songs", "word-guess"]], "Rise.")] }
      ] } }, [
        Q("What type of rock is chalk?", "Sedimentary", [["Igneous", "material-guess"], ["Metamorphic", "material-guess"]], "Sedimentary.", "OAK-Y7"),
        Q("What two things shape coastal landforms over time?", "Erosion and weathering", [["Painting and farming", "false-certainty"], ["Music and maps", "false-certainty"]], "Erosion and weathering.", "OAK-HYD"),
        Q("Which words do rivers and coasts share?", "Erosion, transportation and deposition", [["Magma, lava and ash", "material-guess"], ["Compass, key and grid", "material-guess"]], "Same three words.", "RGS-COAST"),
        Q("What risks do coastal communities face?", "Erosion, flooding and sea level rise", [["Only volcanoes", "false-certainty"], ["Only snowdrifts", "false-certainty"]], "Several risks.", "OAK-CHG"),
        Q("What does community mean?", "A group of people living in a place", [["A kind of rock", "word-guess"], ["A type of wave", "word-guess"]], "People in a place.", "OAK-CHG"),
        Q("What does apply mean here?", "To be true for", [["To throw away", "word-guess"], ["To freeze", "word-guess"]], "True for.", "RGS-COAST", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-varies-coasts", [
        { say: "Some facts are fixed meanings. A headland sticks out into the sea. A bay is an inlet where the land curves inwards.", svg: tpCards("Fixed", [["Headland", "Sticks out"], ["Bay", "Curves inwards"]], ["#17856b", "#2f5fd0"]), fact: "A headland is a cliff that sticks out into the sea; a bay is an inlet where the land curves inwards (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are agreed by several sources. The sequence runs from headland to cave, arch, stack and stump.", svg: tpChain(["Headland", "Cave", "Arch", "Stack", "Stump"]), fact: "Oak describes landforms progressing from caves to arches, stacks and stumps (Oak National Academy).", words: [["agreed", "said the same by many"]] },
        { say: "Some facts vary. How many erosion types a lesson lists depends on its age level, and how fast a cliff erodes depends on its rock.", svg: tpCards("Varies", [["Lists", "Differ by level"], ["Speed", "Depends on rock"]], ["#c8432f", "#8a4a9e"]), fact: "The geology of a coastline will have an impact on the rate of erosion (Oak National Academy).", words: [["varies", "is not always the same"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, agreed or varies?", hint: "Which kind of fact is it?",
        bins: [{ id: "f", label: "Fixed or agreed" }, { id: "v", label: "Varies" }],
        items: [{ id: "a", label: "A bay is an inlet where land curves in", icon: "paper", bin: "f" }, { id: "b", label: "Headland, cave, arch, stack, stump", icon: "paper", bin: "f" }, { id: "c", label: "Waves are movements of energy", icon: "paper", bin: "f" }, { id: "d", label: "How fast a cliff erodes", icon: "ruler", bin: "v" }, { id: "e", label: "How many erosion types a lesson lists", icon: "pen", bin: "v" }, { id: "f", label: "Which rock a coast is made of", icon: "pen", bin: "v" }] }, SORTCFG) }, [
        Q("Which is a fixed meaning?", "A headland sticks out into the sea", [["All cliffs erode at the same speed", "false-certainty"], ["All lessons list four types", "false-certainty"]], "Fixed meaning.", "OAK-CSTUK"),
        Q("Which depends on the rock?", "How fast a coast erodes", [["The meaning of bay", "false-certainty"], ["The order headland to stump", "false-certainty"]], "Depends on rock.", "OAK-Y7"),
        Q("Which sequence do sources agree on?", "Headland, cave, arch, stack, stump", [["Stump, arch, cave, bay", "false-certainty"], ["Stack, bay, headland", "false-certainty"]], "Headland to stump.", "OAK-Y7"),
        Q("Why might two lessons list different numbers of erosion types?", "They teach different levels", [["The sea changed names", "false-certainty"], ["Rocks vanished", "false-certainty"]], "Different levels.", "OAK-WAV"),
        Q("What does varies mean?", "Is not always the same", [["Stays exactly the same", "word-guess"], ["Is very heavy", "word-guess"]], "Not always the same.", "OAK-Y7"),
        Q("What does agreed mean?", "Said the same by many", [["Said by no one", "word-guess"], ["Hidden from view", "word-guess"]], "Same by many.", "OAK-Y7", true)
      ])
    ]
  });
})();
