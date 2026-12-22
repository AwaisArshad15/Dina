// The Shang dynasty (Anyang). Social studies, earliest civilisations. Status draft.

defTopic({
  id: "his-shang",
  subject: "social",
  year: 4,
  strand: "Earliest civilisations",
  title: "Shang China",
  status: "draft",
  sources: [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: the Shang Dynasty of Ancient China is one of four depth-study options for the achievements of the earliest civilisations (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
    { id: "SPICE-SHANG", text: "Stanford SPICE, The Shang Dynasty 1600 to 1050 BCE: the Yellow River valley was the birthplace of Chinese civilisation; the Shang core lay in northern Henan; its main contributions were writing, a stratified government, bronze technology and chariots with bronze weapons; oracle bone inscriptions are the oldest known Chinese writing; before the oracle bones were found there was no firm proof that the Shang existed (checked 21 Dec 2026).", url: "https://fsi.stanford.edu/docs/the_shang_dynasty_1600_to_1050_bce" },
    { id: "HIST-SHANG", text: "History.com, Everyday objects of the Shang dynasty: the Shang is the earliest Chinese dynasty with solid archaeological evidence; oracle bones were made from cow shoulder blades and turtle shells; farmers dug up bone fragments and sold them to apothecaries as medicine; the bones were used in divination (checked 21 Dec 2026).", url: "https://www.history.com/articles/everyday-objects-shang-dynasty" },
    { id: "SMART-SHANG", text: "Smarthistory, Shang dynasty introduction: the dynasty was established around 1600 BCE in north China along the Yellow River under the Shang royal family (checked 21 Dec 2026).", url: "https://smarthistory.org/shang-dynasty-introduction" },    { id: "ART-ORACLE", text: "Google Arts and Culture, Oracle bones: a question was put to an ancestor by applying a hot poker to the bone to make it crack; a specialist, usually a king or a member of the ruling family, read the cracks; the question and result were written on the bone; a vast library of bones was found near Anyang in Henan (checked 21 Dec 2026).", url: "https://artsandculture.google.com/asset/fragment-of-oracle-bone/nQGvOTTM1I8Hjg" },
    { id: "FIVE-SHANG", text: "Metropolitan Museum of Art, Shang and Zhou Dynasties: The Bronze Age of China: bronze, an alloy of copper and tin, was used to make weapons, parts of chariots and ritual vessels; the earliest Chinese bronzes were made by piece-mold casting (checked 22 Dec 2026).", url: "https://www.metmuseum.org/essays/shang-and-zhou-dynasties-the-bronze-age-of-china" },
    { id: "UCSD-BRONZE", text: "Metropolitan Museum of Art, Shang and Zhou Dynasties: most of the objects used in early rituals were made in bronze, and ritual carried an important social function, which helped hold society together and later supported statecraft (checked 22 Dec 2026).", url: "https://www.metmuseum.org/essays/shang-and-zhou-dynasties-the-bronze-age-of-china" }
  ],
  levels: [
    {
      n: 1, think: "place", skill: "place-and-cause",
      lesson: [
        { say: "You are in China, about 3,200 years ago, in the time of the Shang dynasty. Look at the great Yellow River.", svg: yellowRiverSVG("The Yellow River"),
          predict: P("Which river was the birthplace of Chinese civilisation?", ["The Yellow River", "The Nile", "The Tigris"], 0, "The Yellow River valley was the birthplace of Chinese civilisation.") },
        { say: "The Shang family ruled the north of China along the Yellow River. Their core lay in Henan, around a city called Anyang.", svg: yellowRiverSVG("The Shang core") },
        { say: "The Shang began around 1600 BC. That is later than Giza, but much older than the Maya.", draw: function (el) { return drawRibbon(el, { from: -3500, to: 2026, ids: ["giza", "ur", "anyang", "chichen", "today"], focus: "anyang" }); } },
        { say: "The Shang are the earliest Chinese dynasty with solid archaeological evidence.", svg: digSVG("Earliest with solid evidence") },
        { say: "So the chain is a river valley, farming, a ruling family, and a dynasty.", svg: chainSVG(["A great river valley", "Farming grows", "A royal family rules", "A dynasty begins"]) }
      ],
      do: { engine: "explain", cfg: { title: "What happens next?", hint: "Think about the river and the rulers.", cases: [
        { story: "Where and when were the Shang?", slots: [
          SL("The Shang lived along the...", "Yellow River", [["Nile", "river-swap"], ["Thames", "river-swap"]], "Look at the map."),
          SL("They lived in what is now...", "China", [["Iraq", "place-swap"], ["Mexico", "place-swap"]], "East Asia."),
          SL("The Shang began about...", "1600 BC", [["600 BC", "time-scale-small"], ["16,000 BC", "time-scale-large"]], "Look at the ribbon."),
          SL("Compared with the Maya, the Shang are...", "much older", [["much newer", "time-direction"], ["the same age", "time-direction"]], "The Maya are about 1,100 years ago.")] },
        { story: "What was the Shang?", slots: [
          SL("The Shang was a...", "dynasty", [["sea", "word-guess"], ["mountain", "word-guess"]], "A ruling family."),
          SL("It is the earliest Chinese dynasty with...", "solid evidence", [["no evidence", "overclaim"], ["only legends", "overclaim"]], "Archaeologists found proof."),
          SL("A famous Shang city was...", "Anyang", [["Giza", "place-swap"], ["Ur", "place-swap"]], "In Henan."),
          SL("The royal family was called the...", "Shang", [["Ming", "ruler-mix"], ["Maya", "ruler-mix"]], "The dynasty took this name.")] }
      ] } },
      quiz: [
        Q("Which river was the birthplace of Chinese civilisation?", "The Yellow River", [["The Nile", "river-swap"], ["The Tigris", "river-swap"]], "The Yellow River valley was the birthplace.", "SPICE-SHANG"),
        Q("In which modern country were the Shang?", "China", [["Iraq", "place-swap"], ["Mexico", "place-swap"]], "The Shang ruled northern China.", "SMART-SHANG"),
        Q("About when did the Shang begin?", "About 1600 BC", [["About 600 BC", "time-scale-small"], ["About 16,000 BC", "time-scale-large"]], "The dynasty began around 1600 BCE.", "SMART-SHANG"),
        Q("What was the Shang?", "The earliest Chinese dynasty with solid evidence", [["A river", "word-guess"], ["A city of the Maya", "place-swap"]], "It is the earliest with solid archaeological evidence.", "HIST-SHANG"),
        Q("Where was the Shang core?", "Northern Henan", [["Southern Egypt", "place-swap"], ["Northern Mexico", "place-swap"]], "The core lay in northern Henan.", "SPICE-SHANG")
      ]
    },
    {
      n: 2, think: "apply", skill: "oracle-bones",
      lesson: [
        { say: "The Shang kings wanted to ask their ancestors questions. They used animal bones and turtle shells. This is called divination.", svg: oracleBoneSVG("plain", "A turtle shell") },
        { say: "A hot poker was pushed against the bone until it cracked. The king or a ruling-family member read the cracks. The question and the result were written on the bone.", svg: oracleBoneSVG("cracks", "Cracks to read"),
          predict: P("What were oracle bones used for?", ["Asking questions of ancestors", "Cooking soup", "Building walls"], 0, "The bones were used in divination.") },
        { say: "These carved marks are the oldest known Chinese writing.", svg: oracleBoneSVG("writing", "The oldest Chinese writing"),
          predict: P("What do the carvings tell us about the Shang?", ["That they had writing", "That they had no writing", "That they lived in the sea"], 0, "Oracle bone inscriptions are the oldest known Chinese writing.") },
        { say: "Oracle bones came from cow shoulder blades and turtle shells.", svg: oracleBoneSVG("writing", "Cow and turtle bones") }
      ],
      do: { engine: "sort", cfg: { title: "Oracle bone or not?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Oracle bones were cow bones and turtle shells.",
        bins: [{ id: "oracle", label: "Used for oracle bones" }, { id: "not", label: "Not used" }],
        items: [{ id: "turtle", label: "Turtle shell", icon: "turtle", bin: "oracle" }, { id: "bone", label: "Cow shoulder blade", icon: "bone", bin: "oracle" }, { id: "paper", label: "Paper", icon: "paper", bin: "not" }, { id: "pen", label: "Ink pen", icon: "pen", bin: "not" }] } },
      quiz: [
        Q("What are oracle bones?", "Bones and shells used to ask ancestors questions", [["Toys for children", "use-guess"], ["Tools for farming", "use-guess"]], "They were used in divination.", "HIST-SHANG"),
        Q("Which two materials were used?", "Cow shoulder blades and turtle shells", [["Gold and silver", "material-guess"], ["Wood and cotton", "material-guess"]], "Oracle bones were made from these.", "HIST-SHANG"),
        Q("What is special about the carvings?", "They are the oldest known Chinese writing", [["They are modern", "time-direction"], ["They are Egyptian", "place-swap"]], "Oracle bone inscriptions are the oldest known Chinese writing.", "SPICE-SHANG"),
        Q("How were answers found?", "By reading cracks made with a hot poker", [["By reading the stars only", "use-guess"], ["By throwing dice", "use-guess"]], "A hot poker made the bone crack, and a specialist read the cracks.", "ART-ORACLE"),
        Q("Which river was the birthplace of Chinese civilisation?", "The Yellow River", [["The Nile", "river-swap"], ["The Tigris", "river-swap"]], "The Yellow River valley was the birthplace.", "SPICE-SHANG", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "bronze-and-power",
      lesson: [
        { say: "The Shang were skilled with bronze. Bronze is a metal made by mixing copper with tin.", svg: bronzeSVG("A bronze vessel") },
        { say: "They cast bronze into vessels, and also weapons. They used chariots with bronze weapons.", svg: chariotSVG("Chariots and weapons"),
          predict: P("What did the Shang make from bronze?", ["Vessels and weapons", "Paper", "Glass"], 0, "Bronze technology and weapons were Shang contributions.") },
        { say: "Bronze made the objects used in rituals, and rituals helped hold society together.", svg: bronzeSVG("Bronze meant power"),
          predict: P("Why did bronze matter in Shang society?", ["It made the objects used in rituals", "It grew on trees", "Everyone had it"], 0, "Most early ritual objects were bronze.") },
        { say: "The Shang had a stratified government, with a king at the top and others below.", svg: personRowSVG("Ranks in society", ["King", "Officials", "Farmers"]) }
      ],
      do: { engine: "predict", cfg: { title: "Predict the Shang", beats: [
        { say: "A Shang king wants something made of bronze.", svg: bronzeSVG("A bronze vessel"), reveal: bronzeSVG("Cast in bronze"), predict: P("What metal is bronze made from?", ["Copper and tin", "Gold and silver", "Iron and wood"], 0, "Bronze is an alloy of copper and tin.") },
        { say: "A Shang army rides out.", svg: personRowSVG("The army", ["King", "Soldiers", "Farmers"]), reveal: personRowSVG("Chariots and weapons", ["King", "Soldiers", "Farmers"]), predict: P("What did Shang armies use?", ["Chariots and bronze weapons", "Aeroplanes", "Plastic shields"], 0, "Chariots and bronze weapons were Shang contributions.") },
        { say: "Who sits at the top?", svg: personRowSVG("Ranks", ["King", "Officials", "Farmers"]), reveal: personRowSVG("The king ruled", ["King", "Officials", "Farmers"]), predict: P("Who ruled the Shang?", ["The king", "The farmers", "Nobody"], 0, "A royal family ruled the Shang.") }
      ] } },
      quiz: [
        Q("What is bronze made from?", "Copper and tin", [["Gold and silver", "material-guess"], ["Iron and wood", "material-guess"]], "Bronze is a mix of copper and tin.", "FIVE-SHANG"),
        Q("What did the Shang use in war?", "Chariots and bronze weapons", [["Guns", "time-direction"], ["Tanks", "time-direction"]], "Chariots and bronze weapons were Shang contributions.", "SPICE-SHANG"),
        Q("What does stratified mean?", "Arranged in layers or ranks", [["All the same", "word-guess"], ["Made of clay", "word-guess"]], "Government had ranks, with a king at the top.", "SPICE-SHANG"),
        Q("Who ruled the Shang?", "A royal family", [["A president", "ruler-mix"], ["A pharaoh", "ruler-mix"]], "The dynasty was ruled by the Shang royal family.", "SMART-SHANG"),
        Q("What are oracle bones used for?", "Asking ancestors questions", [["Cooking", "use-guess"], ["Building", "use-guess"]], "They were used in divination.", "HIST-SHANG", true)
      ]
    },
    {
      n: 4, think: "evidence", skill: "weigh-evidence",
      lesson: [
        { say: "Here is a mystery. For a long time nobody had firm proof that the Shang were real. Then oracle bones were found.", svg: oracleBoneSVG("writing", "Proof from bones") },
        { say: "Farmers dug up bone fragments and sold them to apothecaries as medicine. Scholars later noticed the writing on them.", svg: digSVG("Bones sold as medicine"),
          predict: P("What happened to many bones at first?", ["They were sold as medicine", "They were thrown into the sea", "They were put in a museum at once"], 0, "Farmers sold fragments to apothecaries as medicine.") },
        { say: "Once scholars read the writing, it showed the Shang were real.", svg: oracleBoneSVG("writing", "Writing as evidence"),
          predict: P("What did the bones give historians?", ["Evidence that the Shang existed", "A map of Mexico", "Nothing"], 0, "Before the bones were found there was no firm proof the Shang existed.") },
        { say: "So one find can change what we know.", svg: oracleBoneSVG("writing", "One find, big change") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Dev says: Nobody ever had any evidence of the Shang.", "Is Dev right?", "No. Oracle bones now give strong evidence", [["Yes. There is none", "overclaim"], ["Yes. It is only a legend", "overclaim"]], "The Shang are the earliest Chinese dynasty with solid archaeological evidence.", "HIST-SHANG"),
        CL("Emma says: Oracle bones are the oldest known Chinese writing.", "Is Emma right?", "Yes. The inscriptions are the oldest known", [["No. They are modern", "time-direction"], ["No. They are Egyptian", "place-swap"]], "Oracle bone inscriptions are the oldest known Chinese writing.", "SPICE-SHANG"),
        CL("Finn says: Oracle bones were always kept safe in museums.", "Is Finn right?", "No. Many were sold as medicine at first", [["Yes. They were always in museums", "overclaim"], ["Yes. They were never lost", "overclaim"]], "Farmers sold bone fragments to apothecaries.", "HIST-SHANG")
      ] } },
      quiz: [
        Q("What gave firm proof that the Shang existed?", "Oracle bones", [["A pyramid", "place-swap"], ["A ziggurat", "place-swap"]], "Before the bones were found there was no firm proof.", "SPICE-SHANG"),
        Q("What was done with many bone fragments at first?", "They were sold as medicine", [["They were thrown away at sea", "overclaim"], ["They were sold as toys", "overclaim"]], "Farmers sold them to apothecaries.", "HIST-SHANG"),
        Q("What does the writing on the bones show?", "The Shang were real and could write", [["Nothing at all", "overclaim"], ["That they lived in Egypt", "place-swap"]], "Oracle bone inscriptions are Chinese writing.", "SPICE-SHANG"),
        Q("What does good evidence do?", "Helps us check claims", [["Makes claims true", "overclaim"], ["Hides the past", "overclaim"]], "Historians use evidence.", "SPICE-SHANG"),
        Q("What is bronze made from?", "Copper and tin", [["Gold and silver", "material-guess"], ["Iron and wood", "material-guess"]], "Bronze mixes copper with tin.", "FIVE-SHANG", true)
      ]
    },
    {
      n: 5, think: "connect", skill: "system-of-dynasty",
      lesson: [
        { say: "Now join it up. A river valley feeds farmers. A royal family rules. Bronze shows its power.", svg: yellowRiverSVG("River, rulers, bronze") },
        { say: "The king asks the ancestors questions on oracle bones. The carvings are the oldest known Chinese writing.", svg: oracleBoneSVG("writing", "Oracle bones") },
        { say: "Rulers had bronze, chariots and weapons.", svg: chariotSVG("Bronze power") },
        { say: "So the story joins up.", svg: chainSVG(["A great river valley", "A royal family and ranks", "Bronze and chariots", "Oracle bones and writing"]) }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Think about the river, bronze, and oracle bones.", cases: [
        { story: "How did the Shang work?", slots: [
          SL("The Shang lived beside the...", "Yellow River", [["Nile", "river-swap"], ["Thames", "river-swap"]], "Henan."),
          SL("Government had...", "ranks, with a king on top", [["no leaders", "overclaim"], ["only farmers", "overclaim"]], "A stratified government."),
          SL("Weapons were made of...", "bronze", [["plastic", "material-guess"], ["paper", "material-guess"]], "A metal."),
          SL("Soldiers used...", "chariots", [["aeroplanes", "time-direction"], ["tanks", "time-direction"]], "Pulled by horses.")] },
        { story: "How do we know?", slots: [
          SL("The king asked questions using...", "oracle bones", [["tablets of clay", "material-guess"], ["paper scrolls", "material-guess"]], "Heated and cracked."),
          SL("The carvings are the oldest known...", "Chinese writing", [["English writing", "overclaim"], ["Sumerian writing", "overclaim"]], "Found on bones."),
          SL("They proved the Shang were...", "real", [["a legend only", "overclaim"], ["from Mexico", "place-swap"]], "Historians had no firm proof before."),
          SL("The bones came from cows and...", "turtles", [["horses", "word-guess"], ["fish", "word-guess"]], "Shoulder blades and shells.")] }
      ] } },
      quiz: [
        Q("Which ranks did Shang government have?", "A king at the top with others below", [["No ranks at all", "overclaim"], ["Only farmers", "overclaim"]], "Government was stratified.", "SPICE-SHANG"),
        Q("What are the oldest known Chinese writings?", "Oracle bone inscriptions", [["Newspapers", "time-direction"], ["Clay tablets", "material-guess"]], "Oracle bone inscriptions are the oldest known Chinese writing.", "SPICE-SHANG"),
        Q("Which materials were oracle bones made from?", "Cow shoulder blades and turtle shells", [["Gold and wood", "material-guess"], ["Paper and clay", "material-guess"]], "Those were the materials.", "HIST-SHANG"),
        Q("Where was the Shang core?", "Northern Henan", [["Southern Egypt", "place-swap"], ["Northern Mexico", "place-swap"]], "The core lay in northern Henan.", "SPICE-SHANG", true),
        Q("What is bronze made from?", "Copper and tin", [["Gold and silver", "material-guess"], ["Iron and wood", "material-guess"]], "Bronze mixes copper with tin.", "FIVE-SHANG", true)
      ]
    }
  ]
});
