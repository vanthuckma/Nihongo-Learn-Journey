'use strict';
/* Flashcard: danh sách bộ thẻ, phiên học lặp lại ngắt quãng, tra từ vựng. */
const Cards = (() => {
  const DEFAULT_FOCUS = ['N3', 'N2', 'Mẫu câu kaiwa', 'IT & tự động hóa'];
  const focus = () => { const f = (Store.settings.focus || DEFAULT_FOCUS).filter(k => DB.words.some(w => w.cat === k)); return f.length ? f : ['N5']; };
  const inDeck = (key) => {
    if (key === 'today' || key === 'due') return () => true;
    if (key === 'stars') return w => !!Store.s.stars[w.id];
    if (key === 'hard') return w => (Store.card(w.id)?.lapses || 0) >= 2 || (Store.card(w.id) && Store.card(w.id).ef < 1.9);
    if (key.startsWith('cat:')) { const c = key.slice(4); return w => w.cat === c; }
    if (key.startsWith('sit:')) { const id = key.slice(4); return w => w.sit === id; }
    if (key.startsWith('free:')) { const c = key.slice(5); return c === 'all' ? () => true : w => w.cat === c; }
    return () => false;
  };
  function deckName(key) {
    if (key === 'today') return 'Ôn tập hôm nay';
    if (key === 'due') return 'Thẻ đến hạn';
    if (key === 'stars') return 'Thẻ đã đánh dấu ⭐';
    if (key === 'hard') return 'Từ hay quên 🧠';
    if (key.startsWith('cat:')) return DB.cat(key.slice(4)).label;
    if (key.startsWith('sit:')) return 'Mẫu câu · ' + (DB.phrases.find(p => p.id === key.slice(4))?.name || '');
    if (key.startsWith('free:')) return 'Luyện tự do · ' + (key.slice(5) === 'all' ? 'Tất cả' : DB.cat(key.slice(5)).label);
    return 'Flashcard';
  }
  function build(key, more) {
    const now = Date.now(), f = inDeck(key);
    const pool = DB.words.filter(f);
    if (key === 'stars' || key === 'hard') return UI.shuffle(pool).slice(0, 50);
    if (key.startsWith('free:')) return UI.sample(pool, 20);
    const due = pool.filter(w => Store.isDue(w.id, now)).sort((a, b) => Store.card(a.id).due - Store.card(b.id).due).slice(0, 120);
    if (key === 'due') return due;
    let limit = more ? 10 : Math.max(0, Store.settings.newPerDay - Store.newToday());
    const fresh = (key === 'today' ? pool.filter(w => focus().includes(w.cat)) : pool).filter(w => Store.isNew(w.id));
    // xen kẽ từ mới giữa các thẻ ôn để đỡ nhàm
    const news = fresh.slice(0, limit), out = key.startsWith('cat:') || key.startsWith('sit:') ? [] : [...due];
    news.forEach((w, i) => out.splice(Math.min(out.length, Math.floor((i + 1) * (out.length / (news.length + 1))) + i), 0, w));
    return out;
  }
  function counts(catKey) {
    const now = Date.now(); let due = 0, fresh = 0, learned = 0, total = 0;
    for (const w of DB.words) { if (catKey && w.cat !== catKey) continue; total++; const c = Store.card(w.id); if (!c) fresh++; else { learned++; if (c.due <= now) due++; } }
    return { due, fresh, learned, total };
  }
  return { focus, build, counts, deckName, DEFAULT_FOCUS };
})();

