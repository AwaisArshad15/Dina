// The Battle of Britain (10 July to 31 October 1940). 12 levels. Prefix bp. Air defence and decisions; no casualty detail.

function bpRadarSVG(cap, n) {
  let s = tpBg(cap, "#d5dde6", "#9fae8a");
  s += '<path d="M10 176H390" stroke="' + INK + '" stroke-width="2.4"/>';
  let m = '<path d="M180 176L200 56L220 176M186 140H214M190 106H210M194 80H206" fill="none" stroke="' + INK + '" stroke-width="3"/><rect x="193" y="44" width="14" height="14" fill="#f0b429" stroke="' + INK + '" stroke-width="2.2"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + m + '</g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><path d="M236 70Q272 90 236 110M252 58Q304 90 252 122M268 46Q336 90 268 134" fill="none" stroke="#2f5fd0" stroke-width="2.6"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><text class="svgt" x="320" y="164" text-anchor="middle" style="font-size:12px">Warning: up to 80 miles</text></g>';
  return s + kCap(cap);
}

function bpPlaneSVG(cap, n) {
  let s = tpBg(cap, "#cfe0ee", "#a9c4a0");
  let f = '<path d="M90 110Q150 96 250 104L310 110L250 118Q150 124 90 110Z" fill="#6f7f5a" stroke="' + INK + '" stroke-width="2.6"/><path d="M170 108L150 62L196 106ZM170 114L150 160L196 116Z" fill="#6f7f5a" stroke="' + INK + '" stroke-width="2.4"/><path d="M250 104L270 80L282 106Z" fill="#6f7f5a" stroke="' + INK + '" stroke-width="2.2"/><ellipse cx="226" cy="104" rx="16" ry="7" fill="#dff0f7" stroke="' + INK + '" stroke-width="2"/><path d="M90 98V122" stroke="' + INK + '" stroke-width="3.4"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + f + '</g>';
  if (n >= 2) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><text class="svgt" x="200" y="190" text-anchor="middle" style="font-size:12px">A single-engine fighter</text></g>';
  return s + kCap(cap);
}

