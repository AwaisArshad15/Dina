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

const BAD_VOICES = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|princess|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;

function voiceScore(v) {
  let sc = 0;
  const id = (v.name || "") + " " + (v.voiceURI || "");
  if (v.lang === "en-GB" || v.lang === "en_GB") sc += 50; else if (/^en[-_]/i.test(v.lang)) sc += 10; else return -1;
  if (/premium/i.test(id)) sc += 40;
  if (/enhanced/i.test(id)) sc += 30;
  if (/siri|natural|neural|online/i.test(id)) sc += 25;
  if (/compact/i.test(id)) sc -= 15;
  if (/daniel|serena|kate|martha|oliver|stephanie|arthur/i.test(id)) sc += 6;
  if (BAD_VOICES.test(v.name || "")) sc -= 100;
  return sc;
}

function rankedVoices() {
  try {
    return (window.speechSynthesis.getVoices() || []).map(function (v) { return { v: v, s: voiceScore(v) }; })
      .filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; }).map(function (x) { return x.v; });
  } catch (e) { return []; }
}

function pickVoice() {
  const vs = rankedVoices();
  const want = S && S.settings && S.settings.voiceName;
  return (want && vs.filter(function (v) { return v.name === want; })[0]) || vs[0] || null;
}

function stopSpeech() {
  speechToken += 1;
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
}

let speechToken = 0;

function splitSentences(text) {
  const parts = String(text).replace(/\s+/g, " ").match(/[^.!?]+[.!?]*/g) || [text];
  return parts.map(function (t) { return t.trim(); }).filter(Boolean);
}

function speak(text) {
  stopSpeech();
  if (!S || !S.settings.voice || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  try {
    const v = pickVoice();
    const token = speechToken;
    splitSentences(text).forEach(function (part) {
      if (token !== speechToken) return;
      const u = new window.SpeechSynthesisUtterance(part);
      u.lang = (v && v.lang) || "en-GB";
      u.rate = 0.92;
      u.pitch = 1.05;
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    });
  } catch (e) { /* ignore */ }
}

function nextVoiceName() {
  const vs = rankedVoices().slice(0, 6);
  if (!vs.length) return null;
  const cur = pickVoice();
  const idx = vs.findIndex(function (v) { return cur && v.name === cur.name; });
  return vs[(idx + 1) % vs.length].name;
}
