(function () {
  EGRAM({
    id: "eng5-relclause", title: "Relative clauses", skill: "relative-clause", term: "relative clause",
    defn: "a clause that gives more information about a noun, often starting with who, which, where, when, whose or that",
    wdef: ["a clause that must always stand alone as a sentence", "a single word that joins two nouns"],
    wterm: ["a main clause", "an adverbial"],
    rule: "A relative clause gives more information about a noun. It often starts with who, which, where, when, whose or that. The pronoun can be left out.",
    ruleShort: "a relative clause modifies a noun and starts with who, which, where, when, whose or that, or the pronoun is left out",
    ruleFact: "A relative clause modifies a noun. It can begin with who, which, where, when, whose or that, or the pronoun can be left out (National Curriculum, Appendix 2, Year 5).",
    ex: "A question such as Who lives next door? is not a relative clause.",
    SRC: ENC2SRC("relative clauses beginning with who, which, where, when, whose, that, or an omitted relative pronoun; glossary entry for relative clause"),
    yes: [
      ["The girl [who lives next door] plays the violin.", "who lives next door", "plays the violin", "The girl who lives"],
      ["The book [which I borrowed] was very long.", "which I borrowed", "was very long", "The book which"],
      ["This is the park [where we played football].", "where we played football", "This is the park", "the park where"],
      ["I remember the day [when it snowed].", "when it snowed", "I remember the day", "remember the day"],
      ["The boy [whose bike was stolen] called the police.", "whose bike was stolen", "called the police", "The boy whose bike"],
      ["The tree [that fell in the storm] was huge.", "that fell in the storm", "was huge", "The tree that fell"],
      ["The prize [I won] was a book.", "I won", "The prize", "was a book"],
      ["My aunt, [who is a nurse], works at night.", "who is a nurse", "works at night", "My aunt who"],
      ["We visited the castle [which stands on the hill].", "which stands on the hill", "We visited the castle", "the castle which"],
      ["The teacher [who taught me last year] has moved away.", "who taught me last year", "has moved away", "The teacher who taught"]
    ],
    no: ["The girl plays the violin.", "Where did we play football?", "We played football in the park after lunch.", "The big red book was very long.", "When will it snow?", "I won a book as a prize.", "The tree was huge.", "Who took my bike?"],
    builds: [
      ["Build a sentence about a girl who sings.", "The girl who sings is my cousin.", "which where"],
      ["Build a sentence about a book you borrowed.", "The book which I borrowed was long.", "who whose"],
      ["Build a sentence about a place where you played.", "This is the field where we played.", "who which"],
      ["Build a sentence about a boy whose bike broke.", "The boy whose bike broke was sad.", "who which"],
      ["Build a sentence about a day when it rained.", "I remember the day when it rained.", "where whose"],
      ["Build a sentence about a dog that barked.", "The dog that barked woke us.", "who whose"]
    ],
    fixes: [
      ["The boy whose bike was stolen called the police.", "The boy who's bike was stolen called the police.", "The boy whos bike was stolen called the police."],
      ["The place where we met is closed.", "The place when we met is closed.", "The place who we met is closed."],
      ["I remember the day when it snowed.", "I remember the day where it snowed.", "I remember the day whose it snowed."],
      ["The prize that I won was a book.", "The prize who I won was a book.", "The prize where I won was a book."]
    ],
    claims: [
      ["Mei says: in The prize I won was a book there is no relative pronoun, so there is no relative clause.", "Is Mei right?", "No. The pronoun is left out but the clause is still there", "Yes. A relative clause always needs a pronoun|fc", "Yes. I won is not a clause|fc", "The relative pronoun can be omitted. The prize I won was a book still has a relative clause."],
      ["Sam says: where can start a relative clause.", "Is Sam right?", "Yes. As in the park where we played", "No. Only who can start one|oc", "No. Only that can start one|oc", "A relative clause can begin with who, which, where, when, whose or that."],
      ["Ali says: a relative clause modifies a noun.", "Is Ali right?", "Yes. It gives more information about a noun", "No. It modifies a verb only|ts", "No. It modifies a full stop|ts", "A relative clause is a special type of subordinate clause that modifies a noun."]
    ]
  });
})();
