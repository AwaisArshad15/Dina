// Geography G7: Europe including Russia. 12 levels. Prefix gz.

function gzEuropeSVG(cap, n) {
  let s = tpBg(cap, "#dfe9f3", "#eef3ec");
  const blob = '<polygon points="70,150 90,104 150,76 230,66 310,76 350,104 340,152 300,184 200,194 110,184" fill="#eadcc0" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
  const T = function (x, y, t, sz, extra) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="middle" style="font-size:' + (sz || 10) + 'px;' + (extra || "") + '">' + t + "</text>"; };
  const wet = "font-style:italic;fill:#2a6fb0";
  let g = "";
  if (n === 0) {
    g += '<g data-seq="0/2" data-rise="6" data-ms="560">' + blob + T(210, 130, "Europe", 13) + "</g>";
    g += '<g data-seq="1/2" data-rise="6" data-ms="560">' + T(210, 54, "Arctic Ocean (north)", 10, wet) + T(40, 128, "Atlantic Ocean", 10, wet) + T(40, 140, "(west)", 10, wet) +
      T(210, 206, "Mediterranean Sea (south)", 10, wet) + T(372, 126, "Asia", 11) + T(372, 138, "(east)", 10) +
      '<path d="M350 90 L350 160" stroke="' + INK + '" stroke-width="1.4" stroke-dasharray="4 3"/></g>';
  } else if (n === 1) {
    g += '<g data-seq="0/3" data-rise="6" data-ms="560">' + blob + '<circle cx="96" cy="112" r="4" fill="#c8432f"/>' + T(96, 102, "UK", 10) + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="560"><polygon points="262,76 310,76 350,104 340,152 290,152 272,112" fill="#e6c9c9" stroke="' + INK + '" stroke-width="1.2"/>' + T(310, 118, "West", 10) + T(310, 130, "Russia", 10) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + T(372, 126, "Asia", 11) + T(372, 138, "Russia too", 8) + '<path d="M350 90 L350 160" stroke="' + INK + '" stroke-width="1.4" stroke-dasharray="4 3"/>' + T(22, 204, "Rough sketch, not a map", 9, "text-anchor:start") + "</g>";
  } else if (n === 2) {
    g += '<g data-seq="0/3" data-rise="6" data-ms="560">' + blob + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="560"><polygon points="106,176 124,150 142,176" fill="#8a9a7a" stroke="' + INK + '" stroke-width="1.4"/>' + T(124, 143, "Pyrenees", 9) +
      '<polygon points="178,170 200,140 222,170" fill="#8a9a7a" stroke="' + INK + '" stroke-width="1.4"/>' + T(200, 133, "Alps", 9) +
      '<polygon points="306,172 322,148 338,172" fill="#8a9a7a" stroke="' + INK + '" stroke-width="1.4"/>' + T(316, 141, "Elbrus", 9) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560"><path d="M184 150 Q172 120 178 92" fill="none" stroke="#2a6fb0" stroke-width="2.4"/>' + T(150, 100, "Rhine", 9, wet) +
      '<path d="M216 122 Q256 116 284 148" fill="none" stroke="#2a6fb0" stroke-width="2.4"/>' + T(254, 110, "Danube", 9, wet) +
      '<path d="M290 82 Q336 98 340 132" fill="none" stroke="#2a6fb0" stroke-width="2.4"/>' + T(303, 112, "Volga", 9, wet) + T(22, 204, "Rough sketch, not a map", 9, "text-anchor:start") + "</g>";
  } else {
    g += '<g data-seq="0/3" data-rise="6" data-ms="560"><rect x="70" y="66" width="280" height="40" fill="#d6e7f2"/>' + T(210, 90, "Polar (far north)", 11) + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="560"><rect x="70" y="106" width="280" height="46" fill="#cfe0b8"/>' + T(210, 133, "Temperate (middle)", 11) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560"><rect x="70" y="152" width="280" height="40" fill="#f3d9a4"/>' + T(210, 176, "Mediterranean (south)", 11) + T(22, 204, "Bands are a sketch", 9, "text-anchor:start") + "</g>";
  }
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-EU-MAPS", text: "Oak National Academy, Using maps to locate the countries of Europe (Year 4): Europe extends from the Atlantic Ocean in the west to Asia in the east, and from the Arctic Circle in the north to the Mediterranean Sea in the south; atlas maps and a globe locate its countries; a common misconception to correct is that the UK is no longer in Europe (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/using-maps-to-locate-the-countries-of-europe" },
    { id: "OAK-EU-CLIM", text: "Oak National Academy, Weather and climate in Europe (Year 4): the climate in Europe is seasonal and very varied; southern areas around the Mediterranean are mild in winter and hot in summer and attract many tourists; climate and weather are not the same thing (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/weather-and-climate-in-europe" },
    { id: "OAK-EU-CITIES", text: "Oak National Academy, Major cities in Europe (Year 4): each European country has a capital city, the most important city and usually where the government works from; it is not always the biggest city; in the quiz Hungary has Budapest and Spain has Madrid as capitals; the Year 4 physical-features starter quiz gives Vienna for Austria (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/major-cities-in-europe" },
    { id: "OAK-EU-PHYS", text: "Oak National Academy, Physical features of countries in Europe (Year 4): atlas maps show the physical features of Europe; the Alps and the Pyrenees are major mountain ranges; the Volga, the Danube and the Rhine are major rivers; the Mediterranean Sea and the Atlantic Ocean both border Europe; Mount Elbrus is in Russia; physical features are natural (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/physical-features-of-countries-in-europe" },
    { id: "OAK-EU-HUM", text: "Oak National Academy, Human features of countries in Europe (Year 4): Europe has diverse human features such as cities, road and rail networks, types of farming and industry; about 80% of Europe's land has been changed by human activities; a lot of land is farmed because Europe has a diverse climate; mining is taking minerals from the ground and industry is building factories to make products (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/human-features-of-countries-in-europe" },
    { id: "OAK-EU-TOUR", text: "Oak National Academy, Tourism in Europe (Year 4): countries in Europe are popular tourist destinations for different reasons; the climate zones of Europe in the quiz are polar, temperate and Mediterranean, not desert or tropical; Venice's canals are in Italy (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/tourism-in-europe" },
    { id: "OAK-EU-Y6", text: "Oak National Academy, The role of geographers: focus on Europe (Year 6): Europe is the second smallest continent by area; Denmark and Moldova are in Europe; the Alps and Pyrenees are in Europe; the largest glacier in Europe is in Iceland (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-role-of-geographers-focus-on-europe" },
    { id: "OAK-RU", text: "Oak National Academy key stage 3 Russia unit (GIS lesson and Moscow lesson): Russia is the largest country in the world and is spread over Europe and Asia; Moscow is Russia's capital, in western Russia on the River Moskva; this is a key stage 3 source used for a younger child (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/gis-analysing-the-human-and-physical-geography-of-russia" },
    { id: "NG-EU", text: "National Geographic Education, Europe: Physical Geography: Europe is the second-smallest continent and extends from the island nation of Iceland in the west to the Ural Mountains of Russia in the east; the Alpine mountains include the Alps, Pyrenees, Apennines, Dinaric Alps, Balkans and Carpathians; the Volga has the largest watershed (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/europe-physical-geography/" },
    { id: "ENC-EU", text: "Encyclopedia.com, Europe (secondary source): the continent's eastern boundary is recognised as the Ural Mountains and Ural River; the highest point is Mount Elbrus at 5,633 metres; Europe's longest river is the Volga, almost 2,300 miles (3,700 kilometres), and the Danube is second longest; geographically Europe is a peninsula of Eurasia but is treated as a separate continent for its history and culture (checked 23 Dec 2026).", url: "https://www.encyclopedia.com/science/encyclopedias-almanacs-transcripts-and-maps/europe-2" },
    { id: "SCH-EU", text: "School knowledge organisers (St George's Derby academy and Harting CofE school; secondary sources): Mount Elbrus in Russia is 5,642 metres and the Volga is 3,530 km (checked 23 Dec 2026).", url: "https://www.stgeorgesderby.srscmat.co.uk/wp-content/uploads/sites/26/2022/01/new-geography-knowledge-organisers-cycle-3-and-4-uk-and-europe.pdf" },
    { id: "UNC-EU", text: "University of North Carolina Europe toolkit, What is Europe (secondary source): Europe's definition cuts some countries into two; Turkey has an Asian and a European side split by the Bosporus, and Russia is split by the Ural Mountains (checked 23 Dec 2026).", url: "https://europe.unc.edu/toolkits/chapter-1" },
    { id: "OS-NEVIS2", text: "Ordnance Survey: Ben Nevis is officially 1,345 metres after a resurvey (checked 23 Dec 2026).", url: "https://www.ordnancesurvey.co.uk/blog/britains-tallest-mountain-is-taller" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-europe", subject: "social", geo: true, year: 4, strand: "Geography: Europe including Russia", title: "Europe and Russia", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "locate-europe", [
        { say: "Europe is a continent. It reaches from the Atlantic Ocean in the west to Asia in the east.", svg: gzEuropeSVG("Europe's edges", 0), fact: "Europe extends from the Atlantic Ocean (west) to Asia (east) (Oak National Academy).", words: [["continent", "one of the seven huge land areas of Earth"]] },
        { say: "In the north it reaches the Arctic Circle. In the south it reaches the Mediterranean Sea.", svg: gzEuropeSVG("North and south", 0), predict: P("Which sea is on Europe's south side?", ["The Mediterranean Sea", "The Arctic Sea", "The Red Sea"], 0, "The Mediterranean."), fact: "Europe reaches the Arctic Circle in the north and the Mediterranean Sea in the south (Oak National Academy).", words: [["Mediterranean Sea", "the sea on Europe's south side"]] },
        { say: "The UK is part of Europe. It is an island country beside the mainland, still in the continent.", svg: gzEuropeSVG("The UK is in Europe", 1), predict: P("Is the UK in Europe?", ["Yes", "No"], 0, "Yes."), fact: "A common misconception is that the UK is no longer in Europe; it is still in the continent (Oak National Academy).", words: [["misconception", "an idea that is wrong"]] },
        { say: "Europe is the second smallest continent by area. It has many countries packed in.", svg: tpCards("Europe's size", [["2nd smallest", "Continent by area"], ["Many", "Countries"]], ["#2f5fd0", "#17856b"]), fact: "Europe is the second smallest continent by area (Oak National Academy; National Geographic Education).", words: [["area", "how much surface something covers"]] }
      ], { engine: "explain", cfg: { title: "Where is Europe?", hint: "Use the sketch.", cases: [
        { story: "Europe: what are its edges?", slots: [
          SL("In the west is the...", "Atlantic Ocean", [["Indian Ocean", "place-swap"], ["Pacific Ocean", "place-swap"]], "Atlantic."),
          SL("In the east is...", "Asia", [["Africa", "place-swap"], ["South America", "place-swap"]], "Asia."),
          SL("In the south is the...", "Mediterranean Sea", [["Arctic Ocean", "place-swap"], ["North Sea only", "place-swap"]], "Mediterranean."),
          SL("In the north it reaches the...", "Arctic Circle", [["Equator", "place-swap"], ["Tropic of Cancer", "place-swap"]], "Arctic Circle.")] },
        { story: "Europe: what is true about it?", slots: [
          SL("Europe is a...", "continent", [["country", "word-guess"], ["ocean", "word-guess"]], "Continent."),
          SL("The UK is...", "in Europe", [["outside Europe", "false-certainty"], ["in Asia", "false-certainty"]], "In Europe."),
          SL("By area Europe is the...", "second smallest continent", [["biggest continent", "false-certainty"], ["only continent", "false-certainty"]], "Second smallest."),
          SL("Europe has many...", "countries", [["deserts only", "false-certainty"], ["oceans", "word-guess"]], "Countries.")] }
      ] } }, [
        Q("What lies to the west of Europe?", "The Atlantic Ocean", [["Asia", "place-swap"], ["The Mediterranean Sea", "place-swap"]], "Atlantic.", "OAK-EU-MAPS"),
        Q("What lies to the east of Europe?", "Asia", [["The Atlantic Ocean", "place-swap"], ["Africa", "place-swap"]], "Asia.", "OAK-EU-MAPS"),
        Q("Which sea marks the south side of Europe?", "The Mediterranean Sea", [["The North Sea", "place-swap"], ["The Black Sea only", "place-swap"]], "Mediterranean.", "OAK-EU-MAPS"),
        Q("Is the UK in the continent of Europe?", "Yes", [["No", "false-certainty"], ["Only part of it", "false-certainty"]], "Yes.", "OAK-EU-MAPS"),
        Q("Where does Europe rank for size by area?", "Second smallest continent", [["Biggest continent", "false-certainty"], ["Third biggest continent", "false-certainty"]], "Second smallest.", "OAK-EU-Y6"),
        Q("What is a continent?", "One of the seven huge land areas of Earth", [["A small town", "word-guess"], ["A type of sea", "word-guess"]], "Huge land area.", "OAK-EU-MAPS", true)
      ]),
      lv(2, "observe", "european-capitals", [
        { say: "Every European country has a capital city. A capital is the most important city, usually where the government works.", svg: tpCards("Capital city", [["Most important", "City"], ["Government", "Works there"]], ["#c8432f", "#2f5fd0"]), fact: "Each European country has a capital city, the most important city, usually where the government works (Oak National Academy).", words: [["capital city", "the most important city of a country"]] },
        { say: "Spain's capital is Madrid. Hungary's capital is Budapest. Austria's capital is Vienna.", svg: tpCards("Three capitals", [["Spain", "Madrid"], ["Hungary", "Budapest"], ["Austria", "Vienna"]], ["#c8761f", "#17856b", "#8a4a9e"]), predict: P("What is the capital of Hungary?", ["Budapest", "Madrid", "Vienna"], 0, "Budapest."), fact: "Hungary: Budapest. Spain: Madrid. Austria: Vienna (Oak National Academy).", words: [["Madrid", "capital of Spain"], ["Budapest", "capital of Hungary"], ["Vienna", "capital of Austria"]] },
        { say: "The capital is not always the biggest city. It is chosen for different reasons.", svg: tpChain(["Capital", "Chosen for reasons", "Not always biggest"]), predict: P("Is the capital always the biggest city?", ["No", "Yes"], 0, "No."), fact: "A capital city is not always the country's largest city; capitals are chosen for various reasons (Oak National Academy).", words: [["largest", "biggest in size"]] },
        { say: "Some major European cities have global importance. Atlases and maps help you find them.", svg: gzEuropeSVG("Find cities on maps", 1), fact: "Some major cities in Europe have global importance (Oak National Academy).", words: [["global", "worldwide"]] }
      ], { engine: "explain", cfg: { title: "Match the capital", hint: "Country to capital.", cases: [
        { story: "Europe: which capital belongs to which country?", slots: [
          SL("Spain's capital is...", "Madrid", [["Vienna", "place-swap"], ["Budapest", "place-swap"]], "Madrid."),
          SL("Hungary's capital is...", "Budapest", [["Madrid", "place-swap"], ["Vienna", "place-swap"]], "Budapest."),
          SL("Austria's capital is...", "Vienna", [["Budapest", "place-swap"], ["Madrid", "place-swap"]], "Vienna."),
          SL("England's capital is...", "London", [["Madrid", "place-swap"], ["Vienna", "place-swap"]], "London.")] },
        { story: "Europe: what is a capital?", slots: [
          SL("A capital is usually where the...", "government works", [["farmers live", "word-guess"], ["rivers start", "word-guess"]], "Government."),
          SL("A capital is the country's most...", "important city", [["distant city", "word-guess"], ["crowded city", "word-guess"]], "Important."),
          SL("A capital is...", "not always the biggest city", [["always the biggest city", "false-certainty"], ["always on the coast", "false-certainty"]], "Not always biggest."),
          SL("Every European country has...", "a capital city", [["no capital", "false-certainty"], ["two capitals always", "false-certainty"]], "One capital.")] }
      ] } }, [
        Q("What is the capital of Spain?", "Madrid", [["Budapest", "place-swap"], ["Vienna", "place-swap"]], "Madrid.", "OAK-EU-CITIES"),
        Q("What is the capital of Hungary?", "Budapest", [["Madrid", "place-swap"], ["Vienna", "place-swap"]], "Budapest.", "OAK-EU-CITIES"),
        Q("What is the capital of Austria?", "Vienna", [["Madrid", "place-swap"], ["Budapest", "place-swap"]], "Vienna.", "OAK-EU-CITIES"),
        Q("What is a capital city?", "The most important city, usually where the government works", [["The biggest port", "word-guess"], ["The oldest village", "word-guess"]], "Most important.", "OAK-EU-CITIES"),
        Q("Is the capital city always the biggest city?", "No", [["Yes", "false-certainty"], ["Only in Europe", "false-certainty"]], "No.", "OAK-EU-CITIES"),
        Q("What does global mean?", "Worldwide", [["Very local", "word-guess"], ["Very old", "word-guess"]], "Worldwide.", "OAK-EU-CITIES", true)
      ]),
      lv(3, "infer", "mountains-and-rivers", [
        { say: "Europe has big mountain ranges. The Alps and the Pyrenees are two of them.", svg: gzEuropeSVG("Mountains and rivers", 2), fact: "The Alps and the Pyrenees are major mountain ranges in Europe (Oak National Academy).", words: [["mountain range", "a long chain of mountains"]] },
        { say: "It has big rivers too. The Volga, the Danube and the Rhine are major rivers.", svg: gzEuropeSVG("Rivers", 2), predict: P("Is the Danube a mountain range or a river?", ["A river", "A mountain range"], 0, "A river."), fact: "The Volga, the Danube and the Rhine are major rivers in Europe (Oak National Academy).", words: [["river", "a large natural stream of water"]] },
        { say: "Mount Elbrus is in Russia. The Mediterranean Sea and the Atlantic Ocean both border Europe.", svg: tpCards("More features", [["Elbrus", "In Russia"], ["Sea and ocean", "Both border Europe"]], ["#8a4a9e", "#2f5fd0"]), fact: "Mount Elbrus is in Russia; the Mediterranean Sea and Atlantic Ocean both border Europe (Oak National Academy).", words: [["border", "to lie along the edge of"]] },
        { say: "These are physical features. They are natural, not built by people.", svg: tpCards("Physical features", [["Mountains", "Natural"], ["Rivers", "Natural"], ["Seas", "Natural"]], ["#17856b", "#17856b", "#17856b"]), fact: "Physical features, like rivers and mountains, are natural (Oak National Academy).", words: [["physical feature", "something that occurs naturally"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Mountain range or river?", hint: "Which is it?",
        bins: [{ id: "m", label: "Mountain range" }, { id: "r", label: "River" }],
        items: [{ id: "a", label: "The Alps", icon: "block", bin: "m" }, { id: "b", label: "The Pyrenees", icon: "block", bin: "m" }, { id: "c", label: "The Volga", icon: "waves", bin: "r" }, { id: "d", label: "The Danube", icon: "waves", bin: "r" }, { id: "e", label: "The Rhine", icon: "waves", bin: "r" }] }, SORTCFG) }, [
        Q("Which of these is a mountain range in Europe?", "The Alps", [["The Rhine", "word-guess"], ["The Volga", "word-guess"]], "The Alps.", "OAK-EU-PHYS"),
        Q("Which of these is a river in Europe?", "The Danube", [["The Pyrenees", "word-guess"], ["The Alps", "word-guess"]], "Danube.", "OAK-EU-PHYS"),
        Q("In which country is Mount Elbrus?", "Russia", [["Spain", "place-swap"], ["Austria", "place-swap"]], "Russia.", "OAK-EU-PHYS"),
        Q("Which two ranges does Oak call major in Europe?", "The Alps and the Pyrenees", [["The Himalayas and the Alps", "place-swap"], ["The Rockies and the Pyrenees", "place-swap"]], "Alps and Pyrenees.", "OAK-EU-PHYS"),
        Q("Are mountains and rivers natural or built?", "Natural", [["Built by people", "word-guess"], ["Built by machines", "word-guess"]], "Natural.", "OAK-EU-PHYS"),
        Q("What does border mean?", "To lie along the edge of", [["To cross over the middle of", "word-guess"], ["To grow tall", "word-guess"]], "Along the edge.", "OAK-EU-PHYS", true)
      ]),
      lv(4, "evidence", "check-europe-claims", [
        { say: "Claim one: the UK is no longer in Europe. Oak lists this as a misconception.", svg: gzEuropeSVG("The UK in Europe", 1), fact: "Oak lists 'the UK is no longer in Europe' as a common misconception (Oak National Academy).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: Europe is the biggest continent. Oak and National Geographic say it is the second smallest.", svg: tpCards("Europe's size", [["Biggest?", "No"], ["Second smallest", "Yes"]], ["#c8432f", "#17856b"]), fact: "Europe is the second smallest continent (Oak National Academy; National Geographic Education).", words: [["evidence", "facts that show if something is true"]] },
        { say: "Claim three: the capital is always the biggest city. Oak says it is not always.", svg: tpChain(["Capital", "Chosen for reasons", "Not always biggest"]), fact: "The capital city is not always the country's largest city (Oak National Academy).", words: [["always", "every time"]] },
        { say: "Claim four: Europe has a desert and tropical climate zone. Oak's quiz lists polar, temperate and Mediterranean.", svg: gzEuropeSVG("Climate zones", 3), fact: "Europe's zones in Oak's quiz are polar, temperate and Mediterranean, not desert or tropical (Oak National Academy).", words: [["climate zone", "a large area with a similar climate"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Europe: Kai says the UK is no longer in Europe.", "Is Kai right?", "No, it is still in the continent", [["Yes, it moved to Asia", "overclaim"], ["Yes, it left the continent", "overclaim"]], "Still in Europe.", "OAK-EU-MAPS"),
        CL("Europe: Lea says Europe is the biggest continent.", "Is Lea right?", "No, it is the second smallest", [["Yes, it is the biggest", "overclaim"], ["Yes, it is the third biggest", "overclaim"]], "Second smallest.", "OAK-EU-Y6"),
        CL("Europe: Mo says a capital city is always the biggest city.", "Is Mo right?", "No, not always", [["Yes, always", "overclaim"], ["Yes, in every continent", "overclaim"]], "Not always.", "OAK-EU-CITIES")
      ] } }, [
        Q("Is the UK still in Europe?", "Yes", [["No", "false-certainty"], ["Only Scotland", "false-certainty"]], "Yes.", "OAK-EU-MAPS"),
        Q("Is Europe the biggest continent by area?", "No, it is the second smallest", [["Yes", "false-certainty"], ["Yes, it is the third biggest", "false-certainty"]], "Second smallest.", "OAK-EU-Y6"),
        Q("Is a capital always the biggest city?", "No", [["Yes", "false-certainty"], ["Yes, in Spain only", "false-certainty"]], "No.", "OAK-EU-CITIES"),
        Q("Which climate zone does Oak NOT list for Europe?", "Tropical", [["Polar", "word-guess"], ["Mediterranean", "word-guess"]], "Tropical.", "OAK-EU-TOUR"),
        Q("Which zone does Oak list for Europe?", "Temperate", [["Desert", "word-guess"], ["Tropical", "word-guess"]], "Temperate.", "OAK-EU-TOUR"),
        Q("What does evidence mean?", "Facts that show if something is true", [["A secret code", "word-guess"], ["A strong guess", "word-guess"]], "Facts.", "OAK-EU-MAPS", true)
      ]),
      lv(5, "explain", "europe-climate", [
        { say: "Europe's climate is seasonal and very varied. It changes from place to place.", svg: gzEuropeSVG("Climate bands", 3), fact: "The climate in Europe is seasonal and very varied (Oak National Academy).", words: [["seasonal", "changing through the year"]] },
        { say: "In the far north the climate is polar. In the middle it is temperate. In the south around the Mediterranean it is Mediterranean.", svg: gzEuropeSVG("Three zones", 3), predict: P("Which zone is around the Mediterranean?", ["Mediterranean", "Polar", "Desert"], 0, "Mediterranean."), fact: "Europe's climate zones in Oak's quiz are polar, temperate and Mediterranean (Oak National Academy).", words: [["temperate", "mild, without extreme heat or cold"]] },
        { say: "Southern areas around the Mediterranean are mild in winter and hot in summer. They attract many tourists.", svg: tpCards("Mediterranean", [["Winter", "Mild"], ["Summer", "Hot"]], ["#2f5fd0", "#c8761f"]), predict: P("What are Mediterranean summers like?", ["Hot", "Freezing", "Snowy"], 0, "Hot."), fact: "Mediterranean areas are mild in winter and hot in summer and attract many tourists (Oak National Academy).", words: [["tourist", "a person visiting a place for fun"]] },
        { say: "Weather and climate are not the same thing. Climate is the long-term pattern.", svg: tpChain(["Weather today", "Pattern over many years", "Climate"]), fact: "Oak notes that climate and weather are not the same thing (Oak National Academy).", words: [["climate", "the long-term pattern of weather"]] }
      ], { engine: "explain", cfg: { title: "Europe's climate", hint: "Three zones.", cases: [
        { story: "Europe: what is its climate like?", slots: [
          SL("Europe's climate is...", "seasonal and varied", [["the same everywhere", "false-certainty"], ["always hot", "false-certainty"]], "Varied."),
          SL("The far north is...", "polar", [["tropical", "word-guess"], ["desert", "word-guess"]], "Polar."),
          SL("The middle is...", "temperate", [["tropical", "word-guess"], ["polar", "word-guess"]], "Temperate."),
          SL("The south is...", "Mediterranean", [["polar", "word-guess"], ["rainforest", "word-guess"]], "Mediterranean.")] },
        { story: "Europe: why do tourists go south?", slots: [
          SL("Mediterranean winters are...", "mild", [["freezing", "word-guess"], ["endless", "word-guess"]], "Mild."),
          SL("Mediterranean summers are...", "hot", [["freezing", "word-guess"], ["snowy", "word-guess"]], "Hot."),
          SL("This attracts many...", "tourists", [["glaciers", "word-guess"], ["volcanoes", "word-guess"]], "Tourists."),
          SL("Weather and climate are...", "not the same thing", [["exactly the same", "false-certainty"], ["both just rain", "false-certainty"]], "Different.")] }
      ] } }, [
        Q("What is Europe's climate like overall?", "Seasonal and very varied", [["The same everywhere", "false-certainty"], ["Always hot", "false-certainty"]], "Varied.", "OAK-EU-CLIM"),
        Q("What are winters like around the Mediterranean?", "Mild", [["Freezing", "word-guess"], ["Always snowy", "overclaim"]], "Mild.", "OAK-EU-CLIM"),
        Q("What are summers like around the Mediterranean?", "Hot", [["Freezing", "word-guess"], ["Cool and wet", "word-guess"]], "Hot.", "OAK-EU-CLIM"),
        Q("Which climate zone is in Europe's far north?", "Polar", [["Tropical", "word-guess"], ["Desert", "word-guess"]], "Polar.", "OAK-EU-TOUR"),
        Q("Why do many tourists visit the Mediterranean?", "Mild winters and hot summers", [["Always snow", "word-guess"], ["No people live there", "false-certainty"]], "Mild and hot.", "OAK-EU-CLIM"),
        Q("What does seasonal mean?", "Changing through the year", [["Never changing", "word-guess"], ["Only in summer", "word-guess"]], "Changing through the year.", "OAK-EU-CLIM", true)
      ]),
      lv(6, "compare", "compare-europe", [
        { say: "The Volga is Europe's longest river. It runs through Russia into the Caspian Sea.", svg: tpCards("Longest river", [["Volga", "Europe's longest"], ["Danube", "Second longest"]], ["#2f5fd0", "#17856b"]), fact: "Europe's longest river is the Volga and the Danube is second longest (Encyclopedia.com, secondary).", words: [["longest", "greatest in length"]] },
        { say: "Mount Elbrus is the highest point in Europe, and it is in Russia.", svg: gzEuropeSVG("Elbrus", 2), predict: P("Which country is Mount Elbrus in?", ["Russia", "Spain", "Austria"], 0, "Russia."), fact: "Mount Elbrus, in Russia, is the highest point in Europe (Oak National Academy; Encyclopedia.com).", words: [["highest", "greatest in height"]] },
        { say: "The Volga also has the largest watershed in Europe, the land that drains into it.", svg: tpChain(["Rain on the land", "Flows to the Volga", "Largest watershed"]), fact: "The Volga has the largest watershed in Europe (National Geographic Education).", words: [["watershed", "land that drains into one river"]] },
        { say: "Compare with the UK. Ben Nevis is 1,345 metres. Mount Elbrus is thousands of metres higher.", svg: tpBars("Heights (m)", [["Ben Nevis", 1345, "#2f5fd0"], ["Elbrus", 5633, "#8a4a9e"]], 6000, " m"), fact: "Ben Nevis is 1,345 m (Ordnance Survey); Elbrus is 5,633 m (Encyclopedia.com, secondary).", words: [["compare", "to look at how things are alike or different"]] }
      ], { engine: "predict", cfg: { title: "Compare Europe", beats: [
        { say: "Which is Europe's longest river?", svg: tpChain(["Longest river", "?"]), reveal: tpChain(["Longest river", "The Volga"]), predict: P("Which?", ["The Volga", "The Danube", "The Rhine"], 0, "The Volga.") },
        { say: "Which country has Europe's highest point?", svg: tpChain(["Highest point", "?"]), reveal: tpChain(["Highest point", "Mount Elbrus, Russia"]), predict: P("Which country?", ["Russia", "Austria", "Spain"], 0, "Russia.") },
        { say: "Which is taller, Ben Nevis or Elbrus?", svg: tpBars("Heights (m)", [["Ben Nevis", 1345, "#2f5fd0"], ["Elbrus", 5633, "#8a4a9e"]], 6000, " m"), reveal: tpChain(["Elbrus is taller"]), predict: P("Which?", ["Elbrus", "Ben Nevis"], 0, "Elbrus.") }
      ] } }, [
        Q("Which is Europe's longest river?", "The Volga", [["The Danube", "person-swap"], ["The Rhine", "person-swap"]], "Volga.", "ENC-EU"),
        Q("Which is Europe's second longest river?", "The Danube", [["The Volga", "person-swap"], ["The Rhine", "person-swap"]], "Danube.", "ENC-EU"),
        Q("Where is Europe's highest point, Mount Elbrus?", "Russia", [["France", "place-swap"], ["Iceland", "place-swap"]], "Russia.", "OAK-EU-PHYS"),
        Q("Which river has Europe's largest watershed?", "The Volga", [["The Rhine", "person-swap"], ["The Danube", "person-swap"]], "Volga.", "NG-EU"),
        Q("Which is taller, Mount Elbrus or Ben Nevis?", "Mount Elbrus", [["Ben Nevis", "person-swap"], ["They are equal", "false-certainty"]], "Elbrus.", "OS-NEVIS2"),
        Q("What is a watershed?", "Land that drains into one river", [["A shed for boats", "word-guess"], ["A type of lake", "word-guess"]], "Drains to one river.", "NG-EU", true)
      ]),
      lv(7, "calculate", "europe-sums", [
        { say: "Mount Elbrus is 5,633 metres. Ben Nevis is 1,345 metres. 5,633 minus 1,345 is 4,288 metres.", svg: tpChain(["5,633", "minus 1,345", "4,288 m"]), predict: P("What is 5,633 minus 1,345?", ["4,288", "4,388", "4,298"], 0, "4,288."), fact: "Elbrus is 5,633 m (Encyclopedia.com, secondary); Ben Nevis 1,345 m (Ordnance Survey).", words: [["difference", "how much bigger one number is than another"]] },
        { say: "About 80% of Europe's land has been changed by people. 100 minus 80 is 20, so about 20% has not.", svg: tpChain(["100%", "minus 80%", "20%"]), predict: P("What is 100 minus 80?", ["20", "80", "10"], 0, "20."), fact: "About 80% of Europe's land has been changed by human activities (Oak National Academy).", words: [["percent", "parts in every hundred"]] },
        { say: "The Volga is almost 2,300 miles long. To the nearest hundred miles that is 2,300 miles. Round 3,700 km to the nearest thousand: 4,000 km.", svg: tpChain(["3,700 km", "Round to nearest 1,000", "4,000 km"]), predict: P("3,700 rounded to the nearest thousand?", ["4,000", "3,000", "3,700"], 0, "4,000."), fact: "The Volga runs almost 2,300 miles (3,700 kilometres) (Encyclopedia.com, secondary).", words: [["round", "to change a number to a simpler close one"]] },
        { say: "Add Volga's 3,700 km to the Danube? We have no sourced Danube length here, so we stop. Never guess a number.", svg: tpChain(["Need a source", "No source, no sum", "Stop"]), fact: "A sum needs numbers from a source; no sourced Danube length is used here.", words: [["source", "where a fact comes from"]] }
      ], { engine: "predict", cfg: { title: "Europe sums", beats: [
        { say: "How much taller is Elbrus than Ben Nevis?", svg: tpChain(["5,633 - 1,345", "?"]), reveal: tpChain(["5,633 - 1,345", "4,288 m"]), predict: P("How many metres?", ["4,288", "4,388", "4,298"], 0, "4,288.") },
        { say: "How much of Europe's land has not been changed by people?", svg: tpChain(["100 - 80", "?"]), reveal: tpChain(["100 - 80", "20 percent"]), predict: P("What percent?", ["20", "80", "10"], 0, "20.") },
        { say: "Round the Volga's 3,700 km to the nearest thousand.", svg: tpChain(["3,700", "?"]), reveal: tpChain(["3,700", "4,000 km"]), predict: P("Which?", ["4,000", "3,000", "3,800"], 0, "4,000.") }
      ] } }, [
        Q("What is 5,633 minus 1,345?", "4,288", [["4,388", "calc-slip"], ["4,298", "calc-slip"]], "4,288.", "ENC-EU"),
        Q("What is 100 minus 80?", "20", [["80", "calc-slip"], ["10", "calc-slip"]], "20.", "OAK-EU-HUM"),
        Q("What is 3,700 rounded to the nearest thousand?", "4,000", [["3,000", "calc-slip"], ["3,800", "calc-slip"]], "4,000.", "ENC-EU"),
        Q("About what percent of Europe's land has people changed?", "80%", [["8%", "number-swap"], ["18%", "number-swap"]], "80%.", "OAK-EU-HUM"),
        Q("How long is the Volga to the nearest hundred miles?", "2,300 miles", [["230 miles", "number-swap"], ["23,000 miles", "number-swap"]], "2,300.", "ENC-EU"),
        Q("What does percent mean?", "Parts in every hundred", [["Parts in every ten", "number-swap"], ["Parts in every thousand", "number-swap"]], "Per hundred.", "OAK-EU-HUM", true)
      ]),
      lv(8, "interpret", "human-or-physical-europe", [
        { say: "Europe has human features. They are cities, road and rail networks, types of farming and industry.", svg: tpCards("Human features", [["Cities", "Built"], ["Roads and rail", "Built"], ["Farms and industry", "Made"]], ["#c8761f", "#c8761f", "#c8761f"]), fact: "Europe has diverse human features: cities, road and rail networks, types of farming and industry (Oak National Academy).", words: [["human feature", "something people have made or built"]] },
        { say: "Mining takes minerals from the ground. Industry builds factories to make products. Transport systems connect places.", svg: tpCards("Land uses", [["Mining", "Minerals out"], ["Industry", "Factories"], ["Transport", "Roads, rail"]], ["#8a4a9e", "#c8432f", "#2f5fd0"]), predict: P("What does mining take from the ground?", ["Minerals", "Rivers", "Clouds"], 0, "Minerals."), fact: "Mining is extracting minerals; industry is factories making products; transport systems link places (Oak National Academy).", words: [["mining", "taking minerals out of the ground"], ["industry", "making things in factories"]] },
        { say: "A lot of land is farmed because Europe has a diverse climate. About 80% of the land has been changed by people.", svg: tpChain(["Diverse climate", "Lots of farming", "Land changed by people"]), fact: "A lot of Europe is farmed because it has a diverse climate (Oak National Academy).", words: [["farming", "growing crops or raising animals"]] },
        { say: "Physical features are natural. Human features are made by people. Maps show both.", svg: tpCards("Two kinds of map", [["Physical map", "Landscape, rivers"], ["Human map", "Borders, cities"]], ["#17856b", "#c8761f"]), fact: "Physical maps show landscape and rivers; human geography maps show borders, cities and towns (Oak National Academy).", words: [["map", "a drawing of a place from above"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Human or physical?", hint: "Built or natural?",
        bins: [{ id: "h", label: "Human feature" }, { id: "p", label: "Physical feature" }],
        items: [{ id: "a", label: "A railway network", icon: "block", bin: "h" }, { id: "b", label: "A factory", icon: "block", bin: "h" }, { id: "c", label: "The Alps", icon: "block", bin: "p" }, { id: "d", label: "The Danube", icon: "waves", bin: "p" }, { id: "e", label: "A mine", icon: "block", bin: "h" }, { id: "f", label: "The Mediterranean Sea", icon: "waves", bin: "p" }] }, SORTCFG) }, [
        Q("Which of these is a human feature of Europe?", "A road and rail network", [["The Alps", "word-guess"], ["The Danube", "word-guess"]], "Roads and rail.", "OAK-EU-HUM"),
        Q("What is mining?", "Taking minerals out of the ground", [["Building factories", "word-guess"], ["Growing wheat", "word-guess"]], "Minerals out.", "OAK-EU-HUM"),
        Q("What is industry?", "Building factories to make products", [["Digging up coal", "word-guess"], ["Sailing boats", "word-guess"]], "Factories.", "OAK-EU-HUM"),
        Q("Why is a lot of Europe's land farmed?", "Europe has a diverse climate", [["Farming is the only job", "false-certainty"], ["Europe has no cities", "false-certainty"]], "Diverse climate.", "OAK-EU-HUM"),
        Q("What does a physical map show?", "The landscape and rivers", [["Only country borders", "word-guess"], ["Only cities and towns", "word-guess"]], "Landscape and rivers.", "OAK-EU-PHYS"),
        Q("What does farming mean?", "Growing crops or raising animals", [["Making cars", "word-guess"], ["Selling tickets", "word-guess"]], "Crops or animals.", "OAK-EU-HUM", true)
      ]),
      lv(9, "distinguish", "why-europe-sources-differ", [
        { say: "Mount Elbrus is 5,633 metres in one source and 5,642 metres in school knowledge organisers.", svg: tpCards("Elbrus", [["Encyclopedia.com", "5,633 m"], ["School sheets", "5,642 m"]], ["#2f5fd0", "#c8761f"]), fact: "Elbrus: 5,633 m (Encyclopedia.com) or 5,642 m (school knowledge organisers), both secondary.", words: [["source", "where a fact comes from"]] },
        { say: "The Volga is almost 2,300 miles, about 3,700 km, in one source and 3,530 km in a school sheet. Rivers are hard to measure.", svg: tpCards("Volga", [["Encyclopedia.com", "About 3,700 km"], ["School sheet", "3,530 km"]], ["#2f5fd0", "#c8761f"]), predict: P("Do the two Volga figures match?", ["No, they differ", "Yes, exactly"], 0, "They differ."), fact: "Volga: about 3,700 km (Encyclopedia.com) or 3,530 km (a school sheet), both secondary.", words: [["measure", "to find the size of something"]] },
        { say: "Europe's edge with Asia is also a choice. Maps usually follow the Ural Mountains and the Ural River. Geographically Europe is a peninsula of Eurasia.", svg: gzEuropeSVG("An agreed edge", 1), fact: "Europe's eastern boundary is recognised as the Ural Mountains and Ural River; geographically it is a peninsula of Eurasia (Encyclopedia.com, secondary).", words: [["boundary", "a line where one area ends and another begins"]] },
        { say: "Russia and Turkey each sit on two continents, so where you draw the line changes the count of European countries.", svg: tpChain(["Russia: split by Urals", "Turkey: split by Bosporus", "Counts depend on the line"]), fact: "Turkey is split by the Bosporus and Russia by the Ural Mountains (University of North Carolina Europe toolkit, secondary).", words: [["continent", "one of the seven huge land areas"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Europe: Nia says two sources gave Elbrus as 5,633 m and 5,642 m, so one source is wrong.", "Is Nia right?", "Not necessarily, sources can measure or round differently", [["Yes, one is invented", "overclaim"], ["Yes, both are exact", "overclaim"]], "Sources differ.", "SCH-EU"),
        CL("Europe: Omar says the border of Europe and Asia is a clear natural wall.", "Is Omar right?", "No, it is an agreed boundary along mountains and a river", [["Yes, it is a sea", "overclaim"], ["Yes, it is a desert", "overclaim"]], "Agreed boundary.", "ENC-EU"),
        CL("Europe: Pip says all of Russia is in Europe.", "Is Pip right?", "No, Russia spreads over Europe and Asia", [["Yes, all of it", "overclaim"], ["Yes, but not Moscow", "overclaim"]], "Both continents.", "OAK-RU")
      ] } }, [
        Q("Which is Mount Elbrus's height in Encyclopedia.com?", "5,633 metres", [["5,642 metres", "number-swap"], ["1,345 metres", "number-swap"]], "5,633.", "ENC-EU"),
        Q("Which is Mount Elbrus's height on the school sheets?", "5,642 metres", [["5,633 metres", "number-swap"], ["4,288 metres", "number-swap"]], "5,642.", "SCH-EU"),
        Q("Which mountains help mark Europe's eastern edge?", "The Ural Mountains", [["The Alps", "place-swap"], ["The Pyrenees", "place-swap"]], "The Urals.", "ENC-EU"),
        Q("What is Europe geographically, by Encyclopedia.com?", "A peninsula of Eurasia", [["An island in the Atlantic", "place-swap"], ["A desert", "word-guess"]], "Peninsula of Eurasia.", "ENC-EU"),
        Q("Which sea divides Turkey into two sides at the Bosporus?", "The waterway called the Bosporus", [["The Alps", "place-swap"], ["The Rhine", "place-swap"]], "The Bosporus.", "UNC-EU"),
        Q("What does boundary mean?", "A line where one area ends and another begins", [["A tall mountain", "word-guess"], ["A river mouth", "word-guess"]], "Where areas end.", "ENC-EU", true)
      ]),
      lv(10, "imagine", "plan-a-european-trip", [
        { say: "Imagine planning a holiday in Europe. Countries are popular for different reasons.", svg: gzEuropeSVG("Where to go?", 1), fact: "Countries in Europe are popular tourist destinations for different reasons (Oak National Academy).", words: [["destination", "the place you are travelling to"]] },
        { say: "For warm weather, look at the Mediterranean south. It is mild in winter and hot in summer.", svg: gzEuropeSVG("Sunny south", 3), predict: P("Which area is hot in summer?", ["Around the Mediterranean", "The far north"], 0, "Mediterranean."), fact: "Southern areas around the Mediterranean are mild in winter and hot in summer (Oak National Academy).", words: [["mild", "not too cold"]] },
        { say: "For canals, visit Venice in Italy. For mountains, think of the Alps.", svg: tpCards("Sights", [["Venice", "Canals, Italy"], ["The Alps", "Mountains"]], ["#2f5fd0", "#8a4a9e"]), predict: P("Which country has Venice's canals?", ["Italy", "Spain", "Austria"], 0, "Italy."), fact: "Venice's canals are in Italy (Oak National Academy); the Alps are a major range (Oak National Academy).", words: [["canal", "a channel dug by people for boats"]] },
        { say: "For a big capital city, you could choose Madrid, Budapest or Vienna.", svg: tpCards("Capitals", [["Madrid", "Spain"], ["Budapest", "Hungary"], ["Vienna", "Austria"]], ["#c8761f", "#17856b", "#8a4a9e"]), fact: "Madrid is Spain's capital, Budapest Hungary's and Vienna Austria's (Oak National Academy).", words: [["plan", "to decide what you will do"]] }
      ], { engine: "explain", cfg: { title: "Plan a trip", hint: "Match want to place.", cases: [
        { story: "Europe: where should you go?", slots: [
          SL("For hot summers, go to the...", "Mediterranean south", [["Arctic north", "place-swap"], ["Polar coast", "place-swap"]], "Mediterranean."),
          SL("For canals, visit...", "Venice, Italy", [["Madrid, Spain", "place-swap"], ["Vienna, Austria", "place-swap"]], "Venice."),
          SL("For big mountains, think of the...", "Alps", [["Rhine", "word-guess"], ["Volga", "word-guess"]], "Alps."),
          SL("For Spain's capital, go to...", "Madrid", [["Budapest", "place-swap"], ["Vienna", "place-swap"]], "Madrid.")] },
        { story: "Europe: how do you choose?", slots: [
          SL("Countries attract visitors for...", "different reasons", [["one reason only", "false-certainty"], ["no reason", "false-certainty"]], "Different reasons."),
          SL("Mild means...", "not too cold", [["very hot", "word-guess"], ["frozen", "word-guess"]], "Not too cold."),
          SL("A canal is dug by...", "people", [["glaciers", "word-guess"], ["earthquakes", "word-guess"]], "People."),
          SL("A destination is where you are...", "travelling to", [["leaving from", "time-direction"], ["born in", "word-guess"]], "Travelling to.")] }
      ] } }, [
        Q("Why do countries in Europe attract tourists?", "For different reasons", [["For one reason only", "false-certainty"], ["For no reason", "false-certainty"]], "Different reasons.", "OAK-EU-TOUR"),
        Q("In which country are Venice's canals?", "Italy", [["Spain", "place-swap"], ["Hungary", "place-swap"]], "Italy.", "OAK-EU-TOUR"),
        Q("Where is it hot in summer in Europe?", "Around the Mediterranean", [["In the polar north", "place-swap"], ["On the Alps' peaks", "place-swap"]], "Mediterranean.", "OAK-EU-CLIM"),
        Q("Which capital belongs to Hungary?", "Budapest", [["Madrid", "place-swap"], ["Vienna", "place-swap"]], "Budapest.", "OAK-EU-CITIES"),
        Q("Which mountains are a major range in Europe?", "The Alps", [["The Andes", "place-swap"], ["The Rockies", "place-swap"]], "The Alps.", "OAK-EU-PHYS"),
        Q("What does destination mean?", "The place you are travelling to", [["The place you left", "time-direction"], ["A kind of ticket", "word-guess"]], "Where you are going.", "OAK-EU-TOUR", true)
      ]),
      lv(11, "connect", "russia-two-continents", [
        { say: "Russia is the largest country in the world. It is spread over Europe and Asia.", svg: gzEuropeSVG("Russia", 1), fact: "Russia is the largest country in the world and is spread over Europe and Asia (Oak National Academy).", words: [["largest country", "the country with the most land area"]] },
        { say: "Moscow is Russia's capital. It is in western Russia, on the River Moskva.", svg: tpChain(["Capital: Moscow", "Western Russia", "On the River Moskva"]), predict: P("What is Russia's capital?", ["Moscow", "Madrid", "Vienna"], 0, "Moscow."), fact: "Moscow is Russia's capital, in western Russia on the River Moskva (Oak National Academy).", words: [["Moscow", "capital of Russia"]] },
        { say: "Mount Elbrus is in Russia. The Volga flows through Russia into the Caspian Sea.", svg: gzEuropeSVG("Elbrus and the Volga", 2), fact: "Elbrus is in Russia (Oak National Academy); the Volga flows through Russia into the Caspian Sea (Encyclopedia.com, secondary).", words: [["flow", "to move along like water"]] },
        { say: "The Ural Mountains mark Europe's eastern edge. Russia lies on both sides.", svg: gzEuropeSVG("The Urals", 1), fact: "Europe extends to the Ural Mountains of Russia in the east (National Geographic Education).", words: [["Ural Mountains", "the range that marks Europe's eastern edge"]] }
      ], { engine: "explain", cfg: { title: "Joining Russia to Europe", hint: "Two continents.", cases: [
        { story: "Russia: where is it and what is in it?", slots: [
          SL("Russia is the world's...", "largest country", [["smallest country", "false-certainty"], ["only island country", "false-certainty"]], "Largest."),
          SL("Russia is in...", "both Europe and Asia", [["only Europe", "overclaim"], ["only Africa", "place-swap"]], "Both."),
          SL("Russia's capital is...", "Moscow", [["Madrid", "place-swap"], ["Budapest", "place-swap"]], "Moscow."),
          SL("Europe's highest point is in...", "Russia", [["Spain", "place-swap"], ["Austria", "place-swap"]], "Russia.")] },
        { story: "Russia: what joins it to Europe's map?", slots: [
          SL("The Volga flows into the...", "Caspian Sea", [["North Sea", "place-swap"], ["Irish Sea", "place-swap"]], "Caspian."),
          SL("Moscow stands on the River...", "Moskva", [["Rhine", "place-swap"], ["Danube", "place-swap"]], "Moskva."),
          SL("Europe's eastern edge is the...", "Ural Mountains", [["Alps", "place-swap"], ["Pyrenees", "place-swap"]], "Urals."),
          SL("Moscow lies in the...", "west of Russia", [["far east of Russia", "place-swap"], ["north of Spain", "place-swap"]], "West.")] }
      ] } }, [
        Q("What is the largest country in the world, by Oak's key stage 3 lesson?", "Russia", [["Spain", "place-swap"], ["Hungary", "place-swap"]], "Russia.", "OAK-RU"),
        Q("Which continents is Russia spread over?", "Europe and Asia", [["Europe and Africa", "place-swap"], ["Asia and Australia", "place-swap"]], "Europe and Asia.", "OAK-RU"),
        Q("What is the capital of Russia?", "Moscow", [["Vienna", "place-swap"], ["Madrid", "place-swap"]], "Moscow.", "OAK-RU"),
        Q("Moscow lies on which river?", "The River Moskva", [["The Danube", "place-swap"], ["The Rhine", "place-swap"]], "Moskva.", "OAK-RU"),
        Q("Which range marks Europe's eastern edge?", "The Ural Mountains", [["The Alps", "place-swap"], ["The Pyrenees", "place-swap"]], "Urals.", "NG-EU"),
        Q("What does flow mean for a river?", "To move along like water", [["To stay still", "word-guess"], ["To climb a hill", "word-guess"]], "Moves along.", "ENC-EU", true)
      ]),
      lv(12, "synthesise", "fixed-measured-agreed", [
        { say: "Some facts are fixed meanings. A capital city is the most important city, usually where the government works.", svg: tpChain(["Capital = important city", "Government works there", "Fixed meaning"]), fact: "A capital is the most important city, usually where the government works (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are measured. Elbrus is 5,633 or 5,642 metres. The Volga is about 3,700 or 3,530 km.", svg: tpCards("Measured", [["Elbrus", "5,633 or 5,642 m"], ["Volga", "3,700 or 3,530 km"]], ["#2f5fd0", "#8a4a9e"]), fact: "Elbrus and Volga figures differ between secondary sources (Encyclopedia.com; school sheets).", words: [["measured", "found by using a ruler or tool"]] },
        { say: "Some facts are agreed lines. The edge between Europe and Asia follows the Ural Mountains and Ural River because people agreed it.", svg: gzEuropeSVG("An agreed edge", 1), fact: "Europe's eastern boundary is recognised as the Ural Mountains and Ural River (Encyclopedia.com, secondary).", words: [["agreed", "decided together by people"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, measured or agreed?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "oth", label: "Measured or agreed" }],
        items: [{ id: "a", label: "A capital is where the government works", icon: "paper", bin: "fix" }, { id: "b", label: "Mining takes minerals out of the ground", icon: "paper", bin: "fix" }, { id: "c", label: "Elbrus is about 5,600 metres high", icon: "ruler", bin: "oth" }, { id: "d", label: "The Volga is about 3,700 km long", icon: "ruler", bin: "oth" }, { id: "e", label: "Europe ends at the Ural Mountains", icon: "paper", bin: "oth" }, { id: "f", label: "About 80% of land is changed by people", icon: "beads", bin: "oth" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "A capital city is the most important city of a country", [["Elbrus is exactly 5,633 metres forever", "false-certainty"], ["The Volga is exactly 3,700 km", "false-certainty"]], "Fixed meaning.", "OAK-EU-CITIES"),
        Q("Which of these depends on measuring?", "The height of Mount Elbrus", [["What a capital is", "false-certainty"], ["What mining means", "false-certainty"]], "Measured.", "ENC-EU"),
        Q("Which of these is an agreed line?", "Europe's eastern edge at the Urals", [["The Mediterranean's size", "word-guess"], ["The height of the Alps", "word-guess"]], "Agreed.", "ENC-EU"),
        Q("Why do sources give different Volga lengths?", "Rivers are hard to measure and sources can differ", [["One source always lies", "overclaim"], ["The river changes every minute", "overclaim"]], "Hard to measure.", "SCH-EU"),
        Q("Which continent edge does the Ural River help mark?", "Europe and Asia", [["Europe and Africa", "place-swap"], ["Asia and Australia", "place-swap"]], "Europe and Asia.", "ENC-EU"),
        Q("What does fixed mean?", "Not changing", [["Very old", "word-guess"], ["Broken", "word-guess"]], "Not changing.", "OAK-EU-CITIES", true)
      ])
    ]
  });
})();
