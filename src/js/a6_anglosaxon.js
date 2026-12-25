// The Anglo-Saxons, about AD 625 (Sutton Hoo). 12 levels. Prefix an.

function anShipSVG(cap, n) {
  let s = tpBg(cap, "#dfe9ee", "#a9c48a");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><path d="M40 118Q200 190 360 118L340 100Q200 150 60 100Z" fill="#8a6a3a" stroke="' + INK + '" stroke-width="3"/><path d="M40 118L28 84M360 118L372 84" stroke="' + INK + '" stroke-width="4" fill="none"/></g>';
  s += '<g data-seq="1/3" data-rise="6" data-ms="520"><rect x="120" y="94" width="160" height="10" fill="#c8a66a" stroke="' + INK + '" stroke-width="2"/></g>';
  if (n >= 1) s += '<g data-seq="2/3" data-rise="6" data-ms="520"><path d="M170 94Q170 62 200 58Q230 62 230 94Z" fill="#9aa4ad" stroke="' + INK + '" stroke-width="2.4"/><rect x="190" y="70" width="20" height="9" fill="#d9c07a" stroke="' + INK + '" stroke-width="1.6"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="520">' + [0, 1, 2, 3].map(function (i) { return '<circle cx="' + (140 + i * 14) + '" cy="86" r="5" fill="#f0b429" stroke="' + INK + '" stroke-width="1.4"/>'; }).join("") + "</g>";
  s += '<path d="M0 150Q100 138 200 150T400 148V210H0Z" fill="#7fb0d4" opacity=".7"/>';
  return s + kCap(cap);
}

function anVillageSVG(cap, n) {
  let s = tpBg(cap, "#dfe9ee", "#b5cf8c");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><rect x="50" y="108" width="110" height="52" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.6"/><path d="M40 110L105 62L170 110Z" fill="#c9b36a" stroke="' + INK + '" stroke-width="2.6"/><rect x="92" y="130" width="26" height="30" fill="#6b4a22" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g data-seq="1/3" data-rise="8" data-ms="520"><path d="M210 140L230 128L290 128L310 140L290 158L230 158Z" fill="#d4b98a" stroke="' + INK + '" stroke-width="2.4"/><path d="M222 128L240 106L280 106L298 128" fill="#c9b36a" stroke="' + INK + '" stroke-width="2.4"/></g>';
  if (n >= 1) s += '<g data-seq="2/3" data-rise="6" data-ms="520"><rect x="320" y="104" width="6" height="50" fill="#7a5a2c" stroke="' + INK + '" stroke-width="1.6"/><rect x="346" y="104" width="6" height="50" fill="#7a5a2c" stroke="' + INK + '" stroke-width="1.6"/><path d="M326 112H346M326 124H346M326 136H346" stroke="' + INK + '" stroke-width="2"/><circle cx="336" cy="150" r="4" fill="#9aa4ad"/></g>';
  return s + kCap(cap);
}

