// English grammar, Year 4: expanded noun phrases (adjectives, nouns and preposition phrases). 12 levels.
(function () {
  const SRC = ESRC([
    ["NC-ENG", "National Curriculum in England, English programmes of study key stages 1 and 2, Appendix 2: Year 2 expanded noun phrases for description and specification, for example the blue butterfly, plain flour, the man in the moon; Year 4 noun phrases expanded by the addition of modifying adjectives, nouns and preposition phrases, for example the strict maths teacher with curly hair", "https://assets.publishing.service.gov.uk/media/5a7de93840f0b62305b7f8ee/PRIMARY_national_curriculum_-_English_220714.pdf"],
    ["OAK-ENP", "Oak National Academy, Adjectives: expanded noun phrases: one adjective describes a noun and two adjectives describe it in more detail; two adjectives are listed with a comma; a list of two adjectives followed by a noun is an expanded noun phrase; a phrase is a group of words with no verb; pupils may think expanded noun phrases are full sentences; example the quick, brown fox", "https://www.thenational.academy/teachers/programmes/english-primary-ks1/units/word-class/lessons/adjectives-expanded-noun-phrases"]
  ]);
  defTopic({
    id: "eng4-enp", subject: "english", year: 4, strand: "Grammar", title: "Expanded noun phrases", status: "complete", sources: SRC,
    levels: [
      EL(1, "recognise", "phrase-or-sentence", [
        EB("A phrase is a group of words with no verb. An expanded noun phrase is a noun with extra words that tell us more. The blue butterfly is one.", "[the blue butterfly]", "An expanded noun phrase", { fact: "A phrase is a group of words with no verb (Oak National Academy).", words: [["phrase", "a group of words with no verb"], ["expanded", "stretched or grown"]], p: ["Does the blue butterfly have a verb?", ["No", "Yes", "Only sometimes"], 0, "It is a phrase, so it has no verb."] }),
        EB("Plain flour is one too. Plain tells us which kind of flour. The man in the moon is another. In the moon tells us which man.", "[plain flour]", "Description", { fact: "Expanded noun phrases give description and specification (National Curriculum).", m2: "[the man in the moon]" }),
        EB("An expanded noun phrase is not a full sentence. The butterfly flew is a sentence because it has a verb.", "[The butterfly flew.]", "A sentence has a verb", { p: ["Which one is a full sentence?", ["The butterfly flew.", "the blue butterfly", "plain flour"], 0, "It has the verb flew."] })
      ], ESO("Phrase or sentence?", "Is there a verb?", "Noun phrase (no verb)", "Sentence (has a verb)", [["the blue butterfly", 0], ["plain flour", 0], ["the man in the moon", 0], ["the strict maths teacher", 0], ["The butterfly flew.", 1], ["Flour spilled.", 1], ["The man waved.", 1], ["The teacher smiled.", 1]]), EQ([
        ["What is a phrase?", "A group of words with no verb", "A group of words with a verb|ts", "A single letter|ts", "A phrase has no verb.", "OAK-ENP"],
        ["Which is an expanded noun phrase?", "the blue butterfly", "The butterfly flew.|tp", "flew away|tp", "It is a noun with extra words and no verb.", "NC-ENG"],
        ["Which is a full sentence?", "The teacher smiled.", "the strict teacher|tp", "plain flour|tp", "It has the verb smiled.", "OAK-ENP"],
        ["What do the words in an expanded noun phrase do?", "Tell us more about the noun", "Show an action|ms", "End the sentence|ms", "They add description or detail.", "NC-ENG"]
      ])),
      EL(2, "apply", "stretch-a-noun", [
        EB("Start with a plain noun, like teacher. Now add an adjective that describes it: the strict teacher.", "the [strict] teacher", "Add an adjective", { fact: "A noun phrase can be expanded by modifying adjectives, nouns and preposition phrases (National Curriculum).", words: [["adjective", "a word that describes a noun"], ["modify", "to change or add to the meaning"]] }),
        EB("Add a noun that tells us the kind of teacher: the strict maths teacher. Maths is a noun that modifies teacher.", "the strict [maths] teacher", "Add a noun"),
        EB("Add a preposition phrase after the noun: the strict maths teacher with curly hair. With curly hair says more about the teacher.", "the strict maths teacher [with curly hair]", "Add a preposition phrase", { p: ["What does with curly hair do?", ["Adds detail about the teacher", "Shows an action", "Ends the sentence"], 0, "It tells us more about the teacher."] })
      ], EBD("Stretch the noun", "Build the phrase in order.", [
        ["Build a phrase: a blue butterfly.", "the blue butterfly", "flew"],
        ["Build a phrase: a teacher who is strict.", "the strict teacher", "smiled"],
        ["Build a phrase: a man in the moon.", "the man in the moon", "waved"]
      ]), EQ([
        ["Which word modifies the noun in: the strict teacher?", "strict", "the|wp", "teacher|wp", "Strict is an adjective that describes teacher.", "NC-ENG"],
        ["In the strict maths teacher, what kind of word is maths?", "A noun", "A verb|ts", "An adjective|ts", "Maths is a noun that modifies teacher.", "NC-ENG"],
        ["Which part is the preposition phrase in: the teacher with curly hair?", "with curly hair", "the teacher|wp", "teacher with|wp", "It starts with the preposition with.", "NC-ENG"],
        ["Which is a good expansion of the noun teacher?", "the strict maths teacher with curly hair", "teacher teacher|ms", "the teacher the|ms", "It adds adjectives, a noun and a preposition phrase.", "NC-ENG"],
        ["What is a phrase?", "A group of words with no verb", "A group of words with a verb|ts", "A single letter|ts", "A phrase has no verb.", "OAK-ENP", true]
      ])),
      EL(3, "predict", "what-does-it-add", [
        EB("Each added word does a job. An adjective like blue says what the butterfly looks like.", "the [blue] butterfly", "Adjective: what it is like", { fact: "Expanded noun phrases give description and specification (National Curriculum)." }),
        EB("A preposition phrase can say where or which one. The man in the moon is not just any man.", "the man [in the moon]", "Preposition phrase: which one"),
        EB("Predict the job. Plain flour: plain tells us which kind of flour.", "[plain] flour", "Which kind", { p: ["What does plain do in plain flour?", ["Tells us which kind", "Shows an action", "Ends the phrase"], 0, "It specifies the kind of flour."] })
      ], EPR("What is the job?", [
        ["Read: the blue butterfly. What does blue tell us?", "the [blue] butterfly", "Blue", "Job: [description]", "Description", ["What does blue tell us?", ["What the butterfly looks like", "Where it is", "How many there are"], 0, "It describes the butterfly."]],
        ["Read: plain flour. What does plain tell us?", "[plain] flour", "Plain", "Job: [which kind]", "Specification", ["What does plain tell us?", ["Which kind of flour", "What flour does", "Where flour is"], 0, "It specifies the kind."]],
        ["Read: the man in the moon. What does in the moon tell us?", "the man [in the moon]", "In the moon", "Job: [which man]", "Specification", ["What does in the moon tell us?", ["Which man", "What he is doing", "When he came"], 0, "It specifies which man."]]
      ]), EQ([
        ["What does the adjective blue do in the blue butterfly?", "Describes the butterfly", "Shows an action|ms", "Shows where it is|ms", "It describes the noun.", "NC-ENG"],
        ["What does plain do in plain flour?", "Tells us which kind of flour", "Shows an action|ms", "Ends the phrase|ms", "It specifies the kind.", "NC-ENG"],
        ["What does in the moon do in the man in the moon?", "Tells us which man", "Shows an action|ms", "Tells us when|ms", "It specifies the man.", "NC-ENG"],
        ["Which phrase tells us more about the noun fox?", "the quick, brown fox", "the fox|ms", "fox the|ms", "It adds two adjectives.", "OAK-ENP"],
        ["What is an expanded noun phrase?", "A noun with extra words that tell us more", "A sentence with a verb|ts", "A single noun|ts", "It stretches the noun.", "NC-ENG", true]
      ])),
      EL(4, "diagnose", "fix-the-phrase", [
        EB("Two adjectives before a noun are listed with a comma. The quick, brown fox is correct.", "the [quick] , [brown] fox", "A comma between two adjectives", { fact: "If two adjectives describe a noun they are listed with a comma (Oak National Academy)." }),
        EB("Check the order and the noun. The noun stays in the phrase. Fox the quick brown is jumbled.", "the quick, brown [fox]", "Keep the noun", { p: ["Which is correct?", ["the quick, brown fox", "the quick brown, fox", "the, quick brown fox"], 0, "The comma goes between the two adjectives."] }),
        EB("Check it is a phrase, not a sentence. Adding a verb makes a sentence: The quick, brown fox jumped.", "[The quick, brown fox] jumped.", "Add a verb to make a sentence")
      ], EEX("Fix the phrase", "Check the comma and the order.", [
        ["Look at: bright shining, star.", [
          ["Where is the comma wrong?", "after shining", "between bright and shining|wp", "before bright|wp", "The comma belongs between the two adjectives."],
          ["The two adjectives are...", "bright and shining", "shining and star|wp", "star only|wp", "Bright and shining describe star."],
          ["The noun is...", "star", "bright|wp", "shining|wp", "Star is the naming word."],
          ["The correct phrase is...", "bright, shining star", "bright shining, star|wp", "bright, shining, star|wp", "The comma goes between the adjectives."]] ],
        ["Look at: The quick, brown fox.", [
          ["Is it a full sentence?", "No. It has no verb", "Yes. It has a verb|ts", "Yes. It has a comma|ts", "A phrase has no verb."],
          ["What would make it a sentence?", "Adding a verb", "Adding a comma|ms", "Adding an adjective|ms", "A sentence needs a verb."],
          ["The two adjectives are...", "quick and brown", "the and fox|wp", "fox only|wp", "They describe the noun."],
          ["A correct sentence is...", "The quick, brown fox jumped.", "The quick brown, fox jumped.|wp", "The, quick brown fox jumped.|wp", "The comma sits between the adjectives."]] ]
      ]), EQ([
        ["Which has the comma in the correct place?", "bright, shining star", "bright shining, star|ap", "bright, shining, star|ap", "The comma goes between the two adjectives.", "OAK-ENP"],
        ["How many adjectives are in the quick, brown fox?", "Two", "One|wp", "Three|wp", "Quick and brown.", "OAK-ENP"],
        ["Why is the quick, brown fox not a full sentence?", "It has no verb", "It has no noun|ms", "It has a comma|ms", "A sentence needs a verb.", "OAK-ENP"],
        ["Which of these is a full sentence with a verb?", "The quick, brown fox jumped.", "the quick, brown fox|tp", "bright, shining star|tp", "It has the verb jumped.", "OAK-ENP"],
        ["What does a preposition phrase add in the man in the moon?", "Which man", "How many men|ms", "What he did|ms", "It specifies the man.", "NC-ENG", true]
      ])),
      EL(5, "classify", "three-ways-to-expand", [
        EB("There are three ways to expand a noun. Add an adjective, add a noun, or add a preposition phrase.", "the [strict] [maths] teacher [with curly hair]", "Three ways", { fact: "Noun phrases can be expanded by modifying adjectives, nouns and preposition phrases (National Curriculum)." }),
        EB("An adjective describes: strict, blue, plain. A noun that modifies tells the kind: maths teacher.", "the [strict] teacher  the [maths] teacher", "Adjective or noun"),
        EB("A preposition phrase comes after the noun: with curly hair, in the moon.", "the man [in the moon]", "After the noun", { words: [["preposition", "a word such as in, on or with that shows how things relate"]] })
      ], ESON("Which kind of modifier?", "Adjective, noun or preposition phrase?", ["Adjective", "Noun", "Preposition phrase"], [
        ["strict", 0], ["blue", 0], ["maths", 1], ["school", 1], ["with curly hair", 2], ["in the moon", 2]
      ]), EQ([
        ["What kind of word is strict in the strict teacher?", "An adjective", "A noun|tp", "A preposition phrase|tp", "It describes the noun.", "NC-ENG"],
        ["What kind of word is maths in the maths teacher?", "A noun", "An adjective|tp", "A preposition phrase|tp", "It is a noun that modifies teacher.", "NC-ENG"],
        ["Which is a preposition phrase?", "in the moon", "strict|tp", "maths|tp", "It starts with in.", "NC-ENG"],
        ["Where does a preposition phrase usually come?", "After the noun", "Before the noun|wo", "In the middle of a word|wo", "As in the man in the moon.", "NC-ENG"],
        ["What is a phrase?", "A group of words with no verb", "A group of words with a verb|ts", "A single letter|ts", "A phrase has no verb.", "OAK-ENP", true]
      ])),
      EL(6, "compare", "short-or-long", [
        EB("Compare three versions. The teacher. The strict teacher. The strict maths teacher with curly hair. Each tells us more.", "[the teacher]", "Plain noun", { m2: "[the strict maths teacher with curly hair]" }),
        EB("More words give more detail. But too many can make the sentence heavy. Choose the detail that helps.", "the [strict] [maths] teacher", "Pick useful detail"),
        EB("A shorter phrase can be better. Which teacher? The one with curly hair. That detail picks her out.", "the teacher [with curly hair]", "Which one?", { p: ["Which detail tells you which teacher?", ["with curly hair", "the", "teacher"], 0, "It picks the teacher out."] })
      ], EEX("Plain or expanded?", "How much does each version tell us?", [
        ["Compare: the teacher / the strict maths teacher.", [
          ["The second version tells us...", "more about the teacher", "less about the teacher|ms", "the same|ms", "It adds an adjective and a noun."],
          ["Which word adds the kind of teacher?", "maths", "the|wp", "teacher|wp", "Maths is a noun that modifies teacher."],
          ["Which word describes the teacher?", "strict", "the|wp", "maths|wp", "Strict is an adjective."],
          ["Both versions are...", "noun phrases", "sentences|ts", "verbs|ts", "Neither has a verb."]] ],
        ["Compare: the man / the man in the moon.", [
          ["The second version tells us...", "which man", "when he came|ms", "what he did|ms", "In the moon specifies the man."],
          ["Which part adds the detail?", "in the moon", "the|wp", "man|wp", "It is a preposition phrase."],
          ["It comes...", "after the noun", "before the noun|wo", "inside the noun|wo", "Preposition phrases follow the noun."],
          ["Both versions are...", "noun phrases", "sentences|ts", "verbs|ts", "Neither has a verb."]] ]
      ]), EQ([
        ["Which tells us the most about the teacher?", "the strict maths teacher with curly hair", "the teacher|ms", "a teacher|ms", "It has the most detail.", "NC-ENG"],
        ["Which detail helps pick out one particular man?", "in the moon", "the|wp", "man|wp", "It specifies the man.", "NC-ENG"],
        ["Which is a plain noun phrase?", "the teacher", "the strict maths teacher|tp", "the man in the moon|tp", "It has no extra words.", "NC-ENG"],
        ["What is the expanded version of flour?", "plain flour", "flour flour|ms", "the|ms", "Plain specifies the kind.", "NC-ENG"],
        ["How are two adjectives written before a noun?", "Listed with a comma", "With a full stop|ps", "With a question mark|ps", "Two adjectives are listed with a comma.", "OAK-ENP", true]
      ])),
      EL(7, "explain", "why-each-word", [
        EB("Explain what each word does. In the quick, brown fox, quick and brown describe, and fox is the noun.", "the [quick] , [brown] [fox]", "Describe and name"),
        EB("Say why the comma is there. Two adjectives describe the same noun, so they are listed with a comma.", "the quick [,] brown fox", "A list of two adjectives", { fact: "Two adjectives are listed with a comma (Oak National Academy)." }),
        EB("And say why it is a phrase. It has no verb, so it is a phrase and not a sentence.", "[the quick, brown fox]", "No verb: a phrase")
      ], EEX("Explain the phrase", "Say what each part does.", [
        ["Look at: the quick, brown fox.", [
          ["The comma is there because...", "two adjectives are listed", "the phrase has a verb|ms", "it ends the sentence|ms", "Two adjectives are listed with a comma."],
          ["Quick and brown...", "describe the fox", "name the fox|ms", "show an action|ms", "They are adjectives."],
          ["Fox is the...", "noun", "verb|ts", "adjective|ts", "It is the naming word."],
          ["It is a phrase because...", "it has no verb", "it has a comma|ms", "it is short|ms", "A phrase has no verb."]] ],
        ["Look at: the strict maths teacher with curly hair.", [
          ["Strict is a...", "describing word", "preposition|ts", "verb|ts", "It describes the teacher."],
          ["Maths is a...", "noun that modifies", "verb|ts", "full sentence|ts", "It tells the kind of teacher."],
          ["With curly hair is a...", "preposition phrase", "verb|ts", "full sentence|ts", "It starts with with."],
          ["It is a phrase because...", "it has no verb", "it has a comma|ms", "it is short|ms", "A phrase has no verb."]] ]
      ]), EQ([
        ["Why is there a comma in the quick, brown fox?", "Two adjectives are listed", "The phrase has a verb|ms", "It ends the sentence|ms", "Two adjectives are listed with a comma.", "OAK-ENP"],
        ["Why is the strict maths teacher a phrase?", "It has no verb", "It has a comma|ms", "It is short|ms", "A phrase has no verb.", "OAK-ENP"],
        ["What job does maths do in the maths teacher?", "Says what kind of teacher", "Shows an action|ms", "Ends the phrase|ms", "It is a modifying noun.", "NC-ENG"],
        ["What job does with curly hair do?", "Adds detail after the noun", "Shows an action|ms", "Begins the sentence|ms", "It is a preposition phrase.", "NC-ENG"],
        ["Which is an expanded noun phrase?", "the blue butterfly", "The butterfly flew.|tp", "flew away|tp", "It is a noun with extra words and no verb.", "NC-ENG", true]
      ])),
      EL(8, "improve", "make-it-vivid", [
        EB("Improve a plain noun. A dog is vague. A small, brown dog tells us more.", "a [small] , [brown] dog", "More detail", { m2: "a dog" }),
        EB("Add a preposition phrase to pick it out. A small, brown dog with a torn ear.", "a small, brown dog [with a torn ear]", "Pick it out"),
        EB("Check it is still a phrase. Add a verb only when you want a sentence.", "[A small, brown dog with a torn ear] barked.", "Add a verb for a sentence")
      ], EBD("Improve the noun", "Stretch it with description.", [
        ["Stretch the noun butterfly with a colour.", "the blue butterfly", "flew"],
        ["Stretch the noun dog with two adjectives.", "a small, brown dog", "barked"],
        ["Stretch the noun teacher with a preposition phrase.", "the teacher with curly hair", "smiled"]
      ]), EQ([
        ["Which expansion tells us the most about the dog?", "a small, brown dog with a torn ear", "a dog|ms", "the dog|ms", "It has two adjectives and a preposition phrase.", "NC-ENG"],
        ["Which has the comma in the right place?", "a small, brown dog", "a small brown, dog|ap", "a, small brown dog|ap", "The comma goes between the two adjectives.", "OAK-ENP"],
        ["Which is a phrase, not a sentence?", "a small, brown dog with a torn ear", "A small, brown dog barked.|tp", "The dog barked loudly.|tp", "It has no verb.", "OAK-ENP"],
        ["What does with a torn ear do?", "Picks out which dog", "Shows an action|ms", "Ends the phrase|ms", "It is a preposition phrase.", "NC-ENG"],
        ["What is a phrase?", "A group of words with no verb", "A group of words with a verb|ts", "A single letter|ts", "A phrase has no verb.", "OAK-ENP", true]
      ])),
      EL(9, "evaluate", "true-or-false", [
        EB("Judge a claim. Someone says an expanded noun phrase is a full sentence. Check for a verb.", "[the quick, brown fox]", "No verb here", { fact: "Pupils may think expanded noun phrases are full sentences, but they are phrases (Oak National Academy)." }),
        EB("Someone says the more words the better. But the best phrase gives detail the reader needs.", "the strict maths teacher with curly hair", "Useful detail"),
        EB("Judge by looking: does it have a noun, extra words that tell us more, and no verb?", "[plain flour]", "Noun, detail, no verb")
      ], ECL([
        ["Ali says: the quick, brown fox is a full sentence.", "Is Ali right?", "No. It has no verb", "Yes. It has a noun|oc", "Yes. It has a comma|oc", "A sentence needs a verb.", "OAK-ENP"],
        ["Mei says: in the man in the moon, in the moon tells us which man.", "Is Mei right?", "Yes. It specifies the man", "No. It shows an action|oc", "No. It is a verb|oc", "It is a preposition phrase that specifies.", "NC-ENG"],
        ["Sam says: an expanded noun phrase can only use adjectives.", "Is Sam right?", "No. It can use nouns and preposition phrases too", "Yes. Only adjectives|oc", "Yes. Only verbs|oc", "Adjectives, nouns and preposition phrases can all modify.", "NC-ENG"]
      ]), EQ([
        ["Which is true about an expanded noun phrase?", "It has no verb", "It always has a verb|ts", "It is always a full sentence|ts", "It is a phrase.", "OAK-ENP"],
        ["Which can expand a noun?", "An adjective, a noun or a preposition phrase", "Only a verb|oc", "Only a full stop|oc", "Those are the three ways.", "NC-ENG"],
        ["Which phrase includes a modifying noun?", "the maths teacher", "the strict teacher|tp", "the teacher with curly hair|tp", "Maths is a noun that modifies teacher.", "NC-ENG"],
        ["Which phrase includes a preposition phrase?", "the man in the moon", "plain flour|tp", "the blue butterfly|tp", "In the moon follows the noun.", "NC-ENG"],
        ["How are two adjectives listed?", "With a comma", "With a full stop|ps", "With a question mark|ps", "Two adjectives are listed with a comma.", "OAK-ENP", true]
      ])),
      EL(10, "transfer", "find-it-in-a-sentence", [
        EB("Now find the expanded noun phrase inside a sentence. In The strict maths teacher with curly hair smiled, the phrase is the subject.", "[The strict maths teacher with curly hair] smiled.", "Phrase inside a sentence"),
        EB("The verb smiled is outside the phrase. The phrase tells us who.", "The strict maths teacher with curly hair [smiled].", "The verb sits outside"),
        EB("Find the phrase by asking who or what the sentence is about.", "[The blue butterfly] landed.", "Who or what?")
      ], EPR("Find the phrase", [
        ["Read: The blue butterfly landed on a leaf. Which words are the expanded noun phrase?", "[The blue butterfly] landed on a leaf.", "First words", "Phrase: [The blue butterfly]", "The blue butterfly", ["Which is the expanded noun phrase?", ["The blue butterfly", "landed on", "on a leaf"], 0, "It is the noun with its description."]],
        ["Read: The quick, brown fox jumped. Which words are the expanded noun phrase?", "[The quick, brown fox] jumped.", "First words", "Phrase: [The quick, brown fox]", "The quick, brown fox", ["Which is the expanded noun phrase?", ["The quick, brown fox", "fox jumped", "jumped"], 0, "It is the noun with two adjectives."]],
        ["Read: The man in the moon waved. Which words are the expanded noun phrase?", "[The man in the moon] waved.", "First words", "Phrase: [The man in the moon]", "The man in the moon", ["Which is the expanded noun phrase?", ["The man in the moon", "waved", "in the moon waved"], 0, "It is the noun with its preposition phrase."]]
      ]), EQ([
        ["Which is the verb in: The blue butterfly landed?", "landed", "blue|wp", "butterfly|wp", "Landed is the verb.", "OAK-ENP"],
        ["Which is the noun phrase in: The blue butterfly landed?", "The blue butterfly", "landed|wp", "butterfly landed|wp", "It has no verb.", "NC-ENG"],
        ["Which sentence has a preposition phrase inside its noun phrase?", "The man in the moon waved.", "The blue butterfly landed.|tp", "Plain flour spilled.|tp", "In the moon follows the noun.", "NC-ENG"],
        ["Which sentence has two adjectives listed with a comma?", "The quick, brown fox jumped.", "The man in the moon waved.|tp", "Plain flour spilled.|tp", "Quick, brown are listed.", "OAK-ENP"],
        ["What does a preposition phrase do?", "Adds detail after the noun", "Shows an action|ms", "Ends the sentence|ms", "It follows and modifies the noun.", "NC-ENG", true]
      ])),
      EL(11, "justify", "say-why-it-is-expanded", [
        EB("A good writer can say why. The strict maths teacher with curly hair is an expanded noun phrase because it is a noun with extra words and no verb.", "[the strict maths teacher with curly hair]", "Say why"),
        EB("Name the parts. Strict is an adjective, maths is a noun and with curly hair is a preposition phrase.", "the [strict] [maths] teacher [with curly hair]", "Name the parts"),
        EB("Use the exact words noun, adjective, preposition phrase and phrase.", "[the quick, brown fox]", "Use the words")
      ], EEX("Say why", "Name the parts and the job.", [
        ["Why is it expanded: the man in the moon?", [
          ["It is a noun phrase because...", "it has no verb", "it has a verb|ms", "it has a comma|ms", "A phrase has no verb."],
          ["In the moon is a...", "preposition phrase", "verb|ts", "adjective|ts", "It starts with in."],
          ["It tells us...", "which man", "what he did|ms", "when he came|ms", "It specifies the man."],
          ["The noun is...", "man", "moon only|wp", "in|wp", "Man is the naming word."]] ],
        ["Why is it expanded: the strict maths teacher?", [
          ["It is a noun phrase because...", "it has no verb", "it has a verb|ms", "it has a comma|ms", "A phrase has no verb."],
          ["Strict is an...", "adjective", "verb|ts", "preposition|ts", "It describes the teacher."],
          ["Maths is a...", "noun that modifies", "verb|ts", "preposition|ts", "It tells the kind."],
          ["The head noun is...", "teacher", "maths|wp", "strict|wp", "Teacher is the main noun."]] ]
      ]), EQ([
        ["Why is the blue butterfly a phrase?", "It has no verb", "It has a colour|ms", "It is short|ms", "A phrase has no verb.", "OAK-ENP"],
        ["Why is blue called an adjective?", "It describes the noun", "It shows an action|ms", "It names a place|ms", "Adjectives describe nouns.", "NC-ENG"],
        ["Why is with curly hair a preposition phrase?", "It starts with a preposition", "It has a verb|ms", "It ends a sentence|ms", "With is the preposition.", "NC-ENG"],
        ["Why do two adjectives get a comma?", "They are listed", "They are verbs|ms", "They end a sentence|ms", "Two adjectives are listed with a comma.", "OAK-ENP"],
        ["What is an expanded noun phrase?", "A noun with extra words that tell us more", "A sentence with a verb|ts", "A single noun|ts", "It stretches the noun.", "NC-ENG", true]
      ])),
      EL(12, "create", "write-your-own", [
        EB("Write your own. Choose a noun. Then expand it with an adjective, a noun or a preposition phrase.", "the [giant] [oak] tree [by the river]", "Your own phrase"),
        EB("Add a verb to make a sentence. The giant oak tree by the river swayed.", "[The giant oak tree by the river] swayed.", "Phrase plus verb"),
        EB("Check the comma if you have two adjectives before the noun.", "the [tall] , [old] oak", "Comma check")
      ], EBD("Write expanded noun phrases", "Choose the best detail.", [
        ["Write a phrase: an oak tree with two adjectives.", "the tall, old oak", "swayed"],
        ["Write a phrase with a preposition phrase.", "the tree by the river", "swayed"],
        ["Write a phrase with a modifying noun.", "the school bus", "stopped"]
      ]), EQ([
        ["Which of these is an expanded noun phrase made with adjectives?", "the tall, old oak", "The oak swayed.|tp", "swayed gently|tp", "It is a noun with two adjectives and no verb.", "NC-ENG"],
        ["Which phrase has a modifying noun?", "the school bus", "the tall oak|tp", "the tree by the river|tp", "School is a noun that modifies bus.", "NC-ENG"],
        ["Which phrase has a preposition phrase?", "the tree by the river", "the tall oak|tp", "the school bus|tp", "By the river follows the noun.", "NC-ENG"],
        ["Which sentence includes an expanded noun phrase?", "The tall, old oak swayed.", "It swayed.|tp", "Swayed.|tp", "The tall, old oak is the phrase.", "NC-ENG"],
        ["How are two adjectives listed?", "With a comma", "With a full stop|ps", "With a question mark|ps", "Two adjectives are listed with a comma.", "OAK-ENP", true]
      ]))
    ]
  });
})();
