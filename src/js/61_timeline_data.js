// Dated events for the time ribbon. Years are calendar years: negative is BC, positive is AD.
// Every event carries a source with a link. Add events here as stops are written.
const TIMELINE = [
  {
    id: "skara", y: -3100, label: "Skara Brae village", sub: "Orkney, Scotland", calendar: "about 3100 BC", color: "#17856b",
    icon: '<rect x="14" y="56" width="72" height="30" rx="6" fill="#a9a08a"/><rect x="24" y="44" width="52" height="14" fill="#c9bc98"/><rect x="40" y="66" width="20" height="20" fill="#d9ccae"/>',
    sources: [
      { id: "WHE-SKARA", text: "World History Encyclopedia, Skara Brae: inhabited about 3100 to 2500 BCE (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Skara_Brae/" }
    ]
  },
  {
    id: "giza", y: -2500, label: "Great Pyramid, Giza", sub: "Ancient Egypt", calendar: "about 2500 BC", color: "#17856b",
    icon: '<path d="M6 84L50 14L94 84Z" fill="#e8c26a"/><path d="M50 14L94 84H62Z" fill="#cfa44a"/><path d="M18 64H70M28 50H62M38 36H56" stroke="#b78a35" stroke-width="2"/>',
    sources: [
      { id: "WHE-GIZA", text: "World History Encyclopedia: the Great Pyramid of Giza was built about 2560 BCE as the tomb of Pharaoh Khufu (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Great_Pyramid_of_Giza/" }
    ]
  },
  {
    id: "stonehenge", y: -2500, label: "Stonehenge stones raised", sub: "Britain", calendar: "about 2500 BC", color: "#8a4a9e",
    icon: '<rect x="14" y="44" width="16" height="40" fill="#b9bfc4"/><rect x="70" y="44" width="16" height="40" fill="#b9bfc4"/><rect x="8" y="30" width="84" height="14" fill="#a3a9ae"/><rect x="42" y="52" width="16" height="32" fill="#b9bfc4"/>',
    sources: [
      { id: "EH-STONEHENGE", text: "English Heritage, History of Stonehenge: the central stone settings, with the large sarsens and smaller bluestones, were set up in about 2500 BC (checked 21 Dec 2026).", url: "https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/" }
    ]
  },
  {
    id: "mohenjo", y: -2500, label: "Mohenjo-daro", sub: "Indus Valley", calendar: "about 2500 BC", color: "#2f5fd0",
    icon: '<rect x="10" y="60" width="80" height="24" fill="#c8895a"/><rect x="24" y="36" width="52" height="24" fill="#b5553a"/><rect x="36" y="46" width="28" height="12" fill="#5fb3e6"/>',
    sources: [
      { id: "UNESCO-138", text: "UNESCO World Heritage Centre, Moenjodaro: the Indus civilisation flourished between 2,500 and 1,500 BC in the Indus valley (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/138" }
    ]
  },
  {
    id: "ur", y: -2100, label: "Ziggurat of Ur", sub: "Ancient Sumer", calendar: "about 2100 BC", color: "#c8761f",
    icon: '<rect x="10" y="68" width="80" height="16" fill="#c8995a"/><rect x="22" y="52" width="56" height="16" fill="#b8854a"/><rect x="34" y="36" width="32" height="16" fill="#a8753a"/><rect x="42" y="22" width="16" height="14" fill="#5b7f9a"/>',
    sources: [
      { id: "MET-UR", text: "Metropolitan Museum of Art, Ur: the Ziggurat: around 2100 BC Ur-Nammu of Ur built many temples including ziggurats (checked 21 Dec 2026).", url: "https://www.metmuseum.org/essays/ur-the-ziggurat" }
    ]
  },
  {
    id: "anyang", y: -1200, label: "Anyang, Shang capital", sub: "Shang China", calendar: "about 1200 BC", color: "#8a4a9e",
    icon: '<ellipse cx="50" cy="52" rx="38" ry="28" fill="#b8a46a"/><path d="M50 28L58 46L48 58L57 76" fill="none" stroke="#1d2b3a" stroke-width="3"/>',
    sources: [
      { id: "HIST-SHANG", text: "History.com, Everyday objects of the Shang dynasty: Anyang was the Shang capital and the Shang civilisation was some 3,200 years old at its peak (checked 21 Dec 2026).", url: "https://www.history.com/articles/everyday-objects-shang-dynasty" }
    ]
  },
  {
    id: "mustfarm", y: -850, label: "Must Farm stilt village", sub: "Cambridgeshire, England", calendar: "about 850 BC", color: "#c8761f",
    icon: '<rect x="20" y="40" width="60" height="26" rx="4" fill="#c9a06a"/><path d="M14 42L50 14L86 42Z" fill="#d8b878"/><rect x="26" y="66" width="6" height="20" fill="#7a5a2c"/><rect x="48" y="66" width="6" height="20" fill="#7a5a2c"/><rect x="68" y="66" width="6" height="20" fill="#7a5a2c"/>',
    sources: [
      { id: "CAM-MUSTFARM", text: "University of Cambridge, Must Farm: dates to around 850 BC (checked 22 Dec 2026).", url: "https://www.cam.ac.uk/stories/must-farm-prehistoric-stilt-house-dwellers" }
    ]
  },
  {
    id: "suttonhoo", y: 625, label: "Sutton Hoo ship burial", sub: "Suffolk, England", calendar: "about AD 625", color: "#8a4a9e",
    icon: '<path d="M14 58Q50 90 86 58L80 48Q50 70 20 48Z" fill="#8a6a3a" stroke="#1d2b3a" stroke-width="3"/><path d="M14 58L8 38M86 58L92 38" stroke="#1d2b3a" stroke-width="3"/>',
    sources: [
      { id: "BM-SUTTON", text: "British Museum, Who was buried at Sutton Hoo: the burial is dated to the early 7th century (checked 25 Dec 2026).", url: "https://www.britishmuseum.org/explore/highlights/article_index/w/who_was_buried_at_sutton_hoo.aspx" }
    ]
  },
  {
    id: "baghdad", y: 762, label: "Baghdad founded", sub: "Iraq", calendar: "AD 762", color: "#2f8a7a",
    icon: '<circle cx="50" cy="50" r="34" fill="#efe4c6" stroke="#1d2b3a" stroke-width="4"/><path d="M34 54Q50 26 66 54Z" fill="#2f8a7a"/><rect x="36" y="54" width="28" height="18" fill="#d7c08a"/>',
    sources: [
      { id: "WIKI-BAGHDAD", text: "Wikipedia, Baghdad: founded 30 July 762 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Baghdad" }
    ]
  },
  {
    id: "lindisfarne", y: 793, label: "Vikings raid Lindisfarne", sub: "Northumberland, England", calendar: "8 June AD 793", color: "#2f5fd0",
    icon: '<path d="M10 62Q50 92 90 62L84 52Q50 74 16 52Z" fill="#9c6a34" stroke="#1d2b3a" stroke-width="3"/><path d="M10 62Q-2 46 8 28" fill="none" stroke="#1d2b3a" stroke-width="3"/><path d="M50 52V20L78 38Z" fill="#efe4c6" stroke="#1d2b3a" stroke-width="2"/>',
    sources: [
      { id: "WIKI-VIKAGE", text: "Wikipedia, Viking Age: the Lindisfarne raid of 8 June 793 is called the beginning (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Viking_Age" }
    ]
  },
  {
    id: "chichen", y: 900, label: "Chichén Itzá, Maya city", sub: "The Maya", calendar: "about AD 900", color: "#c8761f",
    icon: '<rect x="12" y="68" width="76" height="16" fill="#c9c2b2"/><rect x="24" y="52" width="52" height="16" fill="#b9b2a2"/><rect x="36" y="36" width="28" height="16" fill="#a9a292"/><rect x="42" y="22" width="16" height="14" fill="#8f8878"/>',
    sources: [
      { id: "NC-Y56-HIS", text: "National Curriculum in England, history: Mayan civilisation c. AD 900 is one of three non-European society options (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
      { id: "UNESCO-483", text: "UNESCO World Heritage Centre: Chichén Itzá was one of the greatest Mayan centres of the Yucatán peninsula (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/483/" }
    ]
  },
  {
    id: "lascaux", y: -15000, label: "Lascaux cave paintings", sub: "Early humans", calendar: "about 15,000 BC", color: "#8a4a9e",
    icon: '<path d="M6 84V40Q50 6 94 40V84Z" fill="#6b5f55"/><path d="M26 66Q32 50 48 54L62 48L66 66Z" fill="#c8761f"/>',
    sources: [
      { id: "MENTAL-LASCAUX", text: "Mental Floss, 12 facts about the Lascaux cave paintings: they date from roughly 17,000 years ago (secondary source; checked 21 Dec 2026).", url: "https://www.mentalfloss.com/art/lascaux-cave-paintings-facts" }
    ]
  },
  {
    id: "terracotta", y: -210, label: "Terracotta Army buried", sub: "Near Xi'an, China", calendar: "about 210 BC", color: "#c8432f",
    icon: '<circle cx="50" cy="30" r="14" fill="#c58a60" stroke="#1d2b3a" stroke-width="3"/><rect x="34" y="46" width="32" height="40" rx="8" fill="#b0714a" stroke="#1d2b3a" stroke-width="3"/>',
    sources: [
      { id: "WIKI-TERRA", text: "Wikipedia, Terracotta Army: the army was buried around 210 to 209 BC (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Terracotta_Army" }
    ]
  },
  {
    id: "rome", y: 80, label: "The Colosseum opens, Rome", sub: "Ancient Rome", calendar: "AD 80", color: "#c8761f",
    icon: '<rect x="8" y="40" width="84" height="44" fill="#d8c9a4"/><path d="M18 84V62Q28 48 38 62V84M42 84V62Q52 48 62 62V84M66 84V62Q76 48 86 62V84" fill="#6b5f55"/>',
    sources: [
      { id: "WHE-ROME-TL", text: "World History Encyclopedia, Rome timeline: the Colosseum was officially opened by Titus in 80 CE (checked 21 Dec 2026).", url: "https://www.worldhistory.org/timeline/Rome/" }
    ]
  },
  {
    id: "heian", y: 1000, label: "The Tale of Genji, Heian court", sub: "Kyoto, Japan", calendar: "about AD 1000", color: "#8a4a9e",
    icon: '<rect x="26" y="20" width="48" height="64" rx="4" fill="#fbf6e4" stroke="#1d2b3a" stroke-width="3"/><path d="M34 36H66M34 48H66M34 60H58" stroke="#1d2b3a" stroke-width="3"/>',
    sources: [
      { id: "WIKI-HEIAN", text: "Wikipedia, Heian period: Murasaki Shikibu wrote The Tale of Genji in 1000 to 1008 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Heian_period" }
    ]
  },
  {
    id: "hastings", y: 1066, label: "Battle of Hastings", sub: "Sussex, England", calendar: "14 October AD 1066", color: "#c8432f",
    icon: '<path d="M50 12L82 26V52Q82 76 50 90Q18 76 18 52V26Z" fill="#c8432f" stroke="#1d2b3a" stroke-width="4"/><path d="M50 30V72M36 48H64" stroke="#efe4c6" stroke-width="5"/>',
    sources: [
      { id: "WIKI-HASTINGS", text: "Wikipedia, Battle of Hastings: fought on 14 October 1066 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Battle_of_Hastings" }
    ]
  },
  {
    id: "tower", y: 1078, label: "Tower of London begun", sub: "London, England", calendar: "about AD 1078", color: "#17856b",
    icon: '<rect x="28" y="30" width="44" height="52" fill="#d8d2c0" stroke="#1d2b3a" stroke-width="4"/><path d="M28 30V20H38V30M44 30V20H56V30M62 30V20H72V30" fill="none" stroke="#1d2b3a" stroke-width="4"/><path d="M42 82V58Q50 48 58 58V82Z" fill="#3b2a14"/>',
    sources: [
      { id: "WIKI-TOWER", text: "Wikipedia, Tower of London: the White Tower is usually considered to have begun in 1078 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Tower_of_London" }
    ]
  },
  {
    id: "magna", y: 1215, label: "Magna Carta sealed", sub: "Runnymede, England", calendar: "15 June AD 1215", color: "#2f5fd0",
    icon: '<rect x="24" y="18" width="52" height="64" rx="3" fill="#fbf6e4" stroke="#1d2b3a" stroke-width="4"/><path d="M34 34H66M34 46H66M34 58H54" stroke="#1d2b3a" stroke-width="3"/><circle cx="62" cy="68" r="9" fill="#b8321f" stroke="#1d2b3a" stroke-width="3"/>',
    sources: [
      { id: "WIKI-MAGNA", text: "Wikipedia, Magna Carta: sealed on 15 June 1215 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Magna_Carta" }
    ]
  },
  {
    id: "machu", y: 1450, label: "Machu Picchu built", sub: "The Incas", calendar: "about AD 1450", color: "#17856b",
    icon: '<path d="M6 84L26 64H46L60 46H78L94 30V84Z" fill="#8b8372"/><path d="M12 76H40M30 58H58M52 42H80" stroke="#8fbf6a" stroke-width="6"/>',
    sources: [
      { id: "NG-KIDS-INCA", text: "National Geographic Kids, Inca civilization: Machu Picchu was ordered built around 1450 (checked 21 Dec 2026).", url: "https://kids.nationalgeographic.com/history/article/inca-civilization" }
    ]
  },
  {
    id: "parthenon", y: -432, label: "The Parthenon is finished, Athens", sub: "Ancient Greece", calendar: "432 BC", color: "#2f5fd0",
    icon: '<path d="M12 40L50 18L88 40Z" fill="#efe5cf"/><rect x="14" y="42" width="72" height="7" fill="#e8dcc4"/><rect x="20" y="50" width="8" height="30" fill="#efe5cf"/><rect x="36" y="50" width="8" height="30" fill="#efe5cf"/><rect x="56" y="50" width="8" height="30" fill="#efe5cf"/><rect x="72" y="50" width="8" height="30" fill="#efe5cf"/>',
    sources: [
      { id: "WHE-GREECE", text: "World History Encyclopedia, Greece: the Parthenon was built on the Acropolis in Athens from 447 to 432 BCE (checked 21 Dec 2026).", url: "https://www.worldhistory.org/greece/" }
    ]
  },
  {
    id: "benin", y: 1440, label: "Ewuare of Benin", sub: "Southern Nigeria", calendar: "AD 1440", color: "#8a4a9e",
    icon: '<circle cx="50" cy="52" r="34" fill="#d8c79a" stroke="#1d2b3a" stroke-width="4"/><rect x="34" y="40" width="32" height="26" fill="#c9a06a"/><path d="M30 42L50 22L70 42Z" fill="#b8793a"/>',
    sources: [
      { id: "WIKI-BENIN", text: "Wikipedia, Kingdom of Benin: Ewuare came to power in 1440 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Kingdom_of_Benin" }
    ]
  },
  {
    id: "tenoch", y: 1345, label: "Tenochtitlan founded", sub: "The Aztecs", calendar: "about AD 1345", color: "#c8761f",
    icon: '<ellipse cx="50" cy="70" rx="44" ry="16" fill="#7cc2e0"/><rect x="30" y="46" width="40" height="24" rx="3" fill="#d8c9a4"/><path d="M36 46L44 30L52 46ZM52 46L62 26L72 46Z" fill="#c8761f"/>',
    sources: [
      { id: "WHE-AZTEC", text: "World History Encyclopedia, Aztec Civilization: the traditional date for founding Tenochtitlan on Lake Texcoco is 1345 (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Aztec_Empire/" }
    ]
  },
  {
    id: "tenfall", y: 1521, label: "Tenochtitlan falls", sub: "The Aztecs", calendar: "AD 1521", color: "#a8452f",
    icon: '<ellipse cx="50" cy="72" rx="44" ry="14" fill="#7cc2e0"/><path d="M26 66L36 46L50 62L62 40L76 66Z" fill="#8b8372"/>',
    sources: [
      { id: "WHE-FALL", text: "World History Encyclopedia, The Fall of Tenochtitlan: the city fell on 13 August 1521 (checked 21 Dec 2026).", url: "https://www.worldhistory.org/article/2028/the-fall-of-tenochtitlan/" }
    ]
  },
  {
    id: "roses", y: 1485, label: "Battle of Bosworth", sub: "Leicestershire, England", calendar: "22 August AD 1485", color: "#c8432f",
    icon: '<circle cx="35" cy="50" r="18" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="4"/><circle cx="65" cy="50" r="18" fill="#c8432f" stroke="#1d2b3a" stroke-width="4"/><circle cx="50" cy="50" r="8" fill="#f0b429" stroke="#1d2b3a" stroke-width="3"/>',
    sources: [
      { id: "WIKI-BOSWORTH", text: "Wikipedia, Battle of Bosworth Field: 22 August 1485 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Battle_of_Bosworth_Field" }
    ]
  },
  {
    id: "tudors", y: 1540, label: "Henry VIII's court", sub: "Hampton Court, England", calendar: "about AD 1540", color: "#c8432f",
    icon: '<circle cx="50" cy="50" r="30" fill="#c8432f" stroke="#1d2b3a" stroke-width="4"/><circle cx="50" cy="50" r="17" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="3"/><circle cx="50" cy="50" r="7" fill="#f0b429" stroke="#1d2b3a" stroke-width="3"/>',
    sources: [
      { id: "WIKI-HENRY8", text: "Wikipedia, Henry VIII: king from 1509 to 1547 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Henry_VIII" }
    ]
  },
  {
    id: "moscow", y: 1547, label: "Ivan crowned first Tsar, Moscow", sub: "Russia", calendar: "16 January AD 1547", color: "#c8432f",
    icon: '<path d="M50 14Q30 34 34 46H66Q70 34 50 14Z" fill="#c8432f" stroke="#1d2b3a" stroke-width="3"/><rect x="34" y="46" width="32" height="38" fill="#e9dcc0" stroke="#1d2b3a" stroke-width="3"/>',
    sources: [
      { id: "WIKI-IVAN", text: "Wikipedia, Ivan the Terrible: crowned first Tsar of all Russia on 16 January 1547 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Ivan_the_Terrible" }
    ]
  },
  {
    id: "stuarts", y: 1649, label: "Charles I and Parliament", sub: "Whitehall, London", calendar: "about AD 1649", color: "#8a4a9e",
    icon: '<path d="M26 66L32 34L44 50L50 28L56 50L68 34L74 66Z" fill="#f0b429" stroke="#1d2b3a" stroke-width="3"/><rect x="26" y="66" width="48" height="10" fill="#8a4a9e" stroke="#1d2b3a" stroke-width="3"/>',
    sources: [
      { id: "HRP-BANQ", text: "Historic Royal Palaces, Banqueting House: Charles I executed there on 30 January 1649 (checked 22 Dec 2026).", url: "https://hrp.org.uk/banqueting-house/history-and-stories/the-story-of-banqueting-house/" }
    ]
  },
  {
    id: "crime", y: 1829, label: "The first police, Scotland Yard", sub: "Whitehall, London", calendar: "29 September AD 1829", color: "#8a4a9e",
    icon: '<rect x="38" y="46" width="24" height="34" rx="5" fill="#2f4a7a" stroke="#1d2b3a" stroke-width="3"/><circle cx="50" cy="36" r="9" fill="#f0c9a0" stroke="#1d2b3a" stroke-width="3"/><rect x="42" y="14" width="16" height="16" fill="#1d2b3a"/><rect x="38" y="28" width="24" height="4" rx="2" fill="#1d2b3a"/>',
    sources: [
      { id: "TNA-PEEL", text: "The National Archives, Peel's police: the Metropolitan Police was established on 29 September 1829 (checked 22 Dec 2026).", url: "https://blog.nationalarchives.gov.uk/peels-police-raw-lobsters-blue-devils/" }
    ]
  },
  {
    id: "victorians", y: 1851, label: "Great Exhibition, Crystal Palace", sub: "Hyde Park, London", calendar: "1 May AD 1851", color: "#17856b",
    icon: '<path d="M18 70V50Q18 44 24 44H76Q82 44 82 50V70Z" fill="#dff0f7" stroke="#1d2b3a" stroke-width="3"/><path d="M36 44V30Q36 18 50 18Q64 18 64 30V44" fill="#dff0f7" stroke="#1d2b3a" stroke-width="3"/><path d="M30 44V70M42 44V70M54 44V70M66 44V70" stroke="#6a8fa6" stroke-width="2"/>',
    sources: [
      { id: "RCT-EXHIB", text: "Royal Collection Trust, Great Exhibition of 1851: it opened on 1 May 1851 (checked 22 Dec 2026).", url: "https://www.rct.uk/group/381/content/explore/themes/great-exhibition-of-1851" }
    ]
  },
  {
    id: "leisure", y: 1936, label: "Television begins, Alexandra Palace", sub: "North London", calendar: "2 November AD 1936", color: "#2f5fd0",
    icon: '<rect x="22" y="30" width="56" height="40" rx="8" fill="#6b4a2a" stroke="#1d2b3a" stroke-width="3"/><rect x="30" y="38" width="32" height="24" rx="4" fill="#cfd8dc" stroke="#1d2b3a" stroke-width="2"/><circle cx="70" cy="44" r="3" fill="#f0b429"/><circle cx="70" cy="56" r="3" fill="#f0b429"/>',
    sources: [
      { id: "OU-ALLY", text: "Open University Library, history of Alexandra Palace: on 2 November 1936 the world's first regular high-definition public television broadcast took place from the BBC studios at Alexandra Palace (checked 22 Dec 2026).", url: "https://www.open.ac.uk/library/digital-archive/exhibition/101/theme/1/page/2" }
    ]
  },
  {
    id: "battleofbritain", y: 1940, label: "Battle of Britain, Fighter Command", sub: "Bentley Priory, London", calendar: "10 July to 31 October AD 1940", color: "#8a4a9e",
    icon: '<path d="M18 52Q40 44 70 48L84 52L70 58Q40 62 18 52Z" fill="#6f7f5a" stroke="#1d2b3a" stroke-width="3"/><path d="M44 50L36 30L52 50ZM44 54L36 74L52 56Z" fill="#6f7f5a" stroke="#1d2b3a" stroke-width="2.4"/>',
    sources: [
      { id: "IWM-BOB", text: "Imperial War Museums, Battle of Britain: a major air campaign over southern England from 10 July to 31 October 1940 (checked 22 Dec 2026).", url: "https://www.iwm.org.uk/history/battle-of-britain" }
    ]
  },
  {
    id: "today", y: 2026, label: "Today", sub: "You are here", calendar: "2026", color: "#2f5fd0",
    icon: '<rect x="34" y="12" width="32" height="76" rx="7" fill="#1d2b3a"/><rect x="38" y="20" width="24" height="56" rx="2" fill="#8ec9e8"/><circle cx="50" cy="82" r="3" fill="#fbfbf4"/>',
    sources: []
  }
];

function timelineEvent(id) {
  return TIMELINE.filter(function (e) { return e.id === id; })[0] || null;
}
