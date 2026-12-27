// Science Year 4: Pitch and volume (Oak National Academy, Introduction to sound). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const SRC = [
    S("OAK-LQ", "Louder and quieter sounds (Year 4): large vibrations create loud sounds and small vibrations create quiet sounds; volume describes how loud or quiet a sound is; the volume of a sound can be changed; pupils may think larger objects make louder sounds and may not link the size of vibrations to volume", BASE + "louder-and-quieter-sounds"),
    S("OAK-SI", "Sound insulation (Year 4): the volume of a sound is how loud or quiet it is and volume is measured in decibels, dB", BASE + "sound-insulation"),
    S("OAK-HL", "Higher and lower sounds (Year 4): pitch describes how high or low a sound is; pitch and volume are different things; high volume sounds do not have a high pitch; a mouse squeaking produces a high pitched sound, not thunder; different objects produce different pitch sounds when they vibrate; some objects vibrate to produce more than one pitched sound; children may think high sounds are loud and low sounds are quiet", BASE + "higher-and-lower-sounds"),
    S("OAK-CP", "Changing the pitch of sounds (Year 4): pitch describes how low or high a sound is and the unit for measuring pitch is hertz, Hz; scientists look for patterns in sets of results; changing the length of the vibrating object can affect the pitch of the sound it produces", BASE + "changing-the-pitch-of-sounds"),
    S("OAK-MI", "Musical instruments and pitch (Year 4): changing the length of the vibrating object can affect the pitch; larger vibrating objects make lower pitched sounds and smaller vibrating objects make higher pitched sounds; pitch is measured in hertz and volume in decibels", "https://thenational.academy/teachers/programmes/science-primary-ks2/units/introduction-to-sound/lessons/musical-instruments-and-pitch")
  ];
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";

  gkTopic("sci4-pitchvol", "sound", "Sound", "Pitch and volume", SRC, [
    ctLv(1, "recognise", "pitch-or-volume", [
      ctB("Volume describes how loud or quiet a sound is.", gsSnd("Volume", "amp", "big"), F("Volume describes how loud or quiet a sound is"), [["volume", "how loud or quiet a sound is"]]),
      ctB("Pitch describes how high or low a sound is.", gsSnd("Pitch", "pitch", "high"), F("Pitch describes how high or low a sound is"), [["pitch", "how high or low a sound is"]]),
      ctB("Pitch and volume are different things.", T3([["Volume", "Loud or quiet"], ["Pitch", "High or low"]], "Different things", ["#c8501f", "#8a4a9e"]), F("Pitch and volume are different things"), [["different", "not the same"]])
    ], ctSort("Volume or pitch?", "Which word belongs to which?", "Volume", "Pitch", [["Loud", "paper", 0], ["Quiet", "paper", 0], ["Decibels", "paper", 0], ["High", "paper", 1], ["Low", "paper", 1], ["Hertz", "paper", 1]]), [
      ["What does volume describe?", "How loud or quiet a sound is", "How high or low a sound is|wg", "How old a sound is|wg", "Loud or quiet.", "OAK-LQ"],
      ["What does pitch describe?", "How high or low a sound is", "How loud or quiet a sound is|wg", "How far a sound goes|wg", "High or low.", "OAK-HL"],
      ["Are pitch and volume the same thing?", "No", "Yes|oc", "Yes, always|oc", "Different.", "OAK-HL"],
      ["Which word is about volume?", "Loud", "High|wg", "Hertz|wg", "Loud.", "OAK-LQ"],
      ["Which word is about pitch?", "Low", "Quiet|wg", "Decibels|wg", "Low.", "OAK-HL"],
      ["Which unit measures volume?", "Decibels", "Hertz|wg", "Metres|wg", "dB.", "OAK-SI"]
    ]),
    ctLv(2, "observe", "big-and-small-vibrations", [
      ctB("Large vibrations create loud sounds.", gsSnd("Loud sound", "amp", "big"), F("Large vibrations create loud sounds"), [["large", "big"]]),
      ctB("Small vibrations create quiet sounds.", gsSnd("Quiet sound", "amp", "small"), F("Small vibrations create quiet sounds"), [["small", "little"]]),
      ctB("The volume of a sound can be changed.", gsSnd("Louder or quieter", "pair", "vol"), F("The volume of a sound can be changed"), [["changed", "made different"]])
    ], ctSort("Loud or quiet?", "Look at the vibration size.", "Loud sound", "Quiet sound", [["Large vibrations", "paper", 0], ["A big wiggle on the wave", "paper", 0], ["A shout", "paper", 0], ["Small vibrations", "paper", 1], ["A small wiggle on the wave", "paper", 1], ["A whisper", "paper", 1]]), [
      ["What do large vibrations create?", "Loud sounds", "Quiet sounds|td", "No sounds|fc", "Loud.", "OAK-LQ"],
      ["What do small vibrations create?", "Quiet sounds", "Loud sounds|td", "No sounds|fc", "Quiet.", "OAK-LQ"],
      ["Can the volume of a sound be changed?", "Yes", "No, never|oc", "No, it is fixed|oc", "It can.", "OAK-LQ"],
      ["What does volume depend on?", "The size of the vibrations", "The colour of the object|wg", "The shape of the room|wg", "Vibration size.", "OAK-LQ"],
      ["Which wave shows a loud sound?", "The one with large wiggles", "The one with small wiggles|td", "A flat line|fc", "Large.", "OAK-LQ"],
      ["Which wave shows a quiet sound?", "The one with small wiggles", "The one with large wiggles|td", "A very tall one|td", "Small.", "OAK-LQ"]
    ]),
    ctLv(3, "apply", "high-and-low-pitch", [
      ctB("A mouse squeaking makes a high pitched sound.", gsSnd("High pitch", "pitch", "high"), F("A mouse squeaking produces a high pitched sound"), [["squeak", "a short high sound"]]),
      ctB("Different objects produce different pitch sounds when they vibrate.", T3([["Mouse", "High"], ["Thunder", "Low"]], "Different pitches", ["#8a4a9e", "#17856b"]), F("Different objects produce different pitch sounds when they vibrate"), [["different", "not the same"]]),
      ctB("Some objects make more than one pitched sound.", gsSnd("Low pitch", "pitch", "low"), F("Some objects vibrate to produce more than one pitched sound"), [["more than one", "two or more"]])
    ], ctExp("High, low, loud, quiet", "Say what it is.", [
      ["Pitch.", [["Pitch describes how... or low a sound is", "high", "loud|wg", "far|wg", "High."], ["A mouse squeaking makes a... pitched sound", "high", "low|wg", "silent|fc", "High."], ["Different objects make different... sounds", "pitch", "colour|wg", "shape|wg", "Pitch."], ["Some objects make more than one... sound", "pitched", "coloured|wg", "weighed|wg", "Pitched."]]],
      ["Volume.", [["Volume describes how... or quiet a sound is", "loud", "high|wg", "low|wg", "Loud."], ["Large vibrations make... sounds", "loud", "quiet|td", "no|fc", "Loud."], ["Small vibrations make... sounds", "quiet", "loud|td", "no|fc", "Quiet."], ["Volume can be...", "changed", "never changed|oc", "ignored|wg", "Changed."]]]
    ]), [
      ["Which makes a high pitched sound?", "A mouse squeaking", "Thunder|wg", "Lightning|wg", "Mouse.", "OAK-HL"],
      ["Do different objects make different pitched sounds?", "Yes", "No, all the same|oc", "No, only one pitch|oc", "Different.", "OAK-HL"],
      ["Can one object make more than one pitched sound?", "Yes, some can", "No, never|oc", "No, only one|oc", "Some do.", "OAK-HL"],
      ["What do large vibrations make?", "Loud sounds", "Quiet sounds|td", "No sounds|fc", "Loud.", "OAK-LQ"],
      ["What does pitch describe?", "How high or low a sound is", "How loud a sound is|wg", "How far a sound goes|wg", "High or low.", "OAK-HL"],
      ["What do small vibrations make?", "Quiet sounds", "Loud sounds|td", "High sounds|wg", "Quiet.", "OAK-LQ"]
    ]),
    ctLv(4, "infer", "predict-pitch-and-volume", [
      ctB("Bigger vibrations mean a louder sound.", gsSnd("Bigger vibrations", "amp", "big"), F("Large vibrations create loud sounds and small vibrations create quiet sounds"), [["predict", "say what will happen"]]),
      ctB("A smaller vibrating object gives a higher pitch. A larger one gives a lower pitch.", T3([["Smaller object", "Higher pitch"], ["Larger object", "Lower pitch"]], "Size and pitch", ["#8a4a9e", "#17856b"]), F("Larger vibrating objects make lower pitched sounds and smaller vibrating objects make higher pitched sounds"), [["smaller", "less in size"]]),
      ctB("Changing the length of the vibrating object can change the pitch.", tpChain(["Change the length", "Vibrating changes", "Pitch changes"]), F("Changing the length of the vibrating object can affect the pitch of the sound it produces"), [["length", "how long something is"]])
    ], ctPrd("What do you predict?", [
      ["The vibrations of a sound get larger.", gsSnd("Bigger", "amp", "big"), gsSnd("Louder", "amp", "big"), "What happens to the volume?", "It gets louder", "It gets quieter", "It stays the same", "Large vibrations are loud."],
      ["A smaller object vibrates.", tpChain(["Smaller object", "?"]), tpChain(["Smaller object", "Higher pitch"]), "What happens to the pitch?", "It is higher", "It is lower", "It is silent", "Smaller is higher."],
      ["A larger object vibrates.", tpChain(["Larger object", "?"]), tpChain(["Larger object", "Lower pitch"]), "What happens to the pitch?", "It is lower", "It is higher", "It is silent", "Larger is lower."]
    ]), [
      ["Vibrations get smaller. What happens to the volume?", "It gets quieter", "It gets louder|td", "It stays the same|fc", "Small is quiet.", "OAK-LQ"],
      ["A smaller vibrating object makes a sound that is...", "Higher pitched", "Lower pitched|td", "Silent|fc", "Smaller higher.", "OAK-MI"],
      ["A larger vibrating object makes a sound that is...", "Lower pitched", "Higher pitched|td", "Silent|fc", "Larger lower.", "OAK-MI"],
      ["What can changing the length of a vibrating object change?", "The pitch", "The colour|wg", "The weight of the room|wg", "Pitch.", "OAK-CP"],
      ["Do larger objects always make louder sounds?", "No, large vibrations do", "Yes, always|oc", "Yes, because they are heavy|oc", "Large vibrations.", "OAK-LQ"],
      ["What do large vibrations make?", "Loud sounds", "Quiet sounds|td", "No sounds|fc", "Loud.", "OAK-LQ"]
    ]),
    ctLv(5, "evidence", "check-pitch-claims", [
      ctB("Check the claim. Pitch and volume are the same. That is false. They are different things.", T3([["Pitch", "High or low"], ["Volume", "Loud or quiet"]], "Not the same", ["#8a4a9e", "#c8501f"]), F("Pitch and volume are different things"), [["claim", "something someone says is true"]]),
      ctB("High sounds are loud and low sounds are quiet. That is a common mistake. A sound can be high and quiet.", gsSnd("High but quiet", "pitch", "high"), F("Children may think that high sounds are loud and low sounds are quiet"), [["mistake", "something done wrongly"]]),
      ctB("Larger objects always make louder sounds. Also a mistake. Large vibrations make loud sounds.", gsSnd("Large vibrations", "amp", "big"), F("Pupils may think larger objects make louder sounds and may not link the size of vibrations to volume"), [["link", "connect"]])
    ], ctClm([
      ["Sound: Ana says pitch and volume are the same thing.", "Is Ana right?", "No, they are different things", "Yes, the same|oc", "Yes, in all sounds|oc", "Different.", "OAK-HL"],
      ["Sound: Ben says all high sounds are loud and all low sounds are quiet.", "Is Ben right?", "No, that is a common mistake", "Yes, always|oc", "Yes, because high is up|oc", "A mistake.", "OAK-HL"],
      ["Sound: Cleo says larger objects always make louder sounds.", "Is Cleo right?", "No, large vibrations make loud sounds", "Yes, always|oc", "Yes, because they are heavy|oc", "Large vibrations.", "OAK-LQ"]
    ]), [
      ["Are pitch and volume the same?", "No", "Yes|oc", "Yes, always|oc", "Different.", "OAK-HL"],
      ["Are high sounds always loud?", "No", "Yes|oc", "Yes, because high is up|oc", "A mistake.", "OAK-HL"],
      ["What makes a loud sound?", "Large vibrations", "Large objects|oc", "High pitch|oc", "Large vibrations.", "OAK-LQ"],
      ["Can the volume of a sound be changed?", "Yes", "No|oc", "Only the pitch can|oc", "It can.", "OAK-LQ"],
      ["Which unit measures pitch?", "Hertz", "Decibels|wg", "Metres|wg", "Hz.", "OAK-CP"],
      ["Which unit measures volume?", "Decibels", "Hertz|wg", "Metres|wg", "dB.", "OAK-SI"]
    ]),
    ctLv(6, "compare", "volume-against-pitch", [
      ctB("Compare volume and pitch. Volume is about loud and quiet. Pitch is about high and low.", T3([["Volume", "Loud or quiet"], ["Pitch", "High or low"]], "Compare", ["#c8501f", "#8a4a9e"]), F("Volume describes how loud or quiet a sound is, and pitch describes how high or low a sound is"), [["compare", "say how things are alike and different"]]),
      ctB("Volume depends on the size of the vibrations. Large vibrations are loud.", gsSnd("Volume", "amp", "big"), F("Large vibrations create loud sounds and small vibrations create quiet sounds"), [["depends", "is decided by"]]),
      ctB("Volume is measured in decibels. Pitch is measured in hertz.", T3([["Volume", "Decibels, dB"], ["Pitch", "Hertz, Hz"]], "Units", ["#c8501f", "#8a4a9e"]), F("Pitch is measured in hertz and volume in decibels"), [["unit", "what something is measured in"]])
    ], ctSort("Volume or pitch?", "Match the clue.", "Volume", "Pitch", [["Large vibrations", "paper", 0], ["Small vibrations", "paper", 0], ["Loud or quiet", "paper", 0], ["High or low", "paper", 1], ["Measured in hertz", "paper", 1], ["A mouse squeaking", "paper", 1]]), [
      ["Which is measured in decibels?", "Volume", "Pitch|wg", "Neither|oc", "Volume.", "OAK-SI"],
      ["Which is measured in hertz?", "Pitch", "Volume|wg", "Neither|oc", "Pitch.", "OAK-CP"],
      ["Which describes loud or quiet?", "Volume", "Pitch|wg", "Hertz|wg", "Volume.", "OAK-LQ"],
      ["Which describes high or low?", "Pitch", "Volume|wg", "Decibels|wg", "Pitch.", "OAK-HL"],
      ["What does vibration size change?", "The volume", "The pitch only|wg", "Nothing|fc", "Volume.", "OAK-LQ"],
      ["Are loud and high the same thing?", "No", "Yes|oc", "Yes, in all sounds|oc", "Different.", "OAK-HL"]
    ]),
    ctLv(7, "classify", "high-or-low", [
      ctB("A high pitched sound is a high sound, like a mouse squeaking.", gsSnd("High pitch", "pitch", "high"), F("A mouse squeaking produces a high pitched sound"), [["high pitched", "a high sound"]]),
      ctB("A low pitched sound is a deep sound.", gsSnd("Low pitch", "pitch", "low"), F("Pitch describes how high or low a sound is"), [["deep", "low in pitch"]]),
      ctB("Thunder is not the high pitched one in Oak's question. A mouse squeaking is.", T3([["Mouse squeaking", "High pitch"], ["Thunder", "Not the high one"]], "Which is high?", ["#8a4a9e", "#17856b"]), F("A mouse squeaking produces a high pitched sound, not thunder"), [["thunder", "the rumbling sound after lightning"]])
    ], ctPrd("Which is it?", [
      ["Which of these produces a high pitched sound?", tpChain(["Mouse squeaking", "Thunder", "Lightning"]), tpChain(["A mouse squeaking", "High pitch"]), "Which is high pitched?", "A mouse squeaking", "Thunder", "Lightning", "Oak says the mouse."],
      ["A wave has very tight wiggles, with lots of them.", gsSnd("Tight wiggles", "pitch", "high"), gsSnd("High pitch", "pitch", "high"), "What pitch is it?", "High", "Low", "None", "Many wiggles means high."],
      ["A wave has just a few wide wiggles.", gsSnd("Wide wiggles", "pitch", "low"), gsSnd("Low pitch", "pitch", "low"), "What pitch is it?", "Low", "High", "None", "Few wiggles means low."]
    ]), [
      ["Which produces a high pitched sound?", "A mouse squeaking", "Thunder|wg", "Lightning|wg", "Mouse.", "OAK-HL"],
      ["A wave with many tight wiggles shows...", "A high pitch", "A low pitch|wg", "Silence|fc", "High.", "OAK-HL"],
      ["A wave with a few wide wiggles shows...", "A low pitch", "A high pitch|wg", "Silence|fc", "Low.", "OAK-HL"],
      ["What does pitch describe?", "How high or low a sound is", "How loud a sound is|wg", "How far it goes|wg", "High or low.", "OAK-HL"],
      ["Can high and low pitched sounds be loud?", "Yes, pitch and volume are different", "No, high is always quiet|oc", "No, low is always loud|oc", "Different.", "OAK-HL"],
      ["What size vibrations make a loud sound?", "Large", "Small|td", "None|fc", "Large.", "OAK-LQ"]
    ]),
    ctLv(8, "explain", "explain-pitch-and-length", [
      ctB("Explain how to change pitch. Change the length of the vibrating object.", tpChain(["Change length", "Pitch changes"]), F("Changing the length of the vibrating object can affect the pitch of the sound it produces"), [["length", "how long something is"]]),
      ctB("Larger vibrating objects make lower pitched sounds.", T3([["Larger", "Lower pitch"], ["Smaller", "Higher pitch"]], "Pattern", ["#17856b", "#8a4a9e"]), F("Larger vibrating objects make lower pitched sounds and smaller vibrating objects make higher pitched sounds"), [["pattern", "something that repeats in the results"]]),
      ctB("Scientists look for patterns in sets of results to tell how one thing affects another.", tpChain(["Set of results", "Look for a pattern", "How one thing affects another"]), F("Scientists look for patterns in sets of results to tell them how one thing affects another thing"), [["results", "what a test shows"]])
    ], ctExp("Explain it", "Fill in each step.", [
      ["Changing pitch.", [["Changing the... of the vibrating object can affect the pitch", "length", "colour|wg", "name|wg", "Length."], ["Larger vibrating objects make... pitched sounds", "lower", "higher|td", "silent|fc", "Lower."], ["Smaller vibrating objects make... pitched sounds", "higher", "lower|td", "silent|fc", "Higher."], ["Scientists look for... in sets of results", "patterns", "colours|wg", "names|wg", "Patterns."]]],
      ["Changing volume.", [["Large vibrations make... sounds", "loud", "quiet|td", "no|fc", "Loud."], ["Small vibrations make... sounds", "quiet", "loud|td", "no|fc", "Quiet."], ["Volume is measured in...", "decibels", "hertz|wg", "metres|wg", "dB."], ["Pitch is measured in...", "hertz", "decibels|wg", "metres|wg", "Hz."]]]
    ]), [
      ["How can you change the pitch of a vibrating object?", "Change its length", "Change its colour|wg", "Change its name|wg", "Length.", "OAK-CP"],
      ["Which makes a lower pitched sound?", "A larger vibrating object", "A smaller vibrating object|td", "A silent object|fc", "Larger lower.", "OAK-MI"],
      ["Which makes a higher pitched sound?", "A smaller vibrating object", "A larger vibrating object|td", "A silent object|fc", "Smaller higher.", "OAK-MI"],
      ["What do scientists look for in results?", "Patterns", "Mistakes only|oc", "Colours|wg", "Patterns.", "OAK-CP"],
      ["What does a pattern tell scientists?", "How one thing affects another", "What colour the room is|wg", "Nothing|fc", "Affects.", "OAK-CP"],
      ["What makes a loud sound?", "Large vibrations", "Small vibrations|td", "High pitch|oc", "Large.", "OAK-LQ"]
    ]),
    ctLv(9, "order", "lowest-to-highest", [
      ctB("Put vibrating objects in order of pitch. The largest makes the lowest sound.", tpChain(["Largest", "Medium", "Smallest"]), F("Larger vibrating objects make lower pitched sounds and smaller vibrating objects make higher pitched sounds"), [["order", "put one after the other"]]),
      ctB("So from lowest to highest pitch the order is largest, medium, smallest.", tpChain(["Largest: lowest", "Medium: higher", "Smallest: highest"]), F("Larger vibrating objects make lower pitched sounds and smaller vibrating objects make higher pitched sounds"), [["lowest", "the least high"]]),
      ctB("Order volume too. Larger vibrations are louder. So small, medium, large goes from quietest to loudest.", tpChain(["Small: quietest", "Medium", "Large: loudest"]), F("Large vibrations create loud sounds and small vibrations create quiet sounds"), [["loudest", "the most loud"]])
    ], ctPrd("What comes next?", [
      ["Three objects: large, medium, small. Which has the lowest pitch?", tpChain(["Large", "Medium", "Small"]), tpChain(["Large: lowest pitch"]), "Which is the lowest?", "The large one", "The small one", "They are the same", "Larger lower."],
      ["Three objects: large, medium, small. Which has the highest pitch?", tpChain(["Large", "Medium", "Small"]), tpChain(["Small: highest pitch"]), "Which is the highest?", "The small one", "The large one", "They are the same", "Smaller higher."],
      ["Vibrations small, medium, large. Which sound is loudest?", tpChain(["Small", "Medium", "Large"]), tpChain(["Large: loudest"]), "Which is the loudest?", "Large vibrations", "Small vibrations", "They are the same", "Large is loud."]
    ]), [
      ["Which pitch is lowest?", "From the largest vibrating object", "From the smallest vibrating object|td", "From a silent object|fc", "Largest.", "OAK-MI"],
      ["Which pitch is highest?", "From the smallest vibrating object", "From the largest vibrating object|td", "From a silent object|fc", "Smallest.", "OAK-MI"],
      ["Which is loudest?", "Large vibrations", "Small vibrations|td", "No vibrations|fc", "Large.", "OAK-LQ"],
      ["Which is quietest?", "Small vibrations", "Large vibrations|td", "High pitch|wg", "Small.", "OAK-LQ"],
      ["Which order is lowest to highest pitch?", "Largest, medium, smallest", "Smallest, medium, largest|td", "Medium, smallest, largest|td", "Largest first.", "OAK-MI"],
      ["Which unit measures pitch?", "Hertz", "Decibels|wg", "Metres|wg", "Hz.", "OAK-CP"]
    ]),
    ctLv(10, "diagnose", "fix-the-pitch-test", [
      ctB("Fix the test. To find a pitch pattern, change only the length of the vibrating object and keep other things the same.", tpChain(["Change length", "Keep the rest same", "Compare pitch"]), F("Changing the length of the vibrating object can affect the pitch of the sound it produces"), [["fair", "only one thing changes"]]),
      ctB("Fix the claim. A quiet sound can still be high. Pitch and volume are different.", gsSnd("High but small", "pitch", "high"), F("Pitch and volume are different things"), [["different", "not the same"]]),
      ctB("Fix the unit. Volume is measured in decibels. Pitch is measured in hertz.", T3([["Volume", "dB"], ["Pitch", "Hz"]], "Units", ["#c8501f", "#8a4a9e"]), F("Pitch is measured in hertz and volume in decibels"), [["decibel", "the unit for volume"]])
    ], ctClm([
      ["Test: Ana says pitch is measured in decibels.", "Is Ana right?", "No, pitch is measured in hertz and volume in decibels", "Yes, in decibels|oc", "Yes, in metres|oc", "Hertz.", "OAK-MI"],
      ["Test: Ben says a high pitched sound can never be quiet.", "Is Ben right?", "No, pitch and volume are different things", "Yes, never quiet|oc", "Yes, high is always loud|oc", "Different.", "OAK-HL"],
      ["Test: Cleo changed the length and the thickness of the string and says she found out how length changes pitch.", "Is Cleo right?", "No, only the length should change to see its effect", "Yes, changing more is better|oc", "Yes, any test works|oc", "One thing.", "OAK-CP"]
    ]), [
      ["Which unit measures volume?", "Decibels", "Hertz|wg", "Metres|wg", "dB.", "OAK-SI"],
      ["Which unit measures pitch?", "Hertz", "Decibels|wg", "Metres|wg", "Hz.", "OAK-CP"],
      ["Can a high sound be quiet?", "Yes, pitch and volume are different", "No, never|oc", "No, high is always loud|oc", "Different.", "OAK-HL"],
      ["In a test on length and pitch, what changes?", "Only the length", "Everything at once|oc", "The room and the name|oc", "One thing.", "OAK-CP"],
      ["What can changing length do to the pitch?", "Affect it", "Nothing|fc", "Make it silent|fc", "Affect.", "OAK-CP"],
      ["What do large vibrations make?", "Loud sounds", "Quiet sounds|td", "High sounds|wg", "Loud.", "OAK-LQ"]
    ]),
    ctLv(11, "calculate", "sums-with-sound", [
      ctB("Practice sums with invented numbers. A ruler hangs over the desk 30 cm and then 10 cm.", tpChain(["30 cm", "10 cm", "?"]), F("Changing the length of the vibrating object can affect the pitch of the sound it produces"), [["shorter", "less long"]]),
      ctB("30 minus 10 is 20 cm shorter. A shorter vibrating ruler gives a higher pitch.", tpChain(["30 - 10", "= 20 cm shorter"]), F("Larger vibrating objects make lower pitched sounds and smaller vibrating objects make higher pitched sounds"), [["difference", "how much more or less"]]),
      ctB("Three sounds measure 40, 60 and 80 on a volume meter. These are practice numbers. 80 minus 40 is 40.", tpChain(["80 - 40", "= 40"]), F("Volume is measured in decibels"), [["meter", "something that measures"]])
    ], ctPrd("Practice sums", [
      ["Practice numbers: the ruler is 30 cm and then 10 cm.", tpChain(["30", "minus 10", "?"]), tpChain(["30 - 10", "= 20"]), "How much shorter is it?", "20 cm", "40 cm", "10 cm", "30 minus 10 is 20."],
      ["Practice numbers: volume readings 40 dB and 80 dB.", tpChain(["80", "minus 40", "?"]), tpChain(["80 - 40", "= 40"]), "How much louder is the second?", "40 dB", "120 dB", "80 dB", "80 minus 40 is 40."],
      ["Practice numbers: 3 loud sounds and 5 quiet sounds.", tpChain(["3", "plus 5", "?"]), tpChain(["3 + 5", "= 8"]), "How many sounds in total?", "8", "2", "15", "3 plus 5 is 8."]
    ]), [
      ["A ruler goes from 30 cm to 10 cm. How much shorter?", "20 cm", "40 cm|cs", "10 cm|cs", "30 - 10.", "OAK-CP"],
      ["Readings of 40 dB and 80 dB. How much louder is the second?", "40 dB", "120 dB|cs", "80 dB|cs", "80 - 40.", "OAK-SI"],
      ["3 loud sounds and 5 quiet sounds. How many in total?", "8", "2|cs", "15|cs", "3 + 5.", "OAK-LQ"],
      ["Which pitch does the shorter ruler have, higher or lower?", "Higher", "Lower|td", "It is silent|fc", "Smaller higher.", "OAK-MI"],
      ["Are the numbers in these sums from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-SI"],
      ["Which unit measures volume?", "Decibels", "Hertz|wg", "Metres|wg", "dB.", "OAK-SI"]
    ]),
    ctLv(12, "joined up", "pitch-volume-and-vibration", [
      ctB("Put it together. Sounds are made by vibrations. Large vibrations make loud sounds.", gsSnd("Volume", "amp", "big"), F("Large vibrations create loud sounds and small vibrations create quiet sounds"), [["vibration", "very fast movement from side to side"]]),
      ctB("Pitch is how high or low a sound is. Smaller vibrating objects make higher pitched sounds.", gsSnd("Pitch", "pitch", "high"), F("Smaller vibrating objects make higher pitched sounds and larger ones make lower pitched sounds"), [["pitch", "how high or low a sound is"]]),
      ctB("Pitch and volume are different things. Volume is measured in decibels and pitch in hertz.", T3([["Volume", "Decibels, dB"], ["Pitch", "Hertz, Hz"]], "Different things", ["#c8501f", "#8a4a9e"]), F("Pitch and volume are different things; pitch is measured in hertz and volume in decibels"), [["different", "not the same"]])
    ], ctExp("The whole idea", "Join it all up.", [
      ["Volume.", [["Large vibrations make... sounds", "loud", "quiet|td", "no|fc", "Loud."], ["Small vibrations make... sounds", "quiet", "loud|td", "no|fc", "Quiet."], ["Volume is measured in...", "decibels", "hertz|wg", "metres|wg", "dB."], ["Larger objects do not always make... sounds", "louder", "quieter|td", "higher|wg", "Not always."]]],
      ["Pitch.", [["Pitch describes how... or low a sound is", "high", "loud|wg", "far|wg", "High."], ["Smaller vibrating objects make... pitched sounds", "higher", "lower|td", "silent|fc", "Higher."], ["Pitch is measured in...", "hertz", "decibels|wg", "metres|wg", "Hz."], ["Pitch and volume are...", "different", "the same|oc", "unknown|wg", "Different."]]]
    ]), [
      ["What do large vibrations make?", "Loud sounds", "Quiet sounds|td", "High sounds|wg", "Loud.", "OAK-LQ"],
      ["What does pitch describe?", "How high or low a sound is", "How loud a sound is|wg", "How far a sound goes|wg", "High or low.", "OAK-HL"],
      ["Which makes a higher pitched sound?", "A smaller vibrating object", "A larger vibrating object|td", "A silent object|fc", "Smaller higher.", "OAK-MI"],
      ["Which unit measures volume?", "Decibels", "Hertz|wg", "Metres|wg", "dB.", "OAK-SI"],
      ["Are pitch and volume the same thing?", "No", "Yes|oc", "Yes, always|oc", "Different.", "OAK-HL"],
      ["What can changing the length of a vibrating object affect?", "The pitch", "The colour|wg", "The room|wg", "Pitch.", "OAK-CP"]
    ])
  ]);
})();
