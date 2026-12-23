// Geography G11: North and South America. 12 levels. Prefix gj.

function gjAmericasSVG(cap, n) {
  let s = tpBg(cap, "#dfe9f3", "#eef3ec");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "start") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  const na = '<polygon points="110,52 190,48 215,62 205,84 185,100 175,116 158,128 150,118 128,110 112,92 100,70" fill="#cfe6c8" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
  const sa = '<polygon points="170,134 200,132 232,146 236,168 218,186 196,204 188,190 178,166 166,148" fill="#e6dcb8" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
  let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + na + sa + "</g>";
  const eq = '<line x1="80" y1="142" x2="330" y2="142" stroke="#c8432f" stroke-width="1.4" stroke-dasharray="5 4"/>' + T(84, 137, "Equator", 10);
  let lab = T(232, 76, "North America", 11) + T(248, 176, "South America", 11) + eq;
  let extra = "";
  if (n === 1) {
    extra = '<polyline points="168,146 174,166 184,190 192,204" fill="none" stroke="#8a4a9e" stroke-width="3.2" stroke-linecap="round"/><circle cx="186" cy="192" r="3.4" fill="#c8432f"/>' + T(160, 162, "Andes", 11, "end") + T(176, 198, "Aconcagua", 10, "end");
  } else if (n === 2) {
    extra = '<path d="M176,148 Q200,138 234,146" fill="none" stroke="#2f5fd0" stroke-width="2.6" stroke-linecap="round"/>' + T(240, 156, "Amazon River", 10) + '<path d="M170,62 Q176,86 174,112" fill="none" stroke="#2f5fd0" stroke-width="2.6" stroke-linecap="round"/>' + T(196, 112, "Mississippi River", 10);
  }
  g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + lab + "</g>";
  if (extra) g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + extra + "</g>";
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-AM", text: "National Curriculum in England, geography, key stage 2 locational knowledge: locate the world's countries, using maps to focus on Europe and North and South America, concentrating on their environmental regions, key physical and human characteristics, countries and major cities (checked 23 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" },
    { id: "OAK-PHYS", text: "Oak National Academy, Physical geography of North and South America (Year 5): there is a diverse range of landscapes and of biomes in North and South America; a physical geographical feature is natural and has not been built by humans (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/physical-geography-of-north-and-south-america" },
    { id: "OAK-HUM2", text: "Oak National Academy, Human geography of North and South America (Year 5): some areas of North and South America are more populated than others; there are many major world cities; a settlement is a place where groups of people live and work; population is the total number of people living in an area; physical features are natural, human features are created or changed by humans (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks2/units/north-and-south-america-how-diverse-are-their-places-and-landscapes/lessons/human-geography-of-north-and-south-america" },
    { id: "OAK-JOUR", text: "Oak National Academy, Planning a journey through the Americas (Year 5): Mexico is in North America and Colombia is in South America; approximate latitudes: Buenos Aires 35 degrees south, La Paz 16 degrees south, Mexico City 19 degrees north, Washington DC 39 degrees north; physical features are part of the natural world while human features have been created or changed by humans; people visit places as tourists for different reasons (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/planning-a-journey-through-the-americas" },
    { id: "OAK-NA", text: "Oak National Academy, What are some of North America's most important human characteristics: major cities of North America include Mexico City, Guatemala City, Belize City and New York; Barcelona is not one; New York is the most populous city in the United States; coffee is harvested in North America; agriculture, forestry and mining matter economically (checked 23 Dec 2026).", url: "https://thenational.academy/teachers/lessons/what-are-some-of-north-americas-most-important-human-characteristics-c8vk8r" },
    { id: "OAK-SA2", text: "Oak National Academy, South America lessons: Brazil, Argentina and Chile are in South America, while Canada and the USA are not; Suriname and Guyana are neighbours, as are Venezuela and Colombia; South America lies in the Southern Hemisphere; Argentina is in South America and Cuba in North America (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/which-countries-are-in-south-america-what-physical-features-can-we-find-in-south-america-crw3gr" },
    { id: "NG-SAM", text: "National Geographic Education, South America physical geography: a biome is a community of animals and plants that spreads over an area with a relatively uniform climate; South America's extreme variation gives it many biomes; the Andes are its primary mountain system and the world's longest; Aconcagua, the highest peak in the Andes at 6,962 metres, straddles the Argentina-Chile border and is the tallest mountain outside Asia (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/south-america-physical-geography/" },
    { id: "LS-ANDES", text: "Live Science, Andes (secondary): the Andes are about 7,242 km (4,500 miles) long along the west coast of South America and span seven countries: Venezuela, Colombia, Ecuador, Peru, Bolivia, Chile and Argentina (checked 23 Dec 2026, secondary source).", url: "https://www.livescience.com/27897-andes-mountains.html" },
    { id: "WA-ANDES", text: "WorldAtlas, Andes Mountains (secondary): Aconcagua is 6,961 metres high; the range stretches for more than 6,999 km (checked 23 Dec 2026, secondary source).", url: "https://worldatlas.com/mountains/andes-mountains.html" },
    { id: "HSW-ANDES", text: "HowStuffWorks, Andes (secondary): Aconcagua is 6,959 metres at its highest summit, the tallest mountain in the Americas (checked 23 Dec 2026, secondary source).", url: "https://science.howstuffworks.com/environmental/earth/andes-mountains.htm" },
    { id: "LS-AMZ", text: "Live Science, Amazon (secondary): the Amazon has more than 1,100 tributaries and the largest drainage system in the world; more than two thirds of its basin is covered with rainforest (checked 23 Dec 2026, secondary source).", url: "https://www.livescience.com/57266-amazon-river.html" },
    { id: "SF-MISS", text: "BBC Science Focus, longest rivers (secondary): the Mississippi is the longest river in North America; measured from its longest stream source in Montana it is 5,971 km, but from the traditional source at Lake Itasca it is just 3,766 km (checked 23 Dec 2026, secondary source).", url: "https://www.sciencefocus.com/planet-earth/longest-river-in-the-world" },
    { id: "LS-MISS", text: "Live Science, longest rivers (secondary): the Mississippi rises at Lake Itasca in Minnesota, flows south and enters the Gulf of Mexico (checked 23 Dec 2026, secondary source).", url: "https://www.livescience.com/29558-the-worlds-longest-rivers.html" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-americas", subject: "social", geo: true, year: 5, strand: "Geography: North and South America", title: "North and South America", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "two-continents", [
        { say: "North America and South America are two continents. They sit in the west of the world map.", svg: gjAmericasSVG("The Americas", 0), fact: "Pupils use maps to focus on North and South America, their countries and major cities (National Curriculum).", words: [["continent", "one of the seven huge land areas of the Earth"]] },
        { say: "The Equator runs across the top of South America. Most of South America lies in the Southern Hemisphere.", svg: gjAmericasSVG("The Equator", 0), predict: P("South America lies mostly in which hemisphere?", ["Southern", "Northern"], 0, "Southern."), fact: "South America lies in the Southern Hemisphere (Oak National Academy).", words: [["hemisphere", "half of the Earth"]] },
        { say: "Mexico is in North America. Colombia is in South America.", svg: tpCards("Two countries", [["Mexico", "North America"], ["Colombia", "South America"]], ["#2f5fd0", "#17856b"]), fact: "Mexico is in North America and Colombia is in South America (Oak National Academy).", words: [["country", "an area with its own government"]] },
        { say: "Argentina is in South America. Cuba is in North America. Canada and the USA are not in South America.", svg: tpCards("More countries", [["Argentina", "South America"], ["Cuba", "North America"]], ["#17856b", "#2f5fd0"]), fact: "Argentina is in South America and Cuba in North America; Canada and the USA are not in South America (Oak National Academy).", words: [["locate", "to find where something is"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Which continent?", hint: "North or South America?",
        bins: [{ id: "n", label: "North America" }, { id: "s", label: "South America" }],
        items: [{ id: "a", label: "Mexico", icon: "block", bin: "n" }, { id: "b", label: "Cuba", icon: "block", bin: "n" }, { id: "c", label: "Guatemala", icon: "block", bin: "n" }, { id: "d", label: "Argentina", icon: "block", bin: "s" }, { id: "e", label: "Brazil", icon: "block", bin: "s" }, { id: "f", label: "Colombia", icon: "block", bin: "s" }] }, SORTCFG) }, [
        Q("Which continent is Mexico in?", "North America", [["South America", "place-swap"], ["Europe", "place-swap"]], "North America.", "OAK-JOUR"),
        Q("Which continent is Colombia in?", "South America", [["North America", "place-swap"], ["Asia", "place-swap"]], "South America.", "OAK-JOUR"),
        Q("Which continent is Argentina in?", "South America", [["North America", "place-swap"], ["Africa", "place-swap"]], "South America.", "OAK-SA2"),
        Q("Which continent is Cuba in?", "North America", [["South America", "place-swap"], ["Europe", "place-swap"]], "North America.", "OAK-SA2"),
        Q("Which hemisphere is South America in?", "Southern", [["Northern only", "place-swap"], ["Eastern only", "place-swap"]], "Southern.", "OAK-SA2"),
        Q("What does continent mean?", "One of the seven huge land areas of the Earth", [["A kind of country", "word-guess"], ["A big sea", "word-guess"]], "Huge land area.", "NC-AM", true)
      ]),
      lv(2, "observe", "physical-features", [
        { say: "A physical feature is natural. People did not build it. Mountains and rivers are physical features.", svg: gjAmericasSVG("Physical features", 1), fact: "A physical geographical feature is natural and has not been built by humans (Oak National Academy).", words: [["physical feature", "something natural that people did not build"]] },
        { say: "The Andes run along the west side of South America. They are the world's longest mountain system.", svg: gjAmericasSVG("The Andes", 1), predict: P("Where do the Andes run?", ["Along the west of South America", "Across North America"], 0, "West of South America."), fact: "The Andes are South America's primary mountain system and the world's longest (National Geographic Education).", words: [["mountain system", "a long group of connected mountains"]] },
        { say: "Aconcagua is the highest peak in the Andes. It stands about 6,962 metres high on the Argentina and Chile border.", svg: tpCards("Aconcagua", [["Height", "About 6,962 m"], ["Where", "Argentina-Chile border"]], ["#8a4a9e", "#17856b"]), fact: "Aconcagua stands at 6,962 metres and straddles the Argentina-Chile border (National Geographic Education).", words: [["peak", "the top of a mountain"]] },
        { say: "Rivers are physical features too. The Amazon flows through South America. The Mississippi flows through North America.", svg: gjAmericasSVG("Two great rivers", 2), fact: "The Mississippi is the longest river in North America (BBC Science Focus, secondary).", words: [["river", "a large stream of water flowing to the sea"]] }
      ], { engine: "explain", cfg: { title: "Physical features", hint: "Natural, not built.", cases: [
        { story: "Americas: what is a physical feature?", slots: [
          SL("A physical feature is...", "natural", [["built by people", "word-guess"], ["only a city", "word-guess"]], "Natural."),
          SL("People did not...", "build it", [["see it", "word-guess"], ["name it", "word-guess"]], "Build it."),
          SL("A mountain is a...", "physical feature", [["human feature", "word-guess"], ["settlement", "word-guess"]], "Physical."),
          SL("A river is a...", "physical feature", [["human feature", "word-guess"], ["major city", "word-guess"]], "Physical.")] },
        { story: "Americas: the Andes.", slots: [
          SL("The Andes are in...", "South America", [["North America", "place-swap"], ["Europe", "place-swap"]], "South America."),
          SL("They run along the...", "west side", [["east side", "place-swap"], ["middle only", "place-swap"]], "West."),
          SL("Their highest peak is...", "Aconcagua", [["Ben Nevis", "place-swap"], ["Snowdon", "place-swap"]], "Aconcagua."),
          SL("They are the world's...", "longest mountain system", [["shortest range", "word-guess"], ["widest desert", "word-guess"]], "Longest.")] }
      ] } }, [
        Q("What is a physical feature?", "Something natural that people did not build", [["A city street", "word-guess"], ["A road map", "word-guess"]], "Natural.", "OAK-PHYS"),
        Q("Which mountain system runs along South America's west?", "The Andes", [["The Alps", "place-swap"], ["The Pennines", "place-swap"]], "Andes.", "NG-SAM"),
        Q("What is the highest peak in the Andes?", "Aconcagua", [["Ben Nevis", "place-swap"], ["Mont Blanc", "place-swap"]], "Aconcagua.", "NG-SAM"),
        Q("On which border does Aconcagua stand?", "Argentina and Chile", [["Brazil and Peru", "place-swap"], ["Mexico and the USA", "place-swap"]], "Argentina-Chile.", "NG-SAM"),
        Q("Which river is the longest in North America?", "The Mississippi", [["The Amazon", "place-swap"], ["The Thames", "place-swap"]], "Mississippi.", "SF-MISS"),
        Q("What does peak mean?", "The top of a mountain", [["The bottom of a valley", "word-guess"], ["A kind of river", "word-guess"]], "Top.", "NG-SAM", true)
      ]),
      lv(3, "infer", "human-or-physical", [
        { say: "Human features are made or changed by people. Cities and roads are human features.", svg: tpCards("Two kinds", [["Physical", "Natural"], ["Human", "Made by people"]], ["#17856b", "#c8761f"]), fact: "Physical features are part of the natural world; human features have been created or changed by humans (Oak National Academy).", words: [["human feature", "something made or changed by people"]] },
        { say: "Mexico City is a major city. A settlement is a place where groups of people live and work.", svg: tpCards("A city", [["Mexico City", "Major city"], ["Settlement", "People live and work"]], ["#2f5fd0", "#17856b"]), predict: P("Is Mexico City a physical or a human feature?", ["Human", "Physical"], 0, "Human."), fact: "A settlement is a place where groups of people live and work (Oak National Academy).", words: [["settlement", "a place where people live and work"]] },
        { say: "Some areas are more populated than others. Population is the total number of people in an area.", svg: tpChain(["Many people", "Crowded cities", "Fewer people elsewhere"]), fact: "Some areas of North and South America are more populated than others (Oak National Academy).", words: [["population", "the number of people in an area"]] },
        { say: "So we can infer the type of feature from how it began. Natural means physical. Built by people means human.", svg: tpChain(["Natural", "Physical", "Built by people: human"]), fact: "A physical feature is natural and has not been built by humans (Oak National Academy).", words: [["infer", "to work something out from clues"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Physical or human?", hint: "Natural or made?",
        bins: [{ id: "p", label: "Physical feature" }, { id: "h", label: "Human feature" }],
        items: [{ id: "a", label: "The Andes", icon: "block", bin: "p" }, { id: "b", label: "The Amazon River", icon: "waves", bin: "p" }, { id: "c", label: "Mexico City", icon: "home", bin: "h" }, { id: "d", label: "New York", icon: "home", bin: "h" }, { id: "e", label: "Aconcagua", icon: "block", bin: "p" }, { id: "f", label: "Buenos Aires", icon: "home", bin: "h" }] }, SORTCFG) }, [
        Q("What is a human feature?", "Something made or changed by people", [["Something natural", "word-guess"], ["A kind of weather", "word-guess"]], "Made by people.", "OAK-HUM2"),
        Q("What is a settlement?", "A place where groups of people live and work", [["A kind of mountain", "word-guess"], ["A type of river", "word-guess"]], "Live and work.", "OAK-HUM2"),
        Q("What is population?", "The total number of people living in an area", [["The height of a hill", "word-guess"], ["The length of a river", "word-guess"]], "Number of people.", "OAK-HUM2"),
        Q("Is Mexico City a physical or human feature?", "Human", [["Physical", "word-guess"], ["Neither", "word-guess"]], "Human.", "OAK-NA"),
        Q("Is the Andes mountain system physical or human?", "Physical", [["Human", "word-guess"], ["Both", "word-guess"]], "Physical.", "OAK-PHYS"),
        Q("What does infer mean?", "To work something out from clues", [["To copy exactly", "word-guess"], ["To build", "word-guess"]], "Work out.", "OAK-HUM2", true)
      ]),
      lv(4, "evidence", "check-americas-claims", [
        { say: "Claim one: Canada is in South America. Oak lists Brazil, Argentina and Chile as South American. Canada is not.", svg: tpCards("Canada", [["South America", "Brazil, Argentina, Chile"], ["Not South America", "Canada, the USA"]], ["#17856b", "#c8432f"]), fact: "Brazil, Argentina and Chile are in South America; Canada and the USA are not (Oak National Academy).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: Barcelona is a major North American city. Oak's list is Mexico City, Guatemala City, Belize City and New York. Barcelona is not on it.", svg: tpCards("City list", [["North America", "Mexico City, New York"], ["Not on the list", "Barcelona"]], ["#2f5fd0", "#c8432f"]), fact: "Barcelona is not a major city of North America (Oak National Academy).", words: [["major city", "a very large city"]] },
        { say: "Claim three: the whole of South America is north of the Equator. Most of it is south of the Equator.", svg: gjAmericasSVG("South of the Equator", 0), fact: "South America lies in the Southern Hemisphere (Oak National Academy).", words: [["Equator", "the line of 0 degrees latitude"]] },
        { say: "Claim four: the Amazon is a tiny stream. It has more than 1,100 tributaries and the largest drainage system in the world.", svg: gjAmericasSVG("The Amazon", 2), fact: "The Amazon has more than 1,100 tributaries and the largest drainage system in the world (Live Science, secondary).", words: [["tributary", "a smaller river that joins a larger one"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Americas: Noa says Canada is in South America.", "Is Noa right?", "No, Oak names Brazil, Argentina and Chile, not Canada", [["Yes, it is at the top", "overclaim"], ["Yes, next to Peru", "overclaim"]], "Not in South America.", "OAK-SA2"),
        CL("Americas: Oli says Barcelona is a major North American city.", "Is Oli right?", "No, it is not on Oak's list of major cities there", [["Yes, it is in Mexico", "overclaim"], ["Yes, near New York", "overclaim"]], "Not on the list.", "OAK-NA"),
        CL("Americas: Pia says the Amazon is a very small river.", "Is Pia right?", "No, it has over 1,100 tributaries and a huge basin", [["Yes, it is tiny", "overclaim"], ["Yes, it is only a stream", "overclaim"]], "Huge.", "LS-AMZ")
      ] } }, [
        Q("Is Canada in South America?", "No", [["Yes", "false-certainty"], ["Yes, in the north", "false-certainty"]], "No.", "OAK-SA2"),
        Q("Is Barcelona a major city of North America on Oak's list?", "No", [["Yes", "false-certainty"], ["Yes, near Mexico", "false-certainty"]], "No.", "OAK-NA"),
        Q("Is most of South America north or south of the Equator?", "South", [["North", "place-swap"], ["East", "place-swap"]], "South.", "OAK-SA2"),
        Q("How many tributaries does the Amazon have?", "More than 1,100", [["About 11", "number-swap"], ["Exactly 100", "number-swap"]], "Over 1,100.", "LS-AMZ"),
        Q("What does tributary mean?", "A smaller river that joins a larger one", [["A mountain peak", "word-guess"], ["A city street", "word-guess"]], "Joins a larger river.", "LS-AMZ"),
        Q("What does claim mean?", "A statement that something is true", [["A kind of map", "word-guess"], ["A very old line", "word-guess"]], "Statement.", "OAK-SA2", true)
      ]),
      lv(5, "explain", "andes-story", [
        { say: "The Andes stretch along the whole west coast of South America. They are about 7,200 kilometres long by one count.", svg: gjAmericasSVG("The long Andes", 1), fact: "The Andes are about 7,242 km (4,500 miles) long (Live Science, secondary).", words: [["range", "a line of mountains"]] },
        { say: "They cross seven countries. Venezuela, Colombia, Ecuador, Peru, Bolivia, Chile and Argentina.", svg: tpChain(["Venezuela", "Colombia, Ecuador, Peru, Bolivia", "Chile, Argentina"]), predict: P("How many countries do the Andes cross?", ["Seven", "Two", "Twenty"], 0, "Seven."), fact: "The Andes span seven countries (Live Science, secondary).", words: [["span", "to stretch across"]] },
        { say: "Aconcagua is the highest peak. It is the tallest mountain outside Asia.", svg: tpCards("Aconcagua", [["Highest in the Andes", "About 6,962 m"], ["Outside Asia", "The tallest"]], ["#8a4a9e", "#c8761f"]), fact: "Aconcagua is the tallest mountain outside Asia (National Geographic Education).", words: [["outside", "not within"]] },
        { say: "South America has many biomes. A biome is a community of plants and animals in an area with a similar climate.", svg: tpCards("Biomes", [["Biome", "Plants and animals"], ["Climate", "Similar across the area"]], ["#17856b", "#2f5fd0"]), fact: "A biome is a community of animals and plants spread over an area with a relatively uniform climate (National Geographic Education).", words: [["biome", "a community of plants and animals in an area with a similar climate"]] }
      ], { engine: "explain", cfg: { title: "The Andes story", hint: "Longest, seven countries, Aconcagua.", cases: [
        { story: "Americas: the Andes at a glance.", slots: [
          SL("The Andes cross...", "seven countries", [["two countries", "number-swap"], ["twenty countries", "number-swap"]], "Seven."),
          SL("The highest peak is...", "Aconcagua", [["Snowdon", "place-swap"], ["Everest", "place-swap"]], "Aconcagua."),
          SL("Aconcagua is the tallest mountain...", "outside Asia", [["in Europe", "place-swap"], ["under the sea", "place-swap"]], "Outside Asia."),
          SL("They run along the...", "west coast", [["east coast", "place-swap"], ["middle only", "place-swap"]], "West coast.")] },
        { story: "Americas: what is a biome?", slots: [
          SL("A biome is a community of...", "plants and animals", [["roads and cars", "word-guess"], ["rocks only", "word-guess"]], "Plants and animals."),
          SL("It spreads over an area with a similar...", "climate", [["language", "word-guess"], ["flag", "word-guess"]], "Climate."),
          SL("South America has...", "many biomes", [["one biome", "number-swap"], ["no biomes", "number-swap"]], "Many."),
          SL("This is because it varies...", "a lot", [["not at all", "false-certainty"], ["only in winter", "false-certainty"]], "A lot.")] }
      ] } }, [
        Q("Along which side of South America do the Andes run?", "The west", [["The east", "place-swap"], ["The north only", "place-swap"]], "West.", "LS-ANDES"),
        Q("How many countries do the Andes cross?", "Seven", [["Two", "number-swap"], ["Twenty", "number-swap"]], "Seven.", "LS-ANDES"),
        Q("Which of these countries is crossed by the Andes?", "Peru", [["Mexico", "place-swap"], ["Canada", "place-swap"]], "Peru.", "LS-ANDES"),
        Q("What is special about Aconcagua's height?", "It is the tallest mountain outside Asia", [["It is the tallest in the world", "overclaim"], ["It is under 1,000 m", "overclaim"]], "Outside Asia.", "NG-SAM"),
        Q("What is a biome?", "A community of plants and animals in an area with a similar climate", [["A kind of river", "word-guess"], ["A type of map", "word-guess"]], "Plants and animals.", "NG-SAM"),
        Q("What does span mean?", "To stretch across", [["To stop at", "word-guess"], ["To shrink", "word-guess"]], "Stretch across.", "LS-ANDES", true)
      ]),
      lv(6, "compare", "north-or-south", [
        { say: "Compare features by continent. The Andes, Aconcagua and the Amazon River are in South America.", svg: tpCards("South America", [["Mountains", "Andes, Aconcagua"], ["River", "Amazon"]], ["#17856b", "#2f5fd0"]), fact: "The Andes and Aconcagua are in South America (National Geographic Education).", words: [["compare", "to look at how things are alike and different"]] },
        { say: "The Mississippi River is in North America. It enters the Gulf of Mexico.", svg: gjAmericasSVG("Mississippi", 2), predict: P("Where does the Mississippi enter the sea?", ["The Gulf of Mexico", "The Pacific off Peru"], 0, "Gulf of Mexico."), fact: "The Mississippi rises at Lake Itasca and enters the Gulf of Mexico (Live Science, secondary).", words: [["gulf", "a large bay of the sea"]] },
        { say: "Compare the two rivers. The Amazon has the largest drainage system. The Mississippi is the longest in North America.", svg: tpCards("Two rivers", [["Amazon", "Largest drainage system"], ["Mississippi", "Longest in North America"]], ["#2f5fd0", "#c8761f"]), fact: "The Amazon has the largest drainage system in the world (Live Science); the Mississippi is the longest river in North America (BBC Science Focus), both secondary.", words: [["drainage system", "all the rivers that drain one area"]] },
        { say: "Compare the cities. Mexico City and New York are in North America. Buenos Aires and La Paz are in South America.", svg: tpCards("Cities", [["North America", "Mexico City, New York"], ["South America", "Buenos Aires, La Paz"]], ["#2f5fd0", "#17856b"]), fact: "Latitudes: Buenos Aires 35 south, La Paz 16 south, Mexico City 19 north (Oak National Academy).", words: [["alike", "the same in some way"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "North or South America?", hint: "Which continent is it in?",
        bins: [{ id: "n", label: "North America" }, { id: "s", label: "South America" }],
        items: [{ id: "a", label: "Mississippi River", icon: "waves", bin: "n" }, { id: "b", label: "Gulf of Mexico", icon: "waves", bin: "n" }, { id: "c", label: "Mexico City", icon: "home", bin: "n" }, { id: "d", label: "Amazon River", icon: "waves", bin: "s" }, { id: "e", label: "The Andes", icon: "block", bin: "s" }, { id: "f", label: "Buenos Aires", icon: "home", bin: "s" }] }, SORTCFG) }, [
        Q("Which river is in North America?", "The Mississippi", [["The Amazon", "place-swap"], ["The Nile", "place-swap"]], "Mississippi.", "LS-MISS"),
        Q("Which river is in South America?", "The Amazon", [["The Mississippi", "place-swap"], ["The Thames", "place-swap"]], "Amazon.", "LS-AMZ"),
        Q("Into which gulf does the Mississippi flow?", "The Gulf of Mexico", [["The Gulf of Aden", "place-swap"], ["The Persian Gulf", "place-swap"]], "Gulf of Mexico.", "LS-MISS"),
        Q("Which city is in South America?", "Buenos Aires", [["New York", "place-swap"], ["Mexico City", "place-swap"]], "Buenos Aires.", "OAK-JOUR"),
        Q("Which river has the largest drainage system in the world?", "The Amazon", [["The Mississippi", "place-swap"], ["The Severn", "place-swap"]], "Amazon.", "LS-AMZ"),
        Q("What does compare mean?", "To look at how things are alike and different", [["To hide things", "word-guess"], ["To buy things", "word-guess"]], "Alike and different.", "OAK-PHYS", true)
      ]),
      lv(7, "calculate", "americas-sums", [
        { say: "Oak gives approximate latitudes. Mexico City is 19 degrees north. La Paz is 16 degrees south. They are on opposite sides of the Equator, so add.", svg: tpChain(["19 N", "+ 16 S", "35 degrees apart"]), predict: P("What is 19 + 16?", ["35", "3", "25"], 0, "35."), fact: "Mexico City is about 19 degrees north and La Paz about 16 degrees south (Oak National Academy).", words: [["latitude", "how far north or south of the Equator a place is"]] },
        { say: "Washington DC is 39 degrees north. Mexico City is 19 north. Both are north, so subtract. 39 minus 19 is 20.", svg: tpChain(["39 N", "- 19 N", "20 degrees apart"]), predict: P("What is 39 - 19?", ["20", "58", "19"], 0, "20."), fact: "Washington DC is about 39 degrees north (Oak National Academy).", words: [["subtract", "to take one number away from another"]] },
        { say: "Buenos Aires is 35 south and La Paz is 16 south. 35 minus 16 is 19 degrees apart.", svg: tpChain(["35 S", "- 16 S", "19 degrees apart"]), fact: "Buenos Aires is about 35 degrees south and La Paz about 16 degrees south (Oak National Academy).", words: [["apart", "away from each other"]] },
        { say: "Washington DC to Buenos Aires: 39 north and 35 south. Add: 39 plus 35 is 74 degrees.", svg: tpChain(["39 N", "+ 35 S", "74 degrees apart"]), predict: P("What is 39 + 35?", ["74", "4", "64"], 0, "74."), fact: "Our sum from Oak's approximate latitudes.", words: [["opposite", "on the other side"]] }
      ], { engine: "predict", cfg: { title: "Latitude sums", beats: [
        { say: "Mexico City 19 north, La Paz 16 south. How far apart?", svg: tpChain(["19 + 16", "?"]), reveal: tpChain(["19 + 16", "35 degrees"]), predict: P("How many degrees?", ["35", "3", "25"], 0, "35.") },
        { say: "Washington 39 north, Mexico City 19 north. How far apart?", svg: tpChain(["39 - 19", "?"]), reveal: tpChain(["39 - 19", "20 degrees"]), predict: P("How many degrees?", ["20", "58", "19"], 0, "20.") },
        { say: "Buenos Aires 35 south, La Paz 16 south. How far apart?", svg: tpChain(["35 - 16", "?"]), reveal: tpChain(["35 - 16", "19 degrees"]), predict: P("How many degrees?", ["19", "51", "16"], 0, "19.") }
      ] } }, [
        Q("What is 19 plus 16?", "35", [["3", "calc-slip"], ["25", "calc-slip"]], "35.", "OAK-JOUR"),
        Q("What is 39 minus 19?", "20", [["58", "calc-slip"], ["19", "calc-slip"]], "20.", "OAK-JOUR"),
        Q("What is 35 minus 16?", "19", [["51", "calc-slip"], ["16", "calc-slip"]], "19.", "OAK-JOUR"),
        Q("What is 39 plus 35?", "74", [["4", "calc-slip"], ["64", "calc-slip"]], "74.", "OAK-JOUR"),
        Q("Which latitude is Buenos Aires closest to?", "35 degrees south", [["35 degrees north", "time-direction"], ["19 degrees north", "number-swap"]], "35 S.", "OAK-JOUR"),
        Q("What does subtract mean?", "To take one number away from another", [["To put numbers together", "word-guess"], ["To count up", "word-guess"]], "Take away.", "OAK-JOUR", true)
      ]),
      lv(8, "interpret", "population-and-cities", [
        { say: "Where do people live? Some areas are more populated than others. Big cities have very many people.", svg: tpChain(["Few people", "More people", "Major city"]), fact: "Some areas of North and South America are more populated than others (Oak National Academy).", words: [["populated", "lived in by people"]] },
        { say: "Major cities in North America include Mexico City, Guatemala City, Belize City and New York.", svg: tpCards("North America cities", [["Mexico", "Mexico City"], ["USA", "New York"]], ["#2f5fd0", "#c8761f"]), predict: P("Which city is the most populous in the United States?", ["New York", "Chicago"], 0, "New York."), fact: "New York is the most populous city in the United States (Oak National Academy).", words: [["populous", "with a large population"]] },
        { say: "Buenos Aires and La Paz are major cities in South America.", svg: tpCards("South America cities", [["Argentina", "Buenos Aires"], ["Bolivia", "La Paz"]], ["#17856b", "#8a4a9e"]), fact: "Buenos Aires (Argentina) and La Paz (Bolivia) are matched with their latitudes in Oak's journey lesson (Oak National Academy).", words: [["capital", "the city where a country's government sits"]] },
        { say: "People work in many ways. In North America, farming, forestry and mining matter. Coffee is harvested there too.", svg: tpChain(["Farming", "Forestry", "Mining"]), fact: "Agriculture, forestry and mining are important for North America; coffee is harvested in North America (Oak National Academy).", words: [["economy", "how people make a living"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "City or landscape?", hint: "Human or physical?",
        bins: [{ id: "h", label: "Human feature" }, { id: "p", label: "Physical feature" }],
        items: [{ id: "a", label: "New York", icon: "home", bin: "h" }, { id: "b", label: "Mexico City", icon: "home", bin: "h" }, { id: "c", label: "La Paz", icon: "home", bin: "h" }, { id: "d", label: "Aconcagua", icon: "block", bin: "p" }, { id: "e", label: "The Amazon River", icon: "waves", bin: "p" }, { id: "f", label: "The Gulf of Mexico", icon: "waves", bin: "p" }] }, SORTCFG) }, [
        Q("Which is the most populous city in the United States?", "New York", [["Chicago", "place-swap"], ["Washington DC", "place-swap"]], "New York.", "OAK-NA"),
        Q("Which of these is a major city in North America?", "Mexico City", [["Barcelona", "place-swap"], ["La Paz", "place-swap"]], "Mexico City.", "OAK-NA"),
        Q("Which of these is a major city in South America?", "Buenos Aires", [["Guatemala City", "place-swap"], ["New York", "place-swap"]], "Buenos Aires.", "OAK-JOUR"),
        Q("Which crop is harvested in North America?", "Coffee", [["Snow", "material-guess"], ["Gold only", "material-guess"]], "Coffee.", "OAK-NA"),
        Q("Which activities matter economically in North America?", "Farming, forestry and mining", [["Only fishing", "false-certainty"], ["None of them", "false-certainty"]], "Farming, forestry, mining.", "OAK-NA"),
        Q("What does populated mean?", "Lived in by people", [["Very cold", "word-guess"], ["Very high", "word-guess"]], "Lived in.", "OAK-HUM2", true)
      ]),
      lv(9, "distinguish", "why-americas-sources-differ", [
        { say: "Sources give slightly different heights for Aconcagua. National Geographic says 6,962 m. WorldAtlas says 6,961 m. HowStuffWorks says 6,959 m.", svg: tpCards("Aconcagua heights", [["Nat Geo", "6,962 m"], ["WorldAtlas", "6,961 m"], ["HowStuffWorks", "6,959 m"]], ["#2f5fd0", "#17856b", "#c8761f"]), fact: "Aconcagua is 6,962 m (National Geographic Education), 6,961 m (WorldAtlas) and 6,959 m (HowStuffWorks).", words: [["differ", "to be not quite the same"]] },
        { say: "These are very close. Surveys at different times and methods give small differences. All say about 6,960 metres.", svg: tpChain(["6,962", "6,961", "6,959"]), predict: P("Are these three heights very close?", ["Yes, within 3 metres", "No, very far apart"], 0, "Within 3 metres."), fact: "Three secondary and primary sources differ by only 3 metres.", words: [["survey", "to measure the land carefully"]] },
        { say: "The Mississippi has two lengths. Measured from Lake Itasca it is 3,766 km. From a source in Montana it is 5,971 km.", svg: tpCards("Mississippi", [["From Lake Itasca", "3,766 km"], ["From Montana", "5,971 km"]], ["#2f5fd0", "#c8432f"]), predict: P("Why do the two lengths differ?", ["They start from different sources", "One is wrong"], 0, "Different sources."), fact: "5,971 km from the longest stream source in Montana; 3,766 km from the traditional source at Lake Itasca (BBC Science Focus, secondary).", words: [["source", "where a river starts"]] },
        { say: "The Andes length varies too. Live Science gives about 7,242 km. WorldAtlas says more than 6,999 km. Check what each source measured.", svg: tpCards("Andes length", [["Live Science", "About 7,242 km"], ["WorldAtlas", "More than 6,999 km"]], ["#8a4a9e", "#17856b"]), fact: "Live Science gives about 7,242 km and WorldAtlas more than 6,999 km for the Andes (both secondary).", words: [["measure", "to find the size of something"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Americas: Quin says three heights for Aconcagua means two sources are wrong.", "Is Quin right?", "No, they are within 3 metres of each other", [["Yes, only one is right", "overclaim"], ["Yes, they are very far apart", "overclaim"]], "Very close.", "NG-SAM"),
        CL("Americas: Rae says the Mississippi has just one correct length.", "Is Rae right?", "No, the length depends on where you start measuring", [["Yes, only 3,766 km", "overclaim"], ["Yes, only 5,971 km", "overclaim"]], "Depends on source.", "SF-MISS"),
        CL("Americas: Sol says the Andes are exactly 7,242 km and no source disagrees.", "Is Sol right?", "No, another source says more than 6,999 km", [["Yes, all sources agree", "overclaim"], ["Yes, exactly", "overclaim"]], "Sources differ.", "WA-ANDES")
      ] } }, [
        Q("What height does National Geographic give for Aconcagua?", "6,962 m", [["962 m", "number-swap"], ["69,620 m", "number-swap"]], "6,962.", "NG-SAM"),
        Q("What height does WorldAtlas give for Aconcagua?", "6,961 m", [["6,162 m", "number-swap"], ["961 m", "number-swap"]], "6,961.", "WA-ANDES"),
        Q("What height does HowStuffWorks give for Aconcagua?", "6,959 m", [["5,959 m", "number-swap"], ["959 m", "number-swap"]], "6,959.", "HSW-ANDES"),
        Q("Why does the Mississippi have two lengths?", "They are measured from different sources", [["It shrinks every year", "overclaim"], ["One map is made up", "overclaim"]], "Different sources.", "SF-MISS"),
        Q("Which length starts from Lake Itasca?", "3,766 km", [["5,971 km", "number-swap"], ["376 km", "number-swap"]], "3,766.", "SF-MISS"),
        Q("What does differ mean?", "To be not quite the same", [["To be exactly alike", "word-guess"], ["To be very old", "word-guess"]], "Not the same.", "NG-SAM", true)
      ]),
      lv(10, "imagine", "journey-through-americas", [
        { say: "Imagine a journey through the Americas. You start in Washington DC at 39 degrees north.", svg: gjAmericasSVG("Start in the north", 0), fact: "Washington DC is about 39 degrees north (Oak National Academy).", words: [["journey", "a trip from one place to another"]] },
        { say: "Travel south to Mexico City at 19 degrees north. You are in North America still.", svg: tpChain(["Washington DC 39 N", "South", "Mexico City 19 N"]), predict: P("Is Mexico City north or south of the Equator?", ["North", "South"], 0, "North."), fact: "Mexico City is about 19 degrees north (Oak National Academy).", words: [["Equator", "the line of 0 degrees latitude"]] },
        { say: "Cross the Equator into South America. La Paz in Bolivia is 16 degrees south, high in the Andes mountains.", svg: gjAmericasSVG("Into the Andes", 1), fact: "La Paz (Bolivia) is about 16 degrees south (Oak National Academy); the Andes run along South America's west (National Geographic Education).", words: [["cross", "to go over from one side to the other"]] },
        { say: "End in Buenos Aires at 35 degrees south. People visit places as tourists for different reasons.", svg: tpChain(["La Paz 16 S", "South", "Buenos Aires 35 S"]), fact: "People are attracted to visit places as tourists for different reasons (Oak National Academy).", words: [["tourist", "a person visiting a place for fun"]] }
      ], { engine: "explain", cfg: { title: "A journey south", hint: "From 39 north to 35 south.", cases: [
        { story: "Americas: the route.", slots: [
          SL("The journey starts in...", "Washington DC", [["Buenos Aires", "place-swap"], ["La Paz", "place-swap"]], "Washington DC."),
          SL("It then goes to...", "Mexico City", [["Tokyo", "place-swap"], ["London", "place-swap"]], "Mexico City."),
          SL("It crosses the...", "Equator", [["Date Line", "place-swap"], ["Prime Meridian", "place-swap"]], "Equator."),
          SL("It ends in...", "Buenos Aires", [["Washington DC", "place-swap"], ["New York", "place-swap"]], "Buenos Aires.")] },
        { story: "Americas: what you see on the way.", slots: [
          SL("La Paz is high in the...", "Andes", [["Alps", "place-swap"], ["Pennines", "place-swap"]], "Andes."),
          SL("Aconcagua is on the Argentina-Chile...", "border", [["coast", "word-guess"], ["market", "word-guess"]], "Border."),
          SL("The river that enters the Gulf of Mexico is the...", "Mississippi", [["Amazon", "place-swap"], ["Thames", "place-swap"]], "Mississippi."),
          SL("People visit as...", "tourists", [["sailors", "word-guess"], ["farmers", "word-guess"]], "Tourists.")] }
      ] } }, [
        Q("Where does the journey start?", "Washington DC", [["Buenos Aires", "place-swap"], ["La Paz", "place-swap"]], "Washington DC.", "OAK-JOUR"),
        Q("Which city is at about 19 degrees north?", "Mexico City", [["Buenos Aires", "place-swap"], ["La Paz", "place-swap"]], "Mexico City.", "OAK-JOUR"),
        Q("Which city is at about 16 degrees south?", "La Paz", [["Washington DC", "place-swap"], ["Mexico City", "place-swap"]], "La Paz.", "OAK-JOUR"),
        Q("Which city is at about 35 degrees south?", "Buenos Aires", [["La Paz", "place-swap"], ["Mexico City", "place-swap"]], "Buenos Aires.", "OAK-JOUR"),
        Q("What does the journey cross between Mexico City and La Paz?", "The Equator", [["The Prime Meridian", "place-swap"], ["The Date Line", "place-swap"]], "Equator.", "OAK-JOUR"),
        Q("What does tourist mean?", "A person visiting a place for fun", [["A person who builds houses", "word-guess"], ["A person who farms", "word-guess"]], "Visitor.", "OAK-JOUR", true)
      ]),
      lv(11, "connect", "americas-joined-up", [
        { say: "Join the ideas. Latitude tells us where a place is. The Equator splits north from south.", svg: gjAmericasSVG("Latitude joins the map", 0), fact: "Oak's first Americas lesson has pupils locate countries and identify lines of latitude and longitude (Oak National Academy).", words: [["connect", "to join ideas together"]] },
        { say: "Physical features such as the Andes sit alongside human features such as cities.", svg: tpCards("Both together", [["Andes", "Physical"], ["La Paz", "Human, high in the Andes"]], ["#8a4a9e", "#c8761f"]), fact: "La Paz is a major city in the Andes country of Bolivia; Aconcagua is in the Andes (Oak; National Geographic Education).", words: [["alongside", "next to"]] },
        { say: "Biomes join climate and living things. South America has many biomes because it varies so much.", svg: tpChain(["Climate", "Plants and animals", "Biome"]), predict: P("Why does South America have many biomes?", ["Its geography varies a lot", "It is flat everywhere"], 0, "Varies."), fact: "South America's extreme geographic variation contributes to its large number of biomes (National Geographic Education).", words: [["variation", "how much things differ"]] },
        { say: "People change places too. Settlements, farming, forestry and mining are human activities.", svg: tpChain(["Settlements", "Farming and forestry", "Mining"]), fact: "Settlements are established and grow for different reasons (Oak National Academy).", words: [["activity", "something people do"]] }
      ], { engine: "explain", cfg: { title: "Joining the Americas", hint: "Physical and human together.", cases: [
        { story: "Americas: how the ideas connect.", slots: [
          SL("Latitude tells us...", "how far north or south", [["how old a place is", "word-guess"], ["how many people", "word-guess"]], "North or south."),
          SL("The Andes are a...", "physical feature", [["human feature", "word-guess"], ["major city", "word-guess"]], "Physical."),
          SL("La Paz is a...", "major city", [["mountain peak", "word-guess"], ["river", "word-guess"]], "City."),
          SL("A biome joins climate and...", "living things", [["street names", "word-guess"], ["borders", "word-guess"]], "Living things.")] },
        { story: "Americas: physical against human.", slots: [
          SL("Physical features are...", "natural", [["built", "word-guess"], ["bought", "word-guess"]], "Natural."),
          SL("Human features are...", "made or changed by people", [["only mountains", "word-guess"], ["only weather", "word-guess"]], "Made by people."),
          SL("Farming and mining are...", "human activities", [["physical features", "word-guess"], ["biomes", "word-guess"]], "Human."),
          SL("Together they make a...", "place", [["number", "word-guess"], ["scale", "word-guess"]], "Place.")] }
      ] } }, [
        Q("What does latitude tell us?", "How far north or south a place is", [["How many people live there", "word-guess"], ["How old it is", "word-guess"]], "North or south.", "OAK-JOUR"),
        Q("Is La Paz a physical or human feature?", "Human", [["Physical", "word-guess"], ["Neither", "word-guess"]], "Human.", "OAK-JOUR"),
        Q("Why does South America have many biomes?", "Its geography varies a great deal", [["It is perfectly flat", "false-certainty"], ["It is very small", "false-certainty"]], "Varies.", "NG-SAM"),
        Q("Is farming a physical or human activity?", "Human", [["Physical", "word-guess"], ["Neither", "word-guess"]], "Human.", "OAK-NA"),
        Q("What do settlements need to grow?", "Reasons for people to live there", [["No reasons at all", "false-certainty"], ["Only mountains", "false-certainty"]], "Reasons.", "OAK-HUM2"),
        Q("What does connect mean?", "To join ideas together", [["To take apart", "word-guess"], ["To forget", "word-guess"]], "Join.", "OAK-JOUR", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-measured-americas", [
        { say: "Some facts are fixed meanings. A physical feature is natural. A human feature is made or changed by people.", svg: tpCards("Fixed meanings", [["Physical", "Natural"], ["Human", "Made by people"]], ["#17856b", "#c8761f"]), fact: "Physical features are part of the natural world; human features have been created or changed by humans (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are agreed. Which countries belong to which continent is agreed on maps. A biome is defined by experts.", svg: tpChain(["Mexico: North America", "Colombia: South America", "Maps agree"]), fact: "Mexico is in North America and Colombia in South America (Oak National Academy).", words: [["agreed", "decided together by people"]] },
        { say: "Some facts are measured. Aconcagua is about 6,962 m, and the Mississippi is 3,766 or 5,971 km depending on the source.", svg: tpCards("Measured", [["Aconcagua", "About 6,962 m"], ["Mississippi", "3,766 or 5,971 km"]], ["#c8432f", "#2f5fd0"]), fact: "Aconcagua 6,962 m (National Geographic Education); Mississippi lengths (BBC Science Focus, secondary).", words: [["measured", "found by using a tool"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, agreed or measured?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "oth", label: "Agreed or measured" }],
        items: [{ id: "a", label: "A physical feature is natural", icon: "paper", bin: "fix" }, { id: "b", label: "A settlement is where people live and work", icon: "paper", bin: "fix" }, { id: "c", label: "Mexico is in North America", icon: "pen", bin: "oth" }, { id: "d", label: "Aconcagua is about 6,962 m high", icon: "ruler", bin: "oth" }, { id: "e", label: "Mexico City is about 19 degrees north", icon: "ruler", bin: "oth" }, { id: "f", label: "The Mississippi is 3,766 km from Lake Itasca", icon: "ruler", bin: "oth" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "A physical feature is natural", [["Aconcagua is 6,962 m", "false-certainty"], ["Mexico City is at 19 degrees north", "false-certainty"]], "Fixed meaning.", "OAK-PHYS"),
        Q("Which of these is a measurement?", "Aconcagua is about 6,962 m high", [["A settlement is where people live", "false-certainty"], ["A major city is large", "false-certainty"]], "Measured.", "NG-SAM"),
        Q("Which of these is agreed on maps?", "Mexico is in North America", [["A river is wet", "false-certainty"], ["A peak is the top", "false-certainty"]], "Agreed.", "OAK-JOUR"),
        Q("Why can the Mississippi have two lengths?", "The starting point can be chosen differently", [["Rivers have no length", "overclaim"], ["The sea changes it daily", "overclaim"]], "Different start.", "SF-MISS"),
        Q("Why do small height differences appear for Aconcagua?", "Sources measure or round differently", [["The mountain moves daily", "overclaim"], ["Nobody has measured it", "overclaim"]], "Different measures.", "WA-ANDES"),
        Q("What does fixed mean?", "Not changing", [["Broken", "word-guess"], ["Very old", "word-guess"]], "Not changing.", "OAK-PHYS", true)
      ])
    ]
  });
})();
