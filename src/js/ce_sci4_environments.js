// Science Year 4: Changing environments and endangered species (Oak National Academy, Living things and the environment). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const SRC = [
    S("OAK-ENV", "Environments and seasonal changes (Year 4): an environment is the surroundings of any living thing; different environments provide the requirements for the life and growth of the living things within them; seasons are a natural pattern of change; environments can change naturally as the seasons change; some living things need to make changes in order to survive in changing environments", BASE + "environments-and-seasonal-changes"),
    S("OAK-LD", "Land development and deforestation (Year 4): the actions of humans can have a negative impact on the environment; a negative impact happens when changes cause harm to an environment or the living things within it; a growing human population can mean towns and cities are developed on land where there was once countryside; deforestation is when forests are removed by humans; developments take requirements away from the living things already living there", BASE + "changing-environments-land-development-and-deforestation"),
    S("OAK-WP", "Waste creation and pollution (Year 4): the impact of something is the effect it has; throwing away objects after they have been used once is a human action with a negative impact on an environment, and picking up litter is not", BASE + "changing-environments-waste-creation-and-pollution"),
    S("OAK-AD", "Animals in danger (Year 4): an animal's environment must contain all the things required for living things to survive and grow; an endangered plant or animal is one that is at risk of becoming extinct; changes to environments can sometimes pose dangers to animals", BASE + "animals-in-danger"),
    S("OAK-PD", "Plants in danger (Year 4): plants depend on their environment to provide what they need to grow and survive; changes to environments can sometimes pose dangers to plants", BASE + "changing-environments-plants-in-danger"),
    S("OAK-RR", "Reforestation and recycling (Year 4): positive impacts on environments can include reforestation and recycling; reforestation is when forests are re-grown in areas that used to be populated by trees; when changes benefit an environment or the living things within it this has a positive impact; reusing objects is also a positive action; the statement that all effects of human impact are negative is false", BASE + "changing-environments-reforestation-and-recycling"),
    S("OAK-NR", "Nature reserves (Year 4): a positive impact happens when changes help the environment and the living things within it; protected means kept safe from harm; urban planners have designed new towns with areas of land and water set aside to protect living things; nature reserves can help restore areas damaged by human activity; the matching task pairs the red squirrel with woodland, the natterjack toad with sandy heathland and the sea turtle with the ocean", BASE + "changing-environments-nature-reserves")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const A = function (k, label, sub) { return { k: k, label: label, sub: sub }; };
  const NOTE = "Practice numbers, not a real count.";

  gkTopic("sci4-environments", "living", "Living things", "Changing environments and endangered species", SRC, [
    ctLv(1, "recognise", "what-is-an-environment", [
      ctB("An environment is the surroundings of any living thing. It includes other plants and animals and the conditions they live in.", gkRow("A woodland", [A("tree", "Trees"), A("mammal", "Animals"), A("sapling", "Plants")]), "An environment is the surroundings of any living thing (Oak National Academy).", [["environment", "the surroundings of a living thing"]]),
      ctB("Different environments provide what the living things in them need to live and grow.", T3([["Pond", "Provides for|pond life"], ["Woodland", "Provides for|woodland life"]], "Environments", ["#2f5fd0", "#17856b"]), "Different environments provide the requirements for the life and growth of the living things within them (Oak National Academy).", [["requirements", "things that are needed"]], ["What do environments provide?", "What living things need", "Nothing", "Only noise", "What living things need."]),
      ctB("An animal's environment must contain all the things it needs to survive and grow.", tpChain(["Environment", "Has what is needed", "Survive and grow"]), "An environment must contain all the things required for living things to survive and grow (Oak National Academy).", [["survive", "stay alive"]])
    ], ctSort("In its environment?", "Think of a frog at a pond.", "In a pond frog's environment", "Not in its environment", [["Water", "water", 0], ["Pond plants", "seedling", 0], ["Other animals", "paper", 0], ["A desert", "block", 1], ["A mountain top", "block", 1], ["A city office", "block", 1]]), [
      ["What is an environment?", "The surroundings of a living thing", "A kind of animal|wg", "A type of seed|wg", "Surroundings.", "OAK-ENV"],
      ["What do environments provide?", "What living things need to live and grow", "Only toys|fc", "Nothing|fc", "Requirements.", "OAK-ENV"],
      ["What must an environment contain?", "Everything living things need to survive", "Only water|oc", "Only light|oc", "All the things required.", "OAK-AD"],
      ["What does survive mean?", "Stay alive", "Go away|wg", "Get bigger|wg", "Stay alive.", "OAK-AD"],
      ["Which is part of a woodland environment?", "Trees", "A desert|pl", "A mountain top|pl", "Trees.", "OAK-ENV"],
      ["Does an environment include other plants and animals?", "Yes", "No, never|oc", "No, only the weather|oc", "Yes.", "OAK-AD"]
    ]),
    ctLv(2, "observe", "seasonal-change", [
      ctB("Seasons are a natural pattern of change. Environments change naturally as the seasons change.", gkRow("One tree through the year", [A("sapling", "Early spring"), A("tree", "Summer"), A("tree-autumn", "Autumn"), A("tree-bare", "Winter")]), "Seasons are a natural pattern of change; environments can change naturally as the seasons change (Oak National Academy).", [["season", "a time of year"], ["natural", "not made by people"]]),
      ctB("We can observe seasonal changes throughout the year. Looking again and again shows the change.", tpChain(["Look in spring", "Look in summer", "Look in autumn", "Look in winter"]), "Seasonal changes to environments can be observed throughout the year (Oak National Academy).", [["observe", "look at closely over time"]]),
      ctB("Some living things need to make changes to survive when their environment changes.", T3([["Environment|changes", "Seasons turn"], ["Living things", "May need to|change too"]], "Survive", ["#c8761f", "#17856b"]), "Some living things need to make changes in order to survive in changing environments (Oak National Academy).", [["survive", "stay alive"]])
    ], ctSort("Seasonal or human change?", "Is it a natural pattern or caused by people?", "Natural seasonal change", "Caused by people", [["Leaves fall in autumn", "paper", 0], ["Buds open in spring", "seedling", 0], ["Bare branches in winter", "paper", 0], ["A forest is cut down", "block", 1], ["A road is built", "block", 1], ["Litter is dropped", "paper", 1]]), [
      ["What are seasons?", "A natural pattern of change", "A kind of animal|wg", "A type of rock|wg", "Natural pattern.", "OAK-ENV"],
      ["Can environments change naturally?", "Yes, as the seasons change", "No, never|oc", "Only because of people|oc", "Seasons.", "OAK-ENV"],
      ["When can seasonal changes be observed?", "Throughout the year", "Only in one day|fc", "Never|fc", "All year.", "OAK-ENV"],
      ["Which is a natural seasonal change?", "Leaves fall in autumn", "A forest is cut down|fc", "A road is built|fc", "Autumn leaves.", "OAK-ENV"],
      ["What may some living things need to do?", "Make changes to survive", "Stop moving|fc", "Grow smaller|fc", "Make changes.", "OAK-ENV"],
      ["What does natural mean?", "Not made by people", "Made in a factory|wg", "Very old|wg", "Not made by people.", "OAK-ENV"]
    ]),
    ctLv(3, "apply", "humans-change-environments", [
      ctB("People can change environments too. A growing human population can mean towns and cities are built on land that was countryside.", gkRow("Countryside to town", [A("tree", "Countryside"), A("house", "Town")]), "A growing human population can mean that towns and cities are developed on land where there was once countryside (Oak National Academy).", [["population", "all the living things of one type in one place"]]),
      ctB("Deforestation is when forests are removed by humans. The land is then used for something else.", gkRow("Deforestation", [A("tree", "Forest"), A("stump", "Trees removed")]), "Deforestation is when forests are removed by humans (Oak National Academy).", [["deforestation", "forests removed by people"]], ["What is deforestation?", "Forests removed by people", "Forests growing", "A new season", "Removed by people."]),
      ctB("The actions of humans can have a negative impact. The impact of something is the effect it has.", T3([["Impact", "The effect|something has"], ["Negative", "Causes harm"]], "Impact", ["#2f5fd0", "#c8432f"]), "A negative impact happens when changes cause harm to an environment or the living things within it (Oak National Academy).", [["impact", "the effect something has"], ["negative", "causing harm"]])
    ], ctExp("People and environments", "Population, deforestation, impact.", [
      ["How people change places.", [["A growing human... needs more homes", "population", "season|wg", "stone|wg", "Population."], ["Towns can be built on what was...", "countryside", "ocean|fc", "space|fc", "Countryside."], ["Removing forests is called...", "deforestation", "reforestation|oc", "migration|wg", "Deforestation."], ["A change that causes harm has a... impact", "negative", "positive|oc", "tiny|wg", "Negative."]]],
      ["Effects on living things.", [["Developments take away what living things...", "need", "sell|wg", "paint|wg", "Need."], ["The impact of something is its...", "effect", "colour|wg", "price|wg", "Effect."], ["Throwing things away after one use has a... impact", "negative", "positive|oc", "no|oc", "Negative."], ["Humans can change... in many ways", "environments", "seasons only|fc", "songs|wg", "Environments."]]]
    ]), [
      ["What is deforestation?", "When forests are removed by humans", "When forests are re-grown|oc", "A kind of season|wg", "Removed by humans.", "OAK-LD"],
      ["Why might towns be built on countryside?", "The human population is growing", "Countryside is a season|fc", "Trees ask for it|fc", "Growing population.", "OAK-LD"],
      ["What does a negative impact do?", "Causes harm", "Helps everything|oc", "Does nothing|oc", "Harm.", "OAK-LD"],
      ["What does impact mean?", "The effect something has", "A kind of tree|wg", "A season|wg", "Effect.", "OAK-WP"],
      ["Which has a negative impact?", "Throwing things away after one use", "Picking up litter|oc", "Reusing objects|oc", "One-use waste.", "OAK-WP"],
      ["What do developments take away from living things there?", "Things they need", "Their names|fc", "Their colours|fc", "Requirements.", "OAK-LD"]
    ]),
    ctLv(4, "infer", "what-is-lost", [
      ctB("Plants depend on their environment for what they need to grow and survive. If something is taken away, they can be in danger.", gkRow("A plant and its needs", [A("sapling", "Plant")]), "Plants depend on their environment to provide what they need to grow and survive (Oak National Academy).", [["depend", "need something from"]]),
      ctB("Animals depend on their environment too. If their home is built over, the things they need can be taken away.", tpChain(["Home built over", "Needs taken away", "Animals in danger"]), "Developments in an environment take requirements away from the living things already living there (Oak National Academy).", [["requirements", "things that are needed"]]),
      ctB("Changes to environments can sometimes pose dangers to animals and plants.", T3([["Animals", "Can be in|danger"], ["Plants", "Can be in|danger"]], "Danger", ["#c8761f", "#17856b"]), "Changes to environments can sometimes pose dangers to animals (Oak National Academy).", [["danger", "a chance of harm"]])
    ], ctPrd("What happens next?", [
      ["A forest is removed and a car park is built.", tpChain(["Forest removed", "Car park", "?"]), tpChain(["Forest removed", "Car park", "Needs taken away"]), "What happens to the living things there?", "Their needs are taken away", "Nothing changes", "They get more food", "Developments take requirements away."],
      ["A plant needs light and water. Its place is built over.", tpChain(["Built over", "No light, no water", "?"]), tpChain(["Built over", "No light, no water", "Plant in danger"]), "What happens to the plant?", "It is in danger", "It grows faster", "It is happier", "Plants depend on the environment."],
      ["An animal's home is cleared. It must find a new one.", tpChain(["Home cleared", "Search for new home", "?"]), tpChain(["Home cleared", "Search for new home", "At risk"]), "Is the animal safe?", "It may be at risk", "Always safe", "Never in danger", "Changes can pose dangers."]
    ]), [
      ["What do plants depend on their environment for?", "What they need to grow and survive", "Colours|fc", "Names|fc", "Growth and survival.", "OAK-PD"],
      ["What do developments take away?", "Requirements from living things", "Only names|fc", "Only seasons|fc", "Requirements.", "OAK-LD"],
      ["Can changes to environments be dangerous to animals?", "Yes, sometimes", "No, never|oc", "No, always safe|oc", "Sometimes.", "OAK-AD"],
      ["Can changes to environments be dangerous to plants?", "Yes, sometimes", "No, never|oc", "No, plants like all change|oc", "Sometimes.", "OAK-PD"],
      ["What does depend mean?", "Need something from", "Throw away|wg", "Paint over|wg", "Need.", "OAK-PD"],
      ["What is a requirement?", "Something that is needed", "A kind of animal|wg", "A type of rock|wg", "Needed.", "OAK-ENV"]
    ]),
    ctLv(5, "evidence", "check-human-impact-claims", [
      ctB("Check the claim: all effects of human impact on the environment are negative. Oak lists this as false.", T3([["Claim", "All human impact|is negative"], ["Oak says", "False"]], "Check", ["#c8432f", "#17856b"]), "The statement that all effects of human impact on the environment are negative is false (Oak National Academy).", [["claim", "something said to be true"]]),
      ctB("Check the claim: deforestation happens all by itself. Oak says deforestation is when forests are removed by humans.", T3([["Claim", "By itself"], ["Oak says", "Removed by|humans"]], "Check", ["#c8432f", "#17856b"]), "Deforestation is when forests are removed by humans (Oak National Academy).", [["evidence", "facts that show something is true"]]),
      ctB("Check the claim: picking up litter has a negative impact. Oak says it does not.", T3([["Claim", "Picking up litter|is harmful"], ["Oak says", "Not a negative|impact"]], "Check", ["#c8432f", "#17856b"]), "Throwing away objects after one use has a negative impact; picking up litter in the playground does not (Oak National Academy).", [["litter", "rubbish left lying about"]])
    ], ctClm([
      ["Planet: Ana says all human actions harm the environment.", "Is Ana right?", "No, some have a positive impact", "Yes, every one|oc", "Yes, even planting|oc", "Not all negative.", "OAK-RR"],
      ["Planet: Ben says deforestation happens all by itself.", "Is Ben right?", "No, it is when forests are removed by humans", "Yes, trees leave|oc", "Yes, with the wind|oc", "By humans.", "OAK-LD"],
      ["Planet: Cleo says picking up litter has a negative impact.", "Is Cleo right?", "No, throwing things away after one use does", "Yes, it harms|oc", "Yes, always|oc", "Litter picking is not harmful.", "OAK-WP"]
    ]), [
      ["Are all effects of human impact negative?", "No", "Yes, all|oc", "Yes, all but one|oc", "No.", "OAK-RR"],
      ["Who removes forests in deforestation?", "Humans", "The wind|ps", "Animals|ps", "Humans.", "OAK-LD"],
      ["Does picking up litter have a negative impact?", "No", "Yes, always|oc", "Yes, in winter|oc", "No.", "OAK-WP"],
      ["Which has a negative impact?", "Throwing things away after one use", "Reusing objects|oc", "Recycling|oc", "One-use waste.", "OAK-WP"],
      ["What should you do with a claim?", "Check it against a source", "Believe it at once|fc", "Hide it|fc", "Check.", "OAK-RR"],
      ["What does litter mean?", "Rubbish left lying about", "A kind of tree|wg", "A type of rain|wg", "Rubbish.", "OAK-WP"]
    ]),
    ctLv(6, "compare", "positive-or-negative", [
      ctB("A positive impact happens when changes help the environment and the living things in it.", T3([["Positive", "Helps"], ["Negative", "Harms"]], "Two kinds", ["#17856b", "#c8432f"]), "A positive impact happens when changes help the environment and the living things within it (Oak National Academy).", [["positive", "helping"]]),
      ctB("Reforestation is when forests are re-grown where trees used to be.", gkRow("Reforestation", [A("stump", "Cleared land"), A("sapling", "Young trees"), A("tree", "Forest again")]), "Reforestation is when forests are re-grown in areas that used to be populated by trees (Oak National Academy).", [["reforestation", "forests re-grown where trees used to be"]], ["What is reforestation?", "Re-growing a forest", "Cutting a forest", "A season", "Re-growing."]),
      ctB("Recycling and reusing objects are positive actions too.", gkRow("Recycling", [A("bin", "Recycling")]), "Positive impacts on environments can include reforestation and recycling (Oak National Academy).", [["recycle", "turn used things into new things"], ["reuse", "use again"]])
    ], ctSort("Positive or negative?", "Does it help or harm?", "Positive impact", "Negative impact", [["Reforestation", "seedling", 0], ["Recycling", "block", 0], ["Reusing objects", "block", 0], ["Deforestation", "block", 1], ["Throwing away after one use", "paper", 1], ["Dropping litter", "paper", 1]]), [
      ["What is a positive impact?", "A change that helps the environment", "A change that causes harm|oc", "A kind of season|wg", "Helps.", "OAK-NR"],
      ["What is reforestation?", "Forests re-grown where trees used to be", "Forests removed|oc", "A kind of weather|wg", "Re-grown.", "OAK-RR"],
      ["Which has a positive impact?", "Recycling", "Dropping litter|oc", "Deforestation|oc", "Recycling.", "OAK-RR"],
      ["Which of these actions helps an environment?", "Reusing objects", "Throwing away after one use|oc", "Cutting a forest|oc", "Reusing.", "OAK-RR"],
      ["Which of these actions harms an environment?", "Deforestation", "Reforestation|oc", "Recycling|oc", "Deforestation.", "OAK-LD"],
      ["What does reuse mean?", "Use again", "Throw away|wg", "Paint over|wg", "Use again.", "OAK-RR"]
    ]),
    ctLv(7, "classify", "land-development", [
      ctB("As a population grows, towns and cities can spread. Oak says developments take requirements away from the living things already living there.", gkRow("A town spreads", [A("tree", "Countryside"), A("house", "New homes")]), "Developments in an environment take requirements away from the living things already living there (Oak National Academy).", [["development", "building or changing land"]]),
      ctB("Urban planners can design new towns differently. They can set aside land and water to protect living things.", T3([["Planners", "Design new towns"], ["Set aside", "Land and water"]], "Planning", ["#2f5fd0", "#17856b"]), "Urban planners have designed new towns with areas of land and water set aside for the protection of living things (Oak National Academy).", [["urban planner", "a person who plans towns and cities"]]),
      ctB("Protected means kept safe from harm. Protected land helps living things stay in their environment.", tpChain(["Land set aside", "Protected", "Living things kept safe"]), "Protected means kept safe from harm (Oak National Academy).", [["protected", "kept safe from harm"]])
    ], ctPrd("Plan the town", [
      ["A new town is planned. The planners set aside a wood.", tpChain(["New town", "Wood set aside", "?"]), tpChain(["New town", "Wood set aside", "Living things protected"]), "What does this do?", "Protects living things", "Removes their food", "Does nothing at all", "Land is set aside."],
      ["A new estate is built on a meadow with no space set aside.", tpChain(["Meadow", "Estate built", "?"]), tpChain(["Meadow", "Estate built", "Needs lost"]), "What can happen to meadow plants?", "They lose what they need", "They are protected", "They are happier", "Developments take requirements away."],
      ["A town keeps a pond and plants around it.", tpChain(["Pond kept", "Plants kept", "?"]), tpChain(["Pond kept", "Plants kept", "Home kept"]), "What is kept for the living things?", "Their environment", "Nothing", "Only the name", "They keep what they need."]
    ]), [
      ["Who designs new towns?", "Urban planners", "Bakers|ps", "Pilots|ps", "Planners.", "OAK-NR"],
      ["What can planners set aside?", "Land and water for living things", "Only roads|oc", "Only shops|oc", "Land and water.", "OAK-NR"],
      ["What does protected mean?", "Kept safe from harm", "Taken away|wg", "Made louder|wg", "Kept safe.", "OAK-NR"],
      ["Which things do developments remove from living things already there?", "Requirements", "Their names|fc", "Their colours|fc", "Requirements.", "OAK-LD"],
      ["Why might a town grow?", "The human population is growing", "The seasons stop|fc", "Trees ask for it|fc", "Population.", "OAK-LD"],
      ["What is a development?", "Building or changing land", "A kind of leaf|wg", "A type of season|wg", "Building.", "OAK-LD"]
    ]),
    ctLv(8, "explain", "why-endangered", [
      ctB("An endangered plant or animal is at risk of becoming extinct. Extinct means there are none left.", tpChain(["Environment changes", "Needs not met", "At risk of extinction"]), "An endangered plant or animal is one that is at risk of becoming extinct (Oak National Academy).", [["endangered", "at risk of becoming extinct"], ["extinct", "no longer living anywhere"]]),
      ctB("Why does this happen? An animal's environment must contain all the things it needs. If they are lost, the animal is in danger.", T3([["Needs met", "Survive and grow"], ["Needs lost", "In danger"]], "Why", ["#17856b", "#c8432f"]), "An environment must contain all the things required for living things to survive and grow (Oak National Academy).", [["require", "to need"]]),
      ctB("Plants can be endangered too. They depend on their environment for what they need to grow and survive.", gkRow("Plants in danger", [A("sapling", "Plant"), A("stump", "Land cleared")]), "Plants depend on their environment to provide what they need to grow and survive (Oak National Academy).", [["depend", "need something from"]])
    ], ctExp("Why living things are endangered", "Needs, changes, danger.", [
      ["Endangered living things.", [["An endangered animal is at risk of becoming...", "extinct", "bigger|wg", "louder|wg", "Extinct."], ["An environment must contain all the things... for survival", "required", "forgotten|wg", "painted|wg", "Required."], ["If needs are lost the animal may be in...", "danger", "charge|wg", "tune|wg", "Danger."], ["Plants also depend on their...", "environment", "names|wg", "shadows only|fc", "Environment."]]],
      ["Causes of danger.", [["Changes to environments can pose... to animals", "dangers", "songs|wg", "prizes|wg", "Dangers."], ["Deforestation removes...", "forests", "seasons|wg", "rivers only|fc", "Forests."], ["Developments take... away", "requirements", "weather|wg", "photos|wg", "Requirements."], ["Protected living things are kept...", "safe", "away|wg", "quiet|wg", "Safe."]]]
    ]), [
      ["What does endangered mean?", "At risk of becoming extinct", "Very large|wg", "Very noisy|wg", "At risk.", "OAK-AD"],
      ["What must an environment contain for living things?", "All the things they need to survive and grow", "Only toys|fc", "Only noise|fc", "All the requirements.", "OAK-AD"],
      ["What can changes to environments do to animals?", "Pose dangers", "Make them extinct at once|oc", "Never affect them|oc", "Dangers.", "OAK-AD"],
      ["Can plants be in danger from changes?", "Yes", "No, never|oc", "No, only animals|oc", "Yes.", "OAK-PD"],
      ["What does extinct mean?", "No longer living anywhere", "Sleeping|wg", "Hidden|wg", "None left.", "OAK-AD"],
      ["What does require mean?", "To need", "To paint|wg", "To forget|wg", "Need.", "OAK-AD"]
    ]),
    ctLv(9, "order", "chain-of-change", [
      ctB("Changes link together. A growing population needs more homes. Land is developed. Living things lose what they need.", tpChain(["Population grows", "Land developed", "Needs lost"]), "A growing human population can mean towns and cities are developed on land that was countryside (Oak National Academy).", [["chain", "steps that follow each other"]]),
      ctB("Then an animal may be at risk of extinction. Each step leads to the next.", tpChain(["Needs lost", "Animals in danger", "At risk of extinction"]), "Changes to environments can sometimes pose dangers to animals (Oak National Academy).", [["lead to", "cause the next thing"]]),
      ctB("A chain can also run the good way. Reforestation brings trees back and living things have what they need.", tpChain(["Trees re-grown", "Needs return", "Living things helped"]), "Positive impacts on environments can include reforestation and recycling (Oak National Academy).", [["return", "come back"]])
    ], ctPrd("What comes next?", [
      ["Think of a chain of change.", tpChain(["Population grows", "?"]), tpChain(["Population grows", "More homes needed"]), "What comes next?", "More homes are needed", "Seasons stop", "Trees grow instantly", "More people need homes."],
      ["The chain continues.", tpChain(["Homes built on countryside", "?"]), tpChain(["Homes built on countryside", "Living things lose needs"]), "What comes next?", "Living things lose what they need", "Nothing happens", "Animals get more", "Developments take requirements away."],
      ["Now a good chain.", tpChain(["Trees re-grown", "?"]), tpChain(["Trees re-grown", "Environment helped"]), "What comes next?", "The environment is helped", "Everything is harmed", "Seasons stop", "Positive impact."]
    ]), [
      ["What can a growing population lead to?", "Towns built on countryside", "Seasons stopping|fc", "Fewer people|fc", "Development.", "OAK-LD"],
      ["What can losing needs lead to?", "Animals in danger", "Better homes|fc", "No change|fc", "Danger.", "OAK-AD"],
      ["What can reforestation lead to?", "A positive impact", "A negative impact|oc", "No trees|oc", "Positive.", "OAK-RR"],
      ["Which order is right?", "Needs lost, animals in danger, at risk", "At risk, needs lost, danger|cs", "Danger, at risk, needs lost|cs", "Lost, danger, risk.", "OAK-AD"],
      ["Can chains of change be good?", "Yes", "No, never|oc", "No, always bad|oc", "Yes.", "OAK-RR"],
      ["What is a chain here?", "Steps that follow each other", "A metal necklace|wg", "A kind of animal|wg", "Steps.", "OAK-LD"]
    ]),
    ctLv(10, "diagnose", "protecting-living-things", [
      ctB("Nature reserves can have a positive impact. They can help restore areas that were damaged by human activity.", gkRow("A nature reserve", [A("tree", "Woodland"), A("mammal", "Protected animals")]), "Nature reserves can help to restore areas that have been damaged by human activity (Oak National Academy).", [["restore", "make like it was before"], ["nature reserve", "a protected area for living things"]]),
      ctB("Each animal needs its own kind of environment. A red squirrel needs woodland. A natterjack toad needs sandy heathland. A sea turtle needs the ocean.", T3([["Red squirrel", "Woodland"], ["Natterjack toad", "Sandy heathland"], ["Sea turtle", "Ocean"]], "Match the animal", ["#c8761f", "#8a4a9e", "#2f5fd0"]), "Oak pairs the red squirrel with woodland, the natterjack toad with sandy heathland and the sea turtle with the ocean (Oak National Academy).", [["heathland", "open land with low plants"]]),
      ctB("Protecting an environment protects the living things in it.", tpChain(["Protect the environment", "Needs are met", "Living things survive"]), "Protected means kept safe from harm (Oak National Academy).", [["protect", "keep safe"]])
    ], ctClm([
      ["Nature: Ana says nature reserves cannot help damaged land.", "Is Ana right?", "No, they can help restore damaged areas", "Yes, never|oc", "Yes, they make it worse|oc", "They can restore.", "OAK-NR"],
      ["Nature: Ben says a sea turtle needs woodland.", "Is Ben right?", "No, Oak pairs it with the ocean", "Yes, woodland|oc", "Yes, heathland|oc", "Ocean.", "OAK-NR"],
      ["Nature: Cleo says protecting an environment cannot help the living things in it.", "Is Cleo right?", "No, protected living things are kept safe", "Yes, no help at all|oc", "Yes, it harms them|oc", "Kept safe.", "OAK-NR"]
    ]), [
      ["Which animal does Oak pair with woodland?", "Red squirrel", "Sea turtle|pl", "Natterjack toad|pl", "Red squirrel.", "OAK-NR"],
      ["Which animal does Oak pair with sandy heathland?", "Natterjack toad", "Red squirrel|pl", "Sea turtle|pl", "Toad.", "OAK-NR"],
      ["Which animal does Oak pair with the ocean?", "Sea turtle", "Red squirrel|pl", "Natterjack toad|pl", "Sea turtle.", "OAK-NR"],
      ["What can nature reserves do?", "Help restore damaged areas", "Cause deforestation|oc", "Stop all seasons|oc", "Restore.", "OAK-NR"],
      ["What does restore mean?", "Make like it was before", "Break more|wg", "Hide away|wg", "Restore.", "OAK-NR"],
      ["What does protected mean?", "Kept safe from harm", "Taken away|wg", "Made louder|wg", "Kept safe.", "OAK-NR"]
    ]),
    ctLv(11, "calculate", "count-the-trees", [
      ctB("Practice numbers. A forest has 100 trees. People remove 30. How many are left?", tpChain(["100 trees", "minus 30", "70 left"]), "Practice numbers for counting trees (Dina app, invented for practice).", [["remove", "take away"]]),
      ctB("Then 10 young trees are planted. Add them: 70 plus 10 is 80.", tpChain(["70 left", "plus 10", "80 trees"]), "Practice numbers for counting trees (Dina app, invented for practice).", [["plant", "put in the ground to grow"]]),
      ctB("Compare to the start. 100 minus 80 is 20 fewer than before. Re-growing needs more planting.", tpChain(["100 at start", "80 now", "20 fewer"]), "Practice numbers for counting trees (Dina app, invented for practice).", [["fewer", "not as many"]])
    ], ctPrd("Count the trees", [
      ["Practice numbers. A wood has 100 trees. 30 are removed. How many are left?", tpChain(["100", "minus 30", "?"]), tpChain(["100 - 30", "= 70"]), "How many are left?", "70", "130", "30", "100 minus 30 is 70."],
      ["Practice numbers. 70 trees left, then 10 planted. How many now?", tpChain(["70", "plus 10", "?"]), tpChain(["70 + 10", "= 80"]), "How many now?", "80", "60", "700", "70 plus 10 is 80."],
      ["Practice numbers. 100 at the start and 80 now. How many fewer?", tpChain(["100", "80", "?"]), tpChain(["100 - 80", "= 20"]), "How many fewer?", "20", "180", "80", "100 minus 80 is 20."]
    ]), [
      ["100 trees and 30 removed. How many are left?", "70", "130|cs", "30|cs", "100 - 30.", "OAK-LD"],
      ["70 trees and 10 planted. How many now?", "80", "60|cs", "700|cs", "70 + 10.", "OAK-RR"],
      ["100 at the start and 80 now. How many fewer?", "20", "180|cs", "80|cs", "100 - 80.", "OAK-RR"],
      ["What is it called when forests are re-grown?", "Reforestation", "Deforestation|oc", "Migration|wg", "Reforestation.", "OAK-RR"],
      ["Are these numbers from a real forest?", "No, they are practice numbers", "Yes, exactly|fc", "Yes, from Oak|fc", NOTE, "OAK-LD"],
      ["What does fewer mean?", "Not as many", "Many more|wg", "The same|wg", "Not as many.", "OAK-LD"]
    ]),
    ctLv(12, "joined up", "change-danger-protect", [
      ctB("Put it together. An environment provides what living things need. Seasons change it naturally.", gkRow("Natural change", [A("tree", "Summer"), A("tree-autumn", "Autumn"), A("tree-bare", "Winter")]), "Environments can change naturally as the seasons change (Oak National Academy).", [["natural", "not made by people"]]),
      ctB("People change environments too. Some changes harm. Deforestation and one-use waste are negative. Living things may become endangered.", T3([["Negative", "Deforestation"], ["Negative", "One-use waste"], ["Result", "Endangered"]], "Harm", ["#c8432f", "#c8432f", "#8a4a9e"]), "A negative impact happens when changes cause harm to an environment or the living things within it (Oak National Academy).", [["harm", "damage or hurt"]]),
      ctB("Other changes help. Reforestation, recycling, reusing and nature reserves have a positive impact.", gkRow("Help", [A("sapling", "Reforestation"), A("bin", "Recycling")]), "Positive impacts on environments can include reforestation and recycling (Oak National Academy).", [["benefit", "help"]])
    ], ctExp("Change, danger, protect", "Natural, harm, help.", [
      ["Changes to environments.", [["Seasons are a natural... of change", "pattern", "toy|wg", "price|wg", "Pattern."], ["Removing forests is...", "deforestation", "reforestation|oc", "recycling|oc", "Deforestation."], ["Re-growing forests is...", "reforestation", "deforestation|oc", "pollution|oc", "Reforestation."], ["Changes that cause harm have a... impact", "negative", "positive|oc", "silent|wg", "Negative."]]],
      ["Living things and danger.", [["An endangered animal is at risk of becoming...", "extinct", "heavier|wg", "louder|wg", "Extinct."], ["Living things depend on their...", "environment", "names|wg", "photos|wg", "Environment."], ["Nature reserves can help... damaged areas", "restore", "break|oc", "hide|wg", "Restore."], ["Protected means kept... from harm", "safe", "away|wg", "quiet|wg", "Safe."]]]
    ]), [
      ["What is an environment?", "The surroundings of a living thing", "A kind of animal|wg", "A type of rock|wg", "Surroundings.", "OAK-ENV"],
      ["What does endangered mean?", "At risk of becoming extinct", "Very large|wg", "Very noisy|wg", "At risk.", "OAK-AD"],
      ["Which action has a good effect on an environment?", "Reforestation", "Deforestation|oc", "Throwing things away after one use|oc", "Positive.", "OAK-RR"],
      ["Which action has a bad effect on an environment?", "Deforestation", "Recycling|oc", "Reusing|oc", "Negative.", "OAK-LD"],
      ["Which animal does Oak pair with sandy heathland?", "Natterjack toad", "Sea turtle|pl", "Red squirrel|pl", "Toad.", "OAK-NR"],
      ["Are all human impacts on the environment negative?", "No", "Yes, all|oc", "Yes, always|oc", "No.", "OAK-RR"]
    ])
  ]);
})();
