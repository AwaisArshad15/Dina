// Early Japan: Jomon to Edo, landing Heian-kyo (Kyoto) about AD 1000. 12 levels. Prefix jp.

function jpCourtSVG(cap, n) {
  let s = tpBg(cap, "#f1e9ee", "#d8c6cf");
  const cols = ["#c8432f", "#e08a3c", "#f0b429", "#8fb85a", "#2f8a7a", "#2f5fd0", "#8a4a9e"];
  s += '<g data-seq="0/3" data-rise="8" data-ms="560">';
  for (let i = 0; i < 7; i++) s += '<path d="M' + (120 - i * 4) + ' ' + (170 - i * 12) + 'Q200 ' + (154 - i * 12) + ' ' + (280 + i * 4) + ' ' + (170 - i * 12) + 'L' + (270 + i * 4) + ' ' + (182 - i * 12) + 'Q200 ' + (166 - i * 12) + ' ' + (130 - i * 4) + ' ' + (182 - i * 12) + 'Z" fill="' + cols[i] + '" stroke="' + INK + '" stroke-width="1.8"/>';
  s += '</g>';
  s += '<g data-seq="1/3" data-rise="6" data-ms="520"><circle cx="200" cy="64" r="20" fill="#f1d9c0" stroke="' + INK + '" stroke-width="2.4"/><path d="M180 60Q200 30 220 60Q214 100 200 160Q186 100 180 60Z" fill="#1d2b3a" opacity=".85"/><circle cx="200" cy="66" r="17" fill="#f1d9c0" stroke="' + INK + '" stroke-width="2"/></g>';
  if (n >= 1) s += '<g data-seq="2/3" data-rise="6" data-ms="520"><rect x="304" y="96" width="62" height="86" rx="4" fill="#fbf6e4" stroke="' + INK + '" stroke-width="2.4"/><path d="M314 112H356M314 126H356M314 140H348M314 154H352" stroke="' + INK + '" stroke-width="2.2"/></g>';
  return s + kCap(cap);
}

function jpRoofSVG(cap, n) {
  let s = tpBg(cap, "#e4ecf0", "#b7c79a");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><rect x="130" y="130" width="140" height="42" fill="#efe4cc" stroke="' + INK + '" stroke-width="2.6"/><path d="M110 134Q200 122 290 134L270 118H130Z" fill="#3a4a5c" stroke="' + INK + '" stroke-width="2.6"/></g>';
  s += '<g data-seq="1/3" data-rise="8" data-ms="520"><rect x="150" y="96" width="100" height="24" fill="#efe4cc" stroke="' + INK + '" stroke-width="2.6"/><path d="M132 100Q200 90 268 100L248 84H152Z" fill="#3a4a5c" stroke="' + INK + '" stroke-width="2.6"/></g>';
  s += '<g data-seq="2/3" data-rise="8" data-ms="520"><rect x="172" y="66" width="56" height="18" fill="#efe4cc" stroke="' + INK + '" stroke-width="2.6"/><path d="M158 70Q200 60 242 70L226 56H174Z" fill="#3a4a5c" stroke="' + INK + '" stroke-width="2.6"/></g>';
  if (n >= 1) s += '<path d="M0 176Q100 166 200 178T400 172V210H0Z" fill="#6fa3c4" opacity=".7"/>';
  return s + kCap(cap);
}

