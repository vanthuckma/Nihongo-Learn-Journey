'use strict';
/* Kanji theo cấp độ N5–N1 và Luyện thi JLPT (trọng tâm N3–N2). */
const JLPT_LV = ['N5', 'N4', 'N3', 'N2', 'N1'];

Views.kanji = {
  title: args => args[1] ? 'Kanji ' + args[1] : 'Kanji',
  back: args => args[1] ? 'kanji/' + args[0] : 'learn',
  q: '', limit: 240,
  render(main, args = []) {
    const lv = JLPT_LV.includes(args[0]) ? args[0] : (this.lv || 'N5'); this.lv = lv;
    if (args[1]) return this.detail(main, lv, args[1]);
    const { esc, icon } = UI;
    const list = l => DB.words.filter(w => w.cat === 'Kanji ' + l);
    const learned = ks => ks.filter(k => Store.card(k.id)).length;
    const ks = list(lv), c = DB.cat('Kanji ' + lv);
    main.innerHTML = `
      <div class="tabs scroll">${JLPT_LV.map(l => { const a = list(l); return `<a href="#/kanji/${l}" class="${l === lv ? 'on' : ''}">${l}<small>${learned(a)}/${UI.fmt(a.length)}</small></a>`; }).join('')}</div>
      <div class="lv-head card" style="--c:${c.color}"><span class="lv-ic" lang="ja">${esc(c.icon)}</span><div><b>${ks.length} chữ Kanji ${lv}</b><small>Chạm vào chữ để xem âm Hán Việt, cách đọc, ví dụ</small></div><a class="btn sm" href="#/study/cat:${encodeURIComponent('Kanji ' + lv)}">${icon('cards')} Học thẻ</a></div>
      <div class="searchbar">${icon('search')}<input id="kq" type="search" placeholder="Tìm chữ, âm Hán Việt (vd: học) hoặc nghĩa…" value="${esc(this.q)}"></div>
      <div id="kgrid" class="kgrid"></div>`;
    const grid = main.querySelector('#kgrid');
    const norm = s => String(s || '').toLowerCase().normalize('NFC');
    const draw = () => {
      const q = norm(this.q.trim());
      const hit = UI.matcher(q), fq = UI.fold(q);
      const rows = q ? DB.words.filter(w => w.kanji && (w.jp === q || UI.fold(w.hv).split(/\s+/).includes(fq) || hit(w.vi, w.on || '', w.kun || ''))) : ks;
      grid.innerHTML = rows.slice(0, this.limit).map(k => `<a class="ktile ${Store.card(k.id) ? (Store.mastered(k.id) ? 'm' : 'l') : ''}" href="#/kanji/${k.cat.slice(6)}/${encodeURIComponent(k.jp)}" title="${esc(k.vi)}"><b lang="ja">${esc(k.jp)}</b><small>${esc(k.hv || k.mean || '')}</small>${q ? `<i>${esc(k.cat.slice(6))}</i>` : ''}</a>`).join('')
        + (rows.length > this.limit ? `<button class="btn ghost wide" id="moreK">Xem thêm (${rows.length - this.limit})</button>` : '') || '<p class="empty-txt">Không tìm thấy.</p>';
      grid.querySelector('#moreK')?.addEventListener('click', () => { this.limit += 480; draw(); });
    };
    let t; main.querySelector('#kq').oninput = e => { clearTimeout(t); t = setTimeout(() => { this.q = e.target.value; draw(); }, 150); };
    draw();
  },
  examples(k) {
    if (k.exs?.length) return k.exs.map(([jp, kana, vi]) => ({ jp, kana, vi }));
    return DB.words.filter(w => !w.kanji && w.jp.length > 1 && w.jp.includes(k.jp) && DB.cat(w.cat).group !== 'kana').slice(0, 3).map(w => ({ jp: w.jp, kana: w.kana, vi: w.vi }));
  },
  detail(main, lv, ch) {
    const { esc, icon, sayBtn, ruby } = UI;
    const k0 = DB.words.find(w => w.kanji && w.jp === ch && w.cat === 'Kanji ' + lv) || DB.words.find(w => w.kanji && w.jp === ch);
    if (k0) lv = k0.cat.slice(6);
    const ks = DB.words.filter(w => w.cat === 'Kanji ' + lv), i = ks.indexOf(k0), k = k0;
    if (!k) { main.innerHTML = '<p class="empty-txt">Không tìm thấy chữ này.</p>'; return; }
    const ex = this.examples(k), inSrs = !!Store.card(k.id);
    const nav = (j, lbl) => ks[j] ? `<a class="btn ghost sm" href="#/kanji/${lv}/${encodeURIComponent(ks[j].jp)}">${lbl}</a>` : '<span></span>';
    main.innerHTML = `<section class="card kdetail">
        <div class="kbig" lang="ja">${esc(k.jp)}</div>
        <p class="khv">${esc(k.hv || '')}</p><p class="kmean">${esc(k.mean || k.vi)}</p>
        <div class="kread">${k.on ? `<p><span class="tag">Âm On</span> <span lang="ja">${esc(k.on)}</span></p>` : ''}${k.kun ? `<p><span class="tag">Âm Kun</span> <span lang="ja">${esc(k.kun)}</span></p>` : ''}${!k.on && !k.kun && k.kana ? `<p lang="ja">${esc(k.kana)}</p>` : ''}</div>
        <div class="row center">${sayBtn((k.kana || k.jp).replace(/・/g, '、'), 'Nghe cách đọc', 'btn ghost sm')}<button class="btn sm ${inSrs ? 'ghost' : ''}" id="addK" ${inSrs ? 'disabled' : ''}>${inSrs ? '✓ Đã có trong thẻ học' : '+ Thêm vào thẻ học'}</button></div>
      </section>
      ${ex.length ? `<h3 class="section-title">${icon('book')} Từ ví dụ</h3><div class="card"><ul class="mini-list">${ex.map(e => `<li><span lang="ja">${ruby(e.jp, e.kana)}</span><span>${esc(e.vi)}</span>${sayBtn(e.jp, '', 'icon-btn sm')}</li>`).join('')}</ul></div>` : ''}
      <div class="row-between knav">${nav(i - 1, '← ' + (ks[i - 1]?.jp || ''))}<span class="muted small">${i + 1}/${ks.length} · Kanji ${lv}</span>${nav(i + 1, (ks[i + 1]?.jp || '') + ' →')}</div>`;
    main.querySelector('#addK')?.addEventListener('click', e => { Store.s.srs[k.id] = { iv: 0, ef: 2.5, reps: 0, lapses: 0, due: Date.now() }; Store.save(); e.currentTarget.disabled = true; e.currentTarget.textContent = '✓ Đã có trong thẻ học'; UI.toast('Đã thêm vào thẻ cần ôn'); });
  },
};

