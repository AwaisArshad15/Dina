// Early humans, levels 6 to 12: three Stone Ages, how old, finding Lascaux, Star Carr, an Ice Age day, what we cannot know, the long story.

function ehTorchSVG(cap, n) {
  let s = tpBg(cap, "#2a2f3a", "#3a3328") + '<path d="M0 60Q200 20 400 60V210H0Z" fill="#4a4136"/>';
  s += '<g data-seq="0/3" data-rise="0" data-ms="700"><circle cx="90" cy="150" r="14" fill="#f0b429" opacity=".85"/><circle cx="90" cy="150" r="30" fill="#f0b429" opacity=".25"/></g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="800"><path d="M150 120q30-34 70-6q30 10 52 0l-8 34q-40 14-86 4Z" fill="#a0522d" stroke="#e8d9b0" stroke-width="2"/><path d="M168 108l-6-16M200 104l0-18" stroke="#6e4a2a" stroke-width="4" stroke-linecap="round"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="800"><path d="M250 150q22-26 50-4q20 6 34-4l-4 24q-30 10-62 0Z" fill="#c8432f" stroke="#e8d9b0" stroke-width="2"/></g>';
  return s + pill(200, 28, n >= 2 ? "Animals painted by firelight" : n >= 1 ? "A first animal appears" : "A small flame in the dark", 13) + kCap(cap);
}

