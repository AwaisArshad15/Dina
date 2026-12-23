// Geography G13: Biomes and vegetation belts. 12 levels. Prefix gt.

function gtBiomesSVG(cap, n) {
  let s = tpBg(cap, "#e3ecf4", "#eef3ec");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "start") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  if (n === 2) {
    let g = '<g data-seq="0/3" data-rise="6" data-ms="560"><rect x="110" y="44" width="150" height="40" fill="#7fbf74" stroke="' + INK + '" stroke-width="1.2"/><rect x="110" y="84" width="150" height="46" fill="#5fa763" stroke="' + INK + '" stroke-width="1.2"/><rect x="110" y="130" width="150" height="48" fill="#3f8a55" stroke="' + INK + '" stroke-width="1.2"/><rect x="110" y="178" width="150" height="20" fill="#8a6a42" stroke="' + INK + '" stroke-width="1.2"/></g>';
    g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + T(270, 68, "Canopy", 11) + T(270, 112, "Layers of plants", 11) + T(270, 158, "Dim light below", 11) + T(270, 192, "Forest floor", 11) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + T(100, 112, "Many kinds", 10, "end") + T(100, 124, "of plants", 10, "end") + "</g>";
    return s + g + kCap(cap);
  }
  const bands = [["#dbe8f3", 24, "Tundra"], ["#9fc79a", 28, "Boreal forest"], ["#cfe6a8", 28, "Temperate forest"], ["#ecdcae", 24, "Desert"], ["#c9d98c", 24, "Savannah"], ["#5fa763", 28, "Rainforest"]];
  let y = 42, bg = "", lab = "";
  bands.forEach(function (b) {
    bg += '<rect x="120" y="' + y + '" width="120" height="' + b[1] + '" fill="' + b[0] + '" stroke="' + INK + '" stroke-width="1"/>';
    lab += T(250, y + b[1] / 2 + 4, b[2], 11);
    y += b[1];
  });
  let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + bg + "</g>";
  g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + lab + T(110, 205, "Equator", 10, "end") + '<line x1="116" y1="198" x2="240" y2="198" stroke="#c8432f" stroke-width="1.4" stroke-dasharray="5 4"/></g>';
  if (n === 1) {
    g += '<g data-seq="2/3" data-rise="6" data-ms="560"><line x1="100" y1="196" x2="100" y2="46" stroke="' + INK + '" stroke-width="1.6"/><polygon points="100,42 94,54 106,54" fill="' + INK + '"/>' + T(94, 70, "North", 10, "end") + "</g>";
  }
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-BIO", text: "National Curriculum in England, geography, key stage 2: describe and understand key aspects of physical geography, including climate zones, biomes and vegetation belts (checked 23 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" },
    { id: "OAK-BZ", text: "Oak National Academy, The differences between climate zones and biomes (Year 3): some areas within a climate zone have similar plants and animals, and we call this a biome; biomes have a spatial pattern that can be mapped; key biomes include rainforest, savannah, desert, temperate forest and tundra; a hot desert is too dry for most animals; in tundra the top layer of soil is frozen almost all the time (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-differences-between-climate-zones-and-biomes" },
    { id: "OAK-BZV", text: "Oak National Academy, The differences between climate zones and biomes (lesson video): six biomes named are tropical rainforest, savannah, desert, temperate deciduous forest, boreal forest and tundra; vegetation belts are large areas in biomes that have similar plants (checked 23 Dec 2026).", url: "https://thenational.academy/pupils/lessons/the-differences-between-climate-zones-and-biomes/video" },
    { id: "OAK-AD", text: "Oak National Academy, Adaptations of plants and animals in different biomes (Year 3): plants and animals adapt to their environments; those in a biome are interdependent; removing one plant or animal affects others; tropical rainforests have layers of vegetation with many different plants in each layer; the savannah biome separates desert from the tropical rainforest (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/adaptations-of-plants-and-animals-in-different-biomes" },
    { id: "OAK-WHERE", text: "Oak National Academy, Where are the Earth's biomes? (older remote lesson): six major biomes; a tropical rainforest has temperatures between 20 and 25 degrees Celsius all year round; biomes are large ecosystems with distinct climate, flora and fauna (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/where-are-the-earths-biomes-6xjk4t" },
    { id: "OAK-BOR", text: "Oak National Academy, The boreal forest biome (Year 7): the boreal forest is the world's largest land-based biome; it is also known as the taiga and is found at high latitudes (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-secondary-ks3/units/forest-biomes-why-are-forests-so-important/lessons/the-boreal-forest-biome" },
    { id: "OAK-RUS", text: "Oak National Academy, The biomes of Russia (Year 7): the pattern of biome distribution is broadly latitudinal, with tundra occupying the northernmost latitudes (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-secondary-ks3/units/russia-how-does-geography-shape-the-country/lessons/the-biomes-of-russia" },
    { id: "OAK-FACT", text: "Oak National Academy, The factors affecting biome distribution (key stage 4): on a large scale, climate is the main factor affecting the distribution of biomes; altitude is a local factor (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-factors-affecting-biome-distribution" },
    { id: "OAK-TRF", text: "Oak National Academy, The tropical rainforest biome (Year 7): tropical rainforests are located in the tropical climate zone; a biome is a large region of the world with places that have similar climates, vegetation and animals (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-tropical-rainforest-biome" },
    { id: "OAK-DEC", text: "Oak National Academy, Animals and plants in the temperate deciduous forests (Year 7): squirrels, hedgehogs and nightingales live there; oak trees, beech trees and bluebells grow there (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/animals-and-plants-in-the-temperate-deciduous-forests" },
    { id: "NG-WHAT", text: "National Geographic Education, What makes a biome: biomes are defined by the organisms living there and the climate of the area; deserts are dry and can be found in both cold and warm climates, and life there is adapted to a lack of water; deciduous forest trees such as maple and oak lose their leaves when it gets cold; tropical rainforests in equatorial regions are warm and wet, with a canopy (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/what-makes-biome/" },
    { id: "NG-SIX", text: "National Geographic Education, Biomes encyclopedic entry: not all scientists classify biomes in the same way; some use broad classifications and count as few as six biomes: forest, grassland, freshwater, marine, desert and tundra (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/biomes/" },
    { id: "NG-MAP", text: "National Geographic Education, MapMaker biomes: boreal forests, also called taiga, cover much of the planet's northern latitudes, while tropical forests are a common feature in equatorial countries (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/mapmaker-biomes/" },
    { id: "NG-BIO2", text: "National Geographic Education, South America physical geography: a biome is a community of animals and plants that spreads over an area with a relatively uniform climate (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/south-america-physical-geography/" },
    { id: "CIA-BIO", text: "CIA World Factbook, World biomes (secondary for this topic): different classification systems define different numbers of biomes; the Factbook recognises seven used by NASA: tundra, coniferous forest, temperate deciduous forest, rainforest, grassland, shrubland and desert; the tundra is the coldest biome, and its name comes from a Finnish word meaning treeless plain (checked 23 Dec 2026, secondary source).", url: "https://www.cia.gov/the-world-factbook/field/world-biomes" },
    { id: "MET-DRY", text: "Met Office, Climate zones: temperate climates are north and south of the dry zone; tropical climates include rainforests and savanna with grasslands rather than jungle (checked 23 Dec 2026).", url: "https://weather.metoffice.gov.uk/climate/climate-explained/climate-zones" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-biomes", subject: "social", geo: true, year: 5, strand: "Geography: Biomes and vegetation belts", title: "Biomes and vegetation belts", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "zone-or-biome", [
        { say: "A climate zone is an area with a similar climate. Some areas inside a zone also have similar plants and animals. We call that a biome.", svg: tpCards("Zone and biome", [["Climate zone", "Similar climate"], ["Biome", "Plants, animals too"]], ["#2f5fd0", "#17856b"]), fact: "Some areas within a climate zone have similar plants and animals; we call this a biome (Oak National Academy).", words: [["biome", "a large area with similar climate, plants and animals"]] },
        { say: "A biome is defined by the living things there and by its climate.", svg: tpChain(["Climate", "Plants and animals", "Biome"]), predict: P("What defines a biome?", ["Living things and climate", "Only borders"], 0, "Living things and climate."), fact: "Biomes are defined by the organisms living there and the climate of the area (National Geographic Education).", words: [["organism", "a living thing"]] },
        { say: "Biomes have a pattern that can be mapped. Key biomes include rainforest, savannah, desert, temperate forest and tundra.", svg: gtBiomesSVG("A simple pattern of biomes", 0), fact: "Biomes have a spatial pattern that can be mapped; key biomes include rainforest, savannah, desert, temperate forest and tundra (Oak National Academy).", words: [["pattern", "an arrangement that repeats or follows a rule"]] },
        { say: "Vegetation belts are large areas in biomes that have similar plants.", svg: tpCards("Vegetation belts", [["Belt", "A large band of similar plants"], ["Vegetation", "Plants"]], ["#17856b", "#c8761f"]), fact: "Vegetation belts are large areas in biomes that have similar plants (Oak National Academy video).", words: [["vegetation", "plants"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Zone or biome?", hint: "Climate, or plants and animals too?",
        bins: [{ id: "z", label: "Climate zone" }, { id: "b", label: "Biome" }],
        items: [{ id: "a", label: "Polar", icon: "paper", bin: "z" }, { id: "b", label: "Tropical", icon: "paper", bin: "z" }, { id: "c", label: "Temperate", icon: "paper", bin: "z" }, { id: "d", label: "Tundra", icon: "block", bin: "b" }, { id: "e", label: "Savannah", icon: "block", bin: "b" }, { id: "f", label: "Tropical rainforest", icon: "block", bin: "b" }] }, SORTCFG) }, [
        Q("What do we call an area within a climate zone with similar plants and animals?", "A biome", [["A time zone", "word-guess"], ["A border", "word-guess"]], "Biome.", "OAK-BZ"),
        Q("What defines a biome?", "The living things and the climate", [["Only the roads", "word-guess"], ["Only the rivers", "word-guess"]], "Living things and climate.", "NG-WHAT"),
        Q("Can biomes be mapped?", "Yes, they have a pattern that can be mapped", [["No, they have no pattern", "false-certainty"], ["Only in winter", "false-certainty"]], "Yes.", "OAK-BZ"),
        Q("Which of these is a biome?", "Tundra", [["Temperate", "word-guess"], ["Polar", "word-guess"]], "Tundra.", "OAK-BZ"),
        Q("What are vegetation belts?", "Large areas in biomes with similar plants", [["Belts of rock", "word-guess"], ["Lines on a map key", "word-guess"]], "Similar plants.", "OAK-BZV"),
        Q("What does vegetation mean?", "Plants", [["Animals", "word-guess"], ["Rocks", "word-guess"]], "Plants.", "OAK-BZV", true)
      ]),
      lv(2, "observe", "six-biomes", [
        { say: "Oak names six biomes. Tropical rainforest, savannah, desert, temperate deciduous forest, boreal forest and tundra.", svg: gtBiomesSVG("Six biomes", 0), fact: "Six biomes named: tropical rainforest, savannah, desert, temperate deciduous forest, boreal forest and tundra (Oak National Academy video).", words: [["boreal", "of the cold north"]] },
        { say: "The tundra is in the far north. The pattern of biomes runs broadly by latitude.", svg: gtBiomesSVG("By latitude", 1), predict: P("Which biome is in the northernmost latitudes?", ["Tundra", "Rainforest"], 0, "Tundra."), fact: "The pattern of biome distribution is broadly latitudinal, with tundra in the northernmost latitudes (Oak National Academy).", words: [["latitudinal", "following lines of latitude"]] },
        { say: "Boreal forest is also called taiga. It covers much of the northern latitudes and is the largest land biome.", svg: tpCards("Taiga", [["Another name", "Boreal forest"], ["Where", "High latitudes"]], ["#17856b", "#2f5fd0"]), fact: "The boreal forest, also called taiga, is the world's largest land-based biome, found at high latitudes (Oak National Academy).", words: [["taiga", "another name for the boreal forest"]] },
        { say: "Tropical forests are common in equatorial countries. The savannah separates desert from the rainforest.", svg: tpChain(["Desert", "Savannah", "Rainforest"]), fact: "The savannah biome separates areas of desert from the tropical rainforest (Oak National Academy).", words: [["equatorial", "near the Equator"]] }
      ], { engine: "explain", cfg: { title: "The six biomes", hint: "Names and places.", cases: [
        { story: "Biomes: naming and placing.", slots: [
          SL("Tundra is in the...", "northernmost latitudes", [["tropics", "place-swap"], ["middle only", "place-swap"]], "Far north."),
          SL("Boreal forest is also called...", "taiga", [["savannah", "word-guess"], ["desert", "word-guess"]], "Taiga."),
          SL("Tropical forests are common near the...", "Equator", [["poles", "place-swap"], ["Arctic", "place-swap"]], "Equator."),
          SL("Oak names how many biomes?", "six", [["two", "number-swap"], ["sixty", "number-swap"]], "Six.")] },
        { story: "Biomes: between the desert and the rainforest.", slots: [
          SL("The savannah separates desert from...", "rainforest", [["tundra", "place-swap"], ["taiga", "place-swap"]], "Rainforest."),
          SL("Biomes follow a pattern by...", "latitude", [["language", "word-guess"], ["rivers only", "word-guess"]], "Latitude."),
          SL("The world's largest land biome is...", "boreal forest", [["desert", "place-swap"], ["savannah", "place-swap"]], "Boreal forest."),
          SL("Boreal forests are at...", "high latitudes", [["the Equator", "place-swap"], ["sea level only", "place-swap"]], "High latitudes.")] }
      ] } }, [
        Q("How many biomes does Oak's video name?", "Six", [["Two", "number-swap"], ["Twenty", "number-swap"]], "Six.", "OAK-BZV"),
        Q("Which biome is in the northernmost latitudes?", "Tundra", [["Rainforest", "place-swap"], ["Savannah", "place-swap"]], "Tundra.", "OAK-RUS"),
        Q("What is another name for the boreal forest?", "Taiga", [["Savannah", "word-guess"], ["Tundra", "word-guess"]], "Taiga.", "OAK-BOR"),
        Q("Which is the world's largest land-based biome?", "The boreal forest", [["The desert", "place-swap"], ["The rainforest", "place-swap"]], "Boreal forest.", "OAK-BOR"),
        Q("Which biome separates desert from the tropical rainforest?", "Savannah", [["Tundra", "place-swap"], ["Taiga", "place-swap"]], "Savannah.", "OAK-AD"),
        Q("What does equatorial mean?", "Near the Equator", [["Near the poles", "word-guess"], ["Under the sea", "word-guess"]], "Near Equator.", "NG-MAP", true)
      ]),
      lv(3, "infer", "biomes-by-latitude", [
        { say: "Biomes follow latitude. Near the Equator the climate is warm and wet. Far north it is cold.", svg: gtBiomesSVG("North and south", 1), fact: "Tropical forests are common in equatorial countries; boreal forests cover much of the northern latitudes (National Geographic Education).", words: [["latitude", "how far north or south of the Equator a place is"]] },
        { say: "Tropical rainforests are in the tropical climate zone. That links biomes to the zones from the last stop.", svg: tpChain(["Tropical zone", "Warm and wet", "Rainforest"]), predict: P("Tropical rainforests are in which climate zone?", ["Tropical", "Polar"], 0, "Tropical."), fact: "Tropical rainforests are located in the tropical climate zone (Oak National Academy).", words: [["zone", "an area with something in common"]] },
        { say: "Tundra links to the polar side. Cold places have different plants and animals.", svg: tpCards("Cold north", [["Tundra", "Coldest biome"], ["Soil", "Frozen almost always"]], ["#2f5fd0", "#8a4a9e"]), fact: "In the tundra the top layer of soil is frozen almost all of the time (Oak National Academy).", words: [["frozen", "turned to ice"]] },
        { say: "So the climate tells us roughly which biome to expect. On a large scale climate is the main factor.", svg: tpChain(["Climate", "Decides", "Biome"]), fact: "On a large scale, climate is the main factor affecting the distribution of biomes (Oak National Academy, key stage 4).", words: [["distribution", "how something is spread out"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Near the Equator or far north?", hint: "Where would you find it?",
        bins: [{ id: "e", label: "Near the Equator" }, { id: "n", label: "High northern latitudes" }],
        items: [{ id: "a", label: "Tropical rainforest", icon: "block", bin: "e" }, { id: "b", label: "Savannah", icon: "block", bin: "e" }, { id: "c", label: "Warm, wet equatorial forest", icon: "block", bin: "e" }, { id: "d", label: "Tundra", icon: "block", bin: "n" }, { id: "e", label: "Boreal forest", icon: "block", bin: "n" }, { id: "f", label: "Taiga", icon: "block", bin: "n" }] }, SORTCFG) }, [
        Q("Which biome is in the tropical climate zone?", "Tropical rainforest", [["Tundra", "place-swap"], ["Taiga", "place-swap"]], "Rainforest.", "OAK-TRF"),
        Q("Where are tropical forests common?", "In equatorial countries", [["In the Arctic", "place-swap"], ["Only in deserts", "place-swap"]], "Equatorial.", "NG-MAP"),
        Q("Where do boreal forests cover much of the land?", "The northern latitudes", [["The Equator", "place-swap"], ["The ocean floor", "place-swap"]], "Northern latitudes.", "NG-MAP"),
        Q("What is the main factor in biome distribution on a large scale?", "Climate", [["Road building", "word-guess"], ["Flag colours", "word-guess"]], "Climate.", "OAK-FACT"),
        Q("What is the top layer of soil like in the tundra?", "Frozen almost all the time", [["Always flooded", "false-certainty"], ["Always hot sand", "false-certainty"]], "Frozen.", "OAK-BZ"),
        Q("What does distribution mean?", "How something is spread out", [["How heavy it is", "word-guess"], ["What it costs", "word-guess"]], "Spread.", "OAK-FACT", true)
      ]),
      lv(4, "evidence", "check-biome-claims", [
        { say: "Claim one: all deserts are hot. National Geographic says deserts can be in both cold and warm climates. What they share is dryness.", svg: tpCards("Deserts", [["Always hot?", "No"], ["Always dry", "Yes"]], ["#c8432f", "#c8761f"]), fact: "Deserts are dry and can be found in both cold and warm climates (National Geographic Education).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: tundra is a forest. The word tundra comes from Finnish for treeless plain.", svg: tpCards("Tundra", [["Name means", "Treeless plain"], ["So", "Not a forest"]], ["#2f5fd0", "#c8432f"]), fact: "Tundra comes from a Finnish word meaning treeless plain (CIA World Factbook, secondary).", words: [["treeless", "without trees"]] },
        { say: "Claim three: a climate zone and a biome are the same thing. A biome adds plants and animals.", svg: tpCards("Not the same", [["Zone", "Climate"], ["Biome", "Climate and living things"]], ["#2f5fd0", "#17856b"]), fact: "A biome is a large region with places that have similar climates, vegetation and animals (Oak National Academy).", words: [["region", "a large area"]] },
        { say: "Claim four: a hot desert is full of animals. Oak says a hot desert is too dry for most animals to survive.", svg: tpCards("Hot desert", [["Water", "Very little"], ["Animals", "Most cannot survive"]], ["#c8761f", "#8a4a9e"]), fact: "A hot desert is too dry for most animals to survive there (Oak National Academy).", words: [["survive", "to stay alive"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Biomes: Gus says every desert is hot.", "Is Gus right?", "No, deserts can be in cold climates too", [["Yes, always hot", "overclaim"], ["Yes, near the Equator only", "overclaim"]], "Cold deserts exist.", "NG-WHAT"),
        CL("Biomes: Hana says tundra is thick forest.", "Is Hana right?", "No, tundra means treeless plain", [["Yes, full of tall trees", "overclaim"], ["Yes, like a rainforest", "overclaim"]], "Treeless.", "CIA-BIO"),
        CL("Biomes: Ian says many animals thrive in a hot desert.", "Is Ian right?", "No, Oak says it is too dry for most animals", [["Yes, most animals live there", "overclaim"], ["Yes, it is the wettest biome", "overclaim"]], "Too dry for most.", "OAK-BZ")
      ] } }, [
        Q("Are all deserts hot?", "No", [["Yes", "false-certainty"], ["Yes, all of them", "false-certainty"]], "No.", "NG-WHAT"),
        Q("Is tundra a thick forest?", "No", [["Yes", "false-certainty"], ["Yes, near the Equator", "false-certainty"]], "No.", "CIA-BIO"),
        Q("Is a climate zone the same as a biome?", "No, a biome adds plants and animals", [["Yes, exactly", "false-certainty"], ["Yes, only the name differs", "false-certainty"]], "Not the same.", "OAK-TRF"),
        Q("What do all deserts have in common?", "They are dry", [["They are hot", "false-certainty"], ["They are flat", "false-certainty"]], "Dry.", "NG-WHAT"),
        Q("What does tundra mean in the Finnish word?", "Treeless plain", [["Thick jungle", "word-guess"], ["Frozen sea", "word-guess"]], "Treeless plain.", "CIA-BIO"),
        Q("What does survive mean?", "To stay alive", [["To go away", "word-guess"], ["To be very old", "word-guess"]], "Stay alive.", "OAK-BZ", true)
      ]),
      lv(5, "explain", "why-biomes-differ", [
        { say: "Plants and animals adapt to the place they live. Adapt means to change to suit conditions.", svg: tpChain(["Conditions", "Adapt", "Survive"]), fact: "Plants and animals adapt to their environments (Oak National Academy).", words: [["adapt", "to change to suit the place you live"]] },
        { say: "In the desert life is adapted to a lack of water. In the tundra the top soil is frozen almost all the time.", svg: tpCards("Two hard places", [["Desert", "Little water"], ["Tundra", "Frozen soil"]], ["#c8761f", "#2f5fd0"]), predict: P("What is hard about the desert?", ["Little water", "Too many trees"], 0, "Little water."), fact: "Life in deserts is adapted to a lack of water and nutrients (National Geographic Education).", words: [["environment", "all the living and non-living things in an area"]] },
        { say: "A rainforest has layers of vegetation. Many different plants grow in each layer.", svg: gtBiomesSVG("Rainforest layers", 2), fact: "Tropical rainforests have layers of vegetation with many different plants in each layer (Oak National Academy).", words: [["layer", "one level above or below another"]] },
        { say: "Living things in a biome depend on each other. Take one away and others are affected.", svg: tpChain(["Plants", "Animals", "Depend on each other"]), fact: "Plants and animals within a biome are interdependent; removing one affects the others (Oak National Academy).", words: [["interdependent", "relying on each other"]] }
      ], { engine: "explain", cfg: { title: "Why biomes differ", hint: "Conditions shape living things.", cases: [
        { story: "Biomes: adapting.", slots: [
          SL("Plants and animals adapt to their...", "environment", [["name", "word-guess"], ["flag", "word-guess"]], "Environment."),
          SL("Desert life is adapted to a lack of...", "water", [["trees", "word-guess"], ["wind", "word-guess"]], "Water."),
          SL("In tundra the top soil is...", "frozen almost all the time", [["always flooded", "false-certainty"], ["rich and warm", "false-certainty"]], "Frozen."),
          SL("A rainforest has layers of...", "vegetation", [["cars", "word-guess"], ["roads", "word-guess"]], "Plants.")] },
        { story: "Biomes: depending on each other.", slots: [
          SL("Plants and animals in a biome are...", "interdependent", [["independent", "word-guess"], ["identical", "word-guess"]], "Interdependent."),
          SL("If one is removed, others are...", "affected", [["unchanged", "false-certainty"], ["hidden", "false-certainty"]], "Affected."),
          SL("Interdependent means relying on...", "each other", [["nobody", "word-guess"], ["the sea only", "word-guess"]], "Each other."),
          SL("So a biome is a...", "connected community", [["single animal", "word-guess"], ["bare rock", "word-guess"]], "Community.")] }
      ] } }, [
        Q("What does adapt mean?", "To change to suit the place you live", [["To move away forever", "word-guess"], ["To stay exactly the same", "word-guess"]], "Change to suit.", "OAK-AD"),
        Q("What is life in a desert adapted to?", "A lack of water", [["Too much ice", "false-certainty"], ["Too many trees", "false-certainty"]], "Lack of water.", "NG-WHAT"),
        Q("What is the soil like in the tundra?", "Frozen almost all the time", [["Always warm", "false-certainty"], ["Always soaked", "false-certainty"]], "Frozen.", "OAK-BZ"),
        Q("What does a rainforest have many of?", "Layers of vegetation", [["Empty plains", "false-certainty"], ["Bare rock", "material-guess"]], "Layers.", "OAK-AD"),
        Q("What does interdependent mean?", "Relying on each other", [["Living alone", "word-guess"], ["Never changing", "word-guess"]], "Rely on each other.", "OAK-AD"),
        Q("What is an environment?", "All the living and non-living things in an area", [["Only the weather", "word-guess"], ["Only the animals", "word-guess"]], "Everything in an area.", "OAK-AD", true)
      ]),
      lv(6, "compare", "rainforest-or-desert", [
        { say: "Compare two biomes. A tropical rainforest is warm and wet, with a canopy.", svg: tpCards("Rainforest", [["Warm", "20 to 25 C all year"], ["Wet", "Canopy overhead"]], ["#17856b", "#2f5fd0"]), fact: "Tropical rainforests are warm and wet with a canopy; temperatures stay between 20 and 25 degrees Celsius all year (National Geographic Education; Oak National Academy).", words: [["canopy", "the roof of the highest trees and branches"]] },
        { say: "A desert is dry. A hot desert is too dry for most animals.", svg: tpCards("Desert", [["Water", "Very little"], ["Animals", "Few can survive"]], ["#c8761f", "#8a4a9e"]), predict: P("Which biome is dry?", ["Desert", "Rainforest"], 0, "Desert."), fact: "Deserts are dry (National Geographic Education); a hot desert is too dry for most animals (Oak National Academy).", words: [["dry", "with very little water"]] },
        { say: "Deciduous forests lose their leaves when it gets cold. Oak, beech and bluebells grow in the temperate ones.", svg: tpCards("Deciduous forest", [["Trees", "Oak and beech"], ["In cold", "Lose their leaves"]], ["#17856b", "#c8761f"]), fact: "Deciduous trees such as maple and oak lose their leaves when it gets cold (National Geographic Education).", words: [["deciduous", "losing leaves in the cold season"]] },
        { say: "So biomes are alike in being communities of living things. They differ in climate and plants.", svg: tpChain(["Different climate", "Different plants", "Different biome"]), fact: "Biomes have distinct climatic conditions, flora and fauna (Oak National Academy).", words: [["compare", "to look at how things are alike and different"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Rainforest or desert?", hint: "Wet or dry?",
        bins: [{ id: "r", label: "Tropical rainforest" }, { id: "d", label: "Desert" }],
        items: [{ id: "a", label: "Warm and wet", icon: "waves", bin: "r" }, { id: "b", label: "A canopy of branches", icon: "waves", bin: "r" }, { id: "c", label: "Layers of vegetation", icon: "waves", bin: "r" }, { id: "d", label: "Life adapted to a lack of water", icon: "block", bin: "d" }, { id: "e", label: "Too dry for most animals", icon: "block", bin: "d" }, { id: "f", label: "Can be cold or warm", icon: "block", bin: "d" }] }, SORTCFG) }, [
        Q("Which biome is warm and wet?", "Tropical rainforest", [["Desert", "place-swap"], ["Tundra", "place-swap"]], "Rainforest.", "NG-WHAT"),
        Q("Which biome has life adapted to a lack of water?", "Desert", [["Rainforest", "place-swap"], ["Temperate deciduous forest", "place-swap"]], "Desert.", "NG-WHAT"),
        Q("What is a canopy?", "The roof of the highest trees and branches", [["A layer of sand", "word-guess"], ["A frozen lake", "word-guess"]], "Roof of trees.", "NG-WHAT"),
        Q("Which trees lose their leaves in the cold?", "Deciduous trees such as oak", [["Rainforest palms only", "false-certainty"], ["Desert cacti", "false-certainty"]], "Deciduous.", "NG-WHAT"),
        Q("Which of these grows in temperate deciduous forests?", "Beech trees", [["Frozen moss only", "false-certainty"], ["Desert cacti", "false-certainty"]], "Beech.", "OAK-DEC"),
        Q("What does deciduous mean?", "Losing leaves in the cold season", [["Staying green all year", "word-guess"], ["Growing in sand", "word-guess"]], "Lose leaves.", "NG-WHAT", true)
      ]),
      lv(7, "calculate", "biome-sums", [
        { say: "Oak names six biomes. Three are forests: tropical rainforest, temperate deciduous forest and boreal forest. 6 minus 3 is 3 that are not forests.", svg: tpChain(["6 biomes", "- 3 forests", "3 not forests"]), predict: P("What is 6 - 3?", ["3", "9", "2"], 0, "3."), fact: "The six biomes named include three forests (Oak National Academy video).", words: [["subtract", "to take one number away from another"]] },
        { say: "The CIA World Factbook counts seven biomes. That is 7 minus 6 equals 1 more than Oak's list.", svg: tpChain(["7 biomes", "- 6 in Oak", "1 more"]), predict: P("What is 7 - 6?", ["1", "13", "6"], 0, "1."), fact: "The World Factbook recognises seven biomes (CIA World Factbook, secondary).", words: [["classification", "sorting things into groups"]] },
        { say: "A rainforest stays between 20 and 25 degrees Celsius all year. The range is 25 minus 20, which is 5 degrees.", svg: tpChain(["25 top", "- 20 bottom", "5 degrees"]), predict: P("What is 25 - 20?", ["5", "45", "20"], 0, "5."), fact: "Temperatures stay between 20 and 25 degrees Celsius all year in a tropical rainforest (Oak National Academy).", words: [["range", "the gap between the highest and the lowest"]] },
        { say: "Count both: 6 Oak biomes plus 1 extra in the Factbook list is 7. Counting depends on how you group them.", svg: tpChain(["6", "+ 1", "7"]), fact: "Different classification systems define different numbers of biomes (CIA World Factbook, secondary).", words: [["total", "all of them added together"]] }
      ], { engine: "predict", cfg: { title: "Biome sums", beats: [
        { say: "Six biomes. Three are forests. How many are not forests?", svg: tpChain(["6 - 3", "?"]), reveal: tpChain(["6 - 3", "3 biomes"]), predict: P("How many?", ["3", "9", "2"], 0, "3.") },
        { say: "Seven biomes in the Factbook. Six in Oak. How many more?", svg: tpChain(["7 - 6", "?"]), reveal: tpChain(["7 - 6", "1 more"]), predict: P("How many more?", ["1", "13", "6"], 0, "1.") },
        { say: "A rainforest stays between 20 and 25 degrees. What is the range?", svg: tpChain(["25 - 20", "?"]), reveal: tpChain(["25 - 20", "5 degrees"]), predict: P("How many degrees?", ["5", "45", "20"], 0, "5.") }
      ] } }, [
        Q("What is 6 minus 3?", "3", [["9", "calc-slip"], ["2", "calc-slip"]], "3.", "OAK-BZV"),
        Q("What is 7 minus 6?", "1", [["13", "calc-slip"], ["6", "calc-slip"]], "1.", "CIA-BIO"),
        Q("What is 25 minus 20?", "5", [["45", "calc-slip"], ["20", "calc-slip"]], "5.", "OAK-WHERE"),
        Q("What is 6 plus 1?", "7", [["5", "calc-slip"], ["61", "calc-slip"]], "7.", "CIA-BIO"),
        Q("How many forests are among Oak's six biomes?", "Three", [["One", "number-swap"], ["Six", "number-swap"]], "Three.", "OAK-BZV"),
        Q("What does range mean?", "The gap between the highest and the lowest", [["The average only", "word-guess"], ["The total only", "word-guess"]], "Highest to lowest gap.", "OAK-WHERE", true)
      ]),
      lv(8, "interpret", "read-the-biome-clues", [
        { say: "Clues point to biomes. Soil frozen almost all the time points to tundra.", svg: tpCards("Clue", [["Frozen soil", "Tundra"], ["Treeless plain", "Tundra"]], ["#2f5fd0", "#8a4a9e"]), fact: "In tundra the top layer of soil is frozen almost all the time (Oak National Academy).", words: [["clue", "a piece of evidence that helps you work something out"]] },
        { say: "Trees that lose their leaves in the cold, like oak and beech, point to temperate deciduous forest.", svg: tpCards("Clue", [["Oak and beech", "Deciduous forest"], ["Leaves fall", "In the cold"]], ["#17856b", "#c8761f"]), predict: P("Oak trees losing leaves points to...", ["Temperate deciduous forest", "Tundra"], 0, "Deciduous forest."), fact: "Oak trees, beech trees and bluebells can be found in temperate deciduous forests (Oak National Academy).", words: [["temperate", "mild, neither very hot nor very cold"]] },
        { say: "Squirrels, hedgehogs and nightingales also live in temperate deciduous forests.", svg: tpChain(["Squirrels", "Hedgehogs", "Nightingales"]), fact: "Animals such as squirrels, hedgehogs and nightingales can be found in temperate deciduous forests (Oak National Academy).", words: [["animals", "living things that move and eat"]] },
        { say: "The coldest biome is the tundra. It also gets little precipitation.", svg: tpChain(["Coldest biome", "Little precipitation", "Tundra"]), fact: "The tundra is the coldest of the biomes and receives low amounts of precipitation (CIA World Factbook, secondary).", words: [["precipitation", "rain, snow or hail"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Tundra or deciduous forest?", hint: "Which biome does the clue point to?",
        bins: [{ id: "t", label: "Tundra" }, { id: "d", label: "Temperate deciduous forest" }],
        items: [{ id: "a", label: "Soil frozen almost all the time", icon: "block", bin: "t" }, { id: "b", label: "A treeless plain", icon: "block", bin: "t" }, { id: "c", label: "The coldest biome", icon: "block", bin: "t" }, { id: "d", label: "Oak and beech trees", icon: "home", bin: "d" }, { id: "e", label: "Hedgehogs and squirrels", icon: "home", bin: "d" }, { id: "f", label: "Leaves fall in the cold", icon: "home", bin: "d" }] }, SORTCFG) }, [
        Q("Soil frozen almost all the time points to which biome?", "Tundra", [["Desert", "place-swap"], ["Savannah", "place-swap"]], "Tundra.", "OAK-BZ"),
        Q("Oak and beech trees point to which biome?", "Temperate deciduous forest", [["Tundra", "place-swap"], ["Desert", "place-swap"]], "Deciduous forest.", "OAK-DEC"),
        Q("Which animal lives in temperate deciduous forests?", "Hedgehog", [["Camel", "false-certainty"], ["Polar bear only", "false-certainty"]], "Hedgehog.", "OAK-DEC"),
        Q("Which is the coldest biome?", "Tundra", [["Rainforest", "place-swap"], ["Savannah", "place-swap"]], "Tundra.", "CIA-BIO"),
        Q("Which flower grows in temperate deciduous forests?", "Bluebell", [["Cactus flower", "false-certainty"], ["Lotus only", "false-certainty"]], "Bluebell.", "OAK-DEC"),
        Q("What does temperate mean?", "Mild, neither very hot nor very cold", [["Always freezing", "word-guess"], ["Always boiling", "word-guess"]], "Mild.", "OAK-DEC", true)
      ]),
      lv(9, "distinguish", "why-biome-counts-differ", [
        { say: "Oak names six biomes. The CIA World Factbook counts seven. National Geographic says five major types.", svg: tpCards("Three counts", [["Oak", "Six"], ["World Factbook", "Seven"], ["NatGeo major types", "Five"]], ["#17856b", "#c8761f", "#2f5fd0"]), fact: "Oak's video names six biomes; the Factbook recognises seven; National Geographic names five major types or as few as six broad ones (secondary where noted).", words: [["differ", "to be not quite the same"]] },
        { say: "Why? Different systems group biomes in different ways. Not all scientists classify them the same way.", svg: tpChain(["Different systems", "Different groups", "Different counts"]), predict: P("Why do the counts differ?", ["Systems group biomes differently", "Biomes keep changing daily"], 0, "Different systems."), fact: "Not all scientists classify biomes in the same way (National Geographic Education).", words: [["system", "a way of organising things"]] },
        { say: "Some lists use forest as one biome. Others split it into rainforest, deciduous and boreal forest.", svg: tpCards("Forest", [["Broad list", "One forest biome"], ["Fine list", "Three forest biomes"]], ["#17856b", "#8a4a9e"]), fact: "Some use broad classifications and count as few as six biomes, including forest (National Geographic Education).", words: [["broad", "covering many things"]] },
        { say: "Oak also notes that a biome is not the same as a climate zone. Some sources use the words loosely, so check which meaning a source uses.", svg: tpCards("Check the meaning", [["Zone", "Climate only"], ["Biome", "Plus living things"]], ["#2f5fd0", "#17856b"]), fact: "A biome is a community of animals and plants spreading over an area with a relatively uniform climate (National Geographic Education).", words: [["loosely", "not exactly"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Biomes: Jo says there are exactly six biomes and every source agrees.", "Is Jo right?", "No, counts range from five to seven or more depending on the system", [["Yes, all agree on six", "overclaim"], ["Yes, it is fixed by law", "overclaim"]], "Counts differ.", "NG-SIX"),
        CL("Biomes: Kit says one source must be wrong if it lists seven biomes.", "Is Kit right?", "No, systems group biomes differently", [["Yes, only six are real", "overclaim"], ["Yes, the Factbook is a mistake", "overclaim"]], "Different systems.", "CIA-BIO"),
        CL("Biomes: Lia says a biome is only about temperature.", "Is Lia right?", "No, it includes plants and animals as well as climate", [["Yes, only temperature", "overclaim"], ["Yes, only rainfall", "overclaim"]], "Living things too.", "NG-BIO2")
      ] } }, [
        Q("How many biomes does Oak's video name?", "Six", [["Seven", "number-swap"], ["Five", "number-swap"]], "Six.", "OAK-BZV"),
        Q("How many biomes does the World Factbook recognise?", "Seven", [["Six", "number-swap"], ["Three", "number-swap"]], "Seven.", "CIA-BIO"),
        Q("What is the fewest biomes some broad lists count, per National Geographic?", "Six", [["One", "number-swap"], ["Fifty", "number-swap"]], "Six.", "NG-SIX"),
        Q("Why do the counts differ?", "Different systems group biomes differently", [["Biomes disappear overnight", "overclaim"], ["Nobody studies biomes", "overclaim"]], "Different systems.", "NG-SIX"),
        Q("What does broad mean?", "Covering many things", [["Very small", "word-guess"], ["Very old", "word-guess"]], "Wide.", "NG-SIX"),
        Q("What does system mean?", "A way of organising things", [["A kind of weather", "word-guess"], ["A type of plant", "word-guess"]], "Way of organising.", "NG-SIX", true)
      ]),
      lv(10, "imagine", "journey-through-biomes", [
        { say: "Imagine travelling north from the Equator. First you are in a tropical rainforest. It is warm and wet.", svg: gtBiomesSVG("Start at the Equator", 1), fact: "Tropical rainforests are warm and wet in equatorial regions (National Geographic Education).", words: [["travel", "to go from one place to another"]] },
        { say: "Move on and you reach the savannah. It separates the rainforest from the desert.", svg: tpChain(["Rainforest", "Savannah", "Desert"]), predict: P("What comes between rainforest and desert?", ["Savannah", "Tundra"], 0, "Savannah."), fact: "The savannah biome separates desert from the tropical rainforest (Oak National Academy).", words: [["separate", "to be between two things"]] },
        { say: "Then deserts, and further north the temperate deciduous forests, with oak and beech.", svg: tpChain(["Desert", "Temperate forest", "Next: boreal"]), fact: "Temperate climates lie north of the dry zone (Met Office); oak and beech grow in temperate deciduous forests (Oak National Academy).", words: [["north", "towards the North Pole"]] },
        { say: "Far north come the boreal forests and last the tundra, a treeless plain.", svg: tpCards("The far north", [["Boreal forest", "Taiga"], ["Tundra", "Treeless plain"]], ["#17856b", "#2f5fd0"]), fact: "Tundra occupies the northernmost latitudes (Oak National Academy).", words: [["treeless", "without trees"]] }
      ], { engine: "explain", cfg: { title: "A journey north", hint: "Rainforest to tundra.", cases: [
        { story: "Biomes: the order north.", slots: [
          SL("The journey starts in the...", "tropical rainforest", [["tundra", "place-swap"], ["taiga", "place-swap"]], "Rainforest."),
          SL("Between rainforest and desert is the...", "savannah", [["tundra", "place-swap"], ["taiga", "place-swap"]], "Savannah."),
          SL("Far north is the boreal forest, also called...", "taiga", [["savannah", "word-guess"], ["desert", "word-guess"]], "Taiga."),
          SL("The journey ends in the...", "tundra", [["rainforest", "place-swap"], ["savannah", "place-swap"]], "Tundra.")] },
        { story: "Biomes: what you notice.", slots: [
          SL("In the rainforest it is...", "warm and wet", [["frozen", "false-certainty"], ["dry", "false-certainty"]], "Warm and wet."),
          SL("In the deciduous forest leaves fall...", "in the cold", [["in the heat only", "time-direction"], ["never", "false-certainty"]], "In the cold."),
          SL("In the tundra the soil is...", "frozen almost always", [["warm", "false-certainty"], ["flooded", "false-certainty"]], "Frozen."),
          SL("Tundra means a...", "treeless plain", [["thick jungle", "word-guess"], ["deep sea", "word-guess"]], "Treeless.")] }
      ] } }, [
        Q("Where does the journey start?", "In the tropical rainforest", [["In the tundra", "place-swap"], ["In the taiga", "place-swap"]], "Rainforest.", "NG-MAP"),
        Q("Which biome lies between rainforest and desert?", "Savannah", [["Tundra", "place-swap"], ["Taiga", "place-swap"]], "Savannah.", "OAK-AD"),
        Q("Which forests cover much of the northern latitudes?", "Boreal forests", [["Tropical forests", "place-swap"], ["Desert forests", "place-swap"]], "Boreal.", "NG-MAP"),
        Q("Which biome is in the northernmost latitudes?", "Tundra", [["Savannah", "place-swap"], ["Rainforest", "place-swap"]], "Tundra.", "OAK-RUS"),
        Q("Which trees grow in temperate deciduous forests?", "Oak and beech", [["Cacti", "false-certainty"], ["Palm trees only", "false-certainty"]], "Oak and beech.", "OAK-DEC"),
        Q("What does separate mean here?", "To be between two things", [["To join them", "word-guess"], ["To melt", "word-guess"]], "Between.", "OAK-AD", true)
      ]),
      lv(11, "connect", "biomes-joined-up", [
        { say: "Join the ideas. Climate sets the zones. Zones and living things together make biomes.", svg: tpChain(["Climate", "Zones", "Biomes"]), fact: "On a large scale, climate is the main factor affecting the distribution of biomes (Oak National Academy).", words: [["factor", "something that affects an outcome"]] },
        { say: "Local factors matter too. Altitude is one. Higher up it is cooler, which changes the plants.", svg: tpCards("Local factor", [["Altitude", "How high"], ["Effect", "Cooler up high"]], ["#2f5fd0", "#8a4a9e"]), predict: P("Which is a local factor?", ["Altitude", "The Equator"], 0, "Altitude."), fact: "Altitude is a local factor affecting biome distribution (Oak National Academy, key stage 4).", words: [["local", "of one small area"]] },
        { say: "Living things depend on each other. Remove one and others change.", svg: tpChain(["Plant", "Animal", "Depend on each other"]), fact: "If a single plant or animal is removed from a biome, this will affect other plants and animals in the biome (Oak National Academy).", words: [["community", "living things that share a place"]] },
        { say: "So a biome joins latitude, climate and living things. Next: what the land gives us.", svg: tpCards("Joined up", [["Latitude", "Where"], ["Climate", "Weather pattern"], ["Life", "Plants and animals"]], ["#2f5fd0", "#17856b", "#8a4a9e"]), fact: "A biome is a large region with similar climates, vegetation and animals (Oak National Academy).", words: [["connect", "to join ideas together"]] }
      ], { engine: "explain", cfg: { title: "Joining biomes", hint: "Climate, latitude, living things.", cases: [
        { story: "Biomes: connecting the ideas.", slots: [
          SL("On a large scale the main factor is...", "climate", [["language", "word-guess"], ["flags", "word-guess"]], "Climate."),
          SL("A local factor is...", "altitude", [["latitude", "word-guess"], ["longitude", "word-guess"]], "Altitude."),
          SL("A biome has similar climate, vegetation and...", "animals", [["rulers", "word-guess"], ["roads", "word-guess"]], "Animals."),
          SL("Plants and animals in a biome are...", "interdependent", [["independent", "word-guess"], ["unrelated", "word-guess"]], "Interdependent.")] },
        { story: "Biomes: places and biomes.", slots: [
          SL("The savannah is between desert and...", "rainforest", [["tundra", "place-swap"], ["taiga", "place-swap"]], "Rainforest."),
          SL("The world's largest land biome is...", "boreal forest", [["desert", "place-swap"], ["savannah", "place-swap"]], "Boreal forest."),
          SL("Tundra is in the...", "northernmost latitudes", [["tropics", "place-swap"], ["middle only", "place-swap"]], "Far north."),
          SL("A tropical rainforest is in the...", "tropical zone", [["polar zone", "place-swap"], ["dry zone", "place-swap"]], "Tropical zone.")] }
      ] } }, [
        Q("What is the main factor in biome distribution on a large scale?", "Climate", [["Roads", "word-guess"], ["Names", "word-guess"]], "Climate.", "OAK-FACT"),
        Q("Which is a local factor?", "Altitude", [["The Equator", "place-swap"], ["The North Pole", "place-swap"]], "Altitude.", "OAK-FACT"),
        Q("What happens if one plant or animal is removed from a biome?", "Others are affected", [["Nothing changes", "false-certainty"], ["The biome vanishes", "false-certainty"]], "Others affected.", "OAK-AD"),
        Q("A biome has similar climates, vegetation and what else?", "Animals", [["Capital cities", "word-guess"], ["Time zones", "word-guess"]], "Animals.", "OAK-TRF"),
        Q("Which zone are tropical rainforests in?", "The tropical climate zone", [["The polar zone", "place-swap"], ["The dry zone", "place-swap"]], "Tropical.", "OAK-TRF"),
        Q("What does community mean?", "Living things that share a place", [["A single plant", "word-guess"], ["A kind of weather", "word-guess"]], "Share a place.", "OAK-AD", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-measured-biomes", [
        { say: "Some facts are fixed meanings. A biome has similar climate, vegetation and animals. Vegetation means plants.", svg: tpCards("Fixed meanings", [["Biome", "Climate, plants, animals"], ["Vegetation", "Plants"]], ["#17856b", "#2f5fd0"]), fact: "A biome is a large region with similar climates, vegetation and animals (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are agreed. How many biomes there are depends on the system. Six, seven or five major types.", svg: tpCards("Agreed", [["Oak", "Six"], ["Factbook", "Seven"]], ["#8a4a9e", "#c8761f"]), fact: "Different classification systems define different numbers of biomes (CIA World Factbook, secondary).", words: [["agreed", "decided together by people"]] },
        { say: "Some facts are measured. A rainforest stays between 20 and 25 degrees Celsius all year. The tundra soil is frozen almost all of the time.", svg: tpCards("Measured", [["Rainforest", "20 to 25 degrees"], ["Tundra", "Frozen soil"]], ["#c8432f", "#2f5fd0"]), fact: "Rainforest temperatures stay between 20 and 25 degrees Celsius; tundra soil is frozen almost all the time (Oak National Academy).", words: [["measured", "found by using a tool"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, agreed or measured?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "oth", label: "Agreed or measured" }],
        items: [{ id: "a", label: "Vegetation means plants", icon: "paper", bin: "fix" }, { id: "b", label: "A biome has similar climate, plants and animals", icon: "paper", bin: "fix" }, { id: "c", label: "There are six biomes", icon: "pen", bin: "oth" }, { id: "d", label: "Taiga is the same as boreal forest", icon: "pen", bin: "oth" }, { id: "e", label: "Rainforest stays at 20 to 25 degrees Celsius", icon: "ruler", bin: "oth" }, { id: "f", label: "Boreal forest is the largest land biome", icon: "ruler", bin: "oth" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "Vegetation means plants", [["There are six biomes", "false-certainty"], ["Rainforest is 20 to 25 degrees", "false-certainty"]], "Fixed meaning.", "OAK-BZV"),
        Q("Which of these depends on the system used?", "How many biomes there are", [["What vegetation means", "false-certainty"], ["That a biome has animals", "false-certainty"]], "System.", "CIA-BIO"),
        Q("Which of these is a measured figure?", "A rainforest stays between 20 and 25 degrees Celsius", [["Vegetation means plants", "false-certainty"], ["A biome includes animals", "false-certainty"]], "Measured.", "OAK-WHERE"),
        Q("Why can sources give different numbers of biomes?", "They use different classification systems", [["Biomes change overnight", "overclaim"], ["Nobody has counted", "overclaim"]], "Different systems.", "NG-SIX"),
        Q("Why should we check which meaning a source uses?", "Some use the words zone and biome loosely", [["Words never change", "overclaim"], ["All sources agree", "overclaim"]], "Meanings differ.", "NG-BIO2"),
        Q("What does fixed mean?", "Not changing", [["Broken", "word-guess"], ["Very old", "word-guess"]], "Not changing.", "OAK-BZ", true)
      ])
    ]
  });
})();