Views.cards = {
  title: 'Flashcard',
  render(main) {
    const { icon, esc } = UI;
    const st = Store.settings, all = Cards.counts(), focus = Cards.focus();
    const newLeft = Math.max(0, st.newPerDay - Store.newToday());
    const starN = Object.keys(Store.s.stars).length;
    const hardN = DB.words.filter(w => { const c = Store.card(w.id); return c && (c.lapses >= 2 || c.ef < 1.9); }).length;
    const groups = [['level', 'Từ vựng JLPT N5 → N1'], ['topic', 'Chuyên ngành & giao tiếp'], ['kanji', 'Kanji'], ['kana', 'Bảng chữ cái'], ['custom', 'Từ của tôi']];
    const deck = c => {
      const n = Cards.counts(c.key); if (!n.total) return '';
      return `<div class="deck" style="--c:${c.color}">
        <a class="deck-main" href="#/study/cat:${encodeURIComponent(c.key)}">
          <span class="deck-ic">${esc(c.icon)}</span>
          <span class="deck-txt"><b>${esc(c.label)}</b><small>${esc(c.desc || c.jp)}</small></span>
          <span class="deck-nums">${n.due ? `<em class="due">${n.due} ôn</em>` : ''}<em>${n.learned}/${n.total}</em></span>
        </a>
        <div class="deck-bar"><i style="width:${n.learned / n.total * 100}%"></i></div>
        <div class="deck-foot"><label class="focus-toggle"><input type="checkbox" data-focus="${esc(c.key)}" ${focus.includes(c.key) ? 'checked' : ''}> Trọng tâm</label><a href="#/study/free:${encodeURIComponent(c.key)}">${icon('shuffle')} Luyện tự do</a></div>
      </div>`;
    };
    const customCats = [...new Set(DB.words.map(w => w.cat))].filter(k => !DB.CATS.some(c => c.key === k)).map(DB.cat);
    main.innerHTML = `
      <section class="study-hero card">
        <div><p class="eyebrow">Phiên học hôm nay</p>
          <h2>${all.due} thẻ cần ôn · ${newLeft} từ mới</h2>
          <p class="muted">Thuật toán lặp lại ngắt quãng: thẻ khó gặp lại sớm, thẻ dễ giãn dần 1 → 3 → 7 → 20 ngày…</p></div>
        <div class="row"><a class="btn lg" href="#/study/today">${icon('play')} Bắt đầu</a>${starN ? `<a class="btn ghost" href="#/study/stars">${icon('star')} Đã đánh dấu (${starN})</a>` : ''}${hardN ? `<a class="btn ghost" href="#/study/hard">🧠 Từ hay quên (${hardN})</a>` : ''}<a class="btn ghost" href="#/study/free:all">${icon('shuffle')} Ngẫu nhiên</a></div>
      </section>
      <div class="seg" role="radiogroup" aria-label="Kiểu thẻ">${[['jp', 'Nhật → Việt'], ['vi', 'Việt → Nhật'], ['listen', '🔊 Nghe → Nghĩa']].map(([v, l]) => `<button role="radio" aria-checked="${st.direction === v}" class="${st.direction === v ? 'on' : ''}" data-dir="${v}">${l}</button>`).join('')}</div>
      <p class="muted small">Đánh dấu “Trọng tâm” cho bộ thẻ bạn muốn lấy từ mới mỗi ngày.</p>
      ${groups.map(([g, t]) => { const cs = g === 'custom' ? customCats : DB.CATS.filter(c => c.group === g); const body = cs.map(deck).join(''); return body ? `<h3 class="section-title">${t}</h3><div class="decks">${body}</div>` : ''; }).join('')}`;
    main.querySelectorAll('[data-dir]').forEach(b => b.onclick = () => { st.direction = b.dataset.dir; Store.save(); App.render(); });
    main.querySelectorAll('[data-focus]').forEach(cb => cb.onchange = () => {
      const set = new Set(Cards.focus()); cb.checked ? set.add(cb.dataset.focus) : set.delete(cb.dataset.focus);
      st.focus = [...set]; Store.save(); UI.toast(cb.checked ? 'Đã thêm vào trọng tâm' : 'Đã bỏ khỏi trọng tâm');
    });
  },
};

