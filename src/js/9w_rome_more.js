// Ancient Rome, levels 6 to 12: road sums, water journey, republic to fall, the dome, a day on the road, estimates, what lasted.

function rmAqSVG(cap, n) {
  let s = tpBg(cap, "#cfe6f2", "#f1f6e6") + '<path d="M0 130H400V210H0Z" fill="#c8d9a0"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="700">' + [0, 1, 2, 3, 4, 5].map(function (k) { const x = 50 + k * 58; return '<path d="M' + x + ' 150V104H' + (x + 58) + 'V150" fill="#d9bd84" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x + 8) + " 150V122Q" + (x + 29) + " 98 " + (x + 50) + " 122V150" + '" fill="#cfe6f2" stroke="' + INK + '" stroke-width="2"/>'; }).join("") + "</g>";
  if (n >= 1) s += '<g data-seq="1/3" data-rise="0" data-ms="900" data-grow="0.05" data-bx="40" data-by="100"><path d="M40 100H360" stroke="#2f7fc0" stroke-width="6" stroke-linecap="round"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="600"><path d="M50 82L350 100" stroke="#c8432f" stroke-width="2" stroke-dasharray="5 4"/></g>';
  return s + pill(200, 62, n >= 2 ? "Water runs downhill, a little at a time" : n >= 1 ? "Water flows along the top" : "Arches carry the channel", 13) + kCap(cap);
}

function rmDomeSVG(cap, n) {
  let s = tpBg(cap, "#e8eef4", "#f1f6e6") + '<rect x="90" y="130" width="220" height="80" fill="#d9bd84" stroke="' + INK + '" stroke-width="2.2"/>';
  s += '<g data-seq="0/2" data-rise="8" data-ms="700"><path d="M100 130A100 60 0 0 1 300 130Z" fill="#c9b99a" stroke="' + INK + '" stroke-width="2.4"/></g>';
  if (n >= 1) s += '<g data-seq="1/2" data-rise="6" data-ms="600"><circle cx="200" cy="90" r="9" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/><path d="M200 99V130" stroke="#f0b429" stroke-width="3" opacity=".7"/></g>';
  return s + pill(200, 52, n >= 1 ? "A hole at the top lets in light" : "A dome of poured concrete", 13) + kCap(cap);
}

(function () {
  const RM = TOPICS.filter(function (t) { return t.id === "his-rome"; })[0];
  RM.sources.push(
    { id: "WHE-RENG2", text: "World History Encyclopedia, Roman Engineering: the Via Appia, built from 312 BCE, connected Rome to Capua, 190 km apart; Rome's first aqueduct, the 16 km long Aqua Appia, was built in 312 BCE; the Aqua Marcia of 144 to 140 BCE was 91 km long; Roman aqueducts used gravity, not pumps, with a slight downward slope for the water to flow; the largest Roman aqueduct, the 49 m high Pont du Gard, was completed about 50 CE; construction of the Colosseum began in 72 CE; the Pantheon was completed about 125 CE; Claudius's 6 km tunnel to drain Lake Fucinus took 11 years and used about 30,000 workers (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Roman_Engineering/" },
    { id: "ZME-ROADS", text: "ZME Science, How Roman roads were built (secondary): the Roman road network is estimated at more than 400,000 km, of which over 80,000 km were stone-paved; the Via Appia linked Rome to Capua and was typical of Roman roads in running in a nearly straight line (checked 22 Dec 2026).", url: "https://zmescience.com/science/how-roman-roads-were-built" },
    { id: "IE-ROADS", text: "Interesting Engineering, All roads really did lead to Rome (secondary): inns called mansiones stood 16 to 19 miles (25 to 30 km) apart along Roman roads, with taverns for refreshment and new towns growing up beside them; the Appian Way was built in 312 BCE and named for the official Appius Claudius Caecus (checked 22 Dec 2026).", url: "https://interestingengineering.com/culture/all-roads-really-did-lead-to-rome" },
    { id: "WHE-REST", text: "World History Encyclopedia, Roman Engineering article: the Romans had an extended road network stretching from northern England to southern Egypt, with a total length of no less than 120,000 km during the Empire (a lower estimate than other sources, checked 22 Dec 2026).", url: "https://www.worldhistory.org/article/339/the-roman-bridge-builder-some-aspects-of-his-work" },
    { id: "NG-BUILDERS", text: "National Geographic, How the ancient Romans became the world's greatest builders: at its peak in the early second century AD Rome ruled around one-fifth to one-quarter of the world's population across more than two million square miles connected by 200,000 miles of roads, of which over 53,000 were paved; the Romans borrowed techniques from the Greeks and Etruscans; some Roman roads, aqueducts, bridges and ports are still used (checked 22 Dec 2026).", url: "https://www.nationalgeographic.com/history/article/ancient-roman-empire-bridges-buildings" },
    { id: "ASME-DOME", text: "ASME, 5 Engineering Feats from the Roman Empire: Roman engineers used early cranes and a concrete mix that has held up for two thousand years; several types of Roman concrete could set underwater; the Pantheon is the largest unreinforced concrete structure in the world (checked 22 Dec 2026).", url: "https://www.asme.org/topics-resources/content/5-engineering-feats-from-the-roman-empire" },
    { id: "HH-INVENT", text: "History Hit, 10 Ancient Roman Inventions (secondary): the Pantheon, built about AD 126 to 128, has a 42 metre poured concrete dome and is the largest unsupported concrete dome ever built (checked 22 Dec 2026).", url: "https://www.historyhit.com/significant-inventions-from-ancient-rome/" },
    { id: "HISTORY-AQ", text: "History.com, 10 Innovations That Built Ancient Rome: aqueducts first developed around 312 BC used gravity to carry water along stone, lead and concrete pipelines into cities; hundreds of aqueducts were built across the empire, some carrying water as far as 60 miles; the Trevi Fountain is supplied by a restored Aqua Virgo, one of ancient Rome's 11 aqueducts (checked 22 Dec 2026).", url: "https://www.history.com/.amp/news/10-innovations-that-built-ancient-rome" },
    { id: "LIVESCI-ROME2", text: "Live Science, Ancient Rome: Rome ceased to be a republic in 27 BC when Octavian was given the title Augustus, meaning revered one; historians date the Roman Empire from 27 BC to AD 476; the period from 27 BC to AD 180 is called the Pax Romana, or Roman Peace; the Western Roman Empire collapsed in AD 476 when its last emperor was dethroned, while the Eastern Roman Empire continued for nearly a thousand years (checked 22 Dec 2026).", url: "https://www.livescience.com/ancient-rome" }
  );

  RM.levels.push({
    n: 6, think: "calculate", skill: "road-sums",
    lesson: [
      { say: "The Romans built a huge road network. One estimate is more than four hundred thousand kilometres. Over eighty thousand were paved with stone.", svg: tpBars("Roman roads (km, one estimate)", [["All roads", 400000, "#a67840"], ["Stone-paved", 80000, "#2f5fd0"]], 420000), predict: P("Roughly what fraction of roads was stone-paved?", ["One fifth", "Half", "All of them"], 0, "80,000 is one fifth of 400,000."), fact: "One estimate puts the Roman road network at over 400,000 km, with over 80,000 km paved in stone.", words: [["paved", "covered with a hard flat surface"]] },
      { say: "The first great road was the Via Appia, begun in 312 BC. It joined Rome to Capua, 190 km away.", svg: tpPlaces("Via Appia", [["Rome", 120, 60, "r", "#c8432f"], ["Capua", 220, 150, "r"]], { sky: "#e4eef4", land: "#c8d9a0", sea: "M0 150L120 190L400 190V210H0Z" }), fact: "The Via Appia, built from 312 BCE, connected Rome to Capua, 190 km apart.", words: [["Via Appia", "the Appian Way, Rome's first great road"]] },
      { say: "Inns called mansiones stood every 25 to 30 kilometres. A traveller could rest there. How many inns along 100 km at one every 25 km?", svg: tpChain(["Road", "Inn every 25 km", "Rest and food", "Back on the road"]), predict: P("How many 25 km stretches fit in 100 km?", ["4", "25", "2"], 0, "100 divided by 25 is 4."), fact: "Inns called mansiones stood 25 to 30 km apart along Roman roads.", words: [["mansio", "a Roman road inn"]] },
      { say: "Estimates differ. One writer says no less than 120,000 km. Another says over 400,000. Both are guesses made from what survives, so a careful historian says about how much.", svg: tpBars("Two estimates (km)", [["Lower estimate", 120000, "#8a8f98"], ["Higher estimate", 400000, "#a67840"]], 420000), fact: "Estimates of the Roman road network range from at least 120,000 km to over 400,000 km.", words: [["estimate", "a careful guess about a number"]] },
      { say: "Their roads reached from northern England to southern Egypt. A road in Britain could join a road in Egypt through the same network.", svg: tpPlaces("North to south", [["Northern England", 200, 50, "r"], ["Rome", 200, 120, "r", "#c8432f"], ["Southern Egypt", 200, 190, "r"]], { sky: "#e4eef4", land: "#c8d9a0" }), fact: "The road network stretched from northern England to southern Egypt.", words: [["network", "many routes that join up"]] }
    ],
    do: { engine: "predict", cfg: { title: "Road sums", beats: [
      { say: "A stretch of road is 100 km. An inn stands every 25 km.", svg: rmAqSVG("Inns", 0), reveal: rmAqSVG("4 stretches", 2), predict: P("How many 25 km stretches?", ["4", "25", "2"], 0, "100 divided by 25 is 4.") },
      { say: "400,000 km of road. One fifth was paved.", svg: tpBars("Roads", [["All", 400000, "#a67840"]], 420000), reveal: tpBars("Roads", [["All", 400000, "#a67840"], ["Paved", 80000, "#2f5fd0"]], 420000), predict: P("How much was paved?", ["80,000 km", "40,000 km", "200,000 km"], 0, "One fifth of 400,000 is 80,000.") }
    ] } },
    quiz: [
      Q("Which road joined Rome to Capua?", "The Via Appia", [["The Silk Road", "place-swap"], ["The Royal Road", "place-swap"]], "The Via Appia joined Rome to Capua.", "WHE-RENG2"),
      Q("How far apart were Rome and Capua along the Via Appia?", "190 km", [["19 km", "number-swap"], ["1,900 km", "number-swap"]], "They were 190 km apart.", "WHE-RENG2"),
      Q("About how far apart were the road inns?", "25 to 30 km", [["2 to 3 km", "number-swap"], ["250 to 300 km", "number-swap"]], "Mansiones stood 25 to 30 km apart.", "IE-ROADS"),
      Q("What was one estimate for the length of the road network?", "Over 400,000 km", [["About 400 km", "number-swap"], ["About 40 km", "number-swap"]], "One estimate is over 400,000 km.", "ZME-ROADS"),
      Q("How many inns fit in 100 km at one every 25 km?", "4", [["25", "calc-slip"], ["2", "calc-slip"]], "100 divided by 25 is 4.", "IE-ROADS"),
      Q("Why do estimates of the road network differ?", "They are careful guesses from what survives", [["Nobody ever built roads", "false-certainty"], ["The roads moved", "false-certainty"]], "Estimates differ because they are guesses from surviving evidence.", "WHE-REST", true)
    ] });

  RM.levels.push({
    n: 7, think: "trace", skill: "water-journey",
    lesson: [
      { say: "Follow the water. Rome's first aqueduct, the Aqua Appia, was built in 312 BC. It was 16 kilometres long.", svg: rmAqSVG("The Aqua Appia", 0), fact: "Rome's first aqueduct, the 16 km Aqua Appia, was built in 312 BCE.", words: [["aqueduct", "a channel that carries water"]] },
      { say: "How does water flow with no pump? Downhill. The channel sloped very gently, and gravity did the work.", svg: rmAqSVG("A gentle slope", 2), predict: P("What moved the water along an aqueduct?", ["Gravity", "Pumps", "Wind"], 0, "Roman aqueducts used gravity, not pumps."), fact: "Roman aqueducts used gravity, not pumps, with a slight downward slope.", words: [["gravity", "the pull that makes things fall downwards"]] },
      { say: "Later aqueducts were longer. The Aqua Marcia, 144 to 140 BC, was 91 kilometres long. Much of it ran underground.", svg: tpBars("Two aqueducts (km)", [["Aqua Appia", 16, "#2f7fc0"], ["Aqua Marcia", 91, "#2f5fd0"]], 100), predict: P("About how many times longer is 91 km than 16 km?", ["About 6 times", "About 2 times", "About 60 times"], 0, "91 divided by 16 is about 6."), fact: "The Aqua Marcia was 91 km long.", words: [["underground", "below the surface of the land"]] },
      { say: "Where a valley blocked the way, they built arches. The Pont du Gard, about AD 50, is 49 metres high. It is the biggest Roman aqueduct bridge.", svg: rmAqSVG("Arches across a valley", 1), fact: "The Pont du Gard, the largest Roman aqueduct, is 49 m high and was completed about 50 CE.", words: [["arch", "a curved shape that holds up weight"]] },
      { say: "Hundreds of aqueducts were built. Some carried water as far as 60 miles. One still feeds the Trevi Fountain today.", svg: tpChain(["312 BC first aqueduct", "Hundreds built across the empire", "Some still in use today"]), fact: "The Trevi Fountain is supplied by a restored Aqua Virgo, one of ancient Rome's 11 aqueducts.", words: [["restored", "repaired to work again"]] }
    ],
    do: { engine: "sort", cfg: { title: "Water journey", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Which helped the water flow, and which did not?",
      bins: [{ id: "yes", label: "Used by Roman aqueducts" }, { id: "no", label: "Not used" }],
      items: [{ id: "grav", label: "Gravity", icon: "waves", bin: "yes" }, { id: "slope", label: "A gentle slope", icon: "ruler", bin: "yes" }, { id: "arch", label: "Arches over valleys", icon: "block", bin: "yes" }, { id: "pump", label: "Electric pumps", icon: "block", bin: "no" }, { id: "steam", label: "Steam engines", icon: "block", bin: "no" }] } },
    quiz: [
      Q("When was the Aqua Appia built?", "312 BC", [["112 BC", "number-swap"], ["512 BC", "number-swap"]], "Rome's first aqueduct dates from 312 BCE.", "WHE-RENG2"),
      Q("How long was the Aqua Appia?", "16 km", [["160 km", "number-swap"], ["1.6 km", "number-swap"]], "It was 16 km long.", "WHE-RENG2"),
      Q("What moved water along a Roman aqueduct?", "Gravity", [["Steam", "force-swap"], ["Electric pumps", "force-swap"]], "Aqueducts used gravity.", "WHE-RENG2"),
      Q("How long was the Aqua Marcia?", "91 km", [["9 km", "number-swap"], ["910 km", "number-swap"]], "The Aqua Marcia was 91 km long.", "WHE-RENG2"),
      Q("How high is the Pont du Gard?", "49 m", [["4.9 m", "number-swap"], ["490 m", "number-swap"]], "It is 49 m high.", "WHE-RENG2"),
      Q("Which famous fountain is still fed by a restored aqueduct?", "The Trevi Fountain", [["The Colosseum", "place-swap"], ["The Pantheon", "place-swap"]], "The Trevi Fountain is supplied by the restored Aqua Virgo.", "HISTORY-AQ", true)
    ] });

  RM.levels.push({
    n: 8, think: "sequence", skill: "republic-to-fall",
    lesson: [
      { say: "Put Rome on a timeline. In 509 BC it became a republic. In 27 BC Octavian was given the title Augustus. The Empire began.", svg: tpStrip("Rome (BC to AD)", -550, 500, [["Republic", -509, -27, "#2f5fd0"], ["Empire", -27, 476, "#c8432f"]], [["509 BC", -509], ["27 BC", -27], ["AD 476", 476]]), predict: P("In 27 BC the republic ended and the Empire began under...", ["Augustus", "Romulus", "Hadrian"], 0, "Octavian was given the title Augustus."), fact: "Rome ceased to be a republic in 27 BC when Octavian was given the title Augustus.", words: [["republic", "a state without a king, ruled by chosen leaders"]] },
      { say: "The Republic lasted about 480 years, from 509 to 27 BC. Count back: 509 minus 27 is 482.", svg: tpBars("Years of the Republic", [["509 BC to 27 BC", 482, "#2f5fd0"]], 520), predict: P("What is 509 minus 27?", ["482", "536", "492"], 0, "509 minus 27 is 482."), fact: "The Republic lasted about 480 years.", words: [["subtract", "to take one number from another"]] },
      { say: "The early Empire had a long calm. From 27 BC to AD 180 it is called the Pax Romana, the Roman Peace. Rome was stable then, compared with before and after.", svg: tpStrip("The Roman Peace", -50, 250, [["Pax Romana", -27, 180, "#17856b"]], [["27 BC", -27], ["AD 180", 180]]), fact: "The Pax Romana, from 27 BC to AD 180, was a period when Rome was relatively stable.", words: [["Pax Romana", "the Roman Peace"]] },
      { say: "In AD 285 the empire was split into Western and Eastern halves. The West ended in AD 476 when its last emperor was removed.", svg: tpChain(["285: split in two", "West and East part ways", "476: last Western emperor removed"]), predict: P("In which year did the Western Empire fall?", ["AD 476", "AD 276", "AD 1476"], 0, "The last Western emperor was dethroned in AD 476."), fact: "The Western Roman Empire collapsed in AD 476.", words: [["dethrone", "to remove a ruler from power"]] },
      { say: "The East did not fall then. It carried on for nearly a thousand years. The empire was one story with two endings.", svg: tpStrip("Two halves (AD)", 250, 1500, [["West", 285, 476, "#8a8f98"], ["East", 285, 1453, "#c8761f"]], [["285", 285], ["476", 476], ["1453", 1453]]), fact: "The Eastern Roman Empire continued for nearly a thousand years after the West fell.", words: [["Byzantine", "the name later given to the Eastern Roman Empire"]] }
    ],
    do: { engine: "sort", cfg: { title: "Before or after 27 BC?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "27 BC is when Augustus took the title.",
      bins: [{ id: "before", label: "Republic, before 27 BC" }, { id: "after", label: "Empire, after 27 BC" }],
      items: [{ id: "a", label: "Rome becomes a republic, 509 BC", icon: "hall", bin: "before" }, { id: "b", label: "First aqueduct, 312 BC", icon: "waves", bin: "before" }, { id: "c", label: "Augustus is named", icon: "block", bin: "after" }, { id: "d", label: "Colosseum begun, AD 72", icon: "hall", bin: "after" }, { id: "e", label: "Western Empire falls, AD 476", icon: "block", bin: "after" }] } },
    quiz: [
      Q("When did Rome become a republic, by this timeline?", "509 BC", [["209 BC", "number-swap"], ["909 BC", "number-swap"]], "The Republic began in 509 BC.", "LUMEN-ROME"),
      Q("Who was given the title Augustus?", "Octavian", [["Hadrian", "ruler-mix"], ["Romulus", "ruler-mix"]], "Octavian became Augustus in 27 BC.", "LIVESCI-ROME2"),
      Q("What does Augustus mean?", "Revered one", [["Brave soldier", "word-guess"], ["River king", "word-guess"]], "Augustus means revered one.", "LIVESCI-ROME2"),
      Q("What is 509 minus 27?", "482", [["536", "calc-slip"], ["492", "calc-slip"]], "509 minus 27 is 482.", "LIVESCI-ROME2"),
      Q("What is the Pax Romana?", "A long calm period called the Roman Peace", [["A famous road", "form-swap"], ["A Roman god", "form-swap"]], "It is the Roman Peace, 27 BC to AD 180.", "LIVESCI-ROME2"),
      Q("In which year did the Western Empire collapse?", "AD 476", [["AD 276", "number-swap"], ["AD 1476", "number-swap"]], "The West collapsed in AD 476.", "LIVESCI-ROME2", true)
    ] });

  RM.levels.push({
    n: 9, think: "construct", skill: "concrete-and-dome",
    lesson: [
      { say: "The Pantheon in Rome was finished about AD 125. It has a huge dome. The dome is made of poured concrete.", svg: rmDomeSVG("The Pantheon dome", 0), fact: "The Pantheon was completed about 125 CE.", words: [["dome", "a rounded roof like half a ball"]] },
      { say: "How wide is it? The poured concrete dome is 42 metres across. It is the largest unsupported concrete dome ever built.", svg: tpBars("Dome width (m)", [["Pantheon dome", 42, "#c9b99a"], ["A football pitch's width, about", 68, "#a8d08d"]], 80), fact: "The Pantheon's poured concrete dome is 42 m across and the largest unsupported concrete dome ever built.", words: [["unsupported", "held up without extra props"]] },
      { say: "It has a round hole in the top that lets light in. The dome stands with no steel inside. It is the largest unreinforced concrete structure in the world.", svg: rmDomeSVG("Light from above", 1), predict: P("What is inside the Pantheon's concrete to strengthen it?", ["No steel at all", "Steel bars", "Glass"], 0, "It is unreinforced concrete."), fact: "The Pantheon is the largest unreinforced concrete structure in the world.", words: [["unreinforced", "without steel bars inside"]] },
      { say: "Roman concrete could do something special. Several types set underwater. That helped them build harbours and bridge piers.", svg: tpChain(["Mix concrete", "Pour it in water", "It sets underwater", "Harbours and bridge piers"]), fact: "Several types of Roman concrete could set underwater.", words: [["harbour", "a safe place for ships"]] },
      { say: "It lasts. The mix has held up for two thousand years. Roman engineers also used early cranes to lift heavy things.", svg: tpStrip("How long it has lasted (years)", 0, 2100, [["Roman concrete", 0, 2000, "#c9b99a"]], [["AD 125", 0], ["Today", 1900]]), fact: "A Roman concrete mix has held up for two thousand years.", words: [["crane", "a machine for lifting heavy things"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claims about the dome", questions: [
      CL("Jo says: The Pantheon dome has steel bars inside.", "Is Jo right?", "No. It is unreinforced concrete", [["Yes. Steel holds it up", "false-certainty"], ["Yes. Glass bars", "false-certainty"]], "It is the largest unreinforced concrete structure.", "ASME-DOME"),
      CL("Kit says: Roman concrete could set underwater.", "Is Kit right?", "Yes. Several types did", [["No. Concrete never sets in water", "false-certainty"], ["No. Romans had no concrete", "false-certainty"]], "Several types could set underwater.", "ASME-DOME"),
      CL("Lou says: The Pantheon dome is only 4 metres across.", "Is Lou right?", "No. It is 42 metres", [["Yes. It is tiny", "number-swap"], ["Yes. It is 4 metres", "number-swap"]], "The dome is 42 m across.", "HH-INVENT")
    ] } },
    quiz: [
      Q("What is the Pantheon's dome made of?", "Poured concrete", [["Marble blocks only", "material-guess"], ["Wood", "material-guess"]], "It is poured concrete.", "HH-INVENT"),
      Q("How wide is the Pantheon's dome?", "42 m", [["4.2 m", "number-swap"], ["420 m", "number-swap"]], "The dome is 42 m across.", "HH-INVENT"),
      Q("When was the Pantheon completed, about?", "AD 125", [["AD 25", "number-swap"], ["AD 525", "number-swap"]], "It was completed about 125 CE.", "WHE-RENG2"),
      Q("What is special about the Pantheon concrete?", "It has no steel inside", [["It is made of gold", "material-guess"], ["It is hollow glass", "material-guess"]], "It is unreinforced.", "ASME-DOME"),
      Q("Where could some Roman concrete set?", "Underwater", [["Only in freezers", "false-certainty"], ["Only in space", "false-certainty"]], "Several types set underwater.", "ASME-DOME"),
      Q("What did the Aqua Marcia use to move water?", "Gravity", [["Steam", "force-swap"], ["Pumps", "force-swap"]], "Aqueducts used gravity.", "WHE-RENG2", true)
    ] });

  RM.levels.push({
    n: 10, think: "imagine", skill: "day-on-the-road",
    lesson: [
      { say: "Imagine you are a traveller leaving Rome. You take the Via Appia, heading south. Capua is 190 kilometres away.", svg: tpPlaces("Leaving Rome", [["Rome", 120, 60, "r", "#c8432f"], ["Capua", 220, 150, "r"]], { sky: "#e4eef4", land: "#c8d9a0", sea: "M0 150L120 190L400 190V210H0Z" }), fact: "The Via Appia ran from Rome to Capua, 190 km away.", words: [["traveller", "a person on a journey"]] },
      { say: "The road is straight for long stretches. Large slabs of stone make a hard surface. Wagons and walkers can use it in all weathers.", svg: tpChain(["Dig the road bed", "Add layers of stone", "Top with paving slabs", "A road that lasts"]), fact: "The Via Appia was typical of Roman roads in running nearly straight.", words: [["slab", "a flat thick piece of stone"]] },
      { say: "Every 25 or 30 kilometres you reach an inn, a mansio. You rest and eat. Taverns serve food and drink. Towns grow up beside such inns.", svg: tpCards("At the inn", [["Mansio", "A place to sleep"], ["Tavern", "Food and drink"]]), predict: P("How often did inns stand along the road?", ["Every 25 to 30 km", "Every 2 km", "Every 250 km"], 0, "Mansiones stood 25 to 30 km apart."), fact: "Taverns and new towns grew up beside the road inns.", words: [["tavern", "a place that serves food and drink"]] },
      { say: "Who named the road? It was named for Appius Claudius Caecus, the official who began it in 312 BC. Roman roads were often named after the officials who paved them.", svg: tpCards("Named after a person", [["Appia", "Appius Claudius Caecus"], ["Year", "312 BC"]]), fact: "The Appian Way was named for the Roman official Appius Claudius Caecus.", words: [["official", "a person with a public job"]] },
      { say: "Roads changed the empire. Armies and goods travelled faster. Ideas travelled too. Many Roman roads later became the highways of today.", svg: tpChain(["Armies and goods move faster", "Towns grow along the road", "Many roads become modern highways"]), fact: "Many Roman roads were paved over and became major highways of today.", words: [["highway", "a main road"]] }
    ],
    do: { engine: "explain", cfg: { title: "A day on the Roman road", hint: "Think about stages, inns and towns.", cases: [
      { story: "Check what you would find on the Via Appia.", slots: [
        SL("The road joined Rome to...", "Capua", [["Giza", "place-swap"], ["Athens", "place-swap"]], "190 km away."),
        SL("Inns stood every...", "25 to 30 km", [["2 to 3 km", "number-swap"], ["250 to 300 km", "number-swap"]], "Mansiones."),
        SL("Beside the inns grew...", "new towns", [["glaciers", "false-certainty"], ["volcanoes", "false-certainty"]], "Towns grew up."),
        SL("The road was named for...", "Appius Claudius Caecus", [["Hadrian", "ruler-mix"], ["Augustus", "ruler-mix"]], "The official who began it.")] },
      { story: "Check what roads did for Rome.", slots: [
        SL("Roads helped armies and goods to...", "move faster", [["stand still", "false-certainty"], ["vanish", "false-certainty"]], "Quick travel."),
        SL("The Via Appia was begun in...", "312 BC", [["112 BC", "number-swap"], ["512 BC", "number-swap"]], "Early."),
        SL("Today many Roman roads are...", "modern highways", [["lakes", "false-certainty"], ["forests only", "false-certainty"]], "Paved over."),
        SL("The road surface was made of...", "stone", [["paper", "material-guess"], ["wool", "material-guess"]], "Paved slabs.")] }
    ] } },
    quiz: [
      Q("Where did the Via Appia begin?", "Rome", [["Capua", "place-swap"], ["London", "place-swap"]], "It ran from Rome to Capua.", "WHE-RENG2"),
      Q("Who was the Via Appia named after?", "Appius Claudius Caecus", [["Augustus", "ruler-mix"], ["Romulus", "ruler-mix"]], "It was named for Appius Claudius Caecus.", "IE-ROADS"),
      Q("What grew up beside the road inns?", "Taverns and new towns", [["Volcanoes", "false-certainty"], ["Pyramids", "civ-mix"]], "Taverns and new towns grew up.", "IE-ROADS"),
      Q("What became of many Roman roads?", "They became modern highways", [["They all sank", "false-certainty"], ["They turned to sand", "false-certainty"]], "Many were paved over as major highways.", "IE-ROADS"),
      Q("In what year was the Via Appia begun?", "312 BC", [["312 AD", "time-direction"], ["12 BC", "number-swap"]], "It dates from 312 BCE.", "WHE-RENG2"),
      Q("How far was Capua from Rome?", "190 km", [["19 km", "number-swap"], ["1,900 km", "number-swap"]], "190 km.", "WHE-RENG2", true)
    ] });

  RM.levels.push({
    n: 11, think: "weigh", skill: "empire-in-numbers",
    lesson: [
      { say: "At its peak, early in the second century AD, Rome ruled about one fifth to one quarter of the world's people. It covered more than two million square miles.", svg: tpBars("Share of the world's people ruled (%)", [["One fifth", 20, "#c8432f"], ["One quarter", 25, "#c8432f"]], 30), predict: P("Roughly how much of the world's people did Rome rule at its peak?", ["One fifth to one quarter", "Half", "Almost nobody"], 0, "About one fifth to one quarter."), fact: "At its peak Rome ruled around one-fifth to one-quarter of the world's population.", words: [["peak", "the highest point"]] },
      { say: "These are estimates, not counts. Nobody counted every person. Historians work backwards from what survives, so we say around.", svg: tpChain(["Count what survives", "Work out a careful guess", "Say around, not exactly"]), fact: "Numbers for the Roman empire are estimates made from what survives.", words: [["estimate", "a careful guess"]] },
      { say: "Roads show it. One source says 200,000 miles of road, over 53,000 of them paved. Another says over 400,000 kilometres. Same idea, different measures.", svg: tpBars("Two ways to say it", [["200,000 miles", 200000, "#a67840"], ["Over 400,000 km", 400000, "#a67840"]], 420000), fact: "One source gives 200,000 miles of road with over 53,000 paved.", words: [["measure", "to find the size of something"]] },
      { say: "Why do numbers differ? Different writers count different things. Some count all tracks. Some count only paved roads. Always check what is being counted.", svg: tpCards("Check what is counted", [["All roads", "Tracks and paved"], ["Paved roads", "Stone only"]]), fact: "Totals depend on what is counted: all roads or only paved roads.", words: [["compare", "to look at things side by side"]] },
      { say: "A careful reader asks three things. Who said it? What did they count? Is it a guess or a record?", svg: tpChain(["Who said it?", "What did they count?", "Guess or record?"]), fact: "A careful reader asks who said it, what was counted and whether it is a guess or a record.", words: [["source", "where a fact comes from"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claims about numbers", questions: [
      CL("Max says: Historians counted every person in the Roman empire.", "Is Max right?", "No. The numbers are estimates", [["Yes. Every person was counted", "false-certainty"], ["Yes. A computer counted them", "modern-guess"]], "The numbers are estimates.", "NG-BUILDERS"),
      CL("Nia says: Every source gives the same road total.", "Is Nia right?", "No. Totals differ", [["Yes. All say 120,000 km", "false-certainty"], ["Yes. All say 400 km", "false-certainty"]], "Estimates range from 120,000 to over 400,000 km.", "WHE-REST"),
      CL("Olu says: Rome ruled about one fifth to one quarter of the world's people at its peak.", "Is Olu right?", "Yes, as an estimate", [["No. Rome ruled nobody", "false-certainty"], ["No. It ruled all the world", "false-certainty"]], "That is the estimate given.", "NG-BUILDERS")
    ] } },
    quiz: [
      Q("About how much of the world's people did Rome rule at its peak?", "One fifth to one quarter", [["Almost all", "false-certainty"], ["About one hundredth", "number-swap"]], "That is the estimate given.", "NG-BUILDERS"),
      Q("About how many square miles did Rome cover at its peak?", "More than two million", [["About 2,000", "number-swap"], ["About 20", "number-swap"]], "More than two million square miles.", "NG-BUILDERS"),
      Q("What is an estimate?", "A careful guess about a number", [["An exact count of everyone", "false-certainty"], ["A kind of road", "word-guess"]], "An estimate is a careful guess.", "NG-BUILDERS"),
      Q("Why do road totals differ between sources?", "They count different things and use guesses", [["The roads grew", "false-certainty"], ["The sources are all wrong", "false-certainty"]], "Writers count different things.", "WHE-REST"),
      Q("What is the lowest road estimate given here?", "At least 120,000 km", [["At least 12 km", "number-swap"], ["At least 1,200,000 km", "number-swap"]], "No less than 120,000 km.", "WHE-REST"),
      Q("Which empire borrowed techniques from the Greeks and Etruscans?", "Rome", [["The Inca", "civ-mix"], ["The Shang", "civ-mix"]], "The Romans borrowed techniques from Greeks and Etruscans.", "NG-BUILDERS", true)
    ] });

  RM.levels.push({
    n: 12, think: "synthesise", skill: "what-lasted",
    lesson: [
      { say: "Join it up. Roads, aqueducts, concrete. They let a city of Italy rule a huge empire. Each helped the others.", svg: tpChain(["Roads move armies and goods", "Aqueducts feed cities", "Concrete builds big and lasts", "A large empire holds together"]), fact: "Roads, aqueducts and concrete helped hold the empire together.", words: [["infrastructure", "roads, water and buildings a country relies on"]] },
      { say: "Some things lasted. Some Roman roads, aqueducts, bridges and ports are still used today. The Pantheon still stands.", svg: tpCards("Still here", [["Pantheon", "About AD 125"], ["Aqua Virgo", "Feeds the Trevi"]]), predict: P("Which Roman building still stands with its original dome?", ["The Pantheon", "The Colosseum's roof", "The Pharos"], 0, "The Pantheon still stands."), fact: "Some Roman roads, aqueducts, bridges and ports are still used today.", words: [["still", "even now"]] },
      { say: "The Empire did end in the West. In AD 476. The East carried on for nearly a thousand years. Not everything ended together.", svg: tpStrip("Two endings (AD)", 400, 1500, [["West ends", 476, 480, "#8a8f98"], ["East continues", 476, 1453, "#c8761f"]], [["476", 476], ["1453", 1453]]), fact: "The Western Empire fell in AD 476. The East continued for nearly a thousand years.", words: [["collapse", "to fall down or fail"]] },
      { say: "Roman engineers borrowed ideas from the Greeks and Etruscans, then built on a bigger scale. Ideas travel and grow.", svg: tpChain(["Greek and Etruscan ideas", "Roman engineers adapt them", "Huge roads and aqueducts"]), fact: "The Romans borrowed techniques from the Greeks and Etruscans.", words: [["borrow", "to take an idea and use it"]] },
      { say: "So Rome is a story of building. Engineers made water flow, roads run straight, and domes stay up. And a good historian says how sure they are.", svg: tpChain(["Roads", "Water", "Concrete", "Careful numbers", "A legacy that lasts"]), fact: "Roman engineering helped the empire grow and lasted for centuries.", words: [["legacy", "something left behind for later people"]] }
    ],
    do: { engine: "sort", cfg: { title: "What lasted?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Still used today, or gone?",
      bins: [{ id: "lasts", label: "Still here today" }, { id: "gone", label: "The Western Empire itself" }],
      items: [{ id: "a", label: "Pantheon dome", icon: "hall", bin: "lasts" }, { id: "b", label: "Aqua Virgo feeding the Trevi", icon: "waves", bin: "lasts" }, { id: "c", label: "Roads under modern highways", icon: "block", bin: "lasts" }, { id: "d", label: "The emperor in the West after AD 476", icon: "block", bin: "gone" }] } },
    quiz: [
      Q("Which Roman building has the largest unreinforced concrete structure?", "The Pantheon", [["The Colosseum", "place-swap"], ["The Forum", "place-swap"]], "The Pantheon.", "ASME-DOME"),
      Q("Which aqueduct feeds the Trevi Fountain today?", "A restored Aqua Virgo", [["The Pont du Gard", "place-swap"], ["The Aqua Appia", "place-swap"]], "A restored Aqua Virgo.", "HISTORY-AQ"),
      Q("When did the Western Empire end?", "AD 476", [["AD 276", "number-swap"], ["AD 1476", "number-swap"]], "AD 476.", "LIVESCI-ROME2"),
      Q("How long did the Eastern Empire last after that?", "Nearly a thousand years", [["About ten years", "number-swap"], ["It ended at once", "false-certainty"]], "The East continued for nearly a millennium.", "LIVESCI-ROME2"),
      Q("From whom did the Romans borrow techniques?", "Greeks and Etruscans", [["Aztecs and Inca", "civ-mix"], ["Vikings and Saxons", "civ-mix"]], "Greeks and Etruscans.", "NG-BUILDERS"),
      Q("What are Roman roads often today?", "Under modern highways", [["Under the sea", "false-certainty"], ["Gone without trace", "false-certainty"]], "Many were paved over.", "IE-ROADS", true)
    ] });

  RM.status = "complete";
})();
