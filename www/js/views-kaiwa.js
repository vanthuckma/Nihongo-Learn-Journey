'use strict';
/* Hội thoại kaiwa (nghe, nhập vai, shadowing) và kho mẫu câu theo tình huống. */
/* Mỗi bài hội thoại có hình minh họa riêng (biểu tượng chính + phụ trên nền màu theo chủ đề). */
const DLG_ART = {
  d0: ['🐞', '💻'], d1: ['🏭', '👷'], d2: ['🧰', '📋'], d3: ['📅', '🏥'], d4: ['🗓️', '🤝'], d5: ['📐', '📄'], d6: ['📡', '🔍'], d7: ['🎫', '🚄'],
  d8: ['🎛️', '⚡'], d9: ['🧪', '💻'], d10: ['☕', '🕑'], d11: ['🗺️', '🚶'], d12: ['📏', '⚙️'],
  'k6-first-day': ['🙇', '🏢'], 'k6-chorei': ['🦺', '📣'], 'k6-crane': ['🏗️', '⚠️'], 'k6-machine-stop': ['🛑', '⚙️'], 'k6-sensor': ['📟', '🔦'],
  'k6-progress': ['📊', '👔'], 'k6-spec': ['📝', '💬'], 'k6-review': ['👀', '⌨️'], 'k6-phone': ['☎️', '📝'], 'k6-late': ['⏰', '🚃'],
  'k6-leave': ['🏖️', '📨'], 'k6-teach': ['👨‍🏫', '🔧'], 'k6-apology': ['🙏', '📦'], 'k6-nomikai': ['🍻', '🏮'], 'k6-clinic': ['🩺', '💊'],
  'k6-apartment': ['🏠', '🔑'], 'k6-cityhall': ['🏛️', '📄'], 'k6-delivery': ['🚚', '📦'],
  'k61-delay': ['⏳', '📈'], 'k61-ask-again': ['❓', '👂'], 'k61-meeting': ['🙋', '📊'], 'k61-overtime': ['🌙', '💼'], 'k61-visitor': ['🤝', '🍵'],
  'k61-plc-change': ['🖥️', '🔌'], 'k61-alarm': ['🚨', '📞'], 'k61-ky': ['⛑️', '☀️'], 'k61-hiyari': ['😰', '⚠️'], 'k61-defect': ['🔎', '🏷️'],
  'k61-standup': ['🧑‍💻', '⏱️'], 'k61-incident': ['🔥', '🖧'], 'k61-lunch': ['🍱', '😊'], 'k61-supermarket': ['🛒', '🥬'], 'k61-train': ['🚉', '🗺️'],
  'k61-izakaya': ['🍢', '🍶'], 'k61-neighbor': ['👋', '♻️'], 'k61-bank': ['🏦', '💴'], 'k61-salon': ['💇', '✂️'], 'k61-phone-contract': ['📱', '✍️'],
};
const CAT_PHOTO = { 'IT & tự động hóa': 'dlg-it', 'Điện & PLC': 'dlg-electric', 'Công trường & xây dựng': 'dlg-electric', 'Cơ khí & nhà máy': 'dlg-mech', 'Văn phòng & khách hàng': 'dlg-office', 'Đời sống': 'dlg-daily' };
/** Ảnh riêng từng bài: images/kaiwa/<id>.webp (hoặc d.image); thiếu ảnh thì dùng ảnh theo chủ đề. */
const DLG_PHOTO = new Set(['d0', 'd1', 'd10', 'd11', 'd12', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'k6-apartment', 'k6-apology', 'k6-chorei', 'k6-cityhall', 'k6-clinic', 'k6-crane', 'k6-delivery', 'k6-first-day', 'k6-late', 'k6-leave', 'k6-machine-stop', 'k6-nomikai', 'k6-phone', 'k6-progress', 'k6-review', 'k6-sensor', 'k6-spec', 'k6-teach', 'k61-alarm', 'k61-ask-again', 'k61-bank', 'k61-defect', 'k61-delay', 'k61-hiyari', 'k61-incident', 'k61-izakaya', 'k61-ky', 'k61-lunch', 'k61-meeting', 'k61-neighbor', 'k61-overtime', 'k61-phone-contract', 'k61-plc-change', 'k61-salon', 'k61-standup', 'k61-supermarket', 'k61-train', 'k61-visitor', 'k7-bug', 'k7-nursery', 'k7-spec', 'k8-hospital', 'k8-redelivery', 'k8-design', 'k8-thread', 'k8-git', 'k8-api', 'k8-test', 'k8-release', 'k9-it-timeout', 'k9-it-handover', 'k9-daily-pharmacy', 'k9-daily-repair', 'k10-claim', 'k10-negotiation', 'k10-interview', 'k10-board']);
const catImage = c => `images/${CAT_PHOTO[c] || 'dlg-daily'}.jpg`;
const dialogImage = d => d.image || (DLG_PHOTO.has(d.id) ? `images/kaiwa/${d.id}.webp` : catImage(d.cat));
function dialogArt(d, big) {
  return `<span class="dlg-art ${big ? 'big' : ''}" aria-hidden="true"><img src="${UI.esc(dialogImage(d))}" alt="" loading="lazy"></span>`;
}
/** Furigana cho hội thoại: gắn cách đọc cho các từ Hán tự có trong kho từ vựng của app. */
const KaiwaFuri = (() => {
  let re = null, map = null;
  const build = () => {
    map = new Map();
    const amb = new Set();
    for (const w of DB.words) {
      if (w.kanji || !w.kana || !/^[\u4e00-\u9faf々]{2,}$/.test(w.jp)) continue;
      const k = w.kana.replace(/[（(].*?[)）]/g, '').trim();
      if (/[・、,;/\s]/.test(k)) { amb.add(w.jp); continue; } // nhiều cách đọc: không tự chọn
      if (map.has(w.jp) && map.get(w.jp) !== k) amb.add(w.jp); else map.set(w.jp, k);
    }
    amb.forEach(j => map.delete(j));
    re = map.size ? new RegExp([...map.keys()].sort((a, b) => b.length - a.length).join('|'), 'g') : null;
  };
  return {
    html(t) { if (!re) build(); const e = UI.esc; if (!re) return e(t); let out = '', i = 0; t.replace(re, (m, at) => { out += e(t.slice(i, at)) + `<ruby>${e(m)}<rt>${e(map.get(m))}</rt></ruby>`; i = at + m.length; return m; }); return out + e(t.slice(i)); },
    words(text) { if (!re) build(); const f = new Set(); (text.match(re) || []).forEach(m => f.add(m)); return [...f]; },
  };
})();
const SAFETY = {
  'Công trường & xây dựng': 'Hội thoại chỉ để học tiếng Nhật, không thay thế quy trình an toàn và đào tạo tại công trường.',
  'Điện & PLC': 'Hội thoại chỉ để học tiếng Nhật. Thao tác sửa PLC, reset lỗi, đóng/cắt điện và các thông số trong bài là ví dụ minh họa, không phải tiêu chuẩn chung. Luôn làm theo quy trình an toàn (khóa nguồn, LOTO) và hướng dẫn của nơi làm việc.',
  'Cơ khí & nhà máy': 'Hội thoại chỉ để học tiếng Nhật. Thao tác vận hành, dừng/khởi động lại máy và các thông số trong bài là ví dụ minh họa, không phải tiêu chuẩn chung. Luôn làm theo quy trình an toàn và hướng dẫn của nơi làm việc.',
};

