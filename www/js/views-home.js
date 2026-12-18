'use strict';
const Views = {};
/* Trang "Hôm nay": mục tiêu ngày, nhiệm vụ, chuỗi ngày học, tiến độ. */
Views.home = {
  title: 'Home',
  render(main) {
    const { icon, esc, ring, ruby, sayBtn, fmt } = UI;
    const st = Store.settings, d = Store.today(), now = Date.now();
    const dk = Store.dayKey(), seed = parseInt(DB.hash(dk), 36);
    const ofDay = (arr, salt = 0) => arr[(seed + salt) % arr.length];
    const focus = Cards.focus();
    const due = DB.words.filter(w => Store.isDue(w.id, now)).length;
    const newLeft = Math.max(0, st.newPerDay - Store.newToday());
    const newAvail = DB.words.filter(w => focus.includes(w.cat) && Store.isNew(w.id)).length;
    const lv = Store.level(), streak = Store.streak();
    const h = new Date().getHours();
    const greet = h < 11 ? ['おはようございます', 'Chào buổi sáng'] : h < 18 ? ['こんにちは', 'Chào buổi chiều'] : ['こんばんは', 'Chào buổi tối'];
    const lvF = focus.filter(x => /^N[1-5]$/.test(x));
    const gAll0 = DB.grammar.filter(x => /^N[1-5]$/.test(x.lv) && x.ex.length).sort((a, b) => b.lv.localeCompare(a.lv));
    const gAll = lvF.length && gAll0.some(x => lvF.includes(x.lv)) ? gAll0.filter(x => lvF.includes(x.lv)) : gAll0;
    if (Store.s.dailyGDay !== dk || !gAll.some(x => x.id === Store.s.dailyG)) { Store.s.dailyG = (gAll.find(x => !Store.s.done[x.id]) || ofDay(gAll)).id; Store.s.dailyGDay = dk; Store.save(); }
    const g = gAll.find(x => x.id === Store.s.dailyG);
    const dlg = ofDay(DB.dialogs, 3);
    const shDone = Store.dayKey(new Date((Store.s.shadow || {})[dlg.id]?.last || 0)) === dk;
    const gDone = !!Store.s.done[g.id] || !!Store.s.done['day:' + dk + ':g'];
    const learned = DB.words.filter(w => Store.card(w.id)).length, mastered = DB.words.filter(w => Store.mastered(w.id)).length;
    const qz = Store.s.quiz, acc = qz.total ? Math.round(qz.ok / qz.total * 100) : 0;

    const wPool = DB.words.filter(w => (lvF.length ? lvF : ['N3']).includes(w.cat) && w.ex);
    const wodList = wPool.length ? [0, 1, 2].map(i => wPool[(seed * 7 + i * 131) % wPool.length]) : [];

    const task = (done, ic, title, sub, action) => `<div class="task ${done ? 'done' : ''}"><span class="task-ic">${done ? icon('check') : icon(ic)}</span><div class="task-body"><b>${title}</b><small>${sub}</small></div>${action}</div>`;

    const days = [...Array(7)].map((_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); const k = Store.dayKey(x); return { k, xp: Store.s.days[k]?.xp || 0, lbl: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][x.getDay()] }; });
    const maxXp = Math.max(st.goal, ...days.map(x => x.xp));

    const pct = Math.min(100, Math.round(d.xp / st.goal * 100));
    const w1 = wodList[0];
    const menu = [['words', 'book', '単語', 'Từ vựng'], ['kanji', null, '漢字', 'Kanji'], ['cards', 'cards', 'フラッシュカード', 'Flashcard'], ['kaiwa', 'chat', '実践会話', 'Hội thoại thực tế'],
      ['grammar', 'grammar', '文法', 'Ngữ pháp'], ['quiz/listen', 'vol', 'リスニング', 'Luyện nghe'], ['music', 'music', '日本の歌', 'Học qua bài hát'], ['exam', 'trophy', '試験対策', 'Luyện thi JLPT']];
    main.innerHTML = `
    <section class="hero">
      <div class="hero-text">
        <h2 lang="ja">${greet[0]}${st.name ? '、' + esc(st.name) + 'さん' : ''}！</h2>
        <p class="hero-sub" lang="ja">今日も一緒に日本語を学びましょう！</p>
        <p class="small">Hôm nay học gì nhỉ? Mỗi ngày một chút, tự tin hơn mỗi ngày.</p>
      </div>
    </section>
    <a class="card today-prog" href="#/progress"><span class="tp-head">${icon('target')}<b lang="ja">今日の学習進捗</b><small>Tiến độ hôm nay</small><em>${d.xp}<small> / ${st.goal} XP</small></em></span><i class="tp-bar"><u style="width:${pct}%"></u></i></a>
    <div class="stat-chips">
      <div class="schip ${streak ? 'hot' : ''}">${icon('flame')}<b>${streak} ngày</b><small>Chuỗi ngày học</small></div>
      <div class="schip">${icon('book')}<b>${fmt(learned)} từ</b><small>Đã học</small></div>
      <a class="schip" href="#/exam">${icon('trophy')}<b>JLPT ${esc(st.examLv || 'N3')}</b><small>Mục tiêu</small></a>
    </div>
    <div class="cta-row">
      <a class="btn lg" href="#/study/${newLeft && newAvail ? 'today' : due ? 'due' : 'today'}">${icon('play')} Tiếp tục học</a>
      <a class="btn lg ghost" href="#/study/due">${icon('refresh')} Ôn tập ngay${due ? ` <span class="badge">${due}</span>` : ''}</a>
    </div>
    <h3 class="section-title row-between"><span>${icon('cards')} <span lang="ja">学習メニュー</span></span><a class="small" href="#/learn">Xem tất cả ›</a></h3>
    <nav class="quick menu8" aria-label="Học tập">${menu.map(([h, ic, j, t], i) => `<a href="#/${h}" class="${[1, 2, 6, 7].includes(i) ? 'y' : 'g'}"><span class="q-ic">${ic ? icon(ic) : '<b lang="ja">漢</b>'}</span><b lang="ja">${j}</b><small>${t}</small></a>`).join('')}</nav>
    ${w1 ? `<section class="card wod1"><p class="eyebrow">${icon('sparkle')} <span lang="ja">今日の単語</span> · Từ vựng hôm nay</p>
      <div class="wod1-row"><div><b lang="ja" class="wod1-jp">${esc(w1.jp)}</b><span lang="ja" class="wod1-kana">${esc(w1.kana || '')}</span><p>${esc(w1.vi)}</p></div>${sayBtn(w1.kana || w1.jp, '', 'icon-btn play-round')}</div>
      ${w1.ex ? `<p class="small muted" lang="ja">${esc(w1.ex)}</p>` : ''}</section>` : ''}
    <h3 class="section-title">${icon('target')} Nhiệm vụ hôm nay <small class="muted">${[due === 0 && d.rev > 0, newLeft === 0, gDone, Store.s.done[dlg.id], shDone].filter(Boolean).length}/5</small></h3>
    <div class="tasks card">
      ${task(due === 0 && d.rev > 0, 'refresh', `Ôn ${due} thẻ đến hạn`, due ? 'Lặp lại ngắt quãng giúp nhớ lâu' : d.rev ? 'Đã ôn xong, tuyệt vời!' : 'Chưa có thẻ cần ôn', due ? `<a class="btn sm" href="#/study/due">Ôn ngay</a>` : '')}
      ${task(newLeft === 0, 'sparkle', `Học ${newLeft} từ mới`, `Trọng tâm: ${focus.map(c => esc(DB.cat(c).short)).join(', ')}`, newLeft && newAvail ? `<a class="btn sm" href="#/study/today">Học</a>` : '')}
      ${task(gDone, 'grammar', `Ngữ pháp: <span lang="ja">${esc(g.p)}</span>`, esc(g.m), `<a class="btn sm ghost" href="#/grammar/${g.lv}/${g.id}">Xem</a>`)}
      ${task(Store.s.done[dlg.id], 'chat', `Hội thoại: ${esc(dlg.title)}`, `${esc(DB.cat(dlg.cat).short)} · ${dlg.lines.length} câu`, `<a class="btn sm ghost" href="#/kaiwa/${dlg.id}">Mở</a>`)}
      ${task(shDone, 'mic', 'Shadowing 5 phút', 'Nói đuổi theo bài hội thoại hôm nay', `<a class="btn sm ghost" href="#/shadow/${encodeURIComponent(dlg.id)}">Luyện</a>`)}
    </div>

    <a class="card link-card" href="#/progress">${icon('chart')}<span><b>Tiến độ của bạn</b><small>JLPT N5→N1, thống kê, kết quả luyện thi</small></span>${icon('next')}</a>`;

  },
};

