// Extra Social Studies X4: Local government and how decisions are made. 12 levels.

(function () {
  const OAKP = "Oak National Academy, ";
  const SRC = [
    ctSrc("OAK-LC7", OAKP + "What do local councils do? (Year 7 citizenship): local councils provide and manage essential community services including education, health and waste management; local government works in a tier system that differs around the country; it is funded by grants from central government, council taxes, business rates and local service fees; councils have a limited income so make difficult spending decisions", "https://www.thenational.academy/teachers/programmes/citizenship-secondary-ks3/units/how-does-local-democracy-work/lessons/what-do-local-councils-do"),
    ctSrc("OAK-LC11", OAKP + "What are local councils and what do they do? (key stage 4 citizenship): services include education, healthcare, transport, housing and waste management; budgets come from government funding, council tax and business rates; councils can decide on planning, local laws and public services; a council officer is someone with specialist knowledge who supports councillors; not all councils are run in the same way", "https://www.thenational.academy/teachers/programmes/citizenship-secondary-ks4-core/units/where-does-power-reside-in-the-uk/lessons/what-are-local-councils-and-what-do-they-do"),
    ctSrc("OAK-STR", OAKP + "How is local government structured? (key stage 4 citizenship): local government is structured into single and two tiers; single tiers include unitary authorities, London boroughs and metropolitan borough councils; two tiers are county and district councils; central government makes national laws and local government manages local services", "https://www.thenational.academy/teachers/programmes/citizenship-secondary-ks4-core/units/where-does-power-reside-in-the-uk/lessons/how-is-local-government-structured"),
    ctSrc("OAK-CLLR", OAKP + "What is the role of the local councillor? (Year 7 citizenship): MPs represent local areas on a national level; councillors represent residents at a local level; councillors do not get a say in making laws like MPs do; MPs and local councillors are different but both are elected; business rates are a tax paid by shops, offices and pubs to the local council; motorway maintenance is not a council service; an officer is an unelected expert who advises councillors", "https://www.thenational.academy/teachers/lessons/what-is-the-role-of-the-local-councillor"),
    ctSrc("OAK-ELEC", OAKP + "How do local elections work? (Year 7 citizenship): a political party is an organised group of people who share similar beliefs and goals about how society should be run; a local election is a formal process for voters to choose people to represent their views on the council; candidates run campaigns to tell residents their ideas", "https://www.thenational.academy/teachers/lessons/how-do-local-elections-work"),
    ctSrc("OAK-ENG", OAKP + "How can we engage in local democracy? (Year 9 citizenship): local democracy is the participation of citizens in decision-making at community level; young people can take part through consultations, campaigning and meetings with councillors; youth councils are led by young people; local democracy happens all the time and you do not need to wait for elections", "https://www.thenational.academy/teachers/lessons/how-can-we-engage-in-local-democracy"),
    ctSrc("OAK-ROLE", OAKP + "The role of local democracy (key stage 3 citizenship recap): local councillors are accountable to the electorate, who are the voters", "https://www.thenational.academy/teachers/lessons/the-role-of-local-democracy-cgu30d"),
    ctSrc("OAK-BUD", OAKP + "How do you plan and manage a budget? (Year 6 financial education): a budget is the money that is available and a plan of how it will be spent over a period of time; a deficit is the gap between the money you have and the money you need", "https://www.thenational.academy/teachers/programmes/financial-education-primary-ks2/units/budgets-and-ethical-spending/lessons/how-do-you-plan-and-manage-a-budget")
  ];
  const T = "Council: ";

  ctTopic("cit-council", "citizen", "Local government and decisions", "Citizenship: Local government", SRC, [
    ctLv(1, "place", "local-or-national", [
      ctB("A local council looks after services in your area. Central government and Parliament look after the whole country.", ctArt("Local council", "hall"), "Local councils provide and manage essential community services (Oak National Academy).", [["council", "a group that runs local services"]]),
      ctB("Central government makes national laws. Local government manages local services.", tpCards("Two levels", [["Central", "National laws"], ["Local", "Local services"]], ["#2f5fd0", "#17856b"]), "Central government makes national laws, local government manages local services (Oak National Academy).", [["local", "in one area"]], ["Which one manages local services?", "Local government", "Central government", "Oak says local government manages local services."]),
      ctB("Not every job belongs to a council. National security and the military are not council services.", tpCards("Not a council job", [["Council", "Parks, bins"], ["Not council", "Military"]], ["#17856b", "#c8432f"]), "Local councils do not provide national security and military services (Oak National Academy).", [["national", "for the whole country"]])
    ], ctSort("Council or not?", "Local job, or national?", "Local council", "Not a council job", [["Looking after parks", "home", 0], ["Collecting rubbish", "home", 0], ["Running libraries", "paper", 0], ["Making national laws", "pen", 1], ["Running the military", "block", 1], ["Motorway maintenance", "ruler", 1]]), [
      ["Which level of government manages local services?", "Local government", "Central government only|fc", "Nobody|fc", "Local government.", "OAK-STR"],
      ["Who makes national laws?", "Central government and Parliament", "A local park|wg", "A shop|wg", "National laws.", "OAK-STR"],
      ["Which is a local council job?", "Waste management", "Running the military|ms", "Making national laws|ms", "Waste management.", "OAK-LC7"],
      ["Which is not a council service?", "Motorway maintenance", "Rubbish collection|ms", "Looking after parks|ms", "Not a council service.", "OAK-CLLR"],
      ["How many levels of government appear in this lesson?", "Two", "Nine|ns", "Fifty|ns", "Local and central.", "OAK-STR"],
      ["What does national mean?", "For the whole country", "In one street|wg", "In one room|wg", "Whole country.", "OAK-STR"]
    ]),
    ctLv(2, "observe", "what-councils-provide", [
      ctB("Councils provide and manage education, health and waste management.", tpCards("Services", [["Learning", "Education"], ["Care", "Health, waste"]], ["#2f5fd0", "#17856b"]), "Councils provide essential community services, including education, health and waste management (Oak National Academy).", [["service", "something that helps people"]]),
      ctB("Oak also lists transport and housing, and leisure services like sports centres, youth centres and parks.", tpCards("More services", [["Moving", "Transport"], ["Living", "Housing"]], ["#c8761f", "#8a4a9e"]), "Services include education, healthcare, transport, housing and waste management (Oak National Academy).", [["housing", "places for people to live"]], ["Which is a leisure service?", "A park", "A tank", "Parks are leisure services in Oak's lesson."]),
      ctB("Councils can decide on planning, local laws and public services.", tpChain(["Council", "Plans and decides", "Public services"]), "Local councils can make decisions on planning, local laws and public services (Oak National Academy).", [["planning", "deciding how land and buildings are used"]])
    ], ctExp("What councils do", "Education, waste, parks.", [
      [T + "services for a town.", [["Councils manage waste...", "management", "painting|wg", "weather|wg", "Waste management."], ["They provide education and...", "health", "volcanoes|wg", "flags|wg", "Health."], ["Sports centres are a leisure...", "service", "mountain|wg", "island|wg", "Service."], ["Parks are looked after by the...", "council", "navy|wg", "comet|wg", "Council."]]],
      [T + "decisions a council can make.", [["A council can decide on...", "planning", "weather|wg", "gravity|wg", "Planning."], ["It can also decide on public...", "services", "storms|wg", "rivers|wg", "Services."], ["Housing means places to...", "live", "fly|wg", "float|wg", "Live."], ["Transport helps people to...", "travel", "melt|wg", "hide|wg", "Travel."]]]
    ]), [
      ["Which service do councils manage?", "Waste", "Armies|ms", "Volcanoes|ms", "Waste.", "OAK-LC7"],
      ["Which is a leisure service?", "A sports centre", "A tank|ms", "A volcano|ms", "Leisure.", "OAK-LC7"],
      ["What can a council decide on?", "Planning", "The weather|fc", "The tides|fc", "Planning.", "OAK-LC11"],
      ["Which service does Oak list for local councils?", "Housing", "Space travel|ms", "Fighter jets|ms", "Housing.", "OAK-LC11"],
      ["What does planning mean here?", "Deciding how land and buildings are used", "Writing a story|wg", "Painting a wall|wg", "Planning.", "OAK-LC11"],
      ["What is a service?", "Something that helps people", "A kind of rock|wg", "A type of cloud|wg", "Helps people.", "OAK-LC7"]
    ]),
    ctLv(3, "infer", "how-councils-are-paid", [
      ctB("Councils need money to run services. Oak lists four sources: grants from central government, council taxes, business rates and local service fees.", tpCards("Four sources", [["1", "Grants"], ["2", "Council taxes"]], ["#c8761f", "#2f5fd0"]), "Local government is funded by grants from central government, council taxes, business rates and local service fees (Oak National Academy).", [["grant", "money given for a purpose"]], ["How many funding sources does the Year 7 lesson list?", "Four", "One", "The Year 7 lesson lists four."]),
      ctB("Business rates are a tax paid by shops, offices and pubs to the local council.", ctArt("Business rates", "coins"), "Business rates are a tax paid by shops, offices and pubs to the local council (Oak National Academy).", [["tax", "money paid to government or a council"]]),
      ctB("Fees pay for some services, such as parking in council car parks.", tpChain(["Use a service", "Pay a fee", "Council income"]), "Local government is funded by local service fees such as parking in council car parks (Oak National Academy).", [["fee", "a payment for using a service"]])
    ], ctExp("Paying for services", "Grants, taxes, rates, fees.", [
      [T + "where the money comes from.", [["Central government gives the council...", "grants", "maps|wg", "stones|wg", "Grants."], ["Residents pay council...", "tax", "songs|wg", "kites|wg", "Council tax."], ["Shops, offices and pubs pay business...", "rates", "cakes|wg", "flags|wg", "Business rates."], ["Parking in a council car park costs a...", "fee", "story|wg", "tune|wg", "Fee."]]],
      [T + "why money is limited.", [["A council has a limited...", "income", "shadow|wg", "mountain|wg", "Income."], ["So it must make difficult spending...", "decisions", "pictures|wg", "clouds|wg", "Decisions."], ["Not all services can have unlimited...", "money", "rain|wg", "sand|wg", "Money."], ["Choices happen because income is...", "limited", "endless|fc", "huge|fc", "Limited."]]]
    ]), [
      ["How many sources of funding does Oak's Year 7 lesson list?", "Four", "One|ns", "Nine|ns", "Four.", "OAK-LC7"],
      ["Who pays business rates?", "Shops, offices and pubs", "Only children|ps", "Only farmers|ps", "Shops, offices and pubs.", "OAK-CLLR"],
      ["What is a grant?", "Money given for a purpose", "A kind of rock|wg", "A type of tree|wg", "Grant.", "OAK-LC7"],
      ["Why do councils make difficult spending decisions?", "Their income is limited", "They have unlimited money|fc", "They never spend|fc", "Limited income.", "OAK-LC7"],
      ["Which is an example of a local service fee?", "Parking in a council car park", "A coin in a well|ms", "A birthday gift|ms", "Parking fee.", "OAK-LC7"],
      ["What is a tax?", "Money paid to government or a council", "Money found on the ground|wg", "A kind of fruit|wg", "Money paid.", "OAK-LC7"]
    ]),
    ctLv(4, "evidence", "check-council-claims", [
      ctB("Claim: councils make all the country's laws. Oak says central government makes national laws.", tpCards("Check", [["Claim", "Councils make laws"], ["Oak says", "Parliament does"]], ["#c8432f", "#17856b"]), "Central government makes national laws, local government manages local services (Oak National Academy).", [["claim", "something said to be true"]]),
      ctB("Claim: every council works the same way. Oak says local councils do not all run in the same way.", tpCards("Check", [["Claim", "All the same"], ["Oak says", "Different tiers"]], ["#c8432f", "#17856b"]), "Local governments do not all run in the same way; there are different types of council (Oak National Academy).", [["tier", "a level of local government"]]),
      ctB("Claim: councils can spend as much as they like. Oak says their income is limited.", tpCards("Check", [["Claim", "No limit"], ["Oak says", "Limited income"]], ["#c8432f", "#17856b"]), "Councils only have a certain amount of income, so they make difficult spending decisions (Oak National Academy).", [["limit", "the most there can be"]])
    ], ctClm([
      [T + "Maya says councils make all the national laws.", "Is Maya right?", "No, central government makes national laws", "Yes, every council does|oc", "Yes, in secret|oc", "Parliament makes national laws.", "OAK-STR"],
      [T + "Omar says all councils are run in exactly the same way.", "Is Omar right?", "No, councils are not all run the same way", "Yes, all are identical|oc", "Yes, all have one tier|oc", "Different types exist.", "OAK-LC11"],
      [T + "Lina says a council has unlimited money.", "Is Lina right?", "No, its income is limited", "Yes, it can spend freely|oc", "Yes, grants never end|oc", "Limited income.", "OAK-LC7"]
    ]), [
      ["Who makes national laws?", "Central government and Parliament", "Every local council|oc", "Every shop|oc", "National laws.", "OAK-STR"],
      ["Are all local councils run the same way?", "No", "Yes, all identical|oc", "Yes, in every town|oc", "No.", "OAK-LC11"],
      ["Does a council have unlimited money?", "No", "Yes, always|oc", "Yes, if it asks|oc", "Limited.", "OAK-LC7"],
      ["What does a tier mean here?", "A level of local government", "A kind of tree|wg", "A river bend|wg", "Level.", "OAK-STR"],
      ["What should you do with a claim?", "Check it against a source", "Believe it at once|fc", "Hide it|fc", "Check.", "OAK-LC7"],
      ["What does claim mean?", "Something said to be true", "A type of rock|wg", "A weather word|wg", "Said to be true.", "OAK-STR"]
    ]),
    ctLv(5, "explain", "single-and-two-tiers", [
      ctB("Local government is organised in tiers. Some places have a single tier. Others have two.", ctArt("Tiers", "hall"), "Local government in the UK is structured into single and two tiers (Oak National Academy).", [["tier", "a level of local government"]]),
      ctB("A single tier includes unitary authorities, London boroughs and metropolitan borough councils.", tpCards("Single tier", [["Unitary", "Authorities"], ["Also", "London boroughs"]], ["#2f5fd0", "#17856b"]), "Single tiers include unitary authorities, London boroughs and metropolitan borough councils (Oak National Academy).", [["unitary", "one council doing all the jobs"]], ["Which is a single-tier council?", "A London borough", "A county and district pair", "London boroughs are single tier in Oak's lesson."]),
      ctB("Two tiers means a county council and a district council. The two share the jobs.", tpChain(["County council", "District council", "Share local services"]), "Two tiers include county and district councils (Oak National Academy).", [["district", "a smaller area inside a county"]])
    ], ctExp("Tiers of councils", "Single or two tiers.", [
      [T + "single tiers.", [["A London borough is a...", "single tier", "two tier|fc", "hill|wg", "Single tier."], ["A unitary authority is also...", "single tier", "double tier|fc", "tree|wg", "Single tier."], ["Metropolitan borough councils are...", "single tier", "two tier|fc", "ice|wg", "Single tier."], ["One tier means one...", "council", "river|wg", "moon|wg", "One council."]]],
      [T + "two tiers.", [["Two tiers means a county and a...", "district", "volcano|wg", "island|wg", "District."], ["The county is one...", "tier", "tree|wg", "tide|wg", "Tier."], ["The district is the other...", "tier", "tide|wg", "tool|wg", "Tier."], ["Together they make...", "two tiers", "one tier|fc", "no tiers|fc", "Two tiers."]]]
    ]), [
      ["How is local government structured in Oak's lesson?", "Into single and two tiers", "Into nine tiers|ns", "Into no tiers|ns", "Single and two.", "OAK-STR"],
      ["Which is a two-tier pair?", "County and district councils", "Unitary and borough|wg", "Mayor and moon|wg", "County and district.", "OAK-STR"],
      ["Which is a single-tier council?", "A London borough", "A county council in a two-tier area|wg", "A district council in a two-tier area|wg", "Single tier.", "OAK-STR"],
      ["How many councils make up a single tier?", "One", "Two|ns", "Nine|ns", "One.", "OAK-STR"],
      ["What is a district?", "A smaller area inside a county", "A kind of river|wg", "A kind of rock|wg", "Smaller area.", "OAK-STR"],
      ["What does unitary mean?", "One council doing all the jobs", "Two councils sharing jobs|wg", "No council at all|wg", "One council.", "OAK-STR"]
    ]),
    ctLv(6, "compare", "councillor-or-mp", [
      ctB("MPs represent local areas at national level. Councillors represent residents at local level.", tpCards("Two roles", [["MP", "National level"], ["Councillor", "Local level"]], ["#2f5fd0", "#17856b"]), "MPs represent local areas on a national level; councillors represent residents at a local level (Oak National Academy).", [["represent", "to speak and act for others"]]),
      ctB("Councillors do not get a say in making laws like MPs do. Both are elected.", ctArt("Voters choose", "vote"), "MPs and local councillors are different but both are elected (Oak National Academy).", [["elected", "chosen by voters"]], ["Are councillors elected?", "Yes", "No", "Both are elected."]),
      ctB("Council officers are different. An officer is an unelected expert who advises councillors.", tpCards("Officers", [["Officer", "Expert adviser"], ["Not", "Elected"]], ["#c8761f", "#8a4a9e"]), "A council officer is an unelected expert who advises councillors (Oak National Academy).", [["officer", "an unelected expert who advises councillors"]])
    ], ctSort("Who does it?", "Councillor, or officer?", "Councillor", "Officer", [["Elected by voters", "paper", 0], ["Represents residents", "paper", 0], ["Accountable to voters", "paper", 0], ["Unelected expert", "pen", 1], ["Advises councillors", "pen", 1], ["Specialist knowledge", "pen", 1]]), [
      ["Who do councillors represent?", "Residents at a local level", "Only the military|ps", "Only other countries|ps", "Residents.", "OAK-CLLR"],
      ["Who are councillors accountable to?", "The voters", "The weather|ps", "A river|ps", "Voters.", "OAK-ROLE"],
      ["Are councillors elected?", "Yes", "No, never|fc", "Only on Tuesdays|fc", "Elected.", "OAK-CLLR"],
      ["Who advises councillors?", "Council officers", "Fishermen|ps", "Pilots|ps", "Officers.", "OAK-CLLR"],
      ["Is an officer elected?", "No", "Yes, by voters|fc", "Yes, by the sea|fc", "Unelected.", "OAK-CLLR"],
      ["What does represent mean?", "To speak and act for others", "To hide from others|wg", "To run away|wg", "Speak for others.", "OAK-CLLR"]
    ]),
    ctLv(7, "calculate", "council-sums", [
      ctB("Practice numbers, not real figures. A council has 100 units to share. Schools get 40, parks 10 and rubbish 25.", tpChain(["100 to share", "40 + 10 + 25", "Left over?"]), "A budget is the money that is available and a plan of how it will be spent over a period of time (Oak National Academy).", [["budget", "money available and a plan for spending it"]]),
      ctB("Practice numbers again. Income is grants 30, council tax 45, business rates 20 and fees 5.", tpCards("Income", [["Grants", "30"], ["Tax + rates + fees", "45 + 20 + 5"]], ["#c8761f", "#2f5fd0"]), "Local government is funded by grants, council taxes, business rates and local service fees (Oak National Academy).", [["income", "money coming in"]]),
      ctB("If planned spending is 120 but income is 100, there is a gap. Oak calls the gap between money you have and money you need a deficit.", tpChain(["Spend 120", "Income 100", "Gap 20"]), "A deficit is the gap between the money you have and the money you need (Oak National Academy).", [["deficit", "the gap between money you have and money you need"]])
    ], ctPrd("Council sums", [
      ["Practice numbers. 100 units to share. Schools 40, parks 10, rubbish 25. How much is left?", tpChain(["100", "minus 75", "Left?"]), tpChain(["100", "minus 75", "25 left"]), "How many units are left?", "25", "75", "35", "40 + 10 + 25 = 75. 100 minus 75 is 25."],
      ["Practice numbers. Council tax 45, business rates 20, fees 5. How much does the council raise itself?", tpChain(["45 + 20 + 5", "= ?"]), tpChain(["45 + 20 + 5", "= 70"]), "How much do those three raise?", "70", "100", "30", "45 + 20 + 5 is 70."],
      ["Practice numbers. The council wants to spend 120 and has 100. How big is the gap?", tpChain(["120 minus 100", "= ?"]), tpChain(["120 minus 100", "= 20"]), "How big is the gap?", "20", "220", "100", "120 minus 100 is 20."]
    ]), [
      ["A council has 100 units and spends 75. How many are left?", "25", "175|cs", "75|cs", "100 minus 75.", "OAK-BUD"],
      ["Tax 45, rates 20, fees 5. What do they raise together?", "70", "50|cs", "25|cs", "45 + 20 + 5.", "OAK-LC7"],
      ["Spend 120, income 100. What is the gap?", "20", "220|cs", "100|cs", "120 minus 100.", "OAK-BUD"],
      ["What is a deficit?", "The gap between money you have and money you need", "A gift of money|wg", "A shop sale|wg", "A gap.", "OAK-BUD"],
      ["Are these figures real council figures?", "No, they are practice numbers", "Yes, exactly|fc", "Yes, for every council|fc", "Practice only.", "OAK-BUD"],
      ["What is a budget?", "Money available and a plan for spending it", "A kind of tax|wg", "A place to play|wg", "Plan for money.", "OAK-BUD"]
    ]),
    ctLv(8, "interpret", "who-decides", [
      ctB("Clue: the bins on your street were missed. Waste management is a council job.", tpCards("Who decides?", [["Clue", "Bins missed"], ["Who", "Local council"]], ["#c8761f", "#17856b"]), "Local councils provide and manage waste management (Oak National Academy).", [["clue", "a sign that helps you work something out"]]),
      ctB("Clue: a new law for the whole country. Parliament makes national laws, not councils.", ctArt("National law", "law"), "In the UK, laws are created by Parliament (Oak National Academy).", [["Parliament", "the body that makes laws in the UK"]]),
      ctB("Clue: a local park needs looking after. Parks are a leisure service run by councils.", tpCards("Who decides?", [["Clue", "Park needs care"], ["Who", "Local council"]], ["#c8761f", "#17856b"]), "Leisure services like sports centres, youth centres and parks are council services (Oak National Academy).", [["leisure", "free time activities"]])
    ], ctPrd("Who decides?", [
      ["The bins on a street are missed. Who manages waste?", tpCards("Clue", [["Clue", "Bins missed"], ["Job", "Waste"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Who", "Local council"], ["Job", "Waste management"]], ["#17856b", "#2f5fd0"]), "Who manages waste?", "The local council", "Parliament", "The military", "Councils manage waste."],
      ["A new law is needed for the whole country. Who makes it?", tpCards("Clue", [["Clue", "Whole country"], ["Need", "A law"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Who", "Parliament"], ["Job", "National laws"]], ["#17856b", "#2f5fd0"]), "Who makes national laws?", "Parliament", "One local council", "A park", "Parliament makes laws."],
      ["A local sports centre needs managing. Who does it?", tpCards("Clue", [["Clue", "Sports centre"], ["Where", "Local"]], ["#c8761f", "#8a4a9e"]), tpCards("Answer", [["Who", "Local council"], ["Job", "Leisure"]], ["#17856b", "#2f5fd0"]), "Who runs local leisure services?", "The local council", "The military", "A volcano", "Leisure services."]
    ]), [
      ["Bins are missed on your street. Who manages waste?", "The local council", "Parliament only|ps", "The military|ps", "Local council.", "OAK-LC7"],
      ["Who makes a law for the whole country?", "Parliament", "One local council|ps", "A park keeper|ps", "Parliament.", "OAK-STR"],
      ["Who runs local parks?", "The local council", "The military|ps", "A river|ps", "Local council.", "OAK-LC7"],
      ["What is a clue?", "A sign that helps you work something out", "A kind of coin|wg", "A kind of boat|wg", "Clue.", "OAK-LC7"],
      ["What is leisure?", "Free time activities", "Hard work only|wg", "A type of tax|wg", "Free time.", "OAK-LC7"],
      ["What is Parliament?", "The body that makes laws in the UK", "A kind of park|wg", "A sports centre|wg", "Makes laws.", "OAK-STR"]
    ]),
    ctLv(9, "distinguish", "why-council-sources-differ", [
      ctB("Oak's Year 7 lesson lists four funding sources. A key stage 4 lesson lists three: government funding, council tax and business rates. Both are Oak. Lessons choose what to include.", tpCards("Two lessons", [["Year 7", "Four sources"], ["Key stage 4", "Three listed"]], ["#8a4a9e", "#17856b"]), "Year 7 lists grants, council taxes, business rates and fees; key stage 4 lists government funding, council tax and business rates (Oak National Academy).", [["source", "where information or money comes from"]]),
      ctB("Councillors do not get a say in making laws like MPs do, says one lesson. Another says councils can decide on local laws. Oak does not explain the difference.", tpCards("Check both", [["Year 7", "No say in laws"], ["Key stage 4", "Local laws"]], ["#c8432f", "#2f5fd0"]), "Councillors do not get a say in making laws like MPs do; councils can decide on planning, local laws and public services (Oak National Academy).", [["local law", "a rule for one area"]]),
      ctB("When two sources seem to differ, read both closely and say what is unclear. Do not choose the answer you like best.", tpChain(["Read both", "Spot the gap", "Say what is unclear"]), "Local government is different around the country and works in a tier system (Oak National Academy).", [["unclear", "not easy to understand"]])
    ], ctClm([
      [T + "Sam says Oak must be wrong because one lesson lists four funding sources and another lists three.", "Is Sam right?", "No, the lessons list different details", "Yes, one must be false|oc", "Yes, Oak never checks|oc", "Different details.", "OAK-LC7"],
      [T + "Tara says the councillor lessons about laws match word for word.", "Is Tara right?", "No, they say different things", "Yes, they are identical|oc", "Yes, one is copied|oc", "They differ.", "OAK-CLLR"],
      [T + "Uri says we should say what is unclear.", "Is Uri right?", "Yes, say what is unclear", "No, hide it|fc", "No, pick one at random|fc", "Say what is unclear.", "OAK-LC11"]
    ]), [
      ["How many funding sources does Oak's Year 7 lesson list?", "Four", "Three|ns", "Nine|ns", "Four.", "OAK-LC7"],
      ["How many does the key stage 4 lesson list?", "Three", "Four|ns", "Nine|ns", "Three.", "OAK-LC11"],
      ["Why do lessons list different sources?", "They choose different details", "One lesson is false|fc", "The sea changed them|fc", "Different details.", "OAK-LC7"],
      ["What do the two lessons say about laws and councils?", "They are worded differently", "They match word for word|fc", "They are about volcanoes|fc", "Worded differently.", "OAK-CLLR"],
      ["What should you do when sources seem to differ?", "Say what is unclear", "Pick the one you like|fc", "Ignore both|fc", "Say what is unclear.", "OAK-LC11"],
      ["What does unclear mean?", "Not easy to understand", "Very loud|wg", "Made of stone|wg", "Not clear.", "OAK-LC11"]
    ]),
    ctLv(10, "imagine", "a-council-decision", [
      ctB("Imagine a town wants a new play area. The council has a limited budget.", tpChain(["Idea", "Budget check", "Decision"]), "Councils only have a certain amount of income and so they make difficult spending decisions (Oak National Academy).", [["decision", "a choice after thinking"]]),
      ctB("Residents can join a consultation. A consultation asks people what they think before a decision.", tpCards("Say what you think", [["Consultation", "Ask residents"], ["Also", "Campaign, meet councillors"]], ["#17856b", "#2f5fd0"]), "Young people can engage through consultations, campaigning and meetings with councillors (Oak National Academy).", [["consultation", "asking people what they think"]], ["Which is a way to take part?", "A consultation", "Staying silent only", "Consultations are a way to take part."]),
      ctB("Councillors decide, with advice from officers. They are accountable to the voters.", tpChain(["Officers advise", "Councillors decide", "Voters can respond"]), "Local councillors are accountable to the electorate (Oak National Academy).", [["accountable", "answerable for what you do"]])
    ], ctExp("A play area decision", "Consult, advise, decide.", [
      [T + "a decision about a play area.", [["First the council checks its...", "budget", "clouds|wg", "songs|wg", "Budget."], ["Residents are asked in a...", "consultation", "volcano|wg", "island|wg", "Consultation."], ["Officers give expert...", "advice", "paint|wg", "gifts|wg", "Advice."], ["Then councillors...", "decide", "wander|wg", "whisper|wg", "Decide."]]],
      [T + "who answers for the choice.", [["Councillors are accountable to the...", "voters", "tides|ps", "rocks|ps", "Voters."], ["People can join local...", "democracy", "weather|wg", "gravity|wg", "Democracy."], ["Young people can campaign and meet...", "councillors", "volcanoes|ps", "dragons|ps", "Councillors."], ["Youth councils are led by young...", "people", "rivers|wg", "stones|wg", "People."]]]
    ]), [
      ["What does a consultation do?", "Asks people what they think", "Counts clouds|wg", "Paints the town|wg", "Asks people.", "OAK-ENG"],
      ["Who gives expert advice to councillors?", "Officers", "Pilots|ps", "Sailors|ps", "Officers.", "OAK-CLLR"],
      ["Who decides in the end?", "Elected councillors", "The weather|ps", "A river|ps", "Councillors.", "OAK-CLLR"],
      ["Who are councillors accountable to?", "The voters", "The sea|ps", "A volcano|ps", "Voters.", "OAK-ROLE"],
      ["Can young people take part?", "Yes, for example through consultations", "No, never|fc", "Only after turning fifty|fc", "They can.", "OAK-ENG"],
      ["What does accountable mean?", "Answerable for what you do", "Very cold|wg", "Always late|wg", "Answerable.", "OAK-ROLE"]
    ]),
    ctLv(11, "connect", "council-joined-up", [
      ctB("Councils connect to settlements. Planning decisions shape where houses, shops and parks go.", ctArt("Planning", "hall"), "Local councils can make decisions on planning, local laws and public services (Oak National Academy).", [["settlement", "a place where people live"]]),
      ctB("Councils connect to money. Taxes and fees pay for services, and a budget shows the plan.", ctArt("Budget", "coins"), "A budget is the money that is available and a plan of how it will be spent over a period of time (Oak National Academy).", [["spend", "to pay money for something"]]),
      ctB("Councils connect to elections. Voters choose people to represent their views on the council.", ctArt("Elections", "vote"), "A local election is a formal process for voters to choose people to represent their views on the council (Oak National Academy).", [["voter", "a person who votes"]]),
      ctB("Candidates run campaigns to tell residents their ideas.", tpChain(["Candidates", "Campaign", "Voters choose"]), "Candidates run campaigns to tell local residents about their policies and ideas for the local area (Oak National Academy).", [["campaign", "a plan of action to win support"]])
    ], ctExp("Joining councils up", "Planning, money, elections.", [
      [T + "planning and money.", [["Councils decide on...", "planning", "weather|wg", "tides|wg", "Planning."], ["A budget is a plan for...", "spending", "sleeping|wg", "flying|wg", "Spending."], ["Council tax is paid by...", "residents", "rivers|ps", "rocks|ps", "Residents."], ["Services are paid for by taxes and...", "fees", "flags|wg", "kites|wg", "Fees."]]],
      [T + "elections and campaigns.", [["Voters choose people in a local...", "election", "recipe|wg", "storm|wg", "Election."], ["They represent voters' views on the...", "council", "moon|wg", "sea|wg", "Council."], ["Candidates run...", "campaigns", "marathons|wg", "bakeries|wg", "Campaigns."], ["They share their ideas with...", "residents", "volcanoes|ps", "clouds|ps", "Residents."]]]
    ]), [
      ["What do planning decisions shape?", "Where houses, shops and parks go", "The weather|fc", "The tides|fc", "Planning.", "OAK-LC11"],
      ["Who chooses the people on a council?", "Voters in a local election", "The sea|ps", "A volcano|ps", "Voters.", "OAK-ELEC"],
      ["What do candidates run?", "Campaigns", "Marathons|wg", "Bakeries|wg", "Campaigns.", "OAK-ELEC"],
      ["What is a political party?", "An organised group sharing beliefs about how society should be run", "A birthday event|wg", "A river trip|wg", "Party.", "OAK-ELEC"],
      ["What is a budget?", "Money available and a plan for spending it", "A kind of rock|wg", "A weather word|wg", "Plan.", "OAK-BUD"],
      ["What is a settlement?", "A place where people live", "A type of cloud|wg", "A kind of lake|wg", "Place to live.", "OAK-LC11"]
    ]),
    ctLv(12, "synthesise", "fixed-agreed-varies-council", [
      ctB("Some facts are fixed meanings. A council manages local services. Parliament makes national laws.", tpCards("Fixed", [["Council", "Local services"], ["Parliament", "National laws"]], ["#17856b", "#2f5fd0"]), "Central government makes national laws, local government manages local services (Oak National Academy).", [["fixed", "not changing"]]),
      ctB("Some facts are agreed across Oak lessons. Councillors and MPs are both elected, and councils are funded partly by council tax and business rates.", tpCards("Agreed", [["Elected", "MPs, councillors"], ["Funding", "Tax, rates"]], ["#2f5fd0", "#c8761f"]), "Councils are funded through government funding, council tax and business rates (Oak National Academy).", [["agreed", "said the same by many"]]),
      ctB("Some facts vary. Which tiers a place has, and how many funding sources a lesson lists, differ.", tpCards("Varies", [["Tiers", "Differ by place"], ["Lists", "Differ by lesson"]], ["#c8432f", "#8a4a9e"]), "The local government system is different around the country and works in a tier system (Oak National Academy).", [["varies", "is not always the same"]])
    ], ctSort("Fixed, agreed or varies?", "Which kind of fact is it?", "Fixed or agreed", "Varies", [["A council manages local services", "paper", 0], ["Councillors are elected", "paper", 0], ["Parliament makes national laws", "paper", 0], ["Which tiers a place has", "ruler", 1], ["How many sources a lesson lists", "pen", 1], ["How a council spends its budget", "pen", 1]]), [
      ["Which is a fixed meaning?", "A councillor represents residents", "Every council has two tiers|fc", "All budgets are equal|fc", "Fixed.", "OAK-CLLR"],
      ["Which varies between places?", "Which tiers of council a place has", "Who makes national laws|fc", "What a councillor is|fc", "Varies.", "OAK-STR"],
      ["Which is agreed across Oak lessons?", "Councillors are elected", "All councils are the same|fc", "Councils have unlimited money|fc", "Agreed.", "OAK-CLLR"],
      ["Why might two lessons list different funding sources?", "They choose different details", "The sea changed names|fc", "Rocks vanished|fc", "Different details.", "OAK-LC7"],
      ["What does varies mean?", "Is not always the same", "Stays exactly the same|wg", "Is very heavy|wg", "Not always the same.", "OAK-STR"],
      ["What does agreed mean?", "Said the same by many", "Said by no one|wg", "Hidden from view|wg", "Same by many.", "OAK-STR"]
    ])
  ]);
})();
