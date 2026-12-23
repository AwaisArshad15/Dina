// Geography G15: Trade and economic activity. 12 levels. Prefix gi.

function giTradeSVG(cap, n) {
  let s = tpBg(cap, "#e6eef5", "#eef3ec");
  const T = function (x, y, t, sz, anchor) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (sz || 10) + 'px">' + t + "</text>"; };
  const ST = 'stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
  if (n === 1) {
    // supply chain: primary, secondary, tertiary
    const crop = '<rect x="40" y="108" width="80" height="34" rx="4" fill="#e7f1df" ' + ST + '/><path d="M54,138 L54,118 M72,138 L72,114 M90,138 L90,118 M108,138 L108,116" stroke="#5fa763" stroke-width="3" stroke-linecap="round"/>';
    const fact = '<rect x="164" y="112" width="72" height="30" fill="#efe4d6" ' + ST + '/><rect x="176" y="92" width="10" height="20" fill="#8a6a42" ' + ST + '/><rect x="204" y="98" width="10" height="14" fill="#8a6a42" ' + ST + "/>";
    const shop = '<rect x="284" y="110" width="76" height="32" fill="#fbfbf4" ' + ST + '/><path d="M278,110 L366,110 L358,94 L286,94 Z" fill="#c8432f" ' + ST + '/><rect x="314" y="120" width="16" height="22" fill="#2f5fd0" ' + ST + "/>";
    const arr1 = '<path d="M126,126 L158,126" stroke="' + INK + '" stroke-width="2" fill="none"/><polygon points="158,121 168,126 158,131" fill="' + INK + '"/>';
    const arr2 = '<path d="M242,126 L274,126" stroke="' + INK + '" stroke-width="2" fill="none"/><polygon points="274,121 284,126 274,131" fill="' + INK + '"/>';
    let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + crop + T(80, 160, "Primary", 11) + T(80, 174, "Raw materials", 9) + "</g>";
    g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + arr1 + fact + T(200, 160, "Secondary", 11) + T(200, 174, "Making things", 9) + "</g>";
    g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + arr2 + shop + T(322, 160, "Tertiary", 11) + T(322, 174, "Services", 9) + "</g>";
    return s + g + kCap(cap);
  }
  // two countries, goods going out and coming in
  const boxA = '<rect x="30" y="70" width="110" height="90" rx="10" fill="#e7f1df" ' + ST + "/>" + T(85, 90, "Country A", 12);
  const boxB = '<rect x="260" y="70" width="110" height="90" rx="10" fill="#efe4d6" ' + ST + "/>" + T(315, 90, "Country B", 12);
  const out = '<path d="M146,106 L252,106" stroke="#2f5fd0" stroke-width="3" fill="none"/><polygon points="252,99 264,106 252,113" fill="#2f5fd0"/>' + T(200, 98, "Export from A", 10);
  const inn = '<path d="M254,136 L148,136" stroke="#c8432f" stroke-width="3" fill="none"/><polygon points="148,129 136,136 148,143" fill="#c8432f"/>' + T(200, 154, "Import into A", 10);
  const crateA = '<rect x="52" y="108" width="26" height="22" fill="#c8761f" ' + ST + '/><rect x="84" y="118" width="26" height="22" fill="#8a4a9e" ' + ST + "/>";
  let g = '<g data-seq="0/3" data-rise="6" data-ms="560">' + boxA + boxB + crateA + "</g>";
  g += '<g data-seq="1/3" data-rise="6" data-ms="560">' + out + "</g>";
  g += '<g data-seq="2/3" data-rise="6" data-ms="560">' + inn + "</g>";
  return s + g + kCap(cap);
}

