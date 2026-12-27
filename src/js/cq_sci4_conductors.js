// Science Year 4: Conductors and insulators (Oak National Academy, Simple electrical circuits). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const SRC = [
    S("OAK-CI", "Electrical conductors and insulators (Year 4): a conductor is a material that allows electricity to pass through it easily and an insulator does not; metals are the best materials for conducting electricity; some minerals conduct electricity when dissolved in water; examples of insulators are plastic, rubber, wood, glass and air; an insulator in a circuit with a motor means the motor does not turn", BASE + "electrical-conductors-and-insulators"),
    S("OAK-CT", "Electrical conductors: testing (Year 4): all metals conduct electricity but some metals are better conductors than others; materials are chosen for particular jobs based on their properties; pupils test materials for conductivity", BASE + "electrical-conductors-testing"),
    S("OAK-WE", "Working with electricity (Year 4): electrical cables are metal because metals are conductors; cables in homes are coated in plastic because plastic is an insulator; insulators around circuits and wires help prevent electric shocks; scientists find out which metals conduct electricity best", BASE + "working-with-electricity"),
    S("OAK-CU", "Choosing and using conductors and insulators (Year 6, non-statutory): scientists and engineers choose insulators and conductors for different parts of an appliance; insulators help keep us safe from the dangerous effects of electricity flowing through conductors", BASE + "choosing-and-using-conductors-and-insulators-non-statutory"),
    S("OAK-BC", "Building simple circuits (Year 4): a complete circuit forms when all components are connected correctly; a circuit with a gap is incomplete", BASE + "building-simple-circuits")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";

  gkTopic("sci4-conductors", "electricity", "Electricity", "Conductors and insulators", SRC, [
    ctLv(1, "recognise", "conductor-or-insulator", [
      ctB("An electrical conductor is a material that lets electricity pass through it easily.", gcCir("A conductor", "test", "metal", "on"), F("An electrical conductor is a material that allows electricity to pass through it easily"), [["conductor", "lets electricity pass easily"]]),
      ctB("An electrical insulator is a material that does not let electricity pass through it easily.", gcCir("An insulator", "test", "plastic", "off"), F("An electrical insulator is a material that does not allow electricity to pass through it easily"), [["insulator", "does not let electricity pass easily"]]),
      ctB("Metals are the best materials for conducting electricity. Plastic, rubber, wood, glass and air are insulators.", T3([["Conductors", "Metals"], ["Insulators", "Plastic, rubber, wood, glass, air"]], "Two groups", ["#c8761f", "#2f5fd0"]), F("Metals are the best materials for conducting electricity; plastic, rubber, wood, glass and air are insulators"), [["material", "what an object is made from"]])
    ], ctSort("Conductor or insulator?", "Does electricity pass through easily?", "Conductor", "Insulator", [["Metal spoon", "paper", 0], ["Copper", "paper", 0], ["Tungsten", "paper", 0], ["Rubber band", "paper", 1], ["Wooden block", "paper", 1], ["Plastic", "paper", 1]]), [
      ["What does an electrical conductor do?", "Lets electricity pass through easily", "Stops electricity easily|td", "Makes electricity|wg", "Passes it.", "OAK-CI"],
      ["What does an electrical insulator do?", "Does not let electricity pass through easily", "Lets electricity pass easily|td", "Makes electricity|wg", "Blocks it.", "OAK-CI"],
      ["Which is the best material for conducting electricity?", "Metal", "Wood|ms", "Plastic|ms", "Metal.", "OAK-CI"],
      ["Which is an insulator?", "Rubber", "Metal|ms", "Copper|ms", "Rubber.", "OAK-CI"],
      ["Which clear material is an insulator?", "Glass", "Metal|ms", "Copper|ms", "Glass.", "OAK-CI"],
      ["What is a material?", "What an object is made from", "A kind of circuit|wg", "A kind of switch|wg", "Made from.", "OAK-CI"]
    ]),
    ctLv(2, "observe", "testing-a-material", [
      ctB("Test a material. Put it in a gap in the circuit and see if the bulb lights.", gcCir("A test", "test", "material", "off"), F("Pupils will test materials for conductivity"), [["test", "try to find out"]]),
      ctB("If the bulb lights, the material is a conductor.", gcCir("Bulb lit", "test", "metal", "on"), F("An electrical conductor is a material that allows electricity to pass through it easily"), [["lit", "shining"]]),
      ctB("If the bulb stays off, the material is an insulator.", gcCir("Bulb off", "test", "rubber", "off"), F("An electrical insulator is a material that does not allow electricity to pass through it easily"), [["stays off", "does not light"]])
    ], ctSort("Bulb lit or off?", "What do you expect in the test?", "Bulb lights", "Bulb stays off", [["Metal spoon in the gap", "paper", 0], ["Copper in the gap", "paper", 0], ["Tungsten in the gap", "paper", 0], ["Fabric cloth in the gap", "paper", 1], ["Glass in the gap", "paper", 1], ["Wooden block in the gap", "paper", 1]]), [
      ["Where is the material put to test it?", "In a gap in the circuit", "Next to the bulb only|wg", "In the cell|wg", "Gap.", "OAK-CT"],
      ["What does a lit bulb tell you about the material?", "It is a conductor", "It is an insulator|td", "It is a shadow|wg", "Conductor.", "OAK-CI"],
      ["What does a bulb that stays off tell you?", "The material is an insulator", "The material is a conductor|td", "The cell is bigger|wg", "Insulator.", "OAK-CI"],
      ["What happens to a motor if an insulator is in its circuit?", "The motor does not turn", "The motor turns faster|td", "The motor turns|fc", "Blocked.", "OAK-CI"],
      ["Which material makes the bulb light?", "A metal spoon", "A wooden block|ms", "Fabric cloth|ms", "Metal.", "OAK-CI"],
      ["Which material leaves the bulb off?", "A rubber band", "A metal spoon|ms", "Copper|ms", "Rubber.", "OAK-CI"]
    ]),
    ctLv(3, "apply", "an-insulator-in-the-circuit", [
      ctB("Put an insulator into a circuit with a motor. The motor does not turn.", gcCir("Insulator", "loop", "off", "motor"), F("If an electrical insulator is included in a circuit with a motor, the motor does not turn"), [["include", "put in"]]),
      ctB("The insulator does not let electricity pass easily, so the circuit does not work.", tpChain(["Insulator in the loop", "Electricity blocked", "Motor does not turn"]), F("An electrical insulator is a material that does not allow electricity to pass through it easily"), [["blocked", "stopped"]]),
      ctB("Swap in a conductor and electricity passes easily, so the motor turns.", gcCir("Conductor", "loop", "on", "motor"), F("An electrical conductor is a material that allows electricity to pass through it easily"), [["swap", "change one for another"]])
    ], ctExp("In the circuit", "Say what happens.", [
      ["Insulator.", [["An insulator in a motor circuit means the motor...", "does not turn", "turns faster|td", "turns slowly|td", "Blocked."], ["An insulator does not let electricity... easily", "pass", "stop|td", "grow|wg", "Pass."], ["So the circuit does not...", "work", "stop being a circuit|wg", "grow|wg", "Work."], ["Rubber, plastic, wood, glass and air are...", "insulators", "conductors|td", "cells|wg", "Insulators."]]],
      ["Conductor.", [["A conductor lets electricity pass...", "easily", "slowly only|td", "never|oc", "Easily."], ["With a conductor the motor...", "turns", "stays still|td", "melts|wg", "Turns."], ["Metals are the best...", "conductors", "insulators|td", "cells|wg", "Conductors."], ["A metal spoon in the gap makes the bulb...", "light", "stay off|td", "break|wg", "Light."]]]
    ]), [
      ["What does the motor do with an insulator in its circuit?", "It does not turn", "It turns|fc", "It turns faster|td", "Blocked.", "OAK-CI"],
      ["What does a conductor in the circuit let the motor do?", "Turn", "Stop|td", "Melt|wg", "Conduct.", "OAK-CI"],
      ["Which materials are insulators?", "Rubber and plastic", "Metal and copper|ms", "Tungsten only|ms", "Insulators.", "OAK-CI"],
      ["Which of these is the best conductor of electricity?", "A metal spoon", "A wooden block|ms", "A rubber band|ms", "Metal.", "OAK-CI"],
      ["Is air an insulator?", "Yes", "No|oc", "Only in a bulb|oc", "Insulator.", "OAK-CI"],
      ["What lets electricity pass through easily?", "A conductor", "An insulator|td", "A shadow|wg", "Conductor.", "OAK-CI"]
    ]),
    ctLv(4, "infer", "predict-the-test", [
      ctB("Predict the test. A metal spoon in the gap makes the bulb light.", gcCir("Metal", "test", "metal spoon", "on"), F("Metals are the best materials for conducting electricity"), [["predict", "say what will happen"]]),
      ctB("A wooden block in the gap leaves the bulb off.", gcCir("Wood", "test", "wood", "off"), F("Examples of electrical insulators are plastic, rubber, wood, glass and air"), [["wooden", "made of wood"]]),
      ctB("A rubber band in the gap also leaves the bulb off.", gcCir("Rubber", "test", "rubber", "off"), F("Examples of electrical insulators are plastic, rubber, wood, glass and air"), [["rubber", "a stretchy insulator"]])
    ], ctPrd("What will the bulb do?", [
      ["A metal spoon is put in the gap.", gcCir("Metal spoon", "test", "metal spoon", "off"), gcCir("Lit", "test", "metal spoon", "on"), "What does the bulb do?", "It lights", "It stays off", "It breaks", "Conductor."],
      ["A wooden block is put in the gap.", gcCir("Wood", "test", "wood", "on"), gcCir("Off", "test", "wood", "off"), "What does the bulb do?", "It stays off", "It lights", "It glows red", "Insulator."],
      ["A rubber band is put in the gap.", gcCir("Rubber", "test", "rubber", "on"), gcCir("Off", "test", "rubber", "off"), "What does the bulb do?", "It stays off", "It lights", "It buzzes", "Insulator."]
    ]), [
      ["A metal spoon is in the gap. What does the bulb do?", "Lights", "Stays off|td", "Breaks|wg", "Conductor.", "OAK-CI"],
      ["A wooden block is in the gap. What does the bulb do?", "Stays off", "Lights|td", "Breaks|wg", "Insulator.", "OAK-CI"],
      ["A rubber band is in the gap. What does the bulb do?", "Stays off", "Lights|td", "Breaks|wg", "Insulator.", "OAK-CI"],
      ["Which object is made of the best material for conducting electricity?", "The metal spoon", "The wooden block|ms", "The fabric cloth|ms", "Metal.", "OAK-CI"],
      ["Which is likely to make the bulb light?", "Copper", "Rubber|ms", "Glass|ms", "Copper.", "OAK-CT"],
      ["What is air?", "An insulator", "A conductor|td", "A cell|wg", "Insulator.", "OAK-CI"]
    ]),
    ctLv(5, "evidence", "check-conductor-claims", [
      ctB("Check a claim. Some metals are insulators. That is false. All metals conduct electricity.", T3([["All metals", "Conductors"], ["Some metals", "Better than others"]], "Metals", ["#c8761f", "#17856b"]), F("All metals are electrical conductors and none are electrical insulators"), [["claim", "something someone says is true"]]),
      ctB("Check another. All metals conduct equally well. That is false. Some are better conductors than others.", gcCir("Some are better", "test", "metals", "on"), F("All metals conduct electricity but some metals are better electrical conductors than others"), [["better", "more effective"]]),
      ctB("Rubber is a good conductor. That is false. Rubber is an insulator.", gcCir("Rubber", "test", "rubber", "off"), F("Examples of electrical insulators are plastic, rubber, wood, glass and air"), [["rubber", "a stretchy insulator"]])
    ], ctClm([
      ["Conductor: Ana says some metals are electrical insulators.", "Is Ana right?", "No, all metals are conductors", "Yes, copper is an insulator|oc", "Yes, tungsten is an insulator|oc", "All conduct.", "OAK-CT"],
      ["Conductor: Ben says all metals conduct electricity equally well.", "Is Ben right?", "No, some metals are better conductors than others", "Yes, exactly the same|oc", "Yes, because they are shiny|oc", "Some are better.", "OAK-CT"],
      ["Conductor: Cleo says rubber is a good conductor of electricity.", "Is Cleo right?", "No, rubber is an insulator", "Yes, the best one|oc", "Yes, after rain only|oc", "Rubber blocks it.", "OAK-CI"]
    ]), [
      ["Are any metals insulators?", "No, all metals conduct", "Yes, copper|oc", "Yes, tungsten|oc", "None.", "OAK-CT"],
      ["Do all metals conduct equally well?", "No, some are better", "Yes|oc", "Yes, exactly|oc", "Some better.", "OAK-CT"],
      ["Is rubber a good conductor?", "No, it is an insulator", "Yes|oc", "Yes, the best|oc", "Insulator.", "OAK-CI"],
      ["Which are the best materials for conducting electricity?", "Metals", "Plastics|ms", "Woods|ms", "Metals.", "OAK-CI"],
      ["Can minerals in water conduct electricity?", "Yes, when dissolved in water", "No, never|oc", "Only in air|oc", "Dissolved.", "OAK-CI"],
      ["What is a conductor?", "A material that lets electricity pass through easily", "A material that blocks it|td", "A kind of cell|wg", "Passes it.", "OAK-CI"]
    ]),
    ctLv(6, "compare", "metal-or-not", [
      ctB("Compare metals and non-metals. Metals are the best conductors.", T3([["Metals", "Best conductors"], ["Wood, rubber, plastic", "Insulators"]], "Compare", ["#c8761f", "#2f5fd0"]), F("Metals are the best materials for conducting electricity"), [["compare", "say how things are alike and different"]]),
      ctB("All metals are conductors, but some are better than others.", gcCir("Metals conduct", "test", "metal", "on"), F("All metals conduct electricity but some metals are better electrical conductors than others"), [["conductivity", "how well it conducts"]]),
      ctB("Some minerals, such as salt, conduct electricity when dissolved in water.", tpChain(["Mineral", "Dissolved in water", "Conducts"]), F("Some minerals conduct electricity when dissolved in water"), [["mineral", "a natural solid such as salt"]])
    ], ctSort("Metal or not?", "Is it a metal?", "A metal", "Not a metal", [["Metal spoon", "paper", 0], ["Copper", "paper", 0], ["Tungsten", "paper", 0], ["Wooden block", "paper", 1], ["Rubber band", "paper", 1], ["Fabric cloth", "paper", 1]]), [
      ["Which group conducts electricity best?", "Metals", "Woods|ms", "Fabrics|ms", "Metals.", "OAK-CI"],
      ["Which is a metal?", "Copper", "Rubber|ms", "Wood|ms", "Copper.", "OAK-CT"],
      ["Which of these is also a metal?", "Tungsten", "Fabric|ms", "Glass|ms", "Tungsten.", "OAK-CT"],
      ["What is a mineral?", "A natural solid such as salt", "A kind of wire|wg", "A kind of cell|wg", "Natural solid.", "OAK-CI"],
      ["Which conducts electricity once it is dissolved in water?", "Some minerals", "No minerals|oc", "Only rubber|oc", "Some minerals.", "OAK-CI"],
      ["Are plastic, wood and glass conductors?", "No, they are insulators", "Yes|td", "Yes, the best|td", "Insulators.", "OAK-CI"]
    ]),
    ctLv(7, "classify", "which-for-which-job", [
      ctB("Choose materials for jobs by their properties. A cable carries electricity, so its core is a conductor.", gcCir("A cable", "cable"), F("Electrical cables are metal because metals are electrical conductors"), [["property", "how a material behaves"]]),
      ctB("The cover must keep us safe, so it is an insulator.", gcCir("The cover", "cable"), F("Electrical cables in homes are coated in plastic because plastic is an electrical insulator"), [["coated", "covered on the outside"]]),
      ctB("In an appliance, engineers choose conductors and insulators for different parts.", gcCir("Parts", "appl"), F("Scientists and engineers choose insulators and conductors for different parts of an appliance"), [["engineer", "a person who designs and builds"]])
    ], ctPrd("Which material?", [
      ["A cable must carry electricity along its centre.", gcCir("Cable core", "cable"), gcCir("Metal core", "cable"), "What is the centre made from?", "A conductor, a metal", "An insulator, rubber", "Wood", "Metals conduct."],
      ["The outside of the cable must keep people safe.", gcCir("Cable cover", "cable"), gcCir("Plastic cover", "cable"), "What is the outside made from?", "An insulator, plastic", "A conductor, metal", "Fabric cloth", "Insulators keep us safe."],
      ["Part of a hair dryer must be made from conductors.", gcCir("Hair dryer", "appl"), gcCir("Conductors inside", "cable"), "Where do the conductors go?", "Where electricity must pass", "Where we hold it", "On the outside", "Where it must flow."]
    ]), [
      ["What is the core of an electrical cable made from?", "Metal", "Plastic|ms", "Wood|ms", "Conductor.", "OAK-WE"],
      ["What is the cover of an electrical cable made from?", "Plastic", "Metal|ms", "Copper|ms", "Insulator.", "OAK-WE"],
      ["Why are cables in homes coated in plastic?", "Plastic is an electrical insulator", "Plastic is a conductor|td", "Plastic is heavy|wg", "Insulator.", "OAK-WE"],
      ["Why are metal cables used to transfer electricity?", "Metals are electrical conductors", "Metals are insulators|td", "Metals are soft|wg", "Conductors.", "OAK-WE"],
      ["Who chooses conductors and insulators for parts of an appliance?", "Scientists and engineers", "Nobody|oc", "Only shoppers|oc", "Engineers.", "OAK-CU"],
      ["How are materials chosen for jobs?", "By their properties", "By their names|wg", "By chance|wg", "Properties.", "OAK-CT"]
    ]),
    ctLv(8, "explain", "why-cables-are-coated", [
      ctB("Explain the cable. The metal core is a conductor, so electricity passes along it.", tpChain(["Metal core", "Conductor", "Electricity flows"]), F("Electrical cables are metal because metals are electrical conductors"), [["core", "the centre"]]),
      ctB("The plastic coating is an insulator, so it does not let electricity pass out easily.", tpChain(["Plastic coating", "Insulator", "Electricity stays inside"]), F("Electrical cables in homes are coated in plastic because plastic is an electrical insulator"), [["coating", "a covering layer"]]),
      ctB("Insulators around wires help prevent electric shocks.", gcCir("Safe", "cable"), F("We put insulators around circuits and wires to prevent electric shocks"), [["shock", "a harmful jolt of electricity"]])
    ], ctExp("Explain it", "Fill in each step.", [
      ["The cable.", [["The metal core is an electrical...", "conductor", "insulator|td", "cell|wg", "Conductor."], ["Electricity passes along the...", "metal", "plastic|ms", "air|ms", "Metal."], ["The coating is made of...", "plastic", "metal|ms", "wire|ms", "Plastic."], ["Plastic is an electrical...", "insulator", "conductor|td", "cell|wg", "Insulator."]]],
      ["Safety.", [["Insulators around wires help prevent electric...", "shocks", "colours|wg", "sounds|wg", "Shocks."], ["Insulators keep us... from electricity", "safe", "bored|wg", "cold|wg", "Safe."], ["Conductors let electricity pass...", "easily", "never|oc", "slowly only|td", "Easily."], ["Wood, rubber and glass are...", "insulators", "conductors|td", "cells|wg", "Insulators."]]]
    ]), [
      ["Why are metal cables used?", "Metals are conductors", "Metals are insulators|td", "Metals are soft|wg", "Conductors.", "OAK-WE"],
      ["Why are cables coated in plastic?", "Plastic is an insulator", "Plastic is a conductor|td", "Plastic is shiny|wg", "Insulator.", "OAK-WE"],
      ["What do insulators around wires help prevent?", "Electric shocks", "Rainbows|wg", "Noises|wg", "Shocks.", "OAK-WE"],
      ["What do insulators help do for us?", "Keep us safe", "Make us cold|wg", "Make us tired|wg", "Safe.", "OAK-CU"],
      ["Which part of a cable lets electricity flow?", "The metal", "The plastic|ms", "The air|ms", "Metal.", "OAK-WE"],
      ["Which is the insulator in a cable?", "The plastic coating", "The metal core|td", "The cell|wg", "Plastic.", "OAK-WE"]
    ]),
    ctLv(9, "order", "from-test-to-conclusion", [
      ctB("Put a test in order. First choose a material to test.", tpChain(["Choose material"]), F("Pupils will test materials for conductivity"), [["choose", "pick"]]),
      ctB("Then put it in the gap and see if the bulb lights.", tpChain(["Choose", "Put in gap", "Watch the bulb"]), F("Pupils will test materials for conductivity"), [["watch", "look carefully"]]),
      ctB("Last decide. A lit bulb means a conductor. An unlit bulb means an insulator.", tpChain(["Choose", "Put in gap", "Watch", "Decide"]), F("A conductor lets electricity pass easily and an insulator does not"), [["decide", "make a choice from the result"]])
    ], ctPrd("What comes next?", [
      ["You have picked a metal spoon to test.", tpChain(["Choose", "?"]), tpChain(["Choose", "Put in gap"]), "What do you do next?", "Put it in the gap", "Throw it away", "Wait a week", "Place it in the circuit."],
      ["The spoon is in the gap.", tpChain(["Put in gap", "?"]), tpChain(["Put in gap", "Watch the bulb"]), "What do you do next?", "Watch the bulb", "Remove the cell", "Close your eyes", "Look at the bulb."],
      ["The bulb lights.", tpChain(["Watch the bulb", "?"]), tpChain(["Watch the bulb", "Conductor"]), "What do you decide?", "The spoon is a conductor", "The spoon is an insulator", "The bulb is broken", "Lit means conductor."]
    ]), [
      ["What is the first step to test a material?", "Choose a material", "Decide the result|td", "Put it away|wg", "Choose.", "OAK-CT"],
      ["Where do you put the material?", "In the gap in the circuit", "On the bulb|wg", "In the cell|wg", "Gap.", "OAK-CT"],
      ["What do you watch?", "The bulb", "The ceiling|wg", "The clock|wg", "Bulb.", "OAK-CT"],
      ["A lit bulb means the material is a...", "Conductor", "Insulator|td", "Cell|wg", "Conductor.", "OAK-CI"],
      ["A bulb that stays off means the material is an...", "Insulator", "Conductor|td", "Cell|wg", "Insulator.", "OAK-CI"],
      ["What is a complete circuit?", "All parts connected with no breaks", "A circuit with a gap|td", "A circuit with no cell|td", "Complete.", "OAK-BC"]
    ]),
    ctLv(10, "diagnose", "fix-the-conclusion", [
      ctB("Fix the conclusion. A bulb stays off with a rubber band in the gap. The rubber band is an insulator.", gcCir("Rubber", "test", "rubber", "off"), F("Examples of electrical insulators are plastic, rubber, wood, glass and air"), [["conclusion", "what the test shows"]]),
      ctB("A bulb lights with copper in the gap. Copper is a metal, so it is a conductor.", gcCir("Copper", "test", "copper", "on"), F("Metals are the best materials for conducting electricity"), [["copper", "a metal"]]),
      ctB("Scientists find out which metals conduct best by testing them.", T3([["Test", "Metals"], ["Find out", "Which conducts best"]], "Testing", ["#2f5fd0", "#17856b"]), F("A scientist would find out which metals conduct electricity best"), [["investigate", "find out by testing"]])
    ], ctClm([
      ["Conclusion: the bulb stays off with a rubber band in the gap. Ana says rubber is a conductor.", "Is Ana right?", "No, rubber is an insulator", "Yes, the bulb is broken|oc", "Yes, rubber is a metal|oc", "Off means insulator.", "OAK-CI"],
      ["Conclusion: the bulb lights with copper in the gap. Ben says copper is an insulator.", "Is Ben right?", "No, copper is a metal and a conductor", "Yes, copper blocks it|oc", "Yes, copper is wood|oc", "Lit means conductor.", "OAK-CT"],
      ["Conclusion: Cleo says wood is the best conductor because it is strong.", "Is Cleo right?", "No, wood is an insulator and metals conduct best", "Yes, strong materials conduct best|oc", "Yes, every material conducts the same|oc", "Wood blocks it.", "OAK-CI"]
    ]), [
      ["The bulb stays off with a rubber band in the gap. What is rubber?", "An insulator", "A conductor|td", "A metal|ms", "Insulator.", "OAK-CI"],
      ["The bulb lights with copper in the gap. What is copper?", "A conductor", "An insulator|td", "A plastic|ms", "Conductor.", "OAK-CT"],
      ["Which is the best material for conducting electricity?", "Metal", "Wood|ms", "Rubber|ms", "Metal.", "OAK-CI"],
      ["Who finds out which metals conduct best?", "A scientist", "A shadow|wg", "A baker|wg", "Scientist.", "OAK-WE"],
      ["What does a wooden block do in a circuit?", "Blocks electricity", "Carries electricity well|td", "Makes electricity|wg", "Insulator.", "OAK-CI"],
      ["Does a strong material always conduct well?", "No, metals conduct best", "Yes|oc", "Yes, always|oc", "Property.", "OAK-CI"]
    ]),
    ctLv(11, "calculate", "count-the-materials", [
      ctB("Practice sums with invented numbers. A test has 5 materials and 3 light the bulb.", tpChain(["5 materials", "3 conductors", "? insulators"]), F("A conductor lets electricity pass easily and an insulator does not"), [["remaining", "left"]]),
      ctB("5 minus 3 leaves 2 insulators.", tpChain(["5 - 3", "= 2 insulators"]), F("An insulator does not let electricity pass through easily"), [["minus", "take away"]]),
      ctB("A second test finds 4 conductors and 2 insulators. 4 plus 2 is 6 materials.", tpChain(["4 + 2", "= 6 materials"]), F("A conductor lets electricity pass easily and an insulator does not"), [["plus", "add"]])
    ], ctPrd("Practice sums", [
      ["Practice numbers: 5 materials are tested and 3 light the bulb.", tpChain(["5", "minus 3", "?"]), tpChain(["5 - 3", "= 2"]), "How many are insulators?", "2", "8", "3", "5 minus 3 is 2."],
      ["Practice numbers: 4 conductors and 2 insulators.", tpChain(["4", "plus 2", "?"]), tpChain(["4 + 2", "= 6"]), "How many materials in all?", "6", "2", "42", "4 plus 2 is 6."],
      ["Practice numbers: 9 materials and 6 are insulators.", tpChain(["9", "minus 6", "?"]), tpChain(["9 - 6", "= 3"]), "How many are conductors?", "3", "15", "6", "9 minus 6 is 3."]
    ]), [
      ["5 materials are tested and 3 light the bulb. How many are insulators?", "2", "8|cs", "3|cs", "5 - 3.", "OAK-CT"],
      ["A test finds 4 conductors and 2 insulators. How many materials in all?", "6", "2|cs", "42|cs", "4 + 2.", "OAK-CT"],
      ["9 materials and 6 are insulators. How many are conductors?", "3", "15|cs", "6|cs", "9 - 6.", "OAK-CT"],
      ["Are the numbers in these sums from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-CT"],
      ["Which material lights the bulb?", "A metal", "A plastic|ms", "A wood|ms", "Metal.", "OAK-CI"],
      ["Which stays off?", "An insulator", "A conductor|td", "A cell|wg", "Insulator.", "OAK-CI"]
    ]),
    ctLv(12, "joined up", "the-whole-idea", [
      ctB("Put it together. Conductors let electricity pass easily. Insulators do not.", gcCir("The two kinds", "test", "metal", "on"), F("An electrical conductor allows electricity to pass through it easily and an insulator does not"), [["conductor", "lets electricity pass easily"]]),
      ctB("Metals are the best conductors. Plastic, rubber, wood, glass and air are insulators.", T3([["Metals", "Conductors"], ["Plastic, rubber, wood, glass, air", "Insulators"]], "Materials", ["#c8761f", "#2f5fd0"]), F("Metals are the best materials for conducting electricity; plastic, rubber, wood, glass and air are insulators"), [["insulator", "does not let electricity pass easily"]]),
      ctB("Cables use both. A metal core carries electricity and a plastic coating keeps us safe.", gcCir("A cable", "cable"), F("Electrical cables are metal because metals are conductors and coated in plastic because plastic is an insulator"), [["cable", "a covered wire"]])
    ], ctExp("The whole idea", "Join it all up.", [
      ["Materials.", [["A conductor lets electricity pass...", "easily", "never|oc", "slowly only|td", "Easily."], ["An insulator does not let electricity pass...", "easily", "never|oc", "quickly|td", "Easily."], ["Metals are the best...", "conductors", "insulators|td", "cells|wg", "Conductors."], ["Rubber, wood and plastic are...", "insulators", "conductors|td", "metals|ms", "Insulators."]]],
      ["Use.", [["A cable has a metal...", "core", "ball|wg", "edge|wg", "Core."], ["Its plastic coating is an...", "insulator", "conductor|td", "cell|wg", "Insulator."], ["Insulators help keep us...", "safe", "bored|wg", "cold|wg", "Safe."], ["Scientists test materials to find out if they...", "conduct", "sing|wg", "dance|wg", "Conduct."]]]
    ]), [
      ["What is a conductor?", "A material that lets electricity pass through easily", "A material that blocks it|td", "A kind of cell|wg", "Passes it.", "OAK-CI"],
      ["What is an insulator?", "A material that does not let electricity pass through easily", "A material that makes electricity|wg", "A kind of wire|wg", "Blocks it.", "OAK-CI"],
      ["Which are the best conductors?", "Metals", "Woods|ms", "Rubbers|ms", "Metals.", "OAK-CI"],
      ["Why is the plastic coating on a cable useful?", "It is an insulator that helps keep us safe", "It is a conductor|td", "It is a cell|wg", "Safe.", "OAK-WE"],
      ["Why is the core of a cable metal?", "Metals are conductors", "Metals are insulators|td", "Metals are cheap|wg", "Conductors.", "OAK-WE"],
      ["What does a bulb that stays off tell you about the material in the gap?", "It is an insulator", "It is a conductor|td", "It is a cell|wg", "Insulator.", "OAK-CI"]
    ])
  ]);
})();
