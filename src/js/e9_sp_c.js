(function () {
  ESPELL({
    id: "eng4-sp-ou", title: "Spelling: the /ʌ/ sound spelt ou", pat: "ou", wp: ["u", "oo"],
    rule: "The /ʌ/ sound, the short u sound, is spelt ou in some words. These words should be learnt as needed.",
    ruleShort: "the short u sound is spelt ou in these words, so learn them",
    wr: ["the short u sound is always spelt u", "the short u sound is spelt oo"],
    ruleFact: "The /ʌ/ sound is spelt ou in words such as young, touch, double, trouble and country; learn these words as needed (National Curriculum, Appendix 1).",
    ex: "Many words with the short u sound are spelt u, such as run and butter.",
    src: "NC-ENG", SRC: ENCSRC("the /ʌ/ sound spelt ou, as in young, touch, double, trouble and country"), decoys: "u o ow",
    ruleLabel: "Short u spelt ou", otherLabel: "Short u spelt u",
    others: ["run", "jump", "umbrella", "butter", "sun", "cup", "bus", "mud"],
    words: [
      ["young", "yung|youg", "y oung", "not old"],
      ["touch", "tuch|toutch", "t ouch", "to feel with your fingers"],
      ["double", "dubble|doubel", "d ou ble", "twice as much"],
      ["trouble", "trubble|troubel", "tr ou ble", "difficulty or a problem"],
      ["country", "cuntry|countrey", "c oun try", "a land with its own government, like France"],
      ["couple", "cuple|coupel", "c ou ple", "two things or people together"],
      ["cousin", "cuzin|cousen", "c ou sin", "the child of your aunt or uncle"],
      ["courage", "currage|couradge", "c our age", "being brave"],
      ["southern", "suthern|southren", "s outh ern", "in the south"],
      ["nourish", "nurish|nourrish", "n our ish", "to feed so that you grow well"]
    ],
    claims: [
      ["Mei says: the short u sound in country is spelt with a u.", "Is Mei right?", "No. It is spelt ou", "Yes. It is always spelt u|rs", "Yes. It is spelt oo|rs", "Country is one of the words with the short u sound spelt ou."],
      ["Sam says: one simple rule tells you when the short u sound is spelt ou.", "Is Sam right?", "No. These words should be learnt", "Yes. One rule covers every word|rs", "Yes. It is always after y|rs", "The National Curriculum says these words should be learnt as needed."],
      ["Ali says: touch is spelt tuch because of its sound.", "Is Ali right?", "No. It is spelt touch with ou", "Yes. Spell it as it sounds|rs", "Yes. The short u sound is always spelt u|rs", "Touch is one of the words with the short u sound spelt ou."]
    ],
    fixes: [
      ["young", "My young brother is five.", "My yung brother is five.", "My youg brother is five."],
      ["double", "She ordered a double scoop of ice cream.", "She ordered a dubble scoop of ice cream.", "She ordered a doubel scoop of ice cream."],
      ["trouble", "We were in trouble with the teacher.", "We were in trubble with the teacher.", "We were in troubel with the teacher."],
      ["country", "France is a country in Europe.", "France is a cuntry in Europe.", "France is a countrey in Europe."]
    ]
  });
  ESPELL({
    id: "eng4-sp-inprefix", title: "Spelling: in- becomes il-, im- and ir-", pat: "il-, im- and ir-", wp: ["in- only", "un-"],
    rule: "Before a root word starting with l, in- becomes il. Before a root word starting with m or p, in- becomes im-. Before a root word starting with r, in- becomes ir-.",
    ruleShort: "in- becomes il- before l, im- before m or p, and ir- before r",
    wr: ["in- never changes", "in- becomes im- before every letter"],
    ruleFact: "Before a root word starting with l, in- becomes il-; before m or p it becomes im-; before r it becomes ir- (National Curriculum, Appendix 1).",
    ex: "Before other letters the prefix stays in-, as in inactive and incorrect.",
    src: "NC-ENG", SRC: ENCSRC("the prefix in- meaning not, which becomes il- before l, im- before m or p, and ir- before r, as in illegal, immature, impossible and irregular"), decoys: "in il im ir",
    ruleLabel: "Changes to il, im or ir", otherLabel: "Stays in-",
    others: ["inactive", "incorrect", "invisible", "incomplete", "insecure", "informal", "inaccurate", "indirect"],
    words: [
      ["illegal", "ilegal|inlegal", "il legal", "against the law"],
      ["illegible", "ilegible|inlegible", "il legible", "too messy to read"],
      ["immature", "imature|inmature", "im mature", "not fully grown up"],
      ["immortal", "imortal|inmortal", "im mortal", "living for ever"],
      ["impossible", "imposible|inpossible", "im possible", "not able to happen"],
      ["impatient", "impatent|inpatent", "im patient", "not willing to wait"],
      ["imperfect", "imperfact|inperfect", "im perfect", "not perfect"],
      ["irregular", "iregular|inregular", "ir regular", "not regular"],
      ["irrelevant", "irelevant|inrelevant", "ir relevant", "not connected to the matter"],
      ["irresponsible", "irresponsable|inresponsible", "ir responsible", "not showing care or duty"]
    ],
    claims: [
      ["Mei says: before a root word starting with p, in- becomes im-.", "Is Mei right?", "Yes. In impossible the prefix is im-", "No. It stays in- before p|rs", "No. It becomes ir- before p|rs", "In- becomes im- before a root word starting with m or p."],
      ["Sam says: impossible is in plus possible with no change.", "Is Sam right?", "No. The prefix changes to im- before p", "Yes. The prefix never changes|rs", "Yes. Only the root word changes|rs", "In- becomes im- before m or p."],
      ["Ali says: the prefix in- always means in or into.", "Is Ali right?", "No. In these words it means not", "Yes. It always means in or into|rs", "Yes. It always means again|rs", "The prefix in- can mean not or in and into. In these words it means not."]
    ],
    fixes: [
      ["illegal", "Stealing is illegal.", "Stealing is ilegal.", "Stealing is inlegal."],
      ["impossible", "It is impossible to count the stars.", "It is imposible to count the stars.", "It is inpossible to count the stars."],
      ["irregular", "That is an irregular shape.", "That is an iregular shape.", "That is an inregular shape."],
      ["immature", "The fruit was still immature.", "The fruit was still imature.", "The fruit was still inmature."]
    ]
  });
  ESPELL({
    id: "eng4-sp-prefix2", title: "Spelling: sub-, inter-, super-, anti- and auto-", pat: "the prefix plus the whole root word", wp: ["a changed root word", "a doubled letter"],
    rule: "Most prefixes are added to the beginning of root words without any changes in spelling.",
    ruleShort: "the prefix is added to the root word with no change in spelling",
    wr: ["the root word loses a letter", "a hyphen is always added"],
    ruleFact: "Most prefixes are added to the beginning of root words without any change in spelling, as in submarine, interact, supermarket, antiseptic and autograph (National Curriculum, Appendix 1).",
    ex: "Some words use a hyphen, such as anti-clockwise, so check the word.",
    src: "NC-ENG", SRC: ENCSRC("more prefixes sub-, inter-, super-, anti- and auto-, added to root words without changes in spelling, as in submarine, interact, supermarket, antiseptic and autograph"), decoys: "sub inter super anti auto",
    words: [
      ["submarine", "submareen|sumarine", "sub marine", "a ship that travels under water"],
      ["subheading", "subheding|subhedding", "sub heading", "a smaller title under a main heading"],
      ["submerge", "sumerge|submurge", "sub merge", "to go or put under water"],
      ["interact", "interackt|interakt", "inter act", "to act with each other"],
      ["international", "internashional|internasional", "inter national", "between different countries"],
      ["supermarket", "supermarkit|supamarket", "super market", "a big shop selling food"],
      ["superstar", "supastar|superstarr", "super star", "a very famous person"],
      ["antiseptic", "antiseptik|antisceptic", "anti septic", "a cream that stops germs"],
      ["autograph", "autograff|otograph", "auto graph", "a famous person's signature"],
      ["autobiography", "autobiografy|otobiography", "auto bio graphy", "the story of your life written by you"]
    ],
    claims: [
      ["Mei says: most prefixes are added to the beginning of a root word without any change in spelling.", "Is Mei right?", "Yes. The root word stays the same", "No. The root word always loses a letter|rs", "No. The root word is always doubled|rs", "The National Curriculum says most prefixes are added without any changes in spelling."],
      ["Sam says: supermarket is super joined to market with nothing changed.", "Is Sam right?", "Yes. Both parts keep every letter", "No. One m is dropped|rs", "No. A hyphen must be added|rs", "The prefix super- is added with no change in spelling."],
      ["Ali says: autograph is spelt otograph because of its sound.", "Is Ali right?", "No. It starts with the prefix auto-", "Yes. Spell it as it sounds|rs", "Yes. Auto- is spelt oto-|rs", "The prefix auto- is spelt auto."]
    ],
    fixes: [
      ["submarine", "The submarine dived deep.", "The submareen dived deep.", "The sumarine dived deep."],
      ["international", "She plays for an international team.", "She plays for an internashional team.", "She plays for an internasional team."],
      ["supermarket", "We shop at the supermarket.", "We shop at the supermarkit.", "We shop at the supamarket."],
      ["autograph", "He signed an autograph for me.", "He signed an autograff for me.", "He signed an otograph for me."]
    ]
  });
  ESPELL({
    id: "eng4-sp-sureture", title: "Spelling: the endings -sure and -ture", pat: "-sure or -ture", wp: ["-sher or -cher", "-zure or -chure"],
    rule: "The ending that sounds like zhuh, as in measure, is always spelt -sure. The ending that sounds like chuh is often spelt -ture, but check that the word is not a root word ending in (t)ch with an er ending, such as teacher.",
    ruleShort: "the zhuh ending is always -sure and the chuh ending is often -ture",
    wr: ["both endings are always spelt -ture", "both endings are spelt as they sound"],
    ruleFact: "The ending sounding like zhuh is always spelt -sure; the ending sounding like chuh is often spelt -ture, but check for root words ending in (t)ch plus er (National Curriculum, Appendix 1).",
    ex: "Teacher, catcher, richer and stretcher are root words ending in ch plus er, so they are not spelt with -ture.",
    src: "NC-ENG", SRC: ENCSRC("words with endings that sound like zhuh or chuh, spelt -sure or -ture, as in measure, treasure, pleasure, enclosure, creature, furniture, picture, nature and adventure"), decoys: "sher cher zure",
    ruleLabel: "Ends in -sure or -ture", otherLabel: "Ends in ch plus er",
    others: ["teacher", "catcher", "richer", "stretcher", "butcher", "pitcher", "watcher", "searcher"],
    words: [
      ["measure", "mesure|measher", "mea sure", "to find the size of something"],
      ["treasure", "tresure|treasher", "trea sure", "gold and jewels hidden away"],
      ["pleasure", "plesure|pleasher", "plea sure", "a feeling of enjoyment"],
      ["enclosure", "enclosher|enclozure", "en clo sure", "a fenced area, like a zoo pen"],
      ["creature", "creacher|creeture", "crea ture", "any living animal"],
      ["furniture", "furnicher|furnature", "fur ni ture", "tables, chairs and beds"],
      ["picture", "pichure|pictcher", "pic ture", "a drawing or painting"],
      ["nature", "naycher|natchure", "na ture", "the plants, animals and weather of the world"],
      ["adventure", "advencher|adventshur", "ad ven ture", "an exciting journey or event"],
      ["future", "fewture|futcher", "fu ture", "the time that is still to come"]
    ],
    claims: [
      ["Mei says: the zhuh ending in measure is always spelt -sure.", "Is Mei right?", "Yes. That ending is always -sure", "No. It is sometimes spelt -ture|rs", "No. It is spelt -sher|rs", "The ending sounding like zhuh is always spelt -sure."],
      ["Sam says: teacher ends in -ture because it has the chuh sound.", "Is Sam right?", "No. It is the root word teach plus er", "Yes. Every chuh ending is -ture|rs", "Yes. The word is spelt as it sounds|rs", "Check that the word is not a root word ending in ch with an er ending."],
      ["Ali says: the chuh ending is often spelt -ture.", "Is Ali right?", "Yes. As in creature and picture, but check for ch plus er words", "No. It is never spelt -ture|rs", "No. It is always spelt -ture|rs", "The ending is often -ture, with some exceptions to check."]
    ],
    fixes: [
      ["measure", "Measure the table with a ruler.", "Mesure the table with a ruler.", "Measher the table with a ruler."],
      ["treasure", "They found buried treasure.", "They found buried tresure.", "They found buried treasher."],
      ["picture", "I drew a picture of a cat.", "I drew a pichure of a cat.", "I drew a pictcher of a cat."],
      ["adventure", "We went on an adventure.", "We went on an advencher.", "We went on an adventshur."]
    ]
  });
  ESPELL({
    id: "eng4-sp-sion", title: "Spelling: the /ʒən/ ending spelt -sion", pat: "-sion", wp: ["-tion", "-zion"],
    rule: "If the ending sounds like /ʒən/, the sound in the middle of television, it is spelt as -sion.",
    ruleShort: "the zhun ending is always spelt -sion",
    wr: ["the zhun ending is spelt -tion", "the zhun ending is spelt -zion"],
    ruleFact: "If the ending sounds like /ʒən/ it is spelt -sion, as in division, invasion, confusion, decision, collision and television (National Curriculum, Appendix 1).",
    ex: "Words with the shun sound are a different group, such as action and mention.",
    src: "NC-ENG", SRC: ENCSRC("endings which sound like /ʒən/, spelt -sion, as in division, invasion, confusion, decision, collision and television"), decoys: "tion shon zion",
    ruleLabel: "Zhun, spelt -sion", otherLabel: "Shun, spelt -tion",
    others: ["invention", "action", "station", "mention", "fiction", "nation", "section", "motion"],
    words: [
      ["division", "divizion|divishon", "di vi sion", "splitting into equal parts"],
      ["invasion", "invazion|invashion", "in va sion", "entering a country to take it over"],
      ["confusion", "confuzion|confushun", "con fu sion", "not knowing what is happening"],
      ["decision", "decishion|decizion", "de ci sion", "a choice you make"],
      ["collision", "collishun|colision", "col li sion", "a crash between two things"],
      ["television", "televison|televishion", "tele vi sion", "a screen showing programmes"],
      ["conclusion", "conclushion|conclution", "con clu sion", "the end or last part"],
      ["explosion", "explosian|explotion", "ex plo sion", "a sudden loud burst"],
      ["erosion", "erosian|erotion", "e ro sion", "the wearing away of rock or soil"],
      ["occasion", "ocasion|occazion", "oc ca sion", "a special event or time"]
    ],
    claims: [
      ["Mei says: if the ending sounds like zhun, it is spelt -sion.", "Is Mei right?", "Yes. As in television and decision", "No. It is spelt -tion|rs", "No. It is spelt -zion|rs", "The National Curriculum says an ending that sounds like /ʒən/ is spelt -sion."],
      ["Sam says: television ends in -tion because it sounds like shun.", "Is Sam right?", "No. The ending sounds like zhun and is spelt -sion", "Yes. All these endings are -tion|rs", "Yes. The ending is -cion|rs", "Television has the zhun sound, spelt -sion."],
      ["Ali says: decision has a z in it.", "Is Ali right?", "No. It ends in -sion", "Yes. The zhun sound is spelt z|rs", "Yes. It is spelt decizion|rs", "The zhun sound is spelt -sion."]
    ],
    fixes: [
      ["television", "We watched television after tea.", "We watched televison after tea.", "We watched televishion after tea."],
      ["decision", "I made a decision.", "I made a decishion.", "I made a decizion."],
      ["collision", "There was a collision on the road.", "There was a collishun on the road.", "There was a colision on the road."],
      ["division", "The teacher explained division.", "The teacher explained divizion.", "The teacher explained divishon."]
    ]
  });
})();
