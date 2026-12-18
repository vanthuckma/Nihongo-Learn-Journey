'use strict';
/* Ngữ pháp, Phát âm, Kiểm tra. */
const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1', 'Chủ đề'];

Views.grammar = {
  title: 'Ngữ pháp',
  back: 'learn',
  q: '',
  render(main, args) {
    const { esc, icon, sayBtn } = UI;
    const lv = LEVELS.includes(args[0]) ? args[0] : (this.lv || 'N5'); this.lv = lv;
    const focusId = args[1];
    const count = l => DB.grammar.filter(g => g.lv === l).length;
    const doneN = l => DB.grammar.filter(g => g.lv === l && Store.s.done[g.id]).length;
    main.innerHTML = `
      <div class="tabs scroll">${LEVELS.filter(count).map(l => `<a href="#/grammar/${l}" class="${l === lv ? 'on' : ''}">${l}<small>${doneN(l)}/${count(l)}</small></a>`).join('')}</div>
      <div class="searchbar">${icon('search')}<input id="gq" type="search" placeholder="Tìm mẫu ngữ pháp hoặc nghĩa…" value="${esc(this.q)}"></div>
      <div id="glist" class="glist"></div>`;
    const list = main.querySelector('#glist');
    const draw = () => {
      const q = this.q.trim(), hit = UI.matcher(q);
      const items = DB.grammar.filter(g => q ? hit(g.p, g.m, g.n, g.f) : g.lv === lv);
      list.innerHTML = items.map((g, i) => `<details class="gcard ${Store.s.done[g.id] ? 'done' : ''}" id="${g.id}" ${g.id === focusId ? 'open' : ''}>
        <summary><span class="gnum">${q ? esc(g.lv) : i + 1}</span><span class="gp" lang="ja">${esc(g.p)}</span><span class="gm">${esc(g.m)}</span>${Store.s.done[g.id] ? `<span class="gok">${icon('check')}</span>` : ''}</summary>
        <div class="gbody">
          ${g.f ? `<p class="gform"><b>Cấu trúc</b> <span lang="ja">${esc(g.f)}</span></p>` : ''}
          ${g.n ? `<p class="gnote">💡 ${esc(g.n)}</p>` : ''}
          ${g.tag && g.tag !== g.lv ? `<p>${UI.chip(g.tag)}</p>` : ''}
          <ul class="gex">${g.ex.map(([j, v]) => `<li><p lang="ja">${esc(j)} ${sayBtn(j, '', 'icon-btn sm')}</p><small>${esc(v)}</small></li>`).join('')}</ul>
          <button class="btn sm ${Store.s.done[g.id] ? 'ghost' : ''}" data-done="${g.id}">${Store.s.done[g.id] ? '✓ Đã hiểu — bỏ đánh dấu' : 'Đánh dấu đã hiểu (+5 XP)'}</button>
        </div></details>`).join('') || '<p class="empty-txt">Không tìm thấy.</p>';
    };
    list.addEventListener('click', e => {
      const b = e.target.closest('[data-done]'); if (!b) return;
      const id = b.dataset.done, was = !!Store.s.done[id]; Store.markDone(id, !was);
      if (!was) { Store.addXP(5); UI.toast('+5 XP · ' + UI.cheer()); App.refreshStats(); }
      const open = id; draw(); const el = document.getElementById(open); if (el) el.open = true;
    });
    let t; main.querySelector('#gq').oninput = e => { clearTimeout(t); t = setTimeout(() => { this.q = e.target.value; draw(); }, 150); };
    draw();
    if (focusId) setTimeout(() => document.getElementById(focusId)?.scrollIntoView({ block: 'center' }), 50);
  },
};

