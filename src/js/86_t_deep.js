// Dinosaurs and deep time (Jurassic Coast). Social studies. Status draft.

defTopic({
  id: "his-deep",
  subject: "social",
  year: 4,
  strand: "Deep time",
  title: "Dinosaurs and deep time",
  status: "draft",
  sources: [
    { id: "NHM-PERIODS", text: "Natural History Museum, When did dinosaurs live: the Triassic Period was 252 to 201 million years ago, the Jurassic 201 to 145 million years ago and the Cretaceous 145 to 66 million years ago; non-bird dinosaurs lived between about 245 and 66 million years ago and first appeared in the Triassic; they lived many millions of years before the first modern humans (checked 21 Dec 2026).", url: "https://www.nhm.ac.uk/discover/when-did-dinosaurs-live.html" },
    { id: "NHM-EXT", text: "Natural History Museum, Dinosaur extinction: non-bird dinosaurs died out about 66 million years ago; over a relatively short time dinosaurs disappeared completely, except for birds (checked 21 Dec 2026).", url: "https://www.nhm.ac.uk/discover/dinosaur-extinction" },
    { id: "NG-AGE", text: "National Geographic, Age of the Earth infographic: the Earth is nearly 4.6 billion years old; the first evidence of single-celled organisms is about 3.5 billion years ago; the first modern human, Homo sapiens, evolved in Africa about 300,000 years ago (checked 21 Dec 2026).", url: "https://media.nationalgeographic.org/assets/file/Age_of_the_Earth_GeologicTime_Infographic_v2.pdf" },
    { id: "UNESCO-1029", text: "UNESCO World Heritage Centre, Dorset and East Devon Coast: the cliffs show about 185 million years of Earth's history across the Mesozoic Era, in an almost continuous sequence of Triassic, Jurassic and Cretaceous rocks; the site holds globally significant fossil localities (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/1029/" },
    { id: "BGS-FOSSILS", text: "British Geological Survey, Fossils: soft body parts decay soon after death, but hard parts such as bones, shells and teeth can be replaced by minerals that harden into rock; body fossils are preserved parts of ancient life and trace fossils such as footprints and burrows are evidence left in sediment (checked 21 Dec 2026).", url: "https://www.bgs.ac.uk/discovering-geology/fossils-and-geological-time/fossils/" },
    { id: "OAK-LAYERS", text: "Oak National Academy, How living things have changed over time: in sedimentary rock the layers at the bottom are the oldest and the layers at the top are the newest; fossils give clues about life on Earth long ago (secondary source and a KS4 lesson; checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/how-living-things-have-changed-over-time" }
  ],
  levels: [
    {
      n: 1, think: "place", skill: "where-and-when",
      lesson: [
        { say: "You are on the coast of Dorset, in England. The cliffs here are made of rock layers. Together they show about 185 million years of Earth's history.", svg: coastSVG("The Jurassic Coast") },
        { say: "The Earth is nearly 4.6 billion years old. That is far older than any civilisation. Here is a bar for all of Earth's history.", svg: deepBarSVG("Earth's whole story", "Not to scale: the human part is far too thin to see"),
          predict: P("About how old is the Earth?", ["About 4.6 billion years", "About 4,600 years", "About 46 million years"], 0, "The Earth is nearly 4.6 billion years old.") },
        { say: "Non-bird dinosaurs lived between about 245 and 66 million years ago. They are the animals of a time called the Mesozoic Era.", svg: periodsSVG("The age of dinosaurs"),
          predict: P("When did non-bird dinosaurs die out?", ["About 66 million years ago", "About 66 thousand years ago", "About 66 years ago"], 0, "They died out about 66 million years ago.") },
        { say: "Modern humans, Homo sapiens, appeared about 300,000 years ago. That is many millions of years after the dinosaurs died out.", svg: deepBarSVG("Humans come late", "About 300,000 years ago") }
      ],
      do: { engine: "explain", cfg: { title: "Where and when?", hint: "Think about how many years each thing is.", cases: [
        { story: "How old is the Earth?", slots: [
          SL("The Earth is nearly...", "4.6 billion years old", [["4,600 years old", "time-scale-small"], ["46 million years old", "time-scale-small"]], "A very big number."),
          SL("The first single cells are about...", "3.5 billion years old", [["3,500 years old", "time-scale-small"], ["35 million years old", "time-scale-small"]], "Very early life."),
          SL("Dinosaurs lived in the...", "Mesozoic Era", [["Stone Age", "mix-up"], ["Roman times", "time-direction"]], "Triassic, Jurassic and Cretaceous."),
          SL("The Dorset cliffs show about...", "185 million years", [["185 years", "time-scale-small"], ["185 billion years", "time-scale-large"]], "Layers of rock.")] },
        { story: "Dinosaurs and people.", slots: [
          SL("Non-bird dinosaurs died out about...", "66 million years ago", [["66,000 years ago", "time-scale-small"], ["66 years ago", "time-scale-small"]], "Long before people."),
          SL("Homo sapiens appeared about...", "300,000 years ago", [["300 million years ago", "time-scale-large"], ["300 years ago", "time-scale-small"]], "In Africa."),
          SL("So humans and non-bird dinosaurs were...", "never alive together", [["neighbours", "time-direction"], ["friends", "time-direction"]], "Millions of years apart."),
          SL("Compared with Earth's age, human history is...", "very short", [["very long", "time-direction"], ["the same", "time-direction"]], "A thin slice.")] }
      ] } },
      quiz: [
        Q("About how old is the Earth?", "Nearly 4.6 billion years", [["About 4,600 years", "time-scale-small"], ["About 46 million years", "time-scale-small"]], "The Earth is nearly 4.6 billion years old.", "NG-AGE"),
        Q("About when did Homo sapiens first appear?", "About 300,000 years ago", [["About 300 million years ago", "time-scale-large"], ["About 300 years ago", "time-scale-small"]], "Homo sapiens evolved about 300,000 years ago.", "NG-AGE"),
        Q("About when did non-bird dinosaurs die out?", "About 66 million years ago", [["About 66,000 years ago", "time-scale-small"], ["About 66 years ago", "time-scale-small"]], "They died out about 66 million years ago.", "NHM-EXT"),
        Q("How much Earth history do the Dorset cliffs show?", "About 185 million years", [["About 185 years", "time-scale-small"], ["About 185 billion years", "time-scale-large"]], "The cliffs show about 185 million years.", "UNESCO-1029"),
        Q("Did humans and non-bird dinosaurs live together?", "No. Many millions of years apart", [["Yes. Side by side", "time-direction"], ["Yes. In Dorset", "place-swap"]], "Dinosaurs lived many millions of years before humans.", "NHM-PERIODS")
      ]
    },
    {
      n: 2, think: "apply", skill: "how-fossils-form",
      lesson: [
        { say: "How do we know about dinosaurs? From fossils. When an animal dies, the soft parts decay soon after. But hard parts such as bones, shells and teeth can last.", svg: layersSVG("Fossils in rock", "fossil"),
          predict: P("Which part is most likely to fossilise?", ["A bone", "Soft muscle", "A shadow"], 0, "Hard parts like bones can be replaced by minerals.") },
        { say: "Layers of mud and sand cover the hard parts. The layers get heavier and squash together. Over a very long time they turn into rock.", svg: layersSVG("Buried and squashed", "fossil") },
        { say: "Minerals can replace the bone. The bone is turned into stone. Later, rock wears away and the fossils are found. Footprints and burrows are fossils too. They are called trace fossils.", svg: layersSVG("Fossils found", "fossil"),
          predict: P("What is a footprint left in rock called?", ["A trace fossil", "A body fossil", "A mineral"], 0, "Footprints and burrows are trace fossils.") }
      ],
      do: { engine: "sort", cfg: { title: "Fossil or rot?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Hard parts last. Soft parts decay soon after death.",
        bins: [{ id: "fossil", label: "Likely to fossilise" }, { id: "rot", label: "Decays soon" }],
        items: [{ id: "f1", label: "A bone", icon: "", bin: "fossil" }, { id: "f2", label: "A tooth", icon: "", bin: "fossil" }, { id: "f3", label: "A shell", icon: "", bin: "fossil" }, { id: "r1", label: "Soft muscle", icon: "", bin: "rot" }, { id: "r2", label: "Soft organs", icon: "", bin: "rot" }, { id: "r3", label: "Fleshy body parts", icon: "", bin: "rot" }] } },
      quiz: [
        Q("What happens to soft body parts after death?", "They decay soon after", [["They turn to gold", "overclaim"], ["They last for ever", "overclaim"]], "Soft body parts decay soon after death.", "BGS-FOSSILS"),
        Q("Which parts can become fossils?", "Hard parts such as bones, shells and teeth", [["Only clouds", "mix-up"], ["Only feathers of living birds", "overclaim"]], "Hard parts can be replaced by minerals.", "BGS-FOSSILS"),
        Q("What is a footprint left in rock called?", "A trace fossil", [["A body fossil", "mix-up"], ["A mineral", "mix-up"]], "Footprints and burrows are trace fossils.", "BGS-FOSSILS"),
        Q("What are sedimentary rocks formed from?", "Layers of sediment such as mud and sand", [["Melted metal", "material-guess"], ["Ice only", "material-guess"]], "Layers of sediment build up and turn into rock.", "OAK-LAYERS"),
        Q("About how old is the Earth?", "Nearly 4.6 billion years", [["About 4,600 years", "time-scale-small"], ["About 46 million years", "time-scale-small"]], "The Earth is nearly 4.6 billion years old.", "NG-AGE", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "three-periods",
      lesson: [
        { say: "The age of dinosaurs is split into three periods. First came the Triassic, from 252 to 201 million years ago. Then the Jurassic, from 201 to 145. Last, the Cretaceous, from 145 to 66.", svg: periodsSVG("Three periods"),
          predict: P("Which period came first?", ["The Triassic", "The Jurassic", "The Cretaceous"], 0, "The Triassic came first.") },
        { say: "Dinosaurs first appeared in the Triassic, around 245 million years ago. They disappeared at the end of the Cretaceous, about 66 million years ago.", svg: periodsSVG("Dinosaurs appear", "Triassic"),
          predict: P("When did dinosaurs first appear?", ["In the Triassic", "In the Cretaceous", "Last year"], 0, "They first appeared in the Triassic.") },
        { say: "Rock layers help too. In sedimentary rock, the bottom layers are the oldest and the top layers are the newest. So a fossil in a deep layer is usually older.", svg: layersSVG("Oldest at the bottom", "age"),
          predict: P("Which layer is usually oldest?", ["The bottom layer", "The top layer", "The middle layer"], 0, "The bottom layers are the oldest.") }
      ],
      do: { engine: "predict", cfg: { title: "Predict in deep time", beats: [
        { say: "A scientist finds a fossil in the bottom layer of a cliff.", svg: layersSVG("A deep fossil", "age"), reveal: layersSVG("Probably older", "age"), predict: P("Compared with a fossil at the top, it is probably...", ["Older", "Newer", "Exactly the same age"], 0, "Bottom layers are the oldest.") },
        { say: "Which of these periods came last of the three?", svg: periodsSVG("Which is last?"), reveal: periodsSVG("The Cretaceous", "Cretaceous"), predict: P("The last period was...", ["The Cretaceous", "The Triassic", "The Jurassic"], 0, "The Cretaceous ended about 66 million years ago.") },
        { say: "A museum shows the end of the dinosaurs.", svg: deepBarSVG("The end of the dinosaurs"), reveal: deepBarSVG("About 66 million years ago", "Non-bird dinosaurs die out"), predict: P("Which kind survived?", ["Birds", "None at all", "Long-necked ones"], 0, "Dinosaurs disappeared completely, except for birds.") }
      ] } },
      quiz: [
        Q("Which period came first?", "The Triassic", [["The Jurassic", "name-swap"], ["The Cretaceous", "name-swap"]], "The Triassic came first.", "NHM-PERIODS"),
        Q("Which period came last?", "The Cretaceous", [["The Triassic", "name-swap"], ["The Jurassic", "name-swap"]], "The Cretaceous ended about 66 million years ago.", "NHM-PERIODS"),
        Q("Where are the oldest layers in sedimentary rock?", "At the bottom", [["At the top", "time-direction"], ["Floating above", "mix-up"]], "Bottom layers are the oldest.", "OAK-LAYERS"),
        Q("What survived the end of the dinosaurs?", "Birds", [["Nothing", "overclaim"], ["Long-necked ones only", "overclaim"]], "Dinosaurs disappeared completely, except for birds.", "NHM-EXT"),
        Q("Which part of a body is likely to fossilise?", "A bone", [["Soft muscle", "mix-up"], ["A shadow", "mix-up"]], "Hard parts are likely to become fossils.", "BGS-FOSSILS", true)
      ]
    },
    {
      n: 4, think: "evidence", skill: "fix-the-claim",
      lesson: [
        { say: "Time to check claims. Some people say humans lived with dinosaurs. The evidence says no. Non-bird dinosaurs died out about 66 million years ago.", svg: deepBarSVG("A very big gap", "About 66 million years ago, then 300,000") },
        { say: "Some people say all dinosaurs vanished. Almost all did. But birds survived, so in one sense dinosaurs are still with us.", svg: periodsSVG("An ending") },
        { say: "Some people say the Earth is only a few thousand years old. Measurements say nearly 4.6 billion years. Rock layers hold the evidence.", svg: layersSVG("The Earth is very old", "all") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Mia says: Humans and non-bird dinosaurs lived at the same time.", "Is Mia right?", "No. They lived millions of years apart", [["Yes. Side by side", "time-direction"], ["Yes. In Dorset", "place-swap"]], "Dinosaurs lived many millions of years before the first modern humans.", "NHM-PERIODS"),
        CL("Noah says: Every dinosaur disappeared completely.", "Is Noah right?", "No. Birds survived", [["Yes. Every one", "overclaim"], ["Yes. Even the birds", "overclaim"]], "Dinosaurs disappeared completely, except for birds.", "NHM-EXT"),
        CL("Eli says: The Earth is about 4,600 years old.", "Is Eli right?", "No. It is nearly 4.6 billion years old", [["Yes. Exactly", "overclaim"], ["Yes. A bit less", "overclaim"]], "The Earth is nearly 4.6 billion years old.", "NG-AGE")
      ] } },
      quiz: [
        Q("Were humans around when non-bird dinosaurs lived?", "No. Humans came many millions of years later", [["Yes. They lived together", "time-direction"], ["Yes. In caves", "time-direction"]], "Dinosaurs lived many millions of years before humans.", "NHM-PERIODS"),
        Q("Did any dinosaurs survive?", "Yes. Birds", [["No. None at all", "overclaim"], ["Yes. Dragons", "mix-up"]], "Dinosaurs disappeared completely, except for birds.", "NHM-EXT"),
        Q("Is the Earth 4,600 years old?", "No. It is nearly 4.6 billion years old", [["Yes. Exactly", "overclaim"], ["No. Four million", "time-scale-small"]], "Nearly 4.6 billion years old.", "NG-AGE"),
        Q("Which layer is usually oldest in sedimentary rock?", "The bottom layer", [["The top layer", "time-direction"], ["The middle layer only", "overclaim"]], "Bottom layers are the oldest.", "OAK-LAYERS"),
        Q("Which period came first?", "The Triassic", [["The Jurassic", "name-swap"], ["The Cretaceous", "name-swap"]], "The Triassic came first.", "NHM-PERIODS", true)
      ]
    },
    {
      n: 5, think: "explain", skill: "the-long-story",
      lesson: [
        { say: "Join it up. The Earth forms nearly 4.6 billion years ago. The first single cells appear about 3.5 billion years ago.", svg: chainSVG(["Earth forms nearly 4.6 billion years ago", "Single cells appear about 3.5 billion years ago", "Dinosaurs live 245 to 66 million years ago", "Homo sapiens appear about 300,000 years ago"]) },
        { say: "Dinosaurs lived for about 180 million years, from around 245 to 66 million years ago. Their fossils lie in layers of rock, like the cliffs of Dorset.", svg: coastSVG("Fossils in cliffs") },
        { say: "Humans are very new. All of the history in this app, from cave art to the Aztecs, fits into the last 300,000 years or less.", svg: deepBarSVG("A thin slice of time", "From cave art to today") }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Think about the order in time.", cases: [
        { story: "Deep time in order.", slots: [
          SL("The Earth formed...", "nearly 4.6 billion years ago", [["4,600 years ago", "time-scale-small"], ["46 years ago", "time-scale-small"]], "First."),
          SL("The first single cells were about...", "3.5 billion years ago", [["3,500 years ago", "time-scale-small"], ["35 years ago", "time-scale-small"]], "Very early life."),
          SL("Non-bird dinosaurs died out about...", "66 million years ago", [["66 thousand years ago", "time-scale-small"], ["66 years ago", "time-scale-small"]], "Before humans."),
          SL("Homo sapiens appeared about...", "300,000 years ago", [["300 million years ago", "time-scale-large"], ["300 years ago", "time-scale-small"]], "Last of these.")] },
        { story: "How we know.", slots: [
          SL("Fossils form when hard parts are...", "buried in sediment", [["left in the sun", "overclaim"], ["eaten at once", "overclaim"]], "Then turned to rock."),
          SL("Minerals can replace...", "bones and shells", [["clouds", "mix-up"], ["shadows", "mix-up"]], "Hard parts."),
          SL("Oldest layers lie at the...", "bottom", [["top", "time-direction"], ["edge only", "overclaim"]], "Sedimentary rock."),
          SL("Fossils are found when rock...", "wears away", [["turns to gold", "overclaim"], ["jumps up", "overclaim"]], "Erosion.")] }
      ] } },
      quiz: [
        Q("Which came first?", "The Earth forming", [["Dinosaurs", "time-direction"], ["Humans", "time-direction"]], "The Earth formed nearly 4.6 billion years ago.", "NG-AGE"),
        Q("Which came last of these?", "Homo sapiens", [["Dinosaurs", "time-direction"], ["Single-celled life", "time-direction"]], "Homo sapiens appeared about 300,000 years ago.", "NG-AGE"),
        Q("When did the Triassic begin?", "252 million years ago", [["252 thousand years ago", "time-scale-small"], ["252 years ago", "time-scale-small"]], "The Triassic began 252 million years ago.", "NHM-PERIODS"),
        Q("Where do many dinosaur fossils lie?", "In layers of rock", [["In clouds", "mix-up"], ["In the sea only", "overclaim"]], "Fossils are found in sedimentary rock.", "BGS-FOSSILS"),
        Q("What can replace buried bone?", "Minerals", [["Soft muscle", "mix-up"], ["Water vapour", "mix-up"]], "Minerals replace hard parts.", "BGS-FOSSILS", true)
      ]
    }
  ]
});
