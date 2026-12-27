// Science Year 5: Animal life cycles (Oak National Academy, Reproduction and life cycles: animals). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const MAM = [C("babymam", "Baby"), C("youngmam", "Young"), C("mammal", "Adult")];
  const BIRD = [C("eggnest", "Egg"), C("hatchling", "Hatchling"), C("fledgling", "Fledgling"), C("bird", "Adult")];
  const AMP = [C("spawn", "Spawn", "(egg)"), C("tadpole", "Larva"), C("tadpole4", "Larva", "with legs"), C("amphibian", "Adult")];
  const INS = [C("egg", "Egg"), C("caterpillar", "Larva"), C("pupa", "Pupa"), C("butterfly", "Adult")];
  const SRC = [
    S("OAK-MAM", "Mammal life cycles (Year 5): a mammal is a warm-blooded animal that gives birth to live young and has hair or fur; mammals are born alive from their mother; the stages of a mammal life cycle are baby, young and adult; scientific diagrams show the stages; life cycles can be observed over time or researched using secondary sources", BASE + "mammal-life-cycles"),
    S("OAK-BIRD", "Bird life cycles (Year 5): the stages of a bird life cycle are egg, hatchling, fledgling and adult; the egg is a protective shell with a small bird forming inside and the bird needs time to fully form; a bird can reproduce at the adult stage; scientists communicate life cycles with life cycle diagrams", "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/reproduction-and-life-cycles-animals/lessons/bird-life-cycles"),
    S("OAK-CMB", "Comparing the life cycles of mammals and birds (Year 5): a bird is a warm-blooded animal that lays eggs and has feathers, wings and a beak; a mammal baby has just been born and needs lots of help, a young mammal is still growing and becoming more independent, an adult mammal is fully grown and able to reproduce; laying eggs is part of the life process of reproduction", BASE + "comparing-the-life-cycles-of-mammals-and-birds"),
    S("OAK-AMP", "Amphibian life cycles (Year 5): an amphibian is a cold-blooded animal that has moist skin, lays eggs and can live on land and in water; other animals, including amphibians, lay eggs and these can look different from bird eggs; frogspawn can be observed; scientists use simple language and images so different audiences understand their results", BASE + "amphibian-life-cycles"),
    S("OAK-INS", "Insect life cycles (Year 5): an insect is an invertebrate animal that has antennae, six legs and a body divided into segments; the big change in form that most insects go through inside an inactive pupa is called metamorphosis; pupils may think the insect is dead inside the pupa, but it is alive and changing", BASE + "insect-life-cycles"),
    S("OAK-CAI", "Comparing the life cycles of amphibians and insects (Year 5): a life cycle is the way in which a living thing changes as it ages; an amphibian life cycle is spawn (egg), larva, larva with legs, adult; an insect life cycle is egg, larva, pupa, adult; the pupa does not appear in both life cycles", BASE + "comparing-the-life-cycles-of-amphibians-and-insects")
  ];

  g5Topic("sci5-lifecycles", "life5", "Living things", "Life cycles of a mammal, bird, amphibian and insect", SRC, [
    ctLv(1, "recognise", "stages-of-two-cycles", [
      ctB("A life cycle is the way a living thing changes as it ages.", g5Chain("A life cycle", MAM), F("A life cycle is the way in which a living thing changes as it ages"), [["life cycle", "how a living thing changes as it ages"]]),
      ctB("A mammal is born alive. Its stages are baby, young and adult.", g5Chain("Mammal life cycle", MAM), F("Mammals are born alive from their mother; the stages of a mammal life cycle are baby, young and adult"), [["mammal", "warm-blooded, has hair or fur, gives birth to live young"]]),
      ctB("A bird starts as an egg. Its stages are egg, hatchling, fledgling and adult.", g5Chain("Bird life cycle", BIRD), F("The stages of a bird life cycle are egg, hatchling, fledgling and adult"), [["hatchling", "a bird that has just hatched"], ["fledgling", "a young bird between hatchling and adult"]])
    ], ctSort("Mammal or bird?", "Which life cycle has it?", "Mammal", "Bird", [["Baby", "paper", 0], ["Young", "paper", 0], ["Born alive", "paper", 0], ["Egg", "paper", 1], ["Hatchling", "paper", 1], ["Fledgling", "paper", 1]]), [
      ["What is a life cycle?", "The way a living thing changes as it ages", "The way a living thing moves around|wg", "The food a living thing eats|wg", "Changes with age.", "OAK-CAI"],
      ["What are the stages of a mammal life cycle?", "Baby, young and adult", "Egg, larva, pupa and adult|ms", "Egg, hatchling, fledgling and adult|ms", "Three stages.", "OAK-MAM"],
      ["How many stages are in the mammal life cycle?", "Three", "Four|ns", "Five|ns", "Baby, young, adult.", "OAK-MAM"],
      ["How is a mammal born?", "Alive from its mother", "From an egg|ms", "From spawn|ms", "Born alive.", "OAK-MAM"],
      ["What are the stages of a bird life cycle?", "Egg, hatchling, fledgling and adult", "Baby, young and adult|ms", "Egg, larva, pupa and adult|ms", "Four stages.", "OAK-BIRD"],
      ["Which stage comes first in a bird's life?", "Egg", "Fledgling|td", "Adult|td", "Egg first.", "OAK-BIRD"]
    ]),
    ctLv(2, "observe", "mammal-or-bird-features", [
      ctB("A mammal is warm-blooded. It has hair or fur and gives birth to live young.", g5Chain("A mammal", [C("mammal", "Mammal", "hair or fur")]), F("A mammal is a warm-blooded animal that gives birth to live young and has hair or fur"), [["warm-blooded", "keeps a steady warm body"]]),
      ctB("A bird is warm-blooded. It lays eggs and has feathers, wings and a beak.", g5Chain("A bird", [C("bird", "Bird", "feathers, wings, beak")]), F("A bird is a warm-blooded animal that lays eggs and has feathers, wings and a beak"), [["feathers", "the light covering of a bird"]]),
      ctB("An egg is a protective shell with a small bird forming inside. The bird needs time to fully form.", g5Chain("Inside an egg", [C("eggnest", "Egg", "a bird forming inside")]), F("An egg is a protective shell with a small bird forming inside; the bird needs time to fully form"), [["protective", "keeps safe"]])
    ], ctSort("Mammal or bird feature?", "Which animal has it?", "Mammal", "Bird", [["Hair or fur", "paper", 0], ["Gives birth to live young", "paper", 0], ["Stages: baby, young, adult", "paper", 0], ["Feathers", "paper", 1], ["Lays eggs", "paper", 1], ["Wings and a beak", "paper", 1]]), [
      ["Which animal has hair or fur and gives birth to live young?", "A mammal", "A bird|ms", "An amphibian|ms", "Mammal.", "OAK-CMB"],
      ["Which animal lays eggs and has feathers?", "A bird", "A mammal|ms", "An insect|ms", "Bird.", "OAK-CMB"],
      ["What is inside a bird's egg?", "A small bird forming", "A tadpole|ms", "A pupa|ms", "A small bird.", "OAK-BIRD"],
      ["Why does a bird's egg need time?", "The bird inside needs time to fully form", "The shell needs to grow|wg", "The egg needs to be moved|wg", "To form.", "OAK-BIRD"],
      ["Are birds and mammals warm-blooded or cold-blooded?", "Warm-blooded", "Cold-blooded|ms", "Neither|ms", "Warm-blooded.", "OAK-CMB"],
      ["Which does a bird have?", "Feathers, wings and a beak", "Fur and four legs|ms", "Moist skin and gills|ms", "Feathers.", "OAK-CMB"]
    ]),
    ctLv(3, "apply", "name-each-stage", [
      ctB("A baby mammal has just been born and needs lots of help.", g5Chain("Baby", MAM, 0), F("A baby mammal has just been born and needs lots of help"), [["baby", "a newborn mammal"]]),
      ctB("A young mammal is still growing and becoming more independent.", g5Chain("Young", MAM, 1), F("A young mammal is still growing and becoming more independent"), [["independent", "able to do more alone"]]),
      ctB("An adult mammal is fully grown and able to reproduce.", g5Chain("Adult", MAM, 2), F("An adult mammal is fully grown and able to reproduce"), [["reproduce", "make young of the same kind"]])
    ], ctExp("Name the stages", "Fill in the missing word.", [
      ["The mammal.", [["A mammal is born ... from its mother", "alive", "from an egg|ms", "from spawn|ms", "Alive."], ["The first stage is the ...", "baby", "egg|ms", "adult|td", "Baby."], ["A baby grows into a ... mammal", "young", "hatchling|ms", "larva|ms", "Young."], ["A fully grown mammal is an ...", "adult", "egg|td", "baby|td", "Adult."]]],
      ["The bird.", [["A bird begins as an ...", "egg", "adult|td", "hatchling|td", "Egg."], ["The egg hatches into a ...", "hatchling", "fledgling|td", "adult|td", "Hatchling."], ["A hatchling grows into a ...", "fledgling", "egg|td", "larva|ms", "Fledgling."], ["A bird can reproduce at the ... stage", "adult", "egg|td", "hatchling|td", "Adult."]]]
    ]), [
      ["Which mammal stage has just been born and needs lots of help?", "Baby", "Young|td", "Adult|td", "Baby.", "OAK-CMB"],
      ["Which mammal stage is still growing and becoming more independent?", "Young", "Baby|td", "Adult|td", "Young.", "OAK-CMB"],
      ["Which mammal stage is fully grown and able to reproduce?", "Adult", "Baby|td", "Young|td", "Adult.", "OAK-CMB"],
      ["At which bird stage can a bird reproduce?", "Adult", "Egg|td", "Fledgling|td", "Adult.", "OAK-BIRD"],
      ["Which stage is missing: egg, ..., fledgling, adult?", "Hatchling", "Baby|ms", "Larva|ms", "Hatchling.", "OAK-CMB"],
      ["Laying eggs is part of which life process?", "Reproduction", "Growth|wg", "Movement|wg", "Reproduction.", "OAK-CMB"]
    ]),
    ctLv(4, "infer", "what-comes-next", [
      ctB("Look at a stage and work out the one before and after.", g5Chain("Order matters", BIRD, 1), F("The stages of a bird life cycle are egg, hatchling, fledgling and adult"), [["stage", "one step of a life cycle"]]),
      ctB("A bird has just hatched. It is a hatchling and the fledgling stage comes next.", g5Chain("Hatchling to fledgling", BIRD, 1), F("The stages of a bird life cycle are egg, hatchling, fledgling and adult"), [["hatch", "come out of an egg"]]),
      ctB("A newborn with fur that was born alive is a baby mammal. Young comes next.", g5Chain("Baby to young", MAM, 0), F("The stages of a mammal life cycle are baby, young and adult"), [["newborn", "just born"]])
    ], ctPrd("What comes next?", [
      ["A hatchling has grown.", g5Chain("Hatchling", BIRD.slice(0, 2), 1), g5Chain("Next stage", BIRD.slice(1, 3), 2), "What stage comes next?", "Fledgling", "Egg", "Adult at once", "Hatchling, then fledgling."],
      ["A young mammal keeps growing.", g5Chain("Young", MAM.slice(0, 2), 1), g5Chain("Next stage", MAM.slice(1), 2), "What stage comes next?", "Adult", "Baby", "Egg", "Young, then adult."],
      ["A newborn has fur and was born alive.", g5Chain("A newborn", [C("babymam", "Newborn", "fur, born alive")]), g5Chain("A baby mammal", MAM, 0), "Which animal group is it?", "A mammal", "A bird", "An amphibian", "Hair or fur and live young."]
    ]), [
      ["A bird has just hatched. What is it called?", "A hatchling", "A fledgling|td", "A larva|ms", "Hatchling.", "OAK-BIRD"],
      ["What does a hatchling grow into?", "A fledgling", "An egg|td", "An adult at once|td", "Fledgling.", "OAK-BIRD"],
      ["After a fledgling, which stage comes next?", "Adult", "Egg|td", "Hatchling|td", "Adult.", "OAK-BIRD"],
      ["A newborn animal with fur was born alive. What is it?", "A baby mammal", "A bird hatchling|ms", "A larva|ms", "Baby mammal.", "OAK-MAM"],
      ["What comes after the baby stage for a mammal?", "Young", "Adult|td", "Egg|td", "Young.", "OAK-MAM"],
      ["What can a mammal do at the adult stage?", "Reproduce", "Hatch from an egg|ms", "Lay spawn|ms", "Reproduce.", "OAK-CMB"]
    ]),
    ctLv(5, "evidence", "check-egg-claims", [
      ctB("Not only birds lay eggs. Other animals, including amphibians, lay eggs too.", g5Chain("Other eggs", [C("eggnest", "Bird egg"), C("spawn", "Frogspawn")], -1, true), F("Other animals, including amphibians, lay eggs and these can look different from bird eggs"), [["amphibian", "cold-blooded, moist skin, lays eggs"]]),
      ctB("A mammal life cycle has baby, young and adult. It has no hatchling stage.", g5Chain("Mammal stages", MAM), F("The stages of a mammal life cycle are baby, young and adult"), [["hatchling", "a bird that has just hatched"]]),
      ctB("A bird has four stages in order. It cannot go straight from egg to adult.", g5Chain("Four stages", BIRD), F("The stages of a bird life cycle are egg, hatchling, fledgling and adult"), [["in order", "one after another"]])
    ], ctClm([
      ["Claim: Mia says only birds lay eggs.", "Is Mia right?", "No, amphibians lay eggs too", "Yes, only birds|oc", "Yes, only birds and insects|oc", "Others lay eggs.", "OAK-AMP"],
      ["Claim: Raj says a mammal life cycle has a hatchling stage.", "Is Raj right?", "No, the stages are baby, young and adult", "Yes, all life cycles do|oc", "Yes, in winter|oc", "No hatchling.", "OAK-MAM"],
      ["Claim: Ola says a bird goes from egg straight to adult.", "Is Ola right?", "No, hatchling and fledgling come between", "Yes, it grows in the egg|oc", "Yes, if it is large|oc", "Four stages.", "OAK-BIRD"]
    ]), [
      ["Do only birds lay eggs?", "No, amphibians lay eggs too", "Yes, only birds|oc", "Yes, only birds and insects|oc", "No.", "OAK-AMP"],
      ["Does a mammal life cycle have a hatchling stage?", "No", "Yes|oc", "Only in winter|oc", "No.", "OAK-MAM"],
      ["Can a bird skip the fledgling stage?", "No, it has four stages in order", "Yes|oc", "Yes, in warm weather|oc", "No.", "OAK-BIRD"],
      ["How can we learn about animal life cycles?", "Watch over time or use secondary sources", "Guess from the animal's name|wg", "Ask a different animal|wg", "Observe or research.", "OAK-MAM"],
      ["Why do scientists use life cycle diagrams?", "To show the stages", "To hide the stages|wg", "To make a game|wg", "Show stages.", "OAK-BIRD"],
      ["Which is correct about eggs?", "Other animals lay eggs and they can look different from bird eggs", "Only bird eggs have shells|oc", "All eggs look the same|oc", "They differ.", "OAK-AMP"]
    ]),
    ctLv(6, "compare", "amphibian-or-insect", [
      ctB("An amphibian is cold-blooded with moist skin. It lays eggs and can live on land and in water.", g5Chain("An amphibian", [C("amphibian", "Amphibian", "moist skin")]), F("An amphibian is a cold-blooded animal that has moist skin, lays eggs and can live on land and in water"), [["cold-blooded", "body temperature follows its surroundings"]]),
      ctB("An insect has antennae, six legs and a body divided into segments.", g5Chain("An insect", [C("butterfly", "Insect", "six legs, antennae")]), F("An insect is an invertebrate animal that has antennae, six legs and a body divided into segments"), [["invertebrate", "an animal without a backbone"]]),
      ctB("Amphibians go from larva to larva with legs. Insects have a pupa. A pupa is in insects only.", g5Chain("Different middles", [C("tadpole4", "Larva with legs", "amphibian"), C("pupa", "Pupa", "insect")], -1, true), F("An amphibian life cycle is spawn, larva, larva with legs, adult; an insect life cycle is egg, larva, pupa, adult"), [["pupa", "the stage when an insect changes inside"]])
    ], ctSort("Amphibian or insect?", "Which has it?", "Amphibian", "Insect", [["Larva with legs", "paper", 0], ["Spawn", "paper", 0], ["Moist skin", "paper", 0], ["Pupa", "paper", 1], ["Six legs and antennae", "paper", 1], ["Body in segments", "paper", 1]]), [
      ["Which stage is in an insect life cycle but not an amphibian one?", "Pupa", "Larva|ms", "Egg|ms", "Pupa.", "OAK-CAI"],
      ["What are the stages of an amphibian life cycle?", "Spawn, larva, larva with legs and adult", "Egg, larva, pupa and adult|ms", "Baby, young and adult|ms", "Four stages.", "OAK-CAI"],
      ["What are the stages of an insect life cycle?", "Egg, larva, pupa and adult", "Spawn, larva, larva with legs and adult|ms", "Baby, young and adult|ms", "Four stages.", "OAK-CAI"],
      ["What is an amphibian?", "A cold-blooded animal with moist skin that lays eggs and lives on land and in water", "A warm-blooded animal with feathers|ms", "An animal with six legs and antennae|ms", "Amphibian.", "OAK-AMP"],
      ["How many legs does an insect have?", "Six", "Four|ns", "Eight|ns", "Six.", "OAK-INS"],
      ["Does an amphibian life cycle have a pupa stage?", "No", "Yes, always|oc", "Yes, in summer|oc", "No pupa.", "OAK-CAI"]
    ]),
    ctLv(7, "classify", "which-group", [
      ctB("Use the clues to place an animal. Six legs and antennae means an insect.", g5Chain("Insect clues", INS), F("An insect has antennae, six legs and a body divided into segments"), [["clue", "a fact that helps you decide"]]),
      ctB("Moist skin, eggs laid in water and a larva with legs mean an amphibian.", g5Chain("Amphibian clues", AMP), F("An amphibian has moist skin, lays eggs and can live on land and in water"), [["larva", "a young stage that looks different from the adult"]]),
      ctB("Feathers and eggs mean a bird. Hair or fur and live young mean a mammal.", g5Chain("Bird or mammal", [C("bird", "Bird"), C("mammal", "Mammal")], -1, true), F("A bird lays eggs and has feathers; a mammal gives birth to live young and has hair or fur"), [["feathers", "the light covering of a bird"]])
    ], ctPrd("Which group?", [
      ["An animal has six legs and antennae.", g5Chain("Clues", [C("butterfly", "Six legs", "antennae")]), g5Chain("An insect", INS), "Which group is it?", "Insect", "Amphibian", "Mammal", "Six legs and antennae."],
      ["An animal has moist skin and lays eggs that become larvae.", g5Chain("Clues", [C("spawn", "Eggs", "moist skin")]), g5Chain("An amphibian", AMP), "Which group is it?", "Amphibian", "Bird", "Mammal", "Moist skin and eggs."],
      ["An animal has feathers and lays eggs.", g5Chain("Clues", [C("eggnest", "Eggs", "feathers")]), g5Chain("A bird", BIRD), "Which group is it?", "Bird", "Insect", "Amphibian", "Feathers."]
    ]), [
      ["An animal lays spawn that hatches into a larva. Which group is it?", "Amphibian", "Mammal|ms", "Bird|ms", "Spawn.", "OAK-CAI"],
      ["An animal has six legs and antennae. Which group is it?", "Insect", "Bird|ms", "Mammal|ms", "Six legs.", "OAK-INS"],
      ["An animal has feathers and lays eggs. Which group is it?", "Bird", "Insect|ms", "Amphibian|ms", "Feathers.", "OAK-CMB"],
      ["An animal has hair and gives birth to live young. Which group is it?", "Mammal", "Bird|ms", "Insect|ms", "Hair or fur.", "OAK-CMB"],
      ["Which group has a stage called a pupa?", "Insects", "Birds|ms", "Mammals|ms", "Pupa.", "OAK-CAI"],
      ["Which group has a stage called a fledgling?", "Birds", "Insects|ms", "Amphibians|ms", "Fledgling.", "OAK-BIRD"]
    ]),
    ctLv(8, "explain", "inside-the-pupa", [
      ctB("An insect starts as an egg, then becomes a larva, then a pupa, then an adult.", g5Chain("Insect life cycle", INS), F("An insect life cycle is egg, larva, pupa, adult"), [["larva", "the young stage after the egg"]]),
      ctB("The big change inside the pupa is called metamorphosis.", g5Chain("Inside the pupa", [C("pupa", "Pupa", "metamorphosis")]), F("The big change in form that most insects go through inside an inactive pupa is called metamorphosis"), [["metamorphosis", "the big change in form inside a pupa"]]),
      ctB("The pupa may stay still but the insect inside is alive and changing.", g5Chain("Still but alive", [C("pupa", "Pupa", "alive and changing")]), F("The insect is alive and changing inside the pupa, even if the pupa does not move"), [["inactive", "not moving"]])
    ], ctExp("Tell the story", "Fill in the missing word.", [
      ["The insect.", [["An insect starts as an ...", "egg", "adult|td", "pupa|td", "Egg."], ["The egg hatches into a ...", "larva", "pupa|td", "adult|td", "Larva."], ["The larva becomes a ...", "pupa", "egg|td", "adult|td", "Pupa."], ["The big change inside the pupa is ...", "metamorphosis", "pollination|wg", "hatching|wg", "Metamorphosis."]]],
      ["The amphibian.", [["An amphibian starts as ...", "spawn", "a pupa|ms", "an adult|td", "Spawn."], ["The spawn hatches into a ...", "larva", "pupa|ms", "fledgling|ms", "Larva."], ["The larva grows ...", "legs", "wings|ms", "feathers|ms", "Legs."], ["It then becomes an ...", "adult", "egg|td", "larva|td", "Adult."]]]
    ]), [
      ["What is the big change inside an insect's pupa called?", "Metamorphosis", "Hatching|wg", "Pollination|wg", "Metamorphosis.", "OAK-INS"],
      ["Is the insect alive inside the pupa?", "Yes, it is alive and changing", "No, it is dead|fc", "No, a pupa is not a living thing|fc", "Alive.", "OAK-INS"],
      ["What grows on an amphibian larva before it becomes an adult?", "Legs", "Wings|ms", "Feathers|ms", "Legs.", "OAK-CAI"],
      ["Which insect stage comes after the egg?", "Larva", "Pupa|td", "Adult|td", "Larva.", "OAK-CAI"],
      ["Which insect stage comes after the pupa?", "Adult", "Larva|td", "Egg|td", "Adult.", "OAK-CAI"],
      ["Which amphibian stage comes straight after spawn?", "Larva", "Adult|td", "Larva with legs|td", "Larva.", "OAK-CAI"]
    ]),
    ctLv(9, "order", "life-cycles-in-order", [
      ctB("Mammal: baby, young, adult.", g5Chain("Mammal", MAM), F("The stages of a mammal life cycle are baby, young and adult"), [["in order", "one after another"]]),
      ctB("Bird: egg, hatchling, fledgling, adult. Amphibian: spawn, larva, larva with legs, adult.", g5Chain("Bird", BIRD), F("The stages of a bird life cycle are egg, hatchling, fledgling and adult"), [["cycle", "goes round again"]]),
      ctB("Insect: egg, larva, pupa, adult. The adult makes eggs and the cycle starts again.", g5Chain("Insect", INS), F("An insect life cycle is egg, larva, pupa, adult; the adult can reproduce"), [["reproduce", "make young of the same kind"]])
    ], ctPrd("Which stage is next?", [
      ["An insect larva has grown.", g5Chain("Larva", INS.slice(0, 2), 1), g5Chain("Next", INS.slice(1, 3), 2), "What stage comes next?", "Pupa", "Egg", "Adult at once", "Larva, then pupa."],
      ["An amphibian larva has grown legs.", g5Chain("Larva with legs", AMP.slice(1, 3), 2), g5Chain("Next", AMP.slice(2), 3), "What stage comes next?", "Adult", "Spawn", "Pupa", "Legs, then adult."],
      ["A bird has become an adult and lays eggs.", g5Chain("Adult", BIRD.slice(2), 3), g5Chain("Again", [BIRD[3], BIRD[0]]), "What stage begins again?", "Egg", "Fledgling", "Hatchling", "Adults lay eggs."]
    ]), [
      ["Which order is the mammal life cycle, youngest first?", "Baby, young, adult", "Adult, young, baby|td", "Young, baby, adult|td", "Baby first.", "OAK-MAM"],
      ["Which order is a bird's life cycle?", "Egg, hatchling, fledgling, adult", "Egg, fledgling, hatchling, adult|td", "Adult, egg, hatchling, fledgling|td", "Egg first.", "OAK-BIRD"],
      ["Which order is an amphibian's life cycle?", "Spawn, larva, larva with legs, adult", "Larva, spawn, larva with legs, adult|td", "Spawn, larva with legs, larva, adult|td", "Spawn first.", "OAK-CAI"],
      ["Which order is an insect's life cycle?", "Egg, larva, pupa, adult", "Egg, pupa, larva, adult|td", "Larva, egg, pupa, adult|td", "Egg first.", "OAK-CAI"],
      ["Which stage is straight before a bird fledgling?", "Hatchling", "Egg|td", "Adult|td", "Hatchling.", "OAK-BIRD"],
      ["Which stage is straight before an amphibian adult?", "Larva with legs", "Spawn|td", "Larva|td", "Legs.", "OAK-CAI"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says a hatchling can reproduce. Only the adult stage can.", g5Chain("Who can reproduce?", BIRD, 3), F("A bird can reproduce at the adult stage"), [["mistake", "something wrong"]]),
      ctB("Someone says a pupa is not alive. The insect inside is alive and changing.", g5Chain("Still alive", [C("pupa", "Pupa", "alive inside")]), F("The insect is alive and changing inside the pupa"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says an insect has eight legs. An insect has six.", g5Chain("Six legs", [C("butterfly", "Insect", "six legs")]), F("An insect has antennae, six legs and a body divided into segments"), [["segments", "sections of a body"]])
    ], ctClm([
      ["Fix it: A hatchling can reproduce.", "What is wrong?", "Only the adult stage can reproduce", "Nothing is wrong|fc", "Only fledglings can reproduce|oc", "Adult only.", "OAK-BIRD"],
      ["Fix it: A pupa is not a living thing.", "What is wrong?", "The insect inside is alive and changing", "Nothing is wrong|fc", "The pupa is a type of egg|oc", "Alive.", "OAK-INS"],
      ["Fix it: An insect has eight legs.", "What is wrong?", "An insect has six legs", "Nothing is wrong|fc", "An insect has four legs|oc", "Six.", "OAK-INS"]
    ]), [
      ["A hatchling can reproduce. What is wrong?", "Only the adult stage can reproduce", "Nothing is wrong|fc", "Only fledglings can reproduce|oc", "Adult only.", "OAK-BIRD"],
      ["All eggs are bird eggs. What is wrong?", "Amphibians and other animals lay eggs too", "Nothing is wrong|fc", "Only mammals lay eggs|oc", "Others lay eggs.", "OAK-AMP"],
      ["The pupa is not a living thing. What is wrong?", "The insect inside is alive and changing", "Nothing is wrong|fc", "The pupa is an egg|oc", "Alive.", "OAK-INS"],
      ["A mammal life cycle starts with an egg. What is wrong?", "A mammal is born alive so it starts as a baby", "Nothing is wrong|fc", "It starts as spawn|oc", "Born alive.", "OAK-MAM"],
      ["An insect has eight legs. What is wrong?", "An insect has six legs", "Nothing is wrong|fc", "An insect has four legs|oc", "Six legs.", "OAK-INS"],
      ["An amphibian has a pupa. What is wrong?", "Amphibians do not have a pupa stage", "Nothing is wrong|fc", "Only frogs have a pupa|oc", "No pupa.", "OAK-CAI"]
    ]),
    ctLv(11, "calculate", "count-the-stages", [
      ctB("Count stages. A mammal has 3, and a bird, an amphibian and an insect have 4 each.", g5Chain("Stage counts", [C("mammal", "Mammal", "3"), C("bird", "Bird", "4"), C("amphibian", "Amphibian", "4"), C("butterfly", "Insect", "4")], -1, true), F("Mammals have baby, young and adult; birds, amphibians and insects each have four stages"), [["total", "all together"]]),
      ctB("3 plus 4 plus 4 plus 4 is 15 stages in all.", tpChain(["3 + 4 + 4 + 4", "= 15 stages"]), F("Counts come from the stage lists in the Oak lessons"), [["add", "put together"]]),
      ctB("A bird has one more stage than a mammal. 4 minus 3 is 1.", tpChain(["4 - 3", "= 1 more"]), F("A mammal has three stages and a bird has four"), [["difference", "how far apart two numbers are"]])
    ], ctPrd("Count the stages", [
      ["A mammal has 3 stages and an insect has 4.", tpChain(["3", "+ 4", "?"]), tpChain(["3 + 4", "= 7"]), "How many stages in all?", "7", "12", "1", "3 plus 4."],
      ["An amphibian has 4 stages and a mammal 3.", tpChain(["4", "- 3", "?"]), tpChain(["4 - 3", "= 1"]), "How many more stages does the amphibian have?", "1", "7", "3", "4 minus 3."],
      ["Practice numbers: a pond has 12 spawn and 4 are eaten.", tpChain(["12", "- 4", "?"]), tpChain(["12 - 4", "= 8"]), "How many spawn are left?", "8", "16", "4", "12 minus 4."]
    ]), [
      ["A mammal has 3 stages and an insect has 4. How many stages in all?", "7", "12|cs", "1|cs", "3 + 4.", "OAK-CAI"],
      ["Mammal 3, bird 4, amphibian 4, insect 4. How many stages in all?", "15", "11|cs", "16|cs", "3 + 4 + 4 + 4.", "OAK-CAI"],
      ["How many more stages does a bird have than a mammal?", "1", "7|cs", "3|cs", "4 - 3.", "OAK-CMB"],
      ["Practice numbers: a pond has 12 spawn and 4 are eaten. How many are left?", "8", "16|cs", "4|cs", "12 - 4.", "OAK-AMP"],
      ["Are the pond numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-AMP"],
      ["How many stages does an insect life cycle have?", "Four", "Three|ns", "Five|ns", "Four.", "OAK-CAI"]
    ]),
    ctLv(12, "joined up", "compare-all-four", [
      ctB("Mammals have three stages and are born alive. Birds, amphibians and insects begin as eggs.", g5Chain("Starts", [C("babymam", "Mammal", "born alive"), C("eggnest", "Bird", "egg"), C("spawn", "Amphibian", "spawn"), C("egg", "Insect", "egg")], -1, true), F("A mammal is born alive; birds, amphibians and insects begin as eggs"), [["offspring", "the young of a living thing"]]),
      ctB("The middle stages differ. Birds have hatchling and fledgling, amphibians have larvae, insects have a pupa.", g5Chain("Middles", [C("fledgling", "Bird", "fledgling"), C("tadpole4", "Amphibian", "larva with legs"), C("pupa", "Insect", "pupa")], -1, true), F("The stages differ between life cycles of a mammal, a bird, an amphibian and an insect"), [["differ", "are not the same"]]),
      ctB("Each life cycle ends in an adult that can reproduce, and the cycle goes round again.", g5Chain("Round again", [BIRD[3], BIRD[0]]), F("A bird, and a mammal, can reproduce at the adult stage"), [["cycle", "goes round again"]])
    ], ctExp("Compare the four", "Fill in the missing word.", [
      ["Starting points.", [["A mammal is born ...", "alive", "from spawn|ms", "from a pupa|ms", "Alive."], ["A bird begins as an ...", "egg", "adult|td", "larva|ms", "Egg."], ["An amphibian begins as ...", "spawn", "a pupa|ms", "a fledgling|ms", "Spawn."], ["An insect begins as an ...", "egg", "adult|td", "pupa|td", "Egg."]]],
      ["Middle stages.", [["A bird has a hatchling and a ...", "fledgling", "pupa|ms", "larva|ms", "Fledgling."], ["An amphibian has a larva with ...", "legs", "wings|ms", "feathers|ms", "Legs."], ["An insect has a ...", "pupa", "fledgling|ms", "hatchling|ms", "Pupa."], ["A mammal has a baby and a ... stage", "young", "pupa|ms", "larva|ms", "Young."]]]
    ]), [
      ["Which animal group is born alive?", "Mammals", "Birds|ms", "Insects|ms", "Mammals.", "OAK-MAM"],
      ["Which two groups have a larva stage?", "Amphibians and insects", "Birds and mammals|ms", "Mammals and insects|ms", "Larva.", "OAK-CAI"],
      ["Which group has a hatchling and a fledgling?", "Birds", "Amphibians|ms", "Insects|ms", "Birds.", "OAK-BIRD"],
      ["What do all four life cycles end with?", "An adult that can reproduce", "A pupa|ms", "An egg|ms", "Adult.", "OAK-CMB"],
      ["Which life cycle has the most stages?", "Birds, amphibians and insects with four each", "Mammals with five|ns", "Mammals with six|ns", "Four.", "OAK-CAI"],
      ["Which stage do insects have that amphibians do not?", "Pupa", "Larva|ms", "Egg|ms", "Pupa.", "OAK-CAI"]
    ])
  ]);
})();
