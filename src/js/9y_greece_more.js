// Ancient Greece, levels 6 to 12: voting sums, how democracy grew, wars and years, building the Parthenon, a day at the Assembly, who counted, legacy.

function grTempleSVG(cap, n) {
  let s = tpBg(cap, "#cfe6f2", "#e9e3cf") + '<rect x="0" y="170" width="400" height="40" fill="#d9bd84"/>';
  s += '<g data-seq="0/3" data-rise="6" data-ms="700"><rect x="60" y="164" width="280" height="12" fill="#e8e0cc" stroke="' + INK + '" stroke-width="2"/><rect x="70" y="152" width="260" height="12" fill="#f0ead8" stroke="' + INK + '" stroke-width="2"/></g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="10" data-ms="800">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { const x = 82 + k * 32; return '<rect x="' + x + '" y="88" width="14" height="64" fill="#f6f0dc" stroke="' + INK + '" stroke-width="2"/>'; }).join("") + "</g>";
  if (n >= 2) s += '<g data-seq="2/3" data-rise="8" data-ms="700"><path d="M66 88H334L200 40Z" fill="#e8e0cc" stroke="' + INK + '" stroke-width="2.2"/><rect x="66" y="88" width="268" height="8" fill="#c8761f" opacity=".6"/></g>';
  return s + pill(200, 196, n >= 2 ? "Pentelic marble" : n >= 1 ? "Columns go up" : "A platform of marble", 13) + kCap(cap);
}