(function () {
  const EH = TOPICS.filter(function (t) { return t.id === "his-early"; })[0];
  EH.sources.push(
    { id: "WHE-LASC2", text: "World History Encyclopedia, Lascaux Cave: the paintings date from about 17,000 to about 15,000 BCE in the Upper Palaeolithic; there are close to 600 paintings, mostly of animals, and about 1,400 engravings; anatomically modern humans had lived in Europe since at least 40,000 BCE; by 1948 the cave was ready to open to the public (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Lascaux_Cave/" },
    { id: "FUTURA-LASC", text: "Futura Sciences, A chance discovery on Lascaux Hill (secondary): Marcel Ravidat noticed a small hole after a tree fell on Lascaux Hill in late summer 1940; four local boys explored it; a local schoolteacher, Leon Laval, verified the age of the paintings and alerted archaeologists; the images cannot be dated to one moment and may span about 17,000 to 22,000 years; counts vary depending on whether paintings, engravings or both are tallied (checked 22 Dec 2026).", url: "https://www.futura-sciences.com/en/in-1940-a-dog-named-robot-sniffed-at-a-hole-by-an-uprooted-tree-in-france-below-it-was-a-cave-with-nearly-600-paintings-more-than-17-000-years-old-c1_902755/" },
    { id: "EBSCO-LASC", text: "EBSCO Research Starters, Lascaux Cave Paintings Are Discovered: the cave was discovered on 12 September 1940 in the Dordogne, France; the boys lit matches to see; the cave holds at least 600 paintings and nearly 1,500 engravings (checked 22 Dec 2026).", url: "https://www.ebsco.com/research-starters/visual-arts/lascaux-cave-paintings-are-discovered" },
    { id: "HISTORY-LASC", text: "History.com, Lascaux cave paintings discovered: the paintings are mostly animals; a replica of the cave opened nearby in 1983 and receives tens of thousands of visitors a year (checked 22 Dec 2026).", url: "https://www.history.com/this-day-in-history/September-12/lascaux-cave-paintings-discovered" },
    { id: "MAA-BRIT", text: "Museum of Archaeology and Anthropology, Cambridge, Prehistoric Britain worksheet: archaeologists divide British prehistory into five periods, Palaeolithic, Mesolithic, Neolithic, Bronze Age and Iron Age; the first three make the Stone Age, when people used stone and flint for tools and weapons; Palaeolithic means old stone age, Mesolithic middle and Neolithic new; the Palaeolithic ran from 800,000 BC to 10,500 BC and Britain was joined to Europe so people could move freely; at Star Carr in Yorkshire there is evidence for one of the oldest houses in Britain (checked 22 Dec 2026).", url: "https://maa.cam.ac.uk/files/prehistoric_britain_comprehension_worksheet.docx" },
    { id: "MAA-PPT", text: "Museum of Archaeology and Anthropology, Cambridge, Stone Age to Iron Age slides: in the Palaeolithic there was an Ice Age with snow and tundra; hunters hunted mammoth and reindeer; people made large hand axes from flint and stone (checked 22 Dec 2026).", url: "https://www.museums.cam.ac.uk/sites/default/files/stone_age_to_iron_age_ppts.pdf" },
    { id: "ASH-MESO", text: "Ashmolean Museum, British Collections by Archaeological Period: the Mesolithic in Britain runs from just after the end of the Ice Age, about 11,600 years ago, to the start of the Neolithic about 4000 calibrated years BC (checked 22 Dec 2026).", url: "https://britisharchaeology.ashmus.ox.ac.uk/collections/mesolithic.html" },
    { id: "WARWICK-MESO", text: "University of Warwick, Mesolithic Britain: at Star Carr in Yorkshire archaeologists found red deer skull-caps that may have been worn as headdresses, plus amber, hematite and pyrite, and an engraved shale pendant, the oldest Mesolithic art in Britain; Cheddar Man is a well-known Mesolithic Briton (checked 22 Dec 2026).", url: "https://warwick.ac.uk/fac/arts/classics/warwickclassicsnetwork/romancoventry/resources/prehistoricbritain/mesolithic" },
    { id: "SURREY-STONE", text: "Surrey County Council, Stone Age resource: 21 antler headdresses were found at the Mesolithic site of Star Carr during excavations in 1949 and 1950; each had two holes cut through the bone so a leather band could be tied on (checked 22 Dec 2026).", url: "https://www.surreycc.gov.uk/__data/assets/pdf_file/0016/226132/Downloadable-Resource-2-Stone-Age_compressed.pdf" }
  );

  EH.levels.push({
    n: 6, think: "compare", skill: "three-stone-ages",
    lesson: [
      { say: "In Britain archaeologists split prehistory into five periods. The first three make the Stone Age. In the Stone Age people made tools and weapons from stone and flint.", svg: tpChain(["Palaeolithic", "Mesolithic", "Neolithic", "Bronze Age", "Iron Age"]), fact: "The Palaeolithic, Mesolithic and Neolithic together make the Stone Age.", words: [["prehistory", "the time before writing"]] },
      { say: "The names are clues. Palaeolithic means old stone age. Mesolithic means middle. Neolithic means new.", svg: tpCards("What the names mean", [["Palaeo", "old"], ["Meso", "middle"], ["Neo", "new"]]), predict: P("What does Mesolithic mean?", ["Middle stone age", "New stone age", "Old stone age"], 0, "Meso means middle."), fact: "Palaeolithic means old stone age, Mesolithic middle and Neolithic new.", words: [["lithic", "to do with stone"]] },
      { say: "The Old Stone Age was by far the longest. In Britain it ran from about 800,000 BC to about 10,500 BC. Compare the Middle Stone Age, about 5,500 years.", svg: tpBars("Length of each age (years, about)", [["Palaeolithic", 790000, "#8a4a9e"], ["Mesolithic", 5500, "#17856b"]], 800000), predict: P("Which age lasted longest in Britain?", ["Palaeolithic", "Mesolithic", "They were equal"], 0, "The Palaeolithic ran about 790,000 years."), fact: "The Palaeolithic ran from 800,000 BC to 10,500 BC in Britain. The Mesolithic began about 11,600 years ago.", words: [["period", "a length of time with its own features"]] },
      { say: "Life changed. In the Old Stone Age it was an Ice Age with snow and tundra, and hunters hunted mammoth and reindeer. They made large hand axes from flint.", svg: tpChain(["Ice Age cold", "Hunt mammoth and reindeer", "Flint hand axes"]), fact: "In the Palaeolithic hunters hunted mammoth and reindeer and made large flint hand axes.", words: [["tundra", "cold treeless land"]] },
      { say: "Then the Ice Age ended about 11,600 years ago and the Middle Stone Age began. The land warmed. People still hunted and gathered, but they often stayed in one place longer before moving on.", svg: tpStrip("Years ago", 0, 14000, [["Mesolithic starts", 0, 0, "#17856b"]], [["Ice Age ends: 11,600 years ago", 11600]]), fact: "The Mesolithic began just after the end of the Ice Age, about 11,600 years ago.", words: [["gatherer", "a person who collects wild food"]] }
    ],
    do: { engine: "sort", cfg: { title: "Which Stone Age?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Old Stone Age or Middle Stone Age?",
      bins: [{ id: "pal", label: "Palaeolithic, the Old Stone Age" }, { id: "mes", label: "Mesolithic, the Middle Stone Age" }],
      items: [{ id: "a", label: "Ice Age snow and tundra", icon: "ice", bin: "pal" }, { id: "b", label: "Hunting mammoth and reindeer", icon: "bone", bin: "pal" }, { id: "c", label: "Large flint hand axes", icon: "block", bin: "pal" }, { id: "d", label: "After the Ice Age ended", icon: "water", bin: "mes" }, { id: "e", label: "Staying longer in one place", icon: "home", bin: "mes" }] } },
    quiz: [
      Q("Which periods make up the Stone Age in Britain?", "Palaeolithic, Mesolithic and Neolithic", [["Bronze Age and Iron Age", "period-mix"], ["Roman and Saxon", "period-mix"]], "Those three make the Stone Age.", "MAA-BRIT"),
      Q("What does Neolithic mean?", "New stone age", [["Old stone age", "word-guess"], ["Iron age", "word-guess"]], "Neo means new.", "MAA-BRIT"),
      Q("What did people make tools from in the Stone Age?", "Stone and flint", [["Iron and steel", "material-guess"], ["Plastic", "material-guess"]], "They used stone and flint.", "MAA-BRIT"),
      Q("Which Stone Age lasted longest in Britain?", "The Palaeolithic", [["The Mesolithic", "role-swap"], ["The Neolithic", "role-swap"]], "The Palaeolithic ran for about 790,000 years.", "MAA-BRIT"),
      Q("When did the Mesolithic begin?", "Just after the Ice Age ended, about 11,600 years ago", [["Just before the Ice Age began, about 11,600 years ago", "time-direction"], ["About 116 years ago", "number-swap"]], "It began after the Ice Age ended.", "ASH-MESO"),
      Q("What did Ice Age hunters hunt in Britain?", "Mammoth and reindeer", [["Sheep and cows", "false-certainty"], ["Dragons", "false-certainty"]], "They hunted mammoth and reindeer.", "MAA-PPT", true)
    ] });

  EH.levels.push({
    n: 7, think: "calculate", skill: "how-old",
    lesson: [
      { say: "How old is a cave painting? The Lascaux paintings are about 17,000 years old. Most of the Stone Age is far earlier than that.", svg: tpBars("Years ago", [["Lascaux paintings", 17000, "#c8432f"], ["Oldest Homo sapiens fossils", 300000, "#8a4a9e"]], 310000), fact: "The oldest known Homo sapiens fossils are about 300,000 years old. The Lascaux paintings are about 17,000 years old.", words: [["fossil", "the remains of something very old, turned to stone"]] },
      { say: "Subtract. 300,000 minus 17,000. That is 283,000 years. So modern humans lived for 283,000 years before these paintings.", svg: tpBars("Before Lascaux (years)", [["Homo sapiens before the paintings", 283000, "#8a4a9e"], ["Painting to today", 17000, "#c8432f"]], 300000), predict: P("What is 300,000 minus 17,000?", ["283,000", "217,000", "293,000"], 0, "300,000 minus 17,000 is 283,000."), fact: "300,000 minus 17,000 is 283,000 years.", words: [["subtract", "to take away one number from another"]] },
      { say: "Find the fraction. 17,000 out of 300,000 is a small slice. Less than one tenth. Cave art like Lascaux is a recent part of the human story.", svg: tpBars("Share of the time", [["Whole story, 300,000", 300000, "#8a4a9e"], ["Lascaux slice, 17,000", 17000, "#c8432f"]], 310000), predict: P("Is 17,000 more or less than a tenth of 300,000?", ["Less", "More", "Exactly equal"], 0, "A tenth of 300,000 is 30,000 and 17,000 is less."), fact: "17,000 years is less than a tenth of 300,000 years.", words: [["fraction", "a part of a whole"]] },
      { say: "Dates in BC can confuse. The paintings date from about 17,000 to 15,000 BCE. Today is about 2,000 years after year 1. So they are at least 17,000 years old now.", svg: tpChain(["15,000 BC", "Add about 2,000", "About 17,000 years ago"]), fact: "The paintings are dated from about 17,000 to about 15,000 BCE.", words: [["BCE", "before the common era, the same as BC"]] },
      { say: "A different kind of sum. The cave was found in 1940 and opened to visitors in 1948. How many years between? 1948 minus 1940 is 8.", svg: tpStrip("Lascaux in modern times", 1935, 1990, [["Found", 1940, 1941, "#c8432f"], ["Opened", 1948, 1949, "#17856b"], ["Replica", 1983, 1984, "#2f5fd0"]], [["1940", 1940], ["1948", 1948], ["1983", 1983]]), predict: P("How many years from 1940 to 1948?", ["8", "18", "80"], 0, "1948 minus 1940 is 8."), fact: "Lascaux was found in 1940. A replica of the cave opened nearby in 1983.", words: [["replica", "an exact copy"]] }
    ],
    do: { engine: "predict", cfg: { title: "Stone Age sums", beats: [
      { say: "Oldest Homo sapiens: 300,000 years. Lascaux: 17,000 years.", svg: tpBars("Years ago", [["Homo sapiens", 300000, "#8a4a9e"]], 310000), reveal: tpBars("Years ago", [["Homo sapiens", 300000, "#8a4a9e"], ["Lascaux", 17000, "#c8432f"], ["Gap", 283000, "#a67840"]], 310000), predict: P("How big is the gap?", ["283,000 years", "217,000 years", "17,000 years"], 0, "300,000 minus 17,000 is 283,000.") },
      { say: "Lascaux was found in 1940. A replica opened in 1983.", svg: tpStrip("Dates", 1935, 1990, [["Found", 1940, 1941, "#c8432f"]], [["1940", 1940]]), reveal: tpStrip("Dates", 1935, 1990, [["Found", 1940, 1941, "#c8432f"], ["Replica", 1983, 1984, "#2f5fd0"]], [["1940", 1940], ["1983", 1983]]), predict: P("How many years later was the replica?", ["43", "33", "143"], 0, "1983 minus 1940 is 43.") }
    ] } },
    quiz: [
      Q("About how old are the oldest known Homo sapiens fossils, compared with Lascaux?", "About 300,000 years against about 17,000", [["About 17,000 against about 300,000", "number-swap"], ["Both about 17,000", "false-certainty"]], "Homo sapiens is far older than Lascaux.", "NHM-SAPIENS"),
      Q("What is 300,000 minus 17,000?", "283,000", [["217,000", "calc-slip"], ["293,000", "calc-slip"]], "300,000 minus 17,000 is 283,000.", "WHE-LASC2"),
      Q("Is 17,000 more or less than a tenth of 300,000?", "Less", [["More", "calc-slip"], ["Equal", "calc-slip"]], "A tenth of 300,000 is 30,000.", "WHE-LASC2"),
      Q("In which year was Lascaux found?", "1940", [["1840", "number-swap"], ["1490", "number-swap"]], "It was found in 1940.", "EBSCO-LASC"),
      Q("In what year did a Lascaux replica open nearby?", "1983", [["1883", "number-swap"], ["1938", "number-swap"]], "A replica opened in 1983.", "HISTORY-LASC"),
      Q("How many years from 1940 to 1983?", "43", [["33", "calc-slip"], ["143", "calc-slip"]], "1983 minus 1940 is 43.", "HISTORY-LASC", true)
    ] });

  EH.levels.push({
    n: 8, think: "sequence", skill: "finding-lascaux",
    lesson: [
      { say: "Start with a tree. In the late summer of 1940 a tree fell on Lascaux Hill in France. It left a small hole.", svg: tpChain(["A tree falls", "A small hole opens", "Four local boys look in"]), fact: "A fallen tree exposed a small hole on Lascaux Hill in late summer 1940.", words: [["exposed", "uncovered so it can be seen"]] },
      { say: "On 12 September 1940 four boys went in. They lit matches to see. Deep inside they found animals painted on the walls.", svg: ehTorchSVG("A small flame in the dark", 0), predict: P("What did the boys use to see inside?", ["Matches", "Electric lamps", "Sunlight"], 0, "They lit matches."), fact: "The cave was discovered on 12 September 1940. The boys lit matches to see.", words: [["discover", "to find something for the first time"]] },
      { say: "The first animal appeared. A bull, a horse, a deer. They saw close to 600 paintings, mostly animals, and over a thousand engravings.", svg: ehTorchSVG("A first animal appears", 1), fact: "Lascaux has close to 600 paintings, mostly animals, and about 1,400 engravings.", words: [["engraving", "a picture cut into a surface"]] },
      { say: "Someone had to check. A local schoolteacher, Léon Laval, verified the age and alerted archaeologists. A good discovery needs experts to check it.", svg: tpChain(["Boys find the cave", "A teacher checks the age", "Archaeologists are told"]), fact: "A local schoolteacher, Léon Laval, verified the age of the paintings and alerted archaeologists.", words: [["verify", "to check that something is true"]] },
      { say: "Then people came. The cave opened to visitors by 1948. But visitors changed the air inside, so in 1983 a replica opened nearby for people to see.", svg: tpStrip("After the find", 1938, 1990, [["Found", 1940, 1941, "#c8432f"], ["Open to visitors", 1948, 1949, "#17856b"], ["Replica opens", 1983, 1984, "#2f5fd0"]], [["1940", 1940], ["1948", 1948], ["1983", 1983]]), predict: P("What opened nearby in 1983?", ["A replica of the cave", "A railway", "A castle"], 0, "A replica opened in 1983."), fact: "A replica of the cave opened nearby in 1983 and receives tens of thousands of visitors a year.", words: [["visitor", "a person who comes to see a place"]] }
    ],
    do: { engine: "sort", cfg: { title: "First or later?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think of the order of events from 1940.",
      bins: [{ id: "first", label: "In 1940" }, { id: "later", label: "After 1940" }],
      items: [{ id: "a", label: "A tree falls on the hill", icon: "block", bin: "first" }, { id: "b", label: "Four boys light matches", icon: "block", bin: "first" }, { id: "c", label: "Cave opens to visitors, 1948", icon: "hall", bin: "later" }, { id: "d", label: "A replica opens, 1983", icon: "home", bin: "later" }] } },
    quiz: [
      Q("On what date was Lascaux discovered?", "12 September 1940", [["12 September 1840", "number-swap"], ["12 September 1490", "number-swap"]], "It was 12 September 1940.", "EBSCO-LASC"),
      Q("How did the boys see inside the cave?", "By lighting matches", [["With electric torches", "modern-guess"], ["With a candle shop", "false-certainty"]], "They lit matches.", "EBSCO-LASC"),
      Q("Who verified the age of the paintings?", "A local schoolteacher", [["A king", "role-swap"], ["A pirate", "role-swap"]], "Léon Laval verified the age.", "FUTURA-LASC"),
      Q("When was the cave ready to open to the public?", "By 1948", [["By 1848", "number-swap"], ["By 1984", "number-swap"]], "It was ready by 1948.", "WHE-LASC2"),
      Q("Why did a replica open in 1983?", "So visitors could see it without harming the cave", [["Because the cave vanished", "false-certainty"], ["Because it was too small", "false-certainty"]], "Visitors had changed the sealed environment.", "FUTURA-LASC"),
      Q("What do most Lascaux paintings show?", "Animals", [["Kings", "false-certainty"], ["Ships", "false-certainty"]], "They are mostly animals.", "WHE-LASC2", true)
    ] });

  EH.levels.push({
    n: 9, think: "interpret", skill: "star-carr",
    lesson: [
      { say: "Britain has its own Stone Age finds. Star Carr in Yorkshire is a Mesolithic site. People lived there after the Ice Age.", svg: tpPlaces("Star Carr", [["Star Carr, Yorkshire", 200, 100, "r", "#c8432f"]], { sky: "#e4eef4", land: "#c8d9a0" }), fact: "Star Carr is a Mesolithic site in Yorkshire.", words: [["site", "a place where something was found"]] },
      { say: "Archaeologists found red deer skull-caps. Each had two holes cut through the bone. A leather band could be tied through them.", svg: tpChain(["Red deer skull-cap", "Two holes through the bone", "A leather band fits through"]), predict: P("How many holes did each headdress have?", ["Two", "Twenty", "None"], 0, "Each had two holes through the bone."), fact: "Each antler headdress had two holes cut through the bone so a leather band could be tied on.", words: [["headdress", "something worn on the head"]] },
      { say: "How many? Twenty-one antler headdresses were found in the digs of 1949 and 1950.", svg: tpBars("Headdresses found", [["Star Carr, 1949 and 1950", 21, "#8a4a9e"]], 25), fact: "21 antler headdresses were found at Star Carr in 1949 and 1950.", words: [["excavation", "a careful dig"]] },
      { say: "Other finds help us. Amber, hematite and pyrite. And an engraved shale pendant, the oldest Mesolithic art in Britain.", svg: tpCards("More finds", [["Amber", "A gem"], ["Shale pendant", "Oldest Mesolithic art in Britain"]]), fact: "An engraved shale pendant from Star Carr is the oldest Mesolithic art in Britain.", words: [["pendant", "a decoration that hangs from a cord"]] },
      { say: "What were the headdresses for? Hunting? Dances? We do not know. They may have been worn as headdresses. A careful historian says may, not did.", svg: tpCards("What we can say", [["Fact", "21 headdresses found"], ["Guess", "They may have been worn"]]), predict: P("Do we know exactly why they were made?", ["No. We can say they may have been worn", "Yes, for a dance", "Yes, for a game"], 0, "They may have been worn as headdresses."), fact: "The skull-caps may have been worn as headdresses. We do not know exactly why.", words: [["may", "possibly, but not certain"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claims about Star Carr", questions: [
      CL("Pam says: Star Carr is in Yorkshire.", "Is Pam right?", "Yes", [["No. It is in Egypt", "place-swap"], ["No. It is in Peru", "place-swap"]], "Star Carr is in Yorkshire.", "WARWICK-MESO"),
      CL("Rex says: Nobody could ever have worn the skull-caps.", "Is Rex right?", "No. They may have been worn as headdresses", [["Yes. Too heavy to wear", "false-certainty"], ["Yes. They had no holes", "false-certainty"]], "Each had two holes for a leather band.", "SURREY-STONE"),
      CL("Sia says: We know exactly why the headdresses were made.", "Is Sia right?", "No. We are not sure", [["Yes. For hunting for sure", "false-certainty"], ["Yes. For school", "false-certainty"]], "We say they may have been worn.", "WARWICK-MESO")
    ] } },
    quiz: [
      Q("Where is Star Carr?", "In Yorkshire", [["In Peru", "place-swap"], ["In Egypt", "place-swap"]], "Star Carr is in Yorkshire.", "WARWICK-MESO"),
      Q("Which Stone Age is Star Carr from?", "The Mesolithic", [["The Bronze Age", "period-mix"], ["The Iron Age", "period-mix"]], "It is Mesolithic.", "WARWICK-MESO"),
      Q("How many antler headdresses were found?", "21", [["2", "number-swap"], ["210", "number-swap"]], "21 were found.", "SURREY-STONE"),
      Q("When were the headdresses found?", "1949 and 1950", [["1849 and 1850", "number-swap"], ["1994 and 1995", "number-swap"]], "They were found in 1949 and 1950.", "SURREY-STONE"),
      Q("What is the oldest Mesolithic art in Britain?", "An engraved shale pendant", [["A bronze sword", "period-mix"], ["A cave horse", "period-mix"]], "The shale pendant.", "WARWICK-MESO"),
      Q("Why do we say the skull-caps may have been headdresses?", "Because we cannot be sure", [["Because they were famous", "false-certainty"], ["Because they were new", "false-certainty"]], "We are not sure.", "WARWICK-MESO", true)
    ] });

  EH.levels.push({
    n: 10, think: "imagine", skill: "ice-age-day",
    lesson: [
      { say: "Imagine a day in the Ice Age in Britain. It is cold. There is snow and tundra. You move with your group to follow the herds.", svg: tpChain(["Cold morning", "Follow the herds", "Camp by night"]), fact: "The Palaeolithic in Britain was an Ice Age with snow and tundra.", words: [["herd", "a group of animals that move together"]] },
      { say: "The hunters look for mammoth and reindeer. Flint hand axes help to cut meat and hide. Flint is the best stone for sharp edges.", svg: tpCards("Tools and prey", [["Flint hand axe", "To cut and scrape"], ["Mammoth and reindeer", "To hunt"]]), predict: P("What were hand axes made from?", ["Flint and stone", "Iron", "Glass"], 0, "People made large hand axes from flint and stone."), fact: "People made large hand axes from flint and stone.", words: [["flint", "a hard stone that breaks into sharp edges"]] },
      { say: "Britain was joined to Europe then. People could walk where the sea is today. The group could roam far.", svg: tpPlaces("Joined to Europe", [["Britain", 130, 100, "r"], ["Europe", 260, 100, "r"]], { sky: "#e4eef4", land: "#c8d9a0" }), fact: "During the Palaeolithic Britain was joined to mainland Europe so people could move freely.", words: [["roam", "to wander over a wide area"]] },
      { say: "The group is small and everyone helps. People gather food as well as hunt. They share what they find. There is no shop and no farm.", svg: tpPeople("A small group", "Everyone helps", 5, [null, "basket", null, null, "basket"]), fact: "Palaeolithic people hunted and gathered and moved from place to place.", words: [["share", "to give part of what you have"]] },
      { say: "At night a fire matters. It gives light, warmth and cooked food. Later, on cave walls, people painted the animals they knew best.", svg: ehTorchSVG("Animals painted by firelight", 2), fact: "Early people cooked and painted in caves, though not all lived in them.", words: [["firelight", "light made by a fire"]] }
    ],
    do: { engine: "explain", cfg: { title: "An Ice Age day", hint: "Think about cold, tools and moving.", cases: [
      { story: "Check what an Ice Age day was like.", slots: [
        SL("The land was covered in snow and...", "tundra", [["rainforest", "false-certainty"], ["desert", "false-certainty"]], "Cold treeless land."),
        SL("Hunters hunted mammoth and...", "reindeer", [["sharks", "false-certainty"], ["dragons", "false-certainty"]], "Large animals."),
        SL("Hand axes were made from...", "flint", [["iron", "material-guess"], ["gold", "material-guess"]], "A hard stone."),
        SL("Britain was then joined to...", "Europe", [["Peru", "place-swap"], ["Australia", "place-swap"]], "People could walk across.")] },
      { story: "Check how the group lived.", slots: [
        SL("The group moved from place to place to...", "follow food", [["go to school", "modern-guess"], ["catch a bus", "modern-guess"]], "Hunters and gatherers."),
        SL("A fire gave...", "light and warmth", [["only music", "false-certainty"], ["only shade", "false-certainty"]], "And cooked food."),
        SL("On cave walls people painted...", "animals", [["cars", "modern-guess"], ["phones", "modern-guess"]], "Like those in Lascaux."),
        SL("Did every early person live in a cave?", "No, only some, some of the time", [["Yes, always", "false-certainty"], ["Yes, in the same one", "false-certainty"]], "Some used caves.")] }
    ] } },
    quiz: [
      Q("What was the landscape of Ice Age Britain?", "Snow and tundra", [["Jungle", "false-certainty"], ["Farmland", "false-certainty"]], "It was snow and tundra.", "MAA-PPT"),
      Q("What did Ice Age hunters hunt?", "Mammoth and reindeer", [["Cattle", "false-certainty"], ["Whales only", "false-certainty"]], "They hunted mammoth and reindeer.", "MAA-PPT"),
      Q("Why could people move freely across Britain and Europe?", "Britain was joined to Europe", [["They had aeroplanes", "modern-guess"], ["There were ferries", "modern-guess"]], "Britain was then joined to Europe.", "MAA-BRIT"),
      Q("What were large hand axes made from?", "Flint and stone", [["Plastic", "material-guess"], ["Steel", "material-guess"]], "They were made from flint and stone.", "MAA-PPT"),
      Q("Did early people cook and paint in caves?", "Some did", [["None ever did", "false-certainty"], ["All of them did", "false-certainty"]], "Some early people used caves some of the time.", "EH-CAVES"),
      Q("How did hunter-gatherers get their food?", "By hunting and collecting wild food", [["By farming fields", "role-swap"], ["By trading online", "modern-guess"]], "Hunters and gatherers find wild food.", "TWINKL-STONE", true)
    ] });

  EH.levels.push({
    n: 11, think: "weigh", skill: "what-we-cannot-know",
    lesson: [
      { say: "Some questions have exact answers. When was Lascaux found? 12 September 1940. Others do not. When were the paintings made? Roughly. Perhaps over thousands of years.", svg: tpCards("Exact or rough", [["Exact", "Found on 12 Sept 1940"], ["Rough", "Painted about 17,000 years ago"]]), fact: "Lascaux was found on 12 September 1940. The paintings are dated to about 17,000 years ago.", words: [["roughly", "not exactly"]] },
      { say: "The images may not be from one moment. They may span about 17,000 to 22,000 years. That is a gap of about 5,000 years.", svg: tpStrip("Possible span (years ago)", 14000, 24000, [["Estimated span", 17000, 22000, "#c8432f"]], [["17,000", 17000], ["22,000", 22000]]), predict: P("What is 22,000 minus 17,000?", ["5,000", "4,000", "39,000"], 0, "22,000 minus 17,000 is 5,000."), fact: "The images cannot be dated to one moment and may span about 17,000 to 22,000 years.", words: [["span", "the whole length of time between two dates"]] },
      { say: "Even counts differ. Some say close to 600 paintings. Some say at least 600 plus nearly 1,500 engravings. It depends on what is counted.", svg: tpCards("Different counts", [["Paintings", "Close to 600"], ["Engravings", "1,400 to 1,500"]]), fact: "Counts vary depending on whether researchers tally paintings, engravings or both.", words: [["tally", "to count up"]] },
      { say: "What do the paintings mean? Nobody knows. Maybe stories, hunting, or ceremonies. A careful historian lists ideas and says which have evidence.", svg: tpChain(["Look at the evidence", "List possible meanings", "Say which has support", "Admit what is not known"]), predict: P("What should a careful historian say about why the cave was painted?", ["We are not sure", "We know for certain", "It was a school"], 0, "No one knows what the paintings mean."), fact: "No one knows what the Lascaux paintings mean.", words: [["interpret", "to explain what something means"]] },
      { say: "Saying I do not know is not weak. It is honest. It tells the next person where to look.", svg: tpChain(["Say what we know", "Say what we do not know", "Say how to find out"]), fact: "Historians say what is known, what is guessed and what is unknown.", words: [["honest", "telling the truth"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claims about Lascaux", questions: [
      CL("Tia says: We know exactly why Lascaux was painted.", "Is Tia right?", "No. Nobody knows what the paintings mean", [["Yes. For a festival", "false-certainty"], ["Yes. For school lessons", "false-certainty"]], "No one knows what they mean.", "FUTURA-LASC"),
      CL("Uri says: All the paintings were made on one single day.", "Is Uri right?", "No. They may span thousands of years", [["Yes. Within one hour", "false-certainty"], ["Yes. In 1940", "false-certainty"]], "They cannot be dated to one moment.", "FUTURA-LASC"),
      CL("Val says: Everyone counts the same number of Lascaux pictures.", "Is Val right?", "No. Counts vary", [["Yes. Exactly 100", "number-swap"], ["Yes. Exactly 10,000", "number-swap"]], "Counts depend on what is tallied.", "FUTURA-LASC")
    ] } },
    quiz: [
      Q("What is known exactly about Lascaux?", "It was found on 12 September 1940", [["Why it was painted", "false-certainty"], ["Who painted each animal", "false-certainty"]], "The find date is exact.", "EBSCO-LASC"),
      Q("What might the span of the painting be?", "About 17,000 to 22,000 years ago", [["About 17 to 22 years ago", "number-swap"], ["About 1,700 to 2,200 years ago", "number-swap"]], "That is the estimated span.", "FUTURA-LASC"),
      Q("What is 22,000 minus 17,000?", "5,000", [["4,000", "calc-slip"], ["39,000", "calc-slip"]], "22,000 minus 17,000 is 5,000.", "FUTURA-LASC"),
      Q("Why do counts of the pictures differ?", "Researchers tally different things", [["The cave grows", "false-certainty"], ["The paintings move", "false-certainty"]], "Counts vary with what is tallied.", "FUTURA-LASC"),
      Q("Do we know what the Lascaux paintings mean?", "No, nobody knows", [["Yes, they are maps", "false-certainty"], ["Yes, they are calendars", "false-certainty"]], "No one knows what they mean.", "MENTAL-LASCAUX"),
      Q("What should a historian do about the unknown?", "Say clearly what is not known", [["Hide it", "false-certainty"], ["Make up an answer", "false-certainty"]], "Honest historians name gaps.", "MENTAL-LASCAUX", true)
    ] });

  EH.levels.push({
    n: 12, think: "synthesise", skill: "the-long-story",
    lesson: [
      { say: "Join up the long story. Homo sapiens lived by about 300,000 years ago. For most of that time people hunted and gathered.", svg: tpStrip("The long story (years ago)", 0, 320000, [["Hunter-gatherers", 0, 300000, "#8a4a9e"]], [["300,000", 300000]]), fact: "The oldest known Homo sapiens fossils are about 300,000 years old.", words: [["story", "a connected account of what happened"]] },
      { say: "Modern humans were in Europe for a long time before Lascaux. They had been there since at least 40,000 BCE.", svg: tpStrip("In Europe (BCE)", -45000, -10000, [["Modern humans in Europe", -40000, -10000, "#17856b"], ["Lascaux paintings", -17000, -15000, "#c8432f"]], [["40,000 BCE", -40000], ["17,000 BCE", -17000]]), predict: P("Were people in Europe before Lascaux was painted?", ["Yes, for a very long time", "No, they arrived after", "No people at all"], 0, "Modern humans were in Europe since at least 40,000 BCE."), fact: "Anatomically modern humans had lived in Europe since at least 40,000 BCE.", words: [["anatomically modern", "having bodies like ours"]] },
      { say: "Then the Ice Age ended. About 11,600 years ago the Middle Stone Age began. At Star Carr people made headdresses and decorated a pendant.", svg: tpChain(["Ice Age ends", "Middle Stone Age begins", "Star Carr headdresses and pendant"]), fact: "The Mesolithic began about 11,600 years ago, just after the Ice Age.", words: [["Mesolithic", "the Middle Stone Age"]] },
      { say: "Later periods followed in Britain. The Neolithic, the New Stone Age. Then the Bronze Age, about 2300 to 800 BC. Then the Iron Age.", svg: tpChain(["Palaeolithic", "Mesolithic", "Neolithic", "Bronze Age 2300 to 800 BC", "Iron Age"]), fact: "The Bronze Age in Britain is dated 2300 to 800 BC.", words: [["Bronze Age", "the time when bronze tools were used"]] },
      { say: "So the Stone Age is not one thing. It is the longest part of the human story. Careful dating, careful words and honest guesses help us read it.", svg: tpChain(["Hunting and gathering", "Cave art", "Star Carr", "Later ages", "Careful evidence"]), fact: "The Stone Age is humanity's longest historical era.", words: [["era", "a long period of history"]] }
    ],
    do: { engine: "sort", cfg: { title: "Put them in order", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Older or newer than Lascaux?",
      bins: [{ id: "older", label: "Older than Lascaux" }, { id: "newer", label: "Newer than Lascaux" }],
      items: [{ id: "a", label: "Oldest Homo sapiens fossils", icon: "bone", bin: "older" }, { id: "b", label: "Modern humans in Europe by 40,000 BCE", icon: "bone", bin: "older" }, { id: "c", label: "Star Carr headdresses", icon: "block", bin: "newer" }, { id: "d", label: "The Bronze Age", icon: "block", bin: "newer" }] } },
    quiz: [
      Q("How old are the oldest known Homo sapiens fossils?", "About 300,000 years", [["About 3,000 years", "number-swap"], ["About 30 years", "number-swap"]], "About 300,000 years.", "NHM-SAPIENS"),
      Q("Since when had modern humans lived in Europe?", "At least 40,000 BCE", [["At least 400 BCE", "number-swap"], ["At least 4,000 BCE", "number-swap"]], "They had been there since at least 40,000 BCE.", "WHE-LASC2"),
      Q("What came after the Ice Age in Britain?", "The Mesolithic", [["The Iron Age", "period-mix"], ["The Roman age", "period-mix"]], "The Mesolithic began after the Ice Age.", "ASH-MESO"),
      Q("When was the Bronze Age in Britain?", "About 2300 to 800 BC", [["About 230 to 80 BC", "number-swap"], ["About 23000 to 8000 BC", "number-swap"]], "That is the dating given.", "MAA-BRIT"),
      Q("Which Star Carr find is the oldest Mesolithic art in Britain?", "The engraved shale pendant", [["A bronze mirror", "period-mix"], ["A Roman coin", "period-mix"]], "The pendant.", "WARWICK-MESO"),
      Q("Which way of life lasted longest in human history?", "Hunting and gathering", [["Building castles", "role-swap"], ["Sailing ships", "role-swap"]], "That is a hunter-gatherer.", "TWINKL-STONE", true)
    ] });

  EH.status = "complete";
})();
