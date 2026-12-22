// The Stuarts and the Civil War (1603 to 1666). 12 levels. Prefix st.

function stHallSVG(cap, n) {
  let s = tpBg(cap, "#dfe9ee", "#cfd8b0");
  s += '<g data-seq="0/3" data-rise="8" data-ms="600"><rect x="120" y="76" width="160" height="94" fill="#e8dcc0" stroke="' + INK + '" stroke-width="2.4"/><path d="M110 76H290" stroke="' + INK + '" stroke-width="3"/><path d="M168 76L200 54L232 76Z" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.4"/>';
  for (let i = 0; i < 5; i++) s += '<rect x="' + (134 + i * 28) + '" y="88" width="14" height="24" rx="2" fill="#8fb4cf" stroke="' + INK + '" stroke-width="1.8"/><rect x="' + (134 + i * 28) + '" y="124" width="14" height="22" rx="2" fill="#8fb4cf" stroke="' + INK + '" stroke-width="1.8"/>';
  s += '<rect x="190" y="146" width="20" height="24" fill="#8a6a3a" stroke="' + INK + '" stroke-width="2"/></g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="8" data-ms="560"><path d="M54 66V172" stroke="' + INK + '" stroke-width="3"/><path d="M54 66H98V96H54Z" fill="#c8432f" stroke="' + INK + '" stroke-width="2.2"/><text class="svgt" x="76" y="186" text-anchor="middle" style="font-size:12px">The king</text></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="8" data-ms="560"><path d="M346 66V172" stroke="' + INK + '" stroke-width="3"/><path d="M346 66H302V96H346Z" fill="#c8761f" stroke="' + INK + '" stroke-width="2.2"/><text class="svgt" x="324" y="186" text-anchor="middle" style="font-size:12px">Parliament</text></g>';
  return s + kCap(cap);
}

function stBarrelsSVG(cap, n) {
  let s = tpBg(cap, "#cfd6dc", "#8a8f98");
  s += '<path d="M60 160H340" stroke="' + INK + '" stroke-width="2.4"/>';
  let b = '';
  [90, 130, 170, 210, 250, 290].forEach(function (x) {
    b += '<rect x="' + x + '" y="104" width="30" height="40" rx="10" fill="#8a5a2a" stroke="' + INK + '" stroke-width="2"/><path d="M' + x + ' 116H' + (x + 30) + 'M' + x + ' 132H' + (x + 30) + '" stroke="' + INK + '" stroke-width="1.8"/>';
  });
  s += '<g data-seq="0/3" data-rise="8" data-ms="560">' + b + '<text class="svgt" x="200" y="96" text-anchor="middle" style="font-size:12px">36 barrels in all</text></g>';
  if (n >= 1) {
    let w = '';
    for (let i = 0; i < 7; i++) w += '<rect x="' + (74 + i * 38) + '" y="' + (136 + (i % 2) * 6) + '" width="46" height="14" rx="6" fill="#b58a52" stroke="' + INK + '" stroke-width="1.8"/>';
    s += '<g data-seq="1/3" data-rise="8" data-ms="560">' + w + '<text class="svgt" x="200" y="176" text-anchor="middle" style="font-size:12px">Hidden under firewood</text></g>';
  }
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><rect x="150" y="48" width="100" height="26" rx="13" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="200" y="66" text-anchor="middle" style="font-size:12px">Under the House of Lords</text></g>';
  return s + kCap(cap);
}

