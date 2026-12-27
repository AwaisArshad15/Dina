// Science Year 4: Classification keys (Oak National Academy, Living things and the environment). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const SRC = [
    S("OAK-K5", "Classification keys (Year 4): objects can be classified on their similarities and differences; the questions on a key are layered and each answer leads to a new question; scientists use observable characteristics to identify unknown objects through a series of yes/no questions; classification keys are diagrams which help us identify objects using yes/no questions", BASE + "classification-keys"),
    S("OAK-K4", "Identifying living things (Year 4, non-statutory): we can ask and answer yes/no questions to identify and name things; yes/no questions often begin with Do, Are, Is, Have or Can; answers to yes/no questions help us identify and name unknown things", BASE + "identifying-living-things-non-statutory"),
    S("OAK-KA", "Classification keys to identify animals (Year 4): a classification key is a series of yes/no questions about the observable characteristics of living things; knowing the structure of an animal is useful when using a key; zoologists and naturalists use keys to identify and group animals; following a key shows that a shark is a fish", BASE + "classification-keys-to-identify-animals"),
    S("OAK-KP", "Classification keys to identify plants (Year 4): a classification key is a series of yes/no questions about the observable characteristics of living things; knowing the structure of plants is useful when using a key; botanists discover, identify and study plants and use keys to identify and group plants; to identify something is to be able to name it correctly", BASE + "classification-keys-to-identify-plants"),
    S("OAK-GA", "Grouping animals (Year 4): observable characteristics include colour, size, shape and structure; a common misconception is that an animal's habitat is an observable characteristic", BASE + "grouping-animals"),
    S("OAK-HWG", "How and why we group animals (Year 6): animals are divided into two main groups, vertebrates (with a spine) and invertebrates (without a spine)", BASE + "how-and-why-we-group-animals"),
    S("OAK-NBR", "Naming birds and reptiles (Year 2): birds are animals that have a backbone, wings and feathers, and lay eggs", BASE + "naming-birds-and-reptiles"),
    { id: "NHM-CLX", text: "Natural History Museum, Classification Exploration (Year 3 and 4): invertebrates with six legs are insects and invertebrates with eight legs such as spiders are arachnids (checked 27 Dec 2026).", url: "https://nhm.ac.uk/schools/teaching-resources/key-stage-2/life-cycles-habitats-and-classification/practical-activity-classification-exploration.html" },
    S("OAK-STR", "Structure of a flowering plant (Year 1): the main parts of a flowering plant are roots, stem, leaves and flower", BASE + "structure-of-a-flowering-plant")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const A = function (k, label, sub) { return { k: k, label: label, sub: sub }; };
  const KEY1 = ["Does it have a spine?", ["Is it covered in feathers?", "Bird", "Other vertebrate"], ["Does it have six legs?", "Insect", "Other"]];
  const KEY2 = ["Does it have a flower?", "Flowering", ["Does it have feathery leaves?", "Fern", "Moss"]];
  const KEY3 = ["Spine?", ["Feathers?", "Bird", ["Fur?", "Mammal", "Fish"]], ["Six legs?", "Insect", ["Shell?", "Snail", "Worm"]]];
  const NOTE = "Practice key made for this app, not an Oak key.";

  gkTopic("sci4-keys", "living", "Living things", "Classification keys", SRC, [
    ctLv(1, "recognise", "what-is-a-key", [
      ctB("A classification key is a diagram. It helps us identify things by asking yes or no questions.", gkKey("A key", KEY1), "Classification keys are diagrams which help us identify objects using yes/no questions (Oak National Academy).", [["classification key", "a diagram of yes/no questions that helps identify things"]]),
      ctB("To identify something is to name it correctly. A key leads you to the name.", tpChain(["Unknown animal", "Answer questions", "Its name"]), "To identify something is to be able to name it correctly (Oak National Academy).", [["identify", "to name something correctly"]], ["What does a key help us do?", "Identify things", "Cook food", "Paint walls", "Identify."]),
      ctB("The questions are about observable characteristics. We answer by looking closely.", T3([["Ask", "A yes or no|question"], ["Look", "Observe closely"]], "Using a key", ["#2f5fd0", "#17856b"]), "Scientists use observable characteristics to identify unknown objects through a series of yes/no questions (Oak National Academy).", [["observable", "something you can see or sense"]])
    ], ctSort("Does a key use it?", "Yes or no answers only.", "Part of a key", "Not part of a key", [["A yes/no question", "pen", 0], ["A branch to follow", "pen", 0], ["A name at the end", "paper", 0], ["A long story", "paper", 1], ["A guess", "pen", 1], ["A song", "paper", 1]]), [
      ["What is a classification key?", "A diagram of yes/no questions", "A kind of lock|wg", "A type of map|wg", "Diagram.", "OAK-K5"],
      ["What kind of questions does a key use?", "Yes or no questions", "Long questions|fc", "Spelling questions|fc", "Yes/no.", "OAK-K5"],
      ["What does a key help us do?", "Identify things", "Make things smaller|wg", "Hide things|wg", "Identify.", "OAK-K5"],
      ["What does identify mean?", "To name something correctly", "To paint it|wg", "To throw it|wg", "Name correctly.", "OAK-KP"],
      ["What are key questions based on?", "Observable characteristics", "Guesses|fc", "Rumours|fc", "Observable.", "OAK-K5"],
      ["Who might use a key at work?", "A zoologist", "A plumber|ps", "An electrician|ps", "Zoologist.", "OAK-KA"]
    ]),
    ctLv(2, "observe", "yes-no-questions", [
      ctB("A yes or no question has only two answers. Yes or no.", gkKey("One question", ["Does it have wings?", "Yes", "No"]), "We can ask and answer yes/no questions to identify and name different things (Oak National Academy).", [["question", "something we ask to find out"]]),
      ctB("Yes or no questions often begin with Do, Are, Is, Have or Can.", T3([["Do", "Do you swim?"], ["Is", "Is it big?"], ["Can", "Can it fly?"], ["Have", "Have you legs?"]], "Starter words", ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]), "Yes/no questions often begin with Do, Are, Is, Have or Can (Oak National Academy).", [["begin", "start"]], ["Which begins a yes/no question?", "Can", "Where", "Why", "Can."]),
      ctB("Answers help us identify and name an unknown thing.", tpChain(["Ask yes/no", "Answer", "Name it"]), "Answers to yes/no questions help us identify and name unknown things (Oak National Academy).", [["unknown", "not yet known"]])
    ], ctSort("Yes/no question?", "Can you answer yes or no?", "Yes/no question", "Needs more than yes or no", [["Does it have wings?", "pen", 0], ["Is it a mammal?", "pen", 0], ["Can it fly?", "pen", 0], ["What colour is it?", "paper", 1], ["Where does it live?", "paper", 1], ["How big is it?", "paper", 1]]), [
      ["How many answers does a yes/no question have?", "Two", "Nine|ns", "Five|ns", "Two.", "OAK-K4"],
      ["Which is a yes/no question?", "Does it have wings?", "What colour is it?|wg", "Where does it live?|wg", "Yes or no.", "OAK-K4"],
      ["Which word often begins a yes/no question?", "Can", "Which|wg", "Why|wg", "Can.", "OAK-K4"],
      ["Which of these words can begin a yes/no question?", "Is", "How|wg", "When|wg", "Is.", "OAK-K4"],
      ["What do the answers help us do?", "Identify and name things", "Make things bigger|wg", "Forget things|wg", "Identify and name.", "OAK-K4"],
      ["Which is not a yes/no question?", "What colour is it?", "Is it big?|fc", "Can it swim?|fc", "More than yes or no.", "OAK-K4"]
    ]),
    ctLv(3, "apply", "follow-a-key", [
      ctB("Start at the top. Answer the question. Follow the branch that matches your answer.", gkKey("Follow a key", KEY1), "The questions on a classification key are layered and each answer leads to a new question (Oak National Academy).", [["branch", "a line that leads to the next step"]]),
      ctB("An animal has a spine and feathers. Yes to spine, yes to feathers. It is a bird.", gkKey("Spine and feathers", KEY1, "Bird"), "Scientists use observable characteristics to identify unknown objects through a series of yes/no questions (Oak National Academy).", [["follow", "go along"]], ["Which end of the key is it?", "Bird", "Insect", "Other", "Bird."]),
      ctB("Another animal has no spine and six legs. No to spine, yes to six legs. It is an insect.", gkKey("No spine, six legs", KEY1, "Insect"), "Scientists use observable characteristics to identify unknown objects through a series of yes/no questions (Oak National Academy).", [["end of the key", "where you find the name"]])
    ], ctPrd("Follow the key", [
      ["An animal has a spine. It is covered in feathers. Use the key.", gkKey("Key", KEY1), gkKey("Key", KEY1, "Bird"), "What is it?", "A bird", "An insect", "Other", "Spine yes, feathers yes: bird."],
      ["An animal has no spine. It has six legs. Use the key.", gkKey("Key", KEY1), gkKey("Key", KEY1, "Insect"), "What is it?", "An insect", "A bird", "Other vertebrate", "No spine, six legs: insect."],
      ["An animal has no spine. It has eight legs. Use the key.", gkKey("Key", KEY1), gkKey("Key", KEY1, "Other"), "Where does it end?", "Other", "Insect", "Bird", "No spine, not six legs: other."]
    ]), [
      ["Where do you start on a key?", "At the top question", "At the bottom|fc", "Anywhere|fc", "Top.", "OAK-K5"],
      ["What do you do after you answer?", "Follow the matching branch", "Stop|fc", "Start again|fc", "Follow the branch.", "OAK-K5"],
      ["Spine yes and feathers yes. What is it on the practice key?", "A bird", "An insect|oc", "Other|oc", "Bird.", "OAK-KA"],
      ["No spine and six legs. What is it on the practice key?", "An insect", "A bird|oc", "Other vertebrate|oc", "Insect.", "OAK-KA"],
      ["Each answer leads to what?", "A new question or a name", "Nothing|fc", "A song|wg", "New question.", "OAK-K5"],
      ["Is the practice key a real Oak key?", "No, it was made for this app", "Yes, exactly|fc", "Yes, word for word|fc", NOTE, "OAK-K5"]
    ]),
    ctLv(4, "infer", "layered-questions", [
      ctB("Key questions are layered. Each answer leads to a new question.", gkKey("Layers", KEY3), "The questions on a classification key are layered; each answer leads to a new question (Oak National Academy).", [["layered", "in steps, one after another"]]),
      ctB("The first question splits all the animals into two sets. The next question splits one set again.", T3([["Question 1", "Splits all|into two"], ["Question 2", "Splits one|set again"]], "Splitting", ["#2f5fd0", "#17856b"]), "Objects can be classified based on their similarities and differences (Oak National Academy).", [["split", "divide into parts"]]),
      ctB("Some animals need more questions than others. A bird took two answers. A mammal took three.", gkKey("More or fewer", KEY3, "Mammal"), "The questions on a classification key are layered (Oak National Academy).", [["step", "one stage"]])
    ], ctPrd("How many answers?", [
      ["Use the practice key. A bird has a spine and feathers.", gkKey("Key", KEY3), gkKey("Key", KEY3, "Bird"), "How many answers lead to Bird?", "Two", "Three", "Five", "Spine yes, feathers yes."],
      ["Now a mammal: spine yes, feathers no, fur yes.", gkKey("Key", KEY3), gkKey("Key", KEY3, "Mammal"), "How many answers lead to Mammal?", "Three", "Two", "One", "Three answers."],
      ["An insect has no spine and six legs.", gkKey("Key", KEY3), gkKey("Key", KEY3, "Insect"), "How many answers lead to Insect?", "Two", "Four", "Three", "No spine, six legs."]
    ]), [
      ["What does it mean that key questions are layered?", "Each answer leads to a new question", "They are all the same|fc", "They have no order|fc", "Layered.", "OAK-K5"],
      ["What does the first question do?", "Splits all the animals into two sets", "Names every animal|oc", "Stops the key|oc", "Splits.", "OAK-K5"],
      ["Do all animals need the same number of questions?", "No, some need more", "Yes, always|oc", "Yes, always two|oc", "Practice key shows different.", "OAK-K5"],
      ["Bird on the practice key takes how many answers?", "Two", "Five|ns", "Seven|ns", "Two.", "OAK-K5"],
      ["Mammal on the practice key takes how many answers?", "Three", "One|ns", "Eight|ns", "Three.", "OAK-K5"],
      ["What can objects be classified on?", "Their similarities and differences", "Their price|fc", "Their age in years|fc", "Similarities and differences.", "OAK-K5"]
    ]),
    ctLv(5, "evidence", "observable-only", [
      ctB("Key questions use observable characteristics. We can check them by looking.", T3([["Can look", "Wings, legs,|fur"], ["Cannot look", "Where it|will go"]], "Good questions", ["#17856b", "#c8432f"]), "Scientists use observable characteristics to identify unknown objects through a series of yes/no questions (Oak National Academy).", [["check", "find out if it is true"]]),
      ctB("Check the claim: where an animal lives is an observable characteristic. Oak lists this as a common mix-up.", T3([["Claim", "Habitat is|observable"], ["Oak says", "Common|mix-up"]], "Check", ["#c8432f", "#17856b"]), "Pupils may think an animal's habitat is an observable characteristic (Oak National Academy).", [["claim", "something said to be true"], ["habitat", "the place an animal lives"]]),
      ctB("So a key question should be about the animal's body. Structure is useful when using a key.", T3([["Body", "Legs, wings,|spine"], ["Use", "Structure helps|with keys"]], "Use structure", ["#2f5fd0", "#17856b"]), "Knowing the structure of an animal is useful when using a classification key (Oak National Academy).", [["structure", "how a body is built"]])
    ], ctClm([
      ["Keys: Ana says a key question can be about where the animal lives.", "Is Ana right?", "No, habitat is not observable", "Yes, always|oc", "Yes, best|oc", "Use body features.", "OAK-GA"],
      ["Keys: Ben says a key question must be answerable by looking.", "Is Ben right?", "Yes, it uses observable characteristics", "No, any guess works|oc", "No, ask a friend|oc", "Observable.", "OAK-K5"],
      ["Keys: Cleo says a key gives different names each time for the same animal.", "Is Cleo right?", "No, the same features lead to the same name", "Yes, it varies|oc", "Yes, at random|oc", "Same features, same name.", "OAK-K5"]
    ]), [
      ["Can habitat be used as an observable characteristic?", "No", "Yes, always|oc", "Yes, in a pond|oc", "No.", "OAK-GA"],
      ["What should key questions be based on?", "Observable characteristics", "Guesses|fc", "Stories|fc", "Observable.", "OAK-K5"],
      ["Which is useful when using a key for animals?", "Knowing the structure", "Knowing the price|fc", "Knowing a song|fc", "Structure.", "OAK-KA"],
      ["Which is a good key question?", "Does it have six legs?", "Where will it go next?|fc", "Is it happy?|fc", "Six legs.", "OAK-K4"],
      ["What should you do with a claim?", "Check it against a source", "Believe it at once|fc", "Hide it|fc", "Check.", "OAK-GA"],
      ["What does structure mean?", "How a body is built", "A kind of song|wg", "A place to live|wg", "How built.", "OAK-KA"]
    ]),
    ctLv(6, "compare", "key-for-animals", [
      ctB("Zoologists and naturalists use keys to identify and group animals.", T3([["Zoologist", "Studies animals"], ["Naturalist", "Studies nature"]], "Who uses keys", ["#2f5fd0", "#17856b"]), "Zoologists and naturalists use classification keys to identify and group animals (Oak National Academy).", [["zoologist", "a scientist who studies animals"], ["naturalist", "a person who studies nature"]]),
      ctB("Oak's key leads a shark to the fish group. Features such as scales and fins lead to the answer.", gkKey("A shark", KEY3, "Fish"), "Following a classification key shows that a shark is a fish (Oak National Academy).", [["shark", "a large fish"]]),
      ctB("Different keys have different questions. Two keys can both work for the same animals.", T3([["Key A", "Starts with|spine"], ["Key B", "Starts with|legs"]], "Two keys", ["#2f5fd0", "#c8761f"]), "Objects can be classified based on their similarities and differences (Oak National Academy).", [["different", "not the same"]])
    ], ctExp("Using an animal key", "Spine, legs, groups.", [
      ["Keys for animals.", [["A key is a series of yes/no...", "questions", "songs|wg", "maps|wg", "Questions."], ["Zoologists use keys to identify... animals", "and group", "and lose|wg", "and hide|wg", "Identify and group."], ["Following Oak's key, a shark is a...", "fish", "bird|oc", "insect|oc", "Fish."], ["Keys are based on observable...", "characteristics", "dreams|wg", "prices|wg", "Characteristics."]]],
      ["Using the practice key.", [["Spine yes and feathers yes leads to...", "Bird", "Insect|oc", "Worm|oc", "Bird."], ["No spine and six legs leads to...", "Insect", "Bird|oc", "Fish|oc", "Insect."], ["A key can start with a different...", "question", "colour|wg", "season|wg", "Question."], ["The end of a key gives a...", "name", "fright|wg", "price|wg", "Name."]]]
    ]), [
      ["Who uses keys to identify and group animals?", "Zoologists and naturalists", "Plumbers|ps", "Bakers|ps", "Zoologists.", "OAK-KA"],
      ["Which group does a shark belong to on Oak's key?", "Fish", "Bird|oc", "Mammal|oc", "Fish.", "OAK-KA"],
      ["Is a zoologist a scientist who studies animals?", "Yes", "No, plants|wg", "No, rocks|wg", "Animals.", "OAK-KA"],
      ["Do all keys need to start with the same question?", "No", "Yes, always|oc", "Yes, spine only|oc", "Can differ.", "OAK-K5"],
      ["What does a key for animals use?", "Observable characteristics", "Guesses|fc", "Rumours|fc", "Observable.", "OAK-KA"],
      ["What is a naturalist?", "A person who studies nature", "A kind of rock|wg", "A type of cloud|wg", "Studies nature.", "OAK-KA"]
    ]),
    ctLv(7, "classify", "key-for-plants", [
      ctB("Keys work for plants too. Botanists use keys to identify and group plants.", T3([["Botanist", "Studies plants"], ["Uses", "Keys"]], "Botanists", ["#17856b", "#2f5fd0"]), "Botanists use classification keys to identify and group plants in the local and wider environment (Oak National Academy).", [["botanist", "a scientist who studies plants"]]),
      ctB("Knowing the structure of a plant helps. The main parts of a flowering plant are roots, stem, leaves and flower.", T3([["Roots", "Main part"], ["Stem", "Main part"], ["Leaves", "Main part"], ["Flower", "Main part"]], "Plant parts", ["#6b4a2a", "#17856b", "#6aa84f", "#e86f9a"]), "The main parts of a flowering plant are roots, stem, leaves and flower (Oak National Academy).", [["structure", "how a plant is built"]]),
      ctB("This practice key asks about the flower and the leaves. It leads to flowering, fern or moss. This key was made for this app.", gkKey("A plant key", KEY2), "Knowing the structure of plants is useful when using classification keys (Oak National Academy).", [["practice", "made to try out"]])
    ], ctPrd("Follow the plant key", [
      ["A plant has a flower. Use the practice key.", gkKey("Plant key", KEY2), gkKey("Plant key", KEY2, "Flowering"), "What does the key say?", "Flowering", "Fern", "Moss", "Flower yes: flowering."],
      ["A plant has no flower. It has feathery leaves.", gkKey("Plant key", KEY2), gkKey("Plant key", KEY2, "Fern"), "What does the key say?", "Fern", "Moss", "Flowering", "No flower, feathery leaves: fern."],
      ["A plant has no flower and no feathery leaves.", gkKey("Plant key", KEY2), gkKey("Plant key", KEY2, "Moss"), "What does the key say?", "Moss", "Fern", "Flowering", "No flower, no feathery leaves: moss."]
    ]), [
      ["Who uses keys to identify and group plants?", "Botanists", "Zoologists|ps", "Plumbers|ps", "Botanists.", "OAK-KP"],
      ["What is a botanist?", "A scientist who studies plants", "A kind of seed|wg", "A type of leaf|wg", "Plants.", "OAK-KP"],
      ["Which is a main part of a flowering plant?", "Roots", "Wings|ms", "Fins|ms", "Roots.", "OAK-STR"],
      ["Which is a part of a flowering plant, as Oak lists?", "A flower", "A beak|ms", "A tail|ms", "Flower.", "OAK-STR"],
      ["What is useful when using a key for plants?", "Knowing the structure of plants", "Knowing a song|fc", "Knowing the price|fc", "Structure.", "OAK-KP"],
      ["Is the plant key in this lesson from Oak?", "No, it was made for this app", "Yes, word for word|fc", "Yes, exactly|fc", NOTE, "OAK-KP"]
    ]),
    ctLv(8, "explain", "why-use-keys", [
      ctB("A key helps scientists identify a living thing they do not know. They do not have to guess.", tpChain(["Unknown living thing", "Follow the key", "Name it"]), "Scientists use observable characteristics to identify unknown objects through a series of yes/no questions (Oak National Academy).", [["unknown", "not known yet"]]),
      ctB("Keys let different people reach the same answer. The questions are about things everyone can observe.", T3([["Person 1", "Same features"], ["Person 2", "Same name"]], "Same answer", ["#2f5fd0", "#17856b"]), "Scientists use classification keys based on observable characteristics (Oak National Academy).", [["everyone", "all people"]]),
      ctB("Keys also help us group. Identify the animal, then you know its group.", tpChain(["Use the key", "Find the name", "Know the group"]), "Zoologists and naturalists use classification keys to identify and group animals (Oak National Academy).", [["group", "things put together because they are alike"]])
    ], ctExp("Why we use keys", "Identify, same answer, group.", [
      ["Why keys are useful.", [["Keys help us to... unknown things", "identify", "lose|wg", "paint|wg", "Identify."], ["Questions are about observable...", "characteristics", "dreams|wg", "prices|wg", "Characteristics."], ["Different people get the same...", "answer", "colour|wg", "song|wg", "Answer."], ["Keys also help us to... living things", "group", "hide|wg", "break|wg", "Group."]]],
      ["Who uses keys.", [["Zoologists use keys for...", "animals", "rocks|wg", "clouds|wg", "Animals."], ["Botanists use keys for...", "plants", "storms|wg", "metals|wg", "Plants."], ["Naturalists study...", "nature", "money|wg", "music|wg", "Nature."], ["A key is a series of yes/no...", "questions", "songs|wg", "boxes|wg", "Questions."]]]
    ]), [
      ["Why do scientists use keys?", "To identify unknown living things", "To make animals bigger|cs", "To hide them|cs", "Identify.", "OAK-K5"],
      ["Why can different people reach the same answer?", "The questions use observable characteristics", "They guess the same|fc", "They ask a friend|fc", "Observable.", "OAK-K5"],
      ["After using a key, what do you know?", "The name and the group", "Nothing|fc", "The price|fc", "Name and group.", "OAK-KA"],
      ["Who uses keys for plants?", "Botanists", "Zoologists|ps", "Bakers|ps", "Botanists.", "OAK-KP"],
      ["What is a key a series of?", "Yes/no questions", "Stories|wg", "Songs|wg", "Yes/no.", "OAK-KA"],
      ["What does unknown mean?", "Not known yet", "Very small|wg", "Very old|wg", "Not known.", "OAK-K5"]
    ]),
    ctLv(9, "order", "which-question-first", [
      ctB("A good first question splits the animals into two sets. Spine or no spine splits all animals well.", gkKey("First question", ["Spine?", "Has a spine", "No spine"]), "Animals are divided into two main groups, vertebrates (with a spine) and invertebrates (without a spine) (Oak National Academy).", [["split", "divide into parts"]]),
      ctB("A question that only fits one animal is a poor first question. It leaves the other animals together.", T3([["Poor", "Is it a shark?"], ["Better", "Does it have|a spine?"]], "First question", ["#c8432f", "#17856b"]), "Objects can be classified based on their similarities and differences (Oak National Academy).", [["poor", "not as good"]]),
      ctB("Order matters. Questions that split big sets come first. Later questions split what is left.", tpChain(["Big split first", "Smaller splits next", "Name last"]), "The questions on a classification key are layered (Oak National Academy).", [["order", "which comes first"]])
    ], ctPrd("Pick the first question", [
      ["Sort a dog, a goldfish, an ant and a snail.", tpChain(["Dog", "Goldfish", "Ant", "Snail"]), tpChain(["Spine?", "Dog + goldfish", "Ant + snail"]), "Which first question splits them two and two?", "Does it have a spine?", "Is it a dog?", "Is it called Sam?", "Spine splits two and two."],
      ["Sort a bird, a dog, a goldfish and a frog.", tpChain(["Bird", "Dog", "Goldfish", "Frog"]), tpChain(["Feathers?", "Bird", "The rest"]), "Which question picks out the bird?", "Does it have feathers?", "Does it live in a pond?", "Is it big?", "Feathers."],
      ["Sort an ant and a spider.", tpChain(["Ant", "Spider"]), tpChain(["Six legs?", "Ant", "Spider"]), "Which question splits them?", "Does it have six legs?", "Does it have a spine?", "Is it an animal?", "Both have no spine."]
    ]), [
      ["Which first question splits many animals into two sets?", "Does it have a spine?", "Is it a shark?|oc", "Is it blue?|oc", "Spine.", "OAK-HWG"],
      ["Why is Is it a shark? a poor first question?", "It only fits one animal", "It is too long|fc", "It has no answer|fc", "One animal.", "OAK-K5"],
      ["Which questions come first on a key?", "Those that split big sets", "Those that split tiny sets|fc", "Any at random|fc", "Big first.", "OAK-K5"],
      ["Which separates an ant from a spider?", "Does it have six legs?", "Does it have a spine?|oc", "Is it an animal?|oc", "Six legs.", "NHM-CLX"],
      ["Which picks out a bird from a dog, goldfish and frog?", "Does it have feathers?", "Does it live in a pond?|oc", "Is it big?|oc", "Feathers.", "OAK-NBR"],
      ["What does order mean?", "Which comes first", "A kind of animal|wg", "A type of leaf|wg", "Which first.", "OAK-K5"]
    ].map(function (q) { return q; })),
    ctLv(10, "diagnose", "fix-a-key", [
      ctB("A key can go wrong. Check each question. Can it be answered yes or no? Can you observe it?", T3([["Yes or no?", "Two answers"], ["Observable?", "Can you see it?"]], "Check a key", ["#2f5fd0", "#17856b"]), "Scientists use observable characteristics to identify unknown objects through a series of yes/no questions (Oak National Academy).", [["check", "find out if it is right"]]),
      ctB("What colour is it? is not a yes or no question. Is it brown? is. Change the question so it has two answers.", T3([["Not yes/no", "What colour|is it?"], ["Fixed", "Is it brown?"]], "Fix it", ["#c8432f", "#17856b"]), "Yes/no questions often begin with Do, Are, Is, Have or Can (Oak National Academy).", [["fix", "change so it works"]]),
      ctB("Where does it live? uses habitat. Does it have fins? uses structure. Oak says habitat is not an observable characteristic.", T3([["Habitat", "Where it lives"], ["Structure", "Fins, legs"]], "Fix it", ["#c8432f", "#17856b"]), "Pupils may think an animal's habitat is an observable characteristic (Oak National Academy).", [["structure", "how a body is built"]])
    ], ctClm([
      ["Keys: Ana's key asks What colour is it? Is it a good key question?", "Is Ana's question good?", "No, it is not a yes/no question", "Yes, it is perfect|oc", "Yes, best|oc", "Needs two answers.", "OAK-K4"],
      ["Keys: Ben's key asks Does it live in a pond? Is it observable?", "Is Ben's question good?", "No, habitat is not observable", "Yes, always|oc", "Yes, it is a body feature|oc", "Habitat.", "OAK-GA"],
      ["Keys: Cleo's key asks Does it have fins? Is it good?", "Is Cleo's question good?", "Yes, it is a yes/no question about structure", "No, never|oc", "No, fins cannot be seen|oc", "Structure, yes/no.", "OAK-KA"]
    ]), [
      ["Which question has only yes or no as answers?", "Is it brown?", "What colour is it?|wg", "Where does it live?|wg", "Yes/no.", "OAK-K4"],
      ["Which question uses structure?", "Does it have fins?", "Where does it live?|fc", "What is its name?|fc", "Structure.", "OAK-KA"],
      ["Is habitat an observable characteristic?", "No", "Yes, always|oc", "Yes, in water|oc", "No.", "OAK-GA"],
      ["How can you fix What colour is it?", "Change it to Is it brown?", "Add a story|fc", "Make it longer|fc", "Two answers.", "OAK-K4"],
      ["What do you check in a key question?", "That it is yes/no and observable", "That it is long|fc", "That it rhymes|fc", "Yes/no, observable.", "OAK-K5"],
      ["What does fix mean?", "Change so it works", "Break it|wg", "Hide it|wg", "Change.", "OAK-K5"]
    ]),
    ctLv(11, "calculate", "counting-with-keys", [
      ctB("Each yes or no question splits a set in two. Practice numbers: 8 animals, one question, 4 and 4.", tpChain(["8 animals", "Question", "4 and 4"]), "Practice numbers for counting with a key (Dina app, invented for practice).", [["half", "one of two equal parts"]]),
      ctB("A second question splits each set again. 4 become 2 and 2. A third question can leave single animals.", tpChain(["4", "2 and 2", "1 and 1"]), "Practice numbers for counting with a key (Dina app, invented for practice).", [["single", "just one"]]),
      ctB("So 3 questions can sort 8 animals down to 1 each. These are practice numbers.", tpChain(["8", "4", "2", "1"]), "Practice numbers for counting with a key (Dina app, invented for practice).", [["practice", "made to try out"]])
    ], ctPrd("Count with the key", [
      ["Practice numbers. 8 animals and 1 question that splits them equally. How many in each set?", tpChain(["8", "split", "?"]), tpChain(["8 ÷ 2", "= 4"]), "How many in each set?", "4", "2", "8", "8 divided by 2 is 4."],
      ["Practice numbers. 4 animals and 1 question that splits them equally. How many in each set?", tpChain(["4", "split", "?"]), tpChain(["4 ÷ 2", "= 2"]), "How many in each set?", "2", "4", "1", "4 divided by 2 is 2."],
      ["Practice numbers. 2 animals and 1 question that splits them equally. How many in each set?", tpChain(["2", "split", "?"]), tpChain(["2 ÷ 2", "= 1"]), "How many in each set?", "1", "2", "0", "2 divided by 2 is 1."]
    ]), [
      ["8 animals split equally by one question. How many in each set?", "4", "16|cs", "2|cs", "8 ÷ 2.", "OAK-K5"],
      ["4 animals split equally. How many in each set?", "2", "8|cs", "4|cs", "4 ÷ 2.", "OAK-K5"],
      ["2 animals split equally. How many in each set?", "1", "4|cs", "2|cs", "2 ÷ 2.", "OAK-K5"],
      ["How many questions turn 8 into single animals if each splits equally?", "3", "1|cs", "8|cs", "8, 4, 2, 1.", "OAK-K5"],
      ["Are these numbers from a real key?", "No, they are practice numbers", "Yes, exactly|fc", "Yes, from Oak|fc", "Practice.", "OAK-K5"],
      ["What is half of 8?", "4", "16|cs", "2|cs", "4.", "OAK-K5"]
    ]),
    ctLv(12, "joined up", "make-and-use-a-key", [
      ctB("Build a key for three animals: a bird, a fish and an insect. Choose questions about observable features.", gkKey("Three animals", ["Does it have six legs?", "Insect", ["Does it have feathers?", "Bird", "Fish"]]), "Scientists use observable characteristics to identify unknown objects through a series of yes/no questions (Oak National Academy).", [["build", "make step by step"]]),
      ctB("Test the key. Use an animal you know. If the key gives the right name, it works.", tpChain(["Pick an animal", "Follow the key", "Right name?"]), "Classification keys are diagrams which help us identify objects using yes/no questions (Oak National Academy).", [["test", "try out"]]),
      ctB("Keys help with plants too. A botanist could use one for flowering or non-flowering. The same steps work.", gkKey("Plant key", KEY2), "Botanists use classification keys to identify and group plants in the local and wider environment (Oak National Academy).", [["steps", "things to do in order"]])
    ], ctExp("Build, test, use", "Questions, branches, names.", [
      ["Making a key.", [["Each question must be yes or...", "no", "maybe|fc", "later|fc", "Yes or no."], ["Questions use observable...", "characteristics", "dreams|wg", "prices|wg", "Characteristics."], ["The end of each branch gives a...", "name", "fright|wg", "price|wg", "Name."], ["We test the key with an animal we...", "know", "fear|wg", "hide|wg", "Know."]]],
      ["Using a key.", [["Start at the... question", "top", "bottom|fc", "middle|fc", "Top."], ["Follow the... that matches", "branch", "song|wg", "story|wg", "Branch."], ["A key helps us to... things", "identify", "lose|wg", "break|wg", "Identify."], ["Zoologists use keys for...", "animals", "rocks|wg", "clouds|wg", "Animals."]]]
    ]), [
      ["What must each key question be?", "A yes/no question", "A long story|fc", "A riddle|fc", "Yes/no.", "OAK-K4"],
      ["What should key questions be about?", "Observable characteristics", "Habitat|oc", "Guesses|fc", "Observable.", "OAK-GA"],
      ["How can you test a key?", "Use an animal you know", "Close your eyes|fc", "Skip the questions|fc", "Test.", "OAK-K5"],
      ["Who uses keys for plants?", "Botanists", "Zoologists|ps", "Bakers|ps", "Botanists.", "OAK-KP"],
      ["What does a shark show on Oak's key?", "It is a fish", "It is a bird|oc", "It is an insect|oc", "Fish.", "OAK-KA"],
      ["What is the job of a classification key?", "To identify and name things", "Make things bigger|wg", "Hide things|wg", "Identify.", "OAK-K5"]
    ])
  ]);
})();