(function () {
  const jpMap = { sky: "#e6eef2", land: "#b9d489", sea: "M0 70Q120 100 190 120T300 210H0Z", river: "M210 70Q215 100 205 130" };
  const SRC = [
    { id: "WIKI-HEIAN", text: "Wikipedia, Heian period (secondary): the Heian period ran from 794 to 1185; Emperor Kanmu moved the capital to Heian-kyo (Kyoto) in 794 after trying Nagaoka-kyo and a series of disasters; Fujiwara clan rule dates from 858; Murasaki Shikibu wrote The Tale of Genji in 1000 to 1008 according to the page's timeline; hiragana and katakana emerged during the period; Taira no Kiyomori seized power in 1156; Minamoto no Yoritomo's forces defeated the Taira in 1185; poetry was central to court life and handwriting was judged as a sign of breeding; courtly women wore the jūnihitoe, often called a twelve-layered robe, though the number of layers varied (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Heian_period" },
    { id: "WIKI-JOMON", text: "Wikipedia, Jomon period (secondary): about 14,000 to 300 BCE; cord-marked pottery fragments dated to about 14,500 BCE were found at Odai Yamamoto I in 1998; the Jomon were a diverse hunter-gatherer and early agricultural population with no scientific consensus that they were only hunter-gatherers; pit-houses were the most commonly used housing; the Yayoi period began between 500 and 300 BCE by radiocarbon evidence; wet rice farming settlements appeared in western Kyushu from about 900 BCE (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/J%C5%8Dmon_period" },
    { id: "WIKI-SAMURAI", text: "Wikipedia, Samurai (secondary): the Minamoto (814) and Taira (825) clans grew into warrior powers in the Heian period; the Kamakura shogunate ran from 1185 to 1333 under Minamoto no Yoritomo; the Mongol invasions came in 1274 to 1281; the katana appeared in the Nanboku-cho period (1336 to 1392); the Onin War began in 1467 and matchlock muskets arrived in 1543; Oda Nobunaga marched on Kyoto in 1568 and died in 1582; Toyotomi Hideyoshi issued the Sword Hunt in 1588; Tokugawa Ieyasu was declared shogun in 1603 and the siege of Osaka in 1615 was followed by about 250 years of peace; many Edo-period samurai served as officials, police, teachers or domain administrators; domains were abolished in 1871, conscription began in 1873 and the Satsuma Rebellion of 1877 was the last major armed revolt by former samurai (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Samurai" },
    { id: "WIKI-EDO", text: "Wikipedia, Edo period (secondary): the period ran from 1600 or 1603 to 1868; Ieyasu won the Battle of Sekigahara in 1600 and was given the title shogun in 1603; Edo had over a million people by the mid-18th century and was likely the largest city in the world then; the Closed Country Edict of 1635 barred Japanese from leaving or returning, foreigners were expelled by 1639 except Dutch traders on Dejima, and contact was limited to Nagasaki by 1641; sankin-kotai, alternating years in Edo, was made compulsory for daimyo in 1635; Commodore Perry's squadron appeared in Edo Bay in July 1853 and the Treaty of Kanagawa followed in March 1854; the four classes of samurai, peasants, craftsmen and merchants are now treated as classifications rather than a strict ranking; Harunobu produced the first full-colour nishiki-e prints in 1765; about 250 to 300 daimyo led domains (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Edo_period" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }

  defTopic({
    id: "his-japan", subject: "social", year: 4, strand: "Early Japan to the Edo period", title: "Early Japan", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "place-and-time", [
        { say: "You are in Heian-kyo, now called Kyoto, in Japan, about AD 1000. The court is writing poems and a woman named Murasaki Shikibu is writing a long story.", svg: tpPlaces("Heian-kyo (Kyoto)", [["Heian-kyo (Kyoto)", 210, 100, "l", "#8a4a9e"], ["Edo (now Tokyo)", 290, 90, "r", "#c8432f"]], jpMap), fact: "Emperor Kanmu moved the capital to Heian-kyo (Kyoto) in 794.", words: [["court", "the ruler and the people around the ruler"]] },
        { say: "The Heian period ran from 794 to 1185. Before it came the Jomon, from about 14,000 BCE. After it came samurai rule, and the Edo period from 1603 to 1868.", svg: tpStrip("Years BC and AD", -14000, 2000, [["Jomon", -14000, -300, "#2f8a7a"], ["Heian", 794, 1185, "#8a4a9e"], ["Edo", 1603, 1868, "#c8432f"]], [["794", 794], ["1868", 1868]]), predict: P("When did the Heian period begin?", ["794", "1185", "1603"], 0, "794."), fact: "The Heian period ran from 794 to 1185.", words: [["period", "a length of time"]] },
        { say: "Find Japan on the ribbon. The Heian court comes just after the Maya and the Vikings.", draw: function (el) { return drawRibbon(el, { from: 500, to: 1700, ids: ["lindisfarne", "chichen", "heian", "machu"], focus: "heian" }); }, fact: "The Tale of Genji was written in 1000 to 1008.", words: [["ribbon", "a long strip of time"]] },
        { say: "Long before, in the Jomon period, people made pottery marked with cords. Fragments dated to about 14,500 BCE were found at Odai Yamamoto I.", svg: tpCards("Jomon pottery", [["Cord-marked", "Pottery"], ["Found 1998", "Odai Yamamoto I"]]), fact: "Cord-marked pottery fragments dated to about 14,500 BCE were found at Odai Yamamoto I in 1998.", words: [["pottery", "pots made of baked clay"]] },
        { say: "Later came the samurai, then peace under the Tokugawa from 1603.", svg: tpChain(["794: Heian", "1185: Kamakura", "1603: Edo period", "1868: end"]), fact: "Ieyasu was given the title shogun in 1603.", words: [["shogun", "a military ruler of Japan"]] }
      ], { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the map and the strip.", cases: [
        { story: "Where and when was the Heian court?", slots: [
          SL("The Heian capital was...", "Heian-kyo (Kyoto)", [["Edo", "place-swap"], ["Osaka", "place-swap"]], "Kyoto."),
          SL("It became the capital in...", "794", [["947", "number-swap"], ["1794", "number-swap"]], "794."),
          SL("The period ended in...", "1185", [["1851", "number-swap"], ["185", "number-swap"]], "1185."),
          SL("Murasaki Shikibu wrote...", "The Tale of Genji", [["The Tale of Edo", "word-guess"], ["The Book of Kana", "word-guess"]], "Genji.")] },
        { story: "How does the order of Japan's periods run?", slots: [
          SL("The earliest period here is the...", "Jomon", [["Edo", "time-direction"], ["Heian", "time-direction"]], "Jomon."),
          SL("The court period is the...", "Heian", [["Jomon", "time-direction"], ["Edo", "time-direction"]], "794 to 1185."),
          SL("The peace period is the...", "Edo", [["Jomon", "time-direction"], ["Heian", "time-direction"]], "1603 to 1868."),
          SL("The Edo period began under...", "Tokugawa Ieyasu", [["Murasaki Shikibu", "person-swap"], ["Emperor Kanmu", "person-swap"]], "Ieyasu.")] }
      ] } }, [
        Q("When did the Heian period begin?", "794", [["947", "number-swap"], ["1794", "number-swap"]], "794.", "WIKI-HEIAN"),
        Q("What is Heian-kyo called today?", "Kyoto", [["Tokyo", "place-swap"], ["Osaka", "place-swap"]], "Kyoto.", "WIKI-HEIAN"),
        Q("Who moved the capital to Heian-kyo?", "Emperor Kanmu", [["Murasaki Shikibu", "person-swap"], ["Tokugawa Ieyasu", "person-swap"]], "Kanmu.", "WIKI-HEIAN"),
        Q("What years did the Edo period run?", "1603 to 1868", [["603 to 868", "number-swap"], ["1306 to 1686", "number-swap"]], "1603 to 1868.", "WIKI-EDO"),
        Q("Which period came first?", "Jomon", [["Edo", "time-direction"], ["Heian", "time-direction"]], "Jomon.", "WIKI-JOMON"),
        Q("What is pottery?", "Pots made of baked clay", [["Metal swords", "material-guess"], ["Paper fans", "material-guess"]], "Baked clay.", "WIKI-JOMON")
      ]),
      lv(2, "observe", "the-heian-court", [
        { say: "At court, poetry was at the centre of social life.", svg: jpCourtSVG("A court lady", 1), fact: "Poetry was central to court social life.", words: [["poetry", "words arranged in a special rhythm"]] },
        { say: "Handwriting mattered too. Calligraphy was judged as a sign of breeding.", svg: jpCourtSVG("Handwriting", 1), predict: P("What was judged as a sign of breeding?", ["Handwriting and calligraphy", "Cooking", "Running"], 0, "Handwriting."), fact: "Calligraphy and handwriting were judged as signs of breeding.", words: [["calligraphy", "beautiful handwriting"]] },
        { say: "Court women wore a robe called the jūnihitoe, often called a twelve-layered robe. The number of layers varied.", svg: jpCourtSVG("Layers of silk", 0), fact: "The jūnihitoe is often called a twelve-layered robe, but the number of layers varied.", words: [["layer", "one thickness on top of another"]] },
        { say: "Writing changed too. Hiragana and katakana emerged during the Heian period.", svg: tpCards("New writing", [["Hiragana", "Emerged"], ["Katakana", "Emerged"]]), fact: "Hiragana and katakana emerged during the Heian period.", words: [["script", "a set of written signs"]] },
        { say: "Murasaki Shikibu wrote The Tale of Genji in 1000 to 1008 according to the page's timeline.", svg: tpStrip("Years AD", 980, 1030, [["Writing Genji", 1000, 1008, "#8a4a9e"]], [["1000", 1000], ["1008", 1008]]), predict: P("Who wrote The Tale of Genji?", ["Murasaki Shikibu", "Tokugawa Ieyasu", "Emperor Kanmu"], 0, "Murasaki Shikibu."), fact: "Murasaki Shikibu wrote The Tale of Genji in 1000 to 1008.", words: [["tale", "a story"]] }
      ], { engine: "sort", cfg: { title: "Heian court or not?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think of 794 to 1185.",
        bins: [{ id: "yes", label: "In the Heian court" }, { id: "no", label: "Not Heian" }],
        items: [{ id: "poem", label: "Poetry at court", icon: "paper", bin: "yes" }, { id: "robe", label: "A twelve-layered robe", icon: "beads", bin: "yes" }, { id: "kana", label: "New hiragana writing", icon: "pen", bin: "yes" }, { id: "musket", label: "Matchlock muskets (1543)", icon: "stylus", bin: "no" }, { id: "perry", label: "Perry's ships (1853)", icon: "waves", bin: "no" }] } }, [
        Q("What was central to court social life?", "Poetry", [["Football", "time-direction"], ["Space travel", "time-direction"]], "Poetry.", "WIKI-HEIAN"),
        Q("What was handwriting judged as?", "A sign of breeding", [["A sign of speed", "false-certainty"], ["A sign of size", "false-certainty"]], "Breeding.", "WIKI-HEIAN"),
        Q("What is the jūnihitoe often called?", "A twelve-layered robe", [["A tall hat", "word-guess"], ["A war drum", "word-guess"]], "Twelve layers.", "WIKI-HEIAN"),
        Q("Did the number of layers always stay at twelve?", "No, it varied", [["Yes, always twelve", "overclaim"], ["Yes, always seven", "overclaim"]], "It varied.", "WIKI-HEIAN"),
        Q("Which writing emerged in the Heian period?", "Hiragana and katakana", [["Roman letters", "time-direction"], ["Cuneiform", "time-direction"]], "Kana.", "WIKI-HEIAN"),
        Q("What is calligraphy?", "Beautiful handwriting", [["A kind of robe", "word-guess"], ["A kind of drum", "word-guess"]], "Beautiful handwriting.", "WIKI-HEIAN", true)
      ]),
      lv(3, "infer", "why-move-the-capital", [
        { say: "In 794 Emperor Kanmu moved the capital to Heian-kyo. Why did the court move?", svg: jpRoofSVG("A new capital", 0), fact: "Emperor Kanmu moved the capital to Heian-kyo in 794.", words: [["capital", "the main city of a country"]] },
        { say: "He first tried Nagaoka-kyo. A series of disasters followed there.", svg: tpChain(["Tried Nagaoka-kyo", "Disasters", "Moved again"]), predict: P("What did he try first?", ["Nagaoka-kyo", "Edo", "Osaka"], 0, "Nagaoka-kyo."), fact: "He first tried Nagaoka-kyo and a series of disasters led him to relocate again.", words: [["disaster", "a sudden great misfortune"]] },
        { say: "So the move to Heian-kyo came after a failed first try. That is a clue about why. The page says disasters led him to relocate.", svg: tpCards("Clue", [["First try", "Nagaoka-kyo"], ["Problem", "Disasters"], ["Result", "Heian-kyo"]]), fact: "Heian-kyo became the capital in 794.", words: [["relocate", "to move to a new place"]] },
        { say: "The new city lasted. The Heian period is named after it and ran from 794 to 1185.", svg: tpStrip("Years AD", 750, 1250, [["Heian period", 794, 1185, "#8a4a9e"]], [["794", 794], ["1185", 1185]]), fact: "The Heian period ran from 794 to 1185.", words: [["named", "given a name"]] },
        { say: "Historians say the disasters led him to move. We should say that is what the source says, not add reasons it does not give.", svg: tpChain(["Source says", "Do not add", "Say what is known"]), fact: "The Heian period was the last division of classical Japanese history.", words: [["source", "where information comes from"]] }
      ], { engine: "predict", cfg: { title: "Why move?", beats: [
        { say: "The court tries a first new capital.", svg: tpCards("1st try", [["?", "?"]]), reveal: tpCards("1st try", [["Nagaoka-kyo", "Disasters followed"]]), predict: P("Which was the first try?", ["Nagaoka-kyo", "Heian-kyo", "Edo"], 0, "Nagaoka-kyo.") },
        { say: "Then the capital moves.", svg: tpChain(["Disasters", "?"]), reveal: tpChain(["Disasters", "Relocate", "Heian-kyo, 794"]), predict: P("Where did it move to?", ["Heian-kyo", "Edo", "Osaka"], 0, "Heian-kyo.") },
        { say: "The new capital stays for centuries.", svg: tpStrip("Years AD", 750, 1250, [["Heian", 794, 1185, "#8a4a9e"]], [["794", 794]]), reveal: tpBars("Years", [["Heian period", 391, "#8a4a9e"]], 450, ""), predict: P("How many years was the Heian period?", ["391", "491", "291"], 0, "1185 minus 794.") }
      ] } }, [
        Q("What did Emperor Kanmu try first?", "Nagaoka-kyo", [["Edo", "place-swap"], ["Osaka", "place-swap"]], "Nagaoka-kyo.", "WIKI-HEIAN"),
        Q("What led him to relocate again?", "A series of disasters", [["A holiday", "false-certainty"], ["A new fashion", "false-certainty"]], "Disasters.", "WIKI-HEIAN"),
        Q("When did Heian-kyo become the capital?", "794", [["497", "number-swap"], ["1794", "number-swap"]], "794.", "WIKI-HEIAN"),
        Q("What does relocate mean?", "To move to a new place", [["To stay still", "word-guess"], ["To build a wall", "word-guess"]], "Move.", "WIKI-HEIAN"),
        Q("What is a disaster?", "A sudden great misfortune", [["A kind of festival", "word-guess"], ["A kind of robe", "word-guess"]], "Misfortune.", "WIKI-HEIAN"),
        Q("Should we add reasons that the source does not give?", "No, say what the source says", [["Yes, add some", "overclaim"], ["Yes, add many", "overclaim"]], "Stick to the source.", "WIKI-HEIAN", true)
      ]),
      lv(4, "evidence", "how-we-know", [
        { say: "How do we know about the Jomon? Pottery. Fragments of cord-marked pottery were found at Odai Yamamoto I in 1998.", svg: tpCards("A find", [["Where", "Odai Yamamoto I"], ["When found", "1998"], ["Age", "About 14,500 BCE"]]), fact: "Fragments dated to about 14,500 BCE were found at Odai Yamamoto I in 1998.", words: [["fragment", "a small broken piece"]] },
        { say: "Pit-houses were the most commonly used housing. People lived partly below ground.", svg: tpCards("Houses", [["Pit-houses", "Most common"]]), fact: "Pit-houses were the most commonly used housing at the time.", words: [["pit-house", "a home dug partly into the ground"]] },
        { say: "Were the Jomon only hunter-gatherers? The page says there is no scientific consensus that they were only hunter-gatherers.", svg: tpCards("An open question", [["Hunter-gatherers?", "Mostly"], ["Early agriculture?", "Also possible"]]), predict: P("Is it agreed that the Jomon were only hunter-gatherers?", ["No, there is no consensus", "Yes, agreed", "Yes, proved by a diary"], 0, "No consensus."), fact: "There is no scientific consensus that Jomon culture was only hunter-gatherer.", words: [["consensus", "general agreement"]] },
        { say: "For the Heian court we have writing. The Tale of Genji is a written source.", svg: tpCards("Sources", [["Jomon", "Objects"], ["Heian", "Writing and objects"]]), fact: "Murasaki Shikibu wrote The Tale of Genji in 1000 to 1008.", words: [["written source", "evidence in words"]] },
        { say: "Different periods leave different evidence. Objects for the Jomon. Writing for the Heian.", svg: tpChain(["Objects", "Writing", "Compare", "Careful ideas"]), fact: "Hiragana and katakana emerged during the Heian period.", words: [["compare", "to look at how things are alike or different"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Aki says: The Jomon were definitely only hunter-gatherers.", "Is Aki right?", "No, there is no consensus that they were only hunter-gatherers", [["Yes, definitely", "overclaim"], ["Yes, they only farmed", "false-certainty"]], "No consensus.", "WIKI-JOMON"),
        CL("Hana says: Jomon pottery is only 500 years old.", "Is Hana right?", "No, fragments are dated to about 14,500 BCE", [["Yes, 500 years", "number-swap"], ["Yes, 50 years", "number-swap"]], "About 14,500 BCE.", "WIKI-JOMON"),
        CL("Ren says: Tale of Genji was written in 1603.", "Is Ren right?", "No, it was written in 1000 to 1008", [["Yes, 1603", "number-swap"], ["Yes, 1868", "number-swap"]], "1000 to 1008.", "WIKI-HEIAN")
      ] } }, [
        Q("Where were the 14,500 BCE pottery fragments found?", "Odai Yamamoto I", [["Heian-kyo", "place-swap"], ["Edo Bay", "place-swap"]], "Odai Yamamoto I.", "WIKI-JOMON"),
        Q("When were they found?", "1998", [["1889", "number-swap"], ["1898", "number-swap"]], "1998.", "WIKI-JOMON"),
        Q("What was the commonest housing?", "Pit-houses", [["Skyscrapers", "time-direction"], ["Castles", "time-direction"]], "Pit-houses.", "WIKI-JOMON"),
        Q("Is it agreed that the Jomon were only hunter-gatherers?", "No, there is no consensus", [["Yes, agreed", "overclaim"], ["Yes, in a diary", "overclaim"]], "No consensus.", "WIKI-JOMON"),
        Q("What is consensus?", "General agreement", [["A kind of pot", "word-guess"], ["A tall tower", "word-guess"]], "Agreement.", "WIKI-JOMON"),
        Q("What evidence do we have for the Heian court?", "Writing and objects", [["Only video", "time-direction"], ["Only radio", "time-direction"]], "Writing.", "WIKI-HEIAN", true)
      ]),
      lv(5, "explain", "join-it-up", [
        { say: "Join it up. The Jomon made pottery from about 14,500 BCE. The Yayoi followed with rice farming.", svg: tpChain(["Jomon pottery", "Rice farming", "Yayoi period"]), fact: "Wet rice farming appeared in western Kyushu from about 900 BCE.", words: [["rice", "a grain grown in flooded fields"]] },
        { say: "In 794 the capital moved to Heian-kyo. The court wrote poems and new kana script.", svg: jpCourtSVG("The court", 1), fact: "Hiragana and katakana emerged during the Heian period.", words: [["kana", "Japanese syllable writing"]] },
        { say: "Fujiwara clan rule began in 858. Later the warrior clans Taira and Minamoto rose.", svg: tpChain(["858: Fujiwara", "1156: Kiyomori", "1185: Yoritomo wins"]), predict: P("Who defeated the Taira in 1185?", ["Minamoto no Yoritomo's forces", "Perry", "Murasaki Shikibu"], 0, "Yoritomo."), fact: "Minamoto no Yoritomo's forces defeated the Taira in 1185.", words: [["clan", "a large family group"]] },
        { say: "Yoritomo headed a military government at Kamakura from 1185. It lasted to 1333.", svg: tpStrip("Years AD", 1100, 1400, [["Kamakura shogunate", 1185, 1333, "#c8761f"]], [["1185", 1185], ["1333", 1333]]), fact: "The Kamakura shogunate ran from 1185 to 1333.", words: [["government", "the group that rules a country"]] },
        { say: "Much later the Tokugawa gave their name to the Edo period. Peace lasted about 250 years.", svg: tpChain(["Heian court", "Kamakura", "Sengoku wars", "Edo peace"]), fact: "About 250 years of peace followed the siege of Osaka in 1615.", words: [["peace", "a time without war"]] }
      ], { engine: "explain", cfg: { title: "Join it up", hint: "Court, warriors, shogun.", cases: [
        { story: "How did warriors come to rule Japan?", slots: [
          SL("The Taira and Minamoto were...", "warrior clans", [["farming tools", "word-guess"], ["royal robes", "word-guess"]], "Clans."),
          SL("The Taira were defeated in...", "1185", [["1851", "number-swap"], ["1158", "number-swap"]], "1185."),
          SL("The winner's forces were led by...", "Minamoto no Yoritomo", [["Murasaki Shikibu", "person-swap"], ["Matthew Perry", "person-swap"]], "Yoritomo."),
          SL("His government was at...", "Kamakura", [["Edo", "place-swap"], ["Nagaoka", "place-swap"]], "Kamakura.")] },
        { story: "What came after the warriors' long wars?", slots: [
          SL("Ieyasu was made shogun in...", "1603", [["1306", "number-swap"], ["1063", "number-swap"]], "1603."),
          SL("His family were the...", "Tokugawa", [["Fujiwara", "person-swap"], ["Taira", "person-swap"]], "Tokugawa."),
          SL("His capital was...", "Edo", [["Kyoto", "place-swap"], ["Kamakura", "place-swap"]], "Edo."),
          SL("Peace lasted about...", "250 years", [["25 years", "calc-slip"], ["2,500 years", "calc-slip"]], "About 250 years.")] }
      ] } }, [
        Q("Who defeated the Taira in 1185?", "Minamoto no Yoritomo's forces", [["Tokugawa Ieyasu", "person-swap"], ["Matthew Perry", "person-swap"]], "Yoritomo.", "WIKI-HEIAN"),
        Q("When did Fujiwara rule begin?", "858", [["585", "number-swap"], ["1858", "number-swap"]], "858.", "WIKI-HEIAN"),
        Q("Where was the Kamakura shogunate based?", "Kamakura", [["Edo", "place-swap"], ["Osaka", "place-swap"]], "Kamakura.", "WIKI-SAMURAI"),
        Q("When did the Kamakura shogunate end?", "1333", [["1133", "number-swap"], ["1858", "number-swap"]], "1333.", "WIKI-SAMURAI"),
        Q("What lasted about 250 years after 1615?", "Peace", [["War", "false-certainty"], ["Famine", "false-certainty"]], "Peace.", "WIKI-SAMURAI"),
        Q("What is a clan?", "A large family group", [["A kind of boat", "word-guess"], ["A kind of robe", "word-guess"]], "Family group.", "WIKI-HEIAN", true)
      ]),
      lv(6, "compare", "periods-compared", [
        { say: "Compare the periods. The Jomon ran from about 14,000 to 300 BCE, about 13,700 years.", svg: tpBars("Years", [["Jomon", 13700, "#2f8a7a"]], 15000, ""), fact: "The Jomon period ran about 14,000 to 300 BCE.", words: [["span", "the length of a period"]] },
        { say: "The Heian ran 794 to 1185, about 391 years. The Edo ran 1603 to 1868, about 265 years.", svg: tpBars("Years", [["Heian", 391, "#8a4a9e"], ["Edo", 265, "#c8432f"]], 450, ""), predict: P("Which lasted longer, Heian or Edo?", ["Heian", "Edo", "They were equal"], 0, "391 against 265."), fact: "The Edo period ran 1603 to 1868.", words: [["longer", "for more time"]] },
        { say: "The Kamakura shogunate ran from 1185 to 1333, about 148 years.", svg: tpBars("Years", [["Kamakura", 148, "#c8761f"], ["Edo", 265, "#c8432f"], ["Heian", 391, "#8a4a9e"]], 450, ""), fact: "The Kamakura shogunate ran from 1185 to 1333.", words: [["shogunate", "the rule of a shogun"]] },
        { say: "The Jomon span is more than thirty times the Heian span.", svg: tpBars("Years", [["Jomon", 13700, "#2f8a7a"], ["Heian", 391, "#8a4a9e"]], 15000, ""), fact: "The Jomon period ran about 14,000 to 300 BCE.", words: [["times", "how many of one fit in another"]] },
        { say: "Daimyo numbered about 250 to 300 in Edo times. A lord needed at least 10,000 koku to count as a daimyo.", svg: tpBars("Daimyo", [["About", 275, "#2f5fd0"]], 320, ""), fact: "About 250 to 300 daimyo led domains.", words: [["domain", "land ruled by a lord"]] }
      ], { engine: "explain", cfg: { title: "Compare the periods", hint: "Use the bars.", cases: [
        { story: "How long did the periods last?", slots: [
          SL("The Heian lasted about...", "391 years", [["39 years", "calc-slip"], ["3,910 years", "calc-slip"]], "1185 minus 794."),
          SL("The Edo lasted about...", "265 years", [["26 years", "calc-slip"], ["2,650 years", "calc-slip"]], "1868 minus 1603."),
          SL("The longer was the...", "Heian", [["Edo", "time-direction"], ["Neither", "time-direction"]], "391 beats 265."),
          SL("The Kamakura lasted about...", "148 years", [["14 years", "calc-slip"], ["1,480 years", "calc-slip"]], "1333 minus 1185.")] },
        { story: "How big was the Jomon span?", slots: [
          SL("The Jomon ran about...", "13,700 years", [["1,370 years", "calc-slip"], ["137 years", "calc-slip"]], "About 14,000 to 300 BCE."),
          SL("It began about...", "14,000 BCE", [["14,000 CE", "time-direction"], ["1400 BCE", "number-swap"]], "14,000 BCE."),
          SL("It ended about...", "300 BCE", [["300 CE", "time-direction"], ["30 BCE", "number-swap"]], "300 BCE."),
          SL("The span is...", "much longer than Edo", [["much shorter than Edo", "time-direction"], ["the same as Edo", "time-direction"]], "Much longer.")] }
      ] } }, [
        Q("About how long did the Heian period last?", "About 391 years", [["About 39 years", "calc-slip"], ["About 3,910 years", "calc-slip"]], "391.", "WIKI-HEIAN"),
        Q("About how long did the Edo period last?", "About 265 years", [["About 26 years", "calc-slip"], ["About 2,650 years", "calc-slip"]], "265.", "WIKI-EDO"),
        Q("Which lasted longer, Heian or Edo?", "Heian", [["Edo", "time-direction"], ["The same", "time-direction"]], "Heian.", "WIKI-HEIAN"),
        Q("About how long did the Kamakura shogunate last?", "About 148 years", [["About 14 years", "calc-slip"], ["About 1,480 years", "calc-slip"]], "148.", "WIKI-SAMURAI"),
        Q("About how many daimyo led domains?", "About 250 to 300", [["About 25", "number-swap"], ["About 2,500", "number-swap"]], "250 to 300.", "WIKI-EDO"),
        Q("What is a shogunate?", "The rule of a shogun", [["A kind of poem", "word-guess"], ["A kind of robe", "word-guess"]], "Rule of a shogun.", "WIKI-SAMURAI", true)
      ]),
      lv(7, "calculate", "japan-sums", [
        { say: "How long ago was Heian-kyo made the capital? 2026 minus 794 is 1,232 years.", svg: tpBars("Years ago", [["794", 1232, "#8a4a9e"]], 1400, ""), predict: P("What is 2026 minus 794?", ["1,232", "1,332", "1,222"], 0, "1,232."), fact: "Heian-kyo became the capital in 794.", words: [["subtract", "to take one number from another"]] },
        { say: "How long was the Heian period? 1185 minus 794 is 391.", svg: tpBars("Years", [["794 to 1185", 391, "#8a4a9e"]], 450, ""), predict: P("What is 1185 minus 794?", ["391", "491", "381"], 0, "391."), fact: "The Heian period ran from 794 to 1185.", words: [["period", "a length of time"]] },
        { say: "The Mongol invasions ran from 1274 to 1281. That is 7 years.", svg: tpBars("Years", [["1274 to 1281", 7, "#c8761f"]], 10, ""), predict: P("What is 1281 minus 1274?", ["7", "17", "70"], 0, "7."), fact: "The Mongol invasions came in 1274 to 1281.", words: [["invasion", "entering a country by force"]] },
        { say: "How long from the shogun title in 1603 to Perry's ships in 1853? That is 250 years.", svg: tpBars("Years", [["1603 to 1853", 250, "#c8432f"]], 300, ""), predict: P("What is 1853 minus 1603?", ["250", "350", "150"], 0, "250."), fact: "Commodore Perry's squadron appeared in Edo Bay in July 1853.", words: [["squadron", "a group of warships"]] },
        { say: "Matchlock muskets arrived in 1543. Nobunaga marched on Kyoto in 1568. That is 25 years later.", svg: tpBars("Years", [["1543 to 1568", 25, "#2f8a7a"]], 30, ""), fact: "Matchlock muskets arrived in 1543 and Nobunaga marched on Kyoto in 1568.", words: [["musket", "an early gun"]] }
      ], { engine: "predict", cfg: { title: "Japan sums", beats: [
        { say: "Heian-kyo became the capital in 794.", svg: tpBars("Year", [["794", 794, "#8a8f98"]], 2100, ""), reveal: tpBars("Years ago", [["Years ago", 1232, "#8a4a9e"]], 2100, ""), predict: P("How many years ago?", ["1,232", "794", "2,820"], 0, "2026 minus 794.") },
        { say: "The Heian period ended in 1185.", svg: tpStrip("Years AD", 750, 1250, [["Heian", 794, 1185, "#8a4a9e"]], [["794", 794], ["1185", 1185]]), reveal: tpBars("Years", [["Length", 391, "#8a4a9e"]], 450, ""), predict: P("How many years?", ["391", "491", "381"], 0, "1185 minus 794.") },
        { say: "Perry came in 1853.", svg: tpBars("Year", [["1603", 1603, "#8a8f98"]], 2000, ""), reveal: tpBars("Years", [["1603 to 1853", 250, "#c8432f"]], 300, ""), predict: P("How many years after 1603?", ["250", "350", "150"], 0, "1853 minus 1603.") }
      ] } }, [
        Q("What is 2026 minus 794?", "1,232", [["1,332", "calc-slip"], ["1,222", "calc-slip"]], "1,232.", "WIKI-HEIAN"),
        Q("What is 1185 minus 794?", "391", [["491", "calc-slip"], ["381", "calc-slip"]], "391.", "WIKI-HEIAN"),
        Q("What is 1281 minus 1274?", "7", [["17", "calc-slip"], ["70", "calc-slip"]], "7.", "WIKI-SAMURAI"),
        Q("What is 1853 minus 1603?", "250", [["350", "calc-slip"], ["150", "calc-slip"]], "250.", "WIKI-EDO"),
        Q("What is 1568 minus 1543?", "25", [["35", "calc-slip"], ["15", "calc-slip"]], "25.", "WIKI-SAMURAI"),
        Q("What is 1868 minus 1603?", "265", [["365", "calc-slip"], ["165", "calc-slip"]], "265.", "WIKI-EDO", true)
      ]),
      lv(8, "interpret", "samurai-then-and-later", [
        { say: "Samurai grew out of the Heian period. The Minamoto and Taira clans grew into warrior powers.", svg: tpCards("Warrior clans", [["Minamoto", "From 814"], ["Taira", "From 825"]]), fact: "The Minamoto (814) and Taira (825) clans grew into warrior powers.", words: [["samurai", "a Japanese warrior"]] },
        { say: "The katana appeared in the Nanboku-cho period, 1336 to 1392. The page gives no single origin date for it.", svg: tpStrip("Years AD", 1300, 1420, [["Nanboku-cho", 1336, 1392, "#c8761f"]], [["1336", 1336], ["1392", 1392]]), predict: P("When did the katana appear?", ["In the Nanboku-cho period", "In the Jomon", "In 1950"], 0, "1336 to 1392."), fact: "The katana appeared in the Nanboku-cho period (1336 to 1392).", words: [["katana", "a Japanese sword"]] },
        { say: "Guns changed war. Matchlock muskets arrived in 1543.", svg: tpChain(["1467: Onin War", "1543: muskets", "1568: Nobunaga"]), fact: "Matchlock muskets arrived in 1543.", words: [["change", "to become different"]] },
        { say: "Under the Tokugawa, many samurai served as officials, police, teachers or administrators.", svg: jpRoofSVG("A domain office", 0), predict: P("What did many Edo-period samurai do?", ["Served as officials, police and teachers", "Ran steamships", "Built pyramids"], 0, "Administrators."), fact: "Many Edo-period samurai served as officials, police, teachers or domain administrators.", words: [["administrator", "a person who runs an organisation"]] },
        { say: "The system ended step by step. Domains were abolished in 1871. Conscription began in 1873. The Satsuma Rebellion of 1877 was the last major revolt by former samurai.", svg: tpChain(["1871: domains end", "1873: conscription", "1877: Satsuma"]), fact: "The Satsuma Rebellion of 1877 was the last major armed revolt by former samurai.", words: [["rebellion", "an open fight against the rulers"]] }
      ], { engine: "sort", cfg: { title: "Early samurai or Edo samurai?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Fighting clans came first. Officials came in the Edo peace.",
        bins: [{ id: "early", label: "Heian and Kamakura" }, { id: "edo", label: "Edo period" }],
        items: [{ id: "clans", label: "Minamoto and Taira clans", icon: "block", bin: "early" }, { id: "yori", label: "Yoritomo's military government", icon: "stylus", bin: "early" }, { id: "official", label: "Samurai as officials", icon: "paper", bin: "edo" }, { id: "teach", label: "Samurai as teachers", icon: "pen", bin: "edo" }, { id: "sankin", label: "Lords alternating years in Edo", icon: "home", bin: "edo" }] } }, [
        Q("Which clans grew into warrior powers?", "Minamoto and Taira", [["Tokugawa and Perry", "person-swap"], ["Jomon and Yayoi", "person-swap"]], "Minamoto and Taira.", "WIKI-SAMURAI"),
        Q("When did the katana appear?", "In the Nanboku-cho period", [["In the Jomon", "time-direction"], ["In 1950", "time-direction"]], "1336 to 1392.", "WIKI-SAMURAI"),
        Q("What did many Edo samurai do?", "Served as officials, police and teachers", [["Sailed ships", "false-certainty"], ["Built pyramids", "false-certainty"]], "Administrators.", "WIKI-SAMURAI"),
        Q("When were domains abolished?", "1871", [["1187", "number-swap"], ["1781", "number-swap"]], "1871.", "WIKI-SAMURAI"),
        Q("When did the Satsuma Rebellion happen?", "1877", [["1787", "number-swap"], ["1707", "number-swap"]], "1877.", "WIKI-SAMURAI"),
        Q("What does rebellion mean?", "An open fight against the rulers", [["A kind of festival", "word-guess"], ["A quiet reading", "word-guess"]], "Open fight.", "WIKI-SAMURAI", true)
      ]),
      lv(9, "distinguish", "claims-about-japan", [
        { say: "Claim: Japan was completely closed from the 1630s to 1853. The sources say foreigners were expelled by 1639 except Dutch traders on Dejima.", svg: tpCards("Closed?", [["Edict 1635", "Japanese barred from leaving"], ["Dejima", "Dutch traders stayed"]]), predict: P("Was Japan completely closed?", ["No, Dutch traders stayed on Dejima", "Yes, totally", "Yes, no ships at all"], 0, "Dejima."), fact: "Foreigners were expelled by 1639, except Dutch traders on Dejima.", words: [["exception", "something left out of a rule"]] },
        { say: "Contact was limited to Nagasaki by 1641. So some contact remained.", svg: tpChain(["1635: edict", "1639: expelled", "1641: Nagasaki only"]), fact: "Foreign contact was limited to Nagasaki by 1641.", words: [["limit", "to keep within a boundary"]] },
        { say: "Claim: the four classes were a strict ranking. Later studies treat them as classifications.", svg: tpCards("Four classes", [["Samurai", "Class"], ["Peasants", "Class"], ["Craftsmen", "Class"], ["Merchants", "Class"]]), predict: P("How do later studies treat the four classes?", ["As classifications, not a strict ranking", "As a strict ranking", "As a game"], 0, "Classifications."), fact: "Later studies treat the four classes as classifications rather than a strict ranking.", words: [["rank", "a position in order"]] },
        { say: "Claim: samurai vanished in 1868. In fact the change came in steps from 1869 to 1877.", svg: tpChain(["1869", "1871", "1873", "1877"]), fact: "Domains were abolished in 1871 and conscription began in 1873.", words: [["step", "one stage of a change"]] },
        { say: "Claim: the katana has one famous origin date. The page gives none.", svg: tpCards("Katana", [["Appeared", "1336 to 1392"], ["Single date", "None given"]]), fact: "The katana appeared in the Nanboku-cho period but the page gives no single origin date.", words: [["origin", "where something began"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Taro says: Japan was completely closed to everyone after 1635.", "Is Taro right?", "No, Dutch traders stayed on Dejima and contact was limited to Nagasaki", [["Yes, closed to everyone", "overclaim"], ["Yes, in 1853", "number-swap"]], "Dejima.", "WIKI-EDO"),
        CL("Yuki says: The four classes were a strict ranking.", "Is Yuki right?", "No, later studies treat them as classifications", [["Yes, strict ranking", "overclaim"], ["Yes, since the Jomon", "time-direction"]], "Classifications.", "WIKI-EDO"),
        CL("Sora says: The samurai ended on one day in 1868.", "Is Sora right?", "No, change came in steps, with domains abolished in 1871 and conscription from 1873", [["Yes, one day", "overclaim"], ["Yes, in 794", "time-direction"]], "Steps.", "WIKI-SAMURAI")
      ] } }, [
        Q("Who stayed on Dejima after foreigners were expelled?", "Dutch traders", [["Viking traders", "person-swap"], ["Roman traders", "person-swap"]], "Dutch.", "WIKI-EDO"),
        Q("Where was contact limited to by 1641?", "Nagasaki", [["Edo", "place-swap"], ["Kyoto", "place-swap"]], "Nagasaki.", "WIKI-EDO"),
        Q("What year was the Closed Country Edict?", "1635", [["1536", "number-swap"], ["1853", "number-swap"]], "1635.", "WIKI-EDO"),
        Q("How do later studies treat the four classes?", "As classifications, not a strict ranking", [["As a strict ranking", "overclaim"], ["As a song", "overclaim"]], "Classifications.", "WIKI-EDO"),
        Q("Did the samurai end all at once in 1868?", "No, change came in steps", [["Yes, in one day", "overclaim"], ["Yes, in 794", "overclaim"]], "Steps.", "WIKI-SAMURAI"),
        Q("What does origin mean?", "Where something began", [["Where something ends", "word-guess"], ["A kind of sword", "word-guess"]], "Where it began.", "WIKI-SAMURAI", true)
      ]),
      lv(10, "imagine", "a-day-in-edo", [
        { say: "Imagine a morning in Edo about 1750. It is a huge city with over a million people, likely the largest in the world.", svg: jpRoofSVG("Edo", 1), fact: "Edo had over a million people by the mid-18th century.", words: [["city", "a very large town"]] },
        { say: "Daimyo lords spend alternate years in Edo. Their families stay there. This was compulsory from 1635.", svg: tpCards("Sankin-kotai", [["Lords", "Alternate years"], ["Families", "Stay in Edo"], ["From", "1635"]]), predict: P("What did sankin-kotai ask of daimyo?", ["To alternate years between Edo and their domains", "To sail to Europe", "To build castles in Rome"], 0, "Alternate years."), fact: "Sankin-kotai was made compulsory for daimyo in 1635.", words: [["alternate", "to take turns"]] },
        { say: "Colourful prints sell in the shops. Harunobu produced the first full-colour nishiki-e prints in 1765.", svg: tpCards("Prints", [["Ukiyo-e", "Late 17th century"], ["Full-colour", "1765"]]), fact: "Harunobu produced the first full-colour nishiki-e prints in 1765.", words: [["print", "a picture made from a carved block"]] },
        { say: "Samurai officials walk to work. Peasants, craftsmen and merchants fill the streets.", svg: jpRoofSVG("The streets", 0), fact: "The four classes were samurai, peasants, craftsmen and merchants.", words: [["merchant", "a person who buys and sells goods"]] },
        { say: "Out in the bay, only a few foreign ships may call. Perry will change that in 1853.", svg: jpRoofSVG("The bay", 1), fact: "Commodore Perry's squadron appeared in Edo Bay in July 1853.", words: [["bay", "a curve of the coast"]] }
      ], { engine: "explain", cfg: { title: "A day in Edo", hint: "Use what the sources say.", cases: [
        { story: "What might a morning in Edo have been like?", slots: [
          SL("The city had over...", "a million people", [["a hundred people", "number-swap"], ["a billion people", "number-swap"]], "Over a million."),
          SL("Daimyo lords alternated...", "years", [["hats", "word-guess"], ["boats", "word-guess"]], "Alternate years."),
          SL("Colour prints were called...", "nishiki-e", [["tapestries", "word-guess"], ["scrolls", "word-guess"]], "Nishiki-e."),
          SL("Foreign contact was mostly through...", "Nagasaki", [["Edo", "place-swap"], ["Kyoto", "place-swap"]], "Nagasaki.")] },
        { story: "What changed in 1853?", slots: [
          SL("A squadron appeared in...", "Edo Bay", [["Lake Biwa", "place-swap"], ["Mount Fuji", "place-swap"]], "Edo Bay."),
          SL("Its commander was...", "Commodore Perry", [["Ieyasu", "person-swap"], ["Yoritomo", "person-swap"]], "Perry."),
          SL("A treaty followed in...", "1854", [["1458", "number-swap"], ["1845", "number-swap"]], "March 1854."),
          SL("It was called the Treaty of...", "Kanagawa", [["Kamakura", "place-swap"], ["Kyoto", "place-swap"]], "Kanagawa.")] }
      ] } }, [
        Q("How many people lived in Edo by the mid-18th century?", "Over a million", [["About a hundred", "number-swap"], ["About a billion", "number-swap"]], "Over a million.", "WIKI-EDO"),
        Q("When was sankin-kotai made compulsory?", "1635", [["1536", "number-swap"], ["1853", "number-swap"]], "1635.", "WIKI-EDO"),
        Q("Who produced the first full-colour nishiki-e prints?", "Harunobu", [["Perry", "person-swap"], ["Yoritomo", "person-swap"]], "Harunobu.", "WIKI-EDO"),
        Q("When did Perry's squadron appear in Edo Bay?", "July 1853", [["July 1358", "number-swap"], ["July 1583", "number-swap"]], "1853.", "WIKI-EDO"),
        Q("What was signed in March 1854?", "The Treaty of Kanagawa", [["The Treaty of Rome", "place-swap"], ["The Treaty of Giza", "place-swap"]], "Kanagawa.", "WIKI-EDO"),
        Q("What does alternate mean?", "To take turns", [["To stay still", "word-guess"], ["To hide", "word-guess"]], "Take turns.", "WIKI-EDO", true)
      ]),
      lv(11, "connect", "from-court-to-edo", [
        { say: "Connect it. 794: the Heian court begins. 1185: the Taira are defeated.", svg: tpChain(["794: Heian", "1185: Taira defeated", "1185: Kamakura"]), fact: "Minamoto no Yoritomo's forces defeated the Taira in 1185.", words: [["connect", "to join together"]] },
        { say: "The Mongols attacked in 1274 and 1281. Many samurai felt unrewarded afterwards.", svg: tpStrip("Years AD", 1250, 1300, [["Mongol invasions", 1274, 1281, "#c8761f"]], [["1274", 1274], ["1281", 1281]]), predict: P("When were the Mongol invasions?", ["1274 to 1281", "794 to 1185", "1603 to 1868"], 0, "1274 to 1281."), fact: "The Mongol invasions came in 1274 to 1281.", words: [["unrewarded", "not given a reward"]] },
        { say: "In 1467 the Onin War began. In 1543 muskets arrived. Oda Nobunaga marched on Kyoto in 1568.", svg: tpChain(["1467: Onin War", "1543: muskets", "1568: Nobunaga"]), fact: "The Onin War began in 1467.", words: [["war", "an armed fight between groups"]] },
        { say: "Hideyoshi issued the Sword Hunt in 1588. Then Ieyasu was declared shogun in 1603.", svg: tpChain(["1588: Sword Hunt", "1603: Ieyasu shogun", "1615: Osaka"]), predict: P("Who was declared shogun in 1603?", ["Tokugawa Ieyasu", "Hideyoshi", "Murasaki Shikibu"], 0, "Ieyasu."), fact: "Tokugawa Ieyasu was declared shogun in 1603.", words: [["declare", "to say officially"]] },
        { say: "About 250 years of peace followed. In 1853 Perry arrived.", svg: tpChain(["1615", "250 years of peace", "1853: Perry"]), fact: "About 250 years of peace followed the siege of Osaka in 1615.", words: [["follow", "to come after"]] }
      ], { engine: "predict", cfg: { title: "From court to Edo", beats: [
        { say: "Warrior clans rise.", svg: tpCards("Clans", [["?", "?"]]), reveal: tpCards("Clans", [["Minamoto and Taira", "Grew from the Heian"]]), predict: P("Which clans rose?", ["Minamoto and Taira", "Jomon and Yayoi", "Qin and Han"], 0, "Minamoto and Taira.") },
        { say: "Guns arrive.", svg: tpChain(["Wars", "?"]), reveal: tpChain(["Wars", "1543 muskets", "Nobunaga"]), predict: P("What arrived in 1543?", ["Matchlock muskets", "Steam trains", "Aeroplanes"], 0, "Muskets.") },
        { say: "A long peace begins.", svg: tpChain(["Sekigahara", "?"]), reveal: tpChain(["Sekigahara", "1603 shogun", "Edo peace"]), predict: P("Who became shogun in 1603?", ["Tokugawa Ieyasu", "Oda Nobunaga", "Yoritomo"], 0, "Ieyasu.") }
      ] } }, [
        Q("When was the Onin War's start?", "1467", [["1647", "number-swap"], ["1476", "number-swap"]], "1467.", "WIKI-SAMURAI"),
        Q("What arrived in 1543?", "Matchlock muskets", [["Steam trains", "time-direction"], ["Aeroplanes", "time-direction"]], "Muskets.", "WIKI-SAMURAI"),
        Q("When did Nobunaga die?", "1582", [["1285", "number-swap"], ["1852", "number-swap"]], "1582.", "WIKI-SAMURAI"),
        Q("When was the Sword Hunt?", "1588", [["1858", "number-swap"], ["1885", "number-swap"]], "1588.", "WIKI-SAMURAI"),
        Q("Who was declared shogun in 1603?", "Tokugawa Ieyasu", [["Oda Nobunaga", "person-swap"], ["Minamoto no Yoritomo", "person-swap"]], "Ieyasu.", "WIKI-SAMURAI"),
        Q("What does declare mean?", "To say officially", [["To whisper", "word-guess"], ["To forget", "word-guess"]], "Officially.", "WIKI-SAMURAI", true)
      ]),
      lv(12, "synthesise", "what-we-know", [
        { say: "Sort what is firm from what is open. The 794 move and the 1603 title are recorded.", svg: tpStrip("Years AD", 700, 1900, [["Heian to Edo", 794, 1868, "#8a4a9e"]], [["794", 794], ["1603", 1603]]), fact: "Ieyasu was given the title shogun in 1603.", words: [["firm", "certain"]] },
        { say: "Some things are less sure. Starts of periods are counted two ways. The Yayoi began between 500 and 300 BCE.", svg: tpCards("Counted differently", [["Edo start", "1600 or 1603"], ["Yayoi start", "500 to 300 BCE"]]), predict: P("When did the Edo period begin?", ["1600 or 1603 depending on the source", "Exactly 794", "Exactly 1868"], 0, "Both."), fact: "The Edo period began in 1600 or 1603.", words: [["depends", "changes with the view"]] },
        { say: "Even the Jomon are not agreed: there is no consensus that they were only hunter-gatherers.", svg: tpCards("Open", [["Jomon way of life", "No consensus"]]), fact: "There is no scientific consensus that Jomon culture was only hunter-gatherer.", words: [["open", "not yet settled"]] },
        { say: "The four classes were not always a strict ranking, and Japan was not completely closed.", svg: tpCards("Careful claims", [["Classes", "Classifications"], ["Closed Japan", "Dejima and Nagasaki"]]), fact: "Foreigners were expelled by 1639 except Dutch traders on Dejima.", words: [["careful", "taking great care"]] },
        { say: "So Japan's story runs from pottery to a court of poets, through warrior rule, to the Edo peace and Perry. Some facts are firm. Some are still debated.", svg: tpChain(["Jomon", "Heian", "Kamakura", "Edo", "1853"]), fact: "Commodore Perry's squadron appeared in Edo Bay in July 1853.", words: [["story", "an account of events"]] }
      ], { engine: "sort", cfg: { title: "Firm or open?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Dated events are firm. Starts and ways of life can be debated.",
        bins: [{ id: "firm", label: "Firm" }, { id: "open", label: "Debated or counted two ways" }],
        items: [{ id: "move", label: "The capital moved in 794", icon: "paper", bin: "firm" }, { id: "shogun", label: "Ieyasu made shogun in 1603", icon: "paper", bin: "firm" }, { id: "kanagawa", label: "Treaty of Kanagawa in March 1854", icon: "paper", bin: "firm" }, { id: "edostart", label: "Edo period began in 1600 or 1603", icon: "ruler", bin: "open" }, { id: "jomon", label: "Jomon were only hunter-gatherers", icon: "pen", bin: "open" }] } }, [
        Q("Which of these is recorded?", "The capital moved in 794", [["Jomon were only hunter-gatherers", "overclaim"], ["The Edo period began exactly in 794", "overclaim"]], "Recorded.", "WIKI-HEIAN"),
        Q("Which is counted two ways?", "The start of the Edo period", [["The year 794", "false-certainty"], ["The year 1853", "false-certainty"]], "1600 or 1603.", "WIKI-EDO"),
        Q("Which is still debated?", "Whether the Jomon were only hunter-gatherers", [["That Perry came in 1853", "false-certainty"], ["That Kanmu moved the capital", "false-certainty"]], "No consensus.", "WIKI-JOMON"),
        Q("What did Perry's squadron do in July 1853?", "Appeared in Edo Bay", [["Founded Kyoto", "false-certainty"], ["Defeated the Taira", "false-certainty"]], "Edo Bay.", "WIKI-EDO"),
        Q("What was limited to Nagasaki by 1641?", "Foreign contact", [["Rice farming", "false-certainty"], ["Poetry", "false-certainty"]], "Foreign contact.", "WIKI-EDO"),
        Q("What does consensus mean?", "General agreement", [["A kind of pot", "word-guess"], ["A sword", "word-guess"]], "Agreement.", "WIKI-JOMON", true)
      ])
    ]
  });
})();
