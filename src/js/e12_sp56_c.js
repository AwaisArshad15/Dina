(function () {
  const H = {
    year: 5, pat: "the meaning of the word", wp: ["the sound of the word", "the number of letters"],
    rule: "These words sound the same or nearly the same but have different spellings and meanings. The meaning in the sentence tells you which spelling to use.",
    ruleShort: "choose the spelling that matches the meaning",
    wr: ["choose the spelling that matches the sound", "choose the shorter spelling"],
    src: "NC-ENG", decoys: "", ruleLabel: "Right word", otherLabel: "Wrong word"
  };
  function HP(o) {
    const s = Object.assign({}, H, o);
    s.SRC = ENC56SRC("homophones and other words that are often confused, such as " + o.ex2);
    s.ruleFact = "Some words sound the same or nearly the same but are spelt differently, as in " + o.ex1 + " (National Curriculum, Appendix 1, Years 5 and 6).";
    s.ex = "Check the meaning of the whole sentence before you choose.";
    ESPELL(s);
  }
  function claims(a, b, c) {
    return [
      ["Mei says: " + a[0], "Is Mei right?", a[1], a[2] + "|rs", a[3] + "|rs", a[4]],
      ["Sam says: " + b[0], "Is Sam right?", b[1], b[2] + "|rs", b[3] + "|rs", b[4]],
      ["Ali says: " + c[0], "Is Ali right?", c[1], c[2] + "|rs", c[3] + "|rs", c[4]]
    ];
  }
  HP({ id: "eng5-sp-hom1", title: "Spelling: -ce nouns and -se verbs", ex1: "advice and advise", ex2: "advice and advise, device and devise, licence and license, practice and practise, prophecy and prophesy",
    good: ["good advice", "to advise a friend", "a clever device", "to devise a plan", "a driving licence", "to license a shop", "football practice", "to practise daily"],
    others: ["good advise", "to advice a friend", "a clever devise", "to device a plan", "a driving license", "to licence a shop", "football practise", "to practice daily"],
    words: [
      ["advice", "advise|advyce", "ad vice", "help or suggestions about what to do (noun)"],
      ["advise", "advice|advize", "ad vise", "to give help or suggestions (verb)"],
      ["device", "devise|devyce", "de vice", "a machine or tool (noun)"],
      ["devise", "device|devize", "de vise", "to invent or plan (verb)"],
      ["licence", "license|licens", "li cence", "an official permit (noun)"],
      ["license", "licence|lisense", "li cense", "to give official permission (verb)"],
      ["practice", "practise|practis", "prac tice", "training, or what is usually done (noun)"],
      ["practise", "practice|practize", "prac tise", "to do something again to improve (verb)"],
      ["prophecy", "prophesy|prophecey", "proph e cy", "a statement about the future (noun)"],
      ["prophesy", "prophecy|prophasy", "proph e sy", "to say what will happen (verb)"]
    ],
    claims: claims(
      ["nouns end -ce and verbs end -se, as in advice and advise.", "Yes. Advice is the noun and advise is the verb", "No. Both are spelt the same way", "No. Verbs end -ce", "In the pairs, nouns end -ce and verbs end -se."],
      ["advise is said with a z sound, which could not be spelt c.", "Yes. That is a useful clue that it is the verb", "No. Advise is said with an s sound", "No. The z sound is spelt with a c", "Advice and advise provide a clue as advise is pronounced with a z sound."],
      ["licence is the verb and license is the noun.", "No. Licence is the noun and license is the verb", "Yes. They are spelt that way round", "Yes. Both are nouns", "Nouns end -ce and verbs end -se."]),
    fixes: [
      ["advise", "Please advise me what to do.", "Please advice me what to do.", "Please advize me what to do."],
      ["advice", "Thank you for the advice.", "Thank you for the advise.", "Thank you for the advyce."],
      ["practise", "I practise the piano daily.", "I practice the piano daily.", "I practize the piano daily."],
      ["prophecy", "The prophecy came true.", "The prophesy came true.", "The prophecey came true."]
    ] });
  HP({ id: "eng5-sp-hom2", title: "Spelling: homophones, Years 5 and 6, set two", ex1: "affect and effect", ex2: "affect and effect, aisle and isle, aloud and allowed, altar and alter, accept and except",
    good: ["affect our plans", "a strong effect", "the church aisle", "a small isle", "read aloud", "not allowed", "the church altar", "alter a dress"],
    others: ["effect our plans", "a strong affect", "the church isle", "a small aisle", "read allowed", "not aloud", "the church alter", "altar a dress"],
    words: [
      ["affect", "effect|afect", "af fect", "to change or influence something"],
      ["effect", "affect|efect", "ef fect", "the result of a change"],
      ["aisle", "isle|ayle", "ai sle", "a gangway between seats"],
      ["isle", "aisle|ile", "i sle", "an island"],
      ["aloud", "allowed|alowd", "a loud", "out loud"],
      ["allowed", "aloud|alowed", "al lowed", "permitted"],
      ["altar", "alter|alltar", "al tar", "a table-like piece of furniture in a church"],
      ["alter", "altar|alta", "al ter", "to change"],
      ["accept", "except|acept", "ac cept", "to take something that is offered"],
      ["except", "accept|exept", "ex cept", "apart from, leaving out"]
    ],
    claims: claims(
      ["affect is usually a verb and effect is usually a noun.", "Yes. The weather may affect plans and have an effect", "No. Affect is usually a noun", "No. They are the same word", "Affect is usually a verb and effect is usually a noun."],
      ["aloud means out loud and allowed means permitted.", "Yes. They sound the same but mean different things", "No. They mean the same", "No. Allowed means out loud", "Aloud means out loud and allowed means permitted."],
      ["altar and alter mean the same thing.", "No. An altar is in a church and to alter is to change", "Yes. They are spelt the same way", "Yes. Both mean to change", "An altar is a table-like piece of furniture; alter means to change."]),
    fixes: [
      ["effect", "The rain had an effect on the match.", "The rain had an affect on the match.", "The rain had an efect on the match."],
      ["aloud", "Please read it aloud.", "Please read it allowed.", "Please read it alowd."],
      ["alter", "I need to alter the plan.", "I need to altar the plan.", "I need to alta the plan."],
      ["isle", "They sailed to the isle.", "They sailed to the aisle.", "They sailed to the ile."]
    ] });
  HP({ id: "eng5-sp-hom3", title: "Spelling: homophones, Years 5 and 6, set three", ex1: "ascent and assent", ex2: "ascent and assent, bridal and bridle, cereal and serial, compliment and complement, descent and dissent",
    good: ["a steep ascent", "give your assent", "a bridal gown", "a horse's bridle", "breakfast cereal", "a serial story", "a kind compliment", "complement an outfit"],
    others: ["a steep assent", "give your ascent", "a bridle gown", "a horse's bridal", "breakfast serial", "a cereal story", "a kind complement", "compliment an outfit"],
    words: [
      ["ascent", "assent|acent", "as cent", "the act of going up"],
      ["assent", "ascent|asent", "as sent", "to agree"],
      ["bridal", "bridle|bridel", "brid al", "to do with a bride at a wedding"],
      ["bridle", "bridal|bridel", "brid le", "reins for controlling a horse"],
      ["cereal", "serial|cerial", "ce re al", "a food made from grain"],
      ["serial", "cereal|serrial", "se ri al", "coming one after another in a series"],
      ["compliment", "complement|complimant", "com pli ment", "a nice remark about someone"],
      ["complement", "compliment|complemant", "com ple ment", "to make something complete"],
      ["descent", "dissent|decent", "de scent", "the act of going down"],
      ["dissent", "descent|disent", "dis sent", "to disagree"]
    ],
    claims: claims(
      ["ascent is going up and descent is going down.", "Yes. They are opposites", "No. They mean the same", "No. Ascent means going down", "Ascent is the act of going up and descent is the act of going down."],
      ["compliment with an i is a nice remark and complement with an e makes something complete.", "Yes. Complement is related to the word complete", "No. They mean the same", "No. Compliment means to complete", "Complement is related to complete and a compliment is a nice remark."],
      ["cereal is made from grain and serial comes from the word series.", "Yes. They sound the same but mean different things", "No. They are spelt the same", "No. Serial is a food made from grain", "Cereal is made from grain and serial is an adjective from the noun series."]),
    fixes: [
      ["cereal", "I eat cereal for breakfast.", "I eat serial for breakfast.", "I eat cerial for breakfast."],
      ["compliment", "She gave me a compliment.", "She gave me a complement.", "She gave me a complimant."],
      ["bridle", "He put the bridle on the horse.", "He put the bridal on the horse.", "He put the bridel on the horse."],
      ["descent", "The descent was quick.", "The dissent was quick.", "The decent was quick."]
    ] });
  HP({ id: "eng5-sp-hom4", title: "Spelling: homophones, Years 5 and 6, set four", ex1: "desert and dessert", ex2: "desert and dessert, draft and draught, farther and further, guessed and guest, heard and herd",
    good: ["a hot desert", "a sweet dessert", "a first draft", "a cold draught", "walk farther", "further help", "a guest arrived", "I guessed right"],
    others: ["a hot dessert", "a sweet desert", "a first draught", "a cold draft", "walk further", "farther help", "a guessed arrived", "I guest right"],
    words: [
      ["desert", "dessert|desart", "des ert", "a barren place, or to abandon"],
      ["dessert", "desert|desssert", "des sert", "a sweet course after a meal"],
      ["draft", "draught|draf", "dr aft", "a first attempt at writing"],
      ["draught", "draft|draugt", "dr aught", "a current of air"],
      ["farther", "father|farthur", "far ther", "more distant, further away"],
      ["further", "farther|furthur", "fur ther", "more, or additional"],
      ["guessed", "guest|gessed", "guess ed", "past tense of the verb guess"],
      ["guest", "guessed|gest", "guest", "a visitor"],
      ["heard", "herd|hurd", "h eard", "past tense of the verb hear"],
      ["herd", "heard|hurd", "h erd", "a group of animals"]
    ],
    claims: claims(
      ["desert and dessert are said differently, with the stress on a different part.", "Yes. Desert is stressed on the first part and dessert on the second", "No. They are said exactly the same", "No. They mean the same", "Desert has the stress on the first syllable, dessert on the second."],
      ["guessed is the past tense of guess and guest is a visitor.", "Yes. They sound the same", "No. Guest is the past tense of guess", "No. They are spelt the same", "Guessed is the past tense of guess; a guest is a visitor."],
      ["heard is the past tense of hear and herd is a group of animals.", "Yes. They sound the same", "No. Herd is the past tense of hear", "No. They are spelt the same", "Heard is the past tense of hear and a herd is a group of animals."]),
    fixes: [
      ["dessert", "We had ice cream for dessert.", "We had ice cream for desert.", "We had ice cream for dessart."],
      ["guest", "The guest arrived early.", "The guessed arrived early.", "The gest arrived early."],
      ["herd", "A herd of cows crossed the road.", "A heard of cows crossed the road.", "A hurd of cows crossed the road."],
      ["draught", "A draught came through the door.", "A draft came through the door.", "A draugt came through the door."]
    ] });
  HP({ id: "eng5-sp-hom5", title: "Spelling: homophones, Years 5 and 6, set five", ex1: "led and lead", ex2: "led and lead, morning and mourning, past and passed, precede and proceed, principal and principle",
    good: ["she led the way", "heavy as lead", "this morning", "mourning a loss", "in the past", "he passed me", "precede the king", "proceed with care"],
    others: ["she lead the way", "heavy as led", "this mourning", "morning a loss", "in the passed", "he past me", "proceed the king", "precede with care"],
    words: [
      ["led", "lead|lede", "led", "past tense of the verb lead"],
      ["lead", "led|leed", "lead", "a heavy metal, or to go first"],
      ["morning", "mourning|mornning", "morn ing", "the part of the day before noon"],
      ["mourning", "morning|mournning", "mourn ing", "grieving for someone who has died"],
      ["past", "passed|pasd", "past", "a time that has gone, or going by"],
      ["passed", "past|pased", "passed", "past tense of the verb pass"],
      ["precede", "proceed|presede", "pre cede", "to go in front of or before"],
      ["proceed", "precede|prosede", "pro ceed", "to go on"],
      ["principal", "principle|principel", "prin ci pal", "most important, or the head of a college"],
      ["principle", "principal|principel", "prin ci ple", "a basic truth or belief"]
    ],
    claims: claims(
      ["led is the past tense of lead.", "Yes. She led the way yesterday", "No. Led is the metal", "No. Led is a noun only", "Led is the past tense of the verb lead."],
      ["precede means to go before and proceed means to go on.", "Yes. They are different words", "No. They mean the same", "No. Proceed means to go before", "Precede means go in front of or before; proceed means go on."],
      ["principal is the word for a basic belief.", "No. A principle is a basic belief", "Yes. Principal means a belief", "Yes. Both are spelt the same", "Principle means a basic truth or belief; principal means most important."]),
    fixes: [
      ["passed", "She passed me the ball.", "She past me the ball.", "She pased me the ball."],
      ["morning", "I woke up this morning.", "I woke up this mourning.", "I woke up this mornning."],
      ["principle", "It is a matter of principle.", "It is a matter of principal.", "It is a matter of principel."],
      ["proceed", "You may proceed to the gate.", "You may precede to the gate.", "You may prosede to the gate."]
    ] });
  HP({ id: "eng5-sp-hom6", title: "Spelling: homophones, Years 5 and 6, set six", ex1: "steal and steel", ex2: "profit and prophet, stationary and stationery, steal and steel, wary and weary, who's and whose",
    good: ["a big profit", "a wise prophet", "a stationary car", "pens and stationery", "steal a car", "made of steel", "wary of dogs", "weary and tired"],
    others: ["a big prophet", "a wise profit", "a stationery car", "pens and stationary", "steel a car", "made of steal", "weary of dogs", "wary and tired"],
    words: [
      ["profit", "prophet|proffit", "pro fit", "money made by selling things"],
      ["prophet", "profit|prophit", "pro phet", "someone who foretells the future"],
      ["stationary", "stationery|stationairy", "sta tion ar y", "not moving"],
      ["stationery", "stationary|stationairy", "sta tion er y", "paper, envelopes and pens"],
      ["steal", "steel|steale", "st eal", "to take what is not yours"],
      ["steel", "steal|steele", "st eel", "a strong metal"],
      ["wary", "weary|warey", "w ary", "careful of possible danger"],
      ["weary", "wary|weery", "w eary", "very tired"],
      ["whose", "who's|whoes", "wh ose", "belonging to whom"],
      ["who's", "whose|whos", "who's", "short for who is or who has"]
    ],
    claims: claims(
      ["stationery with an e is paper and envelopes.", "Yes. Stationary with an a means not moving", "No. Stationery means not moving", "No. They mean the same", "Stationary means not moving; stationery is paper, envelopes and so on."],
      ["wary means careful and weary means tired.", "Yes. They are different words", "No. They mean the same", "No. Wary means tired", "Wary means careful of danger and weary means very tired."],
      ["who's has an apostrophe because it is short for who is.", "Yes. Whose shows belonging", "No. Who's shows belonging", "No. It is short for who was", "Who's is short for who is or who has; whose shows belonging."]),
    fixes: [
      ["steel", "The bridge is made of steel.", "The bridge is made of steal.", "The bridge is made of steele."],
      ["wary", "Be wary of the ice.", "Be weary of the ice.", "Be warey of the ice."],
      ["whose", "Whose coat is this?", "Who's coat is this?", "Whoes coat is this?"],
      ["profit", "The shop made a profit.", "The shop made a prophet.", "The shop made a proffit."]
    ] });
})();
