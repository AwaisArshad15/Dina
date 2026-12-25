function ENC56SRC(desc) {
  return ESRC([["NC-ENG", "National Curriculum in England, English programmes of study key stages 1 and 2, Appendix 1 Spelling, Years 5 and 6: " + desc, "https://assets.publishing.service.gov.uk/media/5a7de93840f0b62305b7f8ee/PRIMARY_national_curriculum_-_English_220714.pdf"]]);
}
(function () {
  function R(o) {
    const s = Object.assign({ year: 5, src: "NC-ENG", wp: ["a guess from the sound", "the first letter only"], wr: ["spell it only as it sounds", "pick any ending"] }, o);
    s.SRC = ENC56SRC(o.desc);
    ESPELL(s);
  }
  R({ id: "eng5-sp-cious", title: "Spelling: -cious and -tious", pat: "-cious or -tious", desc: "endings that sound like shus, spelt -cious or -tious, as in vicious, precious, conscious, delicious, malicious, suspicious, ambitious, cautious, fictitious, infectious and nutritious",
    rule: "Endings that sound like shus are spelt -cious or -tious. Not many common words end like this. If the root word ends in -ce, the shus sound is usually spelt c, as in vice and vicious. Exception: anxious.",
    ruleShort: "if the root word ends in -ce the sound is usually spelt c, otherwise -tious",
    ruleFact: "Endings that sound like shus are spelt -cious or -tious. If the root word ends in -ce the sound is usually c, as in vice, vicious. Exception: anxious (National Curriculum, Appendix 1).",
    ex: "Anxious is an exception.", decoys: "tious shus",
    others: ["famous", "nervous", "jealous", "serious", "curious", "enormous", "humorous", "poisonous"], ruleLabel: "Ends -cious or -tious", otherLabel: "Another -ous ending",
    words: [
      ["vicious", "viscious|vishous", "vi cious", "cruel and violent"],
      ["precious", "presious|preshous", "pre cious", "very valuable"],
      ["delicious", "delicous|delishous", "deli cious", "tasting very good"],
      ["malicious", "maliscious|malishous", "mali cious", "meant to hurt someone"],
      ["suspicious", "suspicous|suspishous", "suspi cious", "not trusting"],
      ["gracious", "graceous|grashous", "gra cious", "kind and polite"],
      ["spacious", "spaceous|spashous", "spa cious", "with plenty of room"],
      ["ambitious", "ambicious|ambishous", "ambi tious", "eager to succeed"],
      ["cautious", "cautous|caushous", "cau tious", "careful"],
      ["nutritious", "nutricious|nutrishous", "nutri tious", "good for your body"]
    ],
    claims: [
      ["Mei says: if the root word ends in -ce, the shus sound is usually spelt c, as in vice and vicious.", "Is Mei right?", "Yes. Vice becomes vicious", "No. It is always spelt t|rs", "No. It is always spelt s|rs", "If the root word ends in -ce the sound is usually c."],
      ["Sam says: anxious ends in -cious.", "Is Sam right?", "No. Anxious is an exception", "Yes. It follows the -ce rule|rs", "Yes. It ends in -tious|rs", "Anxious is the exception to the rule."],
      ["Ali says: ambitious ends in -tious.", "Is Ali right?", "Yes. It is related to ambition", "No. It ends in -cious|rs", "No. It ends in -sious|rs", "Ambitious is spelt with -tious."]
    ],
    fixes: [
      ["precious", "The jewel is precious.", "The jewel is presious.", "The jewel is preshous."],
      ["delicious", "The soup was delicious.", "The soup was delicous.", "The soup was delishous."],
      ["cautious", "Be cautious on the ice.", "Be cautous on the ice.", "Be caushous on the ice."],
      ["spacious", "It is a spacious room.", "It is a spaceous room.", "It is a spashous room."]
    ] });
  R({ id: "eng5-sp-cial", title: "Spelling: -cial and -tial", pat: "-cial or -tial", desc: "endings that sound like shul, spelt -cial or -tial, as in official, special, artificial, partial, confidential and essential, and the exceptions initial, financial, commercial and provincial",
    rule: "Endings that sound like shul are spelt -cial after a vowel letter and -tial after a consonant letter, but there are some exceptions. Exceptions: initial, financial, commercial and provincial.",
    ruleShort: "-cial usually follows a vowel letter and -tial a consonant letter",
    ruleFact: "The shul ending is -cial after a vowel letter and -tial after a consonant letter. Exceptions include initial, financial, commercial and provincial (National Curriculum, Appendix 1).",
    ex: "Initial, financial, commercial and provincial are exceptions.", decoys: "tial shul",
    others: ["normal", "final", "animal", "medical", "total", "local", "hospital", "metal"], ruleLabel: "Ends -cial or -tial", otherLabel: "Ends -al only",
    words: [
      ["official", "oficial|offitial", "of fi cial", "done by someone in authority"],
      ["special", "specal|spetial", "spe cial", "not ordinary"],
      ["artificial", "artifical|artifitial", "arti fi cial", "made by people, not natural"],
      ["crucial", "crutial|crushial", "cru cial", "extremely important"],
      ["partial", "parcial|partal", "par tial", "not complete"],
      ["confidential", "confidencial|confidenshal", "confi den tial", "meant to be kept secret"],
      ["essential", "essencial|essenshal", "essen tial", "absolutely needed"],
      ["social", "sosial|socal", "so cial", "to do with meeting other people"],
      ["initial", "inicial|inishal", "ini tial", "at the beginning"],
      ["financial", "finantial|finansial", "finan cial", "to do with money"]
    ],
    claims: [
      ["Mei says: -cial is common after a vowel letter, as in special and official.", "Is Mei right?", "Yes. A vowel letter comes before the cial", "No. -cial only follows a consonant letter|rs", "No. -cial is never used|rs", "-cial is common after a vowel letter and -tial after a consonant letter."],
      ["Sam says: partial ends in -tial because r is a consonant letter.", "Is Sam right?", "Yes. -tial follows a consonant letter", "No. It ends in -cial|rs", "No. It ends in -shal|rs", "-tial is usual after a consonant letter."],
      ["Ali says: financial is an exception to the rule.", "Is Ali right?", "Yes. It is -cial after n, related to finance", "No. It ends in -tial|rs", "No. It ends in -shal|rs", "Financial is an exception, clearly related to finance."]
    ],
    fixes: [
      ["special", "It is a special day.", "It is a specal day.", "It is a spetial day."],
      ["essential", "Water is essential.", "Water is essencial.", "Water is essenshal."],
      ["official", "She is an official guide.", "She is an oficial guide.", "She is an offitial guide."],
      ["confidential", "The letter is confidential.", "The letter is confidencial.", "The letter is confidenshal."]
    ] });
  R({ id: "eng5-sp-ant", title: "Spelling: -ant, -ance and -ancy", pat: "-ant, -ance or -ancy", desc: "words ending in -ant, -ance and -ancy, as in observant, observance, expectant, hesitant, hesitancy, tolerant, tolerance, substance, assistant and assistance",
    rule: "Use -ant and -ance or -ancy if there is a related word with an a sound in the right position. -ation endings are often a clue. There are many words where this does not help. These words just have to be learnt.",
    ruleShort: "use -ant, -ance or -ancy if a related word has an a sound, often a word ending -ation",
    ruleFact: "Use -ant, -ance or -ancy if a related word has an a sound in the right position. -ation endings are often a clue, as in hesitant and hesitation (National Curriculum, Appendix 1).",
    ex: "Some words just have to be learnt.", decoys: "ent ence ency",
    others: ["innocent", "decent", "frequent", "confident", "obedient", "independent", "silent", "different"], ruleLabel: "Ends -ant, -ance or -ancy", otherLabel: "Ends -ent, -ence or -ency",
    words: [
      ["observant", "observent|observint", "ob serv ant", "good at noticing things"],
      ["observance", "observence|observinse", "ob serv ance", "following a rule or custom"],
      ["hesitant", "hesitent|hesitint", "hes i tant", "slow to act because you are unsure"],
      ["hesitancy", "hesitency|hesitansy", "hes i tan cy", "a pause caused by doubt"],
      ["tolerant", "tolerent|tolerint", "tol er ant", "willing to accept others"],
      ["tolerance", "tolerence|tolerinse", "tol er ance", "accepting what is different"],
      ["expectant", "expectent|expectint", "ex pect ant", "waiting for something to happen"],
      ["substance", "substence|substanse", "sub stance", "a kind of material"],
      ["assistant", "assistent|assistint", "as sist ant", "a person who helps"],
      ["assistance", "assistence|assistanse", "as sist ance", "help"]
    ],
    claims: [
      ["Mei says: hesitant is spelt with -ant because of hesitation.", "Is Mei right?", "Yes. The related word has an a sound", "No. It must end in -ent|rs", "No. It ends in -int|rs", "Use -ant if a related word such as hesitation has an a sound."],
      ["Sam says: -ation endings are often a clue to -ant and -ance.", "Is Sam right?", "Yes. Tolerant goes with toleration", "No. They are a clue to -ent|rs", "No. They are never a clue|rs", "-ation endings are often a clue."],
      ["Ali says: every -ant and -ent word can be worked out from a rule.", "Is Ali right?", "No. Many words just have to be learnt", "Yes. The rule always works|fc", "Yes. Related words always help|fc", "There are many words where the guidance does not help."]
    ],
    fixes: [
      ["assistant", "My assistant helped me.", "My assistent helped me.", "My assistint helped me."],
      ["tolerance", "Show tolerance to others.", "Show tolerence to others.", "Show tolerinse to others."],
      ["hesitant", "He was hesitant to jump.", "He was hesitent to jump.", "He was hesitint to jump."],
      ["substance", "It is a sticky substance.", "It is a sticky substence.", "It is a sticky substanse."]
    ] });
  R({ id: "eng5-sp-ent", title: "Spelling: -ent, -ence and -ency", pat: "-ent, -ence or -ency", desc: "words ending in -ent, -ence and -ency, as in innocent, innocence, decent, decency, frequent, frequency, confident, confidence, obedient and independent",
    rule: "Use -ent and -ence or -ency after a soft c, a soft g and qu, or if a related word has a clear e sound in the right position. Many words just have to be learnt.",
    ruleShort: "use -ent, -ence or -ency after soft c, soft g or qu, or if a related word has a clear e sound",
    ruleFact: "Use -ent, -ence or -ency after a soft c, a soft g and qu, or if a related word has a clear e sound, as in confident and confidential (National Curriculum, Appendix 1).",
    ex: "Many words just have to be learnt.", decoys: "ant ance ancy",
    others: ["observant", "hesitant", "tolerant", "expectant", "assistant", "distant", "elegant", "important"], ruleLabel: "Ends -ent, -ence or -ency", otherLabel: "Ends -ant, -ance or -ancy",
    words: [
      ["innocent", "innocant|innocint", "inno cent", "not guilty"],
      ["innocence", "innocance|innocense", "inno cence", "being free from guilt"],
      ["decent", "decint|desent", "de cent", "of a good standard"],
      ["decency", "decancy|decensy", "de cen cy", "good manners and fairness"],
      ["frequent", "frequant|frequint", "fre quent", "happening often"],
      ["frequency", "frequancy|frequensy", "fre quen cy", "how often something happens"],
      ["confident", "confidint|confedent", "confi dent", "sure of yourself"],
      ["confidence", "confidance|confidense", "confi dence", "belief in yourself"],
      ["obedient", "obediant|obedeint", "obe dient", "doing as you are told"],
      ["independent", "independant|independint", "inde pen dent", "free from the control of others"]
    ],
    claims: [
      ["Mei says: confident is spelt with -ent because of confidential.", "Is Mei right?", "Yes. The related word has a clear e sound", "No. It ends in -ant|rs", "No. It ends in -int|rs", "Use -ent if a related word has a clear e sound."],
      ["Sam says: -ent and -ence are used after a soft c, as in innocent.", "Is Sam right?", "Yes. Innocent has a soft c", "No. A soft c always takes -ant|rs", "No. A soft c never takes a vowel|rs", "Use -ent and -ence after a soft c."],
      ["Ali says: frequent ends in -ent because of the qu.", "Is Ali right?", "Yes. -ent comes after qu", "No. It ends in -ant|rs", "No. It ends in -int|rs", "Use -ent and -ence after qu."]
    ],
    fixes: [
      ["innocent", "The boy is innocent.", "The boy is innocant.", "The boy is innocint."],
      ["confidence", "She has confidence.", "She has confidance.", "She has confidense."],
      ["frequent", "Frequent rain spoilt the trip.", "Frequant rain spoilt the trip.", "Frequint rain spoilt the trip."],
      ["independent", "He is very independent.", "He is very independant.", "He is very independint."]
    ] });
  R({ id: "eng5-sp-able", title: "Spelling: -able and -ably", pat: "-able or -ably", desc: "words ending in -able and -ably, as in adorable, applicable, considerable, tolerable, changeable, noticeable, dependable, comfortable, understandable, reasonable, enjoyable and reliable",
    rule: "The -able and -ably endings are far more common than -ible and -ibly. The -able ending is used if there is a related word ending in -ation. If -able is added to a word ending in -ce or -ge, the e is kept. The -able ending is usually used if a complete root word can be heard before it.",
    ruleShort: "-able is far more common, is used if a root word can be heard, and keeps the e after c or g",
    ruleFact: "The -able and -ably endings are far more common than -ible. Keep the e after c or g, as in noticeable and changeable (National Curriculum, Appendix 1).",
    ex: "Keep the e after c or g, as in noticeable and changeable.", decoys: "ible ibly",
    others: ["possible", "horrible", "terrible", "visible", "incredible", "sensible", "legible", "forcible"], ruleLabel: "Ends -able", otherLabel: "Ends -ible",
    words: [
      ["adorable", "adorible|adorabel", "ador able", "very lovable"],
      ["applicable", "applicible|aplicable", "applic able", "relevant or able to be applied"],
      ["considerable", "considerible|considerabel", "consider able", "fairly large"],
      ["tolerable", "tolerible|tolerabal", "toler able", "able to be put up with"],
      ["changeable", "changable|changeible", "change able", "likely to change"],
      ["noticeable", "noticable|noticeible", "notice able", "easy to see"],
      ["dependable", "dependible|dependabel", "depend able", "can be relied on"],
      ["comfortable", "comfortible|comfertable", "com fort able", "pleasant and relaxed"],
      ["enjoyable", "enjoyible|enjoyabel", "enjoy able", "giving pleasure"],
      ["reliable", "reliible|relyable", "reli able", "can be trusted"]
    ],
    claims: [
      ["Mei says: noticeable keeps the e so the c keeps its soft sound.", "Is Mei right?", "Yes. The e stays after c or g", "No. The e is always dropped|rs", "No. The e changes to i|rs", "If -able is added to a word ending in -ce or -ge, the e is kept."],
      ["Sam says: -able endings are far more common than -ible.", "Is Sam right?", "Yes. -ible is much rarer", "No. -ible is more common|rs", "No. They are equally common|rs", "The -able endings are far more common than the -ible endings."],
      ["Ali says: in reliable the y of rely changes to i.", "Is Ali right?", "Yes. A complete root word is heard", "No. The y stays the same|rs", "No. The y changes to e|rs", "In reliable the complete word rely is heard, but the y changes to i."]
    ],
    fixes: [
      ["noticeable", "The change was noticeable.", "The change was noticable.", "The change was noticeible."],
      ["comfortable", "The chair is comfortable.", "The chair is comfortible.", "The chair is comfertable."],
      ["enjoyable", "It was an enjoyable trip.", "It was an enjoyible trip.", "It was an enjoyabel trip."],
      ["changeable", "The weather is changeable.", "The weather is changable.", "The weather is changeible."]
    ] });
  R({ id: "eng5-sp-ible", title: "Spelling: -ible and -ibly", pat: "-ible or -ibly", desc: "words ending in -ible and -ibly, as in possible, possibly, horrible, horribly, terrible, terribly, visible, visibly, incredible, incredibly, sensible, sensibly, legible and forcible",
    rule: "The -ible ending is common if a complete root word cannot be heard before it. It also sometimes occurs when a complete word can be heard, as in sensible. The -ably and -ibly endings are used for adverbs.",
    ruleShort: "-ible is common if a complete root word cannot be heard before it",
    ruleFact: "The -ible ending is common if a complete root word cannot be heard before it. It sometimes occurs when a word can be heard, as in sensible (National Curriculum, Appendix 1).",
    ex: "Sensible has a complete word heard before the ending but it is still -ible.", decoys: "able ably",
    others: ["comfortable", "enjoyable", "reliable", "adorable", "noticeable", "reasonable", "dependable", "changeable"], ruleLabel: "Ends -ible or -ibly", otherLabel: "Ends -able or -ably",
    words: [
      ["possible", "possable|possibel", "pos si ble", "able to happen"],
      ["possibly", "possably|possibley", "pos si bly", "perhaps"],
      ["horrible", "horrable|horribel", "hor ri ble", "very unpleasant"],
      ["horribly", "horrably|horribley", "hor ri bly", "in a very unpleasant way"],
      ["terrible", "terrable|terribel", "ter ri ble", "very bad"],
      ["terribly", "terrably|terribley", "ter ri bly", "extremely"],
      ["visible", "visable|visibel", "vis i ble", "able to be seen"],
      ["visibly", "visably|visibley", "vis i bly", "in a way that can be seen"],
      ["incredible", "incredable|incredibel", "in cred i ble", "hard to believe"],
      ["sensible", "sensable|sensibel", "sen si ble", "showing good sense"]
    ],
    claims: [
      ["Mei says: -ible is common if a complete root word cannot be heard before it.", "Is Mei right?", "Yes. As in possible and visible", "No. That is the rule for -able|rs", "No. -ible is never used|rs", "-ible is common if a complete root word cannot be heard before it."],
      ["Sam says: sensible is spelt with -ible even though a word can be heard.", "Is Sam right?", "Yes. It is one of the exceptions", "No. It ends in -able|rs", "No. It ends in -ibel|rs", "The -ible ending sometimes occurs when a complete word can be heard, as in sensible."],
      ["Ali says: the adverb of terrible ends in -ibly.", "Is Ali right?", "Yes. It is terribly", "No. It is terrably|rs", "No. It is terribley|rs", "The adverb of terrible is terribly."]
    ],
    fixes: [
      ["possible", "It is possible to win.", "It is possable to win.", "It is possibel to win."],
      ["visible", "The star is visible tonight.", "The star is visable tonight.", "The star is visibel tonight."],
      ["terrible", "It was a terrible storm.", "It was a terrable storm.", "It was a terribel storm."],
      ["sensible", "Be sensible near the road.", "Be sensable near the road.", "Be sensibel near the road."]
    ] });
  R({ id: "eng5-sp-fer", title: "Spelling: doubling r in -fer words", pat: "doubling the r in -fer words", desc: "adding suffixes beginning with vowel letters to words ending in -fer, as in referring, referred, referral, preferring, preferred, transferring, transferred, reference, preference and referee",
    rule: "When you add a suffix beginning with a vowel letter to a word ending in -fer, the r is doubled if the -fer is still stressed when the ending is added. The r is not doubled if the -fer is no longer stressed.",
    ruleShort: "double the r if -fer is still stressed with the ending, otherwise keep one r",
    ruleFact: "Add a vowel suffix to a word ending in -fer: the r is doubled if -fer is still stressed, as in referred. It is not doubled if the stress moves, as in reference (National Curriculum, Appendix 1).",
    ex: "Reference, preference and referee keep one r because the stress moves.", decoys: "r",
    words: [
      ["referring", "refering|reffering", "re fer ring", "mentioning or pointing to"],
      ["referred", "refered|reffered", "re ferred", "mentioned or pointed to"],
      ["referral", "referal|referrall", "re fer ral", "sending someone to another person for help"],
      ["preferring", "prefering|preffering", "pre fer ring", "liking one thing better"],
      ["preferred", "prefered|preffered", "pre ferred", "liked better"],
      ["transferring", "transfering|transfferring", "trans fer ring", "moving from one place to another"],
      ["transferred", "transfered|transffered", "trans ferred", "moved from one place to another"],
      ["reference", "referrence|refference", "ref er ence", "a mention of something"],
      ["preference", "preferrence|prefference", "pref er ence", "a liking for one thing over another"],
      ["referee", "referree|refferee", "ref er ee", "the person who makes sure a match is fair"]
    ],
    claims: [
      ["Mei says: referred has a double r because the -fer is still stressed.", "Is Mei right?", "Yes. The stress stays on -fer", "No. The r is never doubled|rs", "No. The r is dropped|rs", "The r is doubled if the -fer is still stressed when the ending is added."],
      ["Sam says: reference has a double r like referred.", "Is Sam right?", "No. The stress moves so the r stays single", "Yes. All -fer words double the r|rs", "Yes. It is spelt referrence|rs", "The r is not doubled if the -fer is no longer stressed."],
      ["Ali says: preferring and preferred both double the r.", "Is Ali right?", "Yes. The stress stays on -fer in both", "No. Only preferred doubles it|rs", "No. Neither doubles it|rs", "Both keep the stress on -fer, so the r is doubled."]
    ],
    fixes: [
      ["preferred", "She preferred the red one.", "She prefered the red one.", "She preffered the red one."],
      ["transferred", "He transferred to a new school.", "He transfered to a new school.", "He transffered to a new school."],
      ["reference", "Add a reference to the book.", "Add a referrence to the book.", "Add a refference to the book."],
      ["referring", "I am referring to page five.", "I am refering to page five.", "I am reffering to page five."]
    ] });
  R({ id: "eng5-sp-hyphen", title: "Spelling: hyphens after prefixes", pat: "a hyphen between a prefix and a root word", desc: "the use of the hyphen, which can join a prefix to a root word when the prefix ends in a vowel letter and the root word begins with one, as in co-ordinate, re-enter, co-operate and co-own",
    rule: "A hyphen can join a prefix to a root word, especially if the prefix ends in a vowel letter and the root word also begins with one. Examples are co-ordinate, re-enter, co-operate and co-own.",
    ruleShort: "a hyphen can join a prefix to a root word when a vowel letter meets a vowel letter",
    ruleFact: "Hyphens can join a prefix to a root word, especially if the prefix ends in a vowel letter and the root word also begins with one, as in co-ordinate and re-enter (National Curriculum, Appendix 1).",
    ex: "The National Curriculum words are co-ordinate, re-enter, co-operate and co-own.", decoys: "- ,",
    words: [
      ["co-ordinate", "coo-rdinate|co-ordanate", "co- ordinate", "to organise different parts to work together"],
      ["co-operate", "coo-perate|co-oparate", "co- operate", "to work together"],
      ["co-own", "coo-wn|co-owen", "co- own", "to own something together"],
      ["re-enter", "ree-nter|re-entar", "re- enter", "to go in again"],
      ["re-elect", "ree-lect|re-ellect", "re- elect", "to choose for a job again"],
      ["re-examine", "ree-xamine|re-examin", "re- examine", "to look at again carefully"],
      ["re-educate", "ree-ducate|re-edukate", "re- educate", "to teach again"],
      ["co-exist", "coe-xist|co-exsist", "co- exist", "to live together in peace"],
      ["de-ice", "dei-ce|de-ise", "de- ice", "to remove ice"],
      ["re-emerge", "ree-merge|re-emmerge", "re- emerge", "to come out again"]
    ],
    claims: [
      ["Mei says: re-enter has a hyphen because the e of re meets the e of enter.", "Is Mei right?", "Yes. A vowel letter meets a vowel letter", "No. A hyphen is never used with a prefix|rs", "No. The hyphen goes after the e of enter|rs", "A hyphen can join a prefix to a root word when vowel letters meet."],
      ["Sam says: a hyphen can join a prefix to a root word.", "Is Sam right?", "Yes. As in co-operate", "No. Hyphens only join two words|rs", "No. Hyphens only show missing letters|rs", "Hyphens can be used to join a prefix to a root word."],
      ["Ali says: co-own is spelt with the hyphen after the o of co.", "Is Ali right?", "Yes. It is co-own", "No. It is coo-wn|rs", "No. It is coown-|rs", "The hyphen goes between the prefix co- and the root word own."]
    ],
    fixes: [
      ["co-operate", "We must co-operate.", "We must coo-perate.", "We must co-oparate."],
      ["re-enter", "Do not re-enter the room.", "Do not ree-nter the room.", "Do not re-entar the room."],
      ["co-ordinate", "Please co-ordinate the team.", "Please coo-rdinate the team.", "Please co-ordanate the team."],
      ["de-ice", "We had to de-ice the car.", "We had to dei-ce the car.", "We had to de-ise the car."]
    ] });
  R({ id: "eng5-sp-ei", title: "Spelling: ei after c", pat: "ei after c", desc: "words with the ee sound spelt ei after c, as in deceive, conceive, receive, perceive and ceiling, and the exceptions protein, caffeine and seize",
    rule: "The i before e except after c rule applies to words where the sound spelt by ei is the ee sound. After c it is ei. Exceptions: protein, caffeine and seize.",
    ruleShort: "after c the ee sound is spelt ei, so it is i before e except after c",
    ruleFact: "The rule i before e except after c applies where the sound spelt ei is the ee sound, as in receive. Exceptions: protein, caffeine, seize (National Curriculum, Appendix 1).",
    ex: "Protein, caffeine and seize are exceptions.", decoys: "ie",
    others: ["believe", "achieve", "field", "chief", "piece", "thief", "shield", "brief"], ruleLabel: "ei after c", otherLabel: "ie after another letter",
    words: [
      ["deceive", "decieve|deceeve", "de ceive", "to trick someone"],
      ["conceive", "concieve|conceeve", "con ceive", "to form an idea"],
      ["receive", "recieve|receeve", "re ceive", "to be given something"],
      ["perceive", "percieve|perceeve", "per ceive", "to notice or understand"],
      ["ceiling", "cieling|ceeling", "ceil ing", "the top of a room"],
      ["receipt", "reciept|receeipt", "re ceipt", "a paper showing what you paid"],
      ["conceit", "concieit|conceet", "con ceit", "too much pride in yourself"],
      ["deceit", "decieit|deceet", "de ceit", "cheating or lying"],
      ["protein", "protien|proteen", "pro tein", "a body-building food"],
      ["seize", "sieze|seeze", "seize", "to grab"]
    ],
    claims: [
      ["Mei says: receive is spelt with ei because the letter before is c.", "Is Mei right?", "Yes. It is i before e except after c", "No. It is always ie|rs", "No. It is always ee|rs", "After c the ee sound is spelt ei."],
      ["Sam says: seize follows the ei after c rule.", "Is Sam right?", "No. Seize is an exception", "Yes. It has a c before the ei|rs", "Yes. It is spelt sieze|rs", "Seize is an exception to the rule."],
      ["Ali says: protein is spelt with ie.", "Is Ali right?", "No. It is an exception spelt ei", "Yes. It is spelt protien|rs", "Yes. It is spelt proteen|rs", "Protein, caffeine and seize are exceptions spelt with ei."]
    ],
    fixes: [
      ["receive", "I will receive a letter.", "I will recieve a letter.", "I will receeve a letter."],
      ["ceiling", "The ceiling is high.", "The cieling is high.", "The ceeling is high."],
      ["deceive", "Do not deceive me.", "Do not decieve me.", "Do not deceeve me."],
      ["perceive", "I perceive a problem.", "I percieve a problem.", "I perceeve a problem."]
    ] });
})();
