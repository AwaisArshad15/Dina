// The Aztecs, levels 6 to 12: a giant lake city, cacao and markets, two calendars, school, words and people today, found under the city, the lake city as a system.

function azCityKitSVG(cap, n) {
  let s = tpBg(cap, "#cfe6f2", "#f1f6e6") + '<rect x="0" y="130" width="400" height="80" fill="#6bbbea" opacity=".75"/><rect x="0" y="60" width="400" height="80" fill="#c8d9a0" opacity=".6"/>';
  s += '<ellipse cx="200" cy="150" rx="86" ry="30" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.2"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="700"><path d="M170 150l10-34h40l10 34Z" fill="#d9bd84" stroke="' + INK + '" stroke-width="2"/><rect x="186" y="100" width="28" height="18" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/></g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="0" data-ms="800" data-grow="0.05" data-bx="200" data-by="150"><path d="M114 150H20M286 150H380M200 180V210" stroke="#a67840" stroke-width="8" stroke-linecap="round"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="0" data-ms="800" data-grow="0.05" data-bx="60" data-by="110"><path d="M60 100H150" stroke="#2f7fc0" stroke-width="4" stroke-dasharray="6 5"/><rect x="40" y="96" width="24" height="16" fill="#9a8a6a" stroke="' + INK + '" stroke-width="2"/></g>';
  return s + pill(200, 84, n >= 2 ? "Causeways and a water pipe" : n >= 1 ? "Three causeways to the shore" : "A city on an island", 13) + kCap(cap);
}

function azSchoolSVG(cap) {
  let s = tpBg(cap, "#f6e8c0", "#fbf2d8") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  s += '<g data-seq="0/2" data-rise="8" data-ms="600"><rect x="50" y="90" width="120" height="62" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.2"/><path d="M44 90h132l-66-26Z" fill="#a67840" stroke="' + INK + '" stroke-width="2.2"/></g>';
  s += '<g data-seq="1/2" data-rise="8" data-ms="600"><rect x="230" y="96" width="120" height="56" fill="#b8c9a0" stroke="' + INK + '" stroke-width="2.2"/><path d="M224 96h132l-66-24Z" fill="#8aa070" stroke="' + INK + '" stroke-width="2.2"/></g>';
  s += kFigure(110, 198, 0.7, { robe: "#f2ead6", trim: "#8a4a9e" }) + kFigure(290, 198, 0.7, { robe: "#f2ead6", trim: "#4f9a3a", item: "basket" });
  return s + pill(110, 58, "Calmecac: nobles", 12) + pill(290, 64, "Telpochcalli: commoners", 12) + kCap(cap);
}