function stFireSVG(cap, n) {
  let s = tpBg(cap, "#e9d6c0", "#d9bd84");
  s += '<path d="M0 176Q100 166 200 178T400 170V210H0Z" fill="#6bbbea" opacity=".7"/>';
  let h = '';
  [[40, 90, 44, "#d9bd84"], [86, 76, 40, "#c9a06a"], [130, 96, 46, "#d9bd84"], [178, 70, 42, "#c9a06a"], [222, 92, 44, "#d9bd84"], [268, 78, 40, "#c9a06a"], [312, 98, 48, "#d9bd84"]].forEach(function (a) {
    h += '<rect x="' + a[0] + '" y="' + a[1] + '" width="' + a[2] + '" height="' + (170 - a[1]) + '" fill="' + a[3] + '" stroke="' + INK + '" stroke-width="2"/><path d="M' + (a[0] - 3) + ' ' + a[1] + 'L' + (a[0] + a[2] / 2) + ' ' + (a[1] - 18) + 'L' + (a[0] + a[2] + 3) + ' ' + a[1] + 'Z" fill="#8a4a3a" stroke="' + INK + '" stroke-width="2"/><rect x="' + (a[0] + 10) + '" y="' + (a[1] + 14) + '" width="10" height="14" fill="#fbf2d8" stroke="' + INK + '" stroke-width="1.6"/>';
  });
  s += '<g data-seq="0/3" data-rise="8" data-ms="620">' + h + '</g>';
  if (n >= 1) {
    let f = '';
    [[108, 80], [196, 62], [246, 80]].forEach(function (p) {
      f += '<path d="M' + p[0] + ' ' + p[1] + 'Q' + (p[0] - 10) + ' ' + (p[1] - 22) + ' ' + p[0] + ' ' + (p[1] - 40) + 'Q' + (p[0] + 4) + ' ' + (p[1] - 22) + ' ' + (p[0] + 14) + ' ' + (p[1] - 30) + 'Q' + (p[0] + 20) + ' ' + (p[1] - 8) + ' ' + (p[0] + 8) + ' ' + p[1] + 'Z" fill="#e8761f" stroke="#c8432f" stroke-width="2"/><path d="M' + (p[0] + 3) + ' ' + p[1] + 'Q' + (p[0] - 2) + ' ' + (p[1] - 14) + ' ' + (p[0] + 5) + ' ' + (p[1] - 24) + 'Q' + (p[0] + 12) + ' ' + (p[1] - 10) + ' ' + (p[0] + 8) + ' ' + p[1] + 'Z" fill="#f0b429"/>';
    });
    s += '<g data-seq="1/3" data-rise="6" data-ms="620">' + f + '</g>';
  }
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><path d="M40 36H150" stroke="' + INK + '" stroke-width="3"/><path d="M150 36L138 28M150 36L138 44" stroke="' + INK + '" stroke-width="3" fill="none"/><text class="svgt" x="95" y="24" text-anchor="middle" style="font-size:12px">Strong wind</text></g>';
  return s + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: a theme in British history that extends knowledge beyond 1066, such as the changing power of monarchs, is a statutory unit (checked 22 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study" },
    { id: "ROYAL-CHARLES1", text: "royal.uk and Historic Royal Palaces: James VI of Scotland became James I of England in 1603; Charles I reigned from 1625 to 1649; he was the youngest child of James I; wars began with the Scots from 1637, in Ireland in 1641 and in England in 1642 to 1646 and 1648; the second war ended with Cromwell's victory at Preston in August 1648 (checked 22 Dec 2026).", url: "https://www.royal.uk/charles-i" },
    { id: "HRP-BANQ", text: "Historic Royal Palaces, Banqueting House: designed by Inigo Jones and completed in 1622; a double-cube hall with a ceiling by Rubens that Charles I commissioned; Charles I was executed on a specially built scaffold outside on 30 January 1649 (checked 22 Dec 2026).", url: "https://hrp.org.uk/banqueting-house/history-and-stories/the-story-of-banqueting-house/" },
    { id: "PARL-CIVIL", text: "UK Parliament, Living Heritage, key dates 1640 to 1660: Long Parliament November 1640; Grand Remonstrance November 1641; Charles entered the Commons to arrest five Members in January 1642 but they had fled (4 January per another Parliament page); standard raised at Nottingham August 1642; New Model Army 1645; Charles surrendered June 1646; Pride's Purge December 1648; Charles executed and the monarchy abolished January 1649; Cromwell Lord Protector December 1653; Cromwell died September 1658; the Long Parliament dissolved on 16 March 1660; the Convention invited Charles II to return in May 1660 (checked 22 Dec 2026).", url: "https://www.parliament.uk/about/living-heritage/evolutionofparliament/parliamentaryauthority/civilwar/key-dates/1640-1660/" },
    { id: "NAM-WARS", text: "National Army Museum, British Civil Wars and Naseby: the wars of 1642 to 1651 were disputes between Crown and Parliament about how England, Scotland and Ireland should be governed, with fighting in Scotland, Ireland and Wales too; Charles ruled without a Parliament from 1629 to 1640 and was forced to recall it; Naseby was fought on 14 June 1645 just north of Naseby in Northamptonshire; the New Model Army had 12,000 men with about half on horseback; the Royalists had around 10,000 including about 4,000 cavalry; about 1,000 Royalists were killed and as many as 5,000 taken prisoner (estimates); Fairfax commanded overall and Cromwell led the cavalry; Charles commanded the Royalists with Prince Rupert leading the cavalry; New Model Army officers were promoted for ability not birth; Naseby won the First Civil War for Parliament (checked 22 Dec 2026).", url: "https://nam.ac.uk/explore/battle-naseby" },
    { id: "LM-CHARLES", text: "London Museum, Why Charles I was executed: Charles entered the Commons with an armed guard on 3 January 1642; the Civil Wars ran from 1642 to 1651; Charles was taken prisoner in 1647 and plotted with the Scots while imprisoned; he was charged with high treason, refused to plead guilty or not guilty and denied the court's power over a monarch chosen by God; the death warrant was signed by 59 men including Cromwell; he was executed on 30 January 1649 outside the Banqueting House in Whitehall (checked 22 Dec 2026).", url: "https://www.londonmuseum.org.uk/collections/london-stories/why-charles-i-was-executed/" },
    { id: "OAK-CIVIL", text: "Oak National Academy, English Civil War unit (key stage 3): Charles I believed in the divine right of kings; Royalists supported Charles I and were also called Cavaliers; Parliamentarians were also called Roundheads; the war divided communities and even families; a civil war is a war between two groups from the same country; Pride's Purge kept MPs sympathetic to the king out of Parliament and the Rump Parliament put Charles I on trial for treason; Charles was executed on 30 January 1649; historians debate the causes of the war (checked 22 Dec 2026).", url: "https://www.thenational.academy/pupils/lessons/the-causes-of-the-english-civil-war/video" },
    { id: "EH-CIVIL", text: "English Heritage, The English Civil Wars: three wars fought between Charles I and Parliament between 1642 and 1651; part of a wider conflict involving Wales, Scotland and Ireland known as the Wars of the Three Kingdoms (checked 22 Dec 2026).", url: "https://www.english-heritage.org.uk/learn/histories/the-english-civil-wars-history-and-stories/" },
    { id: "GP-PLOT", text: "The National Archives, UK Parliament, London Museum and Royal Museums Greenwich on the Gunpowder Plot: on the night of 4 to 5 November 1605 a man calling himself John Johnson, really Guy Fawkes, was found beneath the House of Lords with 36 barrels of gunpowder; the plotters rented an undercroft under the House of Lords in March 1605 and hid the barrels under firewood; Parliament was due to open on 5 November 1605; Lord Monteagle raised the alarm; Guy Fawkes Night or Bonfire Night is celebrated every 5 November (checked 22 Dec 2026).", url: "https://blog.nationalarchives.gov.uk/how-the-gunpowder-treason-was-discovered/" },
    { id: "RMG-CROMWELL", text: "Royal Museums Greenwich, How did Oliver Cromwell die: he was Lord Protector after Charles I's defeat and one of the main signatories of the death warrant; he died on 3 September 1658 aged 59; in 1659 Richard Cromwell gave up power and Charles II was restored (checked 22 Dec 2026).", url: "https://www.rmg.co.uk/stories/topics/how-did-oliver-cromwell-die" },
    { id: "LM-FIRE", text: "London Museum and Museum of London, Great Fire of London: 2 to 6 September 1666; began about 1 am on Sunday in Thomas Farriner's bakery in Pudding Lane; a dry summer, timber houses packed together and strong winds; 13,200 houses and 87 of 109 churches destroyed; about 100,000 people homeless; one London Museum page says four fifths of the city burned and the museum's collections page says one third; fewer than ten deaths were recorded; the fire did not end the plague (checked 22 Dec 2026).", url: "https://www.londonmuseum.org.uk/collections/london-stories/great-fire-of-london/" },
    { id: "RMG-FIRE", text: "Royal Museums Greenwich, Great Fire of London: the fire raged from 2 to 6 September 1666; only six deaths are known though others may have gone unrecorded; 87 churches, 52 company halls and more than 13,000 houses were destroyed; as many as 100,000 people were made homeless and 85% of the City was destroyed (checked 22 Dec 2026).", url: "https://rmg.co.uk/stories/topics/great-fire-london" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "his-stuarts", subject: "social", year: 5, strand: "Britain after 1066: the power of kings", title: "The Stuarts and the Civil War", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "stuart-place-and-time", [
        { say: "You are in Whitehall in London in the 1600s. The Stuarts ruled England from 1603. Here stands the Banqueting House, completed in 1622.", svg: stHallSVG("Banqueting House, Whitehall", 0), fact: "The Banqueting House in Whitehall was designed by Inigo Jones and completed in 1622. Historic Royal Palaces now looks after it.", words: [["palace", "a grand home for a king or queen"]] },
        { say: "James I came first, in 1603. His son Charles I followed in 1625.", svg: tpStrip("Years AD", 1600, 1670, [["James I", 1603, 1625, "#2f5fd0"], ["Charles I", 1625, 1649, "#c8432f"], ["No king", 1649, 1660, "#8a8f98"], ["Charles II", 1660, 1670, "#17856b"]], [["1603", 1603], ["1649", 1649]]), predict: P("Who was king after James I?", ["Charles I", "Henry VIII", "Charles II"], 0, "Charles I."), fact: "James I became king of England in 1603. Charles I reigned from 1625 to 1649.", words: [["reign", "the time a king or queen rules"]] },
        { say: "From 1649 England had no king for about eleven years. In 1660 Charles II came back.", svg: tpChain(["1649: no king", "1653: Cromwell leads", "1660: Charles II returns"]), fact: "England had no king from January 1649 until May 1660. Oliver Cromwell became Lord Protector in December 1653.", words: [["monarchy", "rule by a king or queen"]] },
        { say: "Find the Stuarts on the ribbon. They come after the Tudors and Russia's first Tsar.", draw: function (el) { return drawRibbon(el, { from: 1500, to: 1700, ids: ["tudors", "moscow", "stuarts"], focus: "stuarts" }); }, fact: "The Stuarts followed the Tudors in 1603. The ribbon marks 1649, when Charles I was executed.", words: [["ribbon", "a long strip that shows time"]] }
      ], { engine: "explain", cfg: { title: "Who and when?", hint: "Look at the strip and the ribbon.", cases: [
        { story: "When did the Stuarts rule and who came first?", slots: [
          SL("The Stuarts began to rule England in...", "1603", [["1066", "time-direction"], ["1703", "number-swap"]], "1603."),
          SL("The first Stuart king of England was...", "James I", [["Henry VIII", "person-swap"], ["Charles II", "person-swap"]], "James I."),
          SL("His son Charles I began to reign in...", "1625", [["1525", "number-swap"], ["1725", "number-swap"]], "1625."),
          SL("Charles I's reign ended in...", "1649", [["1549", "number-swap"], ["1749", "number-swap"]], "1649.")] },
        { story: "What happened to the crown after 1649?", slots: [
          SL("From 1649 to 1660 England had...", "no king", [["two kings", "false-certainty"], ["a queen", "false-certainty"]], "No king."),
          SL("In 1653 the leader became...", "Lord Protector", [["Pope", "false-certainty"], ["Tsar", "false-certainty"]], "Lord Protector."),
          SL("In 1660 the king who came back was...", "Charles II", [["James I", "person-swap"], ["Henry VII", "person-swap"]], "Charles II."),
          SL("This return was in the year...", "1660", [["1560", "number-swap"], ["1760", "number-swap"]], "1660.")] }
      ] } }, [
        Q("When did the Stuarts begin to rule England?", "1603", [["1066", "time-direction"], ["1703", "number-swap"]], "1603.", "ROYAL-CHARLES1"),
        Q("Who was the first Stuart king of England?", "James I", [["Charles II", "person-swap"], ["Henry VII", "person-swap"]], "James I.", "ROYAL-CHARLES1"),
        Q("In what year did Charles I's reign begin?", "1625", [["1525", "number-swap"], ["1725", "number-swap"]], "1625.", "ROYAL-CHARLES1"),
        Q("Where is the Banqueting House?", "Whitehall, London", [["Edinburgh", "place-swap"], ["Oxford", "place-swap"]], "Whitehall.", "HRP-BANQ"),
        Q("In what year did Charles II return as king?", "1660", [["1560", "number-swap"], ["1760", "number-swap"]], "1660.", "PARL-CIVIL"),
        Q("What is a monarchy?", "Rule by a king or queen", [["Rule by a council of farmers", "word-guess"], ["A kind of palace", "word-guess"]], "Rule by a king or queen.", "ROYAL-CHARLES1", true)
      ]),
      lv(2, "observe", "gunpowder-plot", [
        { say: "In 1605 a group of plotters wanted to blow up Parliament. It was due to open on 5 November, with the king there.", svg: stBarrelsSVG("The plot", 0), fact: "The plotters planned to blow up the House of Lords when Parliament opened on 5 November 1605.", words: [["plotter", "someone who joins a secret plan"]] },
        { say: "In March 1605 they rented a cellar under the House of Lords. They stored 36 barrels of gunpowder there and hid them under firewood.", svg: stBarrelsSVG("The cellar", 2), predict: P("What hid the barrels?", ["Firewood", "Sacks of grain", "A blue cloth"], 0, "Firewood."), fact: "The plotters rented an undercroft under the House of Lords in March 1605 and hid 36 barrels of gunpowder under firewood.", words: [["undercroft", "a room under a building"]] },
        { say: "A letter warned a lord named Monteagle. He raised the alarm. On the night of 4 November the cellar was searched.", svg: tpChain(["A letter warns Monteagle", "Alarm raised", "Cellar searched"]), predict: P("Who raised the alarm?", ["Lord Monteagle", "Oliver Cromwell", "The baker"], 0, "Lord Monteagle."), fact: "Lord Monteagle raised the alarm and Guy Fawkes was discovered in the cellar (London Museum).", words: [["alarm", "a warning that something is wrong"]] },
        { say: "A man calling himself John Johnson was found with fuses and matches. His real name was Guy Fawkes. The plot had failed.", svg: tpCards("Found in the cellar", [["Name given", "John|Johnson"], ["Real name", "Guy|Fawkes"]]), fact: "On the night of 4 to 5 November 1605 Guy Fawkes, using the name John Johnson, was found beneath the House of Lords with 36 barrels of gunpowder.", words: [["fuse", "a cord that carries a flame to gunpowder"]] },
        { say: "People celebrated that the plot had failed. We still remember it every 5 November as Bonfire Night.", svg: tpChain(["5 November 1605", "Plot fails", "Bonfire Night today"]), fact: "Guy Fawkes Night, also called Bonfire Night, is celebrated every year on 5 November (London Museum).", words: [["tradition", "something people keep doing for many years"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Plot or defence?", hint: "What did the plotters do? How was it stopped?",
        bins: [{ id: "plot", label: "What the plotters did" }, { id: "stop", label: "How it was stopped" }],
        items: [{ id: "cel", label: "Rented a cellar under the House of Lords", icon: "home", bin: "plot" }, { id: "bar", label: "Hid 36 barrels under firewood", icon: "block", bin: "plot" }, { id: "day", label: "Chose the day Parliament opened", icon: "paper", bin: "plot" }, { id: "mon", label: "Lord Monteagle raised the alarm", icon: "pen", bin: "stop" }, { id: "sea", label: "The cellar was searched on the night of 4 November", icon: "ruler", bin: "stop" }, { id: "fou", label: "Guy Fawkes was found with fuses and matches", icon: "beads", bin: "stop" }] }, SORTCFG) }, [
        Q("How many barrels of gunpowder were found?", "36", [["3", "number-swap"], ["360", "number-swap"]], "36.", "GP-PLOT"),
        Q("Where were the barrels hidden?", "In a cellar under the House of Lords", [["In the Tower of London", "place-swap"], ["In a ship at Greenwich", "place-swap"]], "Under the House of Lords.", "GP-PLOT"),
        Q("What do people remember every 5 November?", "Bonfire Night", [["Harvest Festival", "word-guess"], ["Midsummer", "word-guess"]], "Bonfire Night.", "GP-PLOT"),
        Q("In which year was the Gunpowder Plot?", "1605", [["1505", "number-swap"], ["1705", "number-swap"]], "1605.", "GP-PLOT"),
        Q("What name did Guy Fawkes give when he was found?", "John Johnson", [["Thomas Farriner", "person-swap"], ["Oliver Cromwell", "person-swap"]], "John Johnson.", "GP-PLOT"),
        Q("What does a plotter do?", "Joins a secret plan", [["Builds a ship", "word-guess"], ["Sells firewood", "word-guess"]], "Joins a secret plan.", "GP-PLOT", true)
      ]),
      lv(3, "infer", "why-war", [
        { say: "Charles I became king in 1625. He believed in the divine right of kings. That means he thought God had chosen him to rule.", svg: tpCards("The king's belief", [["Charles I", "King from|1625"], ["His belief", "Divine right|of kings"]]), fact: "Charles I believed in the divine right of kings (Oak National Academy).", words: [["divine right", "the belief that God chooses the king"]] },
        { say: "Parliament had to agree to taxes. From 1629 to 1640 Charles ruled without calling a Parliament.", svg: tpStrip("Years AD", 1620, 1650, [["No Parliament", 1629, 1640, "#c8432f"]], [["1629", 1629], ["1640", 1640]]), predict: P("For about how long did Charles rule without Parliament?", ["Eleven years", "One year", "A hundred years"], 0, "Eleven years."), fact: "Charles I ruled without a Parliament from 1629 to 1640 (National Army Museum).", words: [["tax", "money people pay to a ruler"]] },
        { say: "Fighting with the Scots left Charles short of money. In 1640 he had to call Parliament back. It was called the Long Parliament.", svg: tpChain(["Wars with Scotland", "No money", "1640: Parliament recalled"]), fact: "Charles was forced to recall Parliament and the Long Parliament met in November 1640 (National Army Museum and UK Parliament).", words: [["recall", "to call back"]] },
        { say: "In early January 1642 Charles went into the House of Commons with armed guards. He wanted to arrest five MPs. They had already gone.", svg: tpCards("January 1642", [["The king", "Enters|the Commons"], ["Five MPs", "Already|fled"]]), predict: P("What did Charles try to do in the Commons?", ["Arrest five MPs", "Open Parliament", "Sign a treaty"], 0, "Arrest five MPs."), fact: "In January 1642 Charles entered the Commons with an armed guard to arrest five MPs, but they had fled.", words: [["arrest", "to take someone by force to be charged"]] },
        { say: "Charles left London. In August 1642 he raised his flag at Nottingham. The Civil War had begun.", svg: stHallSVG("Two sides", 2), fact: "Charles raised his standard at Nottingham in August 1642 and the First Civil War began (UK Parliament).", words: [["standard", "a royal flag carried in war"]] }
      ], { engine: "predict", cfg: { title: "From quarrel to war", beats: [
        { say: "Charles needs money.", svg: tpChain(["Needs money", "?"]), reveal: tpChain(["Needs money", "Must call Parliament"]), predict: P("Who must agree to taxes?", ["Parliament", "The Pope", "The Tsar"], 0, "Parliament.") },
        { say: "Charles goes to arrest five MPs.", svg: tpChain(["Arrest five MPs", "?"]), reveal: tpChain(["Arrest five MPs", "They have gone", "Charles leaves London"]), predict: P("What did Charles do next?", ["Left London", "Moved into the Commons", "Sailed to Spain"], 0, "He left London.") },
        { say: "August 1642.", svg: tpChain(["August 1642", "?"]), reveal: tpChain(["August 1642", "Standard raised", "Civil War begins"]), predict: P("What began in 1642?", ["The Civil War", "The Gunpowder Plot", "The Great Fire"], 0, "The Civil War.") }
      ] } }, [
        Q("What did Charles I believe about kings?", "God chose them to rule", [["Kings must ask farmers first", "false-certainty"], ["Kings should never raise taxes", "false-certainty"]], "God chose them.", "OAK-CIVIL"),
        Q("For about how many years did Charles rule without a Parliament?", "Eleven", [["One", "number-swap"], ["One hundred", "number-swap"]], "Eleven years.", "NAM-WARS"),
        Q("Who has to agree to raise taxes?", "Parliament", [["The Pope", "person-swap"], ["The Tsar", "person-swap"]], "Parliament.", "OAK-CIVIL"),
        Q("How many MPs did Charles try to arrest in 1642?", "Five", [["Fifty", "number-swap"], ["Two", "number-swap"]], "Five.", "PARL-CIVIL"),
        Q("Where did Charles raise his standard in 1642?", "Nottingham", [["Hastings", "place-swap"], ["Dover", "place-swap"]], "Nottingham.", "PARL-CIVIL"),
        Q("What is a tax?", "Money people pay to a ruler", [["A kind of flag", "word-guess"], ["A kind of cellar", "word-guess"]], "Money paid to a ruler.", "OAK-CIVIL", true)
      ]),
      lv(4, "evidence", "the-two-sides", [
        { say: "The war was between Royalists and Parliamentarians. Royalists supported the king. They were also called Cavaliers.", svg: tpCards("Two sides", [["Royalists", "Support|the king"], ["Also called", "Cavaliers"]]), fact: "Royalists supported Charles I and were also called Cavaliers (Oak National Academy).", words: [["Royalist", "a supporter of the king"]] },
        { say: "Parliamentarians supported Parliament. They were also called Roundheads.", svg: tpCards("The other side", [["Parliamentarians", "Support|Parliament"], ["Also called", "Roundheads"]], ["#c8761f", "#17856b"]), predict: P("What were Parliament's supporters also called?", ["Roundheads", "Cavaliers", "Vikings"], 0, "Roundheads."), fact: "Parliamentarians supported Parliament and were also called Roundheads (Oak National Academy).", words: [["Parliamentarian", "a supporter of Parliament"]] },
        { say: "The war divided communities and even families. People had to choose a side.", svg: tpChain(["One village", "Two sides", "Families divided"]), fact: "The Civil War divided communities and even families (Oak National Academy).", words: [["divide", "to split into parts"]] },
        { say: "It was not only an English war. There was fighting in Scotland, Ireland and Wales too. Historians call it the Wars of the Three Kingdoms.", svg: tpCards("Wider war", [["England", "Main|fighting"], ["Scotland", "Also|fought"], ["Ireland", "Also|fought"]]), predict: P("Where else was there fighting?", ["Scotland and Ireland", "France only", "Egypt"], 0, "Scotland and Ireland."), fact: "The English Civil Wars were part of a wider conflict involving Wales, Scotland and Ireland, known as the Wars of the Three Kingdoms.", words: [["kingdom", "a land ruled by a king or queen"]] },
        { say: "There were three wars, fought between 1642 and 1651.", svg: tpCards("Three wars", [["First", "Begins|1642"], ["Second", "1648"], ["All over", "1651"]]), fact: "English Heritage says the English Civil Wars were three wars fought between Charles I and Parliament between 1642 and 1651.", words: [["civil war", "a war between two groups in the same country"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Isla says: The Civil War was only fought in England.", "Is Isla right?", "No, there was fighting in Scotland, Ireland and Wales too", [["Yes, nowhere else", "overclaim"], ["Yes, only in London", "overclaim"]], "It spread across the kingdoms.", "EH-CIVIL"),
        CL("Omar says: The Roundheads supported the king.", "Is Omar right?", "No, they supported Parliament", [["Yes, they were the king's army", "person-swap"], ["Yes, they were Spanish", "person-swap"]], "Roundheads backed Parliament.", "OAK-CIVIL"),
        CL("Mina says: There was one short war in 1642.", "Is Mina right?", "No, there were three wars between 1642 and 1651", [["Yes, it lasted one week", "number-swap"], ["Yes, it ended in 1642", "number-swap"]], "Three wars to 1651.", "EH-CIVIL")
      ] } }, [
        Q("What were the king's supporters called?", "Royalists", [["Roundheads", "person-swap"], ["Vikings", "person-swap"]], "Royalists.", "OAK-CIVIL"),
        Q("What were Parliament's supporters also called?", "Roundheads", [["Cavaliers", "person-swap"], ["Normans", "person-swap"]], "Roundheads.", "OAK-CIVIL"),
        Q("Which king fought in the Civil War?", "Charles I", [["Charles II", "person-swap"], ["James I", "person-swap"]], "Charles I.", "ROYAL-CHARLES1"),
        Q("In which year did the Civil Wars end, according to English Heritage?", "1651", [["1551", "number-swap"], ["1751", "number-swap"]], "1651.", "EH-CIVIL"),
        Q("Besides England, which lands saw fighting?", "Scotland, Ireland and Wales", [["France and Spain", "place-swap"], ["Egypt and Rome", "place-swap"]], "Scotland, Ireland and Wales.", "EH-CIVIL"),
        Q("What is a civil war?", "A war between two groups in the same country", [["A war between two seas", "word-guess"], ["A polite game of chess", "word-guess"]], "Same country.", "OAK-CIVIL", true)
      ]),
      lv(5, "explain", "naseby", [
        { say: "In 1645 Parliament set up the New Model Army. Its officers were promoted for ability, not because of their birth.", svg: tpCards("New Model Army", [["Founded", "1645"], ["Officers", "Chosen for|ability"]]), predict: P("Why were its officers promoted?", ["For ability", "For being born rich", "For their age"], 0, "Ability."), fact: "The New Model Army promoted its officers for ability rather than birth (National Army Museum).", words: [["officer", "a leader in an army"]] },
        { say: "It was a national army. It was not tied to one region. It was the first step towards today's British Army.", svg: tpChain(["1645: New Model Army", "A national army", "Ancestor of the British Army"]), fact: "The New Model Army was a national force and the immediate predecessor of today's British Army (National Army Museum).", words: [["national", "of a whole country"]] },
        { say: "On 14 June 1645 the armies met near Naseby in Northamptonshire.", svg: tpPlaces("Naseby, 14 June 1645", [["Naseby", 220, 100, "l", "#c8432f"], ["London", 330, 150, "l", "#2f5fd0"]]), fact: "The Battle of Naseby was fought on 14 June 1645 just north of Naseby in Northamptonshire.", words: [["battle", "a fight between armies"]] },
        { say: "Fairfax commanded Parliament's army. Cromwell led its cavalry. Charles commanded the Royalists and Prince Rupert led their cavalry.", svg: tpCards("Leaders", [["Parliament", "Fairfax,|Cromwell"], ["The king", "Charles,|Rupert"]], ["#c8761f", "#c8432f"]), fact: "Fairfax had overall command for Parliament and Cromwell led the cavalry. Charles I led the Royalists with Prince Rupert leading their cavalry.", words: [["cavalry", "soldiers who fight on horseback"]] },
        { say: "Parliament won. The Royalists could not replace their losses. In June 1646 Charles surrendered and the first war was over.", svg: tpChain(["14 June 1645: Naseby", "Parliament wins", "June 1646: Charles surrenders"]), fact: "Naseby won the First Civil War for Parliament. Charles I surrendered in June 1646 (National Army Museum and UK Parliament).", words: [["surrender", "to give up a fight"]] }
      ], { engine: "explain", cfg: { title: "How Parliament won", hint: "Follow 1645 and 1646.", cases: [
        { story: "How did Parliament win the First Civil War?", slots: [
          SL("In 1645 Parliament formed the...", "New Model Army", [["Spanish Armada", "false-certainty"], ["Royal Navy", "false-certainty"]], "The New Model Army."),
          SL("A great battle was fought at...", "Naseby", [["Hastings", "place-swap"], ["Bosworth", "place-swap"]], "Naseby."),
          SL("Parliament's cavalry was led by...", "Oliver Cromwell", [["Henry VIII", "person-swap"], ["Guy Fawkes", "person-swap"]], "Cromwell."),
          SL("Charles surrendered in...", "June 1646", [["June 1546", "time-direction"], ["June 1746", "number-swap"]], "June 1646.")] },
        { story: "Who commanded what at Naseby?", slots: [
          SL("Parliament's overall commander was...", "Fairfax", [["Prince Rupert", "person-swap"], ["Monteagle", "person-swap"]], "Fairfax."),
          SL("The Royalist cavalry was led by...", "Prince Rupert", [["Fairfax", "person-swap"], ["Cromwell", "person-swap"]], "Prince Rupert."),
          SL("The Royalists were commanded by...", "Charles I", [["James I", "person-swap"], ["Charles II", "person-swap"]], "Charles I."),
          SL("The date of the battle was...", "14 June 1645", [["14 June 1066", "time-direction"], ["14 June 1945", "number-swap"]], "14 June 1645.")] }
      ] } }, [
        Q("Which army did Parliament form in 1645?", "The New Model Army", [["The Grand Fleet", "false-certainty"], ["The Roman legions", "false-certainty"]], "The New Model Army.", "NAM-WARS"),
        Q("Why were its officers promoted?", "For their ability", [["For their family name", "false-certainty"], ["For their height", "false-certainty"]], "Ability.", "NAM-WARS"),
        Q("When was the Battle of Naseby?", "14 June 1645", [["14 June 1066", "time-direction"], ["14 June 1945", "number-swap"]], "14 June 1645.", "NAM-WARS"),
        Q("Who led Parliament's cavalry at Naseby?", "Oliver Cromwell", [["Prince Rupert", "person-swap"], ["Charles II", "person-swap"]], "Cromwell.", "NAM-WARS"),
        Q("Which side won at Naseby?", "Parliament", [["The king", "false-certainty"], ["Neither side", "false-certainty"]], "Parliament.", "NAM-WARS"),
        Q("What is cavalry?", "Soldiers who fight on horseback", [["Soldiers who sail ships", "word-guess"], ["Soldiers who build walls", "word-guess"]], "Soldiers on horses.", "NAM-WARS", true)
      ]),
      lv(6, "compare", "naseby-in-numbers", [
        { say: "Compare the armies at Naseby. The New Model Army had 12,000 men. The Royalists had around 10,000. These are estimates.", svg: tpBars("Men at Naseby", [["New Model Army", 12000, "#2f5fd0"], ["Royalists, around", 10000, "#c8432f"]], 13000, ""), fact: "The New Model Army had 12,000 men at Naseby and the Royalists had around 10,000 (National Army Museum).", words: [["estimate", "a careful guess"]] },
        { say: "About half of Parliament's army were on horseback. About 4,000 of the Royalists were cavalry.", svg: tpBars("Cavalry, about", [["Parliament, about half", 6000, "#2f5fd0"], ["Royalists, about", 4000, "#c8432f"]], 7000, ""), fact: "About half of the New Model Army was on horseback. About 4,000 of the Royalists were cavalry.", words: [["horseback", "riding a horse"]] },
        { say: "About 1,000 Royalists were killed and as many as 5,000 were taken prisoner. Both are estimates.", svg: tpBars("Royalist losses", [["Killed, about", 1000, "#c8432f"], ["Prisoners, up to", 5000, "#8a8f98"]], 5500, ""), fact: "About 1,000 Royalists were killed and as many as 5,000 were taken prisoner. Both figures are estimates.", words: [["prisoner", "a person who is held captive"]] },
        { say: "Compare years. Charles ruled without Parliament for 11 years. The three Civil Wars lasted 9 years.", svg: tpBars("Years", [["Rule without Parliament", 11, "#8a4a9e"], ["The Civil Wars, 1642 to 1651", 9, "#c8761f"]], 12, ""), predict: P("Which lasted longer?", ["Charles's rule without Parliament", "The Civil Wars", "They were equal"], 0, "11 years against 9."), fact: "Charles I ruled without Parliament for 11 years (1629 to 1640). The Civil Wars ran for 9 years (1642 to 1651).", words: [["compare", "to look at how things are alike and different"]] }
      ], { engine: "explain", cfg: { title: "Compare the numbers", hint: "Use the bars.", cases: [
        { story: "What do the Naseby numbers show?", slots: [
          SL("The New Model Army had about...", "12,000 men", [["1,200 men", "number-swap"], ["120,000 men", "number-swap"]], "12,000."),
          SL("The Royalists had around...", "10,000 men", [["1,000 men", "number-swap"], ["100,000 men", "number-swap"]], "10,000."),
          SL("About how many Royalists were killed?", "1,000", [["100", "number-swap"], ["10,000", "number-swap"]], "About 1,000."),
          SL("Up to this many were taken prisoner...", "5,000", [["500", "number-swap"], ["50,000", "number-swap"]], "Up to 5,000.")] },
        { story: "Which was longer, the rule without Parliament or the wars?", slots: [
          SL("Charles ruled without Parliament for about...", "11 years", [["1 year", "number-swap"], ["110 years", "number-swap"]], "11 years."),
          SL("The Civil Wars ran for about...", "9 years", [["90 years", "number-swap"], ["1 year", "number-swap"]], "9 years."),
          SL("The longer of the two was...", "the rule without Parliament", [["the Civil Wars", "false-certainty"], ["they were equal", "false-certainty"]], "11 against 9."),
          SL("The Civil Wars began in...", "1642", [["1624", "number-swap"], ["1742", "number-swap"]], "1642.")] }
      ] } }, [
        Q("About how many men did the New Model Army have at Naseby?", "12,000", [["1,200", "number-swap"], ["120,000", "number-swap"]], "12,000.", "NAM-WARS"),
        Q("About how many men did the Royalists have at Naseby?", "10,000", [["1,000", "number-swap"], ["100,000", "number-swap"]], "Around 10,000.", "NAM-WARS"),
        Q("About how many Royalists were killed at Naseby?", "1,000", [["100", "number-swap"], ["100,000", "number-swap"]], "About 1,000.", "NAM-WARS"),
        Q("How many years did Charles rule without Parliament?", "11", [["1", "number-swap"], ["111", "number-swap"]], "Eleven.", "NAM-WARS"),
        Q("How many years do the three Civil Wars cover, 1642 to 1651?", "9", [["90", "number-swap"], ["19", "number-swap"]], "Nine.", "EH-CIVIL"),
        Q("What is an estimate?", "A careful guess", [["An exact count", "false-certainty"], ["A secret code", "word-guess"]], "A careful guess.", "NAM-WARS", true)
      ]),
      lv(7, "calculate", "stuart-sums", [
        { say: "Charles I reigned from 1625 to 1649. 1649 minus 1625 is 24 years.", svg: tpStrip("Years AD", 1620, 1655, [["Charles I", 1625, 1649, "#c8432f"]], [["1625", 1625], ["1649", 1649]]), predict: P("What is 1649 minus 1625?", ["24", "34", "14"], 0, "24 years."), fact: "Charles I reigned from 1625 to 1649, which is 24 years.", words: [["subtract", "to take one number away from another"]] },
        { say: "England had no king from 1649 to 1660. 1660 minus 1649 is 11 years.", svg: tpStrip("Years AD", 1640, 1670, [["No king", 1649, 1660, "#8a8f98"]], [["1649", 1649], ["1660", 1660]]), predict: P("What is 1660 minus 1649?", ["11", "21", "9"], 0, "11 years."), fact: "England had no king from January 1649 to May 1660, about 11 years.", words: [["gap", "a time or space with nothing in it"]] },
        { say: "The Gunpowder Plot was in 1605. The Great Fire was in 1666. 1666 minus 1605 is 61 years.", svg: tpChain(["1605: Gunpowder Plot", "61 years", "1666: Great Fire"]), predict: P("What is 1666 minus 1605?", ["61", "51", "71"], 0, "61 years."), fact: "The Gunpowder Plot was in 1605 and the Great Fire in 1666, 61 years apart.", words: [["apart", "separated by a gap of time or space"]] },
        { say: "At Naseby the New Model Army had 12,000 men and the Royalists around 10,000. The difference is 2,000.", svg: tpBars("The difference", [["12,000 minus 10,000", 2000, "#8a4a9e"]], 2500, ""), predict: P("What is 12,000 minus 10,000?", ["2,000", "20,000", "200"], 0, "2,000."), fact: "At Naseby the armies differed by about 2,000 men (12,000 against around 10,000).", words: [["difference", "how much bigger one number is than another"]] },
        { say: "The Great Fire destroyed 87 of London's 109 churches. 109 minus 87 is 22 that were left.", svg: tpBars("Churches", [["Left standing", 22, "#17856b"], ["Destroyed", 87, "#c8432f"]], 100, ""), predict: P("What is 109 minus 87?", ["22", "32", "12"], 0, "22."), fact: "The Great Fire destroyed 87 of 109 churches, so 22 survived (London Museum).", words: [["survive", "to still exist after danger"]] }
      ], { engine: "predict", cfg: { title: "Stuart sums", beats: [
        { say: "Charles I reigned from 1625 to 1649.", svg: tpChain(["1625 to 1649", "?"]), reveal: tpChain(["1625 to 1649", "24 years"]), predict: P("How many years is that?", ["24", "34", "14"], 0, "24.") },
        { say: "The plot was in 1605. The fire was in 1666.", svg: tpChain(["1605", "1666", "?"]), reveal: tpChain(["1605", "1666", "61 years apart"]), predict: P("How many years apart?", ["61", "51", "71"], 0, "61.") },
        { say: "87 of 109 churches burned.", svg: tpChain(["109 churches", "87 burned", "?"]), reveal: tpChain(["109 churches", "87 burned", "22 left"]), predict: P("How many were left?", ["22", "32", "12"], 0, "22.") }
      ] } }, [
        Q("What is 1649 minus 1625?", "24", [["34", "calc-slip"], ["14", "calc-slip"]], "24.", "ROYAL-CHARLES1"),
        Q("What is 1660 minus 1649?", "11", [["21", "calc-slip"], ["9", "calc-slip"]], "11.", "PARL-CIVIL"),
        Q("What is 1666 minus 1605?", "61", [["51", "calc-slip"], ["71", "calc-slip"]], "61.", "LM-FIRE"),
        Q("What is 12,000 minus 10,000?", "2,000", [["20,000", "calc-slip"], ["200", "calc-slip"]], "2,000.", "NAM-WARS"),
        Q("What is 109 minus 87?", "22", [["32", "calc-slip"], ["12", "calc-slip"]], "22.", "LM-FIRE"),
        Q("What does subtract mean?", "Take one number away from another", [["Add two numbers", "word-guess"], ["Multiply by ten", "word-guess"]], "Take away.", "NAM-WARS", true)
      ]),
      lv(8, "interpret", "the-trial", [
        { say: "In 1647 Charles was a prisoner. He still plotted with the Scots to win back England. The plan failed and angered Parliament.", svg: tpChain(["1647: a prisoner", "Plots with the Scots", "Parliament angry"]), fact: "Charles was taken prisoner in 1647. While imprisoned he plotted with the Scots to take back England (London Museum).", words: [["prisoner", "a person who is held captive"]] },
        { say: "In December 1648 MPs who supported the king were kept out of Parliament. This was Pride's Purge. The MPs who were left are called the Rump Parliament.", svg: tpCards("December 1648", [["Pride's Purge", "King's friends|kept out"], ["Left behind", "The Rump|Parliament"]]), fact: "Pride's Purge kept MPs who sympathised with the king out of Parliament. The Rump Parliament put Charles I on trial for treason (Oak).", words: [["purge", "to remove people from a group"]] },
        { say: "Charles was charged with high treason. Treason means betraying your own country. He would not say guilty or not guilty.", svg: tpCards("The trial", [["The charge", "High|treason"], ["His answer", "Would not|plead"]], ["#c8761f", "#2f5fd0"]), predict: P("What did Charles refuse to do?", ["Say guilty or not guilty", "Leave London", "Speak to Parliament"], 0, "He would not plead."), fact: "Charles was charged with high treason. He refused to plead guilty or not guilty (London Museum).", words: [["treason", "betraying your own country"]] },
        { say: "Charles said the court had no power over a king chosen by God. Fifty-nine men signed the order for his death, Oliver Cromwell among them.", svg: tpBars("Signed the order", [["Men who signed", 59, "#8a4a9e"]], 70, ""), fact: "Charles denied the court's power over a monarch chosen by God. The death warrant was signed by 59 men, including Cromwell (London Museum).", words: [["warrant", "an official order in writing"]] },
        { say: "On 30 January 1649 Charles I was executed outside the Banqueting House in Whitehall.", svg: stHallSVG("Banqueting House", 0), fact: "Charles I was executed on 30 January 1649 outside the Banqueting House in Whitehall.", words: [["execute", "to put to death by order of the law"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "His argument or the charge?", hint: "What did Charles say? What was said against him?",
        bins: [{ id: "king", label: "What Charles said" }, { id: "charge", label: "What was said against him" }],
        items: [{ id: "god", label: "A king is chosen by God", icon: "pen", bin: "king" }, { id: "pow", label: "The court has no power over a king", icon: "pen", bin: "king" }, { id: "ple", label: "He would not say guilty or not guilty", icon: "paper", bin: "king" }, { id: "tre", label: "Charged with high treason", icon: "paper", bin: "charge" }, { id: "sco", label: "Plotted with the Scots while a prisoner", icon: "ruler", bin: "charge" }, { id: "tyr", label: "Called a tyrant, traitor and public enemy", icon: "beads", bin: "charge" }] }, SORTCFG) }, [
        Q("What was Charles I charged with?", "High treason", [["Piracy", "false-certainty"], ["Building a palace", "false-certainty"]], "High treason.", "LM-CHARLES"),
        Q("How many men signed Charles I's death warrant?", "59", [["5", "number-swap"], ["590", "number-swap"]], "59.", "LM-CHARLES"),
        Q("Where was Charles I executed?", "Outside the Banqueting House in Whitehall", [["At the Tower of London", "place-swap"], ["At Naseby", "place-swap"]], "Whitehall.", "HRP-BANQ"),
        Q("On what date was Charles I executed?", "30 January 1649", [["30 January 1066", "time-direction"], ["30 January 1949", "number-swap"]], "30 January 1649.", "LM-CHARLES"),
        Q("What was Pride's Purge?", "MPs who backed the king were kept out of Parliament", [["A fire in the City", "false-certainty"], ["A treaty with Spain", "false-certainty"]], "A purge of MPs.", "OAK-CIVIL"),
        Q("What does treason mean?", "Betraying your own country", [["Winning a battle", "word-guess"], ["Selling bread", "word-guess"]], "Betraying your country.", "LM-CHARLES", true)
      ]),
      lv(9, "distinguish", "no-king", [
        { say: "After 1649 there was no king. In December 1653 Oliver Cromwell became Lord Protector. That was his title. He was not crowned king.", svg: tpChain(["1649: no king", "Dec 1653: Lord Protector", "Cromwell, not king"]), fact: "Oliver Cromwell was made Lord Protector in December 1653 under the Instrument of Government (UK Parliament).", words: [["Protector", "a leader who guards the country"]] },
        { say: "Cromwell died on 3 September 1658, aged 59. His son Richard took over. He could not manage Parliament or the army.", svg: tpStrip("Years AD", 1650, 1662, [["Cromwell leads", 1653, 1658, "#8a4a9e"], ["Richard", 1658, 1659, "#c8761f"]], [["1653", 1653], ["1658", 1658]]), predict: P("Who took over after Oliver Cromwell?", ["His son Richard", "Charles I", "Guy Fawkes"], 0, "His son Richard."), fact: "Cromwell died on 3 September 1658 aged 59. His son Richard gave up power in 1659 (Royal Museums Greenwich).", words: [["successor", "the person who takes over next"]] },
        { say: "Some writers call Cromwell a king in all but name. His title was still Lord Protector. People disagree about how to describe his power.", svg: tpCards("Debated", [["His title", "Lord|Protector"], ["His power", "Like a|king?"]]), fact: "The University of Exeter calls Cromwell king in all but name, but his title was Lord Protector.", words: [["title", "a name that shows a person's rank"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Zane says: Oliver Cromwell was crowned king.", "Is Zane right?", "No, he was Lord Protector", [["Yes, in 1649", "false-certainty"], ["Yes, in 1660", "false-certainty"]], "Lord Protector, not king.", "PARL-CIVIL"),
        CL("Amira says: The Gunpowder Plot blew up the House of Lords.", "Is Amira right?", "No, the plot was found out in time", [["Yes, in 1605", "overclaim"], ["Yes, but only the cellar", "overclaim"]], "It was discovered.", "GP-PLOT"),
        CL("Leo says: Charles I was executed at the Tower of London.", "Is Leo right?", "No, outside the Banqueting House in Whitehall", [["Yes, at the White Tower", "place-swap"], ["Yes, at Windsor", "place-swap"]], "At Whitehall.", "LM-CHARLES")
      ] } }, [
        Q("What was Oliver Cromwell's title from December 1653?", "Lord Protector", [["King", "false-certainty"], ["Pope", "false-certainty"]], "Lord Protector.", "PARL-CIVIL"),
        Q("When did Oliver Cromwell die?", "3 September 1658", [["3 September 1558", "number-swap"], ["3 September 1758", "number-swap"]], "3 September 1658.", "RMG-CROMWELL"),
        Q("Who took over after Oliver Cromwell?", "His son Richard", [["Charles I", "person-swap"], ["Fairfax", "person-swap"]], "Richard.", "RMG-CROMWELL"),
        Q("Was the Gunpowder Plot successful?", "No, it was found out", [["Yes, Parliament was destroyed", "overclaim"], ["Yes, but only for a day", "overclaim"]], "It failed.", "GP-PLOT"),
        Q("Who was one of the 59 men who signed Charles I's death warrant?", "Oliver Cromwell", [["Guy Fawkes", "person-swap"], ["Monteagle", "person-swap"]], "Cromwell signed.", "RMG-CROMWELL"),
        Q("What is a successor?", "The person who takes over next", [["A kind of ship", "word-guess"], ["A royal flag", "word-guess"]], "The next person.", "RMG-CROMWELL", true)
      ]),
      lv(10, "imagine", "great-fire", [
        { say: "Imagine Sunday 2 September 1666. About 1 am a fire starts in Thomas Farriner's bakery in Pudding Lane.", svg: stFireSVG("Pudding Lane", 0), fact: "The Great Fire began about 1 am on Sunday 2 September 1666 in Thomas Farriner's bakery in Pudding Lane (London Museum).", words: [["bakery", "a place where bread is baked"]] },
        { say: "It had been a dry summer. Timber houses stood close together. Strong winds blew the flames from house to house.", svg: stFireSVG("Why it spread", 2), predict: P("What helped the fire spread?", ["Strong winds and timber houses", "Heavy rain", "Stone walls"], 0, "Wind and wood."), fact: "A dry summer, timber houses packed close together and strong winds helped the fire spread (London Museum).", words: [["timber", "wood used for building"]] },
        { say: "The fire raged for five days, from 2 to 6 September.", svg: tpChain(["Sun 2 Sept: starts", "Days of fire", "6 Sept: over"]), fact: "The Great Fire raged from 2 to 6 September 1666 (London Museum and Royal Museums Greenwich).", words: [["rage", "to burn or fight fiercely"]] },
        { say: "It destroyed 13,200 houses and 87 of the city's 109 churches. About 100,000 people lost their homes.", svg: tpCards("Lost in the fire", [["Houses", "13,200"], ["Churches", "87 of 109"], ["Homeless", "About|100,000"]]), fact: "The fire destroyed 13,200 houses and 87 of 109 churches. About 100,000 people were left homeless (London Museum).", words: [["homeless", "without a home"]] },
        { say: "Very few deaths were recorded. Royal Museums Greenwich says six are known. The Museum of London says fewer than ten. Others may not have been written down.", svg: tpBars("Deaths recorded", [["Royal Museums Greenwich", 6, "#8a4a9e"], ["Museum of London, fewer than", 10, "#8a8f98"]], 12, ""), fact: "Only a handful of deaths were recorded: six according to Royal Museums Greenwich and fewer than ten according to the Museum of London.", words: [["recorded", "written down at the time"]] }
      ], { engine: "explain", cfg: { title: "The Great Fire", hint: "Think about wood, wind and weather.", cases: [
        { story: "Why did the Great Fire of 1666 spread so far?", slots: [
          SL("It began in a...", "bakery", [["church", "false-certainty"], ["ship", "false-certainty"]], "A bakery."),
          SL("The summer had been...", "dry", [["wet", "false-certainty"], ["snowy", "false-certainty"]], "Dry."),
          SL("Many houses were made of...", "timber", [["stone", "material-guess"], ["glass", "material-guess"]], "Timber."),
          SL("Strong winds blew the flames...", "from house to house", [["out to sea", "false-certainty"], ["back to Pudding Lane", "false-certainty"]], "House to house.")] },
        { story: "How big was the Great Fire of London?", slots: [
          SL("The fire raged for about...", "five days", [["five hours", "number-swap"], ["five weeks", "number-swap"]], "Five days."),
          SL("It destroyed about...", "13,200 houses", [["132 houses", "number-swap"], ["1,320,000 houses", "number-swap"]], "13,200."),
          SL("It destroyed 87 of...", "109 churches", [["10 churches", "number-swap"], ["1,090 churches", "number-swap"]], "109 churches."),
          SL("About this many lost their homes...", "100,000 people", [["10 people", "number-swap"], ["100 million people", "number-swap"]], "About 100,000.")] }
      ] } }, [
        Q("Where did the Great Fire begin?", "A bakery in Pudding Lane", [["A church in Whitehall", "place-swap"], ["The Tower of London", "place-swap"]], "Pudding Lane.", "LM-FIRE"),
        Q("In which month was the Great Fire?", "September", [["March", "time-direction"], ["December", "time-direction"]], "September.", "LM-FIRE"),
        Q("How many days did the Great Fire rage?", "Five", [["One", "number-swap"], ["Fifty", "number-swap"]], "Five days.", "RMG-FIRE"),
        Q("About how many houses were destroyed?", "13,200", [["132", "number-swap"], ["1,320,000", "number-swap"]], "13,200.", "LM-FIRE"),
        Q("Why did the fire spread quickly?", "Dry weather, timber houses and strong winds", [["Heavy rain and stone walls", "false-certainty"], ["Snow and ice", "false-certainty"]], "Wood, wind and dry weather.", "LM-FIRE"),
        Q("What is timber?", "Wood used for building", [["A kind of stone", "word-guess"], ["A type of cloth", "word-guess"]], "Wood.", "LM-FIRE", true)
      ]),
      lv(11, "connect", "back-to-a-king", [
        { say: "After Oliver Cromwell died his son Richard became Lord Protector. He could not manage Parliament or the army.", svg: tpChain(["1658: Cromwell dies", "Richard in charge", "Parliament and army unsettled"]), fact: "Political chaos followed Cromwell's death in September 1658. His son Richard could not manage Parliament or the army (UK Parliament).", words: [["chaos", "a state of confusion"]] },
        { say: "On 16 March 1660 the Long Parliament dissolved itself and called new elections.", svg: tpCards("March 1660", [["Long Parliament", "Dissolved|16 March"], ["Next", "New|elections"]]), fact: "The Long Parliament was dissolved on 16 March 1660 and new elections were called (UK Parliament).", words: [["dissolve", "to end an official group or meeting"]] },
        { say: "The new assembly was called the Convention. In May 1660 it invited Charles II, the late king's son, to return.", svg: tpChain(["The Convention", "May 1660", "Charles II invited home"]), predict: P("Who was invited to return in May 1660?", ["Charles II", "Richard Cromwell", "James I"], 0, "Charles II."), fact: "The Convention invited Charles II, the late king's exiled heir, to return in May 1660 (UK Parliament).", words: [["exile", "living away from your homeland by force"]] },
        { say: "This is called the Restoration. The king came back and so did Parliament. The National Army Museum says that after Naseby the monarch would never again be supreme.", svg: tpChain(["1649: no king", "1660: Restoration", "King and Parliament"]), fact: "The National Army Museum says Naseby ensured the monarch would never again be supreme in British politics.", words: [["restore", "to bring back"]] },
        { say: "Six years later, in 1666, came the Great Fire. The royal baker's house was where it began.", svg: tpStrip("Years AD", 1640, 1670, [["Civil Wars", 1642, 1651, "#c8432f"], ["Restoration", 1660, 1661, "#17856b"], ["Great Fire", 1666, 1667, "#e8761f"]], [["1660", 1660], ["1666", 1666]]), fact: "The Great Fire began in the king's baker's house in Pudding Lane in 1666, in the years after the Restoration (Royal Museums Greenwich).", words: [["royal", "of the king or queen"]] }
      ], { engine: "predict", cfg: { title: "Back to a king", beats: [
        { say: "Cromwell dies.", svg: tpChain(["1658: Cromwell dies", "?"]), reveal: tpChain(["1658: Cromwell dies", "Richard takes over", "He cannot manage"]), predict: P("Who took over?", ["His son Richard", "Charles I", "Fairfax"], 0, "Richard.") },
        { say: "Parliament decides.", svg: tpChain(["16 March 1660", "?"]), reveal: tpChain(["16 March 1660", "Long Parliament dissolved", "New elections"]), predict: P("What did the Long Parliament do?", ["Dissolved itself", "Went to war", "Crowned Richard"], 0, "It dissolved itself.") },
        { say: "May 1660.", svg: tpChain(["May 1660", "?"]), reveal: tpChain(["May 1660", "Convention invites Charles II", "Restoration"]), predict: P("What came back?", ["The monarchy", "The Armada", "The Romans"], 0, "The monarchy.") }
      ] } }, [
        Q("What happened to Parliament in March 1660?", "The Long Parliament dissolved itself", [["It crowned Richard", "false-certainty"], ["It moved to Oxford", "false-certainty"]], "It dissolved itself.", "PARL-CIVIL"),
        Q("Who did the Convention invite to return in May 1660?", "Charles II", [["Richard Cromwell", "person-swap"], ["James I", "person-swap"]], "Charles II.", "PARL-CIVIL"),
        Q("What is the return of the king in 1660 called?", "The Restoration", [["The Armada", "word-guess"], ["The Domesday", "word-guess"]], "The Restoration.", "PARL-CIVIL"),
        Q("Which year was the Great Fire?", "1666", [["1566", "number-swap"], ["1766", "number-swap"]], "1666.", "LM-FIRE"),
        Q("Who could not manage Parliament or the army after 1658?", "Richard Cromwell", [["Fairfax", "person-swap"], ["Charles II", "person-swap"]], "Richard Cromwell.", "RMG-CROMWELL"),
        Q("What does restore mean?", "To bring back", [["To throw away", "word-guess"], ["To hide", "word-guess"]], "To bring back.", "PARL-CIVIL", true)
      ]),
      lv(12, "synthesise", "recorded-or-debated", [
        { say: "Some things are well recorded. Guy Fawkes was found on the night of 4 to 5 November 1605. Charles I was executed on 30 January 1649. The Great Fire began on 2 September 1666.", svg: tpChain(["Nov 1605: plot found", "30 Jan 1649", "2 Sept 1666"]), fact: "Fawkes was found on the night of 4 to 5 November 1605. Charles I was executed on 30 January 1649. The Great Fire began on 2 September 1666.", words: [["recorded", "written down at the time"]] },
        { say: "Sources differ on small things. The London Museum says Charles entered the Commons on 3 January 1642. UK Parliament gives 4 January.", svg: tpCards("Two dates", [["London Museum", "3 January|1642"], ["UK Parliament", "4 January|1642"]], ["#2f5fd0", "#c8761f"]), predict: P("Do all sources give the same date?", ["No, they differ by a day", "Yes, exactly", "No source gives one"], 0, "They differ by a day."), fact: "The London Museum gives 3 January 1642 for Charles's visit to the Commons. A UK Parliament page gives 4 January.", words: [["source", "where information comes from"]] },
        { say: "Sources also differ on how much of London burned. The Museum of London collections says one third. The London Museum says four fifths. Royal Museums Greenwich says 85% of the City.", svg: tpBars("How much burned", [["Four fifths", 80, "#c8432f"], ["85% of the City", 85, "#8a4a9e"], ["One third", 33, "#8a8f98"]], 100, "%"), fact: "Sources give different shares of London burned: one third, four fifths, or 85% of the City. They may measure different areas.", words: [["measure", "to find the size of something"]] },
        { say: "Historians still debate why the Civil War began. Oak National Academy teaches that historians have argued about the causes.", svg: tpCards("Debated", [["Why war began", "Historians|disagree"], ["So we say", "Several|causes"]]), fact: "Historians have debated the causes of the Civil War before reaching their own judgements (Oak National Academy).", words: [["judgement", "a careful opinion after thinking"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Recorded or debated?", hint: "Dates are firm. Shares and causes are argued.",
        bins: [{ id: "rec", label: "Well recorded" }, { id: "deb", label: "Debated or differing" }],
        items: [{ id: "pro", label: "Guy Fawkes was found on the night of 4 to 5 November 1605", icon: "paper", bin: "rec" }, { id: "exe", label: "Charles I was executed on 30 January 1649", icon: "paper", bin: "rec" }, { id: "fir", label: "The Great Fire began on 2 September 1666", icon: "paper", bin: "rec" }, { id: "why", label: "Exactly why the Civil War broke out", icon: "pen", bin: "deb" }, { id: "bur", label: "How much of London burned", icon: "ruler", bin: "deb" }, { id: "com", label: "The exact day Charles entered the Commons", icon: "pen", bin: "deb" }] }, SORTCFG) }, [
        Q("Which of these is well recorded?", "Charles I was executed on 30 January 1649", [["Exactly why the Civil War broke out", "false-certainty"], ["How much of London burned", "false-certainty"]], "Recorded.", "LM-CHARLES"),
        Q("Which is debated or differs between sources?", "How much of London burned", [["That the fire began in September 1666", "false-certainty"], ["That Parliament was due to open on 5 November 1605", "false-certainty"]], "Sources differ.", "LM-FIRE"),
        Q("Which dynasty ruled England from 1603?", "The Stuarts", [["The Tudors", "time-direction"], ["The Normans", "time-direction"]], "The Stuarts.", "ROYAL-CHARLES1"),
        Q("What was the Restoration?", "The return of a king in 1660", [["The rebuilding of London", "false-certainty"], ["The end of the Gunpowder Plot", "false-certainty"]], "The monarchy returned.", "PARL-CIVIL"),
        Q("What happened to Parliament after Naseby, according to the museum?", "The monarch would never again be supreme", [["Parliament was shut for good", "overclaim"], ["The king ruled alone again", "overclaim"]], "Never again supreme.", "NAM-WARS"),
        Q("What does debated mean?", "People argue about it", [["Everyone agrees", "false-certainty"], ["It is written in stone", "word-guess"]], "People argue.", "OAK-CIVIL", true)
      ])
    ]
  });
})();
