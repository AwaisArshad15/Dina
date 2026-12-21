// Science Year 4: evaporation, condensation and the water cycle. Status draft.

defTopic({
  id: "sci4-watercycle",
  group: "matter",
  subject: "science",
  year: 4,
  strand: "Materials",
  title: "The water cycle",
  status: "draft",
  sources: [
    { id: "OAK-WC", text: "Oak National Academy, Evaporation and condensation in the water cycle: water does not leave Earth's atmosphere and moves around in the water cycle; water vapour rises into the atmosphere, cools and condenses into clouds; water falls as precipitation (rain, snow, sleet); evaporation is liquid to gas and condensation is gas to liquid; precipitation is water in the solid or liquid state that falls to the surface (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/evaporation-and-condensation-in-the-water-cycle" },
    { id: "OAK-WC-VID", text: "Oak National Academy, lesson video transcript: one pupil says the water cycle occurs all year and in all weathers, and the lesson asks by what process water moves from the land to the atmosphere, answer evaporation (checked 21 Dec 2026).", url: "https://www.thenational.academy/pupils/lessons/evaporation-and-condensation-in-the-water-cycle/video" },
    { id: "MET-WC", text: "Met Office, Water cycle: the heat of the Sun turns sea water into vapour, called evaporation; water vapour high in the atmosphere forms into clouds through condensation; water returns to Earth as precipitation as rain, snow, sleet and hail (checked 21 Dec 2026).", url: "https://weather.metoffice.gov.uk/learn-about/met-office-for-schools/other-content/other-resources/water-cycle" },
    { id: "NG-WC", text: "National Geographic, The hydrologic cycle (4th grade): evaporation is driven by the sun; rain and snow are precipitation; precipitation moves water from the atmosphere to the Earth or ocean (checked 21 Dec 2026).", url: "https://www.nationalgeographic.org/article/hydrologic-cycle/4th-grade" },
    { id: "OAK-WC-FOUR", text: "Oak National Academy, The water cycle: the four processes are evaporation, condensation, precipitation and collection (checked 21 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-water-cycle" }
  ],
  levels: [
    {
      n: 1, think: "recognise", skill: "three-parts",
      lesson: [
        { say: "Water moves around our planet in a journey called the water cycle. It starts at the sea. The heat of the Sun turns sea water into water vapour. This is evaporation.", svg: waterCycleSVG("evap", "Evaporation"),
          predict: P("What turns sea water into water vapour?", ["The heat of the Sun", "The wind alone", "The moon"], 0, "The heat of the Sun turns sea water into vapour.") },
        { say: "High up, the water vapour rises and cools. It changes back into tiny droplets and forms clouds. This is condensation.", svg: waterCycleSVG("cond", "Condensation"),
          predict: P("What is gas turning back into liquid called?", ["Condensation", "Evaporation", "Melting"], 0, "Condensation is the change of state from a gas to a liquid.") },
        { say: "Water falls from the clouds as rain, snow, sleet or hail. This is precipitation.", svg: waterCycleSVG("prec", "Precipitation"),
          predict: P("What is rain and snow falling from clouds called?", ["Precipitation", "Evaporation", "Condensation"], 0, "Precipitation is water that falls from the atmosphere to the surface.") }
      ],
      do: { engine: "explain", cfg: { title: "Follow the water", hint: "Evaporation goes up. Condensation makes clouds. Precipitation falls.", cases: [
        { story: "Water leaves the sea and goes up.", slots: [
          SL("The Sun heats the sea water, so it...", "evaporates", [["condenses", "name-swap"], ["freezes", "name-swap"]], "Liquid to gas."),
          SL("The gas is called...", "water vapour", [["ice", "state-swap"], ["rain", "state-swap"]], "Water in the gas state."),
          SL("It rises and...", "cools", [["warms up more", "direction-swap"], ["disappears", "disappear-error"]], "High up it is colder."),
          SL("Then it condenses into...", "clouds", [["ice cubes", "state-swap"], ["rivers", "state-swap"]], "Tiny droplets.")] },
        { story: "Water returns from the sky.", slots: [
          SL("Water falls from clouds as...", "precipitation", [["evaporation", "name-swap"], ["condensation", "name-swap"]], "Rain, snow, sleet or hail."),
          SL("Two kinds of precipitation are...", "rain and snow", [["steam and fog", "state-swap"], ["wind and sun", "state-swap"]], "Water or ice falling."),
          SL("The water gathers in...", "rivers and seas", [["the air only", "disappear-error"], ["clouds only", "disappear-error"]], "It can run into the sea again."),
          SL("Then the cycle...", "starts again", [["stops for ever", "cycle-stop"], ["never started", "cycle-stop"]], "It is a cycle.")] }
      ] } },
      quiz: [
        Q("What is liquid water turning into a gas called?", "Evaporation", [["Condensation", "name-swap"], ["Precipitation", "name-swap"]], "Evaporation is liquid to gas.", "OAK-WC"),
        Q("What is the gas form of water called?", "Water vapour", [["Ice", "state-swap"], ["Rain", "state-swap"]], "Water in the gas state is water vapour.", "OAK-WC"),
        Q("What forms clouds?", "Condensation", [["Evaporation", "name-swap"], ["Melting", "name-swap"]], "Water vapour cools and condenses into clouds.", "MET-WC"),
        Q("What is rain or snow falling called?", "Precipitation", [["Evaporation", "name-swap"], ["Condensation", "name-swap"]], "Precipitation falls from the atmosphere.", "OAK-WC"),
        Q("What drives evaporation in the water cycle?", "The heat of the Sun", [["The moon", "cause-swap"], ["The cold", "cause-swap"]], "The Sun heats the water.", "NG-WC")
      ]
    },
    {
      n: 2, think: "apply", skill: "which-part",
      lesson: [
        { say: "Which part is it? Look at what is happening to the water. Is it going up as a gas, forming a cloud, or falling?", svg: waterCycleSVG("all", "Which part?") },
        { say: "Wet washing dries on a line. The water goes into the air as water vapour. That is evaporation.", svg: waterCycleSVG("evap", "Washing dries"),
          predict: P("What happens to the water in wet washing?", ["It evaporates", "It condenses", "It becomes precipitation"], 0, "Liquid water changes into water vapour. That is evaporation.") },
        { say: "Steam from a kettle hits a cold window and turns back into drops. That is condensation, just like the clouds.", svg: waterCycleSVG("cond", "Drops on a window"),
          predict: P("What is steam turning into drops on a cold window?", ["Condensation", "Evaporation", "Freezing"], 0, "Gas to liquid is condensation.") }
      ],
      do: { engine: "sort", cfg: { title: "Which part of the cycle?", prompt: "Tap an event. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an event first.", hint: "Up as a gas is evaporation. Gas to drops is condensation. Falling is precipitation.",
        bins: [{ id: "evap", label: "Evaporation" }, { id: "cond", label: "Condensation" }, { id: "prec", label: "Precipitation" }],
        items: [{ id: "sea", label: "Sun heats the sea", icon: "waves", bin: "evap" }, { id: "wash", label: "Washing dries", icon: "juice", bin: "evap" }, { id: "cloud", label: "Clouds form", icon: "balloon", bin: "cond" }, { id: "win", label: "Drops on a cold window", icon: "water", bin: "cond" }, { id: "rain", label: "Rain falls", icon: "water", bin: "prec" }, { id: "snow", label: "Snow falls", icon: "ice", bin: "prec" }] } },
      quiz: [
        Q("Washing dries on a line. Which process is this?", "Evaporation", [["Condensation", "name-swap"], ["Precipitation", "name-swap"]], "Liquid water becomes water vapour.", "OAK-WC"),
        Q("Steam turns to drops on a cold window. Which process is this?", "Condensation", [["Evaporation", "name-swap"], ["Melting", "name-swap"]], "Gas to liquid is condensation.", "OAK-WC"),
        Q("Snow falls on a hill. Which process is this?", "Precipitation", [["Condensation", "name-swap"], ["Evaporation", "name-swap"]], "Rain, snow, sleet and hail are precipitation.", "MET-WC"),
        Q("Which process makes clouds?", "Condensation", [["Evaporation", "name-swap"], ["Precipitation", "name-swap"]], "Vapour forms clouds through condensation.", "MET-WC"),
        Q("What is liquid water changing to a gas called?", "Evaporation", [["Condensation", "name-swap"], ["Melting", "name-swap"]], "Evaporation is liquid to gas.", "OAK-WC", true)
      ]
    },
    {
      n: 3, think: "predict", skill: "what-comes-next",
      lesson: [
        { say: "The water cycle has an order. Evaporation, then condensation, then precipitation, then collection in rivers, lakes and seas.", svg: chainSVG(["Evaporation", "Condensation", "Precipitation", "Collection"]) },
        { say: "After the Sun heats the sea, what comes next? The vapour rises and cools.", svg: waterCycleSVG("evap", "What comes next?"),
          predict: P("What happens after evaporation?", ["Condensation, as clouds form", "Precipitation straight away", "Nothing"], 0, "Water vapour rises, cools and condenses into clouds.") },
        { say: "The clouds fill up with more and more droplets. What happens when they get heavy?", svg: waterCycleSVG("cond", "Clouds fill up"),
          predict: P("What happens when droplets get heavy?", ["They fall as precipitation", "They evaporate", "They freeze the sea"], 0, "Water droplets get heavier and fall back to Earth.") }
      ],
      do: { engine: "predict", cfg: { title: "What comes next?", beats: [
        { say: "The Sun heats a lake.", svg: waterCycleSVG("evap", "A warm lake"), reveal: waterCycleSVG("evap", "It evaporates"), predict: P("What happens to some lake water?", ["It evaporates", "It condenses", "It falls as snow"], 0, "The Sun's heat turns liquid water into water vapour.") },
        { say: "Water vapour rises high into the cold air.", svg: waterCycleSVG("cond", "Cold air"), reveal: waterCycleSVG("cond", "It condenses"), predict: P("What happens to the vapour?", ["It cools and forms clouds", "It melts", "It becomes the sea"], 0, "Water vapour cools and condenses into clouds.") },
        { say: "The clouds are full of droplets.", svg: waterCycleSVG("prec", "Heavy clouds"), reveal: waterCycleSVG("prec", "Precipitation"), predict: P("What happens next?", ["Rain or snow falls", "The clouds stop", "The sea dries up"], 0, "Water falls as precipitation.") }
      ] } },
      quiz: [
        Q("What comes straight after evaporation?", "Condensation", [["Precipitation", "order-swap"], ["Collection", "order-swap"]], "Vapour rises and condenses into clouds.", "OAK-WC-FOUR"),
        Q("What comes after condensation?", "Precipitation", [["Evaporation", "order-swap"], ["Collection", "order-swap"]], "Droplets grow heavy and fall.", "OAK-WC-FOUR"),
        Q("What happens after precipitation?", "Water collects in rivers, lakes and seas", [["Water disappears for ever", "disappear-error"], ["Water goes to space", "disappear-error"]], "Precipitation is stored in lakes, oceans and rivers.", "OAK-WC-FOUR"),
        Q("What are the four processes of the water cycle?", "Evaporation, condensation, precipitation and collection", [["Melting, freezing, boiling and cooling", "name-swap"], ["Rain, wind, sun and snow", "name-swap"]], "These are the four main processes.", "OAK-WC-FOUR"),
        Q("Which process makes clouds?", "Condensation", [["Evaporation", "name-swap"], ["Precipitation", "name-swap"]], "Vapour forms clouds through condensation.", "MET-WC", true)
      ]
    },
    {
      n: 4, think: "diagnose", skill: "fix-the-claim",
      lesson: [
        { say: "Someone says the water cycle only happens on hot sunny days. A pupil in the lesson says it occurs all year, in all weathers.", svg: waterCycleSVG("all", "All year"),
          predict: P("When does the water cycle happen?", ["All year and in all weathers", "Only on sunny days", "Only in summer"], 0, "A pupil in the lesson says it occurs all year and in all weathers.") },
        { say: "Someone says water leaves Earth when it evaporates. But water does not leave the atmosphere. It moves around in the water cycle.", svg: waterCycleSVG("evap", "Water moves round"),
          predict: P("Does water leave Earth's atmosphere?", ["No. It moves around in the cycle", "Yes. It is lost for ever", "Yes. It goes to space"], 0, "Water doesn't leave Earth's atmosphere. It moves around in the water cycle.") },
        { say: "So when you hear a claim about the water cycle, ask two things. Does the water really disappear? Does it really need a sunny day?", svg: waterCycleSVG("all", "Ask two questions") }
      ],
      do: { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Mia says: Evaporation only happens in the sun.", "Is Mia right?", "No. The water cycle occurs all year, in all weathers", [["Yes. Never on cold days", "cycle-stop"], ["Yes. Only on hot days", "cycle-stop"]], "The lesson says the water cycle occurs all year and in all weathers.", "OAK-WC-VID"),
        CL("Sam says: Water that evaporates is lost from the Earth.", "Is Sam right?", "No. It moves around in the water cycle", [["Yes. It is gone", "disappear-error"], ["Yes. It leaves for space", "disappear-error"]], "Water does not leave Earth's atmosphere.", "OAK-WC"),
        CL("Lena says: Clouds are made when water vapour cools and condenses.", "Is Lena right?", "Yes. Gas turns into tiny droplets", [["No. Clouds are made by evaporation", "name-swap"], ["No. Clouds are made by melting", "name-swap"]], "Water vapour rises, cools and condenses into clouds.", "OAK-WC")
      ] } },
      quiz: [
        Q("When does the water cycle happen?", "All year and in all weathers", [["Only on sunny days", "cycle-stop"], ["Only in summer", "cycle-stop"]], "It occurs all year and in all weathers.", "OAK-WC-VID"),
        Q("Does water leave the Earth when it evaporates?", "No. It moves around in the water cycle", [["Yes. It is lost for ever", "disappear-error"], ["Yes. It is destroyed", "disappear-error"]], "Water doesn't leave Earth's atmosphere.", "OAK-WC"),
        Q("What turns water vapour into clouds?", "Cooling and condensation", [["Heating and melting", "heat-cool-swap"], ["Freezing and boiling", "heat-cool-swap"]], "Vapour cools and condenses into clouds.", "OAK-WC"),
        Q("Which of these is precipitation?", "Rain, snow, sleet or hail", [["Steam", "state-swap"], ["Fog", "state-swap"]], "Rain, snow, sleet and hail are precipitation.", "MET-WC"),
        Q("What drives evaporation in the water cycle?", "The heat of the Sun", [["The moon", "cause-swap"], ["The cold", "cause-swap"]], "The Sun heats the water.", "NG-WC", true)
      ]
    },
    {
      n: 5, think: "explain", skill: "join-the-cycle",
      lesson: [
        { say: "Join it all up. The Sun heats the sea. Water evaporates into vapour. Vapour rises, cools and condenses into clouds.", svg: waterCycleSVG("all", "A whole cycle") },
        { say: "Clouds release precipitation as rain, snow, sleet or hail. The water collects in rivers, lakes and seas, and the cycle starts again.", svg: chainSVG(["Evaporation", "Condensation", "Precipitation", "Collection"]) },
        { say: "The same ideas as changing state: liquid to gas is evaporation, gas to liquid is condensation.", svg: stateChangeSVG("all", "Same changes, in the sky") }
      ],
      do: { engine: "explain", cfg: { title: "Join it up", hint: "Think about the changes of state.", cases: [
        { story: "How does sea water become rain?", slots: [
          SL("The Sun heats sea water, so it...", "evaporates into water vapour", [["condenses into ice", "name-swap"], ["freezes", "name-swap"]], "Liquid to gas."),
          SL("The vapour rises and...", "cools and condenses", [["warms and melts", "heat-cool-swap"], ["freezes the sea", "heat-cool-swap"]], "Gas to liquid."),
          SL("Droplets form...", "clouds", [["the sea", "state-swap"], ["rivers", "state-swap"]], "Tiny droplets together."),
          SL("When they are heavy, they fall as...", "precipitation", [["evaporation", "name-swap"], ["condensation", "name-swap"]], "Rain or snow.")] },
        { story: "Where does the water go next?", slots: [
          SL("Precipitation lands in...", "rivers, lakes and seas", [["space", "disappear-error"], ["nowhere", "disappear-error"]], "It collects."),
          SL("The water is...", "still on Earth", [["lost for ever", "disappear-error"], ["destroyed", "disappear-error"]], "It stays in the cycle."),
          SL("The Sun can then...", "evaporate it again", [["delete it", "disappear-error"], ["freeze it", "name-swap"]], "The cycle repeats."),
          SL("So the journey is called a...", "cycle", [["line", "cycle-stop"], ["stop", "cycle-stop"]], "It goes round and round.")] }
      ] } },
      quiz: [
        Q("Which change of state is evaporation?", "Liquid to gas", [["Gas to liquid", "name-swap"], ["Solid to liquid", "name-swap"]], "Evaporation is liquid to gas.", "OAK-WC"),
        Q("Which change of state is condensation?", "Gas to liquid", [["Liquid to gas", "name-swap"], ["Liquid to solid", "name-swap"]], "Condensation is gas to liquid.", "OAK-WC"),
        Q("Why is it called a cycle?", "The water moves round and the journey starts again", [["It happens once and stops", "cycle-stop"], ["It only goes up", "cycle-stop"]], "Water moves round in the water cycle.", "OAK-WC"),
        Q("What comes straight after condensation?", "Precipitation", [["Evaporation", "order-swap"], ["Collection", "order-swap"]], "Droplets fall as precipitation.", "OAK-WC-FOUR", true),
        Q("What is liquid water becoming a gas called?", "Evaporation", [["Condensation", "name-swap"], ["Melting", "name-swap"]], "Evaporation is liquid to gas.", "OAK-WC", true)
      ]
    }
  ]
});