(function () {
  const AZ = TOPICS.filter(function (t) { return t.id === "his-aztec"; })[0];
  AZ.sources.push(
    { id: "WHE-TENOCH", text: "World History Encyclopedia, Tenochtitlan: Tenochtitlan was one of the greatest cities in Mesoamerica and, with over 200,000 residents, certainly the most populous; a stone aqueduct brought fresh water from springs near Chapultepec Hill; Tlatelolco's market was nearby (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Tenochtitlan/" },
    { id: "FAMSI-TENOCH", text: "John Pohl, FAMSI, Tenochtitlan: scholars estimate that between 200,000 and 250,000 people lived in Tenochtitlan in 1500, more than four times the population of London at that time; three major causeways ran from the mainland into the city (checked 22 Dec 2026).", url: "https://www.famsi.org/research/pohl/sites/tenochtitlan.html" },
    { id: "LIVESCI-TENOCH", text: "Live Science, Tenochtitlan: History of Aztec Capital: the city had an aqueduct that brought drinking water and a great temple dedicated to Huitzilopochtli and Tlaloc; Tlatelolco was a trade city, and the union of the two cities made the site the economic and political centre of the Valley of Mexico (checked 22 Dec 2026).", url: "https://www.livescience.com/34660-tenochtitlan.html" },
    { id: "NG-KIDS-AZ2", text: "National Geographic Kids, Aztec civilization: the Aztecs used two calendars, a 365-day calendar and a 260-day ritual cycle, which lined up every 52 years; the busiest market days in Tenochtitlan drew 50,000 people; utility workers found the ruins of Templo Mayor in 1978; the ruins of Tenochtitlan lie beneath modern Mexico City; farmers in canoes tended floating gardens growing maize, tomatoes and beans; many Aztec descendants live in Mexico today; stone aqueducts brought fresh water into the city (checked 22 Dec 2026).", url: "https://kids.nationalgeographic.com/history/article/aztec-civilization" },
    { id: "DAY-AZTEC", text: "The Day, Aztecs briefing (secondary, for a second reviewer): every Aztec child was educated; until 14 children were taught at home; noble children then went to the calmecac to learn history, literacy and religion; the telpochcalli was the school for common boys, who learned farming skills and fighting; for 100 cacao beans an Aztec could buy a canoe of fresh water or a turkey hen; the word chocolate comes from the Aztec word xocolatl; more than a million people in central Mexico speak Nahuatl today (checked 22 Dec 2026).", url: "https://theday.co.uk/briefings/aztecs" },
    { id: "CAM-AZTEC", text: "Cambridge University Press, Discovering, uncovering and interpreting the Aztec world: about 1.5 million people still speak the Nahuatl language, and some features of native life have survived (checked 22 Dec 2026).", url: "https://cambridge.org/core/services/aop-cambridge-core/content/view/E15F9129A63A45F06083643FD38C9A3D/9781139017046c1_p3-30_CBO.pdf/discovering-uncovering-and-interpreting-the-aztec-world.pdf" },
    { id: "EBSCO-TENOCH", text: "EBSCO Research Starters, Aztecs build Tenochtitlan: the Aztecs built a commercial network that brought food, rare feathers, precious metals and other goods to the Valley of Mexico, many traded at the great market at Tlatelolco (checked 22 Dec 2026).", url: "https://ebsco.com/research-starters/anthropology/aztecs-build-tenochtitlan" }
  );

  AZ.levels.push({
    n: 6, think: "compare", skill: "giant-lake-city",
    lesson: [
      { say: "Tenochtitlan was huge. About 1500 between 200,000 and 250,000 people lived there. That was more than four times the population of London at that time.", svg: tpBars("People in the city, about 1500", [["Tenochtitlan", 200000, "#c8432f"], ["London (a quarter or less)", 50000, "#2f5fd0"]], 220000), predict: P("Compared with London, Tenochtitlan was...", ["Much bigger", "Much smaller", "The same size"], 0, "More than four times the population of London."), fact: "Between 200,000 and 250,000 people lived in Tenochtitlan in 1500, more than four times London's population.", words: [["resident", "a person who lives in a place"]] },
      { say: "It stood on an island in a lake. Three long causeways joined it to the shore. People and goods walked along them.", svg: azCityKitSVG("A city on an island", 1), fact: "Three major causeways ran from the mainland into Tenochtitlan.", words: [["causeway", "a raised road across water"]] },
      { say: "Lake water was salty, so fresh water was a problem. A stone aqueduct brought drinking water from springs near Chapultepec Hill.", svg: azCityKitSVG("Fresh water for the city", 2), predict: P("How did the city get fresh drinking water?", ["A stone aqueduct", "Rain only", "From the lake"], 0, "A stone aqueduct brought fresh water from springs."), fact: "A stone aqueduct brought fresh water to the city from springs near Chapultepec Hill.", words: [["aqueduct", "a channel that carries water"]] },
      { say: "At its heart stood the Templo Mayor, the great temple. It had two shrines, one to Huitzilopochtli and one to Tlaloc, the god of rain.", svg: azCityKitSVG("The great temple", 0), fact: "The Templo Mayor was dedicated to Huitzilopochtli and the rain god Tlaloc.", words: [["temple", "a building for worship"]] },
      { say: "Next door was the trade city of Tlatelolco. Together they became the economic and political centre of the Valley of Mexico.", svg: tpCards("Twin cities", [["Tenochtitlan", "Capital and temple"], ["Tlatelolco", "Great market"]]), fact: "Tenochtitlan and Tlatelolco together became the economic and political centre of the Valley of Mexico.", words: [["economic", "to do with money and trade"]] }
    ],
    do: { engine: "explain", cfg: { title: "A giant lake city", hint: "Think about size, causeways and water.", cases: [
      { story: "Check how big and how joined the city was.", slots: [
        SL("Tenochtitlan had about...", "200,000 people or more", [["2,000 people", "number-swap"], ["20 people", "number-swap"]], "A great city."),
        SL("It stood on an island in a...", "lake", [["desert", "place-swap"], ["glacier", "place-swap"]], "Lake Texcoco."),
        SL("Three roads joined it to the shore called...", "causeways", [["canals", "word-guess"], ["tunnels", "word-guess"]], "Raised roads."),
        SL("Compared with London, it was...", "more than four times bigger", [["smaller", "time-direction"], ["the same", "time-direction"]], "Around 1500.")] },
      { story: "Check how the city kept going.", slots: [
        SL("Fresh water came through an...", "aqueduct", [["ocean", "word-guess"], ["iceberg", "false-certainty"]], "A stone channel."),
        SL("The great temple was the...", "Templo Mayor", [["Great Wall", "place-swap"], ["Colosseum", "place-swap"]], "At the heart."),
        SL("The temple honoured Huitzilopochtli and...", "Tlaloc", [["Zeus", "ruler-mix"], ["Ra", "ruler-mix"]], "The rain god."),
        SL("The great market was in...", "Tlatelolco", [["Giza", "place-swap"], ["Ur", "place-swap"]], "The twin city.")] }
    ] } },
    quiz: [
      Q("About how many people lived in Tenochtitlan around 1500?", "200,000 to 250,000", [["2,000 to 2,500", "number-swap"], ["20 to 25 million", "number-swap"]], "Scholars estimate 200,000 to 250,000.", "FAMSI-TENOCH"),
      Q("How many major causeways joined the city to the mainland?", "Three", [["One", "number-swap"], ["Thirty", "number-swap"]], "Three major causeways ran from the mainland.", "FAMSI-TENOCH"),
      Q("How did the city get fresh drinking water?", "By a stone aqueduct", [["From the salty lake", "false-certainty"], ["By rain barrels only", "false-certainty"]], "A stone aqueduct brought fresh water.", "WHE-TENOCH"),
      Q("Which two gods was the Templo Mayor dedicated to?", "Huitzilopochtli and Tlaloc", [["Ra and Osiris", "ruler-mix"], ["Zeus and Hera", "ruler-mix"]], "It honoured Huitzilopochtli and Tlaloc.", "LIVESCI-TENOCH"),
      Q("Where was the great market?", "Tlatelolco", [["Cusco", "place-swap"], ["Anyang", "place-swap"]], "The great market was at Tlatelolco.", "EBSCO-TENOCH"),
      Q("Which crops grew on the floating gardens near the city?", "Maize, tomatoes and beans", [["Rice and tea", "crop-mix"], ["Wheat and oats", "crop-mix"]], "Farmers in canoes tended floating gardens of maize, tomatoes and beans.", "NG-KIDS-AZ2", true)
    ] });

  AZ.levels.push({
    n: 7, think: "calculate", skill: "cacao-and-markets",
    lesson: [
      { say: "Aztecs bought and sold in great markets. The busiest days drew fifty thousand people. Compare that with a grocery store.", svg: tpBars("People at the market on a busy day", [["Busiest market day", 50000, "#17856b"]], 55000), fact: "The busiest market days in Tenochtitlan drew 50,000 people.", words: [["market", "a place where people buy and sell"]] },
      { say: "Traders brought food, feathers, metals and other goods from across the empire. Many goods were sold at Tlatelolco.", svg: tpChain(["Goods come in from the empire", "Traders bring them to Tlatelolco", "People buy and swap", "The city is fed and supplied"]), fact: "The Aztecs built a commercial network that brought many goods to the Valley of Mexico.", words: [["commodity", "a good that is bought and sold"]] },
      { say: "How did they pay? Cacao beans were used as small money. One hundred cacao beans could buy a turkey hen or a canoe of fresh water.", svg: tpBars("Price in cacao beans", [["A turkey hen", 100, "#8a5a2b"], ["A canoe of fresh water", 100, "#2f7fc0"]], 120), predict: P("How many beans bought a turkey hen?", ["100", "10", "1,000"], 0, "100 cacao beans could buy a turkey hen."), fact: "For 100 cacao beans an Aztec could buy a canoe of fresh water or a turkey hen.", words: [["cacao", "the seed from which chocolate is made"]] },
      { say: "Do the sum. Three turkey hens at 100 beans each cost 300 beans. A turkey hen and a canoe of water together cost 200 beans.", svg: tpBars("Bean sums", [["Three hens", 300, "#8a5a2b"], ["Hen and canoe", 200, "#c8761f"]], 320), predict: P("What do three turkey hens cost at 100 beans each?", ["300 beans", "103 beans", "30 beans"], 0, "3 times 100 is 300."), fact: "Three hens at 100 beans each cost 300 beans.", words: [["multiply", "to add the same number several times"]] },
      { say: "Chocolate came from here too. The word comes from the Aztec word xocolatl. It was a cocoa drink for special occasions.", svg: tpCards("A word that stayed", [["xocolatl", "Aztec word for|a cocoa drink"], ["chocolate", "Our word today"]]), fact: "The word chocolate comes from the Aztec word xocolatl.", words: [["xocolatl", "the Aztec word for a cocoa drink"]] }
    ],
    do: { engine: "predict", cfg: { title: "Cacao sums", beats: [
      { say: "A turkey hen costs 100 cacao beans.", svg: tpBars("Price", [["One hen", 100, "#8a5a2b"]], 400), reveal: tpBars("Price", [["One hen", 100, "#8a5a2b"], ["Two hens", 200, "#8a5a2b"], ["Four hens", 400, "#8a5a2b"]], 400), predict: P("What do four hens cost?", ["400 beans", "104 beans", "40 beans"], 0, "4 times 100 is 400.") },
      { say: "A hen and a canoe of water each cost 100 beans.", svg: tpBars("Prices", [["Hen", 100, "#8a5a2b"], ["Canoe", 100, "#2f7fc0"]], 220), reveal: tpBars("Together", [["Hen", 100, "#8a5a2b"], ["Canoe", 100, "#2f7fc0"], ["Both", 200, "#c8761f"]], 220), predict: P("What do both cost?", ["200 beans", "100 beans", "20 beans"], 0, "100 plus 100 is 200.") }
    ] } },
    quiz: [
      Q("About how many people did the busiest market days draw?", "About 50,000", [["About 500", "number-swap"], ["About 5 million", "number-swap"]], "The busiest days drew 50,000 people.", "NG-KIDS-AZ2"),
      Q("What small money did the Aztecs use?", "Cacao beans", [["Gold coins", "money-guess"], ["Paper notes", "money-guess"]], "Cacao beans were used to buy things.", "DAY-AZTEC"),
      Q("How many beans bought a turkey hen?", "100", [["10", "number-swap"], ["1,000", "number-swap"]], "A hen cost 100 beans.", "DAY-AZTEC"),
      Q("What do three hens cost at 100 beans each?", "300 beans", [["103 beans", "calc-slip"], ["30 beans", "calc-slip"]], "3 times 100 is 300.", "DAY-AZTEC"),
      Q("Where does the word chocolate come from?", "The Aztec word xocolatl", [["Greek", "language-swap"], ["Latin", "language-swap"]], "It comes from xocolatl.", "DAY-AZTEC"),
      Q("What did the Triple Alliance demand from conquered peoples?", "Tribute", [["Chocolate only", "false-certainty"], ["Nothing", "false-certainty"]], "Conquered peoples paid tribute.", "WHE-AZTEC", true)
    ] });

  AZ.levels.push({
    n: 8, think: "interpret", skill: "two-calendars",
    lesson: [
      { say: "The Aztecs used two calendars at once. One had 365 days, like our year. The other had 260 days and was a ritual cycle.", svg: tpBars("Days in each calendar", [["Year calendar", 365, "#17856b"], ["Ritual cycle", 260, "#8a4a9e"]], 400), predict: P("How many days were in the ritual cycle?", ["260", "365", "52"], 0, "A 260-day ritual cycle."), fact: "The Aztecs used a 365-day calendar and a 260-day ritual cycle.", words: [["ritual", "a special ceremony done in a set way"], ["calendar", "a way of counting days and years"]] },
      { say: "How much longer is the year calendar? 365 minus 260. That is 105 days.", svg: tpBars("The difference", [["Year", 365, "#17856b"], ["Ritual", 260, "#8a4a9e"], ["Difference", 105, "#f0b429"]], 400), predict: P("What is 365 minus 260?", ["105", "115", "125"], 0, "365 minus 260 is 105."), fact: "365 minus 260 is 105 days.", words: [["difference", "how much more one number is than another"]] },
      { say: "Start both on the same day. They drift apart, and come together again after 52 years. Then a new 52-year cycle begins.", svg: tpChain(["Both calendars start together", "They drift apart", "After 52 years they line up again", "A new cycle begins"]), predict: P("After how many years did the two calendars line up?", ["52", "5", "260"], 0, "They lined up every 52 years."), fact: "The two calendars lined up every 52 years.", words: [["cycle", "a set of events that repeat"]] },
      { say: "Fifty-two years is a long time. A person who saw a new cycle begin might see one more in a lifetime. Counting like this needed careful records.", svg: tpChain(["Cycle begins", "52 years pass", "Both calendars meet again", "Count a new cycle"]), fact: "The two calendars lined up every 52 years.", words: [["lifetime", "the years a person lives"]] },
      { say: "So calendars are a tool of the city. Priests and rulers used them to plan festivals, markets and planting.", svg: tpChain(["Count days", "Plan festivals and markets", "Plan planting", "Keep the city running"]), fact: "Calendars helped organise festivals, markets and farming.", words: [["plan", "to decide ahead of time"]] }
    ],
    do: { engine: "sort", cfg: { title: "Which calendar?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "365 days or 260 days?",
      bins: [{ id: "year", label: "365-day calendar" }, { id: "ritual", label: "260-day ritual cycle" }],
      items: [{ id: "a", label: "A year like ours", icon: "seedling", bin: "year" }, { id: "b", label: "365 days long", icon: "ruler", bin: "year" }, { id: "c", label: "260 days long", icon: "ruler", bin: "ritual" }, { id: "d", label: "Ritual cycle", icon: "tablet", bin: "ritual" }] } },
    quiz: [
      Q("How many calendars did the Aztecs use?", "Two", [["One", "number-swap"], ["Twelve", "number-swap"]], "They used a 365-day calendar and a 260-day cycle.", "NG-KIDS-AZ2"),
      Q("How many days were in the ritual cycle?", "260", [["365", "number-swap"], ["52", "number-swap"]], "The ritual cycle had 260 days.", "NG-KIDS-AZ2"),
      Q("How many years until the two calendars lined up?", "52", [["5", "number-swap"], ["520", "number-swap"]], "They lined up every 52 years.", "NG-KIDS-AZ2"),
      Q("How many more days does the 365-day calendar have than the 260-day cycle?", "105", [["115", "calc-slip"], ["625", "calc-slip"]], "365 minus 260 is 105.", "NG-KIDS-AZ2"),
      Q("Which calendar was a ritual cycle?", "The 260-day one", [["The 365-day one", "number-swap"], ["The 52-day one", "number-swap"]], "The 260-day cycle was a ritual cycle.", "NG-KIDS-AZ2"),
      Q("What did the Aztec call themselves?", "Mexica", [["Aztec only", "name-swap"], ["Inca", "name-swap"]], "The Mexica built Tenochtitlan.", "WHE-AZTEC", true)
    ] });

  AZ.levels.push({
    n: 9, think: "imagine", skill: "school-day",
    lesson: [
      { say: "Imagine being a child in Tenochtitlan. In the early years you learned at home from your parents. Every child was educated.", svg: tpPeople("Learning at home", "Every child was taught", 3, [null, "basket", null]), fact: "Every Aztec child was educated. Until about 14 they were taught by their parents at home.", words: [["educate", "to teach"]] },
      { say: "Then came school. Noble children went to the calmecac. They learned history, reading and writing, and religion.", svg: azSchoolSVG("Two kinds of school"), predict: P("Which school was for noble children?", ["The calmecac", "The telpochcalli", "Neither"], 0, "Noble children went to the calmecac."), fact: "Noble children went to the calmecac to learn history, literacy and religion.", words: [["calmecac", "the school for noble children"]] },
      { say: "Common boys went to the telpochcalli. There they learned farming skills and how to fight.", svg: azSchoolSVG("The school for commoners"), fact: "The telpochcalli was the school for common boys, who learned farming and fighting skills.", words: [["telpochcalli", "the school for common boys"]] },
      { say: "Who went to school? Everyone. Girls, boys, nobles, farmers and slaves were all educated.", svg: tpPeople("Everyone learned", "Every child was educated", 4, [null, null, null, null]), fact: "In Aztec society every child was educated: girls, boys, nobles, farmers and slaves.", words: [["slave", "a person owned by another"]] },
      { say: "The ruins of the calmecac in Tenochtitlan were found in the 2000s. They lie beneath a cultural centre in Mexico City. A school lost for 500 years came back.", svg: tpChain(["Tenochtitlan fell in 1521", "Mexico City grew above it", "In the 2000s the calmecac ruins were found"]), fact: "The remains of Tenochtitlan's calmecac were found in the 2000s beneath a centre in Mexico City.", words: [["remains", "what is left of something old"]] }
    ],
    do: { engine: "sort", cfg: { title: "Which school?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Calmecac was for nobles. Telpochcalli was for common boys.",
      bins: [{ id: "cal", label: "Calmecac" }, { id: "tel", label: "Telpochcalli" }],
      items: [{ id: "a", label: "For noble children", icon: "hall", bin: "cal" }, { id: "b", label: "History and religion", icon: "tablet", bin: "cal" }, { id: "c", label: "Reading and writing", icon: "paper", bin: "cal" }, { id: "d", label: "For common boys", icon: "home", bin: "tel" }, { id: "e", label: "Farming skills", icon: "wheat", bin: "tel" }, { id: "f", label: "Fighting skills", icon: "block", bin: "tel" }] } },
    quiz: [
      Q("Where did young children learn first?", "At home from their parents", [["In a palace", "place-swap"], ["On a ship", "place-swap"]], "Children were taught by parents at home until about 14.", "DAY-AZTEC"),
      Q("Which school was for noble children?", "The calmecac", [["The telpochcalli", "role-swap"], ["The quipu school", "role-swap"]], "Noble children went to the calmecac.", "DAY-AZTEC"),
      Q("What did the telpochcalli teach?", "Farming and fighting", [["Only poetry", "false-certainty"], ["Computer coding", "modern-guess"]], "Common boys learned farming and fighting.", "DAY-AZTEC"),
      Q("What did calmecac students learn?", "History, literacy and religion", [["Only cooking", "false-certainty"], ["Only sailing", "false-certainty"]], "They learned history, literacy and religion.", "DAY-AZTEC"),
      Q("When were the calmecac ruins found?", "In the 2000s", [["In the 1200s", "number-swap"], ["In 1521", "number-swap"]], "They were found in the 2000s.", "DAY-AZTEC"),
      Q("Which children in Aztec society were educated?", "Every child", [["Only kings", "false-certainty"], ["Only boys", "false-certainty"]], "Every child was educated.", "DAY-AZTEC", true)
    ] });

  AZ.levels.push({
    n: 10, think: "trace", skill: "words-and-people-today",
    lesson: [
      { say: "Follow a word. Chocolate. It comes from the Aztec word xocolatl, a cocoa brew for special days. A word travelled 500 years.", svg: tpChain(["xocolatl in Nahuatl", "Spanish chocolate", "English chocolate"]), fact: "The word chocolate comes from the Aztec word xocolatl.", words: [["Nahuatl", "the Aztec language"]] },
      { say: "Nahuatl is not dead. More than a million people in Mexico speak it today. Some experts say about one and a half million.", svg: tpBars("Nahuatl speakers today (millions)", [["At least", 1, "#17856b"], ["About", 1.5, "#8a4a9e"]], 2, " million"), predict: P("Do people still speak Nahuatl?", ["Yes, over a million", "No, nobody", "Only a hundred"], 0, "More than a million people speak Nahuatl."), fact: "More than a million people in Mexico speak Nahuatl today. Some say about 1.5 million.", words: [["descendant", "a person who comes from people of long ago"]] },
      { say: "The Aztec Empire fell in 1521. But the people did not disappear. Many Aztec descendants live in Mexico today.", svg: tpPeople("Aztec descendants", "Still living in Mexico", 4, [null, null, null, null]), fact: "Many Aztec descendants still live in Mexico today.", words: [["descend", "to come from earlier people"]] },
      { say: "Food lasts too. Maize, beans and squash, grown together as the three sisters, fed the city. They are still staples in Mexican food.", svg: tpCards("Three crops", [["Maize", "Staple food"], ["Beans", "Staple food"], ["Squash", "Staple food"]]), fact: "Maize, beans and squash were crucial for feeding the city's people.", words: [["staple", "a main food that people eat a lot of"]] },
      { say: "So the past is not far away. Words, food, language and people carry it forward. Tenochtitlan lies under Mexico City today.", svg: tpChain(["1521 the empire falls", "Words and food continue", "Nahuatl is still spoken", "Mexico City stands on the old city"]), fact: "The ruins of Tenochtitlan lie beneath modern Mexico City.", words: [["continue", "to go on"]] }
    ],
    do: { engine: "explain", cfg: { title: "What lasted", hint: "Think about words, language and people.", cases: [
      { story: "Check what lasted from the Aztecs.", slots: [
        SL("The word chocolate comes from...", "xocolatl", [["Latin", "language-swap"], ["Greek", "language-swap"]], "An Aztec word."),
        SL("The Aztec language was called...", "Nahuatl", [["Quechua", "language-swap"], ["Maya", "language-swap"]], "Still spoken."),
        SL("Nahuatl speakers today number over...", "a million", [["a hundred", "number-swap"], ["ten", "number-swap"]], "Over a million."),
        SL("Aztec descendants live in...", "Mexico", [["Egypt", "place-swap"], ["Peru", "place-swap"]], "Still today.")] },
      { story: "Check the ruins and the food.", slots: [
        SL("The ruins of Tenochtitlan lie beneath...", "Mexico City", [["London", "place-swap"], ["Cairo", "place-swap"]], "Under a modern city."),
        SL("Maize, beans and squash are called the...", "three sisters", [["three kings", "word-guess"], ["three seas", "word-guess"]], "Grown together."),
        SL("The empire fell in...", "1521", [["1121", "number-swap"], ["1821", "number-swap"]], "Spanish conquest."),
        SL("The Aztec people today...", "still live in Mexico", [["all vanished", "false-certainty"], ["moved to Europe", "false-certainty"]], "They did not disappear.")] }
    ] } },
    quiz: [
      Q("Where does the word chocolate come from?", "The Aztec word xocolatl", [["The Roman word cacaus", "language-swap"], ["The Greek word kokos", "language-swap"]], "It comes from xocolatl.", "DAY-AZTEC"),
      Q("What is Nahuatl?", "The Aztec language", [["A kind of boat", "word-guess"], ["A god", "word-guess"]], "Nahuatl is the Aztec language.", "CAM-AZTEC"),
      Q("About how many people speak Nahuatl today?", "More than a million", [["About 100", "number-swap"], ["None", "false-certainty"]], "About 1 to 1.5 million speak it.", "CAM-AZTEC"),
      Q("What lies beneath modern Mexico City?", "The ruins of Tenochtitlan", [["The ruins of Cusco", "place-swap"], ["The ruins of Giza", "place-swap"]], "Tenochtitlan lies beneath it.", "NG-KIDS-AZ2"),
      Q("Which three crops fed the city?", "Maize, beans and squash", [["Rice, tea and coffee", "crop-mix"], ["Wheat, oats and rye", "crop-mix"]], "They were crucial food crops.", "NG-KIDS-AZ2"),
      Q("In which year did the Aztec capital fall to the Spanish?", "1521", [["1321", "number-swap"], ["1721", "number-swap"]], "The capital fell in 1521.", "WHE-FALL", true)
    ] });

  AZ.levels.push({
    n: 11, think: "uncover", skill: "under-the-city",
    lesson: [
      { say: "Where is the Templo Mayor today? Under Mexico City. For nearly 500 years nobody knew exactly where. Then in 1978 utility workers stumbled on its ruins.", svg: tpChain(["1521: the city is destroyed", "Mexico City is built on top", "1978: workers find the temple ruins"]), predict: P("In which year were the Templo Mayor ruins found?", ["1978", "1578", "1878"], 0, "Utility workers found the ruins in 1978."), fact: "Utility workers found the ruins of the Templo Mayor in 1978.", words: [["ruins", "what is left of old buildings"]] },
      { say: "How many years between the fall of the city in 1521 and the find in 1978? 1978 minus 1521. That is 457 years.", svg: tpStrip("Lost and found (AD)", 1500, 2000, [["City falls", 1521, 1530, "#c8432f"], ["Temple found", 1978, 1990, "#17856b"]], [["1521", 1521], ["1978", 1978]]), predict: P("What is 1978 minus 1521?", ["457", "447", "557"], 0, "1978 minus 1521 is 457."), fact: "1978 minus 1521 is 457 years.", words: [["archaeologist", "a person who studies the past by digging"]] },
      { say: "Archaeologists still dig there. They are learning what the sacred area looked like. They are still working it out.", svg: tpCards("Still being found", [["Digging", "Archaeologists at work"], ["Learning", "Still working out the sacred area"]]), fact: "Archaeologists are still working out what the sacred area looked like and how it changed.", words: [["excavate", "to dig carefully to find old things"]] },
      { say: "Written clues help too. Spanish writers and Aztec writers both described the city. Where they agree we are more sure. Where they differ we say so.", svg: tpChain(["Spanish written accounts", "Aztec picture books", "Digging finds", "Where they agree we are surer"]), fact: "Spanish and Aztec writings and digs all give evidence about the city.", words: [["account", "a written or spoken report of events"]] },
      { say: "That is how historians work. They combine diggings, writings and pictures. They say what they know and what they still need to find out.", svg: tpChain(["Digs", "Writings", "Pictures", "A careful picture of the past"]), fact: "Historians combine digs, writings and pictures to build a careful picture of the past.", words: [["source", "where a fact comes from"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claims about the temple", questions: [
      CL("Gil says: The Templo Mayor was found in the 1500s.", "Is Gil right?", "No. Workers found it in 1978", [["Yes. Cortes found it in 1521", "false-certainty"], ["Yes. It was never lost", "false-certainty"]], "Utility workers found the ruins in 1978.", "NG-KIDS-AZ2"),
      CL("Hana says: Nothing is left of Tenochtitlan.", "Is Hana right?", "No. Ruins lie beneath Mexico City", [["Yes. Not a single stone", "false-certainty"], ["Yes. The sea took it", "false-certainty"]], "Ruins lie beneath modern Mexico City.", "NG-KIDS-AZ2"),
      CL("Ivo says: Archaeologists know exactly what the sacred area looked like.", "Is Ivo right?", "No. They are still working it out", [["Yes. Every detail is known", "false-certainty"], ["Yes. A photo exists", "false-certainty"]], "Archaeologists are still working it out.", "LIVESCI-TENOCH")
    ] } },
    quiz: [
      Q("In which year did workers find the Templo Mayor ruins?", "1978", [["1678", "number-swap"], ["1278", "number-swap"]], "Utility workers found them in 1978.", "NG-KIDS-AZ2"),
      Q("What lies above the ruins of Tenochtitlan?", "Mexico City", [["Lima", "place-swap"], ["Rome", "place-swap"]], "The ruins lie beneath Mexico City.", "NG-KIDS-AZ2"),
      Q("How many years from 1521 to 1978?", "457", [["447", "calc-slip"], ["557", "calc-slip"]], "1978 minus 1521 is 457.", "NG-KIDS-AZ2"),
      Q("What do archaeologists still try to work out?", "What the sacred area looked like", [["Who won the lottery", "false-certainty"], ["How to fly", "false-certainty"]], "They are still working it out.", "LIVESCI-TENOCH"),
      Q("Which kinds of evidence do historians combine?", "Digs, writings and pictures", [["Only guesses", "false-certainty"], ["Only legends", "false-certainty"]], "They combine several sources.", "LIVESCI-TENOCH"),
      Q("Which people built the island city of Tenochtitlan?", "The Mexica", [["The Inca", "name-swap"], ["The Maya", "name-swap"]], "The Mexica built Tenochtitlan.", "WHE-AZTEC", true)
    ] });

  AZ.levels.push({
    n: 12, think: "synthesise", skill: "lake-city-system",
    lesson: [
      { say: "Join it all up. A lake. Floating gardens. Three causeways. An aqueduct. A great market. A temple. Each part helped the others.", svg: azCityKitSVG("A city system", 2), fact: "Causeways, an aqueduct, markets and a great temple made Tenochtitlan work as a city.", words: [["system", "a set of parts that work together"]] },
      { say: "The lake gave space for chinampas and a safe island. Causeways gave roads. The aqueduct gave drinking water.", svg: tpChain(["Island in the lake", "Chinampas feed the people", "Causeways bring goods", "Aqueduct brings fresh water"]), predict: P("Which part brought fresh water?", ["The aqueduct", "The causeway", "The market"], 0, "The aqueduct brought fresh water."), fact: "A stone aqueduct brought fresh water from springs near Chapultepec Hill.", words: [["safe", "protected from harm"]] },
      { say: "Tribute and trade filled the markets. Tens of thousands bought and sold goods from across the empire.", svg: tpBars("People at a busy market", [["Busy market day", 50000, "#17856b"]], 55000), fact: "The busiest market days drew 50,000 people.", words: [["tribute", "goods paid to a ruler by conquered peoples"]] },
      { say: "Two cities side by side. Tenochtitlan held the great temple. Tlatelolco held the great market. Together they became the economic and political centre of the Valley of Mexico.", svg: tpCards("Two cities, one centre", [["Tenochtitlan", "Great temple"], ["Tlatelolco", "Great market"]]), fact: "Together the twin cities became the economic and political centre of the Valley of Mexico.", words: [["capital", "the main city of a country"]] },
      { say: "And then history changed. In 1521 the city fell to the Spanish and their allies. But the Aztec story did not end. Words, food, language and people continue.", svg: tpChain(["A lake city", "A giant empire", "Fall in 1521", "A living legacy"]), fact: "The Aztec empire fell in 1521 but Nahuatl and Aztec descendants live on.", words: [["legacy", "something left behind for later people"]] }
    ],
    do: { engine: "sort", cfg: { title: "How the city worked", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Food, water, trade or worship?",
      bins: [{ id: "food", label: "Food and water" }, { id: "trade", label: "Trade and worship" }],
      items: [{ id: "chin", label: "Chinampas", icon: "seedling", bin: "food" }, { id: "aq", label: "Aqueduct", icon: "waves", bin: "food" }, { id: "market", label: "Tlatelolco market", icon: "beads", bin: "trade" }, { id: "temple", label: "Templo Mayor", icon: "hall", bin: "trade" }, { id: "cause", label: "Causeways", icon: "block", bin: "trade" }] } },
    quiz: [
      Q("What brought fresh water to Tenochtitlan?", "An aqueduct", [["A canal of seawater", "false-certainty"], ["A glacier", "false-certainty"]], "A stone aqueduct brought fresh water.", "WHE-TENOCH"),
      Q("What joined the island city to the shore?", "Causeways", [["Aeroplanes", "modern-guess"], ["Tunnels", "false-certainty"]], "Three causeways joined it to the mainland.", "FAMSI-TENOCH"),
      Q("Which part of Tenochtitlan was the great temple?", "Templo Mayor", [["Colosseum", "place-swap"], ["Parthenon", "place-swap"]], "The great temple was the Templo Mayor.", "LIVESCI-TENOCH"),
      Q("What did Tenochtitlan and Tlatelolco become together?", "The centre of the Valley of Mexico", [["A small village", "scale-swap"], ["A desert camp", "scale-swap"]], "Together they were the economic and political centre.", "LIVESCI-TENOCH"),
      Q("When did the Aztec Empire fall?", "1521", [["1321", "number-swap"], ["1721", "number-swap"]], "The Aztec Empire fell in 1521.", "WHE-FALL"),
      Q("Which lasting thing came from Aztec culture?", "The Nahuatl language", [["Latin", "language-swap"], ["Greek", "language-swap"]], "Over a million still speak Nahuatl.", "CAM-AZTEC", true)
    ] });

  AZ.status = "complete";
})();
