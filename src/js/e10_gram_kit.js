// Grammar topic generator (Year 5). Prefix e. Builds a 12-level topic from one data spec.
// spec: id, title, term, termShort, defn, wdef[2], rule, ruleShort, ruleFact, wterm[2], yes: 10 x [markup, part, decoy1, decoy2],
//   no: 8 plain sentences, builds: 6 x [prompt, sentence, decoys], fixes: 4 x [right, wrong1, wrong2],
//   claims: 3 x [story, question, right, wrong1|tag, wrong2|tag, why], ex, SRC
function EGRAM(s) {
  const S = "NC-APP2";
  const Y = s.yes.map(function (a) { return { m: a[0], p: a[1], d: [a[2], a[3]], q: a[4], t: a[0].replace(/[\[\]]/g, "") }; });
  const QW = s.qw || "Which words are the";
  const PRE = ["", "", "Apply it. ", "Predict, then check. ", "A pupil is checking. ", "Classify it. ", "Compare it. ", "Explain it. ", "Improve it. ", "Judge it. ", "In a new sentence. ", "Justify it. ", "Create with it. "];
  function qt(n, y) { return PRE[n] + (y.q ? y.q : QW + " " + s.term + " in this sentence? " + y.t); }
  function why(y) { return "The answer is: " + y.p + ". " + s.ruleShort + "."; }
  function fq(n, y, spiral) { return [qt(n, y), y.p, y.d[0] + "|wp", y.d[1] + "|wp", why(y), S, spiral]; }
  function defQ() { return ["What is a " + s.term + "?", s.defn, s.wdef[0] + "|ts", s.wdef[1] + "|ts", s.rule, S]; }
  function quiz(n, ix) {
    const list = ix.map(function (i) { return fq(n, Y[i]); });
    if (n === 1) list.push(defQ());
    else list.push(fq(1, Y[(n - 2) % 4], true));
    return EQ(list);
  }
  function fixQ(stem, tail) {
    const list = s.fixes.map(function (f) { return [stem + " It begins: " + f[0].split(" ").slice(0, 4).join(" ") + " ...", f[0], f[1] + "|wp", f[2] + "|wp", s.ruleShort + ".", S]; });
    list.push(fq(1, Y[tail % 4], true));
    return EQ(list);
  }
  function bt(say, m, cap, o) { return EB(say, m, cap, o); }
  function opts(y) { return [y.p, y.d[0], y.d[1]]; }
  function pq(y) { return [y.q ? y.q : QW + " " + s.term + "?", opts(y), 0, "The answer is: " + y.p + "."]; }
  function sortItems(from, nfrom) {
    const items = [];
    for (let i = 0; i < 4; i++) items.push([Y[from + i].t, 0]);
    for (let i = 0; i < 4; i++) items.push([s.no[nfrom + i], 1]);
    return items;
  }
  function build(ix) { return EBD("Build the sentence", "Put the words in order to make the sentence.", ix.map(function (i) { return s.builds[i]; }), undefined); }
  function predict(ix, title) {
    return EPR(title, ix.map(function (i) {
      const y = Y[i]; return ["Read the sentence. " + (y.q ? y.q : QW + " " + s.term + "?"), y.t, "Predict", y.m, "The " + s.term, pq(y)];
    }));
  }
  function explain(ix, title) {
    return EEX(title, "Answer each step about the sentence.", ix.map(function (i) {
      const y = Y[i];
      return [y.t, [
        [y.q ? y.q : QW + " " + s.term + "?", y.p, y.d[0] + "|wp", y.d[1] + "|wp", "Look for the words that do the job of a " + s.term + "."],
        ["What are those words called?", "a " + s.term, s.wterm[0] + "|ts", s.wterm[1] + "|ts", "They are a " + s.term + "."],
        ["What does it do?", s.defn, s.wdef[0] + "|ts", s.wdef[1] + "|ts", s.rule],
        ["To check the sentence...", "use the rule and look again", "guess from the sound alone|oc", "count the words only|oc", "Use the rule: " + s.ruleShort + "."]
      ]];
    }));
  }
  function lesson(n) {
    const a = Y[0], b = Y[1], c = Y[2], d = Y[3];
    const L = {
      1: [
        bt("Today's idea. " + s.rule, a.m, "The " + s.term, { fact: s.ruleFact }),
        bt("Here is another. The " + s.term + " is highlighted.", b.m, "Spot the " + s.term, { p: pq(b) }),
        bt("And one more. Look for the same job.", c.m, "Same job")
      ],
      2: [
        bt("Use it. Build a sentence that has a " + s.term + ".", a.m, "Build with it"),
        bt("Check it. " + s.ruleShort + ".", b.m, "Check the job", { p: pq(b) }),
        bt("Another sentence, built the same way.", d.m, "Built the same way")
      ],
      3: [
        bt("Predict first. Which words will be the " + s.term + "?", a.t, "Predict", { p: pq(a) }),
        bt("Now check it. The highlighted words are the " + s.term + ".", a.m, "Check it"),
        bt("Try again with a new sentence.", b.t, "Predict again", { p: pq(b) })
      ],
      4: [
        bt("Diagnose it. Find the words that are the " + s.term + ".", c.t, "Diagnose", { p: pq(c) }),
        bt("They are highlighted here. " + s.ruleShort + ".", c.m, "Found it"),
        bt("Explain how you know.", d.m, "How do you know?")
      ],
      5: [
        bt("Classify sentences. Some have a " + s.term + ". Some do not.", a.m, "Has one?"),
        bt("This one does not. Compare it with the one that does.", s.no[0], "No " + s.term),
        bt("Check each sentence before you place it. " + s.ruleShort + ".", b.m, "Check, then sort")
      ],
      6: [
        bt("Compare two sentences. Only one has a " + s.term + ".", a.m, "Compare", { m2: s.no[0] }),
        bt("Now compare again.", b.m, "Compare again", { m2: s.no[1] }),
        bt("The rule decides. " + s.ruleShort + ".", c.m, "The deciding rule")
      ],
      7: [
        bt("Explain it. Why are these words a " + s.term + "?", a.m, "Why?"),
        bt("Because: " + s.rule, b.m, "The reason"),
        bt("The same reason works here.", c.m, "Same reason", { p: pq(c) })
      ],
      8: [
        bt("Improve the sentence. Here is a sentence with a mistake. " + s.fixes[0][1], s.fixes[0][1], "Find the mistake"),
        bt("Fix it. Here is the corrected sentence. " + s.fixes[0][0], s.fixes[0][0], "Fixed"),
        bt("Read it again, using the rule. " + s.ruleShort + ".", a.m, "Check with the rule")
      ],
      9: [
        bt("Judge a claim about this grammar.", a.m, "Check the claim"),
        bt("Use the rule, not a guess. " + s.ruleShort + ".", b.m, "Use the rule"),
        bt("A near-miss can look right. " + (s.ex || "Check each sentence."), s.no[0], "Check near-misses")
      ],
      10: [
        bt("Use the idea on a new sentence.", c.t, "A new sentence", { p: pq(c) }),
        bt("The highlighted words are the " + s.term + ".", c.m, "Applied"),
        bt("One more new sentence.", d.t, "Apply again", { p: pq(d) })
      ],
      11: [
        bt("A good writer can say why. Why is this a " + s.term + "?", a.m, "Say why"),
        bt("Say the rule: " + s.ruleShort + ".", b.m, "The rule in your words"),
        bt("Use the same reason here.", d.m, "Same reason", { p: pq(d) })
      ],
      12: [
        bt("Now write. Make a sentence with a " + s.term + ".", a.m, "Write it"),
        bt("Check your sentence. " + s.ruleShort + ".", b.m, "Check it"),
        bt("Read it aloud. Does the " + s.term + " do its job?", c.m, "Read it aloud")
      ]
    };
    return L[n];
  }
  const T = ["", "recognise", "apply", "predict", "diagnose", "classify", "compare", "explain", "improve", "evaluate", "transfer", "justify", "create"];
  const SK = ["", "spot-the-" + s.skill, "build-with-" + s.skill, "predict-the-" + s.skill, "find-the-" + s.skill, "sort-the-sentences", "compare-sentences", "explain-the-" + s.skill, "fix-the-sentence", "check-the-claim", "use-it-in-a-new-sentence", "say-why", "write-a-sentence"];
  const IX = [null, [0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3], [4, 5, 6, 7], [3, 4, 5, 6], [2, 3, 4, 5], [4, 5, 6, 7], [0, 1, 2, 3], [6, 7, 8, 9], [4, 5, 6, 7], [6, 7, 8, 9]];
  const D = [null,
    ESO("Does it have a " + s.term + "?", "Sort each sentence.", "Has a " + s.term, "No " + s.term, sortItems(0, 0)),
    build([0, 1, 2]),
    predict([0, 1, 2], "Predict the " + s.term),
    explain([0, 1], "Explain the sentence"),
    ESO("Sort the sentences", "Sort each sentence.", "Has a " + s.term, "No " + s.term, sortItems(4, 4)),
    predict([3, 4, 5], "Compare then find"),
    explain([2, 3], "Why is it a " + s.term + "?"),
    build([3, 4, 5]),
    ECL(s.claims.map(function (c) { return c.concat([S]); })),
    predict([7, 8, 9], "Find it in a new sentence"),
    explain([4, 5], "Justify the answer"),
    build([0, 2, 4])
  ];
  const levels = [];
  for (let n = 1; n <= 12; n++) {
    let q;
    if (n === 8) q = fixQ("Choose the sentence that is correct.", 0);
    else if (n === 12) q = fixQ("Which sentence is written correctly?", 1);
    else q = quiz(n, IX[n]);
    levels.push(EL(n, T[n], SK[n], lesson(n), D[n], q));
  }
  defTopic({ id: s.id, subject: "english", year: 5, strand: "Grammar", title: s.title, status: "complete", sources: s.SRC, levels: levels });
}
function ENC2SRC(desc) {
  return ESRC([["NC-APP2", "National Curriculum in England, English Appendix 2: Vocabulary, grammar and punctuation, Year 5 and the glossary: " + desc, "https://assets.publishing.service.gov.uk/media/5a7d913aed915d3fb959486f/English_Appendix_2_-_Vocabulary_grammar_and_punctuation.pdf"]]);
}
