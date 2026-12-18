'use strict';
/* Journey 1.1: bài đánh giá mốc (ngày 30/60/90/120/150/180), phân tích kỹ năng, huy hiệu, thời gian học, học bù.
   Câu hỏi chỉ tạo từ học liệu có sẵn (thẻ, mẫu ngữ pháp, bài đọc/nghe nội bộ). Không phải đề JLPT, không quy đổi điểm. */
const JourneyAssess = (() => {
  const MILESTONES = [30, 60, 90, 120, 150, 180];
  const MINUTES = 30;
  const SECTIONS = [
    { key: 'reading', jp: '漢字読み', vi: 'Cách đọc Kanji', n: 6, skill: 'kanji' },
    { key: 'write', jp: '表記', vi: 'Viết bằng Kanji', n: 5, skill: 'kanji' },
    { key: 'kanji', jp: '漢字', vi: 'Nghĩa chữ Hán', n: 5, skill: 'kanji' },
    { key: 'meaning', jp: '語彙', vi: 'Nghĩa từ vựng', n: 8, skill: 'vocab' },
    { key: 'gcloze', jp: '文法', vi: 'Ngữ pháp điền chỗ trống', n: 8, skill: 'grammar' },
    { key: 'dokkai', jp: '読解', vi: 'Đọc hiểu', n: 2, skill: 'reading', passages: true },
    { key: 'choukai', jp: '聴解', vi: 'Nghe hiểu', n: 2, skill: 'listening', passages: true },
  ];
  const SKILLS = [
    ['vocab', 'Từ vựng', 'cards', 'jstudy/hard'],
    ['kanji', 'Kanji', 'book', 'kanji'],
    ['grammar', 'Ngữ pháp', 'grammar', 'grammar'],
    ['reading', 'Đọc hiểu', 'book', null],
    ['listening', 'Nghe hiểu', 'ear', null],
  ];
  const E = s => UI.esc(s);
  const uniq = a => [...new Set(a)];
  const state = () => { const j = Journey.state(); for (const k of ['milestones', 'time']) if (!j[k] || typeof j[k] !== 'object' || Array.isArray(j[k])) j[k] = {}; return j; };

  /* Phạm vi kiến thức của một mốc: ngày 30 = chặng 1, …, ngày 150 = chặng 5, ngày 180 = tổng ôn chặng 1–5. */
  function scope(day) {
    const st = day >= 180 ? null : Math.ceil(day / 30);
    const ds = Journey.days.filter(d => st ? d.stage === st : d.stage <= 5);
    return { stage: st, stages: st ? [st] : [1, 2, 3, 4, 5], words: uniq(ds.flatMap(d => d.wordIds)), kanji: uniq(ds.flatMap(d => d.kanjiIds)), grammar: uniq(ds.flatMap(d => d.grammarIds)) };
  }
  // Ưu tiên thẻ người học đã gặp; nếu chưa đủ thì dùng toàn bộ phạm vi (bài đánh giá đầu vào/cuối chặng).
  const prefer = (ws, n) => { const seen = ws.filter(w => !Store.isNew(w.id)); return seen.length >= n * 2 ? seen : ws; };
  function wordQ(w, type, sec) {
    const field = type === 'write' ? 'jp' : type === 'reading' ? 'kana' : 'vi';
    let src = DB.words.filter(x => x.id !== w.id && x.cat === w.cat && x[field] && x[field] !== w[field] && (type !== 'reading' || x.kana !== x.jp) && (type !== 'write' || UI.hasKanji(x.jp)));
    if (type === 'write') {
      const chars = [...w.jp].filter(ch => UI.hasKanji(ch));
      const sim = src.filter(x => [...x.jp].some(ch => chars.includes(ch)) && Math.abs(x.jp.length - w.jp.length) <= 1);
      if (new Set(sim.map(x => x.jp)).size >= 3) src = sim;
    }
    const others = uniq(UI.sample(src, 10).map(x => x[field])).filter(v => v !== w[field]).slice(0, 3);
    if (others.length < 2) return null;
    const opts = UI.shuffle([w[field], ...others]);
    const prompt = type === 'write' ? `<p class="eyebrow">Chọn cách viết bằng chữ Hán</p><p class="q-jp" lang="ja">${E(w.kana)}</p>`
      : type === 'reading' ? `<p class="eyebrow">Chọn cách đọc đúng</p><p class="q-jp" lang="ja">${E(w.jp)}</p>`
      : w.kanji ? `<p class="eyebrow">Chọn nghĩa của chữ Hán</p><p class="q-jp kbig-q" lang="ja">${E(w.jp)}</p>`
      : `<p class="eyebrow">Chọn nghĩa đúng</p><p class="q-jp" lang="ja">${E(w.jp)}</p>`;
    return { prompt, say: w.kanji ? (w.kana || w.jp) : w.jp, answer: w[field], opts, id: w.id, w, sec, type: type === 'write' || type === 'reading' ? type : 'meaning' };
  }
  function grammarQs(sc, sec) {
    const set = new Set(sc.grammar), items = Views.quiz.clozeItems(), pool = items.filter(x => set.has(x.g.id)), out = [];
    for (const x of UI.sample(pool, sec.n)) {
      const near = items.filter(y => y.frag !== x.frag && y.g.lv === x.g.lv);
      const opts = UI.shuffle([x.frag, ...uniq(UI.sample(near.length >= 3 ? near : items.filter(y => y.frag !== x.frag), 8).map(y => y.frag)).filter(f => f !== x.frag).slice(0, 3)]);
      out.push({ prompt: `<p class="eyebrow">Chọn từ thích hợp điền vào（　）</p><p class="q-jp cloze" lang="ja">${E(x.ex[0].slice(0, x.idx))}<span class="blank">（　　　）</span>${E(x.ex[0].slice(x.idx + x.frag.length))}</p>`,
        say: x.ex[0], answer: x.frag, opts, id: x.g.id, isG: true, sec, type: 'gcloze',
        fb: `<p lang="ja">${E(x.ex[0])}</p><p class="small">${E(x.ex[1])}</p><p class="small"><b lang="ja">${E(x.g.p)}</b>: ${E(x.g.m)}</p>` });
    }
    // Mẫu không tách được câu điền chỗ trống: hỏi ý nghĩa mẫu (dữ liệu thật của mẫu).
    for (const g of UI.sample(sc.grammar.map(Journey.grammar).filter(g => g && !pool.some(x => x.g.id === g.id)), sec.n - out.length)) {
      const others = uniq(UI.sample(DB.grammar.filter(x => x.lv === g.lv && x.m !== g.m), 6).map(x => x.m)).slice(0, 3);
      if (others.length < 2) continue;
      out.push({ prompt: `<p class="eyebrow">Chọn ý nghĩa của mẫu</p><p class="q-jp" lang="ja">${E(g.p)}</p>${g.ex?.[0]?.[0] ? `<p class="muted" lang="ja">${E(g.ex[0][0])}</p>` : ''}`, say: g.ex?.[0]?.[0], answer: g.m, opts: UI.shuffle([g.m, ...others]), id: g.id, isG: true, sec, type: 'grammar' });
    }
    return out;
  }
  function passageQs(sc, sec) {
    const src = sec.key === 'dokkai' ? window.JOURNEY_READINGS : window.JOURNEY_LISTENINGS, out = [];
    for (const [, title, jp, vi, qs] of UI.sample(src.filter(p => sc.stages.includes(p[0])), sec.n)) {
      for (const [q, opts, correct, explain] of qs) {
        const head = sec.key === 'dokkai'
          ? `<p class="eyebrow">${E(title)}</p><div class="j-passage" lang="ja">${E(jp)}</div>`
          : `<p class="eyebrow">${E(title)} · nghe rồi trả lời</p><button class="listen-btn" data-say="${E(jp)}" aria-label="Nghe lại">${UI.icon('vol')}</button>`;
        out.push({ prompt: head + `<p class="q-jp" lang="ja">${E(q)}</p>`, answer: opts[correct], opts: [...opts], sec, type: sec.key === 'choukai' ? 'listen' : 'dokkai', say: sec.key === 'choukai' ? jp : undefined,
          fb: `<p>${E(explain)}</p><details><summary>Bản chữ & dịch</summary><p lang="ja">${E(jp)}</p><p class="small">${E(vi)}</p></details>` });
      }
    }
    return out;
  }
  function build(day) {
    const sc = scope(day), qs = [];
    const ws = Journey.words(sc.words).filter(w => !w.kanji && !w.phrase), ks = Journey.words(sc.kanji);
    const kanjiWords = ws.filter(w => UI.hasKanji(w.jp) && w.kana && w.kana !== w.jp);
    for (const sec of SECTIONS) {
      let part = [];
      if (sec.key === 'reading' || sec.key === 'write') part = UI.sample(prefer(kanjiWords, sec.n), sec.n * 2).map(w => wordQ(w, sec.key, sec));
      else if (sec.key === 'kanji') part = UI.sample(prefer(ks, sec.n), sec.n * 2).map(w => wordQ(w, 'meaning', sec));
      else if (sec.key === 'meaning') part = UI.sample(prefer(ws, sec.n), sec.n * 2).map(w => wordQ(w, 'meaning', sec));
      else if (sec.key === 'gcloze') part = grammarQs(sc, sec);
      else part = passageQs(sc, sec);
      qs.push(...part.filter(Boolean).slice(0, sec.passages ? 99 : sec.n));
    }
    return qs;
  }

  function finish(day, log) {
    const j = state(), secs = {};
    for (const r of log) { const k = r.q.sec.key; (secs[k] ||= { ok: 0, n: 0 }).n++; if (r.right) secs[k].ok++; if (!r.right && r.q.w) { j.wrong[r.q.w.id] = (j.wrong[r.q.w.id] || 0) + 1; const c = Store.card(r.q.w.id); if (c) c.due = Math.min(c.due, Date.now()); } }
    const ok = log.filter(r => r.right).length, total = log.length, pct = total ? Math.round(ok / total * 100) : 0;
    const prev = j.milestones[day], rec = { pct, ok, total, secs, at: Date.now(), best: Math.max(pct, prev?.best || 0), tries: (prev?.tries || 0) + 1 };
    j.milestones[day] = rec; Store.addXP(ok); Store.save(true); App.refreshStats();
    return rec;
  }

  /* Phân tích kỹ năng: gộp mọi kết quả kiểm tra nội bộ đã lưu (bài ngày, tuần, đọc/nghe, đánh giá mốc) và trạng thái SRS. */
  function skills() {
    const j = state(), acc = Object.fromEntries(SKILLS.map(([k]) => [k, { ok: 0, n: 0 }]));
    const add = (k, ok, n) => { if (n > 0) { acc[k].ok += ok; acc[k].n += n; } };
    for (const row of Object.values(j.scores || {})) {
      if (row.quiz) add('vocab', row.quiz.correct, row.quiz.total);
      if (row.reading) add('reading', row.reading.correct, row.reading.total);
      if (row.listening) add('listening', row.listening.correct, row.listening.total);
    }
    for (const w of Object.values(j.weeklyScores || {})) add('vocab', w.correct, w.total);
    for (const m of Object.values(j.milestones)) for (const s of SECTIONS) if (m.secs?.[s.key]) add(s.skill, m.secs[s.key].ok, m.secs[s.key].n);
    const kan = [...Journey.allIds].map(Journey.card).filter(w => w?.kanji && !Store.isNew(w.id));
    const kRetain = kan.length ? Math.round(kan.filter(w => (Store.card(w.id).lapses || 0) === 0).length / kan.length * 100) : null;
    const gAll = uniq(Journey.days.flatMap(d => d.grammarIds)), gDone = gAll.filter(id => Store.s.done[id]).length;
    return SKILLS.map(([key, label, icon, link]) => {
      const a = acc[key], pct = a.n ? Math.round(a.ok / a.n * 100) : null;
      const extra = key === 'kanji' && kRetain != null ? `nhớ không quên ${kRetain}% trong ${kan.length} chữ đã học` : key === 'grammar' ? `đã xác nhận ${gDone}/${gAll.length} mẫu của lộ trình` : '';
      return { key, label, icon, link: link || (key === 'reading' ? 'jreading/' + Journey.current().day : 'jlisten/' + Journey.current().day), pct, n: a.n, extra };
    });
  }

  /* Thời gian học: chỉ đếm khi app đang mở, đang hiện và có thao tác trong 90 giây gần nhất. */
  let lastInput = Date.now();
  function start() {
    for (const ev of ['pointerdown', 'keydown', 'touchstart', 'scroll']) addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true, capture: true });
    setInterval(() => {
      if (document.hidden || Date.now() - lastInput > 90e3) return;
      const t = state().time, k = Store.dayKey(); t[k] = (t[k] || 0) + 20; Store.save();
    }, 20e3);
  }
  const minutes = k => Math.round((state().time[k] || 0) / 60);
  const week = () => [...Array(7)].map((_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); return minutes(Store.dayKey(x)); });

  /* Học bù: số ngày từ lần học gần nhất (có XP) đến hôm nay, không tính hôm nay. */
  function gap() {
    const keys = Object.keys(Store.s.days || {}).filter(k => (Store.s.days[k]?.xp || 0) > 0 && k < Store.dayKey()).sort();
    if (!keys.length || (Store.s.days[Store.dayKey()]?.xp || 0) > 0) return 0;
    const last = new Date(keys[keys.length - 1] + 'T00:00:00'), now = new Date(Store.dayKey() + 'T00:00:00');
    return Math.round((now - last) / 864e5) - 1;
  }

  function badges() {
    const j = state(), learned = DB.words.filter(w => !Store.isNew(w.id)).length, mastered = DB.words.filter(w => Store.mastered(w.id)).length;
    const done = Journey.progress(), streakBest = Math.max(Store.streak(), j.bestStreak || 0); if (streakBest > (j.bestStreak || 0)) { j.bestStreak = streakBest; }
    const totalMin = Math.round(Object.values(j.time).reduce((a, b) => a + b, 0) / 60), weeks = Object.values(j.weeklyScores || {}).filter(s => s.pct >= 80).length;
    const ms = d => (j.milestones[d]?.best || 0) >= 80;
    return [
      ['🌱', 'Bước đầu tiên', 'Hoàn thành ngày 1', !!j.complete[1]],
      ['🔥', 'Chuỗi 3 ngày', 'Học 3 ngày liên tục', streakBest >= 3],
      ['🔥', 'Chuỗi 7 ngày', 'Học 7 ngày liên tục', streakBest >= 7],
      ['🏮', 'Chuỗi 30 ngày', 'Học 30 ngày liên tục', streakBest >= 30],
      ['📚', '100 thẻ', 'Đã tự chấm 100 thẻ', learned >= 100],
      ['📚', '1.000 thẻ', 'Đã tự chấm 1.000 thẻ', learned >= 1000],
      ['🧠', 'Nhớ lâu 100', '100 thẻ có khoảng ôn ≥21 ngày', mastered >= 100],
      ['⏱', '10 giờ học', 'Tổng thời gian học trong app', totalMin >= 600],
      ['📅', 'Ôn tuần đạt', 'Kiểm tra tuần ≥80%', weeks >= 1],
      ...MILESTONES.map(d => ['🏅', 'Mốc ngày ' + d, 'Đánh giá ngày ' + d + ' đạt ≥80%', ms(d)]),
      ['🗻', 'Về đích', 'Hoàn thành 180 ngày', done >= 180],
    ];
  }
  return { MILESTONES, MINUTES, SECTIONS, state, scope, build, finish, skills, start, minutes, week, gap, badges };
})();

