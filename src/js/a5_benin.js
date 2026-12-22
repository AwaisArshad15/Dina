// The Kingdom of Benin, about AD 1470. 12 levels. Prefix bk.

function bkCitySVG(cap, n) {
  let s = tpBg(cap, "#e6efe0", "#c9d9a0");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><circle cx="200" cy="108" r="86" fill="#d8c79a" stroke="' + INK + '" stroke-width="3"/><circle cx="200" cy="108" r="96" fill="none" stroke="#7a5a2c" stroke-width="5" stroke-dasharray="2 5"/></g>';
  s += '<g data-seq="1/3" data-rise="8" data-ms="520">';
  for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9; s += '<rect x="' + (200 + 86 * Math.cos(a) - 6).toFixed(1) + '" y="' + (108 + 86 * Math.sin(a) - 6).toFixed(1) + '" width="12" height="12" fill="#8a4a9e" stroke="' + INK + '" stroke-width="1.8"/>'; }
  s += "</g>";
  s += '<g data-seq="2/3" data-rise="6" data-ms="520"><rect x="172" y="84" width="56" height="48" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.2"/><path d="M166 86L200 54L234 86Z" fill="#b8793a" stroke="' + INK + '" stroke-width="2.2"/></g>';
  if (n >= 1) s += '<text class="svgt" x="200" y="26" text-anchor="middle" style="font-size:11px">Nine gates in the wall</text>';
  return s + kCap(cap);
}

function bkPlaqueSVG(cap, n) {
  let s = tpBg(cap, "#efe6d0", "#e2d3ac");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><rect x="110" y="16" width="180" height="176" rx="6" fill="#c8963c" stroke="' + INK + '" stroke-width="3"/><rect x="122" y="28" width="156" height="152" rx="4" fill="none" stroke="#8a6420" stroke-width="2.4" stroke-dasharray="6 4"/></g>';
  s += '<g data-seq="1/3" data-rise="8" data-ms="520"><circle cx="200" cy="78" r="18" fill="#e0b25a" stroke="' + INK + '" stroke-width="2.4"/><path d="M178 160Q178 110 200 100Q222 110 222 160Z" fill="#e0b25a" stroke="' + INK + '" stroke-width="2.4"/><path d="M184 66Q200 44 216 66" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>';
  s += '<g data-seq="2/3" data-rise="6" data-ms="520"><circle cx="150" cy="130" r="11" fill="#e0b25a" stroke="' + INK + '" stroke-width="2"/><path d="M138 164Q138 140 150 138Q162 140 162 164Z" fill="#e0b25a" stroke="' + INK + '" stroke-width="2"/><circle cx="250" cy="130" r="11" fill="#e0b25a" stroke="' + INK + '" stroke-width="2"/><path d="M238 164Q238 140 250 138Q262 140 262 164Z" fill="#e0b25a" stroke="' + INK + '" stroke-width="2"/></g>';
  return s + kCap(cap);
}

