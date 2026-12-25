(function () {
  const SRC = ESRC([["NC-ENG", "National Curriculum in England, English programmes of study key stages 1 and 2, Appendix 1 Spelling, Years 3 and 4: the suffix -ation is added to verbs to form nouns and the rules already learnt still apply, as in information, adoration, sensation, preparation and admiration", "https://assets.publishing.service.gov.uk/media/5a7de93840f0b62305b7f8ee/PRIMARY_national_curriculum_-_English_220714.pdf"]]);
  ESPELL({
    id: "eng4-sp-ation", title: "Spelling: the suffix -ation", pat: "-ation", wp: ["-ashun", "-asion"],
    rule: "The suffix -ation is added to verbs to form nouns. The rules already learnt still apply.",
    ruleShort: "-ation is added to a verb to make a noun, and a final e is dropped first",
    wr: ["-ation turns a noun into a verb", "-ation is spelt as it sounds, shun"],
    ruleFact: "The suffix -ation is added to verbs to form nouns, as in information, adoration, sensation, preparation and admiration (National Curriculum, Appendix 1).",
    ex: "Check whether the verb ends in e, because that e is dropped before -ation.",
    src: "NC-ENG", SRC: SRC, decoys: "ition asion ashun",
    ruleLabel: "Ends in -ation", otherLabel: "Other words",
    others: ["action", "mention", "fiction", "quickly", "teacher", "kindness", "happily", "garden"],
    words: [
      ["information", "infomation|informashun", "in form ation", "facts told or given to you"],
      ["adoration", "adorashion|adoreation", "ador ation", "deep love and respect"],
      ["sensation", "sensasion|sensashun", "sens ation", "a feeling in your body"],
      ["preparation", "preperation|preparashun", "prepar ation", "getting ready"],
      ["admiration", "admirashun|admiriation", "admir ation", "respect for someone"],
      ["limitation", "limmitation|limitasion", "limit ation", "a limit or something that holds you back"],
      ["exploration", "explorashun|explorasion", "explor ation", "travelling to discover new places"],
      ["invitation", "invitashun|invitasion", "invit ation", "a request to come to a party"],
      ["imagination", "imagashion|imaginasion", "imagin ation", "the power to picture things in your mind"],
      ["decoration", "decorashun|decorasion", "decor ation", "something that makes a place look nice"]
    ],
    claims: [
      ["Mei says: the suffix -ation is added to verbs to make nouns.", "Is Mei right?", "Yes. -ation turns a verb into a noun", "No. -ation turns a noun into a verb|rs", "No. -ation is only added to adjectives|rs", "The National Curriculum says -ation is added to verbs to form nouns."],
      ["Sam says: admiration is admire plus ation with nothing dropped.", "Is Sam right?", "No. The silent e is dropped to give admir plus ation", "Yes. You always keep the e|rs", "Yes. You always double the last letter|rs", "The rules already learnt still apply, so a final e is dropped before a vowel suffix."],
      ["Ali says: information ends in -ashun.", "Is Ali right?", "No. It ends in -ation", "Yes. Spell it as it sounds|rs", "Yes. All nouns end in -ashun|rs", "The ending sounds like shun but is spelt -ation."]
    ],
    fixes: [
      ["information", "Please give me the information about the trip.", "Please give me the infomation about the trip.", "Please give me the informashun about the trip."],
      ["preparation", "Preparation for the show took a week.", "Preperation for the show took a week.", "Preparashun for the show took a week."],
      ["invitation", "I opened the invitation from my friend.", "I opened the invitashun from my friend.", "I opened the invitasion from my friend."],
      ["imagination", "She used her imagination to write a story.", "She used her imagashion to write a story.", "She used her imaginasion to write a story."]
    ]
  });
})();
