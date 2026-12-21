// English grammar, Year 4: fronted adverbials and the comma after them. Status draft.

function sentenceSVG(parts, cap, line2) {
  function row(ps, y) {
    let total = 0;
    const ws = ps.map(function (p) { const w = Math.max(18, p.t.length * 10 + 14); total += w + 6; return w; });
    const k = Math.min(1, 372 / (total - 6));
    let x = (400 - (total - 6)) / 2, o = '<g transform="translate(200,' + (y + 17) + ") scale(" + k.toFixed(3) + ") translate(-200," + -(y + 17) + ')">';
    ps.forEach(function (p, i) {
      const fill = p.k === "adv" ? "#ecd9f2" : p.k === "comma" ? "#f0b429" : "#fbfbf4";
      o += '<rect x="' + x + '" y="' + y + '" width="' + ws[i] + '" height="34" rx="6" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<text class="svgt" x="' + (x + ws[i] / 2) + '" y="' + (y + 23) + '" text-anchor="middle" style="font-size:16px">' + esc(p.t) + "</text>";
      x += ws[i] + 6;
    });
    return o + "</g>";
  }
  let o = svgOpen(cap, "#f6f0f8") + row(parts, line2 ? 60 : 86);
  if (line2) o += row(line2, 124);
  return o + svgTitle(cap);
}
const FA_MOVE = sentenceSVG([{ t: "The" }, { t: "door" }, { t: "suddenly", k: "adv" }, { t: "opened" }, { t: "." }], "Before", [{ t: "Suddenly", k: "adv" }, { t: "," , k: "comma" }, { t: "the" }, { t: "door" }, { t: "opened" }, { t: "." }]);

