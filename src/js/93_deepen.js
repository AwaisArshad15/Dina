// Deepening overlay: key facts, key words, look-closer pins and extra worked beats.
// Pins use picture coordinates (viewBox 0 0 400 210). Every fact uses wording from the topic's own sources.

function deepen(topicId, n, o) {
  const t = TOPICS.filter(function (x) { return x.id === topicId; })[0];
  if (!t) return;
  const lv = t.levels[n - 1];
  Object.keys(o.fact || {}).forEach(function (k) { lv.lesson[k].fact = o.fact[k]; });
  Object.keys(o.words || {}).forEach(function (k) { lv.lesson[k].words = o.words[k]; });
  Object.keys(o.spots || {}).forEach(function (k) { lv.lesson[k].spots = o.spots[k]; });
  (o.add || []).slice().sort(function (a, b) { return b.at - a.at; }).forEach(function (a) { lv.lesson.splice(a.at + 1, 0, a.beat); });
}

function SP(x, y, label, text) { return { x: x, y: y, label: label, text: text }; }

// ---- Early humans ----
deepen("his-early", 1, {
  fact: { 0: "Lascaux is a cave in the Dordogne, France, with close to 600 paintings.", 1: "Our species is called Homo sapiens. The oldest known fossils are about 300,000 years old.", 3: "Non-bird dinosaurs died out about 66 million years ago, many millions of years before the first humans." },
  words: { 0: [["Palaeolithic", "the early part of the Stone Age"], ["fossil", "the preserved remains of a living thing from long ago"]], 3: [["extinct", "no longer alive anywhere on Earth"]] },
  spots: { 1: [SP(70, 86, "Homo sapiens", "The oldest known fossils are about 300,000 years old."), SP(200, 86, "Lascaux", "The cave was painted about 17,000 years ago."), SP(330, 86, "Today", "Dina lives here, in 2026.")] },
  add: [{ at: 2, beat: { say: "Worked example. How much older is Lascaux than Giza? Take the older date and subtract the newer date.", svg: chainSVG(["Lascaux: about 17,000 years ago", "Giza: about 4,500 years ago", "17,000 minus 4,500 is 12,500", "Lascaux is about 12,500 years older"]),
    predict: P("Lascaux is 17,000 years back and Giza is 4,500 years back. How many years older is Lascaux?", ["About 12,500 years", "About 21,500 years", "About 4,500 years"], 0, "17,000 minus 4,500 is 12,500.") } }]
});
deepen("his-early", 2, {
  fact: { 0: "Hunter-gatherers moved from place to place, in small groups.", 1: "Most Stone Age people would not have lived in caves.", 2: "Many Palaeolithic humans used stone tools, often made of flint." },
  words: { 0: [["hunter-gatherer", "a person who hunts wild animals and gathers wild food"], ["wild", "not farmed or grown by people"]], 2: [["flint", "a hard stone that can be chipped into a sharp edge"], ["archaeologist", "someone who studies the past from objects left behind"]] },
  spots: {
    0: [SP(75, 150, "Hunters", "Hunter-gatherers hunted wild animals."), SP(235, 125, "Wild animal", "Wild animals were part of what hunter-gatherers ate."), SP(310, 150, "Berries and nuts", "Gatherers collected wild berries and nuts.")],
    1: [SP(62, 100, "A cave", "Some early people used caves some of the time. They cooked in them and painted on the walls."), SP(310, 140, "Elsewhere", "Others sheltered elsewhere, for example in forests."), SP(98, 160, "Fire", "People cooked in caves.")],
    2: [SP(195, 108, "Hand axe", "Archaeologists think hand axes were probably used to skin animals for clothing."), SP(280, 85, "Flint tool", "Many tools were made of flint."), SP(46, 190, "A tool maker", "People made their tools by hand from stone.")]
  }
});
deepen("his-early", 3, {
  fact: { 0: "Horses are the most numerous animals painted at Lascaux.", 1: "The paints came from readily available minerals in red, yellow, black, brown and violet.", 2: "No one knows what the paintings mean." },
  words: { 1: [["pigment", "a coloured powder used to make paint"], ["mineral", "a natural solid found in rocks and earth"]] },
  spots: {
    0: [SP(148, 100, "A horse", "Horses are the most numerous animals in the cave."), SP(346, 92, "Another animal", "Most of the close to 600 paintings show animals.")],
    1: [SP(61, 170, "Red", "Red came from a mineral."), SP(148, 170, "Yellow", "Yellow came from a mineral."), SP(234, 170, "Black", "Black came from a mineral."), SP(325, 170, "Brown", "Brown came from a mineral.")]
  }
});
deepen("his-early", 4, {
  fact: { 0: "Some early people used caves some of the time. Most Stone Age people would not have lived in caves.", 1: "The gap between non-bird dinosaurs and humans is more than 65 million years.", 2: "A good historian says what the evidence shows and what it does not." },
  words: { 2: [["evidence", "facts and objects that help show what was true"], ["claim", "something a person says is true"]] }
});
deepen("his-early", 5, {
  fact: { 0: "Food moves, so hunter-gatherers moved too.", 2: "At Lascaux mineral paints cover the walls with animals." },
  words: { 0: [["system", "parts that work together"]] }
});

// Pins placed by fraction of the picture (fx, fy from 0 to 1).
function SF(fx, fy, label, text) { return { fx: fx, fy: fy, label: label, text: text }; }

