// Skara Brae, Orkney: the Neolithic village. Social studies, early Britain. 12 levels. Prefix sk.

function skHouseSVG(cap, n) {
  let s = tpBg(cap, "#e9e2cf", "#f3ecd8") + '<rect x="90" y="46" width="220" height="142" rx="10" fill="#d9ccae" stroke="' + INK + '" stroke-width="3"/><rect x="186" y="184" width="28" height="8" fill="#f3ecd8"/><text class="svgt" x="200" y="205" text-anchor="middle" style="font-size:10px">Door</text>';
  if (n >= 1) s += '<g data-seq="0/4" data-rise="6" data-ms="520"><circle cx="200" cy="118" r="17" fill="#f08a3c" stroke="' + INK + '" stroke-width="2.4"/><circle cx="200" cy="118" r="8" fill="#f5c542"/><text class="svgt" x="200" y="150" text-anchor="middle" style="font-size:11px">Hearth</text></g>';
  if (n >= 2) s += '<g data-seq="1/4" data-rise="6" data-ms="520"><rect x="98" y="82" width="42" height="74" rx="6" fill="#b8a888" stroke="' + INK + '" stroke-width="2.2"/><rect x="260" y="82" width="42" height="74" rx="6" fill="#b8a888" stroke="' + INK + '" stroke-width="2.2"/><text class="svgt" x="119" y="124" text-anchor="middle" style="font-size:10px">Bed</text><text class="svgt" x="281" y="124" text-anchor="middle" style="font-size:10px">Bed</text></g>';
  if (n >= 3) s += '<g data-seq="2/4" data-rise="6" data-ms="520"><rect x="160" y="52" width="80" height="18" rx="4" fill="#9c8f74" stroke="' + INK + '" stroke-width="2.2"/><text class="svgt" x="200" y="84" text-anchor="middle" style="font-size:11px">Dresser</text></g>';
  if (n >= 4) s += '<g data-seq="3/4" data-rise="6" data-ms="520"><rect x="150" y="156" width="20" height="16" fill="#6bbbea" stroke="' + INK + '" stroke-width="2"/><rect x="230" y="156" width="20" height="16" fill="#6bbbea" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="200" y="172" text-anchor="middle" style="font-size:10px">Tanks</text></g>';
  return s + kCap(cap);
}

function skLandSVG(cap, sea) {
  let s = tpBg(cap, "#cfe3ee", "#b9cf8f") + '<ellipse cx="130" cy="150" rx="86" ry="22" fill="#6bbbea" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="130" y="154" text-anchor="middle" style="font-size:11px">Loch</text>';
  s += '<g data-seq="0/2" data-rise="6" data-ms="560"><path d="M230 160Q270 100 330 128Q360 142 372 160Z" fill="#a89968" stroke="' + INK + '" stroke-width="2.4"/><rect x="262" y="122" width="22" height="18" fill="#c9bc98" stroke="' + INK + '" stroke-width="2"/><rect x="298" y="128" width="22" height="16" fill="#c9bc98" stroke="' + INK + '" stroke-width="2"/></g>';
  if (sea) s += '<g data-seq="1/2" data-rise="6" data-ms="560"><path d="M0 188Q60 176 120 186T240 188T400 184V210H0Z" fill="#4f9fd8" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="320" y="202" text-anchor="middle" style="font-size:11px">The sea is closer today</text></g>';
  return s + kCap(cap);
}

