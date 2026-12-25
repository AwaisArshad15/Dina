// Spelling topic generator. Prefix e. Builds a 12-level topic from one data spec.
// spec: id, title, pat, wp [wrong pattern 1, 2], rule, ruleShort, wr [wrong rule 1, 2], ruleFact, src, SRC,
//   words: 10 x [word, "wrong1|wrong2", "parts split by spaces", "clue"], decoys "tile tile",
//   others: 8 words that do not follow the rule (optional), ruleLabel, otherLabel,
//   claims: 3 x [story, question, right, wrong1|tag, wrong2|tag, why], fixes: 4 x [word, rightSentence, wrongSentence1, wrongSentence2]
function ESPELL(s) {
  const W = s.words.map(function (a) { return { w: a[0], x: a[1].split("|"), p: a[2], c: a[3] }; });
  const S = s.src;
  function wq(stem, d, spiral) { return [stem, d.w, d.x[0] + "|sw", d.x[1] + "|sw", d.w + " is spelt like this. " + s.ruleShort + ".", S, spiral]; }
  function opts(d) { return [d.w, d.x[0], d.x[1]]; }
  function pick(ix) { return ix.map(function (i) { return W[i]; }); }
  function stemL(n, d) {
    return [
      "",
      "Which is the correct spelling for: " + d.c + "?",
      "Joining " + d.p.split(" ").join(" + ") + " gives which spelling?",
      "Which spelling completes the clue: " + d.c + "?",
      "A pupil is checking the word for: " + d.c + ". Which spelling is right?",
      "Which spelling belongs in the group for: " + d.c + "?",
      "Compare the spellings. Which is right for: " + d.c + "?",
      "Which spelling can the rule explain for: " + d.c + "?",
      "Which is the corrected spelling for: " + d.c + "?",
      "Using the rule, which is the correct spelling for: " + d.c + "?",
      "Which new word is spelt correctly for: " + d.c + "?",
      "Which spelling can you justify for: " + d.c + "?",
      "Write the word for: " + d.c + ". Which spelling is right?"
    ][n];
  }
  function patQ() { return ["What is the key spelling pattern in this topic?", s.pat, s.wp[0] + "|rs", s.wp[1] + "|rs", "The key pattern is " + s.pat + ". " + s.ruleShort + ".", S]; }
  function quiz(n, ix) {
    const list = ix.map(function (i) { return wq(stemL(n, W[i]), W[i]); });
    if (n === 1) list.push(patQ());
    else list.push(wq(stemL(1, W[(n - 2) % 4]), W[(n - 2) % 4], true));
    return EQ(list);
  }
  function bt(say, m, cap, o) { return EB(say, m, cap, o); }
  const own = s.others, hasOthers = !!(own && own.length >= 8);
  const rl = s.ruleLabel || "Correct spelling", ol = s.otherLabel || "Misspelt";
  function sortItems(from) {
    const items = [];
    for (let i = 0; i < 4; i++) { items.push([s.good ? s.good[from + i] : W[from + i].w, 0]); }
    for (let i = 0; i < 4; i++) { items.push(hasOthers ? [own[from + i], 1] : [W[from + i].x[0], 1]); }
    return items;
  }
  function build(ix) {
    return EBD("Build the word", "Put the parts in order to spell the word.", ix.map(function (i) { const d = W[i]; return ["Build the word for: " + d.c + ".", d.p, s.decoys || "", []]; }), "");
  }
  function predict(ix, title) {
    return EPR(title, ix.map(function (i) {
      const d = W[i]; return ["Meaning: " + d.c + ". Which spelling fits?", d.c, "Meaning", "[" + d.w + "]", "Spelt " + d.w, ["Which spelling fits: " + d.c + "?", opts(d), 0, d.w + " follows the rule. " + s.ruleShort + "."]];
    }));
  }
  function explain(ix, title) {
    return EEX(title, "Answer each step about the word.", ix.map(function (i) {
      const d = W[i];
      return ["The word is " + d.w + ".", [
        ["Which spelling is correct?", d.w, d.x[0] + "|sw", d.x[1] + "|sw", "Check it against the clue: " + d.c + "."],
        ["The key pattern is...", s.pat, s.wp[0] + "|rs", s.wp[1] + "|rs", "Look at the pattern in the word."],
        ["The rule says...", s.ruleShort, s.wr[0] + "|rs", s.wr[1] + "|rs", s.rule],
        ["To check the spelling...", "say it in parts and match the rule", "guess from the sound alone|oc", "count the letters only|oc", "Use the rule and look again."]
      ]];
    }));
  }
  function claim() {
    return ECL(s.claims.map(function (c) { return c.concat([S]); }));
  }
  function fixQ(n, stem) {
    const list = s.fixes.map(function (f) { return [stem(f[0]), f[1], f[2] + "|sw", f[3] + "|sw", "The correct spelling is " + f[0] + ". " + s.ruleShort + ".", S]; });
    list.push(wq(stemL(1, W[(n - 2) % 4]), W[(n - 2) % 4], true));
    return EQ(list);
  }
  function lesson(n, ix, kind) {
    const a = W[ix[0]], b = W[ix[1]], c = W[ix[2]];
    const L = {
      1: [
        bt("Today's spelling rule. " + s.rule, "[" + s.pat + "]", "Key pattern", { fact: s.ruleFact, words: s.kw || [] }),
        bt("Look at " + a.w + ". It means " + a.c + ". Spot the pattern " + s.pat + ".", "[" + a.w + "]", "Correct spelling", { p: ["Which spelling is correct for: " + a.c + "?", opts(a), 0, a.w + " follows the rule."] }),
        bt("Now " + b.w + ", meaning " + b.c + ". The same pattern shows up again.", "[" + b.w + "]", "Same pattern")
      ],
      2: [
        bt("Build words from parts. Say each part aloud.", "[" + a.p + "]", "Say each part"),
        bt("Join the parts to make " + a.w + ".", "[" + a.w + "]", "Parts joined", { p: ["Joining " + a.p.split(" ").join(" + ") + " gives...", opts(a), 0, a.w + " is the right spelling."] }),
        bt("Check the word against the rule. " + s.ruleShort + ".", "[" + b.w + "]", "Check the rule")
      ],
      3: [
        bt("Predict the spelling from the meaning, before you see it.", a.c, "Meaning first"),
        bt("The word is " + a.w + ". Did your prediction match the rule?", "[" + a.w + "]", "Check it"),
        bt("Try another. The meaning is " + b.c + ". The word is " + b.w + ".", "[" + b.w + "]", "Predict then check", { p: ["Which spelling fits: " + b.c + "?", opts(b), 0, b.w + " follows the rule."] })
      ],
      4: [
        bt("Find the spelling mistake. A pupil wrote " + a.x[0] + " for " + a.c + ".", "[" + a.x[0] + "]", "Spot the error", { p: ["What is the correct spelling?", opts(a), 0, a.w + " is correct."] }),
        bt("Fix it. The word is " + a.w + ".", "[" + a.w + "]", "Fixed"),
        bt("Say why. The rule is: " + s.ruleShort + ".", "[" + s.pat + "]", "The rule")
      ],
      5: [
        bt("Sort the words. Some follow today's rule. Some do not.", "[" + s.pat + "]", "Follows the rule?"),
        bt(a.w + " follows the rule. It has the pattern " + s.pat + ".", "[" + a.w + "]", "Follows the rule"),
        bt("Check each word before you place it. " + s.ruleShort + ".", "[" + b.w + "]", "Check, then sort")
      ],
      6: [
        bt("Compare two spellings of one word. Only one follows the rule.", "[" + a.w + "] " + a.x[0], "Compare", { p: ["Which spelling is correct for: " + a.c + "?", opts(a), 0, a.w + " follows the rule."] }),
        bt("Now compare " + b.w + " with " + b.x[0] + ".", "[" + b.w + "] " + b.x[0], "Compare again"),
        bt("The pattern " + s.pat + " decides which one is right.", "[" + s.pat + "]", "The deciding pattern")
      ],
      7: [
        bt("Explain the spelling. Why " + a.w + "?", "[" + a.w + "]", "Why?"),
        bt("Because: " + s.rule, "[" + s.pat + "]", "The reason"),
        bt("So " + b.w + " is spelt the same way.", "[" + b.w + "]", "Same reason", { p: ["Which spelling is right for: " + b.c + "?", opts(b), 0, b.w + " follows the same rule."] })
      ],
      8: [
        bt("Improve the sentence. It has a spelling mistake. " + s.fixes[0][2], s.fixes[0][2], "Find the mistake"),
        bt("Fix the word. It should be " + s.fixes[0][0] + ".", s.fixes[0][1], "Fixed"),
        bt("Read it again to check every word, using the rule. " + s.ruleShort + ".", "[" + s.pat + "]", "Check with the rule")
      ],
      9: [
        bt("Judge a claim about this spelling rule.", "[" + s.pat + "]", "Check the claim"),
        bt("Use the rule, not a guess. " + s.ruleShort + ".", "[" + a.w + "]", "Use the rule"),
        bt("An exception or a different pattern changes the answer. " + (s.ex || "Check the word."), "[" + b.w + "]", "Check exceptions")
      ],
      10: [
        bt("Use the rule on a new word. Meaning: " + a.c + ".", a.c, "A new word"),
        bt("The rule says " + s.pat + ". So the word is " + a.w + ".", "[" + a.w + "]", "Applied"),
        bt("One more new word. " + b.c + ". It is " + b.w + ".", "[" + b.w + "]", "Apply again", { p: ["Which spelling fits: " + b.c + "?", opts(b), 0, b.w + " follows the rule."] })
      ],
      11: [
        bt("A good speller can say why. Why is it " + a.w + "?", "[" + a.w + "]", "Say why"),
        bt("Say the rule: " + s.ruleShort + ".", "[" + s.pat + "]", "The rule in your words"),
        bt("Use the same reason for " + b.w + ".", "[" + b.w + "]", "Same reason", { p: ["Which spelling is right for: " + b.c + "?", opts(b), 0, b.w + " follows the rule."] })
      ],
      12: [
        bt("Now write. Use the rule to spell " + a.w + ".", "[" + a.w + "]", "Write it"),
        bt("Write " + b.w + ". Say the parts as you go.", "[" + b.p + "]", "Parts"),
        bt("And " + c.w + ". Check it against the rule.", "[" + c.w + "]", "Check it")
      ]
    };
    return L[n];
  }
  const T = ["", "recognise", "apply", "predict", "diagnose", "classify", "compare", "explain", "improve", "evaluate", "transfer", "justify", "create"];
  const SK = ["", "spot-the-spelling", "build-the-word", "predict-the-spelling", "find-the-error", "sort-by-rule", "compare-spellings", "explain-the-spelling", "fix-the-sentence", "check-the-claim", "spell-a-new-word", "say-why", "write-the-word"];
  const IX = [null, [0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3], [4, 5, 6, 7], [3, 4, 5, 6], [2, 3, 4, 5], [4, 5, 6, 7], [0, 1, 2, 3], [6, 7, 8, 9], [4, 5, 6, 7], [6, 7, 8, 9]];
  const LI = [null, [0, 1, 2], [0, 1, 2], [0, 1, 2], [0, 1, 2], [4, 5, 6], [3, 4, 5], [2, 3, 4], [4, 5, 6], [0, 1, 2], [6, 7, 8], [4, 5, 6], [6, 7, 8]];
  const D = [null,
    ESO("Does it follow the rule?", "Sort each spelling.", rl, ol, sortItems(0)),
    build([0, 1, 2]),
    predict([0, 1, 2], "Predict the spelling"),
    explain([0, 1], "Explain the spelling"),
    ESO("Sort by the rule", "Sort each spelling.", rl, ol, sortItems(4)),
    predict([3, 4, 5], "Compare then spell"),
    explain([2, 3], "Why is it spelt this way?"),
    build([3, 4, 5]),
    claim(),
    predict([7, 8, 9], "Spell the new word"),
    explain([4, 5], "Justify the spelling"),
    build([6, 7, 8])
  ];
  const levels = [];
  for (let n = 1; n <= 12; n++) {
    let q;
    if (n === 8) q = fixQ(8, function (w) { return "Choose the sentence with the corrected spelling of " + w + "."; });
    else if (n === 12) q = fixQ(12, function (w) { return "Which sentence uses " + w + " with the right spelling?"; });
    else if (n === 9) q = quiz(9, [0, 1, 2, 3]);
    else q = quiz(n, IX[n]);
    levels.push(EL(n, T[n], SK[n], lesson(n, LI[n]), D[n], q));
  }
  defTopic({ id: s.id, subject: "english", year: s.year || 4, strand: "Spelling", title: s.title, status: "complete", sources: s.SRC, levels: levels });
}
function ENCSRC(desc) {
  return ESRC([["NC-ENG", "National Curriculum in England, English programmes of study key stages 1 and 2, Appendix 1 Spelling, Years 3 and 4: " + desc, "https://assets.publishing.service.gov.uk/media/5a7de93840f0b62305b7f8ee/PRIMARY_national_curriculum_-_English_220714.pdf"]]);
}
