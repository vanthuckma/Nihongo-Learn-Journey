'use strict';
/* Cài đặt, giọng đọc, sao lưu và "Từ của tôi" (từ vựng cá nhân). */
const VoiceSettings = {
  mount(el) {
    const { esc, icon } = UI;
    const st = Store.settings;
    const draw = () => {
      const vs = Speech.voices;
      const opts = cur => `<option value="">Tự động (giọng tốt nhất)</option>` + vs.map(v => `<option value="${esc(v.voiceURI)}" ${cur === v.voiceURI ? 'selected' : ''}>${esc(v.name)}${v.localService ? '' : ' · online'}</option>`).join('');
      el.innerHTML = `<section class="card">
        <h3>${icon('vol')} Giọng đọc tiếng Nhật</h3>
        <p class="muted small">${Speech.supported ? `Tìm thấy <b>${vs.length}</b> giọng tiếng Nhật trên thiết bị này.` : 'Trình duyệt không hỗ trợ đọc văn bản.'}</p>
        <label class="field">Giọng A (nhân vật 1)<select id="vA">${opts(st.voiceA)}</select></label>
        <label class="field">Giọng B (nhân vật 2)<select id="vB">${opts(st.voiceB)}</select></label>
        <label class="field">Tốc độ đọc: <b id="rv">${st.rate}×</b><input type="range" id="rate" min="0.5" max="1.3" step="0.05" value="${st.rate}"></label>
        <div class="row"><button class="btn ghost" data-test="a">${icon('play')} Thử giọng A</button><button class="btn ghost" data-test="b">${icon('play')} Thử giọng B</button></div>
      </section>
      <section class="card"><h3>Cài giọng Nhật chất lượng cao (miễn phí)</h3>
        <details><summary><b>iPhone / iPad</b></summary><p>Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → <b>Tiếng Nhật</b> → tải <b>Kyoko (Nâng cao)</b> hoặc <b>Otoya (Nâng cao)</b>. Sau đó mở lại app và chọn giọng ở trên. Giọng nâng cao đọc tự nhiên hơn nhiều và dùng được khi không có mạng.</p></details>
        <details><summary><b>Windows 10/11</b></summary><p>Settings → Time &amp; Language → Speech → <b>Add voices</b> → Japanese (日本語). Trên Microsoft Edge có thêm giọng online tự nhiên “Nanami/Keita (Natural)”.</p></details>
        <details><summary><b>Android</b></summary><p>Cài đặt → Hệ thống → Ngôn ngữ → Đầu ra chuyển văn bản thành giọng nói → Công cụ của Google → Cài đặt dữ liệu giọng nói → Tiếng Nhật.</p></details>
        <details><summary><b>macOS</b></summary><p>System Settings → Accessibility → Spoken Content → System Voice → Manage Voices → Japanese → Kyoko/Otoya (Enhanced).</p></details>
      </section>`;
      el.querySelector('#vA').onchange = e => { st.voiceA = e.target.value; Store.save(); };
      el.querySelector('#vB').onchange = e => { st.voiceB = e.target.value; Store.save(); };
      el.querySelector('#rate').oninput = e => { st.rate = +e.target.value; el.querySelector('#rv').textContent = st.rate + '×'; Store.save(); };
      el.querySelectorAll('[data-test]').forEach(b => b.onclick = () => Speech.say(b.dataset.test === 'a' ? 'おはようございます。本日もよろしくお願いいたします。' : '承知しました。すぐに確認します。', { role: b.dataset.test, el: b }));
    };
    draw();
    const onV = () => { if (document.body.contains(el)) draw(); else document.removeEventListener('voices', onV); };
    document.addEventListener('voices', onV);
  },
};

