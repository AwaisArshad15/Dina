// Geography G8: Volcanoes and earthquakes. 12 levels. Prefix gy.

function gyVolcSVG(cap, n) {
  let s = tpBg(cap, "#dfe9f3", "#eef3ec");
  const T = function (x, y, t, sz, extra) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="middle" style="font-size:' + (sz || 10) + 'px;' + (extra || "") + '">' + t + "</text>"; };
  const note = T(22, 204, "Rough sketch, not to scale", 9, "text-anchor:start");
  let g = "";
  if (n === 0) {
    g += '<g data-seq="0/4" data-rise="6" data-ms="560"><circle cx="200" cy="238" r="175" fill="#8a6d4a" stroke="' + INK + '" stroke-width="1.6"/>' + T(200, 56, "Crust (thin, outside)", 10) + "</g>";
    g += '<g data-seq="1/4" data-rise="6" data-ms="560"><circle cx="200" cy="238" r="166" fill="#d9772f"/>' + T(200, 101, "Mantle", 11, "fill:#1d2b3a") + "</g>";
    g += '<g data-seq="2/4" data-rise="6" data-ms="560"><circle cx="200" cy="238" r="110" fill="#f0b429"/>' + T(200, 153, "Outer core", 11) + "</g>";
    g += '<g data-seq="3/4" data-rise="6" data-ms="560"><circle cx="200" cy="238" r="55" fill="#c8432f"/>' + T(200, 196, "Inner core", 10, "fill:#fff") + "</g>";
  } else if (n === 1) {
    g += '<g data-seq="0/4" data-rise="6" data-ms="560"><rect x="30" y="150" width="340" height="50" fill="#b9a27a"/><polygon points="90,150 170,84 188,92 212,92 230,84 310,150" fill="#8a9a7a" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/></g>';
    g += '<g data-seq="1/4" data-rise="6" data-ms="560"><ellipse cx="200" cy="180" rx="46" ry="14" fill="#c8432f" stroke="' + INK + '" stroke-width="1.4"/><rect x="195" y="94" width="10" height="76" fill="#e07a2f"/>' + T(252, 184, "Magma chamber", 9, "text-anchor:start") + T(160, 128, "Vent", 10) + "</g>";
    g += '<g data-seq="2/4" data-rise="6" data-ms="560">' + T(200, 80, "Crater", 10) + '<path d="M214 94 Q250 100 262 146" fill="none" stroke="#c8432f" stroke-width="4" stroke-linecap="round"/>' + T(290, 122, "Lava", 10) + "</g>";
    g += '<g data-seq="3/4" data-rise="6" data-ms="560"><ellipse cx="230" cy="56" rx="26" ry="9" fill="#8b8b8b"/><ellipse cx="256" cy="50" rx="22" ry="8" fill="#a0a0a0"/>' + T(322, 54, "Ash cloud", 10) + "</g>";
    g += note;
  } else if (n === 2) {
    g += '<g data-seq="0/3" data-rise="6" data-ms="560"><rect x="50" y="160" width="300" height="38" fill="#d9772f" stroke="' + INK + '" stroke-width="1.4"/>' + T(200, 184, "Mantle", 10, "fill:#1d2b3a") + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="560"><rect x="50" y="126" width="140" height="34" fill="#b9a27a" stroke="' + INK + '" stroke-width="1.4"/><rect x="210" y="126" width="140" height="34" fill="#b9a27a" stroke="' + INK + '" stroke-width="1.4"/>' + T(120, 148, "Plate", 11) + T(280, 148, "Plate", 11) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560"><path d="M184 112 L120 112 M128 106 L120 112 L128 118" stroke="' + INK + '" stroke-width="2" fill="none"/><path d="M216 112 L280 112 M272 106 L280 112 L272 118" stroke="' + INK + '" stroke-width="2" fill="none"/><polygon points="188,126 200,84 212,126" fill="#8a9a7a" stroke="' + INK + '" stroke-width="1.4"/>' + T(200, 70, "Plates move apart: a volcano can form", 10) + "</g>";
    g += note;
  } else {
    g += '<g data-seq="0/4" data-rise="6" data-ms="560"><polygon points="110,190 200,104 290,190" fill="#8a9a7a" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/><polygon points="176,130 200,104 224,130 212,126 200,134 188,126" fill="#f4f8fb" stroke="' + INK + '" stroke-width="1.2"/>' + T(330, 132, "Glacier ice", 10) + "</g>";
    g += '<g data-seq="1/4" data-rise="6" data-ms="560"><circle cx="200" cy="76" r="14" fill="#8b8b8b"/><circle cx="222" cy="64" r="16" fill="#a0a0a0"/><circle cx="188" cy="56" r="12" fill="#a0a0a0"/>' + T(300, 66, "Ash high in the sky", 10) + "</g>";
    g += '<g data-seq="2/4" data-rise="6" data-ms="560"><path d="M150 168 Q120 182 92 190" fill="none" stroke="#2a6fb0" stroke-width="5" stroke-linecap="round"/>' + T(74, 176, "Flood water", 10) + "</g>";
    g += '<g data-seq="3/4" data-rise="6" data-ms="560">' + T(130, 116, "Ice melts", 10, "fill:#2a6fb0") + "</g>";
    g += note;
  }
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-VO-FEAT", text: "Oak National Academy, Volcanoes and their features (Year 4): a volcano is a crack in Earth's crust from which lava is emitted; volcanoes form at the boundaries of tectonic plates and take different forms; lava is molten rock that has broken through the surface and magma is molten rock below it; pupils often say volcanoes explode, but they erupt; the mouth of a volcano is its crater; the main vent is the passage magma travels through; the magma chamber stores magma before an eruption; ash cloud is a hard mixture of rock, minerals and glass (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/volcanoes-and-their-features" },
    { id: "OAK-VO-LIVE", text: "Oak National Academy, Living near volcanoes (Year 4): one in twenty of the world's people live close to an active volcano; advantages include fertile soils, tourism income, mineral extraction and geothermal energy, which can be transferred into electricity; not all volcanoes are dangerous (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/living-near-volcanoes" },
    { id: "OAK-VO-EYJA", text: "Oak National Academy, The impact of eruptions: Eyjafjallajökull, Iceland (Year 4): Iceland lies on the Mid Atlantic Ridge where the North American and Eurasian plates diverge; the eruption began on 14 April 2010 and continued for over one month; heat melted the glacier covering the volcano and the flood water damaged roads; ash rose high into the atmosphere and grounded aircraft, affecting the European economy; the volcano lay beneath a 200 metre sheet of ice (lesson video) (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-impact-of-eruptions-eyjafjallajokull-iceland" },
    { id: "OAK-VO-EARTH", text: "Oak National Academy, Volcanoes and their features starter quiz and Inside Earth (key stage 3): the layers from the outside in are crust, mantle, outer core and inner core; magma comes from the mantle; the inner core is mainly solid iron and nickel; the crust and upper mantle form the rigid lithosphere, which is broken into tectonic plates; most earthquakes and volcanoes occur at plate boundaries (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/inside-earth" },
    { id: "OAK-VO-BOUND", text: "Oak National Academy key stage 3, Plate boundaries: at constructive boundaries plates move apart causing volcanic eruptions and earthquakes; at destructive boundaries plates move together causing volcanoes and earthquakes; a plate boundary is where two plates meet (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-secondary-ks3/units/tectonic-hazards-why-is-the-earth-restless/lessons/plate-boundaries" },
    { id: "OAK-VO-TYPES", text: "Oak National Academy key stage 3, Types of volcanoes: there are two main types, composite and shield; ash settles to form layers that alternate with layers of cooled lava; a crater is the bowl-shaped feature where vents emerge; some eruptions are explosive and others effusive (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/types-of-volcanoes" },
    { id: "OAK-VO-EQ", text: "Oak National Academy key stage 3, Earthquakes: earthquakes are sudden, violent movements of the ground caused by tectonic plate movement; they usually happen on or near plate boundaries; at a boundary two plates can be locked together yet moving in different directions and an earthquake happens when the rock fractures; small earthquakes can also occur far from boundaries (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/earthquakes" },
    { id: "RGS-VOLC", text: "Royal Geographical Society, Mountains, volcanoes and earthquakes, Lesson 4 Volcanoes (lesson plan and teacher factsheet): there are about 500 active volcanoes and on average 25 erupt each year; Iceland has 130 volcanic mountains and 35 are active; pressure on deep magma is released as it rises through the vent and lava and gas erupt; shield volcanoes have very runny lava; composite volcanoes have thick lava and violent eruptions, and Mount Etna in Sicily, Italy is a composite volcano; Eyjafjallajökull's activity lasted just under 40 days (checked 23 Dec 2026).", url: "https://rgs.org/schools/resources-for-schools/mountains-volcanoes-and-earthquakes/volcanoes" },
    { id: "GA-VOLC", text: "Geoscience Australia, Volcanoes teacher notes (secondary for this stop): runny lava flows long distances and builds gently sloping shield volcanoes (checked 23 Dec 2026).", url: "https://ga.gov.au/education/classroom-resources/ed-resources/education-resources/volcanoes-teacher-notes-and-student-activities" },
    { id: "CTS-VOLC", text: "Year 4 volcanoes knowledge organiser from a school trust (secondary): a volcano is a mountain or hill with a vent through which lava, rock and gas can escape (checked 23 Dec 2026).", url: "https://ctsprimary.org.uk/wp-content/uploads/2024/04/Year-4-Volcanoes-Knowledge-Organiser-1.pdf" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-volcanoes", subject: "social", geo: true, year: 4, strand: "Geography: Volcanoes and earthquakes", title: "Volcanoes and earthquakes", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "earth-layers", [
        { say: "Earth is made of four layers. From the outside in they are the crust, the mantle, the outer core and the inner core.", svg: gyVolcSVG("Inside the Earth", 0), fact: "Earth's layers from outside in: crust, mantle, outer core, inner core (Oak National Academy).", words: [["crust", "Earth's outer layer, where we live"]] },
        { say: "We live on the crust. Below it is the mantle, the largest layer.", svg: gyVolcSVG("Crust and mantle", 0), predict: P("Which layer do we live on?", ["The crust", "The mantle", "The inner core"], 0, "The crust."), fact: "The crust is the outer layer where our continents and oceans are (Oak National Academy).", words: [["mantle", "the layer between the crust and the outer core"]] },
        { say: "Magma comes from the mantle. Magma is molten rock under the ground.", svg: tpChain(["Mantle", "Magma", "Rises up"]), predict: P("Which layer does magma come from?", ["The mantle", "The crust", "The atmosphere"], 0, "The mantle."), fact: "Magma comes from Earth's mantle (Oak National Academy).", words: [["magma", "molten rock under the ground"]] },
        { say: "The inner core is at the very centre. It is mainly solid iron and nickel.", svg: tpCards("The centre", [["Inner core", "Solid iron and nickel"], ["Outer core", "Next layer out"]], ["#c8432f", "#f0b429"]), fact: "The inner core is mainly solid iron and nickel (Oak National Academy).", words: [["core", "the centre of the Earth"]] }
      ], { engine: "explain", cfg: { title: "Layers of the Earth", hint: "Outside to inside.", cases: [
        { story: "Volcanoes: which layer is it?", slots: [
          SL("The outer layer is the...", "crust", [["mantle", "word-guess"], ["inner core", "word-guess"]], "Crust."),
          SL("Under the crust is the...", "mantle", [["inner core", "place-swap"], ["atmosphere", "word-guess"]], "Mantle."),
          SL("Magma comes from the...", "mantle", [["crust only", "place-swap"], ["air", "word-guess"]], "Mantle."),
          SL("The centre is the...", "inner core", [["crust", "place-swap"], ["mantle", "place-swap"]], "Inner core.")] },
        { story: "Volcanoes: what is magma?", slots: [
          SL("Magma is molten...", "rock", [["water", "material-guess"], ["metal only", "material-guess"]], "Rock."),
          SL("Magma is found...", "under the ground", [["in the sky", "place-swap"], ["in the sea only", "place-swap"]], "Underground."),
          SL("The mantle is the...", "largest layer", [["thinnest layer", "false-certainty"], ["only layer", "false-certainty"]], "Largest."),
          SL("The layers are...", "four", [["two", "number-swap"], ["seven", "number-swap"]], "Four.")] }
      ] } }, [
        Q("Which is Earth's outermost layer?", "The crust", [["The mantle", "word-guess"], ["The inner core", "word-guess"]], "Crust.", "OAK-VO-EARTH"),
        Q("Which layer comes straight after the crust, going inward?", "The mantle", [["The outer core", "place-swap"], ["The inner core", "place-swap"]], "Mantle.", "OAK-VO-EARTH"),
        Q("Which layer does magma come from?", "The mantle", [["The crust only", "place-swap"], ["The atmosphere", "place-swap"]], "Mantle.", "OAK-VO-EARTH"),
        Q("How many main layers does Earth have?", "Four", [["Two", "number-swap"], ["Six", "number-swap"]], "Four.", "OAK-VO-EARTH"),
        Q("What is the inner core mainly made of?", "Solid iron and nickel", [["Water and ice", "material-guess"], ["Sand and clay", "material-guess"]], "Iron and nickel.", "OAK-VO-EARTH"),
        Q("What is magma?", "Molten rock under the ground", [["Water in a river", "word-guess"], ["Ash in the sky", "word-guess"]], "Molten rock.", "OAK-VO-FEAT", true)
      ]),
      lv(2, "observe", "volcano-parts", [
        { say: "A volcano is a crack in Earth's crust. Lava comes out of it.", svg: gyVolcSVG("A volcano", 1), fact: "A volcano is a crack in Earth's crust from which lava is emitted (Oak National Academy).", words: [["volcano", "a crack in the crust that lava comes out of"]] },
        { say: "Magma waits in the magma chamber. It travels up through the main vent.", svg: gyVolcSVG("Chamber and vent", 1), predict: P("Where is magma stored before an eruption?", ["The magma chamber", "The crater", "The ash cloud"], 0, "The chamber."), fact: "The magma chamber stores magma before an eruption; the main vent is the passage it travels through (Oak National Academy).", words: [["vent", "the passage magma travels through"]] },
        { say: "The mouth of the volcano is the crater. Once magma reaches the surface it is called lava.", svg: gyVolcSVG("Crater and lava", 1), predict: P("What is molten rock on the surface called?", ["Lava", "Magma", "Ash"], 0, "Lava."), fact: "The mouth of a volcano is its crater; molten rock that has erupted onto the surface is lava (Oak National Academy).", words: [["lava", "molten rock on Earth's surface"], ["crater", "the mouth of a volcano"]] },
        { say: "Volcanoes erupt. They do not explode. Ash cloud is a hard mixture of rock, minerals and glass.", svg: gyVolcSVG("Ash cloud", 1), fact: "Pupils often say volcanoes explode rather than erupt; ash cloud is rock, minerals and glass (Oak National Academy).", words: [["erupt", "to throw out lava, ash and gas"]] }
      ], { engine: "explain", cfg: { title: "Parts of a volcano", hint: "Use the picture.", cases: [
        { story: "Volcanoes: name the part.", slots: [
          SL("The mouth is the...", "crater", [["vent", "word-guess"], ["magma chamber", "word-guess"]], "Crater."),
          SL("Magma travels up the...", "main vent", [["ash cloud", "word-guess"], ["crater only", "word-guess"]], "Vent."),
          SL("Magma is stored in the...", "magma chamber", [["crater", "word-guess"], ["ash cloud", "word-guess"]], "Chamber."),
          SL("Molten rock on the surface is...", "lava", [["magma", "word-guess"], ["ash", "word-guess"]], "Lava.")] },
        { story: "Volcanoes: what happens?", slots: [
          SL("A volcano does not explode, it...", "erupts", [["melts", "word-guess"], ["floods", "word-guess"]], "Erupts."),
          SL("Ash cloud is a mixture of...", "rock, minerals and glass", [["soft cotton", "material-guess"], ["only water", "material-guess"]], "Rock, minerals, glass."),
          SL("A volcano is a crack in the...", "crust", [["mantle only", "place-swap"], ["sea", "place-swap"]], "Crust."),
          SL("Below the surface it is...", "magma", [["lava", "word-guess"], ["ash", "word-guess"]], "Magma.")] }
      ] } }, [
        Q("What is the mouth of a volcano called?", "The crater", [["The vent", "word-guess"], ["The magma chamber", "word-guess"]], "Crater.", "OAK-VO-FEAT"),
        Q("Where is magma stored before an eruption?", "In the magma chamber", [["In the crater", "word-guess"], ["In the ash cloud", "word-guess"]], "Chamber.", "OAK-VO-FEAT"),
        Q("What is the main passage magma travels through?", "The main vent", [["The ash cloud", "word-guess"], ["The crater rim", "word-guess"]], "Vent.", "OAK-VO-FEAT"),
        Q("What is molten rock on the surface called?", "Lava", [["Magma", "word-guess"], ["Ash", "word-guess"]], "Lava.", "OAK-VO-FEAT"),
        Q("Which word does Oak prefer for what a volcano does?", "Erupt", [["Explode", "word-guess"], ["Collapse", "word-guess"]], "Erupt.", "OAK-VO-FEAT"),
        Q("What is the crust?", "Earth's outer layer", [["Earth's centre", "word-guess"], ["Earth's largest layer", "word-guess"]], "Outer layer.", "OAK-VO-EARTH", true)
      ]),
      lv(3, "infer", "plate-boundaries", [
        { say: "Earth's crust and top of the mantle form a hard layer called the lithosphere. It is broken into big pieces called tectonic plates.", svg: gyVolcSVG("Tectonic plates", 2), fact: "The lithosphere is broken into large sections called tectonic plates (Oak National Academy).", words: [["tectonic plate", "a big section of Earth's hard outer layer"]] },
        { say: "Where two plates meet is a plate boundary. Most volcanoes and earthquakes are at plate boundaries.", svg: gyVolcSVG("A plate boundary", 2), predict: P("Where do most volcanoes happen?", ["At plate boundaries", "Far from any plates"], 0, "At boundaries."), fact: "Volcanoes form at the boundaries of tectonic plates (Oak National Academy).", words: [["plate boundary", "where two plates meet"]] },
        { say: "Where plates move apart, magma can rise and volcanoes can erupt. Where plates move together, there are volcanoes and earthquakes too.", svg: tpCards("Two ways", [["Move apart", "Eruptions and earthquakes"], ["Move together", "Volcanoes and earthquakes"]], ["#2f5fd0", "#c8432f"]), fact: "Plates moving apart cause eruptions and earthquakes; plates moving together cause volcanoes and earthquakes (Oak key stage 3).", words: [["diverge", "to move apart"]] },
        { say: "Iceland sits on the Mid Atlantic Ridge. There the North American and Eurasian plates move apart.", svg: tpChain(["North American plate", "moves apart from", "Eurasian plate"]), fact: "Iceland lies on the Mid Atlantic Ridge where the North American and Eurasian plates diverge (Oak National Academy).", words: [["ridge", "a long raised line of high ground"]] }
      ], { engine: "explain", cfg: { title: "Plates and volcanoes", hint: "Boundaries matter.", cases: [
        { story: "Volcanoes: how do plates cause them?", slots: [
          SL("The crust is broken into...", "tectonic plates", [["glaciers", "word-guess"], ["volcano rings", "word-guess"]], "Plates."),
          SL("Two plates meet at a...", "plate boundary", [["crater rim", "word-guess"], ["vent", "word-guess"]], "Boundary."),
          SL("Most volcanoes are at...", "plate boundaries", [["the centre of plates only", "place-swap"], ["the poles only", "place-swap"]], "Boundaries."),
          SL("Plates can move apart or...", "together", [["never", "false-certainty"], ["vanish", "false-certainty"]], "Together.")] },
        { story: "Volcanoes: where is Iceland?", slots: [
          SL("Iceland lies on the...", "Mid Atlantic Ridge", [["Ring of Rivers", "place-swap"], ["Alps ridge", "place-swap"]], "Mid Atlantic Ridge."),
          SL("There the plates move...", "apart", [["together", "word-guess"], ["not at all", "false-certainty"]], "Apart."),
          SL("The two plates are North American and...", "Eurasian", [["African only", "place-swap"], ["Pacific only", "place-swap"]], "Eurasian."),
          SL("Magma can then...", "rise up", [["sink to the core", "word-guess"], ["freeze at once", "word-guess"]], "Rise.")] }
      ] } }, [
        Q("What is a tectonic plate?", "A big section of Earth's hard outer layer", [["A flat part of a volcano", "word-guess"], ["A dish for lava", "word-guess"]], "Big section.", "OAK-VO-EARTH"),
        Q("What is a plate boundary?", "Where two plates meet", [["The top of a mountain", "word-guess"], ["The edge of a crater", "word-guess"]], "Where plates meet.", "OAK-VO-EARTH"),
        Q("Where do most volcanoes form?", "At tectonic plate boundaries", [["Only in the middle of oceans", "place-swap"], ["Only at the Equator", "place-swap"]], "At boundaries.", "OAK-VO-FEAT"),
        Q("What happens at a boundary where plates move apart?", "Volcanic eruptions and earthquakes", [["Nothing happens", "false-certainty"], ["Only snow", "false-certainty"]], "Eruptions and earthquakes.", "OAK-VO-BOUND"),
        Q("Which two plates move apart under Iceland?", "North American and Eurasian", [["African and Pacific", "place-swap"], ["Antarctic and Indian", "place-swap"]], "North American and Eurasian.", "OAK-VO-EYJA"),
        Q("What is the lithosphere?", "The crust and upper mantle together", [["The inner core", "word-guess"], ["The air around Earth", "word-guess"]], "Crust and upper mantle.", "OAK-VO-EARTH", true)
      ]),
      lv(4, "evidence", "check-volcano-claims", [
        { say: "Claim one: volcanoes explode. Oak says pupils often say this, but volcanoes erupt.", svg: gyVolcSVG("Erupt, not explode", 1), fact: "Oak notes pupils often say volcanoes explode rather than erupt (Oak National Academy).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: all volcanoes are dangerous. Oak's quiz says this is false.", svg: tpCards("All dangerous?", [["All dangerous", "False"], ["Not all", "True"]], ["#c8432f", "#17856b"]), fact: "Oak's quiz marks 'all volcanoes are dangerous' as False (Oak National Academy).", words: [["false", "not true"]] },
        { say: "Claim three: volcanoes only happen in the middle of plates. Most are at the boundaries.", svg: gyVolcSVG("At the edges", 2), fact: "Volcanoes are formed at the boundaries of tectonic plates (Oak National Academy).", words: [["evidence", "facts that show if something is true"]] },
        { say: "Claim four: magma and lava are the same word. They are not. Magma is under the ground and lava is on the surface.", svg: tpCards("Two words", [["Magma", "Under the ground"], ["Lava", "On the surface"]], ["#c8432f", "#e07a2f"]), fact: "Magma is molten rock underground; lava is molten rock that has broken through the surface (Oak National Academy).", words: [["molten", "melted by great heat"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Volcanoes: Sami says volcanoes explode.", "Is the word right?", "Oak says they erupt", [["Yes, they always explode", "overclaim"], ["Yes, but only at night", "overclaim"]], "Erupt.", "OAK-VO-FEAT"),
        CL("Volcanoes: Tia says all volcanoes are dangerous.", "Is Tia right?", "No, that is false", [["Yes, every one", "overclaim"], ["Yes, all of them erupt weekly", "overclaim"]], "False.", "OAK-VO-LIVE"),
        CL("Volcanoes: Uri says lava and magma are the same.", "Is Uri right?", "No, magma is underground and lava is on the surface", [["Yes, identical", "overclaim"], ["Yes, but only in Iceland", "overclaim"]], "Different words.", "OAK-VO-FEAT")
      ] } }, [
        Q("Which word does Oak use for what a volcano does?", "Erupt", [["Explode", "word-guess"], ["Crumble", "word-guess"]], "Erupt.", "OAK-VO-FEAT"),
        Q("Is it true that all volcanoes are dangerous?", "No, that is false", [["Yes, every volcano is", "false-certainty"], ["Yes, every active one", "false-certainty"]], "False.", "OAK-VO-LIVE"),
        Q("Where is magma found?", "Under the ground", [["On the surface", "word-guess"], ["Only in the sky", "word-guess"]], "Underground.", "OAK-VO-FEAT"),
        Q("Where is lava found?", "On Earth's surface", [["Under the crust", "word-guess"], ["In the core only", "word-guess"]], "Surface.", "OAK-VO-FEAT"),
        Q("Which places hold most of the world's volcanoes?", "Plate boundaries", [["Places far from boundaries", "place-swap"], ["Only on beaches", "place-swap"]], "Boundaries.", "OAK-VO-EARTH"),
        Q("What does evidence mean?", "Facts that show if something is true", [["A secret code", "word-guess"], ["A lucky guess", "word-guess"]], "Facts.", "OAK-VO-FEAT", true)
      ]),
      lv(5, "explain", "how-a-volcano-builds", [
        { say: "Deep underground, magma is under huge pressure. When it rises through the vent, the pressure is released.", svg: tpChain(["Magma under pressure", "Rises up the vent", "Pressure released"]), fact: "Deep magma is under huge pressure which is released as it rises through the vent (Royal Geographical Society).", words: [["pressure", "a force pushing on an area"]] },
        { say: "Then lava and gas erupt from the vent.", svg: gyVolcSVG("Eruption", 1), predict: P("What comes out of the vent?", ["Lava and gas", "Only water", "Only snow"], 0, "Lava and gas."), fact: "Lava and gas erupt from the vent (Royal Geographical Society).", words: [["gas", "a material that spreads out to fill space"]] },
        { say: "Ash settles in a layer. Lava cools into rock in another layer. Layers of ash and cooled lava alternate.", svg: tpChain(["Ash settles", "Lava cools to rock", "Layers alternate"]), predict: P("What are the layers made of?", ["Ash and cooled lava", "Only soil", "Only ice"], 0, "Ash and lava."), fact: "Ash layers alternate with layers of cooled lava (Oak National Academy, key stage 3).", words: [["layer", "one level lying over another"]] },
        { say: "Over many eruptions the layers build up. That is how a volcano grows into a mountain.", svg: gyVolcSVG("A growing volcano", 1), fact: "Volcanic eruptions build layers of ash and lava over time (Oak National Academy, key stage 3).", words: [["eruption", "when a volcano throws out lava, ash and gas"]] }
      ], { engine: "explain", cfg: { title: "How a volcano grows", hint: "Order matters.", cases: [
        { story: "Volcanoes: what builds a volcano?", slots: [
          SL("Magma deep down is under...", "pressure", [["sunshine", "word-guess"], ["silence", "word-guess"]], "Pressure."),
          SL("It rises up the...", "vent", [["crater rim only", "word-guess"], ["ash cloud", "word-guess"]], "Vent."),
          SL("Then it erupts as lava and...", "gas", [["snow", "material-guess"], ["sand", "material-guess"]], "Gas."),
          SL("Ash and lava build up in...", "layers", [["a single block", "false-certainty"], ["no pattern", "false-certainty"]], "Layers.")] },
        { story: "Volcanoes: what do layers show?", slots: [
          SL("Ash settles to form a...", "layer", [["lake", "word-guess"], ["river", "word-guess"]], "Layer."),
          SL("Cooled lava forms...", "solid rock", [["more water", "material-guess"], ["fresh air", "material-guess"]], "Solid rock."),
          SL("The layers...", "alternate", [["never touch", "false-certainty"], ["all match", "false-certainty"]], "Alternate."),
          SL("Many eruptions make the volcano...", "grow", [["shrink at once", "false-certainty"], ["vanish", "false-certainty"]], "Grow.")] }
      ] } }, [
        Q("What is released as magma rises up the vent?", "Pressure", [["Cold", "word-guess"], ["Sunshine", "word-guess"]], "Pressure.", "RGS-VOLC"),
        Q("What erupts from the vent?", "Lava and gas", [["Only snow", "material-guess"], ["Only sand", "material-guess"]], "Lava and gas.", "RGS-VOLC"),
        Q("What do the layers of a volcano alternate between?", "Ash and cooled lava", [["Soil and clay", "material-guess"], ["Ice and sand", "material-guess"]], "Ash and lava.", "OAK-VO-TYPES"),
        Q("What happens to lava that stops flowing?", "It cools into solid rock", [["It turns to ash cloud", "word-guess"], ["It sinks to the core", "word-guess"]], "Cools to rock.", "OAK-VO-TYPES"),
        Q("What makes a volcano grow taller over time?", "Many eruptions adding layers", [["One huge flood", "false-certainty"], ["Rain only", "false-certainty"]], "Layers added.", "OAK-VO-TYPES"),
        Q("What does pressure mean?", "A force pushing on an area", [["A kind of rock", "word-guess"], ["A cold wind", "word-guess"]], "Force.", "RGS-VOLC", true)
      ]),
      lv(6, "compare", "shield-and-composite", [
        { say: "There are two main types of volcano. They are composite and shield.", svg: tpCards("Two types", [["Composite", "Classic shape"], ["Shield", "Gently sloping"]], ["#8a4a9e", "#2f5fd0"]), fact: "There are two main types of volcano: composite and shield (Oak National Academy, key stage 3).", words: [["composite volcano", "a volcano with thick lava and violent eruptions"]] },
        { say: "A shield volcano has very runny lava. It flows a long way and builds gentle slopes.", svg: tpChain(["Runny lava", "Flows far", "Gentle slope"]), predict: P("Which volcano has very runny lava?", ["Shield", "Composite"], 0, "Shield."), fact: "Runny lava flows long distances and builds gently sloping shield volcanoes (Geoscience Australia; Royal Geographical Society).", words: [["shield volcano", "a gently sloping volcano with runny lava"]] },
        { say: "A composite volcano has thick lava and violent eruptions. Mount Etna in Sicily, Italy is a composite volcano.", svg: tpChain(["Thick lava", "Violent eruptions", "Mount Etna, Sicily"]), predict: P("Where is Mount Etna?", ["Sicily, Italy", "Iceland", "Spain"], 0, "Sicily."), fact: "Composite volcanoes have thick lava and violent eruptions; Mount Etna in Sicily, Italy is one (Royal Geographical Society).", words: [["viscous", "thick and slow to flow"]] },
        { say: "So the lava decides the shape. Runny lava spreads wide. Thick lava piles up.", svg: tpCards("Lava and shape", [["Runny", "Wide and gentle"], ["Thick", "Classic cone"]], ["#2f5fd0", "#8a4a9e"]), fact: "The shape of a volcano depends on the type of eruption and the lava (Royal Geographical Society).", words: [["shape", "the outline of something"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Shield or composite?", hint: "Think about the lava.",
        bins: [{ id: "s", label: "Shield volcano" }, { id: "c", label: "Composite volcano" }],
        items: [{ id: "a", label: "Very runny lava", icon: "waves", bin: "s" }, { id: "b", label: "Gently sloping sides", icon: "ruler", bin: "s" }, { id: "c", label: "Lava flows far", icon: "waves", bin: "s" }, { id: "d", label: "Thick lava", icon: "block", bin: "c" }, { id: "e", label: "Violent eruptions", icon: "block", bin: "c" }, { id: "f", label: "Mount Etna", icon: "paper", bin: "c" }] }, SORTCFG) }, [
        Q("How many main types of volcano does Oak name?", "Two", [["One", "number-swap"], ["Five", "number-swap"]], "Two.", "OAK-VO-TYPES"),
        Q("Which volcano type has very runny lava?", "Shield", [["Composite", "word-guess"], ["Cone", "word-guess"]], "Shield.", "RGS-VOLC"),
        Q("Which volcano type has thick lava?", "Composite", [["Shield", "word-guess"], ["Flat", "word-guess"]], "Composite.", "RGS-VOLC"),
        Q("What type of volcano is Mount Etna?", "Composite", [["Shield", "word-guess"], ["Dormant only", "word-guess"]], "Composite.", "RGS-VOLC"),
        Q("In which country is Mount Etna?", "Italy", [["Iceland", "place-swap"], ["Spain", "place-swap"]], "Italy.", "RGS-VOLC"),
        Q("What does viscous mean?", "Thick and slow to flow", [["Fast and runny", "word-guess"], ["Very hot", "word-guess"]], "Thick.", "RGS-VOLC", true)
      ]),
      lv(7, "calculate", "volcano-sums", [
        { say: "There are about 500 active volcanoes. On average 25 erupt each year. 500 minus 25 is 475 that do not erupt that year.", svg: tpChain(["500 active", "minus 25 erupt", "475 quiet"]), predict: P("What is 500 minus 25?", ["475", "425", "525"], 0, "475."), fact: "About 500 active volcanoes; on average 25 erupt each year (Royal Geographical Society).", words: [["active", "able to erupt"]] },
        { say: "Iceland has 130 volcanic mountains and 35 are active. 130 minus 35 is 95 that are not active.", svg: tpChain(["130 volcanic mountains", "minus 35 active", "95 not active"]), predict: P("What is 130 minus 35?", ["95", "105", "85"], 0, "95."), fact: "Iceland has 130 volcanic mountains and 35 are active (Royal Geographical Society).", words: [["volcanic", "to do with volcanoes"]] },
        { say: "One in twenty people live close to an active volcano. In a school of 400 people that would be 400 divided by 20, which is 20.", svg: tpChain(["400 people", "divide by 20", "20 people"]), predict: P("What is 400 divided by 20?", ["20", "40", "200"], 0, "20."), fact: "One in twenty of the world's people live close to an active volcano (Oak National Academy).", words: [["one in twenty", "1 out of every 20"]] },
        { say: "Eyjafjallajökull lay under a 200 metre sheet of ice. Rounding just under 40 days to the nearest ten gives 40 days.", svg: tpCards("Eyjafjallajökull", [["Ice", "200 m thick"], ["Activity", "About 40 days"]], ["#2a6fb0", "#c8432f"]), fact: "The volcano lay under a 200 m ice sheet (Oak National Academy); activity lasted just under 40 days (Royal Geographical Society).", words: [["round", "to change a number to a simpler close one"]] }
      ], { engine: "predict", cfg: { title: "Volcano sums", beats: [
        { say: "How many of the 500 active volcanoes do not erupt in an average year?", svg: tpChain(["500 - 25", "?"]), reveal: tpChain(["500 - 25", "475"]), predict: P("How many?", ["475", "425", "525"], 0, "475.") },
        { say: "How many of Iceland's 130 volcanic mountains are not active?", svg: tpChain(["130 - 35", "?"]), reveal: tpChain(["130 - 35", "95"]), predict: P("How many?", ["95", "105", "85"], 0, "95.") },
        { say: "How many in a group of 400 live near an active volcano at one in twenty?", svg: tpChain(["400 / 20", "?"]), reveal: tpChain(["400 / 20", "20"]), predict: P("How many?", ["20", "40", "200"], 0, "20.") }
      ] } }, [
        Q("What is 500 minus 25?", "475", [["425", "calc-slip"], ["525", "calc-slip"]], "475.", "RGS-VOLC"),
        Q("What is 130 minus 35?", "95", [["105", "calc-slip"], ["85", "calc-slip"]], "95.", "RGS-VOLC"),
        Q("What is 400 divided by 20?", "20", [["40", "calc-slip"], ["200", "calc-slip"]], "20.", "OAK-VO-LIVE"),
        Q("About how many volcanoes erupt in an average year?", "25", [["250", "number-swap"], ["2", "number-swap"]], "25.", "RGS-VOLC"),
        Q("How many of Iceland's volcanic mountains are active?", "35", [["130", "number-swap"], ["5", "number-swap"]], "35.", "RGS-VOLC"),
        Q("What does one in twenty mean?", "1 out of every 20", [["20 out of every 1", "number-swap"], ["1 out of every 2", "number-swap"]], "1 of 20.", "OAK-VO-LIVE", true)
      ]),
      lv(8, "interpret", "live-near-volcanoes", [
        { say: "About one in twenty people live close to an active volcano. Why would anyone do that?", svg: tpChain(["Active volcano", "People live near", "Why?"]), fact: "One in twenty of the world's people live close to an active volcano (Oak National Academy).", words: [["advantage", "a good thing about something"]] },
        { say: "Fertile soils help crops grow. Tourists pay to visit. That brings income.", svg: tpCards("Advantages", [["Fertile soils", "Crops grow well"], ["Tourism", "Income from visitors"]], ["#17856b", "#c8761f"]), predict: P("Which is an advantage?", ["Fertile soils", "Ash cloud", "Flood water"], 0, "Fertile soils."), fact: "Advantages include fertile soils, tourism income, mineral extraction and geothermal energy (Oak National Academy).", words: [["fertile", "good for growing crops"]] },
        { say: "Geothermal energy uses heat from the ground. It can be turned into electricity. Minerals can also be mined.", svg: tpChain(["Heat from the ground", "Geothermal energy", "Electricity"]), fact: "Geothermal energy can be transferred into electricity (Oak National Academy).", words: [["geothermal energy", "energy from heat inside the Earth"]] },
        { say: "There are problems too. Ash cloud covers everything it lands on. Eruptions can melt ice and cause floods.", svg: gyVolcSVG("Problems", 3), fact: "Ash can cover everything it lands on; heat melted glacier ice and flood water damaged roads (Oak National Academy).", words: [["hazard", "something that can cause harm"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Good or hazard?", hint: "Advantage or problem?",
        bins: [{ id: "g", label: "Advantage of living near" }, { id: "h", label: "Hazard or problem" }],
        items: [{ id: "a", label: "Fertile soils", icon: "beads", bin: "g" }, { id: "b", label: "Tourism income", icon: "paper", bin: "g" }, { id: "c", label: "Geothermal energy", icon: "waves", bin: "g" }, { id: "d", label: "Mineral extraction", icon: "block", bin: "g" }, { id: "e", label: "Ash cloud over everything", icon: "block", bin: "h" }, { id: "f", label: "Flood water on roads", icon: "waves", bin: "h" }, { id: "g", label: "Grounded aircraft", icon: "paper", bin: "h" }] }, SORTCFG) }, [
        Q("How many people in twenty live near an active volcano?", "One", [["Five", "number-swap"], ["Twenty", "number-swap"]], "One.", "OAK-VO-LIVE"),
        Q("Which is an advantage of living near a volcano?", "Fertile soils", [["Ash cloud", "word-guess"], ["Flood water", "word-guess"]], "Fertile soils.", "OAK-VO-LIVE"),
        Q("What can geothermal energy be turned into?", "Electricity", [["Soil", "material-guess"], ["Ash", "material-guess"]], "Electricity.", "OAK-VO-LIVE"),
        Q("What does tourism bring?", "Income from visitors", [["More lava", "word-guess"], ["Cooler weather", "word-guess"]], "Income.", "OAK-VO-LIVE"),
        Q("Which is a hazard from an eruption?", "Ash cloud covering everything", [["Fertile soils", "word-guess"], ["Tourism income", "word-guess"]], "Ash cloud.", "OAK-VO-FEAT"),
        Q("What does fertile mean?", "Good for growing crops", [["Very hot", "word-guess"], ["Very dry", "word-guess"]], "Good for crops.", "OAK-VO-LIVE", true)
      ]),
      lv(9, "distinguish", "why-volcano-sources-differ", [
        { say: "Oak says the Eyjafjallajökull eruption continued for over one month. The Royal Geographical Society says activity lasted just under 40 days.", svg: tpCards("How long?", [["Oak", "Over one month"], ["RGS", "Just under 40 days"]], ["#2f5fd0", "#c8761f"]), fact: "Eruption: over one month (Oak National Academy); activity just under 40 days (Royal Geographical Society).", words: [["source", "where a fact comes from"]] },
        { say: "These can both fit. Over one month is a bit more than 30 days. Just under 40 days is close to that. Different sources round and measure differently.", svg: tpChain(["Over 30 days", "Just under 40 days", "Both fit"]), predict: P("Can both statements be true together?", ["Yes, they can fit", "No, one must be wrong"], 0, "They can fit."), fact: "Both durations are compatible (Oak National Academy; Royal Geographical Society).", words: [["measure", "to find the size or length of something"]] },
        { say: "Words differ too. Oak says a volcano is a crack in the crust. A school organiser says it is a mountain or hill with a vent. Both describe real volcanoes.", svg: tpCards("What is a volcano?", [["Oak", "A crack in the crust"], ["School sheet", "A mountain or hill with a vent"]], ["#2f5fd0", "#c8761f"]), fact: "Oak: a crack in the crust (Oak National Academy); school organiser: a mountain or hill with a vent (school trust, secondary).", words: [["definition", "what a word means"]] },
        { say: "Counts need care too. About 500 are active and 25 erupt each year on average. These are approximate.", svg: tpChain(["About 500 active", "About 25 a year", "Approximate"]), fact: "About 500 active volcanoes and on average 25 erupting each year (Royal Geographical Society).", words: [["approximate", "close to exact but not exact"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Volcanoes: Vik says Oak and the RGS disagree because one says over a month and the other says under 40 days.", "Is Vik right?", "Not necessarily, both can fit", [["Yes, one is wrong", "overclaim"], ["Yes, both are invented", "overclaim"]], "Both fit.", "RGS-VOLC"),
        CL("Volcanoes: Wen says a volcano must be a tall mountain.", "Is Wen right?", "Not always, Oak says it is a crack in the crust", [["Yes, always a tall mountain", "overclaim"], ["Yes, and always snow covered", "overclaim"]], "Crack in crust.", "OAK-VO-FEAT"),
        CL("Volcanoes: Xan says exactly 25 volcanoes erupt every year.", "Is Xan right?", "No, it is an average", [["Yes, exactly 25 each year", "overclaim"], ["Yes, never more", "overclaim"]], "Average.", "RGS-VOLC")
      ] } }, [
        Q("How long did Oak say the Eyjafjallajökull eruption continued?", "Over one month", [["Just under 40 days", "number-swap"], ["One day", "number-swap"]], "Over one month.", "OAK-VO-EYJA"),
        Q("How long did the RGS say the activity lasted?", "Just under 40 days", [["Over one year", "number-swap"], ["Two weeks", "number-swap"]], "Just under 40 days.", "RGS-VOLC"),
        Q("How does the school sheet describe a volcano?", "A mountain or hill with a vent", [["A flat desert", "word-guess"], ["A deep lake", "word-guess"]], "Mountain or hill with a vent.", "CTS-VOLC"),
        Q("How many volcanoes erupt in an average year?", "About 25, an average", [["Exactly 25 each year", "false-certainty"], ["Exactly 500", "false-certainty"]], "About 25.", "RGS-VOLC"),
        Q("Why might two sources give different lengths for an eruption?", "They measure or round it differently", [["One of them is always made up", "overclaim"], ["Volcanoes never end", "overclaim"]], "Different measuring.", "RGS-VOLC"),
        Q("What does approximate mean?", "Close to exact but not exact", [["Exactly right", "word-guess"], ["Totally wrong", "word-guess"]], "Close.", "RGS-VOLC", true)
      ]),
      lv(10, "imagine", "eyjafjallajokull-story", [
        { say: "Iceland is on the Mid Atlantic Ridge. The plates move apart there, so magma can rise.", svg: gyVolcSVG("Iceland", 2), fact: "Iceland is on the Mid Atlantic Ridge where two plates diverge (Oak National Academy).", words: [["ridge", "a long raised line of high ground"]] },
        { say: "On 14 April 2010 the volcano Eyjafjallajökull erupted. It lay under a thick sheet of glacier ice.", svg: gyVolcSVG("14 April 2010", 3), predict: P("What lay on top of the volcano?", ["Glacier ice", "A city", "A forest"], 0, "Glacier ice."), fact: "The eruption began on 14 April 2010; the volcano lay under a glacier (Oak National Academy).", words: [["glacier", "a huge slow river of ice"]] },
        { say: "The heat melted the ice. Flood water damaged roads. Ash rose high into the sky.", svg: gyVolcSVG("Melt and flood", 3), fact: "Heat melted the glacier and flood water damaged roads; ash rose high into the atmosphere (Oak National Academy).", words: [["atmosphere", "the layer of air around Earth"]] },
        { say: "The ash grounded aircraft. That affected the European economy.", svg: tpChain(["Ash high up", "Aircraft grounded", "Europe's economy affected"]), predict: P("What did the ash do to aircraft?", ["Grounded them", "Made them faster", "Nothing"], 0, "Grounded them."), fact: "Ash grounded aircraft, affecting the European economy (Oak National Academy).", words: [["economy", "how money is made and spent"]] }
      ], { engine: "explain", cfg: { title: "The Iceland eruption", hint: "What came next?", cases: [
        { story: "Volcanoes: Eyjafjallajökull, step by step.", slots: [
          SL("Iceland sits on the...", "Mid Atlantic Ridge", [["Alps", "place-swap"], ["Equator", "place-swap"]], "Mid Atlantic Ridge."),
          SL("The eruption began in...", "April 2010", [["April 1910", "number-swap"], ["July 2020", "number-swap"]], "April 2010."),
          SL("The heat melted the...", "glacier", [["sea wall", "word-guess"], ["road", "word-guess"]], "Glacier."),
          SL("Ash rose into the...", "atmosphere", [["ocean", "place-swap"], ["mantle", "place-swap"]], "Atmosphere.")] },
        { story: "Volcanoes: what were the effects?", slots: [
          SL("Flood water damaged...", "roads", [["jungles", "place-swap"], ["clouds", "place-swap"]], "Roads."),
          SL("Ash grounded...", "aircraft", [["boats only", "word-guess"], ["trains only", "word-guess"]], "Aircraft."),
          SL("This affected the European...", "economy", [["weather only", "word-guess"], ["languages", "word-guess"]], "Economy."),
          SL("The eruption continued for over...", "one month", [["one hour", "number-swap"], ["one year", "number-swap"]], "One month.")] }
      ] } }, [
        Q("On which date did the Eyjafjallajökull eruption begin?", "14 April 2010", [["14 April 1910", "number-swap"], ["14 October 2010", "number-swap"]], "14 April 2010.", "OAK-VO-EYJA"),
        Q("What melted because of the heat?", "The glacier ice on top", [["The sea", "word-guess"], ["The crater", "word-guess"]], "Glacier.", "OAK-VO-EYJA"),
        Q("What damaged roads after the ice melted?", "Flood water", [["Lava", "word-guess"], ["Ash fall", "word-guess"]], "Flood water.", "OAK-VO-EYJA"),
        Q("What did the ash do to aircraft?", "Grounded them", [["Made them faster", "word-guess"], ["Nothing", "false-certainty"]], "Grounded.", "OAK-VO-EYJA"),
        Q("On which ridge is Iceland?", "The Mid Atlantic Ridge", [["The Pacific Ridge", "place-swap"], ["The Alps ridge", "place-swap"]], "Mid Atlantic.", "OAK-VO-EYJA"),
        Q("What does atmosphere mean?", "The layer of air around Earth", [["The hot rock under the crust", "word-guess"], ["The edge of a crater", "word-guess"]], "Air layer.", "OAK-VO-EYJA", true)
      ]),
      lv(11, "connect", "earthquakes-join", [
        { say: "Earthquakes are sudden, violent movements of the ground. Tectonic plate movement causes them.", svg: gyVolcSVG("Earthquakes", 2), fact: "Earthquakes are sudden, violent ground movements caused by tectonic plate movement (Oak National Academy, key stage 3).", words: [["earthquake", "a sudden shaking of the ground"]] },
        { say: "Earthquakes usually happen on or near plate boundaries. Volcanoes do too.", svg: tpCards("Same places", [["Earthquakes", "Plate boundaries"], ["Volcanoes", "Plate boundaries"]], ["#2f5fd0", "#c8432f"]), predict: P("Where do most earthquakes happen?", ["On or near plate boundaries", "Only in deserts"], 0, "Near boundaries."), fact: "Earthquakes usually happen on or near plate boundaries (Oak National Academy, key stage 3).", words: [["boundary", "a line where one area ends and another begins"]] },
        { say: "At a boundary two plates can be locked together yet still pushing. When the rock fractures, that causes an earthquake.", svg: tpChain(["Plates locked", "Rock fractures", "Earthquake"]), fact: "When rock fractures at a plate boundary this causes an earthquake (Oak National Academy, key stage 3).", words: [["fracture", "to crack or break"]] },
        { say: "Small earthquakes can also happen far from boundaries. So most are at boundaries, not all.", svg: tpChain(["Most at boundaries", "A few far away", "Not all"]), fact: "Small earthquakes can occur far from plate boundaries (Oak National Academy, key stage 3).", words: [["most", "nearly all"]] }
      ], { engine: "explain", cfg: { title: "Join volcanoes and earthquakes", hint: "Same cause.", cases: [
        { story: "Volcanoes and earthquakes: what joins them?", slots: [
          SL("Both are linked to tectonic...", "plates", [["rivers", "word-guess"], ["rainfall", "word-guess"]], "Plates."),
          SL("Most happen at plate...", "boundaries", [["centres", "place-swap"], ["peaks", "place-swap"]], "Boundaries."),
          SL("An earthquake is a sudden...", "shaking of the ground", [["flow of lava", "word-guess"], ["fall of ash", "word-guess"]], "Shaking."),
          SL("Some small ones happen...", "far from boundaries", [["never", "false-certainty"], ["only in the sea", "false-certainty"]], "Far away.")] },
        { story: "Earthquakes: how do they start?", slots: [
          SL("Two plates can be...", "locked together", [["very far apart", "word-guess"], ["floating freely", "word-guess"]], "Locked."),
          SL("They still try to...", "move", [["freeze", "word-guess"], ["melt", "word-guess"]], "Move."),
          SL("Then the rock...", "fractures", [["dissolves", "word-guess"], ["erupts", "word-guess"]], "Fractures."),
          SL("That causes an...", "earthquake", [["eruption only", "word-guess"], ["flood only", "word-guess"]], "Earthquake.")] }
      ] } }, [
        Q("What causes earthquakes?", "Tectonic plate movement", [["Strong wind", "word-guess"], ["Heavy rain", "word-guess"]], "Plate movement.", "OAK-VO-EQ"),
        Q("Where do most earthquakes happen?", "On or near plate boundaries", [["In the middle of plates only", "place-swap"], ["In deserts only", "place-swap"]], "Near boundaries.", "OAK-VO-EQ"),
        Q("Can small earthquakes happen far from plate boundaries?", "Yes", [["No, never", "false-certainty"], ["Only in Iceland", "false-certainty"]], "Yes.", "OAK-VO-EQ"),
        Q("What happens when rock fractures at a boundary?", "An earthquake", [["A tide", "word-guess"], ["Snowfall", "word-guess"]], "Earthquake.", "OAK-VO-EQ"),
        Q("What links volcanoes and earthquakes?", "Both happen mostly at plate boundaries", [["Both only happen in summer", "false-certainty"], ["Both are caused by wind", "false-certainty"]], "Plate boundaries.", "OAK-VO-EARTH"),
        Q("What does fracture mean?", "To crack or break", [["To glow", "word-guess"], ["To melt", "word-guess"]], "Crack.", "OAK-VO-EQ", true)
      ]),
      lv(12, "synthesise", "fixed-counted-varied", [
        { say: "Some facts are fixed meanings. A crater is the mouth of a volcano. Magma is underground and lava is on the surface.", svg: tpChain(["Crater = mouth", "Magma = underground", "Lava = surface"]), fact: "A crater is the mouth of a volcano; magma is underground and lava is on the surface (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are counts. About 500 volcanoes are active and about 25 erupt each year. One in twenty people live near one.", svg: tpCards("Counts", [["About 500", "Active volcanoes"], ["About 25", "Erupt a year"], ["1 in 20", "People near one"]], ["#2f5fd0", "#c8432f", "#17856b"]), fact: "About 500 active, 25 erupting a year (RGS); one in twenty people live near one (Oak National Academy).", words: [["count", "to find how many"]] },
        { say: "Some facts vary by type. Shield volcanoes have runny lava and composite volcanoes have thick lava.", svg: tpCards("Varies by type", [["Shield", "Runny lava"], ["Composite", "Thick lava"]], ["#2f5fd0", "#8a4a9e"]), fact: "Shield volcanoes have very runny lava; composite volcanoes have thick lava (Royal Geographical Society).", words: [["type", "a kind of something"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, counted or varies?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "oth", label: "Counted or varies" }],
        items: [{ id: "a", label: "Magma is molten rock underground", icon: "paper", bin: "fix" }, { id: "b", label: "A crater is a volcano's mouth", icon: "paper", bin: "fix" }, { id: "c", label: "About 500 volcanoes are active", icon: "beads", bin: "oth" }, { id: "d", label: "About 25 erupt each year", icon: "beads", bin: "oth" }, { id: "e", label: "Shield lava is runny, composite lava is thick", icon: "waves", bin: "oth" }, { id: "f", label: "Eyjafjallajökull's activity lasted just under 40 days", icon: "ruler", bin: "oth" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "Lava is molten rock on the surface", [["About 25 volcanoes erupt each year", "false-certainty"], ["Eyjafjallajökull lasted about 40 days", "false-certainty"]], "Fixed meaning.", "OAK-VO-FEAT"),
        Q("Which of these is a count?", "About 500 volcanoes are active", [["A crater is the mouth", "false-certainty"], ["Magma is underground", "false-certainty"]], "A count.", "RGS-VOLC"),
        Q("Which of these changes by type of volcano?", "How runny the lava is", [["What a crater is", "false-certainty"], ["The layers of the Earth", "false-certainty"]], "Varies by type.", "RGS-VOLC"),
        Q("Why are numbers such as 500 and 25 called approximate?", "They are averages and estimates", [["They are guesses with no source", "overclaim"], ["They never change", "overclaim"]], "Estimates.", "RGS-VOLC"),
        Q("Which plate boundary fact joins volcanoes and earthquakes?", "Most of both are at plate boundaries", [["Both only happen at the poles", "place-swap"], ["Both only happen at night", "false-certainty"]], "Boundaries.", "OAK-VO-EARTH"),
        Q("What does fixed mean?", "Not changing", [["Broken", "word-guess"], ["Very old", "word-guess"]], "Not changing.", "OAK-VO-FEAT", true)
      ])
    ]
  });
})();
