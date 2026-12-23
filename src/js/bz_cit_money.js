// Extra Social Studies X6: Money and how it works (basics only). 12 levels.

(function () {
  const OAKP = "Oak National Academy, ";
  const SRC = [
    ctSrc("OAK-WHY", OAKP + "Why do we have money? (Year 3 financial education): money was invented as trade developed; money is more than just coins and notes; money can be exchanged electronically; banks provide a way to keep your money safe; a bank is an organisation that provides financial services such as keeping or lending money; an account is an arrangement with a bank to keep money there and record what has happened to it", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/the-purposes-of-money/lessons/why-do-we-have-money"),
    ctSrc("OAK-WHERE", OAKP + "Where could my money come from? (Year 3 financial education): money can be given, saved or earned; earn means to get money for work that you do; money that adults earn is often spent on needs not wants; selling old toys is a way of earning money", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/the-purposes-of-money/lessons/where-could-my-money-come-from"),
    ctSrc("OAK-MONEY", OAKP + "Where does money come from? (Year 2 financial education): money can be given as a gift, saved, or earned by doing jobs and helping people; money is what you earn by working or selling things and use to buy things", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks1/units/my-money-and-me/lessons/where-does-money-come-from"),
    ctSrc("OAK-SAVE", OAKP + "Should I spend or save? (Year 1 financial education): money spent is no longer yours; money does not have to be spent all at once; money that is not spent is saved, it does not disappear and can be spent later; by saving over time you can afford more expensive things; afford means to have enough money to buy or do something", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks1/units/an-introduction-to-money/lessons/should-i-spend-or-save"),
    ctSrc("OAK-NEED", OAKP + "What is the difference between wants, needs and priorities? (Year 4 financial education): needs should be prioritised over wants; prioritising helps you to spend wisely; a want is a desire or wish for something; a priority is something more important than other things that should be dealt with first", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/making-money-decisions/lessons/what-is-the-difference-between-wants-needs-and-priorities"),
    ctSrc("OAK-NEED1", OAKP + "Do I need that or do I want that? (Year 1 financial education): there are things we need and things we want; needs and wants are context-specific and subjective", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks1/units/an-introduction-to-money/lessons/do-i-need-that-or-do-i-want-that"),
    ctSrc("OAK-SSB", OAKP + "Save, spend or borrow? (Year 4 financial education): borrowing is a way of getting money earlier than expected but it must be paid back; there are times when borrowing money is the right thing to do", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/making-money-decisions/lessons/save-spend-or-borrow"),
    ctSrc("OAK-SSBL", OAKP + "Save, spend, borrow or lend? (Year 5 financial education): borrow means to use someone else's money and pay it back later; lend means to give someone money temporarily to be paid back later; a debt is an amount of money that needs to be paid back; owe means you need to pay someone back; consequences are the results of an action", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/priority-spending/lessons/save-spend-borrow-or-lend"),
    ctSrc("OAK-BUDG", OAKP + "How do you plan and manage a budget? (Year 6 financial education): a budget is the money that is available and a plan of how it will be spent over a period of time; saving money allows larger purchases in the future; keeping track of money shows what you have spent and what is left", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/budgets-and-ethical-spending/lessons/how-do-you-plan-and-manage-a-budget"),
    ctSrc("OAK-TAXK", OAKP + "Who pays for all of this? (Year 6 financial education): taxes on earnings pay for education, the NHS and other things like pensions; the government sets the level of taxes", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/budgets-and-ethical-spending/lessons/who-pays-for-all-of-this"),
    ctSrc("OAK-VAL", OAKP + "Value for money? (Year 6 financial education): value for money can mean the best deal for everyone or the best deal for me; calculations can help you work out what is good value; value for money can be a personal matter; some things we spend money on might be an investment for the future", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/budgets-and-ethical-spending/lessons/value-for-money"),
    ctSrc("OAK-INF", OAKP + "Wants, needs, priorities and influence (Year 5 financial education): different things influence the choices I make with my money; it is up to you to make decisions about your money; an example question has Aisha wanting a toy for 7.75 pounds with 5.25 pounds in hand and asks how much she must borrow, answer 2.50 pounds", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/priority-spending/lessons/wants-needs-priorities-and-influence")
  ];
  const T = "Money: ";
  // All amounts below are practice numbers, not real prices. Every beat or question that uses them says so or sits beside a labelled example.

  ctTopic("cit-money", "citizen", "Money and how it works", "Citizenship: Money", SRC, [
    ctLv(1, "place", "where-money-comes-from", [
      ctB("Money is what you earn by working or selling things and use to buy things.", ctArt("Money", "coins"), "Money is what you earn by working or selling things and use to buy things (Oak National Academy).", [["money", "what you earn and use to buy things"]]),
      ctB("Money can be given, saved or earned.", tpCards("Three ways", [["Given", "A gift"], ["Earned", "Doing jobs"]], ["#2f5fd0", "#17856b"]), "Money can be given, saved or earned (Oak National Academy).", [["earn", "to get money for work that you do"]], ["Which of these is a way of earning money?", "Doing a job", "Finding it by luck", "Oak lists jobs as a way of earning."]),
      ctB("Children can earn money too. Selling old toys is one way.", tpCards("Earning", [["Job", "Earn"], ["Old toys", "Earn by selling"]], ["#c8761f", "#8a4a9e"]), "Selling old toys is a way of earning money (Oak National Academy).", [["sell", "to give something to someone for money"]])
    ], ctSort("Earned or not earned?", "Did work bring it?", "Earned", "Not earned", [["Doing a job", "pen", 0], ["Selling old toys", "paper", 0], ["Helping people with jobs", "home", 0], ["A gift of money", "paper", 1], ["Money you saved earlier", "beads", 1], ["Money you were given", "paper", 1]]), [
      ["What is money?", "What you earn and use to buy things", "A kind of rock|wg", "A type of weather|wg", "Earn and use.", "OAK-MONEY"],
      ["Which is a way of getting money?", "Earning it", "Wishing for it|fc", "Counting clouds|fc", "Earn.", "OAK-WHERE"],
      ["What does earn mean?", "To get money for work that you do", "To lose money|wg", "To hide money|wg", "Earn.", "OAK-WHERE"],
      ["Which is a way of earning money?", "Selling old toys", "Finding a shell|ms", "Watching clouds|ms", "Selling.", "OAK-WHERE"],
      ["Can children earn money?", "Yes", "No, never|oc", "Only adults can|oc", "They can.", "OAK-WHERE"],
      ["What does sell mean?", "To give something to someone for money", "To hide something|wg", "To break something|wg", "Sell.", "OAK-MONEY"]
    ]),
    ctLv(2, "observe", "what-money-is-and-banks", [
      ctB("Money was invented as trade developed. People needed a way to swap goods fairly.", tpChain(["Trade grows", "Need a fair swap", "Money invented"]), "Money was invented as trade developed (Oak National Academy).", [["trade", "buying, selling or swapping goods"]]),
      ctB("Money is more than coins and notes. It can be exchanged electronically.", tpCards("Forms of money", [["Coins, notes", "Hand to hand"], ["Electronic", "On a screen"]], ["#c8761f", "#2f5fd0"]), "Money is more than just coins and notes, and it can be exchanged electronically (Oak National Academy).", [["electronic", "sent using electricity or a screen"]], ["Is money only coins and notes?", "No, it can be electronic too", "Yes, only coins and notes", "Oak says it is more than coins and notes."]),
      ctB("Banks provide a way to keep your money safe. An account records what has happened to the money.", tpCards("Banks", [["Bank", "Keeps money safe"], ["Account", "Records money"]], ["#17856b", "#8a4a9e"]), "Banks provide a way to keep your money safe (Oak National Academy).", [["bank", "an organisation that keeps or lends money"], ["account", "an arrangement with a bank to keep and record money"]])
    ], ctExp("Money and banks", "Trade, forms, banks.", [
      [T + "why money exists.", [["Money was invented as trade...", "developed", "melted|wg", "froze|wg", "Developed."], ["Money is more than coins and...", "notes", "rocks|wg", "clouds|wg", "Notes."], ["Money can be exchanged...", "electronically", "volcanically|wg", "silently|wg", "Electronically."], ["Trade means buying, selling or...", "swapping", "sleeping|wg", "melting|wg", "Swapping."]]],
      [T + "banks.", [["A bank keeps money...", "safe", "wet|wg", "loud|wg", "Safe."], ["An account records what has...", "happened", "grown|fc", "melted|fc", "Happened."], ["A bank can also lend...", "money", "rocks|wg", "ice|wg", "Money."], ["A bank is an...", "organisation", "island|wg", "ocean|wg", "Organisation."]]]
    ]), [
      ["When was money invented, according to Oak?", "As trade developed", "Before anyone traded|fc", "After the first computer|fc", "As trade developed.", "OAK-WHY"],
      ["Is money only coins and notes?", "No", "Yes, only those|oc", "Yes, only coins|oc", "More than that.", "OAK-WHY"],
      ["How can money be exchanged apart from coins and notes?", "Electronically", "By rolling stones|ms", "By melting ice|ms", "Electronic.", "OAK-WHY"],
      ["What does a bank do?", "Keeps money safe", "Grows trees|ms", "Paints houses|ms", "Safe.", "OAK-WHY"],
      ["What is an account?", "An arrangement with a bank to keep and record money", "A kind of coin|wg", "A kind of story|wg", "Account.", "OAK-WHY"],
      ["What does trade mean?", "Buying, selling or swapping goods", "Sleeping late|wg", "Washing clothes|wg", "Trade.", "OAK-WHY"]
    ]),
    ctLv(3, "infer", "spend-or-save", [
      ctB("Money spent is no longer yours. It has gone to someone else.", tpChain(["Spend money", "It is gone", "No longer yours"]), "Money spent is no longer yours (Oak National Academy).", [["spend", "to give money to pay for something"]]),
      ctB("Money that is not spent is saved. It does not disappear and can be spent later.", tpChain(["Do not spend", "Saved", "Spend later"]), "Money that isn't spent is saved, it doesn't disappear and can be spent later (Oak National Academy).", [["save", "to keep something safe and not lose it"]], ["Does saved money disappear?", "No, it stays and can be spent later", "Yes, it vanishes", "Oak says it does not disappear."]),
      ctB("By saving over time, you can afford more expensive things.", tpChain(["Save a little", "Save more", "Afford more"]), "By saving money over time, you can afford more expensive things (Oak National Academy).", [["afford", "to have enough money to buy or do something"]])
    ], ctSort("Spend or save?", "Gone now, or kept for later?", "Spend now", "Save for later", [["Buy a snack today", "paper", 0], ["Pay for a ticket now", "paper", 0], ["Buy a small toy now", "paper", 0], ["Keep money for a bigger toy", "beads", 1], ["Put money in a money box", "beads", 1], ["Wait until you can afford it", "beads", 1]]), [
      ["What happens to money you spend?", "It is no longer yours", "It comes back at once|fc", "It turns into a coin|fc", "No longer yours.", "OAK-SAVE"],
      ["What happens to money you do not spend?", "It is saved", "It disappears|fc", "It melts|fc", "Saved.", "OAK-SAVE"],
      ["How can saving help?", "You can afford more expensive things", "You get poorer|fc", "Nothing changes ever|fc", "Afford more.", "OAK-SAVE"],
      ["What does afford mean?", "To have enough money to buy or do something", "To lose a coin|wg", "To paint a wall|wg", "Afford.", "OAK-SAVE"],
      ["Must money be spent all at once?", "No", "Yes, always|oc", "Yes, in one day|oc", "No.", "OAK-SAVE"],
      ["What does save mean?", "To keep something safe and not lose it", "To throw something away|wg", "To break something|wg", "Keep safe.", "OAK-SAVE"]
    ]),
    ctLv(4, "evidence", "check-money-claims", [
      ctB("Claim: money you do not spend disappears. Oak says it is saved and can be spent later.", tpCards("Check", [["Claim", "It disappears"], ["Oak says", "It is saved"]], ["#c8432f", "#17856b"]), "Money that isn't spent is saved, it doesn't disappear and can be spent later (Oak National Academy).", [["claim", "something said to be true"]]),
      ctB("Claim: children cannot earn money. Oak's quiz marks that as false.", tpCards("Check", [["Claim", "Children cannot earn"], ["Oak says", "They can"]], ["#c8432f", "#17856b"]), "Selling old toys is a way of earning money (Oak National Academy).", [["quiz", "a short test"]]),
      ctB("Claim: all the money adults earn is spare. Oak says it is often spent on needs, not wants.", tpCards("Check", [["Claim", "All spare"], ["Oak says", "Often needs"]], ["#c8432f", "#17856b"]), "Money that adults earn is often spent on needs not wants (Oak National Academy).", [["spare", "extra, not needed"]])
    ], ctClm([
      [T + "Ana says money you do not spend disappears.", "Is Ana right?", "No, it is saved and can be spent later", "Yes, it vanishes|oc", "Yes, in a week|oc", "Saved.", "OAK-SAVE"],
      [T + "Ben says children cannot earn money.", "Is Ben right?", "No, for example by selling old toys", "Yes, never|oc", "Yes, only adults|oc", "They can.", "OAK-WHERE"],
      [T + "Cleo says money adults earn is all spare.", "Is Cleo right?", "No, it is often spent on needs", "Yes, always spare|oc", "Yes, it is for fun only|oc", "Often needs.", "OAK-WHERE"]
    ]), [
      ["Does unspent money disappear?", "No", "Yes, always|oc", "Yes, at night|oc", "No.", "OAK-SAVE"],
      ["Can children earn money?", "Yes", "No, never|oc", "Only on holiday|oc", "Yes.", "OAK-WHERE"],
      ["What is adult earning often spent on?", "Needs", "Only wants|oc", "Only gifts|oc", "Needs.", "OAK-WHERE"],
      ["What does spare mean?", "Extra, not needed", "Very loud|wg", "Very small|wg", "Extra.", "OAK-WHERE"],
      ["What should you do with a claim about money?", "Check it against a source", "Believe it at once|fc", "Ignore it|fc", "Check.", "OAK-WHERE"],
      ["What does claim mean?", "Something said to be true", "A type of coin|wg", "A kind of bank|wg", "Said to be true.", "OAK-SAVE"]
    ]),
    ctLv(5, "explain", "needs-wants-priorities", [
      ctB("There are things we need and things we want. Needs and wants depend on the situation.", tpCards("Need or want", [["Need", "Must have"], ["Want", "Wish for"]], ["#17856b", "#c8761f"]), "There are things that we need and things that we want (Oak National Academy).", [["need", "something you must have"]]),
      ctB("A want is a wish for something. A priority is something more important that should be dealt with first.", tpCards("Words", [["Want", "A wish"], ["Priority", "First"]], ["#2f5fd0", "#8a4a9e"]), "A priority is something that you think is more important than other things and should be dealt with first (Oak National Academy).", [["priority", "something more important to deal with first"]]),
      ctB("Needs should be prioritised over wants. Prioritising helps you to spend wisely.", tpChain(["Check needs first", "Then wants", "Spend wisely"]), "Needs should be prioritised over wants; prioritising helps you to spend wisely (Oak National Academy).", [["wisely", "in a sensible way"]], ["Which comes first?", "Needs", "Wants", "Oak says needs come first."])
    ], ctExp("Needs and wants", "Priorities first.", [
      [T + "needs and wants.", [["A need is something you must...", "have", "paint|wg", "sail|wg", "Have."], ["A want is a wish or...", "desire", "stone|wg", "river|wg", "Desire."], ["A priority is dealt with...", "first", "never|wg", "last|fc", "First."], ["Needs should be prioritised over...", "wants", "needs|fc", "rivers|wg", "Wants."]]],
      [T + "spending wisely.", [["Prioritising helps you spend...", "wisely", "wildly|wg", "loudly|wg", "Wisely."], ["Needs and wants depend on the...", "situation", "weather|wg", "moon|wg", "Situation."], ["Different things influence our...", "choices", "tides|wg", "clouds|wg", "Choices."], ["It is up to you to make your own...", "decisions", "shadows|wg", "tunes|wg", "Decisions."]]]
    ]), [
      ["Which should be prioritised?", "Needs over wants", "Wants over needs|fc", "Neither ever|fc", "Needs first.", "OAK-NEED"],
      ["What is a priority?", "Something more important to deal with first", "A very small coin|wg", "A type of bank|wg", "Priority.", "OAK-NEED"],
      ["What is a want?", "A desire or wish for something", "A kind of tax|wg", "A type of weather|wg", "Wish.", "OAK-NEED"],
      ["What does prioritising help you do?", "Spend wisely", "Spend wildly|fc", "Never spend|fc", "Spend wisely.", "OAK-NEED"],
      ["Are needs and wants the same for everyone?", "No, they depend on the situation", "Yes, identical|oc", "Yes, in every home|oc", "Context-specific.", "OAK-NEED1"],
      ["What does wisely mean?", "In a sensible way", "In a loud way|wg", "In a cold way|wg", "Sensible.", "OAK-NEED"]
    ]),
    ctLv(6, "compare", "borrow-lend-owe", [
      ctB("To borrow is to use someone else's money and pay it back later.", tpCards("Borrow", [["Borrow", "Use others' money"], ["Later", "Pay back"]], ["#2f5fd0", "#c8761f"]), "Borrow means to use someone else's money and pay it back later (Oak National Academy).", [["borrow", "to use someone else's money and pay it back"]]),
      ctB("To lend is to give someone money temporarily. A debt is an amount that must be paid back. To owe means you must pay someone back.", tpCards("Lend, debt, owe", [["Lend", "Give for now"], ["Owe", "Must pay back"]], ["#17856b", "#8a4a9e"]), "A debt is an amount of money that needs to be paid back; owe means you need to pay someone back (Oak National Academy).", [["debt", "an amount of money that must be paid back"], ["lend", "to give someone money for a while"]]),
      ctB("Borrowing gets money earlier than expected, but it must be paid back. Think carefully first.", tpChain(["Borrow", "Have it now", "Pay back later"]), "Borrowing is a way of getting money earlier than expected but it must be paid back (Oak National Academy).", [["consequence", "the result of an action"]])
    ], ctSort("Pay back or not?", "Must it go back?", "Must be paid back", "Does not go back", [["Borrowing money", "pen", 0], ["A debt", "pen", 0], ["Money you owe", "pen", 0], ["Money you earned", "beads", 1], ["A gift of money", "paper", 1], ["Money you saved", "beads", 1]]), [
      ["What does borrow mean?", "To use someone else's money and pay it back", "To keep it for ever|fc", "To lose it|fc", "Pay back.", "OAK-SSBL"],
      ["What is a debt?", "An amount of money that must be paid back", "A free gift|wg", "A kind of coin|wg", "Pay back.", "OAK-SSBL"],
      ["What does lend mean?", "To give someone money for a while", "To take money for good|wg", "To burn money|wg", "Lend.", "OAK-SSBL"],
      ["What does owe mean?", "You must pay someone back", "You are given a gift|wg", "You found money|wg", "Owe.", "OAK-SSBL"],
      ["Must borrowed money be paid back?", "Yes", "No, it is free|oc", "Only on holidays|oc", "Pay back.", "OAK-SSB"],
      ["What is a consequence?", "The result of an action", "A type of coin|wg", "A kind of bank|wg", "Result.", "OAK-SSBL"]
    ]),
    ctLv(7, "calculate", "money-sums", [
      ctB("Practice numbers, not real prices. Oak asks: a toy costs 7.75 pounds, Aisha has 5.25 pounds. How much must she borrow?", tpChain(["7.75 minus 5.25", "= ?"]), "Different things influence the choices I make with my money; it is up to me to decide (Oak National Academy).", [["pounds", "the main unit of money in the UK"]]),
      ctB("Practice numbers. A child saves 2 pounds a week for 4 weeks. How much is saved?", tpChain(["2 times 4", "= ?"]), "By saving money over time, you can afford more expensive things (Oak National Academy).", [["weekly", "every week"]]),
      ctB("Practice numbers. A budget of 10 pounds. Spend 6.50. How much is left?", tpChain(["10 minus 6.50", "= ?"]), "Keeping track of money allows you to see what you have spent and what is left (Oak National Academy).", [["left", "what remains"]])
    ], ctPrd("Money sums", [
      ["Practice numbers. Toy 7.75 pounds, Aisha has 5.25. How much to borrow?", tpChain(["7.75", "minus 5.25", "= ?"]), tpChain(["7.75", "minus 5.25", "= 2.50"]), "How much must Aisha borrow?", "2.50 pounds", "12.00 pounds", "2.00 pounds", "7.75 minus 5.25 is 2.50."],
      ["Practice numbers. Saving 2 pounds a week for 4 weeks.", tpChain(["2", "times 4", "= ?"]), tpChain(["2", "times 4", "= 8"]), "How much is saved?", "8 pounds", "6 pounds", "24 pounds", "2 times 4 is 8."],
      ["Practice numbers. Budget 10 pounds. Spend 6.50.", tpChain(["10", "minus 6.50", "= ?"]), tpChain(["10", "minus 6.50", "= 3.50"]), "How much is left?", "3.50 pounds", "16.50 pounds", "4.50 pounds", "10 minus 6.50 is 3.50."]
    ]), [
      ["Toy 7.75 pounds, you have 5.25. How much to borrow?", "2.50 pounds", "13.00 pounds|cs", "2.00 pounds|cs", "7.75 minus 5.25.", "OAK-INF"],
      ["Save 2 pounds a week for 4 weeks. Total?", "8 pounds", "6 pounds|cs", "24 pounds|cs", "2 times 4.", "OAK-SAVE"],
      ["Budget 10 pounds, spend 6.50. Left?", "3.50 pounds", "16.50 pounds|cs", "4.50 pounds|cs", "10 minus 6.50.", "OAK-BUDG"],
      ["Are these real prices?", "No, they are practice numbers", "Yes, exact shop prices|fc", "Yes, for every town|fc", "Practice only.", "OAK-INF"],
      ["What is a budget?", "Money available and a plan for spending it", "A kind of tax|wg", "A place to play|wg", "Budget.", "OAK-BUDG"],
      ["What does weekly mean?", "Every week", "Every minute|wg", "Every year|wg", "Weekly.", "OAK-SAVE"]
    ]),
    ctLv(8, "interpret", "choose-what-to-do", [
      ctB("Clue: there is only a little money left, and school shoes are needed. Needs come before wants.", tpCards("Choose", [["Clue", "Little money"], ["Choice", "Need first"]], ["#c8761f", "#17856b"]), "Needs should be prioritised over wants (Oak National Academy).", [["choice", "picking one thing out of several"]]),
      ctB("Clue: a big toy costs more than you have. Saving over time can help you afford it.", tpCards("Choose", [["Clue", "Costs too much"], ["Choice", "Save up"]], ["#c8761f", "#17856b"]), "By saving money over time, you can afford more expensive things (Oak National Academy).", [["afford", "to have enough money to buy something"]]),
      ctB("Clue: taxes on earnings pay for the NHS and education. Taxes pay for services shared by everyone.", tpCards("Choose", [["Clue", "Shared services"], ["Paid by", "Taxes"]], ["#c8761f", "#17856b"]), "Taxes on earnings pay for education, the NHS and other things like pensions (Oak National Academy).", [["tax", "money paid to the government"]])
    ], ctPrd("What should you do?", [
      ["Only 5 pounds left. You need school shoes and want a toy.", tpCards("Clue", [["Need", "Shoes"], ["Want", "Toy"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["First", "Need"], ["Then", "Want"]], ["#17856b", "#2f5fd0"]), "What comes first?", "The need", "The want", "Neither", "Needs first."],
      ["A big toy costs more than you have today.", tpCards("Clue", [["Toy", "Costs a lot"], ["Money", "Not enough"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Choice", "Save"], ["Result", "Afford later"]], ["#17856b", "#2f5fd0"]), "What could help you afford it?", "Saving over time", "Spending all today", "Giving it away", "Saving helps."],
      ["Something shared by everyone, like the NHS, needs paying for.", tpCards("Clue", [["Shared", "NHS"], ["Need", "Money"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Paid by", "Taxes"], ["Also", "Education"]], ["#17856b", "#2f5fd0"]), "What pays for it?", "Taxes", "Finding coins", "Nothing", "Taxes pay."]
    ]), [
      ["Only a little money is left. What comes first?", "The need", "The want|fc", "Neither|fc", "Needs first.", "OAK-NEED"],
      ["What could help you afford an expensive toy?", "Saving over time", "Spending everything now|fc", "Giving money away|fc", "Saving.", "OAK-SAVE"],
      ["What pays for the NHS and education?", "Taxes on earnings", "Found coins|ms", "Gifts only|ms", "Taxes.", "OAK-TAXK"],
      ["Who sets the level of taxes?", "The government", "A river|ps", "A shop|ps", "Government.", "OAK-TAXK"],
      ["What does choice mean?", "Picking one thing out of several", "A kind of coin|wg", "A kind of bank|wg", "Choice.", "OAK-NEED"],
      ["What is a tax?", "Money paid to the government", "A type of weather|wg", "A type of boat|wg", "Money paid.", "OAK-TAXK"]
    ]),
    ctLv(9, "distinguish", "money-is-personal", [
      ctB("Needs and wants are context-specific and subjective. Two people can sort the same thing differently.", tpCards("Differs", [["For one child", "A need"], ["For another", "A want"]], ["#8a4a9e", "#17856b"]), "Needs and wants are very context-specific and subjective (Oak National Academy).", [["subjective", "depending on a person's view"]]),
      ctB("Value for money is personal too. It can mean the best deal for everyone or the best deal for me.", tpCards("Value", [["For everyone", "Best deal"], ["For me", "Best deal"]], ["#2f5fd0", "#c8761f"]), "Value for money can mean the best deal for everyone or the best deal for me (Oak National Academy).", [["value", "how much something is worth"]]),
      ctB("Money is also more than coins and notes. Sources describe it in different ways.", tpCards("Sources", [["Year 2", "What you earn and use"], ["Year 3", "More than coins"]], ["#c8432f", "#2f5fd0"]), "Money is more than just coins and notes (Oak National Academy).", [["describe", "to say what something is like"]])
    ], ctClm([
      [T + "Dev says everyone agrees what counts as a need.", "Is Dev right?", "No, needs and wants depend on the situation", "Yes, always identical|oc", "Yes, in every home|oc", "Context-specific.", "OAK-NEED1"],
      [T + "Eve says value for money only ever means the lowest price.", "Is Eve right?", "No, it can be personal and price is only one factor", "Yes, only the lowest price|oc", "Yes, only the highest price|oc", "Personal.", "OAK-VAL"],
      [T + "Fay says money is only coins and notes.", "Is Fay right?", "No, it can be exchanged electronically too", "Yes, only coins and notes|oc", "Yes, only coins|oc", "More than coins.", "OAK-WHY"]
    ]), [
      ["Are needs and wants the same for everyone?", "No, they depend on the situation", "Yes, always|oc", "Yes, in every country|oc", "Context-specific.", "OAK-NEED1"],
      ["What can value for money mean?", "The best deal for me or for everyone", "Always the lowest price|oc", "Always the highest price|oc", "Personal.", "OAK-VAL"],
      ["Is money only coins and notes?", "No", "Yes, only those|oc", "Yes, only coins|oc", "More.", "OAK-WHY"],
      ["What does subjective mean?", "Depending on a person's view", "Made of metal|wg", "Very heavy|wg", "Personal view.", "OAK-NEED1"],
      ["What does value mean?", "How much something is worth", "A type of coin|wg", "A kind of bank|wg", "Worth.", "OAK-VAL"],
      ["What should you do when sources describe money differently?", "Check each source", "Pick one at random|fc", "Ignore all of them|fc", "Check.", "OAK-WHY"]
    ]),
    ctLv(10, "imagine", "plan-a-small-budget", [
      ctB("Imagine you plan a small budget for a month. A budget is the money you have and a plan for spending it.", tpChain(["Money you have", "Plan", "Spend"]), "A budget is the money that is available and a plan of how it will be spent over a period of time (Oak National Academy).", [["plan", "to decide what to do beforehand"]]),
      ctB("Keep track of money. Tracking shows what you have spent and what is left.", tpCards("Track", [["Spent", "So far"], ["Left", "To use"]], ["#c8761f", "#17856b"]), "Keeping track of money allows you to see what you have spent and what is left (Oak National Academy).", [["track", "to follow and record"]], ["Why keep track of money?", "To see what is spent and what is left", "To lose coins", "Tracking shows spent and left."]),
      ctB("Saving money allows larger purchases in the future.", tpChain(["Save each week", "Money grows", "Bigger purchase"]), "Saving money allows you to make larger purchases in the future (Oak National Academy).", [["purchase", "something you buy"]])
    ], ctExp("A small budget", "Plan, track, save.", [
      [T + "building a budget.", [["A budget is a...", "plan", "pebble|wg", "puddle|wg", "Plan."], ["First list the money you...", "have", "paint|wg", "sing|wg", "Have."], ["Then decide what to...", "spend", "float|wg", "melt|wg", "Spend."], ["Needs come before...", "wants", "needs|fc", "rivers|wg", "Wants."]]],
      [T + "keeping track.", [["Tracking shows what you have...", "spent", "grown|wg", "carved|wg", "Spent."], ["It also shows what is...", "left", "lost|wg", "loud|wg", "Left."], ["Saving allows larger...", "purchases", "puddles|wg", "poems|wg", "Purchases."], ["It helps over a long...", "time", "tide|wg", "tune|wg", "Time."]]]
    ]), [
      ["What does a budget combine?", "Money available and a plan for spending it", "A kind of coin|wg", "A kind of shop|wg", "Budget.", "OAK-BUDG"],
      ["Why keep track of your money?", "To see what you have spent and what is left", "To lose coins|fc", "To stop saving|fc", "Track.", "OAK-BUDG"],
      ["What can saving allow?", "Larger purchases in the future", "Smaller purchases only|fc", "No purchases|fc", "Larger.", "OAK-BUDG"],
      ["What does purchase mean?", "Something you buy", "A kind of hill|wg", "A kind of shell|wg", "Purchase.", "OAK-BUDG"],
      ["What does plan mean?", "To decide what to do beforehand", "To forget|wg", "To spill|wg", "Plan.", "OAK-BUDG"],
      ["What should come first in a budget?", "Needs", "Wants|fc", "Neither|fc", "Needs first.", "OAK-NEED"]
    ]),
    ctLv(11, "connect", "money-joined-up", [
      ctB("Money connects to trade. Money was invented as trade developed.", tpCards("Trade", [["Trade", "Grows"], ["Money", "Invented"]], ["#2f5fd0", "#c8761f"]), "Money was invented as trade developed (Oak National Academy).", [["trade", "buying, selling or swapping goods"]]),
      ctB("Money connects to taxes. Taxes pay for education, the NHS and pensions.", tpCards("Taxes", [["Pay for", "Education"], ["And", "NHS, pensions"]], ["#17856b", "#8a4a9e"]), "Taxes on earnings pay for education, the NHS and other things like pensions (Oak National Academy).", [["pension", "money paid to people after they stop working"]]),
      ctB("Money connects to choices. Different things influence the choices I make with my money.", tpCards("Influence", [["Wants", "Influence"], ["Adverts", "Influence"]], ["#c8761f", "#2f5fd0"]), "Different things influence the choices I make with my money (Oak National Academy).", [["influence", "to change what people decide"]]),
      ctB("Money connects to communities. Banks keep money safe, and taxes help pay for shared services.", tpChain(["Bank keeps money", "Taxes pay shared services", "Community gains"]), "Banks provide a way to keep your money safe (Oak National Academy).", [["shared", "used by many people"]])
    ], ctExp("Joining money up", "Trade, taxes, choices.", [
      [T + "trade and taxes.", [["Money developed as trade...", "grew", "froze|wg", "ended|fc", "Grew."], ["Taxes pay for education and the...", "NHS", "moon|wg", "mud|wg", "NHS."], ["The government sets the level of...", "taxes", "tides|wg", "tunes|wg", "Taxes."], ["Pensions are paid after people stop...", "working", "sleeping|wg", "walking|wg", "Working."]]],
      [T + "choices.", [["Many things influence our...", "choices", "tides|wg", "tunes|wg", "Choices."], ["Banks keep money...", "safe", "wet|wg", "loud|wg", "Safe."], ["Needs come before...", "wants", "needs|fc", "tides|wg", "Wants."], ["It is up to you to make your own...", "decisions", "shadows|wg", "songs|wg", "Decisions."]]]
    ]), [
      ["How is money connected to trade?", "It was invented as trade developed", "It stopped trade|fc", "It has nothing to do with trade|fc", "Connected.", "OAK-WHY"],
      ["What do taxes on earnings pay for?", "Education, the NHS and pensions", "Only sweets|ms", "Only toys|ms", "Taxes.", "OAK-TAXK"],
      ["Who sets the level of taxes?", "The government", "A shop|ps", "A bank clerk|ps", "Government.", "OAK-TAXK"],
      ["What can influence your choices with money?", "Different things", "Nothing at all|fc", "Only the weather|fc", "Influence.", "OAK-INF"],
      ["What is a pension?", "Money paid to people after they stop working", "A kind of coin|wg", "A kind of shop|wg", "Pension.", "OAK-TAXK"],
      ["What does shared mean?", "Used by many people", "Used by no one|wg", "Hidden away|wg", "Many people.", "OAK-TAXK"]
    ]),
    ctLv(12, "synthesise", "fixed-agreed-varies-money", [
      ctB("Some facts are fixed meanings. To borrow means to use someone else's money and pay it back. A budget is a plan for money.", tpCards("Fixed", [["Borrow", "Pay back"], ["Budget", "A plan"]], ["#17856b", "#2f5fd0"]), "Borrow means to use someone else's money and pay it back later (Oak National Academy).", [["fixed", "not changing"]]),
      ctB("Some facts are agreed across Oak lessons. Needs come before wants, and saved money does not disappear.", tpCards("Agreed", [["Priorities", "Needs first"], ["Saved money", "Stays"]], ["#2f5fd0", "#c8761f"]), "Needs should be prioritised over wants (Oak National Academy).", [["agreed", "said the same by many"]]),
      ctB("Some facts vary. What counts as a need, and what is good value, depends on the person.", tpCards("Varies", [["Need or want", "Depends"], ["Value", "Personal"]], ["#c8432f", "#8a4a9e"]), "Value for money can be a personal matter (Oak National Academy).", [["varies", "is not always the same"]])
    ], ctSort("Fixed, agreed or varies?", "Which kind of fact is it?", "Fixed or agreed", "Varies", [["Borrowed money must be paid back", "paper", 0], ["Saved money does not disappear", "paper", 0], ["Needs come before wants", "paper", 0], ["What counts as good value", "pen", 1], ["What one child needs", "pen", 1], ["Prices in a shop", "ruler", 1]]), [
      ["Which is a fixed meaning?", "To borrow is to use money and pay it back", "Everyone needs the same things|fc", "Every price is equal|fc", "Fixed.", "OAK-SSBL"],
      ["Which varies?", "What counts as good value", "What a debt is|fc", "What a bank is|fc", "Varies.", "OAK-VAL"],
      ["Which is agreed across lessons?", "Needs come before wants", "Wants come first|fc", "Money never matters|fc", "Agreed.", "OAK-NEED"],
      ["Why do prices not appear as facts in this stop?", "Prices change, so only practice numbers are used", "Prices never exist|fc", "Money has no price|fc", "Change.", "OAK-INF"],
      ["What does varies mean?", "Is not always the same", "Stays exactly the same|wg", "Is very heavy|wg", "Not always the same.", "OAK-VAL"],
      ["What does agreed mean?", "Said the same by many", "Said by no one|wg", "Hidden from view|wg", "Same by many.", "OAK-NEED"]
    ])
  ]);
})();
