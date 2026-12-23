// Geography G14: Natural resources. 12 levels. Prefix gh.

function ghResourcesSVG(cap, n) {
  let s = tpBg(cap, "#e6eef5", "#eef3ec");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  const ST = 'stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
  if (n === 1) {
    // fossil fuels travel by ship, lorry and pipeline
    const ship = '<polygon points="50,120 150,120 136,142 64,142" fill="#8a4a9e" ' + ST + '/><rect x="76" y="100" width="40" height="20" fill="#fbfbf4" ' + ST + '/><rect x="94" y="88" width="10" height="12" fill="#c8761f" ' + ST + "/>";
    const lorry = '<rect x="170" y="108" width="50" height="26" fill="#2f5fd0" ' + ST + '/><rect x="220" y="116" width="22" height="18" fill="#17856b" ' + ST + '/><circle cx="184" cy="138" r="6" fill="' + INK + '"/><circle cx="230" cy="138" r="6" fill="' + INK + '"/>';
    const pipe = '<rect x="268" y="118" width="100" height="12" fill="#c8761f" ' + ST + '/><rect x="268" y="112" width="6" height="24" fill="#8a6a42" ' + ST + '/><rect x="362" y="112" width="6" height="24" fill="#8a6a42" ' + ST + "/>";
    const waves = '<path d="M30,148 Q42,142 54,148 T78,148 T102,148 T126,148 T150,148" fill="none" stroke="#2f5fd0" stroke-width="2"/>';
    let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + waves + ship + T(100, 164, "Ship", 11) + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + lorry + T(206, 164, "Lorry", 11) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + pipe + T(318, 164, "Pipeline", 11) + "</g>";
    return s + g + kCap(cap);
  }
  const sun = '<circle cx="62" cy="96" r="12" fill="#f0b429" ' + ST + '/><g stroke="#f0b429" stroke-width="2.4" stroke-linecap="round"><line x1="62" y1="74" x2="62" y2="68"/><line x1="62" y1="118" x2="62" y2="124"/><line x1="40" y1="96" x2="34" y2="96"/><line x1="84" y1="96" x2="90" y2="96"/></g>';
  const turb = '<line x1="110" y1="124" x2="110" y2="86" ' + ST + '/><line x1="110" y1="86" x2="110" y2="62" ' + ST + '/><line x1="110" y1="86" x2="92" y2="98" ' + ST + '/><line x1="110" y1="86" x2="128" y2="98" ' + ST + '/><circle cx="110" cy="86" r="3" fill="' + INK + '"/>';
  const tree = '<rect x="154" y="104" width="8" height="22" fill="#8a6a42" ' + ST + '/><circle cx="158" cy="94" r="18" fill="#5fa763" ' + ST + "/>";
  const coal = '<polygon points="232,126 240,100 262,96 276,112 268,128" fill="#3a3f48" ' + ST + '/><polygon points="248,104 258,102 262,110 252,114" fill="#5b616b"/>';
  const oil = '<path d="M300,76 C288,98 284,108 300,124 C316,108 312,98 300,76 Z" fill="#2b2b33" ' + ST + "/>";
  const flame = '<path d="M342,126 C328,122 328,104 338,94 C338,104 346,106 346,96 C356,108 358,122 342,126 Z" fill="#e0662f" ' + ST + "/>";
  let g = '<g data-seq="0/3" data-rise="6" data-ms="560"><rect x="26" y="44" width="168" height="130" rx="10" fill="#e7f1df" ' + ST + '/><rect x="206" y="44" width="168" height="130" rx="10" fill="#efe4d6" ' + ST + "/>" + T(110, 62, "Renewable", 12) + T(290, 62, "Non-renewable", 12) + "</g>";
  g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + sun + turb + tree + T(62, 150, "Sunlight", 10) + T(110, 150, "Wind", 10) + T(158, 150, "Timber", 10) + "</g>";
  g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + coal + oil + flame + T(254, 150, "Coal", 10) + T(300, 150, "Oil", 10) + T(342, 150, "Gas", 10) + "</g>";
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-RES", text: "National Curriculum in England, geography, key stage 2: describe and understand key aspects of human geography, including types of settlement and land use, economic activity including trade links, and the distribution of natural resources including energy, food, minerals and water (checked 23 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" },
    { id: "OAK-NR1", text: "Oak National Academy, Introducing natural resources (Year 5): natural resources are materials produced by the environment that humans can make use of (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/introducing-natural-resources" },
    { id: "OAK-NR2", text: "Oak National Academy, Identifying renewable and non-renewable energy sources (Year 5): over millions of years, heat and pressure hardened dead vegetation into coal; coal and other fossil fuels are non-renewable; power from sea tides is renewable (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/identifying-renewable-and-non-renewable-energy-sources" },
    { id: "OAK-MIN", text: "Oak National Academy, Economic minerals and their uses (Year 5): economic minerals are useful or valuable solid substances found in the Earth's crust; they are naturally occurring and cannot be made by humans (checked 23 Dec 2026).", url: "https://thenational.academy/teachers/programmes/geography-primary-ks2/units/natural-resources-what-are-they-where-are-they-found-why-are-they-important/lessons/economic-minerals-and-their-uses" },
    { id: "OAK-NRE", text: "Oak National Academy, Non-renewable energy sources (Year 5): non-renewable energy sources, such as fossil fuels, cannot be replaced and will eventually run out; gas, oil and coal are transported across the globe by ships, lorries and pipelines (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks2/units/energy-how-do-we-power-the-world/lessons/non-renewable-energy-sources" },
    { id: "OAK-EQ", text: "Oak National Academy, Energy use and climate change (Year 5): gas and coal are non-renewable; solar is renewable (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks2/units/energy-how-do-we-power-the-world/lessons/energy-use-and-climate-change" },
    { id: "OAK-KS3", text: "Oak National Academy, Natural resources: the things we use (Year 9): natural resources are materials or substances that come from nature and can be used by humans; non-renewable resources take millions of years to form and cannot be quickly replaced; renewable resources can be used again and again; sunlight is renewable, coal non-renewable; a common misconception is that all natural resources are natural and untouched by humans (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/natural-resources-the-things-we-use" },
    { id: "OAK-NUC", text: "Oak National Academy, Energy use around the world (Year 9): nuclear energy is a non-renewable energy source but not a fossil fuel (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/energy-use-around-the-world" },
    { id: "NG-RT", text: "National Geographic Education, Resource types: a renewable resource can replenish itself at the rate it is used; a nonrenewable resource has a limited supply; renewable resources include timber, wind and solar; nonrenewable resources include coal and natural gas (checked 23 Dec 2026).", url: "https://education.nationalgeographic.org/resource/resource-types/" },
    { id: "GS-ER", text: "Geological Society, Energy resources factsheet (via STEM Learning): coal, crude oil and natural gas are fossil fuels that form underground; they are non-renewable, so once used up they are gone for good; oil, gas, coal, wood, wind, sunlight and geothermal energy are natural resources used to produce heat and electricity (checked 23 Dec 2026).", url: "https://stem.org.uk/rxhwan" },
    { id: "GS-KS4", text: "Geological Society, Renewable energy factsheet (key stage 4): the fossil fuel share of primary energy consumption in the UK dropped from 91% in 1990 to 80% in 2017 (checked 23 Dec 2026; the figures are dated).", url: "https://www.geolsoc.org.uk/~/media/shared/documents/education%20and%20careers/Resources/FactSheets/Renewable%20Energy%20factsheet%20KS4.pdfla=en" },
    { id: "GS-NOTES", text: "Geological Society, Energy presentation teacher notes for key stage 2 (via STEM Learning): these notes list coal, gas, oil and nuclear power together as often called fossil fuels (checked 23 Dec 2026; this wording differs from Oak, which says nuclear is not a fossil fuel).", url: "https://stem.org.uk/system/files/elibrary-resources/2023/01/Energy%20presentation%20teacher%27s%20notes%20KS2.pdf" },
    { id: "RSC-RES", text: "Royal Society of Chemistry, Earth's resources (11 to 14): Guinea has the largest bauxite reserves while Australia is currently the world's largest producer; reserves are an estimate of the amount of a resource that has the capacity to be extracted in the future (checked 23 Dec 2026).", url: "https://edu.rsc.org/download?ac=532582" },
    { id: "LUMEN-SOIL", text: "CK-12 Earth Science via Lumen Learning (secondary): soil has a very slow renewal rate, so it is often counted as non-renewable (checked 23 Dec 2026, secondary source).", url: "https://courses.lumenlearning.com/earthscienceck12/wp-json/pressbooks/v2/chapters/834" },
    { id: "JOVE-NR", text: "JoVE science education (secondary): natural resources include water, sunlight, soil, air, plants, animals and minerals; sunlight, wind and water are renewable; fossil fuels and minerals take millions of years to form and cannot be replaced quickly (checked 23 Dec 2026, secondary source).", url: "https://www.jove.com/nl/science-education/v/19436/materials-humans-use" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-resources", subject: "social", geo: true, year: 5, strand: "Geography: Natural resources", title: "Natural resources", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "what-is-a-resource", [
        { say: "Natural resources are materials produced by the environment that people can make use of.", svg: tpCards("Natural resources", [["From nature", "Not made by people"], ["Useful", "People use them"]], ["#17856b", "#c8761f"]), fact: "Natural resources are materials produced by the environment that humans can make use of (Oak National Academy).", words: [["resource", "something useful that people can use"]] },
        { say: "Water, sunlight, soil, air, plants, animals and minerals are all natural resources.", svg: tpChain(["Water", "Sunlight", "Soil and minerals"]), fact: "Natural resources include water, sunlight, soil, air, plants, animals and minerals (JoVE, secondary).", words: [["mineral", "a solid substance found in nature"]] },
        { say: "Energy resources are natural resources too. Oil, gas, coal, wood, wind and sunlight can make heat and electricity.", svg: ghResourcesSVG("Energy resources", 0), predict: P("Which of these makes heat and electricity?", ["Coal", "A plastic toy"], 0, "Coal."), fact: "Oil, gas, coal, wood, wind, sunlight and geothermal energy are natural resources used to produce heat and electricity (Geological Society).", words: [["energy", "the power to make things work"]] },
        { say: "Geography studies where resources are found. That is their distribution. Food, energy, minerals and water all matter.", svg: tpCards("Distribution", [["Where", "Resources are found"], ["Types", "Energy, food, minerals, water"]], ["#2f5fd0", "#8a4a9e"]), fact: "Pupils learn about the distribution of natural resources including energy, food, minerals and water (National Curriculum).", words: [["distribution", "how something is spread out"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Natural or made?", hint: "Does it come from nature?",
        bins: [{ id: "n", label: "Natural resource" }, { id: "m", label: "Made by people" }],
        items: [{ id: "a", label: "Water", icon: "waves", bin: "n" }, { id: "b", label: "Coal", icon: "block", bin: "n" }, { id: "c", label: "Sunlight", icon: "paper", bin: "n" }, { id: "d", label: "A plastic toy", icon: "block", bin: "m" }, { id: "e", label: "A brick wall", icon: "home", bin: "m" }, { id: "f", label: "A pencil case", icon: "pen", bin: "m" }] }, SORTCFG) }, [
        Q("What are natural resources?", "Materials produced by the environment that people can use", [["Things made in factories", "word-guess"], ["Only gold and silver", "word-guess"]], "From the environment.", "OAK-NR1"),
        Q("Which of these is a natural resource?", "Sunlight", [["A plastic toy", "word-guess"], ["A phone case", "word-guess"]], "Sunlight.", "JOVE-NR"),
        Q("Which natural resource can make heat and electricity?", "Coal", [["A pencil", "word-guess"], ["A toy car", "word-guess"]], "Coal.", "GS-ER"),
        Q("Is wood a natural resource used for energy?", "Yes", [["No", "false-certainty"], ["Only in factories", "false-certainty"]], "Yes.", "GS-ER"),
        Q("What does distribution mean here?", "How resources are spread out", [["How heavy they are", "word-guess"], ["How old they are", "word-guess"]], "Spread out.", "NC-RES"),
        Q("What does resource mean?", "Something useful that people can use", [["Something broken", "word-guess"], ["Something very old", "word-guess"]], "Useful.", "OAK-NR1", true)
      ]),
      lv(2, "observe", "renewable-or-not", [
        { say: "Some resources are renewable. They can replenish themselves as fast as we use them. Timber, wind and solar are examples.", svg: ghResourcesSVG("Two kinds", 0), fact: "A renewable resource can replenish itself at the rate it is used; renewable resources include timber, wind and solar (National Geographic Education).", words: [["renewable", "able to be replaced as fast as it is used"]] },
        { say: "Some are non-renewable. Their supply is limited. Coal and natural gas are examples.", svg: tpCards("Non-renewable", [["Limited supply", "Can run out"], ["Examples", "Coal, natural gas"]], ["#8a4a9e", "#c8432f"]), predict: P("Which is non-renewable?", ["Coal", "Wind"], 0, "Coal."), fact: "A nonrenewable resource has a limited supply; examples include coal and natural gas (National Geographic Education).", words: [["limited", "only so much and no more"]] },
        { say: "Solar power is renewable. Gas and coal are non-renewable.", svg: tpCards("Check", [["Solar", "Renewable"], ["Gas and coal", "Non-renewable"]], ["#17856b", "#8a4a9e"]), fact: "Gas and coal are non-renewable; solar is renewable (Oak National Academy).", words: [["solar", "from the Sun"]] },
        { say: "Power from sea tides is renewable. Fossil fuels are non-renewable.", svg: tpChain(["Sea tides", "Renewable", "Fossil fuels: non-renewable"]), fact: "Power from sea tides is renewable; fossil fuels are non-renewable (Oak National Academy).", words: [["fossil fuel", "coal, oil or gas formed underground over a very long time"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Renewable or non-renewable?", hint: "Does it replenish, or run out?",
        bins: [{ id: "r", label: "Renewable" }, { id: "n", label: "Non-renewable" }],
        items: [{ id: "a", label: "Sunlight", icon: "paper", bin: "r" }, { id: "b", label: "Wind", icon: "waves", bin: "r" }, { id: "c", label: "Timber", icon: "block", bin: "r" }, { id: "d", label: "Coal", icon: "block", bin: "n" }, { id: "e", label: "Natural gas", icon: "waves", bin: "n" }, { id: "f", label: "Oil", icon: "waves", bin: "n" }] }, SORTCFG) }, [
        Q("Which is a renewable resource?", "Wind", [["Coal", "word-guess"], ["Natural gas", "word-guess"]], "Wind.", "NG-RT"),
        Q("Which is a non-renewable resource?", "Coal", [["Sunlight", "word-guess"], ["Timber", "word-guess"]], "Coal.", "NG-RT"),
        Q("What does non-renewable mean?", "It has a limited supply", [["It can never be used", "word-guess"], ["It is always free", "word-guess"]], "Limited supply.", "NG-RT"),
        Q("Is solar renewable?", "Yes", [["No", "false-certainty"], ["Only at night", "false-certainty"]], "Yes.", "OAK-EQ"),
        Q("Is power from sea tides renewable?", "Yes", [["No", "false-certainty"], ["Only in winter", "false-certainty"]], "Yes.", "OAK-NR2"),
        Q("What is a fossil fuel?", "Coal, oil or gas formed underground over a very long time", [["A fuel made in a day", "word-guess"], ["A kind of wind", "word-guess"]], "Underground, very long time.", "GS-ER", true)
      ]),
      lv(3, "infer", "why-fossil-fuels-run-out", [
        { say: "Coal began as dead plants. Over millions of years, heat and pressure hardened them into coal.", svg: tpChain(["Dead plants", "Buried", "Heat and pressure", "Coal"]), fact: "Over millions of years, heat and pressure hardened dead vegetation into coal (Oak National Academy).", words: [["pressure", "a strong pushing force"]] },
        { say: "Coal, crude oil and natural gas all form underground.", svg: tpCards("Underground", [["Coal", "From plants"], ["Oil and gas", "Underground"]], ["#3a3f48", "#c8761f"]), predict: P("Where do fossil fuels form?", ["Underground", "In clouds"], 0, "Underground."), fact: "Coal, crude oil and natural gas are fossil fuels. They all form underground (Geological Society).", words: [["crude oil", "oil as it comes out of the ground"]] },
        { say: "It takes millions of years to form them. We use them much faster. So they cannot be quickly replaced.", svg: tpCards("Fast and slow", [["Forming", "Millions of years"], ["Using", "Much faster"]], ["#2f5fd0", "#c8432f"]), fact: "Non-renewable resources take millions of years to form and cannot be quickly replaced (Oak National Academy).", words: [["replace", "to put something new in the place of the old"]] },
        { say: "Once they are used up, they are gone for good. That is why they are called finite.", svg: tpChain(["Use them", "Used up", "Gone for good"]), fact: "Fossil fuels are non-renewable: once we have used them up, they are gone for good (Geological Society).", words: [["finite", "having an end; not able to last forever"]] }
      ], { engine: "explain", cfg: { title: "Why fossil fuels run out", hint: "Slow to form, fast to use.", cases: [
        { story: "Resources: how coal formed.", slots: [
          SL("Coal began as dead...", "plants", [["stones", "material-guess"], ["fish bones", "material-guess"]], "Plants."),
          SL("They were hardened by heat and...", "pressure", [["wind", "word-guess"], ["music", "word-guess"]], "Pressure."),
          SL("This took...", "millions of years", [["one afternoon", "number-swap"], ["a week", "number-swap"]], "Millions of years."),
          SL("So coal is...", "non-renewable", [["renewable", "word-guess"], ["unlimited", "word-guess"]], "Non-renewable.")] },
        { story: "Resources: running out.", slots: [
          SL("Fossil fuels form much more slowly than we...", "use them", [["find them", "word-guess"], ["name them", "word-guess"]], "Use them."),
          SL("Once used up they are gone for...", "good", [["a day", "word-guess"], ["a year", "word-guess"]], "For good."),
          SL("Finite means having an...", "end", [["owner", "word-guess"], ["echo", "word-guess"]], "End."),
          SL("Fossil fuels form...", "underground", [["in the air", "place-swap"], ["in lakes only", "place-swap"]], "Underground.")] }
      ] } }, [
        Q("What did coal begin as?", "Dead plants", [["Seashells", "material-guess"], ["Sand", "material-guess"]], "Dead plants.", "OAK-NR2"),
        Q("What hardened dead plants into coal?", "Heat and pressure", [["Wind and rain", "word-guess"], ["Sunlight alone", "word-guess"]], "Heat and pressure.", "OAK-NR2"),
        Q("How long does it take to form fossil fuels?", "Millions of years", [["A few days", "number-swap"], ["A few weeks", "number-swap"]], "Millions of years.", "OAK-KS3"),
        Q("Why are fossil fuels called non-renewable?", "They cannot be quickly replaced", [["They are very small", "word-guess"], ["They are very clean", "word-guess"]], "Cannot be replaced quickly.", "OAK-KS3"),
        Q("What does finite mean?", "Having an end", [["Never ending", "word-guess"], ["Very cheap", "word-guess"]], "Having an end.", "OAK-NRE"),
        Q("What does pressure mean?", "A strong pushing force", [["A kind of water", "word-guess"], ["A cold wind", "word-guess"]], "Pushing force.", "OAK-NR2", true)
      ]),
      lv(4, "evidence", "check-resource-claims", [
        { say: "Claim one: all natural resources are untouched by people. Oak lists this as a misconception.", svg: tpCards("Misconception", [["Claim", "Untouched by people"], ["Truth", "People change and use them"]], ["#c8432f", "#17856b"]), fact: "A common misconception is that all natural resources are natural and untouched by humans (Oak National Academy).", words: [["misconception", "an idea that sounds right but is wrong"]] },
        { say: "Claim two: coal is renewable. Oak says coal is non-renewable.", svg: tpCards("Coal", [["Renewable?", "No"], ["Non-renewable", "Yes"]], ["#c8432f", "#17856b"]), fact: "Coal is a non-renewable resource (Oak National Academy).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim three: non-renewable resources never run out. They are finite and will eventually run out.", svg: tpChain(["Limited supply", "Used over time", "Run out"]), fact: "Non-renewable energy sources cannot be replaced and will eventually run out (Oak National Academy).", words: [["eventually", "at last, after a long time"]] },
        { say: "Claim four: sunlight is a resource that runs out when we use it. Sunlight is renewable.", svg: tpCards("Sunlight", [["Used up?", "No"], ["Type", "Renewable"]], ["#c8761f", "#17856b"]), fact: "Sunlight is a renewable resource (Oak National Academy).", words: [["evidence", "facts that show something is true"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Resources: Abe says all natural resources are untouched by humans.", "Is Abe right?", "No, people mine, harvest and change them", [["Yes, never touched", "overclaim"], ["Yes, they are all wild", "overclaim"]], "Misconception.", "OAK-KS3"),
        CL("Resources: Bea says coal is renewable.", "Is Bea right?", "No, coal is non-renewable", [["Yes, it regrows", "overclaim"], ["Yes, in a week", "overclaim"]], "Non-renewable.", "OAK-KS3"),
        CL("Resources: Cy says non-renewable resources will never run out.", "Is Cy right?", "No, they will eventually run out", [["Yes, they last forever", "overclaim"], ["Yes, nature refills them daily", "overclaim"]], "Will run out.", "OAK-NRE")
      ] } }, [
        Q("Are all natural resources untouched by humans?", "No", [["Yes", "false-certainty"], ["Yes, all of them", "false-certainty"]], "No.", "OAK-KS3"),
        Q("Is coal renewable?", "No", [["Yes", "false-certainty"], ["Yes, in a year", "false-certainty"]], "No.", "OAK-KS3"),
        Q("Will non-renewable resources run out?", "Yes, eventually", [["No, never", "false-certainty"], ["Only in winter", "false-certainty"]], "Eventually.", "OAK-NRE"),
        Q("Is sunlight renewable?", "Yes", [["No", "false-certainty"], ["Only on holiday", "false-certainty"]], "Yes.", "OAK-KS3"),
        Q("What is a misconception?", "An idea that sounds right but is wrong", [["A true fact", "word-guess"], ["A kind of map", "word-guess"]], "Wrong idea.", "OAK-KS3"),
        Q("What does eventually mean?", "At last, after a long time", [["Right now", "word-guess"], ["Never", "word-guess"]], "After a long time.", "OAK-NRE", true)
      ]),
      lv(5, "explain", "why-renewable-lasts", [
        { say: "A renewable resource replenishes itself at the rate we use it. Wind and sunlight keep coming.", svg: tpChain(["Use it", "It comes back", "Keeps going"]), fact: "A renewable resource can replenish itself at the rate it is used (National Geographic Education).", words: [["replenish", "to fill up again"]] },
        { say: "Timber is renewable because trees can grow again. But only if we do not cut them faster than they regrow.", svg: tpCards("Timber", [["Trees regrow", "Renewable"], ["Cut too fast", "Not replaced in time"]], ["#17856b", "#c8432f"]), predict: P("Timber stays renewable only if...", ["Trees regrow as fast as we use them", "We cut as many as we like"], 0, "Regrow at the rate used."), fact: "A renewable resource replenishes itself at the rate it is used; timber is an example (National Geographic Education).", words: [["timber", "wood from trees used for building"]] },
        { say: "Fossil fuels cannot do this. They take millions of years, so using them faster than they form means a limited supply.", svg: tpCards("Fossil fuels", [["Forming", "Millions of years"], ["Using", "Much faster"]], ["#8a4a9e", "#c8432f"]), fact: "A nonrenewable resource has a limited supply (National Geographic Education).", words: [["supply", "the amount available"]] },
        { say: "So renewable means it can last. Non-renewable means it can run out. The rate matters.", svg: tpChain(["Rate of use", "Rate of renewal", "Lasts or runs out"]), fact: "Renewable resources can be used again and again (Oak National Academy).", words: [["rate", "how fast something happens"]] }
      ], { engine: "explain", cfg: { title: "Why renewable lasts", hint: "It depends on the rate.", cases: [
        { story: "Resources: the rate.", slots: [
          SL("A renewable resource replenishes at the rate it is...", "used", [["named", "word-guess"], ["drawn", "word-guess"]], "Used."),
          SL("Timber is renewable if trees...", "regrow as fast as we cut", [["never grow", "false-certainty"], ["are all cut at once", "false-certainty"]], "Regrow in time."),
          SL("Wind and sunlight keep...", "coming", [["running out", "false-certainty"], ["stopping", "false-certainty"]], "Coming."),
          SL("Replenish means to fill up...", "again", [["never", "word-guess"], ["once", "word-guess"]], "Again.")] },
        { story: "Resources: why non-renewable runs out.", slots: [
          SL("Fossil fuels take...", "millions of years to form", [["a day to form", "number-swap"], ["a week to form", "number-swap"]], "Millions of years."),
          SL("We use them...", "much faster", [["much slower", "time-direction"], ["never", "false-certainty"]], "Faster."),
          SL("So the supply is...", "limited", [["endless", "false-certainty"], ["invisible", "word-guess"]], "Limited."),
          SL("Supply means the amount...", "available", [["wasted", "word-guess"], ["hidden", "word-guess"]], "Available.")] }
      ] } }, [
        Q("What does a renewable resource do?", "Replenishes itself at the rate it is used", [["Runs out in a week", "false-certainty"], ["Takes millions of years to form", "false-certainty"]], "Replenishes.", "NG-RT"),
        Q("When is timber renewable?", "When trees regrow as fast as they are used", [["When all trees are cut at once", "false-certainty"], ["Never", "false-certainty"]], "Rate matters.", "NG-RT"),
        Q("Why can fossil fuels run out?", "They form far more slowly than we use them", [["They are too heavy", "overclaim"], ["They are invisible", "overclaim"]], "Slow to form.", "OAK-KS3"),
        Q("What does replenish mean?", "To fill up again", [["To throw away", "word-guess"], ["To break down", "word-guess"]], "Fill again.", "NG-RT"),
        Q("What does timber mean?", "Wood from trees used for building", [["A kind of rock", "material-guess"], ["Frozen water", "material-guess"]], "Wood.", "NG-RT"),
        Q("What does supply mean?", "The amount available", [["The amount wasted", "word-guess"], ["The amount hidden", "word-guess"]], "Available amount.", "NG-RT", true)
      ]),
      lv(6, "compare", "fossil-or-other", [
        { say: "Compare energy resources. Coal, oil and natural gas are fossil fuels.", svg: tpCards("Fossil fuels", [["Coal", "From plants"], ["Oil and gas", "Underground"]], ["#3a3f48", "#c8761f"]), fact: "Coal, crude oil and natural gas are fossil fuels (Geological Society).", words: [["compare", "to look at how things are alike and different"]] },
        { say: "Wood, wind and sunlight are energy resources too, but they are not fossil fuels.", svg: ghResourcesSVG("Energy resources", 0), predict: P("Is wind a fossil fuel?", ["No", "Yes"], 0, "No."), fact: "Oil, gas, coal, wood, wind, sunlight and geothermal energy are natural resources used to produce heat and electricity (Geological Society).", words: [["geothermal", "using heat from inside the Earth"]] },
        { say: "Nuclear energy is non-renewable, but it is not a fossil fuel. So non-renewable and fossil fuel are not the same thing.", svg: tpCards("Careful", [["Fossil fuels", "Non-renewable"], ["Nuclear", "Not a fossil fuel"]], ["#c8761f", "#8a4a9e"]), fact: "Nuclear energy is a non-renewable energy source but not a fossil fuel (Oak National Academy).", words: [["nuclear", "energy from the centre of atoms"]] },
        { say: "Gas, oil and coal travel across the globe by ship, lorry and pipeline.", svg: ghResourcesSVG("On the move", 1), fact: "Gas, oil and coal are transported across the globe by ships, lorries and pipelines (Oak National Academy).", words: [["transport", "to carry from one place to another"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fossil fuel or not?", hint: "Coal, oil and gas are fossil fuels.",
        bins: [{ id: "f", label: "Fossil fuel" }, { id: "o", label: "Not a fossil fuel" }],
        items: [{ id: "a", label: "Coal", icon: "block", bin: "f" }, { id: "b", label: "Crude oil", icon: "waves", bin: "f" }, { id: "c", label: "Natural gas", icon: "waves", bin: "f" }, { id: "d", label: "Wind", icon: "waves", bin: "o" }, { id: "e", label: "Sunlight", icon: "paper", bin: "o" }, { id: "f", label: "Wood", icon: "block", bin: "o" }] }, SORTCFG) }, [
        Q("Which of these is a fossil fuel?", "Coal", [["Wind", "word-guess"], ["Sunlight", "word-guess"]], "Coal.", "GS-ER"),
        Q("Which is not a fossil fuel?", "Wind", [["Crude oil", "word-guess"], ["Natural gas", "word-guess"]], "Wind.", "GS-ER"),
        Q("Is nuclear energy a fossil fuel?", "No", [["Yes", "false-certainty"], ["Yes, it is coal", "false-certainty"]], "No.", "OAK-NUC"),
        Q("Is nuclear energy renewable?", "No", [["Yes", "false-certainty"], ["Only in summer", "false-certainty"]], "No.", "OAK-NUC"),
        Q("How are gas, oil and coal moved around the world?", "By ships, lorries and pipelines", [["By kite", "false-certainty"], ["By balloon only", "false-certainty"]], "Ships, lorries, pipelines.", "OAK-NRE"),
        Q("What does transport mean?", "To carry from one place to another", [["To dig a hole", "word-guess"], ["To count", "word-guess"]], "Carry.", "OAK-NRE", true)
      ]),
      lv(7, "calculate", "resource-sums", [
        { say: "In 1990 fossil fuels were 91% of the UK's primary energy. By 2017 they were 80%. 91 minus 80 is 11 percentage points less. These figures are dated.", svg: tpChain(["91%", "- 80%", "11 points less"]), predict: P("What is 91 - 80?", ["11", "171", "1"], 0, "11."), fact: "The fossil fuel share of primary energy consumption dropped from 91% in 1990 to 80% in 2017 (Geological Society, dated figures).", words: [["percent", "out of every 100"]] },
        { say: "So in 2017, 100 minus 80 means 20 out of every 100 came from other sources.", svg: tpChain(["100", "- 80 fossil", "20 other"]), predict: P("What is 100 - 80?", ["20", "180", "80"], 0, "20."), fact: "Our sum from the 80% figure in 2017 (Geological Society).", words: [["other", "not the same"]] },
        { say: "In 1990 the other share was 100 minus 91, which is 9. From 9 to 20 is 11 more.", svg: tpChain(["9 in 1990", "+ 11", "20 in 2017"]), fact: "Our sums from the 91% and 80% figures (Geological Society).", words: [["share", "a part of a whole"]] },
        { say: "Count examples. Three renewable examples (sunlight, wind, timber) plus three non-renewable (coal, oil, gas) is 6.", svg: tpChain(["3 renewable", "+ 3 non-renewable", "6 examples"]), fact: "Timber, wind and solar are renewable; coal and natural gas are non-renewable (National Geographic Education).", words: [["total", "all of them added together"]] }
      ], { engine: "predict", cfg: { title: "Resource sums", beats: [
        { say: "Fossil fuels were 91% in 1990 and 80% in 2017. How many points less?", svg: tpChain(["91 - 80", "?"]), reveal: tpChain(["91 - 80", "11 points"]), predict: P("How many points?", ["11", "171", "1"], 0, "11.") },
        { say: "Fossil fuels were 80% in 2017. What share was other sources?", svg: tpChain(["100 - 80", "?"]), reveal: tpChain(["100 - 80", "20%"]), predict: P("What percent?", ["20", "180", "80"], 0, "20.") },
        { say: "Three renewable and three non-renewable examples. How many in all?", svg: tpChain(["3 + 3", "?"]), reveal: tpChain(["3 + 3", "6 examples"]), predict: P("How many?", ["6", "9", "33"], 0, "6.") }
      ] } }, [
        Q("What is 91 minus 80?", "11", [["171", "calc-slip"], ["1", "calc-slip"]], "11.", "GS-KS4"),
        Q("What is 100 minus 80?", "20", [["180", "calc-slip"], ["80", "calc-slip"]], "20.", "GS-KS4"),
        Q("What is 100 minus 91?", "9", [["191", "calc-slip"], ["91", "calc-slip"]], "9.", "GS-KS4"),
        Q("What is 3 plus 3?", "6", [["9", "calc-slip"], ["33", "calc-slip"]], "6.", "NG-RT"),
        Q("What was the UK fossil fuel share in 2017 in this factsheet?", "80%", [["8%", "number-swap"], ["91%", "number-swap"]], "80%.", "GS-KS4"),
        Q("What does share mean?", "A part of a whole", [["The whole", "word-guess"], ["A kind of weather", "word-guess"]], "A part.", "GS-KS4", true)
      ]),
      lv(8, "interpret", "read-resource-clues", [
        { say: "Clues tell us if a resource is renewable. Can it be used again and again?", svg: tpCards("Clue", [["Used again and again", "Renewable"], ["Replenishes itself", "Renewable"]], ["#17856b", "#2f5fd0"]), fact: "Renewable resources can be used again and again (Oak National Academy).", words: [["clue", "a piece of evidence"]] },
        { say: "Other clues point to non-renewable. Takes millions of years to form. Cannot be quickly replaced.", svg: tpCards("Clue", [["Millions of years to form", "Non-renewable"], ["Limited supply", "Non-renewable"]], ["#8a4a9e", "#c8432f"]), predict: P("Takes millions of years to form points to...", ["Non-renewable", "Renewable"], 0, "Non-renewable."), fact: "Non-renewable resources take millions of years to form and cannot be quickly replaced (Oak National Academy).", words: [["quickly", "in a short time"]] },
        { say: "Economic minerals are useful or valuable solid substances found in the Earth's crust.", svg: tpCards("Minerals", [["Where", "Earth's crust"], ["Made by people?", "No, natural"]], ["#c8761f", "#17856b"]), fact: "Economic minerals are useful or valuable solid substances found in the Earth's crust and cannot be made by humans (Oak National Academy).", words: [["crust", "the hard outer layer of the Earth"]] },
        { say: "Minerals take millions of years to form, so they are non-renewable.", svg: tpChain(["Solid in the crust", "Millions of years", "Non-renewable"]), fact: "Fossil fuels and minerals take millions of years to form and cannot be replaced quickly (JoVE, secondary).", words: [["valuable", "worth a lot"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Which clue?", hint: "Renewable clue or non-renewable clue?",
        bins: [{ id: "r", label: "Renewable clue" }, { id: "n", label: "Non-renewable clue" }],
        items: [{ id: "a", label: "Can be used again and again", icon: "paper", bin: "r" }, { id: "b", label: "Replenishes at the rate it is used", icon: "paper", bin: "r" }, { id: "c", label: "Timber, wind, solar", icon: "paper", bin: "r" }, { id: "d", label: "Takes millions of years to form", icon: "ruler", bin: "n" }, { id: "e", label: "Has a limited supply", icon: "ruler", bin: "n" }, { id: "f", label: "Coal and natural gas", icon: "ruler", bin: "n" }] }, SORTCFG) }, [
        Q("Used again and again points to which kind?", "Renewable", [["Non-renewable", "false-certainty"], ["Neither", "false-certainty"]], "Renewable.", "OAK-KS3"),
        Q("Takes millions of years to form points to which kind?", "Non-renewable", [["Renewable", "false-certainty"], ["Neither", "false-certainty"]], "Non-renewable.", "OAK-KS3"),
        Q("What are economic minerals?", "Useful or valuable solid substances found in the Earth's crust", [["Things made in factories", "word-guess"], ["Kinds of weather", "word-guess"]], "Solid substances in the crust.", "OAK-MIN"),
        Q("Can humans make economic minerals?", "No, they are naturally occurring", [["Yes, in a week", "false-certainty"], ["Yes, with water", "false-certainty"]], "No.", "OAK-MIN"),
        Q("What is the crust?", "The hard outer layer of the Earth", [["The centre of the Earth", "word-guess"], ["The sky", "word-guess"]], "Outer layer.", "OAK-MIN"),
        Q("What does valuable mean?", "Worth a lot", [["Worth nothing", "word-guess"], ["Very small", "word-guess"]], "Worth a lot.", "OAK-MIN", true)
      ]),
      lv(9, "distinguish", "why-resource-sources-differ", [
        { say: "Sources do not always sort resources the same way. Soil has a very slow renewal rate, so one source counts it as non-renewable.", svg: tpCards("Soil", [["Slow to renew", "Often non-renewable"], ["Others", "List it as a resource"]], ["#8a6a42", "#2f5fd0"]), fact: "Soil has a very slow renewal rate, so it is often counted as non-renewable (CK-12 via Lumen Learning, secondary).", words: [["renewal", "the act of making something new again"]] },
        { say: "One teacher-notes sheet lists nuclear power among fossil fuels. Oak says nuclear is not a fossil fuel. When sources disagree, check the more careful one.", svg: tpCards("Nuclear", [["One sheet", "Lists it with fossil fuels"], ["Oak", "Not a fossil fuel"]], ["#c8432f", "#17856b"]), predict: P("Which source is correct about nuclear?", ["Oak: not a fossil fuel", "The sheet that groups it"], 0, "Not a fossil fuel."), fact: "Nuclear energy is non-renewable but not a fossil fuel (Oak National Academy); one teacher-notes sheet groups it with fossil fuels (Geological Society notes).", words: [["source", "where information comes from"]] },
        { say: "Reserves and production are different. Guinea has the largest bauxite reserves. Australia is currently the largest producer.", svg: tpCards("Bauxite", [["Largest reserves", "Guinea"], ["Largest producer", "Australia"]], ["#2f5fd0", "#c8761f"]), fact: "Guinea has the largest bauxite reserves while Australia is currently the world's largest producer (Royal Society of Chemistry).", words: [["reserves", "an estimate of the amount that can be taken out in future"]] },
        { say: "Even a dated figure can mislead. The 80% fossil fuel share is from 2017, so check the year.", svg: tpChain(["Figure", "Which year?", "Check before using"]), fact: "The 91% and 80% figures are for 1990 and 2017 (Geological Society).", words: [["dated", "from an earlier time"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Resources: Dev says the country with the largest reserves is always the largest producer.", "Is Dev right?", "No, Guinea has the largest bauxite reserves but Australia produces most", [["Yes, always the same country", "overclaim"], ["Yes, reserves equal production", "overclaim"]], "Different things.", "RSC-RES"),
        CL("Resources: Eve says nuclear energy is a fossil fuel.", "Is Eve right?", "No, Oak says it is non-renewable but not a fossil fuel", [["Yes, it is coal", "overclaim"], ["Yes, it is oil", "overclaim"]], "Not a fossil fuel.", "OAK-NUC"),
        CL("Resources: Fin says every source counts soil as renewable.", "Is Fin right?", "No, one source says its renewal is so slow it is often counted non-renewable", [["Yes, all sources agree", "overclaim"], ["Yes, it renews in a day", "overclaim"]], "Sources differ.", "LUMEN-SOIL")
      ] } }, [
        Q("Which country has the largest bauxite reserves?", "Guinea", [["Australia", "place-swap"], ["Venezuela", "place-swap"]], "Guinea.", "RSC-RES"),
        Q("Which country is currently the largest bauxite producer?", "Australia", [["Guinea", "place-swap"], ["Venezuela", "place-swap"]], "Australia.", "RSC-RES"),
        Q("What are reserves?", "An estimate of the amount that can be taken out in future", [["Resources already used up", "word-guess"], ["A type of weather", "word-guess"]], "Future estimate.", "RSC-RES"),
        Q("Is nuclear energy a fossil fuel according to Oak?", "No", [["Yes", "false-certainty"], ["Yes, it is gas", "false-certainty"]], "No.", "OAK-NUC"),
        Q("Why is soil sometimes counted as non-renewable?", "It renews very slowly", [["It is made in a day", "overclaim"], ["It is a fossil fuel", "overclaim"]], "Slow renewal.", "LUMEN-SOIL"),
        Q("What does dated mean for a figure?", "From an earlier time", [["Always right", "word-guess"], ["Written by a child", "word-guess"]], "Earlier time.", "GS-KS4", true)
      ]),
      lv(10, "imagine", "follow-a-resource", [
        { say: "Follow a lump of coal. It formed underground from dead plants over millions of years.", svg: tpChain(["Dead plants", "Millions of years", "Coal underground"]), fact: "Over millions of years, heat and pressure hardened dead vegetation into coal (Oak National Academy).", words: [["underground", "below the surface of the Earth"]] },
        { say: "People take it out of the ground. Coal is a solid found in the Earth's crust.", svg: tpCards("Digging", [["Where", "Under the surface"], ["Type", "Fossil fuel"]], ["#3a3f48", "#c8761f"]), predict: P("How might coal travel around the world?", ["By ship, lorry or pipeline", "By bird"], 0, "Ship, lorry or pipeline."), fact: "Gas, oil and coal are transported across the globe by ships, lorries and pipelines (Oak National Academy).", words: [["extract", "to take out"]] },
        { say: "It travels by ship across the sea, by lorry on the road, or oil and gas by pipeline.", svg: ghResourcesSVG("On the move", 1), fact: "Gas, oil and coal are transported by ships, lorries and pipelines (Oak National Academy).", words: [["pipeline", "a long tube for carrying oil or gas"]] },
        { say: "At the end it is burned to give heat and electricity. And that coal cannot be used again.", svg: tpChain(["Burned", "Heat and electricity", "Gone for good"]), fact: "Fossil fuels are used to produce heat and electricity; once used up they are gone for good (Geological Society).", words: [["electricity", "a form of energy used for power"]] }
      ], { engine: "explain", cfg: { title: "Follow the coal", hint: "From plants to power.", cases: [
        { story: "Resources: the journey of coal.", slots: [
          SL("Coal started as dead...", "plants", [["fish", "material-guess"], ["sand", "material-guess"]], "Plants."),
          SL("It formed...", "underground", [["in the clouds", "place-swap"], ["on a mountain top", "place-swap"]], "Underground."),
          SL("It travels by ship, lorry or...", "pipeline", [["kite", "word-guess"], ["raft only", "word-guess"]], "Pipeline."),
          SL("When burned it gives heat and...", "electricity", [["snow", "word-guess"], ["rain", "word-guess"]], "Electricity.")] },
        { story: "Resources: what happens next.", slots: [
          SL("Once burned the coal is...", "gone for good", [["back next week", "false-certainty"], ["still there", "false-certainty"]], "Gone."),
          SL("That is why coal is...", "non-renewable", [["renewable", "word-guess"], ["unlimited", "word-guess"]], "Non-renewable."),
          SL("A renewable choice is...", "wind or sunlight", [["more coal", "word-guess"], ["more oil", "word-guess"]], "Wind or sunlight."),
          SL("Fossil fuels travel by ship, lorry and...", "pipeline", [["bicycle", "word-guess"], ["rowing boat", "word-guess"]], "Pipeline.")] }
      ] } }, [
        Q("What did coal begin as?", "Dead plants", [["Sand", "material-guess"], ["Fish", "material-guess"]], "Dead plants.", "OAK-NR2"),
        Q("How is coal moved around the globe?", "By ships and lorries", [["By kites", "false-certainty"], ["By balloons only", "false-certainty"]], "Ships and lorries.", "OAK-NRE"),
        Q("How are oil and gas often moved?", "By pipelines", [["By bicycle", "false-certainty"], ["By hand", "false-certainty"]], "Pipelines.", "OAK-NRE"),
        Q("What can burned coal give?", "Heat and electricity", [["Rain only", "false-certainty"], ["Snow", "false-certainty"]], "Heat and electricity.", "GS-ER"),
        Q("What happens to coal once it is used up?", "It is gone for good", [["It grows back next week", "false-certainty"], ["It turns into wind", "false-certainty"]], "Gone.", "GS-ER"),
        Q("What does pipeline mean?", "A long tube for carrying oil or gas", [["A kind of boat", "word-guess"], ["A mountain path", "word-guess"]], "Tube.", "OAK-NRE", true)
      ]),
      lv(11, "connect", "resources-joined-up", [
        { say: "Resources link to earlier stops. Forests, a biome, give timber. Timber is renewable.", svg: tpChain(["Forest biome", "Timber", "Renewable"]), fact: "Timber is a renewable resource (National Geographic Education).", words: [["connect", "to join ideas together"]] },
        { say: "Minerals come from the Earth's crust, which links to rocks and volcanoes. They cannot be made by humans.", svg: tpCards("Under our feet", [["Crust", "Minerals found here"], ["Not made", "Naturally occurring"]], ["#c8761f", "#8a4a9e"]), predict: P("Where are economic minerals found?", ["In the Earth's crust", "Only in the sky"], 0, "Earth's crust."), fact: "Economic minerals are found in the Earth's crust (Oak National Academy).", words: [["crust", "the hard outer layer of the Earth"]] },
        { say: "Water is a resource too. Sunlight and wind are renewable energy resources, so places with lots of sun or wind may use them.", svg: tpChain(["Water", "Sunlight", "Wind"]), fact: "Water, sunlight, soil, air, plants, animals and minerals are natural resources; sunlight, wind and water are renewable (JoVE, secondary).", words: [["location", "the place where something is"]] },
        { say: "Resources are not spread evenly. That is why countries trade them, and that is the next stop.", svg: tpCards("Spread unevenly", [["Resources", "Found in some places"], ["Next", "Trade"]], ["#2f5fd0", "#17856b"]), fact: "Guinea has the largest bauxite reserves while Australia is currently the largest producer (Royal Society of Chemistry).", words: [["trade", "buying and selling goods between places"]] }
      ], { engine: "explain", cfg: { title: "Joining resources", hint: "Biomes, crust, trade.", cases: [
        { story: "Resources: joining the ideas.", slots: [
          SL("Forests give us...", "timber", [["coal only", "word-guess"], ["oil", "word-guess"]], "Timber."),
          SL("Timber is...", "renewable", [["non-renewable", "word-guess"], ["a fossil fuel", "word-guess"]], "Renewable."),
          SL("Minerals are found in the Earth's...", "crust", [["clouds", "place-swap"], ["rivers only", "place-swap"]], "Crust."),
          SL("Minerals cannot be made by...", "humans", [["volcanoes", "word-guess"], ["rivers", "word-guess"]], "Humans.")] },
        { story: "Resources: where they are.", slots: [
          SL("Resources are spread...", "unevenly", [["evenly everywhere", "false-certainty"], ["only at the poles", "false-certainty"]], "Unevenly."),
          SL("So countries may...", "trade them", [["ignore them", "word-guess"], ["hide them", "word-guess"]], "Trade."),
          SL("Guinea has the most bauxite...", "reserves", [["factories", "word-guess"], ["rivers", "word-guess"]], "Reserves."),
          SL("Australia currently...", "produces the most", [["has no bauxite", "false-certainty"], ["has the most reserves", "false-certainty"]], "Largest producer.")] }
      ] } }, [
        Q("Which biome gives us timber?", "Forest", [["Open ocean", "word-guess"], ["Ice cap", "word-guess"]], "Forest.", "NG-RT"),
        Q("Is timber renewable?", "Yes, if trees regrow as fast as they are used", [["No, never", "false-certainty"], ["Yes, however fast we cut", "false-certainty"]], "Yes, with care.", "NG-RT"),
        Q("Where are economic minerals found?", "In the Earth's crust", [["In the clouds", "place-swap"], ["In the Sun", "place-swap"]], "Crust.", "OAK-MIN"),
        Q("Are resources spread evenly across the world?", "No", [["Yes", "false-certainty"], ["Yes, exactly", "false-certainty"]], "No.", "RSC-RES"),
        Q("What does trade mean?", "Buying and selling goods between places", [["Making maps", "word-guess"], ["Digging holes", "word-guess"]], "Buying and selling.", "NC-RES"),
        Q("What does location mean?", "The place where something is", [["How old it is", "word-guess"], ["How heavy it is", "word-guess"]], "Place.", "NC-RES", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-measured-resources", [
        { say: "Some facts are fixed meanings. A natural resource comes from nature and people use it. Renewable can be used again and again.", svg: tpCards("Fixed meanings", [["Natural resource", "From nature"], ["Renewable", "Used again and again"]], ["#17856b", "#2f5fd0"]), fact: "Renewable resources can be used again and again (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are agreed. Counting soil as renewable or non-renewable depends on the source, and nuclear is grouped differently by different sheets.", svg: tpCards("Agreed", [["Soil", "Sources differ"], ["Nuclear", "Not fossil, per Oak"]], ["#8a4a9e", "#c8761f"]), fact: "Soil has a very slow renewal rate so it is often counted non-renewable (secondary); nuclear is not a fossil fuel (Oak National Academy).", words: [["agreed", "decided together by people"]] },
        { say: "Some facts are measured. Fossil fuels were 91% of UK energy in 1990 and 80% in 2017. Reserves and production are estimates and counts.", svg: tpCards("Measured", [["1990", "91%"], ["2017", "80%"]], ["#c8432f", "#2f5fd0"]), fact: "The fossil fuel share fell from 91% in 1990 to 80% in 2017 (Geological Society).", words: [["measured", "found by using a tool"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, agreed or measured?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "oth", label: "Agreed or measured" }],
        items: [{ id: "a", label: "Renewable means it can be used again and again", icon: "paper", bin: "fix" }, { id: "b", label: "Natural resources come from nature", icon: "paper", bin: "fix" }, { id: "c", label: "Soil counted as non-renewable by some", icon: "pen", bin: "oth" }, { id: "d", label: "Nuclear is not a fossil fuel", icon: "pen", bin: "oth" }, { id: "e", label: "Fossil fuels were 80% in 2017", icon: "ruler", bin: "oth" }, { id: "f", label: "Guinea has the largest bauxite reserves", icon: "ruler", bin: "oth" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "Renewable means it can be used again and again", [["Fossil fuels were 80% in 2017", "false-certainty"], ["Guinea has the most bauxite reserves", "false-certainty"]], "Fixed meaning.", "OAK-KS3"),
        Q("Which of these is a measured figure?", "Fossil fuels were 80% of UK energy in 2017", [["Natural resources come from nature", "false-certainty"], ["Renewable means replaceable", "false-certainty"]], "Measured.", "GS-KS4"),
        Q("Which of these depends on the source used?", "Whether soil counts as renewable", [["That coal is non-renewable", "false-certainty"], ["That sunlight is renewable", "false-certainty"]], "Source.", "LUMEN-SOIL"),
        Q("Why do sources sometimes differ on resources?", "They define and group things differently", [["Resources change colour", "overclaim"], ["Nobody measures them", "overclaim"]], "Different grouping.", "GS-NOTES"),
        Q("Why check the year of a figure?", "Figures change over time", [["Years are decoration", "overclaim"], ["Figures never change", "overclaim"]], "Change over time.", "GS-KS4"),
        Q("What does fixed mean?", "Not changing", [["Broken", "word-guess"], ["Very old", "word-guess"]], "Not changing.", "OAK-KS3", true)
      ])
    ]
  });
})();
