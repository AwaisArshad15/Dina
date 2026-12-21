// Early humans (Lascaux). Social studies, deep time and Stone Age. Status draft.

defTopic({
  id: "his-early",
  subject: "social",
  year: 4,
  strand: "Stone Age",
  title: "Early humans",
  status: "draft",
  sources: [
    { id: "NHM-SAPIENS", text: "Natural History Museum, oldest known Homo sapiens fossils from Jebel Irhoud, Morocco: about 300,000 years old (checked 21 Dec 2026).", url: "https://www.nhm.ac.uk/discover/news/2017/june/oldest-known-homo-sapiens-fossils-discovered-in-morocco.html" },
    { id: "NHM-DINO", text: "Natural History Museum, When did dinosaurs live: non-bird dinosaurs lived between about 245 and 66 million years ago, many millions of years before the first modern humans (checked 21 Dec 2026).", url: "https://www.nhm.ac.uk/discover/when-did-dinosaurs-live.html" },
    { id: "WHE-LASCAUX", text: "World History Encyclopedia, Lascaux Cave: a Palaeolithic cave in the Dordogne, France, with close to 600 paintings, mostly of animals; horses are the most numerous; the pigments were made from minerals (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Lascaux_Cave/" },
    { id: "MET-LASCAUX", text: "Metropolitan Museum of Art, Lascaux and Paleolithic cave art: the pigments came from readily available minerals in red, yellow, black, brown and violet; most paintings show animals (checked 21 Dec 2026).", url: "https://www.metmuseum.org/toah/hd/lasc/hd_lasc.htm" },
    { id: "MENTAL-LASCAUX", text: "Mental Floss, 12 facts about the Lascaux cave paintings: no one knows what the paintings mean; they date from roughly 17,000 years ago (secondary source; checked 21 Dec 2026).", url: "https://www.mentalfloss.com/art/lascaux-cave-paintings-facts" },
    { id: "OAK-PALEO", text: "Oak National Academy, The evidence of the Paleolithic Era (Year 3): many Paleolithic humans used stone tools often made of flint; hand axes are a main source of evidence; archaeologists think they were probably used to skin animals for clothing and strip branches for fire and shelter (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/history-primary-ks2/units/stone-age-britain-and-ireland-what-do-archaeologists-think-they-know-about-it/lessons/the-evidence-of-the-paleolithic-era" },
    { id: "OAK-MESO", text: "Oak National Academy, Settlement during the Mesolithic Era (Year 3): hunter-gatherers ate wild animals, wild berries and nuts and needed flint to make tools (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/history-primary-ks2/units/stone-age-britain-and-ireland-what-do-archaeologists-think-they-know-about-it/lessons/settlement-during-the-mesolithic-era" },
    { id: "EH-CAVES", text: "English Heritage, Did cavemen actually live in caves: some early people probably used caves some of the time, and they cooked in them and painted on the walls; but most Stone Age people would not have lived in caves (checked 21 Dec 2026).", url: "https://www.english-heritage.org.uk/visit/inspire-me/blog/blog-posts/ask-expert-cavemen-actually-live-caves/" },
    { id: "TWINKL-STONE", text: "Twinkl teaching wiki, What is the Stone Age: Palaeolithic humans were hunters and gatherers who moved from place to place, lived in small groups, used caves or forests for shelter, made stone tools and cave paintings, and used animal skins for clothes (secondary source; checked 21 Dec 2026).", url: "https://www.twinkl.com/teaching-wiki/stone-age" }
  ],
  levels: [
    {
      n: 1, think: "place", skill: "who-and-when",
      lesson: [
        { say: "You are in France, in a cave called Lascaux. It is about 17,000 years ago. People here are painting animals on the walls.", svg: caveSVG("wall", "Painted animals") },
        { say: "The people who lived then were early humans like us. The oldest fossils of our species, Homo sapiens, were found in Morocco and are about 300,000 years old.", svg: chainSVG(["About 300,000 years ago: Homo sapiens", "About 17,000 years ago: Lascaux", "Today"]),
          predict: P("About how old are the oldest known Homo sapiens fossils?", ["About 300,000 years", "About 300 years", "About 66 million years"], 0, "The Jebel Irhoud fossils are about 300,000 years old.") },
        { say: "Here is the ribbon of time. Lascaux is far, far back. Slide to it and see how far Giza is from today.", draw: function (el) { return drawRibbon(el, { from: -16000, to: 2026, ids: ["lascaux", "giza", "today"], focus: "lascaux", ppy: 0.1 }); } },
        { say: "Early humans did not live with dinosaurs. The last non-bird dinosaurs died out about 66 million years ago, many millions of years before the first humans.", svg: gapSVG("A gap of millions of years"),
          predict: P("Did early humans live at the same time as dinosaurs?", ["No, millions of years apart", "Yes, side by side", "Only in France"], 0, "Non-bird dinosaurs lived many millions of years before the first modern humans.") }
      ],
      do: { engine: "explain", cfg: { title: "Who and when?", hint: "Think about the ribbon of time.", cases: [
        { story: "Meeting early humans.", slots: [
          SL("The oldest Homo sapiens fossils are about...", "300,000 years old", [["300 years old", "time-scale-small"], ["66 million years old", "time-scale-large"]], "Found in Morocco."),
          SL("The Lascaux paintings are about...", "17,000 years old", [["1,700 years old", "time-scale-small"], ["1.7 million years old", "time-scale-large"]], "Look at the ribbon."),
          SL("Compared with Egypt's pyramids, Lascaux is...", "much older", [["much newer", "time-direction"], ["the same age", "time-direction"]], "Giza is about 4,500 years ago."),
          SL("The people in the cave were...", "early humans", [["dinosaurs", "mix-up"], ["Romans", "time-direction"]], "Homo sapiens.")] },
        { story: "Humans and dinosaurs.", slots: [
          SL("Non-bird dinosaurs died out about...", "66 million years ago", [["66 thousand years ago", "time-scale-small"], ["6,600 years ago", "time-scale-small"]], "A very long time ago."),
          SL("Early humans lived...", "millions of years after them", [["at the same time as them", "time-direction"], ["before them", "time-direction"]], "Look at the gap."),
          SL("So humans and non-bird dinosaurs were...", "never alive together", [["neighbours", "time-direction"], ["friends", "time-direction"]], "The gap is over 65 million years."),
          SL("The oldest humans are about...", "300,000 years old", [["66 million years old", "time-scale-large"], ["3,000 years old", "time-scale-small"]], "From Morocco.")] }
      ] } },
      quiz: [
        Q("About how old are the oldest known Homo sapiens fossils?", "About 300,000 years", [["About 300 years", "time-scale-small"], ["About 66 million years", "time-scale-large"]], "The Jebel Irhoud fossils in Morocco are about 300,000 years old.", "NHM-SAPIENS"),
        Q("Where is the Lascaux cave?", "France", [["Egypt", "place-swap"], ["Peru", "place-swap"]], "Lascaux is in the Dordogne, in France.", "WHE-LASCAUX"),
        Q("What do most Lascaux paintings show?", "Animals", [["Houses", "use-guess"], ["Cities", "use-guess"]], "Close to 600 paintings, mostly of animals.", "WHE-LASCAUX"),
        Q("About when did the last non-bird dinosaurs die out?", "About 66 million years ago", [["About 66,000 years ago", "time-scale-small"], ["About 6,600 years ago", "time-scale-small"]], "Non-bird dinosaurs died out about 66 million years ago.", "NHM-DINO"),
        Q("Did early humans live at the same time as non-bird dinosaurs?", "No, many millions of years apart", [["Yes, side by side", "time-direction"], ["Yes, in France", "time-direction"]], "Dinosaurs lived many millions of years before the first modern humans.", "NHM-DINO")
      ]
    },
    {
      n: 2, think: "apply", skill: "hunter-gatherers",
      lesson: [
        { say: "Early humans were hunter-gatherers. They hunted animals and gathered wild food such as berries and nuts.", svg: caveSVG("fire", "Hunter-gatherers") },
        { say: "They moved from place to place, in small groups. Some used caves for shelter some of the time. Others sheltered elsewhere. They wore animal skins as clothes.", svg: caveSVG("fire", "Shelter and fire"),
          predict: P("What does hunter-gatherer mean?", ["Hunting animals and gathering wild food", "Growing crops in fields", "Buying food in shops"], 0, "Hunter-gatherers hunted wild animals and gathered wild food.") },
        { say: "They made tools from stone, often flint. A hand axe was probably used to skin animals and to strip branches.", svg: toolsSVG("Stone tools"),
          predict: P("What was flint used for?", ["Making stone tools", "Painting walls", "Making clothes from cotton"], 0, "Hunter-gatherers needed flint to make tools.") }
      ],
      do: { engine: "sort", cfg: { title: "Hunter-gatherer food?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Hunter-gatherers ate wild animals, berries and nuts.",
        bins: [{ id: "wild", label: "Wild food" }, { id: "shop", label: "Not wild food" }],
        items: [{ id: "berries", label: "Wild berries", icon: "", bin: "wild" }, { id: "nuts", label: "Wild nuts", icon: "", bin: "wild" }, { id: "deer", label: "A hunted animal", icon: "", bin: "wild" }, { id: "bread", label: "Bread from a shop", icon: "", bin: "shop" }, { id: "pizza", label: "A frozen pizza", icon: "", bin: "shop" }] } },
      quiz: [
        Q("What is a hunter-gatherer?", "Someone who hunts animals and gathers wild food", [["Someone who grows crops", "use-guess"], ["Someone who builds castles", "use-guess"]], "Hunter-gatherers hunted and gathered wild food.", "TWINKL-STONE"),
        Q("What did hunter-gatherers eat?", "Wild animals, berries and nuts", [["Food from supermarkets", "time-direction"], ["Only bread", "use-guess"]], "They ate wild animals, wild berries and nuts.", "OAK-MESO"),
        Q("What did early humans often use to make tools?", "Flint", [["Plastic", "time-direction"], ["Paper", "time-direction"]], "Stone tools were often made of flint.", "OAK-PALEO"),
        Q("Where might early humans shelter?", "Sometimes in caves, sometimes elsewhere", [["In skyscrapers", "time-direction"], ["In castles", "time-direction"]], "Some used caves some of the time. Others sheltered elsewhere.", "EH-CAVES"),
        Q("About when was the Lascaux cave painted?", "About 17,000 years ago", [["About 1,700 years ago", "time-scale-small"], ["About 1.7 million years ago", "time-scale-large"]], "The paintings are about 17,000 years old.", "MENTAL-LASCAUX", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "cave-art",
      lesson: [
        { say: "Back to the cave. Close to 600 paintings cover the walls. Most show animals. Horses are the most common.", svg: caveSVG("wall", "Lascaux animals"),
          predict: P("Which animal is painted most at Lascaux?", ["Horses", "Elephants", "Dolphins"], 0, "Horses are the most numerous animals in the cave.") },
        { say: "How did the artists make paint? They used minerals. Red, yellow, black, brown and violet came from rocks and earth.", svg: caveSVG("pigments", "Paint from minerals"),
          predict: P("What were the paints made from?", ["Minerals ground up", "Plastic", "Felt-tip pens"], 0, "The pigments came from readily available minerals.") },
        { say: "Why did they paint? Nobody knows for certain. That is part of the mystery.", svg: caveSVG("wall", "A mystery") }
      ],
      do: { engine: "predict", cfg: { title: "Predict the painting", beats: [
        { say: "An artist wants red paint. Which would they grind?", svg: caveSVG("pigments", "Red paint"), reveal: caveSVG("pigments", "Red mineral earth"), predict: P("Where does the red come from?", ["A red mineral", "A red crayon", "A red marker"], 0, "Paints came from minerals.") },
        { say: "The wall is high on the ceiling. How might the artist reach it?", svg: caveSVG("wall", "A high ceiling"), reveal: caveSVG("wall", "Probably scaffolding"), predict: P("What did the artists probably use?", ["Some kind of scaffolding", "A helicopter", "A ladder from a shop"], 0, "The artists probably used scaffolding to paint near the ceiling.") },
        { say: "Someone asks what the paintings mean.", svg: caveSVG("wall", "What do they mean?"), reveal: caveSVG("wall", "No one knows"), predict: P("What can historians say?", ["No one knows for sure", "They were advertising", "They were shop signs"], 0, "No one knows what Lascaux's paintings mean.") }
      ] } },
      quiz: [
        Q("What was most Lascaux art about?", "Animals", [["Kings", "use-guess"], ["Boats", "use-guess"]], "Most paintings show animals.", "MET-LASCAUX"),
        Q("What were the colours made from?", "Minerals", [["Plastic", "time-direction"], ["Paper", "time-direction"]], "The pigments came from minerals.", "WHE-LASCAUX"),
        Q("Which animal is painted most at Lascaux?", "Horses", [["Elephants", "overclaim"], ["Sharks", "overclaim"]], "Horses are the most numerous.", "WHE-LASCAUX"),
        Q("Do we know why the cave was painted?", "No, nobody knows for sure", [["Yes, it was a shop", "overclaim"], ["Yes, it was a school", "overclaim"]], "No one knows what the paintings mean.", "MENTAL-LASCAUX"),
        Q("What did hunter-gatherers do for food?", "Hunted and gathered wild food", [["Grew crops in fields", "use-guess"], ["Bought food in shops", "time-direction"]], "Hunter-gatherers hunted animals and gathered wild food.", "TWINKL-STONE", true)
      ]
    },
    {
      n: 4, think: "evidence", skill: "fix-the-claim",
      lesson: [
        { say: "Time to check claims. People say early humans were cavemen. But some used caves only some of the time. Most early people did not live in caves.", svg: caveSVG("fire", "Caves or forests") },
        { say: "Someone says humans and dinosaurs lived together. The evidence says no. Non-bird dinosaurs died out about 66 million years ago.", svg: gapSVG("A very big gap") },
        { say: "Someone says we know exactly why people painted the walls. We do not. A good historian says what the evidence shows, and what it does not.", svg: caveSVG("wall", "What do we know?") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Sam says: Early humans only ever lived in caves.", "Is Sam right?", "No. Some used caves some of the time", [["Yes. Only caves", "overclaim"], ["Yes. They had houses", "time-direction"]], "Some used caves some of the time. Others sheltered elsewhere.", "EH-CAVES"),
        CL("Priya says: Humans and non-bird dinosaurs lived at the same time.", "Is Priya right?", "No. They lived millions of years apart", [["Yes. They lived side by side", "time-direction"], ["Yes. In France", "time-direction"]], "Non-bird dinosaurs died out about 66 million years ago.", "NHM-DINO"),
        CL("Leo says: We know for certain why Lascaux was painted.", "Is Leo right?", "No. Nobody knows for sure", [["Yes. It was decoration only", "overclaim"], ["Yes. It was a school", "overclaim"]], "No one knows what the paintings mean.", "MENTAL-LASCAUX")
      ] } },
      quiz: [
        Q("Is it right to say all early humans lived in caves?", "No. Some used caves, most did not", [["Yes. All of them", "overclaim"], ["Yes. In castles", "time-direction"]], "Some used caves some of the time. Others sheltered elsewhere.", "EH-CAVES"),
        Q("Did humans and non-bird dinosaurs live together?", "No. They were millions of years apart", [["Yes. In caves", "time-direction"], ["Yes. In forests", "time-direction"]], "The gap is more than 65 million years.", "NHM-DINO"),
        Q("What should a historian say about why Lascaux was painted?", "We do not know for sure", [["It was definitely a school", "overclaim"], ["It was definitely a shop", "overclaim"]], "Nobody knows what the paintings mean.", "MENTAL-LASCAUX"),
        Q("What do hand axes help archaeologists do?", "Learn how early humans lived", [["Learn about computers", "time-direction"], ["Learn about shops", "time-direction"]], "Hand axes are a main source of evidence for the Paleolithic.", "OAK-PALEO"),
        Q("About how old are the oldest known Homo sapiens fossils?", "About 300,000 years", [["About 3,000 years", "time-scale-small"], ["About 66 million years", "time-scale-large"]], "The Jebel Irhoud fossils are about 300,000 years old.", "NHM-SAPIENS", true)
      ]
    },
    {
      n: 5, think: "explain", skill: "life-as-a-system",
      lesson: [
        { say: "Let's join it all up. Early humans hunted and gathered wild food. Food moves, so people moved too, in small groups.", svg: chainSVG(["Wild food is spread out", "People move to find it", "Small groups travel together", "Tools and shelter go with them"]) },
        { say: "They made tools from flint, used animal skins for clothes, and some sheltered in caves some of the time. Fire helped them cook and stay warm.", svg: toolsSVG("Tools, clothes, shelter") },
        { say: "And they made art. At Lascaux, mineral paints covered the walls with animals. We still do not know exactly why.", svg: caveSVG("wall", "Art on the walls") }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Think about food, movement and tools.", cases: [
        { story: "How early humans lived.", slots: [
          SL("Hunter-gatherers got food by...", "hunting and gathering", [["growing crops", "use-guess"], ["shopping", "time-direction"]], "Wild food."),
          SL("Wild food is found in different places, so people...", "moved around", [["never moved", "overclaim"], ["lived in cities", "time-direction"]], "They were nomadic."),
          SL("They carried...", "tools made from stone", [["metal machines", "time-direction"], ["phones", "time-direction"]], "Often flint."),
          SL("For shelter some used...", "caves some of the time", [["tall towers", "time-direction"], ["castles", "time-direction"]], "Whatever the land offered.")] },
        { story: "What the evidence tells us.", slots: [
          SL("Hand axes are...", "evidence for how people lived", [["modern toys", "time-direction"], ["dinosaur bones", "mix-up"]], "Archaeologists study them."),
          SL("Cave paintings show...", "animals they saw", [["airports", "time-direction"], ["computers", "time-direction"]], "Mostly animals."),
          SL("The paints came from...", "minerals", [["plastic", "time-direction"], ["felt-tips", "time-direction"]], "Ground rocks and earth."),
          SL("What the paintings mean is...", "still a mystery", [["completely known", "overclaim"], ["written on the wall", "overclaim"]], "Nobody knows for sure.")] }
      ] } },
      quiz: [
        Q("Why did hunter-gatherers move from place to place?", "To find food and shelter", [["To go to school", "time-direction"], ["To visit cities", "time-direction"]], "Hunter-gatherers moved to find food.", "TWINKL-STONE"),
        Q("What made Lascaux paint?", "Ground minerals", [["Felt-tip pens", "time-direction"], ["Plastic", "time-direction"]], "Pigments came from minerals.", "MET-LASCAUX"),
        Q("What did early humans use to stay warm and make clothes?", "Animal skins", [["Cotton from shops", "time-direction"], ["Plastic coats", "time-direction"]], "They used animal skins for clothes.", "TWINKL-STONE"),
        Q("Which of these is evidence about the Stone Age?", "Hand axes and cave paintings", [["Television news", "time-direction"], ["Phone apps", "time-direction"]], "Hand axes and cave art are evidence.", "OAK-PALEO"),
        Q("About how long ago did non-bird dinosaurs die out?", "About 66 million years ago", [["About 6,600 years ago", "time-scale-small"], ["About 660 years ago", "time-scale-small"]], "Non-bird dinosaurs died out about 66 million years ago.", "NHM-DINO", true)
      ]
    }
  ]
});
