// Science Year 5: Separating mixtures (Oak National Academy, Properties, changes and separating materials). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/properties-changes-and-separating-materials/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-RIS", "Recovering insoluble solids (Year 5): a mixture contains two or more substances that can be physically separated; insoluble solids can be separated from a liquid by filtering; a filter is a fine mesh that catches solid particles, and any mesh can count as a filter, not only paper; a sieve is a type of filter for larger insoluble solids and lets smaller pieces pass while holding back larger ones; vegetables in water and sand in water can be separated by a sieve, but salt or sugar dissolved in water cannot", BASE + "recovering-insoluble-solids"),
    S("OAK-SSS", "Separating soluble solids from solutions (Year 5): soluble solids cannot be recovered by filtering but can be recovered by evaporation; evaporation is a liquid changing to a gas or water vapour; the methods are evaporating for soluble solids, filtering for small insoluble solids and sieving for large insoluble solids", BASE + "separating-soluble-solids-from-solutions"),
    S("OAK-SEA", "Removing salt from seawater (Year 5, non-statutory): seawater is not safe to drink and drinking salt water can make us ill; microorganisms must also be removed; desalination removes salt from seawater; heat the salt solution so the water evaporates leaving the salt, then cool the vapour so it condenses to liquid water; condensation reverses evaporation", BASE + "removing-salt-from-seawater-non-statutory"),
    S("OAK-REV", "Reversible changes of state (Year 5): melting, freezing, evaporation and condensation are reversible changes of state; reversible means a change can be undone or changed back; ice, water and steam are one substance in different states; melting reverses to freezing and evaporation reverses to condensation", BASE + "reversible-changes-of-state"),
    S("OAK-MRC", "More reversible changes (Year 5): a mixture contains two or more substances that can be physically separated; mixing and dissolving are reversible changes", BASE + "more-reversible-changes")
  ];

  g5Topic("sci5-separating", "mat5", "Properties and changes of materials", "Separating mixtures", SRC, [
    ctLv(1, "recognise", "mixture-and-methods", [
      ctB("A mixture has two or more substances that can be physically separated.", g5mRow("A mixture", [C("sand", "Sand"), C("pebbles", "Pebbles")]), F("A mixture contains two or more substances that can be physically separated"), [["mixture", "two or more substances together"]]),
      ctB("A filter is a fine mesh that catches solid particles. Any mesh can count as a filter.", g5mSep("Filtering", "filter", 0), F("A filter is a fine mesh that catches solid particles; any mesh can count as a filter, not only paper"), [["filter", "a fine mesh that catches solid pieces"]]),
      ctB("A sieve is a type of filter for larger insoluble solids.", g5mSep("A sieve", "sieve", 0), F("A sieve is a type of filter for larger insoluble solids"), [["sieve", "a filter for larger pieces"]])
    ], ctSort("Which method?", "What would you use?", "Filter or sieve", "Evaporate", [["Sand in water", "paper", 0], ["Vegetables in water", "paper", 0], ["Pebbles and sand", "paper", 0], ["Salt dissolved in water", "paper", 1], ["Sugar dissolved in water", "paper", 1], ["Salty seawater", "paper", 1]]), [
      ["What is a mixture?", "Two or more substances that can be physically separated", "One substance on its own|ms", "A kind of filter|ms", "Mixture.", "OAK-RIS"],
      ["What is a filter?", "A fine mesh that catches solid particles", "A kind of liquid|wg", "A heater|wg", "Filter.", "OAK-RIS"],
      ["What is a sieve?", "A type of filter for larger insoluble solids", "A kind of magnet|wg", "A cooler|wg", "Sieve.", "OAK-RIS"],
      ["What can filtering separate from a liquid?", "Insoluble solids", "Dissolved salt|ms", "Dissolved sugar|ms", "Insoluble.", "OAK-RIS"],
      ["What is evaporation?", "A liquid changing to a gas", "A solid changing to a liquid|ms", "A gas changing to a liquid|ms", "Liquid to gas.", "OAK-SSS"],
      ["Which is a mixture?", "Sand in water", "Pure water|ms", "A single pebble|ms", "Two substances.", "OAK-RIS"]
    ]),
    ctLv(2, "observe", "what-gets-caught", [
      ctB("Pour sand and water through a filter. The sand is caught and the water passes through.", g5mSep("Filtering", "filter", 1), F("Insoluble solids can be separated from a liquid by filtering"), [["pass through", "go through the holes"]]),
      ctB("A sieve lets smaller pieces pass and holds back larger ones.", g5mSep("Sieving", "sieve", 1), F("A sieve lets smaller pieces pass and holds back larger ones"), [["hold back", "keep behind"]]),
      ctB("Dissolved salt passes straight through a filter with the water.", g5mSep("Dissolved salt", "filter", 1), F("Salt or sugar dissolved in water cannot be separated by a sieve"), [["dissolved", "mixed in so you cannot see it"]])
    ], ctSort("Caught or passes through?", "What happens in a filter?", "Caught by the filter", "Passes through", [["Sand", "paper", 0], ["Large pieces", "paper", 0], ["Vegetable pieces", "paper", 0], ["Water", "paper", 1], ["Dissolved salt", "paper", 1], ["Dissolved sugar", "paper", 1]]), [
      ["What does a filter catch?", "Insoluble solid pieces", "Dissolved salt|ms", "The water|ms", "Solid pieces.", "OAK-RIS"],
      ["What does a sieve do to smaller pieces?", "Lets them pass", "Holds them back|ms", "Melts them|ms", "Pass.", "OAK-RIS"],
      ["What does a sieve do to larger pieces?", "Holds them back", "Lets them pass|ms", "Dissolves them|ms", "Holds back.", "OAK-RIS"],
      ["What happens to dissolved salt in a filter?", "It passes through with the water", "It is caught|ms", "It turns to sand|ms", "Passes.", "OAK-SSS"],
      ["Can sand in water be separated by a sieve?", "Yes", "No|oc", "Only if hot|oc", "Yes.", "OAK-RIS"],
      ["Can dissolved sugar be separated by a sieve?", "No", "Yes|oc", "Only with large holes|oc", "No.", "OAK-RIS"]
    ]),
    ctLv(3, "apply", "pick-the-method", [
      ctB("Pick the method from what is in the liquid. Small insoluble solids: filter.", g5mSep("Filter", "filter", 0), F("Methods: small insoluble solids by filtering"), [["method", "a way of doing something"]]),
      ctB("Large insoluble solids: sieve.", g5mSep("Sieve", "sieve", 0), F("Methods: large insoluble solids by sieving"), [["large", "big"]]),
      ctB("Soluble solids: evaporate the liquid.", g5mSep("Evaporate", "evaporate", 0), F("Methods: soluble solids by evaporating"), [["soluble", "will dissolve"]])
    ], ctExp("Which method?", "Fill in the missing word.", [
      ["Choose.", [["To remove sand from water we ...", "filter", "evaporate|ms", "melt|ms", "Filter."], ["To get dissolved salt back we ...", "evaporate", "filter|ms", "sieve|ms", "Evaporate."], ["Large vegetable pieces in water can be ...", "sieved", "dissolved|ms", "frozen|ms", "Sieved."], ["Dissolved sugar cannot be removed by ...", "filtering", "evaporating|ms", "heating|ms", "Filtering."]]],
      ["Why.", [["Salt dissolved in water passes through a ...", "filter", "flame|ms", "cloud|ms", "Filter."], ["Insoluble solids are caught by a ...", "filter", "flame|ms", "dish|ms", "Filter."], ["A sieve is a type of ...", "filter", "mixture|ms", "solution|ms", "Filter."], ["The method must suit the ...", "mixture", "weather|wg", "colour of the dish|wg", "Mixture."]]]
    ]), [
      ["Which method separates sand from water?", "Filtering", "Evaporating|ms", "Melting|ms", "Filter.", "OAK-RIS"],
      ["Which method recovers dissolved salt from salt water?", "Evaporating", "Filtering|ms", "Sieving|ms", "Evaporate.", "OAK-SSS"],
      ["Which method separates large vegetable pieces from water?", "Sieving", "Evaporating|ms", "Freezing|ms", "Sieve.", "OAK-RIS"],
      ["Which method does not work for dissolved sugar?", "Filtering", "Evaporating|ms", "Heating|ms", "Passes through.", "OAK-RIS"],
      ["Which solids can be recovered by filtering?", "Small insoluble solids", "Soluble solids|ms", "All solids|oc", "Insoluble.", "OAK-SSS"],
      ["Which solids can be recovered by evaporating?", "Soluble solids", "Insoluble solids|ms", "No solids|ms", "Soluble.", "OAK-SSS"]
    ]),
    ctLv(4, "infer", "predict-the-method", [
      ctB("Look at the mixture first. Is the solid dissolved? If yes, filtering will not work.", g5mBeaker("Dissolved?", "salt", 2), F("Soluble solids cannot be recovered by filtering"), [["predict", "say what will happen"]]),
      ctB("If the solid is insoluble and small, filtering will work.", g5mBeaker("Insoluble", "sand", 2), F("Insoluble solids can be separated from a liquid by filtering"), [["insoluble", "will not dissolve"]]),
      ctB("If the solid is insoluble and large, a sieve will work.", g5mSep("Sieve", "sieve", 1), F("A sieve holds back larger insoluble solids"), [["sieve", "a filter for larger pieces"]])
    ], ctPrd("What will work?", [
      ["Salt is dissolved in water.", g5mBeaker("Mixture", "salt", 2), g5mSep("Evaporate", "evaporate", 1), "What will recover the salt?", "Evaporation", "Filtering", "Sieving", "Dissolved."],
      ["Sand is stirred into water.", g5mBeaker("Mixture", "sand", 2), g5mSep("Filter", "filter", 1), "What will separate it?", "Filtering", "Evaporation only", "Nothing", "Insoluble."],
      ["Big vegetable pieces float in water.", g5mRow("Mixture", [C("pebbles", "Large pieces")]), g5mSep("Sieve", "sieve", 1), "What will separate them?", "A sieve", "Evaporation", "Dissolving", "Large."]
    ]), [
      ["Salt is dissolved in water. What will recover the salt?", "Evaporation", "Filtering|ms", "Sieving|ms", "Evaporate.", "OAK-SSS"],
      ["Sand is mixed in water. What will separate them?", "Filtering", "Evaporating|ms", "Melting|ms", "Filter.", "OAK-RIS"],
      ["Large pieces are in water. What will separate them?", "A sieve", "Evaporating|ms", "Dissolving|ms", "Sieve.", "OAK-RIS"],
      ["What is left in the dish when salty water evaporates?", "The salt", "Sand|ms", "Nothing|fc", "Salt.", "OAK-SSS"],
      ["What passes through the filter paper with sand in water?", "The water", "The sand|ms", "The filter|ms", "Water.", "OAK-RIS"],
      ["What stays on the filter paper?", "The sand", "The water|ms", "Nothing|fc", "Sand.", "OAK-RIS"]
    ]),
    ctLv(5, "evidence", "check-method-claims", [
      ctB("Filtering cannot recover dissolved salt. Check the claim before accepting it.", g5mSep("Filtering", "filter", 0), F("Soluble solids cannot be recovered by filtering"), [["evidence", "facts that show a claim is true or false"]]),
      ctB("Any mesh can count as a filter, not just paper.", g5mSep("Mesh", "sieve", 1), F("Any mesh can count as a filter, not just paper"), [["mesh", "a net of fine holes"]]),
      ctB("Evaporation recovers soluble solids. Evaporation is a liquid changing to a gas.", g5mSep("Evaporation", "evaporate", 1), F("Soluble solids can be recovered by evaporation"), [["recover", "get back"]])
    ], ctClm([
      ["Claim: Lena says filtering separates dissolved salt from water.", "Is Lena right?", "No, dissolved salt passes through", "Yes, a filter catches salt|oc", "Yes, if the paper is thick|oc", "Passes.", "OAK-SSS"],
      ["Claim: Tom says only paper can be a filter.", "Is Tom right?", "No, any mesh can count as a filter", "Yes, only paper|oc", "Yes, paper and cloth only|oc", "Any mesh.", "OAK-RIS"],
      ["Claim: Nia says evaporation can get salt back from salt water.", "Is Nia right?", "Yes, soluble solids are recovered by evaporation", "No, it destroys the salt|oc", "No, only filtering does|oc", "Evaporate.", "OAK-SSS"]
    ]), [
      ["Can filtering recover dissolved salt?", "No", "Yes|oc", "Only with thick paper|oc", "No.", "OAK-SSS"],
      ["Can only paper be a filter?", "No, any mesh can count", "Yes|oc", "Only white paper|oc", "Any mesh.", "OAK-RIS"],
      ["Can evaporation recover a soluble solid?", "Yes", "No|oc", "Only sand|oc", "Yes.", "OAK-SSS"],
      ["Does a sieve hold back larger pieces?", "Yes", "No|oc", "Only dissolved ones|oc", "Yes.", "OAK-RIS"],
      ["Can a sieve separate salt dissolved in water?", "No", "Yes|oc", "Only if shaken|oc", "No.", "OAK-RIS"],
      ["What is the best evidence for a method?", "It separates the mixture in a test", "It sounds good|wg", "Someone said so|wg", "Test.", "OAK-RIS"]
    ]),
    ctLv(6, "compare", "compare-methods", [
      ctB("Filtering and sieving separate insoluble solids from a liquid. They work by size.", g5mRow("By size", [C("sand", "Filter"), C("pebbles", "Sieve")], -1, true), F("A sieve is a type of filter for larger insoluble solids"), [["size", "how big"]]),
      ctB("Evaporating works for soluble solids. The liquid goes and the solid stays.", g5mSep("Evaporating", "evaporate", 1), F("Evaporation separates soluble solids from solutions"), [["stays", "is left behind"]]),
      ctB("Different mixtures need different methods.", g5mRow("Match", [C("sand", "Insoluble: filter"), C("salt", "Soluble: evaporate")], -1, true), F("The methods are evaporating, filtering and sieving, chosen to suit the mixture"), [["match", "choose the right one"]])
    ], ctSort("Which side?", "Which method group?", "Insoluble: filter or sieve", "Soluble: evaporate", [["Sand in water", "paper", 0], ["Vegetables in water", "paper", 0], ["Pebbles in water", "paper", 0], ["Salt in water", "paper", 1], ["Sugar in water", "paper", 1], ["Seawater salt", "paper", 1]]), [
      ["Which method suits insoluble solids?", "Filtering or sieving", "Evaporating|ms", "Freezing|ms", "Filter or sieve.", "OAK-SSS"],
      ["Which method suits soluble solids?", "Evaporating", "Sieving|ms", "Filtering|ms", "Evaporate.", "OAK-SSS"],
      ["What is the difference between a sieve and a filter?", "A sieve is for larger pieces", "A sieve is for dissolved solids|ms", "There is no sieve|ms", "Size.", "OAK-RIS"],
      ["After filtering, where is the sand?", "On the filter", "In the water|ms", "In the air|ms", "On filter.", "OAK-RIS"],
      ["After evaporating, where is the salt?", "In the dish", "In the vapour|ms", "In the filter|ms", "In dish.", "OAK-SSS"],
      ["Which two methods work on insoluble solids?", "Filtering and sieving", "Evaporating and dissolving|ms", "Melting and freezing|ms", "Filter, sieve.", "OAK-SSS"]
    ]),
    ctLv(7, "classify", "sort-the-mixtures", [
      ctB("Is the solid dissolved? Dissolved: evaporate. Not dissolved: filter or sieve.", tpChain(["Dissolved?", "Yes: evaporate", "No: filter or sieve"]), F("Soluble solids by evaporating; insoluble solids by filtering or sieving"), [["classify", "put in a group"]]),
      ctB("For insoluble solids, large pieces: sieve. Small pieces: filter.", tpChain(["Insoluble", "Large: sieve", "Small: filter"]), F("Small insoluble solids by filtering; large insoluble solids by sieving"), [["small", "tiny"]]),
      ctB("Use the clue to pick the method.", g5mRow("Clue", [C("salt", "Clear liquid"), C("sand", "Cloudy liquid")]), F("Solutions are clear; insoluble solids make a liquid cloudy"), [["clue", "a fact that helps"]])
    ], ctPrd("Pick the method", [
      ["A clear salt solution.", g5mBeaker("Clue", "salt", 2), g5mSep("Method", "evaporate", 1), "Which method?", "Evaporate", "Sieve", "Filter", "Dissolved."],
      ["Sand settles in water.", g5mBeaker("Clue", "sand", 2), g5mSep("Method", "filter", 1), "Which method?", "Filter", "Evaporate", "Dissolve", "Insoluble."],
      ["Large stones in water.", g5mRow("Clue", [C("pebbles", "Stones")]), g5mSep("Method", "sieve", 1), "Which method?", "Sieve", "Evaporate", "Dissolve", "Large."]
    ]), [
      ["A clear salt solution. Which method gets the salt?", "Evaporate", "Sieve|ms", "Filter|ms", "Dissolved.", "OAK-SSS"],
      ["Sand settles in water. Which method?", "Filter", "Evaporate|ms", "Freeze|ms", "Insoluble.", "OAK-RIS"],
      ["Large stones in water. Which method?", "Sieve", "Evaporate|ms", "Dissolve|ms", "Large.", "OAK-RIS"],
      ["Which is a clear solution?", "Salt dissolved in water", "Sand in water|ms", "Stones in water|ms", "Clear.", "OAK-SSS"],
      ["Which mixture can a sieve help with?", "Vegetables in water", "Dissolved sugar|ms", "Dissolved salt|ms", "Large.", "OAK-RIS"],
      ["Which mixture cannot be separated by a sieve?", "Salt dissolved in water", "Sand in water|ms", "Vegetables in water|ms", "Dissolved.", "OAK-RIS"]
    ]),
    ctLv(8, "explain", "why-it-works", [
      ctB("A filter works because the holes let the liquid through but catch solid pieces.", g5mSep("Filter", "filter", 1), F("A filter is a fine mesh that catches solid particles"), [["catch", "hold back"]]),
      ctB("Dissolved salt is broken into pieces too small to catch, so it passes through. Evaporation works instead.", g5mSep("Evaporate", "evaporate", 1), F("Soluble solids cannot be recovered by filtering but can be recovered by evaporation"), [["explain", "say why"]]),
      ctB("Evaporation turns the water into water vapour. The salt cannot evaporate, so it is left behind.", tpChain(["Heat", "Water evaporates", "Salt left"]), F("Evaporation is a liquid changing to a gas or water vapour"), [["vapour", "water as a gas"]])
    ], ctExp("Explain it", "Fill in the missing word.", [
      ["Filter.", [["A filter lets the liquid ...", "through", "burn|ms", "freeze|ms", "Through."], ["A filter catches the ... pieces", "solid", "liquid|ms", "gas|ms", "Solid."], ["A sieve holds back ... pieces", "larger", "smaller|ms", "dissolved|ms", "Larger."], ["Dissolved salt passes through because it is too ...", "small", "large|ms", "heavy|ms", "Small."]]],
      ["Evaporate.", [["Evaporation changes liquid to ...", "gas", "solid|ms", "powder|ms", "Gas."], ["Water changes to water ...", "vapour", "salt|ms", "sand|ms", "Vapour."], ["The salt is left ...", "behind", "in the air|ms", "dissolved|ms", "Behind."], ["So evaporation recovers a ... solid", "soluble", "insoluble|ms", "large|ms", "Soluble."]]]
    ]), [
      ["Why does a filter catch sand?", "The pieces are too large to pass through", "The sand dissolves|fc", "The sand evaporates|fc", "Too large.", "OAK-RIS"],
      ["Why does dissolved salt pass through a filter?", "It is in pieces too small to catch", "It is too large|ms", "It is a gas|ms", "Too small.", "OAK-SSS"],
      ["What happens to the water when salt water evaporates?", "It becomes water vapour", "It becomes salt|fc", "It turns to sand|fc", "Vapour.", "OAK-SSS"],
      ["Why is the salt left behind?", "Only the water evaporates", "The salt is destroyed|fc", "The salt turns to gas|fc", "Left.", "OAK-SSS"],
      ["What does a sieve do with smaller pieces?", "Lets them pass", "Holds them back|ms", "Dissolves them|ms", "Pass.", "OAK-RIS"],
      ["What type of change is evaporation?", "A change of state", "A dissolving|ms", "A sieving|ms", "State.", "OAK-REV"]
    ]),
    ctLv(9, "order", "steps-in-order", [
      ctB("Filtering in order: set up the filter, pour the mixture, solid is caught, liquid passes through.", tpChain(["Set up", "Pour", "Solid caught", "Liquid through"]), F("Insoluble solids can be separated from a liquid by filtering"), [["order", "one after another"]]),
      ctB("Evaporating in order: solution, heat, water evaporates, salt left.", tpChain(["Solution", "Heat", "Evaporates", "Salt left"]), F("Soluble solids are recovered by evaporation"), [["heat", "make hotter"]]),
      ctB("Getting drinking water from seawater in order: heat, water evaporates, vapour cools, vapour condenses.", tpChain(["Heat", "Evaporates", "Cool", "Condenses"]), F("Heat the solution so water evaporates, then cool the vapour so it condenses"), [["condense", "change from gas to liquid"]])
    ], ctPrd("What comes next?", [
      ["The mixture is poured onto the filter.", tpChain(["Pour", "?"]), tpChain(["Pour", "Solid caught"]), "What happens next?", "The solid is caught", "The solid evaporates", "The solid dissolves", "Caught."],
      ["The salt solution is heated.", tpChain(["Heat", "?"]), tpChain(["Heat", "Water evaporates"]), "What happens next?", "The water evaporates", "The salt vanishes", "The salt melts", "Evaporates."],
      ["The water vapour is cooled.", tpChain(["Cool", "?"]), tpChain(["Cool", "Condenses"]), "What happens next?", "It condenses to liquid water", "It becomes salt", "It becomes sand", "Condenses."]
    ]), [
      ["What comes first in filtering?", "Set up the filter", "Liquid passes through|td", "The solid is caught|td", "First.", "OAK-RIS"],
      ["What comes after the mixture is poured?", "The solid is caught", "Set up the filter|td", "Nothing happens|fc", "Caught.", "OAK-RIS"],
      ["What comes before the water evaporates?", "Heat the solution", "The salt is left|td", "The vapour condenses|td", "Heat.", "OAK-SEA"],
      ["What comes last in getting water from seawater?", "The vapour condenses", "Heat the solution|td", "The water evaporates|td", "Last.", "OAK-SEA"],
      ["What is the vapour cooled to do?", "Condense to liquid water", "Become salt|ms", "Become sand|ms", "Condense.", "OAK-SEA"],
      ["Which comes first, evaporation or condensation, when removing salt?", "Evaporation", "Condensation|td", "Neither|td", "Evaporate first.", "OAK-SEA"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says filtering gets salt back from salt water. It does not.", g5mSep("Filtering", "filter", 0), F("Soluble solids cannot be recovered by filtering"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says seawater is safe to drink. It is not. Drinking salt water can make us ill.", g5mRow("Seawater", [C("salt", "Salty water", "not safe")]), F("Seawater is not safe to drink and drinking salt water can make us ill"), [["safe", "not harmful"]]),
      ctB("Someone says condensation is a liquid changing to a gas. That is evaporation.", tpChain(["Evaporation", "liquid to gas", "Condensation", "gas to liquid"]), F("Condensation reverses evaporation"), [["reverse", "go back"]])
    ], ctClm([
      ["Fix it: Filtering gets salt back from salt water.", "What is wrong?", "Evaporation does, filtering does not", "Nothing is wrong|fc", "Sieving does|oc", "Evaporate.", "OAK-SSS"],
      ["Fix it: Seawater is safe to drink.", "What is wrong?", "It is not safe, drinking it can make us ill", "Nothing is wrong|fc", "It is safe if cold|oc", "Not safe.", "OAK-SEA"],
      ["Fix it: Condensation is a liquid changing to a gas.", "What is wrong?", "That is evaporation, condensation is gas to liquid", "Nothing is wrong|fc", "It is solid to gas|oc", "Reverse.", "OAK-SEA"]
    ]), [
      ["Filtering is the best way to get salt from salt water. What is wrong?", "Evaporation is, as salt passes through a filter", "Nothing is wrong|fc", "Sieving is best|oc", "Evaporate.", "OAK-SSS"],
      ["Only paper can be a filter. What is wrong?", "Any mesh can count as a filter", "Nothing is wrong|fc", "Only cloth can|oc", "Any mesh.", "OAK-RIS"],
      ["A sieve holds back smaller pieces. What is wrong?", "It holds back larger pieces", "Nothing is wrong|fc", "It holds back gas|oc", "Larger.", "OAK-RIS"],
      ["Evaporation destroys the salt. What is wrong?", "The salt is left behind", "Nothing is wrong|fc", "It becomes water|oc", "Left.", "OAK-SSS"],
      ["Mixtures cannot be separated. What is wrong?", "They can be physically separated", "Nothing is wrong|fc", "Only liquids can|oc", "Separated.", "OAK-RIS"],
      ["Desalination adds salt to seawater. What is wrong?", "It removes salt from seawater", "Nothing is wrong|fc", "It adds water|oc", "Removes.", "OAK-SEA"]
    ]),
    ctLv(11, "calculate", "count-the-results", [
      ctB("Count the pieces caught. 8 pieces are poured and 5 are caught. 8 minus 5 leaves 3 passing through.", tpChain(["8 - 5", "= 3"]), F("A filter catches solid particles and lets others pass. " + NOTE), [["difference", "how many more or fewer"]]),
      ctB("Add two filters. One catches 4 and a second catches 3. 4 plus 3 is 7 caught.", tpChain(["4 + 3", "= 7"]), F("Insoluble solids are caught by filtering. " + NOTE), [["total", "all together"]]),
      ctB("Share out. 12 samples shared by 3 groups is 4 each.", tpChain(["12 / 3", "= 4"]), F("Practice numbers for sharing samples. " + NOTE), [["share", "split equally"]])
    ], ctPrd("Count it", [
      ["Eight pieces are poured and five are caught.", tpChain(["8", "- 5", "?"]), tpChain(["8 - 5", "= 3"]), "How many passed through?", "3", "13", "5", "8 minus 5."],
      ["One filter catches 4 and another catches 3.", tpChain(["4", "+ 3", "?"]), tpChain(["4 + 3", "= 7"]), "How many caught in all?", "7", "1", "12", "4 plus 3."],
      ["Twelve samples are shared by 3 groups.", tpChain(["12", "/ 3", "?"]), tpChain(["12 / 3", "= 4"]), "How many each?", "4", "36", "9", "12 divided by 3."]
    ]), [
      ["Eight pieces are poured and five are caught. How many pass through?", "3", "13|cs", "5|cs", "8 - 5.", "OAK-RIS"],
      ["One filter catches 4 and another catches 3. How many caught?", "7", "1|cs", "12|cs", "4 + 3.", "OAK-RIS"],
      ["Twelve samples are shared by 3 groups. How many each?", "4", "36|cs", "9|cs", "12 / 3.", "OAK-RIS"],
      ["A sieve holds back 6 of 10 pieces. How many pass?", "4", "16|cs", "6|cs", "10 - 6.", "OAK-RIS"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-RIS"],
      ["What do filters catch?", "Insoluble solid pieces", "Dissolved salt|ms", "The liquid|ms", "Solids.", "OAK-RIS"]
    ]),
    ctLv(12, "joined up", "separating-all-together", [
      ctB("A mixture can be physically separated. The method depends on what is mixed.", g5mRow("Match", [C("sand", "Filter"), C("pebbles", "Sieve"), C("salt", "Evaporate")]), F("A mixture contains two or more substances that can be physically separated"), [["method", "a way of doing something"]]),
      ctB("Insoluble solids: filter or sieve. Soluble solids: evaporate.", tpChain(["Insoluble", "Filter or sieve", "Soluble", "Evaporate"]), F("Soluble solids by evaporating, small insoluble solids by filtering, large insoluble solids by sieving"), [["insoluble", "will not dissolve"]]),
      ctB("To remove salt from seawater, heat so the water evaporates then cool the vapour so it condenses.", g5mSep("Seawater still", "still", 1), F("Heat the salt solution so the water evaporates leaving the salt, then cool the vapour so it condenses"), [["desalination", "removing salt from seawater"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Methods.", [["A sieve is a type of ...", "filter", "heater|ms", "solution|ms", "Filter."], ["Soluble solids are recovered by ...", "evaporation", "filtering|ms", "sieving|ms", "Evaporation."], ["Insoluble solids are caught by a ...", "filter", "flame|ms", "cloud|ms", "Filter."], ["Seawater is not safe to ...", "drink", "see|ms", "touch|ms", "Drink."]]],
      ["Seawater.", [["Desalination removes ... from seawater", "salt", "sand|ms", "air|ms", "Salt."], ["The water is heated so it ...", "evaporates", "freezes|ms", "dissolves|ms", "Evaporates."], ["The vapour is cooled so it ...", "condenses", "evaporates|ms", "melts|ms", "Condenses."], ["Condensation reverses ...", "evaporation", "melting|ms", "dissolving|ms", "Evaporation."]]]
    ]), [
      ["Which separates sand from water?", "Filtering", "Evaporating|ms", "Melting|ms", "Filter.", "OAK-RIS"],
      ["Which recovers dissolved salt?", "Evaporating", "Filtering|ms", "Sieving|ms", "Evaporate.", "OAK-SSS"],
      ["What is desalination?", "Removing salt from seawater", "Adding salt to water|ms", "Filtering sand|ms", "Remove.", "OAK-SEA"],
      ["What happens to the vapour when cooled?", "It condenses to liquid water", "It becomes salt|fc", "It becomes sand|fc", "Condense.", "OAK-SEA"],
      ["Is seawater safe to drink?", "No", "Yes|oc", "Yes, when cold|oc", "Not safe.", "OAK-SEA"],
      ["Is separating a mixture physical?", "Yes", "No|oc", "Only sieving is|oc", "Physical.", "OAK-MRC"]
    ])
  ]);
})();
