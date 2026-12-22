// The Vikings, Jorvik about AD 900. 12 levels. Prefix vk.

function vkShipSVG(cap, n) {
  let s = tpBg(cap, "#dfe9ee", "#a9c3d6");
  s += '<path d="M0 150Q100 138 200 150T400 148V210H0Z" fill="#5f9bc4" opacity=".8"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><path d="M44 120Q200 176 356 120L340 104Q200 148 60 104Z" fill="#9c6a34" stroke="' + INK + '" stroke-width="3"/><path d="M60 112Q200 156 340 112" fill="none" stroke="' + INK + '" stroke-width="1.6"/><path d="M44 120Q26 100 34 70" fill="none" stroke="' + INK + '" stroke-width="4"/><path d="M356 120Q372 98 366 74" fill="none" stroke="' + INK + '" stroke-width="3.4"/></g>';
  if (n >= 1) { s += '<g data-seq="1/3" data-rise="6" data-ms="520">'; for (let i = 0; i < 7; i++) s += '<circle cx="' + (92 + i * 36) + '" cy="116" r="9" fill="' + (i % 2 ? "#c8432f" : "#f0b429") + '" stroke="' + INK + '" stroke-width="2"/>'; s += "</g>"; }
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="520"><rect x="198" y="40" width="5" height="76" fill="#6b4a22" stroke="' + INK + '" stroke-width="1.4"/><path d="M203 44L282 62L203 104Z" fill="#efe4c6" stroke="' + INK + '" stroke-width="2.4"/><path d="M203 50L282 62M203 66L270 66" stroke="#c8432f" stroke-width="3"/></g>';
  return s + kCap(cap);
}

function vkTownSVG(cap, n) {
  let s = tpBg(cap, "#e0e8ea", "#b5c88a");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560">' + [0, 1, 2].map(function (i) { const x = 30 + i * 112; return '<rect x="' + x + '" y="110" width="84" height="48" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + (x - 8) + ' 112L' + (x + 42) + ' 70L' + (x + 92) + ' 112Z" fill="#b8a05a" stroke="' + INK + '" stroke-width="2.4"/><rect x="' + (x + 32) + '" y="130" width="20" height="28" fill="#6b4a22" stroke="' + INK + '" stroke-width="1.8"/>'; }).join("") + "</g>";
  s += '<g data-seq="1/3" data-rise="6" data-ms="520"><path d="M0 168Q200 156 400 168V210H0Z" fill="#8a6a3a" opacity=".7"/></g>';
  if (n >= 1) s += '<g data-seq="2/3" data-rise="6" data-ms="520"><rect x="130" y="176" width="140" height="22" rx="4" fill="#7a5a2c" stroke="' + INK + '" stroke-width="1.8"/><text class="svgt" x="200" y="192" text-anchor="middle" style="font-size:11px;fill:#fff">Wet clay keeps the wood</text></g>';
  return s + kCap(cap);
}