/* ---------- Màn hình đánh giá mốc ---------- */
Views.jmilestone = {
  title: a => a[0] ? 'Đánh giá ngày ' + a[0] : 'Đánh giá giai đoạn',
  back: a => a[0] ? 'jmilestone' : 'journey',
  render(main, args) {
    const { E, I, btn, bar } = JV, A = JourneyAssess, j = A.state(), prog = Journey.progress();
    const day = A.MILESTONES.includes(+args[0]) ? +args[0] : null;
    if (!day) {
      main.innerHTML = '<section class="card j-focus"><span class="j-label">定期評価</span><h2>Đánh giá sau mỗi giai đoạn</h2><p class="muted">Ngày 30/60/90 kiểm tra N5–N4, N3 nền tảng, N3 nâng cao; ngày 120/150 kiểm tra N2 nền tảng và N2 ứng dụng; ngày 180 tổng ôn. Mục tiêu nội bộ 80%. Điểm không quy đổi thành điểm JLPT.</p></section><div class="j-mlist">' +
        A.MILESTONES.map(d => { const r = j.milestones[d], st = d >= 180 ? 'Tổng ôn chặng 1–5' : Journey.stages[d / 30 - 1].title;
          return '<a class="j-mitem card" href="#/jmilestone/' + d + '"><span class="j-mday ' + ((r?.best || 0) >= 80 ? 'ok' : '') + '">' + ((r?.best || 0) >= 80 ? '✓' : d) + '</span><span><b>Ngày ' + d + ' · ' + E(st) + '</b><small>' + (r ? 'Cao nhất ' + r.best + '% · lần gần nhất ' + r.pct + '% · ' + r.tries + ' lần' : prog >= d - 1 ? 'Sẵn sàng làm bài' : 'Mở khi học tới ngày ' + d + ' (có thể làm thử trước)') + '</small>' + (r ? bar(r.best, 100) : '') + '</span>' + I('next') + '</a>'; }).join('') + '</div>';
      return;
    }
    const sc = A.scope(day), r = j.milestones[day];
    main.innerHTML = '<section class="card j-focus"><span class="j-label">Ngày ' + day + ' · ' + A.MINUTES + ' phút</span><h2>' + E(day >= 180 ? 'Tổng ôn N5 → N2' : Journey.stages[day / 30 - 1].title) + '</h2>' +
      '<p class="muted">Phạm vi: ' + UI.fmt(sc.words.length) + ' từ · ' + UI.fmt(sc.kanji.length) + ' Kanji · ' + sc.grammar.length + ' mẫu ngữ pháp · bài đọc/nghe chặng ' + sc.stages.join(', ') + '. Ưu tiên thẻ bạn đã học.</p>' +
      '<ul class="j-secs">' + A.SECTIONS.map(s => '<li><b lang="ja">' + s.jp + '</b> ' + E(s.vi) + (r?.secs?.[s.key] ? ' <small class="muted">· lần trước ' + r.secs[s.key].ok + '/' + r.secs[s.key].n + '</small>' : '') + '</li>').join('') + '</ul>' +
      (prog < day - 1 ? '<p class="small j-warn">Bạn mới hoàn thành ' + prog + ' ngày. Có thể làm thử để biết điểm xuất phát; kết quả vẫn được lưu.</p>' : '') +
      '<button class="btn lg wide" id="mstart">' + I('play') + ' Bắt đầu đánh giá</button>' + (r ? '<p class="small muted center">Cao nhất ' + r.best + '% · đã làm ' + r.tries + ' lần</p>' : '') + '</section>';
    main.querySelector('#mstart').onclick = () => {
      const qs = A.build(day);
      if (qs.length < 10) { UI.toast('Chưa đủ dữ liệu để tạo bài đánh giá'); return; }
      Views.quiz.run(main, { qs, timeLimit: A.MINUTES * 60, onDone: (ok, total, log) => this.result(main, day, A.finish(day, log), log) });
    };
  },
  result(main, day, rec, log) {
    const { E, btn } = JV, A = JourneyAssess;
    const rows = A.SECTIONS.filter(s => rec.secs[s.key]).map(s => { const x = rec.secs[s.key], p = Math.round(x.ok / x.n * 100); return { s, x, p }; });
    const weak = rows.filter(r => r.p < 80).sort((a, b) => a.p - b.p);
    const tip = { reading: ['kanji', 'Ôn Kanji'], write: ['kanji', 'Ôn Kanji'], kanji: ['kanji', 'Ôn Kanji'], meaning: ['jstudy/hard', 'Ôn từ hay quên'], gcloze: ['grammar', 'Xem lại ngữ pháp'], dokkai: ['jreading/' + Journey.current().day, 'Luyện đọc'], choukai: ['jlisten/' + Journey.current().day, 'Luyện nghe'] };
    if (rec.pct >= 80) UI.confetti(80);
    main.innerHTML = '<section class="card finish">' + JV.mast() + '<h2>' + rec.ok + '/' + rec.total + ' câu · ' + rec.pct + '%</h2><p>' + (rec.pct >= 80 ? 'Đạt mục tiêu nội bộ 80%. Giai đoạn này đã vững, tiếp tục nhé!' : 'Chưa đạt 80%. Dùng ngày dự phòng để ôn phần yếu bên dưới rồi làm lại.') + '</p>' +
      '<div class="exam-break">' + rows.map(({ s, x, p }) => '<div class="eb-row"><span><b lang="ja">' + s.jp + '</b> <small class="muted">' + E(s.vi) + '</small></span><i><u style="width:' + p + '%" class="' + (p >= 80 ? 'ok' : 'low') + '"></u></i><span>' + x.ok + '/' + x.n + '</span></div>').join('') + '</div>' +
      (weak.length ? '<h3>Gợi ý ôn tập</h3><div class="j-actions">' + uniqBy(weak.map(w => tip[w.s.key]), t => t[0]).map(([p, l]) => btn(p, l, 'ghost')).join('') + '</div>' : '') +
      '<p class="small muted">Từ trả lời sai đã được đưa vào “Từ hay quên” và lịch ôn đến hạn. Điểm nội bộ, không phải điểm JLPT.</p>' +
      '<div class="j-actions">' + btn('jmilestone/' + day, 'Làm lại') + btn('progress', 'Xem phân tích kỹ năng', 'ghost') + '</div></section>' +
      (log.some(r => !r.right) ? '<h3 class="section-title">Câu sai</h3><div class="card review-list">' + log.filter(r => !r.right).map(r => '<div class="rv"><small class="muted" lang="ja">' + E(r.q.sec.jp) + '</small><p>✅ <b lang="ja">' + E(r.q.answer) + '</b>' + (r.pick != null ? ' · Bạn chọn: <s lang="ja">' + E(r.pick) + '</s>' : ' · (hết giờ)') + '</p>' + (r.q.w ? '<p class="small"><span lang="ja">' + E(r.q.w.jp) + '</span> · ' + E(r.q.w.kana || '') + ' · ' + E(r.q.w.vi) + '</p>' : '') + '</div>').join('') + '</div>' : '');
    function uniqBy(a, f) { const seen = new Set(); return a.filter(x => x && !seen.has(f(x)) && seen.add(f(x))); }
  }
};

