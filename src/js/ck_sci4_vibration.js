// Science Year 4: Vibrations make sound (Oak National Academy, Introduction to sound). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const SRC = [
    S("OAK-HS", "How sounds are made (Year 4): sounds are made when something vibrates; vibrations are when an object moves very fast from side to side; we hear sounds with our ears; vibrations and sounds can be made in many ways such as banging and blowing; musical instruments, people and animals can make different sounds; not all objects make the same sound", BASE + "how-sounds-are-made"),
    S("OAK-HV", "How vibrations travel (Year 4): sounds are heard when vibrations travel from the object through a medium to our ear; sound cannot be heard in outer space as there is no air and so no medium", BASE + "how-vibrations-travel"),
    S("OAK-MI", "Musical instruments and pitch (Year 4): when Izzy blows into a paper straw to make a buzzing sound, the straw and the air are vibrating; changing the length of the vibrating object can affect the pitch", "https://thenational.academy/teachers/programmes/science-primary-ks2/units/introduction-to-sound/lessons/musical-instruments-and-pitch"),
    S("OAK-LQ", "Louder and quieter sounds (Year 4): large vibrations create loud sounds and small vibrations create quiet sounds; pupils may think larger objects make louder sounds", BASE + "louder-and-quieter-sounds")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";

  gkTopic("sci4-vibration", "sound", "Sound", "Vibrations make sound", SRC, [
    ctLv(1, "recognise", "what-is-a-vibration", [
      ctB("Sounds are made when something vibrates.", gsSnd("Vibrating ruler", "ruler", "vibrates", true), F("Sounds are made when something vibrates"), [["vibrates", "moves very fast from side to side"], ["sound", "something we hear with our ears"]]),
      ctB("Vibrations are when an object moves very fast from side to side.", gsSnd("Vibrating drum skin", "drum"), F("Vibrations are when an object moves very fast from side to side"), [["vibration", "very fast movement from side to side"]]),
      ctB("We hear sounds with our ears.", tpChain(["Object vibrates", "Sound is made", "Ears hear it"]), F("We hear sounds with our ears"), [["ears", "the parts of the body we hear with"]])
    ], ctSort("Sound or no sound?", "Does the object vibrate?", "Makes a sound", "Silent", [["A drum being banged", "paper", 0], ["A ruler being twanged", "paper", 0], ["Blowing a paper straw", "paper", 0], ["A drum lying still", "paper", 1], ["A ruler lying flat", "paper", 1], ["A string hanging still", "paper", 1]]), [
      ["What makes sounds?", "Something vibrating", "Something colourful|wg", "Something heavy|wg", "Vibrating.", "OAK-HS"],
      ["What is a vibration?", "An object moving very fast from side to side", "An object moving very slowly|td", "An object sitting still|fc", "Fast side to side.", "OAK-HS"],
      ["What do we hear sounds with?", "Our ears", "Our eyes|wg", "Our arms|wg", "Ears.", "OAK-HS"],
      ["Which can make a vibration and a sound?", "A banged drum", "A drum lying still|fc", "A stone lying still|fc", "Banged.", "OAK-HS"],
      ["Which word means moving very fast from side to side?", "Vibrating", "Sleeping|wg", "Melting|wg", "Vibrating.", "OAK-HS"],
      ["Do all objects make the same sound?", "No", "Yes|oc", "Yes, every object|oc", "Not the same.", "OAK-HS"]
    ]),
    ctLv(2, "observe", "ways-to-make-vibrations", [
      ctB("Vibrations and sounds can be made in many ways, such as banging and blowing.", T3([["Banging", "Hit a drum"], ["Blowing", "Blow a whistle"]], "Ways to make sound", ["#c8761f", "#2f5fd0"]), F("Vibrations and sounds can be made in many ways such as banging and blowing"), [["banging", "hitting something"], ["blowing", "pushing air out"]]),
      ctB("When Izzy blows into a paper straw it buzzes. The straw and the air vibrate.", tpChain(["Blow into a straw", "Straw and air vibrate", "Buzzing sound"]), F("When Izzy blows into a paper straw to make a buzzing sound, the straw and the air are vibrating"), [["buzzing", "a humming sound"]]),
      ctB("A drum makes a sound when it is hit. Its skin vibrates.", gsSnd("Banging a drum", "drum"), F("Vibrations and sounds can be made in many ways such as banging"), [["skin", "the stretched top of a drum"]])
    ], ctSort("Banging or blowing?", "How is the vibration started?", "Banging", "Blowing", [["Hitting a drum", "paper", 0], ["Banging two lids together", "paper", 0], ["Banging a table", "paper", 0], ["Blowing into a paper straw", "paper", 1], ["Blowing a whistle", "paper", 1], ["Blowing a trumpet", "paper", 1]]), [
      ["Which is a way to make a sound?", "Banging", "Waiting|wg", "Colouring|wg", "Banging.", "OAK-HS"],
      ["Which is another way to make a sound?", "Blowing", "Sleeping|wg", "Standing still|fc", "Blowing.", "OAK-HS"],
      ["What vibrates when Izzy blows into a paper straw?", "The straw and the air", "Izzy's eyes|wg", "Only the floor|wg", "Straw and air.", "OAK-MI"],
      ["What sound does the paper straw make?", "A buzzing sound", "A silent sound|fc", "A singing sound|wg", "Buzzing.", "OAK-MI"],
      ["Can sounds be made in many ways?", "Yes, such as banging and blowing", "No, only one way|oc", "No, only with music|oc", "Many ways.", "OAK-HS"],
      ["What do we hear sounds with?", "Our ears", "Our eyes|wg", "Our arms|wg", "Ears.", "OAK-HS"]
    ]),
    ctLv(3, "apply", "sound-from-vibration", [
      ctB("A twanged ruler moves very fast up and down. That is a vibration, and it makes a sound.", gsSnd("Twanged ruler", "ruler", "vibrates", true), F("Sounds are made when something vibrates"), [["twang", "pull and let go"]]),
      ctB("A drum that is not hit does not vibrate, so it makes no sound.", tpChain(["Drum not hit", "No vibration", "No sound"]), F("Sounds are made when something vibrates"), [["still", "not moving"]]),
      ctB("Different objects make different sounds when they vibrate.", T3([["Drum", "One sound"], ["Straw", "Buzzing"], ["Ruler", "Twang"]], "Different sounds", ["#c8761f", "#2f5fd0", "#17856b"]), F("Not all objects make the same sound"), [["different", "not the same"]])
    ], ctExp("Vibration and sound", "Say what happens.", [
      ["A twanged ruler.", [["A sound is made when something...", "vibrates", "sleeps|wg", "melts|wg", "Vibrates."], ["A vibration is very fast movement from side to...", "side", "ceiling|wg", "bottom|wg", "Side to side."], ["The ruler vibrates and we hear it with our...", "ears", "eyes|wg", "arms|wg", "Ears."], ["When the ruler stops vibrating the sound...", "stops", "gets louder|oc", "starts|td", "Stops."]]],
      ["A drum.", [["A drum is hit and its skin...", "vibrates", "melts|wg", "freezes|wg", "Vibrates."], ["A drum lying still makes...", "no sound", "a loud sound|fc", "a high sound|fc", "No sound."], ["Hitting the drum is a way of...", "banging", "blowing|wg", "sleeping|wg", "Banging."], ["Not all objects make the... sound", "same", "heavy|wg", "tall|wg", "Not the same."]]]
    ]), [
      ["What happens to the ruler to make a twang?", "It vibrates", "It stays still|fc", "It melts|wg", "Vibrates.", "OAK-HS"],
      ["A drum is not hit. What sound does it make?", "No sound", "A loud sound|fc", "A buzzing sound|fc", "Not vibrating.", "OAK-HS"],
      ["What moves very fast from side to side in a vibration?", "An object", "A shadow only|wg", "Nothing|fc", "An object.", "OAK-HS"],
      ["Which makes a sound?", "A twanged ruler", "A ruler lying flat|fc", "A ruler in a bag|fc", "Twanged.", "OAK-HS"],
      ["What do ears do with the sound?", "Hear it", "Make it|wg", "Stop it|wg", "Hear.", "OAK-HS"],
      ["How are sounds made?", "When something vibrates", "When something is cold|wg", "When something is red|wg", "Vibrates.", "OAK-HS"]
    ]),
    ctLv(4, "infer", "what-is-vibrating", [
      ctB("Blow into a paper straw and it buzzes. What is vibrating? The straw and the air.", tpChain(["Buzzing straw", "Something vibrates", "Straw and air"]), F("When Izzy blows into a paper straw to make a buzzing sound, the straw and the air are vibrating"), [["infer", "work out from clues"]]),
      ctB("A drum makes a sound when it is hit. Its skin must be vibrating.", gsSnd("What is vibrating?", "drum"), F("Sounds are made when something vibrates"), [["must", "has to"]]),
      ctB("No vibration means no sound. A quiet object is not vibrating.", tpChain(["Silent object", "Not vibrating", "No sound"]), F("Sounds are made when something vibrates"), [["silent", "making no sound"]])
    ], ctPrd("What do you think?", [
      ["Izzy blows into a paper straw and it buzzes.", tpChain(["Blow into straw", "?"]), tpChain(["Blow into straw", "Straw and air vibrate"]), "What is vibrating?", "The straw and the air", "Izzy's eardrum", "Nothing", "Straw and air vibrate."],
      ["A drum is hit.", gsSnd("Hit drum", "drum"), gsSnd("It vibrates", "drum"), "What do we hear?", "A sound from the vibrating skin", "Silence", "Only a smell", "Vibrating skin makes sound."],
      ["A ruler is lying flat on a desk.", gsSnd("Still ruler", "ruler", "still", false), gsSnd("Twanged ruler", "ruler", "vibrates", true), "What do we hear from the ruler lying flat?", "No sound", "A loud sound", "A buzzing sound", "It is not vibrating."]
    ]), [
      ["What vibrates when Izzy blows into a paper straw?", "The straw and the air", "Izzy's eyes|wg", "The ground only|wg", "Straw and air.", "OAK-MI"],
      ["A drum makes a sound. What must be happening?", "Something is vibrating", "Nothing is moving|fc", "It is melting|wg", "Vibrating.", "OAK-HS"],
      ["An object makes no sound. What can you infer?", "It is not vibrating", "It is vibrating very fast|fc", "It is too heavy|wg", "Not vibrating.", "OAK-HS"],
      ["Which tells you a vibration is happening?", "You hear a sound", "The object is red|wg", "The object is large|wg", "Sound.", "OAK-HS"],
      ["Can the air vibrate to make a sound?", "Yes, as in the paper straw", "No, air never vibrates|oc", "No, only solids vibrate|oc", "Air vibrates.", "OAK-MI"],
      ["Do vibrations have to be slow to make sound?", "No, they are very fast", "Yes, always slow|td", "Yes, they stop|fc", "Very fast.", "OAK-HS"]
    ]),
    ctLv(5, "evidence", "check-vibration-claims", [
      ctB("Check the claim. All objects make the same sound. That is false. Different objects make different sounds.", T3([["Drum", "One sound"], ["Straw", "Another sound"]], "Not the same", ["#c8761f", "#2f5fd0"]), F("Not all objects make the same sound"), [["claim", "something someone says is true"]]),
      ctB("Only musical instruments make sounds. That is also false. People and animals make sounds too.", T3([["Instrument", "Makes sounds"], ["Person", "Makes sounds"], ["Animal", "Makes sounds"]], "Who makes sound", ["#2f5fd0", "#17856b", "#8a4a9e"]), F("Musical instruments, people and animals can make different sounds"), [["instrument", "something used to play music"]]),
      ctB("Vibrations are very fast, not slow. A vibration is very fast movement from side to side.", gsSnd("Very fast", "ruler", "very fast", true), F("Vibrations are when an object moves very fast from side to side"), [["fast", "quick"]])
    ], ctClm([
      ["Sound: Ana says all objects make the same sound.", "Is Ana right?", "No, different objects make different sounds", "Yes, all the same|oc", "Yes, only the size changes|oc", "Not the same.", "OAK-HS"],
      ["Sound: Ben says only musical instruments make sounds.", "Is Ben right?", "No, people and animals make sounds too", "Yes, only instruments|oc", "Yes, only drums|oc", "Also people and animals.", "OAK-HS"],
      ["Sound: Cleo says a vibration is a slow movement.", "Is Cleo right?", "No, a vibration is very fast movement from side to side", "Yes, always slow|td", "Yes, it never moves|fc", "Very fast.", "OAK-HS"]
    ]), [
      ["Do all objects make the same sound?", "No", "Yes|oc", "Yes, every object|oc", "Different sounds.", "OAK-HS"],
      ["Who can make sounds?", "Musical instruments, people and animals", "Only musical instruments|oc", "Only animals|oc", "All of them.", "OAK-HS"],
      ["How fast is a vibration?", "Very fast", "Very slow|td", "It does not move|fc", "Very fast.", "OAK-HS"],
      ["What is needed for a sound to be made?", "Something vibrating", "Something silent|fc", "Something cold|wg", "Vibrating.", "OAK-HS"],
      ["Can blowing make a sound?", "Yes", "No|oc", "No, only banging does|oc", "Blowing too.", "OAK-HS"],
      ["Which part of the body hears sounds?", "Ears", "Eyes|wg", "Arms|wg", "Ears.", "OAK-HS"]
    ]),
    ctLv(6, "compare", "who-makes-sounds", [
      ctB("Musical instruments make sounds. A drum, a guitar and a trumpet are all instruments.", T3([["Drum", "Banged"], ["Trumpet", "Blown"]], "Instruments", ["#c8761f", "#2f5fd0"]), F("Musical instruments, people and animals can make different sounds"), [["instrument", "something used to play music"]]),
      ctB("People make sounds. Talking, singing and clapping are sounds people make.", T3([["Talking", "A person"], ["Singing", "A person"]], "People", ["#17856b", "#8a4a9e"]), F("People can make different sounds"), [["talking", "using the voice to speak"]]),
      ctB("Animals make sounds too. A mouse squeaks.", T3([["Mouse", "Squeaks"], ["Dog", "Barks"]], "Animals", ["#c8761f", "#17856b"]), F("Animals can make different sounds, and a mouse squeaking is a high sound"), [["squeak", "a short high sound"]])
    ], ctSort("Who makes it?", "Instrument or living thing?", "Musical instrument", "Person or animal", [["Drum", "paper", 0], ["Trumpet", "paper", 0], ["Guitar", "paper", 0], ["A person singing", "paper", 1], ["A mouse squeaking", "paper", 1], ["A dog barking", "paper", 1]]), [
      ["Which can make different sounds?", "Musical instruments, people and animals", "Only rocks|wg", "Only musical instruments|oc", "All three.", "OAK-HS"],
      ["A mouse squeaking is...", "An animal making a sound", "A musical instrument|wg", "A silent object|fc", "Animal.", "OAK-HS"],
      ["A drum is...", "A musical instrument", "A living animal|wg", "A silent thing|fc", "Instrument.", "OAK-HS"],
      ["Which is a person making a sound?", "Singing", "Sleeping|fc", "Standing silently|fc", "Singing.", "OAK-HS"],
      ["Which is a way instruments make sound?", "Banging or blowing", "Sitting still|fc", "Being painted|wg", "Banging or blowing.", "OAK-HS"],
      ["Do people and animals vibrate to make sounds too?", "Yes, sounds are made when something vibrates", "No, they use something else|oc", "No, only instruments vibrate|oc", "Vibration.", "OAK-HS"]
    ]),
    ctLv(7, "classify", "will-it-sound", [
      ctB("Decide: does something vibrate? If it vibrates, it can make a sound.", tpChain(["Vibrates", "Sound"]), F("Sounds are made when something vibrates"), [["decide", "choose after thinking"]]),
      ctB("If nothing vibrates, there is no sound. Still things are silent.", tpChain(["Nothing vibrates", "No sound"]), F("Sounds are made when something vibrates"), [["silent", "making no sound"]]),
      ctB("Blowing can start a vibration. So can banging.", T3([["Blowing", "Starts it"], ["Banging", "Starts it"]], "Starting vibrations", ["#2f5fd0", "#c8761f"]), F("Vibrations and sounds can be made in many ways such as banging and blowing"), [["start", "make begin"]])
    ], ctPrd("Sound or no sound?", [
      ["A drum is being hit.", gsSnd("Drum hit", "drum"), gsSnd("Sound!", "drum"), "What do we hear?", "A sound", "Silence", "Nothing at all", "It vibrates."],
      ["A ruler is lying flat on the desk.", gsSnd("Flat ruler", "ruler", "still", false), gsSnd("Silent", "ruler", "still", false), "What do we hear?", "No sound", "A twang", "A buzz", "It does not vibrate."],
      ["Someone blows into a paper straw.", tpChain(["Blow", "Straw buzzes"]), tpChain(["Blow", "Straw and air vibrate", "Buzz"]), "What do we hear?", "A buzzing sound", "Nothing", "A drum sound", "It vibrates."]
    ]), [
      ["A drum is hit. What do we hear?", "A sound", "Silence|fc", "Nothing at all|fc", "Vibration.", "OAK-HS"],
      ["A ruler is lying flat. What do we hear?", "No sound", "A twang|fc", "A buzz|fc", "Not vibrating.", "OAK-HS"],
      ["Someone blows into a paper straw. What do we hear?", "A buzzing sound", "Silence|fc", "A drum sound|wg", "Buzz.", "OAK-MI"],
      ["Which object is vibrating if you hear it?", "The sound maker", "The silent one|fc", "A far away rock|fc", "It vibrates.", "OAK-HS"],
      ["What can start a vibration?", "Banging or blowing", "Staying still|fc", "Cooling|wg", "Banging or blowing.", "OAK-HS"],
      ["Where are vibrations felt and sounds heard?", "Vibrations in the object and sounds with the ears", "Only in the eyes|wg", "Nowhere|fc", "Object and ears.", "OAK-HS"]
    ]),
    ctLv(8, "explain", "explain-a-sound", [
      ctB("Explain how a drum makes a sound. First it is hit.", tpChain(["Drum is hit", "Skin vibrates", "Sound"]), F("Sounds are made when something vibrates"), [["explain", "make clear"]]),
      ctB("Then the vibrations from the object travel through a medium to our ear. A medium is what the sound travels through.", tpChain(["Vibrations", "Through a medium", "To our ear"]), F("Sounds are heard when vibrations travel from the object through a medium to our ear"), [["medium", "what sound travels through"]]),
      ctB("So the story is: vibrate, travel, hear.", tpChain(["Vibrate", "Travel", "Hear"]), F("Sounds are heard when vibrations travel from the object through a medium to our ear"), [["travel", "move from one place to another"]])
    ], ctExp("Explain it", "Fill in each step.", [
      ["A drum.", [["The drum is hit and its skin...", "vibrates", "melts|wg", "sleeps|wg", "Vibrates."], ["The vibrations travel through a...", "medium", "colour|wg", "weight|wg", "Medium."], ["They reach our...", "ear", "foot|wg", "knee|wg", "Ear."], ["Then we... the sound", "hear", "see|wg", "smell|wg", "Hear."]]],
      ["A straw.", [["Blowing starts a...", "vibration", "colour|wg", "shadow|wg", "Vibration."], ["The straw and the... vibrate", "air", "table|wg", "sun|wg", "Air."], ["It makes a buzzing...", "sound", "colour|wg", "shadow|wg", "Sound."], ["We hear it with our...", "ears", "eyes|wg", "arms|wg", "Ears."]]]
    ]), [
      ["What makes the drum skin move?", "Being hit, which starts a vibration", "Being quiet|fc", "Being painted|wg", "Hit.", "OAK-HS"],
      ["What do vibrations travel through to reach our ear?", "A medium", "A mirror|wg", "A shadow|wg", "Medium.", "OAK-HV"],
      ["Where do the vibrations end up for us to hear them?", "Our ear", "Our shoe|wg", "Our knee|wg", "Ear.", "OAK-HV"],
      ["What happens first in making a sound?", "Something vibrates", "We hear it|td", "It travels|td", "Vibrate first.", "OAK-HV"],
      ["What vibrates in a buzzing paper straw?", "The straw and the air", "Only our eyes|wg", "The floor only|wg", "Straw and air.", "OAK-MI"],
      ["How do we hear a sound?", "Vibrations travel through a medium to our ear", "Our eyes pick it up|wg", "It stays in the object|fc", "To the ear.", "OAK-HV"]
    ]),
    ctLv(9, "order", "from-hit-to-heard", [
      ctB("Step 1: something vibrates. Step 2: the vibrations travel through a medium.", tpChain(["1 Vibrate", "2 Travel through a medium"]), F("Sounds are heard when vibrations travel from the object through a medium to our ear"), [["step", "one part of a process"]]),
      ctB("Step 3: the vibrations reach our ear. Step 4: we hear the sound.", tpChain(["3 Reach the ear", "4 Hear it"]), F("We hear sounds with our ears"), [["reach", "arrive at"]]),
      ctB("The order always starts with the vibration.", tpChain(["Vibrate", "Travel", "Reach ear", "Hear"]), F("Sounds are made when something vibrates"), [["always", "every time"]])
    ], ctPrd("What comes next?", [
      ["A drum has been hit and vibrates.", tpChain(["Vibrates", "?"]), tpChain(["Vibrates", "Travels through a medium"]), "What happens next?", "The vibrations travel through a medium", "We hear it straight away without travel", "The drum disappears", "Vibrations travel."],
      ["The vibrations are travelling through the air.", tpChain(["Travel", "?"]), tpChain(["Travel", "Reach our ear"]), "Where do they go?", "To our ear", "Back to the drum only", "Into the ground only", "To the ear."],
      ["The vibrations reach our ear.", tpChain(["Reach ear", "?"]), tpChain(["Reach ear", "We hear it"]), "What happens last?", "We hear the sound", "The drum is hit", "The sound is made", "We hear it."]
    ]), [
      ["What comes first?", "Something vibrates", "We hear it|td", "It reaches our ear|td", "Vibrate first.", "OAK-HV"],
      ["What comes just before we hear it?", "Vibrations reach our ear", "Something vibrates|td", "The drum is bought|wg", "Reach the ear.", "OAK-HV"],
      ["Which is in the right order?", "Vibrate, travel, hear", "Hear, vibrate, travel|td", "Travel, hear, vibrate|td", "Vibrate first.", "OAK-HV"],
      ["What do the vibrations travel through?", "A medium", "A mirror|wg", "A shadow|wg", "Medium.", "OAK-HV"],
      ["Where does the sound end up?", "In our ear", "In our shoe|wg", "In our knee|wg", "Ear.", "OAK-HS"],
      ["Do sounds start with vibrations?", "Yes", "No, with hearing|td", "No, with travel|td", "Vibration first.", "OAK-HS"]
    ]),
    ctLv(10, "diagnose", "fix-the-explanation", [
      ctB("Fix the explanation. A sound is made when something vibrates, not when it keeps still.", tpChain(["Keeps still", "Fix", "Vibrates"]), F("Sounds are made when something vibrates"), [["fix", "put right"]]),
      ctB("Fix the explanation. Larger objects do not always make louder sounds. Large vibrations do.", gsSnd("Large vibrations", "amp", "big"), F("Large vibrations create loud sounds; pupils may think larger objects make louder sounds"), [["large", "big"]]),
      ctB("Fix the explanation. We hear sounds with our ears, not our eyes.", tpChain(["Eyes", "Fix", "Ears"]), F("We hear sounds with our ears"), [["ears", "the parts of the body we hear with"]])
    ], ctClm([
      ["Sound: Ana says a still drum makes a sound.", "Is Ana right?", "No, sounds are made when something vibrates", "Yes, it still sounds|fc", "Yes, always|oc", "Needs a vibration.", "OAK-HS"],
      ["Sound: Ben says larger objects always make louder sounds.", "Is Ben right?", "No, large vibrations make loud sounds, not just large objects", "Yes, always|oc", "Yes, because they weigh more|oc", "Large vibrations.", "OAK-LQ"],
      ["Sound: Cleo says we hear sounds with our eyes.", "Is Cleo right?", "No, we hear sounds with our ears", "Yes, with our eyes|wg", "Yes, with our arms|wg", "Ears.", "OAK-HS"]
    ]), [
      ["What is needed to make a sound?", "A vibration", "Stillness|fc", "Colour|wg", "Vibration.", "OAK-HS"],
      ["What makes a loud sound?", "Large vibrations", "Large objects only|oc", "Slow vibrations|td", "Large vibrations.", "OAK-LQ"],
      ["Do larger objects always make louder sounds?", "No", "Yes|oc", "Yes, always|oc", "Not always.", "OAK-LQ"],
      ["What do we hear sounds with?", "Our ears", "Our eyes|wg", "Our arms|wg", "Ears.", "OAK-HS"],
      ["Does a still object make a sound?", "No", "Yes|fc", "Yes, a loud one|fc", "No vibration.", "OAK-HS"],
      ["Do all objects make the same sound?", "No", "Yes|oc", "Yes, if they are big|oc", "Not the same.", "OAK-HS"]
    ]),
    ctLv(11, "calculate", "count-the-vibrations", [
      ctB("Test objects and count which make sound. Say you test 6 objects. Count 4 that make a sound.", tpChain(["6 tested", "4 make sound", "?"]), F("Sounds are made when something vibrates"), [["test", "try something to find out"]]),
      ctB("Then 6 minus 4 is 2 that stay silent. These are practice numbers.", tpChain(["6 - 4", "= 2 silent"]), F("Sounds are made when something vibrates"), [["silent", "making no sound"]]),
      ctB("Compare: 4 vibrate and 2 do not. We expect sound from the 4 and none from the 2.", tpChain(["4 vibrate", "2 do not", "Sounds from 4"]), F("Sounds are made when something vibrates"), [["expect", "think will happen"]])
    ], ctPrd("Count them", [
      ["Practice numbers: 6 objects are tested. 4 make sound.", tpChain(["6", "minus 4", "?"]), tpChain(["6 - 4", "= 2"]), "How many are silent?", "2", "10", "4", "6 minus 4 is 2."],
      ["Practice numbers: 3 drums and 2 straws are banged or blown.", tpChain(["3", "plus 2", "?"]), tpChain(["3 + 2", "= 5"]), "How many objects make sounds?", "5", "1", "6", "3 plus 2 is 5."],
      ["Practice numbers: 8 objects, and 5 vibrate.", tpChain(["8", "minus 5", "?"]), tpChain(["8 - 5", "= 3"]), "How many do not vibrate?", "3", "13", "5", "8 minus 5 is 3."]
    ]), [
      ["6 objects are tested and 4 make sound. How many are silent?", "2", "10|cs", "4|cs", "6 - 4.", "OAK-HS"],
      ["3 drums and 2 straws make sounds. How many objects make sounds?", "5", "1|cs", "6|cs", "3 + 2.", "OAK-HS"],
      ["8 objects and 5 vibrate. How many do not?", "3", "13|cs", "5|cs", "8 - 5.", "OAK-HS"],
      ["Which objects make sounds in the tests?", "The ones that vibrate", "The ones that do not vibrate|fc", "The ones that stay cold|wg", "Vibrate.", "OAK-HS"],
      ["Are the numbers in these sums from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-HS"],
      ["What is a vibration?", "An object moving very fast from side to side", "An object sitting still|fc", "An object sleeping|wg", "Fast side to side.", "OAK-HS"]
    ]),
    ctLv(12, "joined up", "the-whole-idea", [
      ctB("Put it together. Sounds are made when something vibrates.", gsSnd("Sounds need vibrations", "ruler", "vibrates", true), F("Sounds are made when something vibrates"), [["vibrates", "moves very fast from side to side"]]),
      ctB("Banging and blowing start vibrations. Instruments, people and animals all make sounds.", T3([["Banging", "Drum"], ["Blowing", "Straw"], ["Living things", "People and animals"]], "Ways", ["#c8761f", "#2f5fd0", "#17856b"]), F("Vibrations and sounds can be made in many ways such as banging and blowing"), [["ways", "methods"]]),
      ctB("The vibrations travel through a medium to our ear. We hear with our ears.", tpChain(["Vibrate", "Medium", "Ear"]), F("Sounds are heard when vibrations travel from the object through a medium to our ear"), [["ear", "the part of the body we hear with"]])
    ], ctExp("The whole idea", "Join it all up.", [
      ["Making sound.", [["Sounds are made when something...", "vibrates", "freezes|wg", "melts|wg", "Vibrates."], ["A vibration is very fast movement from side to...", "side", "top|wg", "bottom|wg", "Side to side."], ["Banging and blowing can make...", "vibrations", "colours|wg", "shadows|wg", "Vibrations."], ["Instruments, people and animals make...", "sounds", "shadows|wg", "colours|wg", "Sounds."]]],
      ["Hearing sound.", [["We hear with our...", "ears", "eyes|wg", "arms|wg", "Ears."], ["Vibrations travel through a...", "medium", "mirror|wg", "shadow|wg", "Medium."], ["No sound can be heard in space because there is no...", "air", "light|wg", "ground|wg", "No air."], ["Large vibrations make... sounds", "loud", "silent|fc", "slow|wg", "Loud."]]]
    ]), [
      ["What makes sound?", "Something vibrating", "Something still|fc", "Something cold|wg", "Vibrating.", "OAK-HS"],
      ["Which ways can start a vibration?", "Banging and blowing", "Waiting|fc", "Hiding|wg", "Banging and blowing.", "OAK-HS"],
      ["What do vibrations travel through to reach our ear?", "A medium", "A mirror|wg", "A shadow|wg", "Medium.", "OAK-HV"],
      ["Can sound be heard in outer space?", "No, there is no air so no medium", "Yes, easily|oc", "Yes, if it is loud|oc", "No medium.", "OAK-HV"],
      ["What makes a loud sound?", "Large vibrations", "Slow vibrations|td", "No vibrations|fc", "Large vibrations.", "OAK-LQ"],
      ["Which can make sounds?", "Musical instruments, people and animals", "Only musical instruments|oc", "Only people|oc", "All three.", "OAK-HS"]
    ])
  ]);
})();
