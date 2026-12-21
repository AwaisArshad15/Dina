let AC = null;

function audio() {
  if (AC === null) {
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = false; }
  }
  if (AC && AC.state === "suspended") { try { AC.resume(); } catch (e) { /* ignore */ } }
  return AC;
}

function tone(freq, t0, dur, type, gain) {
  if (!S || !S.settings.sound) return;
  const a = audio();
  if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0;
  o.type = type || "sine";
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain || 0.1, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(dur, f0, f1, gain) {
  if (!S || !S.settings.sound) return;
  const a = audio();
  if (!a) return;
  const n = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime;
  src.buffer = buf;
  f.type = "bandpass";
  f.Q.value = 0.8;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f);
  f.connect(g);
  g.connect(a.destination);
  src.start(t);
}

const sfx = {
  clunk: function () { tone(110, 0, 0.18, "square", 0.07); tone(70, 0.04, 0.25, "triangle", 0.12); },
  whoosh: function (dur) { noise(dur, 250, 3200, 0.14); },
  arrive: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.12, 0.5, "sine", 0.08); }); },
  tap: function () { tone(660, 0, 0.06, "triangle", 0.05); },
  good: function () { tone(523, 0, 0.12); tone(659, 0.1, 0.12); tone(784, 0.2, 0.22); },
  nope: function () { tone(220, 0, 0.2, "triangle", 0.07); },
  star: function () { [784, 988, 1175].forEach(function (f, i) { tone(f, i * 0.13, 0.28, "sine", 0.09); }); }
};

function pickVoice() {
  try {
    const vs = window.speechSynthesis.getVoices() || [];
    return vs.filter(function (v) { return v.lang === "en-GB"; })[0] ||
      vs.filter(function (v) { return /^en/.test(v.lang); })[0] || null;
  } catch (e) { return null; }
}

function stopSpeech() {
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
}

function speak(text) {
  stopSpeech();
  if (!S || !S.settings.voice || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  try {
    const u = new window.SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = 0.95;
    const v = pickVoice();
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  } catch (e) { /* ignore */ }
}
