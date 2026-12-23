// Extra Social Studies X7: Trade, fair trade and being a consumer. 12 levels.

(function () {
  const OAKP = "Oak National Academy, ";
  const SRC = [
    ctSrc("OAK-ETH", OAKP + "Ethical spending (Year 6 financial education): what you buy has been made by someone who may not be paid well; schemes exist to make sure things are made in a sustainable or ethical way; sustainable products may cost more but may be better for the planet; common misconception: confusing expensive with ethical; Fairtrade means producers such as farmers are paid a fairer price, there are higher environmental standards and money is invested in communities, for example in schools", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/budgets-and-ethical-spending/lessons/ethical-spending"),
    ctSrc("OAK-CRIT", OAKP + "How can I be a critical consumer? (Year 5 financial education): advertising is designed to convince us to buy things; persuasive language is used in adverts; a critical consumer thinks about price, quality and ethics before buying", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/priority-spending/lessons/how-can-i-be-a-critical-consumer"),
    ctSrc("OAK-GEO", OAKP + "Ethical trading (Year 6 geography): ethical trade aims to make sure farmers get a fair price for their products; governments, companies and consumers all have a responsibility for ethical trade; it aims to protect the environment and the rights of the farmers", "https://www.thenational.academy/teachers/lessons/ethical-trading"),
    ctSrc("OAK-FT", OAKP + "Fairtrade (key stage 4 design and technology): Fairtrade aims to ensure better prices, decent working conditions and fair terms of trade for farmers and workers; the Fairtrade price is a minimum price; a living income is enough for a decent standard of living", "https://www.thenational.academy/teachers/lessons/manufacture-and-materials-processing-fairtrade"),
    ctSrc("RGS", "Royal Geographical Society, Investigating fairtrade: buying fairtrade products can have a positive impact on communities, with better working conditions and a fair wage", "https://rgs.org/schools/teaching-resources/global-trade/investigating-fairtrade"),
    ctSrc("NGK", "National Geographic Kids, Fair trade geography primary resource: the fair trade movement helps farmers get a fair deal; the Kuapa Kokoo co-operative in Ghana grows cocoa for chocolate", "https://www.natgeokids.com/uk/primary-resource/fair-trade-geography-primary-resource/"),
    ctSrc("OAK-CULT", OAKP + "Cultural and moral perspectives (Year 6 financial education): different people and cultures have different attitudes to spending; more expensive does not always mean more ethical", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/budgets-and-ethical-spending/lessons/cultural-and-moral-perspectives"),
    ctSrc("OAK-VAL", OAKP + "Value for money? (Year 6 financial education): value for money can mean the best deal for everyone or the best deal for me; calculations can help you work out what is good value", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/budgets-and-ethical-spending/lessons/value-for-money")
  ];
  const T = "Trade: ";
  // Practice numbers are invented, not real prices.

  ctTopic("cit-consumer", "citizen", "Trade, fair trade and being a consumer", "Citizenship: Trade and consumers", SRC, [
    ctLv(1, "place", "what-a-consumer-is", [
      ctB("What you buy was made by someone, often far away. That person may not be paid well.", ctArt("Made by someone", "stall"), "What you buy has been made by someone who may not be paid well (Oak National Academy).", [["consumer", "a person who buys things"]]),
      ctB("A consumer is someone who buys things. Each choice to buy is a decision about who made it.", tpCards("Two sides", [["Maker", "Made it"], ["Consumer", "Buys it"]], ["#c8761f", "#2f5fd0"]), "Advertising is designed to convince us to buy things (Oak National Academy).", [["advert", "a message that tries to make you buy something"]]),
      ctB("Fairtrade means producers such as farmers are paid a fairer price.", tpCards("Fairtrade", [["Farmers", "Fairer price"], ["Communities", "Invested in"]], ["#17856b", "#2f5fd0"]), "Fairtrade means producers such as farmers are paid a fairer price (Oak National Academy).", [["producer", "someone who grows or makes things to sell"]], ["What does Fairtrade aim for?", "A fairer price for farmers", "The lowest price for farmers", "Oak says a fairer price."])
    ], ctSort("Maker or consumer?", "Who does what?", "Maker (producer)", "Consumer", [["A farmer growing cocoa", "home", 0], ["A worker making shoes", "pen", 0], ["A baker making loaves", "home", 0], ["Someone buying chocolate", "paper", 1], ["Someone choosing a shirt", "paper", 1], ["Someone reading an advert", "paper", 1]]), [
      ["What is a consumer?", "A person who buys things", "A person who grows cocoa|ps", "A type of shop|wg", "Buys.", "OAK-CRIT"],
      ["Who might have made what you buy?", "Someone who may not be paid well", "No one at all|fc", "Only machines|fc", "Someone made it.", "OAK-ETH"],
      ["What is a producer?", "Someone who grows or makes things to sell", "Someone who only buys|ps", "A type of coin|wg", "Producer.", "OAK-ETH"],
      ["What does Fairtrade aim for?", "A fairer price for farmers", "The cheapest price for buyers only|fc", "No pay for farmers|fc", "Fairer.", "OAK-ETH"],
      ["What is an advert?", "A message that tries to make you buy something", "A kind of coin|wg", "A kind of map|wg", "Advert.", "OAK-CRIT"],
      ["Which person is a consumer?", "Someone buying chocolate", "A farmer growing cocoa|ps", "A baker baking bread|ps", "Buys.", "OAK-CRIT"]
    ]),
    ctLv(2, "observe", "what-fairtrade-means", [
      ctB("Fairtrade means farmers are paid a fairer price.", tpCards("Pay", [["Farmers", "Fairer price"], ["Fairtrade", "Minimum price"]], ["#17856b", "#2f5fd0"]), "Fairtrade aims to ensure better prices, decent working conditions and fair terms of trade for farmers and workers (Oak National Academy).", [["fair", "treating people equally"]]),
      ctB("Fairtrade also asks for higher environmental standards.", tpCards("Care", [["Land", "Looked after"], ["Water", "Looked after"]], ["#2f5fd0", "#17856b"]), "Fairtrade means there are higher environmental standards (Oak National Academy).", [["standard", "a level of quality or care that must be met"]]),
      ctB("Money is invested in communities, for example in schools.", tpChain(["Fairer price", "Money invested", "Schools and more"]), "Money is invested in communities, for example in schools (Oak National Academy).", [["invest", "to put money into something to help it grow"]], ["What might Fairtrade money pay for?", "Schools in the community", "Nothing at all", "Oak gives schools as an example."])
    ], ctExp("Fairtrade facts", "Price, standards, communities.", [
      [T + "what Fairtrade means.", [["Farmers are paid a fairer...", "price", "song|wg", "hill|wg", "Price."], ["There are higher environmental...", "standards", "storms|wg", "sandals|wg", "Standards."], ["Money is invested in...", "communities", "volcanoes|wg", "oceans|wg", "Communities."], ["One example is spending on...", "schools", "swamps|wg", "sunsets|wg", "Schools."]]],
      [T + "better working lives.", [["Fairtrade aims for decent working...", "conditions", "clouds|wg", "colours|wg", "Conditions."], ["It aims for fair terms of...", "trade", "tide|wg", "tunes|wg", "Trade."], ["The Fairtrade price is a...", "minimum", "maze|wg", "mirror|wg", "Minimum."], ["It helps farmers and...", "workers", "waves|wg", "winters|wg", "Workers."]]]
    ]), [
      ["What does Fairtrade pay farmers?", "A fairer price", "Nothing|fc", "A surprise gift|fc", "Fairer.", "OAK-ETH"],
      ["Which standards are higher under Fairtrade?", "Environmental standards", "Sports standards|ms", "Clock standards|ms", "Environment.", "OAK-ETH"],
      ["Where might Fairtrade money be invested?", "Communities, for example schools", "Only theatres|ms", "Only castles|ms", "Schools.", "OAK-ETH"],
      ["What kind of price is the Fairtrade price?", "A minimum price", "A maximum price|fc", "A random price|fc", "Minimum.", "OAK-FT"],
      ["What does invest mean?", "To put money into something to help it grow", "To lose money on purpose|wg", "To hide money|wg", "Invest.", "OAK-ETH"],
      ["What does standard mean here?", "A level of quality or care that must be met", "A flag|wg", "A kind of tune|wg", "Level.", "OAK-ETH"]
    ]),
    ctLv(3, "infer", "why-fair-prices-matter", [
      ctB("If a farmer is paid too little, it is hard to live well. A fair price helps.", tpChain(["Low price", "Hard to live well", "Fair price helps"]), "Fairtrade aims to ensure better prices for farmers and workers (Oak National Academy).", [["income", "money you get regularly"]]),
      ctB("A living income is enough for a decent standard of living.", tpCards("Living income", [["Enough", "For a decent life"], ["Not just", "Survival"]], ["#2f5fd0", "#17856b"]), "A living income is enough for a decent standard of living (Oak National Academy).", [["decent", "good enough to live well"]], ["What is a living income?", "Enough for a decent standard of living", "As little as possible", "Oak defines a living income as enough for a decent life."]),
      ctB("Buying fairtrade can improve working conditions and wages for communities.", tpCards("Effect", [["Better pay", "Fair wage"], ["Better work", "Safer conditions"]], ["#17856b", "#c8761f"]), "Buying fairtrade products can have a positive impact on communities, with better working conditions and a fair wage (Royal Geographical Society).", [["wage", "money paid for work"]])
    ], ctSort("Helps farmers or not?", "Does it help?", "Helps farmers", "Does not help", [["A fair price", "beads", 0], ["Decent working conditions", "beads", 0], ["A fair wage", "beads", 0], ["Pay too low to live on", "pen", 1], ["Unsafe working conditions", "pen", 1], ["Being cheated of pay", "pen", 1]]), [
      ["Why does a fair price matter?", "It helps farmers live well", "It makes crops grow faster|fc", "It changes the weather|fc", "Fair price.", "OAK-FT"],
      ["What is a living income?", "Enough for a decent standard of living", "As little as possible|fc", "A gift from a shop|fc", "Decent.", "OAK-FT"],
      ["What can buying fairtrade bring to communities?", "Better working conditions and a fair wage", "Worse conditions|fc", "No change ever|fc", "Positive.", "RGS"],
      ["What does decent mean here?", "Good enough to live well", "Very cold|wg", "Very loud|wg", "Decent.", "OAK-FT"],
      ["What is a wage?", "Money paid for work", "A kind of tax|wg", "A kind of coin box|wg", "Wage.", "RGS"],
      ["What is income?", "Money you get regularly", "A kind of tax bill|wg", "A type of crop|wg", "Income.", "OAK-FT"]
    ]),
    ctLv(4, "evidence", "check-trade-claims", [
      ctB("Claim: the most expensive thing is always the most ethical. Oak lists this as a misconception.", tpCards("Check", [["Claim", "Expensive means ethical"], ["Oak says", "Not always"]], ["#c8432f", "#17856b"]), "A common misconception is confusing expensive with ethical (Oak National Academy).", [["misconception", "an idea that sounds right but is wrong"]]),
      ctB("Claim: only farmers are responsible for ethical trade. Oak says governments, companies and consumers all have a responsibility.", tpCards("Check", [["Claim", "Only farmers"], ["Oak says", "All share it"]], ["#c8432f", "#17856b"]), "Governments, companies and consumers all have a responsibility for ethical trade (Oak National Academy).", [["responsibility", "a duty to do something"]]),
      ctB("Claim: adverts only tell us plain facts. Oak says adverts are designed to convince us to buy.", tpCards("Check", [["Claim", "Only plain facts"], ["Oak says", "Designed to convince"]], ["#c8432f", "#17856b"]), "Advertising is designed to convince us to buy things (Oak National Academy).", [["persuade", "to make someone want to do something"]])
    ], ctClm([
      [T + "Ana says the dearest thing is always the most ethical.", "Is Ana right?", "No, expensive does not always mean ethical", "Yes, always the same|oc", "Yes, price proves it|oc", "Not always.", "OAK-ETH"],
      [T + "Ben says only farmers are responsible for ethical trade.", "Is Ben right?", "No, governments, companies and consumers share it", "Yes, only farmers|oc", "Yes, only shops|oc", "All share.", "OAK-GEO"],
      [T + "Cleo says adverts only ever give plain facts.", "Is Cleo right?", "No, adverts are designed to convince us to buy", "Yes, plain facts only|oc", "Yes, they never persuade|oc", "Convince.", "OAK-CRIT"]
    ]), [
      ["Does a higher price always mean more ethical?", "No", "Yes, always|oc", "Yes, in every shop|oc", "No.", "OAK-CULT"],
      ["Who has a responsibility for ethical trade?", "Governments, companies and consumers", "Only farmers|ps", "Only children|ps", "Everyone.", "OAK-GEO"],
      ["What are adverts designed to do?", "Convince us to buy", "Teach us maths|fc", "Measure rainfall|fc", "Convince.", "OAK-CRIT"],
      ["What is a misconception?", "An idea that sounds right but is wrong", "A true fact|wg", "A kind of map|wg", "Wrong idea.", "OAK-ETH"],
      ["What does persuade mean?", "To make someone want to do something", "To melt something|wg", "To freeze something|wg", "Persuade.", "OAK-CRIT"],
      ["What does responsibility mean?", "A duty to do something", "A kind of coin|wg", "A type of boat|wg", "Duty.", "OAK-GEO"]
    ]),
    ctLv(5, "explain", "critical-consumer", [
      ctB("A critical consumer thinks about price, quality and ethics before buying.", tpCards("Think first", [["Price", "How much"], ["Quality", "How good"]], ["#2f5fd0", "#c8761f"]), "A critical consumer thinks about price, quality and ethics before buying (Oak National Academy).", [["critical", "thinking carefully and asking questions"]]),
      ctB("Adverts use persuasive language. A critical consumer notices it.", tpCards("Adverts", [["Words", "Persuade"], ["Consumer", "Notices"]], ["#8a4a9e", "#17856b"]), "Persuasive language is used in adverts (Oak National Academy).", [["persuasive", "good at making people want something"]], ["Why do adverts use persuasive language?", "To convince us to buy", "To teach us history", "Adverts are designed to convince."]),
      ctB("Ethics means asking how things were made and who was affected.", tpChain(["Who made it?", "Were they paid fairly?", "Is it good for the planet?"]), "Sustainable products may cost more but may be better for the planet (Oak National Academy).", [["ethics", "ideas about what is right and fair"], ["sustainable", "able to continue without harming the planet"]])
    ], ctExp("A critical consumer", "Price, quality, ethics.", [
      [T + "thinking before buying.", [["A critical consumer thinks about price, quality and...", "ethics", "echoes|wg", "eggs|wg", "Ethics."], ["Adverts use persuasive...", "language", "weather|wg", "stones|wg", "Language."], ["Adverts are designed to convince us to...", "buy", "sing|wg", "melt|wg", "Buy."], ["A critical consumer asks...", "questions", "snores|wg", "sneezes|wg", "Questions."]]],
      [T + "making better choices.", [["Sustainable products may cost...", "more", "less|fc", "nothing|fc", "More."], ["They may be better for the...", "planet", "pencil|wg", "pocket|wg", "Planet."], ["Expensive does not always mean...", "ethical", "empty|wg", "early|wg", "Ethical."], ["It is up to you to make a...", "choice", "storm|wg", "stone|wg", "Choice."]]]
    ]), [
      ["What does a critical consumer think about?", "Price, quality and ethics", "Only colour|ms", "Only the box|ms", "Three things.", "OAK-CRIT"],
      ["Why are adverts written with persuasive language?", "To convince us to buy", "To teach spelling|fc", "To measure time|fc", "Persuade.", "OAK-CRIT"],
      ["What may sustainable products cost?", "More, but they may be better for the planet", "Nothing at all|fc", "Always less|fc", "More maybe.", "OAK-ETH"],
      ["What does critical mean here?", "Thinking carefully and asking questions", "Being angry|wg", "Being loud|wg", "Careful.", "OAK-CRIT"],
      ["What does ethics mean?", "Ideas about what is right and fair", "A kind of coin|wg", "A type of map|wg", "Right and fair.", "OAK-ETH"],
      ["What does sustainable mean?", "Able to continue without harming the planet", "Very cheap|wg", "Very heavy|wg", "Continue.", "OAK-ETH"]
    ]),
    ctLv(6, "compare", "fair-and-unfair", [
      ctB("Fairtrade pays a fairer price. Unfair trade can leave farmers with too little.", tpCards("Compare", [["Fair", "Fairer price"], ["Unfair", "Too little pay"]], ["#17856b", "#c8432f"]), "Fairtrade means producers such as farmers are paid a fairer price (Oak National Academy).", [["unfair", "not treating people equally"]]),
      ctB("Fairtrade has minimum prices. Ordinary trade has no minimum.", tpCards("Minimum", [["Fairtrade", "Has a minimum"], ["Other trade", "No such rule"]], ["#2f5fd0", "#c8761f"]), "The Fairtrade price is a minimum price (Oak National Academy).", [["minimum", "the smallest amount allowed"]]),
      ctB("Kuapa Kokoo is a co-operative in Ghana whose farmers grow cocoa for chocolate.", ctArt("Cocoa farmers", "stall"), "The Kuapa Kokoo co-operative in Ghana grows cocoa for chocolate (National Geographic Kids).", [["co-operative", "a group that works together and shares the benefits"]])
    ], ctSort("Fair or unfair?", "Which side is it on?", "Fairer for farmers", "Unfair for farmers", [["A minimum price", "beads", 0], ["Money for local schools", "beads", 0], ["Decent working conditions", "beads", 0], ["Pay too low to live on", "pen", 1], ["No fair wage", "pen", 1], ["Hidden unsafe work", "pen", 1]]), [
      ["Which is fairer for farmers?", "A minimum price", "Pay too low to live on|ms", "No fair wage|ms", "Minimum.", "OAK-FT"],
      ["What does Fairtrade set?", "A minimum price", "A top price|fc", "No price|fc", "Minimum.", "OAK-FT"],
      ["What does Kuapa Kokoo grow?", "Cocoa", "Wheat|ms", "Tea|ms", "Cocoa.", "NGK"],
      ["Where is the Kuapa Kokoo co-operative?", "Ghana", "Norway|pl", "Peru|pl", "Ghana.", "NGK"],
      ["What is a co-operative?", "A group that works together and shares the benefits", "A kind of shop sign|wg", "A type of coin|wg", "Together.", "NGK"],
      ["What does minimum mean?", "The smallest amount allowed", "The biggest amount|wg", "A random amount|wg", "Smallest.", "OAK-FT"]
    ]),
    ctLv(7, "calculate", "trade-sums", [
      ctB("Practice numbers, not real prices. A bar costs 2 pounds. Buy 3 bars. How much?", tpChain(["2 times 3", "= ?"]), "Calculations can help you work out what is good value (Oak National Academy).", [["total", "all of the amounts added together"]]),
      ctB("Practice numbers. A fairer price adds 1 pound to each of 3 bars. How much extra?", tpChain(["1 times 3", "= ?"]), "Fairtrade means producers such as farmers are paid a fairer price (Oak National Academy).", [["extra", "more than before"]]),
      ctB("Practice numbers. Two packs: one costs 4 pounds for 2 bars, one costs 5 pounds for 2 bars. How much more is the second?", tpChain(["5 minus 4", "= ?"]), "Value for money can mean the best deal for everyone or the best deal for me (Oak National Academy).", [["compare", "to look at how things are alike or different"]])
    ], ctPrd("Trade sums", [
      ["Practice numbers. A bar costs 2 pounds. Buy 3.", tpChain(["2", "times 3", "= ?"]), tpChain(["2", "times 3", "= 6"]), "How much for 3 bars?", "6 pounds", "5 pounds", "23 pounds", "2 times 3 is 6."],
      ["Practice numbers. A fairer price adds 1 pound to each of 3 bars.", tpChain(["1", "times 3", "= ?"]), tpChain(["1", "times 3", "= 3"]), "How much extra in total?", "3 pounds", "4 pounds", "1 pound", "1 times 3 is 3."],
      ["Practice numbers. Pack A 4 pounds, pack B 5 pounds, both for 2 bars.", tpChain(["5", "minus 4", "= ?"]), tpChain(["5", "minus 4", "= 1"]), "How much more is pack B?", "1 pound", "9 pounds", "2 pounds", "5 minus 4 is 1."]
    ]), [
      ["Bars cost 2 pounds each. How much for 3?", "6 pounds", "5 pounds|cs", "8 pounds|cs", "2 times 3.", "OAK-VAL"],
      ["A fairer price adds 1 pound to each of 3 bars. Extra in total?", "3 pounds", "4 pounds|cs", "1 pound|cs", "1 times 3.", "OAK-VAL"],
      ["Pack A is 4 pounds, pack B is 5 pounds. How much more is B?", "1 pound", "9 pounds|cs", "2 pounds|cs", "5 minus 4.", "OAK-VAL"],
      ["Are these real prices?", "No, they are practice numbers", "Yes, exact shop prices|fc", "Yes, for every shop|fc", "Practice only.", "OAK-VAL"],
      ["What does compare mean?", "To look at how things are alike or different", "To paint a wall|wg", "To bake bread|wg", "Compare.", "OAK-VAL"],
      ["What is a total?", "All of the amounts added together", "The first amount only|wg", "A kind of coin|wg", "Total.", "OAK-VAL"]
    ]),
    ctLv(8, "interpret", "decide-like-a-consumer", [
      ctB("Clue: an advert says everyone must have this toy. Adverts are designed to convince us to buy.", tpCards("Clue", [["Advert", "Everyone must have it"], ["Think", "Do I need it?"]], ["#c8761f", "#17856b"]), "Advertising is designed to convince us to buy things (Oak National Academy).", [["clue", "a sign that helps you work something out"]]),
      ctB("Clue: a chocolate bar has a Fairtrade mark. Farmers are paid a fairer price.", tpCards("Clue", [["Mark", "Fairtrade"], ["Meaning", "Fairer price"]], ["#c8761f", "#17856b"]), "Fairtrade means producers such as farmers are paid a fairer price (Oak National Academy).", [["mark", "a symbol that shows something"]]),
      ctB("Clue: two shirts cost the same but one was made by workers on unsafe pay. A critical consumer asks who made it.", tpCards("Clue", [["Same price", "Two shirts"], ["Ask", "Who made it?"]], ["#c8761f", "#17856b"]), "What you buy has been made by someone who may not be paid well (Oak National Academy).", [["unsafe", "not protected from harm"]])
    ], ctPrd("What should a critical consumer do?", [
      ["An advert says everyone must have this toy.", tpCards("Clue", [["Advert", "Everyone must"], ["You", "Not sure"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Do", "Think first"], ["Ask", "Need or want?"]], ["#17856b", "#2f5fd0"]), "What is the best first step?", "Think about whether you need it", "Buy it at once", "Ignore all adverts forever", "Think first."],
      ["A chocolate bar shows a Fairtrade mark.", tpCards("Clue", [["Mark", "Fairtrade"], ["Question", "What does it mean?"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Meaning", "Fairer price"], ["Also", "Better standards"]], ["#17856b", "#2f5fd0"]), "What does the mark tell you?", "Farmers are paid a fairer price", "It is the cheapest", "It is the biggest", "Fairer price."],
      ["Two shirts cost the same. One factory pays workers poorly.", tpCards("Clue", [["Shirt A", "Fair pay"], ["Shirt B", "Poor pay"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Think", "Ethics"], ["Ask", "Who made it?"]], ["#17856b", "#2f5fd0"]), "What does a critical consumer consider?", "Ethics as well as price", "Price only", "The colour only", "Ethics too."]
    ]), [
      ["What is the best first step after a persuasive advert?", "Think about whether you need it", "Buy at once|fc", "Ignore all shopping|fc", "Think.", "OAK-CRIT"],
      ["What does a Fairtrade mark tell you?", "Farmers are paid a fairer price", "It is the cheapest|fc", "It is the biggest|fc", "Fairer.", "OAK-ETH"],
      ["What else does a critical consumer consider besides price?", "Quality and ethics", "Only the box|ms", "Only the weather|ms", "Three things.", "OAK-CRIT"],
      ["What does a clue help you do?", "Work something out", "Paint a picture|wg", "Climb a hill|wg", "Clue.", "OAK-CRIT"],
      ["What does a mark show?", "A symbol that shows something", "A kind of coin|wg", "A type of storm|wg", "Symbol.", "OAK-ETH"],
      ["What does unsafe mean?", "Not protected from harm", "Very cold|wg", "Very tall|wg", "Not protected.", "OAK-ETH"]
    ]),
    ctLv(9, "distinguish", "why-trade-sources-differ", [
      ctB("Oak's Year 6 lesson lists three Fairtrade benefits: a fairer price, higher environmental standards and investment in communities. The key stage 4 lesson adds decent working conditions and fair terms of trade. Different ages get different detail.", tpCards("Two lists", [["Year 6", "Price, standards, communities"], ["Key stage 4", "Conditions, terms"]], ["#2f5fd0", "#8a4a9e"]), "Fairtrade aims to ensure better prices, decent working conditions and fair terms of trade (Oak National Academy).", [["detail", "a small piece of information"]]),
      ctB("Value for money is personal. It can mean the best deal for everyone or the best deal for me.", tpCards("Value", [["For everyone", "Best deal"], ["For me", "Best deal"]], ["#17856b", "#c8761f"]), "Value for money can mean the best deal for everyone or the best deal for me (Oak National Academy).", [["value", "how much something is worth"]]),
      ctB("Different people and cultures have different attitudes to spending. Neither is simply wrong.", tpCards("Views", [["Culture A", "Spends one way"], ["Culture B", "Spends another"]], ["#c8432f", "#2f5fd0"]), "Different people and cultures have different attitudes to spending (Oak National Academy).", [["culture", "the way of life of a group of people"]])
    ], ctClm([
      [T + "Dev says Fairtrade has only one benefit.", "Is Dev right?", "No, Oak lists several, such as price, standards and communities", "Yes, only one|oc", "Yes, only price|oc", "Several.", "OAK-ETH"],
      [T + "Eve says value for money means the same thing to every person.", "Is Eve right?", "No, it can be personal", "Yes, always identical|oc", "Yes, it is a law|oc", "Personal.", "OAK-VAL"],
      [T + "Fay says everyone shares the same attitude to spending.", "Is Fay right?", "No, people and cultures differ", "Yes, all identical|oc", "Yes, in every home|oc", "Differ.", "OAK-CULT"]
    ]), [
      ["Which benefits does Oak's Year 6 lesson list for Fairtrade?", "Fairer price, higher environmental standards and investment in communities", "Free sweets only|fc", "Faster delivery only|fc", "Three benefits.", "OAK-ETH"],
      ["What does the key stage 4 lesson add?", "Decent working conditions and fair terms of trade", "Nothing more|fc", "A map of Ghana|fc", "More detail.", "OAK-FT"],
      ["What can value for money mean?", "The best deal for me or for everyone", "Always the lowest price|oc", "Always the highest price|oc", "Personal.", "OAK-VAL"],
      ["Do all cultures have the same attitudes to spending?", "No", "Yes, always|oc", "Yes, in every town|oc", "Differ.", "OAK-CULT"],
      ["What is culture?", "The way of life of a group of people", "A kind of coin|wg", "A kind of crop|wg", "Way of life.", "OAK-CULT"],
      ["What is a detail?", "A small piece of information", "A kind of map|wg", "A kind of boat|wg", "Small piece.", "OAK-FT"]
    ]),
    ctLv(10, "imagine", "make-a-better-choice", [
      ctB("Imagine choosing chocolate for a class party. A critical consumer asks about price, quality and ethics.", tpCards("Choose", [["Price", "Fits the budget"], ["Ethics", "Fairer for farmers"]], ["#c8761f", "#17856b"]), "A critical consumer thinks about price, quality and ethics before buying (Oak National Academy).", [["budget", "money available to spend"]]),
      ctB("Imagine you want to help. Governments, companies and consumers all have a responsibility.", tpChain(["Governments", "Companies", "Consumers"]), "Governments, companies and consumers all have a responsibility for ethical trade (Oak National Academy).", [["responsibility", "a duty to do something"]], ["Who shares responsibility for ethical trade?", "Governments, companies and consumers", "Only one group", "Oak names all three."]),
      ctB("Imagine telling others. Sharing what you learn about fair trade helps more people choose well.", tpCards("Share", [["You", "Learn"], ["Others", "Choose well"]], ["#2f5fd0", "#8a4a9e"]), "The fair trade movement helps farmers get a fair deal (National Geographic Kids).", [["movement", "many people working together for a cause"]])
    ], ctExp("A better choice", "Think, share, act.", [
      [T + "choosing well.", [["First check the...", "price", "paint|wg", "pebble|wg", "Price."], ["Then think about the...", "quality", "quiet|wg", "quilt|wg", "Quality."], ["Also ask about...", "ethics", "echoes|wg", "eggs|wg", "Ethics."], ["Fairtrade helps farmers get a fair...", "deal", "dune|wg", "dome|wg", "Deal."]]],
      [T + "who shares the job.", [["Governments have a...", "responsibility", "river|wg", "rocket|wg", "Responsibility."], ["Companies share it...", "too", "never|fc", "once|fc", "Too."], ["Consumers share it...", "too", "never|fc", "once|fc", "Too."], ["The fair trade...", "movement", "mountain|wg", "market|wg", "Movement."]]]
    ]), [
      ["What does a critical consumer check for a class party chocolate?", "Price, quality and ethics", "Only the colour|ms", "Only the box|ms", "Three things.", "OAK-CRIT"],
      ["Who shares responsibility for ethical trade?", "Governments, companies and consumers", "Only farmers|ps", "Only children|ps", "All three.", "OAK-GEO"],
      ["What does the fair trade movement help farmers get?", "A fair deal", "A free holiday|fc", "No pay|fc", "Fair.", "NGK"],
      ["What is a budget?", "Money available to spend", "A kind of bird|wg", "A kind of hat|wg", "Money available.", "OAK-VAL"],
      ["What is a movement?", "Many people working together for a cause", "A kind of coin|wg", "A kind of storm|wg", "Together.", "NGK"],
      ["What does responsibility mean?", "A duty to do something", "A type of boat|wg", "A kind of map|wg", "Duty.", "OAK-GEO"]
    ]),
    ctLv(11, "connect", "trade-joined-up", [
      ctB("Trade connects to money. Farmers are paid for what they grow, and the price decides how well they live.", ctArt("Money", "coins"), "Fairtrade aims to ensure better prices for farmers and workers (Oak National Academy).", [["price", "what something costs"]]),
      ctB("Trade connects to places. Cocoa grown in Ghana can be eaten as chocolate far away.", tpChain(["Cocoa grows in Ghana", "Travels far", "Chocolate on a shelf"]), "The Kuapa Kokoo co-operative in Ghana grows cocoa for chocolate (National Geographic Kids).", [["export", "to send goods to another country to sell"]]),
      ctB("Trade connects to the environment. Fairtrade asks for higher environmental standards.", tpCards("Planet", [["Fairtrade", "Higher standards"], ["Planet", "Better looked after"]], ["#17856b", "#2f5fd0"]), "Fairtrade means there are higher environmental standards (Oak National Academy).", [["environment", "the natural world around us"]]),
      ctB("Trade connects to citizens. Consumers have a responsibility for ethical trade.", tpChain(["Consumers choose", "Companies respond", "Farmers benefit"]), "Governments, companies and consumers all have a responsibility for ethical trade (Oak National Academy).", [["citizen", "someone who belongs to a community and helps to look after it"]])
    ], ctExp("Joining trade up", "Money, places, planet.", [
      [T + "money and places.", [["The price decides how well farmers...", "live", "dance|wg", "paint|wg", "Live."], ["Cocoa grows in...", "Ghana", "Norway|pl", "Peru|pl", "Ghana."], ["Cocoa becomes...", "chocolate", "concrete|wg", "cotton|wg", "Chocolate."], ["The goods can travel far to be...", "sold", "melted|wg", "frozen|wg", "Sold."]]],
      [T + "planet and people.", [["Fairtrade has higher environmental...", "standards", "storms|wg", "sandals|wg", "Standards."], ["Consumers share responsibility for ethical...", "trade", "tide|wg", "tune|wg", "Trade."], ["Choices by consumers can help...", "farmers", "clouds|wg", "tides|wg", "Farmers."], ["Fair trade aims to protect farmers'...", "rights", "kites|wg", "maps|wg", "Rights."]]]
    ]), [
      ["What decides how well farmers can live, in Fairtrade thinking?", "The price they are paid", "The colour of the crop|fc", "The shape of the box|fc", "Price.", "OAK-FT"],
      ["What do the Kuapa Kokoo farmers grow?", "Cocoa", "Rice|ms", "Tea|ms", "Cocoa.", "NGK"],
      ["What does Fairtrade ask for the environment?", "Higher standards", "No standards|fc", "Lower standards|fc", "Higher.", "OAK-ETH"],
      ["What does ethical trade protect?", "The environment and farmers' rights", "Only profits|fc", "Only adverts|fc", "Both.", "OAK-GEO"],
      ["What is the environment?", "The natural world around us", "A kind of coin|wg", "A kind of shop|wg", "Natural world.", "OAK-ETH"],
      ["What does export mean?", "To send goods to another country to sell", "To eat goods|wg", "To bury goods|wg", "Export.", "NGK"]
    ]),
    ctLv(12, "synthesise", "fixed-agreed-varies-trade", [
      ctB("Some facts are fixed meanings. Fairtrade means farmers are paid a fairer price. The Fairtrade price is a minimum price.", tpCards("Fixed", [["Fairtrade", "Fairer price"], ["Price", "A minimum"]], ["#17856b", "#2f5fd0"]), "Fairtrade means producers such as farmers are paid a fairer price (Oak National Academy).", [["fixed", "not changing"]]),
      ctB("Some facts are agreed across sources. Fair trade aims to help farmers get a fair deal and to protect rights and the environment.", tpCards("Agreed", [["Oak", "Fair price"], ["RGS", "Fair wage"]], ["#2f5fd0", "#c8761f"]), "Ethical trade aims to protect the environment and the rights of the farmers (Oak National Academy).", [["agreed", "said the same by many"]]),
      ctB("Some facts vary. What counts as good value, and which products people choose, depends on the person and the culture.", tpCards("Varies", [["Value", "Personal"], ["Spending", "Differs by culture"]], ["#c8432f", "#8a4a9e"]), "Value for money can be a personal matter and attitudes to spending differ (Oak National Academy).", [["varies", "is not always the same"]])
    ], ctSort("Fixed, agreed or varies?", "Which kind of fact is it?", "Fixed or agreed", "Varies", [["Fairtrade means a fairer price", "paper", 0], ["The Fairtrade price is a minimum", "paper", 0], ["Ethical trade protects farmers' rights", "paper", 0], ["What counts as good value", "pen", 1], ["Which products a person picks", "pen", 1], ["How cultures view spending", "pen", 1]]), [
      ["Which is a fixed meaning?", "Fairtrade means a fairer price for producers", "Everyone shops the same way|fc", "Every price is equal|fc", "Fixed.", "OAK-ETH"],
      ["Which varies?", "What counts as good value", "What a minimum price is|fc", "What a farmer is|fc", "Varies.", "OAK-VAL"],
      ["Which is agreed across sources?", "Fair trade aims to give farmers a fair deal", "Farmers should be paid nothing|fc", "Only prices matter|fc", "Agreed.", "NGK"],
      ["Why are only practice prices used in this stop?", "Prices change, so only practice numbers appear", "Prices never exist|fc", "Money has no price|fc", "Change.", "OAK-VAL"],
      ["What does varies mean?", "Is not always the same", "Stays exactly the same|wg", "Is very heavy|wg", "Not always the same.", "OAK-CULT"],
      ["What does agreed mean?", "Said the same by many", "Said by no one|wg", "Hidden from view|wg", "Same by many.", "OAK-ETH"]
    ])
  ]);
})();
