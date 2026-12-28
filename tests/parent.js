const { newApp, check, summary } = require("./helpers");
(async () => {
  const app = await newApp(); const d = app.d, w = app.w;
  check("parent link on home", !!d.getElementById("pzopen"));
  d.getElementById("pzopen").click();
  check("gate shown", !!d.getElementById("pzans"));
  const m = d.querySelector(".pz p").textContent.match(/(\d+) times (\d+)/);
  d.getElementById("pzans").value = String(+m[1] * +m[2] + 1); d.getElementById("pzgo").click();
  check("wrong answer stays on gate", !!d.getElementById("pzans") && /Not quite/.test(d.getElementById("pzmsg").textContent));
  d.getElementById("pzans").value = String(+m[1] * +m[2]); d.getElementById("pzgo").click();
  check("parent zone opens", !!d.getElementById("pzsave"));
  const row = d.querySelector(".pzt"); const id = row.getAttribute("data-id");
  const before = JSON.parse(w.localStorage.getItem("dinaLearnV1"));
  row.querySelector('[data-act="skip"]').click();
  let st = JSON.parse(w.localStorage.getItem("dinaLearnV1"));
  check("skip moves to level 2", st.topics[id] && st.topics[id].lvl === 2, JSON.stringify(st.topics[id]));
  d.querySelector('.pzt[data-id="' + id + '"] [data-act="back"]').click();
  st = JSON.parse(w.localStorage.getItem("dinaLearnV1"));
  check("back returns to level 1", st.topics[id].lvl === 1);
  d.querySelector('.pzt[data-id="' + id + '"] [data-act="skip"]').click();
  d.querySelector('.pzt[data-id="' + id + '"] [data-act="reset"]').click();
  check("reset asks first", !!d.querySelector('[data-act="yes"]') && JSON.parse(w.localStorage.getItem("dinaLearnV1")).topics[id]);
  d.querySelector('[data-act="no"]').click();
  check("keep leaves progress", JSON.parse(w.localStorage.getItem("dinaLearnV1")).topics[id].lvl === 2);
  d.querySelector('.pzt[data-id="' + id + '"] [data-act="reset"]').click();
  d.querySelector('[data-act="yes"]').click();
  check("reset removes topic only", !JSON.parse(w.localStorage.getItem("dinaLearnV1")).topics[id]);
  // skip never passes the top level
  const tt = d.querySelector(".pzt").getAttribute("data-id");
  for (let i = 0; i < 40; i++) d.querySelector('.pzt[data-id="' + tt + '"] [data-act="skip"]').click();
  const T = w.__dl.TOPICS.filter(x => x.id === tt)[0]; const max = Math.max.apply(null, T.levels.map(l => l.n));
  check("skip stops after the last level", JSON.parse(w.localStorage.getItem("dinaLearnV1")).topics[tt].lvl === max + 1);
  // restore
  w.localStorage.setItem("dinaLearnV1", JSON.stringify(Object.assign(JSON.parse(w.localStorage.getItem("dinaLearnV1")), { stars: 7 })));
  check("tabs switch", (d.querySelector('[data-tab="english"]').click(), !!d.querySelector(".pztab.on")));
  check("no script errors", app.errors.length === 0, app.errors.join(" | "));
  summary();
})();
