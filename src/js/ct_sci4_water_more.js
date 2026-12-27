// Science Year 4: The water cycle, levels 6 to 12 (Oak National Academy).
// Appended to the existing five-level topic so stored progress and ids stay valid.

(function () {
  const OAK = "Oak National Academy, ";
  const BASE = "https://www.thenational.academy/teachers/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const T = TOPICS.filter(function (t) { return t.id === "sci4-watercycle"; })[0];
  if (!T) return;
  [
    S("OAK-WC4", "Evaporation and condensation in the water cycle (Year 4 science, lesson 14 of 16): water stays on Earth and moves around in a cycle; water evaporates from seas, rivers and land; in the cycle water can be liquid, gas (water vapour) or solid (ice); water vapour rises, cools and condenses into clouds; water falls as precipitation such as rain, snow or sleet; evaporation is liquid to gas; condensation is gas to liquid; precipitation is water in liquid or solid form falling from the atmosphere to the surface", BASE + "evaporation-and-condensation-in-the-water-cycle"),
    S("OAK-WC3G", "The water cycle (Year 3 Geography, lesson 1 of 6, used here as a Geography source): the four main processes are evaporation, condensation, precipitation and collection; precipitation is water that falls as snow, rain, hail or sleet; collection is precipitation stored in lakes, oceans, rivers, vegetation and soil, or soaking into the ground or draining away; the total amount of water on Earth is constant and only moves and is stored, so a common wrong idea is that the water cycle creates new water", BASE + "the-water-cycle")
  ].forEach(function (s) { T.sources.push(s); });

  [
    ctLv(6, "plan compare", "four-processes", [
      ctB("The water cycle has four main processes: evaporation, condensation, precipitation and collection.", tpChain(["Evaporation", "Condensation", "Precipitation", "Collection"]), F("The four main processes of the water cycle are evaporation, condensation, precipitation and collection"), [["collection", "water stored in lakes, oceans, rivers and soil"]]),
      ctB("Collection is the stage where precipitation is stored in lakes, oceans, rivers, vegetation and soil, or soaks into the ground.", waterCycleSVG("all", "Collection"), F("Collection is precipitation stored in lakes, oceans, rivers, vegetation and soil, or soaking into the ground or draining away"), [["store", "keep somewhere"]]),
      ctB("Precipitation is water that falls as rain, snow, hail or sleet.", waterCycleSVG("prec", "Precipitation"), F("Precipitation is water that falls as snow, rain, hail or sleet"), [["precipitation", "water falling to the ground"]])
    ], ctSort("Heat or cool?", "Which change in the water cycle needs it?", "Needs heating", "Needs cooling", [["Evaporation", "paper", 0], ["Condensation", "paper", 1], ["Water vapour rising and cooling", "paper", 1], ["Puddle drying", "paper", 0], ["Cloud forming", "paper", 1], ["Sea water warming", "paper", 0]]), [
      ["Which are the four main processes of the water cycle?", "Evaporation, condensation, precipitation and collection", "Melting, freezing, boiling and cooling|wg", "Rain, snow, wind and sun|wg", "Four processes.", "OAK-WC3G"],
      ["What is collection in the water cycle?", "Precipitation stored in lakes, oceans, rivers and soil", "Water vapour rising|ms", "Clouds forming|ms", "Stored.", "OAK-WC3G"],
      ["What is precipitation?", "Water falling as rain, snow, hail or sleet", "Water rising as vapour|td", "Water stored in a lake|ms", "Falling.", "OAK-WC3G"],
      ["Which change of state is condensation?", "Gas to liquid", "Liquid to gas|td", "Solid to liquid|td", "Gas to liquid.", "OAK-WC4"],
      ["Which change of state is evaporation?", "Liquid to gas", "Gas to liquid|td", "Liquid to solid|td", "Liquid to gas.", "OAK-WC4"],
      ["Which is a form of precipitation?", "Sleet", "Water vapour|ms", "A lake|ms", "Sleet falls.", "OAK-WC3G"]
    ]),
    ctLv(7, "classify", "three-states-in-the-cycle", [
      ctB("In the water cycle water can be a liquid, a gas or a solid.", T3([["Liquid", "Rain, rivers"], ["Gas", "Water vapour"], ["Solid", "Ice, snow"]], "Water in the cycle", ["#2f5fd0", "#17856b", "#8a4a9e"]), F("In the water cycle, water can be liquid, gas (water vapour) or solid (ice)"), [["water vapour", "water as a gas"]]),
      ctB("Water vapour is invisible. Clouds are made of tiny drops of liquid water.", waterCycleSVG("cond", "Clouds form"), F("Water vapour rises, cools and condenses into clouds"), [["cloud", "a mass of tiny water drops"]]),
      ctB("Rain is liquid. Snow is solid. Sleet is solid and liquid.", waterCycleSVG("prec", "Precipitation"), F("Precipitation is water in liquid or solid form falling from the atmosphere to the surface"), [["solid", "keeps its shape"]])
    ], ctSort("Liquid, gas or solid?", "Which state is it?", "Liquid water", "Not liquid", [["Rain", "paper", 0], ["River", "paper", 0], ["Water vapour", "paper", 1], ["Snow", "paper", 1], ["Sea", "paper", 0], ["Ice", "paper", 1]]), [
      ["In which three states can water be in the water cycle?", "Liquid, gas and solid", "Liquid only|oc", "Gas and solid only|oc", "Three.", "OAK-WC4"],
      ["What is water called as a gas?", "Water vapour", "Snow|ms", "Rain|ms", "Vapour.", "OAK-WC4"],
      ["What is water called as a solid?", "Ice", "Water vapour|ms", "Rain|ms", "Ice.", "OAK-WC4"],
      ["Which of these is precipitation in solid form?", "Snow", "Rain|ms", "Water vapour|ms", "Snow.", "OAK-WC4"],
      ["Which is precipitation in liquid form?", "Rain", "Snow|ms", "Ice|ms", "Rain.", "OAK-WC4"],
      ["What do clouds form from?", "Water vapour that has cooled", "Smoke|wg", "Dust|wg", "Cooled vapour.", "OAK-WC4"]
    ]),
    ctLv(8, "interpret", "the-sea-to-the-air", [
      ctB("Water evaporates from seas, rivers and land.", waterCycleSVG("evap", "Evaporation"), F("Water evaporates from seas, rivers and land"), [["evaporate", "change from liquid to gas"]]),
      ctB("The water vapour rises. As it rises it cools and condenses into clouds.", waterCycleSVG("cond", "Condensation"), F("Water vapour rises, cools and condenses into clouds"), [["rise", "go up"]]),
      ctB("Then the water falls as precipitation and the cycle starts again.", waterCycleSVG("all", "A full cycle"), F("Water falls as precipitation and the cycle starts again"), [["cycle", "goes round and round"]])
    ], ctClm([
      ["Diagram: Tess says water only evaporates from the sea.", "Is Tess right?", "No, also from rivers and land", "Yes, only the sea|oc", "Yes, only lakes|oc", "Seas, rivers and land.", "OAK-WC4"],
      ["Diagram: Omar says the vapour warms up as it rises and then forms clouds.", "Is Omar right?", "No, it cools and condenses", "Yes, it warms up|td", "Yes, it freezes at once|td", "Cools.", "OAK-WC4"],
      ["Diagram: Nia says precipitation only means rain.", "Is Nia right?", "No, it includes snow, hail and sleet", "Yes, only rain|oc", "Yes, rain and vapour|oc", "Also snow, hail, sleet.", "OAK-WC3G"]
    ]), [
      ["Where does water evaporate from?", "Seas, rivers and land", "The sea only|oc", "Clouds only|oc", "Many places.", "OAK-WC4"],
      ["What happens to water vapour as it rises?", "It cools and condenses", "It warms and freezes|td", "It disappears|fc", "Cools.", "OAK-WC4"],
      ["What forms when vapour condenses high up?", "Clouds", "Rivers|ms", "Seas|ms", "Clouds.", "OAK-WC4"],
      ["What happens to the cycle after precipitation?", "The cycle starts again", "The cycle ends|fc", "The water is lost|fc", "Again.", "OAK-WC4"],
      ["What is the water cycle?", "Water's journey from sea or land into the air and back", "A kind of bicycle|wg", "A one way trip|fc", "A journey.", "OAK-WC4"],
      ["Which two processes happen as water vapour moves away from the surface?", "Rising and cooling", "Falling and warming|td", "Melting and freezing|td", "Rises and cools.", "OAK-WC4"]
    ]),
    ctLv(9, "order", "round-the-cycle", [
      ctB("Put the cycle in order. Evaporation, then condensation, then precipitation, then collection.", tpChain(["Evaporation", "Condensation", "Precipitation", "Collection"]), F("The four main processes are evaporation, condensation, precipitation and collection"), [["order", "one after another"]]),
      ctB("After collection the water can evaporate again. The cycle has no start or end.", tpChain(["Collection", "Evaporation", "Condensation", "Precipitation"]), F("Water stays on Earth and moves around in a cycle"), [["no end", "keeps going round"]]),
      ctB("Heat drives evaporation. Cooling drives condensation.", T3([["Heat", "Evaporation"], ["Cooling", "Condensation"]], "Heat or cool", ["#c8761f", "#2f5fd0"]), F("Evaporation is liquid to gas and condensation is gas to liquid"), [["drive", "make happen"]])
    ], ctPrd("What comes next?", [
      ["Water vapour has risen and cooled.", tpChain(["Evaporation", "Rising", "Cooling", "?"]), tpChain(["Condensation", "Clouds"]), "What happens next?", "Condensation", "Collection", "Evaporation", "Cooling makes clouds."],
      ["Clouds are full of water drops.", tpChain(["Condensation", "Clouds", "?"]), tpChain(["Precipitation", "Rain or snow"]), "What happens next?", "Precipitation", "Evaporation", "Freezing at once", "Water falls."],
      ["Rain has fallen into a river.", tpChain(["Precipitation", "River", "?"]), tpChain(["Collection", "Evaporation"]), "What happens next in the cycle?", "Water collects, then can evaporate again", "The cycle stops", "Water leaves the Earth", "It keeps going."]
    ]), [
      ["Which process comes straight after evaporation?", "Condensation", "Collection|td", "Precipitation|td", "Next.", "OAK-WC3G"],
      ["Which process comes straight after condensation?", "Precipitation", "Evaporation|td", "Collection|td", "Next.", "OAK-WC3G"],
      ["Which process comes straight after precipitation?", "Collection", "Condensation|td", "Evaporation|td", "Next.", "OAK-WC3G"],
      ["Which process can follow collection?", "Evaporation", "Precipitation|td", "Condensation|td", "Again.", "OAK-WC3G"],
      ["What drives evaporation?", "Heat", "Cooling|td", "Wind chill only|wg", "Heat.", "OAK-WC4"],
      ["What drives condensation?", "Cooling", "Heat|td", "Sunlight only|wg", "Cooling.", "OAK-WC4"]
    ]),
    ctLv(10, "evidence", "water-cycle-claims", [
      ctB("Check a claim. The water cycle creates new water. That is a common wrong idea.", T3([["Water cycle", "Moves water"], ["New water?", "No"]], "Water is not created", ["#2f5fd0", "#c8761f"]), F("The total amount of water on Earth is constant; the water cycle only moves and stores it"), [["constant", "stays the same"]]),
      ctB("Check another. When water evaporates it leaves the Earth. Water stays on Earth and moves around in a cycle.", waterCycleSVG("evap", "Evaporation"), F("Water stays on Earth and moves around in a cycle"), [["leave", "go away from"]]),
      ctB("Check a third. Condensation is the same as rain. They are different things.", waterCycleSVG("cond", "Condensation"), F("Condensation is gas to liquid; precipitation is water falling from the atmosphere to the surface"), [["claim", "something said to be true"]])
    ], ctClm([
      ["Claim: Ben says the water cycle makes new water.", "Is Ben right?", "No, the total amount stays the same", "Yes, new water every day|oc", "Yes, from the Sun|oc", "Constant.", "OAK-WC3G"],
      ["Claim: Ava says water leaves the Earth when it evaporates.", "Is Ava right?", "No, it stays on Earth as vapour", "Yes, it goes into space|fc", "Yes, it vanishes|fc", "Stays on Earth.", "OAK-WC4"],
      ["Claim: Sam says condensation is the same as precipitation.", "Is Sam right?", "No, condensation is gas to liquid and precipitation is water falling", "Yes, they are the same|oc", "Yes, both are rain|oc", "Different.", "OAK-WC4"]
    ]), [
      ["Does the water cycle create new water?", "No, it moves and stores the same water", "Yes, constantly|oc", "Yes, in clouds|oc", "No.", "OAK-WC3G"],
      ["Is it true that new water never joins the water cycle?", "Yes, the total amount is constant", "No, new water joins daily|oc", "No, only in storms|oc", "True.", "OAK-WC3G"],
      ["Does evaporated water leave the Earth altogether?", "No, it stays as water vapour", "Yes, always|oc", "Yes, in summer|oc", "No.", "OAK-WC4"],
      ["Is condensation the same as precipitation?", "No, they are different processes", "Yes|oc", "Only in winter|oc", "Different.", "OAK-WC4"],
      ["Where is collected water stored?", "In lakes, oceans, rivers, vegetation and soil", "Only in clouds|oc", "Only in ice|oc", "Many places.", "OAK-WC3G"],
      ["What is the total amount of water on Earth doing?", "Staying constant", "Growing|oc", "Shrinking|oc", "Constant.", "OAK-WC3G"]
    ]),
    ctLv(11, "calculate", "water-sums", [
      ctB("Practice sums with invented numbers. A tank holds 12 litres. 5 litres evaporate.", tpChain(["12 litres", "- 5", "= ? left"]), F("Evaporation is liquid water changing to water vapour"), [["litre", "a unit for amounts of liquid"]]),
      ctB("12 minus 5 leaves 7 litres. The other 5 are now water vapour, not gone.", tpChain(["12 - 5", "= 7 litres left"]), F("Do not say liquid water has disappeared; it has changed into water vapour"), [["left", "remaining"]]),
      ctB("Rain adds water back. 7 plus 4 makes 11 litres.", tpChain(["7 + 4", "= 11 litres"]), F("Precipitation is water falling from the atmosphere to the surface"), [["add", "put together"]])
    ], ctPrd("Practice sums", [
      ["Practice numbers: a tank holds 12 litres and 5 litres evaporate.", tpChain(["12", "- 5", "?"]), tpChain(["12 - 5", "= 7"]), "How many litres of liquid water are left?", "7", "17", "5", "12 minus 5."],
      ["Practice numbers: 7 litres are left and 4 litres of rain fall in.", tpChain(["7", "+ 4", "?"]), tpChain(["7 + 4", "= 11"]), "How many litres are there now?", "11", "3", "74", "7 plus 4."],
      ["Practice numbers: 9 litres of water vapour condense and 3 litres stay as vapour.", tpChain(["9", "+ 3", "?"]), tpChain(["9 + 3", "= 12"]), "How many litres of vapour were there at the start?", "12", "6", "93", "9 plus 3."]
    ]), [
      ["A tank holds 12 litres. 5 litres evaporate. How many litres of liquid are left?", "7", "17|cs", "5|cs", "12 - 5.", "OAK-WC4"],
      ["7 litres are left and 4 litres of rain fall in. How many litres now?", "11", "3|cs", "74|cs", "7 + 4.", "OAK-WC4"],
      ["9 litres condense from vapour and 3 litres stay vapour. How many litres of vapour at the start?", "12", "6|cs", "93|cs", "9 + 3.", "OAK-WC4"],
      ["A pond holds 20 litres. 8 litres evaporate. How many litres of liquid are left?", "12", "28|cs", "8|cs", "20 - 8.", "OAK-WC4"],
      ["Are the litres in these sums from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-WC4"],
      ["Where does evaporated water go?", "Into the air as water vapour", "Out of the Earth|fc", "Nowhere|fc", "Vapour.", "OAK-WC4"]
    ]),
    ctLv(12, "joined up", "the-whole-cycle", [
      ctB("Put it together. Heat makes water evaporate from seas, rivers and land.", waterCycleSVG("evap", "Evaporation"), F("Water evaporates from seas, rivers and land"), [["evaporation", "liquid to gas"]]),
      ctB("Vapour rises, cools and condenses into clouds. Water falls as rain, snow, hail or sleet.", waterCycleSVG("cond", "Condensation and precipitation"), F("Water vapour rises, cools and condenses into clouds; water falls as precipitation"), [["condensation", "gas to liquid"]]),
      ctB("Water collects in lakes, oceans, rivers and soil. The water stays on Earth and the cycle goes on.", waterCycleSVG("all", "The whole cycle"), F("Water stays on Earth and moves around in a cycle; the total amount is constant"), [["collection", "water stored"]])
    ], ctExp("The whole cycle", "Join it up.", [
      ["Going up.", [["Heat makes water...", "evaporate", "freeze|td", "condense|td", "Evaporate."], ["Evaporation is liquid changing to...", "gas", "solid|td", "rock|wg", "Gas."], ["The gas is called water...", "vapour", "snow|wg", "sleet|wg", "Vapour."], ["Vapour rises, cools and makes...", "clouds", "rivers|ms", "soil|ms", "Clouds."]]],
      ["Coming down.", [["Condensation is gas changing to...", "liquid", "solid|td", "rock|wg", "Liquid."], ["Water falling is called...", "precipitation", "evaporation|td", "collection|td", "Falls."], ["Water stored in lakes and soil is...", "collection", "evaporation|td", "condensation|td", "Stored."], ["The total amount of water on Earth is...", "constant", "growing|oc", "shrinking|oc", "Constant."]]]
    ]), [
      ["Which process lifts water into the air?", "Evaporation", "Collection|td", "Precipitation|td", "Evaporation.", "OAK-WC4"],
      ["Which process makes clouds?", "Condensation", "Evaporation|td", "Collection|td", "Condensation.", "OAK-WC4"],
      ["Which process brings water back to the ground?", "Precipitation", "Evaporation|td", "Condensation|td", "Precipitation.", "OAK-WC3G"],
      ["Which process stores water in lakes and soil?", "Collection", "Evaporation|td", "Condensation|td", "Collection.", "OAK-WC3G"],
      ["What stays constant in the water cycle?", "The total amount of water on Earth", "The number of clouds|ms", "The size of rivers|ms", "Total water.", "OAK-WC3G"],
      ["What gives the water cycle its name?", "Water moves round in a cycle", "Water goes on a bicycle|wg", "Water is made new each year|fc", "A cycle.", "OAK-WC4"]
    ])
  ].forEach(function (l) { T.levels.push(l); });
})();
