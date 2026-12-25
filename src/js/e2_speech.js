// English grammar, Year 4: punctuating direct speech. 12 levels.
(function () {
  const SRC = ESRC([
    ["NC-APP2", "National Curriculum in England, English Appendix 2 (Year 4): use of inverted commas and other punctuation to indicate direct speech, for example a comma after the reporting clause and end punctuation within inverted commas: The conductor shouted, \u201CSit down!\u201D", "https://assets.publishing.service.gov.uk/media/5a7d913aed915d3fb959486f/English_Appendix_2_-_Vocabulary_grammar_and_punctuation.pdf"],
    ["OAK-SPF", "Oak National Academy, Speech first: inverted commas and punctuation rules: direct speech is a character speaking out loud in a text; a speech first sentence begins with the spoken words and the reporting clause comes after; inverted commas signal direct speech; the speech starts with a capital letter; the reporting clause tells who said it and how and has no capital letter when the speech comes first; the speech ends with closing punctuation, a question mark, exclamation mark or comma, inside the inverted commas, for example \u201CStop talking!\u201D shouted the headteacher loudly and \u201CWe're going home,\u201D sighed Jacob", "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/apostrophes-and-speech-punctuation/lessons/speech-first-inverted-commas-and-punctuation-rules"],
    ["OAK-SPS", "Oak National Academy, Speech second: inverted commas and punctuation rules: a speech second sentence begins with the reporting clause followed by the spoken words; a comma follows the reporting clause; the speech starts with a capital letter and ends with closing punctuation; commas are never used to close a sentence; a reporting clause may include the name of the speaker, an adverb to show how they spoke and a synonym for said, for example Miss Ofoedu chuckled happily, \u201CI suppose we can after we've finished our work.\u201D", "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/apostrophes-and-speech-punctuation/lessons/speech-second-inverted-commas-and-punctuation-rules"]
  ]);
  defTopic({
    id: "eng4-speech", subject: "english", year: 4, strand: "Grammar", title: "Punctuating direct speech", status: "complete", sources: SRC,
    levels: [
      EL(1, "recognise", "spot-direct-speech", [
        EB("Direct speech is a character speaking out loud in a story. We show it with inverted commas, which some people call speech marks.", "[\u201CSit down!\u201D] shouted Mia.", "Direct speech",
          { fact: "Direct speech is a character speaking out loud in a text (Oak National Academy).", words: [["direct speech", "a character speaking out loud in a text"], ["inverted commas", "marks that show the words someone says"]],
            p: ["Which words are spoken out loud?", ["Sit down!", "shouted", "Mia"], 0, "The inverted commas wrap the spoken words."] }),
        EB("Inverted commas come in a pair. One pair opens the speech. One pair closes it. Only the spoken words go between them.", "\u201CHello\u201D said Mia.", "A pair of inverted commas",
          { p: ["How many inverted commas mark the speech?", ["A pair", "One", "None"], 0, "They open and close the speech."] }),
        EB("The other part tells us who spoke and how. It is called the reporting clause. In this sentence the reporting clause is shouted Mia.", "\u201CSit down!\u201D [shouted Mia].", "The reporting clause",
          { words: [["reporting clause", "tells the reader who said the speech and how"]], p: ["What does the reporting clause tell us?", ["Who spoke", "What the weather was", "When the story ends"], 0, "It says who said the speech."] })
      ], EEX("Find the parts", "Spoken words, or reporting clause?", [
        ["Read this. \u201CSit down!\u201D shouted Mia.", [
          ["The spoken words are...", "Sit down!", "shouted Mia|wp", "Mia|wp", "They sit inside the inverted commas."],
          ["The reporting clause is...", "shouted Mia", "Sit down!|wp", "Sit|wp", "It says who spoke."],
          ["The speaker is...", "Mia", "Sit down|wp", "shouted|wp", "The clause names Mia."],
          ["The inverted commas...", "mark the spoken words", "mark the speaker|ms", "end the story|ms", "They show the speech."]] ],
        ["Read this. \u201CWhat's wrong?\u201D asked Jun kindly.", [
          ["The spoken words are...", "What's wrong?", "asked Jun kindly|wp", "Jun|wp", "They are inside the inverted commas."],
          ["The reporting clause is...", "asked Jun kindly", "What's wrong|wp", "wrong|wp", "It says who spoke and how."],
          ["How did Jun speak?", "kindly", "wrong|wp", "asked|wp", "Kindly shows how."],
          ["Who spoke?", "Jun", "What|wp", "kindly|wp", "Jun is the speaker."]] ]
      ]), EQ([
        ["What is direct speech?", "A character speaking out loud in a text", "A character thinking silently|ts", "The title of a story|ts", "Direct speech is a character speaking out loud.", "OAK-SPF"],
        ["What are inverted commas?", "Marks that signal direct speech", "Marks that end a question|ts", "Marks that show a missing letter|ts", "They show the reader the exact spoken words.", "OAK-SPF"],
        ["What does the reporting clause tell us?", "Who said the speech and how", "What the speech means|ms", "Where the story is set|ms", "It says who spoke and how.", "OAK-SPF"],
        ["Which part of this sentence is the reporting clause? \u201CSit down!\u201D shouted Mia.", "shouted Mia", "Sit down|wp", "Sit down!|wp", "It is the part outside the inverted commas.", "OAK-SPF"],
        ["How many inverted commas do you need around speech?", "A pair, one to open and one to close", "Just one|ps", "Three|ps", "They come in a pair.", "OAK-SPF"]
      ])),
      EL(2, "apply", "speech-second", [
        EB("There are two main patterns. In speech second, the reporting clause comes first. A comma follows it. Then the inverted commas open.", "[The conductor shouted],", "Reporting clause, then a comma",
          { fact: "In speech second, a comma follows the reporting clause and the speech begins with a capital letter (National Curriculum, Oak National Academy).", m2: "\u201CSit down!\u201D" }),
        EB("Put it all together. The conductor shouted, \u201CSit down!\u201D The comma, then the inverted commas, then a capital letter on Sit.", "The conductor shouted [,] [\u201CSit] down! [\u201D]", "Speech second",
          { p: ["What comes straight after the reporting clause?", ["A comma", "A full stop", "A question mark"], 0, "A comma follows the reporting clause."] }),
        EB("The speech always starts with a capital letter, and its end mark goes inside the inverted commas.", "Mia said, \u201C [Let's] go!\u201D", "Capital letter at the start", { p: ["What does the spoken sentence start with?", ["A capital letter", "A comma", "A small letter"], 0, "The spoken words start with a capital letter."] })
      ], EBD("Build the speech second sentence", "Reporting clause, comma, then the speech.", [
        ["Build: Mia said, \u201CLet's go!\u201D", "Mia said, \u201CLet's go!\u201D", ""],
        ["Build: The conductor shouted, \u201CSit down!\u201D", "The conductor shouted, \u201CSit down!\u201D", ""],
        ["Build: Tom asked, \u201CWhere is it?\u201D", "Tom asked, \u201CWhere is it?\u201D", ""]
      ]), EQ([
        ["Which sentence is punctuated correctly?", "Mia said, \u201CLet's go!\u201D", "Mia said \u201CLet's go!\u201D|ps", "Mia said. \u201CLet's go!\u201D|ps", "A comma follows the reporting clause.", "NC-APP2"],
        ["Where is the reporting clause in a speech second sentence?", "At the start", "At the end|wo", "In the middle|wo", "Speech second means the speech comes second.", "OAK-SPS"],
        ["What comes straight after the reporting clause in speech second?", "A comma", "A full stop|ps", "A question mark|ps", "The comma separates the reporting clause from the speech.", "OAK-SPS"],
        ["What does the spoken sentence start with?", "A capital letter", "A comma|ps", "A small letter|ps", "Speech starts with a capital letter.", "OAK-SPS"],
        ["Which is the reporting clause? Tom asked, \u201CWhere is it?\u201D", "Tom asked", "Where is it|wp", "Where|wp", "It is outside the inverted commas.", "OAK-SPS", true]
      ])),
      EL(3, "predict", "speech-first", [
        EB("Now the speech comes first. The spoken words open the sentence, then the reporting clause follows. This is called speech first.", "\u201CStop talking!\u201D [shouted the headteacher] loudly.", "Speech first",
          { fact: "A speech first sentence begins with the spoken words and the reporting clause comes after (Oak National Academy).", p: ["In speech first, what comes first?", ["The spoken words", "The reporting clause", "The full stop"], 0, "Speech first begins with what the character says."] }),
        EB("Look at the end of the speech. The exclamation mark sits inside the inverted commas. After the closing inverted commas, the reporting clause starts with a small letter.", "\u201CStop talking [!\u201D] shouted the headteacher.", "Inside the inverted commas",
          { p: ["Where does the exclamation mark go?", ["Inside the inverted commas", "Outside the inverted commas", "Nowhere"], 0, "End punctuation goes inside the inverted commas."] }),
        EB("If the speech is a statement, a comma closes it, inside the inverted commas. Then the reporting clause follows.", "\u201CWe're going home [,\u201D] sighed Jacob.", "A comma inside",
          { p: ["What closes a statement in speech first?", ["A comma", "A full stop", "Nothing"], 0, "A comma goes inside the inverted commas for a statement."] })
      ], EPR("Predict the punctuation", [
        ["A question: \u201CWhat's wrong\u201D asked Jun kindly. What mark is missing?", "\u201CWhat's wrong\u201D asked Jun kindly.", "Missing mark", "\u201CWhat's wrong?\u201D asked Jun kindly.", "A question mark", ["What goes after wrong?", ["A question mark", "A full stop", "A comma"], 0, "A question closes with a question mark inside the inverted commas."]],
        ["A shout: \u201CShush\u201D hissed Andeep. What mark is missing?", "\u201CShush\u201D hissed Andeep.", "Missing mark", "\u201CShush!\u201D hissed Andeep.", "An exclamation mark", ["What goes after Shush?", ["An exclamation mark", "A comma", "A question mark"], 0, "A sharp command closes with an exclamation mark."]],
        ["A statement: \u201CWe're going home\u201D sighed Jacob. What mark is missing?", "\u201CWe're going home\u201D sighed Jacob.", "Missing mark", "\u201CWe're going home,\u201D sighed Jacob.", "A comma", ["What goes after home?", ["A comma", "A full stop", "A question mark"], 0, "A statement closes with a comma before the reporting clause."]]
      ]), EQ([
        ["What comes first in a speech first sentence?", "The spoken words", "The reporting clause|wo", "The full stop|wo", "Speech first begins with the spoken words.", "OAK-SPF"],
        ["Where does the end mark of the speech go?", "Inside the inverted commas", "Outside the inverted commas|ps", "It is not needed|ps", "End punctuation sits inside the closing inverted commas.", "NC-APP2"],
        ["Which sentence is correct?", "\u201CStop talking!\u201D shouted the headteacher loudly.", "\u201CStop talking\u201D! shouted the headteacher loudly.|ps", "\u201CStop talking! shouted the headteacher loudly.\u201D|ps", "The exclamation mark goes inside the inverted commas.", "OAK-SPF"],
        ["Which mark closes a statement in speech first?", "A comma", "A full stop|ps", "A colon|ps", "A comma comes before the reporting clause.", "OAK-SPF"],
        ["What comes straight after the reporting clause in speech second?", "A comma", "A full stop|ps", "A question mark|ps", "A comma separates them.", "OAK-SPS", true]
      ])),
      EL(4, "diagnose", "fix-speech-marks", [
        EB("Now you correct mistakes. Here is the first. The conductor shouted \u201CSit down!\u201D There is no comma after the reporting clause.", "The conductor shouted \u201CSit down!\u201D", "A comma is missing",
          { p: ["What is missing?", ["A comma after shouted", "A capital letter", "A full stop"], 0, "Speech second needs a comma after the reporting clause."] }),
        EB("Here is another mistake. \u201CStop talking\u201D! shouted the headteacher. The exclamation mark has slipped outside.", "\u201CStop talking\u201D! shouted the headteacher.", "Mark outside the inverted commas",
          { p: ["Where should the exclamation mark go?", ["Inside the inverted commas", "At the very end", "Nowhere"], 0, "End punctuation goes inside."] }),
        EB("A third mistake. Mr Clarke demanded angrily, \u201Cwho did this?\u201D The speech starts with a small letter.", "Mr Clarke demanded angrily, \u201C [who] did this?\u201D", "A small letter",
          { p: ["What should Who start with?", ["A capital letter", "A small letter", "A comma"], 0, "Speech starts with a capital letter."] })
      ], ECL([
        ["Ben writes: Jacob sighed angrily \u201CYou said that last time!\u201D", "Is Ben right?", "No. A comma is missing after angrily", "Yes. It is correct|oc", "Yes. Commas are never needed|oc", "A comma follows the reporting clause.", "OAK-SPS"],
        ["Zara writes: Mr Clarke demanded angrily, \u201Cwho did this?\u201D", "Is Zara right?", "No. Who needs a capital letter", "Yes. It is correct|oc", "Yes. Speech starts with a small letter|oc", "Speech starts with a capital letter.", "OAK-SPS"],
        ["Leo writes: \u201CI can't believe this\u201D sighed Miss Ofoedu.", "Is Leo right?", "No. A comma must close the speech inside the inverted commas", "Yes. It is correct|oc", "Yes. Nothing is needed after this|oc", "A statement is closed with a comma inside the inverted commas.", "OAK-SPF"]
      ]), EQ([
        ["What is missing here? Jacob sighed angrily \u201CYou said that last time!\u201D", "A comma after the reporting clause", "Inverted commas|ps", "A full stop|ps", "A comma follows the reporting clause.", "OAK-SPS"],
        ["What is wrong with: \u201CStop talking\u201D! shouted the headteacher.", "The exclamation mark is outside the inverted commas", "The word shouted is wrong|wp", "Nothing is wrong|oc", "The mark goes inside.", "OAK-SPF"],
        ["What is wrong with: Mr Clarke demanded angrily, \u201Cwho did this?\u201D", "Who needs a capital letter", "The comma is missing|ps", "Nothing is wrong|oc", "Speech starts with a capital letter.", "OAK-SPS"],
        ["Which sentence has the right comma and capital letter?", "Mia said, \u201CLet's go!\u201D", "Mia said \u201Clet's go!\u201D|ps", "Mia said, \u201Clet's go!\u201D|ps", "A comma after the reporting clause and a capital letter for the speech.", "OAK-SPS"],
        ["Where does the end mark of the speech go?", "Inside the inverted commas", "Outside the inverted commas|ps", "It is not needed|ps", "End punctuation sits inside.", "NC-APP2", true]
      ])),
      EL(5, "classify", "first-or-second", [
        EB("Sort the sentences by where the reporting clause sits. If the speech comes first, it is speech first.", "\u201CHello,\u201D said Mia.", "Speech first"),
        EB("If the reporting clause comes first, it is speech second. Mia said, \u201CHello.\u201D", "Mia said, \u201CHello.\u201D", "Speech second"),
        EB("A quick test. Look at the first word. If it is inside the inverted commas, it is speech first. If it is outside, it is speech second.", "\u201CHello,\u201D said Mia.", "Quick test", { m2: "Mia said, \u201CHello.\u201D" })
      ], ESO("Speech first or speech second?", "Which comes first, the speech or the reporting clause?", "Speech first", "Speech second", [
        ["\u201CStop talking!\u201D shouted Mr Clarke.", 0], ["Mr Clarke shouted, \u201CStop talking!\u201D", 1],
        ["\u201CWhat's wrong?\u201D asked Jun.", 0], ["Jun asked, \u201CWhat's wrong?\u201D", 1],
        ["\u201CWe're going home,\u201D sighed Jacob.", 0], ["Jacob sighed, \u201CWe're going home.\u201D", 1]
      ]), EQ([
        ["Which is a speech first sentence?", "\u201CStop talking!\u201D shouted Mr Clarke.", "Mr Clarke shouted, \u201CStop talking!\u201D|wo", "Mr Clarke shouted.|wo", "The speech comes first.", "OAK-SPF"],
        ["Which is a speech second sentence?", "Jun asked, \u201CWhat's wrong?\u201D", "\u201CWhat's wrong?\u201D asked Jun.|wo", "What's wrong?|wo", "The reporting clause comes first.", "OAK-SPS"],
        ["How can you tell a sentence is speech first?", "It begins with the spoken words", "It begins with a comma|ms", "It has no inverted commas|ms", "The first word is inside the inverted commas.", "OAK-SPF"],
        ["Where is the reporting clause in a speech first sentence?", "After the speech", "Before the speech|wo", "Inside the inverted commas|wo", "Speech first means the speech comes first.", "OAK-SPF"],
        ["What comes after the reporting clause in speech second?", "A comma", "A full stop|ps", "A question mark|ps", "A comma separates them.", "OAK-SPS", true]
      ])),
      EL(6, "compare", "compare-the-comma", [
        EB("Compare where the comma sits. In speech first the comma closes the speech, inside the inverted commas.", "\u201CWe're going home [,\u201D] sighed Jacob.", "Speech first: comma inside"),
        EB("In speech second the comma comes after the reporting clause, before the opening inverted commas.", "Jacob sighed [,] \u201CWe're going home.\u201D", "Speech second: comma outside"),
        EB("Commas are never used to close a whole sentence. The sentence ends with a full stop, a question mark or an exclamation mark.", "Jacob sighed, \u201CWe're going home [.\u201D]", "Closing the sentence", { fact: "Commas are never used to close a sentence, even in speech second sentences (Oak National Academy)." })
      ], EEX("Where does the comma go?", "Inside the speech, or after the reporting clause?", [
        ["Compare: \u201CWe're going home,\u201D sighed Jacob. And: Jacob sighed, \u201CWe're going home.\u201D", [
          ["In the first, the comma sits...", "inside the inverted commas", "before the opening inverted commas|ps", "at the end of the sentence|ps", "It closes the speech."],
          ["In the second, the comma sits...", "after the reporting clause", "inside the speech|ps", "at the very end|ps", "It separates the clause from the speech."],
          ["The second sentence ends with...", "a full stop", "a comma|ps", "nothing|ps", "A comma never closes a sentence."],
          ["Which is speech first?", "The first", "The second|wo", "Both|wo", "The speech comes first."]] ],
        ["Compare: \u201CWhat's wrong?\u201D asked Jun. And: Jun asked, \u201CWhat's wrong?\u201D", [
          ["The first closes the speech with...", "a question mark", "a comma|ps", "a full stop|ps", "A question closes with a question mark."],
          ["In the second, a comma sits after...", "asked", "wrong|wp", "Jun|wp", "It follows the reporting clause."],
          ["Which is speech second?", "The second", "The first|wo", "Both|wo", "The reporting clause comes first."],
          ["In both, the question mark sits...", "inside the inverted commas", "outside the inverted commas|ps", "nowhere|ps", "End punctuation goes inside."]] ]
      ]), EQ([
        ["In speech first, where does the closing comma sit?", "Inside the inverted commas", "Outside the inverted commas|ps", "Before the opening inverted commas|ps", "It closes the speech.", "OAK-SPF"],
        ["In speech second, where does the comma sit?", "After the reporting clause", "Inside the speech|ps", "At the end of the sentence|ps", "It separates the clause from the speech.", "OAK-SPS"],
        ["Can a comma close a whole sentence?", "No", "Yes, always|oc", "Yes, in speech|oc", "Commas are never used to close a sentence.", "OAK-SPS"],
        ["Which sentence is speech first with a statement?", "\u201CWe're going home,\u201D sighed Jacob.", "Jacob sighed, \u201CWe're going home.\u201D|wo", "\u201CWe're going home.\u201D sighed Jacob.|ps", "A comma closes the speech and the reporting clause follows.", "OAK-SPF"],
        ["What does the reporting clause start with in speech first?", "A small letter", "A capital letter|ps", "A comma|ps", "It has no capital letter unless it begins with a name.", "OAK-SPF", true]
      ])),
      EL(7, "explain", "why-each-mark", [
        EB("Every mark has a job. The inverted commas wrap the spoken words. The capital letter starts the speech. The end mark closes it.", "Mia said, \u201C [Let's] go [!\u201D]", "Every mark has a job"),
        EB("The comma helps in speech second. It separates the reporting clause from the speech so the reader knows where each part starts.", "Mia said [,] \u201CLet's go!\u201D", "The comma separates"),
        EB("In speech first, the reporting clause starts with a small letter. It is part of the same sentence, so it has no capital.", "\u201CLet's go,\u201D [said] Mia.", "No capital letter", { fact: "In speech first, the reporting clause has no capital letter (Oak National Academy)." })
      ], EEX("Why is it written that way?", "What is each mark doing?", [
        ["Look at: Mia said, \u201CLet's go!\u201D", [
          ["The inverted commas...", "wrap the spoken words", "wrap the speaker|ms", "end the story|ms", "They show the speech."],
          ["The capital letter on Let's...", "starts the speech", "ends the speech|ms", "shows a name|ms", "Speech starts with a capital letter."],
          ["The comma after said...", "separates the clause from the speech", "ends the sentence|ms", "shows a question|ms", "It marks the split."],
          ["The exclamation mark...", "closes the speech", "opens the speech|ms", "shows a name|ms", "It shows a shout and closes the speech."]] ],
        ["Look at: \u201CLet's go,\u201D said Mia.", [
          ["The comma inside the inverted commas...", "closes the speech", "opens the speech|ms", "ends the sentence|ms", "A statement is closed with a comma."],
          ["The word said starts with...", "a small letter", "a capital letter|ps", "a comma|ps", "The sentence continues."],
          ["The reporting clause is...", "said Mia", "Let's go|wp", "Mia said|wp", "It says who spoke."],
          ["The sentence ends with...", "a full stop", "a comma|ps", "a question mark|ps", "A comma never closes a sentence."]] ]
      ]), EQ([
        ["Why does the speech start with a capital letter?", "It is a rule for spoken words", "It shows a name|ms", "It ends the sentence|ms", "The spoken sentence starts with a capital letter.", "OAK-SPF"],
        ["Why is there a comma after the reporting clause in speech second?", "It separates the clause from the speech", "It shows a question|ms", "It shows a name|ms", "The comma marks the split.", "OAK-SPS"],
        ["Why does said not start with a capital letter in \u201CLet's go,\u201D said Mia?", "The sentence is still going", "It is a name|ms", "It is a question|ms", "The reporting clause has no capital in speech first.", "OAK-SPF"],
        ["What is the exclamation mark doing in \u201CStop!\u201D?", "Closing the speech and showing a shout", "Opening the speech|ms", "Showing a name|ms", "It closes the speech inside the inverted commas.", "OAK-SPF"],
        ["Which sentence has the reporting clause first?", "Mia said, \u201CLet's go!\u201D", "\u201CLet's go!\u201D said Mia.|wo", "Let's go!|wo", "Speech second.", "OAK-SPS", true]
      ])),
      EL(8, "improve", "better-reporting-clause", [
        EB("A reporting clause can say more than said. It can include the speaker's name, an adverb to show how they spoke, and a stronger word than said.", "Mia [whispered nervously], \u201CIs anyone there?\u201D", "A better reporting clause",
          { fact: "A reporting clause may include the name of the speaker, an adverb to show how they spoke, and a synonym for said (Oak National Academy)." }),
        EB("Compare. Mia said, \u201CIs anyone there?\u201D tells us only who spoke. Mia whispered nervously, \u201CIs anyone there?\u201D tells us how as well.", "Mia said, \u201CIs anyone there?\u201D", "Plain", { m2: "Mia [whispered nervously], \u201CIs anyone there?\u201D" }),
        EB("Keep the punctuation the same. A better reporting clause does not change the comma or the inverted commas.", "Mia whispered nervously [,] \u201CIs anyone there?\u201D", "Same punctuation")
      ], EBD("Build the improved sentence", "Name, a stronger word than said, how, then the speech.", [
        ["Improve it: Tom said, \u201CGet out!\u201D Use shouted angrily.", "Tom shouted angrily, \u201CGet out!\u201D", "said"],
        ["Improve it: Priya said, \u201CI'm here.\u201D Use whispered softly.", "Priya whispered softly, \u201CI'm here.\u201D", "said"],
        ["Improve it: \u201CCome here,\u201D said Leo. Use called loudly.", "\u201CCome here,\u201D called Leo loudly.", "said", ["\u201CCome here,\u201D Leo called loudly."]]
      ]), EQ([
        ["Which can be part of a reporting clause?", "An adverb to show how they spoke", "The words they spoke|wp", "The end mark of the speech|wp", "The reporting clause says who spoke and how.", "OAK-SPS"],
        ["Which word is a synonym for said?", "whispered", "walked|wp", "tomorrow|wp", "Whispered is another way to say said.", "OAK-SPS"],
        ["Which reporting clause tells us how Mia spoke?", "Mia whispered nervously", "Mia said|wp", "Mia|wp", "Whispered nervously shows how.", "OAK-SPS"],
        ["Does a better reporting clause change the comma?", "No. The punctuation stays the same", "Yes. It is removed|ps", "Yes. It moves inside the speech|ps", "Only the words change.", "OAK-SPS"],
        ["What does the reporting clause tell us?", "Who said the speech and how", "What the speech means|ms", "Where the story is set|ms", "It says who and how.", "OAK-SPF", true]
      ])),
      EL(9, "evaluate", "which-is-correct", [
        EB("When you judge a sentence, check four things. Are there a pair of inverted commas? Does the speech start with a capital letter? Is the end mark inside the inverted commas? Is the comma in the right place?", "Mia said, \u201C [Let's] go [!\u201D]", "Check four things"),
        EB("Try one. Miss Ofoedu chuckled happily, \u201CI suppose we can after we've finished our work.\u201D The comma, the capital letter and the end mark are all right.", "Miss Ofoedu chuckled happily, \u201CI suppose we can after we've finished our work.\u201D", "A correct sentence"),
        EB("Now try this one. Miss Ofoedu chuckled happily \u201CI suppose we can.\u201D There is no comma after the reporting clause, so it is wrong.", "Miss Ofoedu chuckled happily \u201CI suppose we can.\u201D", "No comma after the reporting clause")
      ], ECL([
        ["Ali says: \u201CStop talking!\u201D shouted the headteacher loudly. is correct.", "Is Ali right?", "Yes. The exclamation mark is inside the inverted commas", "No. The mark must be outside|ps", "No. It needs a comma instead|ps", "It follows the rules for speech first.", "OAK-SPF"],
        ["Mei says: Miss Ofoedu chuckled happily \u201CI suppose we can.\u201D is correct.", "Is Mei right?", "No. A comma is missing after happily", "Yes. It is correct|oc", "Yes. Commas are never needed|oc", "Speech second needs a comma after the reporting clause.", "OAK-SPS"],
        ["Sam says: a comma can close a speech second sentence.", "Is Sam right?", "No. Commas are never used to close a sentence", "Yes. It often does|oc", "Yes. Always|oc", "A sentence ends with a full stop, question mark or exclamation mark.", "OAK-SPS"]
      ]), EQ([
        ["Which version is punctuated correctly? Stop talking shouted the headteacher loudly.", "\u201CStop talking!\u201D shouted the headteacher loudly.", "\u201CStop talking! shouted the headteacher loudly.\u201D|ps", "\u201CStop talking\u201D! shouted the headteacher loudly.|ps", "Closing punctuation sits inside the inverted commas.", "OAK-SPF"],
        ["Which speech second sentence is correct?", "Miss Ofoedu chuckled happily, \u201CI suppose we can.\u201D", "Miss Ofoedu chuckled happily \u201CI suppose we can.\u201D|ps", "Miss Ofoedu chuckled happily, \u201Ci suppose we can.\u201D|ps", "Comma, capital letter and closing mark.", "OAK-SPS"],
        ["Which rule is broken in: \u201CI can't believe this\u201D sighed Miss Ofoedu.", "A comma should close the speech", "The speech needs a capital letter|ps", "A full stop is missing|ps", "A statement in speech first is closed with a comma.", "OAK-SPF"],
        ["Which is a rule for direct speech?", "Place inverted commas around the speech", "Always finish speech with a comma|oc", "Never use a capital letter|oc", "Inverted commas wrap the spoken words.", "OAK-SPF"],
        ["Which sentence is speech first?", "\u201CWe're going home,\u201D sighed Jacob.", "Jacob sighed, \u201CWe're going home.\u201D|wo", "Jacob sighed.|wo", "The speech comes first.", "OAK-SPF", true]
      ])),
      EL(10, "transfer", "questions-and-shouts", [
        EB("Questions and shouts keep the same rules. The question mark sits inside the inverted commas. In speech second, a comma still follows the reporting clause.", "Jun asked, \u201CWhat's wrong [?\u201D]", "A question in speech"),
        EB("In speech first the question mark closes the speech, and the reporting clause that follows has no capital letter.", "\u201CWhat's wrong [?\u201D] asked Jun kindly.", "A question first"),
        EB("A shout works the same way. \u201CShush!\u201D hissed Andeep. The exclamation mark is inside the inverted commas, and hissed starts with a small letter.", "\u201CShush [!\u201D] hissed Andeep.", "A shout first")
      ], EPR("Predict the whole sentence", [
        ["Jun speaks. Which closing mark fits: \u201CWhat's wrong\u201D asked Jun kindly?", "\u201CWhat's wrong\u201D asked Jun kindly.", "Which mark?", "\u201CWhat's wrong?\u201D asked Jun kindly.", "A question mark", ["Which mark closes the speech?", ["A question mark", "A comma", "A full stop"], 0, "It is a question."]],
        ["Andeep hisses. Which closing mark fits: \u201CShush\u201D hissed Andeep?", "\u201CShush\u201D hissed Andeep.", "Which mark?", "\u201CShush!\u201D hissed Andeep.", "An exclamation mark", ["Which mark closes the speech?", ["An exclamation mark", "A comma", "A question mark"], 0, "It is a sharp command."]],
        ["Jacob sighs. Which closing mark fits: \u201CWe're going home\u201D sighed Jacob?", "\u201CWe're going home\u201D sighed Jacob.", "Which mark?", "\u201CWe're going home,\u201D sighed Jacob.", "A comma", ["Which mark closes the speech?", ["A comma", "A question mark", "An exclamation mark"], 0, "It is a statement in speech first."]]
      ]), EQ([
        ["Which mark closes the speech in: \u201CWhere is it\u201D asked Tom.", "A question mark", "A comma|ps", "A full stop|ps", "It is a question.", "OAK-SPF"],
        ["Which mark closes the speech in: \u201CWatch out\u201D yelled Mia.", "An exclamation mark", "A comma|ps", "A question mark|ps", "A yell is closed with an exclamation mark.", "OAK-SPF"],
        ["Which speech first question is correct?", "\u201CWhere is it?\u201D asked Tom.", "\u201CWhere is it?\u201D Asked Tom.|ps", "\u201CWhere is it\u201D? asked Tom.|ps", "The question mark sits inside and the clause has no capital.", "OAK-SPF"],
        ["Which speech second question is correct?", "Tom asked, \u201CWhere is it?\u201D", "Tom asked \u201CWhere is it?\u201D|ps", "Tom asked, \u201Cwhere is it?\u201D|ps", "Comma, capital letter, question mark.", "OAK-SPS"],
        ["What comes straight after the reporting clause in speech second?", "A comma", "A full stop|ps", "A question mark|ps", "A comma separates them.", "OAK-SPS", true]
      ])),
      EL(11, "justify", "say-why", [
        EB("A good writer can say why. For \u201CStop talking!\u201D shouted Mr Clarke, say: the speech comes first, so the exclamation mark sits inside the inverted commas and shouted has no capital.", "\u201CStop talking [!\u201D] shouted Mr Clarke.", "Say why"),
        EB("For Mr Clarke shouted, \u201CStop talking!\u201D say: the reporting clause comes first, so a comma follows it and the speech starts with a capital letter.", "Mr Clarke shouted [,] \u201C [Stop] talking!\u201D", "Say why"),
        EB("Using the words speech first and speech second shows you know the rules.", "\u201CStop!\u201D [speech first]", "Use the words", { m2: "Mr Clarke shouted, \u201CStop!\u201D [speech second]" })
      ], EEX("Say why", "Speech first or speech second, and what each mark does.", [
        ["Why is it \u201CWe're going home,\u201D sighed Jacob?", [
          ["The speech comes first so it is...", "speech first", "speech second|wo", "a question|wo", "The speech opens the sentence."],
          ["The comma sits...", "inside the inverted commas", "after sighed|ps", "at the end|ps", "It closes the speech."],
          ["Sighed starts with a small letter because...", "the sentence is still going", "it is a name|ms", "it is a question|ms", "The reporting clause has no capital."],
          ["The sentence ends with...", "a full stop", "a comma|ps", "a question mark|ps", "A comma never closes a sentence."]] ],
        ["Why is it Jacob sighed, \u201CWe're going home.\u201D?", [
          ["The reporting clause comes first so it is...", "speech second", "speech first|wo", "a question|wo", "The reporting clause opens the sentence."],
          ["The comma sits...", "after the reporting clause", "inside the speech|ps", "at the end|ps", "It separates the clause from the speech."],
          ["We're starts with a capital letter because...", "the speech starts with one", "it is a name|ms", "it is a question|ms", "Spoken words start with a capital letter."],
          ["The speech ends with...", "a full stop inside the inverted commas", "a comma|ps", "nothing|ps", "A statement ends with a full stop."]] ]
      ]), EQ([
        ["Why does the speech start with a capital letter?", "It is a rule for spoken words", "It shows a name|ms", "It ends the sentence|ms", "The spoken sentence starts with a capital letter.", "OAK-SPS"],
        ["What is the term when the speech comes first?", "Speech first", "Speech second|ts", "Reporting speech|ts", "The speech is first.", "OAK-SPF"],
        ["What is the term when the reporting clause comes first?", "Speech second", "Speech first|ts", "Reporting speech|ts", "The speech is second.", "OAK-SPS"],
        ["Why is there no capital on said in \u201CLet's go,\u201D said Mia?", "The reporting clause has no capital in speech first", "Said is a verb that is never capital|ms", "Capital letters are not allowed|ms", "It continues the same sentence.", "OAK-SPF"],
        ["Where does the end mark of the speech go?", "Inside the inverted commas", "Outside the inverted commas|ps", "It is not needed|ps", "End punctuation sits inside.", "NC-APP2", true]
      ])),
      EL(12, "create", "write-your-own-speech", [
        EB("Now you write your own. Decide who speaks and what they say. Choose speech first or speech second. Then punctuate it with care.", "\u201CHello,\u201D said Mia.", "Plan it", { m2: "Mia said, \u201CHello.\u201D" }),
        EB("Add how it was said. Mia whispered nervously, \u201CIs anyone there?\u201D The reporting clause now has a name, a stronger word and an adverb.", "Mia [whispered nervously], \u201CIs anyone there?\u201D", "Add how"),
        EB("Check each mark. Inverted commas, capital letter, end mark inside, comma in the right place.", "\u201CIs anyone there?\u201D asked Mia.", "Check each mark")
      ], EBD("Make your own", "Pick the right pieces and put the marks in the right places.", [
        ["Build a speech second sentence. Mia whispers a question.", "Mia whispered nervously, \u201CIs anyone there?\u201D", "said"],
        ["Build a speech first sentence. The teacher shouts a command.", "\u201CSit down!\u201D shouted the teacher loudly.", "said"],
        ["Build a speech first sentence. Jacob sighs a statement.", "\u201CWe're going home,\u201D sighed Jacob.", "said"]
      ]), EQ([
        ["Which whispering sentence is correct?", "Mia whispered nervously, \u201CIs anyone there?\u201D", "Mia whispered nervously \u201Cis anyone there?\u201D|ps", "Mia whispered nervously, \u201CIs anyone there\u201D?|ps", "Comma, capital letter, question mark inside.", "OAK-SPS"],
        ["Which shouting sentence is correct?", "\u201CSit down!\u201D shouted the teacher loudly.", "\u201CSit down!\u201D Shouted the teacher loudly.|ps", "\u201CSit down\u201D! shouted the teacher loudly.|ps", "Mark inside, no capital on shouted.", "OAK-SPF"],
        ["Which is the reporting clause in: \u201CWe're going home,\u201D sighed Jacob.", "sighed Jacob", "We're going home|wp", "going home|wp", "It says who spoke.", "OAK-SPF"],
        ["Which belongs in a reporting clause?", "The name of the speaker", "The words they spoke|wp", "The inverted commas only|wp", "The reporting clause names the speaker.", "OAK-SPS"],
        ["Where does the end mark of the speech go?", "Inside the inverted commas", "Outside the inverted commas|ps", "It is not needed|ps", "End punctuation sits inside.", "NC-APP2", true]
      ]))
    ]
  });
})();
