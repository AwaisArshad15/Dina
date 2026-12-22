// Geography G4: Settlements and land use. 12 levels. Prefix gs.

function gsLadderSVG(cap, n) {
  let s = tpBg(cap, "#e4eef4", "#eef3ec");
  const names = ["Hamlet", "Village", "Town", "City", "Megacity"], cnt = [2, 4, 6, 8, 10], base = 168;
  for (let i = 0; i < 5; i++) {
    if (i > n + 2) break;
    let g = "";
    for (let k = 0; k < cnt[i]; k++) {
      const h = 12 + i * 15 + ((k * 7) % 4) * (3 + i * 2), x = 16 + i * 76 + k * 7;
      g += '<rect x="' + x + '" y="' + (base - h) + '" width="6" height="' + h + '" fill="' + (k % 2 ? "#7b8fa6" : "#5d7490") + '" stroke="' + INK + '" stroke-width="0.8"/>';
    }
    s += '<g data-seq="' + i + "/5" + '" data-rise="6" data-ms="480">' + g + '<text class="svgt" x="' + (16 + i * 76 + 35) + '" y="186" text-anchor="middle" style="font-size:11px">' + names[i] + "</text></g>";
  }
  return s + kCap(cap);
}

function gsLandSVG(cap, n) {
  let s = tpBg(cap, "#e4eef4", "#eef3ec");
  const cell = function (x, y, fill, label, art) {
    return '<rect x="' + x + '" y="' + y + '" width="140" height="66" rx="6" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.6"/>' + art +
      '<text class="svgt" x="' + (x + 70) + '" y="' + (y + 60) + '" text-anchor="middle" style="font-size:12px">' + label + "</text>";
  };
  const fieldArt = '<path d="M72 74H198M72 84H198M72 94H198" stroke="#5d9a3a" stroke-width="3"/>';
  const homeArt = '<path d="M262 96V82L276 70L290 82V96ZM300 96V84L312 74L324 84V96Z" fill="#e8b27a" stroke="' + INK + '" stroke-width="1.2"/>';
  const shopArt = '<rect x="86" y="140" width="110" height="18" fill="#9cc7ec" stroke="' + INK + '" stroke-width="1.2"/><path d="M86 140H196L190 132H92Z" fill="#c8432f" stroke="' + INK + '" stroke-width="1.2"/>';
  const facArt = '<rect x="262" y="138" width="60" height="20" fill="#8a9099" stroke="' + INK + '" stroke-width="1.2"/><rect x="270" y="124" width="8" height="14" fill="#6c727b"/><rect x="290" y="128" width="8" height="10" fill="#6c727b"/>';
  s += '<g data-seq="0/2" data-rise="6" data-ms="560">' + cell(60, 62, "#d6e8c2", "Farms", fieldArt) + cell(210, 62, "#f1dcc3", "Homes", homeArt) + "</g>";
  if (n >= 1) s += '<g data-seq="1/2" data-rise="6" data-ms="560">' + cell(60, 134, "#d7e6f1", "Shops", shopArt) + cell(210, 134, "#dde0e4", "Factories", facArt) + "</g>";
  return s + kCap(cap);
}