const Custom = (() => {
  const FIELDS = ['jp', 'kana', 'vi', 'ex', 'tr'];
  let list = [];
  const identity = w => [w.cat, w.jp, w.kana].map(x => String(x || '').normalize('NFKC').trim()).join('\u0000');
  function clean(w) {
    if (!w || typeof w !== 'object') throw Error('Dòng không hợp lệ');
    const cat = String(w.cat || 'Từ của tôi').trim().slice(0, 40) || 'Từ của tôi';
    const r = { cat };
    for (const k of FIELDS) { const v = w[k] == null ? '' : String(w[k]); if (v.length > 2000) throw Error('Quá dài: ' + k); r[k] = v.trim(); }
    if (!r.jp || !r.vi) throw Error('Thiếu tiếng Nhật hoặc nghĩa');
    return r;
  }
  function load() {
    try { const a = JSON.parse(localStorage.getItem(Store.CUSTOM) || '[]'); list = Array.isArray(a) ? a.filter(w => w && /^custom-/.test(w.id)).map(w => ({ ...clean(w), id: w.id })) : []; }
    catch { list = []; }
    sync();
  }
  function sync() {
    for (let i = DB.words.length - 1; i >= 0; i--) if (DB.words[i].custom) DB.words.splice(i, 1);
    const seen = new Set(DB.words.map(identity));
    for (const w of list) if (!seen.has(identity(w))) { seen.add(identity(w)); DB.words.push({ ...w, custom: true }); }
  }
  function commit(next) {
    try { localStorage.setItem(Store.CUSTOM, JSON.stringify(next)); } catch { UI.toast('Không lưu được — bộ nhớ đầy?'); return false; }
    list = next; sync(); return true;
  }
  const newId = () => 'custom-' + (crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2));
  function parseCSV(s) {
    const rows = []; let row = [], v = '', q = false;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '"') { if (q && s[i + 1] === '"') { v += '"'; i++; } else q = !q; }
      else if (!q && (c === ',' || c === '\t')) { row.push(v); v = ''; }
      else if (!q && (c === '\n' || c === '\r')) { if (c === '\r' && s[i + 1] === '\n') i++; row.push(v); if (row.some(Boolean)) rows.push(row); row = []; v = ''; }
      else v += c;
    }
    if (q) throw Error('CSV thiếu dấu ngoặc kép'); row.push(v); if (row.some(Boolean)) rows.push(row);
    const h = rows.shift()?.map(x => x.trim().toLowerCase());
    if (!h || !['jp', 'vi'].every(k => h.includes(k))) throw Error('CSV cần có cột jp và vi (khuyên dùng: cat,jp,kana,vi,ex,tr)');
    return rows.map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? ''])));
  }
  function importText(name, text) {
    text = text.replace(/^﻿/, '');
    const arr = /\.json$/i.test(name) ? JSON.parse(text) : parseCSV(text);
    if (!Array.isArray(arr)) throw Error('JSON phải là một mảng');
    const seen = new Set(DB.words.map(identity)); const next = list.slice(); let skip = 0;
    for (const x of arr) { const w = clean(x), k = identity(w); if (seen.has(k)) { skip++; continue; } seen.add(k); next.push({ ...w, id: newId() }); }
    return { next, added: next.length - list.length, skip };
  }
  return { load, clean, commit, newId, importText, identity, get list() { return list; } };
})();

function download(name, data, type) {
  const url = URL.createObjectURL(new Blob([data], { type })), a = document.createElement('a');
  a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
}

