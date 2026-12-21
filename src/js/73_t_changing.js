// Science Year 4: changing state (melting, freezing, evaporation, condensation). Status draft.

defTopic({
  id: "sci4-changing",
  group: "matter",
  subject: "science",
  year: 4,
  strand: "Materials",
  title: "Changing state",
  status: "draft",
  sources: [
    { id: "OAK-CS-UNIT", text: "Oak National Academy, Year 4 unit Introduction to states of matter and changing states: lessons on solid to liquid, liquid to solid, melting temperatures, liquid to gas and gas to liquid (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/curriculum/science-primary/units/introduction-to-states-of-matter-and-changing-states" },
    { id: "OAK-CS-ICE", text: "Oak National Academy, Everyday examples of changing state: water changes from solid to liquid at 0 degrees Celsius; liquid water changing to solid is called freezing; liquid lava changing to solid rock is an everyday example of liquid to solid (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/everyday-examples-of-changing-state-solids-and-liquids-non-statutory" },
    { id: "OAK-CS-GAS", text: "Oak National Academy, Changing state: liquid to gas: water in the liquid state can change into water in the gas state, water vapour; the process is called evaporation (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/changing-state-liquid-to-gas" },
    { id: "OAK-CS-COOL", text: "Oak National Academy, Changing state: liquid to solid: some materials change state from liquid to solid when they are cooled (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/changing-state-liquid-to-solid" },
    { id: "OAK-CS-WC", text: "Oak National Academy, Evaporation and condensation in the water cycle: evaporation is the change of state from a liquid to a gas; condensation is the change of state from a gas to a liquid; water in the gas state is called water vapour (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/evaporation-and-condensation-in-the-water-cycle" },
    { id: "OAK-CS-KS4", text: "Oak National Academy, State changes fundamentals (key stage 4): melting is solid to liquid; boiling is liquid to gas; for water the liquid to gas temperature is 100 degrees Celsius (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/combined-science-secondary-ks4-higher-ocr/units/states-of-matter/lessons/state-changes-fundamentals" }
  ],
  levels: [
    {
      n: 1, think: "recognise", skill: "name-the-change",
      lesson: [
        { say: "Matter can change from one state to another. Here are the three states. Solid, liquid and gas.", svg: stateChangeSVG("none", "Three states") },
        { say: "When a solid changes into a liquid, we call it melting. Ice melts into water.", svg: stateChangeSVG("melt", "Melting"),
          predict: P("What is solid to liquid called?", ["Melting", "Freezing", "Condensation"], 0, "Melting is a solid changing to a liquid.") },
        { say: "When a liquid changes into a solid, we call it freezing. Water freezes into ice.", svg: stateChangeSVG("freeze", "Freezing"),
          predict: P("What is liquid to solid called?", ["Freezing", "Melting", "Evaporation"], 0, "Liquid water changing to a solid is called freezing.") },
        { say: "When a liquid changes into a gas, we call it evaporation. The gas from water is called water vapour. When a gas changes back into a liquid, it is condensation.", svg: stateChangeSVG("all", "Four changes"),
          predict: P("What is gas to liquid called?", ["Condensation", "Evaporation", "Melting"], 0, "Condensation is the change of state from a gas to a liquid.") }
      ],
      do: { engine: "explain", cfg: { title: "Name the change", hint: "Look at the arrows between solid, liquid and gas.", cases: [
        { story: "An ice cube is left in a warm room.", slots: [
          SL("The ice is a...", "solid", [["liquid", "state-swap"], ["gas", "state-swap"]], "It keeps its shape."),
          SL("It changes into a...", "liquid", [["solid", "state-swap"], ["gas", "state-swap"]], "Water."),
          SL("This change is called...", "melting", [["freezing", "name-swap"], ["condensation", "name-swap"]], "Solid to liquid."),
          SL("To reverse it we would...", "freeze the water", [["boil the water", "direction-swap"], ["heat the water", "direction-swap"]], "Liquid to solid.")] },
        { story: "Water in a puddle slowly turns into water vapour.", slots: [
          SL("Water vapour is the...", "gas state of water", [["solid state of water", "state-swap"], ["liquid state of water", "state-swap"]], "Invisible gas."),
          SL("Liquid changing to gas is called...", "evaporation", [["condensation", "name-swap"], ["melting", "name-swap"]], "The puddle dries."),
          SL("Gas changing to liquid is called...", "condensation", [["evaporation", "name-swap"], ["freezing", "name-swap"]], "The opposite."),
          SL("The puddle dries because the water...", "evaporates", [["freezes", "name-swap"], ["melts", "name-swap"]], "It becomes a gas.")] }
      ] } },
      quiz: [
        Q("What is a solid changing to a liquid called?", "Melting", [["Freezing", "name-swap"], ["Condensation", "name-swap"]], "Melting is solid to liquid.", "OAK-CS-UNIT"),
        Q("What is a liquid changing to a solid called?", "Freezing", [["Melting", "name-swap"], ["Evaporation", "name-swap"]], "Liquid water changing to a solid is called freezing.", "OAK-CS-ICE"),
        Q("What is a liquid changing to a gas called?", "Evaporation", [["Condensation", "name-swap"], ["Freezing", "name-swap"]], "Evaporation is the change of state from a liquid to a gas.", "OAK-CS-WC"),
        Q("What is a gas changing to a liquid called?", "Condensation", [["Evaporation", "name-swap"], ["Melting", "name-swap"]], "Condensation is the change of state from a gas to a liquid.", "OAK-CS-WC"),
        Q("What is water in the gas state called?", "Water vapour", [["Ice", "state-swap"], ["Steam cloud only", "state-swap"]], "Water in the gas state is called water vapour.", "OAK-CS-WC")
      ]
    },
    {
      n: 2, think: "apply", skill: "heat-or-cool",
      lesson: [
        { say: "Some changes need heating. Others need cooling. Heating moves a material to the right, from solid to liquid to gas.", svg: stateChangeSVG("all", "Heating goes right"),
          predict: P("Which change needs heating?", ["Melting", "Freezing", "Condensation"], 0, "Melting needs heat. Liquid to solid happens when a material is cooled.") },
        { say: "Cooling moves a material to the left. Some materials change from liquid to solid when they are cooled. Lava cools into solid rock.", svg: stateChangeSVG("freeze", "Cooling goes left"),
          predict: P("What happens to lava when it cools?", ["It becomes solid rock", "It becomes a gas", "It stays liquid"], 0, "Liquid lava changing to solid rock is an everyday example of liquid to solid.") },
        { say: "Match each change to heating or cooling.", svg: stateChangeSVG("all", "Heating or cooling?") }
      ],
      do: { engine: "sort", cfg: { title: "Heated or cooled?", prompt: "Tap a change. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap a change first.", hint: "Melting and evaporation need heat. Freezing and condensation need cooling.",
        bins: [{ id: "heat", label: "Needs heating" }, { id: "cool", label: "Needs cooling" }],
        items: [{ id: "melt", label: "Ice melting", icon: "ice", bin: "heat" }, { id: "evap", label: "Puddle evaporating", icon: "water", bin: "heat" }, { id: "freeze", label: "Water freezing", icon: "juice", bin: "cool" }, { id: "lava", label: "Lava turning to rock", icon: "rock", bin: "cool" }] } },
      quiz: [
        Q("Which change needs heating?", "Melting", [["Freezing", "heat-cool-swap"], ["Condensation", "heat-cool-swap"]], "A solid melts when it is heated.", "OAK-CS-UNIT"),
        Q("Which change happens when a liquid is cooled?", "Freezing", [["Evaporation", "heat-cool-swap"], ["Melting", "heat-cool-swap"]], "Some materials change from liquid to solid when they are cooled.", "OAK-CS-COOL"),
        Q("What happens to liquid lava when it cools?", "It becomes solid rock", [["It becomes water vapour", "state-swap"], ["It stays liquid", "state-swap"]], "Liquid lava changing to solid rock is an everyday example.", "OAK-CS-ICE"),
        Q("Which change turns a liquid into a gas?", "Evaporation", [["Freezing", "name-swap"], ["Melting", "name-swap"]], "Evaporation is liquid to gas.", "OAK-CS-WC"),
        Q("What is a solid changing to a liquid called?", "Melting", [["Freezing", "name-swap"], ["Condensation", "name-swap"]], "Melting is solid to liquid.", "OAK-CS-UNIT", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "temperatures",
      lesson: [
        { say: "Changes of state happen at certain temperatures. Look at the thermometer. Ice melts at zero degrees Celsius.", svg: thermoSVG(0, "Zero degrees Celsius", "Ice melts here"),
          predict: P("At what temperature does ice melt?", ["0°C", "100°C", "25°C"], 0, "Water changes from solid to liquid at 0 degrees Celsius.") },
        { say: "Water turns to a gas throughout when it boils. For water this happens at a hundred degrees Celsius.", svg: thermoSVG(100, "One hundred degrees", "Water boils here"),
          predict: P("At what temperature does water boil?", ["100°C", "0°C", "50°C"], 0, "For water the liquid to gas temperature is 100 degrees Celsius.") },
        { say: "So at room temperature, between zero and a hundred, water is a liquid.", svg: thermoSVG(20, "Room temperature", "Liquid water"),
          predict: P("What state is water at 20°C?", ["Liquid", "Solid", "Gas"], 0, "Between 0°C and 100°C water is a liquid.") }
      ],
      do: { engine: "predict", cfg: { title: "Predict the state", beats: [
        { say: "A cup of water is cooled to minus five degrees.", svg: thermoSVG(-5, "Minus five degrees"), reveal: thermoSVG(-5, "It freezes", "Solid ice"), predict: P("What state is the water now?", ["Solid", "Liquid", "Gas"], 0, "Below 0°C water is a solid.") },
        { say: "A pan of water is heated to a hundred degrees.", svg: thermoSVG(100, "One hundred degrees"), reveal: thermoSVG(100, "It boils", "Water vapour"), predict: P("What happens to the water?", ["It boils and becomes a gas", "It freezes", "It melts"], 0, "Water boils at 100°C.") },
        { say: "Some ice sits in a warm room at twenty degrees.", svg: thermoSVG(20, "Twenty degrees"), reveal: thermoSVG(20, "It melts", "Liquid water"), predict: P("What happens to the ice?", ["It melts", "It freezes more", "It boils"], 0, "Ice melts above 0°C.") }
      ] } },
      quiz: [
        Q("At what temperature does ice melt?", "0°C", [["100°C", "temp-swap"], ["25°C", "temp-swap"]], "Water changes from solid to liquid at 0 degrees Celsius.", "OAK-CS-ICE"),
        Q("At what temperature does water boil?", "100°C", [["0°C", "temp-swap"], ["50°C", "temp-swap"]], "For water the liquid to gas temperature is 100 degrees Celsius.", "OAK-CS-KS4"),
        Q("What state is water at 20°C?", "Liquid", [["Solid", "state-swap"], ["Gas", "state-swap"]], "Between 0°C and 100°C water is a liquid.", "OAK-CS-ICE"),
        Q("What state is water at minus 5°C?", "Solid", [["Liquid", "state-swap"], ["Gas", "state-swap"]], "Water below 0°C is solid ice.", "OAK-CS-ICE"),
        Q("Which change needs cooling?", "Freezing", [["Melting", "heat-cool-swap"], ["Evaporation", "heat-cool-swap"]], "Liquid to solid happens when a material is cooled.", "OAK-CS-COOL", true)
      ]
    },
    {
      n: 4, think: "diagnose", skill: "fix-the-claim",
      lesson: [
        { say: "Now check claims. Someone says an ice cube that melts has disappeared. Where did the water come from?", svg: stateChangeSVG("melt", "Does it disappear?"),
          predict: P("What really happens when ice melts?", ["It changes state into liquid water", "It disappears", "It turns into a gas"], 0, "Melting is a solid changing to a liquid. It is still water.") },
        { say: "Someone says melting and freezing are the same thing. Look at the arrows. They go in opposite directions.", svg: stateChangeSVG("all", "Opposite changes"),
          predict: P("How are melting and freezing related?", ["They are opposite changes", "They are the same", "Neither is a change"], 0, "Melting is solid to liquid. Freezing is liquid to solid.") },
        { say: "A good scientist asks, what changed, and what stayed the same? The state changed. The water is still water.", svg: stateChangeSVG("all", "What changed?") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Ravi says: Melting ice makes the water disappear.", "Is Ravi right?", "No. Solid water becomes liquid water", [["Yes. It disappears", "disappear-error"], ["Yes. It becomes air", "disappear-error"]], "Melting is a solid changing to a liquid.", "OAK-CS-UNIT"),
        CL("Nia says: Freezing is liquid changing to solid.", "Is Nia right?", "Yes. Cooling a liquid can freeze it", [["No. It is solid to liquid", "name-swap"], ["No. It is liquid to gas", "name-swap"]], "Liquid water changing to solid is called freezing.", "OAK-CS-ICE"),
        CL("Joe says: A puddle dries because the water has been destroyed.", "Is Joe right?", "No. It evaporated into water vapour", [["Yes. Water is destroyed", "disappear-error"], ["Yes. It froze", "name-swap"]], "Evaporation is liquid to gas, water vapour.", "OAK-CS-GAS")
      ] } },
      quiz: [
        Q("What happens to the water when a puddle dries?", "It evaporates into water vapour", [["It is destroyed", "disappear-error"], ["It freezes", "name-swap"]], "Evaporation is liquid to gas.", "OAK-CS-GAS"),
        Q("Is freezing the same as melting?", "No. They are opposite changes", [["Yes. They are the same", "name-swap"], ["Yes. Both need heat", "heat-cool-swap"]], "Melting is solid to liquid. Freezing is liquid to solid.", "OAK-CS-UNIT"),
        Q("Which is true of water vapour?", "It is water in the gas state", [["It is a kind of ice", "state-swap"], ["It is smoke", "state-swap"]], "Water in the gas state is called water vapour.", "OAK-CS-WC"),
        Q("What happens when lava cools?", "It becomes solid rock", [["It melts", "name-swap"], ["It boils", "name-swap"]], "Liquid lava changing to solid rock is liquid to solid.", "OAK-CS-ICE"),
        Q("At what temperature does ice melt?", "0°C", [["100°C", "temp-swap"], ["25°C", "temp-swap"]], "Ice melts at 0°C.", "OAK-CS-ICE", true)
      ]
    },
    {
      n: 5, think: "explain", skill: "join-the-changes",
      lesson: [
        { say: "Put it together. Heat a solid and it melts. Heat the liquid and it can evaporate. Cool the gas and it condenses. Cool the liquid and it freezes.", svg: stateChangeSVG("all", "Heat right, cool left") },
        { say: "Water is liquid between zero and a hundred degrees. Ice melts at zero. Water boils at a hundred.", svg: thermoSVG(50, "Where each change happens", "Liquid water") },
        { say: "The material is still the same, only its state has changed.", svg: stateChangeSVG("all", "Same material, new state") }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Heat goes right. Cooling goes left.", cases: [
        { story: "An ice cube is heated, then the water is heated more.", slots: [
          SL("First the solid ice...", "melts into liquid water", [["freezes into gas", "name-swap"], ["condenses", "name-swap"]], "Heated solid to liquid."),
          SL("This happens at...", "0°C", [["100°C", "temp-swap"], ["50°C", "temp-swap"]], "The melting temperature of ice."),
          SL("At 100°C the liquid...", "boils and becomes a gas", [["freezes", "name-swap"], ["melts", "name-swap"]], "Liquid to gas."),
          SL("The gas is called...", "water vapour", [["ice", "state-swap"], ["lava", "state-swap"]], "Water in the gas state.")] },
        { story: "Steam from a kettle touches a cold window.", slots: [
          SL("The gas is...", "water vapour", [["ice", "state-swap"], ["rock", "state-swap"]], "Water in the gas state."),
          SL("It is cooled by the window, so it...", "condenses into liquid", [["evaporates", "name-swap"], ["melts", "name-swap"]], "Gas to liquid."),
          SL("This change is...", "condensation", [["evaporation", "name-swap"], ["freezing", "name-swap"]], "Gas to liquid."),
          SL("Cooling moves the material...", "from gas towards solid", [["from solid towards gas", "direction-swap"], ["nowhere", "direction-swap"]], "Cooling goes left.")] }
      ] } },
      quiz: [
        Q("What changes when ice melts?", "Its state, not the material", [["The material becomes a new one", "disappear-error"], ["Nothing at all", "disappear-error"]], "It is still water. It has changed state.", "OAK-CS-UNIT"),
        Q("Which direction does heating move a material?", "Solid to liquid to gas", [["Gas to liquid to solid", "direction-swap"], ["Solid to gas only", "direction-swap"]], "Heating melts and then evaporates.", "OAK-CS-UNIT"),
        Q("Which change turns steam on a cold window into water?", "Condensation", [["Evaporation", "name-swap"], ["Melting", "name-swap"]], "Gas to liquid is condensation.", "OAK-CS-WC"),
        Q("At what temperature does water boil?", "100°C", [["0°C", "temp-swap"], ["50°C", "temp-swap"]], "For water the liquid to gas temperature is 100°C.", "OAK-CS-KS4", true),
        Q("Which change needs cooling?", "Freezing", [["Melting", "heat-cool-swap"], ["Evaporation", "heat-cool-swap"]], "Liquid to solid is when a material is cooled.", "OAK-CS-COOL", true)
      ]
    }
  ]
});