/* Trang "Tiến độ": JLPT, thống kê, luyện thi. */
Views.progress = {
  title: 'Tiến độ',
  render(main) {
    const { icon, esc, fmt } = UI;
    const st = Store.settings, dk = Store.dayKey();
    const learned = DB.words.filter(w => Store.card(w.id)).length, mastered = DB.words.filter(w => Store.mastered(w.id)).length;
    const qz = Store.s.quiz, acc = qz.total ? Math.round(qz.ok / qz.total * 100) : 0;
    const days = [...Array(7)].map((_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); const k = Store.dayKey(x); return { k, xp: Store.s.days[k]?.xp || 0, lbl: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][x.getDay()] }; });
    const maxXp = Math.max(st.goal, ...days.map(x => x.xp));
    const ex = Store.s.exam || {};
    const kj = ['N5', 'N4', 'N3', 'N2', 'N1'].map(L => { const ws = DB.words.filter(w => w.cat === 'Kanji ' + L); return [L, ws.filter(w => Store.card(w.id)).length, ws.length]; });
    main.innerHTML = `
    <div class="kpis card">
      <div class="kpi"><b>${Store.streak()}</b><span>ngày liên tục</span></div>
      <div class="kpi"><b>${fmt(learned)}</b><span>thẻ đã học</span></div>
      <div class="kpi"><b>${fmt(mastered)}</b><span>thẻ thuộc lâu</span></div>
      <div class="kpi"><b>${acc}%</b><span>đúng khi kiểm tra</span></div>
    </div>
    <h3 class="section-title">${icon('target')} Tiến độ JLPT</h3>
    <div class="card jlpt">${['N5', 'N4', 'N3', 'N2', 'N1'].map(L => {
      const ws = DB.words.filter(w => w.cat === L), gs = DB.grammar.filter(x => x.lv === L);
      const wl = ws.filter(w => Store.card(w.id)).length, gl = gs.filter(x => Store.s.done[x.id]).length;
      const pw = ws.length ? Math.round(wl / ws.length * 100) : 0, pg = gs.length ? Math.round(gl / gs.length * 100) : 0;
      return `<div class="jl-row"><b class="jl-lv" style="--c:${DB.cat(L).color}">${L}</b>
        <a class="jl-bar" href="#/study/cat:${L}"><span>Từ vựng ${fmt(wl)}/${fmt(ws.length)}</span><i><u style="width:${pw}%"></u></i></a>
        <a class="jl-bar" href="#/grammar/${L}"><span>Ngữ pháp ${gl}/${gs.length}</span><i><u style="width:${pg}%"></u></i></a></div>`;
    }).join('')}</div>

    <section class="card more-stats">
    <div class="week">
      <p class="eyebrow">XP 7 ngày qua</p>
      <div class="bars">${days.map(x => `<div class="barcol ${x.k === dk ? 'today' : ''}" title="${x.xp} XP"><i style="height:${Math.max(3, x.xp / maxXp * 100)}%" class="${x.xp >= st.goal ? 'hit' : ''}"></i><span>${x.lbl}</span></div>`).join('')}<div class="goal-line" style="bottom:calc(${st.goal / maxXp * 100}% * .82 + 22px)"></div></div>
    </div>

    <p class="eyebrow" style="margin-top:1rem">Tiến độ theo bộ thẻ</p>
    <div class="progress-list">
      ${DB.CATS.filter(c => c.group !== 'kana').map(c => {
        const ws = DB.words.filter(w => w.cat === c.key); if (!ws.length) return '';
        const l = ws.filter(w => Store.card(w.id)).length;
        return `<a class="prog" href="#/study/cat:${encodeURIComponent(c.key)}"><span class="prog-ic" style="--c:${c.color}">${esc(c.icon)}</span><span class="prog-name">${esc(c.label)}</span><span class="prog-bar"><i style="width:${l / ws.length * 100}%;background:${c.color}"></i></span><span class="prog-num">${l}/${ws.length}</span></a>`;
      }).join('')}
    </div></section>
    <h3 class="section-title">${icon('grammar')} Kanji</h3>
    <div class="card jlpt">${kj.map(([L, l, n]) => `<div class="jl-row"><b class="jl-lv" style="--c:${DB.cat(L).color}">${L}</b><a class="jl-bar" href="#/kanji/${L}"><span>Kanji ${l}/${n}</span><i><u style="width:${n ? l / n * 100 : 0}%"></u></i></a></div>`).join('')}</div>
    <h3 class="section-title">${icon('trophy')} Luyện thi JLPT</h3>
    <div class="card">${Object.values(ex).some(r => r.n) ? Object.entries(ex).filter(([, r]) => r.n).map(([L, r]) => `<p class="row between"><b>${esc(L)}</b><span class="small">${r.n} lần · cao nhất ${r.best}% · gần nhất ${r.last}%</span></p>`).join('') : '<p class="muted small">Chưa có nội dung ở đây. Làm một đề thi thử để xem kết quả.</p>'}
      <a class="btn sm" href="#/exam">Luyện thi JLPT ${esc(st.examLv || 'N3')}</a></div>
    <p class="small muted center">Phân cấp JLPT trong app là danh sách tham khảo, không phải danh sách chính thức của kỳ thi.</p>`;
  },
};

