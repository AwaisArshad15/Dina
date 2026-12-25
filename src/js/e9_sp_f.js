(function () {
  const H = {
    pat: "the meaning of the word", wp: ["the sound of the word", "the number of letters"],
    rule: "Homophones sound the same but have different spellings and meanings. Near-homophones sound nearly the same. The meaning in the sentence tells you which spelling to use.",
    ruleShort: "choose the spelling that matches the meaning",
    wr: ["choose the spelling that matches the sound", "choose the shorter spelling"],
    src: "NC-ENG", decoys: "", ruleLabel: "Right word", otherLabel: "Wrong word"
  };
  function HP(o) {
    const s = Object.assign({}, H, o);
    s.SRC = ENCSRC("homophones and near-homophones, words that sound the same or nearly the same but are spelt differently, such as " + o.ex2);
    s.ruleFact = "Homophones sound the same but are spelt differently, as in " + o.ex1 + " (National Curriculum, Appendix 1).";
    s.ex = "Check the meaning of the whole sentence before you choose.";
    ESPELL(s);
  }
  HP({
    id: "eng4-sp-hom1", ex1: "accept and except", title: "Spelling: homophones, set one", ex2: "accept and except, affect and effect, ball and bawl, berry and bury, brake and break",
    good: ["accept a prize", "all except one", "affect the result", "a bad effect", "bounce a ball", "bawl loudly", "pick a berry", "bury treasure"],
    others: ["except a prize", "all accept one", "effect the result", "a bad affect", "bounce a bawl", "ball loudly", "pick a bury", "berry treasure"],
    words: [
      ["accept", "except|acept", "ac cept", "to take something that is offered"],
      ["except", "accept|exept", "ex cept", "apart from, leaving out"],
      ["affect", "effect|afect", "af fect", "to change or influence something"],
      ["effect", "affect|efect", "ef fect", "the result of a change"],
      ["ball", "bawl|bal", "b all", "a round toy you throw"],
      ["bawl", "ball|baul", "b awl", "to cry or shout loudly"],
      ["berry", "bury|beri", "ber ry", "a small soft fruit"],
      ["bury", "berry|burry", "bur y", "to put in the ground"],
      ["brake", "break|brak", "br ake", "the part that stops a bike"],
      ["break", "brake|braik", "br eak", "to smash, or to take a rest"]
    ],
    claims: [
      ["Mei says: homophones sound the same but are spelt differently.", "Is Mei right?", "Yes. As in brake and break", "No. They are always spelt the same|rs", "No. They never sound the same|rs", "Homophones sound the same but have different spellings and meanings."],
      ["Sam says: accept and except mean the same thing.", "Is Sam right?", "No. Accept means to take, and except means apart from", "Yes. They are the same word|rs", "Yes. They only differ in sound|rs", "They sound nearly the same but have different meanings."],
      ["Ali says: you choose between brake and break by looking at the meaning.", "Is Ali right?", "Yes. The meaning in the sentence decides", "No. The spellings can be swapped|rs", "No. The sound decides|rs", "The meaning tells you which spelling to use."]
    ],
    fixes: [
      ["accept", "I accept your gift.", "I except your gift.", "I acept your gift."],
      ["effect", "The rain had an effect on the match.", "The rain had an affect on the match.", "The rain had an efect on the match."],
      ["bury", "The dog likes to bury bones.", "The dog likes to berry bones.", "The dog likes to burry bones."],
      ["brake", "She pulled the brake on her bike.", "She pulled the break on her bike.", "She pulled the brak on her bike."]
    ]
  });
  HP({
    id: "eng4-sp-hom2", ex1: "fair and fare", title: "Spelling: homophones, set two", ex2: "fair and fare, grate and great, groan and grown, here and hear, heel and heal",
    good: ["a fair game", "a bus fare", "grate the cheese", "a great day", "a groan of pain", "fully grown", "come here", "hear a sound"],
    others: ["a fare game", "a bus fair", "great the cheese", "a grate day", "a grown of pain", "fully groan", "come hear", "here a sound"],
    words: [
      ["fair", "fare|fayr", "f air", "treating everyone equally"],
      ["fare", "fair|fayre", "f are", "the money you pay to travel"],
      ["grate", "great|grait", "gr ate", "to shred cheese on a metal tool"],
      ["great", "grate|grayt", "gr eat", "very good, or very big"],
      ["groan", "grown|grone", "gr oan", "a low sound of pain or unhappiness"],
      ["grown", "groan|growen", "gr own", "got bigger"],
      ["here", "hear|heer", "h ere", "in this place"],
      ["hear", "here|hier", "h ear", "to take in sound with your ears"],
      ["heel", "heal|hele", "h eel", "the back part of your foot"],
      ["heal", "heel|heil", "h eal", "to get better after being hurt"]
    ],
    claims: [
      ["Mei says: fair and fare sound the same but mean different things.", "Is Mei right?", "Yes. Fair means just, and fare is a travel cost", "No. They mean the same thing|rs", "No. They sound different|rs", "They are homophones with different meanings."],
      ["Sam says: you write I can here the birds singing.", "Is Sam right?", "No. Hear is for sound, so it is I can hear the birds", "Yes. Here is for sound|rs", "Yes. Both words are the same|rs", "Hear is the word for taking in sound with your ears."],
      ["Ali says: heel and heal are spelt the same way.", "Is Ali right?", "No. Heel is part of the foot and heal means get better", "Yes. They are one word|rs", "Yes. They only differ in sound|rs", "They sound the same but are spelt differently."]
    ],
    fixes: [
      ["fare", "The bus fare was two pounds.", "The bus fair was two pounds.", "The bus fayre was two pounds."],
      ["great", "It was a great day out.", "It was a grate day out.", "It was a grayt day out."],
      ["hear", "I can hear the birds singing.", "I can here the birds singing.", "I can hier the birds singing."],
      ["heal", "A cut will heal in time.", "A cut will heel in time.", "A cut will heil in time."]
    ]
  });
  HP({
    id: "eng4-sp-hom3", ex1: "knot and not", title: "Spelling: homophones, set three", ex2: "he'll and heel, knot and not, mail and male, meat and meet, medal and meddle",
    good: ["he'll come soon", "tie a knot", "do not run", "post the mail", "a male lion", "eat meat", "meet a friend", "win a medal"],
    others: ["heel come soon", "tie a not", "do knot run", "post the male", "a mail lion", "eat meet", "meat a friend", "win a meddle"],
    words: [
      ["he'll", "heel|hel", "he 'll", "the short way to write he will"],
      ["knot", "not|knott", "kn ot", "a twist tied in string"],
      ["not", "knot|nott", "n ot", "a word that says no"],
      ["mail", "male|mayl", "m ail", "letters and parcels"],
      ["male", "mail|mayle", "m ale", "a boy or a man"],
      ["meat", "meet|mete", "m eat", "food from animals"],
      ["meet", "meat|meit", "m eet", "to come together"],
      ["medal", "meddle|medel", "med al", "a prize worn round the neck"],
      ["meddle", "medal|medle", "med dle", "to interfere in other people's business"],
      ["missed", "mist|mised", "miss ed", "failed to catch or hit"]
    ],
    claims: [
      ["Mei says: he'll is a short way of writing he will.", "Is Mei right?", "Yes. The apostrophe shows missing letters", "No. It means he shall not|rs", "No. It is the part of a foot|rs", "He'll is a contraction of he will."],
      ["Sam says: knot and not are spelt the same way.", "Is Sam right?", "No. Knot has a silent k and not is the word for no", "Yes. They are one word|rs", "Yes. Both start with n|rs", "They sound the same but are spelt differently."],
      ["Ali says: a medal is something you win and to meddle means to interfere.", "Is Ali right?", "Yes. They sound similar but mean different things", "No. They mean the same thing|rs", "No. Meddle is a prize|rs", "Medal and meddle are near-homophones with different meanings."]
    ],
    fixes: [
      ["knot", "She tied a knot in the rope.", "She tied a not in the rope.", "She tied a knott in the rope."],
      ["mail", "The mail arrives at nine.", "The male arrives at nine.", "The mayl arrives at nine."],
      ["meet", "I will meet you at the gate.", "I will meat you at the gate.", "I will meit you at the gate."],
      ["medal", "He won a gold medal.", "He won a gold meddle.", "He won a gold medel."]
    ]
  });
  HP({
    id: "eng4-sp-hom4", ex1: "peace and piece", title: "Spelling: homophones, set four", ex2: "missed and mist, peace and piece, plain and plane, rain, rein and reign, scene and seen",
    good: ["a thin mist", "peace and quiet", "a piece of cake", "a plain wall", "a jumbo plane", "heavy rain", "hold the rein", "the queen's reign"],
    others: ["a thin missed", "piece and quiet", "a peace of cake", "a plane wall", "a jumbo plain", "heavy rein", "hold the reign", "the queen's rain"],
    words: [
      ["mist", "missed|mistt", "m ist", "thin cloud near the ground"],
      ["peace", "piece|pece", "p eace", "calm, with no fighting"],
      ["piece", "peace|peice", "p iece", "a part of something"],
      ["plain", "plane|playn", "pl ain", "simple, not decorated"],
      ["plane", "plain|playne", "pl ane", "an aircraft"],
      ["rain", "rein|rane", "r ain", "water falling from clouds"],
      ["rein", "rain|rien", "r ein", "a strap used to steer a horse"],
      ["reign", "rein|rayn", "r eign", "the time a king or queen rules"],
      ["seen", "scene|sene", "s een", "looked at, as in I have seen it"],
      ["missed", "mist|mised", "miss ed", "did not catch or hit"]
    ],
    claims: [
      ["Mei says: rain, rein and reign sound the same.", "Is Mei right?", "Yes. They are three words with different spellings and meanings", "No. They sound completely different|rs", "No. They are one word|rs", "Rain, rein and reign are homophones."],
      ["Sam says: peace and piece are spelt the same way.", "Is Sam right?", "No. Peace means calm and piece means a part", "Yes. They are one word|rs", "Yes. Only the sound differs|rs", "They sound the same but are spelt differently."],
      ["Ali says: plain and plane mean the same thing.", "Is Ali right?", "No. Plain means simple and plane is an aircraft", "Yes. They are the same word|rs", "Yes. They both mean flat|rs", "They sound the same but have different meanings."]
    ],
    fixes: [
      ["peace", "The village was full of peace.", "The village was full of piece.", "The village was full of pece."],
      ["piece", "I ate a piece of cake.", "I ate a peace of cake.", "I ate a peice of cake."],
      ["plane", "The plane flew over the hills.", "The plain flew over the hills.", "The playne flew over the hills."],
      ["reign", "The queen's reign lasted many years.", "The queen's rain lasted many years.", "The queen's rein lasted many years."]
    ]
  });
  HP({
    id: "eng4-sp-hom5", ex1: "whose and who's", title: "Spelling: weather, whether, whose, who's and review", ex2: "weather and whether, whose and who's",
    good: ["good weather", "decide whether to go", "whose coat is this", "who's coming", "accept a gift", "all except one", "affect the result", "a bad effect"],
    others: ["good whether", "decide weather to go", "who's coat is this", "whose coming", "except a gift", "all accept one", "effect the result", "a bad affect"],
    words: [
      ["weather", "whether|wether", "w eath er", "rain, sun and wind outside"],
      ["whether", "weather|whethar", "wh eth er", "a word meaning if"],
      ["whose", "who's|hoose", "wh ose", "belonging to which person"],
      ["who's", "whose|whos", "who 's", "the short way to write who is"],
      ["accept", "except|acept", "ac cept", "to take something offered"],
      ["except", "accept|exept", "ex cept", "apart from"],
      ["affect", "effect|afect", "af fect", "to change something"],
      ["effect", "affect|efect", "ef fect", "the result of a change"],
      ["brake", "break|brak", "br ake", "the part that stops a bike"],
      ["break", "brake|braik", "br eak", "to smash, or take a rest"]
    ],
    claims: [
      ["Mei says: who's is a short way of writing who is.", "Is Mei right?", "Yes. The apostrophe shows the missing letter", "No. It shows who belongs to something|rs", "No. It means who was|rs", "Who's means who is, and whose shows belonging."],
      ["Sam says: whose and who's mean the same.", "Is Sam right?", "No. Whose shows belonging and who's means who is", "Yes. They are one word|rs", "Yes. They only differ in sound|rs", "They sound the same but have different meanings."],
      ["Ali says: weather is about rain and sun, and whether means if.", "Is Ali right?", "Yes. They sound similar but mean different things", "No. They mean the same thing|rs", "No. Whether is about rain|rs", "Weather and whether are near-homophones."]
    ],
    fixes: [
      ["weather", "The weather was sunny.", "The whether was sunny.", "The wether was sunny."],
      ["whether", "I wonder whether it will rain.", "I wonder weather it will rain.", "I wonder whethar it will rain."],
      ["whose", "Whose bag is this?", "Who's bag is this?", "Hoose bag is this?"],
      ["who's", "Who's coming to the party?", "Whose coming to the party?", "Whos coming to the party?"]
    ]
  });
})();
