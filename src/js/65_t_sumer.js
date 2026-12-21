// Ancient Sumer (Ur). Social studies, earliest civilisations. Status draft.

defTopic({
  id: "his-sumer",
  subject: "social",
  year: 4,
  strand: "Earliest civilisations",
  title: "Ancient Sumer",
  status: "draft",
  sources: [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: the achievements of the earliest civilisations, with Ancient Sumer as one of four depth-study options (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
    { id: "NG-SUMER", text: "National Geographic, The invention of Sumer: writing, laws, cities and science came from Sumer, the land between the Tigris and Euphrates rivers, some 5,000 years ago; the Sumerians built an irrigation system of canals (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/premium/article/invention-sumer-cradle-civilization-tigris-euphrates" },
    { id: "USH-SUMER", text: "ushistory.org, Life in Sumer: city-states on the flood plains of the Tigris and Euphrates in what is now Iraq; priest-kings organised farmers to build irrigation canals and dams, giving a surplus of barley and dates; writing on clay tablets with a reed pen called a stylus; officials and merchants needed writing to record transactions; barley paid workers building canals, walls and ziggurats (checked 21 Dec 2026).", url: "https://www.ushistory.org/civ/4a.asp" },
    { id: "HIST-SUMER", text: "History.com, Sumer: city-states included Eridu, Nippur, Lagash, Kish, Ur and Uruk, each surrounded by a wall (checked 21 Dec 2026).", url: "https://www.history.com/topics/ancient-history/sumer" },
    { id: "LUMEN-SUMER", text: "Lumen Learning, Life in Sumer: Mesopotamia is a Greek word meaning between two rivers (checked 21 Dec 2026).", url: "https://courses.lumenlearning.com/worldhistory/chapter/4a-life-in-sumer/" },
    { id: "MET-UR", text: "Metropolitan Museum of Art, Ur: the Ziggurat: around 2100 BC Ur-Nammu of Ur built many temples including ziggurats; the upper stages had not survived, so Woolley reconstructed the building using ancient descriptions and representations (checked 21 Dec 2026).", url: "https://www.metmuseum.org/essays/ur-the-ziggurat" },
    { id: "LUMEN-ZIG", text: "Lumen Learning, Ziggurat of Ur: built around 2100 BCE by King Ur-Nammu for the moon goddess Nanna; its core is mud brick covered with baked bricks laid with bitumen (checked 21 Dec 2026).", url: "https://courses.lumenlearning.com/atd-herkimer-arthistory1/chapter/ziggurat-of-ur/" },
    { id: "WHE-ZIG", text: "World History Encyclopedia, Ziggurat: a stepped structure with a flat platform on top for a temple, the home of the city's god; priests worshipped there (checked 21 Dec 2026).", url: "https://worldhistory.org/ziggurat" }
  ],
  levels: [
    {
      n: 1, think: "place", skill: "place-and-cause",
      lesson: [
        { say: "Welcome to Sumer, about 4,100 years ago. Look down at the land. Two rivers run side by side, the Tigris and the Euphrates. The word Mesopotamia means the land between two rivers.", svg: twoRiversSVG("Between two rivers"),
          predict: P("What does Mesopotamia mean?", ["The land between two rivers", "The land of the sea", "The big desert"], 0, "Mesopotamia is a Greek word that means between two rivers.") },
        { say: "Here dry fields lie beside the river. The farmers needed water for crops.", svg: canalsSVG(false, "Dry fields"), reveal: canalsSVG(true, "Canals bring water"),
          predict: P("What did Sumerian farmers dig to bring river water to their fields?", ["Canals", "Tunnels under the desert", "Wells in the sea"], 0, "The Sumerians dug a network of canals to carry river water to their fields.") },
        { say: "With water the desert bloomed. Farmers grew barley, dates and other crops, and had a surplus left over. Cities grew from that wealth.", svg: canalsSVG(true, "Barley and dates") },
        { say: "Here is the ribbon of time. Slide back to Ur, about 4,100 years ago. Press See it all to compare it with Giza and the Maya.", draw: function (el) { return drawRibbon(el, { from: -3500, to: 2026, ids: ["ur", "giza", "chichen", "today"], focus: "ur" }); } },
        { say: "So remember the chain. Two rivers feed the land. Farmers dig canals. Crops grow well. Cities can grow.", svg: chainSVG(["Two rivers feed the land", "Farmers dig canals", "Barley and dates grow", "Cities can grow"]) }
      ],
      do: { engine: "explain", cfg: { title: "What happens next?", hint: "Think about the two rivers and the canals.", cases: [
        { story: "How did the two rivers help Sumer?", slots: [
          SL("Sumer lay between two rivers called the...", "Tigris and Euphrates", [["Nile and Indus", "river-swap"], ["Thames and Severn", "river-swap"]], "The word Mesopotamia means between two rivers."),
          SL("To water dry fields, farmers dug...", "canals", [["tunnels", "word-guess"], ["mountains", "word-guess"]], "Channels carried the river water."),
          SL("With water, the fields grew crops such as...", "barley and dates", [["maize and beans", "crop-mix"], ["rice and tea", "crop-mix"]], "Think about the Sumerian farm."),
          SL("So cities grew up...", "beside the rivers", [["far out in the desert", "desert-living"], ["on the sea", "desert-living"]], "Where was the water and food?")] },
        { story: "Where and when was Sumer?", slots: [
          SL("Sumer lies in what is now...", "Iraq", [["Egypt", "place-swap"], ["Mexico", "place-swap"]], "Between the Tigris and Euphrates."),
          SL("Mesopotamia means...", "between two rivers", [["beside the sea", "name-guess"], ["land of kings", "name-guess"]], "Look at the map."),
          SL("The great ziggurat of Ur was built about...", "4,100 years ago", [["1,100 years ago", "time-scale-small"], ["41,000 years ago", "time-scale-large"]], "Look at the ribbon of time."),
          SL("Compared with the Maya city, Ur is...", "much older", [["much newer", "time-direction"], ["the same age", "time-direction"]], "The Maya city is about 1,100 years back.")] }
      ] } },
      quiz: [
        Q("What does the word Mesopotamia mean?", "Between two rivers", [["Beside the sea", "name-guess"], ["Land of kings", "name-guess"]], "Mesopotamia is a Greek word meaning between two rivers.", "LUMEN-SUMER"),
        Q("Which two rivers flow through Sumer?", "The Tigris and the Euphrates", [["The Nile and the Indus", "river-swap"], ["The Thames and the Severn", "river-swap"]], "Sumer lay between the Tigris and Euphrates rivers.", "NG-SUMER"),
        Q("What did Sumerian farmers dig to carry water to their fields?", "Canals", [["Tunnels", "word-guess"], ["Pyramids", "word-guess"]], "They built an irrigation system of canals and dams.", "USH-SUMER"),
        Q("Which crops did Sumerian farmers grow?", "Barley and dates", [["Maize and beans", "crop-mix"], ["Rice and tea", "crop-mix"]], "Irrigation gave a surplus of barley, dates and other crops.", "USH-SUMER"),
        Q("In which modern country was Sumer?", "Iraq", [["Egypt", "place-swap"], ["Mexico", "place-swap"]], "Sumer's city-states stood in what is now Iraq.", "USH-SUMER")
      ]
    },
    {
      n: 2, think: "apply", skill: "writing-tools",
      lesson: [
        { say: "Sumerian officials and merchants needed to keep records of what was bought and sold. So the Sumerians developed a writing system. First came number marks and simple pictures. A picture of the sun could stand for the sun.", svg: tabletSVG("pictures", "Early picture signs") },
        { say: "Later the signs became wedge-shaped marks. They pressed a reed pen, called a stylus, into soft clay. We call this writing cuneiform.", svg: tabletSVG("wedges", "Wedge-shaped marks"),
          predict: P("What did Sumerian scribes write with?", ["A reed stylus pressed into clay", "A pencil on paper", "A feather and ink"], 0, "Scribes pressed a reed stylus into soft clay tablets.") },
        { say: "The clay dried hard, so the writing could last. Why write things down at all?", svg: tabletSVG("wedges", "A clay tablet"),
          predict: P("Why did officials and merchants need writing?", ["To record what was bought, sold and owed", "To send messages by phone", "To make music"], 0, "As trade and government grew, officials and merchants needed to record transactions.") },
        { say: "Writing is one of the most important Sumerian achievements.", svg: tabletSVG("wedges", "Writing begins in Sumer") }
      ],
      do: { engine: "sort", cfg: { title: "Scribe's kit", prompt: "Tap an item. Then tap who used it.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think about what was around 4,000 years ago in Sumer.",
        bins: [{ id: "used", label: "Sumerian scribes used it" }, { id: "not", label: "They did not use it" }],
        items: [{ id: "tab", label: "Clay tablet", icon: "tablet", bin: "used" }, { id: "sty", label: "Reed stylus", icon: "stylus", bin: "used" }, { id: "pap", label: "Paper", icon: "paper", bin: "not" }, { id: "pen", label: "Ink pen", icon: "pen", bin: "not" }] } },
      quiz: [
        Q("What was the Sumerian writing tool called?", "A stylus, made from a reed", [["A quill, made from a feather", "tool-guess"], ["A brush, made from wool", "tool-guess"]], "Sumerians used a reed pen called a stylus.", "USH-SUMER"),
        Q("What did the Sumerians write on?", "Clay tablets", [["Paper", "material-guess"], ["Pieces of cloth", "material-guess"]], "They wrote on clay tablets that dried hard.", "USH-SUMER"),
        Q("Why did officials and merchants need writing?", "To record what was bought, sold and owed", [["To play games", "use-guess"], ["To send emails", "use-guess"]], "As government and trade grew, they needed to record transactions.", "USH-SUMER"),
        Q("How did Sumerian writing begin?", "With number marks and simple pictures", [["With a modern alphabet", "writing-mix"], ["With whole stories", "writing-mix"]], "First came number markings and simple pictograms.", "USH-SUMER"),
        Q("Which crop did Sumerian farmers grow with the help of canals?", "Barley", [["Maize", "crop-mix"], ["Tea", "crop-mix"]], "Irrigation gave a surplus of barley and dates.", "USH-SUMER", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "build-and-purpose",
      lesson: [
        { say: "Each Sumerian city had a wall, and a god of its own. The people built a tall stepped tower for their god. It is called a ziggurat. This one is at Ur.", svg: zigguratSVG("The Ziggurat of Ur") },
        { say: "The ziggurat was built around 2100 BC by King Ur-Nammu. It was for the moon goddess Nanna.", svg: zigguratSVG("Built about 2100 BC"),
          predict: P("What stood on top of a ziggurat?", ["A temple, the home of the city's god", "A king's tomb", "A market"], 0, "A ziggurat was a platform for a temple, thought of as the god's home.") },
        { say: "The inside was mud brick. The outside was covered with baked brick, joined with bitumen, a natural tar.", svg: zigguratSVG("Mud brick and baked brick", "brick"),
          predict: P("What was the outer layer made of?", ["Baked bricks joined with bitumen", "Solid gold sheets", "Wood planks"], 0, "The mud-brick core was covered with baked bricks laid with bitumen.") },
        { say: "Compare it with Giza. A great pyramid was a tomb for a king. A ziggurat held a temple for a god.", svg: zigguratSVG("A temple, not a tomb", "temple") }
      ],
      do: { engine: "predict", cfg: { title: "Predict the purpose", beats: [
        { say: "A ziggurat rises in the middle of a Sumerian city.", svg: zigguratSVG("A ziggurat in the city"), reveal: zigguratSVG("A temple for the city's god", "temple"), predict: P("Who was the temple on top for?", ["The city's god", "The farmers' animals", "Visitors from other lands"], 0, "The temple was understood as the earthly home of the city's god.") },
        { say: "Ur-Nammu is the king who built the ziggurat of Ur.", svg: zigguratSVG("Ur-Nammu's building"), reveal: zigguratSVG("Built about 2100 BC"), predict: P("About how long ago was that?", ["About 4,100 years ago", "About 410 years ago", "About 41,000 years ago"], 0, "Around 2100 BC is about 4,100 years ago.") },
        { say: "Look at the bricks.", svg: zigguratSVG("The walls", "brick"), reveal: zigguratSVG("Baked brick and bitumen", "brick"), predict: P("What joined the baked bricks?", ["Bitumen, a natural tar", "Honey", "Wet sand only"], 0, "The baked bricks were laid with bitumen.") }
      ] } },
      quiz: [
        Q("What is a ziggurat?", "A stepped tower with a temple on top", [["A tomb for a king", "tomb-temple-mix"], ["A river canal", "word-guess"]], "A ziggurat was a stepped platform with a temple for the city's god.", "WHE-ZIG"),
        Q("Who built the Great Ziggurat of Ur?", "King Ur-Nammu, about 2100 BC", [["Pharaoh Khufu", "ruler-mix"], ["The Maya", "ruler-mix"]], "Ur-Nammu built it around 2100 BCE.", "LUMEN-ZIG"),
        Q("Which goddess was the Ur ziggurat built for?", "Nanna, the moon goddess", [["Kukulkán", "god-mix"], ["The sun god of Giza", "god-mix"]], "It honoured Nanna, the moon goddess of Ur.", "LUMEN-ZIG"),
        Q("What was the core of the ziggurat made of?", "Mud brick", [["Gold", "material-guess"], ["Wood", "material-guess"]], "The core was mud brick covered with baked brick.", "LUMEN-ZIG"),
        Q("What did Sumerian scribes write with?", "A reed stylus on clay", [["A pencil on paper", "tool-guess"], ["A feather and ink", "tool-guess"]], "They pressed a reed stylus into clay tablets.", "USH-SUMER", true)
      ]
    },
    {
      n: 4, think: "evidence", skill: "weigh-evidence",
      lesson: [
        { say: "How do we know about Ur today? Archaeologists have studied the ziggurat. Let us check what they found.", svg: zigguratSVG("What survives?") },
        { say: "The top of the ziggurat had not survived. The archaeologist, Leonard Woolley, used ancient descriptions and pictures to work out how it looked.", svg: zigguratSVG("Upper stages lost"),
          predict: P("Which statement is the most careful?", ["The top is a reconstruction based on old descriptions", "Everything you see is exactly original", "Nobody has any idea what it looked like"], 0, "The upper stages did not survive. Woolley reconstructed them from ancient descriptions and pictures.") },
        { say: "Check another claim. People sometimes say the Sumerians wrote on paper. The evidence is clay tablets.", svg: tabletSVG("wedges", "Clay, not paper"),
          predict: P("What do the surviving writings tell us?", ["Sumerians wrote on clay tablets", "Sumerians wrote on paper", "Sumerians did not write at all"], 0, "Archaeologists recovered troves of clay tablets.") },
        { say: "Good historians check each claim against the evidence.", svg: zigguratSVG("Check the evidence") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Sam says: The ziggurat at Ur looks exactly as it did 4,000 years ago.", "Is Sam right?", "No. The upper stages are a reconstruction", [["Yes. It is entirely original", "overclaim"], ["Yes. It was never damaged", "overclaim"]], "The upper stages had not survived, so the building was reconstructed from ancient descriptions.", "MET-UR"),
        CL("Lina says: The Sumerians wrote on paper.", "Is Lina right?", "No. They wrote on clay tablets with a reed stylus", [["Yes. They used paper and ink", "material-guess"], ["Yes. They wrote on cloth", "material-guess"]], "The Sumerians wrote on clay tablets using a reed stylus.", "USH-SUMER"),
        CL("Omar says: A ziggurat was a tomb, just like a pyramid at Giza.", "Is Omar right?", "No. It was a platform for a temple", [["Yes. Every king was buried inside", "tomb-temple-mix"], ["Yes. It was a royal tomb for Nanna", "tomb-temple-mix"]], "A ziggurat supported a temple for the city's god.", "WHE-ZIG")
      ] } },
      quiz: [
        Q("What does a historian do when the top of a building has not survived?", "Uses descriptions and pictures to reconstruct it, and says so", [["Pretends it is original", "overclaim"], ["Ignores the building", "overclaim"]], "Woolley used ancient descriptions to reconstruct the ziggurat.", "MET-UR"),
        Q("What do clay tablets tell us?", "How the Sumerians wrote and kept records", [["How they played football", "use-guess"], ["How they sailed to Egypt", "use-guess"]], "The tablets are Sumerian writing and records.", "NG-SUMER"),
        Q("Was a ziggurat a tomb?", "No. It held a temple for a god", [["Yes. It was a king's tomb", "tomb-temple-mix"], ["Yes. It was a market", "use-guess"]], "A ziggurat was a platform for a temple.", "WHE-ZIG"),
        Q("Which city had a famous ziggurat built by Ur-Nammu?", "Ur", [["Giza", "place-swap"], ["Chichén Itzá", "place-swap"]], "Ur-Nammu built a ziggurat at Ur.", "MET-UR"),
        Q("What was a ziggurat's core made of?", "Mud brick", [["Gold", "material-guess"], ["Wood", "material-guess"]], "The core was mud brick covered with baked bricks.", "LUMEN-ZIG", true)
      ]
    },
    {
      n: 5, think: "connect", skill: "system-of-city",
      lesson: [
        { say: "Now put it together. Sumer had many city-states. Each had walls and a god of its own. Priest-kings led them.", svg: twoRiversSVG("City-states of Sumer") },
        { say: "Priest-kings organised farmers to build canals and dams. That gave a surplus of barley and dates. The surplus could pay for other work.", svg: canalsSVG(true, "A surplus of barley"),
          predict: P("How did the city pay thousands of workers?", ["With barley", "With coins", "With paper money"], 0, "Cities paid workers with barley while they built canals, city walls and ziggurats.") },
        { say: "Writing helped officials keep records of all this.", svg: tabletSVG("wedges", "Records on clay") },
        { say: "So the story joins up.", svg: chainSVG(["Rivers and canals bring water", "Farmers grow a surplus", "Cities pay builders and scribes", "Ziggurats and records appear"]) }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Think about water, barley, writing and the ziggurat.", cases: [
        { story: "How did a Sumerian city work?", slots: [
          SL("Priest-kings organised farmers to dig...", "canals and dams", [["fish ponds", "use-guess"], ["gold mines", "use-guess"]], "They managed the water."),
          SL("The farmers made a surplus of...", "barley and dates", [["maize and beans", "crop-mix"], ["rice and tea", "crop-mix"]], "The land grew these crops."),
          SL("Workers building walls were paid with...", "barley", [["coins", "money-guess"], ["paper money", "money-guess"]], "The surplus paid for work."),
          SL("Officials kept records using...", "clay tablets", [["paper scrolls", "material-guess"], ["wooden boards", "material-guess"]], "Remember the stylus.")] },
        { story: "What was the ziggurat?", slots: [
          SL("A ziggurat was a...", "stepped tower with a temple on top", [["king's tomb", "tomb-temple-mix"], ["market stall", "use-guess"]], "It was built for a god."),
          SL("The Ur ziggurat honoured the moon goddess...", "Nanna", [["Kukulkán", "god-mix"], ["Anu of the sun", "god-mix"]], "The moon goddess."),
          SL("Its core was made of...", "mud brick", [["gold", "material-guess"], ["timber", "material-guess"]], "Covered with baked brick."),
          SL("Its top stages are...", "a reconstruction", [["perfectly original", "overclaim"], ["completely unknown", "overclaim"]], "Think about what survived.")] }
      ] } },
      quiz: [
        Q("Who led a Sumerian city-state?", "Priest-kings", [["A president", "ruler-mix"], ["A pharaoh of Egypt", "ruler-mix"]], "Priest-kings organised farmers and city work.", "USH-SUMER"),
        Q("What were workers paid with in Sumer?", "Barley", [["Coins", "money-guess"], ["Paper money", "money-guess"]], "Barley paid workers who built canals, walls and ziggurats.", "USH-SUMER"),
        Q("What was surrounding each Sumerian city?", "A wall", [["A moat of the sea", "word-guess"], ["Nothing at all", "word-guess"]], "Each city-state was surrounded by a wall.", "HIST-SUMER"),
        Q("Which writing material did Sumerians use?", "Clay tablets", [["Paper", "material-guess"], ["Silk", "material-guess"]], "They wrote on clay tablets.", "USH-SUMER", true),
        Q("What did the word Mesopotamia mean?", "Between two rivers", [["Beside the sea", "name-guess"], ["Land of kings", "name-guess"]], "It is Greek for between two rivers.", "LUMEN-SUMER", true)
      ]
    }
  ]
});
