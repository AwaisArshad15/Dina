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
  if (n >= 1) s += '<g data-seq="2/3" data-rise="6" data-ms="520"><rect x="130" y="176" width="140" height="22" rx="4" fill="#7a5a2c" stroke="' + INK + '" stroke-width="1.8"/><text class="svgt" x="200" y="192" text-anchor="middle" style="font-size:11px;fill:#fff">Wet soil keeps the wood</text></g>';
  return s + kCap(cap);
}

(function () {
  const vkMap = { sky: "#e6eef2", land: "#b9d489", sea: "M0 130Q100 118 200 140T400 128V210H0Z" };
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: the Viking and Anglo-Saxon struggle for the Kingdom of England to the time of Edward the Confessor is a statutory unit (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "BBC-VIK", text: "BBC Bitesize, Vikings guides for key stage 2 (curriculum material): Vikings attacked and destroyed the monastery of Lindisfarne in AD793; longships could sail in shallow water so they could travel up rivers as well as across the sea; traders made long journeys through Russia as far south as Constantinople; Alfred of Wessex agreed peace if the Vikings settled in the north and east of England, the Danelaw; Alfred beat the Viking leader Guthrum at Edington in AD878; Alfred fortified towns called burhs; Jorvik is what the Vikings called York; Eric Bloodaxe was the last Viking king of Jorvik, driven out in AD954; the Battle of Stamford Bridge in September 1066 was the last major Viking battle in England (checked 24 Dec 2026).", url: "https://www.bbc.co.uk/bitesize/topics/zjd3jfr" },
    { id: "EH-LIND", text: "English Heritage, The Viking Raid on Lindisfarne: the raid took place on 8 June 793 and was not the first Viking raid in England, because in 789 three ships of northmen landed on the Wessex coast and killed the king's reeve (checked 24 Dec 2026).", url: "https://www.english-heritage.org.uk/visit/places/lindisfarne-priory/history/viking-raid" },
    { id: "EH-KIDS", text: "English Heritage, Saxons and Vikings: Svein Forkbeard's son Cnut reconquered England and became king in 1016; Cnut and his sons ruled England between 1016 and 1042; the last serious Viking invasion was led by Harald Hardrada of Norway in 1066 and he was defeated by King Harold at Stamford Bridge (checked 24 Dec 2026).", url: "https://www.english-heritage.org.uk/members-area/kids/saxons-vikings/vikings-in-england/" },
    { id: "HA-VIK", text: "Historical Association, The Vikings in Britain: a brief history: in 866 the Vikings captured York and made it their capital; Alfred defeated the Vikings at Edington in 878 and made a treaty with Guthrum that divided England, the Viking part becoming the Danelaw; the page gives the Viking Age as approximately 800 to 1150 AD, so sources differ on its end (checked 24 Dec 2026).", url: "https://www.history.org.uk/resource/3867" },
    { id: "YAT-JORVIK", text: "York Archaeological Trust: the Coppergate excavations of 1976 to 1981 uncovered the remains of Viking Jorvik, with over 40,000 individual objects including wooden buildings, shoes, household objects and imported goods; waterlogged deposits kept organic objects that would not normally survive; the Jorvik Viking Centre opened on 14 April 1984 and has welcomed over 20 million visitors (checked 24 Dec 2026).", url: "https://yorkarchaeology.co.uk/our-history/" },
    { id: "OAK-YORK", text: "Oak National Academy, How we know so much about Viking York: the Coppergate dig found nine metres of layers in moist, peaty soil that preserves organic remains; houses had wooden posts, wattle walls and thatched roofs; many houses had workshops attached; the space between houses held animal pens and a cesspit; finds included leather, combs, silk, wooden cups and bowls, and ice skates made from animal bone (checked 24 Dec 2026).", url: "https://www.thenational.academy/pupils/lessons/how-we-know-so-much-about-viking-york/video" },
    { id: "YAT-866", text: "Peter Addyman, former Director of York Archaeological Trust (CoSCAN magazine, 2022): on All Saints Day, 1 November 866, a Viking army captured York; the Anglo-Saxon Chronicle entry for 867 says the raiding army went from East Anglia over the mouth of the Humber to York (checked 24 Dec 2026).", url: "https://issuu.com/evarobards/docs/coscan_magazine_2022_2/s/17754310" },
    { id: "PARKS-LANSE", text: "Parks Canada, L'Anse aux Meadows National Historic Site: Helge and Anne Stine Ingstad found the Norse remains in 1960; the site holds eight Norse buildings, three timber-and-sod longhouses and five smaller buildings, dated to the 11th century; finds include a bronze ring-headed cloak pin, a bone needle and iron slag from smelting iron, the find that led archaeologists to call it Norse; it is a World Heritage Site since 1978 (checked 24 Dec 2026).", url: "https://parks.canada.ca/lhn-nhs/nl/meadows/culture" },
    { id: "CANENC-LANSE", text: "The Canadian Encyclopedia, L'Anse aux Meadows: Anne Stine Ingstad led the first excavations from 1961 to 1968; eight buildings in four complexes; the Norse occupation was short, about a decade; the site is arguably Straumfjord of the Vinland sagas, so the link to Vinland is a strong argument and not a settled fact (checked 24 Dec 2026).", url: "https://thecanadianencyclopedia.ca/article/lanse-aux-meadows" },
    { id: "NATURE-1021", text: "Kuitems and others, Nature, 20 October 2021, Evidence for European presence in the Americas in AD 1021: tree-ring counts and a 993 cosmic-ray event in wood from L'Anse aux Meadows give the year 1021; earlier radiocarbon and artefact evidence placed the site between about 990 and 1050 (National Geographic, 20 Oct 2021) (checked 24 Dec 2026).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8770119" },
    { id: "UNESCO-HEDEBY", text: "UNESCO World Heritage Centre, Archaeological Border complex of Hedeby and the Danevirke: Hedeby was a trading town, an emporium with a harbour, and an urban trading centre of the 8th to 11th centuries (checked 24 Dec 2026).", url: "https://whc.unesco.org/en/list/1553" },
    { id: "DHM-SHIP", text: "Deutsches Historisches Museum, Longship (9th to 12th century): Scandinavians built ships in the clinker method, with each plank overlapping the one below it like roof tiles; the shallow draft let ships enter river mouths (checked 24 Dec 2026).", url: "https://www.dhm.de/mediathek/en/ship-types/milestones-in-the-history-of-european-shipbuilding/01-longship/" },
    { id: "WHE-SHIPS", text: "World History Encyclopedia, Viking Ships (secondary source): the term knarr was attached to the new cargo ships of the 10th century, which a small crew could sail with a large carrying capacity (checked 24 Dec 2026).", url: "https://www.worldhistory.org/Viking_Ships" },
    { id: "BROOKES-BURH", text: "Stuart Brookes, The Conversation (secondary source, academic archaeologist): the Burghal Hidage lists 33 strongholds, burhs, across southern England with the taxes assigned to their garrisons (checked 24 Dec 2026).", url: "https://theconversation.com/new-research-indicates-that-alfred-the-great-probably-wasnt-that-great-74464" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }

  defTopic({
    id: "his-vikings", subject: "social", year: 4, strand: "Vikings and England", title: "The Vikings", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "place-and-time", [
        { say: "You are in York, in the north of England, about AD 900. The Vikings call this town Jorvik.", svg: tpPlaces("Vikings and York", [["Scandinavia", 250, 30, "l", "#2f5fd0"], ["Lindisfarne", 175, 66, "l", "#c8432f"], ["Jorvik (York)", 190, 100, "l", "#17856b"], ["Newfoundland", 20, 40, "r", "#8a4a9e"]], vkMap), fact: "Jorvik is the Old Norse name for York.", words: [["Viking", "a Norse sea raider, trader and settler"]] },
        { say: "The Viking Age starts with the raid on Lindisfarne on 8 June 793. It is often said to end in 1066.", svg: tpStrip("Years AD", 700, 1150, [["Viking Age", 793, 1066, "#2f5fd0"]], [["793", 793], ["1066", 1066]]), predict: P("When was the Lindisfarne raid?", ["793", "1066", "1793"], 0, "8 June 793."), fact: "Lindisfarne, 8 June 793, is called the start of the Viking Age, though a raid in 789 came earlier.", words: [["raid", "a sudden attack"]] },
        { say: "Find the Vikings on the ribbon. They come after the Anglo-Saxon kings and Baghdad, and before the Aztecs.", draw: function (el) { return drawRibbon(el, { from: 500, to: 1600, ids: ["suttonhoo", "baghdad", "lindisfarne", "chichen", "benin"], focus: "lindisfarne" }); }, fact: "Lindisfarne was raided in 793.", words: [["ribbon", "a long strip of time"]] },
        { say: "Vikings were not only raiders. They were traders and settlers too.", svg: tpCards("Three jobs", [["Raiders", "Attacked"], ["Traders", "Bought and sold"], ["Settlers", "Made homes"]]), fact: "Longships let raiders and traders reach far up rivers.", words: [["settler", "a person who makes a home in a new place"]] },
        { say: "In 866 a Viking army captured York and made it their capital, Jorvik. Later, Alfred's treaty set the limits of the Danelaw.", svg: tpChain(["793: Lindisfarne", "866: York captured", "878: Edington", "1066: Stamford Bridge"]), fact: "In 866 the Vikings captured York and made it their capital, Jorvik.", words: [["kingdom", "a country ruled by a king"]] }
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
        Q("What raid is said to begin the Viking Age?", "Lindisfarne in 793", [["Hastings in 1066", "time-direction"], ["London in 1666", "time-direction"]], "793.", "EH-LIND"),
        Q("What is the Old Norse name for York?", "Jorvik", [["Lindisfarne", "place-swap"], ["Hedeby", "place-swap"]], "Jorvik.", "BBC-VIK"),
        Q("When is the Viking Age often said to end?", "1066", [["1606", "number-swap"], ["666", "number-swap"]], "1066.", "BBC-VIK"),
        Q("When did the Vikings capture York?", "866", [["668", "number-swap"], ["1866", "number-swap"]], "866.", "HA-VIK"),
        Q("Which land was Danish-held?", "The Danelaw", [["The Heptarchy", "word-guess"], ["Wessex alone", "word-guess"]], "Danelaw.", "BBC-VIK"),
        Q("Were Vikings only raiders?", "No, they were also traders and settlers", [["Yes, only raiders", "overclaim"], ["Yes, only farmers", "overclaim"]], "Raiders and traders.", "BBC-VIK")
      ]),
      lv(2, "observe", "the-longship", [
        { say: "Look at a longship. It is long and narrow, with a high curved front.", svg: vkShipSVG("A longship", 0), fact: "Longships were clinker-built, with overlapping planks.", words: [["clinker-built", "made of overlapping planks"]] },
        { say: "Shields hang along the side. The ship also carries a sail.", svg: vkShipSVG("Shields and sail", 2), predict: P("How were the planks fixed?", ["They overlapped, which is clinker-built", "They were glued flat", "They were carved from one tree"], 0, "Clinker-built means overlapping planks."), fact: "Clinker-built longships suited deep and shallow water.", words: [["plank", "a long flat piece of wood"]] },
        { say: "Because it floated in shallow water, a longship could go far up rivers.", svg: tpCards("Why it mattered", [["Deep sea", "Sails across"], ["Shallow river", "Goes upstream"]]), fact: "Longships let raiders and traders reach far up rivers.", words: [["shallow", "not deep"]] },
        { say: "Traders also used a wider ship called a knarr to carry goods.", svg: tpCards("Two ships", [["Longship", "Raiders and traders"], ["Knarr", "Carried goods"]]), predict: P("Which ship carried goods?", ["The knarr", "The longship only", "A steam train"], 0, "Knarr ships were used for trade."), fact: "Knarr ships were used for trade.", words: [["cargo", "goods carried by a ship"]] },
        { say: "Ships and long journeys opened far routes. Viking traders went through Russia as far south as Constantinople.", svg: tpChain(["Baltic", "Russia", "Constantinople"]), fact: "Viking traders reached Constantinople by way of Russia.", words: [["route", "a way from one place to another"]] }
      ], { engine: "sort", cfg: { title: "Raid or trade?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think of what each event was for.",
        bins: [{ id: "raid", label: "Raiding" }, { id: "trade", label: "Trading" }],
        items: [{ id: "lind", label: "Attack on Lindisfarne, 793", icon: "waves", bin: "raid" }, { id: "army", label: "The army that took York", icon: "block", bin: "raid" }, { id: "hedeby", label: "Hedeby, a trade centre", icon: "home", bin: "trade" }, { id: "dnieper", label: "The route through Russia", icon: "waves", bin: "trade" }, { id: "knarr", label: "A knarr full of goods", icon: "home", bin: "trade" }] } }, [
        Q("What does clinker-built mean?", "Made of overlapping planks", [["Made from one trunk", "word-guess"], ["Made from stone", "word-guess"]], "Overlapping planks.", "DHM-SHIP"),
        Q("Why could longships go far up rivers?", "They worked in shallow water", [["They had wheels", "false-certainty"], ["They flew", "false-certainty"]], "Shallow.", "BBC-VIK"),
        Q("Which ship carried goods for trade?", "The knarr", [["The galley", "word-guess"], ["The submarine", "word-guess"]], "Knarr.", "WHE-SHIPS"),
        Q("How far south did Viking traders go?", "Constantinople", [["Lisbon", "place-swap"], ["Dublin only", "place-swap"]], "Through Russia.", "BBC-VIK"),
        Q("Which place was a Viking trading town?", "Hedeby", [["Lindisfarne", "place-swap"], ["Stamford Bridge", "place-swap"]], "Hedeby.", "UNESCO-HEDEBY"),
        Q("What is a plank?", "A long flat piece of wood", [["A kind of sail", "word-guess"], ["A coin", "word-guess"]], "Wood.", "NC-Y56-HIS", true)
      ]),
      lv(3, "infer", "how-they-reached", [
        { say: "How did Vikings travel so far? The ship is the key.", svg: vkShipSVG("The key to travel", 2), fact: "Longships suited deep and shallow water.", words: [["travel", "to go from place to place"]] },
        { say: "On the sea, a sail and oars drove the ship. In a river, the shallow hull let it go on upstream.", svg: tpChain(["Sail across the sea", "Enter a river", "Row upstream"]), predict: P("Why could they go upstream?", ["The ship worked in shallow water", "The river was dry", "They carried it"], 0, "Shallow water."), fact: "Longships let raiders reach far up rivers.", words: [["upstream", "against the flow of a river"]] },
        { say: "So raiders could strike inland and leave fast. Lindisfarne is an island church on the coast.", svg: tpCards("A raid", [["Lindisfarne", "8 June 793"], ["Called", "The start of the age"]]), fact: "Lindisfarne, 8 June 793, is called the start of the Viking Age, though a raid in 789 came earlier.", words: [["inland", "away from the coast"]] },
        { say: "Later a whole army came. It was in East Anglia and then marched on York, which fell in 866.", svg: tpChain(["East Anglia", "Humber", "866: York"]), predict: P("Which city did the army capture?", ["York", "Rome", "Cairo"], 0, "York."), fact: "The army captured York after crossing England.", words: [["army", "a large group of fighters"]] },
        { say: "So ships, speed and the shallow hull explain how raids reached far. The sources do not tell us every reason.", svg: tpChain(["Ship design", "Far reach", "Raids and armies", "Settlement"]), fact: "A Viking army captured York in 866.", words: [["reason", "why something happens"]] }
      ], { engine: "predict", cfg: { title: "How did they reach so far?", beats: [
        { say: "A longship reaches the coast.", svg: vkShipSVG("At the coast", 0), reveal: vkShipSVG("Shields and sail", 2), predict: P("What sort of ship could cross seas and rivers?", ["A longship", "A steam ship", "A canoe made of ice"], 0, "A longship.") },
        { say: "The ship goes into a river.", svg: tpChain(["Sea", "?"]), reveal: tpChain(["Sea", "River", "Far inland"]), predict: P("Why can it enter a river?", ["It floats in shallow water", "It has wheels", "It is tiny"], 0, "Shallow hull.") },
        { say: "An army gathers in East Anglia.", svg: tpChain(["East Anglia", "?"]), reveal: tpChain(["East Anglia", "866: York"]), predict: P("What did the army capture?", ["York", "Paris", "Athens"], 0, "York.") }
      ] } }, [
        Q("Why could longships reach far up rivers?", "They worked in shallow water", [["They had wheels", "false-certainty"], ["They were huge", "false-certainty"]], "Shallow.", "BBC-VIK"),
        Q("What does inland mean?", "Away from the coast", [["Under water", "word-guess"], ["On a ship", "word-guess"]], "Away from the coast.", "NC-Y56-HIS"),
        Q("Which island church was raided in 793?", "Lindisfarne", [["Canterbury", "place-swap"], ["Hedeby", "place-swap"]], "Lindisfarne.", "EH-LIND"),
        Q("Where was the army before it marched on York?", "East Anglia", [["Wessex", "place-swap"], ["Rome", "place-swap"]], "East Anglia.", "YAT-866"),
        Q("What did the army capture?", "York", [["Paris", "place-swap"], ["Athens", "place-swap"]], "York.", "YAT-866"),
        Q("What does upstream mean?", "Against the flow of a river", [["With the flow of a river", "word-guess"], ["Under a river", "word-guess"]], "Against the flow.", "NC-Y56-HIS", true)
      ]),
      lv(4, "evidence", "digging-jorvik", [
        { say: "How do we know about Viking York? Archaeologists dug in Coppergate from 1976 to 1981.", svg: tpCards("The dig", [["Where", "Coppergate, York"], ["When", "1976 to 1981"]]), fact: "York Archaeological Trust excavated Coppergate from 1976 to 1981.", words: [["archaeologist", "a person who studies the past from remains"]] },
        { say: "They found timber buildings with workshops, animal pens and a cesspit.", svg: vkTownSVG("Buildings in Jorvik", 0), predict: P("What did the dig find?", ["Timber buildings and workshops", "A pyramid", "A castle of glass"], 0, "Timber buildings."), fact: "Finds included timber buildings, workshops, animal pens and a cesspit.", words: [["cesspit", "a hole dug for toilet waste"]] },
        { say: "Over 40,000 objects were recovered, such as iron tools, shoes and bone skates.", svg: tpBars("Objects found", [["Coppergate", 40000, "#c8761f"]], 45000, ""), fact: "Over 40,000 objects were recovered.", words: [["object", "a thing you can touch"]] },
        { say: "Wood, leather and cloth usually rot. In York they survived in waterlogged soil.", svg: vkTownSVG("Wet soil keeps wood", 1), predict: P("Why did wood and leather survive?", ["Waterlogged soil", "Dry sand", "Ice"], 0, "Waterlogged soil."), fact: "Wood, leather, textiles and plant remains from the Viking Age survived in waterlogged soil.", words: [["oxygen", "a gas in the air that makes things rot"]] },
        { say: "The Jorvik Viking Centre opened in April 1984 to show what was found.", svg: tpChain(["1976 to 1981: dig", "April 1984: Centre opens"]), fact: "The Jorvik Viking Centre opened in April 1984.", words: [["centre", "a place for a purpose"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Leo says: No Viking buildings have ever been found in York.", "Is Leo right?", "No, Coppergate had well-preserved timber buildings", [["Yes, none", "false-certainty"], ["Yes, only stone ones", "material-guess"]], "Coppergate.", "YAT-JORVIK"),
        CL("Aya says: The Coppergate dig found only a few objects.", "Is Aya right?", "No, over 40,000 objects were recovered", [["Yes, only 4", "number-swap"], ["Yes, only 400,000", "number-swap"]], "Over 40,000.", "YAT-JORVIK"),
        CL("Omar says: Wood survived because it was in dry sand.", "Is Omar right?", "No, it survived in waterlogged soil", [["Yes, dry sand", "false-certainty"], ["Yes, ice", "false-certainty"]], "Waterlogged.", "YAT-JORVIK")
      ] } }, [
        Q("When did the Coppergate dig take place?", "1976 to 1981", [["1767 to 1818", "number-swap"], ["1066 to 1081", "number-swap"]], "1976 to 1981.", "YAT-JORVIK"),
        Q("How many objects were recovered?", "Over 40,000", [["About 40", "number-swap"], ["Over 4,000,000", "number-swap"]], "Over 40,000.", "YAT-JORVIK"),
        Q("What kept wood and leather from rotting?", "Waterlogged soil", [["Dry sand", "false-certainty"], ["Snow", "false-certainty"]], "Waterlogged.", "YAT-JORVIK"),
        Q("When did the Jorvik Viking Centre open?", "April 1984", [["April 1948", "number-swap"], ["April 1066", "number-swap"]], "1984.", "YAT-JORVIK"),
        Q("What did the dig find besides houses?", "Workshops and animal pens", [["Rocket launchers", "time-direction"], ["Aeroplanes", "time-direction"]], "Workshops.", "OAK-YORK"),
        Q("What does an archaeologist study?", "The past from remains", [["The weather", "word-guess"], ["Law courts", "word-guess"]], "Remains.", "YAT-JORVIK", true)
      ]),
      lv(5, "explain", "join-it-up", [
        { say: "Join it up. Ships carried raiders and traders far, even up rivers.", svg: vkShipSVG("A longship", 2), fact: "Clinker-built longships suited deep and shallow water.", words: [["longship", "a long narrow Viking ship"]] },
        { say: "In 793 Lindisfarne was raided. By 866 an army from East Anglia had taken York.", svg: tpChain(["793: Lindisfarne", "East Anglia", "866: York"]), fact: "A Viking army captured York in 866.", words: [["kingdom", "a country ruled by a king"]] },
        { say: "York became Jorvik. The dig at Coppergate shows timber houses and workshops.", svg: vkTownSVG("Jorvik", 0), fact: "York Archaeological Trust excavated Coppergate from 1976 to 1981.", words: [["workshop", "a place for making things"]] },
        { say: "York became the Viking capital in 866. Alfred's later treaty set the Danelaw's limits.", svg: tpCards("Two parts", [["Danelaw", "Danish-held land"], ["Wessex", "Alfred's land"]]), predict: P("What was the Danelaw?", ["Danish-held territory", "A Roman road", "A kind of ship"], 0, "Danish-held territory."), fact: "The Danelaw is the Danish-held territory defined by the treaty between Alfred and Guthrum.", words: [["treaty", "a written agreement"]] },
        { say: "So ships, raids, settlement and a treaty shaped Viking England.", svg: tpChain(["Ships", "Raids", "Settlement", "Treaty"]), fact: "Alfred won a decisive victory at Edington in 878.", words: [["settlement", "a place where people live"]] }
      ], { engine: "explain", cfg: { title: "Join it up", hint: "Ships, raids, settlement and treaty.", cases: [
        { story: "How did the Vikings take York?", slots: [
          SL("They travelled by...", "longship", [["train", "time-direction"], ["balloon", "time-direction"]], "Longships."),
          SL("A great army set out from...", "East Anglia", [["Wessex", "place-swap"], ["Wales", "place-swap"]], "East Anglia."),
          SL("It took...", "York", [["Rome", "place-swap"], ["Cairo", "place-swap"]], "York."),
          SL("York was captured in...", "866", [["668", "number-swap"], ["1866", "number-swap"]], "866.")] },
        { story: "What happened after Alfred's victory?", slots: [
          SL("Alfred won at...", "Edington", [["Hastings", "place-swap"], ["Troy", "place-swap"]], "878."),
          SL("The Danish leader was...", "Guthrum", [["Cnut", "person-swap"], ["Hardrada", "person-swap"]], "Guthrum."),
          SL("After Edington Alfred made a...", "treaty", [["feast", "false-certainty"], ["castle", "false-certainty"]], "A treaty."),
          SL("The Danish land was the...", "Danelaw", [["Heptarchy", "word-guess"], ["Domesday", "word-guess"]], "Danelaw.")] }
      ] } }, [
        Q("Which town became Jorvik?", "York", [["London", "place-swap"], ["Canterbury", "place-swap"]], "York.", "BBC-VIK"),
        Q("Which region did the army march from to reach York?", "East Anglia", [["Kent", "place-swap"], ["Wales", "place-swap"]], "East Anglia.", "YAT-866"),
        Q("Who won the decisive battle at Edington?", "Alfred", [["Cnut", "person-swap"], ["Harald Hardrada", "person-swap"]], "Alfred, 878.", "BBC-VIK"),
        Q("Which Viking leader lost to Alfred at Edington?", "Guthrum", [["Alfred", "person-swap"], ["Cnut", "person-swap"]], "Guthrum.", "BBC-VIK"),
        Q("What was the Danelaw?", "Danish-held territory", [["A Roman road", "word-guess"], ["A type of ship", "word-guess"]], "Danish-held land.", "BBC-VIK"),
        Q("What did longships let raiders do?", "Reach far up rivers", [["Fly over land", "false-certainty"], ["Dive under the sea", "false-certainty"]], "Far up rivers.", "BBC-VIK", true)
      ]),
      lv(6, "compare", "vikings-in-numbers", [
        { say: "Compare. The Viking Age ran from 793 to 1066. Anglo-Saxon England ran from about 449 to 1066.", svg: tpStrip("Years AD", 400, 1100, [["Anglo-Saxon England", 449, 1066, "#8a4a9e"], ["Viking Age", 793, 1066, "#2f5fd0"]], [["449", 449], ["793", 793]]), fact: "The Viking Age is dated from 793 to about 1066.", words: [["overlap", "to cover part of the same time"]] },
        { say: "So the Viking Age is shorter. It lasted about 273 years, against about 617.", svg: tpBars("Years", [["Viking Age", 273, "#2f5fd0"], ["Anglo-Saxon England", 617, "#8a4a9e"]], 700, ""), predict: P("Which lasted longer?", ["Anglo-Saxon England", "The Viking Age", "They were equal"], 0, "617 against 273."), fact: "Anglo-Saxon settlement began about 449 and the Viking Age began in 793.", words: [["longer", "for more time"]] },
        { say: "Compare sites. Coppergate gave over 40,000 objects. L'Anse aux Meadows was a much smaller site with eight buildings.", svg: tpBars("Objects found", [["Coppergate, York", 40000, "#c8761f"]], 45000, ""), fact: "Over 40,000 objects came from Coppergate. L'Anse aux Meadows was a smaller site of eight buildings.", words: [["site", "a place where something was found"]] },
        { say: "L'Anse aux Meadows had eight buildings of sod over a wooden frame. It sits in Newfoundland in Canada.", svg: tpBars("Buildings", [["L'Anse aux Meadows", 8, "#8a4a9e"]], 10, ""), predict: P("How many buildings at L'Anse aux Meadows?", ["Eight", "Eighty", "Two"], 0, "Eight."), fact: "L'Anse aux Meadows has eight buildings of sod over a wooden frame.", words: [["sod", "a block of earth with grass"]] },
        { say: "More than 20 million people have visited the Jorvik Viking Centre since it opened.", svg: tpBars("Visitors", [["Since 1984", 20000000, "#17856b"]], 22000000, ""), fact: "Over 20 million people have visited the Jorvik Viking Centre.", words: [["million", "one thousand thousand"]] }
      ], { engine: "explain", cfg: { title: "Compare the Vikings", hint: "Use the bars and strips.", cases: [
        { story: "How do the two ages compare?", slots: [
          SL("The Viking Age ran about...", "273 years", [["27 years", "calc-slip"], ["2,730 years", "calc-slip"]], "1066 minus 793."),
          SL("Anglo-Saxon England ran about...", "617 years", [["61 years", "calc-slip"], ["6,170 years", "calc-slip"]], "1066 minus 449."),
          SL("The longer one was...", "Anglo-Saxon England", [["The Viking Age", "time-direction"], ["Neither", "time-direction"]], "617 beats 273."),
          SL("The two...", "overlap", [["never met", "time-direction"], ["are the same", "time-direction"]], "They overlapped.")] },
        { story: "How do the two sites compare?", slots: [
          SL("Coppergate gave over...", "40,000 objects", [["40 objects", "number-swap"], ["400,000,000 objects", "number-swap"]], "Over 40,000."),
          SL("L'Anse aux Meadows had...", "eight buildings", [["eight castles", "material-guess"], ["80 buildings", "number-swap"]], "Eight buildings."),
          SL("L'Anse aux Meadows is in...", "Canada", [["Norway", "place-swap"], ["England", "place-swap"]], "Newfoundland."),
          SL("Coppergate is in...", "York, England", [["Newfoundland", "place-swap"], ["Iceland", "place-swap"]], "York.")] }
      ] } }, [
        Q("How long did the Viking Age last, 793 to 1066?", "About 273 years", [["About 27 years", "calc-slip"], ["About 2,730 years", "calc-slip"]], "273.", "EH-LIND"),
        Q("How many objects came from Coppergate?", "Over 40,000", [["Over 40", "number-swap"], ["Over 4 million", "number-swap"]], "40,000.", "YAT-JORVIK"),
        Q("Which find showed iron working at L'Anse aux Meadows?", "Iron slag", [["A steel bridge", "time-direction"], ["A pottery oven", "material-guess"]], "Slag.", "PARKS-LANSE"),
        Q("How many buildings did L'Anse aux Meadows have?", "Eight", [["Eighty", "number-swap"], ["Two", "number-swap"]], "Eight.", "PARKS-LANSE"),
        Q("What were the buildings made of?", "Sod over a wooden frame", [["Glass", "material-guess"], ["Stone blocks", "material-guess"]], "Sod.", "PARKS-LANSE"),
        Q("How many visitors has the Jorvik Viking Centre had?", "Over 20 million", [["20 thousand", "calc-slip"], ["2 billion", "calc-slip"]], "20 million.", "YAT-JORVIK", true)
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
        Q("What is 2026 minus 793?", "1,233", [["2,819", "calc-slip"], ["1,333", "calc-slip"]], "1,233.", "EH-LIND"),
        Q("What is 1066 minus 793?", "273", [["373", "calc-slip"], ["263", "calc-slip"]], "273.", "EH-LIND"),
        Q("What is 1981 minus 1976?", "5", [["15", "calc-slip"], ["50", "calc-slip"]], "5.", "YAT-JORVIK"),
        Q("What is 2026 minus 1984?", "42", [["52", "calc-slip"], ["32", "calc-slip"]], "42.", "YAT-JORVIK"),
        Q("What is 1016 minus 793?", "223", [["233", "calc-slip"], ["213", "calc-slip"]], "223.", "EH-LIND"),
        Q("What is 878 minus 866?", "12", [["22", "calc-slip"], ["2", "calc-slip"]], "12.", "HA-VIK", true)
      ]),
      lv(8, "interpret", "two-sites", [
        { say: "Compare two Viking sites. Jorvik in York is a town. L'Anse aux Meadows in Newfoundland is a small camp.", svg: tpCards("Two sites", [["Jorvik", "A town in England"], ["L'Anse aux Meadows", "A camp in Canada"]]), fact: "L'Anse aux Meadows lies at the northern tip of Newfoundland, Canada.", words: [["camp", "a temporary place to stay"]] },
        { say: "At L'Anse aux Meadows there were eight buildings of sod over a wooden frame.", svg: tpBars("Buildings", [["L'Anse aux Meadows", 8, "#8a4a9e"]], 10, ""), fact: "Eight buildings of sod over a wooden frame were found.", words: [["frame", "a structure that holds something up"]] },
        { say: "Finds included a bronze pin, a bone needle and iron slag from smelting.", svg: tpCards("Finds", [["Bronze pin", "Fastening"], ["Bone needle", "Sewing"], ["Iron smelting", "Making iron"]]), predict: P("What did they find at L'Anse aux Meadows?", ["A bronze pin and a bone needle", "A castle", "A railway"], 0, "Norse objects."), fact: "Finds included a bronze pin, a bone needle and iron slag from smelting.", words: [["smelting", "heating rock to get metal"]] },
        { say: "Helge and Anne Stine Ingstad dug there from 1961 to 1968.", svg: tpStrip("Years", 1955, 1975, [["Ingstad dig", 1961, 1968, "#c8761f"]], [["1961", 1961], ["1968", 1968]]), fact: "Helge and Anne Stine Ingstad excavated from 1961 to 1968.", words: [["excavation", "a careful dig"]] },
        { say: "Tree rings in 2021 gave a date of 1021. Radiocarbon alone gives 990 to 1050.", svg: tpStrip("Years AD", 960, 1080, [["Radiocarbon range", 990, 1050, "#8a4a9e"]], [["1021", 1021]]), fact: "A 2021 study using tree rings pinpointed 1021.", words: [["tree ring", "a layer of growth in a tree"]] }
      ], { engine: "sort", cfg: { title: "Jorvik or L'Anse aux Meadows?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "One is in England, one is in Canada.",
        bins: [{ id: "york", label: "Jorvik (York)" }, { id: "nfld", label: "L'Anse aux Meadows" }],
        items: [{ id: "coppergate", label: "Over 40,000 objects", icon: "block", bin: "york" }, { id: "pens", label: "Animal pens and workshops", icon: "home", bin: "york" }, { id: "sod", label: "Eight sod buildings", icon: "home", bin: "nfld" }, { id: "pin", label: "A bronze fastening pin", icon: "beads", bin: "nfld" }, { id: "rings", label: "A date from tree rings", icon: "ruler", bin: "nfld" }] } }, [
        Q("Where is L'Anse aux Meadows?", "Newfoundland, Canada", [["Norway", "place-swap"], ["Wales", "place-swap"]], "Canada.", "PARKS-LANSE"),
        Q("Who excavated it from 1961 to 1968?", "Helge and Anne Stine Ingstad", [["Basil Brown", "person-swap"], ["Peter Addyman", "person-swap"]], "The Ingstads.", "CANENC-LANSE"),
        Q("What were the buildings made of?", "Sod over a wooden frame", [["Glass and steel", "material-guess"], ["Marble", "material-guess"]], "Sod.", "PARKS-LANSE"),
        Q("Which date did tree rings pinpoint in 2021?", "1021", [["1201", "number-swap"], ["1921", "number-swap"]], "1021.", "NATURE-1021"),
        Q("What does smelting mean?", "Heating rock to get metal", [["Painting a boat", "word-guess"], ["Weaving cloth", "word-guess"]], "Heating rock.", "PARKS-LANSE"),
        Q("What range does radiocarbon give for L'Anse aux Meadows?", "990 to 1050", [["99 to 105", "number-swap"], ["1990 to 2050", "number-swap"]], "990 to 1050.", "NATURE-1021", true)
      ]),
      lv(9, "distinguish", "claims-about-vikings", [
        { say: "Claim: L'Anse aux Meadows is Vinland. Experts say it is disputed.", svg: tpCards("A claim", [["Vinland", "Named in sagas"], ["L'Anse aux Meadows", "Disputed link"]]), fact: "Whether L'Anse aux Meadows is the sagas' Vinland is disputed.", words: [["saga", "an old Norse story"]] },
        { say: "Claim: the camp lasted a century. Another idea says about 20 years. Another says a temporary boat repair base.", svg: tpCards("How long?", [["Up to a century", "A 2019 study"], ["About 20 years", "Steinberg"], ["Boat repair base", "Barraclough"]]), predict: P("Is it settled how long the camp was used?", ["No, it is not settled", "Yes, 1,000 years", "Yes, one week"], 0, "Not settled."), fact: "How long L'Anse aux Meadows was occupied is not settled.", words: [["occupied", "lived in or used"]] },
        { say: "Claim: the Viking Age ended with the Norman conquest. The page says 1066 is taken as the end because of Stamford Bridge.", svg: tpCards("1066", [["Stamford Bridge", "Hardrada dies"], ["Often taken as the end", "Viking Age"]]), predict: P("Why is 1066 taken as the end?", ["Stamford Bridge, where Hardrada died", "The Norman conquest", "A flood"], 0, "Stamford Bridge."), fact: "1066 is often taken as the end because of Stamford Bridge, but one source gives about 800 to 1150.", words: [["conquest", "taking a land by force"]] },
        { say: "Claim: the Vikings only raided. But longships also served traders. Knarrs carried goods.", svg: tpChain(["Raiders", "Traders", "Settlers"]), fact: "Knarr ships were used for trade.", words: [["only", "and nothing else"]] },
        { say: "A careful historian asks who says so and how sure they are.", svg: tpChain(["Read the claim", "Find the source", "Check other sources", "Say how sure"]), fact: "The identification with the sagas' sites is disputed.", words: [["source", "where information comes from"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Ravi says: It is certain that L'Anse aux Meadows is Vinland.", "Is Ravi right?", "No, the link to Vinland is disputed", [["Yes, certain", "overclaim"], ["Yes, in 1066", "number-swap"]], "Disputed.", "CANENC-LANSE"),
        CL("Nora says: The Vikings reached North America in 1492.", "Is Nora right?", "No, the site dates to about 1000, with 1021 from tree rings", [["Yes, in 1492", "number-swap"], ["Yes, in 793", "number-swap"]], "About 1000.", "NATURE-1021"),
        CL("Tom says: Vikings never traded, they only raided.", "Is Tom right?", "No, they were also traders, with ships called knarrs", [["Yes, only raids", "overclaim"], ["Yes, no ships", "false-certainty"]], "Traders too.", "BBC-VIK")
      ] } }, [
        Q("Is the link between L'Anse aux Meadows and Vinland settled?", "No, it is disputed", [["Yes, fully settled", "overclaim"], ["Yes, in a saga", "overclaim"]], "Disputed.", "CANENC-LANSE"),
        Q("What date did tree rings give?", "1021", [["1201", "number-swap"], ["1921", "number-swap"]], "1021.", "NATURE-1021"),
        Q("Why is 1066 often taken as the end of the Viking Age?", "Because of Stamford Bridge", [["Because of a flood", "false-certainty"], ["Because of a plague", "false-certainty"]], "Stamford Bridge.", "BBC-VIK"),
        Q("Who died at Stamford Bridge in 1066?", "Harald Hardrada of Norway", [["Alfred", "person-swap"], ["Cnut", "person-swap"]], "Hardrada.", "EH-KIDS"),
        Q("Is the exact length of use of L'Anse aux Meadows known?", "No, sources give only rough lengths", [["Yes, one day", "overclaim"], ["Yes, exactly a century", "overclaim"]], "Only rough.", "CANENC-LANSE"),
        Q("What is a saga?", "An old Norse story", [["A kind of ship", "word-guess"], ["A law", "word-guess"]], "A story.", "CANENC-LANSE", true)
      ]),
      lv(10, "imagine", "a-day-in-jorvik", [
        { say: "Imagine a morning in Jorvik about AD 900. Timber houses line the streets.", svg: vkTownSVG("Jorvik", 0), fact: "Timber buildings of Viking Jorvik were found at Coppergate.", words: [["imagine", "to picture in your mind"]] },
        { say: "In the workshops people make things. The dig found workshops and animal pens beside the houses.", svg: vkTownSVG("Workshops and pens", 0), predict: P("What was found beside houses?", ["Workshops and animal pens", "Aeroplane hangars", "Cinemas"], 0, "Workshops and pens."), fact: "Finds included workshops, animal pens and a cesspit.", words: [["pen", "a small fenced area for animals"]] },
        { say: "Leather and cloth survived in waterlogged soil. They show people wore sewn clothes and shoes.", svg: vkTownSVG("Leather and cloth", 1), fact: "Wood, leather, textiles and plant and animal remains survived.", words: [["textile", "cloth"]] },
        { say: "Iron tools, shoes and bone skates show how people lived. More than 40,000 objects were found.", svg: tpBars("Objects found", [["Coppergate", 40000, "#c8761f"]], 45000, ""), fact: "Artefacts included iron tools, shoes and bone skates.", words: [["trader", "a person who buys and sells"]] },
        { say: "Ships on the river bring goods from far away. Jorvik was part of the Viking trade routes.", svg: vkShipSVG("A ship on the river", 2), fact: "Longships let raiders and traders reach far up rivers.", words: [["river", "a long flowing stream"]] }
      ], { engine: "explain", cfg: { title: "A day in Jorvik", hint: "Use what the dig found.", cases: [
        { story: "What might a morning in Jorvik have been like?", slots: [
          SL("Houses were made of...", "timber", [["glass", "material-guess"], ["steel", "material-guess"]], "Timber."),
          SL("Animals were kept in...", "pens", [["garages", "time-direction"], ["towers", "time-direction"]], "Animal pens."),
          SL("Cloth survived in...", "waterlogged soil", [["dry sand", "false-certainty"], ["ice", "false-certainty"]], "Waterlogged soil."),
          SL("Goods arrived by...", "ship on the river", [["aeroplane", "time-direction"], ["lorry", "time-direction"]], "Longships.")] },
        { story: "What can we say about Jorvik from the finds?", slots: [
          SL("The dig found over...", "40,000 objects", [["40 objects", "number-swap"], ["4 objects", "number-swap"]], "Over 40,000."),
          SL("They include iron tools, shoes and...", "bone skates", [["rockets", "time-direction"], ["tablets", "time-direction"]], "Iron tools, shoes, bone skates."),
          SL("The dig took place in...", "Coppergate", [["Canterbury", "place-swap"], ["Hedeby", "place-swap"]], "York."),
          SL("It ran from...", "1976 to 1981", [["1066 to 1081", "number-swap"], ["1867 to 1881", "number-swap"]], "1976 to 1981.")] }
      ] } }, [
        Q("What were Jorvik's houses made of?", "Timber", [["Glass", "material-guess"], ["Steel", "material-guess"]], "Timber.", "OAK-YORK"),
        Q("What did the dig find for animals?", "Animal pens", [["Aeroplane hangars", "time-direction"], ["Cinemas", "time-direction"]], "Pens.", "OAK-YORK"),
        Q("What kept leather from rotting?", "Waterlogged soil", [["Dry sand", "false-certainty"], ["Snow", "false-certainty"]], "Waterlogged.", "OAK-YORK"),
        Q("What were Viking ice skates made from?", "Animal bone", [["Steel", "material-guess"], ["Glass", "material-guess"]], "Bone.", "OAK-YORK"),
        Q("What does textile mean?", "Cloth", [["Metal", "word-guess"], ["Wood", "word-guess"]], "Cloth.", "NC-Y56-HIS"),
        Q("How did goods reach Jorvik?", "By longship and knarr on rivers", [["By aeroplane", "time-direction"], ["By lorry", "time-direction"]], "Ships.", "DHM-SHIP", true)
      ]),
      lv(11, "connect", "to-stamford-bridge", [
        { say: "Follow the story. 793: Lindisfarne. 866: Jorvik. 878: Alfred wins at Edington.", svg: tpChain(["793: Lindisfarne", "866: Jorvik", "878: Edington"]), fact: "Alfred won a decisive victory at Edington in 878.", words: [["decisive", "settling the result"]] },
        { say: "A treaty divided the land. Alfred also built burhs, fortified towns. A list called the Burghal Hidage names thirty-three.", svg: tpBars("Burhs", [["Burghal Hidage list", 33, "#2f5fd0"]], 40, ""), predict: P("How many burhs does the Burghal Hidage list?", ["33", "3", "330"], 0, "33."), fact: "The Burghal Hidage lists thirty-three burhs, fortified towns built to defend Wessex.", words: [["burh", "a fortified Anglo-Saxon town"]] },
        { say: "In 1016 Cnut won England by conquest. A Danish king ruled the English.", svg: tpChain(["Alfred's burhs", "Kings of England", "1016: Cnut"]), predict: P("Who won England in 1016?", ["Cnut", "Alfred", "Hardrada"], 0, "Cnut."), fact: "Cnut won England through conquest in 1016.", words: [["conquer", "to take by force"]] },
        { say: "In 1066 Harald Hardrada of Norway invaded. He died at Stamford Bridge, and Harold Godwinson won.", svg: tpCards("1066", [["Hardrada", "Died"], ["Harold Godwinson", "Won"]]), fact: "Harald Hardrada of Norway died at Stamford Bridge in 1066, where Harold Godwinson defeated the invasion.", words: [["invasion", "entering a country by force"]] },
        { say: "Because of this battle 1066 is often taken as the end of the Viking Age.", svg: tpChain(["793", "866", "1016", "1066"]), fact: "1066 is often taken as the end because of Stamford Bridge, but one source gives about 800 to 1150.", words: [["end", "the finish"]] }
      ], { engine: "predict", cfg: { title: "To Stamford Bridge", beats: [
        { say: "A raid starts the age.", svg: tpCards("793", [["?", "?"]]), reveal: tpCards("793", [["Lindisfarne", "Raided"]]), predict: P("What place was raided in 793?", ["Lindisfarne", "Rome", "Athens"], 0, "Lindisfarne.") },
        { say: "A king wins the crown.", svg: tpCards("1016", [["?", "?"]]), reveal: tpCards("1016", [["Cnut", "Wins England"]]), predict: P("Who won England in 1016?", ["Cnut", "Offa", "Raedwald"], 0, "Cnut.") },
        { say: "A battle ends the age.", svg: tpCards("1066", [["?", "?"]]), reveal: tpCards("1066", [["Stamford Bridge", "Hardrada dies"]]), predict: P("Which battle is often taken as the end?", ["Stamford Bridge", "Edington", "Troy"], 0, "Stamford Bridge.") }
      ] } }, [
        Q("Who won England in 1016?", "Cnut", [["Alfred", "person-swap"], ["Hardrada", "person-swap"]], "Cnut.", "EH-KIDS"),
        Q("Who died at Stamford Bridge?", "Harald Hardrada", [["Cnut", "person-swap"], ["Alfred", "person-swap"]], "Hardrada.", "EH-KIDS"),
        Q("Who defeated the invasion in 1066?", "Harold Godwinson", [["Alfred", "person-swap"], ["Guthrum", "person-swap"]], "Harold Godwinson.", "EH-KIDS"),
        Q("What were burhs?", "Fortified towns", [["Ships", "word-guess"], ["Coins", "word-guess"]], "Burhs.", "BBC-VIK"),
        Q("Which list names Alfred's burhs?", "The Burghal Hidage", [["The Domesday Book", "word-guess"], ["The Magna Carta", "word-guess"]], "Burghal Hidage.", "BROOKES-BURH"),
        Q("What does invasion mean?", "Entering a country by force", [["A friendly visit", "word-guess"], ["A trade deal", "word-guess"]], "By force.", "NC-Y56-HIS", true)
      ]),
      lv(12, "synthesise", "what-we-know", [
        { say: "Sort recorded events from open questions. Lindisfarne on 8 June 793 is recorded.", svg: tpStrip("Years AD", 700, 1100, [["Viking Age", 793, 1066, "#2f5fd0"]], [["793", 793], ["1066", 1066]]), fact: "The Lindisfarne raid was on 8 June 793.", words: [["recorded", "written down at the time"]] },
        { say: "The Jorvik kingdom from 866 and Stamford Bridge in 1066 are recorded too.", svg: tpChain(["866", "1016", "1066"]), fact: "Cnut won England in 1016.", words: [["event", "something that happens"]] },
        { say: "Whether L'Anse aux Meadows is Vinland is open. So is exactly how long it was used.", svg: tpCards("Open questions", [["Vinland link", "Disputed"], ["How long used", "Not settled"]]), predict: P("What is still debated?", ["Vinland and how long the camp was used", "That Lindisfarne was raided", "That Cnut won in 1016"], 0, "Those are open."), fact: "One source says the camp was used for about a decade, but the exact length is open.", words: [["open", "not yet settled"]] },
        { say: "Even a firm site has uncertain numbers. The tree-ring date of 1021 narrows the radiocarbon range of 990 to 1050.", svg: tpStrip("Years AD", 960, 1080, [["Range", 990, 1050, "#8a4a9e"]], [["1021", 1021]]), fact: "A 2021 study pinpointed 1021 from tree rings.", words: [["narrow", "to make smaller"]] },
        { say: "So the Vikings were raiders, traders and settlers. Dates are firm. Some questions are still open.", svg: tpChain(["Raiders", "Traders", "Settlers", "Open questions"]), fact: "Over 40,000 objects were recovered at Coppergate.", words: [["evidence", "clues that show what is true"]] }
      ], { engine: "sort", cfg: { title: "Recorded or open?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Dated battles are recorded. Identifications and spans are debated.",
        bins: [{ id: "rec", label: "Recorded" }, { id: "open", label: "Open question" }],
        items: [{ id: "lind", label: "Lindisfarne raided on 8 June 793", icon: "paper", bin: "rec" }, { id: "stam", label: "Hardrada died at Stamford Bridge in 1066", icon: "paper", bin: "rec" }, { id: "cnut", label: "Cnut won England in 1016", icon: "paper", bin: "rec" }, { id: "vinland", label: "L'Anse aux Meadows is Vinland", icon: "pen", bin: "open" }, { id: "span", label: "Exactly how long the camp was used", icon: "ruler", bin: "open" }] } }, [
        Q("Which of these is recorded?", "Lindisfarne was raided in 793", [["L'Anse aux Meadows is certainly Vinland", "overclaim"], ["The camp lasted exactly a century", "overclaim"]], "Recorded.", "EH-LIND"),
        Q("Which is still debated?", "Whether L'Anse aux Meadows is Vinland", [["That Cnut won in 1016", "false-certainty"], ["That Alfred won at Edington", "false-certainty"]], "Disputed.", "CANENC-LANSE"),
        Q("Which battle is often taken to end the Viking Age?", "Stamford Bridge", [["Edington", "place-swap"], ["Troy", "place-swap"]], "1066.", "BBC-VIK"),
        Q("Who won England in 1016?", "Cnut", [["Alfred", "person-swap"], ["Offa", "person-swap"]], "Cnut.", "EH-KIDS"),
        Q("What narrowed the date of L'Anse aux Meadows?", "Tree rings", [["A coin", "material-guess"], ["A diary", "material-guess"]], "Tree rings.", "NATURE-1021"),
        Q("What does open question mean?", "Not yet settled", [["Easy to answer", "word-guess"], ["Not allowed", "word-guess"]], "Not settled.", "NC-Y56-HIS", true)
      ])
    ]
  });
})();
