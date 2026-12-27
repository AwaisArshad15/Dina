// Batch I: geography stops without maps. Time zones, lines on the globe, climate bands, rock grains and crystals.
// Facts reuse text already in each stop. Function declarations only at load time.

function iClock(x, y, label, hand) {
  const a = (hand % 12) / 12 * Math.PI * 2;
  return '<circle cx="' + x + '" cy="' + y + '" r="28" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="2.4"/>' +
    '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 20 * Math.sin(a)).toFixed(1) + '" y2="' + (y - 20 * Math.cos(a)).toFixed(1) + '" stroke="' + beInk() + '" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="3" fill="' + beInk() + '"/>' + bdT(x, y + 48, label, 12, "middle");
}

function iZoneSVG(k) {
  const places = [["London", "UTC", 12], ["Rome", "plus 1", 1], ["Riyadh", "plus 3", 3]];
  let s = kScene("Zones from UTC", "#cfe6f2", "#e8efe0");
  for (let i = 0; i <= k; i++) s += iClock(80 + i * 120, 100, places[i][0] + ": " + places[i][1], places[i][2]);
  return s + kCap("East is ahead");
}

function iTurnSVG(h) {
  let s = kScene("The Earth turns", "#0b1d33", "#16304f");
  const a = h * 15 * Math.PI / 180;
  s += '<circle cx="200" cy="110" r="64" fill="#2f6bb0" stroke="#fbfbf4" stroke-width="2"/>';
  if (h >= 24) s += '<circle cx="200" cy="110" r="64" fill="#f0b429" opacity="0.85"/>';
  else s += '<path d="M200 110L200 46A64 64 0 ' + (h * 15 > 180 ? 1 : 0) + " 1 " + (200 + 64 * Math.sin(a)).toFixed(1) + " " + (110 - 64 * Math.cos(a)).toFixed(1) + 'Z" fill="#f0b429" opacity="0.85"/>';
  s += bdT(200, 200, h + (h === 1 ? " hour" : " hours") + ": " + h * 15 + " degrees", 13, "middle", "#fff");
  return s + kCap("15 degrees an hour");
}

function iLinesSVG(k) {
  const lines = [["Arctic Circle", 74], ["Tropic of Cancer", 100], ["Equator", 122], ["Tropic of Capricorn", 144], ["Antarctic Circle", 170]];
  let s = kScene("Lines of latitude", "#cfe6f2", "#cfe6f2");
  s += '<circle cx="200" cy="122" r="78" fill="#e3e2b4" stroke="' + beInk() + '" stroke-width="2.6"/>';
  for (let i = 0; i <= k; i++) {
    const y = lines[i][1], dx = Math.sqrt(Math.max(0, 78 * 78 - (y - 122) * (y - 122)));
    s += '<line x1="' + (200 - dx).toFixed(1) + '" y1="' + y + '" x2="' + (200 + dx).toFixed(1) + '" y2="' + y + '" stroke="' + (i === k ? "#c8432f" : "#2f5fd0") + '" stroke-width="2.6"/>' + bdT(200 + dx + 6, y + 4, lines[i][0], 10, "start");
  }
  return s + kCap("Five main lines");
}

function iBandsSVG(k) {
  const name = ["Tropical", "Dry, temperate, continental", "Polar"][k];
  let s = kScene("Climate bands", "#cfe6f2", "#cfe6f2");
  s += '<defs><clipPath id="iclip"><circle cx="200" cy="122" r="78"/></clipPath></defs>';
  s += '<circle cx="200" cy="122" r="78" fill="#e3e2b4"/><g clip-path="url(#iclip)">';
  if (k === 0) s += '<rect x="100" y="104" width="200" height="36" fill="#e8742a" opacity="0.85"/>' + bdT(200, 135, "Tropical", 11, "middle", "#fff");
  if (k === 1) s += '<rect x="100" y="70" width="200" height="34" fill="#8fb86a" opacity="0.9"/><rect x="100" y="140" width="200" height="34" fill="#8fb86a" opacity="0.9"/>' + bdT(200, 92, "Dry, temperate, continental", 10, "middle", "#fff") + bdT(200, 162, "Dry, temperate, continental", 10, "middle", "#fff");
  if (k === 2) s += '<rect x="100" y="40" width="200" height="30" fill="#bfdcf0"/><rect x="100" y="174" width="200" height="30" fill="#bfdcf0"/>' + bdT(200, 62, "Polar", 11, "middle") + bdT(200, 192, "Polar", 11, "middle");
  s += '</g><circle cx="200" cy="122" r="78" fill="none" stroke="' + beInk() + '" stroke-width="2.6"/>';
  s += '<line x1="122" y1="122" x2="278" y2="122" stroke="' + beInk() + '" stroke-width="1.6" stroke-dasharray="5 4"/>';
  return s + kCap(name);
}

