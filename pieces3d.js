/* The Staunton set: turned profiles for the round pieces, a carved head for the knight. Units: a square is 1 wide. */
import * as THREE from './lib/three.module.js';
import { rc, el, bx, tube, cut, post, build } from './lib/sdf.js';
const K = .385, SEG = 56;
const BASE = [[0, 0], [.97, 0], [1.0, .03], [1.02, .09], [.98, .16], [.92, .2], [.95, .27], [.86, .34], [.72, .4], [.64, .47]];
function join(list) {                                   // one buffer per piece
  let n = 0, m = 0; for (const g of list) { n += g.attributes.position.count; m += g.index.count; } const P = new Float32Array(n * 3), N = new Float32Array(n * 3), I = new Uint32Array(m); let a = 0, b = 0;
  for (const g of list) { P.set(g.attributes.position.array, a * 3); N.set(g.attributes.normal.array, a * 3); for (let i = 0; i < g.index.count; i++) I[b + i] = g.index.array[i] + a; a += g.attributes.position.count; b += g.index.count; }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.BufferAttribute(N, 3)); o.setIndex(new THREE.BufferAttribute(I, 1)); o.scale(K, K, K); o.computeBoundingSphere(); return o;
}
const lathe = p => new THREE.LatheGeometry(p.map(q => new THREE.Vector2(q[0], q[1])), SEG);
const ball = (r, y, x = 0, z = 0, s = 1) => new THREE.SphereGeometry(r, 28, 20).scale(1, s, 1).translate(x, y, z);
function sdf(pr, cell) { const d = build(pr, { w: [1, 1, 1, .4, 0, 0] }, cell), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(d.position, 3)); g.setAttribute('normal', new THREE.BufferAttribute(d.normal, 3)); g.setIndex(new THREE.BufferAttribute(d.index, 1)); return g; }
const R = (a, b, ra, rb, k = .1) => rc(a, b, ra, rb, 0, 'w', k), E = (c, r, k = .1, rot) => el(c, r, 0, 'w', k, rot);
const both = f => [...[].concat(f(1)), ...[].concat(f(-1))];

