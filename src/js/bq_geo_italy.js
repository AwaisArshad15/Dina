// Geography G16: A region of a European country, northern Italy. 12 levels. Prefix gp.

function gpItalySVG(cap, n) {
  let s = tpBg(cap, "#e6eef5", "#eef3ec");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  const ST = 'stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
  const peak = function (x, y, w, h) { return '<polygon points="' + (x - w / 2) + "," + y + " " + x + "," + (y - h) + " " + (x + w / 2) + "," + y + '" fill="#9aa3ad" ' + ST + '/><polygon points="' + (x - w / 8) + "," + (y - h * 0.72) + " " + x + "," + (y - h) + " " + (x + w / 8) + "," + (y - h * 0.72) + '" fill="#fbfbf4"/>'; };
  const dot = function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + c + '" ' + ST + "/>"; };
  if (n === 1) {
    // north to south sketch: mountains, foothills, plain, coast
    const ground = '<path d="M20,160 L20,120 L60,92 L100,120 L140,138 L200,146 L300,148 L340,148 L380,150 L380,160 Z" fill="#e7f1df" ' + ST + "/>";
    const sea = '<rect x="340" y="148" width="40" height="12" fill="#bcd6ee"/>';
    const peaks = peak(54, 112, 52, 42) + peak(92, 118, 40, 28);
    let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + ground + sea + peaks + T(60, 176, "Alps", 11) + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + dot(118, 128, "#8a4a9e") + T(118, 118, "Village", 10) + dot(176, 142, "#2f5fd0") + T(176, 134, "Town", 10) + dot(270, 146, "#c8432f") + T(270, 138, "City", 10) + T(148, 176, "Foothills", 11) + T(250, 176, "Po plain", 11) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560"><path d="M160,150 Q220,142 280,150 T340,150" fill="none" stroke="#2f5fd0" stroke-width="3"/>' + T(360, 176, "Sea", 11) + T(250, 160, "River Po", 9) + "</g>";
    return s + g + kCap(cap);
  }
  const plain = '<rect x="64" y="90" width="276" height="52" rx="8" fill="#e7f1df" ' + ST + "/>";
  const sea = '<rect x="340" y="76" width="44" height="86" fill="#bcd6ee" ' + ST + "/>" + T(362, 120, "Adriatic", 9);
  const alps = peak(90, 82, 34, 30) + peak(124, 78, 38, 34) + peak(160, 80, 36, 30) + peak(210, 76, 40, 32) + peak(262, 74, 40, 30) + peak(308, 80, 34, 28);
  const lake = '<ellipse cx="216" cy="100" rx="9" ry="6" fill="#8bb8e0" ' + ST + "/>";
  const po = '<path d="M84,124 Q130,114 170,124 T250,126 T326,122" fill="none" stroke="#2f5fd0" stroke-width="3"/>';
  let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + plain + sea + alps + T(44, 66, "Alps", 11) + "</g>";
  g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + lake + po + T(230, 103, "Lake Garda", 9, "start") + T(150, 140, "River Po", 9) + "</g>";
  g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + dot(140, 108, "#c8432f") + T(140, 102, "Milan", 9) + dot(190, 104, "#2f5fd0") + T(180, 116, "Brescia", 9) + dot(262, 85, "#8a4a9e") + T(270, 86, "Ortisei", 9, "start") + dot(318, 112, "#c8432f") + T(318, 106, "Venice", 9) + T(200, 172, "Sketch, not to scale", 9) + "</g>";
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-EUR", text: "National Curriculum in England, geography, key stage 2: pupils understand similarities and differences through the study of a region in a European country; locational knowledge includes using maps to focus on Europe (checked 23 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" },
    { id: "OAK-LOC", text: "Oak National Academy, Location and transport (Year 4): Italy is in southern Europe and borders Switzerland, France, Austria and Slovenia; digital mapping tools can locate Italy and northern Italy's main features; travel investigations compare route, distance and time (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/location-and-transport" },
    { id: "OAK-FEAT", text: "Oak National Academy, Geographical features in northern Italy (Year 4): northern Italy has physical features (mountains, rivers, climate and vegetation belts) and human features (cities, road and rail networks, farming, industry); Italy is sometimes called the boot because of its shape; four countries border Italy; Lake Garda, the River Po and the Dolomites are physical features; Milan and Rome are in Italy while Birmingham and Manchester are in the UK (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks2/units/europe-what-is-it-like-to-live-in-northern-italy/lessons/geographical-features-in-northern-italy" },
    { id: "OAK-VIL", text: "Oak National Academy, Village life in northern Italy (Year 4): villages in northern Italy have different climates, architecture and culture, so they are not all the same; the River Po is used for hydroelectricity, water for farming and transport; Mont Blanc is the highest mountain in the Alps; settlements can be connected by railways; a map key explains a map and symbols show information (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/village-life-in-northern-italy" },
    { id: "OAK-TOWN", text: "Oak National Academy, A town in northern Italy (Year 4): different sources of information can be used to investigate a place; digital mapping tools can show buildings and land use; there may be many reasons to like living in a place; to investigate is to carefully study facts and data to find an answer; Brescia is a town in northern Italy near the Dolomites, with cafes, restaurants and a warm climate; climate is the average weather over 30 years (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/a-town-in-northern-italy" },
    { id: "OAK-VEN", text: "Oak National Academy, Venice, a popular tourist destination (Year 4): Venice is a city in north east Italy on 118 islands separated by canals; Ortisei is a village, Brescia a town and Venice a city; northern Italy's climate differs from southern Italy's because it is further from the equator and has mountain ranges; walking tours are one way to manage tourism (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/venice-a-popular-tourist-destination" },
    { id: "OAK-CMP", text: "Oak National Academy, Comparing northern Italy with my UK region (Year 4): comparing two places gives both similarities and differences; the River Po, the Dolomites and Lake Garda are physical features of northern Italy (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/comparing-northern-italy-with-my-uk-region" },
    { id: "RGS-REG", text: "Royal Geographical Society, The Mediterranean lesson four, Zoom in on Italy: lesson questions include what a region is, why a country might be divided into regions and what the differences between Italian regions are; city factsheets include Milan, Venice and Aosta (checked 23 Dec 2026).", url: "https://www.rgs.org/schools/resources-for-schools/the-mediterranean/zoom-in-on-italy-a-country-of-cities-and-regions" },
    { id: "ISTAT", text: "ISTAT, the Italian national statistics institute, Territory: the longest river is the Po at 652 km; Italy has 20 regions (checked 23 Dec 2026).", url: "https://www.istat.it/it/files//2015/09/1-Territory.pdf" },
    { id: "WA-ITALY", text: "WorldAtlas (secondary): the Po is about 652 km and crosses Italy's largest lowland, the Po Valley; Italy has 15 regions and 5 autonomous regions (checked 23 Dec 2026, secondary source).", url: "https://www.worldatlas.com/webimage/countrys/europe/italy/itlandst.htm" },
    { id: "DEA-NORTH", text: "De Agostini Scuola, Ti presento l'Italia (secondary, Italian school publisher): northern Italy consists of 8 regions: Aosta Valley, Piedmont, Liguria, Lombardy, Trentino-Alto Adige, Veneto, Friuli-Venezia Giulia and Emilia-Romagna (checked 23 Dec 2026, secondary source).", url: "https://blog.geografia.deascuola.it/uploads/2026/01/Ti-presento-lItalia-Inglese.pdf" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-italy", subject: "social", geo: true, year: 5, strand: "Geography: A region of a European country", title: "Northern Italy", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "where-is-northern-italy", [
        { say: "Italy is in southern Europe. Four countries border it: Switzerland, France, Austria and Slovenia.", svg: gpItalySVG("Northern Italy", 0), fact: "Italy is in southern Europe and borders Switzerland, France, Austria and Slovenia (Oak National Academy).", words: [["border", "the line between two countries"], ["region", "a part of a country"]] },
        { say: "Italy is sometimes called the boot because of its shape. Northern Italy is the top part, below the Alps.", svg: tpCards("Italy", [["Shape", "Like a boot"], ["North", "The top part"]], ["#17856b", "#2f5fd0"]), predict: P("Italy is sometimes called...", ["The boot", "The welly"], 0, "The boot."), fact: "Italy is sometimes called the boot because of its shape (Oak National Academy).", words: [["peninsula", "land with sea on three sides"]] },
        { say: "Geography studies a region in a European country to see similarities and differences with where we live.", svg: tpCards("A region study", [["Study", "One region"], ["Compare", "With our own"]], ["#8a4a9e", "#c8761f"]), fact: "Pupils study a region in a European country to understand similarities and differences (National Curriculum).", words: [["compare", "to look at how things are alike and different"]] },
        { say: "Digital maps can help us find Italy and its main features, and compare route, distance and time to travel there.", svg: tpChain(["Route", "Distance", "Time"]), fact: "Digital mapping tools can locate northern Italy; travel investigations compare route, distance and time (Oak National Academy).", words: [["route", "the way you travel from one place to another"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Italy or the UK?", hint: "Which country is it in?",
        bins: [{ id: "i", label: "Italy" }, { id: "u", label: "UK" }],
        items: [{ id: "a", label: "Milan", icon: "home", bin: "i" }, { id: "b", label: "Turin", icon: "home", bin: "i" }, { id: "c", label: "Rome", icon: "home", bin: "i" }, { id: "d", label: "Birmingham", icon: "home", bin: "u" }, { id: "e", label: "Manchester", icon: "home", bin: "u" }, { id: "f", label: "London", icon: "home", bin: "u" }] }, SORTCFG) }, [
        Q("In which part of Europe is Italy?", "Southern Europe", [["Northern Europe", "place-swap"], ["Eastern Asia", "place-swap"]], "Southern Europe.", "OAK-LOC"),
        Q("How many countries border Italy?", "4", [["1", "number-swap"], ["10", "number-swap"]], "Four.", "OAK-FEAT"),
        Q("Which country borders Italy?", "Switzerland", [["Spain", "place-swap"], ["Poland", "place-swap"]], "Switzerland.", "OAK-LOC"),
        Q("What is Italy sometimes called because of its shape?", "The boot", [["The shoe", "word-guess"], ["The welly", "word-guess"]], "The boot.", "OAK-FEAT"),
        Q("Which of these cities is in the UK?", "Manchester", [["Milan", "place-swap"], ["Turin", "place-swap"]], "Manchester.", "OAK-FEAT"),
        Q("What does region mean?", "A part of a country", [["A kind of boat", "word-guess"], ["A type of food", "word-guess"]], "Part of a country.", "RGS-REG", true)
      ]),
      lv(2, "observe", "physical-or-human-italy", [
        { say: "Northern Italy has physical features made by nature: mountains, rivers, climate and vegetation belts.", svg: gpItalySVG("Physical features", 0), fact: "Northern Italy has a diverse range of physical features: mountains, rivers, climate and vegetation belts (Oak National Academy).", words: [["physical feature", "something in a place made by nature"]] },
        { say: "The Dolomites, the River Po and Lake Garda are physical features.", svg: tpCards("Physical", [["Mountains", "The Dolomites"], ["Water", "River Po, Lake Garda"]], ["#17856b", "#2f5fd0"]), predict: P("Which is a physical feature?", ["Lake Garda", "Venice"], 0, "Lake Garda."), fact: "The River Po, the Dolomites and Lake Garda are physical features of northern Italy (Oak National Academy).", words: [["Dolomites", "a mountain range in northern Italy"]] },
        { say: "It also has human features made by people: cities, road and rail networks, farming and industry.", svg: tpCards("Human", [["Cities", "Milan, Venice"], ["Networks", "Roads and rail"]], ["#c8432f", "#8a4a9e"]), fact: "Northern Italy has human features: cities, road and rail networks, farming and industry (Oak National Academy).", words: [["human feature", "something in a place made by people"]] },
        { say: "Venice is a human feature. It is a city, not a physical feature of nature.", svg: tpChain(["Venice", "A city", "Human feature"]), fact: "A starter quiz in Oak lists the River Po, the Dolomites and Lake Garda as physical features, and not Venice (Oak National Academy).", words: [["city", "a very large settlement"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Physical or human?", hint: "Made by nature, or by people?",
        bins: [{ id: "p", label: "Physical" }, { id: "h", label: "Human" }],
        items: [{ id: "a", label: "The Dolomites", icon: "block", bin: "p" }, { id: "b", label: "River Po", icon: "waves", bin: "p" }, { id: "c", label: "Lake Garda", icon: "waves", bin: "p" }, { id: "d", label: "Venice", icon: "home", bin: "h" }, { id: "e", label: "Milan", icon: "home", bin: "h" }, { id: "f", label: "A railway", icon: "ruler", bin: "h" }] }, SORTCFG) }, [
        Q("Which is a physical feature of northern Italy?", "Lake Garda", [["Venice", "word-guess"], ["Milan", "word-guess"]], "Lake Garda.", "OAK-CMP"),
        Q("Which is a river in northern Italy?", "The Po", [["The Nile", "place-swap"], ["The Thames", "place-swap"]], "The Po.", "OAK-VEN"),
        Q("Which is a human feature?", "A railway", [["A mountain", "word-guess"], ["A lake", "word-guess"]], "A railway.", "OAK-FEAT"),
        Q("Which is a mountain range in northern Italy?", "The Dolomites", [["The Himalayas", "place-swap"], ["The Andes", "place-swap"]], "Dolomites.", "OAK-TOWN"),
        Q("What does human feature mean?", "Something in a place made by people", [["Something made by nature", "word-guess"], ["Something very old", "word-guess"]], "Made by people.", "OAK-FEAT"),
        Q("What does physical feature mean?", "Something in a place made by nature", [["Something made by a factory", "word-guess"], ["Something very new", "word-guess"]], "Made by nature.", "OAK-FEAT", true)
      ]),
      lv(3, "infer", "why-north-differs", [
        { say: "Northern Italy has a different climate from southern Italy. Climate is the average weather over 30 years.", svg: tpCards("Climate", [["North", "Different"], ["South", "Different"]], ["#2f5fd0", "#c8761f"]), fact: "Climate is the average weather of a place over 30 years (Oak National Academy).", words: [["climate", "the average weather of a place over 30 years"]] },
        { say: "One reason is distance. The north is further away from the equator.", svg: tpChain(["Equator", "Further north", "Different climate"]), predict: P("Why is the north's climate different?", ["Further from the equator", "It has beautiful buildings"], 0, "Further from the equator."), fact: "Northern Italy's climate differs from the south's because it is further from the equator (Oak National Academy).", words: [["equator", "the imaginary line around the middle of the Earth"]] },
        { say: "A second reason is mountains. There are mountain ranges, such as the Alps.", svg: gpItalySVG("Mountain ranges", 0), fact: "Northern Italy's climate also differs because there are mountain ranges (Oak National Academy).", words: [["mountain range", "a long line of mountains"]] },
        { say: "The River Po is useful too. It gives hydroelectricity, water for farming and a way to transport goods.", svg: tpCards("River Po", [["Power", "Hydroelectricity"], ["Farming", "Water for crops"]], ["#2f5fd0", "#17856b"]), fact: "The River Po can be used for hydroelectricity, water for farming and transport (Oak National Academy).", words: [["hydroelectricity", "electricity made using the power of moving water"]] }
      ], { engine: "explain", cfg: { title: "Why the north differs", hint: "Distance and mountains.", cases: [
        { story: "Northern Italy: climate causes.", slots: [
          SL("Climate is the average weather over...", "30 years", [["one day", "number-swap"], ["one week", "number-swap"]], "30 years."),
          SL("The north is further from the...", "equator", [["sea", "word-guess"], ["Moon", "word-guess"]], "Equator."),
          SL("Mountain ranges also change the...", "climate", [["language", "word-guess"], ["clock", "word-guess"]], "Climate."),
          SL("So north and south Italy have...", "different climates", [["the same climate", "false-certainty"], ["no climate", "false-certainty"]], "Different climates.")] },
        { story: "Northern Italy: the River Po.", slots: [
          SL("The Po gives electricity from moving...", "water", [["rock", "word-guess"], ["wind", "word-guess"]], "Water."),
          SL("Farmers use the Po for...", "water for crops", [["music", "word-guess"], ["snow", "word-guess"]], "Water for crops."),
          SL("Boats use it for...", "transport", [["tourism only", "false-certainty"], ["nothing", "false-certainty"]], "Transport."),
          SL("The river is a physical...", "feature", [["city", "word-guess"], ["railway", "word-guess"]], "Feature.")] }
      ] } }, [
        Q("What is climate?", "The average weather of a place over 30 years", [["The weather today", "word-guess"], ["The weather tomorrow", "word-guess"]], "Thirty years.", "OAK-TOWN"),
        Q("Why does northern Italy's climate differ from the south's?", "It is further from the equator and has mountain ranges", [["It has beautiful buildings", "false-certainty"], ["It has more cars", "false-certainty"]], "Equator and mountains.", "OAK-VEN"),
        Q("Which is the highest mountain in the Alps?", "Mont Blanc", [["Mount Everest", "place-swap"], ["Scafell Pike", "place-swap"]], "Mont Blanc.", "OAK-VIL"),
        Q("How can the River Po be used?", "Hydroelectricity, water for farming and transport", [["Only for tourism", "false-certainty"], ["Only for sport", "false-certainty"]], "Three uses.", "OAK-VIL"),
        Q("What does hydroelectricity mean?", "Electricity made using moving water", [["Electricity made from coal", "word-guess"], ["Electricity made from wind", "word-guess"]], "Moving water.", "OAK-VIL"),
        Q("What does equator mean?", "The imaginary line around the middle of the Earth", [["A mountain top", "word-guess"], ["A kind of river", "word-guess"]], "Middle line.", "OAK-VEN", true)
      ]),
      lv(4, "evidence", "check-italy-claims", [
        { say: "Claim one: all villages in northern Italy are the same. Oak says they have different climates, architecture and culture.", svg: tpCards("Check", [["Claim", "All the same"], ["Oak says", "They differ"]], ["#c8432f", "#17856b"]), fact: "Villages in northern Italy have different climates, architecture and culture (Oak National Academy).", words: [["architecture", "the style and design of buildings"]] },
        { say: "Claim two: Italy has only one neighbour. Four countries border it.", svg: tpCards("Borders", [["Claim", "One neighbour"], ["Evidence", "Four countries"]], ["#c8432f", "#17856b"]), fact: "Four countries border Italy (Oak National Academy).", words: [["neighbour", "a country next to another"]] },
        { say: "Claim three: Venice is a physical feature. It is a city on 118 islands.", svg: tpChain(["Venice", "A city", "118 islands and canals"]), fact: "Venice is a city in north east Italy on 118 islands separated by canals (Oak National Academy).", words: [["canal", "a made channel for water"]] },
        { say: "Claim four: northern and southern Italy have the same climate. They do not.", svg: tpChain(["North", "Different climate", "South"]), fact: "Northern Italy has a different climate from southern Italy (Oak National Academy).", words: [["evidence", "facts that show something is true"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Northern Italy: Ana says all villages there are the same.", "Is Ana right?", "No, they differ in climate, buildings and culture", [["Yes, identical", "overclaim"], ["Yes, same weather", "overclaim"]], "They differ.", "OAK-VIL"),
        CL("Northern Italy: Ben says Venice is a physical feature.", "Is Ben right?", "No, Venice is a human feature, a city", [["Yes, it is a mountain", "overclaim"], ["Yes, it is a river", "overclaim"]], "Human feature.", "OAK-CMP"),
        CL("Northern Italy: Cleo says Italy has one bordering country.", "Is Cleo right?", "No, four countries border Italy", [["Yes, only France", "overclaim"], ["Yes, only Spain", "overclaim"]], "Four.", "OAK-FEAT")
      ] } }, [
        Q("Are all villages in northern Italy the same?", "No", [["Yes", "false-certainty"], ["Yes, all identical", "false-certainty"]], "No.", "OAK-VIL"),
        Q("Is Venice a physical feature?", "No, it is a city", [["Yes", "false-certainty"], ["Yes, it is a mountain", "false-certainty"]], "A city.", "OAK-CMP"),
        Q("How many islands is Venice on?", "118", [["8", "number-swap"], ["1,180", "number-swap"]], "118.", "OAK-VEN"),
        Q("Do north and south Italy have the same climate?", "No", [["Yes", "false-certainty"], ["Yes, exactly", "false-certainty"]], "No.", "OAK-VEN"),
        Q("What does architecture mean?", "The style and design of buildings", [["The flow of a river", "word-guess"], ["The height of mountains", "word-guess"]], "Building style.", "OAK-VIL"),
        Q("What is a canal?", "A made channel for water", [["A natural mountain", "word-guess"], ["A kind of train", "word-guess"]], "Made channel.", "OAK-VEN", true)
      ]),
      lv(5, "explain", "investigate-a-place", [
        { say: "To investigate a place, carefully study facts and data to find an answer.", svg: tpChain(["Ask a question", "Study facts", "Find an answer"]), fact: "To investigate is to carefully study the facts and data to find an answer or form a conclusion (Oak National Academy).", words: [["investigate", "to study facts carefully to find an answer"]] },
        { say: "Use different sources: maps, atlases, information books and websites. Digital maps show buildings and land use.", svg: tpCards("Sources", [["Maps", "Atlases, digital maps"], ["Reading", "Books, websites"]], ["#2f5fd0", "#8a4a9e"]), predict: P("Which can show buildings and land use?", ["Digital mapping tools", "A tin of paint"], 0, "Digital mapping."), fact: "Digital mapping tools can be used to investigate buildings and land use (Oak National Academy).", words: [["source", "where information comes from"]] },
        { say: "Brescia is a town near the Dolomites with cafes, restaurants and a warm climate. These are reasons someone might like to live there.", svg: tpCards("Brescia", [["Town", "Near the Dolomites"], ["Good", "Cafes, warm climate"]], ["#17856b", "#c8761f"]), fact: "Brescia is a town in northern Italy near the Dolomites, with cafes and restaurants and a warm climate (Oak National Academy).", words: [["locality", "a small area or neighbourhood"]] },
        { say: "Different people like different things. There may be many reasons to like a place.", svg: tpChain(["Different people", "Different reasons", "Same place"]), fact: "There may be many different reasons why someone would like to live in a particular locality (Oak National Academy).", words: [["reason", "why something happens or is chosen"]] }
      ], { engine: "explain", cfg: { title: "Investigate a town", hint: "Sources and reasons.", cases: [
        { story: "Northern Italy: how to investigate.", slots: [
          SL("To investigate is to study facts...", "carefully", [["never", "word-guess"], ["noisily", "word-guess"]], "Carefully."),
          SL("We use different...", "sources", [["colours", "word-guess"], ["songs", "word-guess"]], "Sources."),
          SL("Digital maps can show buildings and...", "land use", [["the weather tomorrow", "false-certainty"], ["people's names", "false-certainty"]], "Land use."),
          SL("Then we find an...", "answer", [["echo", "word-guess"], ["island", "word-guess"]], "Answer.")] },
        { story: "Northern Italy: Brescia and reasons.", slots: [
          SL("Brescia is a...", "town", [["village", "word-guess"], ["city", "word-guess"]], "Town."),
          SL("It is near the...", "Dolomites", [["Andes", "place-swap"], ["Nile", "place-swap"]], "Dolomites."),
          SL("It has cafes, restaurants and a warm...", "climate", [["snowfall", "false-certainty"], ["desert", "false-certainty"]], "Climate."),
          SL("Reasons to live somewhere can be...", "many and different", [["always the same", "false-certainty"], ["only one", "false-certainty"]], "Many.")] }
      ] } }, [
        Q("What does it mean to investigate?", "To study facts carefully to find an answer", [["To guess quickly", "word-guess"], ["To ignore facts", "word-guess"]], "Study facts.", "OAK-TOWN"),
        Q("Which tool can show buildings and land use?", "Digital mapping tools", [["A thermometer", "material-guess"], ["A calculator", "material-guess"]], "Digital maps.", "OAK-TOWN"),
        Q("Which is a town in northern Italy?", "Brescia", [["Venice", "place-swap"], ["Milan", "place-swap"]], "Brescia.", "OAK-TOWN"),
        Q("Which mountain range is Brescia near?", "The Dolomites", [["The Andes", "place-swap"], ["The Himalayas", "place-swap"]], "Dolomites.", "OAK-TOWN"),
        Q("Is there only one reason to like living in a place?", "No, there may be many", [["Yes, only one", "false-certainty"], ["Yes, always the weather", "false-certainty"]], "Many reasons.", "OAK-TOWN"),
        Q("What does locality mean?", "A small area or neighbourhood", [["A whole continent", "word-guess"], ["A kind of food", "word-guess"]], "Small area.", "OAK-TOWN", true)
      ]),
      lv(6, "compare", "village-town-city", [
        { say: "Settlements come in different sizes. Ortisei is a village, Brescia is a town and Venice is a city.", svg: gpItalySVG("Village, town, city", 1), fact: "Ortisei is a village, Brescia a town and Venice a city (Oak National Academy).", words: [["settlement", "a place where people live"]] },
        { say: "Villages are smaller than towns. Towns are smaller than cities.", svg: tpChain(["Village", "Town", "City"]), predict: P("Which is the largest?", ["City", "Village"], 0, "City."), fact: "The Oak lesson lists a village, a town and a city as three types of settlement (Oak National Academy).", words: [["larger", "bigger in size"]] },
        { say: "Settlements are connected. Railways connect different settlements in northern Italy.", svg: tpCards("Connected", [["Railways", "Link settlements"], ["Roads", "Link settlements"]], ["#2f5fd0", "#8a4a9e"]), fact: "Different settlements in northern Italy can be connected by railways (Oak National Academy).", words: [["connected", "joined together"]] },
        { say: "Compare with the UK. Both have cities, towns and villages. There are similarities and differences.", svg: tpCards("Compare", [["Alike", "Cities, towns, villages"], ["Different", "Climate, culture"]], ["#17856b", "#c8761f"]), fact: "Comparing two places gives both similarities and differences (Oak National Academy).", words: [["similarity", "a way two things are alike"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Which settlement size?", hint: "Smaller place, or bigger place?",
        bins: [{ id: "v", label: "Village" }, { id: "c", label: "City" }],
        items: [{ id: "a", label: "Ortisei", icon: "home", bin: "v" }, { id: "b", label: "A small group of homes in the Alps", icon: "home", bin: "v" }, { id: "c", label: "A quiet mountain community", icon: "home", bin: "v" }, { id: "d", label: "Venice", icon: "home", bin: "c" }, { id: "e", label: "Milan", icon: "home", bin: "c" }, { id: "f", label: "A very large settlement with many people", icon: "home", bin: "c" }] }, SORTCFG) }, [
        Q("Which of these is a village in northern Italy?", "Ortisei", [["Venice", "place-swap"], ["Brescia", "place-swap"]], "Ortisei.", "OAK-VEN"),
        Q("Which is a city in northern Italy?", "Venice", [["Ortisei", "place-swap"], ["Brescia", "place-swap"]], "Venice.", "OAK-VEN"),
        Q("Which is a town?", "Brescia", [["Venice", "place-swap"], ["Ortisei", "place-swap"]], "Brescia.", "OAK-VEN"),
        Q("What can connect settlements in northern Italy?", "Railways", [["Rainbows", "false-certainty"], ["Snowflakes", "false-certainty"]], "Railways.", "OAK-VIL"),
        Q("When we compare two places, what do we find?", "Both similarities and differences", [["Only similarities", "overclaim"], ["Only differences", "overclaim"]], "Both.", "OAK-CMP"),
        Q("What does settlement mean?", "A place where people live", [["A kind of mountain", "word-guess"], ["A type of weather", "word-guess"]], "Where people live.", "OAK-VEN", true)
      ]),
      lv(7, "calculate", "italy-sums", [
        { say: "Italy has 20 regions according to ISTAT, Italy's statistics institute. One publisher groups 8 of them as northern Italy. How many are not in the north?", svg: tpChain(["20 - 8", "= ?"]), predict: P("What is 20 - 8?", ["12", "28", "160"], 0, "12."), fact: "Italy has 20 regions (ISTAT); one publisher counts 8 in northern Italy (De Agostini, secondary).", words: [["total", "all of them added together"]] },
        { say: "The Po is 652 km long. Round it to the nearest 10 km.", svg: tpChain(["652", "rounds to", "650"]), predict: P("652 rounded to the nearest 10 is...", ["650", "660", "600"], 0, "650."), fact: "The Po is the longest river in Italy at 652 km (ISTAT).", words: [["round", "to change a number to the nearest ten or hundred"]] },
        { say: "Venice is on 118 islands. Round that to the nearest 10.", svg: tpChain(["118", "rounds to", "120"]), fact: "Venice is a city on 118 islands separated by canals (Oak National Academy).", words: [["nearest", "closest"]] },
        { say: "Four countries border Italy. Two of them are Switzerland and France. How many others are there?", svg: tpChain(["4 - 2", "= ?"]), fact: "Italy borders Switzerland, France, Austria and Slovenia (Oak National Academy).", words: [["difference", "what is left after taking away"]] }
      ], { engine: "predict", cfg: { title: "Italy sums", beats: [
        { say: "Italy has 20 regions and 8 are in the north. How many are not?", svg: tpChain(["20 - 8", "?"]), reveal: tpChain(["20 - 8", "12 regions"]), predict: P("How many?", ["12", "28", "160"], 0, "12.") },
        { say: "The Po is 652 km. Round to the nearest 10.", svg: tpChain(["652", "?"]), reveal: tpChain(["652", "650 km"]), predict: P("What is it?", ["650", "660", "600"], 0, "650.") },
        { say: "Four countries border Italy. Two are named. How many are left?", svg: tpChain(["4 - 2", "?"]), reveal: tpChain(["4 - 2", "2 countries"]), predict: P("How many?", ["2", "6", "8"], 0, "2.") }
      ] } }, [
        Q("What is 20 minus 8?", "12", [["28", "calc-slip"], ["160", "calc-slip"]], "12.", "ISTAT"),
        Q("What is 652 rounded to the nearest 10?", "650", [["660", "calc-slip"], ["600", "calc-slip"]], "650.", "ISTAT"),
        Q("What is 118 rounded to the nearest 10?", "120", [["110", "calc-slip"], ["100", "calc-slip"]], "120.", "OAK-VEN"),
        Q("What is 4 minus 2?", "2", [["6", "calc-slip"], ["8", "calc-slip"]], "2.", "OAK-FEAT"),
        Q("How many regions does Italy have according to ISTAT?", "20", [["2", "number-swap"], ["200", "number-swap"]], "20.", "ISTAT"),
        Q("What does round mean for a number?", "To change it to the nearest ten or hundred", [["To make it bigger always", "word-guess"], ["To draw a circle", "word-guess"]], "Nearest ten.", "ISTAT", true)
      ]),
      lv(8, "interpret", "read-the-map", [
        { say: "A map key explains a map. Symbols show information on a map.", svg: tpCards("Map tools", [["Key", "Explains the map"], ["Symbol", "Shows information"]], ["#2f5fd0", "#8a4a9e"]), fact: "A key helps us to understand information on a map; symbols show information on a map (Oak National Academy).", words: [["key", "a list that explains the symbols on a map"], ["symbol", "a sign that stands for something"]] },
        { say: "On a map, look for physical features: mountains, rivers and vegetation belts.", svg: gpItalySVG("Physical clues", 0), predict: P("Which is a physical clue on a map?", ["A river", "A railway"], 0, "A river."), fact: "Northern Italy has mountains, rivers, climate and vegetation belts (Oak National Academy).", words: [["vegetation belt", "a wide band where similar plants grow"]] },
        { say: "Then look for human features: cities, road and rail lines, farms and industry.", svg: tpCards("Human clues", [["Cities", "Large settlements"], ["Networks", "Roads and rail"]], ["#c8432f", "#2f5fd0"]), fact: "Human features include cities, road and rail networks, farming and industry (Oak National Academy).", words: [["network", "a set of linked lines or routes"]] },
        { say: "Use maps together with atlases, information books and websites to get the full picture.", svg: tpChain(["Map", "Atlas", "Book or website"]), fact: "Other sources such as atlases, information books and websites could also be used (Oak National Academy).", words: [["atlas", "a book of maps"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Map clues", hint: "Physical or human?",
        bins: [{ id: "p", label: "Physical clue" }, { id: "h", label: "Human clue" }],
        items: [{ id: "a", label: "Mountains", icon: "block", bin: "p" }, { id: "b", label: "Rivers", icon: "waves", bin: "p" }, { id: "c", label: "Vegetation belts", icon: "paper", bin: "p" }, { id: "d", label: "Cities", icon: "home", bin: "h" }, { id: "e", label: "Road and rail lines", icon: "ruler", bin: "h" }, { id: "f", label: "Farming and industry", icon: "pen", bin: "h" }] }, SORTCFG) }, [
        Q("What does a map key do?", "Helps us understand information on a map", [["Tells the weather", "word-guess"], ["Opens the map", "word-guess"]], "Explains the map.", "OAK-VIL"),
        Q("What do symbols show?", "Information on a map", [["Only colours", "word-guess"], ["Only the title", "word-guess"]], "Information.", "OAK-VIL"),
        Q("Which is a physical feature?", "Mountains", [["Cities", "word-guess"], ["Farming", "word-guess"]], "Mountains.", "OAK-FEAT"),
        Q("Which map clue is a human feature?", "Road and rail networks", [["Rivers", "word-guess"], ["Vegetation belts", "word-guess"]], "Roads and rail.", "OAK-FEAT"),
        Q("What is an atlas?", "A book of maps", [["A kind of river", "word-guess"], ["A type of boat", "word-guess"]], "A book of maps.", "OAK-FEAT"),
        Q("What is a network?", "A set of linked lines or routes", [["A single mountain", "word-guess"], ["A kind of food", "word-guess"]], "Linked routes.", "OAK-FEAT", true)
      ]),
      lv(9, "distinguish", "why-italy-sources-differ", [
        { say: "Sources can count the same thing in different words. ISTAT says Italy has 20 regions. WorldAtlas says 15 regions and 5 autonomous regions. Both add up to 20.", svg: tpCards("Counting", [["ISTAT", "20 regions"], ["WorldAtlas", "15 + 5"]], ["#2f5fd0", "#c8761f"]), fact: "ISTAT counts 20 regions; WorldAtlas says 15 regions and 5 autonomous regions (secondary).", words: [["autonomous", "having some power to govern itself"]] },
        { say: "Which regions count as northern Italy is a choice. One Italian school publisher lists eight.", svg: tpCards("Grouping", [["One publisher", "8 northern regions"], ["Another source", "May group differently"]], ["#8a4a9e", "#17856b"]), predict: P("Is there one official list of northern regions in these sources?", ["No, it depends on who groups them", "Yes, always eight"], 0, "Depends on the grouping."), fact: "One school publisher says northern Italy consists of 8 regions (De Agostini, secondary).", words: [["group", "to put things together by a rule"]] },
        { say: "Two sources agree on the Po. ISTAT and WorldAtlas both say 652 km. When sources agree, we can trust a fact more.", svg: tpCards("Agree", [["ISTAT", "652 km"], ["WorldAtlas", "About 652 km"]], ["#17856b", "#2f5fd0"]), fact: "The Po is 652 km according to ISTAT, and about 652 km according to WorldAtlas (secondary).", words: [["agree", "to say the same thing"]] },
        { say: "Local sources are valuable. ISTAT is Italy's own statistics institute, so it is a close source for Italian numbers.", svg: tpChain(["Close source", "Italian numbers", "Check others too"]), fact: "ISTAT is the Italian national statistics institute (ISTAT).", words: [["official", "from a body in charge of something"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Northern Italy: Dev says every source gives the same number of regions in the same words.", "Is Dev right?", "No, one says 20 and another says 15 plus 5 autonomous", [["Yes, always identical", "overclaim"], ["Yes, always 15", "overclaim"]], "Different words.", "WA-ITALY"),
        CL("Northern Italy: Eve says there is one official list of northern regions in these sources.", "Is Eve right?", "No, the grouping depends on who is counting", [["Yes, always eight", "overclaim"], ["Yes, always six", "overclaim"]], "A grouping.", "DEA-NORTH"),
        CL("Northern Italy: Fin says two sources giving 652 km are no help.", "Is Fin right?", "No, agreement makes the fact more reliable", [["Yes, agreement means nothing", "overclaim"], ["Yes, they copied", "overclaim"]], "Agreement helps.", "ISTAT")
      ] } }, [
        Q("How many regions does ISTAT say Italy has?", "20", [["15", "number-swap"], ["8", "number-swap"]], "20.", "ISTAT"),
        Q("What does WorldAtlas say?", "15 regions and 5 autonomous regions", [["20 regions and no others", "false-certainty"], ["8 regions", "false-certainty"]], "15 plus 5.", "WA-ITALY"),
        Q("How many regions does one publisher group as northern Italy?", "8", [["20", "number-swap"], ["15", "number-swap"]], "Eight.", "DEA-NORTH"),
        Q("How long is the Po according to ISTAT?", "652 km", [["52 km", "number-swap"], ["6,520 km", "number-swap"]], "652 km.", "ISTAT"),
        Q("Why is agreement between sources useful?", "It makes a fact more reliable", [["It makes a fact smaller", "false-certainty"], ["It hides a fact", "false-certainty"]], "More reliable.", "ISTAT"),
        Q("What does autonomous mean?", "Having some power to govern itself", [["Very large", "word-guess"], ["Very cold", "word-guess"]], "Self-governing.", "WA-ITALY", true)
      ]),
      lv(10, "imagine", "a-trip-north", [
        { say: "Imagine a trip. First you plan the route, distance and time from home to northern Italy.", svg: tpChain(["Route", "Distance", "Time"]), fact: "Travel investigations compare route, distance and time (Oak National Academy).", words: [["journey", "a trip from one place to another"]] },
        { say: "In the Alps you visit a village such as Ortisei. It is small and near high mountains.", svg: gpItalySVG("Alps village", 1), predict: P("Ortisei is which kind of settlement?", ["A village", "A city"], 0, "A village."), fact: "Ortisei is a village (Oak National Academy).", words: [["village", "a small settlement"]] },
        { say: "You travel by railway to a town, then a city. Brescia is a town. Venice is a city built on 118 islands.", svg: tpChain(["Village", "Town: Brescia", "City: Venice"]), fact: "Brescia is a town and Venice is a city on 118 islands (Oak National Academy).", words: [["tourist", "a person who travels for fun"]] },
        { say: "In Venice many tourists visit. One way to help is to offer walking tours instead of using motor boats as taxis.", svg: tpCards("Tourism", [["Helpful", "Walking tours"], ["Not helpful", "Getting rid of recycling"]], ["#17856b", "#c8432f"]), fact: "An Oak quiz says offering walking tours is one way to help manage tourism in Venice (Oak National Academy).", words: [["tourism", "the business of visitors travelling for fun"]] }
      ], { engine: "explain", cfg: { title: "A trip north", hint: "Village, town, city.", cases: [
        { story: "Northern Italy: planning a trip.", slots: [
          SL("We compare the route, distance and...", "time", [["colour", "word-guess"], ["sound", "word-guess"]], "Time."),
          SL("In the Alps we visit the village of...", "Ortisei", [["Venice", "place-swap"], ["Milan", "place-swap"]], "Ortisei."),
          SL("We can connect settlements by...", "railway", [["rainbow", "word-guess"], ["echo", "word-guess"]], "Railway."),
          SL("Brescia is a...", "town", [["village", "word-guess"], ["lake", "word-guess"]], "Town.")] },
        { story: "Northern Italy: a busy city.", slots: [
          SL("Venice is a city on 118...", "islands", [["mountains", "word-guess"], ["roads", "word-guess"]], "Islands."),
          SL("The islands are separated by...", "canals", [["deserts", "word-guess"], ["forests", "word-guess"]], "Canals."),
          SL("Many visitors are...", "tourists", [["farmers", "word-guess"], ["rivers", "word-guess"]], "Tourists."),
          SL("One way to help is to offer walking...", "tours", [["jets", "word-guess"], ["bans", "word-guess"]], "Tours.")] }
      ] } }, [
        Q("What do we compare when planning travel?", "Route, distance and time", [["Colour, taste and smell", "false-certainty"], ["Age, size and name", "false-certainty"]], "Route, distance, time.", "OAK-LOC"),
        Q("Which is a village?", "Ortisei", [["Venice", "place-swap"], ["Milan", "place-swap"]], "Ortisei.", "OAK-VEN"),
        Q("What is Venice built on?", "118 islands", [["One mountain", "place-swap"], ["A desert", "place-swap"]], "118 islands.", "OAK-VEN"),
        Q("What separates Venice's islands?", "Canals", [["Roads", "word-guess"], ["Forests", "word-guess"]], "Canals.", "OAK-VEN"),
        Q("Which helps manage tourism in Venice?", "Offering walking tours", [["Getting rid of recycling bins", "false-certainty"], ["Using motor boats as taxis", "false-certainty"]], "Walking tours.", "OAK-VEN"),
        Q("What does tourism mean?", "The business of visitors travelling for fun", [["The study of rocks", "word-guess"], ["The growing of crops", "word-guess"]], "Visitors.", "OAK-VEN", true)
      ]),
      lv(11, "connect", "italy-joined-up", [
        { say: "Northern Italy links to mountains. The Alps are mountains like those studied in Europe, and Mont Blanc is the highest in the Alps.", svg: gpItalySVG("Mountains", 0), fact: "Mont Blanc is the highest mountain in the Alps (Oak National Academy).", words: [["connect", "to join ideas together"]] },
        { say: "It links to climate. Distance from the equator and mountain ranges help shape it.", svg: tpChain(["Distance from equator", "Mountains", "Climate"]), predict: P("What helps shape northern Italy's climate?", ["Equator distance and mountains", "Beautiful buildings"], 0, "Equator distance and mountains."), fact: "Northern Italy's climate differs because it is further from the equator and has mountain ranges (Oak National Academy).", words: [["shape", "to help make something the way it is"]] },
        { say: "It links to rivers and farming. The River Po gives water for farming, power and transport.", svg: tpCards("River links", [["Farming", "Water for crops"], ["Power", "Hydroelectricity"]], ["#17856b", "#2f5fd0"]), fact: "The River Po is used for hydroelectricity, water for farming and transport (Oak National Academy).", words: [["farming", "growing crops or keeping animals"]] },
        { say: "And it links to settlements and tourism. Villages, towns and cities are connected by railways, and Venice welcomes many tourists.", svg: tpChain(["Village", "Town", "City"]), fact: "Settlements can be connected by railways (Oak National Academy); Venice is a popular tourist destination (Oak National Academy).", words: [["interconnected", "linked together in many ways"]] }
      ], { engine: "explain", cfg: { title: "Joining northern Italy", hint: "Mountains, rivers, settlements.", cases: [
        { story: "Northern Italy: physical links.", slots: [
          SL("The highest Alpine mountain is Mont...", "Blanc", [["Everest", "place-swap"], ["Snowdon", "place-swap"]], "Mont Blanc."),
          SL("The climate is shaped by distance from the equator and...", "mountains", [["bakeries", "false-certainty"], ["cars", "false-certainty"]], "Mountains."),
          SL("The Po gives water for...", "farming", [["snowball fights", "false-certainty"], ["singing", "false-certainty"]], "Farming."),
          SL("The Po also gives...", "hydroelectricity", [["gold", "false-certainty"], ["salt", "false-certainty"]], "Hydroelectricity.")] },
        { story: "Northern Italy: human links.", slots: [
          SL("Settlements are linked by...", "railways", [["mountains only", "false-certainty"], ["rainbows", "false-certainty"]], "Railways."),
          SL("Venice is a popular...", "tourist destination", [["farm", "word-guess"], ["desert", "word-guess"]], "Tourist destination."),
          SL("Comparing with the UK gives similarities and...", "differences", [["nothing", "false-certainty"], ["silence", "word-guess"]], "Differences."),
          SL("Northern Italy is part of...", "Europe", [["Asia", "place-swap"], ["Africa", "place-swap"]], "Europe.")] }
      ] } }, [
        Q("What is the highest mountain in the Alps?", "Mont Blanc", [["Scafell Pike", "place-swap"], ["Mount Everest", "place-swap"]], "Mont Blanc.", "OAK-VIL"),
        Q("What helps shape northern Italy's climate?", "Distance from the equator and mountains", [["Its flag", "false-certainty"], ["Its roads", "false-certainty"]], "Equator and mountains.", "OAK-VEN"),
        Q("What is the Po used for?", "Water for farming, hydroelectricity and transport", [["Only for swimming", "false-certainty"], ["Nothing", "false-certainty"]], "Several uses.", "OAK-VIL"),
        Q("How are settlements connected?", "By railways", [["By rainbows", "false-certainty"], ["By clouds", "false-certainty"]], "Railways.", "OAK-VIL"),
        Q("What do we find when comparing northern Italy with the UK?", "Both similarities and differences", [["Only similarities", "overclaim"], ["Only differences", "overclaim"]], "Both.", "OAK-CMP"),
        Q("What does farming mean?", "Growing crops or keeping animals", [["Digging mines", "word-guess"], ["Making cars", "word-guess"]], "Crops or animals.", "OAK-VIL", true)
      ]),
      lv(12, "synthesise", "fixed-counted-agreed-italy", [
        { say: "Some facts are fixed places and names. Italy is in southern Europe. Four countries border it.", svg: tpCards("Fixed", [["Place", "Southern Europe"], ["Borders", "Four countries"]], ["#17856b", "#2f5fd0"]), fact: "Italy is in southern Europe and borders Switzerland, France, Austria and Slovenia (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are counted or measured. Italy has 20 regions. The Po is 652 km. Venice is on 118 islands.", svg: tpCards("Counted", [["Regions", "20"], ["Po", "652 km"]], ["#c8432f", "#8a4a9e"]), fact: "Italy has 20 regions and the Po is 652 km (ISTAT); Venice is on 118 islands (Oak National Academy).", words: [["measured", "found by using a tool"]] },
        { say: "Some facts depend on agreement. Which regions count as northern Italy depends on how they are grouped. One publisher lists eight.", svg: tpCards("Agreed", [["Grouping", "Who decides"], ["Example", "8 northern regions"]], ["#8a4a9e", "#c8761f"]), fact: "One publisher says northern Italy consists of 8 regions (De Agostini, secondary).", words: [["agreed", "decided together by people"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, counted or agreed?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed place or name" }, { id: "oth", label: "Counted or agreed" }],
        items: [{ id: "a", label: "Italy is in southern Europe", icon: "paper", bin: "fix" }, { id: "b", label: "Four countries border Italy", icon: "paper", bin: "fix" }, { id: "c", label: "The Po is 652 km", icon: "ruler", bin: "oth" }, { id: "d", label: "Italy has 20 regions", icon: "ruler", bin: "oth" }, { id: "e", label: "Eight regions make up northern Italy", icon: "pen", bin: "oth" }, { id: "f", label: "Venice is on 118 islands", icon: "ruler", bin: "oth" }] }, SORTCFG) }, [
        Q("Which of these is a fixed place fact?", "Italy is in southern Europe", [["The Po is 652 km", "false-certainty"], ["Northern Italy has eight regions", "false-certainty"]], "Fixed place.", "OAK-LOC"),
        Q("Which of these is a counted number?", "Italy has 20 regions", [["Italy is in Europe", "false-certainty"], ["Italy looks like a boot", "false-certainty"]], "Counted.", "ISTAT"),
        Q("Which depends on how places are grouped?", "Which regions count as northern Italy", [["That Italy borders Austria", "false-certainty"], ["That Italy is in Europe", "false-certainty"]], "Grouping.", "DEA-NORTH"),
        Q("Why do sources sometimes differ on Italy?", "They count and group things differently", [["Italy changes shape daily", "overclaim"], ["Nobody counts regions", "overclaim"]], "Different counting.", "WA-ITALY"),
        Q("Is a river's length a measured fact?", "Yes", [["No, it is a name", "false-certainty"], ["No, it is a colour", "false-certainty"]], "Measured.", "ISTAT"),
        Q("What does fixed mean?", "Not changing", [["Broken", "word-guess"], ["Very old", "word-guess"]], "Not changing.", "OAK-LOC", true)
      ])
    ]
  });
})();
