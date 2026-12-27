// Science Year 4: Switches (Oak National Academy, Simple electrical circuits). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const SRC = [
    S("OAK-SW", "Switches (Year 4): switches are used to control circuits; a switch breaks a circuit by creating a gap between components where electricity cannot flow; switches turn bulbs, buzzers and motors on and off; different types of switch such as slide and push button control many appliances used every day; a control variable is kept the same in an investigation; leave plug sockets off when not in use", BASE + "switches"),
    S("OAK-BC", "Building simple circuits (Year 4): a complete circuit forms when all components are connected correctly with no breaks; an incomplete circuit has components not connected correctly or has breaks in it; a series circuit has all its components in the same loop", BASE + "building-simple-circuits"),
    S("OAK-TR", "Troubleshooting problems with circuits (Year 4): a circuit will not work unless it forms a complete loop with a cell or battery; scientists test whether components are connected correctly and whether they work; electricians check for circuits built incorrectly or with faulty wiring", BASE + "troubleshooting-problems-with-circuits"),
    S("OAK-WE", "Working with electricity (Year 4): electrical engineers run tests to design new circuits for appliances; electricians fix wiring problems, check whether circuits were built incorrectly and repair broken appliances", BASE + "working-with-electricity"),
    S("OAK-AP", "Electrical appliances (Year 4): an electric appliance is a device that uses electricity to perform a function; some appliances use batteries and some use mains electricity", BASE + "electrical-appliances")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";

  gkTopic("sci4-switches", "electricity", "Electricity", "Switches", SRC, [
    ctLv(1, "recognise", "what-a-switch-does", [
      ctB("A switch is used to control a circuit.", gcCir("A switch", "switch", "closed", "bulb"), F("Switches are used to control circuits"), [["control", "decide when it works"]]),
      ctB("A switch can stop electricity flowing or let it flow.", gcCir("Open: stops", "switch", "open", "bulb"), F("A switch is part of an electrical circuit that can stop or allow electricity to flow"), [["switch", "a part that stops or allows the flow"]]),
      ctB("Switches turn bulbs, buzzers and motors on and off.", gcCir("On and off", "parts", "devices a switch controls"), F("Switches are used to turn bulbs, buzzers and motors on and off"), [["motor", "a device that makes something spin"]])
    ], ctSort("A switch job?", "Is this what a switch does?", "A switch does this", "Another component does this", [["Stops electricity flowing", "paper", 0], ["Lets electricity flow", "paper", 0], ["Turns a bulb on and off", "paper", 0], ["Makes light", "paper", 1], ["Provides power", "paper", 1], ["Makes a noise", "paper", 1]]), [
      ["What is a switch used for?", "To control a circuit", "To make light|wg", "To store power|wg", "Control.", "OAK-SW"],
      ["What can a switch do to electricity?", "Stop it or allow it to flow", "Make it louder|wg", "Make it a colour|wg", "Stop or allow.", "OAK-SW"],
      ["Can a switch turn a bulb on and off?", "Yes", "No|oc", "Only a cell|oc", "Bulb.", "OAK-SW"],
      ["Can a switch turn a buzzer on and off?", "Yes", "No|oc", "Only a cell|oc", "Buzzer.", "OAK-SW"],
      ["Can a switch turn a motor on and off?", "Yes", "No|oc", "Only a cell|oc", "Motor.", "OAK-SW"],
      ["What do we call a circuit with all parts connected and no breaks?", "Complete", "Incomplete|wg", "Series only|wg", "Complete.", "OAK-BC"]
    ]),
    ctLv(2, "observe", "the-switch-in-the-loop", [
      ctB("Put a switch in the loop. Closed, the loop is complete and the bulb lights.", gcCir("Switch closed", "switch", "closed", "bulb"), F("A complete circuit has all components connected correctly with no breaks"), [["closed", "no gap"]]),
      ctB("Open the switch and there is a gap. Electricity cannot flow.", gcCir("Switch open", "switch", "open", "bulb"), F("A switch breaks a circuit by making a space between components where the electricity cannot flow"), [["open", "a gap"]]),
      ctB("The bulb goes out because the circuit is incomplete.", gcCir("Bulb off", "switch", "open", "bulb"), F("An incomplete circuit has breaks in it"), [["incomplete", "has a break"]])
    ], ctSort("Complete or incomplete?", "Is there a gap in the loop?", "Complete circuit", "Incomplete circuit", [["Switch closed", "paper", 0], ["No gap in the loop", "paper", 0], ["Bulb is lit", "paper", 0], ["Switch open", "paper", 1], ["A gap in the loop", "paper", 1], ["Bulb is off", "paper", 1]]), [
      ["What happens when the switch is closed?", "The loop is complete", "The loop is broken|td", "The cell disappears|wg", "Complete.", "OAK-BC"],
      ["What happens when the switch is open?", "There is a gap and electricity cannot flow", "The bulb gets brighter|td", "The bulb stays lit|fc", "Gap.", "OAK-SW"],
      ["Why does the bulb go out when the switch opens?", "The circuit is incomplete", "The wires melt|wg", "The cell grows|wg", "Incomplete.", "OAK-BC"],
      ["Does electricity flow across a gap?", "No", "Yes|oc", "Yes, a little|oc", "It cannot.", "OAK-SW"],
      ["Which word means no breaks in the loop?", "Complete", "Incomplete|wg", "Broken|wg", "Complete.", "OAK-BC"],
      ["How does a switch break a circuit?", "By making a space between components", "By removing the cell|wg", "By painting the wire|wg", "A space.", "OAK-SW"]
    ]),
    ctLv(3, "apply", "a-gap-in-the-circuit", [
      ctB("A switch breaks a circuit by creating a gap between components.", gcCir("A gap", "switch", "open", "bulb"), F("Switches can break a circuit by making a space between components where the electricity cannot flow"), [["gap", "a space between parts"]]),
      ctB("Closing the switch removes the gap. Electricity can flow.", gcCir("No gap", "switch", "closed", "buzzer"), F("A complete circuit has all components connected correctly with no breaks"), [["flow", "move steadily"]]),
      ctB("So a switch turns a device on by completing the loop and off by breaking it.", tpChain(["Switch closed", "Loop complete", "Device on"]), F("Switches are used to turn bulbs, buzzers and motors on and off"), [["complete", "no breaks"]])
    ], ctExp("On and off", "Say what happens.", [
      ["The gap.", [["A switch breaks a circuit by making a...", "gap", "wire|wg", "cell|wg", "Gap."], ["Electricity cannot flow across a...", "gap", "wire|wg", "cell|wg", "Gap."], ["A closed switch makes the circuit...", "complete", "incomplete|wg", "empty|wg", "Complete."], ["An open switch makes the circuit...", "incomplete", "complete|wg", "series|wg", "Incomplete."]]],
      ["Devices.", [["A closed switch turns the bulb...", "on", "off|td", "away|wg", "On."], ["An open switch turns the bulb...", "off", "on|td", "away|wg", "Off."], ["A switch can also turn a buzzer on and...", "off", "sideways|wg", "brown|wg", "Off."], ["A switch can turn a motor on and...", "off", "sideways|wg", "brown|wg", "Off."]]]
    ]), [
      ["What does an open switch make in the circuit?", "A gap", "A new cell|wg", "A longer wire|wg", "Gap.", "OAK-SW"],
      ["What does a closed switch do?", "Completes the loop", "Breaks the loop|td", "Removes the cell|wg", "Completes.", "OAK-BC"],
      ["A switch is open. What is the bulb doing?", "Off", "On|td", "Brighter|td", "Off.", "OAK-SW"],
      ["A switch is closed. What is the bulb doing?", "On", "Off|td", "Dimmer|td", "On.", "OAK-SW"],
      ["Can a switch control a motor?", "Yes", "No|oc", "Only a bulb|oc", "Yes.", "OAK-SW"],
      ["What cannot cross a gap in a circuit?", "Electricity", "Shadows|wg", "Sound|wg", "Electricity.", "OAK-SW"]
    ]),
    ctLv(4, "infer", "predict-the-switch", [
      ctB("Predict what a switch does. Closed, the circuit is complete.", gcCir("Closed", "switch", "closed", "bulb"), F("A complete circuit has all components connected correctly with no breaks"), [["predict", "say what will happen"]]),
      ctB("Open, there is a gap. The bulb stays off.", gcCir("Open", "switch", "open", "bulb"), F("Switches can break a circuit by making a space between components where the electricity cannot flow"), [["open", "a gap"]]),
      ctB("The same works for a buzzer or a motor.", gcCir("Closed with a buzzer", "switch", "closed", "buzzer"), F("Switches are used to turn bulbs, buzzers and motors on and off"), [["buzzer", "makes a noise"]])
    ], ctPrd("What happens?", [
      ["The switch is closed in a circuit with a cell and a bulb.", gcCir("Closed", "switch", "closed", "bulb"), gcCir("Lit", "switch", "closed", "bulb"), "What does the bulb do?", "It lights", "It stays off", "It goes dim", "Complete."],
      ["The switch is open in a circuit with a cell and a buzzer.", gcCir("Open", "switch", "open", "buzzer"), gcCir("Silent", "switch", "open", "buzzer"), "What does the buzzer do?", "It is silent", "It buzzes", "It buzzes quietly", "Gap."],
      ["The switch is closed in a circuit with a cell and a motor.", gcCir("Closed", "switch", "closed", "motor"), gcCir("Spinning", "switch", "closed", "motor"), "What does the motor do?", "It spins", "It stops", "It melts", "Complete."]
    ]), [
      ["A switch is closed. What does the bulb do?", "Lights", "Stays off|td", "Gets cold|wg", "Complete.", "OAK-BC"],
      ["A switch is open. What does the buzzer do?", "Stays silent", "Buzzes|td", "Buzzes loudly|td", "Gap.", "OAK-SW"],
      ["A switch is closed. What does the motor do?", "Spins", "Stops|td", "Melts|wg", "Complete.", "OAK-SW"],
      ["What is a switch that is open?", "A gap in the circuit", "A new wire|wg", "A new cell|wg", "Gap.", "OAK-SW"],
      ["A switch turns a device off by making the circuit...", "Incomplete", "Complete|td", "Longer|wg", "Incomplete.", "OAK-BC"],
      ["What does a switch control?", "A circuit", "A shadow|wg", "A colour|wg", "Circuit.", "OAK-SW"]
    ]),
    ctLv(5, "evidence", "check-switch-claims", [
      ctB("Check a claim. A closed switch breaks a circuit. That is false. An open switch breaks it.", gcCir("Open breaks it", "switch", "open", "bulb"), F("Switches can break a circuit by making a space between components"), [["claim", "something someone says is true"]]),
      ctB("Check another. A bulb stays lit with the switch open. That is false.", gcCir("Open, bulb off", "switch", "open", "bulb"), F("An incomplete circuit has breaks in it"), [["false", "not true"]]),
      ctB("A switch can only control a bulb. That is false. It can control a buzzer or a motor too.", gcCir("Other devices", "parts", "buzzer and motor too"), F("Switches are used to turn bulbs, buzzers and motors on and off"), [["control", "decide when it works"]])
    ], ctClm([
      ["Switch: Ana says a closed switch makes a gap in the circuit.", "Is Ana right?", "No, a closed switch has no gap", "Yes, closed means gap|oc", "Yes, if the cell is new|oc", "Open makes the gap.", "OAK-SW"],
      ["Switch: Ben says a bulb lights when the switch is open.", "Is Ben right?", "No, an open switch makes the circuit incomplete", "Yes, always|oc", "Yes, if the wire is long|oc", "Gap.", "OAK-SW"],
      ["Switch: Cleo says a switch can only turn bulbs on and off.", "Is Cleo right?", "No, it can also control buzzers and motors", "Yes, only bulbs|oc", "Yes, bulbs and cells|oc", "Three devices.", "OAK-SW"]
    ]), [
      ["Does a closed switch make a gap?", "No", "Yes|oc", "Yes, a tiny one|oc", "No gap.", "OAK-SW"],
      ["Does a bulb light when the switch is open?", "No", "Yes|oc", "Yes, dimly|oc", "Incomplete.", "OAK-SW"],
      ["Can a switch control a buzzer?", "Yes", "No|oc", "Only a bulb|oc", "Yes.", "OAK-SW"],
      ["Are switches only found in circuits made by scientists?", "No, many everyday appliances use them", "Yes|oc", "Yes, only in labs|oc", "Appliances.", "OAK-SW"],
      ["Which tests whether components work?", "A scientist", "A shadow|wg", "A switch only|wg", "Scientists test.", "OAK-TR"],
      ["What does an incomplete circuit have?", "A break", "No cell|ms", "No wire|ms", "A break.", "OAK-BC"]
    ]),
    ctLv(6, "compare", "types-of-switch", [
      ctB("Switches come in different types. A push button switch is one.", gcCir("Push button", "switch", "closed", "bulb", "push button, pressed"), F("Different types of switch, such as slide and push button, control many electrical appliances"), [["push button", "pressed to work"]]),
      ctB("A slide switch is another type. Many appliances use these.", gcCir("Slide", "switch", "open", "bulb", "slide switch, off"), F("Different types of switch such as slide and push button are used to control many electrical appliances we use every day"), [["slide", "moved along"]]),
      ctB("A toggle switch is a third type that was named in an Oak quiz.", T3([["Push button", "Pressed"], ["Slide", "Moved along"], ["Toggle", "Flicked"]], "Switch types", ["#2f5fd0", "#17856b", "#8a4a9e"]), F("Oak's quizzes name push button, slide and toggle switches"), [["toggle", "flicked up or down"]])
    ], ctSort("Switch or not?", "Is it a type of switch?", "A type of switch", "Not a switch", [["Push button", "paper", 0], ["Slide switch", "paper", 0], ["Toggle switch", "paper", 0], ["Cell", "paper", 1], ["Bulb", "paper", 1], ["Wire", "paper", 1]]), [
      ["Which is a type of switch?", "Push button", "Bulb|wg", "Wire|wg", "Push button.", "OAK-SW"],
      ["Which is another type of switch?", "Slide", "Cell|wg", "Motor|wg", "Slide.", "OAK-SW"],
      ["What controls many everyday appliances?", "Different types of switch", "Only one kind of switch|oc", "Wires only|wg", "Many types.", "OAK-SW"],
      ["Which is not a switch?", "A bulb", "A push button|wg", "A slide switch|wg", "Bulb.", "OAK-SW"],
      ["Which does a switch do to a circuit?", "Controls it", "Powers it|wg", "Paints it|wg", "Control.", "OAK-SW"],
      ["Which is a source of power?", "A cell", "A switch|wg", "A bulb|wg", "Cell.", "OAK-BC"]
    ]),
    ctLv(7, "classify", "what-a-switch-controls", [
      ctB("A switch controls a bulb. Pressing it turns the light on or off.", gcCir("A bulb", "switch", "closed", "bulb"), F("Switches are used to turn bulbs, buzzers and motors on and off"), [["control", "decide when it works"]]),
      ctB("A switch also controls a buzzer or a motor.", gcCir("A motor", "switch", "closed", "motor"), F("Switches are used to turn bulbs, buzzers and motors on and off"), [["motor", "makes something spin"]]),
      ctB("Appliances use switches too. A clock radio has a slide switch.", gcCir("Appliances", "appl"), F("Different types of switches are used to control many electrical appliances we use every day"), [["appliance", "a device that does a job"]])
    ], ctPrd("What does the switch control?", [
      ["A switch is in a loop with a cell and a motor.", gcCir("Motor", "switch", "closed", "motor"), gcCir("Motor spins", "switch", "closed", "motor"), "What does the switch turn on and off?", "The motor", "The cell", "The wire", "Controls the device."],
      ["A switch is in a loop with a cell and a buzzer.", gcCir("Buzzer", "switch", "closed", "buzzer"), gcCir("Buzzer sounds", "switch", "closed", "buzzer"), "What does the switch turn on and off?", "The buzzer", "The cell", "The wire", "Controls the device."],
      ["A clock radio has a switch.", gcCir("Clock radio", "appl"), gcCir("A slide switch", "switch", "open", "bulb", "slide switch"), "What type of switch does the clock radio have?", "A slide switch", "A toggle switch", "A push button", "Slide."]
    ]), [
      ["What does a switch in a motor circuit control?", "The motor", "The cell|ms", "The wire|ms", "Motor.", "OAK-SW"],
      ["What does a switch in a buzzer circuit control?", "The buzzer", "The cell|ms", "The wire|ms", "Buzzer.", "OAK-SW"],
      ["What type of switch is shown on the clock radio?", "Slide", "Toggle|wg", "Push button|wg", "Slide.", "OAK-SW"],
      ["Which can switches control every day?", "Many electrical appliances", "Only toys|oc", "Only bulbs|oc", "Appliances.", "OAK-SW"],
      ["What does a switch need to turn the device on?", "A closed circuit with no gap", "A gap|td", "No cell|oc", "Complete.", "OAK-BC"],
      ["What does a switch do to the loop when it turns a device off?", "Breaks it", "Completes it|td", "Paints it|wg", "Breaks.", "OAK-SW"]
    ]),
    ctLv(8, "explain", "explain-on-and-off", [
      ctB("Explain how a switch turns a bulb on. Pressing it closes the gap.", tpChain(["Press switch", "Gap closes"]), F("Switches are used to control circuits"), [["close", "shut a gap"]]),
      ctB("With no gap the loop is complete, so electricity flows and the bulb lights.", tpChain(["Gap closes", "Loop complete", "Bulb lights"]), F("A complete circuit has all components connected correctly with no breaks"), [["flows", "moves steadily"]]),
      ctB("Opening the switch makes a gap again. The bulb goes out.", tpChain(["Switch opens", "Gap", "Bulb off"]), F("A switch breaks a circuit by creating a gap between components where electricity cannot flow"), [["gap", "a space with no connection"]])
    ], ctExp("Explain it", "Fill in each step.", [
      ["Turning on.", [["Pressing the switch closes the...", "gap", "cell|wg", "wire|wg", "Gap."], ["The loop is then...", "complete", "broken|td", "empty|wg", "Complete."], ["Electricity can...", "flow", "stop|td", "sleep|wg", "Flow."], ["So the bulb...", "lights", "melts|wg", "falls|wg", "Lights."]]],
      ["Turning off.", [["Opening the switch makes a...", "gap", "cell|wg", "bulb|wg", "Gap."], ["Electricity cannot...", "flow", "stop|td", "sleep|wg", "Flow."], ["The circuit is...", "incomplete", "complete|td", "series only|wg", "Incomplete."], ["So the bulb goes...", "out", "up|wg", "round|wg", "Out."]]]
    ]), [
      ["What does pressing a switch to turn a bulb on do to the gap?", "Closes it", "Makes it bigger|td", "Moves it|wg", "Closes.", "OAK-SW"],
      ["Why does the bulb light when the switch is closed?", "The loop is complete", "The loop is broken|td", "The cell is bigger|wg", "Complete.", "OAK-BC"],
      ["Why does the bulb go out when the switch opens?", "The circuit is incomplete", "The wires disappear|wg", "The cell wakes up|wg", "Gap.", "OAK-SW"],
      ["What cannot happen across a gap?", "Electricity flowing", "Light shining|wg", "Wires bending|wg", "Flow.", "OAK-SW"],
      ["What is the circuit like with the switch open?", "Incomplete", "Complete|td", "Bigger|wg", "Incomplete.", "OAK-BC"],
      ["What is the circuit like with the switch closed?", "Complete", "Incomplete|td", "Smaller|wg", "Complete.", "OAK-BC"]
    ]),
    ctLv(9, "order", "from-press-to-light", [
      ctB("Put the steps in order. First someone presses the push button switch.", tpChain(["Press the switch"]), F("Switches are used to control circuits"), [["press", "push down"]]),
      ctB("Then the gap closes and the loop is complete.", tpChain(["Press", "Gap closes", "Loop complete"]), F("A complete circuit has all components connected correctly with no breaks"), [["complete", "no breaks"]]),
      ctB("Last the electricity flows and the device works.", tpChain(["Press", "Gap closes", "Loop complete", "Device works"]), F("A complete circuit has all components connected correctly with no breaks"), [["device", "something made for a purpose"]])
    ], ctPrd("What comes next?", [
      ["Someone presses a push button switch.", tpChain(["Press", "?"]), tpChain(["Press", "Gap closes"]), "What happens first in the switch?", "The gap closes", "The cell melts", "The wire grows", "Gap closes first."],
      ["The gap has closed.", tpChain(["Gap closes", "?"]), tpChain(["Gap closes", "Loop complete"]), "What is the loop now?", "Complete", "Incomplete", "Empty", "Complete."],
      ["The loop is complete.", tpChain(["Loop complete", "?"]), tpChain(["Loop complete", "Device works"]), "What does the device do?", "It works", "It stays off", "It shrinks", "Flow."]
    ]), [
      ["What happens first when a switch is pressed to turn something on?", "The gap closes", "The cell melts|wg", "The wire grows|wg", "Gap closes.", "OAK-SW"],
      ["After the gap closes, the loop is...", "Complete", "Incomplete|td", "Empty|wg", "Complete.", "OAK-BC"],
      ["After the loop is complete, the device...", "Works", "Stays off|td", "Disappears|wg", "Works.", "OAK-SW"],
      ["Which order turns a device off?", "Switch opens, gap, device off", "Device off, gap, switch opens|td", "Gap, device off, switch opens|td", "Open first.", "OAK-SW"],
      ["What do you call a gap that stops electricity?", "A break", "A source|wg", "A device|wg", "Break.", "OAK-BC"],
      ["What controls a circuit?", "A switch", "A shadow|wg", "A cloud|wg", "Switch.", "OAK-SW"]
    ]),
    ctLv(10, "diagnose", "fix-the-switch-circuit", [
      ctB("Fix a switch circuit. If the bulb will not light, first check the switch is closed.", gcCir("Check the switch", "switch", "open", "bulb"), F("Scientists test whether components are connected correctly and whether they work"), [["check", "look carefully"]]),
      ctB("Then check there is a cell and that both ends of it are joined.", gcCir("Check the cell", "samend"), F("A circuit with both wires on the same end of the cell will not work"), [["cell", "provides power"]]),
      ctB("In a fair test of switches, keep the control variable the same each time.", T3([["Change", "One thing"], ["Keep the same", "Control variable"]], "Fair test", ["#2f5fd0", "#17856b"]), F("A control variable is a variable kept the same throughout an investigation"), [["control variable", "a thing kept the same"]])
    ], ctClm([
      ["Fix: Ana's bulb is off. Her switch is open. She says the bulb is faulty.", "Is Ana right?", "No, close the switch to complete the circuit", "Yes, replace the cell|oc", "Yes, add more wire|oc", "Check the switch.", "OAK-SW"],
      ["Fix: Ben has a closed switch and no cell. He says the circuit will work.", "Is Ben right?", "No, it needs a cell or battery", "Yes, switches give power|oc", "Yes, wires give power|oc", "Needs a source.", "OAK-TR"],
      ["Fix: Cleo changes the switch, the wire and the bulb at once. She says she has a fair test.", "Is Cleo right?", "No, a fair test changes only one thing", "Yes, change everything|oc", "Yes, speed matters most|oc", "One thing.", "OAK-SW"]
    ]), [
      ["The bulb is off and the switch is open. What do you do?", "Close the switch", "Add a shadow|wg", "Remove the cell|wg", "Close.", "OAK-SW"],
      ["What does a circuit with a switch still need?", "A cell or battery", "A shadow|wg", "A gap|oc", "Source.", "OAK-TR"],
      ["What is a control variable?", "A thing kept the same in an investigation", "A thing changed every time|td", "A kind of wire|wg", "Same.", "OAK-SW"],
      ["Which job checks for circuits built incorrectly?", "An electrician", "A baker|wg", "A painter|wg", "Electrician.", "OAK-TR"],
      ["Which job designs new circuits for appliances?", "An electrical engineer", "A baker|wg", "A painter|wg", "Engineer.", "OAK-WE"],
      ["Which rule helps keep us safe?", "Leave plug sockets off when not in use", "Leave sockets on all night|oc", "Plug in with wet hands|oc", "Sockets off.", "OAK-SW"]
    ]),
    ctLv(11, "calculate", "count-the-switches", [
      ctB("Practice sums with invented numbers. A house has 6 lights and 4 are switched on.", tpChain(["6 lights", "4 on", "? off"]), F("Switches are used to turn bulbs, buzzers and motors on and off"), [["remain", "are left"]]),
      ctB("6 minus 4 leaves 2 lights switched off.", tpChain(["6 - 4", "= 2 off"]), F("Switches are used to turn bulbs, buzzers and motors on and off"), [["minus", "take away"]]),
      ctB("A circuit has 3 switches and another has 2. 3 plus 2 is 5 switches in all.", tpChain(["3 + 2", "= 5"]), F("Switches are used to control circuits"), [["plus", "add"]])
    ], ctPrd("Practice sums", [
      ["Practice numbers: 6 lights and 4 are switched on.", tpChain(["6", "minus 4", "?"]), tpChain(["6 - 4", "= 2"]), "How many are off?", "2", "10", "4", "6 minus 4 is 2."],
      ["Practice numbers: 3 switches in one circuit and 2 in another.", tpChain(["3", "plus 2", "?"]), tpChain(["3 + 2", "= 5"]), "How many switches in all?", "5", "1", "32", "3 plus 2 is 5."],
      ["Practice numbers: 8 switches and 3 are closed.", tpChain(["8", "minus 3", "?"]), tpChain(["8 - 3", "= 5"]), "How many are open?", "5", "11", "3", "8 minus 3 is 5."]
    ]), [
      ["6 lights are in a house and 4 are on. How many are off?", "2", "10|cs", "4|cs", "6 - 4.", "OAK-SW"],
      ["3 switches are in one circuit and 2 in another. How many in all?", "5", "1|cs", "32|cs", "3 + 2.", "OAK-SW"],
      ["8 switches and 3 are closed. How many are open?", "5", "11|cs", "3|cs", "8 - 3.", "OAK-SW"],
      ["Are the numbers in these sums from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-SW"],
      ["What does a closed switch mean for a bulb?", "It lights", "It stays off|td", "It melts|wg", "Complete.", "OAK-BC"],
      ["What does an open switch make?", "A gap", "A new cell|wg", "A longer wire|wg", "Gap.", "OAK-SW"]
    ]),
    ctLv(12, "joined up", "the-whole-switch", [
      ctB("Put it together. A switch controls a circuit by opening and closing a gap.", gcCir("A switch", "switch", "closed", "bulb"), F("Switches are used to control circuits"), [["switch", "stops or allows the flow"]]),
      ctB("Closed, the circuit is complete and the device works. Open, there is a gap and the device is off.", gcCir("A gap", "switch", "open", "motor"), F("Switches break a circuit by making a space between components where electricity cannot flow"), [["gap", "a space with no connection"]]),
      ctB("Switches control bulbs, buzzers and motors, and many appliances at home.", gcCir("Appliances", "appl"), F("Different types of switches are used to control many electrical appliances we use every day"), [["appliances", "devices that do a job"]])
    ], ctExp("The whole switch", "Join it all up.", [
      ["The switch.", [["A switch controls a...", "circuit", "shadow|wg", "colour|wg", "Circuit."], ["An open switch makes a...", "gap", "cell|wg", "bulb|wg", "Gap."], ["A closed switch makes the circuit...", "complete", "incomplete|td", "empty|wg", "Complete."], ["Electricity cannot flow across a...", "gap", "wire|wg", "cell|wg", "Gap."]]],
      ["Everyday.", [["Switches can turn a bulb, a buzzer or a motor on and...", "off", "up|wg", "round|wg", "Off."], ["A slide switch is a... of switch", "type", "colour|wg", "part of the cell|wg", "Type."], ["Many appliances use...", "switches", "shadows|wg", "clouds|wg", "Switches."], ["An electrician checks for circuits built...", "incorrectly", "beautifully|wg", "quickly|wg", "Incorrectly."]]]
    ]), [
      ["What does a switch control?", "A circuit", "A shadow|wg", "A cloud|wg", "Circuit.", "OAK-SW"],
      ["How does a switch stop electricity?", "By making a gap", "By melting the wire|wg", "By removing the bulb|wg", "Gap.", "OAK-SW"],
      ["What is a circuit with a closed switch?", "Complete", "Incomplete|td", "Empty|wg", "Complete.", "OAK-BC"],
      ["Which two are types of switch?", "Slide and push button", "Cell and bulb|wg", "Wire and motor|wg", "Types.", "OAK-SW"],
      ["Which devices can switches control?", "Bulbs, buzzers and motors", "Only cells|oc", "Only wires|oc", "Many devices.", "OAK-SW"],
      ["What does an open switch do to the device?", "Turns it off", "Turns it on|td", "Makes it bigger|wg", "Off.", "OAK-SW"]
    ])
  ]);
})();
