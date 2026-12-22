/* GAMBIT's strong engine. Runs in a worker (or in node for tests).
   0x88 board, hash table, null move, late move reductions, quiescence, tapered evaluation.
   Square 0 = a8 in the app (0..63); here rank * 16 + file. */
"use strict";
(function (root) {
const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, BL = 8;
const CH = { P, N, B, R, Q, K, p: P | BL, n: N | BL, b: B | BL, r: R | BL, q: Q | BL, k: K | BL };
const to88 = i => ((i >> 3) << 4) | (i & 7), to64 = s => ((s >> 4) << 3) | (s & 7);
const name = s => "abcdefgh"[s & 7] + (8 - (s >> 4));
const sqOf = t => ((8 - +t[1]) << 4) | (t.charCodeAt(0) - 97);
const F2 = 1, FE = 2, FC = 3;                          // double step, en passant, castling
const mk = (f, t, fl, pr) => f | (t << 7) | (fl << 14) | (pr << 16);
const ND = [-33, -31, -18, -14, 14, 18, 31, 33], KD = [-17, -16, -15, -1, 1, 15, 16, 17], RD = [-16, -1, 1, 16], BD = [-17, -15, 15, 17];

/* piece-square values (middlegame, endgame), first row = eighth rank */
const MG = [0, 82, 337, 365, 477, 1025, 0], EG = [0, 94, 281, 297, 512, 936, 0], PH = [0, 0, 1, 1, 2, 4, 0];
const T = {
mP: [0,0,0,0,0,0,0,0,98,134,61,95,68,126,34,-11,-6,7,26,31,65,56,25,-20,-14,13,6,21,23,12,17,-23,-27,-2,-5,12,17,6,10,-25,-26,-4,-4,-10,3,3,33,-12,-35,-1,-20,-23,-15,24,38,-22,0,0,0,0,0,0,0,0],
eP: [0,0,0,0,0,0,0,0,178,173,158,134,147,132,165,187,94,100,85,67,56,53,82,84,32,24,13,5,-2,4,17,17,13,9,-3,-7,-7,-8,3,-1,4,7,-6,1,0,-5,-1,-8,13,8,8,10,13,0,2,-7,0,0,0,0,0,0,0,0],
mN: [-167,-89,-34,-49,61,-97,-15,-107,-73,-41,72,36,23,62,7,-17,-47,60,37,65,84,129,73,44,-9,17,19,53,37,69,18,22,-13,4,16,13,28,19,21,-8,-23,-9,12,10,19,17,25,-16,-29,-53,-12,-3,-1,18,-14,-19,-105,-21,-58,-33,-17,-28,-19,-23],
eN: [-58,-38,-13,-28,-31,-27,-63,-99,-25,-8,-25,-2,-9,-25,-24,-52,-24,-20,10,9,-1,-9,-19,-41,-17,3,22,22,22,11,8,-18,-18,-6,16,25,16,17,4,-18,-23,-3,-1,15,10,-3,-20,-22,-42,-20,-10,-5,-2,-20,-23,-44,-29,-51,-23,-15,-22,-18,-50,-64],
mB: [-29,4,-82,-37,-25,-42,7,-8,-26,16,-18,-13,30,59,18,-47,-16,37,43,40,35,50,37,-2,-4,5,19,50,37,37,7,-2,-6,13,13,26,34,12,10,4,0,15,15,15,14,27,18,10,4,15,16,0,7,21,33,1,-33,-3,-14,-21,-13,-12,-39,-21],
eB: [-14,-21,-11,-8,-7,-9,-17,-24,-8,-4,7,-12,-3,-13,-4,-14,2,-8,0,-1,-2,6,0,4,-3,9,12,9,14,10,3,2,-6,3,13,19,7,10,-3,-9,-12,-3,8,10,13,3,-7,-15,-14,-18,-7,-1,4,-9,-15,-27,-23,-9,-23,-5,-9,-16,-5,-17],
mR: [32,42,32,51,63,9,31,43,27,32,58,62,80,67,26,44,-5,19,26,36,17,45,61,16,-24,-11,7,26,24,35,-8,-20,-36,-26,-12,-1,9,-7,6,-23,-45,-25,-16,-17,3,0,-5,-33,-44,-16,-20,-9,-1,11,-6,-71,-19,-13,1,17,16,7,-37,-26],
eR: [13,10,18,15,12,12,8,5,11,13,13,11,-3,3,8,3,7,7,7,5,4,-3,-5,-3,4,3,13,1,2,1,-1,2,3,5,8,4,-5,-6,-8,-11,-4,0,-5,-1,-7,-12,-8,-16,-6,-6,0,2,-9,-9,-11,-3,-9,2,3,-1,-5,-13,4,-20],
mQ: [-28,0,29,12,59,44,43,45,-24,-39,-5,1,-16,57,28,54,-13,-17,7,8,29,56,47,57,-27,-27,-16,-16,-1,17,-2,1,-9,-26,-9,-10,-2,-4,3,-3,-14,2,-11,-2,-5,2,14,5,-35,-8,11,2,8,15,-3,1,-1,-18,-9,10,-15,-25,-31,-50],
eQ: [-9,22,22,27,27,19,10,20,-17,20,32,41,58,25,30,0,-20,6,9,49,47,35,19,9,3,22,24,45,57,40,57,36,-18,28,19,47,31,34,39,23,-16,-27,15,6,9,17,10,5,-22,-23,-30,-16,-16,-23,-36,-32,-33,-28,-22,-43,-5,-32,-20,-41],
mK: [-65,23,16,-15,-56,-34,2,13,29,-1,-20,-7,-8,-4,-38,-29,-9,24,2,-16,-20,6,22,-22,-17,-20,-12,-27,-30,-25,-14,-36,-49,-1,-27,-39,-46,-44,-33,-51,-14,-14,-22,-46,-44,-30,-15,-27,1,7,-8,-64,-43,-16,9,8,-15,36,12,-54,8,-28,24,14],
eK: [-74,-35,-18,-18,-11,15,4,-17,-12,17,14,17,17,38,23,11,10,17,23,15,20,45,44,13,-8,22,24,27,26,33,26,3,-18,-4,21,24,27,23,9,-11,-19,-3,11,21,23,16,7,-9,-27,-11,4,13,14,4,-5,-17,-53,-34,-21,-11,-28,-14,-24,-43]
};
const mgT = new Int16Array(16 * 128), egT = new Int16Array(16 * 128);
"PNBRQK".split("").forEach((c, k) => { for (let i = 0; i < 64; i++) {
  const w = ((k + 1) << 7) | to88(i), b = ((k + 1 | BL) << 7) | to88(i ^ 56);
  mgT[w] = mgT[b] = MG[k + 1] + T["m" + c][i]; egT[w] = egT[b] = EG[k + 1] + T["e" + c][i];
} });

/* hash numbers, always the same ones */
let seed = 20261222; const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
const ZL = new Int32Array(16 * 128).map(rnd), ZH = new Int32Array(16 * 128).map(rnd);
const CL = new Int32Array(16).map(rnd), CHI = new Int32Array(16).map(rnd), EL = new Int32Array(128).map(rnd), EH = new Int32Array(128).map(rnd);
const XL = new Int32Array(8).map(rnd), XH = new Int32Array(8).map(rnd), SL = rnd(), SH = rnd();

const TTN = 1 << 19, tt = new Int32Array(TTN * 4);
const bd = new Uint8Array(128), kg = [0, 0], CR = new Uint8Array(128).fill(15);
CR[0x74] = 12; CR[0x70] = 13; CR[0x77] = 14; CR[0x04] = 3; CR[0x00] = 7; CR[0x07] = 11;  // K=1 Q=2 k=4 q=8
let stm = 0, cast = 0, ep = -1, half = 0, hl = 0, hh = 0, mg = 0, eg = 0, ph = 0, variant = "standard", chk = [0, 0];
const st = []; let sp = 0, nodes = 0, stop = false, until = 0, maxNodes = 1e12;
for (let i = 0; i < 1200; i++) st.push({ cap: 0, cast: 0, ep: -1, half: 0, hl: 0, hh: 0, mg: 0, eg: 0, ph: 0, c0: 0, c1: 0 });

function put(p, s) { bd[s] = p; const i = (p << 7) | s; hl ^= ZL[i]; hh ^= ZH[i]; if (p & BL) { mg -= mgT[i]; eg -= egT[i]; } else { mg += mgT[i]; eg += egT[i]; } ph += PH[p & 7]; }
function del(s) { const p = bd[s]; bd[s] = 0; const i = (p << 7) | s; hl ^= ZL[i]; hh ^= ZH[i]; if (p & BL) { mg += mgT[i]; eg += egT[i]; } else { mg -= mgT[i]; eg -= egT[i]; } ph -= PH[p & 7]; return p; }

function load(fen) {
  bd.fill(0); hl = hh = mg = eg = ph = 0; sp = 0; chk = [0, 0];
  const a = fen.trim().split(/\s+/); let i = 0;
  for (const c of a[0]) { if (c === "/") continue; if (c >= "1" && c <= "8") i += +c; else { const s = to88(i++); put(CH[c], s); if (c === "K") kg[0] = s; if (c === "k") kg[1] = s; } }
  stm = a[1] === "b" ? 1 : 0; if (stm) { hl ^= SL; hh ^= SH; }
  cast = 0; const c = a[2] || "-"; if (c.includes("K") && bd[0x74] === K && bd[0x77] === R) cast |= 1; if (c.includes("Q") && bd[0x74] === K && bd[0x70] === R) cast |= 2;
  if (c.includes("k") && bd[4] === (K | BL) && bd[7] === (R | BL)) cast |= 4; if (c.includes("q") && bd[4] === (K | BL) && bd[0] === (R | BL)) cast |= 8;
  hl ^= CL[cast]; hh ^= CHI[cast]; ep = a[3] && a[3] !== "-" ? sqOf(a[3]) : -1; if (ep >= 0) { hl ^= EL[ep]; hh ^= EH[ep]; } half = +(a[4] || 0);
}
function att(s, by) {                                  // is s attacked by side `by`
  const c = by ? BL : 0; let t;
  if (by) { t = s - 17; if (!(t & 0x88) && bd[t] === (P | BL)) return true; t = s - 15; if (!(t & 0x88) && bd[t] === (P | BL)) return true; }
  else { t = s + 17; if (!(t & 0x88) && bd[t] === P) return true; t = s + 15; if (!(t & 0x88) && bd[t] === P) return true; }
  for (let i = 0; i < 8; i++) { t = s + ND[i]; if (!(t & 0x88) && bd[t] === (N | c)) return true; }
  for (let i = 0; i < 8; i++) {
    const d = KD[i], line = d === 1 || d === -1 || d === 16 || d === -16; t = s + d; if (t & 0x88) continue;
    if (bd[t] === (K | c)) return true;
    while (!(t & 0x88)) { const p = bd[t]; if (p) { if (p === (Q | c) || p === ((line ? R : B) | c)) return true; break; } t += d; }
  }
  return false;
}
const inChk = () => att(kg[stm], stm ^ 1);

function gen(out, caps) {
  let n = 0; const me = stm ? BL : 0, fw = stm ? 16 : -16, start = stm ? 1 : 6, last = stm ? 7 : 0;
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const s = (r << 4) | f, p = bd[s]; if (!p || (p & BL) !== me) continue; const k = p & 7;
    if (k === P) {
      let t = s + fw; const pr = (t >> 4) === last;
      if (!bd[t]) { if (pr) { out[n++] = mk(s, t, 0, Q); if (!caps) { out[n++] = mk(s, t, 0, N); out[n++] = mk(s, t, 0, R); out[n++] = mk(s, t, 0, B); } }
        else if (!caps) { out[n++] = mk(s, t, 0, 0); if (r === start && !bd[t + fw]) out[n++] = mk(s, t + fw, F2, 0); } }
      for (let d = -1; d <= 1; d += 2) { t = s + fw + d; if (t & 0x88) continue; const v = bd[t];
        if (v && (v & BL) !== me) { if (pr) { out[n++] = mk(s, t, 0, Q); if (!caps) { out[n++] = mk(s, t, 0, N); out[n++] = mk(s, t, 0, R); out[n++] = mk(s, t, 0, B); } } else out[n++] = mk(s, t, 0, 0); }
        else if (t === ep && !v) out[n++] = mk(s, t, FE, 0); }
      continue;
    }
    const D = k === N ? ND : k === B ? BD : k === R ? RD : KD, slide = k === B || k === R || k === Q;
    for (let i = 0; i < D.length; i++) { let t = s + D[i];
      while (!(t & 0x88)) { const v = bd[t]; if (v) { if ((v & BL) !== me) out[n++] = mk(s, t, 0, 0); break; } if (!caps) out[n++] = mk(s, t, 0, 0); if (!slide) break; t += D[i]; } }
    if (k === K && !caps) { const o = stm ^ 1, b = stm ? 0 : 0x70, q = stm ? cast >> 2 : cast & 3;
      if (q && s === b + 4 && !att(s, o)) {
        if ((q & 1) && !bd[b + 5] && !bd[b + 6] && !att(b + 5, o) && !att(b + 6, o)) out[n++] = mk(s, b + 6, FC, 0);
        if ((q & 2) && !bd[b + 3] && !bd[b + 2] && !bd[b + 1] && !att(b + 3, o) && !att(b + 2, o)) out[n++] = mk(s, b + 2, FC, 0); } }
  }
  return n;
}
function make(m) {                                     // false = own king stands in check (already undone)
  const f = m & 127, t = (m >> 7) & 127, fl = (m >> 14) & 3, pr = m >> 16, u = st[sp++];
  u.cast = cast; u.ep = ep; u.half = half; u.hl = hl; u.hh = hh; u.mg = mg; u.eg = eg; u.ph = ph; u.cap = 0; u.c0 = chk[0]; u.c1 = chk[1];
  if (ep >= 0) { hl ^= EL[ep]; hh ^= EH[ep]; }
  if (fl === FE) u.cap = del(t + (stm ? -16 : 16)); else if (bd[t]) u.cap = del(t);
  const p = del(f), k = p & 7; put(pr ? pr | (p & BL) : p, t); if (k === K) kg[stm] = t;
  if (fl === FC) { const b = t & 0x70; if ((t & 7) === 6) put(del(b + 7), b + 5); else put(del(b), b + 3); }
  ep = fl === F2 ? (f + t) >> 1 : -1; if (ep >= 0) { hl ^= EL[ep]; hh ^= EH[ep]; }
  const c = cast & CR[f] & CR[t]; if (c !== cast) { hl ^= CL[cast] ^ CL[c]; hh ^= CHI[cast] ^ CHI[c]; cast = c; }
  half = k === P || u.cap ? 0 : half + 1; stm ^= 1; hl ^= SL; hh ^= SH;
  if (att(kg[stm ^ 1], stm)) { undo(m); return false; }
  if (variant === "3check" && inChk()) { const w = stm ^ 1; chk[w]++; hl ^= XL[w * 4 + (chk[w] & 3)]; hh ^= XH[w * 4 + (chk[w] & 3)]; }
  return true;
}
function undo(m) {
  const f = m & 127, t = (m >> 7) & 127, fl = (m >> 14) & 3, pr = m >> 16, u = st[--sp]; stm ^= 1;
  const p = bd[t]; bd[t] = 0; bd[f] = pr ? P | (p & BL) : p; if ((p & 7) === K) kg[stm] = f;
  if (u.cap) bd[fl === FE ? t + (stm ? -16 : 16) : t] = u.cap;
  if (fl === FC) { const b = t & 0x70; if ((t & 7) === 6) { bd[b + 7] = bd[b + 5]; bd[b + 5] = 0; } else { bd[b] = bd[b + 3]; bd[b + 3] = 0; } }
  cast = u.cast; ep = u.ep; half = u.half; hl = u.hl; hh = u.hh; mg = u.mg; eg = u.eg; ph = u.ph; chk[0] = u.c0; chk[1] = u.c1;
}
const mvN = m => name(m & 127) + name((m >> 7) & 127) + (m >> 16 ? " nbrq"[(m >> 16) - 1] : "");
function find(u) { const L = [], n = gen(L, false); for (let i = 0; i < n; i++) if (mvN(L[i]) === u && make(L[i])) { undo(L[i]); return L[i]; } return 0; }
function perft(d) { const L = [], n = gen(L, false); let c = 0; for (let i = 0; i < n; i++) if (make(L[i])) { c += d > 1 ? perft(d - 1) : 1; undo(L[i]); } return c; }

/* ---------- evaluation, seen from the side to move ---------- */
const pf = [new Int8Array(10), new Int8Array(10)], far = [new Int8Array(10), new Int8Array(10)], PASS = [0, 5, 12, 22, 45, 80, 130, 0];
function evaluate() {
  let m = mg, e = eg, wb = 0, bb = 0, np = 0; const wp = pf[0], bp = pf[1], wf = far[0], bf = far[1];
  wp.fill(0); bp.fill(0); wf.fill(-1); bf.fill(8);     // wf: lowest white pawn row (largest r), bf: smallest r of a black pawn
  for (let f = 0; f < 8; f++) for (let r = 1; r < 7; r++) { const p = bd[(r << 4) | f]; if (p === P) { wp[f + 1]++; if (r > wf[f + 1]) wf[f + 1] = r; np++; } else if (p === (P | BL)) { bp[f + 1]++; if (r < bf[f + 1]) bf[f + 1] = r; np++; } }
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const s = (r << 4) | f, p = bd[s]; if (!p) continue; const g = f + 1;
    switch (p) {
      case P: if (bf[g - 1] >= r && bf[g] >= r && bf[g + 1] >= r) { const v = PASS[7 - r]; m += v >> 1; e += v; } if (!wp[g - 1] && !wp[g + 1]) { m -= 12; e -= 10; } if (wp[g] > 1) { m -= 5; e -= 9; } break;
      case P | BL: if (wf[g - 1] <= r && wf[g] <= r && wf[g + 1] <= r) { const v = PASS[r]; m -= v >> 1; e -= v; } if (!bp[g - 1] && !bp[g + 1]) { m += 12; e += 10; } if (bp[g] > 1) { m += 5; e += 9; } break;
      case B: wb++; m += mob(s, BD) * 4; e += mob(s, BD) * 3; break;
      case B | BL: bb++; { const x = mob(s, BD); m -= x * 4; e -= x * 3; } break;
      case R: if (!wp[g]) { m += bp[g] ? 12 : 26; e += 8; } { const x = mob(s, RD); m += x * 2; e += x * 4; } break;
      case R | BL: if (!bp[g]) { m -= wp[g] ? 12 : 26; e -= 8; } { const x = mob(s, RD); m -= x * 2; e -= x * 4; } break;
    }
  }
  if (wb > 1) { m += 28; e += 45; } if (bb > 1) { m -= 28; e -= 45; }
  if (ph > 8) { m += shield(kg[0], -16, P) - shield(kg[1], 16, P | BL); }
  if (variant === "3check") { const w = [0, 90, 320, 900]; m += w[chk[0]] - w[chk[1]]; e += w[chk[0]] - w[chk[1]]; }
  if (variant === "koth") { m += hill(kg[0]) - hill(kg[1]); e += (hill(kg[0]) - hill(kg[1])) * 2; }
  const x = ph > 24 ? 24 : ph; let v = (m * x + e * (24 - x)) / 24;
  if (!np && ph <= 1) v = 0;                           // a lone minor piece can't win
  else if (x <= 8 && Math.abs(e) > 350) {              // drive the bare king to the edge
    const l = e > 0 ? kg[1] : kg[0], w = e > 0 ? kg[0] : kg[1], cd = Math.max(Math.abs((l & 7) - 3.5), Math.abs((l >> 4) - 3.5)), kd = Math.max(Math.abs((l & 7) - (w & 7)), Math.abs((l >> 4) - (w >> 4)));
    v += (e > 0 ? 1 : -1) * (cd * 14 + (7 - kd) * 7);
  }
  v *= (100 - Math.min(half, 100) * .5) / 100;
  return (stm ? -v : v) + 10 | 0;
}
function mob(s, D) { let c = 0; for (let i = 0; i < 4; i++) { let t = s + D[i]; while (!(t & 0x88)) { c++; if (bd[t]) break; t += D[i]; } } return c - 5; }
function shield(k, d, p) { let v = 0; const f = k & 7; if (f > 2 && f < 5) return -14; for (let i = -1; i <= 1; i++) { const a = k + d + i, b = a + d; if (!(a & 0x88) && bd[a] === p) v += 12; else if (!(b & 0x88) && bd[b] === p) v += 6; else if (!(a & 0x88)) v -= 9; } return v; }
function hill(k) { const d = Math.max(Math.abs((k & 7) - 3.5), Math.abs((k >> 4) - 3.5)) - .5; return [0, 160, 40, 0][d] || 0; }
const onHill = k => (k >> 4 === 3 || k >> 4 === 4) && ((k & 7) === 3 || (k & 7) === 4);

