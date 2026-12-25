(function () {
  ESPELL({
    id: "eng4-sp-prefix1", title: "Spelling: dis-, mis-, in- and re-", pat: "the prefix plus the whole root word", wp: ["a changed root word", "a doubled prefix letter"],
    rule: "Most prefixes are added to the beginning of root words without any changes in spelling. Like un-, the prefixes dis- and mis- have negative meanings. In these words in- means not. The prefix re- means again or back.",
    ruleShort: "the prefix is added to the root word with no change in spelling",
    wr: ["the root word loses its first letter", "the prefix is doubled"],
    ruleFact: "Most prefixes join the root word with no change in spelling. Dis- and mis- have negative meanings, in- means not in these words, and re- means again or back (National Curriculum, Appendix 1).",
    ex: "Misspell is mis plus spell, so it keeps both s letters.",
    src: "NC-ENG", SRC: ENCSRC("more prefixes dis-, mis-, in- and re-, added to root words without changes in spelling, as in disappoint, misbehave, inactive, incorrect and redecorate"), decoys: "dis mis in re",
    words: [
      ["disappoint", "dissapoint|disapoint", "dis appoint", "to let someone down"],
      ["disagree", "dissagree|disagre", "dis agree", "to have a different opinion"],
      ["disobey", "disobay|dissobey", "dis obey", "to not do what you are told"],
      ["misbehave", "missbehave|misbehav", "mis behave", "to behave badly"],
      ["mislead", "misslead|mislede", "mis lead", "to give someone the wrong idea"],
      ["misspell", "mispell|missspell", "mis spell", "to spell a word wrongly"],
      ["inactive", "inactif|innactive", "in active", "not active"],
      ["incorrect", "incorect|inncorrect", "in correct", "not correct"],
      ["redecorate", "redecorait|redekorate", "re decorate", "to paint and decorate again"],
      ["reappear", "reapear|reappeer", "re appear", "to come into sight again"]
    ],
    claims: [
      ["Mei says: misspell is mis plus spell, so it has a double s.", "Is Mei right?", "Yes. The root word spell keeps its s", "No. One s is dropped|rs", "No. A hyphen is added|rs", "Adding a prefix does not change the root word's spelling."],
      ["Sam says: dis- and mis- have negative meanings.", "Is Sam right?", "Yes. As in disagree and misbehave", "No. They mean again|rs", "No. They mean before|rs", "The National Curriculum says dis- and mis- have negative meanings."],
      ["Ali says: the prefix re- means again or back.", "Is Ali right?", "Yes. As in redecorate and reappear", "No. It means not|rs", "No. It means wrongly|rs", "Re- means again or back."]
    ],
    fixes: [
      ["disappoint", "I do not want to disappoint you.", "I do not want to dissapoint you.", "I do not want to disapoint you."],
      ["misbehave", "Please do not misbehave.", "Please do not missbehave.", "Please do not misbehav."],
      ["incorrect", "That answer is incorrect.", "That answer is incorect.", "That answer is inncorrect."],
      ["redecorate", "We will redecorate the room.", "We will redecorait the room.", "We will redekorate the room."]
    ]
  });
})();
