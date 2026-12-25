// English grammar, Year 4: fronted adverbials, levels 6 to 12 added to the first five levels in 70_t_fronted.js.
(function () {
  const t = TOPICS.filter(function (x) { return x.id === "eng4-fronted"; })[0];
  ESRC([
    ["OAK-FA", "Oak National Academy, Fronted adverbials: single words, phrases and clauses: a fronted adverbial is a sentence starter followed by a comma that expresses detail about time, place, manner or cause; it can be a single word, a phrase or a clause; a clause is a group of words that contains a verb; a phrase is a group of words with no verb; an adverbial clause starts with a subordinating conjunction; a variety of fronted adverbials helps text flow; examples include Soon, After many hours, Before we could stop him, Full of fear, and After the match is over", "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/key-grammar-terminology-including-determiners-and-fronted-adverbials/lessons/fronted-adverbials-single-words-phrases-and-clauses"]
  ]).forEach(function (s) { t.sources.push(s); });
  const L = [
    EL(6, "classify", "word-phrase-or-clause", [
      EB("A fronted adverbial can be a single word. Soon, we left. One word, then a comma.", "[Soon] , we left.", "A single word", { fact: "A fronted adverbial can be a single word, a phrase or a clause (Oak National Academy).", words: [["phrase", "a group of words with no verb"], ["clause", "a group of words that contains a verb"]] }),
      EB("It can be a phrase, a group of words with no verb. After many hours, we arrived. There is no verb in After many hours.", "[After many hours] , we arrived.", "A phrase", { p: ["Does After many hours have a verb?", ["No", "Yes", "Only sometimes"], 0, "It is a phrase, a group of words with no verb."] }),
      EB("It can be a clause, a group of words that contains a verb. Before we could stop him, he jumped. Could stop is the verb.", "[Before we could stop him] , he jumped.", "A clause", { p: ["Does Before we could stop him have a verb?", ["Yes", "No", "Only sometimes"], 0, "A clause contains a verb: could stop."] })
    ], ESON("Word, phrase or clause?", "Does it have a verb?", ["Single word", "Phrase (no verb)", "Clause (has a verb)"], [
      ["Soon,", 0], ["Cautiously,", 0], ["After many hours,", 1], ["Full of fear,", 1], ["Before we could stop him,", 2], ["After the match is over,", 2]
    ]), EQ([
      ["What is a clause?", "A group of words that contains a verb", "A group of words with no verb|ts", "A single word|ts", "A clause contains a verb.", "OAK-FA"],
      ["What is a phrase?", "A group of words with no verb", "A group of words that contains a verb|ts", "A full sentence|ts", "A phrase has no verb.", "OAK-FA"],
      ["Which is a fronted adverbial that is a single word?", "Soon,", "After many hours,|tp", "Before we could stop him,|tp", "One word followed by a comma.", "OAK-FA"],
      ["Which is a fronted adverbial clause?", "Before we could stop him,", "After many hours,|tp", "Soon,|tp", "It contains the verb could stop.", "OAK-FA"],
      ["What follows every fronted adverbial?", "A comma", "A full stop|ps", "A question mark|ps", "A comma always follows.", "OAK-FA", true]
    ])),
    EL(7, "compare", "time-place-manner-cause", [
      EB("Fronted adverbials give detail about time. Later that day, I heard the bad news.", "[Later that day] , I heard the bad news.", "Time", { fact: "A fronted adverbial gives detail about time, place, manner or cause (Oak National Academy)." }),
      EB("They can say where, such as In the distance, a bell rang. They can say how, such as Full of fear, we entered the cave.", "[In the distance] , a bell rang.", "Place", { m2: "[Full of fear] , we entered the cave." }),
      EB("And they can say why. Because it was raining, we stayed inside. That is cause.", "[Because it was raining] , we stayed inside.", "Cause", { p: ["What does Because it was raining tell us?", ["Why", "Where", "When"], 0, "It gives the cause."] })
    ], EEX("Time, place, manner or cause?", "When, where, how or why?", [
      ["Look at: Later that day, I heard the bad news.", [
        ["Later that day tells us...", "when", "where|tp", "why|tp", "It gives the time."],
        ["It is a fronted adverbial of...", "time", "place|tp", "cause|tp", "Time."],
        ["The comma comes...", "after it", "before it|cp", "at the end|cp", "A comma follows a fronted adverbial."],
        ["It sits at the...", "front of the sentence", "end of the sentence|wo", "middle of the sentence|wo", "That is why it is fronted."]] ],
      ["Look at: Full of fear, we entered the cave.", [
        ["Full of fear tells us...", "how", "when|tp", "where|tp", "It gives the manner."],
        ["It is a fronted adverbial of...", "manner", "time|tp", "place|tp", "Manner means how."],
        ["It is a...", "phrase", "clause|ts", "single word|ts", "It has no verb."],
        ["The comma comes...", "after it", "before it|cp", "at the end|cp", "A comma follows a fronted adverbial."]] ]
    ]), EQ([
      ["What does a fronted adverbial of place tell us?", "Where the action happened", "When it happened|tp", "Why it happened|tp", "Place means where.", "OAK-FA"],
      ["What does a fronted adverbial of cause tell us?", "Why the action happened", "When it happened|tp", "Where it happened|tp", "Cause means why.", "OAK-FA"],
      ["What does Later that day tell us?", "When", "Where|tp", "Why|tp", "It gives the time.", "NC-APP2"],
      ["What does Full of fear tell us?", "How", "When|tp", "Where|tp", "It gives the manner.", "OAK-FA"],
      ["What does Soon tell us?", "When", "Where|tp", "How|tp", "Soon is about time.", "OAK-FA", true]
    ])),
    EL(8, "explain", "the-verb-test", [
      EB("Here is a test. Does the fronted adverbial contain a verb? If it does, it is a clause. If it does not, it is a phrase or a single word.", "[After that] , we can eat.", "No verb: phrase"),
      EB("After the match is over, we can celebrate. Is is the verb, so this one is a clause.", "[After the match is over] , we can celebrate.", "A verb: clause", { m2: "[After that] , we can eat." }),
      EB("Take care. Words like before and after can start a phrase or a clause. The job of the word depends on the sentence.", "[After many hours] , we arrived.", "Check the whole group", { p: ["How do you tell a phrase from a clause?", ["Look for a verb", "Count the words", "Look at the first letter"], 0, "A clause has a verb. A phrase does not."] })
    ], EEX("Phrase or clause?", "Look for the verb.", [
      ["Look at: After that, we can eat.", [
        ["After that is a...", "phrase", "clause|ts", "full sentence|ts", "It has no verb."],
        ["Does it contain a verb?", "No", "Yes|ts", "Only sometimes|ts", "There is no verb."],
        ["The comma comes...", "after it", "before it|cp", "at the end|cp", "A comma follows a fronted adverbial."],
        ["It tells us...", "when", "where|tp", "why|tp", "After that is about time."]] ],
      ["Look at: After the match is over, we can celebrate.", [
        ["After the match is over is a...", "clause", "phrase|ts", "single word|ts", "It contains the verb is."],
        ["Does it contain a verb?", "Yes", "No|ts", "Only sometimes|ts", "Is is the verb."],
        ["The verb is...", "is", "match|wp", "After|wp", "Is is the verb."],
        ["It tells us...", "when", "where|tp", "how|tp", "It is about time."]] ]
    ]), EQ([
      ["How can you tell that After the match is over is a clause?", "It contains a verb", "It is long|ms", "It has a comma|ms", "A clause is a group of words that contains a verb.", "OAK-FA"],
      ["Why is After that a phrase?", "It has no verb", "It is short|ms", "It starts with after|ms", "A phrase has no verb.", "OAK-FA"],
      ["Which fronted adverbial is a clause?", "After we had stopped shaking,", "After many hours,|tp", "Cautiously,|tp", "It contains the verb had stopped.", "OAK-FA"],
      ["Can after start both a phrase and a clause?", "Yes. The job depends on the sentence", "No. It always starts a phrase|oc", "No. It always starts a clause|oc", "Check whether the group of words has a verb.", "OAK-FA"],
      ["Which is a fronted adverbial of time?", "Later that day,", "In the distance,|tp", "Full of fear,|tp", "Later that day gives the time.", "NC-APP2", true]
    ])),
    EL(9, "improve", "vary-the-starters", [
      EB("A variety of fronted adverbials helps writing flow. If every sentence starts the same way, it sounds heavy. Try a different opener.", "[Soon] , we left.", "Variety helps flow", { fact: "A variety of fronted adverbials is useful to help text flow (Oak National Academy)." }),
      EB("Mix single words, phrases and clauses. Soon, we left. After many hours, we arrived. Before we could stop him, he jumped.", "[Soon] , we left.", "Mix them", { m2: "[After many hours] , we arrived." }),
      EB("Check the comma every time. Each fronted adverbial is followed by a comma, whether it is one word or many.", "[Before we could stop him] , he jumped.", "Comma every time")
    ], EBD("Improve it", "Start with a different fronted adverbial.", [
      ["Start with a phrase of time: we arrived.", "After many hours, we arrived.", "arrived Before"],
      ["Start with a clause: he jumped.", "Before we could stop him, he jumped.", "After"],
      ["Start with a manner phrase: we entered the cave.", "Full of fear, we entered the cave.", "Cautiously"]
    ]), EQ([
      ["Why use a variety of fronted adverbials?", "It helps writing flow", "It makes writing shorter|ms", "It removes commas|ms", "A variety helps text flow.", "OAK-FA"],
      ["Which sentence starts with a fronted adverbial phrase of manner?", "Full of fear, we entered the cave.", "Cautiously, we entered the cave.|tp", "After we had stopped shaking, we entered the cave.|tp", "Full of fear has no verb and tells us how.", "OAK-FA"],
      ["Which sentence starts with a fronted adverbial clause?", "After we had stopped shaking, we entered the cave.", "Full of fear, we entered the cave.|tp", "Cautiously, we entered the cave.|tp", "It contains the verb had stopped.", "OAK-FA"],
      ["Which sentence starts with a single word fronted adverbial?", "Cautiously, we entered the cave.", "After many hours, we entered the cave.|tp", "Before we could stop him, we entered the cave.|tp", "Cautiously is one word.", "OAK-FA"],
      ["What follows every fronted adverbial?", "A comma", "A full stop|ps", "A question mark|ps", "A comma always follows.", "OAK-FA", true]
    ])),
    EL(10, "evaluate", "choose-the-best-opener", [
      EB("To judge an opener, ask what detail the reader needs. Is it when, where, how or why?", "[Soon] , we left.", "What detail?", { m2: "[In the distance] , a bell rang." }),
      EB("If the time matters, choose a time opener. Later that day, I heard the bad news.", "[Later that day] , I heard the bad news.", "Time matters"),
      EB("If the feeling matters, choose a manner opener. Full of fear, we entered the cave.", "[Full of fear] , we entered the cave.", "Feeling matters")
    ], ECL([
      ["Ali says: Full of fear, we entered the cave tells us where the cave is.", "Is Ali right?", "No. It tells us how we entered", "Yes. It tells us where|tp", "Yes. It tells us when|tp", "Full of fear is about manner.", "OAK-FA"],
      ["Mei says: a comma is only needed after a single word fronted adverbial.", "Is Mei right?", "No. A comma follows every fronted adverbial", "Yes. Phrases do not need one|oc", "Yes. Clauses do not need one|oc", "A comma follows a single word, a phrase or a clause.", "OAK-FA"],
      ["Sam says: using the same type of opener every time helps the text flow.", "Is Sam right?", "No. A variety helps the text flow", "Yes. It always helps|oc", "Yes. Variety is not needed|oc", "A variety is useful to help flow.", "OAK-FA"]
    ]), EQ([
      ["Which opener is best if you want to say why they stayed inside?", "Because it was raining,", "Later that day,|tp", "In the distance,|tp", "It gives the cause.", "OAK-FA"],
      ["Which opener tells us the place?", "In the distance,", "Later that day,|tp", "Full of fear,|tp", "In the distance is about place.", "NC-APP2"],
      ["Which opener tells us how someone felt?", "Full of fear,", "Soon,|tp", "In the distance,|tp", "It gives the manner.", "OAK-FA"],
      ["Which opener is a clause?", "Before we could stop him,", "After many hours,|ts", "Soon,|ts", "It contains a verb.", "OAK-FA"],
      ["Does a comma follow a phrase fronted adverbial?", "Yes", "No|oc", "Only sometimes|oc", "A comma follows every fronted adverbial.", "OAK-FA", true]
    ])),
    EL(11, "transfer", "spot-in-a-paragraph", [
      EB("Now look at real writing. A paragraph can use several fronted adverbials. Each one gives detail and each one is followed by a comma.", "[Later that day] , we found the cave.", "In a paragraph", { m2: "[Full of fear] , we entered." }),
      EB("Read for the opener first. It sits at the front, before the comma. Then ask what detail it adds.", "[In the distance] , a bell rang.", "Find the opener"),
      EB("Check the type and the comma in one go. This is the same job a good editor does.", "[After the match is over] , we can celebrate.", "Type and comma")
    ], EPR("What does it add?", [
      ["Read: Later that day, I heard the bad news. What detail does the opener add?", "[Later that day] , I heard the bad news.", "Later that day", "Detail: [when]", "Time", ["What does Later that day tell us?", ["When", "Where", "How"], 0, "It gives the time."]],
      ["Read: In the distance, a bell rang. What detail does the opener add?", "[In the distance] , a bell rang.", "In the distance", "Detail: [where]", "Place", ["What does In the distance tell us?", ["Where", "When", "Why"], 0, "It gives the place."]],
      ["Read: Because it was raining, we stayed inside. What detail does the opener add?", "[Because it was raining] , we stayed inside.", "Because it was raining", "Detail: [why]", "Cause", ["What does Because it was raining tell us?", ["Why", "Where", "When"], 0, "It gives the cause."]]
    ]), EQ([
      ["What does Later that day tell us?", "When", "Where|tp", "Why|tp", "It gives the time.", "NC-APP2"],
      ["What does In the distance tell us?", "Where", "When|tp", "Why|tp", "It gives the place.", "OAK-FA"],
      ["What does Because it was raining tell us?", "Why", "When|tp", "Where|tp", "It gives the cause.", "OAK-FA"],
      ["Which is a phrase?", "After many hours,", "Before we could stop him,|ts", "After the match is over,|ts", "It has no verb.", "OAK-FA"],
      ["Which is a single word?", "Soon,", "After many hours,|ts", "Because it was raining,|ts", "One word.", "OAK-FA", true]
    ])),
    EL(12, "justify", "say-why-the-comma", [
      EB("A good writer can say why. For Soon, we left, say: Soon is a single word fronted adverbial of time, so a comma follows it.", "[Soon] , we left.", "Say why"),
      EB("For After the match is over, we can celebrate, say: it is a clause because it contains a verb, and it gives the time, so a comma follows it.", "[After the match is over] , we can celebrate.", "Say why"),
      EB("Use the words single word, phrase and clause. Using the right words shows you understand the grammar.", "[Full of fear] , we entered the cave.", "Use the words")
    ], EEX("Say why", "Word, phrase or clause? Time, place, manner or cause?", [
      ["Why is it: Because it was raining, we stayed inside?", [
        ["Because it was raining is a...", "clause", "phrase|ts", "single word|ts", "It contains the verb was."],
        ["It tells us...", "why", "when|tp", "where|tp", "It gives the cause."],
        ["It sits at the...", "front of the sentence", "end of the sentence|wo", "middle of the sentence|wo", "That makes it fronted."],
        ["A comma follows because...", "every fronted adverbial needs one", "it is a clause only|oc", "it is a single word|oc", "A comma follows every fronted adverbial."]] ],
      ["Why is it: In the distance, a bell rang?", [
        ["In the distance is a...", "phrase", "clause|ts", "single word|ts", "It has no verb."],
        ["It tells us...", "where", "when|tp", "why|tp", "It gives the place."],
        ["It sits at the...", "front of the sentence", "end of the sentence|wo", "middle of the sentence|wo", "That makes it fronted."],
        ["A comma follows because...", "every fronted adverbial needs one", "it is a clause only|oc", "it is a single word|oc", "A comma follows every fronted adverbial."]] ]
    ]), EQ([
      ["Why does Soon, we left have a comma?", "A comma follows every fronted adverbial", "Soon is a verb|ms", "Soon is a name|ms", "The comma follows the fronted adverbial.", "OAK-FA"],
      ["Which description fits a fronted adverbial best?", "A sentence starter followed by a comma that gives detail", "A word at the end of a sentence|ts", "A full stop after the first word|ts", "It gives detail about time, place, manner or cause.", "OAK-FA"],
      ["Which can be a fronted adverbial?", "A single word, a phrase or a clause", "Only a single word|oc", "Only a clause|oc", "It can be any of the three.", "OAK-FA"],
      ["Which tells us why?", "Because it was raining,", "In the distance,|tp", "Soon,|tp", "It gives the cause.", "OAK-FA"],
      ["What does fronted mean?", "Moved to the front of the sentence", "Moved to the end|ts", "Removed from the sentence|ts", "Fronted means at the front.", "OXFORD-OWL", true]
    ]))
  ];
  L.forEach(function (l) { t.levels.push(l); });
  if (t.sources.every(function (s) { return !s.unverified; })) t.status = "complete";
})();
