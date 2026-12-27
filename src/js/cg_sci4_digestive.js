// Science Year 4: The human digestive system (Oak National Academy, Introduction to the human digestive system). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const SRC = [
    S("OAK-DS", "The human digestive system (Year 4): the digestive system breaks down food into small particles that are absorbed into the blood; the oesophagus is a tube that carries food from the mouth to the stomach; stomach acid is a digestive fluid produced by the stomach lining that helps break down food; models can be used to demonstrate and explain things that we are not able to see or experience directly", BASE + "the-human-digestive-system"),
    S("OAK-MJ", "More about the journey of food (Year 4): from the stomach, food moves through the small intestine where digested nutrients are absorbed through the walls; undigested food travels through the large intestine, where remaining water is removed; the intestine is a long tube split into the small and large intestine; digestion starts in the mouth and saliva aids digestion there; the order is mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus; the large intestine removes water from waste food and forms faeces", BASE + "more-about-the-journey-of-food"),
    S("OAK-PH", "Presenting the human digestive system (Year 4): when humans eat food, it travels from the mouth to the toilet through the digestive system; a model of the digestive system matches a bowl to the mouth", BASE + "presenting-the-human-digestive-system"),
    S("OAK-PA", "The parts of the human digestive system (key stage 3 lesson): the rectum is where faeces are stored; lungs are not part of the digestive system", BASE + "the-parts-of-the-human-digestive-system"),
    S("OAK-HD", "How do humans digest food? (Year 4): food enters the stomach after going through the oesophagus; the large intestine deals mostly with waste after nutrients have been absorbed into the bloodstream", "https://thenational.academy/teachers/lessons/how-do-humans-digest-food-60rp4c"),
    S("OAK-EW", "The digestive system explanation writing, first section (Year 4 English): food enters the mouth where it is chewed and mixed with saliva, then travels down the oesophagus into the stomach, where acids and enzymes break down the food; in the mouth, food starts breaking down through chewing", "https://thenational.academy/teachers/programmes/english-primary-ks2/units/the-digestive-system-explanation-writing/lessons/writing-the-first-section-of-an-explanation-text-about-the-digestive-system"),
    S("OAK-EI", "The digestive system explanation writing, introduction (Year 4 English): the stomach breaks down food into small nutrients that the body can use; the small intestine breaks down food and absorbs nutrients; the large intestine absorbs water and passes out any food the body does not need; the oesophagus is a tube that takes food to the stomach", BASE + "writing-the-introduction-of-an-explanation-text-about-the-digestive-system")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const NOTE = "Counted from Oak's list of seven parts, not measured.";

  gkTopic("sci4-digestive", "animals", "Animals including humans", "The human digestive system", SRC, [
    ctLv(1, "recognise", "what-is-the-digestive-system", [
      ctB("When we eat, food goes on a journey through the body. The digestive system breaks the food down into small particles. The body can then take them into the blood.", gkGut("The digestive system", 7, -1, false), F("The digestive system breaks down food into small particles that are absorbed into the blood"), [["digestive system", "the parts that break down food"], ["particles", "very small pieces"]]),
      ctB("Food travels from the mouth to the toilet through the digestive system.", tpChain(["Mouth", "Digestive system", "Toilet"]), F("When humans eat food, it travels from the mouth to the toilet through the digestive system"), [["travels", "moves along"]]),
      ctB("Oak lists seven parts in order: mouth, oesophagus, stomach, small intestine, large intestine, rectum and anus.", T3([["Start", "Mouth"], ["Middle", "Stomach and|intestines"], ["End", "Rectum and anus"]], "Seven parts", ["#2f5fd0", "#17856b", "#8a4a9e"]), F("The seven parts in order are mouth, oesophagus, stomach, small intestine, large intestine, rectum and anus"), [["oesophagus", "the tube from the mouth to the stomach"]])
    ], ctSort("Part of the digestive system?", "Think about the journey of food.", "Part of the digestive system", "Not part of it", [["Stomach", "paper", 0], ["Oesophagus", "paper", 0], ["Small intestine", "paper", 0], ["Large intestine", "paper", 0], ["Lungs", "paper", 1], ["Blood", "water", 1]]), [
      ["What does the digestive system do to food?", "Breaks it down into small particles", "Turns it into stone|fc", "Keeps it whole|fc", "Breaks down.", "OAK-DS"],
      ["Where does food go once it is eaten?", "Through the digestive system", "Straight to the lungs|fc", "Nowhere|fc", "Digestive system.", "OAK-PH"],
      ["How many parts does Oak list from the mouth to the anus?", "Seven", "Five|ns", "Nine|ns", "Seven.", "OAK-MJ"],
      ["Which is part of the digestive system?", "Stomach", "Lungs|wg", "Blood|wg", "Stomach.", "OAK-PA"],
      ["Which word means very small pieces?", "Particles", "Oesophagus|wg", "Rectum|wg", "Particles.", "OAK-DS"],
      ["Where do the small particles go after digestion?", "Into the blood", "Into the lungs|pl", "Into the teeth|pl", "Absorbed into the blood.", "OAK-DS"]
    ]),
    ctLv(2, "observe", "follow-the-food", [
      ctB("Digestion starts in the mouth. Food is chewed and mixed with saliva.", gkGut("Start in the mouth", 1, 0, true), F("Digestion starts in the mouth, and saliva aids digestion there"), [["saliva", "the liquid in the mouth that helps digestion"], ["chewed", "broken up by the teeth"]]),
      ctB("Next the food goes down the oesophagus. This is a tube that carries food from the mouth to the stomach.", gkGut("Down the tube", 2, 1, true), F("The oesophagus is a tube that carries food from the mouth to the stomach"), [["tube", "a long hollow part"]]),
      ctB("The food reaches the stomach. Stomach acid helps to break the food down.", gkGut("Into the stomach", 3, 2, true), F("Stomach acid is a digestive fluid produced by the stomach lining that helps break down food"), [["stomach acid", "a fluid in the stomach that helps break down food"]])
    ], ctPrd("What comes next?", [
      ["Food has just been chewed in the mouth.", tpChain(["Mouth", "?"]), tpChain(["Mouth", "Oesophagus"]), "Where does the food go next?", "Down the oesophagus", "Straight to the toilet", "Into the lungs", "The oesophagus carries food on."],
      ["Food is in the oesophagus.", tpChain(["Oesophagus", "?"]), tpChain(["Oesophagus", "Stomach"]), "Where does the oesophagus take it?", "To the stomach", "Back to the mouth", "To the lungs", "It carries food to the stomach."],
      ["Food is in the stomach.", tpChain(["Stomach", "?"]), tpChain(["Stomach", "Small intestine"]), "Where does the food go after the stomach?", "Into the small intestine", "Back to the mouth", "Into the lungs", "Next is the small intestine."]
    ]), [
      ["Where does digestion start?", "In the mouth", "In the stomach|fc", "In the intestines|fc", "Mouth.", "OAK-MJ"],
      ["Which liquid in the mouth helps digestion?", "Saliva", "Stomach acid|wg", "Water|wg", "Saliva.", "OAK-MJ"],
      ["What is the oesophagus?", "A tube that carries food from the mouth to the stomach", "The place where nutrients are absorbed|wg", "A kind of tooth|wg", "A tube.", "OAK-DS"],
      ["What helps break down food in the stomach?", "Stomach acid", "Saliva|wg", "Water from the large intestine|wg", "Acid.", "OAK-DS"],
      ["Which part comes right after the mouth?", "Oesophagus", "Stomach|td", "Small intestine|td", "Oesophagus.", "OAK-MJ"],
      ["Does food travel from the mouth to the toilet through the digestive system?", "Yes", "No, it stays in the stomach|oc", "No, it goes to the lungs|oc", "Yes.", "OAK-PH"]
    ]),
    ctLv(3, "apply", "jobs-of-the-parts", [
      ctB("In the small intestine, digested nutrients are absorbed through the walls. They pass into the blood.", gkGut("Small intestine", 4, 3, true), F("In the small intestine, digested nutrients are absorbed through the walls"), [["absorbed", "taken in through a wall"], ["nutrients", "the useful parts of food"]]),
      ctB("Food that is not digested goes into the large intestine. The remaining water is removed there.", gkGut("Large intestine", 5, 4, true), F("Undigested food travels through the large intestine, where remaining water is removed"), [["undigested", "not broken down and taken in"]]),
      ctB("The rectum stores faeces. They leave the body through the anus.", gkGut("The end of the journey", 7, 5, true), F("The large intestine forms faeces from waste food, and the rectum is where they are stored"), [["faeces", "the solid waste left after digestion"]])
    ], ctExp("Jobs of the parts", "Match each part to its job.", [
      ["Food on its journey.", [["Digestion starts in the...", "mouth", "stomach|td", "rectum|td", "Mouth."], ["The... carries food to the stomach", "oesophagus", "large intestine|wg", "anus|wg", "Oesophagus."], ["Nutrients are absorbed in the small...", "intestine", "oesophagus|wg", "rectum|wg", "Small intestine."], ["Remaining water is removed in the large...", "intestine", "mouth|wg", "stomach|wg", "Large intestine."]]],
      ["Waste.", [["Faeces are stored in the...", "rectum", "oesophagus|wg", "mouth|wg", "Rectum."], ["Faeces leave the body through the...", "anus", "stomach|wg", "mouth|wg", "Anus."], ["The large intestine forms...", "faeces", "saliva|wg", "acid|wg", "Faeces."], ["Stomach acid helps break down...", "food", "faeces|wg", "saliva|wg", "Food."]]]
    ]), [
      ["What happens in the small intestine?", "Digested nutrients are absorbed through its walls", "Faeces are stored|wg", "Food is chewed|wg", "Absorbed.", "OAK-MJ"],
      ["What is removed in the large intestine?", "Remaining water", "All the nutrients|oc", "Saliva|wg", "Water.", "OAK-MJ"],
      ["Where are faeces stored?", "Rectum", "Stomach|wg", "Oesophagus|wg", "Rectum.", "OAK-PA"],
      ["Where do faeces leave the body?", "Anus", "Mouth|wg", "Stomach|wg", "Anus.", "OAK-MJ"],
      ["What does the large intestine form from waste food?", "Faeces", "Saliva|wg", "Stomach acid|wg", "Faeces.", "OAK-MJ"],
      ["Which liquid helps digestion in the mouth?", "Saliva", "Stomach acid|wg", "Water|wg", "Saliva.", "OAK-MJ"]
    ]),
    ctLv(4, "infer", "why-break-it-down", [
      ctB("Think about it. Food comes in big pieces. The body takes in small particles. So food has to be broken down first.", tpChain(["Big pieces of food", "Broken down", "Small particles"]), F("The digestive system breaks down food into small particles that are absorbed into the blood"), [["break down", "split into smaller pieces"]]),
      ctB("Where does the breaking down start? In the mouth. Chewing breaks the food into smaller bits.", gkGut("Chewing starts it", 1, 0, true), F("In the mouth, food starts breaking down through chewing"), [["chewing", "using the teeth to break up food"]]),
      ctB("The stomach goes on with the job. Stomach acid helps break the food down further.", gkGut("The stomach goes on", 3, 2, true), F("Acids and enzymes in the stomach break down food particles"), [["enzymes", "substances that help break food down"]])
    ], ctPrd("What must happen first?", [
      ["Big pieces of food will not be absorbed into the blood.", tpChain(["Big pieces", "?"]), tpChain(["Big pieces", "Small particles"]), "What has to happen to them?", "They are broken down", "They go straight into the blood", "They are absorbed as they are", "Food is broken down into small particles first."],
      ["A bite of food is in the mouth.", tpChain(["Bite of food", "?"]), tpChain(["Bite of food", "Chewed with saliva"]), "What happens in the mouth?", "It is chewed and mixed with saliva", "It is absorbed into the blood", "It is stored as faeces", "Digestion starts in the mouth."],
      ["Chewed food reaches the stomach.", tpChain(["Chewed food", "Stomach", "?"]), tpChain(["Chewed food", "Stomach", "Acid helps break it down"]), "What helps break it down?", "Stomach acid", "Saliva only", "Water from the large intestine", "Stomach acid helps break down food."]
    ]), [
      ["Why must food be broken down?", "Small particles can be absorbed into the blood", "So it gets bigger|wg", "So it can be kept whole|wg", "Small particles.", "OAK-DS"],
      ["What does chewing do to food?", "Starts to break it down", "Absorbs the nutrients|wg", "Stores it|wg", "Chewing.", "OAK-EW"],
      ["What size are the particles that are absorbed into the blood?", "Small", "Large|wg", "Whole pieces|oc", "Small.", "OAK-DS"],
      ["Which fluid from the stomach lining helps break down food?", "Stomach acid", "Saliva|wg", "Faeces|wg", "Acid.", "OAK-DS"],
      ["Where does food start to break down?", "In the mouth", "In the large intestine|fc", "At the anus|fc", "Mouth.", "OAK-EW"],
      ["What is absorbed through the walls of the small intestine?", "Digested nutrients", "Faeces|wg", "Saliva|wg", "Nutrients.", "OAK-MJ"]
    ]),
    ctLv(5, "evidence", "check-digestion-claims", [
      ctB("Check the claim. Digestion starts in the mouth, not the stomach. Chewing and saliva begin the job.", gkGut("Where it starts", 2, 0, false), F("Digestion starts in the mouth, and saliva aids digestion there"), [["claim", "something someone says is true"]]),
      ctB("The small intestine absorbs the nutrients. The large intestine removes water from waste food.", gkGut("Two intestines", 5, -1, true), F("The large intestine removes water from waste food and forms faeces, while the small intestine absorbs nutrients"), [["waste food", "food the body does not need"]]),
      ctB("Food does not just drop into the stomach. A tube called the oesophagus carries it there.", gkGut("A tube between", 3, 1, true), F("The oesophagus is a tube that takes food to the stomach"), [["carry", "take from one place to another"]])
    ], ctClm([
      ["Digestion: Ana says digestion starts in the stomach.", "Is Ana right?", "No, digestion starts in the mouth", "Yes, nothing happens before the stomach|oc", "Yes, the stomach does it all|oc", "Mouth first.", "OAK-MJ"],
      ["Digestion: Ben says the large intestine absorbs the digested nutrients.", "Is Ben right?", "No, the small intestine absorbs nutrients and the large intestine removes water", "Yes, it does all the absorbing|oc", "Yes, it makes saliva|oc", "Small intestine absorbs.", "OAK-MJ"],
      ["Digestion: Cleo says there is no tube between the mouth and the stomach.", "Is Cleo right?", "No, the oesophagus carries food to the stomach", "Yes, there is no tube|oc", "Yes, the stomach is in the mouth|oc", "Oesophagus.", "OAK-DS"]
    ]), [
      ["Which part absorbs nutrients from food?", "Small intestine", "Large intestine|wg", "Stomach|wg", "Small intestine.", "OAK-MJ"],
      ["Which part removes water from waste food?", "Large intestine", "Small intestine|wg", "Mouth|wg", "Large intestine.", "OAK-MJ"],
      ["True or false: digestion starts in the stomach.", "False, it starts in the mouth", "True|oc", "True, but only for liquids|oc", "Mouth.", "OAK-MJ"],
      ["Is there a tube between the mouth and the stomach?", "Yes, the oesophagus", "No|oc", "Yes, the rectum|wg", "Oesophagus.", "OAK-DS"],
      ["Which statement about the large intestine is correct?", "It removes remaining water from undigested food", "It makes saliva|wg", "It absorbs most nutrients|oc", "Water.", "OAK-MJ"],
      ["What starts to happen to food when it is chewed?", "It starts breaking down", "It is absorbed into the blood|oc", "It becomes faeces|oc", "Breaks down.", "OAK-EW"]
    ]),
    ctLv(6, "compare", "small-or-large-intestine", [
      ctB("The intestine is one long tube. It is split into two parts, the small intestine and the large intestine.", gkGut("Two intestines", 5, 3, false), F("The intestine is a long tube split into the small and large intestine"), [["intestine", "the long tube after the stomach"]]),
      ctB("The small intestine comes first. Food from the stomach moves through it.", gkGut("Small intestine first", 4, 3, true), F("From the stomach, food moves through the small intestine"), [["moves through", "travels along inside"]]),
      ctB("The large intestine comes next. It deals mostly with waste after the nutrients have been absorbed.", gkGut("Large intestine next", 5, 4, true), F("The large intestine deals mostly with waste after nutrients have been absorbed into the bloodstream"), [["bloodstream", "the blood moving around the body"]])
    ], ctSort("Small or large intestine?", "Which job belongs to which part?", "Small intestine", "Large intestine", [["Absorbs nutrients", "paper", 0], ["Nutrients pass through its walls", "water", 0], ["Food arrives from the stomach", "paper", 0], ["Removes remaining water", "water", 1], ["Forms faeces", "paper", 1], ["Deals with waste after nutrients are absorbed", "paper", 1]]), [
      ["Which comes first, the small or the large intestine?", "The small intestine", "The large intestine|td", "They are the same part|oc", "Small first.", "OAK-MJ"],
      ["Which intestine absorbs nutrients through its walls?", "Small intestine", "Large intestine|wg", "Neither|oc", "Small intestine.", "OAK-MJ"],
      ["Which intestine forms faeces?", "Large intestine", "Small intestine|wg", "Neither|oc", "Large intestine.", "OAK-MJ"],
      ["What do the small and large intestine make together?", "One long tube called the intestine", "Two separate stomachs|oc", "A pair of lungs|wg", "One tube.", "OAK-MJ"],
      ["Which intestine mostly deals with waste?", "Large intestine", "Small intestine|wg", "Both do exactly the same job|oc", "Large intestine.", "OAK-HD"],
      ["Where does digestion start?", "In the mouth", "In the stomach|fc", "In the intestines|fc", "Mouth.", "OAK-MJ"]
    ]),
    ctLv(7, "classify", "which-part", [
      ctB("Now match jobs to parts. The mouth chews food and mixes it with saliva.", gkGut("The mouth", 1, 0, true), F("Food is chewed and mixed with saliva in the mouth"), [["mix", "stir together"]]),
      ctB("The oesophagus is a tube. The stomach is where acid helps break food down into small nutrients the body can use.", gkGut("Tube and stomach", 3, -1, true), F("The stomach breaks down food into small nutrients that the body can use"), [["nutrients", "the useful parts of food"]]),
      ctB("The small intestine absorbs nutrients. The large intestine removes water and passes out food the body does not need.", gkGut("All the jobs", 7, -1, true), F("The large intestine absorbs water and passes out any food the body does not need"), [["passes out", "lets leave the body"]])
    ], ctPrd("Which part is it?", [
      ["A tube that carries food from the mouth to the stomach.", gkGut("Which part?", 3, -1, false), gkGut("The oesophagus", 3, 1, false), "Which part is it?", "Oesophagus", "Rectum", "Anus", "The oesophagus carries food to the stomach."],
      ["Digested nutrients are absorbed through its walls.", gkGut("Which part?", 5, -1, false), gkGut("The small intestine", 5, 3, false), "Which part has these walls?", "Small intestine", "Stomach", "Mouth", "The small intestine absorbs nutrients."],
      ["It stores faeces before they leave the body.", gkGut("Which part?", 7, -1, false), gkGut("The rectum", 7, 5, false), "Which part stores them?", "Rectum", "Oesophagus", "Mouth", "The rectum stores faeces."]
    ]), [
      ["Which part is a tube that carries food to the stomach?", "Oesophagus", "Rectum|wg", "Anus|wg", "Oesophagus.", "OAK-DS"],
      ["Which part stores faeces until they leave the body?", "Rectum", "Stomach|wg", "Mouth|wg", "Rectum.", "OAK-PA"],
      ["Which part do nutrients mostly pass through into the blood?", "Small intestine", "Large intestine|wg", "Mouth|wg", "Small intestine.", "OAK-MJ"],
      ["Which part has stomach acid?", "Stomach", "Mouth|wg", "Anus|wg", "Stomach.", "OAK-DS"],
      ["Which part is the last on Oak's list?", "Anus", "Rectum|td", "Large intestine|td", "Anus.", "OAK-MJ"],
      ["Which intestine removes water from waste?", "Large intestine", "Small intestine|wg", "Neither|oc", "Large intestine.", "OAK-MJ"]
    ]),
    ctLv(8, "explain", "the-whole-journey", [
      ctB("Put the story together. Food is chewed in the mouth. It goes down the oesophagus into the stomach.", tpChain(["Mouth", "Oesophagus", "Stomach"]), F("Food enters the stomach after going through the oesophagus"), [["enters", "goes into"]]),
      ctB("Then it moves through the small intestine. The nutrients are absorbed and pass into the blood.", tpChain(["Stomach", "Small intestine", "Blood"]), F("In the small intestine, digested nutrients are absorbed through the walls and into the blood"), [["bloodstream", "the blood moving around the body"]]),
      ctB("What is left goes to the large intestine. Water is removed and faeces are formed.", tpChain(["Large intestine", "Water removed", "Faeces"]), F("The large intestine removes water from waste food and forms faeces"), [["formed", "made"]])
    ], ctExp("Explain the journey", "Say what happens at each step.", [
      ["From the mouth to the stomach.", [["Food is chewed and mixed with...", "saliva", "acid|wg", "faeces|wg", "Saliva."], ["Then it goes down the...", "oesophagus", "rectum|wg", "anus|wg", "Oesophagus."], ["Then it reaches the...", "stomach", "mouth|td", "anus|td", "Stomach."], ["Stomach acid helps... the food", "break down", "hide|wg", "store|wg", "Break down."]]],
      ["From the stomach to the anus.", [["Nutrients are absorbed in the small...", "intestine", "oesophagus|wg", "mouth|wg", "Small intestine."], ["Nutrients pass into the...", "blood", "mouth|wg", "saliva|wg", "Blood."], ["The large intestine removes remaining...", "water", "nutrients|wg", "saliva|wg", "Water."], ["Waste leaves the body through the...", "anus", "mouth|wg", "stomach|wg", "Anus."]]]
    ]), [
      ["What enters the stomach after going through the oesophagus?", "Food", "Faeces|wg", "Saliva only|wg", "Food.", "OAK-HD"],
      ["Where do absorbed nutrients end up?", "In the blood", "In the rectum|wg", "In the mouth|wg", "Blood.", "OAK-HD"],
      ["What helps start digestion in the mouth?", "Chewing and saliva", "Stomach acid|wg", "Water from the large intestine|wg", "Chewing and saliva.", "OAK-EW"],
      ["What is left after nutrients are absorbed?", "Waste food", "Only water|oc", "New saliva|wg", "Waste food.", "OAK-HD"],
      ["Which part lets faeces leave the body?", "Anus", "Mouth|wg", "Stomach|wg", "Anus.", "OAK-MJ"],
      ["Which tube takes food from the mouth to the stomach?", "Oesophagus", "Rectum|wg", "Anus|wg", "Oesophagus.", "OAK-DS"]
    ]),
    ctLv(9, "order", "put-in-order", [
      ctB("Say the first three parts in order. Mouth, oesophagus, stomach.", tpChain(["Mouth", "Oesophagus", "Stomach"]), F("Oak lists the first three parts as mouth, oesophagus and stomach"), [["in order", "one after the other"]]),
      ctB("Then come the intestines. The small intestine, then the large intestine.", tpChain(["Stomach", "Small intestine", "Large intestine"]), F("After the stomach, food moves through the small intestine and then the large intestine"), [["after", "next in the order"]]),
      ctB("Last come the rectum and the anus.", tpChain(["Large intestine", "Rectum", "Anus"]), F("Oak lists the rectum before the anus at the end of the digestive system"), [["last", "at the end"]])
    ], ctPrd("What comes next?", [
      ["Stomach, small intestine, and then?", tpChain(["Stomach", "Small intestine", "?"]), tpChain(["Stomach", "Small intestine", "Large intestine"]), "What comes next?", "Large intestine", "Mouth", "Rectum", "Large intestine."],
      ["Large intestine, rectum, and then?", tpChain(["Large intestine", "Rectum", "?"]), tpChain(["Large intestine", "Rectum", "Anus"]), "What comes next?", "Anus", "Mouth", "Stomach", "Anus."],
      ["Mouth, oesophagus, and then?", tpChain(["Mouth", "Oesophagus", "?"]), tpChain(["Mouth", "Oesophagus", "Stomach"]), "What comes next?", "Stomach", "Anus", "Rectum", "Stomach."]
    ]), [
      ["What comes straight after the stomach?", "Small intestine", "Large intestine|td", "Rectum|td", "Small intestine.", "OAK-MJ"],
      ["What comes straight after the large intestine?", "Rectum", "Anus|td", "Small intestine|td", "Rectum.", "OAK-MJ"],
      ["What is the very last part on Oak's list?", "Anus", "Mouth|td", "Rectum|td", "Anus.", "OAK-MJ"],
      ["What is the very first part on Oak's list?", "Mouth", "Stomach|td", "Oesophagus|td", "Mouth.", "OAK-MJ"],
      ["Which is the correct order?", "Mouth, oesophagus, stomach", "Stomach, mouth, oesophagus|td", "Oesophagus, stomach, mouth|td", "Mouth first.", "OAK-MJ"],
      ["Where do absorbed nutrients go?", "Into the blood", "Into the mouth|pl", "Into the anus|pl", "Blood.", "OAK-DS"]
    ]),
    ctLv(10, "diagnose", "check-the-model", [
      ctB("Models can show us things we cannot see or feel directly inside the body. Scientists use them to explain the digestive system.", T3([["Real thing", "Inside the body"], ["Model", "Helps us explain it"]], "Model", ["#2f5fd0", "#c8761f"]), F("Models can be used to demonstrate and explain things that we are not able to see or experience directly"), [["model", "a copy that shows how something works"]]),
      ctB("In one model a bowl stands for the mouth.", T3([["Bowl", "Stands for|the mouth"], ["Mouth", "In the body"]], "Match", ["#17856b", "#8a4a9e"]), F("In Oak's model of the digestive system, a bowl matches the mouth"), [["stands for", "is used to show"]]),
      ctB("Oak has a lesson on presenting the digestive system. It uses a model made from everyday equipment.", tpChain(["Everyday equipment", "Model", "Explains digestion"]), F("Oak's lesson on presenting the human digestive system uses a model of it"), [["equipment", "the things used for a job"]])
    ], ctClm([
      ["Model: Ana says the bowl in a model really is a mouth.", "Is Ana right?", "No, the bowl stands for the mouth in the model", "Yes, it is a real mouth|oc", "Yes, it can chew|oc", "It stands for it.", "OAK-PH"],
      ["Model: Ben says models help us explain things inside the body that we cannot see.", "Is Ben right?", "Yes, models can explain things we cannot see directly", "No, models never help|oc", "No, only real organs help|oc", "Models explain.", "OAK-DS"],
      ["Digestion: Cleo says the rectum is where nutrients are absorbed.", "Is Cleo right?", "No, the rectum stores faeces and the small intestine absorbs nutrients", "Yes, it absorbs nutrients|oc", "Yes, it is the first part|oc", "Rectum stores.", "OAK-PA"]
    ]), [
      ["What stands for the mouth in Oak's model?", "A bowl", "A pencil|ms", "A ruler|ms", "A bowl.", "OAK-PH"],
      ["What can models help us explain?", "Things we cannot see or experience directly", "Only things we can touch|oc", "Nothing at all|oc", "Explain.", "OAK-DS"],
      ["Is a model exactly the same as the real digestive system?", "No, it stands for it", "Yes, always|oc", "Yes, it digests food for real|oc", "It stands for it.", "OAK-PH"],
      ["In the real body, which part holds faeces before the anus?", "Rectum", "Stomach|wg", "Mouth|wg", "Rectum.", "OAK-PA"],
      ["Where are nutrients absorbed in the real body?", "Small intestine", "Rectum|wg", "Mouth|wg", "Small intestine.", "OAK-MJ"],
      ["Which part comes last, after the rectum?", "Anus", "Mouth|td", "Stomach|td", "Anus.", "OAK-MJ"]
    ]),
    ctLv(11, "calculate", "count-the-parts", [
      ctB("Count the parts on Oak's list. There are seven, from the mouth to the anus.", tpChain(["Mouth to anus", "7 parts"]), F("Oak's list from the mouth to the anus has seven parts"), [["count", "find how many"]]),
      ctB("The first three are the mouth, oesophagus and stomach. So 7 minus 3 is 4 parts after the stomach.", tpChain(["7 parts", "minus 3", "4 parts"]), F("The mouth, oesophagus and stomach are the first three of the seven parts"), [["minus", "take away"]]),
      ctB("The intestine is split into 2 parts. 7 minus 2 is 5 parts that are not intestines.", tpChain(["7 parts", "minus 2", "5 others"]), F("The intestine is split into the small and large intestine, two of the seven parts"), [["split", "divided"]])
    ], ctPrd("Count the parts", [
      ["The list has 7 parts. The first 3 are mouth, oesophagus and stomach.", tpChain(["7", "minus 3", "?"]), tpChain(["7 - 3", "= 4"]), "How many parts come after the stomach?", "4", "10", "3", "7 minus 3 is 4."],
      ["The intestine is 2 of the 7 parts.", tpChain(["7", "minus 2", "?"]), tpChain(["7 - 2", "= 5"]), "How many parts are not intestines?", "5", "9", "2", "7 minus 2 is 5."],
      ["The rectum and anus are the last 2 parts. The large intestine is just before them.", tpChain(["Last 2", "plus 1", "?"]), tpChain(["2 + 1", "= 3"]), "How many parts is that altogether?", "3", "2", "4", "2 plus 1 is 3."]
    ]), [
      ["Oak lists 7 parts. 3 come before the small intestine. How many come from the small intestine onwards?", "4", "10|cs", "3|cs", "7 - 3.", "OAK-MJ"],
      ["The intestine has 2 parts out of 7. How many parts are not intestines?", "5", "9|cs", "2|cs", "7 - 2.", "OAK-MJ"],
      ["How many parts are on Oak's list from mouth to anus?", "Seven", "Five|ns", "Nine|ns", "Seven.", "OAK-MJ"],
      ["The rectum and the anus are 2 of the 7 parts. How many parts are left?", "5", "9|cs", "2|cs", "7 - 2.", "OAK-MJ"],
      ["Do these counts measure a real person's gut?", "No, they only count the parts on Oak's list", "Yes, they measure it|fc", "Yes, from a scan|fc", NOTE, "OAK-MJ"],
      ["Where are nutrients absorbed in a person?", "Small intestine", "Rectum|wg", "Mouth|wg", "Small intestine.", "OAK-MJ"]
    ]),
    ctLv(12, "joined up", "the-whole-system", [
      ctB("Put it all together. The digestive system starts in the mouth and ends at the anus, where waste leaves the body.", gkGut("The whole system", 7, -1, true), F("The digestive system starts in the mouth and ends at the anus as food leaves the body"), [["system", "parts that work together"]]),
      ctB("Along the way food is chewed, broken down and absorbed. Small particles pass into the blood.", tpChain(["Chewed", "Broken down", "Absorbed"]), F("The digestive system breaks down food into small particles that are absorbed into the blood"), [["absorbed", "taken in through a wall"]]),
      ctB("The mouth is the start. Chewing breaks food down and saliva helps.", tpChain(["Teeth chew", "Saliva helps", "Food moves on"]), F("In the mouth, food starts breaking down through chewing"), [["start", "the first step"]])
    ], ctExp("The whole system", "Mouth to anus.", [
      ["Starting and breaking down.", [["Digestion starts in the...", "mouth", "stomach|td", "rectum|td", "Mouth."], ["Food starts breaking down through...", "chewing", "singing|wg", "sleeping|wg", "Chewing."], ["Stomach acid helps break down...", "food", "saliva|wg", "faeces|wg", "Food."], ["The digestive system breaks food into small...", "particles", "mountains|wg", "buildings|wg", "Particles."]]],
      ["Absorbing and leaving.", [["Nutrients are absorbed in the small...", "intestine", "oesophagus|wg", "mouth|wg", "Small intestine."], ["The large intestine removes remaining...", "water", "nutrients|wg", "saliva|wg", "Water."], ["Faeces are stored in the...", "rectum", "mouth|wg", "stomach|wg", "Rectum."], ["Faeces leave the body through the...", "anus", "mouth|wg", "stomach|wg", "Anus."]]]
    ]), [
      ["What is the digestive system?", "The parts that break food down into small particles", "The parts that pump blood|wg", "The parts that help us breathe|wg", "Breaks food down.", "OAK-DS"],
      ["What does the oesophagus do?", "Carries food to the stomach", "Stores faeces|wg", "Removes water|wg", "Carries food.", "OAK-DS"],
      ["Which fluid helps break down food in the stomach?", "Stomach acid", "Saliva|wg", "Water|wg", "Acid.", "OAK-DS"],
      ["Which part removes remaining water from waste?", "Large intestine", "Small intestine|wg", "Mouth|wg", "Large intestine.", "OAK-MJ"],
      ["Which part stores faeces?", "Rectum", "Stomach|wg", "Oesophagus|wg", "Rectum.", "OAK-PA"],
      ["Where do nutrients go after they are absorbed?", "Into the blood", "Back to the mouth|pl", "Into the rectum|pl", "Blood.", "OAK-DS"]
    ])
  ]);
})();
