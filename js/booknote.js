// 📖 교재 노트(관리자만) — 단원 시작 화면의 [📖 교재내용]에서 엽니다.
// 책 쪽 짜임(머리·도입·HOW IT'S USED·DIALOGUE·PRACTICE ①②·FURTHER USE·TIP)을 따른 틀만 앱에 있고,
// 내용은 아빠가 [✎ 내용 넣기]로 넣습니다. 내용은 이 기기 + 곡 창고(관리자 열쇠)에만 저장하고
// 공개 앱 파일에는 넣지 않습니다(2026-12-03 결정). 영어 문장은 기기 음성으로 읽어 줍니다.
(function () {
  const TT = (window.TT = window.TT || {});
  const { $, esc, toast, confirmBox } = TT.ui;
  const store = TT.store;

  // 묶음 순서와 안내 문구(책 쪽의 묶음 제목). 내용은 넣지 않습니다.
  const SECS = [
    { id: "how", name: "HOW IT'S USED", guide: "기본 예문으로 표현 익히기" },
    { id: "dialogue", name: "DIALOGUE", guide: "일상 대화 속에서 활용 감각 키우기", talk: true },
    { id: "p1", name: "PRACTICE ①", guide: "다양한 내용으로 연습하기", repeat: true },
    { id: "p2", name: "PRACTICE ②", guide: "다양한 내용으로 연습하기", repeat: true },
    { id: "further", name: "FURTHER USE", guide: "응용 및 심화 표현 배우기" }
  ];
  const GOAL = 10;
  // 💡 중요 포인트 칸(2026-12-04): 묶음 id 앞에 놓이는 칸과 기본 소제목(넣는 칸의 안내)
  const POINTS = {
    p1: { name: "💡 중요 포인트 ①", where: "PRACTICE ① 앞", hint: "핵심 짚기 (예: 표현의 위치와 강조)" },
    further: { name: "💡 중요 포인트 ②", where: "FURTHER USE 앞", hint: "넓혀 쓰기 (예: 비슷한 말로 바꿔 쓰기)" }
  };
  // DIALOGUE도 여러 개(2026-12-04). 예전 노트의 secs.dialogue 하나도 그대로 읽음
  function dialoguesOf(note) {
    if (!note) return [];
    if (Array.isArray(note.dialogues)) return note.dialogues.filter((d) => d && d.lines && d.lines.length);
    const one = note.secs && note.secs.dialogue;
    return one && one.length ? [{ title: "", lines: one }] : [];
  }
  // TIP은 여러 개(예전 노트의 tip 하나도 그대로 읽음)
  function tipsOf(note) {
    if (!note) return [];
    if (Array.isArray(note.tips)) return note.tips.filter((t) => t && (t.title || t.text));
    const t = note.tip || {};
    return t.title || t.text ? [t] : [];
  }

  let B = null; // { item, profile, note, editing, list: [], playing, token }

  // ── 문장 붙여 넣기 → 짝 짓기 ──
  // 영어 줄 다음의 한글 줄을 그 문장의 뜻으로 붙입니다. 「영어 | 한글」 한 줄도 됩니다. 대화는 A: / B: 를 앞에 붙여요.
  const hasKo = (s) => /[가-힣]/.test(s);
  const hasEn = (s) => /[A-Za-z]{2,}/.test(s);
  function parseLines(text) {
    const out = [];
    String(text || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean).forEach((line) => {
      let sp = "";
      const m = line.match(/^([AB])\s*[:：.)]\s*(.*)$/i);
      if (m) { sp = m[1].toUpperCase(); line = m[2].trim(); }
      line = line.replace(/^[•·\-*]\s*/, "");
      if (line.includes("|")) {
        const [en, ko] = line.split("|").map((s) => s.trim());
        out.push({ sp, en, ko: ko || "" });
      } else if (hasEn(line) && (!hasKo(line) || /^[A-Za-z"'“‘(0-9]/.test(line) && !/[가-힣]{2,}\s*[.?!]?$/.test(line))) {
        // 영어로 시작하는 줄 = 영어 문장(끝이 한글이면 한글 뜻으로 봄)
        out.push({ sp, en: line, ko: "" });
      } else if (out.length && !out[out.length - 1].ko) {
        out[out.length - 1].ko = line;
      } else if (out.length) {
        out[out.length - 1].ko += " " + line;
      } else {
        out.push({ sp, en: "", ko: line });
      }
    });
    return out.filter((s) => s.en || s.ko);
  }
  const toLines = (list) => (list || []).map((s) => `${s.sp ? s.sp + ": " : ""}${s.en}${s.ko ? "\n" + s.ko : ""}`).join("\n");

  // 단원의 핵심 표현(빨간 글씨): 단원 표현 틀의 영어 부분
  function keysOf(item, note) {
    const en = String((item.lesson && item.lesson.pattern && item.lesson.pattern.en) || "");
    const fromPattern = en.split(/\s*\/\s*/).map((k) => k.replace(/[가-힣()+~]/g, " ").replace(/\s+/g, " ").trim()).filter((k) => k.length > 2);
    // 노트에 적힌 강조 표현(keys)이 있으면 함께 씀 — 긴 것부터 칠해야 겹치지 않아요
    const seen = new Set();
    return ((note && note.keys) || []).concat(fromPattern)
      .filter((k) => { const l = k.toLowerCase(); if (seen.has(l)) return false; seen.add(l); return true; })
      .sort((a, b) => b.length - a.length);
  }
  function mark(text, keys) {
    let h = esc(text);
    keys.forEach((k) => {
      const re = new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "(?:['’]|&#39;|&#x27;)"), "i");
      const parts = h.split(/(<em>.*?<\/em>)/);
      let done = false;
      h = parts.map((part) => {
        if (done || part.startsWith("<em>")) return part;
        return part.replace(re, (m) => { done = true; return `<em>${m}</em>`; });
      }).join("");
    });
    return h;
  }

  // ── 음성 ──
  let voices = [], voiceA = null, voiceB = null;
  // 대화 목소리: A = 남자, B = 여자(기기에 있는 목소리 이름으로 고름). 못 찾으면 B를 조금 높게 읽어 구분해요.
  const MALE = /\b(male|man|david|mark|guy|alex|daniel|fred|tom|aaron|arthur|ryan|eric|christopher|brian|james|reed|rocko|ralph|bruce|junior)\b/i;
  const FEMALE = /\b(female|woman|zira|samantha|aria|jenny|susan|karen|victoria|allison|ava|serena|kate|emma|joanna|salli|kimberly|ivy|linda|michelle|moira|tessa|fiona|veena|nicky|samantha)\b/i;
  function loadVoices() {
    if (!window.speechSynthesis) return;
    const all = speechSynthesis.getVoices();
    voices = all.filter((v) => /^en[-_]US/i.test(v.lang));
    if (!voices.length) voices = all.filter((v) => /^en/i.test(v.lang));
    voiceA = voices.find((v) => MALE.test(v.name) && !FEMALE.test(v.name)) || null;
    voiceB = voices.find((v) => FEMALE.test(v.name)) || null;
  }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", loadVoices); }
  function hush() { if (window.speechSynthesis) speechSynthesis.cancel(); }
  function speak(i, chain) {
    if (!B) return;
    const list = B.list;
    if (i >= list.length) { stop("다 읽었어요"); return; }
    const s = list[i];
    if (!s.en) { speak(i + 1, chain); return; }
    const token = B.token;
    const u = new SpeechSynthesisUtterance(s.en);
    u.lang = "en-US"; u.rate = 0.9;
    if (s.sp === "A") {
      u.voice = voiceA || voices[0] || null;
      if (!voiceA) u.pitch = 0.85; // 남자 목소리가 없으면 조금 낮게
    } else if (s.sp === "B") {
      u.voice = voiceB || (voiceA ? voices.find((v) => v !== voiceA) : voices[1]) || voices[0] || null;
      if (!voiceB && (!u.voice || u.voice === voiceA || voices.length < 2)) u.pitch = 1.3; // 여자 목소리가 없으면 조금 높게
    } else if (voices.length) {
      u.voice = voiceB || voices[0];
    }
    if (!u.voice) delete u.voice;
    highlight(i);
    status(chain ? `읽는 중 ${i + 1} / ${list.length}` : "한 문장 읽는 중");
    let next = false;
    const go = () => {
      if (next || !B || token !== B.token) return; next = true;
      if (chain && B.playing) setTimeout(() => { if (B && token === B.token) speak(i + 1, true); }, 500);
      else if (!chain) { highlight(-1); status(""); }
    };
    u.onend = go;
    u.onerror = go;
    setTimeout(go, 2500 + s.en.length * 90); // onend가 안 오는 기기 대비
    speechSynthesis.speak(u);
  }
  function stop(msg) {
    if (!B) return;
    B.playing = false; B.token++;
    hush(); highlight(-1); status(msg || "");
  }
  function highlight(i) {
    if (!B) return;
    B.list.forEach((s, j) => s.el && s.el.classList.toggle("on", j === i));
    if (i >= 0 && B.list[i].el) B.list[i].el.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  function status(msg) { const el = $("#bnStatus"); if (el) el.textContent = msg || "문장의 🔊로 하나씩 들을 수도 있어요"; }

  // 아빠가 넣은 내용이 있으면 그것, 없으면 Claude의 「요약 노트」(data/lessons/bm-notes.js)
  const noteOf = (vid) => store.bookNote(vid) || (TT.bookNoteDefaults && TT.bookNoteDefaults[vid]) || null;

  // ── 열고 닫기 ──
  function open(item, profile) {
    B = { item, profile, note: noteOf(item.videoId), editing: false, list: [], playing: false, token: 0 };
    TT.app.show("booknote");
    render();
    pull(); // 곡 창고에서 최신 내용 받기(관리자 열쇠가 있을 때)
  }
  function back() {
    if (!B) return;
    const { item, profile } = B;
    stop(); B = null;
    TT.drill.open(item, profile, { quiet: true });
    TT.app.show("drill");
  }
  function close() { if (B) { stop(); B = null; } }

  // ── 그리기 ──
  function render() {
    const root = $("#bnRoot");
    if (!B || !root) return;
    stop();
    B.list = [];
    const { item, note } = B;
    const unit = String(item.unit || "").padStart(2, "0");
    let html = `
      <div class="bn-top">
        <div class="row">
          <button type="button" class="btn ghost small" data-act="back">← 단원으로</button>
          <span class="tag">관리자만</span>
          <button type="button" class="btn small" data-act="edit">${B.editing ? "👀 보기로" : "✎ 내용 넣기"}</button>
          <span class="bn-sync" id="bnSync"></span>
        </div>
        ${B.editing ? "" : `<div class="row bn-play">
          <button type="button" class="btn primary" data-act="all">▶ 모두 읽기</button>
          <button type="button" class="btn bn-stop" data-act="stop">⏹ 멈추기</button>
          <span class="muted" id="bnStatus"></span>
        </div>`}
      </div>`;
    if (B.editing) html += editForm(item, note);
    else if (!note) html += `<div class="bn-empty"><p>📖 UNIT ${esc(unit)} 「${esc(item.title || "")}」의 교재 노트가 아직 없어요.</p><p>[✎ 내용 넣기]를 눌러 책을 보며 내용을 넣어 주세요. 넣은 내용은 이 기기와 곡 창고(관리자만)에 저장돼요.</p></div>`;
    else html += view(item, note, unit);
    root.innerHTML = html;
    if (!B.editing && note) bindView(root);
    status("");
    syncText();
  }

  function sentRow(s, i, keys, talk) {
    const badge = talk && s.sp ? `<span class="bn-n ${s.sp === "B" ? "b" : "a"}">${s.sp}</span>` : `<span class="bn-n">${i + 1}</span>`;
    const idx = B.list.length;
    B.list.push(Object.assign({}, s));
    return `<div class="bn-sent" data-i="${idx}">${badge}<div class="bn-t">${s.en ? `<div class="bn-en">${mark(s.en, keys)}</div>` : ""}${s.ko ? `<div class="bn-ko">${esc(s.ko)}</div>` : ""}</div>${s.en ? `<button type="button" class="btn bn-say" title="이 문장 듣기" aria-label="이 문장 듣기">🔊</button>` : ""}</div>`;
  }

  function view(item, note, unit) {
    const keys = keysOf(item, note);
    const h = note.head || {};
    const stars = Math.max(1, Math.min(3, Number(h.stars) || 1));
    let html = note.source === "summary" ? `<div class="bn-summary">📝 <b>요약 노트</b> — 책 글이 아니라 단원의 쓰임을 정리하고 예문을 새로 지은 노트예요. 책을 옆에 펴 두고 함께 보세요. ✎ 내용 넣기로 고치면 고친 내용이 남아요.</div>` : "";
    html += `<div class="bn-head">
        ${h.topic ? `<div class="bn-topic">${esc(h.topic)}</div>` : ""}
        <div class="bn-unit"><div class="bn-badge"><span class="st">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span><b>UNIT</b><span class="no">${esc(unit)}</span></div>
        <div>${h.en ? `<div class="bn-hen">${esc(h.en)}</div>` : ""}${h.ko ? `<div class="bn-hko">${esc(h.ko)}</div>` : ""}</div></div>
      </div>`;
    if (h.en) { B.list.push({ en: h.en, ko: h.ko }); }
    const intro = note.intro || {};
    if (intro.q || intro.p) html += `<div class="bn-intro">${intro.q ? `<h3>▶ ${esc(intro.q)}</h3>` : ""}${intro.p ? `<p>${esc(intro.p).replace(/\n/g, "<br>")}</p>` : ""}</div>`;
    const rep = store.bookRepeat()[item.videoId] || {};
    SECS.forEach((sec) => {
      // 💡 중요 포인트: PRACTICE ① 앞, FURTHER USE 앞(아빠가 넣는 칸)
      const pt = POINTS[sec.id] && ((note.points || {})[sec.id] || {});
      if (pt && (pt.title || pt.text)) {
        html += `<div class="bn-point"><h3>💡 중요 포인트${pt.title ? " · " + esc(pt.title) : ""}</h3>${pt.text ? `<p>${esc(pt.text).replace(/\n/g, "<br>")}</p>` : ""}</div>`;
      }
      if (sec.talk) {
        const ds = dialoguesOf(note);
        ds.forEach((d, di) => {
          const no = ds.length > 1 ? ` ${di + 1}` : "";
          html += `<div class="bn-sec"><div class="bn-bar"><b>${sec.name}${no}</b><span>${sec.guide}</span></div>
            ${d.title ? `<div class="bn-dia-title">🎬 ${esc(d.title)}</div>` : ""}
            <div class="bn-list">${d.lines.map((s, i) => sentRow(s, i, keys, true)).join("")}</div></div>`;
        });
        return;
      }
      const list = (note.secs && note.secs[sec.id]) || [];
      if (!list.length) return;
      html += `<div class="bn-sec"><div class="bn-bar"><b>${sec.name}</b><span>${sec.guide}</span>${sec.repeat ? `<span class="bn-rep">10번 반복</span>` : ""}</div>
        <div class="bn-list">${list.map((s, i) => sentRow(s, i, keys, sec.talk)).join("")}</div>
        ${sec.repeat ? repeatBox(sec.id, Number(rep[sec.id]) || 0) : ""}</div>`;
    });
    const tips = tipsOf(note);
    tips.forEach((tip, i) => {
      const no = tips.length > 1 ? ` ${i + 1}` : "";
      html += `<div class="bn-tip"><h3>TIP${no}${tip.title ? " · " + esc(tip.title) : ""}</h3>${tip.text ? `<p>${esc(tip.text).replace(/\n/g, "<br>")}</p>` : ""}</div>`;
    });
    return html;
  }

  function repeatBox(secId, c) {
    const dots = Array.from({ length: GOAL }, (_, i) => `<button type="button" class="bn-dot ${i < c ? "done" : ""}" data-rep="${secId}" data-n="${i + 1}" aria-label="${i + 1}번">${i + 1}</button>`).join("");
    return `<div class="bn-repeat">${dots}<span class="muted">${c >= GOAL ? "🎉 10번 완주!" : `${c} / ${GOAL}`}</span><button type="button" class="btn small ghost" data-reset="${secId}">↺ 다시 세기</button></div>`;
  }

  function bindView(root) {
    // 머리의 대표 문장은 목록 0번(카드가 아니라 머리 글자를 누르면 읽음)
    const head = root.querySelector(".bn-hen");
    if (head && B.list[0] && !B.list[0].el) { B.list[0].el = head; head.classList.add("bn-click"); head.onclick = () => { stop(); speak(0, false); }; }
    root.querySelectorAll(".bn-sent").forEach((el) => {
      const i = Number(el.dataset.i);
      B.list[i].el = el;
      const btn = el.querySelector(".bn-say");
      if (btn) btn.onclick = () => { stop(); speak(i, false); };
    });
  }

  // ── 반복 세기: 동그라미를 누르면 그 번호까지 채워요(같은 번호를 다시 누르면 하나 줄어요) ──
  function setRepeat(secId, n) {
    const all = store.bookRepeat();
    const vid = B.item.videoId;
    const cur = Object.assign({}, all[vid]);
    const c = Number(cur[secId]) || 0;
    cur[secId] = n === c ? n - 1 : n;
    cur.updatedAt = new Date().toISOString();
    all[vid] = cur;
    store.saveBookRepeat(all);
    if (cur[secId] === GOAL && c < GOAL) toast("🎉 10번 반복 완주! 꾸준함이 실력이 돼요.");
    redrawRepeat(secId, cur[secId]);
    pushRepeat();
  }
  function redrawRepeat(secId, c) {
    const box = document.querySelector(`.bn-repeat [data-reset="${secId}"]`);
    if (box) box.parentElement.outerHTML = repeatBox(secId, c);
  }

  // ── ✎ 내용 넣기 ──
  function editForm(item, note) {
    const n = note || {};
    const h = n.head || {}, intro = n.intro || {}, pts = n.points || {};
    const tips = tipsOf(n);
    const ta = (id, val, ph, rows = 6) => `<textarea id="${id}" rows="${rows}" placeholder="${esc(ph)}">${esc(val || "")}</textarea>`;
    const inp = (id, val, ph) => `<input id="${id}" type="text" value="${esc(val || "")}" placeholder="${esc(ph)}">`;
    let html = `<form class="bn-edit" id="bnForm">
      <p class="muted">책을 보며 칸마다 넣어 주세요. 예문 칸은 <b>영어 줄 다음 줄에 한글 뜻</b>을 쓰면 짝이 지어져요(「영어 | 한글」 한 줄도 돼요). 대화는 줄 앞에 <b>A:</b> / <b>B:</b>를 붙여요. 비워 둔 칸은 화면에 나오지 않아요.</p>
      <fieldset><legend>머리</legend>
        <label>주제 한 줄 ${inp("bnTopic", h.topic, "쪽 맨 위 띠의 한 줄")}</label>
        <label>별 난이도 <select id="bnStars">${[1, 2, 3].map((s) => `<option value="${s}" ${Number(h.stars || 1) === s ? "selected" : ""}>${"★".repeat(s)}${"☆".repeat(3 - s)}</option>`).join("")}</select></label>
        <label>대표 영어 문장 ${inp("bnHeadEn", h.en, "UNIT 옆 큰 영어 문장")}</label>
        <label>대표 문장 뜻 ${inp("bnHeadKo", h.ko, "그 아래 한글 뜻")}</label>
      </fieldset>
      <fieldset><legend>도입 상자</legend>
        <label>질문 제목 ${inp("bnIntroQ", intro.q, "▶ 표시 옆 질문")}</label>
        <label>설명 ${ta("bnIntroP", intro.p, "도입 설명 문단", 4)}</label>
      </fieldset>`;
    SECS.forEach((sec) => {
      if (POINTS[sec.id]) {
        const P = POINTS[sec.id], pt = pts[sec.id] || {};
        html += `<fieldset class="bn-point-edit"><legend>${P.name} <span class="muted">· ${P.where}</span></legend>
          <label>소제목 ${inp("bnPt_" + sec.id + "_t", pt.title, P.hint)}</label>
          <label>내용 ${ta("bnPt_" + sec.id + "_p", pt.text, "이 단원에서 꼭 짚을 점", 3)}</label>
        </fieldset>`;
      }
      if (sec.talk) {
        const ds = dialoguesOf(n);
        html += `<fieldset><legend>${sec.name} <span class="muted">· ${sec.guide} · 여러 개 넣을 수 있어요</span></legend>
          <p class="muted">줄 앞에 <b>A:</b>(남자 목소리) / <b>B:</b>(여자 목소리)를 붙이고, 다음 줄에 한글 뜻을 써요. 직접 지은 대화도 좋아요.</p>
          <div id="bnDialogs">${(ds.length ? ds : [{}]).map((d) => diaRow(d)).join("")}</div>
          <div class="row"><button type="button" class="btn small" data-act="addDia">➕ DIALOGUE 더하기</button></div>
        </fieldset>`;
        return;
      }
      const list = (n.secs && n.secs[sec.id]) || [];
      html += `<fieldset><legend>${sec.name} <span class="muted">· ${sec.guide}</span></legend>
        ${ta("bnSec_" + sec.id, toLines(list), sec.talk ? "A: (영어)\n(한글 뜻)\nB: (영어)\n(한글 뜻)" : "(영어 문장)\n(한글 뜻)\n(영어 문장)\n(한글 뜻)", sec.talk ? 8 : 6)}
        <span class="muted" data-count="${sec.id}">${list.length ? list.length + "문장" : ""}</span>
      </fieldset>`;
    });
    html += `<fieldset><legend>TIP <span class="muted">· 여러 개 넣을 수 있어요</span></legend>
        <div id="bnTips">${(tips.length ? tips : [{}]).map((t) => tipRow(t)).join("")}</div>
        <div class="row"><button type="button" class="btn small" data-act="addTip">➕ TIP 더하기</button></div>
      </fieldset>
      <div class="row"><button type="submit" class="btn primary big">💾 저장</button><button type="button" class="btn ghost" data-act="edit">취소</button></div>
    </form>`;
    return html;
  }
  function diaRow(d) {
    const lines = d.lines || [];
    return `<div class="bn-diarow">
      <label>상황(선택) <input type="text" class="bn-dia-t" value="${esc(d.title || "")}" placeholder="예: 팀 이름 정하기"></label>
      <textarea class="bn-dia-p" rows="8" placeholder="A: (영어)&#10;(한글 뜻)&#10;B: (영어)&#10;(한글 뜻)">${esc(toLines(lines))}</textarea>
      <div class="row"><span class="muted bn-dia-count">${lines.length ? lines.length + "줄" : ""}</span><button type="button" class="btn small ghost" data-act="delDia">🗑 이 DIALOGUE 빼기</button></div>
    </div>`;
  }
  function tipRow(t) {
    return `<div class="bn-tiprow">
      <label>TIP 제목 <input type="text" class="bn-tip-t" value="${esc(t.title || "")}" placeholder="TIP 옆 제목"></label>
      <label>내용 <textarea class="bn-tip-p" rows="3" placeholder="TIP 상자 내용">${esc(t.text || "")}</textarea></label>
      <button type="button" class="btn small ghost" data-act="delTip">🗑 이 TIP 빼기</button>
    </div>`;
  }
  function readForm() {
    const v = (id) => (($("#" + id) || {}).value || "").trim();
    const secs = {};
    SECS.forEach((sec) => { if (sec.talk) return; const list = parseLines(v("bnSec_" + sec.id)); if (list.length) secs[sec.id] = list; });
    const dialogues = [...document.querySelectorAll("#bnDialogs .bn-diarow")].map((row) => ({
      title: row.querySelector(".bn-dia-t").value.trim(),
      lines: parseLines(row.querySelector(".bn-dia-p").value)
    })).filter((d) => d.lines.length);
    const points = {};
    Object.keys(POINTS).forEach((id) => {
      const title = v(`bnPt_${id}_t`), text = v(`bnPt_${id}_p`);
      if (title || text) points[id] = { title, text };
    });
    const tips = [...document.querySelectorAll("#bnTips .bn-tiprow")].map((row) => ({
      title: row.querySelector(".bn-tip-t").value.trim(),
      text: row.querySelector(".bn-tip-p").value.trim()
    })).filter((t) => t.title || t.text);
    const keys = B.note && B.note.keys; // 강조 표현 목록은 그대로 이어 받음
    const note = {
      vid: B.item.videoId,
      head: { topic: v("bnTopic"), stars: Number(v("bnStars")) || 1, en: v("bnHeadEn"), ko: v("bnHeadKo") },
      intro: { q: v("bnIntroQ"), p: v("bnIntroP") },
      secs, dialogues, points, tips,
      updatedAt: new Date().toISOString()
    };
    if (keys) note.keys = keys;
    return note;
  }
  function save() {
    const note = readForm();
    store.saveBookNote(note);
    B.note = note; B.editing = false;
    const c = store.cloud();
    store.saveCloud({ dirtyNotes: [...new Set((c.dirtyNotes || []).concat(note.vid))] });
    render();
    toast("교재 노트를 저장했어요.");
    push();
  }

  // ── 곡 창고(관리자 열쇠): 올리기·받기 ──
  const cloudOn = () => TT.cloud && TT.cloud.enabled() && TT.cloud.isAdmin();
  function syncText(msg) {
    const el = $("#bnSync");
    if (!el) return;
    if (msg != null) { el.textContent = msg; return; }
    if (!cloudOn()) { el.textContent = "이 기기에만 저장"; return; }
    const c = store.cloud();
    el.textContent = (c.dirtyNotes || []).length || c.dirtyRepeat ? "☁ 올릴 것 있음" : "☁ 곡 창고와 맞춤";
  }
  async function push() {
    if (!cloudOn()) { syncText(); return; }
    try {
      for (const vid of (store.cloud().dirtyNotes || []).slice()) {
        const note = store.bookNote(vid);
        if (note) await TT.cloud.call("saveBookNote", { note });
        store.saveCloud({ dirtyNotes: (store.cloud().dirtyNotes || []).filter((x) => x !== vid) });
      }
      if (store.cloud().dirtyRepeat) {
        await TT.cloud.call("saveBookRepeat", { repeat: store.bookRepeat() });
        store.saveCloud({ dirtyRepeat: false });
      }
      syncText();
    } catch (e) {
      syncText(/모르는 요청/.test(e.message) ? "☁ 곡 창고 스크립트를 새로 배포해 주세요" : "☁ 나중에 다시 올려요");
    }
  }
  let repeatTimer = null;
  function pushRepeat() {
    store.saveCloud({ dirtyRepeat: true });
    clearTimeout(repeatTimer);
    repeatTimer = setTimeout(push, 1500);
    syncText();
  }
  async function pull() {
    if (!cloudOn()) { syncText(); return; }
    syncText("☁ 받는 중…");
    try {
      await push();
      const data = await TT.cloud.call("bookPull");
      const local = store.bookNotes();
      const dirty = new Set(store.cloud().dirtyNotes || []);
      (data.notes || []).forEach((n) => {
        if (!n || !n.vid || dirty.has(n.vid)) return;
        if (!local[n.vid] || String(n.updatedAt || "") > String(local[n.vid].updatedAt || "")) local[n.vid] = n;
      });
      store.replaceBookNotes(local);
      const rep = store.bookRepeat();
      Object.entries(data.repeat || {}).forEach(([vid, r]) => {
        if (!store.cloud().dirtyRepeat && (!rep[vid] || String(r.updatedAt || "") > String(rep[vid].updatedAt || ""))) rep[vid] = r;
      });
      store.saveBookRepeat(rep);
      if (B && !B.editing) { B.note = noteOf(B.item.videoId); render(); }
      syncText();
    } catch (e) {
      syncText(/모르는 요청/.test(e.message) ? "☁ 곡 창고 스크립트를 새로 배포해 주세요" : "☁ 받지 못했어요(이 기기 내용으로 보여요)");
    }
  }

  // 단원 시작 화면 단추에 쓰는 짧은 반복 표시(예: ①3 ②10)
  function repeatLabel(vid) {
    const r = store.bookRepeat()[vid];
    if (!r) return "";
    const p = [];
    if (r.p1) p.push(`①${r.p1}`);
    if (r.p2) p.push(`②${r.p2}`);
    return p.join(" ");
  }

  function init() {
    const root = $("#bnRoot");
    if (!root) return;
    root.addEventListener("click", async (e) => {
      const t = e.target.closest("button");
      if (!t || !B) return;
      const act = t.dataset.act;
      if (act === "back") back();
      else if (act === "edit") { B.editing = !B.editing; render(); }
      else if (act === "all") { stop(); B.playing = true; speak(0, true); }
      else if (act === "stop") stop("멈췄어요");
      else if (act === "addDia") {
        const box = $("#bnDialogs");
        if (box) { box.insertAdjacentHTML("beforeend", diaRow({})); const last = box.lastElementChild.querySelector(".bn-dia-p"); if (last) last.focus(); }
      }
      else if (act === "delDia") {
        const row = t.closest(".bn-diarow"), box = $("#bnDialogs");
        if (row && box) { row.remove(); if (!box.children.length) box.insertAdjacentHTML("beforeend", diaRow({})); }
      }
      else if (act === "addTip") {
        const box = $("#bnTips");
        if (box) { box.insertAdjacentHTML("beforeend", tipRow({})); const last = box.lastElementChild.querySelector(".bn-tip-t"); if (last) last.focus(); }
      }
      else if (act === "delTip") {
        const row = t.closest(".bn-tiprow"), box = $("#bnTips");
        if (row && box) { row.remove(); if (!box.children.length) box.insertAdjacentHTML("beforeend", tipRow({})); }
      }
      else if (t.dataset.rep) setRepeat(t.dataset.rep, Number(t.dataset.n));
      else if (t.dataset.reset) {
        const sec = SECS.find((s) => s.id === t.dataset.reset);
        if (await confirmBox("반복 횟수 다시 세기", `${sec ? sec.name : ""}의 반복 횟수를 0으로 되돌릴까요?`, "0으로 되돌리기", true)) {
          const all = store.bookRepeat();
          const cur = Object.assign({}, all[B.item.videoId], { [t.dataset.reset]: 0, updatedAt: new Date().toISOString() });
          all[B.item.videoId] = cur;
          store.saveBookRepeat(all);
          redrawRepeat(t.dataset.reset, 0);
          pushRepeat();
        }
      }
    });
    root.addEventListener("submit", (e) => { if (e.target.id === "bnForm") { e.preventDefault(); save(); } });
    root.addEventListener("input", (e) => {
      if (e.target.classList && e.target.classList.contains("bn-dia-p")) {
        const row = e.target.closest(".bn-diarow"), n = parseLines(e.target.value).length;
        const el = row && row.querySelector(".bn-dia-count");
        if (el) el.textContent = n ? `${n}줄로 읽혀요` : "";
        return;
      }
      const m = e.target.id && e.target.id.match(/^bnSec_(\w+)$/);
      if (m) { const el = root.querySelector(`[data-count="${m[1]}"]`); const n = parseLines(e.target.value).length; if (el) el.textContent = n ? `${n}문장으로 읽혀요` : ""; }
    });
    window.addEventListener("online", () => { if (store.cloud().dirtyNotes && store.cloud().dirtyNotes.length) push(); });
  }

  TT.booknote = { init, open, close, back, parseLines, repeatLabel, pull };
})();
