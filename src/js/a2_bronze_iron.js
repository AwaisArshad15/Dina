// Bronze and Iron Age Britain: Must Farm stilt village (about 850 BC) and Maiden Castle hillfort. 12 levels. Prefix bn.

function bnStiltSVG(cap, n) {
  let s = tpBg(cap, "#d6e6ee", "#e6efd8") + '<rect x="0" y="150" width="400" height="60" fill="#6bbbea" opacity=".75"/><path d="M0 160Q50 152 100 160T200 160T300 160T400 160" fill="none" stroke="#3f86bd" stroke-width="2"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><rect x="146" y="112" width="108" height="8" fill="#8a6a3a" stroke="' + INK + '" stroke-width="2"/>';
  [152, 176, 200, 224, 246].forEach(function (x) { s += '<rect x="' + x + '" y="120" width="6" height="52" fill="#7a5a2c" stroke="' + INK + '" stroke-width="1.6"/>'; });
  s += "</g>";
  s += '<g data-seq="1/3" data-rise="8" data-ms="560"><rect x="156" y="76" width="88" height="36" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.4"/><path d="M148 78L200 38L252 78Z" fill="#d8b878" stroke="' + INK + '" stroke-width="2.4"/><rect x="190" y="90" width="20" height="22" fill="#6b4a22" stroke="' + INK + '" stroke-width="1.8"/></g>';
  if (n >= 1) { s += '<g data-seq="2/3" data-rise="6" data-ms="520">'; for (let i = 0; i < 7; i++) { const x = 40 + i * 14; s += '<path d="M' + x + ' 112V92L' + (x + 3) + ' 84L' + (x + 6) + ' 92V112Z" fill="#8a6a3a" stroke="' + INK + '" stroke-width="1.6"/>'; } s += '<text class="svgt" x="82" y="80" text-anchor="middle" style="font-size:11px">Fence of posts</text></g>'; }
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="520"><path d="M200 38Q186 20 200 4Q214 20 200 38Z" fill="#f08a3c" stroke="' + INK + '" stroke-width="2"/><path d="M178 60Q168 42 182 30Q190 44 178 60Z" fill="#f5c542"/></g>';
  return s + kCap(cap);
}

function bnFortSVG(cap, n) {
  let s = tpBg(cap, "#d6e6ee", "#b9cf8f") + '<path d="M10 190Q120 30 200 40Q290 30 390 190Z" fill="#a8c27a" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><path d="M40 190Q130 74 200 80Q270 74 360 190" fill="none" stroke="#7a6a3a" stroke-width="7"/></g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="8" data-ms="560"><path d="M80 190Q150 110 200 112Q250 110 320 190" fill="none" stroke="#7a6a3a" stroke-width="7"/><path d="M118 190Q165 140 200 142Q235 140 282 190" fill="none" stroke="#7a6a3a" stroke-width="7"/></g>';
  if (n >= 2) { s += '<g data-seq="2/3" data-rise="6" data-ms="520">'; [[170, 98], [200, 94], [230, 98], [185, 126], [215, 126], [200, 156]].forEach(function (p) { s += '<rect x="' + (p[0] - 9) + '" y="' + (p[1] - 6) + '" width="18" height="10" fill="#c9a06a" stroke="' + INK + '" stroke-width="1.6"/><path d="M' + (p[0] - 11) + " " + (p[1] - 6) + "L" + p[0] + " " + (p[1] - 16) + "L" + (p[0] + 11) + " " + (p[1] - 6) + 'Z" fill="#d8b878" stroke="' + INK + '" stroke-width="1.6"/>'; }); s += "</g>"; }
  return s + kCap(cap);
}

