// Science Year 4: How sound travels (Oak National Academy, Introduction to sound). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const SRC = [
    S("OAK-HV", "How vibrations travel (Year 4): sounds are heard when vibrations travel from the object through a medium to our ear; sound cannot be heard in outer space as there is no air and so no medium; vibrations are when an object moves very fast from side to side", BASE + "how-vibrations-travel"),
    S("OAK-VS", "Vibrations and solid materials (Year 4): sound travels from an object through a medium to our ears; vibrations can be heard when travelling through some solids such as taut string and cups; vibrations travel through a solid medium more quickly, so we hear them louder and more clearly; the parts of solids are arranged so that vibrations pass through quickly", BASE + "vibrations-and-solid-materials"),
    S("OAK-TS", "Travelling sound (Year 7, key stage 3): sound travels faster through liquids than gases; sound travels fastest through solids; sound cannot travel through a vacuum, where there are no particles", BASE + "travelling-sound"),
    S("OAK-DS", "Distance from sounds: do and review (Year 4): the volume of a sound depends on the distance from the sound source; the greater the distance from the sound source, the quieter the sound", "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/introduction-to-sound/lessons/distance-from-sounds-do-and-review"),
    S("OAK-SI", "Sound insulation (Year 4): pupils investigate which materials are good sound insulators and how these are used in everyday life", BASE + "sound-insulation")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";

  gkTopic("sci4-soundtravel", "sound", "Sound", "How sound travels", SRC, [
    ctLv(1, "recognise", "what-is-a-medium", [
      ctB("Sound travels from the object that vibrates through a medium to our ears.", gsSnd("Sound travels", "travel"), F("Sound travels from an object through a medium to our ears"), [["medium", "what sound travels through"]]),
      ctB("Air is a medium. A taut string is a medium too.", T3([["Air", "A gas"], ["String", "A solid"]], "Mediums", ["#2f5fd0", "#c8761f"]), F("Vibrations can be heard when travelling through some solids such as taut string and cups"), [["taut", "pulled tight"]]),
      ctB("Sound cannot be heard in outer space. There is no air, so there is no medium.", gsSnd("Outer space", "space"), F("Sound cannot be heard in outer space as there is no air and therefore no medium"), [["outer space", "the empty place beyond the air"]])
    ], ctSort("Solid or not?", "Is the medium a solid?", "Solid medium", "Air or water", [["A taut string", "paper", 0], ["A plastic cup", "paper", 0], ["A desk", "paper", 0], ["Air in a room", "paper", 1], ["Water in a pool", "paper", 1], ["Air outside", "paper", 1]]), [
      ["What does sound travel through?", "A medium", "A mirror|wg", "A shadow|wg", "Medium.", "OAK-VS"],
      ["Can sound be heard in outer space?", "No, there is no air", "Yes, easily|oc", "Yes, if it is loud|oc", "No air.", "OAK-HV"],
      ["Which is a solid medium?", "A taut string", "Air|wg", "Water|wg", "Solid.", "OAK-VS"],
      ["What moves very fast from side to side in a vibration?", "An object", "A shadow|wg", "Nothing|fc", "An object.", "OAK-HV"],
      ["Where does sound travel to be heard?", "To our ears", "To our toes|wg", "Nowhere|fc", "Ears.", "OAK-VS"],
      ["Why is there no sound in outer space?", "There is no medium", "It is too bright|wg", "It is too warm|wg", "No medium.", "OAK-HV"]
    ]),
    ctLv(2, "observe", "string-and-cups", [
      ctB("Two cups joined by a taut string make a simple phone.", gsSnd("Cup phone", "cups"), F("Vibrations can be heard when travelling through some solids such as taut string and cups"), [["taut", "pulled tight"]]),
      ctB("When one person speaks into a cup the string vibrates. The vibrations pass along the string.", gsSnd("Along the string", "cups", "vibrations pass along the string"), F("Vibrations can be heard when travelling through some solids such as taut string and cups"), [["pass along", "move along"]]),
      ctB("The other person hears the sound in the second cup. The solid string was the medium.", tpChain(["Speak into a cup", "String vibrates", "Heard in the other cup"]), F("Sound travels from an object through a medium to our ears"), [["solid", "a material that keeps its shape"]])
    ], ctSort("Which is the medium?", "What carries the vibrations?", "Medium in this test", "Not the medium", [["The taut string", "paper", 0], ["The air in a room", "paper", 0], ["The cups' sides", "paper", 0], ["The person's shoes", "paper", 1], ["The colour of the cups", "paper", 1], ["The time of day", "paper", 1]]), [
      ["What joins the two cups in a cup phone?", "A taut string", "A balloon|wg", "A mirror|wg", "String.", "OAK-VS"],
      ["What must the string be?", "Taut", "Loose and floppy|fc", "Wet|wg", "Pulled tight.", "OAK-VS"],
      ["What vibrates along the string?", "The vibrations of the sound", "Colours|wg", "Shadows|wg", "Vibrations.", "OAK-VS"],
      ["Can vibrations be heard through some solids?", "Yes, such as taut string and cups", "No, never|oc", "No, only air|oc", "Solids too.", "OAK-VS"],
      ["What is the medium in the cup phone?", "The string and the cups", "The shadow|wg", "The colour|wg", "Solid medium.", "OAK-VS"],
      ["Where do the vibrations finish?", "At the listener's ear", "At the floor|wg", "At the ceiling|wg", "Ear.", "OAK-VS"]
    ]),
    ctLv(3, "apply", "sound-through-solids", [
      ctB("Vibrations travel through a solid medium more quickly.", gsSnd("Through a solid", "cups"), F("Vibrations travel through a solid medium more quickly"), [["quickly", "at a fast speed"]]),
      ctB("So sounds that come through a solid are heard louder and more clearly.", tpChain(["Through a solid", "Pass quickly", "Louder and clearer"]), F("We can hear these sounds louder and more clearly through a solid"), [["clearly", "easy to make out"]]),
      ctB("The parts of a solid are arranged so that vibrations pass through quickly.", T3([["Solid", "Vibrations pass|quickly"], ["Result", "Louder and|clearer"]], "Why", ["#c8761f", "#2f5fd0"]), F("The parts of solids are arranged so that vibrations pass through quickly"), [["arranged", "put in a pattern"]])
    ], ctExp("Sound and solids", "Say what happens.", [
      ["Solids.", [["Vibrations travel through a solid medium more...", "quickly", "slowly|td", "never|oc", "Quickly."], ["Sounds through a solid are heard louder and more...", "clearly", "slowly|wg", "dimly|wg", "Clearly."], ["The parts of solids are arranged so vibrations pass...", "quickly", "slowly|td", "backwards|wg", "Quickly."], ["A taut string is a... medium", "solid", "gas|wg", "liquid|wg", "Solid."]]],
      ["Cup phone.", [["The string must be pulled...", "tight", "loose|fc", "wet|wg", "Taut."], ["Speaking into a cup makes the string...", "vibrate", "melt|wg", "glow|wg", "Vibrate."], ["The sound travels along the...", "string", "cloud|wg", "shadow|wg", "String."], ["The sound is heard in the other...", "cup", "shoe|wg", "door|wg", "Cup."]]]
    ]), [
      ["How quickly do vibrations travel through a solid?", "More quickly", "More slowly|td", "They do not travel|oc", "Quickly.", "OAK-VS"],
      ["How are sounds heard through a solid?", "Louder and more clearly", "Quieter and muffled|td", "Not at all|oc", "Louder.", "OAK-VS"],
      ["What is special about the parts of solids?", "They are arranged so vibrations pass through quickly", "They are always bright|wg", "They are always heavy|wg", "Arranged.", "OAK-VS"],
      ["Which is a solid medium?", "A taut string", "Air|wg", "Water|wg", "Solid.", "OAK-VS"],
      ["Can vibrations be heard through cups?", "Yes", "No|oc", "Only through air|oc", "Through cups.", "OAK-VS"],
      ["What must the string in a cup phone be?", "Taut", "Loose|fc", "Wet|wg", "Taut.", "OAK-VS"]
    ]),
    ctLv(4, "infer", "predict-the-travel", [
      ctB("Which medium is faster for sound: a gas, a liquid or a solid? Sound travels faster through liquids than gases.", tpChain(["Gas", "Liquid", "Solid"]), F("Sound travels faster through liquids than gases"), [["faster", "at a greater speed"]]),
      ctB("Sound travels fastest through solids.", tpChain(["Slowest in gas", "Faster in liquid", "Fastest in solid"]), F("Sound travels fastest through solids"), [["fastest", "the greatest speed"]]),
      ctB("Sound cannot travel through a vacuum, where there are no particles.", gsSnd("A vacuum", "space", "a vacuum: no particles"), F("Sound cannot travel through a vacuum, where there are no particles"), [["vacuum", "a space with nothing in it"]])
    ], ctPrd("Which will sound travel through?", [
      ["A listener presses an ear against a desk while a friend scratches it.", gsSnd("Through a desk", "cups"), gsSnd("Heard clearly", "cups"), "What do you expect?", "A sound heard louder and more clearly", "No sound at all", "A quieter sound", "Solids carry sound well."],
      ["A bell rings in a sealed jar with no air.", gsSnd("No air", "space"), gsSnd("No sound", "space", "no medium"), "What do you expect to hear?", "No sound", "A loud sound", "A buzzing sound", "No medium."],
      ["Which is the fastest for sound to travel through?", tpChain(["Gas", "Liquid", "Solid"]), tpChain(["Gas", "Liquid", "Solid (fastest)"]), "Which is fastest?", "A solid", "A gas", "They are all the same", "Fastest in solids."]
    ]), [
      ["Which medium is fastest for sound?", "A solid", "A gas|wg", "A liquid|wg", "Solid.", "OAK-TS"],
      ["Which is faster for sound, a liquid or a gas?", "A liquid", "A gas|td", "Neither|oc", "Liquid is faster.", "OAK-TS"],
      ["Can sound travel through a vacuum?", "No", "Yes|oc", "Only quietly|oc", "No particles.", "OAK-TS"],
      ["Why can sound not travel through a vacuum?", "There are no particles", "It is too cold|wg", "It is too bright|wg", "No particles.", "OAK-TS"],
      ["What do you expect from a bell in a sealed jar with no air?", "No sound", "A loud sound|fc", "A fast sound|fc", "No medium.", "OAK-HV"],
      ["If your ear touches a scratched desk, what do you hear?", "A sound that is clear", "No sound|oc", "A sound that is slower|td", "Solids carry sound well.", "OAK-VS"]
    ]),
    ctLv(5, "evidence", "check-travel-claims", [
      ctB("Check the claim. Sound travels through space. That is false. Space has no air.", gsSnd("No air", "space"), F("Sound cannot be heard in outer space as there is no air and therefore no medium"), [["claim", "something someone says is true"]]),
      ctB("Sound cannot travel through solids and liquids. That is also false. It travels through both.", T3([["Solids", "Yes"], ["Liquids", "Yes"], ["Gases", "Yes"]], "Mediums", ["#c8761f", "#2f5fd0", "#17856b"]), F("Sound travels faster through liquids than gases and fastest through solids"), [["liquid", "something that flows"]]),
      ctB("Sound is louder far away. False. The greater the distance, the quieter the sound.", tpChain(["Near", "Far", "Quieter"]), F("The greater the distance from the sound source, the quieter the sound"), [["distance", "how far away"]])
    ], ctClm([
      ["Travel: Ana says sound travels through outer space.", "Is Ana right?", "No, there is no air and so no medium", "Yes, easily|oc", "Yes, but quietly|oc", "No medium.", "OAK-HV"],
      ["Travel: Ben says sound cannot travel through solids or liquids.", "Is Ben right?", "No, it travels fastest through solids and faster through liquids than gases", "Yes, only air works|oc", "Yes, only gases work|oc", "It does.", "OAK-TS"],
      ["Travel: Cleo says the sound gets louder the further you walk away.", "Is Cleo right?", "No, the greater the distance, the quieter the sound", "Yes, always louder|td", "Yes, the same|fc", "Quieter.", "OAK-DS"]
    ]), [
      ["Does sound travel through outer space?", "No", "Yes|oc", "Yes, quietly|oc", "No medium.", "OAK-HV"],
      ["Can sound travel through solids?", "Yes", "No|oc", "Only through air|oc", "Yes.", "OAK-VS"],
      ["Can sound travel through liquids?", "Yes, faster than through gases", "No|oc", "Only in outer space|oc", "Yes.", "OAK-TS"],
      ["What happens to sound as you move away?", "It gets quieter", "It gets louder|td", "It stays the same|fc", "Quieter.", "OAK-DS"],
      ["In which medium does sound travel fastest?", "A solid", "A gas|wg", "A vacuum|oc", "Solids.", "OAK-TS"],
      ["Which is needed for sound to travel?", "A medium", "A vacuum|oc", "A shadow|wg", "Medium.", "OAK-HV"]
    ]),
    ctLv(6, "compare", "solid-or-air", [
      ctB("Compare sound through a solid and through air. Solids pass vibrations quickly.", gsSnd("Solid", "cups", "solid medium"), F("Vibrations travel through a solid medium more quickly"), [["compare", "say how things are alike and different"]]),
      ctB("Through a solid, sounds are louder and clearer. Through air, sound travels more slowly.", T3([["Solid", "Fast, louder, clearer"], ["Air", "Slower"]], "Solid and air", ["#c8761f", "#2f5fd0"]), F("Sound travels fastest through solids; air is a gas, and sound travels faster through liquids than gases"), [["gas", "a substance that spreads out to fill space"]]),
      ctB("Air and liquids are mediums too. Sound travels through both, but never through a vacuum.", T3([["Air", "Medium"], ["Liquid", "Medium"], ["Vacuum", "No medium"]], "Mediums", ["#2f5fd0", "#17856b", "#8a4a9e"]), F("Sound cannot travel through a vacuum, where there are no particles"), [["vacuum", "a space with nothing in it"]])
    ], ctSort("Solid or air?", "Which clue belongs to which?", "Through a solid", "Through air", [["Heard louder and more clearly", "paper", 0], ["Vibrations pass quickly", "paper", 0], ["A taut string", "paper", 0], ["Sound in a room", "paper", 1], ["Sound across a playground", "paper", 1], ["Slower than through a solid", "paper", 1]]), [
      ["Which carries sound faster, a solid or air?", "A solid", "Air|td", "They are the same|oc", "Solid.", "OAK-TS"],
      ["Which sounds louder and clearer?", "Sound through a solid", "Sound through a vacuum|fc", "Sound through a shadow|wg", "Solid.", "OAK-VS"],
      ["Which is a medium?", "A taut string", "A vacuum|oc", "A shadow|wg", "String.", "OAK-VS"],
      ["Which is not a medium?", "A vacuum", "Air|wg", "A taut string|wg", "No particles.", "OAK-TS"],
      ["Is sound faster in a liquid than in a gas?", "Yes", "No|td", "They are always the same|oc", "Liquid faster.", "OAK-TS"],
      ["What do vibrations need to travel?", "A medium", "Empty space|oc", "Darkness|wg", "Medium.", "OAK-HV"]
    ]),
    ctLv(7, "classify", "which-medium", [
      ctB("Name the medium. A taut string is a solid medium.", gsSnd("A solid medium", "cups"), F("Vibrations can be heard when travelling through some solids such as taut string and cups"), [["solid", "a material that keeps its shape"]]),
      ctB("Air is a medium for sound. A listener across a room hears sound through air.", gsSnd("Air as a medium", "travel", "air"), F("Sound travels from an object through a medium to our ears"), [["air", "the gas around us"]]),
      ctB("A vacuum has no medium. Outer space is like that.", gsSnd("No medium", "space"), F("Sound cannot be heard in outer space as there is no air and therefore no medium"), [["no medium", "nothing for sound to travel through"]])
    ], ctPrd("Which medium?", [
      ["Two cups are joined by a taut string.", gsSnd("Cup phone", "cups"), gsSnd("Solid", "cups"), "Which medium carries the sound?", "A solid string", "Outer space", "A shadow", "The string."],
      ["Someone across a room calls your name.", gsSnd("Calling", "travel", "air"), gsSnd("Through air", "travel", "air"), "Which medium carries the sound?", "Air", "A taut string", "A vacuum", "Air."],
      ["An astronaut taps a tool in empty space.", gsSnd("In space", "space"), gsSnd("No medium", "space"), "What does another astronaut hear with no air between them?", "No sound", "A loud sound", "A buzz", "No medium."]
    ]), [
      ["Which medium does a cup phone use?", "A solid string", "Outer space|oc", "A shadow|wg", "Solid string.", "OAK-VS"],
      ["Which medium carries a call across a room?", "Air", "A vacuum|oc", "A taut string|wg", "Air.", "OAK-HV"],
      ["What medium is there in outer space?", "None", "Lots of air|oc", "A string|wg", "No air.", "OAK-HV"],
      ["Which has the most particles to pass vibrations on?", "A solid", "A vacuum|oc", "None of them|oc", "A solid.", "OAK-TS"],
      ["Can sound be passed on where there are no particles?", "No", "Yes|oc", "Yes, quietly|oc", "No particles.", "OAK-TS"],
      ["Which of these can carry sound across a room?", "Air", "A vacuum|oc", "Nothing|oc", "Air.", "OAK-HV"]
    ]),
    ctLv(8, "explain", "explain-the-journey", [
      ctB("Explain the journey of a sound. An object vibrates.", tpChain(["Object vibrates"]), F("Sound travels from an object through a medium to our ears"), [["journey", "a trip from one place to another"]]),
      ctB("The vibrations travel through a medium such as air. The medium passes them on.", tpChain(["Vibrations", "Through air", "Passed on"]), F("Sounds are heard when vibrations travel from the object through a medium to our ear"), [["pass on", "give to the next part"]]),
      ctB("The vibrations reach our ear and we hear the sound.", tpChain(["Reach the ear", "Hear it"]), F("Sound travels from an object through a medium to our ears"), [["reach", "arrive at"]])
    ], ctExp("Explain the journey", "Fill in each step.", [
      ["The journey.", [["First the object...", "vibrates", "melts|wg", "sleeps|wg", "Vibrates."], ["The vibrations travel through a...", "medium", "colour|wg", "weight|wg", "Medium."], ["They reach our...", "ears", "eyes|wg", "toes|wg", "Ears."], ["We then... the sound", "hear", "see|wg", "smell|wg", "Hear."]]],
      ["Space and distance.", [["In space there is no...", "medium", "colour|wg", "light|wg", "Medium."], ["So sound cannot be... there", "heard", "seen|wg", "painted|wg", "Heard."], ["Far from a sound source it is...", "quieter", "louder|td", "faster|wg", "Quieter."], ["Close to a sound source it is...", "louder", "quieter|td", "silent|fc", "Louder."]]]
    ]), [
      ["What starts the journey of a sound?", "An object vibrating", "Our ears|td", "The air stopping|fc", "Vibrate.", "OAK-VS"],
      ["What carries the vibrations to us?", "A medium", "A shadow|wg", "A mirror|wg", "Medium.", "OAK-VS"],
      ["Where does the journey end for us to hear?", "At our ears", "At our feet|wg", "At the sun|wg", "Ears.", "OAK-VS"],
      ["Why is there no sound in outer space?", "There is no medium", "It is too small|wg", "It is too dark|wg", "No medium.", "OAK-HV"],
      ["What happens to sound as the distance increases?", "It gets quieter", "It gets louder|td", "It stays the same|fc", "Quieter.", "OAK-DS"],
      ["What do solids do to vibrations?", "Pass them quickly", "Block them completely|oc", "Make them slower|td", "Quickly.", "OAK-VS"]
    ]),
    ctLv(9, "order", "near-and-far", [
      ctB("Stand close to a sound source and it is loud.", tpChain(["Close", "Loud"]), F("The volume of a sound depends on the distance from the sound source"), [["source", "where something starts"]]),
      ctB("Move further away and the sound gets quieter.", tpChain(["Close", "Further", "Quieter"]), F("The greater the distance from the sound source, the quieter the sound"), [["further", "more distant"]]),
      ctB("Very far away it is quietest of all.", tpChain(["Close: loudest", "Further: quieter", "Very far: quietest"]), F("The greater the distance from the sound source, the quieter the sound"), [["quietest", "the least loud"]])
    ], ctPrd("What comes next?", [
      ["You stand 1 m from a speaker. Practice numbers. Then you step back.", tpChain(["1 m", "?"]), tpChain(["1 m", "Quieter"]), "What happens to the sound?", "It gets quieter", "It gets louder", "It stays the same", "Further is quieter."],
      ["You are 10 m away. You walk towards the speaker.", tpChain(["10 m", "?"]), tpChain(["10 m", "Louder"]), "What happens to the sound?", "It gets louder", "It gets quieter", "It stops", "Closer is louder."],
      ["Three friends stand at 2 m, 5 m and 9 m. Practice numbers.", tpChain(["2 m", "5 m", "9 m"]), tpChain(["2 m: loudest", "5 m", "9 m: quietest"]), "Who hears the quietest sound?", "The friend at 9 m", "The friend at 2 m", "They hear the same", "Furthest is quietest."]
    ]), [
      ["Who hears the loudest sound?", "Someone close to the source", "Someone far away|td", "Everyone the same|fc", "Close.", "OAK-DS"],
      ["Who hears the quietest sound?", "Someone far from the source", "Someone close to it|td", "Everyone the same|fc", "Far.", "OAK-DS"],
      ["What does the volume of a sound depend on?", "The distance from the sound source", "The colour of the room|wg", "The day of the week|wg", "Distance.", "OAK-DS"],
      ["If you walk away from a sound it gets...", "Quieter", "Louder|td", "Brighter|wg", "Quieter.", "OAK-DS"],
      ["Which order is loudest to quietest as you walk away?", "Close, further, very far", "Very far, further, close|td", "Further, close, very far|td", "Close first.", "OAK-DS"],
      ["Does a bell in a sealed jar with no air travel to our ears?", "No, there is no medium", "Yes, loudly|oc", "Yes, quickly|oc", "No medium.", "OAK-HV"]
    ]),
    ctLv(10, "diagnose", "fix-the-test", [
      ctB("Fix the test. In a fair test about distance, only the distance changes. Keep the sound source the same.", tpChain(["Change distance", "Keep source the same", "Measure volume"]), F("Pupils carry out and evaluate a fair test about the volume of sounds"), [["fair test", "a test where only one thing changes"]]),
      ctB("Scientists often evaluate a finished investigation and suggest improvements.", tpChain(["Do the test", "Evaluate it", "Improve it"]), F("Scientists often evaluate a completed investigation and suggest improvements"), [["evaluate", "judge how well it went"]]),
      ctB("The results should show it gets quieter as the distance grows.", tpChain(["Greater distance", "Quieter sound"]), F("The greater the distance from the sound source, the quieter the sound"), [["results", "what the test shows"]])
    ], ctClm([
      ["Test: Ana moved the speaker and also changed the speaker's volume. She says her distance test was fair.", "Is Ana right?", "No, only the distance should change in a fair test", "Yes, changing more is better|oc", "Yes, any test is fair|oc", "Keep the volume the same.", "OAK-DS"],
      ["Test: Ben says that once an investigation is finished there is nothing more to do.", "Is Ben right?", "No, scientists often evaluate it and suggest improvements", "Yes, nothing more to do|oc", "Yes, results are never improved|oc", "Evaluate.", "OAK-DS"],
      ["Test: Cleo found the sound was quieter further away. She says this shows distance does not matter.", "Is Cleo right?", "No, it shows greater distance means quieter sound", "Yes, distance does not matter|fc", "Yes, sounds get louder|td", "It matters.", "OAK-DS"]
    ]), [
      ["In a fair test about distance, what changes?", "Only the distance", "Everything|oc", "The speaker and the room|oc", "Only one thing.", "OAK-DS"],
      ["What do scientists do with a finished investigation?", "Evaluate it and suggest improvements", "Throw it away|oc", "Stop thinking about it|oc", "Evaluate.", "OAK-DS"],
      ["What does a distance test show?", "Greater distance means a quieter sound", "Greater distance means a louder sound|td", "Distance does not matter|fc", "Quieter.", "OAK-DS"],
      ["Which should stay the same in a distance test?", "The sound source", "The distance|oc", "The ear colour|wg", "Source.", "OAK-DS"],
      ["Which material test is a topic in Oak's unit?", "Investigating which materials are good sound insulators", "Counting stars|wg", "Painting sounds|wg", "Insulation.", "OAK-SI"],
      ["Can sound travel through a vacuum?", "No", "Yes|oc", "Yes, quietly|oc", "No.", "OAK-TS"]
    ]),
    ctLv(11, "calculate", "sums-with-sound", [
      ctB("Practice sums. A cup phone string is 6 m long and another is 4 m. These numbers are invented.", tpChain(["6 m", "4 m", "?"]), F("Vibrations can be heard when travelling through some solids such as taut string and cups"), [["difference", "how much more or less"]]),
      ctB("6 minus 4 is 2 m. The longer string is 2 m longer.", tpChain(["6 - 4", "= 2 m"]), F("Vibrations can be heard when travelling through some solids such as taut string and cups"), [["longer", "more in length"]]),
      ctB("Two friends hear a speaker from 3 m and 9 m. 9 minus 3 is 6 m further away. The friend at 9 m hears it quieter.", tpChain(["9 - 3", "= 6 m further", "Quieter"]), F("The greater the distance from the sound source, the quieter the sound"), [["further", "more distant"]])
    ], ctPrd("Practice sums", [
      ["Practice numbers: one string is 6 m, another 4 m.", tpChain(["6", "minus 4", "?"]), tpChain(["6 - 4", "= 2"]), "How much longer is the first?", "2 m", "10 m", "4 m", "6 minus 4 is 2."],
      ["Practice numbers: friends at 3 m and 9 m from a speaker.", tpChain(["9", "minus 3", "?"]), tpChain(["9 - 3", "= 6"]), "How much further is the second friend?", "6 m", "12 m", "3 m", "9 minus 3 is 6."],
      ["Practice numbers: 4 solids and 3 gases are tested.", tpChain(["4", "plus 3", "?"]), tpChain(["4 + 3", "= 7"]), "How many materials in all?", "7", "1", "12", "4 plus 3 is 7."]
    ]), [
      ["One string is 6 m and one is 4 m. How much longer is the first?", "2 m", "10 m|cs", "4 m|cs", "6 - 4.", "OAK-VS"],
      ["Friends stand at 3 m and 9 m. How much further is the second?", "6 m", "12 m|cs", "3 m|cs", "9 - 3.", "OAK-DS"],
      ["4 solids and 3 gases are tested. How many materials altogether?", "7", "1|cs", "12|cs", "4 + 3.", "OAK-VS"],
      ["Which friend hears the quieter sound, the one at 3 m or 9 m?", "The one at 9 m", "The one at 3 m|td", "Both the same|fc", "Further is quieter.", "OAK-DS"],
      ["Are the numbers in these sums from a real test?", "No, they are practice numbers", "Yes, measured by Oak|fc", "Yes, from space|fc", NOTE, "OAK-DS"],
      ["Which medium is fastest for sound?", "A solid", "A gas|wg", "A vacuum|oc", "Solid.", "OAK-TS"]
    ]),
    ctLv(12, "joined up", "the-whole-journey", [
      ctB("Put it together. Sound travels from a vibrating object through a medium to our ears.", gsSnd("The sound journey", "travel"), F("Sound travels from an object through a medium to our ears"), [["medium", "what sound travels through"]]),
      ctB("Solids, liquids and gases can all be mediums. Sound is fastest through solids and cannot travel through a vacuum.", T3([["Solid", "Fastest"], ["Liquid", "Faster than gas"], ["Vacuum", "None"]], "Mediums", ["#c8761f", "#17856b", "#8a4a9e"]), F("Sound travels fastest through solids, and sound cannot travel through a vacuum"), [["vacuum", "a space with nothing in it"]]),
      ctB("The further we are from the source, the quieter the sound.", tpChain(["Close", "Far", "Quieter"]), F("The greater the distance from the sound source, the quieter the sound"), [["source", "where it starts"]])
    ], ctExp("The whole journey", "Join it all up.", [
      ["Travelling.", [["Sound travels through a...", "medium", "mirror|wg", "shadow|wg", "Medium."], ["It travels fastest through...", "solids", "a vacuum|oc", "gases|td", "Solids."], ["It cannot travel through a...", "vacuum", "string|wg", "desk|wg", "Vacuum."], ["Outer space has no air, so no...", "medium", "colour|wg", "sound|wg", "Medium."]]],
      ["Hearing it.", [["Vibrations reach our...", "ears", "eyes|wg", "toes|wg", "Ears."], ["A taut string can be a... medium", "solid", "gas|wg", "vacuum|oc", "Solid."], ["Greater distance means a... sound", "quieter", "louder|td", "faster|wg", "Quieter."], ["In a fair test only one thing...", "changes", "stays|wg", "vanishes|wg", "Changes."]]]
    ]), [
      ["What does sound travel through?", "A medium", "A vacuum|oc", "A shadow|wg", "Medium.", "OAK-VS"],
      ["Which medium is fastest?", "A solid", "A gas|wg", "A vacuum|oc", "Solid.", "OAK-TS"],
      ["Can sound travel through a vacuum?", "No", "Yes|oc", "Yes, quietly|oc", "No.", "OAK-TS"],
      ["Why can we not hear sound in outer space?", "There is no air and so no medium", "It is too far|wg", "It is too cold|wg", "No medium.", "OAK-HV"],
      ["What happens to sound as distance grows?", "It gets quieter", "It gets louder|td", "It stays the same|fc", "Quieter.", "OAK-DS"],
      ["Are sounds through a solid louder and clearer?", "Yes", "No|td", "No, they are silent|oc", "Yes.", "OAK-VS"]
    ])
  ]);
})();
