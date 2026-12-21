// English vocabulary, Year 4: prefixes change the meaning of a word. Status draft.

function wordSVG(prefix, root, cap, meaning) {
  const parts = [{ t: prefix, k: "adv" }, { t: root }];
  let o = sentenceSVG(parts, cap);
  if (meaning) o = o.replace("</svg>", txt(200, 170, meaning, 15) + "</svg>");
  return o;
}

defTopic({
  id: "eng4-prefixes",
  subject: "english",
  year: 4,
  strand: "Vocabulary",
  title: "Prefixes change meaning",
  status: "draft",
  sources: [
    { id: "OAK-PREFIX-NOT", text: "Oak National Academy, Spelling words with the prefixes dis-, non-, mis- and un-: the prefixes un-, non- and dis- usually mean not; mis- usually means wrongly; a prefix is a letter or group of letters at the start of a word that changes its meaning (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/prefixes-homonyms-and-homophones/lessons/spelling-words-with-the-prefixes-dis-non-mis-and-un" },
    { id: "OAK-PREFIX-NOT2", text: "Oak National Academy, Spelling words with the prefixes meaning not: adding a prefix does not alter the spelling of the root word; there are many prefixes that can mean not; the curriculum word disappear is one example (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/etymology-and-prefixes/lessons/spelling-words-with-the-prefixes-meaning-not" },
    { id: "OAK-PREFIX-RE", text: "Oak National Academy, Spelling words with the prefixes de-, re-, sub- and super-: de- can mean undo and re- can mean again (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/prefixes-homonyms-and-homophones/lessons/spelling-words-with-the-prefixes-de-re-sub-and-super" }
  ],
  levels: [
    {
      n: 1, think: "recognise", skill: "what-a-prefix-does",
      lesson: [
        { say: "Look at the word happy. Now add un at the front. Unhappy. The little group of letters at the start is called a prefix. It changes the meaning of the word.", svg: wordSVG("un", "happy", "A prefix goes at the start", "un + happy = unhappy"),
          predict: P("Where does a prefix go?", ["At the start of a word", "At the end of a word", "In the middle of a word"], 0, "A prefix is a group of letters at the start of a word.") },
        { say: "The prefixes un, non and dis usually mean not. Unhappy means not happy. Dislike means not like.", svg: wordSVG("dis", "like", "dis means not", "dis + like = dislike"),
          predict: P("What does the prefix dis usually mean?", ["Not", "Again", "Wrongly"], 0, "The prefixes un-, non- and dis- usually mean not.") },
        { say: "The prefix mis usually means wrongly. Misbehave means behave wrongly.", svg: wordSVG("mis", "behave", "mis means wrongly", "mis + behave = misbehave"),
          predict: P("What does the prefix mis usually mean?", ["Wrongly", "Not", "Again"], 0, "The prefix mis- usually means wrongly.") },
        { say: "Adding a prefix does not change the root word. Dis plus appear is disappear, with the word appear kept whole.", svg: wordSVG("dis", "appear", "The root stays the same", "dis + appear = disappear") }
      ],
      do: { engine: "explain", cfg: { title: "What does the prefix do?", hint: "Think: un, dis and non mean not. mis means wrongly.", cases: [
        { story: "Look at the words unhappy and dislike.", slots: [
          SL("A prefix goes at the...", "start of a word", [["end of a word", "position-swap"], ["middle of a word", "position-swap"]], "It comes first."),
          SL("Unhappy means...", "not happy", [["happy again", "meaning-swap"], ["happy wrongly", "meaning-swap"]], "Un usually means not."),
          SL("Dislike means...", "not like", [["like again", "meaning-swap"], ["like wrongly", "meaning-swap"]], "Dis usually means not."),
          SL("A prefix changes the...", "meaning of the word", [["colour of the word", "word-pick"], ["length of the sentence", "word-pick"]], "That is its job.")] },
        { story: "Look at the word misbehave.", slots: [
          SL("The prefix is...", "mis", [["behave", "word-pick"], ["have", "word-pick"]], "It is at the start."),
          SL("The root word is...", "behave", [["mis", "word-pick"], ["misbehave", "word-pick"]], "The word that stays."),
          SL("Misbehave means...", "behave wrongly", [["not behave", "meaning-swap"], ["behave again", "meaning-swap"]], "Mis usually means wrongly."),
          SL("The root word spelling...", "stays the same", [["changes a lot", "spelling-change"], ["loses its first letter", "spelling-change"]], "Adding a prefix does not alter it.")] }
      ] } },
      quiz: [
        Q("What is a prefix?", "Letters added at the start of a word that change its meaning", [["Letters added at the end of a word", "position-swap"], ["A word with no meaning", "word-pick"]], "A prefix is a group of letters at the start of a word that changes its meaning.", "OAK-PREFIX-NOT"),
        Q("What does unhappy mean?", "Not happy", [["Happy again", "meaning-swap"], ["Happy wrongly", "meaning-swap"]], "Un- usually means not.", "OAK-PREFIX-NOT"),
        Q("What does dislike mean?", "Not like", [["Like again", "meaning-swap"], ["Like wrongly", "meaning-swap"]], "Dis- usually means not.", "OAK-PREFIX-NOT"),
        Q("What does misbehave mean?", "Behave wrongly", [["Not behave", "meaning-swap"], ["Behave again", "meaning-swap"]], "Mis- usually means wrongly.", "OAK-PREFIX-NOT"),
        Q("What happens to the root word when we add a prefix?", "Its spelling does not change", [["Its first letter is dropped", "spelling-change"], ["It turns into a different word", "spelling-change"]], "Adding a prefix does not alter the spelling of the root word.", "OAK-PREFIX-NOT2")
      ]
    },
    {
      n: 2, think: "apply", skill: "build-a-word",
      lesson: [
        { say: "Now build words from parts. You pick the prefix and the root. Un plus kind makes unkind.", svg: wordSVG("un", "kind", "Prefix plus root", "un + kind = unkind") },
        { say: "Dis plus agree makes disagree. Mis plus place makes misplace. The root stays whole each time.", svg: wordSVG("mis", "place", "Prefix plus root", "mis + place = misplace"),
          predict: P("What does misplace mean?", ["Put in the wrong place", "Not a place", "Place again"], 0, "Mis- usually means wrongly, so it means place wrongly.") },
        { say: "Check your word. Does it make sense, and is the root unchanged?", svg: wordSVG("dis", "agree", "Check your word", "dis + agree = disagree") }
      ],
      do: { engine: "build", cfg: { title: "Build the word", join: "", hint: "Prefix first, then the root word.", rounds: [
        { prompt: "Build a word that means not kind.", tiles: ["kind", "un", "dis"], answers: [["un", "kind"]] },
        { prompt: "Build a word that means not like.", tiles: ["like", "mis", "dis"], answers: [["dis", "like"]] },
        { prompt: "Build a word that means behave wrongly.", tiles: ["un", "behave", "mis"], answers: [["mis", "behave"]] }
      ] } },
      quiz: [
        Q("Which word means not kind?", "Unkind", [["Rekind", "meaning-swap"], ["Miskind", "meaning-swap"]], "Un- means not and kind stays whole.", "OAK-PREFIX-NOT"),
        Q("Which word means to place something wrongly?", "Misplace", [["Unplace", "meaning-swap"], ["Replace", "meaning-swap"]], "Mis- usually means wrongly.", "OAK-PREFIX-NOT"),
        Q("Which word means not agree?", "Disagree", [["Misagree", "meaning-swap"], ["Reagree", "meaning-swap"]], "Dis- usually means not.", "OAK-PREFIX-NOT"),
        Q("What is the root word in unkind?", "kind", [["un", "word-pick"], ["unkind", "word-pick"]], "The root is the word left when you remove the prefix.", "OAK-PREFIX-NOT"),
        Q("What does the prefix un usually mean?", "Not", [["Wrongly", "meaning-swap"], ["Again", "meaning-swap"]], "Un- usually means not.", "OAK-PREFIX-NOT", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "re-and-de",
      lesson: [
        { say: "There are more prefixes. The prefix re usually means again. Rewrite means write again.", svg: wordSVG("re", "write", "re means again", "re + write = rewrite"),
          predict: P("What does rewrite mean?", ["Write again", "Not write", "Write wrongly"], 0, "Re- can mean again.") },
        { say: "The prefix de can mean undo. Many prefixes can change the meaning in different ways.", svg: wordSVG("de", "code", "de can mean undo"),
          predict: P("What can the prefix de mean?", ["Undo", "Again", "Wrongly"], 0, "De- can mean undo.") },
        { say: "So to find the meaning, look at the prefix, then the root.", svg: wordSVG("re", "build", "Prefix, then root", "re + build = rebuild") }
      ],
      do: { engine: "predict", cfg: { title: "Predict the meaning", beats: [
        { say: "Here is the word retell.", svg: wordSVG("re", "tell", "retell"), reveal: wordSVG("re", "tell", "retell", "tell again"), predict: P("What does retell mean?", ["Tell again", "Not tell", "Tell wrongly"], 0, "Re- can mean again.") },
        { say: "Here is the word misspell.", svg: wordSVG("mis", "spell", "misspell"), reveal: wordSVG("mis", "spell", "misspell", "spell wrongly"), predict: P("What does misspell mean?", ["Spell wrongly", "Spell again", "Not spell"], 0, "Mis- usually means wrongly.") },
        { say: "Here is the word unlock.", svg: wordSVG("un", "lock", "unlock"), reveal: wordSVG("un", "lock", "unlock", "not locked"), predict: P("What does the prefix un do here?", ["Means not or undo", "Means again", "Means wrongly"], 0, "Un- usually means not.") }
      ] } },
      quiz: [
        Q("What does the prefix re usually mean?", "Again", [["Not", "meaning-swap"], ["Wrongly", "meaning-swap"]], "Re- can mean again.", "OAK-PREFIX-RE"),
        Q("What does rewrite mean?", "Write again", [["Not write", "meaning-swap"], ["Write wrongly", "meaning-swap"]], "Re- means again.", "OAK-PREFIX-RE"),
        Q("What can the prefix de mean?", "Undo", [["Again", "meaning-swap"], ["Wrongly", "meaning-swap"]], "De- can mean undo.", "OAK-PREFIX-RE"),
        Q("What does misspell mean?", "Spell wrongly", [["Spell again", "meaning-swap"], ["Not spell", "meaning-swap"]], "Mis- usually means wrongly.", "OAK-PREFIX-NOT"),
        Q("Which prefixes usually mean not?", "un, dis and non", [["re, de and mis", "meaning-swap"], ["mis and re", "meaning-swap"]], "Un-, non- and dis- usually mean not.", "OAK-PREFIX-NOT", true)
      ]
    },
    {
      n: 4, think: "diagnose", skill: "spot-the-error",
      lesson: [
        { say: "Check these claims. Someone says unhappy means happy again. Is that right?", svg: wordSVG("un", "happy", "Check the claim"),
          predict: P("What does unhappy mean?", ["Not happy", "Happy again", "Happy wrongly"], 0, "Un- usually means not.") },
        { say: "Someone spells it dissappear. Remember, adding a prefix does not alter the root. Dis plus appear is disappear.", svg: wordSVG("dis", "appear", "Spell it carefully", "dis + appear = disappear"),
          predict: P("Which spelling keeps the root word whole?", ["disappear", "dissappear", "dissapear"], 0, "Adding a prefix does not alter the spelling of the root word.") },
        { say: "Always split the word into prefix and root, and check both.", svg: wordSVG("mis", "behave", "Split it, then check") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Mia says: Unhappy means happy again.", "Is Mia right?", "No. It means not happy", [["Yes. Un means again", "meaning-swap"], ["Yes. Un means wrongly", "meaning-swap"]], "Un- usually means not.", "OAK-PREFIX-NOT"),
        CL("Sam says: Dis and appear make dissappear.", "Is Sam right?", "No. It is disappear", [["Yes. It has two s letters in the middle", "spelling-change"], ["Yes. It drops the first a", "spelling-change"]], "Adding a prefix does not alter the spelling of the root word.", "OAK-PREFIX-NOT2"),
        CL("Zara says: Rewrite means write again.", "Is Zara right?", "Yes. Re means again", [["No. Re means not", "meaning-swap"], ["No. Re means wrongly", "meaning-swap"]], "Re- can mean again.", "OAK-PREFIX-RE")
      ] } },
      quiz: [
        Q("Which word is spelled correctly?", "disappear", [["dissappear", "spelling-change"], ["dissapear", "spelling-change"]], "Dis plus appear keeps the root word whole.", "OAK-PREFIX-NOT2"),
        Q("What is wrong with the claim: Misbehave means behave again?", "Mis means wrongly, not again", [["Nothing is wrong", "overclaim"], ["Behave is not a word", "word-pick"]], "Mis- usually means wrongly.", "OAK-PREFIX-NOT"),
        Q("What does a prefix change?", "The meaning of the word", [["The ending of the word", "position-swap"], ["The root's spelling", "spelling-change"]], "A prefix changes the meaning of the word.", "OAK-PREFIX-NOT"),
        Q("Which is the root word in disagree?", "agree", [["dis", "word-pick"], ["disagree", "word-pick"]], "Take away the prefix dis to find it.", "OAK-PREFIX-NOT"),
        Q("What does the prefix mis usually mean?", "Wrongly", [["Not", "meaning-swap"], ["Again", "meaning-swap"]], "Mis- usually means wrongly.", "OAK-PREFIX-NOT", true)
      ]
    },
    {
      n: 5, think: "create", skill: "choose-the-prefix",
      lesson: [
        { say: "Now you choose the prefix yourself. Think about the meaning you want. Not means un or dis. Wrongly means mis. Again means re.", svg: sentenceSVG([{ t: "not", k: "adv" }, { t: "wrongly", k: "adv" }, { t: "again", k: "adv" }], "Pick by meaning") },
        { say: "Some prefixes could fit, so check whether the word is real. Unfair is a word. Disfair is not. Say it, then check.", svg: wordSVG("un", "fair", "Is it a real word?", "un + fair = unfair") },
        { say: "Here is the rule to remember. Pick the meaning, add the prefix, and keep the root the same.", svg: wordSVG("re", "write", "Meaning, prefix, root") }
      ],
      do: { engine: "build", cfg: { title: "Choose and build", join: "", hint: "Match the meaning to the prefix.", rounds: [
        { prompt: "Build a word that means not fair.", tiles: ["fair", "un", "re"], answers: [["un", "fair"]] },
        { prompt: "Build a word that means write again.", tiles: ["write", "mis", "re"], answers: [["re", "write"]] },
        { prompt: "Build a word that means not sense.", tiles: ["sense", "non", "re"], answers: [["non", "sense"]] },
        { prompt: "Build a word that means not appear.", tiles: ["appear", "dis", "mis"], answers: [["dis", "appear"]] }
      ] } },
      quiz: [
        Q("Which word means not fair?", "Unfair", [["Refair", "meaning-swap"], ["Misfair", "meaning-swap"]], "Un- usually means not.", "OAK-PREFIX-NOT"),
        Q("Which word means write again?", "Rewrite", [["Unwrite", "meaning-swap"], ["Miswrite", "meaning-swap"]], "Re- means again.", "OAK-PREFIX-RE"),
        Q("Which word means not appear?", "Disappear", [["Reappear", "meaning-swap"], ["Misappear", "meaning-swap"]], "Dis- usually means not.", "OAK-PREFIX-NOT2"),
        Q("Which word means behave wrongly?", "Misbehave", [["Unbehave", "meaning-swap"], ["Rebehave", "meaning-swap"]], "Mis- usually means wrongly.", "OAK-PREFIX-NOT", true),
        Q("What does a prefix do to a root word?", "Changes its meaning", [["Changes how it is spelled", "spelling-change"], ["Deletes it", "word-pick"]], "A prefix changes the meaning and does not alter the root spelling.", "OAK-PREFIX-NOT2", true)
      ]
    }
  ]
});
