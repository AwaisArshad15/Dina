const APP_BUILD = 103;
const STORE_KEY = "dinaLearnV1";

const SUBJECTS = [
  { id: "science", name: "Science", color: "#2f5fd0", minutes: "5 to 10 min" },
  { id: "social", name: "Social studies", color: "#17856b", minutes: "5 to 10 min" },
  { id: "english", name: "English", color: "#8a4a9e", minutes: "5 to 10 min" }
];

let S = null;
let TODAY_OVERRIDE = null;

function freshState() {
  return { v: 1, build: APP_BUILD, created: Date.now(), stars: 0, topics: {}, days: {}, settings: { voice: true, sound: true } };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const o = JSON.parse(raw);
      if (o && o.v === 1) {
        o.topics = o.topics || {};
        o.days = o.days || {};
        o.resume = o.resume || {}; o.stage = o.stage || {};
        o.settings = Object.assign({ voice: true, sound: true }, o.settings || {});
        return o;
      }
    }
  } catch (e) { /* unreadable storage: start fresh in memory */ }
  return freshState();
}

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(S));
    return true;
  } catch (e) {
    return false;
  }
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function subjectById(id) {
  return SUBJECTS.filter(function (s) { return s.id === id; })[0];
}

let leaveHooks = [];
function onLeave(fn) { leaveHooks.push(fn); }
function show(html) {
  const hooks = leaveHooks; leaveHooks = [];
  hooks.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
  document.getElementById("app").innerHTML = html;
  window.scrollTo(0, 0);
}

function dayKey(d) {
  d = d || new Date();
  const m = d.getMonth() + 1, dd = d.getDate();
  return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (dd < 10 ? "0" : "") + dd;
}

function today() {
  return TODAY_OVERRIDE || dayKey();
}

function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = r[i]; r[i] = r[j]; r[j] = t;
  }
  return r;
}

function reduceMotion() {
  try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  catch (e) { return false; }
}