// ---- Ancient Egypt ----
deepen("his-egypt", 1, {
  fact: { 0: "The Nile flows about 6,650 km north to the Mediterranean Sea, an unusual direction for a river.", 2: "Every summer the Nile flooded and carried rich silt onto the fields. The flood also washed salts out of the soil.", 4: "Most cemeteries were in the desert, where the flood would not disturb graves." },
  words: { 0: [["Nile", "the long river that runs through Egypt"]], 2: [["flood", "when a river rises and spills over its banks"], ["silt", "fine, rich mud left on the land by the flood"]], 4: [["Kemet", "the Black Land, the fertile Nile Valley"], ["Deshret", "the Red Land, the hot dry desert"]] },
  spots: {
    0: [SF(0.54, 0.66, "The Nile", "The river flows about 6,650 km north to the Mediterranean Sea."), SF(0.22, 0.6, "Desert", "Egypt is mostly desert. The Nile makes a fertile green valley across it."), SF(0.5, 0.43, "Giza", "The pyramids at Giza were built some 4,500 years ago."), SF(0.7, 0.1, "Mediterranean Sea", "The Nile flows north to the sea.")],
    4: [SF(0.48, 0.7, "Kemet", "Kemet means the black land, the fertile Nile Valley."), SF(0.15, 0.42, "Deshret", "Deshret means the red land, the hot dry desert."), SF(0.84, 0.5, "Tombs", "Most cemeteries were in the desert, where the flood would not disturb graves.")]
  }
});
deepen("his-egypt", 2, {
  fact: { 0: "The seasons were based on the Nile: Akhet, Peret and Shemu.", 4: "By about 2450 BC the Egyptians had a civil calendar of twelve months of thirty days, with five extra days at the end." },
  words: { 0: [["Akhet", "the season of the flood, also called Inundation"], ["Peret", "the season of growth, also called Emergence"], ["Shemu", "the season of harvest"]] },
  spots: { 0: [SF(0.17, 0.45, "Akhet", "Akhet was Inundation, the time of the flood."), SF(0.5, 0.45, "Peret", "Peret was Emergence, the growing season."), SF(0.83, 0.45, "Shemu", "Shemu was Harvest.")] },
  add: [{ at: 4, beat: { say: "Worked example. How many days were in an Egyptian year? Count the months first, then add the extra days.", svg: chainSVG(["12 months of 30 days is 360 days", "Add the 5 extra days", "360 plus 5 is 365", "A year had 365 days"]),
    predict: P("A year had 12 months of 30 days, plus 5 extra days. How many days is that?", ["365 days", "360 days", "300 days"], 0, "12 times 30 is 360, and 5 more makes 365.") } }]
});
deepen("his-egypt", 3, {
  fact: { 0: "An inadequate flood often caused famine.", 2: "A flood that was too high swept away houses and ruined crops.", 3: "The nilometer level was used to predict the harvest and taxes." },
  words: { 3: [["nilometer", "a device that measured the height of the Nile"], ["famine", "when there is not enough food for many people"]] },
  spots: { 3: [SF(0.66, 0.45, "A good flood", "The yellow line shows the height of a good flood."), SF(0.5, 0.65, "Water now", "A nilometer calculated the flood level.")] }
});
deepen("his-egypt", 4, {
  fact: { 1: "Workers' tombs near Giza held jars for beer and bread and no gold.", 2: "About 10,000 labourers were supplied with meat from farms.", 3: "Their skeletons show arthritis, so the work was hard but they were not slaves.", 4: "Herodotus wrote that slaves built the pyramids. Egyptologists say films helped spread the myth." },
  words: { 0: [["evidence", "facts and objects that show what was true"]], 4: [["myth", "a story many people believe that is not true"], ["Egyptologist", "a historian who studies ancient Egypt"]] },
  spots: { 1: [SF(0.17, 0.35, "Tombs", "Tombs near Giza belonged to workers who were paid labourers."), SF(0.5, 0.35, "Jars", "Workers' tombs held jars for beer and bread."), SF(0.83, 0.35, "Meat", "About 10,000 labourers were supplied with meat from farms.")] }
});
deepen("his-egypt", 5, {
  fact: { 2: "Taxes were collected through the vizier's office. Egypt had no coins until the Persians in 525 BCE.", 3: "Scribes kept government records. They had the rare skill of reading and writing. Farmers paid taxes in grain." },
  words: { 0: [["pharaoh", "the king of Egypt"]], 2: [["vizier", "the king's chief helper"], ["tax", "a share of grain or goods paid to the government"]], 3: [["scribe", "a person who wrote the records"]] },
  spots: { 0: [SF(0.31, 0.14, "King", "The king is at the top."), SF(0.36, 0.3, "Vizier and governors", "Below the king came the vizier, court, regional governors."), SF(0.41, 0.46, "Priests and scribes", "Priests looked after temples. Scribes kept records."), SF(0.46, 0.62, "Craftspeople", "Craftspeople made goods."), SF(0.52, 0.78, "Farmers", "Farmers and the vast mass of peasants are at the bottom.")] }
});

// ---- The Maya ----
deepen("his-maya", 1, {
  fact: { 0: "Chichén Itzá was one of the greatest Maya centres of the Yucatán peninsula. Its name means at the mouth of the well.", 3: "Rain is absorbed into the permeable limestone rock of the Maya forest.", 5: "Maize was the Maya staple crop. They also grew beans and squash." },
  words: { 0: [["Yucatán", "the peninsula in Mexico where Chichén Itzá stands"]], 4: [["cenote", "a deep natural hole where the rock roof has fallen in"], ["sacred", "very special and holy"]], 5: [["staple crop", "the main food a people grow"]] }
});
deepen("his-maya", 2, {
  fact: { 0: "The Maya used a base 20 number system with three symbols: a shell for zero, a dot for one and a bar for five.", 4: "The Maya had a 260-day sacred year and a 365-day year of eighteen months of 20 days plus a 5-day month." },
  words: { 0: [["base 20", "counting in twenties instead of tens"]], 4: [["sacred year", "the 260-day count of days used by the Maya"]] },
  add: [{ at: 4, beat: { say: "Worked example. How many days were in the Maya year of eighteen months? Multiply, then add the short month.", svg: chainSVG(["18 months of 20 days is 360 days", "Add the short month of 5 days", "360 plus 5 is 365", "The Maya year had 365 days"]),
    predict: P("Eighteen months of 20 days, plus a short month of 5 days. How many days is that?", ["365 days", "260 days", "380 days"], 0, "18 times 20 is 360, and 5 more makes 365.") } }]
});
deepen("his-maya", 3, {
  fact: { 0: "El Castillo is a step pyramid built between the 8th and 12th centuries AD as a temple to the feathered serpent god Kukulkán.", 1: "El Castillo has 365 steps, one for each day of the year.", 2: "On the spring and autumn equinoxes the setting Sun casts triangular shadows that slither down the pyramid. The effect can be seen for a week before and after.", 4: "Nobody can read the minds of the Maya, so it is uncertain whether the effect was planned." },
  words: { 0: [["Kukulkán", "the Maya feathered serpent god"]], 2: [["equinox", "a day in spring and autumn when day and night are almost equal"]] }
});
deepen("his-maya", 4, {
  fact: { 1: "By about AD 900 almost all major southern lowland cities had been abandoned.", 2: "Stalagmites in Belize show repeated, at times extreme, drought from about 660 to 1000.", 3: "Over 7 million Maya live today. The political system collapsed, not the society." },
  words: { 2: [["drought", "a long time with very little rain"], ["stalagmite", "a rock spike that grows up from a cave floor and records past rainfall"]], 4: [["cause", "something that makes another thing happen"]] }
});
deepen("his-maya", 5, {
  fact: { 1: "Reservoirs, canals and terraces managed water.", 2: "The milpa cycle is the traditional maize-field farming system." },
  words: { 1: [["reservoir", "a place built to store water"], ["terrace", "a flat step cut into a hillside for growing crops"]], 2: [["milpa", "the Maya maize fields and the farming cycle around them"]] }
});

