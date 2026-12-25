(function () {
  function WL(o) {
    ESPELL({
      year: 5, id: o.id, title: o.title, pat: "the tricky letters", wp: ["the sound only", "the first letter only"],
      rule: "These words are on the Year 5 and 6 word list. Learn the unusual letters in each one, and use word parts and related words to help.",
      ruleShort: "learn the tricky letters in each word", wr: ["spell it only as it sounds", "guess the vowels"],
      ruleFact: "The Year 5 and 6 word list holds words to learn letter by letter, such as " + o.ex1 + " (National Curriculum, Appendix 1).",
      ex: "Check the whole word, because the tricky letters can be anywhere.",
      src: "NC-ENG", SRC: ENC56SRC("the word list for Years 5 and 6, including " + o.ex1), decoys: "",
      words: o.words, claims: o.claims, fixes: o.fixes
    });
  }
  WL({ id: "eng5-wl1", title: "Word list 1: accommodate to attached", ex1: "accommodate, achieve, ancient and apparent",
    words: [
      ["accommodate", "accomodate|acommodate", "ac com mo date", "to provide space for"],
      ["accompany", "acompany|accompeny", "ac com pa ny", "to go with someone"],
      ["according", "acording|accordding", "ac cord ing", "as stated by"],
      ["achieve", "acheive|achive", "a chieve", "to succeed in doing something"],
      ["aggressive", "agressive|aggresive", "ag gres sive", "ready to attack or fight"],
      ["amateur", "amature|amateure", "am a teur", "someone who does something for pleasure, not pay"],
      ["ancient", "anceint|ancent", "an cient", "very old, from long ago"],
      ["apparent", "apparant|aparent", "ap par ent", "clearly seen or understood"],
      ["appreciate", "apreciate|appriciate", "ap pre ci ate", "to value or be thankful for"],
      ["attached", "atached|attatched", "at tached", "joined or fixed to something"]
    ],
    claims: [
      ["Mei says: accommodate has a double c and a double m.", "Is Mei right?", "Yes. It is spelt ac com mo date", "No. It has only one m|rs", "No. It has only one c|rs", "Accommodate has cc and mm."],
      ["Sam says: achieve is spelt with ie.", "Is Sam right?", "Yes. It is spelt a-c-h-i-e-v-e", "No. It is spelt acheive|rs", "No. It is spelt achive|rs", "Achieve is spelt with ie."],
      ["Ali says: apparent ends in -ent.", "Is Ali right?", "Yes. It is spelt apparent", "No. It ends in -ant|rs", "No. It ends in -int|rs", "Apparent is spelt with -ent."]
    ],
    fixes: [
      ["achieve", "I want to achieve my goal.", "I want to acheive my goal.", "I want to achive my goal."],
      ["accompany", "I will accompany you.", "I will acompany you.", "I will accompeny you."],
      ["appreciate", "I appreciate your help.", "I apreciate your help.", "I appriciate your help."],
      ["ancient", "We saw an ancient tomb.", "We saw an anceint tomb.", "We saw an ancent tomb."]
    ] });
  WL({ id: "eng5-wl2", title: "Word list 2: available to community", ex1: "committee, cemetery, communicate and category",
    words: [
      ["available", "avaliable|availible", "a vail able", "able to be used or got"],
      ["average", "averege|avrage", "av er age", "typical or usual"],
      ["awkward", "akward|awkwerd", "awk ward", "clumsy or embarrassing"],
      ["bargain", "bargin|bargane", "bar gain", "something bought for less than its worth"],
      ["bruise", "bruize|brewse", "br uise", "a dark mark on the skin after a knock"],
      ["category", "catagory|categorry", "cat e go ry", "a group of things of the same type"],
      ["cemetery", "cemetary|cemetry", "cem e ter y", "a place where the dead are buried"],
      ["committee", "comittee|commitee", "com mit tee", "a group chosen to make decisions"],
      ["communicate", "comunicate|communicat", "com mu ni cate", "to share information"],
      ["community", "comunity|communitty", "com mu ni ty", "a group of people living in one place"]
    ],
    claims: [
      ["Mei says: committee has a double m, a double t and a double e.", "Is Mei right?", "Yes. It is spelt c-o-m-m-i-t-t-e-e", "No. It has only one t|rs", "No. It has only one m|rs", "Committee has mm, tt and ee."],
      ["Sam says: cemetery ends in -ery.", "Is Sam right?", "Yes. It is spelt cemetery", "No. It ends in -ary|rs", "No. It ends in -ry|rs", "Cemetery ends in -ery."],
      ["Ali says: awkward has a w after the k.", "Is Ali right?", "Yes. It is spelt awkward", "No. It is spelt akward|rs", "No. It is spelt awkwerd|rs", "Awkward has aw at the start."]
    ],
    fixes: [
      ["committee", "The committee met on Monday.", "The comittee met on Monday.", "The commitee met on Monday."],
      ["cemetery", "We passed the cemetery.", "We passed the cemetary.", "We passed the cemetry."],
      ["bargain", "The coat was a bargain.", "The coat was a bargin.", "The coat was a bargane."],
      ["average", "It was an average day.", "It was an averege day.", "It was an avrage day."]
    ] });
  WL({ id: "eng5-wl3", title: "Word list 3: competition to desperate", ex1: "conscience, conscious, definite and desperate",
    words: [
      ["competition", "compitition|competishun", "com pe ti tion", "a contest to find the best"],
      ["conscience", "consience|conscence", "con science", "your inner sense of right and wrong"],
      ["conscious", "concious|consious", "con scious", "awake and aware"],
      ["controversy", "contraversy|controvercy", "con tro ver sy", "a long public argument"],
      ["convenience", "convenance|convienience", "con ven ience", "something that is easy or useful"],
      ["correspond", "corespond|correspund", "cor re spond", "to match, or to write letters"],
      ["criticise", "critisise|criticize", "crit ic ise", "to say what is wrong with something"],
      ["curiosity", "curiousity|curiosty", "cur i os i ty", "a strong wish to know"],
      ["definite", "definate|defanite", "def i nite", "certain and clear"],
      ["desperate", "desparate|desprate", "des per ate", "willing to do anything because you are in great need"]
    ],
    claims: [
      ["Mei says: conscience and conscious are related to science.", "Is Mei right?", "Yes. Conscience is science with con in front", "No. They are not related to any word|rs", "No. They come from the word concert|rs", "Conscience and conscious are related to science."],
      ["Sam says: criticise is critic plus ise.", "Is Sam right?", "Yes. It is spelt crit ic ise", "No. It is spelt criticize|rs", "No. It is spelt critisise|rs", "The National Curriculum shows criticise as critic plus ise."],
      ["Ali says: definite is spelt with ite at the end.", "Is Ali right?", "Yes. It is spelt def i nite", "No. It ends in -ate|rs", "No. It ends in -ete|rs", "Definite ends in -ite."]
    ],
    fixes: [
      ["definite", "It is a definite yes.", "It is a definate yes.", "It is a defanite yes."],
      ["desperate", "He was desperate for help.", "He was desparate for help.", "He was desprate for help."],
      ["conscious", "She was conscious after the fall.", "She was concious after the fall.", "She was consious after the fall."],
      ["competition", "I won the competition.", "I won the compitition.", "I won the competishun."]
    ] });
  WL({ id: "eng5-wl4", title: "Word list 4: determined to excellent", ex1: "dictionary, embarrass, environment and equip",
    words: [
      ["determined", "determind|detirmined", "de ter mined", "firmly set on doing something"],
      ["develop", "develope|devellop", "de vel op", "to grow or improve"],
      ["dictionary", "dictionery|dicsionary", "dic tion ar y", "a book of words and their meanings"],
      ["disastrous", "disasterous|disastrus", "dis as trous", "causing great harm"],
      ["embarrass", "embarass|embarras", "em bar rass", "to make someone feel awkward"],
      ["environment", "enviroment|environmant", "en vi ron ment", "the world around us"],
      ["equip", "ekwip|equipp", "e quip", "to supply with what is needed"],
      ["especially", "specially|especialy", "es pe cial ly", "more than others"],
      ["exaggerate", "exagerate|exaggarate", "ex ag ger ate", "to make something seem bigger than it is"],
      ["excellent", "excelent|excellant", "ex cel lent", "extremely good"]
    ],
    claims: [
      ["Mei says: embarrass has two r letters and two s letters.", "Is Mei right?", "Yes. It is spelt em bar rass", "No. It has only one r|rs", "No. It has only one s|rs", "Embarrass has rr and ss."],
      ["Sam says: equip becomes equipped and equipment.", "Is Sam right?", "Yes. The p is doubled in equipped and not in equipment", "No. It becomes equiped|rs", "No. It becomes equippment|rs", "The word list gives equip with -ped and -ment."],
      ["Ali says: disastrous has an e after the t.", "Is Ali right?", "No. It is spelt disastrous without that e", "Yes. It is spelt disasterous|rs", "Yes. It is spelt disastrus|rs", "Disastrous is spelt without an extra e."]
    ],
    fixes: [
      ["environment", "We must protect the environment.", "We must protect the enviroment.", "We must protect the environmant."],
      ["dictionary", "Look it up in the dictionary.", "Look it up in the dictionery.", "Look it up in the dicsionary."],
      ["embarrass", "Do not embarrass me.", "Do not embarass me.", "Do not embarras me."],
      ["excellent", "It was an excellent show.", "It was an excelent show.", "It was an excellant show."]
    ] });
  WL({ id: "eng5-wl5", title: "Word list 5: existence to hindrance", ex1: "government, guarantee, harass and hindrance",
    words: [
      ["existence", "existance|existense", "ex is tence", "being alive or real"],
      ["explanation", "explaination|explanashun", "ex pla na tion", "something said to make things clear"],
      ["familiar", "familar|famillier", "fa mil i ar", "well known to you"],
      ["foreign", "foriegn|foreing", "for eign", "from another country"],
      ["forty", "fourty|fortey", "for ty", "the number after thirty-nine"],
      ["frequently", "frequentley|frequantly", "fre quent ly", "often"],
      ["government", "goverment|govenment", "gov ern ment", "the group that runs a country"],
      ["guarantee", "garantee|guarentee", "guar an tee", "a promise that something will happen"],
      ["harass", "harrass|haras", "har ass", "to bother again and again"],
      ["hindrance", "hinderance|hindrence", "hin drance", "something that makes things harder"]
    ],
    claims: [
      ["Mei says: forty is spelt without a u, unlike four.", "Is Mei right?", "Yes. It is spelt forty", "No. It is spelt fourty|rs", "No. It is spelt fortey|rs", "Forty drops the u that four has."],
      ["Sam says: government has an n in the middle.", "Is Sam right?", "Yes. It is spelt gov ern ment", "No. It is spelt goverment|rs", "No. It is spelt govenment|rs", "Government has an n in the middle, as in govern."],
      ["Ali says: harass has one r and a double s.", "Is Ali right?", "Yes. It is spelt har ass", "No. It has two r letters|rs", "No. It has one s|rs", "Harass has one r and ss."]
    ],
    fixes: [
      ["government", "The government made a law.", "The goverment made a law.", "The govenment made a law."],
      ["foreign", "She speaks a foreign language.", "She speaks a foriegn language.", "She speaks a foreing language."],
      ["forty", "There are forty children.", "There are fourty children.", "There are fortey children."],
      ["guarantee", "It comes with a guarantee.", "It comes with a garantee.", "It comes with a guarentee."]
    ] });
  WL({ id: "eng5-wl6", title: "Word list 6: identity to mischievous", ex1: "immediately, language, leisure and lightning",
    words: [
      ["identity", "identety|idenity", "i den ti ty", "who or what someone is"],
      ["immediate", "immediete|imediate", "im me di ate", "happening straight away"],
      ["individual", "individul|indivigual", "in di vid u al", "a single person"],
      ["interfere", "interfear|interfer", "in ter fere", "to get involved where you are not wanted"],
      ["interrupt", "interupt|interrupte", "in ter rupt", "to break into what someone is saying"],
      ["language", "langauge|languege", "lan guage", "the words people use to speak and write"],
      ["leisure", "liesure|leasure", "lei sure", "free time"],
      ["lightning", "lightening|litning", "light ning", "a flash of light in a storm"],
      ["marvellous", "marvelous|marvellus", "mar vel lous", "wonderful"],
      ["mischievous", "mischevious|mischievious", "mis chie vous", "playful in a naughty way"]
    ],
    claims: [
      ["Mei says: lightning in a storm is spelt without an e before the n.", "Is Mei right?", "Yes. It is spelt light ning", "No. It is spelt lightening|rs", "No. It is spelt litning|rs", "Lightning in a storm is spelt light ning."],
      ["Sam says: language has ua after the g.", "Is Sam right?", "Yes. It is spelt lan guage", "No. It is spelt langauge|rs", "No. It is spelt languege|rs", "Language is spelt lan guage."],
      ["Ali says: marvellous is spelt with a double l in British English.", "Is Ali right?", "Yes. It is spelt mar vel lous", "No. It is spelt marvelous|rs", "No. It is spelt marvellus|rs", "The word list gives marvellous with ll."]
    ],
    fixes: [
      ["language", "I speak one language.", "I speak one langauge.", "I speak one languege."],
      ["interrupt", "Do not interrupt me.", "Do not interupt me.", "Do not interrupte me."],
      ["lightning", "Lightning lit the sky.", "Lightening lit the sky.", "Litning lit the sky."],
      ["mischievous", "The puppy is mischievous.", "The puppy is mischevious.", "The puppy is mischievious."]
    ] });
  WL({ id: "eng5-wl7", title: "Word list 7: muscle to physical", ex1: "necessary, neighbour, opportunity and parliament",
    words: [
      ["muscle", "mussle|muscel", "mus cle", "tissue that moves your body"],
      ["necessary", "neccessary|necesary", "nec es sar y", "needed"],
      ["neighbour", "nieghbour|neighbor", "neigh bour", "someone who lives next door"],
      ["nuisance", "nuisence|nusance", "nui sance", "something that annoys you"],
      ["occupy", "ocupy|occuppy", "oc cu py", "to take up or live in"],
      ["occur", "ocur|occure", "oc cur", "to happen"],
      ["opportunity", "oportunity|opportunety", "op por tu ni ty", "a good chance"],
      ["parliament", "parliment|parlament", "par lia ment", "the group that makes a country's laws"],
      ["persuade", "perswade|persuad", "per suade", "to talk someone into something"],
      ["physical", "fisical|physicle", "phys i cal", "to do with the body"]
    ],
    claims: [
      ["Mei says: necessary has one c and double s.", "Is Mei right?", "Yes. It is spelt nec es sar y", "No. It has two c letters|rs", "No. It has one s|rs", "Necessary has one c and two s letters."],
      ["Sam says: neighbour has a u in British English.", "Is Sam right?", "Yes. It is spelt neigh bour", "No. It is spelt neighbor|rs", "No. It is spelt nieghbour|rs", "The word list gives neighbour with our."],
      ["Ali says: parliament has an i before the a.", "Is Ali right?", "Yes. It is spelt par lia ment", "No. It is spelt parlament|rs", "No. It is spelt parliment|rs", "Parliament is spelt par lia ment."]
    ],
    fixes: [
      ["necessary", "It is necessary to wait.", "It is neccessary to wait.", "It is necesary to wait."],
      ["neighbour", "My neighbour waved.", "My nieghbour waved.", "My neighbor waved."],
      ["opportunity", "It was a great opportunity.", "It was a great oportunity.", "It was a great opportunety."],
      ["physical", "Football is a physical game.", "Football is a fisical game.", "Football is a physicle game."]
    ] });
  WL({ id: "eng5-wl8", title: "Word list 8: prejudice to restaurant", ex1: "privilege, pronunciation, queue and recommend",
    words: [
      ["prejudice", "predjudice|prejudise", "prej u dice", "an unfair opinion formed without knowing"],
      ["privilege", "privelege|privilage", "priv i lege", "a special right"],
      ["profession", "proffession|profesion", "pro fes sion", "a job needing special training"],
      ["programme", "program|programe", "pro gramme", "a plan of events, or a television show"],
      ["pronunciation", "pronounciation|pronunciashun", "pro nun ci a tion", "the way a word is said"],
      ["queue", "queu|cue", "queue", "a line of people waiting"],
      ["recognise", "recognize|reconise", "rec og nise", "to know again"],
      ["recommend", "reccommend|recomend", "rec om mend", "to suggest as good"],
      ["relevant", "relevent|revelant", "rel e vant", "connected to the matter"],
      ["restaurant", "restarant|restaraunt", "res tau rant", "a place to eat a meal"]
    ],
    claims: [
      ["Mei says: pronunciation has no o in the pronun part, unlike pronounce.", "Is Mei right?", "Yes. It is spelt pro nun ci a tion", "No. It is spelt pronounciation|rs", "No. It is spelt pronunciashun|rs", "Pronunciation drops the o of pronounce."],
      ["Sam says: queue has four letters after the q.", "Is Sam right?", "Yes. It is spelt q-u-e-u-e", "No. It is spelt queu|rs", "No. It is spelt cue|rs", "Queue is spelt q-u-e-u-e."],
      ["Ali says: recommend has one c and two m letters.", "Is Ali right?", "Yes. It is spelt rec om mend", "No. It has two c letters|rs", "No. It has one m|rs", "Recommend has one c and mm."]
    ],
    fixes: [
      ["queue", "Join the queue.", "Join the queu.", "Join the cue."],
      ["restaurant", "We ate at a restaurant.", "We ate at a restarant.", "We ate at a restaraunt."],
      ["recommend", "I recommend this book.", "I reccommend this book.", "I recomend this book."],
      ["privilege", "It is a privilege to meet you.", "It is a privelege to meet you.", "It is a privilage to meet you."]
    ] });
  WL({ id: "eng5-wl9", title: "Word list 9: rhyme to sufficient", ex1: "rhyme, rhythm, sacrifice and soldier",
    words: [
      ["rhyme", "rime|rhime", "rhy me", "words that end with the same sound"],
      ["rhythm", "rythm|rhythem", "rhy thm", "a regular beat"],
      ["sacrifice", "sacrafice|sacrifise", "sac ri fice", "to give something up"],
      ["secretary", "secretery|secratary", "sec re tar y", "a person who does office work and writes letters"],
      ["shoulder", "sholder|shouldur", "shoul der", "the joint between arm and neck"],
      ["signature", "signiture|signatur", "sig na ture", "your name written in your own hand"],
      ["sincere", "sincer|sinsere", "sin cere", "honest and meaning what you say"],
      ["soldier", "souldier|soljer", "sol dier", "a person in an army"],
      ["stomach", "stomac|stommach", "stom ach", "the part of the body that digests food"],
      ["sufficient", "sufficent|suficient", "suf fi cient", "enough"]
    ],
    claims: [
      ["Mei says: rhyme and rhythm both begin with rh.", "Is Mei right?", "Yes. The h is written but not sounded", "No. They begin with r only|rs", "No. They begin with rth|rs", "Rhyme and rhythm both start with rh."],
      ["Sam says: stomach ends in -ach.", "Is Sam right?", "Yes. It is spelt stom ach", "No. It ends in -ac|rs", "No. It ends in -ak|rs", "Stomach ends in ach."],
      ["Ali says: soldier has a d before the i.", "Is Ali right?", "Yes. It is spelt sol dier", "No. It is spelt soljer|rs", "No. It is spelt souldier|rs", "Soldier has a d."]
    ],
    fixes: [
      ["rhythm", "Clap to the rhythm.", "Clap to the rythm.", "Clap to the rhythem."],
      ["soldier", "The soldier stood guard.", "The souldier stood guard.", "The soljer stood guard."],
      ["shoulder", "My shoulder hurts.", "My sholder hurts.", "My shouldur hurts."],
      ["signature", "Please add your signature.", "Please add your signiture.", "Please add your signatur."]
    ] });
  WL({ id: "eng5-wl10", title: "Word list 10: suggest to yacht", ex1: "temperature, thorough, twelfth and yacht",
    words: [
      ["suggest", "sugest|suggust", "sug gest", "to put forward an idea"],
      ["symbol", "simbol|symbal", "sym bol", "a sign that stands for something"],
      ["system", "sistem|sytem", "sys tem", "a set of connected parts or rules"],
      ["temperature", "temprature|temperture", "tem per a ture", "how hot or cold something is"],
      ["thorough", "thurough|thorogh", "thor ough", "complete and careful"],
      ["twelfth", "twelth|twelvth", "twelf th", "the one after the eleventh"],
      ["variety", "varity|varietie", "va ri e ty", "a mixture of different kinds"],
      ["vegetable", "vegtable|vegetible", "veg e ta ble", "a plant grown for food, such as a carrot"],
      ["vehicle", "vehical|vehicel", "ve hi cle", "a machine for carrying people or goods"],
      ["yacht", "yot|yaht", "yacht", "a sailing boat"]
    ],
    claims: [
      ["Mei says: twelfth has an f before the th.", "Is Mei right?", "Yes. It is spelt twelfth", "No. It is spelt twelth|rs", "No. It is spelt twelvth|rs", "Twelfth has an f before th."],
      ["Sam says: yacht has a silent ch.", "Is Sam right?", "Yes. It is spelt yacht", "No. It is spelt yot|rs", "No. It is spelt yaht|rs", "Yacht has a silent ch."],
      ["Ali says: temperature has an er in the middle.", "Is Ali right?", "Yes. It is spelt tem per a ture", "No. It is spelt temprature|rs", "No. It is spelt temperture|rs", "Temperature has per in the middle."]
    ],
    fixes: [
      ["temperature", "Check the temperature.", "Check the temprature.", "Check the temperture."],
      ["vegetable", "Eat a vegetable.", "Eat a vegtable.", "Eat a vegetible."],
      ["vehicle", "The vehicle stopped.", "The vehical stopped.", "The vehicel stopped."],
      ["yacht", "We sailed on a yacht.", "We sailed on a yot.", "We sailed on a yaht."]
    ] });
})();
