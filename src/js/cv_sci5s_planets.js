// Science Year 5: The Sun and the planets (Oak National Academy, Earth, Sun and Moon). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/earth-sun-and-moon/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const P8 = [C("mercury", "Mercury"), C("venus", "Venus"), C("earth", "Earth"), C("mars", "Mars"), C("jupiter", "Jupiter"), C("saturn", "Saturn"), C("uranus", "Uranus"), C("neptune", "Neptune")];
  const SRC = [
    S("OAK-PLA", "The planets in our solar system (Year 5, non-statutory): the solar system is the Sun and all other objects in space travelling around it, such as planets; the Sun is a star at the centre of our solar system; there are eight planets in the solar system; the planets in order from the Sun are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune; planets can be researched using secondary sources of information", BASE + "the-planets-in-our-solar-system-non-statutory"),
    S("OAK-MOV", "The movement of the planets around the Sun (Year 5): the Sun is the centre of the solar system; Earth and the other planets orbit the Sun in an anticlockwise direction; different planets take different amounts of time to orbit the Sun depending on their distance from it; Earth takes 365 and a quarter days, or one year, to complete one orbit; a leap year adds an extra day to make up for the missing quarter days; planets are large objects made of rock or gas that orbit a star; misconception that Earth lies at the centre of the solar system", BASE + "the-movement-of-the-planets-around-the-sun"),
    S("OAK-SIZ", "The relative sizes of the Earth, Sun and Moon (Year 5, non-statutory): the Sun is the largest, then Earth, then the Moon; about 1 million Earths could fit into the Sun; the Moon is approximately one quarter of the size of Earth; we can find out about the size of objects in space by carrying out research", BASE + "the-relative-sizes-of-the-earth-sun-and-moon-non-statutory"),
    S("OAK-SHP", "The shape of objects in space (Year 5): throughout history people have disagreed about the shape of objects in space; the Earth, Sun and Moon are approximately spherical in shape; evidence is information that helps you decide if something is true", BASE + "the-shape-of-objects-in-space"),
    S("OAK-THE", "Scientific theories from the past (Year 5, non-statutory): in the geocentric model Earth is at the centre; Earth orbits the Sun; scientific enquiry can help scientists to make more accurate theories", BASE + "scientific-theories-from-the-past-non-statutory")
  ];

  g5Topic("sci5-planets", "space5", "Earth and space", "The Sun and the planets", SRC, [
    ctLv(1, "recognise", "solar-system-words", [
      ctB("The Sun is a star at the centre of our solar system.", g5sRow("Centre", [C("sun", "Sun", "star")]), F("The Sun is a star at the centre of our solar system"), [["star", "a ball of burning gas that makes light"], ["solar system", "the Sun and what orbits it"]]),
      ctB("The solar system is the Sun and the objects travelling around it, such as planets.", g5sRow("Solar system", [C("sun", "Sun"), C("earth", "Earth"), C("mars", "Mars")]), F("The solar system consists of the Sun and all other objects in space travelling around it, such as planets"), [["planet", "a large object of rock or gas that orbits a star"]]),
      ctB("To orbit means to travel around a star, planet or moon.", g5sOrbit("Orbit", 0, false), F("Orbit means travelling around a star, planet or moon"), [["orbit", "travel around"]])
    ], ctSort("Star or planet?", "Which group?", "Star", "Planet", [["The Sun", "paper", 0], ["Earth", "paper", 1], ["Mars", "paper", 1], ["Jupiter", "paper", 1], ["Saturn", "paper", 1], ["The Sun again", "paper", 0]]), [
      ["What is the Sun?", "A star", "A planet|ms", "A moon|ms", "Star.", "OAK-PLA"],
      ["What is at the centre of the solar system?", "The Sun", "Earth|ms", "The Moon|ms", "Sun.", "OAK-PLA"],
      ["What is a planet?", "A large object of rock or gas that orbits a star", "A ball of burning gas|ms", "A small star|ms", "Planet.", "OAK-MOV"],
      ["What does orbit mean?", "Travel around", "Stand still|ms", "Fall down|ms", "Orbit.", "OAK-MOV"],
      ["What is the solar system?", "The Sun and the planets that orbit it", "Only the planets|ms", "Only the Moon|ms", "Solar system.", "OAK-PLA"],
      ["Which of these is a planet?", "Earth", "The Sun|ms", "A star in the night sky|ms", "Earth.", "OAK-MOV"]
    ]),
    ctLv(2, "observe", "eight-in-order", [
      ctB("There are eight planets in the solar system.", g5sRow("Eight planets", P8), F("There are eight planets in the solar system"), [["eight", "one more than seven"]]),
      ctB("From the Sun the order is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.", g5sRow("In order", P8, 2), F("The planets in order from the Sun are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune"), [["Mercury", "closest to the Sun"], ["Neptune", "furthest from the Sun"]]),
      ctB("Earth is the third planet from the Sun.", g5sRow("Third", [C("mercury", "Mercury", "1"), C("venus", "Venus", "2"), C("earth", "Earth", "3")], 2), F("Earth is third in the order of planets from the Sun"), [["third", "number three"]])
    ], ctSort("Before or after Earth?", "Where in the order?", "Closer to the Sun than Earth", "Further from the Sun than Earth", [["Mercury", "paper", 0], ["Venus", "paper", 0], ["Mars", "paper", 1], ["Jupiter", "paper", 1], ["Saturn", "paper", 1], ["Neptune", "paper", 1]]), [
      ["How many planets are in the solar system?", "Eight", "Seven|ns", "Nine|ns", "Eight.", "OAK-PLA"],
      ["Which planet is closest to the Sun?", "Mercury", "Neptune|ms", "Mars|ms", "Mercury.", "OAK-PLA"],
      ["Which planet is furthest from the Sun?", "Neptune", "Mercury|ms", "Venus|ms", "Neptune.", "OAK-PLA"],
      ["Which planet comes after Earth?", "Mars", "Venus|ms", "Saturn|ms", "Mars.", "OAK-PLA"],
      ["Which planet comes before Earth?", "Venus", "Mars|ms", "Jupiter|ms", "Venus.", "OAK-PLA"],
      ["Which planet is between Jupiter and Uranus?", "Saturn", "Mars|ms", "Neptune|ms", "Saturn.", "OAK-PLA"]
    ]),
    ctLv(3, "apply", "which-goes-round-what", [
      ctB("The planets orbit the Sun. The Sun does not orbit Earth.", g5sOrbit("Orbit", 1, false), F("Earth and the other planets orbit the Sun"), [["orbit", "go around"]]),
      ctB("Earth is a planet, so Earth orbits the Sun.", g5sOrbit("Earth", 2, false), F("Earth and the other planets orbit the Sun"), [["Earth", "the planet we live on"]]),
      ctB("Earth is not at the centre of the solar system. The Sun is.", g5sRow("Centre", [C("sun", "Sun", "centre"), C("earth", "Earth", "orbits")], 0), F("The Sun is the centre of the solar system, not Earth"), [["centre", "the middle"]])
    ], ctExp("Goes round", "Fill in the missing word.", [
      ["Round the Sun.", [["Earth orbits the ...", "Sun", "Moon|ms", "star Mars|ms", "Sun."], ["Mars orbits the ...", "Sun", "Earth|ms", "Moon|ms", "Sun."], ["The Sun is at the ... of the solar system", "centre", "edge|ms", "bottom|ms", "Centre."], ["All the planets travel round the ...", "Sun", "Earth|ms", "Moon|ms", "Sun."]]],
      ["Not round Earth.", [["The planets do not orbit ...", "Earth", "the Sun|ms", "a star|ms", "Earth."], ["The Sun does not orbit ...", "Earth", "Mars|ms", "Jupiter|ms", "Earth."], ["Earth is a ...", "planet", "star|ms", "sun|ms", "Planet."], ["Planets travel in an ...", "orbit", "box|ms", "line|ms", "Orbit."]]]
    ]), [
      ["What does Earth orbit?", "The Sun", "The Moon|ms", "Mars|ms", "Sun.", "OAK-MOV"],
      ["What travels around the Sun?", "All the planets", "Only Earth|ms", "Only the Moon|ms", "All.", "OAK-MOV"],
      ["What is at the centre of the solar system?", "The Sun", "Earth|ms", "Jupiter|ms", "Sun.", "OAK-MOV"],
      ["Is Earth at the centre of the solar system?", "No", "Yes|oc", "Only at night|oc", "No.", "OAK-MOV"],
      ["Does the Sun orbit Earth?", "No, Earth orbits the Sun", "Yes|oc", "Yes, each day|oc", "No.", "OAK-THE"],
      ["Which way do the planets orbit the Sun?", "Anticlockwise", "Clockwise|ms", "Up and down|ms", "Anticlockwise.", "OAK-MOV"]
    ]),
    ctLv(4, "infer", "orbit-time", [
      ctB("Earth takes 365 and a quarter days to orbit the Sun once. That is one year.", g5sOrbit("One year", 3, false), F("Earth takes 365 and a quarter days, or one year, to complete one orbit of the Sun"), [["year", "one orbit of the Sun"]]),
      ctB("Planets further from the Sun take longer to orbit it.", g5sRow("Orbit time", [C("mercury", "Mercury", "shortest"), C("earth", "Earth"), C("neptune", "Neptune", "longest")]), F("Different planets take different amounts of time to orbit the Sun, depending on their distance from it"), [["distance", "how far away"]]),
      ctB("Orbit times from shortest to longest: Mercury, Earth, Mars, Saturn, Neptune.", g5sRow("Shortest to longest", [C("mercury", "Mercury"), C("earth", "Earth"), C("mars", "Mars"), C("saturn", "Saturn"), C("neptune", "Neptune")], -1, true), F("Order of orbit time, shortest first: Mercury, Earth, Mars, Saturn, Neptune"), [["shortest", "least time"]])
    ], ctPrd("Longer or shorter?", [
      ["Compare Mercury with Earth.", g5sRow("Mercury", [C("mercury", "Mercury", "close")]), g5sRow("Earth", [C("earth", "Earth", "further")]), "Which takes longer to orbit?", "Earth", "Mercury", "They are equal", "Further takes longer."],
      ["Compare Saturn with Mars.", g5sRow("Saturn", [C("saturn", "Saturn", "far")]), g5sRow("Mars", [C("mars", "Mars", "nearer")]), "Which takes longer to orbit?", "Saturn", "Mars", "They are equal", "Further takes longer."],
      ["Compare Neptune with Venus.", g5sRow("Neptune", [C("neptune", "Neptune", "furthest")]), g5sRow("Venus", [C("venus", "Venus", "close")]), "Which takes longer to orbit?", "Neptune", "Venus", "They are equal", "Furthest takes longest."]
    ]), [
      ["How long does Earth take to orbit the Sun?", "365 and a quarter days", "24 hours|ns", "28 days|ns", "One year.", "OAK-MOV"],
      ["What do we call one orbit of the Sun by Earth?", "A year", "A day|ms", "A month|ms", "Year.", "OAK-MOV"],
      ["Why do planets take different times to orbit?", "They are different distances from the Sun", "They are different colours|wg", "They have different names|wg", "Distance.", "OAK-MOV"],
      ["Which takes less time to orbit the Sun, Mercury or Neptune?", "Mercury", "Neptune|ms", "They are equal|ms", "Closer is quicker.", "OAK-MOV"],
      ["Which of Earth, Saturn and Mars takes longest to orbit?", "Saturn", "Earth|ms", "Mars|ms", "Saturn.", "OAK-MOV"],
      ["Which of Mercury, Earth and Neptune takes the shortest time?", "Mercury", "Earth|ms", "Neptune|ms", "Mercury.", "OAK-MOV"]
    ]),
    ctLv(5, "evidence", "check-claims", [
      ctB("Earth is a sphere. So are the Sun and the Moon, approximately.", g5sRow("Spheres", [C("sun", "Sun"), C("earth", "Earth"), C("moon", "Moon")]), F("The Earth, Sun and Moon are approximately spherical in shape"), [["sphere", "a ball shape"]]),
      ctB("Long ago many people thought Earth was at the centre. Scientists later showed Earth orbits the Sun.", g5sOrbit("Earth moves", 0, false), F("In the geocentric model Earth is at the centre; Earth orbits the Sun"), [["geocentric", "Earth at the centre"]]),
      ctB("Evidence is information that helps you decide if something is true.", g5sRow("Evidence", [C("planet", "Evidence")]), F("Evidence is information that helps you decide if something is true"), [["evidence", "facts that show if a claim is true"]])
    ], ctClm([
      ["Claim: Sam says the Sun goes around Earth.", "Is Sam right?", "No, Earth orbits the Sun", "Yes, it moves across the sky|oc", "Yes, at night|oc", "Earth orbits.", "OAK-THE"],
      ["Claim: Mia says the Sun is a planet.", "Is Mia right?", "No, the Sun is a star", "Yes, it is the biggest planet|oc", "Yes, it has no orbit|oc", "Star.", "OAK-PLA"],
      ["Claim: Raj says there are nine planets in the solar system.", "Is Raj right?", "No, there are eight", "Yes, nine|oc", "Yes, if you count the Moon|oc", "Eight.", "OAK-PLA"]
    ]), [
      ["Is the Sun a planet?", "No, it is a star", "Yes|oc", "Only in the day|oc", "Star.", "OAK-PLA"],
      ["Is Earth the centre of the solar system?", "No, the Sun is", "Yes|oc", "Yes, it is bigger|oc", "Sun.", "OAK-MOV"],
      ["What shape are Earth, Sun and Moon approximately?", "Spherical", "Flat|ms", "Square|ms", "Sphere.", "OAK-SHP"],
      ["What is the geocentric model?", "Earth at the centre", "The Sun at the centre|ms", "The Moon at the centre|ms", "Geocentric.", "OAK-THE"],
      ["What can scientific enquiry do to theories?", "Make them more accurate", "Make them wrong|ms", "Stop them changing|ms", "More accurate.", "OAK-THE"],
      ["What is evidence?", "Information that helps you decide if something is true", "A guess|ms", "A story|ms", "Evidence.", "OAK-SHP"]
    ]),
    ctLv(6, "compare", "sun-earth-moon-size", [
      ctB("The Sun is the largest of the three. Earth is next. The Moon is the smallest.", g5sRow("Size order", [C("moon", "Moon", "smallest"), C("earth", "Earth"), C("sun", "Sun", "largest")], -1, true), F("In size order, smallest first, the Moon, then Earth, then the Sun"), [["largest", "the biggest"]]),
      ctB("About 1 million Earths could fit into the Sun.", g5sRow("Fitting in", [C("sun", "Sun"), C("earth", "Earth", "1 million fit")]), F("About 1 million Earths could fit into the Sun"), [["million", "a thousand thousands"]]),
      ctB("The Moon is about one quarter of the size of Earth.", g5sRow("Moon and Earth", [C("earth", "Earth"), C("moon", "Moon", "about a quarter")]), F("The Moon is approximately one quarter of the size of Earth"), [["quarter", "one of four equal parts"]])
    ], ctSort("Bigger or smaller than Earth?", "Which group?", "Bigger than Earth", "Smaller than Earth", [["The Sun", "paper", 0], ["Jupiter", "paper", 0], ["The Moon", "paper", 1], ["Mercury", "paper", 1], ["Mars", "paper", 1], ["Saturn", "paper", 0]]), [
      ["Which is the largest of the Sun, Earth and Moon?", "The Sun", "Earth|ms", "The Moon|ms", "Sun.", "OAK-SIZ"],
      ["Which is the smallest of the Sun, Earth and Moon?", "The Moon", "Earth|ms", "The Sun|ms", "Moon.", "OAK-SIZ"],
      ["About how many Earths fit into the Sun?", "1 million", "Ten|ns", "10 thousand|ns", "A million.", "OAK-SIZ"],
      ["How big is the Moon compared with Earth?", "About one quarter of the size", "The same size|ns", "Twice the size|ns", "Quarter.", "OAK-SIZ"],
      ["Which order is smallest first?", "Moon, Earth, Sun", "Sun, Earth, Moon|td", "Earth, Moon, Sun|td", "Smallest first.", "OAK-SIZ"],
      ["How can we find out about the size of objects in space?", "By carrying out research", "By guessing|wg", "By walking there|wg", "Research.", "OAK-SIZ"]
    ]),
    ctLv(7, "classify", "sort-the-objects", [
      ctB("Stars make their own light. Planets orbit stars.", g5sRow("Star and planets", [C("sun", "Sun", "star"), C("earth", "Earth", "planet"), C("jupiter", "Jupiter", "planet")]), F("The Sun is a star; planets orbit a star"), [["star", "makes its own light"]]),
      ctB("A moon travels around a planet.", g5sRow("Moon", [C("earth", "Earth", "planet"), C("moon", "Moon", "orbits Earth")]), F("The Moon is an object that travels around planet Earth"), [["moon", "travels around a planet"]]),
      ctB("The Sun, Earth and Moon are three different kinds of object.", g5sRow("Three kinds", [C("sun", "Sun", "star"), C("earth", "Earth", "planet"), C("moon", "Moon", "moon")]), F("Earth is a rocky planet, the Sun a star and the Moon a satellite of Earth"), [["satellite", "an object that moves around a larger object"]])
    ], ctPrd("What kind of object?", [
      ["It is at the centre of the solar system.", g5sRow("Clue", [C("sun", "Centre")]), g5sRow("Answer", [C("sun", "Star")]), "What is it?", "A star", "A planet", "A moon", "Sun."],
      ["It orbits the Sun and we live on it.", g5sRow("Clue", [C("earth", "Home")]), g5sRow("Answer", [C("earth", "Planet")]), "What is it?", "A planet", "A star", "A moon", "Earth."],
      ["It travels around Earth.", g5sRow("Clue", [C("moon", "Orbits Earth")]), g5sRow("Answer", [C("moon", "Moon")]), "What is it?", "The Moon", "The Sun", "Mars", "Moon."]
    ]), [
      ["Which is a star?", "The Sun", "Earth|ms", "Mars|ms", "Sun.", "OAK-PLA"],
      ["Which travels around Earth?", "The Moon", "The Sun|ms", "Mars|ms", "Moon.", "OAK-MOV"],
      ["Which is a planet?", "Mars", "The Sun|ms", "The Moon|ms", "Mars.", "OAK-MOV"],
      ["What is the Moon, in one word?", "Satellite of Earth", "A planet|ms", "A star|ms", "Satellite.", "OAK-SHP"],
      ["Which two are planets?", "Earth and Saturn", "The Sun and Earth|ms", "The Moon and Mars|ms", "Planets.", "OAK-PLA"],
      ["Which object is made of rock or gas and orbits a star?", "A planet", "A moon|ms", "A comet|ms", "Planet.", "OAK-MOV"]
    ]),
    ctLv(8, "explain", "why-different-years", [
      ctB("A year is one orbit of the Sun. A planet far away has a long journey.", g5sOrbit("Long way", 1, false), F("Different planets take different amounts of time to orbit the Sun depending on their distance from it"), [["journey", "the way travelled"]]),
      ctB("Earth takes 365 and a quarter days, so we add an extra day every fourth year.", g5sRow("Leap year", [C("earth", "Earth", "365 and a quarter")]), F("A leap year is a year where we add an extra day to make up for the missing quarter days"), [["leap year", "a year with an extra day"]]),
      ctB("Four quarters of a day make one whole day.", tpChain(["4 quarters", "1 day"]), F("The missing quarter days add up to an extra day in a leap year"), [["quarter", "a fourth part"]])
    ], ctExp("Explain it", "Fill in the missing word.", [
      ["Years.", [["One year is one ... of the Sun", "orbit", "rotation|ms", "day|ms", "Orbit."], ["Distant planets take a ... time", "longer", "shorter|ms", "same|ms", "Longer."], ["Earth takes 365 and a ... days", "quarter", "half|ms", "third|ms", "Quarter."], ["In a leap year we add an extra ...", "day", "hour|ms", "month|ms", "Day."]]],
      ["Why.", [["Planets differ in their ... from the Sun", "distance", "colour|ms", "name|ms", "Distance."], ["Four quarter days make one whole ...", "day", "week|ms", "year|ms", "Day."], ["Mercury is close to the Sun so its year is ...", "short", "long|ms", "the same|ms", "Short."], ["Neptune is far from the Sun so its year is ...", "long", "short|ms", "the same|ms", "Long."]]]
    ]), [
      ["Why does Neptune take longer to orbit than Mercury?", "It is further from the Sun", "It is smaller|wg", "It is a different colour|wg", "Distance.", "OAK-MOV"],
      ["What is a leap year?", "A year with an extra day", "A year with one less day|ms", "A year with an extra month|ms", "Extra day.", "OAK-MOV"],
      ["Why do we have leap years?", "To make up for the missing quarter days", "Because the Moon says so|wg", "To make summer longer|wg", "Quarters.", "OAK-MOV"],
      ["How long is one orbit of the Sun by Earth?", "One year", "One day|ms", "One week|ms", "Year.", "OAK-MOV"],
      ["Which planet has the shortest year of Mercury, Earth and Mars?", "Mercury", "Earth|ms", "Mars|ms", "Mercury.", "OAK-MOV"],
      ["Which planet has the longest year of Earth, Mars and Neptune?", "Neptune", "Earth|ms", "Mars|ms", "Neptune.", "OAK-MOV"]
    ]),
    ctLv(9, "order", "put-in-order", [
      ctB("Order from the Sun: Mercury, Venus, Earth, Mars.", g5sRow("First four", [C("mercury", "Mercury"), C("venus", "Venus"), C("earth", "Earth"), C("mars", "Mars")], -1, true), F("The planets in order from the Sun are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune"), [["order", "one after another"]]),
      ctB("Then Jupiter, Saturn, Uranus and Neptune.", g5sRow("Last four", [C("jupiter", "Jupiter"), C("saturn", "Saturn"), C("uranus", "Uranus"), C("neptune", "Neptune")], -1, true), F("After Mars come Jupiter, Saturn, Uranus and Neptune"), [["last", "at the end"]]),
      ctB("Size order for three objects: Moon, Earth, Sun.", g5sRow("Smallest first", [C("moon", "Moon"), C("earth", "Earth"), C("sun", "Sun")], -1, true), F("In size order, smallest first, the Moon, Earth, the Sun"), [["smallest", "least big"]])
    ], ctPrd("What comes next?", [
      ["Mercury, Venus, Earth, ...", tpChain(["Earth", "?"]), tpChain(["Earth", "Mars"]), "Which planet comes next?", "Mars", "Jupiter", "Saturn", "After Earth."],
      ["Jupiter, Saturn, Uranus, ...", tpChain(["Uranus", "?"]), tpChain(["Uranus", "Neptune"]), "Which planet comes next?", "Neptune", "Mars", "Venus", "Furthest."],
      ["Moon, Earth, ...", tpChain(["Earth", "?"]), tpChain(["Earth", "Sun"]), "Which comes next by size?", "The Sun", "Mars", "The Moon", "Largest."]
    ]), [
      ["Which planet comes straight after Mars?", "Jupiter", "Venus|td", "Saturn|td", "Jupiter.", "OAK-PLA"],
      ["Which planet comes straight before Saturn?", "Jupiter", "Uranus|td", "Mars|td", "Jupiter.", "OAK-PLA"],
      ["Which planet comes straight after Venus?", "Earth", "Mercury|td", "Mars|td", "Earth.", "OAK-PLA"],
      ["Which planet is last in the order?", "Neptune", "Uranus|td", "Mercury|td", "Neptune.", "OAK-PLA"],
      ["Which is first when ordered smallest first?", "The Moon", "The Sun|td", "Earth|td", "Moon.", "OAK-SIZ"],
      ["Which is last when ordered smallest first?", "The Sun", "The Moon|td", "Earth|td", "Sun.", "OAK-SIZ"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says the Sun is a planet. It is a star.", g5sRow("Sun", [C("sun", "Star")]), F("The Sun is a star at the centre of our solar system"), [["mistake", "something wrong"]]),
      ctB("Someone says Earth is the centre of the solar system. The Sun is.", g5sOrbit("Centre", 2, false), F("The Sun is the centre of the solar system, not Earth"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says Mars is closest to the Sun. Mercury is.", g5sRow("Closest", [C("mercury", "Mercury", "closest")]), F("The planets in order from the Sun start with Mercury"), [["closest", "nearest"]])
    ], ctClm([
      ["Fix it: There are nine planets.", "What is wrong?", "There are eight planets", "Nothing is wrong|fc", "There are seven planets|oc", "Eight.", "OAK-PLA"],
      ["Fix it: The Sun orbits Earth.", "What is wrong?", "Earth orbits the Sun", "Nothing is wrong|fc", "Earth orbits the Moon|oc", "Earth orbits.", "OAK-THE"],
      ["Fix it: The Moon is bigger than Earth.", "What is wrong?", "The Moon is about a quarter of Earth's size", "Nothing is wrong|fc", "The Moon is the same size|oc", "Quarter.", "OAK-SIZ"]
    ]), [
      ["The Sun is the smallest of Sun, Earth and Moon. What is wrong?", "The Sun is the largest", "Nothing is wrong|fc", "The Sun is the middle size|oc", "Largest.", "OAK-SIZ"],
      ["Planets orbit in a straight line. What is wrong?", "Planets travel in orbits around the Sun", "Nothing is wrong|fc", "Planets do not move|oc", "Orbits.", "OAK-MOV"],
      ["Mercury takes the longest to orbit. What is wrong?", "Mercury takes the shortest time", "Nothing is wrong|fc", "Mercury takes the same as Neptune|oc", "Shortest.", "OAK-MOV"],
      ["Earth takes exactly 365 days. What is wrong?", "It takes 365 and a quarter days", "Nothing is wrong|fc", "It takes 366 days|oc", "Quarter.", "OAK-MOV"],
      ["The Earth is flat. What is wrong?", "Earth is approximately spherical", "Nothing is wrong|fc", "Earth is a cube|oc", "Sphere.", "OAK-SHP"],
      ["A million Earths fit into the Moon. What is wrong?", "About a million Earths fit into the Sun", "Nothing is wrong|fc", "Ten Earths fit into the Sun|oc", "Sun.", "OAK-SIZ"]
    ]),
    ctLv(11, "calculate", "count-the-planets", [
      ctB("Count planets. 8 planets and 3 named leaves 5 to name.", tpChain(["8 - 3", "= 5"]), F("There are eight planets in the solar system. " + NOTE), [["left", "what remains"]]),
      ctB("Four orbits at one extra quarter day each add up to 4 quarters, which is 1 day.", tpChain(["4 x 1/4", "= 1 day"]), F("Quarter days add up to an extra day in a leap year. " + NOTE), [["leap year", "a year with an extra day"]]),
      ctB("If Earth were 4 units wide the Moon would be 1 unit wide.", tpChain(["4 / 4", "= 1"]), F("The Moon is approximately one quarter of the size of Earth. " + NOTE), [["unit", "one measuring step"]])
    ], ctPrd("Work it out", [
      ["Eight planets and three are named.", tpChain(["8", "- 3", "?"]), tpChain(["8 - 3", "= 5"]), "How many are left to name?", "5", "11", "3", "8 minus 3."],
      ["A group has 4 inner and 4 outer planets.", tpChain(["4", "+ 4", "?"]), tpChain(["4 + 4", "= 8"]), "How many planets in all?", "8", "0", "16", "4 plus 4."],
      ["Earth is 4 units wide in a model. The Moon is a quarter of that.", tpChain(["4", "/ 4", "?"]), tpChain(["4 / 4", "= 1"]), "How wide is the Moon?", "1 unit", "16 units", "4 units", "4 divided by 4."]
    ]), [
      ["Eight planets and three are named. How many are left?", "5", "11|cs", "3|cs", "8 - 3.", "OAK-PLA"],
      ["Four inner and four outer planets. How many in all?", "8", "0|cs", "16|cs", "4 + 4.", "OAK-PLA"],
      ["Earth is 4 units wide. How wide is a Moon a quarter of that?", "1 unit", "16 units|cs", "4 units|cs", "4 / 4.", "OAK-SIZ"],
      ["Six planets are drawn. How many more make eight?", "2", "14|cs", "6|cs", "8 - 6.", "OAK-PLA"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-PLA"],
      ["How many planets are there?", "Eight", "Nine|ns", "Seven|ns", "Eight.", "OAK-PLA"]
    ]),
    ctLv(12, "joined up", "planets-all-together", [
      ctB("The Sun is a star at the centre. Eight planets orbit it.", g5sRow("Solar system", [C("sun", "Sun"), C("earth", "Earth"), C("jupiter", "Jupiter")]), F("The Sun is a star at the centre of our solar system and eight planets orbit it"), [["solar system", "the Sun and what orbits it"]]),
      ctB("Further planets take longer to orbit. Earth takes one year.", g5sOrbit("Year", 0, false), F("Different planets take different amounts of time to orbit the Sun; Earth takes 365 and a quarter days"), [["year", "one orbit"]]),
      ctB("Earth, Sun and Moon are spheres. The Sun is the largest.", g5sRow("Sizes", [C("moon", "Moon"), C("earth", "Earth"), C("sun", "Sun")], -1, true), F("The Earth, Sun and Moon are approximately spherical; the Sun is the largest"), [["sphere", "a ball shape"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Solar system.", [["The Sun is a ...", "star", "planet|ms", "moon|ms", "Star."], ["There are ... planets", "eight", "nine|ns", "seven|ns", "Eight."], ["Planets ... the Sun", "orbit", "eat|ms", "hide|ms", "Orbit."], ["The first planet from the Sun is ...", "Mercury", "Neptune|ms", "Earth|ms", "Mercury."]]],
      ["Facts.", [["Earth takes 365 and a quarter ... to orbit", "days", "hours|ms", "months|ms", "Days."], ["The ... is the largest of the three", "Sun", "Moon|ms", "Earth|ms", "Sun."], ["The Moon is about a ... of Earth's size", "quarter", "half|ms", "tenth|ms", "Quarter."], ["Earth is at the ... of the solar system? No, the Sun is", "centre", "edge|ms", "bottom|ms", "Centre."]]]
    ]), [
      ["Which object sits at the centre of the whole solar system?", "The Sun, a star", "Earth, a planet|ms", "The Moon|ms", "Sun.", "OAK-PLA"],
      ["How many planets orbit the Sun?", "Eight", "Nine|ns", "One|ns", "Eight.", "OAK-PLA"],
      ["Which planet is furthest from the Sun?", "Neptune", "Mercury|ms", "Earth|ms", "Neptune.", "OAK-PLA"],
      ["How long is Earth's year?", "365 and a quarter days", "24 hours|ns", "28 days|ns", "Year.", "OAK-MOV"],
      ["Why do some planets have longer years than others?", "They are further from the Sun", "They are heavier|wg", "They are older|wg", "Distance.", "OAK-MOV"],
      ["Which is smallest of Sun, Earth and Moon?", "The Moon", "The Sun|ms", "Earth|ms", "Moon.", "OAK-SIZ"]
    ])
  ]);
})();
