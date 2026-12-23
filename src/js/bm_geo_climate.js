// Geography G12: Climate zones. 12 levels. Prefix gu.

function guClimateSVG(cap, n) {
  let s = tpBg(cap, "#e3ecf4", "#eef3ec");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "start") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  if (n === 2) {
    // a mountain: cooler as you climb
    let g = '<g data-seq="0/3" data-rise="6" data-ms="560"><polygon points="90,196 200,64 310,196" fill="#bcc8b4" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/><polygon points="176,92 200,64 224,92 210,86 200,96 190,86" fill="#fbfbf4" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/></g>';
    g += '<g data-seq="1/3" data-rise="6" data-ms="560"><line x1="320" y1="196" x2="320" y2="64" stroke="' + INK + '" stroke-width="1.6"/><polygon points="320,60 314,72 326,72" fill="' + INK + '"/>' + T(330, 70, "Higher", 10) + T(330, 100, "Cooler", 11) + T(330, 190, "Lower", 10) + T(330, 168, "Warmer", 11) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + T(200, 56, "Peak", 10, "middle") + T(200, 208, "Sea level", 10, "middle") + "</g>";
    return s + g + kCap(cap);
  }
  const bands = [["#dbe8f3", 18, "Polar"], ["#cfe6c8", 26, "Temperate"], ["#ecdcae", 20, "Dry"], ["#98cf8e", 28, "Tropical"], ["#ecdcae", 20, "Dry"], ["#cfe6c8", 26, "Temperate"], ["#dbe8f3", 18, "Polar"]];
  let y = 42, bg = "", lab = "";
  bands.forEach(function (b, i) {
    bg += '<rect x="110" y="' + y + '" width="150" height="' + b[1] + '" fill="' + b[0] + '" stroke="' + INK + '" stroke-width="1"/>';
    if (i <= 3) lab += T(270, y + b[1] / 2 + 4, b[2], 11);
    y += b[1];
  });
  let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + bg + "</g>";
  g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + lab + '<line x1="110" y1="120" x2="260" y2="120" stroke="#c8432f" stroke-width="1.4" stroke-dasharray="5 4"/>' + (n === 1 ? T(270, 140, "Equator", 10) : T(100, 124, "Equator", 10, "end")) + "</g>";
  if (n === 1) {
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' +
      '<circle cx="185" cy="51" r="4" fill="#c8432f"/>' + T(100, 55, "Greenland", 10, "end") +
      '<circle cx="185" cy="73" r="4" fill="#c8432f"/>' + T(100, 77, "UK", 10, "end") +
      '<circle cx="185" cy="112" r="4" fill="#c8432f"/>' + T(100, 116, "Costa Rica", 10, "end") + "</g>";
  }
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-CZ", text: "National Curriculum in England, geography, key stage 2: describe and understand key aspects of physical geography, including climate zones, biomes and vegetation belts, rivers, mountains, volcanoes and earthquakes, and the water cycle (checked 23 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" },
    { id: "OAK-CLIM", text: "Oak National Academy, Introducing climate (Year 3): climate is the average pattern of weather taken over a period of time, usually 30 years; some areas of the world share a similar climate, and we call these climate zones (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks2/units/climate-zones-what-are-they-and-why-do-they-matter/lessons/introducing-climate" },
    { id: "OAK-LAT", text: "Oak National Academy, Using lines of latitude to locate the main climate zones (Year 3): lines of latitude help us understand where climate zones are; climate zones cross national boundaries and also lie within them; average temperature is a clue to identifying a zone; latitude and altitude are both related to climate zones; the UK is in the temperate zone (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/using-lines-of-latitude-to-locate-the-main-climate-zones" },
    { id: "OAK-AM", text: "Oak National Academy, Climate of North and South America (Year 5): climate is what the average weather conditions are like over a longer period; Greenland has a polar climate, Costa Rica a tropical climate and the UK a temperate climate; altitude is not a description of the weather (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks2/units/north-and-south-america-how-diverse-are-their-places-and-landscapes/lessons/climate-of-north-and-south-america" },
    { id: "OAK-ASIA", text: "Oak National Academy, Contrasting climates: Asia and Antarctica (Year 6): temperature measures how hot or cold a place is; the UK is in the temperate zone; Antarctica is in the polar zone; Asia has equatorial, polar and temperate zones; climate zones are areas with similar weather and climate (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/contrasting-climates-asia-and-antarctica" },
    { id: "OAK-VID", text: "Oak National Academy, Weather and climate in Europe (lesson video): climate is the weather over a period of 30 years or more; the zones named are equatorial, tropical, desert, temperate, and arctic and polar (checked 23 Dec 2026).", url: "https://www.thenational.academy/pupils/lessons/weather-and-climate-in-europe/video" },
    { id: "OAK-WCZ", text: "Oak National Academy, World climate zones (Year 7): altitude, latitude and distance from the sea affect weather and climate; the higher above sea level, the cooler the temperature; coastal areas tend to have warmer winters than inland areas because water takes longer to warm up and cool down (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/world-climate-zones" },
    { id: "OAK-BIO", text: "Oak National Academy, The differences between climate zones and biomes (Year 3): tundra biomes are found in the arctic and polar climate zone (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-differences-between-climate-zones-and-biomes" },
    { id: "MET-CZ", text: "Met Office, Climate zones: the Koppen system divides climates into five groups based on rainfall and temperature: tropical, dry, temperate, continental and polar; polar climates are only in the Arctic and Antarctic regions; continental climates are less influenced by oceans and have wider extremes; tropical savanna has grasslands rather than jungle; the Mediterranean climate is a type of temperate climate (checked 23 Dec 2026).", url: "https://weather.metoffice.gov.uk/climate/climate-explained/climate-zones" },
    { id: "NOAA-CT", text: "NOAA NESDIS, What are the different climate types: there are approximately five main climate types on Earth: tropical, dry, temperate, continental and polar (checked 23 Dec 2026).", url: "https://www.nesdis.noaa.gov/about/k-12-education/understanding-our-planet/what-are-the-different-climate-types" },
    { id: "SJ-CZ", text: "NASA SciJinks, Climate zones: climate is the average weather over 30 years or more; dry zones are dry because moisture is rapidly evaporated from the air and there is very little precipitation; in polar zones it is extremely cold and summer temperatures never go higher than 10 degrees Celsius (checked 23 Dec 2026).", url: "https://scijinks.gov/climate-zones/" },
    { id: "RGS-WC", text: "Royal Geographical Society, weather and climate (primary fieldwork): climate is what we expect, based on about 30 years of records; weather is what is happening now (checked 23 Dec 2026).", url: "https://www.rgs.org/media/uctj4eoc/primaryfieldworkweather.pdf" },
    { id: "RGS-AUS", text: "Royal Geographical Society, Weather and climate (Australia): Australia is in three different climate zones: tropical, temperate and arid (checked 23 Dec 2026).", url: "https://rgs.org/schools/teaching-resources/australia/weather-and-climate" },
    { id: "RGS-TEMP", text: "Royal Geographical Society, Climate (key stage 5): temperate zones lie between the tropics and the polar circles; places around the Mediterranean and parts of central Chile, California and Western Australia have warm and dry temperate climates (checked 23 Dec 2026).", url: "https://www.rgs.org/schools/resources-for-schools/weather-and-climate-resources-key-stage-five/climate/" },
    { id: "OS-WC", text: "Ordnance Survey MapZone, Weather and climate: weather is what is happening outside right now; climate zones with similar plants and animals are called biomes in this guide (checked 23 Dec 2026).", url: "https://www.ordnancesurvey.co.uk/mapzone/assets/doc/geography/Weather-and-Climate-en.pdf" },
    { id: "OPEN-DRY", text: "Open Washington textbook, Weather and climate (secondary): dry climates have less precipitation than evaporation and cover about 26% of the world's land area (checked 23 Dec 2026, secondary source).", url: "https://openwa.pressbooks.pub/sfccweatherandclimate/?p=151" },
    { id: "NG-BIO", text: "National Geographic Education, South America physical geography: a biome is a community of animals and plants over an area with a relatively uniform climate (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/south-america-physical-geography/" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-climate", subject: "social", geo: true, year: 5, strand: "Geography: Climate zones", title: "Climate zones", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "weather-or-climate", [
        { say: "Weather is what is happening outside right now. Is it sunny, windy or rainy?", svg: tpCards("Weather", [["Now", "Sunny, windy or rainy"], ["Changes", "Hour by hour"]], ["#2f5fd0", "#c8761f"]), fact: "Weather is what is happening outside right now (Ordnance Survey MapZone).", words: [["weather", "what is happening outside right now"]] },
        { say: "Climate is the average pattern of weather over a long time. Usually that means 30 years.", svg: tpChain(["Weather every day", "Over 30 years", "Climate"]), predict: P("How long is a period for climate?", ["Usually 30 years", "One afternoon"], 0, "Usually 30 years."), fact: "Climate is the average pattern of weather over a period of time, usually 30 years (Oak National Academy).", words: [["climate", "the average weather over a long time, usually 30 years"]] },
        { say: "Some places share a similar climate. We call these climate zones.", svg: guClimateSVG("Climate zones", 0), fact: "Some areas of the world share a similar climate; we call these climate zones (Oak National Academy).", words: [["climate zone", "an area with a similar climate"]] },
        { say: "Climate is what we expect. Weather is what we get on the day.", svg: tpCards("Expect or get?", [["Climate", "What we expect"], ["Weather", "What is happening now"]], ["#17856b", "#2f5fd0"]), fact: "Climate is what we expect, based on about 30 years of records (Royal Geographical Society).", words: [["average", "the usual amount over a long time"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Weather or climate?", hint: "Now, or over many years?",
        bins: [{ id: "w", label: "Weather" }, { id: "c", label: "Climate" }],
        items: [{ id: "a", label: "Rain at lunchtime today", icon: "paper", bin: "w" }, { id: "b", label: "A windy afternoon", icon: "paper", bin: "w" }, { id: "c", label: "Sunny and hot right now", icon: "paper", bin: "w" }, { id: "d", label: "The average weather over 30 years", icon: "ruler", bin: "c" }, { id: "e", label: "What we expect in a place", icon: "ruler", bin: "c" }, { id: "f", label: "The pattern of weather for decades", icon: "ruler", bin: "c" }] }, SORTCFG) }, [
        Q("What is weather?", "What is happening outside right now", [["The average over 30 years", "word-guess"], ["A kind of map", "word-guess"]], "Now.", "OS-WC"),
        Q("What is climate?", "The average pattern of weather over a long time", [["Today's rain", "word-guess"], ["A single storm", "word-guess"]], "Average over time.", "OAK-CLIM"),
        Q("How long a period is usually used for climate?", "30 years", [["3 days", "number-swap"], ["300 years", "number-swap"]], "30 years.", "OAK-CLIM"),
        Q("What do we call areas that share a similar climate?", "Climate zones", [["Weather maps", "word-guess"], ["Time zones", "word-guess"]], "Climate zones.", "OAK-CLIM"),
        Q("Which one is weather?", "Rain at lunchtime today", [["Average rain over 30 years", "word-guess"], ["The usual climate of the Equator", "word-guess"]], "Today's rain.", "RGS-WC"),
        Q("What does average mean?", "The usual amount over a long time", [["The biggest amount ever", "word-guess"], ["The smallest amount ever", "word-guess"]], "Usual amount.", "OAK-CLIM", true)
      ]),
      lv(2, "observe", "five-zones", [
        { say: "The Met Office names five climate groups. Tropical, dry, temperate, continental and polar.", svg: tpCards("Met Office groups", [["Hot and wet", "Tropical"], ["Little rain", "Dry"], ["Mild", "Temperate"]], ["#17856b", "#c8761f", "#2f5fd0"]), fact: "The Koppen system divides climates into five groups: tropical, dry, temperate, continental and polar (Met Office).", words: [["group", "a set of things that are alike"]] },
        { say: "On a simple map, tropical climates sit at the Equator. Dry, temperate and continental climates lie between the tropics and the poles.", svg: guClimateSVG("A simple map of zones", 0), predict: P("Where are tropical climates on a simple map?", ["At the Equator", "At the poles"], 0, "Equator."), fact: "A simplified map shows tropical climates at the Equator and polar climates toward the poles (Met Office).", words: [["tropical", "hot, near the Equator"]] },
        { say: "Polar climates are only in the Arctic and Antarctic regions.", svg: guClimateSVG("Polar at the ends", 0), fact: "Polar climates are only in the Arctic and Antarctic regions (Met Office).", words: [["polar", "very cold, near the poles"]] },
        { say: "Continental climates are less influenced by oceans, so they have wider extremes.", svg: tpCards("Continental", [["Far from the sea", "Less ocean influence"], ["Result", "Wider extremes"]], ["#8a4a9e", "#c8432f"]), fact: "Continental climates are less influenced by oceans and may have wider climate extremes (Met Office).", words: [["extreme", "a very hot or very cold amount"]] }
      ], { engine: "explain", cfg: { title: "The five groups", hint: "Tropical, dry, temperate, continental, polar.", cases: [
        { story: "Climate zones: naming the groups.", slots: [
          SL("Tropical climates are near the...", "Equator", [["North Pole", "place-swap"], ["Prime Meridian", "place-swap"]], "Equator."),
          SL("Polar climates are only in the...", "Arctic and Antarctic", [["tropics", "place-swap"], ["deserts", "place-swap"]], "Arctic and Antarctic."),
          SL("The Met Office names how many groups?", "five", [["two", "number-swap"], ["fifty", "number-swap"]], "Five."),
          SL("The groups are based on rainfall and...", "temperature", [["language", "word-guess"], ["roads", "word-guess"]], "Temperature.")] },
        { story: "Climate zones: continental climates.", slots: [
          SL("Continental places are less influenced by...", "oceans", [["mountains only", "word-guess"], ["cities", "word-guess"]], "Oceans."),
          SL("So they may have wider...", "extremes", [["rivers", "word-guess"], ["borders", "word-guess"]], "Extremes."),
          SL("They are mostly found in Eurasia and...", "North America", [["Antarctica", "place-swap"], ["Australia only", "place-swap"]], "North America."),
          SL("They are broadly similar to...", "temperate climates", [["polar climates", "false-certainty"], ["desert climates", "false-certainty"]], "Temperate.")] }
      ] } }, [
        Q("How many climate groups does the Met Office name?", "Five", [["Two", "number-swap"], ["Nine", "number-swap"]], "Five.", "MET-CZ"),
        Q("Which group is found only in the Arctic and Antarctic?", "Polar", [["Tropical", "place-swap"], ["Dry", "place-swap"]], "Polar.", "MET-CZ"),
        Q("Where are tropical climates on a simple map?", "At the Equator", [["At the poles", "place-swap"], ["Only in Europe", "place-swap"]], "Equator.", "MET-CZ"),
        Q("Which climates have wider extremes?", "Continental", [["Tropical rainforest", "false-certainty"], ["Polar only", "false-certainty"]], "Continental.", "MET-CZ"),
        Q("Which climates are less influenced by oceans?", "Continental", [["Coastal temperate", "false-certainty"], ["Island polar", "false-certainty"]], "Continental.", "MET-CZ"),
        Q("What does extreme mean?", "A very hot or very cold amount", [["A middle amount", "word-guess"], ["A kind of map", "word-guess"]], "Very hot or cold.", "MET-CZ", true)
      ]),
      lv(3, "infer", "which-zone", [
        { say: "Lines of latitude help us find climate zones. Average temperature is a clue.", svg: guClimateSVG("Latitude and zones", 0), fact: "Lines of latitude help us understand the location of climate zones; average temperature is a clue (Oak National Academy).", words: [["clue", "a piece of evidence that helps you work something out"]] },
        { say: "Greenland is polar. Costa Rica is tropical. The UK is temperate.", svg: guClimateSVG("Three places", 1), predict: P("Which zone is the UK in?", ["Temperate", "Polar", "Tropical"], 0, "Temperate."), fact: "Greenland has a polar climate, Costa Rica a tropical climate and the UK a temperate climate (Oak National Academy).", words: [["temperate", "mild, neither very hot nor very cold"]] },
        { say: "Antarctica is polar. Asia has equatorial, polar and temperate zones, so one continent can hold several zones.", svg: tpCards("Zones and places", [["Antarctica", "Polar"], ["Asia", "Equatorial, polar, temperate"]], ["#2f5fd0", "#c8761f"]), fact: "Antarctica is in the polar zone; Asia has equatorial, polar and temperate zones (Oak National Academy).", words: [["continent", "one of the seven huge land areas"]] },
        { say: "Climate zones cross country borders and also lie within them.", svg: tpChain(["A zone", "Crosses borders", "Or sits inside one"]), fact: "Climate zones cross national boundaries and also lie within them (Oak National Academy).", words: [["boundary", "a line between two places"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Polar or temperate?", hint: "Very cold, or mild?",
        bins: [{ id: "t", label: "Temperate" }, { id: "p", label: "Polar" }],
        items: [{ id: "a", label: "The UK", icon: "home", bin: "t" }, { id: "b", label: "Around the Mediterranean", icon: "home", bin: "t" }, { id: "c", label: "California", icon: "home", bin: "t" }, { id: "d", label: "Greenland", icon: "block", bin: "p" }, { id: "e", label: "Antarctica", icon: "block", bin: "p" }, { id: "f", label: "The Arctic", icon: "block", bin: "p" }] }, SORTCFG) }, [
        Q("Which zone is the UK in?", "Temperate", [["Polar", "place-swap"], ["Tropical", "place-swap"]], "Temperate.", "OAK-LAT"),
        Q("Which climate does Greenland have?", "Polar", [["Tropical", "place-swap"], ["Dry", "place-swap"]], "Polar.", "OAK-AM"),
        Q("Which climate does Costa Rica have?", "Tropical", [["Polar", "place-swap"], ["Temperate", "place-swap"]], "Tropical.", "OAK-AM"),
        Q("Which zone is Antarctica in?", "Polar", [["Temperate", "place-swap"], ["Equatorial", "place-swap"]], "Polar.", "OAK-ASIA"),
        Q("Can one continent hold several zones?", "Yes, Asia has equatorial, polar and temperate", [["No, one continent has one zone", "false-certainty"], ["Only polar continents do", "false-certainty"]], "Yes.", "OAK-ASIA"),
        Q("What does boundary mean?", "A line between two places", [["A kind of weather", "word-guess"], ["A tall mountain", "word-guess"]], "Line between places.", "OAK-LAT", true)
      ]),
      lv(4, "evidence", "check-climate-claims", [
        { say: "Claim one: climate is today's weather. Climate is the pattern over about 30 years.", svg: tpCards("Today or 30 years?", [["Weather", "Today"], ["Climate", "Over 30 years"]], ["#2f5fd0", "#17856b"]), fact: "Climate is the average pattern of weather over a period, usually 30 years (Oak National Academy).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: the UK is in the polar zone. Oak says the UK is temperate.", svg: guClimateSVG("The UK", 1), fact: "The UK is in the temperate zone (Oak National Academy).", words: [["evidence", "facts that show something is true"]] },
        { say: "Claim three: altitude is a kind of weather. Oak lists it as not a description of the weather. It is how high a place is.", svg: guClimateSVG("Height", 2), fact: "Altitude is not a description of the weather (Oak National Academy quiz).", words: [["altitude", "how high a place is above sea level"]] },
        { say: "Claim four: polar summers are warm. Summer temperatures there never go higher than 10 degrees Celsius.", svg: tpCards("Polar summer", [["Highest", "10 degrees Celsius"], ["So", "Still very cold"]], ["#2f5fd0", "#c8432f"]), fact: "In polar zones summer temperatures never go higher than 10 degrees Celsius (NASA SciJinks).", words: [["degrees Celsius", "the units for measuring temperature"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Climate zones: Ana says climate is the weather today.", "Is Ana right?", "No, climate is the pattern over about 30 years", [["Yes, it is today's rain", "overclaim"], ["Yes, it is this hour's wind", "overclaim"]], "30 years.", "OAK-CLIM"),
        CL("Climate zones: Ben says the UK has a polar climate.", "Is Ben right?", "No, the UK is temperate", [["Yes, because it is cold", "overclaim"], ["Yes, it is in the Arctic", "overclaim"]], "Temperate.", "OAK-LAT"),
        CL("Climate zones: Cai says polar summers get hotter than 30 degrees.", "Is Cai right?", "No, they never go higher than 10 degrees Celsius", [["Yes, summers are hot", "overclaim"], ["Yes, it is tropical", "overclaim"]], "Never above 10.", "SJ-CZ")
      ] } }, [
        Q("Is climate the weather today?", "No", [["Yes", "false-certainty"], ["Yes, in the morning", "false-certainty"]], "No.", "OAK-CLIM"),
        Q("Is the UK in the polar zone?", "No", [["Yes", "false-certainty"], ["Yes, in winter", "false-certainty"]], "No.", "OAK-LAT"),
        Q("Is altitude a description of the weather?", "No", [["Yes", "false-certainty"], ["Yes, like rain", "false-certainty"]], "No.", "OAK-AM"),
        Q("What is the highest polar summer temperature?", "10 degrees Celsius", [["30 degrees Celsius", "number-swap"], ["50 degrees Celsius", "number-swap"]], "10.", "SJ-CZ"),
        Q("What does altitude mean?", "How high a place is above sea level", [["How far from the Equator", "word-guess"], ["How wet a place is", "word-guess"]], "Height.", "OAK-WCZ"),
        Q("What does evidence mean?", "Facts that show something is true", [["A guess", "word-guess"], ["A rumour", "word-guess"]], "Facts.", "OAK-AM", true)
      ]),
      lv(5, "explain", "why-climate-differs", [
        { say: "Three things change climate: latitude, altitude and distance from the sea.", svg: tpChain(["Latitude", "Altitude", "Distance from the sea"]), fact: "Altitude, latitude and distance from the sea affect the weather and climate of a place (Oak National Academy).", words: [["factor", "something that affects an outcome"]] },
        { say: "Climb higher above sea level and it gets cooler.", svg: guClimateSVG("Higher is cooler", 2), predict: P("Higher above sea level is...", ["Cooler", "Warmer"], 0, "Cooler."), fact: "The higher above sea level, the cooler the temperature (Oak National Academy).", words: [["sea level", "the height of the sea's surface"]] },
        { say: "Coasts tend to have warmer winters than inland places. Water takes longer to warm up and cool down.", svg: tpCards("Coast and inland", [["Coast", "Warmer winters"], ["Inland", "Colder winters"]], ["#2f5fd0", "#8a4a9e"]), fact: "Coastal areas tend to have warmer winters than inland areas as water takes longer to warm up (Oak National Academy).", words: [["inland", "away from the coast"]] },
        { say: "Far from the sea, continental climates have wider extremes. It all fits together.", svg: tpChain(["Far from sea", "Less ocean influence", "Wider extremes"]), fact: "Continental climates are less influenced by oceans and may have wider climate extremes (Met Office).", words: [["influence", "to have an effect on"]] }
      ], { engine: "explain", cfg: { title: "Why climates differ", hint: "Latitude, altitude, sea.", cases: [
        { story: "Climate zones: height.", slots: [
          SL("The higher above sea level...", "the cooler it is", [["the warmer it is", "time-direction"], ["the wetter it is", "word-guess"]], "Cooler."),
          SL("This depends on...", "altitude", [["a flag", "word-guess"], ["a border", "word-guess"]], "Altitude."),
          SL("Altitude means how high a place is above...", "sea level", [["the Equator", "place-swap"], ["the poles", "place-swap"]], "Sea level."),
          SL("A mountain top is usually...", "cooler than the coast", [["hotter than the coast", "time-direction"], ["the same as the coast", "false-certainty"]], "Cooler.")] },
        { story: "Climate zones: the sea.", slots: [
          SL("Coasts tend to have...", "warmer winters", [["colder winters", "time-direction"], ["no winters", "false-certainty"]], "Warmer winters."),
          SL("This is because water takes longer to...", "warm up and cool down", [["boil", "word-guess"], ["freeze at once", "word-guess"]], "Warm and cool."),
          SL("Inland means...", "away from the coast", [["on an island", "word-guess"], ["in the sea", "word-guess"]], "Away from coast."),
          SL("Far from the sea there are wider...", "extremes", [["oceans", "word-guess"], ["rivers", "word-guess"]], "Extremes.")] }
      ] } }, [
        Q("What happens to temperature as you climb higher?", "It gets cooler", [["It gets warmer", "time-direction"], ["It stays the same", "false-certainty"]], "Cooler.", "OAK-WCZ"),
        Q("Which tend to have warmer winters?", "Coastal areas", [["Inland areas", "place-swap"], ["Mountain tops", "place-swap"]], "Coasts.", "OAK-WCZ"),
        Q("Why do coasts have warmer winters?", "Water takes longer to warm up and cool down", [["The sea is always hot", "overclaim"], ["Coasts face south", "overclaim"]], "Water warms slowly.", "OAK-WCZ"),
        Q("Name one thing that affects climate", "Distance from the sea", [["The colour of the sky", "word-guess"], ["The size of a town", "word-guess"]], "Distance from the sea.", "OAK-WCZ"),
        Q("Why do continental places have wider extremes?", "They are less influenced by oceans", [["They are always hot", "overclaim"], ["They are near the poles only", "overclaim"]], "Less ocean.", "MET-CZ"),
        Q("What does inland mean?", "Away from the coast", [["On the coast", "place-swap"], ["Under the sea", "place-swap"]], "Away from coast.", "OAK-WCZ", true)
      ]),
      lv(6, "compare", "tropical-or-dry", [
        { say: "Tropical climates are hot. Many have rainforests. Some have a monsoon, a season of heavy rain.", svg: tpCards("Tropical", [["Rainforest", "Hot and wet"], ["Monsoon", "Heavy rain season"]], ["#17856b", "#2f5fd0"]), fact: "Tropical monsoon climates have a season of heavy rainfall connected to a seasonal change in wind direction (Met Office).", words: [["monsoon", "a season of heavy rain"]] },
        { say: "Tropical savanna has a clear dry season. It has grasslands rather than jungle.", svg: tpCards("Savanna", [["Dry season", "Clear and long"], ["Plants", "Grassland"]], ["#c8761f", "#17856b"]), predict: P("Savanna has mostly...", ["Grassland", "Jungle"], 0, "Grassland."), fact: "Tropical savanna climates have a more pronounced dry season and grasslands rather than jungle (Met Office).", words: [["savanna", "tropical grassland with a dry season"]] },
        { say: "Dry climates get very little precipitation. Moisture evaporates from the air quickly.", svg: tpChain(["Moisture evaporates", "Little precipitation", "Dry"]), fact: "Dry zones are dry because moisture is rapidly evaporated from the air and there is very little precipitation (NASA SciJinks).", words: [["precipitation", "rain, snow or hail falling from the sky"]] },
        { say: "So tropical and dry climates can both be hot. Rainfall tells them apart.", svg: tpCards("Tell them apart", [["Tropical", "Lots of rain, or a rainy season"], ["Dry", "Very little rain"]], ["#17856b", "#c8761f"]), fact: "The five climate groups are based on rainfall and temperature (Met Office).", words: [["compare", "to look at how things are alike and different"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Tropical or dry?", hint: "Think about rainfall.",
        bins: [{ id: "t", label: "Tropical" }, { id: "d", label: "Dry" }],
        items: [{ id: "a", label: "Rainforest", icon: "waves", bin: "t" }, { id: "b", label: "A season of heavy monsoon rain", icon: "waves", bin: "t" }, { id: "c", label: "Grassland with a dry season", icon: "waves", bin: "t" }, { id: "d", label: "Very little precipitation", icon: "block", bin: "d" }, { id: "e", label: "Moisture evaporates quickly", icon: "block", bin: "d" }, { id: "f", label: "Desert", icon: "block", bin: "d" }] }, SORTCFG) }, [
        Q("What is a monsoon?", "A season of heavy rain", [["A kind of desert", "word-guess"], ["A cold wind", "word-guess"]], "Heavy rain season.", "MET-CZ"),
        Q("Which plants does a tropical savanna have?", "Grasslands", [["Jungle", "false-certainty"], ["Ice", "material-guess"]], "Grassland.", "MET-CZ"),
        Q("Why are dry zones dry?", "Moisture evaporates quickly and little precipitation falls", [["They are always frozen", "overclaim"], ["They are under the sea", "overclaim"]], "Little precipitation.", "SJ-CZ"),
        Q("Which has very little rain?", "A dry climate", [["A tropical rainforest", "false-certainty"], ["A monsoon", "false-certainty"]], "Dry.", "SJ-CZ"),
        Q("Which groups are based on rainfall and temperature?", "All five climate groups", [["Only the polar group", "overclaim"], ["None of them", "overclaim"]], "All five.", "MET-CZ"),
        Q("What does precipitation mean?", "Rain, snow or hail falling from the sky", [["A kind of wind", "word-guess"], ["A hot day", "word-guess"]], "Falling water.", "SJ-CZ", true)
      ]),
      lv(7, "calculate", "climate-sums", [
        { say: "Climate uses 30 years of weather. Three periods of 30 years is 3 times 30 equals 90 years.", svg: tpChain(["30 years", "x 3", "90 years"]), predict: P("What is 3 x 30?", ["90", "33", "60"], 0, "90."), fact: "Climate is usually the average over 30 years (Oak National Academy).", words: [["multiply", "to add the same number again and again"]] },
        { say: "The polar summer limit is 10 degrees Celsius. A summer day at 4 degrees is 6 degrees below the limit.", svg: tpChain(["10 limit", "- 4 today", "6 below"]), predict: P("What is 10 - 4?", ["6", "14", "4"], 0, "6."), fact: "Polar summer temperatures never go higher than 10 degrees Celsius (NASA SciJinks). The 4 degree day is our own example.", words: [["below", "lower than"]] },
        { say: "The Met Office has 5 groups. Oak names 5 zones. The Australia lesson names 3 zones in one country. 5 minus 3 is 2.", svg: tpChain(["5 groups", "- 3 in Australia", "2 not there"]), fact: "Australia is in three climate zones: tropical, temperate and arid (Royal Geographical Society).", words: [["arid", "very dry"]] },
        { say: "Dry zones cover about 26 out of every 100 parts of the land. So 100 minus 26 is 74 parts not dry. This figure is from a secondary source.", svg: tpChain(["100 land", "- 26 dry", "74 not dry"]), predict: P("What is 100 - 26?", ["74", "126", "64"], 0, "74."), fact: "Dry climate zones cover about 26% of the world's land area (open textbook, secondary).", words: [["percent", "out of every 100"]] }
      ], { engine: "predict", cfg: { title: "Climate sums", beats: [
        { say: "Three periods of 30 years. How many years?", svg: tpChain(["3 x 30", "?"]), reveal: tpChain(["3 x 30", "90 years"]), predict: P("How many years?", ["90", "33", "60"], 0, "90.") },
        { say: "Polar summer limit 10. A day is 4 degrees. How far below?", svg: tpChain(["10 - 4", "?"]), reveal: tpChain(["10 - 4", "6 degrees"]), predict: P("How many degrees?", ["6", "14", "4"], 0, "6.") },
        { say: "Dry zones cover about 26 of every 100 parts. How much is not dry?", svg: tpChain(["100 - 26", "?"]), reveal: tpChain(["100 - 26", "74 parts"]), predict: P("How many parts?", ["74", "126", "64"], 0, "74.") }
      ] } }, [
        Q("What is 3 times 30?", "90", [["33", "calc-slip"], ["60", "calc-slip"]], "90.", "OAK-CLIM"),
        Q("What is 10 minus 4?", "6", [["14", "calc-slip"], ["4", "calc-slip"]], "6.", "SJ-CZ"),
        Q("What is 100 minus 26?", "74", [["126", "calc-slip"], ["64", "calc-slip"]], "74.", "OPEN-DRY"),
        Q("What is 5 minus 3?", "2", [["8", "calc-slip"], ["3", "calc-slip"]], "2.", "RGS-AUS"),
        Q("How many climate zones does Australia have in the RGS lesson?", "Three", [["One", "number-swap"], ["Five", "number-swap"]], "Three.", "RGS-AUS"),
        Q("What does multiply mean?", "To add the same number again and again", [["To take away", "word-guess"], ["To split in half", "word-guess"]], "Repeated adding.", "OAK-CLIM", true)
      ]),
      lv(8, "interpret", "read-the-clues", [
        { say: "Climate data gives clues. Average temperature and rainfall point to a zone.", svg: tpCards("Clues", [["Temperature", "Hot or cold"], ["Rainfall", "Wet or dry"]], ["#c8432f", "#2f5fd0"]), fact: "Average temperature is a clue to identifying climate zones (Oak National Academy).", words: [["data", "facts and numbers collected"]] },
        { say: "A place with very little rain all year points to a dry climate.", svg: tpCards("Clue: rain", [["Very little rain", "Dry climate"], ["Rain most months", "Not dry"]], ["#c8761f", "#17856b"]), predict: P("Very little rain all year points to...", ["A dry climate", "A tropical rainforest"], 0, "Dry."), fact: "Dry zones have very little precipitation (NASA SciJinks).", words: [["clue", "a piece of evidence"]] },
        { say: "A place that is extremely cold even in summer points to a polar climate.", svg: tpCards("Clue: cold", [["Cold in summer", "Polar climate"], ["Warm summers", "Not polar"]], ["#2f5fd0", "#c8761f"]), fact: "In polar zones it is extremely cold and summers never go above 10 degrees Celsius (NASA SciJinks).", words: [["extremely", "to a very great degree"]] },
        { say: "A place in the Arctic or Antarctic regions is polar. Position helps too.", svg: guClimateSVG("Position helps", 0), fact: "Polar climates are only in the Arctic and Antarctic regions (Met Office).", words: [["region", "an area of land or sea"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Which clue?", hint: "Dry clue or polar clue?",
        bins: [{ id: "d", label: "Dry clue" }, { id: "p", label: "Polar clue" }],
        items: [{ id: "a", label: "Very little rain all year", icon: "paper", bin: "d" }, { id: "b", label: "Moisture evaporates fast", icon: "paper", bin: "d" }, { id: "c", label: "Hardly any precipitation", icon: "paper", bin: "d" }, { id: "d", label: "Extremely cold even in summer", icon: "ruler", bin: "p" }, { id: "e", label: "Never above 10 degrees Celsius", icon: "ruler", bin: "p" }, { id: "f", label: "In the Arctic or Antarctic", icon: "ruler", bin: "p" }] }, SORTCFG) }, [
        Q("What is a clue?", "A piece of evidence that helps work something out", [["A kind of weather", "word-guess"], ["A map symbol", "word-guess"]], "Evidence.", "OAK-LAT"),
        Q("Very little rain all year points to which climate?", "Dry", [["Tropical rainforest", "false-certainty"], ["Temperate", "false-certainty"]], "Dry.", "SJ-CZ"),
        Q("Extremely cold even in summer points to which climate?", "Polar", [["Tropical", "false-certainty"], ["Dry", "false-certainty"]], "Polar.", "SJ-CZ"),
        Q("Which place is polar by position?", "The Antarctic", [["The Equator", "place-swap"], ["The Mediterranean", "place-swap"]], "Antarctic.", "MET-CZ"),
        Q("What does temperature measure?", "How hot or cold a place is", [["How wet a place is", "word-guess"], ["How windy a place is", "word-guess"]], "Hot or cold.", "OAK-ASIA"),
        Q("What does data mean?", "Facts and numbers collected", [["A guess", "word-guess"], ["A story", "word-guess"]], "Collected facts.", "OAK-LAT", true)
      ]),
      lv(9, "distinguish", "why-sources-differ", [
        { say: "Oak names five zones. Equatorial, tropical, desert, temperate, and arctic and polar.", svg: tpCards("Oak's five", [["Equatorial", "Tropical"], ["Desert", "Temperate"], ["Arctic and polar", ""]], ["#17856b", "#c8761f", "#2f5fd0"]), fact: "Oak's lesson video names equatorial, tropical, desert, temperate, and arctic and polar zones (Oak National Academy).", words: [["system", "a way of organising things"]] },
        { say: "The Met Office names five too. Tropical, dry, temperate, continental and polar. Same number, different lists.", svg: tpCards("Met Office five", [["Tropical", "Dry"], ["Temperate", "Continental"], ["Polar", ""]], ["#17856b", "#c8761f", "#2f5fd0"]), predict: P("Why do the lists differ?", ["Different systems group climates differently", "One is wrong"], 0, "Different systems."), fact: "Climate classification systems group climates differently; NOAA says there are approximately five main types (NOAA NESDIS).", words: [["classification", "sorting things into groups"]] },
        { say: "Some sources call a Mediterranean climate its own zone. The Met Office counts it as a type of temperate climate.", svg: tpCards("Mediterranean", [["Met Office", "Type of temperate"], ["Some others", "Its own zone"]], ["#2f5fd0", "#c8761f"]), fact: "The Mediterranean climate is a specific type of temperate climate (Met Office).", words: [["type", "a kind of something"]] },
        { say: "Biomes confuse people too. Ordnance Survey says climate zones with similar plants and animals are biomes. Oak teaches that zones and biomes differ.", svg: tpCards("Zone or biome?", [["Climate zone", "Based on climate"], ["Biome", "Plants and animals too"]], ["#2f5fd0", "#17856b"]), fact: "A biome is a community of animals and plants over an area with a relatively uniform climate (National Geographic Education).", words: [["biome", "a community of plants and animals in an area with a similar climate"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Climate zones: Dee says the Met Office and Oak must agree on every zone name.", "Is Dee right?", "No, they use different systems with different names", [["Yes, there is only one list", "overclaim"], ["Yes, the lists are the same", "overclaim"]], "Different systems.", "MET-CZ"),
        CL("Climate zones: Eli says a Mediterranean climate is polar.", "Is Eli right?", "No, the Met Office calls it a type of temperate", [["Yes, it is very cold", "overclaim"], ["Yes, it is the Arctic", "overclaim"]], "Temperate type.", "MET-CZ"),
        CL("Climate zones: Fay says a biome is the same as only the temperature.", "Is Fay right?", "No, a biome includes its plants and animals", [["Yes, only temperature", "overclaim"], ["Yes, only rainfall", "overclaim"]], "Plants and animals.", "NG-BIO")
      ] } }, [
        Q("How many main climate types does NOAA say there are?", "Approximately five", [["Exactly two", "number-swap"], ["More than fifty", "number-swap"]], "About five.", "NOAA-CT"),
        Q("Which group does the Met Office have that Oak's video list does not?", "Continental", [["Equatorial", "person-swap"], ["Desert", "person-swap"]], "Continental.", "MET-CZ"),
        Q("Which does the Oak video list name?", "Equatorial", [["Continental", "person-swap"], ["Dry", "person-swap"]], "Equatorial.", "OAK-VID"),
        Q("What does the Met Office call a Mediterranean climate?", "A type of temperate climate", [["A polar climate", "false-certainty"], ["A desert", "false-certainty"]], "Type of temperate.", "MET-CZ"),
        Q("What does a biome include besides climate?", "Plants and animals", [["Only roads", "word-guess"], ["Only borders", "word-guess"]], "Plants and animals.", "NG-BIO"),
        Q("What does classification mean?", "Sorting things into groups", [["Hiding things", "word-guess"], ["Counting things", "word-guess"]], "Sorting.", "NOAA-CT", true)
      ]),
      lv(10, "imagine", "journey-equator-to-pole", [
        { say: "Imagine a journey from the Equator to the North Pole. Start in tropical climates.", svg: guClimateSVG("Start at the Equator", 0), fact: "A simplified map shows tropical climates at the Equator (Met Office).", words: [["journey", "a trip from one place to another"]] },
        { say: "Travel on and you cross dry climates. Moisture evaporates quickly there.", svg: tpChain(["Tropical", "Dry", "Next: temperate"]), predict: P("What comes after tropical on the simple map?", ["Dry", "Polar"], 0, "Dry."), fact: "Temperate climates are north and south of the dry zone (Met Office).", words: [["cross", "to go over from one side to the other"]] },
        { say: "Then temperate climates, like the UK, and continental climates far from the sea.", svg: tpChain(["Temperate", "Continental", "Next: polar"]), fact: "The UK is in the temperate zone (Oak National Academy); continental climates are less influenced by oceans (Met Office).", words: [["temperate", "mild, neither very hot nor very cold"]] },
        { say: "At last polar climates. Summers never go higher than 10 degrees Celsius.", svg: tpCards("The end", [["Polar", "Arctic and Antarctic"], ["Summer", "Never above 10 degrees"]], ["#2f5fd0", "#c8432f"]), fact: "Polar climates are only in the Arctic and Antarctic regions (Met Office).", words: [["pole", "the northernmost or southernmost point of the Earth"]] }
      ], { engine: "explain", cfg: { title: "A journey north", hint: "Tropical to polar.", cases: [
        { story: "Climate zones: the order.", slots: [
          SL("The journey starts in...", "tropical climates", [["polar climates", "place-swap"], ["dry climates only", "place-swap"]], "Tropical."),
          SL("After tropical come...", "dry climates", [["polar climates", "place-swap"], ["ice caps", "place-swap"]], "Dry."),
          SL("The UK is in...", "the temperate zone", [["the polar zone", "place-swap"], ["the tropical zone", "place-swap"]], "Temperate."),
          SL("The journey ends in...", "polar climates", [["tropical climates", "place-swap"], ["dry climates", "place-swap"]], "Polar.")] },
        { story: "Climate zones: climbing.", slots: [
          SL("If you climb a mountain it gets...", "cooler", [["warmer", "time-direction"], ["wetter only", "word-guess"]], "Cooler."),
          SL("Height above the sea is called...", "altitude", [["latitude", "word-guess"], ["longitude", "word-guess"]], "Altitude."),
          SL("A coast has warmer...", "winters", [["summers only", "word-guess"], ["maps", "word-guess"]], "Winters."),
          SL("Many things shape...", "climate", [["a flag", "word-guess"], ["a name", "word-guess"]], "Climate.")] }
      ] } }, [
        Q("Where does the journey start?", "In tropical climates", [["In polar climates", "place-swap"], ["In continental climates", "place-swap"]], "Tropical.", "MET-CZ"),
        Q("What comes after tropical on the simple map?", "Dry climates", [["Polar climates", "place-swap"], ["Ice caps", "place-swap"]], "Dry.", "MET-CZ"),
        Q("Which zone is the UK in on the way north?", "Temperate", [["Tropical", "place-swap"], ["Polar", "place-swap"]], "Temperate.", "OAK-LAT"),
        Q("Where do polar climates occur?", "Only in the Arctic and Antarctic regions", [["Everywhere", "false-certainty"], ["Only at the Equator", "false-certainty"]], "Arctic and Antarctic.", "MET-CZ"),
        Q("What is the highest polar summer temperature?", "10 degrees Celsius", [["25 degrees Celsius", "number-swap"], ["40 degrees Celsius", "number-swap"]], "10.", "SJ-CZ"),
        Q("What does journey mean?", "A trip from one place to another", [["A kind of weather", "word-guess"], ["A map key", "word-guess"]], "A trip.", "MET-CZ", true)
      ]),
      lv(11, "connect", "zones-joined-up", [
        { say: "Join the ideas. Latitude, altitude and distance from the sea all shape climate.", svg: tpChain(["Latitude", "Altitude", "Sea"]), fact: "Altitude, latitude and distance from the sea affect the weather and climate of a location (Oak National Academy).", words: [["shape", "to help form"]] },
        { say: "Climate zones link to biomes. Tundra biomes are found in the arctic and polar climate zone.", svg: tpCards("Zone and biome", [["Polar zone", "Climate"], ["Tundra", "Biome found there"]], ["#2f5fd0", "#17856b"]), predict: P("Where are tundra biomes found?", ["In the arctic and polar zone", "Near the Equator"], 0, "Arctic and polar."), fact: "Tundra biomes are found in the arctic and polar climate zone (Oak National Academy).", words: [["tundra", "a cold biome found in the arctic and polar zone"]] },
        { say: "Last stop's Americas have many biomes. Great variety in landscape goes with a variety of climates.", svg: tpCards("The Americas", [["Greenland", "Polar"], ["Costa Rica", "Tropical"]], ["#2f5fd0", "#17856b"]), fact: "South America's extreme variation gives it many biomes (National Geographic Education); Greenland is polar and Costa Rica tropical (Oak National Academy).", words: [["variety", "many different kinds"]] },
        { say: "So a zone tells us the climate. A biome tells us the living things too. Next the lessons turn to biomes.", svg: tpChain(["Climate zone", "Plus plants and animals", "Biome"]), fact: "A biome is a community of animals and plants over an area with a relatively uniform climate (National Geographic Education).", words: [["connect", "to join ideas together"]] }
      ], { engine: "explain", cfg: { title: "Joining the zones", hint: "Zone, factor, biome.", cases: [
        { story: "Climate zones: connecting the ideas.", slots: [
          SL("Climate is affected by latitude, altitude and...", "distance from the sea", [["the colour of the sea", "word-guess"], ["city names", "word-guess"]], "Distance from sea."),
          SL("Tundra is found in the...", "arctic and polar zone", [["tropical zone", "place-swap"], ["desert zone", "place-swap"]], "Polar."),
          SL("A biome includes plants and...", "animals", [["rulers", "word-guess"], ["roads", "word-guess"]], "Animals."),
          SL("A zone is based on...", "climate", [["language", "word-guess"], ["borders", "word-guess"]], "Climate.")] },
        { story: "Climate zones: places and zones.", slots: [
          SL("Greenland is...", "polar", [["tropical", "place-swap"], ["temperate", "place-swap"]], "Polar."),
          SL("Costa Rica is...", "tropical", [["polar", "place-swap"], ["temperate", "place-swap"]], "Tropical."),
          SL("The UK is...", "temperate", [["polar", "place-swap"], ["tropical", "place-swap"]], "Temperate."),
          SL("One continent can hold...", "several zones", [["only one zone", "false-certainty"], ["no zones", "false-certainty"]], "Several zones.")] }
      ] } }, [
        Q("Which of these affects climate?", "Altitude", [["A flag colour", "word-guess"], ["A town name", "word-guess"]], "Altitude.", "OAK-WCZ"),
        Q("Where are tundra biomes found?", "In the arctic and polar climate zone", [["Near the Equator", "place-swap"], ["Only in deserts", "place-swap"]], "Polar.", "OAK-BIO"),
        Q("What does a biome include?", "Plants and animals as well as climate", [["Only the temperature", "false-certainty"], ["Only the rainfall", "false-certainty"]], "Plants and animals.", "NG-BIO"),
        Q("Which zone is Costa Rica in?", "Tropical", [["Polar", "place-swap"], ["Temperate", "place-swap"]], "Tropical.", "OAK-AM"),
        Q("Which zone is Greenland in?", "Polar", [["Tropical", "place-swap"], ["Temperate", "place-swap"]], "Polar.", "OAK-AM"),
        Q("What does variety mean?", "Many different kinds", [["Only one kind", "word-guess"], ["No kinds", "word-guess"]], "Many kinds.", "NG-BIO", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-measured-climate", [
        { say: "Some facts are fixed meanings. Climate is the average weather over a long time. Weather is what is happening now.", svg: tpCards("Fixed meanings", [["Climate", "Long-term average"], ["Weather", "Now"]], ["#17856b", "#2f5fd0"]), fact: "Climate is the average pattern of weather, usually over 30 years; weather is what is happening now (Oak National Academy; Ordnance Survey).", words: [["fixed", "not changing"]] },
        { say: "Some facts are agreed. The number and names of zones depend on the system. The 30 years is a convention.", svg: tpCards("Agreed", [["Five groups", "Met Office"], ["Five zones", "Oak, with other names"]], ["#8a4a9e", "#c8761f"]), fact: "The Met Office and Oak name five zones in different ways (Met Office; Oak National Academy).", words: [["agreed", "decided together by people"]] },
        { say: "Some facts are measured. Temperature and rainfall are measured. The polar summer limit of 10 degrees Celsius is a measured figure.", svg: tpCards("Measured", [["Temperature", "Measured"], ["Polar summer", "Never above 10 degrees"]], ["#c8432f", "#2f5fd0"]), fact: "Polar summer temperatures never go higher than 10 degrees Celsius (NASA SciJinks).", words: [["measured", "found by using a tool"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, agreed or measured?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "oth", label: "Agreed or measured" }],
        items: [{ id: "a", label: "Weather is what is happening now", icon: "paper", bin: "fix" }, { id: "b", label: "A climate zone is an area with similar climate", icon: "paper", bin: "fix" }, { id: "c", label: "Climate is averaged over 30 years", icon: "pen", bin: "oth" }, { id: "d", label: "There are five main zones", icon: "pen", bin: "oth" }, { id: "e", label: "Polar summers stay below 10 degrees Celsius", icon: "ruler", bin: "oth" }, { id: "f", label: "Dry zones cover about 26% of land", icon: "ruler", bin: "oth" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "Weather is what is happening now", [["There are exactly five zones", "false-certainty"], ["Polar summers are 10 degrees", "false-certainty"]], "Fixed meaning.", "OS-WC"),
        Q("Which of these is a measured figure?", "Polar summers never go above 10 degrees Celsius", [["Weather means today's conditions", "false-certainty"], ["A zone has a similar climate", "false-certainty"]], "Measured.", "SJ-CZ"),
        Q("Which of these depends on the system used?", "How many zones there are and what they are called", [["What weather means", "false-certainty"], ["That climate is long term", "false-certainty"]], "System.", "MET-CZ"),
        Q("Why can sources name different zones?", "They use different classification systems", [["The Earth changed overnight", "overclaim"], ["Nobody has studied climate", "overclaim"]], "Different systems.", "NOAA-CT"),
        Q("Why do sources give slightly different dry land shares?", "Systems and years differ", [["Land vanishes daily", "overclaim"], ["Nobody measures it", "overclaim"]], "Different methods.", "OPEN-DRY"),
        Q("What does fixed mean?", "Not changing", [["Broken", "word-guess"], ["Very old", "word-guess"]], "Not changing.", "OAK-CLIM", true)
      ])
    ]
  });
})();
