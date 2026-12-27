// Science Year 4: Solids, liquids and gases, levels 6 to 12 (Oak National Academy, Introduction to states of matter and changing states).
// Appended to the existing five-level topic so stored progress and ids stay valid.

(function () {
  const OAK = "Oak National Academy, ";
  const PROG = "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/introduction-to-states-of-matter-and-changing-states/lessons/";
  const S = function (id, text, url) { return { id: id, text: OAK + text + " (checked 27 Dec 2026).", url: url }; };
  const F = function (t) { return t + " (Oak National Academy)."; };
  const NOTE = "Practice numbers are invented to practise sums and are not results from a real test.";
  const T3 = function (arr, cap, cols) { return tpCards(cap, arr, cols || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"]); };
  const T = TOPICS.filter(function (t) { return t.id === "sci4-states"; })[0];
  if (!T) return;
  [
    S("OAK-PR", "Properties of solids, liquids and gases (Year 4): solids have a fixed shape and volume, though some change shape when a force is applied; liquids pour easily and take the shape of the bottom of their container; gases are often invisible, escape from unsealed containers and have no fixed shape or volume; a common wrong idea is that a material can only be one state, or that gases have no mass or volume", PROG + "properties-of-solids-liquids-and-gases"),
    S("OAK-CG", "Comparing and grouping solids, liquids and gases (Year 4): solids and liquids have a fixed volume; a gas takes the shape of its whole container; some solids can be poured and take the shape of their container but that does not make them liquids, for example sand and sugar; sand and sugar can seem to have properties of both solids and liquids; one solid particle differs from a pile of particles, which can behave together like a liquid; some materials are hard to classify; a Venn diagram is overlapping circles showing how items are grouped; to classify is to sort into groups", PROG + "comparing-and-grouping-solids-liquids-and-gases"),
    S("OAK-SL", "Changing state: solid to liquid (Year 4): water is ice, a solid, at 0 degrees Celsius and becomes a liquid when heated; wood and gold are solid at room temperature and milk is liquid; to change state you change the temperature", PROG + "changing-state-solid-to-liquid"),
    S("OAK-GL", "Changing state: gas to liquid (Year 4): liquid and gas can flow; cooling turns water vapour into liquid water; clay and oil are materials, not states of matter; the states of matter are solid, liquid and gas", PROG + "changing-state-gas-to-liquid")
  ].forEach(function (s) { T.sources.push(s); });

  [
    ctLv(6, "compare", "fixed-or-not", [
      ctB("A solid has a fixed shape and a fixed volume.", stateChangeSVG("none", "Solid, liquid and gas"), F("Solids have a fixed shape and volume, though some can change shape when a force is applied"), [["volume", "how much space it takes up"]]),
      ctB("A liquid has a fixed volume but takes the shape of the bottom of its container.", jarsSVG("liquid"), F("A liquid can flow, has a fixed volume and takes the shape of the bottom of its container"), [["flow", "move and pour"]]),
      ctB("A gas has no fixed volume. It takes the shape of its whole container.", gasTankSVG(), F("A gas can flow, has no fixed volume and takes the shape of its whole container"), [["container", "something that holds a material"]])
    ], ctSort("Fixed volume?", "Does this state keep its volume?", "Fixed volume", "No fixed volume", [["A solid", "paper", 0], ["A liquid", "paper", 0], ["A gas", "paper", 1], ["Milk", "paper", 0], ["Air", "paper", 1], ["Wood", "paper", 0]]), [
      ["Which states have a fixed volume?", "Solid and liquid", "Liquid and gas|oc", "Solid and gas|oc", "Solids and liquids.", "OAK-CG"],
      ["Which state takes the shape of its whole container?", "Gas", "Liquid|ms", "Solid|ms", "Gas fills it.", "OAK-CG"],
      ["Which state keeps its shape unless a force is applied?", "Solid", "Liquid|ms", "Gas|ms", "Solid.", "OAK-PR"],
      ["Which state takes the shape of the bottom of its container?", "Liquid", "Solid|ms", "Gas|ms", "Liquid.", "OAK-PR"],
      ["Which states can flow?", "Liquid and gas", "Solid and liquid|oc", "Solid and gas|oc", "Liquid and gas.", "OAK-GL"],
      ["Which state has no fixed volume?", "Gas", "Solid|ms", "Liquid|ms", "Gas.", "OAK-CG"]
    ]),
    ctLv(7, "classify", "sand-and-sugar", [
      ctB("Sand and sugar can be poured, so they can look like liquids.", sandSVG("pile"), F("Some solids can be poured and take the shape of their container, for example sand and sugar"), [["pour", "tip out so it flows"]]),
      ctB("One grain is a tiny solid. A pile of grains can behave together like a liquid.", sandSVG("compare"), F("One solid particle of a material differs from a pile of particles, which can behave together like a liquid"), [["grain", "one tiny piece of sand or sugar"]]),
      ctB("Pouring does not make a material a liquid. Sand and sugar are not liquids.", jarsSVG("liquid"), F("Pouring does not make a solid a liquid, and sand and sugar can seem to have properties of both"), [["property", "what a material can do"]])
    ], ctPrd("Solid or liquid?", [
      ["Sugar is poured into a bowl.", sandSVG("pile"), sandSVG("compare"), "Is sugar a liquid?", "No, it pours but is not a liquid", "Yes, because it pours", "Yes, because it flows like water", "Pouring does not make it a liquid."],
      ["Look at a pile of sand grains together.", sandSVG("compare"), sandSVG("pile"), "What can the pile do together?", "Behave like a liquid", "Turn into a gas", "Turn into water", "A pile can behave like a liquid."],
      ["A wooden block is put into a bowl.", jarsSVG("rock"), jarsSVG("rock"), "What happens to the shape of the block?", "It keeps its shape", "It takes the shape of the bowl", "It spreads out like a gas", "A solid keeps its shape."]
    ]), [
      ["Sugar and sand can seem to have properties of which two states?", "Solid and liquid", "Liquid and gas|oc", "Solid and gas|oc", "Both.", "OAK-CG"],
      ["Does pouring make a material a liquid?", "No", "Yes, always|oc", "Yes, if it is a powder|oc", "No.", "OAK-CG"],
      ["Which material pours but is not a liquid?", "Sand", "Milk|ms", "Oil|ms", "Sand.", "OAK-CG"],
      ["Which is a liquid at room temperature?", "Oil", "Sugar|ms", "Brick|ms", "Oil.", "OAK-CG"],
      ["Which is solid at room temperature?", "Gold", "Milk|ms", "Oil|ms", "Gold.", "OAK-SL"],
      ["Which statement about sand is correct?", "It can pour but is made of tiny solids", "It is a liquid because it pours|oc", "It is a gas because it spreads|oc", "Tiny solids.", "OAK-CG"]
    ]),
    ctLv(8, "interpret", "venn-diagrams", [
      ctB("To classify is to sort into groups. A Venn diagram uses overlapping circles to show the groups.", T3([["Solid", "Wood, gold"], ["Both", "Sugar, sand"], ["Liquid", "Water, oil"]], "A Venn diagram", ["#8a4a9e", "#c8761f", "#2f5fd0"]), F("To classify materials is to sort them into groups; a Venn diagram is overlapping circles showing how items are grouped"), [["classify", "sort into groups"], ["Venn diagram", "overlapping circles for grouping"]]),
      ctB("Sugar and sand sit in the overlap because they can seem to have properties of both a solid and a liquid.", sandSVG("pile"), F("Sand and sugar can appear to have properties of both solids and liquids"), [["overlap", "where two circles cross"]]),
      ctB("Some materials are hard to classify, and that is fine. We observe carefully and decide.", stateChangeSVG("none", "Observe, then decide"), F("Materials can be observed and classified by state, and some are hard to classify"), [["observe", "look carefully"]])
    ], ctClm([
      ["Venn diagram: Tia puts sand in the solid-only circle.", "Is that the best place?", "No, the overlap, as sand can seem to have both", "Yes, sand is only ever a solid|oc", "No, the liquid circle only|oc", "Sand seems to have both.", "OAK-CG"],
      ["Venn diagram: Raj puts oil in the solid circle.", "Is Raj right?", "No, oil is a liquid at room temperature", "Yes, oil is thick|oc", "Yes, all materials are solids|oc", "Oil is a liquid.", "OAK-CG"],
      ["Venn diagram: Mei says every material is easy to classify.", "Is Mei right?", "No, some materials are hard to classify", "Yes, there are no hard ones|oc", "Yes, if you look quickly|oc", "Some are hard.", "OAK-CG"]
    ]), [
      ["What does it mean to classify materials?", "Sort them into groups", "Melt them|wg", "Squash them|wg", "Groups.", "OAK-CG"],
      ["What is a Venn diagram?", "Overlapping circles that show how items are grouped", "A kind of thermometer|wg", "A list of states|wg", "Overlapping circles.", "OAK-CG"],
      ["Which two materials could sit in the overlap of a solid and liquid Venn diagram?", "Sugar and sand", "Wood and gold|ms", "Water and oil|ms", "Overlap.", "OAK-CG"],
      ["Are all materials easy to classify?", "No, some are hard to classify", "Yes, all of them|oc", "Yes, all liquids|oc", "Some are hard.", "OAK-CG"],
      ["How do we decide which state a material is in?", "We observe it carefully", "We guess from its colour|wg", "We ask for its name only|wg", "Observe.", "OAK-CG"],
      ["Which list runs solid, liquid, gas?", "Gold, milk, air", "Milk, gold, air|ms", "Air, milk, gold|ms", "Gold, milk, air.", "OAK-PR"]
    ]),
    ctLv(9, "order", "heat-the-water", [
      ctB("Snow is frozen water. Water can be a solid, a liquid or a gas.", thermoSVG(-5, "Ice below 0°C", "Solid"), F("Water is ice, a solid, at 0 degrees Celsius and becomes a liquid when heated; snow is frozen water"), [["snow", "frozen water"]]),
      ctB("Heat ice and it melts into liquid water.", thermoSVG(20, "Liquid water", "Liquid"), F("Water is ice at 0 degrees Celsius and becomes a liquid when heated; a solid changing to a liquid is melting"), [["melt", "change from solid to liquid"]]),
      ctB("Heat liquid water to 100°C and it can change into water vapour, a gas.", thermoSVG(105, "Water vapour", "Gas"), F("For water the liquid to gas temperature is 100 degrees Celsius"), [["water vapour", "water as a gas"]])
    ], ctPrd("What does heating do?", [
      ["Ice is heated past 0°C.", thermoSVG(-5, "Ice", "Solid"), thermoSVG(20, "Liquid water", "Liquid"), "What does the ice become?", "Liquid water", "Water vapour", "A harder solid", "It melts."],
      ["Liquid water is heated to 100°C.", thermoSVG(20, "Liquid water", "Liquid"), thermoSVG(105, "Water vapour", "Gas"), "What can it become?", "Water vapour", "Ice", "A harder liquid", "It evaporates."],
      ["Water vapour is cooled.", thermoSVG(105, "Water vapour", "Gas"), thermoSVG(20, "Liquid water", "Liquid"), "What does it become?", "Liquid water", "More vapour", "Ice only", "Cooling gives liquid."]
    ]), [
      ["Which order do the states of water take as it is heated?", "Ice, liquid water, water vapour", "Water vapour, liquid water, ice|td", "Liquid water, ice, water vapour|td", "Heating goes right.", "OAK-SL"],
      ["Which order do the states of water take as it cools?", "Water vapour, liquid water, ice", "Ice, liquid water, water vapour|td", "Liquid water, water vapour, ice|td", "Cooling goes left.", "OAK-GL"],
      ["What is snow?", "Frozen water", "Frozen oil|ms", "A gas|ms", "Frozen water.", "OAK-PR"],
      ["What does cooling water vapour make?", "Liquid water", "Ice at once|td", "More gas|td", "Liquid.", "OAK-GL"],
      ["What must change to change a material's state?", "Its temperature", "Its colour|wg", "Its name|wg", "Temperature.", "OAK-GL"],
      ["What does heating ice at 0°C make?", "Liquid water", "Water vapour|td", "A harder solid|td", "Melts.", "OAK-SL"]
    ]),
    ctLv(10, "evidence", "check-state-claims", [
      ctB("Check a claim. A material can only ever be one state. That is a common wrong idea.", T3([["Water", "Ice, liquid, vapour"], ["One material", "Different states"]], "One material", ["#2f5fd0", "#c8761f"]), F("A common wrong idea is that a material can only be a solid, liquid or gas, rather than existing in different forms at different temperatures"), [["claim", "something someone says is true"]]),
      ctB("Check another. Gases have no mass or volume. That is also listed as a common wrong idea.", gasTankSVG(), F("Gases are often wrongly thought to have no mass or volume"), [["mass", "how much matter there is"]]),
      ctB("Scientists describe a material in its solid state, its liquid state or its gas state.", stateChangeSVG("none", "Three states of one material"), F("Describe materials in their solid state, liquid state and gas state to show one material can exist in different forms"), [["state", "solid, liquid or gas"]])
    ], ctClm([
      ["Claim: Dev says a material can only ever be a solid, or a liquid, or a gas.", "Is Dev right?", "No, one material can be different states at different temperatures", "Yes, each material has one state for ever|oc", "Yes, water is always a liquid|oc", "Temperature changes state.", "OAK-PR"],
      ["Claim: Ana says gases have no mass or volume.", "Is Ana right?", "No, this is a common wrong idea", "Yes, air is empty|oc", "Yes, because gases are invisible|oc", "A wrong idea.", "OAK-PR"],
      ["Claim: Kai says water is always a liquid.", "Is Kai right?", "No, water can be ice, liquid water or water vapour", "Yes, water cannot be a solid|oc", "Yes, water cannot be a gas|oc", "Three states.", "OAK-SL"]
    ]), [
      ["Can one material exist in different states?", "Yes, at different temperatures", "No, never|oc", "Only metals can|oc", "Yes.", "OAK-PR"],
      ["What are materials?", "Substances that objects are made of", "Things that cannot change|wg", "Only solids|wg", "Substances.", "OAK-PR"],
      ["Which of these is a material?", "Air", "A pencil|ms", "A table|ms", "Air.", "OAK-PR"],
      ["Which state is often invisible?", "A gas", "A solid|ms", "A liquid|ms", "Gas.", "OAK-PR"],
      ["Which describes water in its solid state?", "Ice", "Water vapour|ms", "Rain|ms", "Ice.", "OAK-SL"],
      ["Which describes water in its gas state?", "Water vapour", "Ice|ms", "Rain|ms", "Vapour.", "OAK-GL"]
    ]),
    ctLv(11, "calculate", "count-the-states", [
      ctB("Practice sums with invented numbers. Ten materials are sorted. Four are solids and three are liquids.", tpChain(["10 materials", "4 solids", "3 liquids", "? gases"]), F("Materials can be observed and classified as solid, liquid or gas"), [["subtract", "take away"]]),
      ctB("10 minus 4 minus 3 leaves 3 gases.", tpChain(["10 - 4", "6", "6 - 3", "= 3 gases"]), F("Materials are classified as solid, liquid or gas"), [["total", "all together"]]),
      ctB("Six solids, two liquids and one gas make 9 materials in all.", tpChain(["6 + 2 + 1", "= 9"]), F("Materials are classified as solid, liquid or gas"), [["add", "put together"]])
    ], ctPrd("Practice sums", [
      ["Practice numbers: 10 materials, 4 solids and 3 liquids.", tpChain(["10", "- 4", "- 3", "?"]), tpChain(["10 - 4 - 3", "= 3"]), "How many are gases?", "3", "7", "1", "10 minus 7 is 3."],
      ["Practice numbers: 6 solids, 2 liquids and 1 gas.", tpChain(["6", "+ 2", "+ 1", "?"]), tpChain(["6 + 2 + 1", "= 9"]), "How many materials in all?", "9", "8", "62", "6 plus 3 is 9."],
      ["Practice numbers: a Venn diagram has 8 items. 5 are only solid and 1 is only liquid.", tpChain(["8", "- 5", "- 1", "?"]), tpChain(["8 - 5 - 1", "= 2"]), "How many are in the overlap?", "2", "6", "3", "8 minus 6 is 2."]
    ]), [
      ["10 materials are sorted. 4 are solids and 3 are liquids. How many are gases?", "3", "7|cs", "1|cs", "10 - 4 - 3.", "OAK-CG"],
      ["A class sorts 6 solids, 2 liquids and 1 gas. How many materials is that?", "9", "8|cs", "62|cs", "6 + 2 + 1.", "OAK-CG"],
      ["A Venn diagram has 8 items. 5 are only solid and 1 is only liquid. How many are in the overlap?", "2", "6|cs", "3|cs", "8 - 5 - 1.", "OAK-CG"],
      ["A tray has 12 materials. 5 are solids and 6 are liquids. How many are gases?", "1", "11|cs", "7|cs", "12 - 5 - 6.", "OAK-CG"],
      ["Are the numbers in these sums from a real test?", "No, they are practice numbers", "Yes, from Oak|fc", "Yes, measured|fc", NOTE, "OAK-CG"],
      ["Which state has no fixed volume?", "Gas", "Solid|ms", "Liquid|ms", "Gas.", "OAK-CG"]
    ]),
    ctLv(12, "joined up", "the-whole-picture", [
      ctB("Put it together. A solid keeps its shape. A liquid takes the shape of the bottom of its container. A gas fills its container.", stateChangeSVG("none", "The three states"), F("Solids have a fixed shape; liquids take the shape of the bottom of their container; gases fill the whole container"), [["state", "solid, liquid or gas"]]),
      ctB("Sand and sugar pour but are made of tiny solids, so they are hard to classify.", sandSVG("compare"), F("Sand and sugar can seem to have properties of both solids and liquids"), [["classify", "sort into groups"]]),
      ctB("One material can change state when its temperature changes. Water is ice, liquid water or water vapour.", thermoSVG(20, "One material, three states", "Liquid"), F("A solid can be turned into a liquid by changing its temperature; water is ice at 0 degrees Celsius"), [["temperature", "how hot or cold"]])
    ], ctExp("The whole picture", "Join it up.", [
      ["The states.", [["A solid keeps its...", "shape", "colour|wg", "name|wg", "Shape."], ["A liquid takes the shape of the... of its container", "bottom", "top|td", "lid|wg", "Bottom."], ["A gas fills its whole...", "container", "bottom|td", "name|wg", "Container."], ["Solids and liquids have a fixed...", "volume", "gas|wg", "colour|wg", "Volume."]]],
      ["Hard cases.", [["Sand can pour but is made of tiny...", "solids", "liquids|ms", "gases|ms", "Solids."], ["A Venn diagram uses overlapping...", "circles", "squares|wg", "lines|wg", "Circles."], ["One material can be different states at different...", "temperatures", "names|wg", "colours|wg", "Temperatures."], ["Water as a gas is called water...", "vapour", "snow|wg", "ice|wg", "Vapour."]]]
    ]), [
      ["Which state is often invisible and escapes an unsealed container?", "A gas", "A solid|ms", "A liquid|ms", "Gas.", "OAK-PR"],
      ["Why are sand and sugar not liquids even though they pour?", "They are made of tiny solids", "They are heavier|wg", "They are warmer|wg", "Tiny solids.", "OAK-CG"],
      ["Why can one material be a solid, liquid or gas?", "Its temperature can change", "Its name can change|wg", "Its colour can change|wg", "Temperature.", "OAK-PR"],
      ["Which two states can flow?", "Liquid and gas", "Solid and liquid|oc", "Solid and gas|oc", "Liquid and gas.", "OAK-GL"],
      ["What does a Venn diagram help us do?", "Show how items are grouped", "Measure temperature|wg", "Melt materials|wg", "Groups.", "OAK-CG"],
      ["What is the state of milk at room temperature?", "Liquid", "Solid|ms", "Gas|ms", "Liquid.", "OAK-SL"]
    ])
  ].forEach(function (l) { T.levels.push(l); });
})();
