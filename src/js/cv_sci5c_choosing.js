// Science Year 5: Choosing materials with fair tests (Oak National Academy, Properties, changes and separating materials). 12 levels.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/properties-changes-and-separating-materials/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const C = function (k, label, sub) { return { k: k, label: label, sub: sub || "" }; };
  const SRC = [
    S("OAK-TPL", "Thermal insulators: plan (Year 5): a thermal insulator does not allow heat to pass through easily; different materials can be suitable or unsuitable for thermal insulation depending on their properties; in a comparative test the variable that is changed has names or labels; to control variables means to keep them the same throughout an investigation; a variable is something that can be changed, measured or kept the same; children may think thermal insulators only keep warm things warm, but they also keep cold things cold; a prediction says what you think will happen", BASE + "thermal-insulators-plan"),
    S("OAK-TDR", "Thermal insulators: do and review (Year 5): scientists carry out different types of enquiry and take accurate measurements with equipment; in a comparative test the changed variable has names or labels such as types of cup; the results of a test are what happened or what was found out; a conclusion explains what the results show or mean; judge heat loss by the change in temperature, as pupils may wrongly think the cup with the lowest final temperature lost the most heat; a stopwatch measures time, a measuring jug measures volume, a tape measure measures distance and a thermometer measures temperature; cost is not a physical property of a material", BASE + "thermal-insulators-do-and-review"),
    S("OAK-TUS", "Everyday uses of thermal insulators (Year 5): thermal insulators stop us burning ourselves or surfaces when using hot objects in the kitchen; materials that contain trapped pockets of air make good thermal insulators; thermal insulators can be used to keep cold things cold; a comparative test can investigate which cup is most suitable for keeping cold drinks cold; suitable means right or acceptable for a purpose", BASE + "everyday-uses-of-thermal-insulators"),
    S("OAK-USE", "Uses of everyday materials (Year 5): scientists test the properties of materials and engineers choose materials for uses based on their physical properties", BASE + "uses-of-everyday-materials")
  ];

  g5Topic("sci5-choosing", "mat5", "Properties and changes of materials", "Choosing materials with fair tests", SRC, [
    ctLv(1, "recognise", "insulator-words", [
      ctB("A thermal insulator is a material that does not let heat pass through easily.", g5cRow("Insulators", [C("foamcup", "Foam cup"), C("fabric", "Thick fabric")]), F("A thermal insulator is a material that does not allow heat to pass through easily"), [["thermal insulator", "does not let heat through easily"]]),
      ctB("A thermal conductor lets heat pass through easily.", g5cRow("Conductor", [C("metalcup", "Metal cup", "conductor")]), F("A thermal conductor is a material that allows heat to pass through it easily"), [["thermal conductor", "lets heat through easily"]]),
      ctB("Materials that hold trapped pockets of air make good thermal insulators.", g5cRow("Trapped air", [C("glove", "Oven glove", "air pockets")]), F("Materials that contain trapped pockets of air make good thermal insulators"), [["trapped", "held in"]])
    ], ctSort("Insulator or conductor?", "Which group?", "Thermal insulator", "Thermal conductor", [["Thick fabric", "paper", 0], ["Foam cup", "paper", 0], ["Oven glove", "paper", 0], ["Metal cup", "paper", 1], ["Metal spoon", "paper", 1], ["Steel pan", "paper", 1]]), [
      ["What is a thermal insulator?", "A material that does not let heat pass through easily", "A material that lets heat through easily|ms", "A material that is magnetic|ms", "Does not let heat through.", "OAK-TPL"],
      ["What is a thermal conductor?", "A material that lets heat pass through easily", "A material that stops heat|ms", "A material you can see through|ms", "Lets heat through.", "OAK-TUS"],
      ["What makes a good thermal insulator?", "Trapped pockets of air", "A shiny surface|ms", "A heavy weight|ms", "Trapped air.", "OAK-TUS"],
      ["Which is used to stop us burning ourselves in the kitchen?", "A thermal insulator", "A thermal conductor|ms", "A magnet|ms", "Insulator.", "OAK-TUS"],
      ["What does suitable mean?", "Right for a purpose", "Very expensive|wg", "Very heavy|wg", "Right for the job.", "OAK-TUS"],
      ["Who choose materials for uses by their properties?", "Engineers", "Nobody|wg", "Only shoppers|wg", "Engineers.", "OAK-USE"]
    ]),
    ctLv(2, "observe", "warm-and-cold", [
      ctB("Insulators keep warm things warm.", g5cRow("Keep warm", [C("foamcup", "Foam cup"), C("mug", "Warm drink")], -1, true), F("Thermal insulators keep things warm"), [["warm", "a little hot"]]),
      ctB("Insulators also keep cold things cold.", g5cRow("Keep cold", [C("foamcup", "Foam cup"), C("ice", "Cold drink")], -1, true), F("Thermal insulators can be used to keep cold things cold"), [["cold", "not warm"]]),
      ctB("A cool box and a pizza box both use insulation.", g5cRow("Both ways", [C("cup", "Cool box", "keeps cold"), C("bread", "Pizza box", "keeps warm")]), F("A cool box keeps contents cold and a cardboard pizza box keeps contents warm"), [["contents", "what is inside"]])
    ], ctSort("Warm or cold?", "What does it keep?", "Keeps warm things warm", "Keeps cold things cold", [["Oven glove", "paper", 0], ["Pizza box", "paper", 0], ["Thick coat", "paper", 0], ["Cool box", "paper", 1], ["Insulated lunch bag", "paper", 1], ["Cold drink cup", "paper", 1]]), [
      ["Can insulators keep cold things cold?", "Yes", "No, only warm things warm|oc", "Only in winter|oc", "Yes.", "OAK-TPL"],
      ["What does a cool box keep?", "Contents cold", "Contents hot|td", "Contents dry|ms", "Cold.", "OAK-TUS"],
      ["What does a cardboard pizza box keep?", "Contents warm", "Contents frozen|td", "Contents clean|ms", "Warm.", "OAK-TUS"],
      ["Who is right: insulators keep warm warm and cold cold?", "Alex", "Nobody|oc", "Only Laura|oc", "Both ways.", "OAK-TPL"],
      ["Which material helps a cool box?", "A thermal insulator", "A thermal conductor|ms", "A magnet|ms", "Insulator.", "OAK-TUS"],
      ["What do oven gloves protect us from?", "Heat", "Light|ms", "Magnets|ms", "Heat.", "OAK-TUS"]
    ]),
    ctLv(3, "apply", "variables", [
      ctB("A variable is something that can be changed, measured or kept the same.", g5cRow("Variables", [C("foamcup", "Cup type", "change it"), C("thermo", "Temperature", "measure it"), C("water", "Water amount", "keep same")]), F("A variable is something that can be changed, measured or kept the same in an investigation"), [["variable", "something that can change"]]),
      ctB("To control variables means to keep them the same throughout.", g5cRow("Control", [C("water", "Same water"), C("water", "Same water")], -1, true), F("When we control variables it means we keep them the same throughout an investigation"), [["control", "keep the same"]]),
      ctB("In a comparative test the thing you change has names or labels, such as types of cup.", g5cRow("Changed", [C("foamcup", "Foam"), C("metalcup", "Metal"), C("cup", "Paper")]), F("In a comparative test the variable that is changed has names or labels, such as types of cup"), [["comparative test", "compare different named things"]])
    ], ctExp("Name the variable", "Fill in the missing word.", [
      ["Cup test.", [["We change the type of ...", "cup", "thermometer|ms", "room|ms", "Cup."], ["We measure the ...", "temperature", "colour of the cup|ms", "price|ms", "Temperature."], ["We keep the amount of water the ...", "same", "biggest|ms", "smallest|ms", "Same."], ["Keeping variables the same is called ...", "controlling", "guessing|wg", "hiding|wg", "Control."]]],
      ["Plan.", [["A comparative test compares ... things", "different", "identical|ms", "invisible|ms", "Different."], ["Before testing we make a ...", "prediction", "mistake|wg", "recipe|wg", "Prediction."], ["A prediction says what we think will ...", "happen", "stop|ms", "vanish|ms", "Happen."], ["The changed variable has names or ...", "labels", "flames|wg", "sizes only|ms", "Labels."]]]
    ]), [
      ["What is a variable?", "Something that can be changed, measured or kept the same", "Something that never changes|ms", "A kind of cup|ms", "Variable.", "OAK-TPL"],
      ["What does it mean to control a variable?", "Keep it the same throughout", "Change it each time|ms", "Ignore it|ms", "Keep same.", "OAK-TPL"],
      ["In the cup test, which variable do we change?", "The type of cup", "The amount of water|ms", "The thermometer|ms", "Cup type.", "OAK-TDR"],
      ["In the cup test, what do we measure?", "The temperature", "The cup colour|ms", "The room size|ms", "Temperature.", "OAK-TDR"],
      ["What is a prediction?", "Saying what you think will happen", "Saying what did happen|ms", "A measurement|ms", "Prediction.", "OAK-TPL"],
      ["In a comparative test the changed variable has what?", "Names or labels", "Only numbers|ms", "No name|ms", "Labels.", "OAK-TDR"]
    ]),
    ctLv(4, "infer", "predict-and-measure", [
      ctB("Predict first. A foam cup has trapped air, so we expect warm water to stay warm longer.", g5cRow("Predict", [C("foamcup", "Foam cup", "stays warm?")]), F("Materials that contain trapped pockets of air make good thermal insulators"), [["predict", "say what will happen"]]),
      ctB("Use the right tool: thermometer for temperature, stopwatch for time, jug for volume, tape measure for distance.", g5cRow("Tools", [C("thermo", "Thermometer", "temperature"), C("water", "Jug", "volume")]), F("A stopwatch measures time, a measuring jug measures volume, a tape measure measures distance and a thermometer measures temperature"), [["measure", "find out how much"]]),
      ctB("Judge heat loss by the change in temperature, not by the final reading alone.", g5cRow("Change", [C("thermo", "Start"), C("thermo", "After ten minutes")], -1, true), F("Judge heat loss by the change in temperature over time"), [["change", "start minus end"]])
    ], ctPrd("Pick the tool", [
      ["We want to find out how warm the water is.", g5cRow("Need", [C("water", "Warm water")]), g5cRow("Tool", [C("thermo", "Thermometer")]), "Which tool?", "A thermometer", "A tape measure", "A stopwatch", "Temperature."],
      ["We want to know how long ten minutes is.", g5cRow("Need", [C("water", "Wait")]), g5cRow("Tool", [C("bulbmat", "Stopwatch")]), "Which tool?", "A stopwatch", "A thermometer", "A measuring jug", "Time."],
      ["We want the same amount of water in every cup.", g5cRow("Need", [C("water", "Same amount")]), g5cRow("Tool", [C("water", "Measuring jug")]), "Which tool?", "A measuring jug", "A stopwatch", "A tape measure", "Volume."]
    ]), [
      ["Which tool measures temperature?", "A thermometer", "A stopwatch|ms", "A tape measure|ms", "Thermometer.", "OAK-TDR"],
      ["Which tool measures time?", "A stopwatch", "A measuring jug|ms", "A thermometer|ms", "Stopwatch.", "OAK-TDR"],
      ["Which tool measures volume?", "A measuring jug", "A tape measure|ms", "A stopwatch|ms", "Jug.", "OAK-TDR"],
      ["Which tool measures distance?", "A tape measure", "A thermometer|ms", "A measuring jug|ms", "Tape.", "OAK-TDR"],
      ["Which cup do we predict keeps warm water warm best?", "The one with trapped air", "The thinnest metal one|ms", "The heaviest one|ms", "Trapped air.", "OAK-TUS"],
      ["How should we judge heat loss?", "By the change in temperature", "By the final temperature alone|ms", "By the cup price|ms", "Change.", "OAK-TDR"]
    ]),
    ctLv(5, "evidence", "check-test-claims", [
      ctB("Cost is not a physical property of a material.", g5cRow("Not a property", [C("cup", "Price tag")]), F("Cost is not a physical property of a material"), [["physical property", "a feature we can observe or measure"]]),
      ctB("The cup with the lowest final temperature did not always lose the most heat. Compare the change.", g5cRow("Compare", [C("thermo", "Start 50"), C("thermo", "End 44")], -1, true), F("The correct approach is to compare the change in temperature, not the final temperature alone"), [["evidence", "facts that show a claim is true or false"]]),
      ctB("A conclusion explains what the results show or mean.", g5cRow("Conclusion", [C("foamcup", "Foam cup", "best")]), F("A conclusion explains what the results show or mean"), [["conclusion", "what the results show"]])
    ], ctClm([
      ["Claim: Ravi says the cheapest cup is the best insulator.", "Is Ravi right?", "Not necessarily, cost is not a physical property", "Yes, cheap means warm|oc", "Yes, always|oc", "Test it.", "OAK-TDR"],
      ["Claim: Mia says the cup with the lowest end temperature lost the least heat.", "Is Mia right?", "No, compare the change in temperature", "Yes, lowest means least|oc", "Yes, if it is metal|oc", "Compare change.", "OAK-TDR"],
      ["Claim: Sam says a conclusion is a guess before the test.", "Is Sam right?", "No, a conclusion explains what the results show", "Yes, it is a prediction|oc", "Yes, it comes first|oc", "After results.", "OAK-TDR"]
    ]), [
      ["Is cost a physical property of a material?", "No", "Yes|oc", "Only for metals|oc", "No.", "OAK-TDR"],
      ["Does the lowest final temperature show the most heat lost?", "Not on its own", "Yes, always|oc", "Yes, if it is a cup|oc", "Compare change.", "OAK-TDR"],
      ["What is a conclusion?", "What the results show or mean", "A guess before testing|ms", "A tool|ms", "Conclusion.", "OAK-TDR"],
      ["What are results?", "What happened or was found out", "What you hoped for|ms", "The plan|ms", "Results.", "OAK-TDR"],
      ["Can a prediction be wrong?", "Yes, the test tells us", "No, never|oc", "Only in a big test|oc", "Test decides.", "OAK-TPL"],
      ["What is the best evidence that a cup insulates?", "Test results from a fair comparison", "Its price|wg", "Its colour|wg", "Test results.", "OAK-TDR"]
    ]),
    ctLv(6, "compare", "fair-or-unfair", [
      ctB("A fair test changes one variable and keeps the others the same.", g5cRow("Fair", [C("foamcup", "Foam"), C("metalcup", "Metal")], -1, true), F("In a fair test only one variable is changed and the others are controlled so they are kept the same"), [["fair test", "change one thing only"]]),
      ctB("Same amount of water, same start temperature and same time keep the test fair.", g5cRow("Controlled", [C("water", "Same water"), C("thermo", "Same start"), C("bulbmat", "Same time")]), F("When we control variables it means we keep them the same throughout an investigation"), [["controlled", "kept the same"]]),
      ctB("If two things change at once we cannot tell which one caused the result.", g5cRow("Unfair", [C("foamcup", "Big foam cup"), C("metalcup", "Small metal cup")], -1, true), F("A fair test changes one variable so other changes cannot affect the results"), [["unfair", "not a fair comparison"]])
    ], ctSort("Fair or unfair?", "Is the test fair?", "Fair test", "Unfair test", [["Same water in every cup", "paper", 0], ["Same start temperature", "paper", 0], ["Same time for every cup", "paper", 0], ["Different water in each cup", "paper", 1], ["Different start temperatures", "paper", 1], ["Different times", "paper", 1]]), [
      ["What does a fair test change?", "One variable", "Every variable|ms", "No variable|ms", "One.", "OAK-TPL"],
      ["What should we do with the other variables?", "Keep them the same", "Change them too|ms", "Forget them|ms", "Keep same.", "OAK-TPL"],
      ["Why use the same amount of water?", "So the test is fair", "So it is faster|ms", "So the cup is heavier|ms", "Fair.", "OAK-TPL"],
      ["A test uses a big foam cup and a small metal cup. Is it fair?", "No, two things differ", "Yes|fc", "Yes, because both are cups|fc", "Two changes.", "OAK-TPL"],
      ["Why change only one variable?", "So we know what caused the result", "So the test is longer|ms", "So it costs less|ms", "Cause.", "OAK-TPL"],
      ["Which is a fair start?", "Same water in each cup", "Different water in each cup|ms", "No water|ms", "Same.", "OAK-TPL"]
    ]),
    ctLv(7, "classify", "which-material-for-which-job", [
      ctB("Match the job to the property. Keep hot drinks hot: thermal insulator.", g5cRow("Job", [C("mug", "Hot drink"), C("foamcup", "Insulator")], -1, true), F("Engineers choose materials for different uses based on their physical properties"), [["job", "what it must do"]]),
      ctB("A pan needs a conductor so heat gets to the food. Its handle needs an insulator.", g5cRow("Pan", [C("metal", "Pan base", "conductor"), C("plastic", "Handle", "insulator")]), F("Thermal conductors allow heat through easily; thermal insulators do not"), [["handle", "the part we hold"]]),
      ctB("A good choice uses the evidence from tests.", g5cRow("Evidence", [C("thermo", "Results"), C("foamcup", "Choice")], -1, true), F("A comparative test can be used to investigate which cup is most suitable"), [["choice", "what we pick"]])
    ], ctPrd("Pick the material", [
      ["A handle must not get hot to touch.", g5cRow("Need", [C("plastic", "Handle")]), g5cRow("Best", [C("plastic", "Insulator")]), "Which property?", "Thermal insulator", "Thermal conductor", "Magnetic", "Insulator."],
      ["A pan base must pass heat to the food.", g5cRow("Need", [C("metal", "Pan base")]), g5cRow("Best", [C("metal", "Conductor")]), "Which property?", "Thermal conductor", "Thermal insulator", "Opaque", "Conductor."],
      ["A cool box must keep ice cold.", g5cRow("Need", [C("ice", "Ice")]), g5cRow("Best", [C("foamcup", "Insulator")]), "Which property?", "Thermal insulator", "Thermal conductor", "Transparent", "Insulator."]
    ]), [
      ["Which suits an oven glove?", "A thermal insulator", "A thermal conductor|ms", "A magnet|ms", "Insulator.", "OAK-TUS"],
      ["Which suits the base of a pan?", "A thermal conductor", "A thermal insulator|ms", "A transparent material|ms", "Conductor.", "OAK-TDR"],
      ["Which suits a cool box?", "A thermal insulator", "A thermal conductor|ms", "A magnet|ms", "Insulator.", "OAK-TUS"],
      ["Which suits a pan handle?", "A thermal insulator", "A thermal conductor|ms", "A shiny metal|ms", "Insulator.", "OAK-TUS"],
      ["Why do engineers test materials?", "To choose the right one for a job", "To waste them|wg", "To colour them|wg", "Choose.", "OAK-USE"],
      ["What does suitable mean?", "Right for a purpose", "Very expensive|wg", "Very light|wg", "Right.", "OAK-TUS"]
    ]),
    ctLv(8, "explain", "why-trapped-air-helps", [
      ctB("Trapped air slows heat passing through a material.", g5cRow("Air pockets", [C("fabric", "Fabric", "trapped air")]), F("Materials that contain trapped pockets of air make good thermal insulators"), [["slow", "not fast"]]),
      ctB("Thermal insulators slow down the speed of temperature change.", g5cRow("Slow change", [C("thermo", "Warm"), C("thermo", "Still warm")], -1, true), F("Thermal insulators slow down the speed of temperature change"), [["temperature change", "getting hotter or colder"]]),
      ctB("So a good insulator keeps warm water warm for longer and cold water cold for longer.", g5cRow("Longer", [C("mug", "Warm longer"), C("ice", "Cold longer")]), F("Thermal insulators can keep warm things warm and cold things cold"), [["longer", "for more time"]])
    ], ctExp("Explain it", "Fill in the missing word.", [
      ["Insulation.", [["Trapped air makes a good thermal ...", "insulator", "conductor|ms", "magnet|ms", "Insulator."], ["Insulators ... down temperature change", "slow", "speed|ms", "stop|ms", "Slow."], ["A foam cup keeps warm water warm ...", "longer", "shorter|td", "never|td", "Longer."], ["Insulators also keep cold things ...", "cold", "hot|td", "dry|ms", "Cold."]]],
      ["Choosing.", [["Engineers choose using the ... of materials", "properties", "names only|ms", "prices only|ms", "Properties."], ["A conductor lets heat pass ...", "easily", "slowly|ms", "never|ms", "Easily."], ["An insulator does not let heat pass ...", "easily", "slowly only|ms", "at all times|ms", "Easily."], ["Test results help us ...", "choose", "forget|wg", "break|wg", "Choose."]]]
    ]), [
      ["Why does trapped air help insulate?", "Materials with trapped air make good thermal insulators", "Air is a good thermal conductor|ms", "Air is magnetic|ms", "Trapped air.", "OAK-TUS"],
      ["What do thermal insulators slow down?", "The speed of temperature change", "The speed of light|ms", "The speed of sound|ms", "Temperature change.", "OAK-TPL"],
      ["Which cup keeps warm water warm longest?", "The best insulator", "The best conductor|ms", "The biggest|ms", "Insulator.", "OAK-TDR"],
      ["Why can an insulator keep a drink cold?", "It slows the warming up", "It makes the drink colder|ms", "It adds ice|ms", "Slows.", "OAK-TUS"],
      ["Why do oven gloves use thick fabric?", "It traps air and is an insulator", "It is a conductor|ms", "It is magnetic|ms", "Trapped air.", "OAK-TUS"],
      ["What do we compare to find the best cup?", "The change in temperature", "The cup price|ms", "The cup colour|ms", "Change.", "OAK-TDR"]
    ]),
    ctLv(9, "order", "plan-the-test", [
      ctB("Plan the test in order: question, prediction, method, measure, results, conclusion.", tpChain(["Question", "Prediction", "Method", "Measure", "Results", "Conclusion"]), F("Scientists carry out enquiries, take accurate measurements, and summarise findings in a conclusion"), [["method", "how we do the test"]]),
      ctB("Setting up fairly: choose the cups, pour the same warm water, take the first temperature.", tpChain(["Choose cups", "Same water", "First reading"]), F("Control variables by keeping them the same throughout an investigation"), [["reading", "a measurement"]]),
      ctB("After the time is up take the last reading and find the change.", tpChain(["Wait", "Last reading", "Find change"]), F("Judge heat loss by the change in temperature over time"), [["last", "at the end"]])
    ], ctPrd("What next?", [
      ["We have a question and a prediction.", tpChain(["Question", "Prediction", "?"]), tpChain(["Question", "Prediction", "Method"]), "What comes next?", "Plan the method", "Write the conclusion", "Stop", "Method."],
      ["The cups are ready with the same warm water.", tpChain(["Same water", "?"]), tpChain(["Same water", "First reading"]), "What comes next?", "Take the first reading", "Write the conclusion", "Throw it away", "First reading."],
      ["We have all the results.", tpChain(["Results", "?"]), tpChain(["Results", "Conclusion"]), "What comes next?", "Write the conclusion", "Make a prediction", "Choose the cups", "Conclusion."]
    ]), [
      ["What comes first in a test plan?", "A question", "A conclusion|td", "The results|td", "First.", "OAK-TPL"],
      ["What comes straight after the question?", "A prediction", "The conclusion|td", "The results|td", "Prediction.", "OAK-TPL"],
      ["What comes before the results?", "Taking measurements", "The conclusion|td", "The prediction only|td", "Measure.", "OAK-TDR"],
      ["What comes last?", "The conclusion", "The question|td", "The prediction|td", "Last.", "OAK-TDR"],
      ["When do we take the first reading?", "Before the time starts", "After the conclusion|td", "Never|td", "Start.", "OAK-TDR"],
      ["Which comes first: first reading or last reading?", "First reading", "Last reading|td", "They are the same|td", "First.", "OAK-TDR"]
    ]),
    ctLv(10, "diagnose", "fix-the-mistake", [
      ctB("Mistake hunt. Someone says insulators only keep warm things warm. They keep cold things cold too.", g5cRow("Both", [C("mug", "Warm"), C("ice", "Cold")]), F("Children may think thermal insulators only keep things warm, but they also keep cold things cold"), [["mistake", "something wrong"]]),
      ctB("Someone says the cup with the lowest end temperature lost the most heat. Compare the change.", g5cRow("Change", [C("thermo", "Start"), C("thermo", "End")], -1, true), F("The correct approach is to compare the change in temperature"), [["diagnose", "find what is wrong"]]),
      ctB("Someone changes two things in one test. Then the test is not fair.", g5cRow("Two changes", [C("foamcup", "Big foam"), C("metalcup", "Small metal")], -1, true), F("A fair test changes only one variable"), [["unfair", "not a fair comparison"]])
    ], ctClm([
      ["Fix it: Insulators only keep warm things warm.", "What is wrong?", "They also keep cold things cold", "Nothing is wrong|fc", "They only work on air|oc", "Both ways.", "OAK-TPL"],
      ["Fix it: The lowest end temperature means the most heat lost.", "What is wrong?", "Compare the change in temperature", "Nothing is wrong|fc", "Compare the cup price|oc", "Compare change.", "OAK-TDR"],
      ["Fix it: A fair test changes two things at once.", "What is wrong?", "A fair test changes one variable only", "Nothing is wrong|fc", "A fair test changes none|oc", "One.", "OAK-TPL"]
    ]), [
      ["A thermometer measures time. What is wrong?", "A thermometer measures temperature", "Nothing is wrong|fc", "It measures volume|oc", "Temperature.", "OAK-TDR"],
      ["A stopwatch measures volume. What is wrong?", "A stopwatch measures time", "Nothing is wrong|fc", "It measures distance|oc", "Time.", "OAK-TDR"],
      ["Cost is a physical property. What is wrong?", "Cost is not a physical property", "Nothing is wrong|fc", "Only high cost is|oc", "Not a property.", "OAK-TDR"],
      ["A conclusion comes before the test. What is wrong?", "It comes after the results", "Nothing is wrong|fc", "It is not needed|oc", "After.", "OAK-TDR"],
      ["Controlling variables means changing them. What is wrong?", "It means keeping them the same", "Nothing is wrong|fc", "It means ignoring them|oc", "Same.", "OAK-TPL"],
      ["Thermal conductors stop heat passing. What is wrong?", "Conductors let heat pass easily", "Nothing is wrong|fc", "They stop cold|oc", "Easily.", "OAK-TUS"]
    ]),
    ctLv(11, "calculate", "temperature-change", [
      ctB("Find the change. Start 50, end 46. The change is 50 minus 46, which is 4 degrees.", tpChain(["50 - 46", "= 4"]), F("Judge heat loss by the change in temperature. " + NOTE), [["degrees Celsius", "the units of temperature"]]),
      ctB("The cup with the smaller change lost less heat. 4 is less than 6.", tpChain(["4 < 6", "smaller loses less"]), F("Compare the change in temperature, not just the final temperature. " + NOTE), [["compare", "say which is more or less"]]),
      ctB("Find the difference between cups. 6 minus 4 is 2 degrees.", tpChain(["6 - 4", "= 2"]), F("Practice difference between two changes in temperature. " + NOTE), [["difference", "how far apart"]])
    ], ctPrd("Work it out", [
      ["Water starts at 50 degrees and ends at 46.", tpChain(["50", "- 46", "?"]), tpChain(["50 - 46", "= 4"]), "What is the change?", "4 degrees", "96 degrees", "46 degrees", "50 minus 46."],
      ["Cup A changed by 4 degrees and cup B by 6.", tpChain(["A 4", "B 6", "?"]), tpChain(["A 4", "B 6", "A lost less"]), "Which lost less heat?", "Cup A", "Cup B", "Both the same", "Smaller change."],
      ["Cup B changed by 6 and cup A by 4.", tpChain(["6", "- 4", "?"]), tpChain(["6 - 4", "= 2"]), "How much more did B change?", "2 degrees", "10 degrees", "4 degrees", "6 minus 4."]
    ]), [
      ["Water starts at 50 and ends at 46. What is the change?", "4", "96|cs", "46|cs", "50 - 46.", "OAK-TDR"],
      ["Cup A changed by 4 and cup B by 6. Which lost less heat?", "Cup A", "Cup B|ms", "Both the same|ms", "Smaller.", "OAK-TDR"],
      ["Cup B changed by 6 and cup A by 4. How much more did B change?", "2", "10|cs", "4|cs", "6 - 4.", "OAK-TDR"],
      ["Water starts at 48 and ends at 42. What is the change?", "6", "90|cs", "42|cs", "48 - 42.", "OAK-TDR"],
      ["Are these numbers from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-TDR"],
      ["Which cup is the better insulator for warm water?", "The one with the smaller temperature change", "The one with the bigger change|ms", "The cheapest one|ms", "Smaller change.", "OAK-TDR"]
    ]),
    ctLv(12, "joined up", "choosing-all-together", [
      ctB("A thermal insulator does not let heat pass through easily. Trapped air helps.", g5cRow("Insulator", [C("foamcup", "Foam cup"), C("glove", "Oven glove")]), F("Materials that contain trapped pockets of air make good thermal insulators"), [["insulator", "stops heat easily passing"]]),
      ctB("A fair comparative test changes one variable, controls the rest and measures the temperature.", g5cRow("Fair test", [C("foamcup", "Change cup"), C("water", "Same water"), C("thermo", "Measure")]), F("In a comparative test the changed variable has names or labels; control variables by keeping them the same"), [["comparative test", "compare named things"]]),
      ctB("Compare the change in temperature, write a conclusion and choose the most suitable material.", tpChain(["Change", "Conclusion", "Choose"]), F("A conclusion explains what the results show; engineers choose materials by their properties"), [["suitable", "right for the job"]])
    ], ctExp("Join it up", "Fill in the missing word.", [
      ["Insulators.", [["A thermal insulator does not let heat pass ...", "easily", "never|ms", "slowly only|ms", "Easily."], ["Trapped ... makes a good insulator", "air", "water|ms", "metal|ms", "Air."], ["Insulators can keep cold things ...", "cold", "hot|td", "dry|ms", "Cold."], ["Oven gloves protect us from ...", "heat", "cold|ms", "light|ms", "Heat."]]],
      ["Testing.", [["In a fair test we change one ...", "variable", "cup only|ms", "answer|ms", "Variable."], ["We keep the others the ...", "same", "biggest|ms", "last|ms", "Same."], ["We compare the ... in temperature", "change", "colour|ms", "price|ms", "Change."], ["A conclusion says what the ... show", "results", "plans|ms", "prices|ms", "Results."]]]
    ]), [
      ["What is a thermal insulator?", "A material that does not let heat pass through easily", "A material that lets heat through easily|ms", "A material that is magnetic|ms", "Insulator.", "OAK-TPL"],
      ["Which materials make good insulators?", "Those with trapped pockets of air", "Those with no air|ms", "Only metals|ms", "Air.", "OAK-TUS"],
      ["What changes in a fair test?", "One variable", "All variables|ms", "None|ms", "One.", "OAK-TPL"],
      ["How do we judge heat loss?", "By the change in temperature", "By the final temperature alone|ms", "By the price|ms", "Change.", "OAK-TDR"],
      ["What does a conclusion do?", "Explains what the results show", "Makes a prediction|ms", "Sets up the cups|ms", "Results.", "OAK-TDR"],
      ["Who chooses materials for uses based on their properties?", "Engineers", "Nobody|wg", "Only magnets|wg", "Engineers.", "OAK-USE"]
    ])
  ]);
})();
