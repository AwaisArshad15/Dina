(function () {
  ESPELL({
    id: "eng4-sp-chk", title: "Spelling: the /k/ sound spelt ch", pat: "ch", wp: ["k", "c"],
    rule: "Some words from Greek have the /k/ sound spelt ch. Words such as chef, which come mostly from French, have the /ʃ/ sound spelt ch instead.",
    ruleShort: "the k sound is spelt ch in these Greek words, so learn them",
    wr: ["the k sound is always spelt k", "the k sound is always spelt c"],
    ruleFact: "The /k/ sound is spelt ch in words of Greek origin such as scheme, chorus, chemist, echo and character; chef, chalet, machine and brochure have /ʃ/ spelt ch (National Curriculum, Appendix 1).",
    ex: "Words such as chef and machine, from French, have the sh sound.",
    src: "NC-ENG", SRC: ENCSRC("words with the /k/ sound spelt ch, Greek in origin, as in scheme, chorus, chemist, echo and character, and words with the /ʃ/ sound spelt ch, mostly French in origin, as in chef, chalet, machine and brochure"), decoys: "k c ck sh",
    ruleLabel: "Sounds like k, spelt ch", otherLabel: "Sounds like sh, spelt ch",
    others: ["chef", "chalet", "machine", "brochure", "parachute", "chute", "chauffeur", "sachet"],
    words: [
      ["scheme", "skeme|scheem", "sch eme", "a plan"],
      ["chorus", "corus|chorrus", "ch or us", "a group of singers, or the part of a song that repeats"],
      ["chemist", "kemist|chemest", "ch em ist", "a person who studies or sells chemicals and medicines"],
      ["echo", "eko|ecko", "e ch o", "a sound that bounces back"],
      ["character", "karacter|charactor", "ch ar ac ter", "a person in a story"],
      ["school", "scool|skool", "sch ool", "where children learn"],
      ["stomach", "stomack|stumach", "stom ach", "the part of the body where food goes"],
      ["orchestra", "orkestra|orchastra", "or ch es tra", "a large group of musicians"],
      ["Christmas", "Chrismas|Cristmas", "Christ mas", "the festival on 25 December"],
      ["chaos", "kaos|chaus", "ch a os", "complete disorder"]
    ],
    claims: [
      ["Mei says: the k sound in chemist is spelt ch.", "Is Mei right?", "Yes. It is a Greek word with the k sound spelt ch", "No. It is spelt with k|rs", "No. It is spelt with ck|rs", "Words of Greek origin often spell the k sound ch."],
      ["Sam says: chef starts with the k sound.", "Is Sam right?", "No. It has the sh sound, in a word from French", "Yes. All ch words have the k sound|rs", "Yes. It is a Greek word|rs", "Chef has the /ʃ/ sound spelt ch."],
      ["Ali says: chorus is spelt corus because the k sound is spelt c.", "Is Ali right?", "No. It is spelt chorus with ch", "Yes. Spell it as it sounds|rs", "Yes. The k sound is always c|rs", "Chorus is a Greek word with the k sound spelt ch."]
    ],
    fixes: [
      ["school", "I walk to school.", "I walk to scool.", "I walk to skool."],
      ["chemist", "The chemist sold medicine.", "The kemist sold medicine.", "The chemest sold medicine."],
      ["orchestra", "The orchestra played loudly.", "The orkestra played loudly.", "The orchastra played loudly."],
      ["character", "My favourite character is funny.", "My favourite karacter is funny.", "My favourite charactor is funny."]
    ]
  });
  ESPELL({
    id: "eng4-sp-guequ", title: "Spelling: the endings -gue and -que", pat: "-gue or -que", wp: ["-g or -k", "-gg or -ck"],
    rule: "Words ending with the /g/ sound are spelt -gue and words ending with the /k/ sound are spelt -que. These words come from French.",
    ruleShort: "the g sound at the end is -gue and the k sound at the end is -que",
    wr: ["both sounds are spelt -ck", "both sounds are spelt -g"],
    ruleFact: "Words ending with the /g/ sound spelt -gue and the /k/ sound spelt -que are French in origin, as in league, tongue, antique and unique (National Curriculum, Appendix 1).",
    ex: "The u in these endings is silent.",
    src: "NC-ENG", SRC: ENCSRC("words ending with the /g/ sound spelt -gue and the /k/ sound spelt -que, French in origin, as in league, tongue, antique and unique"), decoys: "gue que g k",
    ruleLabel: "Ends in -gue (g sound)", otherLabel: "Ends in -que (k sound)",
    others: ["antique", "unique", "technique", "mosque", "plaque", "cheque", "boutique", "oblique"],
    words: [
      ["league", "leeg|leag", "lea gue", "a group of teams that play each other"],
      ["tongue", "tung|tounge", "ton gue", "the part of the mouth used for tasting"],
      ["plague", "plag|plauge", "pla gue", "a deadly disease that spreads fast"],
      ["vague", "vage|vaigue", "va gue", "not clear"],
      ["catalogue", "catalog|catalouge", "cata logue", "a book listing things for sale"],
      ["dialogue", "dialog|dialouge", "dia logue", "a conversation in a story or play"],
      ["rogue", "roge|rogeu", "ro gue", "a cheeky or dishonest person"],
      ["fatigue", "fateeg|fatigeu", "fa tigue", "great tiredness"],
      ["antique", "anteek|antiqe", "an tique", "a very old and valuable object"],
      ["unique", "uneek|unic", "u nique", "one of a kind"]
    ],
    claims: [
      ["Mei says: the g sound at the end of league is spelt -gue.", "Is Mei right?", "Yes. As in league and tongue", "No. It is spelt -g|rs", "No. It is spelt -que|rs", "Words ending with the /g/ sound can be spelt -gue."],
      ["Sam says: antique ends in -ck because of its sound.", "Is Sam right?", "No. The k sound is spelt -que", "Yes. The k sound is always -ck|rs", "Yes. It is spelt antick|rs", "Antique ends with the /k/ sound spelt -que."],
      ["Ali says: words ending in -gue and -que are French in origin.", "Is Ali right?", "Yes. That is where these spellings come from", "No. They are all Greek|rs", "No. They are all Latin|rs", "The National Curriculum says these words are French in origin."]
    ],
    fixes: [
      ["league", "Our team is top of the league.", "Our team is top of the leeg.", "Our team is top of the leag."],
      ["tongue", "I burnt my tongue on the soup.", "I burnt my tung on the soup.", "I burnt my tounge on the soup."],
      ["unique", "Every snowflake is unique.", "Every snowflake is uneek.", "Every snowflake is unic."],
      ["antique", "The vase is an antique.", "The vase is an anteek.", "The vase is an antiqe."]
    ]
  });
  ESPELL({
    id: "eng4-sp-sc", title: "Spelling: the /s/ sound spelt sc", pat: "sc", wp: ["s", "ss"],
    rule: "Some words from Latin have the /s/ sound spelt sc.",
    ruleShort: "the s sound is spelt sc in these Latin words, so learn them",
    wr: ["the s sound is always spelt s", "the s sound is always spelt ss"],
    ruleFact: "The /s/ sound is spelt sc in words of Latin origin such as science, scene, discipline, fascinate and crescent (National Curriculum, Appendix 1).",
    ex: "Many words with the s sound use s or c alone, such as sun and city.",
    src: "NC-ENG", SRC: ENCSRC("words with the /s/ sound spelt sc, Latin in origin, as in science, scene, discipline, fascinate and crescent"), decoys: "s ss c sc",
    ruleLabel: "S sound spelt sc", otherLabel: "S sound spelt s or c",
    others: ["sun", "city", "circle", "face", "sister", "price", "bus", "cinema"],
    words: [
      ["science", "sience|scinece", "sci ence", "the study of the natural world"],
      ["scene", "sceen|seen", "sc ene", "a view, or part of a play"],
      ["discipline", "disipline|discippline", "dis ci pline", "training that teaches self-control"],
      ["fascinate", "fassinate|fasinate", "fas ci nate", "to interest very much"],
      ["crescent", "cresent|crescint", "cres cent", "a thin curved moon shape"],
      ["scissors", "sissors|scisors", "sc iss ors", "a tool with two blades for cutting paper"],
      ["muscle", "mussle|muscel", "mus cle", "tissue that makes your body move"],
      ["scent", "sent|scint", "sc ent", "a smell"],
      ["descend", "decend|desend", "de scend", "to go down"],
      ["ascend", "acend|assend", "a scend", "to go up"]
    ],
    claims: [
      ["Mei says: the s sound at the start of science is spelt sc.", "Is Mei right?", "Yes. It is a Latin word with the s sound spelt sc", "No. It is spelt with s only|rs", "No. It is spelt with ss|rs", "Science is one of the words with /s/ spelt sc."],
      ["Sam says: scene is spelt seen because of its sound.", "Is Sam right?", "No. Scene has sc, and seen means saw", "Yes. Spell it as it sounds|rs", "Yes. They are the same word|rs", "Scene has the /s/ sound spelt sc."],
      ["Ali says: the s sound in descend is spelt sc.", "Is Ali right?", "Yes. It is spelt de plus scend", "No. It is spelt decend|rs", "No. It is spelt dessend|rs", "Descend has the /s/ sound spelt sc."]
    ],
    fixes: [
      ["science", "We did a science experiment.", "We did a sience experiment.", "We did a scinece experiment."],
      ["scene", "It was a funny scene in the play.", "It was a funny sceen in the play.", "It was a funny seen in the play."],
      ["scissors", "Pass the scissors please.", "Pass the sissors please.", "Pass the scisors please."],
      ["crescent", "The moon was a thin crescent.", "The moon was a thin cresent.", "The moon was a thin crescint."]
    ]
  });
  ESPELL({
    id: "eng4-sp-ei", title: "Spelling: the /eɪ/ sound spelt ei, eigh or ey", pat: "ei, eigh or ey", wp: ["ay or a-e", "ai"],
    rule: "The /eɪ/ sound, as in day, is spelt ei, eigh or ey in some words.",
    ruleShort: "the ay sound is spelt ei, eigh or ey in these words, so learn them",
    wr: ["the ay sound is always spelt ay", "the ay sound is always spelt ai"],
    ruleFact: "The /eɪ/ sound is spelt ei, eigh or ey in words such as vein, weigh, eight, neighbour, they and obey (National Curriculum, Appendix 1).",
    ex: "Many words spell the ay sound with ay, ai or a-e, such as day, rain and cake.",
    src: "NC-ENG", SRC: ENCSRC("words with the /eɪ/ sound spelt ei, eigh or ey, as in vein, weigh, eight, neighbour, they and obey"), decoys: "ay ai ei eigh ey",
    ruleLabel: "Ay sound spelt ei, eigh or ey", otherLabel: "Ay sound spelt ay, ai or a-e",
    others: ["day", "play", "cake", "plane", "rain", "snail", "make", "tray"],
    words: [
      ["vein", "vane|vayn", "v ein", "a tube that carries blood"],
      ["weigh", "way|weih", "w eigh", "to find how heavy something is"],
      ["eight", "ate|eigt", "eigh t", "the number after seven"],
      ["neighbour", "naybour|neibour", "n eigh bour", "a person who lives next door"],
      ["they", "thay|thei", "th ey", "the word for more than one person already mentioned"],
      ["obey", "obay|obei", "ob ey", "to do what you are told"],
      ["sleigh", "slay|slaigh", "sl eigh", "a sledge pulled by animals"],
      ["grey", "grai|graey", "gr ey", "the colour between black and white"],
      ["veil", "vail|veyl", "v ei l", "a thin cloth that covers the face"],
      ["freight", "frate|freite", "fr eigh t", "goods carried by lorry, ship or train"]
    ],
    claims: [
      ["Mei says: the ay sound can be spelt ei, eigh or ey.", "Is Mei right?", "Yes. As in vein, weigh and they", "No. It is only ever spelt ay|rs", "No. It is only ever spelt ai|rs", "The /eɪ/ sound is spelt ei, eigh or ey in some words."],
      ["Sam says: neighbour is spelt naybour.", "Is Sam right?", "No. It has eigh for the ay sound", "Yes. Spell it as it sounds|rs", "Yes. It has ey in the middle|rs", "Neighbour has the /eɪ/ sound spelt eigh."],
      ["Ali says: eight is spelt ate.", "Is Ali right?", "No. Ate is a different word and eight has eigh", "Yes. They are spelt the same way|rs", "Yes. Eight is spelt eyt|rs", "Eight has the /eɪ/ sound spelt eigh."]
    ],
    fixes: [
      ["weigh", "I weigh the flour.", "I way the flour.", "I weih the flour."],
      ["neighbour", "My neighbour waved hello.", "My naybour waved hello.", "My neibour waved hello."],
      ["obey", "Dogs learn to obey.", "Dogs learn to obay.", "Dogs learn to obei."],
      ["sleigh", "Santa rides a sleigh.", "Santa rides a slay.", "Santa rides a slaigh."]
    ]
  });
})();
