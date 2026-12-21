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
