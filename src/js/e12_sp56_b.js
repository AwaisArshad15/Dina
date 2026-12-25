(function () {
  function R(o) {
    const s = Object.assign({ year: 5, src: "NC-ENG", wp: ["a guess from the sound", "the first letter only"], wr: ["spell it only as it sounds", "pick any ending"] }, o);
    s.SRC = ENC56SRC(o.desc);
    ESPELL(s);
  }
  R({ id: "eng5-sp-ough1", title: "Spelling: ough, set one", pat: "the letter-string ough", desc: "words containing the letter-string ough, as in ought, bought, thought, nought, brought, fought, rough, tough, enough and cough",
    rule: "The letter-string ough is one of the trickiest spellings in English. It can be used to spell a number of different sounds. Learn each word with its ough.",
    ruleShort: "ough can spell many different sounds, so learn each word with its ough",
    ruleFact: "The letter-string ough is one of the trickiest spellings in English and can spell a number of different sounds (National Curriculum, Appendix 1).",
    ex: "Ought and bought sound like ort, but rough and tough sound like ruff and tuff.", decoys: "augh ow uff",
    words: [
      ["ought", "ouht|oght", "ought", "should, a word for duty"],
      ["bought", "bouht|boght", "b ought", "paid for something, past of buy"],
      ["thought", "thouht|thoght", "th ought", "had an idea in your mind"],
      ["nought", "nouht|noght", "n ought", "zero"],
      ["brought", "brouht|broght", "br ought", "carried here, past of bring"],
      ["fought", "fouht|foght", "f ought", "took part in a fight"],
      ["rough", "ruff|rouhg", "r ough", "not smooth"],
      ["tough", "tuff|touhg", "t ough", "hard to bend or break"],
      ["enough", "enuff|enouhg", "en ough", "as much as you need"],
      ["cough", "coff|couhg", "c ough", "to push air out of your throat noisily"]
    ],
    claims: [
      ["Mei says: ough is one of the trickiest spellings in English.", "Is Mei right?", "Yes. It spells many different sounds", "No. It always sounds the same|rs", "No. It is easy to spell|rs", "The letter-string ough can spell a number of different sounds."],
      ["Sam says: enough is spelt enuff.", "Is Sam right?", "No. It is spelt enough", "Yes. It is spelt as it sounds|rs", "Yes. It is spelt enouff|rs", "Enough is spelt with ough."],
      ["Ali says: bought and thought have the same ending spelling.", "Is Ali right?", "Yes. Both end in ought", "No. Thought ends in aught|rs", "No. Bought ends in ort|rs", "Both are spelt with ought."]
    ],
    fixes: [
      ["bought", "I bought a book.", "I boght a book.", "I bouht a book."],
      ["enough", "Is there enough food?", "Is there enuff food?", "Is there enouhg food?"],
      ["brought", "She brought her coat.", "She broght her coat.", "She brouht her coat."],
      ["cough", "I have a cough.", "I have a coff.", "I have a couhg."]
    ] });
  R({ id: "eng5-sp-ough2", title: "Spelling: ough, set two", pat: "the letter-string ough", desc: "words containing the letter-string ough, as in though, although, dough, through, thorough, borough, plough and bough",
    rule: "The letter-string ough is one of the trickiest spellings in English. It can be used to spell a number of different sounds. Learn each word with its ough.",
    ruleShort: "ough can spell many different sounds, so learn each word with its ough",
    ruleFact: "The letter-string ough is one of the trickiest spellings in English and can spell a number of different sounds (National Curriculum, Appendix 1).",
    ex: "Though and plough both have ough, but they sound quite different.", decoys: "ow oh ew",
    words: [
      ["though", "tho|thogh", "th ough", "in spite of the fact that"],
      ["although", "altho|althogh", "al th ough", "even though"],
      ["dough", "doe|dogh", "d ough", "bread before it is baked"],
      ["through", "thru|throgh", "thr ough", "from one end to the other"],
      ["thorough", "thurough|thorogh", "th or ough", "complete and careful"],
      ["borough", "burrough|borogh", "b or ough", "a town with its own council"],
      ["plough", "plow|plogh", "pl ough", "a farm tool for turning soil"],
      ["bough", "bouw|bogh", "b ough", "a large branch of a tree"],
      ["doughnut", "donut|doughnat", "dough nut", "a sweet ring-shaped cake"],
      ["thoroughly", "thurroughly|thoroughy", "thor ough ly", "completely"]
    ],
    claims: [
      ["Mei says: although is spelt with ough.", "Is Mei right?", "Yes. It is al plus though", "No. It is spelt altho|rs", "No. It is spelt althow|rs", "Although contains ough."],
      ["Sam says: through is spelt thru.", "Is Sam right?", "No. It is spelt through", "Yes. It is spelt as it sounds|rs", "Yes. It is spelt throo|rs", "Through is spelt with ough."],
      ["Ali says: the ough in plough does not sound like the ough in dough.", "Is Ali right?", "Yes. The same letters spell different sounds", "No. They sound the same|rs", "No. Plough has no ough|rs", "The letter-string ough can spell a number of different sounds."]
    ],
    fixes: [
      ["although", "Although it rained, we played.", "Altho it rained, we played.", "Althogh it rained, we played."],
      ["through", "We walked through the woods.", "We walked thru the woods.", "We walked throgh the woods."],
      ["thorough", "Do a thorough check.", "Do a thurough check.", "Do a thorogh check."],
      ["plough", "The farmer used a plough.", "The farmer used a plow.", "The farmer used a plogh."]
    ] });
  R({ id: "eng5-sp-silent", title: "Spelling: silent letters", pat: "a silent letter", desc: "words with silent letters, as in doubt, island, lamb, solemn, thistle and knight",
    rule: "Some letters are not sounded but must still be written. They used to be sounded hundreds of years ago. In knight there was once a k sound before the n. You have to learn which letters are silent.",
    ruleShort: "learn each silent letter because you cannot hear it",
    ruleFact: "Some letters are no longer sounded but used to be hundreds of years ago, as in knight, where there was a k sound before the n (National Curriculum, Appendix 1).",
    ex: "The silent letter can be at the start, middle or end.", decoys: "",
    words: [
      ["doubt", "dout|doubbt", "dou bt", "not being sure"],
      ["island", "iland|islnad", "is land", "land with water all round"],
      ["lamb", "lam|lammb", "la mb", "a young sheep"],
      ["solemn", "solem|solemm", "sol emn", "serious and quiet"],
      ["thistle", "thissle|thistel", "this tle", "a prickly purple plant"],
      ["knight", "nite|knigt", "kn ight", "a soldier of the Middle Ages"],
      ["knife", "nife|knifee", "kn ife", "a tool for cutting"],
      ["wrist", "rist|wrisst", "wr ist", "the joint between hand and arm"],
      ["autumn", "autum|autumm", "aut umn", "the season after summer"],
      ["gnome", "nome|gnoem", "gn ome", "a small garden figure"]
    ],
    claims: [
      ["Mei says: some letters are written but not sounded.", "Is Mei right?", "Yes. They are called silent letters", "No. Every letter is always sounded|fc", "No. Silent letters are never written|fc", "Some letters are no longer sounded but must still be written."],
      ["Sam says: knight used to have a k sound before the n.", "Is Sam right?", "Yes. Hundreds of years ago it was sounded", "No. The k was never sounded|fc", "No. The k replaced the n|fc", "In knight there was a k sound before the n."],
      ["Ali says: doubt has a silent b.", "Is Ali right?", "Yes. It is spelt d-o-u-b-t", "No. It is spelt dout|rs", "No. It is spelt dowt|rs", "Doubt is spelt with a silent b."]
    ],
    fixes: [
      ["knife", "Use the knife carefully.", "Use the nife carefully.", "Use the knifee carefully."],
      ["autumn", "Leaves fall in autumn.", "Leaves fall in autum.", "Leaves fall in autumm."],
      ["lamb", "The lamb ran to its mother.", "The lam ran to its mother.", "The lammb ran to its mother."],
      ["wrist", "She hurt her wrist.", "She hurt her rist.", "She hurt her wrisst."]
    ] });
})();