// ---- Ancient Sumer ----
deepen("his-sumer", 1, {
  fact: { 0: "Mesopotamia is a Greek word meaning between two rivers. Sumer lay between the Tigris and Euphrates, in what is now Iraq.", 2: "Priest-kings organised farmers to build irrigation canals and dams, giving a surplus of barley and dates." },
  words: { 0: [["Mesopotamia", "the land between two rivers"]], 2: [["irrigation", "bringing water to fields along channels"], ["surplus", "more than people need, kept for later"]] },
  add: [{ at: 2, beat: { say: "Worked example. Ur was built about 2100 BC. How many years ago is that? Add the BC date to the year now.", svg: chainSVG(["2100 BC means 2100 years before year 1", "Add the years from year 1 to 2026", "2100 plus 2026 is about 4,100", "About 4,100 years ago"]),
    predict: P("Ur's ziggurat was built around 2100 BC. About how many years ago is that?", ["About 4,100 years ago", "About 2,100 years ago", "About 74 years ago"], 0, "2100 plus 2026 is about 4,100.") } }]
});
deepen("his-sumer", 2, {
  fact: { 0: "Officials and merchants needed records of what was bought and sold, so the Sumerians developed writing.", 1: "They pressed a reed pen called a stylus into soft clay. This writing is called cuneiform.", 2: "Clay dries hard, so the writing could last." },
  words: { 1: [["cuneiform", "writing made of wedge-shaped marks"], ["stylus", "a reed pen used to press marks into clay"]], 3: [["tablet", "a flat piece of clay used for writing"]] }
});
deepen("his-sumer", 3, {
  fact: { 0: "Each Sumerian city was surrounded by a wall.", 1: "The Ur ziggurat was built around 2100 BC by King Ur-Nammu for the moon goddess Nanna.", 2: "Its core is mud brick covered with baked bricks laid with bitumen.", 3: "A ziggurat is a stepped structure with a flat platform on top for a temple, the home of the city's god." },
  words: { 0: [["ziggurat", "a tall stepped tower with a temple on top"]], 2: [["bitumen", "a natural tar used to join bricks"]] }
});
deepen("his-sumer", 4, {
  fact: { 1: "The upper stages had not survived, so Leonard Woolley reconstructed the building using ancient descriptions and representations." },
  words: { 1: [["reconstruct", "to work out and rebuild how something looked"]], 0: [["archaeologist", "someone who studies the past from what is dug up"]] }
});
deepen("his-sumer", 5, {
  fact: { 0: "Sumer had city-states such as Eridu, Nippur, Lagash, Kish, Ur and Uruk, each surrounded by a wall.", 1: "Priest-kings organised farmers to build canals and dams." },
  words: { 0: [["city-state", "a city that rules itself and the land around it"], ["priest-king", "a ruler who was also a priest"]] }
});

// ---- The Indus Valley ----
deepen("his-indus", 1, {
  fact: { 0: "The Indus civilisation lay in what is now Pakistan and northwest India, along the flood plain of the Indus River.", 1: "Harappa and Mohenjo-daro each held about 40,000 people.", 3: "The Indus civilisation flourished between 2,500 and 1,500 BC." },
  words: { 0: [["civilisation", "a large society with cities, writing and organised rule"]], 2: [["flood plain", "flat land beside a river that floods"]] },
  add: [{ at: 1, beat: { say: "Worked example. Two big cities each held about 40,000 people. How many people is that in both together?", svg: chainSVG(["Harappa: about 40,000 people", "Mohenjo-daro: about 40,000 people", "40,000 plus 40,000", "About 80,000 people in the two cities"]),
    predict: P("Each of the two cities held about 40,000 people. How many is that together?", ["About 80,000", "About 40,000", "About 160,000"], 0, "40,000 plus 40,000 is 80,000.") } }]
});
deepen("his-indus", 2, {
  fact: { 1: "Cities were laid out on grids, with uniform bricks.", 2: "The cities had drainage systems.", 3: "Pottery, seals, weights and bricks of the Indus cities were extraordinarily uniform." },
  words: { 1: [["grid", "straight streets crossing at right angles"]], 2: [["drainage", "channels that carry waste water away"]] }
});
deepen("his-indus", 3, {
  fact: { 0: "Each city had a citadel on a mound and a lower town.", 1: "The Great Bath and a granary stood on the citadel." },
  words: { 0: [["citadel", "a strong place on high ground"]], 1: [["granary", "a building for storing grain"]] }
});
deepen("his-indus", 4, {
  fact: { 1: "The Indus script is undeciphered.", 2: "We know about bricks, drains and weights because archaeologists can dig them up." },
  words: { 1: [["decipher", "to work out the meaning of writing"], ["seal", "a small carved stone used to stamp a mark"]] }
});
deepen("his-indus", 5, {
  fact: { 0: "Mohenjo-daro and Harappa were trade hubs." },
  words: { 0: [["trade", "buying, selling and swapping goods"]] }
});

