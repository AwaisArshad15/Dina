(function () {
  ESPELL({
    id: "eng4-sp-ous", title: "Spelling: the suffix -ous", pat: "-ous", wp: ["-us", "-ouse"],
    rule: "Sometimes the root word is obvious and the usual rules apply for adding suffixes beginning with vowel letters. -our is changed to -or before -ous is added. A final e of the root word must be kept if the soft g sound is to be kept. If there is an ee sound before -ous it is usually spelt i, but a few words have e.",
    ruleShort: "-our changes to -or, a final e stays after g, and the ee sound is usually i",
    wr: ["-our stays -our before -ous", "a final e is always dropped"],
    ruleFact: "With -ous, -our changes to -or (humorous), a final e stays after g (courageous), and an ee sound before -ous is usually i, with a few e words (National Curriculum, Appendix 1).",
    ex: "Hideous, spontaneous and courteous have e before -ous.",
    src: "NC-ENG", SRC: ENCSRC("the suffix -ous, as in poisonous, dangerous, famous, humorous, vigorous, courageous, outrageous, serious, curious and hideous"), decoys: "us ouse or our",
    ruleLabel: "Adjective ending -ous", otherLabel: "Noun ending -us",
    others: ["circus", "bonus", "focus", "cactus", "genius", "virus", "status", "campus"],
    words: [
      ["poisonous", "poisonus|poisenous", "poison ous", "containing poison that can harm you"],
      ["dangerous", "dangerus|dangerouse", "danger ous", "likely to cause harm"],
      ["famous", "famus|famouse", "fam ous", "known by many people"],
      ["humorous", "humourous|humerous", "humor ous", "funny"],
      ["vigorous", "vigourous|vigorus", "vigor ous", "full of energy and strength"],
      ["courageous", "couragous|courajous", "courage ous", "brave"],
      ["outrageous", "outragous|outrajous", "outrage ous", "shockingly bad or wrong"],
      ["serious", "serius|serrious", "ser i ous", "not joking, or very important"],
      ["curious", "curius|currious", "cur i ous", "eager to find out"],
      ["hideous", "hidious|hideus", "hid e ous", "very ugly"]
    ],
    claims: [
      ["Mei says: -our is changed to -or before -ous is added, as in humorous.", "Is Mei right?", "Yes. Humour becomes humor plus ous", "No. The -our stays the same|rs", "No. The -our is changed to -er|rs", "The National Curriculum says -our is changed to -or before -ous."],
      ["Sam says: courageous drops the e from courage.", "Is Sam right?", "No. The e is kept so the g still sounds soft", "Yes. A final e is always dropped|rs", "Yes. The e becomes i|rs", "A final e must be kept if the soft g sound is to be kept."],
      ["Ali says: the ee sound before -ous is usually spelt i.", "Is Ali right?", "Yes. As in serious and curious, with a few e words", "No. It is always spelt e|rs", "No. It is always spelt ee|rs", "It is usually spelt i, but a few words such as hideous have e."]
    ],
    fixes: [
      ["dangerous", "The cliff is dangerous.", "The cliff is dangerus.", "The cliff is dangerouse."],
      ["famous", "She is a famous singer.", "She is a famus singer.", "She is a famouse singer."],
      ["courageous", "The firefighter was courageous.", "The firefighter was couragous.", "The firefighter was courajous."],
      ["serious", "It is a serious problem.", "It is a serius problem.", "It is a serrious problem."]
    ]
  });
  ESPELL({
    id: "eng4-sp-shun", title: "Spelling: -tion, -ssion, -sion and -cian", pat: "-tion, -ssion, -sion or -cian", wp: ["-shun", "-cion"],
    rule: "Strictly speaking, the suffixes are -ion and -ian. Clues about whether to put t, s, ss or c before these suffixes often come from the last letter or letters of the root word. -tion is the most common spelling and is used if the root word ends in t or te. -ssion is used if the root word ends in ss or -mit. -sion is used if the root word ends in d or se. -cian is used if the root word ends in c or cs.",
    ruleShort: "look at the end of the root word to choose -tion, -ssion, -sion or -cian",
    wr: ["always spell the shun sound as -shun", "always spell the shun sound as -tion"],
    ruleFact: "-tion if the root ends in t or te; -ssion if it ends in ss or -mit; -sion if it ends in d or se; -cian if it ends in c or cs (National Curriculum, Appendix 1).",
    ex: "Attend gives attention and intend gives intention, which are exceptions.",
    src: "NC-ENG", SRC: ENCSRC("endings which sound like /ʃən/, spelt -tion, -sion, -ssion or -cian, as in invention, expression, expansion and musician"), decoys: "tion ssion sion cian",
    ruleLabel: "Spelt -tion or -ssion", otherLabel: "Spelt -sion or -cian",
    others: ["expansion", "extension", "comprehension", "tension", "musician", "electrician", "magician", "politician"],
    words: [
      ["invention", "invenshun|inventsion", "in ven tion", "a new thing that someone has made up"],
      ["hesitation", "hesitashun|hesitasion", "hes i ta tion", "a pause because you are unsure"],
      ["expression", "expresion|expretion", "ex pres sion", "a look on someone's face"],
      ["discussion", "discusion|discustion", "dis cus sion", "a talk about a topic"],
      ["permission", "permision|permishun", "per mis sion", "being allowed to do something"],
      ["admission", "admision|admiscion", "ad mis sion", "being allowed in, or owning up"],
      ["injection", "injeckshun|injectian", "in jec tion", "a jab with a needle"],
      ["completion", "completshun|compleetion", "com ple tion", "finishing something"],
      ["musician", "musishun|musition", "mu si cian", "a person who plays music"],
      ["expansion", "expanshun|expantion", "ex pan sion", "growing bigger"]
    ],
    claims: [
      ["Mei says: -tion is the most common spelling and is used if the root word ends in t or te.", "Is Mei right?", "Yes. As in invention and hesitation", "No. -tion is rarely used|rs", "No. -tion is used if the root ends in c|rs", "The National Curriculum says -tion is the most common spelling."],
      ["Sam says: musician is spelt with -tion.", "Is Sam right?", "No. The root word music ends in c so it is -cian", "Yes. Every shun sound is -tion|rs", "Yes. It is spelt musition|rs", "-cian is used if the root word ends in c or cs."],
      ["Ali says: permission is spelt with -ssion because the root word permit ends in -mit.", "Is Ali right?", "Yes. -ssion is used if the root ends in ss or -mit", "No. It is spelt permishun|rs", "No. -ssion is used if the root ends in d|rs", "Root words ending in -mit give -ssion."]
    ],
    fixes: [
      ["invention", "The wheel was a great invention.", "The wheel was a great invenshun.", "The wheel was a great inventsion."],
      ["discussion", "We had a class discussion.", "We had a class discusion.", "We had a class discustion."],
      ["musician", "The musician played the violin.", "The musishun played the violin.", "The musition played the violin."],
      ["permission", "I asked for permission.", "I asked for permision.", "I asked for permishun."]
    ]
  });
  ESPELL({
    id: "eng4-sp-ly", title: "Spelling: the suffix -ly", pat: "-ly", wp: ["-ley", "-lly"],
    rule: "The suffix -ly is added to an adjective to form an adverb. The suffix starts with a consonant letter, so it is added straight on to most root words. If the root word ends in y with a consonant before it, the y changes to i, but only if the root word has more than one syllable. If the root word ends with -le, the -le changes to -ly. If it ends with -ic, -ally is added, except in publicly. The words truly, duly and wholly are exceptions.",
    ruleShort: "add -ly straight on, but y becomes i, -le becomes -ly and -ic becomes -ically",
    wr: ["always double the l", "always drop the last letter of the root word"],
    ruleFact: "-ly is added to an adjective to form an adverb; y changes to i after a consonant in longer words, -le becomes -ly, and -ic becomes -ically (National Curriculum, Appendix 1).",
    ex: "Truly, duly and wholly are exceptions, and publicly is the exception to -ically.",
    src: "NC-ENG", SRC: ENCSRC("the suffix -ly added to an adjective to form an adverb, as in sadly, completely, usually, finally, happily, gently, simply, basically and truly"), decoys: "ally ily ley",
    ruleLabel: "Adverb made with -ly", otherLabel: "Ends in -ly, not an adverb",
    others: ["family", "July", "butterfly", "supply", "reply", "jelly", "belly", "lily"],
    words: [
      ["sadly", "sadley|sadlly", "sad ly", "in a sad way"],
      ["completely", "completly|completley", "complete ly", "in every part, totally"],
      ["usually", "usualy|usuallly", "usual ly", "most of the time"],
      ["finally", "finaly|finnally", "final ly", "at last"],
      ["happily", "happyly|happilly", "happi ly", "in a happy way"],
      ["angrily", "angryly|angrilly", "angri ly", "in an angry way"],
      ["gently", "gentley|gentlly", "gent ly", "in a soft and kind way"],
      ["simply", "simplely|simpley", "simp ly", "in an easy or plain way"],
      ["basically", "basicly|basicaly", "basic ally", "in the most important ways"],
      ["truly", "truely|trualy", "tru ly", "really, sincerely"]
    ],
    claims: [
      ["Mei says: the suffix -ly is added to an adjective to form an adverb.", "Is Mei right?", "Yes. As in sad and sadly", "No. It is added to a verb to form a noun|rs", "No. It is added to a noun to form a verb|rs", "The National Curriculum says -ly is added to an adjective to form an adverb."],
      ["Sam says: happy plus ly is happyly.", "Is Sam right?", "No. The y changes to i to give happily", "Yes. The root word never changes|rs", "Yes. A second l is added|rs", "If the root word ends in y after a consonant, the y changes to i."],
      ["Ali says: basic plus ly is basicly.", "Is Ali right?", "No. Words ending in -ic add -ally, giving basically", "Yes. -ly is always added straight on|rs", "Yes. The c is doubled|rs", "If the root word ends with -ic, -ally is added."]
    ],
    fixes: [
      ["sadly", "She smiled sadly.", "She smiled sadley.", "She smiled sadlly."],
      ["completely", "The room was completely empty.", "The room was completly empty.", "The room was completley empty."],
      ["happily", "They lived happily.", "They lived happyly.", "They lived happilly."],
      ["finally", "Finally, the bell rang.", "Finaly, the bell rang.", "Finnally, the bell rang."]
    ]
  });
})();