function knight() {                                     // looks along -z
  const p = [];
  p.push(R([0, .5, .1], [0, 1.05, .2], .5, .4, .2), R([0, 1.05, .2], [0, 1.62, .1], .4, .3, .2), R([0, 1.55, .12], [0, 1.95, -.08], .3, .25, .16));     // arched neck
  p.push(E([0, .85, -.12], [.36, .42, .3], .2));                                                                                                  // chest
  p.push(R([0, 1.92, -.14], [0, 1.62, -.62], .245, .165, .14), E([0, 1.53, -.7], [.155, .15, .15], .08));                                          // skull, muzzle
  p.push(...both(s => [E([s * .13, 1.7, -.2], [.15, .22, .2], .08), R([s * .1, 2.1, -.05], [s * .13, 2.38, -.1], .075, .02, .04), R([s * .14, 1.98, -.3], [s * .11, 1.82, -.5], .045, .03, .05)]));   // cheeks, ears, brow
  const mane = [[0, 2.17, -.02], [0, 2.1, .24], [0, 1.85, .42], [0, 1.5, .53], [0, 1.12, .6], [0, .8, .6]];
  for (let i = 0; i < 11; i++) { const t = i / 10 * 4.99, a = Math.floor(t), f = t - a, c = [0, 1, 2].map(k => mane[a][k] + (mane[a + 1][k] - mane[a][k]) * f); p.push(R([0, c[1] + .05, c[2] - .14], [0, c[1] - .05, c[2]], .12, .075, .025)); }    // locks
  p.push(...both(s => cut(E([s * .175, 1.93, -.335], [.06, .05, .06], .02))), ...both(s => post(E([s * .15, 1.93, -.33], [.05, .042, .05], .01))));   // eyes
  p.push(...both(s => cut(E([s * .105, 1.57, -.79], [.03, .035, .045], .02))), cut(bx([0, 1.485, -.76], [.3, .013, .17], .01, 0, 'w', .015, [.32, 0, 0])));  // nostrils, mouth
  p.push(...both(s => cut(R([s * .15, 2.16, -.12], [s * .165, 2.3, -.15], .028, .012, .02))));
  return sdf(p, .036);
}
function cutLathe(prof, cuts, cell) {                   // a turned body with real cuts in it
  const n = prof.length, d = (x, y, z) => { const r = Math.hypot(x, z); let m = 9, inside = false; for (let i = 0, j = n - 1; i < n; j = i++) { const [ax, ay] = prof[j], [bx2, by] = prof[i], ex = bx2 - ax, ey = by - ay, wx = r - ax, wy = y - ay, t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9))); m = Math.min(m, Math.hypot(wx - ex * t, wy - ey * t)); if ((ay > y) !== (by > y) && r < (bx2 - ax) * (y - ay) / (by - ay) + ax) inside = !inside; } return inside ? -m : m; };
  const xs = Math.max(...prof.map(p => p[0])), ys = prof.map(p => p[1]); return sdf([{ d, bone: 0, col: 'w', k: .01, lo: [-xs, Math.min(...ys), -xs], hi: [xs, Math.max(...ys), xs] }, ...cuts], cell);
}
export const HEIGHT = { p: 2.1 * K, r: 2.27 * K, n: 2.4 * K, b: 2.86 * K, q: 3.12 * K, k: 3.42 * K };
export const WEIGHT = { p: .5, n: .8, b: .75, r: 1, q: 1.15, k: 1.1 };
export function makeSet() {
  const out = {};
  out.p = join([lathe([...BASE, [.52, .58], [.4, .8], [.33, 1.04], [.36, 1.08], [.5, 1.1], [.53, 1.16], [.5, 1.2], [.3, 1.25], [.24, 1.3], [0, 1.32]]), ball(.43, 1.66)]);
  const gaps = []; for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI; gaps.push(cut(bx([0, 2.2, 0], [1, .17, .085], .02, 0, 'w', .01, [0, a, 0]))); }
  out.r = join([lathe([...BASE, [.6, .58], [.52, .9], [.49, 1.5], [.52, 1.56], [.62, 1.6], [.62, 1.66], [0, 1.68]]), cutLathe([[0, 1.6], [.6, 1.6], [.72, 1.74], [.74, 2.26], [.71, 2.29], [.55, 2.29], [.52, 2.26], [.52, 1.96], [0, 1.94]], gaps, .034)]);
  out.b = join([lathe([...BASE, [.5, .58], [.36, .92], [.29, 1.42], [.34, 1.47], [.46, 1.5], [.49, 1.56], [.46, 1.6], [.28, 1.64], [0, 1.64]]),
    cutLathe([[0, 1.6], [.28, 1.63], [.36, 1.76], [.44, 1.94], [.45, 2.08], [.4, 2.26], [.3, 2.42], [.16, 2.56], [.07, 2.62], [0, 2.63]], [cut(bx([.26, 2.3, 0], [.045, .36, .8], .01, 0, 'w', .01, [0, 0, -.7]))], .03), ball(.115, 2.73)]);
  const crown = [lathe([...BASE, [.54, .58], [.39, 1.0], [.3, 1.72], [.35, 1.77], [.47, 1.8], [.5, 1.86], [.47, 1.9], [.3, 1.95], [.35, 2.2], [.5, 2.52], [.57, 2.62], [.52, 2.66], [.36, 2.66], [.26, 2.74], [.14, 2.82], [0, 2.84]]), ball(.13, 2.96)];
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.2832; crown.push(ball(.085, 2.69, Math.cos(a) * .5, Math.sin(a) * .5)); } out.q = join(crown);
  out.k = join([lathe([...BASE, [.56, .58], [.41, 1.02], [.32, 1.82], [.37, 1.87], [.49, 1.9], [.52, 1.96], [.49, 2.0], [.32, 2.05], [.38, 2.34], [.5, 2.6], [.47, 2.7], [.2, 2.8], [0, 2.82]]),
    sdf([bx([0, 3.1, 0], [.075, .31, .07], .02, 0, 'w', .03), bx([0, 3.15, 0], [.22, .075, .07], .02, 0, 'w', .03), E([0, 2.82, 0], [.16, .07, .16], .04)], .03)]);
  out.n = join([lathe([...BASE, [.58, .56], [.56, .64], [0, .66]]), knight()]); return out;
}
/* lacquered wood: grain runs along the height, so it follows the turned shape */
export function wood(a, b, rough, grain = 1) {
  const m = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: rough, clearcoat: .55, clearcoatRoughness: .22 }); m.userData = { a: { value: new THREE.Color(a) }, b: { value: new THREE.Color(b) } };
  m.onBeforeCompile = s => { s.uniforms.uA = m.userData.a; s.uniforms.uB = m.userData.b; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO; varying float vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position; vS=modelMatrix[3].x*3.7+modelMatrix[3].z*9.1;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vO; varying float vS; uniform vec3 uA,uB; float h3(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.5); } float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <color_fragment>', `vec3 q=vO; float rg=length(q.xz+vec2(.31,.12))*30.+n3(q*vec3(3.,1.1,3.))*5.; float w=.5+.5*sin(rg); w=w*w*.6+n3(q*vec3(34.,4.,34.))*.4; w*=${grain.toFixed(2)};
        diffuseColor.rgb=mix(uA,uB,w); float low=smoothstep(.0,.1,vO.y); diffuseColor.rgb*=.72+.28*low;`); };
  return m;
}