Views.study = {
  title: args => Cards.deckName(args[0] || 'today'),
  back: 'cards',
  render(main, args) {
    const { icon, esc, ruby, sayBtn } = UI;
    const key = args[0] || 'today', more = args[1] === 'more';
    const st = Store.settings, dir = st.direction;
    let queue = Cards.build(key, more);
    const total = queue.length, results = new Map();
    let flipped = false, xp0 = Store.today().xp, cur = null, busy = false;
    const free = key.startsWith('free:') || key === 'stars' || key === 'hard';
    const history = [];

    if (!queue.length) {
      const n = key.startsWith('cat:') ? Cards.counts(key.slice(4)) : Cards.counts();
      main.innerHTML = `<div class="empty card"><div class="big-emoji">🎉</div><h2>Bạn đã ôn xong hôm nay!</h2>
        <p class="muted">${n.fresh ? 'Bạn đã học đủ số từ mới hôm nay. Muốn học thêm?' : 'Bộ thẻ này đã học hết. Quay lại khi thẻ đến hạn ôn nhé.'}</p>
        <div class="row center">${n.fresh && key !== 'due' ? `<a class="btn" href="#/study/${encodeURIComponent(key)}/more">+10 từ mới</a>` : ''}<a class="btn ghost" href="#/study/free:${key.startsWith('cat:') ? encodeURIComponent(key.slice(4)) : 'all'}">Luyện tự do</a><a class="btn ghost" href="#/cards">Bộ thẻ khác</a></div></div>`;
      return;
    }

    main.innerHTML = `
      <div class="study-top"><div class="progress"><i id="pbar"></i></div><span id="pnum" class="muted small"></span></div>
      <div class="stage" id="stage"></div>
      <div id="controls" class="controls"></div>
      <p class="hint muted small">Phím tắt: <kbd>Space</kbd> lật · <kbd>1</kbd>–<kbd>4</kbd> chấm điểm · <kbd>R</kbd> nghe lại · Vuốt phải = nhớ, vuốt trái = quên</p>`;
    const stage = main.querySelector('#stage'), controls = main.querySelector('#controls');

    const size = s => s.length > 16 ? 'xl3' : s.length > 9 ? 'xl2' : s.length > 4 ? 'xl1' : '';
    const play = (txt) => Speech.say(txt || (cur.kanji ? cur.kana.replace(/・/g, '、') : cur.jp));

    function front(w) {
      if (dir === 'vi') return `<div class="fc-vi ${size(w.vi)}">${esc(w.vi)}</div><p class="fc-hint">Nghĩ ra tiếng Nhật rồi chạm để lật</p>`;
      if (dir === 'listen') return `<button class="listen-btn" data-say="${esc(w.jp)}" aria-label="Nghe lại">${icon('vol')}</button><p class="fc-hint">Nghe và đoán nghĩa · chạm để lật</p>`;
      return `<div class="fc-jp ${size(w.jp)}" lang="ja">${esc(w.jp)}</div><p class="fc-hint">Chạm để xem nghĩa</p>`;
    }
    function back(w) {
      const kanaLine = w.kana && w.kana !== w.jp ? `<div class="fc-kana" lang="ja">${esc(w.kana)}</div>` : '';
      return `<div class="fc-jp ${size(w.jp)}" lang="ja">${ruby(w.jp, w.kana)}</div>${kanaLine}
        <div class="fc-mean">${esc(w.vi)}</div>
        ${w.ex ? `<div class="fc-ex"><p lang="${w.phrase ? 'vi' : 'ja'}">${esc(w.ex)} ${w.phrase ? '' : sayBtn(w.ex, '', 'icon-btn sm')}</p>${w.tr && !w.phrase ? `<small>${esc(w.tr)}</small>` : ''}</div>` : ''}`;
    }
    function show() {
      cur = queue[0]; flipped = false; busy = false;
      const doneN = total - queue.filter(w => !results.has(w.id)).length;
      main.querySelector('#pbar').style.width = (doneN / total * 100) + '%';
      main.querySelector('#pnum').textContent = `${doneN}/${total}`;
      const c = DB.cat(cur.cat), isNew = Store.isNew(cur.id), starred = !!Store.s.stars[cur.id];
      stage.innerHTML = `<div class="fc enter" id="fc" tabindex="0" role="button" aria-label="Thẻ học, chạm để lật" style="--c:${c.color}">
        <div class="fc-inner">
          <div class="fc-face fc-front">${front(cur)}</div>
          <div class="fc-face fc-back">${back(cur)}</div>
        </div>
        <div class="fc-meta">${UI.chip(cur.cat)}${isNew ? '<span class="chip new">Mới</span>' : ''}<button class="icon-btn star ${starred ? 'on' : ''}" id="star" aria-label="Đánh dấu">${icon('star')}</button></div>
        <div class="swipe-tag left">Quên</div><div class="swipe-tag right">Nhớ</div>
      </div>`;
      controls.innerHTML = `<div class="row center">${history.length ? `<button class="btn ghost" id="undo" title="Hoàn tác thẻ vừa chấm (Z)">↶ Hoàn tác</button>` : ''}<button class="btn ghost" id="replay">${icon('vol')} Nghe</button><button class="btn lg" id="flip">Lật thẻ</button></div>`;
      controls.querySelector('#flip').onclick = flip;
      controls.querySelector('#undo')?.addEventListener('click', undo);
      controls.querySelector('#replay').onclick = () => play();
      stage.querySelector('#star').onclick = e => { e.stopPropagation(); const on = Store.toggleStar(cur.id); e.currentTarget.classList.toggle('on', on); UI.toast(on ? 'Đã đánh dấu ⭐' : 'Bỏ đánh dấu'); };
      const fc = stage.querySelector('#fc'); fc.onclick = e => { if (!e.target.closest('button')) flip(); };
      attachSwipe(fc);
      if (dir === 'listen') play();
      fc.focus({ preventScroll: true });
    }
    function flip() {
      if (busy) return;
      flipped = !flipped;
      stage.querySelector('#fc').classList.toggle('flipped', flipped);
      if (flipped) {
        if (st.autoplay && dir !== 'listen') play();
        const p = g => free ? '' : `<small>${Store.previewLabel(cur.id, g)}</small>`;
        controls.innerHTML = `<div class="grades">
          <button class="g0" data-g="0">Quên${p(0)}</button><button class="g1" data-g="1">Khó${p(1)}</button>
          <button class="g2" data-g="2">Nhớ${p(2)}</button><button class="g3" data-g="3">Dễ${p(3)}</button></div>`;
        controls.querySelectorAll('[data-g]').forEach(b => b.onclick = () => rate(+b.dataset.g));
      } else show();
    }
    function rate(g, swipeDir) {
      if (busy) return; busy = true;
      Speech.stop();
      const dk = Store.dayKey();
      const oldActivity = Store.s.journeyActivity?.[dk]?.[cur.id];
      history.push({ id: cur.id, card: Store.s.srs[cur.id] ? { ...Store.s.srs[cur.id] } : null, day: { ...Store.today() }, dk, activity: oldActivity, queue: queue.slice(), had: results.has(cur.id) });
      if (history.length > 20) history.shift();
      Store.grade(cur.id, g);
      if (!results.has(cur.id)) results.set(cur.id, g);
      App.refreshStats();
      const fc = stage.querySelector('#fc');
      fc.classList.add(swipeDir || (g === 0 ? 'out-left' : 'out-right'));
      const w = queue.shift();
      if (g === 0) queue.splice(Math.min(queue.length, 3 + Math.floor(Math.random() * 3)), 0, w); // gặp lại sau vài thẻ
      setTimeout(() => queue.length ? show() : finish(), 230);
    }
    function undo() {
      const h = history.pop(); if (!h) return;
      if (h.card) Store.s.srs[h.id] = h.card; else delete Store.s.srs[h.id];
      Store.s.days[h.dk] = h.day; if (Store.s.journeyActivity?.[h.dk]) { if(h.activity) Store.s.journeyActivity[h.dk][h.id]=h.activity; else delete Store.s.journeyActivity[h.dk][h.id]; } if (!h.had) results.delete(h.id);
      queue = h.queue; Store.save(); App.refreshStats(); UI.toast('Đã hoàn tác'); show();
    }
    function attachSwipe(fc) {
      let x0 = null, y0 = 0, dx = 0, moved = false;
      fc.addEventListener('pointerdown', e => { if (!flipped || e.target.closest('button')) return; x0 = e.clientX; y0 = e.clientY; dx = 0; moved = false; });
      fc.addEventListener('pointermove', e => {
        if (x0 == null) return; dx = e.clientX - x0; const dy = e.clientY - y0;
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) { moved = true; fc.style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)`; fc.classList.toggle('sw-right', dx > 40); fc.classList.toggle('sw-left', dx < -40); }
      });
      const end = () => {
        if (x0 == null) return; x0 = null; fc.style.transform = ''; fc.classList.remove('sw-right', 'sw-left');
        if (moved && Math.abs(dx) > 90) rate(dx > 0 ? 2 : 0, dx > 0 ? 'out-right' : 'out-left');
        if (moved) { fc.onclick = null; setTimeout(() => { fc.onclick = e => { if (!e.target.closest('button')) flip(); }; }, 50); }
      };
      fc.addEventListener('pointerup', end); fc.addEventListener('pointercancel', end);
    }
    function finish() {
      document.removeEventListener('keydown', onKey);
      const vals = [...results.values()], ok = vals.filter(g => g >= 2).length, again = [...results.entries()].filter(([, g]) => g === 0).map(([id]) => DB.words.find(w => w.id === id));
      const gained = Store.today().xp - xp0, pct = Math.round(ok / Math.max(1, vals.length) * 100);
      UI.confetti();
      main.innerHTML = `<div class="finish card">
        <div class="big-emoji">${pct >= 80 ? '🏆' : pct >= 50 ? '🌸' : '💪'}</div>
        <h2 lang="ja">${UI.cheer()}</h2><p><b>Bạn đã hoàn thành bài học!</b></p><p>Hoàn thành <b>${vals.length}</b> thẻ · nhớ <b>${pct}%</b> · <b>+${gained} XP</b></p>
        <div class="kpis"><div class="kpi"><b>${Store.streak()}</b><span>ngày liên tiếp</span></div><div class="kpi"><b>${Store.today().xp}/${st.goal}</b><span>XP hôm nay</span></div></div>
        ${again.length ? `<h3>Từ cần chú ý</h3><ul class="mini-list">${again.map(w => `<li><span lang="ja">${ruby(w.jp, w.kana)}</span><span>${esc(w.vi)}</span>${sayBtn(w.jp, '', 'icon-btn sm')}</li>`).join('')}</ul>` : ''}
        <div class="row center"><a class="btn" href="#/study/${encodeURIComponent(key)}/more/${Date.now()}">Học tiếp</a><a class="btn ghost" href="#/quiz">Kiểm tra nhanh</a><a class="btn ghost" href="#/home">Về trang chủ</a></div></div>`;
    }
    function onKey(e) {
      if (!document.body.contains(stage) || e.target.matches('input,select,textarea')) { if (!document.body.contains(stage)) document.removeEventListener('keydown', onKey); return; }
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
      else if (flipped && /^[1-4]$/.test(e.key)) rate(+e.key - 1);
      else if (e.key === 'r' || e.key === 'R') play();
      else if ((e.key === 'z' || e.key === 'Z') && history.length) undo();
    }
    document.addEventListener('keydown', onKey);
    show();
  },
};

Views.words = {
  title: 'Từ vựng',
  back: 'learn',
  state: { q: '', lv: 'N5', topic: '', limit: 60 },
  render(main, args = []) {
    const { icon, esc, ruby, sayBtn } = UI;
    const S = this.state;
    const TABS = ['N5', 'N4', 'N3', 'N2', 'N1', 'topic', 'star'];
    if (TABS.includes(args[0]) && args[0] !== S.lv) { S.lv = args[0]; S.limit = 60; }
    const topics = DB.CATS.filter(c => c.group === 'topic' && DB.words.some(w => w.cat === c.key)).map(c => c.key)
      .concat([...new Set(DB.words.map(w => w.cat))].filter(c => DB.cat(c).group === 'custom'));
    const inTab = (w, t = S.lv) => t === 'star' ? !!Store.s.stars[w.id] : t === 'topic' ? (S.topic ? w.cat === S.topic : topics.includes(w.cat)) : w.cat === t;
    const cnt = t => { let n = 0, l = 0; for (const w of DB.words) if (inTab(w, t)) { n++; if (Store.card(w.id)) l++; } return [l, n]; };
    const label = t => t === 'topic' ? 'Chủ đề' : t === 'star' ? '⭐' : t;
    const tabHtml = TABS.map(t => { const [l, n] = cnt(t); return `<a href="#/words/${t}" class="${t === S.lv ? 'on' : ''}">${label(t)}<small>${t === 'star' ? n : l + '/' + UI.fmt(n)}</small></a>`; }).join('');
    const lvl = /^N[1-5]$/.test(S.lv), c = lvl ? DB.cat(S.lv) : null;
    main.innerHTML = `
      <div class="tabs scroll">${tabHtml}</div>
      <div class="searchbar">${icon('search')}<input id="q" type="search" placeholder="Tìm: 確認 / かくにん / kakunin / kiem tra…" value="${esc(S.q)}" autocomplete="off"></div>
      ${S.lv === 'topic' ? `<div class="chips wrap topic-chips"><button class="chip-btn ${!S.topic ? 'on' : ''}" data-topic="">Tất cả</button>${topics.map(t => `<button class="chip-btn ${S.topic === t ? 'on' : ''}" data-topic="${esc(t)}">${esc(DB.cat(t).icon + ' ' + DB.cat(t).short)}</button>`).join('')}</div>` : ''}
      ${lvl ? `<div class="lv-head card" style="--c:${c.color}"><span class="lv-ic">${esc(c.icon)}</span><div><b>${esc(c.label)}</b><small>${esc(c.desc)}</small></div><a class="btn sm" href="#/study/cat:${S.lv}">${icon('cards')} Học thẻ</a></div>` : ''}
      ${S.lv === 'topic' && S.topic ? `<p class="row-between"><span class="muted small">${esc(DB.cat(S.topic).desc || '')}</span><a class="btn sm" href="#/study/cat:${encodeURIComponent(S.topic)}">${icon('cards')} Học thẻ</a></p>` : ''}
      <div id="list" class="word-list"></div>`;
    const list = main.querySelector('#list');
    const norm = s => String(s).toLowerCase().normalize('NFKC');
    const draw = () => {
      const q = S.q.trim(), hit = UI.matcher(q);
      const rows = DB.words.filter(w => q ? !w.kanji && DB.cat(w.cat).group !== 'kana' && hit(w.jp, w.kana, w.vi, w.ex) : inTab(w));
      list.innerHTML = (q ? `<p class="muted small">Tìm thấy ${rows.length} từ trong tất cả các cấp độ</p>` : '') + rows.slice(0, S.limit).map(w => {
        const cd = Store.card(w.id), state = !cd ? '' : Store.mastered(w.id) ? '<span class="dot m" title="Thuộc lâu"></span>' : '<span class="dot l" title="Đang học"></span>';
        return `<details class="word" style="--c:${DB.cat(w.cat).color}"><summary>
          <span class="w-jp" lang="ja">${ruby(w.jp, w.kana)}</span><span class="w-vi">${esc(w.vi)}</span>${state}
          ${sayBtn(w.jp, '', 'icon-btn sm')}<button class="icon-btn sm star ${Store.s.stars[w.id] ? 'on' : ''}" data-star="${esc(w.id)}" aria-label="Đánh dấu">${icon('star')}</button></summary>
          <div class="w-more">${w.kana && w.kana !== w.jp ? `<p lang="ja" class="muted">${esc(w.kana)}</p>` : ''}${w.ex ? `<p lang="ja">${esc(w.ex)} ${w.phrase ? '' : sayBtn(w.ex, '', 'icon-btn sm')}</p>` : ''}${w.tr ? `<p class="muted">${esc(w.tr)}</p>` : ''}<p>${UI.chip(w.cat)}</p></div></details>`;
      }).join('') + (rows.length > S.limit ? `<button class="btn ghost wide" id="moreW">Xem thêm (${rows.length - S.limit})</button>` : '') || `<p class="empty-txt">${S.lv === 'star' ? 'Chưa có từ đã lưu. Hãy thêm từ bạn muốn ghi nhớ (chạm ⭐).' : 'Chưa có nội dung ở đây.'}</p>`;
      list.querySelector('#moreW')?.addEventListener('click', () => { S.limit += 60; draw(); });
    };
    list.addEventListener('click', e => { const b = e.target.closest('[data-star]'); if (!b) return; e.preventDefault(); b.classList.toggle('on', Store.toggleStar(b.dataset.star)); });
    main.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => { S.topic = b.dataset.topic; S.limit = 60; this.render(main, [S.lv]); });
    let t; main.querySelector('#q').oninput = e => { clearTimeout(t); t = setTimeout(() => { S.q = e.target.value; S.limit = 60; draw(); }, 150); };
    draw();
  },
};
