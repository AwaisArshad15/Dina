// Magna Carta and King John (1215). 12 levels. Prefix mg.

function mgMeadowSVG(cap, n) {
  let s = tpBg(cap, "#dfe9ee", "#b5c98a");
  s += '<path d="M0 150Q100 138 200 152T400 144V210H0Z" fill="#8fc6e6" stroke="' + INK + '" stroke-width="2"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><path d="M30 146L70 100L110 146Z" fill="#c8432f" stroke="' + INK + '" stroke-width="2.4"/><path d="M70 100V88" stroke="' + INK + '" stroke-width="2.4"/><path d="M70 88L88 94L70 100Z" fill="#f0b429" stroke="' + INK + '" stroke-width="1.6"/><text class="svgt" x="70" y="166" text-anchor="middle" style="font-size:12px">King John</text></g>';
  if (n >= 1) {
    s += '<g data-seq="1/3" data-rise="8" data-ms="560">';
    [290, 316, 342].forEach(function (x, i) { s += '<rect x="' + x + '" y="112" width="14" height="30" rx="6" fill="' + (i === 1 ? "#2f5fd0" : "#4a6fd0") + '" stroke="' + INK + '" stroke-width="2"/><circle cx="' + (x + 7) + '" cy="106" r="7" fill="#e8c9a0" stroke="' + INK + '" stroke-width="1.8"/>'; });
    s += '<text class="svgt" x="316" y="166" text-anchor="middle" style="font-size:12px">The barons</text></g>';
  }
  if (n >= 2) {
    s += '<g data-seq="2/3" data-rise="6" data-ms="600"><rect x="170" y="120" width="60" height="22" fill="#fbf6e4" stroke="' + INK + '" stroke-width="2"/><path d="M178 128H222M178 135H212" stroke="' + INK + '" stroke-width="1.6"/><circle cx="218" cy="140" r="6" fill="#b8321f" stroke="' + INK + '" stroke-width="1.6"/><text class="svgt" x="200" y="112" text-anchor="middle" style="font-size:12px">The charter</text></g>';
  }
  return s + kCap(cap);
}

function mgCharterSVG(cap, n) {
  let s = tpBg(cap, "#efe7d0", "#d9c9a0");
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><rect x="110" y="20" width="180" height="150" rx="4" fill="#fbf6e4" stroke="' + INK + '" stroke-width="2.4"/>';
  for (let i = 0; i < 7; i++) s += '<path d="M128 ' + (40 + i * 16) + 'H272" stroke="#8a7a5a" stroke-width="2"/>';
  s += '</g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="8" data-ms="560"><circle cx="262" cy="150" r="16" fill="#b8321f" stroke="' + INK + '" stroke-width="2.4"/><circle cx="262" cy="150" r="8" fill="none" stroke="#e8a090" stroke-width="2"/><path d="M252 164L246 186M272 164L278 186" stroke="#b8321f" stroke-width="5"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="600"><path d="M20 190H380" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 4"/><text class="svgt" x="200" y="205" text-anchor="middle" style="font-size:12px">Sealed with wax</text></g>';
  return s + kCap(cap);
}

