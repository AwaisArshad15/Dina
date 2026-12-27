// Science Year 5: Day and night (Oak National Academy, Earth, Sun and Moon). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/earth-sun-and-moon/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-DAN", "Why we have day and night (Year 5): the axis is an imaginary line through Earth's centre running between the North and South Poles; day and night happen because Earth rotates on its axis; it is day on the part of Earth facing the Sun and night on the part facing away from it; Earth takes 24 hours to complete one rotation; models can show how Earth's rotation causes day and night and a torch can represent the Sun; misconceptions that night happens when Earth faces the Moon or when clouds cover the Sun", BASE + "why-we-have-day-and-night"),
    S("OAK-SUN", "Why the Sun appears to move across the sky (Year 5): the Sun does not actually move around Earth, rather it is Earth that rotates on its axis; we can observe shadows changing throughout the day because Earth is rotating", BASE + "why-the-sun-appears-to-move-across-the-sky"),
    S("OAK-MOV", "The movement of the planets around the Sun (Year 5): rotation means spinning on an axis; one Earth day is 24 hours; Earth takes 365 and a quarter days, or one year, to complete one orbit of the Sun", BASE + "the-movement-of-the-planets-around-the-sun"),
    S("OAK-THE", "Scientific theories from the past (Year 5, non-statutory): in the geocentric model Earth is at the centre; Earth orbits the Sun; scientific enquiry can help scientists make more accurate theories", BASE + "scientific-theories-from-the-past-non-statutory")
  ];

  g5Topic("sci5-daynight", "space5", "Earth and space", "Day and night", SRC, [
    ctLv(1, "recognise", "rotation-words", [
      ctB("To rotate means to turn or spin.", g5sDay("Spin", 0), F("Rotate means to turn or spin"), [["rotate", "turn or spin"]]),
      ctB("Earth's axis is an imaginary line through its centre from the North Pole to the South Pole.", g5sDay("Axis", 1), F("The axis is the imaginary line through Earth's centre from the North Pole to the South Pole"), [["axis", "imaginary line the Earth spins on"]]),
      ctB("Earth takes 24 hours to rotate once.", g5sRow("24 hours", [C("earth", "Earth", "one spin: 24 hours")]), F("Earth takes 24 hours to complete one rotation"), [["rotation", "one full spin"]])
    ], ctSort("Rotate or orbit?", "Spinning or travelling around?", "Rotate (spin)", "Orbit (travel around)", [["Earth turning on its axis", "paper", 0], ["A spinning top", "paper", 0], ["Earth going round the Sun", "paper", 1], ["The Moon going round Earth", "paper", 1], ["A wheel turning", "paper", 0], ["A planet around a star", "paper", 1]]), [
      ["What does rotate mean?", "Turn or spin", "Travel around the Sun|ms", "Fall down|ms", "Spin.", "OAK-DAN"],
      ["What is the axis?", "An imaginary line through Earth from pole to pole", "A real metal rod|ms", "The equator|ms", "Axis.", "OAK-DAN"],
      ["How long does Earth take to rotate once?", "24 hours", "A year|ns", "28 days|ns", "24.", "OAK-DAN"],
      ["What does Earth spin on?", "Its axis", "The Moon|ms", "The Sun|ms", "Axis.", "OAK-DAN"],
      ["How many hours are in one day?", "24", "12|ns", "60|ns", "24.", "OAK-DAN"],
      ["What is a model?", "Something used to describe what cannot be experienced directly", "A real planet|ms", "A photograph only|ms", "Model.", "OAK-DAN"]
    ]),
    ctLv(2, "observe", "day-side-night-side", [
      ctB("It is day on the part of Earth facing the Sun.", g5sDay("Day side", 0), F("It is day on the part of Earth facing the Sun"), [["day", "facing the Sun"]]),
      ctB("It is night on the part of Earth facing away from the Sun.", g5sDay("Night side", 2), F("It is night on the part of Earth facing away from the Sun"), [["night", "facing away from the Sun"]]),
      ctB("Half of Earth is lit at any moment.", g5sDay("Half lit", 1), F("It is day on the part of Earth facing the Sun and night on the part facing away from it"), [["lit", "lit by the Sun"]])
    ], ctSort("Day or night?", "Facing the Sun or away?", "Day", "Night", [["Facing the Sun", "paper", 0], ["Lit by the Sun", "paper", 0], ["Sun overhead", "paper", 0], ["Facing away from the Sun", "paper", 1], ["In Earth's shadow", "paper", 1], ["Sun not visible", "paper", 1]]), [
      ["When is it day where you are?", "When your part of Earth faces the Sun", "When Earth faces the Moon|oc", "When clouds clear|oc", "Facing the Sun.", "OAK-DAN"],
      ["When is it night where you are?", "When your part of Earth faces away from the Sun", "When Earth faces the Moon|oc", "When clouds cover the Sun|oc", "Facing away.", "OAK-DAN"],
      ["Which statement explains night time?", "Our part of Earth is facing away from the Sun", "The Sun goes out|oc", "The Moon blocks the Sun|oc", "Away.", "OAK-DAN"],
      ["Which part of Earth is lit by the Sun?", "The part facing the Sun", "The part facing away|ms", "All of Earth always|ms", "Facing.", "OAK-DAN"],
      ["How much of Earth is in daylight at one moment?", "About half", "All of it|ns", "None of it|ns", "Half.", "OAK-DAN"],
      ["It is day time when your part of Earth faces the ...", "Sun", "Moon|ms", "stars|ms", "Sun.", "OAK-DAN"]
    ]),
    ctLv(3, "apply", "model-with-a-torch", [
      ctB("A torch can stand for the Sun in a model.", g5sDay("Torch model", 0), F("A torch could represent the Sun's light in a model"), [["torch", "a hand lamp"]]),
      ctB("Turn the ball slowly. Each place goes from lit to dark.", g5sDay("Turn it", 1), F("Models can show how Earth's rotation causes day and night"), [["model", "something used to describe what we cannot experience directly"]]),
      ctB("One full turn of the ball stands for 24 hours.", g5sDay("Full turn", 3), F("Earth takes 24 hours to complete one rotation"), [["turn", "one spin"]])
    ], ctExp("Torch and ball", "Fill in the missing word.", [
      ["Model.", [["The torch stands for the ...", "Sun", "Moon|ms", "stars|ms", "Sun."], ["The ball stands for ...", "Earth", "the Sun|ms", "a cloud|ms", "Earth."], ["Turning the ball shows Earth's ...", "rotation", "orbit|ms", "shadow|ms", "Rotation."], ["The lit side of the ball is ...", "day", "night|ms", "winter|ms", "Day."]]],
      ["Check.", [["The dark side of the ball is ...", "night", "day|ms", "summer|ms", "Night."], ["A full turn stands for ... hours", "24", "12|ns", "365|ns", "24."], ["A place on the ball goes from light to ...", "dark", "bright|ms", "cold|ms", "Dark."], ["The torch stays ...", "still", "moving round|ms", "off|ms", "Still."]]]
    ]), [
      ["Which object could stand for the Sun's light in a model?", "A torch", "A ball|ms", "A pencil|ms", "Torch.", "OAK-DAN"],
      ["What does turning the ball show?", "Earth rotating", "Earth orbiting|ms", "The Moon moving|ms", "Rotation.", "OAK-DAN"],
      ["On the model, what is the lit side?", "Daytime", "Night time|ms", "Winter|ms", "Day.", "OAK-DAN"],
      ["On the model, what is the dark side?", "Night time", "Daytime|ms", "Summer|ms", "Night.", "OAK-DAN"],
      ["Why use a model?", "It shows what we cannot experience directly", "It is the real Earth|wg", "It is more fun|wg", "Model.", "OAK-DAN"],
      ["How many hours does one full turn stand for?", "24", "12|ns", "60|ns", "24.", "OAK-DAN"]
    ]),
    ctLv(4, "infer", "sun-across-the-sky", [
      ctB("The Sun seems to move across the sky from morning to evening.", g5sRow("Looks like", [C("sun", "Morning"), C("sun", "Noon"), C("sun", "Evening")], -1, true), F("The Sun appears to move across the sky"), [["appears", "seems"]]),
      ctB("The Sun does not really move around Earth. Earth rotates on its axis.", g5sDay("Earth turns", 1), F("The Sun does not actually move around Earth, rather it is Earth that rotates on its axis"), [["actually", "in fact"]]),
      ctB("Shadows change during the day because Earth is rotating.", g5sRow("Shadows", [C("tree", "Tree"), C("shadow", "Shadow changes")]), F("We can observe shadows changing throughout the day because Earth is rotating"), [["shadow", "a dark shape where light is blocked"]])
    ], ctPrd("Why does it look like that?", [
      ["The Sun seems to rise in the morning.", g5sDay("Morning", 0), g5sDay("Later", 1), "What is really happening?", "Earth is rotating", "The Sun is moving round Earth", "The Moon is moving", "Earth turns."],
      ["A shadow is long in the morning and short at midday.", g5sRow("Shadow", [C("tree", "Tree"), C("shadow", "Long")]), g5sRow("Shadow", [C("tree", "Tree"), C("shadow", "Short")]), "Why does it change?", "Earth is rotating", "The tree moves", "The Sun orbits Earth", "Rotation."],
      ["The Sun seems to move across the sky.", g5sRow("Looks", [C("sun", "It moves")]), g5sRow("Really", [C("earth", "Earth spins")]), "What is really moving?", "Earth", "The Sun", "The Moon", "Earth."]
    ]), [
      ["Why does the Sun appear to move across the sky?", "Earth rotates on its axis", "The Sun orbits Earth|oc", "The Moon pushes it|oc", "Earth turns.", "OAK-SUN"],
      ["Does the Sun move around Earth?", "No", "Yes|oc", "Yes, once a day|oc", "No.", "OAK-SUN"],
      ["Why do shadows change during the day?", "Earth is rotating", "The objects move|wg", "The Sun gets bigger|wg", "Rotation.", "OAK-SUN"],
      ["What really moves, to make the Sun look as if it crosses the sky?", "Earth", "The Sun|ms", "The Moon|ms", "Earth.", "OAK-SUN"],
      ["Which statement is true?", "Earth orbits the Sun", "The Sun orbits Earth|ms", "The Moon orbits the Sun only|ms", "Earth orbits.", "OAK-THE"],
      ["What can we observe changing through the day?", "Shadows", "The Sun's size|ms", "Earth's size|ms", "Shadows.", "OAK-SUN"]
    ]),
    ctLv(5, "evidence", "check-claims", [
      ctB("Night is not when Earth faces the Moon.", g5sDay("Not the Moon", 2), F("Night happens because our part of Earth faces away from the Sun, not because it faces the Moon"), [["misconception", "a mistaken idea"]]),
      ctB("Clouds covering the Sun do not make night.", g5sRow("Clouds", [C("sun", "Sun behind cloud", "still day")]), F("Night does not happen when clouds cover the Sun"), [["cloud", "water drops in the sky"]]),
      ctB("Long ago many people thought the Sun orbits Earth. Scientists later showed Earth orbits the Sun.", g5sOrbit("Earth moves", 0, false), F("In the geocentric model Earth is at the centre; Earth orbits the Sun"), [["geocentric", "Earth at the centre"]])
    ], ctClm([
      ["Claim: Eli says night happens when Earth faces the Moon.", "Is Eli right?", "No, night is when we face away from the Sun", "Yes, the Moon makes night|oc", "Yes, in winter|oc", "Away.", "OAK-DAN"],
      ["Claim: Fay says clouds covering the Sun cause night.", "Is Fay right?", "No, Earth's rotation causes night", "Yes, clouds make night|oc", "Yes, thick clouds|oc", "Rotation.", "OAK-DAN"],
      ["Claim: Gus says the Sun travels around Earth each day.", "Is Gus right?", "No, Earth rotates", "Yes, it does|oc", "Yes, at noon|oc", "Earth rotates.", "OAK-SUN"]
    ]), [
      ["Is night caused by clouds covering the Sun?", "No", "Yes|oc", "Yes, always|oc", "No.", "OAK-DAN"],
      ["Does night happen when Earth faces the Moon?", "No", "Yes|oc", "Yes, sometimes|oc", "No.", "OAK-DAN"],
      ["Does the Sun orbit Earth each day?", "No", "Yes|oc", "Yes, in 24 hours|oc", "No.", "OAK-SUN"],
      ["What does cause day and night?", "Earth rotating on its axis", "The Moon moving|oc", "Clouds moving|oc", "Rotation.", "OAK-DAN"],
      ["Which model had Earth at the centre?", "The geocentric model", "A torch model|ms", "A ball model|ms", "Geocentric.", "OAK-THE"],
      ["What helps scientists make more accurate theories?", "Scientific enquiry", "Guessing|ms", "Ignoring evidence|ms", "Enquiry.", "OAK-THE"]
    ]),
    ctLv(6, "compare", "rotation-orbit", [
      ctB("Rotation is spinning on an axis. It takes 24 hours.", g5sDay("Rotation", 1), F("Rotation means spinning on an axis; one Earth day is 24 hours"), [["rotation", "spinning on an axis"]]),
      ctB("An orbit is travelling around the Sun. Earth takes 365 and a quarter days.", g5sOrbit("Orbit", 2, false), F("Earth takes 365 and a quarter days, or one year, to complete one orbit of the Sun"), [["orbit", "travelling around"]]),
      ctB("Rotation gives us day and night. Orbit gives us a year.", g5sRow("Two movements", [C("earth", "Rotation", "a day"), C("sun", "Orbit", "a year")]), F("Earth rotates once in 24 hours and orbits the Sun once in 365 and a quarter days"), [["year", "one orbit of the Sun"]])
    ], ctSort("Rotation or orbit?", "Which movement?", "Rotation", "Orbit", [["Takes 24 hours", "paper", 0], ["Gives day and night", "paper", 0], ["Spinning on the axis", "paper", 0], ["Takes about 365 days", "paper", 1], ["Travelling round the Sun", "paper", 1], ["Makes one year", "paper", 1]]), [
      ["How long is one rotation of Earth?", "24 hours", "365 and a quarter days|ms", "28 days|ms", "24 hours.", "OAK-MOV"],
      ["How long is one orbit of Earth around the Sun?", "365 and a quarter days", "24 hours|ms", "28 days|ms", "One year.", "OAK-MOV"],
      ["Which movement causes day and night?", "Rotation", "Orbit|ms", "Neither|ms", "Rotation.", "OAK-DAN"],
      ["Which movement makes a year?", "Orbit", "Rotation|ms", "Neither|ms", "Orbit.", "OAK-MOV"],
      ["What is rotation?", "Spinning on an axis", "Travelling round the Sun|ms", "Falling|ms", "Rotation.", "OAK-MOV"],
      ["What is an orbit?", "Travelling around a star, planet or moon", "Spinning on the spot|ms", "A shadow|ms", "Orbit.", "OAK-MOV"]
    ]),
    ctLv(7, "classify", "which-place-which-time", [
      ctB("If a place faces the Sun it is day there.", g5sDay("Day", 0), F("It is day on the part of Earth facing the Sun"), [["place", "a spot on Earth"]]),
      ctB("If a place faces away from the Sun it is night there.", g5sDay("Night", 2), F("It is night on the part of Earth facing away from the Sun"), [["away", "not towards"]]),
      ctB("Places on Earth can have day and night at the same time.", g5sDay("Same time", 1), F("Half of Earth faces the Sun while the other half faces away"), [["same time", "together"]])
    ], ctPrd("Day or night?", [
      ["The place faces the Sun.", g5sDay("Place", 0), g5sRow("Answer", [C("sun", "Day")]), "What is it there?", "Day", "Night", "Winter", "Facing the Sun."],
      ["The place faces away from the Sun.", g5sDay("Place", 2), g5sRow("Answer", [C("newmoon", "Night")]), "What is it there?", "Night", "Day", "Summer", "Facing away."],
      ["One side of Earth faces the Sun, the other faces away.", g5sDay("Both", 1), g5sRow("Answer", [C("earth", "Both")]), "What can happen at the same time?", "Day on one side and night on the other", "Day everywhere", "Night everywhere", "Both."]
    ]), [
      ["A place faces the Sun. What is it there?", "Day", "Night|ms", "Dusk|ms", "Day.", "OAK-DAN"],
      ["A place faces away from the Sun. What is it there?", "Night", "Day|ms", "Dawn|ms", "Night.", "OAK-DAN"],
      ["Can it be day in one place and night in another?", "Yes", "No|oc", "Only in winter|oc", "Yes.", "OAK-DAN"],
      ["Is it night everywhere at once?", "No", "Yes|oc", "Yes, at midnight|oc", "No.", "OAK-DAN"],
      ["What decides whether a place has day?", "Whether it faces the Sun", "Whether clouds are there|wg", "Whether the Moon is up|wg", "Facing.", "OAK-DAN"],
      ["Which side of Earth is dark in the model?", "The side facing away from the torch", "The side facing the torch|ms", "Both sides|ms", "Away.", "OAK-DAN"]
    ]),
    ctLv(8, "explain", "why-day-and-night", [
      ctB("Earth spins, so each place turns towards the Sun and then away.", g5sDay("Turn", 1), F("Day and night happen because Earth rotates on its axis"), [["towards", "in the direction of"]]),
      ctB("The Sun only lights half of Earth at a time.", g5sDay("Half", 0), F("It is day on the part of Earth facing the Sun and night on the part facing away from it"), [["half", "one of two equal parts"]]),
      ctB("Earth takes 24 hours to spin once, so the pattern repeats every day.", g5sRow("24 hours", [C("earth", "Earth", "24 hours")]), F("Earth takes 24 hours to complete one rotation"), [["repeat", "happen again"]])
    ], ctExp("Explain it", "Fill in the missing word.", [
      ["Why.", [["Day and night happen because Earth ...", "rotates", "orbits|ms", "stops|ms", "Rotates."], ["The Sun lights ... of Earth at a time", "half", "all|ms", "none|ms", "Half."], ["A place turns towards then ... from the Sun", "away", "into|ms", "under|ms", "Away."], ["Earth rotates once in ... hours", "24", "12|ns", "365|ns", "24."]]],
      ["Sun.", [["The Sun appears to ... across the sky", "move", "stop|ms", "shrink|ms", "Move."], ["It is really Earth that ...", "rotates", "stands still|ms", "melts|ms", "Rotates."], ["Shadows change as Earth ...", "rotates", "stops|ms", "shrinks|ms", "Rotates."], ["The Sun does not move round ...", "Earth", "the Moon|ms", "Mars|ms", "Earth."]]]
    ]), [
      ["Why do we have day and night?", "Earth rotates on its axis", "The Sun goes round Earth|oc", "Clouds cover the Sun|oc", "Rotation.", "OAK-DAN"],
      ["Why is it day on one side of Earth and night on the other?", "The Sun lights only the side facing it", "The Moon lights the other side|oc", "Earth is cold on one side|oc", "Facing.", "OAK-DAN"],
      ["Why does the pattern repeat each day?", "Earth rotates once in 24 hours", "The Sun orbits Earth in a day|oc", "The Moon returns each day|oc", "24 hours.", "OAK-DAN"],
      ["Why do shadows move during the day?", "Earth is rotating", "Objects slide|wg", "The Sun grows|wg", "Rotation.", "OAK-SUN"],
      ["What is the axis for Earth's rotation?", "An imaginary line from pole to pole", "The Equator|ms", "A real stick|ms", "Axis.", "OAK-DAN"],
      ["What does the Sun not do?", "Move around Earth", "Make light|ms", "Light half of Earth|ms", "Does not move round.", "OAK-SUN"]
    ]),
    ctLv(9, "order", "a-day-in-order", [
      ctB("Morning: a place turns towards the Sun. Midday: it faces the Sun. Evening: it turns away.", tpChain(["Turns towards Sun", "Faces the Sun", "Turns away"]), F("Day and night happen because Earth rotates on its axis"), [["morning", "start of the day"]]),
      ctB("Night: the place faces away from the Sun until it turns back.", tpChain(["Faces away", "Turns back", "Morning again"]), F("It is night on the part of Earth facing away from the Sun"), [["turns back", "comes round again"]]),
      ctB("The pattern repeats every 24 hours.", tpChain(["24 hours", "Same again"]), F("Earth takes 24 hours to complete one rotation"), [["repeat", "happen again"]])
    ], ctPrd("What comes next?", [
      ["It is day. Earth keeps rotating.", tpChain(["Day", "?"]), tpChain(["Day", "Place turns away"]), "What happens next?", "The place turns away from the Sun", "The Sun stops", "The Moon moves in", "Rotation."],
      ["It is night. Earth keeps rotating.", tpChain(["Night", "?"]), tpChain(["Night", "Place turns to Sun"]), "What happens next?", "The place turns towards the Sun", "The Sun stops", "Night lasts for ever", "Rotation."],
      ["One whole rotation has finished.", tpChain(["24 hours", "?"]), tpChain(["24 hours", "A new day"]), "What happens?", "A new day starts", "A year ends", "The Moon is full", "24 hours."]
    ]), [
      ["After day, what comes next at a place?", "Night", "Another day at once|td", "A year|td", "Night.", "OAK-DAN"],
      ["After night, what comes next at a place?", "Day", "Another night at once|td", "A year|td", "Day.", "OAK-DAN"],
      ["What happens as a place turns away from the Sun?", "It gets darker", "It gets lighter|td", "It stays the same|td", "Darker.", "OAK-DAN"],
      ["What happens as a place turns towards the Sun?", "It gets lighter", "It gets darker|td", "It stays the same|td", "Lighter.", "OAK-DAN"],
      ["How often does the pattern of day and night repeat?", "Every 24 hours", "Every year|td", "Every 28 days|td", "24 hours.", "OAK-DAN"],
      ["Which movement of Earth repeats every 24 hours?", "Rotation", "Orbit|td", "Falling|td", "Rotation.", "OAK-MOV"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says the Sun goes round Earth each day. Earth spins.", g5sDay("Earth spins", 1), F("The Sun does not actually move around Earth, rather it is Earth that rotates on its axis"), [["mistake", "something wrong"]]),
      ctB("Someone says night is when Earth faces the Moon. It is when we face away from the Sun.", g5sDay("Away", 2), F("Night is when our part of Earth faces away from the Sun"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says Earth rotates once a year. It takes 24 hours.", g5sRow("24 hours", [C("earth", "Earth", "24 hours")]), F("Earth takes 24 hours to complete one rotation"), [["hours", "parts of a day"]])
    ], ctClm([
      ["Fix it: The Sun moves round Earth each day.", "What is wrong?", "Earth rotates", "Nothing is wrong|fc", "The Moon moves it|oc", "Earth rotates.", "OAK-SUN"],
      ["Fix it: Night happens when clouds cover the Sun.", "What is wrong?", "Night is when our part faces away from the Sun", "Nothing is wrong|fc", "Clouds cause dusk|oc", "Away.", "OAK-DAN"],
      ["Fix it: Earth rotates once a year.", "What is wrong?", "Earth rotates once in 24 hours", "Nothing is wrong|fc", "It rotates once a month|oc", "24 hours.", "OAK-DAN"]
    ]), [
      ["Earth orbits the Sun every 24 hours. What is wrong?", "It rotates in 24 hours and orbits in a year", "Nothing is wrong|fc", "It orbits every month|oc", "Year.", "OAK-MOV"],
      ["The axis is a real rod. What is wrong?", "The axis is imaginary", "Nothing is wrong|fc", "The axis is a wire|oc", "Imaginary.", "OAK-DAN"],
      ["Earth is the centre of the solar system. What is wrong?", "The Sun is at the centre", "Nothing is wrong|fc", "The Moon is at the centre|oc", "Sun.", "OAK-MOV"],
      ["The whole Earth is lit at once. What is wrong?", "Only half is lit at a time", "Nothing is wrong|fc", "A quarter is lit|oc", "Half.", "OAK-DAN"],
      ["Shadows stay the same all day. What is wrong?", "Shadows change as Earth rotates", "Nothing is wrong|fc", "Shadows disappear|oc", "Change.", "OAK-SUN"],
      ["A torch stands for the Moon in the model. What is wrong?", "A torch stands for the Sun", "Nothing is wrong|fc", "A torch stands for Earth|oc", "Sun.", "OAK-DAN"]
    ]),
    ctLv(11, "calculate", "hours-and-turns", [
      ctB("Two rotations take 24 + 24 = 48 hours.", tpChain(["24 + 24", "= 48"]), F("Earth takes 24 hours to complete one rotation. " + NOTE), [["twice", "two times"]]),
      ctB("Three rotations take 24 x 3 = 72 hours.", tpChain(["24 x 3", "= 72"]), F("Earth takes 24 hours to complete one rotation. " + NOTE), [["times", "repeated groups"]]),
      ctB("If 12 hours are day and the rest night, 24 - 12 = 12 hours are night. Real day lengths vary.", tpChain(["24 - 12", "= 12"]), F("One Earth day is 24 hours. " + NOTE), [["rest", "what is left"]])
    ], ctPrd("Work it out", [
      ["Earth rotates twice.", tpChain(["24", "+ 24", "?"]), tpChain(["24 + 24", "= 48"]), "How many hours?", "48", "12", "0", "24 plus 24."],
      ["Earth rotates three times.", tpChain(["24", "x 3", "?"]), tpChain(["24 x 3", "= 72"]), "How many hours?", "72", "27", "21", "24 times 3."],
      ["A model day has 12 daylight hours out of 24.", tpChain(["24", "- 12", "?"]), tpChain(["24 - 12", "= 12"]), "How many hours are night?", "12", "36", "24", "24 minus 12."]
    ]), [
      ["Earth rotates twice. How many hours?", "48", "12|cs", "0|cs", "24 + 24.", "OAK-DAN"],
      ["Earth rotates three times. How many hours?", "72", "27|cs", "21|cs", "24 x 3.", "OAK-DAN"],
      ["A practice day has 12 hours of light out of 24. How many of dark?", "12", "36|cs", "24|cs", "24 - 12.", "OAK-DAN"],
      ["Half of a 24 hour rotation is how many hours?", "12", "48|cs", "6|cs", "24 / 2.", "OAK-DAN"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-DAN"],
      ["How many hours is one rotation of Earth?", "24", "12|ns", "365|ns", "24.", "OAK-DAN"]
    ]),
    ctLv(12, "joined up", "day-night-all-together", [
      ctB("Earth rotates on its axis once every 24 hours.", g5sDay("Rotation", 1), F("Earth takes 24 hours to complete one rotation"), [["rotation", "one full spin"]]),
      ctB("The side facing the Sun has day. The side facing away has night.", g5sDay("Day and night", 0), F("It is day on the part of Earth facing the Sun and night on the part facing away from it"), [["facing", "pointing towards"]]),
      ctB("The Sun only appears to move. Earth orbits the Sun once a year.", g5sOrbit("Orbit", 0, false), F("The Sun does not actually move around Earth; Earth orbits the Sun in 365 and a quarter days"), [["appears", "seems"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Day and night.", [["Earth ... on its axis", "rotates", "orbits|ms", "stops|ms", "Rotates."], ["One rotation takes ... hours", "24", "12|ns", "365|ns", "24."], ["Facing the Sun is ...", "day", "night|ms", "winter|ms", "Day."], ["Facing away is ...", "night", "day|ms", "summer|ms", "Night."]]],
      ["Sun and year.", [["The Sun only ... to move", "appears", "refuses|ms", "stops|ms", "Appears."], ["Earth ... the Sun once a year", "orbits", "eats|ms", "hides|ms", "Orbits."], ["A model uses a torch for the ...", "Sun", "Moon|ms", "star Mars|ms", "Sun."], ["Shadows change because Earth ...", "rotates", "shrinks|ms", "melts|ms", "Rotates."]]]
    ]), [
      ["What causes day and night?", "Earth rotating on its axis", "The Moon blocking the Sun|oc", "Clouds|oc", "Rotation.", "OAK-DAN"],
      ["How long is one rotation of Earth?", "24 hours", "A year|ns", "28 days|ns", "24.", "OAK-DAN"],
      ["What is it where your part of Earth faces away from the Sun?", "Night", "Day|ms", "Summer|ms", "Night.", "OAK-DAN"],
      ["What really moves to make the Sun look as if it crosses the sky?", "Earth, by rotating", "The Sun|ms", "The Moon|ms", "Earth.", "OAK-SUN"],
      ["What does Earth do once in 365 and a quarter days?", "Orbits the Sun", "Rotates once|ms", "Stands still|ms", "Orbit.", "OAK-MOV"],
      ["Which tool stands for the Sun in a day and night model?", "A torch", "A ball|ms", "A pencil|ms", "Torch.", "OAK-DAN"]
    ])
  ]);
})();
