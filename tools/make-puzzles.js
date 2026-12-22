// node tools/make-puzzles.js <seconds> <out file> : plays quick games against itself and keeps positions where exactly one move wins
const B = require("../brain.js"), { Game } = require("../engine.js"), fs = require("fs"), os = require("os");
try { os.setPriority(19); } catch (e) {}
const end = Date.now() + (+process.argv[2] || 60) * 1000, out = process.argv[3], V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const uci = m => "abcdefgh"[m.f & 7] + (8 - (m.f >> 3)) + "abcdefgh"[m.t & 7] + (8 - (m.t >> 3)) + (m.pr || "");
const mv = (g, u) => g.legalMoves().find(m => uci(m) === u), pick = a => a[Math.random() * a.length | 0];
const mat = (g, s) => g.board.reduce((n, p) => n + (p ? (g.sideOf(p) === s ? 1 : -1) * V[p.toLowerCase()] : 0), 0);
const best = (fen, nodes, skip) => B.think({ fen, nodes, ms: 4000, skip });
function only(fen) {                                    // the winning move, if there is exactly one
  const q = best(fen, 12000); if (!q.move || (q.cp < 200 && !(q.mate > 0))) return null; const q2 = best(fen, 8000, [q.move]); if (q2.cp > 260 && !(q.mate > 0)) return null; const a = best(fen, 90000); if (!a.move || (a.cp < 230 && !(a.mate > 0))) return null;
  const g = new Game(fen); if (g.legalMoves().length < 3) return null; const b = best(fen, 60000, [a.move]);
  if (a.mate > 0 ? b.mate > 0 || b.cp > 700 : b.cp > a.cp - 220 || b.cp > 170) return null; return a;
}
let n = 0, weak = false; const seen = new Set();
function build(pre, last) { weak = false;
  const g = new Game(pre); g.make(mv(g, last)); const f0 = g.fen(), side = g.turn, m0 = mat(g, side), sol = []; let a = only(f0), first = a, sac = false, low = 0; if (!a) return;
  while (a && sol.length < 9) {
    const m = mv(g, a.move); if (!m) return; sol.push(a.move); g.make(m); if (mat(g, side) < m0 - 1) sac = true; low = a;
    if (!g.legalMoves().length) break; const r = best(g.fen(), 60000); g.make(mv(g, r.move)); sol.push(r.move); if (mat(g, side) < m0 - 1) sac = true; if (!g.legalMoves().length) return; a = only(g.fen());
  }
  if (sol.length % 2 === 0) sol.pop(); const own = (sol.length + 1) / 2, h = new Game(f0); for (const u of sol) h.make(mv(h, u)); const mate = h.inCheck(h.turn) && !h.legalMoves().length;
  { const g0 = new Game(f0), m = mv(g0, sol[0]), v = g0.board[m.t], easy = v && V[v.toLowerCase()] >= V[g0.board[m.f].toLowerCase()]; if (own < 2 && !mate && (easy || first.mate > 0)) return; if (own < 2 && !mate) weak = true; if (own < 2 && mate && Math.random() < .6) return; }
  if (!mate && ((own > 1 && mat(h, side) < m0 + 1) || (first.mate > 0))) return;
  const k = f0.split(" ")[0]; if (seen.has(k)) return; seen.add(k);
  let dep = 1; for (; dep < 9; dep++) { const r = B.think({ fen: f0, depth: dep, ms: 3000 }); if (r.move === sol[0] && r.cp > 150) break; }  // how far you have to look
  const g1 = new Game(f0), fm = mv(g1, sol[0]), cap = !!g1.board[fm.t]; g1.make(fm); const chk = g1.inCheck(g1.turn), th = [];
  if (mate) th.push("mate in " + own); if (sac) th.push("sacrifice"); if (sol.some((u, i) => i % 2 === 0 && u[4])) th.push("promotion");
  { const t = fm.t, me = new Game(g1.fen()); me.turn = side; me.ep = -1; const hit = new Set(me.genPseudo(side).filter(m => m.f === t && me.board[m.t] && (V[me.board[m.t].toLowerCase()] > V[(me.board[t] || "p").toLowerCase()] || me.board[m.t].toLowerCase() === "k")).map(m => m.t)); if (hit.size > 1) th.push("fork"); }
  if (!cap && !chk && !mate) th.push("quiet move"); if (h.board.filter(p => p && !"pPkK".includes(p)).length <= 4 && !mate) th.push("endgame"); if (!th.length) { if (weak) return; th.push("winning material"); }
  const rating = Math.round(Math.max(500, Math.min(2600, 560 + (dep - 1) * 150 + (own - 1) * 170 + (sac ? 220 : 0) + (chk ? -60 : 120) + (cap ? -90 : 70))) / 10) * 10;
  fs.appendFileSync(out, [pre, last, sol.join(" "), rating, th.join(",")].join("|") + "\n"); n++;
}
let games = 0;
while (Date.now() < end) {
  const g = new Game(); let prev = 0; games++;
  for (let p = 0; p < 130 && Date.now() < end; p++) {
    const L = g.legalMoves(); if (!L.length || g.half > 40 || g.insufficientMaterial()) break; const fen = g.fen(); let u;
    const x = Math.random();
    if (p < 8) { const r = B.think({ fen, depth: 2, ms: 200, lines: true }).lines; u = pick(r.filter(a => a.cp > r[0].cp - 60)).move; }
    else if (x < .1) u = uci(pick(L));
    else if (x < .4) { const r = B.think({ fen, depth: 2, ms: 200, lines: true }).lines; u = pick(r.filter(a => a.cp > r[0].cp - 130).slice(0, 4)).move; }
    else u = best(fen, 1500).move;
    g.make(mv(g, u)); if (!g.legalMoves().length) break; const now = best(g.fen(), 5000);        // from the view of the side to move
    if (p > 8 && now.cp > 220 && -prev < 130) build(fen, u); if (p > 12 && Math.abs(now.cp) > 450) break; prev = now.cp;
  }
}
console.log(n + " puzzles from " + games + " games");
