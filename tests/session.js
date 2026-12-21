const { newApp, check, summary, drive } = require("./helpers");

(async () => {
  const topicOf = (app) => app.dl.TOPICS[0];

  {
    const app = await newApp();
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
    const t = topicOf(app);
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
    check("subjects without content show the not-built page", /not built yet/.test(app.d.getElementById("app").textContent));
  }

  {
    // Social studies opens with the time machine, then lands on the stop.
    const app = await newApp();
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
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
    check("social: stepping out shows the stop page with another destination", /Travel to The Maya/.test(app.d.getElementById("app").textContent));
    app.d.querySelector('[data-go="maya"]').click();
    check("social: another destination opens a new pod", /The Maya/.test(app.d.querySelector(".tm-guide").textContent));
    app.d.getElementById("tx").click();
    check("social: leave returns home without a star", !!app.d.querySelector(".missions") && app.dl.S().stars === 0);
    check("social: no script errors", app.errors.length === 0, app.errors.join(" | "));
  }

  summary();
})();
