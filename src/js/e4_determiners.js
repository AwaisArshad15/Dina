// English grammar, Year 4: determiners (articles, possessive pronouns, quantifiers, demonstratives). 12 levels.
(function () {
  const SRC = ESRC([
    ["NC-APP2", "National Curriculum in England, English Appendix 2: Year 4 terminology determiner, pronoun, possessive pronoun, adverbial; Year 3 use of the forms a or an according to whether the next word begins with a consonant or a vowel", "https://assets.publishing.service.gov.uk/media/5a7d913aed915d3fb959486f/English_Appendix_2_-_Vocabulary_grammar_and_punctuation.pdf"],
    ["OAK-DET1", "Oak National Academy, Determiners: articles and possessive pronouns review: a determiner is a word class that introduces a noun; determiners can be articles or possessive pronouns; articles show how specific a noun is and possessive pronouns show the owner; a determiner may be followed by an adjective or two before the noun; pupils may find it hard to connect the determiner to the noun when adjectives sit between them", "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/key-grammar-terminology-including-determiners-and-fronted-adverbials/lessons/determiners-articles-and-possessive-pronouns-review"],
    ["OAK-DET2", "Oak National Academy, Determiners: quantifiers and demonstratives: a quantifier shows how many of a noun; a demonstrative shows which noun is meant; examples are articles a, an, the, possessive pronouns my, your, their, demonstratives these, those, this and quantifiers many, some, a few; a demonstrative is only a determiner when it introduces a noun, so Pass me those has no determiner", "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/key-grammar-terminology-including-determiners-and-fronted-adverbials/lessons/determiners-quantifiers-and-demonstratives"]
  ]);
  defTopic({
    id: "eng4-determiners", subject: "english", year: 4, strand: "Grammar", title: "Determiners: the small words before nouns", status: "complete", sources: SRC,
    levels: [
      EL(1, "recognise", "spot-the-determiner", [
        EB("A determiner is a small word that introduces a noun. In the dog, the word the comes first and introduces the noun dog.", "[the] dog", "A determiner introduces a noun", { fact: "A determiner is a word that introduces a noun (Oak National Academy).", words: [["determiner", "a word that introduces a noun"], ["noun", "a naming word for a person, place or thing"]], p: ["What does a determiner introduce?", ["A noun", "A verb", "An adverb"], 0, "A determiner introduces a noun."] }),
        EB("Many words can be determiners. Look at our boat and some boats. Our and some each introduce a noun.", "[our] boat", "Our introduces boat", { m2: "[some] boats" }),
        EB("Words like run and quickly are not determiners. They do not introduce a noun.", "[the] dog [runs] [quickly]", "Only the introduces the noun", { p: ["Which word introduces the noun?", ["the", "runs", "quickly"], 0, "The comes before dog and introduces it."] })
      ], ESO("Determiner or not?", "Does it introduce a noun?", "Determiner", "Not a determiner", [["the", 0], ["our", 0], ["some", 0], ["this", 0], ["run", 1], ["quickly", 1], ["happy", 1], ["under", 1]]), EQ([
        ["What is a determiner?", "A word that introduces a noun", "A word that shows an action|ts", "A word that describes a verb|ts", "A determiner introduces a noun.", "OAK-DET1"],
        ["Which word class does a determiner introduce?", "Nouns", "Verbs|ts", "Adverbs|ts", "Determiners introduce nouns.", "OAK-DET1"],
        ["Which word is a determiner in the sentence: Our boat sank?", "Our", "boat|wp", "sank|wp", "Our introduces the noun boat.", "OAK-DET1"],
        ["Which word can act as a determiner?", "the", "low|wp", "as|wp", "The introduces a noun.", "OAK-DET1"]
      ])),
      EL(2, "apply", "use-a-an-the", [
        EB("The words a, an and the are called articles. They are a type of determiner.", "[a] cat, [an] owl, [the] moon", "Articles: a, an, the", { fact: "A, an and the are articles, a type of determiner (Oak National Academy).", words: [["article", "a determiner such as a, an or the"]] }),
        EB("Use a before a word that begins with a consonant sound. Use an before a vowel sound. So a cat but an owl.", "[a] cat and [an] owl", "A before consonants, an before vowels", { fact: "Use a or an depending on whether the next word begins with a consonant or a vowel (National Curriculum).", p: ["Which fits: ___ apple?", ["an", "a", "the apple an"], 0, "Apple begins with a vowel, so we use an."] }),
        EB("The shows we mean one particular thing. A or an means any one of them. The moon is the one in the sky.", "[the] moon", "The means one particular thing", { p: ["Which fits: ___ egg?", ["an", "a", "two"], 0, "Egg begins with a vowel."] })
      ], EBD("Build with an article", "Pick a, an or the. Then the noun.", [
        ["Build a sentence: one owl sat there.", "An owl sat there.", "A"],
        ["Build a sentence: a cat slept.", "A cat slept.", "An"],
        ["Build a sentence: the moon rose.", "The moon rose.", "A"]
      ]), EQ([
        ["Which is correct before the word umbrella?", "an umbrella", "a umbrella|wp", "the an umbrella|wp", "Umbrella begins with a vowel sound.", "NC-APP2"],
        ["Which is correct before the word dog?", "a dog", "an dog|wp", "an a dog|wp", "Dog begins with a consonant.", "NC-APP2"],
        ["What type of determiner are a, an and the?", "Articles", "Quantifiers|ts", "Demonstratives|ts", "A, an and the are articles.", "OAK-DET2"],
        ["Which article suggests one particular hospital?", "the", "a|wp", "an|wp", "The shows we mean a particular one.", "OAK-DET1", true],
        ["Which fits: ___ egg?", "an", "a|wp", "two|wp", "Egg begins with a vowel.", "NC-APP2"]
      ])),
      EL(3, "predict", "which-owner-word", [
        EB("A possessive pronoun is a determiner that shows who owns a noun. In my bag, the word my shows the bag belongs to me.", "[my] bag", "Possessive pronoun: who owns it", { fact: "A possessive pronoun is a type of determiner that shows who owns a noun (Oak National Academy).", words: [["possessive pronoun", "a determiner that shows who owns a noun"]] }),
        EB("The possessive pronouns include my, your, his, her, our and their. Each one shows a different owner.", "[our] boat", "Our shows we own it", { m2: "[their] boat" }),
        EB("Predict the owner word. If a girl owns the coat, we say her coat. If we all own it, we say our coat.", "[her] coat", "Her shows one girl owns it", { p: ["Which fits: the boys own the ball, so ___ ball?", ["their", "her", "my"], 0, "Many boys own it, so their."] })
      ], EPR("Which owner word?", [
        ["I own the bag. Which word fits? ___ bag.", "[my] bag", "Mine", "[my] bag", "Owner: me", ["Which fits: I own the bag, so ___ bag?", ["my", "your", "their"], 0, "I own it, so my."]],
        ["You own the book. Which word fits? ___ book.", "[your] book", "Yours", "[your] book", "Owner: you", ["Which fits: you own the book, so ___ book?", ["your", "my", "her"], 0, "You own it, so your."]],
        ["The children own the kite. Which word fits? ___ kite.", "[their] kite", "Theirs", "[their] kite", "Owners: they", ["Which fits: the children own the kite, so ___ kite?", ["their", "our", "his"], 0, "They own it, so their."]]
      ]), EQ([
        ["What does a possessive pronoun show?", "Who owns the noun", "How many there are|ms", "Which one is meant|ms", "It shows the owner.", "OAK-DET1"],
        ["Which is a possessive pronoun?", "their", "some|tp", "those|tp", "Their shows the owners.", "OAK-DET2"],
        ["Which word fits: the girl owns the coat, so ___ coat?", "her", "their|wp", "my|wp", "One girl owns it, so her.", "OAK-DET1"],
        ["Which word fits: we own the boat, so ___ boat?", "our", "your|wp", "his|wp", "We own it, so our.", "OAK-DET1"],
        ["What type of word is the in the dog?", "A determiner", "A verb|ts", "An adverb|ts", "The is an article, so a determiner.", "OAK-DET1", true]
      ])),
      EL(4, "diagnose", "fix-the-determiner", [
        EB("Check a and an first. An egg is right but a egg is not, because egg begins with a vowel.", "[an] egg", "An before a vowel", { p: ["Which is correct?", ["an egg", "a egg", "an a egg"], 0, "Egg begins with a vowel."] }),
        EB("Check the owner word too. If Mei owns the hat, we say her hat. His hat would be wrong.", "[her] hat", "Match the owner", { p: ["Mei owns the hat. Which is correct?", ["her hat", "his hat", "their hat"], 0, "Mei is one girl, so her."] }),
        EB("Last, check the determiner sits before its noun. The correct order is determiner then noun.", "[the] [dog]", "Determiner, then noun")
      ], EEX("Fix the determiner", "Check the first small word.", [
        ["Look at: She found a egg.", [
          ["Which word is wrong?", "a", "found|wp", "egg|wp", "A should be an before a vowel."],
          ["What should it be?", "an", "the an|wp", "two|wp", "Egg begins with a vowel."],
          ["Which type of determiner is it?", "An article", "A quantifier|ts", "A demonstrative|ts", "A, an and the are articles."],
          ["The corrected phrase is...", "an egg", "a egg|wp", "an a egg|wp", "An egg is correct."]] ],
        ["Look at: Mei lost his hat.", [
          ["Which word is wrong?", "his", "lost|wp", "hat|wp", "Mei is a girl so his does not fit."],
          ["What should it be?", "her", "their|wp", "our|wp", "One girl owns it, so her."],
          ["Which type of determiner is it?", "A possessive pronoun", "An article|ts", "A quantifier|ts", "It shows the owner."],
          ["The corrected phrase is...", "her hat", "his hat|wp", "their hat|wp", "Her hat is correct."]] ]
      ]), EQ([
        ["Which sentence is correct?", "I saw an owl.", "I saw a owl.|wp", "I saw the an owl.|wp", "Owl begins with a vowel sound.", "NC-APP2"],
        ["The boys own the ball. Which sentence is correct?", "Their ball is red.", "Her ball is red.|wp", "My ball is red.|wp", "Many boys own it, so their.", "OAK-DET1"],
        ["What is wrong with: We forgot a umbrella?", "A should be an", "Forgot should be forget|wp", "Nothing is wrong|oc", "Umbrella begins with a vowel sound.", "NC-APP2"],
        ["Which is the determiner in: My brother sang?", "My", "brother|wp", "sang|wp", "My introduces the noun brother.", "OAK-DET1"],
        ["Which is a determiner?", "the", "low|wp", "as|wp", "The introduces a noun.", "OAK-DET1", true]
      ])),
      EL(5, "classify", "four-kinds", [
        EB("Articles show how specific a noun is. A, an and the are articles.", "[the] boat", "Article", { fact: "Articles show how specific a noun is (Oak National Academy)." }),
        EB("A quantifier shows how many. Many boats, some boats and a few boats are quantifiers.", "[many] boats", "Quantifier: how many", { words: [["quantifier", "a determiner that shows how many"]], m2: "[a few] boats" }),
        EB("A demonstrative shows which noun we mean. This boat and those boats point to particular ones.", "[this] boat", "Demonstrative: which one", { words: [["demonstrative", "a determiner that shows which noun we mean"]], m2: "[those] boats" })
      ], ESON("Which kind?", "Article, owner, how many, or which one?", ["Article", "Possessive pronoun", "Quantifier", "Demonstrative"], [
        ["a", 0], ["the", 0], ["my", 1], ["their", 1], ["many", 2], ["some", 2], ["these", 3], ["those", 3]
      ]), EQ([
        ["What does a quantifier show?", "How many of a noun", "Who owns a noun|ms", "Which noun is meant|ms", "A quantifier shows the quantity.", "OAK-DET2"],
        ["What does a demonstrative show?", "Which noun is meant", "How many there are|ms", "Who owns the noun|ms", "A demonstrative shows which noun.", "OAK-DET2"],
        ["Which word is a quantifier?", "some", "these|tp", "my|tp", "Some shows how many.", "OAK-DET2"],
        ["Which word is a demonstrative?", "those", "many|tp", "their|tp", "Those shows which ones.", "OAK-DET2"],
        ["Which word is an article?", "an", "your|tp", "all|tp", "An is an article.", "OAK-DET2", true]
      ])),
      EL(6, "compare", "a-or-the", [
        EB("Compare Take me to the hospital with Take me to a hospital. The first means one hospital we both know.", "Take me to [the] hospital.", "One particular hospital", { fact: "Changing the article changes how specific the noun is (Oak National Academy)." }),
        EB("A hospital means any hospital. We do not have a specific one in mind.", "Take me to [a] hospital.", "Any hospital"),
        EB("So the article changes the meaning, not just the grammar. Choose it on purpose.", "[the] hospital  [a] hospital", "The is specific, a is not", { p: ["Which suggests no specific hospital in mind?", ["a hospital", "the hospital", "our hospital"], 0, "A means any one."] })
      ], EEX("The or a?", "One particular, or any?", [
        ["Look at: Take me to the hospital.", [
          ["The suggests...", "one particular hospital", "any hospital|ms", "no hospital|ms", "The shows a specific one."],
          ["The word the is a...", "determiner", "verb|ts", "adverb|ts", "It introduces the noun hospital."],
          ["It is an...", "article", "quantifier|ts", "demonstrative|ts", "The is an article."],
          ["Changing the to a suggests...", "no specific hospital", "one particular hospital|ms", "many hospitals|ms", "A means any one."]] ],
        ["Look at: Pass me a pencil.", [
          ["A suggests...", "any pencil", "one particular pencil|ms", "two pencils|ms", "A means any one."],
          ["The word a is a...", "determiner", "verb|ts", "adverb|ts", "It introduces the noun pencil."],
          ["It is an...", "article", "quantifier|ts", "demonstrative|ts", "A is an article."],
          ["Changing a to the suggests...", "one particular pencil", "any pencil|ms", "no pencil|ms", "The shows a specific one."]] ]
      ]), EQ([
        ["Which sentence suggests the speaker has one specific hospital in mind?", "Take me to the hospital.", "Take me to a hospital.|ms", "Take me to some hospital.|ms", "The shows a specific one.", "OAK-DET1"],
        ["What would using a instead of the in Take me to the hospital suggest?", "No specific hospital in mind", "A particular hospital|ms", "That the hospital is closed|ms", "A means any one.", "OAK-DET1"],
        ["Which article shows a noun is specific?", "the", "a|wp", "an|wp", "The shows a specific noun.", "OAK-DET1"],
        ["Which sentence asks for any book?", "Pass me a book.", "Pass me the book.|ms", "Pass me that book.|ms", "A means any one.", "OAK-DET1"],
        ["What does the word my in my coat show?", "Who owns it", "How many there are|ms", "Which one is meant|ms", "A possessive pronoun shows the owner.", "OAK-DET1", true]
      ])),
      EL(7, "explain", "adjectives-in-between", [
        EB("A determiner may be followed by an adjective, then the noun. In the old red barn, the is the determiner.", "[the] old red barn", "Adjectives can sit in between", { fact: "A determiner may be followed by an adjective or a pair of adjectives, then the noun (Oak National Academy)." }),
        EB("Find the noun first. Barn is the noun. Old and red describe it. The word before them that introduces it is the.", "the old red [barn]", "Find the noun first", { p: ["What is the noun in the old red barn?", ["barn", "old", "red"], 0, "Barn is the naming word."] }),
        EB("So the trick is to find the noun, then look back for the determiner that introduces it.", "[our] two [strong] [horses]", "Look back from the noun", { p: ["Which word is the determiner in our two strong horses?", ["our", "strong", "horses"], 0, "Our introduces the noun horses."] })
      ], EEX("Find the determiner", "Find the noun, then look back.", [
        ["Look at: The old red barn burned.", [
          ["The noun is...", "barn", "old|wp", "red|wp", "Barn is the naming word."],
          ["The determiner is...", "The", "old|wp", "burned|wp", "The introduces barn."],
          ["Old and red are...", "adjectives", "determiners|ts", "verbs|ts", "They describe the noun."],
          ["The determiner sits...", "before the adjectives", "after the noun|wo", "after the verb|wo", "It comes first."]] ],
        ["Look at: Our two strong horses galloped.", [
          ["The noun is...", "horses", "strong|wp", "galloped|wp", "Horses is the naming word."],
          ["The determiner is...", "Our", "strong|wp", "galloped|wp", "Our introduces horses."],
          ["Our is a...", "possessive pronoun", "article|ts", "demonstrative|ts", "It shows the owner."],
          ["The determiner sits...", "before the adjectives", "after the noun|wo", "after the verb|wo", "It comes first."]] ]
      ]), EQ([
        ["Which is the determiner in: The tall old oak fell?", "The", "tall|wp", "oak|wp", "The introduces the noun oak.", "OAK-DET1"],
        ["Which is the noun in: Her two kind sisters sang?", "sisters", "kind|wp", "two|wp", "Sisters is the naming word.", "OAK-DET1"],
        ["Why can adjectives make a determiner hard to spot?", "They sit between the determiner and the noun", "They replace the determiner|ms", "They remove the noun|ms", "Adjectives sit in between.", "OAK-DET1"],
        ["What is the best first step to find a determiner?", "Find the noun", "Find the verb|wo", "Count the words|wo", "Find the noun, then look back.", "OAK-DET1"],
        ["Which word is an article?", "an", "your|tp", "all|tp", "An is an article.", "OAK-DET2", true]
      ])),
      EL(8, "improve", "choose-the-better-word", [
        EB("A vague determiner can make writing unclear. Some dogs barked does not say how many.", "[Some] dogs barked.", "Vague", { m2: "[Four] dogs barked." }),
        EB("Swap in a more exact quantifier or owner word. Four dogs or our dogs say more.", "[Our] dogs barked.", "More exact"),
        EB("A demonstrative can point to the exact thing. That dog barked tells us which dog.", "[That] dog barked.", "Points to which one")
      ], EBD("Improve it", "Choose the determiner that is clearer.", [
        ["Say that the dogs belong to us.", "Our dogs barked.", "Some"],
        ["Point to the one dog over there.", "That dog barked.", "A"],
        ["Show that many boys own the kite.", "Their kite flew away.", "Her"]
      ]), EQ([
        ["Which determiner shows the dogs belong to us?", "our", "some|tp", "that|tp", "Our shows the owner.", "OAK-DET1"],
        ["Which determiner points to one particular dog?", "that", "some|tp", "our|tp", "That shows which one.", "OAK-DET2"],
        ["Which determiner says how many?", "many", "those|tp", "their|tp", "Many is a quantifier.", "OAK-DET2"],
        ["Which sentence tells us exactly whose kite it is?", "Their kite flew away.", "A kite flew away.|ms", "Some kite flew away.|ms", "Their shows the owners.", "OAK-DET1"],
        ["Which word shows which noun is meant?", "these", "some|tp", "an|tp", "These is a demonstrative.", "OAK-DET2", true]
      ])),
      EL(9, "evaluate", "true-or-false", [
        EB("Check a claim. Someone says whenever you see those or this it is a determiner. Look at Pass me those.", "Pass me [those].", "No noun follows", { fact: "A demonstrative is only a determiner when it introduces a noun (Oak National Academy)." }),
        EB("In Pass me those books, those introduces the noun books, so it is a determiner.", "Pass me [those] books.", "Those introduces books"),
        EB("In Pass me those, nothing follows. Those stands alone, so it is not a determiner there.", "Pass me [those].", "Not a determiner here")
      ], ECL([
        ["Ali says: in Pass me those, the word those is a determiner.", "Is Ali right?", "No. It does not introduce a noun", "Yes. Those is always a determiner|oc", "Yes. It is an article|oc", "A demonstrative only counts when it introduces a noun.", "OAK-DET2"],
        ["Mei says: in Pass me those books, the word those introduces a noun.", "Is Mei right?", "Yes. Those introduces books", "No. Books introduces those|oc", "No. Those is a verb|oc", "Those introduces the noun books.", "OAK-DET2"],
        ["Sam says: a determiner always comes straight before its noun.", "Is Sam right?", "No. Adjectives can sit in between", "Yes. Nothing can sit in between|oc", "Yes. It comes after the noun|oc", "A determiner can be followed by adjectives.", "OAK-DET1"]
      ]), EQ([
        ["In which sentence is the word those a determiner?", "Pass me those pieces of paper.", "Pass me those.|tp", "Take those.|tp", "Those introduces the noun pieces.", "OAK-DET2"],
        ["Which sentence has a determiner that is a demonstrative?", "Send me that letter.", "Pass me those.|tp", "Send me one.|tp", "That introduces the noun letter.", "OAK-DET2"],
        ["Which word is NOT a determiner in: Pass me those?", "those", "me|wp", "Pass|wp", "Nothing follows those, so it is not introducing a noun.", "OAK-DET2"],
        ["What must a determiner do?", "Introduce a noun", "End a sentence|ms", "Show an action|ms", "A determiner introduces a noun.", "OAK-DET1"],
        ["Which is a quantifier?", "some", "these|tp", "my|tp", "Some shows how many.", "OAK-DET2", true]
      ])),
      EL(10, "transfer", "spot-in-a-sentence", [
        EB("Now find determiners in real sentences. Read: I bought these flowers for you.", "I bought [these] flowers for you.", "These: demonstrative", { m2: "I bought [some] flowers for you." }),
        EB("Compare with some flowers. Some is a quantifier. It says how many.", "I bought [some] flowers.", "Some: quantifier"),
        EB("And in Put your books away, your is a possessive pronoun. It shows whose books.", "Put [your] books away.", "Your: possessive pronoun")
      ], EPR("Which kind is it?", [
        ["Read: I want these shoes. What kind of determiner is these?", "I want [these] shoes.", "These", "Kind: [demonstrative]", "Demonstrative", ["What kind is these?", ["Demonstrative", "Quantifier", "Article"], 0, "These shows which shoes."]],
        ["Read: We need some bread. What kind of determiner is some?", "We need [some] bread.", "Some", "Kind: [quantifier]", "Quantifier", ["What kind is some?", ["Quantifier", "Demonstrative", "Possessive pronoun"], 0, "Some shows how much."]],
        ["Read: Put your books away. What kind of determiner is your?", "Put [your] books away.", "Your", "Kind: [possessive pronoun]", "Possessive pronoun", ["What kind is your?", ["Possessive pronoun", "Article", "Quantifier"], 0, "Your shows the owner."]]
      ]), EQ([
        ["Which sentence contains a quantifier?", "We need some bread.", "I want these shoes.|tp", "Take those to the office.|tp", "Some is a quantifier.", "OAK-DET2"],
        ["Which sentence contains a demonstrative?", "I bought these flowers for you.", "I bought some flowers for you.|tp", "Put your books away.|tp", "These is a demonstrative.", "OAK-DET2"],
        ["Which sentence uses many as a quantifier?", "There are many shops nearby.", "I want these shoes.|tp", "Take those to the office.|tp", "Many is a quantifier.", "OAK-DET2"],
        ["Which determiner could fill: I opened ___ door?", "my", "me|wp", "run|wp", "My is a possessive pronoun that introduces door.", "OAK-DET1"],
        ["Which word shows who owns the books in: Put your books away?", "your", "books|wp", "away|wp", "Your shows the owner.", "OAK-DET1", true]
      ])),
      EL(11, "justify", "say-why-a-determiner", [
        EB("A good writer can say why. For these shoes, say: these is a determiner because it introduces the noun shoes.", "[these] shoes", "Say why", { fact: "A determiner introduces a noun (Oak National Academy)." }),
        EB("Then name the kind. These shows which shoes, so it is a demonstrative.", "[these] shoes", "Name the kind"),
        EB("Use the exact words determiner, noun and demonstrative. Using the right words shows you understand.", "[these] shoes", "Use the words")
      ], EEX("Say why", "Determiner, noun and kind.", [
        ["Look at: our two boats.", [
          ["Our is a determiner because...", "it introduces the noun boats", "it is the last word|ms", "it is a verb|ms", "A determiner introduces a noun."],
          ["Our is a...", "possessive pronoun", "quantifier|ts", "demonstrative|ts", "It shows the owner."],
          ["Two is describing...", "how many boats", "who owns them|ms", "which boat is meant|ms", "Two gives the number."],
          ["The noun is...", "boats", "our|wp", "two|wp", "Boats is the naming word."]] ],
        ["Look at: those old books.", [
          ["Those is a determiner because...", "it introduces the noun books", "it is the last word|ms", "it is a verb|ms", "A determiner introduces a noun."],
          ["Those is a...", "demonstrative", "article|ts", "possessive pronoun|ts", "It shows which books."],
          ["Old is an...", "adjective", "article|ts", "quantifier|ts", "It describes the noun."],
          ["The noun is...", "books", "those|wp", "old|wp", "Books is the naming word."]] ]
      ]), EQ([
        ["Why is my a determiner in my coat?", "It introduces the noun coat", "It is a verb|ms", "It comes last|ms", "A determiner introduces a noun.", "OAK-DET1"],
        ["Why is some a quantifier in some bread?", "It shows how much", "It shows who owns it|ms", "It shows which one|ms", "A quantifier shows the quantity.", "OAK-DET2"],
        ["Why is these a demonstrative in these flowers?", "It shows which flowers", "It shows how many|ms", "It shows who owns them|ms", "A demonstrative shows which noun.", "OAK-DET2"],
        ["Why is the an article?", "It shows how specific a noun is", "It shows who owns it|ms", "It shows an action|ms", "Articles show how specific a noun is.", "OAK-DET1"],
        ["What is a determiner?", "A word that introduces a noun", "A word that shows an action|ts", "A word that describes a verb|ts", "A determiner introduces a noun.", "OAK-DET1", true]
      ])),
      EL(12, "create", "write-with-determiners", [
        EB("Now write. Choose a determiner for each noun. Each kind does a different job.", "[the] map  [my] map  [many] maps  [this] map", "Four kinds, four jobs"),
        EB("Pick the kind that tells the reader what they need. Is it which one, whose, or how many?", "[this] map", "Which one?"),
        EB("Then check the sentence. The determiner sits before its noun, with any adjectives in between.", "[our] old [map]", "Determiner, adjectives, noun")
      ], EBD("Write with determiners", "Choose the right determiner each time.", [
        ["Write: show that the map belongs to us.", "Our map is old.", "Some"],
        ["Write: point to one particular map.", "That map is old.", "A"],
        ["Write: say there are a lot of maps.", "Many maps are old.", "Her"]
      ]), EQ([
        ["Which determiner shows how many maps?", "many", "those|tp", "their|tp", "Many is a quantifier.", "OAK-DET2"],
        ["Which determiner shows whose map it is?", "our", "some|tp", "that|tp", "Our is a possessive pronoun.", "OAK-DET1"],
        ["Which determiner points to one particular map?", "that", "some|tp", "our|tp", "That is a demonstrative.", "OAK-DET2"],
        ["Which sentence has a determiner before an adjective and a noun?", "The old map tore.", "Old maps tore.|wo", "Maps tore.|wo", "The introduces the noun, with old in between.", "OAK-DET1"],
        ["Which is an article?", "the", "your|tp", "all|tp", "The is an article.", "OAK-DET2", true]
      ]))
    ]
  });
})();
