// Soft sound for Egypt lessons: gentle river, footsteps and one chime. It follows the Motion switch and the Sound setting, and never breaks a lesson.

let SOFT_ID = null;
let SOFT_T = null;

function softSound(svg, b) {
  try {
    if (SOFT_T) { clearTimeout(SOFT_T); SOFT_T = null; }
    if (SOFT_ID !== "his-egypt" || !motionAllowed() || !S || !S.settings.sound) return;
    const label = ((svg.getAttribute("aria-label") || "") + " " + ((b && b.say) || "")).toLowerCase();
    const walkers = svg.querySelectorAll(".mwalk").length;
    if (/\b(nile|river|boat|sail)/.test(label)) noise(3.2, 220, 420, 0.035);
    if (walkers) for (let i = 0; i < 7; i++) tone(85 + (i % 2) * 12, 0.5 + i * 0.5, 0.09, "triangle", 0.035);
    SOFT_T = setTimeout(function () {
      SOFT_T = null;
      if (svg.isConnected && SOFT_ID === "his-egypt" && motionAllowed()) { tone(784, 0, 0.7, "sine", 0.035); tone(1175, 0.12, 0.7, "sine", 0.02); }
    }, 3600);
  } catch (e) { /* ignore */ }
}
