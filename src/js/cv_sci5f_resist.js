// Science Year 5: Friction, air resistance and water resistance (Oak National Academy). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/forces-including-simple-machines/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-FRI", "Friction: plan (Year 5): friction is a force between surfaces that are moving, or trying to move, across each other; friction acts opposite to the direction an object moves; a rough surface creates more friction than a smooth one; changing only one variable means no other factor can affect the test results; a misconception that friction is always unhelpful, whereas it is useful for braking and turning", BASE + "friction-plan"),
    S("OAK-AIR", "Air resistance: plan (Year 5): air resistance is a force caused by air moving against the surface of an object; it is a type of frictional force that acts in the opposite direction to the movement of an object; it can be helpful or unhelpful (a parachutist controlling descent is helpful, an athlete running as fast as possible or a racing car crossing the finish line first is unhelpful); objects with greater air resistance fall slowly; a parachute works because air pushes up against the canopy; a fair test changes only one variable; misconception that all objects have the same air resistance whatever their size or shape", BASE + "air-resistance-plan"),
    S("OAK-WTP", "Water resistance: plan (Year 5): water resistance is a force which acts to slow down or stop objects that are moving through liquid; it acts in the opposite direction to a moving object; it is a type of friction between a liquid and the surface of an object; misconception that all objects experience the same water resistance regardless of size or shape; scientists control variables to plan tests", BASE + "water-resistance-plan"),
    S("OAK-WTR", "Water resistance: do and review (Year 5): a greater surface area on a moving object can increase water resistance; larger surface area increases water resistance and air resistance and smaller surface area decreases both; scientists repeat measurements to check results are reliable; submarine in the sea is water resistance, helicopter flying is air resistance, car tyres on a road is friction; runners use parachutes to increase air resistance so they work harder", BASE + "water-resistance-do-and-review")
  ];

  g5Topic("sci5-resistance", "force5", "Forces", "Friction, air resistance and water resistance", SRC, [
    ctLv(1, "recognise", "resistance-words", [
      ctB("Friction is a force between surfaces that are moving, or trying to move, across each other.", g5fRow("Friction", [C("shoe", "Shoe"), C("rough", "Ground")]), F("Friction is a force between surfaces moving, or trying to move, across each other"), [["friction", "a force between surfaces"], ["surface", "the top or outside layer"]]),
      ctB("Air resistance is friction between the air and a moving object.", g5fRow("Air", [C("heli", "Helicopter", "air resistance")]), F("Air resistance is a type of frictional force between the air and the surface of a moving object"), [["air resistance", "friction with the air"]]),
      ctB("Water resistance is friction between water and a moving object.", g5fRow("Water", [C("sub", "Submarine", "water resistance")]), F("Water resistance is a type of friction between a liquid and the surface of an object"), [["water resistance", "friction with water"]])
    ], ctSort("Air or water?", "Which resistance acts?", "Air resistance", "Water resistance", [["A helicopter flying", "paper", 0], ["A parachute falling", "paper", 0], ["A bird flying", "paper", 0], ["A submarine in the sea", "paper", 1], ["A swimmer moving", "paper", 1], ["A boat on a river", "paper", 1]]), [
      ["What is friction?", "A force between surfaces moving across each other", "A force from the Sun|ms", "A kind of light|ms", "Friction.", "OAK-FRI"],
      ["What is air resistance?", "A frictional force between air and a moving object", "A kind of wind farm|ms", "A kind of gravity|ms", "Air resistance.", "OAK-AIR"],
      ["What is water resistance?", "A force that slows objects moving through liquid", "A force that speeds them up|ms", "A kind of magnet|ms", "Water resistance.", "OAK-WTP"],
      ["What is a surface?", "The top or outside layer of an object", "The inside of an object|ms", "A kind of speed|ms", "Surface.", "OAK-FRI"],
      ["Which example is water resistance?", "A submarine moving through the sea", "A helicopter flying|ms", "Car tyres on a road|ms", "Sea.", "OAK-WTR"],
      ["Which example is friction between tyres and road?", "Car tyres on a road", "A submarine in the sea|ms", "A helicopter flying|ms", "Tyres.", "OAK-WTR"]
    ]),
    ctLv(2, "observe", "rough-or-smooth", [
      ctB("A rough surface creates more friction than a smooth one.", g5fRow("Rough", [C("rough", "Rough", "more friction"), C("smooth", "Smooth", "less friction")]), F("A rough surface creates more friction than a smooth surface"), [["rough", "bumpy, not smooth"], ["smooth", "even, with no bumps"]]),
      ctB("Friction slows things down.", g5fRow("Slows", [C("shoe", "Moving"), C("rough", "Friction")]), F("Friction slows moving objects down"), [["slow", "move less quickly"]]),
      ctB("Friction acts in the opposite direction to the movement.", g5fRow("Opposite", [C("shoe", "Moves right"), C("rough", "Friction left")]), F("Friction acts opposite to the direction an object moves"), [["opposite", "the other way"]])
    ], ctSort("More or less friction?", "Rough or smooth?", "More friction", "Less friction", [["Rough carpet", "paper", 0], ["Sandpaper", "paper", 0], ["A gravel path", "paper", 0], ["Smooth ice", "paper", 1], ["A polished floor", "paper", 1], ["A smooth plastic sheet", "paper", 1]]), [
      ["Which surface creates more friction?", "A rough surface", "A smooth surface|ms", "Neither|ms", "Rough.", "OAK-FRI"],
      ["Which surface creates less friction?", "A smooth surface", "A rough surface|ms", "A hot surface|ms", "Smooth.", "OAK-FRI"],
      ["Which way does friction act?", "Opposite to the direction of movement", "The same way as movement|wg", "Straight up|wg", "Opposite.", "OAK-FRI"],
      ["What does friction do to moving objects?", "Slows them down", "Speeds them up|ms", "Makes them glow|ms", "Slows.", "OAK-AIR"],
      ["Friction acts between ...", "two surfaces", "two sounds|ms", "two colours|ms", "Surfaces.", "OAK-FRI"],
      ["A sledge slides on snow. Which force acts opposite to its movement?", "Friction", "Magnetism|ms", "Light|ms", "Friction.", "OAK-WTP"]
    ]),
    ctLv(3, "apply", "air-and-parachutes", [
      ctB("A parachute has a big canopy. Air pushes up against it.", g5fRow("Parachute", [C("parachute", "Parachute", "air pushes up")]), F("A parachute works because air pushes up against the canopy"), [["canopy", "the cloth part of a parachute"]]),
      ctB("Greater air resistance makes objects fall slowly.", g5fRow("Slow fall", [C("parachute", "Big canopy"), C("ball", "No canopy")]), F("Objects with greater air resistance fall slowly"), [["slowly", "not fast"]]),
      ctB("Air resistance acts in the opposite direction to the movement.", g5fRow("Opposite", [C("parachute", "Falls down"), C("heli", "Air pushes up")]), F("Air resistance acts in the opposite direction to the movement of an object"), [["direction", "the way something points"]])
    ], ctExp("Parachute facts", "Fill in the missing word.", [
      ["Canopy.", [["A parachute works because air pushes ... against the canopy", "up", "down|ms", "away|ms", "Up."], ["Air resistance acts in the ... direction to movement", "opposite", "same|ms", "sideways|ms", "Opposite."], ["More air resistance means a ... fall", "slower", "faster|ms", "louder|ms", "Slower."], ["Air resistance is a type of ...", "friction", "gravity|ms", "magnet|ms", "Friction."]]],
      ["Helpful.", [["A parachutist controlling the descent finds air resistance ...", "helpful", "unhelpful|ms", "magnetic|ms", "Helpful."], ["A racing car finds air resistance ...", "unhelpful", "helpful|ms", "colourful|ms", "Unhelpful."], ["Runners use parachutes to ... air resistance", "increase", "remove|ms", "ignore|ms", "Increase."], ["Using a parachute makes runners work ...", "harder", "less|ms", "never|ms", "Harder."]]]
    ]), [
      ["How does a parachute work?", "Air pushes up against the canopy", "Gravity switches off|ms", "A magnet holds it up|ms", "Canopy.", "OAK-AIR"],
      ["Objects with greater air resistance fall ...", "slowly", "quickly|ms", "upwards|ms", "Slowly.", "OAK-AIR"],
      ["Which direction does air resistance act?", "The opposite direction to the movement", "The same direction as the movement|wg", "Always upwards|wg", "Opposite.", "OAK-AIR"],
      ["Why do runners use parachutes in training?", "To increase air resistance so they work harder", "To fly|ms", "To go faster without effort|ms", "Harder.", "OAK-WTR"],
      ["Which is a type of friction force?", "Air resistance", "Gravity|ms", "Magnetism|ms", "Friction.", "OAK-AIR"],
      ["What is air resistance caused by?", "Air moving against the surface of an object", "The Sun's heat|ms", "Gravity only|ms", "Air.", "OAK-AIR"]
    ]),
    ctLv(4, "infer", "shape-and-resistance", [
      ctB("Not all objects have the same air resistance. Size and shape matter.", g5fRow("Shape", [C("parachute", "Wide"), C("ball", "Compact")]), F("It is a misconception that all objects experience the same air resistance regardless of size or shape"), [["misconception", "a mistaken idea"]]),
      ctB("A greater surface area on a moving object can increase water resistance.", g5fRow("Area", [C("smooth", "Large area"), C("sub", "Small area")]), F("A greater surface area on a moving object can increase water resistance"), [["surface area", "how much surface there is"]]),
      ctB("Larger surface area increases air and water resistance. Smaller decreases both.", g5fRow("Both", [C("parachute", "Large", "more"), C("ball", "Small", "less")]), F("Larger surface area increases water resistance and air resistance; smaller decreases both"), [["increase", "get bigger"]])
    ], ctPrd("What will happen?", [
      ["Two parachutes fall. One canopy is large and one is small.", g5fRow("Drop", [C("parachute", "Large"), C("parachute", "Small")]), g5fRow("Result", [C("parachute", "Large falls slower")]), "Which falls more slowly?", "The large canopy", "The small canopy", "They fall the same", "Larger area."],
      ["A flat plate and a pointed shape move through water.", g5fRow("Water", [C("smooth", "Flat"), C("sub", "Pointed")]), g5fRow("Result", [C("smooth", "Flat: more resistance")]), "Which has more water resistance?", "The one with the greater surface area facing the water", "The one with the smaller area", "They are the same", "More area."],
      ["A runner wears a parachute.", g5fRow("Run", [C("parachute", "Parachute on")]), g5fRow("Result", [C("parachute", "More air resistance")]), "What happens to air resistance?", "It increases", "It decreases", "It stays the same", "Increases."]
    ]), [
      ["Do all objects have the same air resistance?", "No, size and shape matter", "Yes, always|oc", "Yes, if they are the same colour|oc", "Different.", "OAK-AIR"],
      ["Do all objects have the same water resistance?", "No, size and shape matter", "Yes, always|oc", "Yes, in the sea|oc", "Different.", "OAK-WTP"],
      ["A larger surface area makes air resistance ...", "bigger", "smaller|ms", "disappear|ms", "Bigger.", "OAK-WTR"],
      ["A smaller surface area makes water resistance ...", "smaller", "bigger|ms", "stay the same|ms", "Smaller.", "OAK-WTR"],
      ["Which investigation question tests water resistance?", "Does the shape of an object affect water resistance?", "What colour is water?|ms", "How tall is a boat?|ms", "Shape.", "OAK-WTP"],
      ["Which investigation question tests air resistance?", "Does the area of a parachute canopy affect the time to fall?", "How loud is a parachute?|ms", "Where is a parachute made?|ms", "Canopy area.", "OAK-AIR"]
    ]),
    ctLv(5, "evidence", "check-claims", [
      ctB("Friction is not always unhelpful. It helps with braking and turning.", g5fRow("Useful", [C("shoe", "Braking"), C("shoe", "Turning")]), F("Friction is useful for braking and turning"), [["useful", "helpful"]]),
      ctB("Air resistance can be helpful or unhelpful.", g5fRow("Both", [C("parachute", "Helpful"), C("heli", "Unhelpful for a car")]), F("Air resistance can be helpful and unhelpful in different real-life situations"), [["situation", "a set of circumstances"]]),
      ctB("Repeat measurements to check results are reliable.", g5fRow("Reliable", [C("meter", "Measure"), C("meter", "Repeat")], -1, true), F("Scientists take repeat measurements to check their results are reliable"), [["reliable", "can be trusted"]])
    ], ctClm([
      ["Claim: Dev says friction is always unhelpful.", "Is Dev right?", "No, friction helps with braking and turning", "Yes, it always wastes energy|oc", "Yes, it is a mistake|oc", "Useful.", "OAK-FRI"],
      ["Claim: Eve says a racing car finds air resistance helpful at the finish line.", "Is Eve right?", "No, it is unhelpful for a racing car", "Yes, it speeds the car|oc", "Yes, it pushes it forward|oc", "Unhelpful.", "OAK-AIR"],
      ["Claim: Finn says one measurement is always enough.", "Is Finn right?", "No, repeat measurements show if results are reliable", "Yes, one is enough|oc", "Yes, if it is quick|oc", "Repeat.", "OAK-WTR"]
    ]), [
      ["Is friction always unhelpful?", "No", "Yes|oc", "Yes, in cars|oc", "No.", "OAK-FRI"],
      ["Is air resistance helpful for an athlete running as fast as possible?", "No, it is unhelpful", "Yes, very helpful|oc", "Yes, it pushes them|oc", "Unhelpful.", "OAK-AIR"],
      ["Is air resistance helpful for a parachutist controlling the descent?", "Yes", "No|oc", "Only on land|oc", "Helpful.", "OAK-AIR"],
      ["What makes results reliable?", "Repeating measurements", "Measuring once|oc", "Changing everything|oc", "Repeat.", "OAK-WTR"],
      ["Which fits a claim that all objects have the same water resistance?", "It is not true", "It is always true|oc", "It is true for boats only|oc", "Not true.", "OAK-WTP"],
      ["What does a good conclusion include?", "An explanation and an answer to the question", "Only a guess|ms", "Only a picture|ms", "Conclusion.", "OAK-WTR"]
    ]),
    ctLv(6, "compare", "helpful-or-unhelpful", [
      ctB("A parachute makes air resistance helpful.", g5fRow("Helpful", [C("parachute", "Parachute")]), F("A parachutist controlling their descent is helped by air resistance"), [["descent", "going down"]]),
      ctB("Rubbing hands together uses friction to warm them.", g5fRow("Warm", [C("shoe", "Rubbing", "friction warms")]), F("Rubbing your hands together to warm them is a useful use of friction"), [["rubbing", "moving one surface over another"]]),
      ctB("An athlete or a racing car going as fast as possible finds air resistance unhelpful.", g5fRow("Unhelpful", [C("heli", "Fast runner"), C("ball", "Racing car")]), F("Air resistance is unhelpful for an athlete running as fast as possible and a racing car"), [["unhelpful", "not useful"]])
    ], ctSort("Helpful or unhelpful?", "Does the resistance help?", "Helpful", "Unhelpful", [["Parachutist controlling descent", "paper", 0], ["Rubbing hands to warm them", "paper", 0], ["Friction in braking", "paper", 0], ["Athlete running as fast as possible", "paper", 1], ["Racing car crossing the finish line first", "paper", 1], ["Air resistance on a racing cyclist", "paper", 1]]), [
      ["Which is a helpful use of friction?", "Rubbing hands to warm them", "A car losing speed on the finish line|ms", "A runner being slowed down|ms", "Helpful.", "OAK-AIR"],
      ["Air resistance on a racing car is ...", "unhelpful", "helpful|ms", "magnetic|ms", "Unhelpful.", "OAK-AIR"],
      ["Air resistance on a parachutist controlling descent is ...", "helpful", "unhelpful|ms", "invisible only|ms", "Helpful.", "OAK-AIR"],
      ["Friction is useful for ...", "braking and turning", "making objects float|ms", "making light|ms", "Braking.", "OAK-FRI"],
      ["What does greater air resistance do to falling?", "Slows it", "Speeds it up|ms", "Stops gravity|ms", "Slows.", "OAK-AIR"],
      ["Air resistance and water resistance are both types of ...", "friction", "gravity|ms", "magnetism|ms", "Friction.", "OAK-WTR"]
    ]),
    ctLv(7, "classify", "which-force", [
      ctB("Each moving object meets a different resistance.", g5fRow("Which?", [C("heli", "Air"), C("sub", "Water"), C("shoe", "Friction")]), F("Submarine in the sea is water resistance, helicopter flying is air resistance, car tyres on a road is friction"), [["resistance", "a force that slows a moving object"]]),
      ctB("Water resistance acts on the surface of a moving object.", g5fRow("Surface", [C("sub", "Sub", "surface in water")]), F("Water resistance acts on the surface of a moving object"), [["acts", "has an effect"]]),
      ctB("Air and water resistance act in the opposite direction to the movement.", g5fRow("Opposite", [C("sub", "Moves"), C("water", "Pushes back")]), F("Air resistance and water resistance act in the opposite direction to movement"), [["opposing", "against"]])
    ], ctPrd("Which force?", [
      ["A helicopter is flying.", g5fRow("Helicopter", [C("heli", "Flying")]), g5fRow("Force", [C("heli", "Air resistance")]), "Which force acts on it?", "Air resistance", "Water resistance", "Friction with a road", "Air."],
      ["A submarine moves through the sea.", g5fRow("Submarine", [C("sub", "Moving")]), g5fRow("Force", [C("sub", "Water resistance")]), "Which force acts on it?", "Water resistance", "Air resistance", "Friction with a road", "Water."],
      ["Car tyres roll on a road.", g5fRow("Car", [C("shoe", "Tyres")]), g5fRow("Force", [C("rough", "Friction")]), "Which force acts between tyre and road?", "Friction", "Water resistance", "Air resistance", "Friction."]
    ]), [
      ["Which force acts on a helicopter flying?", "Air resistance", "Water resistance|ms", "Friction with the road|ms", "Air.", "OAK-WTR"],
      ["Which force acts on a submarine in the sea?", "Water resistance", "Air resistance|ms", "Gravity only|ms", "Water.", "OAK-WTR"],
      ["Which force acts between car tyres and a road?", "Friction", "Water resistance|ms", "Air resistance|ms", "Friction.", "OAK-WTR"],
      ["Water resistance acts on the ... of a moving object", "surface", "inside|ms", "shadow|ms", "Surface.", "OAK-WTR"],
      ["Air and water resistance act in which direction?", "Opposite to movement", "The same as movement|wg", "Straight down|wg", "Opposite.", "OAK-WTR"],
      ["Which slows an object moving through liquid?", "Water resistance", "Air resistance|ms", "Magnetism|ms", "Water.", "OAK-WTP"]
    ]),
    ctLv(8, "explain", "why-fall-slowly", [
      ctB("A parachute has a large surface area. Air pushes up against the canopy.", g5fRow("Large", [C("parachute", "Parachute")]), F("A parachute works because air pushes up against the canopy"), [["canopy", "the cloth part of a parachute"]]),
      ctB("More air resistance means a slower fall.", g5fRow("Slower", [C("parachute", "More air resistance"), C("ball", "Less air resistance")]), F("Objects with greater air resistance fall slowly"), [["increase", "get bigger"]]),
      ctB("Water resistance slows an object moving through liquid.", g5fRow("Water", [C("sub", "Slowed by water")]), F("Water resistance is a force which acts to slow down or stop objects moving through liquid"), [["liquid", "something that flows, like water"]])
    ], ctExp("Explain it", "Fill in the missing word.", [
      ["Fall.", [["A large canopy gives ... air resistance", "more", "less|ms", "no|ms", "More."], ["More air resistance makes the fall ...", "slower", "faster|ms", "silent|ms", "Slower."], ["Air pushes ... against the canopy", "up", "down|ms", "sideways|ms", "Up."], ["The force acts ... to the movement", "opposite", "alongside|ms", "away|ms", "Opposite."]]],
      ["Water.", [["Water resistance acts on objects moving through ...", "liquid", "air|ms", "space|ms", "Liquid."], ["It tries to ... the object", "slow down", "speed up|ms", "light up|ms", "Slow."], ["A greater surface area can ... water resistance", "increase", "remove|ms", "ignore|ms", "Increase."], ["Water resistance is a type of ...", "friction", "gravity|ms", "magnet|ms", "Friction."]]]
    ]), [
      ["Why does a parachute make a person fall more slowly?", "It has greater air resistance", "It cuts gravity|oc", "It pushes the person up like a magnet|oc", "Air.", "OAK-AIR"],
      ["Why does a bigger canopy slow the fall more?", "A larger surface area gives more air resistance", "A bigger canopy is heavier|oc", "It is more colourful|oc", "Area.", "OAK-WTR"],
      ["Why does a boat slow down if the engine stops?", "Water resistance acts against its movement", "Gravity stops it|oc", "Magnetism pulls it|oc", "Water.", "OAK-WTP"],
      ["What does water resistance do?", "Slows or stops objects moving through liquid", "Speeds up objects|ms", "Lifts objects into the air|ms", "Slows.", "OAK-WTP"],
      ["What does friction do between a sledge and snow?", "Acts opposite to the movement", "Pushes forward|ms", "Pulls down only|ms", "Opposite.", "OAK-WTP"],
      ["Why is air resistance a kind of friction?", "It acts between air and the surface of a moving object", "It acts between two magnets|ms", "It acts in space|ms", "Friction.", "OAK-AIR"]
    ]),
    ctLv(9, "order", "plan-a-fair-test", [
      ctB("A fair test changes only one variable.", tpChain(["Ask a question", "Change one thing", "Keep the rest the same"]), F("A fair test is where only one variable is changed"), [["variable", "something that can be changed, measured or kept the same"]]),
      ctB("Then measure, repeat and compare.", tpChain(["Measure", "Repeat", "Compare"]), F("Scientists take, repeat and compare measurements"), [["compare", "look at how things are the same or different"]]),
      ctB("Finally write a conclusion and evaluate how far it can be trusted.", tpChain(["Conclusion", "Evaluate", "Trust?"]), F("An evaluation of an investigation can explain the results and how far they can be trusted"), [["evaluate", "judge how good something is"]])
    ], ctPrd("What comes next?", [
      ["You plan a parachute test. You decide what to change.", tpChain(["Question", "Change canopy area", "?"]), tpChain(["Question", "Change canopy area", "Control other things"]), "What do you do next?", "Control all other variables", "Change everything", "Skip the test", "Fair test."],
      ["You time the parachute fall.", tpChain(["Measure time", "?"]), tpChain(["Measure time", "Repeat"]), "What do you do next?", "Repeat the measurement", "Stop after once", "Guess the result", "Repeat."],
      ["You have repeated results.", tpChain(["Repeat", "Compare", "?"]), tpChain(["Repeat", "Compare", "Conclusion"]), "What do you write?", "A conclusion", "A menu", "A joke", "Conclusion."]
    ]), [
      ["What do you do with the variables in a fair test?", "Control all but one", "Change them all|td", "Ignore them|td", "One.", "OAK-AIR"],
      ["Which comes first in planning a test?", "Asking an investigation question", "Writing the conclusion|td", "Repeating results|td", "Question.", "OAK-WTP"],
      ["Which comes after measuring?", "Repeating the measurement", "Choosing the question|td", "Planning the variables|td", "Repeat.", "OAK-WTR"],
      ["Which comes last?", "Evaluating how far results can be trusted", "Asking the question|td", "Choosing a surface|td", "Evaluate.", "OAK-WTR"],
      ["To test sports shoes for friction you change ...", "the type of shoe", "the colour of the room|td", "the day of the week|td", "Shoe.", "OAK-FRI"],
      ["Changing only one variable makes it clear ...", "which variable caused the change", "who won|td", "what colour it was|td", "Cause.", "OAK-FRI"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says friction speeds objects up. It slows them down.", g5fRow("Slows", [C("shoe", "Friction slows")]), F("Friction slows moving objects down"), [["mistake", "something wrong"]]),
      ctB("Someone says air resistance acts the same way as movement. It acts the opposite way.", g5fRow("Opposite", [C("parachute", "Falls"), C("heli", "Air pushes up")]), F("Air resistance acts in the opposite direction to the movement of an object"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says all objects have the same water resistance. Size and shape matter.", g5fRow("Different", [C("sub", "Pointed"), C("smooth", "Flat")]), F("It is a misconception that all objects experience the same water resistance"), [["same", "not different"]])
    ], ctClm([
      ["Fix it: A smooth surface creates more friction than a rough one.", "What is wrong?", "A rough surface creates more friction", "Nothing is wrong|fc", "Neither creates friction|oc", "Rough.", "OAK-FRI"],
      ["Fix it: Parachutes work because air pushes down on them.", "What is wrong?", "Air pushes up against the canopy", "Nothing is wrong|fc", "Gravity pushes them up|oc", "Up.", "OAK-AIR"],
      ["Fix it: A smaller surface area increases water resistance.", "What is wrong?", "A larger surface area increases it", "Nothing is wrong|fc", "Area does not matter|oc", "Larger.", "OAK-WTR"]
    ]), [
      ["Gravity is a contact force like friction. What is wrong?", "Gravity is non-contact", "Nothing is wrong|fc", "Friction is non-contact|oc", "Non-contact.", "OAK-WTR"],
      ["Water resistance acts in the same direction as the movement. What is wrong?", "It acts in the opposite direction", "Nothing is wrong|fc", "It acts upwards only|oc", "Opposite.", "OAK-WTP"],
      ["A test changes three things at once. What is wrong?", "Only one variable should change", "Nothing is wrong|fc", "Nothing should change|oc", "One.", "OAK-FRI"],
      ["Results from one measurement are reliable. What is wrong?", "Repeat measurements are needed", "Nothing is wrong|fc", "Measuring is not needed|oc", "Repeat.", "OAK-WTR"],
      ["Friction is always unhelpful. What is wrong?", "It is useful for braking and turning", "Nothing is wrong|fc", "It is useful for flying|oc", "Useful.", "OAK-FRI"],
      ["Greater air resistance makes objects fall quickly. What is wrong?", "It makes them fall slowly", "Nothing is wrong|fc", "It stops gravity|oc", "Slowly.", "OAK-AIR"]
    ]),
    ctLv(11, "calculate", "timing-sums", [
      ctB("A parachute takes 6 s and another takes 4 s. 6 - 4 = 2 s longer.", tpChain(["6 s - 4 s", "= 2 s"]), F("Objects with greater air resistance fall slowly. " + NOTE), [["difference", "how much more or less"]]),
      ctB("Three timings of 4 s, 5 s and 6 s add to 15 s. 15 / 3 = 5 s on average.", tpChain(["4 + 5 + 6 = 15", "15 / 3 = 5 s"]), F("Scientists repeat measurements to check results are reliable. " + NOTE), [["average", "the typical value"]]),
      ctB("Two repeats of 3 s each: 2 x 3 s = 6 s altogether.", tpChain(["2 x 3 s", "= 6 s"]), F("Scientists take, repeat and compare measurements. " + NOTE), [["repeat", "do again"]])
    ], ctPrd("Work it out", [
      ["A large parachute falls in 6 s and a small one in 4 s.", tpChain(["6 s", "- 4 s", "?"]), tpChain(["6 - 4", "= 2 s"]), "How much longer does the large one take?", "2 s", "10 s", "24 s", "6 minus 4."],
      ["Three timings: 4 s, 5 s and 6 s.", tpChain(["4 + 5 + 6", "?"]), tpChain(["4 + 5 + 6", "= 15 s"]), "What is the total?", "15 s", "10 s", "20 s", "Add them."],
      ["The total of three timings is 15 s.", tpChain(["15 s", "/ 3", "?"]), tpChain(["15 / 3", "= 5 s"]), "What is the average?", "5 s", "12 s", "45 s", "15 divided by 3."]
    ]), [
      ["A large parachute takes 6 s and a small one 4 s. How much longer is the large one?", "2 s", "10 s|cs", "24 s|cs", "6 - 4.", "OAK-AIR"],
      ["Timings of 4 s, 5 s and 6 s. What is the total?", "15 s", "10 s|cs", "20 s|cs", "4 + 5 + 6.", "OAK-WTR"],
      ["The total of three timings is 15 s. What is the average?", "5 s", "12 s|cs", "45 s|cs", "15 / 3.", "OAK-WTR"],
      ["Two repeats of 3 s each. What is the total time?", "6 s", "5 s|cs", "9 s|cs", "2 x 3.", "OAK-WTR"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-WTR"],
      ["What does a larger time to fall tell you about air resistance?", "Air resistance was greater", "Air resistance was less|ms", "Gravity was off|ms", "Greater.", "OAK-AIR"]
    ]),
    ctLv(12, "joined up", "resistance-all-together", [
      ctB("Friction acts between surfaces. Air resistance and water resistance are types of friction.", g5fRow("Friction family", [C("rough", "Friction"), C("heli", "Air"), C("sub", "Water")]), F("Air resistance and water resistance are types of friction"), [["family", "a group that belongs together"]]),
      ctB("They act opposite to the movement and slow things down.", g5fRow("Opposite", [C("shoe", "Moves"), C("rough", "Slowed")]), F("Friction acts opposite to the direction an object moves"), [["slow", "move less quickly"]]),
      ctB("A larger surface area increases air and water resistance. Repeat tests to trust results.", g5fRow("Test", [C("parachute", "Area"), C("meter", "Repeat")], -1, true), F("Larger surface area increases water resistance and air resistance; repeated measurements make results reliable"), [["trust", "believe is reliable"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Forces.", [["Friction acts between ...", "surfaces", "colours|ms", "sounds|ms", "Surfaces."], ["Air resistance is a type of ...", "friction", "gravity|ms", "magnetism|ms", "Friction."], ["Resistance acts ... to the movement", "opposite", "alongside|ms", "above|ms", "Opposite."], ["A rough surface creates ... friction", "more", "less|ms", "no|ms", "More."]]],
      ["Tests.", [["A fair test changes only one ...", "variable", "mind|ms", "day|ms", "Variable."], ["Repeat measurements make results ...", "reliable", "colourful|ms", "silent|ms", "Reliable."], ["Larger surface area ... resistance", "increases", "decreases|ms", "removes|ms", "Increases."], ["A parachute works because air pushes ... on the canopy", "up", "down|ms", "away|ms", "Up."]]]
    ]), [
      ["Which force slows a submarine moving through the sea?", "Water resistance", "Air resistance|ms", "Gravity|ms", "Water.", "OAK-WTP"],
      ["Which surface creates the most friction?", "A rough one", "A smooth one|ms", "An icy one|ms", "Rough.", "OAK-FRI"],
      ["Which direction do air and water resistance act?", "Opposite to the movement", "The same way as the movement|wg", "Always up|wg", "Opposite.", "OAK-WTR"],
      ["How does a parachute slow a fall?", "Air resistance on a large canopy", "Magnetism|ms", "Less gravity|ms", "Air.", "OAK-AIR"],
      ["How do scientists make a test fair?", "Change only one variable", "Change all variables|ms", "Change none|ms", "Fair.", "OAK-FRI"],
      ["Which job is friction useful for in a bicycle or car?", "Braking", "Slowing a racing car at the line|ms", "Slowing a runner at the finish|ms", "Braking.", "OAK-FRI"]
    ])
  ]);
})();
