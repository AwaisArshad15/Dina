// Geography G2: The Equator, hemispheres and tropics. 12 levels. Prefix ge.

function geGlobeSVG(cap, n, focus) {
  const cx = 200, cy = 120, r = 68;
  let s = tpBg(cap, "#e4eef4", "#eef3ec");
  const chord = function (lat, col, w, dash) {
    const off = r * Math.sin(lat * Math.PI / 180), hw = Math.sqrt(r * r - off * off), y = cy - off;
    return '<path d="M' + (cx - hw).toFixed(1) + " " + y.toFixed(1) + "Q" + cx + " " + (y + 7).toFixed(1) + " " + (cx + hw).toFixed(1) + " " + y.toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="5 4"' : "") + "/>";
  };
  let g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#cfe5f4" stroke="' + INK + '" stroke-width="2.4"/>';
  if (n >= 2) g += '<path d="M' + (cx - r) + " " + cy + "A" + r + " " + r + " 0 0 1 " + (cx + r) + " " + cy + 'Z" fill="#9cc7ec" opacity=".65"/><path d="M' + (cx - r) + " " + cy + "A" + r + " " + r + " 0 0 0 " + (cx + r) + " " + cy + 'Z" fill="#f2c98b" opacity=".65"/>';
  g += chord(0, "#c8432f", 3.2, false);
  s += '<g data-seq="0/3" data-rise="6" data-ms="560">' + g + '<text class="svgt" x="' + (cx + r + 8) + '" y="' + (cy + 8) + '" style="font-size:12px">Equator</text><text class="svgt" x="' + cx + '" y="' + (cy - r - 5) + '" text-anchor="middle" style="font-size:12px">North Pole</text><text class="svgt" x="' + cx + '" y="' + (cy + r + 16) + '" text-anchor="middle" style="font-size:12px">South Pole</text></g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560">' + chord(23.5, "#17856b", 2.4, true) + chord(-23.5, "#17856b", 2.4, true) + '<text class="svgt" x="' + (cx + r + 8) + '" y="' + (cy - 28) + '" style="font-size:11px">Tropic of Cancer</text><text class="svgt" x="' + (cx + r + 8) + '" y="' + (cy + 46) + '" style="font-size:11px">Tropic of Capricorn</text></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><text class="svgt" x="14" y="' + (cy - 30) + '" style="font-size:12px">Northern</text><text class="svgt" x="14" y="' + (cy - 15) + '" style="font-size:12px">Hemisphere</text><text class="svgt" x="14" y="' + (cy + 42) + '" style="font-size:12px">Southern</text><text class="svgt" x="14" y="' + (cy + 57) + '" style="font-size:12px">Hemisphere</text></g>';
  return s + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-GEO-LOC", text: "National Curriculum in England, geography, key stage 2 locational knowledge: pupils understand the position and significance of lines of latitude and longitude, the Equator, the two hemispheres, the Tropics of Cancer and Capricorn, the Arctic and Antarctic Circles, the Prime/Greenwich Meridian and time zones (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" },
    { id: "OAK-HEMI", text: "Oak National Academy, Year 4 geography, What are the hemispheres?: the Equator is an imaginary line which circles the Earth halfway between the North and South Poles; hemispheres divide the world into two equal halves; the Tropic of Cancer, also called the Northern Tropic, is a line of latitude about 23.5 degrees north of the Equator and runs parallel to it; it passes through countries including Mexico, Saudi Arabia and India; lines of latitude run horizontally (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/what-are-the-hemispheres-6grp8e" },
    { id: "OAK-HOT", text: "Oak National Academy, The world's hottest places: the Tropic of Cancer is further north than the Equator and the Tropic of Capricorn is further south; the Equator is equally far from the North and South Poles; the Prime Meridian is not a line of latitude; tropical rainforests are found at the Equator and deserts are mostly found at the Tropics of Cancer and Capricorn; the hottest places are near the Equator and the tropics (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks1/units/hot-places-where-are-they-and-what-are-they-like/lessons/the-worlds-hottest-places" },
    { id: "OAK-FIVE", text: "Oak National Academy, Day and night: the five major lines of latitude in order from north to south are the Arctic Circle, the Tropic of Cancer, the Equator, the Tropic of Capricorn and the Antarctic Circle (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/day-and-night" },
    { id: "NG-EQUATOR", text: "National Geographic Education, Equator: Earth is widest at its Equator and the distance around it is 40,075 kilometres; at the Equator the spin is about 1,670 kilometres per hour; the spin at the Tropic of Cancer is much slower and near the poles it is near zero (checked 22 Dec 2026).", url: "https://education.nationalgeographic.org/resource/equator" },
    { id: "UMN-TROPICS", text: "University of Minnesota open textbook, High and low pressure: the Tropic of Cancer is 23.5 degrees north of the Equator and the Tropic of Capricorn is 23.5 degrees south of the Equator (checked 22 Dec 2026, secondary source).", url: "https://open.lib.umn.edu/classroompartners/chapter/high-and-low-pressure/" },
    { id: "SCHOOL-MAT", text: "St Mary's CE Primary School, Around the World knowledge mat: the Equator is an imaginary line of latitude halfway between the North and South Poles that splits the Earth into the Northern and Southern Hemispheres; it gives the Tropic of Cancer as 23 degrees north and the Tropic of Capricorn as 23 degrees south (checked 22 Dec 2026, secondary source).", url: "https://files.schudio.com/st-marys-ce-primary-school/files/documents/Geography_-_Around_the_World_Knowledge_Mat.pdf" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-equator", subject: "social", geo: true, year: 4, strand: "Geography: the Equator, hemispheres and tropics", title: "The Equator and the tropics", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "what-is-the-equator", [
        { say: "The Earth is a ball. People imagine a line around its middle, halfway between the North Pole and the South Pole. It is called the Equator.", svg: geGlobeSVG("The Equator", 0), fact: "The Equator is an imaginary line which circles the Earth halfway between the North and South Poles (Oak National Academy).", words: [["Equator", "an imaginary line around the middle of the Earth"]] },
        { say: "The line is imaginary, so you cannot see it on the ground. It only appears on maps and globes.", svg: geGlobeSVG("Only on maps and globes", 0), predict: P("Can you see the Equator painted on the sea?", ["No, it is imaginary", "Yes, in red", "Only at night"], 0, "It is imaginary."), fact: "The Equator is an imaginary line (Oak National Academy).", words: [["imaginary", "not real, only imagined"]] },
        { say: "The Equator splits the Earth into two halves. The half above is the Northern Hemisphere. The half below is the Southern Hemisphere.", svg: geGlobeSVG("Two hemispheres", 2), fact: "Hemispheres divide the world into two equal halves (Oak National Academy).", words: [["hemisphere", "half of the Earth"]] },
        { say: "The National Curriculum asks children to know the Equator, the hemispheres and the Tropics of Cancer and Capricorn.", svg: geGlobeSVG("Three lines to learn", 1), fact: "Pupils learn the position and significance of the Equator, the two hemispheres and the Tropics (National Curriculum).", words: [["tropics", "the regions near the Equator"]] }
      ], { engine: "explain", cfg: { title: "The Equator", hint: "Use the globe.", cases: [
        { story: "Equator: where is the Equator and what does it do?", slots: [
          SL("The Equator is halfway between the...", "North and South Poles", [["East and West Poles", "word-guess"], ["sea and land", "word-guess"]], "The poles."),
          SL("The Equator is...", "an imaginary line", [["a real wall", "false-certainty"], ["a river", "false-certainty"]], "Imaginary."),
          SL("It splits the Earth into...", "two hemispheres", [["three hemispheres", "number-swap"], ["four hemispheres", "number-swap"]], "Two."),
          SL("The two halves are...", "equal", [["very different in size", "false-certainty"], ["one tiny", "false-certainty"]], "Equal.")] },
        { story: "Equator: which hemisphere is which?", slots: [
          SL("Above the Equator is the...", "Northern Hemisphere", [["Southern Hemisphere", "place-swap"], ["Western Hemisphere", "place-swap"]], "Northern."),
          SL("Below the Equator is the...", "Southern Hemisphere", [["Northern Hemisphere", "place-swap"], ["Eastern Hemisphere", "place-swap"]], "Southern."),
          SL("The North Pole lies in the...", "Northern Hemisphere", [["Southern Hemisphere", "place-swap"], ["No hemisphere", "false-certainty"]], "Northern."),
          SL("A hemisphere is...", "half the Earth", [["the whole Earth", "word-guess"], ["a tenth of the Earth", "word-guess"]], "Half.")] }
      ] } }, [
        Q("What is the Equator?", "An imaginary line around the Earth", [["A real wall around the Earth", "false-certainty"], ["A river across Africa", "false-certainty"]], "Imaginary.", "OAK-HEMI"),
        Q("Where does the Equator lie?", "Halfway between the North and South Poles", [["At the North Pole", "place-swap"], ["At the South Pole", "place-swap"]], "Halfway.", "OAK-HEMI"),
        Q("How many hemispheres does the Equator make?", "Two", [["Three", "number-swap"], ["Four", "number-swap"]], "Two.", "OAK-HEMI"),
        Q("What is the half of the Earth above the Equator called?", "The Northern Hemisphere", [["The Southern Hemisphere", "place-swap"], ["The Eastern Hemisphere", "place-swap"]], "Northern.", "OAK-HEMI"),
        Q("What does hemisphere mean?", "Half of the Earth", [["A kind of map", "word-guess"], ["A line of latitude", "word-guess"]], "Half.", "OAK-HEMI"),
        Q("What do the Tropics of Cancer and Capricorn lie near?", "The Equator", [["The poles", "place-swap"], ["The Prime Meridian only", "place-swap"]], "The Equator.", "OAK-HOT", true)
      ]),
      lv(2, "observe", "north-or-south", [
        { say: "Lines of latitude run across the globe, side to side. They run horizontally, parallel to the Equator.", svg: geGlobeSVG("Lines of latitude", 1), fact: "Lines of latitude run horizontally; the Tropic of Cancer runs parallel to the Equator (Oak National Academy).", words: [["latitude", "a line that runs across the globe"]] },
        { say: "The Tropic of Cancer is north of the Equator. It is also called the Northern Tropic.", svg: geGlobeSVG("North of the Equator", 1), predict: P("Which tropic is north of the Equator?", ["Cancer", "Capricorn"], 0, "Cancer."), fact: "The Tropic of Cancer, also known as the Northern Tropic, is a line of latitude north of the Equator (Oak National Academy).", words: [["Northern Tropic", "another name for the Tropic of Cancer"]] },
        { say: "The Tropic of Capricorn is south of the Equator.", svg: geGlobeSVG("South of the Equator", 1), fact: "The Tropic of Capricorn is further south than the Equator (Oak National Academy).", words: [["Capricorn", "the tropic south of the Equator"]] },
        { say: "So the Tropic of Cancer lies in the Northern Hemisphere and the Tropic of Capricorn in the Southern Hemisphere.", svg: geGlobeSVG("Which hemisphere?", 2), fact: "Cancer is north of the Equator, Capricorn south, so each lies in a different hemisphere.", words: [["parallel", "side by side and never meeting"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "North or south?", hint: "Which side of the Equator?",
        bins: [{ id: "n", label: "Northern Hemisphere" }, { id: "s", label: "Southern Hemisphere" }],
        items: [{ id: "c", label: "The Tropic of Cancer", icon: "ruler", bin: "n" }, { id: "nt", label: "The Northern Tropic", icon: "ruler", bin: "n" }, { id: "np", label: "The North Pole", icon: "block", bin: "n" }, { id: "cp", label: "The Tropic of Capricorn", icon: "pen", bin: "s" }, { id: "sp", label: "The South Pole", icon: "block", bin: "s" }, { id: "so", label: "A place south of the Equator", icon: "home", bin: "s" }] }, SORTCFG) }, [
        Q("Which tropic is north of the Equator?", "The Tropic of Cancer", [["The Tropic of Capricorn", "place-swap"], ["The Prime Meridian", "place-swap"]], "Cancer.", "OAK-HOT"),
        Q("Which tropic is south of the Equator?", "The Tropic of Capricorn", [["The Tropic of Cancer", "place-swap"], ["The Arctic Circle", "place-swap"]], "Capricorn.", "OAK-HOT"),
        Q("Do lines of latitude run horizontally or vertically?", "Horizontally", [["Vertically", "word-guess"], ["Diagonally", "word-guess"]], "Horizontally.", "OAK-HEMI"),
        Q("What is another name for the Tropic of Cancer?", "The Northern Tropic", [["The Southern Tropic", "place-swap"], ["The Equator", "place-swap"]], "Northern Tropic.", "OAK-HEMI"),
        Q("Which hemisphere is the North Pole in?", "The Northern Hemisphere", [["The Southern Hemisphere", "place-swap"], ["Neither", "false-certainty"]], "Northern.", "OAK-HEMI"),
        Q("What does parallel mean?", "Side by side and never meeting", [["Crossing at the middle", "word-guess"], ["Pointing at the sky", "word-guess"]], "Never meeting.", "OAK-HEMI", true)
      ]),
      lv(3, "infer", "why-hot", [
        { say: "The hottest places on Earth are near the Equator and the tropics. The Poles are not hot at all.", svg: geGlobeSVG("Hottest places", 1), fact: "The hottest places on Earth are near the Equator and near the tropics (Oak National Academy).", words: [["tropical", "from the hot region near the Equator"]] },
        { say: "The Sun's energy is more concentrated at the Equator. That is one reason it is so warm there.", svg: tpChain(["Sun's energy", "Strongest at the Equator", "Warm all year"]), predict: P("Where is the Sun's energy most concentrated?", ["At the Equator", "At the Poles", "At the Prime Meridian"], 0, "At the Equator."), fact: "The Sun's energy is more concentrated at the Equator (Oak National Academy).", words: [["concentrated", "packed into a small space"]] },
        { say: "Tropical rainforests grow at the Equator. Deserts are mostly found at the Tropics of Cancer and Capricorn.", svg: tpCards("Two kinds of place", [["Equator", "Rainforests"], ["Tropics", "Deserts"]], ["#4f9a3a", "#c8761f"]), predict: P("What is mostly found at the tropics?", ["Deserts", "Rainforests", "Glaciers"], 0, "Deserts."), fact: "Tropical rainforests are found at the Equator; deserts are mostly found at the tropics (Oak National Academy).", words: [["desert", "a very dry place"]] },
        { say: "So the lines on a map tell us what a place is likely to be like.", svg: tpChain(["Look at the line", "Near the Equator or a tropic?", "Expect heat"]), fact: "The lines of latitude help geographers say what places are like, such as hot near the Equator.", words: [["likely", "probably true"]] }
      ], { engine: "predict", cfg: { title: "Hot or not?", beats: [
        { say: "A city lies right on the Equator.", svg: geGlobeSVG("On the Equator", 0), reveal: tpChain(["On the Equator", "Sun's energy concentrated", "Very warm"]), predict: P("What is it likely to be like?", ["Very warm", "Frozen", "Always snowing"], 0, "Very warm.") },
        { say: "A dry place lies near the Tropic of Cancer.", svg: geGlobeSVG("Near the tropic", 1), reveal: tpChain(["Near a tropic", "Deserts are mostly found here", "Hot and dry"]), predict: P("What might you find?", ["A desert", "A glacier", "An ice sheet"], 0, "A desert.") },
        { say: "A place lies near the North Pole.", svg: geGlobeSVG("Near the Pole", 0), reveal: tpChain(["Near the Pole", "Far from the Equator", "Not hot"]), predict: P("Is it one of the hottest places?", ["No", "Yes", "Always"], 0, "No.") }
      ] } }, [
        Q("Where are the hottest places on Earth?", "Near the Equator and the tropics", [["At the Poles", "place-swap"], ["Only at sea", "place-swap"]], "Near the Equator.", "OAK-HOT"),
        Q("What is found at the Equator?", "Tropical rainforests", [["Glaciers", "material-guess"], ["Ice caps", "material-guess"]], "Rainforests.", "OAK-HOT"),
        Q("What is mostly found at the Tropics of Cancer and Capricorn?", "Deserts", [["Rainforests", "material-guess"], ["Ice sheets", "material-guess"]], "Deserts.", "OAK-HOT"),
        Q("Where is the Sun's energy more concentrated?", "At the Equator", [["At the North Pole", "place-swap"], ["At the South Pole", "place-swap"]], "Equator.", "OAK-HOT"),
        Q("Is the North Pole one of the hottest places?", "No", [["Yes", "overclaim"], ["Only in winter", "overclaim"]], "No.", "OAK-HOT"),
        Q("What does desert mean?", "A very dry place", [["A very wet place", "word-guess"], ["A very cold sea", "word-guess"]], "Dry.", "OAK-HOT", true)
      ]),
      lv(4, "evidence", "check-equator-claims", [
        { say: "Claim one: the Equator is painted as a line on the ground. Oak says it is imaginary.", svg: geGlobeSVG("Imaginary line", 0), fact: "The Equator is an imaginary line (Oak National Academy).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: the Prime Meridian is a line of latitude. Oak's quiz says it is not.", svg: tpChain(["Prime Meridian", "Not a line of latitude", "Runs the other way"]), fact: "The Prime Meridian is not a line of latitude (Oak National Academy).", words: [["Prime Meridian", "a line used for longitude, not latitude"]] },
        { say: "Claim three: the Equator is nearest to the North Pole. Oak says it is equally far from both poles.", svg: geGlobeSVG("Equally far", 0), fact: "The Equator is equidistant from the North and South Poles (Oak National Academy).", words: [["equidistant", "the same distance away"]] },
        { say: "Claim four: the Tropic of Cancer passes through Saudi Arabia. Oak lists Mexico, Saudi Arabia and India.", svg: tpCards("Cancer passes through", [["Mexico", "Yes"], ["Saudi Arabia", "Yes"], ["India", "Yes"]], ["#2f5fd0", "#17856b", "#8a4a9e"]), fact: "The Tropic of Cancer passes through countries including Mexico, Saudi Arabia and India (Oak National Academy).", words: [["passes through", "goes across the middle of"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Equator: Layla says the Equator is a line painted on the ground.", "Is Layla right?", "No, it is an imaginary line", [["Yes, in white paint", "overclaim"], ["Yes, in red paint", "overclaim"]], "Imaginary.", "OAK-HEMI"),
        CL("Equator: Joe says the Prime Meridian is a line of latitude.", "Is Joe right?", "No, it is not a line of latitude", [["Yes, it is the main one", "overclaim"], ["Yes, it is parallel to the Equator", "overclaim"]], "Not latitude.", "OAK-HOT"),
        CL("Equator: Hana says the Tropic of Cancer passes through Mexico, Saudi Arabia and India.", "Is Hana right?", "Yes, it passes through all three", [["No, none of them", "false-certainty"], ["No, only Mexico", "false-certainty"]], "All three.", "OAK-HEMI")
      ] } }, [
        Q("Is the Equator painted on the ground?", "No, it is imaginary", [["Yes, in red", "overclaim"], ["Yes, in blue", "overclaim"]], "Imaginary.", "OAK-HEMI"),
        Q("Is the Prime Meridian a line of latitude?", "No", [["Yes", "word-guess"], ["Only in Britain", "word-guess"]], "No.", "OAK-HOT"),
        Q("How far is the Equator from each Pole?", "The same distance", [["Nearer the North Pole", "place-swap"], ["Nearer the South Pole", "place-swap"]], "Equal.", "OAK-HOT"),
        Q("Which Middle Eastern country does the Tropic of Cancer cross?", "Saudi Arabia", [["Brazil", "place-swap"], ["Australia", "place-swap"]], "Saudi Arabia.", "OAK-HEMI"),
        Q("Which Asian country does the Tropic of Cancer cross?", "India", [["Argentina", "place-swap"], ["Chile", "place-swap"]], "India.", "OAK-HEMI"),
        Q("What does equidistant mean?", "The same distance away", [["Very far away", "word-guess"], ["Next to something", "word-guess"]], "Same distance.", "OAK-HOT", true)
      ]),
      lv(5, "explain", "order-of-lines", [
        { say: "Three lines to place in order: the Tropic of Cancer, the Equator and the Tropic of Capricorn.", svg: geGlobeSVG("Three lines", 1), fact: "The five major lines of latitude run in order: Arctic Circle, Tropic of Cancer, Equator, Tropic of Capricorn, Antarctic Circle (Oak National Academy).", words: [["order", "one after another in a set way"]] },
        { say: "From north to south the order is Cancer, then the Equator, then Capricorn.", svg: tpChain(["Tropic of Cancer", "Equator", "Tropic of Capricorn"]), predict: P("Which is in the middle?", ["The Equator", "Cancer", "Capricorn"], 0, "The Equator."), fact: "From north to south: Tropic of Cancer, Equator, Tropic of Capricorn.", words: [["north to south", "from the top of the globe to the bottom"]] },
        { say: "Cancer and Capricorn sit about the same distance from the Equator, one on each side.", svg: geGlobeSVG("One each side", 1), fact: "Cancer is about 23.5 degrees north and Capricorn 23.5 degrees south of the Equator (University of Minnesota).", words: [["degrees", "units for measuring angles and positions on the Earth"]] },
        { say: "The Equator is the dividing line. It is what makes two hemispheres.", svg: geGlobeSVG("The dividing line", 2), fact: "The Equator splits the Earth into the Northern and Southern Hemispheres.", words: [["divide", "to split into parts"]] }
      ], { engine: "explain", cfg: { title: "Putting lines in order", hint: "North to south.", cases: [
        { story: "Equator: which line comes where, going from north to south?", slots: [
          SL("First comes the...", "Tropic of Cancer", [["Equator", "place-swap"], ["Tropic of Capricorn", "place-swap"]], "Cancer."),
          SL("Then comes the...", "Equator", [["Tropic of Cancer", "place-swap"], ["Antarctic Circle", "place-swap"]], "Equator."),
          SL("Then the...", "Tropic of Capricorn", [["Tropic of Cancer", "place-swap"], ["Arctic Circle", "place-swap"]], "Capricorn."),
          SL("The one in the middle is the...", "Equator", [["Tropic of Cancer", "place-swap"], ["Prime Meridian", "place-swap"]], "Equator.")] },
        { story: "Equator: how are the tropics placed around it?", slots: [
          SL("Cancer is about...", "23.5 degrees north", [["23.5 degrees south", "place-swap"], ["90 degrees north", "number-swap"]], "North."),
          SL("Capricorn is about...", "23.5 degrees south", [["23.5 degrees north", "place-swap"], ["90 degrees south", "number-swap"]], "South."),
          SL("They are on...", "opposite sides of the Equator", [["the same side", "place-swap"], ["the Prime Meridian", "place-swap"]], "Opposite sides."),
          SL("Both run...", "parallel to the Equator", [["through the poles", "word-guess"], ["up and down", "word-guess"]], "Parallel.")] }
      ] } }, [
        Q("Which line lies between the two tropics?", "The Equator", [["The Prime Meridian", "place-swap"], ["The Arctic Circle", "place-swap"]], "Equator.", "OAK-FIVE"),
        Q("In the five main lines of latitude, which comes just north of the Equator?", "The Tropic of Cancer", [["The Tropic of Capricorn", "place-swap"], ["The Antarctic Circle", "place-swap"]], "Cancer.", "OAK-FIVE"),
        Q("Which comes just south of the Equator?", "The Tropic of Capricorn", [["The Tropic of Cancer", "place-swap"], ["The Arctic Circle", "place-swap"]], "Capricorn.", "OAK-FIVE"),
        Q("Which line is the most northerly of the five?", "The Arctic Circle", [["The Equator", "place-swap"], ["The Tropic of Cancer", "place-swap"]], "Arctic Circle.", "OAK-FIVE"),
        Q("Which line is the most southerly of the five?", "The Antarctic Circle", [["The Equator", "place-swap"], ["The Tropic of Capricorn", "place-swap"]], "Antarctic Circle.", "OAK-FIVE"),
        Q("What does divide mean?", "To split into parts", [["To add together", "word-guess"], ["To hide", "word-guess"]], "Split.", "OAK-HEMI", true)
      ]),
      lv(6, "compare", "equator-numbers", [
        { say: "The distance around the Earth at the Equator is 40,075 kilometres. Earth is widest at its Equator.", svg: tpBars("Around the Equator", [["Kilometres", 40075, "#2f5fd0"]], 42000, " km"), fact: "The distance around Earth at the Equator is 40,075 kilometres (National Geographic).", words: [["circumference", "the distance around a circle"]] },
        { say: "Because the Earth spins, the ground at the Equator moves at about 1,670 kilometres an hour.", svg: tpBars("Spin speed", [["Equator", 1670, "#c8432f"]], 1800, " km/h"), fact: "At the Equator the spin is about 1,670 kilometres per hour (National Geographic).", words: [["spin", "to turn round and round"]] },
        { say: "Further from the Equator, the spin is slower. At the Tropic of Cancer it is much slower than at the Equator. Near the poles it is close to zero.", svg: tpCards("Spin speed", [["Equator", "Fastest"], ["Tropic", "Slower"], ["Poles", "Near zero"]], ["#c8432f", "#c8761f", "#2f5fd0"]), fact: "The spin at the Tropic of Cancer is much slower than at the Equator; near the poles it is near zero (National Geographic).", words: [["slower", "not as fast"]] },
        { say: "The tropics lie about 23.5 degrees from the Equator, one north and one south.", svg: tpCards("Distance from the Equator", [["Cancer", "23.5 N"], ["Capricorn", "23.5 S"]], ["#17856b", "#17856b"]), fact: "Cancer is 23.5 degrees north and Capricorn 23.5 degrees south of the Equator (University of Minnesota).", words: [["degree", "a unit for measuring position and angle"]] }
      ], { engine: "explain", cfg: { title: "Equator numbers", hint: "Use the bars.", cases: [
        { story: "Equator: how big is the Earth at the Equator?", slots: [
          SL("The distance around is...", "40,075 km", [["4,007 km", "number-swap"], ["400,750 km", "number-swap"]], "40,075 km."),
          SL("The Earth is widest at the...", "Equator", [["North Pole", "place-swap"], ["South Pole", "place-swap"]], "Equator."),
          SL("The spin there is about...", "1,670 km per hour", [["167 km per hour", "number-swap"], ["16,700 km per hour", "number-swap"]], "1,670."),
          SL("Near the poles the spin is...", "near zero", [["the fastest", "time-direction"], ["the same as the Equator", "time-direction"]], "Near zero.")] },
        { story: "Equator: how do the tropics compare with the Equator?", slots: [
          SL("The tropics are about...", "23.5 degrees away", [["90 degrees away", "number-swap"], ["2.5 degrees away", "number-swap"]], "23.5."),
          SL("There are...", "two tropics", [["one tropic", "number-swap"], ["three tropics", "number-swap"]], "Two."),
          SL("The spin at the Tropic of Cancer is...", "slower than at the Equator", [["faster than at the Equator", "time-direction"], ["exactly the same", "time-direction"]], "Slower."),
          SL("The Equator is at...", "0 degrees latitude", [["23.5 degrees latitude", "number-swap"], ["90 degrees latitude", "number-swap"]], "0.")] }
      ] } }, [
        Q("How far is it around the Earth at the Equator?", "40,075 kilometres", [["4,007 kilometres", "number-swap"], ["400,750 kilometres", "number-swap"]], "40,075 km.", "NG-EQUATOR"),
        Q("About how fast does the ground at the Equator spin?", "1,670 kilometres per hour", [["167 kilometres per hour", "number-swap"], ["16,700 kilometres per hour", "number-swap"]], "1,670.", "NG-EQUATOR"),
        Q("Where is the Earth widest?", "At the Equator", [["At the North Pole", "place-swap"], ["At the Tropic of Cancer", "place-swap"]], "Equator.", "NG-EQUATOR"),
        Q("Is the spin at the Tropic of Cancer faster or slower than at the Equator?", "Slower", [["Faster", "time-direction"], ["The same", "time-direction"]], "Slower.", "NG-EQUATOR"),
        Q("How far north of the Equator is the Tropic of Cancer?", "About 23.5 degrees", [["About 2.35 degrees", "number-swap"], ["About 90 degrees", "number-swap"]], "23.5.", "UMN-TROPICS"),
        Q("What does circumference mean?", "The distance around a circle", [["The distance across a circle", "word-guess"], ["The height of a circle", "word-guess"]], "Around.", "NG-EQUATOR", true)
      ]),
      lv(7, "calculate", "equator-sums", [
        { say: "Both tropics are 23.5 degrees from the Equator. Add them: 23.5 plus 23.5 is 47 degrees between the two tropics.", svg: tpChain(["23.5", "plus 23.5", "47 degrees"]), predict: P("What is 23.5 plus 23.5?", ["47", "45", "57"], 0, "47."), fact: "The tropics lie 23.5 degrees north and south of the Equator (University of Minnesota).", words: [["add", "to put numbers together"]] },
        { say: "The spin at the Equator is about 1,670 kilometres an hour. In 2 hours the ground moves 3,340 kilometres.", svg: tpChain(["1,670 km", "times 2", "3,340 km"]), predict: P("What is 1,670 times 2?", ["3,340", "3,240", "2,670"], 0, "3,340."), fact: "At the Equator the spin is about 1,670 kilometres per hour (National Geographic).", words: [["multiply", "to add the same number again and again"]] },
        { say: "Half the Equator is about 20,000 kilometres. The distance around is 40,075 kilometres, which is a little over 40,000. Half of 40,000 is 20,000.", svg: tpChain(["About 40,000 km", "divide by 2", "About 20,000 km"]), predict: P("What is half of 40,000?", ["20,000", "2,000", "80,000"], 0, "20,000."), fact: "The distance around Earth at the Equator is 40,075 kilometres (National Geographic).", words: [["half", "one of two equal parts"]] },
        { say: "Check with the spin: 1,670 kilometres an hour for 24 hours is 40,080 kilometres. That is close to 40,075, the distance around the Equator.", svg: tpChain(["1,670 km an hour", "times 24 hours", "About 40,080 km"]), predict: P("What is 1,670 times 24, roughly?", ["About 40,000", "About 4,000", "About 400,000"], 0, "About 40,000."), fact: "One turn of the Earth takes about a day, so the spin speed times 24 hours is close to the distance around the Equator.", words: [["roughly", "close to but not exact"]] },
        { say: "The tropics are 47 degrees apart. Add the Equator in between and you can count 23.5 up and 23.5 down.", svg: geGlobeSVG("23.5 each side", 1), fact: "The Equator lies midway between the two tropics.", words: [["midway", "halfway between two things"]] }
      ], { engine: "predict", cfg: { title: "Equator sums", beats: [
        { say: "How many degrees between the two tropics?", svg: tpChain(["23.5 + 23.5", "?"]), reveal: tpChain(["23.5 + 23.5", "47 degrees"]), predict: P("How many degrees?", ["47", "45", "57"], 0, "47.") },
        { say: "How far does the Equator's ground move in 2 hours?", svg: tpChain(["1,670 x 2", "?"]), reveal: tpChain(["1,670 x 2", "3,340 km"]), predict: P("How far?", ["3,340 km", "3,240 km", "2,670 km"], 0, "3,340 km.") },
        { say: "Half of about 40,000 kilometres.", svg: tpChain(["40,000 / 2", "?"]), reveal: tpChain(["40,000 / 2", "20,000 km"]), predict: P("What is half?", ["20,000 km", "2,000 km", "80,000 km"], 0, "20,000 km.") }
      ] } }, [
        Q("What is 23.5 plus 23.5?", "47", [["45", "calc-slip"], ["57", "calc-slip"]], "47.", "UMN-TROPICS"),
        Q("What is 1,670 times 2?", "3,340", [["3,240", "calc-slip"], ["2,670", "calc-slip"]], "3,340.", "NG-EQUATOR"),
        Q("What is half of 40,000?", "20,000", [["2,000", "calc-slip"], ["80,000", "calc-slip"]], "20,000.", "NG-EQUATOR"),
        Q("What is 1,670 times 3?", "5,010", [["4,010", "calc-slip"], ["5,310", "calc-slip"]], "5,010.", "NG-EQUATOR"),
        Q("How many hours are there in a day?", "24", [["12", "number-swap"], ["60", "number-swap"]], "24.", "NG-EQUATOR"),
        Q("What does roughly mean?", "Close to but not exact", [["Exactly right", "false-certainty"], ["Very rude", "word-guess"]], "Close.", "NG-EQUATOR", true)
      ]),
      lv(8, "interpret", "equator-or-tropics", [
        { say: "Tropical rainforests are found at the Equator.", svg: tpCards("At the Equator", [["Place", "Rainforest"], ["Weather", "Warm and wet"]], ["#4f9a3a", "#2f5fd0"]), fact: "Tropical rainforests are found at the Equator (Oak National Academy).", words: [["rainforest", "a thick forest in a hot, wet place"]] },
        { say: "Deserts are mostly found at the Tropics of Cancer and Capricorn.", svg: tpCards("At the tropics", [["Place", "Desert"], ["Weather", "Hot and dry"]], ["#c8761f", "#c8432f"]), fact: "Deserts are mostly found at the Tropic of Cancer and Tropic of Capricorn (Oak National Academy).", words: [["tropic", "one of the two lines about 23.5 degrees from the Equator"]] },
        { say: "Both are hot places. The difference is how much rain they get.", svg: tpChain(["Both hot", "Rainforest: wet", "Desert: dry"]), fact: "The hottest places on Earth are near the Equator and the tropics (Oak National Academy).", words: [["rainfall", "water that falls from the sky"]] },
        { say: "Both Saudi Arabia and India are crossed by the Tropic of Cancer.", svg: tpCards("Cancer crosses", [["Saudi Arabia", "Yes"], ["India", "Yes"], ["Mexico", "Yes"]], ["#17856b", "#8a4a9e", "#2f5fd0"]), fact: "The Tropic of Cancer passes through Mexico, Saudi Arabia and India (Oak National Academy).", words: [["cross", "to go from one side to the other"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Equator or tropics?", hint: "Which land is found where?",
        bins: [{ id: "eq", label: "At the Equator" }, { id: "tr", label: "At the tropics" }],
        items: [{ id: "rf", label: "Tropical rainforests", icon: "block", bin: "eq" }, { id: "eqr", label: "A hot, wet place with thick forest", icon: "waves", bin: "eq" }, { id: "eqc", label: "A place halfway between the Poles", icon: "ruler", bin: "eq" }, { id: "des", label: "Deserts", icon: "pen", bin: "tr" }, { id: "dry", label: "A hot, dry place", icon: "paper", bin: "tr" }, { id: "can", label: "A place the Tropic of Capricorn crosses", icon: "home", bin: "tr" }] }, SORTCFG) }, [
        Q("What is found at the Equator?", "Tropical rainforests", [["Deserts", "material-guess"], ["Ice caps", "material-guess"]], "Rainforests.", "OAK-HOT"),
        Q("What is mostly found at the tropics?", "Deserts", [["Rainforests", "material-guess"], ["Glaciers", "material-guess"]], "Deserts.", "OAK-HOT"),
        Q("What is the difference between rainforest and desert?", "The rainfall they get", [["Their temperature only", "false-certainty"], ["Their age", "false-certainty"]], "Rainfall.", "OAK-HOT"),
        Q("Which country does the Tropic of Cancer cross?", "Mexico", [["Chile", "place-swap"], ["New Zealand", "place-swap"]], "Mexico.", "OAK-HEMI"),
        Q("Which line has deserts mostly found along it?", "The tropics", [["The Prime Meridian", "place-swap"], ["The Poles", "place-swap"]], "The tropics.", "OAK-HOT"),
        Q("What does rainfall mean?", "Water that falls from the sky", [["A kind of map", "word-guess"], ["A type of river", "word-guess"]], "Rain.", "OAK-HOT", true)
      ]),
      lv(9, "distinguish", "when-sources-differ", [
        { say: "Two sources, two figures. Oak says the Tropic of Cancer is about 23.5 degrees north. A school knowledge mat says 23 degrees.", svg: tpCards("Tropic of Cancer", [["Oak", "About 23.5 N"], ["School mat", "23 N"]], ["#2f5fd0", "#c8761f"]), predict: P("Why might they differ?", ["One rounds the number", "One is wrong about the Equator", "The Earth is flat"], 0, "Rounding."), fact: "Oak gives about 23.5 degrees north; a school mat gives 23 degrees (Oak National Academy; St Mary's CE Primary).", words: [["round", "to change a number to a simpler one close to it"]] },
        { say: "National Geographic gives the distance around the Equator as 40,075 kilometres. Many people say about 40,000 kilometres. Both are fine for different jobs.", svg: tpCards("Around the Equator", [["Exact", "40,075 km"], ["Rounded", "About 40,000 km"]], ["#2f5fd0", "#17856b"]), fact: "The distance around the Earth at the Equator is 40,075 kilometres (National Geographic).", words: [["exact", "right to the last detail"]] },
        { say: "The words 'about' and 'approximately' show a number is rounded.", svg: tpChain(["About 23.5", "Rounded", "Close, not exact"]), fact: "Oak describes the Tropic of Cancer as approximately 23.5 degrees north.", words: [["approximately", "close to a number but not exactly"]] },
        { say: "When sources differ slightly, check whether one has simply rounded.", svg: tpChain(["Two numbers", "Check rounding", "Then decide"]), fact: "Different sources can give slightly different figures because some round and some do not.", words: [["check", "to make sure"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Equator: Ibrahim says Oak and a school mat disagree about which tropic is north.", "Is Ibrahim right?", "No, they differ only in how they round the degrees", [["Yes, they disagree on north", "overclaim"], ["Yes, one swaps the tropics", "overclaim"]], "Rounding.", "SCHOOL-MAT"),
        CL("Equator: Lucy says 40,075 km and about 40,000 km cannot both be right.", "Is Lucy right?", "No, one is exact and one is rounded", [["Yes, only one can be right", "overclaim"], ["Yes, one is a mistake", "overclaim"]], "Rounded.", "NG-EQUATOR"),
        CL("Equator: Max says the Tropic of Capricorn is 23.5 degrees south of the Equator.", "Is Max right?", "Yes, about 23.5 degrees south", [["No, 23.5 degrees north", "place-swap"], ["No, 90 degrees south", "number-swap"]], "South.", "UMN-TROPICS")
      ] } }, [
        Q("Which figure does Oak give for the Tropic of Cancer?", "About 23.5 degrees north", [["About 5 degrees north", "number-swap"], ["About 90 degrees north", "number-swap"]], "23.5.", "OAK-HEMI"),
        Q("Which figure does the school mat give for the Tropic of Cancer?", "23 degrees north", [["23 degrees south", "place-swap"], ["32 degrees north", "number-swap"]], "23.", "SCHOOL-MAT"),
        Q("Why might two sources give 23 and 23.5?", "One has rounded the number", [["One has the wrong tropic", "false-certainty"], ["One uses a different Earth", "false-certainty"]], "Rounding.", "SCHOOL-MAT"),
        Q("What exact distance does National Geographic give around the Equator?", "40,075 kilometres", [["4,007 kilometres", "number-swap"], ["400,750 kilometres", "number-swap"]], "40,075.", "NG-EQUATOR"),
        Q("What does the word 'about' tell you about a number?", "That it is rounded", [["That it is exact", "false-certainty"], ["That it is wrong", "false-certainty"]], "Rounded.", "OAK-HEMI"),
        Q("What does approximately mean?", "Close to but not exactly", [["Exactly equal", "false-certainty"], ["Far away", "word-guess"]], "Close.", "OAK-HEMI", true)
      ]),
      lv(10, "imagine", "a-journey-north", [
        { say: "Imagine a journey that starts on the Equator and heads north. At the start the Sun's energy is concentrated and it is warm.", svg: geGlobeSVG("Start at the Equator", 0), fact: "The Sun's energy is more concentrated at the Equator (Oak National Academy).", words: [["journey", "a long trip from one place to another"]] },
        { say: "After 23.5 degrees you reach the Tropic of Cancer. Here you might cross Mexico, Saudi Arabia or India.", svg: geGlobeSVG("The Tropic of Cancer", 1), predict: P("Which line do you reach first going north?", ["The Tropic of Cancer", "The Tropic of Capricorn", "The Prime Meridian"], 0, "Cancer."), fact: "The Tropic of Cancer is about 23.5 degrees north of the Equator and passes through Mexico, Saudi Arabia and India (Oak National Academy).", words: [["reach", "to get to a place"]] },
        { say: "Keep going and the Sun's energy becomes less concentrated. It gets cooler. Near the North Pole it is not hot at all.", svg: tpChain(["Equator: warm", "Tropic: hot, dry places", "Pole: far from the Equator"]), fact: "The hottest places on Earth are near the Equator and the tropics (Oak National Academy).", words: [["cooler", "less warm"]] },
        { say: "If you began south of the Equator, crossing it takes you into the Northern Hemisphere.", svg: geGlobeSVG("Crossing the Equator", 2), fact: "The Equator divides the Earth into the Northern and Southern Hemispheres.", words: [["cross", "to go from one side to the other"]] }
      ], { engine: "explain", cfg: { title: "A journey north", hint: "Follow the lines.", cases: [
        { story: "Equator: a journey from the Equator to the North Pole.", slots: [
          SL("You first reach the...", "Tropic of Cancer", [["Tropic of Capricorn", "place-swap"], ["South Pole", "place-swap"]], "Cancer."),
          SL("Along the way it gets...", "cooler", [["hotter", "time-direction"], ["no different", "time-direction"]], "Cooler."),
          SL("You stay in the...", "Northern Hemisphere", [["Southern Hemisphere", "place-swap"], ["No hemisphere", "false-certainty"]], "Northern."),
          SL("At the Pole you are...", "far from the Equator", [["on the Equator", "place-swap"], ["at the tropics", "place-swap"]], "Far.")] },
        { story: "Equator: a journey from the Equator to the South Pole.", slots: [
          SL("You first reach the...", "Tropic of Capricorn", [["Tropic of Cancer", "place-swap"], ["North Pole", "place-swap"]], "Capricorn."),
          SL("You are in the...", "Southern Hemisphere", [["Northern Hemisphere", "place-swap"], ["Equatorial Hemisphere", "false-certainty"]], "Southern."),
          SL("It gets...", "cooler", [["hotter", "time-direction"], ["no different", "time-direction"]], "Cooler."),
          SL("Both journeys start at the...", "Equator", [["Prime Meridian", "place-swap"], ["Arctic Circle", "place-swap"]], "Equator.")] }
      ] } }, [
        Q("Which line do you reach first going north from the Equator?", "The Tropic of Cancer", [["The Tropic of Capricorn", "place-swap"], ["The Prime Meridian", "place-swap"]], "Cancer.", "OAK-FIVE"),
        Q("Which hemisphere are you in after crossing the Equator going north?", "The Northern Hemisphere", [["The Southern Hemisphere", "place-swap"], ["Neither", "false-certainty"]], "Northern.", "OAK-HEMI"),
        Q("Which line do you reach first going south from the Equator?", "The Tropic of Capricorn", [["The Tropic of Cancer", "place-swap"], ["The Arctic Circle", "place-swap"]], "Capricorn.", "OAK-FIVE"),
        Q("Is it hotter or cooler as you move away from the Equator towards a Pole?", "Cooler", [["Hotter", "time-direction"], ["No different", "time-direction"]], "Cooler.", "OAK-HOT"),
        Q("How many degrees is the Tropic of Cancer from the Equator?", "About 23.5", [["About 2.5", "number-swap"], ["About 53", "number-swap"]], "23.5.", "OAK-HEMI"),
        Q("What is a journey?", "A trip from one place to another", [["A kind of map", "word-guess"], ["A line of latitude", "word-guess"]], "A trip.", "OAK-HEMI", true)
      ]),
      lv(11, "connect", "from-lines-to-climate", [
        { say: "Start with the Equator. It splits the world into two hemispheres.", svg: geGlobeSVG("The Equator", 2), fact: "The Equator is an imaginary line halfway between the poles and splits the Earth into two hemispheres (Oak National Academy).", words: [["connect", "to join together"]] },
        { say: "Next come the tropics, 23.5 degrees north and south of the Equator.", svg: geGlobeSVG("The two tropics", 1), predict: P("How far from the Equator are the tropics?", ["About 23.5 degrees", "About 2 degrees", "About 90 degrees"], 0, "23.5."), fact: "Cancer is 23.5 degrees north and Capricorn 23.5 degrees south (University of Minnesota).", words: [["latitude", "how far north or south a place is"]] },
        { say: "Those lines help us predict climate. Rainforests at the Equator. Deserts at the tropics.", svg: tpCards("What the lines tell us", [["Equator", "Rainforests"], ["Tropics", "Deserts"]], ["#4f9a3a", "#c8761f"]), predict: P("What is mostly found at the tropics?", ["Deserts", "Rainforests", "Glaciers"], 0, "Deserts."), fact: "Rainforests are found at the Equator; deserts are mostly found at the tropics (Oak National Academy).", words: [["predict", "to say what is likely to happen"]] },
        { say: "And the map tools from the last stop help too. A grid reference names a place. A compass says which way to go. Latitude says how far north or south.", svg: tpChain(["Compass: direction", "Grid: place on a map", "Latitude: north or south"]), fact: "Pupils use compass points, grid references and lines of latitude to locate places (National Curriculum).", words: [["locate", "to find where a place is"]] }
      ], { engine: "predict", cfg: { title: "Joining the ideas", beats: [
        { say: "A country is crossed by the Tropic of Cancer.", svg: geGlobeSVG("A country on Cancer", 1), reveal: tpChain(["On the Tropic of Cancer", "Deserts mostly found here", "Hot and dry areas likely"]), predict: P("What might its land be like?", ["Hot, with deserts", "Frozen", "Covered in ice"], 0, "Hot with deserts.") },
        { say: "A place sits on the Equator.", svg: geGlobeSVG("A country on the Equator", 0), reveal: tpChain(["On the Equator", "Sun's energy concentrated", "Rainforests"]), predict: P("What might grow there?", ["Rainforest", "Ice", "Nothing"], 0, "Rainforest.") },
        { say: "A place is far north of the Tropic of Cancer.", svg: geGlobeSVG("Far north", 1), reveal: tpChain(["Far from the Equator", "Sun's energy less concentrated", "Cooler"]), predict: P("Is it likely to be hot or cooler?", ["Cooler", "Hotter", "The same"], 0, "Cooler.") }
      ] } }, [
        Q("How far from the Equator is each tropic?", "About 23.5 degrees", [["About 2.5 degrees", "number-swap"], ["About 90 degrees", "number-swap"]], "23.5.", "UMN-TROPICS"),
        Q("What does the Equator split the Earth into?", "Two hemispheres", [["Four hemispheres", "number-swap"], ["Three hemispheres", "number-swap"]], "Two.", "OAK-HEMI"),
        Q("What is found at the Equator?", "Tropical rainforests", [["Deserts", "material-guess"], ["Ice", "material-guess"]], "Rainforests.", "OAK-HOT"),
        Q("What is likely to be found at the tropics?", "Deserts", [["Rainforests only", "overclaim"], ["Ice sheets", "overclaim"]], "Deserts.", "OAK-HOT"),
        Q("What does latitude say about a place?", "How far north or south it is", [["How far east or west it is", "word-guess"], ["How tall it is", "word-guess"]], "North or south.", "NC-GEO-LOC"),
        Q("What does predict mean?", "To say what is likely to happen", [["To check afterwards", "word-guess"], ["To forget", "word-guess"]], "Say what is likely.", "OAK-HOT", true)
      ]),
      lv(12, "synthesise", "fixed-or-rounded", [
        { say: "Some facts are fixed by definition. The Equator is halfway between the poles. Cancer is north and Capricorn is south.", svg: tpChain(["Equator: halfway", "Cancer: north", "Capricorn: south"]), fact: "The Equator lies halfway between the poles; Cancer is north of it and Capricorn south (Oak National Academy).", words: [["definition", "the exact meaning of a word"]] },
        { say: "Some numbers are rounded or measured. 23.5 degrees might be written as 23. The distance around is 40,075 kilometres, often written about 40,000.", svg: tpChain(["23.5 or 23", "40,075 or 40,000", "Rounded"]), fact: "Oak gives about 23.5 degrees and a school mat 23 degrees for the Tropic of Cancer.", words: [["measured", "worked out by using a tool or numbers"]] },
        { say: "Some are patterns, not rules. Deserts are 'mostly' found at the tropics. 'Mostly' means there are exceptions.", svg: tpChain(["Deserts mostly at tropics", "Mostly means not always", "Pattern, not a rule"]), fact: "Deserts are mostly found at the Tropics of Cancer and Capricorn (Oak National Academy).", words: [["pattern", "something that happens again and again"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, rounded or a pattern?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed" }, { id: "rnd", label: "Rounded or a pattern" }],
        items: [{ id: "eqh", label: "The Equator is halfway between the poles", icon: "paper", bin: "fix" }, { id: "can", label: "Cancer is north of the Equator", icon: "paper", bin: "fix" }, { id: "cap", label: "Capricorn is south of the Equator", icon: "paper", bin: "fix" }, { id: "deg", label: "The tropics are about 23.5 degrees away", icon: "ruler", bin: "rnd" }, { id: "dis", label: "It is about 40,000 km around the Equator", icon: "ruler", bin: "rnd" }, { id: "des", label: "Deserts are mostly found at the tropics", icon: "beads", bin: "rnd" }] }, SORTCFG) }, [
        Q("Which of these is fixed?", "The Equator is halfway between the poles", [["The tropics are exactly 23 degrees away", "false-certainty"], ["All deserts are at the tropics", "false-certainty"]], "Halfway.", "OAK-HEMI"),
        Q("Which of these is rounded?", "About 40,000 km around the Equator", [["The Equator is imaginary", "false-certainty"], ["Cancer is north of the Equator", "false-certainty"]], "About 40,000.", "NG-EQUATOR"),
        Q("What does 'mostly' tell you about deserts at the tropics?", "It is a pattern with exceptions", [["It is always true", "overclaim"], ["It is never true", "overclaim"]], "A pattern.", "OAK-HOT"),
        Q("Which tropic is in the Southern Hemisphere?", "Capricorn", [["Cancer", "place-swap"], ["Neither", "place-swap"]], "Capricorn.", "OAK-HOT"),
        Q("Which figure is rounded: 23 or 23.5?", "23", [["23.5", "word-guess"], ["Both are exact", "false-certainty"]], "23.", "SCHOOL-MAT"),
        Q("What is a pattern?", "Something that happens again and again", [["Something that never happens", "word-guess"], ["A kind of map", "word-guess"]], "Repeats.", "OAK-HOT", true)
      ])
    ]
  });
})();