Views.settings = {
  title: 'Cài đặt',
  render(main) {
    const { esc, icon } = UI;
    const st = Store.settings;
    let autobak = null; try { autobak = JSON.parse(localStorage.getItem('journey-autobak')); } catch { /* */ }
    let preimp = null; try { preimp = JSON.parse(localStorage.getItem('journey-preimport')); if (!preimp?.data) preimp = null; } catch { /* */ }
    const sel = (id, vals, cur, fmt = v => v) => `<select id="${id}">${vals.map(v => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${fmt(v)}</option>`).join('')}</select>`;
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    main.innerHTML = `
      <section class="card"><h3>${icon('target')} Mục tiêu học</h3>
        <label class="field">Tên của bạn (để chào)<input id="name" maxlength="20" value="${esc(st.name)}" placeholder="VD: Minn"></label>
        <label class="field">Mục tiêu XP mỗi ngày ${sel('goal', [20, 50, 100, 150, 250], st.goal, v => `${v} XP · ${({ 20: 'nhẹ nhàng ~5 phút', 50: 'đều đặn ~10–15 phút', 100: 'chăm chỉ ~25 phút', 150: 'nghiêm túc ~40 phút', 250: 'luyện thi ~1 giờ' })[v]}`)}</label>
        <label class="field">Số từ mới mỗi ngày ${sel('npd', [5, 10, 15, 20, 30, 50], st.newPerDay, v => v + ' từ')}</label>
      </section>
      <section class="card"><h3>${icon('cards')} Flashcard</h3>
        <label class="switch row-between">Tự đọc khi lật thẻ <input type="checkbox" id="auto" ${st.autoplay ? 'checked' : ''}></label>
        <label class="switch row-between">Hiện furigana trên chữ Hán <input type="checkbox" id="furi" ${st.furigana ? 'checked' : ''}></label>
        <label class="field">Giao diện ${sel('theme', ['auto', 'light', 'dark'], st.theme, v => ({ auto: 'Theo hệ thống', light: 'Sáng', dark: 'Tối' })[v])}</label>
        <label class="field">Cỡ chữ ${sel('fs', [0.9, 1, 1.12, 1.25, 1.4], st.fontScale || 1, v => ({ 0.9: 'Nhỏ', 1: 'Vừa (mặc định)', 1.12: 'Lớn', 1.25: 'Rất lớn', 1.4: 'Cực lớn' })[v])}</label>
        <p><a href="#/welcome">🧭 Thiết lập lại hồ sơ học (tên, bạn đồng hành, ngày bắt đầu, nhắc học)</a></p>
      </section>
      <section class="card" id="progress-io"><h3>${icon('data')} Xuất / Nhập tiến độ</h3>
        <p class="small">Lưu tiến độ học ra một tệp để giữ an toàn hoặc chuyển sang máy khác. Trên iPhone, Safari có thể xóa dữ liệu nếu lâu không mở app, nên hãy xuất tệp thường xuyên.</p>
        <p class="muted small">Hiện có: ${DB.words.filter(w => Store.card(w.id)).length} thẻ đã học · ${Store.totalXP()} XP · ${Custom.list.length} từ của tôi.</p>
        ${(() => { const lb = Store.s.lastBackup; const days = lb ? Math.floor((Date.now() - lb) / 864e5) : null; return lb ? `<p class="small ${days >= 14 ? 'warn-text' : 'muted'}">Lần xuất gần nhất: ${new Date(lb).toLocaleDateString('vi-VN')}${days >= 14 ? ` (${days} ngày trước, nên xuất lại)` : ''}</p>` : '<p class="small warn-text">Bạn chưa xuất tiến độ lần nào.</p>'; })()}
        <div class="row"><button class="btn" id="exp">Xuất tiến độ</button><label class="btn ghost file">Nhập tiến độ<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
        <p class="muted small">Nhập sẽ thay tiến độ hiện tại bằng nội dung trong tệp. Tệp lỗi hoặc bị sửa sẽ bị từ chối, dữ liệu hiện tại vẫn giữ nguyên.</p>
      </section>
      <div id="voice"></div>
      ${st.admin ? `      <section class="card admin-box"><h3>📲 Cài app lên thiết bị <span class="admin-tag">Quản trị</span></h3>
        ${standalone ? '<p>✅ Bạn đang dùng bản đã cài như app.</p>' : ''}
        <details ${ios ? 'open' : ''}><summary><b>iPhone / iPad (Safari)</b></summary><ol><li>Mở trang này bằng <b>Safari</b>.</li><li>Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên).</li><li>Chọn <b>Thêm vào MH chính</b> (Add to Home Screen) → Thêm.</li><li>Mở app từ biểu tượng 日語 trên màn hình chính — chạy toàn màn hình và dùng được khi không có mạng.</li></ol></details>
        <details ${!ios ? 'open' : ''}><summary><b>Máy tính (Chrome / Edge)</b></summary><p>Bấm biểu tượng <b>Cài đặt ứng dụng</b> ở cuối thanh địa chỉ (hoặc menu ⋮ → Cài đặt Nihongo Pro Journey). App sẽ có cửa sổ riêng như phần mềm.</p></details>
        <details><summary><b>Android</b></summary><p>Chrome → menu ⋮ → <b>Thêm vào màn hình chính / Cài đặt ứng dụng</b>.</p></details>
        <p class="muted small">Tiến độ học được lưu riêng trên từng thiết bị.</p>
      </section>` : ''}