// ---- Shang China ----
deepen("his-shang", 1, {
  fact: { 1: "The Shang core lay in northern Henan. The Yellow River valley was the birthplace of Chinese civilisation.", 2: "The dynasty was established around 1600 BC.", 3: "The Shang is the earliest Chinese dynasty with solid archaeological evidence." },
  words: { 1: [["dynasty", "a line of rulers from one family"]] },
  add: [{ at: 2, beat: { say: "Worked example. The Shang began around 1600 BC. How many years ago is that? Add the BC date to the year now.", svg: chainSVG(["1600 BC means 1600 years before year 1", "Add the years from year 1 to 2026", "1600 plus 2026 is about 3,600", "The dynasty began about 3,600 years ago"]),
    predict: P("The Shang dynasty began around 1600 BC. About how many years ago is that?", ["About 3,600 years ago", "About 1,600 years ago", "About 426 years ago"], 0, "1600 plus 2026 is about 3,600.") } }]
});
deepen("his-shang", 2, {
  fact: { 0: "Kings asked ancestors questions using animal bones and turtle shells.", 1: "A hot poker made the bone crack. A specialist, usually a king or a member of the ruling family, read the cracks.", 2: "These carved marks are the oldest known Chinese writing." },
  words: { 0: [["divination", "asking the spirits or ancestors about the future"], ["ancestor", "a family member from long ago"]] }
});
deepen("his-shang", 3, {
  fact: { 0: "The Shang cast bronze, a mix of copper and tin.", 1: "The Shang had chariots with bronze weapons.", 3: "The Shang had a stratified government, with a king at the top." },
  words: { 0: [["bronze", "a metal made by mixing copper with tin"]], 3: [["stratified", "arranged in layers, with some people above others"]] }
});
deepen("his-shang", 4, {
  fact: { 1: "Farmers dug up bone fragments and sold them to apothecaries as medicine.", 2: "Once scholars read the writing, it showed the Shang were real." },
  words: { 1: [["apothecary", "an old word for a medicine seller"]] }
});
deepen("his-shang", 5, { fact: { 1: "Oracle bone inscriptions are the oldest known Chinese writing." } });

// ---- Ancient Rome ----
deepen("his-rome", 1, {
  fact: { 1: "The Romans believed Rome was founded on 21 April 753 BC by the brothers Romulus and Remus. Exactly when the city was founded is a mystery.", 2: "In 509 BC Rome became a republic ruled by the Senate and the Roman people." },
  words: { 1: [["legend", "a story from the past that may not be true"]], 2: [["republic", "a country ruled by elected leaders, not a king"], ["empire", "many lands ruled by one government"]] },
  add: [{ at: 2, beat: { say: "Worked example. How long did the republic last before the first emperor? Count the years between 509 BC and 27 BC.", svg: chainSVG(["The republic began in 509 BC", "Rome stopped being a republic in 27 BC", "BC years count down, so subtract", "509 minus 27 is 482 years"]),
    predict: P("Rome was a republic from 509 BC until 27 BC. About how many years is that?", ["About 482 years", "About 536 years", "About 27 years"], 0, "509 minus 27 is 482.") } }]
});
deepen("his-rome", 2, {
  fact: { 0: "In 509 BC Rome became a republic. By about AD 200 the empire stretched from Syria to Spain and from Britain to Egypt.", 1: "In 27 BC Octavian was given the title Augustus, and Rome ceased to be a republic.", 2: "The Colosseum was officially opened by Titus in AD 80 with a 100 day gladiator spectacular." },
  words: { 0: [["Senate", "the group of leaders who helped rule Rome"]], 1: [["emperor", "the ruler of an empire"]], 2: [["gladiator", "a fighter who performed in front of crowds"]] }
});
deepen("his-rome", 3, {
  fact: { 0: "The Romans are known for roads, bridges, tunnels and aqueducts.", 1: "Roman concrete was a mix of sand, lime and volcanic ash that has lasted 2,000 years.", 2: "Roman roads were built in layers, called strata. This gave rise to the words strada and street." },
  words: { 1: [["aqueduct", "a bridge or channel that carries water"], ["concrete", "a hard building material made from sand, lime and ash"]], 2: [["strata", "layers"]] }
});
deepen("his-rome", 4, {
  fact: { 0: "Exactly when Rome was founded is a mystery.", 2: "Claudius invaded Britain in AD 43. In AD 122 Emperor Hadrian ordered a wall to be built." },
  words: { 0: [["evidence", "facts and objects that show what was true"]] },
  add: [{ at: 2, beat: { say: "Worked example. How many years passed between the invasion and the wall? Subtract the earlier date from the later date.", svg: chainSVG(["Claudius invaded in AD 43", "Hadrian ordered the wall in AD 122", "AD years count up, so subtract", "122 minus 43 is 79 years"]),
    predict: P("Claudius invaded in AD 43. Hadrian ordered his wall in AD 122. How many years later is that?", ["79 years", "165 years", "43 years"], 0, "122 minus 43 is 79.") } }]
});
deepen("his-rome", 5, {
  fact: { 0: "By about AD 200 the empire stretched from Britain to Egypt and from Spain to Syria.", 1: "Hadrian's Wall took around 15,000 men about six years and marked the north-west frontier.", 2: "The road network linked south coast ports to Hadrian's Wall." },
  words: { 1: [["frontier", "the edge of an empire or country"]] }
});

