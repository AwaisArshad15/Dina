// Science Year 5: Plant reproduction (Oak National Academy, Reproduction and life cycles: plants). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-ASX", "Asexual reproduction in plants (Year 5): reproduce means living things create offspring; asexual reproduction involves one parent and the offspring have the same characteristics as the parent; a clone is offspring made asexually with identical characteristics; bulbs, runners and tubers are examples; tubers and bulbs are found under the ground; runners are long horizontal stems that can take root and grow new plants; plants do not only reproduce by seeds, for example garlic bulbs, spider plants and strawberry runners", BASE + "asexual-reproduction-in-plants"),
    S("OAK-CUT", "Plants from cuttings (Year 5): some plants make a new plant from part of a single plant; cuttings produce clones of the parent; to take a cutting cut a small stem or side stem, remove all but the very top leaves, place it in water or compost and keep it light and warm but out of direct sunlight; growth can be observed and recorded over time, for example plant height", BASE + "plants-from-cuttings"),
    S("OAK-FLW", "Parts of a flowering plant and what they do (Year 5): the flower allows the plant to reproduce; the anther is the male part that produces pollen; the stigma is the sticky part at the top of the female part that catches pollen; the ovary is where seeds form after fertilisation; petals attract pollinators", BASE + "parts-of-a-flowering-plant-and-what-they-do"),
    S("OAK-LIF", "Plant life cycles (Year 5): pollination is when pollen moves from the anther of one flower to the stigma of another flower of the same species; the order is pollen reaches the stigma, pollen moves to the ovary, the flower is fertilised and seeds form in the ovary; a flower is pollinated by animals or wind; seeds are then dispersed; plants do not make seeds automatically, they only do so after pollination and fertilisation", BASE + "plant-life-cycles"),
    S("OAK-POL", "Pollinators (Year 5, non-statutory): plants are pollinated by animals and pollinators share common features", BASE + "pollinators-non-statutory")
  ];

  g5Topic("sci5-plants", "life5", "Living things", "How plants reproduce", SRC, [
    ctLv(1, "recognise", "name-the-flower-parts", [
      ctB("A flower lets the plant reproduce. Reproduce means to create offspring.", g5Flower("A flower", 0), F("The flower allows the plant to reproduce; offspring are the young that living things create"), [["reproduce", "make young of the same kind"], ["offspring", "the young that are made"]]),
      ctB("The anther is the male part. It makes pollen.", g5Flower("Anther", 0, "anther"), F("The anther is the male part of the flower that produces pollen"), [["anther", "the male part that makes pollen"], ["pollen", "the powder made by the anther"]]),
      ctB("The stigma is sticky and catches pollen. The ovary is where seeds form.", g5Flower("Stigma and ovary", 0, "stigma"), F("The stigma is the sticky part that catches pollen; the ovary is where seeds form after fertilisation"), [["stigma", "the sticky part that catches pollen"], ["ovary", "where seeds form"]])
    ], ctSort("Male or female part?", "Which part does each job?", "Male part", "Female part", [["Anther", "paper", 0], ["Makes pollen", "paper", 0], ["Pollen starts here", "paper", 0], ["Stigma", "paper", 1], ["Catches pollen", "paper", 1], ["Ovary", "paper", 1]]), [
      ["Which part of a flower makes pollen?", "The anther", "The stigma|ms", "The ovary|ms", "Anther.", "OAK-FLW"],
      ["Which part catches pollen?", "The stigma", "The anther|ms", "The petal|ms", "Sticky stigma.", "OAK-FLW"],
      ["Where do seeds form?", "In the ovary", "In the anther|ms", "On the petal|ms", "Ovary.", "OAK-FLW"],
      ["What do petals do?", "Attract pollinators", "Make seeds|ms", "Catch pollen|ms", "Attract.", "OAK-FLW"],
      ["What does reproduce mean?", "To create offspring", "To grow taller|wg", "To make food|wg", "Offspring.", "OAK-ASX"],
      ["Which part of a flower is the male part?", "The anther", "The ovary|ms", "The stigma|ms", "Male.", "OAK-FLW"]
    ]),
    ctLv(2, "observe", "one-parent-or-pollen", [
      ctB("Some plants need pollen before they can make seeds.", g5Flower("Needs pollen", 1, "stigma"), F("Plants only make seeds after pollination and fertilisation"), [["pollination", "moving pollen from anther to stigma"]]),
      ctB("Some plants reproduce with only one parent. This is asexual reproduction.", tpChain(["One parent", "Offspring"]), F("Asexual reproduction involves one parent and the offspring have the same characteristics as the parent"), [["asexual", "with only one parent"], ["parent", "the plant that the offspring comes from"]]),
      ctB("Bulbs, runners and tubers are ways a plant can reproduce without seeds.", g5Chain("Without seeds", [C("bulb", "Bulb"), C("runner", "Runner"), C("tuber", "Tuber")], -1, true), F("Bulbs, runners and tubers are examples of asexual reproduction in plants"), [["bulb", "found under the ground"], ["tuber", "found under the ground"]])
    ], ctSort("What does it need?", "Which way does the plant reproduce?", "Needs pollen first", "Needs only one parent", [["Seeds", "paper", 0], ["Pollen reaches the stigma", "paper", 0], ["Fertilised flower", "paper", 0], ["Runner", "paper", 1], ["Garlic bulb", "paper", 1], ["Tuber", "paper", 1]]), [
      ["How many parents are involved in asexual reproduction?", "One", "Two|ns", "Three|ns", "One.", "OAK-ASX"],
      ["Which of these is found under the ground?", "A bulb", "A runner|ms", "A cutting|ms", "Bulbs and tubers.", "OAK-ASX"],
      ["What is a runner?", "A long horizontal stem that can take root and grow new plants", "A part that makes pollen|ms", "A seed with wings|ms", "Runner.", "OAK-ASX"],
      ["Do plants only reproduce by seeds?", "No, for example bulbs, runners and tubers", "Yes, only by seeds|oc", "Yes, and only flowers|oc", "No.", "OAK-ASX"],
      ["Which plant makes new plants from runners?", "A strawberry plant", "A garlic plant|ms", "A pine tree|ms", "Strawberry.", "OAK-ASX"],
      ["Which plant reproduces from a bulb?", "Garlic", "Strawberry|ms", "Spider plant|ms", "Garlic bulb.", "OAK-ASX"]
    ]),
    ctLv(3, "apply", "pollination-steps", [
      ctB("Pollination is when pollen moves from the anther of one flower to the stigma of another flower of the same species.", g5Flower("Pollination", 1, "stigma"), F("Pollination is when pollen moves from the anther of one flower to the stigma of another flower of the same species"), [["species", "one kind of living thing"]]),
      ctB("A flower is pollinated by animals or wind.", tpChain(["Animals", "or wind", "carry pollen"]), F("A flower is pollinated by animals or wind"), [["pollinator", "an animal that moves pollen"]]),
      ctB("After pollination pollen moves to the ovary, the flower is fertilised and seeds form.", g5Flower("Seeds form", 3, "ovary"), F("Pollen reaches the stigma, pollen moves to the ovary, the flower is fertilised and seeds form in the ovary"), [["fertilised", "pollen has joined with the female part"]])
    ], ctExp("Pollination story", "Fill in the missing word.", [
      ["The pollen.", [["The anther makes ...", "pollen", "seeds|ms", "petals|ms", "Pollen."], ["Pollen is moved to the ...", "stigma", "anther|ms", "stem|ms", "Stigma."], ["Pollen is moved by animals or ...", "wind", "water only|ms", "sunlight|ms", "Wind."], ["This moving of pollen is called ...", "pollination", "reproduction|wg", "digestion|wg", "Pollination."]]],
      ["The seeds.", [["After pollination the flower is ...", "fertilised", "dispersed|wg", "planted|wg", "Fertilised."], ["Seeds form in the ...", "ovary", "anther|ms", "stigma|ms", "Ovary."], ["Seeds are then ...", "dispersed", "pollinated|wg", "fertilised|wg", "Dispersed."], ["Plants make seeds only after ...", "pollination", "sunrise|wg", "watering|wg", "Pollination."]]]
    ]), [
      ["What is pollination?", "Pollen moving from an anther to a stigma", "Seeds moving to the soil|wg", "A cutting growing roots|wg", "Pollination.", "OAK-LIF"],
      ["Which two things can pollinate a flower?", "Animals or wind", "Rain or snow|ms", "Roots or stems|ms", "Animals or wind.", "OAK-LIF"],
      ["Where does pollen go after it reaches the stigma?", "To the ovary", "Back to the anther|ms", "Into the petal|ms", "Ovary.", "OAK-LIF"],
      ["Where do seeds form?", "In the ovary", "On the stigma|ms", "In the anther|ms", "Ovary.", "OAK-LIF"],
      ["What happens to seeds after they form?", "They are dispersed", "They are pollinated|wg", "They become pollen|wg", "Dispersed.", "OAK-LIF"],
      ["Pollen moves between flowers of which kind?", "The same species", "Any species|oc", "Only different species|oc", "Same species.", "OAK-LIF"]
    ]),
    ctLv(4, "infer", "what-happens-next", [
      ctB("Work out the next step from where the pollen is.", g5Flower("Pollen on stigma", 1), F("Pollen reaches the stigma, pollen moves to the ovary, the flower is fertilised and seeds form in the ovary"), [["next", "the step after this one"]]),
      ctB("Pollen has reached the ovary. The flower is fertilised next.", g5Flower("Pollen in ovary", 2), F("Pollen moves to the ovary, then the flower is fertilised and seeds form"), [["ovary", "where seeds form"]]),
      ctB("The flower is fertilised. Seeds form in the ovary next.", g5Flower("Seeds", 3), F("The flower is fertilised and seeds form in the ovary"), [["fertilised", "pollen has joined with the female part"]])
    ], ctPrd("What happens next?", [
      ["Pollen has landed on the stigma.", g5Flower("Pollen on stigma", 1), g5Flower("Next", 2), "What happens next?", "Pollen moves to the ovary", "Seeds form at once", "The petals fall off", "Stigma, then ovary."],
      ["Pollen has moved to the ovary.", g5Flower("Pollen in ovary", 2), g5Flower("Next", 3), "What happens next?", "The flower is fertilised", "Pollen is made", "The anther grows", "Fertilised next."],
      ["The flower has been fertilised.", g5Flower("Fertilised", 2), g5Flower("Next", 3), "What forms in the ovary?", "Seeds", "Pollen", "Petals", "Seeds form."]
    ]), [
      ["Pollen has landed on the stigma. What happens next?", "Pollen moves to the ovary", "Seeds are dispersed|td", "The pollen is made|td", "To the ovary.", "OAK-LIF"],
      ["Pollen has moved to the ovary. What happens next?", "The flower is fertilised", "Pollen reaches the stigma|td", "Seeds are dispersed|td", "Fertilised.", "OAK-LIF"],
      ["The flower is fertilised. What forms in the ovary?", "Seeds", "Pollen|ms", "Petals|ms", "Seeds.", "OAK-LIF"],
      ["A runner touches soil. What may happen?", "It can take root and grow a new plant", "It makes pollen|ms", "It turns into a flower|ms", "Takes root.", "OAK-ASX"],
      ["A cutting is placed in water and kept light and warm. What may happen?", "It can grow into a new plant", "It makes pollen at once|oc", "It becomes a seed|oc", "New plant.", "OAK-CUT"],
      ["Seeds have formed. What stage comes after?", "Seeds are dispersed", "Pollen reaches the stigma|td", "The flower is fertilised|td", "Dispersed.", "OAK-LIF"]
    ]),
    ctLv(5, "evidence", "check-plant-claims", [
      ctB("Plants do not make seeds automatically. They need pollination and fertilisation first.", g5Flower("Seeds need pollination", 1), F("Plants do not make seeds automatically, they only do so after pollination and fertilisation"), [["automatically", "by itself with no steps"]]),
      ctB("Plants can also reproduce with no seeds at all. Garlic bulbs, spider plants and strawberry runners are examples.", g5Chain("No seeds needed", [C("bulb", "Garlic bulb"), C("runner", "Runner")], -1, true), F("Plants do not only reproduce by seeds, for example garlic bulbs, spider plants and strawberry runners"), [["evidence", "facts that show a claim is true or false"]]),
      ctB("A cutting makes a clone of the parent. A clone has identical characteristics.", g5Chain("Cutting", [C("parentplant", "Parent"), C("cutting", "Cutting")]), F("Cuttings produce clones of the parent plant; a clone has identical characteristics"), [["clone", "offspring identical to its parent"]])
    ], ctClm([
      ["Claim: Tom says plants make seeds automatically.", "Is Tom right?", "No, they need pollination and fertilisation first", "Yes, every flower makes seeds|oc", "Yes, if it is watered|oc", "Steps first.", "OAK-LIF"],
      ["Claim: Asha says plants only reproduce by seeds.", "Is Asha right?", "No, bulbs, runners and tubers are other ways", "Yes, only seeds|oc", "Yes, only flowers|oc", "Not only seeds.", "OAK-ASX"],
      ["Claim: Ben says a cutting grows into a plant different from its parent.", "Is Ben right?", "No, a cutting grows into a clone of the parent", "Yes, it is always different|oc", "Yes, it becomes a new species|oc", "Clone.", "OAK-CUT"]
    ]), [
      ["Do plants make seeds automatically?", "No, only after pollination and fertilisation", "Yes, always|oc", "Yes, in spring|oc", "No.", "OAK-LIF"],
      ["Can a plant reproduce without seeds?", "Yes, for example with runners, bulbs or tubers", "No, never|oc", "Only with cuttings from the shop|oc", "Yes.", "OAK-ASX"],
      ["Is a cutting different from its parent?", "No, it is a clone with the same characteristics", "Yes, always|oc", "Yes, it changes colour|oc", "Clone.", "OAK-CUT"],
      ["Which example shows a plant that reproduces without seeds?", "A strawberry runner", "A flower making pollen|ms", "A seed in a pod|ms", "Runner.", "OAK-ASX"],
      ["How can growth of a cutting be recorded?", "Measure its height over time", "Guess from the leaf colour|wg", "Count the petals|wg", "Height over time.", "OAK-CUT"],
      ["Do all plants need animals or wind to reproduce?", "No, asexual reproduction needs only one parent", "Yes, all plants|oc", "Yes, and only animals|oc", "Not all.", "OAK-ASX"]
    ]),
    ctLv(6, "compare", "seeds-or-clones", [
      ctB("Seeds need pollination. Offspring from seeds can have characteristics from more than one plant.", g5Flower("With seeds", 3), F("Asexual reproduction involves one parent; plants that use seeds first need pollination and fertilisation"), [["characteristics", "features of a living thing"]]),
      ctB("Asexual reproduction has one parent. The offspring are clones with the same characteristics.", tpChain(["One parent", "A clone"]), F("Asexual reproduction involves one parent and the offspring have the same characteristics as the parent"), [["clone", "offspring identical to its parent"]]),
      ctB("Compare the two ways of reproducing before you decide which one a plant is using.", tpChain(["Seeds", "Pollination", "or", "One parent"]), F("Asexual reproduction needs one parent; pollination moves pollen between flowers of the same species"), [["compare", "say how things are alike and different"]])
    ], ctSort("Seeds or one parent?", "Which way is it?", "Seeds with pollination", "One parent (asexual)", [["Anther and stigma", "paper", 0], ["Pollinated by animals or wind", "paper", 0], ["Seeds form in the ovary", "paper", 0], ["Offspring is a clone", "paper", 1], ["Runner takes root", "paper", 1], ["Cutting grows roots", "paper", 1]]), [
      ["Which way makes a clone?", "Asexual reproduction", "Pollination|ms", "Seed dispersal|ms", "Asexual.", "OAK-ASX"],
      ["Which way needs pollen to move between flowers?", "Reproduction with seeds", "A cutting|ms", "A runner|ms", "Pollen.", "OAK-LIF"],
      ["Which needs two flowers of the same species?", "Pollination", "A cutting|ms", "A bulb|ms", "Same species.", "OAK-LIF"],
      ["Which needs only one parent plant?", "A cutting", "Pollination|ms", "Seed formation|ms", "One parent.", "OAK-CUT"],
      ["Which is found under the ground, a runner or a tuber?", "A tuber", "A runner|ms", "A cutting|ms", "Tubers.", "OAK-ASX"],
      ["What do clones share with the parent?", "The same characteristics", "A different flower colour|oc", "Nothing|oc", "Same.", "OAK-ASX"]
    ]),
    ctLv(7, "classify", "which-method", [
      ctB("A runner is a long horizontal stem that can take root and grow new plants.", g5Chain("A runner", [C("runner", "Runner")]), F("Runners are long horizontal stems that can take root and grow new plants"), [["runner", "a long horizontal stem"]]),
      ctB("A bulb or a tuber is found under the ground and can grow a new plant.", g5Chain("Under the ground", [C("bulb", "Bulb"), C("tuber", "Tuber")], -1, true), F("Tubers and bulbs are found under the ground and are examples of asexual reproduction"), [["tuber", "a part found under the ground that can grow a new plant"]]),
      ctB("A cutting is a piece of stem placed in water or compost.", g5Chain("A cutting", [C("cutting", "Cutting")]), F("To take a cutting, cut a small stem, remove all but the top leaves and place it in water or compost"), [["cutting", "a piece of stem that grows into a new plant"]])
    ], ctPrd("Which method?", [
      ["A strawberry plant sends out a long stem that takes root.", g5Chain("Clue", [C("runner", "Long stem", "takes root")]), g5Chain("A runner", [C("runner", "Runner")]), "Which is it?", "A runner", "A tuber", "A cutting", "Long horizontal stem."],
      ["A garlic plant grows from a part under the ground.", g5Chain("Clue", [C("bulb", "Under ground")]), g5Chain("A bulb", [C("bulb", "Bulb")]), "Which is it?", "A bulb", "A runner", "A cutting", "Garlic bulb."],
      ["A piece of stem is put in water and grows roots.", g5Chain("Clue", [C("cutting", "Stem in water")]), g5Chain("A cutting", [C("cutting", "Cutting")]), "Which is it?", "A cutting", "A bulb", "A tuber", "Stem in water."]
    ]), [
      ["A long horizontal stem takes root and grows a new plant. What is it?", "A runner", "A tuber|ms", "A bulb|ms", "Runner.", "OAK-ASX"],
      ["A garlic plant grows from an underground part. What is it?", "A bulb", "A runner|ms", "A cutting|ms", "Bulb.", "OAK-ASX"],
      ["A piece of stem grows roots in water. What is it?", "A cutting", "A tuber|ms", "A runner|ms", "Cutting.", "OAK-CUT"],
      ["Which two are found under the ground?", "Bulbs and tubers", "Runners and cuttings|ms", "Cuttings and seeds|ms", "Under ground.", "OAK-ASX"],
      ["A spider plant makes new plants without seeds. What type is this?", "Asexual reproduction", "Pollination|ms", "Fertilisation|ms", "Asexual.", "OAK-ASX"],
      ["The offspring of asexual reproduction are called what?", "Clones", "Pollinators|ms", "Seeds|ms", "Clones.", "OAK-ASX"]
    ]),
    ctLv(8, "explain", "take-a-cutting", [
      ctB("To take a cutting, cut a small stem or side stem from the parent plant.", g5Chain("Step one", [C("parentplant", "Parent"), C("cutting", "Cutting")]), F("To take a cutting, cut a small stem or side stem"), [["side stem", "a stem growing off the main stem"]]),
      ctB("Remove all but the very top leaves, then place the stem in water or compost.", g5Chain("Step two", [C("cutting", "Cutting", "water or compost")]), F("Remove all but the very top leaves and place the cutting in water or compost"), [["compost", "soil that helps plants grow"]]),
      ctB("Keep it light and warm but out of direct sunlight. It grows into a clone.", g5Chain("Step three", [C("cutting", "Light and warm", "not direct sun")]), F("Keep the cutting light and warm but out of direct sunlight; it grows into a clone of the parent"), [["direct sunlight", "sunshine falling straight on it"]])
    ], ctExp("Taking a cutting", "Fill in the missing word.", [
      ["The steps.", [["First cut a small ... from the plant", "stem", "root|ms", "seed|ms", "Stem."], ["Remove all but the very top ...", "leaves", "roots|ms", "petals|ms", "Leaves."], ["Place it in water or ...", "compost", "sand only|ms", "ice|ms", "Compost."], ["Keep it light and warm but out of direct ...", "sunlight", "water|wg", "wind|wg", "Sunlight."]]],
      ["The result.", [["The cutting grows into a ...", "clone", "seed|wg", "pollinator|wg", "Clone."], ["Cuttings come from ... parent", "one", "two|ns", "three|ns", "One."], ["Growth can be recorded as ... over time", "height", "colour of the pot|wg", "weight of the soil|wg", "Height."], ["This is ... reproduction", "asexual", "pollinated|wg", "fertilised|wg", "Asexual."]]]
    ]), [
      ["What do you cut from the parent plant to take a cutting?", "A small stem or side stem", "A flower only|ms", "A seed|ms", "Stem.", "OAK-CUT"],
      ["What do you remove from the cutting?", "All but the very top leaves", "All of the stem|ms", "The top leaves only|ms", "Most leaves.", "OAK-CUT"],
      ["Where do you place the cutting?", "In water or compost", "In direct sunlight|ms", "In a freezer|ms", "Water or compost.", "OAK-CUT"],
      ["Where should the cutting be kept?", "Light and warm but out of direct sunlight", "In the dark and cold|ms", "In direct sunlight|ms", "Light and warm.", "OAK-CUT"],
      ["What does a cutting grow into?", "A clone of the parent", "A different plant|ms", "A flower only|ms", "Clone.", "OAK-CUT"],
      ["What can be measured to record the growth?", "The height of the plant over time", "The age of the pot|wg", "The colour of the water|wg", "Height.", "OAK-CUT"]
    ]),
    ctLv(9, "order", "plant-life-cycle-order", [
      ctB("The order: pollen reaches the stigma, pollen moves to the ovary, the flower is fertilised, seeds form.", g5Flower("In order", 1), F("The order is pollen reaches the stigma, pollen moves to the ovary, the flower is fertilised and seeds form"), [["in order", "one after another"]]),
      ctB("A seed becomes a seedling, then a plant with flowers. The flowers are pollinated and make seeds.", g5Chain("A plant cycle", [C("seed", "Seed"), C("seedling", "Seedling"), C("parentplant", "Flowering plant"), C("fruit", "Seeds again")]), F("Seeds are formed after pollination and fertilisation, and then dispersed"), [["seedling", "a very young plant"]]),
      ctB("For a cutting: cut the stem, remove leaves, place in water or compost, keep light and warm.", g5Chain("Cutting steps", [C("parentplant", "Cut"), C("cutting", "Place"), C("cutting", "Keep warm")]), F("Cut a small stem, remove all but the top leaves, place in water or compost, keep light and warm"), [["steps", "actions in order"]])
    ], ctPrd("Which step is next?", [
      ["The anther has made pollen.", g5Flower("Pollen made", 0), g5Flower("Next", 1), "What happens next in pollination?", "Pollen reaches the stigma", "Seeds are dispersed", "The flower is fertilised", "Stigma first."],
      ["A cutting has had its lower leaves removed.", g5Chain("Leaves removed", [C("cutting", "Leaves off")]), g5Chain("Next", [C("cutting", "In water or compost")]), "What is the next step?", "Place it in water or compost", "Dig up the roots", "Remove the top leaves", "Place it."],
      ["Seeds have formed in the ovary.", g5Flower("Seeds formed", 3), g5Chain("Next", [C("seed", "Dispersed")]), "What happens to the seeds?", "They are dispersed", "They become pollen", "They are fertilised", "Dispersed."]
    ]), [
      ["Which comes first?", "Pollen reaches the stigma", "Seeds form in the ovary|td", "The flower is fertilised|td", "Stigma first.", "OAK-LIF"],
      ["Which comes straight after pollen reaches the stigma?", "Pollen moves to the ovary", "Seeds are dispersed|td", "Seeds form|td", "Ovary.", "OAK-LIF"],
      ["Which comes straight before seeds form?", "The flower is fertilised", "Pollen is made|td", "Seeds are dispersed|td", "Fertilised.", "OAK-LIF"],
      ["Which comes last?", "Seeds are dispersed", "Pollen reaches the stigma|td", "The flower is fertilised|td", "Dispersed.", "OAK-LIF"],
      ["When taking a cutting, what comes first?", "Cut a small stem", "Place it in compost|td", "Keep it light and warm|td", "Cut first.", "OAK-CUT"],
      ["In a cutting, what comes after removing the leaves?", "Place it in water or compost", "Cut the stem|td", "Measure the height|td", "Place it.", "OAK-CUT"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says pollen is made in the stigma. It is made in the anther.", g5Flower("Where is pollen made?", 0, "anther"), F("The anther is the male part that produces pollen"), [["mistake", "something wrong"]]),
      ctB("Someone says seeds form in the anther. They form in the ovary.", g5Flower("Where do seeds form?", 3, "ovary"), F("The ovary is where seeds form after fertilisation"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says a cutting needs direct sunlight. It needs to be light and warm but out of direct sunlight.", g5Chain("Cutting care", [C("cutting", "Light and warm")]), F("Keep the cutting light and warm but out of direct sunlight"), [["direct", "straight on"]])
    ], ctClm([
      ["Fix it: Pollen is made in the stigma.", "What is wrong?", "Pollen is made in the anther", "Nothing is wrong|fc", "Pollen is made in the ovary|oc", "Anther.", "OAK-FLW"],
      ["Fix it: Seeds form in the anther.", "What is wrong?", "Seeds form in the ovary", "Nothing is wrong|fc", "Seeds form on the petals|oc", "Ovary.", "OAK-FLW"],
      ["Fix it: A cutting needs direct sunlight.", "What is wrong?", "It should be light and warm but out of direct sunlight", "Nothing is wrong|fc", "It needs no light|oc", "Not direct.", "OAK-CUT"]
    ]), [
      ["Pollen is made in the stigma. What is wrong?", "It is made in the anther", "Nothing is wrong|fc", "It is made in the ovary|oc", "Anther.", "OAK-FLW"],
      ["Petals catch the pollen. What is wrong?", "The stigma catches pollen", "Nothing is wrong|fc", "The anther catches pollen|oc", "Stigma.", "OAK-FLW"],
      ["Plants make seeds automatically. What is wrong?", "They need pollination and fertilisation first", "Nothing is wrong|fc", "They need no water|oc", "Steps.", "OAK-LIF"],
      ["Plants only reproduce by seeds. What is wrong?", "Bulbs, runners and tubers are other ways", "Nothing is wrong|fc", "Only trees can use seeds|oc", "Not only seeds.", "OAK-ASX"],
      ["A runner grows underground like a bulb. What is wrong?", "A runner is a horizontal stem above the ground that takes root", "Nothing is wrong|fc", "A runner is a seed|oc", "Horizontal stem.", "OAK-ASX"],
      ["A cutting grows into a different plant from its parent. What is wrong?", "It is a clone of the parent", "Nothing is wrong|fc", "It turns into a bulb|oc", "Clone.", "OAK-CUT"]
    ]),
    ctLv(11, "calculate", "count-the-plants", [
      ctB("Count clones. One strawberry plant sends out 3 runners that each grow a new plant.", g5Chain("Runners", [C("parentplant", "1 parent"), C("runner", "3 runners")], -1, true), F("Runners are long horizontal stems that can take root and grow new plants. " + NOTE), [["total", "all together"]]),
      ctB("1 parent plus 3 new plants gives 4 plants in all.", tpChain(["1 + 3", "= 4 plants"]), F("Counts are worked from the practice numbers. " + NOTE), [["add", "put together"]]),
      ctB("A cutting grows 2 cm each week. After 4 weeks it is 8 cm taller.", tpChain(["2 x 4", "= 8 cm"]), F("Growth of cuttings can be recorded as height over time. " + NOTE), [["per week", "each week"]])
    ], ctPrd("Count and measure", [
      ["A strawberry plant has 3 runners that each grow a new plant.", tpChain(["1", "+ 3", "?"]), tpChain(["1 + 3", "= 4"]), "How many plants in all?", "4", "3", "6", "Parent plus 3."],
      ["A cutting grows 2 cm each week for 4 weeks.", tpChain(["2", "x 4", "?"]), tpChain(["2 x 4", "= 8 cm"]), "How much has it grown?", "8 cm", "6 cm", "2 cm", "2 times 4."],
      ["A cutting is 5 cm tall and grows another 8 cm.", tpChain(["5", "+ 8", "?"]), tpChain(["5 + 8", "= 13 cm"]), "How tall is it now?", "13 cm", "3 cm", "40 cm", "5 plus 8."]
    ]), [
      ["A strawberry plant has 3 runners that each grow a new plant. How many plants in all?", "4", "3|cs", "6|cs", "1 + 3.", "OAK-ASX"],
      ["A cutting grows 2 cm each week for 4 weeks. How much has it grown?", "8 cm", "6 cm|cs", "2 cm|cs", "2 x 4.", "OAK-CUT"],
      ["A cutting is 5 cm tall and grows another 8 cm. How tall is it?", "13 cm", "3 cm|cs", "40 cm|cs", "5 + 8.", "OAK-CUT"],
      ["Are these plant numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-CUT"],
      ["A cutting is 12 cm after 6 weeks. How tall per week on average?", "2 cm", "6 cm|cs", "18 cm|cs", "12 / 6.", "OAK-CUT"],
      ["What kind of reproduction needs one parent?", "Asexual", "Pollination|ms", "Fertilisation|ms", "One parent.", "OAK-ASX"]
    ]),
    ctLv(12, "joined up", "all-the-ways", [
      ctB("Plants reproduce with seeds after pollination and fertilisation.", g5Flower("With seeds", 3), F("Seeds form in the ovary after pollination and fertilisation"), [["seeds", "what forms in the ovary"]]),
      ctB("Plants also reproduce asexually with bulbs, runners, tubers and cuttings. The offspring are clones.", g5Chain("Asexual ways", [C("bulb", "Bulb"), C("runner", "Runner"), C("tuber", "Tuber"), C("cutting", "Cutting")], -1, true), F("Bulbs, runners, tubers and cuttings are examples of asexual reproduction that produce clones"), [["clone", "offspring identical to its parent"]]),
      ctB("Compare: seeds need pollination and two flowers of the same species. Asexual reproduction needs one parent.", tpChain(["Seeds", "Pollination", "vs", "One parent"]), F("Pollination moves pollen between flowers of the same species; asexual reproduction involves one parent"), [["compare", "say how things are alike and different"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["With seeds.", [["The anther makes ...", "pollen", "seeds|ms", "stigma|ms", "Pollen."], ["The stigma catches ...", "pollen", "seeds|ms", "ovary|ms", "Stigma."], ["Seeds form in the ...", "ovary", "anther|ms", "stigma|ms", "Ovary."], ["Seeds are then ...", "dispersed", "pollinated|wg", "cloned|wg", "Dispersed."]]],
      ["With one parent.", [["Asexual reproduction needs ... parent", "one", "two|ns", "three|ns", "One."], ["The offspring are ...", "clones", "seeds|wg", "pollen|wg", "Clones."], ["Underground examples are bulbs and ...", "tubers", "runners|ms", "petals|ms", "Tubers."], ["Long horizontal stems that take root are ...", "runners", "bulbs|ms", "cuttings|ms", "Runners."]]]
    ]), [
      ["Which part makes pollen?", "The anther", "The ovary|ms", "The stigma|ms", "Anther.", "OAK-FLW"],
      ["Which part catches pollen?", "The stigma", "The anther|ms", "The petal|ms", "Stigma.", "OAK-FLW"],
      ["Which way gives offspring identical to the parent?", "Asexual reproduction", "Pollination|ms", "Seed dispersal|ms", "Clones.", "OAK-ASX"],
      ["Which is not an example of asexual reproduction?", "Pollen reaching a stigma", "A strawberry runner|ms", "A garlic bulb|ms", "Pollen is for seeds.", "OAK-LIF"],
      ["Which step comes first when making seeds?", "Pollen reaches the stigma", "Seeds are dispersed|td", "The flower is fertilised|td", "Stigma first.", "OAK-LIF"],
      ["Is seed making the only way plants reproduce?", "No, bulbs, runners, tubers and cuttings also work", "Yes, only by seeds|oc", "Yes, and only flowers|oc", "No.", "OAK-ASX"]
    ])
  ]);
})();