function skWallSVG(cap) {
  let s = tpBg(cap, "#eee6d2", "#f6efdc");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><rect x="128" y="70" width="42" height="110" fill="#a9a08a" stroke="' + INK + '" stroke-width="2.4"/><rect x="230" y="70" width="42" height="110" fill="#a9a08a" stroke="' + INK + '" stroke-width="2.4"/></g>';
  s += '<g data-seq="1/3" data-rise="8" data-ms="560"><rect x="170" y="70" width="60" height="110" fill="#d8b87a" stroke="' + INK + '" stroke-width="2.4"/></g>';
  s += '<g data-seq="2/3" data-rise="6" data-ms="560"><text class="svgt" x="200" y="62" text-anchor="middle" style="font-size:12px">Clay, sand, ash, rubbish</text><text class="svgt" x="149" y="196" text-anchor="middle" style="font-size:11px">Stone skin</text><text class="svgt" x="251" y="196" text-anchor="middle" style="font-size:11px">Stone skin</text></g>';
  return s + kCap(cap);
}

(function () {
  const skMapPts = [["Orkney", 220, 70, "r", "#c9a06a"], ["Skara Brae", 120, 100, "l", "#c8432f"], ["Mainland Scotland", 220, 190, "r", "#c9a06a"]];
  const skMapOpts = { sky: "#e4eef4", land: "#a9cf86", sea: "M0 132Q120 122 220 134T400 130V164Q300 174 200 162T0 166Z" };
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: changes in Britain from the Stone Age to the Iron Age is a statutory unit, including Skara Brae as a named example of Neolithic settlement (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "HES-HIST", text: "Historic Environment Scotland, Skara Brae history: built about 5,000 years ago; village life seems to have ended around 2500 BC; an inland village beside a freshwater loch; houses of flat stone slabs set into mounds of midden and linked by covered passageways; each house one room of roughly 40 sq m; fitted stone furniture of a dresser, two box-beds and a central hearth, with small tanks in the floor possibly for fish bait; a larger building at one end with a special hearth and no box-beds may have been a workshop; finds include gaming dice, tools, pottery and jewellery; the villagers were farmers, hunters and fishermen; no weapons have been found; the reason for abandonment is unknown; part of the World Heritage Site Heart of Neolithic Orkney from 1999; Maeshowe, the Ring of Brodgar and the Stones of Stenness appeared as village life ended (checked 22 Dec 2026).", url: "https://www.historicenvironment.scot/visit-a-place/places/skara-brae/history/" },
    { id: "HES-BLOG", text: "Historic Environment Scotland blog, The story of Skara Brae: a storm in 1850 exposed the site and William Watt led early exploration; it went into state care in 1924; Gordon Childe began excavating in 1928; it was thought Pictish in 1931, recognised as older in 1936 and confirmed Neolithic by radiocarbon dates in the 1970s; villagers ate meat, berries and grains; bones suggest cattle, pigs and sheep, with hunting and fishing too; crab apples, barley and hazelnuts were found; houses had double-skinned drystone walls packed with clay, sand, ash and domestic refuse for insulation; roof materials are unknown, with eel-grass thatch, stone or whalebone rafters suggested; remains of 28 structures have been found, 10 visible today; recent research suggests a gradual abandonment over 20 to 30 years, with colder, wetter weather around 2500 BC as one possible factor (checked 22 Dec 2026).", url: "https://blog.historicenvironment.scot/2026/01/the-story-of-skara-brae/" },
    { id: "LIVESCI-SKARA", text: "Live Science, Skara Brae: in use roughly 3100 to 2500 BC, about 600 years; about 10 houses and probably no more than 100 inhabitants at any one time; stone beds softened with furs, straw or dry seaweed; most houses had one stone dresser with three shelves in two bays; open areas with drains were likely toilets; roof materials are unknown; heavy stone mattocks and shovels and finer pins and needles; a bull's skull lay in a bed in house seven; soil became infertile as sand dunes advanced (checked 22 Dec 2026).", url: "https://www.livescience.com/43783-skara-brae.html" },
    { id: "WHE-SKARA", text: "World History Encyclopedia, Skara Brae: ten stone structures near the Bay of Skaill; inhabited about 3100 to 2500 BCE and further inland then; excavations from 1927 onward; all the furniture was made of stone; there is no evidence that it was a community of astronomers, and the evidence suggests a pastoral, agricultural village; the name the inhabitants used is unknown (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Skara_Brae/" },
    { id: "VS-SKARA", text: "VisitScotland, Skara Brae: discovered in the winter of 1850; inhabited before the Egyptian pyramids were built and flourished for centuries before construction began at Stonehenge; Northern Europe's best-preserved Neolithic village (checked 22 Dec 2026).", url: "https://www.visitscotland.com/info/see-do/skara-brae-prehistoric-village-p247671" },
    { id: "CANMORE-SKARA", text: "Canmore, Skara Brae: a stone dresser was built against the wall opposite the door and the beds flanked the hearth; wall cupboards and stone boxes sunk into the floor gave extra storage (checked 22 Dec 2026).", url: "https://canmore.org.uk/event/1016338" },
    { id: "WHE-GIZA", text: "World History Encyclopedia: the Great Pyramid of Giza was built about 2560 BCE as the tomb of Pharaoh Khufu (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Great_Pyramid_of_Giza/" }
  ];

  defTopic({
    id: "his-skara", subject: "social", year: 4, strand: "Stone Age Britain", title: "Skara Brae", status: "complete",
    sources: SRC,
    levels: [
      {
        n: 1, think: "place", skill: "place-and-time",
        lesson: [
          { say: "You are on the west coast of Orkney, in Scotland, about 5,000 years ago. Look for the village of Skara Brae.", svg: tpPlaces("Orkney, Scotland", skMapPts, skMapOpts), predict: P("How long ago was Skara Brae a busy village?", ["About 5,000 years ago", "About 500 years ago", "About 50 years ago"], 0, "It was a thriving village about 5,000 years ago."), fact: "Skara Brae was a thriving village about 5,000 years ago, on the Orkney Islands of Scotland.", words: [["Neolithic", "from the New Stone Age"]] },
          { say: "Today the village is by the sea. When people lived here it was an inland village beside a freshwater loch.", svg: skLandSVG("Inland, beside a loch", true), predict: P("Where was the village when people lived there?", ["Inland beside a freshwater loch", "On a boat", "On top of a mountain"], 0, "It was an inland village beside a freshwater loch."), fact: "Skara Brae was an inland village beside a freshwater loch. Over time the coast moved closer.", words: [["loch", "the Scottish word for a lake"]] },
          { say: "People lived here from about 3100 BC to about 2500 BC. That is about 600 years.", draw: function (el) { return drawRibbon(el, { from: -3500, to: 2026, ids: ["skara", "giza", "today"], focus: "skara" }); }, fact: "The village was in use from roughly 3100 BC to 2500 BC, a history of about 600 years.", words: [["BC", "years counted back from the year 1"]] },
          { say: "The Great Pyramid of Giza was built about 2560 BC. The village was already there long before.", svg: tpStrip("Years BC", -3300, -2300, [["Skara Brae village", -3100, -2500, "#17856b"], ["Great Pyramid built", -2560, -2540, "#c8761f"]], [["3100", -3100], ["2560", -2560]]), predict: P("Which is older?", ["Skara Brae", "The Great Pyramid", "They are the same age"], 0, "The village began about 540 years before the Great Pyramid."), fact: "Skara Brae was inhabited before the Egyptian pyramids were built.", words: [["inhabited", "lived in"]] },
          { say: "So the chain is a loch, farmers and fishers, stone houses, and a village.", svg: tpChain(["A freshwater loch", "Farmers and fishers settle", "Stone houses are built", "A village of about ten homes"]), fact: "Skara Brae had about 10 houses, probably with no more than 100 people at any one time.", words: [["settle", "make a home in a place"]] }
        ],
        do: { engine: "explain", cfg: { title: "Where and when?", hint: "Think about the loch and the dates.", cases: [
          { story: "Where and when was Skara Brae?", slots: [
            SL("Skara Brae is on the islands of...", "Orkney", [["Cornwall", "place-swap"], ["Wales", "place-swap"]], "Look at the map."),
            SL("It was a village about...", "5,000 years ago", [["500 years ago", "time-scale-small"], ["50,000 years ago", "time-scale-large"]], "It is older than the pyramids."),
            SL("When people lived there it was beside a...", "freshwater loch", [["volcano", "place-swap"], ["desert", "place-swap"]], "It was inland."),
            SL("Compared with the pyramids, Skara Brae is...", "older", [["younger", "time-direction"], ["exactly the same age", "time-direction"]], "Look at the strip.")] },
          { story: "What were the houses made of?", slots: [
            SL("The houses were built of...", "flat stone slabs", [["wood planks", "material-guess"], ["glass", "material-guess"]], "Stone."),
            SL("They were set into mounds of...", "midden, or old rubbish", [["sand only", "material-guess"], ["snow", "material-guess"]], "Mounds of midden."),
            SL("Each house had...", "a single room", [["five rooms", "number-swap"], ["an upstairs", "number-swap"]], "One room of about 40 square metres."),
            SL("Covered passageways joined the...", "houses", [["ships", "word-guess"], ["fields", "word-guess"]], "The houses were linked.")] }
        ] } },
        quiz: [
          Q("Where is Skara Brae?", "Orkney, Scotland", [["Cornwall, England", "place-swap"], ["Wales", "place-swap"]], "It is on Orkney.", "HES-HIST"),
          Q("About how long ago was Skara Brae a village?", "About 5,000 years ago", [["About 500 years ago", "time-scale-small"], ["About 50,000 years ago", "time-scale-large"]], "About 5,000 years ago.", "HES-HIST"),
          Q("What was the village beside when people lived there?", "A freshwater loch", [["The open sea", "place-swap"], ["A desert", "place-swap"]], "It was inland beside a loch.", "HES-HIST"),
          Q("What were the houses built of?", "Flat stone slabs", [["Wood planks", "material-guess"], ["Paper", "material-guess"]], "Flat stone slabs.", "HES-HIST"),
          Q("How many rooms did each house have?", "One", [["Five", "number-swap"], ["Ten", "number-swap"]], "Each house had a single room.", "HES-HIST"),
          Q("Which is older, Skara Brae or the Great Pyramid?", "Skara Brae", [["The Great Pyramid", "time-direction"], ["They are the same age", "time-direction"]], "Skara Brae began about 3100 BC.", "VS-SKARA")
        ]
      },
      {
        n: 2, think: "observe", skill: "read-the-room",
        lesson: [
          { say: "Step inside one house. It is a single room of about 40 square metres, built of stone.", svg: skHouseSVG("A one-room house", 0), fact: "Each house had a single room with floor space of roughly 40 square metres.", words: [["hearth", "the fireplace in the middle of a room"]] },
          { say: "In the middle is the hearth, the fire. It gave warmth and a place to cook.", svg: skHouseSVG("The hearth", 1), predict: P("Where was the fire in each house?", ["In the middle of the room", "Outside only", "Upstairs"], 0, "Each room had a central hearth."), fact: "Each room had a central hearth.", words: [["central", "in the middle"]] },
          { say: "On each side of the hearth is a stone box-bed. Furs, straw or dry seaweed would have made them softer.", svg: skHouseSVG("Two box-beds", 2), predict: P("What were the beds made of?", ["Stone", "Metal", "Glass"], 0, "The box-beds were built of stone."), fact: "Stone beds would have been softened with furs, straw or dry seaweed.", words: [["box-bed", "a bed built like a box"]] },
          { say: "Opposite the door stands a stone dresser, perhaps to store and show special objects.", svg: skHouseSVG("A stone dresser", 3), fact: "Most houses had one large stone dresser with three shelves divided into two bays.", words: [["dresser", "a piece of furniture with shelves"]] },
          { say: "Small tanks were set into the floor. They were watertight, and may have been for preparing fish bait.", svg: skHouseSVG("Tanks in the floor", 4), predict: P("What might the floor tanks have held?", ["Fish bait, perhaps", "Electric lights", "Computers"], 0, "They may have been for preparing fish bait."), fact: "Small tanks set into the floor were possibly for preparing fish bait.", words: [["perhaps", "maybe, we cannot be sure"]] }
        ],
        do: { engine: "sort", cfg: { title: "In the house or not?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "The furniture was stone and fixed in place.",
          bins: [{ id: "in", label: "Found in the houses" }, { id: "out", label: "Not found" }],
          items: [{ id: "dresser", label: "Stone dresser", icon: "block", bin: "in" }, { id: "bed", label: "Stone box-bed", icon: "home", bin: "in" }, { id: "hearth", label: "Central hearth", icon: "rock", bin: "in" }, { id: "pen", label: "Ink pen", icon: "pen", bin: "out" }, { id: "paper", label: "Paper book", icon: "paper", bin: "out" }] } },
        quiz: [
          Q("How big was the room in each house?", "Roughly 40 square metres", [["Roughly 4 square metres", "number-swap"], ["Roughly 400 square metres", "number-swap"]], "About 40 square metres.", "HES-HIST"),
          Q("Where was the fire?", "In a hearth in the middle", [["Outside the door", "place-swap"], ["On the roof", "place-swap"]], "A central hearth.", "HES-HIST"),
          Q("How many box-beds did each house have?", "Two", [["Twelve", "number-swap"], ["None", "number-swap"]], "Two box-beds.", "HES-HIST"),
          Q("What was the furniture made of?", "Stone", [["Wood", "material-guess"], ["Plastic", "material-guess"]], "All the furniture was stone.", "WHE-SKARA"),
          Q("What might the dresser have been for?", "Storing and showing special objects", [["Cooking food", "use-guess"], ["Sleeping", "use-guess"]], "Perhaps to store and display special objects.", "HES-HIST"),
          Q("What softened the stone beds?", "Furs, straw or dry seaweed", [["Foam mattresses", "time-direction"], ["Cotton sheets", "time-direction"]], "Those soft materials.", "LIVESCI-SKARA", true)
        ]
      },
      {
        n: 3, think: "infer", skill: "walls-and-roofs",
        lesson: [
          { say: "Look at the wall. It has two skins of stone with a filling between them.", svg: skWallSVG("A double-skinned wall"), fact: "Houses had double-skinned drystone walls packed with clay and other materials.", words: [["drystone", "built with no mortar"]] },
          { say: "The filling was clay, sand, ash and household rubbish. It kept the warmth in, like insulation.", svg: skWallSVG("Packed for warmth"), predict: P("Why was the gap filled?", ["For insulation, to keep warmth in", "To hide treasure", "To grow plants"], 0, "The packing was for insulation."), fact: "The walls were packed with clay, sand, ash and domestic refuse for insulation.", words: [["insulation", "something that keeps heat in"]] },
          { say: "The houses were set into big mounds of midden, which is old rubbish. That helped hold the warmth too.", svg: skLandSVG("Houses in mounds", false), fact: "The houses were set into large mounds of midden.", words: [["midden", "an old rubbish heap"]] },
          { say: "Covered passages joined the houses. People could walk between them out of the wind.", svg: tpChain(["Home", "Covered passage", "Next home"]), predict: P("What joined the houses together?", ["Covered passageways", "Rope bridges", "A railway"], 0, "The houses were linked by covered passageways."), fact: "The houses were linked by covered passageways.", words: [["passageway", "a narrow way between places"]] },
          { say: "Nobody knows what the roofs were made of. Eel-grass thatch, stone or whalebone rafters are all suggested.", svg: tpCards("Roof ideas", [["Thatch", "Eel-grass"], ["Stone", "Slabs"], ["Whalebone", "Rafters"]]), predict: P("Do we know what the roofs were made of?", ["No, we can only suggest ideas", "Yes, exactly", "They had no roofs ever"], 0, "Roof materials are unknown."), fact: "Roof materials are unknown. Eel-grass thatch, stone or whalebone rafters have been suggested.", words: [["rafter", "a sloping roof beam"]] }
        ],
        do: { engine: "predict", cfg: { title: "Predict the village", beats: [
          { say: "A cold wind blows off the sea. The house wall has two stone skins.", svg: skWallSVG("A double-skinned wall"), reveal: skWallSVG("Warmth kept in"), predict: P("What was packed between the skins?", ["Clay, sand, ash and rubbish", "Gold", "Water"], 0, "That filling gave insulation.") },
          { say: "A villager walks to the next home.", svg: tpChain(["Home", "Passage"]), reveal: tpChain(["Home", "Covered passage", "Next home"]), predict: P("How did people reach the next house?", ["By a covered passageway", "By boat", "By lift"], 0, "The houses were linked by covered passageways.") },
          { say: "We look up. What is the roof?", svg: tpCards("The roof", [["?", "Unknown"]]), reveal: tpCards("Ideas only", [["Thatch", "Eel-grass"], ["Stone", "Slabs"], ["Whalebone", "Rafters"]]), predict: P("What do we know about the roofs?", ["Only some ideas", "Exactly what they were", "That they were glass"], 0, "The materials are unknown.") }
        ] } },
        quiz: [
          Q("How many skins of stone did the walls have?", "Two", [["One", "number-swap"], ["Ten", "number-swap"]], "Double-skinned walls.", "HES-BLOG"),
          Q("What was packed between the skins?", "Clay, sand, ash and rubbish", [["Gold", "material-guess"], ["Snow", "material-guess"]], "It was packed for insulation.", "HES-BLOG"),
          Q("What does insulation do?", "Keeps heat in", [["Lets heat out", "word-guess"], ["Makes light", "word-guess"]], "It keeps warmth in.", "HES-BLOG"),
          Q("What is a midden?", "An old rubbish heap", [["A kind of boat", "word-guess"], ["A tool", "word-guess"]], "The houses were set into midden mounds.", "HES-HIST"),
          Q("What joined the houses?", "Covered passageways", [["Rope bridges", "place-swap"], ["Roads with lamps", "time-direction"]], "Covered passageways.", "HES-HIST"),
          Q("What do we know about the roofs?", "Their materials are unknown", [["They were glass", "material-guess"], ["They were metal", "material-guess"]], "Only suggestions exist.", "HES-BLOG", true)
        ]
      },
      {
        n: 4, think: "evidence", skill: "how-we-found-it",
        lesson: [
          { say: "In the winter of 1850 a great storm stripped the turf off a dune. Stone walls were showing.", svg: tpStrip("Years AD", 1840, 1990, [["Storm uncovers the village", 1850, 1851, "#c8432f"]], [["1850", 1850]]), predict: P("What uncovered the village?", ["A great storm", "A flood of lava", "A bulldozer"], 0, "A storm in the winter of 1850 stripped the turf."), fact: "Skara Brae was discovered in the winter of 1850, when a storm stripped the grass from a dune.", words: [["discover", "to find for the first time"]] },
          { say: "The landowner William Watt began the first digging. Later the site went into state care in 1924.", svg: tpChain(["1850: storm", "William Watt digs", "1924: state care"]), fact: "William Watt led early exploration. The site went into state care in 1924.", words: [["excavate", "to dig carefully to find the past"]] },
          { say: "In 1928 Gordon Childe began a full excavation. He found more houses, passages, tools, pottery and jewellery.", svg: tpStrip("Years AD", 1840, 1990, [["Storm", 1850, 1851, "#c8432f"], ["Care", 1924, 1925, "#2f5fd0"], ["Childe digs", 1928, 1929, "#17856b"]], [["1850", 1850], ["1928", 1928]]), fact: "From 1928 Gordon Childe excavated more houses and passages, as well as tools, pottery and jewellery.", words: [["archaeologist", "a person who studies the past from remains"]] },
          { say: "For years people got the age wrong. It was thought Pictish in 1931, and judged older in 1936.", svg: tpChain(["1931: thought Pictish", "1936: seen as older", "1970s: radiocarbon dates"]), predict: P("What proved the village was Neolithic?", ["Radiocarbon dates in the 1970s", "A letter from the builders", "A map"], 0, "Radiocarbon dates in the 1970s confirmed it as Neolithic."), fact: "Radiocarbon dates from the 1970s confirmed Skara Brae as Neolithic.", words: [["radiocarbon", "a way to date old plant and animal remains"]] },
          { say: "So the age came from science, not from a label. Good evidence can change an old idea.", svg: tpChain(["Old idea: Pictish", "New evidence: dates", "Better answer: Neolithic"]), fact: "Evidence can show that an earlier idea about a site was wrong.", words: [["evidence", "facts that show what is true"]] }
        ],
        do: { engine: "claim", cfg: { title: "Check the claim", questions: [
          CL("Mia says: Skara Brae was uncovered by a storm.", "Is Mia right?", "Yes, in the winter of 1850", [["No, by a flood in 1950", "number-swap"], ["No, by a volcano", "false-certainty"]], "A storm in 1850 stripped the turf.", "HES-BLOG"),
          CL("Ravi says: Everyone always knew the village was Neolithic.", "Is Ravi right?", "No, it was thought Pictish in 1931", [["Yes, nobody ever guessed", "false-certainty"], ["Yes, it was in a book", "false-certainty"]], "Radiocarbon dates in the 1970s confirmed it.", "HES-BLOG"),
          CL("Zoe says: Gordon Childe began a full excavation in 1928.", "Is Zoe right?", "Yes", [["No, in 1228", "number-swap"], ["No, in 1998", "number-swap"]], "His excavations began in 1928.", "HES-BLOG")
        ] } },
        quiz: [
          Q("In which winter was Skara Brae uncovered?", "1850", [["1750", "number-swap"], ["1950", "number-swap"]], "A storm in 1850.", "VS-SKARA"),
          Q("What uncovered the village?", "A storm", [["A flood of lava", "false-certainty"], ["A mining machine", "false-certainty"]], "A storm stripped the turf.", "HES-BLOG"),
          Q("Who began the first digging?", "William Watt", [["Gordon Childe", "person-swap"], ["Howard Carter", "person-swap"]], "William Watt led early exploration.", "HES-BLOG"),
          Q("Which archaeologist began a full excavation in 1928?", "Gordon Childe", [["William Watt", "person-swap"], ["Mary Anning", "person-swap"]], "Gordon Childe.", "HES-BLOG"),
          Q("What confirmed the village as Neolithic?", "Radiocarbon dates", [["A signed letter", "false-certainty"], ["A treasure map", "false-certainty"]], "Radiocarbon dates from the 1970s.", "HES-BLOG"),
          Q("How long ago was Skara Brae a village?", "About 5,000 years ago", [["About 500 years ago", "time-scale-small"], ["About 50,000 years ago", "time-scale-large"]], "About 5,000 years.", "HES-HIST", true)
        ]
      },
      {
        n: 5, think: "explain", skill: "join-it-up",
        lesson: [
          { say: "Put it together. Farmers, hunters and fishermen settled beside a loch.", svg: tpChain(["A loch for water", "Farming and fishing", "Food all year", "A lasting village"]), fact: "The villagers were farmers, hunters and fishermen.", words: [["lasting", "staying for a long time"]] },
          { say: "They built with stone slabs, packed their walls, and set homes into middens for warmth.", svg: skWallSVG("Built for warmth"), predict: P("Why pack the walls and use mounds?", ["To keep warm", "To look pretty only", "To hide from the pyramids"], 0, "The packing and mounds helped keep warmth in."), fact: "The walls were packed for insulation and the houses sat in mounds of midden.", words: [["warmth", "gentle heat"]] },
          { say: "No weapons have been found, and the site was not easy to defend. That suggests a peaceful life.", svg: tpCards("Clues about peace", [["No weapons", "Found"], ["Not easy to defend", "The site"]]), predict: P("What does the lack of weapons suggest?", ["A peaceful life, perhaps", "A war every year", "Nothing at all"], 0, "It suggests a peaceful life."), fact: "No weapons have been found at Skara Brae, which suggests a peaceful life.", words: [["suggest", "to point towards an idea"]] },
          { say: "Archaeologists use finds to tell the story: dice, tools, pottery and jewellery.", svg: tpCards("Finds", [["Dice", "Games"], ["Tools", "Work"], ["Jewellery", "Beads, pins"]]), fact: "Finds include gaming dice, tools, pottery and jewellery.", words: [["jewellery", "ornaments worn on the body"]] },
          { say: "So the whole story is a place, a way of life, a home, and clues that survive.", svg: tpChain(["Place", "Way of life", "Home", "Clues"]), fact: "Skara Brae is Europe's most complete Neolithic village.", words: [["complete", "with nothing missing"]] }
        ],
        do: { engine: "explain", cfg: { title: "Join it up", hint: "Remember the loch, the walls and the finds.", cases: [
          { story: "How did Skara Brae stay warm?", slots: [
            SL("The walls had two skins of...", "stone", [["glass", "material-guess"], ["paper", "material-guess"]], "Drystone walls."),
            SL("Between the skins was packed...", "clay, sand, ash and rubbish", [["gold", "material-guess"], ["snow", "material-guess"]], "It was insulation."),
            SL("The houses were set into...", "mounds of midden", [["trees", "place-swap"], ["boats", "place-swap"]], "Middens."),
            SL("In the middle of each room was a...", "hearth", [["lift", "word-guess"], ["tap", "word-guess"]], "The fire.")] },
          { story: "What do the finds tell us?", slots: [
            SL("The villagers were farmers, hunters and...", "fishermen", [["pilots", "word-guess"], ["bankers", "word-guess"]], "They lived by the loch and the sea."),
            SL("No weapons were found, which suggests...", "a peaceful life", [["constant war", "overclaim"], ["no people", "overclaim"]], "Perhaps."),
            SL("Dice and jewellery show that people also...", "played and decorated", [["flew planes", "time-direction"], ["wrote emails", "time-direction"]], "Finds show daily life."),
            SL("The village is called Europe's most complete...", "Neolithic village", [["Roman fort", "time-direction"], ["castle", "time-direction"]], "It is very well preserved.")] }
        ] } },
        quiz: [
          Q("What kind of workers were the villagers?", "Farmers, hunters and fishermen", [["Pilots", "word-guess"], ["Miners only", "word-guess"]], "They farmed, hunted and fished.", "HES-HIST"),
          Q("What kind of weapons were found?", "None", [["Swords", "false-certainty"], ["Guns", "time-direction"]], "No weapons have been found.", "HES-HIST"),
          Q("What does that suggest?", "A peaceful life, perhaps", [["Constant war", "overclaim"], ["No people ever lived there", "overclaim"]], "It suggests peace.", "HES-HIST"),
          Q("Which objects were found?", "Dice, tools, pottery and jewellery", [["Phones", "time-direction"], ["Cars", "time-direction"]], "Those are the finds.", "HES-HIST"),
          Q("Why were the walls packed?", "For insulation", [["To hide treasure", "false-certainty"], ["For decoration", "false-certainty"]], "To keep warmth in.", "HES-BLOG"),
          Q("How many rooms did a house have?", "One room", [["Seven rooms", "number-swap"], ["An upstairs and downstairs", "number-swap"]], "A single room.", "HES-HIST", true)
        ]
      }
    ]
  });
})();
