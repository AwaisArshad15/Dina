// The Wars of the Roses (1455 to 1487). 12 levels. Prefix wr.

function wrRose(cx, cy, r, col, inner) {
  let s = "";
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * Math.PI / 180;
    s += '<circle cx="' + (cx + Math.cos(a) * r * 0.62).toFixed(1) + '" cy="' + (cy + Math.sin(a) * r * 0.62).toFixed(1) + '" r="' + (r * 0.46).toFixed(1) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>';
  }
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.3).toFixed(1) + '" fill="' + (inner || "#f0b429") + '" stroke="' + INK + '" stroke-width="1.8"/>';
  return s;
}

function wrRosesSVG(cap, n) {
  let s = tpBg(cap, "#eee6d4", "#d9cfb4");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560">' + wrRose(110, 98, 44, "#fbfbf4", "#f0b429") + '<text class="svgt" x="110" y="168" text-anchor="middle" style="font-size:13px">York</text></g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="8" data-ms="560">' + wrRose(290, 98, 44, "#c8432f", "#f0b429") + '<text class="svgt" x="290" y="168" text-anchor="middle" style="font-size:13px">Lancaster</text></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="620"><path d="M155 98H245" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="4 4"/>' + wrRose(200, 40, 24, "#c8432f", "#fbfbf4") + '<text class="svgt" x="200" y="82" text-anchor="middle" style="font-size:12px">Tudor rose</text></g>';
  return s + kCap(cap);
}

function wrFieldSVG(cap, n) {
  let s = tpBg(cap, "#dfe9ee", "#b5c98a");
  s += '<path d="M240 178Q290 96 340 98Q380 100 400 178Z" fill="#8fb86a" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="560">';
  for (let i = 0; i < 6; i++) s += '<rect x="' + (30 + i * 22) + '" y="130" width="14" height="22" rx="4" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/>';
  s += '<text class="svgt" x="92" y="172" text-anchor="middle" style="font-size:12px">Richard III</text></g>';
  if (n >= 1) {
    s += '<g data-seq="1/3" data-rise="8" data-ms="560">';
    for (let i = 0; i < 4; i++) s += '<rect x="' + (170 + i * 22) + '" y="140" width="14" height="22" rx="4" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text class="svgt" x="204" y="190" text-anchor="middle" style="font-size:12px">Henry Tudor</text></g>';
  }
  if (n >= 2) {
    s += '<g data-seq="2/3" data-rise="8" data-ms="600">';
    for (let i = 0; i < 4; i++) s += '<rect x="' + (284 + i * 18) + '" y="88" width="12" height="20" rx="4" fill="#8a8f98" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text class="svgt" x="320" y="78" text-anchor="middle" style="font-size:12px">The Stanleys</text></g>';
  }
  return s + kCap(cap);
}

