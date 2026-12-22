// Crime and punishment through time (Anglo-Saxons to 1923, anchored on 1829). 12 levels. Prefix pc.

function pcConstableSVG(cap, n) {
  let s = tpBg(cap, "#dfe6ee", "#b9c0a8");
  s += '<path d="M10 168H390" stroke="' + INK + '" stroke-width="2.4"/>';
  let f = '<rect x="176" y="86" width="48" height="66" rx="8" fill="#2f4a7a" stroke="' + INK + '" stroke-width="2.4"/><circle cx="200" cy="72" r="14" fill="#f0c9a0" stroke="' + INK + '" stroke-width="2.4"/><rect x="184" y="40" width="32" height="26" fill="#1d2b3a" stroke="' + INK + '" stroke-width="2"/><rect x="178" y="62" width="44" height="6" rx="2" fill="#1d2b3a"/><rect x="180" y="150" width="16" height="18" fill="#1d2b3a"/><rect x="204" y="150" width="16" height="18" fill="#1d2b3a"/>';
  for (let i = 0; i < 3; i++) f += '<circle cx="200" cy="' + (96 + i * 14) + '" r="2.6" fill="#f0b429"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + f + '</g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><rect x="236" y="96" width="9" height="44" rx="4" fill="#8a5a2a" stroke="' + INK + '" stroke-width="2" transform="rotate(14 240 118)"/><text class="svgt" x="290" y="124" text-anchor="middle" style="font-size:12px">Truncheon</text></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><rect x="128" y="104" width="22" height="14" rx="3" fill="#8a5a2a" stroke="' + INK + '" stroke-width="2"/><path d="M140 118V134" stroke="' + INK + '" stroke-width="3"/><text class="svgt" x="100" y="150" text-anchor="middle" style="font-size:12px">Rattle</text></g>';
  return s + kCap(cap);
}

