// The Aztecs (Tenochtitlan). Social studies. Status draft.

defTopic({
  id: "his-aztec",
  subject: "social",
  year: 5,
  strand: "Americas before Columbus",
  title: "The Aztecs",
  status: "draft",
  sources: [
    { id: "WHE-AZTEC", text: "World History Encyclopedia, Aztec Civilization: the traditional date for founding Tenochtitlan on Lake Texcoco is 1345; the Triple Alliance of Tenochtitlan, Texcoco and Tlacopan formed in 1428 after Azcapotzalco was defeated; Tenochtitlan had at least 200,000 inhabitants by the early 16th century; chinampas were raised and flooded fields that greatly increased farming; large canals crisscrossed the city; spoils and regular tribute were taken from conquered areas; Moctezuma II ruled 1502 to 1520; Tenochtitlan fell on 13 August 1521; the Aztecs left native books called codices (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Aztec_Empire/" },
    { id: "NG-AZTEC", text: "National Geographic, Who were the Aztec: the name Aztec was first coined by an outsider; the Aztec called themselves the Mexica; the Triple Alliance ruled Mesoamerica until its defeat by the Spanish in 1521; Tenochtitlan lies under Mexico City today (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/history/history-magazine/article/who-were-the-aztec" },
    { id: "HISTORY-CORTES", text: "History.com, How Hernan Cortes conquered the Aztec Empire: Cortes and the Spanish first reached the Aztec capital on 8 November 1519; the city was besieged and destroyed in 1521 (checked 21 Dec 2026).", url: "https://www.history.com/news/hernan-cortes-conquered-aztec-empire" },
    { id: "WHE-FALL", text: "World History Encyclopedia, The Fall of Tenochtitlan: the city fell on 13 August 1521; the Spanish had superior weapons and tactics; the Tlaxcala became allies of the Spanish; there was no shortage of hatred for the Aztecs among the peoples of Mesoamerica; the empire was built on coercion and tribute from conquered peoples (checked 21 Dec 2026).", url: "https://www.worldhistory.org/article/2028/the-fall-of-tenochtitlan/" }
  ],
  levels: [
    {
      n: 1, think: "place", skill: "where-and-when",
      lesson: [
        { say: "You are in Tenochtitlan, in Mexico, about 525 years ago. It is a great city built on an island in a lake. Today Mexico City stands on the same spot.", svg: lakeCitySVG("Tenochtitlan on Lake Texcoco") },
        { say: "The people we call the Aztecs called themselves the Mexica. The name Aztec was first used by outsiders.", svg: mesoMapSVG("Mexico"),
          predict: P("What did the Aztecs call themselves?", ["The Mexica", "The Inca", "The Romans"], 0, "The Aztec called themselves the Mexica.") },
        { say: "By tradition Tenochtitlan was founded in 1345. By the early 1500s at least 200,000 people lived there. Here is the ribbon of time. Slide to the Aztecs and compare them with the Inca.", draw: function (el) { return drawRibbon(el, { from: 1200, to: 2026, ids: ["tenoch", "machu", "tenfall", "today"], focus: "tenoch", ppy: 1.6 }); } },
        { say: "In 1428 three cities joined together. They were Tenochtitlan, Texcoco and Tlacopan. They were called the Triple Alliance.", svg: allianceSVG("Three cities"),
          predict: P("How many cities formed the Triple Alliance?", ["Three", "Thirty", "Three hundred"], 0, "Three cities: Tenochtitlan, Texcoco and Tlacopan.") }
      ],
      do: { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the map and the ribbon.", cases: [
        { story: "Where the Aztecs lived.", slots: [
          SL("The Aztec capital was...", "Tenochtitlan", [["Cusco", "name-swap"], ["Athens", "place-swap"]], "On Lake Texcoco."),
          SL("It stood on...", "an island in a lake", [["a mountain top", "place-swap"], ["a desert", "place-swap"]], "Lake Texcoco."),
          SL("The Aztecs lived in...", "Mexico", [["Greece", "place-swap"], ["Egypt", "place-swap"]], "North America."),
          SL("The Aztecs called themselves the...", "Mexica", [["Inca", "name-swap"], ["Maya", "name-swap"]], "A name that outsiders changed.")] },
        { story: "When and how big.", slots: [
          SL("By tradition the capital was founded in...", "1345", [["1045 BC", "time-direction"], ["1945", "time-scale-small"]], "About 680 years ago."),
          SL("The Triple Alliance began in...", "1428", [["1028 BC", "time-direction"], ["1928", "time-scale-small"]], "Three cities joined."),
          SL("At least how many people lived in the capital?", "200,000", [["200", "time-scale-small"], ["200 million", "time-scale-large"]], "By the early 1500s."),
          SL("Compared with the Inca, the Aztecs were...", "alive at about the same time", [["thousands of years earlier", "time-direction"], ["thousands of years later", "time-direction"]], "Look at the ribbon.")] }
      ] } },
      quiz: [
        Q("What was the Aztec capital called?", "Tenochtitlan", [["Cusco", "name-swap"], ["Athens", "place-swap"]], "The capital was Tenochtitlan.", "WHE-AZTEC"),
        Q("What did the Aztecs call themselves?", "The Mexica", [["The Inca", "name-swap"], ["The Greeks", "name-swap"]], "The Aztec called themselves the Mexica.", "NG-AZTEC"),
        Q("Where was Tenochtitlan built?", "On Lake Texcoco", [["On a mountain peak", "place-swap"], ["In a desert", "place-swap"]], "It was built on Lake Texcoco.", "WHE-AZTEC"),
        Q("When did the Triple Alliance form?", "1428", [["1028 BC", "time-direction"], ["1928", "time-scale-small"]], "The Triple Alliance formed in 1428.", "WHE-AZTEC"),
        Q("What stands where Tenochtitlan once stood?", "Mexico City", [["Rome", "place-swap"], ["Cusco", "place-swap"]], "Tenochtitlan lies under Mexico City.", "NG-AZTEC")
      ]
    },
    {
      n: 2, think: "apply", skill: "farming-on-the-lake",
      lesson: [
        { say: "Tenochtitlan was surrounded by water. Where could farmers grow food? They made chinampas. These were raised and flooded fields.", svg: lakeCitySVG("Chinampas", "chinampa") },
        { say: "Chinampas greatly increased how much food the Aztecs could grow. Large canals crisscrossed the city, so people could move around by water.", svg: lakeCitySVG("Canals and fields", "all"),
          predict: P("What were chinampas?", ["Raised and flooded fields", "Knotted strings", "Stone temples"], 0, "Chinampas were raised and flooded fields.") },
        { say: "The Inca farmed on mountains with terraces. The Aztecs farmed on a lake with chinampas. Both found a way to grow food where the land was hard to use.", svg: lakeCitySVG("Two answers", "chinampa"),
          predict: P("Which method did the Aztecs use?", ["Chinampas on the lake", "Terraces on mountains", "Irrigation from the Nile"], 0, "The Aztecs used chinampas.") }
      ],
      do: { engine: "sort", cfg: { title: "Lake or mountain?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Chinampas and canals belong to the Aztecs. Terraces belong to the Inca.",
        bins: [{ id: "lake", label: "Aztec lake city" }, { id: "mountain", label: "Inca mountains" }],
        items: [{ id: "l1", label: "Chinampas", icon: "", bin: "lake" }, { id: "l2", label: "Raised flooded fields", icon: "", bin: "lake" }, { id: "l3", label: "Canals through the city", icon: "", bin: "lake" }, { id: "m1", label: "Terraces", icon: "", bin: "mountain" }, { id: "m2", label: "Steps cut into hills", icon: "", bin: "mountain" }, { id: "m3", label: "Quipu", icon: "", bin: "mountain" }] } },
      quiz: [
        Q("What were chinampas?", "Raised and flooded fields", [["Knotted strings", "mix-up"], ["Stone temples", "mix-up"]], "Chinampas were raised and flooded fields.", "WHE-AZTEC"),
        Q("What did chinampas do?", "Greatly increased the food the Aztecs could grow", [["Stopped all farming", "overclaim"], ["Made the lake dry", "overclaim"]], "They greatly increased agricultural capacity.", "WHE-AZTEC"),
        Q("What crisscrossed the city?", "Large canals", [["Railways", "time-direction"], ["Motorways", "time-direction"]], "Large canals crisscrossed the city.", "WHE-AZTEC"),
        Q("Which farming idea belongs to the Aztecs?", "Chinampas", [["Terraces", "mix-up"], ["Quipu", "mix-up"]], "Chinampas were Aztec fields on the lake.", "WHE-AZTEC"),
        Q("What was the Aztec capital called?", "Tenochtitlan", [["Cusco", "name-swap"], ["Athens", "place-swap"]], "The capital was Tenochtitlan.", "WHE-AZTEC", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "alliance-and-tribute",
      lesson: [
        { say: "In 1428 a city called Azcapotzalco was defeated. The winners were Texcoco, Tenochtitlan and a few smaller cities. Together with Tlacopan they formed the Triple Alliance.", svg: allianceSVG("The Triple Alliance") },
        { say: "As the empire grew, it took tribute from conquered areas. Tribute means regular payments of goods. Spoils of war were shared among the three cities.", svg: mesoMapSVG("Tribute flows in"),
          predict: P("What is tribute?", ["Regular payments from conquered areas", "A kind of boat", "A type of farm"], 0, "Regular tribute was taken from conquered areas.") },
        { say: "Over time Tenochtitlan came to dominate the alliance. Its ruler became the supreme ruler, a kind of high king.", svg: allianceSVG("One city rises"),
          predict: P("Which city came to dominate?", ["Tenochtitlan", "Texcoco", "Azcapotzalco"], 0, "Tenochtitlan came to dominate the Alliance.") }
      ],
      do: { engine: "predict", cfg: { title: "Predict the Aztec way", beats: [
        { say: "Three cities beat a rival in 1428 and want to work together.", svg: allianceSVG("A new partnership"), reveal: allianceSVG("The Triple Alliance"), predict: P("What do they form?", ["The Triple Alliance", "A railway", "A school"], 0, "They formed the Triple Alliance in 1428.") },
        { say: "A conquered town must pay the empire every year.", svg: mesoMapSVG("A conquered town"), reveal: mesoMapSVG("Tribute is paid"), predict: P("What does it send?", ["Tribute", "Cheques", "Postcards"], 0, "Regular tribute was extracted from conquered areas.") },
        { say: "A conquered neighbour watches the empire grow.", svg: mesoMapSVG("A watching neighbour"), reveal: mesoMapSVG("Resentment"), predict: P("How do many conquered peoples feel?", ["They resent it", "They are delighted", "They do not notice"], 0, "There was no shortage of hatred for the Aztecs.") }
      ] } },
      quiz: [
        Q("Which cities formed the Triple Alliance?", "Tenochtitlan, Texcoco and Tlacopan", [["Athens, Sparta and Rome", "name-swap"], ["Cusco, Quito and Lima", "name-swap"]], "The three cities were Tenochtitlan, Texcoco and Tlacopan.", "WHE-AZTEC"),
        Q("What is tribute?", "Regular payments from conquered areas", [["A kind of boat", "mix-up"], ["A type of farm", "mix-up"]], "Regular tribute was taken from conquered areas.", "WHE-AZTEC"),
        Q("Which city came to dominate the Alliance?", "Tenochtitlan", [["Texcoco", "name-swap"], ["Azcapotzalco", "name-swap"]], "Tenochtitlan came to dominate.", "WHE-AZTEC"),
        Q("What did the ruler of Tenochtitlan become?", "A high king", [["A pharaoh", "name-swap"], ["A consul", "name-swap"]], "Its ruler became a supreme high king.", "WHE-AZTEC"),
        Q("What were chinampas?", "Raised and flooded fields", [["Knotted strings", "mix-up"], ["Stone temples", "mix-up"]], "Chinampas were raised and flooded fields.", "WHE-AZTEC", true)
      ]
    },
    {
      n: 4, think: "evidence", skill: "fix-the-claim",
      lesson: [
        { say: "Time to check claims. Some people say the Aztecs called themselves Aztecs. They did not. The name was first used by outsiders. They called themselves the Mexica.", svg: mesoMapSVG("The Mexica") },
        { say: "Some people say the Aztecs had no books. They did. They left painted books called codices. Much of what we know comes from them.", svg: codexSVG("Codices") },
        { say: "Some people say Cortes beat the Aztec Empire alone. Historians point to Spanish weapons and tactics, but also to allies such as the Tlaxcala, and to anger among the peoples the Aztecs ruled.", svg: mesoMapSVG("Many causes") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Mia says: The Aztecs always called themselves Aztecs.", "Is Mia right?", "No. They called themselves the Mexica", [["Yes. Always", "overclaim"], ["Yes. Inca", "name-swap"]], "The name Aztec was first used by outsiders.", "NG-AZTEC"),
        CL("Noah says: The Aztecs left no books.", "Is Noah right?", "No. They left codices", [["Yes. None at all", "overclaim"], ["Yes. Only quipu", "mix-up"]], "Native books called codices survive.", "WHE-AZTEC"),
        CL("Eli says: The Spanish won for just one reason.", "Is Eli right?", "No. Weapons, allies and anger at the Aztecs all mattered", [["Yes. Only weapons", "overclaim"], ["Yes. Only luck", "overclaim"]], "Historians point to several causes.", "WHE-FALL")
      ] } },
      quiz: [
        Q("What did the Aztecs call themselves?", "The Mexica", [["The Maya", "name-swap"], ["The Greeks", "name-swap"]], "The Aztec called themselves the Mexica.", "NG-AZTEC"),
        Q("What are codices?", "Painted books", [["Stone walls", "mix-up"], ["Boats", "mix-up"]], "Codices are native books.", "WHE-AZTEC"),
        Q("Who became allies of the Spanish?", "The Tlaxcala", [["The Greeks", "name-swap"], ["The Romans", "name-swap"]], "The Tlaxcala became allies.", "WHE-FALL"),
        Q("How did many conquered peoples feel about the Aztecs?", "Angry", [["Delighted", "overclaim"], ["Sleepy", "overclaim"]], "There was no shortage of hatred.", "WHE-FALL"),
        Q("Which cities formed the Triple Alliance?", "Tenochtitlan, Texcoco and Tlacopan", [["Athens, Sparta and Rome", "name-swap"], ["Cusco, Quito and Lima", "name-swap"]], "The three cities were Tenochtitlan, Texcoco and Tlacopan.", "WHE-AZTEC", true)
      ]
    },
    {
      n: 5, think: "explain", skill: "rise-and-fall",
      lesson: [
        { say: "Put the story in order. About 1345 by tradition, Tenochtitlan is founded. In 1428 the Triple Alliance forms. The empire grows and takes tribute.", svg: chainSVG(["Tenochtitlan founded about 1345", "Triple Alliance forms in 1428", "The empire grows and takes tribute", "The Spanish arrive in 1519"]) },
        { say: "Cortes and the Spanish first reached the capital on 8 November 1519. Moctezuma II, who ruled from 1502, died in June 1520.", svg: mesoMapSVG("Strangers arrive") },
        { say: "The Spanish and their allies besieged the city. Tenochtitlan fell on 13 August 1521. Mexico City was later built on the same spot.", svg: lakeCitySVG("The city falls") }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Think about the order of events.", cases: [
        { story: "The rise.", slots: [
          SL("The capital was founded by tradition in...", "1345", [["1045 BC", "time-direction"], ["1945", "time-scale-small"]], "On Lake Texcoco."),
          SL("The Triple Alliance formed in...", "1428", [["1028 BC", "time-direction"], ["1928", "time-scale-small"]], "After Azcapotzalco lost."),
          SL("Conquered areas paid...", "tribute", [["rent to the Spanish", "time-direction"], ["nothing", "overclaim"]], "Regular payments."),
          SL("Farmers grew more food using...", "chinampas", [["terraces on the lake", "mix-up"], ["quipu", "mix-up"]], "Raised flooded fields.")] },
        { story: "The fall.", slots: [
          SL("Cortes first reached the capital in...", "1519", [["1319", "time-scale-small"], ["1919", "time-scale-small"]], "In November."),
          SL("Tenochtitlan fell in...", "1521", [["1321", "time-scale-small"], ["1921", "time-scale-small"]], "In August."),
          SL("The Spanish had help from...", "allies such as the Tlaxcala", [["no one", "overclaim"], ["the Inca", "name-swap"]], "Many peoples resented the Aztecs."),
          SL("Today the old city lies under...", "Mexico City", [["Rome", "place-swap"], ["Cusco", "place-swap"]], "A modern capital.")] }
      ] } },
      quiz: [
        Q("When did Tenochtitlan fall?", "13 August 1521", [["13 August 1021", "time-scale-small"], ["13 August 1921", "time-scale-small"]], "Tenochtitlan fell on 13 August 1521.", "WHE-FALL"),
        Q("When did Cortes first reach the capital?", "8 November 1519", [["8 November 1219", "time-scale-small"], ["8 November 1919", "time-scale-small"]], "The Spanish reached the capital in November 1519.", "HISTORY-CORTES"),
        Q("Which people became allies of the Spanish?", "The Tlaxcala", [["The Greeks", "name-swap"], ["The Romans", "name-swap"]], "The Tlaxcala became allies.", "WHE-FALL"),
        Q("Was the Aztec Empire built on tribute?", "Yes. Conquered peoples had to pay", [["No. It paid everyone", "overclaim"], ["No. It had no neighbours", "overclaim"]], "The empire relied on tribute from conquered peoples.", "WHE-FALL"),
        Q("What do codices tell us?", "What Aztec life was like", [["How to fly", "overclaim"], ["How to cook pizza", "time-direction"]], "Codices are an important source.", "WHE-AZTEC", true)
      ]
    }
  ]
});