(function () {
  const vkMap = { sky: "#e6eef2", land: "#b9d489", sea: "M0 130Q100 118 200 140T400 128V210H0Z" };
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: the Viking and Anglo-Saxon struggle for the Kingdom of England to the time of Edward the Confessor is a statutory unit (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "WIKI-VIKAGE", text: "Wikipedia, Viking Age (secondary): the Lindisfarne raid of 8 June 793 is called the beginning; the lead gives about 800 to 1050 and 1066 is often taken as the end, because of Stamford Bridge; the army that arrived in East Anglia after the winter of 864 captured York, and the Jorvik kingdom dates from 866, with Northumbria a Danelaw kingdom in 867; Cnut won England in 1016; Harald Hardrada of Norway died at Stamford Bridge in 1066, where Harold Godwinson defeated the invasion; clinker-built longships suited deep and shallow water and let raiders and traders reach far up rivers, and knarr ships were used for trade; trade routes included the Dnieper and Volga routes, Varangians reached Constantinople, and Hedeby was a major trade centre until about 1050 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Viking_Age" },
    { id: "WIKI-JORVIK", text: "Wikipedia, Jorvik Viking Centre (secondary): York Archaeological Trust excavated Coppergate from 1976 to 1981; the finds were well-preserved timber buildings of Viking Jorvik with workshops, fences, animal pens, privies, pits and wells; over 40,000 objects were recovered; wood, leather, textiles and plant and animal remains from around 900 AD survived in oxygen-deprived wet clay; the centre opened in April 1984; its name comes from Jorvik, the Old Norse name for York; visitors reached 20 million by October 2022 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Jorvik_Viking_Centre" },
    { id: "WIKI-LANSE", text: "Wikipedia, L'Anse aux Meadows (secondary): at the northern tip of Newfoundland, Canada; Helge and Anne Stine Ingstad excavated from 1961 to 1968; radiocarbon gives 990 to 1050 and a 2021 study using tree rings pinpointed 1021; eight buildings of sod over a wooden frame; over 800 Norse objects including a bronze pin, a bone needle and evidence of iron smelting; a World Heritage Site since 1978; whether it is the sagas' Vinland is disputed; how long it was occupied is not settled, with suggestions from about 20 years to up to a century, or a temporary boat repair base (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/L%27Anse_aux_Meadows" },
    { id: "WIKI-ALFRED", text: "Wikipedia, Alfred the Great (secondary): won a decisive victory at Edington in 878; Guthrum was baptised and a treaty divided Mercia; thirty-three burhs about 30 km apart formed a network of fortified towns (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Alfred_the_Great" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }

  defTopic({
    id: "his-vikings", subject: "social", year: 4, strand: "Vikings and England", title: "The Vikings", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "place-and-time", [
        { say: "You are in York, in the north of England, about AD 900. The Vikings call this town Jorvik.", svg: tpPlaces("Vikings and York", [["Scandinavia", 250, 30, "l", "#2f5fd0"], ["Lindisfarne", 175, 66, "l", "#c8432f"], ["Jorvik (York)", 190, 100, "l", "#17856b"], ["Newfoundland", 20, 40, "r", "#8a4a9e"]], vkMap), fact: "Jorvik is the Old Norse name for York.", words: [["Viking", "a Norse sea raider, trader and settler"]] },
        { say: "The Viking Age starts with the raid on Lindisfarne on 8 June 793. It is often said to end in 1066.", svg: tpStrip("Years AD", 700, 1150, [["Viking Age", 793, 1066, "#2f5fd0"]], [["793", 793], ["1066", 1066]]), predict: P("When was the Lindisfarne raid?", ["793", "1066", "1793"], 0, "8 June 793."), fact: "The Lindisfarne raid of 8 June 793 is called the beginning of the Viking Age.", words: [["raid", "a sudden attack"]] },
        { say: "Find the Vikings on the ribbon. They come after the Anglo-Saxon kings and Baghdad, and before the Aztecs.", draw: function (el) { return drawRibbon(el, { from: 500, to: 1600, ids: ["suttonhoo", "baghdad", "lindisfarne", "chichen", "benin"], focus: "lindisfarne" }); }, fact: "Lindisfarne was raided in 793.", words: [["ribbon", "a long strip of time"]] },
        { say: "Vikings were not only raiders. They were traders and settlers too.", svg: tpCards("Three jobs", [["Raiders", "Attacked"], ["Traders", "Bought and sold"], ["Settlers", "Made homes"]]), fact: "Longships let raiders and traders reach far up rivers.", words: [["settler", "a person who makes a home in a new place"]] },
        { say: "In 866 the Viking army held York, and the Jorvik kingdom began. In 867 Northumbria became a Danelaw kingdom.", svg: tpChain(["793: Lindisfarne", "866: Jorvik kingdom", "867: Danelaw", "1066: Stamford Bridge"]), fact: "The Jorvik kingdom dates from 866, and Northumbria became a Danelaw kingdom in 867.", words: [["kingdom", "a country ruled by a king"]] }
      ], { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the map and the strip.", cases: [
        { story: "When did the Viking Age run?", slots: [
          SL("It began with a raid on...", "Lindisfarne", [["York", "place-swap"], ["London", "place-swap"]], "793."),
          SL("The raid was in...", "793", [["937", "number-swap"], ["1793", "number-swap"]], "AD 793."),
          SL("The age is often said to end in...", "1066", [["1606", "number-swap"], ["666", "number-swap"]], "Stamford Bridge."),
          SL("That is about...", "270 years", [["27 years", "calc-slip"], ["2,700 years", "calc-slip"]], "1066 minus 793.")] },
        { story: "Where was Jorvik?", slots: [
          SL("Jorvik is the Viking name for...", "York", [["London", "place-swap"], ["Canterbury", "place-swap"]], "York."),
          SL("York is in the north of...", "England", [["Norway", "place-swap"], ["Iceland", "place-swap"]], "England."),
          SL("Jorvik became a...", "kingdom", [["pyramid", "word-guess"], ["volcano", "word-guess"]], "From 866."),
          SL("The Danes held land called the...", "Danelaw", [["Heptarchy", "word-guess"], ["Domesday", "word-guess"]], "The Danelaw.")] }
      ] } }, [
        Q("What raid is said to begin the Viking Age?", "Lindisfarne in 793", [["Hastings in 1066", "time-direction"], ["London in 1666", "time-direction"]], "793.", "WIKI-VIKAGE"),
        Q("What is the Old Norse name for York?", "Jorvik", [["Lindisfarne", "place-swap"], ["Hedeby", "place-swap"]], "Jorvik.", "WIKI-JORVIK"),
        Q("When is the Viking Age often said to end?", "1066", [["1606", "number-swap"], ["666", "number-swap"]], "1066.", "WIKI-VIKAGE"),
        Q("When did the Jorvik kingdom begin?", "866", [["668", "number-swap"], ["1866", "number-swap"]], "866.", "WIKI-VIKAGE"),
        Q("Which land was Danish-held?", "The Danelaw", [["The Heptarchy", "word-guess"], ["Wessex alone", "word-guess"]], "Danelaw.", "WIKI-VIKAGE"),
        Q("Were Vikings only raiders?", "No, they were also traders and settlers", [["Yes, only raiders", "overclaim"], ["Yes, only farmers", "overclaim"]], "Raiders and traders.", "WIKI-VIKAGE")
      ]),
      lv(2, "observe", "the-longship", [
        { say: "Look at a longship. It is long and narrow, with a high curved front.", svg: vkShipSVG("A longship", 0), fact: "Longships were clinker-built, with overlapping planks.", words: [["clinker-built", "made of overlapping planks"]] },
        { say: "Shields hang along the side. The ship also carries a sail.", svg: vkShipSVG("Shields and sail", 2), predict: P("How were the planks fixed?", ["They overlapped, which is clinker-built", "They were glued flat", "They were carved from one tree"], 0, "Clinker-built means overlapping planks."), fact: "Clinker-built longships suited deep and shallow water.", words: [["plank", "a long flat piece of wood"]] },
        { say: "Because it floated in shallow water, a longship could go far up rivers.", svg: tpCards("Why it mattered", [["Deep sea", "Sails across"], ["Shallow river", "Goes upstream"]]), fact: "Longships let raiders and traders reach far up rivers.", words: [["shallow", "not deep"]] },
        { say: "Traders also used a wider ship called a knarr to carry goods.", svg: tpCards("Two ships", [["Longship", "Raiders and traders"], ["Knarr", "Carried goods"]]), predict: P("Which ship carried goods?", ["The knarr", "The longship only", "A steam train"], 0, "Knarr ships were used for trade."), fact: "Knarr ships were used for trade.", words: [["cargo", "goods carried by a ship"]] },
        { say: "Ships opened long routes. One ran along the Dnieper river to the Black Sea and Constantinople.", svg: tpChain(["Baltic", "Dnieper river", "Black Sea", "Constantinople"]), fact: "Varangians reached Constantinople by way of the Black Sea.", words: [["route", "a way from one place to another"]] }
      ], { engine: "sort", cfg: { title: "Raid or trade?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think of what each event was for.",
        bins: [{ id: "raid", label: "Raiding" }, { id: "trade", label: "Trading" }],
        items: [{ id: "lind", label: "Attack on Lindisfarne, 793", icon: "waves", bin: "raid" }, { id: "army", label: "The army that took York", icon: "block", bin: "raid" }, { id: "hedeby", label: "Hedeby, a trade centre", icon: "home", bin: "trade" }, { id: "dnieper", label: "The Dnieper river route", icon: "waves", bin: "trade" }, { id: "knarr", label: "A knarr full of goods", icon: "home", bin: "trade" }] } }, [
        Q("What does clinker-built mean?", "Made of overlapping planks", [["Made from one trunk", "word-guess"], ["Made from stone", "word-guess"]], "Overlapping planks.", "WIKI-VIKAGE"),
        Q("Why could longships go far up rivers?", "They worked in shallow water", [["They had wheels", "false-certainty"], ["They flew", "false-certainty"]], "Shallow.", "WIKI-VIKAGE"),
        Q("Which ship carried goods for trade?", "The knarr", [["The galley", "word-guess"], ["The submarine", "word-guess"]], "Knarr.", "WIKI-VIKAGE"),
        Q("Where did Varangians reach?", "Constantinople", [["Lisbon", "place-swap"], ["Dublin only", "place-swap"]], "By the Black Sea.", "WIKI-VIKAGE"),
        Q("Which was a major trade centre until about 1050?", "Hedeby", [["Lindisfarne", "place-swap"], ["York", "place-swap"]], "Hedeby.", "WIKI-VIKAGE"),
        Q("What is a plank?", "A long flat piece of wood", [["A kind of sail", "word-guess"], ["A coin", "word-guess"]], "Wood.", "WIKI-VIKAGE", true)
      ]),
      lv(3, "infer", "how-they-reached", [
        { say: "How did Vikings travel so far? The ship is the key.", svg: vkShipSVG("The key to travel", 2), fact: "Longships suited deep and shallow water.", words: [["travel", "to go from place to place"]] },
        { say: "On the sea, a sail and oars drove the ship. In a river, the shallow hull let it go on upstream.", svg: tpChain(["Sail across the sea", "Enter a river", "Row upstream"]), predict: P("Why could they go upstream?", ["The ship worked in shallow water", "The river was dry", "They carried it"], 0, "Shallow water."), fact: "Longships let raiders reach far up rivers.", words: [["upstream", "against the flow of a river"]] },
        { say: "So raiders could strike inland and leave fast. Lindisfarne is an island church on the coast.", svg: tpCards("A raid", [["Lindisfarne", "8 June 793"], ["Called", "The start of the age"]]), fact: "The Lindisfarne raid of 8 June 793 is called the beginning of the Viking Age.", words: [["inland", "away from the coast"]] },
        { say: "Later a whole army came. After the winter of 864 it landed in East Anglia and then marched on York.", svg: tpChain(["864: winter in Thanet", "865: East Anglia", "866: York"]), predict: P("Which city did the army capture?", ["York", "Rome", "Cairo"], 0, "York."), fact: "The army captured York after crossing England.", words: [["army", "a large group of fighters"]] },
        { say: "So ships, speed and the shallow hull explain how raids reached far. The sources do not tell us every reason.", svg: tpChain(["Ship design", "Far reach", "Raids and armies", "Settlement"]), fact: "Northumbria became a Danelaw kingdom in 867.", words: [["reason", "why something happens"]] }
      ], { engine: "predict", cfg: { title: "How did they reach so far?", beats: [
        { say: "A longship reaches the coast.", svg: vkShipSVG("At the coast", 0), reveal: vkShipSVG("Shields and sail", 2), predict: P("What sort of ship could cross seas and rivers?", ["A longship", "A steam ship", "A canoe made of ice"], 0, "A longship.") },
        { say: "The ship goes into a river.", svg: tpChain(["Sea", "?"]), reveal: tpChain(["Sea", "River", "Far inland"]), predict: P("Why can it enter a river?", ["It floats in shallow water", "It has wheels", "It is tiny"], 0, "Shallow hull.") },
        { say: "An army lands in East Anglia.", svg: tpChain(["865", "?"]), reveal: tpChain(["865: East Anglia", "866: York"]), predict: P("What did the army capture?", ["York", "Paris", "Athens"], 0, "York.") }
      ] } }, [
        Q("Why could longships reach far up rivers?", "They worked in shallow water", [["They had wheels", "false-certainty"], ["They were huge", "false-certainty"]], "Shallow.", "WIKI-VIKAGE"),
        Q("What does inland mean?", "Away from the coast", [["Under water", "word-guess"], ["On a ship", "word-guess"]], "Away from the coast.", "WIKI-VIKAGE"),
        Q("Which island church was raided in 793?", "Lindisfarne", [["Canterbury", "place-swap"], ["Hedeby", "place-swap"]], "Lindisfarne.", "WIKI-VIKAGE"),
        Q("Where did the army land after the winter of 864?", "East Anglia", [["Wessex", "place-swap"], ["Rome", "place-swap"]], "East Anglia.", "WIKI-VIKAGE"),
        Q("What did the army capture?", "York", [["Paris", "place-swap"], ["Athens", "place-swap"]], "York.", "WIKI-VIKAGE"),
        Q("What does upstream mean?", "Against the flow of a river", [["With the flow of a river", "word-guess"], ["Under a river", "word-guess"]], "Against the flow.", "WIKI-VIKAGE", true)
      ]),
      lv(4, "evidence", "digging-jorvik", [
        { say: "How do we know about Viking York? Archaeologists dug in Coppergate from 1976 to 1981.", svg: tpCards("The dig", [["Where", "Coppergate, York"], ["When", "1976 to 1981"]]), fact: "York Archaeological Trust excavated Coppergate from 1976 to 1981.", words: [["archaeologist", "a person who studies the past from remains"]] },
        { say: "They found timber buildings with workshops, fences, animal pens, privies, pits and wells.", svg: vkTownSVG("Buildings in Jorvik", 0), predict: P("What did the dig find?", ["Timber buildings and workshops", "A pyramid", "A castle of glass"], 0, "Timber buildings."), fact: "Finds included timber buildings, workshops, fences, animal pens, privies, pits and wells.", words: [["privy", "an old word for a toilet"]] },
        { say: "Over 40,000 objects were recovered, such as pottery, metalwork and bones.", svg: tpBars("Objects found", [["Coppergate", 40000, "#c8761f"]], 45000, ""), fact: "Over 40,000 objects were recovered.", words: [["object", "a thing you can touch"]] },
        { say: "Wood, leather and cloth usually rot. In York they survived in oxygen-deprived wet clay.", svg: vkTownSVG("Wet clay keeps wood", 1), predict: P("Why did wood and leather survive?", ["Wet clay with no oxygen", "Dry sand", "Ice"], 0, "Oxygen-deprived wet clay."), fact: "Wood, leather, textiles and plant remains from around 900 AD survived in oxygen-deprived wet clay.", words: [["oxygen", "a gas in the air that makes things rot"]] },
        { say: "The Jorvik Viking Centre opened in April 1984 to show what was found.", svg: tpChain(["1976 to 1981: dig", "April 1984: Centre opens"]), fact: "The Jorvik Viking Centre opened in April 1984.", words: [["centre", "a place for a purpose"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Leo says: No Viking buildings have ever been found in York.", "Is Leo right?", "No, Coppergate had well-preserved timber buildings", [["Yes, none", "false-certainty"], ["Yes, only stone ones", "material-guess"]], "Coppergate.", "WIKI-JORVIK"),
        CL("Aya says: The Coppergate dig found only a few objects.", "Is Aya right?", "No, over 40,000 objects were recovered", [["Yes, only 4", "number-swap"], ["Yes, only 400,000", "number-swap"]], "Over 40,000.", "WIKI-JORVIK"),
        CL("Omar says: Wood survived because it was in dry sand.", "Is Omar right?", "No, it survived in oxygen-deprived wet clay", [["Yes, dry sand", "false-certainty"], ["Yes, ice", "false-certainty"]], "Wet clay.", "WIKI-JORVIK")
      ] } }, [
        Q("When did the Coppergate dig take place?", "1976 to 1981", [["1767 to 1818", "number-swap"], ["1066 to 1081", "number-swap"]], "1976 to 1981.", "WIKI-JORVIK"),
        Q("How many objects were recovered?", "Over 40,000", [["About 40", "number-swap"], ["Over 4,000,000", "number-swap"]], "Over 40,000.", "WIKI-JORVIK"),
        Q("What kept wood and leather from rotting?", "Oxygen-deprived wet clay", [["Dry sand", "false-certainty"], ["Snow", "false-certainty"]], "Wet clay.", "WIKI-JORVIK"),
        Q("When did the Jorvik Viking Centre open?", "April 1984", [["April 1948", "number-swap"], ["April 1066", "number-swap"]], "1984.", "WIKI-JORVIK"),
        Q("What did the dig find besides houses?", "Workshops, fences and wells", [["Rocket launchers", "time-direction"], ["Aeroplanes", "time-direction"]], "Workshops.", "WIKI-JORVIK"),
        Q("What does an archaeologist study?", "The past from remains", [["The weather", "word-guess"], ["Law courts", "word-guess"]], "Remains.", "WIKI-JORVIK", true)
      ]),
      lv(5, "explain", "join-it-up", [
        { say: "Join it up. Ships carried raiders and traders far, even up rivers.", svg: vkShipSVG("A longship", 2), fact: "Clinker-built longships suited deep and shallow water.", words: [["longship", "a long narrow Viking ship"]] },
        { say: "In 793 Lindisfarne was raided. In 865 an army landed in East Anglia.", svg: tpChain(["793: Lindisfarne", "865: East Anglia", "866: York"]), fact: "The Jorvik kingdom dates from 866.", words: [["kingdom", "a country ruled by a king"]] },
        { say: "York became Jorvik. The dig at Coppergate shows timber houses and workshops.", svg: vkTownSVG("Jorvik", 0), fact: "York Archaeological Trust excavated Coppergate from 1976 to 1981.", words: [["workshop", "a place for making things"]] },
        { say: "Northumbria became part of the Danelaw in 867. Alfred's later treaty set the Danelaw's limits.", svg: tpCards("Two parts", [["Danelaw", "Danish-held land"], ["Wessex", "Alfred's land"]]), predict: P("What was the Danelaw?", ["Danish-held territory", "A Roman road", "A kind of ship"], 0, "Danish-held territory."), fact: "The Danelaw is the Danish-held territory defined by the treaty between Alfred and Guthrum.", words: [["treaty", "a written agreement"]] },
        { say: "So ships, raids, settlement and a treaty shaped Viking England.", svg: tpChain(["Ships", "Raids", "Settlement", "Treaty"]), fact: "Alfred won a decisive victory at Edington in 878.", words: [["settlement", "a place where people live"]] }
      ], { engine: "explain", cfg: { title: "Join it up", hint: "Ships, raids, settlement and treaty.", cases: [
        { story: "How did the Vikings take York?", slots: [
          SL("They travelled by...", "longship", [["train", "time-direction"], ["balloon", "time-direction"]], "Longships."),
          SL("A great army landed in...", "East Anglia", [["Wessex", "place-swap"], ["Wales", "place-swap"]], "East Anglia."),
          SL("It took...", "York", [["Rome", "place-swap"], ["Cairo", "place-swap"]], "York."),
          SL("The kingdom began in...", "866", [["668", "number-swap"], ["1866", "number-swap"]], "866.")] },
        { story: "What happened after Alfred's victory?", slots: [
          SL("Alfred won at...", "Edington", [["Hastings", "place-swap"], ["Troy", "place-swap"]], "878."),
          SL("The Danish leader was...", "Guthrum", [["Cnut", "person-swap"], ["Hardrada", "person-swap"]], "Guthrum."),
          SL("Guthrum was baptised and a...", "treaty followed", [["feast ended", "false-certainty"], ["castle fell", "false-certainty"]], "A treaty."),
          SL("The Danish land was the...", "Danelaw", [["Heptarchy", "word-guess"], ["Domesday", "word-guess"]], "Danelaw.")] }
      ] } }, [
        Q("Which town became Jorvik?", "York", [["London", "place-swap"], ["Canterbury", "place-swap"]], "York.", "WIKI-JORVIK"),
        Q("Where did the army land in 865?", "East Anglia", [["Kent", "place-swap"], ["Wales", "place-swap"]], "East Anglia.", "WIKI-VIKAGE"),
        Q("Who won the decisive battle at Edington?", "Alfred", [["Cnut", "person-swap"], ["Harald Hardrada", "person-swap"]], "Alfred, 878.", "WIKI-ALFRED"),
        Q("Who was baptised after the surrender?", "Guthrum", [["Alfred", "person-swap"], ["Cnut", "person-swap"]], "Guthrum.", "WIKI-ALFRED"),
        Q("What was the Danelaw?", "Danish-held territory", [["A Roman road", "word-guess"], ["A type of ship", "word-guess"]], "Danish-held land.", "WIKI-VIKAGE"),
        Q("What did longships let raiders do?", "Reach far up rivers", [["Fly over land", "false-certainty"], ["Dive under the sea", "false-certainty"]], "Far up rivers.", "WIKI-VIKAGE", true)
      ]),
      lv(6, "compare", "vikings-in-numbers", [
        { say: "Compare. The Viking Age ran from 793 to 1066. Anglo-Saxon England ran from about 449 to 1066.", svg: tpStrip("Years AD", 400, 1100, [["Anglo-Saxon England", 449, 1066, "#8a4a9e"], ["Viking Age", 793, 1066, "#2f5fd0"]], [["449", 449], ["793", 793]]), fact: "The Viking Age is dated from 793 to about 1066.", words: [["overlap", "to cover part of the same time"]] },
        { say: "So the Viking Age is shorter. It lasted about 273 years, against about 617.", svg: tpBars("Years", [["Viking Age", 273, "#2f5fd0"], ["Anglo-Saxon England", 617, "#8a4a9e"]], 700, ""), predict: P("Which lasted longer?", ["Anglo-Saxon England", "The Viking Age", "They were equal"], 0, "617 against 273."), fact: "Anglo-Saxon settlement began about 449 and the Viking Age began in 793.", words: [["longer", "for more time"]] },
        { say: "Compare finds. Coppergate gave over 40,000 objects. L'Anse aux Meadows gave over 800 Norse objects.", svg: tpBars("Objects found", [["Coppergate, York", 40000, "#c8761f"], ["L'Anse aux Meadows", 800, "#8a4a9e"]], 45000, ""), fact: "Over 40,000 objects came from Coppergate and over 800 Norse objects from L'Anse aux Meadows.", words: [["site", "a place where something was found"]] },
        { say: "L'Anse aux Meadows had eight buildings of sod over a wooden frame. It sits in Newfoundland in Canada.", svg: tpBars("Buildings", [["L'Anse aux Meadows", 8, "#8a4a9e"]], 10, ""), predict: P("How many buildings at L'Anse aux Meadows?", ["Eight", "Eighty", "Two"], 0, "Eight."), fact: "L'Anse aux Meadows has eight buildings of sod over a wooden frame.", words: [["sod", "a block of earth with grass"]] },
        { say: "Visitors to the Jorvik Viking Centre reached 20 million by October 2022.", svg: tpBars("Visitors", [["By October 2022", 20000000, "#17856b"]], 22000000, ""), fact: "Visitors to the Jorvik Viking Centre reached 20 million by October 2022.", words: [["million", "one thousand thousand"]] }
      ], { engine: "explain", cfg: { title: "Compare the Vikings", hint: "Use the bars and strips.", cases: [
        { story: "How do the two ages compare?", slots: [
          SL("The Viking Age ran about...", "273 years", [["27 years", "calc-slip"], ["2,730 years", "calc-slip"]], "1066 minus 793."),
          SL("Anglo-Saxon England ran about...", "617 years", [["61 years", "calc-slip"], ["6,170 years", "calc-slip"]], "1066 minus 449."),
          SL("The longer one was...", "Anglo-Saxon England", [["The Viking Age", "time-direction"], ["Neither", "time-direction"]], "617 beats 273."),
          SL("The two...", "overlap", [["never met", "time-direction"], ["are the same", "time-direction"]], "They overlapped.")] },
        { story: "How do the two sites compare?", slots: [
          SL("Coppergate gave over...", "40,000 objects", [["40 objects", "number-swap"], ["400,000,000 objects", "number-swap"]], "Over 40,000."),
          SL("L'Anse aux Meadows gave over...", "800 objects", [["8 objects", "number-swap"], ["80,000 objects", "number-swap"]], "Over 800."),
          SL("L'Anse aux Meadows is in...", "Canada", [["Norway", "place-swap"], ["England", "place-swap"]], "Newfoundland."),
          SL("Coppergate is in...", "York, England", [["Newfoundland", "place-swap"], ["Iceland", "place-swap"]], "York.")] }
      ] } }, [
        Q("How long did the Viking Age last, 793 to 1066?", "About 273 years", [["About 27 years", "calc-slip"], ["About 2,730 years", "calc-slip"]], "273.", "WIKI-VIKAGE"),
        Q("How many objects came from Coppergate?", "Over 40,000", [["Over 40", "number-swap"], ["Over 4 million", "number-swap"]], "40,000.", "WIKI-JORVIK"),
        Q("How many Norse objects were found at L'Anse aux Meadows?", "Over 800", [["Over 8", "number-swap"], ["Over 80,000", "number-swap"]], "800.", "WIKI-LANSE"),
        Q("How many buildings did L'Anse aux Meadows have?", "Eight", [["Eighty", "number-swap"], ["Two", "number-swap"]], "Eight.", "WIKI-LANSE"),
        Q("What were the buildings made of?", "Sod over a wooden frame", [["Glass", "material-guess"], ["Stone blocks", "material-guess"]], "Sod.", "WIKI-LANSE"),
        Q("How many visitors had the Jorvik Viking Centre by October 2022?", "20 million", [["20 thousand", "calc-slip"], ["2 billion", "calc-slip"]], "20 million.", "WIKI-JORVIK", true)
      ]),
      lv(7, "calculate", "viking-sums", [
        { say: "How long ago was Lindisfarne? 2026 minus 793 is 1,233 years.", svg: tpBars("Years ago", [["793", 1233, "#2f5fd0"]], 1400, ""), predict: P("What is 2026 minus 793?", ["1,233", "2,819", "1,333"], 0, "1,233."), fact: "The Lindisfarne raid was on 8 June 793.", words: [["subtract", "to take one number from another"]] },
        { say: "How long from Lindisfarne to Stamford Bridge? 1066 minus 793 is 273 years.", svg: tpBars("Years", [["793 to 1066", 273, "#8a4a9e"]], 320, ""), predict: P("What is 1066 minus 793?", ["273", "373", "263"], 0, "273."), fact: "Stamford Bridge in 1066 is often taken as the end of the Viking Age.", words: [["period", "a length of time"]] },
        { say: "The Coppergate dig ran from 1976 to 1981. That is five years.", svg: tpBars("Years", [["1976 to 1981", 5, "#c8761f"]], 7, ""), predict: P("What is 1981 minus 1976?", ["5", "15", "50"], 0, "5."), fact: "The dig lasted from 1976 to 1981.", words: [["excavate", "to dig carefully"]] },
        { say: "The Centre opened in 1984. How long ago? 2026 minus 1984 is 42 years.", svg: tpBars("Years ago", [["Opened 1984", 42, "#17856b"]], 50, ""), predict: P("What is 2026 minus 1984?", ["42", "52", "32"], 0, "42."), fact: "The Jorvik Viking Centre opened in April 1984.", words: [["ago", "in the past"]] },
        { say: "Cnut won England in 1016. How many years after Lindisfarne? 1016 minus 793 is 223.", svg: tpBars("Years", [["793 to 1016", 223, "#2f5fd0"]], 260, ""), fact: "Cnut won England through conquest in 1016.", words: [["conquest", "taking a land by force"]] }
      ], { engine: "predict", cfg: { title: "Viking sums", beats: [
        { say: "Lindisfarne was 793.", svg: tpBars("Year", [["793", 793, "#8a8f98"]], 2100, ""), reveal: tpBars("Years ago", [["Years ago", 1233, "#2f5fd0"]], 2100, ""), predict: P("How many years ago?", ["1,233", "793", "2,819"], 0, "2026 minus 793.") },
        { say: "Stamford Bridge was 1066.", svg: tpStrip("Years AD", 750, 1100, [["Viking Age", 793, 1066, "#2f5fd0"]], [["793", 793], ["1066", 1066]]), reveal: tpBars("Years", [["Length", 273, "#2f5fd0"]], 320, ""), predict: P("How many years?", ["273", "373", "263"], 0, "1066 minus 793.") },
        { say: "The dig ran 1976 to 1981.", svg: tpBars("Year", [["1976", 1976, "#8a8f98"]], 2100, ""), reveal: tpBars("Years", [["Dig", 5, "#c8761f"]], 7, ""), predict: P("How many years?", ["5", "15", "50"], 0, "1981 minus 1976.") }
      ] } }, [
        Q("What is 2026 minus 793?", "1,233", [["2,819", "calc-slip"], ["1,333", "calc-slip"]], "1,233.", "WIKI-VIKAGE"),
        Q("What is 1066 minus 793?", "273", [["373", "calc-slip"], ["263", "calc-slip"]], "273.", "WIKI-VIKAGE"),
        Q("What is 1981 minus 1976?", "5", [["15", "calc-slip"], ["50", "calc-slip"]], "5.", "WIKI-JORVIK"),
        Q("What is 2026 minus 1984?", "42", [["52", "calc-slip"], ["32", "calc-slip"]], "42.", "WIKI-JORVIK"),
        Q("What is 1016 minus 793?", "223", [["233", "calc-slip"], ["213", "calc-slip"]], "223.", "WIKI-VIKAGE"),
        Q("What is 867 minus 866?", "1", [["10", "calc-slip"], ["100", "calc-slip"]], "1.", "WIKI-VIKAGE", true)
      ]),
      lv(8, "interpret", "two-sites", [
        { say: "Compare two Viking sites. Jorvik in York is a town. L'Anse aux Meadows in Newfoundland is a small camp.", svg: tpCards("Two sites", [["Jorvik", "A town in England"], ["L'Anse aux Meadows", "A camp in Canada"]]), fact: "L'Anse aux Meadows lies at the northern tip of Newfoundland, Canada.", words: [["camp", "a temporary place to stay"]] },
        { say: "At L'Anse aux Meadows there were eight buildings of sod over a wooden frame.", svg: tpBars("Buildings", [["L'Anse aux Meadows", 8, "#8a4a9e"]], 10, ""), fact: "Eight buildings of sod over a wooden frame were found.", words: [["frame", "a structure that holds something up"]] },
        { say: "Finds included a bronze pin, a bone needle and signs of iron smelting.", svg: tpCards("Finds", [["Bronze pin", "Fastening"], ["Bone needle", "Sewing"], ["Iron smelting", "Making iron"]]), predict: P("What did they find at L'Anse aux Meadows?", ["A bronze pin and a bone needle", "A castle", "A railway"], 0, "Norse objects."), fact: "Over 800 Norse objects were found, including a bronze pin and a bone needle.", words: [["smelting", "heating rock to get metal"]] },
        { say: "Helge and Anne Stine Ingstad dug there from 1961 to 1968.", svg: tpStrip("Years", 1955, 1975, [["Ingstad dig", 1961, 1968, "#c8761f"]], [["1961", 1961], ["1968", 1968]]), fact: "Helge and Anne Stine Ingstad excavated from 1961 to 1968.", words: [["excavation", "a careful dig"]] },
        { say: "Tree rings in 2021 gave a date of 1021. Radiocarbon alone gives 990 to 1050.", svg: tpStrip("Years AD", 960, 1080, [["Radiocarbon range", 990, 1050, "#8a4a9e"]], [["1021", 1021]]), fact: "A 2021 study using tree rings pinpointed 1021.", words: [["tree ring", "a layer of growth in a tree"]] }
      ], { engine: "sort", cfg: { title: "Jorvik or L'Anse aux Meadows?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "One is in England, one is in Canada.",
        bins: [{ id: "york", label: "Jorvik (York)" }, { id: "nfld", label: "L'Anse aux Meadows" }],
        items: [{ id: "coppergate", label: "Over 40,000 objects", icon: "block", bin: "york" }, { id: "pens", label: "Animal pens and wells", icon: "home", bin: "york" }, { id: "sod", label: "Eight sod buildings", icon: "home", bin: "nfld" }, { id: "pin", label: "A bronze fastening pin", icon: "beads", bin: "nfld" }, { id: "rings", label: "A date from tree rings", icon: "ruler", bin: "nfld" }] } }, [
        Q("Where is L'Anse aux Meadows?", "Newfoundland, Canada", [["Norway", "place-swap"], ["Wales", "place-swap"]], "Canada.", "WIKI-LANSE"),
        Q("Who excavated it from 1961 to 1968?", "Helge and Anne Stine Ingstad", [["Basil Brown", "person-swap"], ["Peter Addyman", "person-swap"]], "The Ingstads.", "WIKI-LANSE"),
        Q("What were the buildings made of?", "Sod over a wooden frame", [["Glass and steel", "material-guess"], ["Marble", "material-guess"]], "Sod.", "WIKI-LANSE"),
        Q("Which date did tree rings pinpoint in 2021?", "1021", [["1201", "number-swap"], ["1921", "number-swap"]], "1021.", "WIKI-LANSE"),
        Q("What does smelting mean?", "Heating rock to get metal", [["Painting a boat", "word-guess"], ["Weaving cloth", "word-guess"]], "Heating rock.", "WIKI-LANSE"),
        Q("What range does radiocarbon give for L'Anse aux Meadows?", "990 to 1050", [["99 to 105", "number-swap"], ["1990 to 2050", "number-swap"]], "990 to 1050.", "WIKI-LANSE", true)
      ]),
      lv(9, "distinguish", "claims-about-vikings", [
        { say: "Claim: L'Anse aux Meadows is Vinland. Experts say it is disputed.", svg: tpCards("A claim", [["Vinland", "Named in sagas"], ["L'Anse aux Meadows", "Disputed link"]]), fact: "Whether L'Anse aux Meadows is the sagas' Vinland is disputed.", words: [["saga", "an old Norse story"]] },
        { say: "Claim: the camp lasted a century. Another idea says about 20 years. Another says a temporary boat repair base.", svg: tpCards("How long?", [["Up to a century", "A 2019 study"], ["About 20 years", "Steinberg"], ["Boat repair base", "Barraclough"]]), predict: P("Is it settled how long the camp was used?", ["No, it is not settled", "Yes, 1,000 years", "Yes, one week"], 0, "Not settled."), fact: "How long L'Anse aux Meadows was occupied is not settled.", words: [["occupied", "lived in or used"]] },
        { say: "Claim: the Viking Age ended with the Norman conquest. The page says 1066 is taken as the end because of Stamford Bridge.", svg: tpCards("1066", [["Stamford Bridge", "Hardrada dies"], ["Often taken as the end", "Viking Age"]]), predict: P("Why is 1066 taken as the end?", ["Stamford Bridge, where Hardrada died", "The Norman conquest", "A flood"], 0, "Stamford Bridge."), fact: "1066 is often taken as the end because of Stamford Bridge.", words: [["conquest", "taking a land by force"]] },
        { say: "Claim: the Vikings only raided. But longships also served traders. Knarrs carried goods.", svg: tpChain(["Raiders", "Traders", "Settlers"]), fact: "Knarr ships were used for trade.", words: [["only", "and nothing else"]] },
        { say: "A careful historian asks who says so and how sure they are.", svg: tpChain(["Read the claim", "Find the source", "Check other sources", "Say how sure"]), fact: "The identification with the sagas' sites is disputed.", words: [["source", "where information comes from"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Ravi says: It is certain that L'Anse aux Meadows is Vinland.", "Is Ravi right?", "No, the link to Vinland is disputed", [["Yes, certain", "overclaim"], ["Yes, in 1066", "number-swap"]], "Disputed.", "WIKI-LANSE"),
        CL("Nora says: The Vikings reached North America in 1492.", "Is Nora right?", "No, the site dates to about 1000, with 1021 from tree rings", [["Yes, in 1492", "number-swap"], ["Yes, in 793", "number-swap"]], "About 1000.", "WIKI-LANSE"),
        CL("Tom says: Vikings never traded, they only raided.", "Is Tom right?", "No, they were also traders, with ships called knarrs", [["Yes, only raids", "overclaim"], ["Yes, no ships", "false-certainty"]], "Traders too.", "WIKI-VIKAGE")
      ] } }, [
        Q("Is the link between L'Anse aux Meadows and Vinland settled?", "No, it is disputed", [["Yes, fully settled", "overclaim"], ["Yes, in a saga", "overclaim"]], "Disputed.", "WIKI-LANSE"),
        Q("What date did tree rings give?", "1021", [["1201", "number-swap"], ["1921", "number-swap"]], "1021.", "WIKI-LANSE"),
        Q("Why is 1066 often taken as the end of the Viking Age?", "Because of Stamford Bridge", [["Because of a flood", "false-certainty"], ["Because of a plague", "false-certainty"]], "Stamford Bridge.", "WIKI-VIKAGE"),
        Q("Who died at Stamford Bridge in 1066?", "Harald Hardrada of Norway", [["Alfred", "person-swap"], ["Cnut", "person-swap"]], "Hardrada.", "WIKI-VIKAGE"),
        Q("Is it settled how long L'Anse aux Meadows was used?", "No", [["Yes, one day", "overclaim"], ["Yes, exactly ten years", "overclaim"]], "Not settled.", "WIKI-LANSE"),
        Q("What is a saga?", "An old Norse story", [["A kind of ship", "word-guess"], ["A law", "word-guess"]], "A story.", "WIKI-LANSE", true)
      ]),
      lv(10, "imagine", "a-day-in-jorvik", [
        { say: "Imagine a morning in Jorvik about AD 900. Timber houses line the streets.", svg: vkTownSVG("Jorvik", 0), fact: "Timber buildings of Viking Jorvik were found at Coppergate.", words: [["imagine", "to picture in your mind"]] },
        { say: "In the workshops people make things. The dig found workshops, fences, animal pens and wells.", svg: vkTownSVG("Workshops and pens", 0), predict: P("What was found beside houses?", ["Workshops, animal pens and wells", "Aeroplane hangars", "Cinemas"], 0, "Workshops, pens, wells."), fact: "Finds included workshops, fences, animal pens, privies, pits and wells.", words: [["pen", "a small fenced area for animals"]] },
        { say: "Leather and cloth survived in wet clay. They show people wore sewn clothes and shoes.", svg: vkTownSVG("Leather and cloth", 1), fact: "Wood, leather, textiles and plant and animal remains survived.", words: [["textile", "cloth"]] },
        { say: "Pottery, metal and bone objects fill a trader's stall. More than 40,000 objects were found.", svg: tpBars("Objects found", [["Coppergate", 40000, "#c8761f"]], 45000, ""), fact: "Artefacts included pottery, metalwork and bones.", words: [["trader", "a person who buys and sells"]] },
        { say: "Ships on the river bring goods from far away. Jorvik was part of the Viking trade routes.", svg: vkShipSVG("A ship on the river", 2), fact: "Longships let raiders and traders reach far up rivers.", words: [["river", "a long flowing stream"]] }
      ], { engine: "explain", cfg: { title: "A day in Jorvik", hint: "Use what the dig found.", cases: [
        { story: "What might a morning in Jorvik have been like?", slots: [
          SL("Houses were made of...", "timber", [["glass", "material-guess"], ["steel", "material-guess"]], "Timber."),
          SL("Animals were kept in...", "pens", [["garages", "time-direction"], ["towers", "time-direction"]], "Animal pens."),
          SL("Cloth survived in...", "wet clay", [["dry sand", "false-certainty"], ["ice", "false-certainty"]], "Oxygen-deprived wet clay."),
          SL("Goods arrived by...", "ship on the river", [["aeroplane", "time-direction"], ["lorry", "time-direction"]], "Longships.")] },
        { story: "What can we say about Jorvik from the finds?", slots: [
          SL("The dig found over...", "40,000 objects", [["40 objects", "number-swap"], ["4 objects", "number-swap"]], "Over 40,000."),
          SL("They include pottery, metalwork and...", "bones", [["rockets", "time-direction"], ["tablets", "time-direction"]], "Pottery, metalwork, bones."),
          SL("The dig took place in...", "Coppergate", [["Canterbury", "place-swap"], ["Hedeby", "place-swap"]], "York."),
          SL("It ran from...", "1976 to 1981", [["1066 to 1081", "number-swap"], ["1867 to 1881", "number-swap"]], "1976 to 1981.")] }
      ] } }, [
        Q("What were Jorvik's houses made of?", "Timber", [["Glass", "material-guess"], ["Steel", "material-guess"]], "Timber.", "WIKI-JORVIK"),
        Q("What did the dig find for animals?", "Animal pens", [["Aeroplane hangars", "time-direction"], ["Cinemas", "time-direction"]], "Pens.", "WIKI-JORVIK"),
        Q("What kept leather from rotting?", "Oxygen-deprived wet clay", [["Dry sand", "false-certainty"], ["Snow", "false-certainty"]], "Wet clay.", "WIKI-JORVIK"),
        Q("What did the dig find besides pottery and metalwork?", "Bones", [["Phones", "time-direction"], ["Rockets", "time-direction"]], "Bones.", "WIKI-JORVIK"),
        Q("What does textile mean?", "Cloth", [["Metal", "word-guess"], ["Wood", "word-guess"]], "Cloth.", "WIKI-JORVIK"),
        Q("How did goods reach Jorvik?", "By longship and knarr on rivers", [["By aeroplane", "time-direction"], ["By lorry", "time-direction"]], "Ships.", "WIKI-VIKAGE", true)
      ]),
      lv(11, "connect", "to-stamford-bridge", [
        { say: "Follow the story. 793: Lindisfarne. 866: Jorvik. 878: Alfred wins at Edington.", svg: tpChain(["793: Lindisfarne", "866: Jorvik", "878: Edington"]), fact: "Alfred won a decisive victory at Edington in 878.", words: [["decisive", "settling the result"]] },
        { say: "A treaty divided the land. Alfred had thirty-three burhs, fortified towns about 30 km apart.", svg: tpBars("Burhs", [["Alfred's burhs", 33, "#2f5fd0"]], 40, ""), predict: P("How many burhs did Alfred have?", ["33", "3", "330"], 0, "33."), fact: "Thirty-three burhs about 30 km apart formed a network of fortified towns.", words: [["burh", "a fortified Anglo-Saxon town"]] },
        { say: "In 1016 Cnut won England by conquest. A Danish king ruled the English.", svg: tpChain(["Alfred's burhs", "Kings of England", "1016: Cnut"]), predict: P("Who won England in 1016?", ["Cnut", "Alfred", "Hardrada"], 0, "Cnut."), fact: "Cnut won England through conquest in 1016.", words: [["conquer", "to take by force"]] },
        { say: "In 1066 Harald Hardrada of Norway invaded. He died at Stamford Bridge, and Harold Godwinson won.", svg: tpCards("1066", [["Hardrada", "Died"], ["Harold Godwinson", "Won"]]), fact: "Harald Hardrada of Norway died at Stamford Bridge in 1066, where Harold Godwinson defeated the invasion.", words: [["invasion", "entering a country by force"]] },
        { say: "Because of this battle 1066 is often taken as the end of the Viking Age.", svg: tpChain(["793", "866", "1016", "1066"]), fact: "1066 is often taken as the end because of Stamford Bridge.", words: [["end", "the finish"]] }
      ], { engine: "predict", cfg: { title: "To Stamford Bridge", beats: [
        { say: "A raid starts the age.", svg: tpCards("793", [["?", "?"]]), reveal: tpCards("793", [["Lindisfarne", "Raided"]]), predict: P("What place was raided in 793?", ["Lindisfarne", "Rome", "Athens"], 0, "Lindisfarne.") },
        { say: "A king wins the crown.", svg: tpCards("1016", [["?", "?"]]), reveal: tpCards("1016", [["Cnut", "Wins England"]]), predict: P("Who won England in 1016?", ["Cnut", "Offa", "Raedwald"], 0, "Cnut.") },
        { say: "A battle ends the age.", svg: tpCards("1066", [["?", "?"]]), reveal: tpCards("1066", [["Stamford Bridge", "Hardrada dies"]]), predict: P("Which battle is often taken as the end?", ["Stamford Bridge", "Edington", "Troy"], 0, "Stamford Bridge.") }
      ] } }, [
        Q("Who won England in 1016?", "Cnut", [["Alfred", "person-swap"], ["Hardrada", "person-swap"]], "Cnut.", "WIKI-VIKAGE"),
        Q("Who died at Stamford Bridge?", "Harald Hardrada", [["Cnut", "person-swap"], ["Alfred", "person-swap"]], "Hardrada.", "WIKI-VIKAGE"),
        Q("Who defeated the invasion in 1066?", "Harold Godwinson", [["Alfred", "person-swap"], ["Guthrum", "person-swap"]], "Harold Godwinson.", "WIKI-VIKAGE"),
        Q("What were burhs?", "Fortified towns", [["Ships", "word-guess"], ["Coins", "word-guess"]], "Burhs.", "WIKI-ALFRED"),
        Q("How far apart were Alfred's burhs, about?", "About 30 km", [["About 3 m", "number-swap"], ["About 300 km", "number-swap"]], "30 km.", "WIKI-ALFRED"),
        Q("What does invasion mean?", "Entering a country by force", [["A friendly visit", "word-guess"], ["A trade deal", "word-guess"]], "By force.", "WIKI-VIKAGE", true)
      ]),
      lv(12, "synthesise", "what-we-know", [
        { say: "Sort recorded events from open questions. Lindisfarne on 8 June 793 is recorded.", svg: tpStrip("Years AD", 700, 1100, [["Viking Age", 793, 1066, "#2f5fd0"]], [["793", 793], ["1066", 1066]]), fact: "The Lindisfarne raid was on 8 June 793.", words: [["recorded", "written down at the time"]] },
        { say: "The Jorvik kingdom from 866 and Stamford Bridge in 1066 are recorded too.", svg: tpChain(["866", "1016", "1066"]), fact: "Cnut won England in 1016.", words: [["event", "something that happens"]] },
        { say: "Whether L'Anse aux Meadows is Vinland is open. So is how long it was used.", svg: tpCards("Open questions", [["Vinland link", "Disputed"], ["How long used", "Not settled"]]), predict: P("What is still debated?", ["Vinland and how long the camp was used", "That Lindisfarne was raided", "That Cnut won in 1016"], 0, "Those are open."), fact: "How long L'Anse aux Meadows was used is not settled.", words: [["open", "not yet settled"]] },
        { say: "Even a firm site has uncertain numbers. The tree-ring date of 1021 narrows the radiocarbon range of 990 to 1050.", svg: tpStrip("Years AD", 960, 1080, [["Range", 990, 1050, "#8a4a9e"]], [["1021", 1021]]), fact: "A 2021 study pinpointed 1021 from tree rings.", words: [["narrow", "to make smaller"]] },
        { say: "So the Vikings were raiders, traders and settlers. Dates are firm. Some questions are still open.", svg: tpChain(["Raiders", "Traders", "Settlers", "Open questions"]), fact: "Over 40,000 objects were recovered at Coppergate.", words: [["evidence", "clues that show what is true"]] }
      ], { engine: "sort", cfg: { title: "Recorded or open?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Dated battles are recorded. Identifications and spans are debated.",
        bins: [{ id: "rec", label: "Recorded" }, { id: "open", label: "Open question" }],
        items: [{ id: "lind", label: "Lindisfarne raided on 8 June 793", icon: "paper", bin: "rec" }, { id: "stam", label: "Hardrada died at Stamford Bridge in 1066", icon: "paper", bin: "rec" }, { id: "cnut", label: "Cnut won England in 1016", icon: "paper", bin: "rec" }, { id: "vinland", label: "L'Anse aux Meadows is Vinland", icon: "pen", bin: "open" }, { id: "span", label: "How long L'Anse aux Meadows was used", icon: "ruler", bin: "open" }] } }, [
        Q("Which of these is recorded?", "Lindisfarne was raided in 793", [["L'Anse aux Meadows is certainly Vinland", "overclaim"], ["The camp lasted exactly a century", "overclaim"]], "Recorded.", "WIKI-VIKAGE"),
        Q("Which is still debated?", "Whether L'Anse aux Meadows is Vinland", [["That Cnut won in 1016", "false-certainty"], ["That Alfred won at Edington", "false-certainty"]], "Disputed.", "WIKI-LANSE"),
        Q("Which battle is often taken to end the Viking Age?", "Stamford Bridge", [["Edington", "place-swap"], ["Troy", "place-swap"]], "1066.", "WIKI-VIKAGE"),
        Q("Who won England in 1016?", "Cnut", [["Alfred", "person-swap"], ["Offa", "person-swap"]], "Cnut.", "WIKI-VIKAGE"),
        Q("What narrowed the date of L'Anse aux Meadows?", "Tree rings", [["A coin", "material-guess"], ["A diary", "material-guess"]], "Tree rings.", "WIKI-LANSE"),
        Q("What does open question mean?", "Not yet settled", [["Easy to answer", "word-guess"], ["Not allowed", "word-guess"]], "Not settled.", "WIKI-LANSE", true)
      ])
    ]
  });
})();