// ---- The Incas ----
deepen("his-inca", 1, {
  fact: { 0: "Machu Picchu was ordered built around 1450.", 1: "The empire stretched from Quito in the north to Santiago in the south. It was the largest empire in the Americas.", 3: "At its height the Inca ruled about 10 million people who spoke over 30 languages." },
  words: { 0: [["Andes", "the long mountain range along the west of South America"]], 1: [["empire", "many lands ruled by one government"]] },
  add: [{ at: 2, beat: { say: "Worked example. Machu Picchu was ordered built around 1450. How many years ago is that? Subtract from the year now.", svg: chainSVG(["Built around 1450", "The year now is 2026", "2026 minus 1450", "About 575 years ago"]),
    predict: P("Machu Picchu was ordered built around 1450. About how many years ago is that?", ["About 575 years ago", "About 1,450 years ago", "About 75 years ago"], 0, "2026 minus 1450 is 576, so about 575.") } }]
});
deepen("his-inca", 2, {
  fact: { 0: "Terraced farms in the Andes let the Inca grow about seventy crops.", 1: "Crops included maize, quinoa, tomatoes and peanuts.", 2: "The Inca also ate fish, guinea pigs and the meat of llamas." },
  words: { 0: [["terrace", "a flat step cut into a hillside for growing crops"]], 2: [["vicuna", "a wild animal of the Andes with fine wool"]] }
});
deepen("his-inca", 3, {
  fact: { 1: "The roads, called the Qhapaq Nan, were for official business. Message runners were stationed at intervals along them.", 2: "Quipus recorded taxes, goods and labour. Knowledge of quipu is limited." },
  words: { 2: [["quipu", "a set of knotted strings used to keep records"]] }
});
deepen("his-inca", 4, {
  fact: { 1: "The Inca could not write. They used quipu, knotted strings, to keep records.", 2: "When the Spanish reached the empire in 1532 it was already weakened by civil war and smallpox." },
  words: { 2: [["smallpox", "a deadly disease that spread from person to person"], ["civil war", "a war between groups inside one country"]] }
});
deepen("his-inca", 5, { fact: { 0: "Quipus kept the records, runners carried messages, roads linked the empire." }, words: { 1: [["mortar", "a paste used to hold stones or bricks together"]] } });

// ---- Ancient Greece ----
deepen("his-greece", 1, {
  fact: { 1: "Greece was split into city-states called poleis, each with its own government. Athens and Sparta were the two most famous.", 3: "Philosophy, drama, the Olympic Games and democracy all come from Ancient Greece." },
  words: { 0: [["Acropolis", "the high hill above Athens with its temples"]], 1: [["polis", "a Greek city-state (plural: poleis)"]], 3: [["democracy", "rule by the people"]] },
  add: [{ at: 2, beat: { say: "Worked example. The Parthenon was built from 447 to 432 BC. How many years did it take? BC years count down, so subtract.", svg: chainSVG(["Building began in 447 BC", "It finished in 432 BC", "BC dates count down, so subtract", "447 minus 432 is 15 years"]),
    predict: P("The Parthenon was built from 447 to 432 BC. How many years is that?", ["15 years", "879 years", "432 years"], 0, "447 minus 432 is 15.") } }]
});
deepen("his-greece", 2, {
  fact: { 0: "Athens was outward-looking and sought contact with the world beyond.", 1: "Sparta forbade travel and kept out people from beyond the city.", 2: "Athens led the Delian League and Sparta led the Peloponnesian League." },
  words: { 2: [["league", "a group of cities that agree to help each other"], ["ally", "a partner who helps you"]] }
});
deepen("his-greece", 3, {
  fact: { 0: "Cleisthenes set up democracy in Athens about 508 BC. Democracy means rule by the people.", 1: "Democracy in Athens gave male citizens over twenty a voice. Women in ancient Greece, outside Sparta, had almost no political or legal power.", 2: "According to tradition the Olympic Games began in 776 BC, with male athletes from the whole Greek world." },
  words: { 0: [["reform", "a change that improves how something is run"]], 1: [["citizen", "a person with rights in a city or country"]] }
});
deepen("his-greece", 4, {
  fact: { 0: "A united Greece did not exist. There were many city-states.", 2: "The first modern Games were in 1896. The ancient Games began, by tradition, in 776 BC." },
  words: { 1: [["tradition", "something people have said or done for a very long time"]] }
});
deepen("his-greece", 5, {
  fact: { 0: "In 490 BC the Greeks beat the Persians at Marathon.", 1: "The Parthenon went up from 447 to 432 BC. Sparta won the long war in 404 BC.", 2: "Alexander the Great lived from 356 to 323 BC." },
  words: { 2: [["culture", "the ideas, art and ways of life of a people"]] }
});

// ---- The Aztecs ----
deepen("his-aztec", 1, {
  fact: { 1: "The people we call the Aztecs called themselves the Mexica. The name Aztec was first used by an outsider.", 2: "By tradition Tenochtitlan was founded in 1345.", 3: "In 1428 Tenochtitlan, Texcoco and Tlacopan formed the Triple Alliance." },
  words: { 1: [["Mexica", "the name the Aztecs called themselves"]], 3: [["alliance", "an agreement between groups to work together"]] },
  add: [{ at: 2, beat: { say: "Worked example. By tradition Tenochtitlan was founded in 1345 and fell in 1521. How many years did the city last? Subtract the earlier year.", svg: chainSVG(["Founded by tradition in 1345", "Fell on 13 August 1521", "AD years count up, so subtract", "1521 minus 1345 is 176 years"]),
    predict: P("Tenochtitlan was founded in 1345 and fell in 1521. How many years is that?", ["176 years", "1,345 years", "76 years"], 0, "1521 minus 1345 is 176.") } }]
});
deepen("his-aztec", 2, {
  fact: { 0: "Chinampas were raised and flooded fields.", 1: "Chinampas greatly increased how much food could be grown. Large canals crisscrossed the city." },
  words: { 0: [["chinampa", "a raised field built in shallow lake water"]], 1: [["canal", "a channel dug for boats or water"]] }
});
deepen("his-aztec", 3, {
  fact: { 0: "The Triple Alliance formed in 1428 after Azcapotzalco was defeated.", 1: "Conquered areas had to pay tribute, regular payments of goods.", 2: "Tenochtitlan came to dominate the alliance." },
  words: { 1: [["tribute", "regular payments of goods to a ruler"]] }
});
deepen("his-aztec", 4, {
  fact: { 0: "The name Aztec was first used by outsiders.", 1: "The Aztecs left painted books called codices.", 2: "The Tlaxcala became allies of the Spanish. The Spanish also had superior weapons and tactics." },
  words: { 1: [["codex", "a painted book (plural: codices)"]] }
});
deepen("his-aztec", 5, {
  fact: { 1: "Cortes and the Spanish first reached the capital on 8 November 1519.", 2: "Tenochtitlan fell on 13 August 1521." },
  words: { 2: [["besiege", "to surround a city and cut it off"]] }
});