/* ---------- search ---------- */
const MATE = 31000, lists = [], scs = [], hist = new Int32Array(16 * 128), kil = new Int32Array(256), VAL = [0, 100, 320, 330, 500, 950, 0];
for (let i = 0; i < 130; i++) { lists.push(new Int32Array(256)); scs.push(new Int32Array(256)); }
let rootMove = 0, skip = null;
function rep() { const n = Math.min(half, sp); for (let i = 4; i <= n; i += 2) { const u = st[sp - i]; if (u.hl === hl && u.hh === hh) return true; } return half >= 100; }
function won(ply) {                                    // the side that just moved has won a variant game
  if (variant === "koth" && onHill(kg[stm ^ 1])) return true;
  return variant === "3check" && chk[stm ^ 1] >= 3;
}
function order(L, S, n, best, ply) {
  for (let i = 0; i < n; i++) { const m = L[i], v = bd[(m >> 7) & 127] & 7, a = bd[m & 127];
    S[i] = m === best ? 1 << 29 : v ? (1 << 24) + VAL[v] * 16 - VAL[a & 7] : m >> 16 === Q ? (1 << 24) : ((m >> 14) & 3) === FE ? (1 << 24) : m === kil[ply * 2] ? 1 << 23 : m === kil[ply * 2 + 1] ? (1 << 23) - 1 : hist[(a << 7) | ((m >> 7) & 127)]; }
}
function next(L, S, n, i) { let b = i; for (let j = i + 1; j < n; j++) if (S[j] > S[b]) b = j; if (b !== i) { let x = L[i]; L[i] = L[b]; L[b] = x; x = S[i]; S[i] = S[b]; S[b] = x; } return L[i]; }
function clock() { if ((nodes & 1023) === 0 && (Date.now() > until || nodes > maxNodes)) stop = true; }

