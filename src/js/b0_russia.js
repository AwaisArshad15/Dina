// Russia: Kievan Rus to Catherine the Great, landing Moscow AD 1547. 12 levels. Prefix ru.

function ruDomesSVG(cap, n) {
  let s = tpBg(cap, "#e4ecf4", "#c9d6a8");
  function dome(x, y, w, h, col, k) {
    return '<g data-seq="' + k + '/4" data-rise="8" data-ms="520"><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + (h) + '" fill="#e9dcc0" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + (x - w / 2 - 4) + ' ' + y + 'Q' + (x - w / 2 - 6) + ' ' + (y - w * 0.9) + ' ' + x + ' ' + (y - w * 1.1) + 'Q' + (x + w / 2 + 6) + ' ' + (y - w * 0.9) + ' ' + (x + w / 2 + 4) + ' ' + y + 'Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + x + ' ' + (y - w * 1.1) + 'V' + (y - w * 1.1 - 10) + '" stroke="' + INK + '" stroke-width="2.4"/></g>';
  }
  s += dome(200, 106, 44, 74, "#c8432f", 0);
  s += dome(130, 128, 30, 52, "#2f8a7a", 1);
  s += dome(270, 128, 30, 52, "#f0b429", 2);
  s += dome(80, 146, 22, 34, "#2f5fd0", 3);
  s += dome(320, 146, 22, 34, "#8a4a9e", 3);
  if (n >= 1) s += '<g data-seq="3/4" data-rise="6" data-ms="520"><rect x="0" y="180" width="400" height="14" fill="#a8452f" stroke="' + INK + '" stroke-width="2"/><path d="M0 180V172M30 180V172M60 180V172M90 180V172M120 180V172M150 180V172M180 180V172M210 180V172M240 180V172M270 180V172M300 180V172M330 180V172M360 180V172M390 180V172" stroke="' + INK + '" stroke-width="5"/></g>';
  return s + kCap(cap);
}

function ruRiverSVG(cap, n) {
  let s = tpBg(cap, "#e6eef2", "#c3d49a");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><path d="M200 20Q230 70 200 110T210 200" fill="none" stroke="#5f9bc4" stroke-width="14" stroke-linecap="round"/></g>';
  s += '<g data-seq="1/3" data-rise="6" data-ms="520"><circle cx="200" cy="36" r="10" fill="#c8432f" stroke="' + INK + '" stroke-width="2.4"/><text class="svgt" x="222" y="40" style="font-size:12px">Novgorod</text><circle cx="212" cy="110" r="10" fill="#8a4a9e" stroke="' + INK + '" stroke-width="2.4"/><text class="svgt" x="234" y="114" style="font-size:12px">Kyiv</text></g>';
  if (n >= 1) s += '<g data-seq="2/3" data-rise="6" data-ms="520"><circle cx="208" cy="188" r="10" fill="#2f5fd0" stroke="' + INK + '" stroke-width="2.4"/><text class="svgt" x="230" y="192" style="font-size:12px">Black Sea</text></g>';
  return s + kCap(cap);
}