/* ---------- Ghép vào các màn hình có sẵn ---------- */
{
  const dayRender = Views.day.render;
  Views.day.render = function (main, args) {
    dayRender.call(this, main, args);
    const d = Journey.day(args[0]);
    if (!JourneyAssess.MILESTONES.includes(d.day)) return;
    const r = JourneyAssess.state().milestones[d.day], card = main.querySelector('.j-task-card');
    card?.insertAdjacentHTML('afterend', '<a class="j-milestone-cta card" href="#/jmilestone/' + d.day + '"><span class="j-mday ' + ((r?.best || 0) >= 80 ? 'ok' : '') + '">🏅</span><span><b>Bài đánh giá giai đoạn · ngày ' + d.day + '</b><small>' + (r ? 'Cao nhất ' + r.best + '% · mục tiêu 80%' : JourneyAssess.MINUTES + ' phút · Kanji, từ vựng, ngữ pháp, đọc, nghe · mục tiêu 80%') + '</small></span>' + UI.icon('next') + '</a>');
  };

  const homeRender = Views.home.render;
  Views.home.render = function (main, args) {
    homeRender.call(this, main, args);
    const A = JourneyAssess, gap = A.gap(), due = Journey.due().length, mins = A.minutes(Store.dayKey()), d = Journey.current();
    if (gap >= 2) main.querySelector('.jhero')?.insertAdjacentHTML('afterend', '<section class="card j-comeback">' + JV.mast() + '<div><b>おかえりなさい！ Chào mừng bạn quay lại.</b><p class="small">Bạn đã nghỉ ' + gap + ' ngày. Không sao cả, tiến độ vẫn được giữ. ' + (due ? 'Bắt đầu nhẹ: ôn ' + Math.min(due, 30) + ' thẻ đến hạn (khoảng ' + Math.max(5, Math.round(Math.min(due, 30) * 0.4)) + ' phút) rồi tiếp tục ngày ' + d.day + '.' : 'Không có thẻ đến hạn, hãy tiếp tục ngày ' + d.day + ' với 10 phút đầu tiên.') + '</p><div class="j-actions">' + (due ? JV.btn('jstudy/due', 'Ôn nhẹ trước') : '') + JV.btn('day/' + d.day, 'Tiếp tục ngày ' + d.day, 'ghost') + '</div></div></section>');
    main.querySelector('.j-stats')?.insertAdjacentHTML('afterend', '<p class="small muted j-time">⏱ Hôm nay đã học ' + mins + ' phút · ' + (d.minutes ? 'gợi ý ' + d.minutes + ' phút' : '') + '</p>');
    // Cột mốc trên trang chủ dẫn tới bài đánh giá tương ứng.
    main.querySelectorAll('.j-mstone-list > span').forEach(el => {
      const day = +((el.querySelector('small')?.textContent || '').match(/\d+/) || [])[0];
      if (A.MILESTONES.includes(day)) { const a = document.createElement('a'); a.href = '#/jmilestone/' + day; a.className = el.className; a.innerHTML = el.innerHTML; if ((A.state().milestones[day]?.best || 0) >= 80) a.classList.add('assessed'); el.replaceWith(a); }
    });
  };

  const progressRender = Views.progress.render;
  Views.progress.render = function (main, args) {
    progressRender.call(this, main, args);
    const A = JourneyAssess, sk = A.skills(), wk = A.week(), mx = Math.max(30, ...wk), labels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const rated = sk.filter(s => s.n >= 5).sort((a, b) => a.pct - b.pct), weakest = rated[0];
    const bd = A.badges(), got = bd.filter(b => b[3]).length;
    main.insertAdjacentHTML('afterbegin',
      '<section class="card j-skills"><h3>' + UI.icon('target') + ' Phân tích kỹ năng</h3><p class="small muted">Tổng hợp từ bài kiểm tra ngày, tuần, đọc/nghe và đánh giá giai đoạn. Điểm nội bộ, không phải điểm JLPT.</p>' +
      sk.map(s => '<a class="j-skill" href="#/' + s.link + '"><span><b>' + s.label + '</b><small>' + (s.n ? s.n + ' câu đã làm' : 'Chưa có dữ liệu') + (s.extra ? ' · ' + s.extra : '') + '</small></span><i><u style="width:' + (s.pct ?? 0) + '%" class="' + ((s.pct ?? 0) >= 80 ? 'ok' : 'low') + '"></u></i><em>' + (s.pct == null ? '—' : s.pct + '%') + '</em></a>').join('') +
      (weakest && weakest.pct < 80 ? '<p class="j-tip">💡 Kỹ năng cần ưu tiên: <b>' + weakest.label + '</b> (' + weakest.pct + '%). Dành thêm 10–15 phút mỗi ngày cho phần này.</p>' : '') +
      '<div class="j-actions">' + JV.btn('jmilestone', '🏅 Đánh giá giai đoạn', 'ghost') + '</div></section>' +
      '<section class="card j-timecard"><h3>⏱ Thời gian học 7 ngày</h3><div class="j-tbars">' + wk.map((m, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); return '<div><i style="height:' + Math.round(m / mx * 100) + '%"></i><small>' + m + '′</small><span>' + labels[x.getDay()] + '</span></div>'; }).join('') + '</div><p class="small muted">Tổng tuần: ' + wk.reduce((a, b) => a + b, 0) + ' phút. Chỉ tính khi app đang mở và bạn đang thao tác.</p></section>' +
      '<section class="card"><h3>🏅 Huy hiệu ' + got + '/' + bd.length + '</h3><div class="j-badges">' + bd.map(([ic, name, desc, ok]) => '<div class="j-badge ' + (ok ? 'on' : '') + '" title="' + UI.esc(desc) + '"><span>' + ic + '</span><b>' + UI.esc(name) + '</b><small>' + UI.esc(desc) + '</small></div>').join('') + '</div></section>');
    Store.save();
  };

  const examRender = Views.exam.render;
  Views.exam.render = function (main, args) {
    examRender.call(this, main, args);
    main.insertAdjacentHTML('afterbegin', '<a class="j-milestone-cta card" href="#/jmilestone"><span class="j-mday">🏅</span><span><b>Đánh giá theo lộ trình 180 ngày</b><small>Ngày 30/60/90/120/150/180 · bám đúng phạm vi đã học · mục tiêu 80%</small></span>' + UI.icon('next') + '</a>');
  };
}
