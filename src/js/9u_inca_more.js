// The Inca, levels 6 to 12: four quarters, road numbers, rope bridges, who ruled, rise of the empire, a messenger's day, what the roads left.

function icBridgeSVG(cap, n) {
  let s = tpBg(cap, "#cfe6f2", "#f1f6e6") + '<path d="M0 100L90 100L110 210H0Z" fill="#9a8a6a" stroke="' + INK + '" stroke-width="2.2"/><path d="M400 100L310 100L290 210H400Z" fill="#9a8a6a" stroke="' + INK + '" stroke-width="2.2"/><path d="M110 210Q200 190 290 210Z" fill="#6bbbea"/>';
  if (n >= 1) s += '<g data-seq="0/3" data-rise="0" data-ms="900" data-grow="0.05" data-bx="90" data-by="104"><path d="M90 104Q200 150 310 104" fill="none" stroke="#7a5a2a" stroke-width="4"/></g>';
  if (n >= 2) s += '<g data-seq="1/3" data-rise="0" data-ms="900" data-grow="0.05" data-bx="90" data-by="98"><path d="M90 98Q200 144 310 98" fill="none" stroke="#7a5a2a" stroke-width="3"/><path d="M90 126Q200 172 310 126" fill="none" stroke="#7a5a2a" stroke-width="3"/></g>';
  if (n >= 3) s += '<g data-seq="2/3" data-rise="4" data-ms="700">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { const x = 120 + k * 22; const y = 98 + Math.sin(Math.PI * (x - 90) / 220) * 46; return '<path d="M' + x + " " + y + "V" + (y + 28) + '" stroke="#7a5a2a" stroke-width="2"/>'; }).join("") + "</g>";
  return s + pill(200, 66, n >= 3 ? "A bridge of woven grass rope" : "Rope across a deep gorge", 13) + kCap(cap);
}

function icRunnerSVG(cap) {
  let s = tpBg(cap, "#f6e8c0", "#fbf2d8") + '<path d="M0 150C100 130 200 170 400 140V210H0Z" fill="#d9bd84"/><path d="M0 160C100 140 200 180 400 150" fill="none" stroke="#a67840" stroke-width="5"/>';
  s += '<g data-seq="0/2" data-rise="0" data-ms="500"><rect x="60" y="120" width="40" height="30" fill="#c9a06a" stroke="' + INK + '" stroke-width="2"/><path d="M56 120h48l-24-16Z" fill="#a67840" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g data-seq="1/2" data-rise="0" data-ms="500"><rect x="300" y="116" width="40" height="30" fill="#c9a06a" stroke="' + INK + '" stroke-width="2"/><path d="M296 116h48l-24-16Z" fill="#a67840" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g class="mwalk" data-walkms="5600">' + kFigure(110, 178, 0.7, { robe: "#f2ead6", trim: "#c8432f", dir: 1 }) + "</g>";
  return s + pill(200, 70, "A station every 20 km or so", 13) + kCap(cap);
}

