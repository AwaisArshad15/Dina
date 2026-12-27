// Science Year 4: Teeth and what they do (Oak National Academy, Introduction to the human digestive system). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const SRC = [
    S("OAK-TT", "Types of teeth (Year 4): incisors are sharp, flat teeth found at the front of the mouth; canines are slightly pointed teeth at the sides of the mouth, used for tearing food; molars are the third main type", BASE + "types-of-teeth"),
    S("OAK-FT", "The functions of teeth (Year 4): the three main types of teeth in humans are incisors, canines and molars; incisors are sharp and flat and cut and bite food; canines are sharp and more pointed and rip and tear food; molars are wide and bumpy and chew and grind food", BASE + "the-functions-of-teeth"),
    S("OAK-DT", "Different teeth for different food (Year 4): pupils identify which teeth are used to eat different types of food; incisors are flat, smooth and almost rectangular, canines are sharp and pointed, molars are wide, flat and bumpy", BASE + "different-teeth-for-different-food"),
    S("OAK-CHO", "Carnivore, herbivore and omnivore teeth, non-statutory (Year 4): some children may think that all animals' teeth are the same, that all herbivores only have molars, and that all carnivores only have canines and incisors", BASE + "carnivore-herbivore-and-omnivore-teeth-non-statutory"),
    S("OAK-HT", "Healthy teeth (Year 4 RSHE): different types of teeth include incisors, canines, premolars and molars; molars are large teeth at the back of the mouth used for grinding, with 12 in total and three in each quadrant; there are eight premolars, two in each quadrant; premolars are slightly pointed like canines so they help tear food and are large enough to help grind it; all the different types of teeth work together to help break down food and it is important to keep them healthy", BASE + "healthy-teeth"),
    S("OAK-LAT", "Looking after our teeth: plan and do, non-statutory (Year 4): pupils investigate what damages teeth and how to look after them; scientists make predictions before they carry out an investigation", BASE + "looking-after-our-teeth-plan-and-do-non-statutory"),
    S("OAK-EW", "The digestive system explanation writing, first section (Year 4 English): food enters the mouth where it is chewed and mixed with saliva, then travels down the oesophagus into the stomach, where acids and enzymes break down the food; in the mouth, food starts breaking down through chewing", "https://thenational.academy/teachers/programmes/english-primary-ks2/units/the-digestive-system-explanation-writing/lessons/writing-the-first-section-of-an-explanation-text-about-the-digestive-system")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const T = function (cap, kinds, hl, fn) { return gkTeeth(cap, kinds, hl, fn); };
  const M3 = ["incisor", "canine", "molar"], M4 = ["incisor", "canine", "premolar", "molar"];

  gkTopic("sci4-teeth", "animals", "Animals including humans", "Teeth and what they do", SRC, [
    ctLv(1, "recognise", "name-the-teeth", [
      ctB("Humans have different types of teeth. Three main types are incisors, canines and molars.", T("Three main types", M3, null, false), F("The three main types of teeth in humans are incisors, canines and molars"), [["incisor", "a flat tooth at the front"], ["canine", "a pointed tooth beside the front teeth"], ["molar", "a wide, bumpy tooth"]]),
      ctB("Incisors are the flat teeth at the front of the jaw.", T("Incisors", ["incisor"], "incisor", false), F("Incisors are sharp, flat teeth found at the front of the mouth"), [["jaw", "the bone that holds the teeth"]]),
      ctB("Canines are the pointed teeth either side of the front teeth.", T("Canines", ["incisor", "canine"], "canine", false), F("Canines are slightly pointed teeth at the sides of the mouth, used for tearing food"), [["pointed", "narrowing to a tip"]])
    ], ctSort("Incisor or canine?", "Think about shape and place.", "Incisors", "Canines", [["Flat teeth at the front of the jaw", "paper", 0], ["Sharp and flat", "paper", 0], ["Smooth and almost rectangular", "paper", 0], ["Pointed teeth either side of the front teeth", "paper", 1], ["Sharp and pointed", "paper", 1], ["Slightly pointed teeth at the sides", "paper", 1]]), [
      ["What is the name of the flat teeth at the front of the jaw?", "Incisors", "Canines|wg", "Molars|wg", "Incisors.", "OAK-TT"],
      ["What is the name of the pointed teeth either side of the front teeth?", "Canines", "Incisors|wg", "Molars|wg", "Canines.", "OAK-TT"],
      ["Which is one of the three main types of teeth in humans?", "Molars", "Fangs|wg", "Felines|wg", "Molars.", "OAK-FT"],
      ["Where are incisors found?", "At the front of the mouth", "At the back of the mouth|pl", "Only on the tongue|pl", "Front.", "OAK-TT"],
      ["Which teeth are slightly pointed and used for tearing food?", "Canines", "Incisors|wg", "Molars|wg", "Canines.", "OAK-TT"],
      ["Are all human teeth the same shape?", "No, there are different types", "Yes, all the same|oc", "Yes, only the size changes|oc", "Different types.", "OAK-TT"]
    ]),
    ctLv(2, "observe", "tooth-shapes", [
      ctB("Look at the shapes. Incisors are flat, smooth and almost rectangular.", T("Incisor shape", ["incisor"], "incisor", false), F("Incisors are flat, smooth and almost rectangular teeth"), [["rectangular", "shaped like a rectangle"]]),
      ctB("Canines are sharp and pointed.", T("Canine shape", ["canine"], "canine", false), F("Canines are sharp and pointed teeth"), [["sharp", "with a thin edge or point"]]),
      ctB("Molars are wide, flat and bumpy.", T("Molar shape", ["molar"], "molar", false), F("Molars are wide, flat and bumpy teeth"), [["bumpy", "with small bumps"]])
    ], ctSort("Molar or not?", "Look at the shape.", "Molars", "Other teeth", [["Wide, flat and bumpy", "paper", 0], ["Large teeth at the back of the mouth", "paper", 0], ["A wide top with bumps", "paper", 0], ["Flat, smooth and almost rectangular", "paper", 1], ["Sharp and pointed", "paper", 1], ["Sharp and flat at the front", "paper", 1]]), [
      ["Which teeth are wide, flat and bumpy?", "Molars", "Canines|wg", "Incisors|wg", "Molars.", "OAK-DT"],
      ["Which teeth are sharp and pointed?", "Canines", "Molars|wg", "Incisors|wg", "Canines.", "OAK-DT"],
      ["Which teeth are flat, smooth and almost rectangular?", "Incisors", "Canines|wg", "Molars|wg", "Incisors.", "OAK-DT"],
      ["Which word describes the top of a molar?", "Bumpy", "Pointed|wg", "Smooth|wg", "Bumpy.", "OAK-DT"],
      ["Which tooth is the widest of the three main types?", "Molar", "Canine|wg", "Incisor|wg", "Molar.", "OAK-DT"],
      ["What is the name of the flat teeth at the front of the jaw?", "Incisors", "Canines|wg", "Molars|wg", "Incisors.", "OAK-TT"]
    ]),
    ctLv(3, "apply", "jobs-of-teeth", [
      ctB("Incisors cut and bite food.", T("Incisors cut", M3, "incisor", true), F("Incisors are sharp and flat, and are used to cut and bite food"), [["cut", "slice through"]]),
      ctB("Canines rip and tear food.", T("Canines tear", M3, "canine", true), F("Canines are sharp and more pointed, and are used to rip and tear food"), [["tear", "pull apart"]]),
      ctB("Molars chew and grind food.", T("Molars grind", M3, "molar", true), F("Molars are wide and bumpy, and are used to chew and grind food"), [["grind", "crush into small pieces"]])
    ], ctExp("Teeth and their jobs", "Match the tooth to its job.", [
      ["Jobs.", [["Incisors are used to...", "cut and bite", "rip and tear|wg", "chew and grind|wg", "Cut and bite."], ["Canines are used to...", "rip and tear", "cut and bite|wg", "chew and grind|wg", "Rip and tear."], ["Molars are used to...", "chew and grind", "cut and bite|wg", "rip and tear|wg", "Chew and grind."], ["The flat front teeth are the...", "incisors", "molars|wg", "canines|wg", "Incisors."]]],
      ["Shapes and jobs.", [["The sharp, pointed teeth are the...", "canines", "incisors|wg", "molars|wg", "Canines."], ["The wide, bumpy teeth are the...", "molars", "canines|wg", "incisors|wg", "Molars."], ["The teeth used to tear are the...", "canines", "molars|wg", "incisors|wg", "Canines."], ["The teeth used to grind are the...", "molars", "incisors|wg", "canines|wg", "Molars."]]]
    ]), [
      ["What do incisors do?", "Cut and bite food", "Rip and tear food|wg", "Chew and grind food|wg", "Cut and bite.", "OAK-FT"],
      ["What do canines do?", "Rip and tear food", "Cut and bite food|wg", "Chew and grind food|wg", "Rip and tear.", "OAK-FT"],
      ["What do molars do?", "Chew and grind food", "Cut and bite food|wg", "Rip and tear food|wg", "Chew and grind.", "OAK-FT"],
      ["Which teeth are used to grind food?", "Molars", "Incisors|wg", "Canines|wg", "Molars.", "OAK-FT"],
      ["Which teeth are used to cut food?", "Incisors", "Molars|wg", "Canines|wg", "Incisors.", "OAK-FT"],
      ["Which teeth have a wide, bumpy top?", "Molars", "Canines|wg", "Incisors|wg", "Molars.", "OAK-DT"]
    ]),
    ctLv(4, "infer", "which-tooth-for-which-food", [
      ctB("Different teeth are used to eat different foods. We can work out which tooth by thinking about its job.", T("Which tooth?", M3, null, true), F("Pupils identify which teeth are used to eat different types of food"), [["identify", "work out what something is"]]),
      ctB("To bite a piece off a snack you need to cut and bite. That is the job of an incisor.", tpChain(["Bite a piece off", "Cut and bite", "Incisors"]), F("Incisors are used to cut and bite food"), [["bite", "cut with the teeth"]]),
      ctB("To tear a tough piece you need to rip and tear. To crush food into small pieces you need to chew and grind.", T3([["Rip and tear", "Canines"], ["Chew and grind", "Molars"]], "Jobs", ["#c8761f", "#2f5fd0"]), F("Canines rip and tear food, and molars chew and grind food"), [["crush", "squash into small pieces"]])
    ], ctPrd("Which tooth would you use?", [
      ["You bite a small piece off something.", tpChain(["Bite a piece", "?"]), tpChain(["Bite a piece", "Incisors"]), "Which teeth cut and bite?", "Incisors", "Molars", "Canines", "Incisors cut and bite."],
      ["You tear a tough piece of something.", tpChain(["Tear it", "?"]), tpChain(["Tear it", "Canines"]), "Which teeth rip and tear?", "Canines", "Incisors", "Molars", "Canines rip and tear."],
      ["You chew food before it goes down.", tpChain(["Chew it", "?"]), tpChain(["Chew it", "Molars"]), "Which teeth chew and grind?", "Molars", "Canines", "Incisors", "Molars chew and grind."]
    ]), [
      ["Which teeth would you use to bite a piece off food?", "Incisors", "Molars|wg", "Canines|wg", "Cut and bite.", "OAK-FT"],
      ["Which teeth would you use to tear food?", "Canines", "Incisors|wg", "Molars|wg", "Rip and tear.", "OAK-FT"],
      ["Which teeth crush and chew food at the back?", "Molars", "Canines|wg", "Incisors|wg", "Chew and grind.", "OAK-FT"],
      ["What can you work out about a tooth by looking at its shape?", "What job it does", "How old it is|wg", "What colour it is|wg", "Shape and job.", "OAK-DT"],
      ["A tooth is sharp and pointed. What is its job?", "Rip and tear food", "Chew and grind food|wg", "Cut and bite food|wg", "Canine.", "OAK-DT"],
      ["What do molars do?", "Chew and grind food", "Cut and bite food|wg", "Rip and tear food|wg", "Chew and grind.", "OAK-FT"]
    ]),
    ctLv(5, "evidence", "check-teeth-claims", [
      ctB("Check the claim. Not all animals have the same teeth as humans. Oak lists this as a common mistake.", T3([["Humans", "Incisors, canines|and molars"], ["Other animals", "Teeth can differ"]], "Not the same", ["#2f5fd0", "#c8761f"]), F("Oak lists 'all animals' teeth are the same' as a common mistake pupils may make"), [["claim", "something someone says is true"]]),
      ctB("Two more mistakes: that herbivores only have molars, and that carnivores only have canines and incisors.", T3([["Herbivore", "Not only molars"], ["Carnivore", "Not only canines|and incisors"]], "Not so simple", ["#17856b", "#8a4a9e"]), F("Oak warns pupils may think herbivores only have molars and carnivores only have canines and incisors"), [["herbivore", "an animal that eats only plants"], ["carnivore", "an animal that eats other animals"]]),
      ctB("So look at the shape and the job of each tooth, not just the name of the animal.", T("Shape and job", M3, null, true), F("Incisors are flat, canines are sharp and pointed and molars are wide, flat and bumpy"), [["evidence", "facts that show something is true"]])
    ], ctClm([
      ["Teeth: Ana says all animals have the same teeth as humans.", "Is Ana right?", "No, animals' teeth are not all the same", "Yes, all the same|oc", "Yes, only the colour changes|oc", "Not all the same.", "OAK-CHO"],
      ["Teeth: Ben says herbivores only have molars.", "Is Ben right?", "No, that is a common mistake", "Yes, always|oc", "Yes, they have no other teeth|oc", "A mistake.", "OAK-CHO"],
      ["Teeth: Cleo says canines are the wide, bumpy teeth.", "Is Cleo right?", "No, canines are sharp and pointed and molars are wide and bumpy", "Yes, canines are wide and bumpy|oc", "Yes, canines are flat and rectangular|oc", "Molars are bumpy.", "OAK-DT"]
    ]), [
      ["Are all animals' teeth the same?", "No", "Yes|oc", "Yes, but only in size|oc", "Not the same.", "OAK-CHO"],
      ["Do herbivores have only molars?", "No, that is a common mistake", "Yes, always|oc", "Yes, they have no other teeth|oc", "A mistake.", "OAK-CHO"],
      ["Do carnivores have only canines and incisors?", "No, that is a common mistake", "Yes, always|oc", "Yes, they have no molars at all|oc", "A mistake.", "OAK-CHO"],
      ["Which teeth are sharp and pointed?", "Canines", "Molars|wg", "Incisors|wg", "Canines.", "OAK-DT"],
      ["How can you tell what a tooth does?", "Look at its shape", "Look at its colour|wg", "Count the animals|wg", "Shape.", "OAK-DT"],
      ["A tooth is wide and bumpy. What is its job?", "Chew and grind food", "Rip and tear food|wg", "Cut and bite food|wg", "Molar.", "OAK-FT"]
    ]),
    ctLv(6, "compare", "incisor-or-molar", [
      ctB("Compare incisors and molars. Incisors are at the front of the mouth. Molars are large teeth at the back.", T("Front and back", ["incisor", "molar"], null, true), F("Incisors are at the front of the mouth and molars are large teeth at the back of the mouth"), [["compare", "say how things are alike and different"]]),
      ctB("Incisors are sharp and flat. Molars are wide and bumpy.", T3([["Incisors", "Sharp and flat"], ["Molars", "Wide and bumpy"]], "Shape", ["#2f5fd0", "#c8761f"]), F("Incisors are sharp and flat, while molars are wide and bumpy"), [["shape", "the outline of something"]]),
      ctB("Incisors cut and bite. Molars chew and grind.", T3([["Incisors", "Cut and bite"], ["Molars", "Chew and grind"]], "Job", ["#2f5fd0", "#c8761f"]), F("Incisors cut and bite food, while molars chew and grind food"), [["job", "what something does"]])
    ], ctSort("Incisor or molar?", "Which tooth does each clue describe?", "Incisors", "Molars", [["Cut and bite", "paper", 0], ["Chew and grind", "paper", 1], ["Sharp and flat", "paper", 0], ["Wide and bumpy", "paper", 1], ["At the front of the mouth", "paper", 0], ["At the back of the mouth", "paper", 1]]), [
      ["Which teeth are at the front of the mouth?", "Incisors", "Molars|pl", "Canines only|oc", "Front.", "OAK-TT"],
      ["Which teeth are at the back of the mouth?", "Molars", "Incisors|pl", "Canines|pl", "Back.", "OAK-HT"],
      ["Which teeth cut and bite food?", "Incisors", "Molars|wg", "Neither|oc", "Incisors.", "OAK-FT"],
      ["Which pair is matched correctly?", "Molars and chewing and grinding", "Incisors and chewing and grinding|wg", "Molars and cutting and biting|wg", "Molars grind.", "OAK-FT"],
      ["Which are wide and bumpy, incisors or molars?", "Molars", "Incisors|wg", "Neither|oc", "Molars.", "OAK-DT"],
      ["Do all animals have the same teeth?", "No", "Yes|oc", "Yes, but only in size|oc", "Not the same.", "OAK-CHO"]
    ]),
    ctLv(7, "classify", "premolars", [
      ctB("There is a fourth type of tooth. Premolars have similarities to both canines and molars.", T("Premolars", ["canine", "premolar", "molar"], "premolar", true), F("Premolars have similarities to both molars and canines"), [["premolar", "a tooth with features of a canine and a molar"]]),
      ctB("Premolars are slightly pointed like canines, so they help to tear food.", tpChain(["Slightly pointed", "Like canines", "Helps tear"]), F("Premolars are slightly pointed like canines so they can help to tear food up"), [["slightly", "a little"]]),
      ctB("They are also large enough to help grind food, like molars.", tpChain(["Large", "Like molars", "Helps grind"]), F("Premolars are also large enough to help grind food down, like molars"), [["large", "big"]])
    ], ctPrd("Which tooth is it?", [
      ["A tooth that rips and tears food.", T("Which tooth?", M4, null, false), T("The canine", ["canine"], "canine", false), "Which tooth rips and tears?", "Canine", "Molar", "Incisor", "Canines rip and tear."],
      ["A wide, bumpy tooth that chews and grinds.", T("Which tooth?", M4, null, false), T("The molar", ["molar"], "molar", false), "Which tooth chews and grinds?", "Molar", "Canine", "Incisor", "Molars chew and grind."],
      ["A tooth that is slightly pointed like a canine, but large enough to help grind.", T("Which tooth?", M4, null, false), T("The premolar", ["premolar"], "premolar", false), "Which tooth is it?", "Premolar", "Incisor", "Canine", "Premolars are like both."]
    ]), [
      ["Which type of teeth is slightly pointed but large enough to help grind?", "Premolars", "Incisors|wg", "Canines|wg", "Premolars.", "OAK-HT"],
      ["What do premolars have in common with canines?", "They are slightly pointed", "They are flat and rectangular|wg", "They are at the very front|wg", "Pointed.", "OAK-HT"],
      ["What do premolars have in common with molars?", "They are large enough to help grind food", "They only cut food|wg", "They are very small|wg", "Grind.", "OAK-HT"],
      ["Which teeth rip and tear food?", "Canines", "Molars|wg", "Incisors|wg", "Canines.", "OAK-FT"],
      ["How many types of human teeth does Oak name in its healthy teeth lesson?", "Four", "Two|ns", "Seven|ns", "Four.", "OAK-HT"],
      ["Which teeth are wide and bumpy and found at the back?", "Molars", "Incisors|wg", "Canines|wg", "Molars.", "OAK-HT"]
    ]),
    ctLv(8, "explain", "why-different-teeth", [
      ctB("Different teeth do different jobs. Together they help us break down food.", T("Working together", M4, null, true), F("All our different types of teeth work together to help us break down food"), [["together", "at the same time as each other"]]),
      ctB("Breaking food down starts in the mouth. Chewing begins the job.", tpChain(["Teeth chew", "Food breaks down", "Digestion starts"]), F("In the mouth, food starts breaking down through chewing"), [["digestion", "breaking food down in the body"]]),
      ctB("That is why it is important to keep teeth healthy.", tpChain(["Healthy teeth", "Break down food", "Keep them healthy"]), F("It is important to keep our teeth healthy because they help us break down food"), [["healthy", "in good condition"]])
    ], ctExp("Teeth and food", "Say how teeth help.", [
      ["Teeth and food.", [["Our different types of teeth work...", "together", "alone|wg", "never|wg", "Together."], ["Teeth help us to... food down", "break", "build|wg", "hide|wg", "Break."], ["Chewing starts to break food down in the...", "mouth", "stomach|wg", "anus|wg", "Mouth."], ["It is important to keep teeth...", "healthy", "hidden|wg", "loud|wg", "Healthy."]]],
      ["Different jobs.", [["Incisors... food", "cut and bite", "chew and grind|wg", "rip and tear|wg", "Cut and bite."], ["Canines... food", "rip and tear", "cut and bite|wg", "chew and grind|wg", "Rip and tear."], ["Molars... food", "chew and grind", "cut and bite|wg", "rip and tear|wg", "Chew and grind."], ["Premolars help to tear and...", "grind", "hide|wg", "paint|wg", "Grind."]]]
    ]), [
      ["What do all the different types of teeth do together?", "Help us break down food", "Make saliva|wg", "Absorb nutrients|wg", "Break down food.", "OAK-HT"],
      ["Where does chewing happen?", "In the mouth", "In the stomach|pl", "In the rectum|pl", "Mouth.", "OAK-EW"],
      ["Why is it important to keep teeth healthy?", "They help us break down food", "They make food bigger|wg", "They store faeces|wg", "Break down food.", "OAK-HT"],
      ["In which part of the body are the teeth?", "Mouth", "Stomach|pl", "Rectum|pl", "Mouth.", "OAK-EW"],
      ["What do premolars and molars help to do?", "Grind food down", "Make saliva|wg", "Absorb water|wg", "Grind.", "OAK-HT"],
      ["Which teeth are slightly pointed and large enough to help grind?", "Premolars", "Incisors|wg", "Canines|wg", "Premolars.", "OAK-HT"]
    ]),
    ctLv(9, "order", "from-teeth-to-stomach", [
      ctB("Food enters the mouth. It is chewed and mixed with saliva.", tpChain(["Food enters the mouth", "Teeth chew", "Saliva mixes in"]), F("Food enters the mouth, where it is chewed and mixed with saliva"), [["saliva", "the liquid in the mouth that helps digestion"]]),
      ctB("Then it travels down the oesophagus into the stomach.", tpChain(["Chewed food", "Oesophagus", "Stomach"]), F("Next the food travels down the oesophagus into the stomach"), [["oesophagus", "the tube from the mouth to the stomach"]]),
      ctB("In the stomach, acids and enzymes break the food down.", tpChain(["Stomach", "Acids and enzymes", "Broken down"]), F("In the stomach, acids and enzymes break down the food"), [["enzymes", "substances that help break food down"]])
    ], ctPrd("What comes next?", [
      ["Food enters the mouth. Teeth chew it.", tpChain(["Teeth chew", "?"]), tpChain(["Teeth chew", "Saliva mixes in"]), "What is mixed in?", "Saliva", "Stomach acid", "Faeces", "Saliva mixes with chewed food."],
      ["Chewed food goes on its way.", tpChain(["Mouth", "?"]), tpChain(["Mouth", "Oesophagus"]), "Where does it go next?", "Down the oesophagus", "Into the rectum", "Into the lungs", "The oesophagus carries food on."],
      ["Food has reached the stomach.", tpChain(["Oesophagus", "Stomach", "?"]), tpChain(["Oesophagus", "Stomach", "Acids and enzymes break it down"]), "What happens there?", "Acids and enzymes break it down", "It is chewed again", "It leaves the body", "The stomach breaks food down."]
    ]), [
      ["What happens to food in the mouth first?", "It is chewed and mixed with saliva", "It is stored as faeces|wg", "It is absorbed into the blood|wg", "Chewed.", "OAK-EW"],
      ["Which comes first, chewing or the stomach?", "Chewing", "The stomach|td", "They happen together|oc", "Chewing first.", "OAK-EW"],
      ["Where does chewed food travel next?", "Down the oesophagus", "Into the rectum|td", "Into the anus|td", "Oesophagus.", "OAK-EW"],
      ["What breaks food down in the stomach?", "Acids and enzymes", "Teeth|wg", "Saliva only|oc", "Acids and enzymes.", "OAK-EW"],
      ["What mixes with food in the mouth?", "Saliva", "Stomach acid|wg", "Faeces|wg", "Saliva.", "OAK-EW"],
      ["Why should we look after our teeth?", "They help us break down food", "They make food bigger|wg", "They store faeces|wg", "Break down food.", "OAK-HT"]
    ]),
    ctLv(10, "diagnose", "check-looking-after-teeth", [
      ctB("Teeth help us break down food, so we should keep them healthy.", tpChain(["Healthy teeth", "Chew food", "Help break it down"]), F("It is important to keep our teeth healthy because they help us break down food"), [["maintain", "keep in good condition"]]),
      ctB("In one Oak lesson, pupils investigate what damages teeth and how to look after them.", tpChain(["What damages teeth?", "Investigate", "How to look after them"]), F("In one Oak lesson pupils investigate what damages teeth and how to look after them"), [["investigate", "find out by testing"]]),
      ctB("Scientists make a prediction before an investigation. A prediction says what you think will happen.", tpChain(["Predict", "Investigate", "Compare"]), F("Scientists make predictions before they carry out an investigation"), [["prediction", "what you think will happen"]])
    ], ctClm([
      ["Teeth: Ana says teeth do not need looking after.", "Is Ana right?", "No, it is important to keep teeth healthy", "Yes, they look after themselves|oc", "Yes, they never need care|oc", "Keep them healthy.", "OAK-HT"],
      ["Investigation: Ben says scientists make predictions before they carry out an investigation.", "Is Ben right?", "Yes, they make a prediction first", "No, never|oc", "No, only after the investigation|oc", "Predict first.", "OAK-LAT"],
      ["Teeth: Cleo says canines are used to chew and grind.", "Is Cleo right?", "No, canines rip and tear and molars chew and grind", "Yes, canines grind|oc", "Yes, canines cut and bite|oc", "Canines tear.", "OAK-FT"]
    ]), [
      ["What do healthy teeth help us to do?", "Break down food", "Make saliva|wg", "Store faeces|wg", "Break down food.", "OAK-HT"],
      ["When do scientists make a prediction?", "Before they carry out an investigation", "After they finish|td", "Never|oc", "Before.", "OAK-LAT"],
      ["What is a prediction?", "What you think will happen", "What you saw happen|td", "A kind of tooth|wg", "Think will happen.", "OAK-LAT"],
      ["Which of these is used to chew and grind?", "Molar", "Canine|wg", "Incisor|wg", "Molar.", "OAK-FT"],
      ["What do pupils investigate in one Oak lesson about teeth?", "What damages teeth and how to look after them", "How to cook food|wg", "How fast animals run|wg", "Damage and care.", "OAK-LAT"],
      ["What is mixed with food in the mouth as it is chewed?", "Saliva", "Stomach acid|wg", "Faeces|wg", "Saliva.", "OAK-EW"]
    ]),
    ctLv(11, "calculate", "count-the-teeth", [
      ctB("Teeth are counted in four sections called quadrants. Oak says there are three molars in each quadrant.", tpChain(["3 molars", "in each quadrant", "4 quadrants"]), F("We have 12 molars in total, three in each quadrant"), [["quadrant", "one of four sections of the mouth"]]),
      ctB("So 3 times 4 is 12 molars in total.", tpChain(["3 x 4", "= 12 molars"]), F("Oak says we have 12 molars in total, three in each quadrant"), [["in total", "all together"]]),
      ctB("Premolars: two in each quadrant. 2 times 4 is 8.", tpChain(["2 x 4", "= 8 premolars"]), F("We have eight premolars in total, two in each quadrant"), [["premolar", "a tooth with features of a canine and a molar"]])
    ], ctPrd("Count the teeth", [
      ["There are 3 molars in each quadrant and 4 quadrants.", tpChain(["3", "x 4", "?"]), tpChain(["3 x 4", "= 12"]), "How many molars is that?", "12", "7", "34", "3 times 4 is 12."],
      ["There are 2 premolars in each quadrant and 4 quadrants.", tpChain(["2", "x 4", "?"]), tpChain(["2 x 4", "= 8"]), "How many premolars is that?", "8", "6", "24", "2 times 4 is 8."],
      ["Oak gives 12 molars and 8 premolars.", tpChain(["12", "plus 8", "?"]), tpChain(["12 + 8", "= 20"]), "How many teeth is that altogether?", "20", "4", "96", "12 plus 8 is 20."]
    ]), [
      ["There are 3 molars in each quadrant and 4 quadrants. How many molars?", "12", "7|cs", "34|cs", "3 x 4.", "OAK-HT"],
      ["There are 2 premolars in each quadrant. How many in 4 quadrants?", "8", "6|cs", "24|cs", "2 x 4.", "OAK-HT"],
      ["How many molars and premolars is that together?", "20", "4|cs", "96|cs", "12 + 8.", "OAK-HT"],
      ["How many more molars than premolars are there?", "4", "20|cs", "96|cs", "12 - 8.", "OAK-HT"],
      ["Are the quadrant counts here practice numbers?", "No, they are the counts Oak gives for molars and premolars", "Yes, invented|fc", "Yes, guessed|fc", "From Oak.", "OAK-HT"],
      ["What do we call what you think will happen before an investigation?", "A prediction", "A result|td", "A tooth|wg", "Prediction.", "OAK-LAT"]
    ]),
    ctLv(12, "joined up", "teeth-jobs-and-digestion", [
      ctB("Put it together. Incisors cut and bite, canines rip and tear, and molars chew and grind.", T("All the jobs", M3, null, true), F("Incisors cut and bite, canines rip and tear and molars chew and grind food"), [["job", "what something does"]]),
      ctB("Premolars are slightly pointed and large enough to help grind. They share jobs with canines and molars.", T("Premolars", ["canine", "premolar", "molar"], "premolar", true), F("Premolars are slightly pointed like canines and large enough to help grind food like molars"), [["share", "do the same as"]]),
      ctB("Teeth work in the mouth, where digestion starts. Healthy teeth help food break down.", tpChain(["Teeth", "Mouth", "Digestive system"]), F("In the mouth, food starts breaking down through chewing"), [["digestive system", "the parts that break down food"]])
    ], ctExp("Teeth, jobs and digestion", "Put it together.", [
      ["Types and jobs.", [["The flat front teeth are...", "incisors", "molars|wg", "canines|wg", "Incisors."], ["Canines... food", "rip and tear", "cut and bite|wg", "chew and grind|wg", "Rip and tear."], ["Molars... food", "chew and grind", "cut and bite|wg", "rip and tear|wg", "Chew and grind."], ["Premolars are slightly pointed and large enough to help...", "grind", "hide|wg", "paint|wg", "Grind."]]],
      ["Teeth and digestion.", [["Digestion starts in the...", "mouth", "stomach|td", "rectum|td", "Mouth."], ["Chewing starts to... food down", "break", "hide|wg", "store|wg", "Break."], ["Food is mixed with...", "saliva", "stomach acid|wg", "faeces|wg", "Saliva."], ["It is important to keep teeth...", "healthy", "hidden|wg", "loud|wg", "Healthy."]]]
    ]), [
      ["Which teeth cut and bite food at the front of the mouth?", "Incisors", "Molars|wg", "Canines|wg", "Incisors.", "OAK-FT"],
      ["Which teeth are sharp and pointed and rip and tear food?", "Canines", "Incisors|wg", "Molars|wg", "Canines.", "OAK-FT"],
      ["Which teeth are wide and bumpy?", "Molars", "Canines|wg", "Incisors|wg", "Molars.", "OAK-DT"],
      ["Where does digestion start?", "In the mouth", "In the stomach|fc", "In the intestines|fc", "Mouth.", "OAK-EW"],
      ["Which teeth are slightly pointed and help to tear and grind?", "Premolars", "Incisors|wg", "Canines|wg", "Premolars.", "OAK-HT"],
      ["How many molars does Oak give for the whole mouth?", "12", "3|ns", "8|ns", "Twelve.", "OAK-HT"]
    ])
  ]);
})();
