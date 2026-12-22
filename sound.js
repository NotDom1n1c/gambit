/* GAMBIT sound: every sound is wood, made with maths. No files. */
"use strict";
const Snd = (() => {
  let ac, out, noise; const st = { vol: .7 };
  function start() {
    if (ac) { if (ac.state === "suspended") ac.resume(); return true; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return false; }
    const c = ac.createDynamicsCompressor(); c.threshold.value = -10; c.ratio.value = 5; out = ac.createGain(); out.connect(c); c.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // a small room, so the wood stands somewhere
    const n = ac.sampleRate * .35, b = ac.createBuffer(2, n, ac.sampleRate); for (let q = 0; q < 2; q++) { const x = b.getChannelData(q); let l = 0; for (let i = 0; i < n; i++) { l += ((Math.random() * 2 - 1) - l) * .35; x[i] = l * Math.exp(-i / n * 7) * (i < 200 ? i / 200 : 1); } }
    const cv = ac.createConvolver(), g = ac.createGain(); cv.buffer = b; g.gain.value = .5; out.connect(cv); cv.connect(g); g.connect(c); return true;
  }
  // one knock of wood: heavy = lower and longer
  function knock(t, vol, size, pan = 0) {
    const p = ac.createStereoPanner(); p.pan.value = pan; p.connect(out); const j = 1 + (Math.random() - .5) * .07;
    [[1, 1, 1], [2.31, .6, .7], [3.87, .34, .5], [5.9, .2, .35]].forEach(([r, a, l]) => {
      const f = 330 / size * r * j, o = ac.createOscillator(), g = ac.createGain(), dec = 1 / (17 + 9e-6 * (6.283 * f) ** 2) * l * 1.5; o.frequency.setValueAtTime(f * 1.05, t); o.frequency.exponentialRampToValueAtTime(f, t + .02);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * a * .55, t + .0012); g.gain.exponentialRampToValueAtTime(.0001, t + Math.max(.02, dec * 6)); o.connect(g); g.connect(p); o.start(t); o.stop(t + .4); });
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = "bandpass"; b.frequency.value = 2600 / size; b.Q.value = .7; g.gain.setValueAtTime(vol * .8, t); g.gain.exponentialRampToValueAtTime(.0001, t + .018 * size); s.connect(b); b.connect(g); g.connect(p); s.start(t, Math.random() * .4, .06);
    const w = ac.createOscillator(), wg = ac.createGain(); w.frequency.setValueAtTime(150 / size, t); w.frequency.exponentialRampToValueAtTime(62, t + .07); wg.gain.setValueAtTime(vol * .5 * size, t); wg.gain.exponentialRampToValueAtTime(.0001, t + .09 * size); w.connect(wg); wg.connect(p); w.start(t); w.stop(t + .2);
  }
  function rub(t, len, vol) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; b.type = "bandpass"; b.frequency.value = 900; b.Q.value = 1.2; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + len * .6); g.gain.linearRampToValueAtTime(.0001, t + len); s.connect(b); b.connect(g); g.connect(out); s.start(t); s.stop(t + len); }
  function tone(t, f, len, vol) { const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); g.connect(out); o.start(t); o.stop(t + len); }
  const S = {
    move: (t, o) => knock(t, .5, o.size || 1, o.pan), slide: (t, o) => rub(t, o.len || .25, .05),
    capture: (t, o) => { knock(t, 1, (o.size || 1) * 1.25, o.pan); knock(t + .016, .6, .8, o.pan); },
    tumble: (t, o) => { for (const [d, v] of [[0, .34], [.13, .24], [.22, .15], [.29, .09], [.34, .05]]) knock(t + d * (.9 + Math.random() * .2), v, .75 + Math.random() * .2, o.pan); },
    bounce: (t, o) => knock(t, Math.min(.5, o.v || .2), .8, o.pan),
    castle: t => { knock(t, .5, 1.1, .1); knock(t + .13, .45, 1.2, -.1); },
    check: t => { knock(t, .6, .9); tone(t + .02, 311, .35, .12); tone(t + .02, 466, .3, .06); },
    mate: t => { knock(t, .9, 1.7); tone(t, 110, 1.4, .16); tone(t, 164.8, 1.2, .1); },
    win: t => [392, 494, 587, 784].forEach((f, i) => tone(t + .25 + i * .09, f, .6, .09)), lose: t => [330, 277, 220].forEach((f, i) => tone(t + .25 + i * .14, f, .7, .09)), draw: t => { tone(t + .2, 330, .6, .08); tone(t + .2, 392, .6, .06); },
    good: t => { tone(t, 659, .18, .08); tone(t + .07, 880, .3, .08); }, bad: t => { tone(t, 196, .25, .1); tone(t + .06, 185, .3, .08); }, tick: t => knock(t, .12, .45), start: t => { for (let i = 0; i < 4; i++) knock(t + i * .055, .18 + i * .05, 1, i * .2 - .3); }
  };
  for (const e of ["pointerdown", "keydown"]) addEventListener(e, start, { passive: true });
  return { play(n, o = {}) { if (!st.vol || !ac || ac.state !== "running") return; out.gain.value = st.vol * st.vol; S[n](ac.currentTime + (o.at || 0) + .004, o); }, set vol(v) { st.vol = v; }, get vol() { return st.vol; }, names: Object.keys(S), start };
})();
