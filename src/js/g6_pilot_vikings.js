// Pilot: Vikings. A journey slider along the Viking advance on a real map, and a longship you can peel apart.
// Facts: EH-LIND (8 June 793), YAT-866 (York 866), HA-VIK (Edington 878, Danelaw), EH-KIDS (Stamford Bridge 1066), DHM-SHIP (clinker planks, shallow draft), BBC-VIK.

function vkFlag(x, y) {
  return '<g transform="translate(' + x + "," + y + ')"><path d="M0 0V-16" stroke="#1d2b3a" stroke-width="2"/><path d="M0 -16H12L9 -11L12 -6H0Z" fill="#c8432f" stroke="#1d2b3a" stroke-width="1.4"/><circle r="3.4" fill="#1d2b3a"/></g>';
}

function vkShipCut() {
  const ink = "#1d2b3a";
  return {
    open: kScene("Inside a longship", "#cfe3ea", "#8fc3d6"),
    base: '<rect y="118" width="400" height="92" fill="#6aa8cf" opacity=".9"/><path d="M28 124Q200 154 372 124L350 150Q200 178 50 150Z" fill="#e6c88a" stroke="' + ink + '" stroke-width="2.4"/>' +
      [70, 104, 138, 172, 206, 240, 274, 308].map(function (x) { return '<path d="M' + x + ' 128Q' + x + ' 150 ' + (x + 4) + ' 158" fill="none" stroke="#8a5a2a" stroke-width="3"/>'; }).join("") +
      [90, 150, 210, 270].map(function (x) { return '<g transform="translate(' + x + ',132)"><circle cy="-22" r="7" fill="#e8c9a0" stroke="' + ink + '" stroke-width="1.8"/><rect x="-7" y="-15" width="14" height="16" rx="4" fill="#2f5fd0" stroke="' + ink + '" stroke-width="1.8"/><path d="M4 -4L26 18" stroke="#6b4a2f" stroke-width="3" stroke-linecap="round"/></g>'; }).join(""),
    layers: [
      { label: "Sail", text: "The ship also carried a sail. On the open sea the sail and the oars drove the ship.", frag: '<path d="M200 30V100" stroke="' + ink + '" stroke-width="4"/><path d="M200 34L262 46V92L200 98Z" fill="#e9dcc0" stroke="' + ink + '" stroke-width="2.4"/><path d="M200 34L262 46V92L200 98Z" fill="none"/><path d="M214 40V94M230 42V94M246 44V92" stroke="#c8432f" stroke-width="5" opacity=".7"/>' },
      { label: "Shields", text: "Shields hung along the side of the ship.", frag: [64, 90, 116, 142, 258, 284, 310, 336].map(function (x, i) { return '<circle cx="' + x + '" cy="112" r="10" fill="' + (i % 2 ? "#c8432f" : "#e0b84a") + '" stroke="' + ink + '" stroke-width="2"/><circle cx="' + x + '" cy="112" r="2.6" fill="' + ink + '"/>'; }).join("") },
      { label: "Overlapping planks", text: "Scandinavians built ships in the clinker method. Each plank overlapped the one below it, like roof tiles.", frag: '<path d="M28 124Q200 154 372 124L350 150Q200 178 50 150Z" fill="#b5834a" stroke="' + ink + '" stroke-width="2.4"/><path d="M40 136Q200 164 360 136M46 144Q200 172 354 144" fill="none" stroke="' + ink + '" stroke-width="2"/>' },
      { label: "Shallow hull", text: "Because the hull floated in shallow water, a longship could sail up rivers as well as across the sea.", frag: '<path d="M60 150Q200 182 340 150L318 164Q200 190 82 164Z" fill="#8a5a2a" stroke="' + ink + '" stroke-width="2.4"/><text class="svgt" x="200" y="200" text-anchor="middle" style="font-size:11px;fill:#fff">shallow draft: it sat high in the water</text>' }
    ],
    cap: "A longship in layers"
  };
}

(function () {
  const stops = [
    { t: "Lindisfarne", lon: -1.8, lat: 55.67, y: "793", note: "On 8 June 793 Vikings raided the island monastery of Lindisfarne. It was not the very first raid, because ships had landed on the Wessex coast in 789." },
    { t: "York", lon: -1.08, lat: 53.96, y: "866", note: "In 866 a Viking army captured York and made it their capital. The Vikings called the town Jorvik." },
    { t: "Edington", lon: -2.1, lat: 51.28, y: "878", note: "In 878 Alfred of Wessex defeated the Vikings at Edington. He then made a treaty with Guthrum that divided England, and the Viking part became the Danelaw." },
    { t: "Stamford Bridge", lon: -0.91, lat: 53.99, y: "1066", note: "In 1066 King Harold defeated Harald Hardrada of Norway at Stamford Bridge. It was the last serious Viking invasion." }
  ];
  ixInsertBefore("his-vikings", "In 866 a Viking army captured York", ixRoute({
    say: "Follow the Vikings through time on a map of England. Slide from the first raid to the last invasion. Visit all four places.",
    map: { region: "britain", bbox: [-6, 50.0, 2.4, 57.6], alt: "Map of England and southern Scotland with four Viking places marked", land: "#e3e2b4",
      labels: [{ t: "North Sea", lon: 1.1, lat: 54.4, k: "sea" }, { t: "Irish Sea", lon: -4.6, lat: 53.9, k: "sea", s: 10 }, { t: "England", lon: -1.8, lat: 52.5, k: "land" }] },
    route: stops.map(function (s) { return { lon: s.lon, lat: s.lat, t: s.t, note: "AD " + s.y + ". " + s.note }; }),
    marker: function (x, y) { return vkFlag(x, y + 4); },
    cap: "The Vikings in England"
  }));
  const c = vkShipCut();
  ixInsertBefore("his-vikings", "Look at a longship. It is long and narrow", ixCut({ say: "Take a longship apart. Peel off every layer to see how it worked.", open: c.open, base: c.base, layers: c.layers, cap: c.cap }));
})();
