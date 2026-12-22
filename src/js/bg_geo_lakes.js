// Geography G6: A UK region, the Lake District. 12 levels. Prefix gq.

function gqLakeSVG(cap, n) {
  let s = tpBg(cap, "#dfe9f3", "#cfe0b8");
  let g = "";
  if (n === 0) {
    g += '<g data-seq="0/3" data-rise="6" data-ms="560"><polygon points="30,178 110,92 150,132 200,74 262,150 306,104 382,178" fill="#8a9a7a" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<text class="svgt" x="110" y="86" text-anchor="middle" style="font-size:11px">Scafell Pike</text>' +
      '<text class="svgt" x="200" y="68" text-anchor="middle" style="font-size:11px">Helvellyn</text></g>';
    g += '<g data-seq="1/3" data-rise="6" data-ms="560"><ellipse cx="200" cy="186" rx="96" ry="11" fill="#7fb2e0" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<text class="svgt" x="200" y="190" text-anchor="middle" style="font-size:10px">Windermere (lake)</text></g>';
    g += '<g data-seq="2/3" data-rise="6" data-ms="560"><ellipse cx="322" cy="150" rx="22" ry="6" fill="#7fb2e0" stroke="' + INK + '" stroke-width="1.2"/>' +
      '<text class="svgt" x="322" y="168" text-anchor="middle" style="font-size:10px">Red Tarn (lake)</text>' +
      '<text class="svgt" x="22" y="204" style="font-size:9px">Sketch, not to scale</text></g>';
  } else if (n === 1) {
    g += '<g data-seq="0/2" data-rise="6" data-ms="560"><path d="M20 84 L70 84 Q92 90 104 134 Q112 176 200 178 Q288 176 296 134 Q308 90 330 84 L380 84 L380 200 L20 200 Z" fill="#a9b98f" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/></g>';
    g += '<g data-seq="1/2" data-rise="6" data-ms="560"><path d="M120 150 Q200 168 280 150 Q276 172 200 174 Q124 172 120 150Z" fill="#d6ecf7" stroke="' + INK + '" stroke-width="1.2"/>' +
      '<text class="svgt" x="200" y="136" text-anchor="middle" style="font-size:11px">Glacier (ice) carves a U shape</text>' +
      '</g>';
  } else if (n === 2) {
    g += '<g data-seq="0/3" data-rise="6" data-ms="560"><polygon points="70,184 200,96 330,184" fill="#8a9a7a" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/></g>';
    g += '<g data-seq="1/3" data-rise="6" data-ms="560"><path d="M22 156 Q120 150 196 92" fill="none" stroke="#2a6fb0" stroke-width="2.4" stroke-dasharray="6 4"/>' +
      '<text class="svgt" x="22" y="104" style="font-size:10px">Moist air is forced to rise</text></g>';
    g += '<g data-seq="2/3" data-rise="6" data-ms="560"><ellipse cx="260" cy="66" rx="58" ry="15" fill="#f4f6f8" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<text class="svgt" x="260" y="70" text-anchor="middle" style="font-size:9px">Cools: cloud and rain</text>' +
      '<path d="M238 82 L232 98 M258 82 L252 100 M278 82 L272 98" stroke="#2a6fb0" stroke-width="2"/></g>';
  } else {
    g += '<g data-seq="0/2" data-rise="6" data-ms="560"><path d="M170 52 L232 52 L252 118 L272 164 L232 192 L180 188 L158 130Z" fill="#f0d9b5" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<text class="svgt" x="250" y="96" style="font-size:11px">England</text></g>';
    g += '<g data-seq="1/2" data-rise="6" data-ms="560"><circle cx="190" cy="82" r="5" fill="#c8432f"/>' +
      '<text class="svgt" x="104" y="76" text-anchor="middle" style="font-size:11px">Lake District</text>' +
      '<text class="svgt" x="104" y="90" text-anchor="middle" style="font-size:10px">north west</text>' +
      '<text class="svgt" x="22" y="204" style="font-size:9px">Rough sketch, not to scale</text></g>';
  }
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-LD-PARKS", text: "Oak National Academy, Our National Parks (Year 4): nearly a tenth (9%) of Great Britain is a National Park; there are 15 National Parks in the UK and each is a protected landscape because of its special qualities; National Parks are working landscapes as well as places of outstanding beauty; Cairngorms is the biggest in the UK, the Broads the furthest east, and the starter quiz names the Peak District as the first (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/our-national-parks" },
    { id: "OAK-LD-INTRO", text: "Oak National Academy, Introducing the Lake District (Year 4): the Lake District is a region of mountains and lakes in the north west of England and most of it is a National Park; the Park has all the land in England above 910 metres including Scafell Pike; keywords National Park, lake and region (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/introducing-the-lake-district" },
    { id: "OAK-LD-LAND", text: "Oak National Academy, The landscape of the Lake District (Year 4): rocks in the Lake District reveal changes over millions of years; volcanic activity, erosion by glaciers and the collision of tectonic plates created the mountain landscape; glaciers created U-shaped valleys; Windermere is a lake; National Parks ordered north to south are Cairngorms, Lake District, Peak District, New Forest (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-landscape-of-the-lake-district" },
    { id: "OAK-LD-WEATHER", text: "Oak National Academy, Lake District weather and climate (Year 4): the Lake District has milder winters and cooler summers than would normally be expected at its latitude of 54 to 55 degrees north; climate is the long-term pattern of weather, usually taken over more than 30 years; Scafell Pike and Helvellyn are mountains and Windermere and Red Tarn are lakes (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/lake-district-weather-and-climate" },
    { id: "OAK-LD-WORK", text: "Oak National Academy, Working in the Lake District (Year 4): people mainly work in tourism but farming is a traditional occupation; about 15,000 people have a job in tourism; hill sheep farming is the type best suited; the economy is the way money in a particular area is made (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/working-in-the-lake-district" },
    { id: "OAK-LD-PRESS", text: "Oak National Academy, Pressure on the National Park (Year 4): the beauty of the Lake District attracts many visitors who put pressure on the landscape; higher property prices mean locals struggle to buy or rent homes; a growing population puts pressure on water authorities with pollution of lakes and waterways; climate change causing extreme weather threatens tourism and farming; sustainability also includes economic sustainability; 22 organisations are in the Lake District National Park Partnership (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/pressure-on-the-national-park" },
    { id: "OAK-LD-REGIONS", text: "Oak National Academy, Regions and counties of the UK (Year 4): the countries of the UK are divided into smaller areas known as regions and counties; the starter quiz orders the English regions North East, East Midlands, East of England, South East from north to south (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/regions-and-counties-of-the-uk" },
    { id: "LDNPA-FACTS", text: "Lake District National Park Authority, facts and figures: England's largest National Park and a UNESCO World Heritage Site, home to England's highest mountain and deepest lake; 2,362 square kilometres, 58 km west to east and 64 km north to south; William Wordsworth published his Guide to the Lakes in 1810; the Kendal and Windermere railway reached Windermere in 1847 (checked 22 Dec 2026).", url: "https://lakedistrict.gov.uk/?p=3332" },
    { id: "LDNPA-CLIMATE", text: "Lake District National Park Authority, Lake District climate and weather: milder winters and cooler summers than expected at 54 to 55 degrees north; air hits the hills and is forced to rise, cools and its moisture condenses to form rain, called relief or orographic rainfall; climate is what you expect and weather is what you get; the main farming use of the land is sheep farming (checked 22 Dec 2026).", url: "https://www.lakedistrict.gov.uk/learning/weatherandclimate/factslakedistrictclimate" },
    { id: "UK-PEAKS2", text: "PeakVisor (secondary source): Scafell Pike is 978 metres high (checked 22 Dec 2026).", url: "https://peakvisor.com/adm/united-kingdom.html" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-lakes", subject: "social", geo: true, year: 4, strand: "Geography: a UK region", title: "The Lake District", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "locate-lake-district", [
        { say: "The Lake District is a region of mountains and lakes in the north west of England.", svg: gqLakeSVG("Where is it?", 3), fact: "The Lake District is a region of mountains and lakes in the north west of England (Oak National Academy).", words: [["region", "a part of a country or of the world"]] },
        { say: "Most of it is a National Park. A National Park is a large area of land protected by law to keep the natural environment safe.", svg: gqLakeSVG("A National Park", 0), predict: P("In which part of England is the Lake District?", ["North west", "North east", "South west"], 0, "North west."), fact: "Most of the Lake District is a National Park, land protected by law (Oak National Academy).", words: [["National Park", "a large area of land protected by law"], ["lake", "a large area of water surrounded by land"]] },
        { say: "There are 15 National Parks in the UK. Each one is a protected landscape because of its special qualities.", svg: tpCards("National Parks", [["15", "In the UK"], ["Protected", "Special qualities"]], ["#17856b", "#2f5fd0"]), predict: P("How many National Parks are there in the UK?", ["15", "150", "5"], 0, "15."), fact: "There are 15 National Parks in the UK and each is a protected landscape (Oak National Academy).", words: [["protected", "kept safe from harm"]] },
        { say: "The Lake District National Park is England's largest. It covers 2,362 square kilometres.", svg: tpCards("Lake District", [["Largest", "In England"], ["2,362", "Square kilometres"]], ["#17856b", "#c8761f"]), fact: "The Lake District National Park is England's largest and covers 2,362 square kilometres (Lake District National Park Authority).", words: [["square kilometre", "a unit for measuring area"]] }
      ], { engine: "explain", cfg: { title: "Where and what?", hint: "Use the sketch.", cases: [
        { story: "Lake District: where is it and what is it?", slots: [
          SL("The Lake District is in the...", "north west of England", [["north east of England", "place-swap"], ["south of Wales", "place-swap"]], "North west."),
          SL("It is a region of mountains and...", "lakes", [["deserts", "word-guess"], ["volcanoes only", "word-guess"]], "Lakes."),
          SL("Most of it is a...", "National Park", [["city", "word-guess"], ["motorway", "word-guess"]], "National Park."),
          SL("A National Park is land that is...", "protected by law", [["built over", "word-guess"], ["sold off", "word-guess"]], "Protected.")] },
        { story: "Lake District: how big and how many?", slots: [
          SL("National Parks in the UK number...", "15", [["5", "number-swap"], ["150", "number-swap"]], "15."),
          SL("The Lake District is England's...", "largest National Park", [["smallest National Park", "false-certainty"], ["only National Park", "false-certainty"]], "Largest."),
          SL("A region is a part of...", "a country or the world", [["a single house", "word-guess"], ["a river", "word-guess"]], "Part of a country."),
          SL("A lake is water surrounded by...", "land", [["sky", "word-guess"], ["ice only", "word-guess"]], "Land.")] }
      ] } }, [
        Q("In which part of England is the Lake District?", "The north west", [["The north east", "place-swap"], ["The south west", "place-swap"]], "North west.", "OAK-LD-INTRO"),
        Q("How many National Parks are there in the UK?", "15", [["5", "number-swap"], ["150", "number-swap"]], "15.", "OAK-LD-PARKS"),
        Q("What is a region?", "A part of a country or of the world", [["A kind of mountain", "word-guess"], ["A type of lake", "word-guess"]], "Part of a country.", "OAK-LD-INTRO"),
        Q("What is a National Park?", "A large area of land protected by law", [["A park in the middle of a city", "word-guess"], ["A farm owned by the king", "word-guess"]], "Protected by law.", "OAK-LD-INTRO"),
        Q("Which National Park is England's largest?", "The Lake District", [["The Broads", "place-swap"], ["The New Forest", "place-swap"]], "Lake District.", "LDNPA-FACTS"),
        Q("What does protected mean?", "Kept safe from harm", [["Left to fall down", "word-guess"], ["Sold to visitors", "word-guess"]], "Kept safe.", "OAK-LD-PARKS", true)
      ]),
      lv(2, "observe", "regions-and-counties", [
        { say: "The countries of the UK are divided into smaller areas. They are known as regions and counties.", svg: gqLakeSVG("Smaller areas", 3), fact: "The countries of the UK are divided into smaller areas known as regions and counties (Oak National Academy).", words: [["county", "a smaller area inside a country"]] },
        { say: "England has regions. Four of them in order from north to south are the North East, East Midlands, East of England and South East.", svg: tpChain(["North East", "East Midlands", "East of England", "South East"]), predict: P("Which of these regions is furthest north?", ["North East", "East Midlands", "South East"], 0, "North East."), fact: "North to south: North East, East Midlands, East of England, South East (Oak National Academy).", words: [["north to south", "from the top of the map to the bottom"]] },
        { say: "The Lake District is a region inside England. It is in the north west.", svg: gqLakeSVG("North west", 3), fact: "The Lake District is a region of mountains and lakes in the north west of England (Oak National Academy).", words: [["north west", "between north and west"]] },
        { say: "The Park has all the land in England above 910 metres. That includes Scafell Pike.", svg: gqLakeSVG("High land", 0), predict: P("Which mountain is in the Park?", ["Scafell Pike", "Snowdon", "Ben Nevis"], 0, "Scafell Pike."), fact: "The Park has all the land in England above 910 metres, including Scafell Pike (Oak National Academy).", words: [["metre", "a unit of length"]] }
      ], { engine: "predict", cfg: { title: "Find the area", beats: [
        { say: "The UK's countries are split into smaller areas.", svg: gqLakeSVG("Smaller areas", 3), reveal: tpChain(["UK", "Country", "Regions and counties"]), predict: P("What are the smaller areas called?", ["Regions and counties", "Oceans", "Rivers"], 0, "Regions and counties.") },
        { say: "Order England's regions from the top of the map.", svg: tpChain(["North East", "?", "?", "South East"]), reveal: tpChain(["North East", "East Midlands", "East of England", "South East"]), predict: P("Which comes second from the north?", ["East Midlands", "South East", "North East"], 0, "East Midlands.") },
        { say: "Where is the Lake District?", svg: gqLakeSVG("Where?", 3), reveal: gqLakeSVG("North west of England", 3), predict: P("Which part of England?", ["North west", "South east", "East"], 0, "North west.") }
      ] } }, [
        Q("What are the smaller areas inside UK countries called?", "Regions and counties", [["Oceans and seas", "word-guess"], ["Capitals and ports", "word-guess"]], "Regions and counties.", "OAK-LD-REGIONS"),
        Q("Which English region is furthest north of these four?", "The North East", [["The East Midlands", "place-swap"], ["The South East", "place-swap"]], "North East.", "OAK-LD-REGIONS"),
        Q("Which English region is furthest south of these four?", "The South East", [["The North East", "place-swap"], ["The East Midlands", "place-swap"]], "South East.", "OAK-LD-REGIONS"),
        Q("Which mountain is in the Lake District Park?", "Scafell Pike", [["Ben Nevis", "place-swap"], ["Snowdon", "place-swap"]], "Scafell Pike.", "OAK-LD-INTRO"),
        Q("The Park has all England's land above how high?", "910 metres", [["91 metres", "number-swap"], ["9,100 metres", "number-swap"]], "910 metres.", "OAK-LD-INTRO"),
        Q("What does north to south mean?", "From the top of the map to the bottom", [["From left to right", "time-direction"], ["From the sea to the sky", "word-guess"]], "Top to bottom.", "OAK-LD-REGIONS", true)
      ]),
      lv(3, "infer", "mountains-and-lakes", [
        { say: "The Lake District has mountains. Scafell Pike and Helvellyn are mountains.", svg: gqLakeSVG("Mountains", 0), fact: "Scafell Pike and Helvellyn are mountains in the Lake District (Oak National Academy).", words: [["mountain", "a very high piece of land"]] },
        { say: "It also has lakes. Windermere and Red Tarn are lakes.", svg: gqLakeSVG("Lakes", 0), predict: P("Is Windermere a mountain or a lake?", ["A lake", "A mountain"], 0, "A lake."), fact: "Windermere and Red Tarn are lakes in the Lake District (Oak National Academy).", words: [["Windermere", "a lake in the Lake District"]] },
        { say: "These are physical features. They occur naturally.", svg: tpCards("Physical features", [["Mountains", "Natural"], ["Lakes", "Natural"]], ["#17856b", "#2f5fd0"]), fact: "Physical features occur naturally (Oak National Academy, UK human and physical features).", words: [["physical feature", "something that occurs naturally"]] },
        { say: "England's highest mountain, Scafell Pike, and its deepest lake are both in the National Park.", svg: tpCards("Records", [["Highest mountain", "Scafell Pike"], ["Deepest lake", "In the Park"]], ["#8a4a9e", "#2f5fd0"]), fact: "The Lake District is home to England's highest mountain and deepest lake (Lake District National Park Authority).", words: [["deepest", "going down the furthest"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Mountain or lake?", hint: "High land or water?",
        bins: [{ id: "mtn", label: "Mountain" }, { id: "lake", label: "Lake" }],
        items: [{ id: "a", label: "Scafell Pike", icon: "block", bin: "mtn" }, { id: "b", label: "Helvellyn", icon: "block", bin: "mtn" }, { id: "c", label: "Windermere", icon: "waves", bin: "lake" }, { id: "d", label: "Red Tarn", icon: "waves", bin: "lake" }] }, SORTCFG) }, [
        Q("Which of these is a mountain in the Lake District?", "Helvellyn", [["Windermere", "word-guess"], ["Red Tarn", "word-guess"]], "Helvellyn.", "OAK-LD-WEATHER"),
        Q("Which of these is a lake in the Lake District?", "Windermere", [["Scafell Pike", "word-guess"], ["Helvellyn", "word-guess"]], "Windermere.", "OAK-LD-LAND"),
        Q("Which is England's highest mountain?", "Scafell Pike", [["Helvellyn", "person-swap"], ["Windermere", "word-guess"]], "Scafell Pike.", "OAK-LD-INTRO"),
        Q("Is Red Tarn a mountain or a lake?", "A lake", [["A mountain", "word-guess"], ["A town", "word-guess"]], "A lake.", "OAK-LD-WEATHER"),
        Q("Are mountains and lakes human or physical features?", "Physical", [["Human", "word-guess"], ["Neither", "word-guess"]], "Physical.", "OAK-LD-LAND"),
        Q("What does deepest mean?", "Going down the furthest", [["Reaching up the highest", "word-guess"], ["Being the oldest", "word-guess"]], "Furthest down.", "LDNPA-FACTS", true)
      ]),
      lv(4, "evidence", "check-park-claims", [
        { say: "Claim one: the Lake District is the biggest National Park in the UK. Oak says the Cairngorms is the biggest in the UK.", svg: tpCards("Biggest", [["UK", "Cairngorms"], ["England", "Lake District"]], ["#2f5fd0", "#17856b"]), fact: "Cairngorms is the biggest National Park in the UK (Oak National Academy); the Lake District is England's largest (Park Authority).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: the Lake District is in the north east. Oak says the north west of England.", svg: gqLakeSVG("North west", 3), fact: "The Lake District is in the north west of England (Oak National Academy).", words: [["evidence", "facts that show if something is true"]] },
        { say: "Claim three: the Lake District was the first National Park. Oak's starter quiz names the Peak District as the first.", svg: tpChain(["First National Park", "Peak District", "Not the Lake District"]), fact: "Oak's starter quiz names the Peak District as the first National Park in the UK (Oak National Academy).", words: [["first", "before all the others"]] },
        { say: "Claim four: the Broads is the furthest east. Oak says it is.", svg: tpChain(["Furthest east", "The Broads", "Not the Lake District"]), fact: "The Broads is the furthest east National Park in the UK (Oak National Academy).", words: [["furthest east", "nearest to the east edge of the map"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Lake District: Ella says the Lake District is the biggest National Park in the whole UK.", "Is Ella right?", "No, Oak says Cairngorms is the biggest", [["Yes, it is the UK's biggest", "overclaim"], ["Yes, it has no rival", "overclaim"]], "Cairngorms.", "OAK-LD-PARKS"),
        CL("Lake District: Finn says the Lake District is in the north east of England.", "Is Finn right?", "No, it is in the north west", [["Yes, it is in the north east", "place-swap"], ["Yes, in the south west", "place-swap"]], "North west.", "OAK-LD-INTRO"),
        CL("Lake District: Gia says the Peak District was the first National Park.", "Is Gia right?", "Yes, Oak's quiz names the Peak District", [["No, it was the Broads", "person-swap"], ["No, it was the New Forest", "person-swap"]], "Peak District.", "OAK-LD-PARKS")
      ] } }, [
        Q("Which National Park is the biggest in the UK?", "Cairngorms", [["The Lake District", "person-swap"], ["The Broads", "person-swap"]], "Cairngorms.", "OAK-LD-PARKS"),
        Q("Which National Park is the furthest east in the UK?", "The Broads", [["The Lake District", "place-swap"], ["The Peak District", "place-swap"]], "The Broads.", "OAK-LD-PARKS"),
        Q("Which was the first National Park in the UK, by Oak's quiz?", "The Peak District", [["The Lake District", "person-swap"], ["Dartmoor", "person-swap"]], "Peak District.", "OAK-LD-PARKS"),
        Q("Is the Lake District in the north east of England?", "No, it is in the north west", [["Yes", "false-certainty"], ["Yes, but only in winter", "false-certainty"]], "North west.", "OAK-LD-INTRO"),
        Q("Is the Lake District England's largest National Park?", "Yes", [["No, it is its smallest", "false-certainty"], ["No, it is not a National Park", "false-certainty"]], "Yes.", "LDNPA-FACTS"),
        Q("What does evidence mean?", "Facts that show if something is true", [["A guess with no facts", "word-guess"], ["A secret code", "word-guess"]], "Facts.", "OAK-LD-PARKS", true)
      ]),
      lv(5, "explain", "how-landscape-formed", [
        { say: "The rocks in the Lake District reveal changes over millions of years.", svg: gqLakeSVG("Millions of years", 0), fact: "Rocks in the Lake District reveal changes over millions of years (Oak National Academy).", words: [["millions of years", "a very long time"]] },
        { say: "Three processes helped to create the mountain landscape: volcanic activity, the collision of tectonic plates and erosion by glaciers.", svg: tpCards("Three processes", [["Volcanic", "activity"], ["Colliding", "tectonic plates"], ["Glaciers", "erosion"]], ["#c8432f", "#8a4a9e", "#2f5fd0"]), predict: P("Which of these helped create the Lake District mountains?", ["Erosion by glaciers", "Earthquakes"], 0, "Erosion by glaciers."), fact: "Volcanic activity, erosion by glaciers and collision of tectonic plates created the mountain landscape (Oak National Academy).", words: [["erosion", "rock or soil worn away and carried off"]] },
        { say: "Glaciers are moving rivers of ice. They created U-shaped valleys.", svg: gqLakeSVG("U-shaped valley", 1), predict: P("What shape of valley did glaciers create?", ["U-shaped", "Flat", "Square"], 0, "U-shaped."), fact: "Glaciers created U-shaped valleys in the Lake District (Oak National Academy).", words: [["glacier", "a huge mass of slowly moving ice"]] },
        { say: "Earthquakes were not on Oak's list of processes that made the mountains.", svg: tpChain(["Volcanic activity", "Glaciers", "Colliding plates", "Not earthquakes"]), fact: "Oak lists volcanic activity, glaciers and colliding tectonic plates, not earthquakes (Oak National Academy).", words: [["process", "a series of changes that make something happen"]] }
      ], { engine: "explain", cfg: { title: "How the landscape formed", hint: "Three processes.", cases: [
        { story: "Lake District: what made the landscape?", slots: [
          SL("The rocks show changes over...", "millions of years", [["a few days", "time-direction"], ["one afternoon", "time-direction"]], "Millions."),
          SL("One process was erosion by...", "glaciers", [["deserts", "word-guess"], ["motorways", "word-guess"]], "Glaciers."),
          SL("Another was volcanic...", "activity", [["farming", "word-guess"], ["tourism", "word-guess"]], "Volcanic activity."),
          SL("Plates that collide are...", "tectonic plates", [["road plates", "word-guess"], ["dinner plates", "word-guess"]], "Tectonic.")] },
        { story: "Lake District: what did glaciers do?", slots: [
          SL("Glaciers are moving masses of...", "ice", [["sand", "material-guess"], ["lava", "material-guess"]], "Ice."),
          SL("They created valleys shaped like a...", "U", [["V", "word-guess"], ["Z", "word-guess"]], "U."),
          SL("Erosion means rock or soil is...", "worn away and carried off", [["built up", "word-guess"], ["painted", "word-guess"]], "Worn away."),
          SL("Oak did NOT list...", "earthquakes", [["glaciers", "word-guess"], ["volcanic activity", "word-guess"]], "Earthquakes.")] }
      ] } }, [
        Q("What did glaciers create in the Lake District?", "U-shaped valleys", [["Volcanoes", "word-guess"], ["Motorways", "word-guess"]], "U-shaped valleys.", "OAK-LD-LAND"),
        Q("Which process is in Oak's list for the mountains?", "Volcanic activity", [["Earthquakes", "false-certainty"], ["Tourism", "false-certainty"]], "Volcanic activity.", "OAK-LD-LAND"),
        Q("What do the Lake District rocks reveal?", "Changes over millions of years", [["Changes over a few hours", "time-direction"], ["Nothing at all", "false-certainty"]], "Millions of years.", "OAK-LD-LAND"),
        Q("What is a glacier?", "A huge mass of slowly moving ice", [["A fast river of lava", "material-guess"], ["A strong wind", "material-guess"]], "Moving ice.", "OAK-LD-LAND"),
        Q("What is erosion?", "Rock or soil worn away and carried off", [["Rock being built up", "word-guess"], ["Soil being sold", "word-guess"]], "Worn away.", "OAK-LD-PRESS"),
        Q("What does process mean?", "A series of changes that make something happen", [["A kind of rock", "word-guess"], ["A type of lake", "word-guess"]], "Series of changes.", "OAK-LD-LAND", true)
      ]),
      lv(6, "compare", "compare-parks", [
        { say: "Order four National Parks from north to south: Cairngorms, Lake District, Peak District, New Forest.", svg: tpChain(["Cairngorms", "Lake District", "Peak District", "New Forest"]), predict: P("Which of these four is furthest south?", ["New Forest", "Cairngorms", "Lake District"], 0, "New Forest."), fact: "North to south: Cairngorms, Lake District, Peak District, New Forest (Oak National Academy).", words: [["order", "put things in a sequence"]] },
        { say: "Cairngorms is the biggest National Park in the UK. The Lake District is England's largest.", svg: tpCards("Biggest", [["UK", "Cairngorms"], ["England", "Lake District"]], ["#2f5fd0", "#17856b"]), fact: "Cairngorms is the UK's biggest National Park (Oak National Academy); the Lake District is England's largest (Park Authority).", words: [["largest", "biggest in size"]] },
        { say: "Peak District was the first. The Broads is the furthest east.", svg: tpCards("Two records", [["First", "Peak District"], ["Furthest east", "The Broads"]], ["#c8761f", "#8a4a9e"]), fact: "Oak names the Peak District as first and the Broads as the furthest east (Oak National Academy).", words: [["record", "the most or the first of something"]] },
        { say: "Parks are in Wales too. Brecon Beacons and Snowdonia are in Wales.", svg: tpChain(["Brecon Beacons: Wales", "Snowdonia: Wales", "Lake District: England"]), fact: "Brecon Beacons is a National Park in Wales; Snowdonia and Exmoor are also National Parks (Oak National Academy).", words: [["Wales", "one of the four UK countries"]] }
      ], { engine: "predict", cfg: { title: "Compare the parks", beats: [
        { say: "Which park is furthest north of Cairngorms, Lake District and Peak District?", svg: tpChain(["Cairngorms", "Lake District", "Peak District"]), reveal: tpChain(["Cairngorms: furthest north"]), predict: P("Which?", ["Cairngorms", "Peak District", "Lake District"], 0, "Cairngorms.") },
        { say: "Which is furthest east?", svg: tpChain(["Furthest east", "?"]), reveal: tpChain(["Furthest east", "The Broads"]), predict: P("Which?", ["The Broads", "Lake District", "Cairngorms"], 0, "The Broads.") },
        { say: "Which was first?", svg: tpChain(["First", "?"]), reveal: tpChain(["First", "Peak District"]), predict: P("Which?", ["Peak District", "New Forest", "Lake District"], 0, "Peak District.") }
      ] } }, [
        Q("Which of these four parks is furthest north?", "Cairngorms", [["New Forest", "place-swap"], ["Peak District", "place-swap"]], "Cairngorms.", "OAK-LD-LAND"),
        Q("Which of these four parks is furthest south?", "New Forest", [["Cairngorms", "place-swap"], ["Lake District", "place-swap"]], "New Forest.", "OAK-LD-LAND"),
        Q("Which park lies between Cairngorms and Peak District?", "The Lake District", [["The New Forest", "place-swap"], ["The Broads", "place-swap"]], "Lake District.", "OAK-LD-LAND"),
        Q("Which National Park is in Wales?", "Brecon Beacons", [["Lake District", "place-swap"], ["New Forest", "place-swap"]], "Brecon Beacons.", "OAK-LD-INTRO"),
        Q("Which park is the first in the UK by Oak's quiz?", "Peak District", [["Broads", "person-swap"], ["Cairngorms", "person-swap"]], "Peak District.", "OAK-LD-INTRO"),
        Q("What does largest mean?", "Biggest in size", [["Oldest in age", "word-guess"], ["Nearest the sea", "word-guess"]], "Biggest.", "LDNPA-FACTS", true)
      ]),
      lv(7, "calculate", "lake-district-sums", [
        { say: "The Park is 64 kilometres from north to south and 58 kilometres from west to east. 64 minus 58 is 6.", svg: tpChain(["64 km", "minus 58 km", "6 km"]), predict: P("What is 64 minus 58?", ["6", "16", "4"], 0, "6."), fact: "The Park is 58 km west to east and 64 km north to south (Lake District National Park Authority).", words: [["kilometre", "a unit for long distances"]] },
        { say: "Scafell Pike is 978 metres. The Park holds all English land above 910 metres. 978 minus 910 is 68.", svg: tpChain(["978 m", "minus 910 m", "68 m"]), predict: P("What is 978 minus 910?", ["68", "78", "88"], 0, "68."), fact: "Scafell Pike is 978 metres (PeakVisor, secondary); the Park holds all England above 910 metres (Oak National Academy).", words: [["subtract", "take one number away from another"]] },
        { say: "Wordsworth published his Guide to the Lakes in 1810. The railway reached Windermere in 1847. 1847 minus 1810 is 37 years.", svg: tpChain(["1847", "minus 1810", "37 years"]), predict: P("What is 1847 minus 1810?", ["37", "47", "27"], 0, "37."), fact: "Wordsworth's guide came in 1810 and the railway reached Windermere in 1847 (Lake District National Park Authority).", words: [["railway", "a track for trains"]] },
        { say: "The Park covers 2,362 square kilometres. Rounded to the nearest hundred that is 2,400.", svg: tpChain(["2,362", "Round to nearest 100", "2,400"]), fact: "The Park covers 2,362 square kilometres (Lake District National Park Authority).", words: [["round", "to change a number to a simpler close one"]] },
        { say: "About 15,000 people have a job in tourism. Two such groups make 30,000.", svg: tpChain(["15,000", "plus 15,000", "30,000"]), fact: "About 15,000 people have a job in tourism in the Lake District (Oak National Academy).", words: [["tourism", "people visiting a place for fun"]] }
      ], { engine: "predict", cfg: { title: "Lake District sums", beats: [
        { say: "How much longer is the Park north to south than west to east?", svg: tpChain(["64 - 58", "?"]), reveal: tpChain(["64 - 58", "6 km"]), predict: P("How many kilometres?", ["6", "16", "122"], 0, "6.") },
        { say: "How far is Scafell Pike above 910 metres?", svg: tpChain(["978 - 910", "?"]), reveal: tpChain(["978 - 910", "68 m"]), predict: P("How many metres?", ["68", "78", "88"], 0, "68.") },
        { say: "How many years from the 1810 guide to the 1847 railway?", svg: tpChain(["1847 - 1810", "?"]), reveal: tpChain(["1847 - 1810", "37 years"]), predict: P("How many years?", ["37", "47", "27"], 0, "37.") }
      ] } }, [
        Q("What is 64 minus 58?", "6", [["16", "calc-slip"], ["4", "calc-slip"]], "6.", "LDNPA-FACTS"),
        Q("What is 978 minus 910?", "68", [["78", "calc-slip"], ["88", "calc-slip"]], "68.", "UK-PEAKS2"),
        Q("What is 1847 minus 1810?", "37", [["47", "calc-slip"], ["27", "calc-slip"]], "37.", "LDNPA-FACTS"),
        Q("What is 2,362 rounded to the nearest hundred?", "2,400", [["2,300", "calc-slip"], ["2,000", "calc-slip"]], "2,400.", "LDNPA-FACTS"),
        Q("What is 15,000 plus 15,000?", "30,000", [["16,000", "calc-slip"], ["300,000", "calc-slip"]], "30,000.", "OAK-LD-WORK"),
        Q("What does round mean for a number?", "To change it to a simpler close number", [["To make it bigger", "word-guess"], ["To make it negative", "word-guess"]], "Simpler close number.", "LDNPA-FACTS", true)
      ]),
      lv(8, "interpret", "weather-or-climate", [
        { say: "Weather is what you get on the day. Climate is what you expect over a long time.", svg: tpCards("Two ideas", [["Weather", "Today"], ["Climate", "Long pattern"]], ["#c8761f", "#2f5fd0"]), fact: "Climate is what you expect; weather is what you get (Lake District National Park Authority).", words: [["weather", "what the air is doing now"], ["climate", "the long-term pattern of weather"]] },
        { say: "Climate is usually taken over more than 30 years.", svg: tpChain(["Weather today", "Many years of weather", "Climate"]), predict: P("Climate is usually taken over how long?", ["More than 30 years", "One day", "One week"], 0, "More than 30 years."), fact: "Climate is the long-term pattern of weather, usually taken over more than 30 years (Oak National Academy).", words: [["pattern", "something that repeats"]] },
        { say: "The Lake District has milder winters and cooler summers than expected at 54 to 55 degrees north.", svg: tpCards("Lake District climate", [["Winters", "Milder"], ["Summers", "Cooler"]], ["#2f5fd0", "#c8761f"]), fact: "Milder winters and cooler summers than expected at 54 to 55 degrees north (Oak National Academy; Park Authority).", words: [["latitude", "how far north or south a place is"]] },
        { say: "Hills make rain. Air hits the hills, rises and cools, and its moisture condenses into rain. This is relief rainfall.", svg: gqLakeSVG("Relief rainfall", 2), fact: "Air hits the hills and rises, cools and condenses into rain: relief or orographic rainfall (Lake District National Park Authority).", words: [["condense", "to turn from gas into liquid drops"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Weather or climate?", hint: "One day or a long pattern?",
        bins: [{ id: "w", label: "Weather" }, { id: "c", label: "Climate" }],
        items: [{ id: "a", label: "Rain this morning", icon: "waves", bin: "w" }, { id: "b", label: "Cloud over the fells today", icon: "paper", bin: "w" }, { id: "c", label: "Mild winters over many years", icon: "paper", bin: "c" }, { id: "d", label: "Cooler summers than expected", icon: "paper", bin: "c" }] }, SORTCFG) }, [
        Q("What is climate?", "The long-term pattern of weather", [["Rain this afternoon", "time-direction"], ["A kind of cloud", "word-guess"]], "Long-term pattern.", "OAK-LD-WEATHER"),
        Q("What is weather, by the Park Authority?", "What you get on the day", [["What you expect over many years", "time-direction"], ["A kind of rock", "word-guess"]], "What you get.", "LDNPA-CLIMATE"),
        Q("What are winters like in the Lake District?", "Milder than expected", [["Colder than expected", "word-guess"], ["Always frozen", "overclaim"]], "Milder.", "OAK-LD-WEATHER"),
        Q("What are summers like in the Lake District?", "Cooler than expected", [["Hotter than expected", "word-guess"], ["Always dry", "overclaim"]], "Cooler.", "OAK-LD-WEATHER"),
        Q("What is rain called when air rises over hills?", "Relief rainfall", [["Sunshine rainfall", "word-guess"], ["Lake rainfall", "word-guess"]], "Relief.", "LDNPA-CLIMATE"),
        Q("What does condense mean?", "To turn from gas into liquid drops", [["To melt into rock", "word-guess"], ["To freeze into ice only", "word-guess"]], "Gas to liquid.", "LDNPA-CLIMATE", true)
      ]),
      lv(9, "distinguish", "region-park-heritage", [
        { say: "The Lake District is a region. Most of it is a National Park. Region and Park are not exactly the same.", svg: gqLakeSVG("Region and Park", 3), fact: "The Lake District is a region and most of it is a National Park (Oak National Academy).", words: [["most of it", "more than half, not all"]] },
        { say: "England's largest Park is the Lake District. The UK's biggest is the Cairngorms. The words England and UK change the answer.", svg: tpCards("Largest", [["England", "Lake District"], ["UK", "Cairngorms"]], ["#17856b", "#2f5fd0"]), fact: "Lake District: England's largest (Park Authority). Cairngorms: biggest in the UK (Oak National Academy).", words: [["England", "one of the four UK countries"]] },
        { say: "The Lake District is also a UNESCO World Heritage Site. That is another description, beside National Park.", svg: tpCards("Two descriptions", [["National Park", "Protected landscape"], ["World Heritage", "UNESCO site"]], ["#17856b", "#8a4a9e"]), fact: "The Lake District is England's largest National Park and a UNESCO World Heritage Site (Park Authority).", words: [["UNESCO", "a United Nations body for education, science and culture"]] },
        { say: "So read each fact carefully. Which place and which word matter.", svg: tpChain(["Which place?", "Which word?", "Which source?"]), fact: "Check which place a fact is about: England or the UK.", words: [["carefully", "with close attention"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Lake District: Hal says the whole Lake District region is inside the National Park.", "Is Hal right?", "No, Oak says most of it is", [["Yes, every part is", "overclaim"], ["Yes, no part is outside", "overclaim"]], "Most of it.", "OAK-LD-INTRO"),
        CL("Lake District: Ivy says England's largest Park is also the UK's largest.", "Is Ivy right?", "No, Cairngorms is the UK's biggest", [["Yes, they are the same park", "overclaim"], ["Yes, the Broads is", "overclaim"]], "Different places.", "OAK-LD-PARKS"),
        CL("Lake District: Jai says the Lake District is both a National Park and a World Heritage Site.", "Is Jai right?", "Yes, the Park Authority says both", [["No, only a World Heritage Site", "false-certainty"], ["No, neither", "false-certainty"]], "Both.", "LDNPA-FACTS")
      ] } }, [
        Q("How much of the Lake District region is a National Park?", "Most of it", [["All of it", "overclaim"], ["None of it", "overclaim"]], "Most.", "OAK-LD-INTRO"),
        Q("Which Park is largest in England?", "The Lake District", [["Cairngorms", "place-swap"], ["The Broads", "place-swap"]], "Lake District.", "LDNPA-FACTS"),
        Q("Which Park is largest in the whole UK?", "Cairngorms", [["The Lake District", "place-swap"], ["The Peak District", "place-swap"]], "Cairngorms.", "OAK-LD-PARKS"),
        Q("Is the Lake District a UNESCO World Heritage Site?", "Yes", [["No", "false-certainty"], ["Only in summer", "false-certainty"]], "Yes.", "LDNPA-FACTS"),
        Q("Is England the same as the UK?", "No, England is one of its four countries", [["Yes, always", "overclaim"], ["Yes, in maps only", "overclaim"]], "One of four.", "LDNPA-FACTS"),
        Q("What does most of it mean?", "More than half but not all", [["Exactly half", "number-swap"], ["None", "number-swap"]], "More than half.", "OAK-LD-INTRO", true)
      ]),
      lv(10, "imagine", "work-and-visit", [
        { say: "Imagine living there. People mainly work in tourism, but farming is a traditional job.", svg: tpCards("Jobs", [["Tourism", "Main work"], ["Farming", "Traditional"]], ["#2f5fd0", "#17856b"]), fact: "People mainly work in tourism but farming is a traditional occupation (Oak National Academy).", words: [["occupation", "a job"]] },
        { say: "About 15,000 people have a job in tourism. Chefs, hotel receptionists and people taking visitors canoeing work in tourism.", svg: tpCards("Tourism jobs", [["Chef", "Tourism"], ["Receptionist", "Tourism"], ["Canoeing", "Tourism"]], ["#2f5fd0", "#2f5fd0", "#2f5fd0"]), predict: P("Is a hotel receptionist a tourism job?", ["Yes", "No"], 0, "Yes."), fact: "About 15,000 people have a job in tourism; chefs, hotel receptionists and canoeing guides work in it (Oak National Academy).", words: [["tourism", "people visiting a place for fun"]] },
        { say: "Hill sheep farming suits the Lake District best. It is the main farming use of the land.", svg: tpChain(["Hills", "Sheep", "Hill sheep farming"]), predict: P("What type of farming suits the Lake District?", ["Hill sheep farming", "Growing crops", "Dairy farming"], 0, "Hill sheep farming."), fact: "Hill sheep farming is the type best suited, and the main farming use is sheep farming (Oak; Park Authority).", words: [["economy", "the way money in an area is made"]] },
        { say: "Tourism and farming together make the Lake District's economy.", svg: tpChain(["Tourism", "Farming", "The economy"]), fact: "The economy is the way money in a particular area is made (Oak National Academy).", words: [["income", "money that comes in"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Tourism or farming?", hint: "Which job is it?",
        bins: [{ id: "t", label: "Tourism job" }, { id: "f", label: "Farming job" }],
        items: [{ id: "a", label: "Chef in a hotel", icon: "home", bin: "t" }, { id: "b", label: "Hotel receptionist", icon: "home", bin: "t" }, { id: "c", label: "Taking people canoeing", icon: "waves", bin: "t" }, { id: "d", label: "Farming sheep", icon: "beads", bin: "f" }] }, SORTCFG) }, [
        Q("What do most people in the Lake District work in?", "Tourism", [["Mining", "word-guess"], ["Fishing at sea", "word-guess"]], "Tourism.", "OAK-LD-WORK"),
        Q("What type of farming suits the Lake District?", "Hill sheep farming", [["Growing crops", "word-guess"], ["Dairy farming", "word-guess"]], "Hill sheep.", "OAK-LD-WORK"),
        Q("About how many Lake District tourism jobs does Oak give?", "15,000", [["15", "number-swap"], ["150", "number-swap"]], "15,000.", "OAK-LD-WORK"),
        Q("Which of these is a tourism job?", "A hotel receptionist", [["Farming sheep", "word-guess"], ["A glacier", "word-guess"]], "Receptionist.", "OAK-LD-PRESS"),
        Q("Is farming a traditional or a new job there?", "Traditional", [["Brand new", "time-direction"], ["Banned", "overclaim"]], "Traditional.", "OAK-LD-WORK"),
        Q("What is an economy?", "The way money in an area is made", [["A kind of mountain", "word-guess"], ["A type of rain", "word-guess"]], "Making money.", "OAK-LD-WORK", true)
      ]),
      lv(11, "connect", "pressure-and-care", [
        { say: "Many visitors come for the beauty. That puts pressure on the landscape.", svg: gqLakeSVG("Visitors", 0), fact: "The beauty of the Lake District attracts many visitors who put pressure on the landscape (Oak National Academy).", words: [["pressure", "a strain from too much of something"]] },
        { say: "Higher property prices mean locals struggle to buy or rent homes. That threatens traditional ways of life.", svg: tpChain(["Visitors", "Higher prices", "Locals struggle"]), predict: P("What do higher property prices make harder for locals?", ["Buying or renting a home", "Seeing mountains"], 0, "Buying or renting."), fact: "Higher property prices mean locals struggle to buy or rent homes (Oak National Academy).", words: [["property", "land and buildings"]] },
        { say: "More people also put pressure on water. Lakes and waterways can be polluted. Extreme weather can hurt tourism and farming.", svg: tpCards("Pressures", [["Water", "Pollution"], ["Weather", "Extremes"]], ["#2f5fd0", "#c8761f"]), fact: "Population growth stresses water authorities; extreme weather threatens tourism and farming (Oak National Academy).", words: [["pollution", "harmful stuff in air, water or land"]] },
        { say: "22 organisations work together in the Lake District National Park Partnership. Sustainability includes the economy, not only nature.", svg: tpChain(["22 organisations", "One partnership", "Protect and support"]), fact: "22 organisations are in the Lake District National Park Partnership; sustainability includes economic sustainability (Oak National Academy).", words: [["sustainable", "able to carry on for a long time"]] }
      ], { engine: "explain", cfg: { title: "Joining the ideas", hint: "Cause and effect.", cases: [
        { story: "Lake District: what causes pressure?", slots: [
          SL("Beautiful scenery attracts...", "many visitors", [["no one", "false-certainty"], ["only farmers", "false-certainty"]], "Visitors."),
          SL("Higher property prices make it hard for locals to...", "buy or rent homes", [["see lakes", "word-guess"], ["climb hills", "word-guess"]], "Homes."),
          SL("More people put pressure on...", "water supplies and lakes", [["the stars", "word-guess"], ["the sea only", "word-guess"]], "Water."),
          SL("Extreme weather threatens tourism and...", "farming", [["glaciers", "word-guess"], ["volcanoes", "word-guess"]], "Farming.")] },
        { story: "Lake District: who looks after it?", slots: [
          SL("The Partnership has...", "22 organisations", [["2 organisations", "number-swap"], ["220 organisations", "number-swap"]], "22."),
          SL("Sustainability is not only about...", "protecting nature", [["money", "word-guess"], ["roads", "word-guess"]], "Nature."),
          SL("It also includes the...", "economy", [["clouds", "word-guess"], ["glaciers", "word-guess"]], "Economy."),
          SL("Sustainable means able to...", "carry on for a long time", [["end tomorrow", "time-direction"], ["grow without limit", "overclaim"]], "Carry on.")] }
      ] } }, [
        Q("Why do many visitors put pressure on the Lake District?", "They come for its beauty", [["They come for its deserts", "word-guess"], ["They are asked to leave", "word-guess"]], "Beauty attracts visitors.", "OAK-LD-PRESS"),
        Q("What does Oak say higher property prices threaten?", "Locals' traditional ways of life", [["The lakes drying up", "word-guess"], ["The rocks changing", "word-guess"]], "Ways of life.", "OAK-LD-PRESS"),
        Q("How many organisations are in the Partnership?", "22", [["2", "number-swap"], ["220", "number-swap"]], "22.", "OAK-LD-PRESS"),
        Q("What can extreme weather threaten?", "Tourism and farming", [["Only mountains", "word-guess"], ["Nothing", "false-certainty"]], "Tourism and farming.", "OAK-LD-PRESS"),
        Q("Does sustainability include the economy?", "Yes", [["No, only nature", "false-certainty"], ["No, only roads", "false-certainty"]], "Yes.", "OAK-LD-PRESS"),
        Q("What does pressure mean here?", "A strain from too much of something", [["A type of weather map", "word-guess"], ["A kind of valley", "word-guess"]], "A strain.", "OAK-LD-PRESS", true)
      ]),
      lv(12, "synthesise", "fixed-or-counted", [
        { say: "Some facts are fixed meanings. A region is a part of a country or the world. A National Park is protected by law.", svg: tpChain(["Region = part of a country", "National Park = protected", "Fixed meanings"]), fact: "A region is a part of a country or the world; a National Park is land protected by law (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are measured or counted. The Park covers 2,362 square kilometres. About 15,000 people work in tourism.", svg: tpCards("Measured or counted", [["2,362", "Square kilometres"], ["15,000", "Tourism jobs"]], ["#2f5fd0", "#17856b"]), fact: "The Park covers 2,362 km2 (Park Authority); about 15,000 have tourism jobs (Oak National Academy).", words: [["count", "to find how many"]] },
        { say: "Counts and measures can change. Jobs rise and fall. Dates stay. The guide came out in 1810.", svg: tpChain(["Jobs can change", "Area can be remeasured", "1810 stays fixed"]), fact: "Wordsworth published his Guide to the Lakes in 1810 (Lake District National Park Authority).", words: [["remeasure", "to measure again"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed or counted?", hint: "A meaning or a number that can change?",
        bins: [{ id: "fix", label: "Fixed meaning or date" }, { id: "cnt", label: "Counted or measured" }],
        items: [{ id: "a", label: "A region is part of a country", icon: "paper", bin: "fix" }, { id: "b", label: "A National Park is protected by law", icon: "paper", bin: "fix" }, { id: "c", label: "Wordsworth's guide came out in 1810", icon: "paper", bin: "fix" }, { id: "d", label: "The Park covers 2,362 square kilometres", icon: "ruler", bin: "cnt" }, { id: "e", label: "About 15,000 tourism jobs", icon: "beads", bin: "cnt" }, { id: "f", label: "15 National Parks in the UK", icon: "beads", bin: "cnt" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "A region is a part of a country or the world", [["There are exactly 15,000 tourism jobs forever", "false-certainty"], ["The Park will always cover 2,362 square kilometres", "false-certainty"]], "Fixed.", "OAK-LD-INTRO"),
        Q("Which of these is a count that can change?", "About 15,000 tourism jobs", [["A National Park is protected by law", "false-certainty"], ["The guide came out in 1810", "false-certainty"]], "Counts can change.", "OAK-LD-WORK"),
        Q("When did Wordsworth publish his Guide to the Lakes?", "1810", [["1847", "time-direction"], ["1910", "time-direction"]], "1810.", "LDNPA-FACTS"),
        Q("Why can a count like 15,000 jobs change?", "People start and leave jobs over time", [["Numbers move by themselves", "overclaim"], ["Jobs are carved in rock", "overclaim"]], "Jobs change.", "OAK-LD-WORK"),
        Q("What area does the Park Authority give?", "2,362 square kilometres", [["236 square kilometres", "number-swap"], ["23,620 square kilometres", "number-swap"]], "2,362.", "LDNPA-FACTS"),
        Q("What does fixed mean?", "Not changing", [["Very old", "word-guess"], ["Broken", "word-guess"]], "Not changing.", "OAK-LD-INTRO", true)
      ])
    ]
  });
})();
