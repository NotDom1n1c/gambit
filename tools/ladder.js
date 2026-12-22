// node tools/ladder.js <seconds> : the bots play each other, so their order can be checked
const B = require("../brain.js"), { Game, AI } = require("../engine.js"), sq = i => "abcdefgh"[i & 7] + (8 - (i >> 3)), uci = m => sq(m.f) + sq(m.t) + (m.pr || "");
const old = (d, q, j) => g => { AI.maxNodes = 45000; return AI.bestMove(g, { depth: d, qs: q, jitter: j }).move; }, neu = (o, j) => g => { const u = B.think({ fen: g.fen(), ...o }).move; return g.legalMoves().find(m => uci(m) === u); };
const P = { oldNova: old(3, true, 0), viktor: old(2, true, 35), sofia: old(3, true, 20), maximus: neu({ depth: 5, nodes: 60000 }), nova: neu({ ms: 300 }) };
const pair = process.argv[3].split(","), end = Date.now() + process.argv[2] * 1000; let a = 0, n = 0;
while (Date.now() < end) { const g = new Game(); for (let i = 0; i < 6; i++) { const L = g.legalMoves(); g.make(L[Math.random() * L.length | 0]); } const f = n % 2; let r = .5; for (let i = 0; i < 200; i++) { if (!g.legalMoves().length) { r = g.inCheck(g.turn) ? ((g.turn === "w") === (f === 0) ? 0 : 1) : .5; break; } if (g.half > 60 || g.insufficientMaterial()) break; const p = (g.turn === "w") === (f === 0) ? pair[0] : pair[1]; g.make(P[p](g)); if (Date.now() > end + 15000) break; } a += r; n++; }
console.log(pair.join(" vs ") + ": " + a + " / " + n);