defTopic({
  id: "eng4-fronted",
  subject: "english",
  year: 4,
  strand: "Grammar",
  title: "Fronted adverbials",
  status: "draft",
  sources: [
    { id: "NC-APP2", text: "National Curriculum in England, English Appendix 2 (Year 4): use of commas after fronted adverbials; terminology for pupils includes determiner, pronoun, possessive pronoun and adverbial (copy of the Year 4 appendix, checked 21 Dec 2026).", url: "https://stadrians.herts.sch.uk/wp-content/uploads/2020/06/NC-Appendix-2-Vocabulary-grammar-and-punctuation-Year-4-1.pdf" },
    { id: "OXFORD-OWL", text: "Oxford Owl, Grammar and punctuation in Year 4: fronted means the adverbial, the word or phrase doing the describing, is moved to the front of the sentence and followed by a comma; for example Suddenly, the door opened, instead of The door suddenly opened (checked 21 Dec 2026).", url: "https://home.oxfordowl.co.uk/?p=5154" },
    { id: "FROME-FA", text: "Frome Valley school grammar sheet: fronted adverbials often tell when, where or how something happens, for example Yesterday, In the distance, Anxiously, In a flash (a school document, secondary source, needs a second reviewer; checked 21 Dec 2026).", url: "https://fromevalley.eschools.co.uk/storage/secure_download/NHg1TmJMQjJDU3ZoMFFWT0NsRFZSUT09", unverified: true }
  ],
  levels: [
    {
      n: 1, think: "recognise", skill: "spot-the-fronted-adverbial",
      lesson: [
        { say: "Read this sentence. The door suddenly opened. The word suddenly describes how the door opened. A word or phrase that describes the action is called an adverbial.", svg: sentenceSVG([{ t: "The" }, { t: "door" }, { t: "suddenly", k: "adv" }, { t: "opened" }, { t: "." }], "An adverbial describes the action") },
        { say: "Now move it to the front. Suddenly, the door opened. When the adverbial is moved to the front of the sentence, we call it a fronted adverbial.", svg: FA_MOVE,
          predict: P("Where is the adverbial in the second sentence?", ["At the front", "In the middle", "At the end"], 0, "A fronted adverbial is moved to the front of the sentence.") },
        { say: "Look at the little gold box. A fronted adverbial is followed by a comma.", svg: FA_MOVE,
          predict: P("What comes straight after a fronted adverbial?", ["A comma", "A full stop", "A question mark"], 0, "A fronted adverbial is followed by a comma.") },
        { say: "Fronted adverbials can be longer than one word. In the distance, a bell rang. Yesterday, we went to the park. Each one is followed by a comma.", svg: sentenceSVG([{ t: "In", k: "adv" }, { t: "the", k: "adv" }, { t: "distance", k: "adv" }, { t: ",", k: "comma" }, { t: "a" }, { t: "bell" }, { t: "rang" }, { t: "." }], "A longer fronted adverbial") }
      ],
      do: { engine: "explain", cfg: { title: "What goes where?", hint: "Think: moved to the front, then a comma.", cases: [
        { story: "Look at this sentence. Suddenly, the door opened.", slots: [
          SL("The word Suddenly is a...", "fronted adverbial", [["fronted verb", "term-swap"], ["fronted noun", "term-swap"]], "It describes the action and sits at the front."),
          SL("It describes how the door...", "opened", [["the", "word-pick"], ["door", "word-pick"]], "Which word is the action?"),
          SL("After it comes a...", "comma", [["full stop", "punct-swap"], ["question mark", "punct-swap"]], "Look at the gold box."),
          SL("Moved to the end it would read...", "The door opened suddenly.", [["Suddenly the door opened.", "no-comma"], ["Opened the door suddenly.", "word-order"]], "Take the adverbial out of the front.")] },
        { story: "Look at this sentence. In the distance, a bell rang.", slots: [
          SL("The fronted adverbial is...", "In the distance", [["a bell", "word-pick"], ["a bell rang", "word-pick"]], "It is at the front, before the comma."),
          SL("It is followed by a...", "comma", [["full stop", "punct-swap"], ["colon", "punct-swap"]], "Always the same mark."),
          SL("Fronted means it has been moved to the...", "front of the sentence", [["end of the sentence", "term-swap"], ["middle of the sentence", "term-swap"]], "Think about the word fronted."),
          SL("An adverbial can be...", "one word or several", [["only one word", "overclaim"], ["only a full sentence", "overclaim"]], "Compare Suddenly with In the distance.")] }
      ] } },
      quiz: [
        Q("What is a fronted adverbial?", "A word or phrase that describes the action, moved to the front", [["A word at the end of a sentence", "term-swap"], ["A full stop after the first word", "term-swap"]], "The adverbial is moved to the front of the sentence.", "OXFORD-OWL"),
        Q("Which sentence has a fronted adverbial?", "Suddenly, the door opened.", [["The door opened.", "word-pick"], ["The door suddenly opened.", "word-order"]], "Suddenly is at the front and followed by a comma.", "OXFORD-OWL"),
        Q("What comes after a fronted adverbial?", "A comma", [["A full stop", "punct-swap"], ["A question mark", "punct-swap"]], "The appendix lists the comma after fronted adverbials.", "NC-APP2"),
        Q("Which is the fronted adverbial? In the distance, a bell rang.", "In the distance", [["a bell", "word-pick"], ["a bell rang", "word-pick"]], "It is at the front, before the comma.", "OXFORD-OWL"),
        Q("Can a fronted adverbial be more than one word?", "Yes. In a flash is one", [["No. It is always one word", "overclaim"], ["No. It is always a name", "overclaim"]], "Examples include In the distance and In a flash.", "FROME-FA")
      ]
    },
    {
      n: 2, think: "apply", skill: "build-with-comma",
      lesson: [
        { say: "Now you build sentences. Start with the fronted adverbial. Then add a comma. Then add the rest.", svg: FA_MOVE },
        { say: "Say Yesterday, we went to the park. Yesterday comes first. The comma goes straight after it.", svg: sentenceSVG([{ t: "Yesterday", k: "adv" }, { t: ",", k: "comma" }, { t: "we" }, { t: "went" }, { t: "to" }, { t: "the" }, { t: "park" }, { t: "." }], "Adverbial, comma, then the rest"),
          predict: P("Where does the comma go?", ["Straight after Yesterday", "Before Yesterday", "At the very end"], 0, "The comma comes straight after the fronted adverbial.") },
        { say: "Some fronted adverbials tell us when. Others tell us where. Some tell us how. Anxiously, she waited. Each is followed by a comma.", svg: sentenceSVG([{ t: "Anxiously", k: "adv" }, { t: ",", k: "comma" }, { t: "she" }, { t: "waited" }, { t: "." }], "How, when or where") }
      ],
      do: { engine: "build", cfg: { title: "Build the sentence", hint: "Start with the adverbial. Then the comma. Then the rest.", rounds: [
        { prompt: "Build: Yesterday, we went to the park.", tiles: ["we", "went", "to", "the", "park", ",", "Yesterday", "."], answers: [["Yesterday", ",", "we", "went", "to", "the", "park", "."]] },
        { prompt: "Build: Suddenly, the door opened.", tiles: ["the", "door", "opened", ",", "Suddenly", "."], answers: [["Suddenly", ",", "the", "door", "opened", "."]] },
        { prompt: "Build: In the distance, a bell rang.", tiles: ["a", "bell", "rang", ",", "In", "the", "distance", "."], answers: [["In", "the", "distance", ",", "a", "bell", "rang", "."]] }
      ] } },
      quiz: [
        Q("Which sentence is punctuated correctly?", "Yesterday, we went to the park.", [["Yesterday we went, to the park.", "comma-place"], ["Yesterday we went to the park,", "comma-place"]], "The comma goes straight after the fronted adverbial.", "NC-APP2"),
        Q("Which sentence starts with a fronted adverbial?", "Anxiously, she waited.", [["She waited anxiously.", "word-order"], ["She waited.", "word-pick"]], "Anxiously is at the front, followed by a comma.", "OXFORD-OWL"),
        Q("Which fronted adverbial tells us how?", "Anxiously", [["Yesterday", "type-swap"], ["In the distance", "type-swap"]], "Anxiously describes how she waited.", "FROME-FA"),
        Q("Which fronted adverbial tells us when?", "Yesterday", [["Anxiously", "type-swap"], ["In the distance", "type-swap"]], "Yesterday tells us when.", "FROME-FA"),
        Q("What comes after a fronted adverbial?", "A comma", [["A full stop", "punct-swap"], ["A question mark", "punct-swap"]], "A comma follows a fronted adverbial.", "NC-APP2", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "when-where-how",
      lesson: [
        { say: "Fronted adverbials do different jobs. Some say when. Yesterday. Some say where. In the distance. Some say how. Anxiously.", svg: sentenceSVG([{ t: "When?", k: "adv" }, { t: "Where?", k: "adv" }, { t: "How?", k: "adv" }], "Three jobs") },
        { say: "Over the mountain, an eagle soared. Which job is Over the mountain doing?", svg: sentenceSVG([{ t: "Over", k: "adv" }, { t: "the", k: "adv" }, { t: "mountain", k: "adv" }, { t: ",", k: "comma" }, { t: "an" }, { t: "eagle" }, { t: "soared" }, { t: "." }], "A place"),
          predict: P("What does Over the mountain tell us?", ["Where", "When", "How"], 0, "It tells us where the eagle soared.") },
        { say: "On Monday, we visited a castle. Which job is On Monday doing?", svg: sentenceSVG([{ t: "On", k: "adv" }, { t: "Monday", k: "adv" }, { t: ",", k: "comma" }, { t: "we" }, { t: "visited" }, { t: "a" }, { t: "castle" }, { t: "." }], "A time"),
          predict: P("What does On Monday tell us?", ["When", "Where", "How"], 0, "It tells us when we visited.") }
      ],
      do: { engine: "predict", cfg: { title: "What is its job?", beats: [
        { say: "In a flash, the lights went out.", svg: sentenceSVG([{ t: "In", k: "adv" }, { t: "a", k: "adv" }, { t: "flash", k: "adv" }, { t: ",", k: "comma" }, { t: "the" }, { t: "lights" }, { t: "went" }, { t: "out" }], "In a flash"), reveal: sentenceSVG([{ t: "How fast?", k: "adv" }, { t: "In a flash", k: "adv" }], "It tells us how"), predict: P("What does In a flash tell us?", ["How", "Where", "Who"], 0, "It describes how quickly the lights went out.") },
        { say: "On the shore, the children built a castle.", svg: sentenceSVG([{ t: "On", k: "adv" }, { t: "the", k: "adv" }, { t: "shore", k: "adv" }, { t: ",", k: "comma" }, { t: "the" }, { t: "children" }], "On the shore"), reveal: sentenceSVG([{ t: "Where?", k: "adv" }, { t: "On the shore", k: "adv" }], "It tells us where"), predict: P("What does On the shore tell us?", ["Where", "When", "How"], 0, "It tells us where the children built it.") },
        { say: "Today, we are learning about Sumer.", svg: sentenceSVG([{ t: "Today", k: "adv" }, { t: ",", k: "comma" }, { t: "we" }, { t: "are" }, { t: "learning" }], "Today"), reveal: sentenceSVG([{ t: "When?", k: "adv" }, { t: "Today", k: "adv" }], "It tells us when"), predict: P("What does Today tell us?", ["When", "Where", "How"], 0, "Today tells us when.") }
      ] } },
      quiz: [
        Q("What does In the distance tell us?", "Where", [["When", "type-swap"], ["How", "type-swap"]], "It describes a place.", "FROME-FA"),
        Q("What does Suddenly tell us?", "How", [["Where", "type-swap"], ["Who", "type-swap"]], "Suddenly describes how the door opened.", "OXFORD-OWL"),
        Q("What does Yesterday tell us?", "When", [["Where", "type-swap"], ["How", "type-swap"]], "Yesterday tells us when.", "FROME-FA"),
        Q("Which sentence about the castle is punctuated correctly?", "On Monday, we visited a castle.", [["On Monday we visited, a castle.", "comma-place"], ["On, Monday we visited a castle.", "comma-place"]], "The comma goes after the whole fronted adverbial.", "NC-APP2"),
        Q("Which is a fronted adverbial?", "In a flash", [["a flash", "word-pick"], ["flash lights", "word-pick"]], "In a flash is at the front before the comma.", "FROME-FA", true)
      ]
    },
    {
      n: 4, think: "diagnose", skill: "fix-the-comma",
      lesson: [
        { say: "Now check other people's sentences. Here is a mistake. Suddenly the door opened. The comma is missing.", svg: sentenceSVG([{ t: "Suddenly", k: "adv" }, { t: "the" }, { t: "door" }, { t: "opened" }, { t: "." }], "A comma is missing"),
          predict: P("What is wrong?", ["The comma is missing after Suddenly", "There is too much punctuation", "Nothing"], 0, "A fronted adverbial must be followed by a comma.") },
        { say: "Here is another mistake. In the distance a, bell rang. The comma is in the wrong place.", svg: sentenceSVG([{ t: "In", k: "adv" }, { t: "the", k: "adv" }, { t: "distance", k: "adv" }, { t: "a" }, { t: ",", k: "comma" }, { t: "bell" }, { t: "rang" }], "A comma in the wrong place"),
          predict: P("Where should the comma be?", ["After distance", "After a", "After bell"], 0, "The comma goes straight after the whole fronted adverbial.") },
        { say: "Here is a correct one. In the distance, a bell rang. The comma sits straight after the whole fronted adverbial. Check the same two things every time: is it at the front, and is there a comma?", svg: sentenceSVG([{ t: "In the distance", k: "adv" }, { t: ",", k: "comma" }, { t: "a" }, { t: "bell" }, { t: "rang" }, { t: "." }], "Correct") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Priya says: Suddenly the door opened is correct.", "Is Priya right?", "No. It needs a comma after Suddenly", [["Yes. It is perfect", "overclaim"], ["Yes. Commas are never needed", "overclaim"]], "A fronted adverbial is followed by a comma.", "NC-APP2"),
        CL("Tom says: The comma goes at the end of Yesterday we went to the park.", "Is Tom right?", "No. It goes after Yesterday", [["Yes. At the end", "comma-place"], ["Yes. After went", "comma-place"]], "The comma goes straight after the fronted adverbial.", "OXFORD-OWL"),
        CL("Lucy says: In a flash is a fronted adverbial in In a flash, it vanished.", "Is Lucy right?", "Yes. It is at the front followed by a comma", [["No. It is a verb", "term-swap"], ["No. It is a name", "term-swap"]], "In a flash is moved to the front.", "FROME-FA")
      ] } },
      quiz: [
        Q("What is wrong with: Yesterday we went to the park.", "A comma is missing after Yesterday", [["A full stop is missing", "punct-swap"], ["Nothing is wrong", "overclaim"]], "A comma follows a fronted adverbial.", "NC-APP2"),
        Q("Where should the comma go in: In the distance a bell rang.", "After distance", [["After bell", "comma-place"], ["After a", "comma-place"]], "It goes after the whole fronted adverbial.", "OXFORD-OWL"),
        Q("Which sentence is correct?", "Anxiously, she waited.", [["Anxiously she, waited.", "comma-place"], ["Anxiously she waited,", "comma-place"]], "The comma follows the fronted adverbial.", "NC-APP2"),
        Q("Which sentence has no fronted adverbial?", "The door opened.", [["Suddenly, the door opened.", "word-order"], ["In a flash, it vanished.", "word-order"]], "There is no adverbial at the front.", "OXFORD-OWL"),
        Q("What does a fronted adverbial describe?", "The action in the rest of the sentence", [["A name", "term-swap"], ["The punctuation", "term-swap"]], "It describes when, where or how.", "OXFORD-OWL", true)
      ]
    },
    {
      n: 5, think: "create", skill: "combine-and-choose",
      lesson: [
        { say: "Now you make choices. The same sentence can start in different ways. Quietly, she opened the box. Yesterday, she opened the box. Each has a comma.", svg: sentenceSVG([{ t: "Quietly", k: "adv" }, { t: ",", k: "comma" }, { t: "she" }, { t: "opened" }, { t: "the" }, { t: "box" }], "Choose your adverbial", [{ t: "Yesterday", k: "adv" }, { t: ",", k: "comma" }, { t: "she" }, { t: "opened" }, { t: "the" }, { t: "box" }]) },
        { say: "You can also join two ideas. In the garden, a robin sang. Early in the morning, it flew away. Both start with a fronted adverbial.", svg: sentenceSVG([{ t: "In the garden", k: "adv" }, { t: ",", k: "comma" }, { t: "a" }, { t: "robin" }, { t: "sang" }], "Two sentences", [{ t: "Early in the morning", k: "adv" }, { t: ",", k: "comma" }, { t: "it" }, { t: "flew" }]) },
        { say: "Before you build, remember the rule. Put the adverbial at the front. Follow it with a comma. Then write the rest of the sentence.", svg: FA_MOVE }
      ],
      do: { engine: "build", cfg: { title: "Make your own", hint: "Adverbial first, then a comma.", rounds: [
        { prompt: "Build a sentence about the box. Start with Quietly.", tiles: ["she", "opened", "the", "box", ",", "Quietly", "."], answers: [["Quietly", ",", "she", "opened", "the", "box", "."]] },
        { prompt: "Build a sentence. Use an adverbial about when.", tiles: ["it", "flew", "away", ",", "Early", "in", "the", "morning", "."], answers: [["Early", "in", "the", "morning", ",", "it", "flew", "away", "."]] },
        { prompt: "Build a sentence about where.", tiles: ["a", "robin", "sang", ",", "In", "the", "garden", "."], answers: [["In", "the", "garden", ",", "a", "robin", "sang", "."]] }
      ] } },
      quiz: [
        Q("Which sentence uses a fronted adverbial correctly?", "Early in the morning, it flew away.", [["Early in the morning it flew away.", "no-comma"], ["Early in, the morning it flew away.", "comma-place"]], "The comma follows the whole fronted adverbial.", "NC-APP2"),
        Q("Which adverbial tells us where?", "In the garden", [["Yesterday", "type-swap"], ["Quietly", "type-swap"]], "It describes a place.", "FROME-FA"),
        Q("Which adverbial tells us when?", "Early in the morning", [["In the garden", "type-swap"], ["Quietly", "type-swap"]], "It describes a time.", "FROME-FA"),
        Q("Which adverbial tells us how?", "Quietly", [["Yesterday", "type-swap"], ["In the garden", "type-swap"]], "It describes how she opened the box.", "FROME-FA"),
        Q("What is a fronted adverbial followed by?", "A comma", [["A full stop", "punct-swap"], ["A question mark", "punct-swap"]], "The appendix lists a comma after a fronted adverbial.", "NC-APP2", true),
        Q("What does fronted mean?", "Moved to the front of the sentence", [["Moved to the end", "term-swap"], ["Removed from the sentence", "term-swap"]], "Fronted means at the front.", "OXFORD-OWL", true)
      ]
    }
  ]
});