(function () {
  const GR = TOPICS.filter(function (t) { return t.id === "his-greece"; })[0];
  GR.sources.push(
    { id: "WHE-ATHDEM", text: "World History Encyclopedia, Athenian Democracy: the assembly met at least once a month, more likely two or three times, on the Pnyx hill in a space that could hold around 6,000 citizens; the law courts were composed of 6,000 jurors, and a body of chief magistrates chosen annually by lot; the courts decided on ostracism and other matters (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Athenian_Democracy/" },
    { id: "HISTORY-DEM", text: "History.com, Ancient Greek Democracy: Cleisthenes is called The Father of Democracy; Athenian democracy survived for about two centuries; the ekklesia, or Assembly, was open to any of the roughly 40,000 adult male citizens and met 40 times a year on the Pnyx hill west of the Acropolis; the equality described was limited to a small part of the population (checked 22 Dec 2026).", url: "https://www.history.com/articles/ancient-greece-democracy" },
    { id: "EBSCO-ATH", text: "EBSCO Research Starters, Athens in the Ancient World: the tyranny was overthrown in 510 BCE and followed by the democratic reforms of Cleisthenes in 508 BCE; Cleisthenes created ten regionally based tribes and a council of 500 citizens, fifty from each tribe, to prepare business for the assembly; he also instituted ostracism, by which Athenians could exile potentially dangerous citizens for ten years; the Athenians defeated the Persians at Marathon in 490 BCE (checked 22 Dec 2026).", url: "https://ebsco.com/research-starters/history/athens-ancient-world" },
    { id: "WIKI-ATHDEM", text: "Wikipedia, Athenian democracy (secondary, marked for a second reviewer): Solon in 594 BC, Cleisthenes in 508 to 507 BC and Ephialtes in 462 BC contributed to the development of Athenian democracy; adult male citizens probably made up no more than 30 per cent of the adult population; democracy was briefly interrupted by oligarchic revolutions in 411 and 404 BC (checked 22 Dec 2026).", url: "https://en.wikipedia.com/wiki/Athenian_democracy" },
    { id: "WHE-ATHTL", text: "World History Encyclopedia, Athens timeline: about 508 BCE the reforms of Cleisthenes established democracy in Athens; on 11 September 490 BCE a combined force of Greek hoplites defeated the Persians at Marathon; archons began to be appointed by lot in 487 to 486 BCE; the first ostracism vote took place about 487 BCE; the last recorded ostracism was about 417 BCE (checked 22 Dec 2026).", url: "https://www.worldhistory.org/timeline/Athens/" },
    { id: "HISTORY-PARTH2", text: "History.com, Parthenon: the Parthenon is a marble temple built between 447 and 432 BC, dedicated to the goddess Athena on the Acropolis of Athens; Pericles commissioned the architects Ictinus and Callicrates and the sculptor Phidias; it became the largest Doric-style temple of its time (checked 22 Dec 2026).", url: "https://www.history.com/topics/ancient-greece/parthenon" },
    { id: "COLLECTOR-GREEK", text: "The Collector, 7 of the Most Famous Buildings in Ancient Greece (secondary): after the wars with Persia Pericles commissioned the building projects on the Acropolis; construction of the Parthenon began in 447 BCE and finished in 438 BCE, with decorative work on the exterior continuing until 432 BCE (checked 22 Dec 2026).", url: "https://www.thecollector.com/famous-buildings-ancient-greece/" },
    { id: "NG-PERICLES", text: "National Geographic, Pericles: Pericles lived about 495 to 429 BC; work began in 447 BC to turn the Acropolis into a temple complex using more than 20,000 tons of marble; the 27-year Peloponnesian War brought great losses; a plague killed an estimated 20,000 people including Pericles (checked 22 Dec 2026).", url: "https://www.nationalgeographic.com/culture/people/reference/pericles/" },
    { id: "WHE-PARTH", text: "World History Encyclopedia, Parthenon: the temple on the Acropolis of Athens was built between 447 and 432 BCE; the Delian League began as a confederation against Persian invasion and became the Athenian Empire, and Pericles used the League's funds for a massive building project (checked 22 Dec 2026).", url: "https://www.worldhistory.org/parthenon/" },
    { id: "LIVIUS-ATHENS", text: "Livius.org, Athens: the Parthenon, the main temple of Athens, dedicated to the goddess Athena, was built between 447 and 438 BC with its decoration finished in 432; it is made of Pentelic marble (checked 22 Dec 2026).", url: "https://www.livius.org/place/athens/" },
    { id: "HISTORY-CLASS", text: "History.com, Classical Greece: classical Greece is the period between the Persian Wars at the beginning of the fifth century BC and the death of Alexander the Great in 323 BC; the conquest of Greece by the Macedonian kings Philip II and his son Alexander in 338 to 323 BC ended the classical period and began the Hellenistic one (checked 22 Dec 2026).", url: "https://www.history.com/articles/classical-greece" }
  );

  GR.levels.push({
    n: 6, think: "calculate", skill: "voting-sums",
    lesson: [
      { say: "Athens had about 40,000 adult male citizens. The Assembly met on a hill called the Pnyx. It met 40 times a year.", svg: tpBars("People in Athens", [["Adult male citizens", 40000, "#2f5fd0"], ["Pnyx seats, about", 6000, "#c8761f"]], 42000), fact: "The Assembly met about 40 times a year on the Pnyx hill, open to about 40,000 adult male citizens.", words: [["Assembly", "the meeting where citizens voted"]] },
      { say: "The Pnyx held around 6,000 people. How many out of 40,000? 6,000 is 15 in every 100. So most citizens could not fit on the hill at once.", svg: tpBars("Who could fit", [["Fit on the Pnyx", 6000, "#c8761f"], ["Could not fit", 34000, "#8a8f98"]], 42000), predict: P("What is 40,000 minus 6,000?", ["34,000", "36,000", "46,000"], 0, "40,000 minus 6,000 is 34,000."), fact: "The Pnyx could hold about 6,000 citizens.", words: [["capacity", "how many a place can hold"]] },
      { say: "Cleisthenes made ten tribes. Each sent fifty citizens to a council. 10 times 50 is 500. That council prepared the business for the Assembly.", svg: tpChain(["10 tribes", "50 citizens from each", "A council of 500", "Prepares the Assembly's business"]), predict: P("How many on the council: 10 tribes of 50 each?", ["500", "60", "5,000"], 0, "10 times 50 is 500."), fact: "Cleisthenes created ten tribes and a council of 500 citizens, fifty from each tribe.", words: [["tribe", "a group of families who share a region"]] },
      { say: "The law courts had 6,000 jurors. Chosen by lot, like drawing names. The same number as the Pnyx could hold.", svg: tpBars("Citizens in public roles", [["Jurors", 6000, "#8a4a9e"], ["Council", 500, "#17856b"]], 7000), fact: "The law courts were made of 6,000 jurors, and chief magistrates were chosen annually by lot.", words: [["lot", "a way of choosing by chance"]] },
      { say: "Ostracism means exile for ten years. Over 100 years of voting, ten years was a long ban. It could send a dangerous citizen away.", svg: tpStrip("An ostracised citizen (BC)", -500, -460, [["Ten years away", -487, -477, "#c8432f"]], [["487", -487], ["477", -477]]), fact: "Ostracism let Athenians exile a potentially dangerous citizen for ten years.", words: [["exile", "to force someone to leave"]] }
    ],
    do: { engine: "predict", cfg: { title: "Athenian sums", beats: [
      { say: "Ten tribes each send fifty citizens to a council.", svg: tpChain(["10 tribes", "50 each"]), reveal: tpChain(["10 tribes", "50 each", "500 on the council"]), predict: P("How many on the council?", ["500", "60", "5,000"], 0, "10 times 50 is 500.") },
      { say: "40,000 citizens. The Pnyx holds 6,000.", svg: tpBars("Citizens", [["Citizens", 40000, "#2f5fd0"]], 42000), reveal: tpBars("Citizens", [["Citizens", 40000, "#2f5fd0"], ["Fit", 6000, "#c8761f"], ["Left outside", 34000, "#8a8f98"]], 42000), predict: P("How many could not fit?", ["34,000", "6,000", "46,000"], 0, "40,000 minus 6,000 is 34,000.") }
    ] } },
    quiz: [
      Q("About how many adult male citizens did Athens have?", "About 40,000", [["About 400", "number-swap"], ["About 4 million", "number-swap"]], "About 40,000.", "HISTORY-DEM"),
      Q("How many times a year did the Assembly meet?", "About 40 times", [["About 4 times", "number-swap"], ["About 400 times", "number-swap"]], "It met 40 times a year.", "HISTORY-DEM"),
      Q("How many citizens could the Pnyx hold, about?", "Around 6,000", [["Around 60", "number-swap"], ["Around 600,000", "number-swap"]], "Around 6,000.", "WHE-ATHDEM"),
      Q("How many sat on the council founded by Cleisthenes?", "500", [["50", "number-swap"], ["5,000", "number-swap"]], "Ten tribes of fifty made 500.", "EBSCO-ATH"),
      Q("How long did ostracism exile a citizen?", "Ten years", [["One year", "number-swap"], ["Forever", "false-certainty"]], "Ten years.", "EBSCO-ATH"),
      Q("How were magistrates chosen each year?", "By lot", [["By a king", "role-swap"], ["By an army", "role-swap"]], "Chief magistrates were chosen by lot.", "WHE-ATHDEM", true)
    ] });

  GR.levels.push({
    n: 7, think: "trace", skill: "democracy-grows",
    lesson: [
      { say: "Democracy did not appear in one day. Follow the steps. In 594 BC Solon set up an Assembly open to male citizens.", svg: tpChain(["Solon, 594 BC: an Assembly", "Cleisthenes, 508 BC", "Ephialtes, 462 BC"]), fact: "Solon in 594 BC, Cleisthenes in 508 to 507 BC and Ephialtes in 462 BC contributed to Athenian democracy.", words: [["reform", "a change that makes something better"]] },
      { say: "Step two. In 510 BC the tyranny ended. Two years later, in 508 BC, Cleisthenes made his reforms. He aimed to break the grip of noble families.", svg: tpStrip("Steps (BC)", -600, -440, [["Tyranny ends", -510, -508, "#8a8f98"], ["Cleisthenes", -508, -507, "#c8432f"]], [["510", -510], ["508", -508]]), predict: P("Which reformer is called the Father of Democracy?", ["Cleisthenes", "Pericles", "Alexander"], 0, "Cleisthenes."), fact: "The overthrow of the tyranny in 510 BCE was followed by the democratic reforms of Cleisthenes in 508 BCE.", words: [["tyrant", "a ruler who takes power by force"]] },
      { say: "Step three. Ostracism began about 487 BC. From then, archons were chosen by lot. Power moved from noble families to the people.", svg: tpChain(["About 487 BC: first ostracism vote", "Archons chosen by lot", "Less power for noble families"]), fact: "The first ostracism vote took place about 487 BCE, and archons began to be chosen by lot in 487 to 486 BCE.", words: [["archon", "a chief magistrate in Athens"]] },
      { say: "Step four. After about 460 BC the democracy was full and direct. Citizens voted themselves instead of choosing someone to vote for them.", svg: tpStrip("Full democracy (BC)", -520, -300, [["Full and direct democracy", -460, -320, "#17856b"]], [["460", -460]]), fact: "Athenian democracy was direct: participating citizens voted on laws themselves.", words: [["direct", "done by the people themselves"]] },
      { say: "Democracy was also interrupted. Twice in 411 and 404 BC, oligarchic revolutions. It came back. It survived about two centuries.", svg: tpChain(["411 BC: first interruption", "404 BC: second interruption", "Democracy returns", "About two centuries in all"]), predict: P("How long did Athenian democracy survive, about?", ["Two centuries", "Two days", "Two thousand years"], 0, "About two centuries."), fact: "Athenian democracy survived for about two centuries and was twice briefly interrupted.", words: [["oligarchy", "rule by a small group"]] }
    ],
    do: { engine: "sort", cfg: { title: "Before or after 508 BC?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "508 BC is Cleisthenes' reform.",
      bins: [{ id: "before", label: "Before 508 BC" }, { id: "after", label: "After 508 BC" }],
      items: [{ id: "a", label: "Solon sets up an Assembly, 594 BC", icon: "hall", bin: "before" }, { id: "b", label: "Tyranny ends, 510 BC", icon: "block", bin: "before" }, { id: "c", label: "First ostracism, about 487 BC", icon: "block", bin: "after" }, { id: "d", label: "Ephialtes' reforms, 462 BC", icon: "hall", bin: "after" }, { id: "e", label: "Marathon, 490 BC", icon: "block", bin: "after" }] } },
    quiz: [
      Q("Which reformer set up an Assembly in 594 BC?", "Solon", [["Pericles", "ruler-mix"], ["Alexander", "ruler-mix"]], "Solon.", "WIKI-ATHDEM"),
      Q("In which year did Cleisthenes make his reforms?", "508 BC", [["208 BC", "number-swap"], ["808 BC", "number-swap"]], "508 BCE.", "EBSCO-ATH"),
      Q("When did the first ostracism take place, about?", "487 BC", [["187 BC", "number-swap"], ["787 BC", "number-swap"]], "About 487 BCE.", "WHE-ATHTL"),
      Q("How was Athenian democracy different from a modern one?", "Citizens voted directly on laws", [["Only a king voted", "false-certainty"], ["Nobody voted", "false-certainty"]], "It was direct.", "WHE-ATHDEM"),
      Q("How many times was democracy briefly interrupted by oligarchic revolutions?", "Twice", [["Never", "false-certainty"], ["Ten times", "number-swap"]], "In 411 and 404 BC.", "WIKI-ATHDEM"),
      Q("In which year did Athens beat the Persians at Marathon?", "490 BC", [["190 BC", "number-swap"], ["940 BC", "number-swap"]], "490 BCE.", "WHE-ATHTL", true)
    ] });

  GR.levels.push({
    n: 8, think: "sequence", skill: "wars-and-years",
    lesson: [
      { say: "Put the great events in order. 490 BC, Marathon. Greek soldiers beat the Persians. It was on 11 September 490 BCE.", svg: tpStrip("Greece and Persia (BC)", -520, -300, [["Marathon", -490, -489, "#c8432f"]], [["490", -490]]), fact: "On 11 September 490 BCE Greek hoplites defeated the Persians at Marathon.", words: [["hoplite", "a Greek foot soldier"]] },
      { say: "Next, Athens built. From 447 BC the Parthenon went up on the Acropolis. Work finished in 432 BC.", svg: tpStrip("The Parthenon (BC)", -500, -400, [["Parthenon built", -447, -432, "#2f5fd0"]], [["447", -447], ["432", -432]]), predict: P("Which came first, Marathon or the Parthenon?", ["Marathon", "The Parthenon", "They were the same year"], 0, "490 BC is before 447 BC."), fact: "The Parthenon was built between 447 and 432 BC.", words: [["Acropolis", "the rocky hill above Athens"]] },
      { say: "Then came a long war. The Peloponnesian War lasted from 431 to 404 BC. Athens and Sparta fought. It was a 27 year war.", svg: tpStrip("Athens against Sparta (BC)", -440, -390, [["Peloponnesian War", -431, -404, "#8a4a9e"]], [["431", -431], ["404", -404]]), predict: P("What is 431 minus 404?", ["27", "37", "17"], 0, "431 minus 404 is 27."), fact: "The Peloponnesian War lasted 27 years, from 431 to 404 BC.", words: [["rival", "a person or group competing with another"]] },
      { say: "War brought disease. A plague killed an estimated 20,000 people in Athens, including Pericles himself, who died about 429 BC.", svg: tpStrip("Pericles (BC)", -500, -400, [["Life of Pericles", -495, -429, "#c8761f"]], [["495", -495], ["429", -429]]), fact: "A plague killed an estimated 20,000 people including Pericles, who lived about 495 to 429 BC.", words: [["plague", "a deadly disease that spreads fast"]] },
      { say: "Then the north took over. Philip II of Macedon, then his son Alexander, conquered Greece between 338 and 323 BC. That ended the classical period.", svg: tpStrip("The end of the classical age (BC)", -520, -300, [["Classical Greece", -490, -323, "#2f5fd0"], ["Philip and Alexander", -338, -323, "#c8432f"]], [["490", -490], ["323", -323]]), fact: "Classical Greece is the period from the Persian Wars to the death of Alexander the Great in 323 BC.", words: [["classical", "relating to the best known period of Greece"]] }
    ],
    do: { engine: "sort", cfg: { title: "Which came first?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Before or after the Parthenon was begun in 447 BC?",
      bins: [{ id: "before", label: "Before 447 BC" }, { id: "after", label: "After 447 BC" }],
      items: [{ id: "a", label: "Cleisthenes' reforms, 508 BC", icon: "hall", bin: "before" }, { id: "b", label: "Marathon, 490 BC", icon: "block", bin: "before" }, { id: "c", label: "Peloponnesian War begins, 431 BC", icon: "block", bin: "after" }, { id: "d", label: "Alexander dies, 323 BC", icon: "block", bin: "after" }] } },
    quiz: [
      Q("When was the Battle of Marathon?", "490 BC", [["190 BC", "number-swap"], ["940 BC", "number-swap"]], "490 BCE.", "WHE-ATHTL"),
      Q("In which years was the Parthenon built?", "447 to 432 BC", [["147 to 132 BC", "number-swap"], ["747 to 732 BC", "number-swap"]], "447 to 432 BC.", "HISTORY-PARTH2"),
      Q("How long was the Peloponnesian War?", "27 years", [["2 years", "number-swap"], ["270 years", "number-swap"]], "431 to 404 BC.", "NG-PERICLES"),
      Q("What happened to Pericles?", "He died of the plague", [["He won a battle", "false-certainty"], ["He sailed to Egypt", "false-certainty"]], "A plague killed Pericles.", "NG-PERICLES"),
      Q("Which kings conquered Greece in 338 to 323 BC?", "Philip II and Alexander", [["Pericles and Solon", "ruler-mix"], ["Cleisthenes and Cyrus", "ruler-mix"]], "Philip II and his son Alexander.", "HISTORY-CLASS"),
      Q("What ended the classical period?", "The death of Alexander the Great in 323 BC", [["The Parthenon", "false-certainty"], ["The Olympic Games", "false-certainty"]], "Alexander died in 323 BC.", "HISTORY-CLASS", true)
    ] });

  GR.levels.push({
    n: 9, think: "construct", skill: "building-the-parthenon",
    lesson: [
      { say: "Build the Parthenon in your mind. Start at the beginning. After the Persian wars Athens was damaged. Pericles planned new buildings on the Acropolis.", svg: grTempleSVG("A platform of marble", 0), fact: "After the wars with Persia Pericles commissioned building projects on the Acropolis.", words: [["commission", "to order a work to be made"]] },
      { say: "Who built it? The architects Ictinus and Callicrates, and the sculptor Phidias. It became the largest Doric temple of its time.", svg: tpCards("The builders", [["Ictinus and Callicrates", "Architects"], ["Phidias", "Sculptor"]]), predict: P("Who was the sculptor?", ["Phidias", "Callicrates", "Pericles"], 0, "Phidias."), fact: "Pericles commissioned the architects Ictinus and Callicrates and the sculptor Phidias.", words: [["architect", "a person who designs buildings"]] },
      { say: "It took marble. More than 20,000 tons for the Acropolis buildings. The Parthenon itself is made of Pentelic marble.", svg: grTempleSVG("Columns go up", 1), fact: "More than 20,000 tons of marble were used for the Acropolis, and the Parthenon is Pentelic marble.", words: [["marble", "a hard stone used for building"]] },
      { say: "How long? The Parthenon was built between 447 and 438 BC. The sculptures and decoration went on until 432 BC. 447 minus 438 is nine years. 447 minus 432 is fifteen.", svg: tpStrip("How long it took (BC)", -450, -428, [["Building", -447, -438, "#2f5fd0"], ["Decoration", -438, -432, "#c8761f"]], [["447", -447], ["438", -438], ["432", -432]]), predict: P("What is 447 minus 432?", ["15", "9", "25"], 0, "447 minus 432 is 15."), fact: "Construction ran from 447 to 438 BCE and decorative work continued until 432 BCE.", words: [["decoration", "ornaments that make a thing beautiful"]] },
      { say: "Who paid? Athens used funds from the Delian League, an alliance first made against Persia. Many allies were unhappy about this.", svg: grTempleSVG("The Parthenon, finished 438 BC", 2), fact: "Pericles used the Delian League's funds for a massive building project to glorify Athens.", words: [["alliance", "a group that agrees to help each other"]] }
    ],
    do: { engine: "explain", cfg: { title: "Build the Parthenon", hint: "Think about people, stone and money.", cases: [
      { story: "Check who and what built the Parthenon.", slots: [
        SL("The sculptor was...", "Phidias", [["Ictinus", "role-swap"], ["Solon", "role-swap"]], "He oversaw the carving."),
        SL("It was made of...", "marble", [["wood", "material-guess"], ["mud brick", "material-guess"]], "Pentelic marble."),
        SL("It was dedicated to...", "Athena", [["Zeus", "ruler-mix"], ["Ra", "ruler-mix"]], "The goddess of Athens."),
        SL("It stood on the...", "Acropolis", [["Pnyx", "place-swap"], ["Agora of Rome", "place-swap"]], "A rocky hill.")] },
      { story: "Check how long it took and who paid.", slots: [
        SL("Building began in...", "447 BC", [["147 BC", "number-swap"], ["747 BC", "number-swap"]], "Under Pericles."),
        SL("Decoration finished in...", "432 BC", [["132 BC", "number-swap"], ["932 BC", "number-swap"]], "Later."),
        SL("Money came partly from the...", "Delian League", [["Roman Senate", "ruler-mix"], ["Inca roads", "civ-mix"]], "An alliance."),
        SL("Pericles was the...", "leader who commissioned it", [["builder with his own hands", "false-certainty"], ["king of Persia", "false-certainty"]], "He ordered the works.")] }
    ] } },
    quiz: [
      Q("Who commissioned the Parthenon?", "Pericles", [["Cleisthenes", "ruler-mix"], ["Philip II", "ruler-mix"]], "Pericles commissioned it.", "HISTORY-PARTH2"),
      Q("The Parthenon was dedicated to which goddess?", "Athena", [["Hera", "ruler-mix"], ["Isis", "ruler-mix"]], "Athena.", "HISTORY-PARTH2"),
      Q("What kind of marble was used?", "Pentelic marble", [["Carrara marble", "material-guess"], ["Black basalt", "material-guess"]], "Pentelic.", "LIVIUS-ATHENS"),
      Q("How much marble was used on the Acropolis?", "More than 20,000 tons", [["About 20 tons", "number-swap"], ["About 2 tons", "number-swap"]], "More than 20,000 tons.", "NG-PERICLES"),
      Q("When did exterior decoration finish?", "432 BC", [["132 BC", "number-swap"], ["932 BC", "number-swap"]], "432 BCE.", "COLLECTOR-GREEK"),
      Q("What did Pericles use to pay for it?", "Funds of the Delian League", [["Gold from the Inca", "civ-mix"], ["Tax from Rome", "civ-mix"]], "League funds.", "WHE-PARTH", true)
    ] });

  GR.levels.push({
    n: 10, think: "imagine", skill: "assembly-day",
    lesson: [
      { say: "Imagine you are a citizen of Athens on Assembly day. You climb the Pnyx hill west of the Acropolis. It happens about 40 times a year.", svg: tpPlaces("The Pnyx", [["Acropolis", 120, 70, "r", "#c8432f"], ["Pnyx hill", 240, 130, "r"]], { sky: "#e4eef4", land: "#c8d9a0" }), fact: "The Assembly met on the Pnyx hill, a hillside auditorium west of the Acropolis.", words: [["auditorium", "a place built for an audience"]] },
      { say: "Thousands gather. There are seats for around 6,000. A speaker stands and talks. Anyone allowed in the Assembly may speak.", svg: tpPeople("On the hill", "Citizens listen", 6, [null, null, null, null, null, null]), fact: "The Assembly had room for around 6,000 citizens.", words: [["speaker", "a person who talks to a crowd"]] },
      { say: "Then they vote. Everyone raises a hand. No one votes for you. This was direct democracy. You decide yourself.", svg: tpChain(["A speaker proposes", "Citizens debate", "Hands are raised", "The majority wins"]), predict: P("In direct democracy who votes on laws?", ["The citizens themselves", "A king only", "Nobody"], 0, "Citizens voted directly on legislation."), fact: "Athenian democracy was direct: participating citizens voted directly on legislation.", words: [["majority", "more than half"]] },
      { say: "A year-long job could be given by lot. A bit like drawing names from a hat. Many citizens might serve in the council or the courts once.", svg: tpChain(["Names are drawn", "You serve for a year", "Others take their turn"]), fact: "Chief magistrates and jurors were chosen by lot.", words: [["serve", "to do a job for the public"]] },
      { say: "But not everyone was in the crowd. The word citizen did not include every person living in Athens. Remember that when you picture the hill.", svg: tpCards("Who was on the hill", [["On the hill", "Adult male citizens"], ["Not on the hill", "Others living in Athens"]]), fact: "The equality described was limited to a small part of the Athenian population.", words: [["citizen", "a person with the right to take part in government"]] }
    ],
    do: { engine: "explain", cfg: { title: "Assembly day", hint: "Think about the hill, votes and who attended.", cases: [
      { story: "Check what happened on Assembly day.", slots: [
        SL("The Assembly met on the...", "Pnyx hill", [["Acropolis steps", "place-swap"], ["Nile bank", "place-swap"]], "West of the Acropolis."),
        SL("Citizens voted by...", "raising hands", [["pressing buttons", "modern-guess"], ["sending emails", "modern-guess"]], "In public."),
        SL("The democracy was called...", "direct", [["by king's order", "false-certainty"], ["by robot", "modern-guess"]], "People voted for themselves."),
        SL("The hill held around...", "6,000", [["60", "number-swap"], ["600,000", "number-swap"]], "A big crowd.")] },
      { story: "Check who took part.", slots: [
        SL("Jobs could be given by...", "lot", [["bidding", "false-certainty"], ["a race", "false-certainty"]], "Like drawing names."),
        SL("The Assembly met about...", "40 times a year", [["4 times a year", "number-swap"], ["400 times a year", "number-swap"]], "Often."),
        SL("Those at the Assembly were...", "citizens", [["every person living in Athens", "false-certainty"], ["only soldiers", "false-certainty"]], "A limited group."),
        SL("Ostracism could send someone away for...", "ten years", [["one day", "number-swap"], ["a hundred years", "number-swap"]], "A long ban.")] }
    ] } },
    quiz: [
      Q("Where did the Athenian Assembly meet?", "On the Pnyx hill", [["In a ship", "place-swap"], ["In a pyramid", "place-swap"]], "The Pnyx.", "HISTORY-DEM"),
      Q("What does direct democracy mean?", "Citizens vote on laws themselves", [["A king chooses", "false-certainty"], ["A computer votes", "modern-guess"]], "Citizens voted directly.", "WHE-ATHDEM"),
      Q("How were jurors chosen?", "By lot", [["By height", "false-certainty"], ["By speed", "false-certainty"]], "By lot.", "WHE-ATHDEM"),
      Q("Which people attended the Assembly?", "Adult male citizens", [["Everyone living in Athens", "false-certainty"], ["Only children", "false-certainty"]], "It was open to adult male citizens.", "HISTORY-DEM"),
      Q("About how many times a year did the Assembly meet?", "40", [["4", "number-swap"], ["400", "number-swap"]], "40 times a year.", "HISTORY-DEM"),
      Q("What was ostracism?", "Exile for ten years", [["A feast", "word-guess"], ["A race", "word-guess"]], "Exile for ten years.", "EBSCO-ATH", true)
    ] });

  GR.levels.push({
    n: 11, think: "weigh", skill: "who-was-counted",
    lesson: [
      { say: "Athens is called the first big democracy. But who could take part? Adult male citizens. About 40,000 of them.", svg: tpBars("Citizens who could vote", [["Adult male citizens", 40000, "#2f5fd0"]], 42000), fact: "Any of about 40,000 adult male citizens could attend the Assembly.", words: [["citizen", "a person with the right to take part in government"]] },
      { say: "A source says adult male citizens probably made up no more than 30 out of every 100 adults. So most adults could not vote. This is one estimate, so we say probably.", svg: tpBars("Adults in Athens (out of 100)", [["Adult male citizens", 30, "#2f5fd0"], ["Everyone else", 70, "#8a8f98"]], 100), predict: P("What is 100 minus 30?", ["70", "60", "130"], 0, "100 minus 30 is 70."), fact: "Adult male citizens probably made up no more than 30 per cent of the adult population.", words: [["per cent", "out of every hundred"]] },
      { say: "So both things are true. Athens was a breakthrough for its time. And its democracy was limited to a small part of the people.", svg: tpCards("Two true things", [["A breakthrough", "Citizens voted directly"], ["Limited", "Most adults could not"]]), fact: "Athens' democracy was an enduring contribution, yet equality was limited to a small segment of the population.", words: [["limited", "kept within small bounds"]] },
      { say: "Not the first democracy either. Other Greek city-states had similar constitutions earlier. Athens is the most famous, not the only one.", svg: tpChain(["Several city-states tried it", "Athens is best known", "Fame is not the same as first"]), predict: P("Was Athens the first democratic city-state?", ["Not necessarily, other cities did similar things earlier", "Yes, the only one", "No city was democratic"], 0, "Other city-states adopted similar constitutions before Athens."), fact: "Athens was not the only democratic Greek city-state, nor the first.", words: [["famous", "very well known"]] },
      { say: "A careful reader keeps both ideas. Be proud of the idea. Be honest about who was left out.", svg: tpChain(["Say what was new", "Say who was left out", "Compare with today"]), fact: "Historians describe both what a democracy achieved and who it excluded.", words: [["exclude", "to leave out"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claims about Athenian democracy", questions: [
      CL("Wen says: Every person in Athens could vote.", "Is Wen right?", "No. Only adult male citizens", [["Yes. Everyone", "false-certainty"], ["Yes. Even visitors", "false-certainty"]], "Equality was limited.", "HISTORY-DEM"),
      CL("Xan says: Athens was the first and only democracy in Greece.", "Is Xan right?", "No. Other city-states had similar systems", [["Yes. The only one", "false-certainty"], ["Yes. The first in the world for sure", "false-certainty"]], "Others had democratic constitutions earlier.", "WIKI-ATHDEM"),
      CL("Yui says: Athenian democracy lasted for about two centuries.", "Is Yui right?", "Yes. About two centuries", [["No. Two weeks", "number-swap"], ["No. Two thousand years", "number-swap"]], "It survived about two centuries.", "HISTORY-DEM")
    ] } },
    quiz: [
      Q("Who could attend the Assembly?", "About 40,000 adult male citizens", [["Every person in Greece", "false-certainty"], ["Only the king", "role-swap"]], "Adult male citizens.", "HISTORY-DEM"),
      Q("What share of adults were probably male citizens?", "No more than 30 per cent", [["All of them", "false-certainty"], ["Exactly 99 per cent", "number-swap"]], "Probably no more than 30 per cent.", "WIKI-ATHDEM"),
      Q("What is 100 minus 30?", "70", [["60", "calc-slip"], ["130", "calc-slip"]], "70.", "WIKI-ATHDEM"),
      Q("Was Athens the only Greek democracy?", "No, others had similar systems", [["Yes, the only one", "false-certainty"], ["Yes, in the whole world", "false-certainty"]], "Others existed.", "WIKI-ATHDEM"),
      Q("How long did Athenian democracy last, about?", "Two centuries", [["Two days", "number-swap"], ["Two millennia", "number-swap"]], "About two centuries.", "HISTORY-DEM"),
      Q("What does a careful historian say about Athenian democracy?", "It was a breakthrough and also limited", [["It was perfect for everyone", "false-certainty"], ["It was a fake", "false-certainty"]], "Both are true.", "HISTORY-DEM", true)
    ] });

  GR.levels.push({
    n: 12, think: "synthesise", skill: "greek-legacy",
    lesson: [
      { say: "Join it up. Ten tribes and a council. An Assembly on a hill. Marble on the Acropolis. All of these belong to one city in one century.", svg: tpChain(["Cleisthenes: council and tribes", "Assembly on the Pnyx", "Pericles builds the Parthenon", "A golden age of Athens"]), fact: "After Cleisthenes' reforms Athens reached a peak of military, political and cultural power.", words: [["golden age", "a time of great success"]] },
      { say: "Then came trouble. A long war with Sparta, a plague, and in the end a conquest from the north. Strong cities can still fall.", svg: tpStrip("Rise and change (BC)", -520, -300, [["Democracy grows", -508, -431, "#2f5fd0"], ["Peloponnesian War", -431, -404, "#8a4a9e"], ["Macedonian conquest", -338, -323, "#c8432f"]], [["508", -508], ["431", -431], ["323", -323]]), predict: P("Who ended the classical period?", ["The Macedonian kings", "The Romans", "The Inca"], 0, "Philip II and Alexander of Macedon."), fact: "The conquest of Greece by Philip II and Alexander in 338 to 323 BC ended the classical period.", words: [["conquest", "taking a land by force"]] },
      { say: "What stayed? The Parthenon, still standing though damaged by fire, war and pollution.", svg: grTempleSVG("The Parthenon", 2), fact: "The Parthenon has been badly damaged over the centuries by fire, war and plundering.", words: [["restore", "to repair to its first state"]] },
      { say: "What else stayed? An idea. That citizens can take part in running their city. Cleisthenes is called the Father of Democracy.", svg: tpChain(["Citizens take part", "Votes are counted", "Ideas travel across time"]), fact: "Cleisthenes' invention was one of ancient Greece's most enduring contributions to the modern world.", words: [["enduring", "lasting a long time"]] },
      { say: "So Greece is a story of ideas, buildings and limits. Look at what it built, who it included, and what it left behind for us to question.", svg: tpChain(["Ideas", "Buildings", "Limits", "A legacy to question"]), fact: "Historians weigh what Greece achieved and who it left out.", words: [["legacy", "something left behind for later people"]] }
    ],
    do: { engine: "sort", cfg: { title: "Rise or change?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Did it help Athens grow, or change it?",
      bins: [{ id: "grow", label: "Helped Athens grow" }, { id: "change", label: "Changed or ended it" }],
      items: [{ id: "a", label: "Cleisthenes' reforms", icon: "hall", bin: "grow" }, { id: "b", label: "Victory at Marathon", icon: "block", bin: "grow" }, { id: "c", label: "Building the Parthenon", icon: "hall", bin: "grow" }, { id: "d", label: "The plague", icon: "bone", bin: "change" }, { id: "e", label: "Macedonian conquest", icon: "block", bin: "change" }] } },
    quiz: [
      Q("Who is called the Father of Democracy?", "Cleisthenes", [["Alexander", "ruler-mix"], ["Pericles", "ruler-mix"]], "Cleisthenes.", "HISTORY-DEM"),
      Q("Which city won at Marathon in 490 BC?", "A combined Greek force including Athens", [["Rome", "place-swap"], ["Persia", "place-swap"]], "Greek hoplites defeated the Persians.", "WHE-ATHTL"),
      Q("Which event closed the classical period of Greece?", "Conquest by Philip II and Alexander", [["A volcano", "false-certainty"], ["A flood", "false-certainty"]], "Macedonian conquest.", "HISTORY-CLASS"),
      Q("What has damaged the Parthenon over time?", "Fire, war and plundering", [["Only snow", "false-certainty"], ["Nothing", "false-certainty"]], "Fire, war and plundering.", "HISTORY-PARTH2"),
      Q("What did the Peloponnesian War cost Athens?", "Great losses", [["Nothing", "false-certainty"], ["A new empire", "false-certainty"]], "Great losses.", "NG-PERICLES"),
      Q("How long did classical Greece last, from 490 to 323 BC?", "167 years", [["177 years", "calc-slip"], ["267 years", "calc-slip"]], "490 minus 323 is 167.", "HISTORY-CLASS", true)
    ] });

  GR.status = "complete";
})();