function pcShipSVG(cap, n) {
  let s = tpBg(cap, "#cfe3ee", "#7fb6d6");
  s += '<path d="M0 142Q50 132 100 142T200 142T300 142T400 142V210H0Z" fill="#4a93c0" opacity=".85"/>';
  let h = '<path d="M90 130H300L276 158H116Z" fill="#8a5a2a" stroke="' + INK + '" stroke-width="2.4"/><path d="M200 130V46" stroke="' + INK + '" stroke-width="3"/><path d="M200 52Q250 70 236 118H200Z" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.2"/><path d="M200 60Q156 80 166 118H200Z" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.2"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + h + '</g>';
  if (n === 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><text class="svgt" x="200" y="190" text-anchor="middle" style="font-size:12px">Hougoumont, 1868</text></g>';
  if (n >= 2) s += '<g data-seq="1/3" data-rise="6" data-ms="560"><text class="svgt" x="200" y="190" text-anchor="middle" style="font-size:12px">England to Australia: about eight months</text></g>';
  return s + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: a theme in British history that extends knowledge beyond 1066, such as crime and punishment, is a statutory unit (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "LM-MET", text: "London Museum, Metropolitan Police from 1829 to today: Home Secretary Robert Peel argued that a full-time, paid police force coordinating across the city was the solution; in 1829 Peel's Metropolitan Police Bill became law, creating the Met, headquartered at Scotland Yard in Whitehall; it covered most of London but not the City of London, which still has its own force; the first officers were given top hats, a truncheon and a rattle; when they first appeared police officers were attacked and abused (checked 22 Dec 2026).", url: "https://www.londonmuseum.org.uk/collections/london-stories/metropolitan-police-from-1829-to-today/" },
    { id: "LM-METSTREET", text: "London Museum, the Metropolitan Police on London's streets: the top hat and blue coat were the original uniform, styled to show the public that officers were not soldiers or government spies (checked 22 Dec 2026).", url: "https://londonmuseum.org.uk/collections/london-stories/metropolitan-police-londons-streets" },
    { id: "MET-TIME", text: "Metropolitan Police timeline: 1796 Marine Police founded at Wapping to police trade on the Thames; 1829 Sir Robert Peel formed the Metropolitan Police under two Commissioners, divided into seventeen divisions; 1842 the Met formed a Detective Branch; 1919 the first female Met officers went on patrol, without the power of arrest until 1923 (checked 22 Dec 2026).", url: "https://www.met.police.uk/police-forces/metropolitan-police/areas/about-us/about-the-met/met-museums-archives/timeline/" },
    { id: "TNA-PEEL", text: "The National Archives blog, Peel's police: Peel's Act for Improving the Police in and near the Metropolis received royal assent on 19 June 1829; Peel established the Metropolitan Police on 29 September 1829; by 1851 there were more than 13,000 police officers across Britain (checked 22 Dec 2026).", url: "https://blog.nationalarchives.gov.uk/peels-police-raw-lobsters-blue-devils/" },
    { id: "TNA-PEELERS", text: "The National Archives, the Metropolitan Police, its creation and records: the force formed on 29 September 1829; its officers were known as Peelers after Robert Peel (checked 22 Dec 2026).", url: "https://media.nationalarchives.gov.uk/index.php/the-metropolitan-police-its-creation-and-records-of-service/" },
    { id: "LM-FRY", text: "London Museum, Elizabeth Fry: in 1813 a friend suggested that Fry visit the women's section of Newgate Prison; the London Museum gives her visit as 1814; she was shocked at the conditions and offered the women moral and religious lessons; Quaker women traditionally wore a white muslin cap (checked 22 Dec 2026).", url: "https://www.londonmuseum.org.uk/collections/london-stories/elizabeth-fry/" },
    { id: "NMA-PEAKS", text: "National Museum of Australia, convict transportation: between 1788 and 1868 more than 162,000 convicts were transported to Australia, of whom approximately 25,000 were women; in 1833, the peak year, 7,000 arrived; many, including most women, were sentenced for stealing food and clothing; they were sent to work and once free could own land (checked 22 Dec 2026).", url: "https://digital-classroom.nma.gov.au/defining-moments/convict-transportation-peaks" },
    { id: "NMA-LAST", text: "National Museum of Australia, the last convicts: on 9 January 1868 the Hougoumont arrived at Fremantle with 269 convicts, the last sent to Australia, ending about 80 years of transportation (checked 22 Dec 2026).", url: "https://digital-classroom.nma.gov.au/defining-moments/convict-transportation-ends" },
    { id: "NMA-MEET", text: "National Museum of Australia, meet the convicts: convict transportation to New South Wales ended in 1840 and to Tasmania in 1853; Western Australia took convicts from 1850 until 1868 (checked 22 Dec 2026).", url: "https://digital-classroom.nma.gov.au/node/1574" },
    { id: "NLA-FLEET", text: "National Library of Australia, First Fleet: transportation began in 1788 when the First Fleet arrived at Sydney Cove after an eight-month journey (checked 22 Dec 2026).", url: "https://www.library.gov.au/learn/digital-classroom/first-contacts/first-fleet" },
    { id: "SLNSW-CONV", text: "State Library of New South Wales, the convict experience: it gives 165,000 convicts transported from 1788 to 1868 (checked 22 Dec 2026).", url: "https://www.sl.nsw.gov.au/stories/convict-experience" },
    { id: "EBSCO-AS", text: "EBSCO research starter, Anglo-Saxon law: communities were organised into tithings and hundreds with local courts; freemen were divided into groups of ten called a tithing and a group of ten tithings was the hundred; restitution was a key part of the system (checked 22 Dec 2026, secondary source).", url: "https://ebsco.com/research-starters/law/anglo-saxon-law" },
    { id: "GRESHAM-WERGELD", text: "Gresham College, Wergeld: crime and the compensation culture in medieval England: compensation for victims of crime is nothing new, and in Anglo-Saxon times there was an array of local courts, from hundred and borough courts to the shire court (checked 22 Dec 2026).", url: "https://gresham.ac.uk/node/12038" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "his-crime", subject: "social", year: 5, strand: "Britain after 1066: crime and punishment", title: "Crime and punishment", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "crime-place-and-time", [
        { say: "You are in Great Scotland Yard in Whitehall, London, on 29 September 1829. The first Metropolitan Police officers are starting work.", svg: pcConstableSVG("The first police", 0), fact: "The Metropolitan Police was formed on 29 September 1829 (The National Archives).", words: [["police", "people paid to keep order and catch criminals"]] },
        { say: "This is one story about how Britain dealt with crime. It begins with the Anglo-Saxons and runs past 1829 to 1923.", svg: tpStrip("Years AD", 400, 1950, [["Anglo-Saxon law", 450, 1066, "#8a4a9e"], ["Police and transportation", 1788, 1923, "#17856b"]], [["1066", 1066], ["1829", 1829]]), predict: P("In which year did the Met start?", ["1829", "1066", "1923"], 0, "1829."), fact: "Anglo-Saxon law covers about the fifth century to the late eleventh century.", words: [["crime", "an act that breaks the law"]] },
        { say: "Punishment is what happens to someone found to have broken the law. Ideas about punishment have changed a great deal.", svg: tpChain(["Crime", "Court decides", "Punishment"]), fact: "Ideas about how to deal with crime changed over the centuries, from compensation to police forces and prisons.", words: [["punishment", "what happens to someone who breaks the law"]] },
        { say: "Find 1829 on the ribbon, between the Stuarts and the Victorians.", draw: function (el) { return drawRibbon(el, { from: 1600, to: 1900, ids: ["stuarts", "crime", "victorians"], focus: "crime" }); }, fact: "Robert Peel's Act received royal assent on 19 June 1829.", words: [["ribbon", "a long strip that shows time"]] }
      ], { engine: "explain", cfg: { title: "Where and when?", hint: "Look at the strip.", cases: [
        { story: "Where did police work begin in 1829?", slots: [
          SL("The Metropolitan Police began in...", "1829", [["1289", "number-swap"], ["1923", "time-direction"]], "1829."),
          SL("Its headquarters were at...", "Scotland Yard in Whitehall", [["the Tower of London", "place-swap"], ["Newgate Prison", "place-swap"]], "Scotland Yard."),
          SL("It was founded by...", "Robert Peel", [["Elizabeth Fry", "person-swap"], ["Queen Victoria", "person-swap"]], "Robert Peel."),
          SL("The city was...", "London", [["York", "place-swap"], ["Sydney", "place-swap"]], "London.")] },
        { story: "How far back does this story go?", slots: [
          SL("Anglo-Saxon law dates from about the fifth century to the...", "late eleventh century", [["nineteenth century", "time-direction"], ["twentieth century", "time-direction"]], "Late eleventh."),
          SL("The Normans came in...", "1066", [["1829", "time-direction"], ["1923", "time-direction"]], "1066."),
          SL("Police began in...", "1829", [["1066", "time-direction"], ["1485", "time-direction"]], "1829."),
          SL("So police came after the Anglo-Saxons by...", "many centuries", [["a few days", "time-direction"], ["no time", "time-direction"]], "Many centuries.")] }
      ] } }, [
        Q("In which year was the Metropolitan Police formed?", "1829", [["1289", "number-swap"], ["1923", "time-direction"]], "1829.", "TNA-PEEL"),
        Q("On what date was the Met formed?", "29 September 1829", [["29 September 1066", "time-direction"], ["29 September 1923", "number-swap"]], "29 September 1829.", "TNA-PEEL"),
        Q("Where were the first headquarters?", "Scotland Yard in Whitehall", [["The Tower of London", "place-swap"], ["Newgate Prison", "place-swap"]], "Scotland Yard.", "LM-MET"),
        Q("Who formed the Metropolitan Police?", "Sir Robert Peel", [["Elizabeth Fry", "person-swap"], ["Joseph Bazalgette", "person-swap"]], "Peel.", "MET-TIME"),
        Q("What were the first officers nicknamed after Peel?", "Peelers", [["Roundheads", "person-swap"], ["Cavaliers", "person-swap"]], "Peelers.", "TNA-PEELERS"),
        Q("What does punishment mean?", "What happens to someone who breaks the law", [["A kind of uniform", "word-guess"], ["A type of court building", "word-guess"]], "What happens after breaking the law.", "TNA-PEEL", true)
      ]),
      lv(2, "observe", "keeping-order", [
        { say: "Before the Normans, communities in Anglo-Saxon England kept order together. Freemen were divided into groups of ten called tithings.", svg: tpCards("Anglo-Saxon groups", [["Tithing", "Ten|freemen"], ["Hundred", "Ten|tithings"]]), fact: "Freemen were divided into groups of ten, called a tithing. A group of ten tithings was known as the hundred (EBSCO).", words: [["tithing", "a group of ten freemen"]] },
        { say: "If someone was harmed, compensation could be paid to the victim. This idea of paying back is called restitution.", svg: tpChain(["A crime", "Pay the victim", "Peace restored"]), predict: P("What went to the victim?", ["Compensation", "A castle", "A crown"], 0, "Compensation."), fact: "Compensation for victims of a crime is nothing new. Restitution was a key part of the Anglo-Saxon system.", words: [["compensation", "payment to make up for harm"]] },
        { say: "There were local courts at different levels, from hundred and borough courts up to the shire court.", svg: tpChain(["Hundred court", "Borough court", "Shire court"]), fact: "In Anglo-Saxon times there was an array of local courts, from hundred and borough courts to the court of the shire (Gresham College).", words: [["shire", "an old name for a county"]] },
        { say: "Jump to 1829. Robert Peel's police were full time and paid. The first officers were given a top hat, a truncheon and a rattle.", svg: pcConstableSVG("A Peeler, 1829", 2), fact: "As well as their top hats, the first officers were given a truncheon and a rattle (London Museum).", words: [["truncheon", "a short stick carried by a police officer"]] },
        { say: "The blue coat and top hat were chosen to show that police were not soldiers.", svg: pcConstableSVG("Not soldiers", 0), fact: "The top hat and blue coat were styled to show the public that these weren't soldiers or government spies.", words: [["uniform", "special clothes worn by a group"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Anglo-Saxon or 1829?", hint: "Which way of keeping order belongs to which time?",
        bins: [{ id: "as", label: "Anglo-Saxon England" }, { id: "met", label: "Peel's police, 1829" }],
        items: [{ id: "tit", label: "Freemen grouped in tithings of ten", icon: "beads", bin: "as" }, { id: "hun", label: "Hundred and shire courts", icon: "home", bin: "as" }, { id: "com", label: "Compensation paid to the victim", icon: "paper", bin: "as" }, { id: "paid", label: "A full-time, paid police force", icon: "pen", bin: "met" }, { id: "hat", label: "Top hat, truncheon and rattle", icon: "block", bin: "met" }, { id: "yar", label: "Headquarters at Scotland Yard", icon: "ruler", bin: "met" }] }, SORTCFG) }, [
        Q("How many freemen were in a tithing?", "Ten", [["One hundred", "number-swap"], ["Two", "number-swap"]], "Ten.", "EBSCO-AS"),
        Q("How many tithings made a hundred?", "Ten", [["Two", "number-swap"], ["One hundred", "number-swap"]], "Ten.", "EBSCO-AS"),
        Q("What was compensation paid to?", "The victim", [["The king only", "false-certainty"], ["The judge", "false-certainty"]], "The victim.", "GRESHAM-WERGELD"),
        Q("What were the first police officers given besides a top hat?", "A truncheon and a rattle", [["A sword and a shield", "false-certainty"], ["A horse and a lance", "false-certainty"]], "Truncheon and rattle.", "LM-MET"),
        Q("Why were blue coats and top hats chosen?", "To show police were not soldiers", [["To hide from the public", "false-certainty"], ["To look like knights", "false-certainty"]], "Not soldiers.", "LM-METSTREET"),
        Q("What is compensation?", "Payment to make up for harm", [["A kind of court", "word-guess"], ["A type of hat", "word-guess"]], "Payment to make up for harm.", "GRESHAM-WERGELD", true)
      ]),
      lv(3, "infer", "why-police", [
        { say: "In the early 1800s London had no single police force. Peel, the Home Secretary, argued for a full-time, paid police force working across the city.", svg: tpChain(["No single force", "Peel's argument", "Full-time paid police"]), fact: "Home Secretary Robert Peel argued that a full-time, paid police force coordinating across the city was the solution (London Museum).", words: [["Home Secretary", "the government minister in charge of law and order"]] },
        { say: "Some policing already existed. The Marine Police were founded at Wapping in 1796 to protect trade on the Thames.", svg: tpStrip("Years AD", 1790, 1835, [["Marine Police", 1796, 1829, "#2f5fd0"], ["The Met", 1829, 1835, "#17856b"]], [["1796", 1796], ["1829", 1829]]), predict: P("Where were the Marine Police founded?", ["Wapping", "Whitehall", "Newgate"], 0, "Wapping."), fact: "In 1796 the Marine Police were founded at Wapping to police trade on the Thames (Metropolitan Police timeline).", words: [["trade", "buying and selling goods"]] },
        { say: "The new force was split into seventeen divisions, run by two Commissioners.", svg: tpCards("1829 organisation", [["Commissioners", "Two"], ["Divisions", "Seventeen"]]), predict: P("How many divisions were there?", ["Seventeen", "Seven", "Seventy"], 0, "Seventeen."), fact: "In 1829 Peel formed the Metropolitan Police under two Commissioners and divided it into seventeen divisions.", words: [["division", "a part of a larger force"]] },
        { say: "The new police were not welcomed by everyone. At first officers were attacked and abused.", svg: tpChain(["New police", "Mistrust", "Attacked and abused"]), fact: "When they first appeared on the streets, police officers were attacked and abused (London Museum).", words: [["mistrust", "to not feel sure someone can be relied on"]] }
      ], { engine: "predict", cfg: { title: "Why a police force?", beats: [
        { say: "London needs order across the whole city.", svg: tpChain(["Order needed", "?"]), reveal: tpChain(["Order needed", "Peel's idea", "Paid full-time police"]), predict: P("Who made the plan?", ["Robert Peel", "Elizabeth Fry", "Queen Victoria"], 0, "Peel.") },
        { say: "Before 1829 there was a river force.", svg: tpChain(["1796", "?"]), reveal: tpChain(["1796", "Marine Police", "Thames trade guarded"]), predict: P("What did the Marine Police guard?", ["Trade on the Thames", "The Tower", "A castle"], 0, "Trade on the Thames.") },
        { say: "The first officers walked the streets.", svg: tpChain(["1829", "?"]), reveal: tpChain(["1829", "Mistrust at first", "Officers abused"]), predict: P("How were they treated at first?", ["Some were attacked and abused", "Everyone cheered", "Nobody noticed"], 0, "Attacked and abused.") }
      ] } }, [
        Q("Who argued for a full-time, paid police force?", "Robert Peel", [["Joseph Paxton", "person-swap"], ["Abraham Darby", "person-swap"]], "Peel.", "LM-MET"),
        Q("When were the Marine Police founded?", "1796", [["1796 BC", "time-direction"], ["1926", "number-swap"]], "1796.", "MET-TIME"),
        Q("Where were the Marine Police founded?", "Wapping", [["Whitehall", "place-swap"], ["Hyde Park", "place-swap"]], "Wapping.", "MET-TIME"),
        Q("How many divisions did the Met have in 1829?", "Seventeen", [["Seven", "number-swap"], ["Seventy", "number-swap"]], "Seventeen.", "MET-TIME"),
        Q("How were the first officers treated?", "Some were attacked and abused", [["Everyone welcomed them", "overclaim"], ["They were not seen", "overclaim"]], "Attacked and abused.", "LM-MET"),
        Q("What is a division?", "A part of a larger force", [["A type of hat", "word-guess"], ["A kind of court", "word-guess"]], "A part.", "MET-TIME", true)
      ]),
      lv(4, "evidence", "check-the-police-claims", [
        { say: "Claim one: the Met covered the whole of London.", svg: tpCards("Claim one", [["Claim", "The Met covered|all of London"], ["Check", "Not the City|of London"]]), fact: "The Met became responsible for most of London, but not the City of London, which still has its own force today (London Museum).", words: [["City of London", "the old square mile, with its own police force"]] },
        { say: "Claim two: the first officers were called Peelers because of Robert Peel.", svg: tpChain(["Robert Peel", "Founded the force", "Officers called Peelers"]), predict: P("Why Peelers?", ["After Robert Peel", "After Peel Castle", "After a bird"], 0, "After Robert Peel."), fact: "Officers were known as Peelers after Robert Peel, who introduced the force (The National Archives).", words: [["nickname", "a name given to someone by other people"]] },
        { say: "Claim three: everyone welcomed the new police. The museum says officers were attacked and abused at first.", svg: tpCards("Claim three", [["Claim", "Everyone|welcomed them"], ["Evidence", "Attacked and|abused"]], ["#8a8f98", "#c8432f"]), fact: "Soon after the Met's establishment there were criticisms of both its officers and Peel (The National Archives).", words: [["criticism", "saying what you think is wrong"]] },
        { say: "Claim four: police only worked in London. But by 1851 there were more than 13,000 police officers across Britain.", svg: tpBars("Police in 1851", [["Across Britain, over", 13000, "#2f5fd0"]], 14000, ""), fact: "By 1851 there were more than 13,000 police officers across Britain (The National Archives).", words: [["across Britain", "in many places in the country"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Dev says: The Met covered the City of London too.", "Is Dev right?", "No, the City of London kept its own force", [["Yes, all of London", "overclaim"], ["Yes, only the City", "overclaim"]], "The City had its own force.", "LM-MET"),
        CL("Sam says: Police existed only in London in 1851.", "Is Sam right?", "No, there were over 13,000 across Britain", [["Yes, only in London", "overclaim"], ["Yes, only in Wales", "overclaim"]], "Over 13,000 across Britain.", "TNA-PEEL"),
        CL("Ana says: The police were named Bobbies after Elizabeth Fry.", "Is Ana right?", "No, Peelers came from Robert Peel's name", [["Yes, after Fry", "person-swap"], ["Yes, after Victoria", "person-swap"]], "After Peel.", "TNA-PEELERS")
      ] } }, [
        Q("Did the Met cover the City of London?", "No, the City kept its own force", [["Yes, it covered all of it", "overclaim"], ["Yes, but only at night", "overclaim"]], "City kept its own.", "LM-MET"),
        Q("Who were the Peelers named after?", "Robert Peel", [["Elizabeth Fry", "person-swap"], ["Joseph Bazalgette", "person-swap"]], "Peel.", "TNA-PEELERS"),
        Q("By 1851 about how many police were there across Britain?", "Over 13,000", [["Over 130", "number-swap"], ["Over 1,300,000", "number-swap"]], "Over 13,000.", "TNA-PEEL"),
        Q("What does the museum say about the first officers?", "They were attacked and abused", [["They were given medals", "overclaim"], ["They were not allowed on streets", "overclaim"]], "Attacked and abused.", "LM-MET"),
        Q("What was the early uniform meant to show?", "That police were not soldiers", [["That police were kings", "false-certainty"], ["That police were farmers", "false-certainty"]], "Not soldiers.", "LM-METSTREET"),
        Q("What is a nickname?", "A name others give someone", [["A kind of law", "word-guess"], ["A type of prison", "word-guess"]], "A name given by others.", "TNA-PEELERS", true)
      ]),
      lv(5, "explain", "setting-up-the-met", [
        { say: "On 19 June 1829 Peel's Act for Improving the Police in and near the Metropolis received royal assent.", svg: tpChain(["19 June 1829", "Royal assent", "Peel's Act is law"]), fact: "Peel's Act received royal assent on 19 June 1829 (The National Archives).", words: [["royal assent", "the king's approval that makes a bill a law"]] },
        { say: "On 29 September 1829 the Metropolitan Police began work on the streets.", svg: tpChain(["19 June: law", "Four months", "29 Sept: on duty"]), predict: P("When did the Met begin work?", ["29 September 1829", "19 June 1829", "1 January 1830"], 0, "29 September 1829."), fact: "Peel established the Metropolitan Police on 29 September 1829.", words: [["establish", "to set up"]] },
        { say: "The Met was headquartered at Scotland Yard in Whitehall.", svg: tpPlaces("Whitehall", [["Scotland Yard", 200, 100, "r", "#2f5fd0"], ["River Thames", 140, 160, "l", "#4a93c0"]]), fact: "The new force was headquartered at Scotland Yard in Whitehall.", words: [["headquarters", "the main base of an organisation"]] },
        { say: "In 1842 the Met formed a Detective Branch. Detectives investigate crimes rather than patrol the streets.", svg: tpChain(["1829: patrols", "1842: Detective Branch", "Investigating crimes"]), fact: "In 1842 the Met formed a Detective Branch (Metropolitan Police timeline).", words: [["detective", "a police officer who investigates crimes"]] }
      ], { engine: "explain", cfg: { title: "Setting up the Met", hint: "Follow the dates.", cases: [
        { story: "How did the Metropolitan Police get started?", slots: [
          SL("The Act received royal assent on...", "19 June 1829", [["19 June 1929", "number-swap"], ["19 June 1066", "time-direction"]], "19 June 1829."),
          SL("Officers began work on...", "29 September 1829", [["29 September 1789", "number-swap"], ["29 September 1923", "number-swap"]], "29 September."),
          SL("The headquarters were in...", "Whitehall", [["Wapping", "place-swap"], ["Newgate", "place-swap"]], "Whitehall."),
          SL("The force was split into...", "seventeen divisions", [["seven divisions", "number-swap"], ["seventy divisions", "number-swap"]], "Seventeen.")] },
        { story: "What new kind of officer came in 1842?", slots: [
          SL("The Met formed a Detective Branch in...", "1842", [["1824", "number-swap"], ["1942", "number-swap"]], "1842."),
          SL("A detective...", "investigates crimes", [["builds bridges", "word-guess"], ["sails ships", "word-guess"]], "Investigates crimes."),
          SL("This was after the Met began by...", "13 years", [["130 years", "number-swap"], ["3 years", "number-swap"]], "1842 minus 1829."),
          SL("Before that the officers mainly...", "patrolled the streets", [["wrote laws", "false-certainty"], ["ran courts", "false-certainty"]], "Patrolled.")] }
      ] } }, [
        Q("When did Peel's Act receive royal assent?", "19 June 1829", [["19 June 1929", "number-swap"], ["19 June 1066", "time-direction"]], "19 June 1829.", "TNA-PEEL"),
        Q("When did the Met begin work on the streets?", "29 September 1829", [["29 September 1789", "number-swap"], ["29 September 1923", "number-swap"]], "29 September.", "TNA-PEEL"),
        Q("How many Commissioners ran the Met in 1829?", "Two", [["Twelve", "number-swap"], ["One hundred", "number-swap"]], "Two.", "MET-TIME"),
        Q("In which year was the Detective Branch formed?", "1842", [["1824", "number-swap"], ["1942", "number-swap"]], "1842.", "MET-TIME"),
        Q("What does a detective do?", "Investigates crimes", [["Builds engines", "word-guess"], ["Runs schools", "word-guess"]], "Investigates crimes.", "MET-TIME"),
        Q("What does royal assent do?", "Makes a bill a law", [["Ends a war", "word-guess"], ["Names a queen", "word-guess"]], "Makes it law.", "TNA-PEEL", true)
      ]),
      lv(6, "compare", "numbers-of-transportation", [
        { say: "Between 1788 and 1868 more than 162,000 convicts were transported to Australia. About 25,000 of them were women.", svg: tpBars("Convicts, about", [["All convicts, over", 162000, "#2f5fd0"], ["Women, about", 25000, "#8a4a9e"]], 170000, ""), fact: "More than 162,000 convicts were transported between 1788 and 1868, of whom approximately 25,000 were women (National Museum of Australia).", words: [["convict", "a person sentenced for a crime"]] },
        { say: "In 1833, the peak year, about 7,000 convicts arrived. That is one year out of 80.", svg: tpBars("Peak year", [["1833, about", 7000, "#c8432f"]], 8000, ""), fact: "In 1833 a total of 7,000 prisoners arrived, the largest number in one year.", words: [["peak", "the highest point"]] },
        { say: "Many convicts, including most women, were sentenced for stealing food and clothing.", svg: tpChain(["Stole food or clothes", "Sentenced", "Sent to Australia"]), predict: P("What did many convicts steal?", ["Food and clothing", "Castles", "Ships"], 0, "Food and clothing."), fact: "Many, including the majority of women, were sentenced to transportation for stealing food and clothing.", words: [["sentence", "the punishment a court decides"]] },
        { say: "The last convict ship, the Hougoumont, arrived on 9 January 1868 with 269 convicts.", svg: pcShipSVG("The last convict ship", 1), fact: "On 9 January 1868 the convict ship Hougoumont arrived at Fremantle with 269 convicts, the last to be sent (National Museum of Australia).", words: [["ship", "a large boat for the sea"]] }
      ], { engine: "explain", cfg: { title: "Transportation in numbers", hint: "Use the bars.", cases: [
        { story: "How many convicts went to Australia?", slots: [
          SL("The total was more than...", "162,000", [["16,200", "number-swap"], ["1,620,000", "number-swap"]], "162,000."),
          SL("Women were about...", "25,000", [["2,500", "number-swap"], ["250,000", "number-swap"]], "25,000."),
          SL("The peak year was...", "1833", [["1338", "number-swap"], ["1933", "number-swap"]], "1833."),
          SL("In the peak year about this many arrived...", "7,000", [["700", "number-swap"], ["70,000", "number-swap"]], "7,000.")] },
        { story: "How did transportation end?", slots: [
          SL("The last ship was the...", "Hougoumont", [["Rocket", "word-guess"], ["Mayflower", "word-guess"]], "Hougoumont."),
          SL("It arrived at...", "Fremantle", [["Wapping", "place-swap"], ["Whitehall", "place-swap"]], "Fremantle."),
          SL("It carried...", "269 convicts", [["26 convicts", "number-swap"], ["2,690 convicts", "number-swap"]], "269."),
          SL("It arrived in...", "1868", [["1686", "number-swap"], ["1968", "number-swap"]], "1868.")] }
      ] } }, [
        Q("About how many convicts were sent to Australia?", "Over 162,000", [["Over 16,200", "number-swap"], ["Over 1,620,000", "number-swap"]], "Over 162,000.", "NMA-PEAKS"),
        Q("About how many were women?", "25,000", [["2,500", "number-swap"], ["250,000", "number-swap"]], "About 25,000.", "NMA-PEAKS"),
        Q("What was the peak year for arrivals?", "1833", [["1338", "number-swap"], ["1933", "number-swap"]], "1833.", "NMA-PEAKS"),
        Q("How many convicts were on the Hougoumont?", "269", [["26", "number-swap"], ["2,690", "number-swap"]], "269.", "NMA-LAST"),
        Q("Where did the last convict ship arrive?", "Fremantle", [["Sydney Cove", "place-swap"], ["Wapping", "place-swap"]], "Fremantle.", "NMA-LAST"),
        Q("What is a convict?", "A person sentenced for a crime", [["A police officer", "person-swap"], ["A kind of ship", "word-guess"]], "A person sentenced for a crime.", "NMA-PEAKS", true)
      ]),
      lv(7, "calculate", "crime-sums", [
        { say: "Transportation to Australia began in 1788 and ended in 1868. 1868 minus 1788 is 80 years.", svg: tpStrip("Years AD", 1780, 1875, [["Transportation", 1788, 1868, "#8a4a9e"]], [["1788", 1788], ["1868", 1868]]), predict: P("What is 1868 minus 1788?", ["80", "90", "70"], 0, "80."), fact: "The last convicts arrived in 1868, ending about 80 years of transportation.", words: [["subtract", "to take one number away from another"]] },
        { say: "The Met began in 1829 and its first Detective Branch came in 1842. 1842 minus 1829 is 13 years.", svg: tpChain(["1829", "13 years", "1842"]), predict: P("What is 1842 minus 1829?", ["13", "23", "3"], 0, "13."), fact: "The Met began in 1829 and formed a Detective Branch in 1842.", words: [["gap", "a time or space with nothing in it"]] },
        { say: "Women officers first patrolled in 1919 but could not arrest until 1923. 1923 minus 1919 is 4 years.", svg: tpChain(["1919: first patrols", "4 years", "1923: power of arrest"]), predict: P("What is 1923 minus 1919?", ["4", "14", "40"], 0, "4."), fact: "The first female Met officers went on patrol in 1919 without the power of arrest until 1923 (Metropolitan Police timeline).", words: [["arrest", "to take someone by the law to answer a charge"]] },
        { say: "About 162,000 convicts went to Australia and about 25,000 were women. 162,000 minus 25,000 is about 137,000 others.", svg: tpBars("Convicts, about", [["Women", 25000, "#8a4a9e"], ["Others, about", 137000, "#2f5fd0"]], 150000, ""), predict: P("What is 162,000 minus 25,000?", ["137,000", "147,000", "127,000"], 0, "137,000."), fact: "More than 162,000 were transported, of whom approximately 25,000 were women.", words: [["approximately", "about, not exact"]] },
        { say: "Ten freemen made a tithing and ten tithings made a hundred. 10 times 10 is 100 freemen.", svg: tpChain(["10 freemen", "10 tithings", "100 freemen"]), predict: P("What is 10 times 10?", ["100", "20", "1,000"], 0, "100."), fact: "Freemen were divided into groups of ten, called a tithing, and ten tithings made the hundred (EBSCO).", words: [["multiply", "to add the same number again and again"]] }
      ], { engine: "predict", cfg: { title: "Crime sums", beats: [
        { say: "Transportation ran from 1788 to 1868.", svg: tpChain(["1788 to 1868", "?"]), reveal: tpChain(["1788 to 1868", "80 years"]), predict: P("How many years?", ["80", "90", "70"], 0, "80.") },
        { say: "The Met formed in 1829. Detectives came in 1842.", svg: tpChain(["1829", "1842", "?"]), reveal: tpChain(["1829", "1842", "13 years"]), predict: P("How many years later?", ["13", "23", "3"], 0, "13.") },
        { say: "Ten tithings of ten.", svg: tpChain(["10 x 10", "?"]), reveal: tpChain(["10 x 10", "100 freemen"]), predict: P("How many freemen?", ["100", "20", "1,000"], 0, "100.") }
      ] } }, [
        Q("What is 1868 minus 1788?", "80", [["90", "calc-slip"], ["70", "calc-slip"]], "80.", "NMA-LAST"),
        Q("What is 1842 minus 1829?", "13", [["23", "calc-slip"], ["3", "calc-slip"]], "13.", "MET-TIME"),
        Q("What is 1923 minus 1919?", "4", [["14", "calc-slip"], ["40", "calc-slip"]], "4.", "MET-TIME"),
        Q("What is 162,000 minus 25,000?", "137,000", [["147,000", "calc-slip"], ["127,000", "calc-slip"]], "137,000.", "NMA-PEAKS"),
        Q("What is 10 times 10?", "100", [["20", "calc-slip"], ["1,000", "calc-slip"]], "100.", "EBSCO-AS"),
        Q("What does multiply mean?", "Add the same number again and again", [["Take away", "word-guess"], ["Split in half", "word-guess"]], "Repeated adding.", "EBSCO-AS", true)
      ]),
      lv(8, "interpret", "transportation-and-reform", [
        { say: "Before Australia, convicts had been sent to America. After 1783 that stopped, and by 1788 Britain was sending convicts to Australia.", svg: pcShipSVG("A voyage", 2), fact: "Transportation began in 1788 when the First Fleet arrived at Sydney Cove after an eight-month journey (National Library of Australia).", words: [["voyage", "a long journey by sea"]] },
        { say: "Convicts were sent to work. Once free they could own land, and most stayed in Australia.", svg: tpChain(["Sentenced", "Work in Australia", "Free: own land"]), fact: "Convicts were sent to Australia to work. Once free they could own land (National Museum of Australia).", words: [["settler", "a person who makes a new home in a new place"]] },
        { say: "At home, Elizabeth Fry visited the women's section of Newgate Prison. She was shocked at the conditions and offered the women lessons.", svg: tpCards("Elizabeth Fry", [["Who", "Quaker|reformer"], ["Where", "Newgate|Prison"]]), fact: "Elizabeth Fry was shocked at the conditions at Newgate and offered the women moral and religious lessons (London Museum).", words: [["reform", "to change something to make it better"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Transportation or reform?", hint: "Which belongs to which?",
        bins: [{ id: "trans", label: "Transportation" }, { id: "ref", label: "Prison reform" }],
        items: [{ id: "aus", label: "Convicts sent to Australia to work", icon: "waves", bin: "trans" }, { id: "fle", label: "First Fleet arrived in 1788", icon: "paper", bin: "trans" }, { id: "end", label: "Ended with the Hougoumont in 1868", icon: "ruler", bin: "trans" }, { id: "fry", label: "Elizabeth Fry visited Newgate Prison", icon: "pen", bin: "ref" }, { id: "les", label: "Lessons offered to the women prisoners", icon: "block", bin: "ref" }, { id: "qua", label: "A Quaker woman campaigning for change", icon: "home", bin: "ref" }] }, SORTCFG) }, [
        Q("When did transportation to Australia begin?", "1788", [["1688", "number-swap"], ["1888", "number-swap"]], "1788.", "NLA-FLEET"),
        Q("What were convicts sent to Australia to do?", "Work", [["Rule the colony", "false-certainty"], ["Build castles for kings", "false-certainty"]], "Work.", "NMA-PEAKS"),
        Q("What could convicts do once they were free?", "Own land", [["Return by law at once", "false-certainty"], ["Join the army", "false-certainty"]], "Own land.", "NMA-PEAKS"),
        Q("Which prison did Elizabeth Fry visit?", "Newgate", [["The Tower", "place-swap"], ["Hougoumont", "place-swap"]], "Newgate.", "LM-FRY"),
        Q("What did Fry offer the women prisoners?", "Moral and religious lessons", [["Free horses", "false-certainty"], ["Jobs as police", "false-certainty"]], "Lessons.", "LM-FRY"),
        Q("What does reform mean?", "To change something to make it better", [["To break a law", "word-guess"], ["To build a ship", "word-guess"]], "To make better.", "LM-FRY", true)
      ]),
      lv(9, "distinguish", "when-sources-differ", [
        { say: "Sources can disagree. The London Museum says a friend suggested in 1813 that Fry visit Newgate. It gives her visit as 1814.", svg: tpCards("Fry and Newgate", [["Friend suggests", "1813"], ["Visit given as", "1814"]], ["#2f5fd0", "#c8761f"]), predict: P("Do all sources give one date for her first visit?", ["No", "Yes"], 0, "No."), fact: "A friend suggested in 1813 that Fry visit Newgate; the London Museum gives her visit as 1814.", words: [["source", "where information comes from"]] },
        { say: "Counts differ too. The National Museum of Australia says more than 162,000 convicts. The State Library of New South Wales says 165,000.", svg: tpBars("Convicts, by source", [["National Museum", 162000, "#2f5fd0"], ["State Library NSW", 165000, "#17856b"]], 170000, ""), fact: "The National Museum of Australia gives more than 162,000 convicts and the State Library of New South Wales gives 165,000.", words: [["estimate", "a careful guess"]] },
        { say: "Even the end date needs care. Transportation to New South Wales ended in 1840, to Tasmania in 1853 and to Western Australia in 1868.", svg: tpChain(["1840: New South Wales", "1853: Tasmania", "1868: Western Australia"]), predict: P("Which place was last?", ["Western Australia", "New South Wales", "Tasmania"], 0, "Western Australia."), fact: "Transportation to New South Wales ended in 1840 and to Tasmania in 1853; Western Australia took convicts from 1850 until 1868.", words: [["colony", "a land ruled by another country"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Lina says: Transportation ended everywhere in 1840.", "Is Lina right?", "No, it ended in 1840 in New South Wales but in 1868 in Western Australia", [["Yes, in 1840 everywhere", "overclaim"], ["Yes, in 1783", "number-swap"]], "Different ends in different colonies.", "NMA-MEET"),
        CL("Hugo says: Every source gives 162,000 convicts.", "Is Hugo right?", "No, one source gives 165,000", [["Yes, they all agree exactly", "overclaim"], ["Yes, in every book", "overclaim"]], "165,000 is also given.", "SLNSW-CONV"),
        CL("Eve says: Elizabeth Fry was a police officer.", "Is Eve right?", "No, she was a prison reformer", [["Yes, at Scotland Yard", "person-swap"], ["Yes, in Whitehall", "person-swap"]], "A reformer.", "LM-FRY")
      ] } }, [
        Q("What year does the London Museum give for Fry's visit to Newgate?", "1814", [["1841", "number-swap"], ["1914", "number-swap"]], "1814.", "LM-FRY"),
        Q("What does the State Library of New South Wales give as the convict total?", "165,000", [["16,500", "number-swap"], ["1,650,000", "number-swap"]], "165,000.", "SLNSW-CONV"),
        Q("When did transportation to New South Wales end?", "1840", [["1804", "number-swap"], ["1868", "time-direction"]], "1840.", "NMA-MEET"),
        Q("When did transportation to Tasmania end?", "1853", [["1583", "number-swap"], ["1835", "number-swap"]], "1853.", "NMA-MEET"),
        Q("What does it mean when two sources give different numbers?", "They may count or round differently", [["One is always lying", "overclaim"], ["Numbers change by themselves", "overclaim"]], "Counting or rounding.", "SLNSW-CONV"),
        Q("What is a colony?", "A land ruled by another country", [["A type of police", "word-guess"], ["A kind of hat", "word-guess"]], "A land ruled by another country.", "NMA-MEET", true)
      ]),
      lv(10, "imagine", "a-convict-voyage", [
        { say: "Imagine being sentenced and sent far from home. The First Fleet left in 1787. After an eight-month journey it reached Sydney Cove in 1788.", svg: pcShipSVG("The First Fleet", 2), fact: "Transportation began in 1788 when the First Fleet arrived at Sydney Cove after an eight-month journey (National Library of Australia).", words: [["fleet", "a group of ships sailing together"]] },
        { say: "The fleet carried convicts, soldiers and free people. Between 750 and 780 of them were convicts, with 550 crew, soldiers and families.", svg: tpCards("First Fleet", [["Convicts", "About 750|to 780"], ["Others", "About 550"]]), predict: P("Were all the people on board convicts?", ["No", "Yes"], 0, "No."), fact: "The First Fleet carried between 750 and 780 convicts along with 550 crew members, soldiers and families.", words: [["crew", "the people who work on a ship"]] },
        { say: "On arrival convicts were put to work. Many later became free and some became successful settlers.", svg: tpChain(["Arrive", "Work", "Free and settle"]), fact: "When they had served their sentences, most stayed in Australia and some became successful settlers (National Museum of Australia).", words: [["sentence", "the punishment a court decides"]] },
        { say: "A voyage like this was a very different punishment from paying compensation to a neighbour in Anglo-Saxon times.", svg: tpCards("Two ideas", [["Anglo-Saxon", "Pay the|victim"], ["Convict era", "Sent far|away to work"]], ["#8a4a9e", "#2f5fd0"]), fact: "Compensation for victims of crime was a key part of the Anglo-Saxon system (EBSCO).", words: [["idea", "a thought or plan"]] }
      ], { engine: "explain", cfg: { title: "A voyage to Australia", hint: "Use what you learned.", cases: [
        { story: "What was the First Fleet voyage like?", slots: [
          SL("The First Fleet reached Sydney Cove in...", "1788", [["1878", "number-swap"], ["1688", "number-swap"]], "1788."),
          SL("The journey took about...", "eight months", [["eight days", "number-swap"], ["eight years", "number-swap"]], "Eight months."),
          SL("The ships carried convicts and also...", "soldiers and free people", [["only convicts", "overclaim"], ["only soldiers", "overclaim"]], "Soldiers and free people."),
          SL("Convicts were sent to...", "work", [["rule", "false-certainty"], ["teach", "false-certainty"]], "Work.")] },
        { story: "What happened after convicts finished their sentences?", slots: [
          SL("Once free they could...", "own land", [["never leave their cell", "false-certainty"], ["become kings", "false-certainty"]], "Own land."),
          SL("Most...", "stayed in Australia", [["went back at once", "false-certainty"], ["became police in London", "false-certainty"]], "Stayed."),
          SL("Some became...", "successful settlers", [["detectives", "false-certainty"], ["tithing leaders", "false-certainty"]], "Successful settlers."),
          SL("Transportation ended in...", "1868", [["1686", "number-swap"], ["1968", "number-swap"]], "1868.")] }
      ] } }, [
        Q("How long was the First Fleet voyage?", "About eight months", [["About eight days", "number-swap"], ["About eight years", "number-swap"]], "Eight months.", "NLA-FLEET"),
        Q("Where did the First Fleet arrive?", "Sydney Cove", [["Fremantle", "place-swap"], ["Wapping", "place-swap"]], "Sydney Cove.", "NLA-FLEET"),
        Q("Who else was on the ships besides convicts?", "Crew, soldiers and families", [["Kings and queens", "false-certainty"], ["Only dogs", "false-certainty"]], "Crew, soldiers and families.", "NLA-FLEET"),
        Q("What could a freed convict own?", "Land", [["A castle", "false-certainty"], ["A crown", "false-certainty"]], "Land.", "NMA-PEAKS"),
        Q("What was a key part of Anglo-Saxon justice?", "Compensation to the victim", [["Sending people to Australia", "time-direction"], ["A paid police force", "time-direction"]], "Compensation.", "EBSCO-AS"),
        Q("What is a fleet?", "A group of ships sailing together", [["A kind of court", "word-guess"], ["A police rank", "word-guess"]], "A group of ships.", "NLA-FLEET", true)
      ]),
      lv(11, "connect", "police-grows", [
        { say: "Policing grew step by step. In 1796 the Marine Police guarded trade on the Thames.", svg: tpChain(["1796: Marine Police", "?"]), fact: "In 1796 the Marine Police were founded at Wapping to police trade on the Thames.", words: [["step by step", "one stage after another"]] },
        { say: "In 1829 Peel's Met was formed. In 1842 detectives were added.", svg: tpChain(["1829: the Met", "1842: detectives", "1851: over 13,000 across Britain"]), predict: P("What came after the Met?", ["A Detective Branch", "The Marine Police", "Transportation"], 0, "A Detective Branch."), fact: "The Met formed a Detective Branch in 1842. By 1851 there were more than 13,000 police officers across Britain.", words: [["branch", "a part of a larger organisation"]] },
        { say: "In 1919 the first women Met officers went on patrol. In 1923 they gained the power of arrest.", svg: tpChain(["1919: patrol", "1923: arrest", "Equal powers grow"]), predict: P("When did women officers gain the power of arrest?", ["1923", "1919", "1829"], 0, "1923."), fact: "The first female Met officers went on patrol in 1919 without the power of arrest until 1923.", words: [["power", "the right to do something"]] }
      ], { engine: "predict", cfg: { title: "How policing grew", beats: [
        { say: "A river force starts.", svg: tpChain(["1796", "?"]), reveal: tpChain(["1796", "Marine Police", "Thames guarded"]), predict: P("Where?", ["Wapping", "Hyde Park", "Sydney"], 0, "Wapping.") },
        { say: "A city force is set up.", svg: tpChain(["1829", "?"]), reveal: tpChain(["1829", "The Met", "Scotland Yard"]), predict: P("Who founded it?", ["Robert Peel", "Elizabeth Fry", "Abraham Darby"], 0, "Peel.") },
        { say: "Detectives and women officers join.", svg: tpChain(["1842, 1919", "?"]), reveal: tpChain(["1842", "1919", "1923: powers to arrest"]), predict: P("What did women officers gain in 1923?", ["The power of arrest", "A new uniform", "A horse"], 0, "The power of arrest.") }
      ] } }, [
        Q("In which year did the Marine Police begin?", "1796", [["1697", "number-swap"], ["1926", "number-swap"]], "1796.", "MET-TIME"),
        Q("In which year was the Detective Branch formed?", "1842", [["1824", "number-swap"], ["1942", "number-swap"]], "1842.", "MET-TIME"),
        Q("When did the first women officers go on patrol?", "1919", [["1991", "number-swap"], ["1819", "number-swap"]], "1919.", "MET-TIME"),
        Q("When did women officers gain the power of arrest?", "1923", [["1329", "number-swap"], ["1932", "number-swap"]], "1923.", "MET-TIME"),
        Q("About how many police were there across Britain by 1851?", "Over 13,000", [["Over 130", "number-swap"], ["Over 1,300,000", "number-swap"]], "Over 13,000.", "TNA-PEEL"),
        Q("What is a branch?", "A part of a larger organisation", [["A kind of ship", "word-guess"], ["A type of law", "word-guess"]], "A part of a larger organisation.", "MET-TIME", true)
      ]),
      lv(12, "synthesise", "recorded-or-debated", [
        { say: "Some things are well recorded. The Met was formed on 29 September 1829. The Hougoumont arrived on 9 January 1868. The last transportation to Western Australia ended in 1868.", svg: tpChain(["29 Sep 1829", "9 Jan 1868", "1923"]), fact: "The Met was formed on 29 September 1829 and the Hougoumont arrived at Fremantle on 9 January 1868.", words: [["recorded", "written down at the time"]] },
        { say: "Sources differ on counts and dates. Fry's visit is 1813 or 1814. The convict total is 162,000 or 165,000.", svg: tpCards("Differing", [["Fry's visit", "1813 or|1814"], ["Convicts", "162,000 or|165,000"]], ["#2f5fd0", "#c8761f"]), predict: P("How should you write the convict total?", ["About 162,000 to 165,000", "Exactly 162,000 for sure"], 0, "About 162,000 to 165,000."), fact: "Sources give 162,000 or 165,000 convicts, and 1813 or 1814 for Fry's visit.", words: [["about", "close to, not exact"]] },
        { say: "Ideas about punishment changed. Anglo-Saxons stressed compensation. Later ideas included police, prisons and transportation. People still debate what works best.", svg: tpChain(["Compensation", "Transportation", "Police and prisons"]), fact: "Compensation for victims of crime is nothing new (Gresham College). Ideas changed over the centuries.", words: [["debate", "to discuss different views"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Recorded or differing?", hint: "Dates are firm. Counts and ideas differ.",
        bins: [{ id: "rec", label: "Well recorded" }, { id: "deb", label: "Differs or debated" }],
        items: [{ id: "met", label: "The Met was formed on 29 September 1829", icon: "paper", bin: "rec" }, { id: "hou", label: "The Hougoumont arrived on 9 January 1868", icon: "paper", bin: "rec" }, { id: "det", label: "The Detective Branch began in 1842", icon: "paper", bin: "rec" }, { id: "tot", label: "The exact number of convicts sent to Australia", icon: "ruler", bin: "deb" }, { id: "fry", label: "The year Fry first visited Newgate", icon: "pen", bin: "deb" }, { id: "bes", label: "Which punishment works best", icon: "beads", bin: "deb" }] }, SORTCFG) }, [
        Q("Which of these is well recorded?", "The Met was formed on 29 September 1829", [["The exact convict total", "false-certainty"], ["The year Fry first visited", "false-certainty"]], "Recorded.", "TNA-PEEL"),
        Q("Which differs between sources?", "The convict total", [["The year of the Met's founding", "false-certainty"], ["The date of the Hougoumont", "false-certainty"]], "Totals differ.", "SLNSW-CONV"),
        Q("Who founded the Metropolitan Police?", "Sir Robert Peel", [["Elizabeth Fry", "person-swap"], ["Queen Victoria", "person-swap"]], "Peel.", "MET-TIME"),
        Q("Who campaigned for women prisoners at Newgate?", "Elizabeth Fry", [["Robert Peel", "person-swap"], ["Joseph Bazalgette", "person-swap"]], "Fry.", "LM-FRY"),
        Q("What was a key idea in Anglo-Saxon justice?", "Compensation to the victim", [["A paid police force", "time-direction"], ["Transportation to Australia", "time-direction"]], "Compensation.", "EBSCO-AS"),
        Q("What does debated mean?", "People argue about it", [["Everyone agrees", "false-certainty"], ["It is carved in stone", "word-guess"]], "People argue.", "GRESHAM-WERGELD", true)
      ])
    ]
  });
})();
