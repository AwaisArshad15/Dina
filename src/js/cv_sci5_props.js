// Science Year 5: Grouping materials by their properties (Oak National Academy, Properties, changes and separating materials). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/properties-changes-and-separating-materials/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-PRO", "Properties of materials (Year 5): a material is the substance objects are made from; physical properties are features that can be observed or measured; different materials have different physical properties; scientists test materials; materials can be compared and grouped by simple properties such as rigidity, transparency, electrical conductivity and magnetism; transparent means light passes through so you can see clearly through it; an electrical conductor lets electricity pass through easily; magnetic means attracted to magnets; not all materials of one type, such as wood, metal or plastic, have the same properties", BASE + "properties-of-materials"),
    S("OAK-USE", "Uses of everyday materials (Year 5): scientists test the properties of materials and engineers choose materials for uses based on their physical properties; materials come in different types with different properties; transparent, translucent and opaque describe how much light a material lets through, from most to least; suitable means having properties right for a task", BASE + "uses-of-everyday-materials"),
    S("OAK-THI", "Everyday uses of thermal insulators (Year 5): a thermal insulator is a material that does not let heat pass through easily and a thermal conductor lets heat pass through easily; materials with trapped pockets of air make good thermal insulators; thermal insulators keep hot things hot and also keep cold things cold; oven gloves protect us from heat, a cardboard pizza box keeps contents warm and a cool box keeps contents cold; a comparative test can show which material is most suitable", BASE + "everyday-uses-of-thermal-insulators"),
    S("OAK-SOL", "Soluble and insoluble (Year 5) starter quiz: metal is the best thermal conductor and plastic is a thermal insulator", BASE + "soluble-and-insoluble")
  ];
  const M = [C("wood", "Wood"), C("metal", "Metal"), C("plastic", "Plastic"), C("glass", "Glass"), C("fabric", "Fabric")];

  g5Topic("sci5-props", "mat5", "Properties and changes of materials", "Grouping materials by their properties", SRC, [
    ctLv(1, "recognise", "material-and-property", [
      ctB("A material is the substance an object is made from. A chair is an object and wood is its material.", g5mRow("Material or object", [C("wood", "Wood", "material"), C("mug", "Mug", "object"), C("metal", "Metal", "material")]), F("A material is the substance objects are made from, such as wood, metal or plastic"), [["material", "what an object is made from"]]),
      ctB("A physical property is a feature that can be observed or measured.", g5mRow("Properties", [C("glass", "See through"), C("rubber", "Bends"), C("metal", "Hard")]), F("Physical properties are features that can be observed or measured"), [["property", "a feature of a material"], ["observe", "look at carefully"]]),
      ctB("Different materials have different physical properties.", g5mRow("Different", M.slice(0, 3)), F("Different materials have different physical properties"), [["different", "not the same"]])
    ], ctSort("Material or object?", "Which is which?", "Material", "Object", [["Wood", "paper", 0], ["Metal", "paper", 0], ["Glass", "paper", 0], ["Chair", "paper", 1], ["Pencil", "paper", 1], ["Window", "paper", 1]]), [
      ["What is a material?", "The substance objects are made from", "A tool for measuring|wg", "A place where things are made|wg", "What things are made from.", "OAK-PRO"],
      ["What is a physical property?", "A feature that can be observed or measured", "A shape that cannot change|wg", "A place where it was made|wg", "Observe or measure.", "OAK-PRO"],
      ["Which is a material?", "Plastic", "A bed|ms", "A pencil|ms", "Plastic.", "OAK-USE"],
      ["Which is an object?", "A pencil", "Wood|ms", "Stone|ms", "A pencil.", "OAK-USE"],
      ["Do different materials have the same physical properties?", "No, they have different properties", "Yes, all the same|oc", "Yes, if they look alike|oc", "Different.", "OAK-PRO"],
      ["Which is a physical property of a material?", "Transparency", "Its price|wg", "Its owner|wg", "Seen through.", "OAK-USE"]
    ]),
    ctLv(2, "observe", "see-through-and-magnetic", [
      ctB("Transparent means light passes through and you can see clearly through it.", g5mRow("Transparent", [C("glass", "Glass", "transparent")]), F("Transparent means light passes through so you can see clearly through it"), [["transparent", "you can see clearly through it"]]),
      ctB("Translucent lets some light through. Opaque lets no light through. From most light to least: transparent, translucent, opaque.", g5mRow("Light let through", [C("glass", "Transparent"), C("fabric", "Translucent"), C("wood", "Opaque")], -1, true), F("From most light to least the order is transparent, translucent, opaque"), [["translucent", "lets some light through"], ["opaque", "lets no light through"]]),
      ctB("A magnetic material is attracted to magnets.", g5mRow("Magnetic", [C("magnet", "Magnet"), C("clip", "Steel clip", "attracted")]), F("Magnetic means attracted to magnets"), [["magnetic", "attracted to magnets"]])
    ], ctSort("Which light group?", "How much light does it let through?", "Lets light through", "Does not let light through", [["Clear glass", "paper", 0], ["Clear plastic", "paper", 0], ["Window pane", "paper", 0], ["Wood", "paper", 1], ["Stone", "paper", 1], ["Metal", "paper", 1]]), [
      ["What does transparent mean?", "Light passes through so you can see clearly", "It cannot be seen|wg", "It is very hard|wg", "See clearly through.", "OAK-PRO"],
      ["What does magnetic mean?", "Attracted to magnets", "Pushed away from a hot place|wg", "Very heavy|wg", "Attracted.", "OAK-PRO"],
      ["Which lets the most light through?", "Transparent", "Opaque|td", "Translucent|td", "Most.", "OAK-USE"],
      ["Which lets the least light through?", "Opaque", "Transparent|td", "Translucent|td", "Least.", "OAK-USE"],
      ["Which is the middle one in the light order?", "Translucent", "Transparent|td", "Opaque|td", "Middle.", "OAK-USE"],
      ["Which is an electrical conductor?", "Metal", "Plastic|ms", "Wood|ms", "Metal.", "OAK-USE"]
    ]),
    ctLv(3, "apply", "test-a-property", [
      ctB("Scientists test materials to find their properties.", g5mRow("Test it", [C("glass", "Light test"), C("magnet", "Magnet test"), C("metal", "Conduction test")]), F("Scientists test materials to investigate their properties"), [["test", "a way to find something out"]]),
      ctB("To test transparency, look through the material. To test magnetism, hold a magnet near it.", g5mRow("Two tests", [C("glass", "Look through"), C("magnet", "Hold a magnet")]), F("Materials can be compared and grouped by simple properties: rigidity, transparency, electrical conductivity and magnetism"), [["compare", "say how things are alike and different"]]),
      ctB("Name the object and its material, such as a steel paperclip.", g5mRow("Object and material", [C("clip", "Paperclip", "object"), C("metal", "Steel", "material")], -1, true), F("Name both the object and the material it is made from, for example a steel paperclip"), [["steel", "a strong metal"]])
    ], ctExp("Which test?", "Fill in the missing word.", [
      ["Pick the test.", [["To find out if a material is transparent, look ... it", "through", "at the edge of|ms", "away from|ms", "Through."], ["To find out if it is magnetic, hold a ... near it", "magnet", "torch|ms", "feather|ms", "Magnet."], ["To compare materials we test their ...", "properties", "owners|wg", "prices|wg", "Properties."], ["We group materials by what we found in the ...", "tests", "stories|wg", "pictures|wg", "Tests."]]],
      ["Name them.", [["A steel paperclip: steel is the ...", "material", "object|ms", "property|ms", "Material."], ["A steel paperclip: paperclip is the ...", "object", "material|ms", "property|ms", "Object."], ["Being attracted to a magnet is a ...", "property", "object|ms", "tool|ms", "Property."], ["Materials can be compared and ...", "grouped", "forgotten|wg", "hidden|wg", "Grouped."]]]
    ]), [
      ["Which test shows if a material is magnetic?", "Hold a magnet near it", "Look through it|ms", "Weigh it on a scale|ms", "Magnet.", "OAK-PRO"],
      ["Which test shows if a material is transparent?", "Look through it", "Hold a magnet near it|ms", "Heat it in a flame|ms", "Look through.", "OAK-PRO"],
      ["In a steel paperclip, what is steel?", "The material", "The object|ms", "The property|ms", "Material.", "OAK-PRO"],
      ["In a steel paperclip, what is the paperclip?", "The object", "The material|ms", "The test|ms", "Object.", "OAK-PRO"],
      ["Why do scientists test materials?", "To investigate their properties", "To make them break|wg", "To change their name|wg", "Investigate.", "OAK-PRO"],
      ["Why name both an object and its material?", "To tell the two apart", "To make the name longer|wg", "Because they are the same thing|oc", "Tell apart.", "OAK-PRO"]
    ]),
    ctLv(4, "infer", "predict-the-result", [
      ctB("Predict before you test. A glass window lets light through, so we expect it to be transparent.", g5mRow("Predict", [C("glass", "Glass", "transparent?")]), F("Different materials have different physical properties, and scientists test them"), [["predict", "say what you think will happen"]]),
      ctB("Metals are good electrical conductors. So a metal spoon is likely to let electricity through.", g5mRow("Predict", [C("metal", "Metal", "conductor?")]), F("An electrical conductor is a material that lets electricity pass through it easily; metal is an electrical conductor"), [["conductor", "lets electricity pass through"]]),
      ctB("Metal is the best thermal conductor and plastic is a thermal insulator.", g5mRow("Heat", [C("metal", "Metal", "conducts heat"), C("plastic", "Plastic", "insulates")], -1, true), F("Metal is the best thermal conductor and plastic is a thermal insulator"), [["thermal", "to do with heat"]])
    ], ctPrd("What will happen?", [
      ["A material is held up to a window and you can see clearly through it.", g5mRow("Test", [C("glass", "Held up")]), g5mRow("Result", [C("glass", "Transparent")]), "What do we call it?", "Transparent", "Opaque", "Magnetic", "Clear view."],
      ["A metal spoon is added to a circuit.", g5mRow("Test", [C("metal", "Spoon in circuit")]), g5mRow("Result", [C("bulbmat", "Bulb lights")]), "What will the bulb do?", "Light up", "Stay off", "Melt the spoon", "Metal conducts."],
      ["A plastic ruler is added to a circuit.", g5mRow("Test", [C("plastic", "Ruler in circuit")]), g5mRow("Result", [C("bulbmat", "No light")]), "What will the bulb do?", "Stay off", "Light up", "Get brighter", "Not a conductor."]
    ]), [
      ["A wooden block is held up to the light and no light comes through. What is it?", "Opaque", "Transparent|ms", "Translucent|ms", "No light.", "OAK-USE"],
      ["Which material is likely to conduct electricity?", "Metal", "Wood|ms", "Plastic|ms", "Metal.", "OAK-USE"],
      ["Which is a thermal insulator?", "Plastic", "Metal|ms", "Steel|ms", "Plastic.", "OAK-SOL"],
      ["Which is the best thermal conductor?", "Metal", "Plastic|ms", "Wood|ms", "Metal.", "OAK-SOL"],
      ["A clear window lets light through. Which word fits?", "Transparent", "Opaque|ms", "Magnetic|ms", "Transparent.", "OAK-PRO"],
      ["A magnet is held near a steel clip. What is likely?", "The clip is attracted", "The clip glows|oc", "The clip turns clear|oc", "Attracted.", "OAK-PRO"]
    ]),
    ctLv(5, "evidence", "same-type-different-properties", [
      ctB("Not all wood, metal or plastic has the same properties.", g5mRow("Same type, different", [C("wood", "Wood"), C("metal", "Metal"), C("plastic", "Plastic")]), F("A common misconception is that all materials of one type, such as wood, metal or plastic, have the same properties"), [["misconception", "an idea that is not correct"]]),
      ctB("Compare different objects made from the same type of material to see the differences.", g5mRow("Compare", [C("plastic", "Bottle"), C("plastic", "Ruler")]), F("The lesson compares different objects made from the same material type"), [["evidence", "facts that show a claim is true or false"]]),
      ctB("Materials come in types, and the types can have different properties.", g5mRow("Types", [C("wood", "Soft wood"), C("wood", "Hard wood")]), F("Some materials come in types with different properties"), [["type", "a kind"]])
    ], ctClm([
      ["Claim: Omar says all plastics are the same.", "Is Omar right?", "No, materials come in types with different properties", "Yes, all plastics are identical|oc", "Yes, if they are the same colour|oc", "Types differ.", "OAK-USE"],
      ["Claim: Ruth says all metals are magnetic.", "Is Ruth right?", "Not necessarily, test each one", "Yes, every metal is|oc", "Yes, but only shiny ones|oc", "Test.", "OAK-PRO"],
      ["Claim: Kai says we can tell a material's properties without testing.", "Is Kai right?", "No, scientists test materials to find their properties", "Yes, just by its name|oc", "Yes, by its price|oc", "Test it.", "OAK-PRO"]
    ]), [
      ["Do all materials of one type have the same properties?", "No", "Yes|oc", "Yes, if they come from one shop|oc", "No.", "OAK-USE"],
      ["How can we find out the properties of a material?", "Test it", "Guess from its name|wg", "Ask its owner|wg", "Test.", "OAK-PRO"],
      ["Are all metals the same?", "No, metals can differ", "Yes, exactly the same|oc", "Yes, in every way|oc", "Differ.", "OAK-USE"],
      ["What do we compare to show wood can differ?", "Different objects made from wood", "Only one wooden object|wg", "Only plastic objects|wg", "Compare objects.", "OAK-USE"],
      ["What is the best evidence for a property?", "A result from a test", "A guess|wg", "What it is called|wg", "Test result.", "OAK-PRO"],
      ["Does the name of a material tell you all its properties?", "No, tests help find them", "Yes, always|oc", "Yes, if the name is short|oc", "No.", "OAK-USE"]
    ]),
    ctLv(6, "compare", "conductor-or-insulator", [
      ctB("A thermal conductor lets heat pass through easily. A thermal insulator does not.", g5mRow("Heat", [C("metal", "Conductor"), C("fabric", "Insulator")], -1, true), F("A thermal insulator does not let heat pass through easily; a thermal conductor lets heat pass through easily"), [["insulator", "does not let heat pass through easily"]]),
      ctB("An electrical conductor lets electricity pass through. An electrical insulator does not.", g5mRow("Electricity", [C("metal", "Conductor"), C("plastic", "Insulator")], -1, true), F("An electrical conductor lets electricity pass through easily; an electrical insulator does not"), [["electrical", "to do with electricity"]]),
      ctB("Materials with trapped pockets of air make good thermal insulators.", g5mRow("Air pockets", [C("fabric", "Thick fabric", "trapped air")]), F("Materials with trapped pockets of air make good thermal insulators"), [["trapped", "held in"]])
    ], ctSort("Conductor or insulator of heat?", "Which group is it in?", "Thermal conductor", "Thermal insulator", [["Metal", "paper", 0], ["Metal spoon", "paper", 0], ["Steel pan", "paper", 0], ["Plastic", "paper", 1], ["Thick fabric", "paper", 1], ["Trapped air", "paper", 1]]), [
      ["What is a thermal insulator?", "A material that does not let heat pass through easily", "A material that lets heat pass through easily|ms", "A material that is magnetic|ms", "Does not.", "OAK-THI"],
      ["What is a thermal conductor?", "A material that lets heat pass through easily", "A material that does not let heat through|ms", "A material that is see through|ms", "Lets heat.", "OAK-THI"],
      ["What makes good thermal insulators?", "Materials with trapped pockets of air", "Materials with no air|ms", "Only shiny materials|ms", "Trapped air.", "OAK-THI"],
      ["Which is the best thermal conductor?", "Metal", "Plastic|ms", "Thick fabric|ms", "Metal.", "OAK-SOL"],
      ["Which lets electricity pass through easily?", "An electrical conductor", "An electrical insulator|ms", "A transparent material|ms", "Conductor.", "OAK-PRO"],
      ["Which is a thermal insulator?", "Plastic", "Metal|ms", "Silver|ms", "Plastic.", "OAK-SOL"]
    ]),
    ctLv(7, "classify", "group-by-a-property", [
      ctB("Group materials by one property at a time, such as transparent or not.", g5mRow("Group", [C("glass", "Glass"), C("wood", "Wood")], -1, true), F("Materials can be compared and grouped by their physical properties"), [["group", "put together by a shared feature"]]),
      ctB("Place a material by its result in a test. Attracted to a magnet means magnetic.", g5mRow("Test result", [C("clip", "Attracted"), C("wood", "Not attracted")], -1, true), F("Magnetic means attracted to magnets"), [["result", "what a test found out"]]),
      ctB("A material can belong to more than one group.", g5mRow("Two groups", [C("metal", "Magnetic?", "and conductor")]), F("Different materials have different physical properties, so each can be grouped in different ways"), [["more than one", "two or more"]])
    ], ctPrd("Which group?", [
      ["A material lets light through and you see clearly through it.", g5mRow("Clue", [C("glass", "Clear view")]), g5mRow("Group", [C("glass", "Transparent")]), "Which group is it?", "Transparent", "Opaque", "Magnetic", "Clear."],
      ["A material lets no light through.", g5mRow("Clue", [C("wood", "No light")]), g5mRow("Group", [C("wood", "Opaque")]), "Which group is it?", "Opaque", "Transparent", "Translucent", "No light."],
      ["A material is attracted to a magnet.", g5mRow("Clue", [C("clip", "Attracted")]), g5mRow("Group", [C("magnet", "Magnetic")]), "Which group is it?", "Magnetic", "Transparent", "Insulator", "Attracted."]
    ]), [
      ["A material lets no light through. Which group?", "Opaque", "Transparent|ms", "Translucent|ms", "No light.", "OAK-USE"],
      ["A material lets some light through. Which group?", "Translucent", "Opaque|ms", "Transparent|ms", "Some light.", "OAK-USE"],
      ["A material is attracted to a magnet. Which group?", "Magnetic", "Transparent|ms", "Insulator|ms", "Attracted.", "OAK-PRO"],
      ["A material lets electricity pass through easily. Which group?", "Electrical conductor", "Electrical insulator|ms", "Opaque|ms", "Conductor.", "OAK-PRO"],
      ["A material does not let heat pass through easily. Which group?", "Thermal insulator", "Thermal conductor|ms", "Magnetic|ms", "Insulator.", "OAK-THI"],
      ["Can one material be in more than one group?", "Yes", "No, only one|oc", "Only if it is metal|oc", "Yes.", "OAK-PRO"]
    ]),
    ctLv(8, "explain", "why-this-material", [
      ctB("Engineers choose materials for a use based on their properties.", g5mRow("Choose", [C("glove", "Oven glove", "heat insulator")]), F("Engineers choose materials for different uses based on their physical properties"), [["engineer", "a person who designs and builds things"], ["suitable", "right for the job"]]),
      ctB("Oven gloves protect us from heat. A cardboard pizza box keeps contents warm. A cool box keeps contents cold.", g5mRow("Uses", [C("glove", "Oven glove"), C("mug", "Pizza box", "keeps warm"), C("plastic", "Cool box", "keeps cold")]), F("Oven gloves protect us from heat, a cardboard pizza box keeps contents warm and a cool box keeps contents cold"), [["protect", "keep safe"]]),
      ctB("Thermal insulators keep cold things cold as well as hot things hot.", g5mRow("Both ways", [C("mug", "Hot drink"), C("plastic", "Cold drink")], -1, true), F("Thermal insulators can also keep cold things cold"), [["both", "the two together"]])
    ], ctExp("Why that material?", "Fill in the missing word.", [
      ["Choosing.", [["Engineers choose materials by their physical ...", "properties", "colours only|ms", "prices only|ms", "Properties."], ["Oven gloves need a thermal ...", "insulator", "conductor|ms", "magnet|ms", "Insulator."], ["A good material for oven gloves is thick ...", "fabric", "metal|ms", "glass|ms", "Fabric."], ["Thick fabric holds trapped ...", "air", "water|ms", "metal|ms", "Air."]]],
      ["Using.", [["A cool box keeps contents ...", "cold", "hot|td", "wet|ms", "Cold."], ["A pizza box keeps contents ...", "warm", "frozen|td", "dry|ms", "Warm."], ["Oven gloves protect us from ...", "heat", "light|ms", "sound|ms", "Heat."], ["Scientists test and engineers ... materials", "choose", "hide|wg", "break|wg", "Choose."]]]
    ]), [
      ["Who chooses materials for uses based on their properties?", "Engineers", "Nobody|wg", "Only owners|wg", "Engineers.", "OAK-USE"],
      ["Why are oven gloves made from thick fabric?", "It is a thermal insulator", "It is a thermal conductor|ms", "It is magnetic|ms", "Insulator.", "OAK-THI"],
      ["What do oven gloves protect us from?", "Heat", "Light|ms", "Magnets|ms", "Heat.", "OAK-THI"],
      ["What does a cool box keep?", "Contents cold", "Contents hot|td", "Contents bright|ms", "Cold.", "OAK-THI"],
      ["Can thermal insulators keep cold things cold?", "Yes", "No, only hot things warm|oc", "Only in winter|oc", "Yes.", "OAK-THI"],
      ["Why do trapped pockets of air help insulate?", "Materials with trapped air make good thermal insulators", "Air is a good thermal conductor|ms", "Air is magnetic|ms", "Trapped air.", "OAK-THI"]
    ]),
    ctLv(9, "order", "from-most-to-least", [
      ctB("Order by how much light passes through: transparent, translucent, opaque.", g5mRow("Most to least light", [C("glass", "Transparent"), C("fabric", "Translucent"), C("wood", "Opaque")], -1, true), F("From most light to least the order is transparent, translucent, opaque"), [["order", "put in a line"]]),
      ctB("An investigation has steps. First plan, then test, then record, then conclude.", tpChain(["Plan", "Test", "Record", "Conclude"]), F("Scientists test materials to investigate their properties, then use the results"), [["record", "write down"]]),
      ctB("Match the use to the property. Choose a material, test it, then check it suits the job.", tpChain(["Need", "Property", "Test", "Choose"]), F("Investigation results help explain why materials suit particular uses"), [["investigation", "a way of finding out"]])
    ], ctPrd("Which comes next?", [
      ["The most light passes through glass. Next is a material that lets less.", g5mRow("Order", [C("glass", "Transparent")]), g5mRow("Next", [C("glass", "Transparent"), C("fabric", "Translucent")], -1, true), "Which is next?", "Translucent", "Opaque", "Magnetic", "Transparent then translucent."],
      ["A material lets some light through. A lesser one lets none.", g5mRow("Order", [C("fabric", "Translucent")]), g5mRow("Next", [C("fabric", "Translucent"), C("wood", "Opaque")], -1, true), "Which is next?", "Opaque", "Transparent", "Translucent", "Then opaque."],
      ["You have tested a material and have a result.", tpChain(["Test", "Result", "?"]), tpChain(["Test", "Result", "Choose"]), "What can engineers do with the result?", "Choose a material for a use", "Forget it", "Change the result", "Use results."]
    ]), [
      ["Which order goes from most light to least?", "Transparent, translucent, opaque", "Opaque, translucent, transparent|td", "Translucent, opaque, transparent|td", "Most to least.", "OAK-USE"],
      ["Which lets the least light through?", "Opaque", "Transparent|td", "Translucent|td", "Least.", "OAK-USE"],
      ["Which comes straight after transparent?", "Translucent", "Opaque|td", "Magnetic|ms", "Translucent.", "OAK-USE"],
      ["What do engineers do with test results?", "Choose materials for uses", "Hide them|wg", "Ignore them|wg", "Choose.", "OAK-USE"],
      ["What do scientists do first with an unknown material?", "Test its properties", "Throw it away|wg", "Paint it|wg", "Test.", "OAK-PRO"],
      ["After a test, what do we do with the result?", "Compare and group the materials", "Forget the result|wg", "Change the result|wg", "Compare and group.", "OAK-PRO"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says all metals are the same. Metals can differ.", g5mRow("Metals", [C("metal", "Metal"), C("clip", "Another metal")]), F("Materials come in types with different properties"), [["mistake", "something wrong"]]),
      ctB("Someone says plastic is a good thermal conductor. Plastic is a thermal insulator.", g5mRow("Plastic", [C("plastic", "Plastic", "insulator")]), F("Plastic is a thermal insulator and metal is the best thermal conductor"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says thermal insulators only keep warm things warm. They also keep cold things cold.", g5mRow("Both", [C("mug", "Warm"), C("plastic", "Cold")]), F("Thermal insulators can also keep cold things cold"), [["only", "and nothing else"]])
    ], ctClm([
      ["Fix it: Plastic is a good thermal conductor.", "What is wrong?", "Plastic is a thermal insulator", "Nothing is wrong|fc", "Plastic is magnetic|oc", "Insulator.", "OAK-SOL"],
      ["Fix it: Thermal insulators only keep warm things warm.", "What is wrong?", "They can also keep cold things cold", "Nothing is wrong|fc", "They only work on liquids|oc", "Both ways.", "OAK-THI"],
      ["Fix it: All wood has the same properties.", "What is wrong?", "Materials come in types with different properties", "Nothing is wrong|fc", "Wood has no properties|oc", "Types differ.", "OAK-USE"]
    ]), [
      ["Opaque means you can see clearly through it. What is wrong?", "Transparent means that; opaque lets no light through", "Nothing is wrong|fc", "Opaque means magnetic|oc", "Opaque.", "OAK-USE"],
      ["Magnetic means a material is see through. What is wrong?", "Magnetic means attracted to magnets", "Nothing is wrong|fc", "Magnetic means very hard|oc", "Attracted.", "OAK-PRO"],
      ["Metal is a good thermal insulator. What is wrong?", "Metal is the best thermal conductor", "Nothing is wrong|fc", "Metal is see through|oc", "Conductor.", "OAK-SOL"],
      ["A paperclip is a material. What is wrong?", "A paperclip is an object made from a material", "Nothing is wrong|fc", "A paperclip is a property|oc", "Object.", "OAK-PRO"],
      ["Engineers only test and never choose. What is wrong?", "Engineers choose materials; scientists test them", "Nothing is wrong|fc", "Neither does anything|oc", "Choose.", "OAK-USE"],
      ["Trapped air makes a bad insulator. What is wrong?", "Materials with trapped pockets of air make good insulators", "Nothing is wrong|fc", "Air is a metal|oc", "Good.", "OAK-THI"]
    ]),
    ctLv(11, "calculate", "count-and-compare", [
      ctB("Count a group. Four of 10 test materials are transparent, so the other six are not.", tpChain(["10 - 4", "= 6"]), F("Materials can be compared and grouped by simple properties. " + NOTE), [["total", "all together"]]),
      ctB("Two groups add up. 3 magnetic plus 5 not magnetic is 8 materials.", tpChain(["3 + 5", "= 8"]), F("Materials are grouped by whether they are attracted to magnets. " + NOTE), [["add", "put together"]]),
      ctB("A table can show how many materials fit each property.", tpChain(["Transparent 4", "Opaque 6"]), F("Results of tests are used to compare and group materials. " + NOTE), [["table", "rows and columns of results"]])
    ], ctPrd("Count the groups", [
      ["Ten test materials. Four are transparent.", tpChain(["10", "- 4", "?"]), tpChain(["10 - 4", "= 6"]), "How many are not transparent?", "6", "14", "4", "10 minus 4."],
      ["Three are magnetic and five are not.", tpChain(["3", "+ 5", "?"]), tpChain(["3 + 5", "= 8"]), "How many materials in all?", "8", "2", "15", "3 plus 5."],
      ["Each of 6 groups has 3 materials.", tpChain(["6", "x 3", "?"]), tpChain(["6 x 3", "= 18"]), "How many materials in all?", "18", "9", "3", "6 times 3."]
    ]), [
      ["Ten test materials. Four are transparent. How many are not?", "6", "14|cs", "4|cs", "10 - 4.", "OAK-PRO"],
      ["Three are magnetic and five are not. How many in all?", "8", "2|cs", "15|cs", "3 + 5.", "OAK-PRO"],
      ["Each of 6 groups has 3 materials. How many in all?", "18", "9|cs", "3|cs", "6 x 3.", "OAK-PRO"],
      ["12 materials are tested. 5 are conductors. How many are not?", "7", "17|cs", "5|cs", "12 - 5.", "OAK-PRO"],
      ["Are these counts results from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-PRO"],
      ["What do we call the sorting of materials by a shared property?", "Grouping", "Hiding|wg", "Breaking|wg", "Grouping.", "OAK-PRO"]
    ]),
    ctLv(12, "joined up", "properties-all-together", [
      ctB("A material is what an object is made from. Its physical properties can be observed or measured.", g5mRow("Material", [C("wood", "Wood")]), F("Physical properties are features that can be observed or measured"), [["property", "a feature of a material"]]),
      ctB("We test materials, compare them and group them by properties such as transparency, magnetism and conductivity.", g5mRow("Group them", [C("glass", "Transparent"), C("magnet", "Magnetic"), C("metal", "Conductor")]), F("Materials can be compared and grouped by simple properties"), [["conductivity", "how easily something lets energy pass through"]]),
      ctB("Engineers use the properties to choose the right material for each job.", g5mRow("Use", [C("glove", "Oven glove"), C("plastic", "Cool box")], -1, true), F("Engineers choose materials for different uses based on their physical properties"), [["suitable", "right for the job"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Properties.", [["Transparent materials let ... through", "light", "heat only|ms", "sound only|ms", "Light."], ["Magnetic materials are attracted to ...", "magnets", "mirrors|wg", "plastic|wg", "Magnets."], ["Metals are electrical ...", "conductors", "insulators|ms", "mirrors|wg", "Conductors."], ["Plastic is a thermal ...", "insulator", "conductor|ms", "magnet|wg", "Insulator."]]],
      ["Using them.", [["Scientists ... materials to find properties", "test", "paint|wg", "hide|wg", "Test."], ["Engineers ... materials for jobs", "choose", "forget|wg", "break|wg", "Choose."], ["Oven gloves need a thermal ...", "insulator", "conductor|ms", "magnet|ms", "Insulator."], ["Trapped air makes a good ...", "insulator", "conductor|ms", "magnet|ms", "Insulator."]]]
    ]), [
      ["In a wooden chair, what is the wood?", "The material the object is made from", "A tool|wg", "A test|wg", "Made from.", "OAK-PRO"],
      ["Which words order light from most to least?", "Transparent, translucent, opaque", "Opaque, transparent, translucent|td", "Translucent, opaque, transparent|td", "Most to least.", "OAK-USE"],
      ["What is the best thermal conductor?", "Metal", "Plastic|ms", "Thick fabric|ms", "Metal.", "OAK-SOL"],
      ["Which materials make good thermal insulators?", "Materials with trapped pockets of air", "Materials with no air|ms", "Only metals|ms", "Trapped air.", "OAK-THI"],
      ["Who chooses materials for uses by their properties?", "Engineers", "Nobody|wg", "Only magnets|wg", "Engineers.", "OAK-USE"],
      ["Do all materials of one type have the same properties?", "No", "Yes|oc", "Yes, always|oc", "No.", "OAK-USE"]
    ])
  ]);
})();