/* ---------------- Luyện thi JLPT ---------------- */
Views.exam = {
  title: 'Luyện thi',
  back: 'learn',
  lv: null,
  SECTIONS: [
    { id: 'reading', jp: '漢字読み', vi: 'Cách đọc Kanji', type: 'reading', n: 8 },
    { id: 'write', jp: '表記', vi: 'Viết bằng Kanji', type: 'write', n: 6 },
    { id: 'meaning', jp: '語彙', vi: 'Nghĩa từ vựng', type: 'meaning', n: 8 },
    { id: 'gcloze', jp: '文法', vi: 'Ngữ pháp điền chỗ trống', type: 'gcloze', n: 10 },
    { id: 'listen', jp: '聴解', vi: 'Nghe hiểu từ', type: 'listen', n: 6 },
  ],
  render(main) {
    const { esc, icon } = UI;
    this.lv ||= Store.settings.examLv || 'N2';
    const hist = Store.s.exam || {};
    const lvInfo = { N5: 'Nhập môn', N4: 'Sơ cấp', N3: 'Trung cấp · trọng tâm', N2: 'Trung cao · trọng tâm', N1: 'Cao cấp' };
    const best = l => hist[l]?.best;
    main.innerHTML = `
      <section class="card exam-hero"><p class="eyebrow">日本語能力試験 · JLPT</p><h2>Chọn cấp độ luyện thi</h2>
        <div class="exam-lv">${JLPT_LV.map(l => `<button class="exam-lv-btn ${l === this.lv ? 'on' : ''} ${['N3', 'N2'].includes(l) ? 'focus' : ''}" data-lv="${l}"><b>${l}</b><small>${lvInfo[l]}</small>${best(l) != null ? `<i>Cao nhất ${best(l)}%</i>` : ''}</button>`).join('')}</div>
      </section>
      <section class="card"><h3>📝 Thi thử ${this.lv} <small class="muted">(${this.SECTIONS.reduce((a, s) => a + s.n, 0)} câu · 20 phút)</small></h3>
        <p class="small muted">Bài kiểm tra nội bộ (không phải đề thi JLPT chuẩn): ${this.SECTIONS.map(s => `<span lang="ja">${s.jp}</span>`).join(' · ')}. Không quy đổi điểm này thành điểm JLPT hoặc xác suất đỗ.</p>
        <button class="btn lg wide" id="mock">${icon('play')} Bắt đầu thi thử ${this.lv}</button>
        ${hist[this.lv]?.last ? `<p class="small muted center">Lần gần nhất: ${hist[this.lv].last}% · đã thi ${hist[this.lv].n} lần</p>` : ''}
      </section>
      <h3 class="section-title">${icon('target')} Luyện từng phần ${this.lv}</h3>
      <div class="exam-secs">${this.SECTIONS.map(s => `<button class="exam-sec card" data-sec="${s.id}"><b lang="ja">${s.jp}</b><small>${s.vi}</small><span class="muted small">10 câu</span></button>`).join('')}</div>
      <div class="card exam-links"><a href="#/grammar/${this.lv}">${icon('grammar')} Ngữ pháp ${this.lv}</a><a href="#/words/${this.lv}">${icon('book')} Từ vựng ${this.lv}</a><a href="#/kanji/${this.lv}">漢 Kanji ${this.lv}</a></div>`;
    main.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { this.lv = b.dataset.lv; Store.settings.examLv = this.lv; Store.save(); this.render(main); });
    main.querySelector('#mock').onclick = () => this.start(main, this.SECTIONS, true);
    main.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => this.start(main, [{ ...this.SECTIONS.find(s => s.id === b.dataset.sec), n: 10 }], false));
  },
  build(secs) {
    const Q = Views.quiz, saved = { ...Q.cfg }, out = [];
    for (const s of secs) {
      Q.cfg = { type: s.type, src: this.lv, n: s.n, silent: true };
      for (const q of Q.questions()) out.push({ ...q, sec: s, type: s.type });
    }
    Q.cfg = saved;
    return out;
  },
  start(main, secs, mock) {
    const qs = this.build(secs);
    if (!qs.length) { UI.toast('Chưa đủ dữ liệu cho phần này'); return; }
    Views.quiz.run(main, { qs, timeLimit: mock ? 20 * 60 : 0, onDone: (ok, total, list) => this.finish(main, ok, total, list, mock) });
  },
  finish(main, ok, total, list, mock) {
    const { esc } = UI;
    const pct = Math.round(ok / total * 100);
    const h = (Store.s.exam ||= {}), e = (h[this.lv] ||= { n: 0, best: 0, last: 0 });
    if (mock) { e.n++; e.last = pct; e.best = Math.max(e.best, pct); Store.save(); }
    const by = {}; for (const r of list) { const k = r.q.sec.jp; (by[k] ||= { ok: 0, n: 0, vi: r.q.sec.vi }); by[k].n++; if (r.right) by[k].ok++; }
    if (pct >= 80) UI.confetti();
    main.innerHTML = `<section class="card finish"><div class="big-emoji">${pct >= 80 ? '🏆' : pct >= 60 ? '🌸' : '💪'}</div>
      <h2>${this.lv}: ${ok}/${total} câu · ${pct}%</h2>
      <p>${pct >= 80 ? 'Đạt mục tiêu luyện tập nội bộ 80%. Tiếp tục giữ phong độ nhé!' : 'Ôn lại phần yếu bên dưới rồi thử lại. Điểm nội bộ không phải điểm JLPT.'}</p>
      <div class="exam-break">${Object.entries(by).map(([jp, b]) => { const p = Math.round(b.ok / b.n * 100); return `<div class="eb-row"><span><b lang="ja">${esc(jp)}</b> <small class="muted">${esc(b.vi)}</small></span><i><u style="width:${p}%" class="${p >= 60 ? 'ok' : 'low'}"></u></i><span>${b.ok}/${b.n}</span></div>`; }).join('')}</div>
      <div class="row center"><button class="btn" id="again">Làm đề khác</button><button class="btn ghost" id="back">Chọn phần khác</button></div></section>
      ${list.some(r => !r.right) ? `<h3 class="section-title">Xem lại câu sai</h3><div class="card review-list">${list.filter(r => !r.right).map(r => `<div class="rv"><small class="muted" lang="ja">${esc(r.q.sec.jp)}</small><div>${r.q.prompt}</div><p>✅ <b lang="ja">${esc(r.q.answer)}</b>${r.pick != null ? ` · Bạn chọn: <s lang="ja">${esc(r.pick)}</s>` : ' · (hết giờ)'}</p>${r.q.w ? `<p class="small muted">${esc(r.q.w.jp)}（${esc(r.q.w.kana)}）— ${esc(r.q.w.vi)}</p>` : ''}</div>`).join('')}</div>` : ''}`;
    main.querySelector('#again').onclick = () => this.start(main, mock ? this.SECTIONS : [{ ...list[0].q.sec, n: 10 }], mock);
    main.querySelector('#back').onclick = () => this.render(main);
  },
};
