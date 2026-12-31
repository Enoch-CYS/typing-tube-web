// 영어 성경 — 하루치(단락)마다 목록 항목을 만들고, 필사 연습 틀(scribe.js)로 엽니다.
// 자료: data/bible/<책><장>.js (TT.bible). 기록 열쇠 = "<책><장>-d<날>" (예: mt05-d1)
(function () {
  const TT = (window.TT = window.TT || {});
  const { $, esc, modal } = TT.ui;
  const CREDIT = "영문: Berean Standard Bible · 한글: 성경전서 개역한글판, 대한성서공회";
  const pad = (n) => String(n).padStart(2, "0");

  // 하루치 하나 = 목록 항목 하나(완주 수·관리자 기록이 다른 분류와 같은 방식으로 따라옴)
  TT.catalog = TT.catalog || [];
  (TT.bible || []).forEach((c) => c.days.forEach((d, i) => {
    const items = c.verses.filter((v) => v.v >= d.from && v.v <= d.to)
      .map((v) => ({ ref: `${c.no}:${v.v}`, en: v.en, ko: v.ko, easy: v.easy, notes: v.notes }));
    TT.catalog.push({ videoId: `${c.code}${pad(c.no)}-d${i + 1}`, cat: "bible", title: `${c.book} ${c.no}:${d.from}~${d.to}`, artist: d.title, day: i + 1, chapter: c, verses: items });
  }));

  const recOf = (p, it) => TT.store.record(p.id, it.videoId);
  // 첫 절이라도 다 치고 나갔으면 이어서 할 수 있게(절 번호만 보면 0이라 놓침)
  const going = (r) => !!(r && r.current && (r.current.item > 0 || r.current.chunk > 0 || (r.current.phase && r.current.phase !== "type")));
  const done = (r) => !!(r && r.completed);
  // 예상 시간: 타자(분당 75자) + 카드 맞추기 토막마다 약 20초
  const minutes = (it) => Math.max(1, Math.round(it.verses.reduce((n, v) => n + v.en.length / 75 + TT.scribe.splitChunks(v.en).length / 3, 0)));
  function state(it, r) {
    if (going(r)) return { text: `이어서 ${Math.min(r.current.lineIndex + 1, it.verses.length)}/${it.verses.length}절`, cls: "go" };
    if (done(r) && r.last) return { text: `✓ ${r.completions || 1}회 · ${r.last.accuracy}%`, cls: "done" };
    return { text: `약 ${minutes(it)}분`, cls: "new" };
  }

  // 목록: 맨 위 「이어서 할 분량」 + 장별 하루치 줄(장은 접어 두고, 지금 할 장만 펼침)
  // 책이 둘 이상이면 맨 위에 책 고르는 단추를 두고 고른 책만 보여 줍니다(사용자마다 bibleBook으로 기억).
  const books = [];
  (TT.bible || []).forEach((c) => { if (!books.some((b) => b.code === c.code)) books.push({ code: c.code, name: c.book }); });
  const bookOf = (p) => (books.find((b) => b.code === p.bibleBook) || books[0] || {}).code;
  $("#songGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-bible-book]");
    const p = TT.app.profile();
    if (!b || !p || b.dataset.bibleBook === bookOf(p)) return;
    p.bibleBook = b.dataset.bibleBook;
    TT.store.updateProfile(p.id, { bibleBook: p.bibleBook });
    TT.app.goSongs();
    const now = $("#songGrid [data-bible-book][aria-pressed=true]");
    if (now) now.focus();
  });
  const openCh = new Set();
  let lastCh = ""; // 지금 할 장이 바뀌면 그 장을 펼쳐 줌
  $("#songGrid").addEventListener("toggle", (e) => {
    const d = e.target.closest && e.target.closest("[data-bible-ch]");
    if (d) openCh[d.open ? "add" : "delete"](d.dataset.bibleCh);
  }, true);
  function listHtml(all, p) {
    const code = bookOf(p);
    const items = all.filter((it) => it.chapter.code === code);
    const byDate = (a, b) => String((recOf(p, a) || {}).lastDate || "").localeCompare(String((recOf(p, b) || {}).lastDate || ""));
    const go = items.filter((it) => going(recOf(p, it))).sort(byDate).pop();
    const fresh = items.find((it) => !done(recOf(p, it)));
    const next = go || fresh || items.slice().sort(byDate)[0];
    const why = go ? "▶ 이어서 하기" : fresh ? (items.some((it) => done(recOf(p, it))) ? "▶ 다음 분량" : "▶ 여기서 시작") : "↻ 복습하기";
    const st = state(next, recOf(p, next));
    const key = (c) => `${c.code}${c.no}`;
    if (lastCh !== key(next.chapter)) openCh.add((lastCh = key(next.chapter)));
    let html = books.length < 2 ? "" : `<div class="bible-books" role="group" aria-label="책 고르기">${books.map((b) => {
      const mine = all.filter((it) => it.chapter.code === b.code);
      return `<button type="button" class="bible-book" data-bible-book="${b.code}" aria-pressed="${b.code === code}"><b>${esc(b.name)}</b><small>완주 ${mine.filter((it) => done(recOf(p, it))).length} / ${mine.length}일치</small></button>`;
    }).join("")}</div>`;
    html += `
      <button type="button" class="song-card lesson-next" data-vid="${esc(next.videoId)}">
        <span class="thumb lesson-thumb"><b>${esc(next.title.replace(/^\S+ /, ""))}</b><small>${esc(next.chapter.book)}</small></span>
        <span class="song-body">
          <span class="song-tags"><span class="tag">${why}</span><span class="tag soft">Day ${next.day}</span></span>
          <strong>${esc(next.title)}</strong>
          <span class="artist">${esc(next.artist)}</span>
          <span class="song-state ${st.cls}">${next.verses.length}절 · ${esc(st.text)}</span>
        </span>
      </button>`;
    (TT.bible || []).forEach((c) => {
      const list = items.filter((it) => it.chapter === c);
      if (!list.length) return;
      html += `<details class="cb-chapter" data-bible-ch="${key(c)}"${openCh.has(key(c)) ? " open" : ""}>
        <summary><b>${esc(c.book)} ${c.no}장</b><span class="cb-chname"><small>${esc(list[0].artist)}${list.length > 1 ? " 외" : ""}</small></span>
        <span class="cb-count">완주 ${list.filter((it) => done(recOf(p, it))).length} / ${list.length}일치</span></summary>
        <div class="unit-rows">${list.map((it) => {
          const r = recOf(p, it);
          const s = state(it, r);
          return `<button type="button" class="unit-row bible-row${done(r) ? " is-done" : ""}" data-vid="${esc(it.videoId)}">
            <span class="unit-no">Day ${it.day}</span>
            <span class="unit-main"><strong>${esc(it.artist)}</strong><small>${c.no}:${it.verses[0].ref.split(":")[1]}~${it.verses[it.verses.length - 1].ref.split(":")[1]} · ${it.verses.length}절</small></span>
            <span class="unit-state ${s.cls}">${esc(s.text)}</span>
          </button>`;
        }).join("")}</div></details>`;
    });
    return html;
  }

  async function start(item, profile, opts = {}) {
    const r = recOf(profile, item);
    let resume = false;
    if (!opts.again && going(r)) {
      const at = `${Math.min(r.current.lineIndex + 1, item.verses.length)}번째 절`;
      const v = await modal({
        title: "이어서 할까요?",
        body: `<p>지난번에 ${at}까지 왔어요.</p>`,
        actions: [
          { label: "처음부터", value: "restart", kind: "ghost" },
          { label: "이어서 하기", value: "resume", kind: "primary" }
        ]
      });
      if (v == null) return;
      resume = v === "resume";
    }
    TT.scribe.open(
      { id: item.videoId, title: item.title, sub: item.artist, unit: "절", rereadAfterType: true, credit: CREDIT, items: item.verses },
      { profile, resume, onExit: TT.app.goSongs, onHome: TT.app.goSongs, onAgain: () => start(item, profile, { again: true }) }
    );
  }

  TT.bibleApp = { listHtml, start, CREDIT };
})();
