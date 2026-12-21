window.__dl = {
  S: function () { return S; },
  TOPICS: TOPICS,
  STOPS: STOPS,
  TIMELINE: TIMELINE,
  play: function (id) { startTopic(TOPICS.filter(function (t) { return t.id === id; })[0]); },
  travel: function (id) { startJourney(id); },
  setToday: function (d) { TODAY_OVERRIDE = d; },
  home: function () { renderHome(); },
  reset: function () { S = freshState(); saveState(); }
};
