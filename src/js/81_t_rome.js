// Ancient Rome. Social studies. Status draft.

defTopic({
  id: "his-rome",
  subject: "social",
  year: 4,
  strand: "Roman Empire",
  title: "Ancient Rome",
  status: "draft",
  sources: [
    { id: "NC-KS2-HIS", text: "National Curriculum in England, history, key stage 2: the Roman Empire and its impact on Britain is a required unit (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
    { id: "LIVESCI-ROME", text: "Live Science, Ancient Rome: the Romans believed Rome was founded on 21 April 753 BC by the brothers Romulus and Remus, but exactly when the city was founded is a mystery; Rome ceased to be a republic in 27 BC when Octavian was given the title Augustus; historians often date the Roman Empire from 27 BC to AD 476 (checked 21 Dec 2026).", url: "https://livescience.com/ancient-rome" },
    { id: "LUMEN-ROME", text: "Lumen Learning, From a republic to an empire: in 509 BCE Rome became a republic ruled by the Senate and the Roman people; by about 200 CE the empire stretched from Syria to Spain and from Britain to Egypt (checked 21 Dec 2026).", url: "https://courses.lumenlearning.com/suny-ncc-zeliart/chapter/introduction-to-ancient-rome/" },
    { id: "WHE-ROME-TL", text: "World History Encyclopedia, Rome timeline: the Colosseum was officially opened by Titus in 80 CE with a 100 day gladiator spectacular (checked 21 Dec 2026).", url: "https://www.worldhistory.org/timeline/Rome/" },
    { id: "WHE-ENG", text: "World History Encyclopedia, Roman engineering: the Romans are known for roads, bridges, tunnels and aqueducts (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Roman_Engineering/" },
    { id: "ASME-ROME", text: "ASME, 5 engineering feats from the Roman Empire: aqueducts brought fresh water into cities; Roman concrete was a mix of sand, lime and volcanic ash that has lasted 2,000 years (checked 21 Dec 2026).", url: "https://www.asme.org/topics-resources/content/5-engineering-feats-from-the-roman-empire" },
    { id: "NG-ROMAN", text: "National Geographic, How the ancient Romans became the world's greatest builders: roads were built in layers of materials (strata), which gave rise to the words strada and street (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/history/article/ancient-roman-empire-bridges-buildings" },
    { id: "EH-HADRIAN", text: "English Heritage, Who built Hadrian's Wall: in AD 122 Emperor Hadrian ordered a wall built; it took around 15,000 men about six years and marked the north-west frontier of the empire (checked 21 Dec 2026).", url: "https://www.english-heritage.org.uk/members-area/kids/roman-england/edge-of-the-empire" },
    { id: "EH-ROADS", text: "English Heritage, Roads in Roman Britain: Emperor Claudius launched his invasion of Britain in AD 43; the road network linked south coast ports to Hadrian's Wall (checked 21 Dec 2026).", url: "https://www.english-heritage.org.uk/learn/story-of-england/romans/roman-roads" }
  ],
  levels: [
    {
      n: 1, think: "place", skill: "where-and-when",
      lesson: [
        { say: "You are in Rome, in Italy, about 1,950 years ago. Rome sits beside the River Tiber.", svg: italySVG("Rome and the Tiber", true) },
        { say: "The Romans told a story that Rome was founded in 753 BC by twin brothers, Romulus and Remus. It is a legend. Nobody knows exactly when the city began.", svg: romeStagesSVG(0, "A legend of the start"),
          predict: P("Who did the Romans say founded Rome?", ["Romulus and Remus", "Augustus and Nero", "Hadrian and Claudius"], 0, "The Romans believed Rome was founded by the brothers Romulus and Remus.") },
        { say: "Rome grew in three stages. First a kingdom, then a republic from 509 BC, then an empire from 27 BC.", svg: romeStagesSVG("all", "Three stages"),
          predict: P("When did Rome stop being a republic?", ["27 BC", "753 BC", "AD 476"], 0, "Rome ceased to be a republic in 27 BC.") },
        { say: "Here is the ribbon of time. Slide to Rome, then compare it with Giza and the Maya.", draw: function (el) { return drawRibbon(el, { from: -3500, to: 2026, ids: ["giza", "rome", "chichen", "today"], focus: "rome" }); } }
      ],
      do: { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the three stages.", cases: [
        { story: "Rome at the start.", slots: [
          SL("Rome sits beside the River...", "Tiber", [["Nile", "river-swap"], ["Thames", "river-swap"]], "Look at the map."),
          SL("Rome is in...", "Italy", [["Egypt", "place-swap"], ["Peru", "place-swap"]], "Europe."),
          SL("The Romans said the city was founded by...", "Romulus and Remus", [["Hadrian", "name-swap"], ["Claudius", "name-swap"]], "Twin brothers."),
          SL("That story is a...", "legend", [["photograph", "overclaim"], ["map", "overclaim"]], "Nobody knows the exact date.")] },
        { story: "The three stages.", slots: [
          SL("Rome began as a...", "kingdom", [["empire", "order-swap"], ["republic", "order-swap"]], "The first stage."),
          SL("In 509 BC Rome became a...", "republic", [["kingdom", "order-swap"], ["empire", "order-swap"]], "Ruled by the Senate and people."),
          SL("In 27 BC the republic became an...", "empire", [["kingdom", "order-swap"], ["island", "word-guess"]], "Augustus."),
          SL("Compared with Giza, Rome is...", "much newer", [["much older", "time-direction"], ["the same age", "time-direction"]], "Giza is about 4,500 years ago.")] }
      ] } },
      quiz: [
        Q("Which river does Rome sit beside?", "The Tiber", [["The Nile", "river-swap"], ["The Thames", "river-swap"]], "Ancient Rome began beside the River Tiber.", "LIVESCI-ROME"),
        Q("Who did the Romans say founded Rome?", "Romulus and Remus", [["Hadrian and Claudius", "name-swap"], ["Nero and Titus", "name-swap"]], "The Romans believed Romulus and Remus founded Rome.", "LIVESCI-ROME"),
        Q("What came first, the kingdom, the republic or the empire?", "The kingdom", [["The empire", "order-swap"], ["The republic", "order-swap"]], "The kingdom came first, then the republic, then the empire.", "LUMEN-ROME"),
        Q("When did Rome become a republic?", "509 BC", [["27 BC", "order-swap"], ["AD 476", "order-swap"]], "In 509 BCE Rome became a republic.", "LUMEN-ROME"),
        Q("Is the story of Romulus and Remus a proven fact?", "No. It is a legend", [["Yes. It is proven", "overclaim"], ["Yes. It is in a photo", "overclaim"]], "The exact date of the founding is a mystery.", "LIVESCI-ROME")
      ]
    },
    {
      n: 2, think: "apply", skill: "kingdom-republic-empire",
      lesson: [
        { say: "In the republic, Rome was ruled by the Senate and the Roman people. In the empire, an emperor ruled.", svg: romeStagesSVG(1, "The republic") },
        { say: "The first emperor was Augustus. In 27 BC, Octavian was given that title by the Senate.", svg: romeStagesSVG(2, "The empire"),
          predict: P("Who was given the title Augustus in 27 BC?", ["Octavian", "Romulus", "Hadrian"], 0, "Octavian was given the title Augustus.") },
        { say: "The Colosseum opened in AD 80. That is in the time of the empire. It opened with 100 days of games.", svg: arcadeSVG("colosseum", "The Colosseum"),
          predict: P("Which stage was Rome in when the Colosseum opened?", ["The empire", "The kingdom", "The republic"], 0, "The Colosseum opened in AD 80, in the empire.") }
      ],
      do: { engine: "sort", cfg: { title: "Which stage?", prompt: "Tap an event. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an event first.", hint: "Kingdom to 509 BC. Republic 509 to 27 BC. Empire after 27 BC.",
        bins: [{ id: "king", label: "Kingdom" }, { id: "rep", label: "Republic" }, { id: "emp", label: "Empire" }],
        items: [{ id: "legend", label: "Legend of Romulus, 753 BC", icon: "", bin: "king" }, { id: "senate", label: "Senate rules, 509 BC", icon: "", bin: "rep" }, { id: "aug", label: "Augustus named, 27 BC", icon: "", bin: "emp" }, { id: "colo", label: "Colosseum opens, AD 80", icon: "", bin: "emp" }, { id: "claud", label: "Claudius invades Britain, AD 43", icon: "", bin: "emp" }] } },
      quiz: [
        Q("Who ruled Rome in the republic?", "The Senate and the Roman people", [["One emperor", "order-swap"], ["The twins", "name-swap"]], "The republic was ruled by the Senate and the Roman people.", "LUMEN-ROME"),
        Q("What title was Octavian given in 27 BC?", "Augustus", [["Romulus", "name-swap"], ["Hadrian", "name-swap"]], "Octavian was given the title Augustus.", "LIVESCI-ROME"),
        Q("When did the Colosseum open?", "AD 80", [["27 BC", "order-swap"], ["753 BC", "order-swap"]], "The Colosseum opened in 80 CE.", "WHE-ROME-TL"),
        Q("Which stage of Rome was the Colosseum built in?", "The empire", [["The kingdom", "order-swap"], ["The republic", "order-swap"]], "The empire began in 27 BC.", "LIVESCI-ROME"),
        Q("Which river does Rome sit beside?", "The Tiber", [["The Nile", "river-swap"], ["The Thames", "river-swap"]], "Rome began beside the River Tiber.", "LIVESCI-ROME", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "roman-engineering",
      lesson: [
        { say: "The Romans were great builders. They are known for roads, bridges, tunnels and aqueducts.", svg: arcadeSVG("aqueduct", "An aqueduct") },
        { say: "Aqueducts brought fresh water into cities. Roman concrete was a mix of sand, lime and volcanic ash. It has lasted about 2,000 years.", svg: arcadeSVG("aqueduct", "Water on arches"),
          predict: P("What did aqueducts carry?", ["Fresh water", "Soldiers", "Gold"], 0, "Aqueducts brought fresh water into cities.") },
        { say: "Roman roads were built in layers of materials. The word street comes from a Latin word for these layers.", svg: roadSVG("Layers of a road"),
          predict: P("How were Roman roads built?", ["In layers of materials", "As one flat stone", "From wood only"], 0, "Roads were built in layers, called strata.") }
      ],
      do: { engine: "predict", cfg: { title: "Predict the Roman way", beats: [
        { say: "A Roman city needs fresh water from far away.", svg: arcadeSVG("aqueduct", "Fresh water needed"), reveal: arcadeSVG("aqueduct", "An aqueduct"), predict: P("What do the Romans build?", ["An aqueduct", "A pyramid", "A ziggurat"], 0, "Aqueducts brought water into cities.") },
        { say: "The army needs to march quickly across the empire.", svg: roadSVG("A long journey"), reveal: roadSVG("A Roman road"), predict: P("What do the Romans build?", ["Roads", "Tunnels only", "Canoes"], 0, "The Romans built a road network across the empire.") },
        { say: "They need a strong material for big buildings.", svg: arcadeSVG("colosseum", "A strong building"), reveal: arcadeSVG("colosseum", "Concrete"), predict: P("What is Roman concrete made from?", ["Sand, lime and volcanic ash", "Paper and glue", "Ice"], 0, "Roman concrete was a mix of sand, lime and volcanic ash.") }
      ] } },
      quiz: [
        Q("What are the Romans famous for building?", "Roads, bridges, tunnels and aqueducts", [["Pyramids only", "place-swap"], ["Skyscrapers", "time-direction"]], "The Romans are known for these engineering feats.", "WHE-ENG"),
        Q("What did an aqueduct bring into a city?", "Fresh water", [["Soldiers", "use-guess"], ["Gold", "use-guess"]], "Aqueducts brought fresh water into cities.", "ASME-ROME"),
        Q("What was Roman concrete made from?", "Sand, lime and volcanic ash", [["Sand and paper", "material-guess"], ["Wood and glue", "material-guess"]], "Roman concrete was a mix of sand, lime and volcanic ash.", "ASME-ROME"),
        Q("How were Roman roads built?", "In layers of materials", [["From one big stone", "material-guess"], ["From mud only", "material-guess"]], "Roads were built in layers.", "NG-ROMAN"),
        Q("Which stage of Rome opened the Colosseum?", "The empire", [["The kingdom", "order-swap"], ["The republic", "order-swap"]], "The Colosseum opened in the empire in AD 80.", "WHE-ROME-TL", true)
      ]
    },
    {
      n: 4, think: "evidence", skill: "fix-the-claim",
      lesson: [
        { say: "Legend or evidence? The story of Romulus and Remus is a legend. The Romans believed it. Historians say we do not know exactly when Rome began.", svg: italySVG("Legend, not proof", true) },
        { say: "Historians often say the Roman Empire lasted from 27 BC to AD 476. That date is a convenient marker. The Romans did not wake up one morning and find it was over.", svg: romeStagesSVG(2, "The Empire dates") },
        { say: "Be careful with order. Claudius invaded Britain in AD 43. Hadrian's Wall came much later, in AD 122.", svg: wallSVG("Later, in AD 122") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Amir says: Romulus and Remus definitely founded Rome in 753 BC.", "Is Amir right?", "No. It is a legend and the date is uncertain", [["Yes. It is proven", "overclaim"], ["Yes. A photo shows it", "overclaim"]], "Exactly when Rome was founded is a mystery.", "LIVESCI-ROME"),
        CL("Zoe says: Hadrian's Wall was built in the same year as the invasion of Britain.", "Is Zoe right?", "No. The invasion was AD 43 and the wall AD 122", [["Yes. Both in AD 43", "order-swap"], ["Yes. Both in AD 122", "order-swap"]], "Claudius invaded in AD 43. Hadrian ordered the wall in AD 122.", "EH-HADRIAN"),
        CL("Ben says: Rome was an empire from the very start.", "Is Ben right?", "No. It began as a kingdom, then a republic", [["Yes. Always an empire", "order-swap"], ["Yes. Augustus founded it", "name-swap"]], "The empire began in 27 BC.", "LUMEN-ROME")
      ] } },
      quiz: [
        Q("Is the story of Romulus and Remus proof of when Rome began?", "No. It is a legend", [["Yes. It is proof", "overclaim"], ["Yes. It is in a textbook", "overclaim"]], "The founding date is a mystery.", "LIVESCI-ROME"),
        Q("When did Claudius invade Britain?", "AD 43", [["AD 122", "order-swap"], ["27 BC", "order-swap"]], "Claudius launched the invasion in AD 43.", "EH-ROADS"),
        Q("When did Hadrian order the wall to be built?", "AD 122", [["AD 43", "order-swap"], ["509 BC", "order-swap"]], "Hadrian ordered a wall in AD 122.", "EH-HADRIAN"),
        Q("Which came first for Rome?", "A kingdom", [["An empire", "order-swap"], ["A republic", "order-swap"]], "The empire began only in 27 BC.", "LUMEN-ROME"),
        Q("What did aqueducts bring into cities?", "Fresh water", [["Soldiers", "use-guess"], ["Gold", "use-guess"]], "Aqueducts brought fresh water into Roman cities.", "ASME-ROME", true)
      ]
    },
    {
      n: 5, think: "explain", skill: "one-empire",
      lesson: [
        { say: "By about AD 200, the empire stretched from Britain to Egypt, and from Spain to Syria.", svg: empireSVG("A huge empire") },
        { say: "Hadrian's Wall marked the north-west edge. It took around 15,000 men about six years to build.", svg: wallSVG("The north-west frontier") },
        { say: "Roads linked the south coast ports to the Wall. Roads, soldiers and engineers held the empire together.", svg: chainSVG(["Soldiers march on roads", "Aqueducts feed cities", "A wall guards the edge", "One empire from Britain to Egypt"]) }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Think about the size of the empire.", cases: [
        { story: "The size of the empire.", slots: [
          SL("By about AD 200 the empire stretched from Britain to...", "Egypt", [["Peru", "place-swap"], ["Greenland", "place-swap"]], "Across the Mediterranean."),
          SL("It also stretched from Spain to...", "Syria", [["Mexico", "place-swap"], ["China", "place-swap"]], "The east."),
          SL("The north-west edge was marked by...", "Hadrian's Wall", [["The Colosseum", "name-swap"], ["The Tiber", "name-swap"]], "AD 122."),
          SL("The wall took...", "about 15,000 men six years", [["one man one day", "time-scale-small"], ["a million men a century", "time-scale-large"]], "A huge job.")] },
        { story: "What held it together.", slots: [
          SL("Soldiers moved quickly on...", "roads", [["canals only", "material-guess"], ["rivers only", "material-guess"]], "Layers of stone."),
          SL("Cities got water from...", "aqueducts", [["pyramids", "name-swap"], ["castles", "time-direction"]], "Arches."),
          SL("Big buildings used...", "concrete", [["paper", "material-guess"], ["ice", "material-guess"]], "Sand, lime and volcanic ash."),
          SL("The Colosseum opened in...", "AD 80", [["27 BC", "order-swap"], ["AD 476", "order-swap"]], "Under the empire.")] }
      ] } },
      quiz: [
        Q("By about AD 200, the empire reached from Britain to...", "Egypt", [["Peru", "place-swap"], ["Greenland", "place-swap"]], "It stretched from Britain to Egypt.", "LUMEN-ROME"),
        Q("How long did Hadrian's Wall take to build?", "About six years", [["About one day", "time-scale-small"], ["About 600 years", "time-scale-large"]], "It took around 15,000 men about six years.", "EH-HADRIAN"),
        Q("What linked the south coast ports to the Wall?", "A network of roads", [["Canals only", "material-guess"], ["Cable cars", "time-direction"]], "The road network linked ports to Hadrian's Wall.", "EH-ROADS"),
        Q("What was Roman concrete made from?", "Sand, lime and volcanic ash", [["Sand and paper", "material-guess"], ["Wood and glue", "material-guess"]], "Roman concrete was that mix.", "ASME-ROME"),
        Q("When did the republic end?", "27 BC", [["509 BC", "order-swap"], ["AD 476", "order-swap"]], "Rome ceased to be a republic in 27 BC.", "LIVESCI-ROME", true)
      ]
    }
  ]
});