// ---- Dinosaurs and deep time ----
deepen("his-deep", 1, {
  fact: { 0: "The cliffs of Dorset and East Devon show about 185 million years of Earth's history.", 1: "The Earth is nearly 4.6 billion years old.", 2: "Non-bird dinosaurs lived between about 245 and 66 million years ago.", 3: "Modern humans, Homo sapiens, appeared about 300,000 years ago." },
  words: { 1: [["billion", "a thousand million"]], 2: [["Mesozoic", "the age of the dinosaurs"]] },
  add: [{ at: 2, beat: { say: "Worked example. How long did non-bird dinosaurs live on Earth? Take the start away from the end, counting down.", svg: chainSVG(["They first appeared about 245 million years ago", "They died out about 66 million years ago", "245 minus 66", "About 179 million years, almost 180"]),
    predict: P("Dinosaurs lived from about 245 to 66 million years ago. About how long is that?", ["About 179 million years", "About 311 million years", "About 66 million years"], 0, "245 minus 66 is 179 million years.") } }]
});
deepen("his-deep", 2, {
  fact: { 0: "Soft body parts decay soon after death, but hard parts such as bones, shells and teeth can last.", 1: "Layers of mud and sand cover the hard parts and over a very long time turn into rock.", 2: "Minerals can replace the bone and harden it into rock." },
  words: { 0: [["decay", "to rot and break down"]], 1: [["sediment", "mud and sand that settle in layers"]] }
});
deepen("his-deep", 3, {
  fact: { 0: "Triassic: 252 to 201 million years ago. Jurassic: 201 to 145. Cretaceous: 145 to 66.", 2: "In sedimentary rock the layers at the bottom are the oldest and the layers at the top are the newest." },
  words: { 0: [["period", "a long stretch of Earth's history"]] }
});
deepen("his-deep", 4, {
  fact: { 0: "Non-bird dinosaurs died out about 66 million years ago.", 1: "Dinosaurs disappeared completely, except for birds.", 2: "The Earth is nearly 4.6 billion years old." },
  words: { 1: [["evidence", "facts and objects that show what was true"]] }
});
deepen("his-deep", 5, {
  fact: { 0: "The first evidence of single-celled life is about 3.5 billion years ago.", 2: "Humans are very new. Homo sapiens appeared about 300,000 years ago." },
  words: { 0: [["single-celled", "made of just one tiny cell"]] }
});

// ---- Science: solids, liquids and gases ----
deepen("sci4-states", 1, {
  fact: { 0: "A solid keeps its own shape.", 1: "A liquid pours and takes the shape of its container.", 2: "A gas spreads out and fills its container." },
  words: { 0: [["solid", "keeps its own shape"]], 1: [["liquid", "pours and takes the shape of its container"]], 2: [["gas", "spreads out to fill the space it is in"], ["particle", "a tiny piece of matter too small to see"]] }
});
deepen("sci4-states", 2, {
  fact: { 1: "If it keeps its own shape when you move it, it is a solid.", 2: "A liquid pours and settles flat in a new container.", 3: "A gas spreads out into the whole space it is in." },
  words: { 0: [["evidence", "what you see and measure in a test"]] }
});
deepen("sci4-states", 3, {
  fact: { 2: "Gases can be squashed. Solids and liquids cannot." },
  words: { 0: [["predict", "say what will happen before you try it"]], 2: [["squash", "to press into a smaller space"]] }
});
deepen("sci4-states", 4, {
  fact: { 1: "Each grain of sand is a tiny solid. Sand pours but stays in a heap.", 3: "A sponge squashes but springs back to its own shape, so it is a solid." },
  words: { 0: [["claim", "something a person says is true"]] }
});
deepen("sci4-states", 5, {
  fact: { 1: "A good explanation says what you tested, what you saw, and so what it is." },
  words: { 0: [["mystery", "something you do not yet know"]] }
});

// ---- Science: changing state ----
deepen("sci4-changing", 1, {
  fact: { 0: "Matter can change from one state to another.", 1: "Melting is a solid changing into a liquid.", 2: "Freezing is a liquid changing into a solid.", 3: "Evaporation is a liquid changing into a gas. The gas from water is water vapour." },
  words: { 1: [["melting", "solid to liquid"]], 2: [["freezing", "liquid to solid"]], 3: [["evaporation", "liquid to gas"], ["condensation", "gas to liquid"], ["water vapour", "water as a gas"]] }
});
deepen("sci4-changing", 2, {
  fact: { 0: "Heating moves a material from solid to liquid to gas.", 1: "Some materials change from liquid to solid when they are cooled. Lava cools into solid rock." },
  words: { 0: [["heating", "adding heat energy"]], 1: [["cooling", "taking heat energy away"]] }
});
deepen("sci4-changing", 3, {
  fact: { 0: "Ice melts at 0 degrees Celsius.", 1: "Water boils at 100 degrees Celsius.", 2: "Between 0 and 100 degrees Celsius water is a liquid." },
  words: { 0: [["degrees Celsius", "the units used to measure temperature"], ["thermometer", "an instrument that measures temperature"]] },
  add: [{ at: 2, beat: { say: "Worked example. Water in a pan is at 20 degrees Celsius. How many degrees must it rise to start boiling? Subtract.", svg: chainSVG(["Water boils at 100 degrees Celsius", "The water is now at 20 degrees Celsius", "100 minus 20", "It must rise 80 degrees to boil"]),
    predict: P("Water boils at 100 degrees Celsius. It is at 20 degrees now. How many degrees must it rise?", ["80 degrees", "120 degrees", "20 degrees"], 0, "100 minus 20 is 80.") } }]
});
deepen("sci4-changing", 4, {
  fact: { 2: "When a solid melts the state changed and the material stayed the same. The water is still water." },
  words: { 2: [["material", "what something is made of"]] }
});
deepen("sci4-changing", 5, {
  fact: { 0: "Heat a solid and it melts. Cool a gas and it condenses.", 2: "Only the state changes. The material stays the same." },
  words: { 0: [["state of matter", "solid, liquid or gas"]] }
});