Views.kaiwa = {
  title: args => args[0] ? (DB.dialogs.find(d => d.id === args[0])?.title || 'Hội thoại') : 'Hội thoại',
  back: args => args[0] ? 'kaiwa' : null,
  filter: '',
  render(main, args) { args[0] ? this.detail(main, args[0]) : this.list(main); },

  list(main) {
    const { esc, icon } = UI;
    const cats = [...new Set(DB.dialogs.map(d => d.cat))];
    const f = this.filter, lf = this.lvF || '';
    const doneN = DB.dialogs.filter(d => Store.s.done[d.id]).length;
    main.innerHTML = `<p class="muted">${doneN}/${DB.dialogs.length} bài đã học · Nghe cả bài, nhập vai một nhân vật, hoặc shadowing từng câu.</p>
      <a class="card link-card" href="#/shadow">${icon('mic')}<span><b>Shadowing — luyện nói như người bản xứ</b><small>Nghe → nói đuổi theo → ghi âm so sánh → đo độ khớp, có mẹo phát âm từng câu</small></span>${icon('next')}</a>
      <div class="chip-scroll-wrap"><div class="chips scroll"><button class="chip-btn ${!f ? 'on' : ''}" data-f="">Tất cả</button>${cats.map(c => `<button class="chip-btn ${f === c ? 'on' : ''}" data-f="${esc(c)}">${esc(DB.cat(c).icon)} ${esc(DB.cat(c).short)}</button>`).join('')}</div><button class="chip-more" type="button" aria-label="Xem thêm chủ đề">›</button></div>
      <div class="chips wrap lv-chips"><button class="chip-btn ${!lf ? 'on' : ''}" data-lv="">Mọi cấp</button>${['N5', 'N4', 'N3', 'N2', 'N1'].map(L => `<button class="chip-btn ${lf === L ? 'on' : ''}" data-lv="${L}">${L}</button>`).join('')}</div>
      <div class="dlg-grid">${DB.dialogs.filter(d => (!f || d.cat === f) && (!lf || (d.level || '').includes(lf))).map(d => `<a class="dlg-card ${Store.s.done[d.id] ? 'done' : ''}" href="#/kaiwa/${d.id}" style="--c:${DB.cat(d.cat).color}">
        ${dialogArt(d)}
        <div class="dlg-txt"><span class="dlg-meta">${esc(DB.cat(d.cat).short)} · ${esc(d.level)} · ${d.lines.length} câu</span><b>${esc(d.title)}</b>${d.jp ? `<small lang="ja">${esc(d.jp)}</small>` : ''}</div>
        ${Store.s.done[d.id] ? `<span class="done-badge">${icon('check')}</span>` : ''}</a>`).join('')}</div>
      <a class="card link-card" href="#/phrases">${icon('phrase')}<span><b>Kho mẫu câu theo tình huống</b><small>Chào hỏi, 報連相, điện thoại, họp, an toàn 現場, bệnh viện…</small></span>${icon('next')}</a>`;
    main.querySelectorAll('.chips.scroll').forEach(el => { // mờ dần + mũi tên khi còn nút bị khuất bên phải
      const u = () => { const r = el.scrollLeft + el.clientWidth < el.scrollWidth - 4; el.classList.toggle('more-r', r); el.classList.toggle('more-l', el.scrollLeft > 4); el.parentElement.classList.toggle('more-r', r); };
      const mb = el.parentElement.querySelector('.chip-more'); if (mb) mb.onclick = () => el.scrollBy({ left: el.clientWidth * 0.7, behavior: 'smooth' });
      el.querySelector('.on')?.scrollIntoView({ block: 'nearest', inline: 'center' }); u(); el.addEventListener('scroll', u, { passive: true });
    });
    main.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { this.filter = b.dataset.f; this.list(main); });
    main.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { this.lvF = b.dataset.lv; this.list(main); });
  },

  detail(main, id) {
    const { esc, icon } = UI;
    const d = DB.dialogs.find(x => x.id === id);
    if (!d) { main.innerHTML = '<p>Không tìm thấy bài hội thoại.</p>'; return; }
    const st = { mode: 'listen', vi: true, rate: Store.settings.rate };
    const roleName = r => d.roles?.[r] || r;
    const allTxt = d.lines.map(l => l.jp).join('');
    const keyW = d.keys ? d.keys.map(([jp, kana, vi]) => ({ jp, kana, vi })) : KaiwaFuri.words(allTxt).map(jp => DB.words.find(w => w.jp === jp && !w.kanji)).filter(Boolean).slice(0, 12);
    st.furi = Store.settings.kaiwaFuri !== false;
    main.innerHTML = `
      <section class="dlg-head card" style="--c:${DB.cat(d.cat).color}">
        ${dialogArt(d, true)}
        <div><p class="eyebrow">${UI.chip(d.cat)} <span class="chip">${esc(d.level)}</span></p><h2>${esc(d.title)}</h2>${d.jp ? `<p lang="ja" class="muted">${esc(d.jp)}</p>` : ''}
        <p class="small">👤 A: ${esc(roleName('A'))} · 👤 B: ${esc(roleName('B'))} · ${d.lines.length} lượt thoại</p></div>
      </section>
      <section class="card dlg-ctx"><h3>Bối cảnh & ghi chú</h3>
        <p class="small">${d.ctx ? esc(d.ctx) : `${esc(roleName('A'))} và ${esc(roleName('B'))} — ${esc(d.title.toLowerCase())}${d.jp ? ` (<span lang="ja">${esc(d.jp)}</span>)` : ''}.`}</p>
        ${d.note ? `<p class="small">💡 ${esc(d.note)}</p>` : ''}
        ${SAFETY[d.cat] ? `<p class="small warn-note">⚠️ ${SAFETY[d.cat]}</p>` : ''}
        ${keyW.length ? `<details class="dlg-keys"><summary class="small"><b>Từ trọng tâm (${keyW.length})</b></summary><div class="key-list">${keyW.map(w => `<span class="key-w"><b lang="ja">${esc(w.jp)}</b><small lang="ja">${esc(w.kana)}</small><small>${esc(w.vi)}</small></span>`).join('')}</div></details>` : ''}
        ${d.pats ? `<details class="dlg-keys"><summary class="small"><b>Mẫu câu ứng dụng (${d.pats.length})</b></summary><ul class="pat-list">${d.pats.map(([j, v]) => `<li><b lang="ja">${esc(j)}</b> ${UI.sayBtn(j.replace(/〜/g, ''), '', 'icon-btn sm')}<small>${esc(v)}</small></li>`).join('')}</ul></details>` : ''}
      </section>
      <div class="dlg-tools">
        <div class="seg" id="modes">${[['listen', '🎧 Nghe'], ['A', '🎭 Vai A'], ['B', '🎭 Vai B'], ['shadow', '🔁 Shadowing']].map(([v, l]) => `<button data-mode="${v}" class="${v === 'listen' ? 'on' : ''}">${l}</button>`).join('')}</div>
        <div class="row tight"><label class="switch"><input type="checkbox" id="vi" checked> Dịch</label><label class="switch"><input type="checkbox" id="furi" ${st.furi ? 'checked' : ''}> Furigana</label>
        <select id="rate" aria-label="Tốc độ">${[0.6, 0.8, 0.95, 1.1].map(r => `<option value="${r}" ${Math.abs(r - st.rate) < .01 ? 'selected' : ''}>${r === 0.6 ? '🐢 0.6×' : r + '×'}</option>`).join('')}</select></div>
      </div>
      <p class="muted small" id="modeHelp"></p>
      <div class="row"><button class="btn" id="start">${icon('play')} Phát cả bài</button><button class="btn ghost" id="stop">${icon('stop')} Dừng</button></div>
      <div class="chat ${st.furi ? '' : 'no-furi'}" id="chat">${d.lines.map((l, i) => `<div class="bubble ${l.r === 'B' ? 'right' : 'left'}" data-i="${i}">
        <span class="who">${esc(roleName(l.r))}</span>
        <p class="jp" lang="ja">${KaiwaFuri.html(l.jp)}</p><p class="tr">${esc(l.vi)}</p>
        <div class="b-actions">${UI.sayBtn(l.jp, '', 'icon-btn sm', l.r === 'B' ? 'b' : 'a')}</div>
      </div>`).join('')}</div>
      <div id="turn"></div>
      <a class="card link-card" href="#/shadow/${encodeURIComponent(d.id)}">${icon('mic')}<span><b>Luyện shadowing từng câu</b><small>Lặp câu, nói chậm, ghi âm giọng bạn để so với giọng mẫu, đo độ khớp</small></span>${icon('next')}</a>
      <section class="card dlg-check"><h3>Kiểm tra hiểu bài</h3><div id="chk"></div>
        ${d.check ? `<details class="dlg-keys"><summary class="small"><b>Tự kiểm tra (${d.check.length} câu hỏi)</b></summary>${d.check.map(([q, a]) => `<p class="small"><b lang="ja">Q. ${esc(q)}</b><br><details class="ans"><summary>Xem đáp án</summary>${esc(a)}</details></p>`).join('')}</details>` : ''}
        ${d.vary ? `<details class="dlg-keys vary"><summary class="small"><b>Thử tình huống khác (nhập vai)</b></summary>${d.vary.map(([sit, jp, vi]) => `<div class="vary-item"><p class="small">🎭 ${esc(sit)}</p><p class="small muted">Tự nói trước bằng tiếng Nhật, rồi mới xem câu mẫu.</p><details class="ans"><summary>Xem câu trả lời mẫu</summary><p lang="ja">${esc(jp)} ${UI.sayBtn(jp, '', 'icon-btn sm')}</p><p class="small muted">${esc(vi)}</p></details></div>`).join('')}</details>` : ''}</section>
      <button class="btn wide ${Store.s.done[d.id] ? 'ghost' : ''}" id="finish">${Store.s.done[d.id] ? '✓ Đã học bài này' : 'Hoàn thành bài học (+10 XP)'}</button>`;

    const chat = main.querySelector('#chat'), bubbles = [...chat.children], turn = main.querySelector('#turn');
    const help = { listen: 'Nghe cả bài hoặc chạm 🔊 ở từng câu. Tắt “Dịch” để luyện nghe hiểu.', A: `Bạn đóng vai A (${roleName('A')}). Câu của bạn bị ẩn — hãy tự nói rồi so với mẫu.`, B: `Bạn đóng vai B (${roleName('B')}). Câu của bạn bị ẩn — hãy tự nói rồi so với mẫu.`, shadow: 'Máy đọc từng câu rồi dừng để bạn nói lặp lại theo đúng ngữ điệu.' };
    const setHelp = () => { main.querySelector('#modeHelp').textContent = help[st.mode]; main.querySelector('#start').innerHTML = `${icon('play')} ${st.mode === 'listen' ? 'Phát cả bài' : st.mode === 'shadow' ? 'Bắt đầu shadowing' : 'Bắt đầu nhập vai'}`; };
    setHelp();
    const highlight = i => bubbles.forEach((b, j) => { b.classList.toggle('now', i === j); if (i === j) b.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
    const reset = () => { Speech.stop(); turn.innerHTML = ''; bubbles.forEach(b => b.classList.remove('hidden', 'now', 'revealed', 'future')); };
    main.querySelector('#vi').onchange = e => { chat.classList.toggle('no-vi', !e.target.checked); };
    main.querySelector('#furi').onchange = e => { chat.classList.toggle('no-furi', !e.target.checked); Store.settings.kaiwaFuri = e.target.checked; Store.save(); };
    main.querySelector('#rate').onchange = e => { st.rate = +e.target.value; Store.settings.rate = st.rate; Store.save(); };
    main.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
      st.mode = b.dataset.mode; main.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x === b)); reset(); setHelp();
      if (st.mode === 'A' || st.mode === 'B') bubbles.forEach((el, i) => { if (d.lines[i].r === st.mode) el.classList.add('hidden'); });
    });
    main.querySelector('#stop').onclick = () => { Speech.stop(); highlight(-1); turn.innerHTML = ''; };
    main.querySelector('#start').onclick = async () => {
      reset();
      if (st.mode === 'listen') {
        await Speech.sequence(d.lines.map((l, i) => ({ text: l.jp, role: l.r === 'B' ? 'b' : 'a', el: bubbles[i] })), { onLine: highlight, gap: 450 });
      } else if (st.mode === 'shadow') {
        await Speech.sequence(d.lines.map((l, i) => ({ text: l.jp, role: l.r === 'B' ? 'b' : 'a', el: bubbles[i] })), { onLine: i => { highlight(i); turn.innerHTML = i >= 0 ? '<p class="turn-tip">🔁 Nghe rồi nói lặp lại…</p>' : ''; }, pauseFor: l => 1200 + [...l.text].length * 170 / st.rate });
        turn.innerHTML = '';
      } else roleplay(st.mode);
    };

    async function roleplay(me) {
      bubbles.forEach((el, i) => { if (d.lines[i].r === me) el.classList.add('hidden'); el.classList.add('future'); });
      let scores = [];
      for (let i = 0; i < d.lines.length; i++) {
        const l = d.lines[i], el = bubbles[i]; el.classList.remove('future'); highlight(i);
        if (l.r !== me) { const ok = await Speech.say(l.jp, { role: l.r === 'B' ? 'b' : 'a', el }); if (!ok) return; await new Promise(r => setTimeout(r, 250)); continue; }
        const r = await new Promise(resolve => {
          turn.innerHTML = `<div class="turn card"><p class="eyebrow">Đến lượt bạn (${esc(roleName(me))})</p><p class="vi">“${esc(l.vi)}”</p>
            <div class="row center">${Speech.canListen ? `<button class="btn mic" id="tMic">${icon('mic')} Nói</button>` : ''}<button class="btn ghost" id="tShow">${icon('eye')} Xem câu mẫu</button><button class="btn ghost" id="tStop">${icon('stop')}</button></div><div id="tRes"></div></div>`;
          turn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          const reveal = async (score) => {
            el.classList.remove('hidden'); el.classList.add('revealed');
            turn.querySelector('#tRes').innerHTML = `${score != null ? `<p class="score-inline ${score >= 85 ? 'great' : score >= 60 ? 'ok' : 'bad'}">${score}% khớp</p>` : ''}<button class="btn" id="tNext">Tiếp ${icon('next')}</button>`;
            turn.querySelector('#tNext').onclick = () => resolve(score ?? -1);
            await Speech.say(l.jp, { role: me === 'B' ? 'b' : 'a', el });
          };
          turn.querySelector('#tShow').onclick = () => reveal(null);
          turn.querySelector('#tStop').onclick = () => resolve('stop');
          const mic = turn.querySelector('#tMic');
          if (mic) mic.onclick = async () => {
            mic.classList.add('listening'); mic.disabled = true;
            try { const heard = await Speech.listen(); reveal(heard.length ? Speech.similarity(heard, [l.jp]) : 0); }
            catch (e) { UI.toast(Speech.errMsg(e), 5000); reveal(null); }
            finally { mic.classList.remove('listening'); mic.disabled = false; }
          };
        });
        if (r === 'stop') { turn.innerHTML = ''; highlight(-1); return; }
        if (r >= 0) scores.push(r);
      }
      highlight(-1);
      const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
      turn.innerHTML = `<div class="card finish"><div class="big-emoji">🎭</div><h3 lang="ja">${UI.cheer()}</h3><p>Bạn đã hoàn thành vai ${esc(roleName(me))}${avg != null ? ` · độ khớp trung bình <b>${avg}%</b>` : ''}.</p></div>`;
      complete();
    }
    function complete() {
      if (!Store.s.done[d.id]) { Store.markDone(d.id); Store.addXP(10); App.refreshStats(); UI.confetti(); UI.toast('+10 XP · ' + UI.cheer()); }
      const b = main.querySelector('#finish'); b.textContent = '✓ Đã học bài này'; b.classList.add('ghost');
    }
    (function check() {
      const box = main.querySelector('#chk'), pool = d.lines.filter(l => l.jp.length >= 10);
      if (pool.length < 3) { box.closest('section').remove(); return; }
      const qs = UI.sample(pool, Math.min(3, pool.length)); let qi = 0, ok = 0;
      const ask = () => {
        if (qi >= qs.length) { box.innerHTML = `<p><b>${ok}/${qs.length} câu đúng.</b> ${ok === qs.length ? 'Tuyệt vời! Bạn đã hiểu bài.' : 'Nghe lại bài rồi thử lại nhé!'}</p><button class="btn sm ghost" id="again">Làm lại</button>`; box.querySelector('#again').onclick = () => { qi = 0; ok = 0; ask(); }; return; }
        const q = qs[qi], who = qi === 1 && roleName('A') !== roleName('B');
        const opts = who ? ['A', 'B'] : UI.shuffle([q, ...UI.sample(d.lines.filter(l => l !== q && l.vi !== q.vi), 2)]);
        const isRight = o => who ? o === q.r : o === q;
        box.innerHTML = `<p class="small muted">Câu ${qi + 1}/${qs.length} · ${who ? 'Trong tình huống này, ai nói câu sau?' : 'Câu này nghĩa là gì?'}</p><p class="jp" lang="ja">${esc(q.jp)} ${UI.sayBtn(q.jp, '', 'icon-btn sm')}</p>
          ${who ? `<p class="small">“${esc(q.vi)}”</p>` : ''}
          <div class="opts">${opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(who ? roleName(o) : o.vi)}</button>`).join('')}</div>`;
        box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
          const right = isRight(opts[+b.dataset.o]); if (right) ok++;
          box.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (isRight(opts[+x.dataset.o])) x.classList.add('right'); });
          if (!right) b.classList.add('wrong');
          setTimeout(() => { qi++; ask(); }, right ? 700 : 1500);
        });
      };
      ask();
    })();
    main.querySelector('#finish').onclick = () => { if (Store.s.done[d.id]) { Store.markDone(d.id, false); App.render(); } else complete(); };
  },
};

Views.phrases = {
  title: args => args[0] ? (DB.phrases.find(p => p.id === args[0])?.name || 'Mẫu câu') : 'Mẫu câu kaiwa',
  back: args => args[0] ? 'phrases' : 'learn',
  render(main, args) {
    const { esc, icon, sayBtn } = UI;
    if (!args[0]) {
      main.innerHTML = `<p class="muted">Những câu người Nhật dùng nhiều nhất, xếp theo tình huống. Chạm để nghe, đánh dấu ⭐ để ôn bằng flashcard.</p>
        <div class="sit-grid">${DB.phrases.map(s => `<a class="sit" href="#/phrases/${s.id}"><span class="sit-ic">${esc(s.icon)}</span><b>${esc(s.name)}</b><small lang="ja">${esc(s.jp)} · ${s.items.length} câu</small></a>`).join('')}</div>`;
      return;
    }
    const s = DB.phrases.find(p => p.id === args[0]);
    if (!s) { main.innerHTML = '<p>Không tìm thấy.</p>'; return; }
    main.innerHTML = `<section class="card sit-head"><span class="sit-ic big">${esc(s.icon)}</span><div><h2>${esc(s.name)}</h2><p lang="ja" class="muted">${esc(s.jp)}</p>${s.desc ? `<p class="small">${esc(s.desc)}</p>` : ''}</div></section>
      <div class="row"><a class="btn" href="#/study/sit:${s.id}">${icon('cards')} Học bằng flashcard</a><button class="btn ghost" id="playAll">${icon('play')} Nghe tất cả</button><button class="btn ghost" id="stopAll">${icon('stop')}</button></div>
      <div class="phrase-list">${s.items.map((p, i) => `<div class="phrase" data-i="${i}">
        <div class="ph-main"><p class="jp" lang="ja">${esc(p.jp)}</p><p class="vi">${esc(p.vi)}</p>${p.note ? `<p class="note">💡 ${esc(p.note)}</p>` : ''}</div>
        <div class="ph-act">${sayBtn(p.jp, '', 'icon-btn')}<button class="icon-btn star ${Store.s.stars[p.id] ? 'on' : ''}" data-star="${p.id}" aria-label="Đánh dấu">${icon('star')}</button></div></div>`).join('')}</div>`;
    const els = [...main.querySelectorAll('.phrase')];
    main.querySelector('#playAll').onclick = () => Speech.sequence(s.items.map((p, i) => ({ text: p.jp, el: els[i] })), { gap: 900, onLine: i => { if (i >= 0) els[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); } });
    main.querySelector('#stopAll').onclick = () => Speech.stop();
    main.addEventListener('click', e => { const b = e.target.closest('[data-star]'); if (b) b.classList.toggle('on', Store.toggleStar(b.dataset.star)); });
  },
};