(function () {
  const ruMap = { sky: "#e6eef2", land: "#c3d49a", sea: "M0 170Q120 160 220 176T400 170V210H0Z", river: "M160 20Q190 70 170 120" };
  const SRC = [
    { id: "WIKI-KIEVAN", text: "Wikipedia, Kievan Rus' (secondary): the tribes revolted against the Varangians in 862 and Rurik later ruled alone and died around 879; the Primary Chronicle says Oleg captured Kiev in 882 and made it the capital; Olga ruled as regent after Igor's death in 945 until about 963; Vladimir was baptised around 987 and ordered Kiev baptised in August 988; Yaroslav the Wise ruled from 1019 to 1054, promulgated the Russkaya Pravda and built Saint Sophia Cathedral in Kiev; the siege of Kiev in 1240 is generally seen as the end of Kievan Rus', during the Mongol invasion of 1237 to 1241; the trade route from the Varangians to the Greeks ran along the Dnieper to the Black Sea and Constantinople; Kievan Rus' was the first East Slavic state; the Primary Chronicle, produced in the 12th century, is the main early source (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Kievan_Rus%27" },
    { id: "WIKI-IVAN", text: "Wikipedia, Ivan the Terrible (secondary): born 25 August 1530; Grand Prince of Moscow from 13 December 1533; crowned first Tsar of all Russia on 16 January 1547; Kazan fell on 2 October 1552; Russian troops conquered the Astrakhan khanate in campaigns in 1554 and 1556; Saint Basil's Cathedral was built to commemorate the seizure of Kazan, with no construction dates given; he left Moscow on 3 December 1564 and decreed the oprichnina, which was abolished in 1572; the Livonian War began in 1558 and ended with the Truce of Plussa in 1583; Yermak began the conquest of Siberia in 1580; he died on 28 March 1584 after a stroke while playing chess, and his son Feodor I reigned from 1584 to 1598 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Ivan_the_Terrible" },
    { id: "WIKI-PETER", text: "Wikipedia, Peter the Great (secondary): born 9 June 1672; co-ruler from 1682 with his half-brother Ivan V, who died in 1696, and sole ruler from 1696; the Grand Embassy began in March 1697 and lasted about 18 months through Western Europe; the Battle of Narva was in 1700 and the Treaty of Nystad ended the Great Northern War in 1721; the Battle of Poltava on 27 June 1709 was a decisive Russian victory over Sweden; Saint Petersburg was founded on 29 June 1703 on Hare Island; he was proclaimed emperor on 2 November 1721; a beard tax was introduced in 1698; the New Year moved from 1 September to 1 January so that the year 7207 became 1700; the Table of Ranks of 1722 set precedence by merit and service rather than birth; he died on 8 February 1725 aged 52 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Peter_the_Great" },
    { id: "WIKI-CATHERINE", text: "Wikipedia, Catherine the Great (secondary): born 2 May 1729 in Stettin, Kingdom of Prussia; became empress on 9 July 1762 after overthrowing Peter III; reigned until her death on 17 November 1796; ordered the Hermitage built in 1770; the Grand Commission at Moscow in 1766 prepared the Nakaz; she underwent smallpox inoculation herself in 1768; Pugachev's Rebellion is dated 1774; Crimea was annexed in 1783; the Second Partition of Poland was in 1793 and the treaty dividing the remaining territory was signed in 1795; her reign extended the Russian Empire by about 520,000 square kilometres (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Catherine_the_Great" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }

  defTopic({
    id: "his-russia", subject: "social", year: 4, strand: "Russia from Kievan Rus to Catherine the Great", title: "Russia: Rus to Catherine", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "place-and-time", [
        { say: "You are in Moscow, in Russia, on 16 January 1547. A young ruler named Ivan is being crowned the first Tsar of all Russia.", svg: tpPlaces("Moscow and Kyiv", [["Moscow", 250, 70, "l", "#c8432f"], ["Kyiv", 160, 112, "r", "#8a4a9e"], ["Black Sea", 160, 166, "r", "#2f5fd0"]], ruMap), fact: "Ivan was crowned first Tsar of all Russia on 16 January 1547.", words: [["tsar", "the title of the Russian ruler"]] },
        { say: "Russia's story starts earlier. Kievan Rus began around 862. It ended with the siege of Kyiv in 1240. After Ivan came Peter and Catherine.", svg: tpStrip("Years AD", 850, 1800, [["Kievan Rus", 862, 1240, "#8a4a9e"], ["Ivan", 1533, 1584, "#c8432f"], ["Peter", 1682, 1725, "#2f5fd0"], ["Catherine", 1762, 1796, "#2f8a7a"]], [["862", 862], ["1240", 1240], ["1796", 1796]]), predict: P("When was the siege of Kyiv?", ["1240", "1547", "1796"], 0, "1240."), fact: "The siege of Kiev in 1240 is generally seen as the end of Kievan Rus'.", words: [["Rus", "the early East Slavic state around Kyiv"]] },
        { say: "Find Russia on the ribbon. Ivan's coronation comes after the Aztecs and the Incas.", draw: function (el) { return drawRibbon(el, { from: 800, to: 2026, ids: ["chichen", "tenfall", "moscow", "today"], focus: "moscow" }); }, fact: "Ivan was crowned Tsar in 1547.", words: [["ribbon", "a long strip of time"]] },
        { say: "Kievan Rus was the first East Slavic state. Kyiv sat on a trade route along the Dnieper river to the Black Sea.", svg: ruRiverSVG("The Dnieper route", 1), fact: "Kievan Rus' was the first East Slavic state.", words: [["Slavic", "belonging to a group of peoples in eastern Europe"]] },
        { say: "Later Moscow rose. Ivan was Grand Prince of Moscow from 1533 and Tsar from 1547.", svg: tpChain(["1533: Grand Prince", "1547: Tsar", "1584: Ivan dies"]), fact: "Ivan was Grand Prince of Moscow from 13 December 1533.", words: [["prince", "a ruler or a ruler's son"]] }
      ], { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the map and the strip.", cases: [
        { story: "Where and when was Ivan crowned?", slots: [
          SL("Ivan was crowned in...", "Moscow", [["Kyiv", "place-swap"], ["Rome", "place-swap"]], "Moscow."),
          SL("The year was...", "1547", [["1745", "number-swap"], ["1457", "number-swap"]], "16 January 1547."),
          SL("His title was...", "Tsar of all Russia", [["Emperor of Rome", "word-guess"], ["Pharaoh", "word-guess"]], "First Tsar."),
          SL("Before that he was Grand Prince from...", "1533", [["1335", "number-swap"], ["1353", "number-swap"]], "1533.")] },
        { story: "How did Russia's story run in order?", slots: [
          SL("First came...", "Kievan Rus", [["Catherine's empire", "time-direction"], ["Peter's Petersburg", "time-direction"]], "From 862."),
          SL("Then the Mongols besieged Kyiv in...", "1240", [["1204", "number-swap"], ["1420", "number-swap"]], "1240."),
          SL("Then Ivan was crowned in...", "1547", [["1745", "number-swap"], ["1157", "number-swap"]], "1547."),
          SL("Last in this list came...", "Catherine", [["Rurik", "time-direction"], ["Oleg", "time-direction"]], "1762 to 1796.")] }
      ] } }, [
        Q("Where was Ivan crowned Tsar?", "Moscow", [["Kyiv", "place-swap"], ["Rome", "place-swap"]], "Moscow.", "WIKI-IVAN"),
        Q("When was Ivan crowned first Tsar of all Russia?", "16 January 1547", [["16 January 1745", "number-swap"], ["16 January 1457", "number-swap"]], "1547.", "WIKI-IVAN"),
        Q("When did Ivan become Grand Prince of Moscow?", "13 December 1533", [["13 December 1335", "number-swap"], ["13 December 1953", "number-swap"]], "1533.", "WIKI-IVAN"),
        Q("What was the first East Slavic state?", "Kievan Rus", [["The Roman Empire", "false-certainty"], ["Qin China", "false-certainty"]], "Kievan Rus.", "WIKI-KIEVAN"),
        Q("When is the end of Kievan Rus generally placed?", "The siege of Kyiv in 1240", [["The coronation in 1547", "time-direction"], ["The founding of Petersburg", "time-direction"]], "1240.", "WIKI-KIEVAN"),
        Q("What is a tsar?", "The title of the Russian ruler", [["A kind of boat", "word-guess"], ["A kind of coat", "word-guess"]], "The ruler's title.", "WIKI-IVAN")
      ]),
      lv(2, "observe", "ivans-reign", [
        { say: "Look at Moscow in Ivan's time. A cathedral with colourful onion domes stands by the Kremlin wall: Saint Basil's.", svg: ruDomesSVG("Saint Basil's", 1), fact: "Saint Basil's Cathedral was built to commemorate the seizure of Kazan.", words: [["cathedral", "a large important church"]] },
        { say: "Ivan's armies took Kazan. The city fell on 2 October 1552.", svg: tpStrip("Years AD", 1540, 1590, [["Kazan falls", 1552, 1553, "#c8432f"]], [["1552", 1552]]), predict: P("When did Kazan fall?", ["1552", "1709", "1783"], 0, "1552."), fact: "Kazan fell on 2 October 1552.", words: [["conquer", "to take by force"]] },
        { say: "Astrakhan was conquered in campaigns in 1554 and 1556. Russia grew east and south.", svg: tpChain(["1552: Kazan", "1554 to 1556: Astrakhan", "1580: Yermak in Siberia"]), fact: "Russian troops conquered the Astrakhan khanate in campaigns in 1554 and 1556.", words: [["khanate", "a land ruled by a khan"]] },
        { say: "The Livonian War began in 1558. It ended with the Truce of Plussa in 1583. Ivan died in 1584.", svg: tpStrip("Years AD", 1550, 1590, [["Livonian War", 1558, 1583, "#2f5fd0"]], [["1558", 1558], ["1583", 1583]]), fact: "The Livonian War began in 1558 and ended with the Truce of Plussa in 1583.", words: [["truce", "an agreement to stop fighting"]] },
        { say: "In 1564 Ivan left Moscow and decreed the oprichnina. It was abolished in 1572.", svg: tpChain(["Dec 1564: leaves Moscow", "Oprichnina", "1572: abolished"]), predict: P("When was the oprichnina abolished?", ["1572", "1547", "1584"], 0, "1572."), fact: "The oprichnina was formally abolished in 1572.", words: [["decree", "an official order"]] }
      ], { engine: "sort", cfg: { title: "In Ivan's reign or not?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Ivan ruled from 1533 to 1584.",
        bins: [{ id: "ivan", label: "Ivan's reign" }, { id: "later", label: "Later" }],
        items: [{ id: "tsar", label: "Crowned Tsar, 1547", icon: "paper", bin: "ivan" }, { id: "kazan", label: "Kazan falls, 1552", icon: "block", bin: "ivan" }, { id: "livonia", label: "Livonian War, 1558", icon: "stylus", bin: "ivan" }, { id: "peters", label: "Saint Petersburg founded, 1703", icon: "home", bin: "later" }, { id: "crimea", label: "Crimea annexed, 1783", icon: "waves", bin: "later" }] } }, [
        Q("When did Kazan fall?", "2 October 1552", [["2 October 1255", "number-swap"], ["2 October 1925", "number-swap"]], "1552.", "WIKI-IVAN"),
        Q("What was Saint Basil's built to commemorate?", "The seizure of Kazan", [["A royal wedding", "false-certainty"], ["The end of a plague", "false-certainty"]], "Kazan.", "WIKI-IVAN"),
        Q("When did the Livonian War begin?", "1558", [["1855", "number-swap"], ["1588", "number-swap"]], "1558.", "WIKI-IVAN"),
        Q("When was the oprichnina abolished?", "1572", [["1257", "number-swap"], ["1752", "number-swap"]], "1572.", "WIKI-IVAN"),
        Q("Who began the conquest of Siberia in 1580?", "Yermak", [["Rurik", "person-swap"], ["Oleg", "person-swap"]], "Yermak.", "WIKI-IVAN"),
        Q("What is a truce?", "An agreement to stop fighting", [["A kind of church", "word-guess"], ["A kind of crown", "word-guess"]], "Stop fighting.", "WIKI-IVAN", true)
      ]),
      lv(3, "infer", "why-russia-grew", [
        { say: "By Ivan's death in 1584 Russia was much bigger than in 1533. How can we tell?", svg: tpChain(["1533: Moscow", "1552: Kazan", "1556: Astrakhan", "1580: Siberia"]), fact: "Yermak began the conquest of Siberia in 1580.", words: [["territory", "land under a ruler"]] },
        { say: "Each conquest adds land. Kazan in 1552. Astrakhan by 1556. Siberia from 1580.", svg: tpBars("Years after 1533", [["Kazan", 19, "#c8432f"], ["Astrakhan", 23, "#2f5fd0"], ["Siberia", 47, "#2f8a7a"]], 55, ""), predict: P("Which conquest came last?", ["Siberia from 1580", "Kazan in 1552", "Astrakhan in 1556"], 0, "Siberia."), fact: "Kazan fell in 1552 and the conquest of Siberia began in 1580.", words: [["conquest", "taking a land by force"]] },
        { say: "The Russians founded Tyumen in 1586, two years after Ivan's death. So the push east went on after him.", svg: tpStrip("Years AD", 1575, 1595, [["After Ivan", 1584, 1595, "#8a4a9e"]], [["1584", 1584], ["1586", 1586]]), fact: "The Russians founded Tyumen in 1586, two years after Ivan's death.", words: [["found", "to start a town"]] },
        { say: "Later rulers kept growing the empire. Catherine's reign extended it by about 520,000 square kilometres.", svg: tpBars("Added by Catherine", [["Square km", 520000, "#2f8a7a"]], 600000, ""), fact: "Catherine's reign extended the Russian Empire by about 520,000 square kilometres.", words: [["extend", "to make bigger"]] },
        { say: "So Russia grew by conquest and by later rulers. The sources do not say why every war began. We must not add reasons.", svg: tpChain(["Evidence of growth", "Dates of conquests", "Do not guess reasons"]), fact: "Crimea was annexed in 1783.", words: [["annex", "to add land to a country"]] }
      ], { engine: "predict", cfg: { title: "How did Russia grow?", beats: [
        { say: "Ivan's army takes Kazan.", svg: tpCards("1552", [["?", "?"]]), reveal: tpCards("1552", [["Kazan", "Falls 2 October"]]), predict: P("Which city fell in 1552?", ["Kazan", "Kyiv", "Paris"], 0, "Kazan.") },
        { say: "A new push begins in the east.", svg: tpChain(["1580", "?"]), reveal: tpChain(["1580", "Yermak", "Siberia"]), predict: P("Who began the conquest of Siberia?", ["Yermak", "Oleg", "Rurik"], 0, "Yermak.") },
        { say: "Later Catherine adds land.", svg: tpCards("1783", [["?", "?"]]), reveal: tpCards("1783", [["Crimea", "Annexed"]]), predict: P("What did Russia annex in 1783?", ["Crimea", "Egypt", "Peru"], 0, "Crimea.") }
      ] } }, [
        Q("When did the conquest of Siberia begin?", "1580", [["1058", "number-swap"], ["1850", "number-swap"]], "1580.", "WIKI-IVAN"),
        Q("When was Tyumen founded?", "1586", [["1685", "number-swap"], ["1568", "number-swap"]], "1586.", "WIKI-IVAN"),
        Q("What did Russia annex in 1783?", "Crimea", [["Egypt", "place-swap"], ["Peru", "place-swap"]], "Crimea.", "WIKI-CATHERINE"),
        Q("About how much land did Catherine's reign add?", "About 520,000 square kilometres", [["About 520 square kilometres", "calc-slip"], ["About 52 million square kilometres", "calc-slip"]], "520,000.", "WIKI-CATHERINE"),
        Q("What does conquest mean?", "Taking a land by force", [["Buying a land", "word-guess"], ["Giving a land", "word-guess"]], "By force.", "WIKI-IVAN"),
        Q("What does extend mean?", "To make bigger", [["To make smaller", "word-guess"], ["To paint", "word-guess"]], "Bigger.", "WIKI-CATHERINE", true)
      ]),
      lv(4, "evidence", "how-we-know-rus", [
        { say: "How do we know about Kievan Rus? The Primary Chronicle is the main early source.", svg: tpCards("A source", [["Primary Chronicle", "Produced in the 12th century"]]), fact: "The Primary Chronicle is the main early source for the period.", words: [["chronicle", "a written record of events in order"]] },
        { say: "It was produced in the 12th century. That is long after Rurik in the 800s. So we must read it carefully.", svg: tpStrip("Years AD", 850, 1250, [["Events told", 862, 988, "#8a4a9e"], ["Chronicle made", 1100, 1199, "#c8761f"]], [["862", 862], ["988", 988]]), predict: P("When was the Primary Chronicle produced?", ["In the 12th century", "In the 9th century", "In 1547"], 0, "12th century."), fact: "The page says the Primary Chronicle was produced in the 12th century.", words: [["century", "one hundred years"]] },
        { say: "The Chronicle says Oleg captured Kiev in 882. The Chronicle also says Vladimir ordered Kiev baptised in August 988.", svg: tpChain(["882: Oleg takes Kiev", "987: Vladimir baptised", "988: Kiev baptised"]), predict: P("What does the Chronicle say happened in 988?", ["Kiev's people were baptised", "Moscow was founded", "Peter was born"], 0, "Baptism."), fact: "The Chronicle says Vladimir ordered Kiev's population baptised in August 988.", words: [["baptised", "welcomed into the Christian church with water"]] },
        { say: "For later rulers we have more records. We know the day Ivan was crowned and the day Peter died.", svg: tpCards("Later records", [["Ivan crowned", "16 January 1547"], ["Peter died", "8 February 1725"]]), fact: "Peter the Great died on 8 February 1725.", words: [["record", "a written account kept for the future"]] },
        { say: "So older periods rest on later chronicles, and later periods have exact dates.", svg: tpChain(["Chronicle", "Careful reading", "More records", "Exact dates"]), fact: "Kievan Rus' was the first East Slavic state.", words: [["exact", "completely correct"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Ilya says: The Primary Chronicle was written in Rurik's own lifetime.", "Is Ilya right?", "No, it was produced in the 12th century", [["Yes, in the 9th century", "time-direction"], ["Yes, in 1547", "time-direction"]], "12th century.", "WIKI-KIEVAN"),
        CL("Anya says: Rurik is dated to 862 on the page.", "Is Anya right?", "No, the page dates the tribes' revolt to 862, and Rurik died around 879", [["Yes, Rurik founded Russia in 862", "overclaim"], ["Yes, Rurik died in 862", "overclaim"]], "Revolt, not Rurik.", "WIKI-KIEVAN"),
        CL("Pavel says: Everyone agrees the baptism was exactly in 987.", "Is Pavel right?", "No, the Chronicle says about 987 for Vladimir and August 988 for Kiev", [["Yes, exactly 987", "overclaim"], ["Yes, exactly 1547", "number-swap"]], "987 and 988.", "WIKI-KIEVAN")
      ] } }, [
        Q("What is the main early source for Kievan Rus?", "The Primary Chronicle", [["A railway timetable", "time-direction"], ["A newspaper from 1547", "time-direction"]], "Primary Chronicle.", "WIKI-KIEVAN"),
        Q("When was it produced?", "In the 12th century", [["In the 9th century", "time-direction"], ["In the 16th century", "time-direction"]], "12th century.", "WIKI-KIEVAN"),
        Q("When did Oleg capture Kiev, says the Chronicle?", "882", [["288", "number-swap"], ["1882", "number-swap"]], "882.", "WIKI-KIEVAN"),
        Q("When was Kiev baptised, says the Chronicle?", "August 988", [["August 889", "number-swap"], ["August 1988", "number-swap"]], "988.", "WIKI-KIEVAN"),
        Q("What is a chronicle?", "A written record of events in order", [["A kind of church", "word-guess"], ["A kind of tax", "word-guess"]], "Events in order.", "WIKI-KIEVAN"),
        Q("What does baptised mean?", "Welcomed into the Christian church", [["Sent into exile", "word-guess"], ["Crowned a king", "word-guess"]], "Church.", "WIKI-KIEVAN", true)
      ]),
      lv(5, "explain", "join-it-up", [
        { say: "Join it up. Around 862 tribes revolted against the Varangians. Rurik and his brothers settled in Novgorod and other places.", svg: tpChain(["862: revolt", "Rurik settles", "Rurik rules alone"]), fact: "Rurik and his brothers settled in Novgorod, Beloozero and Izborsk.", words: [["Varangian", "a Norse trader or warrior in eastern Europe"]] },
        { say: "Oleg took Kiev in 882 and made it the capital. Vladimir had Kiev baptised in 988.", svg: tpChain(["882: Kiev capital", "988: Kiev baptised", "1019 to 1054: Yaroslav"]), fact: "Yaroslav the Wise ruled from 1019 to 1054.", words: [["capital", "the main city of a country"]] },
        { say: "In 1240 the Mongols besieged Kyiv. That is generally seen as the end of Kievan Rus.", svg: tpStrip("Years AD", 1200, 1260, [["Mongol invasion", 1237, 1241, "#c8432f"]], [["1240", 1240]]), predict: P("What generally ended Kievan Rus?", ["The siege of Kiev in 1240", "A flood", "Peter's birth"], 0, "1240."), fact: "The Mongol invasion ran from 1237 to 1241.", words: [["siege", "surrounding a place to capture it"]] },
        { say: "Later Moscow rose. Ivan became Tsar in 1547 and Russia grew east.", svg: ruDomesSVG("Moscow", 1), fact: "Ivan was crowned first Tsar of all Russia on 16 January 1547.", words: [["rise", "to become more powerful"]] },
        { say: "Peter and Catherine then built an empire and a new capital.", svg: tpChain(["Kievan Rus", "Moscow", "Peter", "Catherine"]), fact: "Peter was proclaimed emperor on 2 November 1721.", words: [["empire", "many lands under one ruler"]] }
      ], { engine: "explain", cfg: { title: "Join it up", hint: "Rus, Mongols, Moscow, Tsars.", cases: [
        { story: "How did Kievan Rus begin and end?", slots: [
          SL("Rurik settled in...", "Novgorod", [["Moscow", "place-swap"], ["Rome", "place-swap"]], "Novgorod."),
          SL("Oleg made the capital...", "Kiev", [["Moscow", "place-swap"], ["Petersburg", "place-swap"]], "Kiev, 882."),
          SL("Kiev was baptised in...", "988", [["889", "number-swap"], ["1988", "number-swap"]], "988."),
          SL("Kievan Rus ended with the siege of...", "1240", [["1042", "number-swap"], ["1420", "number-swap"]], "1240.")] },
        { story: "How did Moscow's rulers build a bigger Russia?", slots: [
          SL("Ivan was crowned Tsar in...", "1547", [["1745", "number-swap"], ["1457", "number-swap"]], "1547."),
          SL("Peter became emperor in...", "1721", [["1127", "number-swap"], ["1271", "number-swap"]], "1721."),
          SL("Catherine became empress in...", "1762", [["1267", "number-swap"], ["1672", "number-swap"]], "1762."),
          SL("Catherine annexed Crimea in...", "1783", [["1378", "number-swap"], ["1873", "number-swap"]], "1783.")] }
      ] } }, [
        Q("Where did Rurik settle?", "Novgorod, Beloozero and Izborsk", [["Moscow, Kazan and Tyumen", "place-swap"], ["Rome, Athens and Giza", "place-swap"]], "Novgorod and others.", "WIKI-KIEVAN"),
        Q("Which ruler made Kiev his capital in 882?", "Oleg", [["Peter", "person-swap"], ["Catherine", "person-swap"]], "Oleg.", "WIKI-KIEVAN"),
        Q("When did Yaroslav the Wise rule?", "1019 to 1054", [["910 to 450", "number-swap"], ["1901 to 1045", "number-swap"]], "1019 to 1054.", "WIKI-KIEVAN"),
        Q("What did Yaroslav build in Kiev?", "Saint Sophia Cathedral", [["Saint Basil's Cathedral", "false-certainty"], ["The Hermitage", "false-certainty"]], "Saint Sophia.", "WIKI-KIEVAN"),
        Q("What does siege mean?", "Surrounding a place to capture it", [["A kind of feast", "word-guess"], ["A kind of coin", "word-guess"]], "Surround.", "WIKI-KIEVAN"),
        Q("What is an empire?", "Many lands under one ruler", [["A single village", "word-guess"], ["A kind of river", "word-guess"]], "Many lands.", "WIKI-PETER", true)
      ]),
      lv(6, "compare", "rulers-compared", [
        { say: "Compare the rulers. Yaroslav the Wise ruled 1019 to 1054, about 35 years. Ivan was Grand Prince from 1533 to 1584, about 51 years.", svg: tpBars("Years", [["Yaroslav", 35, "#8a4a9e"], ["Ivan", 51, "#c8432f"]], 60, ""), predict: P("Who ruled longer, Yaroslav or Ivan?", ["Ivan", "Yaroslav", "They were equal"], 0, "51 against 35."), fact: "Ivan was Grand Prince from 1533 and died in 1584.", words: [["reign", "the time a ruler rules"]] },
        { say: "Peter was sole ruler from 1696 to 1725, about 29 years. Catherine reigned from 1762 to 1796, about 34 years.", svg: tpBars("Years", [["Peter (sole)", 29, "#2f5fd0"], ["Catherine", 34, "#2f8a7a"]], 60, ""), predict: P("Who reigned longer, Peter as sole ruler or Catherine?", ["Catherine", "Peter", "They were equal"], 0, "34 against 29."), fact: "Peter was sole ruler from 1696 and Catherine reigned until 1796.", words: [["sole", "only one"]] },
        { say: "All four together on a strip.", svg: tpStrip("Years AD", 1000, 1800, [["Yaroslav", 1019, 1054, "#8a4a9e"], ["Ivan", 1533, 1584, "#c8432f"], ["Peter", 1696, 1725, "#2f5fd0"], ["Catherine", 1762, 1796, "#2f8a7a"]], [["1019", 1019], ["1796", 1796]]), fact: "Yaroslav ruled from 1019 to 1054.", words: [["strip", "a long narrow band"]] },
        { say: "Compare cities. Kyiv was the Rus capital from 882. Moscow was Ivan's capital. Saint Petersburg was founded in 1703.", svg: tpBars("Founded or made capital", [["Kyiv capital", 882, "#8a4a9e"], ["Petersburg", 1703, "#2f5fd0"]], 2000, ""), fact: "Saint Petersburg was founded on 29 June 1703 on Hare Island.", words: [["found", "to start a town"]] },
        { say: "Compare lifespans. Peter died aged 52. Catherine died aged 67.", svg: tpBars("Age at death", [["Peter", 52, "#2f5fd0"], ["Catherine", 67, "#2f8a7a"]], 80, ""), fact: "Catherine died aged 67 and Peter aged 52.", words: [["lifespan", "how long a person lives"]] }
      ], { engine: "explain", cfg: { title: "Compare the rulers", hint: "Use the bars.", cases: [
        { story: "How long did the rulers reign?", slots: [
          SL("Ivan as Grand Prince ruled about...", "51 years", [["5 years", "calc-slip"], ["510 years", "calc-slip"]], "1584 minus 1533."),
          SL("Peter as sole ruler ruled about...", "29 years", [["2 years", "calc-slip"], ["290 years", "calc-slip"]], "1725 minus 1696."),
          SL("Catherine ruled about...", "34 years", [["3 years", "calc-slip"], ["340 years", "calc-slip"]], "1796 minus 1762."),
          SL("The longest of these was...", "Ivan", [["Peter", "person-swap"], ["Catherine", "person-swap"]], "51 beats 34 and 29.")] },
        { story: "How old did Peter and Catherine become?", slots: [
          SL("Peter died aged...", "52", [["25", "number-swap"], ["520", "number-swap"]], "52."),
          SL("Catherine died aged...", "67", [["76", "number-swap"], ["670", "number-swap"]], "67."),
          SL("Peter died in...", "1725", [["1527", "number-swap"], ["1752", "number-swap"]], "1725."),
          SL("Catherine died in...", "1796", [["1697", "number-swap"], ["1976", "number-swap"]], "1796.")] }
      ] } }, [
        Q("About how long did Ivan rule as Grand Prince?", "About 51 years", [["About 5 years", "calc-slip"], ["About 510 years", "calc-slip"]], "51.", "WIKI-IVAN"),
        Q("About how long was Peter sole ruler?", "About 29 years", [["About 2 years", "calc-slip"], ["About 290 years", "calc-slip"]], "29.", "WIKI-PETER"),
        Q("About how long did Catherine reign?", "About 34 years", [["About 3 years", "calc-slip"], ["About 340 years", "calc-slip"]], "34.", "WIKI-CATHERINE"),
        Q("Who ruled longest of Ivan, Peter and Catherine?", "Ivan", [["Peter", "person-swap"], ["Catherine", "person-swap"]], "51 years.", "WIKI-IVAN"),
        Q("How old was Peter when he died?", "52", [["25", "number-swap"], ["520", "number-swap"]], "52.", "WIKI-PETER"),
        Q("What does sole mean?", "Only one", [["Very many", "word-guess"], ["Very old", "word-guess"]], "Only one.", "WIKI-PETER", true)
      ]),
      lv(7, "calculate", "russia-sums", [
        { say: "How long ago was Ivan crowned? 2026 minus 1547 is 479 years.", svg: tpBars("Years ago", [["1547", 479, "#c8432f"]], 550, ""), predict: P("What is 2026 minus 1547?", ["479", "579", "469"], 0, "479."), fact: "Ivan was crowned on 16 January 1547.", words: [["subtract", "to take one number from another"]] },
        { say: "How long from Vladimir's baptism of Kiev in 988 to the siege in 1240? 1240 minus 988 is 252 years.", svg: tpBars("Years", [["988 to 1240", 252, "#8a4a9e"]], 300, ""), predict: P("What is 1240 minus 988?", ["252", "352", "242"], 0, "252."), fact: "The siege of Kiev in 1240 is generally seen as the end of Kievan Rus'.", words: [["difference", "the result of subtracting"]] },
        { say: "Poltava was in 1709 and the Treaty of Nystad in 1721. That is 12 years.", svg: tpBars("Years", [["1709 to 1721", 12, "#2f5fd0"]], 20, ""), predict: P("What is 1721 minus 1709?", ["12", "22", "2"], 0, "12."), fact: "The Battle of Poltava was on 27 June 1709 and the Treaty of Nystad ended the war in 1721.", words: [["treaty", "a written agreement"]] },
        { say: "Catherine became empress in 1762 and annexed Crimea in 1783. That is 21 years later.", svg: tpBars("Years", [["1762 to 1783", 21, "#2f8a7a"]], 30, ""), predict: P("What is 1783 minus 1762?", ["21", "31", "11"], 0, "21."), fact: "Crimea was annexed in 1783.", words: [["later", "after"]] },
        { say: "Peter was born in 1672 and died in 1725. That makes 53 by the years, but he died aged 52 because his birthday was in June.", svg: tpBars("Years", [["1672 to 1725", 53, "#2f5fd0"]], 60, ""), fact: "Peter was born on 9 June 1672 and died on 8 February 1725 aged 52.", words: [["birthday", "the day a person was born"]] }
      ], { engine: "predict", cfg: { title: "Russia sums", beats: [
        { say: "Ivan was crowned in 1547.", svg: tpBars("Year", [["1547", 1547, "#8a8f98"]], 2100, ""), reveal: tpBars("Years ago", [["Years ago", 479, "#c8432f"]], 2100, ""), predict: P("How many years ago?", ["479", "1,547", "579"], 0, "2026 minus 1547.") },
        { say: "Poltava was in 1709.", svg: tpStrip("Years AD", 1700, 1725, [["Great Northern War", 1700, 1721, "#2f5fd0"]], [["1709", 1709], ["1721", 1721]]), reveal: tpBars("Years", [["Poltava to Nystad", 12, "#2f5fd0"]], 20, ""), predict: P("How many years to 1721?", ["12", "22", "2"], 0, "1721 minus 1709.") },
        { say: "Catherine took power in 1762.", svg: tpStrip("Years AD", 1755, 1800, [["Reign", 1762, 1796, "#2f8a7a"]], [["1762", 1762], ["1796", 1796]]), reveal: tpBars("Years", [["Reign", 34, "#2f8a7a"]], 40, ""), predict: P("How many years did she reign?", ["34", "44", "24"], 0, "1796 minus 1762.") }
      ] } }, [
        Q("What is 2026 minus 1547?", "479", [["579", "calc-slip"], ["469", "calc-slip"]], "479.", "WIKI-IVAN"),
        Q("What is 1240 minus 988?", "252", [["352", "calc-slip"], ["242", "calc-slip"]], "252.", "WIKI-KIEVAN"),
        Q("What is 1721 minus 1709?", "12", [["22", "calc-slip"], ["2", "calc-slip"]], "12.", "WIKI-PETER"),
        Q("What is 1783 minus 1762?", "21", [["31", "calc-slip"], ["11", "calc-slip"]], "21.", "WIKI-CATHERINE"),
        Q("What is 1796 minus 1762?", "34", [["44", "calc-slip"], ["24", "calc-slip"]], "34.", "WIKI-CATHERINE"),
        Q("What is 1584 minus 1533?", "51", [["61", "calc-slip"], ["41", "calc-slip"]], "51.", "WIKI-IVAN", true)
      ]),
      lv(8, "interpret", "peter-and-catherine", [
        { say: "Peter travelled to Western Europe on the Grand Embassy, which began in March 1697 and lasted about 18 months.", svg: tpStrip("Years AD", 1695, 1700, [["Grand Embassy", 1697, 1698.5, "#2f5fd0"]], [["1697", 1697]]), fact: "The Grand Embassy began in March 1697 and lasted about 18 months.", words: [["embassy", "a group sent abroad on a ruler's behalf"]] },
        { say: "He changed daily life. A beard tax began in 1698. The New Year moved to 1 January, so the year 7207 became 1700.", svg: tpCards("Changes", [["Beard tax", "1698"], ["New Year", "Moved to 1 January"]]), predict: P("When did the beard tax begin?", ["1698", "1547", "1783"], 0, "1698."), fact: "A beard tax was introduced in 1698.", words: [["tax", "money paid to the ruler"]] },
        { say: "He founded Saint Petersburg on 29 June 1703 on Hare Island. In 1722 the Table of Ranks set rank by merit and service, not birth.", svg: tpCards("New order", [["Petersburg", "1703"], ["Table of Ranks", "1722"]]), fact: "The Table of Ranks of 1722 set precedence by merit and service rather than birth.", words: [["merit", "being good enough to deserve something"]] },
        { say: "Catherine took power in 1762. In 1768 she underwent smallpox inoculation herself. In 1770 she ordered the Hermitage built.", svg: tpCards("Catherine", [["1768", "Smallpox inoculation"], ["1770", "Hermitage ordered"]]), fact: "Catherine ordered the Hermitage built in 1770.", words: [["inoculation", "a treatment to protect against a disease"]] },
        { say: "She annexed Crimea in 1783. Pugachev's Rebellion is dated 1774.", svg: tpChain(["1774: Pugachev", "1783: Crimea", "1795: Poland divided"]), fact: "Pugachev's Rebellion is dated 1774.", words: [["rebellion", "an open fight against the ruler"]] }
      ], { engine: "sort", cfg: { title: "Peter or Catherine?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Peter ruled until 1725. Catherine from 1762.",
        bins: [{ id: "peter", label: "Peter the Great" }, { id: "cath", label: "Catherine the Great" }],
        items: [{ id: "beard", label: "Beard tax, 1698", icon: "paper", bin: "peter" }, { id: "poltava", label: "Won at Poltava, 1709", icon: "block", bin: "peter" }, { id: "ranks", label: "Table of Ranks, 1722", icon: "pen", bin: "peter" }, { id: "hermit", label: "Ordered the Hermitage, 1770", icon: "home", bin: "cath" }, { id: "crimea", label: "Annexed Crimea, 1783", icon: "waves", bin: "cath" }] } }, [
        Q("When did the Grand Embassy begin?", "March 1697", [["March 1769", "number-swap"], ["March 1976", "number-swap"]], "1697.", "WIKI-PETER"),
        Q("When did the beard tax begin?", "1698", [["1869", "number-swap"], ["1968", "number-swap"]], "1698.", "WIKI-PETER"),
        Q("What did the Table of Ranks set rank by?", "Merit and service rather than birth", [["Height", "false-certainty"], ["Age", "false-certainty"]], "Merit.", "WIKI-PETER"),
        Q("When did Catherine order the Hermitage built?", "1770", [["1077", "number-swap"], ["1707", "number-swap"]], "1770.", "WIKI-CATHERINE"),
        Q("What did Catherine undergo in 1768?", "Smallpox inoculation", [["A coronation", "false-certainty"], ["A voyage", "false-certainty"]], "Inoculation.", "WIKI-CATHERINE"),
        Q("What does merit mean?", "Being good enough to deserve something", [["Being very old", "word-guess"], ["Being very tall", "word-guess"]], "Deserving.", "WIKI-PETER", true)
      ]),
      lv(9, "distinguish", "claims-about-russia", [
        { say: "Claim: Rurik founded Russia in 862. The page dates the tribes' revolt to 862, not Rurik's founding.", svg: tpCards("A claim", [["862", "Revolt against the Varangians"], ["Rurik", "Died around 879"]]), predict: P("What does the page date to 862?", ["The tribes' revolt against the Varangians", "The founding of Petersburg", "Peter's birth"], 0, "The revolt."), fact: "The page dates the tribes' revolt against the Varangians to 862.", words: [["revolt", "an uprising against rulers"]] },
        { say: "Claim: Saint Basil's was built between 1555 and 1561. The page gives no construction dates.", svg: ruDomesSVG("Saint Basil's", 1), predict: P("Does the page give construction dates for Saint Basil's?", ["No, none are given", "Yes, 1555 to 1561", "Yes, 1703"], 0, "None given."), fact: "The page says Saint Basil's was built to commemorate the seizure of Kazan but gives no construction dates.", words: [["construction", "building"]] },
        { say: "Claim: Saint Petersburg was founded on 27 May 1703. The page says 29 June 1703.", svg: tpCards("Two dates", [["29 June 1703", "On this page"], ["Other dates", "Seen elsewhere"]]), fact: "Saint Petersburg was founded on 29 June 1703 on Hare Island.", words: [["date", "a particular day"]] },
        { say: "Claim: Catherine built the Hermitage in 1764. The page says she ordered it in 1770.", svg: tpCards("A check", [["1764", "Not on the page"], ["1770", "Ordered, says the page"]]), fact: "Catherine ordered the Hermitage built in 1770.", words: [["ordered", "told someone to do something"]] },
        { say: "A good reader checks each date against a source and says which source.", svg: tpChain(["Read claim", "Find source", "Compare dates", "Say which"]), fact: "Peter was proclaimed emperor on 2 November 1721.", words: [["source", "where information comes from"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Mila says: The page says Rurik founded Russia in 862.", "Is Mila right?", "No, the page dates the tribes' revolt to 862 and Rurik died around 879", [["Yes, Rurik founded Russia in 862", "overclaim"], ["Yes, Rurik founded Moscow", "overclaim"]], "Revolt in 862.", "WIKI-KIEVAN"),
        CL("Oleg says: The page gives the construction dates of Saint Basil's.", "Is Oleg right?", "No, it gives no construction dates", [["Yes, 1555 to 1561", "number-swap"], ["Yes, 1703", "number-swap"]], "None.", "WIKI-IVAN"),
        CL("Nina says: Catherine built the Hermitage in 1764.", "Is Nina right?", "No, the page says she ordered it built in 1770", [["Yes, 1764", "number-swap"], ["Yes, 1676", "number-swap"]], "1770.", "WIKI-CATHERINE")
      ] } }, [
        Q("What does the page date to 862?", "The tribes' revolt against the Varangians", [["The founding of Petersburg", "false-certainty"], ["Ivan's coronation", "false-certainty"]], "Revolt.", "WIKI-KIEVAN"),
        Q("Does the page give dates for building Saint Basil's?", "No", [["Yes, 1555 to 1561", "overclaim"], ["Yes, 1703", "overclaim"]], "None.", "WIKI-IVAN"),
        Q("When was Saint Petersburg founded, says the page?", "29 June 1703", [["29 June 1307", "number-swap"], ["29 June 1973", "number-swap"]], "1703.", "WIKI-PETER"),
        Q("Where was it founded?", "On Hare Island", [["On Red Square", "place-swap"], ["On the Black Sea", "place-swap"]], "Hare Island.", "WIKI-PETER"),
        Q("When did Catherine order the Hermitage built, says the page?", "1770", [["1764", "number-swap"], ["1707", "number-swap"]], "1770.", "WIKI-CATHERINE"),
        Q("What does revolt mean?", "An uprising against rulers", [["A feast", "word-guess"], ["A gift", "word-guess"]], "Uprising.", "WIKI-KIEVAN", true)
      ]),
      lv(10, "imagine", "a-day-in-st-petersburg", [
        { say: "Imagine a morning in Saint Petersburg about 1710. The city began only in 1703 on Hare Island. Workers are building.", svg: ruRiverSVG("A new city", 0), fact: "Saint Petersburg was founded on 29 June 1703 on Hare Island.", words: [["island", "land surrounded by water"]] },
        { say: "Men who keep their beards must pay. The beard tax of 1698 meant boyars paid 100 rubles a year to keep a beard.", svg: tpCards("A tax", [["Boyars", "100 rubles a year"], ["Introduced", "1698"]]), fact: "Boyars who kept their beards paid an annual fee of 100 rubles.", words: [["boyar", "a noble in old Russia"]] },
        { say: "Today the date is new. The New Year has moved to 1 January, so the year is counted as 1710.", svg: tpChain(["Old: 1 September", "New: 1 January", "7207 became 1700"]), fact: "The New Year moved from 1 September to 1 January so that the year 7207 became 1700.", words: [["calendar", "a way of counting days and years"]] },
        { say: "Rank no longer depends only on birth. The Table of Ranks came in 1722.", svg: tpCards("Ranks", [["Before", "Birth"], ["1722", "Merit and service"]]), predict: P("What did the Table of Ranks stress?", ["Merit and service", "Birth only", "Height"], 0, "Merit."), fact: "The Table of Ranks of 1722 set precedence by merit and service.", words: [["service", "work done for a ruler or a country"]] },
        { say: "News comes from the war. In 1709 Russia won at Poltava against Sweden.", svg: tpCards("News", [["27 June 1709", "Poltava"], ["Result", "Decisive Russian victory"]]), fact: "The Battle of Poltava on 27 June 1709 was a decisive Russian victory over Sweden.", words: [["victory", "winning a fight"]] }
      ], { engine: "explain", cfg: { title: "A day in Petersburg", hint: "Use the dates.", cases: [
        { story: "What might a morning in Saint Petersburg have been like?", slots: [
          SL("The city began in...", "1703", [["1307", "number-swap"], ["1973", "number-swap"]], "1703."),
          SL("It stood on...", "Hare Island", [["Red Square", "place-swap"], ["the Black Sea", "place-swap"]], "Hare Island."),
          SL("Boyars paid a tax to keep their...", "beards", [["horses", "word-guess"], ["hats", "word-guess"]], "1698."),
          SL("New Year moved to...", "1 January", [["1 September", "time-direction"], ["1 May", "time-direction"]], "1 January.")] },
        { story: "What was news in Saint Petersburg about 1710?", slots: [
          SL("Russia had won at...", "Poltava", [["Edington", "place-swap"], ["Hastings", "place-swap"]], "1709."),
          SL("The enemy was...", "Sweden", [["Egypt", "place-swap"], ["Peru", "place-swap"]], "Sweden."),
          SL("The ruler was...", "Peter", [["Ivan", "person-swap"], ["Catherine", "person-swap"]], "Peter."),
          SL("He would be proclaimed emperor in...", "1721", [["1127", "number-swap"], ["1271", "number-swap"]], "1721.")] }
      ] } }, [
        Q("Where was Saint Petersburg founded?", "On Hare Island", [["On Red Square", "place-swap"], ["On the Black Sea", "place-swap"]], "Hare Island.", "WIKI-PETER"),
        Q("How much did boyars pay yearly to keep a beard?", "100 rubles", [["10 rubles", "number-swap"], ["1,000 rubles", "number-swap"]], "100.", "WIKI-PETER"),
        Q("To which date did the New Year move?", "1 January", [["1 September", "time-direction"], ["1 May", "time-direction"]], "1 January.", "WIKI-PETER"),
        Q("What did the Table of Ranks stress?", "Merit and service", [["Birth only", "overclaim"], ["Height", "overclaim"]], "Merit.", "WIKI-PETER"),
        Q("Who did Russia beat at Poltava in 1709?", "Sweden", [["Egypt", "place-swap"], ["Peru", "place-swap"]], "Sweden.", "WIKI-PETER"),
        Q("What is a calendar?", "A way of counting days and years", [["A kind of boat", "word-guess"], ["A kind of tax", "word-guess"]], "Counting.", "WIKI-PETER", true)
      ]),
      lv(11, "connect", "from-rus-to-empire", [
        { say: "Connect it. 862: revolt. 882: Kiev capital. 988: baptism.", svg: tpChain(["862: revolt", "882: Kiev", "988: baptised"]), fact: "Oleg captured Kiev in 882 and made it the capital.", words: [["connect", "to join together"]] },
        { say: "1240: Kiev falls to the Mongols. Moscow later rises under its Grand Princes.", svg: tpChain(["1240: Mongols", "Moscow rises", "1533: Ivan Grand Prince"]), predict: P("Who became Grand Prince of Moscow in 1533?", ["Ivan", "Peter", "Catherine"], 0, "Ivan."), fact: "Ivan became Grand Prince of Moscow on 13 December 1533.", words: [["rise", "to grow more powerful"]] },
        { say: "1547: Ivan becomes Tsar. 1552 to 1580: Russia pushes east.", svg: tpChain(["1547: Tsar", "1552: Kazan", "1580: Siberia"]), fact: "Yermak began the conquest of Siberia in 1580.", words: [["push", "to move with force"]] },
        { say: "1703: Petersburg. 1721: Peter becomes emperor.", svg: tpChain(["1703: Petersburg", "1709: Poltava", "1721: Emperor"]), predict: P("When was Peter proclaimed emperor?", ["2 November 1721", "2 November 1547", "2 November 1783"], 0, "1721."), fact: "Peter was proclaimed emperor on 2 November 1721.", words: [["emperor", "the ruler of an empire"]] },
        { say: "1762: Catherine. 1783: Crimea. 1795: the treaty dividing the rest of Poland.", svg: tpChain(["1762: Catherine", "1783: Crimea", "1796: She dies"]), fact: "The treaty dividing the remaining Polish territory was signed in 1795.", words: [["treaty", "a written agreement"]] }
      ], { engine: "predict", cfg: { title: "From Rus to empire", beats: [
        { say: "A trade route makes Kyiv rich.", svg: ruRiverSVG("The route", 1), reveal: tpChain(["Dnieper", "Black Sea", "Constantinople"]), predict: P("Where did the route end?", ["Constantinople", "Moscow", "Petersburg"], 0, "Constantinople.") },
        { say: "Moscow's ruler takes a new title.", svg: tpCards("1547", [["?", "?"]]), reveal: tpCards("1547", [["Tsar", "Of all Russia"]]), predict: P("What title did Ivan take?", ["Tsar", "Pharaoh", "Shogun"], 0, "Tsar.") },
        { say: "A new capital rises.", svg: tpCards("1703", [["?", "?"]]), reveal: tpCards("1703", [["Saint Petersburg", "On Hare Island"]]), predict: P("What city was founded in 1703?", ["Saint Petersburg", "Kyiv", "Kazan"], 0, "Saint Petersburg.") }
      ] } }, [
        Q("When did Oleg make Kiev the capital?", "882", [["288", "number-swap"], ["1882", "number-swap"]], "882.", "WIKI-KIEVAN"),
        Q("When was Peter proclaimed emperor?", "2 November 1721", [["2 November 1127", "number-swap"], ["2 November 1271", "number-swap"]], "1721.", "WIKI-PETER"),
        Q("When did Peter die?", "8 February 1725", [["8 February 1527", "number-swap"], ["8 February 1752", "number-swap"]], "1725.", "WIKI-PETER"),
        Q("When did Catherine die?", "17 November 1796", [["17 November 1697", "number-swap"], ["17 November 1976", "number-swap"]], "1796.", "WIKI-CATHERINE"),
        Q("What was signed in 1795?", "A treaty dividing the remaining Polish territory", [["A treaty ending the Livonian War", "false-certainty"], ["A treaty with Japan", "false-certainty"]], "Poland.", "WIKI-CATHERINE"),
        Q("What is an emperor?", "The ruler of an empire", [["A kind of boat", "word-guess"], ["A kind of tax", "word-guess"]], "Ruler of an empire.", "WIKI-PETER", true)
      ]),
      lv(12, "synthesise", "what-we-know", [
        { say: "Sort what is firm from what is debated. Ivan's coronation on 16 January 1547 is firm. So is Peter's death on 8 February 1725.", svg: tpStrip("Years AD", 1500, 1800, [["Ivan to Catherine", 1533, 1796, "#8a4a9e"]], [["1547", 1547], ["1796", 1796]]), fact: "Ivan was crowned on 16 January 1547.", words: [["firm", "certain"]] },
        { say: "Older events rest on a later chronicle. The Rus dates, such as 862 and 882, come from the Primary Chronicle.", svg: tpCards("Chronicle dates", [["862", "Revolt"], ["882", "Kiev capital"], ["988", "Baptism"]]), predict: P("Where do the early Rus dates come from?", ["The Primary Chronicle", "A photograph", "A newspaper"], 0, "The Chronicle."), fact: "The Primary Chronicle is the main early source for the period.", words: [["chronicle", "a written record of events in order"]] },
        { say: "Some details depend on the source. The page gives no dates for building Saint Basil's.", svg: ruDomesSVG("Saint Basil's", 1), fact: "The page gives no construction dates for Saint Basil's.", words: [["detail", "a small fact"]] },
        { say: "Other claims need care. Rurik is not dated to 862 on the page.", svg: tpCards("Careful", [["862", "Revolt"], ["Rurik", "Died around 879"]]), fact: "Rurik died around 879.", words: [["careful", "taking great care"]] },
        { say: "So Russia's story runs from Kyiv to Moscow to Petersburg. Some facts are firm. Some rest on chronicles.", svg: tpChain(["Kyiv", "Moscow", "Petersburg", "Empire"]), fact: "Catherine died on 17 November 1796.", words: [["story", "an account of events"]] }
      ], { engine: "sort", cfg: { title: "Firm or from a chronicle?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Later events have exact dates. Early Rus events come from a later chronicle.",
        bins: [{ id: "firm", label: "Exact later dates" }, { id: "chron", label: "From the Primary Chronicle" }],
        items: [{ id: "tsar", label: "Ivan crowned on 16 January 1547", icon: "paper", bin: "firm" }, { id: "poltava", label: "Poltava on 27 June 1709", icon: "paper", bin: "firm" }, { id: "death", label: "Catherine died on 17 November 1796", icon: "paper", bin: "firm" }, { id: "oleg", label: "Oleg captured Kiev in 882", icon: "pen", bin: "chron" }, { id: "bapt", label: "Kiev baptised in August 988", icon: "pen", bin: "chron" }] } }, [
        Q("Which date has an exact day on the pages?", "Ivan crowned on 16 January 1547", [["Rurik arrives in 862", "overclaim"], ["Oleg's march in 882", "overclaim"]], "Exact day.", "WIKI-IVAN"),
        Q("Which source tells the early Rus dates?", "The Primary Chronicle", [["A photograph", "time-direction"], ["A newspaper", "time-direction"]], "The Chronicle.", "WIKI-KIEVAN"),
        Q("Does the page give building dates for Saint Basil's?", "No", [["Yes, 1555 to 1561", "overclaim"], ["Yes, 1703", "overclaim"]], "None.", "WIKI-IVAN"),
        Q("Which ruler's death was on 8 February 1725?", "Peter's", [["Ivan's", "person-swap"], ["Catherine's", "person-swap"]], "Peter.", "WIKI-PETER"),
        Q("What year did Catherine die?", "1796", [["1697", "number-swap"], ["1976", "number-swap"]], "1796.", "WIKI-CATHERINE"),
        Q("What does detail mean?", "A small fact", [["A big army", "word-guess"], ["A long river", "word-guess"]], "A small fact.", "WIKI-IVAN", true)
      ])
    ]
  });
})();
