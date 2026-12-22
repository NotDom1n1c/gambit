/* Games with a friend. No server: a game lives in the link, a live game runs directly between the two devices. */
"use strict";
const Friend = (() => {
  const AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", VAR = { s: "standard", 9: "960", k: "koth", c: "3check" }, VK = v => Object.keys(VAR).find(k => VAR[k] === v);
  let pc = null, dc = null, cfg = null;
  const el = () => $("friend-box"), base = () => location.href.split("#")[0];
  const rank = fen => fen.split("/")[7].split(" ")[0].toLowerCase();
  const okRank = r => /^[rnbqk]{8}$/.test(r) && [...r].sort().join("") === "bbknnqrr";
  const fenOf = r => `${r}/pppppppp/8/8/8/8/PPPPPPPP/${r.toUpperCase()} w - - 0 1`;
  /* ---- a game as text ---- */
  function pack() { return VK(G.variant) + (G.variant === "960" ? rank(G.startFen) : "") + "~" + G.moves.map(m => AB[nameSq(m.uci.slice(0, 2))] + AB[nameSq(m.uci.slice(2, 4))] + (m.uci[4] ? "." + m.uci[4] : "")).join(""); }
  function unpack(t) {
    const m = /^([s9kc])([a-z]{8})?~((?:[\w-]{2}(?:\.[qrbn])?)*)$/.exec(t); if (!m || t.length > 3000) return null; const variant = VAR[m[1]]; if (variant === "960" && !okRank(m[2] || "")) return null;
    const fen = variant === "960" ? fenOf(m[2]) : START_FEN, g = new Game(fen), moves = [];
    for (const x of m[3].matchAll(/([\w-])([\w-])(?:\.([qrbn]))?/g)) { const u = sqName(AB.indexOf(x[1])) + sqName(AB.indexOf(x[2])) + (x[3] || ""), mv = g.legalMoves().find(q => uci(q) === u); if (!mv) return null; g.make(mv); moves.push(u); }
    return { variant, fen, moves, turn: g.turn };
  }
  function row(...b) { const d = document.createElement("div"); d.className = "row"; b.forEach(([t, f, main]) => { const x = document.createElement("button"); x.className = "btn btn-sm " + (main ? "btn-gold" : "btn-ghost"); x.textContent = t; x.onclick = f; d.appendChild(x); }); return d; }
  function box(text, ...n) { const e = el(); e.innerHTML = ""; e.style.display = ""; const p = document.createElement("p"); p.textContent = text; e.append(p, ...n); return e; }
  async function copy(t) { try { await navigator.clipboard.writeText(t); toast("Copied. Paste it into your chat."); } catch (e) { const i = el().querySelector("input"); if (i) { i.focus(); i.select(); } toast("Copy the marked text by hand."); } }
  function give(text, t) { const i = document.createElement("input"); i.readOnly = true; i.value = t; i.onfocus = () => i.select(); const b = [["Copy link", () => copy(t), true]]; if (navigator.share) b.push(["Share", () => navigator.share({ url: t }).catch(() => {})]); return box(text, i, row(...b)); }

  /* ---- by link ---- */
  function start(mode) {
    if (mode === "live") return host();
    startGame({ mode: "link" }); if (G.mySide === "b") give("Your friend starts. Send this link:", base() + "#g=" + pack()); else box("Make your first move, then send the link.");
  }
  function moved(m, over) {
    if (G.mode === "local") { $("game-status").textContent = over ? "" : (G.game.turn === "w" ? "White" : "Black") + " to move."; return; }
    if (G.mode === "live") { send({ t: "m", u: uci(m), c: G.clock[G.mySide] }); $("game-status").textContent = over ? "" : "Your friend is thinking…"; return; }
    give(over ? "Send the final position:" : "Your move is in this link. Send it to your friend:", base() + "#g=" + pack()); $("game-status").textContent = over ? "" : "Waiting for your friend's link.";
  }
  function openLink(t) {
    const d = unpack(t); if (!d) { toast("This game link is damaged. Ask for it again."); return; }
    gotoPanel("play"); startGame({ mode: "link", fen: d.fen, variant: d.variant, mySide: d.turn, tc: TCS[7] }); G.quiet = true;
    d.moves.forEach((u, i) => { if (i === d.moves.length - 1) G.quiet = false; if (!G.over) applyMove(G.game.legalMoves().find(m => uci(m) === u)); }); G.quiet = false;
    if (!G.over) { box("Your turn. After your move you get a link to send back."); $("game-status").textContent = "Your move."; }
  }

  /* ---- live ---- */
  const b64 = a => btoa(String.fromCharCode(...a)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), un64 = t => Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  const pipe = async (a, s) => new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(s)).arrayBuffer());
  const zip = async o => b64(await pipe(new TextEncoder().encode(JSON.stringify(o)), new CompressionStream("deflate-raw"))), unzip = async t => JSON.parse(new TextDecoder().decode(await pipe(un64(t), new DecompressionStream("deflate-raw"))));
  function peer() { close(); pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] }); const p = pc; pc.onconnectionstatechange = () => { if (p === pc && ["failed", "disconnected", "closed"].includes(p.connectionState)) lost(); }; return pc; }
  const ice = () => new Promise(f => { const p = pc; if (p.iceGatheringState === "complete") return f(); const t = setTimeout(f, 2500); p.addEventListener("icegatheringstatechange", () => { if (p.iceGatheringState === "complete") { clearTimeout(t); f(); } }); });
  function wire(c) { dc = c; c.onopen = begin; c.onclose = lost; c.onmessage = e => { if (typeof e.data !== "string" || e.data.length > 300) return; let d; try { d = JSON.parse(e.data); } catch (x) { return; } got(d); }; }
  async function host() {
    const col = setup.color === "r" ? (Math.random() < .5 ? "w" : "b") : setup.color; cfg = { v: setup.variant, tc: TCS.indexOf(setup.tc), c: col, r: setup.variant === "960" ? rank(fen960()) : "" };
    try { peer(); wire(pc.createDataChannel("gambit")); await pc.setLocalDescription(await pc.createOffer()); await ice(); } catch (e) { toast("Live games are not available in this browser."); return; }
    const code = await zip({ ...cfg, s: pc.localDescription.sdp }); $("play-setup").style.display = "none"; $("play-game").style.display = ""; boardPlay.flip(col === "b"); boardPlay.set(new Game(cfg.r ? fenOf(cfg.r) : START_FEN)); boardPlay.lock(); applyView(); $("movelist").innerHTML = ""; $("bar-top").innerHTML = $("bar-bottom").innerHTML = ""; $("postgame").style.display = "none"; $("game-status").textContent = "";
    const e = give("1. Send this invitation. 2. Your friend sends a reply code back. 3. Paste it here:", base() + "#live=" + code), i = document.createElement("input"); i.placeholder = "Reply code"; i.setAttribute("aria-label", "Reply code");
    e.append(i, row(["Connect", async () => { try { const a = await unzip(i.value.trim()); await pc.setRemoteDescription({ type: "answer", sdp: String(a.s) }); box("Connecting…"); } catch (x) { toast("That is not a valid reply code."); } }, true])); e.querySelector(".row").style.marginBottom = "16px";
  }
  async function join(t) {
    gotoPanel("play"); let d; try { d = await unzip(t); if (!["standard", "960", "koth", "3check"].includes(d.v) || !TCS[d.tc] || !"wb".includes(d.c) || (d.v === "960" && !okRank(d.r))) throw 0; } catch (e) { toast("This invitation is damaged. Ask for it again."); return; }
    cfg = { v: d.v, tc: d.tc, c: d.c === "w" ? "b" : "w", r: d.v === "960" ? d.r : "" }; $("play-setup").style.display = "none"; $("play-game").style.display = ""; boardPlay.flip(cfg.c === "b"); boardPlay.set(new Game(cfg.r ? fenOf(cfg.r) : START_FEN)); boardPlay.lock(); applyView();
    box(`Your friend invites you to a live game (${TCS[d.tc].label}), you play ${cfg.c === "w" ? "White" : "Black"}. The devices connect directly, so your friend's device can see your internet address.`, row(["Join", async () => {
      try { peer().ondatachannel = e => wire(e.channel); await pc.setRemoteDescription({ type: "offer", sdp: String(d.s) }); await pc.setLocalDescription(await pc.createAnswer()); await ice(); } catch (e) { toast("Joining didn't work. Ask for a new invitation."); return; }
      give("Send this reply code back. The game starts as soon as your friend pastes it.", await zip({ s: pc.localDescription.sdp })).querySelector("button").textContent = "Copy code"; }, true]));
  }
  function begin() { startGame({ mode: "live", fen: cfg.r ? fenOf(cfg.r) : START_FEN, variant: cfg.v, tc: TCS[cfg.tc], mySide: cfg.c }); $("game-status").textContent = G.mySide === "w" ? "Connected. Your move." : "Connected. Your friend starts."; }
  function got(d) {
    if (d.t === "again") { box("Your friend wants a rematch.", row(["Play again", () => { send({ t: "yes" }); swap(); }, true])); return; } if (d.t === "yes") { swap(); return; }
    if (!G || G.mode !== "live" || G.over) return;
    if (d.t === "m" && G.game.turn !== G.mySide) { const m = G.game.legalMoves().find(x => uci(x) === d.u); if (!m) return; const s = G.game.turn, over = applyMove(m); if (G && Number.isFinite(d.c)) { G.clock[s] = Math.max(0, Math.min(d.c, G.tc.base * 1000 + G.tc.inc * 1000 * G.moves.length)); renderClocks(); } if (!over) $("game-status").textContent = "Your move."; }
    else if (d.t === "resign") endGame("w", "resignation"); else if (d.t === "flag") endGame("w", "timeout"); else if (d.t === "draw!" && offered) endGame("d", "agreement");
    else if (d.t === "draw?") box("Your friend offers a draw.", row(["Accept", () => { send({ t: "draw!" }); el().style.display = "none"; endGame("d", "agreement"); }, true], ["Decline", () => { el().style.display = "none"; }]));
  }
  let offered = false;
  function swap() { cfg.c = cfg.c === "w" ? "b" : "w"; if (cfg.v === "960") cfg.r = cfg.r; closeModal("modal-result"); begin(); }
  function send(o) { if (o.t === "draw?") offered = true; if (dc && dc.readyState === "open") dc.send(JSON.stringify(o)); }
  function lost() { if (!pc) return; close(); if (G && G.mode === "live" && !G.over) { stopClock(); box("The connection is gone. The position stays here."); $("game-status").textContent = ""; } }
  function close() { const p = pc, c = dc; pc = dc = null; offered = false; if (c) { c.onclose = null; c.close(); } if (p) p.close(); }
  function boot() { const h = location.hash; if (h.startsWith("#g=")) openLink(decodeURIComponent(h.slice(3))); else if (h.startsWith("#live=")) join(h.slice(6)); }
  addEventListener("hashchange", boot); setTimeout(boot, 0);
  return { start, moved, send, close, over() { offered = false; }, again() { if (dc && dc.readyState === "open") { send({ t: "again" }); toast("Asked for a rematch."); } else toast("Your friend is gone."); }, pack, unpack };
})();
