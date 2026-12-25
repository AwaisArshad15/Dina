(function () {
  EGRAM({
    id: "eng5-modal", title: "Modal verbs and degrees of possibility", skill: "modal-verb", qw: "Which word is the", term: "modal verb",
    defn: "a verb that changes the meaning of another verb, such as will, might, should or must",
    wdef: ["a verb that names a past event only", "a verb that always ends in -ing"],
    wterm: ["an adverb", "a noun"],
    rule: "A modal verb changes the meaning of another verb. It can show certainty, ability or obligation. The main modal verbs are will, would, can, could, may, might, shall, should, must and ought.",
    ruleShort: "a modal verb such as will, might, should or must shows how likely, able or necessary something is",
    ruleFact: "Modal verbs such as might, should, will and must show degrees of possibility. Adverbs such as perhaps and surely can too (National Curriculum, Appendix 2, Year 5).",
    ex: "Perhaps and surely show possibility but they are adverbs, not modal verbs.",
    SRC: ENC2SRC("indicating degrees of possibility using adverbs such as perhaps and surely or modal verbs such as might, should, will and must; glossary entry for modal verb"),
    yes: [
      ["It [might] rain this afternoon.", "might", "rain", "afternoon"],
      ["You [should] wash your hands.", "should", "wash", "hands"],
      ["We [must] leave before noon.", "must", "leave", "noon"],
      ["She [can] swim very fast.", "can", "swim", "fast"],
      ["They [will] arrive soon.", "will", "arrive", "soon"],
      ["I [may] go to the party.", "may", "go", "party"],
      ["He [could] hear a noise outside.", "could", "hear", "noise"],
      ["The team [would] win if they trained.", "would", "win", "trained"],
      ["You [ought] to say sorry.", "ought", "say", "sorry"],
      ["It [must] be very late.", "must", "be", "late"]
    ],
    no: ["Open the window.", "She swims every day.", "Is it raining?", "We leave at noon.", "He hears a noise.", "The party is tonight.", "They arrived early.", "Please wash your hands."],
    builds: [
      ["Build a sentence about rain that may happen.", "It might rain tomorrow.", "must can"],
      ["Build a sentence about a rule.", "You must wear a helmet.", "might could"],
      ["Build a sentence about advice.", "You should drink water.", "must may"],
      ["Build a sentence about ability.", "She can swim very fast.", "might should"],
      ["Build a sentence about a promise.", "I will help you.", "may could"],
      ["Build a sentence about permission.", "You may leave the table.", "will must"]
    ],
    fixes: [
      ["He must go home.", "He musts go home.", "He must goes home."],
      ["She can sing well.", "She cans sing well.", "She can sings well."],
      ["They should listen.", "They shoulds listen.", "They should listens."],
      ["It might rain later.", "It mights rain later.", "It might rains later."]
    ],
    claims: [
      ["Mei says: a modal verb never changes its ending, so we say he can, not he cans.", "Is Mei right?", "Yes. A modal verb has no suffixes", "No. Modal verbs add s with he or she|oc", "No. Modal verbs add ed in the past|oc", "A modal verb has no suffixes, so it is he can and she might."],
      ["Sam says: will shows more certainty than might.", "Is Sam right?", "Yes. Will shows certainty and might shows possibility", "No. They mean exactly the same|oc", "No. Might shows more certainty|ts", "Modal verbs show degrees of possibility. Will is more certain than might."],
      ["Ali says: perhaps and surely are modal verbs.", "Is Ali right?", "No. They are adverbs that show possibility", "Yes. They are modal verbs|ts", "Yes. All possibility words are modal verbs|oc", "Possibility can be shown by adverbs such as perhaps and surely or by modal verbs such as might and will."]
    ]
  });
  EGRAM({
    id: "eng5-parenthesis", title: "Parenthesis: brackets, dashes and commas", skill: "parenthesis", qw: "Which words are the", term: "parenthesis",
    defn: "extra information added to a sentence inside brackets, dashes or commas",
    wdef: ["a list of items separated by commas", "the words that end a sentence"],
    wterm: ["a main clause", "a question"],
    rule: "Parenthesis is extra information added to a sentence. Brackets, dashes or commas mark it off. If you take it out, the sentence still makes sense.",
    ruleShort: "parenthesis is extra information marked off by a pair of brackets, dashes or commas",
    ruleFact: "Parenthesis is extra information in a sentence. Brackets, dashes or commas mark it off in pairs (National Curriculum, Appendix 2, Year 5).",
    ex: "A list with commas is not a parenthesis.",
    SRC: ENC2SRC("brackets, dashes or commas to indicate parenthesis; glossary entries for parenthesis, bracket, dash and comma"),
    yes: [
      ["My brother [(who is nine)] loves football.", "(who is nine)", "loves football", "My brother"],
      ["The museum, [which opened in 1990,] is free.", "which opened in 1990", "The museum", "is free"],
      ["Our dog [– a small terrier –] barked all night.", "– a small terrier –", "barked all night", "Our dog"],
      ["The castle [(built in 1100)] is now a hotel.", "(built in 1100)", "is now a hotel", "The castle"],
      ["Grandma, [who is eighty,] still climbs hills.", "who is eighty", "still climbs hills", "Grandma"],
      ["The winner [– my best friend –] jumped for joy.", "– my best friend –", "jumped for joy", "The winner"],
      ["We saw a rainbow [(a double one)] after the storm.", "(a double one)", "after the storm", "We saw a rainbow"],
      ["Mr Khan, [our new teacher,] is very kind.", "our new teacher", "is very kind", "Mr Khan"],
      ["The river [– full of fish –] flows past the village.", "– full of fish –", "flows past the village", "The river"],
      ["My cousin [(the tall one)] plays rugby.", "(the tall one)", "plays rugby", "My cousin"]
    ],
    no: ["My brother loves football.", "The museum is free.", "Our dog barked all night.", "We saw a rainbow after the storm.", "Mr Khan is very kind.", "We bought apples, pears and plums.", "Yes, we can go.", "Grandma still climbs hills."],
    builds: [
      ["Build a sentence with brackets.", "My dog (a spaniel) loves mud.", "– ,"],
      ["Build a sentence with commas.", "Our teacher, Mrs Lee, is kind.", "( )"],
      ["Build a sentence with dashes.", "The cake – chocolate and cream – vanished.", "( ,"],
      ["Build a sentence with brackets.", "Tom (my cousin) lives nearby.", "– –"],
      ["Build a sentence with commas.", "The park, which is huge, has a lake.", "( )"],
      ["Build a sentence with dashes.", "My sister – who is ten – sings well.", "( )"]
    ],
    fixes: [
      ["My brother (who is nine) loves football.", "My brother (who is nine loves football.", "My brother who is nine) loves football."],
      ["The museum, which opened in 1990, is free.", "The museum, which opened in 1990 is free.", "The museum which opened in 1990, is free."],
      ["Our dog – a small terrier – barked.", "Our dog – a small terrier barked.", "Our dog a small terrier – barked."],
      ["Grandma, who is eighty, still climbs hills.", "Grandma, who is eighty still climbs hills.", "Grandma who is eighty, still climbs hills."]
    ],
    claims: [
      ["Mei says: you can take out the parenthesis and the sentence still makes sense.", "Is Mei right?", "Yes. It is only extra information", "No. The sentence would stop making sense|fc", "No. It is the main verb|ts", "Parenthesis is extra information. Take it out and the sentence still makes sense."],
      ["Sam says: brackets, dashes or commas can all mark parenthesis.", "Is Sam right?", "Yes. They can all mark off the extra words", "No. Only brackets can|oc", "No. Only commas can|oc", "The National Curriculum lists brackets, dashes or commas to indicate parenthesis."],
      ["Ali says: if you open a bracket you must close it.", "Is Ali right?", "Yes. The marks come in a pair", "No. One bracket is enough|fc", "No. You close it with a comma|ps", "Brackets, dashes and commas mark off the parenthesis at both ends."]
    ]
  });
  EGRAM({
    id: "eng5-comma-meaning", title: "Commas to make meaning clear", skill: "clarifying-comma", qw: "Which words are the", term: "clarifying comma",
    defn: "a comma that makes the meaning clear and avoids a misunderstanding",
    wdef: ["a comma that always ends a sentence", "a comma that replaces a missing letter"],
    wterm: ["an apostrophe", "a full stop"],
    rule: "Commas can make the meaning clear. A comma can show who is being spoken to, separate a list or mark where a phrase ends. The same words can mean different things with or without it.",
    ruleShort: "a comma can change or clarify the meaning, as in Let's eat, Grandma",
    ruleFact: "Commas can clarify meaning or avoid ambiguity. Let's eat, Grandma means something different from Let's eat Grandma (National Curriculum, Appendix 2, Year 5).",
    ex: "A comma can change who is spoken to or what a sentence is about.",
    SRC: ENC2SRC("use of commas to clarify meaning or avoid ambiguity; glossary entries for comma and ambiguity"),
    yes: [
      ["Let's eat [,] Grandma.", "Grandma", "Nobody", "The cook", "Let's eat, Grandma. Who is being spoken to?"],
      ["Let's eat Grandma.", "Grandma", "Dinner", "A cake", "Let's eat Grandma. What are we going to eat?"],
      ["Call me [,] Dad.", "Dad", "Me", "Nobody", "Call me, Dad. Who is being spoken to?"],
      ["Call me Dad.", "Dad", "Sir", "Mum", "Call me Dad. What name should you call me?"],
      ["Thank you [,] Ana.", "Ana", "Nobody", "You", "Thank you, Ana. Who is being thanked?"],
      ["Sit down [,] boys and girls.", "boys and girls", "the teacher", "nobody", "Sit down, boys and girls. Who is being spoken to?"],
      ["While we were eating [,] the dog barked.", "While we were eating", "the dog barked", "were eating the dog", "While we were eating, the dog barked. Which words come before the comma?"],
      ["I bought apples [,] pears and plums.", "Three", "Two", "One", "I bought apples, pears and plums. How many kinds of fruit did I buy?"],
      ["After lunch [,] we went out.", "After lunch", "we went out", "went out", "After lunch, we went out. Which words come before the comma?"],
      ["Mum [,] can I go out?", "Mum", "I", "Nobody", "Mum, can I go out? Who is being spoken to?"]
    ],
    no: ["We went home.", "The dog slept all day.", "I like red apples.", "She ran to school.", "The sun is hot.", "Tom ate his lunch.", "We play in the park.", "The bus is late."],
    builds: [
      ["Build a sentence that speaks to Grandma.", "Let's eat, Grandma.", "the"],
      ["Build a sentence that speaks to Dad.", "Call me, Dad.", "the"],
      ["Build a sentence with a list.", "I bought apples, pears and plums.", "cheese"],
      ["Build a sentence with a comma after an opening phrase.", "After lunch, we went out.", "before"],
      ["Build a sentence that speaks to Ana.", "Thank you, Ana.", "very"],
      ["Build a sentence that speaks to Mum.", "Mum, can I go out?", "dad"]
    ],
    fixes: [
      ["Let's eat, Grandma.", "Let's eat Grandma.", "Let's, eat Grandma."],
      ["Call me, Dad.", "Call, me Dad.", "Call me Dad,."],
      ["After lunch, we went out.", "After, lunch we went out.", "After lunch we, went out."],
      ["Thank you, Ana.", "Thank, you Ana.", "Thank you Ana,."]
    ],
    claims: [
      ["Mei says: a comma can change the meaning of a sentence.", "Is Mei right?", "Yes. Let's eat, Grandma means something different from Let's eat Grandma", "No. Commas never change the meaning|oc", "No. Commas only make writing look neat|oc", "Commas can clarify meaning or avoid ambiguity."],
      ["Sam says: in Call me, Dad the comma shows Dad is being spoken to.", "Is Sam right?", "Yes. The comma marks the person addressed", "No. It shows Dad is the thing being called|fc", "No. It shows the sentence is a list|ts", "The comma separates the name of the person being spoken to."],
      ["Ali says: ambiguity means a sentence can be read in more than one way.", "Is Ali right?", "Yes. A comma can help avoid it", "No. It means a sentence has no verb|ts", "No. It means a sentence is too long|ts", "Ambiguity means more than one meaning is possible. Commas can help avoid it."]
    ]
  });
  EGRAM({
    id: "eng5-linking", title: "Linking ideas with adverbials of time, place and number", skill: "linking-adverbial", qw: "Which word or words are the", term: "linking adverbial",
    defn: "a word or phrase that links ideas by time, place or number, such as then, later, nearby or secondly",
    wdef: ["a word that names a person or place", "a word that shows who owns something"],
    wterm: ["a noun", "a pronoun"],
    rule: "A linking adverbial joins ideas inside a paragraph or between paragraphs. It can show time, such as later, place, such as nearby, or number, such as secondly.",
    ruleShort: "a linking adverbial such as later, nearby or secondly links ideas by time, place or number",
    ruleFact: "Linking adverbials show time, such as later, place, such as nearby, or number, such as secondly. They link ideas across paragraphs (National Curriculum, Appendix 2, Year 5).",
    ex: "A sentence with no linking word can still be correct but it is harder to follow.",
    SRC: ENC2SRC("devices to build cohesion within a paragraph and linking ideas across paragraphs using adverbials of time, place and number; glossary entries for cohesion and adverbial"),
    yes: [
      ["[Firstly,] we mixed the flour and eggs.", "Firstly", "mixed", "the flour"],
      ["[After that,] we poured the batter into a tin.", "After that", "poured", "into a tin"],
      ["[Later,] the cake came out of the oven.", "Later", "the cake", "oven"],
      ["[Nearby,] a river ran through the valley.", "Nearby", "a river", "the valley"],
      ["[Secondly,] the soldiers crossed the bridge.", "Secondly", "soldiers", "bridge"],
      ["[Meanwhile,] the children waited outside.", "Meanwhile", "the children", "waited outside"],
      ["[Then] we ate the cake.", "Then", "ate", "the cake"],
      ["[Next,] the water was heated.", "Next", "water", "heated"],
      ["[Thirdly,] the king signed the charter.", "Thirdly", "king", "signed"],
      ["[Later that day,] the storm arrived.", "Later that day", "the storm", "arrived"]
    ],
    no: ["We mixed the flour and eggs.", "The cake came out of the oven.", "A river ran through the valley.", "The soldiers crossed the bridge.", "The children waited outside.", "We ate the cake.", "The water was heated.", "The king signed the charter."],
    builds: [
      ["Build a sentence that starts with a time word.", "Later, the bell rang.", "nearby"],
      ["Build a sentence that starts with a place word.", "Nearby, a stream trickled.", "later"],
      ["Build a sentence that starts with a number word.", "Secondly, we need water.", "nearby"],
      ["Build a sentence that links to what came before.", "After that, we left.", "secondly"],
      ["Build a sentence that starts with a time word.", "Meanwhile, the children waited.", "nearby"],
      ["Build a sentence that starts with a number word.", "Thirdly, the king signed it.", "nearby"]
    ],
    fixes: [
      ["Later, the bell rang.", "Later the bell, rang.", "Later, the, bell rang."],
      ["Nearby, a stream trickled.", "Nearby a stream, trickled.", "Nearby, a, stream trickled."],
      ["Secondly, we need water.", "Secondly we need, water.", "Secondly, we, need water."],
      ["After that, we left.", "After that we, left.", "After, that we left."]
    ],
    claims: [
      ["Mei says: nearby is an adverbial of place that can link ideas.", "Is Mei right?", "Yes. It shows where", "No. It shows when|ts", "No. It shows how many|ts", "Adverbials of place such as nearby can link ideas."],
      ["Sam says: secondly is an adverbial of number.", "Is Sam right?", "Yes. It puts ideas in order", "No. It shows place|ts", "No. It shows time only|ts", "Adverbials of number such as firstly and secondly link ideas in order."],
      ["Ali says: later is an adverbial of place.", "Is Ali right?", "No. Later is an adverbial of time", "Yes. It shows where|ts", "Yes. It shows how many|ts", "Later is an adverbial of time."]
    ]
  });
  EGRAM({
    id: "eng5-verb-suffix", title: "Verbs made with -ate, -ise and -ify", skill: "suffix-verb", qw: "Which word is the", term: "verb made with a suffix",
    defn: "a verb made from a noun or adjective by adding -ate, -ise or -ify",
    wdef: ["a noun made from a verb by adding -ness", "an adjective made by adding -ful"],
    wterm: ["a noun suffix", "an adjective prefix"],
    rule: "Some nouns and adjectives can be turned into verbs by adding a suffix. The suffixes are -ate, -ise and -ify. Modern becomes modernise, active becomes activate and simple becomes simplify.",
    ruleShort: "the suffixes -ate, -ise and -ify turn nouns or adjectives into verbs",
    ruleFact: "The suffixes -ate, -ise and -ify convert nouns or adjectives into verbs, such as activate, modernise and simplify (National Curriculum, Appendix 2, Year 5).",
    ex: "Not every word ending in -ate, -ise or -ify is a verb made from a noun or adjective.",
    SRC: ENC2SRC("converting nouns or adjectives into verbs using suffixes such as -ate, -ise and -ify; glossary entries for suffix and verb"),
    yes: [
      ["We must [activate] the alarm.", "activate", "alarm", "must"],
      ["Please [modernise] the old kitchen.", "modernise", "kitchen", "old"],
      ["They want to [simplify] the rules.", "simplify", "rules", "want"],
      ["The teacher will [motivate] the team.", "motivate", "team", "teacher"],
      ["I must [apologise] for being late.", "apologise", "late", "must"],
      ["Cold air will [solidify] the wax.", "solidify", "wax", "air"],
      ["Please [memorise] the poem.", "memorise", "poem", "Please"],
      ["The storm will [intensify] overnight.", "intensify", "storm", "overnight"],
      ["Please [hyphenate] the word correctly.", "hyphenate", "word", "correctly"],
      ["Scientists [classify] animals into groups.", "classify", "animals", "groups"]
    ],
    no: ["We must switch on the alarm.", "Please paint the old kitchen.", "They want to change the rules.", "The teacher will help the team.", "I must say sorry for being late.", "Cold air will harden the wax.", "Please learn the poem.", "The storm will grow overnight."],
    builds: [
      ["Build a sentence about an alarm.", "We must activate the alarm.", "activise activify"],
      ["Build a sentence about a kitchen.", "Please modernise the old kitchen.", "modernate modernify"],
      ["Build a sentence about rules.", "They want to simplify the rules.", "simplate simplise"],
      ["Build a sentence about a poem.", "Please memorise the poem.", "memorate memorify"],
      ["Build a sentence about being late.", "I must apologise for being late.", "apologate apologify"],
      ["Build a sentence about wax.", "Cold air will solidify the wax.", "solidate solidise"]
    ],
    fixes: [
      ["We must activate the alarm.", "We must activise the alarm.", "We must activify the alarm."],
      ["Please memorise the poem.", "Please memorate the poem.", "Please memorify the poem."],
      ["They want to simplify the rules.", "They want to simplate the rules.", "They want to simplise the rules."],
      ["I must apologise for being late.", "I must apologate for being late.", "I must apologify for being late."]
    ],
    claims: [
      ["Mei says: the suffix -ise can turn an adjective into a verb, such as modern into modernise.", "Is Mei right?", "Yes. It converts the adjective into a verb", "No. It turns verbs into nouns|ts", "No. It only works with nouns|oc", "The suffix -ise can convert adjectives or nouns into verbs."],
      ["Sam says: the suffix -ify turns a verb into a noun.", "Is Sam right?", "No. It turns a noun or adjective into a verb", "Yes. It makes nouns from verbs|ts", "Yes. It makes adjectives from nouns|ts", "The suffixes -ate, -ise and -ify convert nouns or adjectives into verbs."],
      ["Ali says: active plus -ate gives the verb activate.", "Is Ali right?", "Yes. The adjective active becomes a verb", "No. It gives an adverb|ts", "No. It gives a noun|ts", "Active plus -ate gives activate, a verb."]
    ]
  });
  EGRAM({
    id: "eng5-verb-prefix", title: "Verb prefixes: dis-, de-, mis-, over- and re-", skill: "prefix-verb", qw: "Which word is the", term: "verb with a prefix",
    defn: "a verb made by adding dis-, de-, mis-, over- or re- to the start of a verb",
    wdef: ["a verb made by adding -ly to the end of a verb", "a noun made by adding -ness to a verb"],
    wterm: ["a verb suffix", "an adverb"],
    rule: "A prefix goes at the start of a word to make a new word. The verb prefixes are dis-, de-, mis-, over- and re-. Dis- and mis- are negative, re- means again, over- means too much and de- means take away.",
    ruleShort: "a verb prefix such as dis-, de-, mis-, over- or re- is added at the start of a verb to change its meaning",
    ruleFact: "Verb prefixes such as dis-, de-, mis-, over- and re- are added at the start of a verb to make a new verb, as in overtake and disappear (National Curriculum, Appendix 2, Year 5).",
    ex: "A prefix changes the meaning but the root verb keeps its spelling.",
    SRC: ENC2SRC("verb prefixes such as dis-, de-, mis-, over- and re-; glossary entry for prefix"),
    yes: [
      ["Please [disconnect] the cable.", "disconnect", "cable", "Please"],
      ["We must [defrost] the freezer.", "defrost", "freezer", "must"],
      ["Do not [misspell] the word.", "misspell", "word", "Do not"],
      ["Do not [overcook] the rice.", "overcook", "rice", "Do not"],
      ["We will [rebuild] the wall.", "rebuild", "wall", "will"],
      ["Be careful not to [misplace] your keys.", "misplace", "keys", "careful"],
      ["Try not to [overfill] the bucket.", "overfill", "bucket", "Try"],
      ["I did not mean to [disobey] you.", "disobey", "mean", "you"],
      ["Scientists will [decode] the message.", "decode", "message", "Scientists"],
      ["Please [reread] the story.", "reread", "story", "Please"]
    ],
    no: ["Please plug in the cable.", "We must clean the freezer.", "Do not copy the word.", "Do not burn the rice.", "We will build the wall.", "Be careful with your keys.", "Try not to spill the bucket.", "Scientists will read the message."],
    builds: [
      ["Build a sentence about a cable.", "Please disconnect the cable.", "dislink misconnect"],
      ["Build a sentence about a freezer.", "We must defrost the freezer.", "disfrost misfrost"],
      ["Build a sentence about rice.", "Do not overcook the rice.", "discook mistcook"],
      ["Build a sentence about a wall.", "We will rebuild the wall.", "disbuild misbuild"],
      ["Build a sentence about keys.", "Be careful not to misplace your keys.", "displace deplace"],
      ["Build a sentence about a message.", "Scientists will decode the message.", "discode miscode"]
    ],
    fixes: [
      ["We must defrost the freezer.", "We must disfrost the freezer.", "We must misfrost the freezer."],
      ["Do not overcook the rice.", "Do not discook the rice.", "Do not decook the rice."],
      ["Please disconnect the cable.", "Please misconnect the cable.", "Please overconnect the cable."],
      ["We will rebuild the wall.", "We will disbuild the wall.", "We will misbuild the wall."]
    ],
    claims: [
      ["Mei says: re- means again, as in rebuild.", "Is Mei right?", "Yes. Rebuild means build again", "No. Re- means not|ts", "No. Re- means too much|ts", "The prefix re- means again."],
      ["Sam says: mis- means too much.", "Is Sam right?", "No. Mis- means wrongly. Over- means too much", "Yes. Mis- means too much|ts", "Yes. Mis- means again|ts", "Mis- has a negative meaning, such as wrongly, as in misspell."],
      ["Ali says: dis- can mean not or the opposite, as in disobey.", "Is Ali right?", "Yes. Disobey means not obey", "No. Dis- means again|ts", "No. Dis- means too much|ts", "Dis- has a negative meaning."]
    ]
  });
})();
