// Science Year 5: Dissolving (Oak National Academy, Properties, changes and separating materials). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/properties-changes-and-separating-materials/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-SIN", "Soluble and insoluble (Year 5): some solids dissolve in liquids to form a solution; solutions are always clear, though they may or may not have a colour; a dissolved solid breaks into pieces too small and too spread out to see but it is still there; a substance that dissolves is soluble and one that does not is insoluble; dissolving is not the same as melting; pupils should say dissolve rather than disappear or melted", BASE + "soluble-and-insoluble"),
    S("OAK-SSS", "Separating soluble solids from solutions (Year 5): a soluble solid dissolves in a liquid to make a solution; a solution is a mixture of a liquid with a dissolved solid or gas; soluble solids cannot be recovered by filtering but can be recovered by evaporation; evaporation is when a liquid changes to a gas; pupils may think a dissolved solid stops existing and turns into water; salt and sugar are soluble", BASE + "separating-soluble-solids-from-solutions"),
    S("OAK-RIS", "Recovering insoluble solids (Year 5): some solids do not dissolve in liquids and are insoluble; sand in water can be separated with a sieve or filter but salt or sugar dissolved in water cannot; a filter separates insoluble solids from liquids", BASE + "recovering-insoluble-solids"),
    S("OAK-MRC", "More reversible changes (Year 5): a reversible change can be undone or returned to its original state; a mixture contains two or more substances that can be physically separated; stirring sand in water makes a mixture; making a mixture is reversible; dissolving is reversible because evaporation recovers the soluble solid from the solution", BASE + "more-reversible-changes")
  ];

  g5Topic("sci5-dissolving", "mat5", "Properties and changes of materials", "Dissolving", SRC, [
    ctLv(1, "recognise", "name-the-words", [
      ctB("Some solids dissolve in a liquid. They mix in so completely that you cannot see them.", g5mBeaker("Sugar dissolving", "sugar", 1), F("Dissolve means a solid mixes so completely with a liquid that it cannot be seen"), [["dissolve", "mix so completely you cannot see the solid"]]),
      ctB("A substance that dissolves is soluble. A substance that does not dissolve is insoluble.", g5mRow("Soluble or not", [C("sugar", "Sugar", "soluble"), C("sand", "Sand", "insoluble")], -1, true), F("A substance that dissolves in a liquid is soluble; one that does not dissolve is insoluble"), [["soluble", "will dissolve"], ["insoluble", "will not dissolve"]]),
      ctB("When a solid dissolves in a liquid the mixture is called a solution.", g5mBeaker("A solution", "sugar", 2), F("Some solids dissolve in liquids to form a solution"), [["solution", "a liquid with a solid dissolved in it"]])
    ], ctSort("Soluble or insoluble?", "Does it dissolve in water?", "Soluble", "Insoluble", [["Sugar", "paper", 0], ["Salt", "paper", 0], ["Salt and sugar together", "paper", 0], ["Sand", "paper", 1], ["Sand in water", "paper", 1], ["Large stones", "paper", 1]]), [
      ["What does dissolve mean?", "A solid mixes so completely with a liquid that it cannot be seen", "A solid turns into a gas|wg", "A solid melts in the heat|wg", "Mixes in completely.", "OAK-SIN"],
      ["What do we call a substance that dissolves?", "Soluble", "Insoluble|ms", "Opaque|ms", "Soluble.", "OAK-SIN"],
      ["What do we call a substance that does not dissolve?", "Insoluble", "Soluble|ms", "Transparent|ms", "Insoluble.", "OAK-SIN"],
      ["What is a solid dissolved in a liquid called?", "A solution", "A filter|wg", "A sieve|wg", "Solution.", "OAK-SSS"],
      ["Which is soluble?", "Sugar", "Sand|ms", "Pebbles|ms", "Sugar.", "OAK-SSS"],
      ["Which is insoluble?", "Sand", "Salt|ms", "Sugar|ms", "Sand.", "OAK-RIS"]
    ]),
    ctLv(2, "observe", "what-a-solution-looks-like", [
      ctB("Stir sugar into water. The grains seem to go. The water becomes a clear solution.", g5mBeaker("Stirring", "sugar", 1), F("A dissolved solid breaks into pieces too small and too spread out to see"), [["stir", "move round and round"]]),
      ctB("A solution is always clear. It may or may not have a colour.", g5mBeaker("Clear", "salt", 2), F("Solutions are always clear, though they may or may not have a colour"), [["clear", "you can see through it"]]),
      ctB("Stir sand into water. The water goes cloudy then the sand settles. Sand does not dissolve.", g5mBeaker("Sand settles", "sand", 2), F("Some solids do not dissolve in liquids; these are insoluble"), [["settle", "sink to the bottom"]])
    ], ctSort("Solution or not?", "What do you see?", "Clear solution", "Not a solution", [["Salt stirred into water", "paper", 0], ["Sugar stirred into water", "paper", 0], ["Clear, may have colour", "paper", 0], ["Sand stirred into water", "paper", 1], ["Pebbles in water", "paper", 1], ["Sand settles at the bottom", "paper", 1]]), [
      ["Are solutions always clear?", "Yes, though they may have a colour", "No, they are always cloudy|oc", "Only if they are cold|oc", "Always clear.", "OAK-SIN"],
      ["What happens to sand stirred into water?", "It does not dissolve", "It dissolves completely|ms", "It melts|ms", "Insoluble.", "OAK-RIS"],
      ["What happens to sugar stirred into water?", "It dissolves", "It stays as grains|ms", "It melts|ms", "Dissolves.", "OAK-SSS"],
      ["Can a solution have a colour?", "Yes, it may or may not", "No, never|oc", "Only blue|oc", "May.", "OAK-SIN"],
      ["Why can we not see dissolved sugar?", "The pieces are too small and too spread out", "The sugar has gone for ever|fc", "The sugar has melted|fc", "Too small.", "OAK-SIN"],
      ["Which word should we use for sugar in water?", "Dissolve", "Disappear|wg", "Melt|wg", "Dissolve.", "OAK-SIN"]
    ]),
    ctLv(3, "apply", "dissolve-or-not", [
      ctB("Salt and sugar are soluble. They dissolve in water.", g5mRow("Soluble", [C("salt", "Salt"), C("sugar", "Sugar")]), F("Salt and sugar are soluble"), [["soluble", "will dissolve"]]),
      ctB("Sand is insoluble. It does not dissolve in water.", g5mRow("Insoluble", [C("sand", "Sand")]), F("Sand in water does not dissolve"), [["insoluble", "will not dissolve"]]),
      ctB("To say it right, use the word dissolve, not disappear or melted.", g5mRow("Words", [C("sugar", "Dissolves")]), F("Encourage pupils to say dissolve rather than disappear or melted"), [["accurate", "exactly right"]])
    ], ctExp("Dissolve or not?", "Fill in the missing word.", [
      ["Will it?", [["Salt in water ...", "dissolves", "stays as grains|ms", "melts|ms", "Dissolves."], ["Sand in water does not ...", "dissolve", "sink|ms", "float|ms", "Insoluble."], ["Sugar is ... in water", "soluble", "insoluble|ms", "solid only|wg", "Soluble."], ["Sand is ... in water", "insoluble", "soluble|ms", "invisible|wg", "Insoluble."]]],
      ["Say it right.", [["Sugar in water does not melt, it ...", "dissolves", "evaporates|ms", "freezes|ms", "Dissolves."], ["The mixture of salt and water is a ...", "solution", "filter|wg", "sieve|wg", "Solution."], ["A solution is always ...", "clear", "cloudy|ms", "solid|ms", "Clear."], ["A substance that does not dissolve is ...", "insoluble", "soluble|ms", "clear|ms", "Insoluble."]]]
    ]), [
      ["Salt is stirred into water. What happens?", "It dissolves", "It stays as grains|ms", "It turns to sand|ms", "Dissolves.", "OAK-SSS"],
      ["Sand is stirred into water. What happens?", "It does not dissolve", "It dissolves|ms", "It turns clear|ms", "Insoluble.", "OAK-RIS"],
      ["Which word should you use, melted or dissolved, for sugar in water?", "Dissolved", "Melted|ms", "Vanished|ms", "Dissolved.", "OAK-SIN"],
      ["Which of these is soluble?", "Salt", "Sand|ms", "Gravel|ms", "Salt.", "OAK-SSS"],
      ["Which of these is insoluble?", "Sand", "Sugar|ms", "Salt|ms", "Sand.", "OAK-RIS"],
      ["What do we call water with sugar dissolved in it?", "A solution", "A sieve|wg", "A filter|wg", "Solution.", "OAK-SSS"]
    ]),
    ctLv(4, "infer", "what-happens-to-the-solid", [
      ctB("When a solid dissolves it breaks into pieces too small to see but it is still there.", g5mBeaker("Still there", "salt", 2), F("A dissolved solid is broken down into pieces too small to see, but it is still there"), [["still there", "it has not gone"]]),
      ctB("So a dissolved solid has not stopped existing. It has not turned into water.", g5mBeaker("Not water", "sugar", 2), F("Pupils may think a dissolved solid stops existing and turns into water, but it does not"), [["exist", "to be"]]),
      ctB("That means we can get the dissolved solid back.", tpChain(["Dissolve", "Still there", "Get it back"]), F("Soluble solids can be recovered from a liquid by evaporation"), [["recover", "get back"]])
    ], ctPrd("Where did it go?", [
      ["Salt dissolves in water and you cannot see it.", g5mBeaker("Salt dissolved", "salt", 2), g5mBeaker("Still there", "salt", 2), "Where is the salt?", "Still there in tiny pieces", "Gone for ever", "Turned into water", "Too small to see."],
      ["Sugar dissolves in water.", g5mBeaker("Sugar dissolved", "sugar", 2), g5mBeaker("Still there", "sugar", 2), "Has the sugar stopped existing?", "No, it is still there", "Yes", "It became water", "Still there."],
      ["Salty water is left in a warm place until the water has gone.", g5mSep("Left to dry", "evaporate", 0), g5mSep("Salt left", "evaporate", 1), "What is left behind?", "The salt", "Nothing", "Sand", "Salt remains."]
    ]), [
      ["Salt dissolves in water. Where is the salt?", "Still there in pieces too small to see", "Gone for ever|fc", "Turned into water|fc", "Still there.", "OAK-SIN"],
      ["Has dissolved sugar stopped existing?", "No", "Yes|fc", "Only if it is stirred|fc", "No.", "OAK-SSS"],
      ["Why can we not see dissolved salt?", "The pieces are too small and too spread out", "It has turned into water|fc", "It has melted|fc", "Too small.", "OAK-SIN"],
      ["Salty water dries out. What is left?", "Salt", "Sand|ms", "Nothing|fc", "Salt.", "OAK-SSS"],
      ["Does dissolving make a new liquid from the solid?", "No, the solid is still there", "Yes, it becomes water|fc", "Yes, it becomes air|fc", "Still there.", "OAK-SSS"],
      ["Can a dissolved solid be got back?", "Yes, by evaporation", "No, never|fc", "Only by filtering|ms", "Evaporate.", "OAK-MRC"]
    ]),
    ctLv(5, "evidence", "check-dissolving-claims", [
      ctB("Dissolving is not the same as melting. Melting is when a solid changes to a liquid.", g5mRow("Two changes", [C("sugar", "Dissolving"), C("glass", "Melting")], -1, true), F("A common misconception is that dissolving is the same as melting"), [["melt", "change from a solid to a liquid"]]),
      ctB("Filtering cannot remove dissolved salt from water. The salt is too small.", g5mSep("Filtering", "filter", 0), F("Soluble solids cannot be recovered by filtering"), [["filter", "pour through a fine mesh"]]),
      ctB("A solution is always clear. Cloudy water is not a solution.", g5mBeaker("Clear or not", "sand", 1), F("Solutions are always clear, though they may or may not have a colour"), [["evidence", "facts that show a claim is true or false"]])
    ], ctClm([
      ["Claim: Dev says sugar melts in water.", "Is Dev right?", "No, sugar dissolves in water", "Yes, melting is dissolving|oc", "Yes, in warm water only|oc", "Dissolve not melt.", "OAK-SIN"],
      ["Claim: Iris says you can filter salt out of salty water.", "Is Iris right?", "No, soluble solids cannot be recovered by filtering", "Yes, with filter paper|oc", "Yes, with a sieve|oc", "Too small.", "OAK-SSS"],
      ["Claim: Max says a solution can be cloudy.", "Is Max right?", "No, solutions are always clear", "Yes, always cloudy|oc", "Yes, when it is cold|oc", "Always clear.", "OAK-SIN"]
    ]), [
      ["Is dissolving the same as melting?", "No", "Yes|oc", "Yes, in water|oc", "Different.", "OAK-SIN"],
      ["Can filtering remove dissolved salt from water?", "No", "Yes|oc", "Yes, with a sieve|oc", "No.", "OAK-SSS"],
      ["Is a solution always clear?", "Yes", "No, always cloudy|oc", "Only when hot|oc", "Clear.", "OAK-SIN"],
      ["What is melting?", "A solid changing to a liquid", "A solid mixing into a liquid|ms", "A liquid changing to a gas|ms", "Solid to liquid.", "OAK-MRC"],
      ["Does dissolved sugar disappear for ever?", "No, it is still there", "Yes|fc", "Yes, it becomes water|fc", "Still there.", "OAK-SSS"],
      ["Which word is better than disappear?", "Dissolve", "Vanish|wg", "Melt|wg", "Dissolve.", "OAK-SIN"]
    ]),
    ctLv(6, "compare", "dissolving-or-mixing", [
      ctB("A mixture has two or more substances that can be physically separated.", g5mBeaker("A mixture", "sand", 1), F("A mixture contains two or more substances that can be physically separated"), [["mixture", "two or more substances together"]]),
      ctB("Stirring sand in water makes a mixture. Stirring sugar in water makes a solution.", g5mRow("Compare", [C("sand", "Sand and water", "mixture"), C("sugar", "Sugar and water", "solution")], -1, true), F("Stirring sand in water makes a mixture; a solution is a mixture of a liquid with a dissolved solid"), [["compare", "say how things are alike and different"]]),
      ctB("Both are reversible. A reversible change can be undone.", g5mRow("Reversible", [C("sand", "Mixture"), C("sugar", "Solution")], -1, true), F("A reversible change can be undone or returned to its original state; making a mixture is reversible"), [["reversible", "can be undone"]])
    ], ctSort("Dissolves or not?", "What happens when stirred in water?", "Dissolves to a solution", "Stays as a solid", [["Salt", "paper", 0], ["Sugar", "paper", 0], ["Soluble solid", "paper", 0], ["Sand", "paper", 1], ["Insoluble solid", "paper", 1], ["Large stones", "paper", 1]]), [
      ["What is a mixture?", "Two or more substances that can be physically separated", "A solid that melts|ms", "A kind of filter|ms", "Mixture.", "OAK-MRC"],
      ["What does stirring sand in water make?", "A mixture", "A solution|ms", "A gas|ms", "Mixture.", "OAK-MRC"],
      ["What does stirring sugar in water make?", "A solution", "A filter|ms", "A sieve|ms", "Solution.", "OAK-SSS"],
      ["Is making a mixture reversible?", "Yes", "No|oc", "Only with heat|oc", "Reversible.", "OAK-MRC"],
      ["What does reversible mean?", "Can be undone or changed back", "Cannot be changed|ms", "Very fast|wg", "Undo.", "OAK-MRC"],
      ["Is a solution also a mixture?", "Yes, a liquid with a dissolved solid", "No, never|oc", "Only if cloudy|oc", "Yes.", "OAK-SSS"]
    ]),
    ctLv(7, "classify", "which-group", [
      ctB("Soluble solids dissolve and give a clear solution.", g5mRow("Soluble", [C("salt", "Salt"), C("sugar", "Sugar")]), F("Salt and sugar are soluble"), [["soluble", "will dissolve"]]),
      ctB("Insoluble solids stay as solids and settle or float.", g5mRow("Insoluble", [C("sand", "Sand"), C("pebbles", "Pebbles")]), F("A solid that does not dissolve is insoluble"), [["settle", "sink to the bottom"]]),
      ctB("Use the clue to place a substance. Clear and still there means a solution.", g5mBeaker("Clue", "salt", 2), F("Solutions are always clear, though they may or may not have a colour"), [["clue", "a fact that helps you decide"]])
    ], ctPrd("Which group?", [
      ["A white powder is stirred into water and the water stays clear.", g5mBeaker("Clue", "salt", 1), g5mBeaker("Result", "salt", 2), "What kind of substance?", "Soluble", "Insoluble", "Magnetic", "Clear."],
      ["A brown powder is stirred into water, goes cloudy and then settles.", g5mBeaker("Clue", "sand", 1), g5mBeaker("Result", "sand", 2), "What kind of substance?", "Insoluble", "Soluble", "Transparent", "Settles."],
      ["Water with a dissolved solid has a pale blue colour but is clear.", g5mBeaker("Clue", "sugar", 2), g5mBeaker("Result", "sugar", 2), "Is it a solution?", "Yes", "No", "Only in the dark", "Clear."]
    ]), [
      ["A powder is stirred into water and the water stays clear. What is it?", "Soluble", "Insoluble|ms", "Magnetic|ms", "Clear.", "OAK-SIN"],
      ["A powder is stirred into water and settles at the bottom. What is it?", "Insoluble", "Soluble|ms", "Transparent|ms", "Settles.", "OAK-RIS"],
      ["Clear blue water with a dissolved solid. Is it a solution?", "Yes", "No, it is coloured|oc", "No, never|oc", "May have colour.", "OAK-SIN"],
      ["Which is a solution?", "Salt dissolved in water", "Sand in water|ms", "Pebbles in water|ms", "Salt solution.", "OAK-SSS"],
      ["Which is a mixture that is not a solution?", "Sand in water", "Salt in water|ms", "Sugar in water|ms", "Sand mixture.", "OAK-MRC"],
      ["Which of these dissolves in water?", "Sugar", "Sand|ms", "Gravel|ms", "Sugar.", "OAK-SSS"]
    ]),
    ctLv(8, "explain", "get-the-solid-back", [
      ctB("Dissolving is reversible. We can get the solid back.", tpChain(["Dissolve", "Evaporate", "Solid back"]), F("Dissolving is a reversible process; evaporation can recover soluble solids from solutions"), [["recover", "get back"]]),
      ctB("Heat the solution. The water evaporates into water vapour. The salt is left behind.", g5mSep("Evaporating", "evaporate", 1), F("Soluble solids can be recovered from a liquid by evaporation"), [["evaporation", "a liquid changing to a gas"]]),
      ctB("Evaporation is when a liquid changes to a gas. Condensation reverses evaporation.", tpChain(["Evaporation", "liquid to gas", "Condensation", "gas to liquid"]), F("Evaporation is when a liquid changes to a gas; condensation reverses evaporation"), [["condensation", "gas changing to liquid"]])
    ], ctExp("Get it back", "Fill in the missing word.", [
      ["The steps.", [["To get dissolved salt back we use ...", "evaporation", "filtering|ms", "sieving|ms", "Evaporate."], ["Evaporation turns a liquid into a ...", "gas", "solid|ms", "solution|ms", "Gas."], ["The salt is left ... when the water evaporates", "behind", "dissolved|ms", "in the air|ms", "Behind."], ["So dissolving is ...", "reversible", "not possible|ms", "a mistake|wg", "Reversible."]]],
      ["Reverse it.", [["Condensation reverses ...", "evaporation", "melting|ms", "dissolving|ms", "Evaporation."], ["Evaporation changes liquid to ...", "gas", "solid|ms", "powder|ms", "Gas."], ["Condensation changes gas to ...", "liquid", "solid|ms", "dust|ms", "Liquid."], ["A reversible change can be ...", "undone", "forgotten|wg", "doubled|wg", "Undone."]]]
    ]), [
      ["How can dissolved salt be recovered from salty water?", "By evaporation", "By filtering|ms", "By sieving|ms", "Evaporate.", "OAK-SSS"],
      ["What is evaporation?", "A liquid changing to a gas", "A solid changing to a liquid|ms", "A gas changing to a liquid|ms", "Liquid to gas.", "OAK-SSS"],
      ["What is left when the water evaporates from salty water?", "The salt", "Sand|ms", "Nothing|fc", "Salt.", "OAK-SSS"],
      ["Is dissolving reversible?", "Yes", "No|oc", "Only for sand|oc", "Yes.", "OAK-MRC"],
      ["What reverses evaporation?", "Condensation", "Melting|ms", "Freezing|ms", "Condensation.", "OAK-MRC"],
      ["Why can filtering not recover dissolved salt?", "The salt is dissolved, so it passes through", "The salt is too big|ms", "The salt is a gas|ms", "Passes through.", "OAK-SSS"]
    ]),
    ctLv(9, "order", "steps-in-order", [
      ctB("Dissolving in order: add the solid, stir, it breaks into tiny pieces, a clear solution.", tpChain(["Add solid", "Stir", "Tiny pieces", "Solution"]), F("A dissolved solid is broken down into pieces too small to see, but it is still there"), [["in order", "one after another"]]),
      ctB("Getting salt back in order: heat the solution, water evaporates, salt is left.", tpChain(["Solution", "Heat", "Water evaporates", "Salt left"]), F("Soluble solids can be recovered from a liquid by evaporation"), [["heat", "make hotter"]]),
      ctB("Testing a solid in order: add it to water, stir, look, record.", tpChain(["Add", "Stir", "Look", "Record"]), F("Scientists test materials to investigate their properties"), [["record", "write down"]])
    ], ctPrd("Which step is next?", [
      ["Sugar has been added to water.", tpChain(["Add solid", "?"]), tpChain(["Add solid", "Stir"]), "What comes next?", "Stir", "Filter", "Evaporate", "Stir next."],
      ["The salt solution is heating.", tpChain(["Heat", "?"]), tpChain(["Heat", "Water evaporates"]), "What happens next?", "Water evaporates", "The salt vanishes", "The salt melts", "Evaporates."],
      ["The water has evaporated.", tpChain(["Water gone", "?"]), tpChain(["Water gone", "Salt left"]), "What is left?", "The salt", "Nothing", "Sand", "Salt."]
    ]), [
      ["What comes first when making a solution?", "Add the solid to the liquid", "A clear solution forms|td", "Evaporate the liquid|td", "Add first.", "OAK-SIN"],
      ["What comes straight after adding sugar to water?", "Stir", "Evaporate|td", "Filter|td", "Stir.", "OAK-SIN"],
      ["What comes last when getting salt back?", "The salt is left behind", "Heat the solution|td", "Add the salt|td", "Last.", "OAK-SSS"],
      ["What comes straight before the water evaporates?", "Heat the solution", "Salt is left behind|td", "Filter the solution|ms", "Heat.", "OAK-SSS"],
      ["Which comes first, dissolve or evaporate, to get salt back?", "Dissolve", "Evaporate|td", "Filter|td", "Dissolve then evaporate.", "OAK-MRC"],
      ["What is the last step of a test?", "Record the result", "Add the solid|td", "Forget it|wg", "Record.", "OAK-SIN"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says salt disappears for ever in water. It is still there.", g5mBeaker("Still there", "salt", 2), F("A dissolved solid is still there"), [["mistake", "something wrong"]]),
      ctB("Someone says sand dissolves in water. Sand is insoluble.", g5mBeaker("Sand", "sand", 2), F("Sand in water does not dissolve"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says filtering gets sugar back from sugar water. Evaporation does.", g5mSep("Evaporating", "evaporate", 1), F("Soluble solids cannot be recovered by filtering but can be by evaporation"), [["evaporation", "liquid changing to gas"]])
    ], ctClm([
      ["Fix it: Salt disappears for ever in water.", "What is wrong?", "It is still there in tiny pieces", "Nothing is wrong|fc", "It turns into water|oc", "Still there.", "OAK-SIN"],
      ["Fix it: Sand dissolves in water.", "What is wrong?", "Sand is insoluble", "Nothing is wrong|fc", "Sand turns into salt|oc", "Insoluble.", "OAK-RIS"],
      ["Fix it: Filtering gets sugar back from sugar water.", "What is wrong?", "Evaporation recovers it", "Nothing is wrong|fc", "Sieving does|oc", "Evaporate.", "OAK-SSS"]
    ]), [
      ["A solution can be cloudy. What is wrong?", "Solutions are always clear", "Nothing is wrong|fc", "Solutions are solid|oc", "Clear.", "OAK-SIN"],
      ["Dissolving is melting. What is wrong?", "They are different changes", "Nothing is wrong|fc", "Melting is a gas change|oc", "Different.", "OAK-SIN"],
      ["Dissolved solids turn into water. What is wrong?", "They are still there as tiny pieces", "Nothing is wrong|fc", "They turn into air|oc", "Still there.", "OAK-SSS"],
      ["Dissolving cannot be reversed. What is wrong?", "It is reversible", "Nothing is wrong|fc", "Only melting is reversible|oc", "Reversible.", "OAK-MRC"],
      ["Soluble means will not dissolve. What is wrong?", "Soluble means will dissolve", "Nothing is wrong|fc", "Soluble means clear|oc", "Soluble.", "OAK-SIN"],
      ["Evaporation is a gas changing to a liquid. What is wrong?", "It is a liquid changing to a gas", "Nothing is wrong|fc", "It is a solid changing to a gas|oc", "Liquid to gas.", "OAK-SSS"]
    ]),
    ctLv(11, "calculate", "count-the-spoons", [
      ctB("Count spoons. 2 spoons of sugar are added to 1 cup, then 3 more. 2 plus 3 is 5 spoons.", tpChain(["2 + 3", "= 5 spoons"]), F("Practice counts for dissolving tests. " + NOTE), [["total", "all together"]]),
      ctB("Compare results. 6 groups dissolved salt, 4 groups dissolved sand. 6 minus 4 is 2 more.", tpChain(["6 - 4", "= 2"]), F("Practice results for dissolving tests. " + NOTE), [["difference", "how far apart two numbers are"]]),
      ctB("Share out. 12 spoons shared into 3 cups is 4 spoons in each.", tpChain(["12 / 3", "= 4"]), F("Practice numbers for sharing spoons. " + NOTE), [["share", "split equally"]])
    ], ctPrd("Count and compare", [
      ["Two spoons of sugar are added, then three more.", tpChain(["2", "+ 3", "?"]), tpChain(["2 + 3", "= 5"]), "How many spoons in all?", "5", "6", "1", "2 plus 3."],
      ["Six groups dissolved salt and four dissolved sand.", tpChain(["6", "- 4", "?"]), tpChain(["6 - 4", "= 2"]), "How many more dissolved salt?", "2", "10", "4", "6 minus 4."],
      ["Twelve spoons are shared into 3 cups.", tpChain(["12", "/ 3", "?"]), tpChain(["12 / 3", "= 4"]), "How many in each cup?", "4", "36", "9", "12 divided by 3."]
    ]), [
      ["Two spoons of sugar are added, then three more. How many in all?", "5", "6|cs", "1|cs", "2 + 3.", "OAK-SIN"],
      ["Six groups dissolved salt and four dissolved sand. How many more dissolved salt?", "2", "10|cs", "4|cs", "6 - 4.", "OAK-SIN"],
      ["Twelve spoons are shared into 3 cups. How many in each?", "4", "36|cs", "9|cs", "12 / 3.", "OAK-SIN"],
      ["8 groups test sand and all 8 find it insoluble. How many find it soluble?", "0", "8|cs", "16|cs", "None.", "OAK-RIS"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-SIN"],
      ["What do we call water with a dissolved solid in it?", "A solution", "A sieve|wg", "A filter|wg", "Solution.", "OAK-SSS"]
    ]),
    ctLv(12, "joined up", "dissolving-all-together", [
      ctB("A soluble solid dissolves in a liquid to make a clear solution.", g5mBeaker("Dissolving", "sugar", 2), F("A soluble solid dissolves in a liquid to make a solution"), [["solution", "a liquid with a solid dissolved in it"]]),
      ctB("The dissolved solid is still there in tiny pieces. It has not stopped existing.", g5mBeaker("Still there", "salt", 2), F("A dissolved solid is broken down into pieces too small to see, but it is still there"), [["tiny", "very small"]]),
      ctB("Dissolving is reversible. Evaporation gets the solid back.", g5mSep("Evaporating", "evaporate", 1), F("Dissolving is reversible because evaporation can recover the soluble solid"), [["reversible", "can be undone"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Dissolving.", [["A substance that dissolves is ...", "soluble", "insoluble|ms", "opaque|ms", "Soluble."], ["A solution is always ...", "clear", "cloudy|ms", "solid|ms", "Clear."], ["A dissolved solid is still ...", "there", "gone|fc", "water|fc", "There."], ["Dissolving is not the same as ...", "melting", "mixing|ms", "stirring|ms", "Melting."]]],
      ["Getting it back.", [["Soluble solids can be recovered by ...", "evaporation", "filtering|ms", "sieving|ms", "Evaporation."], ["Evaporation turns liquid into ...", "gas", "solid|ms", "sand|ms", "Gas."], ["Salt is left ... after evaporation", "behind", "dissolved|ms", "melted|ms", "Behind."], ["Dissolving is ...", "reversible", "permanent|ms", "impossible|ms", "Reversible."]]]
    ]), [
      ["Which word means will dissolve?", "Soluble", "Insoluble|ms", "Opaque|ms", "Soluble.", "OAK-SIN"],
      ["Which statement is true about solutions?", "They are always clear", "They are always cloudy|oc", "They are always coloured|oc", "Clear.", "OAK-SIN"],
      ["What happens to the solid when it dissolves?", "It is still there in tiny pieces", "It disappears for ever|fc", "It turns into water|fc", "Still there.", "OAK-SSS"],
      ["How do we get a dissolved solid back?", "By evaporation", "By filtering|ms", "By sieving|ms", "Evaporation.", "OAK-SSS"],
      ["Which is insoluble?", "Sand", "Sugar|ms", "Salt|ms", "Sand.", "OAK-RIS"],
      ["Is dissolving reversible?", "Yes", "No|oc", "Only sometimes|oc", "Yes.", "OAK-MRC"]
    ])
  ]);
})();
