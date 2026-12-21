// The Inca Empire (Machu Picchu). Social studies. Status draft.

defTopic({
  id: "his-inca",
  subject: "social",
  year: 5,
  strand: "Americas before Columbus",
  title: "The Incas",
  status: "draft",
  sources: [
    { id: "WHE-INCA", text: "World History Encyclopedia, Inca Civilization: the Inca civilisation flourished in ancient Peru between about 1400 and 1533 CE; the empire eventually extended from Quito in the north to Santiago in the south and was the largest empire in the Americas; it ruled about 10 million subjects who spoke over 30 languages; the quipu was a knotted-cord record that could hold decimal numbers up to 10,000; terraces expanded farmable land, especially for maize (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Inca" },
    { id: "NG-KIDS-INCA", text: "National Geographic Kids, Inca civilization: the capital was Cusco; Machu Picchu was ordered built around 1450; under Topa Inca Yupanqui the Inca ruled a very large population (population figures vary by source; see WHE-INCA); two main highways ran along the coast and the Andes, with tunnels, bridges and storehouses; Pizarro led about 180 Spanish (checked 21 Dec 2026).", url: "https://kids.nationalgeographic.com/history/article/inca-civilization" },
    { id: "SMART-INKA", text: "Smarthistory, Inka: roads (the Qhapaq Nan) were for official business; message runners were stationed at intervals along them; messages were encoded in knotted strings called quipu; knowledge of quipu is limited (checked 21 Dec 2026).", url: "https://smarthistory.org/?p=22265" },
    { id: "LUMEN-INCA", text: "Lumen Learning, The Inca People: terraced farms in the Andes let the Inca grow about seventy crops; crops included maize, quinoa, tomatoes and peanuts; quipus recorded taxes, goods and labour; the Inca also ate fish, guinea pigs and camelid meat; textiles were woven from llama and vicuna wool; Machu Picchu was built about 1450 using dry stone walls (checked 21 Dec 2026).", url: "https://courses.lumenlearning.com/tc3-boundless-worldhistory/chapter/the-inca/" },
    { id: "SI-INKA", text: "Smithsonian National Museum of the American Indian, Inka timeline: when the Spanish reached the empire in 1532, the Great Inka Road gave them easy access; the empire was already weakened by civil war and smallpox (checked 21 Dec 2026).", url: "https://americanindian.si.edu/nk360/inka-water/timeline/timeline.cshtml" },
    { id: "USHIST-INCA", text: "ushistory.org, Inca: the Inca could not write and used quipu, knotted strings, to keep records (checked 21 Dec 2026).", url: "https://www.ushistory.org/CIV/11c.asp" }
  ],
  levels: [
    {
      n: 1, think: "place", skill: "where-and-when",
      lesson: [
        { say: "You are high in the Andes mountains, in Peru, about 575 years ago. This is Machu Picchu, a mountain city of the Inca.", svg: terraceSVG("Machu Picchu in the Andes") },
        { say: "The Inca capital was Cusco. The empire stretched from Quito in the north to Santiago in the south. It was the largest empire in the Americas.", svg: incaMapSVG("The Inca Empire"),
          predict: P("What was the Inca capital?", ["Cusco", "Rome", "Giza"], 0, "The Inca capital was Cusco.") },
        { say: "Machu Picchu was ordered built around 1450. Here is the ribbon of time. Slide to the Inca and compare with Rome and the Maya.", draw: function (el) { return drawRibbon(el, { from: -3500, to: 2026, ids: ["giza", "rome", "chichen", "machu", "today"], focus: "machu" }); } },
        { say: "At its height, the Inca ruled about 10 million people. They spoke over 30 different languages.", svg: incaMapSVG("Millions of people"),
          predict: P("About how many people did the Inca rule?", ["About 10 million", "About 10 thousand", "About 10 hundred"], 0, "The Inca ruled about 10 million people.") }
      ],
      do: { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the map and the ribbon.", cases: [
        { story: "Where the Inca lived.", slots: [
          SL("The Inca lived in the...", "Andes mountains", [["Sahara desert", "place-swap"], ["Alps", "place-swap"]], "South America."),
          SL("Machu Picchu is in...", "Peru", [["Egypt", "place-swap"], ["Italy", "place-swap"]], "South America."),
          SL("The capital was...", "Cusco", [["Quito", "name-swap"], ["Rome", "place-swap"]], "The centre of the empire."),
          SL("Machu Picchu was built around...", "1450", [["1050 BC", "time-direction"], ["1950", "time-scale-small"]], "About 575 years ago.")] },
        { story: "How big was the empire?", slots: [
          SL("It was the largest empire in...", "the Americas", [["Asia", "place-swap"], ["Africa", "place-swap"]], "At that time."),
          SL("It stretched from Quito to...", "Santiago", [["Rome", "place-swap"], ["Giza", "place-swap"]], "North to south."),
          SL("The people spoke...", "over 30 languages", [["one language", "overclaim"], ["no language", "overclaim"]], "Many different groups."),
          SL("Compared with the Romans, the Inca are...", "much newer", [["much older", "time-direction"], ["the same age", "time-direction"]], "Look at the ribbon.")] }
      ] } },
      quiz: [
        Q("In which mountains was Machu Picchu?", "The Andes", [["The Alps", "place-swap"], ["The Himalayas", "place-swap"]], "Machu Picchu was in the Andes of Peru.", "NG-KIDS-INCA"),
        Q("What was the Inca capital?", "Cusco", [["Quito", "name-swap"], ["Rome", "place-swap"]], "The capital was Cusco.", "NG-KIDS-INCA"),
        Q("About when was Machu Picchu built?", "About 1450", [["About 1450 BC", "time-direction"], ["About 1950", "time-scale-small"]], "Machu Picchu was ordered built around 1450.", "NG-KIDS-INCA"),
        Q("Was the Inca empire the largest in the Americas?", "Yes, in its time", [["No, the smallest", "overclaim"], ["No, it was a village", "overclaim"]], "It was the largest empire in the Americas.", "WHE-INCA"),
        Q("About how many people did the Inca rule?", "About 10 million", [["About 10 thousand", "time-scale-small"], ["About 10 billion", "time-scale-large"]], "About 10 million.", "WHE-INCA")
      ]
    },
    {
      n: 2, think: "apply", skill: "farming-the-mountains",
      lesson: [
        { say: "The Andes are steep. Level ground is rare. So the Inca cut terraces into the hillsides, like giant green stairs.", svg: terraceSVG("Terraces") },
        { say: "Terrace farms helped the Inca grow about seventy different crops, such as maize, quinoa, tomatoes and peanuts.", svg: cropsSVG("Many crops"),
          predict: P("What did terraces let the Inca do?", ["Farm on steep mountains", "Fish in the sea", "Dig for dinosaurs"], 0, "Terraced farms let them use the mountain land.") },
        { say: "They also ate fish, guinea pigs and the meat of llamas. They wove cloth from llama and vicuna wool.", svg: animalsSVG("Animals and wool"),
          predict: P("What was cloth woven from?", ["Llama and vicuna wool", "Plastic", "Paper"], 0, "Textiles were woven from llama and vicuna wool.") }
      ],
      do: { engine: "sort", cfg: { title: "Crop or animal?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Plants are crops. Llamas and guinea pigs are animals.",
        bins: [{ id: "crop", label: "Crop" }, { id: "animal", label: "Animal" }],
        items: [{ id: "maize", label: "Maize", icon: "wheat", bin: "crop" }, { id: "quinoa", label: "Quinoa", icon: "", bin: "crop" }, { id: "tom", label: "Tomatoes", icon: "", bin: "crop" }, { id: "llama", label: "Llama", icon: "", bin: "animal" }, { id: "gpig", label: "Guinea pig", icon: "", bin: "animal" }] } },
      quiz: [
        Q("Why did the Inca build terraces?", "To farm on steep mountain slopes", [["To hold parties", "use-guess"], ["To catch fish", "use-guess"]], "Terraces let them grow crops on the mountains.", "LUMEN-INCA"),
        Q("About how many crops did the Inca grow?", "About seventy", [["About two", "time-scale-small"], ["About seven thousand", "time-scale-large"]], "Terraces helped grow around seventy crops.", "LUMEN-INCA"),
        Q("Which of these was an Inca crop?", "Quinoa", [["Llama", "mix-up"], ["Guinea pig", "mix-up"]], "Quinoa was an essential crop.", "LUMEN-INCA"),
        Q("What was Inca cloth woven from?", "Llama and vicuna wool", [["Plastic", "material-guess"], ["Paper", "material-guess"]], "Textiles used llama and vicuna wool.", "LUMEN-INCA"),
        Q("What was the Inca capital?", "Cusco", [["Quito", "name-swap"], ["Rome", "place-swap"]], "The capital was Cusco.", "NG-KIDS-INCA", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "roads-and-runners",
      lesson: [
        { say: "The empire was huge. How could news and orders travel? By road. Two main highways ran along the coast and the Andes.", svg: incaMapSVG("Two highways") },
        { say: "The roads had tunnels, bridges and storehouses. They were for official business. Runners were stationed along them.", svg: roadRunnerSVG("Roads and runners"),
          predict: P("Who carried messages along the roads?", ["Runners", "Aeroplanes", "Trains"], 0, "Message runners were stationed at regular intervals.") },
        { say: "The Inca did not write on paper. Their messages and records were in knotted strings called quipu.", svg: quipuSVG("A quipu"),
          predict: P("What is a quipu?", ["Knotted strings that keep records", "A kind of llama", "A mountain"], 0, "A quipu is a knotted string used to record information.") }
      ],
      do: { engine: "predict", cfg: { title: "Predict the Inca way", beats: [
        { say: "A leader far away needs a message from Cusco.", svg: roadRunnerSVG("A far-away message"), reveal: roadRunnerSVG("A runner carries it"), predict: P("How does it travel?", ["By runners on the roads", "By email", "By train"], 0, "Runners were stationed along the roads.") },
        { say: "A tax officer must record how many goods came in.", svg: quipuSVG("Counting goods"), reveal: quipuSVG("Knots as numbers"), predict: P("What does the officer use?", ["A quipu", "A calculator", "A notebook"], 0, "Quipus recorded taxes, goods and labour.") },
        { say: "A traveller on the road needs a place to rest.", svg: roadRunnerSVG("A tired traveller"), reveal: roadRunnerSVG("Storehouses"), predict: P("What did the roads include?", ["Storehouses and rest stops", "Petrol stations", "Hotels with lifts"], 0, "The roads had tunnels, bridges and storehouses.") }
      ] } },
      quiz: [
        Q("How many main highways ran through the empire?", "Two main highways", [["Zero", "overclaim"], ["Two hundred", "time-scale-large"]], "Two main highways ran along the coast and the Andes.", "NG-KIDS-INCA"),
        Q("Who carried messages along the roads?", "Runners", [["Pilots", "time-direction"], ["Sailors", "time-direction"]], "Message runners were stationed at intervals.", "SMART-INKA"),
        Q("What is a quipu?", "Knotted strings used to record information", [["A kind of llama", "mix-up"], ["A mountain", "mix-up"]], "Quipus encoded information in knots.", "SMART-INKA"),
        Q("What did quipus record?", "Taxes, goods and labour", [["Songs only", "overclaim"], ["Football scores", "time-direction"]], "Quipus recorded numerical information.", "LUMEN-INCA"),
        Q("Why did the Inca build terraces?", "To farm on steep mountain slopes", [["To hold parties", "use-guess"], ["To catch fish", "use-guess"]], "Terraces let them grow crops on the mountains.", "LUMEN-INCA", true)
      ]
    },
    {
      n: 4, think: "evidence", skill: "fix-the-claim",
      lesson: [
        { say: "Time to check claims. Some people say the Inca had no way to keep records. But they did. They used quipu.", svg: quipuSVG("Records in knots") },
        { say: "Some people say the Inca wrote with letters like ours. They did not. The Inca could not write in that way. They used knots.", svg: quipuSVG("Not letters") },
        { say: "Some people say the Spanish won only because they were strong. Historians also point to civil war and smallpox that had already weakened the empire. The roads even gave the Spanish easy access.", svg: causesSVG("Many causes") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Mia says: The Inca had no way to keep records.", "Is Mia right?", "No. They used quipu", [["Yes. No records at all", "overclaim"], ["Yes. Only paper", "time-direction"]], "Quipus recorded taxes, goods and labour.", "LUMEN-INCA"),
        CL("Noah says: The Inca wrote on paper with an alphabet.", "Is Noah right?", "No. They used knotted strings", [["Yes. Like us", "time-direction"], ["Yes. On computers", "time-direction"]], "The Inca used quipu, not writing.", "USHIST-INCA"),
        CL("Eli says: The Spanish won for just one reason.", "Is Eli right?", "No. The empire was weakened by civil war and smallpox too", [["Yes. Only strength", "overclaim"], ["Yes. Only luck", "overclaim"]], "Historians point to several causes.", "SI-INKA")
      ] } },
      quiz: [
        Q("What did the Inca use to keep records?", "Quipu", [["Paper books", "time-direction"], ["Computers", "time-direction"]], "Quipus recorded taxes, goods and labour.", "LUMEN-INCA"),
        Q("Did the Inca write with letters like ours?", "No. They used knotted strings", [["Yes, exactly like ours", "time-direction"], ["Yes, on phones", "time-direction"]], "The Inca did not write in that way.", "USHIST-INCA"),
        Q("What had weakened the empire when the Spanish arrived?", "Civil war and smallpox", [["A flood only", "overclaim"], ["Too many runners", "overclaim"]], "The empire was weakened by civil war and smallpox.", "SI-INKA"),
        Q("What helped the Spanish move quickly?", "The Inca road system", [["Aeroplanes", "time-direction"], ["Railways", "time-direction"]], "The Great Inka Road gave easy access.", "SI-INKA"),
        Q("What was the Inca capital?", "Cusco", [["Quito", "name-swap"], ["Rome", "place-swap"]], "The capital was Cusco.", "NG-KIDS-INCA", true)
      ]
    },
    {
      n: 5, think: "explain", skill: "one-system",
      lesson: [
        { say: "Join it up. Terraces fed people high in the mountains. Roads linked the empire. Runners carried messages. Quipus kept the records.", svg: chainSVG(["Terraces feed the people", "Roads link the empire", "Runners carry messages", "Quipus keep records"]) },
        { say: "Machu Picchu was built with dry stone walls. The stones fit together without mortar, so tightly that a knife could not slide in between.", svg: stonesSVG("Dry stone walls") },
        { say: "At its largest, about 10 million people spoke over 30 languages. Then, in 1532, the Spanish arrived. The empire fell.", svg: incaMapSVG("An empire ends") }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Think about food, roads and records.", cases: [
        { story: "How the empire worked.", slots: [
          SL("Terraces let farmers grow food on...", "steep mountains", [["flat deserts", "place-swap"], ["the sea", "place-swap"]], "The Andes."),
          SL("Roads let people and goods...", "travel across the empire", [["stay at home", "overclaim"], ["fly", "time-direction"]], "Official business."),
          SL("Runners carried...", "messages", [["trains", "time-direction"], ["planes", "time-direction"]], "Stationed along the roads."),
          SL("Quipus recorded...", "numbers such as taxes", [["films", "time-direction"], ["music videos", "time-direction"]], "Knotted strings.")] },
        { story: "How it ended.", slots: [
          SL("The Spanish arrived in...", "1532", [["1032 BC", "time-direction"], ["1932", "time-scale-small"]], "Led by Pizarro."),
          SL("The empire was already weakened by...", "civil war and smallpox", [["a heatwave only", "overclaim"], ["a volcano only", "overclaim"]], "Several causes."),
          SL("The roads gave the Spanish...", "easy access", [["no help", "overclaim"], ["nothing", "overclaim"]], "Roads help whoever uses them."),
          SL("Machu Picchu's walls fit together without...", "mortar", [["stones", "material-guess"], ["gold", "material-guess"]], "Dry stone.")] }
      ] } },
      quiz: [
        Q("What did terraces let the Inca do?", "Farm on steep mountains", [["Fish in the sea", "use-guess"], ["Dig for dinosaurs", "mix-up"]], "Terraced farms let them grow crops on the mountains.", "LUMEN-INCA"),
        Q("When did the Spanish arrive at the Inca Empire?", "1532", [["1032 BC", "time-direction"], ["1932", "time-scale-small"]], "The Spanish arrived in 1532.", "SI-INKA"),
        Q("What kind of walls did Machu Picchu have?", "Dry stone walls with no mortar", [["Glass walls", "material-guess"], ["Wooden walls", "material-guess"]], "The stones fit together tightly with no mortar.", "LUMEN-INCA"),
        Q("What carried messages along the Inca roads?", "Runners", [["Pilots", "time-direction"], ["Sailors", "time-direction"]], "Message runners were stationed at intervals.", "SMART-INKA", true),
        Q("About how many languages were spoken in the empire?", "More than 30", [["About 3", "time-scale-small"], ["About 3,000", "time-scale-large"]], "More than 30 different languages.", "WHE-INCA")
      ]
    }
  ]
});
