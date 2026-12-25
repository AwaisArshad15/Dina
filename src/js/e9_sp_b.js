(function () {
  ESPELL({
    id: "eng4-sp-double", title: "Spelling: doubling the last consonant", pat: "a doubled last consonant", wp: ["a single consonant", "an extra vowel"],
    rule: "If the last syllable of a word is stressed and ends with one consonant letter which has just one vowel letter before it, the final consonant letter is doubled before any ending beginning with a vowel letter. The consonant letter is not doubled if the syllable is unstressed.",
    ruleShort: "double the final consonant when the last syllable is stressed",
    wr: ["double the final consonant every time", "never double a final consonant"],
    ruleFact: "Double the final consonant if the last syllable is stressed and ends with one consonant after one vowel; do not double it if the syllable is unstressed (National Curriculum, Appendix 1).",
    ex: "Garden and limit have an unstressed last syllable, so gardener and limited have no doubling.",
    src: "NC-ENG", SRC: ENCSRC("adding suffixes beginning with vowel letters to words of more than one syllable, as in forgetting, beginning, preferred, gardening and limited"), decoys: "ing ed er",
    ruleLabel: "Final consonant doubled", otherLabel: "Not doubled",
    others: ["gardening", "gardener", "limited", "visiting", "offering", "opening", "listening", "happening"],
    words: [
      ["forgetting", "forgeting|foregetting", "for get ting", "not remembering"],
      ["beginning", "begining|begginning", "be gin ning", "the start of something"],
      ["beginner", "beginer|begginer", "be gin ner", "someone who has just started to learn"],
      ["preferred", "prefered|preferd", "pre fer red", "liked better"],
      ["forgotten", "forgoten|forgottan", "for got ten", "no longer remembered"],
      ["admitted", "admited|admitd", "ad mit ted", "owned up to something you did"],
      ["regretted", "regreted|regretd", "re gret ted", "felt sorry about something you did"],
      ["controlled", "controled|controlld", "con trol led", "kept in order or in charge of"],
      ["committed", "commited|commitd", "com mit ted", "promised to give yourself to a task"],
      ["occurred", "occured|occurd", "oc cur red", "happened"]
    ],
    claims: [
      ["Mei says: you double the n in gardener because you add -er.", "Is Mei right?", "No. The last syllable of garden is not stressed so nothing is doubled", "Yes. You always double before -er|rs", "Yes. Every final consonant is doubled|rs", "The consonant is not doubled if the syllable is unstressed."],
      ["Sam says: prefer becomes preferred because the stress is on the last syllable.", "Is Sam right?", "Yes. The stressed last syllable ends in one consonant after one vowel so the r is doubled", "No. The r is never doubled|rs", "No. Only words with one syllable double|rs", "A stressed last syllable ending in one consonant after one vowel doubles it."],
      ["Ali says: limited has a double t because it ends in -ed.", "Is Ali right?", "No. The last syllable of limit is not stressed so the t stays single", "Yes. Every word ending in -ed has a double letter|rs", "Yes. Limit has a stressed last syllable|rs", "The consonant letter is not doubled if the syllable is unstressed."]
    ],
    fixes: [
      ["forgetting", "I keep forgetting my pencil.", "I keep forgeting my pencil.", "I keep foregetting my pencil."],
      ["beginning", "The beginning of the film was funny.", "The begining of the film was funny.", "The begginning of the film was funny."],
      ["preferred", "She preferred the red hat.", "She prefered the red hat.", "She preferd the red hat."],
      ["controlled", "He controlled the puppet carefully.", "He controled the puppet carefully.", "He controlld the puppet carefully."]
    ]
  });
  ESPELL({
    id: "eng4-sp-y", title: "Spelling: the /ɪ/ sound spelt y", pat: "y", wp: ["i", "ey"],
    rule: "The /ɪ/ sound is spelt y elsewhere than at the end of words. These words should be learnt as needed.",
    ruleShort: "the short i sound is spelt y in these words, so learn them",
    wr: ["the short i sound is always spelt with i", "the short i sound is spelt ey"],
    ruleFact: "The /ɪ/ sound is spelt y elsewhere than at the end of words, as in myth, gym, Egypt, pyramid and mystery; learn these words as needed (National Curriculum, Appendix 1).",
    ex: "Many words with the short i sound are spelt with i, such as pill and window.",
    src: "NC-ENG", SRC: ENCSRC("the /ɪ/ sound spelt y elsewhere than at the end of words, as in myth, gym, Egypt, pyramid and mystery"), decoys: "i e ey",
    ruleLabel: "Short i spelt y", otherLabel: "Short i spelt i",
    others: ["pill", "little", "finish", "limit", "window", "insect", "simple", "fish"],
    words: [
      ["myth", "mith|myeth", "my th", "an old story about gods or heroes"],
      ["gym", "gim|jym", "g y m", "a room used for exercise"],
      ["Egypt", "Egipt|Eygpt", "E gy pt", "the country of the pharaohs"],
      ["pyramid", "piramid|pyrimid", "py ra mid", "a stone tomb with triangle sides"],
      ["mystery", "mistery|mysterey", "mys ter y", "something nobody can explain"],
      ["symbol", "simbol|symbal", "sym bol", "a sign that stands for something"],
      ["crystal", "cristal|crystel", "crys tal", "a clear hard shape like quartz"],
      ["system", "sistem|systum", "sys tem", "a set of parts that work together"],
      ["rhythm", "rythm|rhythem", "rhy thm", "a regular beat in music"],
      ["typical", "tipical|typicle", "typ i cal", "normal for its kind"]
    ],
    claims: [
      ["Mei says: the short i sound in pyramid is spelt with an i.", "Is Mei right?", "No. It is spelt with a y", "Yes. It is always spelt i|rs", "Yes. It is spelt ey|rs", "Pyramid is one of the words where the short i sound is spelt y."],
      ["Sam says: you can work out the y in mystery from a simple rule.", "Is Sam right?", "No. These words should be learnt, so you remember the y", "Yes. One rule covers every word|rs", "Yes. The y always comes after m|rs", "The National Curriculum says these words should be learnt as needed."],
      ["Ali says: gym is spelt gim because it sounds like gim.", "Is Ali right?", "No. It is spelt gym with a y", "Yes. Spell it as it sounds|rs", "Yes. The short i sound is always spelt i|rs", "Gym is one of the words with the short i sound spelt y."]
    ],
    fixes: [
      ["myth", "We read a Greek myth today.", "We read a Greek mith today.", "We read a Greek mythe today."],
      ["Egypt", "The pyramids are in Egypt.", "The pyramids are in Egipt.", "The pyramids are in Eygpt."],
      ["mystery", "The book is a mystery story.", "The book is a mistery story.", "The book is a mysterey story."],
      ["system", "The school has a new system for lunch.", "The school has a new sistem for lunch.", "The school has a new systum for lunch."]
    ]
  });
})();
