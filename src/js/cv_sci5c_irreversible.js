// Science Year 5: Irreversible changes (Oak National Academy, Properties, changes and separating materials). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/properties-changes-and-separating-materials/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-BUR", "Burning: an irreversible change (Year 5): burning produces a flame; burning needs fuel, oxygen and enough heat, and matches alone are not enough; burning usually forms new materials; burning cannot be reversed; heating and melting are reversible because the original materials can be recovered but burning is not; smoke and water vapour are not the same; a change is irreversible if the original materials cannot be recovered; the lesson needs a risk assessment and adult supervision", BASE + "burning-an-irreversible-change"),
    S("OAK-RUS", "Rusting: an irreversible change (Year 5): rust is a reddish brown, rough material; rust is a new material formed when iron or steel is exposed to oxygen in the air and water; iron or steel plus water plus oxygen makes rust; aluminium and silver do not rust; rubbing rust off and painting the iron protects it but does not reverse the rusting; rusting is irreversible because the original material cannot easily be recovered", "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/properties-changes-and-separating-materials/lessons/rusting-an-irreversible-change"),
    S("OAK-MIC", "More irreversible changes (Year 5): vinegar is an acid found in many homes; bicarbonate of soda is a white powder used in baking to make bread, batter and cakes rise; mixing vinegar with bicarbonate of soda makes a new material, carbon dioxide gas, which forms bubbles; the bubbles are not just air; this is an irreversible change because the changed materials cannot return to their original state; opening fizzy drinks links to bubbles; the lesson needs a risk assessment and adult supervision", BASE + "more-irreversible-changes"),
    S("OAK-MRC", "More reversible changes (Year 5): a reversible change can be undone, returning the material to its original state; dissolving and making a mixture are reversible", BASE + "more-reversible-changes")
  ];

  g5Topic("sci5-irreversible", "chg5", "Properties and changes of materials", "Irreversible changes", SRC, [
    ctLv(1, "recognise", "irreversible-words", [
      ctB("An irreversible change cannot be undone or returned to the original state.", g5cRow("Cannot undo", [C("paper", "Paper"), C("ash", "Ash")], -1, true), F("An irreversible change is a change that cannot be undone or returned to the original state"), [["irreversible", "cannot be undone"]]),
      ctB("An irreversible change usually makes a new material.", g5cRow("New material", [C("nail", "Iron nail"), C("rustnail", "Rust")], -1, true), F("A new material is a material formed when a starting material undergoes an irreversible change"), [["new material", "one that was not there before"]]),
      ctB("Three irreversible changes in this unit are burning, rusting and fizzing.", g5cRow("Three changes", [C("candle", "Burning"), C("rustnail", "Rusting"), C("fizz", "Fizzing")]), F("Burning, rusting and the action of acid on bicarbonate of soda are irreversible changes"), [["fizzing", "making bubbles of gas"]])
    ], ctSort("Reversible or irreversible?", "Can it be undone?", "Irreversible", "Reversible", [["Paper burning", "paper", 0], ["Iron rusting", "paper", 0], ["Vinegar and bicarbonate fizzing", "paper", 0], ["Ice melting", "paper", 1], ["Salt dissolving", "paper", 1], ["Water freezing", "paper", 1]]), [
      ["What does irreversible mean?", "A change cannot be undone", "A change can be undone|ms", "A change is fast|wg", "Cannot undo.", "OAK-BUR"],
      ["What do irreversible changes usually make?", "A new material", "The same material|ms", "Nothing|ms", "New.", "OAK-BUR"],
      ["Which is irreversible?", "Burning", "Melting|ms", "Freezing|ms", "Burning.", "OAK-BUR"],
      ["Which is irreversible as well?", "Rusting", "Dissolving|ms", "Evaporation|ms", "Rusting.", "OAK-RUS"],
      ["Which is a third irreversible change?", "Vinegar and bicarbonate of soda fizzing", "Ice melting|ms", "Water freezing|ms", "Fizzing.", "OAK-MIC"],
      ["How do we tell a change is irreversible?", "The original materials cannot be recovered", "It happens slowly|wg", "It happens in water|wg", "Not recovered.", "OAK-BUR"]
    ]),
    ctLv(2, "observe", "burning-clues", [
      ctB("When something burns it makes a flame.", g5cRow("Burning", [C("candle", "Flame")]), F("Burning produces a flame"), [["flame", "the fire you can see"]]),
      ctB("Burning needs fuel, oxygen and enough heat. A match alone is not enough.", g5cRow("Needs", [C("paper", "Fuel"), C("steam", "Oxygen"), C("candle", "Heat")]), F("Burning needs fuel, oxygen and enough heat; matches alone are not enough"), [["fuel", "what burns"], ["oxygen", "a gas in the air"]]),
      ctB("Burning usually forms new materials such as ash.", g5cRow("After", [C("paper", "Paper"), C("ash", "Ash")], -1, true), F("Burning usually forms new materials"), [["ash", "what is left after burning"]])
    ], ctSort("Burning or not?", "What do we see?", "Burning clues", "Not burning clues", [["A flame", "paper", 0], ["Ash left behind", "paper", 0], ["Needs fuel", "paper", 0], ["Ice becoming water", "paper", 1], ["Salt dissolving", "paper", 1], ["Water freezing", "paper", 1]]), [
      ["What does burning produce?", "A flame", "Ice|ms", "A mixture|ms", "Flame.", "OAK-BUR"],
      ["What does burning need?", "Fuel, oxygen and heat", "Only a match|ms", "Only water|ms", "Three things.", "OAK-BUR"],
      ["Is a match alone enough to burn something?", "No", "Yes|oc", "Yes, always|oc", "Not enough.", "OAK-BUR"],
      ["What does burning usually form?", "New materials", "The same material|ms", "Ice|ms", "New.", "OAK-BUR"],
      ["Can burning be reversed?", "No", "Yes|oc", "Yes, with water|oc", "Not reversible.", "OAK-BUR"],
      ["What do we call what burns?", "Fuel", "Flame|ms", "Smoke|ms", "Fuel.", "OAK-BUR"]
    ]),
    ctLv(3, "apply", "burning-needs", [
      ctB("Take away fuel, oxygen or heat and burning stops.", g5cRow("Triangle", [C("paper", "Fuel"), C("steam", "Oxygen"), C("candle", "Heat")]), F("Burning needs fuel, oxygen and enough heat"), [["stops", "ends"]]),
      ctB("Heating is not the same as burning. Heating and melting are reversible.", g5cRow("Not the same", [C("ice", "Melting", "reversible"), C("ash", "Burning", "irreversible")], -1, true), F("Heating and melting are reversible because the original materials can be recovered; burning is not"), [["heating", "making hotter"]]),
      ctB("Smoke and water vapour are not the same thing.", g5cRow("Different", [C("smoke", "Smoke"), C("steam", "Water vapour")]), F("Smoke and water vapour are different"), [["smoke", "from burning"]])
    ], ctExp("Burning facts", "Fill in the missing word.", [
      ["Needs.", [["Burning needs fuel, oxygen and ...", "heat", "water|ms", "ice|ms", "Heat."], ["A match alone is not ...", "enough", "needed|ms", "safe|ms", "Enough."], ["What burns is called ...", "fuel", "ash|ms", "flame|ms", "Fuel."], ["The gas in the air burning needs is ...", "oxygen", "smoke|ms", "steam|ms", "Oxygen."]]],
      ["Kinds.", [["Burning is an ... change", "irreversible", "reversible|ms", "easy|ms", "Irreversible."], ["Melting is ...", "reversible", "irreversible|ms", "burning|ms", "Reversible."], ["Burning usually forms a new ...", "material", "mixture|ms", "state|ms", "Material."], ["Smoke is not the same as water ...", "vapour", "ash|ms", "fuel|ms", "Vapour."]]]
    ]), [
      ["Which three things does burning need?", "Fuel, oxygen and heat", "Water, ice and salt|ms", "Metal, wood and plastic|ms", "Three.", "OAK-BUR"],
      ["Are heating and burning the same?", "No", "Yes|oc", "Only for paper|oc", "Different.", "OAK-BUR"],
      ["Is melting reversible?", "Yes", "No|oc", "Only wax|oc", "Yes.", "OAK-BUR"],
      ["Is burning reversible?", "No", "Yes|oc", "Yes, if cooled|oc", "No.", "OAK-BUR"],
      ["Are smoke and water vapour the same?", "No", "Yes|oc", "Yes, both are gas|oc", "Different.", "OAK-BUR"],
      ["Which is the fuel when paper burns?", "The paper", "The flame|ms", "The ash|ms", "Fuel.", "OAK-BUR"]
    ]),
    ctLv(4, "infer", "rust-conditions", [
      ctB("Rust is a reddish brown, rough material.", g5cRow("Rust", [C("nail", "New nail"), C("rustnail", "Rusty nail")], -1, true), F("Rust is a reddish brown material with a rough texture"), [["rust", "reddish brown material on iron"]]),
      ctB("Rust forms when iron or steel is exposed to oxygen in the air and water.", g5cRow("Needs", [C("nail", "Iron"), C("steam", "Oxygen"), C("water", "Water")]), F("Rust is a new material formed when iron or steel is exposed to oxygen in the air and water"), [["exposed", "left in contact with"]]),
      ctB("Aluminium and silver do not rust. Only iron and steel do.", g5cRow("Which rust", [C("nail", "Iron", "rusts"), C("metal", "Aluminium", "does not")]), F("Steel and iron rust but aluminium and silver do not"), [["steel", "a metal made mainly of iron"]])
    ], ctPrd("Will it rust?", [
      ["An iron nail is left out in the rain.", g5cRow("Iron nail", [C("nail", "Iron"), C("water", "Rain")]), g5cRow("Result", [C("rustnail", "Rust forms")]), "What will happen?", "It will rust", "It will not rust", "It will melt", "Iron, water, air."],
      ["An aluminium can is left out in the rain.", g5cRow("Aluminium", [C("metal", "Aluminium"), C("water", "Rain")]), g5cRow("Result", [C("metal", "No rust")]), "What will happen?", "It will not rust", "It will rust", "It will burn", "Aluminium does not."],
      ["A steel nail is kept dry with no air.", g5cRow("Steel", [C("nail", "Steel")]), g5cRow("Result", [C("nail", "Stays clean")]), "What will happen?", "It will not rust easily", "It will rust quickly", "It will burn", "Needs water and oxygen."]
    ]), [
      ["Which metals rust?", "Iron and steel", "Aluminium and silver|ms", "Gold only|ms", "Iron, steel.", "OAK-RUS"],
      ["Which metal does not rust?", "Aluminium", "Iron|ms", "Steel|ms", "No rust.", "OAK-RUS"],
      ["What does iron need to rust?", "Oxygen and water", "Only fire|ms", "Only ice|ms", "Both.", "OAK-RUS"],
      ["What colour is rust?", "Reddish brown", "Bright blue|ms", "White|ms", "Reddish brown.", "OAK-RUS"],
      ["What is the surface of rust like?", "Rough", "Shiny and smooth|ms", "Clear|ms", "Rough.", "OAK-RUS"],
      ["What is rust?", "A new material", "The same iron|ms", "A kind of paint|ms", "New.", "OAK-RUS"]
    ]),
    ctLv(5, "evidence", "check-claims", [
      ctB("Rubbing off rust and painting the iron does not reverse rusting. It protects the iron from moisture.", g5cRow("Protect", [C("rustnail", "Rusty"), C("nail", "Painted")], -1, true), F("Rubbing off the rust reveals new iron and painting it protects it from moisture, but the rusting has not been reversed"), [["protect", "keep safe"]]),
      ctB("The bubbles in the fizz are not just air. They are carbon dioxide gas.", g5cRow("Bubbles", [C("fizz", "Fizzing", "carbon dioxide")]), F("The bubbles contain carbon dioxide, so they are not just air"), [["carbon dioxide", "a gas found in the air around us"]]),
      ctB("Not all changes with heat are irreversible. Melting is reversible.", g5cRow("Heat", [C("ice", "Melting", "reversible"), C("candle", "Burning", "irreversible")]), F("Heating and melting are reversible because the original materials can be recovered"), [["evidence", "facts that show a claim is true or false"]])
    ], ctClm([
      ["Claim: Ana says painting a rusty nail reverses the rust.", "Is Ana right?", "No, it only protects the iron", "Yes, the rust is undone|oc", "Yes, if painted black|oc", "Not reversed.", "OAK-RUS"],
      ["Claim: Ben says the fizz bubbles are just air.", "Is Ben right?", "No, they contain carbon dioxide", "Yes, only air|oc", "Yes, from stirring|oc", "New gas.", "OAK-MIC"],
      ["Claim: Cal says all metals rust.", "Is Cal right?", "No, aluminium and silver do not rust", "Yes, every metal|oc", "Yes, in the sea only|oc", "Iron, steel.", "OAK-RUS"]
    ]), [
      ["Does painting a rusty nail reverse rusting?", "No", "Yes|oc", "Only with black paint|oc", "No.", "OAK-RUS"],
      ["What is in the bubbles from vinegar and bicarbonate of soda?", "Carbon dioxide", "Only air|fc", "Steam|fc", "Carbon dioxide.", "OAK-MIC"],
      ["Do all metals rust?", "No", "Yes|oc", "Yes, in water|oc", "No.", "OAK-RUS"],
      ["Is rusting irreversible?", "Yes", "No|oc", "Only if painted|oc", "Yes.", "OAK-RUS"],
      ["Is every change with heat irreversible?", "No, melting is reversible", "Yes|oc", "Yes, always|oc", "Not all.", "OAK-BUR"],
      ["What is the best evidence a change is irreversible?", "The original material cannot be recovered", "It was fast|wg", "It looked odd|wg", "Not recovered.", "OAK-BUR"]
    ]),
    ctLv(6, "compare", "compare-three-changes", [
      ctB("Burning, rusting and fizzing each make a new material.", g5cRow("New materials", [C("ash", "Burning", "ash"), C("rustnail", "Rusting", "rust"), C("fizz", "Fizzing", "gas")]), F("These irreversible changes form new materials"), [["fizzing", "making bubbles of gas"]]),
      ctB("Burning is quick and needs a flame. Rusting is slow and needs water and oxygen.", g5cRow("Quick or slow", [C("candle", "Burning", "flame"), C("rustnail", "Rusting", "water and oxygen")]), F("Burning needs fuel, oxygen and heat; rust needs iron or steel with oxygen and water"), [["slow", "takes a long time"]]),
      ctB("Vinegar with bicarbonate of soda makes carbon dioxide gas.", g5cRow("Fizz", [C("vinegar", "Vinegar"), C("bicarb", "Bicarbonate"), C("fizz", "Gas")], -1, true), F("Mixing vinegar with bicarbonate of soda produces carbon dioxide gas"), [["acid", "sour-tasting substance"]])
    ], ctSort("Which change?", "What is needed?", "Needs heat and a flame", "Needs water and oxygen", [["Burning paper", "paper", 0], ["Candle burning", "paper", 0], ["Needs fuel and oxygen", "paper", 0], ["Iron rusting", "paper", 1], ["Steel nail rusting", "paper", 1], ["Needs iron or steel and water", "paper", 1]]), [
      ["Which change makes ash?", "Burning", "Rusting|ms", "Fizzing|ms", "Burning.", "OAK-BUR"],
      ["Which change makes rust?", "Rusting", "Burning|ms", "Fizzing|ms", "Rusting.", "OAK-RUS"],
      ["Which change makes carbon dioxide bubbles?", "Vinegar with bicarbonate of soda", "Rusting|ms", "Melting|ms", "Fizzing.", "OAK-MIC"],
      ["Which needs a flame?", "Burning", "Rusting|ms", "Fizzing|ms", "Burning.", "OAK-BUR"],
      ["Which needs water and oxygen with iron?", "Rusting", "Burning|ms", "Fizzing|ms", "Rusting.", "OAK-RUS"],
      ["What do all three have in common?", "They are irreversible", "They are reversible|ms", "They need ice|ms", "Irreversible.", "OAK-MIC"]
    ]),
    ctLv(7, "classify", "sort-the-evidence", [
      ctB("A flame and ash are clues for burning.", g5cRow("Burning clues", [C("candle", "Flame"), C("ash", "Ash")]), F("Burning produces a flame and usually forms new materials"), [["clue", "a fact that helps you decide"]]),
      ctB("Reddish brown rough patches on iron are a clue for rusting.", g5cRow("Rust clue", [C("rustnail", "Reddish brown")]), F("Rust is a reddish brown material with a rough texture"), [["rough", "not smooth"]]),
      ctB("Bubbles of gas when two things mix are a clue for fizzing.", g5cRow("Fizz clue", [C("fizz", "Bubbles")]), F("Mixing vinegar with bicarbonate of soda produces bubbles of carbon dioxide gas"), [["bubbles", "balls of gas in a liquid"]])
    ], ctPrd("Which change?", [
      ["Orange flames and black ash.", g5cRow("Clue", [C("candle", "Flame"), C("ash", "Ash")]), g5cRow("Answer", [C("ash", "Burning")]), "What change is it?", "Burning", "Rusting", "Fizzing", "Flame and ash."],
      ["Reddish brown, rough patches on an iron gate.", g5cRow("Clue", [C("rustnail", "Rough red")]), g5cRow("Answer", [C("rustnail", "Rusting")]), "What change is it?", "Rusting", "Burning", "Fizzing", "Rust."],
      ["Lots of bubbles when two liquids and powders mix.", g5cRow("Clue", [C("fizz", "Bubbles")]), g5cRow("Answer", [C("fizz", "Fizzing")]), "What change is it?", "Fizzing", "Rusting", "Burning", "Bubbles."]
    ]), [
      ["A flame and ash. Which change?", "Burning", "Rusting|ms", "Melting|ms", "Burning.", "OAK-BUR"],
      ["Reddish brown rough patches on iron. Which change?", "Rusting", "Burning|ms", "Dissolving|ms", "Rusting.", "OAK-RUS"],
      ["Bubbles when vinegar meets bicarbonate of soda. Which change?", "An irreversible reaction", "Melting|ms", "Freezing|ms", "Fizzing.", "OAK-MIC"],
      ["Which is a clue of a new material?", "Rust forming", "Ice melting|ms", "Water freezing|ms", "New.", "OAK-RUS"],
      ["Which is not a clue for burning?", "Rough reddish brown rust", "A flame|ms", "Ash|ms", "Rust is rusting.", "OAK-BUR"],
      ["Which does not make a new gas?", "Rusting a nail", "Mixing vinegar and bicarbonate|ms", "Opening a fizzy drink|ms", "No gas shown.", "OAK-MIC"]
    ]),
    ctLv(8, "explain", "why-irreversible", [
      ctB("A new material forms, so the original material cannot be recovered.", g5cRow("Not recovered", [C("nail", "Iron"), C("rustnail", "Rust")], -1, true), F("Rusting is irreversible because the original material cannot easily be recovered"), [["recovered", "got back"]]),
      ctB("Carbon dioxide gas escapes, so the vinegar and bicarbonate of soda cannot go back.", g5cRow("Escaped", [C("fizz", "Gas escapes")]), F("The changed materials cannot return to their original state"), [["escape", "get away"]]),
      ctB("Bicarbonate of soda and acids in baking make carbon dioxide that makes cakes rise.", g5cRow("Baking", [C("bicarb", "Bicarbonate"), C("bread", "Cake rises")], -1, true), F("Bicarbonate of soda is used in baking to make bread, batter and cakes rise"), [["rise", "get bigger"]])
    ], ctExp("Explain it", "Fill in the missing word.", [
      ["Why.", [["Rusting makes a new ...", "material", "mixture|ms", "state|ms", "Material."], ["The original iron cannot be ...", "recovered", "frozen|ms", "melted|ms", "Recovered."], ["Fizzing makes carbon dioxide ...", "gas", "ice|ms", "metal|ms", "Gas."], ["So these changes are ...", "irreversible", "reversible|ms", "easy|ms", "Irreversible."]]],
      ["Baking.", [["Bicarbonate of soda is a white ...", "powder", "metal|ms", "liquid|ms", "Powder."], ["It is used in baking to make cakes ...", "rise", "sink|td", "vanish|td", "Rise."], ["Vinegar is an ...", "acid", "metal|ms", "gas|ms", "Acid."], ["Bubbles of carbon dioxide are in fizzy ...", "drinks", "metals|ms", "rocks|ms", "Drinks."]]]
    ]), [
      ["Why is rusting irreversible?", "The original material cannot easily be recovered", "It happens in water|wg", "It is slow|wg", "Not recovered.", "OAK-RUS"],
      ["Why is fizzing irreversible?", "The changed materials cannot return to their original state", "It is cold|wg", "It is quick|wg", "No return.", "OAK-MIC"],
      ["What gas forms when vinegar meets bicarbonate of soda?", "Carbon dioxide", "Oxygen|ms", "Smoke|ms", "Carbon dioxide.", "OAK-MIC"],
      ["Why is bicarbonate of soda used in baking?", "It helps bread, batter and cakes rise", "It adds colour only|ms", "It adds salt|ms", "Rise.", "OAK-MIC"],
      ["What is vinegar?", "An acid", "A metal|ms", "A gas|ms", "Acid.", "OAK-MIC"],
      ["Why is burning irreversible?", "It forms new materials that cannot be changed back", "It is hot|wg", "It is bright|wg", "New material.", "OAK-BUR"]
    ]),
    ctLv(9, "order", "steps-in-order", [
      ctB("Rusting in order: clean iron, water and oxygen touch it, a reddish brown layer forms.", tpChain(["Clean iron", "Water and oxygen", "Rust forms"]), F("Rust is a new material formed when iron or steel is exposed to oxygen in the air and water"), [["layer", "a covering"]]),
      ctB("Fizzing in order: put in vinegar, add bicarbonate, bubbles of gas form.", tpChain(["Vinegar", "Add bicarbonate", "Bubbles"]), F("Mixing vinegar with bicarbonate of soda produces carbon dioxide gas bubbles"), [["bubbles", "balls of gas"]]),
      ctB("Burning in order: fuel, oxygen and heat meet, a flame appears, ash is left.", tpChain(["Fuel, oxygen, heat", "Flame", "Ash"]), F("Burning needs fuel, oxygen and heat and usually forms new materials"), [["appears", "shows up"]])
    ], ctPrd("What next?", [
      ["Vinegar has been put in a beaker.", tpChain(["Vinegar", "?"]), tpChain(["Vinegar", "Add bicarbonate"]), "What comes next?", "Add bicarbonate of soda", "Add a flame", "Add iron", "Add soda."],
      ["Bicarbonate of soda meets vinegar.", tpChain(["Mix", "?"]), tpChain(["Mix", "Bubbles of gas"]), "What happens?", "Bubbles of gas form", "Ice forms", "A flame forms", "Gas forms."],
      ["Fuel, oxygen and heat meet.", tpChain(["Fuel, oxygen, heat", "?"]), tpChain(["Fuel, oxygen, heat", "Flame"]), "What happens?", "A flame appears", "Rust forms", "Ice forms", "Burning."]
    ]), [
      ["What comes first in the fizz test?", "Vinegar is put in", "Bubbles form|td", "Gas escapes|td", "First.", "OAK-MIC"],
      ["What comes straight after adding bicarbonate to vinegar?", "Bubbles of gas form", "The vinegar is put in|td", "A flame appears|td", "Bubbles.", "OAK-MIC"],
      ["What comes last in burning paper?", "Ash is left", "A flame appears|td", "Fuel is added|td", "Last.", "OAK-BUR"],
      ["What comes first in burning?", "Fuel, oxygen and heat meet", "Ash is left|td", "A flame goes out|td", "First.", "OAK-BUR"],
      ["What forms last when iron rusts?", "Reddish brown rust", "Clean iron|td", "Shiny paint|td", "Last.", "OAK-RUS"],
      ["What must touch iron before it rusts?", "Water and oxygen", "Only a flame|td", "Only ice|td", "Before.", "OAK-RUS"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says burning needs only a match. It needs fuel, oxygen and heat.", g5cRow("Three needs", [C("paper", "Fuel"), C("steam", "Oxygen"), C("candle", "Heat")]), F("Burning needs fuel, oxygen and enough heat; matches alone are not enough"), [["mistake", "something wrong"]]),
      ctB("Someone says rust is a type of paint. Rust is a new material from iron, water and oxygen.", g5cRow("Rust", [C("rustnail", "Rust")]), F("Rust is a new material formed when iron or steel is exposed to oxygen in the air and water"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says bubbles from fizzing are air. They contain carbon dioxide.", g5cRow("Bubbles", [C("fizz", "Carbon dioxide")]), F("The bubbles contain carbon dioxide, not just air"), [["carbon dioxide", "a gas"]])
    ], ctClm([
      ["Fix it: A match alone is enough for burning.", "What is wrong?", "Burning needs fuel, oxygen and heat", "Nothing is wrong|fc", "It needs water|oc", "Three.", "OAK-BUR"],
      ["Fix it: Rust is a kind of paint.", "What is wrong?", "Rust is a new material", "Nothing is wrong|fc", "Rust is a flame|oc", "New material.", "OAK-RUS"],
      ["Fix it: The fizz bubbles are only air.", "What is wrong?", "They contain carbon dioxide", "Nothing is wrong|fc", "They are steam|oc", "Carbon dioxide.", "OAK-MIC"]
    ]), [
      ["Heating is the same as burning. What is wrong?", "Heating and melting are reversible, burning is not", "Nothing is wrong|fc", "Burning is a state change|oc", "Different.", "OAK-BUR"],
      ["Burning can be reversed. What is wrong?", "Burning cannot be reversed", "Nothing is wrong|fc", "Only paper can|oc", "Not reversible.", "OAK-BUR"],
      ["Every metal rusts. What is wrong?", "Aluminium and silver do not rust", "Nothing is wrong|fc", "Only gold rusts|oc", "Not all.", "OAK-RUS"],
      ["Painting rust reverses it. What is wrong?", "It only protects the iron", "Nothing is wrong|fc", "It turns rust to ash|oc", "Protects.", "OAK-RUS"],
      ["Dissolving is irreversible. What is wrong?", "Dissolving is reversible", "Nothing is wrong|fc", "Dissolving is burning|oc", "Reversible.", "OAK-MRC"],
      ["Smoke and water vapour are the same. What is wrong?", "They are different", "Nothing is wrong|fc", "Both are ash|oc", "Different.", "OAK-BUR"]
    ]),
    ctLv(11, "calculate", "count-the-results", [
      ctB("Count nails. 8 nails in water and 5 rusted. 8 minus 5 leaves 3 not rusted.", tpChain(["8 - 5", "= 3"]), F("Practice count of nails that rusted. " + NOTE), [["rusted", "has rust on it"]]),
      ctB("Add two groups. 4 irreversible and 3 reversible changes make 7.", tpChain(["4 + 3", "= 7"]), F("Practice count of changes. " + NOTE), [["total", "all together"]]),
      ctB("Share spoons. 12 spoons of bicarbonate shared in 3 cups is 4 each.", tpChain(["12 / 3", "= 4"]), F("Practice numbers for fizz tests. " + NOTE), [["share", "split equally"]])
    ], ctPrd("Work it out", [
      ["Eight nails are left in water and five have rusted.", tpChain(["8", "- 5", "?"]), tpChain(["8 - 5", "= 3"]), "How many have not rusted?", "3", "13", "5", "8 minus 5."],
      ["Four changes are irreversible and three are reversible.", tpChain(["4", "+ 3", "?"]), tpChain(["4 + 3", "= 7"]), "How many changes in all?", "7", "1", "12", "4 plus 3."],
      ["Twelve spoons are shared in 3 cups.", tpChain(["12", "/ 3", "?"]), tpChain(["12 / 3", "= 4"]), "How many in each cup?", "4", "36", "9", "12 divided by 3."]
    ]), [
      ["Eight nails in water and five have rusted. How many have not?", "3", "13|cs", "5|cs", "8 - 5.", "OAK-RUS"],
      ["Four irreversible and three reversible changes. How many in all?", "7", "1|cs", "12|cs", "4 + 3.", "OAK-MIC"],
      ["Twelve spoons shared in 3 cups. How many in each cup?", "4", "36|cs", "9|cs", "12 / 3.", "OAK-MIC"],
      ["Six candles burn and two go out. How many still burn?", "4", "8|cs", "12|cs", "6 - 2.", "OAK-BUR"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-RUS"],
      ["What is rust?", "A new material", "The same iron|ms", "Paint|ms", "New.", "OAK-RUS"]
    ]),
    ctLv(12, "joined up", "irreversible-all-together", [
      ctB("Irreversible changes cannot be undone because they make new materials.", g5cRow("New materials", [C("ash", "Ash"), C("rustnail", "Rust"), C("fizz", "Gas")]), F("A new material is formed when a starting material undergoes an irreversible change"), [["irreversible", "cannot be undone"]]),
      ctB("Burning needs fuel, oxygen and heat. Rust needs iron or steel with water and oxygen. Fizzing needs vinegar and bicarbonate of soda.", g5cRow("Needs", [C("candle", "Burning"), C("rustnail", "Rusting"), C("fizz", "Fizzing")]), F("Burning needs fuel, oxygen and heat; rust needs iron or steel with oxygen and water; vinegar with bicarbonate makes carbon dioxide"), [["needs", "must have"]]),
      ctB("Reversible changes such as melting and dissolving are different because the original material comes back.", g5cRow("Different", [C("ice", "Melting", "reversible"), C("ash", "Burning", "irreversible")], -1, true), F("Reversible changes return the material to its original state"), [["original", "the first"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Irreversible.", [["Burning makes new ...", "materials", "mixtures|ms", "states|ms", "Materials."], ["Rust forms from iron, water and ...", "oxygen", "ash|ms", "smoke|ms", "Oxygen."], ["Vinegar and bicarbonate make carbon ...", "dioxide", "monoxide|wg", "metal|wg", "Dioxide."], ["These changes cannot be ...", "undone", "seen|ms", "smelled|ms", "Undone."]]],
      ["Compare.", [["Melting is ...", "reversible", "irreversible|ms", "burning|ms", "Reversible."], ["Dissolving is ...", "reversible", "irreversible|ms", "rusting|ms", "Reversible."], ["Burning is ...", "irreversible", "reversible|ms", "easy|ms", "Irreversible."], ["Rusting is ...", "irreversible", "reversible|ms", "melting|ms", "Irreversible."]]]
    ]), [
      ["What do burning, rusting and fizzing have in common?", "They make new materials and are irreversible", "They can all be undone|ms", "They all need ice|ms", "Irreversible.", "OAK-MIC"],
      ["What does burning need?", "Fuel, oxygen and heat", "Water and ice|ms", "Metal and salt|ms", "Three.", "OAK-BUR"],
      ["What does iron need to rust?", "Oxygen and water", "A flame|ms", "Vinegar|ms", "Both.", "OAK-RUS"],
      ["What is made when vinegar meets bicarbonate of soda?", "Carbon dioxide gas", "Ice|ms", "Ash|ms", "Gas.", "OAK-MIC"],
      ["Which is reversible?", "Dissolving", "Burning|ms", "Rusting|ms", "Reversible.", "OAK-MRC"],
      ["How can we tell a change is irreversible?", "The original materials cannot be recovered", "It is fast|wg", "It is hot|wg", "Not recovered.", "OAK-BUR"]
    ])
  ]);
})();
