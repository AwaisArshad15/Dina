// Geography G5: The United Kingdom. 12 levels. Prefix gk.

function gkUKSVG(cap, n) {
  let s = tpBg(cap, "#e4eef4", "#eef3ec");
  const poly = function (d, fill) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>'; };
  let g = poly("M238 52L262 46L282 60L276 80L262 92L252 98L238 86L232 68Z", "#cfe0b8") +
    poly("M252 98L262 92L270 104L282 122L292 140L306 150L312 166L290 174L262 170L254 166L252 140L244 132L250 124L244 110Z", "#f0d9b5") +
    poly("M244 132L226 142L224 160L238 170L254 166L252 140Z", "#e5c0c0") +
    poly("M178 98L196 92L208 100L204 114L188 118L176 112Z", "#d9c8ee") +
    poly("M158 112L176 112L188 118L194 134L186 148L166 150L152 138L152 124Z", "#d8d8d8");
  g += '<text class="svgt" x="258" y="76" text-anchor="middle" style="font-size:11px">Scotland</text>' +
    '<text class="svgt" x="276" y="140" text-anchor="middle" style="font-size:11px">England</text>' +
    '<text class="svgt" x="236" y="156" text-anchor="middle" style="font-size:10px">Wales</text>' +
    '<text class="svgt" x="192" y="86" text-anchor="middle" style="font-size:10px">N. Ireland</text>' +
    '<text class="svgt" x="150" y="166" text-anchor="middle" style="font-size:10px">Republic of Ireland</text>' +
    '<text class="svgt" x="150" y="178" text-anchor="middle" style="font-size:10px">(not in the UK)</text>' +
    '<text class="svgt" x="14" y="200" style="font-size:10px">Sketch, not to scale</text>';
  s += '<g data-seq="0/3" data-rise="6" data-ms="560">' + g + "</g>";
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560">' +
    '<text class="svgt" x="352" y="100" text-anchor="middle" style="font-size:11px;font-style:italic;fill:#2a6fb0">North Sea</text>' +
    '<text class="svgt" x="214" y="130" text-anchor="middle" style="font-size:9px;font-style:italic;fill:#2a6fb0">Irish Sea</text>' +
    '<text class="svgt" x="300" y="196" text-anchor="middle" style="font-size:11px;font-style:italic;fill:#2a6fb0">English Channel</text>' +
    '<text class="svgt" x="76" y="70" text-anchor="middle" style="font-size:11px;font-style:italic;fill:#2a6fb0">Atlantic Ocean</text></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560">' +
    '<circle cx="264" cy="88" r="3.5" fill="#c8432f"/><text class="svgt" x="290" y="86" style="font-size:10px">Edinburgh</text>' +
    '<circle cx="296" cy="164" r="3.5" fill="#c8432f"/><text class="svgt" x="316" y="160" style="font-size:10px">London</text>' +
    '<circle cx="246" cy="160" r="3.5" fill="#c8432f"/><text class="svgt" x="226" y="182" style="font-size:10px">Cardiff</text>' +
    '<circle cx="196" cy="106" r="3.5" fill="#c8432f"/><text class="svgt" x="214" y="104" style="font-size:10px">Belfast</text></g>';
  return s + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-UK-WHAT", text: "Oak National Academy, What is the United Kingdom?: the UK is made up of islands; the Republic of Ireland is not part of the United Kingdom; the three seas that surround the UK include the English Channel, the Irish Sea and the North Sea (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/what-is-the-united-kingdom-71k32c" },
    { id: "OAK-UK-SEAS", text: "Oak National Academy, The UK and its surrounding seas: the UK consists of a large island, part of another island and many smaller islands; it is separated from Europe by the North Sea and English Channel, and from Ireland by the Irish Sea; the English Channel is a narrow part of the Atlantic Ocean that separates the south coast of England from France; an island is a piece of land surrounded by water (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-uk-and-its-surrounding-seas" },
    { id: "OAK-UK-COAST", text: "Oak National Academy, The coast of the UK: the UK is surrounded by the North Atlantic Ocean, the North Sea, the Irish Sea and the English Channel; the UK is a maritime nation, which means the lives of people living here are connected to the sea (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-coast-of-the-uk" },
    { id: "OAK-UK-MAP", text: "Oak National Academy, Mapping the coast: the North Sea lies to the east of the UK (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/mapping-the-coast" },
    { id: "OAK-UK-CAPS", text: "Oak National Academy, The countries and capital cities of the UK: the UK is made up of four countries, England, Scotland, Wales and Northern Ireland; London is the capital city of England and the UK; the abbreviation for the United Kingdom is the UK (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-countries-and-capital-cities-of-the-uk" },
    { id: "OAK-UK-CITIES", text: "Oak National Academy, Settlement features (starter quiz): the capital of England is London, of Wales Cardiff, of Scotland Edinburgh and of Northern Ireland Belfast; motorways, bridges and houses are human features; oceans, cliffs and woodland are physical features (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks2/units/settlements-where-do-people-live-and-why/lessons/settlement-features" },
    { id: "OAK-UK-PLACE", text: "Oak National Academy, The UK's place in the world: continents are divided into smaller areas known as countries; the UK is a country located in Europe with the Atlantic Ocean to its west (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-uks-place-in-the-world" },
    { id: "OAK-UK-VTC", text: "Oak National Academy, Villages, towns and cities in the UK: atlas maps of the UK often use different symbols or text size to indicate the size of a settlement (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/villages-towns-and-cities-in-the-uk" },
    { id: "OAK-UK-FEAT", text: "Oak National Academy, UK human and physical features (Year 3): human features are things made by people and physical features occur naturally; a human feature is something humans have made or built; human and physical features of the UK can be located using atlases and maps (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/uk-human-and-physical-features" },
    { id: "OAK-UK-RIVERS", text: "Oak National Academy, Rivers in the UK: the longest river in the UK is the Severn and the largest flowing entirely in England is the Thames (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/rivers-in-the-uk" },
    { id: "OS-UKGB", text: "Ordnance Survey, The difference between UK, Great Britain and the British Isles: the United Kingdom is the political union of England, Wales, Scotland and Northern Ireland; from 1801 to 1922 it also included all of Ireland; Great Britain is England, Scotland and Wales and their associated islands, without Northern Ireland, and is what Ordnance Survey maps; the British Isles is a geographical term for the islands of Great Britain and Ireland plus about 5,000 smaller islands (checked 22 Dec 2026).", url: "https://www.ordnancesurvey.co.uk/blog/whats-the-difference-between-uk-britain-and-british-isles" },
    { id: "CT-ISLES", text: "Culture Trip, What's the difference between Great Britain and the United Kingdom (secondary source): the British Isles are Great Britain, Ireland and over 6,000 smaller islands that surround them (checked 22 Dec 2026).", url: "https://theculturetrip.com/united-kingdom/articles/whats-the-difference-between-great-britain-and-the-united-kingdom" },
    { id: "OS-NEVIS", text: "Ordnance Survey, Great Britain's tallest mountain is taller: Ben Nevis is officially 1,345 metres after a resurvey with more accurate technology (checked 22 Dec 2026).", url: "https://www.ordnancesurvey.co.uk/blog/britains-tallest-mountain-is-taller" },
    { id: "UK-PEAKS", text: "PeakVisor and an ELTE university page on the UK's geography (secondary sources): Snowdon is 1,085 metres, Scafell Pike 978 metres and Slieve Donard 852 metres; they are the highest mountains of Wales, England and Northern Ireland (checked 22 Dec 2026).", url: "https://peakvisor.com/adm/united-kingdom.html" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-uk", subject: "social", geo: true, year: 4, strand: "Geography: the United Kingdom", title: "The United Kingdom", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "four-countries", [
        { say: "The United Kingdom, or the UK, is made up of four countries: England, Scotland, Wales and Northern Ireland.", svg: gkUKSVG("The four countries", 0), fact: "The UK is made up of four countries: England, Scotland, Wales and Northern Ireland (Oak National Academy).", words: [["country", "an area of land with its own government"]] },
        { say: "Each country has a capital city. London is the capital of England and the UK.", svg: gkUKSVG("Capital cities", 2), predict: P("What is the capital city of England?", ["London", "Cardiff", "Belfast"], 0, "London."), fact: "London is the capital city of England and the UK (Oak National Academy).", words: [["capital city", "the most important city of a country"]] },
        { say: "Cardiff is the capital of Wales. Edinburgh is the capital of Scotland. Belfast is the capital of Northern Ireland.", svg: gkUKSVG("Four capitals", 2), predict: P("Which is the capital of Scotland?", ["Edinburgh", "Cardiff", "Belfast"], 0, "Edinburgh."), fact: "Capitals: England London, Wales Cardiff, Scotland Edinburgh, Northern Ireland Belfast (Oak National Academy).", words: [["Edinburgh", "capital of Scotland"], ["Cardiff", "capital of Wales"], ["Belfast", "capital of Northern Ireland"]] },
        { say: "The UK is a country in Europe, with the Atlantic Ocean to its west. The picture is a sketch, not an exact map.", svg: gkUKSVG("In Europe", 1), fact: "The UK is a country located in Europe with the Atlantic Ocean to its west (Oak National Academy).", words: [["Europe", "the continent the UK is part of"]] }
      ], { engine: "explain", cfg: { title: "The four countries", hint: "Use the sketch.", cases: [
        { story: "UK: which countries and which capitals?", slots: [
          SL("The UK has...", "four countries", [["three countries", "number-swap"], ["five countries", "number-swap"]], "Four."),
          SL("The capital of England is...", "London", [["Cardiff", "place-swap"], ["Edinburgh", "place-swap"]], "London."),
          SL("The capital of Wales is...", "Cardiff", [["Belfast", "place-swap"], ["London", "place-swap"]], "Cardiff."),
          SL("The capital of Northern Ireland is...", "Belfast", [["Edinburgh", "place-swap"], ["Cardiff", "place-swap"]], "Belfast.")] },
        { story: "UK: where is the UK?", slots: [
          SL("The UK is in the continent of...", "Europe", [["Asia", "place-swap"], ["Africa", "place-swap"]], "Europe."),
          SL("The ocean to its west is the...", "Atlantic Ocean", [["Indian Ocean", "place-swap"], ["Arctic Ocean", "place-swap"]], "Atlantic."),
          SL("The capital of Scotland is...", "Edinburgh", [["London", "place-swap"], ["Belfast", "place-swap"]], "Edinburgh."),
          SL("A continent is divided into...", "countries", [["oceans", "word-guess"], ["rivers", "word-guess"]], "Countries.")] }
      ] } }, [
        Q("How many countries make up the UK?", "Four", [["Three", "number-swap"], ["Six", "number-swap"]], "Four.", "OAK-UK-CAPS"),
        Q("What is the capital city of England?", "London", [["Cardiff", "place-swap"], ["Belfast", "place-swap"]], "London.", "OAK-UK-CAPS"),
        Q("What is the capital city of Wales?", "Cardiff", [["Edinburgh", "place-swap"], ["London", "place-swap"]], "Cardiff.", "OAK-UK-CITIES"),
        Q("What is the capital city of Scotland?", "Edinburgh", [["Belfast", "place-swap"], ["Cardiff", "place-swap"]], "Edinburgh.", "OAK-UK-CITIES"),
        Q("What is the capital city of Northern Ireland?", "Belfast", [["London", "place-swap"], ["Edinburgh", "place-swap"]], "Belfast.", "OAK-UK-CITIES"),
        Q("Which continent is the UK in?", "Europe", [["Asia", "place-swap"], ["North America", "place-swap"]], "Europe.", "OAK-UK-PLACE", true)
      ]),
      lv(2, "observe", "in-or-out", [
        { say: "England, Scotland, Wales and Northern Ireland are in the UK.", svg: gkUKSVG("In the UK", 0), fact: "The UK is made up of England, Scotland, Wales and Northern Ireland (Oak National Academy).", words: [["part of", "belonging to a bigger whole"]] },
        { say: "The Republic of Ireland is a different country. It is not part of the UK.", svg: gkUKSVG("Not in the UK", 0), predict: P("Is the Republic of Ireland part of the UK?", ["No", "Yes"], 0, "No."), fact: "The Republic of Ireland is not part of the United Kingdom (Oak National Academy).", words: [["Republic of Ireland", "a separate country on the island of Ireland"]] },
        { say: "France lies across the English Channel. It is not part of the UK either.", svg: gkUKSVG("Across the Channel", 1), fact: "The English Channel separates the south coast of England from France (Oak National Academy).", words: [["separate", "to keep apart"]] },
        { say: "Check each place against the four countries to decide.", svg: tpChain(["Is it England, Scotland, Wales or Northern Ireland?", "Yes: in the UK", "No: not in the UK"]), fact: "The UK has four countries.", words: [["decide", "to make up your mind"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "In the UK or not?", hint: "Which side does it belong to?",
        bins: [{ id: "in", label: "Part of the UK" }, { id: "out", label: "Not part of the UK" }],
        items: [{ id: "a", label: "England", icon: "home", bin: "in" }, { id: "b", label: "Wales", icon: "home", bin: "in" }, { id: "c", label: "Scotland", icon: "home", bin: "in" }, { id: "d", label: "Northern Ireland", icon: "home", bin: "in" }, { id: "e", label: "Republic of Ireland", icon: "block", bin: "out" }, { id: "f", label: "France", icon: "block", bin: "out" }] }, SORTCFG) }, [
        Q("Which of these is NOT part of the UK?", "The Republic of Ireland", [["Wales", "place-swap"], ["Scotland", "place-swap"]], "Republic of Ireland.", "OAK-UK-WHAT"),
        Q("Which of these is part of the UK?", "Northern Ireland", [["The Republic of Ireland", "place-swap"], ["France", "place-swap"]], "Northern Ireland.", "OAK-UK-CAPS"),
        Q("What does the English Channel separate England from?", "France", [["Scotland", "place-swap"], ["Wales", "place-swap"]], "France.", "OAK-UK-SEAS"),
        Q("What is the abbreviation for the United Kingdom?", "The UK", [["The UN", "word-guess"], ["The UNK", "word-guess"]], "UK.", "OAK-UK-CAPS"),
        Q("Is Scotland part of the UK?", "Yes", [["No", "false-certainty"], ["Only in summer", "false-certainty"]], "Yes.", "OAK-UK-CAPS"),
        Q("What does decide mean?", "To make up your mind", [["To forget", "word-guess"], ["To count", "word-guess"]], "Make up your mind.", "OAK-UK-CAPS", true)
      ]),
      lv(3, "infer", "islands-and-seas", [
        { say: "The UK is made of islands. It has a large island, part of another island and many smaller islands.", svg: gkUKSVG("Islands", 0), fact: "The UK consists of a large island, part of another island and many smaller islands (Oak National Academy).", words: [["island", "land surrounded by water"]] },
        { say: "Seas surround it. The North Sea is to the east and the English Channel is to the south.", svg: gkUKSVG("Seas around the UK", 1), predict: P("Which sea lies to the east of the UK?", ["The North Sea", "The Irish Sea", "The English Channel"], 0, "The North Sea."), fact: "The North Sea lies to the east of the UK; the English Channel separates the south coast of England from France (Oak National Academy).", words: [["sea", "a large area of salt water"]] },
        { say: "The Irish Sea separates the UK from Ireland. The Atlantic Ocean is to the west.", svg: gkUKSVG("Irish Sea and Atlantic", 1), predict: P("Which sea lies between Great Britain and Ireland?", ["The Irish Sea", "The North Sea", "The English Channel"], 0, "The Irish Sea."), fact: "The UK is separated from Ireland by the Irish Sea and has the Atlantic Ocean to its west (Oak National Academy).", words: [["Atlantic Ocean", "the ocean west of the UK"]] },
        { say: "The UK is a maritime nation. The lives of people here are connected to the sea.", svg: tpChain(["Islands", "Surrounded by sea", "Lives linked to the sea"]), fact: "The UK is a maritime nation, so the lives of people living here are connected to the sea (Oak National Academy).", words: [["maritime", "to do with the sea"]] }
      ], { engine: "predict", cfg: { title: "Islands and seas", beats: [
        { say: "Look east from the UK.", svg: gkUKSVG("East", 1), reveal: tpChain(["East of the UK", "The North Sea", "Then Europe"]), predict: P("What sea is to the east?", ["The North Sea", "The Irish Sea", "The Arabian Sea"], 0, "The North Sea.") },
        { say: "Look south from England.", svg: gkUKSVG("South", 1), reveal: tpChain(["South of England", "The English Channel", "Then France"]), predict: P("What lies south of England?", ["The English Channel", "The North Sea", "The Irish Sea"], 0, "The English Channel.") },
        { say: "Look west towards Ireland.", svg: gkUKSVG("West", 1), reveal: tpChain(["Between Great Britain and Ireland", "The Irish Sea", "Then Ireland"]), predict: P("What is between them?", ["The Irish Sea", "The North Sea", "The Channel only"], 0, "The Irish Sea.") }
      ] } }, [
        Q("What is an island?", "Land surrounded by water", [["Water surrounded by land", "word-guess"], ["A very tall mountain", "word-guess"]], "Surrounded by water.", "OAK-UK-SEAS"),
        Q("Which sea lies to the east of the UK?", "The North Sea", [["The Irish Sea", "place-swap"], ["The English Channel", "place-swap"]], "North Sea.", "OAK-UK-MAP"),
        Q("Which sea separates the UK from Ireland?", "The Irish Sea", [["The North Sea", "place-swap"], ["The English Channel", "place-swap"]], "Irish Sea.", "OAK-UK-SEAS"),
        Q("Which country lies across the Channel to the south of England?", "France", [["Ireland", "place-swap"], ["Norway", "place-swap"]], "France.", "OAK-UK-SEAS"),
        Q("Which ocean is to the west of the UK?", "The Atlantic Ocean", [["The Pacific Ocean", "place-swap"], ["The Indian Ocean", "place-swap"]], "Atlantic.", "OAK-UK-PLACE"),
        Q("What does maritime mean?", "To do with the sea", [["To do with mountains", "word-guess"], ["To do with farming", "word-guess"]], "The sea.", "OAK-UK-COAST", true)
      ]),
      lv(4, "evidence", "check-uk-claims", [
        { say: "Claim one: the Republic of Ireland is part of the UK. Oak says it is not.", svg: gkUKSVG("Republic of Ireland", 0), fact: "The Republic of Ireland is not part of the United Kingdom (Oak National Academy).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: Great Britain and the UK mean the same thing. Ordnance Survey says Great Britain leaves out Northern Ireland.", svg: tpCards("Two names", [["Great Britain", "England, Scotland, Wales"], ["UK", "plus Northern Ireland"]], ["#2f5fd0", "#17856b"]), fact: "Great Britain is England, Scotland and Wales and their islands, without Northern Ireland (Ordnance Survey).", words: [["Great Britain", "England, Scotland and Wales"]] },
        { say: "Claim three: Ordnance Survey maps Northern Ireland. The OS blog says it maps Great Britain.", svg: gkUKSVG("OS maps Great Britain", 0), fact: "Ordnance Survey maps Great Britain, so it does not make maps of Northern Ireland (Ordnance Survey).", words: [["Ordnance Survey", "the organisation that makes official maps of Great Britain"]] },
        { say: "Claim four: the UK has three seas around it. Oak lists four: the Atlantic Ocean, North Sea, Irish Sea and English Channel.", svg: gkUKSVG("Four waters", 1), fact: "The UK is surrounded by the North Atlantic Ocean, the North Sea, the Irish Sea and the English Channel (Oak National Academy).", words: [["surrounded", "having something on all sides"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("UK: Mia says the Republic of Ireland is part of the UK.", "Is Mia right?", "No, it is a separate country", [["Yes, it is the fifth country", "overclaim"], ["Yes, it is in Scotland", "overclaim"]], "Not in the UK.", "OAK-UK-WHAT"),
        CL("UK: Noah says Great Britain and the UK always mean exactly the same.", "Is Noah right?", "No, Great Britain leaves out Northern Ireland", [["Yes, always identical", "overclaim"], ["Yes, both leave out Wales", "overclaim"]], "GB excludes NI.", "OS-UKGB"),
        CL("UK: Olivia says Ordnance Survey makes maps of Great Britain.", "Is Olivia right?", "Yes, it maps Great Britain", [["No, only Ireland", "place-swap"], ["No, only the seas", "place-swap"]], "Great Britain.", "OS-UKGB")
      ] } }, [
        Q("Is the Republic of Ireland part of the UK?", "No", [["Yes", "overclaim"], ["Only the north", "overclaim"]], "No.", "OAK-UK-WHAT"),
        Q("Which country does Great Britain leave out?", "Northern Ireland", [["Wales", "place-swap"], ["Scotland", "place-swap"]], "Northern Ireland.", "OS-UKGB"),
        Q("Which land does Ordnance Survey map?", "Great Britain", [["Only Northern Ireland", "place-swap"], ["Only France", "place-swap"]], "Great Britain.", "OS-UKGB"),
        Q("How many waters does Oak list around the UK?", "Four", [["Two", "number-swap"], ["Nine", "number-swap"]], "Four.", "OAK-UK-COAST"),
        Q("Is the English Channel on the north of the UK?", "No, it is to the south of England", [["Yes", "place-swap"], ["Yes, in Scotland", "place-swap"]], "South.", "OAK-UK-SEAS"),
        Q("What does surrounded mean?", "Having something on all sides", [["Having nothing nearby", "word-guess"], ["Being far away", "word-guess"]], "All sides.", "OAK-UK-COAST", true)
      ]),
      lv(5, "explain", "human-and-physical", [
        { say: "Human features are things made or built by people. Physical features occur naturally.", svg: tpCards("Two kinds of feature", [["Human", "Made by people"], ["Physical", "Natural"]], ["#c8761f", "#17856b"]), fact: "Human features are made by people and physical features occur naturally (Oak National Academy).", words: [["human feature", "something people have made or built"], ["physical feature", "something that occurs naturally"]] },
        { say: "Motorways, bridges and houses are human features.", svg: tpCards("Human features", [["Motorways", "Built"], ["Bridges", "Built"], ["Houses", "Built"]], ["#c8761f", "#c8761f", "#c8761f"]), predict: P("Is a bridge a human or a physical feature?", ["Human", "Physical"], 0, "Human."), fact: "Motorways, bridges and houses are human features (Oak National Academy).", words: [["motorway", "a wide fast road"]] },
        { say: "Oceans, cliffs and woodland are physical features.", svg: tpCards("Physical features", [["Oceans", "Natural"], ["Cliffs", "Natural"], ["Woodland", "Natural"]], ["#17856b", "#17856b", "#17856b"]), predict: P("Is woodland a human or a physical feature?", ["Physical", "Human"], 0, "Physical."), fact: "Oceans, cliffs and woodland are physical features (Oak National Academy).", words: [["cliff", "a high steep face of rock"]] },
        { say: "Human and physical features of the UK can be found using atlases and maps.", svg: gkUKSVG("Find them on maps", 2), fact: "Human and physical features of the UK can be located using atlases and maps (Oak National Academy).", words: [["atlas", "a book of maps"]] }
      ], { engine: "explain", cfg: { title: "Human or physical?", hint: "Made by people or natural?", cases: [
        { story: "UK: how do you tell the two kinds of feature apart?", slots: [
          SL("Human features are...", "made or built by people", [["natural", "word-guess"], ["only in the sea", "word-guess"]], "Made by people."),
          SL("Physical features...", "occur naturally", [["are built", "word-guess"], ["need a builder", "word-guess"]], "Natural."),
          SL("A bridge is a...", "human feature", [["physical feature", "word-guess"], ["sea", "word-guess"]], "Human."),
          SL("A cliff is a...", "physical feature", [["human feature", "word-guess"], ["road", "word-guess"]], "Physical.")] },
        { story: "UK: which examples go where?", slots: [
          SL("A motorway is...", "human", [["physical", "word-guess"], ["a mountain", "word-guess"]], "Human."),
          SL("A house is...", "human", [["physical", "word-guess"], ["an ocean", "word-guess"]], "Human."),
          SL("An ocean is...", "physical", [["human", "word-guess"], ["a road", "word-guess"]], "Physical."),
          SL("Woodland is...", "physical", [["human", "word-guess"], ["a motorway", "word-guess"]], "Physical.")] }
      ] } }, [
        Q("What is a human feature?", "Something people have made or built", [["Something that occurs naturally", "word-guess"], ["Only a mountain", "word-guess"]], "Made by people.", "OAK-UK-FEAT"),
        Q("What is a physical feature?", "Something that occurs naturally", [["Something people built", "word-guess"], ["Only a house", "word-guess"]], "Natural.", "OAK-UK-FEAT"),
        Q("Which is a human feature?", "A motorway", [["A cliff", "word-guess"], ["An ocean", "word-guess"]], "Motorway.", "OAK-UK-CITIES"),
        Q("Which is a physical feature?", "Woodland", [["A house", "word-guess"], ["A bridge", "word-guess"]], "Woodland.", "OAK-UK-CITIES"),
        Q("What can you use to locate features of the UK?", "Atlases and maps", [["Only a clock", "false-certainty"], ["Nothing", "false-certainty"]], "Atlases and maps.", "OAK-UK-FEAT"),
        Q("What is an atlas?", "A book of maps", [["A kind of river", "word-guess"], ["A type of cliff", "word-guess"]], "Maps.", "OAK-UK-FEAT", true)
      ]),
      lv(6, "compare", "highest-points", [
        { say: "Each country in the UK has a highest mountain. Ben Nevis in Scotland is the highest at 1,345 metres.", svg: tpBars("Highest mountains (m)", [["Ben Nevis", 1345, "#2f5fd0"], ["Snowdon", 1085, "#c8432f"], ["Scafell Pike", 978, "#17856b"], ["Slieve Donard", 852, "#8a4a9e"]], 1500, " m"), fact: "Ben Nevis is officially 1,345 metres (Ordnance Survey).", words: [["highest", "greatest in height"]] },
        { say: "Snowdon in Wales is 1,085 metres. Scafell Pike in England is 978 metres.", svg: tpCards("Wales and England", [["Snowdon", "1,085 m"], ["Scafell Pike", "978 m"]], ["#c8432f", "#17856b"]), fact: "Snowdon is 1,085 metres and Scafell Pike 978 metres (PeakVisor, secondary).", words: [["metre", "a unit of length"]] },
        { say: "Slieve Donard in Northern Ireland is 852 metres. It is the lowest of the four.", svg: tpCards("Northern Ireland", [["Slieve Donard", "852 m"]], ["#8a4a9e"]), predict: P("Which of the four is the lowest?", ["Slieve Donard", "Ben Nevis", "Snowdon"], 0, "Slieve Donard."), fact: "Slieve Donard is 852 metres, the highest in Northern Ireland (ELTE page, secondary).", words: [["lowest", "least in height"]] },
        { say: "Rivers too. The Severn is the UK's longest river. The Thames is the largest flowing entirely in England.", svg: tpCards("Two rivers", [["Severn", "Longest in the UK"], ["Thames", "Largest entirely in England"]], ["#2f5fd0", "#17856b"]), fact: "The longest river in the UK is the Severn and the largest flowing entirely in England is the Thames (Oak National Academy).", words: [["longest", "greatest in length"]] }
      ], { engine: "explain", cfg: { title: "Compare the peaks", hint: "Use the bars.", cases: [
        { story: "UK: which peak is highest and lowest?", slots: [
          SL("The highest of the four is...", "Ben Nevis", [["Snowdon", "person-swap"], ["Scafell Pike", "person-swap"]], "1,345 m."),
          SL("The lowest of the four is...", "Slieve Donard", [["Ben Nevis", "person-swap"], ["Snowdon", "person-swap"]], "852 m."),
          SL("Snowdon is higher than...", "Scafell Pike", [["Ben Nevis", "person-swap"], ["No other peak", "false-certainty"]], "1,085 against 978."),
          SL("Ben Nevis is in...", "Scotland", [["Wales", "place-swap"], ["England", "place-swap"]], "Scotland.")] },
        { story: "UK: which place has which peak?", slots: [
          SL("Snowdon is in...", "Wales", [["Scotland", "place-swap"], ["England", "place-swap"]], "Wales."),
          SL("Scafell Pike is in...", "England", [["Wales", "place-swap"], ["Northern Ireland", "place-swap"]], "England."),
          SL("Slieve Donard is in...", "Northern Ireland", [["Scotland", "place-swap"], ["Wales", "place-swap"]], "Northern Ireland."),
          SL("The UK's longest river is the...", "Severn", [["Thames", "person-swap"], ["Trent", "person-swap"]], "Severn.")] }
      ] } }, [
        Q("What is the highest mountain in the UK?", "Ben Nevis", [["Snowdon", "person-swap"], ["Scafell Pike", "person-swap"]], "Ben Nevis.", "OS-NEVIS"),
        Q("Which mountain is highest in Wales?", "Snowdon", [["Ben Nevis", "person-swap"], ["Slieve Donard", "person-swap"]], "Snowdon.", "UK-PEAKS"),
        Q("Which mountain is highest in England?", "Scafell Pike", [["Snowdon", "person-swap"], ["Ben Nevis", "person-swap"]], "Scafell Pike.", "UK-PEAKS"),
        Q("Which mountain is highest in Northern Ireland?", "Slieve Donard", [["Snowdon", "person-swap"], ["Scafell Pike", "person-swap"]], "Slieve Donard.", "UK-PEAKS"),
        Q("Which is the UK's longest river?", "The Severn", [["The Thames", "person-swap"], ["The Trent", "person-swap"]], "Severn.", "OAK-UK-RIVERS"),
        Q("What does highest mean?", "Greatest in height", [["Shortest in length", "word-guess"], ["Nearest to the sea", "word-guess"]], "Greatest height.", "OS-NEVIS", true)
      ]),
      lv(7, "calculate", "uk-sums", [
        { say: "Compare Ben Nevis at 1,345 metres with Slieve Donard at 852 metres. Subtract to find the difference.", svg: tpChain(["1,345", "minus 852", "493 m"]), predict: P("What is 1,345 minus 852?", ["493", "503", "593"], 0, "493."), fact: "Ben Nevis is 1,345 metres (Ordnance Survey); Slieve Donard 852 metres (ELTE page, secondary).", words: [["difference", "how much bigger one number is than another"]] },
        { say: "Snowdon at 1,085 metres minus Scafell Pike at 978 metres is 107 metres.", svg: tpChain(["1,085", "minus 978", "107 m"]), predict: P("What is 1,085 minus 978?", ["107", "117", "207"], 0, "107."), fact: "Snowdon is 1,085 metres and Scafell Pike 978 metres (PeakVisor, secondary).", words: [["subtract", "to take one number away from another"]] },
        { say: "Add all four peaks. 1,345 plus 1,085 is 2,430. Add 978 to get 3,408. Add 852 to get 4,260.", svg: tpChain(["1,345 + 1,085 = 2,430", "+ 978 = 3,408", "+ 852 = 4,260"]), predict: P("What is 3,408 plus 852?", ["4,260", "4,160", "4,360"], 0, "4,260."), fact: "The four peaks are Ben Nevis 1,345 m, Snowdon 1,085 m, Scafell Pike 978 m and Slieve Donard 852 m.", words: [["total", "all the numbers added up"]] },
        { say: "The four countries and their four capitals: 4 plus 4 is 8 places to name.", svg: tpChain(["4 countries", "4 capitals", "8 names"]), fact: "The UK has four countries, each with a capital city (Oak National Academy).", words: [["capital", "the most important city of a country"]] },
        { say: "Ben Nevis at 1,345 metres minus Scafell Pike at 978 metres is 367 metres.", svg: tpChain(["1,345", "minus 978", "367 m"]), fact: "Ben Nevis is officially 1,345 metres (Ordnance Survey); Scafell Pike 978 metres (PeakVisor, secondary).", words: [["gap", "the space between two amounts"]] }
      ], { engine: "predict", cfg: { title: "UK sums", beats: [
        { say: "How much higher is Ben Nevis than Slieve Donard?", svg: tpChain(["1,345 - 852", "?"]), reveal: tpChain(["1,345 - 852", "493 m"]), predict: P("How many metres?", ["493", "503", "593"], 0, "493.") },
        { say: "How much higher is Snowdon than Scafell Pike?", svg: tpChain(["1,085 - 978", "?"]), reveal: tpChain(["1,085 - 978", "107 m"]), predict: P("How many metres?", ["107", "117", "207"], 0, "107.") },
        { say: "Add the two lowest peaks, 978 and 852.", svg: tpChain(["978 + 852", "?"]), reveal: tpChain(["978 + 852", "1,830 m"]), predict: P("What is the total?", ["1,830", "1,730", "1,930"], 0, "1,830.") }
      ] } }, [
        Q("What is 1,345 minus 852?", "493", [["503", "calc-slip"], ["593", "calc-slip"]], "493.", "OS-NEVIS"),
        Q("What is 1,085 minus 978?", "107", [["117", "calc-slip"], ["207", "calc-slip"]], "107.", "UK-PEAKS"),
        Q("What is 978 plus 852?", "1,830", [["1,730", "calc-slip"], ["1,930", "calc-slip"]], "1,830.", "UK-PEAKS"),
        Q("What is 1,345 plus 1,085?", "2,430", [["2,330", "calc-slip"], ["2,530", "calc-slip"]], "2,430.", "UK-PEAKS"),
        Q("What is 3,408 plus 852?", "4,260", [["4,160", "calc-slip"], ["4,360", "calc-slip"]], "4,260.", "UK-PEAKS"),
        Q("What does difference mean?", "How much bigger one number is than another", [["The sum of two numbers", "word-guess"], ["Half of a number", "word-guess"]], "How much bigger.", "OS-NEVIS", true)
      ]),
      lv(8, "interpret", "human-or-physical", [
        { say: "Sort what you can see around the UK into human and physical features.", svg: gkUKSVG("Sort the features", 2), fact: "Human features are built by people; physical features occur naturally (Oak National Academy).", words: [["feature", "a part of a place"]] },
        { say: "Houses, bridges and motorways are human.", svg: tpCards("Human", [["Houses", "Human"], ["Bridges", "Human"], ["Motorways", "Human"]], ["#c8761f", "#c8761f", "#c8761f"]), fact: "Motorways, bridges and houses are human features (Oak National Academy).", words: [["built", "put together by people"]] },
        { say: "Oceans, cliffs and woodland are physical.", svg: tpCards("Physical", [["Oceans", "Physical"], ["Cliffs", "Physical"], ["Woodland", "Physical"]], ["#17856b", "#17856b", "#17856b"]), fact: "Oceans, cliffs and woodland are physical features (Oak National Academy).", words: [["natural", "not made by people"]] },
        { say: "Atlas maps of the UK often use different symbols or text size to show the size of a settlement.", svg: gkUKSVG("On an atlas map", 2), fact: "Atlas maps of the UK often use different symbols or text size to indicate the size of a settlement (Oak National Academy).", words: [["symbol", "a sign that stands for something"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Human or physical?", hint: "Built or natural?",
        bins: [{ id: "hum", label: "Human feature" }, { id: "phy", label: "Physical feature" }],
        items: [{ id: "a", label: "A motorway", icon: "block", bin: "hum" }, { id: "b", label: "A bridge", icon: "block", bin: "hum" }, { id: "c", label: "A house", icon: "home", bin: "hum" }, { id: "d", label: "An ocean", icon: "waves", bin: "phy" }, { id: "e", label: "A cliff", icon: "block", bin: "phy" }, { id: "f", label: "Woodland", icon: "beads", bin: "phy" }] }, SORTCFG) }, [
        Q("Which of these was built by people?", "A bridge", [["An ocean", "word-guess"], ["A cliff", "word-guess"]], "Bridge.", "OAK-UK-CITIES"),
        Q("Which of these occurs naturally?", "A cliff", [["A motorway", "word-guess"], ["A house", "word-guess"]], "Cliff.", "OAK-UK-CITIES"),
        Q("Is a house a human or a physical feature?", "Human", [["Physical", "word-guess"], ["Neither", "word-guess"]], "Human.", "OAK-UK-CITIES"),
        Q("Is an ocean a human or a physical feature?", "Physical", [["Human", "word-guess"], ["Neither", "word-guess"]], "Physical.", "OAK-UK-CITIES"),
        Q("What can atlas maps use to show settlement size?", "Different symbols or text size", [["Only colours of the sea", "false-certainty"], ["Only the title", "false-certainty"]], "Symbols or text.", "OAK-UK-VTC"),
        Q("What does natural mean?", "Not made by people", [["Built by people", "time-direction"], ["Very old", "word-guess"]], "Not made by people.", "OAK-UK-FEAT", true)
      ]),
      lv(9, "distinguish", "uk-gb-isles", [
        { say: "Three names are often mixed up. The United Kingdom is the political union of England, Wales, Scotland and Northern Ireland.", svg: tpCards("United Kingdom", [["England", "In"], ["Wales", "In"], ["Scotland", "In"], ["N. Ireland", "In"]], ["#2f5fd0", "#2f5fd0", "#2f5fd0", "#2f5fd0"]), fact: "The United Kingdom is the political union of England, Wales, Scotland and Northern Ireland (Ordnance Survey).", words: [["union", "countries joined together"]] },
        { say: "Great Britain is England, Scotland and Wales and their islands. It leaves out Northern Ireland.", svg: tpCards("Great Britain", [["England", "In"], ["Wales", "In"], ["Scotland", "In"], ["N. Ireland", "Out"]], ["#17856b", "#17856b", "#17856b", "#c8432f"]), predict: P("Is Northern Ireland in Great Britain?", ["No", "Yes"], 0, "No."), fact: "Great Britain is England, Scotland and Wales and their islands, without Northern Ireland (Ordnance Survey).", words: [["Great Britain", "the island plus Wales and Scotland, no Northern Ireland"]] },
        { say: "The British Isles is a geographical term. It covers Great Britain, Ireland and about 5,000 smaller islands, so the Republic of Ireland is inside it.", svg: tpChain(["Great Britain", "Ireland", "And smaller islands"]), fact: "The British Isles are the islands of Great Britain and Ireland plus about 5,000 smaller islands (Ordnance Survey).", words: [["British Isles", "a geographical name for all the islands"]] },
        { say: "Another source says over 6,000 smaller islands. Two figures: 5,000 and 6,000. Counting islands is hard, so these are estimates.", svg: tpCards("Smaller islands", [["OS", "About 5,000"], ["Culture Trip", "Over 6,000"]], ["#2f5fd0", "#c8761f"]), fact: "Ordnance Survey says about 5,000 smaller islands; Culture Trip (secondary) says over 6,000.", words: [["estimate", "a careful guess using numbers"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("UK: Pia says the British Isles is a political union like the UK.", "Is Pia right?", "No, the British Isles is a geographical term", [["Yes, it is a country", "overclaim"], ["Yes, it is a kingdom", "overclaim"]], "Geographical.", "OS-UKGB"),
        CL("UK: Quinn says OS counts about 5,000 smaller islands and another source says over 6,000, so one must be made up.", "Is Quinn right?", "No, they are estimates and sources can differ", [["Yes, one is invented", "overclaim"], ["Yes, both are exact", "overclaim"]], "Estimates.", "CT-ISLES"),
        CL("UK: Rafi says Great Britain includes Northern Ireland.", "Is Rafi right?", "No, it leaves Northern Ireland out", [["Yes, it includes all four countries", "overclaim"], ["Yes, but not Wales", "overclaim"]], "Leaves it out.", "OS-UKGB")
      ] } }, [
        Q("Which name covers England, Scotland, Wales and Northern Ireland?", "The United Kingdom", [["Great Britain", "word-guess"], ["The British Isles", "word-guess"]], "UK.", "OS-UKGB"),
        Q("Which name leaves out Northern Ireland?", "Great Britain", [["The United Kingdom", "word-guess"], ["The four countries", "word-guess"]], "Great Britain.", "OS-UKGB"),
        Q("What kind of term is the British Isles?", "A geographical term", [["A political term", "word-guess"], ["A sports term", "word-guess"]], "Geographical.", "OS-UKGB"),
        Q("Does the British Isles include the Republic of Ireland?", "Yes", [["No", "false-certainty"], ["Only in winter", "false-certainty"]], "Yes.", "OS-UKGB"),
        Q("How many smaller islands does OS say are in the British Isles?", "About 5,000", [["About 500", "number-swap"], ["About 50,000", "number-swap"]], "5,000.", "OS-UKGB"),
        Q("What does union mean?", "Countries joined together", [["A big river", "word-guess"], ["A mountain range", "word-guess"]], "Joined.", "OS-UKGB", true)
      ]),
      lv(10, "imagine", "sail-around-the-uk", [
        { say: "Imagine sailing round the UK. Start on the south coast of England, in the English Channel.", svg: gkUKSVG("The Channel", 1), fact: "The English Channel separates the south coast of England from France (Oak National Academy).", words: [["sail", "to travel across water in a boat"]] },
        { say: "Turn north up the east side. You are now in the North Sea.", svg: gkUKSVG("The North Sea", 1), predict: P("Which sea is on the east side?", ["The North Sea", "The Irish Sea"], 0, "The North Sea."), fact: "The North Sea lies to the east of the UK (Oak National Academy).", words: [["coast", "where land meets the sea"]] },
        { say: "Round the top of Scotland and down the west you meet the Atlantic Ocean.", svg: gkUKSVG("The Atlantic", 1), fact: "The UK has the Atlantic Ocean to its west (Oak National Academy).", words: [["ocean", "a very large area of salt water"]] },
        { say: "Between Great Britain and Ireland is the Irish Sea. Sail south again to finish at the Channel.", svg: gkUKSVG("The Irish Sea", 1), fact: "The UK is separated from Ireland by the Irish Sea (Oak National Academy).", words: [["finish", "to reach the end"]] }
      ], { engine: "explain", cfg: { title: "Sail round the UK", hint: "Follow the coast.", cases: [
        { story: "UK: which waters do you sail through?", slots: [
          SL("You start in the...", "English Channel", [["Irish Sea", "place-swap"], ["North Sea", "place-swap"]], "Channel."),
          SL("Up the east side is the...", "North Sea", [["Irish Sea", "place-swap"], ["English Channel", "place-swap"]], "North Sea."),
          SL("On the west is the...", "Atlantic Ocean", [["Indian Ocean", "place-swap"], ["Arctic Ocean", "place-swap"]], "Atlantic."),
          SL("Between Great Britain and Ireland is the...", "Irish Sea", [["North Sea", "place-swap"], ["English Channel", "place-swap"]], "Irish Sea.")] },
        { story: "UK: what do you see on the way?", slots: [
          SL("The coast is where land meets the...", "sea", [["sky", "word-guess"], ["road", "word-guess"]], "Sea."),
          SL("The UK is surrounded by...", "water on all sides", [["land on all sides", "place-swap"], ["desert", "place-swap"]], "Water."),
          SL("The UK is a...", "maritime nation", [["desert nation", "word-guess"], ["mountain nation only", "word-guess"]], "Maritime."),
          SL("Across the Channel lies...", "France", [["Scotland", "place-swap"], ["Wales", "place-swap"]], "France.")] }
      ] } }, [
        Q("Which water is south of England?", "The English Channel", [["The North Sea", "place-swap"], ["The Irish Sea", "place-swap"]], "Channel.", "OAK-UK-SEAS"),
        Q("Which water is on the east side of the UK?", "The North Sea", [["The Irish Sea", "place-swap"], ["The English Channel", "place-swap"]], "North Sea.", "OAK-UK-MAP"),
        Q("Which ocean is west of the UK?", "The Atlantic Ocean", [["The Indian Ocean", "place-swap"], ["The Arctic Ocean", "place-swap"]], "Atlantic.", "OAK-UK-PLACE"),
        Q("Which sea lies between Great Britain and Ireland?", "The Irish Sea", [["The North Sea", "place-swap"], ["The English Channel", "place-swap"]], "Irish Sea.", "OAK-UK-SEAS"),
        Q("What lies across the English Channel?", "France", [["Wales", "place-swap"], ["Scotland", "place-swap"]], "France.", "OAK-UK-SEAS"),
        Q("What does coast mean?", "Where land meets the sea", [["The top of a mountain", "word-guess"], ["The middle of a field", "word-guess"]], "Land meets sea.", "OAK-UK-SEAS", true)
      ]),
      lv(11, "connect", "uk-links", [
        { say: "Link this stop to the earlier ones. The UK is a set of countries, and each has a capital city. Capitals are settlements.", svg: gkUKSVG("Countries and capitals", 2), fact: "Capitals: London, Cardiff, Edinburgh and Belfast (Oak National Academy).", words: [["connect", "to join together"]] },
        { say: "Rivers flow across it. The Severn is the longest and the Thames the largest flowing entirely in England.", svg: tpChain(["Severn: longest", "Thames: largest in England", "Rivers cross countries"]), predict: P("Which is the UK's longest river?", ["The Severn", "The Thames"], 0, "The Severn."), fact: "The longest river in the UK is the Severn (Oak National Academy).", words: [["flow", "to move along like water"]] },
        { say: "Mountains rise in each country. Ben Nevis in Scotland is the highest of all.", svg: tpBars("Highest mountains (m)", [["Ben Nevis", 1345, "#2f5fd0"], ["Snowdon", 1085, "#c8432f"], ["Scafell Pike", 978, "#17856b"]], 1500, " m"), fact: "Ben Nevis is officially 1,345 metres (Ordnance Survey).", words: [["rise", "to go up"]] },
        { say: "Ordnance Survey maps Great Britain. Use the grid and the key to find each place.", svg: tpChain(["OS map", "Grid reference", "Find the place"]), fact: "Ordnance Survey maps Great Britain (Ordnance Survey).", words: [["grid reference", "numbers that name a square on a map"]] }
      ], { engine: "predict", cfg: { title: "Joining the ideas", beats: [
        { say: "You want to find a capital city.", svg: gkUKSVG("Capitals", 2), reveal: tpChain(["Four countries", "Four capitals", "London, Cardiff, Edinburgh, Belfast"]), predict: P("How many capital cities does the UK's four countries have?", ["Four", "Two", "Ten"], 0, "Four.") },
        { say: "You want the longest river.", svg: tpChain(["Rivers", "Longest in the UK", "?"]), reveal: tpChain(["Rivers", "Longest in the UK", "The Severn"]), predict: P("Which river?", ["The Severn", "The Thames", "The Trent"], 0, "The Severn.") },
        { say: "You want the highest mountain.", svg: tpChain(["Mountains", "Highest in the UK", "?"]), reveal: tpChain(["Mountains", "Highest in the UK", "Ben Nevis"]), predict: P("Which mountain?", ["Ben Nevis", "Snowdon", "Scafell Pike"], 0, "Ben Nevis.") }
      ] } }, [
        Q("How many capital cities do the UK's four countries have, one each?", "Four", [["Two", "number-swap"], ["Seven", "number-swap"]], "Four.", "OAK-UK-CAPS"),
        Q("Which river is the longest in the UK?", "The Severn", [["The Thames", "person-swap"], ["The Trent", "person-swap"]], "Severn.", "OAK-UK-RIVERS"),
        Q("Which is the largest river flowing entirely in England?", "The Thames", [["The Severn", "person-swap"], ["The Ben Nevis", "word-guess"]], "Thames.", "OAK-UK-RIVERS"),
        Q("Which country has the UK's highest mountain?", "Scotland", [["Wales", "place-swap"], ["England", "place-swap"]], "Scotland.", "OS-NEVIS"),
        Q("What does Ordnance Survey map?", "Great Britain", [["Only the Atlantic Ocean", "place-swap"], ["Only Ireland", "place-swap"]], "Great Britain.", "OS-UKGB"),
        Q("What is a grid reference?", "Numbers that name a square on a map", [["A kind of river", "word-guess"], ["A type of coast", "word-guess"]], "Square on a map.", "OS-UKGB", true)
      ]),
      lv(12, "synthesise", "fixed-or-changes", [
        { say: "Some facts are fixed meanings. The UK is made up of four countries. Human features are built by people.", svg: tpChain(["Four countries", "Human = built", "Fixed meanings"]), fact: "The UK is made up of four countries (Oak National Academy); human features are made by people (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are measurements. Ben Nevis is 1,345 metres after a resurvey with better technology.", svg: tpCards("Measured", [["Ben Nevis", "1,345 m"], ["Snowdon", "1,085 m"]], ["#2f5fd0", "#c8432f"]), fact: "Ben Nevis was remeasured with more accurate technology and is officially 1,345 metres (Ordnance Survey).", words: [["measure", "to find out the size of something"]] },
        { say: "Some facts change in history. From 1801 to 1922 the UK also included all of Ireland. Today the Republic of Ireland is separate.", svg: tpChain(["1801 to 1922: all Ireland in the UK", "Today: Republic of Ireland separate", "Borders can change"]), fact: "From 1801 to 1922 the United Kingdom also included all of Ireland (Ordnance Survey).", words: [["border", "the line between two countries"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, measured or changing?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "chg", label: "Measured or changed over time" }],
        items: [{ id: "a", label: "The UK has four countries", icon: "paper", bin: "fix" }, { id: "b", label: "A human feature is made by people", icon: "paper", bin: "fix" }, { id: "c", label: "Great Britain leaves out Northern Ireland", icon: "paper", bin: "fix" }, { id: "d", label: "Ben Nevis is 1,345 metres", icon: "ruler", bin: "chg" }, { id: "e", label: "The UK once included all of Ireland", icon: "paper", bin: "chg" }, { id: "f", label: "There are about 5,000 smaller British Isles islands", icon: "beads", bin: "chg" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "The UK is made up of four countries", [["Ben Nevis is exactly 1,345 metres forever", "false-certainty"], ["The British Isles has exactly 5,000 smaller islands", "false-certainty"]], "Fixed.", "OAK-UK-CAPS"),
        Q("Which of these came from a measurement?", "Ben Nevis is 1,345 metres", [["The UK has four countries", "false-certainty"], ["Human features are built", "false-certainty"]], "Measured.", "OS-NEVIS"),
        Q("What was true from 1801 to 1922?", "The UK also included all of Ireland", [["The UK had no countries", "overclaim"], ["The UK was in Africa", "overclaim"]], "All Ireland.", "OS-UKGB"),
        Q("Why do sources give 5,000 and 6,000 smaller islands?", "Counting islands gives estimates that can differ", [["One source is always lying", "overclaim"], ["The islands move every day", "overclaim"]], "Estimates.", "CT-ISLES"),
        Q("Which names leave out the Republic of Ireland?", "United Kingdom and Great Britain", [["The British Isles", "word-guess"], ["Ireland", "word-guess"]], "UK and GB.", "OS-UKGB"),
        Q("What does fixed mean?", "Not changing", [["Very old", "word-guess"], ["Broken", "word-guess"]], "Not changing.", "OAK-UK-CAPS", true)
      ])
    ]
  });
})();
