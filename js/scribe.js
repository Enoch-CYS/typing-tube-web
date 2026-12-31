// 필사 연습 틀 — 「영어 성경」(한 절)과 「영어 필사」(한 문장)가 함께 쓰는 화면
// 한 항목: ① 끝까지 읽어 줌 → ② 타이핑(한글 숨김) → ③ 한글 보기 → ④ 한글을 보며 단어 카드 → ⑤ 정리
// 모든 항목을 마치면 틀린 것부터 3문장을 떠올려 치고, 표현을 모아 봅니다(2026-12-31 결정).
// 조각 섞기·채점·도움은 drill.js의 것을 함께 씁니다(TT.drill.tiles).
//
// 연습 자료(set): { id, title, sub, unit: "문장"|"절", rereadAfterType, credit, items: [
//   { ref, en, ko, easy?, notes?: [{en, ko}] } ] }
(function () {
  const TT = (window.TT = window.TT || {});
  const { $, esc, toast } = TT.ui;
  const CHUNK = 80;        // 토막 길이(안팎)
  const CHUNK_MAX = 95;    // 이보다 짧으면 나누지 않음
  const RECALL = 3;        // 하루 끝 떠올려 치기 수

  let S = null; // 지금 하는 연습

  // ── 토막 나누기: 마침표·세미콜론 → 쉼표 → 접속사·관계사 앞 → 띄어쓰기 ──
  const CUTS = [
    /(?<!\b(?:Mr|Mrs|Ms|Dr|St))[.;:!?]["'”’)]*\s+/g,
    /(?:,["'”’)]*|\s?[—–])\s*/g,
    /\s+(?=(?:and|but|or|nor|for|so|yet|that|which|who|whom|whose|when|where|while|because|if|though|although|unless|until|than|as)\b)/gi,
    /\s+/g
  ];
  function splitChunks(text) {
    const t = String(text || "").trim();
    if (t.length <= CHUNK_MAX) return t ? [t] : [];
    const n = Math.max(2, Math.ceil(t.length / CHUNK));
    const want = (t.length * Math.round(n / 2)) / n; // 토막 길이가 고르게
    for (const re of CUTS) {
      const best = [...t.matchAll(re)].map((m) => m.index + m[0].length)
        .filter((p) => p >= 25 && t.length - p >= 25)
        .sort((a, b) => Math.abs(a - want) - Math.abs(b - want))[0];
      if (best) return splitChunks(t.slice(0, best)).concat(splitChunks(t.slice(best)));
    }
    return [t];
  }

  // ── 단어 카드: 8낱말까지는 한 낱말씩, 더 길면 뜻 덩어리로 묶어 6~8장 ──
  const NAMES = /^(God|Jesus|Christ|Lord|Father|Son|Spirit)\b/; // 문장 첫머리여도 대문자를 지키는 낱말
  const OPENS = /^(and|but|or|nor|for|so|that|which|who|whom|whose|when|where|while|because|if|until|than|as|in|on|at|to|of|from|with|by|into|over|under|about|through|before|after|without)$/i;
  const STICKS = /^(a|an|the|my|your|his|her|its|our|their|this|these|those|no|every|to|of|in|on|at|with|by|from|is|are|was|were|be|will|not|very)$/i;
  const SUBJECTS = /^(I|you|he|she|it|we|they|would|could|should|can|may|must|shall|have|has|had|do|does|did)$/i;
  function cardsOf(chunk, startsSentence) {
    const raw = typingText(chunk).split(" ").filter((w) => /[A-Za-z0-9]/.test(w));
    const words = raw.map((tok, i) => {
      const bare = tok.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9']+$/g, "");
      const w = /[a-z]s'$/.test(bare) && !/^["']/.test(tok) ? bare : bare.replace(/[^A-Za-z0-9]+$/, ""); // 따옴표는 떼고 소유격(enemies')만 남김
      const starts = i === 0 ? startsSentence : /[.!?]["'”’)]*$/.test(raw[i - 1]);
      return starts && !/^I($|')/.test(w) && !NAMES.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w;
    });
    const n = words.length;
    if (n <= 8) return words;
    const k = Math.min(8, Math.max(6, Math.round(n / 2.5)));
    // cost[j][i]: 앞에서 i낱말을 j장으로 묶는 가장 자연스러운 방법
    const cut = (i) => (i >= n ? 0 : (/[,;:.!?]["'”’)]*$/.test(raw[i - 1]) ? -3 : 0) + (OPENS.test(words[i]) ? -1.5 : 0) + (STICKS.test(words[i - 1]) ? 2.5 : 0) + (SUBJECTS.test(words[i - 1]) ? 1.2 : 0));
    const best = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(null));
    best[0][0] = { c: 0, from: 0 };
    for (let j = 1; j <= k; j++) for (let i = 1; i <= n; i++) for (let len = 1; len <= 5 && len <= i; len++) {
      const p = best[j - 1][i - len];
      if (!p) continue;
      let across = 0; // 쉼표·마침표를 건너뛰어 묶지 않게
      for (let x = i - len + 1; x < i; x++) if (/[,;:.!?]["'”’)]*$/.test(raw[x - 1])) across += 6;
      const c = p.c + Math.pow(len - n / k, 2) + (len === 1 ? 0.8 : 0) + across + cut(i);
      if (!best[j][i] || c < best[j][i].c) best[j][i] = { c, from: i - len };
    }
    if (!best[k][n]) return words; // 아주 긴 토막(나눌 곳이 없는 글)
    const out = [];
    for (let j = k, i = n; j > 0; j--) { const f = best[j][i].from; out.unshift(words.slice(f, i).join(" ")); i = f; }
    return out;
  }
  // 긴 줄표로 붙은 두 낱말이 한 낱말이 되지 않게 띄웁니다(화면·읽기의 본문은 원래 글 그대로).
  const typingText = (s) => TT.typing.normalizeText(String(s || "").replace(/\s*[—–]\s*/g, " - "));

  // ── 읽어 주기: 긴 글은 문장부호에서 나눠 차례로 읽어 끊기지 않게 합니다 ──
  const canSpeak = () => TT.drill.voiceOk();
  function pieces(text) {
    const out = [];
    (String(text).match(/[^.;:!?,—]+[.;:!?,—]*["'”’)]*\s*/g) || [String(text)]).forEach((p) => {
      const last = out[out.length - 1];
      if (last && (last + p).length <= 140 && !/[.;:!?]["'”’)]*\s*$/.test(last)) out[out.length - 1] = last + p;
      else out.push(p);
    });
    return out.map((p) => p.trim()).filter((p) => /[A-Za-z0-9]/.test(p));
  }
  function read(text, onDone) {
    if (!S) return;
    hush();
    const my = S;
    const token = S.readToken;
    const alive = () => S === my && S.readToken === token;
    const list = pieces(text);
    const end = () => { if (!alive()) return; S.speaking = false; renderStatus(); if (onDone) onDone(); };
    if (!canSpeak() || !list.length) { setTimeout(end, 200); return; }
    S.speaking = true;
    renderStatus();
    const next = (i) => {
      if (!alive()) return;
      if (i >= list.length) { end(); return; }
      const u = new SpeechSynthesisUtterance(list[i]);
      u.lang = "en-US";
      u.rate = 0.9;
      const v = TT.drill.voice();
      if (v) u.voice = v;
      let gone = false;
      const go = () => { if (gone) return; gone = true; clearTimeout(S && S.readTimer); next(i + 1); };
      u.onend = go;
      u.onerror = go;
      speechSynthesis.speak(u);
      // 끝났다는 신호를 주지 않는 기기 대비: 느린 목소리도 다 읽을 만큼 넉넉히(빨모샘의 약 2배)
      S.readTimer = setTimeout(go, 4000 + list[i].length * 140);
    };
    setTimeout(() => next(0), 60); // cancel 바로 뒤의 speak가 씹히는 브라우저 대비
  }
  function hush() {
    if (!S) return;
    S.readToken = (S.readToken || 0) + 1;
    clearTimeout(S.readTimer);
    clearTimeout(S.wordTimer);
    S.wordOn = false; S.nextWord = null; S.afterWord = null;
    if (canSpeak()) speechSynthesis.cancel();
    S.speaking = false;
  }

  // ── 낱말 읽기: ① 듣고 치기에서 낱말 하나를 다 칠 때마다 그 낱말을 읽어 줍니다(2026-12-31) ──
  // 전체를 읽어 주는 동안에는 읽지 않고, 빨리 치면 읽던 낱말을 마친 뒤 가장 최근 낱말 하나만 읽습니다.
  function sayTypedWord() {
    const e = S.engine;
    let last = null;
    for (const m of e.text.matchAll(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)) {
      if (m.index + m[0].length > e.pos) break;
      last = m;
    }
    if (!last || last.index === S.saidAt) return;
    S.saidAt = last.index;
    if (!S.sayWords || S.phase !== "type" || S.speaking || !canSpeak()) return;
    if (S.wordOn) S.nextWord = last[0]; else speakWord(last[0]);
  }
  function speakWord(w) {
    const my = S;
    const token = S.readToken || 0;
    const u = new SpeechSynthesisUtterance(w);
    u.lang = "en-US";
    u.rate = 0.9;
    const v = TT.drill.voice();
    if (v) u.voice = v;
    let gone = false;
    const end = () => {
      if (gone || S !== my || (S.readToken || 0) !== token) return;
      gone = true;
      clearTimeout(S.wordTimer);
      S.wordOn = false;
      const n = S.nextWord, f = S.afterWord;
      S.nextWord = null;
      if (n) { speakWord(n); return; }
      S.afterWord = null;
      if (f) f();
    };
    u.onend = end;
    u.onerror = end;
    S.wordOn = true;
    speechSynthesis.speak(u);
    S.wordTimer = setTimeout(end, 1500 + w.length * 100); // 끝났다는 신호를 주지 않는 기기에서도 멈추지 않게
  }
  // 토막을 다 쳤을 때: 마지막 낱말을 끝까지 들려준 뒤 넘어감
  function laterAfterWord(fn, ms) {
    if (!S.wordOn) { later(fn, ms); return; }
    S.busy = true;
    S.afterWord = () => later(fn, 150);
  }

  // ── 열고 닫기 ──
  // opts: { profile, resume, onExit, onHome, onAgain, local(true면 곡 창고에 보내지 않음) }
  function open(set, opts = {}) {
    close();
    const rec = TT.store.record(opts.profile.id, set.id);
    const items = set.items.map((it) => {
      const chunks = splitChunks(it.en);
      return Object.assign({}, it, { chunks });
    });
    const cur = opts.resume ? validCurrent(rec, items) : null;
    S = {
      set, items, opts, profile: opts.profile, strict: !!opts.profile.strict, sayWords: opts.profile.sayWords !== false,
      idx: cur ? cur.item : 0, chunk: cur ? cur.chunk : 0, phase: cur ? cur.phase : "type",
      miss: cur ? cur.miss : {}, recall: cur ? cur.recall : null, ri: cur ? cur.ri : 0,
      started: false, speaking: false, reveal: false, engine: null, tiles: null, buf: "", tries: 0, busy: false, doneAt: 0,
      sess: { correct: cur ? cur.correct : 0, typed: cur ? cur.typed : 0, ms: cur ? cur.ms : 0, wrong: new Set(cur ? cur.wrongWords : []) }
    };
    $("#scTitle").textContent = set.title || "";
    $("#scSubTitle").textContent = set.sub || "";
    $("#scCredit").textContent = set.credit || "";
    $("#scUnit").textContent = unit();
    $("#scStartNote").textContent = cur
      ? `지난번에 멈춘 곳(${cur.phase === "recall" ? "떠올려 치기" : `${cur.item + 1}번째 ${unit()}`})부터 이어서 해요.`
      : `오늘은 ${items.length}${unit()}이에요. 듣고 치고 → 한글을 보고 → 단어 카드를 맞춰요. 끝에 ${Math.min(RECALL, items.length)}${unit()}만 떠올려 쳐요.`;
    $("#scStartCard").hidden = false;
    $("#scWork").hidden = true;
    TT.app.show("scribe");
    hint(canSpeak() ? "" : "이 기기는 읽어 주기를 할 수 없어요. 글자를 보고 쳐요.", canSpeak() ? "" : "warn");
    renderStatus();
    setTimeout(() => { if (S) $("#scStart").focus(); }, 50);
  }
  function validCurrent(rec, items) {
    const c = rec && rec.current;
    if (!c || !["type", "look", "cards", "sum", "recall", "wrap"].includes(c.phase)) return null;
    const it = items[c.item];
    if (!it || !(c.chunk < it.chunks.length)) return null;
    if (["recall", "wrap"].includes(c.phase) && !(Array.isArray(c.recall) && c.recall.every((r) => items[r.i] && items[r.i].chunks[r.c]) && c.ri <= c.recall.length)) return null;
    return Object.assign({ miss: {}, ri: 0, correct: 0, typed: 0, ms: 0, wrongWords: [] }, c);
  }
  const unit = () => (S && S.set.unit) || "문장";
  function start() {
    if (!S || S.started) return;
    S.started = true;
    $("#scStartCard").hidden = true;
    $("#scWork").hidden = false;
    enter(S.phase);
    if (S.phase === "type" && S.chunk > 0) replay(); // 토막 중간에서 이어 할 때는 그 토막을 들려줌
  }
  function close() {
    if (!S) return;
    hush();
    clearTimeout(S.timer);
    S = null;
  }
  function exit() {
    if (!S) return;
    const { onExit } = S.opts;
    const began = S.started && (S.idx > 0 || S.chunk > 0 || S.phase !== "type");
    if (began) save();
    close();
    if (onExit) onExit(); else TT.app.goSongs();
    if (began) toast("여기까지 저장했어요. 다음에 이어서 할 수 있어요.");
  }

  // ── 단계 옮기기 ──
  function enter(phase) {
    clearTimeout(S.timer);
    hush();
    S.phase = phase;
    S.engine = null; S.tiles = null; S.buf = ""; S.tries = 0; S.busy = false; S.reveal = false;
    S.shownAt = Date.now();
    const it = S.items[S.idx];
    if (phase === "type") newEngine();
    if (phase === "cards") S.tiles = TT.drill.tiles.make(cardsOf(it.chunks[S.chunk], startsSentence(it, S.chunk)), []);
    if (phase === "recall") { if (!S.recall) { S.recall = pickRecall(); S.ri = 0; } newEngine(); }
    save();
    hint("", "");
    renderAll();
    if (phase === "type" && S.chunk === 0) read(it.en); // 새 항목은 전체를 끝까지 한 번
    if (phase === "look" && S.set.rereadAfterType) read(it.en);
    if (typingPhase()) focusInput();
    else setTimeout(() => { if (S && !typingPhase()) $("#scNext").focus({ preventScroll: true }); }, 30);
    window.scrollTo(0, 0);
  }
  const typingPhase = () => ["type", "cards", "recall"].includes(S.phase);
  const startsSentence = (it, c) => c === 0 || /[.!?]["'”’)]*$/.test(it.chunks[c - 1]);
  // [다음] 단추(한글 보기 → 카드, 정리 → 다음 항목, 모아 보기 → 완료)
  function next() {
    if (!S || !S.started || Date.now() - S.shownAt < 450) return; // 방금 누른 Enter가 다음 화면까지 넘기지 않게
    if (S.phase === "look") { S.chunk = 0; enter("cards"); }
    else if (S.phase === "sum") {
      S.chunk = 0;
      if (S.idx + 1 < S.items.length) { S.idx++; enter("type"); }
      else enter("recall");
    } else if (S.phase === "wrap") finish();
  }
  function later(fn, ms) { S.busy = true; const my = S; clearTimeout(S.timer); S.timer = setTimeout(() => { if (S === my) fn(); }, ms); }

  // ── 떠올려 치기 고르기: 카드·타이핑에서 많이 틀린 것부터, 모자라면 무작위 ──
  function addMiss(n) {
    if (!n || S.phase === "recall") return;
    const k = `${S.idx}.${S.chunk}`;
    S.miss[k] = (S.miss[k] || 0) + n;
  }
  function pickRecall() {
    return S.items.map((it, i) => {
      const m = it.chunks.map((_, c) => S.miss[`${i}.${c}`] || 0);
      const top = Math.max(...m);
      const cands = m.map((_, c) => c).filter((c) => m[c] === top);
      return { i, c: cands[Math.floor(Math.random() * cands.length)], m: m.reduce((a, b) => a + b, 0), r: Math.random() };
    }).sort((a, b) => b.m - a.m || a.r - b.r).slice(0, RECALL).map(({ i, c }) => ({ i, c }));
  }
  const spot = () => (S.phase === "recall" ? S.recall[S.ri] : { i: S.idx, c: S.chunk });

  // ── 타자 ──
  function newEngine() {
    const p = spot();
    S.engine = new TT.typing.Engine(typingText(S.items[p.i].chunks[p.c]), S.strict);
    S.saidAt = -1;
  }
  function onChar(ch) {
    if (!S || !S.started || !typingPhase()) return;
    if (/[ㄱ-ㆎ가-힣]/.test(ch)) { hint("지금 한글 입력 상태예요. [한/영] 키를 눌러 영어로 바꿔 주세요.", "warn"); return; }
    if (S.busy || ch === "\n" || ch === "\r") return;
    if (S.phase === "cards") { cardKey(ch); return; }
    const e = S.engine;
    if (!e || e.done) return;
    const r = e.input(ch);
    if (r.kind === "wrong") {
      flashWrong(ch);
      const name = r.expected === " " ? "띄어쓰기(스페이스바)" : `‘${r.expected}’`;
      hint(r.streak >= 2 || S.phase === "recall" ? `다음 글자는 ${name}예요` : "빨간 칸의 글자를 다시 쳐 보세요.", r.streak >= 2 ? "help" : "soft");
    } else if (r.kind === "ok") { hint("", ""); sayTypedWord(); }
    renderLine();
    renderTyped();
    if (e.done) chunkTyped();
  }
  function chunkTyped() {
    const e = S.engine;
    S.sess.correct += e.correct;
    S.sess.typed += e.typed;
    S.sess.ms += e.elapsedMs();
    e.wrongWords().forEach((w) => S.sess.wrong.add(w));
    addMiss(e.errAt.size);
    S.doneAt = Date.now();
    S.engine = null; // 점수판에 두 번 더해지지 않게(글자는 화면에 그대로 남아 있음)
    pulseDone();
    if (S.phase === "recall") {
      hint("잘 떠올렸어요! 👏", "soft");
      S.busy = true;
      read(S.items[S.recall[S.ri].i].en, () => later(() => { S.ri++; if (S.ri < S.recall.length) enter("recall"); else enter("wrap"); }, 400));
      return;
    }
    if (S.chunk + 1 < S.items[S.idx].chunks.length) laterAfterWord(() => { S.chunk++; enter("type"); }, 350);
    else laterAfterWord(() => enter("look"), 450);
  }

  // ── 단어 카드 ──
  function place(id) {
    const T = S.tiles;
    const t = T.bank.find((x) => x.id === id);
    if (!t || t.used || S.busy) return;
    t.used = true;
    T.placed.push(id);
    T.wrongFrom = -1; T.glow = -1; S.buf = "";
    renderTiles(); renderTyped();
    if (T.placed.length === T.answer.length) check();
  }
  function unplace(id) {
    const T = S.tiles;
    const k = T.placed.indexOf(id);
    if (S.busy || k < 0) return;
    T.placed.splice(k, 1);
    T.bank.find((x) => x.id === id).used = false;
    T.wrongFrom = -1;
    renderTiles();
  }
  function check() {
    const T = S.tiles;
    const k = TT.drill.tiles.matched(T);
    if (k >= T.answer.length) {
      T.done = true;
      renderTiles();
      pulseDone();
      const more = S.chunk + 1 < S.items[S.idx].chunks.length;
      hint(more ? "딱 맞아요! 이어지는 부분도 맞춰 봐요." : "순서가 딱 맞아요! 👏", "soft");
      later(() => { if (more) { S.chunk++; enter("cards"); } else enter("sum"); }, 900);
      return;
    }
    S.tries++;
    addMiss(2);
    T.wrongFrom = k;
    renderTiles();
    hint(k === 0 ? "첫 카드부터 다시 생각해 봐요. 빨간 카드는 잠시 뒤 돌아가요." : `${k}번째 카드까지는 맞았어요! 빨간 카드부터 다시 골라 봐요.`, "help");
    later(() => {
      const t = TT.drill.tiles.giveBack(T, k, S.tries >= 2); // 두 번 넘게 틀리면 다음 카드를 반짝여 알려 줌
      if (t) hint(`반짝이는 카드 ‘${t.w}’가 ${k + 1}번째예요.`, "help");
      S.busy = false;
      renderTiles();
      focusInput();
    }, 1100);
  }
  // 자판으로도 고르기: 카드의 글자를 치면, 하나로 정해지는 순간 놓입니다(여러 낱말 카드는 띄어쓰기까지).
  const low = (w) => w.toLowerCase().replace(/[‘’]/g, "'").replace(/^'+|'+$/g, ""); // 따옴표로 시작하는 카드도 글자부터 쳐서 고르게
  function cardKey(ch) {
    const T = S.tiles;
    if (T.done) return;
    const free = T.bank.filter((x) => !x.used);
    const b = low(S.buf + ch).replace(/^\s+/, "");
    if (!b) return;
    const starts = free.filter((x) => low(x.w).startsWith(b));
    if (starts.length) {
      S.buf = b;
      const exact = starts.filter((x) => low(x.w) === b);
      if (exact.length && exact.length === starts.length) { place(exact[0].id); return; }
      hint("", "");
    } else if (ch === " ") { pickTyped(); return; }
    else { flashWrong(ch); hint(`‘${b}’(으)로 시작하는 카드가 없어요. 다시 쳐 봐요.`, "help"); S.buf = ""; }
    renderTyped();
  }
  function pickTyped() {
    const b = low(S.buf.trim());
    const t = b && S.tiles.bank.find((x) => !x.used && low(x.w) === b);
    if (t) place(t.id);
    else if (b) { hint(`‘${b}’ 카드가 없어요. 이어서 치거나 카드를 눌러 주세요.`, "help"); }
  }

  function onEnter() {
    if (!S || !S.started || S.busy) return;
    if (S.phase === "cards") { pickTyped(); return; }
    if (Date.now() - S.doneAt > 800) replay();
  }
  function onBackspace() {
    if (!S || !S.started || S.busy) return;
    if (S.phase === "cards") {
      if (S.buf) { S.buf = S.buf.slice(0, -1); renderTyped(); }
      else if (S.tiles.placed.length) unplace(S.tiles.placed[S.tiles.placed.length - 1]);
      return;
    }
    hint("지우지 않아도 돼요 🙂 맞는 글자만 이어서 치면 돼요.", "help");
  }
  // 다시 듣기: 타이핑·떠올려 치기는 지금 토막, 나머지는 항목 전체
  function replay(whole) {
    if (!S || !S.started || S.busy) return;
    const p = spot();
    const it = S.items[p.i];
    read(whole === true || !["type", "recall", "cards"].includes(S.phase) ? it.en : it.chunks[p.c]);
    if (typingPhase()) focusInput();
  }

  // ── 저장: 단계마다 적어 두어 창을 닫아도 이어서 할 수 있게 ──
  function baseRec() { return TT.store.record(S.profile.id, S.set.id) || {}; }
  function save() {
    const s = S.sess;
    const past = ["recall", "wrap"].includes(S.phase);
    TT.store.saveRecord(S.profile.id, S.set.id, Object.assign({}, baseRec(), {
      totalLines: S.items.length,
      linesDone: past ? S.items.length : S.idx,
      lastDate: TT.ui.today(),
      current: {
        lineIndex: past ? S.items.length : S.idx, item: S.idx, chunk: S.chunk, phase: S.phase,
        miss: S.miss, recall: S.recall, ri: S.ri,
        correct: s.correct, typed: s.typed, ms: Math.round(s.ms), wrongWords: Array.from(s.wrong)
      }
    }));
  }
  function finish() {
    const s = S.sess;
    const acc = s.typed ? Math.round((s.correct / s.typed) * 1000) / 10 : 100;
    const wpm = s.ms > 0 ? Math.round(s.correct / 5 / (s.ms / 60000)) : 0;
    const result = { date: TT.ui.today(), accuracy: acc, wpm, seconds: Math.round(s.ms / 1000), lines: S.items.length, unit: unit(), wrongWords: Array.from(s.wrong) };
    const rec = baseRec();
    const prev = rec.last || null;
    const best = rec.best || { accuracy: 0, wpm: 0 };
    TT.store.saveRecord(S.profile.id, S.set.id, Object.assign({}, rec, {
      totalLines: S.items.length, linesDone: S.items.length, completed: true, completions: (rec.completions || 0) + 1,
      accuracy: acc, wpm, wrongWords: result.wrongWords, lastDate: result.date, current: null, last: result,
      best: { accuracy: Math.max(best.accuracy || 0, acc), wpm: Math.max(best.wpm || 0, wpm) },
      history: (rec.history || []).concat([{ date: result.date, accuracy: acc, wpm, seconds: result.seconds }]).slice(-20)
    }));
    const { set, profile, opts } = S;
    if (!opts.local) TT.cloud.recordDone(Object.assign({ profileId: profile.id, nickname: profile.nickname, videoId: set.id, title: set.title }, result));
    close();
    TT.app.showDone({ song: { videoId: set.id, title: set.title, lesson: true }, profile, result, prev, onHome: opts.onHome || opts.onExit, onAgain: opts.onAgain });
  }

  function toggleStrict() {
    if (!S) return;
    S.strict = !S.strict;
    if (!S.opts.local) { S.profile.strict = S.strict; TT.store.updateProfile(S.profile.id, { strict: S.strict }); }
    if (S.engine && S.engine.typed === 0) { newEngine(); renderLine(); renderTyped(); }
    else toast("다음 토막부터 바뀐 채점이 적용돼요.");
    renderTools();
    focusInput();
  }
  function toggleWords() {
    if (!S) return;
    S.sayWords = !S.sayWords;
    if (!S.sayWords) S.nextWord = null;
    if (!S.opts.local) { S.profile.sayWords = S.sayWords; TT.store.updateProfile(S.profile.id, { sayWords: S.sayWords }); }
    renderTools();
    focusInput();
  }
  function toggleReveal() {
    if (!S || S.phase !== "recall") return;
    S.reveal = !S.reveal;
    renderLine(); renderTools(); focusInput();
  }

  // ── 그리기 ──
  function renderAll() {
    renderCard(); renderLine(); renderTiles(); renderTyped(); renderStats(); renderTools(); renderStatus();
  }
  const STEP = { type: "① 듣고 치기", look: "② 한글 보기", cards: "③ 단어 카드", sum: "④ 정리", recall: "⭐ 떠올려 치기", wrap: "📒 오늘의 정리" };
  const notesHtml = (list) => (list && list.length ? `<ul class="sc-notes">${list.map((n) => `<li><b>${esc(n.en)}</b><span>${esc(n.ko)}</span></li>`).join("")}</ul>` : "");
  const koHtml = (it, easy) => `<p class="sc-ko">${esc(it.ko)}</p>` + (easy && it.easy ? `<p class="sc-easy"><b>쉬운 풀이</b> ${esc(it.easy)}</p>` : "");
  function renderCard() {
    const p = spot();
    const it = S.items[p.i];
    const many = it.chunks.length > 1;
    const count = S.phase === "recall" ? `${S.ri + 1} / ${S.recall.length}` : S.phase === "wrap" ? "" : `${it.ref ? esc(it.ref) + " · " : ""}${S.idx + 1} / ${S.items.length}`;
    let html = `<div class="lc-step"><span class="lc-badge${["cards", "recall"].includes(S.phase) ? " qa" : ""}">${STEP[S.phase]}</span><span>${count}</span></div>`;
    if (S.phase === "type") {
      // 긴 항목: 전체 글을 보여 주고 지금 칠 토막을 짚어 줌
      html += many
        ? `<p class="sc-full">${it.chunks.map((c, k) => `<span class="${k === S.chunk ? "now" : k < S.chunk ? "past" : ""}">${esc(c)}</span>`).join(" ")}</p><p class="lc-tip">토막 ${S.chunk + 1} / ${it.chunks.length}</p>`
        : `<div class="lc-main"><span class="lc-speaker" aria-hidden="true">🔊</span><p class="lc-tip">끝까지 듣고 따라 쳐요. 한글은 다 친 뒤에 보여요.</p></div>`;
    } else if (S.phase === "look") {
      html += `<p class="sc-en">${esc(it.en)}</p>${koHtml(it, true)}`;
    } else if (S.phase === "cards") {
      html += koHtml(it) + (many ? `<p class="lc-tip">토막 ${S.chunk + 1} / ${it.chunks.length}${S.chunk > 0 ? ` · 앞부분 <span class="sc-prev">${S.chunk > 1 ? "… " : ""}${esc(it.chunks[S.chunk - 1])}</span>` : ""}</p>` : "");
    } else if (S.phase === "sum") {
      html += `<p class="sc-en">${esc(it.en)}</p>${koHtml(it)}${notesHtml(it.notes)}`;
    } else if (S.phase === "recall") {
      html += koHtml(it);
      if (many) html += `<p class="sc-full">${it.chunks.map((c, k) => (k === p.c ? `<span class="now">▁▁▁ 여기를 떠올려 쳐요 ▁▁▁</span>` : `<span class="past">${esc(c)}</span>`)).join(" ")}</p>`;
    } else {
      const all = [];
      S.items.forEach((x) => (x.notes || []).forEach((n) => { if (!all.some((a) => a.en === n.en)) all.push(n); }));
      html += all.length ? `<p class="lc-tip">오늘 만난 표현을 한 번 더 읽어 봐요.</p>${notesHtml(all)}` : `<div class="lc-main"><p class="lc-tip">오늘 분량을 모두 마쳤어요. 수고 많았어요!</p></div>`;
    }
    $("#scCard").innerHTML = html;
    const on = typingPhase();
    $("#scCaption").hidden = !on;
    $("#scTypeBox").hidden = !on;
    const btn = $("#scNext");
    btn.hidden = on;
    btn.innerHTML = `${S.phase === "look" ? "🧩 카드 맞추기" : S.phase === "wrap" ? "🎉 마치기" : S.idx + 1 < S.items.length ? `다음 ${unit()} ▶` : "⭐ 떠올려 치기"} <kbd>Enter</kbd>`;
  }
  function renderLine() {
    if (!["type", "recall"].includes(S.phase) || !S.engine) return;
    const e = S.engine;
    const t = e.text;
    const hide = (i) => S.phase === "recall" && !S.reveal && i >= e.pos && i > 0 && /[\p{L}\p{N}]/u.test(t[i]) && /[\p{L}\p{N}'’]/u.test(t[i - 1]);
    const ch = (i) => {
      let c = "c " + e.state[i];
      if (i === e.pos) c += " cur";
      if (e.lastWrong && e.lastWrong.at === i) c += " err";
      if (t[i] === " ") c += " sp";
      if (hide(i)) c += " hid";
      return `<span class="${c}">${esc(t[i])}</span>`;
    };
    // 낱말이 줄 끝에서 쪼개지지 않게 낱말마다 묶음
    $("#scLine").innerHTML = t.split(/( )/).reduce((o, seg) => {
      if (!seg) return o;
      const inner = Array.from(seg, (_, k) => ch(o.at + k)).join("");
      o.html += seg === " " ? inner : `<span class="sc-w">${inner}</span>`;
      o.at += seg.length;
      return o;
    }, { html: "", at: 0 }).html;
    $("#scSub").textContent = S.phase === "recall" ? (S.reveal ? "💡 정답을 보며 쳐요" : "첫 글자만 보여요. 한글을 보고 떠올려 쳐 봐요") : "";
  }
  function renderTiles() {
    const on = S.phase === "cards" && !!S.tiles;
    $("#scBank").hidden = !on;
    $("#scCaption").classList.toggle("tiles-mode", on);
    if (!on) return;
    const T = S.tiles;
    $("#scSub").textContent = "🧩 카드를 순서대로 놓아요 (누르거나 쳐요)";
    $("#scLine").innerHTML = `<div class="tile-row" aria-label="내가 맞춘 문장">${T.answer.map((_, k) => {
      const id = T.placed[k];
      if (id == null) return `<span class="tile-slot" aria-hidden="true"></span>`;
      const cls = T.done ? " ok" : T.wrongFrom >= 0 && k >= T.wrongFrom ? " bad" : "";
      return `<button type="button" class="tile placed${cls}" data-placed="${id}">${esc(T.bank.find((x) => x.id === id).w)}</button>`;
    }).join("")}</div>`;
    $("#scBank").innerHTML = T.bank.map((t) => `<button type="button" class="tile${t.used ? " used" : ""}${T.glow === t.id ? " glow" : ""}" data-tile="${t.id}" ${t.used ? "disabled" : ""}>${esc(t.w)}</button>`).join("");
  }
  function renderTyped() {
    if (S.phase === "cards") { $("#scTyped").textContent = S.buf; return; }
    const e = S.engine;
    if (!e) return;
    let h = "";
    for (let i = 0; i < e.pos; i++) h += e.state[i] === "skip" ? `<span class="sk">${esc(e.text[i])}</span>` : esc(e.text[i]);
    $("#scTyped").innerHTML = h;
  }
  function renderStats() {
    if (!S) return;
    const e = S.engine;
    const s = S.sess;
    const correct = s.correct + (e ? e.correct : 0);
    const typed = s.typed + (e ? e.typed : 0);
    const ms = s.ms + (e ? e.elapsedMs() : 0);
    $("#scAcc").textContent = typed ? Math.round((correct / typed) * 1000) / 10 + "%" : "–";
    $("#scWpm").textContent = ms > 3000 ? String(Math.round(correct / 5 / (ms / 60000))) : "–";
    const past = ["recall", "wrap"].includes(S.phase);
    $("#scProg").textContent = `${S.idx + 1} / ${S.items.length}`;
    $("#scBar").style.width = (past ? 100 : (S.idx / S.items.length) * 100) + "%";
  }
  function renderTools() {
    const p = spot0();
    const many = S.items[p.i].chunks.length > 1;
    $("#scSay").innerHTML = S.phase === "cards" || S.phase === "recall" ? "🔊 듣고 도움받기" : S.phase === "type" ? "🔊 다시 듣기 <kbd>Enter</kbd>" : "🔊 다시 듣기";
    $("#scSay").hidden = S.phase === "wrap";
    $("#scSayAll").hidden = !(many && S.phase === "type");
    $("#scReveal").hidden = S.phase !== "recall";
    $("#scReveal").textContent = S.reveal ? "🙈 정답 가리기" : "💡 정답 보기";
    $("#scWords").hidden = S.phase !== "type" || !canSpeak();
    $("#scWords").textContent = S.sayWords ? "🔈 낱말 읽기: 켬" : "🔇 낱말 읽기: 끔";
    $("#scWords").setAttribute("aria-pressed", String(S.sayWords));
    $("#scStrict").hidden = !["type", "recall"].includes(S.phase);
    $("#scStrict").textContent = "채점: " + (S.strict ? "엄격하게" : "너그럽게");
  }
  const spot0 = () => (S.phase === "recall" && S.recall ? S.recall[S.ri] : { i: S.idx, c: S.chunk });
  function renderStatus() {
    if (!S) return;
    const el = $("#scStatus");
    el.textContent = !S.started ? "▶ [시작]을 눌러 주세요" : S.speaking ? "🔊 읽어 주는 중" : S.phase === "cards" ? "🧩 카드 맞추기" : typingPhase() ? "⌨ 내 차례예요" : "👀 읽어 봐요";
    el.dataset.status = !S.started ? "ready" : S.speaking ? "playing" : "waiting";
    $("#scCaption").classList.toggle("your-turn", S.started && !S.speaking);
  }
  function replayClass(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  const pulseDone = () => replayClass($("#scCaption"), "line-done");
  function flashWrong(ch) { const el = $("#scWrong"); el.textContent = ch === " " ? "␣" : ch; replayClass(el, "show"); }
  function hint(msg, kind) { const el = $("#scHint"); el.textContent = msg; el.className = "type-hint" + (kind ? " " + kind : ""); }
  function focusInput() { $("#scInput").focus({ preventScroll: true }); }

  // ── 처음 한 번 연결 ──
  function init() {
    const inp = $("#scInput");
    const { keyFromCode, isImeKey } = TT.practice;
    let skipUntil = 0; // 한글 입력기가 같은 글자를 한 번 더 넣는 것을 막음
    const viaIme = (e) => { skipUntil = performance.now() + 150; const ch = keyFromCode(e); if (ch) onChar(ch); };
    inp.addEventListener("input", (e) => {
      if (S && e.isComposing) return;
      const v = inp.value;
      inp.value = "";
      if (!S || performance.now() < skipUntil) return;
      for (const ch of v) onChar(ch);
    });
    inp.addEventListener("compositionend", () => { inp.value = ""; });
    inp.addEventListener("keydown", (e) => {
      if (!S) return;
      if (e.key === "Enter" || e.code === "Enter") { e.preventDefault(); if (!e.repeat) onEnter(); }
      else if (e.key === "Backspace" || e.code === "Backspace" || e.key === "Delete") { e.preventDefault(); onBackspace(); }
      else if (e.key === "Tab") e.preventDefault();
      else if (isImeKey(e)) viaIme(e);
    });
    // 초점이 단추·카드에 있어도 치는 글자는 입력란으로
    document.addEventListener("keydown", (e) => {
      if (!S || !S.started || TT.app.screen() !== "scribe" || !typingPhase() || e.target === inp) return;
      if (document.querySelector(".modal-back") || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Enter") { e.preventDefault(); focusInput(); if (!e.repeat) onEnter(); }
      else if (e.key === "Backspace") { e.preventDefault(); focusInput(); onBackspace(); }
      else if (e.key.length === 1) { e.preventDefault(); focusInput(); onChar(e.key); }
      else if (e.key === "Process") { e.preventDefault(); focusInput(); viaIme(e); }
    });
    inp.addEventListener("focus", () => $("#scTypeBox").classList.remove("blurred"));
    inp.addEventListener("blur", () => $("#scTypeBox").classList.add("blurred"));
    $("#scTypeBox").addEventListener("mousedown", (e) => { e.preventDefault(); focusInput(); });
    $("#scBank").addEventListener("click", (e) => { const b = e.target.closest("[data-tile]"); if (b && S && S.tiles) { place(Number(b.dataset.tile)); focusInput(); } });
    $("#scLine").addEventListener("click", (e) => { const b = e.target.closest("[data-placed]"); if (b && S && S.tiles) { unplace(Number(b.dataset.placed)); focusInput(); } });
    $("#scStart").addEventListener("click", start);
    $("#scNext").addEventListener("click", next);
    $("#scExit").addEventListener("click", exit);
    $("#scSay").addEventListener("click", () => replay());
    $("#scSayAll").addEventListener("click", () => replay(true));
    $("#scReveal").addEventListener("click", toggleReveal);
    $("#scWords").addEventListener("click", toggleWords);
    $("#scStrict").addEventListener("click", toggleStrict);
    setInterval(() => { if (S && S.started) renderStats(); }, 500);
    trySample();
  }

  // 시험용: 이 컴퓨터(localhost)에서 주소 끝에 ?try=scribe 를 붙이면 지은 문장으로 열립니다.
  // 자료(docs/test)는 웹에 올리지 않고, 기록도 시험 이름(_test)으로만 남습니다.
  function trySample() {
    if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || new URLSearchParams(location.search).get("try") !== "scribe") return;
    const s = document.createElement("script");
    s.src = "docs/test/scribe-sample.js";
    s.onload = () => {
      const profile = { id: "_test", nickname: "시험", avatar: "🧪", strict: false };
      const home = () => { location.href = location.pathname; };
      const go = (resume) => open(TT.scribeSample, { profile, resume, local: true, onExit: home, onHome: home, onAgain: () => go(false) });
      go(true);
    };
    document.body.appendChild(s);
  }

  TT.scribe = { init, open, close, exit, isOpen: () => !!S, splitChunks, cardsOf, pieces };
})();
