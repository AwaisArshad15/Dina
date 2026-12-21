function sceneSVG(id) {
  const ink = "#1d2b3a";
  if (id === "science") {
    return '<svg viewBox="0 0 320 220" role="img" aria-label="A bubbling flask on a lab bench">' +
      '<rect width="320" height="220" fill="#dfe8fb"/>' +
      '<circle cx="262" cy="52" r="74" fill="#cddcf9"/><circle cx="36" cy="176" r="46" fill="#d3e0fa"/>' +
      '<rect x="0" y="170" width="320" height="50" fill="#c9a46b"/><rect x="0" y="170" width="320" height="8" fill="#a2793f"/>' +
      '<rect x="28" y="150" width="66" height="8" rx="2" fill="#6b7a99"/>' +
      '<rect x="38" y="104" width="13" height="48" rx="6.5" fill="#eaf1ff" stroke="' + ink + '" stroke-width="2.5"/><rect x="40" y="126" width="9" height="24" rx="4" fill="#f0b429"/>' +
      '<rect x="70" y="112" width="13" height="40" rx="6.5" fill="#eaf1ff" stroke="' + ink + '" stroke-width="2.5"/><rect x="72" y="130" width="9" height="20" rx="4" fill="#e86f6f"/>' +
      '<path d="M236 112V164Q236 170 242 170H280Q286 170 286 164V112Z" fill="#eaf1ff" stroke="' + ink + '" stroke-width="2.5"/><path d="M238 140H284V164Q284 168 280 168H242Q238 168 238 164Z" fill="#35c2a1"/>' +
      '<path d="M236 126H246M236 140H246M236 154H246" stroke="' + ink + '" stroke-width="2"/>' +
      '<rect x="148" y="40" width="24" height="46" fill="#eaf1ff" stroke="' + ink + '" stroke-width="3"/>' +
      '<path d="M148 86L106 158Q100 172 116 172H204Q220 172 214 158L172 86Z" fill="#eaf1ff" stroke="' + ink + '" stroke-width="3"/>' +
      '<path d="M127 126H193L212 158Q218 170 204 170H116Q102 170 108 158Z" fill="#3b6fe0"/>' +
      '<ellipse class="wob" cx="160" cy="126" rx="33" ry="4" fill="#6f95ee"/>' +
      '<circle class="bub" cx="150" cy="118" r="5" fill="#fff" opacity=".9"/><circle class="bub b2" cx="166" cy="120" r="4" fill="#fff" opacity=".9"/>' +
      '<circle class="bub b3" cx="158" cy="116" r="3.2" fill="#fff" opacity=".9"/><circle class="bub b4" cx="170" cy="118" r="2.6" fill="#fff" opacity=".9"/>' +
      '<rect x="144" y="36" width="32" height="8" rx="3" fill="#8a6a4a" stroke="' + ink + '" stroke-width="2"/>' +
      '<polygon class="spark" points="96,56 99,64 107,67 99,70 96,78 93,70 85,67 93,64" fill="#f0b429"/>' +
      '<polygon class="spark s2" points="226,40 228,46 234,48 228,50 226,56 224,50 218,48 224,46" fill="#f0b429"/>' +
      '</svg>';
  }
  if (id === "social") {
    return '<svg viewBox="0 0 320 220" role="img" aria-label="A turning globe with a compass and a map pin">' +
      '<defs><clipPath id="gclip"><circle cx="160" cy="100" r="56"/></clipPath></defs>' +
      '<rect width="320" height="220" fill="#d4ede4"/>' +
      '<g class="drift"><ellipse cx="64" cy="40" rx="30" ry="9" fill="#fff" opacity=".85"/><ellipse cx="84" cy="33" rx="18" ry="8" fill="#fff" opacity=".85"/></g>' +
      '<polygon points="0,172 52,112 92,152 142,92 202,162 252,122 320,172 320,220 0,220" fill="#a6d6c4"/>' +
      '<polygon points="0,190 60,140 110,180 170,130 230,184 280,152 320,186 320,220 0,220" fill="#7fbfa8"/>' +
      '<rect x="0" y="190" width="320" height="30" fill="#4f9d83"/>' +
      '<circle cx="160" cy="100" r="56" fill="#8ec9e8"/>' +
      '<g clip-path="url(#gclip)"><g class="land">' +
      '<g><path d="M112 78q14-18 36-6q10 16-6 24q-20 8-30-18Z" fill="#3f9e6f"/><path d="M168 104q20-10 34 8q-6 24-26 16q-14-10-8-24Z" fill="#17856b"/><path d="M128 124q12-6 22 4q-4 14-18 10Z" fill="#3f9e6f"/></g>' +
      '<g transform="translate(160 0)"><path d="M112 78q14-18 36-6q10 16-6 24q-20 8-30-18Z" fill="#3f9e6f"/><path d="M168 104q20-10 34 8q-6 24-26 16q-14-10-8-24Z" fill="#17856b"/><path d="M128 124q12-6 22 4q-4 14-18 10Z" fill="#3f9e6f"/></g>' +
      '<g transform="translate(320 0)"><path d="M112 78q14-18 36-6q10 16-6 24q-20 8-30-18Z" fill="#3f9e6f"/><path d="M168 104q20-10 34 8q-6 24-26 16q-14-10-8-24Z" fill="#17856b"/><path d="M128 124q12-6 22 4q-4 14-18 10Z" fill="#3f9e6f"/></g>' +
      '</g></g>' +
      '<path d="M124 64Q140 52 162 52" stroke="#fff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>' +
      '<circle cx="160" cy="100" r="56" fill="none" stroke="' + ink + '" stroke-width="3"/>' +
      '<path d="M160 156V176M132 184H188" stroke="' + ink + '" stroke-width="4" stroke-linecap="round" fill="none"/><ellipse cx="160" cy="186" rx="30" ry="7" fill="#8a6a4a" stroke="' + ink + '" stroke-width="2.5"/>' +
      '<circle cx="58" cy="152" r="28" fill="#fbfbf4" stroke="' + ink + '" stroke-width="3"/><circle cx="58" cy="152" r="21" fill="none" stroke="#c9ccd1" stroke-width="2"/>' +
      '<g class="needle"><polygon points="58,132 52,152 64,152" fill="#e86f6f"/><polygon points="58,172 52,152 64,152" fill="#1d2b3a"/></g><circle cx="58" cy="152" r="3" fill="#fbfbf4" stroke="' + ink + '" stroke-width="1.5"/>' +
      '<g class="pin"><path d="M262 108C250 108 244 118 244 126C244 138 262 154 262 154C262 154 280 138 280 126C280 118 274 108 262 108Z" fill="#e86f6f" stroke="' + ink + '" stroke-width="2.5"/><circle cx="262" cy="126" r="6" fill="#fbfbf4"/></g>' +
      '<polygon class="spark" points="250,52 253,60 261,63 253,66 250,74 247,66 239,63 247,60" fill="#fff"/>' +
      '</svg>';
  }
  return '<svg viewBox="0 0 320 220" role="img" aria-label="An open book with letters floating out of it">' +
    '<rect width="320" height="220" fill="#ecd9f2"/>' +
    '<circle cx="60" cy="48" r="64" fill="#e2c8ec"/><circle cx="272" cy="170" r="58" fill="#e6cfef"/>' +
    '<rect x="70" y="140" width="180" height="62" rx="8" fill="#8a4a9e" stroke="' + ink + '" stroke-width="3"/>' +
    '<path d="M160 146Q120 132 82 142V196Q120 186 160 198Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2.5"/>' +
    '<path d="M160 146Q200 132 238 142V196Q200 186 160 198Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2.5"/>' +
    '<path d="M96 156Q122 152 146 158M96 168Q122 164 146 170M96 180Q118 177 136 181M174 158Q198 152 224 156M174 170Q198 164 224 168M174 182Q196 178 214 181" stroke="#b9a0c4" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M160 146V198" stroke="' + ink + '" stroke-width="2.5"/>' +
    '<text class="lt" x="104" y="138" font-size="34" fill="#8a4a9e">A</text>' +
    '<text class="lt l2" x="140" y="138" font-size="30" fill="#2f5fd0">b</text>' +
    '<text class="lt l3" x="172" y="138" font-size="34" fill="#17856b">c</text>' +
    '<text class="lt l4" x="206" y="138" font-size="32" fill="#e86f6f">?</text>' +
    '<text class="lt l5" x="124" y="138" font-size="28" fill="#b9810b">!</text>' +
    '<g transform="rotate(-38 276 100)"><rect x="236" y="92" width="64" height="16" fill="#f0b429" stroke="' + ink + '" stroke-width="2.5"/><polygon points="236,92 212,100 236,108" fill="#e9c99b" stroke="' + ink + '" stroke-width="2.5"/><polygon points="220,97 212,100 220,103" fill="#1d2b3a"/><rect x="300" y="92" width="12" height="16" fill="#e86f6f" stroke="' + ink + '" stroke-width="2.5"/><path d="M236 100H300" stroke="#c98d12" stroke-width="2"/></g>' +
    '<polygon class="spark" points="52,120 55,128 63,131 55,134 52,142 49,134 41,131 49,128" fill="#f0b429"/>' +
    '</svg>';
}
