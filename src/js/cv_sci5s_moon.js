// Science Year 5: The Moon (Oak National Academy, Earth, Sun and Moon). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/earth-sun-and-moon/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-HSM", "How we see the Moon from Earth (Year 5): the Moon is nearly 240,000 miles from Earth yet we can see it without binoculars or telescopes; the Moon is a dusty ball of rock and does not produce its own light; light reflects when it hits a surface and bounces off in a different direction; we see the Moon because it reflects light from the Sun; a light source produces its own light; moonlight is sunlight that bounces off the Moon; misconceptions that the Moon produces its own light and only comes out at night", BASE + "how-we-see-the-moon-from-earth"),
    S("OAK-MOM", "The movement of the Moon (Year 5): the Moon orbits Earth taking about 28 days (the actual figure is about 27.3 days); the same side of the Moon always faces Earth; we see the Moon because sunlight hits it and reflects to Earth; the Moon appears to change shape depending on how much of its sunlit side we can see from Earth; at a full Moon the side lit by the Sun faces us and at a new Moon it does not; the Moon is Earth's satellite; the Sun does not orbit Earth; misconceptions that the Moon actually changes shape or becomes covered with clouds", BASE + "the-movement-of-the-moon"),
    S("OAK-SIZ", "The relative sizes of the Earth, Sun and Moon (Year 5, non-statutory): the Sun is the largest, then Earth, then the Moon; the Moon is approximately one quarter of the size of Earth", BASE + "the-relative-sizes-of-the-earth-sun-and-moon-non-statutory"),
    S("OAK-SHP", "The shape of objects in space (Year 5): the Earth, Sun and Moon are approximately spherical in shape", BASE + "the-shape-of-objects-in-space")
  ];

  g5Topic("sci5-moon", "space5", "Earth and space", "The Moon", SRC, [
    ctLv(1, "recognise", "moon-words", [
      ctB("The Moon is a ball of dusty rock. It travels around Earth.", g5sRow("Moon", [C("earth", "Earth"), C("moon", "Moon", "orbits Earth")]), F("The Moon is a dusty ball of rock and travels around Earth"), [["moon", "an object that travels around a planet"]]),
      ctB("A satellite is an object that moves around a larger object. The Moon is Earth's satellite.", g5sOrbit("Satellite", 0, true), F("A satellite is an object that moves around a larger object; the Moon is Earth's satellite"), [["satellite", "moves around a larger object"]]),
      ctB("To reflect means light hits a surface and bounces off in a new direction.", g5sDay("Reflect", 0), F("Reflect means when light hits a surface and bounces off in a new direction"), [["reflect", "bounce light back"]])
    ], ctSort("Light source or not?", "Does it make its own light?", "Makes its own light", "Does not make its own light", [["The Sun", "paper", 0], ["A candle", "paper", 0], ["A television", "paper", 0], ["The Moon", "paper", 1], ["A cloud", "paper", 1], ["A mirror", "paper", 1]]), [
      ["What is the Moon mostly made of?", "Rock", "Gas|ms", "Water|ms", "Rock.", "OAK-MOM"],
      ["What is a satellite?", "An object that moves around a larger object", "A kind of star|ms", "A planet|ms", "Satellite.", "OAK-MOM"],
      ["What does reflect mean?", "Light bounces off a surface in a new direction", "Light is made|ms", "Light disappears|ms", "Reflect.", "OAK-HSM"],
      ["What is a light source?", "Something that makes its own light", "Something that bounces light|ms", "Something dark|ms", "Source.", "OAK-HSM"],
      ["Which object makes its own light?", "The Sun", "The Moon|ms", "A cloud|ms", "Sun.", "OAK-HSM"],
      ["What does the Moon orbit?", "Earth", "The Sun|ms", "Mars|ms", "Earth.", "OAK-MOM"]
    ]),
    ctLv(2, "observe", "why-we-see-it", [
      ctB("The Moon does not make its own light. It reflects light from the Sun.", g5sRow("Reflects", [C("sun", "Sun"), C("moon", "Moon", "reflects"), C("earth", "Earth", "sees it")], -1, true), F("We see the Moon because it reflects light from the Sun"), [["reflects", "bounces light"]]),
      ctB("Moonlight is sunlight that shines on the Moon and bounces off.", g5sOrbit("Moonlight", 1, true), F("Moonlight is sunlight that shines on the Moon and bounces off"), [["moonlight", "sunlight reflected by the Moon"]]),
      ctB("The Moon is far away, so we need binoculars or a telescope to see its surface in detail.", g5sRow("Far", [C("earth", "Earth"), C("moon", "Moon", "far away")]), F("We need binoculars or telescopes to see the Moon's surface in detail because it is very far away"), [["telescope", "a tool to see far things"]])
    ], ctSort("Where does the light come from?", "Made or bounced?", "Makes its own light", "Reflects light", [["The Sun", "paper", 0], ["A candle flame", "paper", 0], ["A television screen", "paper", 0], ["The Moon", "paper", 1], ["A shiny spoon", "paper", 1], ["A mirror", "paper", 1]]), [
      ["Why can we see the Moon?", "It reflects light from the Sun", "It makes its own light|oc", "It is on fire|oc", "Reflected.", "OAK-HSM"],
      ["What is moonlight?", "Sunlight bounced off the Moon", "Light the Moon makes|oc", "Starlight|oc", "Sunlight.", "OAK-HSM"],
      ["Does the Moon make its own light?", "No", "Yes|oc", "Only at night|oc", "No.", "OAK-HSM"],
      ["Why do we need binoculars to see the Moon's surface in detail?", "It is very far away", "It is very small|wg", "It is hidden by clouds|wg", "Far.", "OAK-HSM"],
      ["What is the main natural light source for Earth?", "The Sun", "The Moon|ms", "Clouds|ms", "Sun.", "OAK-HSM"],
      ["Why does the Moon not produce light?", "It is made of rock and dust", "It is too cold|wg", "It is too small|wg", "Rock.", "OAK-HSM"]
    ]),
    ctLv(3, "apply", "moon-orbit", [
      ctB("The Moon orbits Earth. Earth orbits the Sun.", g5sOrbit("Two orbits", 2, true), F("The Moon orbits Earth and Earth orbits the Sun"), [["orbit", "travel around"]]),
      ctB("One orbit of Earth by the Moon takes about 28 days.", g5sRow("Orbit", [C("moon", "Moon", "about 28 days")]), F("The Moon orbits Earth, taking about 28 days to complete one orbit"), [["about", "not exact"]]),
      ctB("The same side of the Moon always faces Earth.", g5sRow("Same side", [C("earth", "Earth"), C("moon", "Moon", "same side")]), F("The same side of the Moon always faces Earth as it orbits"), [["side", "one face"]])
    ], ctExp("Moon movement", "Fill in the missing word.", [
      ["Orbit.", [["The Moon orbits ...", "Earth", "the Sun|ms", "Mars|ms", "Earth."], ["One orbit takes about ... days", "28", "7|ns", "365|ns", "28."], ["The ... side of the Moon always faces Earth", "same", "far|ms", "dark|ms", "Same."], ["Earth orbits the ...", "Sun", "Moon|ms", "Mars|ms", "Sun."]]],
      ["Not true.", [["The Sun does not orbit ...", "Earth", "the Moon|ms", "Mars|ms", "Earth."], ["The Moon is Earth's ...", "satellite", "star|ms", "planet|ms", "Satellite."], ["The Moon does not change ...", "shape", "place|ms", "size|ms", "Shape."], ["The Moon is a ball of ...", "rock", "gas|ms", "water|ms", "Rock."]]]
    ]), [
      ["How long does the Moon take to orbit Earth?", "About 28 days", "About 24 hours|ns", "About a year|ns", "28.", "OAK-MOM"],
      ["Which statement is not true?", "The Sun orbits Earth", "The Moon orbits Earth|ms", "Earth orbits the Sun|ms", "Sun does not.", "OAK-MOM"],
      ["Which side of the Moon faces Earth?", "The same side always", "A different side each night|ms", "No side|ms", "Same side.", "OAK-MOM"],
      ["What is the Moon to Earth?", "A satellite", "A star|ms", "A planet|ms", "Satellite.", "OAK-MOM"],
      ["Do we see the whole Moon spin from Earth?", "No, we always see the same side", "Yes|oc", "Yes, every night|oc", "Same side.", "OAK-MOM"],
      ["What do the Moon and Earth both do?", "Orbit", "Make light|ms", "Stand still|ms", "Orbit.", "OAK-MOM"]
    ]),
    ctLv(4, "infer", "lit-side", [
      ctB("Sunlight always lights half of the Moon.", g5sRow("Half lit", [C("half", "Half lit")]), F("Sunlight always lights half of the Moon"), [["half", "one of two equal parts"]]),
      ctB("At a full Moon the lit side faces us.", g5sRow("Full Moon", [C("fullmoon", "Full Moon", "lit side faces us")]), F("A full Moon is explained by the side lit by the Sun facing us"), [["full Moon", "the whole lit side seen"]]),
      ctB("At a new Moon the lit side faces away from us.", g5sRow("New Moon", [C("newmoon", "New Moon", "lit side faces away")]), F("A new Moon is explained by the side lit by the Sun not facing us"), [["new Moon", "the lit side faces away"]])
    ], ctPrd("Which Moon?", [
      ["The lit side faces Earth.", g5sRow("Lit side", [C("fullmoon", "Lit side to us")]), g5sRow("Answer", [C("fullmoon", "Full Moon")]), "What do we see?", "A full Moon", "A new Moon", "No Moon at all", "Lit side faces us."],
      ["The lit side faces away from Earth.", g5sRow("Lit side", [C("newmoon", "Lit side away")]), g5sRow("Answer", [C("newmoon", "New Moon")]), "What do we see?", "A new Moon", "A full Moon", "A bright Moon", "Lit side away."],
      ["Only part of the lit side faces us.", g5sRow("Part", [C("half", "Part of lit side")]), g5sRow("Answer", [C("half", "Part of the Moon")]), "What do we see?", "Part of the lit side", "All the lit side", "None of the Moon", "Part."]
    ]), [
      ["What explains a full Moon?", "The side lit by the Sun faces us", "Clouds are cleared away|fc", "The Moon grows|fc", "Faces us.", "OAK-MOM"],
      ["What explains a new Moon?", "The side lit by the Sun does not face us", "The Moon disappears|fc", "Clouds cover it|fc", "Faces away.", "OAK-MOM"],
      ["How much of the Moon does sunlight always light?", "Half", "All of it|ns", "None of it|ns", "Half.", "OAK-MOM"],
      ["Why does the Moon appear to change shape?", "We see more or less of its lit side", "It really changes shape|fc", "Clouds cover it|fc", "Lit side.", "OAK-MOM"],
      ["At which Moon do we see the whole lit side?", "Full Moon", "New Moon|ms", "Half Moon|ms", "Full.", "OAK-MOM"],
      ["At which Moon is the lit side facing away?", "New Moon", "Full Moon|ms", "Bright Moon|ms", "New.", "OAK-MOM"]
    ]),
    ctLv(5, "evidence", "check-claims", [
      ctB("The Moon does not really change shape. We only see different amounts of its lit side.", g5sRow("Same Moon", [C("fullmoon", "Full"), C("half", "Part"), C("newmoon", "New")], -1, true), F("The Moon does not change shape; how much of the lit side faces Earth changes"), [["appears", "seems"]]),
      ctB("Clouds do not cover the Moon to make a new Moon.", g5sRow("Not clouds", [C("newmoon", "New Moon")]), F("A new Moon is not caused by clouds; the lit side faces away from us"), [["cloud", "water drops in the sky"]]),
      ctB("The Moon does not only come out at night.", g5sRow("Always there", [C("moon", "Moon")]), F("The Moon does not only come out at night"), [["observe", "look closely"]])
    ], ctClm([
      ["Claim: Ana says the Moon really changes shape.", "Is Ana right?", "No, we see different amounts of its lit side", "Yes, it grows and shrinks|oc", "Yes, it melts|oc", "Lit side.", "OAK-MOM"],
      ["Claim: Ben says the Moon makes its own light.", "Is Ben right?", "No, it reflects sunlight", "Yes, like the Sun|oc", "Yes, at night|oc", "Reflects.", "OAK-HSM"],
      ["Claim: Cal says clouds cause a new Moon.", "Is Cal right?", "No, the lit side faces away from us", "Yes, clouds hide it|oc", "Yes, rain hides it|oc", "Faces away.", "OAK-MOM"]
    ]), [
      ["Does the Moon really change shape?", "No", "Yes|oc", "Yes, every week|oc", "No.", "OAK-MOM"],
      ["Does the Moon produce its own light?", "No", "Yes|oc", "Yes, at night|oc", "No.", "OAK-HSM"],
      ["Does the Moon only come out at night?", "No", "Yes|oc", "Yes, always|oc", "No.", "OAK-HSM"],
      ["Do clouds cause a new Moon?", "No", "Yes|oc", "Yes, thick clouds|oc", "No.", "OAK-MOM"],
      ["Does the Sun orbit Earth?", "No", "Yes|oc", "Yes, each year|oc", "No.", "OAK-MOM"],
      ["What helps us explain the Moon's changing look?", "A model", "A guess|wg", "A story|wg", "Model.", "OAK-MOM"]
    ]),
    ctLv(6, "compare", "moon-earth-sun", [
      ctB("The Moon is much smaller than Earth. Earth is much smaller than the Sun.", g5sRow("Sizes", [C("moon", "Moon"), C("earth", "Earth"), C("sun", "Sun")], -1, true), F("In size order, smallest first, the Moon, Earth and the Sun"), [["smaller", "less big"]]),
      ctB("The Sun makes light. Earth and the Moon do not.", g5sRow("Light", [C("sun", "Sun", "makes light"), C("earth", "Earth", "no light"), C("moon", "Moon", "reflects")]), F("The Sun produces its own light; the Moon reflects it"), [["produce", "make"]]),
      ctB("Earth orbits the Sun. The Moon orbits Earth.", g5sOrbit("Who orbits what", 0, true), F("Earth orbits the Sun and the Moon orbits Earth"), [["orbit", "travel around"]])
    ], ctSort("Moon or Sun?", "Which fits?", "Fits the Moon", "Fits the Sun", [["Reflects light", "paper", 0], ["Orbits Earth", "paper", 0], ["Dusty ball of rock", "paper", 0], ["A star", "paper", 1], ["Makes its own light", "paper", 1], ["Largest of the three", "paper", 1]]), [
      ["Which makes its own light, the Sun or the Moon?", "The Sun", "The Moon|ms", "Both|ms", "Sun.", "OAK-HSM"],
      ["Which orbits Earth, the Moon or the Sun?", "The Moon", "The Sun|ms", "Neither|ms", "Moon.", "OAK-MOM"],
      ["Which is bigger, the Moon or Earth?", "Earth", "The Moon|ms", "Same size|ms", "Earth.", "OAK-SIZ"],
      ["Which is a star?", "The Sun", "The Moon|ms", "Earth|ms", "Sun.", "OAK-HSM"],
      ["How big is the Moon next to Earth?", "About a quarter", "About double|ns", "About the same|ns", "Quarter.", "OAK-SIZ"],
      ["What shape is the Moon approximately?", "A sphere", "Flat|ms", "A cube|ms", "Sphere.", "OAK-SHP"]
    ]),
    ctLv(7, "classify", "which-moon", [
      ctB("Full Moon: the lit side faces us.", g5sRow("Full", [C("fullmoon", "Full Moon")]), F("At a full Moon the side lit by the Sun faces us"), [["full", "all of the lit side"]]),
      ctB("New Moon: the lit side faces away.", g5sRow("New", [C("newmoon", "New Moon")]), F("At a new Moon the side lit by the Sun does not face us"), [["new", "lit side away"]]),
      ctB("In between we see part of the lit side.", g5sRow("Between", [C("crescent", "Some"), C("half", "More"), C("gibbous", "Most")], -1, true), F("The Moon appears to change shape depending on how much of its sunlit side we can see from Earth"), [["part", "some of it"]])
    ], ctPrd("Name the Moon", [
      ["All of the lit side faces us.", g5sRow("Clue", [C("fullmoon", "All lit")]), g5sRow("Answer", [C("fullmoon", "Full")]), "Which Moon is it?", "Full Moon", "New Moon", "Half Moon", "Lit side faces us."],
      ["None of the lit side faces us.", g5sRow("Clue", [C("newmoon", "None lit")]), g5sRow("Answer", [C("newmoon", "New")]), "Which Moon is it?", "New Moon", "Full Moon", "Half Moon", "Lit side away."],
      ["We see part of the lit side.", g5sRow("Clue", [C("half", "Part")]), g5sRow("Answer", [C("half", "Part of the Moon")]), "What do we see?", "Part of the lit side", "All of the lit side", "None of it", "Part."]
    ]), [
      ["Which Moon shows the whole lit side?", "Full Moon", "New Moon|ms", "Dark Moon|ms", "Full.", "OAK-MOM"],
      ["Which Moon hides the lit side?", "New Moon", "Full Moon|ms", "Bright Moon|ms", "New.", "OAK-MOM"],
      ["What do we call a Moon where only part of the lit side faces us?", "A partly lit Moon", "A full Moon|ms", "A new Moon|ms", "Part.", "OAK-MOM"],
      ["Is the new Moon really missing?", "No, its lit side faces away from us", "Yes, it disappears|oc", "Yes, clouds hide it|oc", "Still there.", "OAK-MOM"],
      ["At full Moon, which half is lit by the Sun?", "The side facing us", "The side facing away|ms", "No side|ms", "Facing us.", "OAK-MOM"],
      ["At new Moon, which half is lit by the Sun?", "The side facing away from us", "The side facing us|ms", "No side|ms", "Facing away.", "OAK-MOM"]
    ]),
    ctLv(8, "explain", "why-it-changes", [
      ctB("The Moon orbits Earth, so the angle between Sun, Moon and us changes.", g5sOrbit("Changing view", 3, true), F("The Moon appears to change shape depending on how much of its sunlit side we can see from Earth"), [["angle", "how things line up"]]),
      ctB("Half the Moon is always lit. What changes is how much of that half we see.", g5sRow("Always half", [C("half", "Half lit")]), F("Sunlight always lights half of the Moon, but how much of the lit side faces Earth changes"), [["lit", "lit by the Sun"]]),
      ctB("A model with a torch for the Sun and a ball for the Moon can show it.", g5sDay("Model", 0), F("Models can show what is really moving and how that changes the Moon's apparent shape"), [["model", "something used to describe what cannot be experienced directly"]])
    ], ctExp("Explain it", "Fill in the missing word.", [
      ["Why.", [["The Moon ... Earth", "orbits", "eats|ms", "hides|ms", "Orbits."], ["Sunlight lights ... of the Moon", "half", "none|ms", "all|ms", "Half."], ["How much lit side we see ...", "changes", "stays|ms", "stops|ms", "Changes."], ["So the Moon appears to change ...", "shape", "place|ms", "colour|ms", "Shape."]]],
      ["Model.", [["A torch can stand for the ...", "Sun", "Moon|ms", "Earth|ms", "Sun."], ["A ball can stand for the ...", "Moon", "Sun|ms", "star|ms", "Moon."], ["A model shows what is really ...", "moving", "hidden|ms", "wrong|ms", "Moving."], ["A model is used to describe what we cannot ... directly", "experience", "wear|ms", "eat|ms", "Experience."]]]
    ]), [
      ["What causes the Moon to look like it changes shape?", "We see different amounts of its lit side", "It really shrinks|fc", "Clouds cover it|fc", "Lit side.", "OAK-MOM"],
      ["What is always lit by the Sun?", "Half of the Moon", "All of the Moon|ns", "None of the Moon|ns", "Half.", "OAK-MOM"],
      ["What moves to change what we see?", "The Moon orbiting Earth", "The Sun orbiting Earth|ms", "Earth standing still|ms", "Orbit.", "OAK-MOM"],
      ["What could a torch represent in a model?", "The Sun", "The Moon|ms", "Earth|ms", "Sun.", "OAK-MOM"],
      ["What is a model for?", "To describe what we cannot experience directly", "To make the Moon move|wg", "To win a game|wg", "Model.", "OAK-MOM"],
      ["What is meant by apparent shape?", "How the shape seems to us", "A different real shape|ms", "A broken shape|ms", "Appears.", "OAK-MOM"]
    ]),
    ctLv(9, "order", "moon-steps", [
      ctB("Moonlight in order: the Sun shines, the Moon reflects, we see it.", tpChain(["Sun shines", "Moon reflects", "We see it"]), F("We see the Moon because sunlight hits it and reflects to Earth"), [["order", "one after another"]]),
      ctB("An orbit in order: the Moon sets off, travels round Earth, returns after about 28 days.", tpChain(["Moon sets off", "Goes round Earth", "Back after about 28 days"]), F("The Moon orbits Earth, taking about 28 days to complete one orbit"), [["return", "come back"]]),
      ctB("From full Moon to new Moon the lit side turns away from us.", tpChain(["Full Moon", "Less lit side seen", "New Moon"]), F("At a full Moon the lit side faces us; at a new Moon it does not"), [["turn", "move round"]])
    ], ctPrd("What comes next?", [
      ["Sunlight hits the Moon.", tpChain(["Sunlight hits", "?"]), tpChain(["Sunlight hits", "It reflects"]), "What happens next?", "It reflects to Earth", "The Moon makes light", "The Moon explodes", "Reflect."],
      ["The Moon is part way round its orbit.", tpChain(["Part way", "?"]), tpChain(["Part way", "Keeps orbiting"]), "What happens next?", "It keeps orbiting Earth", "It stops", "It leaves", "Orbits."],
      ["The lit side faces away.", tpChain(["Lit side away", "?"]), tpChain(["Lit side away", "New Moon"]), "What do we see?", "A new Moon", "A full Moon", "A brighter Moon", "New."]
    ]), [
      ["What comes first when we see the Moon?", "The Sun shines on it", "We see it|td", "It reflects|td", "First.", "OAK-HSM"],
      ["What comes last when we see the Moon?", "The light reaches our eyes", "The Sun shines|td", "The Moon makes light|td", "Last.", "OAK-HSM"],
      ["What comes after the Moon reflects light?", "It travels to Earth", "The Sun turns off|td", "The Moon makes light|td", "To Earth.", "OAK-HSM"],
      ["How long until the Moon is back at the start of its orbit?", "About 28 days", "About a day|ns", "About a year|ns", "28.", "OAK-MOM"],
      ["What do we see when the lit side faces us fully?", "A full Moon", "A new Moon|td", "No Moon|td", "Full.", "OAK-MOM"],
      ["What do we see when the lit side faces away?", "A new Moon", "A full Moon|td", "A bright Moon|td", "New.", "OAK-MOM"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says the Moon makes its own light. It reflects the Sun.", g5sRow("Reflect", [C("sun", "Sun"), C("moon", "Moon")], -1, true), F("The Moon does not produce its own light; it reflects light from the Sun"), [["mistake", "something wrong"]]),
      ctB("Someone says the Moon orbits the Sun only. It orbits Earth.", g5sOrbit("Moon orbit", 2, true), F("The Moon orbits Earth"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says a new Moon means the Moon is gone. It is just not lit towards us.", g5sRow("New", [C("newmoon", "New Moon")]), F("At a new Moon the side lit by the Sun does not face us"), [["gone", "not there"]])
    ], ctClm([
      ["Fix it: The Moon makes its own light.", "What is wrong?", "It reflects light from the Sun", "Nothing is wrong|fc", "It reflects starlight|oc", "Reflects.", "OAK-HSM"],
      ["Fix it: The Sun orbits Earth.", "What is wrong?", "Earth orbits the Sun", "Nothing is wrong|fc", "Earth orbits the Moon|oc", "Earth orbits.", "OAK-MOM"],
      ["Fix it: The Moon changes shape.", "What is wrong?", "It only appears to change shape", "Nothing is wrong|fc", "It changes colour|oc", "Appears.", "OAK-MOM"]
    ]), [
      ["The Moon takes a day to orbit Earth. What is wrong?", "It takes about 28 days", "Nothing is wrong|fc", "It takes a year|oc", "28 days.", "OAK-MOM"],
      ["The Moon only comes out at night. What is wrong?", "It does not only come out at night", "Nothing is wrong|fc", "It only comes out in winter|oc", "Not only.", "OAK-HSM"],
      ["The Moon is bigger than Earth. What is wrong?", "It is about a quarter of Earth's size", "Nothing is wrong|fc", "It is the same size|oc", "Smaller.", "OAK-SIZ"],
      ["The Moon is flat. What is wrong?", "It is approximately spherical", "Nothing is wrong|fc", "It is a cube|oc", "Sphere.", "OAK-SHP"],
      ["Clouds cause the new Moon. What is wrong?", "The lit side faces away from us", "Nothing is wrong|fc", "Rain does it|oc", "Faces away.", "OAK-MOM"],
      ["We see all sides of the Moon. What is wrong?", "The same side always faces Earth", "Nothing is wrong|fc", "We see none of it|oc", "Same side.", "OAK-MOM"]
    ]),
    ctLv(11, "calculate", "moon-sums", [
      ctB("Two orbits take about 28 + 28 = 56 days.", tpChain(["28 + 28", "= 56"]), F("The Moon takes about 28 days to orbit Earth. " + NOTE), [["twice", "two times"]]),
      ctB("Half of a 28 day orbit is 14 days.", tpChain(["28 / 2", "= 14"]), F("The Moon takes about 28 days to orbit Earth. " + NOTE), [["half", "divided by two"]]),
      ctB("If Earth is 4 units wide the Moon is 1 unit wide.", tpChain(["4 / 4", "= 1"]), F("The Moon is approximately one quarter of the size of Earth. " + NOTE), [["quarter", "one of four equal parts"]])
    ], ctPrd("Work it out", [
      ["The Moon orbits twice.", tpChain(["28", "+ 28", "?"]), tpChain(["28 + 28", "= 56"]), "About how many days?", "56", "0", "14", "28 plus 28."],
      ["Half an orbit.", tpChain(["28", "/ 2", "?"]), tpChain(["28 / 2", "= 14"]), "About how many days?", "14", "56", "26", "Half."],
      ["A model Earth is 4 cm wide. The Moon is a quarter.", tpChain(["4", "/ 4", "?"]), tpChain(["4 / 4", "= 1"]), "How wide is the Moon?", "1 cm", "16 cm", "4 cm", "A quarter."]
    ]), [
      ["The Moon orbits twice. About how many days?", "56", "14|cs", "0|cs", "28 + 28.", "OAK-MOM"],
      ["Half of a 28 day orbit is how many days?", "14", "56|cs", "26|cs", "28 / 2.", "OAK-MOM"],
      ["A model Earth is 4 cm wide. How wide is a quarter-size Moon?", "1 cm", "16 cm|cs", "4 cm|cs", "4 / 4.", "OAK-SIZ"],
      ["Three orbits of 28 days. About how many days?", "84", "31|cs", "25|cs", "28 x 3.", "OAK-MOM"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-MOM"],
      ["Roughly how long is one orbit of Earth by the Moon?", "About 28 days", "About 365 days|ns", "About 1 day|ns", "28.", "OAK-MOM"]
    ]),
    ctLv(12, "joined up", "moon-all-together", [
      ctB("The Moon is a rock ball that orbits Earth in about 28 days.", g5sOrbit("The Moon", 0, true), F("The Moon is a ball of rock that orbits Earth in about 28 days"), [["orbit", "travel around"]]),
      ctB("It shines because it reflects sunlight.", g5sRow("Reflects", [C("sun", "Sun"), C("moon", "Moon")], -1, true), F("We see the Moon because it reflects light from the Sun"), [["reflect", "bounce light"]]),
      ctB("It only appears to change shape because we see different amounts of its lit side.", g5sRow("Looks", [C("fullmoon", "Full"), C("half", "Part"), C("newmoon", "New")], -1, true), F("The Moon appears to change shape depending on how much of its sunlit side we can see from Earth"), [["appears", "seems"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Moon.", [["The Moon is a ball of ...", "rock", "gas|ms", "water|ms", "Rock."], ["It ... Earth", "orbits", "eats|ms", "leaves|ms", "Orbits."], ["It reflects light from the ...", "Sun", "Earth|ms", "clouds|ms", "Sun."], ["One orbit takes about ... days", "28", "7|ns", "365|ns", "28."]]],
      ["Looks.", [["At full Moon the lit side faces ...", "us", "away|ms", "down|ms", "Us."], ["At new Moon the lit side faces ...", "away", "us|ms", "down|ms", "Away."], ["The Moon does not really change ...", "shape", "place|ms", "size|ms", "Shape."], ["The same ... always faces Earth", "side", "cloud|ms", "star|ms", "Side."]]]
    ]), [
      ["What is the Moon?", "A dusty ball of rock orbiting Earth", "A star|ms", "A planet|ms", "Moon.", "OAK-HSM"],
      ["What lets us see the Moon at all?", "It reflects sunlight", "It makes light|oc", "It is a star|oc", "Reflects.", "OAK-HSM"],
      ["How long is one Moon orbit?", "About 28 days", "A day|ns", "A year|ns", "28.", "OAK-MOM"],
      ["What makes the Moon seem to alter its shape?", "We see different amounts of its lit side", "It shrinks|fc", "Clouds cover it|fc", "Lit side.", "OAK-MOM"],
      ["Which side of the Moon always faces Earth?", "The same side", "A different side|ms", "No side|ms", "Same.", "OAK-MOM"],
      ["Which is larger, Earth or the Moon?", "Earth", "The Moon|ms", "Same|ms", "Earth.", "OAK-SIZ"]
    ])
  ]);
})();
