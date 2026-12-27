// Science Year 5: Human development from baby to old age (Oak National Academy, Human development). Puberty left out. 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const AGES = "Ages are worked from the stage ages in the Oak lessons.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const ALL = [C("p-baby", "Baby", "0 to 1"), C("p-toddler", "Toddler", "1 to 3"), C("p-child", "Child", "3 to 12"), C("p-teen", "Adolescent", "12 to 20"), C("p-adult", "Adult", "20+"), C("p-elder", "Elder", "65+")];
  const SRC = [
    S("OAK-BIR", "Changes in humans before and after birth (Year 5): humans are mammals and develop in the mother's womb for about nine months, called the gestation period, before birth; the baby grows in the womb not the stomach; a newborn cannot survive on its own; a baby is a human under one year; until about six months babies drink only milk; babies first kick their legs, then roll over, crawl, sit up, stand and walk; about four months babies roll over, about six months they sit up alone, about nine months they begin to stand, and about one year they take first steps alone", BASE + "changes-in-humans-before-and-after-birth"),
    S("OAK-CHD", "Changes in childhood (Year 5): by 12 months children are toddlers, aged one to three, who are learning to walk; from age three a human is a child; children reach milestones in play, learning, speech, behaviour and movement; children grow gradually and continuously, not on their birthday; not all children develop at the same rate; a timeline is a good way to record stages", BASE + "changes-in-childhood"),
    S("OAK-ADT", "Changes in adulthood (Year 5): an adult has finished developing physically and mentally; in early adulthood people reach full height and gain muscle; middle age begins at around 40", BASE + "changes-in-adulthood"),
    S("OAK-OLD", "Changes in old age (Year 5): old age is the last period of life and is believed to begin at about 65; hair can become more grey, hearing and vision can deteriorate, bones can shrink and muscles generally lose strength and flexibility; answers about old age can be found by speaking to elderly people", BASE + "changes-in-old-age"),
    S("OAK-MOR", "More about human development (Year 5): the stages of human development in order are baby, toddler, child, adolescent, adult and elder; baby 0 to 1, toddler 1 to 3, child 3 to 12, adolescent 12 to 20, adult 20 and over; develop means to grow or change gradually", BASE + "more-about-human-development")
  ];

  g5Topic("sci5-human", "life5", "Living things", "Human development from baby to old age", SRC, [
    ctLv(1, "recognise", "name-the-stages", [
      ctB("Humans develop through stages: baby, toddler, child, adolescent, adult and elder.", g5Chain("Human stages", ALL), F("The stages of human development in order are baby, toddler, child, adolescent, adult and elder"), [["develop", "grow or change gradually"], ["stage", "one step of a life"]]),
      ctB("A baby is a human under one year old.", g5Chain("Baby", ALL, 0), F("A baby is a human under one year, about 12 months"), [["baby", "a human under one year"]]),
      ctB("A toddler is one to three years old and is learning to walk.", g5Chain("Toddler", ALL, 1), F("Toddlers are aged one to three and are learning to walk"), [["toddler", "aged one to three, learning to walk"]])
    ], ctSort("Early or later stage?", "Which side does it go on?", "First three stages", "Last three stages", [["Baby", "paper", 0], ["Toddler", "paper", 0], ["Child", "paper", 0], ["Adolescent", "paper", 1], ["Adult", "paper", 1], ["Elder", "paper", 1]]), [
      ["What do we call a human under one year old?", "A baby", "A toddler|ms", "A child|ms", "Under one.", "OAK-BIR"],
      ["What do we call a human aged one to three, learning to walk?", "A toddler", "A baby|ms", "A child|ms", "Toddler.", "OAK-CHD"],
      ["From what age is a human a child?", "Three", "One|ns", "Twelve|ns", "From three.", "OAK-CHD"],
      ["Which stage comes straight after a toddler?", "Child", "Baby|td", "Adolescent|td", "Child.", "OAK-MOR"],
      ["Which stage comes straight after an adult?", "Elder", "Adolescent|td", "Child|td", "Elder.", "OAK-MOR"],
      ["What does develop mean?", "To grow or change gradually", "To stop growing|wg", "To grow very fast|wg", "Gradually.", "OAK-MOR"]
    ]),
    ctLv(2, "observe", "before-birth", [
      ctB("Humans are mammals. A baby develops in the mother's womb for about nine months before birth.", g5Chain("Before birth", [C("babymam", "Mammal baby", "in the womb")]), F("Humans are mammals and develop in the mother's womb for about nine months before birth"), [["womb", "where a baby grows before birth"], ["gestation period", "the time a baby grows in the womb"]]),
      ctB("The baby grows in the womb. It does not grow in the stomach.", g5Chain("In the womb", [C("p-baby", "Baby", "womb, not stomach")]), F("The baby grows in the womb, not the stomach"), [["stomach", "where food is digested"]]),
      ctB("A newborn cannot survive on its own. It needs help.", g5Chain("A newborn", [C("p-baby", "Newborn", "needs help")]), F("A newborn cannot survive on its own"), [["newborn", "just born"]])
    ], ctSort("Before or after birth?", "When does it happen?", "Before birth", "After birth", [["Grows in the womb", "paper", 0], ["About nine months", "paper", 0], ["Gestation period", "paper", 0], ["Drinks milk", "paper", 1], ["Rolls over", "paper", 1], ["Needs help to survive", "paper", 1]]), [
      ["Which kind of animal are humans?", "Mammals", "Birds|ms", "Insects|ms", "Mammals.", "OAK-BIR"],
      ["Where does a baby grow before birth?", "In the womb", "In the stomach|ms", "In the lungs|ms", "Womb.", "OAK-BIR"],
      ["About how long does a baby develop in the womb?", "Nine months", "Three months|ns", "Twelve months|ns", "About nine months.", "OAK-BIR"],
      ["What is the time in the womb called?", "The gestation period", "The newborn period|wg", "The toddler period|wg", "Gestation.", "OAK-BIR"],
      ["Can a newborn survive on its own?", "No", "Yes|oc", "Only if it is fed|oc", "Needs help.", "OAK-BIR"],
      ["What does a baby drink until about six months old?", "Only milk", "Only water|ms", "Any food|ms", "Milk.", "OAK-BIR"]
    ]),
    ctLv(3, "apply", "baby-milestones", [
      ctB("In the first year a baby learns to kick, roll over, crawl, sit up, stand and walk, in that order.", g5Chain("First year", [C("p-baby", "Kick"), C("p-baby", "Roll"), C("p-toddler", "Stand")]), F("A baby first kicks its legs, then rolls over, crawls, sits up, stands and walks"), [["milestone", "a skill reached at about a certain age"]]),
      ctB("About four months a baby rolls over. About six months it sits up alone.", g5Chain("Months", [C("p-baby", "4 months", "rolls over"), C("p-baby", "6 months", "sits up")], -1, true), F("About four months babies roll over; about six months they sit up alone"), [["about", "near to, not exact"]]),
      ctB("About nine months a baby begins to stand. About one year it takes first steps alone.", g5Chain("Months", [C("p-toddler", "9 months", "begins to stand"), C("p-toddler", "1 year", "first steps")], -1, true), F("About nine months babies begin to stand; about one year they take first steps alone"), [["first steps", "walking alone for the first time"]])
    ], ctExp("Milestones", "Fill in the missing word.", [
      ["First year.", [["A baby first kicks its ...", "legs", "arms|ms", "head|ms", "Legs."], ["About four months it rolls ...", "over", "away|ms", "up|ms", "Rolls over."], ["About six months it can sit ... alone", "up", "down|ms", "still|ms", "Sits up."], ["About one year it takes first ...", "steps", "bites|ms", "words|ms", "Steps."]]],
      ["Order.", [["Before crawling a baby rolls ...", "over", "away|ms", "back|ms", "Over."], ["Before walking a baby begins to ...", "stand", "run|ms", "jump|ms", "Stand."], ["Before standing a baby sits ...", "up", "down|ms", "out|ms", "Sits up."], ["The last milestone in this list is ...", "walking", "crawling|td", "rolling over|td", "Walking."]]]
    ]), [
      ["About how old is a baby when it rolls over?", "Four months", "One year|td", "Nine months|td", "About four months.", "OAK-BIR"],
      ["About how old is a baby when it sits up alone?", "Six months", "Two months|td", "One year|td", "About six months.", "OAK-BIR"],
      ["About how old is a baby when it begins to stand?", "Nine months", "Four months|td", "Two years|td", "About nine months.", "OAK-BIR"],
      ["About how old is a baby when it takes first steps alone?", "One year", "Four months|td", "Three years|td", "About one year.", "OAK-BIR"],
      ["Which comes first, rolling over or standing?", "Rolling over", "Standing|td", "They happen together|fc", "Rolling over.", "OAK-BIR"],
      ["Which comes last in the first year?", "First steps", "Rolling over|td", "Sitting up|td", "Walking.", "OAK-BIR"]
    ]),
    ctLv(4, "infer", "what-comes-next", [
      ctB("A baby who can sit up alone will learn to stand next.", g5Chain("Sit then stand", [C("p-baby", "Sits up"), C("p-toddler", "Stands")], -1, true), F("About six months babies sit up alone; about nine months they begin to stand"), [["next", "the step after this one"]]),
      ctB("A toddler who walks will grow into a child. From age three a human is a child.", g5Chain("Toddler to child", ALL.slice(1, 3), 1), F("From age three a human is a child"), [["child", "a human from three years old"]]),
      ctB("A child grows gradually into an adolescent. Growth is gradual and continuous.", g5Chain("Child to adolescent", ALL.slice(2, 4), 1), F("Children grow gradually and continuously, not on their birthday"), [["gradual", "a little at a time"]])
    ], ctPrd("What comes next?", [
      ["A baby can roll over.", g5Chain("Rolls over", [C("p-baby", "Rolls over")]), g5Chain("Next", [C("p-baby", "Sits up")]), "Which milestone comes later?", "Sitting up alone", "Kicking legs", "Birth", "Roll then sit."],
      ["A toddler is nearly three.", g5Chain("Toddler", ALL.slice(1, 2)), g5Chain("Next", ALL.slice(1, 3), 1), "Which stage comes next?", "Child", "Baby", "Elder", "Toddler then child."],
      ["An adult has finished developing and is about 40.", g5Chain("Adult", ALL.slice(4, 6), 0), g5Chain("Later", ALL.slice(4, 6), 1), "Which stage comes much later?", "Elder", "Baby", "Toddler", "Adult then elder."]
    ]), [
      ["A baby has just started to sit up alone. What milestone comes later?", "Beginning to stand", "Rolling over|td", "Being born|td", "Stand.", "OAK-BIR"],
      ["Which stage comes after toddler?", "Child", "Baby|td", "Adult|td", "Child.", "OAK-MOR"],
      ["Which stage comes after child?", "Adolescent", "Toddler|td", "Elder|td", "Adolescent.", "OAK-MOR"],
      ["Which stage comes after adolescent?", "Adult", "Baby|td", "Child|td", "Adult.", "OAK-MOR"],
      ["A person is 70 years old. Which stage are they in?", "Elder", "Adult|td", "Adolescent|td", "65 and over.", "OAK-OLD"],
      ["A person is 5 years old. Which stage are they in?", "Child", "Toddler|td", "Adolescent|td", "3 to 12.", "OAK-MOR"]
    ]),
    ctLv(5, "evidence", "check-growth-claims", [
      ctB("Children do not grow on their birthday. Growth is gradual and continuous.", g5Chain("Gradual growth", ALL.slice(0, 3), -1, true), F("Children grow gradually and continuously, not on their birthday"), [["continuous", "never stopping for long"]]),
      ctB("Not all children develop at the same rate.", g5Chain("Different rates", ALL.slice(2, 3)), F("Not all children develop at the same rate"), [["rate", "how fast something happens"]]),
      ctB("A baby grows in the womb, not in the stomach.", g5Chain("Womb", [C("p-baby", "Baby", "in the womb")]), F("The baby grows in the womb, not the stomach"), [["evidence", "facts that show a claim is true or false"]])
    ], ctClm([
      ["Claim: Lena says children grow on their birthday.", "Is Lena right?", "No, growth is gradual and continuous", "Yes, once a year on the birthday|oc", "Yes, and only then|oc", "Gradual.", "OAK-CHD"],
      ["Claim: Sam says all children develop at the same rate.", "Is Sam right?", "No, children develop at different rates", "Yes, exactly the same|oc", "Yes, if they are twins|oc", "Different.", "OAK-CHD"],
      ["Claim: Nia says a baby grows in the mother's stomach.", "Is Nia right?", "No, a baby grows in the womb", "Yes, in the stomach|oc", "Yes, in the lungs|oc", "Womb.", "OAK-BIR"]
    ]), [
      ["Do children grow on their birthday?", "No, growth is gradual and continuous", "Yes, once a year|oc", "Yes, in one day|oc", "Gradual.", "OAK-CHD"],
      ["Do all children develop at the same rate?", "No", "Yes|oc", "Yes, until age five|oc", "Different rates.", "OAK-CHD"],
      ["Does a baby grow in the stomach?", "No, in the womb", "Yes|oc", "Yes, in the first month|oc", "Womb.", "OAK-BIR"],
      ["How can you record stages of your own life?", "With a timeline", "With a thermometer|wg", "With a sieve|wg", "Timeline.", "OAK-CHD"],
      ["How can you find out about old age?", "Speak to elderly people", "Guess from a baby|wg", "Ask a toddler|wg", "Ask elders.", "OAK-OLD"],
      ["Which areas show child milestones?", "Play, learning, speech, behaviour and movement", "Only height|oc", "Only hair colour|oc", "Many areas.", "OAK-CHD"]
    ]),
    ctLv(6, "compare", "baby-or-toddler", [
      ctB("A baby is under one year. A toddler is one to three and is learning to walk.", g5Chain("Baby or toddler", ALL.slice(0, 2), -1, true), F("A baby is under one year; toddlers are aged one to three and are learning to walk"), [["compare", "say how things are alike and different"]]),
      ctB("A child is three to twelve. An adolescent is twelve to twenty.", g5Chain("Child or adolescent", ALL.slice(2, 4), -1, true), F("Child 3 to 12, adolescent 12 to 20"), [["adolescent", "aged twelve to twenty"]]),
      ctB("An adult is twenty and over. An elder is believed to begin at about 65.", g5Chain("Adult or elder", ALL.slice(4, 6), -1, true), F("Adult 20 and over; old age is believed to begin at about 65"), [["elder", "a person in old age"]])
    ], ctSort("Which stage?", "Where does each fact go?", "Baby or toddler", "Adult or elder", [["Learning to walk", "paper", 0], ["Drinks only milk until about six months", "paper", 0], ["Under three years old", "paper", 0], ["Finished developing", "paper", 1], ["Hair can become more grey", "paper", 1], ["Muscles lose strength", "paper", 1]]), [
      ["Which stage is learning to walk?", "Toddler", "Adult|ms", "Elder|ms", "Toddler.", "OAK-CHD"],
      ["Which stage has finished developing physically and mentally?", "Adult", "Child|ms", "Baby|ms", "Adult.", "OAK-ADT"],
      ["Which stage can have more grey hair?", "Elder", "Baby|ms", "Toddler|ms", "Old age.", "OAK-OLD"],
      ["Which stage is 3 to 12?", "Child", "Toddler|ms", "Adolescent|ms", "3 to 12.", "OAK-MOR"],
      ["Which stage is 12 to 20?", "Adolescent", "Child|ms", "Adult|ms", "12 to 20.", "OAK-MOR"],
      ["Which stage reaches full height and gains muscle in early adulthood?", "Adult", "Elder|ms", "Baby|ms", "Early adulthood.", "OAK-ADT"]
    ]),
    ctLv(7, "classify", "which-stage", [
      ctB("Use the age to place a person. Under 1 is a baby and 1 to 3 is a toddler.", g5Chain("Ages", ALL.slice(0, 2)), F("Baby 0 to 1, toddler 1 to 3"), [["age", "how old someone is"]]),
      ctB("3 to 12 is a child and 12 to 20 is an adolescent.", g5Chain("Ages", ALL.slice(2, 4)), F("Child 3 to 12, adolescent 12 to 20"), [["stage", "one step of a life"]]),
      ctB("20 and over is an adult. About 65 and over is old age.", g5Chain("Ages", ALL.slice(4, 6)), F("Adult 20 and over; old age is believed to begin at about 65"), [["old age", "the last period of life"]])
    ], ctPrd("Which stage?", [
      ["A person is 8 years old.", g5Chain("Age 8", [C("p-child", "Age 8")]), g5Chain("A child", ALL.slice(2, 3)), "Which stage is it?", "Child", "Toddler", "Adolescent", "3 to 12."],
      ["A person is 15 years old.", g5Chain("Age 15", [C("p-teen", "Age 15")]), g5Chain("Adolescent", ALL.slice(3, 4)), "Which stage is it?", "Adolescent", "Child", "Adult", "12 to 20."],
      ["A person is 2 years old.", g5Chain("Age 2", [C("p-toddler", "Age 2")]), g5Chain("Toddler", ALL.slice(1, 2)), "Which stage is it?", "Toddler", "Baby", "Child", "1 to 3."]
    ]), [
      ["A person is 8 years old. Which stage?", "Child", "Toddler|ms", "Adolescent|ms", "3 to 12.", "OAK-MOR"],
      ["A person is 15 years old. Which stage?", "Adolescent", "Child|ms", "Adult|ms", "12 to 20.", "OAK-MOR"],
      ["A person is 2 years old. Which stage?", "Toddler", "Baby|ms", "Child|ms", "1 to 3.", "OAK-MOR"],
      ["A person is 30 years old. Which stage?", "Adult", "Adolescent|ms", "Elder|ms", "20 and over.", "OAK-MOR"],
      ["A person is 70 years old. Which stage?", "Elder", "Adult|ms", "Adolescent|ms", "Old age.", "OAK-OLD"],
      ["A person is 6 months old. Which stage?", "Baby", "Toddler|ms", "Child|ms", "Under one.", "OAK-BIR"]
    ]),
    ctLv(8, "explain", "changes-with-age", [
      ctB("Children reach milestones in play, learning, speech, behaviour and movement.", g5Chain("Childhood", ALL.slice(1, 3), -1, true), F("Children reach milestones in play, learning, speech, behaviour and movement"), [["behaviour", "the way someone acts"]]),
      ctB("In early adulthood people reach full height and gain muscle. Middle age begins at around 40.", g5Chain("Adulthood", ALL.slice(4, 5)), F("In early adulthood people reach full height and gain muscle; middle age begins at around 40"), [["middle age", "begins at around 40"]]),
      ctB("In old age hair can become more grey, hearing and vision can get worse, bones can shrink and muscles lose strength.", g5Chain("Old age", ALL.slice(5)), F("In old age hair can become more grey, hearing and vision can deteriorate, bones can shrink and muscles lose strength and flexibility"), [["deteriorate", "get worse"]])
    ], ctExp("Changes with age", "Fill in the missing word.", [
      ["Adult and elder.", [["In early adulthood people reach full ...", "height", "age|wg", "weight|wg", "Height."], ["In early adulthood people gain ...", "muscle", "teeth|ms", "hair|ms", "Muscle."], ["Middle age begins at around ...", "40", "20|ns", "65|ns", "About 40."], ["Old age is believed to begin at about ...", "65", "40|ns", "20|ns", "About 65."]]],
      ["Old age.", [["In old age hair can become more ...", "grey", "curly|ms", "thick|ms", "Grey."], ["Hearing and vision can ...", "deteriorate", "improve|td", "double|td", "Get worse."], ["Bones can ...", "shrink", "double|td", "grow|td", "Shrink."], ["Muscles lose strength and ...", "flexibility", "colour|wg", "height|wg", "Flexibility."]]]
    ]), [
      ["At about what age does old age begin?", "65", "40|ns", "20|ns", "About 65.", "OAK-OLD"],
      ["At about what age does middle age begin?", "40", "20|ns", "65|ns", "Around 40.", "OAK-ADT"],
      ["What happens to hair in old age?", "It can become more grey", "It always falls out|oc", "It turns brown|ms", "Grey.", "OAK-OLD"],
      ["What can happen to bones in old age?", "They can shrink", "They can double in size|td", "They disappear|oc", "Shrink.", "OAK-OLD"],
      ["What do people reach in early adulthood?", "Full height", "Their first words|ms", "Their first steps|ms", "Full height.", "OAK-ADT"],
      ["What has an adult finished?", "Developing physically and mentally", "Learning for ever|oc", "Using muscles|oc", "Finished developing.", "OAK-ADT"]
    ]),
    ctLv(9, "order", "timeline-in-order", [
      ctB("A timeline puts stages in order from youngest to oldest.", g5Chain("A timeline", ALL), F("A timeline is a good way to record stages of human development"), [["timeline", "a line showing events in order"]]),
      ctB("Milestones in the first year: kick, roll over, crawl, sit up, stand, walk.", g5Chain("Milestones", [C("p-baby", "Kick"), C("p-baby", "Roll over"), C("p-baby", "Sit up"), C("p-toddler", "Walk")]), F("A baby first kicks its legs, then rolls over, crawls, sits up, stands and walks"), [["in order", "one after another"]]),
      ctB("Stages: baby, toddler, child, adolescent, adult and elder.", g5Chain("Stages", ALL), F("The stages of human development in order are baby, toddler, child, adolescent, adult and elder"), [["elder", "a person in old age"]])
    ], ctPrd("Which comes next?", [
      ["A baby has begun to stand.", g5Chain("Stands", [C("p-toddler", "Stands")]), g5Chain("Next", [C("p-toddler", "Walks")]), "Which milestone comes next?", "First steps alone", "Rolling over", "Sitting up", "Stand then walk."],
      ["A person is a child.", g5Chain("Child", ALL.slice(2, 3)), g5Chain("Next", ALL.slice(2, 4), 1), "Which stage is next?", "Adolescent", "Toddler", "Elder", "Child, adolescent."],
      ["A person is an adolescent.", g5Chain("Adolescent", ALL.slice(3, 4)), g5Chain("Next", ALL.slice(3, 5), 1), "Which stage is next?", "Adult", "Child", "Baby", "Adolescent, adult."]
    ]), [
      ["Which order is correct, youngest first?", "Baby, toddler, child, adolescent, adult, elder", "Toddler, baby, child, adolescent, adult, elder|td", "Baby, child, toddler, adult, adolescent, elder|td", "In order.", "OAK-MOR"],
      ["Which comes before adolescent?", "Child", "Adult|td", "Elder|td", "Child.", "OAK-MOR"],
      ["Which comes before elder?", "Adult", "Child|td", "Baby|td", "Adult.", "OAK-MOR"],
      ["Which milestone comes first?", "Kicking legs", "First steps|td", "Standing|td", "Kick first.", "OAK-BIR"],
      ["Which milestone comes just before standing?", "Sitting up", "Walking|td", "Kicking legs|td", "Sit then stand.", "OAK-BIR"],
      ["Which stage comes first on a timeline of a life?", "Baby", "Toddler|td", "Adult|td", "Baby first.", "OAK-MOR"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says a baby grows in the stomach. It grows in the womb.", g5Chain("Womb", [C("p-baby", "Baby", "in the womb")]), F("The baby grows in the womb, not the stomach"), [["mistake", "something wrong"]]),
      ctB("Someone says children grow on their birthday. Growth is gradual and continuous.", g5Chain("Gradual", ALL.slice(0, 3), -1, true), F("Children grow gradually and continuously, not on their birthday"), [["diagnose", "find what is wrong"]]),
      ctB("Someone says an adult is still developing physically and mentally. An adult has finished developing.", g5Chain("Adult", ALL.slice(4, 5)), F("An adult has finished developing physically and mentally"), [["adult", "has finished developing"]])
    ], ctClm([
      ["Fix it: A baby grows in the stomach.", "What is wrong?", "A baby grows in the womb", "Nothing is wrong|fc", "A baby grows in the lungs|oc", "Womb.", "OAK-BIR"],
      ["Fix it: Children grow on their birthday.", "What is wrong?", "Growth is gradual and continuous", "Nothing is wrong|fc", "Children grow only in winter|oc", "Gradual.", "OAK-CHD"],
      ["Fix it: Old age begins at about 40.", "What is wrong?", "Old age is believed to begin at about 65", "Nothing is wrong|fc", "Old age begins at 20|oc", "About 65.", "OAK-OLD"]
    ]), [
      ["A newborn can survive on its own. What is wrong?", "A newborn needs help", "Nothing is wrong|fc", "A newborn needs no milk|oc", "Needs help.", "OAK-BIR"],
      ["A baby grows in the stomach. What is wrong?", "It grows in the womb", "Nothing is wrong|fc", "It grows in the lungs|oc", "Womb.", "OAK-BIR"],
      ["Children grow on their birthday. What is wrong?", "Growth is gradual and continuous", "Nothing is wrong|fc", "Children only grow in winter|oc", "Gradual.", "OAK-CHD"],
      ["All children develop at the same rate. What is wrong?", "Children develop at different rates", "Nothing is wrong|fc", "Only twins differ|oc", "Different.", "OAK-CHD"],
      ["Old age begins at about 40. What is wrong?", "Old age begins at about 65", "Nothing is wrong|fc", "Old age begins at 20|oc", "About 65.", "OAK-OLD"],
      ["A toddler is under one year old. What is wrong?", "A toddler is aged one to three", "Nothing is wrong|fc", "A toddler is aged five to ten|oc", "1 to 3.", "OAK-CHD"]
    ]),
    ctLv(11, "calculate", "work-out-the-ages", [
      ctB("Use the stage ages. Child is 3 to 12, so the stage lasts 12 minus 3 which is 9 years. " + AGES, tpChain(["12 - 3", "= 9 years"]), F("Child 3 to 12 years. " + AGES), [["difference", "how far apart two numbers are"]]),
      ctB("Middle age begins at around 40 and old age at about 65. 65 minus 40 is 25 years. " + AGES, tpChain(["65 - 40", "= 25 years"]), F("Middle age around 40; old age about 65. " + AGES), [["gap", "the years between two ages"]]),
      ctB("A baby is in the womb for about nine months and is then a baby for 12 months. 9 plus 12 is 21 months. " + NOTE, tpChain(["9 + 12", "= 21 months"]), F("About nine months in the womb; a baby is under one year, about 12 months. " + NOTE), [["total", "all together"]])
    ], ctPrd("Work out the years", [
      ["The child stage runs from 3 to 12.", tpChain(["12", "- 3", "?"]), tpChain(["12 - 3", "= 9"]), "How many years does it last?", "9 years", "15 years", "3 years", "12 minus 3."],
      ["Middle age begins at 40 and old age at 65.", tpChain(["65", "- 40", "?"]), tpChain(["65 - 40", "= 25"]), "How many years between?", "25 years", "105 years", "15 years", "65 minus 40."],
      ["Nine months in the womb then 12 months as a baby.", tpChain(["9", "+ 12", "?"]), tpChain(["9 + 12", "= 21"]), "How many months in total?", "21 months", "3 months", "108 months", "9 plus 12."]
    ]), [
      ["The child stage runs from 3 to 12. How many years does it last?", "9", "15|cs", "3|cs", "12 - 3.", "OAK-MOR"],
      ["The adolescent stage runs from 12 to 20. How many years?", "8", "32|cs", "12|cs", "20 - 12.", "OAK-MOR"],
      ["Middle age begins at 40 and old age at 65. How many years between?", "25", "105|cs", "15|cs", "65 - 40.", "OAK-OLD"],
      ["Nine months in the womb then 12 months as a baby. How many months?", "21", "3|cs", "108|cs", "9 + 12.", "OAK-BIR"],
      ["A toddler is 1 to 3. How many years does the toddler stage last?", "2", "4|cs", "3|cs", "3 - 1.", "OAK-MOR"],
      ["Are the month numbers a real measurement of one baby?", "No, they are worked from Oak's stage ages", "Yes, measured|fc", "Yes, one real baby|fc", NOTE, "OAK-BIR"]
    ]),
    ctLv(12, "joined up", "life-from-baby-to-elder", [
      ctB("Humans are mammals. A baby develops in the womb for about nine months and is then born.", g5Chain("Start of life", [C("p-baby", "Baby")]), F("Humans are mammals and develop in the mother's womb for about nine months before birth"), [["mammal", "born alive and fed milk"]]),
      ctB("Babies roll, sit, stand and walk. Toddlers learn to walk. Children reach milestones in play, learning, speech, behaviour and movement.", g5Chain("Early years", ALL.slice(0, 3)), F("Children reach milestones in play, learning, speech, behaviour and movement"), [["milestone", "a skill reached at about a certain age"]]),
      ctB("Adults finish developing. In old age hair can become more grey and muscles lose strength.", g5Chain("Later life", ALL.slice(4)), F("An adult has finished developing; in old age muscles generally lose strength and flexibility"), [["old age", "the last period of life"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Early life.", [["Humans are ...", "mammals", "birds|ms", "insects|ms", "Mammals."], ["A baby grows in the ...", "womb", "stomach|ms", "lungs|ms", "Womb."], ["A baby drinks only ... until about six months", "milk", "water|ms", "juice|ms", "Milk."], ["A human from age three is a ...", "child", "baby|td", "toddler|td", "Child."]]],
      ["Later life.", [["Growth is gradual and ...", "continuous", "sudden|wg", "stopped|wg", "Continuous."], ["Early adults reach full ...", "height", "age|wg", "hair|wg", "Height."], ["Old age begins at about ...", "65", "40|ns", "20|ns", "About 65."], ["To learn about old age, speak to ... people", "elderly", "young|wg", "new|wg", "Elders."]]]
    ]), [
      ["Which order is correct?", "Baby, toddler, child, adolescent, adult, elder", "Adult, child, toddler, baby, adolescent, elder|td", "Toddler, baby, adult, child, elder, adolescent|td", "In order.", "OAK-MOR"],
      ["About how long is a baby in the womb?", "Nine months", "Twelve months|ns", "Three months|ns", "Nine.", "OAK-BIR"],
      ["Which stage begins at about three years?", "Child", "Toddler|ms", "Adult|ms", "3.", "OAK-CHD"],
      ["Which stage is believed to begin at about 65?", "Old age", "Middle age|ms", "Adolescence|ms", "65.", "OAK-OLD"],
      ["Which stage has finished developing physically and mentally?", "Adult", "Child|ms", "Toddler|ms", "Adult.", "OAK-ADT"],
      ["Which words fit? Growth is ...", "gradual and continuous", "sudden on birthdays|oc", "the same for every child|oc", "Gradual.", "OAK-CHD"]
    ])
  ]);
})();
