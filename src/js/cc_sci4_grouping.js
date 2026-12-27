// Science Year 4: Grouping living things (Oak National Academy, Living things and the environment). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const SRC = [
    S("OAK-GA", "Grouping animals (Year 4): many animals have similar features that allow us to put them into groups; animals can be grouped by their observable characteristics; observable characteristics include colour, size, shape and structure; grouping by similarities and differences is called classification; animals can be classified into mammals, reptiles, amphibians, fish and birds; a common misconception is that habitat is an observable characteristic", BASE + "grouping-animals"),
    S("OAK-GP", "Grouping plants (Year 4): many plants have similar features that allow us to sort them into groups; plants can be classified into categories such as flowering plants and non-flowering plants; moss, ferns and conifers are non-flowering; some plants have flowers and some do not", BASE + "grouping-plants"),
    S("OAK-HWG", "How and why we group animals (Year 6): scientists group animals to make it easier to identify, name and learn about them; animals are divided into two main groups, vertebrates (with a spine) and invertebrates (without a spine); vertebrate and invertebrate groups can be divided further", BASE + "how-and-why-we-group-animals"),
    S("OAK-HWP", "How and why we group plants (Year 6): scientists group plants to make it easier to identify, name and learn about them; plant life can generally be broken into flowering and non-flowering plants; flowering plants reproduce by making seeds inside flowers and non-flowering plants by making spores", BASE + "how-and-why-we-group-plants"),
    S("OAK-AG", "Animal groups (Year 5, lesson video): within the vertebrates there are five groups, mammals, fish, birds, reptiles and amphibians; birds have feathers, reptiles have dry scaly skin, fish have scales, mammals have hair or fur and amphibians have smooth moist skin; mammals give birth to live young", "https://www.thenational.academy/pupils/lessons/animal-groups/video"),
    S("OAK-NBR", "Naming birds and reptiles (Year 2): birds are animals that have a backbone, wings and feathers, and lay eggs", BASE + "naming-birds-and-reptiles"),
    S("OAK-HUM", "Humans are animals (Year 1): humans are animals with hair on their bodies that belong to the group called mammals", BASE + "humans-are-animals"),
    S("OAK-INS", "Insects (Year 5, non-statutory): an insect is a small animal with six jointed legs; insects have three body parts (head, thorax and abdomen) and a pair of antennae; insects are invertebrates with an exoskeleton", BASE + "insects-non-statutory"),
    S("OAK-AWB", "Animals without bones (Year 4, human skeleton unit): animals that do not have bones, including a spine, inside their bodies are called invertebrates; some have a hard outer layer called an exoskeleton; some, such as worms and jellyfish, have bodies filled with fluid", "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/introduction-to-the-human-skeleton-and-muscles/lessons/animals-without-bones"),
    S("OAK-FLW", "Common flowering plants (Year 1): pupils may think that all plants have flowers all year round and that all flowers look the same", "https://www.thenational.academy/teachers/programmes/science-primary-ks1/units/identifying-plants-and-their-basic-parts/lessons/common-flowering-plants"),
    S("OAK-CLS", "Classification and species (Year 8): similarities and differences in the features of organisms are used to classify them into groups within larger groups; a sorting task orders animals, mammals, cats and domestic cat from largest group to smallest", BASE + "classification-and-species"),
    { id: "NHM-CLX", text: "Natural History Museum, Classification Exploration (Year 3 and 4): animals can be classified in different ways; invertebrates with six legs are insects and invertebrates with eight legs such as spiders are arachnids (checked 27 Dec 2026).", url: "https://nhm.ac.uk/schools/teaching-resources/key-stage-2/life-cycles-habitats-and-classification/practical-activity-classification-exploration.html" }
  ];

  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const A = function (k, label, sub) { return { k: k, label: label, sub: sub }; };

  gkTopic("sci4-grouping", "living", "Living things", "Grouping living things", SRC, [
    ctLv(1, "recognise", "observable-characteristics", [
      ctB("Many animals have similar features. These features let us put them into groups.", gkRow("Sorting into groups", [A("mammal", "Dog"), A("bird", "Budgie"), A("fish", "Goldfish")]), "Many animals have similar features that allow us to put them into groups (Oak National Academy).", [["group", "things put together because they are alike"]]),
      ctB("An observable characteristic is a feature we can see or sense. Colour, size, shape and structure are all examples.", T3([["Colour", "Black and|white stripes"], ["Size", "Its length"], ["Shape", "A long body"], ["Structure", "Two legs|and wings"]], "Observable features"), "Observable characteristics include colour, size, shape and structure (Oak National Academy).", [["observable", "something you can see or sense"], ["characteristic", "a feature of a living thing"]], ["Which is an observable characteristic?", "Its shape", "Its name in a book", "Its birthday", "Shape."]),
      ctB("Sorting animals by their similarities and differences is called classification. Scientists classify to organise things.", tpChain(["Look closely", "Same and different", "Put in groups"]), "Grouping animals by similarities and differences is called classification (Oak National Academy).", [["classify", "to sort things into groups"], ["classification", "sorting living things into groups"]])
    ], ctSort("Observable or not?", "Can you see or sense it?", "Observable characteristic", "Not observable", [["Black and white stripes", "paper", 0], ["Two legs and wings", "paper", 0], ["A long body", "block", 0], ["Where it lives", "home", 1], ["What people call it", "pen", 1], ["What it did last year", "pen", 1]]), [
      ["What is an observable characteristic?", "A feature we can see or sense", "A secret name|wg", "A place to live|wg", "A feature you can sense.", "OAK-GA"],
      ["Which is an observable characteristic?", "Its colour", "Where it lives|fc", "Its favourite game|wg", "Colour.", "OAK-GA"],
      ["Name one thing observable characteristics include.", "Size", "Birthdays|wg", "Prices|wg", "Colour, size, shape and structure.", "OAK-GA"],
      ["What is sorting by similarities and differences called?", "Classification", "Weathering|wg", "Evaporation|wg", "Classification.", "OAK-GA"],
      ["Is where an animal lives an observable characteristic?", "No, Oak says this is a common mix-up", "Yes, always|fc", "Yes, if it is wet|fc", "Habitat is not one.", "OAK-GA"],
      ["What does classify mean?", "Sort into groups", "Throw away|wg", "Make bigger|wg", "Sort into groups.", "OAK-GA"]
    ]),
    ctLv(2, "observe", "spine-or-not", [
      ctB("Scientists divide animals into two main groups. Vertebrates have a spine. Invertebrates do not have a spine.", gkSplit("Two main groups", "Vertebrates (spine)", [A("mammal", "Dog"), A("fish", "Goldfish"), A("bird", "Budgie")], "Invertebrates", [A("insect", "Insect"), A("snail", "Snail"), A("worm", "Worm")]), "Animals are divided into two main groups, vertebrates with a spine and invertebrates without (Oak National Academy).", [["vertebrate", "an animal with a spine"], ["invertebrate", "an animal without a spine"]], ["Which group has a spine?", "Vertebrates", "Invertebrates", "Neither", "Vertebrates."]),
      ctB("Invertebrates have no bones inside their bodies. Some have a hard outer layer called an exoskeleton.", T3([["No bones", "Inside the body"], ["Exoskeleton", "A hard outer|layer"]], "Without bones", ["#c8761f", "#8a4a9e"]), "Some invertebrates have a hard outer layer called an exoskeleton (Oak National Academy).", [["exoskeleton", "a hard layer on the outside of the body"]]),
      ctB("Some invertebrates have soft bodies filled with fluid. Worms and jellyfish are examples.", gkRow("Soft bodies", [A("worm", "Worm", "Fluid inside")]), "Some invertebrates, such as worms and jellyfish, have bodies filled with fluid (Oak National Academy).", [["fluid", "a liquid"]])
    ], ctSort("Spine or no spine?", "What is inside the body?", "Vertebrate", "Invertebrate", [["Dog", "paper", 0], ["Goldfish", "paper", 0], ["Toad", "paper", 0], ["Ant", "block", 1], ["Snail", "block", 1], ["Earthworm", "block", 1]]), [
      ["What do vertebrates have?", "A spine", "Six legs|ns", "A shell|ms", "Spine.", "OAK-HWG"],
      ["What do invertebrates not have?", "A spine", "A head|wg", "Eyes|wg", "No spine.", "OAK-HWG"],
      ["How many main groups do scientists divide animals into?", "Two", "Nine|ns", "Fifty|ns", "Two.", "OAK-HWG"],
      ["Which animal is a vertebrate?", "A goldfish", "A snail|oc", "An earthworm|oc", "Fish have spines.", "OAK-HWG"],
      ["What is an exoskeleton?", "A hard layer on the outside of the body", "A bone inside|fc", "A kind of fur|wg", "Outside.", "OAK-AWB"],
      ["Which have bodies filled with fluid?", "Worms and jellyfish", "Dogs and birds|oc", "Fish and frogs|oc", "Worms and jellyfish.", "OAK-AWB"]
    ]),
    ctLv(3, "apply", "five-vertebrate-groups", [
      ctB("Vertebrates split into five groups: mammals, birds, reptiles, amphibians and fish.", gkRow("Five groups", [A("mammal", "Mammal"), A("bird", "Bird"), A("reptile", "Reptile"), A("amphibian", "Amphibian"), A("fish", "Fish")]), "Animals can be classified into mammals, reptiles, amphibians, fish and birds (Oak National Academy).", [["mammal", "an animal with hair or fur"], ["reptile", "an animal with dry scaly skin"]]),
      ctB("Body covering helps us sort them. Mammals have hair or fur. Birds have feathers. Fish have scales.", gkRow("Body coverings", [A("mammal", "Mammal", "Hair or fur"), A("bird", "Bird", "Feathers"), A("fish", "Fish", "Scales")]), "Birds have feathers, fish have scales and mammals have hair or fur (Oak National Academy).", [["feathers", "the light covering of a bird"], ["scales", "small hard plates on skin"]], ["What covers a bird?", "Feathers", "Fur", "Scales", "Feathers."]),
      ctB("Reptiles have dry scaly skin. Amphibians have smooth moist skin.", gkRow("Two more coverings", [A("reptile", "Reptile", "Dry scaly skin"), A("amphibian", "Amphibian", "Smooth moist skin")]), "Reptiles have dry scaly skin and amphibians have smooth moist skin (Oak National Academy).", [["amphibian", "an animal with smooth moist skin"], ["moist", "slightly wet"]])
    ], { engine: "sort", cfg: Object.assign({ title: "Which body covering?", hint: "Fur, feathers or scales?",
      bins: [{ id: "f", label: "Fur" }, { id: "p", label: "Feathers" }, { id: "s", label: "Scales" }],
      items: [{ id: "a", label: "Dog", icon: "paper", bin: "f" }, { id: "b", label: "Budgie", icon: "paper", bin: "p" }, { id: "c", label: "Goldfish", icon: "block", bin: "s" }, { id: "d", label: "Horse", icon: "paper", bin: "f" }, { id: "e", label: "Seagull", icon: "paper", bin: "p" }, { id: "g", label: "Shark", icon: "block", bin: "s" }] }, CT_SORTCFG) }, [
      ["Which group has feathers?", "Birds", "Fish|oc", "Reptiles|oc", "Birds.", "OAK-AG"],
      ["Which group has hair or fur?", "Mammals", "Birds|oc", "Amphibians|oc", "Mammals.", "OAK-AG"],
      ["Which group has scales and lives in water?", "Fish", "Mammals|oc", "Birds|oc", "Fish.", "OAK-AG"],
      ["Which group has dry scaly skin?", "Reptiles", "Amphibians|oc", "Mammals|oc", "Reptiles.", "OAK-AG"],
      ["Which group has smooth moist skin?", "Amphibians", "Reptiles|oc", "Birds|oc", "Amphibians.", "OAK-AG"],
      ["How many vertebrate groups does Oak list here?", "Five", "Two|ns", "Nine|ns", "Five.", "OAK-GA"]
    ]),
    ctLv(4, "infer", "most-in-common", [
      ctB("A seagull is a bird. A horse is a mammal. A crocodile is a reptile. A toad is an amphibian. A shark is a fish.", gkRow("Match them up", [A("bird", "Seagull", "Bird"), A("mammal", "Horse", "Mammal"), A("reptile", "Crocodile", "Reptile"), A("amphibian", "Toad", "Amphibian"), A("fish", "Shark", "Fish")]), "A seagull is a bird, a horse a mammal, a crocodile a reptile, a toad an amphibian and a shark a fish (Oak National Academy).", [["infer", "work something out from clues"]]),
      ctB("Birds have a backbone, wings and feathers. They lay eggs. Mammals give birth to live young.", T3([["Birds", "Wings, feathers|lay eggs"], ["Mammals", "Fur or hair|live young"]], "Two groups", ["#2f5fd0", "#c8761f"]), "Birds have a backbone, wings and feathers and lay eggs; mammals give birth to live young (Oak National Academy).", [["live young", "babies born alive, not from an egg"]], ["Which group gives birth to live young?", "Mammals", "Birds", "Fish", "Mammals."]),
      ctB("Humans have hair on their bodies. Humans are animals and belong to the mammal group.", gkRow("Humans", [A("mammal", "Mammals include humans")]), "Humans are animals with hair on their bodies that belong to the group called mammals (Oak National Academy).", [["human", "a person"]]),
      ctB("When an animal is unclear, scientists see which group it has the most features in common with.", tpChain(["List its features", "Compare each group", "Most in common wins"]), "Scientists see which group an animal has the most characteristics in common with (Oak National Academy).", [["in common", "shared by both"]])
    ], ctPrd("Which group is it?", [
      ["An animal is covered in fur and gives birth to live young.", tpChain(["Fur", "Live young", "Group?"]), tpChain(["Fur", "Live young", "Mammal"]), "Which group is it?", "Mammal", "Bird", "Fish", "Fur and live young fit mammals."],
      ["An animal has tough dry scaly skin and no fins.", tpChain(["Dry scaly skin", "No fins", "Group?"]), tpChain(["Dry scaly skin", "No fins", "Reptile"]), "Which group is it?", "Reptile", "Amphibian", "Bird", "Dry scaly skin fits reptiles."],
      ["An animal has smooth skin and hops.", tpChain(["Smooth skin", "Hops", "Group?"]), tpChain(["Smooth skin", "Hops", "Amphibian"]), "Which group is it?", "Amphibian", "Reptile", "Mammal", "Smooth skin fits amphibians."]
    ]), [
      ["Which group is a seagull in?", "Birds", "Fish|oc", "Mammals|oc", "Birds.", "OAK-GA"],
      ["Which group is a horse in?", "Mammals", "Reptiles|oc", "Birds|oc", "Mammals.", "OAK-GA"],
      ["Which group is a crocodile in?", "Reptiles", "Fish|oc", "Mammals|oc", "Reptiles.", "OAK-GA"],
      ["Which group are humans in?", "Mammals", "Fish|oc", "Birds|oc", "Mammals.", "OAK-HUM"],
      ["Which group gives birth to live young?", "Mammals", "Birds|oc", "Fish|oc", "Mammals.", "OAK-AG"],
      ["How do scientists place an unclear animal?", "Find the group it has the most in common with", "Pick the biggest group|fc", "Pick at random|fc", "Most in common.", "OAK-AG"]
    ]),
    ctLv(5, "evidence", "check-animal-claims", [
      ctB("Check the claim: where an animal lives is an observable characteristic. Oak lists this as a common mix-up.", T3([["Claim", "Habitat is|observable"], ["Oak says", "Common|mix-up"]], "Check", ["#c8432f", "#17856b"]), "Pupils may think an animal's habitat is an observable characteristic (Oak National Academy).", [["claim", "something said to be true"], ["habitat", "the place where an animal lives"]]),
      ctB("Check the claim: all animals have fur and four legs. Birds have feathers and wings, so the claim is wrong.", T3([["Claim", "All have fur|and four legs"], ["Evidence", "Birds: feathers|and wings"]], "Check", ["#c8432f", "#17856b"]), "Birds are animals that have a backbone, wings and feathers, and lay eggs (Oak National Academy).", [["evidence", "facts that show something is true"]]),
      ctB("Check the claim: only animals with a spine can be grouped. Invertebrates can be grouped too.", T3([["Claim", "Only spines|can be grouped"], ["Evidence", "Invertebrates|have groups"]], "Check", ["#c8432f", "#17856b"]), "Vertebrate and invertebrate groups can be divided further (Oak National Academy).", [["divided further", "split into smaller groups"]])
    ], ctClm([
      ["Animals: Ana says where an animal lives is an observable characteristic.", "Is Ana right?", "No, habitat is not one", "Yes, it is the best one|oc", "Yes, always|oc", "Oak lists this as a mix-up.", "OAK-GA"],
      ["Animals: Ben says all animals have fur and four legs.", "Is Ben right?", "No, birds have feathers and wings", "Yes, every animal|oc", "Yes, even fish|oc", "Birds differ.", "OAK-NBR"],
      ["Animals: Cleo says only animals with a spine can be grouped.", "Is Cleo right?", "No, invertebrates can be grouped too", "Yes, only spines|oc", "Yes, nothing else|oc", "Both main groups divide.", "OAK-HWG"]
    ]), [
      ["Is habitat an observable characteristic?", "No", "Yes, always|oc", "Yes, in water|oc", "No.", "OAK-GA"],
      ["Do all animals have fur and four legs?", "No", "Yes, all do|oc", "Yes, all but fish|oc", "No.", "OAK-NBR"],
      ["Can invertebrates be divided into groups?", "Yes", "No, never|oc", "No, they are all the same|oc", "Yes.", "OAK-HWG"],
      ["What do birds have?", "A backbone, wings and feathers", "Fur and four legs|ms", "Scales and fins|ms", "Birds.", "OAK-NBR"],
      ["What should you do with a claim?", "Check it against a source", "Believe it at once|fc", "Hide it|fc", "Check.", "OAK-GA"],
      ["What does evidence mean?", "Facts that show something is true", "A kind of animal|wg", "A type of skin|wg", "Evidence.", "OAK-GA"]
    ]),
    ctLv(6, "compare", "invertebrate-groups", [
      ctB("Invertebrates can be grouped by how many legs they have. Insects have six jointed legs.", gkRow("Six legs", [A("insect", "Insect", "6 legs")]), "An insect is a small animal that has six jointed legs (Oak National Academy).", [["insect", "an animal with six legs and three body parts"]]),
      ctB("An insect has three body parts: head, thorax and abdomen. It has a pair of antennae. It has an exoskeleton.", T3([["Head", "Antennae"], ["Thorax", "Six legs"], ["Abdomen", "End part"]], "Insect body", ["#c8761f", "#8a4a9e", "#2f5fd0"]), "Insects have three body parts and a pair of antennae; they are invertebrates with an exoskeleton (Oak National Academy).", [["antennae", "feelers on an insect's head"], ["thorax", "the middle body part"]]),
      ctB("Spiders have eight legs. Animals with eight legs, such as spiders, are arachnids.", gkRow("Eight legs", [A("spider", "Spider", "8 legs")]), "Invertebrates with eight legs, such as spiders, are arachnids (Natural History Museum).", [["arachnid", "an animal with eight legs, such as a spider"]], ["How many legs does a spider have?", "Eight", "Six", "Four", "Eight."]),
      ctB("Snails and worms have no jointed legs at all. Snails have a shell. Worms have soft bodies.", gkRow("No legs", [A("snail", "Snail", "Shell"), A("worm", "Worm", "Soft body")]), "Some invertebrates, such as worms and jellyfish, have bodies filled with fluid (Oak National Academy).", [["shell", "a hard cover"]])
    ], ctExp("Invertebrate groups", "Count the legs.", [
      ["Invertebrates: insects and spiders.", [["An insect has... legs", "six", "eight|ns", "four|ns", "Six."], ["A spider has... legs", "eight", "six|ns", "ten|ns", "Eight."], ["Spiders belong to the...", "arachnids", "insects|wg", "fish|wg", "Arachnids."], ["An insect has three body...", "parts", "wings|wg", "eyes|wg", "Parts."]]],
      ["Invertebrates: soft bodies and shells.", [["A snail has a...", "shell", "feather|wg", "fin|wg", "Shell."], ["A worm has a soft...", "body", "wing|wg", "beak|wg", "Body."], ["A worm's body is filled with...", "fluid", "bones|wg", "fur|wg", "Fluid."], ["Insects have a hard outer...", "exoskeleton", "backbone|wg", "feather|wg", "Exoskeleton."]]]
    ]), [
      ["How many legs does an insect have?", "Six", "Eight|ns", "Four|ns", "Six.", "OAK-INS"],
      ["How many legs does a spider have?", "Eight", "Six|ns", "Twelve|ns", "Eight.", "NHM-CLX"],
      ["Which has three body parts: head, thorax and abdomen?", "An insect", "A spider|oc", "A snail|oc", "Insect.", "OAK-INS"],
      ["What are animals with eight legs, such as spiders, called?", "Arachnids", "Insects|wg", "Mammals|wg", "Arachnids.", "NHM-CLX"],
      ["Which has a hard outer layer called an exoskeleton?", "An insect", "A dog|oc", "A goldfish|oc", "Insect.", "OAK-INS"],
      ["Is an insect a vertebrate?", "No, it is an invertebrate", "Yes, it has a spine|fc", "Yes, it has fur|fc", "Invertebrate.", "OAK-INS"]
    ]),
    ctLv(7, "classify", "grouping-plants", [
      ctB("Plants can be sorted into groups too. Two big groups are flowering plants and non-flowering plants.", gkSplit("Two plant groups", "Flowering", [A("flower", "Daisy"), A("flower", "Tulip")], "Non-flowering", [A("fern", "Fern"), A("moss", "Moss"), A("conifer", "Conifer")]), "Plants can be classified into categories such as flowering plants and non-flowering plants (Oak National Academy).", [["flowering plant", "a plant that makes flowers"]], ["Which is a flowering plant?", "A daisy", "A fern", "Moss", "Daisy."]),
      ctB("Flowering plants make seeds inside flowers. Non-flowering plants generally make spores.", T3([["Flowering", "Seeds inside|flowers"], ["Non-flowering", "Spores"]], "How they reproduce", ["#e86f9a", "#17856b"]), "Flowering plants reproduce by making seeds inside flowers; non-flowering plants by making spores (Oak National Academy).", [["spore", "a tiny cell that grows into a new plant"], ["seed", "a part of a plant that grows into a new plant"]]),
      ctB("Moss, ferns and conifers are all non-flowering plants.", gkRow("Non-flowering", [A("moss", "Moss"), A("fern", "Fern"), A("conifer", "Conifer")]), "Moss, ferns and conifers are classified as non-flowering plants (Oak National Academy).", [["conifer", "a tree that keeps its needle-shaped leaves"], ["fern", "a plant with feathery leaves"]])
    ], ctSort("Flowering or not?", "Does it make flowers?", "Flowering plant", "Non-flowering plant", [["Sunflower", "seedling", 0], ["Daisy", "seedling", 0], ["Tulip", "seedling", 0], ["Moss", "seedling", 1], ["Fern", "seedling", 1], ["Conifer", "seedling", 1]]), [
      ["Which is a non-flowering plant?", "Moss", "A tulip|oc", "A daisy|oc", "Moss.", "OAK-GP"],
      ["Which of these plants has no flowers?", "A fern", "A sunflower|oc", "A rose|oc", "Fern.", "OAK-GP"],
      ["What do flowering plants make inside flowers?", "Seeds", "Spores|fc", "Scales|ms", "Seeds.", "OAK-HWP"],
      ["What do non-flowering plants generally make?", "Spores", "Feathers|ms", "Fur|ms", "Spores.", "OAK-HWP"],
      ["Is a conifer a flowering plant?", "No, Oak lists it as non-flowering", "Yes, always|fc", "Yes, in spring|fc", "Non-flowering.", "OAK-GP"],
      ["What are the two big plant groups here?", "Flowering and non-flowering", "Tall and short|wg", "Red and green|wg", "Flowering and non-flowering.", "OAK-GP"]
    ]),
    ctLv(8, "explain", "why-we-classify", [
      ctB("Scientists group living things to make them easier to identify. Grouping helps us find the right name.", tpChain(["Unknown animal", "Look at features", "Find its group", "Name it"]), "Scientists group animals to make it easier to identify, name and learn about them (Oak National Academy).", [["identify", "to say what something is"]]),
      ctB("Groups also help us learn. If we know a group, we know some features of all its members.", T3([["Know the group", "Mammal"], ["Learn", "Hair or fur"]], "Groups help", ["#2f5fd0", "#17856b"]), "Scientists group plants to make it easier to identify, name and learn about them (Oak National Academy).", [["member", "one of the things in a group"]]),
      ctB("We can group the same animals in different ways. Colour, size or structure give different groups.", gkRow("Different ways", [A("bird", "Bird"), A("fish", "Fish"), A("mammal", "Mammal")]), "Animals can be classified in different ways (Natural History Museum).", [["criteria", "the rules used to decide a group"]])
    ], ctExp("Why we group", "Identify, name, learn.", [
      ["Grouping helps scientists.", [["Grouping helps us... living things", "identify", "forget|wg", "paint|wg", "Identify."], ["It helps us to... them", "name", "hide|wg", "melt|wg", "Name."], ["It also helps us to... about them", "learn", "sleep|wg", "float|wg", "Learn."], ["We group by similarities and...", "differences", "colours only|fc", "sounds|wg", "Differences."]]],
      ["The same animals, different groups.", [["Animals can be grouped in different...", "ways", "boxes|wg", "songs|wg", "Ways."], ["One way is by body...", "covering", "weather|wg", "price|wg", "Covering."], ["Another way is by number of...", "legs", "pages|wg", "clouds|wg", "Legs."], ["Sorting by structure uses observable...", "characteristics", "secrets|wg", "dreams|wg", "Characteristics."]]]
    ]), [
      ["Why do scientists group living things?", "To identify, name and learn about them", "To make them bigger|cs", "To hide them|cs", "Identify, name, learn.", "OAK-HWG"],
      ["Can the same animals be grouped in different ways?", "Yes", "No, only one way|oc", "No, never|oc", "Different ways.", "NHM-CLX"],
      ["What do scientists look at to group animals?", "Similarities and differences", "Only the names|fc", "Only the price|fc", "Similarities and differences.", "OAK-GA"],
      ["What does identify mean?", "To say what something is", "To paint it|wg", "To hide it|wg", "Identify.", "OAK-HWG"],
      ["Why does knowing a group help?", "We learn features its members share", "It makes animals smaller|cs", "It stops animals moving|cs", "Shared features.", "OAK-HWP"],
      ["Which helps decide a group?", "Observable characteristics", "A guess|fc", "The weather|fc", "Observable.", "OAK-GA"]
    ]),
    ctLv(9, "order", "groups-within-groups", [
      ctB("Groups can sit inside bigger groups. Mammals are one group inside the animals.", tpChain(["Animals", "Mammals"]), "Similarities and differences are used to classify organisms into groups within larger groups (Oak National Academy).", [["larger group", "a group that holds smaller groups"]]),
      ctB("Cats are a group inside the mammals. A domestic cat is one kind of cat. The order goes from largest to smallest.", tpChain(["Animals", "Mammals", "Cats", "Domestic cat"]), "Animals, mammals, cats and domestic cat are ordered from the largest group to the smallest (Oak National Academy).", [["domestic", "kept by people at home"]]),
      ctB("Vertebrates are a big group of animals. Birds are one group inside the vertebrates.", tpChain(["Animals", "Vertebrates", "Birds"]), "Vertebrate and invertebrate groups can be divided further (Oak National Academy).", [["divided further", "split into smaller groups"]])
    ], ctPrd("Bigger or smaller?", [
      ["Think about animals and mammals.", tpChain(["Animals", "Mammals"]), tpChain(["Animals", "Mammals", "Bigger first"]), "Which is the bigger group?", "Animals", "Mammals", "They are equal", "All mammals are animals."],
      ["Think about mammals and cats.", tpChain(["Mammals", "Cats"]), tpChain(["Mammals", "Cats", "Bigger first"]), "Which is the bigger group?", "Mammals", "Cats", "They are equal", "Cats are mammals."],
      ["Think about cats and domestic cat.", tpChain(["Cats", "Domestic cat"]), tpChain(["Cats", "Domestic cat", "Smallest"]), "Which is the smaller group?", "Domestic cat", "Cats", "They are equal", "One kind of cat."]
    ]), [
      ["Which is the biggest group?", "Animals", "Domestic cat|oc", "Cats|oc", "Animals.", "OAK-CLS"],
      ["Which is the smallest group?", "Domestic cat", "Mammals|oc", "Animals|oc", "Domestic cat.", "OAK-CLS"],
      ["Which group sits inside mammals?", "Cats", "Animals|oc", "Fish|oc", "Cats.", "OAK-CLS"],
      ["Are mammals a group inside animals?", "Yes", "No|oc", "Only sometimes|oc", "Yes.", "OAK-CLS"],
      ["Which order goes from largest to smallest?", "Animals, mammals, cats, domestic cat", "Cats, animals, mammals, domestic cat|cs", "Domestic cat, cats, mammals, animals|cs", "Largest to smallest.", "OAK-CLS"],
      ["Can vertebrates be divided further?", "Yes, into five groups", "No|oc", "Yes, into nine|ns", "Five groups.", "OAK-HWG"]
    ]),
    ctLv(10, "diagnose", "plants-change-over-time", [
      ctB("Plants look different at different times. Oak says children may think all plants have flowers all year round.", T3([["Claim", "Flowers all|year round"], ["Oak says", "Common|mix-up"]], "Check", ["#c8432f", "#17856b"]), "Pupils may think that all plants have flowers all year round (Oak National Academy).", [["misconception", "an idea that sounds right but is wrong"]]),
      ctB("A flowering plant may not show a flower all year. It is still a flowering plant.", gkRow("Same plant", [A("flower", "In flower"), A("tree", "Out of flower")]), "Even flowering plants will not always have a flower on them all year round (Oak National Academy).", [["season", "a time of year"]]),
      ctB("Use more than one feature to place a plant. A plant that has no flower right now may still be a flowering plant.", tpChain(["Look closely", "Use several features", "Place the plant"]), "Plants can be grouped by observable characteristics including colour, size, shape and structure (Oak National Academy).", [["feature", "something you can see on a plant"]])
    ], ctClm([
      ["Plants: Ana says all plants have flowers all year round.", "Is Ana right?", "No, flowers come and go", "Yes, all year|oc", "Yes, every plant|oc", "Not all year.", "OAK-FLW"],
      ["Plants: Ben says a plant with no flower today cannot be a flowering plant.", "Is Ben right?", "No, it may flower at another time", "Yes, never|oc", "Yes, always|oc", "Look at other features.", "OAK-GP"],
      ["Plants: Cleo says all flowers look the same.", "Is Cleo right?", "No, they differ", "Yes, all identical|oc", "Yes, all red|oc", "Flowers differ.", "OAK-FLW"]
    ]), [
      ["Do all plants have flowers all year round?", "No", "Yes, all do|oc", "Yes, in winter|oc", "No.", "OAK-FLW"],
      ["Can a flowering plant be out of flower?", "Yes", "No, never|oc", "No, it dies|oc", "Yes.", "OAK-GP"],
      ["Do all flowers look the same?", "No", "Yes|oc", "Yes, if the same size|oc", "No.", "OAK-FLW"],
      ["What should we use to place a plant?", "Several observable features", "Only the name|fc", "A guess|fc", "Several features.", "OAK-GP"],
      ["What does misconception mean?", "An idea that sounds right but is wrong", "A true fact|wg", "A kind of seed|wg", "Sounds right, is wrong.", "OAK-FLW"],
      ["What is a season?", "A time of year", "A kind of plant|wg", "A type of seed|wg", "Time of year.", "OAK-FLW"]
    ]),
    ctLv(11, "calculate", "count-the-groups", [
      ctB("Scientists count how many fit in each group. A tally helps. These are practice numbers, not a real survey.", T3([["Mammals", "4"], ["Birds", "3"], ["Fish", "2"]], "Practice survey", ["#c8761f", "#2f5fd0", "#17856b"]), "Practice numbers for sorting and counting groups (Dina app, invented for practice).", [["tally", "marks that count things"]]),
      ctB("Add the group counts to find the total. 4 mammals and 3 birds make 7 vertebrates.", tpChain(["4 mammals", "3 birds", "7 together"]), "Practice numbers for sorting and counting groups (Dina app, invented for practice).", [["total", "all of them added together"]]),
      ctB("Find the difference by subtracting. 4 mammals and 2 fish: 4 minus 2 is 2 more mammals.", tpChain(["4 minus 2", "= 2 more"]), "Practice numbers for sorting and counting groups (Dina app, invented for practice).", [["difference", "how many more or fewer"]])
    ], ctPrd("Count the groups", [
      ["Practice numbers. A pond has 5 frogs and 3 toads. How many amphibians?", tpChain(["5 frogs", "3 toads", "Total?"]), tpChain(["5 + 3", "= 8"]), "How many amphibians?", "8", "2", "15", "5 plus 3 is 8."],
      ["Practice numbers. 9 insects and 6 spiders. How many more insects?", tpChain(["9 insects", "6 spiders", "More?"]), tpChain(["9 - 6", "= 3 more"]), "How many more insects?", "3", "15", "6", "9 minus 6 is 3."],
      ["Practice numbers. 12 animals: 7 have a spine. How many have no spine?", tpChain(["12 animals", "7 spine", "No spine?"]), tpChain(["12 - 7", "= 5"]), "How many have no spine?", "5", "19", "7", "12 minus 7 is 5."]
    ]), [
      ["5 frogs and 3 toads. How many amphibians?", "8", "2|cs", "15|cs", "5 + 3.", "OAK-AG"],
      ["9 insects and 6 spiders. How many more insects?", "3", "15|cs", "6|cs", "9 - 6.", "OAK-INS"],
      ["12 animals and 7 have a spine. How many do not?", "5", "19|cs", "7|cs", "12 - 7.", "OAK-HWG"],
      ["4 mammals and 3 birds. How many vertebrates?", "7", "1|cs", "12|cs", "4 + 3.", "OAK-AG"],
      ["Are these numbers from a real survey?", "No, they are practice numbers", "Yes, exactly|fc", "Yes, for every pond|fc", "Practice numbers.", "OAK-GA"],
      ["What is a total?", "All of them added together", "A kind of animal|wg", "A type of leaf|wg", "Added together.", "OAK-GA"]
    ]),
    ctLv(12, "joined up", "classify-a-collection", [
      ctB("Look, then group. A crocodile has dry scaly skin and lives in water. Its skin puts it with the reptiles.", gkRow("Crocodile or fish?", [A("reptile", "Reptile", "Dry scaly skin")]), "Reptiles have dry scaly skin (Oak National Academy).", [["reptile", "an animal with dry scaly skin"]]),
      ctB("Habitat does not decide the group. Observable characteristics do.", T3([["Not enough", "Where it lives"], ["Enough", "Body covering|and structure"]], "What decides", ["#c8432f", "#17856b"]), "Pupils may think an animal's habitat is an observable characteristic (Oak National Academy).", [["decide", "choose after thinking"]]),
      ctB("Plants follow the same plan. Look closely, use features, then place the plant in flowering or non-flowering.", gkRow("Plant groups", [A("flower", "Flowering"), A("fern", "Non-flowering")]), "Plants can be grouped by observable characteristics including flowering and non-flowering (Oak National Academy).", [["plan", "steps to follow"]])
    ], ctExp("Look, group, name", "Features, group, name.", [
      ["Animals: use features to group.", [["We look at observable...", "characteristics", "dreams|wg", "prices|wg", "Characteristics."], ["A bird has feathers and...", "wings", "fins|wg", "scales|wg", "Wings."], ["A spider has eight...", "legs", "wings|wg", "eyes only|fc", "Legs."], ["Invertebrates have no...", "spine", "legs|wg", "eyes|wg", "Spine."]]],
      ["Plants and groups.", [["Moss, ferns and conifers are non-...", "flowering", "growing|wg", "living|wg", "Non-flowering."], ["Flowering plants make seeds inside...", "flowers", "feathers|wg", "shells|wg", "Flowers."], ["Groups help us identify, name and...", "learn", "lose|wg", "hide|wg", "Learn."], ["Sorting by similarities is called...", "classification", "weathering|wg", "freezing|wg", "Classification."]]]
    ]), [
      ["What decides the group of an animal?", "Its observable characteristics", "Where it lives|fc", "Its name|fc", "Observable.", "OAK-GA"],
      ["Which group is a crocodile in?", "Reptiles", "Fish|oc", "Mammals|oc", "Reptiles.", "OAK-GA"],
      ["The two main animal groups are vertebrates and what?", "Invertebrates", "Plants|wg", "Mammals|wg", "Invertebrates.", "OAK-HWG"],
      ["Which is non-flowering?", "A fern", "A daisy|oc", "A tulip|oc", "Fern.", "OAK-GP"],
      ["How many legs does a spider have?", "Eight", "Six|ns", "Four|ns", "Eight.", "NHM-CLX"],
      ["Why do scientists group living things?", "To identify, name and learn about them", "To make them smaller|cs", "To hide them|cs", "Identify, name, learn.", "OAK-HWG"]
    ])
  ]);
})();
