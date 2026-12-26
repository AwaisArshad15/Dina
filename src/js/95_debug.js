window.__dl = {
  atlas: function (c) { return atlasMap(c); },
  ixStop: function (topic, lvl, prefix, k) {
    const t = TOPICS.filter(function (x) { return x.id === topic; })[0];
    const b = t.levels[lvl - 1].lesson.filter(function (x) { return x.ix && x.say.indexOf(prefix) === 0; })[0];
    const s = b.ix.stops[k]; return typeof s.svg === "function" ? s.svg(k) : s.svg;
  },
  zoomScene: function (topic, lvl, id) {
    const t = TOPICS.filter(function (x) { return x.id === topic; })[0];
    const b = t.levels[lvl - 1].lesson.filter(function (x) { return x.zoom; })[0];
    const s = b.zoom.scenes[id];
    if (s.mapCfg && !s.xy) { const m = atlasMap(s.mapCfg); s.xy = m.xy; s.svg = function () { return m.open + m.close(s.title); }; }
    return typeof s.svg === "function" ? s.svg(s) : s.svg;
  },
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
