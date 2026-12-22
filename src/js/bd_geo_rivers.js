// Geography G3: Rivers and mountains. 12 levels. Prefix gv.

function gvRiverSVG(cap, n) {
  let s = tpBg(cap, "#e4eef4", "#eef3ec");
  s += '<g data-seq="0/3" data-rise="6" data-ms="560">' +
    '<rect x="270" y="168" width="130" height="42" fill="#8bbfe6"/>' +
    '<path d="M30 95L70 52L110 95Z" fill="#9aa7a0" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M80 95L125 58L170 95Z" fill="#aab6ae" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M110 94Q95 118 130 130T190 155T280 180" fill="none" stroke="#3f86c9" stroke-width="4.5" stroke-linecap="round"/>' +
    '<circle cx="110" cy="94" r="4" fill="#c8432f"/>' +
    '<text class="svgt" x="62" y="114" text-anchor="middle" style="font-size:12px">Source</text>' +
    '<text class="svgt" x="334" y="190" text-anchor="middle" style="font-size:12px">Sea</text>' +
    '<text class="svgt" x="292" y="164" style="font-size:12px">Mouth</text></g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="6" data-ms="560">' +
    '<path d="M255 70Q215 95 190 155" fill="none" stroke="#3f86c9" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="190" cy="155" r="4" fill="#17856b"/>' +
    '<text class="svgt" x="262" y="68" style="font-size:12px">Tributary</text>' +
    '<text class="svgt" x="150" y="178" text-anchor="middle" style="font-size:12px">Confluence</text></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560">' +
    '<ellipse cx="185" cy="122" rx="135" ry="68" fill="none" stroke="#c8761f" stroke-width="2.2" stroke-dasharray="5 4"/>' +
    '<text class="svgt" x="362" y="104" text-anchor="middle" style="font-size:12px">Drainage</text>' +
    '<text class="svgt" x="362" y="118" text-anchor="middle" style="font-size:12px">basin</text></g>';
  return s + kCap(cap);
}

function gvFoldSVG(cap, n) {
  let s = tpBg(cap, "#e4eef4", "#eef3ec");
  const cols = ["#c8a46a", "#a9c28a", "#d98f6a"];
  let g = "";
  for (let k = 0; k < 3; k++) {
    const y0 = 118 + k * 18, up = [], dn = [];
    for (let x = 60; x <= 340; x += 10) {
      const t = (x - 60) / 280, bump = n >= 1 ? -26 * Math.sin(Math.PI * 2 * t * 1.0) * Math.sin(Math.PI * t) : 0;
      up.push(x + " " + (y0 + bump).toFixed(1));
      dn.unshift(x + " " + (y0 + 18 + bump).toFixed(1));
    }
    g += '<path d="M' + up.join("L") + "L" + dn.join("L") + 'Z" fill="' + cols[k] + '" stroke="' + INK + '" stroke-width="1.4"/>';
  }
  s += '<g data-seq="0/2" data-rise="6" data-ms="560">' + g + "</g>";
  s += '<g data-seq="1/2" data-rise="6" data-ms="560">' +
    '<path d="M24 150H52M46 144L52 150L46 156" fill="none" stroke="#c8432f" stroke-width="3"/>' +
    '<path d="M376 150H348M354 144L348 150L354 156" fill="none" stroke="#c8432f" stroke-width="3"/>' +
    '<text class="svgt" x="38" y="138" text-anchor="middle" style="font-size:11px">Plate</text>' +
    '<text class="svgt" x="362" y="138" text-anchor="middle" style="font-size:11px">Plate</text>' +
    (n >= 1 ? '<text class="svgt" x="200" y="62" text-anchor="middle" style="font-size:12px">Fold mountains</text>' : '<text class="svgt" x="200" y="100" text-anchor="middle" style="font-size:12px">Plates move towards each other</text>') +
    "</g>";
  return s + kCap(cap);
}

