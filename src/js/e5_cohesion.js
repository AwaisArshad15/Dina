// English grammar, Year 4: paragraphs and cohesion (pronoun or noun choice). 12 levels.
(function () {
  const SRC = ESRC([
    ["NC-APP2", "National Curriculum in England, English Appendix 2 (Year 4): use of paragraphs to organise ideas around a theme; appropriate choice of pronoun or noun within and across sentences to aid cohesion and avoid repetition", "https://assets.publishing.service.gov.uk/media/5a7d913aed915d3fb959486f/English_Appendix_2_-_Vocabulary_grammar_and_punctuation.pdf"],
    ["OAK-PAR", "Oak National Academy, Planning the diet section of a non-chronological report about tigers: related information is grouped into paragraphs and organised using a subheading; an introductory sentence explains what the paragraph is about; a paragraph is a section of writing indicated by a new line and an indentation; a paragraph has an introductory sentence, specific information and a linking sentence; referring to tigers using other nouns enhances text cohesion and avoids repetition; text cohesion is how a text flows", "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/the-aye-aye-or-wild-cats-non-chronological-report-504/lessons/planning-the-diet-section-of-a-non-chronological-report-about-tigers"],
    ["OAK-COH", "Oak National Academy, Exploring cohesive devices in non-chronological reports: text cohesion refers to how a text flows together to maintain the interest of the reader; cohesive devices connect information within and between sentences; fronted adverbials can show links between information in adjacent sentences, such as However, In addition to this, and As a result of this", "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/pandas-or-antarctic-animals-non-chronological-report-773/lessons/exploring-cohesive-devices-in-non-chronological-reports"]
  ]);
  defTopic({
    id: "eng4-cohesion", subject: "english", year: 4, strand: "Grammar", title: "Paragraphs and cohesion", status: "complete", sources: SRC,
    levels: [
      EL(1, "recognise", "what-a-paragraph-is", [
        EB("A paragraph is a section of writing that starts on a new line with an indent. Writers use paragraphs to group related information.", "[Tigers are carnivores.]", "A paragraph groups related ideas", { fact: "Related information is grouped into paragraphs (Oak National Academy).", words: [["paragraph", "a section of writing that starts on a new line with an indent"]], p: ["What does a paragraph group together?", ["Related information", "Every word", "Only questions"], 0, "A paragraph groups related information."] }),
        EB("The first line of a paragraph is indented, a small gap in from the margin. The indent shows that a new paragraph begins.", "[   ] Tigers are carnivores.", "The indent shows a new paragraph"),
        EB("A subheading can name what the paragraph is about. Diet is a subheading for a paragraph about what tigers eat.", "[Diet]", "A subheading names the theme", { p: ["What does a subheading do?", ["It names what the paragraph is about", "It ends the paragraph", "It joins two words"], 0, "A subheading names the theme."] })
      ], ESO("Paragraph job or not?", "Does it help organise ideas?", "Paragraph job", "Not a paragraph job", [["Group related ideas", 0], ["Start a new line", 0], ["Show a new theme", 0], ["Name a theme with a subheading", 0], ["Add a random word", 1], ["Join two verbs", 1], ["End a sentence", 1], ["Show the owner", 1]]), EQ([
        ["What is a paragraph?", "A section of writing that starts on a new line with an indent", "A single word|ts", "A mark that ends a sentence|ts", "A paragraph is a section of writing.", "OAK-PAR"],
        ["What does a paragraph organise?", "Ideas around a theme", "Words by length|ms", "Verbs by tense|ms", "Paragraphs organise ideas around a theme.", "NC-APP2"],
        ["What can a subheading show?", "What the paragraph is about", "Who wrote it|ms", "How long it is|ms", "A subheading names the theme.", "OAK-PAR"],
        ["How can you see a new paragraph begins?", "It starts on a new line with an indent", "It starts with a capital letter only|ms", "It ends with a comma|ms", "A new line and an indent show it.", "OAK-PAR"]
      ])),
      EL(2, "apply", "open-with-an-intro", [
        EB("An introductory sentence explains what the paragraph is about. For a paragraph about food, begin with: Tigers are carnivores.", "[Tigers are carnivores.]", "Introductory sentence", { fact: "An introductory sentence explains what the paragraph is about (Oak National Academy).", words: [["introductory sentence", "the sentence that tells the reader what the paragraph is about"]] }),
        EB("After it comes specific information. Specific means clear, exact and particular, like Tigers eat deer, birds, fish and boar.", "Tigers eat [deer, birds, fish and boar].", "Specific information", { words: [["specific", "clear, exact and particular"]] }),
        EB("So a good paragraph starts by telling the reader the theme, then gives exact details.", "[Tigers are carnivores.] Tigers eat deer, birds, fish and boar.", "Theme first, then detail", { p: ["Which sentence is the introductory sentence?", ["Tigers are carnivores.", "Tigers eat deer, birds, fish and boar.", "Both of them"], 0, "It tells us what the paragraph is about."] })
      ], EBD("Build a paragraph start", "Write the introductory sentence.", [
        ["Write an introductory sentence about what tigers eat.", "Tigers are carnivores.", "Deer"],
        ["Write a specific sentence about their food.", "Tigers eat deer, birds, fish and boar.", "Carnivores"]
      ]), EQ([
        ["What does an introductory sentence do?", "It explains what the paragraph is about", "It ends the text|ms", "It lists every fact|ms", "It tells the reader the theme.", "OAK-PAR"],
        ["Which is specific information?", "Tigers eat deer, birds, fish and boar.", "Tigers are interesting.|ms", "Animals exist.|ms", "Specific means clear, exact and particular.", "OAK-PAR"],
        ["Which sentence would introduce a paragraph about tiger food?", "Tigers are carnivores.", "Tigers' striped fur camouflages them.|ms", "Tigers jump 10 metres.|ms", "It fits the diet theme.", "OAK-PAR"],
        ["What does specific mean?", "Clear, exact and particular", "Long and loud|ts", "General and vague|ts", "Specific information is exact.", "OAK-PAR"],
        ["What does a paragraph organise ideas around?", "A theme", "A full stop|ms", "A verb|ms", "Paragraphs organise ideas around a theme.", "NC-APP2", true]
      ])),
      EL(3, "predict", "what-comes-next", [
        EB("A paragraph has parts in an order. First comes the introductory sentence. Then specific information. Then a linking sentence.", "[Tigers are carnivores.]", "1 Introductory sentence", { fact: "A paragraph has an introductory sentence, specific information and a linking sentence (Oak National Academy)." }),
        EB("The linking sentence connects this paragraph to the next idea. It sits at the end.", "[Next, let us see where tigers live.]", "3 Linking sentence"),
        EB("Predict the part. If the sentence gives exact facts, it is specific information, in the middle.", "[Tigers eat deer, birds, fish and boar.]", "2 Specific information")
      ], EPR("What part is it?", [
        ["Read: Tigers are carnivores. Which part of the paragraph is it?", "[Tigers are carnivores.]", "First sentence", "Part: [introductory sentence]", "Introductory", ["Which part is Tigers are carnivores?", ["Introductory sentence", "Specific information", "Linking sentence"], 0, "It tells us the theme."]],
        ["Read: Tigers eat deer, birds, fish and boar. Which part is it?", "[Tigers eat deer, birds, fish and boar.]", "Middle sentence", "Part: [specific information]", "Specific", ["Which part is Tigers eat deer, birds, fish and boar?", ["Specific information", "Introductory sentence", "Linking sentence"], 0, "It gives exact facts."]],
        ["Read: Next, let us see where tigers live. Which part is it?", "[Next, let us see where tigers live.]", "Last sentence", "Part: [linking sentence]", "Linking", ["Which part is Next, let us see where tigers live?", ["Linking sentence", "Introductory sentence", "Specific information"], 0, "It leads to the next paragraph."]]
      ]), EQ([
        ["Which part of a paragraph comes first?", "The introductory sentence", "The linking sentence|wo", "The specific information|wo", "It tells the reader the theme.", "OAK-PAR"],
        ["Which part of a paragraph comes last?", "The linking sentence", "The introductory sentence|wo", "The specific information|wo", "It leads to the next idea.", "OAK-PAR"],
        ["Which part gives exact facts?", "The specific information", "The introductory sentence|tp", "The linking sentence|tp", "Specific information is exact.", "OAK-PAR"],
        ["What is the correct order?", "Introductory sentence, specific information, linking sentence", "Linking sentence, introductory sentence, specific information|wo", "Specific information, linking sentence, introductory sentence|wo", "That is the order in the paragraph.", "OAK-PAR"],
        ["What is a paragraph?", "A section of writing that starts on a new line with an indent", "A single word|ts", "A mark that ends a sentence|ts", "A paragraph is a section of writing.", "OAK-PAR", true]
      ])),
      EL(4, "diagnose", "spot-the-repeat", [
        EB("Repeating the same noun again and again makes writing clunky. Tigers are carnivores. Tigers eat deer. Tigers also eat fish.", "[Tigers] are carnivores. [Tigers] eat deer. [Tigers] also eat fish.", "Too much repeating", { fact: "Using other nouns enhances text cohesion and avoids repetition (Oak National Academy)." }),
        EB("Swap the later nouns for a pronoun. Tigers are carnivores. They eat deer. They also eat fish.", "Tigers are carnivores. [They] eat deer. [They] also eat fish.", "A pronoun replaces the noun", { words: [["pronoun", "a word that takes the place of a noun"]] }),
        EB("Check the pronoun matches. Tigers is plural, so they fits. A tiger is singular, so it fits.", "A tiger sleeps. [It] wakes at night.", "Match singular and plural", { p: ["Which fits: Tigers hunt. ___ hunt at night.", ["They", "It", "He"], 0, "Tigers is plural, so they."] })
      ], EEX("Fix the repeat", "Which words repeat?", [
        ["Look at: Tigers are carnivores. Tigers eat deer. Tigers eat fish.", [
          ["Which word repeats?", "Tigers", "eat|wp", "fish|wp", "Tigers is repeated at the start of each sentence."],
          ["Which pronoun can replace the repeats?", "They", "It|wp", "He|wp", "Tigers is plural, so they."],
          ["Replacing a repeat helps...", "the text flow", "make the text longer|ms", "remove the theme|ms", "It improves cohesion."],
          ["The first sentence keeps the noun because...", "the reader needs to know who we mean", "pronouns are never allowed|oc", "it is a question|ms", "The noun comes first, then pronouns refer to it."]] ],
        ["Look at: The tiger slept. The tiger woke. The tiger ate.", [
          ["Which words repeat?", "The tiger", "slept|wp", "ate|wp", "The tiger starts each sentence."],
          ["Which pronoun can replace the repeats?", "It", "They|wp", "We|wp", "One tiger, so it."],
          ["Replacing a repeat helps...", "the text flow", "make the text longer|ms", "remove the theme|ms", "It improves cohesion."],
          ["The first sentence keeps the noun because...", "the reader needs to know who we mean", "pronouns are never allowed|oc", "it is a question|ms", "The noun comes first, then pronouns refer to it."]] ]
      ]), EQ([
        ["Why is Tigers are carnivores. Tigers eat deer. Tigers eat fish. clunky?", "The word Tigers repeats too much", "It has no verbs|ms", "It has no nouns|ms", "Repetition makes it clunky.", "OAK-PAR"],
        ["Which pronoun replaces Tigers in the second sentence?", "They", "It|wp", "She|wp", "Tigers is plural.", "NC-APP2"],
        ["Which pronoun replaces The tiger in the second sentence?", "It", "They|wp", "We|wp", "One tiger, so it.", "NC-APP2"],
        ["What does a pronoun do?", "Takes the place of a noun", "Shows an action|ts", "Describes a verb|ts", "A pronoun replaces a noun.", "NC-APP2"],
        ["Which part of a paragraph comes first?", "The introductory sentence", "The linking sentence|wo", "The specific information|wo", "It tells the reader the theme.", "OAK-PAR", true]
      ])),
      EL(5, "classify", "noun-pronoun-or-other-noun", [
        EB("There are three ways to refer to something again. Use the noun, use a pronoun, or use a different noun.", "[Tigers] ... [They] ... [The big cats]", "Three ways", { fact: "Referring to tigers using other nouns enhances text cohesion and avoids repetition (Oak National Academy)." }),
        EB("A pronoun is short and quick. They takes the place of tigers.", "Tigers hunt. [They] hunt at night.", "Pronoun"),
        EB("A different noun adds new detail. The big cats names tigers in a new way.", "Tigers hunt. [The big cats] hunt at night.", "Different noun", { p: ["Which is a different noun for tigers?", ["the big cats", "they", "hunt"], 0, "It names tigers in another way."] })
      ], ESON("Which way?", "Noun, pronoun, or a different noun?", ["Same noun", "Pronoun", "Different noun"], [
        ["Tigers", 0], ["The tiger", 0], ["They", 1], ["It", 1], ["The big cats", 2], ["These animals", 2]
      ]), EQ([
        ["Which word is a pronoun for tigers?", "They", "The big cats|tp", "Tigers|tp", "They takes the place of the noun.", "NC-APP2"],
        ["Which is a different noun for tigers?", "The big cats", "They|tp", "It|tp", "It names tigers a new way.", "OAK-PAR"],
        ["Which pronoun replaces The tiger?", "It", "They|wp", "We|wp", "One tiger, so it.", "NC-APP2"],
        ["Why use a different noun such as the big cats?", "It avoids repetition and adds detail", "It removes the theme|ms", "It makes the paragraph shorter|ms", "Other nouns enhance cohesion.", "OAK-PAR"],
        ["What does a pronoun do?", "Takes the place of a noun", "Shows an action|ts", "Describes a verb|ts", "A pronoun replaces a noun.", "NC-APP2", true]
      ])),
      EL(6, "compare", "which-reference", [
        EB("Compare three versions. Tigers hunt. Tigers rest. Then: Tigers hunt. They rest. Then: Tigers hunt. The big cats rest.", "Tigers hunt. [They] rest.", "Pronoun version", { m2: "Tigers hunt. [The big cats] rest." }),
        EB("The pronoun keeps it short. The other noun adds a little more. Both beat repeating Tigers.", "Tigers hunt. [They] rest.", "Both avoid repeating"),
        EB("But if the reader could be confused, use the noun. Check that they can only mean one thing.", "Tigers and deer ran. [They] hid.", "Could they be confused?", { p: ["In Tigers and deer ran. They hid, who is they?", ["It could mean either", "Only the tigers", "Only the deer"], 0, "Here the reference is unclear."] })
      ], EEX("Noun or pronoun?", "Which keeps it clear?", [
        ["Look at: Tigers hunt. They rest.", [
          ["They means...", "tigers", "deer|wp", "forests|wp", "They refers to the tigers."],
          ["The second sentence avoids...", "repeating Tigers", "using verbs|ms", "using nouns at all|ms", "A pronoun avoids repeating."],
          ["The reference is...", "clear", "unclear|oc", "missing|oc", "Only tigers came before."],
          ["The result is better...", "cohesion", "spelling|ms", "punctuation|ms", "It helps the text flow."]] ],
        ["Look at: Tigers and deer ran. They hid.", [
          ["They could mean...", "tigers or deer", "only tigers|oc", "only forests|oc", "Two plural nouns came before."],
          ["The reference is...", "unclear", "clear|oc", "missing|oc", "The reader cannot tell."],
          ["A clearer second sentence uses...", "a noun", "the same pronoun|oc", "no words|oc", "Name who hid."],
          ["The goal is clear...", "cohesion", "spelling|ms", "punctuation|ms", "Clear references help the text flow."]] ]
      ]), EQ([
        ["Which version avoids repeating Tigers?", "Tigers hunt. They rest.", "Tigers hunt. Tigers rest.|oc", "Tigers hunt. Tigers sleep.|oc", "The pronoun avoids repeating.", "NC-APP2"],
        ["Which version uses a different noun?", "Tigers hunt. The big cats rest.", "Tigers hunt. They rest.|tp", "Tigers hunt. Tigers rest.|tp", "The big cats is a different noun.", "OAK-PAR"],
        ["When should you use a noun instead of a pronoun?", "When the pronoun could be confusing", "Always|oc", "Never|oc", "Choose the one that is clear.", "NC-APP2"],
        ["In Tigers and deer ran. They hid, what is wrong?", "It is unclear who they refers to", "There are no verbs|ms", "They is a noun|ms", "The reference is unclear.", "NC-APP2"],
        ["Which word is a pronoun?", "They", "The big cats|tp", "Tigers|tp", "They takes the place of a noun.", "NC-APP2", true]
      ])),
      EL(7, "explain", "linking-sentences", [
        EB("Cohesion is how a text flows together and keeps the reader interested. Good paragraphs join up.", "[Tigers] eat meat. [They] hunt at night.", "Cohesion: flow", { fact: "Text cohesion refers to how a text flows together to maintain the interest of the reader (Oak National Academy).", words: [["cohesion", "how a text flows together"]] }),
        EB("A fronted adverbial can link adjacent sentences. However, shows a change. In addition to this, adds more.", "[However] , some tigers eat fish.", "However links sentences", { m2: "[In addition to this] , they eat boar." }),
        EB("And As a result of this shows cause. These words are cohesive devices because they connect information between sentences.", "[As a result of this] , they are strong.", "A cause link", { p: ["What do cohesive devices do?", ["Connect information", "Remove nouns", "End the text"], 0, "They connect information within and between sentences."] })
      ], EEX("What does the link do?", "Look at the linking words.", [
        ["Look at: Tigers eat deer. However, some eat fish.", [
          ["However shows...", "a change or contrast", "that more is added|ms", "a cause|ms", "However marks a contrast."],
          ["However is a...", "fronted adverbial", "pronoun|ts", "article|ts", "It starts the sentence and is followed by a comma."],
          ["It connects...", "two sentences", "two words in one sentence|wo", "two paragraphs only|wo", "It links adjacent sentences."],
          ["This helps the text...", "flow", "end|ms", "repeat|ms", "It improves cohesion."]] ],
        ["Look at: Tigers eat deer. In addition to this, they eat boar.", [
          ["In addition to this shows...", "more is added", "a contrast|ms", "a cause|ms", "It adds information."],
          ["In addition to this is a...", "fronted adverbial", "pronoun|ts", "article|ts", "It starts the sentence and is followed by a comma."],
          ["It connects...", "two sentences", "two words in one sentence|wo", "two paragraphs only|wo", "It links adjacent sentences."],
          ["This helps the text...", "flow", "end|ms", "repeat|ms", "It improves cohesion."]] ]
      ]), EQ([
        ["What is text cohesion?", "How a text flows together", "How long a text is|ms", "How many verbs it has|ms", "Cohesion is flow.", "OAK-COH"],
        ["What do cohesive devices do?", "Connect information within and between sentences", "Remove nouns|ms", "End the text|ms", "They connect information.", "OAK-COH"],
        ["Which is a fronted adverbial that links sentences?", "However,", "They|tp", "The big cats|tp", "However is followed by a comma.", "OAK-COH"],
        ["Which link shows a cause?", "As a result of this,", "However,|tp", "In addition to this,|tp", "It shows a result.", "OAK-COH"],
        ["Which part of a paragraph leads to the next idea?", "The linking sentence", "The introductory sentence|tp", "The specific information|tp", "It links on.", "OAK-PAR", true]
      ])),
      EL(8, "improve", "tidy-the-paragraph", [
        EB("Here is a clunky start. Tigers are carnivores. Tigers eat deer. Tigers eat fish. Tidy it by swapping repeats.", "Tigers are carnivores. [Tigers] eat deer. [Tigers] eat fish.", "Clunky", { m2: "Tigers are carnivores. [They] eat deer. [They] eat fish." }),
        EB("Try a different noun too. The big cats eat deer. They eat fish. Now there is variety.", "Tigers are carnivores. [The big cats] eat deer. [They] eat fish.", "Variety"),
        EB("Keep one clear noun at the start so the reader knows who we mean.", "[Tigers] are carnivores. [They] eat deer.", "Start clear")
      ], EBD("Improve the paragraph", "Swap the repeat for a pronoun or another noun.", [
        ["Replace the second Tigers with a pronoun.", "Tigers hunt. They rest.", "It"],
        ["Replace The tiger with a pronoun.", "The tiger slept. It woke.", "They"],
        ["Use a different noun for tigers.", "Tigers hunt. The big cats rest.", "It"]
      ]), EQ([
        ["Which version flows best?", "Tigers hunt. They eat deer.", "Tigers hunt. Tigers eat deer.|oc", "Tigers hunt. Tigers hunt.|oc", "The pronoun avoids repetition.", "NC-APP2"],
        ["Which sentence uses a different noun for tigers?", "The big cats eat fish.", "They eat fish.|tp", "Tigers eat fish.|tp", "The big cats names tigers anew.", "OAK-PAR"],
        ["Why keep a clear noun in the first sentence?", "So the reader knows who we mean", "So the text is shorter|ms", "So no pronouns are needed|ms", "The noun comes first.", "NC-APP2"],
        ["Which pronoun replaces the tiger in: The tiger slept. ___ woke?", "It", "They|wp", "We|wp", "One tiger, so it.", "NC-APP2"],
        ["Which word is a cohesive device?", "However,", "tiger|tp", "slept|tp", "However links sentences.", "OAK-COH", true]
      ])),
      EL(9, "evaluate", "true-or-false", [
        EB("Judge a claim. Someone says a pronoun must always replace a noun. Look at the clear example.", "Tigers and deer ran. [They] hid.", "Not always clear", { fact: "Writers choose a pronoun or a noun to keep the meaning clear and avoid repetition (National Curriculum)." }),
        EB("Someone says repeating a noun is never allowed. But sometimes the reader needs the noun to be sure who we mean.", "[Tigers] and deer ran. [Tigers] hid.", "Sometimes the noun is best"),
        EB("Judge by asking if the reference is clear and the text flows.", "Tigers hunt. [They] rest.", "Clear and flowing")
      ], ECL([
        ["Ali says: a pronoun must always replace a repeated noun.", "Is Ali right?", "No. The reader must stay clear who is meant", "Yes. Always|oc", "Yes. Nouns are never needed|oc", "Choose the clearest option.", "NC-APP2"],
        ["Mei says: other nouns such as the big cats can avoid repetition.", "Is Mei right?", "Yes. They enhance cohesion", "No. Only pronouns can|oc", "No. They make it worse always|oc", "Other nouns avoid repetition.", "OAK-PAR"],
        ["Sam says: a linking sentence goes at the start of a paragraph.", "Is Sam right?", "No. It goes at the end", "Yes. It goes first|oc", "Yes. It goes in the middle|oc", "The introductory sentence goes first.", "OAK-PAR"]
      ]), EQ([
        ["Which is true?", "Paragraphs organise ideas around a theme", "Paragraphs make text shorter|ms", "Paragraphs remove nouns|ms", "That is the Year 4 rule.", "NC-APP2"],
        ["Which sentence is a good introductory sentence?", "Tigers are carnivores.", "Next, see where tigers live.|ms", "However, they hide.|ms", "It tells us the theme.", "OAK-PAR"],
        ["Which is true about cohesion?", "It is how a text flows together", "It is the length of a text|ms", "It is the number of verbs|ms", "Cohesion is flow.", "OAK-COH"],
        ["Why might you repeat a noun?", "To keep a reference clear", "To make writing longer|ms", "To remove a theme|ms", "Clarity can need the noun.", "NC-APP2"],
        ["What does a pronoun replace?", "A noun", "A verb|ts", "A comma|ts", "A pronoun replaces a noun.", "NC-APP2", true]
      ])),
      EL(10, "transfer", "read-a-paragraph", [
        EB("Read a whole paragraph. Tigers are carnivores. They eat deer, birds, fish and boar. Next, we see where they live.", "[Tigers] are carnivores. [They] eat deer, birds, fish and boar.", "Find the cohesion", { m2: "[Next], we see where they live." }),
        EB("Find the intro first. Tigers are carnivores. It names the theme.", "[Tigers are carnivores.]", "Intro"),
        EB("Then the specific information and the link. Each does its job.", "[They eat deer, birds, fish and boar.]", "Specific")
      ], EPR("Find the part", [
        ["Read: Tigers are carnivores. They eat deer, birds, fish and boar. Next, we see where they live. Which sentence is the introductory sentence?", "[Tigers are carnivores.]", "First", "It is [introductory]", "Introductory sentence", ["Which is the introductory sentence?", ["Tigers are carnivores.", "They eat deer, birds, fish and boar.", "Next, we see where they live."], 0, "It names the theme."]],
        ["Same paragraph. Which word is a pronoun?", "[They] eat deer, birds, fish and boar.", "Second sentence", "It is [They]", "Pronoun", ["Which word is a pronoun?", ["They", "Tigers", "deer"], 0, "They replaces Tigers."]],
        ["Same paragraph. Which sentence is the linking sentence?", "[Next, we see where they live.]", "Last", "It is [linking]", "Linking sentence", ["Which is the linking sentence?", ["Next, we see where they live.", "Tigers are carnivores.", "They eat deer, birds, fish and boar."], 0, "It leads to the next idea."]]
      ]), EQ([
        ["In: Tigers are carnivores. They eat fish. Which word is a pronoun?", "They", "Tigers|wp", "fish|wp", "They replaces Tigers.", "NC-APP2"],
        ["In the same text, which sentence is the introductory sentence?", "Tigers are carnivores.", "They eat fish.|wp", "Next, see where they live.|wp", "It names the theme.", "OAK-PAR"],
        ["Which sentence in: Tigers hunt. However, some eat fish. links back to a contrast?", "However, some eat fish.", "Tigers hunt.|wp", "None of them|oc", "However marks a contrast.", "OAK-COH"],
        ["What does They refer to in: Tigers hunt. They rest?", "Tigers", "Rest|wp", "Hunt|wp", "They takes the place of Tigers.", "NC-APP2"],
        ["What is text cohesion?", "How a text flows together", "How long a text is|ms", "How many verbs it has|ms", "Cohesion is flow.", "OAK-COH", true]
      ])),
      EL(11, "justify", "say-why-it-flows", [
        EB("A good writer can say why a paragraph flows. Use the right words: pronoun, noun, introductory sentence, linking sentence.", "[They] eat deer.", "Use the right words", { fact: "A paragraph has an introductory sentence, specific information and a linking sentence (Oak National Academy)." }),
        EB("Say what the pronoun replaces. They replaces Tigers, so we avoid repeating Tigers.", "Tigers hunt. [They] rest.", "Say what it replaces"),
        EB("And say what the linking words do. However marks a contrast between sentences.", "[However] , some eat fish.", "Say what the link does")
      ], EEX("Say why", "Name the part and say its job.", [
        ["Why does this flow: Tigers hunt. They rest.", [
          ["They is a...", "pronoun", "noun|ts", "verb|ts", "It takes the place of a noun."],
          ["They replaces...", "Tigers", "rest|wp", "hunt|wp", "It refers back to Tigers."],
          ["This avoids...", "repetition", "all nouns|ms", "the theme|ms", "It stops Tigers repeating."],
          ["So the text...", "flows", "ends|ms", "repeats|ms", "That is cohesion."]] ],
        ["Why does this link: Tigers eat deer. However, some eat fish.", [
          ["However is a...", "fronted adverbial", "pronoun|ts", "article|ts", "It starts the sentence with a comma."],
          ["It shows...", "a contrast", "a cause|ms", "an addition|ms", "However marks a contrast."],
          ["It connects...", "adjacent sentences", "two words|wo", "two titles|wo", "It links information between sentences."],
          ["So the text...", "flows", "ends|ms", "repeats|ms", "That is cohesion."]] ]
      ]), EQ([
        ["Why is they a good choice in Tigers hunt. They rest?", "It avoids repeating Tigers", "It is a verb|ms", "It starts the paragraph|ms", "It replaces the noun.", "NC-APP2"],
        ["Why is the big cats a good choice for tigers?", "It avoids repetition and adds detail", "It removes the noun|ms", "It starts the paragraph|ms", "It is another noun.", "OAK-PAR"],
        ["Why does a paragraph begin with an introductory sentence?", "It tells the reader what the paragraph is about", "It lists all the facts|ms", "It ends the text|ms", "It names the theme.", "OAK-PAR"],
        ["Why use However between sentences?", "It shows a contrast", "It shows an owner|ms", "It shows a plural|ms", "It links information.", "OAK-COH"],
        ["What does a linking sentence do?", "Leads to the next idea", "Starts the theme|wo", "Gives all the facts|wo", "It sits at the end.", "OAK-PAR", true]
      ])),
      EL(12, "create", "write-a-cohesive-paragraph", [
        EB("Now write a paragraph. Start with an introductory sentence. Then give specific information. End with a linking sentence.", "[Tigers are carnivores.]", "Intro first"),
        EB("Swap repeats for a pronoun or another noun, so the text flows.", "Tigers eat deer. [They] eat fish too.", "Avoid repeating"),
        EB("Finish by linking forward. Next, we see where they live.", "[Next, we see where they live.]", "Link on")
      ], EBD("Write a paragraph", "Use the right part at the right place.", [
        ["Write an introductory sentence.", "Tigers are carnivores.", "They"],
        ["Write a specific sentence using a pronoun.", "They eat deer, birds, fish and boar.", "Tigers"],
        ["Write a linking sentence.", "Next, we see where they live.", "Carnivores"]
      ]), EQ([
        ["Which is the best introductory sentence for a paragraph about tiger food?", "Tigers are carnivores.", "Next, we see where they live.|ms", "They eat deer.|ms", "It names the theme.", "OAK-PAR"],
        ["Which is a specific sentence that uses a pronoun?", "They eat deer, birds, fish and boar.", "Tigers are interesting.|ms", "Next, we see where they live.|ms", "It gives exact facts.", "OAK-PAR"],
        ["Which is a good linking sentence?", "Next, we see where they live.", "Tigers are carnivores.|ms", "They eat boar.|ms", "It leads on.", "OAK-PAR"],
        ["Which pronoun replaces Tigers?", "They", "It|wp", "He|wp", "Tigers is plural.", "NC-APP2"],
        ["Which order is right?", "Introductory sentence, specific information, linking sentence", "Linking sentence, introductory sentence, specific information|wo", "Specific information, linking sentence, introductory sentence|wo", "That is the order.", "OAK-PAR", true]
      ]))
    ]
  });
})();
