// Science Year 5: Reversible changes (Oak National Academy, Properties, changes and separating materials). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/properties-changes-and-separating-materials/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-REV", "Reversible changes of state (Year 5): melting, freezing, evaporation and condensation are reversible changes of state; reversible means a change can be undone or changed back; irreversible means it cannot; ice, water and steam are one substance in different states; melting reverses to freezing and evaporation reverses to condensation", BASE + "reversible-changes-of-state"),
    S("OAK-MRC", "More reversible changes (Year 5): a reversible change can be undone, returning the material to its original state; a mixture contains two or more substances that can be separated physically; when a soluble solid dissolves its particles become too small to see but the solid is still present; dissolving is reversible and evaporation can recover a soluble solid from a solution; making a mixture is reversible; water becomes ice at 0 degrees Celsius; condensation reverses evaporation; filtering cannot recover a dissolved solid", BASE + "more-reversible-changes"),
    S("OAK-BUR", "Burning: an irreversible change (Year 5): heating and melting are reversible because the original materials can be recovered but burning is not; a change is irreversible if the original materials cannot be recovered", BASE + "burning-an-irreversible-change")
  ];

  g5Topic("sci5-reversible", "chg5", "Properties and changes of materials", "Reversible changes", SRC, [
    ctLv(1, "recognise", "reversible-words", [
      ctB("A reversible change can be undone. The material returns to how it was.", g5cRow("Undo it", [C("ice", "Ice"), C("water", "Water"), C("ice", "Ice again")], -1, true), F("A reversible change can be undone, returning the material to its original state"), [["reversible", "can be undone"]]),
      ctB("An irreversible change cannot be undone.", g5cRow("Cannot undo", [C("paper", "Paper"), C("ash", "Ash")], -1, true), F("An irreversible change cannot be undone or changed back"), [["irreversible", "cannot be undone"]]),
      ctB("Melting, freezing, evaporation and condensation are reversible changes of state.", g5cRow("States", [C("ice", "Ice"), C("water", "Water"), C("steam", "Steam")], -1, true), F("Melting, freezing, evaporation and condensation are reversible changes of state"), [["state", "solid, liquid or gas"]])
    ], ctSort("Reversible or not?", "Can it be undone?", "Reversible", "Irreversible", [["Ice melting", "paper", 0], ["Water freezing", "paper", 0], ["Steam condensing", "paper", 0], ["Paper burning", "paper", 1], ["Iron rusting", "paper", 1], ["Vinegar and bicarbonate fizzing", "paper", 1]]), [
      ["What does reversible mean?", "A change can be undone", "A change cannot be undone|ms", "A change is very fast|wg", "Undone.", "OAK-REV"],
      ["What does irreversible mean?", "A change cannot be undone", "A change can be undone|ms", "A change is slow|wg", "Cannot undo.", "OAK-REV"],
      ["Which is a reversible change?", "Melting", "Burning|ms", "Rusting|ms", "Melting.", "OAK-REV"],
      ["Which is an irreversible change?", "Burning", "Freezing|ms", "Evaporation|ms", "Burning.", "OAK-BUR"],
      ["Which gives the three states in order?", "Solid, liquid, gas", "Gas, solid, liquid|td", "Liquid, gas, solid|td", "Order.", "OAK-REV"],
      ["What is a change of state?", "Solid, liquid or gas changing to another", "A change of colour|ms", "A change of size|ms", "States.", "OAK-REV"]
    ]),
    ctLv(2, "observe", "pairs-that-undo", [
      ctB("Melting changes a solid to a liquid. Freezing changes it back.", g5cRow("Pair", [C("ice", "Ice"), C("water", "Water")], -1, true), F("Melting reverses to freezing"), [["melting", "solid to liquid"], ["freezing", "liquid to solid"]]),
      ctB("Evaporation changes a liquid to a gas. Condensation changes it back.", g5cRow("Pair", [C("water", "Water"), C("steam", "Steam")], -1, true), F("Evaporation reverses to condensation"), [["evaporation", "liquid to gas"], ["condensation", "gas to liquid"]]),
      ctB("Ice, water and steam are one substance in different states.", g5cRow("One substance", [C("ice", "Ice"), C("water", "Water"), C("steam", "Steam")]), F("Ice, water and steam are one substance in different states"), [["substance", "a kind of material"]])
    ], ctSort("Which pair?", "Which change is it?", "Melting or freezing pair", "Evaporation or condensation pair", [["Ice becomes water", "paper", 0], ["Water becomes ice", "paper", 0], ["Solid to liquid", "paper", 0], ["Water becomes vapour", "paper", 1], ["Vapour becomes water", "paper", 1], ["Liquid to gas", "paper", 1]]), [
      ["What reverses melting?", "Freezing", "Evaporation|ms", "Burning|ms", "Freezing.", "OAK-REV"],
      ["What reverses evaporation?", "Condensation", "Melting|ms", "Freezing|ms", "Condensation.", "OAK-REV"],
      ["What reverses freezing?", "Melting", "Condensation|ms", "Rusting|ms", "Melting.", "OAK-REV"],
      ["What reverses condensation?", "Evaporation", "Freezing|ms", "Burning|ms", "Evaporation.", "OAK-REV"],
      ["Are ice, water and steam different substances?", "No, one substance in different states", "Yes, three different substances|fc", "Only ice is different|fc", "One substance.", "OAK-REV"],
      ["At what temperature does water become ice?", "0 degrees Celsius", "10 degrees Celsius|ns", "100 degrees Celsius|ns", "Zero.", "OAK-MRC"]
    ]),
    ctLv(3, "apply", "undo-the-change", [
      ctB("To undo melting, freeze it. To undo freezing, melt it.", g5cRow("Undo", [C("water", "Melted"), C("ice", "Freeze it")], -1, true), F("Melting reverses to freezing"), [["undo", "change back"]]),
      ctB("To undo evaporation, cool the vapour so it condenses.", g5cRow("Undo", [C("steam", "Vapour"), C("water", "Cool it")], -1, true), F("Condensation reverses evaporation"), [["cool", "make colder"]]),
      ctB("Mixing is reversible too, because the substances can be separated.", g5cRow("Mix", [C("sand", "Sand"), C("water", "Water")]), F("Making a mixture is reversible"), [["separate", "take apart"]])
    ], ctExp("Undo it", "Fill in the missing word.", [
      ["Undoing.", [["To undo melting we ...", "freeze it", "burn it|ms", "rust it|ms", "Freeze."], ["To undo evaporation we let it ...", "condense", "burn|ms", "rust|ms", "Condense."], ["To undo freezing we ...", "melt it", "burn it|ms", "mix it|ms", "Melt."], ["A mixture can be ...", "separated", "burned|ms", "rusted|ms", "Separated."]]],
      ["Kinds.", [["Melting is a ... change", "reversible", "irreversible|ms", "fizzy|ms", "Reversible."], ["Freezing is a ... change", "reversible", "irreversible|ms", "burning|ms", "Reversible."], ["Making a mixture is ...", "reversible", "irreversible|ms", "permanent|ms", "Reversible."], ["Dissolving is ...", "reversible", "irreversible|ms", "permanent|ms", "Reversible."]]]
    ]), [
      ["Ice has melted. How can it become ice again?", "By freezing", "By burning|ms", "By rusting|ms", "Freeze.", "OAK-REV"],
      ["Water vapour is cooled. What happens?", "It condenses", "It burns|ms", "It rusts|ms", "Condenses.", "OAK-REV"],
      ["Is making a mixture reversible?", "Yes", "No|oc", "Only with sand|oc", "Yes.", "OAK-MRC"],
      ["Is dissolving reversible?", "Yes", "No|oc", "Only sometimes|oc", "Yes.", "OAK-MRC"],
      ["Which change reverses condensation?", "Evaporation", "Freezing|ms", "Burning|ms", "Evaporation.", "OAK-REV"],
      ["Which change can be undone?", "Freezing", "Burning|ms", "Rusting|ms", "Freezing.", "OAK-REV"]
    ]),
    ctLv(4, "infer", "recover-it", [
      ctB("A dissolved solid is still there. Its particles are too small to see.", g5mBeaker("Still there", "salt", 2), F("When a soluble solid dissolves its particles become too small to see but the solid is still present"), [["particles", "tiny pieces"]]),
      ctB("Evaporation recovers a dissolved solid from a solution.", g5mSep("Evaporate", "evaporate", 1), F("Evaporation can recover a soluble solid from a solution"), [["recover", "get back"]]),
      ctB("Filtering cannot recover a dissolved solid.", g5mSep("Filter", "filter", 0), F("Filtering cannot recover a dissolved solid; evaporation can"), [["filtering", "catching solids in a mesh"]])
    ], ctPrd("Get it back", [
      ["Salt is dissolved in water.", g5mBeaker("Mix", "salt", 2), g5mSep("Evaporate", "evaporate", 1), "How do we get the salt back?", "Evaporate the water", "Filter it", "Freeze it", "Evaporate."],
      ["Sand is stirred into water.", g5mBeaker("Mix", "sand", 2), g5mSep("Filter", "filter", 1), "How do we separate them?", "Filter or sieve", "Evaporate only", "Burn it", "Separate."],
      ["Water vapour hits a cold window.", g5cRow("Cold window", [C("steam", "Vapour")]), g5cRow("Result", [C("water", "Water drops")]), "What happens?", "It condenses", "It burns", "It rusts", "Condenses."]
    ]), [
      ["How can dissolved salt be got back?", "By evaporation", "By filtering|ms", "By freezing|ms", "Evaporation.", "OAK-MRC"],
      ["Can filtering recover a dissolved solid?", "No", "Yes|oc", "Only salt|oc", "No.", "OAK-MRC"],
      ["Is a dissolved solid still present?", "Yes", "No|fc", "Only when stirred|fc", "Still there.", "OAK-MRC"],
      ["Why can we not see a dissolved solid?", "Its particles are too small to see", "It has gone for ever|fc", "It turned to water|fc", "Too small.", "OAK-MRC"],
      ["Water vapour meets a cold window. What forms?", "Water drops", "Ash|ms", "Rust|ms", "Condensation.", "OAK-REV"],
      ["Sand is mixed with water. What separates them?", "Filtering", "Evaporating the sand|ms", "Rusting|ms", "Filter.", "OAK-MRC"]
    ]),
    ctLv(5, "evidence", "check-claims", [
      ctB("Heating and melting are reversible because the original material can be recovered.", g5cRow("Recovered", [C("ice", "Ice"), C("water", "Melted"), C("ice", "Ice again")], -1, true), F("Heating and melting are reversible because the original materials can be recovered"), [["recovered", "got back"]]),
      ctB("A dissolved solid has not disappeared. It has broken into tiny pieces.", g5mBeaker("Not gone", "sugar", 2), F("A dissolved solid has not disappeared; it has broken down into tiny pieces and is still present"), [["disappeared", "gone"]]),
      ctB("A change is reversible if the original materials can be recovered.", g5cRow("Test it", [C("water", "Back again")]), F("A change is irreversible if the original materials cannot be recovered"), [["evidence", "facts that show a claim is true or false"]])
    ], ctClm([
      ["Claim: Jo says melting cannot be undone.", "Is Jo right?", "No, melting reverses to freezing", "Yes, it is permanent|oc", "Yes, in hot places|oc", "Freeze it.", "OAK-REV"],
      ["Claim: Dee says dissolved sugar has disappeared for ever.", "Is Dee right?", "No, it is still present and can be recovered", "Yes, it is gone|oc", "Yes, it turned to water|oc", "Still there.", "OAK-MRC"],
      ["Claim: Lee says mixing sand and water cannot be undone.", "Is Lee right?", "No, making a mixture is reversible", "Yes, always|oc", "Yes, if stirred|oc", "Separate.", "OAK-MRC"]
    ]), [
      ["Is melting reversible?", "Yes", "No|oc", "Only ice|oc", "Yes.", "OAK-REV"],
      ["Is dissolving reversible?", "Yes", "No|oc", "Only salt|oc", "Yes.", "OAK-MRC"],
      ["Has dissolved sugar disappeared?", "No, it is still present", "Yes|fc", "Yes, into the air|fc", "Still there.", "OAK-MRC"],
      ["Is making a mixture reversible?", "Yes", "No|oc", "Only liquids|oc", "Yes.", "OAK-MRC"],
      ["Is heating always the same as melting?", "No, burning is a different kind of change", "Yes, always|oc", "Yes, in water|oc", "Different.", "OAK-BUR"],
      ["What shows a change is reversible?", "The original material can be recovered", "It looks different|wg", "It is quick|wg", "Recovered.", "OAK-BUR"]
    ]),
    ctLv(6, "compare", "reversible-or-irreversible", [
      ctB("Reversible changes can be undone. Irreversible changes make new materials.", g5cRow("Compare", [C("ice", "Melting", "reversible"), C("ash", "Burning", "irreversible")], -1, true), F("A change is irreversible if the original materials cannot be recovered"), [["new material", "a material that was not there before"]]),
      ctB("Dissolving, mixing and changes of state are reversible.", g5cRow("Reversible", [C("sugar", "Dissolving"), C("sand", "Mixing"), C("ice", "States")]), F("Changes of state, dissolving and mixing are reversible"), [["reversible", "can be undone"]]),
      ctB("Burning, rusting and fizzing make new materials and cannot be undone.", g5cRow("Irreversible", [C("ash", "Burning"), C("rustnail", "Rusting"), C("fizz", "Fizzing")]), F("Burning is not reversible"), [["irreversible", "cannot be undone"]])
    ], ctSort("Which kind?", "Reversible or irreversible?", "Reversible", "Irreversible", [["Salt dissolving", "paper", 0], ["Sand and water mixed", "paper", 0], ["Water evaporating", "paper", 0], ["Burning wood", "paper", 1], ["Nail rusting", "paper", 1], ["Baking a cake", "paper", 1]]), [
      ["Which is reversible?", "Dissolving salt", "Burning paper|ms", "Rusting a nail|ms", "Dissolving.", "OAK-MRC"],
      ["Which is irreversible?", "Burning paper", "Melting ice|ms", "Freezing water|ms", "Burning.", "OAK-BUR"],
      ["Can burning be reversed?", "No", "Yes|oc", "Only with water|oc", "No.", "OAK-BUR"],
      ["Which can be undone by cooling?", "Evaporation", "Burning|ms", "Rusting|ms", "Condense.", "OAK-REV"],
      ["Which reverses by evaporation?", "Dissolving a solid", "Burning|ms", "Rusting|ms", "Evaporate.", "OAK-MRC"],
      ["Which can be undone?", "Melting", "Burning|ms", "Rusting|ms", "Melting.", "OAK-REV"]
    ]),
    ctLv(7, "classify", "sort-by-state-change", [
      ctB("Name the change of state by what starts and what ends.", tpChain(["Solid to liquid", "melting"]), F("Melting, freezing, evaporation and condensation are changes of state"), [["classify", "put in a group"]]),
      ctB("Liquid to solid is freezing. Liquid to gas is evaporation. Gas to liquid is condensation.", tpChain(["Liquid to solid", "freezing", "Liquid to gas", "evaporation", "Gas to liquid", "condensation"]), F("Melting, freezing, evaporation and condensation are reversible changes of state"), [["gas", "like steam"]]),
      ctB("Each change has a partner that undoes it.", g5cRow("Partners", [C("ice", "Melting"), C("water", "Freezing")], -1, true), F("Melting reverses to freezing; evaporation reverses to condensation"), [["partner", "the one that undoes it"]])
    ], ctPrd("Name the change", [
      ["A solid becomes a liquid.", g5cRow("Start", [C("ice", "Ice")]), g5cRow("End", [C("water", "Water")]), "What is it?", "Melting", "Freezing", "Condensation", "Solid to liquid."],
      ["A liquid becomes a gas.", g5cRow("Start", [C("water", "Water")]), g5cRow("End", [C("steam", "Vapour")]), "What is it?", "Evaporation", "Melting", "Freezing", "Liquid to gas."],
      ["A gas becomes a liquid.", g5cRow("Start", [C("steam", "Vapour")]), g5cRow("End", [C("water", "Water")]), "What is it?", "Condensation", "Evaporation", "Melting", "Gas to liquid."]
    ]), [
      ["A solid becomes a liquid. What is this?", "Melting", "Freezing|ms", "Condensation|ms", "Melting.", "OAK-REV"],
      ["A liquid becomes a solid. What is this?", "Freezing", "Melting|ms", "Evaporation|ms", "Freezing.", "OAK-REV"],
      ["A liquid becomes a gas. What is this?", "Evaporation", "Condensation|ms", "Freezing|ms", "Evaporation.", "OAK-REV"],
      ["A gas becomes a liquid. What is this?", "Condensation", "Evaporation|ms", "Melting|ms", "Condensation.", "OAK-REV"],
      ["Which two changes are partners?", "Melting and freezing", "Melting and burning|ms", "Freezing and rusting|ms", "Partners.", "OAK-REV"],
      ["Which two changes are partners as well?", "Evaporation and condensation", "Evaporation and burning|ms", "Condensation and rusting|ms", "Partners.", "OAK-REV"]
    ]),
    ctLv(8, "explain", "why-reversible", [
      ctB("A change is reversible when the substance is the same before and after.", g5cRow("Same substance", [C("ice", "Ice"), C("water", "Water"), C("steam", "Steam")]), F("Ice, water and steam are one substance in different states"), [["same", "not different"]]),
      ctB("A mixture is reversible because its substances can be separated physically.", g5cRow("Separate", [C("sand", "Sand"), C("water", "Water")]), F("A mixture contains two or more substances that can be separated physically"), [["physically", "without making something new"]]),
      ctB("Dissolving is reversible because the solid is still there and evaporation gets it back.", g5mSep("Evaporate", "evaporate", 1), F("Dissolving is reversible and evaporation can recover a soluble solid from a solution"), [["still present", "has not gone"]])
    ], ctExp("Explain it", "Fill in the missing word.", [
      ["Why.", [["Ice, water and steam are one ...", "substance", "mixture|ms", "metal|ms", "Substance."], ["A mixture can be ... physically", "separated", "burned|ms", "rusted|ms", "Separated."], ["A dissolved solid is still ...", "present", "gone|fc", "water|fc", "Present."], ["Evaporation can ... the solid", "recover", "destroy|ms", "burn|ms", "Recover."]]],
      ["Check.", [["Reversible means it can be ...", "undone", "burned|ms", "painted|ms", "Undone."], ["Melting reverses to ...", "freezing", "burning|ms", "rusting|ms", "Freezing."], ["Condensation reverses ...", "evaporation", "melting|ms", "burning|ms", "Evaporation."], ["A change of state is ...", "reversible", "irreversible|ms", "permanent|ms", "Reversible."]]]
    ]), [
      ["Why is dissolving reversible?", "The solid is still there and evaporation gets it back", "The solid has gone for ever|fc", "The solid turned into water|fc", "Evaporation.", "OAK-MRC"],
      ["Why is making a mixture reversible?", "The substances can be separated", "They turn into a new material|ms", "They disappear|fc", "Separate.", "OAK-MRC"],
      ["Why are ice and steam both reversible partners of water?", "They are one substance in different states", "They are three substances|fc", "They are metals|fc", "One substance.", "OAK-REV"],
      ["What is a mixture?", "Two or more substances that can be separated physically", "A single pure substance|ms", "A new material|ms", "Mixture.", "OAK-MRC"],
      ["What makes a change reversible?", "The original materials can be recovered", "It happens fast|wg", "It happens in water|wg", "Recovered.", "OAK-BUR"],
      ["Which method recovers dissolved salt?", "Evaporation", "Filtering|ms", "Sieving|ms", "Evaporation.", "OAK-MRC"]
    ]),
    ctLv(9, "order", "steps-in-order", [
      ctB("Melting then freezing in order: ice, warm it so it melts, cool it so it freezes.", tpChain(["Ice", "Melts", "Water", "Freezes", "Ice"]), F("Melting reverses to freezing"), [["order", "one after another"]]),
      ctB("Evaporation then condensation in order: water, evaporates, vapour, condenses, water.", tpChain(["Water", "Evaporates", "Vapour", "Condenses", "Water"]), F("Evaporation reverses to condensation"), [["vapour", "water as a gas"]]),
      ctB("Getting salt back in order: dissolve, solution, evaporate, salt.", tpChain(["Dissolve", "Solution", "Evaporate", "Salt"]), F("Evaporation can recover a soluble solid from a solution"), [["solution", "liquid with a solid dissolved"]])
    ], ctPrd("What comes next?", [
      ["Ice is warmed.", tpChain(["Ice", "?"]), tpChain(["Ice", "Melts"]), "What happens?", "It melts", "It burns", "It rusts", "Melts."],
      ["Water vapour is cooled.", tpChain(["Vapour", "?"]), tpChain(["Vapour", "Condenses"]), "What happens?", "It condenses", "It freezes first", "It burns", "Condenses."],
      ["A salt solution is heated.", tpChain(["Solution", "?"]), tpChain(["Solution", "Water evaporates"]), "What happens?", "The water evaporates", "The salt burns", "The salt rusts", "Evaporates."]
    ]), [
      ["Ice is warmed. What happens first?", "It melts", "It evaporates first|td", "It burns|td", "Melts.", "OAK-REV"],
      ["Water is cooled to 0 degrees Celsius. What happens?", "It freezes", "It evaporates|td", "It burns|td", "Freezes.", "OAK-MRC"],
      ["Which comes first when salt water becomes salt?", "The water evaporates", "The salt is left behind|td", "The salt is dissolved again|td", "Evaporates.", "OAK-MRC"],
      ["After evaporation, what undoes it?", "Condensation", "Burning|ms", "Rusting|ms", "Condensation.", "OAK-REV"],
      ["After melting, what undoes it?", "Freezing", "Burning|ms", "Rusting|ms", "Freezing.", "OAK-REV"],
      ["Which comes first in getting salt back?", "Dissolve the salt", "Evaporate the water|td", "Collect the salt|td", "Dissolve first.", "OAK-MRC"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says dissolving is not reversible. It is.", g5mBeaker("Dissolved", "sugar", 2), F("Dissolving is reversible"), [["mistake", "something wrong"]]),
      ctB("Someone says melting is irreversible. It reverses to freezing.", g5cRow("Melting", [C("ice", "Ice"), C("water", "Water")], -1, true), F("Melting reverses to freezing"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says filtering recovers dissolved salt. Evaporation does.", g5mSep("Evaporate", "evaporate", 1), F("Evaporation recovers dissolved solids from a solution"), [["recover", "get back"]])
    ], ctClm([
      ["Fix it: Dissolving cannot be undone.", "What is wrong?", "Dissolving is reversible", "Nothing is wrong|fc", "Only freezing is reversible|oc", "Reversible.", "OAK-MRC"],
      ["Fix it: Melting is irreversible.", "What is wrong?", "Melting is reversible", "Nothing is wrong|fc", "Melting is burning|oc", "Reversible.", "OAK-REV"],
      ["Fix it: Filtering recovers dissolved salt.", "What is wrong?", "Evaporation recovers it", "Nothing is wrong|fc", "Sieving recovers it|oc", "Evaporate.", "OAK-MRC"]
    ]), [
      ["Ice, water and steam are three substances. What is wrong?", "They are one substance in different states", "Nothing is wrong|fc", "They are three metals|oc", "One.", "OAK-REV"],
      ["Burning is reversible. What is wrong?", "Burning cannot be reversed", "Nothing is wrong|fc", "Burning is a state change|oc", "Not reversible.", "OAK-BUR"],
      ["Condensation is a liquid changing to a gas. What is wrong?", "It is a gas changing to a liquid", "Nothing is wrong|fc", "It is a solid to a gas|oc", "Gas to liquid.", "OAK-REV"],
      ["Water becomes ice at 100 degrees Celsius. What is wrong?", "It becomes ice at 0 degrees Celsius", "Nothing is wrong|fc", "It becomes ice at 50 degrees|oc", "Zero.", "OAK-MRC"],
      ["A dissolved solid has disappeared. What is wrong?", "It is still present in tiny pieces", "Nothing is wrong|fc", "It turned to air|oc", "Still there.", "OAK-MRC"],
      ["Mixtures cannot be separated. What is wrong?", "They can be separated physically", "Nothing is wrong|fc", "Only liquids can|oc", "Separated.", "OAK-MRC"]
    ]),
    ctLv(11, "calculate", "count-the-changes", [
      ctB("Count changes. 4 reversible and 3 irreversible make 7 changes.", tpChain(["4 + 3", "= 7"]), F("Practice count of changes. " + NOTE), [["total", "all together"]]),
      ctB("Find how many are left. 10 changes with 6 reversible leave 4 irreversible.", tpChain(["10 - 6", "= 4"]), F("Practice count of reversible and irreversible changes. " + NOTE), [["left", "what remains"]]),
      ctB("Share out. 12 cards shared among 3 groups is 4 cards each.", tpChain(["12 / 3", "= 4"]), F("Practice number of cards to sort. " + NOTE), [["share", "split equally"]])
    ], ctPrd("Count it", [
      ["Four changes are reversible and three are not.", tpChain(["4", "+ 3", "?"]), tpChain(["4 + 3", "= 7"]), "How many in all?", "7", "1", "12", "4 plus 3."],
      ["Ten changes and six are reversible.", tpChain(["10", "- 6", "?"]), tpChain(["10 - 6", "= 4"]), "How many are irreversible?", "4", "16", "6", "10 minus 6."],
      ["Twelve cards are shared among 3 groups.", tpChain(["12", "/ 3", "?"]), tpChain(["12 / 3", "= 4"]), "How many each?", "4", "36", "9", "12 divided by 3."]
    ]), [
      ["Four changes are reversible and three are not. How many in all?", "7", "1|cs", "12|cs", "4 + 3.", "OAK-REV"],
      ["Ten changes and six are reversible. How many are irreversible?", "4", "16|cs", "6|cs", "10 - 6.", "OAK-REV"],
      ["Twelve cards are shared among 3 groups. How many each?", "4", "36|cs", "9|cs", "12 / 3.", "OAK-REV"],
      ["Five reversible and five irreversible changes. How many in all?", "10", "0|cs", "25|cs", "5 + 5.", "OAK-REV"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-REV"],
      ["What do we call changes that can be undone?", "Reversible", "Irreversible|ms", "Permanent|ms", "Undo.", "OAK-REV"]
    ]),
    ctLv(12, "joined up", "reversible-all-together", [
      ctB("A reversible change can be undone and the original material recovered.", g5cRow("Reversible", [C("ice", "Melt"), C("water", "Freeze")], -1, true), F("A reversible change can be undone, returning the material to its original state"), [["recover", "get back"]]),
      ctB("Changes of state, dissolving and making a mixture are all reversible.", g5cRow("Examples", [C("ice", "State"), C("sugar", "Dissolve"), C("sand", "Mix")]), F("Changes of state, dissolving and mixing are reversible"), [["mixture", "two or more substances"]]),
      ctB("Burning is not reversible, so we call it irreversible.", g5cRow("Not reversible", [C("paper", "Paper"), C("ash", "Ash")], -1, true), F("Burning is not reversible"), [["irreversible", "cannot be undone"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Reversible.", [["Melting reverses to ...", "freezing", "burning|ms", "rusting|ms", "Freezing."], ["Evaporation reverses to ...", "condensation", "melting|ms", "burning|ms", "Condensation."], ["Evaporation recovers a dissolved ...", "solid", "gas|ms", "flame|ms", "Solid."], ["A mixture can be ...", "separated", "burned|ms", "rusted|ms", "Separated."]]],
      ["Not reversible.", [["Burning is an ... change", "irreversible", "reversible|ms", "easy|ms", "Irreversible."], ["An irreversible change makes a new ...", "material", "mixture|ms", "state|ms", "Material."], ["Original materials cannot be ...", "recovered", "frozen|ms", "melted|ms", "Recovered."], ["Heating and melting are ...", "reversible", "irreversible|ms", "burning|ms", "Reversible."]]]
    ]), [
      ["In science, what does a reversible change allow?", "It can be undone", "Cannot be undone|ms", "Very hot|wg", "Undone.", "OAK-REV"],
      ["What reverses melting?", "Freezing", "Burning|ms", "Rusting|ms", "Freezing.", "OAK-REV"],
      ["What reverses evaporation?", "Condensation", "Melting|ms", "Burning|ms", "Condensation.", "OAK-REV"],
      ["How is a dissolved solid recovered?", "By evaporation", "By filtering|ms", "By burning|ms", "Evaporation.", "OAK-MRC"],
      ["Which of these three is irreversible?", "Burning", "Melting|ms", "Dissolving|ms", "Burning.", "OAK-BUR"],
      ["Are ice, water and steam one substance?", "Yes, in different states", "No, three substances|fc", "Only water and ice|fc", "One.", "OAK-REV"]
    ])
  ]);
})();
