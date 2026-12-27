// Science Year 5: Gravity (Oak National Academy, Forces including simple machines). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/forces-including-simple-machines/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-GRA", "Introduction to gravity (Year 5): gravity is an invisible pulling force that makes unsupported objects fall towards Earth; scientists in the past helped us understand gravity; unsupported means not held up by anything; a pull is a force that brings an object closer; misconception that heavy objects fall faster than light objects, tested by dropping a full and a half-filled plastic bottle; Isaac Newton and the apple; all objects have gravitational pull and big objects have a stronger pull than small objects; Galileo found objects of the same shape but different mass fall at the same rate; Charles Darwin did not help us learn about gravity; magnetic force works at a distance so it is a non-contact force", BASE + "introduction-to-gravity"),
    S("OAK-PNP", "Pushes and pulls (Year 5): a force meter works by stretching a spring and the spring stretches more as the downward force due to gravity increases; forces are measured in newtons (N), named after Sir Isaac Newton", BASE + "pushes-and-pulls"),
    S("OAK-WTR", "Water resistance: do and review (Year 5): gravity and magnetism are non-contact forces", BASE + "water-resistance-do-and-review")
  ];

  g5Topic("sci5-gravity", "force5", "Forces", "Gravity", SRC, [
    ctLv(1, "recognise", "gravity-words", [
      ctB("A force is a push or a pull. A pull brings an object closer.", g5fRow("Pull", [C("apple", "Apple"), C("earth", "Earth", "pulls it")], -1, true), F("A pull is a force that brings an object closer"), [["force", "a push or a pull"], ["pull", "a force that brings an object closer"]]),
      ctB("Gravity is an invisible pulling force. It makes unsupported objects fall towards Earth.", g5fFall("Gravity", 1), F("Gravity is an invisible pulling force that makes unsupported objects fall towards Earth"), [["gravity", "the pulling force towards Earth"]]),
      ctB("Unsupported means not held up by anything.", g5fFall("Held up", 0), F("If something is unsupported, it is not held up by anything"), [["unsupported", "not held up by anything"]])
    ], ctSort("Supported or unsupported?", "Is something holding it up?", "Unsupported", "Supported", [["An apple falling from a tree", "paper", 0], ["A ball in mid-air", "paper", 0], ["A dropped pencil", "paper", 0], ["A book on a table", "paper", 1], ["A cup on a shelf", "paper", 1], ["A picture on a hook", "paper", 1]]), [
      ["What is gravity?", "An invisible pulling force", "A pushing force from the Sun|ms", "A kind of magnet|ms", "Pulling force.", "OAK-GRA"],
      ["Which way does gravity pull unsupported objects?", "Towards Earth", "Away from Earth|wg", "Sideways|wg", "Towards Earth.", "OAK-GRA"],
      ["What does unsupported mean?", "Not held up by anything", "Very heavy|ms", "Moving fast|ms", "Unsupported.", "OAK-GRA"],
      ["What is a pull?", "A force that brings an object closer", "A force that pushes away|ms", "A kind of speed|ms", "Pull.", "OAK-GRA"],
      ["What is a force?", "A push or a pull", "A kind of metal|ms", "A speed|ms", "Push or pull.", "OAK-GRA"],
      ["What planet do we live on?", "Earth", "Mars|ns", "The Moon|ns", "Earth.", "OAK-GRA"]
    ]),
    ctLv(2, "observe", "contact-non-contact", [
      ctB("Contact forces act between objects that are touching.", g5fRow("Touching", [C("ball", "Foot", "kicks"), C("ball", "Ball")]), F("Contact forces act between objects that are touching"), [["contact", "touching"]]),
      ctB("Non-contact forces act between objects that are not touching.", g5fFall("Not touching", 1), F("Non-contact forces act between objects that are not touching"), [["non-contact", "not touching"]]),
      ctB("Gravity and magnetism are non-contact forces.", g5fRow("Non-contact", [C("apple", "Gravity"), C("meter", "Magnetism")]), F("Gravity and magnetism are non-contact forces"), [["magnetism", "a force that can work at a distance"]])
    ], ctSort("Touching or not?", "Does the force need touching?", "Touching (contact)", "Not touching (non-contact)", [["Kicking a ball", "paper", 0], ["Pulling a rope", "paper", 0], ["Pushing a door", "paper", 0], ["Gravity pulling an apple", "paper", 1], ["A magnet pulling a paper clip", "paper", 1], ["Gravity on a dropped ball", "paper", 1]]), [
      ["Which forces act between objects that are touching?", "Contact forces", "Non-contact forces|ms", "Magnetic forces only|ms", "Contact.", "OAK-GRA"],
      ["Which forces act between objects that are not touching?", "Non-contact forces", "Contact forces|ms", "Pushes only|ms", "Non-contact.", "OAK-GRA"],
      ["Is gravity a contact force?", "No, it is non-contact", "Yes|ms", "Only on Earth|ms", "Non-contact.", "OAK-WTR"],
      ["Is magnetism a contact force?", "No, it is non-contact", "Yes|ms", "Only for iron|ms", "Non-contact.", "OAK-WTR"],
      ["Magnetic force can work at a distance, so it is a ...", "non-contact force", "contact force|ms", "gravity|ms", "Non-contact.", "OAK-GRA"],
      ["Which is a pushing or pulling action that makes things move or change direction?", "A force", "A shadow|ms", "A speed|ms", "Force.", "OAK-GRA"]
    ]),
    ctLv(3, "apply", "dropping-things", [
      ctB("Let go of an apple. Nothing holds it up, so gravity pulls it down.", g5fFall("Let go", 1), F("Gravity makes unsupported objects fall towards Earth"), [["fall", "move down towards Earth"]]),
      ctB("When the apple lands the ground holds it up. It is supported.", g5fFall("Landed", 2), F("If something is unsupported, it is not held up by anything"), [["supported", "held up"]]),
      ctB("Gravity still pulls on the apple on the ground. The ground holds it up.", g5fRow("Still pulling", [C("apple", "Apple"), C("earth", "Earth", "still pulls")], -1, true), F("Gravity is the force that attracts objects to Earth"), [["attracts", "pulls towards"]])
    ], ctExp("Gravity at work", "Fill in the missing word.", [
      ["Drop it.", [["A dropped ball is ...", "unsupported", "supported|ms", "magnetic|ms", "Unsupported."], ["Gravity pulls it ... Earth", "towards", "away from|ms", "past|ms", "Towards."], ["Gravity is a ... force", "pulling", "pushing|ms", "sticky|ms", "Pulling."], ["Gravity is ... so we cannot see it", "invisible", "tiny|ms", "far away|ms", "Invisible."]]],
      ["Hold it.", [["A hand holding an apple makes it ...", "supported", "unsupported|ms", "weightless|ms", "Supported."], ["Let go and it ...", "falls", "floats|ms", "flies off|ms", "Falls."], ["The force that makes it fall is ...", "gravity", "friction|ms", "magnetism|ms", "Gravity."], ["Gravity pulls it to ...", "Earth", "the Sun|ms", "the Moon|ms", "Earth."]]]
    ]), [
      ["You let go of a pencil. Why does it fall?", "Gravity pulls it towards Earth", "Air pushes it down|ms", "It is tired|wg", "Gravity.", "OAK-GRA"],
      ["What holds a book up on a table?", "The table supports it", "Gravity pushes it up|ms", "Nothing holds it|ms", "Supported.", "OAK-GRA"],
      ["Is a cup on a shelf supported or unsupported?", "Supported", "Unsupported|ms", "Falling|ms", "Supported.", "OAK-GRA"],
      ["Is a ball in the air unsupported or supported?", "Unsupported", "Supported|ms", "Held by gravity|ms", "Unsupported.", "OAK-GRA"],
      ["Which force attracts objects to Earth?", "Gravity", "Magnetism|ms", "Friction|ms", "Gravity.", "OAK-GRA"],
      ["What kind of force is gravity?", "A pulling force", "A pushing force|ms", "A cutting force|ms", "Pull.", "OAK-GRA"]
    ]),
    ctLv(4, "infer", "heavy-and-light", [
      ctB("Some people think heavy objects fall faster than light ones. That is a misconception.", g5fRow("Mistake?", [C("bottle", "Full bottle"), C("bottlehalf", "Half-filled")]), F("A common misconception is that heavy objects fall faster than light objects"), [["misconception", "a mistaken idea"]]),
      ctB("Test it: drop a full bottle and a half-filled bottle together.", g5fRow("Test", [C("bottle", "Full"), C("bottlehalf", "Half")], -1, true), F("Dropping a full and a half-filled plastic bottle shows heavy objects do not fall faster"), [["test", "check an idea"]]),
      ctB("Galileo found that objects of the same shape but different mass fall at the same rate.", g5fFall("Same rate", 1), F("Galileo found objects of the same shape but different mass fall at the same rate"), [["mass", "how much matter is in an object"]])
    ], ctPrd("What will happen?", [
      ["Two bottles of the same shape are dropped together. One is full and one is half-filled.", g5fRow("Drop", [C("bottle", "Full"), C("bottlehalf", "Half")]), g5fFall("Land", 2), "Which lands first?", "They land together", "The full bottle", "The half-filled bottle", "Same shape, same rate."],
      ["Galileo dropped objects of the same shape and different mass.", g5fRow("Galileo", [C("ball", "Heavy ball"), C("ball", "Light ball")]), g5fFall("Result", 2), "What did he find?", "They fell at the same rate", "The heavy one fell faster", "The light one fell faster", "Same rate."],
      ["You drop two same-shaped balls of different mass from your hand.", g5fRow("Drop", [C("ball", "Big mass"), C("ball", "Small mass")]), g5fFall("Land", 2), "What do you expect?", "Both fall at the same rate", "Only the heavier falls", "Only the lighter falls", "Same rate."]
    ]), [
      ["Do heavy objects fall faster than light objects of the same shape?", "No, they fall at the same rate", "Yes, always|oc", "Yes, if they are big|oc", "Same rate.", "OAK-GRA"],
      ["Which scientist found that same-shaped objects of different mass fall at the same rate?", "Galileo", "Darwin|ms", "A baker|ms", "Galileo.", "OAK-GRA"],
      ["How can you test the idea about falling bottles?", "Drop a full and a half-filled bottle together", "Pour them out|ms", "Weigh them only|ms", "Drop both.", "OAK-GRA"],
      ["A heavy object is a misconception for faster falling because ...", "gravity makes same-shaped objects fall at the same rate", "gravity only pulls heavy objects|oc", "gravity stops for light objects|oc", "Same rate.", "OAK-GRA"],
      ["What is mass?", "How much matter is in an object", "How tall it is|ms", "How fast it moves|ms", "Mass.", "OAK-GRA"],
      ["What helps us check an idea like this?", "A test", "A guess|ms", "A rumour|ms", "Test.", "OAK-GRA"]
    ]),
    ctLv(5, "evidence", "check-claims", [
      ctB("Claims about gravity need checking against evidence.", g5fRow("Evidence", [C("apple", "Claim"), C("bottle", "Test")], -1, true), F("Scientists in the past have helped us to understand and learn more about gravity"), [["evidence", "facts that show if something is true"]]),
      ctB("All objects have gravitational pull. Big objects pull more than small ones.", g5fRow("Pull", [C("earth", "Big pull"), C("ball", "Small pull")]), F("All objects have gravitational pull and big objects have a stronger pull than small objects"), [["gravitational", "to do with gravity"]]),
      ctB("Isaac Newton and a falling apple helped him understand gravity.", g5fFall("Newton", 1), F("Isaac Newton's falling apple helped him understand gravity"), [["Newton", "a scientist who studied gravity"]])
    ], ctClm([
      ["Claim: Aly says only Earth has gravitational pull.", "Is Aly right?", "No, all objects have gravitational pull", "Yes, only Earth|oc", "Yes, only planets|oc", "All objects.", "OAK-GRA"],
      ["Claim: Ben says a small ball pulls harder than a planet.", "Is Ben right?", "No, big objects pull more than small ones", "Yes, small pulls more|oc", "Yes, always|oc", "Big pulls more.", "OAK-GRA"],
      ["Claim: Cy says Charles Darwin helped us learn about gravity.", "Is Cy right?", "No, Darwin did not", "Yes, he did|oc", "Yes, with an apple|oc", "Not Darwin.", "OAK-GRA"]
    ]), [
      ["Which fruit helped Isaac Newton understand gravity?", "An apple", "A banana|ms", "A pear|ms", "Apple.", "OAK-GRA"],
      ["Do all objects have gravitational pull?", "Yes", "No, only Earth|oc", "No, only the Sun|oc", "Yes.", "OAK-GRA"],
      ["Which has the stronger gravitational pull?", "A big object", "A small object|ms", "They are always equal|ms", "Big.", "OAK-GRA"],
      ["Which scientist did not help us learn about gravity?", "Charles Darwin", "Isaac Newton|ms", "Galileo|ms", "Darwin.", "OAK-GRA"],
      ["How do we know scientists learnt more about gravity?", "They tested ideas and shared what they found", "They guessed|ms", "They asked a friend only|ms", "Tests.", "OAK-GRA"],
      ["Which explains what Galileo found?", "Same-shaped objects of different mass fall at the same rate", "Heavy objects fall faster|oc", "Light objects fall faster|oc", "Same rate.", "OAK-GRA"]
    ]),
    ctLv(6, "compare", "push-or-pull", [
      ctB("Gravity is a pull, not a push.", g5fFall("Pull", 1), F("Gravity is an invisible pulling force"), [["pull", "a force that brings an object closer"]]),
      ctB("Brushing hair and plucking a guitar string are pulls.", g5fRow("Pulls", [C("shoe", "Brushing"), C("ball", "Plucking")]), F("Plucking a guitar and brushing hair are pull forces"), [["pluck", "pull a string and let go"]]),
      ctB("Turning on a switch and walking are pushes.", g5fRow("Pushes", [C("meter", "Switch"), C("shoe", "Walking")]), F("Turning on a switch and walking involve a push force"), [["push", "a force that moves an object away"]])
    ], ctSort("Push or pull?", "Which kind of force?", "Pull", "Push", [["Gravity on a dropped ball", "paper", 0], ["Brushing hair", "paper", 0], ["Plucking a guitar string", "paper", 0], ["Turning on a switch", "paper", 1], ["Walking", "paper", 1], ["Kicking a football", "paper", 1]]), [
      ["Which action involves a pull force?", "Brushing hair", "Turning on a switch|ms", "Walking|ms", "Pull.", "OAK-GRA"],
      ["Which action involves a push force?", "Turning on a switch", "Plucking a guitar|ms", "Gravity on an apple|ms", "Push.", "OAK-GRA"],
      ["What do pull forces do?", "Move objects closer", "Move objects away|ms", "Stop objects only|ms", "Closer.", "OAK-GRA"],
      ["Is gravity a push or a pull?", "A pull", "A push|ms", "Both|ms", "Pull.", "OAK-GRA"],
      ["Forces can make something ...", "stop, start or change direction", "only start moving|ms", "only get warmer|ms", "Forces.", "OAK-GRA"],
      ["Are all metals magnetic?", "No", "Yes|oc", "Yes, if shiny|oc", "No.", "OAK-GRA"]
    ]),
    ctLv(7, "classify", "who-found-what", [
      ctB("Newton connected a falling apple with gravity.", g5fFall("Newton", 1), F("Isaac Newton's falling apple helped him understand gravity"), [["connected", "linked"]]),
      ctB("Galileo studied how objects of different mass fall.", g5fRow("Galileo", [C("ball", "Heavy"), C("ball", "Light")]), F("Galileo found objects of the same shape but different mass fall at the same rate"), [["studied", "learnt about by testing"]]),
      ctB("Forces are measured in newtons, named after Newton.", g5fRow("Newtons", [C("meter", "Force meter", "reads in N")]), F("Forces are measured in newtons (N), named after Sir Isaac Newton"), [["newton", "the unit for force, written N"]])
    ], ctPrd("Which scientist?", [
      ["A falling apple helped someone understand gravity.", g5fFall("Apple", 1), g5fRow("Who?", [C("apple", "Apple")]), "Who was it?", "Isaac Newton", "Charles Darwin", "Marie Curie", "Newton."],
      ["Someone found same-shaped objects of different mass fall at the same rate.", g5fRow("Test", [C("ball", "Heavy"), C("ball", "Light")]), g5fRow("Who?", [C("ball", "Same rate")]), "Who was it?", "Galileo", "Charles Darwin", "Isaac Newton", "Galileo."],
      ["Forces are measured in a unit named after a scientist.", g5fRow("Unit", [C("meter", "N")]), g5fRow("Who?", [C("meter", "Newton")]), "Who is the unit named after?", "Sir Isaac Newton", "Galileo", "Charles Darwin", "Newton."]
    ]), [
      ["Forces are measured in which unit?", "Newtons", "Metres|ms", "Litres|ms", "Newtons.", "OAK-PNP"],
      ["What does the symbol N stand for?", "Newton", "Number|ms", "North|ms", "Newton.", "OAK-PNP"],
      ["Who is the newton named after?", "Sir Isaac Newton", "Galileo|ms", "Charles Darwin|ms", "Newton.", "OAK-PNP"],
      ["What do we call the tool that measures forces?", "A force meter", "A ruler|ms", "A clock|ms", "Force meter.", "OAK-PNP"],
      ["Which scientist studied falling objects of different mass?", "Galileo", "Charles Darwin|ms", "No one|ms", "Galileo.", "OAK-GRA"],
      ["Which scientist linked a falling apple to gravity?", "Isaac Newton", "Charles Darwin|ms", "Galileo only|ms", "Newton.", "OAK-GRA"]
    ]),
    ctLv(8, "explain", "force-meter", [
      ctB("A force meter has a spring inside.", g5fRow("Force meter", [C("meter", "Spring inside")]), F("A force meter works by stretching a spring"), [["spring", "a coil that stretches"]]),
      ctB("Hang an object on it. Gravity pulls the object down and the spring stretches.", g5fRow("Stretch", [C("meter", "Meter"), C("box", "Load")], -1, true), F("The spring stretches as the downward force due to gravity increases"), [["stretches", "gets longer"]]),
      ctB("The more gravity pulls, the more the spring stretches. We read the force in newtons.", g5fRow("Read it", [C("meter", "Reads N")]), F("Forces are measured in newtons (N)"), [["read", "look at the scale"]])
    ], ctExp("Measure a pull", "Fill in the missing word.", [
      ["Spring.", [["A force meter works by stretching a ...", "spring", "string|ms", "magnet|ms", "Spring."], ["Gravity pulls the object ...", "down", "up|ms", "sideways|ms", "Down."], ["A bigger downward force makes the spring ...", "stretch more", "stretch less|ms", "stay the same|ms", "Stretch more."], ["The force is read in ...", "newtons", "litres|ms", "hours|ms", "Newtons."]]],
      ["Read.", [["The unit for force is the ...", "newton", "gram|ms", "kilometre|ms", "Newton."], ["Its symbol is ...", "N", "F|ms", "W|ms", "N."], ["A force meter is also called a ... meter", "newton", "spring|ms", "pull|ms", "Newton meter."], ["More downward force means a ... reading", "bigger", "smaller|ms", "empty|ms", "Bigger."]]]
    ]), [
      ["How does a force meter work?", "By stretching a spring", "By heating water|ms", "By a magnet only|ms", "Spring.", "OAK-PNP"],
      ["What happens to the spring as the downward force due to gravity increases?", "It stretches more", "It stretches less|ms", "It disappears|ms", "More.", "OAK-PNP"],
      ["Another name for a force meter is ...", "a newton meter", "a time meter|ms", "a speed meter|ms", "Newton meter.", "OAK-PNP"],
      ["What unit does a force meter use?", "Newtons", "Metres|ms", "Seconds|ms", "Newtons.", "OAK-PNP"],
      ["Which force pulls the load down on a force meter?", "Gravity", "Magnetism|ms", "A push|ms", "Gravity.", "OAK-PNP"],
      ["What do the marks on a force meter show?", "The size of the force in newtons", "The time|ms", "The colour|ms", "Newtons.", "OAK-PNP"]
    ]),
    ctLv(9, "order", "what-happens-next", [
      ctB("Drop an apple: it is held, then let go, then it falls, then it lands.", tpChain(["Held up", "Let go", "Falls", "Lands"]), F("Gravity makes unsupported objects fall towards Earth"), [["lands", "reaches the ground"]]),
      ctB("Measure a pull: hang the load, the spring stretches, read the newtons.", tpChain(["Hang load", "Spring stretches", "Read newtons"]), F("A force meter works by stretching a spring"), [["hang", "let something hang from"]]),
      ctB("A bigger downward force stretches the spring more.", tpChain(["Small force", "Small stretch", "Big force", "Big stretch"]), F("The spring stretches as the downward force due to gravity increases"), [["bigger", "greater"]])
    ], ctPrd("What comes next?", [
      ["An apple is held up and then let go.", tpChain(["Held up", "Let go", "?"]), tpChain(["Held up", "Let go", "Falls"]), "What happens next?", "It falls towards Earth", "It floats away", "It stays in the air", "Gravity."],
      ["A load hangs from a force meter.", tpChain(["Hang load", "Gravity pulls", "?"]), tpChain(["Hang load", "Gravity pulls", "Spring stretches"]), "What happens to the spring?", "It stretches", "It shrinks to nothing", "It turns into water", "Stretches."],
      ["A heavier load is hung on the same meter.", tpChain(["Heavier load", "?"]), tpChain(["Heavier load", "Spring stretches more"]), "What do you expect?", "The spring stretches more", "The spring stretches less", "The spring stays the same", "More stretch."]
    ]), [
      ["What happens right after you let go of an apple?", "Gravity pulls it down", "It stays still|td", "It flies up|td", "Gravity.", "OAK-GRA"],
      ["What comes last when an apple falls?", "It lands on the ground", "It is held up|td", "It is let go|td", "Lands.", "OAK-GRA"],
      ["What do you do first with a force meter?", "Hang the load on it", "Read the newtons|td", "Wait for a year|td", "Hang first.", "OAK-PNP"],
      ["What happens after the load hangs on the force meter?", "The spring stretches", "The spring snaps off the Earth|td", "Nothing at all|td", "Stretch.", "OAK-PNP"],
      ["Which comes before reading the newtons?", "The spring stretches", "The load is taken away|td", "The meter is switched on|td", "Stretch first.", "OAK-PNP"],
      ["After an apple is unsupported, what does gravity make it do?", "Fall", "Rise|td", "Float|td", "Fall.", "OAK-GRA"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says gravity pushes things down. It pulls them.", g5fFall("Pull", 1), F("Gravity is an invisible pulling force"), [["mistake", "something wrong"]]),
      ctB("Someone says heavier objects always fall faster. Same-shaped objects fall at the same rate.", g5fRow("Same rate", [C("ball", "Heavy"), C("ball", "Light")]), F("Galileo found objects of the same shape but different mass fall at the same rate"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says only the Earth has gravitational pull. All objects have it.", g5fRow("All objects", [C("earth", "Earth"), C("ball", "Ball")]), F("All objects have gravitational pull"), [["all", "every one"]])
    ], ctClm([
      ["Fix it: Gravity pushes objects up.", "What is wrong?", "Gravity pulls objects towards Earth", "Nothing is wrong|fc", "Gravity pushes sideways|oc", "Pulls down.", "OAK-GRA"],
      ["Fix it: Heavy objects fall faster than light ones of the same shape.", "What is wrong?", "They fall at the same rate", "Nothing is wrong|fc", "Light ones fall faster|oc", "Same rate.", "OAK-GRA"],
      ["Fix it: Forces are measured in metres.", "What is wrong?", "Forces are measured in newtons", "Nothing is wrong|fc", "Forces are measured in grams|oc", "Newtons.", "OAK-PNP"]
    ]), [
      ["Gravity is a contact force. What is wrong?", "Gravity is a non-contact force", "Nothing is wrong|fc", "Gravity is a magnet|oc", "Non-contact.", "OAK-WTR"],
      ["A force meter works with a magnet. What is wrong?", "It works by stretching a spring", "Nothing is wrong|fc", "It works with water|oc", "Spring.", "OAK-PNP"],
      ["Newton was helped by a falling banana. What is wrong?", "It was a falling apple", "Nothing is wrong|fc", "It was a falling pear|oc", "Apple.", "OAK-GRA"],
      ["Small objects have more gravitational pull than big ones. What is wrong?", "Big objects have a stronger pull", "Nothing is wrong|fc", "All pulls are equal|oc", "Big stronger.", "OAK-GRA"],
      ["Supported objects are not held up by anything. What is wrong?", "That describes unsupported objects", "Nothing is wrong|fc", "That describes light objects|oc", "Unsupported.", "OAK-GRA"],
      ["Darwin explained gravity with an apple. What is wrong?", "Darwin did not help us learn about gravity", "Nothing is wrong|fc", "It was a pear|oc", "Not Darwin.", "OAK-GRA"]
    ]),
    ctLv(11, "calculate", "newton-sums", [
      ctB("Two loads hang together. 3 N + 2 N = 5 N.", tpChain(["3 N + 2 N", "= 5 N"]), F("Forces are measured in newtons (N). " + NOTE), [["total", "all added up"]]),
      ctB("One load of 6 N is taken off 10 N. 10 N - 6 N = 4 N.", tpChain(["10 N - 6 N", "= 4 N"]), F("Forces are measured in newtons (N). " + NOTE), [["difference", "how much more"]]),
      ctB("Three equal loads of 2 N pull down. 3 x 2 N = 6 N.", tpChain(["3 x 2 N", "= 6 N"]), F("The spring stretches as the downward force increases. " + NOTE), [["equal", "the same size"]])
    ], ctPrd("Work it out", [
      ["Two loads of 3 N and 2 N hang on one force meter.", tpChain(["3 N", "+ 2 N", "?"]), tpChain(["3 + 2", "= 5 N"]), "What does it read?", "5 N", "1 N", "6 N", "3 plus 2."],
      ["A 10 N reading drops after 6 N is taken off.", tpChain(["10 N", "- 6 N", "?"]), tpChain(["10 - 6", "= 4 N"]), "What does it read now?", "4 N", "16 N", "6 N", "10 minus 6."],
      ["Three loads of 2 N each hang together.", tpChain(["2 N", "x 3", "?"]), tpChain(["3 x 2", "= 6 N"]), "What is the total?", "6 N", "5 N", "8 N", "3 times 2."]
    ]), [
      ["Loads of 3 N and 2 N hang together. What is the total?", "5 N", "1 N|cs", "6 N|cs", "3 + 2.", "OAK-PNP"],
      ["A reading of 10 N goes down by 6 N. What is it now?", "4 N", "16 N|cs", "6 N|cs", "10 - 6.", "OAK-PNP"],
      ["Three loads of 2 N each. What is the total?", "6 N", "5 N|cs", "8 N|cs", "3 x 2.", "OAK-PNP"],
      ["A load of 8 N is split into 2 equal parts. How big is each?", "4 N", "6 N|cs", "10 N|cs", "8 / 2.", "OAK-PNP"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-PNP"],
      ["What unit are the numbers in?", "Newtons", "Metres|ms", "Hours|ms", "Newtons.", "OAK-PNP"]
    ]),
    ctLv(12, "joined up", "gravity-all-together", [
      ctB("Gravity is an invisible pulling force that makes unsupported objects fall towards Earth.", g5fFall("Gravity", 1), F("Gravity is an invisible pulling force that makes unsupported objects fall towards Earth"), [["invisible", "cannot be seen"]]),
      ctB("Same-shaped objects of different mass fall at the same rate. Galileo found this.", g5fRow("Galileo", [C("ball", "Heavy"), C("ball", "Light")]), F("Galileo found objects of the same shape but different mass fall at the same rate"), [["rate", "how fast something happens"]]),
      ctB("We measure forces in newtons with a force meter. Its spring stretches.", g5fRow("Measure", [C("meter", "Force meter")]), F("A force meter works by stretching a spring; forces are measured in newtons"), [["measure", "find the size of"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Gravity.", [["Gravity is a ... force", "pulling", "pushing|ms", "cutting|ms", "Pulling."], ["It pulls unsupported objects ... Earth", "towards", "away from|ms", "past|ms", "Towards."], ["Gravity is a ... force because it works without touching", "non-contact", "contact|ms", "sticky|ms", "Non-contact."], ["All objects have gravitational ...", "pull", "push|ms", "colour|ms", "Pull."]]],
      ["Measure.", [["Forces are measured in ...", "newtons", "metres|ms", "litres|ms", "Newtons."], ["A force meter has a ... inside", "spring", "magnet|ms", "bulb|ms", "Spring."], ["Same-shaped objects fall at the ... rate", "same", "different|ms", "slow|ms", "Same."], ["Isaac Newton thought about a falling ...", "apple", "banana|ms", "stone|ms", "Apple."]]]
    ]), [
      ["What makes unsupported objects fall to Earth?", "Gravity", "Magnetism|ms", "Wind|ms", "Gravity.", "OAK-GRA"],
      ["Which is true about gravity?", "It is an invisible pulling force", "It is a visible pushing force|ms", "It only works on metal|ms", "Pulling.", "OAK-GRA"],
      ["Do same-shaped objects of different mass fall at the same rate?", "Yes", "No, the heavier is faster|oc", "No, the lighter is faster|oc", "Same.", "OAK-GRA"],
      ["What is the unit of force?", "The newton", "The metre|ms", "The litre|ms", "Newton.", "OAK-PNP"],
      ["What does a force meter use to measure force?", "A stretching spring", "A magnet|ms", "A mirror|ms", "Spring.", "OAK-PNP"],
      ["Is gravity a contact or a non-contact force?", "Non-contact", "Contact|ms", "Neither|ms", "Non-contact.", "OAK-WTR"]
    ])
  ]);
})();
