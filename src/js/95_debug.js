window.__dl = {
  S: function () { return S; },
  TOPICS: TOPICS,
  STOPS: STOPS,
  travel: function (id) { startJourney(id); },
  setToday: function (d) { TODAY_OVERRIDE = d; },
  home: function () { renderHome(); },
  reset: function () { S = freshState(); saveState(); }
};
