// Victorian Britain and the Industrial Revolution (1779 to 1901). 12 levels. Prefix vc.

function vcCrystalSVG(cap, n) {
  let s = tpBg(cap, "#d9e8f2", "#c9d8a8");
  let g = '<path d="M40 150V96Q40 86 50 86H350Q360 86 360 96V150Z" fill="#dff0f7" stroke="' + INK + '" stroke-width="2.4"/><path d="M150 86V60Q150 40 200 40Q250 40 250 60V86" fill="#dff0f7" stroke="' + INK + '" stroke-width="2.4"/>';
  for (let i = 0; i < 12; i++) g += '<path d="M' + (60 + i * 25) + ' 86V150" stroke="#6a8fa6" stroke-width="1.6"/>';
  g += '<path d="M40 118H360" stroke="#6a8fa6" stroke-width="1.6"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + g + '</g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><rect x="170" y="130" width="60" height="20" fill="#8a6a3a" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="200" y="176" text-anchor="middle" style="font-size:12px">Iron frame, glass walls</text></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><path d="M20 150H380" stroke="' + INK + '" stroke-width="2.4"/><text class="svgt" x="200" y="198" text-anchor="middle" style="font-size:12px">Hyde Park, 1851</text></g>';
  return s + kCap(cap);
}

function vcRocketSVG(cap, n) {
  let s = tpBg(cap, "#e5ecef", "#b9c58e");
  s += '<path d="M10 164H390" stroke="' + INK + '" stroke-width="3"/><path d="M10 172H390" stroke="#8a8f98" stroke-width="2"/>';
  let t = '<rect x="110" y="118" width="110" height="30" rx="8" fill="#e8c23a" stroke="' + INK + '" stroke-width="2.4"/><rect x="108" y="96" width="24" height="26" fill="#1d2b3a"/><rect x="204" y="122" width="40" height="22" fill="#c8432f" stroke="' + INK + '" stroke-width="2.2"/>';
  t += '<circle cx="130" cy="156" r="14" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.4"/><circle cx="212" cy="156" r="10" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.4"/><circle cx="240" cy="156" r="10" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + t + '</g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><path d="M118 96Q108 74 124 58Q140 44 130 28" fill="none" stroke="#cfd6dc" stroke-width="8" stroke-linecap="round"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><rect x="262" y="124" width="70" height="26" rx="4" fill="#8a6a3a" stroke="' + INK + '" stroke-width="2.2"/><circle cx="278" cy="156" r="9" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/><circle cx="318" cy="156" r="9" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="200" y="190" text-anchor="middle" style="font-size:12px">A steam locomotive with a tender</text></g>';
  return s + kCap(cap);
}

