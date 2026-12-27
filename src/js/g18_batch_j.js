// Batch J: citizenship stops. Council money, how a bill becomes an Act, spending and saving, fair price.
// Notes reuse text already in each stop. Function declarations only at load time.

function jCoin(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2"/>'; }

function jCouncilSVG(k) {
  const src = [["Grants", "#2f5fd0"], ["Council taxes", "#17856b"], ["Business rates", "#8a4a9e"], ["Local fees", "#c8432f"]];
  let s = kScene("Where council money comes from", "#cfe6f2", "#e8efe0");
  s += '<rect x="150" y="140" width="100" height="56" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="2.6"/><path d="M140 140L200 106L260 140Z" fill="#c8432f" stroke="' + beInk() + '" stroke-width="2.6"/>' + bdT(200, 174, "Council", 13, "middle");
  for (let i = 0; i <= k; i++) {
    const x = 50 + i * 100;
    s += '<rect x="' + (x - 42) + '" y="48" width="84" height="26" rx="8" fill="' + src[i][1] + '" stroke="' + beInk() + '" stroke-width="2"/>' + bdT(x, 66, src[i][0], 10, "middle", "#fff");
    s += '<path d="M' + x + " 76L" + (150 + (i + 1) * 20) + ' 130" stroke="' + beInk() + '" stroke-width="2" fill="none"/>' + jCoin(x, 98);
  }
  return s + kCap("Four sources");
}

function jBillSVG(k) {
  const t = ["A bill", "Both Houses agree", "An Act of Parliament"][k];
  let s = kScene(t, "#cfe6f2", "#e8efe0");
  const box = function (x, label, on) { return '<rect x="' + (x - 54) + '" y="86" width="108" height="48" rx="10" fill="' + (on ? "#f0b429" : "#fbfbf4") + '" stroke="' + beInk() + '" stroke-width="2.4"/>' + bdT(x, 115, label, 12, "middle"); };
  if (k === 0) s += box(200, "A proposal", true);
  if (k === 1) s += box(110, "Commons", true) + box(290, "Lords", true) + '<path d="M168 110H232" stroke="' + beInk() + '" stroke-width="3"/>';
  if (k === 2) s += box(200, "Act: enforceable law", true);
  return s + kCap(t);
}

function jSaveSVG(k) {
  const t = ["Spent money is gone", "Saved money is still yours", "Saving over time"][k];
  let s = kScene(t, "#cfe6f2", "#e8efe0");
  s += '<rect x="150" y="90" width="100" height="90" rx="14" fill="#cfe6f2" stroke="' + beInk() + '" stroke-width="2.6"/>';
  const n = [0, 3, 9][k];
  for (let i = 0; i < n; i++) s += jCoin(172 + (i % 3) * 28, 164 - Math.floor(i / 3) * 20);
  if (k === 0) s += '<path d="M260 130H330" stroke="' + beInk() + '" stroke-width="3" fill="none"/>' + jCoin(340, 130) + bdT(340, 158, "gone to someone else", 10, "middle");
  return s + kCap(t);
}

function jFairSVG(k) {
  const t = ["Paid too little", "A fair price helps", "Invested in communities"][k];
  let s = kScene(t, "#cfe6f2", "#cfe0a8");
  s += '<g transform="translate(-100 -110) scale(2.2)">' + bfPerson(120, 120, "#17856b") + "</g>";
  const n = [1, 4, 4][k];
  for (let i = 0; i < n; i++) s += jCoin(190 + i * 20, 170);
  if (k === 2) s += '<rect x="270" y="110" width="80" height="60" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="2.6"/><path d="M262 110L310 78L358 110Z" fill="#2f5fd0" stroke="' + beInk() + '" stroke-width="2.6"/>' + bdT(310, 146, "School", 12, "middle");
  return s + kCap(t);
}

(function () {
  ixInsertBefore("cit-council", "Councils need money to run services", ixSlide({
    say: "Fill the council's purse. Slide through the four sources.",
    stops: [
      { label: "Grants", note: "Councils need money to run services. One source is grants from central government.", svg: function () { return jCouncilSVG(0); } },
      { label: "Council taxes", note: "Council taxes are another source.", svg: function () { return jCouncilSVG(1); } },
      { label: "Business rates", note: "Business rates are a tax paid by shops, offices and pubs to the local council.", svg: function () { return jCouncilSVG(2); } },
      { label: "Fees", note: "Local service fees pay for some services, such as parking in council car parks.", svg: function () { return jCouncilSVG(3); } }
    ],
    hint: "Slide through the sources"
  }));
  ixInsertBefore("cit-rights", "A proposal for a new law is called a bill", ixSlide({
    say: "Follow a bill. Slide from the first idea to a law.",
    stops: [
      { label: "A bill", note: "A proposal for a new law is called a bill.", svg: function () { return jBillSVG(0); } },
      { label: "Both Houses", note: "Parliament has two Houses, the Commons and the Lords. Both must agree.", svg: function () { return jBillSVG(1); } },
      { label: "An Act", note: "When Parliament passes a bill it becomes an Act of Parliament. An Act is an enforceable law.", svg: function () { return jBillSVG(2); } }
    ],
    hint: "Slide from bill to Act"
  }));
  ixInsertBefore("cit-money", "Money spent is no longer yours", ixSlide({
    say: "Spend it or save it. Slide to see the difference.",
    stops: [
      { label: "Spend", note: "Money spent is no longer yours. It has gone to someone else.", svg: function () { return jSaveSVG(0); } },
      { label: "Save", note: "Money that is not spent is saved. It does not disappear and can be spent later.", svg: function () { return jSaveSVG(1); } },
      { label: "Save over time", note: "By saving over time, you can afford more expensive things.", svg: function () { return jSaveSVG(2); } }
    ],
    hint: "Slide between the choices"
  }));
  ixInsertBefore("cit-consumer", "If a farmer is paid too little", ixSlide({
    say: "Follow the farmer's pay. Slide through the three pictures.",
    stops: [
      { label: "Too little", note: "If a farmer is paid too little, it is hard to live well.", svg: function () { return jFairSVG(0); } },
      { label: "Fair price", note: "A fair price helps. A living income is enough for a decent standard of living.", svg: function () { return jFairSVG(1); } },
      { label: "Communities", note: "Money is invested in communities, for example in schools.", svg: function () { return jFairSVG(2); } }
    ],
    hint: "Slide through the pictures"
  }));
})();
