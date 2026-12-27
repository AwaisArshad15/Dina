// Science Year 4: Changing state, levels 6 to 12 (Oak National Academy, Introduction to states of matter and changing states).
// Appended to the existing five-level topic so stored progress and ids stay valid.

(function () {
  const OAK = "Oak National Academy, ";
  const PROG = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/introduction-to-states-of-matter-and-changing-states/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const T = TOPICS.filter(function (t) { return t.id === "sci4-changing"; })[0];
  if (!T) return;
  [
    S("OAK-SLQ", "Changing state: solid to liquid (Year 4): a solid changes to a liquid when its temperature is increased; this is called melting; water is ice at 0 degrees Celsius and becomes a liquid when heated; items stored below room temperature are heated when they reach room temperature, so defrosting is heating; a snowman melts in the sun", PROG + "changing-state-solid-to-liquid"),
    S("OAK-MRQ", "Melting temperatures: research (Year 4): the melting temperature is the temperature at which a material changes from solid to liquid; different materials have different melting temperatures; the melting and freezing temperatures of water are the same; olive oil has a lower melting temperature than sugar; most metals have really high melting temperatures; use at least two secondary sources; results from your own investigation are not secondary sources", PROG + "melting-temperatures-research"),
    S("OAK-MDQ", "Melting temperatures: do and review (Year 4): thermometers measure temperature in degrees Celsius; results can be recorded in a table, chart or graph; results are used to draw a conclusion; the melting temperature recorded may not be the lowest at which the material could melt, so scientists evaluate and improve measuring", PROG + "melting-temperatures-do-and-review"),
    S("OAK-LGQ", "Changing state: liquid to gas (Year 4): liquid water changes to water vapour, which is invisible, can flow and fills its container; this is evaporation; heating a liquid can change it into a gas; do not say liquid water has disappeared, it has changed into water vapour", PROG + "changing-state-liquid-to-gas"),
    S("OAK-GCQ", "Changing state: gas to liquid (Year 4): cooling turns water vapour into liquid water; this is condensation; liquid water forming can be observed on cold glasses and mirrors; common wrong ideas are that condensation is the same as rain, or happens only in cold weather", PROG + "changing-state-gas-to-liquid")
  ].forEach(function (s) { T.sources.push(s); });

  [
    ctLv(6, "compare", "melting-and-freezing", [
      ctB("The melting temperature is the temperature at which a material changes from solid to liquid.", thermoSVG(0, "Ice melts at 0°C", "Melting"), F("The melting temperature of a material is the temperature at which it changes from solid to liquid"), [["melting temperature", "where a solid becomes a liquid"]]),
      ctB("The melting and freezing temperatures of water are the same.", thermoSVG(0, "Melting and freezing", "Same"), F("The melting and freezing temperatures of water are the same"), [["freezing", "liquid to solid"]]),
      ctB("Different materials have different melting temperatures. Olive oil has a lower one than sugar. Most metals have really high ones.", T3([["Olive oil", "Lower"], ["Sugar", "Higher than olive oil"], ["Most metals", "Really high"]], "Melting temperatures", ["#2f5fd0", "#c8761f", "#8a4a9e"]), F("Different materials have different melting temperatures; most metals have really high ones"), [["different", "not the same"]])
    ], ctSort("Melting or freezing?", "Which change is it?", "Melting", "Freezing", [["A snowman in the sun", "paper", 0], ["Ice in a warm room", "paper", 0], ["Defrosting food", "paper", 0], ["Water in a freezer", "paper", 1], ["Lava cooling to rock", "paper", 1], ["Water poured into an ice tray in a freezer", "paper", 1]]), [
      ["What do we call the temperature at which a solid becomes a liquid?", "The melting temperature", "The freezing temperature|td", "The room temperature|wg", "Melting temperature.", "OAK-MRQ"],
      ["How do the melting and freezing temperatures of water compare?", "They are the same", "Freezing is hotter|td", "Melting is much hotter|td", "Same.", "OAK-MRQ"],
      ["Which has the lower melting temperature, olive oil or sugar?", "Olive oil", "Sugar|td", "They are the same|td", "Olive oil.", "OAK-MRQ"],
      ["Most metals have melting temperatures that are what?", "Really high", "Very low|td", "The same as ice|td", "High.", "OAK-MRQ"],
      ["Do all materials have the same melting temperature?", "No, they differ", "Yes, all of them|oc", "Yes, all solids|oc", "They differ.", "OAK-MRQ"],
      ["Which change happens when a solid is heated enough?", "Melting", "Freezing|td", "Condensation|td", "Melting.", "OAK-SLQ"]
    ]),
    ctLv(7, "classify", "water-or-water-vapour", [
      ctB("Liquid water can change into a gas called water vapour.", thermoSVG(105, "Water vapour", "Gas"), F("Liquid water can change into a gas called water vapour"), [["water vapour", "water as a gas"]]),
      ctB("Water vapour is invisible, can flow and fills its container.", stateChangeSVG("none", "Water vapour is a gas"), F("As a gas, water is invisible, can flow, has no fixed volume and fills its container"), [["invisible", "cannot be seen"]]),
      ctB("When a puddle dries the water has not disappeared. It has changed into water vapour.", waterCycleSVG("evap", "A puddle drying"), F("Do not say liquid water has disappeared; it has changed into water vapour"), [["disappear", "go completely"]])
    ], ctSort("Water or water vapour?", "Which describes it?", "Liquid water", "Water vapour", [["Can flow and is visible", "paper", 0], ["Can flow and is invisible", "paper", 1], ["Has a fixed volume", "paper", 0], ["Has no fixed volume", "paper", 1], ["Fills its container", "paper", 1], ["Takes the shape of the bottom of its container", "paper", 0]]), [
      ["When a puddle dries, where has the liquid water gone?", "It has changed into water vapour", "It has disappeared|fc", "It has turned into ice|td", "Vapour.", "OAK-LGQ"],
      ["Can water exist as a gas?", "Yes, as water vapour", "No, never|oc", "Only as ice|oc", "Yes.", "OAK-LGQ"],
      ["How can you make a liquid turn into a gas faster?", "Heat it", "Cool it|td", "Shake it only|wg", "Heat.", "OAK-LGQ"],
      ["What must change to turn a liquid into a gas?", "Its temperature", "Its name|wg", "Its colour|wg", "Temperature.", "OAK-LGQ"],
      ["Is water vapour visible?", "No, it is invisible", "Yes, always|oc", "Yes, as drops|oc", "Invisible.", "OAK-LGQ"],
      ["What is the process when a liquid turns into a gas?", "Evaporation", "Condensation|td", "Melting|td", "Evaporation.", "OAK-LGQ"]
    ]),
    ctLv(8, "interpret", "condensation-clues", [
      ctB("Cooling turns water vapour into liquid water. This change is condensation.", waterCycleSVG("cond", "Steam on a cold window"), F("Cooling turns water vapour into liquid water, and this change is called condensation"), [["condensation", "gas changing to liquid"]]),
      ctB("You can see condensation on a cold glass or a mirror. Liquid water forms.", waterCycleSVG("cond", "Steam on a cold window"), F("Children can observe liquid water forming when condensation occurs, for example on cold glasses and mirrors"), [["observe", "look carefully"]]),
      ctB("Condensation is not the same as rain. It does not only happen in cold weather.", T3([["Condensation", "Gas to liquid"], ["Rain", "Water falling"]], "Not the same", ["#2f5fd0", "#c8761f"]), F("Common wrong ideas are that condensation is the same as rain, or only happens in cold weather"), [["rain", "water falling from clouds"]])
    ], ctClm([
      ["Clue: Zed says condensation is the same as rain.", "Is Zed right?", "No, they are different things", "Yes, they are the same|oc", "Yes, but only in winter|oc", "Not the same.", "OAK-GCQ"],
      ["Clue: Lena says condensation only happens in cold weather.", "Is Lena right?", "No, this is a common wrong idea", "Yes, never in warm weather|oc", "Yes, only in snow|oc", "Wrong idea.", "OAK-GCQ"],
      ["Clue: Ravi says drops on a cold glass of water come from liquid escaping from the glass.", "Is Ravi right?", "No, water vapour cooled into liquid", "Yes, the glass leaks|oc", "Yes, the glass makes water|oc", "Vapour cools.", "OAK-GCQ"]
    ]), [
      ["What does cooling do to water vapour?", "It turns it into liquid water", "It turns it into a solid at once|td", "It makes more gas|td", "Liquid.", "OAK-GCQ"],
      ["What is the change from gas to liquid called?", "Condensation", "Evaporation|td", "Melting|td", "Condensation.", "OAK-GCQ"],
      ["What can you observe when condensation happens?", "Liquid water forming", "Ice forming|td", "Wood forming|wg", "Liquid.", "OAK-GCQ"],
      ["To make a gas condense, what should you do?", "Cool it", "Heat it|td", "Squash it only|wg", "Cool.", "OAK-GCQ"],
      ["Which states can flow?", "Liquid and gas", "Solid and liquid|oc", "Solid and gas|oc", "Liquid and gas.", "OAK-GCQ"],
      ["Does condensation happen only in cold weather?", "No", "Yes|oc", "Yes, only in snow|oc", "No.", "OAK-GCQ"]
    ]),
    ctLv(9, "order", "what-comes-after", [
      ctB("Heat ice and it melts. Keep heating the water and it evaporates.", tpChain(["Ice", "Melting", "Water", "Evaporation", "Water vapour"]), F("Heating a solid melts it and heating a liquid can change it into a gas"), [["in order", "one after another"]]),
      ctB("Cool water vapour and it condenses. Keep cooling the water and it freezes.", tpChain(["Water vapour", "Condensation", "Water", "Freezing", "Ice"]), F("Cooling turns water vapour into liquid water, and some materials change from liquid to solid when cooled"), [["freeze", "change from liquid to solid"]]),
      ctB("Heating goes one way along the states and cooling goes back the other way.", stateChangeSVG("all", "Heat right, cool left"), F("Heating moves a material from solid to liquid to gas and cooling moves it back"), [["opposite", "the other way round"]])
    ], ctPrd("Which comes next?", [
      ["Ice has melted and keeps being heated.", tpChain(["Ice", "Melting", "Water", "?"]), tpChain(["Water", "Evaporation", "Water vapour"]), "What happens next?", "Evaporation", "Freezing", "Condensation", "Heating keeps going right."],
      ["Water vapour has condensed and keeps being cooled.", tpChain(["Water vapour", "Condensation", "Water", "?"]), tpChain(["Water", "Freezing", "Ice"]), "What happens next?", "Freezing", "Evaporation", "Melting", "Cooling keeps going left."],
      ["A material melts and then changes back.", tpChain(["Solid", "Melting", "Liquid", "?"]), tpChain(["Liquid", "Freezing", "Solid"]), "Which change is the opposite of melting?", "Freezing", "Evaporation", "Condensation", "Melting and freezing are opposites."]
    ]), [
      ["Which change comes straight after melting if heating continues?", "Evaporation", "Freezing|td", "Condensation|td", "Evaporation.", "OAK-LGQ"],
      ["Which change comes straight after condensation if cooling continues?", "Freezing", "Melting|td", "Evaporation|td", "Freezing.", "OAK-GCQ"],
      ["Which is the order of changes as ice is heated until it is a gas?", "Melting then evaporation", "Evaporation then melting|td", "Freezing then melting|td", "Melting first.", "OAK-LGQ"],
      ["Which is the order of changes as water vapour is cooled until it is ice?", "Condensation then freezing", "Freezing then condensation|td", "Melting then freezing|td", "Condensation first.", "OAK-GCQ"],
      ["Which change is the opposite of melting?", "Freezing", "Evaporation|td", "Condensation|td", "Freezing.", "OAK-SLQ"],
      ["Which change is the opposite of evaporation?", "Condensation", "Melting|td", "Freezing|td", "Condensation.", "OAK-GCQ"]
    ]),
    ctLv(10, "evidence", "melting-investigation", [
      ctB("A thermometer measures temperature. Temperature is measured in degrees Celsius, written °C.", thermoSVG(20, "Measuring with a thermometer", "°C"), F("Thermometers measure temperature and temperature is measured in degrees Celsius"), [["thermometer", "measures temperature"], ["degrees Celsius", "unit of temperature, °C"]]),
      ctB("Record results in a table, chart or graph. Use the results to draw a conclusion.", T3([["Table", "Record"], ["Chart or graph", "Record"], ["Conclusion", "What it shows"]], "Results", ["#2f5fd0", "#17856b", "#8a4a9e"]), F("Results can be recorded in a table, chart or graph and used to draw a conclusion"), [["conclusion", "what the results show"]]),
      ctB("To research melting temperatures use at least two secondary sources. Your own results are not a secondary source.", T3([["Book", "Secondary"], ["Website", "Secondary"], ["Own results", "Not secondary"]], "Sources", ["#c8761f", "#c8761f", "#2f5fd0"]), F("Use at least two secondary sources; results from your own investigation are not secondary sources"), [["secondary source", "made from information gathered by others"]])
    ], ctClm([
      ["Test: Zed finds a melting temperature on one website only.", "Is one source enough?", "No, use at least two", "Yes, any website is perfect|oc", "Yes, one is best|oc", "Use two.", "OAK-MRQ"],
      ["Test: Zed says results from his own investigation are secondary sources.", "Is Zed right?", "No, they are not secondary sources", "Yes, all results are secondary|oc", "Yes, if they are in a table|oc", "Own results are first hand.", "OAK-MRQ"],
      ["Test: Zed says the temperature he recorded must be the lowest at which the material could melt.", "Is Zed right?", "No, it may not be the lowest", "Yes, it is always the lowest|oc", "Yes, because a thermometer is perfect|oc", "Evaluate and improve.", "OAK-MDQ"]
    ]), [
      ["Which instrument measures temperature?", "A thermometer", "A ruler|wg", "Weighing scales|wg", "Thermometer.", "OAK-MDQ"],
      ["What is the unit of temperature in these lessons?", "Degrees Celsius", "Kilograms|wg", "Newtons|wg", "°C.", "OAK-MDQ"],
      ["How many secondary sources should you use?", "At least two", "Only one|fc", "As many as possible|fc", "At least 2.", "OAK-MRQ"],
      ["Which is a secondary source?", "A textbook", "Your own results|ms", "A thermometer reading you took|ms", "Made by others.", "OAK-MRQ"],
      ["How can results be recorded?", "In a table, chart or graph", "In a shadow|wg", "Not at all|wg", "Record them.", "OAK-MDQ"],
      ["What do scientists use their results to draw?", "A conclusion", "A cell|wg", "A shadow|wg", "Conclusion.", "OAK-MDQ"]
    ]),
    ctLv(11, "calculate", "temperature-sums", [
      ctB("Practice sums with invented starting points. Water at 20°C is heated to 100°C, its liquid to gas temperature.", thermoSVG(105, "Heating to 100°C", "Gas"), F("For water the liquid to gas temperature is 100 degrees Celsius"), [["difference", "how far apart two numbers are"]]),
      ctB("100 minus 20 is 80. The water warms by 80 degrees.", tpChain(["100 - 20", "= 80 degrees"]), F("Temperature is measured in degrees Celsius"), [["rise", "go up"]]),
      ctB("Water at 20°C is cooled to 0°C. 20 minus 0 is 20. It cools by 20 degrees.", tpChain(["20 - 0", "= 20 degrees"]), F("Water changes from liquid to ice at 0 degrees Celsius"), [["fall", "go down"]])
    ], ctPrd("Practice sums", [
      ["Practice numbers: water at 20°C is heated to 100°C.", tpChain(["20°C", "to", "100°C", "?"]), tpChain(["100 - 20", "= 80"]), "How many degrees does it rise?", "80", "120", "20", "100 minus 20."],
      ["Practice numbers: water at 20°C is cooled to 0°C.", tpChain(["20°C", "to", "0°C", "?"]), tpChain(["20 - 0", "= 20"]), "How many degrees does it fall?", "20", "0", "80", "20 minus 0."],
      ["Practice numbers: ice at minus 5°C is warmed to 0°C.", tpChain(["-5°C", "to", "0°C", "?"]), tpChain(["0 - (-5)", "= 5"]), "How many degrees does it rise?", "5", "0", "10", "Five steps up."]
    ]), [
      ["Water at 20°C is heated to 100°C. How many degrees does it rise?", "80", "120|cs", "20|cs", "100 - 20.", "OAK-MDQ"],
      ["Water at 20°C is cooled to 0°C. How many degrees does it fall?", "20", "0|cs", "80|cs", "20 - 0.", "OAK-MDQ"],
      ["Ice at minus 5°C is warmed to 0°C. How many degrees does it rise?", "5", "0|cs", "10|cs", "Five steps.", "OAK-MDQ"],
      ["Water at 60°C is heated to 100°C. How many degrees does it rise?", "40", "160|cs", "60|cs", "100 - 60.", "OAK-MDQ"],
      ["Are the starting temperatures in these sums from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-MDQ"],
      ["At what temperature does ice change to liquid water?", "0°C", "100°C|ns", "20°C|ns", "0°C.", "OAK-SLQ"]
    ]),
    ctLv(12, "joined up", "all-the-changes", [
      ctB("Put it together. Heating melts a solid and evaporates a liquid. Cooling condenses a gas and freezes a liquid.", stateChangeSVG("all", "Four changes"), F("Heating moves a material from solid to liquid to gas and cooling moves it back"), [["change of state", "solid, liquid or gas changing"]]),
      ctB("Water melts and freezes at 0°C. Water changes from liquid to gas at 100°C.", thermoSVG(0, "0°C", "Melt and freeze"), F("Water is ice at 0 degrees Celsius and the liquid to gas temperature of water is 100 degrees Celsius"), [["degrees Celsius", "unit of temperature"]]),
      ctB("The material stays the same material. Only its state changes.", T3([["Ice", "Solid water"], ["Water", "Liquid water"], ["Water vapour", "Gas water"]], "Same material", ["#2f5fd0", "#17856b", "#8a4a9e"]), F("Water in the gas state is called water vapour and the same water can be ice, liquid or vapour"), [["material", "what an object is made from"]])
    ], ctExp("All the changes", "Join them up.", [
      ["Heating.", [["Heating a solid can make it...", "melt", "freeze|td", "condense|td", "Melt."], ["Heating a liquid can change it into a...", "gas", "solid|td", "shadow|wg", "Gas."], ["The change from liquid to gas is...", "evaporation", "condensation|td", "freezing|td", "Evaporation."], ["The gas from water is called water...", "vapour", "snow|wg", "ice|wg", "Vapour."]]],
      ["Cooling.", [["Cooling water vapour makes liquid...", "water", "ice only|td", "lava|wg", "Water."], ["The change from gas to liquid is...", "condensation", "evaporation|td", "melting|td", "Condensation."], ["Cooling liquid lava makes solid...", "rock", "water|wg", "gas|wg", "Rock."], ["The change from liquid to solid is...", "freezing", "melting|td", "evaporation|td", "Freezing."]]]
    ]), [
      ["Which change needs cooling, from gas to liquid?", "Condensation", "Melting|td", "Evaporation|td", "Cooling.", "OAK-GCQ"],
      ["Which change needs heating, from liquid to gas?", "Evaporation", "Freezing|td", "Condensation|td", "Heating.", "OAK-LGQ"],
      ["Does melted ice become a different material?", "No, it is still water", "Yes, a new material|oc", "Yes, a gas|oc", "Same water.", "OAK-SLQ"],
      ["At what temperature does water change from liquid to gas?", "100°C", "0°C|ns", "20°C|ns", "100°C.", "OAK-LGQ"],
      ["What is lava cooling into rock an example of?", "Liquid changing to solid", "Gas changing to liquid|td", "Solid changing to gas|td", "Freezing.", "OAK-SLQ"],
      ["What must change to change a material's state?", "Its temperature", "Its name|wg", "Its colour|wg", "Temperature.", "OAK-LGQ"]
    ])
  ].forEach(function (l) { T.levels.push(l); });
})();
