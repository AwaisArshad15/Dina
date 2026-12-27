// Science Year 4: Food chains (Oak National Academy, More about food chains). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const SRC = [
    S("OAK-SFC", "Simple food chains (Year 4): a food chain shows how animals and plants depend on each other for food; pupils often think the arrow means 'eats' and draw arrows from predator to prey instead of from prey to predator", BASE + "simple-food-chains"),
    S("OAK-PRO", "Producers (Year 4): a producer makes its own food; plants are producers", BASE + "producers"),
    S("OAK-CON", "Consumers (Year 4): consumers eat plants or other animals; the first consumer in a chain can be a herbivore or an omnivore; a herbivore eats only plants", BASE + "consumers"),
    S("OAK-PP", "Predators and prey (Year 4): a predator hunts, kills and eats other animals; prey is hunted and eaten by predators; many animals are both predator and prey", BASE + "predators-and-prey"),
    S("OAK-CFC", "Creating food chains (Year 4): food chains consist of a producer and consumers, including predators and prey; a chain of mouse, badger and bobcat is missing a producer", BASE + "creating-food-chains"),
    S("OAK-CMP", "Comparing different food chains (Year 4): some animals can be both predator and prey; consumers include predators", BASE + "comparing-different-food-chains"),
    S("OAK-PRS", "Presenting food chains (Year 4): a predator is not always bigger than its prey; one example chain is a plant producer, a caterpillar as prey and a blackbird as predator", BASE + "presenting-food-chains"),
    S("OAK-CH", "Changes in food chains (Year 4): a change to one population can affect others; a caterpillar eating a plant is a consumer eating a producer; a blue tit eating a caterpillar is a predator eating prey; a robin eating a worm is a predator eating prey; a sheep eating grass is a consumer eating a producer", BASE + "changes-in-food-chains"),
    S("OAK-PFC", "Protecting food chains (Year 4): an oak tree is a producer; a polar bear is a consumer; a human is not a producer; an orca is not a producer", BASE + "protecting-food-chains")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const PLANT = C("flower", "Plant", "producer");
  const CAT = C("caterpillar", "Caterpillar");
  const BIRD = C("bird", "Blackbird");
  const GRASS = C("moss", "Grass");
  const SHEEP = C("mammal", "Sheep");
  const WORM = C("worm", "Worm");
  const ROBIN = C("bird", "Robin");
  const MOUSE = C("mammal", "Mouse");
  const BADGER = C("mammal", "Badger");
  const BOBCAT = C("mammal", "Bobcat");
  const NOTE = "Practice numbers are invented to practise sums and are not facts about real animals.";

  gkTopic("sci4-foodchains", "animals", "Animals including humans", "Food chains", SRC, [
    ctLv(1, "recognise", "producers-and-consumers", [
      ctB("A food chain shows how animals and plants depend on each other for food.", gkChain("A food chain", [PLANT, CAT, BIRD], -1), F("A food chain shows how animals and plants depend on each other for food"), [["food chain", "who eats what, in order"], ["depend", "need"]]),
      ctB("A producer makes its own food. Plants are producers.", gkChain("A producer", [PLANT, CAT], 0), F("A producer makes its own food, and plants are producers"), [["producer", "a living thing that makes its own food"]]),
      ctB("Consumers eat plants or other animals. A herbivore eats only plants.", gkChain("A consumer", [PLANT, CAT], 1), F("Consumers eat plants or other animals, and a herbivore eats only plants"), [["consumer", "a living thing that eats plants or animals"], ["herbivore", "an animal that eats only plants"]])
    ], ctSort("Producer or consumer?", "Does it make its own food?", "Producer", "Consumer", [["Plant", "seedling", 0], ["Oak tree", "seedling", 0], ["Caterpillar", "turtle", 1], ["Blackbird", "turtle", 1], ["Sheep", "turtle", 1], ["Polar bear", "turtle", 1]]), [
      ["What does a producer do?", "Makes its own food", "Eats only animals|wg", "Hunts prey|wg", "Makes its own.", "OAK-PRO"],
      ["Which living things are producers?", "Plants", "Birds|wg", "Worms|wg", "Plants.", "OAK-PRO"],
      ["What do consumers do?", "Eat plants or other animals", "Make their own food|wg", "Stay still|wg", "Eat.", "OAK-CON"],
      ["What does a herbivore eat?", "Only plants", "Only animals|wg", "Rocks|wg", "Plants only.", "OAK-CON"],
      ["What does a food chain show?", "How animals and plants depend on each other for food", "How big animals grow|wg", "Where animals sleep|wg", "Depend for food.", "OAK-SFC"],
      ["Is an oak tree a producer?", "Yes", "No, it is a consumer|oc", "No, it is a predator|oc", "Producer.", "OAK-PFC"]
    ]),
    ctLv(2, "observe", "which-way-the-arrow", [
      ctB("The arrow in a food chain points from the food to the eater. The plant is eaten by the caterpillar.", gkChain("Arrow from food", [PLANT, CAT], -1), F("Food chain arrows go from prey to predator, from the food to the eater"), [["arrow", "shows which way the food goes"]]),
      ctB("Many people think the arrow means 'eats'. That is a common mistake.", gkChain("Not 'eats'", [CAT, BIRD], -1), F("Pupils often think the arrow means 'eats' and draw arrows from predator to prey"), [["mistake", "something done wrongly"]]),
      ctB("So the blackbird eats the caterpillar, and the arrow goes from the caterpillar to the blackbird.", gkChain("Caterpillar to blackbird", [CAT, BIRD], 1), F("In a chain of plant, caterpillar and blackbird, the blackbird is the predator and the caterpillar is prey"), [["predator", "an animal that hunts and eats others"]])
    ], ctSort("Which way should the arrow go?", "From the food to the eater.", "Correct arrow", "Wrong arrow", [["Plant to caterpillar", "seedling", 0], ["Caterpillar to blackbird", "turtle", 0], ["Grass to sheep", "seedling", 0], ["Blackbird to caterpillar", "turtle", 1], ["Caterpillar to plant", "turtle", 1], ["Sheep to grass", "turtle", 1]]), [
      ["In a food chain, which way does the arrow point?", "From the food to the eater", "From the eater to the food|td", "Up|wg", "Food to eater.", "OAK-SFC"],
      ["Does the arrow mean 'eats'?", "No, it points from the food to the eater", "Yes, always|oc", "Yes, it points to the food|oc", "Not eats.", "OAK-SFC"],
      ["A caterpillar eats a plant. Where does the arrow go?", "From the plant to the caterpillar", "From the caterpillar to the plant|td", "There is no arrow|oc", "Plant to caterpillar.", "OAK-CH"],
      ["A blue tit eats a caterpillar. Where does the arrow go?", "From the caterpillar to the blue tit", "From the blue tit to the caterpillar|td", "Both ways|oc", "Food to eater.", "OAK-CH"],
      ["A sheep eats grass. Which arrow is right?", "Grass to sheep", "Sheep to grass|td", "Grass to grass|wg", "Grass to sheep.", "OAK-CH"],
      ["Is it a common mistake to draw the arrow from predator to prey?", "Yes", "No, it is the right way|oc", "No, arrows never matter|oc", "A mistake.", "OAK-SFC"]
    ]),
    ctLv(3, "apply", "name-the-roles", [
      ctB("A predator hunts, kills and eats other animals.", gkChain("Predator", [CAT, BIRD], 1), F("A predator hunts, kills and eats other animals"), [["hunt", "chase to catch"]]),
      ctB("Prey is hunted and eaten by predators.", gkChain("Prey", [CAT, BIRD], 0), F("Prey is hunted and eaten by predators"), [["prey", "an animal hunted for food"]]),
      ctB("A robin eats a worm. The robin is the predator and the worm is the prey.", gkChain("Robin and worm", [WORM, ROBIN], -1), F("A robin eating a worm is a predator eating prey"), [["worm", "a long soft animal that lives in soil"]])
    ], ctExp("Roles in a chain", "Match the role.", [
      ["Plant, caterpillar, blackbird.", [["The plant is the...", "producer", "predator|wg", "prey|wg", "Producer."], ["The caterpillar is...", "prey", "a producer|wg", "a predator of the blackbird|wg", "Prey."], ["The blackbird is the...", "predator", "producer|wg", "plant|wg", "Predator."], ["The blackbird is a...", "consumer", "producer|wg", "plant|wg", "Consumer."]]],
      ["Robin and worm.", [["The robin is the...", "predator", "prey|wg", "producer|wg", "Predator."], ["The worm is the...", "prey", "predator of the robin|wg", "producer|wg", "Prey."], ["The robin eats the...", "worm", "plant leaf only|wg", "oak tree|wg", "Worm."], ["A predator hunts, kills and...", "eats", "plants|wg", "grows|wg", "Eats."]]]
    ]), [
      ["What is a predator?", "An animal that hunts, kills and eats other animals", "A plant that makes food|wg", "An animal that eats only plants|wg", "Hunts and eats.", "OAK-PP"],
      ["What is prey?", "An animal hunted and eaten by predators", "An animal that hunts|wg", "A plant|wg", "Hunted.", "OAK-PP"],
      ["A blue tit eats a caterpillar. What is the blue tit?", "A predator", "Prey|wg", "A producer|wg", "Predator.", "OAK-CH"],
      ["A robin eats a worm. What is the worm?", "Prey", "A predator|wg", "A producer|wg", "Prey.", "OAK-CH"],
      ["A sheep eats grass. What is the grass?", "A producer", "A predator|wg", "Prey of the grass|wg", "Producer.", "OAK-CH"],
      ["A caterpillar eats a plant. What is the caterpillar?", "A consumer", "A producer|wg", "A tree|wg", "Consumer.", "OAK-CH"]
    ]),
    ctLv(4, "infer", "what-is-missing", [
      ctB("A food chain has a producer and consumers. The producer starts the chain.", gkChain("Producer first", [PLANT, CAT, BIRD], 0), F("Food chains consist of a producer and consumers, including predators and prey"), [["start", "come first"]]),
      ctB("Look at mouse, badger and bobcat. All three are animals, so there is no producer.", gkChain("No producer", [MOUSE, BADGER, BOBCAT], -1), F("A chain of mouse, badger and bobcat is missing a producer"), [["missing", "not there"]]),
      ctB("Add a plant at the start and the chain is complete.", gkChain("Now it is complete", [PLANT, MOUSE, BADGER, BOBCAT], 0), F("A food chain should start with a producer, and a chain of mouse, badger and bobcat is missing one"), [["complete", "with nothing missing"]])
    ], ctPrd("What is missing?", [
      ["Mouse, badger, bobcat.", gkChain("What is missing?", [MOUSE, BADGER, BOBCAT], -1), gkChain("A producer", [PLANT, MOUSE, BADGER, BOBCAT], 0), "What is missing at the start?", "A producer", "A bigger animal", "A second bobcat", "There is no producer."],
      ["Plant, caterpillar, ?", gkChain("What is missing?", [PLANT, CAT], -1), gkChain("A predator", [PLANT, CAT, BIRD], 2), "What can come next?", "A predator such as a blackbird", "Another plant", "A rock", "A predator eats the caterpillar."],
      ["?, caterpillar, blackbird", gkChain("What is missing?", [CAT, BIRD], -1), gkChain("A producer", [PLANT, CAT, BIRD], 0), "What starts the chain?", "A plant", "A second bird", "A bobcat", "The caterpillar eats a plant."]
    ]), [
      ["What is missing from mouse, badger, bobcat?", "A producer", "A predator|wg", "A herbivore|wg", "Producer.", "OAK-CFC"],
      ["Does a food chain start with a producer?", "Yes", "No, with a predator|oc", "No, with a bobcat|oc", "Producer first.", "OAK-CFC"],
      ["What do food chains consist of?", "A producer and consumers", "Only predators|oc", "Only plants|oc", "Producer and consumers.", "OAK-CFC"],
      ["A chain has plant, caterpillar and ?. Which could be the last link?", "Blackbird", "Oak tree|wg", "Grass|wg", "Predator.", "OAK-PRS"],
      ["Which of these cannot start a food chain?", "A mouse", "A plant|wg", "An oak tree|wg", "Not producer.", "OAK-CFC"],
      ["Is a chain of only animals complete?", "No, it is missing a producer", "Yes|oc", "Yes, plants are not needed|oc", "Missing producer.", "OAK-CFC"]
    ]),
    ctLv(5, "evidence", "check-food-chain-claims", [
      ctB("Check the claim. The arrow does not mean 'eats'. It points from the food to the eater.", gkChain("Arrow check", [PLANT, CAT], -1), F("Pupils often think the arrow means 'eats' and draw arrows from predator to prey"), [["claim", "something someone says is true"]]),
      ctB("Is a predator always bigger than its prey? No. A predator is not always bigger than its prey.", gkChain("Size is not the test", [CAT, BIRD], 1), F("A predator is not always bigger than its prey"), [["bigger", "larger in size"]]),
      ctB("Can a predator also be prey? Yes. Many animals are both predator and prey.", gkChain("Both", [MOUSE, BADGER, BOBCAT], 1), F("Many animals are both predator and prey"), [["both", "the two together"]])
    ], ctClm([
      ["Chains: Ana says the arrow means 'eats', so it points to the food.", "Is Ana right?", "No, the arrow points from the food to the eater", "Yes, always|oc", "Yes, it points from the eater to the food|oc", "Food to eater.", "OAK-SFC"],
      ["Chains: Ben says a predator is always bigger than its prey.", "Is Ben right?", "No, a predator is not always bigger than its prey", "Yes, always|oc", "Yes, because it hunts|oc", "Not always.", "OAK-PRS"],
      ["Chains: Cleo says an animal cannot be both predator and prey.", "Is Cleo right?", "No, many animals are both predator and prey", "Yes, never both|oc", "Yes, only plants can be both|oc", "Many are both.", "OAK-PP"]
    ]), [
      ["Is a predator always bigger than its prey?", "No", "Yes|oc", "Yes, always much bigger|oc", "Not always.", "OAK-PRS"],
      ["Can an animal be both predator and prey?", "Yes, many are", "No, never|oc", "Only plants can|oc", "Many are.", "OAK-PP"],
      ["Does the arrow in a food chain mean 'eats'?", "No", "Yes|oc", "Yes, from the predator|oc", "No.", "OAK-SFC"],
      ["Which way does the arrow point?", "From the food to the eater", "From the eater to the food|td", "Both ways|oc", "Food to eater.", "OAK-SFC"],
      ["What does a predator do?", "Hunts, kills and eats other animals", "Makes its own food|wg", "Eats only plants|wg", "Hunts.", "OAK-PP"],
      ["Which is the right order?", "Plant, caterpillar, blackbird", "Blackbird, caterpillar, plant|td", "Caterpillar, blackbird, plant|td", "Plant first.", "OAK-PRS"]
    ]),
    ctLv(6, "compare", "predator-or-prey", [
      ctB("Compare predators and prey. A predator hunts. Prey is hunted.", gkChain("Hunter and hunted", [CAT, BIRD], -1), F("A predator hunts, kills and eats other animals, while prey is hunted and eaten"), [["compare", "say how things are alike and different"]]),
      ctB("The caterpillar is prey for the blackbird. It is a consumer of the plant.", gkChain("Prey and consumer", [PLANT, CAT, BIRD], 1), F("A caterpillar eating a plant is a consumer eating a producer, and it is eaten by a predator"), [["consumer", "a living thing that eats plants or animals"]]),
      ctB("Some animals are in the middle. A badger can eat a mouse and be eaten by a bobcat.", gkChain("In the middle", [MOUSE, BADGER, BOBCAT], 1), F("Some animals can be both predator and prey"), [["middle", "between the two ends"]])
    ], ctSort("Predator or prey?", "In this chain: plant, caterpillar, blackbird.", "Predator", "Prey", [["Blackbird eating a caterpillar", "turtle", 0], ["Blue tit eating a caterpillar", "turtle", 0], ["Robin eating a worm", "turtle", 0], ["Caterpillar being eaten", "turtle", 1], ["Worm being eaten", "turtle", 1], ["Mouse being eaten by a badger", "turtle", 1]]), [
      ["In plant, caterpillar, blackbird, which is the predator?", "Blackbird", "Caterpillar|wg", "Plant|wg", "Blackbird.", "OAK-PRS"],
      ["In plant, caterpillar, blackbird, which is the prey?", "Caterpillar", "Blackbird|wg", "Plant|wg", "Caterpillar.", "OAK-PRS"],
      ["Which is a producer in that chain?", "Plant", "Caterpillar|wg", "Blackbird|wg", "Plant.", "OAK-PRS"],
      ["Are predators also consumers?", "Yes", "No, they are producers|oc", "No, they are plants|oc", "Consumers include predators.", "OAK-CMP"],
      ["Can a badger be both predator and prey?", "Yes, many animals are both", "No|oc", "Only in the sea|pl", "Many are both.", "OAK-PP"],
      ["Does the blackbird hunt and eat the caterpillar?", "Yes", "No, the caterpillar eats it|oc", "No, they ignore each other|oc", "Predator.", "OAK-PRS"]
    ]),
    ctLv(7, "classify", "badger-in-the-middle", [
      ctB("Look at plant, mouse, badger, bobcat. The mouse eats the plant.", gkChain("Plant to mouse", [PLANT, MOUSE, BADGER, BOBCAT], 1), F("Consumers eat plants or other animals; the first consumer can be a herbivore or an omnivore"), [["herbivore", "an animal that eats only plants"]]),
      ctB("The badger eats the mouse, so the badger is a predator. The mouse is its prey.", gkChain("Badger hunts", [PLANT, MOUSE, BADGER, BOBCAT], 2), F("A predator hunts, kills and eats other animals"), [["hunts", "chases to catch"]]),
      ctB("The bobcat eats the badger. So the badger is predator and prey in the same chain.", gkChain("Both roles", [PLANT, MOUSE, BADGER, BOBCAT], 2), F("Some animals can be both predator and prey"), [["both roles", "two jobs at once"]])
    ], ctPrd("Which role?", [
      ["Plant, mouse, badger, bobcat. The mouse eats the plant.", gkChain("The mouse", [PLANT, MOUSE, BADGER, BOBCAT], 1), gkChain("A consumer", [PLANT, MOUSE, BADGER, BOBCAT], 1), "What is the mouse here?", "A consumer", "A producer", "A rock", "It eats the plant."],
      ["The badger eats the mouse.", gkChain("The badger", [PLANT, MOUSE, BADGER, BOBCAT], 2), gkChain("A predator", [PLANT, MOUSE, BADGER, BOBCAT], 2), "What is the badger to the mouse?", "A predator", "Prey", "A producer", "It hunts the mouse."],
      ["The bobcat eats the badger.", gkChain("The badger again", [PLANT, MOUSE, BADGER, BOBCAT], 2), gkChain("Prey", [PLANT, MOUSE, BADGER, BOBCAT], 2), "What is the badger to the bobcat?", "Prey", "A predator", "A producer", "It is hunted by the bobcat."]
    ]), [
      ["In plant, mouse, badger, bobcat, what eats the plant?", "The mouse", "The bobcat|wg", "The badger|wg", "Mouse.", "OAK-CFC"],
      ["Which is the badger to the mouse?", "A predator", "Prey|wg", "A producer|wg", "Predator.", "OAK-PP"],
      ["Which is the badger to the bobcat?", "Prey", "A predator|wg", "A producer|wg", "Prey.", "OAK-PP"],
      ["Which animal is both predator and prey in this chain?", "The badger", "The plant|wg", "The bobcat|wg", "Badger.", "OAK-PP"],
      ["Which is the producer?", "The plant", "The mouse|wg", "The bobcat|wg", "Plant.", "OAK-CFC"],
      ["Does the arrow point from the badger to the mouse?", "No, it points from the mouse to the badger", "Yes|td", "There are no arrows|oc", "Food to eater.", "OAK-SFC"]
    ]),
    ctLv(8, "explain", "explain-a-chain", [
      ctB("Explain a chain in order. The plant makes its own food.", gkChain("Start", [PLANT], 0), F("A producer makes its own food, and plants are producers"), [["explain", "make clear"]]),
      ctB("The caterpillar eats the plant. The blackbird eats the caterpillar.", gkChain("Next links", [PLANT, CAT, BIRD], -1), F("A caterpillar eating a plant is a consumer eating a producer"), [["links", "the connected parts of a chain"]]),
      ctB("Each arrow points from the food to the eater. The chain shows how they depend on each other.", gkChain("Depend on each other", [PLANT, CAT, BIRD], -1), F("A food chain shows how animals and plants depend on each other for food"), [["depend", "need"]])
    ], ctExp("Explain the chain", "Fill in each link.", [
      ["Plant, caterpillar, blackbird.", [["The plant makes its own...", "food", "predator|wg", "arrow|wg", "Food."], ["The caterpillar eats the...", "plant", "blackbird|wg", "arrow|wg", "Plant."], ["The blackbird eats the...", "caterpillar", "plant|wg", "arrow|wg", "Caterpillar."], ["Arrows point from the food to the...", "eater", "plant|wg", "ground|wg", "Eater."]]],
      ["Grass, sheep.", [["Grass is a...", "producer", "predator|wg", "consumer|wg", "Producer."], ["A sheep eating grass is a consumer eating a...", "producer", "predator|wg", "worm|wg", "Producer."], ["A sheep eats only plants, so it is a...", "herbivore", "predator|wg", "producer|wg", "Herbivore."], ["The arrow goes from grass to...", "sheep", "worm|wg", "ground|wg", "Sheep."]]]
    ]), [
      ["What does the caterpillar eat in the chain?", "The plant", "The blackbird|wg", "Nothing|oc", "Plant.", "OAK-CH"],
      ["What does the blackbird eat?", "The caterpillar", "The plant|wg", "The arrow|wg", "Caterpillar.", "OAK-PRS"],
      ["Who makes their own food?", "The plant", "The caterpillar|wg", "The blackbird|wg", "Plant.", "OAK-PRO"],
      ["A sheep eats grass. What kind of consumer is it?", "A herbivore", "A predator|wg", "A producer|wg", "Herbivore.", "OAK-CON"],
      ["A food chain shows how living things depend on each other for what?", "Food", "Sleep|wg", "Air only|wg", "Food.", "OAK-SFC"],
      ["Where does the arrow point?", "From the food to the eater", "From the eater to the food|td", "Up|wg", "Food to eater.", "OAK-SFC"]
    ]),
    ctLv(9, "order", "build-the-chain", [
      ctB("Start with a producer. A plant comes first.", gkChain("1 Producer", [PLANT], 0), F("Food chains consist of a producer and consumers"), [["first", "at the start"]]),
      ctB("Then comes the first consumer. This can be a herbivore, like a caterpillar.", gkChain("2 First consumer", [PLANT, CAT], 1), F("The first consumer in a food chain can be a herbivore or an omnivore"), [["omnivore", "an animal that eats plants and animals"]]),
      ctB("Then comes a predator, like a blackbird.", gkChain("3 Predator", [PLANT, CAT, BIRD], 2), F("A chain can be a plant producer, a caterpillar as prey and a blackbird as predator"), [["next", "after that"]])
    ], ctPrd("What comes next?", [
      ["A plant is the producer. What comes next?", gkChain("Next?", [PLANT], -1), gkChain("A herbivore", [PLANT, CAT], 1), "What is the first consumer?", "A herbivore such as a caterpillar", "A predator such as a blackbird", "A bobcat", "A herbivore eats the plant."],
      ["Plant, caterpillar. Then what?", gkChain("Next?", [PLANT, CAT], -1), gkChain("A predator", [PLANT, CAT, BIRD], 2), "Who eats the caterpillar?", "A predator such as a blackbird", "The plant", "A rock", "The blackbird."],
      ["Grass, sheep. What is the producer?", gkChain("Which one?", [GRASS, SHEEP], -1), gkChain("Grass", [GRASS, SHEEP], 0), "Which is the producer?", "Grass", "Sheep", "Neither", "Grass makes its own food."]
    ]), [
      ["Which comes first in a food chain?", "A producer", "A predator|td", "A consumer|td", "Producer first.", "OAK-CFC"],
      ["Which is the correct order?", "Plant, caterpillar, blackbird", "Blackbird, plant, caterpillar|td", "Caterpillar, blackbird, plant|td", "Plant first.", "OAK-PRS"],
      ["Who comes after the caterpillar?", "The blackbird", "The plant|td", "The arrow|wg", "Blackbird.", "OAK-PRS"],
      ["Which is the first consumer in plant, caterpillar, blackbird?", "Caterpillar", "Blackbird|td", "Plant|wg", "Caterpillar.", "OAK-CON"],
      ["Where does the arrow start?", "At the food", "At the eater|td", "At the sky|wg", "Food.", "OAK-SFC"],
      ["Which can be the first consumer?", "A herbivore", "Only a predator|oc", "A rock|wg", "Herbivore.", "OAK-CON"]
    ]),
    ctLv(10, "diagnose", "fix-the-chain", [
      ctB("Fix the chain. A chain with the arrows the wrong way points from predator to prey.", gkChain("Wrong way", [BIRD, CAT, PLANT], -1), F("Pupils often draw arrows from predator to prey instead of from prey to predator"), [["fix", "put right"]]),
      ctB("Fix a chain with no producer. Add a plant at the start.", gkChain("Add a producer", [PLANT, MOUSE, BADGER, BOBCAT], 0), F("A chain of mouse, badger and bobcat is missing a producer"), [["add", "put in"]]),
      ctB("Fix claims about humans and orcas. Neither is a producer.", T3([["Human", "Not a producer"], ["Orca", "Not a producer"], ["Oak tree", "A producer"]], "Producers", ["#c8761f", "#8a4a9e", "#17856b"]), F("An oak tree is a producer; a human is not a producer; an orca is not a producer"), [["claim", "something someone says is true"]])
    ], ctClm([
      ["Chains: Ana drew blackbird, caterpillar, plant with arrows pointing that way.", "Is her chain right?", "No, the arrows should point from the plant to the caterpillar to the blackbird", "Yes, the arrows show who eats whom|oc", "Yes, big animals go first|oc", "Food to eater.", "OAK-SFC"],
      ["Chains: Ben says an oak tree is a consumer.", "Is Ben right?", "No, an oak tree is a producer", "Yes, it eats leaves|oc", "Yes, all trees are consumers|oc", "Producer.", "OAK-PFC"],
      ["Chains: Cleo says a human is a producer.", "Is Cleo right?", "No, a human is not a producer", "Yes, humans make their own food|oc", "Yes, all living things are producers|oc", "Not a producer.", "OAK-PFC"]
    ]), [
      ["Is a polar bear a consumer?", "Yes", "No, it is a producer|oc", "No, it is a plant|oc", "Consumer.", "OAK-PFC"],
      ["Is an orca a producer?", "No", "Yes|oc", "Yes, because it is big|oc", "Not a producer.", "OAK-PFC"],
      ["Is an oak tree a producer?", "Yes", "No|oc", "No, it is prey|oc", "Producer.", "OAK-PFC"],
      ["How do you fix a chain with no producer?", "Add a plant at the start", "Add a bobcat at the start|wg", "Remove the arrows|wg", "Producer first.", "OAK-CFC"],
      ["How do you fix arrows that point from predator to prey?", "Point them from the food to the eater", "Remove them|wg", "Make them longer|wg", "Fix the direction.", "OAK-SFC"],
      ["Is a human a producer?", "No", "Yes|oc", "Yes, in some chains|oc", "Not a producer.", "OAK-PFC"]
    ]),
    ctLv(11, "calculate", "count-the-links", [
      ctB("Count the links in a chain. Plant, caterpillar, blackbird has 3 living things.", gkChain("3 links", [PLANT, CAT, BIRD], -1), F("A chain can be a plant producer, a caterpillar as prey and a blackbird as predator"), [["links", "the connected parts"]]),
      ctB("Plant, mouse, badger, bobcat has 4 living things. 4 minus 1 producer is 3 consumers.", gkChain("4 links", [PLANT, MOUSE, BADGER, BOBCAT], -1), F("Food chains consist of a producer and consumers, including predators and prey"), [["minus", "take away"]]),
      ctB("Arrows join the links. 4 living things have 3 arrows. These counts are practice sums for pictures like these.", gkChain("3 arrows", [PLANT, MOUSE, BADGER, BOBCAT], -1), F("The arrows in a food chain go from the food to the eater"), [["join", "link together"]])
    ], ctPrd("Count the links", [
      ["Plant, caterpillar, blackbird. One is a producer.", gkChain("3 things", [PLANT, CAT, BIRD], -1), gkChain("2 consumers", [PLANT, CAT, BIRD], -1), "How many consumers?", "2", "3", "1", "3 minus 1 is 2."],
      ["Plant, mouse, badger, bobcat. Count the arrows.", gkChain("4 things", [PLANT, MOUSE, BADGER, BOBCAT], -1), gkChain("3 arrows", [PLANT, MOUSE, BADGER, BOBCAT], -1), "How many arrows?", "3", "4", "5", "One fewer than the links."],
      ["Plant, mouse, badger, bobcat. One is a producer. How many are consumers?", gkChain("4 things", [PLANT, MOUSE, BADGER, BOBCAT], -1), gkChain("3 consumers", [PLANT, MOUSE, BADGER, BOBCAT], -1), "How many consumers?", "3", "4", "1", "4 minus 1 is 3."]
    ]), [
      ["Plant, caterpillar, blackbird. How many consumers?", "2", "3|cs", "1|cs", "3 - 1.", "OAK-PRS"],
      ["Plant, mouse, badger, bobcat. How many arrows?", "3", "4|cs", "5|cs", "4 - 1.", "OAK-CFC"],
      ["Plant, mouse, badger, bobcat. How many consumers?", "3", "4|cs", "1|cs", "4 - 1.", "OAK-CFC"],
      ["Plant, caterpillar, blackbird. How many arrows?", "2", "3|cs", "1|cs", "3 - 1.", "OAK-PRS"],
      ["Are these chain counts real counts of animals in a wood?", "No, they only count the links in a drawn chain", "Yes, in every wood|fc", "Yes, measured by Oak|fc", NOTE, "OAK-CFC"],
      ["Which way do the arrows point?", "From the food to the eater", "From the eater to the food|td", "Both ways|oc", "Food to eater.", "OAK-SFC"]
    ]),
    ctLv(12, "joined up", "the-whole-chain", [
      ctB("Put it together. A plant makes its own food. It is the producer.", gkChain("Producer", [PLANT, CAT, BIRD], 0), F("A producer makes its own food, and plants are producers"), [["producer", "a living thing that makes its own food"]]),
      ctB("The caterpillar and blackbird are consumers. The blackbird is a predator and the caterpillar is prey.", gkChain("Consumers", [PLANT, CAT, BIRD], -1), F("Consumers include predators; a blackbird as predator and a caterpillar as prey"), [["consumer", "a living thing that eats plants or animals"]]),
      ctB("Arrows point from the food to the eater. A change to one population can affect the others.", gkChain("A change spreads", [PLANT, CAT, BIRD], -1), F("A change to one population can affect other populations in a food chain"), [["population", "all the living things of one kind in a place"]])
    ], ctExp("The whole chain", "Join it all up.", [
      ["Roles.", [["A plant is a...", "producer", "predator|wg", "consumer|wg", "Producer."], ["A caterpillar eating a plant is a... eating a producer", "consumer", "producer|wg", "predator of the plant|wg", "Consumer."], ["A blackbird eating a caterpillar is a predator eating...", "prey", "a producer|wg", "a rock|wg", "Prey."], ["A herbivore eats only...", "plants", "animals|wg", "rocks|wg", "Plants."]]],
      ["Arrows and changes.", [["Arrows go from the food to the...", "eater", "plant|wg", "ground|wg", "Eater."], ["A food chain shows how living things... each other for food", "depend on", "ignore|wg", "hide from|wg", "Depend."], ["Many animals are both predator and...", "prey", "producer|wg", "plant|wg", "Prey."], ["A change to one population can... others", "affect", "ignore|wg", "hide|wg", "Affect."]]]
    ]), [
      ["What is a producer?", "A living thing that makes its own food", "An animal that hunts|wg", "An animal that is hunted|wg", "Makes its own.", "OAK-PRO"],
      ["What is a predator?", "An animal that hunts, kills and eats other animals", "A plant|wg", "An animal that eats only plants|wg", "Hunts.", "OAK-PP"],
      ["Which way do the arrows point?", "From the food to the eater", "From the eater to the food|td", "Both ways|oc", "Food to eater.", "OAK-SFC"],
      ["Can a change to one population affect others?", "Yes", "No|oc", "Never|oc", "It can.", "OAK-CH"],
      ["Which is a producer?", "An oak tree", "A polar bear|wg", "A human|wg", "Oak tree.", "OAK-PFC"],
      ["Can an animal be both predator and prey?", "Yes, many are", "No, never|oc", "Only plants can|oc", "Many are.", "OAK-PP"]
    ])
  ]);
})();
