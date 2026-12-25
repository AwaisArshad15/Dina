// English grammar, Year 4: Standard English verb forms (we were, I did). 12 levels.
(function () {
  const SRC = ESRC([
    ["NC-ENG", "National Curriculum in England, English programmes of study key stages 1 and 2, Appendix 2, Year 4: Standard English forms for verb inflections instead of local spoken forms, for example we were instead of we was, or I did instead of I done", "https://assets.publishing.service.gov.uk/media/5a7de93840f0b62305b7f8ee/PRIMARY_national_curriculum_-_English_220714.pdf"],
    ["OAK-TENSE", "Oak National Academy, Simple and progressive tense revision: the verb carries the tense of a clause; the simple tense uses no auxiliary verb in addition to the main verb except in the future; the progressive tense shows ongoing action and uses auxiliary verbs based on to be; Standard English is often used in writing and uses different verb forms to non-Standard English; example Standard English He has been here before, not He were my only friend or We was the only ones left; simple past She took me to practice; past progressive The committee was meeting", "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/review-including-word-class-sentence-types-tense-commas-and-colons/lessons/simple-and-progressive-tense-revision"]
  ]);
  defTopic({
    id: "eng4-verbs", subject: "english", year: 4, strand: "Grammar", title: "Standard English verb forms", status: "complete", sources: SRC,
    levels: [
      EL(1, "recognise", "standard-or-local", [
        EB("Standard English is the form of English often used in writing. Some verb forms people say aloud in their local area are different. In writing we use the Standard English form.", "We [were] late.", "Standard English", { fact: "Standard English is often used in writing and uses different verb forms to non-Standard English (Oak National Academy).", words: [["Standard English", "the form of English often used in writing"], ["verb", "a word that shows an action or a state"]], p: ["Which form do we use in writing?", ["Standard English", "A local spoken form", "Any form"], 0, "Writing often uses Standard English."] }),
        EB("Two examples from the curriculum. We were, not we was. I did, not I done.", "We [were] late. I [did] it.", "We were. I did.", { fact: "Year 4 learns Standard English forms such as we were instead of we was and I did instead of I done (National Curriculum)." }),
        EB("Local spoken forms are not wrong in a friendly chat. But in writing we choose the Standard English form.", "We [was] late. We [were] late.", "Choose for writing", { p: ["Which is the Standard English form?", ["We were late.", "We was late.", "We is late."], 0, "We were is Standard English."] })
      ], ESO("Standard English or local form?", "Which would you write?", "Standard English", "Local spoken form", [["We were late.", 0], ["I did my homework.", 0], ["They were hungry.", 0], ["He has been here before.", 0], ["We was late.", 1], ["I done my homework.", 1], ["He were my only friend.", 1], ["We was the only ones left.", 1]]), EQ([
        ["Which sentence is written in Standard English?", "He has been here before.", "He were my only friend.|wp", "We was the only ones left.|wp", "It uses Standard English forms.", "OAK-TENSE"],
        ["Which is the Standard English form?", "We were late.", "We was late.|wp", "We is late.|wp", "We were is Standard English.", "NC-ENG"],
        ["Which is the Standard English form with ‘I’?", "I did my homework.", "I done my homework.|wp", "I doed my homework.|wp", "I did is Standard English.", "NC-ENG"],
        ["Where is Standard English often used?", "In writing", "Only in songs|ms", "Only in jokes|ms", "It is often used in writing.", "OAK-TENSE"]
      ])),
      EL(2, "apply", "choose-and-build", [
        EB("Use were with we, you and they. We were. They were. You were.", "[We] [were] there.", "Were goes with we, you, they", { fact: "Was and were are verb forms that change with who is doing the action (National Curriculum, Standard English verb inflections).", words: [["inflection", "a change to a verb form"]] }),
        EB("Use was with I, he, she and it. He was. She was. It was.", "[He] [was] there.", "Was goes with I, he, she, it"),
        EB("And use did, not done, for what you did before. I did my homework.", "[I] [did] my homework.", "I did", { p: ["Which fits: Yesterday I ___ my homework.", ["did", "done", "doing"], 0, "I did is Standard English."] })
      ], EBD("Build with Standard English", "Choose the right verb form.", [
        ["Write: we were late.", "We were late.", "was"],
        ["Write: I did my homework.", "I did my homework.", "done"],
        ["Write: they were hungry.", "They were hungry.", "was"]
      ]), EQ([
        ["Which word fits: They ___ hungry?", "were", "was|wp", "is|wp", "They goes with were.", "NC-ENG"],
        ["Which word fits: He ___ hungry?", "was", "were|wp", "are|wp", "He goes with was.", "NC-ENG"],
        ["Which word fits: Yesterday I ___ my homework?", "did", "done|wp", "doing|wp", "I did is Standard English.", "NC-ENG"],
        ["Which word fits: We ___ the only ones left?", "were", "was|wp", "is|wp", "We goes with were.", "OAK-TENSE"],
        ["What does Standard English use in writing?", "We were, not we was", "We was, not we were|oc", "Any form|oc", "Writing often uses Standard English.", "NC-ENG", true]
      ])),
      EL(3, "predict", "which-form-fits", [
        EB("Predict the verb form from who is doing the action. We points to were.", "[We] ___ late.", "Who? We", { p: ["Which fits: We ___ late?", ["were", "was", "is"], 0, "We goes with were."] }),
        EB("He points to was.", "[He] ___ late.", "Who? He", { p: ["Which fits: He ___ late?", ["was", "were", "are"], 0, "He goes with was."] }),
        EB("I points to did for the past action.", "[I] ___ it yesterday.", "Who? I", { p: ["Which fits: I ___ it yesterday?", ["did", "done", "doed"], 0, "I did is Standard English."] })
      ], EPR("Which form fits?", [
        ["Read: We ___ late. Which word fits?", "[We] ___ late.", "Blank", "[We] [were] late.", "Were", ["Which fits: We ___ late?", ["were", "was", "is"], 0, "We goes with were."]],
        ["Read: He ___ my only friend. Which word fits?", "[He] ___ my only friend.", "Blank", "[He] [was] my only friend.", "Was", ["Which fits: He ___ my only friend?", ["was", "were", "are"], 0, "He goes with was."]],
        ["Read: Yesterday I ___ my homework. Which word fits?", "[I] ___ my homework.", "Blank", "[I] [did] my homework.", "Did", ["Which fits: Yesterday I ___ my homework?", ["did", "done", "doing"], 0, "I did is Standard English."]]
      ]), EQ([
        ["Which verb form fits: You ___ right?", "were", "was|wp", "is|wp", "You goes with were.", "NC-ENG"],
        ["Which verb form fits: She ___ happy?", "was", "were|wp", "are|wp", "She goes with was.", "NC-ENG"],
        ["Which verb form fits: They ___ the last ones?", "were", "was|wp", "is|wp", "They goes with were.", "NC-ENG"],
        ["Which verb form fits: Last night we ___ our jobs?", "did", "done|wp", "doing|wp", "We did is Standard English.", "NC-ENG"],
        ["Which is the Standard English form?", "We were late.", "We was late.|wp", "We is late.|wp", "We were is Standard English.", "NC-ENG", true]
      ])),
      EL(4, "diagnose", "fix-the-verb", [
        EB("Spot the verb form that is not Standard English. In We was the only ones left, was does not fit we.", "We [was] the only ones left.", "Spot it", { p: ["Which word needs to change?", ["was", "We", "only"], 0, "We needs were."] }),
        EB("Fix it. We were the only ones left.", "We [were] the only ones left.", "Fix it"),
        EB("And in I done my homework, done needs to change to did.", "I [did] my homework.", "Did, not done")
      ], EEX("Fix the verb", "Find the verb form to change.", [
        ["Look at: We was the only ones left.", [
          ["Which word is the problem?", "was", "We|wp", "left|wp", "Was does not fit we."],
          ["It should be...", "were", "is|wp", "be|wp", "We goes with were."],
          ["The reason is...", "we goes with were", "we is a verb|ms", "were is a noun|ms", "We were is Standard English."],
          ["The corrected sentence is...", "We were the only ones left.", "We is the only ones left.|wp", "We am the only ones left.|wp", "We were is correct."]] ],
        ["Look at: I done my homework.", [
          ["Which word is the problem?", "done", "I|wp", "homework|wp", "Done is not the Standard form here."],
          ["It should be...?", "did", "doing|wp", "do|wp", "I did is Standard English."],
          ["The reason is...?", "we use I did in writing", "I is a verb|ms", "done is a noun|ms", "I did is the Standard form."],
          ["The corrected sentence is...", "I did my homework.", "I doing my homework.|wp", "I do my homework.|wp", "I did is correct."]] ]
      ]), EQ([
        ["Which word needs to change in: He were my only friend?", "were", "He|wp", "friend|wp", "He goes with was.", "OAK-TENSE"],
        ["Which is the fixed sentence?", "He was my only friend.", "He were my only friend.|wp", "He is were my only friend.|wp", "He was is Standard English.", "OAK-TENSE"],
        ["Which word needs to change in: I done it?", "done", "I|wp", "it|wp", "I did it is Standard English.", "NC-ENG"],
        ["Which is the fixed sentence with ‘I’?", "I did it.", "I done it.|wp", "I doed it.|wp", "I did is Standard English.", "NC-ENG"],
        ["Which is the Standard English form with ‘I’?", "I did my homework.", "I done my homework.|wp", "I doed my homework.|wp", "I did is Standard English.", "NC-ENG", true]
      ])),
      EL(5, "classify", "was-or-were", [
        EB("Sort by who is doing the action. Was goes with one person or thing. I, he, she, it.", "[I] was  [he] was  [it] was", "Was: I, he, she, it"),
        EB("Were goes with we, you and they.", "[we] were  [you] were  [they] were", "Were: we, you, they"),
        EB("A noun works the same way. The dog was. The dogs were.", "The [dog] was. The [dogs] were.", "One was, many were", { p: ["Which fits: The dogs ___ barking?", ["were", "was", "is"], 0, "The dogs is more than one, so were."] })
      ], ESO("Was or were?", "Who is it about?", "was", "were", [["I", 0], ["he", 0], ["she", 0], ["it", 0], ["we", 1], ["you", 1], ["they", 1], ["the dogs", 1]]), EQ([
        ["Which goes with was?", "he", "we|wp", "they|wp", "He goes with was.", "NC-ENG"],
        ["Which goes with were?", "they", "she|wp", "it|wp", "They goes with were.", "NC-ENG"],
        ["Which verb goes with the dogs?", "were", "was|wp", "is|wp", "The dogs is more than one.", "NC-ENG"],
        ["Which verb goes with the dog?", "was", "were|wp", "are|wp", "The dog is one.", "NC-ENG"],
        ["Which is the Standard English form?", "We were late.", "We was late.|wp", "We is late.|wp", "We were is Standard English.", "NC-ENG", true]
      ])),
      EL(6, "compare", "now-or-before", [
        EB("A verb carries the tense. Tense tells the reader when something happens. She takes me to practice is now.", "She [takes] me to practice.", "Now", { fact: "The verb carries the tense of a clause (Oak National Academy).", words: [["tense", "tells the reader when something happens"]] }),
        EB("She took me to practice is before. Took is the simple past tense.", "She [took] me to practice.", "Before: simple past"),
        EB("The past progressive shows something ongoing. She was taking me to practice. Was is the helping verb and taking is the main verb.", "She [was] [taking] me to practice.", "Ongoing in the past", { p: ["Which shows an ongoing past action?", ["She was taking me", "She took me", "She takes me"], 0, "Was plus -ing shows ongoing."] })
      ], EEX("Now, before or ongoing?", "Look at the verb form.", [
        ["Look at: She took me to practice.", [
          ["Took shows...", "a finished past action", "now|ms", "the future|ms", "Took is the simple past."],
          ["The verb form is...", "simple past", "progressive|ts", "future|ts", "No helping verb."],
          ["The present version is...", "She takes me to practice.", "She was taking me to practice.|wp", "She will take me to practice.|wp", "Takes is the present."],
          ["The tense is carried by...", "the verb", "the noun|ms", "the full stop|ms", "The verb carries the tense."]] ],
        ["Look at: The committee was meeting.", [
          ["Was meeting shows...", "an ongoing past action", "a finished action|ms", "the future|ms", "It is the past progressive."],
          ["Was is the...", "helping verb", "noun|ts", "adjective|ts", "It is an auxiliary verb."],
          ["Meeting is the...", "main verb", "helping verb|ts", "noun|ts", "It carries the meaning."],
          ["The tense is carried by...", "the verb", "the noun|ms", "the full stop|ms", "The verb carries the tense."]] ]
      ]), EQ([
        ["Which sentence is in the simple past tense?", "He had a headache.", "He has a headache.|wp", "He is having a headache.|wp", "Had is simple past.", "OAK-TENSE"],
        ["What is the simple past version of: She takes me to practice every Monday?", "She took me to practice every Monday.", "She is taking me to practice every Monday.|wp", "She will take me to practice every Monday.|wp", "Took is the simple past.", "OAK-TENSE"],
        ["Which sentence is in the past progressive tense?", "The committee was meeting in the village hall.", "The committee is meeting in the village hall.|wp", "The committee will be meeting in the village hall.|wp", "Was meeting is the past progressive.", "OAK-TENSE"],
        ["What does tense tell the reader?", "When something happens", "Who is speaking|ms", "How many there are|ms", "Tense is about time.", "OAK-TENSE"],
        ["Which is the Standard English form with ‘I’?", "I did my homework.", "I done my homework.|wp", "I doed my homework.|wp", "I did is Standard English.", "NC-ENG", true]
      ])),
      EL(7, "explain", "why-standard-english", [
        EB("Why do we write Standard English? It is the form often used in writing, so most readers know it.", "We [were] late.", "Shared by readers", { fact: "Standard English is often used in writing (Oak National Academy)." }),
        EB("Local forms are part of how many people speak, and that is fine. In writing for others we choose the Standard English form.", "We [was] late. We [were] late.", "Choose for the reader"),
        EB("Test by saying it aloud. What sounds right can help, but check the Standard English form.", "We [were] late.", "Say it aloud", { p: ["What can help you check a verb form?", ["Say it aloud and check", "Guess", "Skip it"], 0, "Try the forms aloud to see what works."] })
      ], EEX("Why Standard English?", "Think about writing.", [
        ["Look at: We were the only ones left.", [
          ["Were is used because...", "we goes with were", "we is a verb|ms", "were is a noun|ms", "We were is Standard English."],
          ["This is the form...", "often used in writing", "never used|oc", "only in songs|oc", "Writing often uses Standard English."],
          ["The word we is a...", "pronoun", "verb|ts", "adjective|ts", "It names who."],
          ["The sentence is...", "Standard English", "a local form|ts", "a question|ts", "It uses the Standard form."]] ],
        ["Look at: I did my homework.", [
          ["Did is used because...", "I did is the Standard form", "did is a noun|ms", "I is a verb|ms", "I did is Standard English."],
          ["This is the form...", "often used in writing", "never used|oc", "only in songs|oc", "Writing often uses Standard English."],
          ["Did is the...", "past form of do", "future form of do|ts", "noun|ts", "It shows a finished action."],
          ["The sentence is...", "Standard English", "a local form|ts", "a question|ts", "It uses the Standard form."]] ]
      ]), EQ([
        ["Why do we use Standard English in writing?", "It is the form often used in writing", "Local forms are always wrong|oc", "Writing has no rules|oc", "Writing often uses Standard English.", "OAK-TENSE"],
        ["What can help you check a verb form?", "Say it aloud and check", "Guess|ms", "Skip it|ms", "Try forms aloud.", "OAK-TENSE"],
        ["Which sentence uses the Standard form?", "We were late.", "We was late.|wp", "We is late.|wp", "We were is Standard English.", "NC-ENG"],
        ["Which sentence uses the Standard form with ‘I’?", "I did it.", "I done it.|wp", "I doed it.|wp", "I did is Standard English.", "NC-ENG"],
        ["What does the verb carry?", "The tense", "The noun|ms", "The full stop|ms", "The verb carries the tense.", "OAK-TENSE", true]
      ])),
      EL(8, "improve", "tidy-the-writing", [
        EB("Improve this: We was late and I done my work. Two verb forms need to change.", "We [was] late and I [done] my work.", "Two to fix", { m2: "We [were] late and I [did] my work." }),
        EB("Fix each in turn. We were late. Then I did my work.", "We [were] late.", "Fix we was"),
        EB("Read the whole sentence again to check that it sounds right and uses Standard English.", "We [were] late and I [did] my work.", "Read it again")
      ], EBD("Tidy the sentence", "Use the Standard English forms.", [
        ["Fix: we was late.", "We were late.", "was"],
        ["Fix: I done my work.", "I did my work.", "done"],
        ["Fix: they was hungry.", "They were hungry.", "was"]
      ]), EQ([
        ["Which is the improved sentence?", "We were late and I did my work.", "We was late and I done my work.|wp", "We was late and I did my work.|wp", "Both forms are Standard English.", "NC-ENG"],
        ["Which fixes: They was hungry?", "They were hungry.", "They is hungry.|wp", "They are were hungry.|wp", "They goes with were.", "NC-ENG"],
        ["Which fixes: He were my friend?", "He was my friend.", "He are my friend.|wp", "He is were my friend.|wp", "He goes with was.", "OAK-TENSE"],
        ["Why read the whole sentence again?", "To check every verb form", "To add commas only|ms", "To make it shorter|ms", "Check each verb.", "OAK-TENSE"],
        ["Which is the Standard English form with ‘I’?", "I did my homework.", "I done my homework.|wp", "I doed my homework.|wp", "I did is Standard English.", "NC-ENG", true]
      ])),
      EL(9, "evaluate", "true-or-false", [
        EB("Judge a claim. Someone says we was is Standard English. Check the curriculum example.", "We [was] late.", "Not Standard", { fact: "Year 4 learns we were instead of we was (National Curriculum)." }),
        EB("Someone says local spoken forms are bad. Not so. They are local spoken forms. Writing uses the Standard form.", "We [were] late.", "Writing: Standard form"),
        EB("Someone says tense is shown by the noun. The verb carries the tense.", "She [took] me to practice.", "The verb carries tense")
      ], ECL([
        ["Ali says: we was is the Standard English form.", "Is Ali right?", "No. We were is the Standard form", "Yes. It is the Standard form|oc", "Yes. We was is always correct|oc", "Standard English uses we were.", "NC-ENG"],
        ["Mei says: the verb carries the tense of a clause.", "Is Mei right?", "Yes. The verb shows when", "No. The noun carries tense|oc", "No. The full stop carries tense|oc", "The verb carries the tense.", "OAK-TENSE"],
        ["Sam says: I did is the Standard form and I done is not.", "Is Sam right?", "Yes. I did is Standard English", "No. I done is Standard|oc", "No. Neither is correct|oc", "The curriculum gives this example.", "NC-ENG"]
      ]), EQ([
        ["Which is true?", "Standard English is often used in writing", "Writing never uses Standard English|oc", "Standard English is only for songs|oc", "It is often used in writing.", "OAK-TENSE"],
        ["Which is the Standard form?", "They were hungry.", "They was hungry.|wp", "They is hungry.|wp", "They goes with were.", "NC-ENG"],
        ["Which is the Standard form with ‘I’?", "I did it.", "I done it.|wp", "I doed it.|wp", "I did is Standard English.", "NC-ENG"],
        ["What carries tense?", "The verb", "The noun|ms", "The full stop|ms", "The verb carries tense.", "OAK-TENSE"],
        ["Which goes with was?", "he", "we|wp", "they|wp", "He goes with was.", "NC-ENG", true]
      ])),
      EL(10, "transfer", "check-a-paragraph", [
        EB("Read a short paragraph and check every verb. Yesterday we was at the park. I done my jumps.", "Yesterday we [was] at the park. I [done] my jumps.", "Two to fix"),
        EB("Fix the first. We were at the park.", "Yesterday we [were] at the park.", "Fix 1"),
        EB("Fix the second. I did my jumps.", "I [did] my jumps.", "Fix 2")
      ], EPR("Check the verbs", [
        ["Read: Yesterday we was at the park. Which word should change?", "Yesterday we [was] at the park.", "Check", "Yesterday we [were] at the park.", "Were", ["Which should change?", ["was", "Yesterday", "park"], 0, "We goes with were."]],
        ["Read: I done my jumps. Which word should change?", "I [done] my jumps.", "Check", "I [did] my jumps.", "Did", ["Which should change?", ["done", "I", "jumps"], 0, "I did is Standard English."]],
        ["Read: He were my only friend. Which word should change?", "He [were] my only friend.", "Check", "He [was] my only friend.", "Was", ["Which should change?", ["were", "He", "friend"], 0, "He goes with was."]]
      ]), EQ([
        ["Which park sentence uses were correctly?", "Yesterday we were at the park.", "Yesterday we was at the park.|wp", "Yesterday we is at the park.|wp", "We were is Standard English.", "NC-ENG"],
        ["Which jumps sentence uses did correctly?", "I did my jumps.", "I done my jumps.|wp", "I doed my jumps.|wp", "I did is Standard English.", "NC-ENG"],
        ["Which friend sentence uses was correctly?", "He was my only friend.", "He were my only friend.|wp", "He are my only friend.|wp", "He was is Standard English.", "OAK-TENSE"],
        ["Which is the corrected version of: We was at the park and I done my jumps?", "We were at the park and I did my jumps.", "We was at the park and I did my jumps.|wp", "We were at the park and I done my jumps.|wp", "Both verb forms need to change.", "NC-ENG"],
        ["Which is the Standard English form?", "We were late.", "We was late.|wp", "We is late.|wp", "We were is Standard English.", "NC-ENG", true]
      ])),
      EL(11, "justify", "say-why-this-form", [
        EB("A good writer can say why. We were is right because we goes with were in Standard English.", "We [were] late.", "Say why"),
        EB("I did is right because did is the Standard form for a finished action.", "I [did] my homework.", "Say why"),
        EB("Use the words verb, tense and Standard English.", "She [took] me to practice.", "Use the words")
      ], EEX("Say why", "Name the verb and the rule.", [
        ["Why is it We were the only ones left?", [
          ["Were is a...", "verb", "noun|ts", "adjective|ts", "It is the verb."],
          ["We goes with...", "were", "was|wp", "is|wp", "We were is Standard English."],
          ["The form is used in...", "writing", "no writing|oc", "only jokes|oc", "Standard English is often used in writing."],
          ["The verb also carries...", "the tense", "the noun|ms", "the full stop|ms", "The verb carries tense."]] ],
        ["Why is it I did my homework?", [
          ["Did is a...", "verb", "noun|ts", "adjective|ts", "It is the verb."],
          ["I goes with...", "did", "done|wp", "doed|wp", "I did is Standard English."],
          ["The form is used in...", "writing", "no writing|oc", "only jokes|oc", "Standard English is often used in writing."],
          ["The verb also carries...", "the tense", "the noun|ms", "the full stop|ms", "The verb carries tense."]] ]
      ]), EQ([
        ["Why is we were correct?", "It is the Standard English form", "We is a verb|ms", "Were is a noun|ms", "We goes with were.", "NC-ENG"],
        ["Why is I did correct?", "It is the Standard English form", "I is a verb|ms", "Did is a noun|ms", "I did is Standard English.", "NC-ENG"],
        ["What does the verb tell us?", "When something happens", "Who owns it|ms", "How many there are|ms", "The verb carries tense.", "OAK-TENSE"],
        ["What is Standard English?", "The form of English often used in writing", "A secret code|ms", "Only for songs|ms", "It is often used in writing.", "OAK-TENSE"],
        ["Which goes with were?", "they", "she|wp", "it|wp", "They goes with were.", "NC-ENG", true]
      ])),
      EL(12, "create", "write-with-standard-english", [
        EB("Now write. Use were with we, you and they. Use was with I, he, she and it. Use did, not done.", "[We] were  [she] was  [I] did", "Choose well"),
        EB("Write a sentence about yesterday. Yesterday we were at the park.", "Yesterday [we] [were] at the park.", "Write one"),
        EB("Write a second. I did my jumps.", "[I] [did] my jumps.", "Write two")
      ], EBD("Write Standard English", "Choose the forms.", [
        ["Write about we at the park.", "We were at the park.", "was"],
        ["Write about I and homework.", "I did my homework.", "done"],
        ["Write about he and a friend.", "He was my friend.", "were"]
      ]), EQ([
        ["Which writing sentence about the park is correct?", "We were at the park.", "We was at the park.|wp", "We is at the park.|wp", "We were is Standard English.", "NC-ENG"],
        ["Which writing sentence about homework is correct?", "I did my homework.", "I done my homework.|wp", "I doed my homework.|wp", "I did is Standard English.", "NC-ENG"],
        ["Which writing sentence about a friend is correct?", "He was my friend.", "He were my friend.|wp", "He are my friend.|wp", "He was is Standard English.", "OAK-TENSE"],
        ["Which word goes with was when one girl is meant?", "she", "we|wp", "you|wp", "She goes with was.", "NC-ENG"],
        ["What does the verb carry?", "The tense", "The noun|ms", "The full stop|ms", "The verb carries the tense.", "OAK-TENSE", true]
      ]))
    ]
  });
})();