(function () {
  const IC = TOPICS.filter(function (t) { return t.id === "his-inca"; })[0];
  IC.sources.push(
    { id: "WHE-IGOV", text: "World History Encyclopedia, Inca Government: the capital Cuzco was the centre of power; about 40,000 Incas governed an empire of over 10 million subjects who spoke over 30 languages; the empire extended from Quito in the north to Santiago in the south, the largest in the Americas; Quechua speakers were given privileged status; Pachacuti reigned about 1438 to 1463; kings were called Sapa Inca; garrisons and new administrative centres controlled the elite's subjects; the empire was founded and kept by force and the rulers were often unpopular, with rebellions common; Tawantinsuyo means Land of the Four Quarters (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Inca_Government/" },
    { id: "SI-SUYUS", text: "Smithsonian National Museum of the American Indian, Tawantinsuyu's Four Suyus: the Inka called their empire Tawantinsuyu, The Four Regions Together; each of the four suyus had different people, environments and resources; roads, storehouses, religious sites and administrative stations joined the suyus into one empire; the suyus were Antisuyu, Chinchaysuyu, Contisuyu and Collasuyu (checked 22 Dec 2026).", url: "https://americanindian.si.edu/inkaroad/engineering/activity/four-suyus.html" },
    { id: "WHE-IROAD", text: "World History Encyclopedia, The Inca Road System: the road network, the qhapaq ñan or royal road, was over 40,000 km long, mainly in two main highways running north to south; small stations and larger complexes called tambos stood about every 20 km, where travellers could stay and rest; despite their reputation, Inca roads mostly followed natural contours and straight stretches were rarely more than a few kilometres; rope suspension bridges crossed ravines, braided from reed or grass rope with wooden and fibre floors; information could travel up to 240 km in a day; UNESCO lists the road system as a World Heritage Site (checked 22 Dec 2026).", url: "https://www.worldhistory.org/article/757/the-inca-road-system/" },
    { id: "SI-ROAD5", text: "Smithsonian Insider, 5 reasons the Inka Road is one of the greatest achievements in engineering: rope suspension bridges were an Inka engineering solution; the road was built without modern engineering instruments; the Pan-American Highway and other modern roads rest on the original Inka road (checked 22 Dec 2026).", url: "https://insider.si.edu/2015/05/5-reasons-the-inka-road-is-one-of-the-greatest-achievements-in-engineering/" },
    { id: "SI-GUAMAN", text: "Smithsonian National Museum of the American Indian, Guaman Poma de Ayala: the Qhapaq Ñan is 40,000 km of road across grasslands, rainforest, desert, valleys and mountains; suspension bridges amazed the Spanish; the bridge master, the chakacamayuc, was a respected job usually passed from father to son (checked 22 Dec 2026).", url: "https://b.asp.si.edu/inkaroad/engineering/activity/felipe-guaman-poma-de-ayala.html" },
    { id: "COLLECTOR-ROADS", text: "The Collector, The Hidden Roads of the Mighty Inca Empire (secondary source): communities harvested, twisted and braided grass into thick ropes woven into suspension bridges; the Q'eswachaka bridge near Cusco is rebuilt every year by local communities using traditional methods; UNESCO declared the Qhapaq Ñan a World Heritage Site in 2014 (checked 22 Dec 2026).", url: "https://www.thecollector.com/inca-empire-hidden-roads/" },
    { id: "DISCOVER-ROAD", text: "Discover Magazine, How the Inca Road System Tied Together an Empire and Facilitated Its Fall: the Royal Road had two main veins running roughly parallel to the western coast; some rope bridges were strong enough for Spaniards to cross on horseback; the roads that united the empire also helped the Spanish to move through it (checked 22 Dec 2026).", url: "https://www.discovermagazine.com/how-the-inca-road-system-tied-together-an-empire-and-facilitated-its-fall-42086" },
    { id: "WIKI-INCA2", text: "Wikipedia, Inca Empire (secondary source, marked for a second reviewer): the Inca civilisation rose in the Peruvian highlands in the early 13th century; Pachacuti created Tawantinsuyu in 1438; the Spanish began the conquest in 1532 and by 1572 the last Inca state was conquered (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Inca_Empire" }
  );

  IC.levels.push({
    n: 6, think: "compare", skill: "four-quarters",
    lesson: [
      { say: "The Inca called their empire Tawantinsuyu. It means the four regions together. Cusco, the capital, lay in the middle.", svg: tpPlaces("The four quarters", [["Cusco", 200, 120, "r", "#c8432f"], ["Chinchaysuyu, north-west", 110, 80, "r"], ["Antisuyu, north-east", 270, 76, "r"], ["Collasuyu, south-east", 270, 170, "r"], ["Contisuyu, south-west", 80, 170, "r"]], { sky: "#e4eef4", land: "#c8d9a0", sea: "M0 44h40v166H0Z" }), predict: P("What does Tawantinsuyu mean?", ["The four regions together", "The golden city", "The mountain king"], 0, "It means the four regions together."), fact: "Tawantinsuyu means the four regions together.", words: [["region", "a large area of land"]] },
      { say: "The four regions were very different. They had different people, different land and different resources. Roads, storehouses and stations joined them into one empire.", svg: tpChain(["Four different regions", "Roads and storehouses", "Administrative stations", "One empire"]), fact: "Roads, storehouses and administrative stations joined the four regions into one empire.", words: [["storehouse", "a building for keeping goods"]] },
      { say: "How big? From Quito in the north to Santiago in the south. It was the largest empire in the Americas.", svg: tpPlaces("North to south", [["Quito", 200, 60, "r"], ["Cusco", 200, 120, "r", "#c8432f"], ["Santiago", 200, 180, "r"]], { sky: "#e4eef4", land: "#c8d9a0" }), fact: "The Inca empire stretched from Quito in the north to Santiago in the south.", words: [["empire", "many peoples and lands ruled by one government"]] },
      { say: "Few ruled many. About forty thousand Incas governed over ten million people. They spoke more than thirty different languages.", svg: tpBars("Rulers and subjects", [["Inca rulers", 40000, "#c8432f"], ["People ruled", 10000000, "#17856b"]], 11000000), predict: P("About how many people did the Inca rule?", ["Over 10 million", "About 10,000", "About 100"], 0, "Over 10 million subjects."), fact: "About 40,000 Incas governed over 10 million people who spoke over 30 languages.", words: [["subject", "a person ruled by a king or government"]] },
      { say: "Compare it with the Maya. The Maya were many city-states. The Inca were one empire with one capital and a king called the Sapa Inca.", svg: tpCards("Two ways to rule", [["Maya", "Many city-states"], ["Inca", "One empire|One Sapa Inca"]]), fact: "Kings of the Inca were called Sapa Inca.", words: [["Sapa Inca", "the Unique Inca, the king of the empire"]] }
    ],
    do: { engine: "explain", cfg: { title: "The four quarters", hint: "Think about Cusco and the roads.", cases: [
      { story: "Check how the Inca empire was shaped.", slots: [
        SL("The Inca empire had...", "four regions", [["two regions", "number-swap"], ["forty regions", "number-swap"]], "Tawantinsuyu."),
        SL("The capital was...", "Cusco", [["Quito", "place-swap"], ["Santiago", "place-swap"]], "In the middle."),
        SL("The empire reached from Quito to...", "Santiago", [["Giza", "place-swap"], ["London", "place-swap"]], "In the south."),
        SL("The king was called...", "Sapa Inca", [["pharaoh", "ruler-mix"], ["holy lord", "ruler-mix"]], "The Unique Inca.")] },
      { story: "Check how many people were ruled.", slots: [
        SL("The people ruled numbered over...", "10 million", [["10 thousand", "number-swap"], ["100", "number-swap"]], "A huge number."),
        SL("They spoke more than...", "30 languages", [["3 languages", "number-swap"], ["one language", "false-certainty"]], "Many tongues."),
        SL("Rulers numbered about...", "40,000", [["4 million", "number-swap"], ["400", "number-swap"]], "Few ruled many."),
        SL("Roads and storehouses held the empire...", "together", [["apart", "cause-swap"], ["under water", "false-certainty"]], "One empire.")] }
    ] } },
    quiz: [
      Q("What does Tawantinsuyu mean?", "The four regions together", [["The golden city", "word-guess"], ["The Sun King", "word-guess"]], "It means the four regions together.", "SI-SUYUS"),
      Q("How many regions did the empire have?", "Four", [["Two", "number-swap"], ["Forty", "number-swap"]], "There were four suyus.", "SI-SUYUS"),
      Q("What joined the four regions into one empire?", "Roads, storehouses and stations", [["Aeroplanes", "modern-guess"], ["Rivers of gold", "false-certainty"]], "These joined the suyus.", "SI-SUYUS"),
      Q("How many languages were spoken in the empire?", "Over 30", [["Just 3", "number-swap"], ["Only 1", "false-certainty"]], "Over 30 languages.", "WHE-IGOV"),
      Q("How many Incas governed over 10 million subjects?", "About 40,000", [["About 4 million", "number-swap"], ["About 400", "number-swap"]], "About 40,000 Incas governed.", "WHE-IGOV"),
      Q("What was the Inca capital?", "Cusco", [["Giza", "place-swap"], ["Ur", "place-swap"]], "The capital was Cusco.", "WHE-IGOV", true)
    ] });

  IC.levels.push({
    n: 7, think: "calculate", skill: "road-numbers",
    lesson: [
      { say: "The Inca road network was over forty thousand kilometres long. It ran across deserts, mountains and forests. Most of it was in two main highways running north to south.", svg: tpBars("The Inca roads (km)", [["Inca roads", 40000, "#c8761f"]], 45000), fact: "The Inca road system was over 40,000 km long.", words: [["kilometre", "a thousand metres"]] },
      { say: "Every twenty kilometres or so there was a station. Travellers could sleep and eat there. Look at one hundred kilometres of road. How many stations?", svg: icRunnerSVG("Stations on the road"), predict: P("If a station stands every 20 km, how many in 100 km?", ["5", "20", "2"], 0, "100 divided by 20 is 5."), fact: "Small stations and tambos stood about every 20 km along the road.", words: [["tambo", "a rest station on an Inca road"]] },
      { say: "Messages could travel up to two hundred and forty kilometres in a day. Divide by twenty. That is twelve station stretches in one day.", svg: tpBars("A day's travel (km)", [["Message in a day", 240, "#c8432f"], ["One station stretch", 20, "#17856b"]], 260), predict: P("How many 20 km stretches are in 240 km?", ["12", "20", "24"], 0, "240 divided by 20 is 12."), fact: "Information could travel up to 240 km in a day.", words: [["stretch", "a length of road"]] },
      { say: "How long would a message take from one end to the other? Take just 1,200 km. At 240 km a day, that is five days.", svg: tpBars("1,200 km at 240 km a day", [["Distance", 1200, "#a67840"], ["Each day", 240, "#c8432f"]], 1300), predict: P("How many days is 1,200 km at 240 km a day?", ["5", "6", "50"], 0, "1,200 divided by 240 is 5."), fact: "At 240 km a day, 1,200 km takes five days.", words: [["divide", "to share into equal parts"]] },
      { say: "Many roads curved with the land. Despite stories of long straight roads, the straight stretches were rarely more than a few kilometres.", svg: tpChain(["Mountains and gorges", "Roads follow the land", "Straight bits are short", "Steps and bridges where needed"]), fact: "Straight stretches of Inca road were rarely more than a few kilometres.", words: [["contour", "the shape of the land"]] }
    ],
    do: { engine: "predict", cfg: { title: "Road sums", beats: [
      { say: "A station stands every 20 km. The road section is 100 km.", svg: icRunnerSVG("Stations"), reveal: icRunnerSVG("5 stretches"), predict: P("How many 20 km stretches fit in 100 km?", ["5", "20", "2"], 0, "100 divided by 20 is 5.") },
      { say: "A message travels 240 km a day.", svg: tpBars("Days", [["1,200 km", 1200, "#a67840"]], 1300), reveal: tpBars("Days", [["1,200 km", 1200, "#a67840"], ["Per day", 240, "#c8432f"]], 1300), predict: P("How many days for 1,200 km?", ["5", "6", "50"], 0, "1,200 divided by 240 is 5.") }
    ] } },
    quiz: [
      Q("How long was the Inca road network?", "Over 40,000 km", [["About 40 km", "number-swap"], ["About 400 km", "number-swap"]], "It was over 40,000 km long.", "WHE-IROAD"),
      Q("How often did stations stand?", "About every 20 km", [["About every 2 km", "number-swap"], ["About every 200 km", "number-swap"]], "Stations stood about every 20 km.", "WHE-IROAD"),
      Q("How many stations fit in 100 km at one every 20 km?", "5", [["20", "calc-slip"], ["2", "calc-slip"]], "100 divided by 20 is 5.", "WHE-IROAD"),
      Q("How far could information travel in one day?", "Up to 240 km", [["Up to 24 km", "number-swap"], ["Up to 2,400 km", "number-swap"]], "Up to 240 km in a day.", "WHE-IROAD"),
      Q("How many days to carry a message 1,200 km at 240 km a day?", "5 days", [["6 days", "calc-slip"], ["50 days", "calc-slip"]], "1,200 divided by 240 is 5.", "WHE-IROAD"),
      Q("A quipu kept records using what?", "Knotted strings", [["Clay tablets", "material-swap"], ["Carved stone", "material-swap"]], "Quipus kept records in knotted strings.", "LUMEN-INCA", true)
    ] });

  IC.levels.push({
    n: 8, think: "construct", skill: "rope-bridges",
    lesson: [
      { say: "How do you cross a deep gorge with no iron and no wheels? The Inca built bridges from grass. Communities gathered grass.", svg: icBridgeSVG("A gorge to cross", 0), predict: P("What did the Inca make rope bridges from?", ["Grass", "Steel", "Plastic"], 0, "They braided grass into thick ropes."), fact: "Communities harvested, twisted and braided grass into thick ropes for bridges.", words: [["gorge", "a deep narrow valley with steep sides"]] },
      { say: "Step one. Twist and braid the grass into ropes. Then braid the ropes into big cables.", svg: icBridgeSVG("Cables across the gorge", 1), fact: "Rope suspension bridges were braided from reed or grass rope.", words: [["braid", "to weave strands together"]] },
      { say: "Step two. Stretch the cables across the gorge. Hang thinner ropes beside them for handrails.", svg: icBridgeSVG("Cables and handrails", 2), fact: "Suspension bridges crossed ravines on thick braided cables.", words: [["suspension", "hanging from above"]] },
      { say: "Step three. Add a floor of wood and woven fibre. Now people could cross. Some bridges were strong enough for Spaniards to cross on horseback.", svg: icBridgeSVG("The finished bridge", 3), predict: P("What went on the floor?", ["Wood and fibre", "Glass", "Concrete"], 0, "The floors were wooden and fibre."), fact: "Rope bridges had wooden and fibre flooring.", words: [["flooring", "the surface you walk on"]] },
      { say: "The Q'eswachaka bridge near Cusco is rebuilt every year by local communities. They use the same methods as long ago. The bridge master was a respected job, usually passed from father to son.", svg: tpChain(["Gather grass", "Twist and braid", "Stretch the cables", "Lay the floor", "Do it again next year"]), fact: "The Q'eswachaka bridge is rebuilt every year by local communities using traditional methods.", words: [["tradition", "a way of doing things passed down"]] }
    ],
    do: { engine: "sort", cfg: { title: "Build a rope bridge", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Which parts did an Inca bridge have?",
      bins: [{ id: "yes", label: "Part of an Inca rope bridge" }, { id: "no", label: "Not part of it" }],
      items: [{ id: "grass", label: "Braided grass ropes", icon: "wheat", bin: "yes" }, { id: "floor", label: "Wood and fibre floor", icon: "block", bin: "yes" }, { id: "rails", label: "Rope handrails", icon: "wheat", bin: "yes" }, { id: "steel", label: "Steel cables", icon: "block", bin: "no" }, { id: "conc", label: "Concrete pillars", icon: "block", bin: "no" }] } },
    quiz: [
      Q("What were Inca suspension bridges made from?", "Braided grass rope", [["Steel", "material-guess"], ["Glass", "material-guess"]], "Rope bridges were braided from grass.", "WHE-IROAD"),
      Q("What was the floor of the bridge made of?", "Wood and fibre", [["Marble", "material-guess"], ["Gold", "material-guess"]], "Floors were wood and fibre.", "WHE-IROAD"),
      Q("What is the Q'eswachaka bridge?", "A grass rope bridge rebuilt every year", [["A stone aqueduct", "form-swap"], ["A tunnel", "form-swap"]], "It is rebuilt every year.", "COLLECTOR-ROADS"),
      Q("Who was the bridge master?", "The chakacamayuc", [["The Sapa Inca", "role-swap"], ["A runner", "role-swap"]], "The bridge master was the chakacamayuc.", "SI-GUAMAN"),
      Q("How was the bridge master's job usually passed on?", "From father to son", [["By a lottery", "false-certainty"], ["By exam", "false-certainty"]], "It was usually passed from father to son.", "SI-GUAMAN"),
      Q("Why were terraces useful to Inca farmers?", "They allowed farming on steep slopes", [["Sail on mountains", "false-certainty"], ["Cross rivers", "use-guess"]], "Terraces let them farm on slopes.", "LUMEN-INCA", true)
    ] });

  IC.levels.push({
    n: 9, think: "distinguish", skill: "who-ruled",
    lesson: [
      { say: "At the top of the empire stood the Sapa Inca. The Inca kept lists of their kings. Pachacuti ruled from about 1438 to 1463.", svg: tpCards("The Sapa Inca", [["Sapa Inca", "Unique Inca|King for life"], ["Pachacuti", "About 1438 to 1463"]]), fact: "The Inca kept lists of their hereditary kings, the Sapa Inca.", words: [["hereditary", "passed from parent to child"]] },
      { say: "Next came nobles. Speakers of Quechua, the Inca language, had privileged status. This noble class held the important jobs.", svg: tpCards("Who held power", [["Nobles", "Quechua speakers|Important jobs"], ["Subjects", "Many other languages"]]), predict: P("Which language gave people privileged status?", ["Quechua", "Latin", "Maya"], 0, "Quechua speakers had privileged status."), fact: "Speakers of Quechua were given privileged status.", words: [["privileged", "having special rights"]] },
      { say: "How did they control so many people? With garrisons and new administrative centres built across the empire. And with a nationwide system of tax.", svg: tpChain(["Garrisons of soldiers", "New administrative centres", "A nationwide tax system", "Cusco keeps control"]), fact: "Garrisons and new administrative centres helped the Incas control their subjects.", words: [["garrison", "soldiers stationed in a place"], ["tax", "goods or work paid to a ruler"]] },
      { say: "Was everyone happy? No. The empire was founded and kept by force. The rulers were often unpopular, and rebellions were common.", svg: tpCards("Not everyone agreed", [["Rulers", "Wanted control"], ["Subjects", "Often unhappy|Rebellions"]]), predict: P("Were the Inca rulers always popular?", ["No, often unpopular", "Yes, always loved", "Nobody noticed"], 0, "The ruling Incas were often unpopular with their subjects."), fact: "The Inca empire was founded and kept by force, and rebellions were common.", words: [["rebellion", "a fight against a ruler"]] },
      { say: "So a careful historian pictures two sides. A well-organised empire with roads and storehouses, and also an empire held together by force. Both are true.", svg: tpChain(["Roads and storehouses", "Garrisons and force", "Both are part of the story"]), fact: "The empire was well organised and also held by force.", words: [["balanced", "showing more than one side"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claims about Inca rule", questions: [
      CL("Alex says: Everyone in the empire loved the Inca rulers.", "Is Alex right?", "No. The rulers were often unpopular", [["Yes. There were never any rebellions", "false-certainty"], ["Yes. All wanted to be ruled", "false-certainty"]], "Rebellions were common.", "WHE-IGOV"),
      CL("Bea says: The Inca held their empire together with roads and force.", "Is Bea right?", "Yes. Both played a part", [["No. They used only gifts", "false-certainty"], ["No. They used only magic", "false-certainty"]], "Roads, storehouses, garrisons and force were all used.", "WHE-IGOV"),
      CL("Cal says: Only Quechua was spoken in the empire.", "Is Cal right?", "No. Over 30 languages were spoken", [["Yes. Only one language", "false-certainty"], ["Yes. Only Latin", "false-certainty"]], "The empire had over 30 languages.", "WHE-IGOV")
    ] } },
    quiz: [
      Q("What is a Sapa Inca?", "The king of the Inca", [["A kind of road", "word-guess"], ["A crop", "word-guess"]], "The Sapa Inca was the king.", "WHE-IGOV"),
      Q("Which language gave status in the empire?", "Quechua", [["Latin", "language-swap"], ["Greek", "language-swap"]], "Quechua speakers were privileged.", "WHE-IGOV"),
      Q("What did the Inca build to help control subjects?", "Garrisons and administrative centres", [["Ski resorts", "modern-guess"], ["Airports", "modern-guess"]], "They built garrisons and new centres.", "WHE-IGOV"),
      Q("How was the empire built and kept?", "By force", [["By accident", "false-certainty"], ["By a vote", "false-certainty"]], "It was founded and maintained by force.", "WHE-IGOV"),
      Q("Were the Inca rulers always popular?", "No, often unpopular", [["Yes, always", "false-certainty"], ["Nobody knows what a ruler is", "false-certainty"]], "Rebellions were rife.", "WHE-IGOV"),
      Q("What was the Inca capital?", "Cusco", [["Quito", "place-swap"], ["Lima", "place-swap"]], "The capital was Cusco.", "WHE-IGOV", true)
    ] });

  IC.levels.push({
    n: 10, think: "sequence", skill: "rise-of-empire",
    lesson: [
      { say: "The Inca began small. Their civilisation rose in the Peruvian highlands in the early 13th century. At first they were one people among many.", svg: tpStrip("The Inca story (AD)", 1200, 1600, [["Small kingdom", 1200, 1438, "#8a8f98"], ["Empire", 1438, 1533, "#c8761f"]], [["1200", 1200], ["1438", 1438], ["1533", 1533]]), fact: "The Inca civilisation rose in the Peruvian highlands in the early 13th century.", words: [["highlands", "mountainous land high above the sea"]] },
      { say: "The empire grew fast. In 1438 Pachacuti created Tawantinsuyu. Over the next century it spread across the Andes. Its rise was spectacularly quick.", svg: tpStrip("Rapid growth (AD)", 1400, 1540, [["Pachacuti", 1438, 1463, "#c8432f"], ["Expansion", 1438, 1533, "#c8761f"]], [["1438", 1438], ["1533", 1533]]), predict: P("Who created Tawantinsuyu in 1438?", ["Pachacuti", "Atahualpa", "Pizarro"], 0, "Pachacuti created Tawantinsuyu in 1438."), fact: "Pachacuti created Tawantinsuyu in 1438.", words: [["expand", "to grow bigger"]] },
      { say: "His successor Thupa Inca Yupanqui is credited with expanding the empire by a huge distance. About four thousand kilometres.", svg: tpBars("Expansion (km)", [["Added by Thupa Inca", 4000, "#17856b"]], 4500), fact: "Thupa Inca Yupanqui is credited with expanding the empire by about 4,000 km.", words: [["successor", "the person who comes next"]] },
      { say: "Then the Spanish came. In 1532 they began the conquest. By 1572 the last Inca state was conquered.", svg: tpStrip("The conquest (AD)", 1500, 1580, [["Conquest begins", 1532, 1535, "#c8432f"], ["Last Inca state falls", 1572, 1575, "#8a4a9e"]], [["1532", 1532], ["1572", 1572]]), predict: P("About how many years from 1532 to 1572?", ["40", "4", "400"], 0, "1572 minus 1532 is 40."), fact: "The Spanish began the conquest in 1532 and by 1572 the last Inca state was conquered.", words: [["conquest", "taking a land by force"]] },
      { say: "Put it in order. A small highland kingdom. Pachacuti creates the empire in 1438. It spreads fast. The Spanish arrive in 1532. The last Inca state falls by 1572.", svg: tpChain(["Early 1200s: highland kingdom", "1438: Tawantinsuyu created", "1532: Spanish conquest begins", "1572: last Inca state falls"]), fact: "The empire lasted roughly a century between Pachacuti and the Spanish conquest.", words: [["century", "one hundred years"]] }
    ],
    do: { engine: "sort", cfg: { title: "Before or after 1438?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "1438 is when Pachacuti created the empire.",
      bins: [{ id: "before", label: "Before 1438" }, { id: "after", label: "After 1438" }],
      items: [{ id: "small", label: "A small highland kingdom", icon: "home", bin: "before" }, { id: "early", label: "The Inca rise in the 1200s", icon: "home", bin: "before" }, { id: "empire", label: "Tawantinsuyu is created", icon: "block", bin: "after" }, { id: "spanish", label: "The Spanish conquest begins", icon: "block", bin: "after" }, { id: "last", label: "The last Inca state falls", icon: "block", bin: "after" }] } },
    quiz: [
      Q("Where did Inca civilisation rise?", "In the Peruvian highlands", [["In the Egyptian desert", "place-swap"], ["In the Nile delta", "place-swap"]], "It rose in the Peruvian highlands.", "WIKI-INCA2"),
      Q("When did Pachacuti create Tawantinsuyu?", "In 1438", [["In 1138", "number-swap"], ["In 1838", "number-swap"]], "Pachacuti created Tawantinsuyu in 1438.", "WIKI-INCA2"),
      Q("When did the Spanish begin the conquest?", "In 1532", [["In 1132", "number-swap"], ["In 1832", "number-swap"]], "The conquest began in 1532.", "WIKI-INCA2"),
      Q("When did the last Inca state fall?", "By 1572", [["By 1272", "number-swap"], ["By 1972", "number-swap"]], "By 1572 the last Inca state was conquered.", "WIKI-INCA2"),
      Q("About how far did Thupa Inca Yupanqui expand the empire?", "About 4,000 km", [["About 40 km", "number-swap"], ["About 400,000 km", "number-swap"]], "He is credited with 4,000 km.", "WHE-IGOV"),
      Q("What are the Inca roads called in Quechua?", "Qhapaq Ñan", [["Tawantinsuyu", "word-guess"], ["Quipu", "word-guess"]], "Qhapaq Ñan means royal road.", "WHE-IROAD", true)
    ] });

  IC.levels.push({
    n: 11, think: "imagine", skill: "messenger-day",
    lesson: [
      { say: "Imagine you are a messenger on the Inca road. You carry a message in knotted strings. Where does your day begin?", svg: icRunnerSVG("A messenger's day"), fact: "Inca roads carried information, goods, soldiers and people.", words: [["messenger", "a person who carries a message"]] },
      { say: "You run to the next station. You hand the message on. The next runner takes it. And so a message crosses the empire without any one person running the whole way.", svg: tpChain(["Run to the next station", "Hand the message on", "A fresh runner takes it", "The message keeps going"]), predict: P("Why was it a good system to hand on messages?", ["Fresh runners kept it fast", "Runners got lost", "It was slower"], 0, "Messages could travel up to 240 km a day."), fact: "Information could travel up to 240 km in one day.", words: [["relay", "passing something from one person to the next"]] },
      { say: "Along the road you might cross a grass rope bridge. You might climb stone steps cut into a hillside. The roads went wherever people needed to go.", svg: icBridgeSVG("On the road", 3), fact: "The roads crossed grasslands, rainforest, desert, valleys and mountains.", words: [["valley", "low land between hills"]] },
      { say: "At each station you might find food and a place to rest. Storehouses held goods for travellers and for the state.", svg: tpCards("At a station", [["Rest", "A place to sleep"], ["Food", "Storehouse goods"]]), fact: "Stations and tambos let travellers rest and refresh.", words: [["refresh", "to rest and get food and drink"]] },
      { say: "No wheels, no horses, no iron roads. Only feet, rope and planning. Some people still walk parts of these roads today.", svg: tpChain(["People carried the goods", "Planning joined the regions", "The road lasts today"]), fact: "UNESCO lists the Andean road system as a World Heritage Site.", words: [["heritage", "something valuable handed down from the past"]] }
    ],
    do: { engine: "explain", cfg: { title: "A messenger's day", hint: "Think about stations and relays.", cases: [
      { story: "Check how messages travelled.", slots: [
        SL("A message was passed on in a...", "relay", [["race with no end", "false-certainty"], ["lottery", "false-certainty"]], "From runner to runner."),
        SL("Runners rested at...", "stations", [["airports", "modern-guess"], ["harbours", "place-swap"]], "Every 20 km or so."),
        SL("Information could travel up to...", "240 km a day", [["24 km a day", "number-swap"], ["2,400 km a day", "number-swap"]], "A long way."),
        SL("A river gorge could be crossed on a...", "rope bridge", [["steel bridge", "material-guess"], ["motorway", "modern-guess"]], "Made of grass.")] },
      { story: "Check what the roads were like.", slots: [
        SL("Roads crossed mountains, desert and...", "rainforest", [["only flat fields", "false-certainty"], ["only the sea", "false-certainty"]], "Many kinds of land."),
        SL("The road network was over...", "40,000 km", [["40 km", "number-swap"], ["400 km", "number-swap"]], "Very long."),
        SL("The roads were made for...", "feet and animals, not wheels", [["cars", "modern-guess"], ["trains", "modern-guess"]], "No wheeled carts on them."),
        SL("UNESCO lists the road system as a...", "World Heritage Site", [["school", "word-guess"], ["castle", "word-guess"]], "Protected today.")] }
    ] } },
    quiz: [
      Q("How was a message sent along the Inca road?", "Runners passed it on from station to station", [["By telephone", "modern-guess"], ["By carrier pigeon only", "false-certainty"]], "A relay of runners carried messages.", "WHE-IROAD"),
      Q("What stood about every 20 km?", "Stations", [["Cities", "scale-swap"], ["Mountains", "false-certainty"]], "Stations and tambos stood about every 20 km.", "WHE-IROAD"),
      Q("What did Inca roads cross?", "Mountains, deserts and rainforest", [["Only plains", "false-certainty"], ["Only the sea", "false-certainty"]], "They crossed many landscapes.", "SI-GUAMAN"),
      Q("Which international body lists the road as a World Heritage Site?", "UNESCO", [["The BBC", "word-guess"], ["The Royal Mint", "word-guess"]], "UNESCO lists the Andean road system.", "WHE-IROAD"),
      Q("When did UNESCO inscribe the Qhapaq Ñan?", "In 2014", [["In 1014", "number-swap"], ["In 1914", "number-swap"]], "It was declared a World Heritage Site in 2014.", "COLLECTOR-ROADS"),
      Q("Which materials did Inca weavers use for cloth?", "Wool and cotton", [["Plastic", "material-guess"], ["Paper", "material-guess"]], "Inca cloth was woven from wool and cotton.", "LUMEN-INCA", true)
    ] });

  IC.levels.push({
    n: 12, think: "forecast", skill: "road-legacy",
    lesson: [
      { say: "Roads can help and harm. The roads that held the empire together also helped the Spanish move through it quickly.", svg: tpChain(["Roads join the empire", "Armies and goods travel fast", "The Spanish use them too"]), predict: P("What did the roads help the Spanish do?", ["Move through the empire", "Fly to Peru", "Plant trees"], 0, "The roads that tied the empire together also helped the Spanish."), fact: "The roads that united the empire also helped the Spanish to move through it.", words: [["facilitate", "to make easier"]] },
      { say: "Some rope bridges were strong enough for the Spanish to cross on horseback. A tool built for one purpose can serve another.", svg: icBridgeSVG("Strong enough for horses", 3), fact: "Some Inca rope bridges were strong enough for Spaniards to cross on horseback.", words: [["purpose", "the reason something is made"]] },
      { say: "The road lasted. The Pan-American Highway and other modern roads rest on the original Inka road in places.", svg: tpChain(["Inca road", "Later paths follow it", "Modern highways in places"]), predict: P("What do some modern highways follow?", ["The old Inca road", "A Roman road", "A Maya sacbe"], 0, "Modern highways rest on the original Inka road."), fact: "The Pan-American Highway and other modern roads rest on the original Inka road.", words: [["original", "the first one"]] },
      { say: "Some things last longer than a state. Every year communities rebuild the Q'eswachaka rope bridge. People still use the skills of their ancestors.", svg: icBridgeSVG("Rebuilt every year", 3), fact: "Local communities rebuild the Q'eswachaka bridge every year.", words: [["ancestor", "a family member from long ago"]] },
      { say: "So the Inca story joins up. Four regions, roads, runners, bridges, ranks of rule and force. Strong organisation helped the empire grow, and a fast conquest could also move along the same roads.", svg: tpChain(["Roads and storehouses", "Rulers and force", "Rapid growth", "Rapid conquest", "A road that lasts"]), fact: "UNESCO declared the Qhapaq Ñan a World Heritage Site in 2014.", words: [["legacy", "something left behind for later people"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claims about the roads", questions: [
      CL("Dee says: The Inca roads had no effect on the Spanish conquest.", "Is Dee right?", "No. The roads helped the Spanish move", [["Yes. The Spanish never used them", "false-certainty"], ["Yes. The roads were hidden", "false-certainty"]], "Roads that tied the empire together also helped the Spanish.", "DISCOVER-ROAD"),
      CL("Eve says: Inca roads were built with modern surveying instruments.", "Is Eve right?", "No. They were built without such instruments", [["Yes. With lasers", "modern-guess"], ["Yes. With satellites", "modern-guess"]], "The Inka road was built without engineering instruments.", "SI-ROAD5"),
      CL("Finn says: The Q'eswachaka bridge is made new every year.", "Is Finn right?", "Yes. Local communities rebuild it", [["No. It is plastic", "material-guess"], ["No. It never changes", "false-certainty"]], "Communities rebuild it each year.", "COLLECTOR-ROADS")
    ] } },
    quiz: [
      Q("Who else used the Inca roads?", "The Spanish", [["The Vikings", "ruler-mix"], ["The Romans", "ruler-mix"]], "The roads helped the Spanish move.", "DISCOVER-ROAD"),
      Q("What were some rope bridges strong enough for?", "Spaniards on horseback", [["Trains", "modern-guess"], ["Cars", "modern-guess"]], "Some bridges carried horses.", "DISCOVER-ROAD"),
      Q("Which modern road rests on the original Inka road?", "The Pan-American Highway", [["Route 66", "place-swap"], ["The M1", "place-swap"]], "The Pan-American Highway rests on it.", "SI-ROAD5"),
      Q("What were Inca roads built without?", "Modern engineering instruments", [["Any people", "false-certainty"], ["Any stone", "false-certainty"]], "They were built without modern instruments.", "SI-ROAD5"),
      Q("How many main highways ran north to south?", "Two", [["Ten", "number-swap"], ["One hundred", "number-swap"]], "Two main highways ran north to south.", "WHE-IROAD"),
      Q("What did the empire call itself?", "Tawantinsuyu", [["Cusco", "name-swap"], ["Quipu", "name-swap"]], "The empire was Tawantinsuyu.", "SI-SUYUS", true)
    ] });

  IC.status = "complete";
})();