/* Trang "Học tập": lối vào các phần học trên điện thoại. */
Views.learn = {
  title: 'Học tập',
  render(main) {
    const { icon } = UI;
    const kj = DB.words.filter(w => w.kanji).length;
    const T = {
      cards: ['cards', 'Flashcard', 'Ôn thẻ theo lặp lại ngắt quãng · trọng tâm của bạn', '#367c50'],
      words: ['book', 'Từ vựng N5→N1', `${UI.fmt(DB.words.filter(w => /^N[1-5]$/.test(w.cat)).length)} từ chia theo cấp độ + chủ đề`, '#2f6fd6'],
      kanji: ['kanji', 'Kanji N5→N1', `${UI.fmt(kj)} chữ · âm Hán Việt, cách đọc, ví dụ`, '#c2453b'],
      grammar: ['grammar', 'Ngữ pháp N5→N1', `${DB.grammar.length} mẫu · giải thích + ví dụ có giọng đọc`, '#7a5cd6'],
      kaiwa: ['chat', 'Hội thoại', `${DB.dialogs.length} bài · nghe, nhập vai, shadowing`, '#1f9d6b'],
      phrases: ['phrase', 'Mẫu câu kaiwa', `${DB.phrases.reduce((a, s) => a + s.items.length, 0)} câu theo tình huống`, '#e04f7a'],
      shadow: ['mic', 'Shadowing', 'Nói đuổi theo giọng mẫu, ghi âm so sánh', '#2f8a5c'],
      pron: ['ear', 'Phát âm chuẩn', 'Kana, trường âm, âm ngắt, trọng âm', '#e0a21b'],
      exam: ['trophy', 'Luyện thi JLPT', 'Thi thử N5→N1 · trọng tâm N3–N2', '#d4552f'],
      quiz: ['quiz', 'Kiểm tra nhanh', 'Trắc nghiệm nghĩa, cách đọc, nghe hiểu', '#6b5cd6'],
      music: ['music', 'Học qua bài hát', `${DB.songs.length} bài dễ nghe, dễ hát`, '#e8833a'],
      data: ['data', 'Kho học liệu của tôi', 'Thêm từ riêng, nhập CSV/JSON', '#6b7080'],
      update: ['refresh', 'Thêm nội dung học', 'Cài gói từ vựng, ngữ pháp, hội thoại mới', '#3c8d5a'],
    };
    const groups = [
      ['📚', 'Kiến thức nền', ['cards', 'words', 'kanji', 'grammar']],
      ['🗣️', 'Nghe & nói', ['kaiwa', 'phrases', 'shadow', 'pron']],
      ['🎯', 'Luyện thi & giải trí', ['exam', 'quiz', 'music']],
    ];
    const tile = id => { const [ic, t, s, c] = T[id]; return `<a class="tile" href="#/${id}" style="--c:${c}"><span class="tile-ic">${ic === 'kanji' ? '<b lang="ja" style="font-size:1.35rem">漢</b>' : icon(ic)}</span><b>${t}</b><small>${s}</small></a>`; };
    const row = id => { const [ic, t, s, c] = T[id]; return `<a class="learn-row" href="#/${id}" style="--c:${c}"><span class="tile-ic">${icon(ic)}</span><span><b>${t}</b><small>${s}</small></span><span class="learn-row-go" aria-hidden="true">›</span></a>`; };
    main.innerHTML = groups.map(([e, h, ids]) => `<section class="learn-group"><h3 class="section-title"><span aria-hidden="true">${e}</span> ${h}</h3><div class="tiles">${ids.map(tile).join('')}</div></section>`).join('')
      + `<section class="learn-group"><h3 class="section-title"><span aria-hidden="true">🧰</span> Học liệu của tôi</h3><div class="card learn-rows">${['data', 'update'].map(row).join('')}</div></section>`;
  },
};