(function () {
  const SRC = [
    { id: "NC-TRADE", text: "National Curriculum in England, geography, key stage 2: describe and understand key aspects of human geography, including economic activity including trade links, and the distribution of natural resources (checked 23 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study/national-curriculum-in-england-geography-programmes-of-study" },
    { id: "OAK-GT", text: "Oak National Academy, Global trade (Year 6): global trade is the exchange of goods, money and services between countries; globalisation means the links and interdependencies between countries all around the world; something manufactured is made by humans, not nature (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/geography-primary-ks2/units/global-trade-how-do-we-get-our-stuff/lessons/global-trade" },
    { id: "OAK-IE", text: "Oak National Academy, Imports and exports (Year 6): global trade involves exporting goods from one country and importing them into other countries; imported goods are brought in from another country; manufactured goods are made out of raw materials; import and export data show the types and amounts of things countries trade (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/imports-and-exports" },
    { id: "OAK-IMP", text: "Oak National Academy, The importance of trade (Year 8): commodities are raw materials which can be bought and sold (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-importance-of-trade" },
    { id: "OAK-ET", text: "Oak National Academy, Ethical trading (Year 6): fair trade aims to make sure farmers get a fair price for their products (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/ethical-trading" },
    { id: "OAK-CONT", text: "Oak National Academy, How does globalisation affect trade (key stage 3): shipping containers have made trade cheaper and efficient (checked 23 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/how-does-globalisation-affect-trade-crt64e" },
    { id: "RGS-GT", text: "Royal Geographical Society, Global trade module overview: pupils learn that the natural resources, land mass and climate of a country determine what types of food it exports and imports; global trade gives access to foods that cannot be obtained within the UK's borders; fairtrade products can cost a little more (checked 23 Dec 2026).", url: "https://rgs.org/schools/teaching-resources/global-trade" },
    { id: "RGS-L1", text: "Royal Geographical Society, Global trade lesson one, How did trade get global: pupils learn that through time trade has become increasingly global; trade can happen at local, national and global scale (checked 23 Dec 2026).", url: "https://www.rgs.org/media/va2dcw1y/globaltradelesson1lessonplan.doc" },
    { id: "RGS-SC", text: "Royal Geographical Society, Global trade lesson three, The global supply chain: manufactured items go through three stages of production, primary, secondary and tertiary; primary means extracting raw materials such as farming, mining, fishing and forestry; secondary means turning raw materials into other products such as wood into furniture, tin into mobile phones and fish into fish fingers; the RGS describes a pattern in which the primary and secondary stages are usually in less economically developed countries and the tertiary stage in more developed countries (checked 23 Dec 2026).", url: "https://www.rgs.org/schools/resources-for-schools/global-trade/the-global-supply-chain/" },
    { id: "RGS-PAT", text: "Royal Geographical Society, Global trade module overview: a pattern of global trade is that more developed countries export valuable manufactured goods and import less valuable primary products (checked 23 Dec 2026).", url: "https://www.rgs.org/media/epdjbb30/globaltrademoduleoverview.pdf" },
    { id: "RGS-DATA", text: "Royal Geographical Society, Global trade: one lesson involves interpreting and creating graphs of UK exports. The sums in this app use invented practice numbers, not real trade figures (checked 23 Dec 2026).", url: "https://rgs.org/schools/teaching-resources/global-trade" },
    { id: "MEAD-SEC", text: "Meadowhead School knowledge organiser (secondary): goods come from raw materials (primary), are manufactured into a product (secondary), then transported and sold (tertiary); tertiary jobs include teachers, doctors, shop assistants and cleaners (checked 23 Dec 2026, secondary source).", url: "https://meadowhead.sheffield.sch.uk/_site/data/files/curriculum/subjects/knowledge%20organisers/geography/dec-2024/B47592CBC8B7D8C7C67B99F922403250.pdf" },
    { id: "SAVE-SEC", text: "Save My Exams, Cambridge O Level geography (secondary): employment is divided into four sectors, primary, secondary, tertiary and quaternary, with a researcher as the quaternary example (checked 23 Dec 2026, secondary source).", url: "https://www.savemyexams.com/o-level/geography/cie/25/revision-notes/changing-economies/changing-employment-structures/classification-of-different-industries/" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-trade", subject: "social", geo: true, year: 5, strand: "Geography: Trade and economic activity", title: "Trade and economic activity", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "what-is-trade", [
        { say: "Trade is buying and selling. Global trade is the exchange of goods, money and services between countries.", svg: tpCards("Trade", [["Goods", "Things you can move"], ["Money", "Paid in return"]], ["#2f5fd0", "#c8761f"]), fact: "Global trade is the exchange of goods, money and services between countries (Oak National Academy).", words: [["trade", "buying and selling"], ["goods", "things that people can move around"]] },
        { say: "Trade can happen at three scales. Local is close by. National is across a country. Global is across the world.", svg: tpChain(["Local", "National", "Global"]), predict: P("Trade across the whole world is at which scale?", ["Global", "Local"], 0, "Global."), fact: "Trade can happen at local, national and global scale (Royal Geographical Society).", words: [["scale", "how big an area something covers"]] },
        { say: "Through time, trade has become more and more global.", svg: tpChain(["Stone Age", "1600s", "Today"]), fact: "Through time, trade has become increasingly global (Royal Geographical Society).", words: [["global", "across the whole world"]] },
        { say: "Geography studies trade as economic activity. Economic activity means the ways people earn a living and exchange things.", svg: tpCards("Economic activity", [["Trade", "Buying and selling"], ["Trade links", "Between places"]], ["#17856b", "#8a4a9e"]), fact: "Pupils learn about economic activity including trade links (National Curriculum).", words: [["economic activity", "the ways people earn a living and exchange things"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Trade or not trade?", hint: "Is something being bought or sold?",
        bins: [{ id: "t", label: "Trade" }, { id: "n", label: "Not trade" }],
        items: [{ id: "a", label: "Buying fruit in a shop", icon: "home", bin: "t" }, { id: "b", label: "Selling a toy for money", icon: "block", bin: "t" }, { id: "c", label: "A shop buying goods from abroad", icon: "waves", bin: "t" }, { id: "d", label: "Picking an apple from your own tree", icon: "paper", bin: "n" }, { id: "e", label: "Drawing a picture", icon: "pen", bin: "n" }, { id: "f", label: "Running in a park", icon: "ruler", bin: "n" }] }, SORTCFG) }, [
        Q("What is global trade?", "The exchange of goods, money and services between countries", [["Moving house", "word-guess"], ["Growing food at home", "word-guess"]], "Exchange between countries.", "OAK-GT"),
        Q("Which is the biggest scale of trade?", "Global", [["Local", "word-guess"], ["National", "word-guess"]], "Global.", "RGS-L1"),
        Q("Which is the smallest scale of trade?", "Local", [["Global", "word-guess"], ["National", "word-guess"]], "Local.", "RGS-L1"),
        Q("Has trade become more or less global through time?", "More global", [["Less global", "time-direction"], ["No change", "time-direction"]], "More global.", "RGS-L1"),
        Q("What does goods mean?", "Things that people can move around", [["Things you can only do", "word-guess"], ["Kinds of weather", "word-guess"]], "Things moved around.", "OAK-IE"),
        Q("What does scale mean here?", "How big an area something covers", [["How heavy it is", "word-guess"], ["How old it is", "word-guess"]], "Area covered.", "RGS-L1", true)
      ]),
      lv(2, "observe", "import-or-export", [
        { say: "Countries export goods when they send them out to other countries.", svg: giTradeSVG("Export", 0), fact: "Global trade involves exporting goods from one country (Oak National Academy).", words: [["export", "to send goods out to another country"]] },
        { say: "Countries import goods when they bring them in from another country.", svg: giTradeSVG("Import", 0), predict: P("Goods brought in from another country are...", ["Imports", "Exports"], 0, "Imports."), fact: "Imported goods are brought in from another country (Oak National Academy).", words: [["import", "to bring goods in from another country"]] },
        { say: "One country's export is another country's import. The same goods can be both, depending on which country you look from.", svg: tpCards("Two views", [["Country A", "Exports them"], ["Country B", "Imports them"]], ["#2f5fd0", "#c8432f"]), fact: "Global trade involves exporting goods from one country and importing them into other countries (Oak National Academy).", words: [["perspective", "the point from which you look at something"]] },
        { say: "Import and export data show what types and how much different countries trade.", svg: tpCards("Data", [["Types", "What is traded"], ["Amounts", "How much"]], ["#17856b", "#8a4a9e"]), fact: "Import and export data show the types and amounts of things countries trade (Oak National Academy).", words: [["data", "facts and numbers that have been collected"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Import or export?", hint: "Coming in or going out?",
        bins: [{ id: "i", label: "Import (comes in)" }, { id: "e", label: "Export (goes out)" }],
        items: [{ id: "a", label: "Goods brought in from another country", icon: "block", bin: "i" }, { id: "b", label: "A shop stocks goods from abroad", icon: "home", bin: "i" }, { id: "c", label: "A country buys goods from elsewhere", icon: "waves", bin: "i" }, { id: "d", label: "Goods sent out to another country", icon: "block", bin: "e" }, { id: "e", label: "A factory sells its products abroad", icon: "home", bin: "e" }, { id: "f", label: "A country sells goods to elsewhere", icon: "waves", bin: "e" }] }, SORTCFG) }, [
        Q("What does export mean?", "To send goods out to another country", [["To bring goods in", "word-guess"], ["To grow goods", "word-guess"]], "Send out.", "OAK-IE"),
        Q("What does import mean?", "To bring goods in from another country", [["To send goods out", "word-guess"], ["To throw goods away", "word-guess"]], "Bring in.", "OAK-IE"),
        Q("Goods sent out to another country are called...", "Exports", [["Imports", "word-guess"], ["Maps", "word-guess"]], "Exports.", "OAK-IE"),
        Q("Goods brought in from abroad are called...", "Imports", [["Exports", "word-guess"], ["Rivers", "word-guess"]], "Imports.", "OAK-IE"),
        Q("What do import and export data show?", "The types and amounts of things countries trade", [["The weather each day", "false-certainty"], ["Where mountains are", "false-certainty"]], "Types and amounts.", "OAK-IE"),
        Q("What does data mean?", "Facts and numbers that have been collected", [["A kind of boat", "word-guess"], ["A day of the week", "word-guess"]], "Collected facts.", "OAK-IE", true)
      ]),
      lv(3, "infer", "why-countries-trade", [
        { say: "Why do countries trade? A country's natural resources, land mass and climate decide which foods it can grow.", svg: tpCards("What decides", [["Resources", "What is there"], ["Climate", "Hot, cool, wet, dry"]], ["#17856b", "#2f5fd0"]), fact: "Natural resources, land mass and climate determine what types of food a country exports and imports (Royal Geographical Society).", words: [["climate", "the usual weather of a place over many years"]] },
        { say: "So no country can grow every food. Some foods cannot be obtained within the UK's borders.", svg: tpChain(["Climate and land", "Some foods grow, some do not", "Trade fills the gap"]), predict: P("Why do countries trade foods?", ["No country can grow everything", "To make food heavier"], 0, "Cannot grow everything."), fact: "Global trade gives access to foods that cannot be obtained within the UK's borders (Royal Geographical Society).", words: [["border", "the line between two countries"]] },
        { say: "Raw materials are traded too. Commodities are raw materials that can be bought and sold.", svg: tpCards("Commodities", [["Raw", "Straight from nature"], ["Sold", "Bought and sold"]], ["#c8761f", "#8a4a9e"]), fact: "Commodities are raw materials which can be bought and sold (Oak National Academy).", words: [["commodity", "a raw material that can be bought and sold"]] },
        { say: "Manufactured goods are made out of raw materials by people. They are traded too.", svg: tpChain(["Raw material", "Made by people", "Manufactured good"]), fact: "Manufactured goods are things which have been made out of raw materials (Oak National Academy).", words: [["manufactured", "made by people, not nature"]] }
      ], { engine: "explain", cfg: { title: "Why countries trade", hint: "No place has everything.", cases: [
        { story: "Trade: why foods are traded.", slots: [
          SL("Climate and land decide which foods...", "can grow", [["can sing", "word-guess"], ["can walk", "word-guess"]], "Can grow."),
          SL("No country can grow...", "every food", [["one food", "false-certainty"], ["no food", "false-certainty"]], "Every food."),
          SL("So countries...", "trade", [["hide", "word-guess"], ["stop", "word-guess"]], "Trade."),
          SL("This gives access to foods not found within...", "its own borders", [["the sea", "word-guess"], ["the sky", "word-guess"]], "Borders.")] },
        { story: "Trade: what is traded.", slots: [
          SL("Raw materials that are bought and sold are...", "commodities", [["maps", "word-guess"], ["borders", "word-guess"]], "Commodities."),
          SL("Things made from raw materials are...", "manufactured goods", [["weather", "word-guess"], ["rivers", "word-guess"]], "Manufactured goods."),
          SL("People make manufactured goods, not...", "nature", [["factories", "word-guess"], ["shops", "word-guess"]], "Nature."),
          SL("Both kinds can be sent as...", "exports", [["maps", "word-guess"], ["rivers", "word-guess"]], "Exports.")] }
      ] } }, [
        Q("What decides which foods a country can grow?", "Its natural resources, land and climate", [["Its flag", "false-certainty"], ["Its name", "false-certainty"]], "Resources, land, climate.", "RGS-GT"),
        Q("Can one country grow every food?", "No", [["Yes", "false-certainty"], ["Yes, if it tries", "false-certainty"]], "No.", "RGS-GT"),
        Q("Why does the UK import some foods?", "Some foods cannot be obtained within its borders", [["It has no shops", "false-certainty"], ["It dislikes its own food", "false-certainty"]], "Cannot get them at home.", "RGS-GT"),
        Q("What are commodities?", "Raw materials that can be bought and sold", [["Finished toys", "word-guess"], ["Kinds of weather", "word-guess"]], "Raw materials.", "OAK-IMP"),
        Q("What are manufactured goods?", "Goods made out of raw materials", [["Goods found in nature", "word-guess"], ["Goods that cannot be moved", "word-guess"]], "Made from raw materials.", "OAK-IE"),
        Q("What does border mean?", "The line between two countries", [["A kind of food", "word-guess"], ["A type of boat", "word-guess"]], "Line between countries.", "RGS-GT", true)
      ]),
      lv(4, "evidence", "check-trade-claims", [
        { say: "Claim one: trade has always been global. The sources say trade grew from local to global over time.", svg: tpChain(["Local long ago", "Wider over time", "Global now"]), fact: "Through time, trade has become increasingly global (Royal Geographical Society).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim two: one country can grow every food. The sources say climate and land decide what a country can grow.", svg: tpCards("Check", [["Claim", "Grow every food"], ["Evidence", "Climate decides"]], ["#c8432f", "#17856b"]), fact: "Natural resources, land mass and climate determine what food a country exports and imports (Royal Geographical Society).", words: [["evidence", "facts that show something is true"]] },
        { say: "Claim three: Fairtrade products never cost more. The sources say they can cost a little more.", svg: tpCards("Price", [["Claim", "Never cost more"], ["Source says", "Can cost a little more"]], ["#c8432f", "#17856b"]), fact: "Fairtrade products can cost a little more (Royal Geographical Society).", words: [["fairtrade", "trade that aims to give farmers a fair price"]] },
        { say: "Claim four: imports and exports are the same thing. They are opposites: coming in and going out.", svg: giTradeSVG("Opposites", 0), fact: "Global trade involves exporting goods from one country and importing them into other countries (Oak National Academy).", words: [["opposite", "completely different in direction"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Trade: Ana says trade has always been global.", "Is Ana right?", "No, trade became more global over time", [["Yes, always across the world", "overclaim"], ["Yes, since the Stone Age", "overclaim"]], "Grew over time.", "RGS-L1"),
        CL("Trade: Ben says one country can grow every food.", "Is Ben right?", "No, climate and land decide what grows", [["Yes, any country can", "overclaim"], ["Yes, with enough money", "overclaim"]], "Climate decides.", "RGS-GT"),
        CL("Trade: Cleo says Fairtrade products never cost more.", "Is Cleo right?", "No, they can cost a little more", [["Yes, always cheaper", "overclaim"], ["Yes, always free", "overclaim"]], "A little more.", "RGS-GT")
      ] } }, [
        Q("Has trade always been global?", "No", [["Yes", "false-certainty"], ["Yes, since the Stone Age", "false-certainty"]], "No.", "RGS-L1"),
        Q("Can one country grow every food?", "No", [["Yes", "false-certainty"], ["Yes, with enough money", "false-certainty"]], "No.", "RGS-GT"),
        Q("Can Fairtrade products cost a little more?", "Yes", [["No, never", "false-certainty"], ["No, they are free", "false-certainty"]], "Yes.", "RGS-GT"),
        Q("Are imports and exports the same?", "No, they are opposites", [["Yes", "false-certainty"], ["Yes, exactly", "false-certainty"]], "Opposites.", "OAK-IE"),
        Q("What does evidence mean?", "Facts that show something is true", [["A guess", "word-guess"], ["A kind of map", "word-guess"]], "Facts.", "OAK-IE"),
        Q("What is a claim?", "A statement that something is true", [["A kind of boat", "word-guess"], ["A road", "word-guess"]], "A statement.", "OAK-IE", true)
      ]),
      lv(5, "explain", "why-trade-grew", [
        { say: "Long ago trade was local. People exchanged goods such as tools, clothing and food with people nearby.", svg: tpChain(["Local", "Tools, clothes, food", "Nearby people"]), fact: "RGS lessons look at trade in the Stone Age, the 17th century and the 21st century (Royal Geographical Society).", words: [["exchange", "to give one thing and get another"]] },
        { say: "Over time trade reached further. It moved from local to national and then to global.", svg: tpChain(["Local", "National", "Global"]), predict: P("Which came last?", ["Global trade", "Local trade"], 0, "Global."), fact: "Through time trade has become increasingly global (Royal Geographical Society).", words: [["increasingly", "more and more over time"]] },
        { say: "Shipping containers made trade cheaper and more efficient. That helped it grow.", svg: tpCards("Containers", [["Cheaper", "Costs less to move goods"], ["Efficient", "Less waste"]], ["#2f5fd0", "#17856b"]), fact: "Shipping containers have made trade cheaper and efficient (Oak National Academy).", words: [["efficient", "working well without wasting effort"]] },
        { say: "Globalisation means the links and interdependencies between countries around the world.", svg: tpChain(["More trade", "More links", "Globalisation"]), fact: "Globalisation means the links and interdependencies between countries all around the world (Oak National Academy).", words: [["globalisation", "links between countries all around the world"]] }
      ], { engine: "explain", cfg: { title: "Why trade grew", hint: "Cheaper and further.", cases: [
        { story: "Trade: from local to global.", slots: [
          SL("Long ago trade was mostly...", "local", [["global", "time-direction"], ["in space", "word-guess"]], "Local."),
          SL("Over time it became more...", "global", [["tiny", "time-direction"], ["hidden", "word-guess"]], "Global."),
          SL("Shipping containers made trade...", "cheaper", [["slower", "false-certainty"], ["impossible", "false-certainty"]], "Cheaper."),
          SL("So trade could...", "grow", [["vanish", "false-certainty"], ["freeze", "word-guess"]], "Grow.")] },
        { story: "Trade: links between countries.", slots: [
          SL("Globalisation means links between...", "countries", [["clouds", "word-guess"], ["rivers", "word-guess"]], "Countries."),
          SL("Interdependent means countries...", "depend on each other", [["never meet", "false-certainty"], ["have no trade", "false-certainty"]], "Depend on each other."),
          SL("More trade means more...", "links", [["borders closed", "false-certainty"], ["silence", "word-guess"]], "Links."),
          SL("Containers are...", "efficient", [["wasteful", "false-certainty"], ["broken", "false-certainty"]], "Efficient.")] }
      ] } }, [
        Q("What was early trade mostly like?", "Local", [["Global", "time-direction"], ["Only by plane", "time-direction"]], "Local.", "RGS-L1"),
        Q("How has trade changed over time?", "It has become more global", [["It has become more local", "time-direction"], ["It has stopped", "time-direction"]], "More global.", "RGS-L1"),
        Q("What have shipping containers done for trade?", "Made it cheaper and efficient", [["Made it more expensive", "false-certainty"], ["Stopped it", "false-certainty"]], "Cheaper and efficient.", "OAK-CONT"),
        Q("What does globalisation mean?", "Links and interdependencies between countries around the world", [["Staying in one country", "word-guess"], ["Growing food at home", "word-guess"]], "Links between countries.", "OAK-GT"),
        Q("What does efficient mean?", "Working well without wasting effort", [["Very slow", "word-guess"], ["Very loud", "word-guess"]], "No waste.", "OAK-CONT"),
        Q("What does exchange mean?", "To give one thing and get another", [["To break a thing", "word-guess"], ["To hide a thing", "word-guess"]], "Give and get.", "OAK-GT", true)
      ]),
      lv(6, "compare", "raw-or-made", [
        { say: "Raw materials come from nature. Wood, tin and fish are raw materials.", svg: giTradeSVG("Raw materials", 1), fact: "Primary means extracting raw materials, such as farming, mining, fishing and forestry (Royal Geographical Society).", words: [["raw material", "a natural material before it is made into something"]] },
        { say: "Secondary stage turns raw materials into other products. Wood becomes furniture, tin becomes mobile phones and fish becomes fish fingers.", svg: tpCards("Made into", [["Wood", "Furniture"], ["Fish", "Fish fingers"]], ["#8a6a42", "#2f5fd0"]), predict: P("Wood turned into furniture is which stage?", ["Secondary", "Primary"], 0, "Secondary."), fact: "Secondary means turning raw materials into other products, such as wood into furniture and fish into fish fingers (Royal Geographical Society).", words: [["product", "something that is made to be sold"]] },
        { say: "Manufactured goods are made out of raw materials. Commodities are the raw materials themselves.", svg: tpCards("Compare", [["Commodity", "Raw material"], ["Manufactured", "Made by people"]], ["#c8761f", "#8a4a9e"]), fact: "Commodities are raw materials; manufactured goods are made out of raw materials (Oak National Academy).", words: [["compare", "to look at how things are alike and different"]] },
        { say: "A pattern in global trade: more developed countries export valuable manufactured goods and import less valuable primary products.", svg: tpCards("A pattern", [["Often exported", "Manufactured goods"], ["Often imported", "Primary products"]], ["#2f5fd0", "#c8432f"]), fact: "A pattern of global trade is that more developed countries export valuable manufactured goods and import less valuable primary products (Royal Geographical Society).", words: [["pattern", "something that repeats or is usually true"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Raw material or made?", hint: "Is it from nature, or made from it?",
        bins: [{ id: "r", label: "Raw material" }, { id: "m", label: "Made from raw materials" }],
        items: [{ id: "a", label: "Wood", icon: "block", bin: "r" }, { id: "b", label: "Tin", icon: "block", bin: "r" }, { id: "c", label: "Fish from the sea", icon: "waves", bin: "r" }, { id: "d", label: "Furniture", icon: "home", bin: "m" }, { id: "e", label: "A mobile phone", icon: "pen", bin: "m" }, { id: "f", label: "Fish fingers", icon: "paper", bin: "m" }] }, SORTCFG) }, [
        Q("Which is a raw material?", "Wood", [["Furniture", "word-guess"], ["A mobile phone", "word-guess"]], "Wood.", "RGS-SC"),
        Q("Wood turned into furniture is which stage?", "Secondary", [["Primary", "word-guess"], ["Tertiary", "word-guess"]], "Secondary.", "RGS-SC"),
        Q("Fish turned into fish fingers is an example of...", "Turning raw materials into products", [["Growing food", "word-guess"], ["Selling in a shop only", "word-guess"]], "Turning into products.", "RGS-SC"),
        Q("Which are raw materials that can be bought and sold?", "Commodities", [["Manufactured goods", "word-guess"], ["Borders", "word-guess"]], "Commodities.", "OAK-IMP"),
        Q("Which does the RGS pattern say more developed countries often export?", "Valuable manufactured goods", [["Less valuable primary products", "false-certainty"], ["Nothing at all", "false-certainty"]], "Manufactured goods.", "RGS-PAT"),
        Q("What does pattern mean?", "Something that repeats or is usually true", [["A one-off accident", "word-guess"], ["A kind of boat", "word-guess"]], "Usually true.", "RGS-PAT", true)
      ]),
      lv(7, "calculate", "trade-sums", [
        { say: "Practice numbers now. These are invented for the sum, not real trade figures. A shop imports 12 boxes of bananas and 8 boxes of apples. How many boxes is that?", svg: tpChain(["12 + 8", "= ?"]), predict: P("What is 12 + 8?", ["20", "4", "96"], 0, "20."), fact: "Practice numbers, not real figures. RGS lessons use graphs of UK exports (Royal Geographical Society).", words: [["total", "all of them added together"]] },
        { say: "A country exports 15 boxes of goods. 6 go to one place. How many go elsewhere?", svg: tpChain(["15 - 6", "= ?"]), predict: P("What is 15 - 6?", ["9", "21", "90"], 0, "9."), fact: "Practice numbers, not real figures (invented for the sum).", words: [["difference", "what is left after taking away"]] },
        { say: "A supply chain has 3 stages. A shirt passes through each stage in 2 places. How many places?", svg: tpChain(["3 x 2", "= ?"]), predict: P("What is 3 x 2?", ["6", "5", "32"], 0, "6."), fact: "A supply chain has three stages: primary, secondary, tertiary (Royal Geographical Society). The 2 places is invented.", words: [["stage", "one step in a series"]] },
        { say: "A trader sends 30 crates split equally into 5 ships. How many crates in each ship?", svg: tpChain(["30 / 5", "= ?"]), fact: "Practice numbers, not real figures (invented for the sum).", words: [["equally", "in parts of the same size"]] }
      ], { engine: "predict", cfg: { title: "Trade sums", beats: [
        { say: "12 boxes of bananas and 8 boxes of apples are imported. How many in all?", svg: tpChain(["12 + 8", "?"]), reveal: tpChain(["12 + 8", "20 boxes"]), predict: P("How many?", ["20", "4", "96"], 0, "20.") },
        { say: "15 boxes are exported. 6 go to one place. How many go elsewhere?", svg: tpChain(["15 - 6", "?"]), reveal: tpChain(["15 - 6", "9 boxes"]), predict: P("How many?", ["9", "21", "90"], 0, "9.") },
        { say: "3 stages, each in 2 places. How many places in all?", svg: tpChain(["3 x 2", "?"]), reveal: tpChain(["3 x 2", "6 places"]), predict: P("How many?", ["6", "5", "32"], 0, "6.") }
      ] } }, [
        Q("What is 12 plus 8?", "20", [["4", "calc-slip"], ["96", "calc-slip"]], "20.", "RGS-DATA"),
        Q("What is 15 minus 6?", "9", [["21", "calc-slip"], ["90", "calc-slip"]], "9.", "RGS-DATA"),
        Q("What is 3 times 2?", "6", [["5", "calc-slip"], ["32", "calc-slip"]], "6.", "RGS-SC"),
        Q("What is 30 divided by 5?", "6", [["25", "calc-slip"], ["35", "calc-slip"]], "6.", "RGS-DATA"),
        Q("How many stages are in the RGS supply chain?", "3", [["2", "number-swap"], ["5", "number-swap"]], "Three.", "RGS-SC"),
        Q("Are the numbers in these sums real trade figures?", "No, they are invented practice numbers", [["Yes, from official data", "overclaim"], ["Yes, from the RGS", "overclaim"]], "Invented.", "RGS-DATA", true)
      ]),
      lv(8, "interpret", "read-economic-sectors", [
        { say: "Economic activity can be grouped into stages. Primary takes raw materials from nature.", svg: giTradeSVG("Three stages", 1), fact: "Primary means extracting raw materials, such as farming, mining, fishing and forestry (Royal Geographical Society).", words: [["primary", "first stage: taking raw materials from nature"]] },
        { say: "Secondary makes things. Tertiary provides services, and goods are transported and sold.", svg: tpCards("Stages", [["Secondary", "Making"], ["Tertiary", "Services"]], ["#8a6a42", "#2f5fd0"]), predict: P("A shop assistant is which stage?", ["Tertiary", "Primary"], 0, "Tertiary."), fact: "Goods are made into products (secondary), then transported and sold (tertiary); tertiary jobs include teachers, doctors and shop assistants (Meadowhead School, secondary).", words: [["service", "work done for other people"]] },
        { say: "So a farmer is primary, a furniture maker is secondary and a teacher is tertiary.", svg: tpChain(["Farmer: primary", "Furniture maker: secondary", "Teacher: tertiary"]), fact: "Farming is primary (RGS); wood into furniture is secondary (RGS); teachers are tertiary (Meadowhead, secondary).", words: [["job", "work that a person does to earn money"]] },
        { say: "Economic sectors link together. Goods start as raw materials, are made, and then are sold.", svg: tpChain(["Raw material", "Made", "Sold"]), fact: "Goods come from raw materials, are manufactured, then transported and sold (Meadowhead School, secondary).", words: [["link", "a connection between two things"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Which stage?", hint: "Raw materials, or a service?",
        bins: [{ id: "p", label: "Primary (raw materials)" }, { id: "t", label: "Tertiary (services)" }],
        items: [{ id: "a", label: "A farmer", icon: "block", bin: "p" }, { id: "b", label: "A miner", icon: "ruler", bin: "p" }, { id: "c", label: "A fisher", icon: "waves", bin: "p" }, { id: "d", label: "A teacher", icon: "paper", bin: "t" }, { id: "e", label: "A doctor", icon: "pen", bin: "t" }, { id: "f", label: "A shop assistant", icon: "home", bin: "t" }] }, SORTCFG) }, [
        Q("Which stage takes raw materials from nature?", "Primary", [["Tertiary", "word-guess"], ["Secondary", "word-guess"]], "Primary.", "RGS-SC"),
        Q("Which stage turns raw materials into products?", "Secondary", [["Primary", "word-guess"], ["Tertiary", "word-guess"]], "Secondary.", "RGS-SC"),
        Q("Which stage provides services?", "Tertiary", [["Primary", "word-guess"], ["Secondary", "word-guess"]], "Tertiary.", "RGS-SC"),
        Q("Is farming primary?", "Yes", [["No, tertiary", "false-certainty"], ["No, secondary", "false-certainty"]], "Yes.", "RGS-SC"),
        Q("A shop assistant is which stage?", "Tertiary", [["Primary", "word-guess"], ["Secondary", "word-guess"]], "Tertiary.", "MEAD-SEC"),
        Q("What does service mean?", "Work done for other people", [["A kind of rock", "word-guess"], ["A type of weather", "word-guess"]], "Work for others.", "MEAD-SEC", true)
      ]),
      lv(9, "distinguish", "why-trade-sources-differ", [
        { say: "Sources group economic activity differently. The RGS lesson uses three stages: primary, secondary and tertiary.", svg: tpChain(["Primary", "Secondary", "Tertiary"]), fact: "RGS manufactured items go through three stages: primary, secondary and tertiary (Royal Geographical Society).", words: [["source", "where information comes from"]] },
        { say: "Some secondary school sources use four sectors. They add quaternary, for example a researcher.", svg: tpCards("Four sectors", [["Added", "Quaternary"], ["Example", "A researcher"]], ["#8a4a9e", "#c8761f"]), predict: P("Which source adds a fourth sector?", ["Some school revision sources", "The RGS supply chain lesson"], 0, "School revision sources."), fact: "One revision source divides employment into four sectors, adding quaternary with a researcher as the example (Save My Exams, secondary).", words: [["quaternary", "a fourth sector, such as research"]] },
        { say: "The words differ too. Oak says commodities for raw materials. The RGS pattern says primary products.", svg: tpCards("Same idea", [["Oak", "Commodities"], ["RGS", "Primary products"]], ["#2f5fd0", "#17856b"]), fact: "Oak calls raw materials that can be bought and sold commodities; the RGS pattern uses the phrase primary products (Oak, RGS).", words: [["term", "a word with a special meaning"]] },
        { say: "A pattern is not a rule. The RGS says primary and secondary stages are usually in less developed countries. Usually means not always.", svg: tpChain(["Usually", "Not always", "Check each case"]), fact: "The RGS describes a pattern that the primary and secondary stages are usually in less economically developed countries (Royal Geographical Society).", words: [["usually", "most of the time but not always"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Trade: Dev says every source uses exactly three economic stages.", "Is Dev right?", "No, some sources add a fourth, quaternary", [["Yes, all sources agree", "overclaim"], ["Yes, there are always five", "overclaim"]], "Sources differ.", "SAVE-SEC"),
        CL("Trade: Eve says the RGS pattern holds for every country and every product.", "Is Eve right?", "No, the pattern is usually true but not always", [["Yes, no exceptions", "overclaim"], ["Yes, it is a law", "overclaim"]], "Usually.", "RGS-SC"),
        CL("Trade: Fin says commodities and primary products must be different things.", "Is Fin right?", "No, they are two words for similar ideas from different sources", [["Yes, completely different", "overclaim"], ["Yes, one is a service", "overclaim"]], "Different words.", "OAK-IMP")
      ] } }, [
        Q("How many stages does the RGS supply chain lesson use?", "Three", [["Four", "number-swap"], ["Two", "number-swap"]], "Three.", "RGS-SC"),
        Q("What sector do some school sources add?", "Quaternary", [["Quinary", "word-guess"], ["Primary", "word-guess"]], "Quaternary.", "SAVE-SEC"),
        Q("What example is given for the quaternary sector?", "A researcher", [["A farmer", "person-swap"], ["A shop assistant", "person-swap"]], "Researcher.", "SAVE-SEC"),
        Q("Is the RGS pattern true for every country?", "No, it is usually true", [["Yes, always", "false-certainty"], ["Yes, it is a law", "false-certainty"]], "Usually.", "RGS-SC"),
        Q("What does Oak call raw materials that can be bought and sold?", "Commodities", [["Services", "word-guess"], ["Borders", "word-guess"]], "Commodities.", "OAK-IMP"),
        Q("What does usually mean?", "Most of the time but not always", [["Every single time", "word-guess"], ["Never", "word-guess"]], "Not always.", "RGS-SC", true)
      ]),
      lv(10, "imagine", "follow-a-shirt", [
        { say: "Follow a cotton shirt. First someone grows the cotton. That is farming, a primary job.", svg: giTradeSVG("A shirt begins", 1), fact: "Farming is a primary activity (Royal Geographical Society). The RGS uses cotton clothing as its case study.", words: [["cotton", "a plant grown for soft fibre used to make cloth"]] },
        { say: "Then the cotton is made into cloth and into a shirt. That is the secondary stage.", svg: tpChain(["Cotton", "Cloth", "Shirt"]), predict: P("Making cotton into a shirt is which stage?", ["Secondary", "Primary"], 0, "Secondary."), fact: "Secondary means turning raw materials into other products (Royal Geographical Society).", words: [["fibre", "a thin thread of material"]] },
        { say: "Next the shirt is transported, perhaps by ship in a container, and sold in a shop. Those are tertiary.", svg: tpChain(["Shipped", "Shop", "Bought"]), fact: "Goods are transported and sold at the tertiary stage (Meadowhead School, secondary); containers make trade cheaper and efficient (Oak National Academy).", words: [["container", "a big metal box used for shipping goods"]] },
        { say: "Each stage can be in a different place. That makes a global supply chain, linking the people who make and buy the shirt.", svg: tpChain(["Grown", "Made", "Sold"]), fact: "Manufactured items go through three stages of production in different locations around the world (Royal Geographical Society).", words: [["supply chain", "the steps that take a product from source to sale"]] }
      ], { engine: "explain", cfg: { title: "Follow the shirt", hint: "From plant to shop.", cases: [
        { story: "Trade: the journey of a shirt.", slots: [
          SL("A cotton shirt begins with a plant that is...", "grown", [["sung", "word-guess"], ["melted", "word-guess"]], "Grown."),
          SL("Growing cotton is a...", "primary activity", [["tertiary activity", "word-guess"], ["secondary activity", "word-guess"]], "Primary."),
          SL("Making it into cloth and a shirt is...", "secondary", [["primary", "word-guess"], ["tertiary", "word-guess"]], "Secondary."),
          SL("Selling it in a shop is...", "tertiary", [["primary", "word-guess"], ["secondary", "word-guess"]], "Tertiary.")] },
        { story: "Trade: a global supply chain.", slots: [
          SL("The three stages can be in...", "different places", [["one room always", "false-certainty"], ["the same spot always", "false-certainty"]], "Different places."),
          SL("A big metal box for shipping goods is a...", "container", [["border", "word-guess"], ["map", "word-guess"]], "Container."),
          SL("Containers make trade cheaper and...", "efficient", [["slower", "false-certainty"], ["rarer", "false-certainty"]], "Efficient."),
          SL("The steps from source to sale are the...", "supply chain", [["coastline", "word-guess"], ["border", "word-guess"]], "Supply chain.")] }
      ] } }, [
        Q("Growing cotton is which stage?", "Primary", [["Secondary", "word-guess"], ["Tertiary", "word-guess"]], "Primary.", "RGS-SC"),
        Q("Making cotton into a shirt is which stage?", "Secondary", [["Primary", "word-guess"], ["Tertiary", "word-guess"]], "Secondary.", "RGS-SC"),
        Q("Selling the shirt in a shop is which stage?", "Tertiary", [["Primary", "word-guess"], ["Secondary", "word-guess"]], "Tertiary.", "MEAD-SEC"),
        Q("What do shipping containers do for trade?", "Make it cheaper and efficient", [["Make it slower", "false-certainty"], ["Stop it", "false-certainty"]], "Cheaper.", "OAK-CONT"),
        Q("Can the three stages be in different places?", "Yes", [["No, always the same", "false-certainty"], ["No, never", "false-certainty"]], "Yes.", "RGS-SC"),
        Q("What is a supply chain?", "The steps that take a product from source to sale", [["A chain of mountains", "word-guess"], ["A kind of necklace", "word-guess"]], "Source to sale.", "RGS-SC", true)
      ]),
      lv(11, "connect", "trade-joined-up", [
        { say: "Trade links to natural resources. What a country has shapes what it sells.", svg: tpChain(["Natural resources", "Raw materials", "Exports"]), fact: "Natural resources, land mass and climate determine what types of food a country exports and imports (Royal Geographical Society).", words: [["connect", "to join ideas together"]] },
        { say: "It links to climate and biomes too. Climate and land decide what can grow, and what can grow decides what is traded.", svg: tpCards("Climate link", [["Climate", "What can grow"], ["Trade", "What is sold"]], ["#17856b", "#2f5fd0"]), predict: P("What decides what a country can grow?", ["Climate and land", "Its flag"], 0, "Climate and land."), fact: "Climate and land decide what food a country can export (Royal Geographical Society).", words: [["biome", "a large natural area with a typical climate and living things"]] },
        { say: "And it links to people. Fair trade aims to make sure farmers get a fair price. Our choices affect other people and places.", svg: tpCards("Fair trade", [["Aim", "A fair price"], ["Who", "Farmers"]], ["#c8761f", "#8a4a9e"]), fact: "Fair trade aims to make sure farmers get a fair price for their products (Oak National Academy).", words: [["ethical", "about what is right and fair"]] },
        { say: "Trade joins places together. A change in one place can reach many others. That is interdependence.", svg: tpChain(["One place", "Trade links", "Many places"]), fact: "Globalisation means the links and interdependencies between countries all around the world (Oak National Academy).", words: [["interdependence", "countries depending on each other"]] }
      ], { engine: "explain", cfg: { title: "Joining trade to other ideas", hint: "Resources, climate, fair price.", cases: [
        { story: "Trade: resources and climate.", slots: [
          SL("What a country has shapes what it...", "sells", [["hides", "word-guess"], ["forgets", "word-guess"]], "Sells."),
          SL("Climate and land decide what can...", "grow", [["sing", "word-guess"], ["fly", "word-guess"]], "Grow."),
          SL("So a cold country and a warm country can...", "trade foods", [["never meet", "false-certainty"], ["grow the same", "false-certainty"]], "Trade foods."),
          SL("This depends on natural...", "resources", [["flags", "word-guess"], ["songs", "word-guess"]], "Resources.")] },
        { story: "Trade: fair and linked.", slots: [
          SL("Fair trade aims to give farmers a fair...", "price", [["flag", "word-guess"], ["rule", "word-guess"]], "Price."),
          SL("Fairtrade goods can cost a little...", "more", [["less always", "false-certainty"], ["nothing", "false-certainty"]], "More."),
          SL("Countries depending on each other is...", "interdependence", [["isolation", "word-guess"], ["a border", "word-guess"]], "Interdependence."),
          SL("Our choices can affect other...", "people and places", [["only ourselves", "false-certainty"], ["nobody", "false-certainty"]], "People and places.")] }
      ] } }, [
        Q("What shapes what a country exports?", "Its natural resources and climate", [["Its flag", "false-certainty"], ["Its name", "false-certainty"]], "Resources and climate.", "RGS-GT"),
        Q("What does fair trade aim to do?", "Make sure farmers get a fair price", [["Make food taste sweeter", "false-certainty"], ["Stop all trade", "false-certainty"]], "Fair price.", "OAK-ET"),
        Q("Can Fairtrade products cost a little more?", "Yes", [["No, never", "false-certainty"], ["No, always less", "false-certainty"]], "Yes.", "RGS-GT"),
        Q("What does interdependence mean?", "Countries depending on each other", [["Countries ignoring each other", "word-guess"], ["Countries with no trade", "word-guess"]], "Depending on each other.", "OAK-GT"),
        Q("What does ethical mean?", "About what is right and fair", [["About what is cheap", "word-guess"], ["About what is old", "word-guess"]], "Right and fair.", "OAK-ET"),
        Q("What is a biome?", "A large natural area with a typical climate and living things", [["A kind of ship", "word-guess"], ["A type of coin", "word-guess"]], "Large natural area.", "RGS-GT", true)
      ]),
      lv(12, "synthesise", "fixed-agreed-measured-trade", [
        { say: "Some facts are fixed meanings. An import is brought in. An export is sent out. Primary means taking raw materials from nature.", svg: tpCards("Fixed meanings", [["Import", "Brought in"], ["Export", "Sent out"]], ["#2f5fd0", "#c8432f"]), fact: "Imported goods are brought in; exporting is sending goods out (Oak National Academy).", words: [["fixed", "not changing"]] },
        { say: "Some facts are agreed groupings. The RGS uses three stages. Some school sources use four sectors.", svg: tpCards("Agreed", [["RGS", "Three stages"], ["Some schools", "Four sectors"]], ["#8a4a9e", "#c8761f"]), fact: "RGS uses three stages (Royal Geographical Society); one revision source uses four sectors (Save My Exams, secondary).", words: [["agreed", "decided together by people"]] },
        { say: "Some facts are patterns we can check. Trade became more global over time. Fairtrade goods can cost a little more.", svg: tpCards("Checked", [["Time", "More global"], ["Price", "A little more"]], ["#17856b", "#2f5fd0"]), fact: "Trade has become increasingly global; Fairtrade products can cost a little more (Royal Geographical Society).", words: [["checkable", "able to be tested against evidence"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, agreed or checked?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "oth", label: "Agreed or checked" }],
        items: [{ id: "a", label: "Import means brought in from abroad", icon: "paper", bin: "fix" }, { id: "b", label: "Export means sent out to another country", icon: "paper", bin: "fix" }, { id: "c", label: "Some sources use four sectors, not three", icon: "pen", bin: "oth" }, { id: "d", label: "Trade became more global over time", icon: "ruler", bin: "oth" }, { id: "e", label: "Fairtrade goods can cost a little more", icon: "ruler", bin: "oth" }, { id: "f", label: "Developed countries usually export manufactured goods", icon: "pen", bin: "oth" }] }, SORTCFG) }, [
        Q("Which of these is a fixed meaning?", "Import means brought in from abroad", [["Some sources use four sectors", "false-certainty"], ["Trade became more global", "false-certainty"]], "Fixed meaning.", "OAK-IE"),
        Q("Which depends on how a source groups things?", "Three stages or four sectors", [["What import means", "false-certainty"], ["What export means", "false-certainty"]], "Grouping.", "SAVE-SEC"),
        Q("Which is a pattern we can check over time?", "Trade became more global", [["Export means sent out", "false-certainty"], ["Import means brought in", "false-certainty"]], "Check over time.", "RGS-L1"),
        Q("Why do sources sometimes differ on trade?", "They group and name things differently", [["Trade changes colour", "overclaim"], ["Nobody studies it", "overclaim"]], "Different grouping.", "SAVE-SEC"),
        Q("Is a trade pattern the same as a rule that never breaks?", "No, patterns are usually true", [["Yes, always", "false-certainty"], ["Yes, it is a law", "false-certainty"]], "Usually.", "RGS-PAT"),
        Q("What does fixed mean?", "Not changing", [["Broken", "word-guess"], ["Very old", "word-guess"]], "Not changing.", "OAK-IE", true)
      ])
    ]
  });
})();