(function () {
  const mgMap = { sky: "#e6eef2", land: "#b9d489", sea: "M0 170Q100 160 200 174T400 166V210H0Z" };
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: a theme in British history that extends knowledge beyond 1066, such as the changing power of monarchs, is a statutory unit (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "WIKI-MAGNA", text: "Wikipedia, Magna Carta (secondary): sealed on 15 June 1215 at Runnymede near Windsor, with copies issued on 19 June; Archbishop Stephen Langton organised the talks; John had lost most of his French lands in 1204, failed to win them back in 1214 and raised heavy taxes; barons demanded the Charter of Liberties of Henry I; it promised church rights, protection from illegal imprisonment, swift justice and limits on taxes and feudal payments; clause 61 set up 25 barons to watch the king and let them seize castles if he broke it and did not fix it within 40 days; it focused on free men; neither side trusted the other and Pope Innocent III declared it void in August; the First Barons' War began within three months; John died in October 1216 and left nine-year-old Henry III; reissues in 1216 (without clause 61), 1217 (the name Magna Carta came into use), 1225 and 1297 (Edward I, became statute law, three clauses still in force in England and Wales); four 1215 copies survive, held by the British Library (two), Lincoln Castle and Salisbury Cathedral; George Ferrers divided it into 37 clauses in 1534; most historians see the idea of a universal charter of rights as a later myth; in 1354 the wording changed from free man to no man; 800th anniversary 15 June 2015; the phrase due process of law (US Fifth Amendment) is said to come from it (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Magna_Carta" },
    { id: "WIKI-JOHN", text: "Wikipedia, John, King of England (secondary): crowned 27 May 1199 after Richard I died on 6 April 1199; reign 1199 to 1216; nickname John Lackland; Chateau Gaillard fell in March 1204 and Philip II took Normandy by August; interdict from 1208, excommunication from 1209 (lead gives 1208 to 1214 and 1209 to 1213); scutage levied 11 times in 17 years; a 1207 income tax raised £60,000; defeat at Bouvines in 1214; rebels met him at Runnymede on 15 June 1215; Pope Innocent III called the charter illegal and unjust; Prince Louis landed in Kent in May 1216; John died on 19 October 1216 at Newark Castle of dysentery; historians disagree about his character and his birth date is disputed (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/John,_King_of_England" },
    { id: "TNA-MAGNA", text: "The National Archives and UK Parliament, Magna Carta: dated 15 June 1215 at Runnymede, a meadow beside the Thames between Windsor and Staines; the first document to put in writing that the king and his government were not above the law; the 1215 charter had 63 clauses; four 1215 copies survive, two at the British Library, one at Lincoln and one at Salisbury Cathedral; Pope Innocent III annulled it in August 1215 (checked 22 Dec 2026).", url: "https://www.nationalarchives.gov.uk/education/resources/magna-carta/" },
    { id: "WIKI-BARONS", text: "Wikipedia, First Barons' War (secondary): lasted 1215 to 1217; rebels led by Robert Fitzwalter; Rochester Castle besieged from 11 October 1215 and fell on 30 November by starvation, with a fire under the keep bringing down one corner; Louis landed in Kent in May 1216 and entered London; by July about a third of England was under his control; Hubert de Burgh held Dover and Louis called a truce on 14 October 1216; Henry III, aged nine, was crowned at Gloucester Abbey on 28 October 1216; William Marshal reissued Magna Carta on 12 November 1216 without clause 61; the Battle of Lincoln was on 20 May 1217; the Battle of Sandwich on 24 August 1217; the Treaty of Lambeth on 11 September 1217, in which Louis gave up his claim and rebels paid 10,000 marks (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/First_Barons%27_War" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "his-magna", subject: "social", year: 5, strand: "Britain after 1066: the power of kings", title: "Magna Carta and King John", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "place-and-time", [
        { say: "You are in a water-meadow beside the River Thames, near Windsor. It is called Runnymede. On 15 June 1215 a king and his rebels met here.", svg: tpPlaces("Runnymede", [["London", 300, 70, "l", "#c8432f"], ["Windsor", 160, 100, "l", "#2f5fd0"], ["Runnymede", 120, 132, "r", "#17856b"]], mgMap), fact: "Magna Carta was sealed on 15 June 1215 at Runnymede, a water-meadow by the River Thames near Windsor.", words: [["meadow", "a field of grass"]] },
        { say: "The king was John. The rebels were barons, powerful lords. Together they agreed a charter, which is a written promise.", svg: mgMeadowSVG("King and barons", 2), predict: P("Who met the king at Runnymede?", ["Rebel barons", "Roman soldiers", "Vikings"], 0, "Rebel barons."), fact: "King John met rebel barons at Runnymede on 15 June 1215. The charter was agreed there.", words: [["baron", "a powerful lord"], ["charter", "a written promise from a ruler"]] },
        { say: "It is now called Magna Carta, which is Latin for Great Charter. The name came into use in 1217 to tell it apart from a shorter charter about forests.", svg: tpCards("Magna Carta", [["Magna", "Latin for|great"], ["Carta", "Latin for|charter"]]), fact: "The name Magna Carta came into use in 1217, to tell it apart from the Charter of the Forest.", words: [["Latin", "the language of ancient Rome"]] },
        { say: "Find it on the ribbon. It comes after the Tower of London and before Machu Picchu.", draw: function (el) { return drawRibbon(el, { from: 1000, to: 1500, ids: ["heian", "hastings", "tower", "magna", "machu"], focus: "magna" }); }, fact: "Magna Carta dates from 1215, about 149 years after the Battle of Hastings in 1066.", words: [["ribbon", "a long strip of time"]] }
      ], { engine: "explain", cfg: { title: "Where, when and who?", hint: "Look at the map and the ribbon.", cases: [
        { story: "Where and when did the king meet the barons in 1215?", slots: [
          SL("The meeting was at...", "Runnymede", [["Dover", "place-swap"], ["Hastings", "place-swap"]], "Runnymede."),
          SL("It is beside the river...", "Thames", [["Nile", "place-swap"], ["Tigris", "place-swap"]], "The Thames."),
          SL("The year was...", "1215", [["1066", "time-direction"], ["1485", "time-direction"]], "1215."),
          SL("The day was...", "15 June", [["25 December", "number-swap"], ["1 January", "number-swap"]], "15 June.")] },
        { story: "Who were the people at the meeting by the Thames?", slots: [
          SL("The king was...", "John", [["Harold", "person-swap"], ["William", "person-swap"]], "King John."),
          SL("The rebels were...", "barons", [["Romans", "person-swap"], ["Vikings", "person-swap"]], "Barons."),
          SL("The churchman who helped was...", "Stephen Langton", [["Gundulf", "person-swap"], ["Alfred", "person-swap"]], "Langton."),
          SL("What they agreed is called...", "Magna Carta", [["Domesday Book", "word-guess"], ["the Tapestry", "word-guess"]], "Magna Carta.")] }
      ] } }, [
        Q("Where was Magna Carta sealed?", "At Runnymede by the River Thames", [["At Dover Castle", "place-swap"], ["At the Tower of London", "place-swap"]], "Runnymede.", "WIKI-MAGNA"),
        Q("On what date was it sealed?", "15 June 1215", [["15 June 1066", "time-direction"], ["15 June 1517", "number-swap"]], "15 June 1215.", "WIKI-MAGNA"),
        Q("Which king met the barons?", "King John", [["King Harold", "person-swap"], ["King Alfred", "person-swap"]], "John.", "WIKI-JOHN"),
        Q("Who drafted the charter and organised the talks?", "Archbishop Stephen Langton", [["Bishop Gundulf", "person-swap"], ["William Marshal", "person-swap"]], "Stephen Langton.", "WIKI-MAGNA"),
        Q("What does Magna Carta mean?", "Great Charter", [["Big Castle", "word-guess"], ["Royal Law Book", "word-guess"]], "Great Charter.", "WIKI-MAGNA"),
        Q("What is a baron?", "A powerful lord", [["A kind of boat", "word-guess"], ["A royal cook", "word-guess"]], "A powerful lord.", "WIKI-MAGNA", true)
      ]),
      lv(2, "observe", "what-it-promised", [
        { say: "Look at the charter. It was written on parchment, then closed with a wax seal. Copies were issued on 19 June.", svg: mgCharterSVG("The charter", 1), fact: "Copies of the charter were formally issued on 19 June 1215.", words: [["parchment", "a writing sheet made from animal skin"], ["seal", "a stamp pressed into wax"]] },
        { say: "It made promises. The church kept its rights. People were protected from being locked up unfairly. Justice was to be swift.", svg: tpCards("Promises", [["Church", "Its rights|were kept"], ["Prison", "No unfair|locking up"], ["Justice", "Swift and|fair"]]), predict: P("Which was promised?", ["Protection from illegal imprisonment", "A free horse for everyone", "No more winters"], 0, "Protection from illegal imprisonment."), fact: "It promised church rights, protection from illegal imprisonment and access to swift justice.", words: [["imprison", "to lock someone up"]] },
        { say: "It also set limits for the king. He could not take taxes and feudal payments as he pleased.", svg: tpCards("Limits on the king", [["Taxes", "Limits on|what he took"], ["Payments", "Feudal|payments|limited"]]), fact: "The charter limited taxes and feudal payments to the Crown.", words: [["tax", "money paid to a ruler"]] },
        { say: "Clause 61 was the boldest. A council of 25 barons would watch the king. If he broke the charter and did not put it right within 40 days, they could seize his castles and lands.", svg: tpBars("Clause 61", [["Barons on the council", 25, "#2f5fd0"], ["Days to put it right", 40, "#c8432f"]], 45, ""), predict: P("How many barons watched the king?", ["25", "5", "250"], 0, "25."), fact: "Clause 61: a council of 25 barons could seize the king's castles and lands if he broke the charter and did not fix it within 40 days.", words: [["clause", "one numbered part of a document"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Limit or protection?", hint: "Some parts limit the king. Others protect people.",
        bins: [{ id: "limit", label: "Limits on the king" }, { id: "protect", label: "Protection for people" }],
        items: [{ id: "tax", label: "Limits on taxes", icon: "block", bin: "limit" }, { id: "pay", label: "Limits on feudal payments", icon: "paper", bin: "limit" }, { id: "c61", label: "25 barons watch the king", icon: "pen", bin: "limit" }, { id: "imp", label: "No illegal imprisonment", icon: "home", bin: "protect" }, { id: "just", label: "Swift justice", icon: "ruler", bin: "protect" }, { id: "chu", label: "The church keeps its rights", icon: "beads", bin: "protect" }] }, SORTCFG) }, [
        Q("How many barons formed the council in clause 61?", "25", [["15", "number-swap"], ["250", "number-swap"]], "25.", "WIKI-MAGNA"),
        Q("How many days did the king have to put things right?", "40", [["4", "number-swap"], ["400", "number-swap"]], "40.", "WIKI-MAGNA"),
        Q("What could the barons seize if he did not?", "His castles and lands", [["His crown and ships", "material-guess"], ["His horses only", "material-guess"]], "Castles and lands.", "WIKI-MAGNA"),
        Q("Which of these did the charter promise?", "Protection from illegal imprisonment", [["Votes for everyone", "overclaim"], ["Free schools", "overclaim"]], "Protection from illegal imprisonment.", "WIKI-MAGNA"),
        Q("When were copies formally issued?", "19 June 1215", [["19 June 1066", "time-direction"], ["19 June 1517", "number-swap"]], "19 June.", "WIKI-MAGNA"),
        Q("What is a clause?", "One numbered part of a document", [["A kind of castle", "word-guess"], ["A royal title", "word-guess"]], "One numbered part.", "WIKI-MAGNA", true)
      ]),
      lv(3, "infer", "why-the-barons-rebelled", [
        { say: "King John lost a lot in France. In 1204 Philip II of France took Normandy, which ended most of the lands the English kings held in France.", svg: tpChain(["1204", "Normandy taken", "Lands in France lost"]), fact: "Château Gaillard fell in March 1204 and by August Philip II had taken Normandy.", words: [["Normandy", "a region of northern France"]] },
        { say: "John wanted them back, so he needed money. He raised taxes many times. He levied scutage, a payment instead of fighting, 11 times in 17 years.", svg: tpBars("Scutage", [["Times in 17 years", 11, "#c8432f"]], 17, ""), predict: P("How often did John levy scutage in 17 years?", ["11 times", "Once", "100 times"], 0, "11 times."), fact: "John levied scutage 11 times in 17 years. A 1207 income tax raised £60,000.", words: [["scutage", "a payment made instead of fighting"]] },
        { say: "The attempt failed. In 1214 John's allies were beaten at the Battle of Bouvines, and the hope of winning Normandy back was over.", svg: tpChain(["1214: Bouvines", "Allies beaten", "No Normandy"]), fact: "At Bouvines in 1214, Philip's forces beat John's allies, ending his hopes of retaking Normandy.", words: [["ally", "a friend who fights on your side"]] },
        { say: "Angry barons rebelled. They asked John to confirm an older promise, the Charter of Liberties of Henry I.", svg: tpChain(["Heavy taxes", "Lost wars", "Barons rebel", "A charter is demanded"]), fact: "Rebel barons demanded that John confirm the older Charter of Liberties of Henry I.", words: [["rebel", "to rise against a ruler"]] }
      ], { engine: "predict", cfg: { title: "Why did they rebel?", beats: [
        { say: "The king loses land in France.", svg: tpChain(["1204", "?"]), reveal: tpChain(["1204", "Normandy lost"]), predict: P("What did John lose in 1204?", ["Normandy", "Windsor", "The Thames"], 0, "Normandy.") },
        { say: "The king needs money.", svg: tpChain(["Need money", "?"]), reveal: tpChain(["Need money", "Heavy taxes"]), predict: P("What did he do?", ["Raised heavy taxes", "Gave money away", "Closed the shops"], 0, "Raised heavy taxes.") },
        { say: "The barons are angry.", svg: tpChain(["Angry barons", "?"]), reveal: tpChain(["Angry barons", "Rebellion", "A charter is demanded"]), predict: P("What did they demand?", ["A charter", "A new castle", "A new queen"], 0, "A charter.") }
      ] } }, [
        Q("What did Philip II take in 1204?", "Normandy", [["Windsor", "place-swap"], ["Wales", "place-swap"]], "Normandy.", "WIKI-JOHN"),
        Q("How often did John levy scutage in 17 years?", "11 times", [["Once", "number-swap"], ["110 times", "number-swap"]], "11 times.", "WIKI-JOHN"),
        Q("What did the 1207 income tax raise?", "£60,000", [["£600", "number-swap"], ["£6,000,000", "number-swap"]], "£60,000.", "WIKI-JOHN"),
        Q("Which battle in 1214 ended John's hopes of retaking Normandy?", "Bouvines", [["Hastings", "place-swap"], ["Lincoln", "place-swap"]], "Bouvines.", "WIKI-JOHN"),
        Q("Which older charter did the barons ask him to confirm?", "The Charter of Liberties of Henry I", [["The Domesday Book", "word-guess"], ["The Bayeux Tapestry", "word-guess"]], "Henry I's charter.", "WIKI-MAGNA"),
        Q("What is scutage?", "A payment made instead of fighting", [["A kind of sword", "word-guess"], ["A royal feast", "word-guess"]], "A payment instead of fighting.", "WIKI-JOHN", true)
      ]),
      lv(4, "evidence", "king-john-sources", [
        { say: "How do we know about John? Mostly from chronicles, written by people at the time, and from royal records.", svg: tpCards("Evidence", [["Chronicles", "Written by|people then"], ["Charters", "Like Magna|Carta"]]), fact: "Contemporary chroniclers were mostly critical of John. Four 1215 copies of the charter survive.", words: [["chronicle", "a record of events in order"]] },
        { say: "Historians do not agree about him. One calls him a hard-working administrator and an able general. Another points to spitefulness and cruelty.", svg: tpCards("Two views", [["Able", "Hard-working|administrator"], ["Harsh", "Spiteful and|cruel"]]), predict: P("Do historians agree about John?", ["No, views differ", "Yes, all agree", "None have studied him"], 0, "Views differ."), fact: "Historians disagree: Jim Bradbury sees an able administrator and general. Ralph Turner points to cruelty and spitefulness.", words: [["historian", "someone who studies the past"]] },
        { say: "Many stories about John come later. Victorian novels and Robin Hood tales made him a villain.", svg: tpChain(["Chronicles then", "Victorian stories", "Robin Hood tales"]), fact: "Victorian fiction and Robin Hood folklore made John a villain.", words: [["folklore", "old stories passed down"]] },
        { say: "Even his birth date is uncertain. It is given as around Christmas 1166 or 1167.", svg: tpStrip("Years AD", 1160, 1220, [["John's life", 1166, 1216, "#8a4a9e"]], [["1166 or 1167", 1166], ["1216", 1216]]), fact: "John was born around Christmas 1166 or 1167. The exact date is disputed.", words: [["disputed", "argued over"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Zainab says: All historians agree that John was a terrible king.", "Is Zainab right?", "No, some see an able administrator and general", [["Yes, all agree", "overclaim"], ["Yes, even in his own lifetime", "false-certainty"]], "Views differ.", "WIKI-JOHN"),
        CL("Tom says: We know exactly the day John was born.", "Is Tom right?", "No, his birth date is disputed", [["Yes, 15 June", "false-certainty"], ["Yes, 1 January", "false-certainty"]], "Disputed.", "WIKI-JOHN"),
        CL("Ravi says: Robin Hood stories are the best evidence for John.", "Is Ravi right?", "No, they are later folklore, so they are weak evidence", [["Yes, they were written by John", "person-swap"], ["Yes, they are official records", "overclaim"]], "Folklore is not a record.", "WIKI-JOHN")
      ] } }, [
        Q("Who wrote chronicles about John, mostly critically?", "Chroniclers at the time", [["Victorian novelists", "time-direction"], ["Modern pilots", "time-direction"]], "Chroniclers then.", "WIKI-JOHN"),
        Q("Which tales made John a villain?", "Victorian fiction and Robin Hood folklore", [["Roman poems", "time-direction"], ["Viking sagas", "time-direction"]], "Victorian fiction and Robin Hood.", "WIKI-JOHN"),
        Q("What is John's nickname?", "Lackland", [["The Great", "word-guess"], ["The Conqueror", "word-guess"]], "Lackland.", "WIKI-JOHN"),
        Q("When was John crowned?", "27 May 1199", [["27 May 1066", "time-direction"], ["27 May 1991", "number-swap"]], "1199.", "WIKI-JOHN"),
        Q("Is John's birth date certain?", "No, it is disputed", [["Yes, it is exact", "false-certainty"], ["Yes, 1 January 1200", "false-certainty"]], "Disputed.", "WIKI-JOHN"),
        Q("What is a chronicle?", "A record of events in order", [["A kind of boat", "word-guess"], ["A royal crown", "word-guess"]], "A record in order.", "WIKI-JOHN", true)
      ]),
      lv(5, "explain", "join-it-up", [
        { say: "Join it up. Normandy was lost in 1204. Bouvines failed in 1214. Barons rebelled in 1215.", svg: tpChain(["1204: Normandy lost", "1214: Bouvines", "1215: Barons rebel"]), fact: "Normandy was lost in 1204, Bouvines was lost in 1214 and the barons rebelled in 1215.", words: [["cause", "what makes something happen"]] },
        { say: "Archbishop Stephen Langton organised the talks. At Runnymede the charter was agreed.", svg: mgMeadowSVG("The talks", 2), fact: "Archbishop Stephen Langton drafted the charter and organised the peace talks.", words: [["archbishop", "a very senior church leader"]] },
        { say: "But neither side trusted the other. The 25 barons were all rebels.", svg: tpCards("No trust", [["The king", "Did not|want limits"], ["The barons", "Did not|trust him"]]), predict: P("Why did the charter fail?", ["Neither side trusted the other", "It was lost at sea", "Nobody could read"], 0, "Neither side trusted the other."), fact: "Neither side trusted the other, and the 25 barons were all rebels.", words: [["trust", "believing someone will keep their word"]] },
        { say: "In August the Pope declared the charter void. Within three months the First Barons' War began.", svg: tpChain(["June: charter agreed", "August: Pope says void", "War begins"]), fact: "In August 1215 Pope Innocent III declared the charter void. The First Barons' War broke out within three months.", words: [["void", "having no force"]] }
      ], { engine: "explain", cfg: { title: "Join it up", hint: "Follow the order of events.", cases: [
        { story: "How did a peace deal in 1215 turn into a war?", slots: [
          SL("The charter was agreed in...", "June", [["December", "time-direction"], ["March", "time-direction"]], "June."),
          SL("The Pope declared it...", "void", [["perfect", "word-guess"], ["finished early", "word-guess"]], "Void."),
          SL("The two sides did not...", "trust each other", [["speak English", "false-certainty"], ["live near each other", "false-certainty"]], "No trust."),
          SL("So there followed the...", "First Barons' War", [["Wars of the Roses", "time-direction"], ["Battle of Britain", "time-direction"]], "The First Barons' War.")] },
        { story: "What caused the barons to rise up against King John?", slots: [
          SL("John lost lands in...", "France", [["Wales", "place-swap"], ["Iceland", "place-swap"]], "France."),
          SL("He raised...", "heavy taxes", [["no money", "false-certainty"], ["new gardens", "false-certainty"]], "Heavy taxes."),
          SL("The barons asked for...", "an older charter to be confirmed", [["a new king at once", "false-certainty"], ["a free ship", "false-certainty"]], "A charter."),
          SL("The talks happened at...", "Runnymede", [["Hastings", "place-swap"], ["Caernarfon", "place-swap"]], "Runnymede.")] }
      ] } }, [
        Q("Who declared the charter void?", "Pope Innocent III", [["Archbishop Langton", "person-swap"], ["King Philip", "person-swap"]], "Innocent III.", "WIKI-MAGNA"),
        Q("When did he declare it void?", "August 1215", [["August 1066", "time-direction"], ["August 1517", "number-swap"]], "August 1215.", "WIKI-MAGNA"),
        Q("What war broke out within three months?", "The First Barons' War", [["The Hundred Years' War", "time-direction"], ["The Civil War", "time-direction"]], "First Barons' War.", "WIKI-MAGNA"),
        Q("Why did the charter fail?", "Neither side trusted the other", [["The barons lost it", "false-certainty"], ["It was never written", "false-certainty"]], "No trust.", "WIKI-MAGNA"),
        Q("What does void mean?", "Having no force", [["Very large", "word-guess"], ["Very old", "word-guess"]], "No force.", "WIKI-MAGNA"),
        Q("What is a cause?", "What makes something happen", [["What happens last", "word-guess"], ["A kind of tax", "word-guess"]], "What makes it happen.", "WIKI-MAGNA", true)
      ]),
      lv(6, "compare", "in-numbers", [
        { say: "Compare years. John reigned from 1199 to 1216, which is 17 years. Scutage was levied 11 times in that time.", svg: tpBars("Years and levies", [["Years reigned", 17, "#2f5fd0"], ["Scutage levies", 11, "#c8432f"]], 20, ""), fact: "John reigned from 1199 to 1216. He levied scutage 11 times in 17 years.", words: [["reign", "the time a king or queen rules"]] },
        { say: "Compare the clauses. Clause 61 had 25 barons and 40 days. In 1534 George Ferrers split the charter into 37 clauses.", svg: tpBars("Numbers in the charter", [["Clause 61 barons", 25, "#2f5fd0"], ["Days to fix", 40, "#c8432f"], ["Clauses in 1534", 37, "#8a4a9e"]], 45, ""), predict: P("Which number is biggest?", ["40 days", "25 barons", "37 clauses"], 0, "40 is biggest."), fact: "George Ferrers divided the charter into 37 clauses in 1534. Clause 61 named 25 barons and 40 days.", words: [["divide", "to split into parts"]] },
        { say: "Compare copies. Four 1215 copies survive. Two are in the British Library, one is at Lincoln and one at Salisbury Cathedral.", svg: tpBars("1215 copies", [["British Library", 2, "#17856b"], ["Lincoln", 1, "#2f5fd0"], ["Salisbury", 1, "#8a4a9e"]], 3, ""), fact: "Four 1215 copies survive: two at the British Library, one at Lincoln and one at Salisbury Cathedral.", words: [["survive", "to still exist"]] },
        { say: "Compare reissues. After 1215 came 1216, 1217, 1225 and 1297. The 1297 version became statute law.", svg: tpStrip("Years AD", 1210, 1300, [["Reissues", 1216, 1297, "#c8761f"]], [["1215", 1215], ["1225", 1225], ["1297", 1297]]), fact: "The charter was reissued in 1216, 1217, 1225 and 1297. The 1297 version became statute law.", words: [["statute", "a law passed formally"]] }
      ], { engine: "explain", cfg: { title: "Compare the numbers", hint: "Use the bars.", cases: [
        { story: "How do the numbers in Magna Carta compare?", slots: [
          SL("Clause 61 had a council of...", "25 barons", [["2 barons", "number-swap"], ["250 barons", "number-swap"]], "25."),
          SL("The king had to fix things within...", "40 days", [["4 days", "number-swap"], ["400 days", "number-swap"]], "40."),
          SL("George Ferrers made...", "37 clauses in 1534", [["3 clauses", "number-swap"], ["370 clauses", "number-swap"]], "37."),
          SL("Surviving 1215 copies number...", "four", [["forty", "number-swap"], ["one", "number-swap"]], "Four.")] },
        { story: "How do John's years and levies compare?", slots: [
          SL("John's reign began in...", "1199", [["1099", "number-swap"], ["1919", "number-swap"]], "1199."),
          SL("It ended in...", "1216", [["1126", "number-swap"], ["1612", "number-swap"]], "1216."),
          SL("He levied scutage...", "11 times in 17 years", [["once", "number-swap"], ["110 times", "number-swap"]], "11."),
          SL("The 1207 tax raised...", "£60,000", [["£600", "number-swap"], ["£6,000,000", "number-swap"]], "£60,000.")] }
      ] } }, [
        Q("How many years did John reign, 1199 to 1216?", "17", [["27", "calc-slip"], ["7", "calc-slip"]], "17.", "WIKI-JOHN"),
        Q("How many 1215 copies survive?", "Four", [["Forty", "number-swap"], ["One", "number-swap"]], "Four.", "WIKI-MAGNA"),
        Q("How many clauses did Ferrers divide it into in 1534?", "37", [["73", "number-swap"], ["3", "number-swap"]], "37.", "WIKI-MAGNA"),
        Q("Which is bigger, 40 days or 25 barons?", "40 days", [["25 barons", "false-certainty"], ["They are equal", "false-certainty"]], "40 against 25.", "WIKI-MAGNA"),
        Q("Which version became statute law?", "The 1297 version", [["The 1216 version", "time-direction"], ["The 1066 version", "time-direction"]], "1297.", "WIKI-MAGNA"),
        Q("What is statute law?", "A law passed formally", [["A rumour", "word-guess"], ["A king's joke", "word-guess"]], "A formal law.", "WIKI-MAGNA", true)
      ]),
      lv(7, "calculate", "sums", [
        { say: "How long ago was Magna Carta? 2026 minus 1215 is 811 years.", svg: tpBars("Years ago", [["1215", 811, "#17856b"]], 900, ""), predict: P("What is 2026 minus 1215?", ["811", "911", "801"], 0, "811."), fact: "Magna Carta was sealed on 15 June 1215.", words: [["subtract", "to take one number from another"]] },
        { say: "How many years between Hastings and Magna Carta? 1215 minus 1066 is 149 years.", svg: tpBars("Years", [["1066 to 1215", 149, "#c8432f"]], 170, ""), predict: P("What is 1215 minus 1066?", ["149", "159", "139"], 0, "149."), fact: "The Battle of Hastings was in 1066. Magna Carta was in 1215.", words: [["between", "in the gap from one thing to another"]] },
        { say: "Normandy was lost in 1204. The charter came in 1215. That is 11 years later.", svg: tpBars("Years", [["1204 to 1215", 11, "#2f5fd0"]], 15, ""), predict: P("What is 1215 minus 1204?", ["11", "21", "9"], 0, "11."), fact: "Normandy was taken in 1204. Magna Carta followed in 1215.", words: [["later", "after"]] },
        { say: "The 800th anniversary was in 2015. Check: 2015 minus 1215 is 800.", svg: tpBars("Years", [["1215 to 2015", 800, "#8a4a9e"]], 900, ""), predict: P("What is 2015 minus 1215?", ["800", "700", "900"], 0, "800."), fact: "The 800th anniversary was celebrated on 15 June 2015 with a ceremony at Runnymede.", words: [["anniversary", "the yearly date of an event"]] },
        { say: "John died on 19 October 1216, aged around 49. Henry III was nine. So John was about 40 years older than his son.", svg: tpBars("Ages in 1216", [["John, about", 49, "#8a4a9e"], ["Henry III", 9, "#2f5fd0"]], 55, ""), fact: "John died on 19 October 1216, leaving his nine-year-old son Henry III as king.", words: [["heir", "the person who inherits"]] }
      ], { engine: "predict", cfg: { title: "Sums", beats: [
        { say: "Magna Carta was sealed in 1215.", svg: tpBars("Year", [["1215", 1215, "#8a8f98"]], 2100, ""), reveal: tpBars("Years ago", [["Years ago", 811, "#17856b"]], 2100, ""), predict: P("How many years ago?", ["811", "911", "1,215"], 0, "2026 minus 1215.") },
        { say: "John reigned from 1199 to 1216.", svg: tpStrip("Years AD", 1190, 1225, [["Reign", 1199, 1216, "#8a4a9e"]], [["1199", 1199], ["1216", 1216]]), reveal: tpBars("Years", [["Reign", 17, "#8a4a9e"]], 20, ""), predict: P("How many years?", ["17", "27", "7"], 0, "1216 minus 1199.") },
        { say: "Henry III was nine in 1216.", svg: tpChain(["1216", "Henry is 9", "?"]), reveal: tpChain(["1216", "Henry is 9", "In 1225 he is 18"]), predict: P("How old in 1225?", ["18", "9", "28"], 0, "9 plus 9.") }
      ] } }, [
        Q("What is 2026 minus 1215?", "811", [["911", "calc-slip"], ["801", "calc-slip"]], "811.", "WIKI-MAGNA"),
        Q("What is 1215 minus 1066?", "149", [["159", "calc-slip"], ["139", "calc-slip"]], "149.", "WIKI-MAGNA"),
        Q("What is 1215 minus 1204?", "11", [["21", "calc-slip"], ["9", "calc-slip"]], "11.", "WIKI-JOHN"),
        Q("What is 2015 minus 1215?", "800", [["700", "calc-slip"], ["900", "calc-slip"]], "800.", "WIKI-MAGNA"),
        Q("What is 1216 minus 1199?", "17", [["27", "calc-slip"], ["7", "calc-slip"]], "17.", "WIKI-JOHN"),
        Q("What is 1297 minus 1215?", "82", [["92", "calc-slip"], ["72", "calc-slip"]], "82.", "WIKI-MAGNA", true)
      ]),
      lv(8, "interpret", "reissues", [
        { say: "After John died, the charter was reissued. In 1216 it came back without clause 61, so the 25 barons were gone.", svg: tpChain(["1215", "1216", "Clause 61 removed"]), fact: "In November 1216 William Marshal reissued Magna Carta without clause 61.", words: [["reissue", "to issue again"]] },
        { say: "In 1217 it was issued again after the war. The name Magna Carta was used to tell it from the forest charter.", svg: tpStrip("Years AD", 1210, 1300, [["Reissues", 1216, 1297, "#c8761f"]], [["1216", 1216], ["1217", 1217], ["1225", 1225], ["1297", 1297]]), fact: "The 1217 issue followed the Treaty of Lambeth. The name Magna Carta came into use then.", words: [["treaty", "a formal agreement between sides"]] },
        { say: "In 1225 it was reissued in return for a new tax. In 1297 Edward I did the same, and that version became statute law.", svg: tpCards("Two reissues", [["1225", "For a new|tax"], ["1297", "Edward I,|for a tax"]]), predict: P("What did kings get in return for reissuing it?", ["A new tax", "A new castle", "A crown"], 0, "A new tax."), fact: "In 1225 and 1297 the charter was reissued in exchange for a new tax. Three clauses are still in force in England and Wales.", words: [["in force", "still a working law"]] },
        { say: "Over time the words changed too. In 1354 free man became no man, of whatever estate or condition.", svg: tpCards("1354", [["Before", "Free man"], ["After", "No man|of any estate"]]), fact: "In 1354 the wording changed from free man to no man, of whatever estate or condition.", words: [["estate", "a person's rank in society"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "1215 or later?", hint: "Think of what changed after John.",
        bins: [{ id: "was", label: "In the 1215 charter" }, { id: "later", label: "Added or changed later" }],
        items: [{ id: "c61", label: "Clause 61 and the 25 barons", icon: "pen", bin: "was" }, { id: "just", label: "Swift justice", icon: "ruler", bin: "was" }, { id: "chu", label: "Church rights", icon: "beads", bin: "was" }, { id: "no61", label: "Clause 61 taken out", icon: "paper", bin: "later" }, { id: "stat", label: "Made statute law", icon: "paper", bin: "later" }, { id: "wor", label: "Free man changed to no man", icon: "pen", bin: "later" }] }, SORTCFG) }, [
        Q("Who reissued Magna Carta on 12 November 1216?", "William Marshal", [["Philip II", "person-swap"], ["Robert Fitzwalter", "person-swap"]], "William Marshal.", "WIKI-BARONS"),
        Q("What was left out in 1216?", "Clause 61", [["The date", "false-certainty"], ["The seal", "false-certainty"]], "Clause 61.", "WIKI-MAGNA"),
        Q("Which version became statute law?", "The 1297 version", [["The 1216 version", "time-direction"], ["The 1225 version", "time-direction"]], "1297.", "WIKI-MAGNA"),
        Q("Who reissued it in 1297?", "Edward I", [["Henry III", "person-swap"], ["John", "person-swap"]], "Edward I.", "WIKI-MAGNA"),
        Q("How many clauses are still in force in England and Wales?", "Three", [["Thirty", "number-swap"], ["None", "number-swap"]], "Three.", "WIKI-MAGNA"),
        Q("What does in force mean?", "Still a working law", [["Very strong", "word-guess"], ["Very old", "word-guess"]], "Still working.", "WIKI-MAGNA", true)
      ]),
      lv(9, "distinguish", "myth-and-fact", [
        { say: "A popular idea says Magna Carta gave rights to everyone. Historians now say the 1215 charter was about the king and the barons.", svg: tpCards("Idea or fact", [["Popular idea", "Rights for|everyone"], ["Historians", "King and|barons"]]), fact: "Victorian historians showed that the 1215 charter concerned the king and the barons, not ordinary people.", words: [["myth", "a story many believe that is not quite true"]] },
        { say: "The charter focused on free men, especially barons. Serfs were mentioned only in a few articles.", svg: tpCards("Who was covered", [["Free men", "Mainly barons"], ["Serfs", "A few|articles"]]), predict: P("Who did the charter mainly cover?", ["Free men, especially barons", "Every person alive", "Only the king"], 0, "Free men, especially barons."), fact: "The charter focused on free men, especially barons. Serfs' rights appeared in articles 16, 20 and 28.", words: [["serf", "a worker tied to a lord's land"]] },
        { say: "Was it a success? Not at first. The Pope called it void and war followed within three months.", svg: tpChain(["June 1215: sealed", "August: void", "War"]), fact: "The Pope declared the charter void in August 1215. The First Barons' War broke out less than three months after it was agreed.", words: [["success", "when something works"]] },
        { say: "Later it mattered a great deal. The phrase due process of law in the US Constitution is said to come from it.", svg: tpChain(["1215: Magna Carta", "Later: great fame", "US Fifth Amendment"]), predict: P("Did Magna Carta stay important later?", ["Yes, as a famous symbol", "No one ever heard of it", "It was burned in 1216"], 0, "Yes."), fact: "The US Fifth Amendment phrase due process of law is said to come from Magna Carta. Lord Denning called it a great constitutional document.", words: [["symbol", "a sign that stands for an idea"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Mia says: Magna Carta gave every person the vote.", "Is Mia right?", "No, it was mainly about the king and the barons", [["Yes, every person", "overclaim"], ["Yes, but only women", "overclaim"]], "King and barons.", "WIKI-MAGNA"),
        CL("Sam says: Magna Carta worked straight away and stopped the war.", "Is Sam right?", "No, the Pope declared it void and war followed", [["Yes, peace lasted 100 years", "overclaim"], ["Yes, the barons won at once", "false-certainty"]], "It failed at first.", "WIKI-MAGNA"),
        CL("Lily says: King John signed it with a pen at Runnymede.", "Is Lily right?", "No, it was sealed with wax, and copies were issued on 19 June", [["Yes, with a pen only", "false-certainty"], ["Yes, it was typed", "time-direction"]], "Sealed with wax.", "WIKI-MAGNA")
      ] } }, [
        Q("Whom did the 1215 charter mainly concern?", "The king and the barons", [["Every person alive", "overclaim"], ["Only farmers", "overclaim"]], "King and barons.", "WIKI-MAGNA"),
        Q("What did the Pope do in August 1215?", "Declared the charter void", [["Signed it too", "person-swap"], ["Crowned John again", "person-swap"]], "Declared it void.", "WIKI-MAGNA"),
        Q("Who did the charter focus on?", "Free men, especially barons", [["Serfs only", "overclaim"], ["Foreign kings", "overclaim"]], "Free men.", "WIKI-MAGNA"),
        Q("What do most historians now call a universal charter of rights?", "A later myth", [["A proven fact", "overclaim"], ["A royal law", "overclaim"]], "A myth.", "WIKI-MAGNA"),
        Q("Which US phrase is said to come from Magna Carta?", "Due process of law", [["Free speech", "word-guess"], ["Life and liberty", "word-guess"]], "Due process of law.", "WIKI-MAGNA"),
        Q("What is a serf?", "A worker tied to a lord's land", [["A kind of knight", "word-guess"], ["A royal cook", "word-guess"]], "Tied to land.", "WIKI-MAGNA", true)
      ]),
      lv(10, "imagine", "a-siege", [
        { say: "Imagine October 1215. John is angry. He sends soldiers to besiege Rochester Castle. They start on 11 October.", svg: tpChain(["15 June: sealed", "War begins", "11 Oct: Rochester besieged"]), fact: "John besieged Rochester Castle from 11 October 1215.", words: [["besiege", "to surround a place to capture it"]] },
        { say: "The defenders held out for weeks. A fire set under the keep brought down one corner of the tower.", svg: tpCards("Siege fire", [["Fire", "Set under|the keep"], ["Result", "A corner|falls"]]), predict: P("What brought down a corner of the keep?", ["Fire set under it", "A flood", "A storm"], 0, "A fire under it."), fact: "Fire set under the keep brought down one corner of Rochester Castle.", words: [["keep", "the strongest tower of a castle"]] },
        { say: "It fell on 30 November 1215, by starvation more than by assault. In 1216 the fighting went on at Dover, where Hubert de Burgh held out.", svg: tpStrip("Days", 0, 80, [["Siege of Rochester", 0, 50, "#c8432f"]], [["11 Oct", 0], ["30 Nov", 50]]), fact: "Rochester fell on 30 November 1215, by starvation rather than assault. Hubert de Burgh held Dover in 1216.", words: [["starvation", "being without food"]] },
        { say: "Castles mattered in this war. Look back at the castles stop: gates, walls and keeps were the places everyone fought over.", svg: tpCards("Castles in the war", [["Rochester", "Fell by|starvation"], ["Dover", "Held out"]]), fact: "Dover's constable Hubert de Burgh held the castle against Prince Louis. Louis called a truce on 14 October 1216.", words: [["constable", "the officer in charge of a castle"]] }
      ], { engine: "explain", cfg: { title: "Rochester and Dover", hint: "Think about how castles fell or held.", cases: [
        { story: "How did the siege of Rochester Castle end?", slots: [
          SL("The siege began on...", "11 October 1215", [["11 October 1066", "time-direction"], ["11 June 1215", "number-swap"]], "11 October."),
          SL("A fire under the keep...", "brought down one corner", [["flooded it", "false-certainty"], ["built a wall", "false-certainty"]], "A corner fell."),
          SL("It fell mainly by...", "starvation", [["a big sea storm", "false-certainty"], ["a gift", "false-certainty"]], "Starvation."),
          SL("The date it fell was...", "30 November 1215", [["30 June 1215", "number-swap"], ["30 November 1066", "time-direction"]], "30 November.")] },
        { story: "What happened at Dover in 1216?", slots: [
          SL("The constable was...", "Hubert de Burgh", [["William Marshal", "person-swap"], ["Robert Fitzwalter", "person-swap"]], "Hubert de Burgh."),
          SL("He held the castle against...", "Prince Louis", [["King Philip alone", "person-swap"], ["King Harold", "person-swap"]], "Louis."),
          SL("Louis called a truce on...", "14 October 1216", [["14 October 1066", "time-direction"], ["14 June 1216", "number-swap"]], "14 October."),
          SL("The castle...", "did not fall that year", [["fell in a day", "false-certainty"], ["was sold", "false-certainty"]], "It held.")] }
      ] } }, [
        Q("When did the siege of Rochester begin?", "11 October 1215", [["11 October 1066", "time-direction"], ["11 June 1215", "number-swap"]], "11 October 1215.", "WIKI-BARONS"),
        Q("How did Rochester Castle fall?", "By starvation", [["By a great storm", "false-certainty"], ["By a gift", "false-certainty"]], "Starvation.", "WIKI-BARONS"),
        Q("When did Rochester fall?", "30 November 1215", [["30 June 1215", "number-swap"], ["30 November 1066", "time-direction"]], "30 November.", "WIKI-BARONS"),
        Q("Who held Dover Castle in 1216?", "Hubert de Burgh", [["William Marshal", "person-swap"], ["King Philip", "person-swap"]], "Hubert de Burgh.", "WIKI-BARONS"),
        Q("When did Louis call a truce at Dover?", "14 October 1216", [["14 October 1066", "time-direction"], ["14 June 1216", "number-swap"]], "14 October.", "WIKI-BARONS"),
        Q("What does besiege mean?", "To surround a place to capture it", [["To visit it kindly", "word-guess"], ["To paint it", "word-guess"]], "To surround.", "WIKI-BARONS", true)
      ]),
      lv(11, "connect", "the-war-ends", [
        { say: "Follow the war. In May 1216 Prince Louis of France landed in Kent. He entered London, and by July about a third of England was under his control.", svg: tpChain(["May 1216: Louis lands", "Enters London", "A third of England"]), fact: "Louis landed in Kent in May 1216. By July about a third of England was under his control.", words: [["invade", "to enter a land to take it"]] },
        { say: "Then John died on 19 October 1216 at Newark Castle. His son Henry III was only nine and was crowned at Gloucester on 28 October.", svg: tpChain(["19 Oct: John dies", "28 Oct: Henry crowned", "Aged nine"]), predict: P("How old was Henry III when crowned?", ["Nine", "Nineteen", "Ninety"], 0, "Nine."), fact: "John died on 19 October 1216. Nine-year-old Henry III was crowned at Gloucester Abbey on 28 October 1216.", words: [["crowned", "formally made king"]] },
        { say: "William Marshal ruled for the boy king. He reissued the charter on 12 November. Many barons came back to Henry's side.", svg: tpChain(["12 Nov: charter reissued", "Barons return", "Henry gains strength"]), fact: "William Marshal reissued Magna Carta on 12 November 1216 without clause 61 and won over most barons.", words: [["regent", "someone who rules for a young king"]] },
        { say: "In 1217 two victories ended the war: Lincoln on 20 May, and the sea battle of Sandwich on 24 August.", svg: tpChain(["20 May: Lincoln", "24 Aug: Sandwich", "Louis cannot fight on"]), predict: P("What ended Louis's chances?", ["Defeats at Lincoln and Sandwich", "A flood", "A new war in Spain"], 0, "Lincoln and Sandwich."), fact: "Marshal's side won at Lincoln on 20 May 1217. Hubert de Burgh won the Battle of Sandwich on 24 August 1217.", words: [["victory", "winning a fight"]] },
        { say: "On 11 September 1217 the Treaty of Lambeth ended it. Louis gave up his claim to the English crown, and the rebels paid 10,000 marks.", svg: tpChain(["11 Sep 1217: Lambeth", "Louis gives up", "War ends"]), fact: "In the Treaty of Lambeth on 11 September 1217, Louis gave up his claim and agreed never to attack England again.", words: [["claim", "a right to something you say is yours"]] }
      ], { engine: "predict", cfg: { title: "How the war ended", beats: [
        { say: "A prince from France arrives.", svg: tpChain(["1216", "?"]), reveal: tpChain(["1216", "Louis lands in Kent"]), predict: P("Who landed in Kent?", ["Prince Louis", "King Philip", "King Harold"], 0, "Prince Louis.") },
        { say: "The king dies, and his son is nine.", svg: tpChain(["19 Oct 1216", "?"]), reveal: tpChain(["19 Oct 1216", "John dies", "Henry III, aged 9"]), predict: P("Who became king?", ["Henry III", "Louis", "William Marshal"], 0, "Henry III.") },
        { say: "Two victories turn the war.", svg: tpChain(["1217", "?"]), reveal: tpChain(["1217", "Lincoln", "Sandwich", "Lambeth"]), predict: P("What ended the war on 11 September 1217?", ["The Treaty of Lambeth", "The Battle of Hastings", "Magna Carta"], 0, "Lambeth.") }
      ] } }, [
        Q("Where did Prince Louis land in May 1216?", "Kent", [["Wales", "place-swap"], ["Scotland", "place-swap"]], "Kent.", "WIKI-BARONS"),
        Q("When did John die?", "19 October 1216", [["19 October 1066", "time-direction"], ["19 June 1216", "number-swap"]], "19 October 1216.", "WIKI-JOHN"),
        Q("How old was Henry III when he was crowned?", "Nine", [["Nineteen", "number-swap"], ["Ninety", "number-swap"]], "Nine.", "WIKI-BARONS"),
        Q("Who ruled for the boy king?", "William Marshal", [["Hubert de Burgh", "person-swap"], ["Stephen Langton", "person-swap"]], "William Marshal.", "WIKI-BARONS"),
        Q("Which treaty ended the war on 11 September 1217?", "The Treaty of Lambeth", [["The Treaty of Runnymede", "word-guess"], ["The Treaty of Dover", "word-guess"]], "Lambeth.", "WIKI-BARONS"),
        Q("What is a regent?", "Someone who rules for a young king", [["A kind of castle", "word-guess"], ["A royal servant", "word-guess"]], "Rules for a child king.", "WIKI-BARONS", true)
      ]),
      lv(12, "synthesise", "what-we-know", [
        { say: "Sort what is well recorded from what is debated. Sealed on 15 June 1215. The Pope said it was void in August. John died on 19 October 1216. All are recorded.", svg: tpChain(["15 June 1215", "August 1215", "19 Oct 1216"]), fact: "Magna Carta was sealed on 15 June 1215, declared void in August, and John died on 19 October 1216.", words: [["recorded", "written down at the time"]] },
        { say: "But some things are debated. John's birth date is disputed. His character is argued over by historians.", svg: tpCards("Debated", [["Birth date", "1166 or|1167?"], ["Character", "Able or|cruel?"]]), predict: P("Which is disputed?", ["John's birth date", "That the charter was sealed in 1215", "That John died in 1216"], 0, "His birth date."), fact: "John's birth date and the historians' view of his character are disputed.", words: [["debate", "to argue different views"]] },
        { say: "And some popular ideas are myths. That it gave everyone rights is a later idea.", svg: tpCards("Myth", [["Myth", "Rights for|everyone"], ["Fact", "King and|barons"]]), fact: "Most historians now see the idea of a universal charter of rights as a myth created centuries later.", words: [["universal", "for everyone"]] },
        { say: "Put it together. John lost France and raised taxes. The barons rebelled and the charter was sealed. It failed, then war came, and it was reissued again and again.", svg: tpChain(["Losses and taxes", "Rebellion", "Charter sealed", "War", "Reissued"]), fact: "The charter failed at first, but it was reissued in 1216, 1217, 1225 and 1297, and was celebrated for its 800th anniversary in 2015.", words: [["legacy", "what is left behind for later times"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Recorded or debated?", hint: "Dated events are firm. Characters and later claims are argued.",
        bins: [{ id: "rec", label: "Well recorded" }, { id: "deb", label: "Debated or a myth" }],
        items: [{ id: "seal", label: "Sealed at Runnymede on 15 June 1215", icon: "paper", bin: "rec" }, { id: "void", label: "The Pope declared it void in August 1215", icon: "paper", bin: "rec" }, { id: "die", label: "John died on 19 October 1216", icon: "paper", bin: "rec" }, { id: "birth", label: "John's exact birth date", icon: "pen", bin: "deb" }, { id: "char", label: "Whether John was able or cruel", icon: "pen", bin: "deb" }, { id: "all", label: "That it gave rights to everyone", icon: "ruler", bin: "deb" }] }, SORTCFG) }, [
        Q("Which of these is well recorded?", "Magna Carta was sealed on 15 June 1215", [["John's exact birthday", "false-certainty"], ["That it gave everyone rights", "false-certainty"]], "Recorded.", "WIKI-MAGNA"),
        Q("Which is disputed?", "John's birth date", [["That Henry III was nine", "false-certainty"], ["That Runnymede is near Windsor", "false-certainty"]], "Disputed.", "WIKI-JOHN"),
        Q("What do most historians call the idea of a universal charter of rights?", "A later myth", [["Proven fact", "overclaim"], ["A royal order", "overclaim"]], "A myth.", "WIKI-MAGNA"),
        Q("In which year was the 800th anniversary?", "2015", [["2115", "number-swap"], ["1215", "number-swap"]], "2015.", "WIKI-MAGNA"),
        Q("Which treaty ended the First Barons' War?", "The Treaty of Lambeth", [["The Treaty of Hastings", "word-guess"], ["The Treaty of London 1066", "word-guess"]], "Lambeth.", "WIKI-BARONS"),
        Q("What does legacy mean?", "What is left behind for later times", [["A kind of sword", "word-guess"], ["A royal title", "word-guess"]], "What is left behind.", "WIKI-MAGNA", true)
      ])
    ]
  });
})();