// ---- Science: the water cycle ----
deepen("sci4-watercycle", 1, {
  fact: { 0: "The heat of the Sun turns sea water into water vapour. This is evaporation.", 1: "Water vapour high in the atmosphere cools and forms clouds. This is condensation.", 2: "Water returns to Earth as rain, snow, sleet or hail. This is precipitation." },
  words: { 0: [["evaporation", "liquid water turning into water vapour"]], 1: [["condensation", "water vapour cooling into tiny drops"]], 2: [["precipitation", "water falling from clouds"]] }
});
deepen("sci4-watercycle", 2, {
  fact: { 1: "Wet washing dries because the water evaporates into the air.", 2: "Steam from a kettle condenses into drops on a cold window." },
  words: { 1: [["atmosphere", "the layer of air around the Earth"]] }
});
deepen("sci4-watercycle", 3, {
  fact: { 0: "The four processes are evaporation, condensation, precipitation and collection." },
  words: { 0: [["collection", "water gathering in rivers, lakes and seas"]] }
});
deepen("sci4-watercycle", 4, {
  fact: { 0: "The water cycle occurs all year, in all weathers.", 1: "Water does not leave Earth's atmosphere. It moves around in the water cycle." },
  words: { 1: [["cycle", "something that goes round and starts again"]] }
});
deepen("sci4-watercycle", 5, {
  fact: { 2: "Evaporation is liquid to gas. Condensation is gas to liquid." },
  words: { 1: [["river", "water flowing along a channel to the sea"]] }
});

// ---- English: fronted adverbials ----
deepen("eng4-fronted", 1, {
  fact: { 0: "An adverbial describes the action. Suddenly describes how the door opened.", 1: "A fronted adverbial is an adverbial moved to the front of the sentence.", 2: "A fronted adverbial is followed by a comma." },
  words: { 0: [["adverbial", "a word or phrase that tells us more about the action"]], 1: [["fronted", "put at the front"]], 2: [["comma", "the punctuation mark , that separates parts of a sentence"]] }
});
deepen("eng4-fronted", 2, {
  fact: { 2: "Fronted adverbials can tell us when, where or how." },
  words: { 2: [["when", "a time, like Yesterday"], ["where", "a place, like In the distance"], ["how", "the way, like Anxiously"]] },
  add: [{ at: 1, beat: { say: "Worked example. Build the sentence in three moves: the fronted adverbial first, then the comma, then the rest.", svg: chainSVG(["Choose the adverbial: Yesterday", "Add the comma straight after it", "Add the rest: we went to the park", "Yesterday, we went to the park."]),
    predict: P("Which sentence is built correctly?", ["Yesterday, we went to the park.", "Yesterday we, went to the park.", "We went to the park, yesterday"], 0, "The adverbial comes first and the comma comes straight after it.") } }]
});
deepen("eng4-fronted", 3, { fact: { 0: "Some fronted adverbials say when, some say where and some say how." } });
deepen("eng4-fronted", 4, {
  fact: { 0: "Missing comma: Suddenly the door opened.", 1: "Comma in the wrong place: In the distance a, bell rang.", 2: "Correct: In the distance, a bell rang. The comma sits straight after the whole fronted adverbial." }
});
deepen("eng4-fronted", 5, { fact: { 2: "Put the adverbial at the front. Follow it with a comma. Then write the rest." } });

// ---- English: prefixes ----
deepen("eng4-prefixes", 1, {
  fact: { 0: "A prefix is a group of letters added to the front of a word. It changes the meaning.", 1: "The prefixes un, non and dis usually mean not. The prefix mis usually means wrongly.", 3: "Adding a prefix does not change the root word." },
  words: { 0: [["prefix", "letters added to the front of a word"], ["root word", "the main word a prefix is added to"]] }
});
deepen("eng4-prefixes", 2, {
  fact: { 1: "Dis plus agree makes disagree. Mis plus place makes misplace. The root stays whole." },
  words: { 0: [["unkind", "not kind"], ["disagree", "not agree"], ["misplace", "put in the wrong place"]] },
  add: [{ at: 1, beat: { say: "Worked example. Build a word from its parts. Pick the prefix, pick the root, then join them without changing the root.", svg: chainSVG(["Prefix: dis, meaning not", "Root: appear", "Join them without changing the root", "disappear, with the p written twice"]),
    predict: P("Which word is spelled correctly?", ["disappear", "dissappear", "dispear"], 0, "Dis plus appear is disappear. The root keeps both p letters.") } }]
});
deepen("eng4-prefixes", 3, { fact: { 0: "The prefix re usually means again.", 1: "The prefix de can mean undo." }, words: { 0: [["rewrite", "write again"]], 1: [["defrost", "undo the frost"]] } });
deepen("eng4-prefixes", 4, { fact: { 1: "Adding a prefix does not alter the root. Dis plus appear is disappear." } });
deepen("eng4-prefixes", 5, { fact: { 2: "Pick the meaning, add the prefix, and keep the root the same." } });

