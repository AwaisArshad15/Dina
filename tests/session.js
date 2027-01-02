const { newApp, check, summary, drive } = require("./helpers");

(async () => {
  const topicOf = (app) => app.dl.TOPICS.filter((x) => x.id === "sci4-states")[0];

  {
    const app = await newApp();
    app.dl.only(["sci4-states"]);
    const t = topicOf(app);
    app.d.querySelector('[data-start="science"]').click();
    const seen = drive(app, t, "strong");
    const S = app.dl.S();
    check("strong day 1: finishes on the Done screen", !!app.d.querySelector(".soon"));
    check("strong day 1: all lesson beats and 4 quiz questions played", seen.lessonBeats >= 5 && seen.quizQs === 4 && seen.sortDone);
    check("strong day 1: 3 stars awarded", S.stars === 3, "stars=" + S.stars);
    check("strong day 1: level 1 awaiting a recall check", S.topics[t.id].verify && S.topics[t.id].verify.level === 1);
    app.d.getElementById("home").click();
    const btn = app.d.querySelector('[data-start="science"]');
    check("science shows Done today and is locked", btn.disabled && btn.textContent === "Done today");
    check("other subjects still open", !app.d.querySelector('[data-start="english"]').disabled);
    app.dl.setToday("2099-01-02");
    app.dl.home();
    app.d.querySelector('[data-start="science"]').click();
    check("day 2: starts with a 2-question recall quiz", app.d.querySelector(".lh h2").textContent === "Quick recall");
    const seen2 = drive(app, t, "strong");
    check("day 2: recall answered right moves on to level 2", app.dl.S().topics[t.id].lvl === 2);
    check("day 2: recall ran, then the level 2 lab was played", seen2.recall && seen2.labDone && seen2.lessonBeats >= 5);
    check("strong run: no script errors", app.errors.length === 0, app.errors.join(" | "));
  }

  {
    // Strong player over six days: each level in turn, then the end message.
    const app = await newApp();
    app.dl.only(["sci4-states"]);
    const t = topicOf(app);
    t.levels = t.levels.slice(0, 5); // this block tests the five-level end message; the topic now has 12 levels
    const kinds = {};
    for (let day = 1; day <= 6; day++) {
      app.dl.setToday("2099-02-" + String(day).padStart(2, "0"));
      app.dl.home();
      app.d.querySelector('[data-start="science"]').click();
      const seen = drive(app, t, "strong");
      kinds[day] = seen;
    }
    const S = app.dl.S();
    check("six-day run: finishes all five levels, then shows the end message", /finished every level/.test(app.d.getElementById("app").textContent) && S.topics[t.id].lvl === 6, "lvl=" + S.topics[t.id].lvl);
    check("six-day run: level 3 played predictions, level 4 claims, level 5 the explain game", kinds[3].lessonBeats >= 7 && kinds[4].claimQs === 3 && kinds[5].explainDone);
    check("six-day run: three stars each day for five days", S.stars === 15, "stars=" + S.stars);
    check("six-day run: no script errors", app.errors.length === 0, app.errors.join(" | "));
  }

  {
    const app = await newApp();
    app.dl.only(["sci4-states"]);
    const t = topicOf(app);
    app.d.querySelector('[data-start="science"]').click();
    drive(app, t, "strong");
    app.dl.setToday("2099-01-02");
    app.dl.home();
    app.d.querySelector('[data-start="science"]').click();
    drive(app, t, "weak");
    check("failed recall keeps the child on level 1", app.dl.S().topics[t.id].lvl === 1);
    check("failed recall clears the pending check", app.dl.S().topics[t.id].verify === null);
  }

  {
    const app = await newApp();
    app.dl.only(["sci4-states"]);
    const t = topicOf(app);
    app.d.querySelector('[data-start="science"]').click();
    drive(app, t, "weak");
    const S = app.dl.S();
    check("weak day 1: 1 star for finishing", S.stars === 1, "stars=" + S.stars);
    check("weak day 1: no recall check is set", S.topics[t.id].verify === null);
    check("weak day 1: misconception tags recorded", S.topics[t.id].hist[0].tags.length === 4);
    app.dl.setToday("2099-01-02");
    app.dl.home();
    app.d.querySelector('[data-start="science"]').click();
    check("weak day 2: replays level 1 lesson, no recall", !!app.d.querySelector(".stage") && app.d.querySelector(".lh h2").textContent === "Solids, liquids and gases");
    check("weak run: no script errors", app.errors.length === 0, app.errors.join(" | "));
  }

  {
    const app = await newApp();
    app.d.querySelector('[data-start="english"]').click();
    check("english opens its first topic", app.d.querySelector(".lh h2").textContent === "Fronted adverbials");
  }

  {
    // Science rotates through a group of three topics: one level each, then back to the first.
    const app = await newApp();
    const ids = ["sci4-states", "sci4-changing", "sci4-watercycle"];
    const tp = (id) => app.dl.TOPICS.filter((x) => x.id === id)[0];
    const titles = ["Solids, liquids and gases", "Changing state", "The water cycle"];
    for (let day = 0; day < 4; day++) {
      app.dl.setToday("2099-10-0" + (day + 1));
      app.dl.home();
      app.d.querySelector('[data-start="science"]').click();
      const want = ids[day % 3];
      if (day === 3) check("science group: day 4 starts with a recall check on the first topic", app.d.querySelector(".lh h2").textContent === "Quick recall");
      else check("science group: day " + (day + 1) + " plays " + titles[day % 3], app.d.querySelector(".lh h2").textContent === titles[day % 3]);
      drive(app, tp(want), "strong");
    }
    const SG2 = app.dl.S();
    check("science group: each topic was played once, the first now on level 2", SG2.topics["sci4-states"].lvl === 2 && SG2.topics["sci4-changing"].plays === 1 && SG2.topics["sci4-watercycle"].plays === 1, JSON.stringify(Object.keys(SG2.topics).map((k) => [k, SG2.topics[k].lvl, SG2.topics[k].plays])));
    check("science group: no script errors", app.errors.length === 0, app.errors.join(" | "));
  }

  {
    // Dina can choose her destination.
    const app = await newApp();
    app.d.querySelector('[data-start="social"]').click();
    const pk = app.d.getElementById("pick");
    check("social: the pod lists every stop with lessons as choices", app.d.querySelectorAll("#tma .dest").length === 30);
    check("social: the first stop (deep time) is marked as the chosen destination", /Dinosaurs/.test(app.d.querySelector("#tma .dest.on").textContent));
    app.d.querySelector('#tma [data-go="maya"]').click();
    check("social: choosing the Maya sets the pod destination", /The Maya/.test(app.d.querySelector(".tm-guide").textContent) && /The Maya/.test(app.d.querySelector("#tma .dest.on").textContent));
    check("social: picker: no script errors", app.errors.length === 0, app.errors.join(" | "));
    app.d.querySelector('#tma [data-view="geo"]').click();
    check("geography: the Geography view lists Map skills as step 1 of 2", app.d.querySelectorAll("#tma .dest.geo").length === 24 && /Map skills/.test(app.d.querySelector("#tma .dest.geo").textContent) && /Start here/.test(app.d.querySelector("#tma .dest.geo").textContent));
    app.d.querySelector('#tma [data-geo="geo-mapskills"]').click();
    check("geography: choosing Map skills starts level 1 without the time tunnel", !!app.d.querySelector(".stage") && app.d.querySelector(".lh h2").textContent === "Map skills");
    check("geography: no script errors", app.errors.length === 0, app.errors.join(" | "));
  }
  {
    // Social studies opens with the time machine, then lands on the stop.
    const app = await newApp();
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    ["his-deep", "his-early", "his-skara", "his-bronze-iron", "his-baghdad", "his-russia", "his-japan", "his-china", "his-vikings", "his-anglosaxon", "his-benin", "his-normans", "his-castles", "his-magna", "his-roses", "his-tudors", "his-stuarts", "his-victorians", "his-crime", "his-leisure", "his-battleofbritain", "his-greece", "his-rome", "his-inca", "his-aztec"].forEach((id) => { app.dl.S().topics[id] = { lvl: app.dl.TOPICS.filter((x) => x.id === id)[0].levels.length + 1, verify: null, plays: 0, hist: [] }; });
    app.d.querySelector('[data-start="social"]').click();
    check("social: opens the time machine pod with a lever", !!app.d.getElementById("pod") && !!app.d.getElementById("lever"));
    check("social: the pod shows the stop to travel to", /Ancient Egypt/.test(app.d.querySelector(".tm-guide").textContent));
    app.d.getElementById("lever").dispatchEvent(new app.w.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await wait(1700);
    check("social: the lever starts the time tunnel with a gauge", !!app.d.getElementById("tmk") && !!app.d.getElementById("ty"));
    app.d.getElementById("tsk").click();
    check("social: skip lands the globe and shows the place", /Giza, Egypt/.test(app.d.getElementById("tpl").textContent));
    check("social: arrival offers a step out button", !!app.d.getElementById("tgo"));
    app.d.getElementById("tgo").click();
    const eg = app.dl.TOPICS.filter((x) => x.id === "his-egypt")[0];
    check("social: stepping out starts Egypt level 1", !!app.d.querySelector(".stage") && app.d.querySelector(".lh h2").textContent === "Ancient Egypt");
    const seenE = drive(app, eg, "strong");
    const SE = app.dl.S();
    check("egypt day 1: all lesson beats, the explain game and 5 quiz questions played", seenE.lessonBeats >= 8 && seenE.explainDone && seenE.quizQs === 5, JSON.stringify(seenE));
    check("egypt day 1: 3 stars and a recall check set", SE.stars === 3 && SE.topics["his-egypt"].verify && SE.topics["his-egypt"].verify.level === 1);
    app.d.getElementById("home").click();
    const sb = app.d.querySelector('[data-start="social"]');
    check("egypt day 1: social studies shows Done today", sb.disabled && sb.textContent === "Done today");
    const seenDays = {};
    for (let day = 2; day <= 6; day++) {
      app.dl.setToday("2099-03-0" + day);
      app.dl.home();
      app.d.querySelector('[data-start="social"]').click();
      app.d.getElementById("lever").dispatchEvent(new app.w.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      await wait(1700);
      app.d.getElementById("tsk").click();
      app.d.getElementById("tgo").click();
      if (day === 2) check("egypt day 2: starts with a quick recall quiz", app.d.querySelector(".lh h2").textContent === "Quick recall");
      seenDays[day] = drive(app, eg, "strong");
    }
    const SF = app.dl.S();
    check("egypt six days: level 2 sorted the seasons, level 3 predicted, level 4 checked claims, level 5 joined it up", seenDays[2].sortDone && seenDays[3].lessonBeats >= 5 && seenDays[4].claimQs === 3 && seenDays[5].explainDone, JSON.stringify(seenDays));
    check("egypt six days: five levels passed and level 6 played (Egypt has 12 levels, so no end page yet)", SF.topics["his-egypt"].lvl === 6, "lvl=" + SF.topics["his-egypt"].lvl);
    check("egypt six days: three stars each day for six days", SF.stars === 18, "stars=" + SF.stars);
    SF.topics["his-egypt"].lvl = eg.levels.length + 1; SF.topics["his-egypt"].verify = null; // the later levels are covered by tests/content.js and tests/motion.py
    (app.d.getElementById("back") || app.d.getElementById("home")).click();
    const rest = [
      { id: "his-indus", title: "The Indus Valley", month: "04", long: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 5 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-sumer", title: "Ancient Sumer", month: "05", long: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 4 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-shang", title: "Shang China", month: "06", long: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 4 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-maya", title: "The Maya", month: "07", long: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 6 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-early", title: "Early humans", month: "09", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-rome", title: "Ancient Rome", month: "10", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-inca", title: "The Incas", month: "11", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-greece", title: "Ancient Greece", month: "12", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-aztec", title: "The Aztecs", month: "01", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-deep", title: "Dinosaurs and deep time", month: "02", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-skara", title: "Skara Brae", month: "08", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-bronze-iron", title: "Bronze and Iron Age Britain", year: "2098", month: "01", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-baghdad", title: "Abbasid Baghdad", year: "2098", month: "02", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-benin", title: "The Kingdom of Benin", year: "2098", month: "03", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-anglosaxon", title: "The Anglo-Saxons", year: "2098", month: "04", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-vikings", title: "The Vikings", year: "2098", month: "05", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-china", title: "Zhou to Han China", year: "2098", month: "06", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-japan", title: "Early Japan", year: "2098", month: "07", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-russia", title: "Russia: Rus to Catherine", year: "2098", month: "08", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-normans", title: "The Norman Conquest", year: "2098", month: "09", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-castles", title: "Castles", year: "2098", month: "10", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-magna", title: "Magna Carta and King John", year: "2098", month: "11", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-roses", title: "The Wars of the Roses", year: "2098", month: "12", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-tudors", title: "The Tudors", year: "2100", month: "01", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-stuarts", title: "The Stuarts and the Civil War", year: "2100", month: "02", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-victorians", title: "Victorian Britain and the Industrial Revolution", year: "2100", month: "03", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-crime", title: "Crime and punishment", year: "2100", month: "04", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-leisure", title: "Leisure in the 20th century", year: "2100", month: "05", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone },
      { id: "his-battleofbritain", title: "The Battle of Britain", year: "2100", month: "06", long: true, reset: true, gates: (n) => n[2].sortDone && n[3].lessonBeats >= 3 && n[4].claimQs === 3 && n[5].explainDone }
    ];
    let expectStars = 18;
    for (const r of rest) {
      const tp = app.dl.TOPICS.filter((x) => x.id === r.id)[0];
      const seen = {};
      if (r.reset) app.dl.S().topics[r.id] = { lvl: 1, verify: null, plays: 0, hist: [] };
      for (let day = 1; day <= 6; day++) {
        app.dl.setToday((r.year || "2099") + "-" + r.month + "-0" + day);
        app.dl.home();
        app.d.querySelector('[data-start="social"]').click();
        if (day === 1) check("social: the next stop is " + r.title, app.d.querySelector(".tm-guide").textContent.indexOf(r.title) >= 0);
        app.d.getElementById("lever").dispatchEvent(new app.w.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        await wait(1700);
        app.d.getElementById("tsk").click();
        app.d.getElementById("tgo").click();
        if (day === 1) check(r.id + " day 1: starts level 1", app.d.querySelector(".lh h2").textContent === r.title);
        seen[day] = drive(app, tp, "strong");
      }
      const SR = app.dl.S();
      expectStars += r.long ? 18 : 15;
      check(r.id + " six days: sort, predict, claims and join-up all played", r.gates(seen), JSON.stringify(seen));
      if (r.long) check(r.id + " six days: five levels passed and level 6 played (a longer topic, so no end page yet)", SR.topics[r.id].lvl === 6, "lvl=" + SR.topics[r.id].lvl);
      else check(r.id + " six days: all five levels finished and the end page shows", SR.topics[r.id].lvl === 6 && /finished every level/.test(app.d.getElementById("app").textContent), "lvl=" + SR.topics[r.id].lvl);
      check(r.id + " six days: stars add up", SR.stars === expectStars, "stars=" + SR.stars + " want " + expectStars);
      if (r.long) { SR.topics[r.id].lvl = tp.levels.length + 1; SR.topics[r.id].verify = null; }
      (app.d.getElementById("back") || app.d.getElementById("home")).click();
    }
    // English: Year 4 grammar topic, five levels over six days.
    const ef = app.dl.TOPICS.filter((x) => x.id === "eng4-fronted")[0];
    const seenF = {};
    for (let day = 1; day <= 6; day++) {
      app.dl.setToday("2099-08-0" + day);
      app.dl.home();
      app.d.querySelector('[data-start="english"]').click();
      if (day === 1) check("english day 1: starts level 1 of fronted adverbials", app.d.querySelector(".lh h2").textContent === "Fronted adverbials");
      seenF[day] = drive(app, ef, "strong");
    }
    const SG = app.dl.S();
    check("english six days: sentences built on level 2 and level 5", seenF[2].buildRounds === 3 && seenF[5].buildRounds === 3, JSON.stringify(seenF));
    check("english six days: five levels passed and level 6 played (a longer topic)", SG.topics["eng4-fronted"].lvl === 6, "lvl=" + SG.topics["eng4-fronted"].lvl);
    app.dl.TOPICS.filter((x) => x.subject === "english" && x.id !== "eng4-prefixes").forEach((x) => { SG.topics[x.id] = { lvl: x.levels.length + 1, verify: null, plays: 0, hist: [] }; });
    const ep = app.dl.TOPICS.filter((x) => x.id === "eng4-prefixes")[0];
    const seenP = {};
    for (let day = 1; day <= 6; day++) {
      app.dl.setToday("2099-09-0" + day);
      app.dl.home();
      app.d.querySelector('[data-start="english"]').click();
      if (day === 1) check("english: with the other topics done the next topic is prefixes", app.d.querySelector(".lh h2").textContent === "Prefixes change meaning");
      seenP[day] = drive(app, ep, "strong");
    }
    check("english prefixes six days: words built on levels 2 and 5, all five levels finished", seenP[2].buildRounds === 3 && seenP[5].buildRounds === 4 && app.dl.S().topics["eng4-prefixes"].lvl === 6, JSON.stringify(seenP));
    const weakApp = await newApp();
    weakApp.d.querySelector('[data-start="english"]').click();
    const wk = drive(weakApp, weakApp.dl.TOPICS.filter((x) => x.id === "eng4-fronted")[0], "weak");
    check("english weak player: wrong tiles are refused and the round still finishes", wk.quizQs === 5, JSON.stringify(wk));
    app.d.getElementById("back").click();
    app.dl.STOPS.push(Object.assign({}, app.dl.STOPS.filter((x) => x.id === "maya")[0], { id: "teststop", topic: undefined, title: "Test stop" }));
    app.dl.travel("teststop");
    app.d.getElementById("lever").dispatchEvent(new app.w.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await wait(1700);
    app.d.getElementById("tsk").click();
    app.d.getElementById("tgo").click();
    check("social: a stop with no lessons yet shows the holding page", /still being written/.test(app.d.getElementById("app").textContent) && /Travel to Ancient Egypt/.test(app.d.getElementById("app").textContent));
    app.dl.STOPS.pop();
    app.d.getElementById("back").click();
    check("social: no script errors", app.errors.length === 0, app.errors.join(" | "));
  }

  summary();
})();
