// 📗 영어 필사(관리자만) — 아빠가 가진 필사책을 꾸러미 파일로 가져와 Day마다 필사 연습 틀(scribe.js)로 엽니다.
// 공개 앱 파일에는 이 「빈 책장」만 있고, 책 내용은 이 기기와 곡 창고(관리자 열쇠)에만 있습니다(2026-12-31 결정).
//   꾸러미: { app, kind: "copybook", id, title, madeAt, chapters: [{no, from, to, en, ko}], days: [Day], images?: {no: webp} }
//   Day   : { no, page, pairs: [{en, ko}], notes: [{en, ko, at}], warn: [까닭], ok?, updatedAt }
// 책 쪽 그림(images)은 가져온 기기에만 두고(IndexedDB) 곡 창고에는 올리지 않습니다.
(function () {
  const TT = (window.TT = window.TT || {});
  const { $, $$, esc, toast, modal } = TT.ui;
  const store = TT.store;
  const CAT = "copy";

  // ── 저장 ──
  const book = () => store.copyBook();
  const days = (b) => Object.values((b && b.days) || {}).sort((a, c) => a.no - c.no);
  const vidOf = (b, no) => `${b.id}-d${String(no).padStart(3, "0")}`; // 기록 열쇠 겸 곡 창고 열쇠
  const yellow = (d) => !!(d.warn && d.warn.length && !d.ok);
  const chapterOf = (b, no) => (b.chapters || []).find((c) => no >= c.from && no <= c.to);
  // 책에 찍힌 쪽 번호: 한 편이 두 쪽(왼쪽 글, 오른쪽 필사 칸), 챕터 표지도 두 쪽
  const bookPage = (b, d) => { const c = chapterOf(b, d.no); return c ? 6 + 2 * d.no + 2 * (c.no - 1) : d.page; };
  const setDirty = (list) => store.saveCloud({ dirtyCopy: [...new Set((store.cloud().dirtyCopy || []).concat(list))] });

  // 쪽 그림 칸(없거나 막혀 있어도 나머지는 그대로 움직임)
  function idb(mode, fn) {
    return new Promise((resolve) => {
      let rq;
      try { rq = indexedDB.open("tt-copybook", 1); } catch (e) { resolve(null); return; }
      rq.onupgradeneeded = () => rq.result.createObjectStore("pages");
      rq.onerror = () => resolve(null);
      rq.onsuccess = () => {
        const db = rq.result;
        const tx = db.transaction("pages", mode);
        const r = fn(tx.objectStore("pages"));
        tx.oncomplete = () => { resolve(r ? r.result : true); db.close(); };
        tx.onerror = tx.onabort = () => { resolve(null); db.close(); };
      };
    });
  }

  // ── 책 가져오기 ──
  const str = (v) => typeof v === "string" && v.trim().length > 0;
  function problem(o) {
    if (!o || o.app !== "typing-tube" || o.kind !== "copybook") return "필사책 꾸러미 파일이 아니에요.";
    if (!/^[a-z0-9]{3,12}$/.test(o.id || "") || !str(o.title) || !str(o.madeAt) || !Array.isArray(o.chapters) || !Array.isArray(o.days) || !o.days.length) return "꾸러미의 머리 정보가 빠졌어요.";
    const bad = o.days.find((d, i) => !d || d.no !== i + 1 || !Array.isArray(d.pairs) || !d.pairs.length || !d.pairs.every((p) => p && str(p.en) && str(p.ko)) || !Array.isArray(d.notes));
    return bad ? `Day ${(bad && bad.no) || "?"}의 내용이 비었거나 번호가 어긋나요.` : "";
  }
  async function importBook() {
    const text = await TT.ui.pickTextFile();
    if (text == null) return;
    let o = null;
    try { o = JSON.parse(text); } catch (e) { /* 아래에서 알림 */ }
    const why = problem(o);
    if (why) { await modal({ title: "가져오지 못했어요", body: `<p>${esc(why)}</p>` }); return; }
    const old = book();
    const same = old && old.id === o.id ? old.days : {};
    const next = {};
    let kept = 0;
    o.days.forEach((d) => {
      const mine = same[d.no];
      if (mine && String(mine.updatedAt) > o.madeAt) { next[d.no] = mine; kept++; } // 내가 확인하거나 고친 Day는 지킴
      else next[d.no] = { no: d.no, page: d.page, pairs: d.pairs, notes: d.notes, warn: d.warn || [], updatedAt: o.madeAt };
    });
    if (!store.saveCopyBook({ id: o.id, title: o.title, madeAt: o.madeAt, chapters: o.chapters, days: next })) return;
    setDirty(["meta"].concat(Object.keys(next).map(Number)));
    if (o.images) await idb("readwrite", (s) => { Object.entries(o.images).forEach(([no, v]) => s.put(v, `${o.id}-${no}`)); });
    refresh();
    toast(`「${o.title}」 ${o.days.length}편을 넣었어요.${kept ? ` 이미 확인한 ${kept}편은 그대로 두었어요.` : ""}`, 4500);
    push();
  }

  // ── 곡 창고와 맞추기(관리자 열쇠만) ──
  const cloudOn = () => TT.cloud.enabled() && TT.cloud.isAdmin();
  let syncMsg = "";
  let chain = Promise.resolve();
  function say(msg) { syncMsg = msg; $$(".cb-sync").forEach((el) => { el.textContent = msg; }); }
  function syncText() {
    say(!cloudOn() ? "이 기기에만 저장" : (store.cloud().dirtyCopy || []).length ? "☁ 올릴 것 있음" : "☁ 곡 창고와 맞춤");
  }
  const failText = (e, other) => (/모르는 요청/.test(e.message) ? "☁ 곡 창고 스크립트를 새로 배포해 주세요" : other);
  const push = () => (chain = chain.then(doPush));
  const pull = () => (chain = chain.then(doPull));
  async function doPush() {
    const b = book();
    if (!cloudOn() || !b) { syncText(); return; }
    try {
      let todo;
      while ((todo = (store.cloud().dirtyCopy || []).slice(0, 60)).length) {
        say("☁ 올리는 중…");
        const now = book();
        const items = todo.map((k) => (k === "meta"
          ? { id: `${now.id}-meta`, updatedAt: now.madeAt, data: { id: now.id, title: now.title, madeAt: now.madeAt, chapters: now.chapters } }
          : now.days[k] && { id: vidOf(now, k), updatedAt: now.days[k].updatedAt, data: now.days[k] })).filter(Boolean);
        await TT.cloud.call("saveCopy", { items });
        // 올리는 사이에 다시 고친 Day는 남겨 둠
        const after = book();
        store.saveCloud({ dirtyCopy: (store.cloud().dirtyCopy || []).filter((k) => !todo.includes(k) || (k !== "meta" && after.days[k] && after.days[k].updatedAt !== now.days[k].updatedAt)) });
      }
      syncText();
    } catch (e) { say(failText(e, "☁ 나중에 다시 올려요")); }
  }
  async function doPull() {
    if (!cloudOn()) { syncText(); return; }
    say("☁ 받는 중…");
    try {
      const items = (await TT.cloud.call("copyPull")).items || [];
      const meta = items.find((x) => /-meta$/.test(x.id));
      let b = book();
      if (meta && (!b || b.id === meta.data.id)) {
        if (!b) b = Object.assign({}, meta.data, { days: {} });
        const dirty = new Set(store.cloud().dirtyCopy || []);
        const seen = new Set();
        let got = 0;
        items.forEach((x) => {
          const d = x.data;
          if (x === meta || !d || x.id !== vidOf(b, d.no)) return;
          seen.add(d.no);
          const mine = b.days[d.no];
          if (!mine || (!dirty.has(d.no) && String(d.updatedAt) > String(mine.updatedAt))) { b.days[d.no] = d; got++; }
        });
        if (got) { store.saveCopyBook(b); refresh(); }
        const lack = days(b).map((d) => d.no).filter((no) => !seen.has(no)); // 창고에 아직 없는 Day
        if (lack.length) setDirty(lack);
      } else if (b && !meta) setDirty(["meta"].concat(days(b).map((d) => d.no)));
      await doPush();
    } catch (e) { say(failText(e, "☁ 받지 못했어요(이 기기 내용으로 보여요)")); }
  }

  // ── 목록: 책 → 챕터 → Day ──
  const recOf = (p, b, no) => store.record(p.id, vidOf(b, no));
  const going = (r) => !!(r && r.current && (r.current.item > 0 || r.current.chunk > 0 || (r.current.phase && r.current.phase !== "type")));
  const done = (r) => !!(r && r.completed);
  const minutes = (d) => Math.max(1, Math.round(d.pairs.reduce((n, p) => n + p.en.length / 75 + TT.scribe.splitChunks(p.en).length / 3, 0)));
  const openCh = new Set(); // 펼쳐 둔 챕터(다시 그려도 그대로)
  let lastCh = 0;
  function state(d, r) {
    if (yellow(d)) return { text: "🟡 확인 필요", cls: "cb-warn" };
    if (going(r)) return { text: `이어서 ${Math.min(r.current.lineIndex + 1, d.pairs.length)}/${d.pairs.length}`, cls: "go" };
    if (done(r) && r.last) return { text: `✓ ${r.completions || 1}회 · ${r.last.accuracy}%`, cls: "done" };
    return { text: `${d.pairs.length}문장 · 약 ${minutes(d)}분`, cls: "new" };
  }
  const importBtn = (label) => `<button type="button" class="btn primary" data-cb="import">${label}</button>`;
  function listHtml(p) {
    const b = book();
    if (!b) return `<div class="empty-songs"><p>아직 책이 없어요. 꾸러미 파일을 한 번 넣으면 이 기기와 곡 창고에 관리자만 볼 수 있게 저장돼요.</p>${importBtn("📗 책 가져오기")} <span class="cb-sync">${esc(syncMsg)}</span></div>`;
    const list = days(b);
    const byDate = (a, c) => String((recOf(p, b, a.no) || {}).lastDate || "").localeCompare(String((recOf(p, b, c.no) || {}).lastDate || ""));
    const ready = list.filter((d) => !yellow(d));
    const wait = list.filter(yellow);
    const go = ready.filter((d) => going(recOf(p, b, d.no))).sort(byDate).pop();
    const fresh = ready.find((d) => !done(recOf(p, b, d.no)));
    const next = go || fresh || ready.slice().sort(byDate)[0];
    let html = `<h2 class="lesson-book">📗 ${esc(b.title)} <small class="cb-sync">${esc(syncMsg)}</small></h2>`;
    if (next) {
      const s = state(next, recOf(p, b, next.no));
      const c = chapterOf(b, next.no);
      html += `<button type="button" class="song-card lesson-next" data-day="${next.no}">
        <span class="thumb lesson-thumb"><b>Day ${next.no}</b><small>${c ? `Chapter ${c.no}` : ""}</small></span>
        <span class="song-body"><span class="song-tags"><span class="tag">${go ? "▶ 이어서 하기" : fresh ? "▶ 다음 Day" : "↻ 복습하기"}</span></span>
        <strong>Day ${next.no}</strong><span class="song-state ${s.cls}">${esc(s.text)}</span></span></button>`;
      if (c && lastCh !== c.no) openCh.add((lastCh = c.no));
    }
    if (wait.length) html += `<div class="cb-notice"><p>🟡 확인할 Day가 ${wait.length}편 있어요. 확인을 마쳐야 연습이 열려요.</p><button type="button" class="btn" data-check="${wait[0].no}">하나씩 확인하기</button></div>`;
    (b.chapters || []).forEach((c) => {
      const inCh = list.filter((d) => d.no >= c.from && d.no <= c.to);
      const y = inCh.filter(yellow).length;
      html += `<details class="cb-chapter" data-ch="${c.no}"${openCh.has(c.no) ? " open" : ""}>
        <summary><b>Chapter ${c.no}</b><span class="cb-chname">${esc(c.en || "")}<small>${esc(c.ko || "")}</small></span>
        <span class="cb-count">완주 ${inCh.filter((d) => done(recOf(p, b, d.no))).length} / ${inCh.length}${y ? ` · 🟡 ${y}` : ""}</span></summary>
        <div class="unit-rows">${inCh.map((d) => {
          const r = recOf(p, b, d.no);
          const s = state(d, r);
          return `<div class="cb-row"><button type="button" class="unit-row${done(r) ? " is-done" : ""}" data-day="${d.no}">
            <span class="unit-no">Day ${d.no}</span><span class="unit-main"><small>책 ${bookPage(b, d)}쪽 · 표현 ${d.notes.length}개</small></span>
            <span class="unit-state ${s.cls}">${esc(s.text)}</span></button>
            <button type="button" class="btn tool cb-edit" data-check="${d.no}" aria-label="Day ${d.no} 고치기" title="고치기">✎</button></div>`;
        }).join("")}</div></details>`;
    });
    return html;
  }
  // 책 내용이 바뀌었을 때 보고 있던 화면만 다시 그림
  function refresh() {
    if (TT.app.screen() === "songs" && $("#songGrid .cb-sync")) TT.app.goSongs();
    renderAdmin();
  }

  // ── 연습 열기 ──
  async function start(no, opts = {}) {
    const p = TT.app.profile();
    const b = book();
    const d = b && b.days[no];
    if (!d || !p || p.role !== "admin") return;
    if (yellow(d)) { openCheck(no); return; }
    const r = recOf(p, b, no);
    let resume = false;
    if (!opts.again && going(r)) {
      const v = await modal({
        title: "이어서 할까요?",
        body: `<p>지난번에 ${Math.min(r.current.lineIndex + 1, d.pairs.length)}번째 문장까지 왔어요.</p>`,
        actions: [{ label: "처음부터", value: "restart", kind: "ghost" }, { label: "이어서 하기", value: "resume", kind: "primary" }]
      });
      if (v == null) return;
      resume = v === "resume";
    }
    const last = d.pairs.length - 1;
    const at = (n) => (n.at >= 0 && n.at <= last ? n.at : last);
    TT.scribe.open(
      { id: vidOf(b, no), title: `Day ${no}`, sub: b.title, unit: "문장", rereadAfterType: false, credit: "",
        items: d.pairs.map((x, i) => ({ en: x.en, ko: x.ko, notes: d.notes.filter((n) => at(n) === i) })) },
      // local: 연습 기록(틀린 낱말 포함)을 곡 창고의 「기록」 시트로 보내지 않음
      { profile: p, resume, local: true, onExit: TT.app.goSongs, onHome: TT.app.goSongs, onAgain: () => start(no, { again: true }) }
    );
  }

  // ── 확인 화면: 합치기·나누기·고치기 ──
  let C = null; // { no, day(고치는 중인 사본), past: [되돌릴 사본], img }
  const copy = (o) => JSON.parse(JSON.stringify(o));
  function openCheck(no) {
    const b = book();
    if (!b || !b.days[no]) return;
    C = { no, day: copy(b.days[no]), past: [], img: null };
    TT.app.show("copycheck");
    renderCheck();
    window.scrollTo(0, 0);
    const my = C;
    idb("readonly", (s) => s.get(`${b.id}-${no}`)).then((v) => { if (C === my && typeof v === "string") { C.img = v; renderPage(); } });
  }
  function renderPage() {
    const b = book();
    $("#ccPage").innerHTML = C.img
      ? `<img alt="책 ${bookPage(b, C.day)}쪽" src="data:image/webp;base64,${esc(C.img)}">`
      : `<p class="note">책 <b>${bookPage(b, C.day)}쪽</b>을 펴 놓고 비교해 주세요. (쪽 그림은 책을 가져온 기기에서만 보여요.)</p>`;
  }
  function renderCheck() {
    const b = book();
    const d = C.day;
    const c = chapterOf(b, d.no);
    $("#ccTitle").textContent = `Day ${d.no} 확인`;
    $("#ccSub").textContent = `${c ? `Chapter ${c.no} · ` : ""}책 ${bookPage(b, d)}쪽 · 확인할 Day ${days(b).filter(yellow).length}편 남음`;
    $("#ccWarn").hidden = !yellow(d);
    $("#ccWarn").innerHTML = (d.warn || []).map((w) => `<p>🟡 ${esc(w)}</p>`).join("");
    const last = d.pairs.length - 1;
    $("#ccPairs").innerHTML = d.pairs.map((p, i) => `
      <li class="cc-pair"><span class="bn-n">${i + 1}</span><div class="cc-body">
        <p class="bn-en" lang="en">${esc(p.en)}</p><p class="bn-ko">${esc(p.ko)}</p>
        <div class="row cc-tools">${i < last ? `<button type="button" class="btn tool" data-cc="merge" data-i="${i}">⤵ 아래와 합치기</button>` : ""}
          <button type="button" class="btn tool" data-cc="split" data-i="${i}">✂ 나누기</button>
          <button type="button" class="btn tool" data-cc="edit" data-i="${i}">✎ 고치기</button></div></div></li>`).join("");
    $("#ccNotes").innerHTML = d.notes.length ? d.notes.map((n, i) => `
      <li><span class="tag soft">${n.at + 1}번 문장</span> <b lang="en">${esc(n.en)}</b> <span>${esc(n.ko)}</span>
        <button type="button" class="btn tool" data-cc="note" data-i="${i}">✎ 고치기</button></li>`).join("") : `<li class="note">이 Day는 책에 표현 칸이 없어요.</li>`;
    $("#ccUndo").disabled = !C.past.length;
    const more = days(b).some((x) => yellow(x) && x.no !== d.no);
    $("#ccNext").hidden = !more;
    $("#ccDone").textContent = yellow(d) || more ? "✓ 확인하고 목록으로" : "✓ 저장하고 목록으로";
    renderPage();
  }
  function change(fn) {
    C.past.push(copy(C.day));
    fn(C.day);
    renderCheck();
  }
  const join = (a, b) => `${a.trim()} ${b.trim()}`;
  function merge(i) {
    change((d) => {
      const [a, b] = [d.pairs[i], d.pairs[i + 1]];
      d.pairs.splice(i, 2, { en: join(a.en, b.en), ko: join(a.ko, b.ko) });
      d.notes.forEach((n) => { if (n.at > i) n.at--; });
    });
  }
  // 나눌 수 있는 자리: 문장 끝 → (없으면) 세미콜론·줄표 → (없으면) 쉼표
  function cuts(t) {
    for (const re of [/[.?!]["'”’)]*\s+/g, /[;:—]\s*/g, /,["'”’]?\s+/g, /\s+/g]) {
      const list = [...t.matchAll(re)].map((m) => m.index + m[0].length).filter((p) => p > 0 && p < t.length);
      if (list.length) return list;
    }
    return [];
  }
  async function split(i) {
    const p = C.day.pairs[i];
    const at = {};
    const side = (k, name) => {
      const list = cuts(p[k]);
      at[k] = list.length === 1 ? list[0] : null;
      let from = 0;
      return `<h3>${name}</h3><p class="cc-cut" data-side="${k}">${list.concat(p[k].length).map((x) => {
        const seg = esc(p[k].slice(from, x)); from = x;
        return x < p[k].length ? `${seg}<button type="button" class="cc-snip${at[k] === x ? " on" : ""}" data-at="${x}" aria-label="여기서 나누기">✂</button>` : seg;
      }).join("")}</p>`;
    };
    const v = await modal({
      title: "어디에서 나눌까요?",
      body: `<p class="note">영어와 한글에서 ✂를 하나씩 눌러 주세요.</p>${side("en", "영어")}${side("ko", "한글")}`,
      onOpen: (el) => el.addEventListener("click", (e) => {
        const s = e.target.closest(".cc-snip");
        if (!s) return;
        const box = s.closest(".cc-cut");
        at[box.dataset.side] = Number(s.dataset.at);
        $$(".cc-snip", box).forEach((x) => x.classList.toggle("on", x === s));
      }),
      actions: [{ label: "취소", value: null, kind: "ghost" }, { label: "나누기", kind: "primary", value: () => {
        if (at.en && at.ko) return at;
        toast(`${at.en ? "한글" : "영어"}에서도 나눌 자리를 골라 주세요.`);
        return undefined;
      } }]
    });
    if (!v) return;
    change((d) => {
      const a = { en: p.en.slice(0, v.en).trim(), ko: p.ko.slice(0, v.ko).trim() };
      d.pairs.splice(i, 1, a, { en: p.en.slice(v.en).trim(), ko: p.ko.slice(v.ko).trim() });
      d.notes.forEach((n) => {
        if (n.at > i) n.at++;
        else if (n.at === i) { // 표현의 낱말 앞머리가 앞쪽에 하나도 없으면 뒤쪽 문장으로
          const w = (n.en.toLowerCase().match(/[a-z]{3,}/g) || []).map((x) => x.slice(0, 4));
          const hit = (t) => w.filter((x) => t.toLowerCase().includes(x)).length;
          if (hit(d.pairs[i + 1].en) > hit(a.en)) n.at++;
        }
      });
    });
  }
  async function edit(title, fields) {
    return modal({
      title,
      body: fields.map((f) => `<label class="field">${esc(f.label)}${f.options
        ? `<select data-k="${f.k}">${f.options.map((o, i) => `<option value="${i}"${i === f.v ? " selected" : ""}>${esc(o)}</option>`).join("")}</select>`
        : `<textarea data-k="${f.k}" rows="${f.rows || 1}">${esc(f.v)}</textarea>`}</label>`).join(""),
      actions: [{ label: "취소", value: null, kind: "ghost" }, { label: "고치기", kind: "primary", value: (el) => {
        const o = {};
        $$("[data-k]", el).forEach((x) => { o[x.dataset.k] = x.tagName === "SELECT" ? Number(x.value) : x.value.replace(/\s+/g, " ").trim(); });
        if (Object.values(o).some((x) => x === "")) { toast("빈칸을 채워 주세요."); return undefined; }
        return o;
      } }]
    });
  }
  async function editPair(i) {
    const p = C.day.pairs[i];
    const v = await edit(`${i + 1}번 문장 고치기`, [{ k: "en", label: "영어", v: p.en, rows: 4 }, { k: "ko", label: "한글", v: p.ko, rows: 4 }]);
    if (v) change((d) => { d.pairs[i] = v; });
  }
  async function editNote(i) {
    const n = C.day.notes[i];
    const v = await edit("표현 고치기", [{ k: "en", label: "표현", v: n.en }, { k: "ko", label: "뜻", v: n.ko },
      { k: "at", label: "보여 줄 문장", v: n.at, options: C.day.pairs.map((p, j) => `${j + 1}번 · ${p.en.slice(0, 40)}`) }]);
    if (v) change((d) => { d.notes[i] = v; });
  }
  function finish(goNext) {
    const b = book();
    const no = C.no;
    const before = b.days[no];
    const d = Object.assign(C.day, { ok: true, updatedAt: new Date().toISOString() });
    // 문장이 바뀌었으면 하다 만 자리는 맞지 않으므로 처음부터 하게 함(완주 기록은 그대로)
    if (JSON.stringify(before.pairs) !== JSON.stringify(d.pairs)) store.profiles().forEach((p) => {
      const r = store.record(p.id, vidOf(b, no));
      if (r && r.current) store.saveRecord(p.id, vidOf(b, no), Object.assign({}, r, { current: null }));
    });
    b.days[no] = d;
    if (!store.saveCopyBook(b)) return;
    setDirty([no]);
    push();
    const rest = days(b).filter(yellow);
    const next = rest.find((x) => x.no > no) || rest[0];
    C = null;
    toast(`Day ${no} 확인을 마쳤어요.`);
    if (goNext && next) openCheck(next.no); else TT.app.goSongs();
  }
  async function leave() {
    if (C && C.past.length && !(await TT.ui.confirmBox("저장하지 않고 나갈까요?", "이 Day에서 고친 내용이 사라져요.", "나가기", true))) return;
    C = null;
    TT.app.goSongs();
  }

  // ── 관리 화면의 칸 ──
  function renderAdmin() {
    const el = $("#copyPanel");
    if (!el) return;
    const b = book();
    const list = days(b);
    el.innerHTML = (b ? `<p><b>${esc(b.title)}</b> · ${list.length}편${list.some(yellow) ? ` · 🟡 확인할 것 ${list.filter(yellow).length}편` : ""}</p>` : `<p class="note">아직 책이 없어요.</p>`)
      + `${importBtn(b ? "📗 꾸러미 다시 가져오기" : "📗 책 가져오기")}<p class="note cb-sync">${esc(syncMsg)}</p>`;
  }

  function titleOf(vid) {
    const b = book();
    const m = b && String(vid).startsWith(b.id + "-d") && Number(String(vid).slice(b.id.length + 2));
    return m ? `${b.title} Day ${m}` : null;
  }

  function init() {
    const click = (e) => {
      if (e.target.closest('[data-cb="import"]')) { importBook(); return; }
      const k = e.target.closest("[data-check]");
      if (k) { openCheck(Number(k.dataset.check)); return; }
      const d = e.target.closest("[data-day]");
      if (d) start(Number(d.dataset.day));
    };
    $("#songGrid").addEventListener("click", click);
    $("#songGrid").addEventListener("toggle", (e) => {
      const c = e.target.closest && e.target.closest(".cb-chapter");
      if (c) openCh[c.open ? "add" : "delete"](Number(c.dataset.ch));
    }, true);
    $("#copyPanel").addEventListener("click", click);
    $("#ccBack").addEventListener("click", leave);
    $("#ccUndo").addEventListener("click", () => { if (C && C.past.length) { C.day = C.past.pop(); renderCheck(); } });
    $("#ccNext").addEventListener("click", () => finish(true));
    $("#ccDone").addEventListener("click", () => finish(false));
    $("#copycheck").addEventListener("click", (e) => {
      const t = e.target.closest("[data-cc]");
      if (!t || !C) return;
      ({ merge, split, edit: editPair, note: editNote })[t.dataset.cc](Number(t.dataset.i));
    });
    window.addEventListener("online", () => { if ((store.cloud().dirtyCopy || []).length) push(); });
    syncText();
  }

  // 목록에 들어올 때마다 곡 창고와 맞춤
  function enter() { syncText(); pull(); }
  const count = (p) => { const b = book(); const l = days(b); return { all: l.length, done: b ? l.filter((d) => done(recOf(p, b, d.no))).length : 0, yellow: l.filter(yellow).length }; };

  TT.copybook = { CAT, init, enter, listHtml, renderAdmin, titleOf, count, _problem: problem };
})();