function iRockSVG(k) {
  const t = ["Sedimentary: grains", "Igneous: crystals in many directions", "Metamorphic: crystals mostly line up"][k];
  let s = kScene(t, "#cfe6f2", "#cfe0a8");
  s += '<rect x="90" y="60" width="220" height="120" rx="16" fill="#cdb89a" stroke="' + beInk() + '" stroke-width="2.6"/>';
  const pts = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) pts.push([112 + c * 34 + (r % 2) * 14, 82 + r * 26]);
  pts.forEach(function (p, i) {
    if (k === 0) s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#e8d8b8" stroke="' + beInk() + '" stroke-width="1.5"/>';
    else {
      const ang = k === 1 ? (i * 53) % 180 : 20;
      s += '<rect x="' + (p[0] - 11) + '" y="' + (p[1] - 4) + '" width="22" height="8" rx="2" fill="' + (k === 1 ? "#8a8a9a" : "#f0eee6") + '" stroke="' + beInk() + '" stroke-width="1.3" transform="rotate(' + ang + " " + p[0] + " " + p[1] + ')"/>';
    }
  });
  return s + kCap(t);
}

(function () {
  ixInsertBefore("geo-timezones", "Time is measured from the Prime Meridian", ixSlide({
    say: "Travel east from London. Slide to see each place's time zone.",
    stops: [
      { label: "London", note: "Time is measured from the Prime Meridian at 0 degrees longitude. The time there is called UTC.", svg: function () { return iZoneSVG(0); } },
      { label: "Rome", note: "East of the Prime Meridian time is ahead. Rome is plus 1.", svg: function () { return iZoneSVG(1); } },
      { label: "Riyadh", note: "Riyadh is plus 3.", svg: function () { return iZoneSVG(2); } }
    ],
    hint: "Slide east"
  }));
  ixInsertBefore("geo-timezones", "A whole turn is 360 degrees", ixSlide({
    say: "Turn the Earth. Slide through the hours.",
    stops: [
      { label: "1 hour", note: "The Earth turns 15 degrees every hour.", svg: function () { return iTurnSVG(1); } },
      { label: "6 hours", note: "In 6 hours the Earth turns 90 degrees. 6 times 15 is 90.", svg: function () { return iTurnSVG(6); } },
      { label: "24 hours", note: "A whole turn is 360 degrees. A day is 24 hours.", svg: function () { return iTurnSVG(24); } }
    ],
    hint: "Slide through the day"
  }));
  ixInsertBefore("geo-latlong", "There are five main lines of latitude", ixSlide({
    say: "Draw the five main lines of latitude. Slide from north to south.",
    stops: [
      { label: "Arctic Circle", note: "The Arctic Circle is the most northerly of the main lines.", svg: function () { return iLinesSVG(0); } },
      { label: "Tropic of Cancer", note: "The tropics are about 23.5 degrees north and south. This is the Tropic of Cancer.", svg: function () { return iLinesSVG(1); } },
      { label: "Equator", note: "The Equator is at 0 degrees.", svg: function () { return iLinesSVG(2); } },
      { label: "Tropic of Capricorn", note: "The Tropic of Capricorn is about 23.5 degrees south.", svg: function () { return iLinesSVG(3); } },
      { label: "Antarctic Circle", note: "The Antarctic Circle is the southern partner of the Arctic Circle.", svg: function () { return iLinesSVG(4); } }
    ],
    hint: "Slide north to south"
  }));
  ixInsertBefore("geo-climate", "On a simple map, tropical climates sit", ixSlide({
    say: "Find the climate bands. Slide from the Equator to the poles.",
    stops: [
      { label: "Equator", note: "On a simple map, tropical climates sit at the Equator.", svg: function () { return iBandsSVG(0); } },
      { label: "Between", note: "Dry, temperate and continental climates lie between the tropics and the poles.", svg: function () { return iBandsSVG(1); } },
      { label: "Poles", note: "Polar climates are only in the Arctic and Antarctic regions.", svg: function () { return iBandsSVG(2); } }
    ],
    hint: "Slide to the poles"
  }));
  ixInsertBefore("geo-rockcycle", "Look closely at a rock", ixSlide({
    say: "Look closely at three rocks. Slide to compare them.",
    stops: [
      { label: "Sedimentary", note: "Sedimentary rocks contain distinct grains stuck together.", svg: function () { return iRockSVG(0); } },
      { label: "Igneous", note: "Igneous rocks contain crystals that point in many directions.", svg: function () { return iRockSVG(1); } },
      { label: "Metamorphic", note: "Metamorphic rocks contain crystals that mostly line up. Marble is a metamorphic rock.", svg: function () { return iRockSVG(2); } }
    ],
    hint: "Slide between rocks"
  }));
})();
