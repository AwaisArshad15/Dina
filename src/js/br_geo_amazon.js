// Geography G17: A region of South America, the Amazon in Brazil. 12 levels. Prefix ga.

function gaAmazonSVG(cap, n) {
  let s = tpBg(cap, "#e3eef4", "#e7f1df");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  const ST = 'stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
  const dot = function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + c + '" ' + ST + "/>"; };
  if (n === 1) {
    const land = '<path d="M30,70 L330,70 L330,170 L30,170 Z" fill="#cfe5c4" ' + ST + "/>";
    const sea = '<rect x="330" y="70" width="52" height="100" fill="#bcd6ee" ' + ST + "/>" + T(356, 124, "Atlantic", 9) + T(356, 136, "Ocean", 9);
    const river = '<path d="M40,150 Q110,112 170,128 Q250,146 332,112" fill="none" stroke="#2f5fd0" stroke-width="4" stroke-linecap="round"/>';
    let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + land + sea + T(180, 62, "Brazil (sketch, not to scale)", 10) + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + river + T(100, 104, "Amazon River", 10) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + dot(150, 126, "#c8432f") + T(150, 148, "Manaus", 10) + T(230, 156, "Rainforest", 11) + "</g>";
    return s + g + kCap(cap);
  }
  const band = function (y, h, c) { return '<rect x="20" y="' + y + '" width="360" height="' + h + '" fill="' + c + '"/>'; };
  const trunk = function (x, y0, y1, w) { return '<rect x="' + x + '" y="' + y0 + '" width="' + w + '" height="' + (y1 - y0) + '" fill="#7a5a3a"/>'; };
  const crown = function (x, y, rx, ry, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '" ' + ST + "/>"; };
  let g = '<g data-seq="0/4" data-rise="6" data-ms="520">' + band(46, 34, "#dcebf4") + trunk(94, 58, 170, 6) + trunk(290, 54, 170, 6) + crown(97, 58, 22, 11, "#3f9b5a") + crown(293, 54, 24, 12, "#3f9b5a") + T(200, 66, "Emergent", 11) + "</g>";
  g += '<g data-seq="1/4" data-rise="6" data-ms="520">' + band(80, 34, "#bfe0c4") + crown(44, 96, 30, 14, "#2f8a4b") + crown(118, 98, 30, 14, "#2f8a4b") + crown(282, 98, 30, 14, "#2f8a4b") + crown(350, 96, 28, 14, "#2f8a4b") + T(200, 100, "Canopy", 11) + "</g>";
  g += '<g data-seq="2/4" data-rise="6" data-ms="520">' + band(114, 30, "#a8d2ae") + crown(60, 128, 18, 9, "#27763f") + crown(130, 130, 18, 9, "#27763f") + crown(320, 128, 18, 9, "#27763f") + T(200, 134, "Understory", 11) + "</g>";
  g += '<g data-seq="3/4" data-rise="6" data-ms="520">' + band(144, 26, "#8a7a5a") + T(200, 162, "Forest floor", 11) + "</g>";
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-AM", text: "National Curriculum in England, geography, key stage 2: pupils understand similarities and differences through the study of a region within North or South America (checked 23 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" },
    { id: "OAK-UNIT", text: "Oak National Academy, South America: why does the Amazon matter? (Year 5 unit): a case study of the Amazon as a region of Brazil; eight lessons covering location, features, foods, Brazil nut production, people, a debate and protection (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/curriculum/geography-primary/units/south-america-why-does-the-amazon-matter" },
    { id: "OAK-LOC", text: "Oak National Academy, Location of the Amazon rainforest (Year 5): different sources of information can be used to investigate the Amazon; it is in South America and spans several countries; there are seven continents; most people in the Amazon rainforest live in a few cities such as Manaus in Brazil; Brazil is in South America and the Atlantic is an ocean (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/location-of-the-amazon-rainforest" },
    { id: "OAK-FEAT", text: "Oak National Academy, Features of the Amazon rainforest (Year 5): the rainforest is a biome with a distinctive climate and ecosystem; it has four layers, from top to bottom emergent, canopy, understory and forest floor; the understory is the most biodiverse layer and is made up of smaller trees and shrubs; most dead plants and animals decompose on the forest floor; the Amazon is in the northern and southern hemispheres and in South America (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/features-of-the-amazon-rainforest" },
    { id: "OAK-FOOD", text: "Oak National Academy, Foods from tropical rainforests (Year 5): the UK has a temperate climate; chocolate and bananas come from plants that grow in tropical rainforests, blackberries and pears do not; bananas need a hot climate; the Amazon is a tropical rainforest; foods are exported around the world (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/foods-from-tropical-rainforests" },
    { id: "OAK-NUT", text: "Oak National Academy, Brazil nut production (Year 5): Brazil nuts are found in Peru, Brazil, Ecuador and Colombia; the Brazil nut tree flowers for a single day each year; the flowers are pollinated by the Euglossine bee; the flowers slowly develop into fruit (pods) (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/brazil-nut-production" },
    { id: "OAK-PPL", text: "Oak National Academy, People of the Amazon rainforest (Year 5): there are different types of settlement; most people live in a few cities along the Amazon River and other major rivers; Manaus is the largest city in the Amazon region, with a large port and an international airport; many Indigenous people live a modern lifestyle with a range of jobs; there are challenges facing Indigenous peoples (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/people-of-the-amazon-rainforest" },
    { id: "OAK-DEB", text: "Oak National Academy, Debating the future of the Amazon rainforest (Year 5): factors inform the deforestation debate and some people have more opportunity than others to influence decision making; Brazil's official language is Portuguese because Brazil used to be a Portuguese colony (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks2/units/south-america-why-does-the-amazon-matter/lessons/debating-the-future-of-the-amazon-rainforest" },
    { id: "OAK-PROT", text: "Oak National Academy, Protecting our rainforests (Year 5): rainforests are important, they face threats, and people take action to protect them; choosing responsibly sourced rainforest products helps, building roads does not (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/protecting-our-rainforests" },
    { id: "OAK-TROP", text: "Oak National Academy, Tropical and temperate rainforests (Year 5): tropical and temperate rainforests differ in location and have different plants and animals (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/tropical-and-temperate-rainforests" },
    { id: "NG-RF", text: "National Geographic Education, Rainforests explained: a rainforest has four key layers, emergent, upper canopy, understory and forest floor; emergent trees as tall as 60 metres grow far apart; on the dark forest floor few plants grow and decaying matter feeds tree roots (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/rainforests-explained/" },
    { id: "RGS-IND", text: "Royal Geographical Society, The indigenous people of the Amazon rainforest (Brazil module): a lesson on what the term indigenous people means and on the role they play in Brazil's culture; not everyone chooses to live in a city (checked 23 Dec 2026).", url: "https://www.rgs.org/schools/teaching-resources/brazil/the-indigenous-people-of-the-amazon-rainforest" },
    { id: "EBSCO-RF", text: "EBSCO Research Starters, Tropical rainforests (secondary): only about 1 percent of sunlight that strikes the upper canopy reaches the forest floor (checked 23 Dec 2026, secondary source).", url: "https://www.ebsco.com/research-starters/earth-and-atmospheric-sciences/tropical-rainforests" },
    { id: "RC-RF", text: "Rainforest Concern (secondary): on average only 2 percent of sunlight reaches the forest floor, and rainforests are warm, typically 24 to 27 degrees Celsius (checked 23 Dec 2026, secondary source).", url: "https://www.rainforestconcern.org/understandingrainforest/keyrainforestinformation" },
    { id: "GFW-RF", text: "Global Forest Watch (secondary): in the understory at most about 5 percent of the bright tropical sunshine reaches the plants there (checked 23 Dec 2026, secondary source).", url: "https://www.globalforestwatch.org/blog/forest-insights/tropical-rainforest-ecology-and-threats/" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-amazon", subject: "social", geo: true, year: 5, strand: "Geography: A region of South America", title: "The Amazon in Brazil", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "where-is-the-amazon", [
        { say: "There are seven continents. The Amazon rainforest is in South America and spans several countries.", svg: gaAmazonSVG("The Amazon region", 1), fact: "The Amazon rainforest is in South America and spans several countries (Oak National Academy).", words: [["continent", "a very large area of land on Earth"], ["region", "a part of the world with something in common"]] },
        { say: "Brazil is a country in South America. We study the Amazon as a region of Brazil.", svg: tpCards("Our region", [["Continent", "South America"], ["Country", "Brazil"]], ["#17856b", "#2f5fd0"]), predict: P("Which continent is Brazil in?", ["South America", "Africa"], 0, "South America."), fact: "Oak studies the Amazon as a region of Brazil, which is in South America (Oak National Academy).", words: [["country", "an area with its own government"]] },
        { say: "The Atlantic is an ocean. Brazil has a long coast on that side of South America.", svg: gaAmazonSVG("Brazil and the ocean", 1), fact: "The Atlantic is one of the world's oceans (Oak National Academy).", words: [["ocean", "a very large body of salt water"]] },
        { say: "Geographers use different sources to investigate a place: maps, atlases, photos and information books.", svg: tpChain(["Map", "Photo", "Book"]), fact: "Different sources of information can be used to investigate the location and features of the Amazon (Oak National Academy).", words: [["source", "where information comes from"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "South America or not?", hint: "Is the country in South America?",
        bins: [{ id: "s", label: "South America" }, { id: "n", label: "Not South America" }],
        items: [{ id: "a", label: "Brazil", icon: "home", bin: "s" }, { id: "b", label: "Peru", icon: "home", bin: "s" }, { id: "c", label: "Colombia", icon: "home", bin: "s" }, { id: "d", label: "United Kingdom", icon: "home", bin: "n" }, { id: "e", label: "Italy", icon: "home", bin: "n" }, { id: "f", label: "Switzerland", icon: "home", bin: "n" }] }, SORTCFG) }, [
        Q("How many continents are there?", "7", [["5", "number-swap"], ["9", "number-swap"]], "Seven.", "OAK-LOC"),
        Q("Which continent is the Amazon rainforest in?", "South America", [["Europe", "place-swap"], ["Antarctica", "place-swap"]], "South America.", "OAK-LOC"),
        Q("Which country do we study the Amazon region of?", "Brazil", [["Italy", "place-swap"], ["Switzerland", "place-swap"]], "Brazil.", "OAK-UNIT"),
        Q("Which of these is an ocean?", "Atlantic", [["North", "word-guess"], ["Baltic", "word-guess"]], "The Atlantic.", "OAK-LOC"),
        Q("Does the Amazon rainforest lie in just one country?", "No, it spans several countries", [["Yes, only Brazil", "false-certainty"], ["Yes, only Peru", "false-certainty"]], "Several countries.", "OAK-LOC"),
        Q("What is a continent?", "A very large area of land on Earth", [["A very small island", "word-guess"], ["A type of weather", "word-guess"]], "Large land area.", "OAK-LOC", true)
      ]),
      lv(2, "observe", "layers-of-the-rainforest", [
        { say: "The rainforest is a biome with its own climate and its own living things.", svg: tpCards("Rainforest", [["Biome", "Own climate"], ["Home", "Plants, animals"]], ["#17856b", "#2f5fd0"]), fact: "The rainforest is a biome with a distinctive climate and ecosystem (Oak National Academy).", words: [["biome", "a large region with similar climate, plants and animals"]] },
        { say: "It has four layers. From top to bottom they are the emergent layer, canopy, understory and forest floor.", svg: gaAmazonSVG("Four layers", 0), predict: P("Which layer is at the very top?", ["Emergent", "Forest floor"], 0, "Emergent."), fact: "The four layers from top to bottom are emergent, canopy, understory and forest floor (Oak National Academy).", words: [["layer", "one level in a stack"], ["canopy", "the leafy roof of the forest"]] },
        { say: "Emergent trees can be as tall as 60 metres and grow far apart, above the canopy.", svg: tpCards("Emergent", [["Height", "Up to 60 m"], ["Spacing", "Far apart"]], ["#2f5fd0", "#8a4a9e"]), fact: "Emergent trees as tall as 60 metres grow far apart (National Geographic Education).", words: [["emergent", "growing up above the rest"]] },
        { say: "Below are smaller trees and shrubs in the understory. On the dark floor few plants grow and dead things decompose.", svg: tpCards("Lower layers", [["Understory", "Small trees, shrubs"], ["Floor", "Dark, decaying"]], ["#17856b", "#c8761f"]), fact: "The understory has smaller trees and shrubs; dead plants and animals decompose on the dark forest floor (Oak National Academy).", words: [["decompose", "to break down and rot"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Upper or lower layers?", hint: "Is it near the top or the bottom?",
        bins: [{ id: "u", label: "Upper layers" }, { id: "l", label: "Lower layers" }],
        items: [{ id: "a", label: "Trees up to 60 m, far apart", icon: "block", bin: "u" }, { id: "b", label: "The emergent layer", icon: "block", bin: "u" }, { id: "c", label: "The leafy roof, the canopy", icon: "paper", bin: "u" }, { id: "d", label: "Smaller trees and shrubs", icon: "paper", bin: "l" }, { id: "e", label: "Dead plants decompose", icon: "pen", bin: "l" }, { id: "f", label: "Dark, few plants grow", icon: "pen", bin: "l" }] }, SORTCFG) }, [
        Q("Which rainforest layer is at the top?", "Emergent", [["Forest floor", "word-guess"], ["Understory", "word-guess"]], "Emergent.", "OAK-FEAT"),
        Q("How many layers does the rainforest have?", "4", [["2", "number-swap"], ["7", "number-swap"]], "Four.", "OAK-FEAT"),
        Q("Which layer is made up of smaller trees and shrubs?", "Understory", [["Emergent", "word-guess"], ["Canopy", "word-guess"]], "Understory.", "OAK-FEAT"),
        Q("Where do dead plants and animals mostly decompose?", "On the forest floor", [["In the emergent layer", "place-swap"], ["In the canopy", "place-swap"]], "Forest floor.", "OAK-FEAT"),
        Q("How tall can emergent trees be?", "As tall as 60 metres", [["Only 6 metres", "number-swap"], ["600 metres", "number-swap"]], "Up to 60 m.", "NG-RF"),
        Q("What is a biome?", "A large region with similar climate, plants and animals", [["A kind of boat", "word-guess"], ["A single tree", "word-guess"]], "Similar life.", "OAK-FEAT", true)
      ]),
      lv(3, "infer", "why-tropical-foods", [
        { say: "The Amazon lies in both the northern and southern hemispheres.", svg: tpCards("Hemispheres", [["North", "Part of it"], ["South", "Part of it"]], ["#2f5fd0", "#c8761f"]), fact: "The Amazon rainforest is in the northern and southern hemispheres and in South America (Oak National Academy).", words: [["hemisphere", "half of the Earth"]] },
        { say: "The Equator divides the hemispheres. So the Equator must pass through the region. That is why it is hot and tropical.", svg: tpChain(["Both hemispheres", "Equator between", "Hot, tropical"]), predict: P("What divides the hemispheres?", ["The Equator", "The Alps"], 0, "The Equator."), fact: "The Amazon is a tropical rainforest (Oak National Academy).", words: [["tropical", "hot and wet, near the Equator"]] },
        { say: "Bananas need a hot climate to grow. Chocolate also comes from a tropical rainforest plant.", svg: tpCards("Tropical foods", [["Bananas", "Need heat"], ["Chocolate", "From a plant"]], ["#c8761f", "#8a4a9e"]), fact: "Chocolate and bananas come from plants that grow in tropical rainforests (Oak National Academy).", words: [["export", "to send goods to another country"]] },
        { say: "The UK has a temperate climate. Blackberries and pears are not rainforest plants.", svg: tpCards("Our climate", [["UK", "Temperate"], ["Amazon", "Tropical"]], ["#17856b", "#c8432f"]), fact: "The UK has a temperate climate; blackberries and pears do not come from tropical rainforest plants (Oak National Academy).", words: [["temperate", "mild, not very hot or cold"]] }
      ], { engine: "explain", cfg: { title: "Why tropical foods grow there", hint: "Hot places, tropical plants.", cases: [
        { story: "Amazon: hot places and the Equator.", slots: [
          SL("The Amazon is in the northern and southern...", "hemispheres", [["oceans", "word-guess"], ["mountains", "word-guess"]], "Hemispheres."),
          SL("The Equator divides the...", "hemispheres", [["continents", "word-guess"], ["countries", "word-guess"]], "Hemispheres."),
          SL("The rainforest climate is...", "tropical", [["polar", "word-guess"], ["temperate", "word-guess"]], "Tropical."),
          SL("So the Amazon is...", "hot and tropical", [["cold and dry", "false-certainty"], ["freezing", "false-certainty"]], "Hot and tropical.")] },
        { story: "Amazon: foods and climates.", slots: [
          SL("Bananas need a hot...", "climate", [["rock", "word-guess"], ["road", "word-guess"]], "Climate."),
          SL("Chocolate comes from a plant of the tropical...", "rainforest", [["desert", "word-guess"], ["tundra", "word-guess"]], "Rainforest."),
          SL("The UK has a... climate", "temperate", [["tropical", "word-guess"], ["polar", "word-guess"]], "Temperate."),
          SL("Pears are not tropical rainforest...", "plants", [["oceans", "word-guess"], ["cities", "word-guess"]], "Plants.")] }
      ] } }, [
        Q("In which hemispheres is the Amazon rainforest?", "Both northern and southern", [["Only northern", "false-certainty"], ["Only southern", "false-certainty"]], "Both.", "OAK-FEAT"),
        Q("What type of rainforest is the Amazon?", "Tropical", [["Temperate", "word-guess"], ["Polar", "word-guess"]], "Tropical.", "OAK-FOOD"),
        Q("Which climate does the UK have?", "Temperate", [["Tropical", "word-guess"], ["Dry", "word-guess"]], "Temperate.", "OAK-FOOD"),
        Q("Which two come from tropical rainforest plants?", "Chocolate and bananas", [["Blackberries and pears", "material-guess"], ["Pears and bananas", "material-guess"]], "Chocolate and bananas.", "OAK-FOOD"),
        Q("What kind of climate do bananas need to grow?", "A hot climate", [["A frozen climate", "false-certainty"], ["A polar climate", "false-certainty"]], "Hot.", "OAK-FOOD"),
        Q("What does hemisphere mean?", "Half of the Earth", [["A kind of tree", "word-guess"], ["A type of food", "word-guess"]], "Half of Earth.", "OAK-FEAT", true)
      ]),
      lv(4, "evidence", "check-amazon-claims", [
        { say: "Claim one: everyone in the Amazon lives in small, isolated settlements. Oak says most people live in a few cities, such as Manaus.", svg: tpCards("Check", [["Claim", "All isolated"], ["Oak says", "Mostly cities"]], ["#c8432f", "#17856b"]), fact: "Most people in the Amazon rainforest live in a few cities such as Manaus in Brazil (Oak National Academy).", words: [["settlement", "a place where people live"]] },
        { say: "Claim two: all Indigenous peoples live traditional lifestyles. Oak says many live a modern lifestyle with a range of jobs.", svg: tpCards("Check", [["Claim", "All traditional"], ["Oak says", "Many modern"]], ["#c8432f", "#17856b"]), fact: "Many Indigenous people in the Amazon live a modern lifestyle and have a range of jobs (Oak National Academy).", words: [["Indigenous", "belonging to a place from the earliest times"]] },
        { say: "Claim three: the Amazon rainforest is only in Brazil. It spans several countries.", svg: tpChain(["Brazil", "Peru", "Colombia"]), fact: "The Amazon rainforest spans several countries; Brazil nuts are found in Peru, Brazil, Ecuador and Colombia (Oak National Academy).", words: [["span", "to stretch across"]] },
        { say: "Good geographers check a claim against a source before they believe it.", svg: tpChain(["Claim", "Check a source", "Decide"]), fact: "Different sources of information can be used to investigate the Amazon (Oak National Academy).", words: [["claim", "something said to be true"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Amazon: Ana says everyone lives in small, isolated settlements.", "Is Ana right?", "No, most people live in a few cities such as Manaus", [["Yes, nobody lives in a city", "overclaim"], ["Yes, all live in huts", "overclaim"]], "Mostly cities.", "OAK-PPL"),
        CL("Amazon: Ben says all Indigenous people there live traditional lifestyles.", "Is Ben right?", "No, many live a modern lifestyle with different jobs", [["Yes, all of them", "overclaim"], ["Yes, none have jobs", "overclaim"]], "Many modern.", "OAK-PPL"),
        CL("Amazon: Cleo says the rainforest is only in Brazil.", "Is Cleo right?", "No, it spans several countries", [["Yes, only Brazil", "overclaim"], ["Yes, only Peru", "overclaim"]], "Several countries.", "OAK-LOC")
      ] } }, [
        Q("Where do most people in the Amazon live?", "In a few cities such as Manaus", [["In tiny isolated huts", "false-certainty"], ["On the forest floor", "false-certainty"]], "Cities.", "OAK-PPL"),
        Q("Do all Indigenous peoples of the Amazon live traditional lifestyles?", "No", [["Yes", "false-certainty"], ["Yes, every one", "false-certainty"]], "No.", "OAK-PPL"),
        Q("Is the Amazon rainforest in just one country?", "No, in several", [["Yes, only Brazil", "false-certainty"], ["Yes, only Ecuador", "false-certainty"]], "Several.", "OAK-LOC"),
        Q("What should a geographer do with a claim?", "Check it against a source", [["Believe it at once", "false-certainty"], ["Ignore it", "false-certainty"]], "Check it.", "OAK-LOC"),
        Q("What does span mean?", "To stretch across", [["To dig down", "word-guess"], ["To shrink", "word-guess"]], "Stretch across.", "OAK-LOC"),
        Q("What does Indigenous mean?", "Belonging to a place from the earliest times", [["Arriving last", "word-guess"], ["Living in a city only", "word-guess"]], "Belonging to a place.", "RGS-IND", true)
      ]),
      lv(5, "explain", "brazil-nut-story", [
        { say: "Brazil nuts grow on trees found in Peru, Brazil, Ecuador and Colombia.", svg: tpCards("Brazil nuts", [["Where", "Four countries"], ["From", "A big tree"]], ["#17856b", "#c8761f"]), fact: "Brazil nuts are found in Peru, Brazil, Ecuador and Colombia (Oak National Academy).", words: [["pod", "a hard fruit case with seeds inside"]] },
        { say: "Step one. The tree flowers for just one day each year.", svg: tpChain(["1. One day", "flowers"]), predict: P("How long do the flowers last each year?", ["A single day", "All year"], 0, "A single day."), fact: "The Brazil nut tree flowers for a single day each year (Oak National Academy).", words: [["flower", "the part of a plant that makes seeds"]] },
        { say: "Step two. The flowers are pollinated by the Euglossine bee.", svg: tpChain(["1. One day", "2. Euglossine bee"]), fact: "The flowers of the Brazil nut tree are pollinated by the Euglossine bee (Oak National Academy).", words: [["pollinate", "to carry pollen so a flower can make seeds"]] },
        { say: "Step three. The flowers slowly develop into fruit, called pods. The tree and the bee depend on each other.", svg: tpChain(["1. Flower", "2. Bee", "3. Pods"]), fact: "The flowers slowly develop into fruit (pods) (Oak National Academy).", words: [["interdependent", "depending on each other"]] }
      ], { engine: "predict", cfg: { title: "Brazil nut steps", beats: [
        { say: "The tree flowers once a year. For how long?", svg: tpChain(["Flowering", "?"]), reveal: tpChain(["Flowering", "1 day"]), predict: P("How long?", ["A single day", "Six months", "Ten years"], 0, "One day.") },
        { say: "Who pollinates the flowers?", svg: tpChain(["Pollination", "?"]), reveal: tpChain(["Pollination", "Euglossine bee"]), predict: P("Which animal?", ["Euglossine bee", "A jaguar", "A fish"], 0, "The Euglossine bee.") },
        { say: "What do the flowers become?", svg: tpChain(["Flowers", "?"]), reveal: tpChain(["Flowers", "Pods"]), predict: P("What?", ["Fruit, called pods", "Rocks", "Rivers"], 0, "Pods.") }
      ] } }, [
        Q("How long does a Brazil nut tree flower each year?", "For a single day", [["For the whole year", "number-swap"], ["For ten years", "number-swap"]], "One day.", "OAK-NUT"),
        Q("Which bee pollinates Brazil nut flowers?", "The Euglossine bee", [["The honey bee only", "word-guess"], ["The bumblebee only", "word-guess"]], "Euglossine bee.", "OAK-NUT"),
        Q("What do the flowers slowly become?", "Fruit called pods", [["Rivers", "word-guess"], ["Soil", "word-guess"]], "Pods.", "OAK-NUT"),
        Q("Which country is not listed for Brazil nuts?", "Italy", [["Peru", "place-swap"], ["Ecuador", "place-swap"]], "Italy.", "OAK-NUT"),
        Q("What does pollinate mean?", "To carry pollen so a flower can make seeds", [["To cut down a tree", "word-guess"], ["To pick fruit", "word-guess"]], "Carry pollen.", "OAK-NUT"),
        Q("What does interdependent mean?", "Depending on each other", [["Standing alone", "word-guess"], ["Very tall", "word-guess"]], "Depending on each other.", "OAK-NUT", true)
      ]),
      lv(6, "compare", "amazon-and-the-uk", [
        { say: "Comparing means finding similarities and differences. Let us compare the Amazon with the UK.", svg: tpCards("Compare", [["Alike", "Both have settlements"], ["Different", "Climate"]], ["#17856b", "#c8761f"]), fact: "There are similarities and differences between lifestyles in the Amazon rainforest and the UK (Oak National Academy).", words: [["compare", "to say how things are alike and different"]] },
        { say: "Climates differ. The Amazon is tropical. The UK is temperate.", svg: tpCards("Climate", [["Amazon", "Tropical"], ["UK", "Temperate"]], ["#c8432f", "#2f5fd0"]), predict: P("Which climate does the UK have?", ["Temperate", "Tropical"], 0, "Temperate."), fact: "The UK has a temperate climate and the Amazon is a tropical rainforest (Oak National Academy).", words: [["climate", "average weather over 30 years"]] },
        { say: "Both have different types of settlement. In the Amazon there are cities along the great rivers, and Manaus is the largest.", svg: gaAmazonSVG("A city on a river", 1), fact: "Manaus is the largest city in the Amazon region (Oak National Academy).", words: [["port", "a harbour where ships load and unload"]] },
        { say: "Languages differ too. Brazil's official language is Portuguese because Brazil used to be a Portuguese colony.", svg: tpChain(["Portugal", "Colony", "Portuguese"]), fact: "Brazil's official language is Portuguese because Brazil used to be a Portuguese colony (Oak National Academy).", words: [["colony", "a place controlled by another country"]] }
      ], { engine: "explain", cfg: { title: "Amazon and UK", hint: "Alike and different.", cases: [
        { story: "Amazon: comparing with the UK.", slots: [
          SL("When we compare we find similarities and...", "differences", [["nothing", "false-certainty"], ["rivers", "word-guess"]], "Differences."),
          SL("The Amazon climate is...", "tropical", [["temperate", "word-guess"], ["polar", "word-guess"]], "Tropical."),
          SL("The UK climate is...", "temperate", [["tropical", "word-guess"], ["polar", "word-guess"]], "Temperate."),
          SL("Both have different types of...", "settlement", [["glaciers", "word-guess"], ["oceans", "word-guess"]], "Settlement.")] },
        { story: "Amazon: Brazil's language.", slots: [
          SL("Brazil's official language is...", "Portuguese", [["English", "word-guess"], ["Italian", "word-guess"]], "Portuguese."),
          SL("Brazil used to be a Portuguese...", "colony", [["lake", "word-guess"], ["mountain", "word-guess"]], "Colony."),
          SL("A colony is controlled by...", "another country", [["a river", "word-guess"], ["a forest", "word-guess"]], "Another country."),
          SL("So the language came from...", "Portugal", [["Peru", "person-swap"], ["the Atlantic", "place-swap"]], "Portugal.")] }
      ] } }, [
        Q("What do we do when we compare two places?", "Find similarities and differences", [["Only find differences", "overclaim"], ["Only find similarities", "overclaim"]], "Both.", "OAK-PPL"),
        Q("Which climate does the Amazon rainforest have?", "Tropical", [["Temperate", "word-guess"], ["Polar", "word-guess"]], "Tropical.", "OAK-FOOD"),
        Q("What is the official language of Brazil?", "Portuguese", [["English", "word-guess"], ["Spanish", "word-guess"]], "Portuguese.", "OAK-DEB"),
        Q("Why is Portuguese the official language of Brazil?", "Brazil used to be a Portuguese colony", [["Portugal used to be a colony of Brazil", "person-swap"], ["Many Brazilians go to Portugal on holiday", "false-certainty"]], "Colony.", "OAK-DEB"),
        Q("Which is the largest city in the Amazon region?", "Manaus", [["Venice", "place-swap"], ["Milan", "place-swap"]], "Manaus.", "OAK-PPL"),
        Q("What does colony mean?", "A place controlled by another country", [["A kind of rainforest", "word-guess"], ["A type of bee", "word-guess"]], "Controlled by another country.", "OAK-DEB", true)
      ]),
      lv(7, "calculate", "amazon-sums", [
        { say: "There are 7 continents. North America and South America are 2 of them. How many continents are the others?", svg: tpChain(["7 - 2", "= ?"]), predict: P("What is 7 - 2?", ["5", "9", "14"], 0, "5."), fact: "There are seven continents (Oak National Academy).", words: [["difference", "what is left after taking away"]] },
        { say: "Brazil nuts are found in 4 countries. Brazil is one of them. How many are the others?", svg: tpChain(["4 - 1", "= ?"]), predict: P("What is 4 - 1?", ["3", "5", "4"], 0, "3."), fact: "Brazil nuts are found in Peru, Brazil, Ecuador and Colombia (Oak National Academy).", words: [["total", "all of them added together"]] },
        { say: "The tree flowers for one day each year. How many flowering days in 5 years?", svg: tpChain(["1 x 5", "= ?"]), predict: P("What is 1 x 5?", ["5", "6", "1"], 0, "5."), fact: "The Brazil nut tree flowers for a single day each year (Oak National Academy).", words: [["multiply", "to add the same number again and again"]] },
        { say: "The rainforest has 4 layers. The emergent layer is the top one. How many layers are below it?", svg: tpChain(["4 - 1", "= ?"]), fact: "The four layers are emergent, canopy, understory and forest floor (Oak National Academy).", words: [["below", "lower than"]] }
      ], { engine: "predict", cfg: { title: "Amazon sums", beats: [
        { say: "There are 7 continents. Take away North and South America.", svg: tpChain(["7 - 2", "?"]), reveal: tpChain(["7 - 2", "5 continents"]), predict: P("How many?", ["5", "9", "14"], 0, "5.") },
        { say: "Brazil nuts are found in 4 countries. Take away Brazil.", svg: tpChain(["4 - 1", "?"]), reveal: tpChain(["4 - 1", "3 countries"]), predict: P("How many?", ["3", "5", "4"], 0, "3.") },
        { say: "One flowering day a year, for 5 years.", svg: tpChain(["1 x 5", "?"]), reveal: tpChain(["1 x 5", "5 days"]), predict: P("How many days?", ["5", "6", "1"], 0, "5.") }
      ] } }, [
        Q("What is 7 minus 2?", "5", [["9", "calc-slip"], ["14", "calc-slip"]], "5.", "OAK-LOC"),
        Q("What is 4 minus 1?", "3", [["5", "calc-slip"], ["4", "calc-slip"]], "3.", "OAK-NUT"),
        Q("A tree flowers 1 day a year. How many flowering days in 5 years?", "5", [["6", "calc-slip"], ["1", "calc-slip"]], "5 days.", "OAK-NUT"),
        Q("How many rainforest layers are below the emergent layer?", "3", [["4", "calc-slip"], ["5", "calc-slip"]], "3.", "OAK-FEAT"),
        Q("How many continents are there altogether?", "7", [["17", "number-swap"], ["70", "number-swap"]], "Seven.", "OAK-LOC"),
        Q("What does multiply mean?", "To add the same number again and again", [["To take away", "word-guess"], ["To split into parts", "word-guess"]], "Repeated adding.", "OAK-NUT", true)
      ]),
      lv(8, "interpret", "physical-or-human-amazon", [
        { say: "A map or photo of the Amazon shows physical features made by nature.", svg: gaAmazonSVG("Physical features", 1), fact: "Different sources can be used to investigate the location and features of the Amazon (Oak National Academy).", words: [["physical feature", "something in a place made by nature"]] },
        { say: "The rainforest and the great river are physical features.", svg: tpCards("Physical", [["Forest", "Rainforest"], ["Water", "Amazon River"]], ["#17856b", "#2f5fd0"]), predict: P("Which is a physical feature?", ["The river", "The airport"], 0, "The river."), fact: "Most people live in cities along the Amazon River and other major rivers (Oak National Academy).", words: [["river", "a large stream of water flowing to the sea"]] },
        { say: "Cities, ports and airports are human features. Manaus has a large port and an international airport.", svg: tpCards("Human", [["City", "Manaus"], ["Links", "Port, airport"]], ["#c8432f", "#8a4a9e"]), fact: "Manaus has a large port and an international airport (Oak National Academy).", words: [["human feature", "something in a place made by people"]] },
        { say: "Many rainforest products are exported from Manaus all over the world, and electronics and other goods are made there.", svg: tpChain(["Manaus", "Port", "The world"]), fact: "Rainforest products are exported from Manaus all over the world and goods are manufactured there (Oak National Academy).", words: [["manufacture", "to make goods in a factory"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Physical or human?", hint: "Made by nature, or by people?",
        bins: [{ id: "p", label: "Physical" }, { id: "h", label: "Human" }],
        items: [{ id: "a", label: "The rainforest", icon: "paper", bin: "p" }, { id: "b", label: "The Amazon River", icon: "waves", bin: "p" }, { id: "c", label: "The canopy layer", icon: "paper", bin: "p" }, { id: "d", label: "Manaus", icon: "home", bin: "h" }, { id: "e", label: "A large port", icon: "ruler", bin: "h" }, { id: "f", label: "An international airport", icon: "ruler", bin: "h" }] }, SORTCFG) }, [
        Q("Which is a physical feature of the Amazon?", "The river", [["The airport", "word-guess"], ["The port", "word-guess"]], "River.", "OAK-PPL"),
        Q("Which is a human feature of the Amazon region?", "A large port", [["The canopy", "word-guess"], ["The forest floor", "word-guess"]], "Port.", "OAK-PPL"),
        Q("What does Manaus have?", "A large port and an international airport", [["A mountain range", "false-certainty"], ["A glacier", "false-certainty"]], "Port and airport.", "OAK-PPL"),
        Q("What is made in Manaus?", "Electronics and other goods", [["Only bananas", "false-certainty"], ["Only snow", "false-certainty"]], "Goods.", "OAK-PPL"),
        Q("What does manufacture mean?", "To make goods in a factory", [["To grow a tree", "word-guess"], ["To fly a plane", "word-guess"]], "Make goods.", "OAK-PPL"),
        Q("What does human feature mean?", "Something in a place made by people", [["Something made by nature", "word-guess"], ["Something very old", "word-guess"]], "Made by people.", "OAK-PPL", true)
      ]),
      lv(9, "distinguish", "why-amazon-sources-differ", [
        { say: "Sources can give different numbers. How much sunlight reaches the forest floor? EBSCO says about 1 percent. Rainforest Concern says on average 2 percent.", svg: tpCards("Sunlight", [["EBSCO", "About 1%"], ["Rainforest Concern", "About 2%"]], ["#2f5fd0", "#c8761f"]), fact: "EBSCO says about 1 percent of sunlight reaches the floor; Rainforest Concern says on average 2 percent (both secondary).", words: [["percent", "parts in every hundred"]] },
        { say: "Global Forest Watch says at most about 5 percent reaches the understory. That is a different layer, so it does not clash with the floor numbers.", svg: tpCards("Layer matters", [["Understory", "At most 5%"], ["Floor", "1% to 2%"]], ["#17856b", "#8a4a9e"]), predict: P("Why can 5% and 2% both be fair?", ["They measure different layers", "One must be wrong"], 0, "Different layers."), fact: "Global Forest Watch says at most about 5 percent of the sunshine reaches the understory (secondary).", words: [["measure", "to find out how much or how big"]] },
        { say: "Sources agree on the four layers. Oak, National Geographic and others all say emergent, canopy, understory and forest floor.", svg: tpChain(["Oak", "National Geographic", "Four layers"]), fact: "Oak and National Geographic Education both describe four layers (Oak National Academy; National Geographic Education).", words: [["agree", "to say the same thing"]] },
        { say: "When numbers differ, ask which layer, who measured, and whether the figure is exact or about.", svg: tpChain(["Which layer", "Who measured", "Exact or about"]), fact: "Numbers from different sources may differ for good reasons; check what each one measured.", words: [["reliable", "something you can trust"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Amazon: Dev says every source gives the same sunlight number for the forest floor.", "Is Dev right?", "No, one says about 1 percent and another about 2 percent", [["Yes, always exactly 5 percent", "overclaim"], ["Yes, all say 50 percent", "overclaim"]], "They differ.", "RC-RF"),
        CL("Amazon: Eve says 5 percent in the understory proves the floor figure is wrong.", "Is Eve right?", "No, the understory and the floor are different layers", [["Yes, layers never matter", "overclaim"], ["Yes, 5 is always right", "overclaim"]], "Different layers.", "GFW-RF"),
        CL("Amazon: Fin says sources disagree about how many layers a rainforest has.", "Is Fin right?", "No, Oak and National Geographic both say four", [["Yes, they say two", "overclaim"], ["Yes, they say nine", "overclaim"]], "Four.", "NG-RF")
      ] } }, [
        Q("What does EBSCO say reaches the forest floor?", "About 1 percent of sunlight", [["About 50 percent", "number-swap"], ["All of it", "number-swap"]], "About 1%.", "EBSCO-RF"),
        Q("What does Rainforest Concern say on average reaches the floor?", "2 percent", [["20 percent", "number-swap"], ["100 percent", "number-swap"]], "2%.", "RC-RF"),
        Q("What does Global Forest Watch say about the understory?", "At most about 5 percent reaches it", [["Half reaches it", "number-swap"], ["None reaches it", "number-swap"]], "At most about 5%.", "GFW-RF"),
        Q("How many layers do Oak and National Geographic Education both describe?", "Four", [["Two", "number-swap"], ["Nine", "number-swap"]], "Four.", "NG-RF"),
        Q("Why might two numbers about sunlight differ?", "They may measure different layers or use different methods", [["Because the Sun changes shape", "false-certainty"], ["Because nobody measures", "false-certainty"]], "Different measuring.", "GFW-RF"),
        Q("What does reliable mean?", "Something you can trust", [["Something very loud", "word-guess"], ["Something very old", "word-guess"]], "Trustworthy.", "NG-RF", true)
      ]),
      lv(10, "imagine", "a-brazil-nut-journey", [
        { say: "Imagine a Brazil nut tree in the rainforest. Once a year its flowers open for a single day.", svg: tpChain(["Flowers", "1 day"]), fact: "The Brazil nut tree flowers for a single day each year (Oak National Academy).", words: [["harvest", "to gather a crop"]] },
        { say: "Then the Euglossine bee carries pollen. Slowly the flowers become pods.", svg: tpChain(["Bee", "Pollen", "Pods"]), predict: P("What do the flowers become?", ["Pods", "Leaves"], 0, "Pods."), fact: "The flowers are pollinated by the Euglossine bee and slowly develop into pods (Oak National Academy).", words: [["pod", "a hard fruit case with seeds inside"]] },
        { say: "The nuts are harvested and sent to a port such as Manaus, which has a large port and an international airport.", svg: gaAmazonSVG("To the port", 1), fact: "Manaus has a large port and an international airport (Oak National Academy).", words: [["transport", "to carry goods from place to place"]] },
        { say: "From there the products are exported. Brazil nuts and other rainforest products are sold around the world, including in the UK.", svg: tpChain(["Rainforest", "Port", "The world"]), fact: "Rainforest products are exported from Manaus all over the world (Oak National Academy).", words: [["import", "to bring goods in from another country"]] }
      ], { engine: "explain", cfg: { title: "A Brazil nut journey", hint: "Flower, pod, port, world.", cases: [
        { story: "Amazon: growing the nut.", slots: [
          SL("The tree flowers for a single...", "day", [["year", "number-swap"], ["month", "number-swap"]], "Day."),
          SL("The flowers are pollinated by the...", "Euglossine bee", [["jaguar", "word-guess"], ["whale", "word-guess"]], "Bee."),
          SL("The flowers slowly become...", "pods", [["rocks", "word-guess"], ["rivers", "word-guess"]], "Pods."),
          SL("Brazil nuts are found in Peru, Brazil, Ecuador and...", "Colombia", [["Italy", "place-swap"], ["France", "place-swap"]], "Colombia.")] },
        { story: "Amazon: sending it to the world.", slots: [
          SL("Nuts are carried to a city with a large...", "port", [["glacier", "word-guess"], ["volcano", "word-guess"]], "Port."),
          SL("One such city is...", "Manaus", [["Venice", "place-swap"], ["Brescia", "place-swap"]], "Manaus."),
          SL("The products are then...", "exported", [["frozen", "word-guess"], ["buried", "word-guess"]], "Exported."),
          SL("They travel all over the...", "world", [["pod", "word-guess"], ["bee", "word-guess"]], "World.")] }
      ] } }, [
        Q("How long do Brazil nut flowers last each year?", "A single day", [["All year", "number-swap"], ["Ten days", "number-swap"]], "One day.", "OAK-NUT"),
        Q("What do the flowers develop into?", "Pods", [["Roots", "word-guess"], ["Clouds", "word-guess"]], "Pods.", "OAK-NUT"),
        Q("Which city has a large port and an international airport?", "Manaus", [["Brescia", "place-swap"], ["Ortisei", "place-swap"]], "Manaus.", "OAK-PPL"),
        Q("What does export mean?", "To send goods to another country", [["To eat goods", "word-guess"], ["To grow goods", "word-guess"]], "Send out.", "OAK-FOOD"),
        Q("What does harvest mean?", "To gather a crop", [["To plant a seed", "word-guess"], ["To cut a road", "word-guess"]], "Gather.", "OAK-NUT"),
        Q("What does transport mean?", "To carry goods from place to place", [["To make a flower", "word-guess"], ["To count seeds", "word-guess"]], "Carry.", "OAK-PPL", true)
      ]),
      lv(11, "connect", "amazon-joined-up", [
        { say: "The rainforest is a biome, and it sits in the tropical climate zone you met earlier.", svg: tpCards("Links", [["Biome", "Rainforest"], ["Climate", "Tropical"]], ["#17856b", "#c8432f"]), fact: "The Amazon is a tropical rainforest, a biome with a distinctive climate and ecosystem (Oak National Academy).", words: [["connect", "to join ideas together"]] },
        { say: "It links to trade. Bananas, chocolate and Brazil nuts are exported around the world.", svg: tpChain(["Rainforest", "Port", "Shops"]), fact: "Foods from tropical rainforests are exported around the world (Oak National Academy).", words: [["trade", "buying and selling goods"]] },
        { say: "People debate the future of the rainforest. Some people have more chance than others to influence decisions.", svg: tpCards("Debate", [["Deforestation", "A big debate"], ["Voices", "Not all equal"]], ["#8a4a9e", "#c8761f"]), predict: P("Do all people have the same chance to influence decisions?", ["No, some have more opportunity", "Yes, exactly the same"], 0, "Some have more."), fact: "Some people have more opportunity than others to influence decision making in the deforestation debate (Oak National Academy).", words: [["deforestation", "cutting down large areas of forest"]] },
        { say: "Choosing responsibly sourced rainforest products helps to protect rainforests. Building roads does not.", svg: tpCards("Protect", [["Helps", "Responsible sourcing"], ["Does not", "Building roads"]], ["#17856b", "#c8432f"]), fact: "Choosing responsibly sourced rainforest products helps protect rainforests; building roads does not (Oak National Academy).", words: [["protect", "to keep safe from harm"]] }
      ], { engine: "explain", cfg: { title: "Joining the Amazon", hint: "Biome, climate, trade, protection.", cases: [
        { story: "Amazon: physical links.", slots: [
          SL("The rainforest is a type of...", "biome", [["city", "word-guess"], ["road", "word-guess"]], "Biome."),
          SL("Its climate zone is...", "tropical", [["polar", "word-guess"], ["temperate", "word-guess"]], "Tropical."),
          SL("It has four...", "layers", [["oceans", "word-guess"], ["hemispheres", "word-guess"]], "Layers."),
          SL("Its most biodiverse layer is the...", "understory", [["emergent layer", "word-guess"], ["forest floor", "word-guess"]], "Understory.")] },
        { story: "Amazon: human links.", slots: [
          SL("Rainforest foods are...", "exported", [["hidden", "word-guess"], ["frozen", "word-guess"]], "Exported."),
          SL("Cutting down large forest areas is...", "deforestation", [["pollination", "word-guess"], ["manufacture", "word-guess"]], "Deforestation."),
          SL("Responsibly sourced products help to...", "protect rainforests", [["cut down forests", "false-certainty"], ["build roads", "false-certainty"]], "Protect them."),
          SL("Not everyone has equal chance to influence...", "decisions", [["bananas", "word-guess"], ["weather", "word-guess"]], "Decisions.")] }
      ] } }, [
        Q("Which biome is the Amazon?", "Tropical rainforest", [["Tundra", "word-guess"], ["Desert", "word-guess"]], "Tropical rainforest.", "OAK-FEAT"),
        Q("What does deforestation mean?", "Cutting down large areas of forest", [["Planting a garden", "word-guess"], ["Counting trees", "word-guess"]], "Cutting forest.", "OAK-DEB"),
        Q("Which action helps to protect rainforests?", "Choosing responsibly sourced products", [["Building roads", "false-certainty"], ["Cutting more trees", "false-certainty"]], "Responsible sourcing.", "OAK-PROT"),
        Q("Do all people have the same opportunity to influence decisions about the Amazon?", "No, some have more", [["Yes, exactly the same", "false-certainty"], ["Yes, children decide", "false-certainty"]], "Some have more.", "OAK-DEB"),
        Q("What does trade mean?", "Buying and selling goods", [["Digging a canal", "word-guess"], ["Drawing a map", "word-guess"]], "Buying and selling.", "OAK-FOOD"),
        Q("What does protect mean?", "To keep safe from harm", [["To make bigger", "word-guess"], ["To forget", "word-guess"]], "Keep safe.", "OAK-PROT", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-measured-amazon", [
        { say: "Some facts are fixed places and records. Brazil is in South America. Portuguese is its official language because it was a Portuguese colony.", svg: tpCards("Fixed", [["Place", "South America"], ["History", "Portuguese colony"]], ["#17856b", "#2f5fd0"]), fact: "Brazil is in South America and was a Portuguese colony (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are agreed by many sources. The rainforest has four layers.", svg: tpChain(["Oak", "National Geographic", "4 layers"]), fact: "Oak and National Geographic Education both describe four layers.", words: [["agreed", "decided or said the same by many"]] },
        { say: "Some facts are measured and change with the source. Heights and sunlight percentages depend on who measured and where.", svg: tpCards("Measured", [["Height", "Up to 60 m"], ["Sunlight", "1% to 2%"]], ["#c8432f", "#8a4a9e"]), fact: "Emergent trees as tall as 60 metres (National Geographic Education); floor sunlight about 1 or 2 percent (secondary sources).", words: [["measured", "found by using a tool"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, agreed or measured?", hint: "Which kind of fact is it?",
        bins: [{ id: "f", label: "Fixed or agreed" }, { id: "m", label: "Measured, depends on source" }],
        items: [{ id: "a", label: "Brazil is in South America", icon: "paper", bin: "f" }, { id: "b", label: "The rainforest has four layers", icon: "paper", bin: "f" }, { id: "c", label: "Brazil was a Portuguese colony", icon: "paper", bin: "f" }, { id: "d", label: "Emergent trees up to 60 m", icon: "ruler", bin: "m" }, { id: "e", label: "About 1 or 2 percent of sunlight reaches the floor", icon: "ruler", bin: "m" }, { id: "f", label: "At most about 5 percent reaches the understory", icon: "ruler", bin: "m" }] }, SORTCFG) }, [
        Q("Which of these is a fixed place fact?", "Brazil is in South America", [["Sunlight on the floor is 2 percent", "false-certainty"], ["Emergent trees reach 60 m", "false-certainty"]], "Fixed place.", "OAK-LOC"),
        Q("Which fact do several sources agree on?", "The rainforest has four layers", [["Exactly 2 percent of sunlight reaches the floor", "false-certainty"], ["The tallest tree is exactly 61 m", "false-certainty"]], "Four layers.", "NG-RF"),
        Q("Which fact depends on who measured it?", "How much sunlight reaches the floor", [["Brazil is in South America", "false-certainty"], ["The Atlantic is an ocean", "false-certainty"]], "Measured.", "EBSCO-RF"),
        Q("Why do sources sometimes give different sunlight numbers?", "They measure different layers or use different methods", [["The Sun changes colour", "false-certainty"], ["Rainforests move", "false-certainty"]], "Different measuring.", "GFW-RF"),
        Q("Is the history of Brazil's language a record or a measurement?", "A record of history", [["A measurement of height", "word-guess"], ["A measurement of sunlight", "word-guess"]], "Recorded history.", "OAK-DEB"),
        Q("What does measured mean?", "Found by using a tool", [["Told in a story", "word-guess"], ["Guessed by the wind", "word-guess"]], "Found with a tool.", "NG-RF", true)
      ])
    ]
  });
})();
