// Geography G9: Latitude, longitude, the Prime Meridian and the polar circles. 12 levels. Prefix gw.

function gwGlobeSVG(cap, n) {
  let s = tpBg(cap, "#dfe9f3", "#eef3ec");
  const cx = 130, cy = 124, r = 70;
  const T = function (x, y, t, sz, extra) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="middle" style="font-size:' + (sz || 10) + 'px;' + (extra || "") + '">' + t + "</text>"; };
  const TL = function (x, y, t, sz, extra) { return T(x, y, t, sz, "text-anchor:start;" + (extra || "")); };
  const chord = function (deg, col, w) {
    const y = cy - r * Math.sin(deg * Math.PI / 180), hw = r * Math.cos(deg * Math.PI / 180);
    return '<line x1="' + (cx - hw).toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (cx + hw).toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + col + '" stroke-width="' + w + '"/>';
  };
  const merid = function (deg, col, w) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (r * Math.sin(deg * Math.PI / 180)).toFixed(1) + '" ry="' + r + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"/>';
  };
  const ball = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#cfe3f3" stroke="' + INK + '" stroke-width="1.8"/>';
  let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + ball + "</g>";
  if (n === 0) {
    g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + [-60, -30, 0, 30, 60].map(function (d) { return chord(d, d === 0 ? "#c8432f" : "#2f5fd0", d === 0 ? 2.4 : 1.6); }).join("") + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + TL(222, 100, "Latitude", 13) + TL(222, 118, "Lines go across", 10) + TL(222, 134, "North or south", 10) + TL(222, 148, "of the Equator", 10) + "</g>";
  } else if (n === 1) {
    g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + [30, 60, 90].map(function (d) { return merid(d, "#17856b", 1.6); }).join("") + '<line x1="' + cx + '" y1="' + (cy - r) + '" x2="' + cx + '" y2="' + (cy + r) + '" stroke="#c8432f" stroke-width="2.4"/></g>';
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + TL(222, 100, "Longitude", 13) + TL(222, 118, "Lines go pole to pole", 10) + TL(222, 134, "East or west of", 10) + TL(222, 148, "the Prime Meridian", 10) + "</g>";
  } else if (n === 2) {
    const L = [[66.5, "Arctic Circle"], [23.5, "Tropic of Cancer"], [0, "Equator"], [-23.5, "Tropic of Capricorn"], [-66.5, "Antarctic Circle"]];
    g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + L.map(function (a) { return chord(a[0], a[0] === 0 ? "#c8432f" : "#2f5fd0", a[0] === 0 ? 2.4 : 1.8); }).join("") + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + L.map(function (a) { const y = cy - r * Math.sin(a[0] * Math.PI / 180); return TL(214, y + 4, a[1], 10); }).join("") + "</g>";
  } else if (n === 3) {
    g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + [30, 60, 90].map(function (d) { return merid(d, "#17856b", 1.2); }).join("") + '<line x1="' + cx + '" y1="' + (cy - r) + '" x2="' + cx + '" y2="' + (cy + r) + '" stroke="#c8432f" stroke-width="3"/>' + T(cx - 36, cy, "West", 11) + T(cx + 36, cy, "East", 11) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + TL(222, 100, "Prime Meridian", 13) + TL(222, 118, "0 degrees longitude", 10) + TL(222, 134, "Passes through", 10) + TL(222, 148, "Greenwich, London", 10) + "</g>";
  } else {
    g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + ball + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + chord(66.5, "#2f5fd0", 2) + chord(-66.5, "#2f5fd0", 2) + chord(0, "#c8432f", 2) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + TL(214, 70, "Polar circle", 11) + TL(214, 86, "Arctic Circle: about 66.5", 10) + TL(214, 100, "degrees north", 10) + TL(214, 170, "Antarctic Circle: about", 10) + TL(214, 184, "66.5 degrees south", 10) + "</g>";
  }
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-LOC", text: "National Curriculum in England, geography, key stage 2 locational knowledge: pupils understand the position and significance of lines of latitude and longitude, the Equator, the two hemispheres, the Tropics of Cancer and Capricorn, the Arctic and Antarctic Circles, the Prime/Greenwich Meridian and time zones (checked 23 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" },
    { id: "OAK-LL", text: "Oak National Academy key stage 3, Latitude and longitude: lines of latitude are horizontal circles on Earth, measured in degrees north or south of the Equator; lines of longitude are vertical circles, measured in degrees east or west of the Greenwich Meridian; coordinates locate places around the world (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/latitude-and-longitude" },
    { id: "OAK-FIVE5", text: "Oak National Academy, Day and night and Contrasting climates: the five major lines of latitude from north to south are the Arctic Circle, the Tropic of Cancer, the Equator, the Tropic of Capricorn and the Antarctic Circle; lines of longitude are imaginary lines showing position east or west of the Prime Meridian, measured in degrees (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/day-and-night" },
    { id: "OAK-TZ", text: "Oak National Academy, Longitude and time zones (Year 6): the Prime Meridian is the line of longitude at 0 degrees from which others are measured east and west; Greenwich Mean Time is the time at that line; time zones east of it are UTC plus and those west are UTC minus; a common misconception is that UTC and GMT are the same (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/longitude-and-time-zones" },
    { id: "OAK-ARC", text: "Oak National Academy, The North Pole and the Arctic (Year 2): the Arctic Circle is an imagined circle around the North Pole that surrounds the Arctic and is the most northerly major line of latitude; the Arctic summer has almost continuous daylight and the winter almost continuous darkness; midnight sun is 24 consecutive hours of sunlight; a misconception is that the Arctic is just at the North Pole (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-north-pole-and-the-arctic" },
    { id: "OAK-ANT", text: "Oak National Academy, The South Pole and the Antarctic (Year 2): the Antarctic Circle is an imagined circle around the South Pole that surrounds Antarctica; Antarctica is surrounded by the Southern Ocean and is the coldest and windiest continent on Earth (checked 23 Dec 2026).", url: "https://thenational.academy/teachers/programmes/geography-primary-ks1/units/cold-places-what-is-it-like-at-the-north-and-south-poles/lessons/the-south-pole-and-the-antarctic" },
    { id: "OAK-POLES", text: "Oak National Academy, Locating the North and South Poles (Year 2): the North Pole is in the Arctic Ocean and the South Pole is in the frozen continent of Antarctica; the Antarctic is colder because of its land mass with high mountains and the Arctic is warmer because much of it is ocean (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks1/units/cold-places-what-is-it-like-at-the-north-and-south-poles/lessons/locating-the-north-and-south-poles" },
    { id: "OAK-ARC9", text: "Oak National Academy key stage 3, Countries in the Arctic: the Arctic is an ocean surrounded by land; the Arctic Circle is an imaginary line at latitude 66 degrees 33 minutes north, marking the boundary of the Arctic region (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/countries-in-the-arctic" },
    { id: "RMG-PM", text: "Royal Museums Greenwich, What is the Prime Meridian and why is it in Greenwich: from pole to pole the Prime Meridian covers 20,000 km; it is marked by a metal line in the Royal Observatory courtyard; after weeks of discussion at the 1884 conference delegates voted to make the Greenwich Meridian the world's Prime Meridian; delegates also recommended a global time zone system based on Greenwich Mean Time; the internationally agreed meridian today (the IERS Reference Meridian) passes 102.5 m east of the historic line, so a phone on the historic line will not show exactly zero (checked 23 Dec 2026).", url: "https://www.rmg.co.uk/stories/topics/what-prime-meridian-and-why-it-greenwich" },
    { id: "RMG-DISC", text: "Royal Museums Greenwich, Prime Meridian Greenwich: any north-south line can be a meridian; a prime meridian is the one chosen as zero degrees longitude, the line from which all places east and west are measured; the Royal Observatory, founded in 1675, is at longitude 0 where east meets west; the Prime Meridian was defined in 1884 by the Airy Transit Circle telescope, built by Sir George Airy in 1850; the Ordnance Survey used the meridian as zero degrees from 1801 (checked 23 Dec 2026).", url: "https://www.rmg.co.uk/discover/explore/prime-meridian-greenwich" },
    { id: "UMN-TROP", text: "University of Minnesota open textbook, High and low pressure: the Tropic of Cancer is 23.5 degrees north of the Equator and the Tropic of Capricorn is 23.5 degrees south (checked 23 Dec 2026, secondary source).", url: "https://open.lib.umn.edu/classroompartners/chapter/high-and-low-pressure/" },
    { id: "NG-EQ", text: "National Geographic Education, Equator: the distance around the Equator is 40,075 kilometres (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/equator" },
    { id: "OU-ARC", text: "Open University OpenLearn, The frozen planet (secondary for this stop): the Arctic Circle is at latitude 66.6 degrees north; the Shetland Islands lie about 700 km south of the Arctic Circle at the same latitude as parts of Arctic Greenland yet are not Arctic, so latitude alone does not define the Arctic (checked 23 Dec 2026).", url: "https://www.open.edu/openlearn/nature-environment/environmental-studies/the-frozen-planet/content-section-6" },
    { id: "HIST-MER", text: "History.co.uk, How Greenwich became the world's zero point (secondary): in October 1884, 41 delegates from 25 nations met in Washington, D.C. and backed Greenwich by 22 votes to one (checked 23 Dec 2026).", url: "https://www.history.co.uk/articles/how-greenwich-became-the-worlds-zero-point" },
    { id: "SCH-LL", text: "Scholastic geography background knowledge (secondary): longitude is measured from 0 degrees at the Prime Meridian to 180 degrees at the International Date Line; the Prime Meridian passes through Greenwich, London, and joins the North and South Poles (checked 23 Dec 2026).", url: "https://shop.scholastic.co.uk/resources/285026/asset_derivatives/2728246" },
    { id: "ALF-LL", text: "Alford Primary School Year 5 locational knowledge (secondary): lines of longitude are not the same distance apart; they meet at the poles and are furthest apart at the Equator (checked 23 Dec 2026).", url: "https://alfordprimary.co.uk/wp-content/uploads/2024/06/Y5-Locational-Knowledge-Mapwork.pdf" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-latlong", subject: "social", geo: true, year: 4, strand: "Geography: latitude, longitude and the Prime Meridian", title: "Latitude, longitude and the Prime Meridian", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "lat-and-long", [
        { say: "Geographers draw imaginary lines on the globe. They help us say exactly where a place is.", svg: gwGlobeSVG("Lines on a globe", 0), fact: "Pupils learn the position and significance of lines of latitude and longitude (National Curriculum).", words: [["imaginary", "not real, only drawn on maps and globes"]] },
        { say: "Lines of latitude go across the globe. They are horizontal circles. We measure them in degrees north or south of the Equator.", svg: gwGlobeSVG("Latitude", 0), predict: P("Which way do lines of latitude run?", ["Across, horizontally", "Up and down, pole to pole"], 0, "Across."), fact: "Lines of latitude are horizontal circles, measured in degrees north or south of the Equator (Oak National Academy).", words: [["latitude", "how far north or south of the Equator a place is"]] },
        { say: "Lines of longitude go from pole to pole. They are vertical circles. We measure them in degrees east or west of the Greenwich Meridian.", svg: gwGlobeSVG("Longitude", 1), predict: P("Which way do lines of longitude run?", ["Pole to pole, vertically", "Across, horizontally"], 0, "Pole to pole."), fact: "Lines of longitude are vertical circles, measured in degrees east or west of the Greenwich Meridian (Oak National Academy).", words: [["longitude", "how far east or west of the Prime Meridian a place is"]] },
        { say: "Put the two together and you get coordinates. They can locate any place in the world.", svg: tpCards("Coordinates", [["Latitude", "North or south"], ["Longitude", "East or west"]], ["#2f5fd0", "#17856b"]), fact: "We can use coordinates to locate places around the world (Oak National Academy).", words: [["coordinates", "numbers that give a place's exact position"]] }
      ], { engine: "explain", cfg: { title: "Latitude and longitude", hint: "Across or up and down?", cases: [
        { story: "Latitude and longitude: which is which?", slots: [
          SL("Lines of latitude run...", "across the globe", [["from pole to pole", "word-guess"], ["only on land", "word-guess"]], "Across."),
          SL("Lines of longitude run...", "from pole to pole", [["across the globe", "word-guess"], ["only at the Equator", "word-guess"]], "Pole to pole."),
          SL("Latitude is measured north or south of the...", "Equator", [["Prime Meridian", "place-swap"], ["North Pole only", "place-swap"]], "Equator."),
          SL("Longitude is measured east or west of the...", "Prime Meridian", [["Equator", "place-swap"], ["Tropic of Cancer", "place-swap"]], "Prime Meridian.")] },
        { story: "Latitude and longitude: what are the lines for?", slots: [
          SL("The lines are...", "imaginary", [["painted on the sea", "false-certainty"], ["made of rope", "false-certainty"]], "Imaginary."),
          SL("They are measured in...", "degrees", [["litres", "word-guess"], ["kilograms", "word-guess"]], "Degrees."),
          SL("Together they give...", "coordinates", [["a river name", "word-guess"], ["a postcode only", "word-guess"]], "Coordinates."),
          SL("Coordinates can locate...", "any place in the world", [["only cities", "false-certainty"], ["only islands", "false-certainty"]], "Any place.")] }
      ] } }, [
        Q("Which lines run across the globe horizontally?", "Lines of latitude", [["Lines of longitude", "word-guess"], ["Lines of rivers", "word-guess"]], "Latitude.", "OAK-LL"),
        Q("Which lines run from pole to pole?", "Lines of longitude", [["Lines of latitude", "word-guess"], ["Lines of coastline", "word-guess"]], "Longitude.", "OAK-LL"),
        Q("Latitude is measured north or south of what?", "The Equator", [["The Prime Meridian", "place-swap"], ["The North Pole", "place-swap"]], "Equator.", "OAK-LL"),
        Q("Longitude is measured east or west of what?", "The Greenwich Meridian", [["The Equator", "place-swap"], ["The Arctic Circle", "place-swap"]], "Greenwich Meridian.", "OAK-LL"),
        Q("What can coordinates do?", "Locate places around the world", [["Make a map bigger", "word-guess"], ["Change the weather", "word-guess"]], "Locate places.", "OAK-LL"),
        Q("What does imaginary mean?", "Not real, only drawn on maps and globes", [["Very long", "word-guess"], ["Very cold", "word-guess"]], "Not real.", "OAK-LL", true)
      ]),
      lv(2, "observe", "five-lines", [
        { say: "There are five main lines of latitude. In order from north to south they are the Arctic Circle, the Tropic of Cancer, the Equator, the Tropic of Capricorn and the Antarctic Circle.", svg: gwGlobeSVG("Five main lines", 2), fact: "The five major lines of latitude, north to south: Arctic Circle, Cancer, Equator, Capricorn, Antarctic Circle (Oak National Academy).", words: [["Tropic of Cancer", "a line of latitude north of the Equator"]] },
        { say: "The Equator is at 0 degrees. The tropics are about 23.5 degrees north and south.", svg: gwGlobeSVG("Equator and tropics", 2), predict: P("How far from the Equator are the tropics?", ["About 23.5 degrees", "About 90 degrees", "About 5 degrees"], 0, "About 23.5."), fact: "Cancer is 23.5 degrees north and Capricorn 23.5 degrees south of the Equator (University of Minnesota, secondary).", words: [["degree", "a unit for measuring position and angle"]] },
        { say: "The Arctic Circle is the most northerly of the main lines. The Antarctic Circle is its southern partner.", svg: gwGlobeSVG("Polar circles", 4), fact: "The Arctic Circle is the most northerly major line of latitude (Oak National Academy).", words: [["Arctic Circle", "the most northerly major line of latitude"]] },
        { say: "Each line stays the same distance from the Equator all the way round. That is why they are called parallels.", svg: gwGlobeSVG("Parallel lines", 0), fact: "Lines of latitude are horizontal circles (Oak National Academy).", words: [["parallel", "always the same distance apart"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "North or south?", hint: "Which side of the Equator?",
        bins: [{ id: "n", label: "North of the Equator" }, { id: "s", label: "South of the Equator" }],
        items: [{ id: "a", label: "Arctic Circle", icon: "ruler", bin: "n" }, { id: "b", label: "Tropic of Cancer", icon: "ruler", bin: "n" }, { id: "c", label: "Tropic of Capricorn", icon: "pen", bin: "s" }, { id: "d", label: "Antarctic Circle", icon: "pen", bin: "s" }, { id: "e", label: "North Pole", icon: "block", bin: "n" }, { id: "f", label: "South Pole", icon: "block", bin: "s" }] }, SORTCFG) }, [
        Q("Which main line of latitude is the most northerly?", "The Arctic Circle", [["The Tropic of Cancer", "place-swap"], ["The Equator", "place-swap"]], "Arctic Circle.", "OAK-FIVE5"),
        Q("Which main line comes right after the Tropic of Cancer, going south?", "The Equator", [["The Antarctic Circle", "place-swap"], ["The Tropic of Capricorn", "place-swap"]], "Equator.", "OAK-FIVE5"),
        Q("How many main lines of latitude are named in the lessons?", "Five", [["Three", "number-swap"], ["Nine", "number-swap"]], "Five.", "OAK-FIVE5"),
        Q("Which line is the most southerly of the five?", "The Antarctic Circle", [["The Tropic of Capricorn", "place-swap"], ["The Arctic Circle", "place-swap"]], "Antarctic Circle.", "OAK-FIVE5"),
        Q("About how many degrees from the Equator are the tropics?", "23.5", [["66.5", "number-swap"], ["90", "number-swap"]], "23.5.", "UMN-TROP"),
        Q("What does parallel mean?", "Always the same distance apart", [["Meeting at a point", "word-guess"], ["Crossing at an angle", "word-guess"]], "Same distance apart.", "OAK-LL", true)
      ]),
      lv(3, "infer", "prime-meridian", [
        { say: "Any north-south line can be a meridian. A prime meridian is the one chosen as zero degrees longitude.", svg: gwGlobeSVG("A meridian", 1), fact: "Any north-south line can be a meridian; a prime meridian is chosen as zero degrees longitude (Royal Museums Greenwich).", words: [["meridian", "a line of longitude running north to south"]] },
        { say: "Today the Prime Meridian passes through Greenwich in London. It is marked by a metal line in the Royal Observatory courtyard.", svg: gwGlobeSVG("The Prime Meridian", 3), predict: P("Which London place is on the Prime Meridian?", ["Greenwich", "Wembley", "Windsor"], 0, "Greenwich."), fact: "The Prime Meridian is marked by a metal line fixed into the Royal Observatory courtyard (Royal Museums Greenwich).", words: [["Greenwich", "the place in London where the Prime Meridian passes"]] },
        { say: "It divides the world into the Eastern and Western hemispheres. East of the line is east and west of it is west.", svg: gwGlobeSVG("East and west", 3), predict: P("What does the Prime Meridian divide?", ["East from west", "North from south"], 0, "East from west."), fact: "The Prime Meridian divides the Earth into the Eastern and Western Hemispheres (Scholastic, secondary).", words: [["hemisphere", "half of the Earth"]] },
        { say: "It is not a line of latitude. It runs from the North Pole to the South Pole, 20,000 km pole to pole.", svg: tpChain(["North Pole", "20,000 km", "South Pole"]), fact: "From pole to pole the Prime Meridian covers 20,000 km (Royal Museums Greenwich).", words: [["pole", "the very north or very south point of Earth"]] }
      ], { engine: "explain", cfg: { title: "The Prime Meridian", hint: "Zero degrees longitude.", cases: [
        { story: "Prime Meridian: what is it?", slots: [
          SL("It is at...", "0 degrees longitude", [["0 degrees latitude", "word-guess"], ["90 degrees longitude", "number-swap"]], "0 degrees."),
          SL("It passes through...", "Greenwich", [["Cairo", "place-swap"], ["Sydney", "place-swap"]], "Greenwich."),
          SL("It runs from pole to...", "pole", [["coast to coast", "word-guess"], ["peak to peak", "word-guess"]], "Pole."),
          SL("It divides the world into east and...", "west", [["north", "word-guess"], ["south", "word-guess"]], "West.")] },
        { story: "Prime Meridian: how do we mark it?", slots: [
          SL("At Greenwich it is marked by a...", "metal line", [["wooden fence", "material-guess"], ["rope", "material-guess"]], "Metal line."),
          SL("The line is in the Royal...", "Observatory courtyard", [["Opera House", "place-swap"], ["Castle moat", "place-swap"]], "Observatory."),
          SL("A prime meridian is chosen as...", "zero", [["the highest", "false-certainty"], ["the longest", "false-certainty"]], "Zero."),
          SL("Any north-south line can be a...", "meridian", [["parallel", "word-guess"], ["tropic", "word-guess"]], "Meridian.")] }
      ] } }, [
        Q("What longitude is the Prime Meridian?", "0 degrees", [["90 degrees", "number-swap"], ["180 degrees", "number-swap"]], "0 degrees.", "RMG-DISC"),
        Q("In which London place does the Prime Meridian pass?", "Greenwich", [["Westminster", "place-swap"], ["Wimbledon", "place-swap"]], "Greenwich.", "RMG-DISC"),
        Q("What does the Prime Meridian divide?", "The Eastern and Western Hemispheres", [["The Northern and Southern Hemispheres", "place-swap"], ["The land and the sea", "place-swap"]], "East and west.", "SCH-LL"),
        Q("How long is the Prime Meridian from pole to pole?", "20,000 km", [["2,000 km", "number-swap"], ["200,000 km", "number-swap"]], "20,000 km.", "RMG-PM"),
        Q("What marks the Prime Meridian at Greenwich?", "A metal line in a courtyard", [["A river", "material-guess"], ["A tall tower", "material-guess"]], "Metal line.", "RMG-PM"),
        Q("What does hemisphere mean?", "Half of the Earth", [["A fifth of the Earth", "word-guess"], ["A line round the Earth", "word-guess"]], "Half.", "SCH-LL", true)
      ]),
      lv(4, "evidence", "check-line-claims", [
        { say: "Claim one: the Prime Meridian is a line of latitude. It is a line of longitude. Longitude runs vertically.", svg: gwGlobeSVG("Longitude, not latitude", 3), fact: "Lines of longitude are vertical circles measured east or west of the Greenwich Meridian (Oak National Academy).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: lines of longitude stay the same distance apart. They meet at the poles and are furthest apart at the Equator.", svg: gwGlobeSVG("Meeting at the poles", 1), fact: "Lines of longitude meet at the poles and are furthest apart at the Equator (Alford Primary, secondary).", words: [["pole", "the very north or very south point of Earth"]] },
        { say: "Claim three: the Arctic is just the North Pole. It is a whole region. The Arctic Circle surrounds it.", svg: gwGlobeSVG("A region, not a point", 4), fact: "Oak lists 'the Arctic is just at the North Pole' as a misconception; the Arctic Circle surrounds the Arctic (Oak National Academy).", words: [["region", "a large area"]] },
        { say: "Claim four: lines of latitude are real lines on the ground. They are imaginary. We draw them on globes and maps.", svg: tpCards("Real or drawn?", [["Prime Meridian", "A metal line marks it"], ["Latitude lines", "Imaginary"]], ["#c8432f", "#2f5fd0"]), fact: "The Arctic Circle is an imagined circle (Oak National Academy); the Prime Meridian has a metal marker at Greenwich (Royal Museums Greenwich).", words: [["marker", "a sign that shows a place"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Latitude and longitude: Bea says the Prime Meridian is a line of latitude.", "Is Bea right?", "No, it is a line of longitude", [["Yes, it runs across", "overclaim"], ["Yes, it is the Equator", "overclaim"]], "Longitude.", "OAK-LL"),
        CL("Latitude and longitude: Cai says lines of longitude stay the same distance apart everywhere.", "Is Cai right?", "No, they meet at the poles", [["Yes, always the same", "overclaim"], ["Yes, they never meet", "overclaim"]], "They meet at the poles.", "ALF-LL"),
        CL("Latitude and longitude: Dee says the Arctic is only the North Pole.", "Is Dee right?", "No, the Arctic is a whole region", [["Yes, only that one point", "overclaim"], ["Yes, and it is in Asia", "overclaim"]], "Whole region.", "OAK-ARC")
      ] } }, [
        Q("Is the Prime Meridian a line of latitude?", "No, a line of longitude", [["Yes", "false-certainty"], ["Yes, the Equator", "false-certainty"]], "Longitude.", "OAK-LL"),
        Q("Where do lines of longitude meet?", "At the poles", [["At the Equator", "place-swap"], ["Nowhere", "place-swap"]], "Poles.", "ALF-LL"),
        Q("Where are lines of longitude furthest apart?", "At the Equator", [["At the poles", "place-swap"], ["At Greenwich only", "place-swap"]], "Equator.", "ALF-LL"),
        Q("Is the Arctic just the North Pole?", "No, it is a whole region", [["Yes", "false-certainty"], ["Yes, and nothing else", "false-certainty"]], "A region.", "OAK-ARC"),
        Q("Are lines of latitude real lines on the ground?", "No, they are imaginary", [["Yes, painted lines", "false-certainty"], ["Yes, all of them", "false-certainty"]], "Imaginary.", "OAK-ARC"),
        Q("What does claim mean?", "A statement that something is true", [["A kind of map", "word-guess"], ["A very old line", "word-guess"]], "Statement.", "OAK-LL", true)
      ]),
      lv(5, "explain", "why-greenwich", [
        { say: "For a long time different countries used different meridians. Royal Museums Greenwich keeps old maps that show this.", svg: tpCards("Many zero lines", [["Before", "Many meridians"], ["After", "One agreed"]], ["#c8761f", "#17856b"]), fact: "For centuries people have chosen different meridians to be their prime meridian (Royal Museums Greenwich).", words: [["agreed", "decided together by people"]] },
        { say: "The Royal Observatory at Greenwich was founded in 1675. Its star tables helped sailors find where they were.", svg: tpChain(["1675", "Royal Observatory founded", "Sailors use its tables"]), predict: P("When was the Royal Observatory founded?", ["1675", "1975", "1275"], 0, "1675."), fact: "The Royal Observatory was founded in 1675 (Royal Museums Greenwich).", words: [["observatory", "a building for studying the stars"]] },
        { say: "In 1884 a conference in Washington, D.C. met to choose one prime meridian. After weeks of discussion the delegates voted for Greenwich.", svg: tpChain(["1884 conference", "Weeks of talks", "Vote for Greenwich"]), predict: P("Where did delegates choose the Prime Meridian?", ["Greenwich", "Paris", "Washington"], 0, "Greenwich."), fact: "After weeks of discussion at the 1884 conference delegates voted for the Greenwich Meridian (Royal Museums Greenwich).", words: [["delegate", "a person sent to speak and vote for others"]] },
        { say: "The Airy Transit Circle telescope defined the line. It was built in 1850 by Sir George Airy. The Ordnance Survey had used it as zero since 1801.", svg: tpChain(["1801", "Ordnance Survey zero", "1884 world zero"]), fact: "The Airy Transit Circle was built in 1850; the Ordnance Survey used the meridian as zero from 1801 (Royal Museums Greenwich).", words: [["telescope", "a tool for looking at distant things"]] },
        { say: "One secondary source says 41 delegates from 25 nations took part and backed Greenwich by 22 votes to one.", svg: tpCards("The vote", [["Delegates", "41"], ["Nations", "25"], ["Votes", "22 to 1"]], ["#2f5fd0", "#17856b", "#c8432f"]), fact: "41 delegates from 25 nations backed Greenwich by 22 votes to one (History.co.uk, secondary).", words: [["vote", "a choice made by counting hands or ballots"]] }
      ], { engine: "explain", cfg: { title: "Why Greenwich?", hint: "A vote in 1884.", cases: [
        { story: "Prime Meridian: how did Greenwich get chosen?", slots: [
          SL("The Observatory was founded in...", "1675", [["1884", "number-swap"], ["1801", "number-swap"]], "1675."),
          SL("The world conference was in...", "1884", [["1675", "number-swap"], ["1950", "number-swap"]], "1884."),
          SL("It was held in...", "Washington, D.C.", [["Paris", "place-swap"], ["Rome", "place-swap"]], "Washington."),
          SL("Delegates...", "voted for Greenwich", [["tossed a coin", "word-guess"], ["picked Paris at once", "word-guess"]], "Voted.")] },
        { story: "Prime Meridian: what defined the line?", slots: [
          SL("The line is defined by the Airy Transit...", "Circle telescope", [["Bridge tower", "word-guess"], ["Fountain", "word-guess"]], "Circle telescope."),
          SL("It was built by Sir George...", "Airy", [["Newton", "person-swap"], ["Hooke", "person-swap"]], "Airy."),
          SL("It was built in...", "1850", [["1750", "number-swap"], ["1950", "number-swap"]], "1850."),
          SL("The Ordnance Survey used the line as zero from...", "1801", [["1675", "number-swap"], ["1884", "number-swap"]], "1801.")] }
      ] } }, [
        Q("When was the Royal Observatory at Greenwich founded?", "1675", [["1884", "number-swap"], ["1801", "number-swap"]], "1675.", "RMG-DISC"),
        Q("In which year did delegates choose the world's Prime Meridian?", "1884", [["1675", "number-swap"], ["1850", "number-swap"]], "1884.", "RMG-PM"),
        Q("In which city did the 1884 conference meet?", "Washington, D.C.", [["London", "place-swap"], ["Paris", "place-swap"]], "Washington.", "HIST-MER"),
        Q("What did the delegates do about Greenwich?", "Voted to make it the Prime Meridian", [["Refused to choose", "false-certainty"], ["Chose Paris", "false-certainty"]], "Voted.", "RMG-PM"),
        Q("When did the Ordnance Survey begin using the meridian as zero?", "1801", [["1884", "number-swap"], ["1675", "number-swap"]], "1801.", "RMG-DISC"),
        Q("What is a delegate?", "A person sent to speak and vote for others", [["A type of telescope", "word-guess"], ["A line on a map", "word-guess"]], "Speaks and votes.", "HIST-MER", true)
      ]),
      lv(6, "compare", "arctic-and-antarctic", [
        { say: "The Arctic Circle is an imagined circle around the North Pole. The Antarctic Circle is an imagined circle around the South Pole.", svg: gwGlobeSVG("Two polar circles", 4), fact: "The Arctic Circle surrounds the North Pole area; the Antarctic Circle surrounds Antarctica (Oak National Academy).", words: [["Antarctic Circle", "an imagined circle around the South Pole"]] },
        { say: "The Arctic is an ocean surrounded by land. Antarctica is land surrounded by an ocean.", svg: tpCards("Opposite shapes", [["Arctic", "Ocean with land round it"], ["Antarctica", "Land with ocean round it"]], ["#2f5fd0", "#8a4a9e"]), predict: P("Which is an ocean surrounded by land?", ["The Arctic", "Antarctica"], 0, "The Arctic."), fact: "The Arctic is an ocean surrounded by land (Oak); Antarctica is surrounded by the Southern Ocean (Oak National Academy).", words: [["ocean", "a very large sea"]] },
        { say: "The North Pole is in the Arctic Ocean. The South Pole is on the frozen continent of Antarctica.", svg: tpCards("The poles", [["North Pole", "In the Arctic Ocean"], ["South Pole", "On Antarctica"]], ["#2f5fd0", "#8a4a9e"]), fact: "The North Pole is in the Arctic Ocean and the South Pole in the frozen continent of Antarctica (Oak National Academy).", words: [["continent", "one of the seven huge land areas"]] },
        { say: "Antarctica is the coldest and windiest continent on Earth. The Arctic is warmer because much of it is ocean.", svg: tpChain(["Antarctica: land and mountains", "Coldest", "Arctic: much ocean, warmer"]), fact: "Antarctica is the coldest and windiest continent; the Arctic is warmer because much is ocean (Oak National Academy).", words: [["coldest", "with the lowest temperatures"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Arctic or Antarctic?", hint: "Which pole?",
        bins: [{ id: "a", label: "Arctic" }, { id: "n", label: "Antarctic" }],
        items: [{ id: "a1", label: "An ocean surrounded by land", icon: "waves", bin: "a" }, { id: "a2", label: "The North Pole", icon: "block", bin: "a" }, { id: "a3", label: "Warmer because much is ocean", icon: "waves", bin: "a" }, { id: "n1", label: "A frozen continent", icon: "block", bin: "n" }, { id: "n2", label: "The South Pole", icon: "block", bin: "n" }, { id: "n3", label: "Surrounded by the Southern Ocean", icon: "waves", bin: "n" }] }, SORTCFG) }, [
        Q("Which pole is in the Arctic Ocean?", "The North Pole", [["The South Pole", "place-swap"], ["Both poles", "place-swap"]], "North Pole.", "OAK-POLES"),
        Q("Which pole is on a frozen continent?", "The South Pole", [["The North Pole", "place-swap"], ["Neither", "place-swap"]], "South Pole.", "OAK-POLES"),
        Q("What surrounds Antarctica?", "The Southern Ocean", [["The Arctic Ocean", "place-swap"], ["The Pacific only", "place-swap"]], "Southern Ocean.", "OAK-ANT"),
        Q("Which is the coldest and windiest continent?", "Antarctica", [["Europe", "place-swap"], ["Africa", "place-swap"]], "Antarctica.", "OAK-ANT"),
        Q("Why is the Arctic warmer than Antarctica?", "Much of it is ocean", [["It is closer to the Equator by far", "false-certainty"], ["It has no ice", "false-certainty"]], "Ocean.", "OAK-POLES"),
        Q("What does coldest mean?", "With the lowest temperatures", [["With the most wind", "word-guess"], ["With the most snow", "word-guess"]], "Lowest temperatures.", "OAK-ANT", true)
      ]),
      lv(7, "calculate", "latlong-sums", [
        { say: "The Arctic Circle is at about 66.5 degrees north. The North Pole is at 90. So the pole is 90 minus 66.5 which is 23.5 degrees further north.", svg: tpBars("Degrees north of the Equator", [["Equator", 0, "#c8432f"], ["Tropic", 23.5, "#17856b"], ["Arctic Circle", 66.5, "#2f5fd0"], ["Pole", 90, "#8a4a9e"]], 90, "°"), predict: P("What is 90 minus 66.5?", ["23.5", "24.5", "33.5"], 0, "23.5."), fact: "Arctic Circle: latitude 66 degrees 33 minutes north, about 66.5 (Oak National Academy; Open University gives 66.6).", words: [["about", "close to but not exact"]] },
        { say: "The tropic is 23.5 degrees from the Equator. Add 23.5 and 66.5 and you get 90. The two numbers fit together.", svg: tpChain(["23.5", "+ 66.5", "= 90"]), predict: P("What is 23.5 plus 66.5?", ["90", "89", "100"], 0, "90."), fact: "Our sum: about 23.5 for the tropics (University of Minnesota) plus about 66.5 for the polar circle gives 90, the pole.", words: [["sum", "the answer to adding"]] },
        { say: "The Prime Meridian runs 20,000 km from pole to pole. Halfway is 20,000 divided by 2, which is 10,000 km.", svg: tpChain(["20,000 km", "divide by 2", "10,000 km"]), predict: P("What is 20,000 divided by 2?", ["10,000", "1,000", "40,000"], 0, "10,000."), fact: "From pole to pole the Prime Meridian covers 20,000 km (Royal Museums Greenwich).", words: [["halfway", "in the middle"]] },
        { say: "Two pole-to-pole lines make a full circle round the Earth. 20,000 plus 20,000 is 40,000 km. The Equator is 40,075 km. They are close.", svg: tpCards("A circle round Earth", [["Pole to pole x 2", "40,000 km"], ["Equator", "40,075 km"]], ["#2f5fd0", "#c8432f"]), fact: "Our sum gives 40,000 km; the distance around the Equator is 40,075 km (National Geographic Education).", words: [["circle", "a round shape with no corners"]] }
      ], { engine: "predict", cfg: { title: "Globe sums", beats: [
        { say: "How far is the North Pole beyond the Arctic Circle in degrees?", svg: tpChain(["90 - 66.5", "?"]), reveal: tpChain(["90 - 66.5", "23.5 degrees"]), predict: P("How many degrees?", ["23.5", "24.5", "33.5"], 0, "23.5.") },
        { say: "What is half the Prime Meridian's pole-to-pole distance?", svg: tpChain(["20,000 / 2", "?"]), reveal: tpChain(["20,000 / 2", "10,000 km"]), predict: P("How many km?", ["10,000", "1,000", "40,000"], 0, "10,000.") },
        { say: "How much longer is the Equator than 40,000 km?", svg: tpChain(["40,075 - 40,000", "?"]), reveal: tpChain(["40,075 - 40,000", "75 km"]), predict: P("How many km?", ["75", "175", "750"], 0, "75.") }
      ] } }, [
        Q("What is 90 minus 66.5?", "23.5", [["24.5", "calc-slip"], ["33.5", "calc-slip"]], "23.5.", "OAK-ARC9"),
        Q("What is 23.5 plus 66.5?", "90", [["89", "calc-slip"], ["100", "calc-slip"]], "90.", "UMN-TROP"),
        Q("What is half of 20,000 km?", "10,000 km", [["1,000 km", "calc-slip"], ["40,000 km", "calc-slip"]], "10,000.", "RMG-PM"),
        Q("What is 20,000 plus 20,000?", "40,000", [["30,000", "calc-slip"], ["400,000", "calc-slip"]], "40,000.", "RMG-PM"),
        Q("What is 40,075 minus 40,000?", "75", [["175", "calc-slip"], ["750", "calc-slip"]], "75.", "NG-EQ"),
        Q("What does halfway mean?", "In the middle", [["At the end", "word-guess"], ["At the start", "word-guess"]], "Middle.", "RMG-PM", true)
      ]),
      lv(8, "interpret", "polar-daylight", [
        { say: "Near the poles the day length changes a lot with the seasons. The Arctic summer has almost continuous daylight.", svg: gwGlobeSVG("Arctic summer", 4), fact: "The Arctic summer has almost continuous daylight and the winter almost continuous darkness (Oak National Academy).", words: [["continuous", "going on without a break"]] },
        { say: "Midnight sun means 24 hours in a row of sunlight, in the Arctic or Antarctic summer.", svg: tpChain(["Summer", "24 hours of sunlight", "Midnight sun"]), predict: P("What is midnight sun?", ["24 hours in a row of sunlight", "The Moon at noon"], 0, "24 hours of sunlight."), fact: "Midnight sun is the 24 consecutive hours of sunlight during the Arctic or Antarctic summer (Oak National Academy).", words: [["midnight sun", "24 hours in a row of sunlight"]] },
        { say: "In the winter the Arctic has almost continuous darkness. The year there is very different from the year at the Equator.", svg: tpCards("Two seasons", [["Summer", "Light almost all day"], ["Winter", "Dark almost all day"]], ["#f0b429", "#2f5fd0"]), fact: "The Arctic winter has almost continuous darkness (Oak National Academy).", words: [["season", "one of the four parts of the year"]] },
        { say: "Polar bears live within the Arctic Circle. They emerge in the summer to hunt seals from the ice.", svg: tpChain(["Arctic summer", "Polar bears emerge", "Hunt seals from the ice"]), fact: "Polar bears live within the Arctic Circle and hunt seals from the ice in summer (Oak National Academy).", words: [["hunt", "to chase an animal for food"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Arctic summer or winter?", hint: "Think of the light.",
        bins: [{ id: "s", label: "Arctic summer" }, { id: "w", label: "Arctic winter" }],
        items: [{ id: "a", label: "Almost continuous daylight", icon: "paper", bin: "s" }, { id: "b", label: "Midnight sun", icon: "paper", bin: "s" }, { id: "c", label: "Almost continuous darkness", icon: "pen", bin: "w" }, { id: "d", label: "A long dark season", icon: "pen", bin: "w" }, { id: "e", label: "Polar bears hunt seals from the ice", icon: "waves", bin: "s" }] }, SORTCFG) }, [
        Q("What does the Arctic summer have almost continuously?", "Daylight", [["Darkness", "word-guess"], ["Rain", "word-guess"]], "Daylight.", "OAK-ARC"),
        Q("What does the Arctic winter have almost continuously?", "Darkness", [["Daylight", "word-guess"], ["Sunshine", "word-guess"]], "Darkness.", "OAK-ARC"),
        Q("What is midnight sun?", "24 hours in a row of sunlight", [["A sunrise at midnight each day all year", "false-certainty"], ["A full Moon", "word-guess"]], "24 hours.", "OAK-ARC"),
        Q("Which season has midnight sun in the Arctic?", "Summer", [["Winter", "time-direction"], ["Autumn only", "time-direction"]], "Summer.", "OAK-ARC"),
        Q("Which animal lives within the Arctic Circle?", "The polar bear", [["The penguin", "place-swap"], ["The lion", "place-swap"]], "Polar bear.", "OAK-ARC"),
        Q("What does continuous mean?", "Going on without a break", [["Stopping and starting", "word-guess"], ["Very bright", "word-guess"]], "No break.", "OAK-ARC", true)
      ]),
      lv(9, "distinguish", "why-latlong-sources-differ", [
        { say: "Oak gives the Arctic Circle as 66 degrees 33 minutes north. The Open University gives 66.6 degrees north. They are the same place written two ways.", svg: tpCards("Arctic Circle", [["Oak", "66 deg 33 min N"], ["Open University", "66.6 deg N"]], ["#2f5fd0", "#c8761f"]), fact: "Oak: 66 degrees 33 minutes north; Open University: 66.6 degrees north (Oak National Academy; Open University, secondary).", words: [["minute", "one sixtieth of a degree of position"]] },
        { say: "Our sums use about 66.5 because 33 minutes is a bit more than half a degree. Rounding makes the numbers easy to add.", svg: tpChain(["66 deg 33 min", "round to about 66.5", "Easy to add"]), predict: P("Do 66.6 and 66.5 describe nearly the same place?", ["Yes, nearly", "No, they are far apart"], 0, "Nearly the same."), fact: "Different sources round the Arctic Circle's latitude differently (Oak National Academy; Open University).", words: [["round", "to change a number to a simpler close one"]] },
        { say: "Even the Prime Meridian has two versions. The historic line at Greenwich and today's agreed line differ. The agreed one is 102.5 m to the east.", svg: tpCards("Two lines", [["Historic line", "Metal line"], ["Agreed line today", "102.5 m east"]], ["#c8432f", "#17856b"]), fact: "The IERS Reference Meridian passes 102.5 m east of the historic Prime Meridian (Royal Museums Greenwich).", words: [["historic", "from the past and important"]] },
        { say: "So a phone standing on the Greenwich line will not show exactly zero. Phones use the agreed line.", svg: tpChain(["Stand on the metal line", "Phone reads near zero", "Not exactly zero"]), predict: P("What does a phone on the historic line show?", ["Not exactly zero", "Exactly zero"], 0, "Not exactly zero."), fact: "A phone on the historic Prime Meridian will not show exactly zero degrees longitude (Royal Museums Greenwich).", words: [["satellite", "a machine that circles Earth and sends signals"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Latitude and longitude: Eli says Oak and the Open University disagree about the Arctic Circle.", "Is Eli right?", "No, they write the same place in two ways", [["Yes, one is a different circle", "overclaim"], ["Yes, one is wrong by a long way", "overclaim"]], "Same place.", "OU-ARC"),
        CL("Latitude and longitude: Fay says a phone on the Greenwich line must show exactly zero.", "Is Fay right?", "No, phones use the agreed line, 102.5 m east", [["Yes, always exactly zero", "overclaim"], ["Yes, but only at night", "overclaim"]], "Not exactly zero.", "RMG-PM"),
        CL("Latitude and longitude: Gus says the Arctic Circle alone defines the Arctic.", "Is Gus right?", "No, the Shetland Islands sit at similar latitudes but are not Arctic", [["Yes, it is the only rule", "overclaim"], ["Yes, and Shetland is Arctic", "overclaim"]], "Latitude alone is not enough.", "OU-ARC")
      ] } }, [
        Q("How does Oak give the Arctic Circle's latitude?", "66 degrees 33 minutes north", [["33 degrees 66 minutes north", "number-swap"], ["90 degrees north", "number-swap"]], "66 degrees 33 minutes.", "OAK-ARC9"),
        Q("How does the Open University give it?", "66.6 degrees north", [["23.5 degrees north", "number-swap"], ["6.66 degrees north", "number-swap"]], "66.6.", "OU-ARC"),
        Q("How far east of the historic line is the agreed meridian?", "102.5 m", [["1,025 m", "number-swap"], ["10.25 m", "number-swap"]], "102.5 m.", "RMG-PM"),
        Q("Will a phone on the historic Greenwich line show exactly zero?", "No", [["Yes", "false-certainty"], ["Only in daylight", "false-certainty"]], "No.", "RMG-PM"),
        Q("Why do sources show slightly different numbers for the same line?", "They write or round them differently", [["One of them made up the place", "overclaim"], ["The Earth is flat", "overclaim"]], "Different writing.", "OU-ARC"),
        Q("What does historic mean?", "From the past and important", [["Very hot", "word-guess"], ["Very new", "word-guess"]], "Past and important.", "RMG-PM", true)
      ]),
      lv(10, "imagine", "journey-by-lines", [
        { say: "Imagine standing at the Royal Observatory, Greenwich. You put one foot each side of the metal line.", svg: gwGlobeSVG("At Greenwich", 3), fact: "At the Royal Observatory visitors walk either side of the Prime Meridian line (Royal Museums Greenwich).", words: [["observatory", "a building for studying the stars"]] },
        { say: "One foot is in the Eastern Hemisphere. One foot is in the Western Hemisphere. You stand where east meets west.", svg: gwGlobeSVG("East meets west", 3), predict: P("Where do your two feet stand?", ["East and west hemispheres", "North and south hemispheres"], 0, "East and west."), fact: "The Royal Observatory is at longitude 0 where east meets west (Royal Museums Greenwich).", words: [["Eastern Hemisphere", "the half of the Earth east of the Prime Meridian"]] },
        { say: "Now imagine flying north in summer to the Arctic Circle. Beyond it the Sun can shine for a whole day.", svg: gwGlobeSVG("Into the Arctic", 4), fact: "Midnight sun is 24 consecutive hours of sunlight in the Arctic summer (Oak National Academy).", words: [["beyond", "further than"]] },
        { say: "Fly south to the Antarctic Circle. You reach Antarctica, the coldest and windiest continent, with the Southern Ocean round it.", svg: gwGlobeSVG("Into the Antarctic", 4), fact: "Antarctica is surrounded by the Southern Ocean and is the coldest and windiest continent (Oak National Academy).", words: [["Southern Ocean", "the ocean round Antarctica"]] }
      ], { engine: "explain", cfg: { title: "A journey by lines", hint: "Follow the lines.", cases: [
        { story: "Globe journey: where are you?", slots: [
          SL("At Greenwich you stand on the...", "Prime Meridian", [["Equator", "place-swap"], ["Arctic Circle", "place-swap"]], "Prime Meridian."),
          SL("Your feet are in the east and...", "west", [["north", "word-guess"], ["south", "word-guess"]], "West."),
          SL("North in summer you may meet the...", "midnight sun", [["tropical rain", "word-guess"], ["desert heat", "word-guess"]], "Midnight sun."),
          SL("South of all is...", "Antarctica", [["Europe", "place-swap"], ["Asia", "place-swap"]], "Antarctica.")] },
        { story: "Globe journey: what do you find?", slots: [
          SL("The Arctic summer has almost...", "continuous daylight", [["continuous darkness", "time-direction"], ["no light", "time-direction"]], "Daylight."),
          SL("The Arctic winter has almost...", "continuous darkness", [["continuous daylight", "time-direction"], ["no seasons", "time-direction"]], "Darkness."),
          SL("The ocean round Antarctica is the...", "Southern Ocean", [["Arctic Ocean", "place-swap"], ["North Sea", "place-swap"]], "Southern Ocean."),
          SL("Antarctica is the coldest and...", "windiest continent", [["driest desert city", "word-guess"], ["hottest island", "word-guess"]], "Windiest.")] }
      ] } }, [
        Q("Where does the Prime Meridian line pass in London?", "The Royal Observatory, Greenwich", [["The Tower of London", "place-swap"], ["Buckingham Palace", "place-swap"]], "Royal Observatory.", "RMG-DISC"),
        Q("Which two hemispheres meet at the Prime Meridian?", "Eastern and Western", [["Northern and Southern", "place-swap"], ["Tropical and polar", "place-swap"]], "East and west.", "SCH-LL"),
        Q("What can happen north of the Arctic Circle in summer?", "Midnight sun", [["Eternal darkness", "time-direction"], ["Tropical rain", "word-guess"]], "Midnight sun.", "OAK-ARC"),
        Q("On the journey south, which ocean lies round the frozen continent?", "Southern Ocean", [["Arctic Ocean", "place-swap"], ["Indian Ocean only", "place-swap"]], "Southern Ocean.", "OAK-ANT"),
        Q("Which polar region is a continent surrounded by ocean?", "Antarctica", [["The Arctic", "place-swap"], ["Greenland", "place-swap"]], "Antarctica.", "OAK-ANT"),
        Q("What does beyond mean?", "Further than", [["Closer than", "word-guess"], ["Exactly at", "word-guess"]], "Further.", "OAK-ARC", true)
      ]),
      lv(11, "connect", "lines-and-time", [
        { say: "Lines of longitude connect to time. Greenwich Mean Time is the time at the Prime Meridian.", svg: tpChain(["Prime Meridian", "0 degrees", "Greenwich Mean Time"]), fact: "Greenwich Mean Time is the time at the zero line of longitude, the Prime Meridian (Oak National Academy).", words: [["Greenwich Mean Time", "the time at the Prime Meridian"]] },
        { say: "Places east of the line are ahead and places west are behind. East is UTC plus. West is UTC minus.", svg: tpCards("East and west", [["East of the line", "UTC plus"], ["West of the line", "UTC minus"]], ["#17856b", "#2f5fd0"]), predict: P("Places east of the Prime Meridian are...", ["UTC plus", "UTC minus"], 0, "UTC plus."), fact: "Time zones east of the Prime Meridian are UTC plus; those west are UTC minus (Oak National Academy).", words: [["UTC", "the world time standard measured from the Prime Meridian"]] },
        { say: "In 1884 the conference also recommended a world time zone system based on Greenwich Mean Time.", svg: tpChain(["1884 conference", "Greenwich zero", "Time zones follow"]), fact: "The 1884 conference recommended a global time zone system based on Greenwich Mean Time (Royal Museums Greenwich).", words: [["time zone", "an area that keeps the same clock time"]] },
        { say: "Oak warns about a misconception. UTC and GMT are not the same. We will look at time zones in the next stop.", svg: tpCards("Two names", [["GMT", "The time at Greenwich"], ["UTC", "The world standard"]], ["#c8761f", "#2f5fd0"]), fact: "A common misconception is that UTC and GMT are the same (Oak National Academy).", words: [["misconception", "an idea that is wrong"]] }
      ], { engine: "explain", cfg: { title: "Lines and time", hint: "Time starts at zero.", cases: [
        { story: "Longitude and time: how do they join?", slots: [
          SL("GMT is the time at the...", "Prime Meridian", [["Equator", "place-swap"], ["North Pole", "place-swap"]], "Prime Meridian."),
          SL("East of the line is UTC...", "plus", [["minus", "time-direction"], ["zero", "time-direction"]], "Plus."),
          SL("West of the line is UTC...", "minus", [["plus", "time-direction"], ["zero", "time-direction"]], "Minus."),
          SL("The time zones were recommended in...", "1884", [["1675", "number-swap"], ["1950", "number-swap"]], "1884.")] },
        { story: "Latitude and longitude: how do they join?", slots: [
          SL("Latitude measures north or south of the...", "Equator", [["Prime Meridian", "place-swap"], ["Arctic Circle", "place-swap"]], "Equator."),
          SL("Longitude measures east or west of the...", "Prime Meridian", [["Equator", "place-swap"], ["South Pole", "place-swap"]], "Prime Meridian."),
          SL("Both are measured in...", "degrees", [["litres", "word-guess"], ["metres only", "word-guess"]], "Degrees."),
          SL("Together they give a place's...", "coordinates", [["weather", "word-guess"], ["language", "word-guess"]], "Coordinates.")] }
      ] } }, [
        Q("Greenwich Mean Time is the time at what?", "The Prime Meridian", [["The Equator", "place-swap"], ["The Arctic Circle", "place-swap"]], "Prime Meridian.", "OAK-TZ"),
        Q("Time zones east of the Prime Meridian are what?", "UTC plus", [["UTC minus", "time-direction"], ["Exactly UTC", "time-direction"]], "Plus.", "OAK-TZ"),
        Q("Time zones west of the Prime Meridian are what?", "UTC minus", [["UTC plus", "time-direction"], ["Exactly GMT", "time-direction"]], "Minus.", "OAK-TZ"),
        Q("What did the 1884 conference recommend about time?", "A world time zone system based on Greenwich Mean Time", [["That clocks be stopped", "false-certainty"], ["That every town keep its own time", "false-certainty"]], "Zones from GMT.", "RMG-PM"),
        Q("Are UTC and GMT exactly the same?", "No, Oak lists that as a misconception", [["Yes, always", "false-certainty"], ["Yes, in Greenwich", "false-certainty"]], "No.", "OAK-TZ"),
        Q("What does time zone mean?", "An area that keeps the same clock time", [["A kind of clock", "word-guess"], ["A season", "word-guess"]], "Same clock time.", "RMG-PM", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-measured", [
        { say: "Some facts are fixed meanings. Latitude measures north or south of the Equator. Longitude measures east or west of the Prime Meridian.", svg: tpCards("Fixed meanings", [["Latitude", "North or south"], ["Longitude", "East or west"]], ["#2f5fd0", "#17856b"]), fact: "Latitude is measured north or south of the Equator; longitude east or west of the Greenwich Meridian (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are agreed. People voted in 1884 that Greenwich would be zero degrees longitude.", svg: tpChain(["1884 vote", "Greenwich", "Zero degrees"]), fact: "After weeks of discussion the 1884 delegates voted for the Greenwich Meridian (Royal Museums Greenwich).", words: [["agreed", "decided together by people"]] },
        { say: "Some facts are measured. The Prime Meridian is 20,000 km pole to pole. The Arctic Circle is about 66.5 degrees north.", svg: tpCards("Measured", [["Pole to pole", "20,000 km"], ["Arctic Circle", "About 66.5 N"]], ["#c8432f", "#2f5fd0"]), fact: "20,000 km pole to pole (Royal Museums Greenwich); Arctic Circle about 66.5 north (Oak; Open University).", words: [["measured", "found by using a tool"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, agreed or measured?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "oth", label: "Agreed or measured" }],
        items: [{ id: "a", label: "Latitude is measured north or south of the Equator", icon: "paper", bin: "fix" }, { id: "b", label: "Longitude lines run from pole to pole", icon: "paper", bin: "fix" }, { id: "c", label: "Greenwich was chosen as zero in 1884", icon: "pen", bin: "oth" }, { id: "d", label: "The Prime Meridian is 20,000 km long", icon: "ruler", bin: "oth" }, { id: "e", label: "The Arctic Circle is about 66.5 degrees north", icon: "ruler", bin: "oth" }, { id: "f", label: "The agreed meridian is 102.5 m east of the old line", icon: "ruler", bin: "oth" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "Latitude is measured north or south of the Equator", [["Greenwich was chosen by a vote", "false-certainty"], ["The Arctic Circle is about 66.5 degrees north", "false-certainty"]], "Fixed meaning.", "OAK-LL"),
        Q("Which of these was agreed by people?", "Greenwich as zero longitude", [["The meaning of latitude", "false-certainty"], ["Which way longitude runs", "false-certainty"]], "Agreed.", "RMG-PM"),
        Q("Which of these is a measurement?", "The Prime Meridian is 20,000 km pole to pole", [["Longitude runs vertically", "false-certainty"], ["A meridian is a north-south line", "false-certainty"]], "Measured.", "RMG-PM"),
        Q("Why are some numbers rounded in this stop?", "To make sums easier, while staying close", [["Because they are secret", "overclaim"], ["Because the lines move every day", "overclaim"]], "Easier sums.", "OU-ARC"),
        Q("Which one can be written two ways, such as degrees and minutes or decimals?", "The Arctic Circle's latitude", [["The meaning of longitude", "false-certainty"], ["The word hemisphere", "false-certainty"]], "Written two ways.", "OU-ARC"),
        Q("What does fixed mean?", "Not changing", [["Broken", "word-guess"], ["Very old", "word-guess"]], "Not changing.", "OAK-LL", true)
      ])
    ]
  });
})();
