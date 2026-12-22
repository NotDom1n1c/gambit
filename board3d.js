/* The 3D board. Sits on top of a normal Board(): it reads the same state and sends the same clicks. */
import * as THREE from './lib/three.module.js';
import { makeSet, wood, HEIGHT, WEIGHT } from './pieces3d.js';
const V3 = THREE.Vector3, Q4 = THREE.Quaternion, UP = new V3(0, 1, 0), clamp = (v, a, b) => v < a ? a : v > b ? b : v, X = i => (i & 7) - 3.5, Z = i => (i >> 3) - 3.5, TABLE = -.34, G = 24;
const snd = (n, o) => window.Snd && Snd.play(n, o), sm = t => t * t * (3 - 2 * t), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let R, S, cam, key, geo, matW, matB, topM, frameM, coord, host = null, api = null, B = null, box, tex = new Uint8Array(256), texT, raf = 0, last = 0, W = 1, H = 1;
let at = new Array(64).fill(null), all = [], fallen = [], jobs = [], chips, chipD = [], shake = 0, view = { a: 0, e: .92, ta: 0, te: .92 }, drag = null, kingFall = null, rattle = [], hover = -1, dead = false;

function init() {
  R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.3; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  R.domElement.className = 'b3d'; R.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; api && api.set3D(false); });
  S = new THREE.Scene(); S.background = new THREE.Color('#100f0c'); S.fog = new THREE.Fog('#100f0c', 23, 44); cam = new THREE.PerspectiveCamera(30, 1, 1, 60);
  const e = new THREE.Scene(), pan = (w, h, x, y, z, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
  e.add(new THREE.Mesh(new THREE.SphereGeometry(20, 16, 10), new THREE.MeshBasicMaterial({ color: '#1a1712', side: 1 }))); pan(6, 3, -4, 8, -3, '#ffe9c8', 8); pan(2, 6, 9, 4, 2, '#cfdcea', 2.4); pan(2, 5, -9, 3, 3, '#e9c98f', 2); pan(10, 1.5, 0, 4, -10, '#ffe2b8', 2.2);
  const pm = new THREE.PMREMGenerator(R); S.environment = pm.fromScene(e, .03).texture; pm.dispose(); S.environmentIntensity = .62;
  key = new THREE.DirectionalLight('#ffe8c6', 3); key.position.set(-5, 11, -3.5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0005; key.shadow.normalBias = .02; key.shadow.radius = 5; Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 2, far: 24 }); S.add(key);
  const f = new THREE.DirectionalLight('#b9cbe0', .7); f.position.set(6, 5, 6); S.add(f);
  geo = makeSet(); matW = wood('#ecd5a4', '#cfa468', .42, .8); matB = wood('#33211a', '#140b08', .34, 1);
  // squares: colours, grain, inlay lines and all marks in one material
  texT = new THREE.DataTexture(tex, 8, 8); texT.needsUpdate = true;
  topM = new THREE.MeshPhysicalMaterial({ roughness: .46, clearcoat: .35, clearcoatRoughness: .3 }); topM.userData = { l: { value: new THREE.Color('#e8dfc5') }, d: { value: new THREE.Color('#4e6b45') }, t: { value: 0 } };
  topM.onBeforeCompile = s => { s.uniforms.uL = topM.userData.l; s.uniforms.uD = topM.userData.d; s.uniforms.uT = topM.userData.t; s.uniforms.uM = { value: texT };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB=vec2(position.x+4.,4.-position.y);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vB; uniform vec3 uL,uD; uniform float uT; uniform sampler2D uM; float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`)
      .replace('#include <color_fragment>', `vec2 c=floor(vB), f=fract(vB); float dk=mod(c.x+c.y,2.); vec2 g=(dk>.5?f.yx:f)+c*7.3; float w=n2(g*vec2(2.2,46.))*.55+n2(g*vec2(5.,130.))*.25+n2(g*vec2(1.2,9.))*.35;
        vec3 col=mix(uL,uD,dk); col*=col; col=mix(uL,uD,dk)*(.78+.34*w)*(.95+.1*h2(c)); vec2 a=abs(f-.5); float ed=max(a.x,a.y); vec4 m=texture2D(uM,(c+.5)/8.);
        col=mix(col,vec3(.62,.5,.12),m.r*.5); col=mix(col,vec3(.78,.62,.13),m.g*.62); float r=length(f-.5); float aa=fwidth(r)+.002;
        if(m.b>.7) col=mix(col,vec3(.03,.035,.02),(smoothstep(.36-aa,.36,r)-smoothstep(.44,.44+aa,r))*.62); else if(m.b>.2) col=mix(col,vec3(.03,.035,.02),(1.-smoothstep(.13,.13+aa,r))*.6);
        col=mix(col,vec3(.72,.05,.02),m.a*exp(-r*r*5.)*(.8+.2*sin(uT*5.))); col*=1.-.55*smoothstep(.492,.4985,ed); diffuseColor.rgb=col;`); };
  const top = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), topM); top.rotation.x = -Math.PI / 2; top.receiveShadow = true; S.add(top);
  const sh = new THREE.Shape(); const rr = (p, a, r) => { p.moveTo(-a + r, -a); p.lineTo(a - r, -a); p.quadraticCurveTo(a, -a, a, -a + r); p.lineTo(a, a - r); p.quadraticCurveTo(a, a, a - r, a); p.lineTo(-a + r, a); p.quadraticCurveTo(-a, a, -a, a - r); p.lineTo(-a, -a + r); p.quadraticCurveTo(-a, -a, -a + r, -a); }; rr(sh, 4.5, .08); const ho = new THREE.Path(); rr(ho, 4.0, .001); sh.holes.push(ho);
  frameM = wood('#4a2a19', '#26130b', .4, 1); frameM.onBeforeCompile = (o => s => { o(s); s.fragmentShader = s.fragmentShader.replace('vec3 q=vO;', 'vec3 q=vO.xzy*.35;').replace('*=.72+.28*low', '*=1.'); })(frameM.onBeforeCompile);
  const fr = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .26, bevelEnabled: true, bevelThickness: .035, bevelSize: .035, bevelSegments: 3, curveSegments: 6 }), frameM); fr.rotation.x = -Math.PI / 2; fr.position.y = -.285; fr.castShadow = fr.receiveShadow = true; S.add(fr);
  const line = new THREE.Mesh(new THREE.RingGeometry(1, 1.006, 4), new THREE.MeshStandardMaterial({ color: '#c9a45c', metalness: 1, roughness: .35 })); line.scale.setScalar(4.09 * Math.SQRT2); line.rotation.set(-Math.PI / 2, 0, Math.PI / 4); line.position.y = .0125; S.add(line);
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; coord = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 })); coord.material.map.colorSpace = THREE.SRGBColorSpace; coord.material.map.anisotropy = 8; coord.rotation.x = -Math.PI / 2; coord.position.y = .0135; coord.userData.cv = cv; S.add(coord);
  const tm = new THREE.MeshStandardMaterial({ color: '#8a6748', roughness: .6 }); tm.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB=position.xy;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vB; float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}').replace('#include <color_fragment>', 'float pl=floor(vB.y/2.6+.5); float w=n2(vec2(vB.x*.6+pl*9.,vB.y*17.))*.6+n2(vec2(vB.x*2.,vB.y*60.))*.4; diffuseColor.rgb*=.55+.8*w; diffuseColor.rgb*=1.-.7*smoothstep(.492,.4985,abs(fract(vB.y/2.6+.5)-.5)+.0); diffuseColor.rgb*=exp(-dot(vB,vB)*.008);'); };
  const tb = new THREE.Mesh(new THREE.PlaneGeometry(50, 50), tm); tb.rotation.x = -Math.PI / 2; tb.position.y = TABLE; tb.receiveShadow = true; S.add(tb);
  chips = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(.045).scale(1, .35, 2), new THREE.MeshStandardMaterial({ roughness: .7 }), 90); chips.count = 0; chips.frustumCulled = false; chips.castShadow = true; chips.setColorAt(0, new THREE.Color('#fff')); S.add(chips);
  const c = R.domElement; c.addEventListener('pointerdown', down); c.addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up); c.addEventListener('pointerleave', () => { if (!drag) setHover(-1); });
  c.addEventListener('contextmenu', ev => ev.preventDefault()); new ResizeObserver(size).observe(box = document.createElement('div')); box.className = 'b3d-box'; box.appendChild(c);
}
function letters(f) { const cv = coord.userData.cv, g = cv.getContext('2d'), u = 1024 / 9; g.clearRect(0, 0, 1024, 1024); g.fillStyle = '#c9a45c'; g.font = '700 27px "Bodoni Moda",Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const put = (t, x, y) => { g.save(); g.translate(x, y); if (f) g.rotate(Math.PI); g.fillText(t, 0, 0); g.restore(); };
  for (let i = 0; i < 8; i++) { put('abcdefgh'[i], (i + 1) * u, f ? .27 * u : 8.74 * u); put(String(8 - i), f ? 8.74 * u : .27 * u, (i + 1) * u); } coord.material.map.needsUpdate = true; }
function size() { if (!host) return; W = box.clientWidth; H = box.clientHeight; if (!W || !H) return; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); wake(); }
function place() { const a = view.a + (B && B.flipped ? Math.PI : 0), e = view.e, d = (e > 1.3 ? 19.2 : 19) * Math.max(1, .98 / cam.aspect), t = new V3(0, -.1, 0), n = performance.now(), k = shake * .1; cam.position.set(Math.sin(a) * Math.cos(e) * d + Math.sin(n * .09) * k, Math.sin(e) * d + Math.sin(n * .13) * k, Math.cos(a) * Math.cos(e) * d); t.addScaledVector(new V3(Math.sin(a), 0, Math.cos(a)), .62 * (1.5 - e)); cam.lookAt(t); }

/* ---------- pieces ---------- */
function spawn(pc, i) { const t = pc.toLowerCase(), wh = pc !== t, m = new THREE.Mesh(geo[t], wh ? matW : matB); m.castShadow = m.receiveShadow = true; const o = { m, t, wh, pc, i, base: new Q4().setFromAxisAngle(UP, wh ? 0 : Math.PI), r: (Math.random() - .5) * .12 }; o.base.multiply(new Q4().setFromAxisAngle(UP, o.r)); home(o, i); S.add(m); all.push(o); return o; }
function home(o, i) { o.i = i; o.m.position.set(X(i), 0, Z(i)); o.m.quaternion.copy(o.base); }
function drop(o) { S.remove(o.m); all = all.filter(x => x !== o); fallen = fallen.filter(x => x !== o); }
function setPiece(o, pc) { o.pc = pc; o.t = pc.toLowerCase(); o.m.geometry = geo[o.t]; }
function flush() { const j = jobs; jobs = []; for (const x of j) x.end(); for (const o of all) if (!o.out && o.i >= 0) home(o, o.i); }

/* ---------- a move ---------- */
const STYLE = {
  // each returns [forward 0..1, height, lean forward, turn, sideways] at time u, and the moment of the hit
  p: { T: .62, hit: .6, f: u => { const b = u < .34 ? -.16 * sm(u / .34) : -.16 + 1.16 * Math.pow(clamp((u - .34) / .3, 0, 1), 1.7); return [b, .22 * Math.sin(Math.PI * clamp(u * 1.1, 0, 1)), u < .34 ? -.3 * sm(u / .34) : (.75 * Math.sin(Math.PI * clamp((u - .34) / .66, 0, 1)) - .3 * (1 - clamp((u - .34) / .2, 0, 1))), 0, 0]; } },
  n: { T: .82, hit: .7, f: u => { const k = clamp(u / .7, 0, 1); return [sm(clamp(k * 1.05 - .02, 0, 1)), u < .7 ? 2.35 * (4 * k * (1 - k)) * (1 - .25 * k) : -.04 * Math.sin((u - .7) / .3 * Math.PI), u < .7 ? -.5 * Math.cos(k * Math.PI) * Math.sin(k * Math.PI) - .25 * Math.sin(k * Math.PI) : 0, 0, 0]; } },
  b: { T: .66, hit: .64, f: u => { const k = clamp(u / .7, 0, 1); return [Math.pow(k, 1.9), .1 * Math.sin(Math.PI * k), .12 * Math.sin(Math.PI * k), 0, .55 * Math.sin(Math.PI * Math.pow(k, 1.3))]; }, roll: u => .62 * Math.sin(Math.PI * clamp(u / .86, 0, 1)) },
  r: { T: .74, hit: .6, f: u => { const b = u < .3 ? -.13 * sm(u / .3) : u < .62 ? -.13 + 1.28 * Math.pow((u - .3) / .32, 2.4) : 1.15 - .15 * sm((u - .62) / .38); return [b, .015, u < .3 ? -.13 * sm(u / .3) : .2 * Math.sin(Math.PI * clamp((u - .3) / .5, 0, 1)), 0, 0]; } },
  q: { T: .86, hit: .66, f: u => { const k = clamp(u / .72, 0, 1); return [sm(k), .95 * Math.sin(Math.PI * Math.pow(k, .75)), .3 * Math.sin(Math.PI * k), Math.PI * 6 * (1 - Math.pow(1 - clamp(u / .95, 0, 1), 2.2)), 0]; } },
  k: { T: .95, hit: .5, f: u => { const k = clamp(u / .85, 0, 1); return [sm(k), .04 * Math.abs(Math.sin(k * Math.PI * 3)), .1 * Math.sin(Math.PI * k), .1 * Math.sin(k * Math.PI * 4), 0]; } }
};
function go(o, i, vic, done) {
  const p0 = o.m.position.clone(), p1 = new V3(X(i), 0, Z(i)), d = p1.clone().sub(p0).setY(0), len = d.length() || .001, dir = d.clone().divideScalar(len), side = new V3(-dir.z, 0, dir.x), dragged = o.free; o.free = false; at[i] = o; o.i = i;
  const quick = dragged && !vic, st = vic && !dragged ? STYLE[o.t] : null, T = (st ? st.T + Math.min(.16, len * .025) : quick ? .13 : dragged ? .16 : .24 + Math.min(.2, len * .035)) / (api.pace || 1); let t = 0, hit = false; const w = WEIGHT[o.t], q0 = o.m.quaternion.clone(), pan = clamp(p1.x / 6, -.7, .7) * (B.flipped ? -1 : 1);
  if (!st && !quick && (o.t === 'r' || o.t === 'b' || o.t === 'q') && len > 2) snd('slide', { len: T });
  const strike = () => { if (hit) return; hit = true; shake = Math.max(shake, vic ? w * (o.t === 'n' ? 1.25 : 1) : .06); snd(vic ? 'capture' : 'move', { size: .75 + w * .5, pan }); jolt(p1, vic ? .16 * w : .025, o); if (vic) launch(vic, dragged ? new V3(vic.m.position.x < 0 ? -1 : 1, 0, .2) : dir, o); };
  jobs.push({ step(dt) { t += dt; const u = clamp(t / T, 0, 1);
      if (st) { const [f, h, lean, turn, sd] = st.f(u); o.m.position.copy(p0).addScaledVector(dir, f * len).addScaledVector(side, sd * Math.min(1, len * .4)).setY(Math.max(-.05, h * (o.t === 'n' ? 1 : Math.min(1, .5 + len * .2)))); o.m.quaternion.setFromAxisAngle(side, -lean).multiply(new Q4().setFromAxisAngle(dir, st.roll ? st.roll(u) : 0)).multiply(new Q4().setFromAxisAngle(UP, turn)).multiply(o.base); if (u >= st.hit) strike(); }
      else { const k = sm(u); o.m.position.copy(p0).lerp(p1, k); o.m.position.y = dragged ? p0.y * (1 - u * u) : Math.sin(Math.PI * k) * (o.t === 'n' ? 1.5 : .28 + len * .03); o.m.quaternion.copy(q0).slerp(o.base, k); if (!dragged) o.m.quaternion.premultiply(new Q4().setFromAxisAngle(side, -.16 * Math.sin(Math.PI * k))); if (u >= .97 || (vic && u > .6)) strike(); }
      if (u >= 1) { this.end(); return true; } }, end() { strike(); if (o.i === i) home(o, i); done && done(); } });
}
function jolt(p, a, not) { for (const o of all) { if (o === not || o.out || o.i < 0) continue; const d = Math.hypot(X(o.i) - p.x, Z(o.i) - p.z), v = a * Math.exp(-d * .55); if (v > .004) rattle.push({ o, v, t: -d * .018, ax: new V3(Z(o.i) - p.z, 0, -(X(o.i) - p.x)).normalize() }); } }
function launch(o, dir, by) {                           // the beaten piece flies off and lands beside the board
  o.out = true; o.i = -1; const p = o.m.position, h = HEIGHT[o.t], s = Math.abs(dir.x) > .25 ? Math.sign(dir.x) : (p.x === 0 ? 1 : Math.sign(p.x)) * (Math.random() < .85 ? 1 : -1), tx = s * (5.1 + Math.random() * .5), n = fallen.filter(f => Math.sign(f.m.position.x) === s).length, far = B.flipped ? -1 : 1, tz = -far * (3.6 - (n % 8) * .72 + (Math.random() - .5) * .3), tall = by.t === 'k' ? .62 : .78 + Math.random() * .1;
  o.v = new V3((tx - p.x) / tall * .92, G * tall / 2 - .4, (tz - p.z) / tall * .92); if (by.t === 'q') o.v.applyAxisAngle(UP, .12); const ax = new V3(dir.z, 0, -dir.x); o.w = ax.multiplyScalar(by.t === 'k' ? 5 : 8 + Math.random() * 6).add(new V3(0, (Math.random() - .5) * 7, 0)); o.c = new V3(0, h * .36, 0); o.h = h; o.rest = 0; o.kn = 0; fallen.push(o);
  const c = o.wh ? '#e2c48c' : '#4a3025', k = Math.round(9 + 12 * WEIGHT[by.t]); for (let i = 0; i < k && chipD.length < 90; i++) chipD.push({ p: new V3(p.x, h * (.2 + Math.random() * .6), p.z), v: new V3(dir.x * 3 + (Math.random() - .5) * 6, 2 + Math.random() * 5, dir.z * 3 + (Math.random() - .5) * 6), r: new V3(Math.random() * 6, Math.random() * 6, 0), c: new THREE.Color(c), t: 0, s: .5 + Math.random() }); if (navigator.vibrate && api.buzz) navigator.vibrate(12);
}
const ground = (x, z) => Math.abs(x) < 4.53 && Math.abs(z) < 4.53 ? (Math.abs(x) < 4 && Math.abs(z) < 4 ? 0 : .01) : TABLE, PTS = []; for (let i = 0; i < 8; i++) PTS.push([Math.cos(i * .785) * .385, 0, Math.sin(i * .785) * .385]); for (let i = 0; i < 4; i++) PTS.push([Math.cos(i * 1.57) * .15, 1, Math.sin(i * 1.57) * .15]);
const _a = new V3(), _b = new V3(), _c = new V3(), _q = new Q4();
function tumble(o, dt) {                                // small rigid body: a few points of the piece knock against board and table
  const m = o.m; o.v.y -= G * dt; const cw = _c.copy(o.c).applyQuaternion(m.quaternion).add(m.position); cw.addScaledVector(o.v, dt); const wl = o.w.length(); if (wl > 1e-4) m.quaternion.premultiply(_q.setFromAxisAngle(_a.copy(o.w).divideScalar(wl), wl * dt)).normalize();
  const inv = 1 / (o.h * o.h * .13 + .02); let hit = 0;
  for (let k = 0; k < PTS.length; k++) { const q = PTS[k]; _a.set(q[0], q[1] * o.h, q[2]).sub(o.c).applyQuaternion(m.quaternion); const y = cw.y + _a.y, g = ground(cw.x + _a.x, cw.z + _a.z); if (y > g) continue; if (g - y > .2 && g > TABLE) { o.v.x += Math.sign(cw.x) * 6 * dt; continue; }
    cw.y += (g - y) * .45; _b.crossVectors(o.w, _a).add(o.v); const vn = _b.y; if (vn < 0) { const e = vn < -1.2 ? .32 : 0, j = -(1 + e) * vn / (1 + (_a.x * _a.x + _a.z * _a.z) * inv); if (j > hit) hit = j; o.v.y += j; o.w.x += -_a.z * j * inv; o.w.z += _a.x * j * inv;
      const vt = Math.hypot(_b.x, _b.z); if (vt > .001) { const jt = Math.min(vt * .45, .38 * j + .012), jx = -_b.x / vt * jt, jz = -_b.z / vt * jt; o.v.x += jx; o.v.z += jz; o.w.x += _a.y * jz * inv; o.w.y += (_a.z * jx - _a.x * jz) * inv; o.w.z += -_a.y * jx * inv; } } }
  if (hit > 1 && o.kn < 5) { snd('bounce', { v: hit * .055, pan: clamp(cw.x / 6, -.7, .7) }); o.kn++; }
  if (hit) { o.w.multiplyScalar(1 - 1.6 * dt); o.v.x *= 1 - 1.2 * dt; o.v.z *= 1 - 1.2 * dt; }
  const s = Math.sign(cw.x) || 1; if (Math.abs(cw.x) > 5.85) { cw.x = s * 5.85; o.v.x *= -.3; } if (cw.y < .5 && Math.abs(cw.x) > 4 && Math.abs(cw.x) < 4.86) { o.v.x += s * 14 * dt; } if (Math.abs(cw.z) > 4.6) { cw.z = Math.sign(cw.z) * 4.6; o.v.z *= -.3; }
  for (const f of fallen) if (f !== o && f.rest >= 0) { _b.copy(f.c).applyQuaternion(f.m.quaternion).add(f.m.position); const dx = cw.x - _b.x, dz = cw.z - _b.z, d = Math.hypot(dx, dz); if (d < .62 && Math.abs(cw.y - _b.y) < .5) { const z = (.62 - d) * 5 * dt / (d + .05); cw.x += dx * z; cw.z += (dz + .05) * z; } }
  m.position.copy(cw).sub(_a.copy(o.c).applyQuaternion(m.quaternion));
  if (hit && o.v.length() < .35 && o.w.length() < .9) { o.rest += dt; if (o.rest > .3) o.still = true; } else o.rest = 0; o.age = (o.age || 0) + dt; if (o.age > 5) o.still = true;
}

/* ---------- state from the board ---------- */
function sync(s) {
  if (dead) return; const g = s.game, nb = g ? g.board : null; if (!nb) { flush(); all.slice().forEach(drop); at.fill(null); marks(s); return; }
  if (all.length && s.flipped !== sync.f) { letters(s.flipped); } if (sync.f === undefined) letters(s.flipped); sync.f = s.flipped;
  let diff = 0; for (let i = 0; i < 64; i++) if ((at[i] ? at[i].pc : null) !== nb[i]) diff++;
  if (diff) {
    const L = s.last, a = L && at[L[0]], tgt = L && nb[L[1]], ok = a && diff <= 4 && !nb[L[0]] && tgt && (a.wh === (tgt < 'a')) && (a.pc === tgt || a.t === 'p');
    if (ok && !calm) { flush(); let vic = at[L[1]]; if (!vic && a.t === 'p' && (L[0] & 7) !== (L[1] & 7)) { const e = (L[0] & 56) | (L[1] & 7); vic = at[e]; if (vic) at[e] = null; }
      at[L[0]] = null; const pr = a.pc !== tgt; if (pr) a.pc = tgt; go(a, L[1], vic, pr ? () => { setPiece(a, tgt); a.i >= 0 && grow(a); } : null);
      if (a.t === 'k' && Math.abs((L[0] & 7) - (L[1] & 7)) === 2 && !vic) { const r = L[0] & 56, f = (L[1] & 7) === 6 ? r + 7 : r, t = (L[1] & 7) === 6 ? r + 5 : r + 3, k = at[f]; if (k) { at[f] = null; setTimeout(() => { if (k.i === f || at[t] === k) { } }, 0); go(k, t, null); } }
      if (kingFall) { kingFall = null; } }
    else flush();
    const list = nb.filter(Boolean).length; if (!ok && list >= 30) fallen.slice().forEach(drop);
    for (let i = 0; i < 64; i++) { const o = at[i]; if (o && o.pc !== nb[i]) { at[i] = null; drop(o); } if (!at[i] && nb[i]) at[i] = spawn(nb[i], i); }
    if (!ok) { const need = 32 - list; while (fallen.length > Math.max(0, need)) drop(fallen[0]); kingFall = null; for (const o of all) if (!o.out && o.i >= 0) home(o, o.i); }
  }
  marks(s); wake();
}
function grow(o) { let t = 0; jobs.push({ step(dt) { t += dt; const u = clamp(t / .45, 0, 1); o.m.scale.set(1, .25 + .75 * (1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2)), 1); o.m.quaternion.setFromAxisAngle(UP, (1 - sm(u)) * 5).multiply(o.base); if (u >= 1) { this.end(); return true; } }, end() { o.m.scale.set(1, 1, 1); } }); }
function marks(s) { tex.fill(0); const g = s.game; if (g) { for (let i = 0; i < 64; i++) { const k = i * 4, x = s.extra[i]; if (s.last && (s.last[0] === i || s.last[1] === i)) tex[k] = 255; if (s.sel === i || x) tex[k + 1] = 255; } for (const m of s.targets) tex[m.t * 4 + 2] = g.board[m.t] ? 255 : 128; if (g.inCheck(g.turn)) { const q = g.kingSq(g.turn); if (q >= 0) tex[q * 4 + 3] = 255; } } texT.needsUpdate = true; wake(); }
/* the beaten king tips over */
function mate(sq) { const o = at[sq]; if (!o || kingFall) return; kingFall = { o, t: -.55, v: 0, a: 0, d: new V3(B.flipped ? .5 : -.5, 0, .85).normalize(), n: 0 }; wake(); }

/* ---------- pointer ---------- */
const ray = new THREE.Raycaster(), pt = new THREE.Vector2(), pl = new THREE.Plane(UP, 0);
function cast(ev) { const r = R.domElement.getBoundingClientRect(); pt.set((ev.clientX - r.left) / r.width * 2 - 1, 1 - (ev.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, cam); return ray.ray; }
function square(ev, flat) { const r = cast(ev); if (!flat) { let best = -1, bd = 1e9; for (let i = 0; i < 64; i++) { const o = at[i]; if (!o) continue; _a.set(X(i), 0, Z(i)); _b.set(X(i), HEIGHT[o.t], Z(i)); const d = r.distanceSqToSegment(_a, _b, _c); if (d < (o.t === 'p' ? .05 : .06)) { const q = _c.distanceTo(r.origin); if (q < bd) { bd = q; best = i; } } } if (best >= 0) return best; } const p = r.intersectPlane(pl, _c); if (!p || Math.abs(p.x) > 4 || Math.abs(p.z) > 4) return -1; return (Math.floor(p.z + 4) << 3) | Math.floor(p.x + 4); }
function setHover(i) { if (hover === i) return; hover = i; wake(); }
function down(ev) { if (!B) return; ev.preventDefault(); R.domElement.setPointerCapture(ev.pointerId); const i = ev.button === 0 ? square(ev) : -1; if (i >= 0) { const was = B.sel === i, canHit = B.sel >= 0 && B.targets.some(m => m.t === i); if (!was) api.pick(i); drag = { i, was, x: ev.clientX, y: ev.clientY, o: !canHit && B.sel === i ? at[i] : null, on: false }; } else drag = { orbit: true, x: ev.clientX, y: ev.clientY, a: view.ta, e: view.te }; wake(); }
function move(ev) { if (!B) return; if (!drag) { if (ev.pointerType === 'mouse') { const i = square(ev), o = i >= 0 && at[i]; setHover(o && !B.locked && B.game && o.wh === (B.game.turn === 'w') ? i : -1); R.domElement.style.cursor = i < 0 ? 'grab' : 'pointer'; } return; }
  if (drag.orbit) { view.ta = clamp(drag.a - (ev.clientX - drag.x) * .006, -.75, .75); view.te = clamp(drag.e + (ev.clientY - drag.y) * .005, .55, 1.5); wake(); return; }
  if (drag.o && (drag.on || Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) > 7)) { drag.on = true; const p = cast(ev).intersectPlane(pl, _c); if (p) { drag.o.free = true; drag.to = new V3(clamp(p.x, -4.6, 4.6), .42, clamp(p.z, -4.6, 4.6)); wake(); } } }
function up(ev) { const d = drag; drag = null; if (!d || !B) return; if (d.o && d.on) { const i = square(ev, true); if (i !== d.i && i >= 0 && B.targets.some(m => m.t === i)) { api.pick(i); } else { d.o.free = false; back(d.o); } } else if (d.was && !d.orbit) api.pick(d.i); wake(); }
function back(o) { const p0 = o.m.position.clone(), i = o.i; let t = 0; jobs.push({ step(dt) { t += dt; const u = clamp(t / .18, 0, 1); o.m.position.copy(p0).lerp(_a.set(X(i), 0, Z(i)), sm(u)); if (u >= 1) { home(o, i); return true; } }, end() { home(o, i); } }); }

/* ---------- frame ---------- */
function wake() { if (!raf && host) { last = performance.now(); raf = requestAnimationFrame(frame); } }
function frame(n) {
  raf = 0; if (!host) return; const dt = Math.min(.034, Math.max(.001, (n - last) / 1000)); last = n; let busy = false; info.frames++;
  for (const j of jobs.slice()) if (j.step(dt)) jobs = jobs.filter(x => x !== j); if (jobs.length) busy = true;
  for (const o of fallen) if (!o.still) { for (let k = 0; k < 4; k++) tumble(o, dt / 4); busy = true; }
  if (rattle.length) { const seen = new Set(); rattle = rattle.filter(r => { r.t += dt; if (r.t < 0) return true; const k = r.v * Math.exp(-r.t * 9), o = r.o; if (o.out || o.i < 0 || o.free) return false; if (!seen.has(o)) { o.m.quaternion.copy(o.base); seen.add(o); } o.m.quaternion.premultiply(_q.setFromAxisAngle(r.ax, Math.sin(r.t * 38) * k)); if (k < .003) { o.m.quaternion.copy(o.base); return false; } return true; }); busy = true; }
  if (chipD.length) { chipD = chipD.filter(c => (c.t += dt) < 1.6); chips.count = chipD.length; const mt = new THREE.Matrix4(), eu = new THREE.Euler(); chipD.forEach((c, i) => { c.v.y -= G * .7 * dt; c.p.addScaledVector(c.v, dt); const g = ground(c.p.x, c.p.z) + .012; if (c.p.y < g) { c.p.y = g; c.v.y *= -.3; c.v.x *= .6; c.v.z *= .6; } else { c.r.x += 14 * dt; c.r.y += 9 * dt; } const s = c.s * clamp((1.6 - c.t) * 3, 0, 1); mt.compose(c.p, _q.setFromEuler(eu.set(c.r.x, c.r.y, 0)), _a.set(s, s, s)); chips.setMatrixAt(i, mt); chips.setColorAt(i, c.c); }); chips.instanceMatrix.needsUpdate = true; chips.instanceColor.needsUpdate = true; busy = true; }
  if (kingFall) { const k = kingFall; k.t += dt; if (k.t > 0 && !k.done) { k.v += (k.a < .06 ? 1.1 : 15 * Math.sin(k.a + .12)) * dt; k.a += k.v * dt; const end = 1.44; if (k.a > end) { k.a = end; snd('bounce', { v: k.v * .09 }); shake = Math.max(shake, k.v * .1); k.v *= -.28; if (++k.n > 4) k.done = true; } const o = k.o, ax = _a.set(k.d.z, 0, -k.d.x); o.m.quaternion.setFromAxisAngle(ax, k.a).multiply(o.base); o.m.position.set(X(o.i), Math.sin(k.a) * .385 * .02 + .37 * Math.max(0, Math.sin(k.a)) * .0, Z(o.i)).addScaledVector(k.d, .385 * (1 - Math.cos(k.a)) * .4); o.m.position.y = .385 * Math.sin(k.a); } if (!k.done) busy = true; }
  for (let i = 0; i < 64; i++) { const o = at[i]; if (!o || o.i !== i || kingFall && kingFall.o === o) continue; if (o.free && drag && drag.to) { const p = o.m.position, dx = drag.to.x - p.x, dz = drag.to.z - p.z; p.x += dx * Math.min(1, dt * 26); p.z += dz * Math.min(1, dt * 26); p.y += (drag.to.y - p.y) * Math.min(1, dt * 16); o.m.quaternion.setFromAxisAngle(_a.set(dz, 0, -dx).normalize().lengthSq() ? _a : UP, clamp(Math.hypot(dx, dz) * .5, 0, .5)).multiply(o.base); if (Math.abs(dx) + Math.abs(dz) > .002 || Math.abs(p.y - .42) > .003) busy = true; }
    else if (!jobs.length) { const w = B.sel === i ? .16 : hover === i ? .05 : 0, y = o.m.position.y; if (Math.abs(w - y) > .001) { o.m.position.y += (w - y) * Math.min(1, dt * 18); busy = true; } } }
  shake *= Math.exp(-dt * 9); if (shake > .01) busy = true; else shake = 0; for (const [k, t] of [['a', 'ta'], ['e', 'te']]) { const d = view[t] - view[k]; if (Math.abs(d) > .0005) { view[k] += d * Math.min(1, dt * 10); busy = true; } }
  if (B.game && tex.some((v, i) => i % 4 === 3 && v)) { topM.userData.t.value = n / 1000; if (!document.hidden && !kingFall) busy = true; }
  place(); R.render(S, cam); info.ms = performance.now() - n; if (busy || drag) wake();
}
const info = { frames: 0, ms: 0, get tris() { return R.info.render.triangles; }, get calls() { return R.info.render.calls; }, get fallen() { return fallen.length; }, at: i => { const v = new V3(X(i), .02, Z(i)).project(cam), r = R.domElement.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; } };
window.Board3D = {
  info, theme(l, d) { if (topM) { topM.userData.l.value.set(l); topM.userData.d.value.set(d); wake(); } },
  mount(a, l, d) { if (dead) return false; try { if (!R) init(); } catch (e) { console.warn('3D board not available', e); dead = true; return false; } if (host === a.el) { size(); return true; } this.unmount(); api = a; B = a.state; host = a.el; host.appendChild(box); host.classList.add('is3d'); this.theme(l, d); sync.f = undefined; view.a = view.ta = 0; view.e = view.te = .92; flush(); all.slice().forEach(drop); fallen = []; at.fill(null); jobs = []; rattle = []; kingFall = null; a.view = sync; sync(B); size(); return true; },
  unmount() { if (!host) return; flush(); api.view = null; host.classList.remove('is3d'); box.remove(); host = null; api = null; B = null; drag = null; }, mate, top(v) { view.te = v ? 1.5 : .92; view.ta = 0; wake(); }
};
dispatchEvent(new Event('board3d'));
