// Social studies journey: stops in date order. Each stop opens with the time machine.
// Every fact on a stop carries a source. Lessons for each stop are still to be written.
const STOPS = [
  {
    id: "dorset", topic: "his-deep", title: "Dinosaurs and deep time", place: "Jurassic Coast, England", lat: 50.62, lon: -2.25,
    ago: 150000000, calendar: "about 150 million years ago", agoText: "about 150 million years ago",
    arrive: "You have arrived on the Dorset coast, in England. It is about 150 million years ago, in the age of the dinosaurs. The rocks here were laid down over about 185 million years.",
    sources: [
      { id: "UNESCO-1029", text: "UNESCO World Heritage Centre, Dorset and East Devon Coast: the cliffs show about 185 million years of Earth's history (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/1029/" },
      { id: "NHM-PERIODS", text: "Natural History Museum, When did dinosaurs live: the Jurassic Period was 201 to 145 million years ago (checked 21 Dec 2026).", url: "https://www.nhm.ac.uk/discover/when-did-dinosaurs-live.html" }
    ]
  },
  {
    id: "lascaux", topic: "his-early", title: "Early humans", place: "Lascaux, France", lat: 45.05, lon: 1.17,
    ago: 17000, calendar: "about 15,000 BC", agoText: "about 17,000 years ago",
    arrive: "You have arrived at the Lascaux cave in France. It is about 17,000 years ago, and early humans are painting animals on the walls.",
    sources: [
      { id: "WHE-LASCAUX", text: "World History Encyclopedia, Lascaux Cave: a Palaeolithic cave in the Dordogne, France, with close to 600 paintings, mostly of animals (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Lascaux_Cave/" },
      { id: "MENTAL-LASCAUX", text: "Mental Floss, 12 facts about the Lascaux cave paintings: they date from roughly 17,000 years ago (secondary source; checked 21 Dec 2026).", url: "https://www.mentalfloss.com/art/lascaux-cave-paintings-facts" }
    ]
  },
  {
    id: "skara", topic: "his-skara", title: "Skara Brae", place: "Skara Brae, Orkney", lat: 59.05, lon: -3.34,
    ago: 5000, calendar: "about 3000 BC", agoText: "about 5,000 years ago",
    arrive: "You have arrived at Skara Brae, on Orkney in Scotland. It is about 5,000 years ago, and a village of stone houses stands beside a loch.",
    sources: [
      { id: "HES-HIST", text: "Historic Environment Scotland, Skara Brae history: the village was built about 5,000 years ago, an inland village beside a freshwater loch (checked 22 Dec 2026).", url: "https://www.historicenvironment.scot/visit-a-place/places/skara-brae/history/" }
    ]
  },
  {
    id: "egypt", topic: "his-egypt", title: "Ancient Egypt", place: "Giza, Egypt", lat: 29.98, lon: 31.13,
    ago: 4500, calendar: "about 2500 BC", agoText: "about 4,500 years ago",
    arrive: "You have arrived in Giza, in Egypt. It is about 4,500 years ago, and the great pyramids are being built.",
    sources: [
      { id: "NG-GIZA", text: "National Geographic, How were the Pyramids of Giza built: the Giza pyramids were built some 4,500 years ago in the Old Kingdom (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/history/article/giza-pyramids" },
      { id: "WHE-GIZA", text: "World History Encyclopedia: the Great Pyramid of Giza was built about 2560 BCE as the tomb of Pharaoh Khufu (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Great_Pyramid_of_Giza/" }
    ]
  },
  {
    id: "indus", topic: "his-indus", title: "The Indus Valley", place: "Mohenjo-daro, Pakistan", lat: 27.33, lon: 68.14,
    ago: 4500, calendar: "about 2500 BC", agoText: "about 4,500 years ago",
    arrive: "You have arrived at Mohenjo-daro, in Pakistan. It is about 4,500 years ago, and this is one of the first great cities of the Indus Valley.",
    sources: [
      { id: "UNESCO-138", text: "UNESCO World Heritage Centre, Moenjodaro: the Indus civilisation flourished between 2,500 and 1,500 BC in the Indus valley (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/138" },
      { id: "NG-INDUS", text: "National Geographic Education, Life in ancient cities: the Indus civilisation lay in what is now Pakistan and northwest India (checked 21 Dec 2026).", url: "https://www.nationalgeographic.org/article/life-ancient-cities/7th-grade" }
    ]
  },
  {
    id: "sumer", topic: "his-sumer", title: "Ancient Sumer", place: "Ur, Iraq", lat: 30.96, lon: 46.1,
    ago: 4100, calendar: "about 2100 BC", agoText: "about 4,100 years ago",
    arrive: "You have arrived at Ur, in Iraq. It is about 4,100 years ago, and the great ziggurat is being built.",
    sources: [
      { id: "MET-UR", text: "Metropolitan Museum of Art, Ur: the Ziggurat: around 2100 BC Ur-Nammu of Ur built many temples including ziggurats (checked 21 Dec 2026).", url: "https://www.metmuseum.org/essays/ur-the-ziggurat" },
      { id: "NG-SUMER", text: "National Geographic, The invention of Sumer: Sumer lay between the Tigris and Euphrates rivers some 5,000 years ago (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/premium/article/invention-sumer-cradle-civilization-tigris-euphrates" }
    ]
  },
  {
    id: "shang", topic: "his-shang", title: "Shang China", place: "Anyang, China", lat: 36.12, lon: 114.34,
    ago: 3200, calendar: "about 1200 BC", agoText: "about 3,200 years ago",
    arrive: "You have arrived at Anyang, in China. It is about 3,200 years ago, and the Shang kings rule beside the Yellow River.",
    sources: [
      { id: "HIST-SHANG", text: "History.com, Everyday objects of the Shang dynasty: Anyang was the Shang capital and the Shang civilisation was some 3,200 years old at its peak (checked 21 Dec 2026).", url: "https://www.history.com/articles/everyday-objects-shang-dynasty" },
      { id: "SPICE-SHANG", text: "Stanford SPICE, The Shang Dynasty 1600 to 1050 BCE: the Shang core lay in northern Henan (checked 21 Dec 2026).", url: "https://fsi.stanford.edu/docs/the_shang_dynasty_1600_to_1050_bce" }
    ]
  },
  {
    id: "mustfarm", topic: "his-bronze-iron", title: "Bronze and Iron Age Britain", place: "Must Farm, Cambridgeshire", lat: 52.55, lon: -0.1,
    ago: 2850, calendar: "about 850 BC", agoText: "about 2,850 years ago",
    arrive: "You have arrived in the Fens of eastern England, about 2,850 years ago. A village of round wooden houses stands on stilts above a slow river.",
    sources: [
      { id: "CAM-MUSTFARM", text: "University of Cambridge, Must Farm: a late Bronze Age settlement dating to around 850 BC, with roundhouses on stilts above a slow-moving river (checked 22 Dec 2026).", url: "https://www.cam.ac.uk/stories/must-farm-prehistoric-stilt-house-dwellers" }
    ]
  },
  {
    id: "greece", topic: "his-greece", title: "Ancient Greece", place: "Athens, Greece", lat: 37.97, lon: 23.73,
    ago: 2450, calendar: "about 430 BC", agoText: "about 2,450 years ago",
    arrive: "You have arrived in Athens, in Greece. It is about 2,450 years ago, and the Parthenon has just been finished on the hill above the city.",
    sources: [
      { id: "WHE-GREECE", text: "World History Encyclopedia, Greece: the Parthenon was built on the Acropolis in Athens from 447 to 432 BCE (checked 21 Dec 2026).", url: "https://www.worldhistory.org/greece/" }
    ]
  },
  {
    id: "terracotta", topic: "his-china", title: "Zhou to Han China", place: "Lintong, near Xi'an, China", lat: 34.38, lon: 109.27,
    ago: 2230, calendar: "about 210 BC", agoText: "about 2,230 years ago",
    arrive: "You have arrived near Xi'an in north China, about 2,230 years ago. Workers are burying a great army of clay beside the first emperor's tomb.",
    sources: [
      { id: "WIKI-TERRA", text: "Wikipedia, Terracotta Army: work on the mausoleum began in 246 BC and the army was buried around 210 to 209 BC (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Terracotta_Army" }
    ]
  },
  {
    id: "rome", topic: "his-rome", title: "Ancient Rome", place: "Rome, Italy", lat: 41.89, lon: 12.49,
    ago: 1950, calendar: "about AD 80", agoText: "about 1,950 years ago",
    arrive: "You have arrived in Rome, in Italy. It is about 1,950 years ago, and the great Colosseum has just opened.",
    sources: [
      { id: "WHE-ROME-TL", text: "World History Encyclopedia, Rome timeline: the Colosseum was officially opened by Titus in 80 CE (checked 21 Dec 2026).", url: "https://www.worldhistory.org/timeline/Rome/" },
      { id: "NC-KS2-HIS", text: "National Curriculum in England, history, key stage 2: the Roman Empire and its impact on Britain (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" }
    ]
  },
  {
    id: "suttonhoo", topic: "his-anglosaxon", title: "The Anglo-Saxons", place: "Sutton Hoo, Suffolk", lat: 52.09, lon: 1.34,
    ago: 1400, calendar: "about AD 625", agoText: "about 1,400 years ago",
    arrive: "You have arrived beside the river Deben in Suffolk, about 1,400 years ago. A great ship lies in a pit, ready for a king's burial.",
    sources: [
      { id: "BM-SUTTON", text: "British Museum, Who was buried at Sutton Hoo: a ship 27 m long was buried with a chamber of treasure at Sutton Hoo in Suffolk, and the burial is dated to the early 7th century (checked 25 Dec 2026).", url: "https://www.britishmuseum.org/explore/highlights/article_index/w/who_was_buried_at_sutton_hoo.aspx" }
    ]
  },
  {
    id: "baghdad", topic: "his-baghdad", title: "Abbasid Baghdad", place: "Baghdad, Iraq", lat: 33.34, lon: 44.34,
    ago: 1200, calendar: "about AD 800", agoText: "about 1,200 years ago",
    arrive: "You have arrived beside the river Tigris in Iraq, about 1,200 years ago. Boats unload below a great round city, the capital of the Abbasid caliphs.",
    sources: [
      { id: "WIKI-BAGHDAD", text: "Wikipedia, Baghdad: founded 30 July 762 by Caliph al-Mansur on the Tigris (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Baghdad" }
    ]
  },
  {
    id: "lindisfarne", topic: "his-vikings", title: "The Vikings", place: "Jorvik, now York, England", lat: 53.96, lon: -1.08,
    ago: 1100, calendar: "about AD 900", agoText: "about 1,100 years ago",
    arrive: "You have arrived in Jorvik, the Viking name for York, about 1,100 years ago. Timber houses stand beside a river where longships tie up.",
    sources: [
      { id: "WIKI-JORVIK", text: "Wikipedia, Jorvik Viking Centre: excavation at Coppergate, York, 1976 to 1981, with timber buildings from around 900 AD (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Jorvik_Viking_Centre" }
    ]
  },
  {
    id: "maya", topic: "his-maya", title: "The Maya", place: "Chichén Itzá, Mexico", lat: 20.68, lon: -88.57,
    ago: 1100, calendar: "about AD 900", agoText: "about 1,100 years ago",
    arrive: "You have arrived at Chichén Itzá, in Mexico. It is about 1,100 years ago, and this is one of the great Maya cities.",
    sources: [
      { id: "NC-Y56-HIS", text: "National Curriculum in England, history: Mayan civilisation c. AD 900 is one of three non-European society options (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
      { id: "UNESCO-483", text: "UNESCO World Heritage Centre: Chichén Itzá was one of the greatest Mayan centres of the Yucatán peninsula (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/483/" }
    ]
  },
  {
    id: "heian", topic: "his-japan", title: "Early Japan", place: "Heian-kyo, now Kyoto, Japan", lat: 35.01, lon: 135.77,
    ago: 1025, calendar: "about AD 1000", agoText: "about 1,025 years ago",
    arrive: "You have arrived in Heian-kyo, now called Kyoto, about 1,025 years ago. Poets and calligraphers fill the court, and a long story is being written.",
    sources: [
      { id: "WIKI-HEIAN", text: "Wikipedia, Heian period: 794 to 1185; the capital moved to Heian-kyo in 794 and The Tale of Genji was written in 1000 to 1008 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Heian_period" }
    ]
  },
  {
    id: "hastings", topic: "his-normans", title: "The Norman Conquest", place: "Battle, East Sussex, England", lat: 50.91, lon: 0.49,
    ago: 960, calendar: "14 October AD 1066", agoText: "960 years ago",
    arrive: "You have arrived on a hill in Sussex, 960 years ago. English soldiers stand in a long shield wall while Norman horsemen gather below.",
    sources: [
      { id: "WIKI-HASTINGS", text: "Wikipedia, Battle of Hastings: fought on 14 October 1066 near present-day Battle, East Sussex (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Battle_of_Hastings" }
    ]
  },
  {
    id: "tower", topic: "his-castles", title: "Castles", place: "Tower of London, England", lat: 51.51, lon: -0.08,
    ago: 950, calendar: "about AD 1078", agoText: "about 950 years ago",
    arrive: "You have arrived beside the river Thames in London, about 950 years ago. A great new white tower is rising above the city.",
    sources: [
      { id: "WIKI-TOWER", text: "Wikipedia, Tower of London: the White Tower is usually considered to have begun in 1078 under Bishop Gundulf (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Tower_of_London" }
    ]
  },
  {
    id: "magna", topic: "his-magna", title: "Magna Carta and King John", place: "Runnymede, Surrey, England", lat: 51.44, lon: -0.56,
    ago: 811, calendar: "15 June AD 1215", agoText: "811 years ago",
    arrive: "You have arrived in a water-meadow by the River Thames, 811 years ago. A king and his rebel barons are about to agree a charter.",
    sources: [
      { id: "WIKI-MAGNA", text: "Wikipedia, Magna Carta: sealed on 15 June 1215 at Runnymede near Windsor (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Magna_Carta" }
    ]
  },
  {
    id: "inca", topic: "his-inca", title: "The Incas", place: "Machu Picchu, Peru", lat: -13.16, lon: -72.55,
    ago: 575, calendar: "about AD 1450", agoText: "about 575 years ago",
    arrive: "You have arrived at Machu Picchu, in Peru. It is about 575 years ago, and the Inca are building a city in the clouds.",
    sources: [
      { id: "NG-KIDS-INCA", text: "National Geographic Kids, Inca civilization: Machu Picchu was ordered built around 1450 (checked 21 Dec 2026).", url: "https://kids.nationalgeographic.com/history/article/inca-civilization" },
      { id: "WHE-INCA", text: "World History Encyclopedia, Inca Civilization: the Inca civilisation flourished in ancient Peru between about 1400 and 1533 CE (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Inca" }
    ]
  },
  {
    id: "benin", topic: "his-benin", title: "The Kingdom of Benin", place: "Edo, now Benin City, Nigeria", lat: 6.34, lon: 5.63,
    ago: 550, calendar: "about AD 1470", agoText: "about 550 years ago",
    arrive: "You have arrived in the city of Edo, in what is now southern Nigeria, about 550 years ago. A great earth wall and a deep moat ring the capital of the Obas.",
    sources: [
      { id: "WIKI-BENIN", text: "Wikipedia, Kingdom of Benin: capital Edo, now Benin City, southern Nigeria; Ewuare came to power in 1440 and around 1470 the capital was renamed Edo (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Kingdom_of_Benin" }
    ]
  },
  {
    id: "roses", topic: "his-roses", title: "The Wars of the Roses", place: "Bosworth, Leicestershire, England", lat: 52.61, lon: -1.41,
    ago: 541, calendar: "22 August AD 1485", agoText: "541 years ago",
    arrive: "You have arrived in the English countryside, 541 years ago. Two armies face each other. One carries a white rose and the other a red rose.",
    sources: [
      { id: "WIKI-BOSWORTH", text: "Wikipedia, Battle of Bosworth Field: 22 August 1485 near Market Bosworth, Leicestershire; the exact site is disputed (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Battle_of_Bosworth_Field" }
    ]
  },
  {
    id: "aztec", topic: "his-aztec", title: "The Aztecs", place: "Tenochtitlan, Mexico", lat: 19.43, lon: -99.13,
    ago: 525, calendar: "about AD 1500", agoText: "about 525 years ago",
    arrive: "You have arrived in Tenochtitlan, in Mexico. It is about 525 years ago, and the great island city is full of canals and floating gardens.",
    sources: [
      { id: "WHE-AZTEC", text: "World History Encyclopedia, Aztec Civilization: Tenochtitlan had at least 200,000 inhabitants by the early 16th century (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Aztec_Empire/" }
    ]
  },
  {
    id: "tudors", topic: "his-tudors", title: "The Tudors", place: "Hampton Court Palace, Surrey, England", lat: 51.40, lon: -0.34,
    ago: 486, calendar: "about AD 1540", agoText: "about 486 years ago",
    arrive: "You have arrived at a great red-brick palace by the Thames, about 486 years ago. King Henry VIII is at court and a new Church of England is taking shape.",
    sources: [
      { id: "WIKI-HENRY8", text: "Wikipedia, Henry VIII: king from 22 April 1509 to 28 January 1547; he improved Hampton Court Palace (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Henry_VIII" }
    ]
  },
  {
    id: "moscow", topic: "his-russia", title: "Russia: Rus to Catherine", place: "Moscow, Russia", lat: 55.75, lon: 37.62,
    ago: 480, calendar: "AD 1547", agoText: "about 480 years ago",
    arrive: "You have arrived in Moscow on 16 January 1547, about 480 years ago. A young ruler named Ivan is being crowned the first Tsar of all Russia.",
    sources: [
      { id: "WIKI-IVAN", text: "Wikipedia, Ivan the Terrible: crowned first Tsar of all Russia on 16 January 1547 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Ivan_the_Terrible" }
    ]
  },
  {
    id: "stuarts", topic: "his-stuarts", title: "The Stuarts and the Civil War", place: "Banqueting House, Whitehall, London, England", lat: 51.5046, lon: -0.1262,
    ago: 377, calendar: "about AD 1649", agoText: "about 377 years ago",
    arrive: "You have arrived in Whitehall, London, about 377 years ago. The Stuarts rule, Parliament and the king have fallen out, and the Banqueting House stands by the road.",
    sources: [
      { id: "HRP-BANQ", text: "Historic Royal Palaces, Banqueting House: completed in 1622 and the site of Charles I's execution on 30 January 1649 (checked 22 Dec 2026).", url: "https://hrp.org.uk/banqueting-house/history-and-stories/the-story-of-banqueting-house/" }
    ]
  },
  {
    id: "crime", topic: "his-crime", title: "Crime and punishment", place: "Great Scotland Yard, Whitehall, London, England", lat: 51.5066, lon: -0.1263,
    ago: 197, calendar: "29 September AD 1829", agoText: "about 197 years ago",
    arrive: "You have arrived at Great Scotland Yard in Whitehall, London, about 197 years ago. The first police officers are starting work.",
    sources: [
      { id: "TNA-PEEL", text: "The National Archives, Peel's police: the Metropolitan Police was established on 29 September 1829 (checked 22 Dec 2026).", url: "https://blog.nationalarchives.gov.uk/peels-police-raw-lobsters-blue-devils/" }
    ]
  },
  {
    id: "victorians", topic: "his-victorians", title: "Victorian Britain and the Industrial Revolution", place: "Hyde Park, London, England", lat: 51.5030, lon: -0.1700,
    ago: 175, calendar: "1 May AD 1851", agoText: "about 175 years ago",
    arrive: "You have arrived in Hyde Park, London, on 1 May 1851, about 175 years ago. A huge hall of iron and glass is opening for the Great Exhibition, and Queen Victoria is on the throne.",
    sources: [
      { id: "RCT-EXHIB", text: "Royal Collection Trust, Great Exhibition of 1851: it opened on 1 May 1851 in the building dubbed the Crystal Palace (checked 22 Dec 2026).", url: "https://www.rct.uk/group/381/content/explore/themes/great-exhibition-of-1851" }
    ]
  },
  {
    id: "leisure", topic: "his-leisure", title: "Leisure in the 20th century", place: "Alexandra Palace, London, England", lat: 51.5942, lon: -0.1301,
    ago: 90, calendar: "2 November AD 1936", agoText: "about 90 years ago",
    arrive: "You have arrived at Alexandra Palace in north London, about 90 years ago. The BBC is starting the world's first regular high-definition television service.",
    sources: [
      { id: "OU-ALLY", text: "Open University Library, history of Alexandra Palace: on 2 November 1936 the world's first regular high-definition public television broadcast took place from the BBC studios at Alexandra Palace (checked 22 Dec 2026).", url: "https://www.open.ac.uk/library/digital-archive/exhibition/101/theme/1/page/2" }
    ]
  },
  {
    id: "battleofbritain", topic: "his-battleofbritain", title: "The Battle of Britain", place: "Bentley Priory, Stanmore, London, England", lat: 51.6155, lon: -0.3300,
    ago: 86, calendar: "10 July to 31 October AD 1940", agoText: "about 86 years ago",
    arrive: "You have arrived at Bentley Priory, the headquarters of RAF Fighter Command, about 86 years ago. An air battle is being fought over southern England.",
    sources: [
      { id: "IWM-BOB", text: "Imperial War Museums, Battle of Britain: a major air campaign over southern England from 10 July to 31 October 1940 (checked 22 Dec 2026).", url: "https://www.iwm.org.uk/history/battle-of-britain" }
    ]
  }
];

function stopTopic(stop) {
  return stop.topic ? TOPICS.filter(function (t) { return t.id === stop.topic; })[0] || null : null;
}

// Today's stop: the first one that still has something to play.
function pickStop() {
  for (let i = 0; i < STOPS.length; i++) {
    const t = stopTopic(STOPS[i]);
    if (!t) continue;
    const ts = topicState(t);
    if (ts.verify || levelOf(t, ts.lvl)) return STOPS[i];
  }
  return STOPS[0];
}

function startJourney(stopId) {
  const stop = stopId ? STOPS.filter(function (s) { return s.id === stopId; })[0] : pickStop();
  runTimeTravel(stop || STOPS[0], function () {
    const t = stopTopic(stop || STOPS[0]);
    if (t) startTopic(t); else renderStopHere(stop || STOPS[0]);
  });
}

function renderStopHere(stop) {
  const sub = subjectById("social");
  const others = STOPS.filter(function (s) { return s.id !== stop.id; });
  show(
    '<div class="soon" style="--c:' + sub.color + '"><div class="tab">' + esc(stop.title) + "</div>" +
    "<p>You are in " + esc(stop.place) + ", " + esc(stop.agoText) + ".</p>" +
    "<p>The lessons for this stop are still being written.</p>" +
    others.map(function (s) { return '<button class="btn" data-go="' + s.id + '">Travel to ' + esc(s.title) + "</button>"; }).join(" ") +
    ' <button class="btn plain" id="back">Back to today</button></div>'
  );
  Array.prototype.forEach.call(document.querySelectorAll("[data-go]"), function (b) {
    b.addEventListener("click", function () { startJourney(b.getAttribute("data-go")); });
  });
  document.getElementById("back").addEventListener("click", renderHome);
}