/* Lần đầu mở app: chọn trình độ, thời gian học mỗi ngày, lĩnh vực công việc. */
Views.welcome = {
  title: 'Chào mừng',
  render(main) {
    const { esc } = UI;
    const st = Store.settings;
    const levels = [['N5', '🌱 Mới bắt đầu', 'Chưa biết / mới học kana'], ['N4', '🌿 Sơ cấp (N4)', 'Giao tiếp cơ bản'], ['N3', '🌸 Trung cấp (N3)', 'Làm việc được, cần nâng cao'], ['N2', '🎋 Trung cao (N2)', 'Luyện thi N2, dùng trong công việc'], ['N1', '🗻 Cao cấp (N1)', 'Đọc hiểu, giao tiếp chuyên sâu']];
    const goals = [['daily', '💬 Giao tiếp hằng ngày'], ['jlpt', '🎯 Thi JLPT'], ['work', '💼 Công việc tại Nhật'], ['travel', '✈️ Du lịch'], ['culture', '🎵 Sở thích & văn hóa']];
    const times = [[5, '5 phút', 30, 5], [10, '10 phút', 50, 10], [20, '20 phút', 100, 15], [30, '30 phút+', 150, 20]];
    const fields = ['IT & tự động hóa', 'Điện & PLC', 'Cơ khí & nhà máy', 'Công trường & xây dựng', 'Văn phòng & khách hàng', 'Đời sống'];
    const sel = { lv: 'N3', t: 10, g: new Set(['daily', 'jlpt']), f: new Set(['IT & tự động hóa']) };
    const draw = () => {
      main.innerHTML = `<section class="card welcome">
        <img class="welcome-logo" src="images/logo-full.jpg" alt="Nihongo Pro 日本語プロ — 学ぶ楽しさ、広がる未来。"><div class="flags" aria-label="Việt Nam và Nhật Bản"><span>🇻🇳</span><span class="flag-heart">🤝</span><span>🇯🇵</span></div><h2>Chào mừng đến Nihongo Pro!</h2><p class="muted small"><span lang="ja">学ぶ楽しさ、広がる未来。</span><br>Niềm vui học tập, mở rộng tương lai.</p>
        <p class="muted">Trả lời vài câu hỏi để app chọn bài phù hợp với bạn. Có thể đổi lại trong Cài đặt.</p>
        <label class="field">Tên của bạn (để chào bằng tiếng Nhật)<input id="nm" value="${esc(st.name || '')}" placeholder="Ví dụ: Minn" maxlength="20"></label>
        <h3>Bạn đang ở trình độ nào?</h3>
        <div class="choice-grid">${levels.map(([v, l, d]) => `<button class="choice ${sel.lv === v ? 'on' : ''}" data-lv="${v}"><b>${l}</b><small>${d}</small></button>`).join('')}</div>
        <h3>Bạn muốn học gì? <small class="muted">(chọn nhiều)</small></h3>
        <div class="chips wrap">${goals.map(([v, l]) => `<button class="chip-btn ${sel.g.has(v) ? 'on' : ''}" data-g="${v}">${l}</button>`).join('')}</div>
        <h3>Mỗi ngày học bao lâu?</h3>
        <div class="choice-grid">${times.map(([v, l, g, n]) => `<button class="choice ${sel.t === v ? 'on' : ''}" data-t="${v}"><b>${l}</b><small>${n} từ mới · ${g} XP</small></button>`).join('')}</div>
        ${sel.g.has('work') ? `<h3>Lĩnh vực công việc <small class="muted">(chọn nhiều)</small></h3>
        <div class="chips wrap">${fields.filter(f => f !== 'Đời sống').map(f => `<button class="chip-btn ${sel.f.has(f) ? 'on' : ''}" data-f="${esc(f)}">${esc(DB.cat(f).icon)} ${esc(DB.cat(f).short)}</button>`).join('')}</div>` : ''}
        <button class="btn lg wide" id="go">Cùng học nào! 🚀</button>
        <p class="center"><a href="#/home" id="skip" class="small muted">Bỏ qua</a></p></section>`;
      main.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { sel.lv = b.dataset.lv; draw(); });
      main.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { sel.t = +b.dataset.t; draw(); });
      main.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = b.dataset.g; sel.g.has(g) ? sel.g.delete(g) : sel.g.add(g); draw(); });
      main.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const f = b.dataset.f; sel.f.has(f) ? sel.f.delete(f) : sel.f.add(f); draw(); });
      main.querySelector('#nm').oninput = e => { st.name = e.target.value.trim(); };
      const done = () => { Store.s.onboarded = true; Store.save(true); };
      main.querySelector('#skip').onclick = done;
      main.querySelector('#go').onclick = () => {
        const t = times.find(x => x[0] === sel.t);
        st.goal = t[2]; st.newPerDay = t[3];
        const G = sel.g.size ? sel.g : new Set(['daily']);
        st.goals = [...G];
        st.focus = [...new Set([sel.lv, ...(G.has('jlpt') ? ({ N5: ['N4'], N4: ['N3'], N3: ['N2'], N2: ['N1'] }[sel.lv] || []) : []),
          ...(G.has('daily') ? ['Mẫu câu kaiwa', 'Đời sống'] : []), ...(G.has('travel') ? ['Đời sống', 'Katakana'] : []),
          ...(G.has('work') ? [...sel.f] : []), ...(G.has('culture') ? ['Bài hát'] : [])])]; st.examLv = sel.lv;
        done(); App.refreshStats(); UI.confetti(); UI.toast('Đã thiết lập xong — がんばりましょう！'); App.go('home');
      };
    };
    draw();
  },
};