(function () {
  const SRC = [
    { id: "OAK-RIV-INTRO", text: "Oak National Academy, Introducing rivers: rivers flow from their source in the hills or mountains to their mouth where they enter the sea or a lake; the area of land drained by rivers is a drainage basin; a tributary is a smaller river that joins a bigger river; the point where two rivers meet is a confluence; small rivers are often called streams (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/introducing-rivers" },
    { id: "OAK-RIV-JOURNEY", text: "Oak National Academy, The river's journey: the width and depth of rivers get larger and the river gets faster as it flows from source to mouth; the rocks in the river usually get smaller downstream; downstream is the direction a river flows towards the mouth; estuaries are found at the mouth (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-rivers-journey" },
    { id: "OAK-RIV-UK", text: "Oak National Academy, Rivers in the UK: the River Severn has features such as waterfalls, meanders, towns and an estuary on its journey to the sea; the Severn Estuary is at the river's mouth (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/rivers-in-the-uk" },
    { id: "OAK-DRAIN", text: "Oak National Academy, Drainage basins (key stage 3, so beyond Year 4): the edge of a drainage basin is the watershed; a river can have several sources, such as springs, rainfall or tributaries (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/drainage-basins" },
    { id: "OAK-MOUNT", text: "Oak National Academy, The formation of mountains (Year 4): mountains form when tectonic plates move towards each other, pushing the ground upwards, lifting and folding it; there are three common types, fold, fault-block and dome; mountains form over millions of years and are shaped by weathering and erosion (checked 22 Dec 2026).", url: "https://www.thenational.academy/teachers/lessons/the-formation-of-mountains" },
    { id: "RGS-MOUNT", text: "Royal Geographical Society, Mountains, volcanoes and earthquakes lesson 3 factsheet: fold mountains are the most common type and form when two plates move towards each other; they are generally formed between 40 and 50 million years ago, young in geological time; examples include the Himalayas, the Andes, the Rockies and the Alps (checked 22 Dec 2026).", url: "https://www.rgs.org/media/g2ohpnwo/mountainsvolcanoesandearthquakeslesson3factsheetforteachers.pdf" },
    { id: "CRT-SEVERN", text: "Canal and River Trust, River Severn: the River Severn is the UK's longest river; it runs for 220 miles from the Welsh mountains, through the Shropshire and Worcestershire countryside and down to the flatlands of the Severn estuary (checked 22 Dec 2026).", url: "https://canalrivertrust.org.uk/canals-and-rivers/river-severn" },
    { id: "OS-NEVIS", text: "Ordnance Survey, Great Britain's tallest mountain is taller: surveyors remeasured Ben Nevis because today's technology is more accurate than the kit used when it was last surveyed in 1949; the highest natural point measured 1,344.527 metres, so Ben Nevis is now officially 1,345 metres (checked 22 Dec 2026).", url: "https://www.ordnancesurvey.co.uk/blog/britains-tallest-mountain-is-taller" },
    { id: "DAWN-EVEREST", text: "Dawn (news report of the official announcement), 9 December 2020: China and Nepal agreed 8,848.86 metres for Mount Everest; China's older figure measured the rock base and not the snow and ice on top, while the new figure includes the snow and ice (checked 22 Dec 2026, secondary source).", url: "https://www.dawn.com/news/1594790" },
    { id: "AJ-EVEREST", text: "Al Jazeera (news report), 8 December 2020: the new official height of Mount Everest is 8,848.86 metres; Nepal had recognised 8,848 metres as the snow height; the new figure is about four metres higher than China's (checked 22 Dec 2026, secondary source).", url: "https://www.aljazeera.com/news/2020/12/8/mt-everest-nepal-china-announce-revised-height-at-8848-metres" },
    { id: "UK-FIGS", text: "PeakVisor and Discovery UK, secondary sources: Snowdon (Yr Wyddfa) 1,085 metres, Scafell Pike 978 metres, the Thames about 215 miles from Thames Head; an older Taylor and Francis book gives Ben Nevis as 1,343 metres and the Severn as 220 miles or 354 kilometres (checked 22 Dec 2026, secondary sources).", url: "https://peakvisor.com/adm/united-kingdom.html" }
  ];
  function lv(n, think, skill, lesson, doo, quiz) { return { n: n, think: think, skill: skill, lesson: lesson, do: doo, quiz: quiz }; }
  const SORTCFG = { prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first." };

  defTopic({
    id: "geo-rivers", subject: "social", geo: true, year: 4, strand: "Geography: rivers and mountains", title: "Rivers and mountains", status: "complete", sources: SRC,
    levels: [
      lv(1, "place", "river-words", [
        { say: "Every river starts somewhere and ends somewhere. The start is the source. It is usually in the hills or mountains.", svg: gvRiverSVG("A river's journey", 0), fact: "Rivers flow from their source in the hills or mountains to their mouth (Oak National Academy).", words: [["source", "the start of a river"]] },
        { say: "The river flows downhill. At the end it enters the sea or a lake. That place is the mouth.", svg: gvRiverSVG("Source to mouth", 0), predict: P("Where does a river end?", ["At its mouth", "At its source", "At a hilltop"], 0, "At its mouth."), fact: "The mouth of a river is where it enters the sea or a lake (Oak National Academy).", words: [["mouth", "where a river enters the sea or a lake"]] },
        { say: "A smaller river that joins a bigger river is a tributary. Where the two meet is a confluence.", svg: gvRiverSVG("Tributary and confluence", 1), predict: P("What is a smaller river that joins a bigger one?", ["A tributary", "A mouth", "A source"], 0, "A tributary."), fact: "A tributary is a smaller river that joins a bigger river; where two rivers meet is a confluence (Oak National Academy).", words: [["tributary", "a smaller river that joins a bigger one"], ["confluence", "where two rivers meet"]] },
        { say: "All the land that drains into a river and its tributaries is its drainage basin.", svg: gvRiverSVG("Drainage basin", 2), fact: "The area of land drained by rivers is called a drainage basin (Oak National Academy).", words: [["drainage basin", "all the land drained by a river"]] }
      ], { engine: "explain", cfg: { title: "River words", hint: "Use the picture.", cases: [
        { story: "Rivers: where does a river begin and end?", slots: [
          SL("A river starts at its...", "source", [["mouth", "place-swap"], ["confluence", "word-guess"]], "The start."),
          SL("The source is usually in the...", "hills or mountains", [["sea", "place-swap"], ["desert", "place-swap"]], "High ground."),
          SL("It flows...", "downhill", [["uphill", "time-direction"], ["in a circle", "time-direction"]], "Downhill."),
          SL("It ends at its...", "mouth", [["source", "place-swap"], ["tributary", "word-guess"]], "Mouth.")] },
        { story: "Rivers: how do rivers join up?", slots: [
          SL("A smaller river that joins a bigger one is a...", "tributary", [["source", "word-guess"], ["mouth", "word-guess"]], "Tributary."),
          SL("The place where they meet is a...", "confluence", [["mouth", "word-guess"], ["basin", "word-guess"]], "Confluence."),
          SL("All the land drained by the rivers is the...", "drainage basin", [["mouth", "word-guess"], ["estuary", "word-guess"]], "Basin."),
          SL("Small rivers are often called...", "streams", [["oceans", "word-guess"], ["lakes", "word-guess"]], "Streams.")] }
      ] } }, [
        Q("What is the source of a river?", "The start of the river", [["The end of the river", "place-swap"], ["Where two rivers meet", "word-guess"]], "The start.", "OAK-RIV-INTRO"),
        Q("What is the mouth of a river?", "Where it enters the sea or a lake", [["Where it starts in the hills", "place-swap"], ["Where two rivers meet", "word-guess"]], "The end.", "OAK-RIV-INTRO"),
        Q("What is a tributary?", "A smaller river that joins a bigger river", [["The start of a river", "word-guess"], ["A river's wide end", "word-guess"]], "Joins a bigger river.", "OAK-RIV-INTRO"),
        Q("What is a confluence?", "The point where two rivers meet", [["The end of a river", "word-guess"], ["The top of a mountain", "word-guess"]], "Two rivers meet.", "OAK-RIV-INTRO"),
        Q("Which way does a river flow?", "Downhill", [["Uphill", "time-direction"], ["Round in circles", "time-direction"]], "Downhill.", "OAK-RIV-INTRO"),
        Q("What is a drainage basin?", "The area of land drained by a river", [["The deepest part of the sea", "word-guess"], ["A kind of lake", "word-guess"]], "Land drained.", "OAK-RIV-INTRO", true)
      ]),
      lv(2, "observe", "start-to-finish", [
        { say: "Near the source the river is small. Moving towards the mouth it changes.", svg: gvRiverSVG("Source to mouth", 1), fact: "The width and depth of rivers get larger as it flows from source to mouth (Oak National Academy).", words: [["downstream", "the direction a river flows, towards the mouth"]] },
        { say: "The river gets wider and deeper as it flows downstream. It also gets faster.", svg: tpChain(["Source: small", "Downstream: wider and deeper", "Mouth: widest"]), predict: P("Is a river wider near the source or near the mouth?", ["Near the mouth", "Near the source", "The same everywhere"], 0, "Near the mouth."), fact: "Rivers get wider, deeper and faster as they flow from source to mouth (Oak National Academy).", words: [["wider", "more space from one bank to the other"]] },
        { say: "The rocks in the river usually get smaller as the river flows downstream.", svg: tpChain(["Big rocks near the source", "Smaller rocks downstream", "Small pieces near the mouth"]), predict: P("Where are the rocks usually biggest?", ["Near the source", "Near the mouth", "In the sea"], 0, "Near the source."), fact: "The rocks in the river usually get smaller as the river flows downstream (Oak National Academy).", words: [["rocks", "hard pieces of the Earth's surface"]] },
        { say: "Estuaries are found at the mouth, where the river meets the sea.", svg: gvRiverSVG("The mouth", 0), fact: "Estuaries are found at the mouth of a river (Oak National Academy).", words: [["estuary", "the wide end of a river where it meets the sea"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Source or mouth?", hint: "Where along the river is it?",
        bins: [{ id: "src", label: "Near the source" }, { id: "mth", label: "Near the mouth" }],
        items: [{ id: "hl", label: "In the hills or mountains", icon: "block", bin: "src" }, { id: "nr", label: "A narrow river", icon: "ruler", bin: "src" }, { id: "br", label: "Big rocks", icon: "block", bin: "src" }, { id: "wd", label: "A wide, deep river", icon: "waves", bin: "mth" }, { id: "es", label: "An estuary", icon: "waves", bin: "mth" }, { id: "sr", label: "Small rocks", icon: "beads", bin: "mth" }] }, SORTCFG) }, [
        Q("Where is a river usually narrowest?", "Near its source", [["Near its mouth", "place-swap"], ["In the sea", "place-swap"]], "Near the source.", "OAK-RIV-JOURNEY"),
        Q("Where is a river usually widest and deepest?", "Near its mouth", [["Near its source", "place-swap"], ["In the hills", "place-swap"]], "Near the mouth.", "OAK-RIV-JOURNEY"),
        Q("What usually happens to the rocks in a river as it flows downstream?", "They get smaller", [["They get bigger", "time-direction"], ["They stay the same size", "time-direction"]], "Smaller.", "OAK-RIV-JOURNEY"),
        Q("What does downstream mean?", "The direction the river flows", [["Back towards the source", "time-direction"], ["Up a mountain", "time-direction"]], "Towards the mouth.", "OAK-RIV-JOURNEY"),
        Q("Where are estuaries found?", "At the mouth", [["At the source", "place-swap"], ["On a mountain top", "place-swap"]], "The mouth.", "OAK-RIV-JOURNEY"),
        Q("What does a tributary do?", "Joins a bigger river", [["Starts a river", "word-guess"], ["Ends a river", "word-guess"]], "Joins.", "OAK-RIV-INTRO", true)
      ]),
      lv(3, "infer", "how-mountains-form", [
        { say: "The Earth's surface is made of huge pieces called tectonic plates. They move very slowly.", svg: gvFoldSVG("Plates move", 0), fact: "Mountains form when tectonic plates move towards each other (Oak National Academy).", words: [["tectonic plates", "huge slow-moving pieces of the Earth's surface"]] },
        { say: "When two plates move towards each other, the ground is pushed upwards, lifted and folded.", svg: gvFoldSVG("Pushed up and folded", 1), predict: P("What happens when plates move towards each other?", ["The ground is pushed up and folded", "The ground becomes flat", "A river appears"], 0, "Pushed up and folded."), fact: "Mountains form when plates move towards each other, pushing the ground upwards, lifting and folding it (Oak National Academy).", words: [["fold", "to bend over on itself"]] },
        { say: "Mountains take millions of years to form. Weathering and erosion then shape them.", svg: tpChain(["Plates push", "Millions of years", "Weathering and erosion shape them"]), fact: "Mountains form over millions of years and are shaped by weathering and erosion (Oak National Academy).", words: [["erosion", "wearing away of rock"]] },
        { say: "Fold mountains include the Himalayas, the Andes, the Rockies and the Alps.", svg: tpCards("Fold mountains", [["Himalayas", "Asia"], ["Andes", "S. America"], ["Alps", "Europe"]], ["#2f5fd0", "#17856b", "#8a4a9e"]), fact: "Fold mountains include the Himalayas, the Andes, the Rockies and the Alps (Royal Geographical Society).", words: [["mountain range", "a line of mountains joined by high ground"]] }
      ], { engine: "predict", cfg: { title: "How a mountain forms", beats: [
        { say: "Two plates start moving towards each other.", svg: gvFoldSVG("Plates meet", 0), reveal: gvFoldSVG("Folded up", 1), predict: P("What happens to the ground between?", ["It is pushed up and folded", "It sinks into the sea", "It disappears"], 0, "Pushed up.") },
        { say: "It takes a very long time.", svg: tpChain(["Plates push", "Time passes", "?"]), reveal: tpChain(["Plates push", "Millions of years", "A mountain range"]), predict: P("How long does it take?", ["Millions of years", "One week", "One day"], 0, "Millions of years.") },
        { say: "Weathering and erosion keep working on the rock.", svg: tpChain(["Weathering and erosion", "Wear the rock", "?"]), reveal: tpChain(["Weathering and erosion", "Wear the rock", "Mountains change shape"]), predict: P("What does this do to the mountain?", ["Shapes it over time", "Stops it forming", "Makes it flat in one day"], 0, "Shapes it.") }
      ] } }, [
        Q("What are tectonic plates?", "Huge slow-moving pieces of the Earth's surface", [["Large rocks in a river", "word-guess"], ["Layers of the sky", "word-guess"]], "Pieces of the surface.", "OAK-MOUNT"),
        Q("How do fold mountains form?", "Two plates move towards each other and fold the ground", [["Two plates move apart", "time-direction"], ["A river digs a hole", "false-certainty"]], "Plates push and fold.", "OAK-MOUNT"),
        Q("How long does it take mountains to form?", "Millions of years", [["A few days", "number-swap"], ["One year", "number-swap"]], "Millions of years.", "OAK-MOUNT"),
        Q("What shapes mountains over time?", "Weathering and erosion", [["Only the Sun", "false-certainty"], ["Nothing at all", "false-certainty"]], "Weathering and erosion.", "OAK-MOUNT"),
        Q("Which of these is a fold mountain range?", "The Himalayas", [["The Thames", "word-guess"], ["The Severn", "word-guess"]], "Himalayas.", "RGS-MOUNT"),
        Q("What does erosion mean?", "Wearing away of rock", [["Building up of rock", "time-direction"], ["Freezing of water", "word-guess"]], "Wearing away.", "OAK-MOUNT", true)
      ]),
      lv(4, "evidence", "check-river-claims", [
        { say: "Claim one: rivers and streams are completely different things. Oak says small rivers are often called streams.", svg: gvRiverSVG("Rivers and streams", 0), fact: "Small rivers are often called streams (Oak National Academy).", words: [["stream", "a small river"]] },
        { say: "Claim two: a river has only one source. Oak's secondary lesson says a river can have several.", svg: gvRiverSVG("Many sources", 1), fact: "A river can have multiple sources, such as springs, rainfall or tributaries (Oak National Academy, key stage 3).", words: [["spring", "water coming up from under the ground"]] },
        { say: "Claim three: a river's mouth is where it starts. Oak says the mouth is where it enters the sea or a lake.", svg: gvRiverSVG("The mouth", 0), fact: "The mouth of a river is where it enters the sea or a lake (Oak National Academy).", words: [["claim", "a statement that something is true"]] },
        { say: "Claim four: mountains grow in a few years. Oak says it takes millions of years.", svg: gvFoldSVG("Millions of years", 1), fact: "Mountains form over millions of years (Oak National Academy).", words: [["evidence", "facts that show if something is true"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Rivers: Adam says a stream and a river are completely different things.", "Is Adam right?", "No, small rivers are often called streams", [["Yes, they are always different", "overclaim"], ["Yes, streams are lakes", "overclaim"]], "Often called streams.", "OAK-RIV-INTRO"),
        CL("Rivers: Bea says every river has exactly one source.", "Is Bea right?", "No, a river can have several sources", [["Yes, exactly one", "overclaim"], ["Yes, and it is the mouth", "overclaim"]], "Several sources.", "OAK-DRAIN"),
        CL("Rivers: Cal says the mouth is where a river starts.", "Is Cal right?", "No, the mouth is where it enters the sea or a lake", [["Yes, the mouth is the start", "place-swap"], ["Yes, it starts in the sea", "place-swap"]], "The end.", "OAK-RIV-INTRO")
      ] } }, [
        Q("Can small rivers be called streams?", "Yes, often", [["No, never", "overclaim"], ["Only in Wales", "overclaim"]], "Often.", "OAK-RIV-INTRO"),
        Q("Can a river have more than one source?", "Yes", [["No, never", "overclaim"], ["Only in winter", "overclaim"]], "Yes.", "OAK-DRAIN"),
        Q("Where does a river enter the sea?", "At its mouth", [["At its source", "place-swap"], ["At a tributary", "place-swap"]], "Mouth.", "OAK-RIV-INTRO"),
        Q("How long do mountains take to form?", "Millions of years", [["A few years", "number-swap"], ["One summer", "number-swap"]], "Millions.", "OAK-MOUNT"),
        Q("What is the edge of a drainage basin called?", "The watershed", [["The mouth", "word-guess"], ["The source", "word-guess"]], "Watershed.", "OAK-DRAIN"),
        Q("What does evidence mean?", "Facts that show if something is true", [["A guess with no facts", "word-guess"], ["A kind of map", "word-guess"]], "Facts.", "OAK-RIV-INTRO", true)
      ]),
      lv(5, "explain", "the-severn-journey", [
        { say: "The River Severn is the UK's longest river. It begins in the Welsh mountains.", svg: gvRiverSVG("The Severn", 0), fact: "The River Severn is the UK's longest river, running 220 miles from the Welsh mountains (Canal and River Trust).", words: [["Severn", "the UK's longest river"]] },
        { say: "It flows through the Shropshire and Worcestershire countryside.", svg: tpChain(["Welsh mountains", "Shropshire", "Worcestershire"]), predict: P("Does the Severn start in the mountains or the sea?", ["The mountains", "The sea"], 0, "The mountains."), fact: "The Severn runs through the Shropshire and Worcestershire countryside (Canal and River Trust).", words: [["countryside", "land outside towns and cities"]] },
        { say: "On its way it has waterfalls, meanders, towns and an estuary.", svg: tpCards("On the way", [["Waterfalls", "A feature"], ["Meanders", "A feature"], ["Estuary", "A feature"]], ["#2f5fd0", "#17856b", "#8a4a9e"]), fact: "The Severn has waterfalls, meanders, towns and an estuary on its journey to the sea (Oak National Academy).", words: [["meander", "a bend in a river"]] },
        { say: "Near its mouth the Severn flows into the Severn Estuary.", svg: gvRiverSVG("Severn Estuary", 0), fact: "The Severn Estuary is near the mouth of the River Severn (Oak National Academy).", words: [["flatlands", "low, flat land"]] }
      ], { engine: "explain", cfg: { title: "The Severn's journey", hint: "From mountains to sea.", cases: [
        { story: "Rivers: how does the Severn's journey go?", slots: [
          SL("The Severn begins in...", "the Welsh mountains", [["the sea", "place-swap"], ["London", "place-swap"]], "Mountains."),
          SL("Then it flows through...", "Shropshire and Worcestershire", [["Scotland", "place-swap"], ["Ireland", "place-swap"]], "Countryside."),
          SL("Near its mouth it reaches...", "an estuary", [["a mountain", "place-swap"], ["a source", "place-swap"]], "Estuary."),
          SL("The Severn is the UK's...", "longest river", [["shortest river", "overclaim"], ["only river", "overclaim"]], "Longest.")] },
        { story: "Rivers: what features does the Severn have?", slots: [
          SL("A bend in a river is a...", "meander", [["tributary", "word-guess"], ["source", "word-guess"]], "Meander."),
          SL("It also has...", "waterfalls", [["glaciers", "material-guess"], ["volcanoes", "material-guess"]], "Waterfalls."),
          SL("Its journey ends at the...", "sea", [["mountains", "place-swap"], ["spring", "place-swap"]], "Sea."),
          SL("The river's end is its...", "mouth", [["source", "place-swap"], ["tributary", "word-guess"]], "Mouth.")] }
      ] } }, [
        Q("Where does the Severn begin?", "In the Welsh mountains", [["In Scotland", "place-swap"], ["At the Severn Estuary", "place-swap"]], "Welsh mountains.", "CRT-SEVERN"),
        Q("How long is the Severn?", "220 miles", [["22 miles", "number-swap"], ["2,200 miles", "number-swap"]], "220 miles.", "CRT-SEVERN"),
        Q("Which two English counties does the Severn run through?", "Shropshire and Worcestershire", [["Cornwall and Kent", "place-swap"], ["Norfolk and Durham", "place-swap"]], "Shropshire and Worcestershire.", "CRT-SEVERN"),
        Q("Which feature is at the Severn's mouth?", "An estuary", [["A source", "place-swap"], ["A mountain", "place-swap"]], "Estuary.", "OAK-RIV-UK"),
        Q("What is a meander?", "A bend in a river", [["A straight river", "word-guess"], ["A mountain", "word-guess"]], "A bend.", "OAK-RIV-UK"),
        Q("What is the UK's longest river?", "The River Severn", [["The River Thames", "person-swap"], ["The River Trent", "person-swap"]], "Severn.", "CRT-SEVERN", true)
      ]),
      lv(6, "compare", "rivers-and-peaks", [
        { say: "The Severn is 220 miles long, about 354 kilometres. The Thames is about 215 miles.", svg: tpBars("River lengths (miles)", [["Severn", 220, "#2f5fd0"], ["Thames", 215, "#17856b"]], 250, " mi"), fact: "The Severn runs 220 miles (Canal and River Trust); the Thames is about 215 miles from Thames Head (Discovery UK, secondary).", words: [["length", "how long something is"]] },
        { say: "Ben Nevis is the highest mountain in the UK at 1,345 metres.", svg: tpBars("Highest peaks (m)", [["Ben Nevis", 1345, "#2f5fd0"], ["Snowdon", 1085, "#17856b"], ["Scafell Pike", 978, "#8a4a9e"]], 1500, " m"), fact: "Ben Nevis is officially 1,345 metres (Ordnance Survey).", words: [["height", "how tall something is"]] },
        { say: "Snowdon in Wales is 1,085 metres and Scafell Pike in England is 978 metres.", svg: tpCards("Highest points", [["Scotland", "Ben Nevis"], ["Wales", "Snowdon"], ["England", "Scafell Pike"]], ["#2f5fd0", "#c8432f", "#17856b"]), fact: "Snowdon is 1,085 metres and Scafell Pike 978 metres (PeakVisor, secondary).", words: [["summit", "the top of a mountain"]] },
        { say: "Mount Everest, the highest mountain on Earth, is 8,848.86 metres.", svg: tpBars("Everest and Ben Nevis (m)", [["Everest", 8849, "#c8432f"], ["Ben Nevis", 1345, "#2f5fd0"]], 9500, " m"), fact: "China and Nepal agreed 8,848.86 metres for Everest (Dawn, news report).", words: [["metre", "a unit of length"]] }
      ], { engine: "explain", cfg: { title: "Compare rivers and peaks", hint: "Use the bars.", cases: [
        { story: "Rivers: which is longer and which is higher?", slots: [
          SL("The longer river is the...", "Severn", [["Thames", "person-swap"], ["They are the same", "false-certainty"]], "220 against 215."),
          SL("The highest UK mountain is...", "Ben Nevis", [["Snowdon", "person-swap"], ["Scafell Pike", "person-swap"]], "1,345 m."),
          SL("Snowdon is...", "higher than Scafell Pike", [["lower than Scafell Pike", "time-direction"], ["the same as Scafell Pike", "time-direction"]], "1,085 against 978."),
          SL("The highest mountain on Earth is...", "Everest", [["Ben Nevis", "person-swap"], ["Snowdon", "person-swap"]], "Everest.")] },
        { story: "Rivers: how big are the numbers?", slots: [
          SL("The Severn is about...", "354 kilometres", [["35 kilometres", "number-swap"], ["3,540 kilometres", "number-swap"]], "354 km."),
          SL("Ben Nevis is...", "1,345 metres", [["134 metres", "number-swap"], ["13,450 metres", "number-swap"]], "1,345 m."),
          SL("Everest is...", "much higher than Ben Nevis", [["lower than Ben Nevis", "time-direction"], ["the same as Ben Nevis", "time-direction"]], "8,849 m."),
          SL("The Thames is about...", "215 miles", [["21 miles", "number-swap"], ["2,150 miles", "number-swap"]], "215.")] }
      ] } }, [
        Q("How long is the Severn?", "220 miles", [["22 miles", "number-swap"], ["2,200 miles", "number-swap"]], "220.", "CRT-SEVERN"),
        Q("Which is longer, the Severn or the Thames?", "The Severn", [["The Thames", "person-swap"], ["They are exactly equal", "false-certainty"]], "Severn.", "UK-FIGS"),
        Q("How high is Ben Nevis today?", "1,345 metres", [["134 metres", "number-swap"], ["13,450 metres", "number-swap"]], "1,345 m.", "OS-NEVIS"),
        Q("Which is higher, Snowdon or Scafell Pike?", "Snowdon", [["Scafell Pike", "person-swap"], ["They are equal", "false-certainty"]], "Snowdon.", "UK-FIGS"),
        Q("What is the official height of Everest?", "8,848.86 metres", [["884.86 metres", "number-swap"], ["88,486 metres", "number-swap"]], "8,848.86.", "DAWN-EVEREST"),
        Q("What does summit mean?", "The top of a mountain", [["The mouth of a river", "word-guess"], ["A kind of valley", "word-guess"]], "The top.", "OS-NEVIS", true)
      ]),
      lv(7, "calculate", "river-and-peak-sums", [
        { say: "The Severn is 220 miles and the Thames about 215. The difference is 220 minus 215.", svg: tpChain(["220", "minus 215", "5 miles"]), predict: P("What is 220 minus 215?", ["5", "15", "25"], 0, "5."), fact: "The Severn runs 220 miles (Canal and River Trust); the Thames about 215 (Discovery UK, secondary).", words: [["difference", "how much bigger one number is than another"]] },
        { say: "Ben Nevis is 1,345 metres and Snowdon 1,085 metres. The difference is 260 metres.", svg: tpChain(["1,345", "minus 1,085", "260 m"]), predict: P("What is 1,345 minus 1,085?", ["260", "270", "360"], 0, "260."), fact: "Ben Nevis is 1,345 metres (Ordnance Survey); Snowdon is 1,085 metres (PeakVisor, secondary).", words: [["subtract", "to take one number away from another"]] },
        { say: "Snowdon 1,085 minus Scafell Pike 978 is 107 metres.", svg: tpChain(["1,085", "minus 978", "107 m"]), predict: P("What is 1,085 minus 978?", ["107", "117", "207"], 0, "107."), fact: "Snowdon is 1,085 metres and Scafell Pike 978 metres (PeakVisor, secondary).", words: [["compare", "to look at how things are alike or different"]] },
        { say: "Everest is about 8,849 metres. Six Ben Nevises make 8,070 metres. Seven make 9,415. So Everest is between six and seven times Ben Nevis.", svg: tpChain(["6 x 1,345 = 8,070", "7 x 1,345 = 9,415", "Everest is in between"]), predict: P("Is Everest nearer to 6 or 7 Ben Nevises?", ["Nearer 7", "Nearer 6", "Exactly 6"], 0, "8,849 is nearer 9,415 than 8,070."), fact: "Everest is 8,848.86 metres (Dawn, news report); Ben Nevis is 1,345 metres (Ordnance Survey).", words: [["times", "repeated adding of the same number"]] },
        { say: "Check: 7 x 1,345 is 9,415. 9,415 minus 8,849 is 566. The gap to 6 Ben Nevises is 779. So the nearer is 7.", svg: tpChain(["9,415 - 8,849 = 566", "8,849 - 8,070 = 779", "566 is smaller"]), fact: "Everest is about 8,849 metres and Ben Nevis 1,345 metres.", words: [["estimate", "a careful guess using numbers"]] }
      ], { engine: "predict", cfg: { title: "River and peak sums", beats: [
        { say: "How much longer is the Severn than the Thames?", svg: tpChain(["220 - 215", "?"]), reveal: tpChain(["220 - 215", "5 miles"]), predict: P("How many miles?", ["5", "15", "25"], 0, "5.") },
        { say: "How much higher is Ben Nevis than Snowdon?", svg: tpChain(["1,345 - 1,085", "?"]), reveal: tpChain(["1,345 - 1,085", "260 m"]), predict: P("How many metres?", ["260", "270", "360"], 0, "260.") },
        { say: "How much higher is Snowdon than Scafell Pike?", svg: tpChain(["1,085 - 978", "?"]), reveal: tpChain(["1,085 - 978", "107 m"]), predict: P("How many metres?", ["107", "117", "207"], 0, "107.") }
      ] } }, [
        Q("What is 220 minus 215?", "5", [["15", "calc-slip"], ["25", "calc-slip"]], "5.", "CRT-SEVERN"),
        Q("What is 1,345 minus 1,085?", "260", [["270", "calc-slip"], ["360", "calc-slip"]], "260.", "OS-NEVIS"),
        Q("What is 1,085 minus 978?", "107", [["117", "calc-slip"], ["207", "calc-slip"]], "107.", "UK-FIGS"),
        Q("What is 6 times 1,345?", "8,070", [["7,070", "calc-slip"], ["8,170", "calc-slip"]], "8,070.", "OS-NEVIS"),
        Q("What is 7 times 1,345?", "9,415", [["9,315", "calc-slip"], ["8,415", "calc-slip"]], "9,415.", "OS-NEVIS"),
        Q("What does estimate mean?", "A careful guess using numbers", [["An exact count", "false-certainty"], ["A wild guess", "word-guess"]], "Careful guess.", "OS-NEVIS", true)
      ]),
      lv(8, "interpret", "river-or-mountain", [
        { say: "Rivers have a source, a mouth, tributaries and a confluence. Mountains have plates, folds and a summit.", svg: tpCards("Two sets of words", [["River", "Source, mouth"], ["Mountain", "Plates, summit"]], ["#2f5fd0", "#8a4a9e"]), fact: "Rivers flow from source to mouth; mountains form when plates fold the ground (Oak National Academy).", words: [["vocabulary", "the words used for a topic"]] },
        { say: "Source, mouth, tributary, confluence and meander belong to rivers.", svg: gvRiverSVG("River words", 1), fact: "Oak's river vocabulary includes source, mouth, tributary, confluence and meander.", words: [["feature", "a part of the landscape"]] },
        { say: "Tectonic plates, fold, summit and erosion belong to mountains.", svg: gvFoldSVG("Mountain words", 1), fact: "Oak's mountain vocabulary includes tectonic plates, fold, mountain and erosion.", words: [["landscape", "the shape of the land"]] },
        { say: "Erosion works on both. Rivers wear rock away and so do weathering and ice on mountains.", svg: tpChain(["Erosion", "Wears away rock", "Shapes both"]), fact: "Mountains are shaped by weathering and erosion (Oak National Academy); river rocks get smaller downstream.", words: [["wear away", "to slowly remove"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "River or mountain?", hint: "Which word belongs where?",
        bins: [{ id: "riv", label: "Rivers" }, { id: "mnt", label: "Mountains" }],
        items: [{ id: "so", label: "Source", icon: "pen", bin: "riv" }, { id: "mo", label: "Mouth", icon: "pen", bin: "riv" }, { id: "tr", label: "Tributary", icon: "waves", bin: "riv" }, { id: "tp", label: "Tectonic plates", icon: "block", bin: "mnt" }, { id: "fo", label: "Fold", icon: "paper", bin: "mnt" }, { id: "su", label: "Summit", icon: "ruler", bin: "mnt" }] }, SORTCFG) }, [
        Q("Which word belongs to rivers?", "Tributary", [["Summit", "word-guess"], ["Tectonic plate", "word-guess"]], "Tributary.", "OAK-RIV-INTRO"),
        Q("Which word belongs to mountains?", "Tectonic plate", [["Mouth", "word-guess"], ["Confluence", "word-guess"]], "Plate.", "OAK-MOUNT"),
        Q("Which word means a bend in a river?", "Meander", [["Summit", "word-guess"], ["Fold", "word-guess"]], "Meander.", "OAK-RIV-UK"),
        Q("Which of these works on mountains over time?", "Weathering and erosion", [["A confluence", "word-guess"], ["A mouth", "word-guess"]], "Erosion.", "OAK-MOUNT"),
        Q("Which word means where two rivers meet?", "Confluence", [["Estuary", "word-guess"], ["Summit", "word-guess"]], "Confluence.", "OAK-RIV-INTRO"),
        Q("What is vocabulary?", "The words used for a topic", [["A kind of map", "word-guess"], ["A type of river", "word-guess"]], "The words.", "OAK-RIV-INTRO", true)
      ]),
      lv(9, "distinguish", "when-sources-differ", [
        { say: "Ben Nevis has been given different heights. An older book gives 1,343 metres. Ordnance Survey now says 1,345 metres.", svg: tpCards("Ben Nevis", [["Older book", "1,343 m"], ["OS today", "1,345 m"]], ["#c8761f", "#2f5fd0"]), predict: P("Why do they differ?", ["Better measuring and new surveys", "Someone made up a number", "The mountain was moved"], 0, "OS resurveyed with better kit."), fact: "Ordnance Survey remeasured Ben Nevis with more accurate technology than the 1949 survey and made it 1,345 metres.", words: [["survey", "a careful measurement of land"]] },
        { say: "Everest also had two figures. China measured the rock base. Nepal measured to the top of the snow and ice.", svg: tpCards("Everest before 2020", [["China", "8,844.43 m"], ["Nepal", "8,848 m"]], ["#c8432f", "#17856b"]), fact: "China's older figure measured the rock base, not the snow and ice on top (Dawn, news report).", words: [["snow cap", "snow and ice on top of a mountain"]] },
        { say: "In December 2020 China and Nepal agreed one figure: 8,848.86 metres.", svg: tpChain(["Two figures", "Agreed measurement", "8,848.86 m"]), fact: "China and Nepal jointly announced 8,848.86 metres for Mount Everest (Al Jazeera, news report).", words: [["official", "agreed by the people in charge"]] },
        { say: "The Severn is 220 miles or about 354 kilometres. These are one length in two units.", svg: tpChain(["220 miles", "Same length", "354 km"]), fact: "The Severn is 220 miles or about 354 kilometres (Canal and River Trust; Taylor and Francis, secondary).", words: [["unit", "a standard amount used to measure"]] }
      ], { engine: "claim", cfg: { title: "Check the claim", questions: [
        CL("Rivers: Dev says 1,343 metres and 1,345 metres for Ben Nevis cannot both be a real record.", "Is Dev right?", "No, the figure changed after a more accurate survey", [["Yes, one is invented", "overclaim"], ["Yes, the mountain grew by magic", "overclaim"]], "Better measuring.", "OS-NEVIS"),
        CL("Rivers: Eva says China and Nepal disagreed on Everest because they measured different things.", "Is Eva right?", "Yes, the rock base against the snow and ice on top", [["No, they used the same method", "overclaim"], ["No, Everest moved", "overclaim"]], "Different method.", "DAWN-EVEREST"),
        CL("Rivers: Finn says 220 miles and 354 kilometres are two different lengths for the Severn.", "Is Finn right?", "No, they are the same length in different units", [["Yes, miles are longer", "overclaim"], ["Yes, one is a mistake", "overclaim"]], "Same length.", "UK-FIGS")
      ] } }, [
        Q("What height does Ordnance Survey give Ben Nevis?", "1,345 metres", [["1,343 metres", "number-swap"], ["134 metres", "number-swap"]], "1,345 m.", "OS-NEVIS"),
        Q("Why was Ben Nevis remeasured?", "Today's technology is more accurate than the 1949 kit", [["The mountain was moved", "false-certainty"], ["A new road was built", "false-certainty"]], "More accurate technology.", "OS-NEVIS"),
        Q("What is Everest's official height?", "8,848.86 metres", [["8,844.43 metres", "number-swap"], ["8,848 metres", "number-swap"]], "8,848.86.", "AJ-EVEREST"),
        Q("What did China's older Everest figure measure?", "The rock base, not the snow and ice", [["The top of the snow", "false-certainty"], ["The sea level only", "false-certainty"]], "Rock base.", "DAWN-EVEREST"),
        Q("How else can you write 220 miles for the Severn?", "About 354 kilometres", [["About 22 kilometres", "number-swap"], ["About 2,200 kilometres", "number-swap"]], "354 km.", "UK-FIGS"),
        Q("What does official mean?", "Agreed by the people in charge", [["Made up by one person", "word-guess"], ["Not yet measured", "word-guess"]], "Agreed.", "AJ-EVEREST", true)
      ]),
      lv(10, "imagine", "a-raindrops-journey", [
        { say: "Imagine a raindrop falling on a mountain. It lands on high ground.", svg: gvRiverSVG("High ground", 0), fact: "Rivers start in the hills or mountains (Oak National Academy).", words: [["raindrop", "one drop of rain"]] },
        { say: "It joins a tiny stream. The stream grows as more water joins it.", svg: gvRiverSVG("A stream grows", 1), predict: P("Which way does the water go?", ["Downhill", "Uphill", "Sideways forever"], 0, "Downhill."), fact: "A river flows downhill from its source (Oak National Academy).", words: [["flow", "to move along like water"]] },
        { say: "The stream joins a bigger river at a confluence. The river gets wider and deeper.", svg: tpChain(["Stream", "Confluence", "Wider, deeper river"]), fact: "Rivers get wider, deeper and faster downstream (Oak National Academy).", words: [["join", "to come together"]] },
        { say: "At the mouth the water reaches the sea.", svg: gvRiverSVG("The sea", 0), fact: "The mouth is where a river enters the sea or a lake (Oak National Academy).", words: [["reach", "to get to a place"]] }
      ], { engine: "explain", cfg: { title: "A raindrop's journey", hint: "Follow the water.", cases: [
        { story: "Rivers: where does a raindrop go?", slots: [
          SL("It lands on...", "a mountain", [["the sea", "place-swap"], ["an estuary", "place-swap"]], "High ground."),
          SL("It runs...", "downhill", [["uphill", "time-direction"], ["nowhere", "time-direction"]], "Downhill."),
          SL("It reaches a bigger river at a...", "confluence", [["summit", "word-guess"], ["source", "word-guess"]], "Confluence."),
          SL("It ends in...", "the sea", [["the mountain", "place-swap"], ["the source", "place-swap"]], "The sea.")] },
        { story: "Rivers: what happens to the river as the raindrop travels?", slots: [
          SL("The river gets...", "wider", [["narrower", "time-direction"], ["shorter", "time-direction"]], "Wider."),
          SL("It also gets...", "deeper", [["shallower", "time-direction"], ["dry", "time-direction"]], "Deeper."),
          SL("The rocks get...", "smaller", [["bigger", "time-direction"], ["taller", "time-direction"]], "Smaller."),
          SL("The water meets the sea at the...", "mouth", [["source", "place-swap"], ["tributary", "word-guess"]], "Mouth.")] }
      ] } }, [
        Q("Where does the raindrop in this story land?", "On a mountain", [["In the sea", "place-swap"], ["In an estuary", "place-swap"]], "A mountain.", "OAK-RIV-INTRO"),
        Q("Which way does the water flow?", "Downhill", [["Uphill", "time-direction"], ["Round and round", "time-direction"]], "Downhill.", "OAK-RIV-INTRO"),
        Q("What happens where a stream joins a bigger river?", "A confluence", [["A mouth", "word-guess"], ["A summit", "word-guess"]], "Confluence.", "OAK-RIV-INTRO"),
        Q("What happens to the river as it flows downstream?", "It gets wider and deeper", [["It gets narrower", "time-direction"], ["It disappears", "time-direction"]], "Wider and deeper.", "OAK-RIV-JOURNEY"),
        Q("Where does the journey end?", "At the mouth, in the sea", [["At the source", "place-swap"], ["At the summit", "place-swap"]], "The mouth.", "OAK-RIV-INTRO"),
        Q("What does flow mean?", "To move along like water", [["To stay still", "time-direction"], ["To freeze", "word-guess"]], "Move along.", "OAK-RIV-INTRO", true)
      ]),
      lv(11, "connect", "mountains-to-sea", [
        { say: "Plates push up mountains over millions of years.", svg: gvFoldSVG("Mountains form", 1), fact: "Mountains form over millions of years when plates move towards each other (Oak National Academy).", words: [["connect", "to join together"]] },
        { say: "Rain falls on the mountains. Rivers begin in the hills or mountains.", svg: gvRiverSVG("Rivers begin high", 0), predict: P("Where do many rivers begin?", ["In hills or mountains", "In the sea", "In a desert only"], 0, "In hills or mountains."), fact: "Rivers flow from their source in the hills or mountains to their mouth (Oak National Academy).", words: [["begin", "to start"]] },
        { say: "The river flows to its mouth. A drainage basin gathers all the water from the land.", svg: gvRiverSVG("The whole system", 2), fact: "The area of land drained by rivers is called a drainage basin (Oak National Academy).", words: [["system", "parts that work together"]] },
        { say: "Over time erosion shapes the mountains and carries rocks that get smaller downstream.", svg: tpChain(["Erosion", "Rocks carried", "Smaller downstream"]), fact: "Mountains are shaped by weathering and erosion; river rocks get smaller downstream (Oak National Academy).", words: [["carry", "to move something from one place to another"]] }
      ], { engine: "predict", cfg: { title: "Joining the ideas", beats: [
        { say: "A mountain range stands over a valley.", svg: gvFoldSVG("A mountain range", 1), reveal: gvRiverSVG("Rivers start here", 0), predict: P("What starts on high ground?", ["Many rivers", "The sea", "Nothing"], 0, "Many rivers.") },
        { say: "A big river drains a huge area of land.", svg: gvRiverSVG("A big river", 2), reveal: tpChain(["River", "Tributaries", "A drainage basin"]), predict: P("What is that area called?", ["A drainage basin", "A summit", "A mouth"], 0, "Drainage basin.") },
        { say: "Rocks in the river get smaller as they travel.", svg: tpChain(["Rocks near the source", "Move downstream", "?"]), reveal: tpChain(["Rocks near the source", "Move downstream", "Smaller rocks"]), predict: P("What happens to the rocks?", ["They get smaller", "They get bigger", "They fly away"], 0, "Smaller.") }
      ] } }, [
        Q("Where do many rivers begin?", "In hills or mountains", [["In the sea", "place-swap"], ["At the mouth", "place-swap"]], "High ground.", "OAK-RIV-INTRO"),
        Q("What gathers all the water from the land into a river?", "The drainage basin", [["The summit", "word-guess"], ["The estuary", "word-guess"]], "Basin.", "OAK-RIV-INTRO"),
        Q("What shapes mountains over time?", "Weathering and erosion", [["Only tributaries", "false-certainty"], ["Nothing", "false-certainty"]], "Erosion.", "OAK-MOUNT"),
        Q("What happens to river rocks downstream?", "They get smaller", [["They get bigger", "time-direction"], ["They stay the same", "time-direction"]], "Smaller.", "OAK-RIV-JOURNEY"),
        Q("What makes fold mountains?", "Plates moving towards each other", [["Plates moving apart", "time-direction"], ["Rivers filling a valley", "false-certainty"]], "Plates converging.", "OAK-MOUNT"),
        Q("What does begin mean?", "To start", [["To end", "time-direction"], ["To stop", "time-direction"]], "Start.", "OAK-RIV-INTRO", true)
      ]),
      lv(12, "synthesise", "fixed-or-measured", [
        { say: "Some facts are fixed by definition. The source is the start of a river and the mouth is where it enters the sea or a lake.", svg: tpChain(["Source: the start", "Mouth: the end", "Fixed meanings"]), fact: "The source is the start of a river and the mouth is where it enters the sea or a lake (Oak National Academy).", words: [["definition", "the exact meaning of a word"]] },
        { say: "Some numbers are measured, and measurements can change when we measure better. Ben Nevis is now 1,345 metres.", svg: tpCards("Measured", [["Ben Nevis", "1,345 m"], ["Everest", "8,848.86 m"]], ["#2f5fd0", "#c8432f"]), fact: "Ben Nevis was remeasured with more accurate technology (Ordnance Survey); Everest's figure was agreed in 2020 (Al Jazeera, news report).", words: [["measure", "to find out the size of something"]] },
        { say: "Some facts are patterns, like rivers usually getting wider and deeper downstream. The word usually means there can be exceptions.", svg: tpChain(["Wider and deeper", "Usually", "A pattern"]), fact: "Rivers get wider and deeper as they flow from source to mouth, and the rocks usually get smaller (Oak National Academy).", words: [["usually", "most of the time"]] }
      ], { engine: "sort", cfg: Object.assign({ title: "Fixed, measured or a pattern?", hint: "Which kind of fact is it?",
        bins: [{ id: "fix", label: "Fixed meaning" }, { id: "msd", label: "Measured or a pattern" }],
        items: [{ id: "a", label: "The source is the start of a river", icon: "paper", bin: "fix" }, { id: "b", label: "The mouth is where it enters the sea", icon: "paper", bin: "fix" }, { id: "c", label: "A tributary joins a bigger river", icon: "paper", bin: "fix" }, { id: "d", label: "Ben Nevis is 1,345 metres", icon: "ruler", bin: "msd" }, { id: "e", label: "River rocks usually get smaller downstream", icon: "beads", bin: "msd" }, { id: "f", label: "Everest is 8,848.86 metres", icon: "ruler", bin: "msd" }] }, SORTCFG) }, [
        Q("Which of these is fixed by definition?", "The mouth is where a river enters the sea or a lake", [["Ben Nevis is exactly 1,345 metres forever", "false-certainty"], ["All rivers have exactly one source", "false-certainty"]], "Definition.", "OAK-RIV-INTRO"),
        Q("Which of these is a measurement that can change?", "The height of Ben Nevis", [["The meaning of source", "false-certainty"], ["The meaning of tributary", "false-certainty"]], "Measured.", "OS-NEVIS"),
        Q("What does usually tell you about rocks getting smaller downstream?", "It is a pattern with exceptions", [["It is always true", "overclaim"], ["It is never true", "overclaim"]], "A pattern.", "OAK-RIV-JOURNEY"),
        Q("Which two figures for Everest came from different methods?", "China's rock base and Nepal's snow height", [["Two different mountains", "false-certainty"], ["Two different years", "false-certainty"]], "Methods.", "DAWN-EVEREST"),
        Q("Why is the word usually helpful in a fact?", "It shows there can be exceptions", [["It shows the fact is exactly fixed", "overclaim"], ["It shows the fact is wrong", "overclaim"]], "Exceptions.", "OAK-RIV-JOURNEY"),
        Q("What does definition mean?", "The exact meaning of a word", [["A guess about size", "word-guess"], ["A kind of map", "word-guess"]], "Exact meaning.", "OAK-RIV-INTRO", true)
      ])
    ]
  });
})();