// ---- Pins added in the finalising pass ----
function addSpots(topicId, n, map) {
  const t = TOPICS.filter(function (x) { return x.id === topicId; })[0];
  Object.keys(map).forEach(function (k) { t.levels[n - 1].lesson[k].spots = map[k]; });
}
addSpots("his-maya", 3, {
  0: [SF(0.5, 0.24, "The temple", "El Castillo was built as a temple to the feathered serpent god Kukulkán."), SF(0.5, 0.5, "The stairway", "There is a stairway up each of the four sides."), SF(0.7, 0.66, "Steps", "El Castillo is a step pyramid.")],
  1: [SF(0.5, 0.5, "365 steps", "El Castillo has 365 steps, one for each day of the year."), SF(0.28, 0.7, "A step pyramid", "It was built by the Maya between the 8th and 12th centuries AD.")],
  2: [SF(0.5, 0.5, "The staircase", "At the equinox the setting Sun casts triangular shadows that slither down it."), SF(0.87, 0.3, "The Sun", "The Maya were careful observers of the Sun.")]
});
addSpots("his-maya", 1, {
  3: [SF(0.5, 0.35, "The cenote", "A cenote is a deep hole where the roof of the limestone has fallen in."), SF(0.5, 0.83, "Water underground", "Rain is absorbed into the limestone, so there is little water on the surface.")]
});
addSpots("his-rome", 1, { 0: [SF(0.52, 0.44, "Rome", "Rome sits beside the River Tiber."), SF(0.12, 0.5, "Mediterranean Sea", "Italy reaches into the Mediterranean Sea.")] });
addSpots("his-rome", 2, { 2: [SF(0.45, 0.26, "The upper levels", "The Colosseum was officially opened by Titus in AD 80."), SF(0.45, 0.57, "The arches", "It opened with a 100 day gladiator spectacular."), SF(0.53, 0.92, "The crowds", "The Colosseum was built in the time of the empire.")] });
addSpots("his-rome", 3, {
  0: [SF(0.43, 0.62, "The arches", "The Romans are known for roads, bridges, tunnels and aqueducts."), SF(0.46, 0.4, "The water channel", "Aqueducts brought fresh water into cities."), SF(0.16, 0.9, "The river", "Water had to travel from far away.")],
  2: [SF(0.75, 0.5, "Paving stones", "Roman roads were built in layers of materials."), SF(0.7, 0.6, "Gravel", "The layers are called strata."), SF(0.75, 0.72, "Packed stone", "Strata gave rise to the words strada and street."), SF(0.7, 0.88, "Earth", "The road sat on the ground below.")]
});
addSpots("his-rome", 5, {
  0: [SF(0.1, 0.22, "Britain", "The empire stretched from Britain to Egypt."), SF(0.56, 0.54, "Rome", "Rome was at the centre."), SF(0.84, 0.47, "Syria", "It reached from Spain to Syria."), SF(0.78, 0.66, "Egypt", "Egypt lay at the south-east of the empire.")],
  1: [SF(0.17, 0.5, "The wall", "In AD 122 Emperor Hadrian ordered a wall built."), SF(0.35, 0.82, "The builders", "It took around 15,000 men about six years."), SF(0.5, 0.64, "The frontier", "It marked the north-west frontier of the empire.")]
});
addSpots("his-inca", 1, { 0: [SF(0.32, 0.5, "Terraces", "The Inca cut terraces into the steep hillsides."), SF(0.2, 0.72, "A llama", "The Inca wove cloth from llama and vicuna wool.")] });
addSpots("his-inca", 2, {
  1: [SF(0.18, 0.5, "Maize", "Crops included maize."), SF(0.31, 0.58, "Quinoa", "Crops included quinoa."), SF(0.57, 0.5, "Tomatoes", "Crops included tomatoes."), SF(0.8, 0.62, "Peanuts", "Crops included peanuts.")],
  2: [SF(0.18, 0.55, "Llama", "The Inca ate the meat of llamas and wove cloth from llama wool."), SF(0.42, 0.62, "Vicuna", "The Inca wove cloth from vicuna wool."), SF(0.75, 0.72, "Guinea pig", "The Inca ate guinea pigs."), SF(0.92, 0.75, "Fish", "The Inca also ate fish.")]
});
addSpots("his-inca", 3, { 1: [SF(0.25, 0.55, "A bridge", "The roads had tunnels, bridges and storehouses."), SF(0.78, 0.5, "A storehouse", "Storehouses stood along the roads."), SF(0.5, 0.82, "A runner", "Message runners were stationed at intervals along the roads.")] });
addSpots("his-greece", 1, { 4: [SF(0.12, 0.8, "Philosophy", "Philosophy comes from Ancient Greece."), SF(0.37, 0.8, "Drama", "Drama comes from Ancient Greece."), SF(0.62, 0.8, "Olympics", "The Olympic Games come from Ancient Greece."), SF(0.87, 0.8, "Democracy", "Democracy comes from Ancient Greece.")] });
addSpots("his-greece", 2, { 0: [SF(0.2, 0.5, "Athens", "Athens looked outwards and sought contact with the world beyond."), SF(0.8, 0.4, "Sparta", "Sparta forbade travel and kept out people from beyond the city.")] });
addSpots("his-aztec", 2, { 0: [SF(0.5, 0.78, "A canoe", "Large canals crisscrossed the city, so people could move around by water."), SF(0.3, 0.64, "A raised field", "Chinampas were raised and flooded fields."), SF(0.78, 0.5, "More fields", "Chinampas greatly increased how much food the Aztecs could grow.")] });
addSpots("his-aztec", 3, { 1: [SF(0.18, 0.55, "A conquered town", "Conquered areas had to pay tribute."), SF(0.5, 0.82, "The goods", "Tribute means regular payments of goods."), SF(0.85, 0.45, "Tenochtitlan", "Spoils of war were shared among the three cities.")] });
addSpots("his-aztec", 5, { 1: [SF(0.2, 0.6, "The Spanish", "Cortes and the Spanish first reached the capital on 8 November 1519."), SF(0.85, 0.35, "The capital", "Moctezuma II ruled from 1502 and died in June 1520.")] });
addSpots("sci4-states", 1, {
  0: [SF(0.2, 0.67, "The rock", "A solid keeps its own shape."), SF(0.75, 0.31, "Zoomed in", "Zoom in and the tiny pieces of a solid sit close together in a tidy pattern.")],
  4: [SF(0.17, 0.56, "Solid", "A solid keeps its shape."), SF(0.5, 0.56, "Liquid", "A liquid takes the shape of its container."), SF(0.83, 0.56, "Gas", "A gas fills its container.")]
});
addSpots("sci4-states", 2, { 0: [SF(0.16, 0.45, "Shape test", "Move it to a different container. If it keeps its own shape, it is a solid."), SF(0.5, 0.45, "Pour test", "Tip it. If it pours and settles flat, it is a liquid."), SF(0.82, 0.45, "Open the lid test", "A gas spreads out into the whole space it is in.")] });
addSpots("sci4-states", 4, { 1: [SF(0.26, 0.5, "Sand", "Each grain of sand is a tiny solid. Sand stays in a heap."), SF(0.82, 0.68, "Water", "Water spreads out flat.")] });