(function () {
  const wrMap = { sky: "#e6eef2", land: "#b9d489", sea: "M0 175Q100 165 200 180T400 170V210H0Z" };
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: a theme in British history that extends knowledge beyond 1066, such as the changing power of monarchs, is a statutory unit (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "WIKI-ROSES", text: "Wikipedia, Wars of the Roses (secondary): York (white rose) and Lancaster (red rose) were rival branches of the Plantagenets; the page dates the wars from 22 May 1455 to 16 June 1487; the name came into common use in the early 1800s after Walter Scott's 1829 novel, and contemporaries said civil wars; the white rose was used by Yorkists early, the red rose of Lancaster was introduced only after Henry Tudor's victory in 1485, and the Tudor rose combined the two after Henry married Elizabeth of York; Henry VI had mental illness and a breakdown in 1453; Richard, Duke of York was Lord Protector; First Battle of St Albans 22 May 1455, a Yorkist victory with fewer than 160 casualties; Towton 29 March 1461 'the largest and bloodiest ever fought on English soil'; Edward IV proclaimed in 1461, crowned 28 June 1461, ruled to 1483; Warwick the Kingmaker killed at Barnet in 1471; Richard III took the throne in 1483; the fate of Edward IV's two sons is uncertain; Stoke Field 1487 is treated as the end; causes are debated (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Wars_of_the_Roses" },
    { id: "WIKI-BOSWORTH", text: "Wikipedia, Battle of Bosworth Field (secondary): 22 August 1485 near Market Bosworth, Leicestershire; the exact site is disputed and a 2009 survey suggested a spot about 3 km south-west of Ambion Hill; estimates of about 7,500 to 12,000 for Richard, 5,000 to 8,000 for Henry and 4,000 to 6,000 for the Stanleys, who held back; Sir William Stanley's men joined Henry; Richard III was killed, the last English king to die in battle; the crown-in-a-hawthorn legend is doubted; the end of the Plantagenets and start of the Tudors; Henry promised to marry Elizabeth of York; Richard's remains were found in 2012 under a Leicester car park, DNA tests in 2013 supported the identification, and he was reburied in Leicester Cathedral in 2015 (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Battle_of_Bosworth_Field" },
    { id: "WIKI-TOWTON", text: "Wikipedia, Battle of Towton (secondary): 29 March 1461, Palm Sunday, near Towton in Yorkshire; snow began to fall as the armies lined up and wind helped the Yorkist archers; combined armies estimated at 50,000 to 65,000 (Wikipedia); the Battlefields Trust thinks neither side could muster more than about 10,000 men and calls older casualty claims of about 30,000 gross exaggerations; estimates elsewhere vary from about 34,000 to 100,000; probably the largest and bloodiest battle on English soil; Edward IV won and Henry VI fled to Scotland; Edward was proclaimed king on 4 March 1461; a mass grave found in 1996, with more than 50 skeletons excavated; casualty estimates vary widely and a 1461 newsletter claim of 28,000 dead is thought exaggerated (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Battle_of_Towton" },
    { id: "BFT-TOWTON", text: "The Battlefields Trust, Towton: contemporary estimates of some 30,000 dead were likely gross exaggerations; it seems unlikely either side could muster more than about 10,000 men; fought on Palm Sunday, 29 March 1461, with snow blowing from the south (checked 22 Dec 2026).", url: "https://www.battlefieldstrust.com/" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "his-roses", subject: "social", year: 5, strand: "Britain after 1066: the power of kings", title: "The Wars of the Roses", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "place-and-time", [
        { say: "You are in England in 1485. For about thirty years, two branches of one royal family have fought over the crown. One used a white rose, the other a red rose.", svg: wrRosesSVG("Two roses", 1), fact: "The House of York (white rose) and the House of Lancaster (red rose) were rival branches of the Plantagenet royal family.", words: [["rival", "someone you compete against"], ["dynasty", "a family that rules for many years"]] },
        { say: "The page dates the wars from 22 May 1455 to 16 June 1487. The fighting was in England. Three places matter most: St Albans, Towton and Bosworth.", svg: tpPlaces("Three battles", [["Towton", 240, 54, "r", "#c8432f"], ["Bosworth", 210, 98, "l", "#2f5fd0"], ["St Albans", 258, 132, "r", "#8a4a9e"]], wrMap), fact: "The wars ran from 22 May 1455 to 16 June 1487. The First Battle of St Albans was in 1455, Towton in 1461 and Bosworth in 1485.", words: [["battle", "a fight between armies"]] },
        { say: "People at the time did not say Wars of the Roses. They called them the civil wars, because English people fought each other.", svg: tpCards("Names", [["At the time", "The civil|wars"], ["Much later", "Wars of|the Roses"]]), predict: P("What did people at the time call them?", ["The civil wars", "The Wars of the Roses", "The Great Game"], 0, "The civil wars."), fact: "Contemporaries called them the civil wars. The name Wars of the Roses came into common use in the early 1800s.", words: [["civil war", "a war between people of one country"]] },
        { say: "Find them on the ribbon. They come after Magna Carta and the Incas, and not long before Tenochtitlan falls.", draw: function (el) { return drawRibbon(el, { from: 1200, to: 1550, ids: ["magna", "machu", "benin", "roses", "tenfall"], focus: "roses" }); }, fact: "The Wars of the Roses began in 1455, about 240 years after Magna Carta in 1215.", words: [["ribbon", "a long strip of time"]] }
      ], { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the map and the ribbon.", cases: [
        { story: "Which royal families fought, and where did they fight, in the 1400s?", slots: [
          SL("The white rose belonged to...", "York", [["Lancaster", "person-swap"], ["Windsor", "person-swap"]], "York."),
          SL("The red rose belonged to...", "Lancaster", [["York", "person-swap"], ["Tudor", "person-swap"]], "Lancaster."),
          SL("The fighting was in...", "England", [["France only", "place-swap"], ["Egypt", "place-swap"]], "England."),
          SL("It began in...", "1455", [["1066", "time-direction"], ["1666", "time-direction"]], "1455.")] },
        { story: "What were the wars called then and now?", slots: [
          SL("At the time they were called...", "the civil wars", [["the Rose Games", "word-guess"], ["the Great Feud", "word-guess"]], "The civil wars."),
          SL("A civil war is fought between...", "people of one country", [["two oceans", "word-guess"], ["only kings", "word-guess"]], "People of one country."),
          SL("The new name came into use in the...", "early 1800s", [["1100s", "time-direction"], ["1500s", "time-direction"]], "Early 1800s."),
          SL("It is called after...", "two roses", [["two castles", "word-guess"], ["two rivers", "word-guess"]], "Roses.")] }
      ] } }, [
        Q("Which house used a white rose?", "York", [["Lancaster", "person-swap"], ["Normandy", "person-swap"]], "York.", "WIKI-ROSES"),
        Q("Which house used a red rose?", "Lancaster", [["York", "person-swap"], ["Wessex", "person-swap"]], "Lancaster.", "WIKI-ROSES"),
        Q("What did people at the time call the wars?", "The civil wars", [["The Wars of the Roses", "time-direction"], ["The Tudor Wars", "time-direction"]], "The civil wars.", "WIKI-ROSES"),
        Q("When did the page date the wars from?", "22 May 1455", [["22 May 1066", "time-direction"], ["22 May 1585", "number-swap"]], "1455.", "WIKI-ROSES"),
        Q("In what country were the wars fought?", "England", [["Spain", "place-swap"], ["Egypt", "place-swap"]], "England.", "WIKI-ROSES"),
        Q("What is a civil war?", "A war between people of one country", [["A very polite war", "word-guess"], ["A war at sea only", "word-guess"]], "People of one country.", "WIKI-ROSES", true)
      ]),
      lv(2, "observe", "who-was-who", [
        { say: "Meet the Yorkists first. Richard, Duke of York led the Yorkist claim. His son became Edward IV. Later Richard III took the throne.", svg: tpCards("Yorkists", [["Richard", "Duke of York"], ["Edward IV", "King from|1461"], ["Richard III", "King from|1483"]]), fact: "Richard, Duke of York led the Yorkist claim. Edward IV was proclaimed king in 1461. Richard III took the throne in 1483.", words: [["duke", "a very high-ranking lord"]] },
        { say: "Now the Lancastrians. Henry VI was the king they backed. In 1485 Henry Tudor led the Lancastrian side at Bosworth.", svg: tpCards("Lancastrians", [["Henry VI", "The king"], ["Henry Tudor", "Led them|at Bosworth"]]), predict: P("Which king did the Lancastrians back?", ["Henry VI", "Edward IV", "Richard III"], 0, "Henry VI."), fact: "Henry VI was the Lancastrian king. Henry Tudor led the Lancastrian side at Bosworth in 1485.", words: [["Lancastrian", "belonging to the House of Lancaster"]] },
        { say: "Henry VI was unwell. He had a breakdown in 1453. He recovered in 1455 but lost power again.", svg: tpChain(["1453: breakdown", "1455: recovers", "Loses power again"]), fact: "Henry VI had periods of mental illness and a breakdown in 1453. He recovered in 1455 but lost power again.", words: [["recover", "to get better"]] },
        { say: "Richard of York became Lord Protector, someone who rules for a king who cannot.", svg: tpCards("Lord Protector", [["Who", "Richard,|Duke of York"], ["Job", "Rule when the|king cannot"]]), fact: "Richard, Duke of York was named Lord Protector.", words: [["protector", "someone who guards and rules for another"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "York or Lancaster?", hint: "Roses and kings. White for York, red for Lancaster.",
        bins: [{ id: "york", label: "York, white rose" }, { id: "lanc", label: "Lancaster, red rose" }],
        items: [{ id: "rich", label: "Richard, Duke of York", icon: "pen", bin: "york" }, { id: "ed", label: "Edward IV", icon: "ruler", bin: "york" }, { id: "r3", label: "Richard III", icon: "paper", bin: "york" }, { id: "h6", label: "Henry VI", icon: "paper", bin: "lanc" }, { id: "ht", label: "Henry Tudor", icon: "pen", bin: "lanc" }, { id: "red", label: "The red rose", icon: "beads", bin: "lanc" }] }, SORTCFG) }, [
        Q("Who was named Lord Protector?", "Richard, Duke of York", [["Henry Tudor", "person-swap"], ["Edward IV", "person-swap"]], "Richard of York.", "WIKI-ROSES"),
        Q("Who led the Lancastrian side at Bosworth?", "Henry Tudor", [["Richard III", "person-swap"], ["Edward IV", "person-swap"]], "Henry Tudor.", "WIKI-BOSWORTH"),
        Q("In which year did Henry VI have a breakdown?", "1453", [["1353", "number-swap"], ["1853", "number-swap"]], "1453.", "WIKI-ROSES"),
        Q("Which king took the throne in 1483?", "Richard III", [["Edward IV", "person-swap"], ["Henry VI", "person-swap"]], "Richard III.", "WIKI-ROSES"),
        Q("What is a Lord Protector's job?", "To rule when the king cannot", [["To guard the roses", "word-guess"], ["To lead the choir", "word-guess"]], "Rule when the king cannot.", "WIKI-ROSES"),
        Q("What is a duke?", "A very high-ranking lord", [["A kind of boat", "word-guess"], ["A court jester", "word-guess"]], "A high-ranking lord.", "WIKI-ROSES", true)
      ]),
      lv(3, "infer", "why-war", [
        { say: "Why did the fighting start? Historians still argue about the causes. One part of the story is a king who could not rule well.", svg: tpChain(["Henry VI is ill", "Who rules?"]), fact: "The causes are debated by historians. Henry VI's illness is one important part.", words: [["cause", "what makes something happen"]] },
        { say: "When the king was ill, powerful lords competed for power. Richard of York became Lord Protector.", svg: tpChain(["King is ill", "Lords compete", "York is Protector"]), predict: P("What happens when the king cannot rule?", ["Lords compete for power", "Nothing changes", "The Thames dries up"], 0, "Lords compete for power."), fact: "When Henry VI was ill, Richard, Duke of York became Lord Protector.", words: [["compete", "to try to win against others"]] },
        { say: "In 1455 the king recovered, and the lords no longer trusted each other. The First Battle of St Albans came on 22 May 1455.", svg: tpChain(["1455: king recovers", "Mistrust", "22 May: St Albans"]), fact: "The First Battle of St Albans was on 22 May 1455. It was a Yorkist victory with fewer than 160 casualties and Henry VI was captured.", words: [["mistrust", "not believing someone"]] },
        { say: "That battle was small. Fewer than 160 people were lost, but the quarrel now had blood in it, and it would last for many more years.", svg: tpBars("St Albans casualties", [["Fewer than", 160, "#c8432f"]], 200, ""), fact: "At St Albans on 22 May 1455 there were fewer than 160 casualties.", words: [["casualty", "someone killed or wounded"]] }
      ], { engine: "predict", cfg: { title: "How it started", beats: [
        { say: "The king falls ill.", svg: tpChain(["1453", "?"]), reveal: tpChain(["1453", "Henry VI's breakdown"]), predict: P("What happened to Henry VI in 1453?", ["A breakdown", "A coronation", "A shipwreck"], 0, "A breakdown.") },
        { say: "Someone must rule.", svg: tpChain(["No ruler", "?"]), reveal: tpChain(["No ruler", "A Lord Protector", "Richard of York"]), predict: P("Who became Lord Protector?", ["Richard, Duke of York", "Henry Tudor", "Edward IV"], 0, "Richard of York.") },
        { say: "Then the fighting begins.", svg: tpChain(["1455", "?"]), reveal: tpChain(["1455", "St Albans", "A Yorkist win"]), predict: P("Who won at St Albans?", ["The Yorkists", "The Lancastrians", "Nobody"], 0, "The Yorkists.") }
      ] } }, [
        Q("Why is the cause of the wars hard to state?", "Historians still debate the causes", [["Everyone agrees on one cause", "overclaim"], ["No one ever wrote about them", "overclaim"]], "Debated.", "WIKI-ROSES"),
        Q("Which king was ill?", "Henry VI", [["Edward IV", "person-swap"], ["Richard III", "person-swap"]], "Henry VI.", "WIKI-ROSES"),
        Q("When was the First Battle of St Albans?", "22 May 1455", [["22 May 1066", "time-direction"], ["22 May 1585", "number-swap"]], "22 May 1455.", "WIKI-ROSES"),
        Q("Who won the First Battle of St Albans?", "The Yorkists", [["The Lancastrians", "person-swap"], ["The Vikings", "person-swap"]], "The Yorkists.", "WIKI-ROSES"),
        Q("How many casualties were there at St Albans?", "Fewer than 160", [["More than 160,000", "number-swap"], ["Exactly 16", "number-swap"]], "Fewer than 160.", "WIKI-ROSES"),
        Q("What is a casualty?", "Someone killed or wounded", [["A kind of sword", "word-guess"], ["A flag", "word-guess"]], "Killed or wounded.", "WIKI-ROSES", true)
      ]),
      lv(4, "evidence", "roses-evidence", [
        { say: "Here is a surprise. The name Wars of the Roses is later. Walter Scott's 1829 novel helped to make it common.", svg: tpStrip("Years AD", 1450, 1830, [["The wars", 1455, 1487, "#c8432f"], ["The name used", 1829, 1830, "#8a4a9e"]], [["1455", 1455], ["1829", 1829]]), fact: "The name came into common use in the early 1800s, after Walter Scott's 1829 novel Anne of Geierstein.", words: [["novel", "a long made-up story"]] },
        { say: "The roses are not simple either. The Yorkists used the white rose early on. The red rose of Lancaster came in only after Henry Tudor's victory in 1485.", svg: wrRosesSVG("White early, red later", 1), predict: P("When did the red rose become Lancaster's badge?", ["After the 1485 victory", "In 1066", "In 1215"], 0, "After 1485."), fact: "The white rose was used by Yorkists from early on. The red rose of Lancaster was introduced only after Henry Tudor's victory in 1485.", words: [["badge", "a sign worn to show who you support"]] },
        { say: "How do we know about the wars then? From royal records, letters and chronicles. But sources can differ, so historians compare them.", svg: tpCards("Sources", [["Records", "Royal papers"], ["Chronicles", "Written by|people then"]]), fact: "Historians compare sources about the wars, because chronicles can be biased or exaggerated.", words: [["bias", "a leaning to one side"]] },
        { say: "Even some famous stories are uncertain. How Henry VI died is only widely suspected. What happened to Edward IV's two sons is also uncertain.", svg: tpCards("Uncertain", [["Henry VI", "His death is|widely suspected"], ["The two princes", "Fate not|certain"]]), fact: "The page says Henry VI's death and the fate of Edward IV's two sons are uncertain.", words: [["suspect", "to think something without proof"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Ben says: People in 1460 called them the Wars of the Roses.", "Is Ben right?", "No, that name came into common use in the early 1800s", [["Yes, they always did", "overclaim"], ["Yes, King John named them", "person-swap"]], "A later name.", "WIKI-ROSES"),
        CL("Amara says: Lancaster always used the red rose, from the first battle.", "Is Amara right?", "No, the red rose was introduced only after Bosworth in 1485", [["Yes, from 1066", "time-direction"], ["Yes, and York used it too", "false-certainty"]], "Introduced later.", "WIKI-ROSES"),
        CL("Kai says: We know for certain how Henry VI died.", "Is Kai right?", "No, his death is only widely suspected", [["Yes, in battle", "false-certainty"], ["Yes, of old age", "false-certainty"]], "Uncertain.", "WIKI-ROSES")
      ] } }, [
        Q("Which writer's 1829 novel helped popularise the name?", "Walter Scott", [["Chaucer", "person-swap"], ["Charles Dickens", "person-swap"]], "Walter Scott.", "WIKI-ROSES"),
        Q("Which rose did the Yorkists use early on?", "The white rose", [["The red rose", "false-certainty"], ["The Tudor rose", "false-certainty"]], "White.", "WIKI-ROSES"),
        Q("When was the red rose of Lancaster introduced?", "After Henry Tudor's 1485 victory", [["Before 1066", "time-direction"], ["In 1829", "time-direction"]], "After 1485.", "WIKI-ROSES"),
        Q("What did people at the time call the wars?", "The civil wars", [["The Rose Cup", "word-guess"], ["The Tudor Games", "word-guess"]], "The civil wars.", "WIKI-ROSES"),
        Q("Is the fate of Edward IV's two sons certain?", "No, it is uncertain", [["Yes, fully proved", "false-certainty"], ["Yes, in 1066", "false-certainty"]], "Uncertain.", "WIKI-ROSES"),
        Q("What is a badge?", "A sign worn to show who you support", [["A kind of hat", "word-guess"], ["A castle gate", "word-guess"]], "A sign of support.", "WIKI-ROSES", true)
      ]),
      lv(5, "explain", "the-kings-in-order", [
        { say: "Follow the crown. Henry VI was king, then lost power. Edward IV was proclaimed in 1461 and crowned in June.", svg: tpChain(["Henry VI", "1461: Edward IV", "June: crowned"]), fact: "Edward IV was proclaimed king in 1461 and crowned in June 1461. He ruled until his death in 1483.", words: [["proclaim", "to announce officially"]] },
        { say: "Warwick the Kingmaker helped to put Edward on the throne. Later he rebelled, and he was killed at Barnet in 1471.", svg: tpChain(["Warwick helps Edward", "Warwick rebels", "1471: Barnet"]), fact: "Richard Neville, Earl of Warwick, helped put Edward on the throne, then rebelled and was killed at Barnet in 1471.", words: [["kingmaker", "someone with the power to make kings"]] },
        { say: "Edward died in 1483. Richard III took the throne. Edward's two sons disappeared from view, and the page says their fate is uncertain.", svg: tpChain(["1483: Edward IV dies", "Richard III king", "Two princes: fate unclear"]), predict: P("Who took the throne in 1483?", ["Richard III", "Henry Tudor", "Henry VI"], 0, "Richard III."), fact: "Richard III took the throne in 1483, after Edward IV's death. The fate of Edward's two sons is uncertain.", words: [["throne", "a king's seat"]] },
        { say: "In 1485 Henry Tudor beat Richard at Bosworth and became Henry VII. He joined the two roses by marrying Elizabeth of York.", svg: tpChain(["1485: Bosworth", "Henry VII", "Weds Elizabeth of York"]), fact: "Henry Tudor became Henry VII and married Elizabeth of York, Edward IV's eldest daughter.", words: [["marry", "to become husband or wife"]] }
      ], { engine: "explain", cfg: { title: "The kings in order", hint: "Follow the dates.", cases: [
        { story: "Who held the crown during the Roses wars, in order?", slots: [
          SL("The Lancastrian king at first was...", "Henry VI", [["Edward III", "person-swap"], ["Richard I", "person-swap"]], "Henry VI."),
          SL("In 1461 the new king was...", "Edward IV", [["Richard III", "person-swap"], ["Henry VII", "person-swap"]], "Edward IV."),
          SL("In 1483 the king became...", "Richard III", [["Henry VI", "person-swap"], ["King John", "person-swap"]], "Richard III."),
          SL("In 1485 the winner was...", "Henry Tudor", [["Warwick", "person-swap"], ["Richard of York", "person-swap"]], "Henry Tudor.")] },
        { story: "What happened to Warwick the Kingmaker and the roses?", slots: [
          SL("Warwick helped put on the throne...", "Edward IV", [["Henry Tudor", "person-swap"], ["King John", "person-swap"]], "Edward IV."),
          SL("Later he...", "rebelled", [["became a monk", "false-certainty"], ["sailed away", "false-certainty"]], "Rebelled."),
          SL("He was killed at...", "Barnet in 1471", [["Hastings in 1066", "time-direction"], ["Runnymede in 1215", "time-direction"]], "Barnet 1471."),
          SL("Henry joined the roses by marrying...", "Elizabeth of York", [["Queen Victoria", "person-swap"], ["Queen Matilda", "person-swap"]], "Elizabeth of York.")] }
      ] } }, [
        Q("In which month was Edward IV crowned in 1461?", "June", [["March", "number-swap"], ["December", "number-swap"]], "June 1461.", "WIKI-ROSES"),
        Q("Where was Warwick killed in 1471?", "At Barnet", [["At Bosworth", "place-swap"], ["At Dover", "place-swap"]], "Barnet.", "WIKI-ROSES"),
        Q("Who took the throne in 1483?", "Richard III", [["Henry VII", "person-swap"], ["Edward V", "person-swap"]], "Richard III.", "WIKI-ROSES"),
        Q("Whom did Henry Tudor marry?", "Elizabeth of York", [["Elizabeth of Lancaster", "person-swap"], ["Marie of Wales", "person-swap"]], "Elizabeth of York.", "WIKI-ROSES"),
        Q("What did Henry Tudor become?", "Henry VII", [["Henry VI", "person-swap"], ["Henry VIII", "person-swap"]], "Henry VII.", "WIKI-ROSES"),
        Q("What is a kingmaker?", "Someone with the power to make kings", [["A royal cook", "word-guess"], ["A castle builder", "word-guess"]], "Power to make kings.", "WIKI-ROSES", true)
      ]),
      lv(6, "compare", "armies", [
        { say: "Compare Bosworth armies. Richard III had an estimated 7,500 to 12,000 men. Henry Tudor had 5,000 to 8,000. These are estimates only.", svg: tpBars("Estimates, top of range", [["Richard III", 12000, "#2f5fd0"], ["Henry Tudor", 8000, "#c8432f"]], 13000, ""), fact: "Estimates of Richard's army at Bosworth are about 7,500 to 12,000 men and Henry's about 5,000 to 8,000.", words: [["estimate", "a careful guess"]] },
        { say: "The Stanley family had another 4,000 to 6,000 men. They held back until the fighting turned.", svg: tpBars("Estimates, top of range", [["Richard III", 12000, "#2f5fd0"], ["Henry Tudor", 8000, "#c8432f"], ["The Stanleys", 6000, "#8a8f98"]], 13000, ""), predict: P("What did the Stanleys do at first?", ["Held back", "Charged at once", "Went home"], 0, "They held back."), fact: "The Stanleys brought 4,000 to 6,000 men and held back until the fighting turned.", words: [["hold back", "to wait and not join in"]] },
        { say: "Towton is hard to count. Old chronicles claimed hundreds of thousands. The Battlefields Trust thinks neither side had more than about 10,000 men.", svg: tpBars("Battlefields Trust, top guess", [["Each side at Towton, at most", 10000, "#8a4a9e"]], 12000, ""), fact: "Estimates for Towton vary hugely. The Battlefields Trust thinks neither side could muster more than about 10,000 men. Older claims were far larger.", words: [["exaggerate", "to make something sound bigger than it was"]] },
        { say: "Compare dates. St Albans was in 1455, Towton in 1461 and Bosworth in 1485.", svg: tpStrip("Years AD", 1450, 1490, [["Wars", 1455, 1487, "#c8432f"]], [["1455", 1455], ["1461", 1461], ["1485", 1485]]), fact: "St Albans was on 22 May 1455, Towton on 29 March 1461 and Bosworth on 22 August 1485.", words: [["compare", "to look for what is the same or different"]] }
      ], { engine: "explain", cfg: { title: "Compare the battles", hint: "Use the bars and the strip.", cases: [
        { story: "How do the armies at Bosworth and Towton compare?", slots: [
          SL("Richard III's army at Bosworth was about...", "7,500 to 12,000", [["750 to 1,200", "number-swap"], ["75,000 to 120,000", "number-swap"]], "7,500 to 12,000."),
          SL("Henry Tudor's army was about...", "5,000 to 8,000", [["500 to 800", "number-swap"], ["50,000 to 80,000", "number-swap"]], "5,000 to 8,000."),
          SL("The Battlefields Trust thinks each side at Towton had at most about...", "10,000", [["1,000", "number-swap"], ["100,000", "number-swap"]], "About 10,000."),
          SL("So Towton's armies were...", "far bigger than Bosworth's", [["much smaller", "false-certainty"], ["exactly the same", "false-certainty"]], "Far bigger.")] },
        { story: "What order and dates did the three big battles come in?", slots: [
          SL("First came...", "St Albans in 1455", [["Bosworth in 1485", "time-direction"], ["Towton in 1461", "time-direction"]], "St Albans."),
          SL("Then came...", "Towton in 1461", [["Bosworth in 1485", "time-direction"], ["Hastings in 1066", "time-direction"]], "Towton."),
          SL("Last came...", "Bosworth in 1485", [["St Albans in 1455", "time-direction"], ["Runnymede in 1215", "time-direction"]], "Bosworth."),
          SL("The gap from Towton to Bosworth was...", "24 years", [["240 years", "number-swap"], ["2 years", "number-swap"]], "24 years.")] }
      ] } }, [
        Q("Roughly how large was Richard III's army at Bosworth, at most?", "About 12,000", [["About 1,200", "number-swap"], ["About 120,000", "number-swap"]], "About 12,000.", "WIKI-BOSWORTH"),
        Q("Roughly how large was Henry's army at most?", "About 8,000", [["About 800", "number-swap"], ["About 80,000", "number-swap"]], "About 8,000.", "WIKI-BOSWORTH"),
        Q("How many men were estimated in the Stanleys' force?", "4,000 to 6,000", [["400 to 600", "number-swap"], ["40,000 to 60,000", "number-swap"]], "4,000 to 6,000.", "WIKI-BOSWORTH"),
        Q("What top figure does the Battlefields Trust give for each side at Towton?", "About 10,000", [["About 1,000", "number-swap"], ["About 100,000", "number-swap"]], "About 10,000.", "BFT-TOWTON"),
        Q("Which battle came first?", "St Albans", [["Bosworth", "time-direction"], ["Towton", "time-direction"]], "St Albans, 1455.", "WIKI-ROSES"),
        Q("What is an estimate?", "A careful guess", [["A sure fact", "word-guess"], ["A kind of battle", "word-guess"]], "A careful guess.", "WIKI-BOSWORTH", true)
      ]),
      lv(7, "calculate", "sums", [
        { say: "How long did the wars last? From 1455 to 1487 is 32 years.", svg: tpBars("Years", [["1455 to 1487", 32, "#c8432f"]], 40, ""), predict: P("What is 1487 minus 1455?", ["32", "42", "22"], 0, "32."), fact: "The page dates the wars from 22 May 1455 to 16 June 1487.", words: [["subtract", "to take one number from another"]] },
        { say: "How long was Edward IV king? From 1461 to 1483 is 22 years.", svg: tpBars("Years", [["1461 to 1483", 22, "#2f5fd0"]], 30, ""), predict: P("What is 1483 minus 1461?", ["22", "32", "12"], 0, "22."), fact: "Edward IV was crowned in 1461 and ruled until his death in 1483.", words: [["reign", "the time a king or queen rules"]] },
        { say: "How many years between Towton and Bosworth? 1485 minus 1461 is 24.", svg: tpBars("Years", [["1461 to 1485", 24, "#8a4a9e"]], 30, ""), predict: P("What is 1485 minus 1461?", ["24", "34", "14"], 0, "24."), fact: "Towton was in 1461 and Bosworth in 1485.", words: [["gap", "the space between two things"]] },
        { say: "How long ago was Bosworth? 2026 minus 1485 is 541 years.", svg: tpBars("Years ago", [["1485", 541, "#17856b"]], 600, ""), predict: P("What is 2026 minus 1485?", ["541", "641", "531"], 0, "541."), fact: "Bosworth was on 22 August 1485.", words: [["ago", "in the past"]] },
        { say: "Richard III was reburied in 2015. That is 530 years after Bosworth, because 2015 minus 1485 is 530. His remains were found in 2012.", svg: tpBars("Years", [["1485 to 2015", 530, "#8a8f98"]], 600, ""), fact: "Richard III's remains were found in 2012 under a Leicester car park. He was reburied in Leicester Cathedral in 2015.", words: [["reburied", "buried again"]] }
      ], { engine: "predict", cfg: { title: "Rose sums", beats: [
        { say: "The wars began in 1455.", svg: tpBars("Year", [["1455", 1455, "#8a8f98"]], 2100, ""), reveal: tpBars("Years ago", [["Years ago", 571, "#17856b"]], 2100, ""), predict: P("How many years ago?", ["571", "671", "471"], 0, "2026 minus 1455.") },
        { say: "Bosworth was in 1485.", svg: tpChain(["1485", "to now", "?"]), reveal: tpChain(["1485", "to now", "541 years"]), predict: P("How many years ago?", ["541", "641", "441"], 0, "2026 minus 1485.") },
        { say: "Towton was in 1461 and Bosworth in 1485.", svg: tpStrip("Years AD", 1455, 1490, [["Gap", 1461, 1485, "#8a4a9e"]], [["1461", 1461], ["1485", 1485]]), reveal: tpBars("Years", [["Gap", 24, "#8a4a9e"]], 30, ""), predict: P("What is the gap?", ["24 years", "34 years", "14 years"], 0, "1485 minus 1461.") }
      ] } }, [
        Q("What is 1487 minus 1455?", "32", [["42", "calc-slip"], ["22", "calc-slip"]], "32.", "WIKI-ROSES"),
        Q("What is 1483 minus 1461?", "22", [["32", "calc-slip"], ["12", "calc-slip"]], "22.", "WIKI-ROSES"),
        Q("What is 1485 minus 1461?", "24", [["34", "calc-slip"], ["14", "calc-slip"]], "24.", "WIKI-ROSES"),
        Q("What is 2026 minus 1485?", "541", [["641", "calc-slip"], ["531", "calc-slip"]], "541.", "WIKI-BOSWORTH"),
        Q("What is 2015 minus 1485?", "530", [["630", "calc-slip"], ["520", "calc-slip"]], "530.", "WIKI-BOSWORTH"),
        Q("What is 1485 minus 1455?", "30", [["40", "calc-slip"], ["20", "calc-slip"]], "30.", "WIKI-ROSES", true)
      ]),
      lv(8, "interpret", "towton", [
        { say: "Towton was fought on 29 March 1461, which was Palm Sunday, near the village of Towton in Yorkshire.", svg: tpPlaces("Towton", [["Towton, Yorkshire", 230, 56, "r", "#c8432f"], ["London", 250, 140, "r", "#2f5fd0"]], wrMap), fact: "The Battle of Towton was on 29 March 1461, which was Palm Sunday, near Towton in Yorkshire.", words: [["Palm Sunday", "the Sunday before Easter"]] },
        { say: "Snow began to fall as the armies lined up, and strong winds blew. The wind helped the Yorkist archers shoot farther.", svg: tpChain(["Snow falls", "Strong wind", "Arrows fly farther"]), predict: P("Who did the wind help?", ["The Yorkist archers", "The Lancastrian archers", "No one"], 0, "The Yorkist archers."), fact: "Snow fell as the armies lined up and strong winds helped the Yorkist archers shoot farther.", words: [["archer", "a soldier who shoots a bow"]] },
        { say: "The Yorkists, led by Edward IV, won. Henry VI fled to Scotland. The page calls it probably the largest and bloodiest battle on English soil.", svg: tpCards("Outcome", [["Winner", "Edward IV|and York"], ["Henry VI", "Fled to|Scotland"]]), fact: "Edward IV's Yorkists won at Towton and Henry VI fled to Scotland. It was probably the largest and bloodiest battle on English soil.", words: [["bloodiest", "with the most deaths"]] },
        { say: "In 1996 workmen found a mass grave there. Archaeologists have since studied more than 50 skeletons, which gives real evidence about the battle.", svg: tpBars("Skeletons studied", [["More than", 50, "#17856b"]], 60, ""), fact: "A mass grave found in 1996 at Towton has yielded more than 50 skeletons that archaeologists have excavated.", words: [["archaeologist", "someone who studies the past by digging"]] },
        { say: "Numbers of the dead vary a lot. A 1461 newsletter said 28,000, but historians think that too high.", svg: tpBars("A claim in 1461", [["28,000 claimed", 28000, "#c8432f"]], 30000, ""), fact: "Casualty estimates for Towton vary widely. A 1461 newsletter claimed 28,000 dead, which historians think exaggerated.", words: [["newsletter", "a letter of news sent to many people"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Strong evidence or not?", hint: "Digs and dates are firm. Big round numbers in old letters are not.",
        bins: [{ id: "strong", label: "Strong evidence" }, { id: "weak", label: "Exaggerated or unsure" }],
        items: [{ id: "grave", label: "A mass grave found in 1996", icon: "ruler", bin: "strong" }, { id: "skel", label: "More than 50 skeletons excavated", icon: "ruler", bin: "strong" }, { id: "date", label: "The battle was on 29 March 1461", icon: "paper", bin: "strong" }, { id: "num", label: "Chronicles saying hundreds of thousands fought", icon: "pen", bin: "weak" }, { id: "news", label: "A newsletter claiming 28,000 dead", icon: "pen", bin: "weak" }, { id: "exact", label: "Everyone agrees exactly how many died", icon: "beads", bin: "weak" }] }, SORTCFG) }, [
        Q("On what day of the church year was Towton fought?", "Palm Sunday", [["Christmas Day", "word-guess"], ["New Year", "word-guess"]], "Palm Sunday.", "WIKI-TOWTON"),
        Q("What fell as the armies lined up?", "Snow", [["Hot sand", "material-guess"], ["Golden leaves", "material-guess"]], "Snow.", "WIKI-TOWTON"),
        Q("Where did Henry VI flee after Towton?", "To Scotland", [["To France", "place-swap"], ["To Egypt", "place-swap"]], "Scotland.", "WIKI-TOWTON"),
        Q("When was the Towton mass grave found?", "1996", [["1196", "number-swap"], ["1966", "number-swap"]], "1996.", "WIKI-TOWTON"),
        Q("What is the 28,000 claim thought to be?", "Exaggerated", [["Proved exact", "false-certainty"], ["Too small", "false-certainty"]], "Exaggerated.", "WIKI-TOWTON"),
        Q("What does an archaeologist do?", "Studies the past by digging", [["Builds castles", "word-guess"], ["Draws maps of the sea", "word-guess"]], "Studies the past by digging.", "WIKI-TOWTON", true)
      ]),
      lv(9, "distinguish", "claims", [
        { say: "Claim: the Lancastrians always used a red rose. The page says the red rose was introduced only after Henry Tudor's victory in 1485.", svg: wrRosesSVG("Roses", 1), fact: "The red rose of Lancaster was introduced only after Henry Tudor's victory in 1485, so it probably was not Lancaster's main badge during the fighting.", words: [["introduce", "to bring in for the first time"]] },
        { say: "Claim: Richard's crown was found in a hawthorn bush at Bosworth and given to Henry. This legend says exactly that. Historians doubt it, since no early sources record it.", svg: tpCards("A legend", [["The story", "Crown in a|hawthorn bush"], ["Historians", "No early|sources"]]), predict: P("What do historians say about the hawthorn crown story?", ["They doubt it", "They proved it", "They invented it in 1066"], 0, "They doubt it."), fact: "A legend says a crown was found in a hawthorn bush and given to Henry. Historians doubt it, as no early sources record it.", words: [["legend", "an old story that may not be true"]] },
        { say: "Claim: the battlefield at Bosworth is certainly Ambion Hill. In fact the exact site is disputed. A 2009 survey suggested a spot about 3 kilometres south-west of Ambion Hill.", svg: tpChain(["Old idea: Ambion Hill", "2009 survey", "A different spot?"]), fact: "The exact Bosworth site is disputed. A 2009 survey suggested a spot about 3 km south-west of Ambion Hill.", words: [["survey", "a careful study of an area"]] },
        { say: "Claim: Towton was the biggest battle ever fought in England. The page says it was probably the largest and bloodiest, which is a judgment, not a certainty.", svg: tpCards("Careful wording", [["Probably", "A judgment"], ["Certainly", "A fact"]]), fact: "The page says Towton was probably the largest and bloodiest battle on English soil. The word probably shows this is a judgment.", words: [["probably", "most likely, but not certain"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Dev says: The red rose was Lancaster's badge all through the wars.", "Is Dev right?", "No, it was introduced only after Henry Tudor's victory in 1485", [["Yes, from 1455 exactly", "overclaim"], ["Yes, and York used red too", "false-certainty"]], "Introduced later.", "WIKI-ROSES"),
        CL("Lucy says: The crown in a hawthorn bush at Bosworth is proven fact.", "Is Lucy right?", "No, historians doubt it and no early sources record it", [["Yes, early records prove it", "overclaim"], ["Yes, it is in a museum", "false-certainty"]], "A legend.", "WIKI-BOSWORTH"),
        CL("Omar says: Everyone is sure where the Battle of Bosworth took place.", "Is Omar right?", "No, the exact site is disputed", [["Yes, at Ambion Hill without doubt", "overclaim"], ["Yes, in a car park", "false-certainty"]], "Disputed.", "WIKI-BOSWORTH")
      ] } }, [
        Q("When was the red rose of Lancaster introduced?", "After Henry Tudor's 1485 victory", [["In 1215", "time-direction"], ["In 1829", "time-direction"]], "After 1485.", "WIKI-ROSES"),
        Q("Do historians accept the hawthorn crown story?", "No, they doubt it", [["Yes, fully", "overclaim"], ["Yes, it was in a diary", "false-certainty"]], "They doubt it.", "WIKI-BOSWORTH"),
        Q("How far from Ambion Hill did the 2009 survey suggest the site was?", "About 3 km south-west", [["About 300 km north", "number-swap"], ["About 30 m east", "number-swap"]], "About 3 km.", "WIKI-BOSWORTH"),
        Q("What does the word probably tell us about Towton being the biggest?", "It is a judgment, not a certainty", [["It is proved beyond doubt", "overclaim"], ["It is false", "overclaim"]], "A judgment.", "WIKI-TOWTON"),
        Q("Is the exact site of Bosworth settled?", "No, it is disputed", [["Yes, it is settled", "false-certainty"], ["Yes, in Wales", "false-certainty"]], "Disputed.", "WIKI-BOSWORTH"),
        Q("What is a legend?", "An old story that may not be true", [["A record in a court", "word-guess"], ["A kind of map", "word-guess"]], "May not be true.", "WIKI-BOSWORTH", true)
      ]),
      lv(10, "imagine", "bosworth-day", [
        { say: "Imagine the morning of 22 August 1485, near Market Bosworth in Leicestershire. Two armies face each other. Richard III leads one. Henry Tudor leads the other.", svg: wrFieldSVG("Bosworth", 1), fact: "Bosworth was fought on 22 August 1485 near Market Bosworth, Leicestershire. Richard III led the Yorkist side and Henry Tudor the Lancastrian side.", words: [["leader", "the person who leads others"]] },
        { say: "A third force watches from the side. Lord Stanley and his brother Sir William have thousands of men, and they have not yet chosen.", svg: wrFieldSVG("The Stanleys wait", 2), predict: P("What do the Stanleys do first?", ["Hold back and watch", "Attack Henry", "Go home"], 0, "They hold back."), fact: "Lord Stanley and his brother Sir William held back with 4,000 to 6,000 men until the fighting turned.", words: [["choose", "to pick one thing"]] },
        { say: "Then Sir William Stanley's men join Henry's side. That helps defeat Richard's army.", svg: tpChain(["Stanleys wait", "Sir William joins Henry", "Richard's army beaten"]), fact: "Sir William Stanley's men joined Henry's side and helped defeat Richard's forces.", words: [["join", "to become part of a group"]] },
        { say: "Richard III was killed. He was the last English king to die in battle. Henry Tudor became king, the first of the Tudors.", svg: tpChain(["Richard III killed", "Last king to die in battle", "Henry VII, first Tudor"]), predict: P("Who won at Bosworth?", ["Henry Tudor", "Richard III", "Edward IV"], 0, "Henry Tudor."), fact: "Richard III was killed at Bosworth, the last English king to die in battle. Historians see it as the end of the Plantagenets and the start of the Tudors.", words: [["Tudor", "the royal family that began with Henry VII"]] }
      ], { engine: "explain", cfg: { title: "A day at Bosworth", hint: "Think about who waited and who moved.", cases: [
        { story: "How did the day of 22 August 1485 go?", slots: [
          SL("Richard III led...", "the Yorkist side", [["the Lancastrian side", "person-swap"], ["the Norman side", "person-swap"]], "The Yorkist side."),
          SL("Henry Tudor led...", "the Lancastrian side", [["the Yorkist side", "person-swap"], ["the Viking side", "person-swap"]], "The Lancastrian side."),
          SL("The Stanleys first...", "held back", [["fought for York", "false-certainty"], ["left England", "false-certainty"]], "Held back."),
          SL("The result was that Henry...", "won", [["lost", "false-certainty"], ["gave up the throne", "false-certainty"]], "Won.")] },
        { story: "What did the Stanley brothers do at Bosworth?", slots: [
          SL("Lord Stanley had...", "a large force of men", [["no soldiers at all", "false-certainty"], ["only one sword", "false-certainty"]], "A large force."),
          SL("His brother was...", "Sir William Stanley", [["William Marshal", "person-swap"], ["William the Conqueror", "person-swap"]], "Sir William."),
          SL("Sir William's men joined...", "Henry's side", [["Richard's side", "person-swap"], ["Warwick's side", "person-swap"]], "Henry's side."),
          SL("This helped...", "defeat Richard's forces", [["end the Tudors", "false-certainty"], ["crown Henry VI", "false-certainty"]], "Defeat Richard.")] }
      ] } }, [
        Q("When was the Battle of Bosworth?", "22 August 1485", [["22 August 1066", "time-direction"], ["22 August 1845", "number-swap"]], "22 August 1485.", "WIKI-BOSWORTH"),
        Q("In which county is Market Bosworth?", "Leicestershire", [["Kent", "place-swap"], ["Cornwall", "place-swap"]], "Leicestershire.", "WIKI-BOSWORTH"),
        Q("Who led the Lancastrian side?", "Henry Tudor", [["Richard III", "person-swap"], ["Henry VI", "person-swap"]], "Henry Tudor.", "WIKI-BOSWORTH"),
        Q("Which family held back before joining Henry?", "The Stanleys", [["The Nevilles", "person-swap"], ["The Normans", "person-swap"]], "The Stanleys.", "WIKI-BOSWORTH"),
        Q("What was special about Richard III's end?", "He was the last English king to die in battle", [["He was the first Tudor king", "false-certainty"], ["He lived to be 100", "false-certainty"]], "Last king to die in battle.", "WIKI-BOSWORTH"),
        Q("What is a Tudor?", "A member of the royal family that began with Henry VII", [["A kind of rose only", "word-guess"], ["A battle site", "word-guess"]], "The royal family from Henry VII.", "WIKI-BOSWORTH", true)
      ]),
      lv(11, "connect", "after-bosworth", [
        { say: "Join it up. Henry Tudor won in 1485 and became Henry VII. He promised to marry Elizabeth of York.", svg: tpChain(["1485: Henry wins", "Promises to marry", "Elizabeth of York"]), fact: "Henry promised to marry Elizabeth of York, which joined the Lancaster and York families. The wedding waited until Henry was crowned.", words: [["promise", "to say you will do something"]] },
        { say: "The roses join. The Tudor rose combines the white and the red, to show the two houses were now one.", svg: wrRosesSVG("The Tudor rose", 2), predict: P("What is the Tudor rose?", ["A mix of the white and red roses", "A blue flower", "A castle gate"], 0, "A mix of white and red."), fact: "The Tudor rose combined the two roses after Henry married Elizabeth of York.", words: [["combine", "to join together"]] },
        { say: "One more fight came. At Stoke Field in 1487 Henry VII defeated the remaining Yorkist opposition. The page treats this as the end of the wars.", svg: tpChain(["1485: Bosworth", "1487: Stoke Field", "Wars end"]), fact: "Henry VII defeated the remaining Yorkist opposition at Stoke Field in 1487, which the page treats as the end of the wars.", words: [["opposition", "people who work against you"]] },
        { say: "The story has a modern chapter too. In 2012 Richard III's remains were found under a car park in Leicester. DNA tests in 2013 supported the identification, and he was reburied in Leicester Cathedral in 2015.", svg: tpChain(["2012: found", "2013: DNA tests", "2015: reburied"]), predict: P("Where were Richard III's remains found?", ["Under a car park in Leicester", "At Windsor Castle", "In the Tower"], 0, "Under a car park in Leicester."), fact: "Richard III's remains were found in 2012 under a Leicester car park. DNA tests in 2013 supported the identification and he was reburied in 2015.", words: [["DNA", "the code in a body that is passed on from parents"]] }
      ], { engine: "predict", cfg: { title: "After the battle", beats: [
        { say: "The winner needs to unite the families.", svg: tpChain(["Henry VII", "?"]), reveal: tpChain(["Henry VII", "Marries Elizabeth of York"]), predict: P("Whom does Henry marry?", ["Elizabeth of York", "Elizabeth of Lancaster", "Queen Matilda"], 0, "Elizabeth of York.") },
        { say: "A new badge is made.", svg: tpChain(["Two roses", "?"]), reveal: tpChain(["Two roses", "The Tudor rose"]), predict: P("What is the badge called?", ["The Tudor rose", "The Norman rose", "The Viking rose"], 0, "The Tudor rose.") },
        { say: "Another fight ends the wars.", svg: tpChain(["1487", "?"]), reveal: tpChain(["1487", "Stoke Field", "Wars end"]), predict: P("What battle ends the wars in the page?", ["Stoke Field", "Hastings", "Lincoln"], 0, "Stoke Field.") }
      ] } }, [
        Q("Whom did Henry Tudor marry?", "Elizabeth of York", [["Elizabeth of Wales", "person-swap"], ["Victoria of Kent", "person-swap"]], "Elizabeth of York.", "WIKI-ROSES"),
        Q("What did the Tudor rose combine?", "The white and red roses", [["Two castles", "word-guess"], ["Two crowns", "word-guess"]], "White and red.", "WIKI-ROSES"),
        Q("Which battle in 1487 is treated as the end?", "Stoke Field", [["Hastings", "place-swap"], ["Towton", "place-swap"]], "Stoke Field.", "WIKI-ROSES"),
        Q("Where were Richard III's remains found in 2012?", "Under a car park in Leicester", [["Under Windsor Castle", "place-swap"], ["At Dover", "place-swap"]], "Under a Leicester car park.", "WIKI-BOSWORTH"),
        Q("In which year was Richard III reburied?", "2015", [["1215", "number-swap"], ["1515", "number-swap"]], "2015.", "WIKI-BOSWORTH"),
        Q("What does combine mean?", "To join together", [["To pull apart", "word-guess"], ["To hide", "word-guess"]], "To join.", "WIKI-ROSES", true)
      ]),
      lv(12, "synthesise", "what-we-know", [
        { say: "Sort what is well recorded from what is debated. Recorded: St Albans on 22 May 1455, Towton on 29 March 1461 and Bosworth on 22 August 1485.", svg: tpChain(["22 May 1455", "29 Mar 1461", "22 Aug 1485"]), fact: "St Albans was on 22 May 1455, Towton on 29 March 1461 and Bosworth on 22 August 1485.", words: [["recorded", "written down at the time"]] },
        { say: "Debated: the causes of the wars, the exact site of Bosworth, and army sizes. They are estimates.", svg: tpCards("Debated", [["Causes", "Historians|argue"], ["Bosworth site", "Disputed"], ["Army sizes", "Estimates"]]), predict: P("Which is debated?", ["The causes of the wars", "That Bosworth was in 1485", "That Edward IV was crowned in 1461"], 0, "The causes."), fact: "The causes of the wars, the exact site of Bosworth and army sizes are debated or estimated.", words: [["debate", "to argue different views"]] },
        { say: "Later inventions: the name Wars of the Roses, and the red rose as Lancaster's badge in the fighting. The crown in the hawthorn is a legend.", svg: tpCards("Later or legend", [["The name", "Early 1800s"], ["Red rose badge", "After 1485"], ["Hawthorn crown", "Legend"]]), fact: "The name came in the early 1800s, the red rose badge only after 1485, and the hawthorn crown is a doubted legend.", words: [["invention", "something made up or newly made"]] },
        { say: "Put it together. Two branches of one family fought for about thirty years. At Bosworth Henry Tudor won, and the roses joined as the Tudor rose.", svg: tpChain(["1455: war begins", "1461: Towton", "1485: Bosworth", "Tudor rose"]), fact: "Henry Tudor's win at Bosworth in 1485 ended the Plantagenet line and began the Tudors. The Tudor rose joined the two roses.", words: [["dynasty", "a family that rules for many years"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Recorded or debated?", hint: "Dated battles are firm. Causes, sites and names are argued or later.",
        bins: [{ id: "rec", label: "Well recorded" }, { id: "deb", label: "Debated or later" }],
        items: [{ id: "bos", label: "Bosworth was on 22 August 1485", icon: "paper", bin: "rec" }, { id: "tow", label: "Towton was on 29 March 1461", icon: "paper", bin: "rec" }, { id: "stal", label: "St Albans was on 22 May 1455", icon: "paper", bin: "rec" }, { id: "cau", label: "What caused the wars", icon: "pen", bin: "deb" }, { id: "site", label: "The exact site of Bosworth", icon: "pen", bin: "deb" }, { id: "name", label: "The name Wars of the Roses", icon: "beads", bin: "deb" }] }, SORTCFG) }, [
        Q("Which of these is well recorded?", "Bosworth was on 22 August 1485", [["The exact site of Bosworth", "false-certainty"], ["The cause of the wars", "false-certainty"]], "Recorded.", "WIKI-BOSWORTH"),
        Q("Which is disputed?", "The exact site of Bosworth", [["That Towton was in 1461", "false-certainty"], ["That Henry won at Bosworth", "false-certainty"]], "Disputed.", "WIKI-BOSWORTH"),
        Q("When did the name Wars of the Roses come into common use?", "The early 1800s", [["The 1400s", "time-direction"], ["The 1900s", "time-direction"]], "Early 1800s.", "WIKI-ROSES"),
        Q("Which dynasty began after Bosworth?", "The Tudors", [["The Normans", "time-direction"], ["The Vikings", "time-direction"]], "The Tudors.", "WIKI-BOSWORTH"),
        Q("Which family ended with Richard III?", "The Plantagenets", [["The Tudors", "time-direction"], ["The Windsors", "time-direction"]], "The Plantagenets.", "WIKI-BOSWORTH"),
        Q("What is a dynasty?", "A family that rules for many years", [["A kind of battle", "word-guess"], ["A royal crown", "word-guess"]], "A ruling family.", "WIKI-ROSES", true)
      ])
    ]
  });
})();
