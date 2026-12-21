// Ancient Greece. Social studies. Status draft.

defTopic({
  id: "his-greece",
  subject: "social",
  year: 4,
  strand: "Ancient Greece",
  title: "Ancient Greece",
  status: "draft",
  sources: [
    { id: "WHE-GREECE", text: "World History Encyclopedia, Greece: Greece was split into city-states called poleis, each with its own government, and Athens and Sparta were the two most famous; Athens led the Delian League and Sparta the Peloponnesian League; Cleisthenes' reforms set up democracy in Athens about 508 BCE and gave all male citizens over twenty a voice; the Parthenon was built on the Acropolis from 447 to 432 BCE; the Greeks beat the Persians at Marathon in 490 BCE; 300 Spartans under King Leonidas held the Persians for three days at Thermopylae in 480 BCE; the Greek fleet won at Salamis in 480 BCE; Alexander the Great lived 356 to 323 BCE and spread Greek culture; the page credits Greece with philosophy, drama, the Olympic Games and democracy (checked 21 Dec 2026).", url: "https://www.worldhistory.org/greece/" },
    { id: "WHE-GREECE-WOMEN", text: "World History Encyclopedia, Ancient Greece: women in ancient Greece, outside Sparta, had almost no rights and no political or legal power (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Ancient_Greece/" },
    { id: "HA-OLYMPICS", text: "Historical Association, Teaching the Ancient Greeks: according to tradition the Olympic Games began in 776 BC, with male athletes from the whole Hellenic world competing at Olympia (checked 21 Dec 2026).", url: "https://www.history.org.uk/resource/3876" },
    { id: "SCHOLASTIC-GREECE", text: "Scholastic, Ancient Greece activity ideas for KS2: there were many city-states and a united Greece did not exist; Athens was outward-looking and sought contact with the world beyond; Sparta forbade travel and denied entry to people from beyond the city-state (checked 21 Dec 2026).", url: "https://resource-bank.scholastic.co.uk/content/300" }
  ],
  levels: [
    {
      n: 1, think: "place", skill: "where-and-when",
      lesson: [
        { say: "You are in Athens, in Greece, about 2,450 years ago. Above the city, on a hill called the Acropolis, a great temple has just been finished. It is the Parthenon.", svg: templeSVG("The Parthenon, Athens") },
        { say: "Greece was not one country. It was split into city-states called poleis. Each had its own government. Athens and Sparta were the two most famous.", svg: greeceMapSVG("City-states", "all"),
          predict: P("What were Greek city-states called?", ["Poleis", "Pyramids", "Quipus"], 0, "City-states were called poleis.") },
        { say: "The Parthenon was built from 447 to 432 BC. Here is the ribbon of time. Slide to Greece and compare it with the pyramids and Rome.", draw: function (el) { return drawRibbon(el, { from: -3000, to: 2026, ids: ["giza", "parthenon", "rome", "today"], focus: "parthenon" }); } },
        { say: "Greek ideas are still with us. Philosophy, drama, the Olympic Games and democracy all come from Ancient Greece.", svg: greeceMapSVG("Ideas that last", "Olympia"),
          predict: P("Which of these came from Ancient Greece?", ["Democracy", "Quipus", "Pyramids"], 0, "The page credits Greece with democracy.") }
      ],
      do: { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the map and the ribbon.", cases: [
        { story: "Where the Greeks lived.", slots: [
          SL("Ancient Greece was in...", "Europe", [["South America", "place-swap"], ["Africa", "place-swap"]], "Look at the map."),
          SL("The two most famous city-states were Athens and...", "Sparta", [["Rome", "place-swap"], ["Giza", "place-swap"]], "Another city-state."),
          SL("A Greek city-state was called a...", "polis", [["pyramid", "mix-up"], ["quipu", "mix-up"]], "The plural is poleis."),
          SL("Greece was...", "split into many city-states", [["one united country", "overclaim"], ["one huge city", "overclaim"]], "Each had its own government.")] },
        { story: "When the Greeks lived.", slots: [
          SL("The Parthenon was built about...", "2,450 years ago", [["245 years ago", "time-scale-small"], ["24,500 years ago", "time-scale-large"]], "447 to 432 BC."),
          SL("The Parthenon stands in...", "Athens", [["Cusco", "place-swap"], ["Rome", "place-swap"]], "On the Acropolis."),
          SL("Compared with the pyramids, Greece is...", "newer", [["older", "time-direction"], ["the same age", "time-direction"]], "Look at the ribbon."),
          SL("Compared with Rome, the Parthenon is...", "older", [["newer", "time-direction"], ["the same age", "time-direction"]], "Look at the ribbon.")] }
      ] } },
      quiz: [
        Q("What was a Greek city-state called?", "A polis", [["A pyramid", "mix-up"], ["A quipu", "mix-up"]], "Greek city-states were called poleis.", "WHE-GREECE"),
        Q("Which were the two most famous city-states?", "Athens and Sparta", [["Rome and Cusco", "place-swap"], ["Giza and Ur", "place-swap"]], "Athens and Sparta were the two most famous.", "WHE-GREECE"),
        Q("Was Ancient Greece one united country?", "No. It was many city-states", [["Yes, always", "overclaim"], ["Yes, one big city", "overclaim"]], "A united Greece did not exist.", "SCHOLASTIC-GREECE"),
        Q("About when was the Parthenon built?", "From 447 to 432 BC", [["From 447 to 432 AD", "time-direction"], ["From 1447 to 1432", "time-scale-small"]], "The Parthenon was built from 447 to 432 BCE.", "WHE-GREECE"),
        Q("Which of these came from Ancient Greece?", "Democracy", [["Quipus", "mix-up"], ["Terraces", "mix-up"]], "Greece is credited with democracy.", "WHE-GREECE")
      ]
    },
    {
      n: 2, think: "apply", skill: "athens-and-sparta",
      lesson: [
        { say: "Athens and Sparta were both Greek. But they were very different places. Athens looked outwards. It sought contact with the world beyond.", svg: citiesSVG("Athens and Sparta", "athens") },
        { say: "Sparta was the opposite. It forbade travel and kept out people from beyond the city.", svg: citiesSVG("Athens and Sparta", "sparta"),
          predict: P("Which city forbade travel?", ["Sparta", "Athens", "Neither"], 0, "Sparta forbade travel and denied entry to outsiders.") },
        { say: "Each city led a group of allies. Athens led the Delian League. Sparta led the Peloponnesian League. Later, in a long war from 431 to 404 BC, Sparta won and Athens was left in ruins.", svg: greeceMapSVG("Two leagues", "all"),
          predict: P("Who won the Second Peloponnesian War?", ["Sparta", "Athens", "Rome"], 0, "Athens was left in ruins and Sparta won.") }
      ],
      do: { engine: "sort", cfg: { title: "Athens or Sparta?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think about who looked outwards and who kept outsiders out.",
        bins: [{ id: "athens", label: "Athens" }, { id: "sparta", label: "Sparta" }],
        items: [{ id: "a1", label: "Looked outwards", icon: "", bin: "athens" }, { id: "a2", label: "Set up democracy", icon: "", bin: "athens" }, { id: "a3", label: "Led the Delian League", icon: "", bin: "athens" }, { id: "s1", label: "Forbade travel", icon: "", bin: "sparta" }, { id: "s2", label: "Denied entry to outsiders", icon: "", bin: "sparta" }, { id: "s3", label: "Led the Peloponnesian League", icon: "", bin: "sparta" }] } },
      quiz: [
        Q("Which city looked outwards and sought contact with other places?", "Athens", [["Sparta", "name-swap"], ["Cusco", "place-swap"]], "Athens was outward-looking.", "SCHOLASTIC-GREECE"),
        Q("Which city forbade travel?", "Sparta", [["Athens", "name-swap"], ["Rome", "place-swap"]], "Sparta forbade travel and denied entry to outsiders.", "SCHOLASTIC-GREECE"),
        Q("Which city led the Delian League?", "Athens", [["Sparta", "name-swap"], ["Giza", "place-swap"]], "Athens led the Delian League.", "WHE-GREECE"),
        Q("Who won the Second Peloponnesian War?", "Sparta", [["Athens", "name-swap"], ["Persia", "name-swap"]], "Sparta won and Athens was left in ruins.", "WHE-GREECE"),
        Q("What was Ancient Greece split into?", "City-states", [["One country", "overclaim"], ["Pyramids", "mix-up"]], "Greece was split into city-states called poleis.", "WHE-GREECE", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "voting-and-games",
      lesson: [
        { say: "In Athens, about 508 BC, a leader called Cleisthenes changed how the city was run. His reforms set up democracy. The word means rule by the people.", svg: assemblySVG("The first democracy", "vote") },
        { say: "Democracy in Athens gave all male citizens over twenty a voice in government. That was not everyone. Women in ancient Greece, outside Sparta, had almost no political power.", svg: assemblySVG("Who could vote?", "who"),
          predict: P("Who could vote in Athens?", ["Male citizens over twenty", "Everyone in Greece", "Only children"], 0, "Democracy gave all male citizens over twenty a voice.") },
        { say: "The Greeks also held the Olympic Games at Olympia. According to tradition they began in 776 BC. Male athletes came from the whole Greek world.", svg: greeceMapSVG("Olympia", "Olympia"),
          predict: P("Where were the ancient Olympic Games held?", ["Olympia", "Cusco", "Giza"], 0, "The Games were held at Olympia.") }
      ],
      do: { engine: "predict", cfg: { title: "Predict the Greek way", beats: [
        { say: "A city needs to decide whether to build a new ship.", svg: assemblySVG("A big decision"), reveal: assemblySVG("Citizens vote", "vote"), predict: P("In Athens, how might it be decided?", ["Male citizens vote", "One king decides in secret", "A computer decides"], 0, "Democracy gave male citizens a voice.") },
        { say: "A woman in Athens wants to speak at the assembly.", svg: assemblySVG("Can she vote?", "who"), reveal: assemblySVG("Not allowed", "who"), predict: P("What does the evidence say?", ["Women had almost no political power", "Women ran the city", "Women led the army"], 0, "Women had almost no political power outside Sparta.") },
        { say: "Athletes from many city-states travel to a sacred place for a festival.", svg: greeceMapSVG("A festival", "Olympia"), reveal: greeceMapSVG("Olympia", "Olympia"), predict: P("Where do they go?", ["Olympia", "Cusco", "Rome"], 0, "The ancient Games were at Olympia.") }
      ] } },
      quiz: [
        Q("Who set up democracy in Athens about 508 BC?", "Cleisthenes", [["Zeus", "mix-up"], ["Julius Caesar", "name-swap"]], "Cleisthenes' reforms set up democracy.", "WHE-GREECE"),
        Q("Who could vote in Athenian democracy?", "Male citizens over twenty", [["Everyone in Greece", "overclaim"], ["Only soldiers", "overclaim"]], "All male citizens over twenty had a voice.", "WHE-GREECE"),
        Q("What political power did women have outside Sparta?", "Almost none", [["Total power", "overclaim"], ["They chose the king", "overclaim"]], "They had almost no political or legal power.", "WHE-GREECE-WOMEN"),
        Q("According to tradition, when did the Olympic Games begin?", "776 BC", [["776 AD", "time-direction"], ["1776", "time-scale-small"]], "Tradition says 776 BC.", "HA-OLYMPICS"),
        Q("Which city was Athens' great rival?", "Sparta", [["Cusco", "place-swap"], ["Giza", "place-swap"]], "Athens and Sparta were the two most famous.", "WHE-GREECE", true)
      ]
    },
    {
      n: 4, think: "evidence", skill: "fix-the-claim",
      lesson: [
        { say: "Time to check claims. Some people say Greece was one country with one ruler. It was not. It was many city-states, each with its own government.", svg: greeceMapSVG("Many city-states", "all") },
        { say: "Some people say everyone in Athens could vote. The evidence says only male citizens over twenty. That is why we say Athens was a democracy with limits.", svg: assemblySVG("Not everyone", "who") },
        { say: "Some people say the Olympic Games began in 1896. That is the first modern Games. The ancient Games began, by tradition, in 776 BC.", svg: greeceMapSVG("Two Olympic dates", "Olympia") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Mia says: Ancient Greece was one united country.", "Is Mia right?", "No. It was many city-states", [["Yes. One country", "overclaim"], ["Yes. One city", "overclaim"]], "A united Greece did not exist.", "SCHOLASTIC-GREECE"),
        CL("Noah says: Every person in Athens could vote.", "Is Noah right?", "No. Only male citizens over twenty", [["Yes. Everyone", "overclaim"], ["Yes. All children", "overclaim"]], "The vote was limited.", "WHE-GREECE"),
        CL("Eli says: The first ever Olympic Games were in 1896.", "Is Eli right?", "No. Those were the first modern Games", [["Yes. In Athens in 776 BC", "time-direction"], ["Yes. In Rome", "place-swap"]], "Tradition dates the ancient Games to 776 BC.", "HA-OLYMPICS")
      ] } },
      quiz: [
        Q("Did Greece have one ruler for the whole country?", "No. Each city-state had its own government", [["Yes. One king", "overclaim"], ["Yes. One emperor", "overclaim"]], "Each polis had its own government.", "WHE-GREECE"),
        Q("Could everyone vote in Athens?", "No. Only male citizens over twenty", [["Yes. Everyone", "overclaim"], ["Yes. Only women", "overclaim"]], "Only male citizens over twenty could.", "WHE-GREECE"),
        Q("When do traditions say the ancient Olympic Games began?", "776 BC", [["1896", "time-scale-small"], ["776 AD", "time-direction"]], "Tradition says 776 BC.", "HA-OLYMPICS"),
        Q("Was Sparta open to visitors from beyond the city?", "No. It denied entry to them", [["Yes. Everyone was welcome", "overclaim"], ["Yes. It built hotels", "time-direction"]], "Sparta denied entry to outsiders.", "SCHOLASTIC-GREECE"),
        Q("Who won the Second Peloponnesian War?", "Sparta", [["Athens", "name-swap"], ["Persia", "name-swap"]], "Sparta won and Athens was left in ruins.", "WHE-GREECE", true)
      ]
    },
    {
      n: 5, think: "explain", skill: "one-story",
      lesson: [
        { say: "Join it up. In 490 BC the Greeks beat the Persians at Marathon. In 480 BC 300 Spartans held the Persians for three days at Thermopylae. The same year the Greek fleet won at Salamis.", svg: persianSVG("The Persian Wars") },
        { say: "The Parthenon went up soon after, from 447 to 432 BC. Then the cities fought each other. Sparta won the long war in 404 BC.", svg: templeSVG("A temple, then a war") },
        { say: "Later Alexander the Great, who lived from 356 to 323 BC, spread Greek culture across the lands he conquered. Greek ideas about philosophy, drama and democracy are still with us.", svg: greeceMapSVG("A lasting legacy", "all") }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Think about wars, buildings and ideas.", cases: [
        { story: "The Persian Wars.", slots: [
          SL("The Greeks beat the Persians at Marathon in...", "490 BC", [["490 AD", "time-direction"], ["1490", "time-scale-small"]], "Before the Parthenon."),
          SL("At Thermopylae 300 Spartans held the Persians for...", "three days", [["three years", "time-scale-large"], ["three minutes", "time-scale-small"]], "Led by King Leonidas."),
          SL("At Salamis the Greek...", "fleet won", [["army lost", "time-direction"], ["pyramid fell", "mix-up"]], "A sea battle."),
          SL("These wars were fought against...", "Persia", [["Rome", "name-swap"], ["the Incas", "name-swap"]], "An empire in the east.")] },
        { story: "What Greece left behind.", slots: [
          SL("The Parthenon was built in...", "Athens", [["Cusco", "place-swap"], ["Giza", "place-swap"]], "On the Acropolis."),
          SL("Alexander the Great spread...", "Greek culture", [["quipus", "mix-up"], ["terraces", "mix-up"]], "Across his conquests."),
          SL("Greece is credited with philosophy, drama and...", "democracy", [["pyramids", "mix-up"], ["quipus", "mix-up"]], "Rule by the people."),
          SL("The ancient Olympic Games were held at...", "Olympia", [["Cusco", "place-swap"], ["Giza", "place-swap"]], "According to tradition from 776 BC.")] }
      ] } },
      quiz: [
        Q("Who did the Greeks beat at Marathon in 490 BC?", "The Persians", [["The Romans", "name-swap"], ["The Incas", "name-swap"]], "The Greeks defeated the Persians at Marathon.", "WHE-GREECE"),
        Q("How long did 300 Spartans hold the Persians at Thermopylae?", "Three days", [["Three years", "time-scale-large"], ["Three minutes", "time-scale-small"]], "They held them for three days.", "WHE-GREECE"),
        Q("Who spread Greek culture across the lands he conquered?", "Alexander the Great", [["Cleisthenes", "name-swap"], ["Julius Caesar", "name-swap"]], "Alexander spread Greek culture.", "WHE-GREECE"),
        Q("Which of these is credited to Ancient Greece?", "Philosophy and drama", [["Quipus", "mix-up"], ["Terraces", "mix-up"]], "Greece is credited with philosophy and drama.", "WHE-GREECE"),
        Q("Which of these was a Greek polis?", "Athens", [["Cusco", "place-swap"], ["Giza", "place-swap"]], "Athens was a polis.", "WHE-GREECE", true)
      ]
    }
  ]
});