function quiet(al, be, ply) {
  nodes++; clock(); if (stop) return 0; if (variant !== "standard" && won(ply)) return -MATE + ply;
  let v = evaluate(); if (v >= be || ply > 120) return v; if (v > al) al = v;
  const L = lists[ply], S = scs[ply], n = gen(L, true); order(L, S, n, 0, ply);
  for (let i = 0; i < n; i++) {
    const m = next(L, S, n, i), t = (m >> 7) & 127, c = VAL[bd[t] & 7], a = VAL[bd[m & 127] & 7];
    if (v + c + 200 < al && !(m >> 16)) continue;
    if (a > c + 60 && c) { const d = stm ? 17 : -17, e = stm ? 15 : -15, pw = stm ? P : P | BL; if ((!((t + d) & 0x88) && bd[t + d] === pw) || (!((t + e) & 0x88) && bd[t + e] === pw)) continue; }
    if (!make(m)) continue; const x = -quiet(-be, -al, ply + 1); undo(m); if (stop) return 0;
    if (x > al) { al = x; if (x >= be) return x; }
  }
  return al;
}
function search(d, al, be, ply, nul) {
  if (ply && variant !== "standard" && won(ply)) return -MATE + ply;
  if (ply && rep()) return 0;
  const ic = inChk(); if (ic) d++; if (d <= 0) return quiet(al, be, ply);
  nodes++; clock(); if (stop) return 0; if (ply > 110) return evaluate();
  const pv = be - al > 1, ti = (hl & (TTN - 1)) * 4; let best = 0;
  if (tt[ti] === hl && tt[ti + 1] === hh) { best = tt[ti + 2]; const x = tt[ti + 3], td = x & 255, fl = (x >> 8) & 3; let v = x >> 10;
    if (td >= d && !pv && ply) { if (v > MATE - 500) v -= ply; else if (v < -MATE + 500) v += ply; if (fl === 0 || (fl === 1 && v >= be) || (fl === 2 && v <= al)) return v; } }
  const ev = ic ? 0 : evaluate();
  if (!pv && !ic && Math.abs(be) < MATE - 500) {
    if (d <= 5 && ev - 90 * d >= be) return ev;
    if (nul && d >= 3 && ev >= be && ph > 3) { const u = st[sp++]; u.cast = cast; u.ep = ep; u.half = half; u.hl = hl; u.hh = hh; u.mg = mg; u.eg = eg; u.ph = ph; u.cap = 0; u.c0 = chk[0]; u.c1 = chk[1];
      if (ep >= 0) { hl ^= EL[ep]; hh ^= EH[ep]; ep = -1; } half = 0; stm ^= 1; hl ^= SL; hh ^= SH;
      const v = -search(d - 3 - (d >> 2), -be, -be + 1, ply + 1, false); sp--; stm ^= 1; ep = u.ep; half = u.half; hl = u.hl; hh = u.hh; if (stop) return 0; if (v >= be) return v > MATE - 500 ? be : v; }
  }
  if (d >= 5 && !best) d--;
  const L = lists[ply], S = scs[ply], n = gen(L, false), a0 = al; order(L, S, n, best, ply); let bs = -32000, bm = 0, c = 0;
  for (let i = 0; i < n; i++) {
    const m = next(L, S, n, i); if (!ply && skip && skip.includes(m)) continue; const t = (m >> 7) & 127, q = !bd[t] && !(m >> 16) && ((m >> 14) & 3) !== FE, h = (bd[m & 127] << 7) | t;
    if (!make(m)) continue; c++;
    if (q && !pv && !ic && d <= 6 && c > 4 + d * d && bs > -MATE + 500) { undo(m); continue; }
    let v;
    if (c === 1) v = -search(d - 1, -be, -al, ply + 1, true);
    else { let r = 0; if (q && d >= 3 && c > 3 && !ic) { r = 1 + (c > 10 ? 1 : 0) + (d > 6 ? 1 : 0) + (c > 22 ? 1 : 0); if (pv) r--; if (S[i] > 1 << 22) r--; if (r < 0) r = 0; }
      v = -search(d - 1 - r, -al - 1, -al, ply + 1, true); if (v > al && r) v = -search(d - 1, -al - 1, -al, ply + 1, true); if (v > al && v < be) v = -search(d - 1, -be, -al, ply + 1, true); }
    undo(m); if (stop) return 0;
    if (v > bs) { bs = v; bm = m; if (!ply) rootMove = m; if (v > al) { al = v; if (v >= be) { if (q) { if (kil[ply * 2] !== m) { kil[ply * 2 + 1] = kil[ply * 2]; kil[ply * 2] = m; } hist[h] += d * d; if (hist[h] > 1 << 21) for (let j = 0; j < hist.length; j++) hist[j] >>= 1; } break; } } }
  }
  if (!c) return ic ? -MATE + ply : 0;
  let v = bs; if (v > MATE - 500) v += ply; else if (v < -MATE + 500) v -= ply;
  tt[ti] = hl; tt[ti + 1] = hh; tt[ti + 2] = bm; tt[ti + 3] = (v << 10) | ((bs >= be ? 1 : bs <= a0 ? 2 : 0) << 8) | Math.min(d, 255);
  return bs;
}
function setup(o) {
  variant = o.variant === "koth" || o.variant === "3check" ? o.variant : "standard"; load(o.fen);
  for (const u of o.moves || []) { const m = find(u); if (!m) return false; make(m); }
  return true;
}
/* o: {fen, moves, variant, ms, depth, nodes, lines} -> {move, cp, mate, depth, nodes, pv, lines:[{move, cp}]}.  cp is seen from the side to move */
function think(o) {
  if (!setup(o)) return null; nodes = 0; stop = false; maxNodes = o.nodes || 1e12; const t0 = Date.now(); until = t0 + (o.ms || 1000);
  hist.fill(0); kil.fill(0); const base = sp, legal = [], L = [], n = gen(L, false); for (let i = 0; i < n; i++) if (make(L[i])) { undo(L[i]); legal.push(L[i]); }
  if (!legal.length) return { move: null, cp: inChk() ? -MATE : 0, mate: inChk() ? 0 : null, depth: 0, nodes: 0, pv: [], lines: [] };
  skip = o.skip ? o.skip.map(find) : null; const D = o.depth || 60; let best = legal.find(m => !skip || !skip.includes(m)) || legal[0], score = 0, done = 0, lines = null;
  if (o.lines) {                                       // every root move with its own exact score
    for (let d = 1; d <= D && !stop; d++) { const r = []; for (const m of lines ? lines.map(x => x.m) : legal) { make(m); const v = -search(d - 1, -32000, 32000, 1, true); undo(m); if (stop) break; r.push({ m, v }); }
      if (!stop) { r.sort((a, b) => b.v - a.v); lines = r; done = d; if (Math.abs(r[0].v) > MATE - 500 && d > 4) break; } }
    if (lines) { best = lines[0].m; score = lines[0].v; }
  } else for (let d = 1; d <= D; d++) {
    let w = d > 4 ? 30 : 32000, a = Math.max(-32000, score - w), b = Math.min(32000, score + w), v; rootMove = 0;
    for (;;) { v = search(d, a, b, 0, true); if (stop) break; if (v <= a && a > -32000) a = Math.max(-32000, a - (w *= 4)); else if (v >= b && b < 32000) b = Math.min(32000, b + (w *= 4)); else break; }
    if (stop) { sp = base; break; }
    best = rootMove || best; score = v; done = d; if (Math.abs(v) > MATE - 500 && d > MATE - Math.abs(v)) break; if (Date.now() - t0 > (o.ms || 1000) * .55) break; if (legal.length === 1 && !o.full) break;
  }
  skip = null; const pv = []; if (!setup(o)) return null; let m = best;     // read the line back from the hash table
  for (let i = 0; i < 10 && m; i++) { if (!find(mvN(m))) break; pv.push(mvN(m)); make(m); const ti = (hl & (TTN - 1)) * 4; m = tt[ti] === hl && tt[ti + 1] === hh ? tt[ti + 2] : 0; if (rep()) break; }
  const mt = v => Math.abs(v) > MATE - 500 ? (v > 0 ? 1 : -1) * Math.ceil((MATE - Math.abs(v)) / 2) : null;
  return { move: mvN(best), cp: score, mate: mt(score), depth: done, nodes, ms: Date.now() - t0, pv, lines: lines && lines.map(x => ({ move: mvN(x.m), cp: x.v, mate: mt(x.v) })) };
}
const Brain = { think, clear() { tt.fill(0); }, perft(f, d) { variant = "standard"; load(f); return perft(d); }, eval(f) { variant = "standard"; load(f); return evaluate(); } };
if (typeof module !== "undefined" && module.exports) module.exports = Brain;
else if (typeof importScripts === "function") { root.onmessage = e => { const d = e.data; let r = null; try { r = d.clear ? Brain.clear() : think(d); } catch (x) { r = { error: String(x) }; } root.postMessage({ id: d.id, r }); }; }
else root.Brain = Brain;
})(typeof self !== "undefined" ? self : globalThis);