(function () {
  const bkMap = { sky: "#e6eef2", land: "#b9d489", sea: "M0 150Q120 140 220 158T400 150V210H0Z", river: "M150 40Q170 90 150 130T170 160" };
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: a non-European society that contrasts with British history, chosen by the school, with Benin (West Africa) AD 900 to 1300 given as an example (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "WIKI-BENIN", text: "Wikipedia, Kingdom of Benin (secondary): in southern Nigeria with its capital Edo, now Benin City, and no historical link to the modern Republic of Benin; the infobox gives 1180 for the Oba monarchy replacing the Ogiso; Oba Ewuare came to power in 1440, was called Ewuare the Great, and around 1470 the capital was renamed Edo; Ewuare's inner wall was an earthen rampart 11 km long with a 6 m deep moat, excavated by Graham Connah in the early 1960s; João Afonso de Aveiro's expedition arrived around 1485 and the name Benin came from a Portuguese corruption of Bini; ivory, pepper and palm oil were traded for manillas and guns, and slaves were also traded; in 1897 a British delegation led by James Robert Phillips was attacked and a 1,200-man force under Sir Harry Rawson captured Benin City, where a fire burned the palace; looted bronzes were sold to pay for the expedition; the Obas included Eweka I, Ewuare, Esigie and, since 2016, Ewuare II (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Kingdom_of_Benin" },
    { id: "WIKI-BRONZES", text: "Wikipedia, Benin Bronzes (secondary): several thousand metal plaques and sculptures decorated the royal palace; plaques are called ama in Edo; mostly brass; some dramatic sculptures date to the 14th century and most to the 15th and 16th centuries, with golden ages under Esigie (about 1550) and Eresoyen (1735 to 1750); made by lost-wax casting by a guild of casters based at the palace; hundreds of rectangular brass plaques; subjects include dignitaries, battles, the oba and queen mother and leopards; Nevadomsky estimates 3,000 to 5,000 pieces in total and Dan Hicks up to 10,000 objects looted; by 1988 about 2,400 pieces were in European and American collections and perhaps 50 in Nigeria; Germany agreed in July 2022 to return 1,130 bronzes, with the first 20 handed over in Abuja on 20 December 2022; the Smithsonian transferred 29 bronzes on 11 October 2022; the Horniman Museum was the first UK museum to return bronzes, in November 2022; the Netherlands returned 119 bronzes on 19 June 2025 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Benin_Bronzes" },
    { id: "AHS-MOAT", text: "Ancient History Sites, Benin Moat: the central defensive earthwork of Benin City, developed over centuries; its principal inner section was built around the mid-15th century; a major phase of inner defences is associated with Ewuare, who also renewed or deepened existing earthworks; entry was controlled through nine gates where travellers paid a toll; the Portuguese navigator Duarte Pacheco Pereira gave an early written account in 1508 (checked 22 Dec 2026).", url: "https://www.ancient-history-sites.com/sites/benin-moat/" },
    { id: "EBSCO-BENIN", text: "EBSCO Research Starters, West African states: Benin: the Portuguese came into contact with the kingdom in 1485 and described its wealth and orderly administration, though its history before European contact is speculative; Ewuare the Great ruled about 1440 to 1480; he rebuilt Benin City and fortified it with great walls and moats, and the oba became the supreme political, military and judicial leader (checked 22 Dec 2026).", url: "https://www.ebsco.com/research-starters/history/west-african-states-benin" },
    { id: "HISTMYS-WALLS", text: "Historic Mysteries, Walls of Benin: Pereira described a city surrounded by an extensive moat; almost 100 years later the Dutch explorer Dierick Ruiters described large earthen bulwarks with a very broad ditch; Oba Ewuare (1440 to 1473) decreed the extension of the moat, which produced nine entrances into the city (checked 22 Dec 2026).", url: "https://www.historicmysteries.com/walls-of-benin/" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }

  defTopic({
    id: "his-benin", subject: "social", year: 4, strand: "Early kingdoms of West Africa", title: "The Kingdom of Benin", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "place-and-time", [
        { say: "You are in West Africa, in what is now southern Nigeria, about AD 1470. This is the city of Edo, the capital of the Kingdom of Benin.", svg: tpPlaces("Benin City in Nigeria", [["Benin City (Edo)", 190, 118, "r", "#c8432f"], ["Atlantic coast", 130, 165, "l", "#3f86bd"]], bkMap), fact: "The capital, Edo, is now Benin City in Edo State, southern Nigeria.", words: [["kingdom", "a country ruled by a king"]] },
        { say: "This is not the modern country called Benin. The old kingdom lies in Nigeria.", svg: tpCards("Two places", [["Old Kingdom of Benin", "Now in Nigeria"], ["Republic of Benin", "A different place"]]), predict: P("Where was the Kingdom of Benin?", ["Southern Nigeria", "Modern Benin", "Egypt"], 0, "It lies in southern Nigeria."), fact: "The Kingdom of Benin has no historical link to the modern Republic of Benin.", words: [["modern", "of today"]] },
        { say: "The kings were called Obas. The Oba monarchy began about 1180. Ewuare the Great came to power in 1440.", svg: tpStrip("Years AD", 1100, 1950, [["Kingdom of Benin", 1180, 1897, "#8a4a9e"]], [["1180", 1180], ["1440", 1440], ["1897", 1897]]), fact: "The Oba monarchy dates to about 1180, and Ewuare came to power in 1440.", words: [["Oba", "the king of Benin"]] },
        { say: "Find Benin on the ribbon. It is after the Maya and Baghdad, and near the Incas.", draw: function (el) { return drawRibbon(el, { from: 500, to: 2026, ids: ["baghdad", "chichen", "benin", "machu", "today"], focus: "benin" }); }, fact: "Oba Ewuare came to power in 1440.", words: [["ribbon", "a long strip of time"]] },
        { say: "Around 1470 the capital was renamed Edo. Today it is called Benin City.", svg: tpChain(["About 1180: Oba monarchy", "1440: Ewuare", "About 1470: capital named Edo", "1897: British capture the city"]), fact: "Around 1470 the capital was renamed Edo.", words: [["capital", "the main city of a country"]] }
      ], { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the map and the strip.", cases: [
        { story: "Where was the Kingdom of Benin?", slots: [
          SL("The old Kingdom of Benin was in...", "southern Nigeria", [["modern Benin", "place-swap"], ["Egypt", "place-swap"]], "Nigeria."),
          SL("Its capital was called...", "Edo", [["Cusco", "place-swap"], ["Athens", "place-swap"]], "Edo, now Benin City."),
          SL("The king was called the...", "Oba", [["pharaoh", "word-guess"], ["caliph", "word-guess"]], "Oba."),
          SL("The coast nearby is the...", "Atlantic", [["Pacific", "place-swap"], ["Indian Ocean", "place-swap"]], "Atlantic.")] },
        { story: "When did the Kingdom of Benin run?", slots: [
          SL("The Oba monarchy dates to about...", "1180", [["1810", "number-swap"], ["118", "number-swap"]], "About 1180."),
          SL("Ewuare came to power in...", "1440", [["1044", "number-swap"], ["1904", "number-swap"]], "1440."),
          SL("The kingdom's capital was captured in...", "1897", [["1789", "number-swap"], ["1479", "number-swap"]], "By British forces."),
          SL("So the kingdom lasted about...", "700 years", [["70 years", "calc-slip"], ["7,000 years", "calc-slip"]], "1897 minus 1180.")] }
      ] } }, [
        Q("Where was the Kingdom of Benin?", "In southern Nigeria", [["In modern Benin", "place-swap"], ["In Egypt", "place-swap"]], "Nigeria.", "WIKI-BENIN"),
        Q("What was the title of the king?", "Oba", [["Pharaoh", "word-guess"], ["Caliph", "word-guess"]], "Oba.", "WIKI-BENIN"),
        Q("What is the capital Edo called now?", "Benin City", [["Lagos", "place-swap"], ["Cairo", "place-swap"]], "Benin City.", "WIKI-BENIN"),
        Q("When did Ewuare come to power?", "1440", [["1044", "number-swap"], ["1904", "number-swap"]], "1440.", "WIKI-BENIN"),
        Q("When did the Oba monarchy begin, according to the infobox?", "About 1180", [["About 1810", "number-swap"], ["About 118", "number-swap"]], "1180.", "WIKI-BENIN"),
        Q("Is the old Kingdom of Benin the same as the modern Republic of Benin?", "No, they are different places", [["Yes, exactly", "false-certainty"], ["Yes, it moved", "false-certainty"]], "No link.", "WIKI-BENIN")
      ]),
      lv(2, "observe", "the-walled-city", [
        { say: "Look at the city of Edo. A great wall and a deep moat ring it.", svg: bkCitySVG("A walled city", 0), fact: "Ewuare's inner wall was an earthen rampart 11 km long with a moat 6 m deep.", words: [["rampart", "a bank of earth for defence"]] },
        { say: "The inner wall was about 11 kilometres long. The moat beside it was about 6 metres deep.", svg: tpBars("Size", [["Inner wall (km)", 11, "#c8761f"], ["Moat depth (m)", 6, "#3f86bd"]], 13, ""), predict: P("How long was the inner wall?", ["11 km", "1 km", "110 km"], 0, "About 11 km."), fact: "The inner wall was about 11 km long with a moat 6 m deep.", words: [["moat", "a ditch round a wall"]] },
        { say: "Nine gates let people in. Travellers paid a toll and were checked.", svg: bkCitySVG("Nine gates", 1), predict: P("How many gates led into Benin City?", ["Nine", "Two", "Ninety"], 0, "Nine."), fact: "Entry to the fortified city was controlled through nine gates where travellers paid a toll.", words: [["toll", "a fee to pass"]] },
        { say: "At the centre stood the Oba's palace. Craftsmen worked there in guilds.", svg: bkCitySVG("The palace", 0), fact: "A guild of bronze casters was based at the palace.", words: [["guild", "a group of workers in the same craft"]] },
        { say: "The Oba was the highest leader. He led the army, made laws and judged cases.", svg: tpCards("The Oba", [["Political", "Leader"], ["Military", "Leader"], ["Judicial", "Judge"]]), fact: "The oba became the supreme political, military and judicial leader.", words: [["supreme", "the highest"]] }
      ], { engine: "sort", cfg: { title: "Defence or craft?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Walls and gates protect. Casters and carvers make.",
        bins: [{ id: "def", label: "Defence of the city" }, { id: "craft", label: "Craft and art" }],
        items: [{ id: "moat", label: "The deep moat", icon: "waves", bin: "def" }, { id: "rampart", label: "The earth rampart", icon: "block", bin: "def" }, { id: "gates", label: "Nine gates with tolls", icon: "hall", bin: "def" }, { id: "plaque", label: "Brass plaques", icon: "tablet", bin: "craft" }, { id: "ivory", label: "Carved ivory", icon: "bone", bin: "craft" }] } }, [
        Q("How long was Ewuare's inner wall?", "About 11 km", [["About 1 km", "number-swap"], ["About 110 km", "number-swap"]], "11 km.", "WIKI-BENIN"),
        Q("How deep was the moat?", "About 6 metres", [["About 60 metres", "number-swap"], ["About 6 centimetres", "number-swap"]], "6 m.", "WIKI-BENIN"),
        Q("How many gates controlled entry?", "Nine", [["Two", "number-swap"], ["Ninety", "number-swap"]], "Nine.", "AHS-MOAT"),
        Q("What did travellers pay at the gates?", "A toll", [["A prize", "word-guess"], ["A gift of gold", "word-guess"]], "A toll.", "AHS-MOAT"),
        Q("Who led the army and made laws?", "The Oba", [["A merchant", "person-swap"], ["A traveller", "person-swap"]], "The Oba.", "EBSCO-BENIN"),
        Q("What is a guild?", "A group of workers in the same craft", [["A kind of wall", "word-guess"], ["A type of boat", "word-guess"]], "A craft group.", "WIKI-BRONZES", true)
      ]),
      lv(3, "infer", "why-walls", [
        { say: "Why build such huge walls? One reason is defence. Benin fought wars as it grew.", svg: bkCitySVG("A defended city", 0), fact: "Ewuare organised a powerful war machine and greatly extended the boundaries of the kingdom.", words: [["defence", "protection against attack"]] },
        { say: "Another reason is control. With nine gates the Oba could check who came in and collect tolls.", svg: bkCitySVG("Gates and tolls", 1), predict: P("What did the gates let the city do?", ["Check visitors and collect tolls", "Hide from the sun", "Grow rice"], 0, "Entry was controlled through gates with tolls."), fact: "Entry was controlled through nine gates, where travellers paid a toll and were scrutinised.", words: [["control", "to decide who may enter"]] },
        { say: "A third reason is pride and power. A wall is a sign of a strong king.", svg: tpCards("Power", [["Wall", "A sign of strength"], ["Oba", "Supreme leader"]]), fact: "Ewuare rebuilt Benin City and fortified it with great walls and moats.", words: [["power", "the ability to rule"]] },
        { say: "Visitors wrote about the walls. Pereira described a moat. Ruiters, nearly 100 years later, saw earth ramparts and a broad ditch.", svg: tpCards("Two writers", [["Pereira", "A moat"], ["Ruiters", "Ramparts and a ditch"]]), predict: P("Did the two visitors describe exactly the same thing?", ["No, one saw a moat and one saw ramparts", "Yes, exactly", "Neither saw anything"], 0, "They described different features."), fact: "Pereira described a moat and almost 100 years later Ruiters described earthen bulwarks and a very broad ditch.", words: [["bulwark", "a strong earth wall"]] },
        { say: "So the walls may have served defence, control and pride. Historians cannot be sure of every reason.", svg: tpChain(["Defence", "Control", "Pride", "Not all proved"]), fact: "The history of Benin before European contact is speculative.", words: [["speculative", "based on guessing"]] }
      ], { engine: "predict", cfg: { title: "Why walls?", beats: [
        { say: "Benin grows and fights wars.", svg: bkCitySVG("A growing city", 0), reveal: bkCitySVG("Walls added", 1), predict: P("What might a king build against attack?", ["Walls and a moat", "A zoo", "A sailing ship"], 0, "Walls and moats.") },
        { say: "Travellers want to enter.", svg: tpCards("Visitors", [["?", "At the gate"]]), reveal: tpCards("Visitors", [["Toll", "Paid at nine gates"]]), predict: P("What did travellers pay?", ["A toll", "A prize", "Nothing"], 0, "A toll.") },
        { say: "Two writers describe the walls.", svg: tpCards("Writers", [["?", "?"]]), reveal: tpCards("Writers", [["Pereira", "A moat"], ["Ruiters", "Ramparts"]]), predict: P("Why might their stories differ?", ["They saw it at different times", "They invented it", "There were no walls"], 0, "Almost 100 years apart.") }
      ] } }, [
        Q("Why might Benin have built walls?", "For defence and control", [["For holidays", "false-certainty"], ["For a farm", "false-certainty"]], "Defence, control, pride.", "EBSCO-BENIN"),
        Q("What did Ewuare organise?", "A powerful war machine", [["A ship fleet to Rome", "false-certainty"], ["A school", "false-certainty"]], "A war machine.", "EBSCO-BENIN"),
        Q("What did Pereira describe?", "A city surrounded by a moat", [["A desert", "false-certainty"], ["A mountain", "false-certainty"]], "A moat.", "HISTMYS-WALLS"),
        Q("What did Ruiters describe?", "Earthen bulwarks with a broad ditch", [["Stone towers", "material-guess"], ["Glass walls", "material-guess"]], "Earth ramparts.", "HISTMYS-WALLS"),
        Q("Do historians know every reason for the walls?", "No, some of it is speculation", [["Yes, all of it", "overclaim"], ["Yes, from the Oba's diary", "overclaim"]], "Not all proved.", "EBSCO-BENIN"),
        Q("What does bulwark mean?", "A strong earth wall", [["A kind of boat", "word-guess"], ["A coin", "word-guess"]], "A strong earth wall.", "HISTMYS-WALLS", true)
      ]),
      lv(4, "evidence", "how-we-know", [
        { say: "How do we know about Benin's walls? An archaeologist, Graham Connah, dug them up in the early 1960s.", svg: tpCards("Digging", [["Graham Connah", "Early 1960s"], ["Result", "11 km rampart, 6 m moat"]]), fact: "Graham Connah excavated the wall in the early 1960s.", words: [["excavate", "to dig carefully to find the past"]] },
        { say: "Connah's dig found an earth rampart 11 kilometres long with a 6 metre moat.", svg: tpBars("Measured", [["Wall length (km)", 11, "#c8761f"], ["Moat depth (m)", 6, "#3f86bd"]], 13, ""), predict: P("Who dug up the inner wall?", ["Graham Connah", "Pereira", "Ruiters"], 0, "Connah, early 1960s."), fact: "Ewuare's inner wall was an earthen rampart 11 km long with a moat 6 m deep.", words: [["archaeologist", "a person who studies the past from remains"]] },
        { say: "Visitors from Portugal and the Netherlands wrote about Benin. These are written sources.", svg: tpCards("Written sources", [["Pereira", "Account of 1508"], ["Ruiters", "Later account"]]), fact: "The Portuguese navigator Duarte Pacheco Pereira gave an early written account in 1508.", words: [["source", "where information comes from"]] },
        { say: "The Obas also left bronzes and ivories. These objects are evidence too.", svg: bkPlaqueSVG("A brass plaque", 0), predict: P("What else is evidence about Benin?", ["Brass plaques and ivory carvings", "Photographs of the 1400s", "A film"], 0, "Objects are evidence."), fact: "Plaques show dignitaries, battles, the oba and queen mother.", words: [["object", "a thing that can be touched"]] },
        { say: "But oral traditions and written accounts sometimes differ. Historians compare them.", svg: tpChain(["Dig", "Written account", "Objects", "Oral tradition", "Compare"]), fact: "Alternative traditions exist about the founding of the Oba title.", words: [["tradition", "a story passed down by people"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Yasir says: Nobody has ever dug up the walls of Benin.", "Is Yasir right?", "No, Graham Connah excavated them in the early 1960s", [["Yes, they are a myth", "false-certainty"], ["Yes, they are underwater", "false-certainty"]], "Connah dug them.", "WIKI-BENIN"),
        CL("Imani says: Pereira and Ruiters described the walls in exactly the same words.", "Is Imani right?", "No, one described a moat and one described ramparts", [["Yes, word for word", "overclaim"], ["Yes, the same day", "overclaim"]], "Different descriptions.", "HISTMYS-WALLS"),
        CL("Femi says: Everyone agrees on every detail of Benin's early history.", "Is Femi right?", "No, its history before European contact is speculative", [["Yes, fully agreed", "overclaim"], ["Yes, all written down", "overclaim"]], "Speculative.", "EBSCO-BENIN")
      ] } }, [
        Q("Who excavated the inner wall in the early 1960s?", "Graham Connah", [["Hulegu", "person-swap"], ["Midhat Pasha", "person-swap"]], "Connah.", "WIKI-BENIN"),
        Q("What did the dig find?", "An 11 km rampart with a 6 m moat", [["A stone pyramid", "material-guess"], ["A glass tower", "material-guess"]], "11 km rampart.", "WIKI-BENIN"),
        Q("Who gave an early written account in 1508?", "Duarte Pacheco Pereira", [["Graham Connah", "person-swap"], ["Dierick Ruiters", "person-swap"]], "Pereira.", "AHS-MOAT"),
        Q("What does an archaeologist study?", "The past from remains and digs", [["The weather", "word-guess"], ["Law courts", "word-guess"]], "Remains.", "WIKI-BENIN"),
        Q("What is a tradition?", "A story passed down by people", [["A type of coin", "word-guess"], ["A kind of metal", "word-guess"]], "Passed down.", "WIKI-BENIN"),
        Q("How well is Benin's history before European contact known?", "It is speculative in parts", [["Fully known", "overclaim"], ["Entirely invented", "overclaim"]], "Speculative.", "EBSCO-BENIN", true)
      ]),
      lv(5, "explain", "join-it-up", [
        { say: "Put it together. Obas grew the kingdom and ruled from the capital Edo.", svg: bkCitySVG("The capital", 0), fact: "Ewuare greatly extended the boundaries of the kingdom.", words: [["extend", "to make bigger"]] },
        { say: "Ewuare fortified Edo with walls and moats, with nine gates controlling entry.", svg: bkCitySVG("Walls and gates", 1), fact: "Entry was controlled through nine gates where travellers paid a toll.", words: [["fortify", "to make strong against attack"]] },
        { say: "Inside, the guild of casters made brass plaques for the palace.", svg: bkPlaqueSVG("Plaques for the palace", 0), predict: P("Who made the plaques?", ["A guild of casters at the palace", "Farmers in the fields", "Portuguese sailors"], 0, "A guild of bronze casters."), fact: "The Benin Bronzes were made by a guild of casters based at the palace.", words: [["caster", "a person who pours metal into a mould"]] },
        { say: "Portuguese ships reached Benin around 1485. Trade began.", svg: tpChain(["1485: Portuguese arrive", "Ivory, pepper, palm oil", "Brass manillas, guns", "Trade grows"]), fact: "The Portuguese came into contact with the kingdom in 1485.", words: [["trade", "buying and selling"]] },
        { say: "So walls, an Oba, craftsmen and trade formed a strong state.", svg: tpChain(["Oba", "Walls", "Craft", "Trade"]), fact: "Benin was a highly centralised state and one of the major kingdoms of West Africa.", words: [["centralised", "ruled from one centre"]] }
      ], { engine: "explain", cfg: { title: "Join it up", hint: "Oba, walls, craft and trade.", cases: [
        { story: "What made Benin a strong kingdom?", slots: [
          SL("The Oba was the highest...", "leader", [["farmer", "word-guess"], ["sailor", "word-guess"]], "Political, military and judicial."),
          SL("The city was protected by...", "a wall and moat", [["a glass dome", "material-guess"], ["no defence", "false-certainty"]], "11 km wall."),
          SL("Craftsmen worked in...", "guilds", [["circuses", "word-guess"], ["fleets", "word-guess"]], "Casters' guild."),
          SL("Portuguese ships arrived around...", "1485", [["1058", "number-swap"], ["1854", "number-swap"]], "About 1485.")] },
        { story: "What was traded at Benin?", slots: [
          SL("Benin sold ivory and...", "pepper", [["cars", "time-direction"], ["coal", "time-direction"]], "Ivory, pepper, palm oil."),
          SL("Palm oil later became the main...", "export", [["import", "word-guess"], ["wall", "word-guess"]], "The main export."),
          SL("Benin got brass in the form of...", "manillas", [["wheat", "material-guess"], ["paper", "material-guess"]], "Manillas."),
          SL("People were also traded as...", "slaves", [["tourists", "word-guess"], ["farmers", "word-guess"]], "A hard truth.")] }
      ] } }, [
        Q("What did the Obas rule from?", "The capital Edo", [["Cairo", "place-swap"], ["Athens", "place-swap"]], "Edo.", "WIKI-BENIN"),
        Q("What protected the city?", "A wall and a moat", [["A glass dome", "material-guess"], ["Nothing", "false-certainty"]], "Wall and moat.", "WIKI-BENIN"),
        Q("Who made the bronzes?", "A guild of casters", [["Portuguese sailors", "person-swap"], ["Farmers", "person-swap"]], "The casters' guild.", "WIKI-BRONZES"),
        Q("When did the Portuguese reach Benin?", "Around 1485", [["Around 1058", "number-swap"], ["Around 1854", "number-swap"]], "1485.", "EBSCO-BENIN"),
        Q("What became the main export later?", "Palm oil", [["Cars", "time-direction"], ["Coal", "time-direction"]], "Palm oil.", "WIKI-BENIN"),
        Q("Which two things did the Oba combine as supreme leader?", "Political, military and judicial power", [["Only farming", "overclaim"], ["Only trade", "overclaim"]], "Supreme leader.", "EBSCO-BENIN", true)
      ]),
      lv(6, "compare", "oba-and-time", [
        { say: "Compare reigns. Ewuare ruled about 33 years, 1440 to 1473, though some sources give 1480.", svg: tpBars("Years of rule", [["Ewuare, 1440 to 1473", 33, "#8a4a9e"], ["Eresoyen, 1735 to 1750", 15, "#c8761f"]], 40, ""), fact: "Ewuare ruled from 1440, to 1473 in one account and about 1480 in another. Eresoyen's golden age ran 1735 to 1750.", words: [["reign", "the time a ruler rules"]] },
        { say: "Benin's art had two golden ages. One was under Esigie, about 1550. The other under Eresoyen, 1735 to 1750.", svg: tpStrip("Years AD", 1300, 1800, [["Esigie's golden age", 1530, 1570, "#8a4a9e"], ["Eresoyen's golden age", 1735, 1750, "#c8761f"]], [["1550", 1550], ["1735", 1735]]), predict: P("Which came first?", ["Esigie's golden age", "Eresoyen's golden age", "They were the same"], 0, "About 1550 before 1735."), fact: "Two golden ages were under Esigie (about 1550) and Eresoyen (1735 to 1750).", words: [["golden age", "a time of great achievement"]] },
        { say: "Most Benin bronzes date to the fifteenth and sixteenth centuries. Some dramatic pieces are older, perhaps fourteenth century.", svg: tpCards("When made", [["Most pieces", "1400s and 1500s"], ["Some pieces", "1300s"]]), fact: "Some dramatic sculptures date to the 14th century and most to the 15th and 16th centuries.", words: [["century", "a hundred years"]] },
        { say: "Compare the walls. The inner wall was 11 km. Rural earthworks were far larger, with one estimate of 16,000 km in total.", svg: tpBars("Earthworks (km)", [["Inner wall", 11, "#c8761f"], ["Whole system, one estimate", 16000, "#8a4a9e"]], 18000, ""), fact: "Pearce's figure for the earthworks is 16,000 km.", words: [["estimate", "a careful guess"]] },
        { say: "Estimates differ between sources. A careful reader notices that.", svg: tpCards("Careful", [["Ewuare's years", "1473 or 1480"], ["Earthworks", "Estimate"]]), fact: "Ewuare's reign is given as 1440 to 1473 in one source and about 1440 to 1480 in another.", words: [["source", "where information comes from"]] }
      ], { engine: "explain", cfg: { title: "Compare Benin", hint: "Use the bars and strips.", cases: [
        { story: "How do the two golden ages compare?", slots: [
          SL("Esigie's golden age was about...", "1550", [["1750", "number-swap"], ["1055", "number-swap"]], "About 1550."),
          SL("Eresoyen ruled from...", "1735 to 1750", [["1537 to 1570", "number-swap"], ["1173 to 1175", "number-swap"]], "1735 to 1750."),
          SL("Eresoyen's period was about...", "15 years", [["150 years", "calc-slip"], ["1.5 years", "calc-slip"]], "1750 minus 1735."),
          SL("Esigie's came...", "earlier", [["later", "time-direction"], ["at the same time", "time-direction"]], "1550 is earlier.")] },
        { story: "How big were Benin's earthworks and how sure are the figures?", slots: [
          SL("The inner wall was...", "11 km", [["110 km", "number-swap"], ["1.1 km", "number-swap"]], "11 km."),
          SL("The wider system may have reached...", "16,000 km, as one estimate", [["16 km", "calc-slip"], ["160 km", "calc-slip"]], "Pearce's figure."),
          SL("Figures like this are...", "estimates", [["photographs", "overclaim"], ["exact", "overclaim"]], "Estimates."),
          SL("The inner wall's moat was...", "6 m deep", [["60 m deep", "number-swap"], ["6 cm deep", "number-swap"]], "6 m.")] }
      ] } }, [
        Q("When was Eresoyen's golden age?", "1735 to 1750", [["1537 to 1570", "number-swap"], ["1173 to 1175", "number-swap"]], "1735 to 1750.", "WIKI-BRONZES"),
        Q("Roughly when was Esigie's golden age?", "About 1550", [["About 1750", "number-swap"], ["About 1055", "number-swap"]], "1550.", "WIKI-BRONZES"),
        Q("When were most Benin bronzes made?", "The 15th and 16th centuries", [["The 20th century", "time-direction"], ["The 5th century", "time-direction"]], "1400s and 1500s.", "WIKI-BRONZES"),
        Q("How long did Eresoyen's golden age last?", "About 15 years", [["About 150 years", "calc-slip"], ["About 1.5 years", "calc-slip"]], "1735 to 1750.", "WIKI-BRONZES"),
        Q("How do sources describe Ewuare's reign end?", "As 1473 or about 1480", [["Exactly 1900", "number-swap"], ["Never ended", "false-certainty"]], "Sources differ.", "HISTMYS-WALLS"),
        Q("What is a century?", "A hundred years", [["Ten years", "calc-slip"], ["A thousand years", "calc-slip"]], "100 years.", "WIKI-BRONZES", true)
      ]),
      lv(7, "calculate", "benin-sums", [
        { say: "How long did the Kingdom of Benin last? 1897 minus 1180 is 717 years.", svg: tpBars("Years", [["1180 to 1897", 717, "#8a4a9e"]], 800, ""), predict: P("What is 1897 minus 1180?", ["717", "1,717", "617"], 0, "717 years."), fact: "The Oba monarchy dates to about 1180 and the capital fell in 1897.", words: [["subtract", "to take one number from another"]] },
        { say: "How long ago did Ewuare take power? 2026 minus 1440 is 586 years.", svg: tpBars("Years ago", [["Ewuare in 1440", 586, "#c8761f"]], 650, ""), predict: P("What is 2026 minus 1440?", ["586", "1,586", "486"], 0, "586 years."), fact: "Ewuare came to power in 1440.", words: [["ago", "in the past"]] },
        { say: "From Ewuare in 1440 to the Portuguese in 1485 is 45 years.", svg: tpBars("Years", [["1440 to 1485", 45, "#2f8a7a"]], 55, ""), predict: P("What is 1485 minus 1440?", ["45", "55", "35"], 0, "45 years."), fact: "The Portuguese reached Benin around 1485.", words: [["contact", "first meeting"]] },
        { say: "Walking the inner wall once is 11 km. There and back is 22 km.", svg: tpBars("km", [["One way", 11, "#c8761f"], ["There and back", 22, "#2f8a7a"]], 25, ""), predict: P("11 km there and 11 km back is...", ["22 km", "11 km", "121 km"], 0, "11 plus 11."), fact: "The inner wall was about 11 km long.", words: [["double", "two times as much"]] },
        { say: "Germany agreed to return 1,130 bronzes. The first 20 came back in December 2022. That leaves 1,110 to come.", svg: tpBars("Bronzes", [["Agreed", 1130, "#8a4a9e"], ["Handed over first", 20, "#c8761f"], ["Left", 1110, "#2f8a7a"]], 1200, ""), fact: "Germany's July 2022 agreement covered 1,130 bronzes, and the first 20 were handed over on 20 December 2022.", words: [["agree", "to say yes together"]] }
      ], { engine: "predict", cfg: { title: "Benin sums", beats: [
        { say: "The monarchy began about 1180 and the capital fell in 1897.", svg: tpStrip("Years AD", 1100, 1950, [["Kingdom", 1180, 1897, "#8a4a9e"]], [["1180", 1180], ["1897", 1897]]), reveal: tpBars("Years", [["Length", 717, "#8a4a9e"]], 800, ""), predict: P("How many years?", ["717", "1,717", "81"], 0, "1897 minus 1180.") },
        { say: "Ewuare began in 1440.", svg: tpBars("Year", [["1440", 1440, "#8a8f98"]], 2100, ""), reveal: tpBars("Years ago", [["Years ago", 586, "#c8761f"]], 650, ""), predict: P("How many years ago?", ["586", "1,440", "486"], 0, "2026 minus 1440.") },
        { say: "The wall is 11 km long.", svg: tpBars("km", [["Wall", 11, "#c8761f"]], 25, ""), reveal: tpBars("km", [["Wall", 11, "#c8761f"], ["Return trip", 22, "#2f8a7a"]], 25, ""), predict: P("There and back?", ["22 km", "11 km", "33 km"], 0, "Double.") }
      ] } }, [
        Q("What is 1897 minus 1180?", "717", [["1,717", "calc-slip"], ["617", "calc-slip"]], "717.", "WIKI-BENIN"),
        Q("What is 2026 minus 1440?", "586", [["1,586", "calc-slip"], ["486", "calc-slip"]], "586.", "WIKI-BENIN"),
        Q("What is 1485 minus 1440?", "45", [["55", "calc-slip"], ["35", "calc-slip"]], "45.", "EBSCO-BENIN"),
        Q("What is 11 km plus 11 km?", "22 km", [["11 km", "calc-slip"], ["121 km", "calc-slip"]], "22.", "WIKI-BENIN"),
        Q("Germany agreed to return 1,130 bronzes. How many were left after the first 20?", "1,110", [["1,150", "calc-slip"], ["1,100", "calc-slip"]], "1,130 minus 20.", "WIKI-BRONZES"),
        Q("What is 1473 minus 1440?", "33", [["43", "calc-slip"], ["23", "calc-slip"]], "33 years.", "HISTMYS-WALLS", true)
      ]),
      lv(8, "interpret", "brass-and-ivory", [
        { say: "The Benin Bronzes are mostly made of brass, a mix of copper and zinc. They decorated the palace.", svg: bkPlaqueSVG("A brass plaque", 1), fact: "The Benin Bronzes are mostly brass of variable composition.", words: [["brass", "a metal mixed from copper and zinc"]] },
        { say: "Plaques are called ama in Edo. Hundreds of rectangular plaques hung in the palace.", svg: bkPlaqueSVG("Hundreds of plaques", 0), predict: P("What does the Edo word ama mean?", ["A plaque", "A gate", "A boat"], 0, "Ama means plaque."), fact: "Plaques are called ama in Edo.", words: [["plaque", "a flat panel with a picture"]] },
        { say: "Casters used the lost-wax method. They shaped a model in wax, covered it in clay, melted the wax out and poured in metal.", svg: tpChain(["Wax model", "Clay coat", "Melt the wax", "Pour in brass"]), predict: P("What is melted out in lost-wax casting?", ["The wax", "The brass", "The clay"], 0, "The wax is lost."), fact: "The bronzes were made by lost-wax casting.", words: [["mould", "a shape that gives form to metal"]] },
        { say: "The plaques show the Oba, the queen mother, dignitaries, battles and leopards. A 16th-century piece shows the Oba with Europeans.", svg: tpCards("What plaques show", [["Oba", "Ruler"], ["Battles", "Warriors"], ["Leopards", "Royal animal"]]), fact: "Subjects include dignitaries in ceremonial dress, battles, the oba and queen mother and leopards.", words: [["dignitary", "an important person"]] },
        { say: "Ivory was carved into masks, combs and armlets. The ivory mask is linked with Queen Idia.", svg: tpCards("Ivory", [["Mask", "Queen Idia"], ["Comb", "Carved"], ["Armlet", "Carved"]]), fact: "Carved ivory included boxes, combs, armlets and masks.", words: [["ivory", "the hard white material of tusks"]] }
      ], { engine: "sort", cfg: { title: "Brass or ivory?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Plaques and heads are cast in metal. Combs and masks can be carved from tusks.",
        bins: [{ id: "brass", label: "Cast in brass" }, { id: "ivory", label: "Carved from ivory" }],
        items: [{ id: "plaque", label: "A palace plaque", icon: "tablet", bin: "brass" }, { id: "head", label: "A portrait head", icon: "bone", bin: "brass" }, { id: "mask", label: "A carved mask", icon: "bone", bin: "ivory" }, { id: "comb", label: "A carved comb", icon: "bone", bin: "ivory" }, { id: "armlet", label: "A carved armlet", icon: "bone", bin: "ivory" }] } }, [
        Q("What are the Benin Bronzes mostly made of?", "Brass", [["Gold", "material-guess"], ["Wood", "material-guess"]], "Mostly brass.", "WIKI-BRONZES"),
        Q("What is a plaque called in Edo?", "Ama", [["Oba", "word-guess"], ["Edo", "word-guess"]], "Ama.", "WIKI-BRONZES"),
        Q("Which method made the bronzes?", "Lost-wax casting", [["Printing", "word-guess"], ["Weaving", "word-guess"]], "Lost wax.", "WIKI-BRONZES"),
        Q("What is melted away in lost-wax casting?", "The wax", [["The brass", "material-guess"], ["The clay mould", "material-guess"]], "The wax.", "WIKI-BRONZES"),
        Q("What do plaques show?", "The Oba, battles and leopards", [["Aeroplanes", "time-direction"], ["Pyramids", "time-direction"]], "Royal scenes.", "WIKI-BRONZES"),
        Q("Which queen is linked with the ivory mask?", "Queen Idia", [["Queen Victoria", "person-swap"], ["Queen Nefertiti", "person-swap"]], "Idia.", "WIKI-BENIN", true)
      ]),
      lv(9, "distinguish", "claims-about-bronzes", [
        { say: "Claim: the Benin Bronzes are made of bronze. Most are really brass, though the name stuck.", svg: tpCards("A name", [["Called", "Bronzes"], ["Mostly", "Brass"]]), fact: "The Benin Bronzes are mostly brass.", words: [["claim", "something said to be true"]] },
        { say: "Claim: Benin metalwork began after the Portuguese arrived in 1485. Some pieces date to the fourteenth century, so no.", svg: tpStrip("Years AD", 1200, 1700, [["Some bronzes", 1300, 1400, "#c8761f"], ["Most bronzes", 1400, 1600, "#8a4a9e"]], [["1485", 1485]]), predict: P("Did Benin metalwork start with the Portuguese?", ["No, some pieces are older", "Yes, exactly", "It never started"], 0, "Some date to the 14th century."), fact: "Some dramatic sculptures date to the 14th century, before the Portuguese in 1485.", words: [["older", "made earlier"]] },
        { say: "Claim: we know exactly how many pieces there are. In truth estimates differ. Nevadomsky says 3,000 to 5,000 in total.", svg: tpBars("Estimates", [["Lower, total", 3000, "#2f8a7a"], ["Upper, total", 5000, "#c8761f"]], 6000, ""), fact: "Nevadomsky estimates 3,000 to 5,000 pieces in total.", words: [["estimate", "a careful guess"]] },
        { say: "Another historian, Dan Hicks, estimates up to 10,000 objects were looted. Two experts, two numbers.", svg: tpBars("Looted, one estimate", [["Hicks, up to", 10000, "#8a4a9e"]], 12000, ""), predict: P("Do all experts give the same number?", ["No, estimates differ", "Yes, exactly 10,000", "Yes, exactly 5,000"], 0, "They differ."), fact: "Dan Hicks estimates up to 10,000 bronzes, ivories and other objects looted.", words: [["expert", "a person who knows a lot"]] },
        { say: "A careful reader asks: who says so, and how sure are they?", svg: tpChain(["Read the claim", "Find the source", "Check other sources", "Say how sure"]), fact: "Numbers for the objects are estimates.", words: [["source", "where information comes from"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Chidi says: The Benin Bronzes are made of pure bronze.", "Is Chidi right?", "No, they are mostly brass", [["Yes, only bronze", "overclaim"], ["Yes, only gold", "material-guess"]], "Mostly brass.", "WIKI-BRONZES"),
        CL("Ada says: Benin's metalwork only began after 1485.", "Is Ada right?", "No, some sculptures date to the 14th century", [["Yes, no earlier piece exists", "overclaim"], ["Yes, in 1897", "number-swap"]], "Older pieces.", "WIKI-BRONZES"),
        CL("Emeka says: Experts agree there are exactly 5,000 pieces.", "Is Emeka right?", "No, estimates range from 3,000 to 5,000 and up to 10,000 looted", [["Yes, exactly 5,000", "overclaim"], ["Yes, exactly 500", "number-swap"]], "Estimates differ.", "WIKI-BRONZES")
      ] } }, [
        Q("What are the Benin Bronzes mostly made of? (check the claim)", "Brass", [["Pure gold", "material-guess"], ["Clay", "material-guess"]], "Mostly brass.", "WIKI-BRONZES"),
        Q("Which century do some dramatic sculptures date from?", "The 14th century", [["The 18th century", "time-direction"], ["The 20th century", "time-direction"]], "1300s.", "WIKI-BRONZES"),
        Q("What does Nevadomsky estimate?", "3,000 to 5,000 pieces in total", [["Exactly 30 pieces", "number-swap"], ["Over 3 million pieces", "number-swap"]], "3,000 to 5,000.", "WIKI-BRONZES"),
        Q("What does Dan Hicks estimate was looted?", "Up to 10,000 objects", [["Up to 10 objects", "number-swap"], ["No objects", "overclaim"]], "Up to 10,000.", "WIKI-BRONZES"),
        Q("Do experts give one exact number?", "No, estimates differ", [["Yes, always", "overclaim"], ["Yes, in a book", "overclaim"]], "Estimates differ.", "WIKI-BRONZES"),
        Q("What should a careful reader ask about a claim?", "Who says so and how sure they are", [["Whether it sounds exciting", "overclaim"], ["Whether it is short", "overclaim"]], "Check the source.", "WIKI-BRONZES", true)
      ]),
      lv(10, "imagine", "a-visitor-in-edo", [
        { say: "Imagine a Portuguese traveller arriving at Edo about 1485. He reaches the great earth wall.", svg: bkCitySVG("Arriving at Edo", 0), fact: "The Portuguese came into contact with the kingdom in 1485.", words: [["traveller", "a person on a journey"]] },
        { say: "At a gate he pays a toll and is questioned. Visitors were examined carefully.", svg: bkCitySVG("A gate and a toll", 1), predict: P("What happened at the gates?", ["Visitors paid a toll and were checked", "Nobody was checked", "A feast was held"], 0, "Entry was controlled."), fact: "Travellers paid a toll, and visitors were subject to scrutiny.", words: [["scrutiny", "careful checking"]] },
        { say: "Inside he sees the palace where casters and carvers work.", svg: bkPlaqueSVG("In the palace", 0), fact: "A guild of casters was based at the palace.", words: [["palace", "the home of a ruler"]] },
        { say: "He trades. The Portuguese brought brass manillas and guns. Benin sold ivory, pepper and palm oil.", svg: tpCards("Trade", [["Benin sold", "Ivory, pepper, palm oil"], ["Benin received", "Manillas, guns"]]), predict: P("What did Benin sell?", ["Ivory, pepper and palm oil", "Computers", "Coal"], 0, "Ivory, pepper and palm oil."), fact: "Ivory, pepper and palm oil were traded for manillas and guns.", words: [["manilla", "a metal bracelet used as money"]] },
        { say: "He writes home about a wealthy, orderly city. His account becomes one of our sources.", svg: tpChain(["Arrives", "Pays a toll", "Sees the palace", "Writes it down"]), fact: "The Portuguese described the kingdom's wealth and orderly administration.", words: [["account", "a written description"]] }
      ], { engine: "explain", cfg: { title: "A visitor in Edo", hint: "Use what the sources say.", cases: [
        { story: "What might a Portuguese traveller have done in Edo in 1485?", slots: [
          SL("He first reached a...", "great earth wall", [["glass dome", "material-guess"], ["harbour crane", "time-direction"]], "The wall."),
          SL("At the gate he paid a...", "toll", [["prize", "word-guess"], ["ticket to a film", "time-direction"]], "A toll."),
          SL("He saw craftsmen in the...", "palace", [["desert", "place-swap"], ["boat yard", "place-swap"]], "The palace."),
          SL("He wrote a...", "description for others", [["film", "time-direction"], ["phone message", "time-direction"]], "An account.")] },
        { story: "What was traded in Edo?", slots: [
          SL("Benin sold...", "ivory and pepper", [["trains", "time-direction"], ["glass towers", "time-direction"]], "Ivory and pepper."),
          SL("Benin sold also...", "palm oil", [["petrol", "time-direction"], ["plastic", "time-direction"]], "Palm oil."),
          SL("Benin received...", "manillas and guns", [["laptops", "time-direction"], ["cars", "time-direction"]], "Manillas and guns."),
          SL("Brass for the bronzes came from...", "manillas", [["rain", "material-guess"], ["wheat", "material-guess"]], "Rhineland manillas.")] }
      ] } }, [
        Q("What did travellers pay at the gates?", "A toll", [["A prize", "word-guess"], ["A rent", "word-guess"]], "A toll.", "AHS-MOAT"),
        Q("What did visitors face at the gates?", "Careful checking", [["A party", "false-certainty"], ["No checks", "false-certainty"]], "Scrutiny.", "AHS-MOAT"),
        Q("What did Benin sell to the Portuguese?", "Ivory, pepper and palm oil", [["Coal", "time-direction"], ["Cars", "time-direction"]], "Ivory, pepper, palm oil.", "WIKI-BENIN"),
        Q("What did Benin receive?", "Manillas and guns", [["Phones", "time-direction"], ["Trains", "time-direction"]], "Manillas and guns.", "WIKI-BENIN"),
        Q("What did the Portuguese say about Benin?", "That it was wealthy and orderly", [["That it did not exist", "false-certainty"], ["That it was empty", "false-certainty"]], "They described wealth.", "EBSCO-BENIN"),
        Q("What is a manilla?", "A metal bracelet used as money", [["A kind of fish", "word-guess"], ["A type of gate", "word-guess"]], "Metal bracelet.", "WIKI-BENIN", true)
      ]),
      lv(11, "connect", "contact-and-trade", [
        { say: "João Afonso de Aveiro led a Portuguese expedition to Benin around 1485.", svg: tpChain(["Portugal", "Sail down the coast", "About 1485: Benin"]), fact: "João Afonso de Aveiro's expedition arrived around 1485.", words: [["expedition", "a journey with a purpose"]] },
        { say: "The name Benin came from a Portuguese way of saying Bini, the people's name.", svg: tpCards("A name", [["Bini", "The people"], ["Benin", "Portuguese version"]]), predict: P("Where did the word Benin come from?", ["A Portuguese version of Bini", "A Roman word", "A Viking word"], 0, "A corruption of Bini."), fact: "The name Benin came from a Portuguese corruption of Bini.", words: [["corruption", "a changed form of a word"]] },
        { say: "Trade grew. Ivory, pepper and palm oil went out. Manillas and guns came in.", svg: tpCards("Trade", [["Out", "Ivory, pepper, palm oil"], ["In", "Manillas, guns"]]), fact: "Ivory, pepper and palm oil were traded for manillas and guns.", words: [["export", "to send goods out"]] },
        { say: "People were also taken and sold as slaves. This was part of the trade, and it was cruel.", svg: tpChain(["Trade begins", "Slaves also traded", "Palm oil later main export"]), fact: "Slaves were also traded, and palm oil later became the main export.", words: [["slavery", "owning people against their will"]] },
        { say: "Brass from European manillas helped feed the casters' work.", svg: bkPlaqueSVG("Brass for plaques", 1), predict: P("Where did much brass come from?", ["Manillas from Europe", "Local snow", "The Moon"], 0, "Rhineland manillas."), fact: "Brass came from Rhineland manillas.", words: [["metal", "a hard shiny material"]] }
      ], { engine: "predict", cfg: { title: "Contact and trade", beats: [
        { say: "Ships arrive from Portugal.", svg: tpChain(["Portugal", "?"]), reveal: tpChain(["Portugal", "Sail to Benin", "About 1485"]), predict: P("About when?", ["1485", "485", "1985"], 0, "About 1485.") },
        { say: "Benin's goods go out.", svg: tpCards("Out", [["?", "?"]]), reveal: tpCards("Out", [["Ivory", "Tusks"], ["Pepper", "Spice"], ["Palm oil", "Later the main export"]]), predict: P("What later became the main export?", ["Palm oil", "Coal", "Wheat"], 0, "Palm oil.") },
        { say: "Metal comes in.", svg: tpCards("In", [["?", "?"]]), reveal: tpCards("In", [["Manillas", "Brass for casting"]]), predict: P("What metal came in?", ["Brass manillas", "Gold coins only", "Iron trains"], 0, "Manillas.") }
      ] } }, [
        Q("Who led the Portuguese expedition around 1485?", "João Afonso de Aveiro", [["Harun al-Rashid", "person-swap"], ["Hulegu", "person-swap"]], "Aveiro.", "WIKI-BENIN"),
        Q("Where did the name Benin come from?", "A Portuguese version of Bini", [["A Roman name", "time-direction"], ["A Viking name", "time-direction"]], "Bini.", "WIKI-BENIN"),
        Q("What did Benin export?", "Ivory, pepper and palm oil", [["Coal and cars", "time-direction"], ["Phones", "time-direction"]], "Ivory, pepper, palm oil.", "WIKI-BENIN"),
        Q("What later became the main export?", "Palm oil", [["Ivory", "false-certainty"], ["Pepper", "false-certainty"]], "Palm oil.", "WIKI-BENIN"),
        Q("Where did brass for the casters come from?", "Manillas", [["Local rain", "material-guess"], ["Wheat fields", "material-guess"]], "Manillas.", "WIKI-BENIN"),
        Q("What does export mean?", "To send goods out to sell", [["To build a wall", "word-guess"], ["To dig a moat", "word-guess"]], "Sell abroad.", "WIKI-BENIN", true)
      ]),
      lv(12, "synthesise", "what-we-know", [
        { say: "In January 1897 a British party led by James Robert Phillips was attacked near Benin. All but two of its eight British members were killed.", svg: tpStrip("Years AD", 1100, 2030, [["Kingdom", 1180, 1897, "#8a4a9e"]], [["1897", 1897]]), fact: "In 1897 the British delegation led by James Robert Phillips was attacked, and all but two of its eight British members were killed.", words: [["delegation", "a group sent to represent others"]] },
        { say: "A British force of 1,200 men under Sir Harry Rawson then captured Benin City. A fire burned the palace.", svg: tpBars("Force", [["British soldiers", 1200, "#c8432f"]], 1400, ""), predict: P("How big was the British force?", ["About 1,200 men", "About 12 men", "About 12,000 men"], 0, "1,200 men."), fact: "A 1,200-man force under Sir Harry Rawson captured Benin City, and a fire burned the palace.", words: [["captured", "taken by force"]] },
        { say: "Objects were taken from the palace. Many were sold. By 1988 about 2,400 pieces were in Europe and America, and perhaps 50 were in Nigeria.", svg: tpBars("Pieces by 1988", [["In Europe and America", 2400, "#8a4a9e"], ["In Nigeria", 50, "#2f8a7a"]], 2800, ""), fact: "By 1988 about 2,400 pieces were in European and American collections and perhaps 50 remained in Nigeria.", words: [["looted", "taken by force or theft"]] },
        { say: "Today some objects are being returned. Germany agreed in 2022 to return 1,130 bronzes. The Netherlands returned 119 in June 2025.", svg: tpCards("Returns", [["Germany 2022", "1,130 agreed"], ["Netherlands 2025", "119 returned"]]), predict: P("How many did the Netherlands return in 2025?", ["119", "1,130", "29"], 0, "119 bronzes."), fact: "The Netherlands returned 119 bronzes on 19 June 2025.", words: [["return", "to give back"]] },
        { say: "So the history has records and estimates. Dates are recorded. Exact numbers and the right way forward are matters people still discuss.", svg: tpChain(["Recorded events", "Estimated numbers", "Returns under way", "Still discussed"]), fact: "The Horniman Museum was the first UK museum to return bronzes, in November 2022.", words: [["restitution", "giving back what was taken"]] }
      ], { engine: "sort", cfg: { title: "Recorded or estimated?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Events with dates are recorded. Counts of objects are estimates.",
        bins: [{ id: "rec", label: "Recorded event" }, { id: "est", label: "Estimate" }],
        items: [{ id: "e1897", label: "British capture Benin City in 1897", icon: "paper", bin: "rec" }, { id: "g2022", label: "Germany's 2022 agreement", icon: "paper", bin: "rec" }, { id: "n2025", label: "119 returned in June 2025", icon: "paper", bin: "rec" }, { id: "total", label: "3,000 to 5,000 pieces in total", icon: "ruler", bin: "est" }, { id: "hicks", label: "Up to 10,000 objects looted", icon: "ruler", bin: "est" }] } }, [
        Q("Who led the British party attacked in 1897?", "James Robert Phillips", [["Graham Connah", "person-swap"], ["Ewuare", "person-swap"]], "Phillips.", "WIKI-BENIN"),
        Q("How big was the force that captured Benin City?", "About 1,200 men", [["About 12 men", "number-swap"], ["About 12,000 men", "number-swap"]], "1,200.", "WIKI-BENIN"),
        Q("About how many pieces were in Europe and America by 1988?", "About 2,400", [["About 24", "number-swap"], ["About 24,000", "number-swap"]], "2,400.", "WIKI-BRONZES"),
        Q("Which UK museum was first to return bronzes?", "The Horniman Museum", [["The Louvre", "place-swap"], ["The Smithsonian", "place-swap"]], "Horniman.", "WIKI-BRONZES"),
        Q("When did Germany hand over its first 20 bronzes?", "20 December 2022", [["20 December 1922", "number-swap"], ["20 June 2025", "number-swap"]], "20 Dec 2022.", "WIKI-BRONZES"),
        Q("Which of these is an estimate?", "Up to 10,000 objects looted", [["Capture in 1897", "false-certainty"], ["Ewuare's rule from 1440", "false-certainty"]], "Counts are estimates.", "WIKI-BRONZES", true)
      ])
    ]
  });
})();
