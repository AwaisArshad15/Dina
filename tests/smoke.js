const { newApp, check, summary } = require("./helpers");
(async () => {
  const app = await newApp();
  const d = app.d;
  check("no script errors on load", app.errors.length === 0, app.errors.join(" | "));
  check("three mission cards", d.querySelectorAll(".card").length === 3);
  check("subject order and names", Array.from(d.querySelectorAll(".card .tab")).map(e => e.textContent).join("|") === "Science|Social studies|English");
  check("star counter starts at 0", d.querySelector("#stars span").textContent === "0");
  check("guide drawn", !!d.querySelector(".hoop"));
  check("state saved with version 1", JSON.parse(app.w.localStorage.getItem("dinaLearnV1")).v === 1);
  d.querySelector('[data-start="science"]').click();
  check("science start opens the lesson", !!d.querySelector(".stage"));
  d.getElementById("lx").click();
  check("leave returns home", d.querySelectorAll(".card").length === 3);
  check("no errors after navigation", app.errors.length === 0, app.errors.join(" | "));
  summary();
})();
