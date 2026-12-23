// Science Year 3: Rocks, soils and fossils (Oak Rocks and soils unit). Prefix gf. Status draft, like the other science topics.

function gfSoilSVG(cap, n) {
  let s = tpBg(cap, "#e9eef2", "#eef1e6");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  const ST = 'stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
  if (n === 1) {
    let g = '<g data-seq="0/3" data-rise="6" data-ms="520">';
    g += '<rect x="60" y="56" width="280" height="22" fill="#cfe3c4" ' + ST + '/><rect x="60" y="78" width="280" height="24" fill="#e8d9a8" ' + ST + '/><rect x="60" y="102" width="280" height="24" fill="#cdbf98" ' + ST + '/><rect x="60" y="126" width="280" height="22" fill="#b7a98a" ' + ST + "/>";
    g += T(200, 71, "Mud and sand settle in layers", 10) + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="520"><ellipse cx="200" cy="114" rx="30" ry="9" fill="#fbfbf4" ' + ST + '/><path d="M176,114 Q200,106 224,114 M180,118 Q200,112 220,118" fill="none" stroke="' + INK + '" stroke-width="1"/>' + T(200, 98, "A shell is buried", 10) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="520"><ellipse cx="200" cy="138" rx="30" ry="9" fill="#a89870" ' + ST + '/><path d="M176,138 Q200,130 224,138" fill="none" stroke="#6b5a3a" stroke-width="1.4"/>' + T(200, 166, "Minerals fill the hard parts and make a fossil", 10) + "</g>";
    return s + g + kCap(cap);
  }
  let g = '<g data-seq="0/3" data-rise="6" data-ms="520"><path d="M130,58 L130,146 Q130,154 138,154 L222,154 Q230,154 230,146 L230,58 Z" fill="#f4f8fa" ' + ST + '/>';
  g += '<rect x="131" y="64" width="98" height="26" fill="#6b4a2a"/><path d="M140,72 q6,-5 12,0 M168,80 q6,-5 12,0 M196,70 q6,-5 12,0" fill="none" stroke="#17856b" stroke-width="2"/>' + "</g>";
  g += '<g data-seq="1/3" data-rise="6" data-ms="520"><rect x="131" y="90" width="98" height="40" fill="#d9c58a"/>';
  [[146, 100], [162, 108], [180, 98], [196, 112], [212, 102], [150, 120], [172, 122], [200, 124], [218, 118]].forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="3.4" fill="#a89870" stroke="' + INK + '" stroke-width="0.8"/>'; });
  g += '<rect x="131" y="130" width="98" height="23" fill="#9a9aa6"/><circle cx="150" cy="142" r="6" fill="#c9ccd6" stroke="' + INK + '" stroke-width="0.8"/><circle cx="180" cy="144" r="7" fill="#c9ccd6" stroke="' + INK + '" stroke-width="0.8"/><circle cx="212" cy="141" r="6" fill="#c9ccd6" stroke="' + INK + '" stroke-width="0.8"/>' + "</g>";
  g += '<g data-seq="2/3" data-rise="6" data-ms="520">' + T(300, 76, "Organic matter", 11) + T(300, 112, "Rock grains", 11) + T(300, 146, "Bigger rock pieces", 11) + T(60, 76, "Air in gaps", 11) + '<path d="M230,76 L262,76 M230,112 L262,112 M230,146 L262,146 M122,80 L96,76" stroke="' + INK + '" stroke-width="1.2" fill="none"/><circle cx="160" cy="92" r="2" fill="#fff" stroke="' + INK + '" stroke-width="0.8"/><circle cx="188" cy="94" r="2" fill="#fff" stroke="' + INK + '" stroke-width="0.8"/>' + "</g>";
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-UNIT3", text: "Oak National Academy, Rocks and soils (Year 3 science unit, 16 lessons): the unit covers comparing and grouping rocks by appearance and physical properties, understanding fossil formation, and recognising that soils are made from rocks and organic matter (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/curriculum/science-primary/units/rocks-and-soils" },
    { id: "OAK-ROCK3", text: "Oak National Academy, Introduction to rocks (Year 3): rock occurs naturally and can be used for different purposes; a material is a substance from which something is made (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/rocks-and-soils/lessons/introduction-to-rocks" },
    { id: "OAK-FOS3", text: "Oak National Academy, How fossils are formed (Year 3): fossils tell us about things that lived over 10,000 years ago; fossils can be formed from different plants and animals; not every living thing that dies becomes a fossil; some fossils are formed by an imprint of parts of living things like bones, feathers, shells or leaves; children often think only dinosaurs make fossils; things that have never been alive, such as a kettle, a hat or a plastic bottle, are not living things (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/how-fossils-are-formed" },
    { id: "OAK-FOS3B", text: "Oak National Academy, More about fossil formation (Year 3): palaeontology is the study of fossils; some fossils are formed when tree resin hardens into amber with living things trapped inside; some fossils are formed when sediment and minerals fill the hard parts of living things that have died; models can show how fossils are formed because we cannot experience the process first hand (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/more-about-fossil-formation" },
    { id: "OAK-ANN", text: "Oak National Academy, Mary Anning (Year 3, non-statutory): Mary Anning was a famous palaeontologist, known as one of the greatest fossil hunters to have ever lived; the Natural History Museum in London showcases several of her finds; there are still fossils to discover (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/mary-anning-non-statutory" },
    { id: "OAK-SOIL3", text: "Oak National Academy, What soils are made from (Year 3): soil is the loose surface material that covers most land on Earth; the creation of soils occurs over many, many years; soils are a combination of different things including rock, organic matter and air; organic matter comes from plants and animals that are alive or were once alive; children may think soil is any dirt on the ground, that soil was created when Earth was created, or that plants make soil (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/what-soils-are-made-from" },
    { id: "OAK-SOIL3B", text: "Oak National Academy, Different types of soils (Year 3, non-statutory): soil is made through weathering and erosion from rocks and organic matter and air; it takes many years to make new soil (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/different-types-of-soils-non-statutory" },
    { id: "OAK-WEA3", text: "Oak National Academy, Weathering and erosion of rocks (Year 3): weathering is the breaking down of rocks on Earth's surface, over time, by natural forces (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/weathering-and-erosion-of-rocks" },
    { id: "NHM-SOIL", text: "Natural History Museum, Practical observation: What's in soil? (Key stage 2, Year 3): soils are built up of organic and inorganic material; organic means made of parts of living or once living things (checked 23 Dec 2026).", url: "https://nhm.ac.uk/schools/teaching-resources/key-stage-2/rocks-fossils-and-dinosaurs/practical-observation-whats-in-soil.html" }
  ];
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "sci3-rocks", subject: "science", year: 3, strand: "Rocks", title: "Rocks, soils and fossils", status: "draft", sources: SRC,
    levels: [
      {
        n: 1, think: "recognise", skill: "what-is-a-fossil",
        lesson: [
          { say: "Rock occurs naturally. It is a material, a substance that something is made from. People use rock for different purposes.", svg: gfSoilSVG("Rocks", 0), fact: "Rock occurs naturally and can be used for different purposes (Oak National Academy).", words: [["material", "a substance something is made from"]] },
          { say: "A fossil is the preserved remains of something that lived over 10,000 years ago.", svg: gfSoilSVG("A fossil forms", 1), predict: P("How long ago did the living things live that left fossils?", ["Over 10,000 years ago", "Last week"], 0, "Over 10,000 years ago."), fact: "Fossils tell us about things that lived over 10,000 years ago (Oak National Academy).", words: [["fossil", "the preserved remains of something that lived long ago"]] },
          { say: "Fossils can come from different plants and animals. Not every living thing that dies becomes a fossil.", svg: tpCards("Fossils", [["From", "Plants, animals"], ["Not all", "Most do not"]], ["#2f5fd0", "#17856b"]), fact: "Fossils can be formed from different plants and animals; not every living thing that dies becomes a fossil (Oak National Academy).", words: [["preserved", "kept safe over a long time"]] }
        ],
        do: { engine: "sort", cfg: Object.assign({ title: "Could it be a fossil?", hint: "Was it ever alive?",
          bins: [{ id: "y", label: "Could become a fossil" }, { id: "n", label: "Never alive" }],
          items: [{ id: "a", label: "A shell", icon: "block", bin: "y" }, { id: "b", label: "A leaf", icon: "paper", bin: "y" }, { id: "c", label: "A bone", icon: "block", bin: "y" }, { id: "d", label: "A kettle", icon: "block", bin: "n" }, { id: "e", label: "A hat", icon: "paper", bin: "n" }, { id: "f", label: "A plastic bottle", icon: "block", bin: "n" }] }, SORTCFG) },
        quiz: [
          Q("What is a fossil?", "The preserved remains of something that lived long ago", [["A new kind of metal", "name-swap"], ["A type of soil", "name-swap"]], "Preserved remains.", "OAK-FOS3"),
          Q("How long ago did fossil-making living things live?", "Over 10,000 years ago", [["Last week", "time-swap"], ["A year ago", "time-swap"]], "Over 10,000 years ago.", "OAK-FOS3"),
          Q("Which could be turned into a fossil?", "A shell", [["A kettle", "material-guess"], ["A plastic bottle", "material-guess"]], "Once alive.", "OAK-FOS3"),
          Q("Does every living thing that dies become a fossil?", "No, not every one", [["Yes, all of them", "overclaim"], ["Yes, but only dinosaurs", "overclaim"]], "Not every one.", "OAK-FOS3"),
          Q("What does rock being a natural material mean?", "It occurs naturally", [["It is made in a factory", "false-certainty"], ["It is made of plastic", "false-certainty"]], "It occurs naturally.", "OAK-ROCK3", true)
        ]
      },
      {
        n: 2, think: "apply", skill: "what-soil-is-made-from",
        lesson: [
          { say: "Soil is the loose surface material that covers most land on Earth.", svg: gfSoilSVG("Soil", 0), fact: "Soil is the loose surface material that covers most land on Earth (Oak National Academy).", words: [["soil", "the loose surface material that covers most land"]] },
          { say: "Soils are a combination of different things: rock, organic matter and air.", svg: gfSoilSVG("What soil is made from", 0), predict: P("Which is one thing soils are made from?", ["Rock", "Plastic"], 0, "Rock."), fact: "Soils are a combination of different things, including rock, organic matter and air (Oak National Academy).", words: [["organic matter", "material from living or once living plants and animals"]] },
          { say: "Organic matter comes from plants and animals that are alive or were once alive.", svg: tpCards("Organic matter", [["From", "Plants, animals"], ["Alive or not", "Once alive too"]], ["#17856b", "#c8761f"]), fact: "Organic matter comes from plants and animals that are alive or were once alive (Oak National Academy).", words: [["organic", "made of parts of living or once living things"]] }
        ],
        do: { engine: "sort", cfg: Object.assign({ title: "Rock or organic matter?", hint: "From rock, or from living things?",
          bins: [{ id: "r", label: "From rock" }, { id: "o", label: "Organic matter" }],
          items: [{ id: "a", label: "Tiny grains of sand", icon: "beads", bin: "r" }, { id: "b", label: "Silt", icon: "beads", bin: "r" }, { id: "c", label: "Small pebbles", icon: "block", bin: "r" }, { id: "d", label: "Dead leaves", icon: "paper", bin: "o" }, { id: "e", label: "Bits of plant", icon: "paper", bin: "o" }, { id: "f", label: "Remains of an animal", icon: "pen", bin: "o" }] }, SORTCFG) },
        quiz: [
          Q("What is soil?", "The loose surface material that covers most land", [["A kind of fossil", "name-swap"], ["A solid block of rock", "name-swap"]], "Loose surface material.", "OAK-SOIL3"),
          Q("Which three things are soils a combination of?", "Rock, organic matter and air", [["Metal, glass and plastic", "material-guess"], ["Only water", "material-guess"]], "Rock, organic matter, air.", "OAK-SOIL3"),
          Q("Where does organic matter come from?", "Plants and animals that are alive or once alive", [["Only from rocks", "cause-swap"], ["Only from the sea", "cause-swap"]], "Living or once living.", "OAK-SOIL3"),
          Q("What does organic mean?", "Made of parts of living or once living things", [["Made of metal", "name-swap"], ["Made of glass", "name-swap"]], "Living things.", "NHM-SOIL"),
          Q("Which belongs in soil as organic matter?", "Dead leaves", [["Small pebbles", "material-guess"], ["Grains of sand", "material-guess"]], "Dead leaves.", "OAK-SOIL3", true)
        ]
      },
      {
        n: 3, think: "predict", skill: "how-fossils-form",
        lesson: [
          { say: "A shell sinks to the bottom of a sea. Layers of sediment cover it.", svg: gfSoilSVG("A shell is buried", 1), predict: P("What covers the shell?", ["Layers of sediment", "Fresh fruit"], 0, "Sediment."), fact: "Some fossils are formed when sediment and minerals fill the hard parts of living things that have died (Oak National Academy).", words: [["sediment", "small pieces of rock and other material that settle in layers"]] },
          { say: "Over a very long time sediment and minerals fill the hard parts. This makes a fossil.", svg: gfSoilSVG("A fossil forms", 1), fact: "Some fossils are formed when sediment and minerals fill the hard parts of living things that have died (Oak National Academy).", words: [["mineral", "a natural crystal-like material"]] },
          { say: "Sometimes tree resin hardens into amber. Living things can be trapped inside it.", svg: tpCards("Amber", [["Starts as", "Tree resin"], ["Becomes", "Amber"]], ["#c8761f", "#8a4a9e"]), predict: P("What does tree resin harden into?", ["Amber", "Soil"], 0, "Amber."), fact: "Some fossils are formed when tree resin hardens into amber, with living things trapped inside (Oak National Academy).", words: [["amber", "hardened tree resin"]] },
          { say: "Some fossils are imprints of parts of living things, like bones, feathers, shells or leaves. Scientists use models because we cannot watch it happen.", svg: tpCards("Imprints", [["Parts", "Bones, shells, leaves"], ["Study", "Models and fossils"]], ["#2f5fd0", "#17856b"]), fact: "Some fossils are formed by an imprint of parts of living things, like bones, feathers, shells or leaves (Oak National Academy).", words: [["imprint", "a mark left by pressing"]] }
        ],
        do: { engine: "predict", cfg: { title: "How would it become a fossil?", beats: [
          { say: "A shell is buried under layers of sediment.", svg: tpChain(["Shell buried", "Sediment and minerals"]), reveal: tpChain(["Shell buried", "Hard parts filled", "Fossil"]), predict: P("What fills the hard parts?", ["Sediment and minerals", "Fresh water only", "Air only"], 0, "Sediment and minerals.") },
          { say: "An insect is caught in sticky tree resin.", svg: tpChain(["Insect in resin", "Resin hardens"]), reveal: tpChain(["Insect in resin", "Hardens", "Amber"]), predict: P("What does the resin become?", ["Amber", "Soil", "Water"], 0, "Amber.") },
          { say: "A leaf presses into soft mud.", svg: tpChain(["Leaf in mud", "Mud sets"]), reveal: tpChain(["Leaf in mud", "Mud sets", "Imprint"]), predict: P("What does the leaf leave?", ["An imprint", "A volcano", "A new leaf"], 0, "An imprint.") }
        ] } },
        quiz: [
          Q("What fills the hard parts of some dead living things to make fossils?", "Sediment and minerals", [["Fresh air", "cause-swap"], ["Hot lava", "cause-swap"]], "Sediment and minerals.", "OAK-FOS3B"),
          Q("What does tree resin harden into?", "Amber", [["Marble", "name-swap"], ["Chalk", "name-swap"]], "Amber.", "OAK-FOS3B"),
          Q("What can be trapped inside amber?", "Living things", [["Only metals", "material-guess"], ["Nothing at all", "material-guess"]], "Living things.", "OAK-FOS3B"),
          Q("What is an imprint?", "A mark left by pressing", [["A kind of rock", "name-swap"], ["A type of soil", "name-swap"]], "A mark.", "OAK-FOS3"),
          Q("Why do scientists use models to show fossil formation?", "We cannot experience the process first hand", [["Fossils form in a minute", "cause-swap"], ["Models are bigger", "cause-swap"]], "Cannot watch it.", "OAK-FOS3B", true)
        ]
      },
      {
        n: 4, think: "diagnose", skill: "spot-fossil-and-soil-mistakes",
        lesson: [
          { say: "Check the claim: only dinosaurs make fossils. Oak says children often think this, but it is a misconception. Fossils form from different plants and animals.", svg: tpCards("Check", [["Claim", "Only dinosaurs"], ["Oak says", "Many plants, animals"]], ["#c8432f", "#17856b"]), fact: "Children often think that only dinosaurs make fossils (Oak National Academy).", words: [["misconception", "an idea that sounds right but is wrong"]] },
          { say: "Check the claim: plants make soil. Oak lists this as a common mix-up. Soil is made from rock, organic matter and air over many years.", svg: tpCards("Check", [["Claim", "Plants make soil"], ["Oak says", "Rock, matter, air"]], ["#c8432f", "#17856b"]), fact: "Children may think that plants make soil (Oak National Academy).", words: [["evidence", "facts that show something is true"]] },
          { say: "Check the claim: soil is any dirt on the ground. Soil is a loose surface material made of rock, organic matter and air.", svg: tpCards("Check", [["Claim", "Any dirt"], ["Oak says", "A specific material"]], ["#c8432f", "#17856b"]), fact: "Children may think that soil is any dirt on the ground (Oak National Academy).", words: [["claim", "something said to be true"]] }
        ],
        do: { engine: "claim", cfg: { title: "Check the claim", questions: [
          CL("Rocks: Ana says only dinosaurs make fossils.", "Is Ana right?", "No, fossils form from many plants and animals", [["Yes, only dinosaurs", "overclaim"], ["Yes, only fish", "overclaim"]], "Many plants and animals.", "OAK-FOS3"),
          CL("Rocks: Ben says plants make soil.", "Is Ben right?", "No, soil is made from rock, organic matter and air", [["Yes, only plants make it", "overclaim"], ["Yes, in a day", "overclaim"]], "Not made by plants.", "OAK-SOIL3"),
          CL("Rocks: Cleo says every living thing that dies becomes a fossil.", "Is Cleo right?", "No, not every one does", [["Yes, every one", "overclaim"], ["Yes, in a week", "overclaim"]], "Not every one.", "OAK-FOS3")
        ] } },
        quiz: [
          Q("Do only dinosaurs make fossils?", "No, other plants and animals do too", [["Yes, only dinosaurs", "overclaim"], ["Yes, only fish", "overclaim"]], "Other plants and animals too.", "OAK-FOS3"),
          Q("Do plants make soil?", "No, soil is made from rock, organic matter and air", [["Yes, only plants", "overclaim"], ["Yes, only worms", "overclaim"]], "Not made by plants.", "OAK-SOIL3"),
          Q("Is soil any dirt on the ground?", "No, it is a specific loose surface material", [["Yes, any dirt", "overclaim"], ["Yes, any sand", "overclaim"]], "A specific material.", "OAK-SOIL3"),
          Q("How long does new soil take to be made?", "Many years", [["One day", "time-swap"], ["One minute", "time-swap"]], "Many years.", "OAK-SOIL3B"),
          Q("What does misconception mean?", "An idea that sounds right but is wrong", [["A true fact", "name-swap"], ["A kind of rock", "name-swap"]], "Sounds right, is wrong.", "OAK-FOS3", true)
        ]
      },
      {
        n: 5, think: "explain", skill: "rock-to-soil-and-fossils",
        lesson: [
          { say: "Weathering breaks rocks down on Earth's surface, over time, by natural forces.", svg: tpChain(["Rock", "Weathering", "Small pieces"]), predict: P("What breaks rocks down over time?", ["Weathering", "Fossils"], 0, "Weathering."), fact: "Weathering is the breaking down of rocks on Earth's surface, over time, by natural forces (Oak National Academy).", words: [["weathering", "breaking down rock in place by natural forces"]] },
          { say: "Soil forms through weathering and erosion of rock, mixed with organic matter and air.", svg: gfSoilSVG("Soil is a mixture", 0), fact: "Soil is made through weathering and erosion from rocks, organic matter and air (Oak National Academy).", words: [["erosion", "carrying bits of rock and earth away"]] },
          { say: "Making new soil takes many years. Scientists called palaeontologists study fossils. Mary Anning was one of the greatest fossil hunters.", svg: tpCards("People", [["Palaeontologist", "Studies fossils"], ["Mary Anning", "Fossil hunter"]], ["#8a4a9e", "#2f5fd0"]), fact: "Mary Anning was a famous palaeontologist, known as one of the greatest fossil hunters (Oak National Academy).", words: [["palaeontology", "the study of fossils"]] }
        ],
        do: { engine: "explain", cfg: { title: "From rock to soil, and fossils", hint: "Weathering, organic matter, years.", cases: [
          { story: "Rocks: how soil is made.", slots: [
            SL("Weathering breaks rock into small...", "pieces", [["clouds", "name-swap"], ["maps", "name-swap"]], "Pieces."),
            SL("Soil also contains organic matter and...", "air", [["plastic", "material-guess"], ["metal", "material-guess"]], "Air."),
            SL("Making new soil takes many...", "years", [["seconds", "time-swap"], ["minutes", "time-swap"]], "Years."),
            SL("Organic matter comes from living or once... things", "living", [["frozen", "name-swap"], ["metal", "name-swap"]], "Living.")] },
          { story: "Rocks: fossils and fossil hunters.", slots: [
            SL("A person who studies fossils is a...", "palaeontologist", [["pilot", "name-swap"], ["pianist", "name-swap"]], "Palaeontologist."),
            SL("Mary Anning was a famous fossil...", "hunter", [["painter", "name-swap"], ["baker", "name-swap"]], "Hunter."),
            SL("Her finds are shown in the Natural History...", "Museum", [["Mountain", "name-swap"], ["Market", "name-swap"]], "Museum."),
            SL("There are still fossils to...", "discover", [["forget", "name-swap"], ["melt", "name-swap"]], "Discover.")] }
        ] } },
        quiz: [
          Q("What breaks rock down into small pieces over time?", "Weathering", [["Fossilising", "name-swap"], ["Amber", "name-swap"]], "Weathering.", "OAK-WEA3"),
          Q("Which two natural processes help make soil from rock?", "Weathering and erosion", [["Painting and farming", "cause-swap"], ["Music and maps", "cause-swap"]], "Weathering and erosion.", "OAK-SOIL3B"),
          Q("What is palaeontology?", "The study of fossils", [["The study of soil", "name-swap"], ["The study of weather", "name-swap"]], "Fossils.", "OAK-FOS3B"),
          Q("Who was Mary Anning?", "A famous fossil hunter", [["A famous pilot", "person-swap"], ["A famous painter", "person-swap"]], "Fossil hunter.", "OAK-ANN"),
          Q("What does weathering do to rock?", "Breaks it down over time", [["Makes it a fossil", "name-swap"], ["Turns it to amber", "name-swap"]], "Breaks it down.", "OAK-WEA3", true)
        ]
      }
    ]
  });
})();
