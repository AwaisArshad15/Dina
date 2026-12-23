// Small preview pictures for topic and destination buttons.

function stripCap(svg) {
  return svg.replace(/<rect x="[^"]*" y="(?:8|4|6)" width="[^"]*" height="26" rx="13"[^>]*\/><text[^>]*>[^<]*<\/text><\/svg>$/, "</svg>");
}

function stopThumb(id) {
  const m = {
    dorset: function () { return coastSVG(""); },
    lascaux: function () { return caveSVG("wall", ""); },
    skara: function () { return skHouseSVG("", 4); },
    baghdad: function () { return bgCitySVG("", 2); },
    benin: function () { return bkCitySVG("", 1); },
    suttonhoo: function () { return anShipSVG("", 2); },
    lindisfarne: function () { return vkShipSVG("", 2); },
    terracotta: function () { return czArmySVG("", 1); },
    heian: function () { return jpCourtSVG("", 1); },
    moscow: function () { return ruDomesSVG("", 1); },
    hastings: function () { return nmHillSVG("", 2); },
    tower: function () { return ctCastleSVG("", 2); },
    magna: function () { return mgMeadowSVG("", 2); },
    roses: function () { return wrRosesSVG("", 2); },
    tudors: function () { return tdFleetSVG("", 2); },
    stuarts: function () { return stHallSVG("", 2); },
    crime: function () { return pcConstableSVG("", 2); },
    leisure: function () { return lzScreenSVG("", 2); },
    battleofbritain: function () { return bpPlaneSVG("", 2); },
    victorians: function () { return vcCrystalSVG("", 2); },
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
      "sci3-rocks": function () { return gfSoilSVG("Rocks, soils and fossils", 0); },
      "eng4-fronted": function () { return sentenceSVG([{ t: "Suddenly", k: "adv" }, { t: ",", k: "comma" }, { t: "the" }, { t: "door" }, { t: "opened" }], "Fronted adverbials"); },
      "eng4-prefixes": function () { return wordSVG("un", "happy", "Prefixes"); },
      "geo-mapskills": function () { return gmGridSVG("Map skills", 2, [18, 50]); },
      "geo-equator": function () { return geGlobeSVG("The Equator", 2); },
      "geo-rivers": function () { return gvRiverSVG("Rivers and mountains", 2); },
      "geo-settlements": function () { return gsLadderSVG("Settlements", 4); },
      "geo-uk": function () { return gkUKSVG("United Kingdom", 2); },
      "geo-lakes": function () { return gqLakeSVG("Lake District", 0); },
      "geo-europe": function () { return gzEuropeSVG("Europe and Russia", 0); },
      "geo-volcanoes": function () { return gyVolcSVG("Volcanoes", 1); },
      "geo-latlong": function () { return gwGlobeSVG("Latitude and longitude", 2); },
      "geo-timezones": function () { return gxZonesSVG("Time zones", 1); },
      "geo-americas": function () { return gjAmericasSVG("The Americas", 1); },
      "geo-climate": function () { return guClimateSVG("Climate zones", 1); },
      "geo-biomes": function () { return gtBiomesSVG("Biomes", 1); },
      "geo-resources": function () { return ghResourcesSVG("Resources", 0); },
      "geo-trade": function () { return giTradeSVG("Trade", 1); },
      "geo-italy": function () { return gpItalySVG("Northern Italy", 0); },
      "geo-amazon": function () { return gaAmazonSVG("The Amazon", 0); },
      "geo-rockcycle": function () { return gbRockSVG("The rock cycle", 0); },
      "geo-weathering": function () { return gcWeatherSVG("Weathering and erosion", 0); },
      "geo-coasts": function () { return gdCoastSVG("Coasts", 0); },
      "cit-council": function () { return ctArt("Local government", "hall"); },
      "cit-rights": function () { return ctArt("Rights and laws", "law"); },
      "cit-money": function () { return ctArt("Money", "coins"); },
      "cit-consumer": function () { return ctArt("Fair trade", "stall"); }
    };
    return m[topicId] ? stripCap(m[topicId]()).replace("<svg ", '<svg aria-hidden="true" ') : "";
  } catch (e) { return ""; }
}
