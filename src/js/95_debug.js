window.__dl = {
  S: function () { return S; },
  TOPICS: TOPICS,
  STOPS: STOPS,
  TIMELINE: TIMELINE,
  play: function (id) { startTopic(TOPICS.filter(function (t) { return t.id === id; })[0]); },
  travel: function (id) { startJourney(id); },
  setToday: function (d) { TODAY_OVERRIDE = d; },
  home: function () { renderHome(); },
  only: function (ids) { for (let i = TOPICS.length - 1; i >= 0; i--) if (ids.indexOf(TOPICS[i].id) < 0) TOPICS.splice(i, 1); },
  reset: function () { S = freshState(); saveState(); }
};
