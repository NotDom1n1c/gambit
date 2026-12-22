// node tools/brain-test.js : move counts against known numbers, mates, speed
const B = require("../brain.js");
const T = [["rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", 4, 197281], ["r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1", 3, 97862], ["8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1", 5, 674624], ["r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1", 4, 422333], ["rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8", 3, 62379]];
let bad = 0; const ok = (c, t) => { console.log((c ? "ok  " : "BAD ") + t); if (!c) bad++; };
for (const [f, d, n] of T) { const r = B.perft(f, d); ok(r === n, "perft " + d + " " + r + " / " + n); }
const P = [["6k1/5ppp/8/8/8/8/8/K2R4 w - - 0 1", "d1d8", 1], ["r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4", "h5f7", 1], ["2bqkbn1/2pppp2/np2N3/r3P1p1/p2N2B1/5Q2/PPPPKPP1/RNB2r2 w - - 0 1", "f3f7", null], ["r1b1kb1r/pppp1ppp/5q2/4n3/3KP3/2N3PN/PPP4P/R1BQ1B1R b kq - 0 1", "f8c5", 3]];
for (const [f, m, k] of P) { const r = B.think({ fen: f, ms: 1500 }); ok(r.move === m && (k == null || r.mate === k), f.slice(0, 26) + " " + r.move + " mate " + r.mate + " depth " + r.depth); }
let r = B.think({ fen: "4k3/8/8/8/8/3K4/8/8 w - - 0 1", variant: "koth", ms: 300 }); ok(r.mate === 1, "king of the hill sees the hill " + r.move);
r = B.think({ fen: T[0][0], ms: 1000 }); console.log("start", r.move, r.cp, "depth", r.depth, Math.round(r.nodes / r.ms) + "k nodes/s", r.pv.join(" "));
r = B.think({ fen: T[1][0], ms: 1000 }); console.log("busy ", r.move, r.cp, "depth", r.depth, Math.round(r.nodes / r.ms) + "k nodes/s", r.pv.join(" "));
process.exit(bad ? 1 : 0);
