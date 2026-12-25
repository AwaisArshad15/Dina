(function () {
  function WL(o) {
    ESPELL({
      id: o.id, title: o.title, pat: "the tricky letters", wp: ["the sound only", "the first letter only"],
      rule: "These words are on the Year 3 and 4 word list. Learn the unusual letters in each one, and use word parts to help.",
      ruleShort: "learn the tricky letters in each word", wr: ["spell it only as it sounds", "guess the vowels"],
      ruleFact: "The Year 3 and 4 word list holds words to learn letter by letter, such as " + o.ex1 + " (National Curriculum, Appendix 1).",
      ex: "Check the whole word, because the tricky letters can be anywhere.",
      src: "NC-ENG", SRC: ENCSRC("the word list for Years 3 and 4, including " + o.ex1), decoys: "",
      words: o.words, claims: o.claims, fixes: o.fixes
    });
  }
  WL({ id: "eng4-wl1", title: "Word list 1: silent and surprising letters", ex1: "answer, build, guard and island",
    words: [
      ["answer", "anser|answere", "an swer", "what you say to a question"],
      ["build", "bild|biuld", "b uild", "to make a house or wall"],
      ["guard", "gard|guaurd", "g uard", "to protect or keep watch"],
      ["guide", "gide|guyde", "g uide", "to show someone the way"],
      ["island", "iland|islend", "is land", "land with water all round"],
      ["knowledge", "nollege|knowlege", "know ledge", "everything that you know"],
      ["February", "Febuary|Febraury", "Feb ru ary", "the shortest month"],
      ["library", "libary|liberry", "li bra ry", "a place to borrow books"],
      ["calendar", "calender|calandar", "cal en dar", "a chart showing days and months"],
      ["separate", "seperate|separete", "sep a rate", "to keep things apart"]
    ],
    claims: [
      ["Mei says: answer has a w that is not said but is still written.", "Is Mei right?", "Yes. Answer is spelt with a silent w", "No. It is spelt anser|rs", "No. The w comes at the start|rs", "The w in answer is silent but must be written."],
      ["Sam says: February is spelt Febuary because the first r is not said.", "Is Sam right?", "No. It is written with an r after b: February", "Yes. Spell it as it is said|rs", "Yes. Both r letters are dropped|rs", "February has an r after the b even if people often skip it when speaking."],
      ["Ali says: island has an s that is not said.", "Is Ali right?", "Yes. It is spelt island with a silent s", "No. It is spelt iland|rs", "No. The s comes at the end|rs", "The s in island is silent but is written."]
    ],
    fixes: [
      ["answer", "Please answer the question.", "Please anser the question.", "Please answere the question."],
      ["island", "We sailed to the island.", "We sailed to the iland.", "We sailed to the islend."],
      ["library", "I borrowed a book from the library.", "I borrowed a book from the libary.", "I borrowed a book from the liberry."],
      ["separate", "Please keep the colours separate.", "Please keep the colours seperate.", "Please keep the colours separete."]
    ] });
  WL({ id: "eng4-wl2", title: "Word list 2: the gh words", ex1: "caught, eight, height and through",
    words: [
      ["caught", "cort|cauht", "c aught", "got hold of"],
      ["eight", "ate|eigt", "eigh t", "the number after seven"],
      ["height", "hieght|hight", "h eigh t", "how tall something is"],
      ["weight", "wieght|wait", "w eigh t", "how heavy something is"],
      ["thought", "thort|thougt", "th ough t", "had an idea in your mind"],
      ["though", "tho|thogh", "th ough", "in spite of the fact that"],
      ["although", "altho|althogh", "al th ough", "even though"],
      ["through", "threw|thru", "thr ough", "from one end to the other"],
      ["naughty", "norty|nauty", "n aught y", "badly behaved"],
      ["straight", "strait|straite", "str aigh t", "not bending or curved"]
    ],
    claims: [
      ["Mei says: the gh in caught is not sounded but is written.", "Is Mei right?", "Yes. Caught is spelt c-a-u-g-h-t", "No. It is spelt cort|rs", "No. The gh comes at the start|rs", "The gh in caught is silent but must be written."],
      ["Sam says: through and threw are spelt the same way.", "Is Sam right?", "No. Through means from end to end and threw means tossed", "Yes. They are one word|rs", "Yes. They only differ in sound|rs", "They sound the same but are spelt differently."],
      ["Ali says: eight has the letters e-i-g-h-t.", "Is Ali right?", "Yes. It is spelt with eigh", "No. It is spelt ate|rs", "No. It is spelt eyt|rs", "Eight is spelt e-i-g-h-t."]
    ],
    fixes: [
      ["caught", "I caught the ball.", "I cort the ball.", "I cauht the ball."],
      ["height", "The height of the tower is huge.", "The hieght of the tower is huge.", "The hight of the tower is huge."],
      ["thought", "I thought about it.", "I thort about it.", "I thougt about it."],
      ["straight", "Draw a straight line.", "Draw a strait line.", "Draw a straite line."]
    ] });
  WL({ id: "eng4-wl3", title: "Word list 3: tricky vowel sounds", ex1: "breath, earth, heart and believe",
    words: [
      ["breath", "breth|breathe", "br eath", "air taken in or out"],
      ["breathe", "breath|breethe", "br eathe", "to take air in and out"],
      ["earth", "erth|earthe", "e arth", "the planet we live on"],
      ["early", "erly|earley", "ear ly", "before the usual time"],
      ["learn", "lern|learne", "l earn", "to gain knowledge"],
      ["heard", "herd|hurd", "h eard", "took in sound, past of hear"],
      ["heart", "hart|haert", "h eart", "the organ that pumps blood"],
      ["enough", "enuff|enougth", "en ough", "as much as you need"],
      ["believe", "beleive|belive", "be lieve", "to think something is true"],
      ["group", "grup|groop", "gr oup", "a number of people or things together"]
    ],
    claims: [
      ["Mei says: breath is the noun and breathe is the verb.", "Is Mei right?", "Yes. Breathe has an e at the end", "No. They are spelt the same way|rs", "No. Breath is the verb|rs", "Breathe, the verb, ends in e; breath, the noun, does not."],
      ["Sam says: believe is spelt beleive.", "Is Sam right?", "No. It is spelt believe with ie", "Yes. It is spelt beleive|rs", "Yes. It is spelt belive|rs", "Believe is spelt with ie."],
      ["Ali says: heard and herd are spelt the same way.", "Is Ali right?", "No. Heard is from hear and a herd is a group of animals", "Yes. They are one word|rs", "Yes. They only differ in sound|rs", "They sound the same but are spelt differently."]
    ],
    fixes: [
      ["earth", "The earth goes round the sun.", "The erth goes round the sun.", "The earthe goes round the sun."],
      ["learn", "I like to learn new words.", "I like to lern new words.", "I like to learne new words."],
      ["heart", "My heart was beating fast.", "My hart was beating fast.", "My haert was beating fast."],
      ["believe", "I believe you.", "I beleive you.", "I belive you."]
    ] });
  WL({ id: "eng4-wl4", title: "Word list 4: -ar, -ary and -ent endings", ex1: "ordinary, popular, different and important",
    words: [
      ["ordinary", "ordinery|ordnary", "ord in ary", "normal, not special"],
      ["particular", "perticular|particuler", "par tic u lar", "special or one in particular"],
      ["peculiar", "peculier|pecular", "pe cu liar", "strange"],
      ["popular", "populer|poplar", "pop u lar", "liked by many people"],
      ["regular", "reguler|regualar", "reg u lar", "happening at the same time each week"],
      ["various", "varius|vairious", "var i ous", "of several different kinds"],
      ["different", "diffrent|differant", "dif fer ent", "not the same"],
      ["difficult", "dificult|difficalt", "dif fi cult", "hard to do"],
      ["interest", "intrest|interist", "in ter est", "wanting to know more"],
      ["important", "importent|inportant", "im por tant", "needing to be taken seriously"]
    ],
    claims: [
      ["Mei says: different has three syllables when you write it in parts.", "Is Mei right?", "Yes. It is dif fer ent", "No. It has two syllables|rs", "No. It has one syllable|rs", "Splitting different into dif, fer and ent helps you spell it."],
      ["Sam says: popular ends in -er.", "Is Sam right?", "No. It ends in -ar", "Yes. It ends in -er|rs", "Yes. It is spelt populer|rs", "Popular is spelt p-o-p-u-l-a-r."],
      ["Ali says: important ends in -ant.", "Is Ali right?", "Yes. It is spelt important", "No. It ends in -ent|rs", "No. It is spelt importent|rs", "Important ends in -ant."]
    ],
    fixes: [
      ["ordinary", "It was an ordinary day.", "It was an ordinery day.", "It was an ordnary day."],
      ["popular", "The game is popular.", "The game is populer.", "The game is poplar."],
      ["different", "The two cats are different.", "The two cats are diffrent.", "The two cats are differant."],
      ["important", "It is important to listen.", "It is importent to listen.", "It is inportant to listen."]
    ] });
  WL({ id: "eng4-wl5", title: "Word list 5: tricky middles and ends", ex1: "question, sentence, pressure and surprise",
    words: [
      ["mention", "menshun|mension", "men tion", "to say something briefly"],
      ["position", "posision|posishun", "po si tion", "where something is placed"],
      ["question", "queston|questshun", "ques tion", "something you ask"],
      ["sentence", "sentance|sentense", "sen tence", "a group of words that makes sense"],
      ["pressure", "presure|pressher", "pres sure", "a pushing force"],
      ["purpose", "perpose|purpuse", "pur pose", "the reason for something"],
      ["promise", "promiss|promice", "prom ise", "to say you will definitely do something"],
      ["quarter", "quater|quarta", "quar ter", "one of four equal parts"],
      ["recent", "resent|recant", "re cent", "happened not long ago"],
      ["surprise", "suprise|surprize", "sur prise", "something unexpected"]
    ],
    claims: [
      ["Mei says: sentence ends in -ence.", "Is Mei right?", "Yes. It is spelt sentence", "No. It ends in -ance|rs", "No. It is spelt sentense|rs", "Sentence ends in -ence."],
      ["Sam says: pressure has a double s.", "Is Sam right?", "Yes. It is spelt pres sure", "No. It has one s|rs", "No. It is spelt pressher|rs", "Pressure is spelt with ss."],
      ["Ali says: surprise has an r after the first s.", "Is Ali right?", "Yes. It is spelt sur prise", "No. It is spelt suprise|rs", "No. It is spelt surprize|rs", "Surprise is spelt with sur at the start."]
    ],
    fixes: [
      ["question", "Please ask a question.", "Please ask a queston.", "Please ask a questshun."],
      ["sentence", "Write a sentence.", "Write a sentance.", "Write a sentense."],
      ["promise", "I promise to be on time.", "I promiss to be on time.", "I promice to be on time."],
      ["surprise", "It was a big surprise.", "It was a big suprise.", "It was a big surprize."]
    ] });
  WL({ id: "eng4-wl6", title: "Word list 6: doubled letters and prefixes", ex1: "accident, address, appear and disappear",
    words: [
      ["accident", "acident|accidant", "ac ci dent", "something bad that happens by chance"],
      ["actual", "actule|acchual", "ac tu al", "real, not imagined"],
      ["address", "adress|addres", "ad dress", "where someone lives"],
      ["appear", "apear|appeer", "ap pear", "to come into sight"],
      ["arrive", "arive|arrave", "ar rive", "to reach a place"],
      ["disappear", "dissapear|disapear", "dis ap pear", "to go out of sight"],
      ["complete", "compleet|complet", "com plete", "finished, with nothing missing"],
      ["consider", "concider|considder", "con sid er", "to think carefully about"],
      ["continue", "continew|contineu", "con tin ue", "to carry on"],
      ["decide", "descide|decied", "de cide", "to make up your mind"]
    ],
    claims: [
      ["Mei says: disappear is dis plus appear.", "Is Mei right?", "Yes. It is spelt with one s and double p", "No. It has a double s|rs", "No. It has one p|rs", "Disappear is dis plus appear, so it has one s and pp."],
      ["Sam says: address has a double d and a double s.", "Is Sam right?", "Yes. It is spelt a-d-d-r-e-s-s", "No. It is spelt adress|rs", "No. It has one d only|rs", "Address has dd and ss."],
      ["Ali says: arrive has a double r.", "Is Ali right?", "Yes. It is spelt ar rive", "No. It is spelt arive|rs", "No. It is spelt arrave|rs", "Arrive has rr."]
    ],
    fixes: [
      ["accident", "There was an accident on the road.", "There was an acident on the road.", "There was an accidant on the road."],
      ["address", "Write your address here.", "Write your adress here.", "Write your addres here."],
      ["arrive", "We arrive at noon.", "We arive at noon.", "We arrave at noon."],
      ["decide", "Please decide quickly.", "Please descide quickly.", "Please decied quickly."]
    ] });
  WL({ id: "eng4-wl7", title: "Word list 7: describe, exercise and history", ex1: "describe, exercise, experiment and history",
    words: [
      ["describe", "discribe|describ", "de scribe", "to say what something is like"],
      ["experience", "experiance|expirience", "ex per i ence", "something you have lived through"],
      ["experiment", "experement|expirement", "ex per i ment", "a test to find something out"],
      ["exercise", "excercise|exersise", "ex er cise", "movement to keep fit"],
      ["extreme", "extreem|extrem", "ex treme", "very great or far"],
      ["famous", "famus|famouse", "fam ous", "well known"],
      ["favourite", "favorite|favrite", "fa vour ite", "the one you like best"],
      ["imagine", "imagin|immagine", "im ag ine", "to picture in your mind"],
      ["increase", "incress|encrease", "in crease", "to grow bigger"],
      ["history", "histery|histroy", "his to ry", "the study of the past"]
    ],
    claims: [
      ["Mei says: favourite has a u in it in British English.", "Is Mei right?", "Yes. It is spelt fa vour ite", "No. It is spelt favorite in British English|rs", "No. It is spelt favrite|rs", "In British English favourite is spelt with our."],
      ["Sam says: experiment ends in -ment.", "Is Sam right?", "Yes. It is spelt ex per i ment", "No. It ends in -mant|rs", "No. It is spelt expirement|rs", "Experiment ends in -ment."],
      ["Ali says: exercise has a c before the s.", "Is Ali right?", "No. It is spelt ex er cise with c after r", "Yes. It is spelt excercise|rs", "Yes. It is spelt exersise|rs", "Exercise is spelt ex er cise."]
    ],
    fixes: [
      ["describe", "Describe the picture.", "Discribe the picture.", "Describ the picture."],
      ["exercise", "I do exercise every day.", "I do excercise every day.", "I do exersise every day."],
      ["favourite", "Blue is my favourite colour.", "Blue is my favorite colour.", "Blue is my favrite colour."],
      ["history", "I like history lessons.", "I like histery lessons.", "I like histroy lessons."]
    ] });
  WL({ id: "eng4-wl8", title: "Word list 8: material, medicine and opposite", ex1: "material, medicine, often and possible",
    words: [
      ["material", "matterial|materal", "ma te ri al", "what something is made from"],
      ["medicine", "medecine|medicene", "med i cine", "something taken to treat illness"],
      ["naturally", "naturaly|natrally", "nat u ral ly", "in a normal, unforced way"],
      ["notice", "notise|notis", "no tice", "to see or spot"],
      ["occasion", "ocasion|occazion", "oc ca sion", "a special event"],
      ["often", "offen|oftin", "of ten", "many times"],
      ["opposite", "oposite|opposit", "op po site", "completely different, or facing"],
      ["perhaps", "perhapps|prehaps", "per haps", "maybe"],
      ["possess", "posess|possses", "pos sess", "to own"],
      ["possible", "posible|possable", "pos si ble", "able to happen"]
    ],
    claims: [
      ["Mei says: naturally is natural plus ly.", "Is Mei right?", "Yes. It is spelt natural plus ly", "No. It is spelt naturaly|rs", "No. The l is dropped|rs", "Naturally keeps the l of natural and adds ly."],
      ["Sam says: possess has two double letters.", "Is Sam right?", "Yes. It is spelt p-o-s-s-e-s-s", "No. It is spelt posess|rs", "No. It has one s|rs", "Possess has ss twice."],
      ["Ali says: medicine has a c in the middle.", "Is Ali right?", "Yes. It is spelt med i cine", "No. It is spelt medisin|rs", "No. It is spelt medsin|rs", "Medicine is related to medical, so it has a c."]
    ],
    fixes: [
      ["material", "Wool is a soft material.", "Wool is a soft matterial.", "Wool is a soft materal."],
      ["medicine", "Take your medicine.", "Take your medecine.", "Take your medicene."],
      ["notice", "Did you notice the sign?", "Did you notise the sign?", "Did you notis the sign?"],
      ["possible", "It is possible to win.", "It is posible to win.", "It is possable to win."]
    ] });
  WL({ id: "eng4-wl9", title: "Word list 9: potatoes, probably and strength", ex1: "potatoes, probably, strength and century",
    words: [
      ["potatoes", "potatos|pottatoes", "po ta toes", "starchy vegetables that grow underground"],
      ["probably", "probly|probibly", "prob a bly", "most likely"],
      ["remember", "remeber|rememmber", "re mem ber", "to keep in your mind"],
      ["strange", "straynge|strang", "str ange", "unusual"],
      ["strength", "strenth|strengh", "str ength", "how strong you are"],
      ["suppose", "supose|suppoze", "sup pose", "to guess or assume"],
      ["therefore", "therefor|therfore", "there fore", "for that reason"],
      ["centre", "center|centr", "cen tre", "the middle"],
      ["century", "centery|sentury", "cen tu ry", "one hundred years"],
      ["certain", "certian|certin", "cer tain", "sure"]
    ],
    claims: [
      ["Mei says: potatoes ends in -oes.", "Is Mei right?", "Yes. It is spelt po ta toes", "No. It ends in -os|rs", "No. It is spelt potatoz|rs", "Potatoes is spelt with oes."],
      ["Sam says: centre is spelt center in British English.", "Is Sam right?", "No. British English uses centre", "Yes. It is spelt center|rs", "Yes. It is spelt centr|rs", "The word list gives centre."],
      ["Ali says: strength ends in -ngth.", "Is Ali right?", "Yes. It is spelt str ength", "No. It ends in -nth|rs", "No. It ends in -ngh|rs", "Strength ends in ngth."]
    ],
    fixes: [
      ["potatoes", "We ate roast potatoes.", "We ate roast potatos.", "We ate roast pottatoes."],
      ["remember", "I remember your name.", "I remeber your name.", "I rememmber your name."],
      ["strength", "She has great strength.", "She has great strenth.", "She has great strengh."],
      ["century", "A century is a hundred years.", "A centery is a hundred years.", "A sentury is a hundred years."]
    ] });
  WL({ id: "eng4-wl10", title: "Word list 10: busy, fruit, woman and grammar", ex1: "busy, business, fruit and woman",
    words: [
      ["busy", "bizzy|busey", "bus y", "having lots to do"],
      ["business", "busness|bizness", "bus i ness", "a company or trade"],
      ["circle", "circel|sircle", "cir cle", "a round shape"],
      ["fruit", "froot|fruite", "fr uit", "apples and oranges are this"],
      ["forward", "foreward|forwerd", "for ward", "towards the front"],
      ["reign", "rain|rein", "r eign", "the time a king or queen rules"],
      ["woman", "womun|wumman", "wo man", "an adult female"],
      ["women", "wimen|womin", "wom en", "more than one woman"],
      ["bicycle", "bicycel|bycicle", "bi cy cle", "a two-wheeled ride with pedals"],
      ["grammar", "grammer|gramar", "gram mar", "rules about how words are used"]
    ],
    claims: [
      ["Mei says: business is busy with y changed to i plus ness.", "Is Mei right?", "Yes. Busy becomes busi and then ness is added", "No. The y stays the same|rs", "No. It is spelt busness|rs", "The National Curriculum explains business as busy plus ness, with y changed to i."],
      ["Sam says: women is spelt the same as woman.", "Is Sam right?", "No. Woman is one and women is more than one", "Yes. They are one word|rs", "Yes. They only differ in sound|rs", "The plural of woman is women."],
      ["Ali says: bicycle is bi plus cycle.", "Is Ali right?", "Yes. Bi means two and the word has cycle in it", "No. It is spelt bycicle|rs", "No. It is spelt bicycel|rs", "Bicycle is bi plus cycle."]
    ],
    fixes: [
      ["busy", "I am busy today.", "I am bizzy today.", "I am busey today."],
      ["fruit", "An apple is a fruit.", "An apple is a froot.", "An apple is a fruite."],
      ["woman", "The woman waved.", "The womun waved.", "The wumman waved."],
      ["grammar", "I learn grammar at school.", "I learn grammer at school.", "I learn gramar at school."]
    ] });
})();