function bpRoomSVG(cap, n) {
  let s = tpBg(cap, "#d9d2c2", "#a79b84");
  let t = '<rect x="90" y="96" width="220" height="78" rx="8" fill="#e9e3d3" stroke="' + INK + '" stroke-width="2.6"/><path d="M110 112H290M110 134H290M110 156H290M150 100V170M200 100V170M250 100V170" stroke="#8a8f98" stroke-width="1.6"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + t + '</g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><rect x="136" y="120" width="14" height="10" fill="#c8432f" stroke="' + INK + '" stroke-width="1.8"/><rect x="214" y="142" width="14" height="10" fill="#2f5fd0" stroke="' + INK + '" stroke-width="1.8"/><rect x="262" y="116" width="14" height="10" fill="#f0b429" stroke="' + INK + '" stroke-width="1.8"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><text class="svgt" x="200" y="82" text-anchor="middle" style="font-size:12px">Filter Room map</text></g>';
  return s + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: a significant turning point in British history, for example the Battle of Britain, is a statutory unit (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "IWM-BOB", text: "Imperial War Museums, Battle of Britain: a major air campaign over southern England from 10 July to 31 October 1940; in August sustained attacks were launched on RAF airfields and radar stations, with Luftwaffe commander Hermann Goering aiming to eliminate Fighter Command (checked 22 Dec 2026).", url: "https://www.iwm.org.uk/history/battle-of-britain" },
    { id: "IWM-8THINGS", text: "Imperial War Museums, things you need to know: Fighter Command was established in July 1936 under Air Marshal Sir Hugh Dowding; the Dowding System brought together radar, ground defences and fighter aircraft; nearly 3,000 men of the RAF took part, those Churchill called The Few; most pilots were British but Fighter Command was an international force; on 15 September Fighter Command repelled another massive Luftwaffe assault (checked 22 Dec 2026).", url: "https://www.iwm.org.uk/history/second-world-war/battle-of-britain/things-you-need-to-know" },
    { id: "IWM-DOWDING", text: "Imperial War Museums, the Dowding System: the Luftwaffe attacked five radar stations on 12 August (Canterbury, Dover, Rye, Pevensey, Ventnor); the system combined radar with Royal Observer Corps reports and passed them through a chain of command (checked 22 Dec 2026).", url: "https://www.iwm.org.uk/history/second-world-war/battle-of-britain/dowding-system" },
    { id: "IWM-DSBB", text: "Imperial War Museums, the Dowding System and the Battle of Britain: the Germans disabled the radar stations for a day but they were quickly repaired; from 7 September the Luftwaffe targeted cities and towns (checked 22 Dec 2026).", url: "https://www.iwm.org.uk/history/the-dowding-system-and-the-battle-of-britain" },
    { id: "IWM-HUGH", text: "Imperial War Museums, how Hugh Dowding and the RAF won the Battle of Britain: radar could not look inland, so the Observer Corps tracked aircraft there; the Filter Room table used tokens showing height, number, direction and speed; Germany rarely targeted the radar stations, doubling the impact of the system (checked 22 Dec 2026).", url: "https://www.iwm.org.uk/history/second-world-war/battle-of-britain/how-hugh-dowding-and-the-raf-won-the-battle-of-britain" },
    { id: "IWM-WHATDS", text: "Imperial War Museums, what was the Dowding System: a chain of radar stations along the south and east coasts, called Chain Home, gave early warning of raids; intelligence passed to the Filter Room at Fighter Command Headquarters at Bentley Priory, the central hub of the system (checked 22 Dec 2026).", url: "https://www.iwm.org.uk/history/second-world-war/battle-of-britain/what-was-the-dowding-system" },
    { id: "IWM-RADAR", text: "Imperial War Museums, how radar changed the Second World War: by 1939 a chain of early warning stations had been built along the south and east coasts; radar could pick up aircraft at a range of 80 miles; the Chain Home masts were over 100 metres high (checked 22 Dec 2026).", url: "https://www.iwm.org.uk/history/second-world-war/battle-of-britain/how-radar-changed-the-second-world-war" },
    { id: "IWM-AIRCRAFT", text: "Imperial War Museums, iconic aircraft: the Hurricane was the most numerous of Fighter Command's aircraft, equipping 33 squadrons by September 1940; the Hurricane accounted for 656 German aircraft in the battle, more than the Spitfire (checked 22 Dec 2026).", url: "https://www.iwm.org.uk/history/9-iconic-aircraft-from-the-battle-of-britain" },
    { id: "RAF-BOB", text: "Royal Air Force, Battle of Britain: at the height of the battle the RAF had 749 fighter aircraft available against 2,550 Luftwaffe aircraft; about 30,000 mostly civilian volunteers worked as observers in a thousand posts; information went to Fighter Command Headquarters at Bentley Priory; the average age of an RAF pilot in 1940 was 20 (checked 22 Dec 2026).", url: "https://www.raf.mod.uk/battleofbritain/" },
    { id: "RAF-FEW", text: "Royal Air Force, history of the Battle of Britain: The Few were the 2,945 RAF aircrew who faced the Luftwaffe from July to October 1940 (checked 22 Dec 2026).", url: "https://raf.mod.uk/what-we-do/our-history/battle-of-britain/" },
    { id: "RAFM-BOB", text: "Royal Air Force Museum, Battle of Britain: the battle ran from 10 July to 31 October 1940; the Dowding System was an integrated reporting and communication network using the secret early-detection system of radar (checked 22 Dec 2026).", url: "https://www.rafmuseum.org.uk/documents/ALD-London/BoB_Secondary_2020.pdf" },
    { id: "RAF-DATES", text: "Royal Air Force Air Power Review: Dowding himself toyed with 8 August as a start date, closer to the German view, and said the battle for him began in autumn 1939, but the official dates are 10 July to 31 October 1940 (checked 22 Dec 2026).", url: "https://www.raf.mod.uk/what-we-do/centre-for-air-and-space-power-studies/aspr/apr-vol18-iss2-4-pdf/" },
    { id: "CHURCHILL-SOC", text: "International Churchill Society: on 18 June 1940 Churchill said the Battle of France was over and the Battle of Britain was about to begin; on 15 September 1940, Battle of Britain Day, the RAF destroyed a huge formation of Luftwaffe over London and the south, forcing Hitler to postpone plans to invade (checked 22 Dec 2026).", url: "https://winstonchurchill.org/churchill-central/storyline/battle-of-britain-2/" },
    { id: "PARL-FEW", text: "UK Parliament Living Heritage, Churchill the orator: on 20 August 1940 Churchill paid tribute in the House of Commons to the fighter pilots and bomber crews (Hansard, 5th series, volume 364) (checked 22 Dec 2026).", url: "https://webtest.parliament.uk/about/living-heritage/transformingsociety/private-lives/yourcountry/collections/churchillexhibition/churchill-the-orator/human-conflict" },
    { id: "EBSCO-BOB", text: "EBSCO research starter, Battle of Britain: Dowding's Fighter Command had only about 700 front-line fighter aircraft; the RAF's two single-engine fighters were the Spitfire and the Hurricane, the latter about three fifths of the total (checked 22 Dec 2026, secondary source).", url: "https://ebsco.com/research-starters/military-history-and-science/battle-britain" },
    { id: "NWWM-FEW", text: "National WWII Museum, The (Not So) Few: as the battle began in July 1940 Dowding had about 768 aircraft under his charge, of which only 520 were considered battleworthy (checked 22 Dec 2026).", url: "https://www.nationalww2museum.org/node/117467" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "his-battleofbritain", subject: "social", year: 5, strand: "A turning point: the Battle of Britain", title: "The Battle of Britain", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "bob-place-and-time", [
        { say: "You are at Bentley Priory in north-west London. This is the headquarters of RAF Fighter Command. The year is 1940 and an air battle is going on over southern England.", svg: bpRoomSVG("Fighter Command HQ", 2), fact: "Information gathered by radar and the Observer Corps went to RAF Fighter Command Headquarters at Bentley Priory (Royal Air Force).", words: [["RAF", "the Royal Air Force, Britain's air force"]] },
        { say: "The Battle of Britain was an air campaign fought over southern England from 10 July to 31 October 1940.", svg: tpChain(["10 July 1940", "Battle of Britain", "31 October 1940"]), predict: P("When did the Battle of Britain start?", ["10 July 1940", "10 July 1914", "10 July 1966"], 0, "10 July 1940."), fact: "The Battle of Britain was a major air campaign fought over the skies of southern England from 10 July to 31 October 1940 (Imperial War Museums).", words: [["campaign", "a series of actions in a war"]] },
        { say: "It was fought in the air, between the German air force, the Luftwaffe, and the Royal Air Force, with RAF Fighter Command defending Britain.", svg: tpChain(["Luftwaffe attacks", "RAF Fighter Command defends", "Over southern England"]), fact: "The Battle of Britain was an air battle between the German Luftwaffe and the British Royal Air Force and allies during the Second World War (Royal Air Force Museum).", words: [["Luftwaffe", "the German air force"]] },
        { say: "Find 1940 on the ribbon, after the 1936 start of television and before today.", draw: function (el) { return drawRibbon(el, { from: 1900, to: 2026, ids: ["victorians", "leisure", "battleofbritain", "today"], focus: "battleofbritain" }); }, fact: "Fighter Command was established in July 1936.", words: [["ribbon", "a long strip that shows time"]] }
      ], { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the strip.", cases: [
        { story: "When and where was the Battle of Britain?", slots: [
          SL("It began in...", "July 1940", [["July 1914", "number-swap"], ["July 1066", "time-direction"]], "July 1940."),
          SL("It ended on...", "31 October 1940", [["31 October 1914", "number-swap"], ["31 October 1066", "time-direction"]], "31 October."),
          SL("It was fought over...", "southern England", [["northern Scotland", "place-swap"], ["the Atlantic only", "place-swap"]], "Southern England."),
          SL("It was fought mainly...", "in the air", [["on the sea", "place-swap"], ["on castle walls", "place-swap"]], "In the air.")] },
        { story: "Who was on each side?", slots: [
          SL("The defenders were the...", "Royal Air Force", [["Royal Navy", "person-swap"], ["Metropolitan Police", "person-swap"]], "RAF."),
          SL("The attackers were the...", "Luftwaffe", [["Home Guard", "person-swap"], ["Marine Police", "person-swap"]], "Luftwaffe."),
          SL("The defenders' command was...", "Fighter Command", [["Detective Branch", "person-swap"], ["Fire Brigade", "person-swap"]], "Fighter Command."),
          SL("Its headquarters were at...", "Bentley Priory", [["Scotland Yard", "place-swap"], ["Alexandra Palace", "place-swap"]], "Bentley Priory.")] }
      ] } }, [
        Q("On what date did the Battle of Britain begin?", "10 July 1940", [["10 July 1914", "number-swap"], ["10 July 1966", "number-swap"]], "10 July 1940.", "IWM-BOB"),
        Q("On what date did the Battle of Britain end?", "31 October 1940", [["31 October 1914", "number-swap"], ["31 October 1966", "number-swap"]], "31 October 1940.", "IWM-BOB"),
        Q("Over which part of Britain was it fought?", "Southern England", [["Northern Scotland", "place-swap"], ["Wales only", "place-swap"]], "Southern England.", "IWM-BOB"),
        Q("What was the German air force called?", "The Luftwaffe", [["The Home Guard", "person-swap"], ["The Royal Navy", "person-swap"]], "The Luftwaffe.", "RAFM-BOB"),
        Q("Where was RAF Fighter Command headquartered?", "Bentley Priory", [["Scotland Yard", "place-swap"], ["Hyde Park", "place-swap"]], "Bentley Priory.", "RAF-BOB"),
        Q("What is a campaign?", "A series of actions in a war", [["A kind of plane", "word-guess"], ["A type of radio", "word-guess"]], "A series of actions.", "IWM-BOB", true)
      ]),
      lv(2, "observe", "warning-and-fighting", [
        { say: "Britain's defence had two jobs. First, warning: find the enemy early. Second, fighting: meet them in the air.", svg: tpChain(["Warning", "Fighting"]), fact: "The Dowding System brought together technology such as radar, ground defences and fighter aircraft into a unified system of defence (Imperial War Museums).", words: [["defence", "protecting a place from attack"]] },
        { say: "Chain Home was a chain of radar stations along the south and east coasts. Their tall masts could pick up aircraft at a range of 80 miles.", svg: bpRadarSVG("Chain Home radar", 2), predict: P("How far could radar see?", ["80 miles", "8 miles", "800 miles"], 0, "80 miles."), fact: "Radar could pick up incoming enemy aircraft at a range of 80 miles (Imperial War Museums).", words: [["radar", "a machine that finds aircraft by sending out radio waves"]] },
        { say: "The Observer Corps watched the sky from posts across the country. About 30,000 mostly civilian volunteers worked in a thousand posts.", svg: tpCards("Observer Corps", [["Volunteers", "About|30,000"], ["Posts", "About|1,000"]]), fact: "Mostly civilian volunteers, 30,000 people worked as observers in a thousand observation posts across the UK (Royal Air Force).", words: [["observer", "a person who watches and reports"]] },
        { say: "Hurricanes and Spitfires did the fighting. The Hurricane was the most numerous and equipped 33 squadrons by September 1940.", svg: bpPlaneSVG("Fighter planes", 2), fact: "The Hurricane was the most numerous of RAF Fighter Command's aircraft, equipping 33 squadrons by September 1940 (Imperial War Museums).", words: [["squadron", "a unit of aircraft and the people who fly them"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Warning or fighting?", hint: "Which job did each part do?",
        bins: [{ id: "warn", label: "Warning" }, { id: "fight", label: "Fighting" }],
        items: [{ id: "radar", label: "Chain Home radar stations", icon: "waves", bin: "warn" }, { id: "obs", label: "Observer Corps posts", icon: "home", bin: "warn" }, { id: "filt", label: "The Filter Room at Bentley Priory", icon: "paper", bin: "warn" }, { id: "hur", label: "Hawker Hurricane fighters", icon: "block", bin: "fight" }, { id: "spit", label: "Supermarine Spitfire fighters", icon: "pen", bin: "fight" }, { id: "pil", label: "Fighter pilots in the air", icon: "ruler", bin: "fight" }] }, SORTCFG) }, [
        Q("What was Chain Home?", "A chain of radar stations", [["A line of castles", "word-guess"], ["A police force", "word-guess"]], "Radar stations.", "IWM-WHATDS"),
        Q("How far could Chain Home radar pick up aircraft?", "80 miles", [["8 miles", "number-swap"], ["800 miles", "number-swap"]], "80 miles.", "IWM-RADAR"),
        Q("About how many Observer Corps volunteers were there?", "About 30,000", [["About 300", "number-swap"], ["About 300,000", "number-swap"]], "About 30,000.", "RAF-BOB"),
        Q("Which aircraft was most numerous in Fighter Command?", "The Hurricane", [["The Spitfire", "material-guess"], ["The Halifax", "material-guess"]], "The Hurricane.", "IWM-AIRCRAFT"),
        Q("How many squadrons did the Hurricane equip by September 1940?", "33", [["3", "number-swap"], ["333", "number-swap"]], "33.", "IWM-AIRCRAFT"),
        Q("What is radar?", "A machine that finds aircraft using radio waves", [["A kind of plane", "word-guess"], ["A type of map", "word-guess"]], "Finds aircraft by radio waves.", "IWM-RADAR", true)
      ]),
      lv(3, "infer", "why-warning-mattered", [
        { say: "The RAF had far fewer fighters than the Luftwaffe had aircraft. At the height of the battle there were 749 RAF fighters against 2,550 Luftwaffe aircraft.", svg: tpBars("Aircraft", [["Luftwaffe", 2550, "#c8432f"], ["RAF fighters", 749, "#2f5fd0"]], 2700, ""), fact: "At the height of the Battle of Britain, the RAF had only 749 fighter aircraft available, against 2,550 Luftwaffe aircraft (Royal Air Force).", words: [["available", "ready to be used"]] },
        { say: "With fewer planes, the RAF needed to know where and when the raids would come, so fighters could meet them quickly.", svg: tpChain(["Fewer fighters", "Early warning", "Fighters meet raids"]), predict: P("What helped a smaller force?", ["Early warning", "A bigger castle", "Free tickets"], 0, "Early warning."), fact: "Radar gave air defences early warning of German attacks (Imperial War Museums).", words: [["early warning", "news of danger before it arrives"]] },
        { say: "On 12 August the Luftwaffe attacked five radar stations. They were disabled for a day but quickly repaired, so the warning system kept working.", svg: tpPlaces("Radar stations hit, 12 August", [["Canterbury", 190, 60, "l", "#2f5fd0"], ["Dover", 270, 80, "r", "#2f5fd0"], ["Rye", 250, 120, "r", "#2f5fd0"], ["Pevensey", 220, 150, "l", "#2f5fd0"], ["Ventnor", 120, 170, "l", "#2f5fd0"]]), predict: P("What happened to the radar stations?", ["They were repaired quickly", "They were never used again", "They were moved to London"], 0, "Repaired quickly."), fact: "The Luftwaffe attacked five radar stations on 12 August: Canterbury, Dover, Rye, Pevensey and Ventnor. They were quickly repaired (Imperial War Museums).", words: [["repair", "to fix something that is broken"]] },
        { say: "Germany did not see how important the system was and rarely targeted the radar stations again.", svg: tpChain(["Radar attacked once", "Germany moves on", "System keeps working"]), fact: "The impact of the Dowding System was doubled by Germany's failure to see its importance (Imperial War Museums).", words: [["target", "something aimed at"]] }
      ], { engine: "predict", cfg: { title: "Why warning mattered", beats: [
        { say: "The RAF has fewer fighters.", svg: tpChain(["749 against 2,550", "?"]), reveal: tpChain(["749 against 2,550", "Fewer fighters", "Need early warning"]), predict: P("What did the RAF need most?", ["Early warning", "More castles", "Longer holidays"], 0, "Early warning.") },
        { say: "The Luftwaffe hits radar stations.", svg: tpChain(["12 August", "?"]), reveal: tpChain(["12 August", "Five radar stations hit", "Repaired quickly"]), predict: P("What happened next?", ["Repairs began", "Radar was forgotten", "The war ended"], 0, "Repairs.") },
        { say: "Germany turns to other targets.", svg: tpChain(["Later in August", "?"]), reveal: tpChain(["Later in August", "Attacks move on", "From 7 September cities"]), predict: P("What did the Luftwaffe target from 7 September?", ["Cities and towns", "Only radar", "Only ships"], 0, "Cities and towns.") }
      ] } }, [
        Q("How many RAF fighters were available at the height of the battle?", "749", [["74", "number-swap"], ["7,490", "number-swap"]], "749.", "RAF-BOB"),
        Q("How many Luftwaffe aircraft were there against them?", "2,550", [["255", "number-swap"], ["25,500", "number-swap"]], "2,550.", "RAF-BOB"),
        Q("How many radar stations did the Luftwaffe attack on 12 August?", "Five", [["Fifteen", "number-swap"], ["One", "number-swap"]], "Five.", "IWM-DOWDING"),
        Q("What happened to those stations?", "They were quickly repaired", [["They were never repaired", "overclaim"], ["They were replaced by castles", "overclaim"]], "Quickly repaired.", "IWM-DSBB"),
        Q("What did the Luftwaffe target from 7 September?", "Cities and towns", [["Only castles", "false-certainty"], ["Only ships", "false-certainty"]], "Cities and towns.", "IWM-DSBB"),
        Q("What does early warning mean?", "News of danger before it arrives", [["A kind of plane", "word-guess"], ["A medal", "word-guess"]], "News before it arrives.", "IWM-RADAR", true)
      ]),
      lv(4, "evidence", "check-the-bob-claims", [
        { say: "Claim one: the Spitfire shot down the most German aircraft. The Imperial War Museums say the Hurricane accounted for 656 German aircraft, more than the Spitfire.", svg: tpCards("Claim one", [["Claim", "Spitfire shot|down most"], ["Evidence", "Hurricane:|656"]], ["#8a8f98", "#2f5fd0"]), predict: P("Which fighter shot down more, according to the museum?", ["The Hurricane", "The Spitfire"], 0, "The Hurricane."), fact: "The Hurricane accounted for 656 German aircraft during the Battle of Britain, more than the Spitfire (Imperial War Museums).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: the British had more planes than Germany. At the height of the battle the RAF had 749 fighters against 2,550 Luftwaffe aircraft.", svg: tpBars("Aircraft", [["Luftwaffe", 2550, "#c8432f"], ["RAF fighters", 749, "#2f5fd0"]], 2700, ""), fact: "At the height of the Battle of Britain the RAF had only 749 fighters, against 2,550 Luftwaffe aircraft (Royal Air Force).", words: [["evidence", "facts that help show something is true"]] },
        { say: "Claim three: all the pilots were British. The museum says most were British but Fighter Command was an international force.", svg: tpCards("Claim three", [["Claim", "All pilots|British"], ["Evidence", "International|force"]], ["#8a8f98", "#17856b"]), fact: "While most of the pilots were British, Fighter Command was an international force (Imperial War Museums).", words: [["international", "from many countries"]] },
        { say: "Claim four: radar alone won the battle. The museum says you could argue radar needed Dowding's system to work.", svg: tpChain(["Radar", "Observer Corps and phones", "Fighters sent up"]), fact: "Without Dowding's system, radar could just have been a scientific quirk (Imperial War Museums).", words: [["system", "parts that work together"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Ravi says: The Spitfire shot down more German aircraft than the Hurricane.", "Is Ravi right?", "No, the Hurricane accounted for 656, more than the Spitfire", [["Yes, the Spitfire did", "overclaim"], ["Yes, they were equal", "overclaim"]], "The Hurricane.", "IWM-AIRCRAFT"),
        CL("Leila says: The RAF had more fighters than the Luftwaffe had aircraft.", "Is Leila right?", "No, the RAF had 749 fighters against 2,550 Luftwaffe aircraft", [["Yes, far more", "overclaim"], ["Yes, the same number", "overclaim"]], "749 against 2,550.", "RAF-BOB"),
        CL("Tom says: Every pilot in Fighter Command was British.", "Is Tom right?", "No, most were British but it was an international force", [["Yes, all were British", "overclaim"], ["Yes, only English", "overclaim"]], "An international force.", "IWM-8THINGS")
      ] } }, [
        Q("How many German aircraft did the Hurricane account for?", "656", [["65", "number-swap"], ["6,560", "number-swap"]], "656.", "IWM-AIRCRAFT"),
        Q("Which fighter accounted for more?", "The Hurricane", [["The Spitfire", "material-guess"], ["The Stuka", "material-guess"]], "The Hurricane.", "IWM-AIRCRAFT"),
        Q("Was Fighter Command made up only of British pilots?", "No, it was an international force", [["Yes, only British", "overclaim"], ["Yes, only English", "overclaim"]], "International force.", "IWM-8THINGS"),
        Q("Who did the RAF have fewer fighters than?", "The Luftwaffe had aircraft", [["The Royal Navy had ships", "person-swap"], ["The police had officers", "person-swap"]], "The Luftwaffe.", "RAF-BOB"),
        Q("What might radar have been without Dowding's system?", "A scientific quirk", [["A castle", "false-certainty"], ["A winning plan on its own", "false-certainty"]], "A scientific quirk.", "IWM-DOWDING"),
        Q("What is a claim?", "A statement that something is true", [["A kind of plane", "word-guess"], ["A type of medal", "word-guess"]], "A statement.", "IWM-AIRCRAFT", true)
      ]),
      lv(5, "explain", "how-the-system-worked", [
        { say: "Chain Home radar saw the raid coming. It sent the news to the Filter Room at Bentley Priory.", svg: bpRadarSVG("Step one: radar", 2), fact: "Intelligence on incoming raids was passed to the Filter Room at Fighter Command Headquarters at Bentley Priory, the central hub of the Dowding System (Imperial War Museums).", words: [["filter", "to sort out what matters"]] },
        { say: "The Observer Corps watched once the aircraft crossed the coast, because radar could not look inland. Their reports also went to Bentley Priory.", svg: tpChain(["Radar at the coast", "Observer posts inland", "Reports to Bentley Priory"]), predict: P("Who tracked aircraft once they reached land?", ["The Observer Corps", "The Navy", "The police"], 0, "The Observer Corps."), fact: "On arrival to British shores, Luftwaffe aircraft were tracked by the Observer Corps (Royal Air Force).", words: [["inland", "away from the coast"]] },
        { say: "At Bentley Priory the reports were checked and put on a map. Speed was crucial. The information was passed by telephone to groups across the country.", svg: bpRoomSVG("The map table", 2), fact: "They checked the information and circulated this by phone to RAF Groups across the country (Royal Air Force).", words: [["circulate", "to pass round"]] },
        { say: "Controllers then sent fighters up to meet the raid. The whole chain worked together as one system.", svg: tpChain(["Radar", "Observers", "Filter Room", "Controllers", "Fighters"]), predict: P("What came last in the chain?", ["Fighters sent up", "Radar", "Observers"], 0, "Fighters sent up."), fact: "The system combined radar intelligence with reports from the Royal Observer Corps through a chain of command, allowing controllers to direct fighter pilots quickly (Imperial War Museums).", words: [["controller", "a person who directs others"]] }
      ], { engine: "explain", cfg: { title: "How the system worked", hint: "Follow the chain.", cases: [
        { story: "How did a raid get from the coast to the fighters?", slots: [
          SL("First, the raid was seen by...", "Chain Home radar", [["the Home Guard", "person-swap"], ["the police", "person-swap"]], "Radar."),
          SL("News went to the Filter Room at...", "Bentley Priory", [["Scotland Yard", "place-swap"], ["Hampton Court", "place-swap"]], "Bentley Priory."),
          SL("Information was sent on by...", "telephone", [["email", "time-direction"], ["television", "time-direction"]], "Telephone."),
          SL("Fighters were then...", "sent up to meet the raid", [["sent home", "false-certainty"], ["turned off", "false-certainty"]], "Sent up.")] },
        { story: "Who watched the sky once aircraft crossed the coast?", slots: [
          SL("They were the...", "Observer Corps", [["Marine Police", "person-swap"], ["Detective Branch", "person-swap"]], "Observer Corps."),
          SL("Most were...", "civilian volunteers", [["generals", "person-swap"], ["kings", "person-swap"]], "Civilian volunteers."),
          SL("They worked in about...", "a thousand posts", [["ten posts", "number-swap"], ["a million posts", "number-swap"]], "A thousand posts."),
          SL("Their reports went to...", "Bentley Priory", [["Alexandra Palace", "place-swap"], ["the Tower", "place-swap"]], "Bentley Priory.")] }
      ] } }, [
        Q("Where did intelligence on raids go?", "The Filter Room at Bentley Priory", [["The Tower of London", "place-swap"], ["Hyde Park", "place-swap"]], "Filter Room.", "IWM-WHATDS"),
        Q("How was the information passed to RAF groups?", "By phone", [["By television", "time-direction"], ["By email", "time-direction"]], "By phone.", "RAF-BOB"),
        Q("Who tracked aircraft that reached land?", "The Observer Corps", [["The Metropolitan Police", "person-swap"], ["The Marine Police", "person-swap"]], "Observer Corps.", "RAF-BOB"),
        Q("What was the name of the Chain Home radar network?", "Chain Home", [["Chain Away", "word-guess"], ["Long Chain", "word-guess"]], "Chain Home.", "IWM-WHATDS"),
        Q("What does it mean to circulate information?", "To pass it round", [["To hide it", "word-guess"], ["To forget it", "word-guess"]], "To pass it round.", "RAF-BOB"),
        Q("What is a controller?", "A person who directs others", [["A kind of plane", "word-guess"], ["A type of radio", "word-guess"]], "Someone who directs.", "IWM-DOWDING", true)
      ]),
      lv(6, "compare", "battle-numbers", [
        { say: "At the height of the battle the RAF had 749 fighters. The Luftwaffe had 2,550 aircraft.", svg: tpBars("Aircraft", [["Luftwaffe", 2550, "#c8432f"], ["RAF fighters", 749, "#2f5fd0"]], 2700, ""), fact: "The RAF had only 749 fighter aircraft available, against 2,550 Luftwaffe aircraft (Royal Air Force).", words: [["compare", "to look at how things are alike or different"]] },
        { say: "The Observer Corps had about 30,000 volunteers in a thousand posts.", svg: tpBars("Observer Corps, about", [["Volunteers", 30000, "#17856b"], ["Posts", 1000, "#8a4a9e"]], 32000, ""), fact: "30,000 people worked as observers in a thousand observation posts (Royal Air Force).", words: [["volunteer", "a person who helps without being paid"]] },
        { say: "Nearly 3,000 RAF aircrew took part. The Royal Air Force gives 2,945. They are known as The Few.", svg: tpCards("The Few", [["IWM", "Nearly 3,000"], ["RAF", "2,945"]], ["#2f5fd0", "#17856b"]), predict: P("Why 'The Few'?", ["Few people compared with the size of the task", "They all wore the same hat", "They worked in one room"], 0, "A small number."), fact: "The Few were the 2,945 RAF aircrew who faced the Luftwaffe from July to October 1940 (Royal Air Force).", words: [["aircrew", "the people who fly an aircraft"]] },
        { say: "The average age of an RAF pilot in 1940 was 20.", svg: tpBars("Average pilot age", [["Years", 20, "#8a4a9e"]], 30, ""), fact: "The average age of an RAF pilot in 1940 was 20 (Royal Air Force).", words: [["average", "the middle value of a set of numbers"]] }
      ], { engine: "explain", cfg: { title: "The battle in numbers", hint: "Use the bars.", cases: [
        { story: "How did the two air forces compare?", slots: [
          SL("RAF fighters at the height were...", "749", [["74", "number-swap"], ["7,490", "number-swap"]], "749."),
          SL("Luftwaffe aircraft were...", "2,550", [["255", "number-swap"], ["25,500", "number-swap"]], "2,550."),
          SL("So the Luftwaffe had...", "more aircraft", [["fewer aircraft", "time-direction"], ["the same number", "time-direction"]], "More."),
          SL("The RAF still won because of...", "its system as well as planes", [["luck only", "false-certainty"], ["only radar", "false-certainty"]], "The system.")] },
        { story: "Who were The Few?", slots: [
          SL("They were RAF...", "aircrew", [["bakers", "person-swap"], ["sailors", "person-swap"]], "Aircrew."),
          SL("The RAF gives their number as...", "2,945", [["294", "number-swap"], ["29,450", "number-swap"]], "2,945."),
          SL("Their average age was...", "20", [["2", "number-swap"], ["60", "number-swap"]], "20."),
          SL("Churchill called them...", "The Few", [["The Many", "word-guess"], ["The Brave Ones", "word-guess"]], "The Few.")] }
      ] } }, [
        Q("How many Luftwaffe aircraft were there at the height of the battle?", "2,550", [["255", "number-swap"], ["25,500", "number-swap"]], "2,550.", "RAF-BOB"),
        Q("How many RAF aircrew does the RAF give as The Few?", "2,945", [["294", "number-swap"], ["29,450", "number-swap"]], "2,945.", "RAF-FEW"),
        Q("How old was the average RAF pilot in 1940?", "20", [["2", "number-swap"], ["60", "number-swap"]], "20.", "RAF-BOB"),
        Q("About how many Observer Corps volunteers worked in the posts?", "30,000", [["300", "number-swap"], ["3,000,000", "number-swap"]], "30,000.", "RAF-BOB"),
        Q("Who called the airmen 'The Few'?", "Winston Churchill", [["Robert Peel", "person-swap"], ["Queen Victoria", "person-swap"]], "Churchill.", "IWM-8THINGS"),
        Q("What does average mean?", "The middle value of a set of numbers", [["The biggest number", "word-guess"], ["The first number", "word-guess"]], "The middle value.", "RAF-BOB", true)
      ]),
      lv(7, "calculate", "battle-sums", [
        { say: "749 RAF fighters against 2,550 Luftwaffe aircraft. 2,550 minus 749 is 1,801 more Luftwaffe aircraft.", svg: tpBars("Aircraft", [["Luftwaffe", 2550, "#c8432f"], ["RAF fighters", 749, "#2f5fd0"]], 2700, ""), predict: P("What is 2,550 minus 749?", ["1,801", "1,811", "1,701"], 0, "1,801."), fact: "749 RAF fighters against 2,550 Luftwaffe aircraft (Royal Air Force).", words: [["subtract", "to take one number away from another"]] },
        { say: "The Observer Corps had about 30,000 volunteers in a thousand posts. 30,000 divided by 1,000 is 30 people for each post.", svg: tpChain(["30,000 people", "1,000 posts", "30 each"]), predict: P("What is 30,000 divided by 1,000?", ["30", "300", "3"], 0, "30."), fact: "30,000 people worked as observers in a thousand observation posts.", words: [["divide", "to share equally"]] },
        { say: "Fighter Command was established in 1936 and the battle was in 1940. 1940 minus 1936 is 4 years.", svg: tpChain(["1936", "4 years", "1940"]), predict: P("What is 1940 minus 1936?", ["4", "14", "40"], 0, "4."), fact: "Fighter Command was established in July 1936; the Battle of Britain was in 1940.", words: [["established", "set up"]] },
        { say: "Radar could see 80 miles. Twice that would be 160 miles. 80 times 2 is 160.", svg: tpChain(["80 miles", "times 2", "160 miles"]), predict: P("What is 80 times 2?", ["160", "82", "800"], 0, "160."), fact: "Radar could pick up incoming enemy aircraft at a range of 80 miles.", words: [["double", "to make twice as big"]] },
        { say: "The Hurricane accounted for 656 German aircraft and the Hurricane equipped 33 squadrons by September. 3 times 33 squadrons would be 99.", svg: tpChain(["33 squadrons", "times 3", "99 squadrons"]), predict: P("What is 3 times 33?", ["99", "36", "66"], 0, "99."), fact: "The Hurricane equipped 33 squadrons by September 1940.", words: [["multiply", "to add the same number again and again"]] }
      ], { engine: "predict", cfg: { title: "Battle sums", beats: [
        { say: "How many more Luftwaffe aircraft?", svg: tpChain(["2,550 minus 749", "?"]), reveal: tpChain(["2,550 minus 749", "1,801 more"]), predict: P("How many more?", ["1,801", "1,811", "1,701"], 0, "1,801.") },
        { say: "People for each observer post.", svg: tpChain(["30,000 divided by 1,000", "?"]), reveal: tpChain(["30,000 divided by 1,000", "30 each"]), predict: P("How many each?", ["30", "300", "3"], 0, "30.") },
        { say: "Years from Fighter Command to the battle.", svg: tpChain(["1936 to 1940", "?"]), reveal: tpChain(["1936 to 1940", "4 years"]), predict: P("How many years?", ["4", "14", "40"], 0, "4.") }
      ] } }, [
        Q("What is 2,550 minus 749?", "1,801", [["1,811", "calc-slip"], ["1,701", "calc-slip"]], "1,801.", "RAF-BOB"),
        Q("What is 30,000 divided by 1,000?", "30", [["300", "calc-slip"], ["3", "calc-slip"]], "30.", "RAF-BOB"),
        Q("What is 1940 minus 1936?", "4", [["14", "calc-slip"], ["40", "calc-slip"]], "4.", "IWM-8THINGS"),
        Q("What is 80 times 2?", "160", [["82", "calc-slip"], ["800", "calc-slip"]], "160.", "IWM-RADAR"),
        Q("What is 3 times 33?", "99", [["36", "calc-slip"], ["66", "calc-slip"]], "99.", "IWM-AIRCRAFT"),
        Q("What does divide mean?", "To share equally", [["To add up", "word-guess"], ["To hide", "word-guess"]], "To share equally.", "RAF-BOB", true)
      ]),
      lv(8, "interpret", "turning-points", [
        { say: "In August the Luftwaffe attacked RAF airfields and radar stations. Goering aimed to eliminate Fighter Command.", svg: tpChain(["August", "Airfields and radar attacked", "Goering's aim"]), fact: "In August, sustained attacks were launched on RAF airfields and radar stations, with Luftwaffe commander Hermann Goering aiming to eliminate Fighter Command (Imperial War Museums).", words: [["airfield", "a place where aircraft take off and land"]] },
        { say: "On 20 August Churchill paid tribute to the airmen in the House of Commons. They became known as The Few.", svg: tpChain(["20 August 1940", "House of Commons", "Tribute to the airmen"]), fact: "On 20 August 1940 Churchill paid tribute in the House of Commons to the fighter pilots and bomber crews (UK Parliament).", words: [["tribute", "words or actions that show respect"]] },
        { say: "From 7 September the Luftwaffe targeted cities and towns. The RAF's airfields and radar had room to recover.", svg: tpChain(["7 September", "Cities and towns targeted", "RAF recovers elsewhere"]), predict: P("What did the Luftwaffe target from 7 September?", ["Cities and towns", "Only radar", "Only ports"], 0, "Cities and towns."), fact: "From 7 September the Luftwaffe targeted cities and towns (Imperial War Museums).", words: [["recover", "to get better after a hard time"]] },
        { say: "On 15 September, Battle of Britain Day, Fighter Command repelled a massive Luftwaffe assault over London and the south. Hitler postponed plans to invade.", svg: tpChain(["15 September", "Assault repelled", "Invasion postponed"]), fact: "On 15 September the RAF destroyed a huge formation of Luftwaffe over London and the south, forcing Hitler to postpone plans to invade Britain (International Churchill Society).", words: [["postpone", "to move to a later time"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Before or after 7 September?", hint: "Put the events in the right period.",
        bins: [{ id: "bef", label: "Before 7 September" }, { id: "aft", label: "From 7 September" }],
        items: [{ id: "rad", label: "Five radar stations attacked on 12 August", icon: "waves", bin: "bef" }, { id: "aif", label: "Sustained attacks on airfields in August", icon: "block", bin: "bef" }, { id: "spe", label: "Churchill's tribute on 20 August", icon: "pen", bin: "bef" }, { id: "cit", label: "Cities and towns targeted", icon: "home", bin: "aft" }, { id: "bbd", label: "Battle of Britain Day, 15 September", icon: "paper", bin: "aft" }, { id: "inv", label: "Hitler postpones the invasion", icon: "ruler", bin: "aft" }] }, SORTCFG) }, [
        Q("What did the Luftwaffe attack in August?", "Airfields and radar stations", [["Only castles", "false-certainty"], ["Only villages", "false-certainty"]], "Airfields and radar.", "IWM-BOB"),
        Q("Who aimed to eliminate Fighter Command?", "Hermann Goering", [["Hugh Dowding", "person-swap"], ["Winston Churchill", "person-swap"]], "Goering.", "IWM-BOB"),
        Q("On what date did Churchill pay tribute in the House of Commons?", "20 August 1940", [["20 August 1914", "number-swap"], ["20 August 1966", "number-swap"]], "20 August 1940.", "PARL-FEW"),
        Q("What did the Luftwaffe do from 7 September?", "Targeted cities and towns", [["Stopped all flying", "overclaim"], ["Attacked only ships", "overclaim"]], "Cities and towns.", "IWM-DSBB"),
        Q("What is the date now remembered as Battle of Britain Day?", "15 September", [["15 August", "number-swap"], ["5 September", "number-swap"]], "15 September.", "CHURCHILL-SOC"),
        Q("What does postpone mean?", "To move to a later time", [["To cancel forever", "word-guess"], ["To hurry up", "word-guess"]], "A later time.", "CHURCHILL-SOC", true)
      ]),
      lv(9, "distinguish", "when-sources-differ", [
        { say: "Sources differ on the number of RAF fighters. The RAF gives 749 available at the height. The EBSCO study guide gives about 700 front-line fighters. The National WWII Museum gives about 768 in July, of which 520 were battleworthy.", svg: tpCards("RAF fighters", [["RAF", "749"], ["EBSCO", "about 700"], ["WWII Museum", "768 and 520"]], ["#2f5fd0", "#17856b", "#c8761f"]), predict: P("Do all sources give the same number?", ["No", "Yes"], 0, "No."), fact: "749 (Royal Air Force); about 700 front-line (EBSCO); about 768 with 520 battleworthy in July (National WWII Museum).", words: [["source", "where information comes from"]] },
        { say: "The size of The Few also differs. The Imperial War Museums say nearly 3,000. The RAF says 2,945.", svg: tpCards("The Few", [["IWM", "Nearly 3,000"], ["RAF", "2,945"]], ["#2f5fd0", "#17856b"]), fact: "Nearly 3,000 men of the RAF took part (Imperial War Museums); the 2,945 RAF aircrew (Royal Air Force).", words: [["nearly", "almost"]] },
        { say: "Even the dates are a choice. The official dates are 10 July to 31 October 1940. Dowding himself thought of 8 August as a start date, and said the battle began for him in autumn 1939.", svg: tpChain(["Official: 10 July", "Dowding: 8 August", "Dowding: autumn 1939"]), fact: "Dowding toyed with 8 August, but settled for 10 July; the official dates are 10 July to 31 October 1940 (Royal Air Force Air Power Review).", words: [["official", "decided by those in charge"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Zara says: Every source gives exactly 749 RAF fighters.", "Is Zara right?", "No, other sources give about 700 or about 768", [["Yes, all of them", "overclaim"], ["Yes, 7,490", "number-swap"]], "Numbers differ.", "EBSCO-BOB"),
        CL("Finn says: The Few means exactly 3,000 people.", "Is Finn right?", "No, the figures are nearly 3,000 or 2,945", [["Yes, exactly 3,000", "overclaim"], ["Yes, exactly 30,000", "number-swap"]], "Nearly 3,000 or 2,945.", "RAF-FEW"),
        CL("Maya says: The battle officially started on 8 August.", "Is Maya right?", "No, the official dates are 10 July to 31 October 1940", [["Yes, 8 August", "overclaim"], ["Yes, autumn 1939", "overclaim"]], "10 July is official.", "RAF-DATES")
      ] } }, [
        Q("What is the official start date of the Battle of Britain?", "10 July 1940", [["8 August 1940", "time-direction"], ["10 July 1914", "number-swap"]], "10 July 1940.", "RAF-DATES"),
        Q("What number of RAF aircrew does the RAF give for The Few?", "2,945", [["294", "number-swap"], ["29,450", "number-swap"]], "2,945.", "RAF-FEW"),
        Q("How many RAF fighters were available at the height, according to the RAF?", "749", [["74", "number-swap"], ["7,490", "number-swap"]], "749.", "RAF-BOB"),
        Q("How many battleworthy aircraft does the National WWII Museum give for July?", "520", [["52", "number-swap"], ["5,200", "number-swap"]], "520.", "NWWM-FEW"),
        Q("What does it mean when two sources give different numbers?", "They may count different things or times", [["One is always lying", "overclaim"], ["Numbers change by themselves", "overclaim"]], "Different counting.", "NWWM-FEW"),
        Q("What does official mean?", "Decided by those in charge", [["Chosen by a pilot", "word-guess"], ["Written in pencil", "word-guess"]], "Decided by those in charge.", "RAF-DATES", true)
      ]),
      lv(10, "imagine", "a-day-at-bentley-priory", [
        { say: "Imagine being an Observer Corps volunteer in 1940. You watch the sky from a post and report what you see by phone.", svg: tpChain(["Watch the sky", "Phone in a report", "Reaches Bentley Priory"]), fact: "Mostly civilian volunteers, 30,000 people worked as observers in a thousand observation posts across the UK.", words: [["report", "to tell what you saw"]] },
        { say: "Now imagine the Filter Room at Bentley Priory. Reports from many places arrive, and each is checked and placed on a map.", svg: bpRoomSVG("The Filter Room", 2), predict: P("What happened to each report?", ["It was checked and placed on a map", "It was thrown away", "It was printed in a newspaper"], 0, "Checked and mapped."), fact: "The Filter Room at Bentley Priory took in the different streams of information and tokens on the table showed height, number, direction and speed (Imperial War Museums).", words: [["token", "a small marker on a map"]] },
        { say: "A pilot in a Hurricane or Spitfire was told where to fly. The average age of a pilot in 1940 was 20.", svg: bpPlaneSVG("A fighter pilot", 2), fact: "The average age of an RAF pilot in 1940 was 20 (Royal Air Force).", words: [["pilot", "a person who flies an aircraft"]] },
        { say: "Everyone had a part: observers, radar operators, controllers, pilots and the ground crews who kept the aircraft ready.", svg: tpChain(["Observers", "Radar operators", "Controllers", "Pilots", "Ground crews"]), fact: "The pilots of RAF Fighter Command were supported by a vast network of ground crew (Imperial War Museums).", words: [["ground crew", "the people who look after aircraft on the ground"]] }
      ], { engine: "explain", cfg: { title: "A day at Bentley Priory", hint: "Use what you learned.", cases: [
        { story: "Who did what in the system?", slots: [
          SL("Observers watched the...", "sky from posts", [["sea from ships", "place-swap"], ["roads from cars", "place-swap"]], "Sky from posts."),
          SL("The Filter Room put reports on a...", "map", [["calendar", "word-guess"], ["menu", "word-guess"]], "A map."),
          SL("Controllers told fighters...", "where to fly", [["where to park", "word-guess"], ["what to eat", "word-guess"]], "Where to fly."),
          SL("Ground crews kept aircraft...", "ready", [["asleep", "word-guess"], ["hidden", "word-guess"]], "Ready.")] },
        { story: "Who were the pilots?", slots: [
          SL("The average age was...", "20", [["2", "number-swap"], ["60", "number-swap"]], "20."),
          SL("Most were...", "British", [["French", "person-swap"], ["Roman", "person-swap"]], "British."),
          SL("Fighter Command was also...", "an international force", [["only one town", "overclaim"], ["only one family", "overclaim"]], "International."),
          SL("Churchill called them...", "The Few", [["The Many", "word-guess"], ["The Great Eight", "word-guess"]], "The Few.")] }
      ] } }, [
        Q("What did the Observer Corps volunteers do?", "Watched the sky and reported", [["Flew the fighters", "person-swap"], ["Ran the radio shows", "person-swap"]], "Watched and reported.", "RAF-BOB"),
        Q("What was shown on tokens in the Filter Room?", "Height, number, direction and speed", [["Names of pilots", "false-certainty"], ["Weather in Spain", "false-certainty"]], "Height, number, direction, speed.", "IWM-HUGH"),
        Q("What was the average age of an RAF pilot?", "20", [["2", "number-swap"], ["60", "number-swap"]], "20.", "RAF-BOB"),
        Q("Who supported the pilots on the ground?", "A vast network of ground crew", [["The Metropolitan Police", "person-swap"], ["The Royal Navy only", "person-swap"]], "Ground crew.", "IWM-8THINGS"),
        Q("Was Fighter Command only British?", "No, it was an international force", [["Yes, only British", "overclaim"], ["Yes, only Welsh", "overclaim"]], "International.", "IWM-8THINGS"),
        Q("What is a token on a map?", "A small marker", [["A kind of plane", "word-guess"], ["A type of radio", "word-guess"]], "A small marker.", "IWM-HUGH", true)
      ]),
      lv(11, "connect", "from-1936-to-1940", [
        { say: "Preparation began years before the battle. Fighter Command was established in July 1936 under Dowding.", svg: tpChain(["1936: Fighter Command", "Dowding in charge", "?"]), fact: "In July 1936, RAF Fighter Command was established under the leadership of Air Marshal Sir Hugh Dowding (Imperial War Museums).", words: [["prepare", "to get ready"]] },
        { say: "By 1939 a chain of radar stations had been built along the south and east coasts.", svg: tpChain(["1936", "1939: radar chain built", "1940: battle"]), predict: P("What had been built by 1939?", ["Chain Home radar stations", "Television stations", "A new castle"], 0, "Chain Home."), fact: "By the outbreak of the Second World War in 1939, a chain of early warning radar stations had already been built (Imperial War Museums).", words: [["outbreak", "the start of something bad"]] },
        { say: "In June 1940 Churchill said the Battle of France was over and the Battle of Britain was about to begin.", svg: tpChain(["June 1940", "Battle of France over", "Battle of Britain next"]), fact: "On 18 June 1940 Churchill announced the Battle of France was over and the Battle of Britain was about to begin (International Churchill Society).", words: [["announce", "to say publicly"]] },
        { say: "The Battle of Britain ended on 31 October 1940. Hitler's invasion plans had been postponed. Preparation, radar and a connected system had mattered.", svg: tpChain(["1936", "1939", "1940: battle", "31 October: end"]), predict: P("What came first?", ["Fighter Command in 1936", "Battle of Britain Day", "Churchill's tribute"], 0, "1936."), fact: "The Battle of Britain was fought from 10 July to 31 October 1940.", words: [["in order", "one after another by date"]] }
      ], { engine: "predict", cfg: { title: "From 1936 to 1940", beats: [
        { say: "A new command is set up.", svg: tpChain(["1936", "?"]), reveal: tpChain(["1936", "Fighter Command", "Dowding in charge"]), predict: P("Who led it?", ["Hugh Dowding", "Robert Peel", "Elizabeth Fry"], 0, "Dowding.") },
        { say: "A chain of radar is built.", svg: tpChain(["By 1939", "?"]), reveal: tpChain(["By 1939", "Chain Home radar", "Along south and east coasts"]), predict: P("Where were the stations?", ["South and east coasts", "Wales only", "Inland only"], 0, "South and east coasts.") },
        { say: "The battle begins.", svg: tpChain(["10 July 1940", "?"]), reveal: tpChain(["10 July 1940", "Battle of Britain begins", "Ends 31 October"]), predict: P("When did it end?", ["31 October 1940", "10 July 1940", "15 September 1940"], 0, "31 October 1940.") }
      ] } }, [
        Q("In which year was Fighter Command established?", "1936", [["1963", "number-swap"], ["1639", "number-swap"]], "1936.", "IWM-8THINGS"),
        Q("Who led Fighter Command?", "Sir Hugh Dowding", [["Winston Churchill", "person-swap"], ["Robert Peel", "person-swap"]], "Dowding.", "IWM-8THINGS"),
        Q("What had been built along the coasts by 1939?", "A chain of radar stations", [["A line of castles", "false-certainty"], ["A new railway", "false-certainty"]], "Radar stations.", "IWM-RADAR"),
        Q("What did Churchill say on 18 June 1940?", "The Battle of Britain was about to begin", [["The war was over", "overclaim"], ["The Battle of Britain was over", "time-direction"]], "About to begin.", "CHURCHILL-SOC"),
        Q("When did the Battle of Britain end?", "31 October 1940", [["31 October 1914", "number-swap"], ["15 September 1940", "time-direction"]], "31 October 1940.", "IWM-BOB"),
        Q("What does prepare mean?", "To get ready", [["To give up", "word-guess"], ["To forget", "word-guess"]], "To get ready.", "IWM-RADAR", true)
      ]),
      lv(12, "synthesise", "recorded-or-debated", [
        { say: "Some things are well recorded. The battle ran from 10 July to 31 October 1940. Fighter Command was established in July 1936. Churchill spoke on 20 August 1940.", svg: tpChain(["July 1936", "10 July 1940", "20 August 1940", "15 September 1940"]), fact: "Fighter Command was established in July 1936; the battle ran 10 July to 31 October 1940; Churchill's tribute was on 20 August 1940.", words: [["recorded", "written down at the time"]] },
        { say: "Some numbers differ between sources: RAF fighters (749, about 700 or about 768) and the number of The Few (nearly 3,000 or 2,945).", svg: tpCards("Differing", [["RAF fighters", "749, about 700,|or 768"], ["The Few", "Nearly 3,000|or 2,945"]], ["#c8761f", "#c8761f"]), predict: P("How should you write the RAF fighter count?", ["About 700 to 770", "Exactly 749, no doubt"], 0, "About 700 to 770."), fact: "749 (Royal Air Force); about 700 (EBSCO); about 768 (National WWII Museum).", words: [["about", "close to, not exact"]] },
        { say: "Some questions are debated. Was it radar, Dowding's system or the pilots that mattered most? The museum says you could argue it either way.", svg: tpChain(["Radar", "Dowding's system", "Pilots and crews"]), fact: "You could equally argue that without radar Britain could have lost; and that without Dowding's system radar could have been a scientific quirk (Imperial War Museums).", words: [["debate", "to discuss different views"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Recorded or differing?", hint: "Dates are firm. Counts and causes differ.",
        bins: [{ id: "rec", label: "Well recorded" }, { id: "deb", label: "Differs or debated" }],
        items: [{ id: "dat", label: "The official dates, 10 July to 31 October 1940", icon: "paper", bin: "rec" }, { id: "fc", label: "Fighter Command established in July 1936", icon: "paper", bin: "rec" }, { id: "spe", label: "Churchill's tribute on 20 August 1940", icon: "paper", bin: "rec" }, { id: "num", label: "The exact number of RAF fighters", icon: "ruler", bin: "deb" }, { id: "few", label: "The exact number of The Few", icon: "pen", bin: "deb" }, { id: "why", label: "Which of radar, the system or pilots mattered most", icon: "beads", bin: "deb" }] }, SORTCFG) }, [
        Q("Which of these is well recorded?", "The official dates of the battle", [["The exact RAF fighter count", "false-certainty"], ["Which factor mattered most", "false-certainty"]], "Dates are recorded.", "RAFM-BOB"),
        Q("Which differs between sources?", "The number of RAF fighters", [["The year Fighter Command began", "false-certainty"], ["The date of Churchill's tribute", "false-certainty"]], "Counts differ.", "NWWM-FEW"),
        Q("Who led Fighter Command?", "Sir Hugh Dowding", [["Hermann Goering", "person-swap"], ["Winston Churchill", "person-swap"]], "Dowding.", "IWM-8THINGS"),
        Q("What did Churchill's tribute honour?", "The airmen who defended Britain", [["The railway builders", "false-certainty"], ["The first police", "false-certainty"]], "The airmen.", "PARL-FEW"),
        Q("What was debated, according to the museum?", "Whether radar or Dowding's system mattered more", [["The year of the battle", "false-certainty"], ["The name of the battle", "false-certainty"]], "Radar or the system.", "IWM-DOWDING"),
        Q("What does debated mean?", "People argue about it", [["Everyone agrees", "false-certainty"], ["It is carved in stone", "word-guess"]], "People argue.", "IWM-DOWDING", true)
      ])
    ]
  });
})();
