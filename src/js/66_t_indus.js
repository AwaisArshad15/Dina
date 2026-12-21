// The Indus Valley civilisation (Mohenjo-daro and Harappa). Social studies, earliest civilisations. Status draft.

defTopic({
  id: "his-indus",
  subject: "social",
  year: 4,
  strand: "Earliest civilisations",
  title: "The Indus Valley",
  status: "draft",
  sources: [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: the Indus Valley is one of four depth-study options for the achievements of the earliest civilisations (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
    { id: "NG-INDUS", text: "National Geographic Education, Life in ancient cities: the Indus civilisation lay in what is now Pakistan and northwest India, along the flood plain of the Indus River; Harappa and Mohenjo-daro each held about 40,000 people; each city had a citadel on a mound and a lower town; the Great Bath and a granary stood on the citadel; the script has not been deciphered (checked 21 Dec 2026).", url: "https://www.nationalgeographic.org/article/life-ancient-cities/7th-grade" },
    { id: "EBSCO-INDUS", text: "EBSCO Research Starters, Indus Valley civilisation: cities were laid out on grids with drainage systems and uniform bricks; Mohenjo-daro and Harappa were trade hubs; the script on seals is undeciphered (checked 21 Dec 2026).", url: "https://www.ebsco.com/research-starters/history/indus-valley-civilization" },
    { id: "WHE-INDUS", text: "World History Encyclopedia, Indus Valley civilisation: the script is undeciphered, and Mohenjo-daro had a great public bath (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Indus_Valley_Civilization/" },
    { id: "IMSC-INDUS", text: "Institute of Mathematical Sciences, Harappa 100: pottery, seals, weights and bricks of the Indus cities were extraordinarily uniform (checked 21 Dec 2026).", url: "https://www.imsc.res.in/~indu/JM/2024/NovDec/Harappa100/indus_valley2.txt" }
,    { id: "UNESCO-138", text: "UNESCO World Heritage Centre, Moenjodaro: the Indus civilisation flourished between 2,500 and 1,500 BC in the Indus valley (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/138" }
  ],
  levels: [
    {
      n: 1, think: "place", skill: "place-and-cause",
      lesson: [
        { say: "You are in the Indus Valley, about 4,500 years ago. Look at the river. The great Indus River runs through what is now Pakistan and northwest India.", svg: indusMapSVG("The Indus River"),
          predict: P("Which river gave this civilisation its name?", ["The Indus", "The Nile", "The Thames"], 0, "The civilisation lay along the flood plain of the Indus River.") },
        { say: "Two big cities stood here, Harappa and Mohenjo-daro. Each held about 40,000 people.", svg: indusMapSVG("Harappa and Mohenjo-daro"),
          predict: P("About how many people lived in each big city?", ["About 40,000", "About 4", "About 4 million"], 0, "Harappa and Mohenjo-daro each held about 40,000 people.") },
        { say: "Cities beside a river can farm the flood plain and trade by boat. That is why great cities grew here.", svg: indusMapSVG("A river gives food and trade") },
        { say: "Here is the ribbon of time. Slide to Mohenjo-daro, about 4,500 years ago. It is as old as Giza.", draw: function (el) { return drawRibbon(el, { from: -3500, to: 2026, ids: ["mohenjo", "giza", "ur", "today"], focus: "mohenjo" }); } },
        { say: "So the chain is a river, a flood plain, farming and trade, and then cities.", svg: chainSVG(["A great river floods the plain", "Farmers grow food", "Traders carry goods", "Cities grow"]) }
      ],
      do: { engine: "explain", cfg: { title: "What happens next?", hint: "Think about the river and the cities.", cases: [
        { story: "Where was the Indus civilisation?", slots: [
          SL("It lay along the...", "Indus River", [["Nile River", "river-swap"], ["River Thames", "river-swap"]], "The civilisation was named after it."),
          SL("It was in what is now...", "Pakistan and northwest India", [["Iraq and Iran", "place-swap"], ["Mexico", "place-swap"]], "Look at the map."),
          SL("The two big cities were Harappa and...", "Mohenjo-daro", [["Ur", "place-swap"], ["Giza", "place-swap"]], "Another city of the Indus."),
          SL("Each big city held about...", "40,000 people", [["40 people", "scale-small"], ["4 million people", "scale-large"]], "A big ancient city.")] },
        { story: "How old were the cities?", slots: [
          SL("Mohenjo-daro was busy about...", "4,500 years ago", [["450 years ago", "time-scale-small"], ["45,000 years ago", "time-scale-large"]], "Look at the ribbon."),
          SL("Compared with the Giza pyramids it was...", "about the same age", [["much newer", "time-direction"], ["much older", "time-direction"]], "Both are on the ribbon around the same place."),
          SL("Compared with the Maya city it was...", "much older", [["much newer", "time-direction"], ["the same age", "time-direction"]], "The Maya city is about 1,100 years back."),
          SL("A river helped cities because it gave...", "farm land and trade routes", [["only snow", "cause-guess"], ["only sand", "cause-guess"]], "Think about food and boats.")] }
      ] } },
      quiz: [
        Q("Which river is the Indus civilisation named after?", "The Indus", [["The Nile", "river-swap"], ["The Thames", "river-swap"]], "It lay along the flood plain of the Indus River.", "NG-INDUS"),
        Q("Which two cities were the biggest?", "Harappa and Mohenjo-daro", [["Ur and Uruk", "place-swap"], ["Giza and Memphis", "place-swap"]], "Harappa and Mohenjo-daro each held about 40,000 people.", "NG-INDUS"),
        Q("In which modern countries was the Indus civilisation?", "Pakistan and India", [["Egypt and Libya", "place-swap"], ["Mexico and Peru", "place-swap"]], "It lay in what is now Pakistan and northwest India.", "NG-INDUS"),
        Q("About how many people lived in each big city?", "About 40,000", [["About 400", "scale-small"], ["About 4 million", "scale-large"]], "Each held about 40,000 people.", "NG-INDUS"),
        Q("Why did cities grow beside the river?", "The flood plain gave food and the river helped trade", [["It was cold and dry there", "cause-guess"], ["There were no farmers", "cause-guess"]], "Cities were trade hubs on a flood plain.", "EBSCO-INDUS")
      ]
    },
    {
      n: 2, think: "apply", skill: "planned-cities",
      lesson: [
        { say: "Look at an ordinary old town first. Streets twist and houses sit at all angles.", svg: indusCitySVG("tangled", "A town with no plan") },
        { say: "Now look at an Indus city. The streets were laid out on a grid. The bricks were all the same size.", svg: indusCitySVG("grid", "A planned grid"),
          predict: P("What was special about the layout of Indus cities?", ["Streets on a grid", "No streets at all", "One tall tower"], 0, "Cities were laid out on grids.") },
        { say: "There was more. The cities had drainage systems to carry waste water away.", svg: indusCitySVG("drains", "Drains under the streets"),
          predict: P("What did the drains do?", ["Carried waste water away", "Brought water to the fields", "Kept animals out"], 0, "The cities had drainage systems.") },
        { say: "Even the bricks, pottery and weights were very alike from city to city. That needed careful planning.", svg: indusCitySVG("grid", "The same size everywhere") }
      ],
      do: { engine: "sort", cfg: { title: "Planned city or not?", prompt: "Tap a clue. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap a clue first.", hint: "Planned cities had grids, drains and matching bricks.",
        bins: [{ id: "indus", label: "Indus city" }, { id: "not", label: "Not an Indus city" }],
        items: [{ id: "grid", label: "Streets on a grid", icon: "block", bin: "indus" }, { id: "drain", label: "Drains in the streets", icon: "waves", bin: "indus" }, { id: "brick", label: "Same-size bricks", icon: "home", bin: "indus" }, { id: "twist", label: "Twisting streets, no drains", icon: "paper", bin: "not" }] } },
      quiz: [
        Q("How were Indus cities laid out?", "On a grid", [["Round like a wheel", "layout-guess"], ["In no order at all", "layout-guess"]], "Cities were laid out on grids.", "EBSCO-INDUS"),
        Q("What did the drains do?", "Carried waste water away", [["Watered the crops", "use-guess"], ["Kept enemies out", "use-guess"]], "Cities had drainage systems.", "EBSCO-INDUS"),
        Q("What was special about the bricks?", "They were very uniform", [["They were made of gold", "material-guess"], ["Each was a different size", "material-guess"]], "Bricks were extraordinarily uniform.", "IMSC-INDUS"),
        Q("Planned cities show that the people...", "organised carefully", [["never met", "cause-guess"], ["had no leaders or rules at all", "cause-guess"]], "Grids, drains and uniform bricks suggest careful planning.", "EBSCO-INDUS"),
        Q("Which river did the Indus civilisation lie along?", "The Indus", [["The Nile", "river-swap"], ["The Thames", "river-swap"]], "The civilisation lay along the flood plain of the Indus.", "NG-INDUS", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "citadel-and-lower-town",
      lesson: [
        { say: "Each Indus city had two parts. The citadel stood on a high mound. The lower town spread out below.", svg: citadelSVG() },
        { say: "On the citadel stood the Great Bath and a granary, which is a store for grain.", svg: citadelSVG("citadel"),
          predict: P("What was a granary for?", ["Storing grain", "Washing in", "Fighting"], 0, "A granary stored grain for the city.") },
        { say: "The lower town was where families lived and worked in rows of brick houses.", svg: citadelSVG("lower"),
          predict: P("Where did most families live?", ["In the lower town", "On the citadel", "In the desert"], 0, "The lower town was where people lived.") },
        { say: "The Great Bath was a large public bath, a place used by the community.", svg: citadelSVG("citadel") }
      ],
      do: { engine: "predict", cfg: { title: "Predict the place", beats: [
        { say: "A city has a high mound in the middle.", svg: citadelSVG(), reveal: citadelSVG("citadel"), predict: P("What is the high mound called?", ["The citadel", "The harbour", "The pyramid"], 0, "The high mound is the citadel.") },
        { say: "A big building stores the harvest.", svg: citadelSVG(), reveal: citadelSVG("citadel"), predict: P("What is it called?", ["A granary", "A tower", "A school"], 0, "The granary stored grain.") },
        { say: "Where do most of the 40,000 people live?", svg: citadelSVG(), reveal: citadelSVG("lower"), predict: P("Which part is it?", ["The lower town", "The citadel", "The river"], 0, "Families lived in the lower town.") }
      ] } },
      quiz: [
        Q("What stood on a high mound in each Indus city?", "The citadel", [["The lower town", "part-swap"], ["The harbour", "word-guess"]], "Each city had a citadel on a mound.", "NG-INDUS"),
        Q("What was found on the citadel?", "The Great Bath and a granary", [["Pyramids", "place-swap"], ["Ziggurats", "place-swap"]], "The Great Bath and granary stood on the citadel.", "NG-INDUS"),
        Q("What was a granary for?", "Storing grain", [["Washing", "use-guess"], ["Praying", "use-guess"]], "It stored grain.", "NG-INDUS"),
        Q("Where did families live?", "In the lower town", [["On the citadel", "part-swap"], ["In tents beside the river only", "word-guess"]], "The lower town was the living area.", "NG-INDUS"),
        Q("How were Indus streets laid out?", "On a grid", [["Round like a wheel", "layout-guess"], ["In no order at all", "layout-guess"]], "Cities were laid out on grids.", "EBSCO-INDUS", true)
      ]
    },
    {
      n: 4, think: "evidence", skill: "weigh-evidence",
      lesson: [
        { say: "Historians read old writing. But Indus writing has a mystery. Look at this seal. It has pictures and signs.", svg: sealSVG("An Indus seal") },
        { say: "Nobody has deciphered the Indus script. So we cannot read what the seals say.", svg: sealSVG("Signs nobody can read yet"),
          predict: P("Can we read the Indus script today?", ["No, it is undeciphered", "Yes, fully", "Yes, in Sumerian"], 0, "The script has not been deciphered.") },
        { say: "So what do we know? We know about bricks, drains and weights, because we can dig them up.", svg: indusCitySVG("drains", "What we can dig up"),
          predict: P("Which claim is the most careful?", ["We know their cities from digging, but not what the script says", "We know every story they told", "We know nothing about them"], 0, "Archaeology shows cities. The writing is unread.") },
        { say: "Good historians say what the evidence shows, and say what we do not know.", svg: sealSVG("Say what we do not know") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Aisha says: We can read all the Indus writing.", "Is Aisha right?", "No. The script is undeciphered", [["Yes. It was read long ago", "overclaim"], ["Yes. It is the same as English", "overclaim"]], "The Indus script has not been deciphered.", "WHE-INDUS"),
        CL("Ben says: Indus cities had planned streets and drains.", "Is Ben right?", "Yes. Archaeologists found grids and drains", [["No. The streets were random", "layout-guess"], ["No. They had no buildings", "layout-guess"]], "Cities were laid out on grids with drainage systems.", "EBSCO-INDUS"),
        CL("Cara says: The Indus people wrote in Sumerian.", "Is Cara right?", "No. Their script is their own and undeciphered", [["Yes. It was Sumerian", "overclaim"], ["Yes. It was Latin", "overclaim"]], "The script on seals is undeciphered.", "EBSCO-INDUS")
      ] } },
      quiz: [
        Q("What does undeciphered mean?", "We cannot read it yet", [["It is very old", "word-guess"], ["It is made of clay", "word-guess"]], "The Indus script has not been read.", "WHE-INDUS"),
        Q("What can archaeologists tell from digging?", "How the cities were planned", [["Every story told", "overclaim"], ["Nothing at all", "overclaim"]], "Grids, drains and bricks survive.", "EBSCO-INDUS"),
        Q("Where is the script found?", "On seals", [["On paper scrolls", "material-guess"], ["On the pyramids", "material-guess"]], "Seals show the undeciphered script.", "EBSCO-INDUS"),
        Q("What is a careful historian's claim?", "We know about the cities but cannot read the script", [["We know all of it", "overclaim"], ["We know nothing", "overclaim"]], "State what the evidence shows.", "WHE-INDUS"),
        Q("What was a granary for?", "Storing grain", [["Washing", "use-guess"], ["Praying", "use-guess"]], "It stored grain.", "NG-INDUS", true)
      ]
    },
    {
      n: 5, think: "connect", skill: "system-of-city",
      lesson: [
        { say: "Now put it together. A river feeds farmers. Traders carry goods along it. Cities grow, and need plans.", svg: indusMapSVG("River, farms, trade") },
        { say: "Planned streets, drains and uniform bricks help big cities stay clean and orderly.", svg: indusCitySVG("drains", "A planned city") },
        { say: "Seals and weights were useful for trade, although the writing is unread.", svg: sealSVG("Seals") },
        { say: "So the story joins up.", svg: chainSVG(["A river and a flood plain", "Farming and trade", "Planned cities with drains", "Seals and weights, and unread writing"]) }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Think about the river, the plan, and the mystery.", cases: [
        { story: "How did an Indus city work?", slots: [
          SL("The city grew beside...", "the Indus River", [["the sea only", "place-swap"], ["a mountain top", "place-swap"]], "It had a flood plain."),
          SL("Streets were laid out on a...", "grid", [["circle", "layout-guess"], ["spiral", "layout-guess"]], "Careful planning."),
          SL("Waste water went through...", "drains", [["canals to farms", "use-guess"], ["the citadel", "use-guess"]], "Underground channels."),
          SL("Bricks were all...", "the same size", [["different sizes", "material-guess"], ["made of gold", "material-guess"]], "Uniform.")] },
        { story: "What do we know?", slots: [
          SL("The script on seals is...", "undeciphered", [["fully read", "overclaim"], ["English", "overclaim"]], "Nobody has read it."),
          SL("Harappa and Mohenjo-daro were...", "big cities", [["small farms", "scale-small"], ["islands", "word-guess"]], "About 40,000 people each."),
          SL("Their time was about...", "4,500 years ago", [["450 years ago", "time-scale-small"], ["45,000 years ago", "time-scale-large"]], "Look at the ribbon."),
          SL("Cities had a citadel and a...", "lower town", [["moat", "part-swap"], ["pyramid", "part-swap"]], "Two parts.")] }
      ] } },
      quiz: [
        Q("What helped Indus cities grow?", "A river, farming and trade", [["Only mountains", "cause-guess"], ["Only snow", "cause-guess"]], "The cities were trade hubs on a flood plain.", "EBSCO-INDUS"),
        Q("What do planned streets and drains show?", "Careful organisation", [["Chaos", "cause-guess"], ["No people lived there", "cause-guess"]], "Cities had grids and drainage systems.", "EBSCO-INDUS"),
        Q("What is the mystery of the Indus?", "Nobody can read the script", [["Nobody knows where it was", "overclaim"], ["It never existed", "overclaim"]], "The script is undeciphered.", "WHE-INDUS"),
        Q("What stood on the citadel?", "The Great Bath and a granary", [["Pyramids", "place-swap"], ["Ziggurats", "place-swap"]], "The Great Bath and granary stood on the citadel.", "NG-INDUS", true),
        Q("About how old are the big Indus cities?", "About 4,500 years", [["About 450 years", "time-scale-small"], ["About 45,000 years", "time-scale-large"]], "They flourished about 4,500 years ago.", "NG-INDUS", true)
      ]
    }
  ]
});
