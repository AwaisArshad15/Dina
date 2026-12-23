// Extra Social Studies X5: Rights, rules and laws. 12 levels.

(function () {
  const OAKP = "Oak National Academy, ";
  const SRC = [
    ctSrc("OAK-R1", OAKP + "Why do we have rules? (rule of law, all years): rules and laws exist to keep everyone safe and make sure everyone is treated fairly; a law is a very important rule that everyone must follow; rules and laws apply to everyone, including adults; rules may differ from place to place", "https://www.thenational.academy/teachers/programmes/rule-of-law-primary-ks1/units/what-are-rules-and-laws/lessons/why-do-we-have-rules"),
    ctSrc("OAK-R3", OAKP + "Rule of law (Year 3): laws apply equally to all members of society; police enforce laws but do not make them; without rules people may get hurt or feel unsafe; the rule of law means that no one is above the law; laws are important rules made by the government that everyone must follow; a citizen is someone who belongs to a community and helps to look after it", "https://www.thenational.academy/teachers/programmes/rshe-pshe-primary-ks2/units/communities-what-does-it-mean-to-be-british/lessons/rule-of-law"),
    ctSrc("OAK-L8", OAKP + "What are laws? (Year 8 citizenship): laws are rules everyone must obey; in the UK laws are created by Parliament; the law is there to protect us and our rights; legal age is the age you can do something as defined by the law", "https://www.thenational.academy/teachers/programmes/citizenship-secondary-ks3/units/what-is-the-law-and-how-is-it-changed/lessons/what-are-laws"),
    ctSrc("OAK-MK", OAKP + "How are laws made? Criminal vs civil law (Year 8 citizenship): most laws in England are made by Parliament; a proposal for a new law is called a Bill and must pass through many stages before it can become a law; Parliament is made up of the House of Commons, the House of Lords and the monarch", "https://www.thenational.academy/teachers/programmes/citizenship-secondary-ks3/units/what-is-the-law-and-how-is-it-changed/lessons/how-are-laws-made-criminal-vs-civil-law"),
    ctSrc("OAK-MK4", OAKP + "How are laws made? (key stage 4 citizenship): a Bill is a proposed law under consideration by Parliament; an Act of Parliament is a law that has been passed by Parliament; both Houses must agree on a bill before it becomes a law; common misconception: the Prime Minister alone makes all the laws", "https://www.thenational.academy/teachers/programmes/citizenship-secondary-ks4-core/units/what-are-the-strengths-and-weaknesses-of-the-legal-system/lessons/how-are-laws-made"),
    ctSrc("PARL", "UK Parliament Learning, How laws are made: a proposal for a new law is known as a bill; if Parliament passes a bill it becomes an Act of Parliament, which makes it an enforceable law", "https://learning.parliament.uk/en/session-workshop/how-laws-are-made/"),
    ctSrc("OAK-CH", OAKP + "Can citizens change laws? (Year 8 citizenship): citizens can use methods to influence lawmakers; common misconception: citizens have no power to influence the law in the UK", "https://www.thenational.academy/teachers/programmes/citizenship-secondary-ks3/units/what-is-the-law-and-how-is-it-changed/lessons/can-citizens-change-laws"),
    ctSrc("OAK-CR", OAKP + "What rights are children entitled to? (Year 7 citizenship): rights are guaranteed by law; rights are universal and designed to provide everyone with a healthy, safe and happy life; the United Nations Convention on the Rights of the Child (UNCRC) outlines 54 specific rights for children; it can be summarised into four principles including non-discrimination and the best interests of the child; it is signed by 196 countries", "https://www.thenational.academy/teachers/lessons/what-rights-are-children-entitled-to"),
    ctSrc("OAK-CR2", OAKP + "What does a right to education really mean? (Year 7 citizenship): a child's right to education is protected by law under the UNCRC without discrimination; a quiz in this lesson lists 42 as the number of UNCRC articles", "https://www.thenational.academy/teachers/programmes/citizenship-secondary-ks3/units/what-rights-should-all-children-have/lessons/what-does-the-right-to-education-really-mean"),
    ctSrc("OAK-UK", OAKP + "How well are children's rights protected and supported in the UK? (Year 7 citizenship): laws like the Children's Act 1989 and international agreements like the UNCRC support and protect children's rights; organisations like the NSPCC work to protect children from harm", "https://www.thenational.academy/teachers/lessons/how-well-are-childrens-rights-protected-and-supported-in-the-uk"),
    ctSrc("OAK-LC11", OAKP + "What are local councils and what do they do? (key stage 4 citizenship): councils can make decisions on planning, local laws and public services", "https://www.thenational.academy/teachers/programmes/citizenship-secondary-ks4-core/units/where-does-power-reside-in-the-uk/lessons/what-are-local-councils-and-what-do-they-do"),
    ctSrc("OAK-ACT", OAKP + "What can we do as citizens to protect the rights of others? (Year 7 citizenship): advocacy skills like lobbying MPs, petitioning and campaigning can help ensure children's rights are protected", "https://www.thenational.academy/teachers/lessons/what-can-we-do-as-citizens-to-protect-the-rights-of-others")
  ];
  const T = "Rights: ";

  ctTopic("cit-rights", "citizen", "Rights, rules and laws", "Citizenship: Rights, rules and laws", SRC, [
    ctLv(1, "place", "rules-and-laws", [
      ctB("Rules and laws exist to keep everyone safe and to make sure everyone is treated fairly.", ctArt("Why laws", "law"), "Rules and laws exist to keep everyone safe and make sure everyone is treated fairly (Oak National Academy).", [["rule", "something that tells people what to do"]], ["Why do rules and laws exist?", "To keep everyone safe and fair", "To spoil fun", "Oak says safety and fairness."]),
      ctB("A law is a very important rule that everyone must follow. Rules may differ from place to place.", tpCards("Rule or law", [["Rule", "Differs by place"], ["Law", "Everyone follows"]], ["#2f5fd0", "#8a4a9e"]), "A law is a very important rule that everyone must follow (Oak National Academy).", [["law", "a very important rule everyone must follow"]]),
      ctB("Rules are not only for children. Rules and laws apply to everyone, including adults.", tpCards("Who follows", [["Rules", "Everyone"], ["Adults", "Included"]], ["#17856b", "#c8761f"]), "Rules and laws apply to everyone, including adults (Oak National Academy).", [["apply", "to be true for"]])
    ], ctSort("Rule or law?", "School rule, or law?", "A school rule", "A law", [["Walk in the corridors", "home", 0], ["Share equipment fairly", "home", 0], ["Put your hand up", "paper", 0], ["Wear a seatbelt", "ruler", 1], ["Do not steal", "ruler", 1], ["Do not litter in public", "ruler", 1]]), [
      ["Why do we have rules and laws?", "To keep everyone safe and treated fairly", "To stop all fun|fc", "To make life harder|fc", "Safe and fair.", "OAK-R1"],
      ["What is a law?", "A very important rule that everyone must follow", "A choice we can ignore|fc", "A kind of game|fc", "Important rule.", "OAK-R1"],
      ["Are rules only for children?", "No, they apply to adults too", "Yes, only children|oc", "Yes, only teachers|oc", "Everyone.", "OAK-R1"],
      ["Which is a law, not a school rule?", "Wear a seatbelt", "Walk in corridors|ms", "Share equipment|ms", "Seatbelt.", "OAK-R3"],
      ["Which can differ from place to place?", "Rules", "The meaning of the word law|fc", "The tides|fc", "Rules.", "OAK-R1"],
      ["What does apply mean here?", "To be true for", "To throw away|wg", "To freeze|wg", "True for.", "OAK-R1"]
    ]),
    ctLv(2, "observe", "who-makes-and-enforces", [
      ctB("In the UK, laws are created by Parliament.", ctArt("Parliament makes laws", "hall"), "In the UK, laws are created by Parliament (Oak National Academy).", [["Parliament", "the body that makes laws in the UK"]]),
      ctB("Police enforce laws but do not make them. Enforce means to make sure a law is followed.", tpCards("Two jobs", [["Parliament", "Makes laws"], ["Police", "Enforce laws"]], ["#2f5fd0", "#17856b"]), "Police enforce laws but do not make them (Oak National Academy).", [["enforce", "to make sure a law is followed"]], ["Who makes laws?", "Parliament", "The police", "Parliament makes them; police enforce."]),
      ctB("The rule of law means that no one is above the law. Leaders follow the same laws as everyone.", tpCards("No one above", [["Leaders", "Follow laws"], ["Everyone", "Follows laws"]], ["#8a4a9e", "#c8761f"]), "The rule of law means that no one is above the law (Oak National Academy).", [["rule of law", "everyone, including leaders, follows the same laws"]])
    ], ctExp("Makers and enforcers", "Parliament makes, police enforce.", [
      [T + "who does which job.", [["Laws in the UK are created by...", "Parliament", "the police|ps", "a river|ps", "Parliament."], ["Police do not make laws. They...", "enforce them", "write them|ps", "ignore them|ps", "Enforce."], ["Laws apply equally to all members of...", "society", "weather|wg", "clouds|wg", "Society."], ["The rule of law means no one is above...", "the law", "the sky|wg", "the sea|wg", "The law."]]],
      [T + "who follows the law.", [["Adults follow rules and...", "laws", "clouds|wg", "tides|wg", "Laws."], ["Leaders must follow the same...", "laws", "songs|wg", "sports|wg", "Laws."], ["A citizen helps to look after a...", "community", "volcano|wg", "river|wg", "Community."], ["Laws protect us and our...", "rights", "tides|wg", "maps|wg", "Rights."]]]
    ]), [
      ["Who creates laws in the UK?", "Parliament", "The police|ps", "A shop|ps", "Parliament.", "OAK-L8"],
      ["What do police do with laws?", "Enforce them", "Make them|ps", "Rewrite them|ps", "Enforce.", "OAK-R3"],
      ["What does the rule of law mean?", "No one is above the law", "Leaders are above the law|fc", "Only children follow laws|fc", "No one above.", "OAK-R3"],
      ["What does enforce mean?", "To make sure a law is followed", "To invent a law|wg", "To forget a law|wg", "Enforce.", "OAK-R3"],
      ["Do laws apply equally to all members of society?", "Yes", "No, only to some|oc", "Only on Mondays|oc", "Equally.", "OAK-R3"],
      ["What is a citizen?", "Someone who belongs to a community and helps look after it", "A kind of coin|wg", "A type of boat|wg", "Citizen.", "OAK-R3"]
    ]),
    ctLv(3, "infer", "why-we-need-rules", [
      ctB("Without rules people may get hurt or feel unsafe.", tpChain(["No rules", "People unsafe", "People hurt"]), "Without rules, people may get hurt or feel unsafe (Oak National Academy).", [["unsafe", "not protected from harm"]], ["What may happen without rules?", "People may get hurt", "Everyone feels safe", "Oak says people may be hurt."]),
      ctB("Rules also make things fair. Everyone knows what to expect.", tpCards("Fair", [["Rules", "Same for all"], ["Result", "Fair play"]], ["#17856b", "#2f5fd0"]), "Rules and laws exist to make sure everyone is treated fairly (Oak National Academy).", [["fair", "treating people equally"]]),
      ctB("Laws also protect our rights. Rights are things you are entitled to by law.", ctArt("Protect rights", "scales"), "The law is there to protect us and our rights (Oak National Academy).", [["right", "something you are entitled to by law"]])
    ], ctExp("Why rules matter", "Safe, fair, protected.", [
      [T + "safe and fair.", [["Without rules people may get...", "hurt", "painted|wg", "tall|wg", "Hurt."], ["Rules help us feel...", "safe", "stormy|wg", "tiny|wg", "Safe."], ["Rules are meant to be...", "fair", "silent|wg", "loud|wg", "Fair."], ["Everyone must be treated...", "fairly", "badly|fc", "rarely|fc", "Fairly."]]],
      [T + "protecting rights.", [["The law is there to protect our...", "rights", "maps|wg", "kites|wg", "Rights."], ["A right is something you are entitled to by...", "law", "chance|wg", "weather|wg", "Law."], ["Laws help keep the...", "peace", "ice|wg", "storm|wg", "Peace."], ["Rules and laws help people live...", "together", "alone|fc", "apart|fc", "Together."]]]
    ]), [
      ["What may happen without rules?", "People may get hurt or feel unsafe", "Everyone feels safe|fc", "Nothing at all|fc", "Hurt or unsafe.", "OAK-R3"],
      ["What do laws protect?", "Us and our rights", "Only coins|ms", "Only rocks|ms", "Rights.", "OAK-L8"],
      ["What is a right?", "Something you are entitled to by law", "A kind of game|wg", "A type of storm|wg", "Entitled.", "OAK-CR"],
      ["What does fair mean?", "Treating people equally", "Treating some better|wg", "Treating no one|wg", "Equally.", "OAK-R1"],
      ["Why do rules exist, according to Oak?", "To keep people safe and fair", "To spoil everyone's day|fc", "To count clouds|fc", "Safe and fair.", "OAK-R1"],
      ["What does unsafe mean?", "Not protected from harm", "Very cold|wg", "Very tall|wg", "Not protected.", "OAK-R3"]
    ]),
    ctLv(4, "evidence", "check-law-claims", [
      ctB("Claim: rules are only for children. Oak says they apply to everyone.", tpCards("Check", [["Claim", "Only children"], ["Oak says", "Everyone"]], ["#c8432f", "#17856b"]), "Rules and laws apply to everyone, including adults (Oak National Academy).", [["claim", "something said to be true"]]),
      ctB("Claim: the police make the laws. Oak lists this as a common misconception.", tpCards("Check", [["Claim", "Police make laws"], ["Oak says", "Police enforce"]], ["#c8432f", "#17856b"]), "A common misconception is that the police make the laws (Oak National Academy).", [["misconception", "an idea that sounds right but is wrong"]]),
      ctB("Claim: the Prime Minister alone makes all the laws. Oak says both Houses of Parliament must agree on a bill.", tpCards("Check", [["Claim", "One person"], ["Oak says", "Both Houses agree"]], ["#c8432f", "#17856b"]), "Both Houses must agree on a bill before it becomes a law (Oak National Academy).", [["bill", "a proposed law"]]),
      ctB("Claim: citizens have no power to influence the law. Oak lists this as a misconception.", tpCards("Check", [["Claim", "No power"], ["Oak says", "Citizens can influence"]], ["#c8432f", "#17856b"]), "A common misconception is that citizens have no power to influence the law in the UK (Oak National Academy).", [["influence", "to change what people decide"]])
    ], ctClm([
      [T + "Ana says only children follow rules.", "Is Ana right?", "No, rules apply to adults too", "Yes, only children|oc", "Yes, only babies|oc", "Everyone.", "OAK-R1"],
      [T + "Ben says the police make the laws.", "Is Ben right?", "No, police enforce laws but do not make them", "Yes, police write the laws|oc", "Yes, police vote on them|oc", "Police enforce.", "OAK-R3"],
      [T + "Cleo says one person alone makes every law.", "Is Cleo right?", "No, Parliament passes laws and both Houses agree", "Yes, one person decides|oc", "Yes, a judge decides|oc", "Both Houses.", "OAK-MK4"]
    ]), [
      ["Do adults follow rules and laws as well as children?", "Yes, they apply to everyone", "No, only children follow them|oc", "No, only students follow them|oc", "Everyone.", "OAK-R1"],
      ["Do police make laws?", "No, they enforce them", "Yes, always|oc", "Yes, on Sundays|oc", "Enforce.", "OAK-R3"],
      ["Does the Prime Minister alone make all the laws?", "No, Parliament passes laws", "Yes, alone|oc", "Yes, at a desk|oc", "Not alone.", "OAK-MK4"],
      ["Can citizens influence the law in the UK?", "Yes", "No, never|oc", "Only once a century|oc", "They can.", "OAK-CH"],
      ["What is a misconception?", "An idea that sounds right but is wrong", "A true fact|wg", "A map|wg", "Wrong idea.", "OAK-R3"],
      ["What does influence mean?", "To change what people decide", "To freeze water|wg", "To paint a wall|wg", "Change decisions.", "OAK-CH"]
    ]),
    ctLv(5, "explain", "how-a-bill-becomes-law", [
      ctB("A proposal for a new law is called a bill.", tpCards("A bill", [["Bill", "A proposed law"], ["Where", "Parliament"]], ["#2f5fd0", "#8a4a9e"]), "A proposal for a new law is called a Bill (Oak National Academy).", [["bill", "a proposed law"]]),
      ctB("A bill must pass through many stages. Parliament has two Houses, the Commons and the Lords. Both must agree.", tpChain(["Bill proposed", "Commons and Lords", "Both agree"]), "Both Houses must agree on a bill before it becomes a law (Oak National Academy).", [["House", "one of the two parts of Parliament that debate bills"]]),
      ctB("When Parliament passes a bill it becomes an Act of Parliament. An Act is an enforceable law.", tpChain(["Bill passes", "Act of Parliament", "Enforceable law"]), "If Parliament passes a bill it becomes an Act of Parliament, which makes it an enforceable law (UK Parliament).", [["Act", "a law that Parliament has passed"]], ["What does a passed bill become?", "An Act of Parliament", "A kind of rock", "A bill becomes an Act."]),
      ctB("Parliament is made up of the House of Commons, the House of Lords and the monarch.", tpCards("Parliament", [["Commons", "House"], ["Lords", "House"]], ["#2f5fd0", "#17856b"]), "Parliament is made up of the House of Commons, the House of Lords and the monarch (Oak National Academy).", [["monarch", "a king or queen"]])
    ], ctExp("A bill becomes law", "Bill, stages, both Houses, Act.", [
      [T + "from idea to law.", [["A proposed law is called a...", "bill", "boat|wg", "bell|wg", "Bill."], ["A bill passes through many...", "stages", "rivers|wg", "tunnels|wg", "Stages."], ["Both Houses must...", "agree", "sleep|wg", "melt|wg", "Agree."], ["Then it becomes an...", "Act", "echo|wg", "ant|wg", "Act."]]],
      [T + "the parts of Parliament.", [["One part is the House of...", "Commons", "Clouds|wg", "Colours|wg", "Commons."], ["Another is the House of...", "Lords", "Lakes|wg", "Lamps|wg", "Lords."], ["The third part is the...", "monarch", "mountain|wg", "market|wg", "Monarch."], ["An Act is an enforceable...", "law", "lake|wg", "lamp|wg", "Law."]]]
    ]), [
      ["What is a bill?", "A proposed law", "A passed law|wg", "A kind of bird|wg", "Proposed.", "OAK-MK"],
      ["What must both Houses do?", "Agree on a bill", "Ignore it|fc", "Burn it|fc", "Agree.", "OAK-MK4"],
      ["What is an Act of Parliament?", "A law that Parliament has passed", "A play in a theatre|wg", "A kind of vote count|wg", "Passed law.", "PARL"],
      ["Which three parts make up Parliament?", "Commons, Lords and the monarch", "Police, courts and shops|wg", "Rivers, hills and seas|wg", "Three parts.", "OAK-MK"],
      ["What does enforceable mean?", "It can be made to be followed", "It cannot be followed|wg", "It is a kind of song|wg", "Enforceable.", "PARL"],
      ["What is a monarch?", "A king or queen", "A type of coin|wg", "A kind of tree|wg", "King or queen.", "OAK-MK"]
    ]),
    ctLv(6, "compare", "laws-and-rights", [
      ctB("Laws tell us what we must do or must not do. Rights tell us what we are entitled to.", tpCards("Two ideas", [["Law", "We must obey"], ["Right", "We are entitled to"]], ["#2f5fd0", "#17856b"]), "Laws are rules everyone must obey; rights are guaranteed by law (Oak National Academy).", [["entitled", "having a right to something"]]),
      ctB("Rights are guaranteed by law. They are universal, to give everyone a healthy, safe and happy life.", ctArt("Rights", "scales"), "Rights are universal, designed to provide everyone with a healthy, safe and happy life, regardless of background (Oak National Academy).", [["universal", "for everyone"]], ["Who are rights for?", "Everyone", "Only some people", "Rights are universal."]),
      ctB("The right to education and the right to be heard are examples of children's rights.", tpCards("Children's rights", [["Education", "A right"], ["Being heard", "A right"]], ["#8a4a9e", "#c8761f"]), "A child's right to education is protected by law under the UNCRC without discrimination (Oak National Academy).", [["discrimination", "treating people unfairly because of who they are"]])
    ], ctSort("Law or right?", "Must obey, or entitled to?", "Law (we obey)", "Right (we are entitled to)", [["Wear a seatbelt", "ruler", 0], ["Do not steal", "ruler", 0], ["Do not litter in public", "ruler", 0], ["The right to education", "paper", 1], ["The right to be heard", "paper", 1], ["The right to a name", "paper", 1]]), [
      ["What is a right?", "Something you are entitled to by law", "A kind of coin|wg", "A kind of hat|wg", "Entitled.", "OAK-CR"],
      ["Who are rights for?", "Everyone", "Only some people|oc", "Only adults|oc", "Universal.", "OAK-CR"],
      ["Which is a children's right?", "Education", "Skipping all school|ms", "Nothing at all|ms", "Education.", "OAK-CR2"],
      ["Which is a law, not a right?", "Do not steal", "The right to education|ms", "The right to be heard|ms", "A law.", "OAK-R3"],
      ["What does universal mean?", "For everyone", "For no one|wg", "For one town|wg", "Everyone.", "OAK-CR"],
      ["What does entitled mean?", "Having a right to something", "Being very tall|wg", "Being very quiet|wg", "Right to.", "OAK-CR"]
    ]),
    ctLv(7, "calculate", "rights-sums", [
      ctB("The UNCRC outlines 54 specific rights for children. Practice: split them into groups of 9 to study.", tpChain(["54 rights", "groups of 9", "How many groups?"]), "The UNCRC outlines 54 specific rights for children (Oak National Academy).", [["divide", "to split into equal groups"]]),
      ctB("The UNCRC is signed by 196 countries. Practice: if 100 are on one list, how many are left?", tpCards("Countries", [["Signed", "196"], ["On list", "100"]], ["#2f5fd0", "#c8761f"]), "The UNCRC is signed by 196 countries (Oak National Academy).", [["signed", "agreed to formally"]]),
      ctB("The rights can be summed up as four principles. Practice: 54 rights, shared evenly between 6 children, gives how many each?", tpChain(["54", "shared by 6", "Each gets?"]), "The UNCRC can be summarised into four principles (Oak National Academy).", [["principle", "a basic idea or rule"]])
    ], ctPrd("Rights sums", [
      ["Practice: 54 rights in groups of 9. How many groups?", tpChain(["54 divided by 9", "= ?"]), tpChain(["54 divided by 9", "= 6"]), "How many groups?", "6", "45", "9", "9 times 6 is 54."],
      ["Practice: 196 countries signed. 100 are on a list. How many are not?", tpChain(["196 minus 100", "= ?"]), tpChain(["196 minus 100", "= 96"]), "How many are not on the list?", "96", "296", "100", "196 minus 100 is 96."],
      ["Practice: 54 rights shared by 6 children. How many each?", tpChain(["54 divided by 6", "= ?"]), tpChain(["54 divided by 6", "= 9"]), "How many each?", "9", "48", "6", "6 times 9 is 54."]
    ]), [
      ["54 rights in groups of 9 makes how many groups?", "6", "45|cs", "63|cs", "54 divided by 9.", "OAK-CR"],
      ["196 minus 100 is?", "96", "296|cs", "100|cs", "196 minus 100.", "OAK-CR"],
      ["54 rights shared by 6 children is how many each?", "9", "48|cs", "60|cs", "54 divided by 6.", "OAK-CR"],
      ["How many countries signed the UNCRC, according to Oak's Year 7 lesson?", "196", "19|ns", "1,960|ns", "196.", "OAK-CR"],
      ["How many principles can the UNCRC be summed up in?", "Four", "Forty|ns", "One hundred|ns", "Four.", "OAK-CR"],
      ["What does principle mean?", "A basic idea or rule", "A type of coin|wg", "A kind of hat|wg", "Basic idea.", "OAK-CR"]
    ]),
    ctLv(8, "interpret", "who-does-what", [
      ctB("Clue: someone suggests a new law. A proposed law is a bill, and Parliament debates it.", tpCards("Clue", [["Clue", "A new law is suggested"], ["Who", "Parliament"]], ["#c8761f", "#17856b"]), "A proposal for a new law is called a Bill; most laws in England are made by Parliament (Oak National Academy).", [["clue", "a sign that helps you work something out"]]),
      ctB("Clue: someone breaks a law. Police enforce laws.", tpCards("Clue", [["Clue", "A law is broken"], ["Who", "Police"]], ["#c8761f", "#17856b"]), "Police enforce laws but do not make them (Oak National Academy).", [["enforce", "to make sure a law is followed"]]),
      ctB("Clue: a child cannot go to school. The right to education is protected by law under the UNCRC.", tpCards("Clue", [["Clue", "No school"], ["Right", "Education"]], ["#c8761f", "#17856b"]), "A child's right to education is protected by law under the UNCRC (Oak National Academy).", [["protected", "kept safe"]])
    ], ctPrd("Who does what?", [
      ["Someone proposes a new law. Who debates and passes it?", tpCards("Clue", [["Clue", "New law"], ["Need", "A vote"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Who", "Parliament"], ["Job", "Makes laws"]], ["#17856b", "#2f5fd0"]), "Who makes laws?", "Parliament", "The police", "A shop", "Parliament makes laws."],
      ["Someone breaks a law. Who enforces the law?", tpCards("Clue", [["Clue", "Law broken"], ["Need", "Enforcing"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Who", "Police"], ["Job", "Enforce laws"]], ["#17856b", "#2f5fd0"]), "Who enforces laws?", "Police", "The sea", "A bakery", "Police enforce."],
      ["A child is denied school. Which right is affected?", tpCards("Clue", [["Clue", "Denied school"], ["Which", "A right"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Right", "Education"], ["Where", "UNCRC"]], ["#17856b", "#2f5fd0"]), "Which right is affected?", "The right to education", "The right to fly", "The right to dive", "Education is a right."]
    ]), [
      ["Who makes laws?", "Parliament", "Police|ps", "Shopkeepers|ps", "Parliament.", "OAK-L8"],
      ["Who enforces laws?", "Police", "Parliament only|ps", "Birds|ps", "Police.", "OAK-R3"],
      ["Which right matters if a child cannot go to school?", "The right to education", "The right to fly|ms", "The right to dive|ms", "Education.", "OAK-CR2"],
      ["What is the UNCRC?", "An international agreement on children's rights", "A kind of storm|wg", "A sports club|wg", "Rights agreement.", "OAK-CR"],
      ["What does protected mean?", "Kept safe", "Made smaller|wg", "Made colder|wg", "Kept safe.", "OAK-CR2"],
      ["What is a clue?", "A sign that helps you work something out", "A type of coin|wg", "A kind of wall|wg", "Clue.", "OAK-R3"]
    ]),
    ctLv(9, "distinguish", "why-rights-sources-differ", [
      ctB("Oak's Year 7 lesson says the UNCRC outlines 54 specific rights. One quiz in another Oak lesson lists 42 as the number of articles. The app uses 54, the key learning point, and flags the difference.", tpCards("Two numbers", [["Lesson", "54"], ["Quiz", "42"]], ["#2f5fd0", "#c8432f"]), "Oak's Year 7 lesson says the UNCRC outlines 54 specific rights; a quiz in another Oak lesson lists 42 articles (Oak National Academy).", [["article", "a numbered part of a legal document"]]),
      ctB("The Prime Minister alone does not make laws, says Oak. The UK Parliament site says Parliament passes bills into Acts. Two sources agree, though they use different words.", tpCards("Agree", [["Oak", "Both Houses agree"], ["Parliament", "Bill becomes Act"]], ["#17856b", "#2f5fd0"]), "If Parliament passes a bill it becomes an Act of Parliament (UK Parliament).", [["source", "where information comes from"]]),
      ctB("When numbers differ between sources, say so and check the original document. Do not pick the one you like.", tpChain(["Spot the gap", "Check the source", "Say what is unclear"]), "The UNCRC is signed by 196 countries (Oak National Academy).", [["original", "the first or main version"]])
    ], ctClm([
      [T + "Dev says 54 is certainly the only right number of UNCRC articles.", "Is Dev right?", "No, Oak's sources differ, so it needs checking", "Yes, 54 is always right|oc", "Yes, 42 is always right|oc", "Sources differ.", "OAK-CR2"],
      [T + "Eve says Oak and the UK Parliament site disagree about who passes laws.", "Is Eve right?", "No, both say Parliament passes bills into laws", "Yes, they disagree fully|oc", "Yes, Oak is wrong|oc", "They agree.", "PARL"],
      [T + "Fay says it is best to say what is unclear.", "Is Fay right?", "Yes, say what is unclear", "No, hide differences|fc", "No, choose at random|fc", "Say what is unclear.", "OAK-CR"]
    ]), [
      ["What number of UNCRC rights does Oak's Year 7 lesson give?", "54", "42|ns", "5|ns", "54.", "OAK-CR"],
      ["What number does a quiz in another Oak lesson list?", "42", "54|ns", "7|ns", "42.", "OAK-CR2"],
      ["What should you do when numbers differ?", "Say so and check the original", "Pick the one you like|fc", "Ignore both|fc", "Check.", "OAK-CR2"],
      ["Do Oak and the UK Parliament site agree that Parliament passes laws?", "Yes", "No, they disagree|fc", "Only on Fridays|fc", "Agree.", "PARL"],
      ["What is an article of the UNCRC?", "A numbered part of the document", "A kind of newspaper|wg", "A type of coin|wg", "Numbered part.", "OAK-CR2"],
      ["What does original mean here?", "The first or main version", "The newest copy|wg", "The shortest copy|wg", "First version.", "OAK-CR2"]
    ]),
    ctLv(10, "imagine", "speaking-up-for-rights", [
      ctB("Imagine children in another place cannot go to school. Citizens can speak up for others' rights.", tpCards("Speak up", [["Problem", "Rights at risk"], ["Citizens", "Can act"]], ["#c8432f", "#17856b"]), "Advocacy skills like lobbying MPs, petitioning and campaigning can help ensure children's rights are protected (Oak National Academy).", [["advocacy", "speaking up for a cause"]]),
      ctB("Three ways: lobbying MPs, petitioning and campaigning.", tpChain(["Lobby MPs", "Petition", "Campaign"]), "Advocacy skills like lobbying MPs, petitioning and campaigning can help ensure children's rights are protected (Oak National Academy).", [["petition", "a request signed by many people"]], ["Which is a way to speak up?", "Petitioning", "Staying silent only", "Petitioning is one way."]),
      ctB("In the UK, laws like the Children's Act 1989 and organisations like the NSPCC support children's rights.", tpCards("Support", [["Law", "Children's Act 1989"], ["Charity", "NSPCC"]], ["#2f5fd0", "#8a4a9e"]), "Laws like the Children's Act 1989 and international agreements like the UNCRC support and protect children's rights (Oak National Academy).", [["charity", "an organisation that helps people or causes"]])
    ], ctExp("Speaking up", "Lobby, petition, campaign.", [
      [T + "ways to act.", [["Asking an MP to help is called...", "lobbying", "baking|wg", "sailing|wg", "Lobbying."], ["A signed request is a...", "petition", "pillow|wg", "pebble|wg", "Petition."], ["A planned effort to win support is a...", "campaign", "cabbage|wg", "candle|wg", "Campaign."], ["These skills are called...", "advocacy", "weather|wg", "gravity|wg", "Advocacy."]]],
      [T + "support in the UK.", [["One UK law is the Children's...", "Act", "Atlas|wg", "Arch|wg", "Act."], ["An international agreement is the...", "UNCRC", "weather|wg", "volcano|wg", "UNCRC."], ["A charity protecting children is the...", "NSPCC", "moon|wg", "river|wg", "NSPCC."], ["It works to protect children from...", "harm", "toys|fc", "cake|fc", "Harm."]]]
    ]), [
      ["What is a petition?", "A request signed by many people", "A kind of coin|wg", "A kind of boat|wg", "Petition.", "OAK-ACT"],
      ["What is lobbying?", "Asking MPs to act on something", "Baking bread|wg", "Climbing hills|wg", "Lobbying.", "OAK-ACT"],
      ["Which charity works to protect children from harm?", "The NSPCC", "A bakery|ms", "A zoo|ms", "NSPCC.", "OAK-UK"],
      ["Which law supports children's rights in the UK?", "The Children's Act 1989", "A weather chart|ms", "A recipe book|ms", "Children's Act.", "OAK-UK"],
      ["What is advocacy?", "Speaking up for a cause", "Being silent|wg", "Painting a fence|wg", "Speaking up.", "OAK-ACT"],
      ["What is a charity?", "An organisation that helps people or causes", "A kind of shop|wg", "A type of bird|wg", "Charity.", "OAK-UK"]
    ]),
    ctLv(11, "connect", "rights-joined-up", [
      ctB("Laws connect to local councils. Councils can decide on local laws as well as planning and public services.", ctArt("Local laws", "hall"), "Local councils have the power to make decisions on planning, local laws and public services (Oak National Academy).", [["local", "in one area"]]),
      ctB("Laws connect to fairness. Rules and laws exist to make sure everyone is treated fairly.", ctArt("Fair", "scales"), "Rules and laws exist to make sure everyone is treated fairly (Oak National Academy).", [["fair", "treating people equally"]]),
      ctB("Laws connect to rights. Rights are guaranteed by law and are universal.", ctArt("Rights", "scales"), "Rights are guaranteed by law (Oak National Academy).", [["guaranteed", "promised and protected"]]),
      ctB("Laws connect to citizens. A citizen helps to look after a community.", tpChain(["Citizen", "Follows laws", "Looks after community"]), "A citizen is someone who belongs to a community and helps to look after it (Oak National Academy).", [["community", "a group of people living in a place"]])
    ], ctExp("Joining rights up", "Councils, trade, citizens.", [
      [T + "councils and fairness.", [["Councils can decide on local...", "laws", "clouds|wg", "tides|wg", "Local laws."], ["Rules and laws make sure everyone is treated...", "fairly", "slowly|wg", "loudly|wg", "Fairly."], ["Rights are guaranteed by...", "law", "luck|wg", "lakes|wg", "Law."], ["Rights are...", "universal", "unusual|wg", "unkind|fc", "Universal."]]],
      [T + "citizens and community.", [["A citizen helps look after a...", "community", "volcano|wg", "waterfall|wg", "Community."], ["Citizens follow...", "laws", "clouds|wg", "tides|wg", "Laws."], ["They can speak up through...", "campaigns", "cakes|wg", "carpets|wg", "Campaigns."], ["The aim is a fair and safe...", "society", "weather|wg", "season|wg", "Society."]]]
    ]), [
      ["What can councils decide on, according to Oak?", "Planning, local laws and public services", "Only the weather|fc", "Only the tides|fc", "Local decisions.", "OAK-LC11"],
      ["What are rights guaranteed by?", "Law", "Luck|fc", "Weather|fc", "By law.", "OAK-CR"],
      ["What is a citizen?", "Someone who belongs to a community and helps look after it", "A kind of shop|wg", "A type of hill|wg", "Citizen.", "OAK-R3"],
      ["What does guaranteed mean?", "Promised and protected", "Taken away|wg", "Very hot|wg", "Promised.", "OAK-CR"],
      ["What is a community?", "A group of people living in a place", "A kind of rock|wg", "A type of storm|wg", "Group of people.", "OAK-R3"],
      ["What do laws help create?", "A fair and safe society", "A silent society|fc", "A storm|fc", "Fair and safe.", "OAK-R1"]
    ]),
    ctLv(12, "synthesise", "fixed-agreed-varies-rights", [
      ctB("Some facts are fixed meanings. A law is a very important rule everyone must follow. A right is something you are entitled to by law.", tpCards("Fixed", [["Law", "Everyone must follow"], ["Right", "Entitled by law"]], ["#17856b", "#2f5fd0"]), "A law is a very important rule that everyone must follow (Oak National Academy).", [["fixed", "not changing"]]),
      ctB("Some facts are agreed across sources. Parliament makes laws and police enforce them.", tpCards("Agreed", [["Parliament", "Makes laws"], ["Police", "Enforce laws"]], ["#2f5fd0", "#c8761f"]), "In the UK, laws are created by Parliament (Oak National Academy).", [["agreed", "said the same by many"]]),
      ctB("Some facts vary. Rules differ from place to place, and sources can give different counts of the UNCRC articles.", tpCards("Varies", [["Rules", "Differ by place"], ["Counts", "Sources differ"]], ["#c8432f", "#8a4a9e"]), "Rules may differ from place to place (Oak National Academy).", [["varies", "is not always the same"]])
    ], ctSort("Fixed, agreed or varies?", "Which kind of fact is it?", "Fixed or agreed", "Varies", [["A law is a very important rule", "paper", 0], ["Parliament makes laws", "paper", 0], ["Police enforce laws", "paper", 0], ["School rules in different places", "pen", 1], ["The count of UNCRC articles in sources", "ruler", 1], ["What a local rule says", "pen", 1]]), [
      ["Which is a fixed meaning?", "A right is something you are entitled to by law", "All rules are the same everywhere|fc", "All sources give 54|fc", "Fixed.", "OAK-CR"],
      ["Which varies between sources?", "The number of UNCRC articles given", "Who makes laws in the UK|fc", "What a right is|fc", "Varies.", "OAK-CR2"],
      ["Which is agreed?", "Parliament makes laws", "Police make laws|fc", "Councils make all laws|fc", "Agreed.", "OAK-L8"],
      ["Why might two Oak pages give different counts?", "They may use different wording and details", "The sea changed them|fc", "Rocks moved them|fc", "Different wording.", "OAK-CR2"],
      ["What does varies mean?", "Is not always the same", "Stays exactly the same|wg", "Is very heavy|wg", "Not always the same.", "OAK-R1"],
      ["What does agreed mean?", "Said the same by many", "Said by no one|wg", "Hidden from view|wg", "Same by many.", "OAK-R1"]
    ])
  ]);
})();
