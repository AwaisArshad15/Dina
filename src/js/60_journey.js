// Social studies journey: stops in date order. Each stop opens with the time machine.
// Every fact on a stop carries a source. Lessons for each stop are still to be written.
const STOPS = [
  {
    id: "egypt", topic: "his-egypt", title: "Ancient Egypt", place: "Giza, Egypt", lat: 29.98, lon: 31.13,
    ago: 4500, calendar: "about 2500 BC", agoText: "about 4,500 years ago",
    arrive: "You have arrived in Giza, in Egypt. It is about 4,500 years ago, and the great pyramids are being built.",
    sources: [
      { id: "NG-GIZA", text: "National Geographic, How were the Pyramids of Giza built: the Giza pyramids were built some 4,500 years ago in the Old Kingdom (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/history/article/giza-pyramids" },
      { id: "WHE-GIZA", text: "World History Encyclopedia: the Great Pyramid of Giza was built about 2560 BCE as the tomb of Pharaoh Khufu (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Great_Pyramid_of_Giza/" }
    ]
  },
  {
    id: "indus", topic: "his-indus", title: "The Indus Valley", place: "Mohenjo-daro, Pakistan", lat: 27.33, lon: 68.14,
    ago: 4500, calendar: "about 2500 BC", agoText: "about 4,500 years ago",
    arrive: "You have arrived at Mohenjo-daro, in Pakistan. It is about 4,500 years ago, and this is one of the first great cities of the Indus Valley.",
    sources: [
      { id: "UNESCO-138", text: "UNESCO World Heritage Centre, Moenjodaro: the Indus civilisation flourished between 2,500 and 1,500 BC in the Indus valley (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/138" },
      { id: "NG-INDUS", text: "National Geographic Education, Life in ancient cities: the Indus civilisation lay in what is now Pakistan and northwest India (checked 21 Dec 2026).", url: "https://www.nationalgeographic.org/article/life-ancient-cities/7th-grade" }
    ]
  },
  {
    id: "sumer", topic: "his-sumer", title: "Ancient Sumer", place: "Ur, Iraq", lat: 30.96, lon: 46.1,
    ago: 4100, calendar: "about 2100 BC", agoText: "about 4,100 years ago",
    arrive: "You have arrived at Ur, in Iraq. It is about 4,100 years ago, and the great ziggurat is being built.",
    sources: [
      { id: "MET-UR", text: "Metropolitan Museum of Art, Ur: the Ziggurat: around 2100 BC Ur-Nammu of Ur built many temples including ziggurats (checked 21 Dec 2026).", url: "https://www.metmuseum.org/essays/ur-the-ziggurat" },
      { id: "NG-SUMER", text: "National Geographic, The invention of Sumer: Sumer lay between the Tigris and Euphrates rivers some 5,000 years ago (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/premium/article/invention-sumer-cradle-civilization-tigris-euphrates" }
    ]
  },
  {
    id: "shang", topic: "his-shang", title: "Shang China", place: "Anyang, China", lat: 36.12, lon: 114.34,
    ago: 3200, calendar: "about 1200 BC", agoText: "about 3,200 years ago",
    arrive: "You have arrived at Anyang, in China. It is about 3,200 years ago, and the Shang kings rule beside the Yellow River.",
    sources: [
      { id: "HIST-SHANG", text: "History.com, Everyday objects of the Shang dynasty: Anyang was the Shang capital and the Shang civilisation was some 3,200 years old at its peak (checked 21 Dec 2026).", url: "https://www.history.com/articles/everyday-objects-shang-dynasty" },
      { id: "SPICE-SHANG", text: "Stanford SPICE, The Shang Dynasty 1600 to 1050 BCE: the Shang core lay in northern Henan (checked 21 Dec 2026).", url: "https://fsi.stanford.edu/docs/the_shang_dynasty_1600_to_1050_bce" }
    ]
  },
  {
    id: "maya", topic: "his-maya", title: "The Maya", place: "Chichén Itzá, Mexico", lat: 20.68, lon: -88.57,
    ago: 1100, calendar: "about AD 900", agoText: "about 1,100 years ago",
    arrive: "You have arrived at Chichén Itzá, in Mexico. It is about 1,100 years ago, and this is one of the great Maya cities.",
    sources: [
      { id: "NC-Y56-HIS", text: "National Curriculum in England, history: Mayan civilisation c. AD 900 is one of three non-European society options (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
      { id: "UNESCO-483", text: "UNESCO World Heritage Centre: Chichén Itzá was one of the greatest Mayan centres of the Yucatán peninsula (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/483/" }
    ]
  }
];

function stopTopic(stop) {
  return stop.topic ? TOPICS.filter(function (t) { return t.id === stop.topic; })[0] || null : null;
}

// Today's stop: the first one that still has something to play.
function pickStop() {
  for (let i = 0; i < STOPS.length; i++) {
    const t = stopTopic(STOPS[i]);
    if (!t) continue;
    const ts = topicState(t);
    if (ts.verify || levelOf(t, ts.lvl)) return STOPS[i];
  }
  return STOPS[0];
}

function startJourney(stopId) {
  const stop = stopId ? STOPS.filter(function (s) { return s.id === stopId; })[0] : pickStop();
  runTimeTravel(stop || STOPS[0], function () {
    const t = stopTopic(stop || STOPS[0]);
    if (t) startTopic(t); else renderStopHere(stop || STOPS[0]);
  });
}

function renderStopHere(stop) {
  const sub = subjectById("social");
  const others = STOPS.filter(function (s) { return s.id !== stop.id; });
  show(
    '<div class="soon" style="--c:' + sub.color + '"><div class="tab">' + esc(stop.title) + "</div>" +
    "<p>You are in " + esc(stop.place) + ", " + esc(stop.agoText) + ".</p>" +
    "<p>The lessons for this stop are still being written.</p>" +
    others.map(function (s) { return '<button class="btn" data-go="' + s.id + '">Travel to ' + esc(s.title) + "</button>"; }).join(" ") +
    ' <button class="btn plain" id="back">Back to today</button></div>'
  );
  Array.prototype.forEach.call(document.querySelectorAll("[data-go]"), function (b) {
    b.addEventListener("click", function () { startJourney(b.getAttribute("data-go")); });
  });
  document.getElementById("back").addEventListener("click", renderHome);
}

// Dina can choose any stop that has lessons. The suggested one is the first with work left.
function renderDestinations(currentId) {
  const sub = subjectById("social");
  const suggested = pickStop();
  const cards = STOPS.filter(function (s) { return !!stopTopic(s); }).map(function (s) {
    const t = stopTopic(s);
    const ts = topicState(t);
    const open = ts.verify || levelOf(t, ts.lvl);
    const note = !open ? "All levels done" : ts.plays === 0 ? "New" : "Level " + Math.min(ts.lvl, t.levels.length) + " next";
    return '<button class="btn dest" data-go="' + s.id + '"' + (s.id === suggested.id ? ' style="outline:3px solid ' + sub.color + '"' : "") + ">" +
      "<b>" + esc(s.title) + "</b><br><small>" + esc(s.place) + " · " + esc(s.agoText) + "<br>" + note + (s.id === suggested.id ? " · suggested" : "") + "</small></button>";
  }).join("");
  show(
    '<div class="soon" style="--c:' + sub.color + '"><div class="tab">Where to?</div>' +
    "<p>Pick any place on the journey. You can come back to the others another day.</p>" +
    '<div class="dests">' + cards + "</div>" +
    ' <button class="btn plain" id="back">Back</button></div>'
  );
  Array.prototype.forEach.call(document.querySelectorAll("[data-go]"), function (b) {
    b.addEventListener("click", function () { startJourney(b.getAttribute("data-go")); });
  });
  document.getElementById("back").addEventListener("click", function () { startJourney(currentId); });
}
