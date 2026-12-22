// Small preview pictures for topic and destination buttons.

function stripCap(svg) {
  return svg.replace(/<rect x="[^"]*" y="(?:8|4|6)" width="[^"]*" height="26" rx="13"[^>]*\/><text[^>]*>[^<]*<\/text><\/svg>$/, "</svg>");
}

function stopThumb(id) {
  const m = {
    dorset: function () { return coastSVG(""); },
    lascaux: function () { return caveSVG("wall", ""); },
    skara: function () { return skHouseSVG("", 4); },
    mustfarm: function () { return bnStiltSVG("", 2); },
    egypt: function () { return workersSVG(""); },
    indus: function () { return citadelSVG(); },
    sumer: function () { return zigguratSVG(""); },
    shang: function () { return bronzeSVG(""); },
    greece: function () { return templeSVG(""); },
    rome: function () { return arcadeSVG("colosseum", ""); },
    maya: function () { return castilloSVG("noon", ""); },
    inca: function () { return terraceSVG(""); },
    aztec: function () { return lakeCitySVG("", "all"); }
  };
  try { return m[id] ? stripCap(m[id]()).replace("<svg ", '<svg aria-hidden="true" ') : ""; } catch (e) { return ""; }
}

function topicThumb(topicId) {
  try {
    const m = {
      "sci4-states": function () { return statesPanelsSVG(); },
      "sci4-changing": function () { return stateChangeSVG("all", ""); },
      "sci4-watercycle": function () { return waterCycleSVG("all", ""); },
      "eng4-fronted": function () { return sentenceSVG([{ t: "Suddenly", k: "adv" }, { t: ",", k: "comma" }, { t: "the" }, { t: "door" }, { t: "opened" }], "Fronted adverbials"); },
      "eng4-prefixes": function () { return wordSVG("un", "happy", "Prefixes"); }
    };
    return m[topicId] ? stripCap(m[topicId]()).replace("<svg ", '<svg aria-hidden="true" ') : "";
  } catch (e) { return ""; }
}