${st.admin ? `      <section class="card admin-box"><h3>${icon('data')} Sao lưu & khôi phục <span class="admin-tag">Quản trị</span></h3>
        ${autobak ? `<p class="small">🛟 Bản tự lưu trước lần cập nhật gần nhất: ${new Date(autobak.at).toLocaleString('vi-VN')} <button class="btn ghost sm" id="autores">Khôi phục bản tự lưu</button></p>` : ''}
        ${preimp ? `<p class="small">↩️ Dữ liệu trước lần khôi phục gần nhất: ${new Date(preimp.at).toLocaleString('vi-VN')} <button class="btn ghost sm" id="undores">Hoàn tác khôi phục</button></p>` : ''}
        <p><a href="#/data">${icon('data')} Quản lý “Từ của tôi” (thêm từ, nhập CSV)</a></p>
        <p><a href="#/update">${icon('refresh')} Cập nhật dữ liệu (gói từ vựng, ngữ pháp, kaiwa) · kiểm tra bản mới</a></p>
        <div class="row"><button class="btn danger sm" id="reset">Xóa toàn bộ tiến độ</button><button class="btn ghost sm" id="adminOff">🔒 Tắt chế độ quản trị</button></div>
      </section>` : ''}
      <details class="card privacy"><summary><b>🔒 Quyền riêng tư & dữ liệu</b></summary>
        <ul class="small">
          <li>Tiến độ học, từ của bạn và gói dữ liệu chỉ lưu trong trình duyệt trên thiết bị này. App không có tài khoản và không gửi dữ liệu học lên máy chủ.</li>
          <li>Bản ghi âm chỉ giữ tạm khi bạn đang ở trang luyện nói; không được lưu lại và không gửi đi.</li>
          <li>Nút <b>Nói</b> dùng nhận diện giọng nói của trình duyệt/hệ điều hành. Trên một số thiết bị (vd. Chrome), âm thanh được gửi tới máy chủ của Google hoặc Apple để nhận dạng. Không muốn thì chỉ dùng Ghi âm và Tự đánh giá.</li>
          <li>Giọng đọc dùng giọng có sẵn trên máy; nếu máy chưa có giọng Nhật, có thể cần mạng.</li>
          <li>iPhone có thể xóa dữ liệu web của app nếu lâu không mở. App không thể hứa lưu vĩnh viễn.</li>
        </ul></details>
      <section class="card about">
        <div class="about-head"><img src="icons/logo-128.png" alt="" width="56" height="56"><div><b class="wordmark">Nihongo <i>Pro</i></b><small lang="ja">日本語プロ</small></div></div>
        <p class="about-quote" lang="ja">学ぶ楽しさ、広がる未来。</p>
        <p class="about-vi"><b>Học tiếng Nhật, mở rộng tương lai.</b></p>
        <p class="small muted about-slogan">Mỗi ngày một bước nhỏ,<br>thêm tự tin trong cuộc sống và công việc.</p>
        <p id="ver" class="small"><b>Version ${App.VERSION}</b>${st.admin ? ` <span class="muted">· bản dựng ${App.BUILD} · schema ${Store.s.schema} · nội dung ${DB.contentId()}</span>` : ''}</p>
        <details class="credits"><summary class="small muted">Nguồn dữ liệu & giấy phép</summary><p class="small muted">Từ vựng JLPT: Jonathan Waller (<a href="https://www.tanos.co.uk/jlpt/" target="_blank" rel="noopener">tanos.co.uk</a>, CC BY) qua <a href="https://github.com/jamsinclair/open-anki-jlpt-decks" target="_blank" rel="noopener">open-anki-jlpt-decks</a>. Kanji: <a href="https://github.com/davidluzgouveia/kanji-data" target="_blank" rel="noopener">kanji-data</a> (MIT), KANJIDIC2 – <a href="https://www.edrdg.org/" target="_blank" rel="noopener">EDRDG</a> (CC BY-SA); âm Hán Việt tham khảo <a href="https://github.com/trungnt2910/KanjiDictVN" target="_blank" rel="noopener">KanjiDictVN</a>. Phông chữ Be Vietnam Pro (OFL). Nghĩa tiếng Việt, hội thoại và ví dụ do Nihongo Pro biên soạn (chưa được người bản xứ thẩm định toàn bộ). Phần âm On/Kun dẫn xuất từ KANJIDIC2 được chia sẻ lại theo CC BY-SA 4.0. Ảnh hội thoại và logo do chủ dự án cung cấp. Lời bài hát chỉ có ở bài thuộc phạm vi công cộng; nhạc phổ biến chỉ có liên kết. Giọng đọc dùng giọng có sẵn trên thiết bị. Chi tiết: tệp CREDITS.md trong mã nguồn.</p></details>
      </section>`;
    const on = (id, ev, fn) => main.querySelector('#' + id).addEventListener(ev, fn);
    on('name', 'change', e => { st.name = e.target.value.trim(); Store.save(); });
    on('goal', 'change', e => { st.goal = +e.target.value; Store.save(); App.refreshStats(); });
    on('npd', 'change', e => { st.newPerDay = +e.target.value; Store.save(); });
    on('auto', 'change', e => { st.autoplay = e.target.checked; Store.save(); });
    on('furi', 'change', e => { st.furigana = e.target.checked; Store.save(); });
    on('theme', 'change', e => { st.theme = e.target.value; Store.save(); App.applyTheme(); });
    on('fs', 'change', e => { st.fontScale = +e.target.value; Store.save(); App.applyTheme(); });
    let taps = 0, tapT = 0;
    on('ver', 'click', () => {
      if (st.admin) return;
      taps = Date.now() - tapT < 1500 ? taps + 1 : 1; tapT = Date.now();
      if (taps >= 7) { st.admin = true; Store.save(); UI.toast('🔓 Đã bật chế độ quản trị'); App.render(); }
      else if (taps >= 4) UI.toast(`Chạm thêm ${7 - taps} lần nữa…`, 900);
    });
    on('exp', 'click', () => { download(`journey-pro-tien-do-${Store.dayKey()}.json`, Store.exportAll(), 'application/json'); Store.s.lastBackup = Date.now(); Store.save(); UI.toast('Đã xuất tệp tiến độ'); App.render(); });
    on('imp', 'change', async e => {
      const f = e.target.files[0]; if (!f) return;
      try { const t = await f.text(); if (!confirm('Nhập sẽ thay thế tiến độ hiện tại trên thiết bị này bằng tiến độ trong tệp. Tiếp tục?')) return; Store.importAll(t); UI.toast('Đã nhập tiến độ'); location.reload(); }
      catch (err) { UI.toast('Không nhập được: ' + err.message, 4000); } finally { e.target.value = ''; }
    });
    if (!st.admin) return VoiceSettings.mount(main.querySelector('#voice'));
    on('adminOff', 'click', () => { st.admin = false; Store.save(); UI.toast('🔒 Đã ẩn mục quản trị'); App.render(); });
    let ab = null; try { ab = JSON.parse(localStorage.getItem('journey-autobak')); } catch { /* */ }
    main.querySelector('#undores')?.addEventListener('click', () => { let p = null; try { p = JSON.parse(localStorage.getItem('journey-preimport')); } catch { /* */ } if (!p?.data || !confirm('Quay lại dữ liệu trước lần khôi phục gần nhất?')) return; try { Store.importAll(p.data); UI.toast('Đã hoàn tác'); location.reload(); } catch { UI.toast('Chưa lưu được. Vui lòng thử lại.'); } });
    main.querySelector('#autores')?.addEventListener('click', () => { if (!ab || !confirm('Khôi phục tiến độ từ bản tự lưu trước lần cập nhật?')) return; try { Store.importAll(ab.data); UI.toast('Đã khôi phục tiến độ'); location.reload(); } catch { UI.toast('Chưa lưu được. Vui lòng thử lại.'); } });
    on('reset', 'click', () => { if (confirm('Xóa toàn bộ tiến độ học trên thiết bị này? (Từ cá nhân vẫn giữ lại.) Nên xuất sao lưu trước.')) { Store.reset(); UI.toast('Đã xóa tiến độ'); App.render(); } });
    VoiceSettings.mount(main.querySelector('#voice'));
  },
};

Views.data = {
  title: 'Kho học liệu của tôi',
  back: 'learn',
  editId: null,
  render(main) {
    const { esc, icon } = UI;
    const w = Custom.list.find(x => x.id === this.editId) || {};
    const cats = [...new Set(['Từ của tôi', ...DB.CATS.filter(c => !['kana', 'kanji'].includes(c.group)).map(c => c.key), ...Custom.list.map(x => x.cat)])];
    const labels = { jp: 'Tiếng Nhật *', kana: 'Cách đọc (kana)', vi: 'Nghĩa tiếng Việt *', ex: 'Câu ví dụ', tr: 'Dịch câu ví dụ' };
    main.innerHTML = `
      <section class="card"><h3>${this.editId ? 'Sửa từ' : '＋ Thêm từ của riêng bạn'}</h3>
        <form id="f"><label class="field">Bộ thẻ<input name="cat" list="catlist" value="${esc(w.cat || 'Từ của tôi')}"><datalist id="catlist">${cats.map(c => `<option value="${esc(c)}">`).join('')}</datalist></label>
        ${Object.entries(labels).map(([k, l]) => `<label class="field">${l}<input name="${k}" value="${esc(w[k] || '')}" ${k === 'jp' || k === 'vi' ? 'required' : ''} ${k === 'jp' || k === 'kana' || k === 'ex' ? 'lang="ja"' : ''}></label>`).join('')}
        <div class="row"><button class="btn" type="submit">Lưu</button>${this.editId ? '<button class="btn ghost" type="button" id="cancel">Hủy</button>' : ''}</div></form>
      </section>
      <section class="card"><h3>Nhập nhiều từ</h3>
        <p class="muted small">Tệp CSV (UTF-8) hoặc JSON với các cột <code>cat,jp,kana,vi,ex,tr</code>. Có thể xuất từ Excel/Google Sheets. Từ trùng sẽ bỏ qua.</p>
        <div class="row"><label class="btn ghost file">Chọn tệp CSV/JSON<input type="file" id="imp" accept=".csv,.tsv,.txt,.json" hidden></label><button class="btn ghost" id="tpl">Tải tệp mẫu</button><button class="btn ghost" id="exp">Xuất JSON</button></div>
      </section>
      <h3 class="section-title">Danh sách (${Custom.list.length})</h3>
      <div class="word-list">${Custom.list.map(x => `<div class="word custom-row"><span class="w-jp" lang="ja">${UI.ruby(x.jp, x.kana)}</span><span class="w-vi">${esc(x.vi)}</span>${UI.chip(x.cat)}<button class="icon-btn sm" data-edit="${x.id}" aria-label="Sửa">✎</button><button class="icon-btn sm" data-del="${x.id}" aria-label="Xóa">${icon('x')}</button></div>`).join('') || '<p class="empty-txt">Chưa có từ nào. Hãy thêm từ bạn gặp ở công ty, hiện trường…</p>'}</div>`;
    main.querySelector('#f').onsubmit = e => {
      e.preventDefault();
      try {
        const r = Custom.clean(Object.fromEntries(new FormData(e.target)));
        if (DB.words.some(x => x.id !== this.editId && Custom.identity(x) === Custom.identity(r))) throw Error('Từ này đã có');
        const id = this.editId || Custom.newId();
        if (Custom.commit([...Custom.list.filter(x => x.id !== id), { ...r, id }])) { UI.toast('Đã lưu'); this.editId = null; App.render(); }
      } catch (err) { UI.toast(err.message); }
    };
    main.querySelector('#cancel')?.addEventListener('click', () => { this.editId = null; App.render(); });
    main.querySelector('#tpl').onclick = () => download('nihongo-mau.csv', '﻿cat,jp,kana,vi,ex,tr\r\nTừ của tôi,段取り,だんどり,Sắp xếp trình tự công việc,段取りを確認しましょう。,Hãy xác nhận trình tự công việc.\r\n', 'text/csv');
    main.querySelector('#exp').onclick = () => download('journey-tu-cua-toi.json', JSON.stringify(Custom.list, null, 2), 'application/json');
    main.querySelector('#imp').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { if (f.size > 5e6) throw Error('Tệp tối đa 5 MB'); const r = Custom.importText(f.name, await f.text()); if (confirm(`Thêm ${r.added} từ, bỏ qua ${r.skip} từ trùng?`) && Custom.commit(r.next)) { UI.toast(`Đã thêm ${r.added} từ`); App.render(); } }
      catch (err) { UI.toast('Lỗi: ' + err.message, 4000); } finally { e.target.value = ''; }
    };
    main.addEventListener('click', e => {
      const ed = e.target.closest('[data-edit]'), del = e.target.closest('[data-del]');
      if (ed) { this.editId = ed.dataset.edit; App.render(); }
      if (del && confirm('Xóa từ này?')) { Custom.commit(Custom.list.filter(x => x.id !== del.dataset.del)); delete Store.s.srs[del.dataset.del]; Store.save(); App.render(); }
    });
  },
};