/* ---------------- Phát âm ---------------- */
const PRON = {
  gojuon: [['あいうえお', 'a i u e o'], ['かきくけこ', 'ka ki ku ke ko'], ['さしすせそ', 'sa shi su se so'], ['たちつてと', 'ta chi tsu te to'], ['なにぬねの', 'na ni nu ne no'], ['はひふへほ', 'ha hi fu he ho'], ['まみむめも', 'ma mi mu me mo'], ['や・ゆ・よ', 'ya - yu - yo'], ['らりるれろ', 'ra ri ru re ro'], ['わ・・・を', 'wa - - - wo'], ['ん・・・・', 'n - - - -']],
  dakuten: [['がぎぐげご', 'ga gi gu ge go'], ['ざじずぜぞ', 'za ji zu ze zo'], ['だぢづでど', 'da ji zu de do'], ['ばびぶべぼ', 'ba bi bu be bo'], ['ぱぴぷぺぽ', 'pa pi pu pe po']],
  youon: [['きゃきゅきょ', 'kya kyu kyo'], ['しゃしゅしょ', 'sha shu sho'], ['ちゃちゅちょ', 'cha chu cho'], ['にゃにゅにょ', 'nya nyu nyo'], ['ひゃひゅひょ', 'hya hyu hyo'], ['みゃみゅみょ', 'mya myu myo'], ['りゃりゅりょ', 'rya ryu ryo'], ['ぎゃぎゅぎょ', 'gya gyu gyo'], ['じゃじゅじょ', 'ja ju jo'], ['びゃびゅびょ', 'bya byu byo'], ['ぴゃぴゅぴょ', 'pya pyu pyo']],
  extra: [['ファフィフェフォ', 'fa fi fe fo'], ['ティディトゥドゥ', 'ti di tu du'], ['ウィウェウォヴァ', 'wi we wo va'], ['シェジェチェ', 'she je che']],
  rules: [
    { t: 'Trường âm (長音) — kéo dài gấp đôi', d: 'Nguyên âm dài phải giữ đủ 2 nhịp. Đọc ngắn sẽ thành từ khác nghĩa. Katakana dùng dấu ー.', p: [['おばさん', 'cô, dì (3 nhịp)'], ['おばあさん', 'bà (4 nhịp)'], ['ゆき', 'tuyết'], ['ゆうき', 'dũng khí'], ['ビル', 'tòa nhà'], ['ビール', 'bia']] },
    { t: 'Âm ngắt (促音 っ) — dừng 1 nhịp', d: 'っ nhỏ không đọc thành tiếng mà là một khoảng ngừng đúng 1 nhịp trước phụ âm sau.', p: [['きて', 'hãy đến'], ['きって', 'tem thư'], ['さか', 'con dốc'], ['さっか', 'tác giả'], ['いて', 'ở (thể て)'], ['いって', 'đi (thể て)']] },
    { t: 'Âm mũi ん (撥音) — cũng là 1 nhịp', d: 'ん đổi khẩu hình theo âm sau: m trước ま/ば/ぱ, n trước な/た/だ, ng trước か/が và cuối từ.', p: [['さんぽ', 'đi dạo (m)'], ['おんな', 'phụ nữ (n)'], ['りんご', 'táo (ng)'], ['きんえん', 'cấm hút thuốc'], ['きねん', 'kỷ niệm']] },
    { t: 'Âm ghép (拗音) — ゃゅょ nhỏ', d: 'ゃ ゅ ょ viết nhỏ ghép với chữ trước thành 1 nhịp. Viết to sẽ thành 2 nhịp, đổi nghĩa.', p: [['びょういん', 'bệnh viện'], ['びよういん', 'thẩm mỹ viện'], ['きょう', 'hôm nay'], ['きよう', 'khéo tay'], ['じゅう', 'mười'], ['じゆう', 'tự do']] },
    { t: 'Nguyên âm câm (母音の無声化)', d: 'i và u nằm giữa các phụ âm vô thanh (k, s, t, h, p) hoặc cuối câu thường được nói rất nhẹ, gần như mất.', p: [['です', 'đọc gần “dés”'], ['ます', 'đọc gần “más”'], ['すき', 'đọc gần “ski”'], ['したい', 'đọc gần “shtai”'], ['ちかてつ', 'tàu điện ngầm']] },
    { t: 'Các âm khó với người Việt', d: 'つ là “ts” (không phải “chư”); ふ thổi hơi nhẹ giữa h và f; ら行 chạm đầu lưỡi nhẹ lên lợi, giữa r–l–đ; ざ/ず là “z” rung.', p: [['つくえ', 'cái bàn'], ['ふじさん', 'núi Phú Sĩ'], ['ふるい', 'cũ'], ['れいぞうこ', 'tủ lạnh'], ['ずっと', 'suốt'], ['ありがとう', 'cảm ơn']] },
    { t: 'Ngữ điệu câu (イントネーション)', d: 'Câu hỏi lên giọng ở cuối ↗; câu xác nhận/hiểu ra xuống giọng ↘. Cùng chữ nhưng nghĩa khác nhau theo ngữ điệu.', p: [['そうですか？', '↗ Vậy sao? (hỏi lại)'], ['そうですか。', '↘ À, ra vậy (đã hiểu)'], ['いいですか？', '↗ Được không?'], ['いいですね。', '↘ Hay quá nhỉ']] },
    { t: 'Trợ từ は・へ・を', d: 'Khi là trợ từ: は đọc “wa”, へ đọc “e”, を đọc “o”.', p: [['わたしはベトナム人です。', 'は = wa'], ['会社へ行きます。', 'へ = e'], ['水を飲みます。', 'を = o']] },
  ],
  pitch: [
    { w: ['はし', '箸', 1, 'đôi đũa'], v: ['はし', '橋', 2, 'cây cầu'], x: ['はし', '端', 0, 'mép, rìa'] },
    { w: ['あめ', '雨', 1, 'mưa'], v: ['あめ', '飴', 0, 'kẹo'] },
    { w: ['はな', '花', 2, 'hoa'], v: ['はな', '鼻', 0, 'mũi'] },
    { w: ['かき', '牡蠣', 1, 'hàu'], v: ['かき', '柿', 0, 'quả hồng'] },
    { w: ['さけ', '鮭', 1, 'cá hồi'], v: ['さけ', '酒', 0, 'rượu'] },
    { w: ['かみ', '神', 1, 'thần'], v: ['かみ', '紙', 2, 'giấy'] },
  ],
};
function pitchSVG(kana, n) {
  const m = []; for (const c of kana) { if (/[ゃゅょャュョ]/.test(c) && m.length) m[m.length - 1] += c; else m.push(c); }
  const L = m.length; const hi = m.map((_, i) => n === 0 ? i > 0 : n === 1 ? i === 0 : i > 0 && i < n);
  const part = n === 0; // trợ từ cao nếu 平板
  const pts = [...hi, part].map((h, i) => [18 + i * 30, h ? 10 : 30]);
  const labels = [...m, 'が'];
  return `<svg class="pitch" viewBox="0 0 ${36 + L * 30} 58" aria-hidden="true"><polyline points="${pts.map(p => p.join(',')).join(' ')}" />${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" class="${i === L ? 'pt' : ''}"/><text x="${p[0]}" y="54" class="${i === L ? 'pt' : ''}">${labels[i]}</text>`).join('')}</svg>`;
}
const PATTERN = n => n === 0 ? '平板 Bằng' : n === 1 ? '頭高 Cao đầu' : '中高/尾高 Cao giữa/cuối';

Views.pron = {
  title: 'Phát âm chuẩn',
  back: 'learn',
  render(main, args) {
    const { esc, icon, sayBtn } = UI;
    const tab = ['kana', 'rules', 'pitch', 'speak', 'voice'].includes(args[0]) ? args[0] : 'kana';
    const kata = args[1] === 'kata';
    const conv = s => kata ? s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60)) : s;
    const grid = (rows, cols) => `<div class="kana-grid" style="--cols:${cols}">${rows.map(([chars, ro]) => {
      const rs = ro.split(' '); const cs = chars.includes('ゃ') || chars.includes('ャ') || /[ァィゥェォ]/.test(chars) ? chars.match(/.[ゃゅょャュョァィゥェォ]?/g) : [...chars];
      return cs.map((c, i) => c === '・' || rs[i] === '-' ? '<span class="kana empty"></span>' : `<button class="kana" data-say="${esc(conv(c))}"><b lang="ja">${esc(conv(c))}</b><small>${rs[i] || ''}</small></button>`).join('');
    }).join('')}</div>`;
    const tabs = [['kana', 'Bảng chữ'], ['rules', 'Quy tắc'], ['pitch', 'Trọng âm'], ['speak', 'Luyện nói'], ['voice', 'Giọng đọc']];
    let body = '';
    if (tab === 'kana') body = `
      <div class="seg">${[['', 'ひらがな Hiragana'], ['kata', 'カタカナ Katakana']].map(([v, l]) => `<a class="${(v === 'kata') === kata ? 'on' : ''}" href="#/pron/kana/${v}">${l}</a>`).join('')}</div>
      <p class="muted small">Chạm vào chữ để nghe. Học xong hãy luyện bằng flashcard <a href="#/study/cat:${kata ? 'B%E1%BA%A3ng%20Katakana' : 'Hiragana'}">bộ ${kata ? 'Katakana' : 'Hiragana'}</a>.</p>
      <h3 class="section-title">Âm cơ bản (清音)</h3>${grid(PRON.gojuon, 5)}
      <h3 class="section-title">Âm đục (濁音・半濁音)</h3>${grid(PRON.dakuten, 5)}
      <h3 class="section-title">Âm ghép (拗音)</h3>${grid(PRON.youon, 3)}
      ${kata ? `<h3 class="section-title">Âm mở rộng cho từ ngoại lai</h3>${grid(PRON.extra.map(([c, r]) => [c, r]), 4)}` : ''}`;
    if (tab === 'rules') body = PRON.rules.map(r => `<section class="card rule"><h3>${esc(r.t)}</h3><p>${esc(r.d)}</p><div class="pairs">${r.p.map(([j, v]) => `<button class="pair" data-say="${esc(j)}"><b lang="ja">${esc(j)}</b><small>${esc(v)}</small>${icon('vol')}</button>`).join('')}</div></section>`).join('');
    if (tab === 'pitch') body = `<section class="card"><h3>Trọng âm cao độ (アクセント) là gì?</h3>
      <p>Tiếng Nhật không nhấn mạnh âm mà <b>lên – xuống cao độ</b> giữa các nhịp (mora). Nhịp 1 và nhịp 2 luôn khác cao độ. Có 4 kiểu chính:</p>
      <ul class="plain"><li><b>平板 (bằng)</b>: thấp → cao, trợ từ phía sau vẫn cao. VD: さかな、かいしゃ</li><li><b>頭高 (cao đầu)</b>: nhịp 1 cao rồi xuống. VD: ねこ、テレビ</li><li><b>中高 (cao giữa)</b>: lên rồi xuống trong từ. VD: たまご、あなた</li><li><b>尾高 (cao cuối)</b>: cao tới hết từ, trợ từ thì xuống. VD: いもうと、はな(花)</li></ul>
      <p class="muted small">Chấm cam = cao, chấm dưới = thấp, “が” xám = trợ từ phía sau. Giọng máy đọc đúng phần lớn trọng âm khi có chữ Hán, nhưng chưa phải 100%.</p></section>
      <h3 class="section-title">Cặp từ phân biệt bằng trọng âm</h3>
      ${PRON.pitch.map(set => `<div class="card pitch-set">${[set.w, set.v, set.x].filter(Boolean).map(([k, kanji, n, vi]) => `<button class="pitch-item" data-say="${esc(kanji)}"><span class="pk" lang="ja">${esc(kanji)}</span>${pitchSVG(k, n)}<small>${esc(vi)} · ${PATTERN(n)}</small></button>`).join('')}</div>`).join('')}
      <p class="muted small">Tài liệu tham khảo thêm: “Ngữ điệu trong tiếng Nhật” trong thư mục 資料, và từ điển trọng âm OJAD (Đại học Tokyo).</p>`;
    if (tab === 'speak') body = `<div id="speak"></div>`;
    if (tab === 'voice') body = `<div id="voicebox"></div>`;
    main.innerHTML = `<div class="tabs scroll">${tabs.map(([id, l]) => `<a href="#/pron/${id}" class="${id === tab ? 'on' : ''}">${l}</a>`).join('')}</div>${body}`;
    if (tab === 'speak') Speak.mount(main.querySelector('#speak'));
    if (tab === 'voice') VoiceSettings.mount(main.querySelector('#voicebox'));
  },
};

/* Luyện nói: đọc theo câu mẫu, chấm điểm bằng nhận diện giọng nói (nếu trình duyệt hỗ trợ). */
const Speak = {
  src: 'phrase',
  pool() {
    if (this.src === 'phrase') return DB.words.filter(w => w.phrase).map(w => ({ jp: w.jp, vi: w.vi }));
    if (this.src === 'work') return DB.dialogs.filter(d => !/Đời sống/.test(d.cat)).flatMap(d => d.lines).filter(l => l.jp.length <= 40).map(l => ({ jp: l.jp, vi: l.vi }));
    if (this.src === 'grammar') return DB.grammar.flatMap(g => g.ex.map(([jp, vi]) => ({ jp, vi })));
    return DB.words.filter(w => w.kana && !['Hiragana', 'Bảng Katakana'].includes(w.cat)).map(w => ({ jp: w.jp, vi: w.vi, kana: w.kana }));
  },
  mount(el) {
    const { esc, icon } = UI;
    const item = UI.pick(this.pool());
    const can = Speech.canListen;
    el.innerHTML = `<div class="seg">${[['phrase', 'Mẫu câu'], ['work', 'Công việc'], ['grammar', 'Ngữ pháp'], ['word', 'Từ vựng']].map(([v, l]) => `<button class="${this.src === v ? 'on' : ''}" data-src="${v}">${l}</button>`).join('')}</div>
      <section class="card speak-card">
        <p class="eyebrow">Đọc to câu sau</p>
        <p class="jp-big" lang="ja">${esc(item.jp)}</p>${item.kana && item.kana !== item.jp ? `<p class="muted" lang="ja">${esc(item.kana)}</p>` : ''}
        <p class="vi">${esc(item.vi)}</p>
        <div class="row center"><button class="btn ghost" id="hear">${icon('vol')} Nghe mẫu</button><button class="btn ghost" id="slow">🐢 Chậm</button>
        ${can ? `<button class="btn mic" id="rec">${icon('mic')} Nói</button>` : ''}</div>
        <div id="result" class="speak-result">${can ? '<p class="muted small">Bấm “Nói”, đọc câu bằng tiếng Nhật. Máy sẽ chấm độ khớp.</p>' : '<p class="muted small">Trình duyệt này chưa hỗ trợ nhận diện giọng nói (hãy thử Chrome/Edge trên PC hoặc Safari trên iPhone). Vẫn luyện được: nghe mẫu → nói theo (shadowing) → tự đánh giá.</p><div class="row center"><button class="btn ghost" data-self="0">😅 Chưa được</button><button class="btn" data-self="1">😊 Ổn rồi</button></div>'}</div>
        <button class="btn ghost wide" id="nextS">Câu khác ${icon('next')}</button>
      </section>
      <section class="card"><h3>Mẹo phát âm chuẩn</h3><ul class="plain">
        <li>Nghe mẫu 2–3 lần, chú ý chỗ <b>lên/xuống giọng</b> và các <b>trường âm, っ</b>.</li>
        <li>Shadowing: nói đè theo giọng mẫu chậm 0.5–1 giây, không cần hiểu hết ngay.</li>
        <li>Thu âm giọng mình (Ghi âm trên iPhone) và so với mẫu.</li>
        <li>Nhịp đều: mỗi mora (あ, か, ん, っ, ー) dài bằng nhau.</li></ul></section>`;
    el.querySelectorAll('[data-src]').forEach(b => b.onclick = () => { this.src = b.dataset.src; this.mount(el); });
    el.querySelector('#hear').onclick = e => Speech.say(item.jp, { el: e.currentTarget });
    el.querySelector('#slow').onclick = e => Speech.say(item.jp, { el: e.currentTarget, rate: 0.6 });
    el.querySelector('#nextS').onclick = () => this.mount(el);
    el.querySelectorAll('[data-self]').forEach(b => b.onclick = () => { Store.addXP(b.dataset.self === '1' ? 3 : 1); App.refreshStats(); UI.toast(b.dataset.self === '1' ? '+3 XP · ' + UI.cheer() : 'Cố lên! がんばって！'); this.mount(el); });
    const rec = el.querySelector('#rec');
    if (rec) rec.onclick = async () => {
      const res = el.querySelector('#result');
      rec.classList.add('listening'); rec.disabled = true; res.innerHTML = '<p class="listening-txt">🎙️ Đang nghe… hãy nói</p>';
      try {
        const heard = await Speech.listen();
        const sc = Speech.similarity(heard, [item.jp, item.kana]);
        const lvl = sc >= 85 ? ['great', 'Tuyệt vời! 素晴らしい！'] : sc >= 60 ? ['ok', 'Khá tốt, thử lại cho chuẩn hơn'] : ['bad', 'Chưa khớp, nghe mẫu rồi thử lại'];
        if (heard.length) { Store.addXP(sc >= 85 ? 5 : sc >= 60 ? 3 : 1); App.refreshStats(); }
        res.innerHTML = heard.length ? `<div class="score ${lvl[0]}"><b>${sc}</b><span>% khớp</span></div><p>${lvl[1]}</p><p class="muted small">Độ khớp giữa câu mẫu và chữ máy nhận diện được (Web Speech), chỉ để tham khảo, chưa phải điểm phát âm chuẩn. Máy nghe được: <span lang="ja">${UI.esc(heard[0])}</span></p>` : '<p>Không nghe thấy gì. Kiểm tra quyền micro rồi thử lại.</p>';
        if (sc >= 85) UI.confetti(60);
      } catch (err) {
        res.innerHTML = `<p>${UI.esc(Speech.errMsg(err))}</p>`;
      } finally { rec.classList.remove('listening'); rec.disabled = false; }
    };
  },
};

/* ---------------- Kiểm tra ---------------- */
Views.quiz = {
  title: 'Kiểm tra',
  back: 'learn',
  cfg: { type: 'meaning', src: 'learned', n: 10 },
  render(main, args = []) {
    const { esc, icon } = UI;
    const C = this.cfg;
    if (args[0]) C.type = args[0];
    const types = [['meaning', 'Nhật → Nghĩa', 'Chọn nghĩa đúng của từ'], ['reverse', 'Nghĩa → Nhật', 'Chọn từ tiếng Nhật đúng'], ['reading', 'Cách đọc', 'Chọn cách đọc kana của chữ Hán'], ['write', 'Viết Kanji', 'Nhìn cách đọc, chọn chữ Hán đúng'], ['listen', 'Nghe hiểu', 'Nghe và chọn nghĩa'], ['grammar', 'Ngữ pháp', 'Chọn ý nghĩa của mẫu câu'], ['gcloze', '文法 Luyện thi', 'Điền mẫu ngữ pháp vào chỗ trống (kiểu JLPT)']];
    const cats = [...new Set(DB.words.map(w => w.cat))];
    main.innerHTML = `<section class="card">
      <h3>Chọn kiểu kiểm tra</h3>
      <div class="choice-grid">${types.map(([v, l, d]) => `<button class="choice ${C.type === v ? 'on' : ''}" data-type="${v}"><b>${l}</b><small>${d}</small></button>`).join('')}</div>
      <label class="field">Nguồn câu hỏi<select id="src"><option value="learned" ${C.src === 'learned' ? 'selected' : ''}>Từ tôi đã học</option><option value="all" ${C.src === 'all' ? 'selected' : ''}>Tất cả</option>${['N5', 'N4', 'N3', 'N2', 'N1'].map(l => `<option value="${l}" ${C.src === l ? 'selected' : ''}>Cấp ${l} (từ vựng & ngữ pháp)</option>`).join('')}${cats.filter(c => !/^N[1-5]$/.test(c)).map(c => `<option value="${esc(c)}" ${C.src === c ? 'selected' : ''}>${esc(DB.cat(c).label)}</option>`).join('')}</select></label>
      <label class="field">Số câu<select id="n">${[10, 20, 30].map(n => `<option ${C.n === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <button class="btn lg wide" id="go">${icon('play')} Bắt đầu</button></section>
      <p class="muted small center">Đã làm ${UI.fmt(Store.s.quiz.total)} câu · đúng ${Store.s.quiz.total ? Math.round(Store.s.quiz.ok / Store.s.quiz.total * 100) : 0}%</p>`;
    main.querySelectorAll('[data-type]').forEach(b => b.onclick = () => { C.type = b.dataset.type; main.querySelectorAll('[data-type]').forEach(x => x.classList.toggle('on', x === b)); });
    main.querySelector('#src').onchange = e => { C.src = e.target.value; };
    main.querySelector('#n').onchange = e => { C.n = +e.target.value; };
    main.querySelector('#go').onclick = () => this.run(main);
  },
  questions() {
    const C = this.cfg;
    const lvOK = g => /^N[1-5]$/.test(C.src) ? g.lv === C.src : /^N[1-5]$/.test(g.lv);
    if (C.type === 'gcloze') {
      const items = this.clozeItems();
      let pool = items.filter(x => lvOK(x.g) && (C.src !== 'learned' || Store.s.done[x.g.id]));
      if (pool.length < 4) { if (C.src === 'learned' && !C.silent) UI.toast('Bạn chưa đánh dấu đủ mẫu ngữ pháp — đang dùng tất cả'); pool = items.filter(x => lvOK(x.g)); }
      if (pool.length < 4) pool = items;
      return UI.sample(pool, C.n).map(x => {
        const near = items.filter(y => y.frag !== x.frag && y.g.lv === x.g.lv), far = items.filter(y => y.frag !== x.frag);
        const opts = UI.shuffle([x.frag, ...[...new Set(UI.sample(near.length >= 3 ? near : far, 8).map(y => y.frag))].slice(0, 3)]);
        const blank = x.ex[0].slice(0, x.idx) + '<span class="blank">（　　　）</span>' + x.ex[0].slice(x.idx + x.frag.length);
        return { prompt: `<p class="eyebrow"><span class="chip">${UI.esc(x.g.lv)}</span> Chọn từ thích hợp điền vào（　）</p><p class="q-jp cloze" lang="ja">${UI.esc(x.ex[0].slice(0, x.idx))}<span class="blank">（　　　）</span>${UI.esc(x.ex[0].slice(x.idx + x.frag.length))}</p>`, say: x.ex[0], answer: x.frag, opts, id: x.g.id, isG: true,
          fb: `<p lang="ja">${UI.esc(x.ex[0])}</p><p class="small">${UI.esc(x.ex[1])}</p><p class="small"><b lang="ja">${UI.esc(x.g.p)}</b>: ${UI.esc(x.g.m)}${x.g.f ? ` · <span lang="ja">${UI.esc(x.g.f)}</span>` : ''}</p>` };
      });
    }
    if (C.type === 'grammar') {
      const pool = DB.grammar.filter(g => lvOK(g) && (C.src === 'learned' ? Store.s.done[g.id] : true));
      const src = pool.length >= 4 ? pool : DB.grammar.filter(g => lvOK(g)).length >= 4 ? DB.grammar.filter(g => lvOK(g)) : DB.grammar.filter(g => /^N[1-5]$/.test(g.lv));
      return UI.sample(src, C.n).map(g => {
        const others = UI.sample(DB.grammar.filter(x => x.m !== g.m && x.lv === g.lv), 3);
        const ex = g.ex[0];
        return { prompt: `<p class="q-jp" lang="ja">${UI.esc(g.p)}</p>${ex ? `<p class="muted" lang="ja">${UI.esc(ex[0])}</p>` : ''}`, say: ex?.[0], answer: g.m, opts: UI.shuffle([g.m, ...others.map(o => o.m)]), id: g.id, isG: true };
      });
    }
    let pool = DB.words.filter(w => !w.phrase || C.type !== 'reading');
    if (C.src === 'learned') pool = pool.filter(w => Store.card(w.id));
    else if (C.src !== 'all') pool = pool.filter(w => w.cat === C.src);
    pool = pool.filter(w => !w.kanji);
    if (C.type === 'reading' || C.type === 'write') pool = pool.filter(w => UI.hasKanji(w.jp) && w.kana && w.kana !== w.jp);
    if (pool.length < 4) { if (!C.silent) UI.toast(C.src === 'learned' ? 'Bạn chưa học đủ từ — đang dùng tất cả từ' : 'Bộ này ít từ — đang dùng tất cả từ'); pool = DB.words.filter(w => !w.kanji && (!['reading', 'write'].includes(C.type) || (UI.hasKanji(w.jp) && w.kana && w.kana !== w.jp))); }
    return UI.sample(pool, C.n).map(w => {
      const same = DB.words.filter(x => x.id !== w.id && x.cat === w.cat && x.vi !== w.vi && x.jp !== w.jp);
      const field = ['reverse', 'write'].includes(C.type) ? 'jp' : C.type === 'reading' ? 'kana' : 'vi';
      const base = (same.length >= 3 ? same : DB.words.filter(x => x.id !== w.id)).filter(x => x[field] && x[field] !== w[field] && (C.type !== 'reading' || x.kana !== x.jp) && (C.type !== 'write' || UI.hasKanji(x.jp)));
      let src = base;
      if (C.type === 'write') { // đáp án nhiễu có chung chữ Hán → giống đề 表記 thật
        const chars = [...w.jp].filter(ch => UI.hasKanji(ch));
        const sim = DB.words.filter(x => x.id !== w.id && !x.kanji && x.jp !== w.jp && UI.hasKanji(x.jp) && [...x.jp].some(ch => chars.includes(ch)) && Math.abs(x.jp.length - w.jp.length) <= 1);
        if (new Set(sim.map(x => x.jp)).size >= 3) src = sim;
      }
      const opts = UI.shuffle([w[field], ...[...new Set(UI.sample(src, 8).map(x => x[field]))].filter(v => v !== w[field]).slice(0, 3)]);
      const prompt = C.type === 'write' ? `<p class="eyebrow">Chọn cách viết bằng chữ Hán</p><p class="q-jp" lang="ja">${UI.esc(w.kana)}</p><p class="muted small">${UI.esc(w.vi)}</p>` : C.type === 'reading' ? `<p class="eyebrow">Chọn cách đọc đúng</p><p class="q-jp" lang="ja">${UI.esc(w.jp)}</p>` : C.type === 'reverse' ? `<p class="q-vi">${UI.esc(w.vi)}</p>` : C.type === 'listen' ? `<button class="listen-btn" data-say="${UI.esc(w.jp)}">${UI.icon('vol')}</button>` : `<p class="q-jp" lang="ja">${UI.esc(w.jp)}</p>`;
      return { prompt, say: w.jp, answer: w[field], opts, id: w.id, w };
    });
  },
  /** Tìm phần mẫu ngữ pháp xuất hiện trong câu ví dụ để làm câu hỏi điền chỗ trống. */
  clozeItems() {
    if (this._cloze) return this._cloze;
    const out = [];
    for (const g of DB.grammar) {
      if (!/^N[1-5]$/.test(g.lv)) continue;
      const cores = g.p.split(/[／/]/).map(c => c.replace(/（[^）]*）|\([^)]*\)/g, '').replace(/[〜~～…\s]/g, '').replace(/^[A-Za-zＶＮ]+[-ー]?/, '').replace(/[A-Za-z].*$/, '')).filter(c => c.length >= 2);
      for (const ex of g.ex) {
        if (!ex[0]) continue; let hit = null;
        for (const c of cores) { for (let L = c.length; L >= 2 && !hit; L--) { const frag = c.slice(0, L), idx = ex[0].indexOf(frag); if (idx > 0) hit = { frag, idx }; } if (hit) break; }
        if (hit) { out.push({ g, ex, ...hit }); break; }
      }
    }
    return (this._cloze = out);
  },
  run(main, opt = {}) {
    const { esc, icon, ruby } = UI;
    const qs = opt.qs || this.questions(); let i = 0, ok = 0; const wrong = [], log = [];
    const qType = q => q.type || this.cfg.type;
    const t0 = Date.now(); let timer = null, ended = false;
    if (opt.timeLimit) timer = setInterval(() => {
      if (!main.querySelector('.quiz-card')) { clearInterval(timer); return; } // đã rời trang
      const left = Math.max(0, opt.timeLimit - Math.floor((Date.now() - t0) / 1000)), el = main.querySelector('#timer');
      if (el) { el.textContent = '⏱ ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); el.classList.toggle('low', left < 120); }
      if (!left) { UI.toast('Hết giờ!'); for (let j = log.length; j < qs.length; j++) log.push({ q: qs[j], right: false, pick: null }); done(); }
    }, 1000);
    const xp0 = Store.today().xp;
    const step = () => {
      const q = qs[i];
      main.innerHTML = `<div class="study-top"><div class="progress"><i style="width:${i / qs.length * 100}%"></i></div><span class="muted small">${q.sec ? `<span lang="ja">${esc(q.sec.jp)}</span> · ` : ''}${i + 1}/${qs.length}</span>${opt.timeLimit ? '<span class="timer" id="timer"></span>' : ''}</div>
        <section class="card quiz-card">${q.prompt}<div class="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}" ${['reverse', 'reading', 'gcloze', 'write'].includes(qType(q)) ? 'lang="ja"' : ''}><span class="key">${k + 1}</span>${esc(o)}</button>`).join('')}</div><div id="fb"></div></section>`;
      if (qType(q) === 'listen') setTimeout(() => Speech.say(q.say), 150);
      const choose = k => {
        if (main.querySelector('.opt.locked')) return;
        const right = q.opts[k] === q.answer;
        main.querySelectorAll('.opt').forEach((b, j) => { b.classList.add('locked'); if (q.opts[j] === q.answer) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
        log.push({ q, right, pick: q.opts[k] });
        Store.s.quiz.total++; if (right) { ok++; Store.s.quiz.ok++; Store.addXP(3, 'quiz'); } else { wrong.push(q); Store.addXP(0, 'quiz'); }
        App.refreshStats();
        const w = q.w;
        main.querySelector('#fb').innerHTML = `<div class="feedback ${right ? 'good' : 'bad'}"><b>${right ? '⭕ 正解！ Chính xác' : '❌ Chưa đúng rồi. Thử lại nhé!'}</b>${w ? `<p><span lang="ja">${ruby(w.jp, w.kana)}</span> — ${esc(w.vi)}</p>` : q.fb || `<p>${esc(q.answer)}</p>`}<button class="btn" id="nx">${i + 1 < qs.length ? 'Câu tiếp' : 'Xem kết quả'} ${icon('next')}</button></div>`;
        if (q.say && qType(q) !== 'listen') Speech.say(q.say);
        main.querySelector('#nx').onclick = () => { i++; i < qs.length ? step() : done(); };
        main.querySelector('#nx').focus();
      };
      main.querySelectorAll('.opt').forEach(b => b.onclick = () => choose(+b.dataset.k));
      main.onkeydown = e => { if (/^[1-4]$/.test(e.key)) choose(+e.key - 1); };
      main.focus();
    };
    const done = () => {
      if (ended) return; ended = true; clearInterval(timer);
      main.onkeydown = null;
      if (opt.onDone) return opt.onDone(log.filter(r => r.right).length, qs.length, log);
      const pct = Math.round(ok / qs.length * 100);
      if (pct >= 80) UI.confetti();
      main.innerHTML = `<section class="card finish"><div class="big-emoji">${pct === 100 ? '💯' : pct >= 80 ? '🏆' : pct >= 50 ? '🌸' : '💪'}</div><h2>${ok}/${qs.length} câu đúng</h2><p>+${Store.today().xp - xp0} XP · ${pct >= 80 ? UI.cheer() : 'Ôn lại các câu sai rồi thử lần nữa nhé!'}</p>
        ${wrong.length ? `<h3>Câu sai</h3><ul class="mini-list">${wrong.map(q => q.w ? `<li><span lang="ja">${ruby(q.w.jp, q.w.kana)}</span><span>${esc(q.w.vi)}</span>${UI.sayBtn(q.w.jp, '', 'icon-btn sm')}</li>` : `<li><span lang="ja">${esc(DB.grammar.find(g => g.id === q.id)?.p)}</span><span>${esc(q.answer)}</span></li>`).join('')}</ul>${wrong.some(q => q.w) ? '<button class="btn ghost" id="addWrong">Đưa từ sai vào ôn tập</button>' : ''}` : ''}
        <div class="row center"><button class="btn" id="again">Làm lại</button><a class="btn ghost" href="#/home">Về trang chủ</a></div></section>`;
      main.querySelector('#again').onclick = () => this.run(main);
      main.querySelector('#addWrong')?.addEventListener('click', e => { for (const q of wrong) if (q.w) { const c = Store.card(q.w.id); Store.s.srs[q.w.id] = { ...(c || { iv: 0, ef: 2.5, reps: 0, lapses: 0 }), due: Date.now() }; } Store.save(); e.currentTarget.disabled = true; UI.toast('Đã thêm vào thẻ cần ôn'); });
    };
    step();
  },
};
