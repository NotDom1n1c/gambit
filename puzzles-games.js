/* 558 puzzles from games GAMBIT's engine played against itself. Position before the mistake | the mistake | the winning line | rating (estimated) | theme */
(() => { const sq = i => "abcdefgh"[i & 7] + (8 - (i >> 3)); `
rn2r1k1/2b2pp1/2pq1n1p/pp1P1B2/2PNp3/1P6/PB1P1PPP/2RQ1RK1 w - - 2 18|d5c6|d6h2|500|mate in 1
r2qkb1r/pp3ppp/2p3n1/1B1PPb2/1n6/B4N2/P1P2PPP/RN1QK2R w KQkq - 0 9|d5d6|b4c2|500|fork
rnb1rbk1/pp3ppp/2ppq2n/4P3/3PQ2P/P1NBB3/1P3PP1/R3K1NR b KQ - 1 13|d6d5|e4h7|500|mate in 1
rn3rk1/ppp2pbp/6p1/3pp1q1/8/2N4b/PPPPBPPP/R1BQ1RK1 w - - 2 11|c3a4|g5g2|500|mate in 1
rn1qk2r/1pp1pp1p/7p/p2p4/5P2/3P2PB/P1PNP2P/Q3KR2 b kq - 0 10|d8d6|a1h8|500|mate in 1
r2q1knr/1b1p1ppp/1pp3n1/1p2N3/3PP3/6N1/P1P1BPPP/R2QK2R b KQ - 4 13|d8b8|e5d7|500|fork
r2qkbnr/p5pp/p3bp2/2p1N1BQ/2N1P2P/8/PPP2PP1/R3K2R b KQkq - 1 11|e6f7|h5f7|500|mate in 1
r1b1kb2/pp2p1p1/7r/2p2p2/P1Pq1Bn1/1P6/2QP1PB1/R3RNK1 w - - 4 22|f4d6|d4f2|500|mate in 1
rnbqkb1r/pppp1pp1/2n5/3Np2p/8/3BPQ2/PPPP1PPP/R1B1K1NR b KQkq - 1 5|d8g5|d5c7|500|fork
rnb1r1k1/pp3ppp/2p5/2Bp4/P3q3/5NP1/5P1P/1R1QR1K1 b - - 1 19|e4g6|e1e8|500|mate in 1
rnb1k1n1/p1p2p1p/1p6/3N4/3bP3/7P/PPP2PP1/R2K1B1R b q - 0 13|g8h6|d5c7|500|fork
rnb1k1nr/pp1pbpp1/2p5/1P4q1/2PP4/N2B1P1p/PB2QPPP/2R1R1K1 w kq - 0 17|c1c3|g5g2|500|mate in 1
4r1kr/p1b3pp/p1b2p2/2Pp3q/8/1Q1BPN2/1B3PPP/3R1RK1 w - - 0 23|f3g5|h5h2|500|mate in 1
rnbqkb1r/1pp1pppp/3p1n2/1N6/4P3/P2P3P/1B3PP1/2RQKBNR b K - 2 10|a8a6|b5c7|500|fork
rnb2r1k/1p3p1p/2p2q2/p6Q/2NPBP2/8/PP4P1/2R1K1N1 b - - 1 25|a8a6|h5h7|500|mate in 1
r3kb1r/pp2ppp1/2pp3p/5b2/3Pn3/1PP1PN2/qB3PPP/2RQKB1R w Kkq - 0 12|b2a3|a2f2|500|mate in 1
rnbqk2r/1pp2nbp/3p4/p3p1pQ/2BPP3/2P3B1/PP3PP1/RN2K1NR b KQkq - 1 10|e8e7|h5f7|500|mate in 1
4k3/5p1p/4nBp1/1p6/1p6/1R3PP1/P1r1P1KP/8 w - - 2 33|f6e5|c2e2|500|endgame
2Qbk1n1/3n2p1/4p1r1/B5Np/3q3P/3P4/1P3PP1/R4K2 b - - 0 28|d4b2|c8d8|500|mate in 1
rnbqr1k1/p1pp1pp1/1p1bpn2/4N2p/P1PB4/1P1BP3/3P1PPP/RN1Q1RK1 b - a3 0 10|g8h8|e5f7|500|fork
r1b3kr/1pp2pb1/2np2p1/p3q3/2B1P1p1/P1P5/1P3PPP/RN1QNRK1 w - - 2 18|e1d3|e5h2|500|mate in 1
rn2R3/5npk/p1p3r1/3qB3/P6p/2P3N1/2Q2PP1/4R1K1 w - - 0 27|g3f1|d5g2|500|mate in 1
rnb1k1nr/pppp1ppp/5q2/2b1p3/2N5/2P3P1/PP1PPPBP/R1BQK1NR w KQkq - 5 6|g3g4|f6f2|500|mate in 1
5b1r/6p1/4P3/pk1n1P2/3Q3p/7P/6P1/7K b - - 5 44|a5a4|d4d5|500|endgame
8/6k1/3R4/6p1/1p2B1K1/1P6/3br3/8 w - - 8 57|d6c6|e2e4|500|endgame
8/p7/5kp1/1R4b1/4B3/2r2K2/7P/8 w - - 10 46|e4d3|c3d3|500|endgame
4r1k1/ppp2ppp/2n3r1/6B1/P2P4/2Pp3q/1P1Q1P1P/R3R1K1 b - - 10 25|g6d6|e1e8|500|mate in 1
4k3/1p6/p6p/b1p2p1P/2P2p2/6n1/2K3P1/3R1B2 b - - 3 49|a5e1|d1e1|500|endgame
rnb1kbnr/pppp1pp1/5q2/1B1Np2p/3P4/4P3/PPP2PPP/R1BQK1NR b KQkq - 1 5|f6h4|d5c7|500|fork
5qk1/5ppp/2Q5/2p3r1/3p2n1/1P1B4/3P1P1P/R6K w - - 6 32|c6a8|g4f2|500|mate in 1
1r6/2p1kp2/2p2n1p/4p1p1/Q1B1P3/b1P4P/5P1P/6K1 b - - 0 28|f6h5|a4a3|500|endgame
3rr1k1/ppp2ppp/8/3N1n2/4R3/3P4/PPP2P1b/1RK2B2 b - - 1 25|d8d7|e4e8|500|mate in 1
rn2k1nr/ppp2pp1/3b4/3pq2p/P2Np3/2PPP3/1P2QPPP/RNB2RK1 w kq - 1 12|d4f5|e5h2|500|mate in 1
4r1k1/p4ppp/8/3P4/Q3PqP1/5N2/Pr4PP/5K1R b - - 6 28|f4e3|a4e8|500|mate in 1
rnb1k2r/1ppp1ppp/5q2/8/p1P1p1n1/1PN1P1P1/P2PNPBP/R2QK2R w KQkq - 2 10|c3b5|f6f2|500|mate in 1
3Q4/3R2b1/p5kp/P3p3/8/2P3PP/1Pq2P2/6KR w - - 5 35|g1h2|c2f2|500|mate in 1
r1br2k1/1pq2ppp/p7/2b2N2/P1n3QN/7P/5PP1/2R2RK1 b - - 3 21|c5d6|g4g7|500|mate in 1
rnb1kb2/pp3pp1/2p4n/q3p2p/4N2P/2pP1NP1/PP2PPB1/R2QK2R w KQq - 0 10|a1b1|c3c2|570|fork
8/2p4p/pp3k2/8/N3Kn2/1P6/P1q5/R4R2 w - - 0 31|e4d4|c2d3|570|mate in 1
1r1qkb1r/p1p1pppp/1p1p1n2/3P1b2/PnP5/2N1BN2/1P2PPPP/R2QKB1R w KQk - 2 8|c3b1|b4c2|570|fork
1r1qkb1r/R3npp1/3pb3/3Np2p/4P3/1p1P1N1P/1P1PKPPR/2BQ4 b k - 0 17|b8b5|d5c7|570|fork
2kr1bnr/pp1b1pp1/2n5/1Bp1p2p/8/4PNN1/PPP2PPP/R1BKR3 w - - 5 12|f3g5|d7g4|570|mate in 1
8/7k/3P1p1p/R2BnN1p/1pr5/5p2/5PK1/8 w - - 0 46|g2f1|c4c1|570|mate in 1
r4rk1/pb1p1ppp/2n5/1B6/3Pn2P/4PNq1/1P4P1/RN1Q1K1R w - - 0 15|d1c1|g3f2|570|mate in 1
1r1qk2r/1pp2ppp/8/p1bpp3/Nn6/1P1K2N1/P2P1PPP/B2Q1B1R w k - 8 17|d3c3|c5d4|570|mate in 1
r2q2k1/1p3p1p/p3b1p1/2p1n3/P1P1P2P/5PR1/2PN2P1/2Q1K1NR w K - 0 19|c2c3|e5d3|570|fork
r5k1/1p3pp1/8/3R4/6N1/pP2P1nP/r4PP1/2R3K1 w - - 2 31|d5d6|g3e2|570|fork
4k3/1R6/5pp1/p3p2p/b6P/1p2P1K1/5PP1/8 w - - 2 33|g3f3|a4c6|570|fork,endgame
3rkb1r/1pp2pp1/5n1p/p1P1p3/1P1n3P/P1N1BP2/5PP1/R3KB1R w KQk - 1 14|c3e4|d4c2|570|fork
1kB3R1/5p2/6p1/p6p/7P/1P4P1/2r2b2/5K2 b - - 0 41|a5a4|c8f5|570|endgame
5k2/2R2p2/8/7p/5P2/3RP3/5q2/3K4 b - - 1 57|f7f5|d3d8|570|mate in 1
r3qnk1/1p3p1p/2p3pQ/3P1bN1/1p6/7P/PB3PP1/R5K1 b - - 0 25|e8b8|h6g7|570|mate in 1
3rr3/1k4Q1/2p1bn2/p3B3/3p4/q4NPP/PbP2PK1/1R6 b - - 0 36|b7c8|g7c7|570|mate in 1
2rr4/4nk2/p3Np2/P1R5/6Q1/4P3/1P3PPP/6K1 w - - 11 39|g4e4|d8d1|570|mate in 1
rn4k1/pb3ppp/1p6/6q1/P5N1/5PP1/1PP1N2P/2RQ2K1 b - - 0 25|g5a5|d1d8|570|mate in 1
2r3k1/3R3p/2n1p2p/4P3/BP3p1P/PK3N2/5bP1/8 w - - 1 32|d7d4|c6d4 f3d4 f2d4|580|endgame
2kr4/1p2pp2/6p1/4P2p/P6n/2Rb1P2/1K3P2/3R4 b - - 3 30|c8d7|c3d3 d7e6 d3d8|580|endgame
r1bqk1nr/pppp1p1p/6p1/4p3/Pn1P4/4P3/1PP2PPP/RN1QKBNR w KQkq - 0 6|d1f3|b4c2 e1d1 c2a1|580|fork
3k4/p4q1p/1bp3p1/3pQ3/3P2B1/P7/5PPP/3n2K1 w - - 0 33|a3a4|f7f2 g1h1 f2f1|580|mate in 2
r2q1rk1/1b1p1p1p/pp1b1n1p/2pNp3/2PnP3/1B1P3N/PP3PPP/2RQ1RK1 b - - 3 13|d8e8|d5f6 g8h8 f6e8|580|fork
1rbqkb1r/pp2p1pp/8/2pp2B1/1n6/3P2Q1/PPPN1PPP/R3KB1R w KQk - 0 12|g3h4|b4c2 e1d1 c2a1|580|fork
r1b1k2r/p1p1q1bp/1pp1p1pn/8/2P1B3/8/PP1P1PPP/RNBQ1RK1 b kq - 3 11|e7f8|e4c6 c8d7 c6a8|580|fork
r5k1/6p1/5p2/4n2p/p1P2N1P/P4PK1/1r4P1/3RR3 w - - 3 33|g3h2|e5f3 h2h3 f3e1|580|fork
r2qkbnr/1bpp1ppp/2n5/pN2p3/N7/P3P2P/1PPP1PP1/R1BQKB1R b KQkq - 2 8|d8h4|b5c7 e8d8 c7a8|580|fork
r1b1kb1r/pp2pppp/7n/q1p5/Nn1pP3/1P1P1NP1/P1P1QP1P/R1B1KB1R w KQkq - 2 9|a2a3|b4c2 e1d1 c2a1|580|fork
rn1qkbnr/ppp2ppp/8/1N2pb2/2Bp4/4P2P/PPPP1PP1/R1BQK1NR b KQkq - 1 5|d8f6|b5c7 e8d8 c7a8|580|fork
r3kb1r/5pp1/2p1bn1p/p3p3/7P/2N2B2/PPP2PP1/R1B1K2R b KQkq - 3 16|f6h7|f3c6 e6d7 c6a8|580|fork
r4bnr/pp2ppp1/2k4p/2ppP3/1n6/N4N2/PPPP1PPP/R1B1K2R w KQ - 4 10|a3b1|b4c2 e1d1 c2a1|580|fork
8/2p1k1pp/8/7P/2n1N1P1/4P3/r2BKP2/8 w - - 1 44|e2f3|c4d2 e4d2 a2d2|580|endgame
2r1kb1r/p4ppp/8/1p1P4/1P1p4/3P4/2P2PPP/R3KB1R w KQk - 0 20|a1a5|f8b4 e1d1 b4a5|580|fork
r1bqkbnr/ppp1pppp/3p4/8/1nNP4/4PQ2/PPP2PPP/R1B1KBNR w KQkq - 1 6|h2h3|b4c2 e1d1 c2a1|580|fork
r3qrk1/pbpp1p2/1pnbpp1p/8/1P1PN3/P4N2/2P1PPPP/R2QKB1R b KQ - 2 12|a8d8|e4f6 g8g7 f6e8|580|fork
2r3k1/p2Q1pp1/1p4q1/8/3Pr3/5NP1/5PP1/5RK1 b - - 3 33|g6h7|d7c8 e4e8 c8e8|580|mate in 2
2krr3/pb1n1pp1/n1pP3p/p7/P4qB1/2P3N1/1P3PPP/R2QR1K1 w - - 1 21|g1h1|e8e1 d1e1 f4g4|580|fork
1k1r4/5p2/p1p2P1p/P3n2P/1Pp5/2P5/3p1RB1/1q1Q2K1 w - - 0 37|f2d2|b1d1 d2d1 d8d1|580|endgame
3r2k1/1p4p1/p3p3/r6P/1n2p1B1/2N1P3/1PP5/2R1K3 b - - 0 31|d8c8|g4e6 g8f8 e6c8|580|fork
6k1/p1p1r2p/PrB3p1/5p2/4p3/6B1/P4PPP/1R2R1K1 w - - 2 27|e1e3|b6b1 e3e1 b1e1|580|mate in 2
5k2/5pp1/4b2p/R7/8/5BP1/P4PKP/2r5 w - - 3 39|f3c6|c1c6|590|endgame
8/p4pk1/2n4p/8/PrNp4/6PR/3P3P/6K1 w - - 3 36|a4a5|b4c4|590|endgame
2r2k2/ppN3pp/2n2p2/8/2P5/P7/1P3PP1/3R2K1 w - - 1 27|f2f4|c8c7|590|endgame
8/1pn3p1/p3pk1p/8/P7/3r4/1P1B1PPP/4R1K1 w - - 0 25|e1a1|d3d2|590|endgame
R3nk2/3B1p1p/8/3p2p1/4p3/2P3PP/2KN1r2/8 b - - 4 36|f8g7|a8e8|590|endgame
r1bqkb1r/1pp2p1p/2n2np1/p2pp1N1/8/N3P1P1/PPPP1PBP/R1BQ1RK1 b kq - 1 7|e8d7|g5f7|590|fork
8/4pk2/1p2p1p1/6P1/PbrR1P1p/4PK1P/1B6/8 b - - 1 41|c4c2|d4b4|590|endgame
8/1pp2Pbp/4R2P/pk6/8/2n3P1/6K1/8 b - - 0 38|g7h6|e6h6|590|endgame
r7/p2k1p1p/1p2p2p/8/3b4/1P1R2P1/P4P1P/5K1R b - - 0 20|d7e7|d3d4|590|endgame
1k3r2/ppp2ppp/4p3/4b1B1/4P3/7P/PPP2PP1/R5K1 w - - 1 21|g5d8|f8d8|590|endgame
1r6/8/1p1R1p2/1bp2k1p/8/2P4P/2P2P1B/3K4 b - - 3 35|b5c6|d6c6|590|endgame
8/8/4k1P1/8/1p1brPK1/3R2P1/8/8 b - - 0 44|e4e1|d3d4|590|endgame
4r3/2p2bB1/3k3p/1p3p1P/p4N2/P4P2/1PP2KP1/8 w - - 0 35|g7f8|e8f8|590|endgame
3r4/ppk5/7p/8/2bN1P2/2p3P1/P1P3KP/3R4 w - - 3 45|d1h1|d8d4|590|endgame
2kr1r2/1n1b1ppQ/p3p3/4P3/Pp6/4N3/1q2BRPP/RN4K1 b - - 1 26|b7c5|e2a6|630|sacrifice
2B2k2/pp1R1p1p/8/3p4/3P4/PPq5/8/1K4R1 w - - 8 33|c8b7|c3b3|710|endgame
3r4/2p1b1k1/p1P1Q3/3R4/1P1P4/7P/6PK/3q4 b - - 0 44|d8d5|e6e7|710|endgame
q5kr/7p/6p1/2Q3p1/1p6/7P/5PP1/3R2K1 b - - 0 33|a8a4|d1d8|720|endgame
1r1qr1k1/p4p1p/2p3p1/3pPn2/5PBb/2PP3Q/PP6/R1BK3R b - - 1 24|h4e7|h3h7 g8f8 h7h8|730|mate in 2
8/p2r3n/1p4R1/1kp5/7r/P2N4/5K1P/1R6 b - - 1 39|b5a4|d3c5 a4a3 c5d7|730|fork
2r3k1/3Rn3/8/2b1p1N1/8/3K1PPP/8/8 w - - 1 55|d3c2|c5e3 c2d3 e3g5|740|endgame
5r2/1R3Nkp/5pp1/3p4/3P1n2/5P1P/5K2/8 w - - 4 41|f2g3|f4h5 g3f2 f8f7|740|endgame
6k1/8/p4Rp1/4r3/p5P1/b2P4/1r3PP1/2R3K1 b - - 0 33|b2b6|c1c8 g8g7 f6b6|740|endgame
4r1k1/5pp1/7p/pR1N4/P2bp1Pn/B6P/3P1P2/6K1 b - - 1 41|e8c8|d5e7 g8h7 e7c8|740|fork
r2q1rk1/1p1n1pb1/2p3pp/p2N4/P2p2bR/1P4P1/2P1PPP1/2RQKBN1 b - - 0 15|d8c8|d5e7 g8h7 e7c8|740|fork
2bqr1k1/p1pp1pp1/p7/2Q4p/P6P/5Nn1/1PP3P1/RNB2K2 w - - 1 16|f1f2|g3e4 f2g1 e4c5|740|fork
r5k1/2p2p1p/1p4p1/3q4/3BpQ2/2P5/1P1R1PPP/6K1 w - - 5 25|b2b3|a8a1 d2d1 a1d1|740|mate in 2
r4rk1/1p2Npp1/2p4p/p7/4Nq2/5B2/P1Q2P2/2R2K2 b - - 4 24|g8h7|e4f6 h7h8 c2h7|740|mate in 2
5rk1/1p1R1ppp/p1p5/5Q2/2P5/7P/2P3K1/1r6 w - - 1 33|g2f3|b1f1 f3g4 f1f5|740|endgame
r1b1r3/5k2/p2ppp1p/1p4p1/1n2PN2/4R2P/PPP2PP1/R1B3K1 w - - 2 27|f4e2|b4c2|740|fork
rnb2rk1/ppppbpp1/7p/1P1N1q2/4pN2/4P3/P1PP1PPP/R2QKB1R b KQ - 4 9|f8e8|d5c7|740|fork
4k3/5p1p/6p1/2pP1N2/2Q5/2q4P/6P1/4rRK1 b - - 0 40|c3c4|f5d6 e8d7 d6c4|740|fork,endgame
1rbqkbnr/pppppppp/2n5/1N6/2PP1B2/8/PP2PPPP/R2QKBNR b KQk - 2 5|f7f6|f4c7|740|fork
rn5r/1bp1kp2/3p2pp/8/P3n3/N1P2N2/4PPPP/2KR1B1R w - - 0 15|c1b2|e4f2|740|fork
4r1k1/2b2pp1/2p5/3q3p/1P1PN1nn/2PBP3/2QB1PP1/5K2 b - - 4 27|g8h7|e4f6 h7h8 f6d5|740|fork
r1b1k2r/p3ppbp/1ppp2p1/4P3/1nPP4/5N2/PP2NPPP/R1B1K2R w KQkq - 1 13|c1d2|b4c2 e1d1 c2a1|740|fork
rn2kb1r/1p2pp1p/1p1p3p/3N4/4P3/6PB/PP3P1P/R3K1R1 b Qkq - 1 12|e7e6|d5c7 e8e7 c7a8|740|fork
6k1/1p3pp1/5p2/3NbR2/1r2P3/r6P/8/2R4K b - - 1 32|g8h8|f5h5 h8g8 c1c8|740|mate in 2
3r4/1R1n2p1/5p2/R2Pb2p/7P/5kP1/P4P2/4K3 w - - 3 40|b7b4|e5c3 e1f1 c3b4|740|fork,endgame
3r4/p3kpbp/p4n2/1pN3p1/1P2P1P1/P7/1BP3PP/5R1K w - - 2 29|f1f4|d8d1 f4f1 d1f1|740|mate in 2
2r1kb1r/5ppp/p3q3/1p3p2/8/PP1PpN1P/5PP1/R2Q1K1R w k - 0 22|a1c1|e3e2 d1e2 c8c1|740|fork
3k2nr/ppp2p2/5q1p/4p3/PnP5/1PN1QP2/1K3PPP/5B1R w - - 0 18|b2a3|b4c2 a3b2 c2e3|740|fork
4r3/1pknBpb1/2pp2p1/2q1p1N1/2P1P3/3P4/P3B1P1/1K1Q1R2 b - - 0 23|f7f5|g5e6 c7c8 e6c5|740|fork
3r1rk1/2pq1pp1/7p/Qp1Nnb2/2P1p3/P3P3/3PBPPP/4K2R b K - 0 22|g7g6|d5f6 g8g7 f6d7|740|fork
5rk1/2p2pp1/p2q1n1p/3nr3/3p4/3B2P1/2PPNP1P/R2QKR2 w Q - 0 24|c2c4|d5b4|750|quiet move
8/pk3p2/b1pBp1p1/P3P3/2P1K3/1r4P1/4PP2/2R5 b - - 13 32|f7f5|e5f6|750|quiet move,endgame
8/5pp1/8/Pk5p/6P1/7P/1K3P2/8 b - - 0 63|b5c4|a5a6|750|quiet move,endgame
6k1/2P2p2/r3pP1p/4b3/P7/2p1P3/6PP/5RK1 b - - 0 32|g8h7|c7c8q|750|promotion,quiet move,endgame
r3kb1r/1pp1ppp1/2nq1n1p/p2p4/2PP4/3bPN2/PP3PPP/R1BQK1NR w KQkq - 0 9|c4d5|c6b4|750|quiet move
r1b1k1nr/ppp2ppp/8/3p4/P2P3q/BPP1b3/4Q1PP/RN2KB1R w KQkq - 2 11|e1d1|c8g4|750|quiet move
r1b5/bp2k1p1/2p2r1p/p2p1P2/2P3P1/5N1P/PPBPnP1K/1RB2R2 b - - 3 24|c8d7|f1e1|750|quiet move
2r2kr1/R6p/5p2/7b/8/1NP1p2P/PP2Nb2/2K2R2 w - - 0 27|e2d4|e3e2|750|quiet move
6k1/p1p2p2/2pr4/6q1/P4NB1/1PQP2K1/6PP/8 b - - 2 36|c6c5|h2h4|750|quiet move
rnbqk2r/1pppbppp/p7/3nP3/4P2P/P7/1PP2PP1/R1BQKBNR w KQkq - 0 8|g2g4|d5b6|750|quiet move
r1b1r1k1/ppqp2pp/8/1B2p1p1/Pn1pP1Q1/2PP4/1P3PPP/R4RK1 w - - 0 15|b5c4|d7d5|750|quiet move
r2qkbnr/pppbpppp/n2p4/6N1/2B1P3/2P5/PB1P1PPP/RN1QK2R b KQkq - 2 7|d7c6|c4f7 e8d7 d1g4 e7e6 g4e6|750|mate in 3
8/2P5/5pk1/B4p2/7r/6r1/6B1/6K1 b - - 0 55|h4h3|c7c8q|750|promotion,quiet move
8/8/1PN5/5k2/7p/1K2pp1P/2P5/8 b - - 0 51|f5f4|b6b7|750|quiet move,endgame
r1bqkb1r/pp3ppp/3p1n2/2B1p3/PP6/5N1P/2P1PPP1/RN1QKB1R b KQkq - 0 11|c8e6|c5e3|750|quiet move
rnb1kbnr/1p2pppp/8/p2q4/3P4/6P1/PP3P1P/RNBQKBNR w KQkq - 0 7|d1a4|c8d7|750|quiet move
r1bqk2r/pppnpp1p/P2p1npb/8/8/2N3P1/1PPPPPBP/R1BQK1NR b KQkq - 0 6|d7e5|a6b7 c8b7 g2b7|760|fork
1k2r3/1p4pp/2p2p2/8/1P3PQq/P3r2P/6K1/R4R2 b - - 2 31|h4h3|g4h3 e3h3 g2h3|760|endgame
8/2n2k2/1R1P2p1/7p/3K3P/8/8/4r3 b - - 0 57|e1e8|d6c7 e8c8 b6c6|760|endgame
r1bqk2r/1pp1bppp/P1n1pn2/3p4/8/2N1PN2/P1PP1PPP/1RBQKB1R b Kkq - 3 7|g7g5|a6b7 c8b7 b1b7|760|fork
5rk1/5pp1/3Np2p/3pNb2/3P2n1/2P5/4rPPP/3R1RK1 w - - 2 24|g1h1|g4f2 f1f2 e2f2|800|sacrifice,fork
r2qkb1r/pbppppp1/1pn2n1p/3N4/2P2B2/3P3P/PP2PPP1/R2QKBNR b KQkq - 4 6|b7a6|d5c7 d8c7 f4c7|800|sacrifice,fork
3r4/2k2r2/pp3pp1/3b4/3B4/1P4P1/P2R3P/4R1K1 b - - 1 37|d5f3|d4b6 c7b6 d2d8|800|sacrifice,endgame
1n1qkbnr/2ppppp1/8/1N5p/1p1PbB2/2P4P/1P2PPP1/3QKBNR b Kk - 1 9|e4b7|b5c7 d8c7 f4c7|800|sacrifice
r2qkb1r/ppp1pppp/5n2/3pNb2/1n1P4/P7/1PP1PPPP/R1BQKBNR w KQkq - 1 6|c1d2|b4c2 d1c2 f5c2|800|sacrifice,fork
3rr1k1/p1pq1pp1/Pp5p/4p3/5nQ1/3P3P/PP1B1PBP/R4RK1 w - - 7 21|g2h1|f4h3 g4h3 d7h3|800|sacrifice
rn1qkb1r/pp1bppp1/5n2/2p1P2p/2B4P/5N2/PPP1NPP1/R2QK2R b KQkq - 0 10|d7f5|c4f7 e8f7 d1d8|800|sacrifice
r2q2nr/p1p3p1/1p1b1k1p/1N1pnp2/4p3/PP2P1Q1/2PP1PPP/R1B1NRK1 w - - 1 14|f2f3|e5f3 f1f3 d6g3|800|sacrifice
7R/2pr4/p3b1p1/P1p1p1k1/2P1P3/1PKB1P2/8/8 w - - 1 46|h8c8|d7d3 c3d3 e6c8|800|sacrifice,endgame
rn2kbr1/pp2pppp/3p1n2/q5N1/2BP2b1/2N5/PPPQ1PPP/R1B1K2R b KQq - 2 8|d6d5|c3d5|810|sacrifice
1nq1r3/1pp2ppp/2kp1b2/r7/2PBP3/2N2Nn1/P2P3R/R2QK3 w Q - 0 16|h2h7|g3e4|810|sacrifice
4Q3/5pkp/3r4/4pq2/p6P/2P1P3/P4P2/4K2R w K - 1 35|h1f1|f5b1|870|endgame
rnb1kbnr/pppp1p1p/6p1/4P3/4q3/1P6/P1PK1PPP/RNBQ1BNR w kq - 0 6|b1c3|f8h6 f2f4 h6f4|890|mate in 2
7r/pp2k3/2p4p/5Bp1/4Np2/PPP1b3/4r1PP/3R3K b - - 2 31|h8f8|d1d7 e7e8 e4d6|890|mate in 2
r2b2k1/3b1pp1/3p3p/1p1PP2N/3pP3/rP5P/2P1B1P1/1K1RR3 w - - 0 34|h5g7|a3a1 b1b2 a8a2|890|mate in 2
4r3/N7/1p4pp/2k5/1pP1n3/2b3PP/P1B3K1/3R4 b - - 2 38|e8e7|d1d5 c5c4 c2b3|890|mate in 2
6k1/5pp1/1p6/p6p/P1QN1nqP/1P4P1/5P2/6K1 w - - 0 34|g1h2|g4h3 h2g1 h3g2|890|mate in 2
r1k2b2/p5p1/2p1p2q/2p1B3/2P3P1/PQ1P3r/1P3P2/R3R1K1 w - - 0 27|a1d1|h3h1 g1g2 h6h3|890|mate in 2
1n1qkb1r/2p1pp2/b2p1N1p/7P/pP4p1/8/1BPPPPP1/Q3KB1R b Kk - 0 13|e7f6|b2f6|890|fork
2rq1rk1/p1p1bpp1/1p1p4/7p/P1PpP3/4n2P/1PQBPPP1/3RKB1R w K - 1 16|f2e3|e7h4 g2g3 h4g3|890|mate in 2
rnb1k1nr/ppq2pb1/2p3pp/4p3/P2PN3/2PB1Q1N/1P3PPP/4RRK1 b kq - 1 14|e5d4|e4f6 e8f8 e1e8|890|mate in 2
2k1r3/3p1p2/p4np1/P1p4p/8/1PP2P1P/3Q2Pq/R1B2K2 w - - 0 30|d2f4|h2h1 f1f2 h1e1|890|mate in 2
r4rk1/pp1bnpp1/4p3/1N1p2P1/5q2/PP1B1N1p/2P2P1P/R2Q1RK1 w - - 1 18|a1c1|f4g4 g1h1 g4g2|890|mate in 2
1r1r2k1/1bp1qpp1/1bn5/1N1p2Np/3P1p1P/P1P1P1P1/2Q2PB1/1R3RK1 b - - 1 26|f4e3|c2h7 g8f8 h7h8|890|mate in 2
2r4k/R6p/2N2pp1/1n6/3P2PP/5K2/8/8 w - - 2 47|a7a6|c8c6|890|endgame
7k/1R2Np2/p2bp2p/1b6/5r1P/7B/8/7K b - - 5 44|f7f6|e7g6 h8g8 h3e6|890|mate in 2,fork
rnbqk2r/pp1p1ppp/3pp3/8/3PnB2/8/PPPNPPPP/R2QKB1R b KQkq - 3 7|d8h4|g2g3|900|quiet move
5rk1/3nnppp/b1pp1q2/R3p3/4P1P1/2P1BB1P/1rP2P2/3QK1NR b K - 0 18|a6b5|d1c1|900|quiet move
2r1kb1r/p3pppp/5n2/3p1b2/1n6/PPN5/1BP1PPPP/2KR1BNR b k - 0 12|b4a6|e2e4|900|quiet move
r1bqk2r/1p1p1pp1/3b1n1p/p1pNp3/2BNP2P/8/PPPP1PP1/R1BQR1K1 b kq - 0 11|e5d4|e4e5|900|fork,quiet move
1r2r1k1/2q2ppp/5n2/p2pN3/P4P2/1nP1P1P1/1BQ4P/1R1R2K1 b - - 0 26|b8b4|b2a3|900|quiet move
rn1qk2r/pbpp1pp1/4p3/1PbP3p/4PPn1/2P2N2/1P4PP/RNBQKB1R w KQkq - 3 9|h2h3|g4f2|900|fork,quiet move
rnbqk2r/1pp1bppp/p4n2/2Ppp1N1/7P/3N4/PP1PPPP1/R1BQKB1R w KQkq - 1 10|g5f3|e5e4|900|fork,quiet move
rn1qk2r/3bbp1p/p3pn2/6p1/1pP5/N3PQ2/PB1P1PPP/2R1KBNR w Kkq - 2 11|e1e2|d7c6|900|quiet move
r3k2r/1p2bppp/8/p3pb2/3qN3/P2P4/1P1QBPPP/2KRR3 w kq - 2 18|d2c3|a8c8|900|quiet move
3rr1k1/ppp2pb1/2n2npp/8/q7/2PB3Q/PP3PP1/RNBR2K1 w - - 2 18|h3f3|c6e5|900|quiet move
rnb1kbnr/ppq1ppp1/3p4/2pN3p/P3P3/7N/1PPP1PPP/R1BQKB1R b KQkq - 2 5|c7c6|f1b5|900|quiet move
r1bqkr2/pp1pppb1/2n2npp/P1P1B3/2P5/5N2/4PPPP/RN1QKB1R w KQq - 3 12|e5f4|f6h5|900|quiet move
3r4/1p2k2p/4pp1b/1Nr1p3/3pP3/1P4PP/2P1RP2/1K1R4 w - - 3 25|b5a7|c5a5|900|quiet move
2r1kb1r/1p2pp2/1qp1b2p/p2p2p1/3Pn1PQ/2PNP2P/PBP2PB1/3R1RK1 w k g6 0 18|h4h5|e4f6|900|quiet move
rnb2rk1/1ppp1p1p/p2bp2p/6qP/3P4/2P3P1/PP2PPB1/RN1QK1NR b KQ - 5 9|d6f4|g1h3|900|quiet move
rnb1k1nr/pp2bppp/2p4q/3pp3/8/P1PBPQ1N/1P1P1PP1/RNB2RK1 w kq - 0 9|c3c4|e5e4|900|fork,quiet move
7k/8/8/3P1p2/3P1P2/1r1BB3/4K2b/8 b - - 0 42|h2g3|d5d6|900|quiet move,endgame
rnb1kbnr/pp3p1p/6p1/2pqp3/8/2N4P/PPPP1PP1/R1BQKBNR b KQkq - 1 6|d5c6|f1b5|900|quiet move
1r1qr1k1/1p1n1pp1/2P2b1p/pP6/3P4/2B3Q1/5PPP/4RRK1 b - - 0 30|d7f8|c6c7|900|fork,quiet move
r1b2rk1/1ppp1p1p/p1n1p1p1/q7/Pb1PQ3/1P2P3/1BP2PPP/2KR1BNR w - - 1 11|f1c4|d7d5|900|fork,quiet move
r1bqkbnr/2p1pppp/p1np4/1p6/3PP3/P4N1P/1PP2PP1/RNBQKB1R b KQkq d3 0 5|c8e6|d4d5|900|fork,quiet move
r1bqk2r/1pp2pb1/2n2npp/p2pp3/8/P1NBPN2/1PPP1PPP/R1BQ1RK1 w kq e6 0 9|h2h3|e5e4|900|fork,quiet move
3r2k1/4bppp/2R5/4p3/4P3/P2Pq1P1/1P3NKP/2Q5 b - - 4 31|e3a7|c6c7|900|quiet move
rn1qk2r/pppbnppp/3bp3/3p4/1P2P3/2PB1N2/PBQP1PPP/RN2K2R b KQkq - 2 8|d7c6|e4e5|900|quiet move
rnb1kb1r/p2p1ppp/3qpn2/1pp5/4P2Q/2PPBN2/PP3PPP/RN2KB1R b KQkq - 5 7|c8b7|e4e5|900|fork,quiet move
r2qk2r/p1p2pp1/b1n1p2p/8/P2pN3/3P4/1P1QPPPP/2R1KB1R b Kkq - 0 15|c6e5|d2a5|900|quiet move
1k3r1r/ppp1qpb1/2np1np1/4p3/3P1Q1p/2N1P2P/PPPB1PBP/2KR1R2 w - - 0 16|f4g5|h8h5|900|quiet move
2r2rk1/5pp1/1B5p/p2n4/1bN1p3/1P4P1/4RP1P/R5K1 w - - 0 27|a1d1|d5c3|900|fork,quiet move
r2qkbnr/2p2ppp/p1npb3/4p3/Pp1PP3/2P2N2/1P2QPPP/RNB1KB1R b KQkq d3 0 8|f8e7|d4d5|900|fork,quiet move
r1bqk1nr/1ppp1ppp/p1n5/4p2P/1b2P3/3P4/PPPN1PP1/R1BQKBNR b KQkq e3 0 5|c6d4|c2c3|900|fork,quiet move
5b2/1pk2p2/p7/6R1/P1p1B3/2P4r/4KP1P/8 w - - 1 31|e2d2|f8h6|900|quiet move,endgame
rn1qk2r/1p3ppp/2pbpn2/3p4/1P1PP3/N1P3N1/PB2QPPP/R4RK1 b kq - 0 12|e8g8|e4e5|900|fork,quiet move
4r1kr/3p1pp1/p4n1p/1p1bq3/1P6/P2BP2Q/2PB2PP/1K1R1R2 b - - 5 21|e5g5|e3e4|900|quiet move
2rr2k1/pp3pb1/1q1pbnp1/1Np1p3/2P1P3/P2QBPPp/1PP1N2P/3RR1K1 w - - 5 23|b5d6|c8c6|900|quiet move
2r3kr/2qn1pp1/p1pbp2p/Pp5Q/1P1PB2n/2P2NPP/5P2/R3R1K1 w - - 0 24|g3h4|d7f6|900|quiet move
q4rk1/5ppp/2bb1n2/3p4/7P/2N1PQ2/1PP2PP1/2B1KB1R w K - 2 15|f1e2|d5d4|900|quiet move
r1bqkbnr/2p2p1p/1pn3p1/p2pp3/2P5/3BPN2/PP1PQPPP/RNB1K2R w KQkq d6 0 7|h1f1|e5e4|900|fork,quiet move
3rkb1r/p1pp1pp1/1p2pn2/7p/3PPB2/1P4P1/P1P2PBP/R2R2K1 b k e3 0 13|f8d6|e4e5|900|fork,quiet move
r1bq1rk1/pppp1p1p/n3p1p1/4P3/1b1Pn3/1P4PP/P1PN1P2/R1BQKBNR w KQ - 3 8|g1f3|e4c3|900|quiet move
6k1/5p2/pR3bpp/r2p4/3PpN2/4P1KP/5PP1/8 b - - 6 46|f6d8|b6b8|900|quiet move,endgame
r3kb2/1p1nppp1/2p4r/8/3PN3/2B1P2q/P1Q2P1P/R3K2R w KQq - 3 20|e4g5|h3g2|900|quiet move
rnb2rk1/1p1n1p2/3P1qp1/pN5p/p4P2/2P5/2Q1NBP1/2KR1B2 b - - 2 22|f6e6|b5c7|900|fork,quiet move
r4rk1/p3bpp1/bpp1pn2/3p2Np/4Pq2/2PP1NP1/PP2BP1P/R2Q1RK1 b - - 0 12|f4g4|h2h3|900|quiet move
2kr1b1r/1pp1npp1/p3q2p/P2p4/4p3/2B1P3/1PP1BPPP/R2QK2R b KQ - 1 15|e6f5|e2g4|900|quiet move
2r1r1k1/1p1n1pb1/pq2p2p/3p1p2/P1pP1N2/2N1P1QP/1PPR1PP1/1K2R3 b - - 2 22|a6a5|f4h5|900|quiet move
r4r2/1bqp1p1k/1pnb1npp/p3p3/P1P1P3/2N1BN1P/1P1Q1PP1/RB2KR2 b - - 1 16|h7g8|c3b5|900|quiet move
r1bqk2r/1p1pppb1/1p4pp/1B6/2N1n3/1P2P2P/P3NPP1/R2QK2R w KQq - 2 15|e2d4|e4c3|900|quiet move
r7/1p4p1/5k2/5p2/2N1p1p1/6P1/2pP1P1P/4R1K1 w - - 0 33|g1g2|a8c8|900|quiet move,endgame
rnbqkb1r/1ppp1pp1/5n1p/1p2p3/8/2P1PN2/P2P1PPP/RNBQKB1R w KQkq - 0 6|f1d3|e5e4|900|fork,quiet move
r1bq1rk1/pppp1ppp/3P1n2/8/8/Pn1P1N2/1P2QPPP/RNB1KB1R w KQ - 1 10|e2e7|f8e8|900|quiet move
r1bqkbr1/ppp1pp1p/7p/3p4/3P4/5P2/PPP1PPBP/RN1Q1RK1 w q d6 0 8|d1d3|c8h3|900|quiet move
2r1r1k1/1ppbqpp1/2nbpn2/pN1p3p/P1PP4/4BNP1/1P2PPBP/2RQ1RK1 b - - 0 14|f6e4|c4c5|900|quiet move
2r3k1/1p3p1p/4qnp1/p2p4/Pn1Q4/1PN1PN1P/5PP1/5RK1 w - - 4 27|f3e5|b4c2|900|quiet move
r1bqkb1r/1p1n1pp1/3p3p/2p5/P3nB2/5N1P/P1P2PP1/RN1QKB1R w KQkq - 0 11|f1b5|d8f6|900|quiet move
r1bqkbnr/p1p2ppp/1pn5/3pp3/8/P1NPB3/1PP1PPPP/2RQKBNR w Kkq - 0 6|h2h3|d5d4|900|fork,quiet move
r3kb1r/1p2p2p/p2qNp2/1b3Qp1/8/3pP2P/PPPP2P1/R1B1KR2 w Qkq - 2 18|a2a4|b5d7|900|quiet move
rnbqk2r/ppp2pp1/1b2pn2/2Np3p/8/3PB2N/PPP1PPPP/R2QKB1R w KQkq - 2 7|a1c1|d5d4|900|quiet move
rn1qkb1r/1pp2pp1/p1b2n1p/3pp3/3P3P/2N1PB2/PPP1NPP1/R1BQK2R w KQkq e6 0 9|e1g1|e5e4|900|quiet move
rn1qk1nr/pp2pp1p/2ppb1pB/8/8/2NP3N/PPP1PPPP/2RQKB1R b Kkq - 0 6|e6h3|h6g7|900|quiet move
1R6/3pk2p/p3ppp1/p3n3/P3P2P/6K1/4r1P1/3R4 w - - 2 35|d1d4|e5c6|900|fork,quiet move,endgame
rnb2k1r/2qp1pp1/p3pn1p/1p2b3/2p2N2/3B1QP1/PPPP1P1P/RNB2RK1 w - - 0 12|d3c4|c8b7|900|quiet move
r1bqkbnr/1p2ppp1/2np3p/pBp5/3PP3/N4N2/PPP2PPP/R1BQK2R b KQkq d3 0 6|e8d7|d4d5|900|quiet move
rn3b1r/p5pp/1ppp2k1/5b1q/2P1N1n1/P3BQ2/1P2BPPP/R3K2R b KQ - 6 15|f8e7|e4g3|900|quiet move
5r1k/1b1pqBpp/2pb4/pp5Q/3Pr3/P3P2P/1P1B1PP1/1R3RK1 w - - 7 21|f2f3|e4h4|900|quiet move
r2qk1nr/p4pp1/P1pbpn1p/1p1p4/3P4/2NBPNPb/1PP2P1P/R1BQK2R w KQkq b6 0 11|f3g1|h3g2|900|quiet move
r1bqk2r/pp1p1p1p/2n4p/3p4/Pb6/2N5/1PP2PPP/R2QKBNR w KQkq - 0 9|f1e2|d5d4|900|quiet move
r1b1k2r/1p1n1ppp/pq2p3/3pP3/1b1N1Q2/1P5P/P1P2PP1/RN2KB1R w KQkq - 1 14|b1d2|b4c3|900|quiet move
rn1qk1nr/1p2bppp/2p5/p2pp3/3PB1bP/4PN2/PPP2PP1/RNBQ1RK1 w kq - 0 8|e4d3|e5e4|900|fork,quiet move
rnb1k1nr/1p1p1p1p/2pb1q2/8/p7/4P1PN/Pp2QPBP/RNB1K2R w KQkq - 0 11|e2b2|d6e5|900|quiet move
6k1/5p1p/5np1/3P4/Pb4P1/1bN1P2P/2r1NPBR/3K4 w - - 3 37|d5d6|c2c3 d1d2 c3c2 d2d3 c2d2|900|mate in 3
rn1q1rk1/p2p1pp1/Bpp1p2p/4P3/3P4/1Pn2N1Q/P1P2PPP/R3K2R b KQ - 0 12|c3b1|a6b7|900|quiet move
3q4/1p4k1/pQ2bp1p/P1np1p1P/6p1/3BP1P1/5P2/3R2K1 b - - 7 42|d8c8|d1c1|900|quiet move
3rr3/5p1k/2p1qPbp/1p4p1/pPpBP3/P4P2/3R1QPP/3R2K1 b - - 0 32|e6d6|d4b6|900|quiet move
r1bqkbnr/p3pppp/1pp5/3pnN2/2P5/4P3/PP1P1PPP/RNBQKB1R w KQkq d6 0 6|d1h5|g7g6|900|fork,quiet move
r1bqkb1r/pp3p1p/n1p1pnp1/3p2B1/3PP3/2P2Q1P/PP3PP1/RN2KBNR b KQkq - 1 7|f8g7|e4e5|900|quiet move
2kr1b1r/1pq1p3/p1pn1nQp/8/3P3P/2PBB3/PP3PP1/4RRK1 w - - 3 27|a2a3|h8g8|900|quiet move
1rrq2k1/1b1n1p2/p3p1pp/R4n2/QB1p4/3B1N2/3P1PP1/1N3RK1 w - - 0 25|b1a3|b7c6|900|quiet move
rnbqk1nr/1pp2pp1/4p2p/p1bp4/8/3PN3/PPPBPPPP/R2QKBNR w KQkq d6 0 6|d2c3|d5d4|900|fork,quiet move
2rqkb1r/ppp2p1p/3pnnp1/8/3P4/PP3Q2/1BPN1PBP/R3K2R b KQk - 0 12|a7a6|d4d5|900|quiet move
rn1q1rk1/6pp/p4p2/3bp3/P6B/3R3P/1PQN1PP1/4K2R b K - 2 24|f8e8|c2c5|900|quiet move
r2qkb1r/pp1npppp/5n2/2pp4/4P1b1/2NP3N/PPP1QPPP/R1B1KB1R w KQkq - 1 7|e2e3|d5d4|900|fork,quiet move
r2qk2r/1bppnppp/1pn1p3/b3P1B1/3P4/1pPB1N2/P4PPP/RN1Q1RK1 w kq - 0 13|g5h4|b3b2|900|quiet move
r1bqkb1r/1pp2pp1/2n2n2/p3p2p/8/P2BPN2/1PP2PPP/RNBQKR2 w Qkq - 2 8|a3a4|e5e4|900|fork,quiet move
8/k4p1p/p4q2/1p5p/1P1b4/P4R2/5PP1/4R1K1 b - - 13 38|f6h4|f3f7 a7b8 e1e8 h4d8 e8d8|900|mate in 3
r2qkbnr/2p1pp2/pp5p/3Pn1pQ/8/2N1P1PP/PP3P2/R1B1KBR1 w Qkq g6 0 13|f1e2|g8f6|900|quiet move
1r5k/ppp2rpp/2npb3/1N6/8/Q3P2P/PPP1PqP1/2KR1B1R w - - 8 19|b5a7|b8a8|900|quiet move
rnb1k2r/pp1pbppp/2q4n/8/P3p3/1PN1P2P/1BQP1PP1/R3KB1R b KQkq - 2 12|d7d5|f1b5|900|quiet move
rnb3nr/1ppk1ppp/4p3/8/2Pqp3/1QN3N1/P3BPPP/R3K2R b KQ - 0 16|g8f6|a1d1|900|quiet move
r1bqk1nr/pp1p1pp1/n1pbp2p/8/P1PPP3/1P3N2/3B1PPP/RN1QKB1R b KQkq - 4 7|a6b4|c4c5|900|quiet move
1r1qkb1r/1pp1pppp/p1n2n2/3p2B1/P2P4/2N3Pb/1PP1PP1P/R2QK1NR w KQk - 0 7|g5f6|h3g2|900|quiet move
1k1r1b1r/p1p1pppp/b1p1q3/8/1P1P2n1/P4N2/1BP1NPPP/R2QK2R w KQ - 5 13|g2g3|e6e4|900|quiet move
1rbq1rk1/p2p1pp1/2p1pn1p/P7/1b1P4/1PNBB2P/2P2PP1/R2QK2R w KQ - 1 14|d1d2|f6d5|900|quiet move
6R1/p3b3/Pp2k3/2p5/2P5/1PB1Kp1r/5P2/8 b - - 9 46|e7f6|g8g6|900|quiet move,endgame
2kr1bnr/ppp2ppp/2n1p3/3q1b2/P2P4/N3PN2/1P3PPP/R1BQKB1R w KQ - 0 8|d1d2|f8b4|900|quiet move
rn1q2kr/3p1pp1/bppQ3p/p7/P5n1/2N2NPP/1PP1PPB1/R4RK1 b - - 0 16|d8f6|d6c7|900|quiet move
1k1r3r/1pp1bpp1/p4qn1/P2Pp2p/2P5/2BB1Q1P/1P3PP1/2R1K2R w K - 1 26|d3f5|g6h4|900|quiet move
r2qk1nr/ppp2ppp/3bp3/3p4/3PP3/P1N2BPb/1PP2P1P/R1BQK2R b KQkq - 0 11|d8e7|e4e5|900|quiet move
r1bqk2r/1pp2ppp/2nb1n2/p2pp3/3P4/2P1PN1P/PPQ2PP1/RNB1KB1R w KQkq - 1 7|f1d3|e5e4|900|fork,quiet move
1r1r2k1/pp3pp1/2nb1q1p/3Q4/2P3B1/2P1P3/PP3PPP/R1B1KR2 w Q - 1 19|g4f5|c6e7|900|quiet move
4n3/8/5P2/4K3/8/6k1/8/8 b - - 0 60|g3f2|f6f7|900|quiet move,endgame
r1bqk1nr/ppp2ppp/2n2b2/1N1pp3/3P4/4PN1P/PPP2PP1/R1BQKB1R w KQkq - 2 7|f1d3|e5e4|900|fork,quiet move
1n1qkb1r/3b1ppp/3p1n2/1pp1p3/r2P4/P1PBPN1P/5PP1/RNBQK2R w KQk e6 0 10|d1b3|c5c4|900|fork,quiet move
1r1qk2r/2p1bpp1/p1Pn1n1p/8/Q2N2bP/B1NB4/P2P1PP1/2KR3R w k - 2 19|a4a6|b8a8|900|quiet move
rn1qkb2/1p2ppp1/2p5/p2p4/P2PNB2/1P4pr/2P1PP1P/R2QK2R w KQq - 0 11|f4b8|g3g2|900|quiet move
1k1r4/8/1p1q4/2p5/P1P2N2/1P2Q1P1/2K3P1/8 w - - 5 51|f4e6|d8e8|900|quiet move,endgame
8/8/3R3p/p1p1p3/3bP3/p2K1B2/5kP1/8 w - - 0 64|d3c4|a3a2|900|quiet move,endgame
5rk1/1p2qpp1/3pb3/1P3p1p/1B1N1P2/1P4PP/5K2/RN4R1 b - - 0 28|f7f6|g1e1|900|quiet move
rnbqk2r/1pp2pp1/p4n1p/3Pp3/Pb6/2P3N1/1P1P1PPP/RNBQKB1R b KQkq - 0 7|c8g4|f2f3|900|quiet move
8/6pk/p7/P3pp2/1R6/3K3p/5P2/8 b - - 1 50|h7g6|b4h4|900|quiet move,endgame
r3k1r1/2p1qp1p/1pPbbp2/8/3PP3/1PQ5/3N2PP/2R1KB1R w Kq - 2 22|d2c4|d6b4|900|quiet move
2krr3/p1p2pp1/p3pn2/2bq1b1p/3N4/1PPP1P2/PB1Q2PP/RN4KR w - - 4 14|d2c2|e6e5|900|quiet move
4k3/1p6/1q2p1p1/p4p2/3P3P/2PB2P1/4KP2/1R6 b - - 0 37|b6c6|d3b5|900|quiet move,endgame
rnb1kb1r/1p1p1p1p/pq2p2p/2p5/P3P3/R1NP1N2/1PP2PPP/3QKB1R b Kkq - 3 8|b6b2|a3b3|900|quiet move
1k1rr3/1b2qp2/1p2p1pp/p1PpNn2/P3nN2/1P2P1PP/1Q3PB1/2RR2K1 b - - 0 35|d5d4|c5c6|900|quiet move
rnbq1rk1/pppp1pp1/4p2p/8/1b1PnB2/1P3N1P/P1PNPPP1/R2QKB1R w KQ - 5 7|a1c1|e4c3|900|quiet move
rnb1kbnr/1pqpppp1/p1p5/7p/2N1P3/2PPB3/PP3PPP/R2QKBNR b KQkq - 3 6|d7d5|c4b6|900|quiet move
rnbqk2r/2p1bpp1/pp3n1p/3pN3/2PP4/1P4NP/P3PPPR/R1BQKB2 b Qkq c3 0 10|b8d7|e5c6|900|quiet move
r2qk2r/p1p1bppp/1pnp1n2/5P2/2PP3P/2NQPN2/PP3P2/R1B1K2R b KQkq - 0 10|f6g4|d3e4|900|quiet move
rnb2rk1/pp3ppp/2pb1n2/q2pN3/3P1B2/1PN1P3/P1P2PPP/R2QKB1R w KQ - 1 8|d1d2|d6b4|900|quiet move
3r4/2p1bk2/p3bpp1/2q1p2p/2P1Q2P/2NPPNP1/P4P2/1R4K1 w - - 0 21|b1b7|e6f5|900|quiet move
r2qk2r/1pp2ppp/p1nbpn2/3p4/3PP3/P1PQ1N2/1P1N1PPP/R1B1R1K1 b kq - 0 11|e8g8|e4e5|900|fork,quiet move
rn1qk1nr/1pp1pp1p/p5pB/1N1p1b2/P2P4/1P6/2P1PPPP/R2QKBNR b KQkq - 0 6|a6b5|h6g7|900|quiet move
r2q1rk1/3nbppp/4p2n/p4bN1/P3P3/2P2Q2/1P1P1PPP/RNB1KB1R w KQ - 1 12|f1d3|d7e5|900|quiet move
rnbqk2r/1p1p1pp1/2pbpn1p/p7/3PP3/2N3PP/PPP2PB1/R1BQK1NR b KQkq d3 0 7|e8g8|e4e5|900|fork,quiet move
rn3rk1/1bq1bpp1/p4n1p/3pp3/Pp5P/3B1NN1/1PPP1PP1/R1BQKR2 w Q - 0 14|a4a5|e5e4|900|fork,quiet move
r1b1k2r/pp1p1pp1/n2bpq1n/2p4Q/2BP3N/P1P1B2P/1P3PP1/RN3RK1 b kq - 0 12|e8g8|e3g5|900|quiet move
r1b2rk1/pp2bppp/nq2pn2/2pp4/4P3/1PNP1NP1/P1PB1PBP/R2Q1RK1 b - e3 0 10|e7d6|e4e5|900|fork,quiet move
rn1qr1k1/pp3pbp/2p1b1p1/3PN3/3Pn3/N3P2P/PPQ1BPP1/R1B2RK1 b - - 0 13|d8d5|e2c4|900|quiet move
rnbq1rk1/3p1ppp/p1p1p3/4b3/Pp1BP3/7P/1PP2PP1/R2QKBNR b KQ - 2 11|d8g5|g1f3|900|quiet move
r2qkb1r/ppp1nppp/2npb3/4p3/2B1P3/2N2Q2/PPPP1PPP/R1B1K1NR w KQkq - 6 6|f3d3|c6b4|900|quiet move
r3k1nr/pp1b1ppp/8/1p6/4q2P/2P3b1/P3Q3/RNB1KBNR w KQkq - 0 14|e1d1|d7g4|900|quiet move
rnb1k2r/pppp1ppp/3bpq1n/8/P2PP3/8/1PP2PPP/RNBQKBNR b KQkq e3 0 5|h8f8|e4e5|900|fork,quiet move
r1bq1rk1/pp3ppp/5n2/4p3/P2NP2B/6P1/1P3PBP/R2Q1RK1 b - - 0 18|e5d4|e4e5|900|quiet move
1r2kb1r/pbq2ppp/1pn1p3/1B1pN3/2PP4/P7/2PBQPPP/R4RK1 b k - 0 14|d5c4|d4d5|900|quiet move
r1bq1rk1/1pp2ppp/2n4n/p2pb2N/P7/2PB4/1P1P1PPP/RNBQR1K1 w - - 4 12|d1f3|c8g4|900|quiet move
1r1q1rk1/2p1bppp/n2pp1b1/1p6/3NP1n1/PPN5/1B1P1PPP/1BRQ1RK1 b - - 2 19|e6e5|d4c6|900|fork,quiet move
2rqnrk1/3n1pbp/1p4p1/p1pp4/3P4/P1BB2QP/1PP2P1P/R2N1RK1 w - - 0 18|d1e3|c5d4 c3d4 g7d4|910|fork
rnb1kb1r/1pq1pppp/2p2n2/p2p4/3PP3/P2B4/1PP2PPP/RNBQK1NR w KQkq - 2 6|g1f3|d5e4 d3e4 f6e4|910|fork
rnbqk2r/2pp1ppp/pp1b1n2/4p3/3PP3/PP3N2/2P2PPP/RNBQKB1R b KQkq - 0 6|c7c5|d4e5 d6e5 f3e5|910|fork
rnb1kb1r/1pp1qppp/4pn2/p2p4/2PPPB2/5N2/PPQ2PPP/RN2KB1R w KQkq d6 0 8|c2d3|d5e4 d3c3 e4f3|910|fork
rnbqk2r/1p2ppb1/2p2n1p/p2p2pP/3PP3/2PB1N2/PP3PP1/RNBQK2R w KQkq - 2 9|e1e2|d5e4 d3e4 f6e4|910|fork
r1b1r1k1/pqbp1pp1/p6p/2RpP3/3P4/PP3N2/1BQ2PPP/5RK1 b - - 2 18|c7b8|f1c1 b8d6 e5d6|920|quiet move
2krr3/1R4p1/p2q4/2p2bp1/P4p2/3P1B1P/2Q2PP1/2R3K1 b - - 3 28|f5d3|c2c5 d6c5 c1c5|950|mate in 2,sacrifice
1r3rk1/p1p2ppp/p2b4/3N4/1P1B2bq/P2QP2N/2P2PPn/R4RK1 b - - 2 16|g7g6|d5f6 h4f6 d4f6|960|sacrifice
r1b1k1nr/ppp1ppbp/2n3p1/3q4/3P4/5NP1/PP2PP1P/RNBQKB1R w KQkq - 2 6|b2b4|c6d4|960|sacrifice
1q1bkr2/1pR2ppp/1p1Q1n2/4Bb2/r7/P4N1P/1P2PPP1/4KB1R b K - 0 19|g7g6|c7e7 d8e7 d6b8|960|sacrifice
r2qk2r/2p2ppp/p1n2n2/1N1p4/R7/3P1P2/1PPQ1P1P/4KB1R w Kkq - 0 14|h1g1|a6b5 a4a8 d8a8|980|sacrifice
2rq1rk1/1Q1n1pp1/B4n2/p1b1p2p/8/1P2BN1P/P4PP1/2R3KR b - - 7 18|f8e8|b7c8 d8c8 a6c8|980|sacrifice
3r3k/1pqbprbp/4pnp1/pP6/3PP3/2NB3P/1BP2QP1/3RR1K1 b - - 0 28|f6d5|c3d5 f7f2 d5c7|980|sacrifice
r3kb1r/1p3ppp/p4n2/2p1p3/4N3/2PqBQ1P/PP3P1P/R4RK1 w kq - 0 13|f3f5|d3e4 f5e4 f6e4|980|sacrifice
2k3nr/p1p3p1/2Rrbp1p/4p3/P3P3/3P1N2/6PP/5BKR w - - 6 21|f3d4|e5d4 c6d6 c7d6|980|sacrifice
8/3kp3/8/2p3Rp/4B3/1PK5/P1P4p/3r4 b - - 4 43|d7d6|g5h5|1040|endgame
2R5/1P3ppk/8/4p2p/5p2/p7/1r3PP1/6K1 w - - 3 40|b7b8r|a3a2|1050|quiet move,endgame
r2qkb1r/1pp1ppp1/p1n1bn2/3p3p/P7/2NPB1P1/1PP1PPBP/R2QK1NR w KQkq - 0 8|a4a5|d5d4|1050|fork,quiet move
rnb1k2r/pp1p1ppp/1qp5/8/PbPpP1n1/5N2/1P1N1PPP/R1BQKB1R w KQkq - 0 8|d1e2|d4d3|1050|quiet move
r1bq1rk1/pppnppbp/3p2p1/2nP4/4P3/BPNB1N2/P1P2PPP/R2QK2R w KQ - 3 9|a3b4|a7a5|1050|quiet move
r3kb1r/1p2pppp/1qppbn2/p7/1nPP3P/NQ6/PP1BPPP1/2KR1BNR w kq - 2 9|d2e3|a5a4|1050|quiet move
r1bqkb1r/pp2ppp1/2np1n1p/2p5/P1PP4/4PNP1/1P3PBP/RNBQK2R b KQkq d3 0 7|c8e6|d4d5|1050|fork,quiet move
rnbqkr2/3p1pbp/2p3p1/p7/4B3/6P1/PPPP1P1P/RNBQ1RK1 b q - 0 10|c8a6|f1e1|1050|quiet move
r1b1qrk1/n2p1pp1/2pb1n2/pp4Np/3PP3/2P2N2/PPQ1B1PP/R1B2RK1 b - - 0 16|e8e7|e4e5|1050|fork,quiet move
r1bqkb1r/pp1p1pp1/8/1NpPp2p/1n2P3/3P4/PP2BPPP/R1BQK2R b KQkq - 0 11|f8e7|d5d6|1050|quiet move
2r2rk1/p2n1ppp/Bq1bpn2/3b4/P2P4/2P1BP2/1PK3PP/RN1Q2NR w - - 8 16|a6b5|a7a6|1050|quiet move
3r4/B4kpp/3b4/p7/4Rp2/8/2PP1PPP/6K1 w - - 1 35|a7b6|d8b8|1050|quiet move,endgame
r1b2rk1/1p1Nbppp/2p1p3/p2p4/q1PPP3/1R2P2P/3NB1P1/3Q2KR b - - 0 18|b7b5|d7b6|1050|fork,quiet move
2rqk2r/ppp1bppp/2n1pn2/1N1p4/1P1PbB1N/P6P/2P1PPP1/R2QKB1R w KQk - 8 11|f2f3|f6h5|1050|quiet move
5r1k/4p1b1/p1n3p1/p5Np/3P3P/PQP3P1/8/qN2KR2 w - - 2 20|b3b7|f8b8|1050|quiet move
4B1k1/1pr5/2n1pp2/p3p3/P4q1P/1P1P4/5PP1/3Q1K1R w - - 1 32|d1b1|c6d4|1050|quiet move
r1bqkbr1/1pp2p1p/p2p3p/3Np3/P2nP3/3P3N/1PP2PPP/R2QKB1R w KQq - 4 9|g2g3|c8g4|1050|quiet move
8/8/p5p1/Pp2k3/4n1p1/4R1P1/1RPr3P/5K2 b - - 2 44|d2h2|b2b4|1050|quiet move,endgame
8/5pp1/3n4/2kBb2p/8/4PKPP/1p3P2/3R4 w - - 7 50|f3e2|d6b5|1050|quiet move,endgame
2rqk2r/1pp2ppp/p1n1b3/4b1N1/8/P2P1N1P/1PQB1PP1/R4RK1 b k - 1 17|e8g8|d3d4|1050|quiet move
r1bqkb1r/pppp1p1p/6n1/1N2p3/1n4Q1/3BP3/PPPP1PPP/R1B1K1NR w KQkq - 2 9|d3e4|d7d5|1050|quiet move
3rkb1r/p1nqpp2/7p/1N1p2p1/Bn1P1NPB/8/1PP2P2/1K1QRR2 b k - 0 24|c7b5|f4h5|1050|quiet move
r3k2r/1p3ppp/2RQb3/4P3/p6P/Pq3RP1/1P2P1B1/4K3 b q - 2 24|b3b2|c6c7|1050|quiet move
1r1q1rk1/p1B1ppb1/6pp/pP6/4PPn1/N2P4/b3N1PP/2RQ1RK1 b - - 0 18|g7d4|g1h1|1050|quiet move
r2q4/1p1n4/p3kbQp/2p5/5N2/P3P3/1PP2P1P/1R3K2 b - - 2 26|e6e5|b1d1|1050|quiet move
r1b1kr2/1p1p2pp/p4n2/q1p5/2B5/P3PN2/R1P3PP/3Q2KR w q - 2 15|f3e5|a5c3|1050|quiet move
2rqk1nr/pp1bb1p1/4p2p/1N2Np2/PnPp1B2/6P1/1P3PBP/R2QKR2 b Qk - 0 14|d4d3|d1h5 g7g6 h5g6 e8f8 g6f7|1060|mate in 3
r1bq4/p1p4k/2p1p3/5p2/2PbP3/P2P4/R2NP1R1/3QK3 w - - 3 25|a2c2|d8h4 e1f1 h4h1 g2g1 h1g1|1060|mate in 3
6k1/2R3p1/4pp1p/3p4/1B1P4/1r2P3/5PPP/5K2 w - - 1 39|f1g1|b3b1 c7c1 b1c1 b4e1 c1e1|1060|mate in 3
1R6/5pp1/7p/R1P5/P3n2k/5p2/5P1K/3r4 w - - 4 41|b8g8|e4f2 g8g7 d1h1|1060|mate in 2
3rr3/1p3pbk/2pp2np/p2q2p1/P2PN1P1/1P2PPBP/2Q3K1/2R2R2 b - - 3 25|e8e6|e4c3 e6e3 c3d5|1070|quiet move
4rrk1/pp3ppp/q2p1b2/2p4n/P1PpP3/3P2BP/1PQ2PBP/3R1RK1 b - - 7 18|a6c6|e4e5 c6c7 e5f6|1070|quiet move
2r2rk1/pb1p1pp1/p1pbpP2/8/qP1P4/P5P1/1BP1N2P/2RQ1RK1 b - - 0 16|g7g6|e2c3 a4b5 c3b5|1070|quiet move
r2qkbnr/pp2pppp/n1pp4/5b2/4P2P/3P2P1/PPPB1P2/RN1QKBNR b KQkq e3 0 5|f5g6|h4h5 g6e4 d3e4|1070|quiet move
r3r1k1/1pq2pp1/p3bb1p/P1p1N3/2P5/5N2/1P2QPPP/R2R2K1 w - - 3 27|a1c1|e6g4 d1d5 g4f3|1070|quiet move
3r1rk1/pppb1ppp/2nbpq2/8/3PB3/2P2N2/PP3PPP/1RBQKR2 b - - 0 15|f8e8|c1g5 f6f5 e4f5|1070|quiet move
2rqk2r/5p1p/pp2b3/2p3P1/P2bPBn1/1P1P4/3N1PP1/2RQKB1R w Kk - 0 16|f2f3|g4f2 d1c2 f2h1|1070|fork,quiet move
rnbqkb1r/pp2pp1p/2pp2pn/8/2P5/1P2P3/PB1P1PPP/RN1QKBNR b KQkq - 0 5|c8g4|f2f3 e7e5 f3g4|1070|quiet move
r2qkbnr/1p1bppp1/p1np3p/2p5/Q1P1P2P/2NB1N2/PP1P1PP1/R1B1K2R w KQkq - 2 8|e1g1|c6b4 a4b3 b4d3|1070|quiet move
r3kb1r/p2p1pp1/1pnq1n2/2p1p2p/2b1P2P/4NN2/PP1P1PP1/RBBQK2R b KQkq - 1 11|c4d3|e3f5 d6c7 b1d3|1070|quiet move
r2qkb1r/1pp2ppB/p1n1p2n/3p4/P1bP4/1PP1PN1P/5PP1/RNBQK2R b KQq - 0 11|f8d6|h7c2 c4b3 c2b3|1070|quiet move
r2qkb1r/pp3ppp/2npb3/1B2p3/3PP3/P6P/1P1P1PP1/RNBQ1RK1 b kq - 0 10|a8c8|d4d5 e6d7 d5c6|1070|fork,quiet move
r3k1nr/1pp2pp1/2n4p/p1bpp1q1/8/P5NP/1PPPPPBP/R1BQK2R b KQkq - 6 9|e8c8|d2d4 g5e7 d4c5|1070|quiet move
rnbqk2r/ppp1b2p/3p3Q/5p2/3p4/P1N4P/1PP1PPP1/R3KBNR w KQkq - 0 8|h6g7|e7f6 g7h6 d4c3|1070|quiet move
2rqk1nr/p1pp1pp1/b2bp2p/8/1P2P3/P2P1N1P/2P2PP1/RNBQKR2 b Qk - 0 11|g8e7|e4e5 d6e5 f3e5|1070|quiet move
r2qkbnr/pppnppp1/2b5/3p3p/8/N1PPB3/PP1QPPPP/2KR1BNR w kq - 6 7|g2g3|d5d4 c3d4 c6h1|1070|quiet move
rnbqk1nr/pp1p1p1p/2p1p1p1/P7/1bP3Q1/4P3/1P1P1PPP/RNB1KBNR b KQkq - 1 5|b4d6|g4d4 g8f6 d4d6|1070|quiet move
rnb1k2r/pppp1pp1/4pn2/6qp/4P3/P2P1B2/P1P2PPP/R1BQK1NR b KQkq - 0 7|g5h4|g2g3 h4g4 f3g4|1070|quiet move
4rrk1/pbpp1p1p/np2pq2/4N1p1/3P4/PP2P2P/2PQBPP1/1R3RK1 b - - 0 19|a6c5|e5g4 f6g7 d4c5|1070|quiet move
5rk1/2p1qpp1/3p1b1n/N1p1p3/Pr2P2p/2QPB2P/1PP1KPP1/R4R2 b - - 0 19|f8a8|a5c6 e7e8 c6b4|1070|fork,quiet move
2rq1rk1/3nppb1/p5p1/1pPp4/1B1P4/NPn1PbPp/P1R1NP1P/3QR1K1 w - - 5 21|c2c3|a6a5 b4a5 d8a5|1070|quiet move
rnbqkb1r/1pppp2p/p5pn/5p2/P3P3/2NP3N/1PP1QPPP/R1B1KB1R b KQkq - 1 7|e7e6|c1g5 f8e7 g5h6|1070|quiet move
2r1k2r/1pp2p1p/p2b4/4p3/3nP3/P1N5/1P1P1PPP/R1B1R1K1 w k - 0 16|h2h3|d4c2 e1d1 c2a1|1070|fork,quiet move
rn1qk2r/pp1b1pp1/2p1p3/2b1P2p/P5P1/2P1B3/1P2QPP1/R3KBNR b KQkq - 2 12|d8b6|a4a5 b6d8 e3c5|1070|quiet move
r1b2rk1/2p1q1pp/1p2pn2/1P1pNp2/3P4/1R2P2P/2PQBPP1/5RK1 b - - 0 17|a8a7|e5c6 e7d7 c6a7|1070|fork,quiet move
rn2k2r/pb1qbpp1/1pPppn1p/8/Q2P4/P1PBPN1P/3N1PP1/R1B2RK1 b kq - 0 13|d7c6|d3b5 e8g8 b5c6|1070|quiet move
3rk2r/1p2ppbp/5np1/q4b2/PRPB4/2NB1N1P/5PP1/3QK2R b Kk - 6 20|f5d3|b4b5 a5a8 d1d3|1070|quiet move
4rrk1/pppn1p1p/3q2p1/1P6/3Q1n2/6N1/P3PPPP/3RKBR1 w - - 7 24|d4a4|f4d3 d1d3 d6d3|1110|sacrifice
4r1kr/3q1pp1/2p4p/1p3b1Q/p7/P2P2R1/BP2NP2/1RK5 b - - 0 35|f5d3|g3d3|1110|sacrifice
rn1r2k1/1p1b1p2/p1p1p1NB/8/2PPp1QP/2q1P1P1/3N1P2/4KR2 b - - 0 23|g8h7|g6f8 h7h6 g4g5|1110|mate in 2,sacrifice
1r6/4n1k1/p1p1Qqpp/3p1P2/3rP3/8/RBP2PP1/1K2R3 w - - 0 33|a2a6|d4d1 e1d1 f6b2|1110|mate in 2,sacrifice
2r3k1/1p3p1p/3Rn1p1/4Q3/1Pr5/2PR4/5PP1/4KBq1 b - - 14 38|e6f4|d6d8 c8d8 d3d8|1110|mate in 2,sacrifice
3r1rk1/1p1nbpp1/pqpp1n1p/3Pp3/1P2P3/2P1BQP1/P1B2P1P/RN2KR2 b - - 2 18|b6b5|b1a3|1120|sacrifice,quiet move
rnb1kr2/ppqp1pp1/3b1n1p/4p3/8/1PN1PN2/PBP1BPPP/R2Q1RK1 b q - 3 10|e5e4|c3b5|1120|sacrifice,quiet move
4rb1r/nk2ppp1/p1p2n1p/1p2B2P/4P3/qP1P1BP1/P4P2/2RQ1RK1 b - e3 0 21|a3a2|c1a1|1120|sacrifice,quiet move
rnk4r/1p2Q3/1qp1p3/3p1p2/3P3B/1pP1P3/P4PPP/RN2KR2 w Q - 1 20|h4f6|b3b2|1120|sacrifice,quiet move
rn3rk1/1p3ppp/p1q5/3Qp3/8/P7/1P1PK1PP/RNB3R1 w - - 0 20|d5e5|f8e8|1120|sacrifice,quiet move
r1b1kb1r/1pp2pp1/2n2n1p/p2qp3/3P4/P1P1B1NP/1P2BP2/RN1QK2R b KQkq - 1 12|d5g2|e2f3|1120|sacrifice,quiet move
r2q1rk1/1pp1bp1p/2n4Q/p3p3/4P1b1/2P5/PP2NPPP/RN2KB1R w KQ - 1 11|c3c4|e7g5|1120|sacrifice,quiet move
r1b2rk1/pp1nbppp/2p1pnq1/3pN3/1P1P4/P1P1PN2/1B3PPP/2RQKB1R b K - 1 12|g6e4|f1d3|1120|sacrifice,quiet move
r1b1kb1r/1pppqppp/p7/8/PnPpB3/1Q3N2/1P1K1PPP/RNB4R b kq - 0 10|e7e4|h1e1|1120|sacrifice,quiet move
rnbqk2r/ppp2ppp/3b3n/3pp2Q/8/3PP3/PPPB1PPP/RN2KBNR w KQkq - 4 6|a2a3|c8g4|1120|sacrifice,quiet move
2kr1r2/npp1pp2/3qbbp1/pP1p4/P2P1N1Q/2N1PB2/2P2PPP/R3K2R w - - 1 21|h4h6|f8h8|1120|sacrifice,quiet move
1nbqrbk1/3p1p1p/1ppBpnp1/1N6/2PP3P/1P2P1P1/5PB1/Q4KNR b - - 0 17|f8e7|d6c7|1120|sacrifice,quiet move
rnb1kb1r/1p2pppp/2pp1n2/p7/2PB4/2qP1N1P/P2NPPP1/R2QKB1R b KQkq - 5 8|c3b4|a2a3|1120|sacrifice,quiet move
3r1r2/2n3k1/2q1pbp1/1p1p3p/p2PnB2/2PBP2P/1P2Q1P1/2R2RK1 b - - 5 31|e4c3|c1c3 c6c3 b2c3|1130|sacrifice
r2qkbnr/p1p2pp1/1pn1b2p/1B1pp3/8/4PNQ1/PPPP1PPP/RNB1K2R b KQkq - 3 7|d8d6|f3e5 g8e7 e5c6|1130|sacrifice
3r2k1/1ppn1pp1/8/p1bP1N2/4PP1P/1P3R1q/PBP1Q1rP/1K1R4 w - - 2 28|c2c3|h3h2 e2g2 h2g2|1130|sacrifice
6k1/1p3p1p/p4b2/P2PpP2/QB1p1q2/3PR3/3K1P2/2r2R2 b - - 4 36|d4e3|f2e3 f4b4 a4b4|1130|sacrifice,endgame
r5k1/N1qb1pp1/Q1pb1n1p/2p1p3/1pp1P3/1P1B1N1P/5PP1/1R2R1K1 w - - 0 32|b3c4|a8a7 a6a7 c7a7|1130|sacrifice
3r2k1/2Q1Rp2/8/8/1P1P2r1/2P5/P5B1/2q2K2 w - - 4 39|f1f2|c1d2 e7e2 g4g2 f2g2 d2e2|1130|sacrifice,endgame
4r1k1/2q2ppp/5n2/p2pN3/Pr3P2/1nP1P1P1/1BQ4P/1R1R3K b - - 2 27|h7h6|b2a3|1200|quiet move
2B5/1Pk1p3/7p/7P/3b1P2/p1pK4/P5P1/8 w - - 2 47|d3d4|c3c2|1200|quiet move,endgame
rnb2rk1/pppp1pp1/3b3n/2qBp2p/4P3/P4N1P/1PPP1PP1/RNBQ1RK1 b - - 10 8|h6f5|b2b4|1200|quiet move
1r2k2r/p1Qn1p1p/4p2p/8/8/5P1P/PP2PP2/2KNqB1R w k - 6 20|h1g1|e8e7|1200|quiet move
r3kb1r/pp2ppp1/1qn4p/8/2PNP1b1/2pP4/P4QPP/RN2KB1R w KQkq - 0 17|d4c6|b6b2|1200|quiet move
4n2k/r5pp/5p2/1N3P2/p5P1/4b3/1P4BP/R6K b - - 4 40|a7a5|g2c6|1200|quiet move
r3r3/pp2bkp1/2p5/3q3p/2Q1p1nP/P1P3P1/1P1N1PR1/R1B1K3 w Q - 4 21|c4e2|e4e3|1200|quiet move
1k1r1bnr/ppp2pp1/5q2/2PBp2p/3n4/2N1B3/PP3PPP/R2QK2R w KQ e6 0 13|c3e4|f6g6|1200|quiet move
4r1k1/Bp3ppp/2r3q1/p2ppb2/P3p1n1/1PP1P3/2BP1PPP/R2Q1RK1 w - - 2 22|d1e2|e8a8|1200|quiet move
2b2rk1/5ppp/p1np2q1/p2R4/4n3/1Pp1PN1P/P3QPP1/2K2B1R w - - 0 15|e2c2|c6b4|1200|fork,quiet move
8/4r2p/2k2n1P/3p2p1/K1pR4/1Pr2P2/4P1P1/3R1B2 w - - 0 32|d1b1|c6c5|1200|quiet move
rn1qkbr1/1pp2ppp/8/p2p1b2/3Pn3/PPN1BN2/4PPPP/R2QKB1R w KQq - 1 9|c3b5|c7c6|1200|quiet move
8/8/1k4p1/5p1p/P1R4P/4KPP1/8/6r1 b - - 11 45|g1g3|e3f2|1200|quiet move,endgame
2rq1rk1/p3bppp/bpp1pn2/3pN3/1B1P4/P3P3/1PP1NPPP/R2Q1RK1 w - - 6 15|c2c3|c6c5|1200|quiet move
r3kb1r/pp1q3p/4p3/2p2pBp/4P3/2NP3P/PPQ2P1P/5RK1 w kq - 0 17|c2b1|h8g8|1200|quiet move
r3kb1r/p4ppp/2n1p2n/2pP4/P4B1q/3P3P/2PNBP1P/R2QK2R b KQkq - 0 11|h6f5|f4g3|1200|quiet move
r2qkbnr/4p1pp/1pnpp3/1Bp5/1p1PP3/P3B3/2P2PPP/RN1QK2R b KQkq - 3 10|d8c7|d4d5|1200|quiet move
rn1qkb1r/p1p2pp1/1p2pn2/3p1b1p/3P4/PPN1PN1P/2P2PP1/R1BQKB1R b KQkq - 1 7|b8c6|f1b5|1200|quiet move
2kr1b2/6p1/2p5/pp2P3/4P1b1/P1P1B1P1/BPK5/RN5r w - - 5 22|e3d4|c6c5|1200|quiet move
r1b1k1nr/p1pp1ppp/1pn1p3/4P3/1b1P1N1q/P1N5/1PP2PPP/R1BQKB1R b KQkq - 0 7|b4e7|g2g3|1200|quiet move
3r2kr/1bpnqpBp/p5p1/8/2p1n3/1Q3N1P/PP2PPP1/3RKB1R w K - 0 19|g7f6|e7c5|1200|quiet move
1k1r1r2/1pq2b1Q/4pbp1/pP1p1p2/3P4/2P1P2P/2BB1PP1/3R1RK1 w - - 0 27|d1e1|f8h8|1200|quiet move
rn1q1rk1/pp2nppp/4p3/2ppb3/4P3/2NPB2P/PPP2PBP/R2Q1RK1 w - - 3 9|g2h1|d5d4|1200|fork,quiet move
1r2r1k1/1b1p1pp1/p2bpq1p/4N3/4P3/PQRP2P1/1P1BBP1P/4R1K1 b - - 0 22|f6e5|d2f4|1200|quiet move
6k1/1b2q1p1/2p1p1Qp/2rpNp1P/1R3P2/p2BP3/2P3P1/6K1 b - - 1 37|a3a2|b4a4|1200|quiet move
r1bqkbnr/p1p1pppp/1p1p4/3n4/3P4/PP4B1/2P1PPPP/RN1QKBNR b KQkq - 2 6|c8f5|e2e4|1200|fork,quiet move
r1bqkb1r/ppp2pp1/2n4n/3pp2Q/P7/2PPP1P1/1P3PBP/RNB1K1NR w KQkq e6 0 8|c1d2|c8g4|1200|quiet move
r2qkbnr/1p2pppp/2ppN3/p7/4P3/2Nn3P/PPPP1PP1/R1BQ1RK1 b kq - 0 8|d8b6|c3a4|1200|quiet move
r1bqkb1r/1p3ppp/2np1n2/p1p1p3/P1PP4/3BPQ2/1P2NPPP/RNB1K2R w KQkq e6 0 8|e1g1|c8g4|1200|quiet move
3r3k/5Qp1/1p1p1b1p/2pPp1q1/2P1P3/1P2PRP1/3N3K/8 b - - 35 49|h6h5|f3f5|1200|quiet move
r1bqk2r/pppnbppp/5n2/3pp3/1P1PP3/3B1N2/P1P2PPP/RNBQK2R w KQkq - 0 7|e4d5|e5e4|1200|fork,quiet move
rnbqk2r/2pp1ppp/p3p3/1p6/3PP1Qb/P1N5/1PP2PP1/R1B1KB1R b KQkq - 1 9|h4f6|e4e5|1200|quiet move
Q7/2p1kp2/b3n1p1/p1pR4/4PN2/2P5/P2K1P2/5q2 b - - 1 26|e6f4|a8d8 e7e6 d8e8 e6f6 e8e5|1210|mate in 3
4k3/2n2pQp/4b3/8/1q1P4/5N2/P3PPP1/1r1K1B1R w - - 1 23|d1c2|e6f5 e2e4 f5e4 f1d3 b4b2|1210|mate in 3
2krr3/p1pq1ppp/R3p1b1/2bpPnP1/8/2N1P2P/1PP1BP2/2BQKR2 b - - 0 16|e8e7|e2b5 c7c6 a6c6|1220|quiet move
r1b2k1r/1p1p1ppp/1qn1p2n/pNp4Q/2P1PP2/3B2P1/PP1P3P/R1B1KR2 w Q - 7 12|b5d6|c6b4 d3b1 b6d6|1220|quiet move
r2r4/ppp1Np1k/4n3/6Bp/8/P7/1bP2PPP/R3R1K1 w - - 0 20|a1a2|b2c3 e1b1 e6g5|1220|quiet move
8/p1p3rk/p3p3/P1b2p2/2Np1R1P/1P1P1P2/2P2P1K/8 w - - 1 43|c4e5|c5d6 f4f5 e6f5|1220|quiet move,endgame
4k2r/2p2pbp/5np1/1p2p3/qP1nP3/5P2/3BN1PP/1N1QKB1R w Kk - 2 16|f3f4|d4c2 d1c2 a4c2|1260|sacrifice
6k1/p4ppp/P2qpn2/4N3/8/2B1p1PP/1R1pK3/1R6 b - - 1 32|h7h5|b2b8 d6b8 b1b8|1260|sacrifice,endgame
r6r/2q1kpb1/pp6/3p1p1p/1P2n2N/2P5/1PQB2PP/R3KR2 b - - 1 25|c7h2|h4f5 e7f8 d2f4 h2f4 f1f4|1270|sacrifice
1r2k3/p1p3p1/P1p1ppq1/2P4p/1PP5/R4P1b/3Q2PP/2B3K1 w - - 1 27|a3b3|b8d8|1270|sacrifice,quiet move
1R3n1k/2N2ppp/8/Q3P3/P2p1qP1/3r3P/b1n2PB1/6K1 b - - 1 39|h8g8|b8f8 g8f8 a5a8 f8e7 a8e8|1270|mate in 3,sacrifice
r1b3k1/1p1p1r1p/p2Pp1p1/2pnb3/P1P2P1q/4PB2/1P4P1/R1BQ1RK1 w - - 2 20|a1b1|d5f4 d1d2 f4e2|1280|sacrifice
3rr1k1/ppq5/n1p2ppp/2Pp1n2/1P2P3/P1NQ4/3R1PPP/2BR2K1 b - - 0 18|d5e4|d3d8 e8d8 d2d8|1280|sacrifice
3r2k1/p1p2ppp/2B3n1/5b2/P2P4/1PN1q3/1BP5/R2Q2K1 w - - 0 26|g1g2|d8d4 d1d4 e3d4|1280|sacrifice
2r1r1k1/5ppp/3bbnn1/pN1p4/3Pp3/q3P1NP/2BB1PP1/1R1Q1RK1 b - - 3 21|a3a2|c2b3 a2b1 d1b1|1290|sacrifice,quiet move
r3kbnr/p2qp2p/1p4p1/2p3Q1/4p2P/N1PP4/PP3PP1/R3KB1R w KQkq - 0 13|e1c1|f8h6 g5h6 g8h6|1290|sacrifice,quiet move
r1r1b1k1/1Qp1qp1p/p2pp1p1/3P3P/2P5/P4N2/4BPPN/4KR2 w - - 1 22|h2g4|c8b8 b7a8 b8a8|1290|sacrifice,quiet move
5r2/kp2q1p1/1p5p/8/P1R5/2PQPP2/3K2P1/8 w - - 4 39|d3d5|f8d8 d5d8 e7d8|1290|sacrifice,quiet move,endgame
r2qkb1r/1p2pppp/p1n2n2/2pp4/8/PQPbPN2/BP1P1PPP/RNB1K2R w KQkq - 5 8|b3b7|c6a5 b7a8 d8a8|1290|sacrifice,quiet move
r1bqkb1r/pp1nppp1/5n1p/3p4/P2P1B2/5N2/1PQ1PPPP/RN2KB1R b KQkq - 2 7|g7g5|f4c7 d8c7 c2c7|1290|sacrifice,quiet move
r1bqk2r/1p2ppb1/p6p/4n1pQ/7P/P2B4/1PPP1PP1/RNB1KR2 w Qkq - 1 12|d3e4|c8g4 h5g4 e5g4|1290|sacrifice,quiet move
2r1k1r1/p2n1p1p/1pb2qpQ/3pp3/8/N2B4/PPP2PPP/1R3RK1 w - - 0 21|h6h7|g8h8 h7h8 f6h8|1290|sacrifice,quiet move
2kr3r/1bpq1pQ1/p2ppn1p/p7/3bP2N/2N5/PPPB1PPP/4RRK1 w - - 4 15|a2a4|d8g8 g7h8 g8h8|1290|sacrifice,quiet move
r3r1k1/5ppp/1Q2pn2/1p2p3/4P3/P2bRNPP/1P1R1PBK/2q5 b - - 7 26|d3c4|e3e1 c1d2 f3d2|1290|sacrifice,quiet move
r4rk1/1ppb1pb1/p3p2p/3pP3/3P1NQ1/2N3P1/PPP2P1q/2R1KR2 b - - 0 18|a8d8|f4h5 h2h5 g4h5|1290|sacrifice,quiet move
r4rk1/3pp1bp/P4pp1/2R5/1p5q/1P1BPQ2/2P5/1K3R2 b - - 0 30|f8d8|f1h1 h4h1 f3h1|1290|sacrifice,quiet move
r1b1kbnr/1pB2pp1/2n1p2p/p2p4/3P4/P1P2NR1/1P2PPPq/RN1QKB2 b Qkq - 2 9|h2h1|g3h3 h1h3 g2h3|1290|sacrifice,quiet move
rnk2r2/p2bbppp/2pppn2/8/3BP3/q1N2NPP/2P2PB1/R2Q1RK1 b - - 1 18|a3b2|c3d5 c6d5 d4b2|1290|sacrifice,quiet move
6k1/1pp2ppp/3b4/3Pq3/pn2b3/2N4P/PP3PP1/2BQ1K1R w - - 4 22|d1e2|e4d3 e2d3 b4d3|1290|sacrifice,quiet move
r3kb1r/pp1bpppp/3p4/q1pP4/1n1PP3/1Q3N2/PP3PPP/R1B1KB1R w KQkq - 1 11|e1d1|d7a4 b3a4 a5a4|1290|sacrifice,quiet move
r1b1k3/pp1p1ppn/2nPr3/8/7p/P1N2N2/1PPKBPqP/R3Q2R b q - 3 15|h4h3|h1g1 g2f3 e2f3|1290|sacrifice,quiet move
r1b1kbnr/pppp1ppp/2n1p3/1B6/4P3/2N3N1/PPPP1PqP/R1BQK2R b KQkq - 1 5|f8d6|b5f1 g2h1 g3h1|1290|sacrifice,quiet move
r1b1kbnr/pp2pppp/n1qp4/2p5/3PP3/2N5/PPP1BPPP/R1BQK1NR b KQkq - 3 6|g8f6|e2b5 c6b5 c3b5|1290|sacrifice,quiet move
r2qkb1r/1p2pppp/p1ppbn2/P1n3N1/R3P3/2PB4/1P1P1PPP/1NBQK2R w Kkq - 7 9|d3e2|e6b3 d1b3 c5b3|1290|sacrifice,fork,quiet move
r3kb1r/pp3ppp/n1pp2bn/4p3/P3P3/1PN3N1/2PPBPqP/R1BQK2R b KQkq - 1 10|a6c5|e2f1 g2h1 g3h1|1290|sacrifice,quiet move
3r1rk1/p2qbpp1/p7/2p1Bb2/P7/1P4Pp/3P1P1P/RN1QR1K1 w - - 1 18|d1h5|f5g4 h5g4 d7g4|1290|sacrifice,quiet move
r2qk1nr/pp3p2/2n2b2/2ppp2p/6b1/P3P1QN/1PPPBPPP/RNB1K2R w KQkq - 2 9|d2d3|f6h4 e2g4 h4g3|1290|sacrifice,quiet move
r3kbnr/pppnpppp/2q5/5b2/8/P1N4P/1P1PPPP1/R1BQKBNR w KQkq - 3 6|c3a4|f5c2 d1c2 c6c2|1290|sacrifice,quiet move
1k1r1b1r/pp2p1p1/2pp1n1p/4p3/N2qP3/1P1P3P/PQP2PP1/3RR1K1 b - - 1 16|h8g8|c2c3 d4a4 b3a4|1290|sacrifice,quiet move
4r1k1/Q1p4p/1rbq1pp1/3p4/3P4/2P4P/4PPP1/2R1KB1R w K - 0 22|e2e3|e8a8 a7b6 c7b6|1290|sacrifice,quiet move
3r4/1p2pk2/1p4pp/8/3b2P1/5P1P/4QK2/1r3R2 w - - 0 32|f2g2|b1b2 e2b2 d4b2|1290|sacrifice,quiet move,endgame
4r1k1/2qb1pb1/3p1npp/3Pp3/1PB5/5N1P/1B1Q1PP1/4R1K1 w - - 1 38|d2d3|e5e4 d3b3 e4f3|1290|sacrifice,fork,quiet move
3qk2r/3n3p/3Q2p1/r1p2p2/p1bb1N2/Pp3N2/1P2PPPP/1R2KB1R w k - 1 21|b1c1|a5a6 d6d4 c5d4|1290|sacrifice,quiet move
rn2k2r/p2q1pp1/1pp1pn1p/3p3b/3N4/PQPP2BP/P3PPP1/1R2KB1R w Kkq - 0 15|b3b4|c6c5 b4b5 c5d4|1290|sacrifice,fork,quiet move
7r/1p1k1pb1/p2p2p1/4P1Pp/1P6/8/PrbPNPP1/3QKR2 w - - 3 22|d1c1|b2b1 c1b1 c2b1|1290|sacrifice,quiet move
r1bqr1k1/pp1n1pp1/3b4/2ppn2p/8/1PP1QN1P/PB1NPPP1/2KR1B1R w - - 6 12|a2a3|e5g4 e3e8 d8e8|1290|sacrifice,quiet move
rn3rk1/1b1pqpbp/6pn/pB6/4P3/2N1P1P1/1PP2P1P/R1BQK1NR w KQ - 1 14|c3d5|e7e4 f2f3 e4d5 d1d5 b7d5|1300|sacrifice
r4rk1/2qn1ppp/pp2p3/8/1P2n3/P1b1N1P1/1BQP1P1P/2R1R1K1 b - - 1 20|e6e5|c2e4 d7c5 c1c3 c5e4 c3c7|1300|sacrifice
r1br4/pp1p1kpp/2pBppn1/8/2PP4/P1P1P3/2Q1BPqP/1R2K2R w K - 0 16|d6g3|g2h1 e1d2 h1g2 e2f1 g2f3 f1e2 f3f5 c2f5 e6f5|1310|sacrifice
1k6/P1p5/1r4p1/5p2/1bnrp2P/4P1P1/4RP2/1KR5 b - - 0 43|b8c8|a7a8q|1320|promotion
5r1k/1pp2p1P/1qn5/p3p1N1/2b1P1nR/1NP5/PPQ2PP1/2RrK3 w - - 12 20|c1d1|g4e3|1350|fork,quiet move
5r2/1N4kp/2p1R1p1/2P3q1/P6n/1P6/5p2/1K2Q2B w - - 0 40|e1f1|g5g1|1350|quiet move
3k4/5pp1/2P1p2p/1B2P3/p7/8/1b3PPP/6K1 w - - 2 40|g1h1|a4a3|1350|quiet move,endgame
r1bqk2r/pp1p1pp1/n1pbpn1p/2P5/3P3P/5N2/PPQ1PPP1/RNB1KB1R b KQkq - 0 7|d8a5|c1d2|1350|quiet move
2kr2r1/1p2bp1p/3p1n1B/p1pP4/4P3/2NQ2Pq/PPP2P2/R4RK1 w - - 1 18|d3d2|f6g4|1350|quiet move
rnb2r1k/1pb2ppB/5q2/3np3/8/2P3P1/PBQ2P1P/3RK1NR w K - 0 17|d1d5|g7g6|1350|quiet move
rnbqk1nr/pppp1ppp/8/2b5/3P1B2/P7/1P2PPPP/RN1QKBNR b KQkq - 0 5|d8f6|f4e5 f6g6 d4c5|1370|quiet move
rn2kb1r/p1q1pppp/2p2n2/1p1p1bN1/3B4/P1NP3P/1PP1PPP1/R2QKB1R w KQkq - 3 11|e1d2|e7e5 d4e5 c7e5|1370|quiet move
r1b1k2r/1pp2pq1/2pbp1p1/p6p/3PQ1P1/2PBPN2/P4P1P/R1B1K2R w KQkq a6 0 14|e1g1|f7f5 e4e5 d6e5|1370|quiet move
r2qk1nr/pp3ppp/4b1n1/2bpp3/8/2NP1BP1/PPP2P1P/R1BQK1NR w KQkq - 0 10|c1e3|d5d4 e3d2 d4c3|1370|fork,quiet move
rn1q1rk1/p3bp1p/2p1p2p/1p3b2/3P4/P4PNP/1PP3P1/R2QKBNR w KQ - 0 13|f1e2|e7h4 e1f1 h4g3|1370|quiet move
r1b1k2r/1p1p1ppp/pq1bp3/5B1Q/2P5/P7/3N1PPP/R4RK1 w kq - 0 15|a1e1|g7g6 f5g6 f7g6|1370|fork,quiet move
rnb1k2r/1p3pp1/pP1bpn1p/2qp4/P7/1QPBPN2/5PPP/RNB1KR2 b Qkq - 2 12|e8f8|c1a3 c5a5 a3d6|1370|quiet move
5r1k/2qP1pp1/1p4np/p1p5/2P3b1/P5P1/P2Q1P1P/3RR1K1 b - - 2 27|g4d1|e1e8 c7d8 e8d8 f8d8 d2d1|1390|quiet move,endgame
rnb1kbnr/pp1ppppp/8/1Np1q3/8/1PP3P1/P2PPP1P/R1BQKBNR b KQkq - 0 5|a7a6|g1f3 e5f6 b5c7 e8d8 c7a8|1390|quiet move
rnb1kb1r/1p2q1pp/2p2p2/p7/1PBpN1n1/7N/PRPBQPPP/4K2R b Kkq - 3 12|b7b5|e4d6 e8d8 d6c8|1410|sacrifice
6k1/1p4pp/2p1N3/3pb3/2r1n3/P1P1PB1P/1B2Q1Pq/3R1K2 w - - 3 31|e2e1|e5g3|1420|sacrifice,quiet move
rn2kb1r/1pp3p1/2bpp1q1/p6p/2P1P3/3BBP2/PPQ3PP/2KR2NR b kq - 1 14|b8d7|e4e5|1420|sacrifice,quiet move
r1b1k1nr/pp2ppbp/2pp2p1/7R/P2PPB2/2N5/1qP1NPP1/R2QKB2 b Qkq - 1 11|g6h5|a1b1|1420|sacrifice,quiet move
r3kb1r/pp2pp1p/3p1n1p/1PpP4/4P1b1/q1P2P2/3N2PP/2RQKBNR b Kkq - 0 13|g4d7|d2c4|1420|sacrifice,quiet move
r1b1kb1r/2p1pppp/p1nq3n/3P4/3P4/p4NP1/PPP2PBP/R1BQ1RK1 b kq - 2 9|d6d5|f3e5|1420|sacrifice,quiet move
rnbq1rk1/1p4bp/4p3/pB1pNpp1/3NnB2/P1P5/1PQ2PPP/2R1R1K1 w - - 0 19|f4g3|f5f4|1420|sacrifice,quiet move
8/pp3pk1/3pr3/Pp1bp2p/1P1PN3/4K1P1/2P4P/3R4 w - - 3 33|d4e5|e6e5 d1d5 e5d5|1430|sacrifice,endgame
1q3k2/3Q1ppp/1P1b4/r7/3p1P2/3P2PP/2P1R1K1/8 b - - 0 46|d6f4|d7e7 f8g8 e7e8 b8e8 e2e8|1430|mate in 3,sacrifice
rn2k2r/p3bpp1/2p2n1p/4p3/RP2P3/2NB3q/1BPP1P1P/3Q1RK1 w q - 3 17|a4a5|f6g4 d1g4 h3g4|1440|sacrifice,quiet move
r1b1kb1r/ppppnppp/2n5/4pQB1/1q2P3/3P1N2/PPPN1PPP/R3KB1R w KQkq - 11 8|c2c3|b4b2 a1b1 b2b1 d2b1 e7f5|1450|sacrifice
rnbq1r2/1p1p1kpQ/2p1p1n1/p3bp2/P2N4/2NBP3/1PPP1PP1/R1B1K2R w Q - 0 13|g2g4|f8h8 g4f5 e6f5 h7h8 g6h8|1460|sacrifice,quiet move
1k1r1b1r/pp2p1pp/2n1pn2/8/8/1PPP4/1P3PPP/RNB1NRK1 b - - 0 13|c6e5|c1f4|1500|quiet move
r3kb2/1pp1qpp1/p1nr1n2/3p2Np/1P1P3P/P1NQ4/1BP2PP1/2RK3R b q - 2 14|d6d8|h1e1|1500|quiet move
5knr/p2n1p2/2Bpp1p1/1N4qp/P1bb4/7P/1PPPPP2/R1BQ1RK1 w - - 0 18|c6g2|c4d5 e2e4 d5e4|1520|quiet move
2r4k/1b1q2p1/1B1br2p/3p1p2/PQp1p3/2P1P1PP/1P2BP2/3RKR2 w - - 1 35|b4a5|c8a8 d1d5 a8a5|1520|quiet move
1k1r3r/1pp2pp1/p2b1n2/3p3p/2PQ4/4P2q/RPN1BP1P/2B2R1K w - - 3 17|f2f4|f6g4 f1f2 g4f2|1520|quiet move
rnb1k2r/1pp2ppp/p3pn2/2bpN2q/3P1B2/4N2P/PPP1PPP1/R2QKB1R b KQkq - 0 9|c5d6|g2g4 f6g4 e3g4|1520|quiet move
rnbq1rk1/pp3pp1/2p1p3/1P1p3p/Pb1P4/2nBPN2/1BPN1PPP/R3QRK1 b - - 5 11|b8d7|d2b1 c3a4 e1b4 a4b2 b4b2|1540|quiet move
r2qkbr1/5ppp/p1npbn2/1ppNp3/2B5/2N1P3/PPPP1PPP/R1BQKR2 w Qq b6 0 10|c4b3|c5c4|1570|sacrifice,quiet move
1r6/5kp1/pn1p2q1/2pPBp1p/2P2r1b/P2P1P2/2B1QP2/1R2RK2 b - - 0 31|b8e8|e5f4 e8e2 e1e2|1580|sacrifice
4r3/5pk1/4P1pp/1bp5/p1prB3/7P/PPR2PP1/1K2R3 w - - 1 32|e6f7|e8e4 e1e4 d4e4|1580|sacrifice,endgame
r1bqkr2/1ppp1p1p/p2b1pn1/7Q/3P4/2P5/PP3PPP/RN2KBNR w KQq - 2 14|h5h7|f8h8 h7h8 g6h8|1590|sacrifice,quiet move
2rqkb1r/p4ppp/3pb3/1pp4P/3n4/P4N2/1P1PPPP1/R1BQKB1R w KQk - 0 12|h5h6|e6b3 f3d4 b3d1|1590|sacrifice,quiet move
rnbk1b1r/ppp1pB1p/5np1/4N3/4p3/1PN5/PqPP1PPP/R2QK2R b KQ - 2 8|f6g4|e5c4 b2a1 d1a1|1590|sacrifice,quiet move
rn2k1r1/2p2p1p/pp1b3p/4p3/7q/P1PP1P2/1P3PB1/RNQ1K1R1 w Qq - 0 14|f3f4|g8g2 g1g2 h4h1 e1d2 h1g2|1600|sacrifice
r2q2k1/1b1n4/2p1pb2/pp1pr3/6P1/2P2N1P/PPB2Q2/1K1R1R2 b - - 3 26|a8c8|f3e5 d7e5 f2f6 d8f6 f1f6|1600|sacrifice
4k3/4b1pp/8/5Q2/qp6/2P4N/1P4PP/1K5n w - - 3 34|f5h7|a4d1 b1a2 b4b3|1640|mate in 2
2r3k1/5pp1/3Bp3/p6p/3P4/4PP2/n1b2KPP/5BR1 w - - 0 28|f1a6|c8c6 d6c5 c6a6|1670|quiet move
q3r2b/p2b1pkp/2np2p1/5N2/Pp3B2/3PQ3/1PP2PPP/R3R1K1 b - - 4 23|g7f6|f4g5 f6f5 e3f4|1710|mate in 2,sacrifice
2rr2k1/1pqn1pb1/p2p2pp/4p1Q1/1PPpP3/P4BBP/5PP1/2RR2K1 w - - 0 24|g5g4|d7f6|1720|sacrifice,quiet move
1k1r4/2pb2p1/1pBb4/1PP1p1r1/5p1p/p2R3P/P4PP1/B4RK1 b - - 0 34|b6c5|d3a3 d7c6 b5c6|1730|sacrifice
r1b1kb1r/ppQ1pppp/5n2/2N5/8/3P1N2/PPqP1PPP/R1B1K2R b KQkq - 2 11|c8f5|f3d4 a8c8 c7c8 f5c8 d4c2|1760|sacrifice,quiet move
2rq1rk1/3n2bp/1p2p1p1/p2n4/Q7/4B2P/1P1NPPP1/1K1R1B1R w - - 0 21|a4g4|d8f6 e3d4 f6d4 g4d4 g7d4|1760|sacrifice,quiet move
3rr1k1/pp4pp/3b1p2/2p1p3/P2q4/1P1P1QPP/2PB1P2/2R1R1K1 b - - 2 24|b7b6|c2c3 e5e4 e1e4 d4e4 d3e4|1760|sacrifice,quiet move
1k6/1q3p2/8/4Q3/4pP2/4K3/3P4/8 b - - 6 49|b8c8|e5e8|1770|endgame
4k3/6r1/8/8/6KP/p7/5R2/8 w - - 1 62|g4f3|g7f7|1770|endgame
rnbqk1nr/p1p1bpp1/3p4/1p2p1Np/3P3P/2P1P3/PP3PP1/RNBQKB1R b KQkq - 0 8|a7a6|d1f3 e7g5 f3a8|1890|sacrifice,quiet move
r2qkbnr/pppbppp1/2n4p/1P1p4/2P5/4P2P/P2P1PP1/RNBQKBNR b KQkq - 0 5|f7f6|d1h5 g7g6 h5g6|1940|mate in 2
rnbqkbnr/3pppp1/p6p/1P2P3/3p4/P4B2/1P3PPP/RNBQK1NR b KQkq - 2 8|f7f5|f3h5 g7g6 h5g6|1940|mate in 2
r7/2ppq3/n5Q1/3bp3/1k6/1R1PP1P1/2P2P1P/4KB2 b - - 2 31|b4c5|d3d4 e5d4 b3b5|1940|mate in 2
r2qkbnr/1p2p1pp/2p1bp2/2np4/3P3P/2KBP2N/PBPN1PP1/R2Q3R w k - 6 12|d4c5|d5d4 e3d4 d8a5|1940|mate in 2
2r2rk1/Q5R1/6pp/8/4pq2/8/2P2PPP/3RK3 b - - 1 36|g8h8|g7h7 h8g8 a7g7|1940|mate in 2
2r1k3/ppq1pp2/2p1b1pQ/1n1p4/N2P4/8/PPP1PPP1/2KR1B2 b - - 2 17|b5d6|h6h8 e8d7 a4c5|1940|mate in 2
2Q5/4p1kp/3p1b2/p3p1pP/P1p1B3/2q1P3/1r3PP1/3R1K2 b - a3 0 35|h7h6|e4d5|1950|quiet move
4r1k1/1rpb2p1/2nq1p1p/1p2n3/p3Q2P/P1P2NP1/1P1N1PB1/3RR1K1 w - - 0 27|d1c1|e5d3 e4e8 d7e8|2040|sacrifice,fork,quiet move
8/8/7p/1p6/1P3P2/pr4Pk/R6P/5K2 w - - 13 60|f4f5|b3b1 f1f2 b1b2 f2f3 b2a2|2110|endgame
8/8/8/6p1/4K1P1/7k/8/8 b - - 1 58|h3g2|e4f5 g2g3 f5g5|2120|quiet move,endgame
r3r1k1/5pp1/P2R1n1p/1Qp5/7P/2P2N2/1P2PqB1/1K5R b - - 0 29|f2g2|h1g1 g2e2 b5e2|2120|quiet move
4kr2/1p3p2/1p5q/1bpPN3/1nN3R1/1Q6/rP3nBP/1K1R4 w - - 2 27|d1c1|a2a1 b1a1 h6c1|2160|mate in 2,sacrifice
2r1krn1/p2n1p2/2p1b1p1/3N2Bp/4P3/P1P4P/3R1PP1/4KB1R b K - 1 22|d7c5|d5c7 c8c7 d2d8|2160|mate in 2,sacrifice
rnb1kNn1/p2p2pr/8/5p1p/q2P4/5N2/1P3PPP/R1B1R1K1 b q - 1 17|e8f7|f3g5 f7f8 g5h7|2160|sacrifice,fork
8/8/p7/1k5K/1P6/8/5P2/8 b - - 2 45|b5b4|f2f4 a6a5 f4f5 a5a4 f5f6 a4a3 f6f7 a3a2 f7f8q|2330|promotion,quiet move,endgame
8/5p1k/1p4pp/p1b1Q3/P3P2P/3qPKP1/1P6/R7 w - - 3 49|f3f4|c5d6 e5d6 d3d6|2340|sacrifice,quiet move,endgame
r1bqkb2/ppp1nppQ/3ppr2/8/3PP3/NPP2N2/P4PPP/R3KB1R w KQq - 0 11|e1c1|f6h6 h7h6 g7h6|2340|sacrifice,quiet move
r1bq1rk1/p2p1p1p/1pn1pb1Q/4P3/2P5/1P1p1B1N/P4PPP/RN3RK1 b - - 0 12|f6e5|h3g5 d8g5 h6g5|2340|sacrifice,quiet move
2r1kr2/5p2/1p2qbpp/pN1p4/P2Pp1P1/2P1P1P1/4QP2/1R1R2K1 b - - 5 28|c8c4|e2c4 d5c4 b5c7 e8d7 c7e6|2350|sacrifice
4kr2/5p2/1p2qbpp/pN1p4/P1rPp1P1/2P1P1P1/1R2QP2/3R2K1 b - - 7 29|f6g7|e2c4 d5c4 b5c7 e8d7 c7e6|2350|sacrifice
3r2k1/5ppp/1p6/p1bNn3/P3B3/4P1P1/1P2P2P/5RK1 w - a6 0 25|f1c1|d8d5 e4d5 c5e3 g1f1 e3c1|2350|sacrifice,endgame
rnbqk2r/1p3p2/p2bpp2/1P5p/8/5N2/P1QP2PP/RN3BKR w kq - 0 13|b1c3|d6c5 d2d4 c5d4 f3d4 d8d4 c2f2 d4c3|2500|sacrifice
1r3b1r/p1N1kppp/3p4/2p1p3/Pn5q/2PP4/bP2PPBP/1RBQK2R w K - 1 15|b1a1|a2b3 d1b3 b4d3 e2d3 b8b3|2510|sacrifice,quiet move
rnb1kb1r/1ppp1ppp/p7/4p3/4P1nq/PR6/1PPP1PP1/RNBQKBN1 w Qkq - 0 6|b3g3|g4f2 e1f2 f8c5 d2d4 c5d4 d1d4 e5d4|2520|sacrifice
`.trim().split("\n").forEach((l, i) => { const [pre, last, line, r, theme] = l.split("|"), g = new Game(pre), m = g.legalMoves().find(x => sq(x.f) + sq(x.t) + (x.pr || "") === last); if (!m) return; g.make(m); PUZZLES.push({ id: 1000 + i, type: "line", pre, last, fen: g.fen(), line: line.split(" "), rating: +r, theme: theme.replace(/,/g, ", ") }); }); })();