function vcBridgeSVG(cap, n) {
  let s = tpBg(cap, "#dce8ea", "#a8c09a");
  s += '<path d="M0 150Q60 140 130 154T400 150V210H0Z" fill="#6bbbea" opacity=".7"/>';
  s += '<path d="M0 150V114Q40 100 76 114V150Z" fill="#9aa27a" stroke="' + INK + '" stroke-width="2"/><path d="M400 150V114Q360 100 324 114V150Z" fill="#9aa27a" stroke="' + INK + '" stroke-width="2"/>';
  let b = '<path d="M76 150Q200 66 324 150" fill="none" stroke="#c8432f" stroke-width="9" stroke-linecap="round"/><path d="M60 108H340" stroke="' + INK + '" stroke-width="5"/>';
  for (let i = 1; i < 8; i++) {
    const t = i / 8, x = 76 + 248 * t, y = (1 - t) * (1 - t) * 150 + 2 * t * (1 - t) * 66 + t * t * 150;
    b += '<path d="M' + x.toFixed(1) + ' 108V' + y.toFixed(1) + '" stroke="#c8432f" stroke-width="3"/>';
  }
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + b + '</g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><path d="M76 82H324" stroke="' + INK + '" stroke-width="2"/><path d="M76 76V88M324 76V88" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="200" y="72" text-anchor="middle" style="font-size:12px">About 30 metres across</text></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><text class="svgt" x="200" y="186" text-anchor="middle" style="font-size:12px">River Severn</text></g>';
  return s + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: a theme in British history that extends knowledge beyond 1066, such as the changing power of monarchs, is a statutory unit (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "HRP-VICT", text: "Historic Royal Palaces, Queen Victoria: the Victorian period lasted from her accession on 20 June 1837 to her death on 22 January 1901; she and Prince Albert had nine children; she died as Queen and Empress of India; the British Empire expanded to control more than one fifth of the world's land mass (checked 22 Dec 2026).", url: "https://www.hrp.org.uk/kensington-palace/history-and-stories/queen-victoria/" },
    { id: "RMG-VICT", text: "Royal Museums Greenwich, the Victorian era: it spans the 63-year reign of Queen Victoria, 1837 to 1901; by this time the role of the monarch was to reign rather than rule; Victoria served as figurehead for the nation (checked 22 Dec 2026).", url: "https://rmg.co.uk/stories/topics/what-happened-during-victorian-era" },
    { id: "HE-IRON", text: "Historic England, Ironbridge Gorge: in Coalbrookdale in 1709 the Quaker Abraham Darby I developed the technique of smelting iron with coke, which began the great iron revolution of the 18th century (checked 22 Dec 2026).", url: "https://historicengland.org.uk/listing/the-list/list-entry/1000090" },
    { id: "EH-IRONBRIDGE", text: "English Heritage, Iron Bridge: the world's first iron bridge crosses the River Severn; it was completed in 1779 and opened to traffic in 1781 (checked 22 Dec 2026).", url: "https://english-heritage.org.uk/visit/places/iron-bridge/history" },
    { id: "IGM-BRIDGE", text: "Ironbridge Gorge Museums: the gorge is rich in coal, iron ore, limestone, sand and clays; Abraham Darby III estimated the bridge would cost 3,200 pounds and work began in November 1777; about 384 tonnes of iron were needed; the Iron Bridge cost 6,000 pounds, half from share issues and half from Darby himself (checked 22 Dec 2026).", url: "https://www.ironbridge.org.uk/about-us/the-history-of-the-iron-bridge" },
    { id: "SMG-ROCKET", text: "Science Museum Group, Rocket: Rocket won the Rainhill locomotive trials of 1829 for the Liverpool and Manchester Railway; five locomotives entered and Rocket was the only one to complete the trials; the Stephensons won a 500 pound prize and the contract to build locomotives; Rocket averaged 12 mph with a top speed of 30 mph; it was designed by Robert Stephenson and built in Newcastle; a multi-tube boiler and a blast-pipe were a substantial advance (checked 22 Dec 2026).", url: "https://collection.sciencemuseumgroup.org.uk/objects/co26704" },
    { id: "SIM-ROCKET", text: "Science and Industry Museum, Rocket: Rocket was not designed by George Stephenson, as is often thought, because he was fully engaged in building the Liverpool and Manchester Railway (checked 22 Dec 2026).", url: "https://blog.scienceandindustrymuseum.org.uk/rocket-engineering-excellence/" },
    { id: "WHE-ROCKET", text: "World History Encyclopedia, Stephenson's Rocket: the Liverpool to Manchester line, the first inter-city service, opened on 15 September 1830 (checked 22 Dec 2026, secondary source).", url: "https://www.worldhistory.org/Stephenson%27s_Rocket/" },
    { id: "PARL-FACT33", text: "UK Parliament Living Heritage, the 1833 Factory Act: no child under 9 could work in factories; children aged 9 to 13 were limited to 8 hours a day and 48 hours a week; those aged 13 to 18 to 12 hours a day; children under 13 had to have two hours of schooling a day; four inspectors were responsible for about 4,000 mills, so the Act was widely evaded (checked 22 Dec 2026).", url: "https://webtest.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact" },
    { id: "PARL-FACT44", text: "UK Parliament Living Heritage, later factory legislation: in 1844 Parliament passed a Factories Act that was in effect the first health and safety act in Britain; dangerous machinery had to be securely fenced off (checked 22 Dec 2026).", url: "https://webtest.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/laterfactoryleg" },
    { id: "RCT-EXHIB", text: "Royal Collection Trust, Great Exhibition of 1851: it opened on 1 May 1851 to a crowd of 20,000 people in the building dubbed the Crystal Palace; there were 13,937 British and international exhibitors; it ran for about five months and had over 6 million visitors (checked 22 Dec 2026).", url: "https://www.rct.uk/group/381/content/explore/themes/great-exhibition-of-1851" },
    { id: "LM-EXHIB", text: "London Museum, the Great Exhibition: the profits were used to found the Victoria and Albert Museum, the Science Museum and the Natural History Museum; the Crystal Palace was later moved to Sydenham and was destroyed by fire in 1936 (checked 22 Dec 2026).", url: "https://www.londonmuseum.org.uk/collections/london-stories/what-was-great-exhibition-1851/" },
    { id: "GETTY-CP", text: "Getty, Crystal Palace: the main building was 1,851 feet long and 408 feet wide with a central transept 128 feet high, built of cast iron, wood and glass (checked 22 Dec 2026).", url: "https://www.getty.edu/cona/CONAFullSubject.aspx?subid=700002861" },
    { id: "VAM-CP", text: "Victoria and Albert Museum, Crystal Palace model: the structure was built principally from pre-fabricated cast iron and had 300,000 panes of glass (checked 22 Dec 2026).", url: "https://collections.vam.ac.uk/item/O233875" },
    { id: "WIKI-CP", text: "Wikipedia, The Crystal Palace: designed by Joseph Paxton; three times the size of St Paul's Cathedral; 293,000 panes of glass made by Chance Brothers (checked 22 Dec 2026, secondary source).", url: "https://en.wikipedia.org/wiki/The_Crystal_Palace" },
    { id: "PARL-EDU", text: "UK Parliament Living Heritage, school key dates: the 1870 Education Act set up board schools alongside church schools; the 1880 Act made school compulsory for children aged 5 to 10; in 1893 the age was raised to 11 and in 1899 to 12 (checked 22 Dec 2026).", url: "https://webtest.parliament.uk/about/living-heritage/transformingsociety/livinglearning/school/keydates" },
    { id: "LM-STINK", text: "London Museum, how Bazalgette built London's first super-sewer: after the Great Stink of the summer of 1858 Joseph Bazalgette, Chief Engineer of the Metropolitan Board of Works, was hired to solve London's sewage problem; his network of brick-lined tunnels and pumping stations was completed in 1875 and much of it is still used today; Parliament initially offered 2.5 million pounds (checked 22 Dec 2026).", url: "https://londonmuseum.org.uk/collections/london-stories/how-bazalgette-built-londons-first-super-sewer/" },
    { id: "WIKI-IRONBRIDGE", text: "Wikipedia, Ironbridge: the area is promoted as the birthplace of the Industrial Revolution, but the Industrial Revolution did not begin in any one place (checked 22 Dec 2026, secondary source).", url: "https://en.wikipedia.org/wiki/Ironbridge" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "his-victorians", subject: "social", year: 5, strand: "Britain after 1066: the power of kings", title: "Victorian Britain and the Industrial Revolution", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "victorian-place-and-time", [
        { say: "You are in Hyde Park in London on 1 May 1851. A huge glass hall called the Crystal Palace is opening for the Great Exhibition.", svg: vcCrystalSVG("The Crystal Palace", 2), fact: "The Great Exhibition opened on 1 May 1851 in the building dubbed the Crystal Palace.", words: [["exhibition", "a show where things are displayed to the public"]] },
        { say: "Queen Victoria is on the throne. The Victorian age began on 20 June 1837 and ended with her death on 22 January 1901.", svg: tpStrip("Years AD", 1770, 1910, [["Iron Bridge to Rocket", 1779, 1830, "#8a8f98"], ["Victoria's reign", 1837, 1901, "#8a4a9e"]], [["1779", 1779], ["1851", 1851], ["1901", 1901]]), predict: P("In which year did the Victorian age begin?", ["1837", "1737", "1901"], 0, "1837."), fact: "The Victorian period lasted from Queen Victoria's accession on 20 June 1837 to her death on 22 January 1901.", words: [["accession", "the day a ruler becomes king or queen"]] },
        { say: "Victoria reigned, but she did not rule alone. By then the monarch's role was to reign rather than rule. This is the strand about the power of kings.", svg: tpChain(["1066: kings rule", "1649: Parliament wins", "Victoria: reigns, not rules"]), fact: "By the Victorian era the role of the monarch was to reign, rather than rule (Royal Museums Greenwich).", words: [["figurehead", "a leader who stands for the nation but does not make every decision"]] },
        { say: "Before Victoria, something huge was already changing Britain. It is called the Industrial Revolution. Find it on the ribbon.", draw: function (el) { return drawRibbon(el, { from: 1500, to: 2026, ids: ["tudors", "stuarts", "victorians"], focus: "victorians" }); }, fact: "The Iron Bridge was completed in 1779, in the early days of the Industrial Revolution (English Heritage).", words: [["Industrial Revolution", "the time when machines and factories changed how goods were made"]] }
      ], { engine: "explain", cfg: { title: "Who and when?", hint: "Look at the strip.", cases: [
        { story: "Where and when are you in the Victorian age?", slots: [
          SL("The Great Exhibition opened in...", "1851", [["1581", "number-swap"], ["1951", "number-swap"]], "1851."),
          SL("It was held in a building made of iron and...", "glass", [["wood only", "material-guess"], ["stone", "material-guess"]], "Glass."),
          SL("The building was nicknamed the...", "Crystal Palace", [["Banqueting House", "place-swap"], ["White Tower", "place-swap"]], "Crystal Palace."),
          SL("It stood in...", "Hyde Park, London", [["Whitehall", "place-swap"], ["Coalbrookdale", "place-swap"]], "Hyde Park.")] },
        { story: "How long was the Victorian age?", slots: [
          SL("It began in...", "1837", [["1387", "number-swap"], ["1873", "number-swap"]], "1837."),
          SL("It ended in...", "1901", [["1801", "number-swap"], ["1910", "number-swap"]], "1901."),
          SL("The monarch was...", "Queen Victoria", [["Queen Elizabeth I", "person-swap"], ["King Charles I", "person-swap"]], "Queen Victoria."),
          SL("The queen's role was to...", "reign rather than rule", [["rule alone", "overclaim"], ["lead the army", "overclaim"]], "Reign rather than rule.")] }
      ] } }, [
        Q("In which year did Queen Victoria become queen?", "1837", [["1387", "number-swap"], ["1901", "time-direction"]], "1837.", "HRP-VICT"),
        Q("In which year did the Victorian age end?", "1901", [["1801", "number-swap"], ["1837", "time-direction"]], "1901.", "HRP-VICT"),
        Q("In which year did the Great Exhibition open?", "1851", [["1581", "number-swap"], ["1951", "number-swap"]], "1851.", "RCT-EXHIB"),
        Q("In which city was the Great Exhibition?", "London", [["York", "place-swap"], ["Liverpool", "place-swap"]], "London.", "RCT-EXHIB"),
        Q("What was the monarch's role by Victorian times?", "To reign rather than rule", [["To rule without Parliament", "overclaim"], ["To make every law", "overclaim"]], "Reign, not rule.", "RMG-VICT"),
        Q("What is an exhibition?", "A show where things are displayed", [["A kind of factory", "word-guess"], ["A type of railway", "word-guess"]], "A show.", "RCT-EXHIB", true)
      ]),
      lv(2, "observe", "iron-and-steam", [
        { say: "Our story starts in a Shropshire valley called Coalbrookdale. In 1709 Abraham Darby I found a way to smelt iron using coke.", svg: tpCards("Coalbrookdale, 1709", [["Who", "Abraham|Darby I"], ["What", "Iron smelted|with coke"]]), fact: "In 1709 the Quaker Abraham Darby I developed smelting iron with coke at Coalbrookdale (Historic England).", words: [["smelt", "to heat rock to get the metal out"]] },
        { say: "The gorge had coal, iron ore, limestone, sand and clays. That made it a good place to make iron.", svg: vcBridgeSVG("Ironbridge Gorge", 2), predict: P("Why was the gorge good for iron?", ["It held the materials close together", "It was near the sea", "It had no rain"], 0, "Coal, iron ore and limestone in one place."), fact: "The gorge is rich in coal, iron ore, limestone, sand and clays (Ironbridge Gorge Museums).", words: [["ore", "rock that contains metal"]] },
        { say: "In 1779 the world's first iron bridge was completed over the River Severn. It opened to traffic in 1781.", svg: vcBridgeSVG("The Iron Bridge", 1), fact: "The Iron Bridge was completed in 1779 and opened to traffic in 1781 (English Heritage).", words: [["cast iron", "iron poured into a mould"]] },
        { say: "In October 1829 five engines raced at Rainhill. Only Rocket finished. It won 500 pounds.", svg: vcRocketSVG("Rocket", 1), predict: P("How many engines finished the trials?", ["One", "Five", "None"], 0, "Only Rocket."), fact: "Five locomotives entered the Rainhill trials and Rocket was the only one to complete them. The Stephensons won 500 pounds.", words: [["locomotive", "an engine that pulls a train"]] },
        { say: "The Liverpool and Manchester Railway opened on 15 September 1830. It was the first inter-city line.", svg: vcRocketSVG("The first inter-city line", 2), fact: "The Liverpool to Manchester line, the first inter-city service, opened on 15 September 1830 (World History Encyclopedia).", words: [["inter-city", "between two cities"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Bridge or engine?", hint: "Which facts belong to the Iron Bridge? Which belong to Rocket?",
        bins: [{ id: "bridge", label: "The Iron Bridge" }, { id: "rocket", label: "Rocket" }],
        items: [{ id: "sev", label: "Crosses the River Severn", icon: "waves", bin: "bridge" }, { id: "cas", label: "Made of cast iron", icon: "block", bin: "bridge" }, { id: "dar", label: "Built by Abraham Darby III", icon: "pen", bin: "bridge" }, { id: "rai", label: "Won the Rainhill trials", icon: "paper", bin: "rocket" }, { id: "rob", label: "Designed by Robert Stephenson", icon: "pen", bin: "rocket" }, { id: "fiv", label: "Won a prize of 500 pounds", icon: "beads", bin: "rocket" }] }, SORTCFG) }, [
        Q("Who first smelted iron with coke at Coalbrookdale in 1709?", "Abraham Darby I", [["Robert Stephenson", "person-swap"], ["Joseph Paxton", "person-swap"]], "Abraham Darby I.", "HE-IRON"),
        Q("Which river does the Iron Bridge cross?", "The Severn", [["The Thames", "place-swap"], ["The Mersey", "place-swap"]], "The Severn.", "EH-IRONBRIDGE"),
        Q("In which year was the Iron Bridge completed?", "1779", [["1979", "number-swap"], ["1479", "number-swap"]], "1779.", "EH-IRONBRIDGE"),
        Q("How many engines finished the Rainhill trials?", "One", [["Five", "number-swap"], ["Three", "number-swap"]], "Only Rocket.", "SMG-ROCKET"),
        Q("When did the Liverpool and Manchester Railway open?", "15 September 1830", [["15 September 1930", "number-swap"], ["15 September 1730", "time-direction"]], "15 September 1830.", "WHE-ROCKET"),
        Q("What does smelt mean?", "To heat rock to get the metal out", [["To weave cloth", "word-guess"], ["To build a bridge", "word-guess"]], "To get the metal out.", "HE-IRON", true)
      ]),
      lv(3, "infer", "why-rocket-won", [
        { say: "Rocket's boiler had many tubes. Hot gases passed through them. This heated the water much faster.", svg: vcRocketSVG("A faster boiler", 1), predict: P("What did the multi-tube boiler help Rocket do?", ["Make steam faster", "Carry more coal", "Stay quiet"], 0, "Make steam faster."), fact: "Rocket combined a multi-tube boiler and a blast-pipe, which the Science Museum Group calls a substantial advance over earlier designs.", words: [["boiler", "a tank where water is heated into steam"]] },
        { say: "Rocket averaged 12 mph and reached 30 mph at its fastest. That was far quicker than a horse could pull a load for long.", svg: tpBars("Rocket's speed, mph", [["Average", 12, "#2f5fd0"], ["Top speed", 30, "#c8432f"]], 32, " mph"), fact: "Rocket averaged 12 mph with a top speed of 30 mph (Science Museum Group).", words: [["mph", "miles in each hour"]] },
        { say: "Many people think George Stephenson designed Rocket. The Science and Industry Museum says he did not. His son Robert did.", svg: tpCards("Who designed it?", [["Often said", "George|Stephenson"], ["Museums say", "Robert|Stephenson"]], ["#8a8f98", "#17856b"]), predict: P("Who designed Rocket?", ["Robert Stephenson", "George Stephenson", "Abraham Darby"], 0, "Robert."), fact: "Rocket was not designed by George Stephenson, as is often thought. Robert Stephenson designed it.", words: [["design", "to plan how something will be made"]] },
        { say: "Because Rocket worked so well, the Stephensons also won the contract to build engines for the new railway.", svg: tpChain(["Rainhill trials 1829", "Rocket wins", "Contract to build engines"]), fact: "The Stephensons won a 500 pound prize and the contract to produce locomotives for the Liverpool and Manchester Railway.", words: [["contract", "an agreement to do a job for pay"]] }
      ], { engine: "predict", cfg: { title: "Why did Rocket win?", beats: [
        { say: "Five engines enter the trials.", svg: tpChain(["Five enter", "?"]), reveal: tpChain(["Five enter", "Only Rocket finishes", "Rocket wins"]), predict: P("Who won?", ["Rocket", "Novelty", "Perseverance"], 0, "Rocket.") },
        { say: "A new boiler heats water faster.", svg: tpChain(["Many tubes", "?"]), reveal: tpChain(["Many tubes", "Water heats faster", "More steam"]), predict: P("What is the result?", ["More steam", "Less steam", "No steam"], 0, "More steam.") },
        { say: "The railway needs engines.", svg: tpChain(["Rocket wins", "?"]), reveal: tpChain(["Rocket wins", "Stephensons get the contract", "Engines for the line"]), predict: P("What did the winners get?", ["The contract", "A castle", "A crown"], 0, "The contract.") }
      ] } }, [
        Q("What helped Rocket make steam faster?", "A multi-tube boiler", [["A bigger chimney only", "overclaim"], ["A wooden roof", "material-guess"]], "The multi-tube boiler.", "SMG-ROCKET"),
        Q("What was Rocket's top speed?", "30 mph", [["3 mph", "number-swap"], ["300 mph", "number-swap"]], "30 mph.", "SMG-ROCKET"),
        Q("What was Rocket's average speed at Rainhill?", "12 mph", [["120 mph", "number-swap"], ["2 mph", "number-swap"]], "12 mph.", "SMG-ROCKET"),
        Q("Who designed Rocket?", "Robert Stephenson", [["George Stephenson", "person-swap"], ["Joseph Paxton", "person-swap"]], "Robert Stephenson.", "SIM-ROCKET"),
        Q("What did the Stephensons win besides the prize?", "The contract to build engines", [["A royal title", "false-certainty"], ["A castle", "false-certainty"]], "The contract.", "SMG-ROCKET"),
        Q("What is a boiler?", "A tank where water is heated into steam", [["A kind of bridge", "word-guess"], ["A type of rail", "word-guess"]], "It makes steam.", "SMG-ROCKET", true)
      ]),
      lv(4, "evidence", "weigh-the-claims", [
        { say: "Claims about the Industrial Revolution need checking. First claim: the Iron Bridge was the world's first iron bridge.", svg: vcBridgeSVG("Claim one", 1), fact: "English Heritage calls the Iron Bridge the world's first iron bridge.", words: [["claim", "a statement that may be true or false"]] },
        { say: "Second claim: George Stephenson designed Rocket. The Science and Industry Museum says this is often thought but is wrong.", svg: tpCards("Claim two", [["Claim", "George|designed it"], ["Museum", "Robert|designed it"]], ["#8a8f98", "#17856b"]), predict: P("Is the claim about George right?", ["No", "Yes"], 0, "No."), fact: "Rocket was not designed by George Stephenson, as is so often thought (Science and Industry Museum).", words: [["often thought", "something many people believe"]] },
        { say: "Third claim: Rocket won easily because the other engines broke down or dropped out. The museum says Rocket was the only one to complete the trials.", svg: vcRocketSVG("Claim three", 2), fact: "Five locomotives entered and Rocket was the only one to complete the trials (Science Museum Group).", words: [["complete", "to finish"]] },
        { say: "Fourth claim: the Industrial Revolution began in one place. Ironbridge is called its birthplace. But one source says it did not begin in any one place.", svg: tpCards("Claim four", [["Often said", "Ironbridge is|the birthplace"], ["Caution", "No single|starting place"]]), fact: "Ironbridge is promoted as the birthplace of the Industrial Revolution, but the Industrial Revolution did not begin in any one place (Wikipedia, secondary).", words: [["birthplace", "the place where something began"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Ravi says: George Stephenson designed Rocket.", "Is Ravi right?", "No, Robert Stephenson designed it", [["Yes, he designed it alone", "person-swap"], ["Yes, in 1779", "number-swap"]], "Robert designed it.", "SIM-ROCKET"),
        CL("Tess says: Five engines finished the Rainhill trials.", "Is Tess right?", "No, only Rocket finished", [["Yes, all five finished", "number-swap"], ["Yes, four finished", "number-swap"]], "Only Rocket.", "SMG-ROCKET"),
        CL("Jo says: The Iron Bridge was built in 1829.", "Is Jo right?", "No, it was completed in 1779", [["Yes, in 1829", "number-swap"], ["Yes, in 1851", "number-swap"]], "1779.", "EH-IRONBRIDGE")
      ] } }, [
        Q("What does English Heritage call the Iron Bridge?", "The world's first iron bridge", [["The first stone bridge", "material-guess"], ["The longest bridge", "overclaim"]], "The first iron bridge.", "EH-IRONBRIDGE"),
        Q("Which museum says George Stephenson did not design Rocket?", "The Science and Industry Museum", [["The Royal Navy Museum", "false-certainty"], ["The Crystal Palace", "false-certainty"]], "The Science and Industry Museum.", "SIM-ROCKET"),
        Q("How many locomotives entered the Rainhill trials?", "Five", [["Fifteen", "number-swap"], ["Two", "number-swap"]], "Five.", "SMG-ROCKET"),
        Q("Did the Industrial Revolution begin in only one place?", "No, it did not begin in any one place", [["Yes, only at Ironbridge", "overclaim"], ["Yes, only in London", "overclaim"]], "Not in one place.", "WIKI-IRONBRIDGE"),
        Q("How much did the Iron Bridge cost?", "6,000 pounds", [["60 pounds", "number-swap"], ["600,000 pounds", "number-swap"]], "6,000 pounds.", "IGM-BRIDGE"),
        Q("What is a claim?", "A statement that may be true or false", [["A kind of engine", "word-guess"], ["A type of iron", "word-guess"]], "A statement.", "SIM-ROCKET", true)
      ]),
      lv(5, "explain", "factory-act-1833", [
        { say: "Factories were new and had few rules. Many children worked in them. Parliament wanted to set limits.", svg: tpChain(["New factories", "Few rules", "Parliament acts"]), fact: "By the 1830s the determination within Parliament to regulate factory conditions had strengthened (UK Parliament).", words: [["regulate", "to control with rules"]] },
        { say: "In 1833 Parliament passed a Factory Act. No child under 9 could work in the factories.", svg: tpCards("1833 Factory Act", [["Under 9", "No factory|work"], ["Age 9 to 13", "8 hours|a day"], ["Age 13 to 18", "12 hours|a day"]]), predict: P("What was the youngest age allowed to work?", ["9", "5", "13"], 0, "Nine."), fact: "No child under 9 could work in factories. Children aged 9 to 13 were limited to 8 hours a day and 48 hours a week.", words: [["limit", "the most that is allowed"]] },
        { say: "Children under 13 also had to have two hours of schooling every day.", svg: tpChain(["Under 13", "Work limited", "Two hours of school"]), fact: "Children under 13 had to receive two hours of elementary schooling each day.", words: [["elementary", "basic"]] },
        { say: "The Act created four inspectors to check about 4,000 mills. That was far too few, so many owners ignored the rules.", svg: tpBars("Mills and inspectors", [["Mills", 4000, "#8a8f98"], ["Inspectors", 4, "#c8432f"]], 4200, ""), predict: P("Could four inspectors check every mill?", ["No", "Yes"], 0, "No."), fact: "The inspectorate was far too small for about 4,000 mills, so the Act was widely evaded.", words: [["inspector", "a person who checks that rules are followed"]] },
        { say: "In 1844 Parliament passed another Factories Act. Dangerous machinery had to be fenced off. It was in effect the first health and safety act in Britain.", svg: tpChain(["1844 Act", "Machines fenced off", "First health and safety law"]), fact: "The 1844 Factories Act was in effect the first health and safety act in Britain. Dangerous machinery was to be securely fenced off.", words: [["safety", "protection from harm"]] }
      ], { engine: "explain", cfg: { title: "What the 1833 Act did", hint: "Use the ages and numbers.", cases: [
        { story: "Which children could work in factories under the 1833 Act?", slots: [
          SL("The Act banned work for children under...", "9", [["5", "number-swap"], ["13", "number-swap"]], "Under 9."),
          SL("Children aged 9 to 13 could work at most...", "8 hours a day", [["12 hours a day", "number-swap"], ["2 hours a day", "number-swap"]], "8 hours."),
          SL("Those aged 13 to 18 could work up to...", "12 hours a day", [["8 hours a day", "number-swap"], ["24 hours a day", "number-swap"]], "12 hours."),
          SL("Children under 13 also had...", "two hours of school a day", [["a day off each week", "false-certainty"], ["free meals", "false-certainty"]], "Two hours of school.")] },
        { story: "Why was the 1833 Act often broken?", slots: [
          SL("The Act created...", "four inspectors", [["400 inspectors", "number-swap"], ["no inspectors", "false-certainty"]], "Four."),
          SL("They had about this many mills to check...", "4,000", [["40", "number-swap"], ["400,000", "number-swap"]], "About 4,000."),
          SL("So owners could often...", "ignore the rules", [["never break the rules", "overclaim"], ["close the mills", "false-certainty"]], "Evade the Act."),
          SL("A later Act in 1844 required...", "dangerous machinery to be fenced off", [["children to work longer", "false-certainty"], ["no schools", "false-certainty"]], "Fenced machinery.")] }
      ] } }, [
        Q("What was the youngest age allowed to work in factories in 1833?", "9", [["5", "number-swap"], ["13", "number-swap"]], "Nine.", "PARL-FACT33"),
        Q("How many hours a day could children aged 9 to 13 work?", "8", [["12", "number-swap"], ["2", "number-swap"]], "8.", "PARL-FACT33"),
        Q("How much schooling did under-13s get each day?", "Two hours", [["Eight hours", "number-swap"], ["None", "false-certainty"]], "Two hours.", "PARL-FACT33"),
        Q("How many inspectors did the 1833 Act create?", "Four", [["Forty", "number-swap"], ["Four hundred", "number-swap"]], "Four.", "PARL-FACT33"),
        Q("What did the 1844 Factories Act require?", "Dangerous machinery to be fenced off", [["Children to work longer", "false-certainty"], ["Mills to close", "false-certainty"]], "Fenced machinery.", "PARL-FACT44"),
        Q("What does an inspector do?", "Checks that rules are followed", [["Builds engines", "word-guess"], ["Smelts iron", "word-guess"]], "Checks rules.", "PARL-FACT33", true)
      ]),
      lv(6, "compare", "numbers-of-1851", [
        { say: "The Great Exhibition had 13,937 exhibitors. That is about 14,000 people and firms showing their goods.", svg: tpBars("Exhibitors", [["Exhibitors, about", 14000, "#2f5fd0"]], 15000, ""), fact: "There were 13,937 British and international exhibitors (Royal Collection Trust).", words: [["exhibitor", "someone who shows their goods at an exhibition"]] },
        { say: "Over 6 million visits were made in about five months. 20,000 people came on the opening day.", svg: tpBars("People", [["Opening day", 20000, "#c8432f"], ["Whole exhibition, over", 6000000, "#8a4a9e"]], 6500000, ""), fact: "It opened on 1 May 1851 to a crowd of 20,000 and had over 6 million visitors in about five months.", words: [["visitor", "a person who comes to see something"]] },
        { say: "The Crystal Palace was 1,851 feet long and 408 feet wide. The central transept was 128 feet high.", svg: tpBars("Crystal Palace, feet", [["Length", 1851, "#2f5fd0"], ["Width", 408, "#17856b"], ["Central height", 128, "#c8761f"]], 2000, " ft"), fact: "The main building was 1,851 feet long and 408 feet wide with a central transept 128 feet high (Getty).", words: [["transept", "the part of a building that crosses the main hall"]] },
        { say: "The Iron Bridge was estimated to cost 3,200 pounds. It cost 6,000 pounds. Costs often grow.", svg: tpBars("Iron Bridge cost, pounds", [["Estimate", 3200, "#8a8f98"], ["Real cost", 6000, "#c8432f"]], 6500, ""), predict: P("Which is bigger?", ["The real cost", "The estimate"], 0, "6,000 against 3,200."), fact: "Abraham Darby III estimated the bridge would cost 3,200 pounds. The Iron Bridge cost 6,000 pounds.", words: [["estimate", "a careful guess"]] }
      ], { engine: "explain", cfg: { title: "Compare the numbers", hint: "Use the bars.", cases: [
        { story: "How big was the Great Exhibition?", slots: [
          SL("The number of exhibitors was about...", "14,000", [["1,400", "number-swap"], ["140,000", "number-swap"]], "13,937."),
          SL("Visitors numbered over...", "6 million", [["60,000", "number-swap"], ["600", "number-swap"]], "Over 6 million."),
          SL("On opening day the crowd was about...", "20,000", [["2,000", "number-swap"], ["200,000", "number-swap"]], "20,000."),
          SL("It lasted about...", "five months", [["five days", "number-swap"], ["five years", "number-swap"]], "Five months.")] },
        { story: "How big was the Crystal Palace?", slots: [
          SL("Its length was...", "1,851 feet", [["185 feet", "number-swap"], ["18,510 feet", "number-swap"]], "1,851."),
          SL("Its width was...", "408 feet", [["48 feet", "number-swap"], ["4,080 feet", "number-swap"]], "408."),
          SL("The central transept stood...", "128 feet high", [["12 feet high", "number-swap"], ["1,280 feet high", "number-swap"]], "128."),
          SL("The longest side was its...", "length", [["height", "word-guess"], ["width", "word-guess"]], "Length.")] }
      ] } }, [
        Q("About how many exhibitors were at the Great Exhibition?", "14,000", [["1,400", "number-swap"], ["140,000", "number-swap"]], "13,937.", "RCT-EXHIB"),
        Q("About how many visitors came in total?", "Over 6 million", [["Over 60,000", "number-swap"], ["Over 600", "number-swap"]], "Over 6 million.", "RCT-EXHIB"),
        Q("How long was the Crystal Palace?", "1,851 feet", [["185 feet", "number-swap"], ["18,510 feet", "number-swap"]], "1,851 feet.", "GETTY-CP"),
        Q("How high was the central transept?", "128 feet", [["12 feet", "number-swap"], ["1,280 feet", "number-swap"]], "128 feet.", "GETTY-CP"),
        Q("What was the Iron Bridge's estimated cost?", "3,200 pounds", [["32 pounds", "number-swap"], ["32,000 pounds", "number-swap"]], "3,200.", "IGM-BRIDGE"),
        Q("What is an estimate?", "A careful guess", [["An exact count", "false-certainty"], ["A kind of bill", "word-guess"]], "A careful guess.", "IGM-BRIDGE", true)
      ]),
      lv(7, "calculate", "victorian-sums", [
        { say: "Victoria became queen in 1837 and died in 1901. 1901 minus 1837 is 64.", svg: tpStrip("Years AD", 1830, 1905, [["Victoria's reign", 1837, 1901, "#8a4a9e"]], [["1837", 1837], ["1901", 1901]]), predict: P("What is 1901 minus 1837?", ["64", "74", "54"], 0, "64."), fact: "Victoria's accession was on 20 June 1837 and her death on 22 January 1901.", words: [["subtract", "to take one number away from another"]] },
        { say: "But the reign began in June and ended in January. So it lasted 63 years and about 7 months. Royal Museums Greenwich says 63 years.", svg: tpChain(["20 June 1837", "63 years", "22 January 1901"]), fact: "The Victorian era spans the 63-year reign of Queen Victoria, 1837 to 1901 (Royal Museums Greenwich).", words: [["reign", "the time a king or queen rules"]] },
        { say: "The Iron Bridge was completed in 1779. The Great Exhibition was in 1851. 1851 minus 1779 is 72 years.", svg: tpChain(["1779: Iron Bridge", "72 years", "1851: Great Exhibition"]), predict: P("What is 1851 minus 1779?", ["72", "62", "82"], 0, "72 years."), fact: "The Iron Bridge was completed in 1779 and the Great Exhibition opened in 1851.", words: [["gap", "a time or space with nothing in it"]] },
        { say: "Children aged 9 to 13 could work 8 hours a day and 48 hours a week. 48 divided by 8 is 6 days.", svg: tpBars("Working week", [["Hours a day", 8, "#2f5fd0"], ["Hours a week", 48, "#c8432f"]], 50, ""), predict: P("What is 48 divided by 8?", ["6", "8", "4"], 0, "6."), fact: "Children aged 9 to 13 were limited to 8 hours a day with a maximum of 48 hours a week.", words: [["divide", "to share into equal groups"]] },
        { say: "Four inspectors had about 4,000 mills. 4,000 divided by 4 is 1,000 mills each.", svg: tpBars("Mills for each inspector", [["Mills each", 1000, "#8a4a9e"]], 1200, ""), predict: P("What is 4,000 divided by 4?", ["1,000", "100", "10,000"], 0, "1,000."), fact: "Four inspectors were responsible for about 4,000 mills (UK Parliament).", words: [["each", "every one of a group"]] }
      ], { engine: "predict", cfg: { title: "Victorian sums", beats: [
        { say: "Victoria reigned from 1837 to 1901.", svg: tpChain(["1837 to 1901", "?"]), reveal: tpChain(["1837 to 1901", "64 on the calendar"]), predict: P("What is 1901 minus 1837?", ["64", "74", "54"], 0, "64.") },
        { say: "Iron Bridge 1779. Exhibition 1851.", svg: tpChain(["1779", "1851", "?"]), reveal: tpChain(["1779", "1851", "72 years"]), predict: P("What is 1851 minus 1779?", ["72", "62", "82"], 0, "72.") },
        { say: "Bridge cost 6,000. The estimate was 3,200.", svg: tpChain(["6,000", "3,200", "?"]), reveal: tpChain(["6,000", "3,200", "2,800 more"]), predict: P("What is 6,000 minus 3,200?", ["2,800", "3,800", "2,200"], 0, "2,800.") }
      ] } }, [
        Q("What is 1901 minus 1837?", "64", [["74", "calc-slip"], ["54", "calc-slip"]], "64.", "HRP-VICT"),
        Q("What is 1851 minus 1779?", "72", [["62", "calc-slip"], ["82", "calc-slip"]], "72.", "EH-IRONBRIDGE"),
        Q("What is 6,000 minus 3,200?", "2,800", [["3,800", "calc-slip"], ["2,200", "calc-slip"]], "2,800.", "IGM-BRIDGE"),
        Q("What is 48 divided by 8?", "6", [["8", "calc-slip"], ["4", "calc-slip"]], "6.", "PARL-FACT33"),
        Q("What is 4,000 divided by 4?", "1,000", [["100", "calc-slip"], ["10,000", "calc-slip"]], "1,000.", "PARL-FACT33"),
        Q("What does divide mean?", "Share into equal groups", [["Add together", "word-guess"], ["Make bigger", "word-guess"]], "Equal groups.", "PARL-FACT33", true)
      ]),
      lv(8, "interpret", "what-the-exhibition-left", [
        { say: "The Great Exhibition showed goods from many nations. It was the first international exhibition of manufactured products.", svg: vcCrystalSVG("A world on show", 1), fact: "The Great Exhibition of 1851 was the first international exhibition of manufactured products (Museum of London).", words: [["manufactured", "made in a factory"]] },
        { say: "The money it made was used to found three museums in London: the Victoria and Albert Museum, the Science Museum and the Natural History Museum.", svg: tpCards("What it paid for", [["First", "V and A|Museum"], ["Second", "Science|Museum"], ["Third", "Natural History|Museum"]]), predict: P("What happened to the profits?", ["They founded museums", "They built a castle", "They paid the queen"], 0, "They founded museums."), fact: "The profits were used to found the Victoria and Albert Museum, the Science Museum and the Natural History Museum.", words: [["profit", "money left after costs are paid"]] },
        { say: "After the exhibition the Crystal Palace was moved to Sydenham. It was destroyed by fire in 1936.", svg: tpStrip("Years AD", 1850, 1940, [["Hyde Park", 1851, 1854, "#2f5fd0"], ["Sydenham", 1854, 1936, "#17856b"]], [["1851", 1851], ["1936", 1936]]), fact: "The Crystal Palace was moved to Sydenham in 1854 and destroyed by fire in 1936 (London Museum).", words: [["dismantle", "to take apart"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "During 1851 or after?", hint: "Some things happened at the exhibition. Others came later.",
        bins: [{ id: "during", label: "During 1851" }, { id: "after", label: "Afterwards" }],
        items: [{ id: "ope", label: "Opened on 1 May to a crowd of 20,000", icon: "paper", bin: "during" }, { id: "exh", label: "13,937 exhibitors showed their goods", icon: "beads", bin: "during" }, { id: "vis", label: "Over 6 million visits were made", icon: "ruler", bin: "during" }, { id: "mus", label: "Profits founded three museums", icon: "pen", bin: "after" }, { id: "syd", label: "The Crystal Palace moved to Sydenham", icon: "home", bin: "after" }, { id: "fir", label: "The Crystal Palace was destroyed by fire in 1936", icon: "block", bin: "after" }] }, SORTCFG) }, [
        Q("What was the Great Exhibition the first of?", "An international exhibition of manufactured products", [["A trade war", "false-certainty"], ["A royal wedding", "false-certainty"]], "International exhibition.", "RCT-EXHIB"),
        Q("What did the profits found?", "Three London museums", [["Three castles", "false-certainty"], ["Three railways", "false-certainty"]], "Three museums.", "LM-EXHIB"),
        Q("Where was the Crystal Palace moved to?", "Sydenham", [["Liverpool", "place-swap"], ["Coalbrookdale", "place-swap"]], "Sydenham.", "LM-EXHIB"),
        Q("In which year was the Crystal Palace destroyed by fire?", "1936", [["1636", "number-swap"], ["1963", "number-swap"]], "1936.", "LM-EXHIB"),
        Q("Which happened first?", "The exhibition opened", [["The museums were founded from profits", "time-direction"], ["The palace was destroyed by fire", "time-direction"]], "The opening.", "RCT-EXHIB"),
        Q("What does manufactured mean?", "Made in a factory", [["Grown on a farm", "word-guess"], ["Found in a cave", "word-guess"]], "Made in a factory.", "RCT-EXHIB", true)
      ]),
      lv(9, "distinguish", "the-crystal-palace", [
        { say: "The Crystal Palace was built of cast iron, wood and glass. The V and A says it had 300,000 panes of glass.", svg: vcCrystalSVG("Iron and glass", 1), fact: "The structure was built principally from pre-fabricated cast iron and had 300,000 panes of glass (V and A).", words: [["pane", "one sheet of glass in a window"]] },
        { say: "Another source says 293,000 panes. The two figures differ a little. The V and A rounds it.", svg: tpCards("Two counts", [["V and A", "300,000|panes"], ["Wikipedia", "293,000|panes"]], ["#2f5fd0", "#c8761f"]), predict: P("Do the sources give exactly the same number?", ["No, they differ a little", "Yes, exactly"], 0, "They differ."), fact: "Wikipedia gives 293,000 panes made by Chance Brothers; the V and A gives 300,000.", words: [["round", "to change a number to a simpler one that is close"]] },
        { say: "The building was three times the size of St Paul's Cathedral, according to Wikipedia. Treat it as secondary and check it.", svg: tpCards("Size claim", [["Said", "Three times|St Paul's"], ["Check", "Use primary|sources"]]), fact: "Wikipedia says the Crystal Palace was three times the size of St Paul's Cathedral (secondary source).", words: [["secondary source", "a book or page written later using other sources"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Mira says: The Crystal Palace was built of stone.", "Is Mira right?", "No, it was cast iron, wood and glass", [["Yes, stone", "material-guess"], ["Yes, brick", "material-guess"]], "Iron, wood and glass.", "GETTY-CP"),
        CL("Ben says: The Crystal Palace was in Liverpool.", "Is Ben right?", "No, it was in Hyde Park in London", [["Yes, in Liverpool", "place-swap"], ["Yes, at Coalbrookdale", "place-swap"]], "Hyde Park.", "RCT-EXHIB"),
        CL("Lily says: The Crystal Palace still stands in Hyde Park.", "Is Lily right?", "No, it moved to Sydenham and burned in 1936", [["Yes, it was never moved", "overclaim"], ["Yes, it was rebuilt in 1851", "overclaim"]], "It burned in 1936.", "LM-EXHIB")
      ] } }, [
        Q("What was the Crystal Palace mainly made of?", "Cast iron, wood and glass", [["Stone and slate", "material-guess"], ["Brick and thatch", "material-guess"]], "Iron, wood and glass.", "GETTY-CP"),
        Q("About how many panes of glass did the V and A give?", "300,000", [["30,000", "number-swap"], ["3,000", "number-swap"]], "300,000.", "VAM-CP"),
        Q("What number of panes does Wikipedia give?", "293,000", [["29,300", "number-swap"], ["2,930,000", "number-swap"]], "293,000.", "WIKI-CP"),
        Q("Who designed the Crystal Palace?", "Joseph Paxton", [["Robert Stephenson", "person-swap"], ["Joseph Bazalgette", "person-swap"]], "Paxton.", "WIKI-CP"),
        Q("Why might two sources give different counts?", "They may round or count differently", [["One of them is always lying", "overclaim"], ["Numbers change by themselves", "overclaim"]], "Rounding or counting.", "VAM-CP"),
        Q("What is a secondary source?", "A source written later using other sources", [["The first object made", "word-guess"], ["A second copy of a map", "word-guess"]], "Written later.", "WIKI-CP", true)
      ]),
      lv(10, "imagine", "going-to-school", [
        { say: "Imagine a child in the 1860s. School was not yet something every child had to do.", svg: tpChain(["1860s", "School not compulsory", "Many children not at school"]), fact: "The 1870 Education Act set up board schools alongside church schools (UK Parliament).", words: [["compulsory", "something you must do by law"]] },
        { say: "In 1870 a new Act set up school boards to build schools where they were needed.", svg: tpCards("1870", [["Education Act", "Board schools|set up"], ["Run by", "Local school|boards"]]), predict: P("What did the 1870 Act set up?", ["Board schools", "Factories", "Railways"], 0, "Board schools."), fact: "The 1870 Education Act established a system of school boards to build and manage schools where needed.", words: [["board", "a group of people who manage something"]] },
        { say: "In 1880 school became compulsory for all children from 5 to 10.", svg: tpStrip("Age", 4, 13, [["Must go to school", 5, 10, "#17856b"]], [["5", 5], ["10", 10]]), fact: "The 1880 Education Act made school compulsory for all children between the ages of 5 and 10 (UK Parliament).", words: [["attend", "to go to"]] },
        { say: "The age rose to 11 in 1893 and to 12 in 1899.", svg: tpChain(["1880: age 10", "1893: age 11", "1899: age 12"]), predict: P("What was the leaving age in 1899?", ["12", "10", "14"], 0, "Twelve."), fact: "In 1893 the age of compulsory attendance was raised to 11, and in 1899 to 12.", words: [["raise", "to make higher"]] }
      ], { engine: "explain", cfg: { title: "Schooling for all", hint: "Follow the dates.", cases: [
        { story: "How did schooling become compulsory?", slots: [
          SL("The Education Act that set up board schools was in...", "1870", [["1780", "number-swap"], ["1907", "number-swap"]], "1870."),
          SL("School became compulsory in...", "1880", [["1808", "number-swap"], ["1980", "number-swap"]], "1880."),
          SL("Compulsory ages in 1880 were...", "5 to 10", [["10 to 15", "number-swap"], ["3 to 4", "number-swap"]], "5 to 10."),
          SL("By 1899 the age had risen to...", "12", [["8", "number-swap"], ["18", "number-swap"]], "12.")] },
        { story: "Who ran the new schools?", slots: [
          SL("Board schools were run by...", "locally elected school boards", [["the king alone", "false-certainty"], ["factory owners", "false-certainty"]], "Local school boards."),
          SL("They were built where schools were...", "needed", [["unwanted", "false-certainty"], ["banned", "false-certainty"]], "Needed."),
          SL("Church schools...", "carried on alongside", [["were all closed", "overclaim"], ["became factories", "false-certainty"]], "Carried on."),
          SL("The 1870 Act was...", "the start of national schooling", [["the end of schools", "false-certainty"], ["only for adults", "false-certainty"]], "A start.")] }
      ] } }, [
        Q("What did the 1870 Education Act set up?", "Board schools", [["Railways", "false-certainty"], ["Factories", "false-certainty"]], "Board schools.", "PARL-EDU"),
        Q("In which year did school become compulsory for 5 to 10 year olds?", "1880", [["1808", "number-swap"], ["1980", "number-swap"]], "1880.", "PARL-EDU"),
        Q("What was the compulsory age range in 1880?", "5 to 10", [["10 to 15", "number-swap"], ["3 to 4", "number-swap"]], "5 to 10.", "PARL-EDU"),
        Q("To what age was it raised in 1893?", "11", [["13", "number-swap"], ["9", "number-swap"]], "11.", "PARL-EDU"),
        Q("To what age was it raised in 1899?", "12", [["10", "number-swap"], ["14", "number-swap"]], "12.", "PARL-EDU"),
        Q("What does compulsory mean?", "You must do it by law", [["You may choose it", "word-guess"], ["It is free", "word-guess"]], "By law.", "PARL-EDU", true)
      ]),
      lv(11, "connect", "the-great-stink", [
        { say: "London grew fast. Waste went into the River Thames. In the summer of 1858 the smell became so bad it was called the Great Stink.", svg: tpChain(["Waste in the Thames", "Hot summer of 1858", "The Great Stink"]), fact: "The summer of 1858 saw the Great Stink overwhelm London (London Museum).", words: [["sewage", "waste water carried away from homes"]] },
        { say: "It was so bad that Parliament, beside the river, had to act.", svg: tpChain(["Great Stink", "Parliament by the river", "Money for sewers"]), predict: P("Why did Parliament act?", ["The smell reached the Houses of Parliament", "A king ordered it", "A war began"], 0, "The smell reached Parliament."), fact: "The Great Stink focused the minds of politicians, who sanctioned a building project on an unseen scale (Science Museum).", words: [["politician", "a person who works in government"]] },
        { say: "An engineer called Joseph Bazalgette was hired to solve the problem. Parliament first offered 2.5 million pounds.", svg: tpCards("Bazalgette", [["Job", "Chief Engineer|Metropolitan Board"], ["Money offered", "2.5 million|pounds"]]), fact: "Joseph Bazalgette was Chief Engineer of the Metropolitan Board of Works. Parliament initially offered 2.5 million pounds (London Museum).", words: [["engineer", "a person who designs and builds things"]] },
        { say: "His network of brick-lined tunnels and pumping stations was completed in 1875. Much of it is still used today.", svg: tpChain(["1858: Great Stink", "Tunnels and pumping stations", "1875: completed"]), predict: P("In which year was the sewer network completed?", ["1875", "1858", "1901"], 0, "1875."), fact: "His solution, completed in 1875, was a network of brick-lined tunnels and pumping stations so future-proof that much of it is still used today.", words: [["pumping station", "a building where pumps move water along"]] }
      ], { engine: "predict", cfg: { title: "From stink to sewers", beats: [
        { say: "Summer 1858: heat and waste.", svg: tpChain(["Hot summer", "?"]), reveal: tpChain(["Hot summer", "River smells", "The Great Stink"]), predict: P("What was it called?", ["The Great Stink", "The Great Fire", "The Great Exhibition"], 0, "The Great Stink.") },
        { say: "Parliament decides.", svg: tpChain(["Parliament", "?"]), reveal: tpChain(["Parliament", "Funds a plan", "Bazalgette hired"]), predict: P("Who was hired?", ["Joseph Bazalgette", "Joseph Paxton", "Robert Stephenson"], 0, "Bazalgette.") },
        { say: "Work goes on for years.", svg: tpChain(["Tunnels built", "?"]), reveal: tpChain(["Tunnels built", "Pumping stations", "Done in 1875"]), predict: P("When was it done?", ["1875", "1851", "1830"], 0, "1875.") }
      ] } }, [
        Q("In which summer was the Great Stink?", "1858", [["1688", "number-swap"], ["1885", "number-swap"]], "1858.", "LM-STINK"),
        Q("Who was hired to solve London's sewage problem?", "Joseph Bazalgette", [["Joseph Paxton", "person-swap"], ["Abraham Darby", "person-swap"]], "Bazalgette.", "LM-STINK"),
        Q("When was Bazalgette's sewer network completed?", "1875", [["1857", "number-swap"], ["1901", "time-direction"]], "1875.", "LM-STINK"),
        Q("How much did Parliament first offer?", "2.5 million pounds", [["25,000 pounds", "number-swap"], ["250 million pounds", "number-swap"]], "2.5 million.", "LM-STINK"),
        Q("What was the network made of?", "Brick-lined tunnels and pumping stations", [["Wooden pipes only", "material-guess"], ["Iron bridges", "material-guess"]], "Brick tunnels.", "LM-STINK"),
        Q("What is sewage?", "Waste water carried away from homes", [["Fresh drinking water", "false-certainty"], ["Coal from a mine", "word-guess"]], "Waste water.", "LM-STINK", true)
      ]),
      lv(12, "synthesise", "recorded-or-debated", [
        { say: "Some things are well recorded. The Great Exhibition opened on 1 May 1851. Rainhill was in October 1829. The Iron Bridge was completed in 1779.", svg: tpChain(["1779 bridge", "1829 Rainhill", "1851 Exhibition"]), fact: "The Iron Bridge was completed in 1779, the Rainhill trials were in October 1829 and the Great Exhibition opened on 1 May 1851.", words: [["recorded", "written down at the time"]] },
        { say: "Sources can differ on small counts. The Crystal Palace had 300,000 panes by the V and A and 293,000 by Wikipedia.", svg: tpCards("Two counts", [["V and A", "300,000"], ["Wikipedia", "293,000"]], ["#2f5fd0", "#c8761f"]), predict: P("Which is better to say?", ["About 300,000", "Exactly 300,000 for sure"], 0, "About 300,000."), fact: "The V and A gives 300,000 panes. Wikipedia gives 293,000.", words: [["about", "close to, not exact"]] },
        { say: "Some claims are debated. Many call Ironbridge the birthplace of the Industrial Revolution, but one source says it did not begin in one place.", svg: tpCards("Debated", [["Often said", "Birthplace|of the IR"], ["Caution", "Not one|place"]]), fact: "Ironbridge is promoted as the birthplace of the Industrial Revolution, but the Industrial Revolution did not begin in any one place.", words: [["debate", "to discuss different views"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Recorded or debated?", hint: "Dates are firm. Counts and big claims are argued.",
        bins: [{ id: "rec", label: "Well recorded" }, { id: "deb", label: "Differs, debated or wrongly said" }],
        items: [{ id: "ope", label: "The Great Exhibition opened on 1 May 1851", icon: "paper", bin: "rec" }, { id: "ind", label: "Victoria became queen on 20 June 1837", icon: "paper", bin: "rec" }, { id: "iro", label: "The Iron Bridge was completed in 1779", icon: "paper", bin: "rec" }, { id: "pan", label: "The exact number of panes in the Crystal Palace", icon: "ruler", bin: "deb" }, { id: "bir", label: "That the Industrial Revolution began in one place", icon: "pen", bin: "deb" }, { id: "geo", label: "That George Stephenson designed Rocket", icon: "pen", bin: "deb" }] }, SORTCFG) }, [
        Q("Which of these is well recorded?", "The Great Exhibition opened on 1 May 1851", [["The exact number of panes", "false-certainty"], ["That Ironbridge was the only birthplace", "false-certainty"]], "Recorded.", "RCT-EXHIB"),
        Q("Which differs between sources?", "The number of panes in the Crystal Palace", [["The year of Victoria's accession", "false-certainty"], ["The year the Iron Bridge was completed", "false-certainty"]], "Sources differ.", "VAM-CP"),
        Q("Which monarch gave her name to the age?", "Queen Victoria", [["Queen Elizabeth I", "person-swap"], ["King Charles II", "person-swap"]], "Queen Victoria.", "HRP-VICT"),
        Q("What was the monarch's role by Victorian times?", "To reign rather than rule", [["To rule without Parliament", "overclaim"], ["To lead every army", "overclaim"]], "Reign, not rule.", "RMG-VICT"),
        Q("Which statement about where the Industrial Revolution began is better supported?", "It did not begin in any one place", [["It began only at Ironbridge", "overclaim"], ["It began only in London", "overclaim"]], "Not one place.", "WIKI-IRONBRIDGE"),
        Q("What does debated mean?", "People argue about it", [["Everyone agrees", "false-certainty"], ["It is carved in stone", "word-guess"]], "People argue.", "WIKI-IRONBRIDGE", true)
      ])
    ]
  });
})();