(function () {
  const bnMap = { sky: "#e4eef4", land: "#a9cf86", sea: "M0 150Q120 140 220 152T400 148V210H0Z" };
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: changes in Britain from the Stone Age to the Iron Age is a statutory unit (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "EH-PREHIST", text: "English Heritage, Prehistory introduction: the Bronze Age ran 2300 to 800 BC; about 2300 BC the first metal weapons and jewellery arrived in Britain with Beaker pottery, at first of copper; by about 2200 BC bronze, an alloy of copper and tin, was being worked in Britain; early Bronze Age people were buried in rich graves in round barrows; gold objects of 1900 to 1700 BC were found in Bush Barrow near Stonehenge; in the middle and late Bronze Age landscapes were divided by great field systems and people built permanent round houses, often in villages; competition for land and a need for security led to the earliest hillforts; the Iron Age ran 800 BC to AD 43; iron began to be used for weapons and tools; ritual offerings suggest a warrior aristocracy and tribal territories; the late Iron Age saw the first coinage; Julius Caesar raided Britain in 55 to 54 BC; Emperor Claudius ordered a full-scale invasion in AD 43 (checked 22 Dec 2026).", url: "https://www.english-heritage.org.uk/learn/story-of-england/prehistory/introduction/" },
    { id: "CAM-MUSTFARM", text: "University of Cambridge, Must Farm prehistoric stilt house dwellers: Must Farm, a late Bronze Age settlement, dates to around 850 BC; archaeologists unearthed four large wooden roundhouses and a square entranceway structure, all on stilts above a slow-moving river; the village stood about 2 m above the riverbed inside a 2 m fence of sharpened posts; the largest roundhouse had almost 50 square metres of floor space; the village was less than a year old when a fire destroyed it, with the wood still green; half the site was lost to quarrying, so the original may have held up to 60 people; finds included pots, metal tools such as sickles, axes, gouges and razors, fine flax linen textiles, spears with shafts over 3 m long, swords and 49 glass beads, all but one from distant places; food included wheat porridge with animal fat, honey-glazed venison, roast boar, pike and bream; several small dogs were kept; the cause of the fire is unknown and no human deaths were found, but several young sheep were trapped; waterlogging and silt preserved the remains; the Cambridge Archaeological Unit excavated in 2015 to 2016 near Whittlesey (checked 22 Dec 2026).", url: "https://www.cam.ac.uk/stories/must-farm-prehistoric-stilt-house-dwellers" },
    { id: "HE-MUSTFARM", text: "Historic England, Bronze Age domestic life revealed: the roundhouses at Must Farm, known as the Pompeii of the Fens, hold Europe's finest collection of Bronze Age fabrics and the largest collection of Bronze Age glass found in Britain; the community lived in the Late Bronze Age, 1000 to 800 BC (checked 22 Dec 2026).", url: "https://historicengland.org.uk/whats-new/news/bronze-age-domestic-life-revealed" },
    { id: "EH-MAIDEN", text: "English Heritage, Maiden Castle: one of Europe's largest Iron Age hillforts, covering an area bigger than 50 football pitches; the early Iron Age fort enclosed about ten football pitches of land and in the middle Iron Age was extended to three times the area; the inner rampart was about 2 km long and topped by a palisade needing hundreds of oak trees; at its peak there were over 100 roundhouses in rows along tracks wide enough for carts; some roundhouses were workshops for textiles and metalworking; sling pebbles could be thrown up to 100 metres; no wells are known, so people probably collected rainwater; hillfort building began over 2,600 years ago and the main defences began about 2,400 years ago and continued for about 300 years; the hillfort was virtually deserted by the time of the Roman invasion; Mortimer and Tessa Wheeler excavated in 1934 to 1937 and examined 52 graves, including 34 skeletons from the end of the Iron Age; Wheeler thought they showed a Roman attack in AD 44, but later research questions this, with radiocarbon dates suggesting burials over several decades before AD 43 (checked 22 Dec 2026).", url: "https://www.english-heritage.org.uk/visit/places/maiden-castle/history/description" },
    { id: "ASH-IRON", text: "Ashmolean Museum, British archaeology, Iron Age: iron gradually replaces bronze as the main metal; in Britain the Iron Age is divided into Early (800 to 400 BC), Middle (400 to 120 BC) and Late (120 BC to AD 43); the Roman invasion under Claudius in AD 43 is the official end of the Iron Age in Britain; communities lived in small settlements and farms, were self-sufficient and grew grains for porridge and bread and raised sheep, cattle and a few pigs (checked 22 Dec 2026).", url: "https://britisharchaeology.ashmus.ox.ac.uk/collections/iron-age.html" },
    { id: "BM-IRON", text: "British Museum via Google Arts and Culture, Celtic life in Iron Age Britain: in Britain the Iron Age begins around 800 BC and ends in AD 43 with the Roman invasion; it was longer in Scotland, which was not conquered by the Romans; the ancient Greeks and Romans called Iron Age people of western Europe Celts; Iron Age peoples did not write down their own histories; coins were often used as offerings as well as for exchange (checked 22 Dec 2026).", url: "https://artsandculture.google.com/story/_AWRz1O9u3piJg" },
    { id: "WARWICK-IRON", text: "University of Warwick, Iron Age Britain: iron working came from southern Europe and iron was stronger and more plentiful than bronze, which revolutionised agriculture; over 2,000 Iron Age hillforts are known in Britain (checked 22 Dec 2026).", url: "https://warwick.ac.uk/fac/arts/classics/warwickclassicsnetwork/romancoventry/resources/prehistoricbritain/ironage" }
  ];

  defTopic({
    id: "his-bronze-iron", subject: "social", year: 4, strand: "Stone Age to Iron Age Britain", title: "Bronze and Iron Age Britain", status: "complete",
    sources: SRC,
    levels: [
      {
        n: 1, think: "place", skill: "place-and-time",
        lesson: [
          { say: "You are in the Fens of eastern England, about 2,850 years ago. This is the late Bronze Age, and the village is Must Farm.", svg: tpPlaces("Must Farm and Maiden Castle", [["Must Farm, the Fens", 230, 70, "r", "#c8432f"], ["Maiden Castle, Dorset", 150, 130, "l", "#17856b"]], bnMap), predict: P("Which period is Must Farm from?", ["The late Bronze Age", "The Stone Age", "The Roman age"], 0, "Must Farm is a late Bronze Age settlement."), fact: "Must Farm, a late Bronze Age settlement, dates to around 850 BC.", words: [["Bronze Age", "when people made tools from bronze"]] },
          { say: "The Bronze Age in Britain ran from about 2300 BC to 800 BC. Then the Iron Age ran from 800 BC to AD 43.", svg: tpStrip("Years", -2400, 100, [["Bronze Age", -2300, -800, "#c8761f"], ["Iron Age", -800, 43, "#2f5fd0"]], [["2300 BC", -2300], ["800 BC", -800], ["AD 43", 43]]), fact: "The Bronze Age ran from 2300 to 800 BC, and the Iron Age from 800 BC to AD 43.", words: [["Iron Age", "when iron became the main metal"]] },
          { say: "Find Must Farm on the ribbon. It is later than the pyramids and Skara Brae, but earlier than Greece.", draw: function (el) { return drawRibbon(el, { from: -3500, to: 2026, ids: ["skara", "giza", "mustfarm", "today"], focus: "mustfarm" }); }, fact: "Must Farm dates to around 850 BC.", words: [["ribbon", "a long strip of time"]] },
          { say: "The Iron Age ended in AD 43, when the Romans invaded. The Iron Age lasted about 800 years.", svg: tpChain(["800 BC: the Iron Age begins", "Iron tools and hillforts", "Coins appear late", "AD 43: Romans invade"]), predict: P("What ended the Iron Age in Britain?", ["The Roman invasion", "A flood", "The Vikings"], 0, "The invasion in AD 43 is taken as its end."), fact: "The Roman invasion under the Emperor Claudius in AD 43 is the official end of the Iron Age in Britain.", words: [["invade", "to enter a country by force"]] },
          { say: "So the chain is bronze, villages, iron, hillforts and Rome.", svg: tpChain(["Bronze tools arrive", "Villages and fields", "Iron replaces bronze", "Hillforts and tribes"]), fact: "Prehistory in Britain stretches until the Roman invasion in AD 43.", words: [["prehistory", "the time before written records"]] }
        ],
        do: { engine: "explain", cfg: { title: "Where and when?", hint: "Think about the two ages and the dates.", cases: [
          { story: "When were the Bronze and Iron Ages in Britain?", slots: [
            SL("The Bronze Age began about...", "2300 BC", [["230 BC", "number-swap"], ["AD 2300", "time-direction"]], "Look at the strip."),
            SL("The Iron Age began about...", "800 BC", [["80 BC", "number-swap"], ["AD 800", "time-direction"]], "Bronze ended and iron began."),
            SL("The Iron Age ended in...", "AD 43", [["AD 1043", "number-swap"], ["43 BC", "time-direction"]], "The Romans invaded."),
            SL("Must Farm is from the...", "late Bronze Age", [["Stone Age", "time-direction"], ["Roman age", "time-direction"]], "About 850 BC.")] },
          { story: "Where are the two sites?", slots: [
            SL("Must Farm is in the...", "Fens of eastern England", [["Welsh mountains", "place-swap"], ["Scottish islands", "place-swap"]], "Cambridgeshire."),
            SL("Maiden Castle is in...", "Dorset", [["Norfolk", "place-swap"], ["Cornwall", "place-swap"]], "In southern England."),
            SL("Must Farm is a...", "village on stilts", [["castle", "word-guess"], ["cave", "word-guess"]], "Roundhouses on stilts."),
            SL("Maiden Castle is a...", "hillfort", [["harbour", "word-guess"], ["pyramid", "word-guess"]], "A fortified hill.")] }
        ] } },
        quiz: [
          Q("When did the Bronze Age in Britain begin, roughly?", "About 2300 BC", [["About 230 BC", "number-swap"], ["About AD 2300", "time-direction"]], "2300 BC.", "EH-PREHIST"),
          Q("When did the Iron Age in Britain begin?", "About 800 BC", [["About 80 BC", "number-swap"], ["About AD 800", "time-direction"]], "800 BC.", "EH-PREHIST"),
          Q("What ended the Iron Age in Britain?", "The Roman invasion of AD 43", [["The Viking raids", "time-direction"], ["A plague of beetles", "false-certainty"]], "The Claudian invasion.", "ASH-IRON"),
          Q("What kind of settlement was Must Farm?", "A village of roundhouses on stilts", [["A stone castle", "word-guess"], ["A cave", "word-guess"]], "Roundhouses on stilts.", "CAM-MUSTFARM"),
          Q("About when was Must Farm?", "Around 850 BC", [["Around 85 BC", "number-swap"], ["Around AD 850", "time-direction"]], "Around 850 BC.", "CAM-MUSTFARM"),
          Q("What is Maiden Castle?", "An Iron Age hillfort", [["A Bronze Age harbour", "word-guess"], ["A Roman bath", "word-guess"]], "A hillfort in Dorset.", "EH-MAIDEN")
        ]
      },
      {
        n: 2, think: "observe", skill: "read-the-village",
        lesson: [
          { say: "Look at Must Farm. A large round wooden house stands on stilts above a slow river.", svg: bnStiltSVG("A roundhouse on stilts", 0), fact: "Must Farm had four large wooden roundhouses and a square entranceway structure, all built on stilts.", words: [["stilts", "tall posts that hold a building up"]] },
          { say: "The village stood about two metres above the riverbed.", svg: bnStiltSVG("About 2 m above the river", 0), predict: P("What were the houses built above?", ["A slow-moving river", "A mountain", "A road"], 0, "They stood above a slow-moving river."), fact: "The village stood about 2 m above the riverbed.", words: [["riverbed", "the ground under a river"]] },
          { say: "A fence of sharpened posts, about two metres high, went round the village.", svg: bnStiltSVG("A fence of sharpened posts", 1), predict: P("What went round the village?", ["A 2 m fence of sharpened posts", "A moat of lava", "A stone wall 20 m high"], 0, "The village was enclosed by a 2 m fence of sharpened posts."), fact: "The village was enclosed by a 2 m fence of sharpened posts.", words: [["enclose", "to put a barrier around"]] },
          { say: "The largest roundhouse had almost 50 square metres of floor space. That is bigger than a Skara Brae house of 40.", svg: tpBars("Floor space (square metres)", [["Skara Brae house", 40, "#17856b"], ["Largest Must Farm roundhouse", 50, "#c8761f"]], 60, ""), predict: P("Which is bigger?", ["The Must Farm roundhouse, almost 50", "The Skara Brae house, 40", "They are the same size"], 0, "Almost 50 is more than 40."), fact: "The largest roundhouse had almost 50 square metres of floor space.", words: [["floor space", "the area of a floor"]] },
          { say: "The wood was still green. The village was less than a year old when it burned.", svg: tpChain(["Houses built", "Less than a year", "The fire", "The village collapses"]), fact: "The village was less than a year old when a fire destroyed it, and the wood was still green.", words: [["green wood", "wood cut recently, not yet dried"]] }
        ],
        do: { engine: "sort", cfg: { title: "Found at Must Farm or not?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think of finds from a Bronze Age village.",
          bins: [{ id: "found", label: "Found at Must Farm" }, { id: "no", label: "Not found" }],
          items: [{ id: "linen", label: "Linen cloth", icon: "paper", bin: "found" }, { id: "beads", label: "Glass beads", icon: "beads", bin: "found" }, { id: "pots", label: "Pots", icon: "home", bin: "found" }, { id: "phone", label: "A phone", icon: "tablet", bin: "no" }, { id: "wire", label: "A plastic bucket", icon: "bath", bin: "no" }] } },
        quiz: [
          Q("What were the Must Farm houses built on?", "Stilts above a river", [["A mountain top", "place-swap"], ["The sea floor", "place-swap"]], "Stilts.", "CAM-MUSTFARM"),
          Q("How high above the riverbed was the village?", "About 2 metres", [["About 20 metres", "number-swap"], ["About 2 centimetres", "number-swap"]], "About 2 m.", "CAM-MUSTFARM"),
          Q("What went round the village?", "A fence of sharpened posts", [["A moat", "place-swap"], ["A stone wall", "place-swap"]], "A 2 m fence.", "CAM-MUSTFARM"),
          Q("What shape were the houses?", "Round", [["Square", "form-swap"], ["Triangular", "form-swap"]], "Roundhouses.", "CAM-MUSTFARM"),
          Q("How old was the village when it burned?", "Less than a year", [["About fifty years", "number-swap"], ["A thousand years", "number-swap"]], "The wood was still green.", "CAM-MUSTFARM"),
          Q("Which is bigger, the largest Must Farm roundhouse or a Skara Brae house?", "The Must Farm roundhouse", [["The Skara Brae house", "time-direction"], ["They are equal", "time-direction"]], "Almost 50 against 40 square metres.", "CAM-MUSTFARM", true)
        ]
      },
      {
        n: 3, think: "infer", skill: "why-it-survived",
        lesson: [
          { say: "Most wooden houses rot away in a few years. How did this village last almost 3,000 years?", svg: bnStiltSVG("A wooden village", 0), fact: "Must Farm is described as the best-preserved Bronze Age dwellings ever found in Britain.", words: [["rot", "to decay and fall apart"]] },
          { say: "The fire charred the wood. Charcoal does not rot easily.", svg: bnStiltSVG("The fire", 2), predict: P("What happened to the houses?", ["A fire burned them", "A wave drowned them", "They were taken down"], 0, "A fire destroyed the village."), fact: "A fire destroyed the village, and charring helped preserve the remains.", words: [["char", "to burn the surface black"]] },
          { say: "The houses fell into the river. Water and mud kept the air out. Waterlogging preserves wood.", svg: tpChain(["Fire", "Houses fall into the river", "Water and mud cover them", "Kept safe for 3,000 years"]), predict: P("What helped keep the wood safe?", ["Water and silt", "A roof", "Sunshine"], 0, "Waterlogging and silt kept the structures intact."), fact: "Charring plus waterlogging preserved the remains, and silt kept the collapsed structures intact.", words: [["silt", "fine mud carried by water"]] },
          { say: "This is why people call Must Farm the Pompeii of the Fens. A sudden event froze a moment in time.", svg: tpCards("A frozen moment", [["Sudden fire", "One day"], ["Kept safe", "3,000 years"]]), fact: "Must Farm has been called the Pompeii of the Fens.", words: [["Pompeii", "a Roman town buried suddenly in AD 79"]] },
          { say: "Because it burned so soon after it was built, many things were nearly new. People had a lot of belongings, even then.", svg: tpCards("Nearly new", [["Pots", "Many"], ["Textiles", "Fine linen"], ["Beads", "Glass"]]), predict: P("Why were many objects in good condition?", ["They had only been used a short time", "They were made last week", "They were never used"], 0, "The settlement was engulfed by fire soon after it was built."), fact: "Many objects were nearly pristine, suggesting they had been used only a short time before the fire.", words: [["pristine", "in its original condition"]] }
        ],
        do: { engine: "predict", cfg: { title: "Why did it survive?", beats: [
          { say: "The fire burns the houses.", svg: bnStiltSVG("Fire", 2), reveal: bnStiltSVG("Burned", 0), predict: P("What does charring do to wood?", ["Helps it last", "Makes it vanish at once", "Turns it to gold"], 0, "Charring helped preserve the remains.") },
          { say: "The houses fall into the river.", svg: tpChain(["Fire", "Fall"]), reveal: tpChain(["Fire", "Fall into the river", "Mud and water cover them"]), predict: P("What covers the houses?", ["Water and silt", "Snow", "Sand from the desert"], 0, "Silt kept the structures intact.") },
          { say: "Archaeologists dig 3,000 years later.", svg: tpCards("Digging", [["?", "What is left"]]), reveal: tpCards("The dig", [["Houses", "Posts"], ["Finds", "Pots, cloth"]]), predict: P("Why is it so well preserved?", ["Charring and waterlogging", "Magic", "It was built last year"], 0, "Charring and waterlogging preserved it.") }
        ] } },
        quiz: [
          Q("What destroyed the Must Farm village?", "A fire", [["A flood", "false-certainty"], ["An earthquake", "false-certainty"]], "A fire.", "CAM-MUSTFARM"),
          Q("What helped preserve the remains?", "Charring and waterlogging", [["Freezing and drought", "false-certainty"], ["Painting and varnish", "false-certainty"]], "Charring plus waterlogging.", "CAM-MUSTFARM"),
          Q("What is silt?", "Fine mud carried by water", [["A kind of metal", "word-guess"], ["A building tool", "word-guess"]], "Silt kept the structures intact.", "CAM-MUSTFARM"),
          Q("What nickname does Must Farm have?", "The Pompeii of the Fens", [["The Rome of the Moors", "word-guess"], ["The Giza of Kent", "word-guess"]], "Pompeii of the Fens.", "HE-MUSTFARM"),
          Q("Why were many objects nearly new?", "The village burned soon after it was built", [["They were made yesterday", "false-certainty"], ["They were never used", "false-certainty"]], "The village was less than a year old.", "CAM-MUSTFARM"),
          Q("About how old are the Must Farm remains?", "Almost 3,000 years", [["About 300 years", "time-scale-small"], ["About 30,000 years", "time-scale-large"]], "About 850 BC.", "CAM-MUSTFARM", true)
        ]
      },
      {
        n: 4, think: "evidence", skill: "the-fire",
        lesson: [
          { say: "What caused the fire? A mystery. Let us weigh the clues.", svg: tpCards("The fire", [["Cause", "Unknown"], ["People hurt", "None found"]]), fact: "The cause of the fire at Must Farm is unknown.", words: [["cause", "what makes something happen"]] },
          { say: "Clue one: the wood was green, so the houses were new. A fire inside could spread in minutes between houses built close together.", svg: bnStiltSVG("Houses close together", 2), predict: P("How fast could a fire spread between close houses?", ["Within minutes", "Over many years", "It could not spread"], 0, "An internal fire could spread within minutes."), fact: "An internal fire could spread between the closely built houses within minutes.", words: [["spread", "to move outward"]] },
          { say: "Clue two: no human deaths were found. People probably escaped. But several young sheep were trapped and burned.", svg: tpCards("Clues", [["People", "No deaths found"], ["Sheep", "Several trapped"]]), predict: P("What was found?", ["No human deaths but trapped sheep", "Many human skeletons", "Nothing at all"], 0, "No human deaths were found, but several young sheep were trapped."), fact: "No human deaths were found, but several young sheep were trapped and burned.", words: [["trapped", "unable to escape"]] },
          { say: "Was it an attack or an accident? The evidence cannot decide. A good historian says so.", svg: tpCards("Two ideas", [["Attack", "Possible"], ["Accident", "Possible"]]), predict: P("Do we know whether the fire was an attack?", ["No, it may have been an attack or an accident", "Yes, certainly", "Yes, it was lightning"], 0, "It may have been an attack or an accident."), fact: "The fire may have been an attack or an accident.", words: [["accident", "something that happens by chance"]] },
          { say: "So the story is: a new village, a sudden fire, and a mystery that remains.", svg: tpChain(["A new village", "A sudden fire", "People escape", "A mystery remains"]), fact: "The fire is thought to have happened soon after the roundhouses were built.", words: [["mystery", "something not explained"]] }
        ],
        do: { engine: "claim", cfg: { title: "Check the claim", questions: [
          CL("Tara says: We know for certain that enemies burned Must Farm.", "Is Tara right?", "No, the cause is unknown", [["Yes, it was an attack", "overclaim"], ["Yes, the Romans did it", "time-direction"]], "It may have been an attack or an accident.", "CAM-MUSTFARM"),
          CL("Omar says: The village was old and the wood was dry.", "Is Omar right?", "No, it was less than a year old with green wood", [["Yes, it was very old", "number-swap"], ["Yes, it was made of stone", "material-guess"]], "The wood was still green.", "CAM-MUSTFARM"),
          CL("Lily says: Human bodies were found in the burned houses.", "Is Lily right?", "No, no human deaths were found", [["Yes, dozens", "number-swap"], ["Yes, hundreds", "number-swap"]], "Only several young sheep.", "CAM-MUSTFARM")
        ] } },
        quiz: [
          Q("What caused the fire?", "Unknown", [["Lightning, for certain", "overclaim"], ["The Romans, for certain", "time-direction"]], "The cause is unknown.", "CAM-MUSTFARM"),
          Q("Were human deaths found?", "No", [["Yes, dozens", "number-swap"], ["Yes, hundreds", "number-swap"]], "No human deaths were found.", "CAM-MUSTFARM"),
          Q("Which animals were trapped?", "Several young sheep", [["A herd of horses", "material-guess"], ["Lions", "material-guess"]], "Young sheep.", "CAM-MUSTFARM"),
          Q("How could the fire spread so fast?", "The houses were close together", [["The houses were far apart", "false-certainty"], ["It rained", "false-certainty"]], "Fire could spread in minutes.", "CAM-MUSTFARM"),
          Q("What does a good historian say when evidence is not enough?", "That we cannot be sure", [["That it is certain", "overclaim"], ["Nothing at all", "overclaim"]], "The cause is unknown.", "CAM-MUSTFARM"),
          Q("What was the wood like when the fire began?", "Still green", [["Very dry and old", "number-swap"], ["Turned to stone", "material-guess"]], "The wood was still green.", "CAM-MUSTFARM", true)
        ]
      },
      {
        n: 5, think: "explain", skill: "join-it-up",
        lesson: [
          { say: "Put the Must Farm story together. A village is built over a slow river.", svg: bnStiltSVG("The village", 1), fact: "Must Farm dates to around 850 BC.", words: [["settlement", "a place where people live"]] },
          { say: "People spin and weave linen, make pots and use metal tools.", svg: tpCards("Skills", [["Linen", "Spinning, weaving"], ["Pots", "Many sizes"], ["Metal", "Axes, razors"]]), predict: P("What did they use for tools?", ["Metal such as sickles, axes and razors", "Plastic", "Only wood"], 0, "Finds included metal tools such as sickles, axes, gouges and razors."), fact: "Finds included pots, metal tools, fine flax linen textiles and glass beads.", words: [["linen", "cloth made from flax"]] },
          { say: "A necklace had beads from as far away as Denmark and Iran. People traded over long distances.", svg: tpCards("Far-off beads", [["Denmark", "North"], ["Iran", "Far east"], ["Must Farm", "Here"]]), predict: P("What do far-away beads show?", ["Long-distance contact", "That nobody traded", "That beads were made by robots"], 0, "All but one of the beads came from distant places."), fact: "A necklace had beads from as far away as Denmark and Iran.", words: [["trade", "to exchange goods"]] },
          { say: "Then the fire. The village collapsed into the river and was kept safe for almost 3,000 years.", svg: tpChain(["Village built", "Fire", "Collapse into the river", "Preserved"]), fact: "Charring plus waterlogging preserved the remains.", words: [["preserve", "to keep safe from decay"]] },
          { say: "So Must Farm shows a busy, connected, skilled community.", svg: tpChain(["Skilled makers", "Connected by trade", "A sudden end", "A frozen moment"]), fact: "The remains give a vivid picture of everyday life in the Bronze Age.", words: [["skilled", "good at doing something"]] }
        ],
        do: { engine: "explain", cfg: { title: "Join it up", hint: "Remember the finds and the fire.", cases: [
          { story: "What did Must Farm people make and own?", slots: [
            SL("They made cloth from...", "flax", [["cotton", "material-guess"], ["nylon", "material-guess"]], "Fine flax linen."),
            SL("They used metal tools such as...", "sickles and axes", [["laptops", "time-direction"], ["drills", "time-direction"]], "Metal tools were found."),
            SL("Their glass beads came from...", "distant places", [["next door only", "overclaim"], ["nowhere", "overclaim"]], "All but one were from far away."),
            SL("They also kept...", "small dogs", [["elephants", "material-guess"], ["dragons", "material-guess"]], "Several small dogs.")] },
          { story: "How do we know so much about Must Farm?", slots: [
            SL("A fire...", "burned and collapsed the village", [["built the village", "word-guess"], ["watered the village", "word-guess"]], "It destroyed the village."),
            SL("The houses fell into a...", "river", [["volcano", "place-swap"], ["road", "place-swap"]], "A shallow slow river."),
            SL("Silt and water kept the remains...", "intact", [["tiny", "word-guess"], ["secret", "word-guess"]], "Preserved."),
            SL("So the village is called the Pompeii of the...", "Fens", [["Alps", "place-swap"], ["Thames", "place-swap"]], "The Pompeii of the Fens.")] }
        ] } },
        quiz: [
          Q("What was the cloth made from?", "Flax, as linen", [["Plastic", "material-guess"], ["Nylon", "material-guess"]], "Fine flax linen.", "CAM-MUSTFARM"),
          Q("How many glass beads were found?", "49", [["4", "number-swap"], ["490", "number-swap"]], "49 glass beads.", "CAM-MUSTFARM"),
          Q("Where did most of the beads come from?", "Distant places", [["The next field", "overclaim"], ["The same village", "overclaim"]], "All but one were from distant places.", "CAM-MUSTFARM"),
          Q("Which pets were kept?", "Several small dogs", [["Pet crocodiles", "material-guess"], ["Pet horses only", "material-guess"]], "Small dogs.", "CAM-MUSTFARM"),
          Q("What did the glass beads show?", "Long-distance contact", [["That nobody left the village", "overclaim"], ["That glass grew on trees", "overclaim"]], "Distant places.", "CAM-MUSTFARM"),
          Q("What does the Must Farm name tell you about the place?", "It is in the Fens, in Cambridgeshire", [["It is in Cornwall", "place-swap"], ["It is in Wales", "place-swap"]], "Near Whittlesey.", "CAM-MUSTFARM", true)
        ]
      }
    ]
  });
})();