function gsSiteSVG(cap, n) {
  let s = tpBg(cap, "#e4eef4", "#eef3ec");
  let g = '<rect x="20" y="108" width="360" height="26" fill="#8bbfe6"/>' +
    '<path d="M60 108V92L74 80L88 92V108ZM96 108V96L108 86L120 96V108ZM250 108V92L264 80L278 92V108ZM290 108V96L302 86L314 96V108Z" fill="#e8b27a" stroke="' + INK + '" stroke-width="1.2"/>';
  s += '<g data-seq="0/3" data-rise="6" data-ms="560">' + g + '<text class="svgt" x="200" y="156" text-anchor="middle" style="font-size:12px">River</text></g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><rect x="176" y="104" width="48" height="34" fill="#b88d5a" stroke="' + INK + '" stroke-width="1.6"/><path d="M176 112H224" stroke="' + INK + '" stroke-width="1.2"/><text class="svgt" x="200" y="72" text-anchor="middle" style="font-size:12px">Bridging point</text><path d="M200 78V102" stroke="' + INK + '" stroke-width="1.4"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><ellipse cx="62" cy="176" rx="40" ry="14" fill="#8bbfe6" stroke="' + INK + '" stroke-width="1.2"/><text class="svgt" x="62" y="180" text-anchor="middle" style="font-size:11px">Lake</text></g>';
  return s + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-SET-FEAT", text: "Oak National Academy, Settlement features (Year 3): settlements are places where people live and work; in order from smallest the settlement types are hamlet, village, town, city and megacity; the settlement with the greatest range of facilities and services is the megacity (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/settlement-features" },
    { id: "OAK-SET-VIDEO", text: "Oak National Academy, Settlement features lesson video transcript: geographers use estimated populations to group settlements into types, but this can vary and is not a strict rule; features like facilities and services also decide a settlement type (checked 22 Dec 2026).", url: "https://thenational.academy/pupils/lessons/settlement-features/video" },
    { id: "OAK-SET-UK", text: "Oak National Academy, Villages, towns and cities in the UK (Year 3): the smallest settlement type is the hamlet and the largest of the four is the city; a megacity has a population in excess of 10,000,000, a large transport network and global importance; any settlement can be located on an OS map and its features investigated using the key (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/villages-towns-and-cities-in-the-uk" },
    { id: "OAK-SET-LOC", text: "Oak National Academy, Location and growth of settlements (Year 3): settlers are people who move with a group of others to live in a new location; a bridging point is a location on a river where it is possible to make a bridge to connect the two sides; human geography can influence why settlements start, grow and change (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/location-and-growth-of-settlements" },
    { id: "OAK-SET-WHAT", text: "Oak National Academy, What is a settlement? (lesson quiz): a city is bigger than a town or a village; the world's population is approximately 8 billion; the number of people living in cities is increasing (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/what-is-a-settlement-74t3ed" },
    { id: "OAK-SET-AFFECT", text: "Oak National Academy, What affects where people live?: Skara Brae had a lake nearby; Antarctica has not been permanently settled by humans; it is false that all places have the same natural resources nearby; big cities very often developed around rivers (lesson video) (checked 22 Dec 2026).", url: "https://thenational.academy/teachers/lessons/what-affects-where-people-live-68vkjt" },
    { id: "OAK-SET-DESIGN", text: "Oak National Academy, Designing a new settlement (Year 3): cities and towns are the settlements likely to have a hospital, not villages or hamlets (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/designing-a-new-settlement" },
    { id: "OAK-SET-CHANGE", text: "Oak National Academy, Measuring settlement change (Year 4 local area unit): in this lesson the settlement types in order of size are hamlet, village, small town, large town, city and megacity, six steps instead of five (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/measuring-settlement-change" },
    { id: "OAK-TOWN", text: "Oak National Academy, Our local town: a port is a coastal place where goods can be imported and exported; trade is buying and selling things (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/our-local-town" },
    { id: "OAK-LAND-LOC", text: "Oak National Academy, Land use in the locality (Year 3): aerial images and maps help us identify different types of land use; maps and keys help us identify industrial areas, fields, woods and built-up areas with lots of roads; residential land use does not include factories; industrial land use includes quarries, mines, power stations and factories; commercial land use includes places where people sell things (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/land-use-in-the-locality" },
    { id: "OAK-LAND-UK", text: "Oak National Academy, Different types of land use in the UK (Year 3): types of land use include residential, agricultural (farming), commercial, woodland and transport; three types of farming are arable, dairy and sheep (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/different-types-of-land-use-in-the-uk" },
    { id: "OAK-LAND-CHANGE", text: "Oak National Academy, Change in a local area: land use types include residential, agricultural and commercial; residential land use is houses or homes; commercial land use is shops; the main type of land use across the UK is agricultural (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks2/units/local-area-what-needs-changing/lessons/change-in-a-local-area" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-settlements", subject: "social", geo: true, year: 4, strand: "Geography: settlements and land use", title: "Settlements and land use", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "what-is-a-settlement", [
        { say: "A settlement is a place where groups of people live and work.", svg: gsLadderSVG("Settlements", 0), fact: "Settlements are places where people live and work (Oak National Academy).", words: [["settlement", "a place where groups of people live and work"]] },
        { say: "Settlements come in sizes. The smallest is a hamlet. Then comes a village, a town, a city and a megacity.", svg: gsLadderSVG("Small to large", 4), predict: P("Which is the smallest settlement type?", ["A hamlet", "A city", "A megacity"], 0, "A hamlet."), fact: "In order from smallest: hamlet, village, town, city and megacity (Oak National Academy).", words: [["hamlet", "the smallest type of settlement"]] },
        { say: "A megacity is huge. It has more than 10 million people, a large transport network and global importance.", svg: gsLadderSVG("A megacity", 4), predict: P("How many people live in a megacity?", ["More than 10 million", "About 500", "About 5,000"], 0, "More than 10 million."), fact: "A megacity has a population in excess of 10,000,000, a large transport network and global importance (Oak National Academy).", words: [["megacity", "a settlement with over 10 million people"]] },
        { say: "Bigger settlements have a greater range of facilities and services. A megacity has the greatest range.", svg: gsLadderSVG("Facilities and services", 4), fact: "The megacity has the greatest range of facilities and services (Oak National Academy).", words: [["facilities", "buildings and services such as hospitals and shops"]] }
      ], { engine: "explain", cfg: { title: "Settlement sizes", hint: "Smallest to largest.", cases: [
        { story: "Settlements: what is a settlement and how are they ordered?", slots: [
          SL("A settlement is a place where people...", "live and work", [["only sleep", "word-guess"], ["only play", "word-guess"]], "Live and work."),
          SL("The smallest type is a...", "hamlet", [["city", "place-swap"], ["megacity", "place-swap"]], "Hamlet."),
          SL("The largest type is a...", "megacity", [["hamlet", "place-swap"], ["village", "place-swap"]], "Megacity."),
          SL("Between a village and a city comes a...", "town", [["hamlet", "place-swap"], ["megacity", "place-swap"]], "Town.")] },
        { story: "Settlements: what makes a megacity?", slots: [
          SL("A megacity has more than...", "10 million people", [["10 thousand people", "number-swap"], ["1 million people", "number-swap"]], "10,000,000."),
          SL("It has a large...", "transport network", [["farm", "word-guess"], ["forest", "word-guess"]], "Transport."),
          SL("It has the greatest range of...", "facilities and services", [["fields", "word-guess"], ["farms", "word-guess"]], "Services."),
          SL("It has...", "global importance", [["no importance", "overclaim"], ["only local importance", "overclaim"]], "Global.")] }
      ] } }, [
        Q("What is a settlement?", "A place where groups of people live and work", [["A kind of river", "word-guess"], ["A type of map", "word-guess"]], "Live and work.", "OAK-SET-FEAT"),
        Q("Which is the smallest type of settlement?", "A hamlet", [["A city", "place-swap"], ["A town", "place-swap"]], "Hamlet.", "OAK-SET-FEAT"),
        Q("Which settlement type has the greatest range of facilities and services?", "A megacity", [["A hamlet", "place-swap"], ["A village", "place-swap"]], "Megacity.", "OAK-SET-FEAT"),
        Q("How many people does a megacity have?", "More than 10,000,000", [["More than 10,000", "number-swap"], ["About 100", "number-swap"]], "10 million.", "OAK-SET-UK"),
        Q("Which is bigger, a town or a city?", "A city", [["A town", "place-swap"], ["A hamlet", "place-swap"]], "City.", "OAK-SET-WHAT"),
        Q("What does facilities mean?", "Buildings and services that people use", [["Rocks near a river", "word-guess"], ["The edge of a map", "word-guess"]], "Services people use.", "OAK-SET-FEAT", true)
      ]),
      lv(2, "observe", "smaller-or-larger", [
        { say: "Bigger settlements have more facilities. A hospital is likely in a town or a city.", svg: gsLadderSVG("Hospitals", 4), fact: "Towns and cities are likely to have a hospital, not villages or hamlets (Oak National Academy).", words: [["hospital", "a place where sick people are cared for"]] },
        { say: "A large tram system is most likely in a city.", svg: gsLadderSVG("Trams", 4), predict: P("Where is a large tram system most likely?", ["In a city", "In a hamlet", "In a village"], 0, "In a city."), fact: "A large tram system is most likely in a city (Oak National Academy).", words: [["tram", "an electric vehicle that runs on rails in a street"]] },
        { say: "Geographers use estimated populations to group settlements. Facilities and services help decide the type too.", svg: tpChain(["Population estimate", "Facilities and services", "Settlement type"]), fact: "Geographers use estimated populations, but facilities and services also decide a settlement type (Oak National Academy).", words: [["estimated", "worked out roughly"]] },
        { say: "Each type has more people and more facilities than the one before it.", svg: gsLadderSVG("More people, more services", 4), fact: "The megacity has the greatest range of facilities and services (Oak National Academy).", words: [["range", "the different kinds of something"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Smaller or larger?", hint: "Which group is it?",
        bins: [{ id: "sm", label: "Hamlet or village" }, { id: "lg", label: "Town or city" }],
        items: [{ id: "a", label: "A hamlet", icon: "home", bin: "sm" }, { id: "b", label: "A village", icon: "home", bin: "sm" }, { id: "c", label: "A town", icon: "block", bin: "lg" }, { id: "d", label: "A city", icon: "block", bin: "lg" }, { id: "e", label: "Likely to have a hospital", icon: "paper", bin: "lg" }, { id: "f", label: "Likely to have a large tram system", icon: "paper", bin: "lg" }] }, SORTCFG) }, [
        Q("Which settlement is most likely to have a large tram system?", "A city", [["A hamlet", "place-swap"], ["A village", "place-swap"]], "City.", "OAK-SET-WHAT"),
        Q("Which settlements are likely to have a hospital?", "Towns and cities", [["Hamlets and villages", "place-swap"], ["Only hamlets", "place-swap"]], "Towns and cities.", "OAK-SET-DESIGN"),
        Q("What else decides a settlement type besides population?", "Facilities and services", [["The colour of the roofs", "false-certainty"], ["The weather", "false-certainty"]], "Facilities and services.", "OAK-SET-VIDEO"),
        Q("Is the population grouping of settlement types a strict rule?", "No, it can vary", [["Yes, always exact", "overclaim"], ["Yes, set by law", "overclaim"]], "Can vary.", "OAK-SET-VIDEO"),
        Q("Which is larger, a hamlet or a village?", "A village", [["A hamlet", "place-swap"], ["They are the same", "false-certainty"]], "Village.", "OAK-SET-FEAT"),
        Q("What does estimated mean?", "Worked out roughly", [["Counted exactly", "false-certainty"], ["Made up", "word-guess"]], "Roughly.", "OAK-SET-VIDEO", true)
      ]),
      lv(3, "infer", "why-settle-here", [
        { say: "Settlers are people who move with a group to live in a new place. They choose where to settle.", svg: gsSiteSVG("Where to settle?", 0), fact: "Settlers are people who move with a group of others to live in a new location (Oak National Academy).", words: [["settlers", "people who move with a group to live in a new place"]] },
        { say: "Big settlements very often grew up around rivers.", svg: gsSiteSVG("A river", 0), predict: P("Where do big settlements often grow?", ["Around rivers", "Only on mountain tops", "Far from all water"], 0, "Around rivers."), fact: "Big settlements very often developed around rivers (Oak National Academy, lesson video).", words: [["develop", "to grow and change over time"]] },
        { say: "Skara Brae had a lake nearby. Natural features can matter when people choose a place.", svg: gsSiteSVG("A lake nearby", 2), predict: P("Did Skara Brae have a lake nearby?", ["Yes", "No"], 0, "Yes."), fact: "Skara Brae had a lake nearby (Oak National Academy).", words: [["natural", "made by nature, not people"]] },
        { say: "Not every place has the same natural resources. Antarctica has not been permanently settled.", svg: tpChain(["Different places", "Different resources", "Different settlements"]), fact: "Not all places have the same natural resources nearby; Antarctica has not been permanently settled (Oak National Academy).", words: [["natural resources", "useful things found in nature"]] }
      ], { engine: "predict", cfg: { title: "Where would people settle?", beats: [
        { say: "A group of settlers looks for a new home.", svg: gsSiteSVG("A new place", 0), reveal: tpChain(["A river nearby", "Settlers stay", "Settlement grows"]), predict: P("What feature often helps a settlement grow?", ["A river", "No water at all", "Being far from everything"], 0, "A river.") },
        { say: "Settlers find a place with a lake.", svg: gsSiteSVG("A lake", 2), reveal: tpChain(["Skara Brae", "A lake nearby", "People settled"]), predict: P("Which ancient village had a lake nearby?", ["Skara Brae", "Antarctica", "A megacity"], 0, "Skara Brae.") },
        { say: "Is every place the same for settling?", svg: tpChain(["Places differ", "Resources differ", "?"]), reveal: tpChain(["Places differ", "Resources differ", "So settlements differ"]), predict: P("Do all places have the same natural resources?", ["No", "Yes", "Only in Europe"], 0, "No.") }
      ] } }, [
        Q("What are settlers?", "People who move with a group to live in a new place", [["People who build roads only", "word-guess"], ["People who visit for a day", "word-guess"]], "Move to a new place.", "OAK-SET-LOC"),
        Q("Where do big settlements very often develop?", "Around rivers", [["On the ice", "place-swap"], ["In deserts only", "place-swap"]], "Around rivers.", "OAK-SET-AFFECT"),
        Q("Did Skara Brae have a lake nearby?", "Yes", [["No", "false-certainty"], ["Only in winter", "false-certainty"]], "Yes.", "OAK-SET-AFFECT"),
        Q("Which place has not been permanently settled by humans?", "Antarctica", [["China", "place-swap"], ["India", "place-swap"]], "Antarctica.", "OAK-SET-AFFECT"),
        Q("Do all places have the same natural resources nearby?", "No", [["Yes", "overclaim"], ["Only in towns", "overclaim"]], "No.", "OAK-SET-AFFECT"),
        Q("What is a natural resource?", "A useful thing found in nature", [["A kind of building", "word-guess"], ["A type of map", "word-guess"]], "Found in nature.", "OAK-SET-AFFECT", true)
      ]),
      lv(4, "evidence", "check-settlement-claims", [
        { say: "Claim one: all places have the same natural resources. Oak says this is false.", svg: tpChain(["Places differ", "Resources differ", "Claim is false"]), fact: "It is false that all places around the world have the same natural resources nearby (Oak National Academy).", words: [["false", "not true"]] },
        { say: "Claim two: people have settled permanently in Antarctica. Oak says Antarctica has not been permanently settled.", svg: gsSiteSVG("Antarctica?", 0), fact: "Antarctica is a place that has not been permanently settled by humans (Oak National Academy).", words: [["permanently", "for a very long time or for ever"]] },
        { say: "Claim three: residential land use includes factories. Oak says it does not.", svg: gsLandSVG("Residential and industrial", 1), fact: "Residential land use does not include factories (Oak National Academy).", words: [["residential", "where people live"]] },
        { say: "Claim four: the main land use in the UK is shops. Oak says it is agricultural.", svg: gsLandSVG("Main UK land use", 1), fact: "The main type of land use across the UK is agricultural (Oak National Academy).", words: [["agricultural", "to do with farming"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Settlements: Gina says every place has the same natural resources nearby.", "Is Gina right?", "No, resources differ from place to place", [["Yes, they are always the same", "overclaim"], ["Yes, in every country", "overclaim"]], "False.", "OAK-SET-AFFECT"),
        CL("Settlements: Hugo says people live permanently in Antarctica.", "Is Hugo right?", "No, Antarctica has not been permanently settled", [["Yes, in a megacity", "overclaim"], ["Yes, in a hamlet", "overclaim"]], "Not permanently settled.", "OAK-SET-AFFECT"),
        CL("Settlements: Isla says factories are residential land use.", "Is Isla right?", "No, factories are industrial", [["Yes, factories are residential", "overclaim"], ["Yes, they are woodland", "overclaim"]], "Industrial.", "OAK-LAND-LOC")
      ] } }, [
        Q("Do all places have the same natural resources nearby?", "No", [["Yes", "overclaim"], ["Only in cities", "overclaim"]], "No.", "OAK-SET-AFFECT"),
        Q("Has Antarctica been permanently settled by humans?", "No", [["Yes", "overclaim"], ["Only in towns", "overclaim"]], "No.", "OAK-SET-AFFECT"),
        Q("Does residential land use include factories?", "No", [["Yes", "overclaim"], ["Only in a megacity", "overclaim"]], "No.", "OAK-LAND-LOC"),
        Q("What is the main land use across the UK?", "Agricultural", [["Commercial", "word-guess"], ["Transport", "word-guess"]], "Agricultural.", "OAK-LAND-CHANGE"),
        Q("Which of these is commercial land use?", "Shops", [["Houses", "word-guess"], ["Farms", "word-guess"]], "Shops.", "OAK-LAND-CHANGE"),
        Q("What does permanently mean?", "For a very long time or for ever", [["For one day", "time-direction"], ["Just in winter", "time-direction"]], "Long time.", "OAK-SET-AFFECT", true)
      ]),
      lv(5, "explain", "site-and-bridges", [
        { say: "Rivers can be crossed at a bridging point. That is a place where a bridge can be built to connect the two sides.", svg: gsSiteSVG("Bridging point", 1), fact: "A bridging point is a location on a river where it is possible to make a bridge to connect the two sides (Oak National Academy).", words: [["bridging point", "a place on a river where a bridge can be built"]] },
        { say: "A port is a coastal place where goods can be imported and exported. Trade is buying and selling things.", svg: tpChain(["Port on the coast", "Goods in and out", "Trade: buying and selling"]), predict: P("What is a port?", ["A coastal place where goods come in and out", "A mountain top", "A field of crops"], 0, "Coastal place for goods."), fact: "A port is a coastal place where goods can be imported and exported; trade is buying and selling things (Oak National Academy).", words: [["port", "a coastal place where goods are imported and exported"], ["trade", "buying and selling things"]] },
        { say: "Human geography can influence why settlements start, grow and change.", svg: tpChain(["Settlement starts", "Settlement grows", "Settlement changes"]), fact: "Human geography can influence why settlements start, grow and change (Oak National Academy).", words: [["influence", "to have an effect on"]] },
        { say: "Any settlement can be found on an Ordnance Survey map, and its features checked using the key.", svg: gsSiteSVG("On the map", 2), fact: "Any settlement can be located on an OS map and its features investigated using the key (Oak National Academy).", words: [["key", "a list that explains the symbols on a map"]] }
      ], { engine: "explain", cfg: { title: "Where settlements grow", hint: "Use the pictures.", cases: [
        { story: "Settlements: what do bridging points and ports do?", slots: [
          SL("A bridging point is where a...", "bridge can be built across a river", [["tunnel can be built under a hill", "word-guess"], ["fence can be built", "word-guess"]], "Bridge across a river."),
          SL("A port is a...", "coastal place where goods can be imported and exported", [["place in the mountains", "place-swap"], ["farm field", "place-swap"]], "Coastal."),
          SL("Trade is...", "buying and selling things", [["only travelling", "word-guess"], ["only farming", "word-guess"]], "Buying and selling."),
          SL("Human geography can influence why settlements...", "start, grow and change", [["never change", "overclaim"], ["only disappear", "overclaim"]], "Start, grow, change.")] },
        { story: "Settlements: how can you study a settlement on a map?", slots: [
          SL("You can find a settlement on an...", "OS map", [["empty page", "word-guess"], ["clock", "word-guess"]], "OS map."),
          SL("You can check its features using the...", "key", [["scale only", "word-guess"], ["compass only", "word-guess"]], "Key."),
          SL("Settlers are people who...", "move to live in a new place", [["stay home", "time-direction"], ["visit for a day", "time-direction"]], "Move."),
          SL("A bridge connects the...", "two sides of a river", [["two ends of a field", "word-guess"], ["two mountains", "word-guess"]], "Both sides.")] }
      ] } }, [
        Q("What is a bridging point?", "A place on a river where a bridge can be built", [["The start of a river", "word-guess"], ["A kind of port", "word-guess"]], "Bridge across.", "OAK-SET-LOC"),
        Q("What is a port?", "A coastal place where goods can be imported and exported", [["A mountain village", "place-swap"], ["A field", "place-swap"]], "Coastal.", "OAK-TOWN"),
        Q("What is trade?", "Buying and selling things", [["Only growing food", "word-guess"], ["Walking to school", "word-guess"]], "Buying and selling.", "OAK-TOWN"),
        Q("What can influence why settlements start, grow and change?", "Human geography", [["Only the Moon", "false-certainty"], ["Nothing", "false-certainty"]], "Human geography.", "OAK-SET-LOC"),
        Q("How can you check a settlement's features on an OS map?", "Use the key", [["Ignore the symbols", "false-certainty"], ["Use only the title", "false-certainty"]], "The key.", "OAK-SET-UK"),
        Q("What does influence mean?", "To have an effect on", [["To stop completely", "word-guess"], ["To count", "word-guess"]], "Effect.", "OAK-SET-LOC", true)
      ]),
      lv(6, "compare", "people-numbers", [
        { say: "The world has approximately 8 billion people. That is 8,000 million.", svg: tpBars("World people (millions)", [["World", 8000, "#2f5fd0"], ["Megacity", 10, "#c8432f"]], 8500, " m"), fact: "The world's population is approximately 8 billion (Oak National Academy).", words: [["billion", "a thousand million"]] },
        { say: "A megacity has more than 10 million people. That is tiny next to 8,000 million.", svg: tpBars("People (millions)", [["World", 8000, "#2f5fd0"], ["Megacity", 10, "#c8432f"]], 8500, " m"), fact: "A megacity has a population in excess of 10,000,000 (Oak National Academy).", words: [["million", "a thousand thousand"]] },
        { say: "The number of people living in cities keeps increasing.", svg: tpChain(["Fewer in cities long ago", "More in cities now", "Still increasing"]), fact: "The number of people living in cities is increasing (Oak National Academy).", words: [["increase", "to get bigger"]] },
        { say: "Each settlement type is larger than the one before it.", svg: gsLadderSVG("Bigger each step", 4), fact: "In order from smallest: hamlet, village, town, city and megacity (Oak National Academy).", words: [["compare", "to look at how things are alike or different"]] }
      ], { engine: "explain", cfg: { title: "Compare people numbers", hint: "Use the bars.", cases: [
        { story: "Settlements: how big are the numbers?", slots: [
          SL("The world has about...", "8 billion people", [["8 million people", "number-swap"], ["8 thousand people", "number-swap"]], "8 billion."),
          SL("A megacity has more than...", "10 million people", [["10 thousand people", "number-swap"], ["100 people", "number-swap"]], "10 million."),
          SL("8 billion is the same as...", "8,000 million", [["80 million", "number-swap"], ["800 million", "number-swap"]], "8,000 million."),
          SL("A megacity is...", "a small share of the world", [["most of the world", "overclaim"], ["the whole world", "overclaim"]], "Small share.")] },
        { story: "Settlements: which is bigger?", slots: [
          SL("A city is bigger than a...", "town", [["megacity", "place-swap"], ["city", "place-swap"]], "Town."),
          SL("A village is bigger than a...", "hamlet", [["town", "place-swap"], ["city", "place-swap"]], "Hamlet."),
          SL("The number of people in cities is...", "increasing", [["falling", "time-direction"], ["staying exactly the same", "time-direction"]], "Increasing."),
          SL("A megacity has more people than a...", "town", [["bigger megacity", "place-swap"], ["whole world", "place-swap"]], "Town.")] }
      ] } }, [
        Q("About how many people live in the world?", "8 billion", [["8 million", "number-swap"], ["8 thousand", "number-swap"]], "8 billion.", "OAK-SET-WHAT"),
        Q("How many people does a megacity have at least?", "More than 10,000,000", [["More than 1,000", "number-swap"], ["More than 100", "number-swap"]], "10 million.", "OAK-SET-UK"),
        Q("How many millions is 8 billion?", "8,000 million", [["800 million", "number-swap"], ["80 million", "number-swap"]], "8,000.", "OAK-SET-WHAT"),
        Q("Is the number of people living in cities increasing or falling?", "Increasing", [["Falling", "time-direction"], ["Exactly the same", "time-direction"]], "Increasing.", "OAK-SET-WHAT"),
        Q("Which is bigger, a village or a hamlet?", "A village", [["A hamlet", "place-swap"], ["They are equal", "false-certainty"]], "Village.", "OAK-SET-FEAT"),
        Q("What does billion mean?", "A thousand million", [["A hundred thousand", "number-swap"], ["A thousand", "number-swap"]], "A thousand million.", "OAK-SET-WHAT", true)
      ]),
      lv(7, "calculate", "megacity-sums", [
        { say: "How many megacities would hold 8 billion people if each had 10 million? Divide 8,000 million by 10 million.", svg: tpChain(["8,000 million", "divide by 10 million", "?"]), predict: P("What is 8,000 divided by 10?", ["800", "80", "8,000"], 0, "800."), fact: "The world has approximately 8 billion people (Oak National Academy); a megacity has more than 10,000,000.", words: [["divide", "to share into equal groups"]] },
        { say: "So 800 megacities of exactly 10 million people would hold everyone. The sum shows how big 8 billion is.", svg: tpChain(["800 groups of 10 million", "Make 8,000 million", "That is 8 billion"]), fact: "A megacity has a population in excess of 10,000,000 (Oak National Academy).", words: [["exactly", "not a little more or less"]] },
        { say: "Two settlements of 10 million together hold 20 million. Three hold 30 million.", svg: tpChain(["10 + 10 = 20", "10 + 10 + 10 = 30", "Millions"]), predict: P("What is 10 + 10 + 10?", ["30", "20", "100"], 0, "30."), fact: "A megacity has a population in excess of 10,000,000 (Oak National Academy).", words: [["total", "all the numbers added up"]] },
        { say: "Half of 10 million is 5 million. That is too small to be a megacity.", svg: tpChain(["10 million / 2", "5 million", "Not a megacity"]), predict: P("Is 5 million a megacity?", ["No, it is under 10 million", "Yes", "Only in winter"], 0, "No."), fact: "A megacity has a population in excess of 10,000,000 (Oak National Academy).", words: [["half", "one of two equal parts"]] }
      ], { engine: "predict", cfg: { title: "Megacity sums", beats: [
        { say: "How many 10 million groups make 8,000 million?", svg: tpChain(["8,000 / 10", "?"]), reveal: tpChain(["8,000 / 10", "800"]), predict: P("What is 8,000 divided by 10?", ["800", "80", "8,000"], 0, "800.") },
        { say: "What do three megacities of 10 million make?", svg: tpChain(["10 + 10 + 10", "?"]), reveal: tpChain(["10 + 10 + 10", "30 million"]), predict: P("How many million?", ["30", "20", "100"], 0, "30.") },
        { say: "What is half of 10 million?", svg: tpChain(["10 million / 2", "?"]), reveal: tpChain(["10 million / 2", "5 million"]), predict: P("What is half?", ["5 million", "20 million", "1 million"], 0, "5 million.") }
      ] } }, [
        Q("What is 8,000 divided by 10?", "800", [["80", "calc-slip"], ["8,000", "calc-slip"]], "800.", "OAK-SET-WHAT"),
        Q("What is 10 plus 10 plus 10?", "30", [["20", "calc-slip"], ["100", "calc-slip"]], "30.", "OAK-SET-UK"),
        Q("What is half of 10 million?", "5 million", [["20 million", "calc-slip"], ["1 million", "calc-slip"]], "5 million.", "OAK-SET-UK"),
        Q("Is a settlement of 5 million a megacity?", "No, it is under 10 million", [["Yes", "overclaim"], ["Only in Asia", "overclaim"]], "No.", "OAK-SET-UK"),
        Q("What is 4 times 10 million?", "40 million", [["14 million", "calc-slip"], ["4 million", "calc-slip"]], "40 million.", "OAK-SET-UK"),
        Q("What does total mean?", "All the numbers added up", [["The difference between numbers", "word-guess"], ["Half of a number", "word-guess"]], "Added up.", "OAK-SET-WHAT", true)
      ]),
      lv(8, "interpret", "land-use-types", [
        { say: "Land use means how land is used. Farms, homes, shops and factories are different land uses.", svg: gsLandSVG("Land use", 1), fact: "Land use types include residential, agricultural, commercial, woodland and transport (Oak National Academy).", words: [["land use", "how land is used"]] },
        { say: "Residential land use is houses or homes. Commercial land use is shops, places where people sell things.", svg: gsLandSVG("Homes and shops", 1), predict: P("Which land use is shops?", ["Commercial", "Residential", "Agricultural"], 0, "Commercial."), fact: "Residential land use is houses or homes; commercial land use includes shops (Oak National Academy).", words: [["commercial", "to do with selling things"]] },
        { say: "Industrial land use includes factories, quarries, mines and power stations.", svg: gsLandSVG("Industrial", 1), fact: "Industrial land use includes quarries, mines, power stations and factories (Oak National Academy).", words: [["industrial", "to do with factories and heavy work"]] },
        { say: "Agricultural land use is farming. Three types are arable, dairy and sheep.", svg: gsLandSVG("Farming", 1), fact: "Agricultural land use is farming; three types of farming are arable, dairy and sheep (Oak National Academy).", words: [["arable", "farming that grows crops"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Homes or industry?", hint: "Which land use?",
        bins: [{ id: "res", label: "Residential" }, { id: "ind", label: "Industrial" }],
        items: [{ id: "a", label: "Houses", icon: "home", bin: "res" }, { id: "b", label: "Homes", icon: "home", bin: "res" }, { id: "c", label: "Factories", icon: "block", bin: "ind" }, { id: "d", label: "Quarries", icon: "block", bin: "ind" }, { id: "e", label: "Mines", icon: "block", bin: "ind" }, { id: "f", label: "Power stations", icon: "block", bin: "ind" }] }, SORTCFG) }, [
        Q("What does land use mean?", "How land is used", [["How tall land is", "word-guess"], ["Where rivers start", "word-guess"]], "How land is used.", "OAK-LAND-LOC"),
        Q("Which land use includes houses and homes?", "Residential", [["Industrial", "word-guess"], ["Agricultural", "word-guess"]], "Residential.", "OAK-LAND-CHANGE"),
        Q("Which land use includes shops?", "Commercial", [["Agricultural", "word-guess"], ["Residential", "word-guess"]], "Commercial.", "OAK-LAND-CHANGE"),
        Q("Which of these is industrial land use?", "A quarry", [["A house", "word-guess"], ["A shop", "word-guess"]], "Quarry.", "OAK-LAND-LOC"),
        Q("Which three types of farming does Oak name?", "Arable, dairy and sheep", [["Glass, brick and steel", "material-guess"], ["Rivers, lakes and seas", "material-guess"]], "Arable, dairy, sheep.", "OAK-LAND-UK"),
        Q("What does agricultural mean?", "To do with farming", [["To do with shops", "word-guess"], ["To do with mining", "word-guess"]], "Farming.", "OAK-LAND-UK", true)
      ]),
      lv(9, "distinguish", "when-sources-differ", [
        { say: "Two Oak lessons list settlement types differently. One has five types: hamlet, village, town, city, megacity.", svg: gsLadderSVG("Five types", 4), fact: "Oak's Settlement features lesson orders hamlet, village, town, city and megacity (Oak National Academy).", words: [["order", "the way things are arranged from first to last"]] },
        { say: "Another Oak lesson has six: hamlet, village, small town, large town, city, megacity.", svg: tpChain(["Hamlet, village", "Small town, large town", "City, megacity"]), predict: P("Which list splits towns into small and large?", ["The six-step list", "The five-step list"], 0, "The six-step list."), fact: "Oak's Measuring settlement change lesson orders hamlet, village, small town, large town, city and megacity.", words: [["split", "to divide into parts"]] },
        { say: "Both are fine. Geographers group settlements by estimated population, and it is not a strict rule.", svg: tpChain(["Estimated populations", "Not a strict rule", "Lists can differ"]), fact: "Grouping by population can vary and is not a strict rule (Oak National Academy).", words: [["strict", "that must always be followed exactly"]] },
        { say: "So when two sources give different lists, check how each is built before calling one wrong.", svg: tpChain(["Two lists", "Five steps and six steps", "Same idea"]), fact: "Oak's two lessons give five steps and six steps for settlement types.", words: [["built", "put together"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Settlements: Jack says a list with six settlement types contradicts a list with five.", "Is Jack right?", "No, the six-step list splits towns into small and large", [["Yes, one is wrong", "overclaim"], ["Yes, villages are missing", "overclaim"]], "Splits towns.", "OAK-SET-CHANGE"),
        CL("Settlements: Kira says population groupings for settlements are strict rules.", "Is Kira right?", "No, they can vary", [["Yes, always exact", "overclaim"], ["Yes, written in law", "overclaim"]], "Can vary.", "OAK-SET-VIDEO"),
        CL("Settlements: Leo says a megacity is a settlement with over 10 million people.", "Is Leo right?", "Yes, according to Oak", [["No, over 10 thousand", "number-swap"], ["No, over 100", "number-swap"]], "Over 10 million.", "OAK-SET-UK")
      ] } }, [
        Q("How many settlement types are in Oak's Settlement features order?", "Five", [["Three", "number-swap"], ["Nine", "number-swap"]], "Five.", "OAK-SET-FEAT"),
        Q("How many types are in Oak's Measuring settlement change order?", "Six", [["Two", "number-swap"], ["Ten", "number-swap"]], "Six.", "OAK-SET-CHANGE"),
        Q("What does the six-step list add?", "Small town and large town", [["Hamlet and farm", "word-guess"], ["Village and port", "word-guess"]], "Small and large town.", "OAK-SET-CHANGE"),
        Q("Is grouping settlements by population a strict rule?", "No, it can vary", [["Yes, always", "overclaim"], ["Yes, for hamlets only", "overclaim"]], "Can vary.", "OAK-SET-VIDEO"),
        Q("Which type is at the top of both lists?", "Megacity", [["Hamlet", "place-swap"], ["Village", "place-swap"]], "Megacity.", "OAK-SET-CHANGE"),
        Q("What does strict mean?", "That must always be followed exactly", [["That can be ignored", "word-guess"], ["That is very large", "word-guess"]], "Exactly.", "OAK-SET-VIDEO", true)
      ]),
      lv(10, "imagine", "design-a-settlement", [
        { say: "Imagine you lead a group of settlers. You must pick a site for a new settlement.", svg: gsSiteSVG("Pick a site", 0), fact: "Settlers are people who move with a group of others to live in a new location (Oak National Academy).", words: [["site", "the exact location of a place"]] },
        { say: "A river with a bridging point lets people cross. Many big settlements developed around rivers.", svg: gsSiteSVG("River and bridge", 1), predict: P("What does a bridging point let people do?", ["Cross the river", "Stop the river", "Live under water"], 0, "Cross the river."), fact: "A bridging point is where a bridge can connect two sides of a river (Oak National Academy).", words: [["cross", "to go from one side to the other"]] },
        { say: "A lake nearby is another useful feature, like at Skara Brae.", svg: gsSiteSVG("River, bridge and lake", 2), fact: "Skara Brae had a lake nearby (Oak National Academy).", words: [["feature", "a part of the landscape"]] },
        { say: "Later, shops, homes and factories each get their own area. Land use grows with the settlement.", svg: gsLandSVG("Land use grows", 1), fact: "Land use types include residential, commercial and industrial (Oak National Academy).", words: [["grow", "to get bigger"]] }
      ], { engine: "explain", cfg: { title: "Design a settlement", hint: "Choose well.", cases: [
        { story: "Settlements: which site would you choose?", slots: [
          SL("A good feature to have nearby is a...", "river", [["desert only", "place-swap"], ["frozen ice cap", "place-swap"]], "River."),
          SL("A bridge lets people...", "cross the river", [["stop the river", "word-guess"], ["swim in it", "word-guess"]], "Cross."),
          SL("Skara Brae also had a...", "lake nearby", [["volcano nearby", "place-swap"], ["megacity nearby", "place-swap"]], "Lake."),
          SL("People who move to the site are...", "settlers", [["tourists", "word-guess"], ["traders only", "word-guess"]], "Settlers.")] },
        { story: "Settlements: what grows in a new settlement?", slots: [
          SL("People need places to live, which is...", "residential land use", [["industrial land use", "word-guess"], ["woodland only", "word-guess"]], "Residential."),
          SL("Places to buy things are...", "commercial", [["residential", "word-guess"], ["agricultural", "word-guess"]], "Commercial."),
          SL("Factories are...", "industrial", [["residential", "word-guess"], ["commercial", "word-guess"]], "Industrial."),
          SL("Fields for crops are...", "agricultural", [["industrial", "word-guess"], ["commercial", "word-guess"]], "Agricultural.")] }
      ] } }, [
        Q("What are the people who move to a new place together called?", "Settlers", [["Tourists", "word-guess"], ["Explorers only", "word-guess"]], "Settlers.", "OAK-SET-LOC"),
        Q("What does a bridging point let people do?", "Cross a river", [["Cross a mountain", "place-swap"], ["Cross the sea", "place-swap"]], "Cross a river.", "OAK-SET-LOC"),
        Q("Which nearby feature did Skara Brae have?", "A lake", [["A volcano", "place-swap"], ["A megacity", "place-swap"]], "A lake.", "OAK-SET-AFFECT"),
        Q("Which land use is for homes?", "Residential", [["Industrial", "word-guess"], ["Commercial", "word-guess"]], "Residential.", "OAK-LAND-CHANGE"),
        Q("Which land use is for factories?", "Industrial", [["Residential", "word-guess"], ["Agricultural", "word-guess"]], "Industrial.", "OAK-LAND-LOC"),
        Q("What does grow mean?", "To get bigger", [["To get smaller", "time-direction"], ["To stay still", "time-direction"]], "Bigger.", "OAK-SET-LOC", true)
      ]),
      lv(11, "connect", "maps-rivers-and-land", [
        { say: "Link the last stops. Settlements often grow beside rivers, and rivers start in the hills or mountains.", svg: gsSiteSVG("Rivers and settlements", 1), fact: "Big settlements very often developed around rivers (Oak National Academy).", words: [["connect", "to join together"]] },
        { say: "Maps and aerial images help us identify land use.", svg: gsLandSVG("Land use on a map", 1), predict: P("What helps identify land use?", ["Maps and aerial images", "Guessing only", "Nothing"], 0, "Maps and aerial images."), fact: "Aerial images and maps help us identify different types of land use (Oak National Academy).", words: [["aerial", "seen from above"]] },
        { say: "A key helps you read an OS map. It shows industrial areas, fields, woods and built-up areas.", svg: tpChain(["OS map", "Use the key", "Find land use"]), fact: "Maps and keys help us identify industrial areas, fields, woods and built-up areas with lots of roads (Oak National Academy).", words: [["built-up", "covered with buildings and roads"]] },
        { say: "Grid references from the map skills stop name the exact square of a settlement.", svg: tpChain(["Grid reference", "Exact square", "Find the settlement"]), fact: "Any settlement can be located on an OS map (Oak National Academy).", words: [["locate", "to find where something is"]] }
      ], { engine: "predict", cfg: { title: "Joining the ideas", beats: [
        { say: "A big settlement stands beside a river.", svg: gsSiteSVG("A settlement by a river", 1), reveal: tpChain(["Rivers", "Bridging point", "Settlement grows"]), predict: P("What feature often helps settlements grow?", ["A river", "A desert", "An ice cap"], 0, "A river.") },
        { say: "You look at an aerial photo of a UK area.", svg: gsLandSVG("From above", 1), reveal: tpChain(["Aerial photo", "Fields and homes", "Land use"]), predict: P("What can you identify from it?", ["Land use", "Only the weather", "Nothing"], 0, "Land use.") },
        { say: "You need to find a settlement on an OS map.", svg: tpChain(["OS map", "Use the key", "?"]), reveal: tpChain(["OS map", "Use the key", "Settlement found"]), predict: P("What do you use to read the symbols?", ["The key", "The weather", "The title only"], 0, "The key.") }
      ] } }, [
        Q("Where do big settlements very often develop?", "Around rivers", [["On ice caps", "place-swap"], ["In deserts only", "place-swap"]], "Rivers.", "OAK-SET-AFFECT"),
        Q("What helps us identify land use?", "Maps and aerial images", [["Only rumours", "false-certainty"], ["Only the weather", "false-certainty"]], "Maps and images.", "OAK-LAND-LOC"),
        Q("What does a key show on an OS map?", "What the symbols mean", [["How old the map is", "word-guess"], ["Who walked there", "word-guess"]], "Symbols.", "OAK-SET-UK"),
        Q("What do maps and keys help identify?", "Industrial areas, fields, woods and built-up areas", [["Only mountains", "overclaim"], ["Only rivers", "overclaim"]], "Land use.", "OAK-LAND-LOC"),
        Q("What does aerial mean?", "Seen from above", [["Seen underground", "place-swap"], ["Seen at night only", "place-swap"]], "From above.", "OAK-LAND-LOC"),
        Q("What does built-up mean?", "Covered with buildings and roads", [["Full of trees", "word-guess"], ["Empty fields", "word-guess"]], "Buildings and roads.", "OAK-LAND-LOC", true)
      ]),
      lv(12, "synthesise", "fixed-or-flexible", [
        { say: "Some facts are definitions. A settlement is a place where people live and work. A bridging point is where a bridge can connect two sides of a river.", svg: tpChain(["Settlement: live and work", "Bridging point: a bridge fits", "Fixed meanings"]), fact: "Settlements are places where people live and work (Oak National Academy).", words: [["definition", "the exact meaning of a word"]] },
        { say: "Some facts are thresholds or estimates. A megacity is over 10 million. The world has approximately 8 billion people.", svg: tpCards("Estimates", [["Megacity", "10 million +"], ["World", "About 8 billion"]], ["#c8432f", "#2f5fd0"]), fact: "A megacity has a population in excess of 10,000,000; the world has approximately 8 billion people (Oak National Academy).", words: [["approximately", "close to but not exactly"]] },
        { say: "Some facts are patterns. Big settlements very often developed around rivers. Very often means not always.", svg: tpChain(["Rivers help", "Very often", "Not always"]), fact: "Big settlements very often developed around rivers (Oak National Academy).", words: [["pattern", "something that happens again and again"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed or flexible?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "flx", label: "Estimate or pattern" }],
        items: [{ id: "a", label: "A settlement is where people live and work", icon: "paper", bin: "fix" }, { id: "b", label: "A bridging point lets a bridge connect two sides", icon: "paper", bin: "fix" }, { id: "c", label: "Industrial land use includes factories", icon: "paper", bin: "fix" }, { id: "d", label: "The world has about 8 billion people", icon: "ruler", bin: "flx" }, { id: "e", label: "Big settlements very often grow by rivers", icon: "beads", bin: "flx" }, { id: "f", label: "Settlement type groupings can vary", icon: "beads", bin: "flx" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "A settlement is where people live and work", [["The world has exactly 8 billion people", "false-certainty"], ["Every big city is beside a river", "false-certainty"]], "Definition.", "OAK-SET-FEAT"),
        Q("Which of these is an estimate?", "The world has approximately 8 billion people", [["A hamlet is smaller than a city", "false-certainty"], ["A port is a coastal place", "false-certainty"]], "Estimate.", "OAK-SET-WHAT"),
        Q("What does very often tell you about big settlements and rivers?", "It is a pattern with exceptions", [["It is always true", "overclaim"], ["It is never true", "overclaim"]], "Pattern.", "OAK-SET-AFFECT"),
        Q("Can settlement type groupings vary?", "Yes, they can vary", [["No, never", "overclaim"], ["Only on Tuesdays", "overclaim"]], "They can vary.", "OAK-SET-VIDEO"),
        Q("Which land use includes factories?", "Industrial", [["Residential", "word-guess"], ["Agricultural", "word-guess"]], "Industrial.", "OAK-LAND-LOC"),
        Q("What is a pattern?", "Something that happens again and again", [["Something that never happens", "word-guess"], ["A kind of map", "word-guess"]], "Repeats.", "OAK-SET-AFFECT", true)
      ])
    ]
  });
})();
