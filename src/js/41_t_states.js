defTopic({
  id: "sci4-states",
  group: "matter",
  subject: "science",
  year: 4,
  strand: "Materials",
  title: "Solids, liquids and gases",
  status: "draft",
  sources: [
    { id: "NC-Y4-SCI", text: "National Curriculum in England, science programmes of study, Year 4: states of matter (compare and group materials as solids, liquids or gases).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study" },
    { id: "OAK-Y4-STATES", text: "Oak National Academy, Year 4 unit 'Introduction to states of matter and changing states': gases can be squashed, solids and liquids cannot; sand and sugar can seem to have properties of both solids and liquids (checked 20 Dec 2026).", url: "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/introduction-to-states-of-matter-and-changing-states/lessons/comparing-and-grouping-solids-liquids-and-gases" },
    { id: "TWINKL-STATES", text: "Twinkl teaching wiki, Solids, Liquids and Gases: each grain of sand is a tiny solid (checked 20 Dec 2026). Secondary source.", url: "https://www.twinkl.com/teaching-wiki/solids-liquids-and-gases" },
    { id: "GEN-PRIMARY", text: "Worked examples that apply the sourced definitions to everyday materials (sponge, rubber band, honey, salt, flour, powders). Each follows from the keep-shape, pour-and-settle-flat and fill-the-space tests. Not individually sourced. Needs a second reviewer before release.", unverified: true }
  ],
  levels: [
    {
      n: 1,
      think: "recognise",
      skill: "name-the-state",
      lesson: [
        { say: "Everything you can touch is a solid, a liquid, or a gas. Let's start with solids. A solid keeps its own shape. This rock looks the same in a tall jar and in a wide dish.", svg: jarsSVG("rock") },
        { say: "A liquid is different. Water pours. It takes the shape of whatever holds it. Tall in the jar, flat and wide in the dish.", svg: jarsSVG("water") },
        {
          say: "A gas spreads out. The tiny blue dots are the gas. They fly around and fill the whole space, a small jar or a big one.",
          draw: function (el) {
            return bounceSim(el, [
              { x: 20, y: 50, w: 110, h: 130, n: 10, color: "#2f5fd0" },
              { x: 170, y: 20, w: 210, h: 160, n: 18, color: "#2f5fd0" }
            ], 400, 200);
          }
        },
        {
          say: "Let's test what you have learned. A gas is let out into a big empty box.",
          svg: '<svg viewBox="0 0 400 200" role="img" aria-label="An empty box with a gas tank beside it"><rect x="170" y="20" width="210" height="160" rx="6" fill="#eaf4f8" stroke="#1d2b3a" stroke-width="2.5"/><rect x="30" y="80" width="70" height="90" rx="12" fill="#f0b429" stroke="#1d2b3a" stroke-width="2.5"/><rect x="55" y="62" width="20" height="18" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2"/><path d="M75 70H165" stroke="#1d2b3a" stroke-width="3" stroke-dasharray="6 6" fill="none"/></svg>',
          predict: {
            q: "What does the gas do?",
            options: ["It stays in a lump in one corner", "It spreads out to fill the whole box", "It sinks into a flat layer at the bottom"],
            correct: 1,
            why: "A gas spreads out to fill whatever space it is in."
          }
        },
        {
          say: "So remember. A solid keeps its shape. A liquid takes the shape of its container. A gas fills its container.",
          svg: '<svg viewBox="0 0 400 200" role="img" aria-label="Three panels: solid keeps its shape, liquid takes the shape of its container, gas fills its container">' +
            '<rect x="10" y="30" width="120" height="140" rx="8" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2"/><rect x="140" y="30" width="120" height="140" rx="8" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2"/><rect x="270" y="30" width="120" height="140" rx="8" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2"/>' +
            '<text class="svgt" x="70" y="62" text-anchor="middle">Solid</text><text class="svgt" x="200" y="62" text-anchor="middle">Liquid</text><text class="svgt" x="330" y="62" text-anchor="middle">Gas</text>' +
            '<polygon points="40,150 48,112 78,104 100,118 104,146 70,154" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2"/>' +
            '<path d="M160 120H240V150Q240 158 232 158H168Q160 158 160 150Z" fill="#5fb3e6" stroke="#1d2b3a" stroke-width="2"/>' +
            '<circle cx="292" cy="96" r="6" fill="#2f5fd0"/><circle cx="340" cy="112" r="6" fill="#2f5fd0"/><circle cx="310" cy="140" r="6" fill="#2f5fd0"/><circle cx="364" cy="150" r="6" fill="#2f5fd0"/><circle cx="294" cy="154" r="6" fill="#2f5fd0"/><circle cx="360" cy="86" r="6" fill="#2f5fd0"/></svg>'
        }
      ],
      do: {
        engine: "sort",
        cfg: {
          title: "Sort them",
          prompt: "Tap an item. Then tap where it belongs.",
          afterPick: "Now tap the box where it belongs.",
          afterPick0: "Tap an item first.",
          hint: "Think about it. Does it keep its shape, pour, or spread out?",
          bins: [{ id: "solid", label: "Solid" }, { id: "liquid", label: "Liquid" }, { id: "gas", label: "Gas" }],
          items: [
            { id: "rock", label: "Rock", icon: "rock", bin: "solid" },
            { id: "ice", label: "Ice cube", icon: "ice", bin: "solid" },
            { id: "water", label: "Water", icon: "water", bin: "liquid" },
            { id: "milk", label: "Milk", icon: "milk", bin: "liquid" },
            { id: "air", label: "Air in a balloon", icon: "balloon", bin: "gas" },
            { id: "helium", label: "Helium in a balloon", icon: "helium", bin: "gas" }
          ]
        }
      },
      quiz: [
        { q: "Which of these keeps its own shape without a container?", a: "A wooden block", w: [{ t: "Water", tag: "liquid-keeps-shape" }, { t: "Orange juice", tag: "liquid-keeps-shape" }, { t: "Air", tag: "gas-keeps-shape" }], why: "A solid keeps its shape. Liquids and gases take the shape of what holds them.", src: "NC-Y4-SCI" },
        { q: "You pour juice from a tall glass into a wide bowl. What happens to the juice?", a: "It takes the shape of the bowl", w: [{ t: "It stays tall like the glass", tag: "liquid-keeps-shape" }, { t: "It turns into a solid", tag: "state-change-confusion" }, { t: "It turns into a gas", tag: "state-change-confusion" }], why: "A liquid takes the shape of its container.", src: "NC-Y4-SCI" },
        { q: "Which one spreads out to fill a whole room?", a: "A gas", w: [{ t: "A solid", tag: "solid-spreads" }, { t: "A liquid", tag: "liquid-fills" }], why: "A gas spreads out until it fills the space it is in.", src: "NC-Y4-SCI" },
        { q: "A party balloon is full of helium. What state is helium?", a: "A gas", w: [{ t: "A solid", tag: "name-state" }, { t: "A liquid", tag: "name-state" }], why: "Helium is a gas. It fills the whole balloon.", src: "NC-Y4-SCI" }
      ]
    },

    {
      n: 2,
      think: "apply",
      skill: "use-the-three-tests",
      lesson: [
        { say: "Scientists do not guess. They test. Three simple tests help us decide: the shape test, the pour test, and the open the lid test.", svg: testsSVG() },
        { say: "The shape test. Move it to a different container. If it keeps its own shape, it is a solid.", svg: jarsSVG("rock") },
        { say: "The pour test. Tip it. If it pours and settles flat in the new container, it is a liquid.", svg: jarsSVG("water") },
        {
          say: "The open the lid test. Think about a jar of gas.",
          svg: '<svg viewBox="0 0 400 200" role="img" aria-label="A closed jar full of gas"><rect x="150" y="50" width="100" height="130" rx="6" fill="#eaf4f8" stroke="#1d2b3a" stroke-width="2.5"/><rect x="146" y="38" width="108" height="12" rx="3" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2"/><circle cx="180" cy="90" r="6" fill="#2f5fd0"/><circle cx="215" cy="120" r="6" fill="#2f5fd0"/><circle cx="190" cy="150" r="6" fill="#2f5fd0"/><circle cx="225" cy="80" r="6" fill="#2f5fd0"/></svg>',
          reveal: lidSVG(),
          predict: {
            q: "The lid comes off. What happens to the gas?",
            options: ["It stays in the jar", "It spreads out into the room", "It turns into a liquid"],
            correct: 1,
            why: "A gas spreads out, so it escapes from an open jar into the room."
          }
        },
        { say: "So you can use evidence. Keeps its shape means solid. Pours and takes the container's shape means liquid. Spreads out into the room means gas.", svg: partsSVG() }
      ],
      do: {
        engine: "lab",
        cfg: {
          title: "Science lab",
          prompt: "Tap a material. Run at least two tests. Then decide what it is.",
          afterPick: "Run the tests, then decide.",
          hint: "Look at your test results again. What did the material do?",
          minTests: 2,
          tests: [{ id: "shape", label: "Shape test" }, { id: "pour", label: "Pour test" }, { id: "open", label: "Open the lid" }],
          bins: [{ id: "solid", label: "Solid" }, { id: "liquid", label: "Liquid" }, { id: "gas", label: "Gas" }],
          materials: [
            { id: "block", label: "Wooden block", icon: "block", bin: "solid", results: { shape: "It keeps its own shape in the new container.", pour: "It does not pour.", open: "It stays where it is." } },
            { id: "juice", label: "Orange juice", icon: "juice", bin: "liquid", results: { shape: "It takes the shape of the new container.", pour: "It pours and settles flat.", open: "It stays in the jar. It does not spread into the room." } },
            { id: "air", label: "Air in a bag", icon: "balloon", bin: "gas", results: { shape: "It fills the whole new container.", pour: "It does not settle at the bottom.", open: "It spreads out into the room." } },
            { id: "ruler", label: "Plastic ruler", icon: "ruler", bin: "solid", results: { shape: "It keeps its own shape in the new container.", pour: "It does not pour.", open: "It stays where it is." } },
            { id: "oil", label: "Cooking oil", icon: "oil", bin: "liquid", results: { shape: "It takes the shape of the new container.", pour: "It pours and settles flat.", open: "It stays in the jar. It does not spread into the room." } },
            { id: "helium", label: "Helium", icon: "helium", bin: "gas", results: { shape: "It fills the whole new container.", pour: "It does not settle at the bottom.", open: "It spreads out into the room." } }
          ]
        }
      },
      quiz: [
        { q: "A material keeps its own shape and does not pour. What is it?", a: "A solid", w: [{ t: "A liquid", tag: "name-state" }, { t: "A gas", tag: "name-state" }], why: "Keeping its own shape and not pouring means a solid.", src: "NC-Y4-SCI" },
        { q: "Ben tips a jar. The material pours out and settles flat in a bowl. It stays in the bowl when the lid comes off. What is it?", a: "A liquid", w: [{ t: "A solid", tag: "name-state" }, { t: "A gas", tag: "liquid-fills" }], why: "It pours, settles flat and stays put, so it is a liquid.", src: "NC-Y4-SCI" },
        { q: "Mia takes the lid off a jar. The material spreads out into the room. What is it?", a: "A gas", w: [{ t: "A liquid", tag: "liquid-fills" }, { t: "A solid", tag: "solid-spreads" }], why: "Spreading out into the room means a gas.", src: "NC-Y4-SCI" },
        { q: "Which test would best show that a material is a gas?", a: "Take the lid off and see if it spreads into the room", w: [{ t: "Put it in a different container and see if it keeps its shape", tag: "wrong-test" }, { t: "Tip it and see if it pours as a stream", tag: "wrong-test" }], why: "Only a gas spreads out into the whole room when the lid comes off.", src: "NC-Y4-SCI" },
        { q: "Water is poured from a jug into a bowl. What happens to its shape?", a: "It takes the shape of the bowl", w: [{ t: "It keeps the shape of the jug", tag: "liquid-keeps-shape" }, { t: "It becomes a block", tag: "state-change-confusion" }], why: "A liquid takes the shape of its container.", src: "NC-Y4-SCI", spiral: true }
      ]
    },

    {
      n: 3,
      think: "predict",
      skill: "predict-what-happens",
      lesson: [
        { say: "Now let's predict. If you know how a state behaves, you can say what will happen before you try it. A liquid always settles flat and takes the shape of its container.", svg: jarsSVG("water") },
        { say: "Think about the same amount of water in two containers. One is tall and thin. The other is wide.", svg: bowlsSVG(), reveal: bowlsAfterSVG(), predict: { q: "The water is poured from the thin glass into the wide bowl. What will the water level be?", options: ["Lower in the wide bowl", "Higher in the wide bowl", "The same height"], correct: 0, why: "The same water spreads over a wider bottom, so it is shallower." } },
        { say: "Now a sealed syringe full of air. The end is blocked. You push the plunger in.", svg: syringeSVG("air", "before"), reveal: syringeSVG("air", "after"), predict: { q: "What happens to the air when you push?", options: ["The plunger will not move", "The plunger moves in a long way because air squashes", "The air turns into water"], correct: 1, why: "Air is a gas. A gas can be squashed into a smaller space." } },
        { say: "A prediction is a careful guess based on what you know. Then you test it. Let's try three more.", svg: partsSVG() }
      ],
      do: {
        engine: "predict",
        cfg: {
          title: "Predict then see",
          beats: [
            {
              say: "A sealed syringe full of water. The end is blocked. You push the plunger in.",
              svg: syringeSVG("water", "before"),
              reveal: syringeSVG("water", "after"),
              predict: { q: "What will happen?", options: ["It squashes as far as air did", "The plunger barely moves", "The water turns into air"], correct: 1, why: "Water, a liquid, cannot be squashed much. Air, a gas, can." }
            },
            {
              say: "A jug of juice is poured into a wide dish.",
              svg: bowlsSVG(),
              reveal: bowlsAfterSVG(),
              predict: { q: "What will the juice do?", options: ["Stay in a tall tower", "Spread out flat in the dish", "Spread through the whole room"], correct: 1, why: "A liquid takes the shape of its container and settles flat." }
            },
            {
              say: "A tiny amount of perfume gas is let out in the corner of a room.",
              svg: lidSVG().replace(/<circle[^>]*\/>/g, ""),
              reveal: lidSVG(),
              predict: { q: "Where will you smell it after a while?", options: ["Only in the corner", "All over the room", "Only on the floor"], correct: 1, why: "A gas spreads out until it fills the whole space." }
            }
          ]
        }
      },
      quiz: [
        { q: "Orange juice is poured from a tall glass into a wide dish. What will the juice look like?", a: "Wider and shallower", w: [{ t: "Just as tall as before", tag: "liquid-keeps-shape" }, { t: "Taller than before", tag: "level-confusion" }], why: "The same juice spreads over a wider bottom, so it is shallower.", src: "NC-Y4-SCI" },
        { q: "You push the handle of a bike pump with the end blocked. What will you feel?", a: "The air squashes into a smaller space", w: [{ t: "Nothing. Air cannot be squashed", tag: "gas-like-solid" }, { t: "The air turns into a liquid", tag: "state-change-confusion" }], why: "Air is a gas, so it can be squashed.", src: "OAK-Y4-STATES" },
        { q: "A wooden toy is moved from a box into a bowl. What will happen to its shape?", a: "It stays the same", w: [{ t: "It spreads to fit the bowl", tag: "solid-spreads" }, { t: "It fills the whole bowl like a gas", tag: "solid-spreads" }], why: "A solid keeps its shape.", src: "NC-Y4-SCI" },
        { q: "A little perfume gas is let out in the corner of a room. Where will it spread?", a: "All over the room", w: [{ t: "Only in the corner", tag: "gas-stays-put" }, { t: "Only on the floor", tag: "gas-sinks" }], why: "A gas spreads out to fill the space.", src: "NC-Y4-SCI" },
        { q: "Which test would show that a material is a liquid?", a: "Tip it and see if it pours and settles flat", w: [{ t: "Take the lid off and see if it spreads into the room", tag: "wrong-test" }, { t: "Put it in a jar and see if it keeps its shape", tag: "wrong-test" }], why: "A liquid pours and settles flat.", src: "NC-Y4-SCI", spiral: true }
      ]
    },

    {
      n: 4,
      think: "diagnose",
      skill: "spot-the-mistake",
      lesson: [
        { say: "Scientists check claims with evidence. Sometimes a claim sounds right but is wrong. Sam says sand is a liquid, because it pours. Let's check.", svg: sandSVG("pile") },
        { say: "Look closely. Water spreads out flat. Sand pours, but it makes a heap and stays in a heap. Each grain of sand is a tiny solid.", svg: sandSVG("compare") },
        {
          say: "Let's test the idea. If sand really were a liquid, what would it do on a table?",
          svg: '<svg viewBox="0 0 400 200" role="img" aria-label="A table with nothing on it yet"><rect x="10" y="165" width="380" height="14" fill="#c9a46b" stroke="#1d2b3a" stroke-width="2"/><path d="M200 20V150" stroke="#e2c27d" stroke-width="5" stroke-dasharray="3 5" fill="none"/></svg>',
          reveal: sandSVG("pile"),
          predict: { q: "If sand were a liquid, what would it do?", options: ["Settle flat like water", "Stay in a tall heap", "Float up into the air"], correct: 0, why: "A liquid settles flat. Real sand makes a heap, so it is not a liquid." }
        },
        { say: "Be careful with other things too. A sponge squashes, but it springs back to its own shape. So a sponge is a solid. Changing shape a little does not make something a liquid.", svg: partsSVG() }
      ],
      do: {
        engine: "claim",
        cfg: {
          title: "Check the claim",
          questions: [
            { story: "Sam says: Sand is a liquid, because it pours.", q: "Is Sam right?", a: "No. Sand is a solid made of tiny grains", w: [{ t: "Yes. Anything that pours is a liquid", tag: "pours-means-liquid" }, { t: "Yes. Sand fills the room like a gas", tag: "name-state" }], why: "Sand pours but makes a heap, and each grain is a solid.", src: "OAK-Y4-STATES" },
            { story: "Priya says: A sponge is not a solid, because it squashes.", q: "Is Priya right?", a: "No. It springs back to its shape, so it is a solid", w: [{ t: "Yes. Solids can never change shape at all", tag: "solid-never-changes" }, { t: "Yes. It is a liquid because it soaks up water", tag: "absorb-means-liquid" }], why: "A sponge changes shape when squeezed but returns to its shape. It is a solid.", src: "GEN-PRIMARY" },
            { story: "Leo says: Air is not a gas, because I cannot see it.", q: "Is Leo right?", a: "No. Many gases cannot be seen", w: [{ t: "Yes. If you cannot see it, it is not there", tag: "invisible-not-real" }, { t: "Yes. Air is a liquid", tag: "name-state" }], why: "You can feel air move when you wave your hand. Many gases are invisible.", src: "NC-Y4-SCI" }
          ]
        }
      },
      quiz: [
        { q: "Salt pours from a shaker. Is salt a liquid?", a: "No. Each grain is a solid and salt makes a heap", w: [{ t: "Yes. It pours, so it is a liquid", tag: "pours-means-liquid" }, { t: "Yes. It spreads out to fill the room", tag: "name-state" }], why: "Pouring is not enough. A liquid settles flat. Salt heaps up.", src: "GEN-PRIMARY" },
        { q: "A rubber band is stretched and springs back. What is it?", a: "A solid that keeps its shape", w: [{ t: "A liquid because it changed shape", tag: "solid-never-changes" }, { t: "A gas because it stretched out", tag: "solid-never-changes" }], why: "A rubber band changes shape but springs back. It is a solid.", src: "GEN-PRIMARY" },
        { q: "Mia says: Honey is a solid, because it pours very slowly. Is she right?", a: "No. It is a liquid. It settles flat in its jar", w: [{ t: "Yes. Anything slow is a solid", tag: "slow-means-solid" }, { t: "Yes. It is a gas because it is sticky", tag: "name-state" }], why: "Honey pours slowly but it takes the shape of the jar and settles flat.", src: "GEN-PRIMARY" },
        { q: "Which is the best evidence that air is a gas?", a: "It spreads out to fill a balloon", w: [{ t: "It is all around us", tag: "weak-evidence" }, { t: "We cannot see it", tag: "weak-evidence" }], why: "Spreading out to fill its container is how a gas behaves.", src: "NC-Y4-SCI" },
        { q: "A tall thin glass of water is poured into a wide dish. What happens to the water level?", a: "It is lower", w: [{ t: "It is higher", tag: "level-confusion" }, { t: "It is exactly the same", tag: "level-confusion" }], why: "The same water spreads over a wider bottom.", src: "NC-Y4-SCI", spiral: true }
      ]
    },

    {
      n: 5,
      think: "explain",
      skill: "explain-with-evidence",
      lesson: [
        { say: "Now you are the scientist. You will plan a test for a mystery material, and then explain what you found.", svg: mysterySVG() },
        { say: "A good explanation has three parts. What I tested. What I saw. And so, what it is.", svg: partsSVG() },
        {
          say: "Let's practise choosing a good test. A mystery material is in a sealed jar.",
          svg: mysterySVG(),
          predict: { q: "Which test would help most to find out if it is a gas?", options: ["Weigh the jar", "Take the lid off and see if it spreads into the room", "Look at the colour of the jar"], correct: 1, why: "Spreading into the room is the sign of a gas. Weight and colour do not tell you the state." }
        },
        { say: "A weak explanation just repeats the answer. A strong explanation uses evidence from the test.", svg: partsSVG() }
      ],
      do: {
        engine: "explain",
        cfg: {
          title: "Explain it",
          hint: "Think about which test and which result would really show the state.",
          cases: [
            {
              story: "Mystery material 1: a jar of honey.",
              slots: [
                { lead: "I tested it by...", a: "tipping the jar", w: [{ t: "weighing the jar", tag: "irrelevant-test" }, { t: "looking at its colour", tag: "irrelevant-test" }] },
                { lead: "I saw that it...", a: "poured slowly and settled flat", w: [{ t: "kept the shape of the jar", tag: "misread-result" }, { t: "spread out into the room", tag: "misread-result" }] },
                { lead: "So it is...", a: "a liquid", w: [{ t: "a solid", tag: "name-state" }, { t: "a gas", tag: "name-state" }] }
              ]
            },
            {
              story: "Mystery material 2: a bag of sand.",
              slots: [
                { lead: "I tested it by...", a: "pouring it onto a table", w: [{ t: "smelling the bag", tag: "irrelevant-test" }, { t: "counting the grains", tag: "irrelevant-test" }] },
                { lead: "I saw that it...", a: "poured but stayed in a heap", w: [{ t: "settled flat like water", tag: "misread-result" }, { t: "floated up into the air", tag: "misread-result" }] },
                { lead: "So it is...", a: "a solid made of tiny grains", w: [{ t: "a liquid because it pours", tag: "pours-means-liquid" }, { t: "a gas because it is light", tag: "name-state" }] }
              ]
            }
          ]
        }
      },
      quiz: [
        { q: "You must decide if a mystery powder is a solid or a liquid. Which plan is best?", a: "Pour it onto a table and look at the shape it makes", w: [{ t: "Weigh it", tag: "irrelevant-test" }, { t: "Look at its colour", tag: "irrelevant-test" }], why: "A heap suggests a solid. A flat spread suggests a liquid.", src: "GEN-PRIMARY" },
        { q: "Which sentence is the best explanation?", a: "The gas spread out to fill the whole jar, so it has no shape of its own", w: [{ t: "The gas is a gas because it is a gas", tag: "circular-explanation" }, { t: "The gas is invisible, so it is not a solid", tag: "weak-evidence" }], why: "A strong explanation uses what you saw as evidence.", src: "NC-Y4-SCI" },
        { q: "Dev tests a material. It pours, it takes the shape of the jar, and it stays in the open jar. What is his best conclusion?", a: "It is a liquid", w: [{ t: "It is a solid", tag: "name-state" }, { t: "It is a gas", tag: "name-state" }], why: "Pouring, taking the container's shape and staying put is a liquid.", src: "NC-Y4-SCI" },
        { q: "Zara says: I put a material in a bigger box and it filled the box. What is it most likely?", a: "A gas", w: [{ t: "A solid", tag: "solid-spreads" }, { t: "A liquid", tag: "liquid-fills" }], why: "Only a gas spreads out to fill a bigger box.", src: "NC-Y4-SCI" },
        { q: "Aisha says: Flour is a liquid, because it pours. Is she right?", a: "No. Flour is made of tiny solid grains", w: [{ t: "Yes. Anything that pours is a liquid", tag: "pours-means-liquid" }, { t: "Yes. Flour spreads out like a gas", tag: "name-state" }], why: "Flour pours but makes a heap. Each grain is a solid.", src: "GEN-PRIMARY", spiral: true }
      ]
    }
  ]
});
