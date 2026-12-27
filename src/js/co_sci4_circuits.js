// Science Year 4: Series circuits and appliances (Oak National Academy, Simple electrical circuits). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const SRC = [
    S("OAK-AP", "Electrical appliances (Year 4): an electric appliance is a device that uses electricity to perform a function; the first electrical appliances such as the iron, kettle and light bulb were invented in the 1800s; some appliances use batteries and some are powered by mains electricity", BASE + "electrical-appliances"),
    S("OAK-CC", "Components in a simple circuit (Year 4): a simple circuit has an electrical source such as a battery, wires for the electricity to flow through, and a device such as a bulb, buzzer or motor that needs electricity to work; the basic parts of a circuit are called components", BASE + "components-in-a-simple-circuit"),
    S("OAK-BC", "Building simple circuits (Year 4): a complete circuit forms when all components are connected correctly; wires connect the positive and negative ends of the battery in a complete loop; a series circuit has all its components in the same loop; a cell has one unit and a battery has more than one unit", BASE + "building-simple-circuits"),
    S("OAK-TR", "Troubleshooting problems with circuits (Year 4): a circuit will not work unless it forms a complete loop with a cell or battery; a buzzer only works when connected in the correct direction; scientists test whether components are connected correctly and whether they work; electricians check for circuits built incorrectly; do not use electrical appliances in bathrooms and make sure your hands are dry", BASE + "troubleshooting-problems-with-circuits"),
    S("OAK-SW", "Switches (Year 4): a circuit with both wires on the same end of the cell will not work; a buzzer connected the wrong way will not work; leave plug sockets off when not in use; an electrician investigates problems with electricity", BASE + "switches")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";

  gkTopic("sci4-circuits", "electricity", "Electricity", "Series circuits and appliances", SRC, [
    ctLv(1, "recognise", "what-is-an-appliance", [
      ctB("Electricity is needed for lighting, heating and making machines work.", gcCir("Electricity at work", "loop", "on", "bulb"), F("Electricity is needed for lighting, heating and making machines and appliances work"), [["electricity", "what makes electrical things work"]]),
      ctB("An electric appliance is a device that uses electricity to do a job.", gcCir("Appliances", "appl"), F("An electric appliance is a device that uses electricity to perform a function"), [["appliance", "a device made to do a particular job"]]),
      ctB("The first electrical appliances, such as the iron, kettle and light bulb, were invented in the 1800s.", tpChain(["Iron", "Kettle", "Light bulb"]), F("The first electrical appliances such as the iron, kettle and light bulb were invented in the 1800s"), [["invented", "made for the first time"]])
    ], ctSort("Appliance or not?", "Does it use electricity to do a job?", "Electrical appliance", "Not an appliance", [["Food blender", "paper", 0], ["Kettle", "paper", 0], ["Digital scales", "paper", 0], ["Reflective jacket", "paper", 1], ["Wooden spoon", "paper", 1], ["Pencil", "paper", 1]]), [
      ["What is an appliance?", "A device made to do a particular job", "A kind of wire|wg", "A kind of metal|wg", "A device for a job.", "OAK-AP"],
      ["What does an electric appliance need?", "Electricity", "Sound|wg", "Shadows|wg", "Electricity.", "OAK-AP"],
      ["Which is an electrical appliance?", "A kettle", "A wooden spoon|wg", "A reflective jacket|wg", "Kettle.", "OAK-AP"],
      ["When were the first electrical appliances invented?", "In the 1800s", "In the 1500s|ns", "In the 1900s|ns", "1800s.", "OAK-AP"],
      ["Which was one of the first electrical appliances?", "The kettle", "The pencil|wg", "The wooden spoon|wg", "Kettle.", "OAK-AP"],
      ["Which is a use of electricity?", "Lighting a room", "Making shadows|wg", "Growing a tree|wg", "Lighting.", "OAK-AP"]
    ]),
    ctLv(2, "observe", "battery-or-mains", [
      ctB("Some appliances are powered by mains electricity. They plug into a socket.", gcCir("Mains", "appl"), F("Some appliances use batteries and some are powered by mains electricity"), [["mains", "electricity from a plug socket"]]),
      ctB("Some appliances use batteries. The batteries sit inside.", gcCir("Battery", "appl"), F("Some appliances use batteries and some are powered by mains electricity"), [["battery", "two or more cells together"]]),
      ctB("So appliances can be grouped as battery or mains.", T3([["Mains", "Plugs in"], ["Battery", "Cells inside"]], "Two groups", ["#c8761f", "#17856b"]), F("Possible groups for electrical appliances are battery and mains"), [["group", "put similar things together"]])
    ], ctSort("Mains or battery?", "How does it get its electricity?", "Mains", "Battery", [["Plugs into a wall socket", "paper", 0], ["Has a plug and a lead", "paper", 0], ["Mains electricity", "paper", 0], ["Has batteries inside", "paper", 1], ["Runs on cells", "paper", 1], ["Battery powered", "paper", 1]]), [
      ["Which two ways can power an appliance?", "Batteries and mains electricity", "Wind and shadows|wg", "Sound and light|wg", "Batteries or mains.", "OAK-AP"],
      ["How does a mains appliance get electricity?", "Through a plug", "Through batteries inside|ms", "Through its colour|wg", "Plug.", "OAK-AP"],
      ["How does a battery appliance get electricity?", "From batteries", "From a wall socket|ms", "From the sun's shadow|wg", "Batteries.", "OAK-AP"],
      ["What does the word group mean?", "To put similar things together", "To break things apart|wg", "To throw things away|wg", "Similar together.", "OAK-AP"],
      ["Which are groups for electrical appliances?", "Battery and mains", "Hot and cold|wg", "Big and small|wg", "Battery or mains.", "OAK-AP"],
      ["What is a device made to do a job?", "An appliance", "A material|wg", "A wire only|wg", "Appliance.", "OAK-AP"]
    ]),
    ctLv(3, "apply", "name-the-components", [
      ctB("A simple circuit needs an electrical source such as a battery.", gcCir("The source", "parts", "components"), F("A simple electrical circuit has to have an electrical source, such as a battery"), [["source", "where the electricity comes from"]]),
      ctB("It needs wires for the electricity to flow through.", gcCir("The wires", "loop", "on", "bulb"), F("A simple electrical circuit has to have wires for the electricity to flow through"), [["wire", "a thin metal strand covered in plastic"]]),
      ctB("It needs a device such as a bulb, buzzer or motor that needs electricity to work.", gcCir("The device", "parts", "devices"), F("A simple electrical circuit has to have a device, such as a bulb, buzzer or motor, that requires electricity to work"), [["device", "something made for a purpose"]])
    ], ctExp("Name the parts", "Say what each part does.", [
      ["Source and wires.", [["The source of electricity is a cell or...", "battery", "bulb|wg", "buzzer|wg", "Battery."], ["Electricity flows through the...", "wires", "bulbs|wg", "motors|wg", "Wires."], ["The parts of a circuit are called...", "components", "contributors|wg", "mini-machines|wg", "Components."], ["A cell provides...", "power", "noise|wg", "light|wg", "Power."]]],
      ["Devices.", [["A bulb makes...", "light", "noise|wg", "spin|wg", "Light."], ["A buzzer makes a...", "noise", "light|wg", "spin|wg", "Noise."], ["A motor makes something...", "spin", "glow|wg", "buzz|wg", "Spin."], ["Wires allow electricity to flow between...", "components", "shadows|wg", "colours|wg", "Components."]]]
    ]), [
      ["What are the parts of a circuit called?", "Components", "Contributors|wg", "Mini-machines|wg", "Components.", "OAK-CC"],
      ["What do wires in a circuit do?", "Allow electricity to flow between components", "Stop components from moving|wg", "Stop components overheating|wg", "Wires carry it.", "OAK-BC"],
      ["What does a cell do in a circuit?", "Provides power", "Makes a noise|wg", "Spins round|wg", "Power.", "OAK-BC"],
      ["Which is a device powered by electricity?", "A buzzer", "A wire|wg", "A battery|wg", "Buzzer.", "OAK-CC"],
      ["Which three devices does a circuit often use?", "A bulb, a buzzer or a motor", "A pencil, a rubber or a ruler|wg", "A cup, a plate or a spoon|wg", "Bulb, buzzer, motor.", "OAK-CC"],
      ["What does a simple circuit need as a source?", "A battery", "A shadow|wg", "A wooden block|wg", "Battery.", "OAK-CC"]
    ]),
    ctLv(4, "infer", "will-it-work", [
      ctB("A circuit is complete when all components are connected correctly with no breaks.", gcCir("Complete", "loop", "on", "bulb"), F("A complete electrical circuit forms when all components are connected together correctly"), [["complete", "all connected with no breaks"]]),
      ctB("It is incomplete if a component is not connected or there is a break.", gcCir("Incomplete", "loop", "off", "bulb"), F("Incomplete: components not connected correctly or breaks in the circuit"), [["incomplete", "not all connected, with a break"]]),
      ctB("Wires must join the positive and negative ends of the battery in a complete loop.", gcCir("A loop", "loop", "on", "buzzer"), F("Wires must connect the positive and negative ends of the battery in a complete loop"), [["loop", "a path that goes all the way round"]])
    ], ctPrd("Will it work?", [
      ["A cell, wires and a bulb are joined in a closed loop.", gcCir("Closed loop", "loop", "on", "bulb"), gcCir("The bulb lights", "loop", "on", "bulb"), "Will the bulb light?", "Yes, the circuit is complete", "No, there is no cell", "No, wires block electricity", "Complete loop."],
      ["There is a gap in the wire.", gcCir("A gap", "loop", "off", "bulb"), gcCir("No light", "loop", "off", "bulb"), "Will the bulb light?", "No, the circuit is incomplete", "Yes, electricity jumps the gap", "Yes, but dimly", "A break stops it."],
      ["Both wires are joined to the same end of the cell.", gcCir("Same end", "samend"), gcCir("No light", "samend", "no loop back to the other end"), "Will the bulb light?", "No, the loop is not complete", "Yes, it works as normal", "Yes, but dimly", "Both ends are needed."]
    ]), [
      ["A circuit with all components connected and no breaks is...", "Complete", "Incomplete|wg", "Series only|wg", "Complete.", "OAK-BC"],
      ["A circuit with a break in it is...", "Incomplete", "Complete|wg", "Finished|wg", "Incomplete.", "OAK-TR"],
      ["Will a bulb light if there is a gap in the wire?", "No", "Yes|oc", "Yes, but dimly|oc", "Gap stops it.", "OAK-TR"],
      ["How must the wires connect to the cell?", "One on the positive end and one on the negative end", "Both on the positive end|ps", "Both on the negative end|ps", "Each end.", "OAK-BC"],
      ["Will a circuit work without a cell or battery?", "No", "Yes|oc", "Yes, if the wires are long|oc", "Needs a source.", "OAK-TR"],
      ["What shape must the circuit make?", "A complete loop", "A straight line|wg", "A scribble|wg", "Loop.", "OAK-BC"]
    ]),
    ctLv(5, "evidence", "check-circuit-claims", [
      ctB("Check a claim. All circuits need a cell or battery. That is true. Without one the circuit does not work.", gcCir("A source", "parts", "components"), F("A circuit will not work unless it forms a complete loop with a battery (cell)"), [["claim", "something someone says is true"]]),
      ctB("Check another. A bulb lights if one end of the cell is not joined. That is false.", gcCir("One end joined", "samend", "one end of the cell not used"), F("A circuit will not work unless it forms a complete loop"), [["false", "not true"]]),
      ctB("A buzzer only works if it is connected in the correct direction.", gcCir("The buzzer", "loop", "on", "buzzer"), F("Buzzers only work when connected in the correct direction"), [["direction", "which way round"]])
    ], ctClm([
      ["Circuit: Ana says a bulb will light with no cell in the circuit.", "Is Ana right?", "No, a circuit needs a cell or battery", "Yes, wires make electricity|oc", "Yes, if the wires are thick|oc", "Needs a source.", "OAK-TR"],
      ["Circuit: Ben says a buzzer works whichever way round it is connected.", "Is Ben right?", "No, it only works in the correct direction", "Yes, always|oc", "Yes, if it is loud|oc", "Direction matters.", "OAK-TR"],
      ["Circuit: Cleo says a circuit works even with a gap in the wires.", "Is Cleo right?", "No, a gap makes it incomplete", "Yes, electricity jumps|oc", "Yes, if the cell is new|oc", "Gap breaks it.", "OAK-TR"]
    ]), [
      ["Do all circuits need a cell or battery?", "Yes", "No|oc", "Only buzzers do|oc", "Source needed.", "OAK-TR"],
      ["Will a buzzer work whichever way it is connected?", "No, only in the correct direction", "Yes, always|oc", "Yes, on cloudy days|oc", "Direction.", "OAK-TR"],
      ["Will a circuit with a gap work?", "No", "Yes|oc", "Yes, a little|oc", "Incomplete.", "OAK-TR"],
      ["Which one is the source of power?", "The cell", "The wire|wg", "The buzzer|wg", "Cell.", "OAK-BC"],
      ["What do scientists do to solve circuit problems?", "Test whether parts are connected correctly and work", "Guess without testing|oc", "Ask a different scientist only|oc", "Test.", "OAK-TR"],
      ["Why will a circuit with both wires on the same end of the cell not work?", "There is no complete loop to the other end", "The cell is too bright|wg", "The wire is too long|wg", "No loop.", "OAK-SW"]
    ]),
    ctLv(6, "compare", "cell-or-battery", [
      ctB("A cell is one unit that provides power.", gcCir("A cell", "parts", "one cell"), F("A cell is a component which provides power to circuits and has one unit"), [["cell", "one unit that gives power"]]),
      ctB("A battery is two or more cells used together.", T3([["Cell", "One unit"], ["Battery", "More than one unit"]], "Cell and battery", ["#d9a21c", "#c8761f"]), F("A battery is a component which provides power and has more than one unit"), [["battery", "two or more cells together"]]),
      ctB("Both are sources of power. They push the flow of electricity through the wires.", gcCir("Both give power", "loop", "on", "bulb"), F("The flow of electricity is pushed by the cell or battery through the wires to the other components"), [["push", "make move"]])
    ], ctSort("Cell or battery?", "One unit or more than one?", "Cell", "Battery", [["One unit that gives power", "paper", 0], ["A single cell", "paper", 0], ["Has one unit", "paper", 0], ["Two or more cells together", "paper", 1], ["Has more than one unit", "paper", 1], ["Several cells joined", "paper", 1]]), [
      ["How many units does a cell have?", "One", "Two or more|ns", "None|ns", "One.", "OAK-BC"],
      ["How many units does a battery have?", "More than one", "Only one|ns", "None|ns", "More than one.", "OAK-BC"],
      ["What does a cell provide?", "Power for circuits", "Shadows|wg", "Wire|wg", "Power.", "OAK-BC"],
      ["What pushes the electricity round the circuit?", "The cell or battery", "The bulb|wg", "The switch|wg", "Cell or battery.", "OAK-CC"],
      ["What is two or more cells used together?", "A battery", "A bulb|wg", "A wire|wg", "Battery.", "OAK-BC"],
      ["What do wires do?", "Carry electricity between components", "Make light|wg", "Make noise|wg", "Wires carry it.", "OAK-BC"]
    ]),
    ctLv(7, "classify", "series-circuits", [
      ctB("A series circuit has all its components in the same loop.", gcCir("A series circuit", "series"), F("A series circuit has all its components in the same loop"), [["series", "all in one loop"]]),
      ctB("A bulb and a buzzer in the same loop make a series circuit.", gcCir("Bulb and buzzer", "series", "both in one loop"), F("A series circuit is when all the components are in the same loop"), [["same loop", "one path round"]]),
      ctB("If the loop is broken anywhere, the circuit is incomplete.", gcCir("A break", "loop", "off", "bulb"), F("An incomplete circuit has breaks in it"), [["break", "a gap in the loop"]])
    ], ctPrd("Predict the series circuit", [
      ["A cell, a bulb and a buzzer are all in one loop.", gcCir("Series", "series"), gcCir("A series circuit", "series"), "What kind of circuit is it?", "A series circuit", "Not a loop", "A cereal circuit", "All in one loop."],
      ["The loop is complete and every wire is connected.", gcCir("Complete", "series"), gcCir("Both work", "series"), "What do the bulb and buzzer do?", "Both work", "Neither works", "Only the bulb works", "Complete loop."],
      ["A wire is taken out of the loop.", gcCir("A wire missing", "loop", "off", "bulb"), gcCir("Nothing works", "loop", "off", "bulb"), "What happens to the components?", "They stop working", "They work harder", "They work as before", "Loop broken."]
    ]), [
      ["What is a circuit called where all components are in the same loop?", "A series circuit", "A single circuit|wg", "A cereal circuit|wg", "Series.", "OAK-BC"],
      ["Where are the components in a series circuit?", "In the same loop", "In different loops|ns", "Outside the loop|wg", "Same loop.", "OAK-BC"],
      ["What happens if the loop breaks?", "The circuit is incomplete", "The circuit works better|oc", "Nothing changes|oc", "Incomplete.", "OAK-TR"],
      ["Which circuit has a cell, a bulb and a buzzer in one loop?", "A series circuit", "A broken circuit|wg", "An empty circuit|wg", "Series.", "OAK-BC"],
      ["Which word means all connected with no breaks?", "Complete", "Incomplete|wg", "Separate|wg", "Complete.", "OAK-BC"],
      ["What is a closed loop that electricity flows through called?", "A circuit", "A cable|wg", "A device|wg", "Circuit.", "OAK-BC"]
    ]),
    ctLv(8, "explain", "explain-the-loop", [
      ctB("Explain the loop. The cell pushes electricity out along a wire.", tpChain(["Cell", "Wire"]), F("The flow of electricity is pushed by the cell or battery through the wires to the other components"), [["flow", "move steadily"]]),
      ctB("The electricity flows through the device, such as a bulb.", tpChain(["Cell", "Wire", "Bulb"]), F("The flow of electricity is pushed by the cell or battery through the wires to the other components"), [["device", "something made for a purpose"]]),
      ctB("The electricity carries on back to the other end of the cell. The loop is complete.", tpChain(["Cell", "Wire", "Bulb", "Wire", "Cell"]), F("Wires must connect the positive and negative ends of the battery in a complete loop"), [["loop", "a path that goes all the way round"]])
    ], ctExp("Explain it", "Fill in each step.", [
      ["Round the loop.", [["The... pushes electricity along the wires", "cell", "bulb|wg", "switch|wg", "Cell."], ["Electricity flows through the...", "wires", "walls|wg", "clouds|wg", "Wires."], ["The bulb lights because the circuit is...", "complete", "incomplete|wg", "empty|wg", "Complete."], ["The wires join the positive and... ends", "negative", "central|wg", "outer|wg", "Negative."]]],
      ["Series.", [["In a series circuit all components are in the same...", "loop", "room|wg", "colour|wg", "Loop."], ["A break means the circuit is...", "incomplete", "complete|wg", "series|wg", "Incomplete."], ["A cell has one...", "unit", "wire|wg", "buzzer|wg", "Unit."], ["Two or more cells make a...", "battery", "bulb|wg", "motor|wg", "Battery."]]]
    ]), [
      ["What pushes electricity round a circuit?", "A cell or battery", "A bulb|wg", "A wire|wg", "Cell or battery.", "OAK-CC"],
      ["Which ends of the cell do wires join?", "The positive and negative ends", "Both the positive end|ps", "Neither end|wg", "Both ends.", "OAK-BC"],
      ["What makes a bulb light?", "A complete circuit", "A gap in the wire|oc", "No cell|oc", "Complete.", "OAK-BC"],
      ["How many loops does a series circuit have?", "One loop with all components in it", "A different loop for each component|ns", "None|ns", "Same loop.", "OAK-BC"],
      ["What does a gap in a loop do?", "Stops the electricity flowing", "Speeds it up|td", "Makes it brighter|td", "Stops it.", "OAK-TR"],
      ["What do we call the parts of a circuit?", "Components", "Contributors|wg", "Mini-machines|wg", "Components.", "OAK-CC"]
    ]),
    ctLv(9, "order", "build-in-order", [
      ctB("Build a circuit in order. First choose a source, a cell.", tpChain(["Cell"]), F("A simple electrical circuit has to have an electrical source, such as a battery"), [["source", "where electricity comes from"]]),
      ctB("Then join a wire from one end of the cell to the device.", tpChain(["Cell", "Wire", "Device"]), F("Wires must connect the positive and negative ends of the battery in a complete loop"), [["join", "connect"]]),
      ctB("Last join a wire from the device back to the other end of the cell. The loop is complete.", tpChain(["Cell", "Wire", "Device", "Wire", "Cell"]), F("A complete electrical circuit forms when all components are connected together correctly"), [["complete", "no breaks"]])
    ], ctPrd("What comes next?", [
      ["You have a cell and a wire on its positive end.", tpChain(["Cell", "Wire", "?"]), tpChain(["Cell", "Wire", "Bulb"]), "What do you add next?", "The device, such as a bulb", "Another cell, nothing else", "Nothing", "Device next."],
      ["You have a cell, a wire and a bulb.", tpChain(["Cell", "Wire", "Bulb", "?"]), tpChain(["Cell", "Wire", "Bulb", "Wire"]), "What do you add?", "A wire back to the other end of the cell", "A second bulb only", "Nothing", "Finish the loop."],
      ["The loop is finished.", tpChain(["Cell", "Wire", "Bulb", "Wire", "Cell"]), gcCir("Complete", "loop", "on", "bulb"), "What happens?", "The bulb lights", "The bulb stays off", "The cell disappears", "Complete."]
    ]), [
      ["What do you choose first when building a circuit?", "A source such as a cell", "A shadow|wg", "A gap|oc", "Source first.", "OAK-CC"],
      ["What joins the cell to the device?", "A wire", "A shadow|wg", "A gap|oc", "Wire.", "OAK-BC"],
      ["What finishes the loop?", "A wire back to the other end of the cell", "A gap|oc", "Taking away the cell|oc", "Finish loop.", "OAK-BC"],
      ["What happens when the loop is complete?", "The device works", "The device stays off|oc", "The cell disappears|wg", "It works.", "OAK-BC"],
      ["How many wires are needed to connect both cell ends to one device?", "Two", "One|ns", "Five|ns", "Both ends.", "OAK-BC"],
      ["What do scientists do to solve problems?", "Try out different ideas", "Work very quickly|wg", "Give up|wg", "Try ideas.", "OAK-BC"]
    ]),
    ctLv(10, "diagnose", "fix-the-circuit", [
      ctB("Fix the circuit. If there is no cell, the circuit has no power.", gcCir("No cell", "loop", "off", "bulb"), F("A circuit will not work unless it forms a complete loop with a cell or battery"), [["troubleshoot", "find and fix a problem"]]),
      ctB("If both wires are on the same end of the cell, move one to the other end.", gcCir("Same end", "samend"), F("A circuit with both wires on the same end of the cell will not work"), [["same end", "not the other end"]]),
      ctB("If a buzzer does not work, check it is connected the correct way round.", gcCir("Buzzer direction", "loop", "on", "buzzer"), F("A buzzer only works when connected in the correct direction"), [["check", "look carefully"]])
    ], ctClm([
      ["Fix: Ana's bulb will not light. Both wires go to the same end of the cell. She says the bulb is faulty.", "Is Ana right?", "No, move one wire to the other end of the cell", "Yes, buy a new cell|oc", "Yes, add more wire|oc", "Wires need both ends.", "OAK-SW"],
      ["Fix: Ben's buzzer is silent and he has joined it the wrong way round. He says buzzers do not need a direction.", "Is Ben right?", "No, a buzzer only works in the correct direction", "Yes, the cell is broken|oc", "Yes, any way works|oc", "Direction.", "OAK-TR"],
      ["Fix: Cleo's circuit has a bulb and wires but no cell. She says wires will give it power.", "Is Cleo right?", "No, she needs a cell or battery", "Yes, long wires power it|oc", "Yes, thicker wires power it|oc", "Needs a source.", "OAK-TR"]
    ]), [
      ["Why will a circuit with both wires on the same end of the cell not work?", "There is no complete loop to the other end", "The bulb is too dim|wg", "The cell is too bright|wg", "Both ends.", "OAK-SW"],
      ["What should you check if a buzzer is silent?", "That it is connected the correct way round", "That it is a bright colour|wg", "That the room is quiet|wg", "Direction.", "OAK-TR"],
      ["What does a circuit with no cell lack?", "A source of power", "A shadow|wg", "A switch only|wg", "No power.", "OAK-TR"],
      ["Which job is to check for circuits built incorrectly?", "An electrician", "A baker|wg", "A teacher only|wg", "Electrician.", "OAK-TR"],
      ["Which two things do scientists test to solve circuit problems?", "Connections and whether components work", "Colours and sizes|wg", "Names and dates|wg", "Test both.", "OAK-TR"],
      ["Which is a safety rule with electricity?", "Make sure your hands are dry", "Use appliances in the bath|oc", "Plug in wet hands|oc", "Dry hands.", "OAK-TR"]
    ]),
    ctLv(11, "calculate", "count-the-parts", [
      ctB("Practice sums with invented numbers. A battery has 3 cells and a spare cell sits on the table.", tpChain(["3 cells", "+ 1 spare", "= ?"]), F("A battery is a component which provides power and has more than one unit"), [["total", "all together"]]),
      ctB("3 plus 1 is 4 cells in all.", tpChain(["3 + 1", "= 4 cells"]), F("A battery is a component which provides power and has more than one unit"), [["plus", "add"]]),
      ctB("A circuit has 5 components and 2 are taken out. 5 minus 2 leaves 3.", tpChain(["5 - 2", "= 3 left"]), F("The basic elements of a circuit are called components"), [["minus", "take away"]])
    ], ctPrd("Practice sums", [
      ["Practice numbers: a battery has 3 cells and there is 1 spare cell.", tpChain(["3", "plus 1", "?"]), tpChain(["3 + 1", "= 4"]), "How many cells are there in all?", "4", "2", "31", "3 plus 1 is 4."],
      ["Practice numbers: a circuit has 5 components and 2 are taken out.", tpChain(["5", "minus 2", "?"]), tpChain(["5 - 2", "= 3"]), "How many components are left?", "3", "7", "2", "5 minus 2 is 3."],
      ["Practice numbers: 4 appliances use batteries and 6 use mains.", tpChain(["4", "plus 6", "?"]), tpChain(["4 + 6", "= 10"]), "How many appliances in all?", "10", "2", "24", "4 plus 6 is 10."]
    ]), [
      ["A battery has 3 cells and there is 1 spare. How many cells in all?", "4", "2|cs", "31|cs", "3 + 1.", "OAK-BC"],
      ["A circuit has 5 components and 2 are taken out. How many are left?", "3", "7|cs", "2|cs", "5 - 2.", "OAK-CC"],
      ["4 appliances use batteries and 6 use mains. How many in all?", "10", "2|cs", "24|cs", "4 + 6.", "OAK-AP"],
      ["Are the numbers in these sums from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-AP"],
      ["How many units does a cell have?", "One", "Two or more|ns", "None|ns", "One.", "OAK-BC"],
      ["Which grouping does an appliance with a plug belong in?", "Mains", "Battery|ms", "Neither|oc", "Plug means mains.", "OAK-AP"]
    ]),
    ctLv(12, "joined up", "the-whole-circuit", [
      ctB("Put it together. A circuit is a closed loop that electricity flows through to make a component work.", gcCir("A circuit", "loop", "on", "bulb"), F("A circuit is a closed loop or path that electricity can flow through to make a component work"), [["circuit", "a closed loop for electricity"]]),
      ctB("A series circuit has all its components in the same loop. A cell or battery provides the power.", gcCir("Series", "series"), F("A series circuit has all its components in the same loop"), [["series", "all in one loop"]]),
      ctB("Appliances use batteries or mains. An electrician checks for circuits built incorrectly.", gcCir("Appliances", "appl"), F("Some appliances use batteries and some use mains electricity; electricians check for incorrectly built circuits"), [["electrician", "an expert in electrical circuits"]])
    ], ctExp("The whole circuit", "Join it all up.", [
      ["The circuit.", [["A complete circuit has no...", "breaks", "wires|wg", "cells|wg", "Breaks."], ["A series circuit has all components in the same...", "loop", "room|wg", "box|wg", "Loop."], ["A cell provides...", "power", "noise|wg", "shadows|wg", "Power."], ["An incomplete circuit has a...", "break", "battery|wg", "bulb|wg", "Break."]]],
      ["Electricity at home.", [["An appliance is a device that uses... to do a job", "electricity", "shadows|wg", "colours|wg", "Electricity."], ["Some appliances are powered by...", "mains electricity", "wind|wg", "sound|wg", "Mains."], ["An electrician checks for circuits built...", "incorrectly", "beautifully|wg", "quickly|wg", "Incorrectly."], ["Dry hands are a rule of...", "safety", "design|wg", "colour|wg", "Safety."]]]
    ]), [
      ["What is a circuit?", "A closed loop that electricity flows through", "A kind of wire|wg", "A kind of bulb|wg", "Loop.", "OAK-BC"],
      ["What is a series circuit?", "All components in the same loop", "All components in different loops|ns", "No components|ns", "Same loop.", "OAK-BC"],
      ["What does a complete circuit have?", "No breaks", "A gap|oc", "No cell|oc", "No breaks.", "OAK-BC"],
      ["Which two ways power appliances?", "Batteries and mains", "Shadows and wind|wg", "Sound and light|wg", "Batteries or mains.", "OAK-AP"],
      ["What does an electrician do?", "Checks for circuits built incorrectly", "Bakes bread|wg", "Draws maps|wg", "Checks circuits.", "OAK-TR"],
      ["Which is a safety rule?", "Do not use electrical appliances in bathrooms", "Use wet hands on plugs|oc", "Bundle cables into a ball|oc", "Bathrooms.", "OAK-TR"]
    ])
  ]);
})();
