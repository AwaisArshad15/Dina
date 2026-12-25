// English grammar, Year 4: plural or possessive -s, and the apostrophe for one owner or many. 12 levels.
(function () {
  const SRC = ESRC([
    ["NC-APP2", "National Curriculum in England, English Appendix 2 (Year 4): the grammatical difference between plural and possessive -s; apostrophes to mark plural possession, for example the girl's name, the girls' names", "https://assets.publishing.service.gov.uk/media/5a7d913aed915d3fb959486f/English_Appendix_2_-_Vocabulary_grammar_and_punctuation.pdf"],
    ["OAK-SP", "Oak National Academy, Apostrophes for singular possession and for plural possession: an apostrophe has more than one purpose; it can show that a noun belongs to another singular noun or to another plural noun; the apostrophe goes before the s at the end of the first noun when a singular noun owns the second noun, and after the s when a plural noun owns it; plural means more than one; singular means only one; geese, teeth and feet are plural nouns that do not end in s; examples include Sofia's sticker chart, the children's school, the teachers' jeans, the books' pages and the people's votes; to possess means to own; these apostrophes make our meaning clear", "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/speech-first-punctuation-and-apostrophes/lessons/apostrophes-for-singular-possession-and-for-plural-possession"],
    ["OAK-PL", "Oak National Academy, Apostrophes for plural possession: an apostrophe can show that a noun belongs to another plural noun; plural means more than one; most but not all plural nouns end in s; the apostrophe is placed after the s of the first noun when a plural noun owns something; apostrophes have more than one purpose, for example contraction in I'm and won't (will not)", "https://www.thenational.academy/teachers/programmes/english-primary-ks2/units/speech-first-punctuation-and-apostrophes/lessons/apostrophes-for-plural-possession"]
  ]);
  defTopic({
    id: "eng4-possessive", subject: "english", year: 4, strand: "Grammar", title: "Plural or possessive: the apostrophe", status: "complete", sources: SRC,
    levels: [
      EL(1, "recognise", "plural-or-owner", [
        EB("A plural noun means more than one. The word dogs means more than one dog. The s only tells us how many.", "One dog. Two [dogs].", "Plural: more than one",
          { fact: "Plural means more than one and singular means only one (Oak National Academy).", words: [["plural", "more than one"], ["singular", "only one"]],
            p: ["What does the s on dogs tell us?", ["There is more than one", "Something belongs to the dog", "It is a question"], 0, "A plural s shows there is more than one."] }),
        EB("Sometimes a noun owns something. Look at the girl's name. The name belongs to the girl. We say the girl possesses the name.", "the [girl's] name", "The name belongs to the girl",
          { words: [["possess", "to own"]], p: ["What belongs to the girl?", ["The name", "The apostrophe", "Another girl"], 0, "The name belongs to the girl."] }),
        EB("The little mark in girl's is an apostrophe. An apostrophe for possession shows that one noun belongs to another noun.", "the [girl's] name", "An apostrophe for possession",
          { fact: "An apostrophe for possession shows that a noun belongs to another noun (Oak National Academy).", p: ["What does the apostrophe in girl's show?", ["Something belongs to the girl", "There are many girls", "The word has ended"], 0, "It shows belonging."] }),
        EB("Now compare. In the first sentence the s means two. In the second the apostrophe means the bone belongs to the dog.", "Two [dogs].", "Plural or possessive", { m2: "the [dog's] bone." })
      ], EEX("Who owns it?", "Plural means more than one. An apostrophe shows belonging.", [
        ["Look at this phrase. the dog's bone", [
          ["The bone belongs to the...", "dog", "bone|wp", "apostrophe|wp", "The apostrophe shows who owns it."],
          ["The little mark in dog's is an...", "apostrophe", "full stop|ps", "comma|ps", "It sits high, between g and s."],
          ["It shows the bone...", "belongs to the dog", "means more than one|ms", "is a question|ms", "Think about possession."],
          ["Does dog's mean more than one dog?", "No, one dog owns the bone", "Yes, two dogs|pl", "Yes, a pack of dogs|pl", "The apostrophe shows belonging."]] ],
        ["Look at this phrase. five books", [
          ["The s on books shows there is...", "more than one", "one owner|ms", "a question|ms", "Plural means more than one."],
          ["Is there an apostrophe?", "No", "Yes, before the s|ap", "Yes, after the s|ap", "Nothing belongs to anything here."],
          ["Books is a...", "plural noun", "singular noun|ts", "possessive noun|ts", "It means more than one book."],
          ["Does something belong to the books?", "No", "Yes, the pages|wp", "Yes, the cover|wp", "It only tells us how many."]] ]
      ]), EQ([
        ["What does plural mean?", "More than one", "Only one|ts", "Belonging to someone|ts", "Plural means more than one.", "OAK-SP"],
        ["What does singular mean?", "Only one", "More than one|ts", "Belonging to someone|ts", "Singular means only one.", "OAK-SP"],
        ["What does an apostrophe for possession show?", "A noun belongs to another noun", "There is more than one|ms", "A sentence has ended|ms", "It shows belonging.", "OAK-SP"],
        ["What does possess mean?", "To own", "To see|ms", "To move|ms", "To possess is to own.", "OAK-SP"],
        ["In the girl's name, what belongs to the girl?", "The name", "The apostrophe|wp", "The word the|wp", "The name belongs to the girl.", "OAK-SP"]
      ])),
      EL(2, "apply", "one-owner-apostrophe", [
        EB("Here is the rule for one owner. Write the owner. Then add an apostrophe and an s. Girl becomes girl's.", "the [girl's] name", "One owner: apostrophe then s",
          { fact: "For one owner, the apostrophe goes before the s: the girl's name (National Curriculum, Oak National Academy)." }),
        EB("One boy has one ball. We write the boy's ball. The apostrophe comes before the s because there is only one boy.", "the [boy's] ball.", "One boy",
          { p: ["Where does the apostrophe go for one boy?", ["Before the s", "After the s", "Nowhere"], 0, "One owner: the apostrophe goes before the s."] }),
        EB("One teacher has one desk. We write the teacher's desk. The owner comes first and the thing it owns comes second.", "the [teacher's] desk", "Owner first, thing owned second",
          { p: ["Which word is the owner?", ["teacher's", "desk", "the"], 0, "Teacher's is the owner. The desk belongs to the teacher."] })
      ], EBD("Build the sentence", "Owner, apostrophe, s. Then the thing it owns.", [
        ["Build: Mia's coat was red.", "Mia's coat was red.", "Mias"],
        ["Build: The dog's bone was buried.", "The dog's bone was buried.", "dogs'"],
        ["Build: The teacher's desk is tidy.", "The teacher's desk is tidy.", "teachers'"]
      ]), EQ([
        ["Which phrase shows one owner?", "the boy's ball", "the boys' ball|ap", "the boys ball|ap", "One boy: the apostrophe goes before the s.", "OAK-SP"],
        ["Where does the apostrophe go for one teacher's desk?", "Before the s", "After the s|ap", "After the d|ap", "One owner: before the s.", "OAK-SP"],
        ["Which is written correctly?", "The cat's bowl is empty.", "The cats bowl is empty.|ap", "The cat's' bowl is empty.|ap", "One cat owns the bowl, so cat's.", "NC-APP2"],
        ["What belongs to Mia in: Mia's coat was red?", "The coat", "The colour red|wp", "The word was|wp", "The coat belongs to Mia.", "OAK-SP"],
        ["What does the s on boys show when there is no apostrophe?", "More than one boy", "That the boy owns something|ms", "That a sentence has ended|ms", "A plural s only shows how many.", "OAK-SP", true]
      ])),
      EL(3, "predict", "many-owners-apostrophe", [
        EB("Now there are two girls. The girls share names on a list. We write the girls' names. The apostrophe comes after the s.", "the [girls'] names", "Many owners: s then apostrophe",
          { fact: "When a plural noun ending in s owns something, the apostrophe goes after the s: the girls' names (National Curriculum, Oak National Academy)." }),
        EB("Three dogs have bones. We write the dogs' bones. Girls and dogs already end in s, so the apostrophe goes after it.", "the [dogs'] bones", "The dogs' bones",
          { p: ["Where does the apostrophe go for many dogs?", ["After the s", "Before the s", "Nowhere"], 0, "The owners are plural, so the apostrophe goes after the s."] }),
        EB("Compare them. One girl: girl's. Many girls: girls'. The place of the apostrophe tells us how many owners there are.", "the [girl's] name.", "One owner or many", { m2: "the [girls'] names." })
      ], EPR("Where does the apostrophe go?", [
        ["All the teachers' jeans had grass stains. Is that one teacher or many?", "All the [teachers'] jeans had grass stains.", "teachers'", "Many [teachers] own the jeans.", "Many owners", ["How many teachers own the jeans?", ["Many", "One", "None"], 0, "The apostrophe is after the s, so there are many teachers."]],
        ["The books' pages had all been torn. Is that one book or many?", "The [books'] pages had all been torn.", "books'", "Many [books] own the pages.", "Many owners", ["How many books are there?", ["Many", "One", "None"], 0, "The apostrophe after the s shows many books."]],
        ["The birds' nests were high in the tree. Where is the apostrophe?", "The [birds'] nests were high in the tree.", "birds'", "Many [birds] own the nests.", "Many owners", ["Where is the apostrophe?", ["After the s", "Before the s", "There is none"], 0, "It comes after the s of birds."]]
      ]), EQ([
        ["Which phrase shows many girls owning names?", "the girls' names", "the girl's names|ap", "the girls names|ap", "Many owners ending in s: the apostrophe goes after the s.", "NC-APP2"],
        ["Where does the apostrophe go for many dogs' bones?", "After the s", "Before the s|ap", "Nowhere|ap", "The owners are plural, so after the s.", "OAK-PL"],
        ["Which is correct?", "The teachers' jeans were muddy.", "The teacher's jeans were muddy, and there are many teachers.|ap", "The teachers jeans were muddy.|ap", "Many teachers: teachers'.", "OAK-SP"],
        ["What does the apostrophe in the books' pages show?", "The pages belong to more than one book", "The pages belong to one book|ms", "There is only one page|ms", "After the s means many owners.", "OAK-PL"],
        ["Where does the apostrophe go for one boy's ball?", "Before the s", "After the s|ap", "Nowhere|ap", "One owner: before the s.", "OAK-SP", true]
      ])),
      EL(4, "diagnose", "fix-the-apostrophe", [
        EB("Now you check other people's writing. Here is a mistake. The girls name was on the door. The apostrophe is missing.", "The girls name was on the door.", "An apostrophe is missing",
          { p: ["What is missing?", ["An apostrophe", "A capital letter", "A full stop"], 0, "The name belongs to the girls, so it needs an apostrophe."] }),
        EB("Here is another mistake. The dogs' bone was for one small dog. There is only one dog, so the apostrophe is in the wrong place.", "The [dogs'] bone was for one small dog.", "Apostrophe in the wrong place",
          { p: ["How should dogs' be written for one dog?", ["dog's", "dogs", "dogs's"], 0, "One owner: dog's."] }),
        EB("Here is a correct one. The teachers' jeans were muddy. Check three things. Who owns it? Is it one or many? Is the apostrophe in the right place?", "The [teachers'] jeans were muddy.", "Check who owns it")
      ], ECL([
        ["Ben writes: The girls name was on the door. There are three girls.", "Is Ben right?", "No. It needs an apostrophe: girls' name", "Yes. It is correct|oc", "Yes. Apostrophes are never needed|oc", "Many owners need an apostrophe after the s.", "NC-APP2"],
        ["Zara writes: The cats' bowl was empty. There is one cat.", "Is Zara right?", "No. One cat needs cat's", "Yes. It is correct|oc", "Yes. The s means one|oc", "One owner: before the s.", "OAK-SP"],
        ["Leo writes: The boys' football was lost. Three boys share one football.", "Is Leo right?", "Yes. Many owners: boys'", "No. It must be boy's|ap", "No. It needs no apostrophe|ap", "Many boys own it, so the apostrophe goes after the s.", "OAK-PL"]
      ]), EQ([
        ["What is wrong with: The dogs bone was buried?", "An apostrophe is missing", "A capital letter is missing|ps", "Nothing is wrong|oc", "A dog owns the bone, so it needs an apostrophe.", "OAK-SP"],
        ["The dog's bone is for three dogs. Is that correct?", "No. It should be dogs' bone", "Yes. It is correct|oc", "No. It needs no apostrophe|oc", "Three owners: dogs'.", "OAK-PL"],
        ["Which sentence is correct?", "The girl's coat was red.", "The girls coat was red.|ap", "The girl's' coat was red.|ap", "One girl: the girl's coat.", "NC-APP2"],
        ["Which sentence is correct for many owners?", "The birds' nests were high.", "The bird's nests were high.|ap", "The birds nests were high.|ap", "Many birds: birds'.", "OAK-PL"],
        ["What does a plural s with no apostrophe show?", "More than one", "That something belongs|ms", "That a word is missing|ms", "A plain plural s shows how many.", "OAK-SP", true]
      ])),
      EL(5, "classify", "plural-or-possessive", [
        EB("Sort these in your head. Two dogs has a plural s. It only says how many. The dog's bone has an apostrophe. It says who owns it.", "Two [dogs]", "Plural only", { m2: "the [dog's] bone" }),
        EB("Ask one question. Does something belong to the word? If it does, you need an apostrophe. If it only means more than one, you do not.", "five [books]", "Only how many", { m2: "the [book's] cover" }),
        EB("Many owners and the apostrophe goes after the s. The cats' bowls. Cats, with no apostrophe, only means more than one cat.", "many [cats]", "Plural only", { m2: "the [cats'] bowls" })
      ], ESO("Plural or possessive?", "Does something belong to it?", "Plural only", "Possessive", [
        ["two dogs", 0], ["the dog's bone", 1], ["three girls", 0], ["the girls' names", 1], ["five books", 0], ["the book's cover", 1], ["many cats", 0], ["the cats' bowls", 1]
      ]), EQ([
        ["Which phrase is plural only?", "five books", "the book's cover|ms", "the books' covers|ms", "No apostrophe: it only shows how many.", "OAK-SP"],
        ["Which phrase is possessive?", "the girl's name", "three girls|ms", "many girls|ms", "The apostrophe shows the name belongs to the girl.", "NC-APP2"],
        ["Which phrase shows many owners?", "the cats' bowls", "the cat's bowl|ap", "two cats|ap", "Apostrophe after the s: many cats own the bowls.", "OAK-PL"],
        ["Which word has an apostrophe for belonging?", "dog's in the dog's bone", "dogs in two dogs|ms", "books in five books|ms", "Belonging needs an apostrophe.", "OAK-SP"],
        ["Where does the apostrophe go for one boy's ball?", "Before the s", "After the s|ap", "Nowhere|ap", "One owner: before the s.", "OAK-SP", true]
      ])),
      EL(6, "compare", "one-or-many-owners", [
        EB("These look almost the same, but they are different. The girl's bags. One girl owns the bags.", "the [girl's] bags", "One owner"),
        EB("The girls' bags. Now more than one girl owns bags. Only the place of the apostrophe changed.", "the [girls'] bags", "Many owners"),
        EB("So the apostrophe tells the reader how many owners there are. Before the s means one. After the s means many.", "the [girl's] bags", "Compare", { m2: "the [girls'] bags", fact: "Apostrophes for possession help to make our meaning clear (Oak National Academy)." })
      ], EEX("One owner or many?", "Before the s, or after the s?", [
        ["Compare: the girl's bags and the girls' bags.", [
          ["In the girl's bags there is...", "one girl", "many girls|pl", "no girl|pl", "The apostrophe is before the s."],
          ["In the girls' bags there are...", "many girls", "one girl|pl", "no girls|pl", "The apostrophe is after the s."],
          ["The apostrophe in girls' comes...", "after the s", "before the s|ap", "at the start|ap", "Many owners ending in s."],
          ["The bags belong to the girls in...", "both phrases", "only the first|oc", "neither phrase|oc", "Both show belonging."]] ],
        ["Compare: the bird's nest and the birds' nest.", [
          ["In the bird's nest there is...", "one bird", "many birds|pl", "no bird|pl", "Before the s means one."],
          ["In the birds' nest there are...", "many birds", "one bird|pl", "no birds|pl", "After the s means many."],
          ["Which has the apostrophe after the s?", "the birds' nest", "the bird's nest|ap", "both|ap", "After the s: many owners."],
          ["What changed between them?", "The place of the apostrophe", "The word nest|wp", "The word the|wp", "Only the apostrophe moved."]] ]
      ]), EQ([
        ["In the boy's ball, how many boys own the ball?", "One", "Many|pl", "None|pl", "Before the s: one owner.", "OAK-SP"],
        ["In the boys' ball, how many boys own the ball?", "More than one", "One|pl", "None|pl", "After the s: more than one owner.", "OAK-PL"],
        ["Which phrase means the nest belongs to one bird?", "the bird's nest", "the birds' nest|ap", "the birds nest|ap", "Before the s means one owner.", "OAK-SP"],
        ["What tells the reader how many owners there are?", "Where the apostrophe is", "The word the|wp", "The last full stop|wp", "The place of the apostrophe shows one or many.", "OAK-PL"],
        ["Which phrase is plural only?", "five books", "the book's cover|ms", "the books' covers|ms", "No apostrophe means only how many.", "OAK-SP", true]
      ])),
      EL(7, "explain", "plurals-without-s", [
        EB("Not every plural ends in s. Geese, teeth and feet are plural nouns that do not end in s. Most plurals do end in s, but not all.", "geese, teeth and [feet]", "Plurals without s",
          { fact: "Geese, teeth and feet are plural nouns that do not end in s (Oak National Academy).", p: ["Which is a plural noun that does not end in s?", ["geese", "buses", "clocks"], 0, "Geese means more than one goose."] }),
        EB("These plurals still show belonging with an apostrophe. We write the children's school. The people's votes. The apostrophe comes before the s.", "the [children's] school", "Children's school", { m2: "the [people's] votes" }),
        EB("Why before the s? Children does not end in s, so we add the apostrophe and the s, just as for one owner. Children already means more than one.", "the [children's] school", "Add apostrophe s",
          { p: ["Where is the apostrophe in the children's school?", ["Before the s", "After the s", "There is none"], 0, "Children does not end in s, so the apostrophe comes before the s."] })
      ], EEX("Plurals that do not end in s", "Does the plural end in s?", [
        ["Look at this phrase. the children's school", [
          ["Children means...", "more than one child", "one child|pl", "no child|pl", "It is a plural noun."],
          ["Does children end in s?", "No", "Yes|ts", "Only sometimes|ts", "It ends in n."],
          ["The apostrophe comes...", "before the s", "after the s|ap", "after the c|ap", "Add apostrophe s to children."],
          ["The school belongs to...", "the children", "one child|pl", "nobody|pl", "More than one child."]] ],
        ["Look at this phrase. the people's votes", [
          ["People is a...", "plural noun", "singular noun|ts", "verb|ts", "It means more than one person."],
          ["Does people end in s?", "No", "Yes|ts", "Only sometimes|ts", "It ends in e."],
          ["The votes belong to...", "the people", "one person|pl", "nobody|pl", "More than one person."],
          ["The apostrophe is...", "before the s", "after the s|ap", "missing|ap", "People does not end in s."]] ]
      ]), EQ([
        ["Which is a plural noun that does not end in s?", "geese", "clocks|ts", "buses|ts", "Geese means more than one goose.", "OAK-SP"],
        ["Which phrase is written correctly?", "the children's school", "the childrens' school|ap", "the childrens school|ap", "Children does not end in s, so add apostrophe s.", "OAK-SP"],
        ["What belongs to the people in: the people's votes?", "The votes", "The apostrophe|wp", "The word the|wp", "The votes belong to the people.", "OAK-SP"],
        ["Which of these is also a plural noun with no s at the end?", "teeth", "teachers|ts", "books|ts", "Teeth means more than one tooth.", "OAK-SP"],
        ["Which phrase shows many girls owning names?", "the girls' names", "the girl's names|ap", "the girls names|ap", "Many owners ending in s: apostrophe after the s.", "NC-APP2", true]
      ])),
      EL(8, "improve", "edit-the-sentence", [
        EB("Editing makes writing clearer. Start by asking one question. Is it one owner or many?", "the [girl's] bags", "Edit step 1", { m2: "the [girls'] bags" }),
        EB("Next, find the owner and check the apostrophe. The girls bags are heavy has no apostrophe. If it is one girl, write girl's. If many girls, write girls'.", "The girls bags are heavy.", "Edit step 2"),
        EB("Lastly read it again. The girl's bags are heavy. The apostrophe is before the s and the meaning is clear.", "The [girl's] bags are heavy.", "Edit step 3")
      ], EBD("Fix it by building it", "Choose the right word for the owners.", [
        ["Fix it for one girl: The girls bag was heavy.", "The girl's bag was heavy.", "girls girls'"],
        ["Fix it for many dogs: The dogs bones were buried.", "The dogs' bones were buried.", "dog's dogs"],
        ["Fix it for the children: The childrens school is big.", "The children's school is big.", "childrens' childrens"]
      ]), EQ([
        ["What is the first question when you edit an apostrophe?", "Is it one owner or many?", "Is the sentence long?|wp", "Is the word a verb?|wp", "Decide how many owners there are.", "OAK-SP"],
        ["Fix for many teachers: The teachers jeans were muddy.", "The teachers' jeans were muddy.", "The teacher's jeans were muddy.|ap", "The teachers jeans' were muddy.|ap", "Many owners: apostrophe after the s.", "OAK-PL"],
        ["Fix for one boy: The boys ball was lost.", "The boy's ball was lost.", "The boys' ball was lost.|ap", "The boys ball's was lost.|ap", "One owner: before the s.", "OAK-SP"],
        ["Fix this one: The childrens coats were wet.", "The children's coats were wet.", "The childrens' coats were wet.|ap", "The childrens coats were wet.|ap", "Children does not end in s, so add apostrophe s.", "OAK-SP"],
        ["Which phrase shows one owner?", "the boy's ball", "the boys' ball|ap", "the boys ball|ap", "One owner: before the s.", "OAK-SP", true]
      ])),
      EL(9, "evaluate", "does-the-apostrophe-matter", [
        EB("Does the apostrophe really matter? Look. The girl's pens means one girl. The girls' pens means more than one girl. The meaning changes.", "the [girl's] pens", "Meaning changes", { m2: "the [girls'] pens" }),
        EB("Apostrophes for possession are useful because they make our meaning clear. Without one, the reader has to guess who owns it.", "The girls pens were new.", "Who owns the pens?"),
        EB("Judge before you decide. A good writer asks who owns it, how many owners there are, and whether the apostrophe shows this.", "the [girls'] pens", "Judge it", { fact: "Apostrophes for possession are useful to make our meaning clear (Oak National Academy)." })
      ], ECL([
        ["Ali says: it does not matter where the apostrophe goes in the girl's pens.", "Is Ali right?", "No. The place shows one owner or many", "Yes. The meaning is the same|oc", "Yes. Apostrophes are decoration|oc", "The apostrophe place changes the meaning.", "OAK-SP"],
        ["Mei says: the apostrophe helps the reader know who owns the thing.", "Is Mei right?", "Yes. It makes the meaning clear", "No. It does nothing|oc", "No. It only shows a pause|oc", "Apostrophes for possession make our meaning clear.", "OAK-SP"],
        ["Sam says: the girls' pens means one girl owns the pens.", "Is Sam right?", "No. It means more than one girl", "Yes. One girl owns them|pl", "Yes. It means no girl|pl", "After the s means many owners.", "OAK-PL"]
      ]), EQ([
        ["Why are apostrophes for possession useful?", "They make our meaning clear", "They make words longer|ms", "They tell us a word is a verb|ms", "They show who owns what.", "OAK-SP"],
        ["Which phrase means more than one girl owns pens?", "the girls' pens", "the girl's pens|ap", "the girl pens|ap", "After the s means many owners.", "NC-APP2"],
        ["Which phrase means one girl owns pens?", "the girl's pens", "the girls' pens|ap", "the girls pens|ap", "Before the s means one owner.", "NC-APP2"],
        ["What changes when the apostrophe moves from girl's to girls'?", "The number of owners", "The colour of the pens|wp", "The word the|wp", "The meaning changes from one owner to many.", "OAK-PL"],
        ["Which is a plural noun that does not end in s?", "geese", "clocks|ts", "buses|ts", "Geese means more than one goose.", "OAK-SP", true]
      ])),
      EL(10, "transfer", "spot-in-real-writing", [
        EB("Now look at real sentences. The children's coats hung on pegs. The apostrophe is before the s and the coats belong to the children.", "The [children's] coats hung on pegs.", "In a sentence"),
        EB("An apostrophe has more than one purpose. In Sofia's book it shows belonging. In I'm it joins I and am. It is a contraction.", "[Sofia's] book", "Belonging", { m2: "[I'm] here.", fact: "An apostrophe has more than one purpose: possession and contraction (Oak National Academy)." }),
        EB("So ask what the apostrophe is doing. Is it showing belonging, or joining two words? Won't joins will and not.", "[Won't] you come?", "Joins words",
          { p: ["What is the apostrophe doing in won't?", ["Joining will and not", "Showing belonging", "Showing more than one"], 0, "It is a contraction of will not."] })
      ], EPR("What is the apostrophe doing?", [
        ["Read: Sofia's sticker chart was on the desk.", "[Sofia's] sticker chart was on the desk.", "Sofia's sticker chart", "The sticker chart belongs to [Sofia].", "Belonging", ["What is the apostrophe doing?", ["Showing belonging", "Joining two words", "Showing more than one"], 0, "The chart belongs to Sofia."]],
        ["Read: I'm definitely coming to the party.", "[I'm] definitely coming to the party.", "I'm", "[I am] definitely coming.", "Joins two words", ["What is the apostrophe doing?", ["Joining I and am", "Showing belonging", "Showing more than one"], 0, "It is a contraction."]],
        ["Read: The teachers' jeans had grass stains.", "The [teachers'] jeans had grass stains.", "teachers'", "Many [teachers] own the jeans.", "Many owners", ["What is the apostrophe doing?", ["Showing many owners", "Joining two words", "Showing one owner"], 0, "It is after the s of teachers."]]
      ]), EQ([
        ["What is the apostrophe in Sofia's book doing?", "Showing the book belongs to Sofia", "Joining two words|ms", "Showing more than one Sofia|ms", "It shows belonging.", "OAK-SP"],
        ["What is the apostrophe in won't doing?", "Joining will and not", "Showing belonging|ms", "Showing many owners|ms", "Won't is a contraction of will not.", "OAK-PL"],
        ["Which phrase is correct for the coats of the children?", "the children's coats", "the childrens coats|ap", "the childrens' coats|ap", "Children does not end in s, so add apostrophe s.", "OAK-SP"],
        ["Which is a contraction?", "I'm", "the girl's name|ms", "the girls' names|ms", "I'm joins I and am.", "OAK-PL"],
        ["Which phrase shows many dogs owning bones?", "the dogs' bones", "the dog's bone|ap", "five dogs|ap", "After the s: many owners.", "NC-APP2", true]
      ])),
      EL(11, "justify", "say-why", [
        EB("Good writers can say why. For the girls' names, say: many girls own the names, and the plural ends in s, so the apostrophe goes after the s.", "the [girls'] names", "Say why"),
        EB("For the girl's name, say: one girl owns the name, so the apostrophe goes before the s.", "the [girl's] name", "Say why"),
        EB("For the children's school, say: children is plural but does not end in s, so we add apostrophe s.", "the [children's] school", "Say why")
      ], EEX("Say why", "Think about one or many, and whether it ends in s.", [
        ["Why is it the teachers' jeans?", [
          ["Many teachers own the jeans so the owner is...", "plural", "singular|ts", "a verb|ts", "More than one."],
          ["Teachers ends in...", "s", "n|ts", "e|ts", "Many plurals end in s."],
          ["So the apostrophe goes...", "after the s", "before the s|ap", "nowhere|ap", "The plural already ends in s."],
          ["The jeans belong to...", "the teachers", "one teacher|pl", "nobody|pl", "Many owners."]] ],
        ["Why is it the girl's name?", [
          ["One girl owns the name so the owner is...", "singular", "plural|ts", "a verb|ts", "Only one."],
          ["The apostrophe goes...", "before the s", "after the s|ap", "nowhere|ap", "One owner: before the s."],
          ["The name belongs to...", "one girl", "many girls|pl", "nobody|pl", "One owner."],
          ["The s in girl's shows...", "belonging", "more than one|ms", "a question|ms", "The apostrophe and s show belonging."]] ]
      ]), EQ([
        ["Why is it the girls' names?", "Many girls own the names, and girls ends in s", "One girl owns the names|pl", "There is no owner|pl", "Plural owner ending in s: apostrophe after the s.", "OAK-PL"],
        ["Why is it the dog's bone?", "One dog owns the bone", "Many dogs own the bone|pl", "The bone is plural|pl", "One owner: apostrophe before the s.", "OAK-SP"],
        ["Why is it the children's coats?", "Children is plural but does not end in s", "Children is singular|ts", "Children ends in s|ts", "Add apostrophe s to plurals without s.", "OAK-SP"],
        ["Why is the plural s in books without an apostrophe?", "It only shows more than one", "It shows belonging|ms", "It shows a question|ms", "A plain plural s shows how many.", "NC-APP2"],
        ["Which phrase shows many books owning pages?", "the books' pages", "the book's pages|ap", "five books|ap", "After the s: many owners.", "OAK-SP", true]
      ])),
      EL(12, "create", "write-your-own", [
        EB("Now you write sentences that use what you know. First decide who owns it. Then decide one or many. Then place the apostrophe.", "the [girl's] bags", "Plan", { m2: "the [girls'] bags" }),
        EB("You can use plurals and owners together. The girls' dogs chased the boy's ball. Girls' means many owners. Boy's means one owner.", "The [girls'] dogs chased the [boy's] ball.", "Use both"),
        EB("Remember plurals without s. The children's teachers cheered. Children does not end in s, so the apostrophe comes before the s.", "The [children's] teachers cheered.", "Remember plurals without s")
      ], EBD("Make your own", "Owner first, then the thing it owns.", [
        ["Build a sentence. Many girls own dogs and one boy owns a ball.", "The girls' dogs chased the boy's ball.", "girl's boys' dogs'"],
        ["Build a sentence about the children and their teachers.", "The children's teachers cheered.", "childrens' teacher's"],
        ["Build a sentence about many birds and their nests.", "The birds' nests were high in the trees.", "bird's birds"]
      ]), EQ([
        ["Which sentence uses both an owner and many owners correctly?", "The girls' dogs chased the boy's ball.", "The girl's dogs chased the boys' ball.|ap", "The girls dogs chased the boys ball.|ap", "Many girls own the dogs and one boy owns the ball.", "NC-APP2"],
        ["Which sentence uses children's correctly?", "The children's teachers cheered.", "The childrens teachers cheered.|ap", "The childrens' teachers cheered.|ap", "Children does not end in s, so add apostrophe s.", "OAK-SP"],
        ["Which phrase shows one owner?", "the boy's ball", "the boys' ball|ap", "the boys ball|ap", "Before the s means one.", "OAK-SP"],
        ["Which phrase shows many girls owning names?", "the girls' names", "the girl's names|ap", "the girls names|ap", "After the s means many.", "NC-APP2"],
        ["What does a plural s with no apostrophe show?", "More than one", "That something belongs|ms", "That a word is missing|ms", "A plain plural s shows how many.", "OAK-SP", true]
      ]))
    ]
  });
})();