(function () {
  const anMap = { sky: "#e6eef2", land: "#b9d489", sea: "M0 160Q120 150 220 168T400 160V210H0Z", river: "M220 20Q230 70 215 110" };
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: Anglo-Saxon and Scots settlement of Britain is a statutory unit, covering Roman withdrawal, Scots invasions, Anglo-Saxon invasions and settlement, Anglo-Saxon kingdoms, village life and Christian conversion (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "OAK-ASCOME", text: "Oak National Academy, Key stage 2 history, The Anglo-Saxons come to Britain (Open Government Licence): the Romans left Britain in 410 under Emperor Honorius; the Anglo-Saxons were invited to help fight the Scots and Picts (checked 25 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-anglo-saxons-come-to-britain" },
    { id: "EH-EARLYMED", text: "English Heritage, Early medieval England introduction: Angles, Saxons and Jutes arrived from across the North Sea from the 5th century; by tradition the Emperor Honorius told the British in 410 to look to their own defence; the Romans did not suddenly leave; from 597 English rulers were converted by Roman or Irish missionaries; the 5th and 6th centuries are poorly recorded (checked 25 Dec 2026).", url: "https://www.english-heritage.org.uk/learn/story-of-england/early-medieval/introduction/" },
    { id: "EH-AUGUSTINE", text: "English Heritage, History of St Augustine's Abbey: in 597 St Augustine landed on the shores of the Anglo-Saxon kingdom of Kent at Thanet; he became the first Archbishop of Canterbury (checked 25 Dec 2026).", url: "https://english-heritage.org.uk/visit/places/st-augustines-abbey/history-and-stories/history" },
    { id: "BM-SUTTON", text: "British Museum, Who was buried at Sutton Hoo and Excavations at Sutton Hoo: a ship 27 m (88.6 ft) long was buried with a chamber of treasure; amateur archaeologist Basil Brown made the discovery in 1939 and landowner Edith Pretty donated the finds; the helmet was found in fragments; the purse held 37 gold coins, each from a different Frankish mint; it is the richest intact early medieval grave in Europe; the burial is early 7th century and the true identity of the person will never be known for certain (checked 25 Dec 2026).", url: "https://www.britishmuseum.org/explore/highlights/article_index/w/who_was_buried_at_sutton_hoo.aspx" },
    { id: "EH-OFFA", text: "English Heritage, Offa's Dyke: the dyke covers 82 miles (132 km) of the 149 miles (240 km) between Prestatyn and Sedbury, natural features filling the gaps; it was built by King Offa of Mercia, probably in the 780s; the Offa's Dyke National Trail is 177 miles (checked 25 Dec 2026).", url: "https://www.english-heritage.org.uk/visit/places/offas-dyke/history/" },
    { id: "HE-OFFA", text: "Historic England, Offa's Dyke educational image and National Heritage List entry: a three-mile section along the Anglo-Welsh border, with an earth bank up to 3.5 m (12 ft) high and a deep ditch up to 18 m (60 ft) wide; the list entry gives about 220 km for the whole earthwork, the longest linear earthwork in Britain; the sources do not agree on one length (checked 25 Dec 2026).", url: "https://historicengland.org.uk/services-skills/education/educational-images/offas-dyke-9900" },
    { id: "EH-LINDISFARNE", text: "English Heritage, History of Lindisfarne Priory: on 8 June 793 Lindisfarne suffered a devastating raid by Viking pirates, their first significant attack in western Europe (checked 25 Dec 2026).", url: "https://www.english-heritage.org.uk/visit/places/lindisfarne-priory/history/" },
    { id: "HC-ALFRED", text: "Historic England, Heritage Calling, The life and times of King Alfred the Great: the battle of Ethandune, probably Edington, was fought in AD 878; as part of the peace deal Guthrum had to submit to baptism; a formal treaty was drawn between 880 and 890; Alfred died in AD 899; he is called the founder of the Royal Navy, though historians point to fleet traditions in his father's time; his grandson Athelstan furthered the unification of England (checked 25 Dec 2026).", url: "https://heritagecalling.com/2022/10/25/the-life-and-times-of-king-alfred-the-great" },
    { id: "ROYAL-ALFRED", text: "The Royal Family, Alfred the Great (r. 871 to 899): Alfred made peace with the Danes; in 886 a partition treaty set a frontier along Watling Street, with the north and east under the Danes, an area known as the Danelaw; the Burghal Hidage recorded the burhs of Wessex and Mercia; Alfred assembled the laws of Offa and others into a definitive body of Anglo-Saxon law (checked 25 Dec 2026).", url: "https://www.royal.uk/alfred-great-r-871-899" },
    { id: "ROYAL-ATHELSTAN", text: "The Royal Family, Athelstan (r. 924 to 939): in 927 to 928 Athelstan took York from the Danes and the northern kings submitted to him; the University of Cambridge describes him as the first to rule an area recognisable as England from 927 (checked 25 Dec 2026).", url: "https://www.royal.uk/athelstan-r924-939" },
    { id: "GOV-EDWARD", text: "UK Government history blog, The death of Edward the Confessor: Edward, the last Anglo-Saxon king of England, died on 5 January 1066 and three strong candidates claimed the throne (checked 25 Dec 2026).", url: "https://history.blog.gov.uk/2016/01/05/the-death-of-edward-the-confessor-and-the-conflicting-claims-to-the-english-crown" },
    { id: "SUFFOLK-WESTSTOW", text: "Suffolk County Council Archaeological Service and Suffolk Historic Environment Record, West Stow: one of the most extensively excavated early Anglo-Saxon settlements in the country, excavated 1965 to 1972; the record lists 67 sunken-featured buildings on the hill and over 2,000 post holes; in the Lark valley in north-west Suffolk (checked 25 Dec 2026).", url: "https://heritage.suffolk.gov.uk/west-stow" },
    { id: "ENC-WESTSTOW", text: "Encyclopedia.com, West Stow (secondary source): the early Anglo-Saxon village was excavated in eight seasons between 1965 and 1972; the smaller structures were sunken-featured buildings over pits about 0.5 m deep, used as workshops and outbuildings; the halls were probably the main farmsteads; large numbers of loom weights came from one building, suggesting a weaving shed (checked 25 Dec 2026).", url: "https://encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/west-stow" },
    { id: "WIKI-ASENG", text: "Secondary source, Wikipedia, History of Anglo-Saxon England and linked pages, kept only where no heritage source was found: the traditional Heptarchy is Northumbria, Mercia, East Anglia, Wessex, Kent, Essex and Sussex; Offa of Mercia reigned 757 to 796; Bede dated the settlement to about 449; the Sutton Hoo site is near Woodbridge on the tidal Deben estuary and Eorpwald, Sigeberht and Ecgric are named as alternatives to Raedwald; flagged for a second reviewer (checked 25 Dec 2026).", url: "https://en.wikipedia.org/wiki/History_of_Anglo-Saxon_England" },
    { id: "WIKI-ALFRED", text: "Secondary source, Wikipedia, Alfred the Great and Burghal Hidage, kept only where no heritage source was found: thirty-three burhs about 30 km apart formed a network of fortified towns; his law code had 120 chapters; he set up a court school teaching in English and Latin; the first written account of the cakes legend appears about a century after his death; flagged for a second reviewer (checked 25 Dec 2026).", url: "https://en.wikipedia.org/wiki/Alfred_the_Great" },
    { id: "WIKI-WESTSTOW", text: "Secondary source, Wikipedia, West Stow Anglo-Saxon Village, kept only where no heritage source was found: reconstruction work began in 1974 (Suffolk records say experimental reconstructions from 1973) and the site opened to the public in 1999; iron reaping hooks and shears were found; the village lies about seven miles west of Bury St Edmunds; flagged for a second reviewer (checked 25 Dec 2026).", url: "https://en.wikipedia.org/wiki/West_Stow_Anglo-Saxon_Village" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }

  defTopic({
    id: "his-anglosaxon", subject: "social", year: 4, strand: "Anglo-Saxon England", title: "The Anglo-Saxons", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "place-and-time", [
        { say: "You are in Suffolk, on the east coast of England, about AD 625. Beside the River Deben a king's ship is being buried. This is Sutton Hoo.", svg: tpPlaces("Sutton Hoo and England", [["Sutton Hoo, Suffolk", 292, 84, "l", "#c8432f"], ["Canterbury, Kent", 300, 140, "l", "#17856b"], ["Offa's Dyke", 130, 94, "r", "#8a4a9e"]], anMap), fact: "Sutton Hoo is near Woodbridge in Suffolk, on the tidal Deben estuary.", words: [["estuary", "where a river meets the sea"]] },
        { say: "The Roman province of Britain was given up about AD 410. Anglo-Saxon settlement began about 449. It lasted until 1066.", svg: tpStrip("Years AD", 350, 1100, [["Anglo-Saxon England", 449, 1066, "#8a4a9e"]], [["410", 410], ["449", 449], ["1066", 1066]]), predict: P("When did Anglo-Saxon settlement begin, roughly?", ["About 449", "About 1066", "About 1949"], 0, "About 449."), fact: "The Roman province was abandoned in 410 and Anglo-Saxon settlement began about 449.", words: [["settle", "to make a new home"]] },
        { say: "Find the Anglo-Saxons on the ribbon. They come after Rome and before the Vikings and the Maya.", draw: function (el) { return drawRibbon(el, { from: -100, to: 1500, ids: ["rome", "suttonhoo", "baghdad", "chichen"], focus: "suttonhoo" }); }, fact: "The Sutton Hoo burial is dated to the early 7th century.", words: [["ribbon", "a long strip of time"]] },
        { say: "Bede named three peoples who came: the Angles, the Saxons and the Jutes. The name England means land of the Angles.", svg: tpCards("Three peoples", [["Angles", "Bede's list"], ["Saxons", "Bede's list"], ["Jutes", "Bede's list"]]), fact: "Bede's three tribes were the Angles, Saxons and Jutes.", words: [["tribe", "a group of related people"]] },
        { say: "The period ended in 1066 when Edward the Confessor died. That year we call the end of Anglo-Saxon England.", svg: tpChain(["About 410: Romans leave", "About 449: settlement", "927: first king of England", "1066: the end"]), fact: "Edward the Confessor died on 5 January 1066.", words: [["period", "a length of time"]] }
      ], { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the map and the strip.", cases: [
        { story: "Where and when was Sutton Hoo?", slots: [
          SL("Sutton Hoo is in...", "Suffolk", [["Cornwall", "place-swap"], ["Yorkshire", "place-swap"]], "East England."),
          SL("It is beside the river...", "Deben", [["Thames", "place-swap"], ["Nile", "place-swap"]], "The Deben estuary."),
          SL("The burial dates to the early...", "7th century", [["17th century", "number-swap"], ["1st century", "number-swap"]], "The 600s."),
          SL("It was made by the...", "Anglo-Saxons", [["Romans", "time-direction"], ["Vikings", "time-direction"]], "Anglo-Saxon.")] },
        { story: "How long were the Anglo-Saxons in England?", slots: [
          SL("Settlement began about...", "449", [["944", "number-swap"], ["49", "number-swap"]], "About 449."),
          SL("The period ended in...", "1066", [["1606", "number-swap"], ["666", "number-swap"]], "1066."),
          SL("That is about...", "600 years", [["60 years", "calc-slip"], ["6,000 years", "calc-slip"]], "1066 minus 449."),
          SL("They came after the...", "Romans left", [["Romans arrived", "time-direction"], ["Vikings left", "time-direction"]], "About 410.")] }
      ] } }, [
        Q("Where is Sutton Hoo?", "Suffolk, England", [["Cornwall", "place-swap"], ["Wales", "place-swap"]], "Suffolk.", "WIKI-ASENG"),
        Q("Which three tribes did Bede name?", "Angles, Saxons and Jutes", [["Romans, Greeks and Vikings", "time-direction"], ["Picts, Scots and Normans", "time-direction"]], "Angles, Saxons, Jutes.", "EH-EARLYMED"),
        Q("When did Anglo-Saxon settlement begin, roughly?", "About 449", [["About 944", "number-swap"], ["About 49", "number-swap"]], "449.", "WIKI-ASENG"),
        Q("When did Anglo-Saxon England end?", "1066", [["1606", "number-swap"], ["666", "number-swap"]], "1066.", "EH-EARLYMED"),
        Q("About when did the Romans give up Britain?", "About 410", [["About 1410", "number-swap"], ["About 41", "number-swap"]], "410.", "OAK-ASCOME"),
        Q("What is an estuary?", "Where a river meets the sea", [["A kind of boat", "word-guess"], ["A hill fort", "word-guess"]], "River meets sea.", "WIKI-ASENG")
      ]),
      lv(2, "observe", "the-ship-burial", [
        { say: "At Sutton Hoo there is a group of earth mounds. Under the largest, a ship about 27 metres long was buried.", svg: anShipSVG("The ship", 0), fact: "The ship was about 27 m long and lay under the largest of several mounds at Sutton Hoo.", words: [["mound", "a small hill of earth"]] },
        { say: "In the ship was a crested, masked helmet. It was found shattered into many pieces.", svg: anShipSVG("The helmet", 1), predict: P("What state was the helmet found in?", ["Shattered into many fragments", "Perfectly whole", "Melted"], 0, "Shattered."), fact: "A crested, masked helmet was found shattered into many fragments.", words: [["fragment", "a small broken piece"]] },
        { say: "There was gold and garnet work: a great buckle, a purse lid, shoulder clasps and sword fittings.", svg: anShipSVG("Gold and garnet", 2), fact: "Gold and garnet finds include the great buckle, purse lid, shoulder clasps and sword fittings.", words: [["garnet", "a red gemstone"]] },
        { say: "The purse held 37 gold coins. Each came from a different mint in Francia, across the sea.", svg: tpBars("Gold coins", [["In the purse", 37, "#f0b429"]], 45, ""), predict: P("How many gold coins were in the purse?", ["37", "3", "370"], 0, "37."), fact: "The purse held 37 gold coins, each from a different Frankish mint.", words: [["mint", "a place where coins are made"]] },
        { say: "The helmet and the coins show a rich person with links across the North Sea.", svg: tpCards("Clues", [["Helmet", "A warrior's rank"], ["Coins", "Links to Francia"]]), fact: "The burial is dated to the early 7th century; the coins are the main clue.", words: [["rank", "a position in society"]] }
      ], { engine: "sort", cfg: { title: "Found in the ship burial?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think of what the sources list.",
        bins: [{ id: "yes", label: "Found at Sutton Hoo" }, { id: "no", label: "Not from Sutton Hoo" }],
        items: [{ id: "helmet", label: "A crested helmet", icon: "bone", bin: "yes" }, { id: "buckle", label: "A great gold buckle", icon: "beads", bin: "yes" }, { id: "coins", label: "37 gold coins", icon: "beads", bin: "yes" }, { id: "stafford", label: "The Staffordshire hoard", icon: "tablet", bin: "no" }, { id: "phone", label: "A mobile phone", icon: "tablet", bin: "no" }] } }, [
        Q("How long was the Sutton Hoo ship?", "About 27 metres", [["About 2.7 metres", "number-swap"], ["About 270 metres", "number-swap"]], "27 m.", "BM-SUTTON"),
        Q("How many gold coins were in the purse?", "37", [["3", "number-swap"], ["370", "number-swap"]], "37.", "BM-SUTTON"),
        Q("What state was the helmet in when found?", "Shattered into many pieces", [["Whole", "false-certainty"], ["Melted", "false-certainty"]], "Shattered.", "BM-SUTTON"),
        Q("Where did the coins come from?", "Different Frankish mints", [["The Roman Senate", "place-swap"], ["Baghdad", "place-swap"]], "Francia.", "BM-SUTTON"),
        Q("What was the ship buried under?", "A large earth mound", [["A stone tower", "false-certainty"], ["A wooden roof", "false-certainty"]], "A mound.", "BM-SUTTON"),
        Q("What is garnet?", "A red gemstone", [["A kind of wood", "word-guess"], ["A type of boat", "word-guess"]], "A gem.", "BM-SUTTON", true)
      ]),
      lv(3, "infer", "who-was-buried", [
        { say: "Who lay in the ship? There was no name written down. Historians look at the clues.", svg: anShipSVG("Who was buried?", 2), fact: "Raedwald, king of East Anglia, is the favoured candidate but is not proven.", words: [["candidate", "a person who might be the answer"]] },
        { say: "The coins date the burial. They point to the early 7th century.", svg: tpStrip("Years AD", 580, 680, [["Early 7th century", 601, 633, "#f0b429"]], [["600", 600], ["650", 650]]), predict: P("What do the coins show?", ["The burial was in the early 7th century", "It was in 1066", "It was in 100 BC"], 0, "Early 7th century."), fact: "The burial is dated to the early 7th century; the coins are the main clue.", words: [["date", "to work out when something was made"]] },
        { say: "A king of East Anglia in those years was Raedwald. He is the favourite, but others are named too, such as Eorpwald, Sigeberht and Ecgric.", svg: tpCards("Candidates", [["Raedwald", "Favoured"], ["Eorpwald", "Possible"], ["Sigeberht", "Possible"]]), predict: P("Is it proven who was buried?", ["No, Raedwald is only favoured", "Yes, a sign names him", "Yes, a diary says so"], 0, "Not proven."), fact: "Alternatives include Eorpwald, Sigeberht and Ecgric.", words: [["proven", "shown to be true"]] },
        { say: "Nobody wrote the name on the ship. The date is also debated, so even the century of the burial rests on the coins.", svg: tpCards("What is debated", [["Who", "Not proven"], ["When", "Early 7th century"]]), fact: "The burial is dated to the early 7th century and the exact date is debated.", words: [["century", "one hundred years"]] },
        { say: "So the ship holds a rich person, perhaps a king. A good historian says what is likely and what is not proved.", svg: tpChain(["Clues", "Likely king", "Not proven", "New ideas"]), fact: "The burial is dated to the early 7th century and the exact date is debated.", words: [["likely", "probably true"]] }
      ], { engine: "predict", cfg: { title: "Who was buried?", beats: [
        { say: "The coins give a date.", svg: tpCards("Coins", [["?", "?"]]), reveal: tpCards("Coins", [["Early 7th century", "The burial's date"]]), predict: P("What do the coins give?", ["A date range", "A name", "A map"], 0, "Early 7th century.") },
        { say: "A king ruled East Anglia then.", svg: tpCards("King", [["?", "?"]]), reveal: tpCards("King", [["Raedwald", "Favoured candidate"]]), predict: P("Who is favoured?", ["Raedwald", "Alfred", "Offa"], 0, "Raedwald.") },
        { say: "But it is not proven.", svg: tpChain(["Raedwald?", "Others named", "New ideas"]), reveal: tpChain(["Raedwald?", "Others named", "Not proven"]), predict: P("Is it certain?", ["No", "Yes", "Yes, in a book"], 0, "Not proven.") }
      ] } }, [
        Q("Who is the favoured candidate for the burial?", "Raedwald, king of East Anglia", [["Alfred the Great", "person-swap"], ["Offa of Mercia", "person-swap"]], "Raedwald.", "BM-SUTTON"),
        Q("Is it proven who was buried?", "No", [["Yes, a name was found", "overclaim"], ["Yes, a book proves it", "overclaim"]], "Not proven.", "BM-SUTTON"),
        Q("What dates do the coins point to?", "The early 7th century", [["1066", "time-direction"], ["100 BC", "time-direction"]], "Early 7th century.", "BM-SUTTON"),
        Q("Which other king was named as a possibility?", "Eorpwald", [["Hulegu", "person-swap"], ["Ewuare", "person-swap"]], "Eorpwald.", "WIKI-ASENG"),
        Q("What does proven mean?", "Shown to be true", [["Very old", "word-guess"], ["Very big", "word-guess"]], "Shown to be true.", "BM-SUTTON"),
        Q("What does likely mean?", "Probably true", [["Certainly false", "word-guess"], ["Very loud", "word-guess"]], "Probably.", "BM-SUTTON", true)
      ]),
      lv(4, "evidence", "how-we-know", [
        { say: "In May 1939 a self-taught excavator named Basil Brown began digging Mound 1 at Sutton Hoo.", svg: tpCards("The dig", [["Basil Brown", "May 1939"], ["Edith Pretty", "The landowner"]]), fact: "Basil Brown, a self-taught excavator, began on Mound 1 in May 1939 for the landowner Edith Pretty.", words: [["excavator", "a person who digs to find the past"]] },
        { say: "The landowner was Edith Pretty. She asked him to dig the mounds on her land.", svg: tpStrip("Years", 1930, 1945, [["Dig", 1939, 1940, "#c8761f"]], [["1939", 1939]]), predict: P("Who owned the land?", ["Edith Pretty", "Basil Brown", "Raedwald"], 0, "Edith Pretty."), fact: "Edith Pretty owned the land.", words: [["landowner", "a person who owns land"]] },
        { say: "Bede wrote about the Angles, Saxons and Jutes. His book is a written source.", svg: tpCards("Sources", [["Bede", "Written account"], ["Dig", "Objects"]]), fact: "Bede wrote an account of the Anglo-Saxon settlement.", words: [["monk", "a man who lives in a religious community"]] },
        { say: "Objects and words together tell more than either alone. The Sutton Hoo ship has no written name.", svg: tpChain(["Objects", "Written sources", "Compare", "Careful ideas"]), fact: "The burial is dated to the early 7th century and the exact date is debated.", words: [["compare", "to look at how things are alike or different"]] },
        { say: "Digs can change ideas. Sutton Hoo showed England had rich rulers and wide links across the sea.", svg: tpCards("What it showed", [["Rich rulers", "Gold and garnet"], ["Sea links", "Frankish coins"]]), fact: "The purse held 37 gold coins, each from a different Frankish mint.", words: [["link", "a connection"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Ben says: A sign at Sutton Hoo names the king who was buried.", "Is Ben right?", "No, it is not proven who was buried", [["Yes, a sign names him", "overclaim"], ["Yes, in 1066", "number-swap"]], "No name.", "BM-SUTTON"),
        CL("Isla says: Sutton Hoo was first dug in the 1990s.", "Is Isla right?", "No, Basil Brown dug Mound 1 in May 1939", [["Yes, in the 1990s", "number-swap"], ["Yes, in 1066", "number-swap"]], "May 1939.", "BM-SUTTON"),
        CL("Owen says: The helmet was found whole.", "Is Owen right?", "No, it was shattered into many fragments", [["Yes, perfect", "false-certainty"], ["Yes, in a box", "false-certainty"]], "Shattered.", "BM-SUTTON")
      ] } }, [
        Q("Who began digging Mound 1 in May 1939?", "Basil Brown", [["Edith Pretty", "person-swap"], ["Bede", "person-swap"]], "Basil Brown.", "BM-SUTTON"),
        Q("Who owned the land?", "Edith Pretty", [["Basil Brown", "person-swap"], ["Alfred", "person-swap"]], "Edith Pretty.", "BM-SUTTON"),
        Q("What is an excavator?", "A person who digs to find the past", [["A kind of ship", "word-guess"], ["A king", "word-guess"]], "Digs.", "BM-SUTTON"),
        Q("Who wrote about the Angles, Saxons and Jutes?", "Bede", [["Offa", "person-swap"], ["Alfred", "person-swap"]], "Bede.", "EH-EARLYMED"),
        Q("What did the coins show about the burial?", "Links across the sea to Francia", [["It was a farm", "false-certainty"], ["Nothing at all", "false-certainty"]], "Frankish mints.", "BM-SUTTON"),
        Q("Is Sutton Hoo's king named on the ship?", "No", [["Yes, in runes", "overclaim"], ["Yes, in Latin", "overclaim"]], "Not proven.", "BM-SUTTON", true)
      ]),
      lv(5, "explain", "join-it-up", [
        { say: "Join it up. Romans left about 410. Angles, Saxons and Jutes settled.", svg: tpChain(["410: Romans leave", "449: settlers arrive", "Kingdoms form"]), fact: "Settlement began about 449.", words: [["kingdom", "a country ruled by a king"]] },
        { say: "Kingdoms grew. The traditional seven were Northumbria, Mercia, East Anglia, Wessex, Kent, Essex and Sussex.", svg: tpCards("Seven kingdoms", [["Northumbria", "North"], ["Mercia", "Middle"], ["Wessex", "South-west"], ["East Anglia", "East"]]), predict: P("How many kingdoms made the traditional Heptarchy?", ["Seven", "Two", "Seventy"], 0, "Seven."), fact: "The traditional Heptarchy was Northumbria, Mercia, East Anglia, Wessex, Kent, Essex and Sussex.", words: [["Heptarchy", "the seven Anglo-Saxon kingdoms"]] },
        { say: "Kings had rich burials like the ship at Sutton Hoo. East Anglia's king may have lain there.", svg: anShipSVG("A king's ship burial", 2), fact: "Raedwald, king of East Anglia, is the favoured candidate.", words: [["burial", "putting a body in the ground"]] },
        { say: "Christianity arrived. In 597 Augustine landed in Kent and became the first Archbishop of Canterbury.", svg: tpChain(["597: Augustine lands", "Archbishop of Canterbury", "Kingdoms convert"]), predict: P("Where did Augustine found the See?", ["Canterbury", "York", "Sutton Hoo"], 0, "Canterbury, 597."), fact: "Augustine landed at Thanet in Kent in 597 and became the first Archbishop of Canterbury.", words: [["See", "the seat of a bishop"]] },
        { say: "So settlers, kingdoms, kings and a new religion shaped England.", svg: tpChain(["Settlers", "Kingdoms", "Kings", "Christianity"]), fact: "Edward the Confessor died on 5 January 1066.", words: [["shape", "to form"]] }
      ], { engine: "explain", cfg: { title: "Join it up", hint: "Settlers, kingdoms, kings and Christianity.", cases: [
        { story: "How did Anglo-Saxon England form?", slots: [
          SL("The Romans left about...", "410", [["1410", "number-swap"], ["41", "number-swap"]], "410."),
          SL("Settlers named by Bede were the Angles, Saxons and...", "Jutes", [["Romans", "word-guess"], ["Vikings", "word-guess"]], "Jutes."),
          SL("Seven kingdoms formed the...", "Heptarchy", [["Danelaw", "word-guess"], ["Domesday", "word-guess"]], "Heptarchy."),
          SL("Augustine founded the See at...", "Canterbury", [["York", "place-swap"], ["London", "place-swap"]], "597.")] },
        { story: "What did a king's burial show?", slots: [
          SL("Sutton Hoo is in...", "East Anglia", [["Wessex", "place-swap"], ["Wales", "place-swap"]], "Suffolk."),
          SL("The ship was about...", "27 metres long", [["2.7 metres long", "number-swap"], ["270 metres long", "number-swap"]], "27 m."),
          SL("The coins came from...", "Francia", [["Rome", "place-swap"], ["Egypt", "place-swap"]], "Frankish mints."),
          SL("The king is...", "not proven", [["named on a stone", "overclaim"], ["certainly Alfred", "overclaim"]], "Not proven.")] }
      ] } }, [
        Q("How many kingdoms made the traditional Heptarchy?", "Seven", [["Two", "number-swap"], ["Seventy", "number-swap"]], "Seven.", "WIKI-ASENG"),
        Q("Which kingdom was in the east?", "East Anglia", [["Wessex", "place-swap"], ["Northumbria", "place-swap"]], "East Anglia.", "WIKI-ASENG"),
        Q("Where did Augustine become the first archbishop?", "Canterbury", [["York", "place-swap"], ["London", "place-swap"]], "Canterbury.", "EH-AUGUSTINE"),
        Q("When did Augustine land in Kent?", "597", [["795", "number-swap"], ["1597", "number-swap"]], "597.", "EH-AUGUSTINE"),
        Q("What was found in a ship burial?", "A helmet, gold and coins", [["A car", "time-direction"], ["A phone", "time-direction"]], "Rich finds.", "BM-SUTTON"),
        Q("What does Heptarchy mean here?", "The seven Anglo-Saxon kingdoms", [["A set of roads", "word-guess"], ["A kind of gem", "word-guess"]], "Seven kingdoms.", "WIKI-ASENG", true)
      ]),
      lv(6, "compare", "kings-and-counts", [
        { say: "Compare two famous kings. Offa of Mercia reigned 757 to 796. Alfred reigned 871 to 899.", svg: tpStrip("Years AD", 700, 950, [["Offa 757 to 796", 757, 796, "#8a4a9e"], ["Alfred 871 to 899", 871, 899, "#2f5fd0"]], [["757", 757], ["899", 899]]), fact: "Offa reigned 757 to 796 and Alfred died on 26 October 899.", words: [["reign", "the time a ruler rules"]] },
        { say: "Offa ruled 39 years. Alfred ruled about 28 years from 871 to 899.", svg: tpBars("Years of reign", [["Offa", 39, "#8a4a9e"], ["Alfred", 28, "#2f5fd0"]], 45, ""), predict: P("Who ruled longer?", ["Offa", "Alfred", "They were equal"], 0, "39 against 28 years."), fact: "Alfred was king of the West Saxons from 871 and died in 899.", words: [["longer", "for more time"]] },
        { say: "Compare lengths of Offa's Dyke. English Heritage says 82 miles of dyke along a 149-mile border. Historic England lists about 137 miles. The sources do not agree.", svg: tpBars("Miles, by source", [["English Heritage dyke", 82, "#c8761f"], ["Historic England list", 137, "#2f8a7a"], ["Border gap to Prestatyn", 149, "#8a4a9e"]], 160, " mi"), predict: P("Do experts agree on the dyke's length?", ["No, they give different figures", "Yes, exactly 150", "Yes, exactly 64"], 0, "They differ."), fact: "English Heritage gives 82 miles of dyke along a 149-mile border and Historic England lists about 220 km, so the sources differ.", words: [["disagree", "to have a different view"]] },
        { say: "At West Stow there were about 70 sunken buildings and 7 or 8 halls. Small houses outnumbered halls.", svg: tpBars("Buildings", [["Sunken buildings", 70, "#c8761f"], ["Halls", 8, "#8a4a9e"]], 80, ""), fact: "About 70 sunken-featured buildings (67 on the hill in Suffolk records) and 7 or 8 post-built halls were found at West Stow.", words: [["hall", "a large building for gatherings"]] },
        { say: "Even the sources disagree on counts. 67 to 70 sunken buildings. 7 or 8 halls.", svg: tpCards("Counts differ", [["Sunken buildings", "67 to 70"], ["Halls", "7 or 8"]]), fact: "The page gives inconsistent counts of buildings.", words: [["inconsistent", "not matching"]] }
      ], { engine: "explain", cfg: { title: "Compare the Anglo-Saxons", hint: "Use the strips and bars.", cases: [
        { story: "How do Offa and Alfred compare?", slots: [
          SL("Offa reigned from...", "757 to 796", [["871 to 899", "person-swap"], ["575 to 976", "number-swap"]], "Offa."),
          SL("Alfred reigned from...", "871 to 899", [["757 to 796", "person-swap"], ["178 to 998", "number-swap"]], "Alfred."),
          SL("Offa ruled for...", "about 39 years", [["about 3.9 years", "calc-slip"], ["about 390 years", "calc-slip"]], "796 minus 757."),
          SL("Alfred ruled for...", "about 28 years", [["about 2.8 years", "calc-slip"], ["about 280 years", "calc-slip"]], "899 minus 871.")] },
        { story: "How sure are the numbers?", slots: [
          SL("Offa's Dyke length is...", "debated", [["agreed", "overclaim"], ["unknown to anyone", "overclaim"]], "82, 137 or 149."),
          SL("Experts give...", "different figures", [["one figure", "overclaim"], ["no figures", "overclaim"]], "They differ."),
          SL("West Stow counts also...", "differ a little", [["match exactly", "overclaim"], ["are invented", "overclaim"]], "69 or 70."),
          SL("So a careful reader says...", "about", [["exactly", "overclaim"], ["never", "overclaim"]], "About.")] }
      ] } }, [
        Q("When did Offa reign?", "757 to 796", [["871 to 899", "person-swap"], ["575 to 976", "number-swap"]], "Offa.", "WIKI-ASENG"),
        Q("When did Alfred die?", "899", [["796", "number-swap"], ["989", "number-swap"]], "26 Oct 899.", "HC-ALFRED"),
        Q("Who ruled longer, Offa or Alfred?", "Offa", [["Alfred", "time-direction"], ["The same", "time-direction"]], "39 against 28.", "WIKI-ASENG"),
        Q("Which length is not given for Offa's Dyke?", "1,500 miles", [["82 miles", "number-swap"], ["149 miles", "number-swap"]], "82 and 149.", "EH-OFFA"),
        Q("What was more common at West Stow?", "Sunken-featured buildings", [["Halls", "false-certainty"], ["Castles", "false-certainty"]], "About 70 to 8.", "SUFFOLK-WESTSTOW"),
        Q("What does inconsistent mean?", "Not matching", [["Very large", "word-guess"], ["Very old", "word-guess"]], "Not matching.", "WIKI-WESTSTOW", true)
      ]),
      lv(7, "calculate", "anglo-saxon-sums", [
        { say: "How long ago was the Sutton Hoo burial, about 625? 2026 minus 625 is 1,401 years.", svg: tpBars("Years ago", [["Sutton Hoo", 1401, "#c8761f"]], 1600, ""), predict: P("What is 2026 minus 625?", ["1,401", "2,651", "1,601"], 0, "1,401."), fact: "The burial is dated to the early 7th century.", words: [["subtract", "to take one number from another"]] },
        { say: "How long from 449 to 1066? That is 617 years.", svg: tpBars("Years", [["449 to 1066", 617, "#8a4a9e"]], 700, ""), predict: P("What is 1066 minus 449?", ["617", "1,515", "517"], 0, "617."), fact: "Settlement began about 449 and the period ended in 1066.", words: [["about", "not exact"]] },
        { say: "Offa ruled 757 to 796. That is 39 years.", svg: tpBars("Years", [["757 to 796", 39, "#8a4a9e"]], 45, ""), predict: P("What is 796 minus 757?", ["39", "49", "29"], 0, "39."), fact: "Offa of Mercia reigned 757 to 796.", words: [["reign", "the time a ruler rules"]] },
        { say: "Alfred had 33 burhs about 30 km apart. A road through them could cover many kilometres. For two burhs, the distance is 30 km.", svg: tpBars("Burhs", [["Number", 33, "#2f5fd0"], ["Gap in km", 30, "#c8761f"]], 40, ""), fact: "Thirty-three burhs about 30 km apart formed a network of fortified towns.", words: [["burh", "a fortified Anglo-Saxon town"]] },
        { say: "Alfred won at Edington in 878. Athelstan became king of all England in 927. That is 49 years later.", svg: tpBars("Years", [["878 to 927", 49, "#2f8a7a"]], 55, ""), predict: P("What is 927 minus 878?", ["49", "59", "39"], 0, "49."), fact: "Athelstan became first king of all England in 927.", words: [["later", "after"]] }
      ], { engine: "predict", cfg: { title: "Anglo-Saxon sums", beats: [
        { say: "Sutton Hoo is about 625.", svg: tpBars("Year", [["625", 625, "#8a8f98"]], 2100, ""), reveal: tpBars("Years ago", [["Years ago", 1401, "#c8761f"]], 2100, ""), predict: P("How many years ago?", ["1,401", "625", "2,651"], 0, "2026 minus 625.") },
        { say: "Offa ruled 757 to 796.", svg: tpStrip("Years AD", 700, 850, [["Offa", 757, 796, "#8a4a9e"]], [["757", 757], ["796", 796]]), reveal: tpBars("Years", [["Reign", 39, "#8a4a9e"]], 45, ""), predict: P("How many years?", ["39", "49", "29"], 0, "796 minus 757.") },
        { say: "From 878 to 927.", svg: tpBars("Year", [["878", 878, "#8a8f98"]], 1000, ""), reveal: tpBars("Years", [["878 to 927", 49, "#2f8a7a"]], 55, ""), predict: P("How many years?", ["49", "59", "39"], 0, "927 minus 878.") }
      ] } }, [
        Q("What is 2026 minus 625?", "1,401", [["2,651", "calc-slip"], ["1,601", "calc-slip"]], "1,401.", "BM-SUTTON"),
        Q("What is 1066 minus 449?", "617", [["1,515", "calc-slip"], ["517", "calc-slip"]], "617.", "WIKI-ASENG"),
        Q("What is 796 minus 757?", "39", [["49", "calc-slip"], ["29", "calc-slip"]], "39.", "WIKI-ASENG"),
        Q("What is 927 minus 878?", "49", [["59", "calc-slip"], ["39", "calc-slip"]], "49.", "ROYAL-ATHELSTAN"),
        Q("How many burhs did Alfred have?", "Thirty-three", [["Three", "number-swap"], ["Three hundred", "number-swap"]], "33.", "WIKI-ALFRED"),
        Q("How many chapters did Alfred's law code have?", "120", [["12", "number-swap"], ["1,200", "number-swap"]], "120.", "WIKI-ALFRED", true)
      ]),
      lv(8, "interpret", "dyke-and-village", [
        { say: "Offa's Dyke is a long earth bank and ditch along the England and Wales border. In places the bank stands up to 3.5 metres high with a ditch up to 18 metres wide.", svg: tpBars("Size", [["Bank height (m)", 3.5, "#c8761f"], ["Ditch width (m)", 18, "#2f8a7a"]], 22, ""), fact: "The bank is up to 3.5 m high and the ditch up to 18 m wide.", words: [["dyke", "a long earth bank with a ditch"]] },
        { say: "Why was it built? Experts debate. Maybe for defence. Maybe to show Mercian power.", svg: tpCards("Why?", [["Defence", "Possible"], ["Show of power", "Possible"]]), predict: P("Why was Offa's Dyke built?", ["It is debated", "It is certain: defence", "It is certain: farming"], 0, "The purpose is debated."), fact: "Its purpose is debated: possibly defensive or a display of Mercian power.", words: [["purpose", "the reason for something"]] },
        { say: "At West Stow in Suffolk archaeologists found a village. Postholes showed where seven or eight halls once stood.", svg: anVillageSVG("A village and a hall", 0), fact: "Halls at West Stow were identified from their postholes.", words: [["posthole", "a hole where a wooden post once stood"]] },
        { say: "There were sunken-featured buildings too. They were small buildings with a floor dug below ground.", svg: anVillageSVG("Sunken building", 0), fact: "About 70 sunken-featured buildings were found at West Stow.", words: [["sunken", "below the ground"]] },
        { say: "People wove cloth. Loomweights were found in large numbers.", svg: anVillageSVG("Weaving", 1), predict: P("What shows that people wove cloth?", ["Loomweights", "Phones", "Coins from Rome"], 0, "Weaving tools were found."), fact: "Large numbers of loomweights for weaving were recovered.", words: [["loom", "a frame for weaving cloth"]] }
      ], { engine: "sort", cfg: { title: "Dyke or village?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Dyke facts are about a border. Village facts are about daily life.",
        bins: [{ id: "dyke", label: "Offa's Dyke" }, { id: "village", label: "West Stow village" }],
        items: [{ id: "border", label: "Follows the England and Wales border", icon: "ruler", bin: "dyke" }, { id: "ditch", label: "A 20 m wide bank and ditch", icon: "block", bin: "dyke" }, { id: "post", label: "Postholes show where halls stood", icon: "home", bin: "village" }, { id: "loom", label: "Loomweights for weaving", icon: "beads", bin: "village" }, { id: "sunk", label: "Sunken-featured buildings", icon: "bath", bin: "village" }] } }, [
        Q("What is a dyke?", "A long earth bank with a ditch", [["A kind of ship", "word-guess"], ["A stone castle", "word-guess"]], "Bank and ditch.", "HE-OFFA"),
        Q("Roughly where does Offa's Dyke run?", "Along the England and Wales border", [["Along the coast of Kent", "place-swap"], ["Across Scotland", "place-swap"]], "The border.", "EH-OFFA"),
        Q("Why was it built?", "It is debated", [["Certainly to farm", "overclaim"], ["Certainly to hold a market", "overclaim"]], "Debated.", "EH-OFFA"),
        Q("How were the halls at West Stow found?", "From their postholes", [["From signs", "false-certainty"], ["From photographs", "false-certainty"]], "Postholes.", "SUFFOLK-WESTSTOW"),
        Q("What shows weaving at West Stow?", "Loomweights", [["Phones", "time-direction"], ["Roman coins", "time-direction"]], "Weaving tools.", "ENC-WESTSTOW"),
        Q("What does sunken mean?", "Below the ground", [["Very high", "word-guess"], ["Very bright", "word-guess"]], "Below ground.", "WIKI-WESTSTOW", true)
      ]),
      lv(9, "distinguish", "legend-and-fact", [
        { say: "Alfred and the cakes is a famous story. A king hides and burns some cakes. Is it true?", svg: tpCards("A story", [["Alfred", "Hides and burns cakes"]]), fact: "The first written account of the cakes legend appears about a century after Alfred's death.", words: [["legend", "a story that may not be true"]] },
        { say: "The first account was written about 100 years after Alfred died in 899. So no one saw it and wrote it down at once.", svg: tpStrip("Years AD", 850, 1050, [["Alfred", 871, 899, "#2f5fd0"], ["First cakes account", 990, 1010, "#c8432f"]], [["899", 899]]), predict: P("When was the first account of the cakes written?", ["About a century after Alfred died", "In his lifetime", "In 1066"], 0, "About 100 years later."), fact: "The first written account of the cakes legend appears about a century after his death.", words: [["folklore", "stories passed down by ordinary people"]] },
        { say: "Alfred also founded the English Navy, some say. But Wessex had a royal fleet earlier. In 896 he ordered a small fleet of about a dozen longships.", svg: tpCards("A navy?", [["Said", "Founded the navy"], ["Page says", "Wessex had a fleet earlier"]]), predict: P("Did Alfred found the first English fleet?", ["No, Wessex had a royal fleet earlier", "Yes, the very first", "There was no fleet"], 0, "A fleet existed earlier."), fact: "The page says this was not the birth of the English Navy, since Wessex had a royal fleet earlier.", words: [["fleet", "a group of ships"]] },
        { say: "Better evidence exists for his burhs, his laws and his school. Thirty-three burhs. A law code of 120 chapters.", svg: tpCards("Better evidence", [["Burhs", "33"], ["Laws", "120 chapters"], ["School", "English and Latin"]]), fact: "Thirty-three burhs, about 30 km apart, formed a network of fortified towns.", words: [["evidence", "clues that show what is true"]] },
        { say: "A careful historian separates legend from recorded fact.", svg: tpChain(["Legend", "Check dates", "Check sources", "Fact or story?"]), fact: "Alfred issued a law code of 120 chapters.", words: [["recorded", "written down at the time"]] }
      ], { engine: "claim", cfg: { title: "Fact or story? Check the claim", questions: [
        CL("Mina says: The cakes story was written down in Alfred's lifetime.", "Is Mina right?", "No, the first account is about a century after his death", [["Yes, by Alfred himself", "overclaim"], ["Yes, in 878", "number-swap"]], "A century later.", "WIKI-ALFRED"),
        CL("Jake says: Alfred founded the first English fleet in 896.", "Is Jake right?", "No, Wessex had a royal fleet earlier", [["Yes, the first ever", "overclaim"], ["Yes, in 1066", "number-swap"]], "Earlier fleet.", "HC-ALFRED"),
        CL("Sara says: Offa's Dyke is exactly 150 miles long.", "Is Sara right?", "No, sources give 82 miles of dyke along a 149-mile border", [["Yes, exactly 150", "overclaim"], ["Yes, exactly 15", "number-swap"]], "Debated.", "EH-OFFA")
      ] } }, [
        Q("When does the first written cakes story appear?", "About a century after Alfred's death", [["In his lifetime", "overclaim"], ["In 1066", "time-direction"]], "A century later.", "WIKI-ALFRED"),
        Q("What is a legend?", "A story that may not be true", [["A kind of ship", "word-guess"], ["A type of gem", "word-guess"]], "A story.", "WIKI-ALFRED"),
        Q("Was 896 the birth of the English Navy?", "No, Wessex had a royal fleet earlier", [["Yes, exactly", "overclaim"], ["Yes, in Rome", "overclaim"]], "Not the birth.", "HC-ALFRED"),
        Q("How many fortified towns made up Alfred's burh network?", "33", [["3", "number-swap"], ["330", "number-swap"]], "33.", "WIKI-ALFRED"),
        Q("Is the length of Offa's Dyke agreed?", "No", [["Yes, 100 miles", "overclaim"], ["Yes, 1 mile", "overclaim"]], "Debated.", "EH-OFFA"),
        Q("What does folklore mean?", "Stories passed down by ordinary people", [["A law code", "word-guess"], ["A coin", "word-guess"]], "Passed down.", "WIKI-ALFRED", true)
      ]),
      lv(10, "imagine", "a-day-at-west-stow", [
        { say: "Imagine a morning at West Stow in the 500s. Smoke rises from a hall and small buildings.", svg: anVillageSVG("West Stow", 0), fact: "West Stow existed from the mid-5th to the early 7th century.", words: [["imagine", "to picture in your mind"]] },
        { say: "A family weaves cloth on a loom. Weights keep the threads tight.", svg: anVillageSVG("Weaving", 1), predict: P("What kept the threads tight?", ["Loomweights", "Magnets", "Rain"], 0, "Loomweights."), fact: "Large numbers of loomweights for weaving were recovered.", words: [["thread", "a thin strand of fibre"]] },
        { say: "Farmers use iron reaping hooks and shears. The fields around were not dug up, so we guess about them.", svg: tpCards("Tools", [["Reaping hook", "Iron"], ["Shears", "Iron"]]), fact: "Iron reaping hooks and a pair of shears were found.", words: [["reaping", "cutting grain"]] },
        { say: "In the hall people meet. The hall was a big post-built building.", svg: anVillageSVG("The hall", 0), fact: "Seven or eight halls were found.", words: [["gather", "to come together"]] },
        { say: "By about 650 the village was empty. People moved on. Today a reconstruction stands where the old one was.", svg: tpChain(["Mid 400s: village", "Early 600s: empty", "1974: rebuilding", "1999: opened"]), predict: P("When did the reconstruction work begin?", ["1974", "974", "1999"], 0, "1974."), fact: "Reconstruction began about 1974 (Suffolk records say 1973) and the site opened to the public in 1999.", words: [["reconstruct", "to build again"]] }
      ], { engine: "explain", cfg: { title: "A day at West Stow", hint: "Use the finds.", cases: [
        { story: "What might a day at West Stow have been like?", slots: [
          SL("People wove cloth with...", "loomweights", [["lasers", "time-direction"], ["screens", "time-direction"]], "Weaving tools."),
          SL("Farmers cut grain with...", "iron reaping hooks", [["lawnmowers", "time-direction"], ["combine harvesters", "time-direction"]], "Iron hooks."),
          SL("They gathered in...", "a hall", [["a cinema", "time-direction"], ["a castle", "time-direction"]], "Post-built halls."),
          SL("The village lies in...", "Suffolk", [["Kent", "place-swap"], ["Wales", "place-swap"]], "Near Bury St Edmunds.")] },
        { story: "How do we know and how is it shown today?", slots: [
          SL("Halls are found by their...", "postholes", [["windows", "word-guess"], ["roofs", "word-guess"]], "Postholes."),
          SL("A new village was built from...", "1974", [["1474", "number-swap"], ["1747", "number-swap"]], "1974."),
          SL("It opened to the public in...", "1999", [["1099", "number-swap"], ["1919", "number-swap"]], "1999."),
          SL("The village is on the River...", "Lark", [["Thames", "place-swap"], ["Nile", "place-swap"]], "The River Lark.")] }
      ] } }, [
        Q("Where is West Stow?", "Suffolk", [["Kent", "place-swap"], ["Wales", "place-swap"]], "Suffolk.", "SUFFOLK-WESTSTOW"),
        Q("What kept threads tight on a loom?", "Loomweights", [["Magnets", "material-guess"], ["Glue", "material-guess"]], "Loomweights.", "ENC-WESTSTOW"),
        Q("What did farmers cut grain with?", "Iron reaping hooks", [["Combine harvesters", "time-direction"], ["Chainsaws", "time-direction"]], "Iron hooks.", "WIKI-WESTSTOW"),
        Q("When did West Stow reconstruction begin?", "1974", [["974", "number-swap"], ["1999", "number-swap"]], "1974.", "WIKI-WESTSTOW"),
        Q("When did the site open to the public?", "1999", [["1099", "number-swap"], ["1919", "number-swap"]], "1999.", "WIKI-WESTSTOW"),
        Q("What does reconstruct mean?", "To build again", [["To forget", "word-guess"], ["To paint", "word-guess"]], "Build again.", "WIKI-WESTSTOW", true)
      ]),
      lv(11, "connect", "to-one-england", [
        { say: "From seven kingdoms to one England. The path is long. Start with raids. In 793 Vikings raided Lindisfarne.", svg: tpChain(["793: Lindisfarne raid", "Kingdoms attacked", "Alfred leads Wessex"]), fact: "Lindisfarne was raided in 793.", words: [["raid", "a sudden attack"]] },
        { say: "Alfred won at Edington in May 878. The Danish leader Guthrum agreed terms and was baptised.", svg: tpStrip("Years AD", 780, 960, [["Alfred", 871, 899, "#2f5fd0"], ["Edington", 878, 880, "#c8432f"]], [["793", 793], ["878", 878]]), predict: P("When was the battle of Edington?", ["878", "793", "1066"], 0, "878."), fact: "Alfred won a decisive victory at Edington in 878.", words: [["baptised", "welcomed into the Christian church"]] },
        { say: "A treaty divided the land. The part the Danes held was called the Danelaw.", svg: tpCards("Two parts", [["Alfred", "West and London"], ["Danelaw", "Danish-held land"]]), fact: "The Danelaw is named for the Danish-held territory defined by the treaty between Alfred and Guthrum.", words: [["treaty", "a written agreement"]] },
        { say: "Alfred built 33 burhs, fortified towns. This helped the English defend themselves.", svg: tpBars("Burhs", [["Alfred's burhs", 33, "#2f5fd0"]], 40, ""), fact: "Thirty-three burhs formed a network of fortified towns.", words: [["fortified", "made strong against attack"]] },
        { say: "In 927 Athelstan annexed Northumbria and became first king of all England.", svg: tpChain(["Kingdoms", "Alfred's burhs", "927 Athelstan", "One England"]), predict: P("Who became the first king of all England?", ["Athelstan", "Offa", "Raedwald"], 0, "Athelstan, 927."), fact: "Athelstan became first king of all England in 927 when he annexed Northumbria.", words: [["annex", "to add land to a kingdom"]] }
      ], { engine: "predict", cfg: { title: "To one England", beats: [
        { say: "Raiders attack Lindisfarne.", svg: tpCards("793", [["?", "?"]]), reveal: tpCards("793", [["Lindisfarne", "Raided"]]), predict: P("Which place was raided in 793?", ["Lindisfarne", "Canterbury", "Sutton Hoo"], 0, "Lindisfarne.") },
        { say: "Alfred defends Wessex.", svg: tpChain(["Danes attack", "?"]), reveal: tpChain(["Danes attack", "Edington 878", "Treaty"]), predict: P("What did Alfred win?", ["The Battle of Edington", "The Battle of Hastings", "The Battle of Troy"], 0, "Edington.") },
        { say: "Kings unite the land.", svg: tpChain(["Wessex", "?"]), reveal: tpChain(["Wessex", "Northumbria annexed", "One England 927"]), predict: P("Who became first king of all England?", ["Athelstan", "Alfred", "Offa"], 0, "Athelstan.") }
      ] } }, [
        Q("What place was raided in 793?", "Lindisfarne", [["Canterbury", "place-swap"], ["London", "place-swap"]], "793.", "EH-LINDISFARNE"),
        Q("Where did Alfred win in May 878?", "Edington", [["Hastings", "place-swap"], ["Stamford Bridge", "place-swap"]], "Edington.", "HC-ALFRED"),
        Q("What was the Danelaw?", "Danish-held territory defined by a treaty", [["A Roman road", "word-guess"], ["A kind of ship", "word-guess"]], "Danish-held land.", "ROYAL-ALFRED"),
        Q("Who became first king of all England?", "Athelstan", [["Offa", "person-swap"], ["Raedwald", "person-swap"]], "Athelstan.", "ROYAL-ATHELSTAN"),
        Q("When did Athelstan become king of all England?", "927", [["297", "number-swap"], ["1927", "number-swap"]], "927.", "ROYAL-ATHELSTAN"),
        Q("When did Edward the Confessor die?", "5 January 1066", [["5 January 1006", "number-swap"], ["5 January 1166", "number-swap"]], "1066.", "GOV-EDWARD", true)
      ]),
      lv(12, "synthesise", "what-we-know", [
        { say: "Sort what is recorded from what is debated. Augustine landing in Kent in 597 is recorded.", svg: tpStrip("Years AD", 350, 1100, [["Anglo-Saxon England", 449, 1066, "#8a4a9e"]], [["597", 597], ["927", 927], ["1066", 1066]]), fact: "Augustine landed in Kent in 597.", words: [["recorded", "written down"]] },
        { say: "Athelstan in 927 and Alfred at Edington in 878 are recorded too.", svg: tpChain(["878 Edington", "927 Athelstan", "1066 end"]), fact: "Athelstan was first king of all England in 927.", words: [["decisive", "settling the result"]] },
        { say: "Who lay in the Sutton Hoo ship is debated. Offa's Dyke's length and purpose are debated.", svg: tpCards("Debated", [["Sutton Hoo king", "Not proven"], ["Dyke length", "82 or 137 miles"], ["Dyke purpose", "Debated"]]), predict: P("What is debated?", ["Who was in the ship and the dyke's purpose", "That Athelstan existed", "That Alfred won at Edington"], 0, "Those are debated."), fact: "Raedwald is favoured but not proven.", words: [["debated", "argued over by experts"]] },
        { say: "The cakes story is a legend. The first account is about a century after Alfred died.", svg: tpCards("Legend", [["Cakes", "First written a century later"]]), fact: "The first written cakes account is about a century after Alfred's death.", words: [["legend", "a story that may not be true"]] },
        { say: "So Anglo-Saxon England was a land of kingdoms, kings, villages and new beliefs. Some facts are firm. Some are still argued over.", svg: tpChain(["Settlers", "Kingdoms", "Vikings and Alfred", "One England", "1066"]), fact: "Edward the Confessor died on 5 January 1066.", words: [["firm", "certain"]] }
      ], { engine: "sort", cfg: { title: "Recorded or debated?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Dates in the sources are recorded. Identities and purposes are argued over.",
        bins: [{ id: "rec", label: "Recorded" }, { id: "deb", label: "Debated or legend" }],
        items: [{ id: "aug", label: "Augustine founded the See in 597", icon: "paper", bin: "rec" }, { id: "edi", label: "Alfred won at Edington in 878", icon: "paper", bin: "rec" }, { id: "ath", label: "Athelstan king of all England in 927", icon: "paper", bin: "rec" }, { id: "ship", label: "Raedwald lay in the Sutton Hoo ship", icon: "bone", bin: "deb" }, { id: "dyke", label: "Offa's Dyke was built for defence", icon: "ruler", bin: "deb" }, { id: "cakes", label: "Alfred burned the cakes", icon: "pen", bin: "deb" }] } }, [
        Q("Which of these is recorded?", "Athelstan became king of all England in 927", [["Raedwald lay in the ship", "overclaim"], ["Alfred burned the cakes", "overclaim"]], "Recorded.", "ROYAL-ATHELSTAN"),
        Q("Which is debated?", "The purpose of Offa's Dyke", [["That Edward died in 1066", "false-certainty"], ["That Augustine reached Kent", "false-certainty"]], "Debated.", "EH-OFFA"),
        Q("Which is a legend?", "Alfred and the cakes", [["The Battle of Edington", "false-certainty"], ["The burhs", "false-certainty"]], "Legend.", "WIKI-ALFRED"),
        Q("What is the favoured candidate for the ship burial?", "Raedwald", [["Athelstan", "person-swap"], ["Augustine", "person-swap"]], "Not proven.", "BM-SUTTON"),
        Q("In which year did Edward the Confessor die?", "1066", [["1006", "number-swap"], ["1166", "number-swap"]], "1066.", "GOV-EDWARD"),
        Q("What does debated mean?", "Argued over by experts", [["Proved for certain", "word-guess"], ["Written in stone", "word-guess"]], "Argued over.", "EH-OFFA", true)
      ])
    ]
  });
})();
