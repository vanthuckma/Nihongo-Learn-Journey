'use strict';
/* Cập nhật dữ liệu: cài "gói nội dung" (JSON) gồm từ vựng, ngữ pháp, hội thoại, mẫu câu — lưu trên máy, bật/tắt/xóa được.
   Gói được gộp vào kho DB khi app khởi động (xem js/data.js), nên sau khi thay đổi app sẽ tự tải lại. */
const Packs = (() => {
  const LIMIT = { words: 20000, grammar: 2000, dialogs: 500, phrases: 300 };
  const str = (v, max = 2000) => { const t = v == null ? '' : String(v).trim(); if (t.length > max) throw Error('Nội dung quá dài'); return t; };
  const read = () => { try { const a = JSON.parse(localStorage.getItem(Store.PACKS) || '[]'); return Array.isArray(a) ? a : []; } catch { return []; } };
  const write = a => { try { localStorage.setItem(Store.PACKS, JSON.stringify(a)); return true; } catch { UI.toast('Không lưu được — bộ nhớ trình duyệt đầy'); return false; } };

  /** Chuẩn hóa + kiểm tra một gói. Nhận: {name, version, words:[], grammar:[], dialogs:[], phrases:[]} hoặc một mảng từ vựng. */
  function validate(raw, fallbackName = 'Gói dữ liệu') {
    if (Array.isArray(raw)) raw = { name: fallbackName, words: raw };
    if (!raw || typeof raw !== 'object') throw Error('Tệp phải là JSON dạng { "name": …, "words": [ … ] }');
    // Tương thích: minAppVersion, dependencies, checksum (xem tools/pack-checksum.cjs). Sai thì từ chối, không đổi dữ liệu.
    const ver = v => String(v || '0').split('.').map(x => parseInt(x, 10) || 0), newer = (a, b) => { const x = ver(a), y = ver(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
    if (raw.minAppVersion && newer(raw.minAppVersion, App.VERSION)) throw Error(`Gói cần app bản ${str(raw.minAppVersion, 20)} trở lên (đang dùng ${App.VERSION})`);
    if (raw.minBuild && +raw.minBuild > App.BUILD) throw Error(`Gói cần bản dựng ${+raw.minBuild} trở lên (đang dùng ${App.BUILD})`);
    if (raw.dependencies != null) { if (!Array.isArray(raw.dependencies)) throw Error('"dependencies" phải là mảng'); const have = new Set(read().filter(p => p.enabled !== false).map(p => p.id)); const miss = raw.dependencies.map(d => str(d, 80)).filter(d => !have.has(d)); if (miss.length) throw Error('Cần cài gói trước: ' + miss.join(', ')); }
    if (raw.checksum != null && String(raw.checksum) !== checksum(raw)) throw Error('Sai mã kiểm tra (checksum): tệp có thể bị hỏng hoặc đã bị sửa');
    if (['__proto__', 'constructor', 'prototype'].includes(raw.id)) throw Error('ID không hợp lệ');
    const errors = [];
    const pack = { id: str(raw.id, 80) || 'pack-' + DB.hash(str(raw.name, 80) + Date.now()), name: str(raw.name, 80) || fallbackName, version: str(raw.version, 20), author: str(raw.author, 80), note: str(raw.note, 300), installed: Date.now(), enabled: true, words: [], grammar: [], dialogs: [], phrases: [] };
    const take = (k, fn) => { const arr = raw[k]; if (arr == null) return; if (!Array.isArray(arr)) { errors.push(`"${k}" phải là mảng`); return; } if (arr.length > LIMIT[k]) throw Error(`"${k}" tối đa ${LIMIT[k]} mục`); arr.forEach((x, i) => { try { const r = fn(x); if (r) pack[k].push(r); } catch (e) { errors.push(`${k}[${i}]: ${e.message}`); } }); };
    take('words', w => { if (typeof w === 'string') { const [jp, kana, vi, ex, tr] = w.split('|'); w = { jp, kana, vi, ex, tr }; } const r = { cat: str(w.cat, 40) || 'Từ của tôi', jp: str(w.jp, 200), kana: str(w.kana, 200), vi: str(w.vi, 500), ex: str(w.ex), tr: str(w.tr) }; if (!r.jp || !r.vi) throw Error('thiếu jp hoặc vi'); return r; });
    take('grammar', g => { const r = { lv: str(g.lv, 20) || 'Chủ đề', p: str(g.p, 120), m: str(g.m, 500), f: str(g.f, 300), n: str(g.n, 800), ex: (Array.isArray(g.ex) ? g.ex : []).slice(0, 10).map(e => Array.isArray(e) ? [str(e[0], 300), str(e[1], 300)] : [str(e.jp, 300), str(e.vi, 300)]).filter(e => e[0]) }; if (!r.p || !r.m) throw Error('thiếu p (mẫu) hoặc m (nghĩa)'); return r; });
    take('dialogs', d => { if (!Array.isArray(d.lines)) throw Error('thiếu lines'); const lines = d.lines.slice(0, 80).map(l => { if (typeof l === 'string') l = l.split('|'); const [r, jp, vi] = Array.isArray(l) ? l : [l.r, l.jp, l.vi]; return { r: str(r, 1).toUpperCase(), jp: str(jp, 300), vi: str(vi, 300) }; }).filter(l => l.jp); if (!str(d.title, 100) || !lines.length) throw Error('thiếu title hoặc lines'); if (lines.some(l => !['A', 'B'].includes(l.r))) throw Error('vai chỉ được là A hoặc B'); return { title: str(d.title, 100), jp: str(d.jp, 100), cat: str(d.cat, 40) || 'Đời sống', level: str(d.level, 20), note: str(d.note, 300), roles: { A: str(d.roles?.A, 30) || 'A', B: str(d.roles?.B, 30) || 'B' }, lines }; });
    take('phrases', s => { const items = (Array.isArray(s.items) ? s.items : []).slice(0, 200).map(it => { if (typeof it === 'string') it = it.split('|'); const [jp, vi, note] = Array.isArray(it) ? it : [it.jp, it.vi, it.note]; return { jp: str(jp, 300), vi: str(vi, 300), note: str(note, 300) }; }).filter(it => it.jp && it.vi); if (!str(s.name, 60) || !items.length) throw Error('thiếu name hoặc items'); return { name: str(s.name, 60), jp: str(s.jp, 60), icon: str(s.icon, 4) || '💬', desc: str(s.desc, 200), items }; });
    if (errors.length) throw Error('Gói có mục lỗi: ' + errors.slice(0,3).join('; '));
    const total = pack.words.length + pack.grammar.length + pack.dialogs.length + pack.phrases.length;
    if (!total) throw Error('Gói không có mục hợp lệ nào' + (errors.length ? ': ' + errors.slice(0, 3).join('; ') : ''));
    return { pack, errors };
  }
  // checksum = FNV-1a (hex) của JSON {words, grammar, dialogs, phrases} — cùng thuật toán với tools/pack-checksum.cjs
  function checksum(raw) { const t = JSON.stringify({ words: raw.words || [], grammar: raw.grammar || [], dialogs: raw.dialogs || [], phrases: raw.phrases || [] }); let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }
  const PREV = 'journey-packs-prev';
  const readPrev = () => { try { return JSON.parse(localStorage.getItem(PREV) || '{}') || {}; } catch { return {}; } };
  /* Cài/thay gói. Bản cũ (nếu có) được giữ lại để “Quay lại bản trước”. */
  function install(pack) {
    const all = read(), old = all.find(p => p.id === pack.id);
    if (old) { const pv = readPrev(); pv[old.id] = old; try { localStorage.setItem(PREV, JSON.stringify(pv)); } catch { /* bộ nhớ đầy: vẫn cài, không giữ được bản cũ */ } }
    return write([...all.filter(p => p.id !== pack.id), pack]);
  }
  function rollback(id) { const pv = readPrev(); if (!pv[id]) return false; const cur = read().find(p => p.id === id); const ok = write([...read().filter(p => p.id !== id), pv[id]]); if (ok) { if (cur) pv[id] = cur; else delete pv[id]; try { localStorage.setItem(PREV, JSON.stringify(pv)); } catch { /* */ } } return ok; }
  /* So sánh với bản đã cài: số mục thêm / sửa / bỏ (để xem trước khi cài). */
  function diff(pack, old) {
    const key = { words: w => w.cat + '|' + w.jp + '|' + w.kana, grammar: g => g.lv + '|' + g.p, dialogs: d => d.title, phrases: s => s.name };
    const r = { add: 0, upd: 0, del: 0 };
    for (const k of Object.keys(key)) { const o = new Map((old?.[k] || []).map(x => [key[k](x), JSON.stringify(x)])), seen = new Set(); for (const x of pack[k]) { const kk = key[k](x); seen.add(kk); if (!o.has(kk)) r.add++; else if (o.get(kk) !== JSON.stringify(x)) r.upd++; } for (const kk of o.keys()) if (!seen.has(kk)) r.del++; }
    return r;
  }
  function remove(id) { return write(read().filter(p => p.id !== id)); }
  function toggle(id, on) { return write(read().map(p => p.id === id ? { ...p, enabled: on } : p)); }
  const count = p => ({ words: p.words?.length || 0, grammar: p.grammar?.length || 0, dialogs: p.dialogs?.length || 0, phrases: p.phrases?.length || 0 });
  return { read, validate, install, remove, toggle, count, rollback, diff, checksum, hasPrev: id => !!readPrev()[id] };
})();

const TEMPLATE_PACK = {
  name: 'Gói mẫu: An toàn điện',
  version: '1.0',
  author: 'Tên bạn',
  note: 'Mỗi phần (words, grammar, dialogs, phrases) đều không bắt buộc.',
  words: [
    { cat: 'Điện & PLC', jp: '漏電', kana: 'ろうでん', vi: 'Rò điện', ex: '漏電ブレーカーが落ちました。', tr: 'Aptomat chống rò đã nhảy.' },
    '感電|かんでん|Điện giật|感電に注意してください。|Hãy cẩn thận bị điện giật.',
  ],
  grammar: [{ lv: 'N3', p: '〜ないように', m: 'Để không ~', f: 'V-ない + ように', n: 'Nêu mục đích tránh điều xấu.', ex: [['事故が起きないように、確認します。', 'Kiểm tra để không xảy ra tai nạn.']] }],
  dialogs: [{ title: 'Báo rò điện', jp: '漏電の報告', cat: 'Điện & PLC', level: 'N4', roles: { A: 'Bạn', B: 'Trưởng ca' }, lines: [['A', '班長、2号機のブレーカーが落ちました。', 'Tổ trưởng, aptomat máy số 2 bị nhảy.'], ['B', 'わかった。触らないで、すぐ行く。', 'Biết rồi. Đừng chạm vào, anh tới ngay.']] }],
  phrases: [{ name: 'An toàn điện', jp: '電気の安全', icon: '⚡', items: [['電源を切ってから作業してください。', 'Hãy ngắt nguồn rồi mới làm việc.', 'Câu nhắc nhở hay dùng']] }],
};

Views.update = {
  title: 'Thêm nội dung học',
  back: 'settings',
  render(main) {
    const { esc, icon } = UI;
    const packs = Packs.read();
    const n = { words: DB.words.length, grammar: DB.grammar.length, dialogs: DB.dialogs.length, phrases: DB.phrases.reduce((a, s) => a + s.items.length, 0) };
    main.innerHTML = `
      <section class="card">
        <h3>${icon('refresh')} Phiên bản app</h3>
        <p>Đang dùng <b>v${App.VERSION}</b> · ${UI.fmt(n.words)} từ/thẻ · ${n.grammar} ngữ pháp · ${n.dialogs} hội thoại · ${n.phrases} mẫu câu · ${DB.songs.length} bài hát.</p>
        <p class="small muted">Khi cài từ trang web (https), app tự kiểm tra bản mới mỗi lần mở. Bấm nút dưới để kiểm tra ngay.</p>
        <button class="btn" id="chk">${icon('refresh')} Kiểm tra bản cập nhật</button> <span class="small muted" id="chkMsg"></span>
        <p class="small muted" style="margin-top:.8rem">Nếu đã có bản mới mà app vẫn hiện bản cũ: bấm nút dưới. Tiến độ học và nhạc của bạn được giữ nguyên.</p>
        <button class="btn ghost sm" id="hard">♻️ Tải lại bản mới nhất</button>
      </section>
      <section class="card">
        <h3>${icon('data')} Gói nội dung (từ vựng, ngữ pháp, kaiwa, mẫu câu)</h3>
        <p class="small">Thêm nội dung mới mà không cần sửa code: chọn tệp <b>.json</b> hoặc dán đường link (ví dụ link “raw” trên GitHub). Gói được lưu trên thiết bị này, tiến độ học không bị mất khi bật/tắt.</p>
        <div class="row"><label class="btn">${icon('data')} Chọn tệp gói (.json)<input type="file" id="file" accept=".json,application/json" hidden></label>
        <button class="btn ghost" id="tpl">Tải tệp mẫu</button></div>
        <form class="row" id="urlForm"><input type="url" id="url" placeholder="https://…/goi-tu-vung.json" aria-label="Link gói dữ liệu cùng nguồn" style="flex:1 1 220px"><button class="btn ghost">Tải từ link</button></form>
        <div id="preview"></div>
        <h3 class="section-title">Đã cài (${packs.length})</h3>
        <div class="pack-list">${packs.map(p => { const c = Packs.count(p); return `<div class="pack ${p.enabled === false ? 'off' : ''}">
          <div><b>${esc(p.name)}</b> ${p.version ? `<small class="muted">v${esc(p.version)}</small>` : ''}<br><small class="muted">${c.words} từ · ${c.grammar} ngữ pháp · ${c.dialogs} hội thoại · ${c.phrases} nhóm câu${p.author ? ' · ' + esc(p.author) : ''} · cài ${new Date(p.installed).toLocaleDateString('vi-VN')}</small></div>
          <label class="switch"><input type="checkbox" data-tog="${esc(p.id)}" ${p.enabled === false ? '' : 'checked'}> Bật</label>
          ${Packs.hasPrev(p.id) ? `<button class="btn ghost sm" data-rb="${esc(p.id)}">Quay lại bản trước</button>` : ''}
          <button class="icon-btn sm" data-rm="${esc(p.id)}" aria-label="Gỡ gói ${esc(p.name)}">${icon('x')}</button></div>`; }).join('') || '<p class="empty-txt">Chưa cài gói nào.</p>'}</div>
      </section>
      <section class="card">
        <h3>Sao lưu dữ liệu</h3>
        <p class="small">Xuất toàn bộ từ vựng ra CSV (mở bằng Excel) để xem lại, chỉnh sửa rồi nhập lại thành gói hoặc “Từ của tôi”.</p>
        <button class="btn ghost" id="csv">Xuất từ vựng (.csv)</button> <a class="btn ghost" href="#/data">Từ của tôi →</a>
      </section>
      <details class="card"><summary><b>Định dạng gói dữ liệu</b></summary>
        <pre class="code">${esc(JSON.stringify(TEMPLATE_PACK, null, 2))}</pre>
        <p class="small">• <b>words</b>: cat, jp, kana, vi, ex, tr — hoặc chuỗi “jp|kana|vi|ex|tr”.<br>• <b>grammar</b>: lv (N5…N1), p (mẫu), m (nghĩa), f (cấu trúc), n (ghi chú), ex [[câu, dịch]].<br>• <b>dialogs</b>: title, cat, level, roles {A,B}, lines [[A|B, tiếng Nhật, tiếng Việt]].<br>• <b>phrases</b>: name, icon, items [[tiếng Nhật, nghĩa, ghi chú]].<br>Cài lại gói cùng <b>name</b> (hoặc <b>id</b>) sẽ thay bản cũ, không tạo trùng; bản cũ được giữ để quay lại.<br>• Tùy chọn: <b>minAppVersion</b> (vd. "1.0.0"), <b>minBuild</b>, <b>dependencies</b> [id gói cần cài trước], <b>checksum</b> (tạo bằng <code>node tools/pack-checksum.cjs goi.json</code>). Gói không hợp lệ bị từ chối và dữ liệu hiện tại giữ nguyên. Gói chỉ là dữ liệu: app không chạy mã từ gói.</p>
      </details>`;

    const prev = main.querySelector('#preview');
    const show = (raw, name) => {
      try {
        const { pack, errors } = Packs.validate(raw, name);
        const old = Packs.read().find(p => p.name === pack.name && !raw.id); if (old) pack.id = old.id;
        const c = Packs.count(pack), oldFull = Packs.read().find(p => p.id === pack.id), df = Packs.diff(pack, oldFull);
        prev.innerHTML = `<div class="card note-card"><p><b>${esc(pack.name)}</b>: ${c.words} từ · ${c.grammar} ngữ pháp · ${c.dialogs} hội thoại · ${c.phrases} nhóm câu${oldFull ? ' <span class="chip">thay bản cũ</span>' : ''}</p>
          <p class="small">Thêm <b>${df.add}</b> · sửa <b>${df.upd}</b> · bỏ <b>${df.del}</b> mục${oldFull ? ' (so với bản đang cài; có thể quay lại bản cũ)' : ''}.</p>
          ${errors.length ? `<p class="small" style="color:var(--bad)">Bỏ qua ${errors.length} mục lỗi: ${esc(errors.slice(0, 4).join(' · '))}${errors.length > 4 ? '…' : ''}</p>` : ''}
          <button class="btn" id="ok">Cài gói này</button> <button class="btn ghost" id="cancel">Hủy</button></div>`;
        prev.querySelector('#ok').onclick = () => { if (Packs.install(pack)) { UI.toast('Đã cài gói — đang tải lại…'); setTimeout(() => location.reload(), 600); } };
        prev.querySelector('#cancel').onclick = () => { prev.innerHTML = ''; };
      } catch (e) { prev.innerHTML = `<p class="small" style="color:var(--bad)">Không đọc được gói: ${esc(e.message)}</p>`; }
    };
    main.querySelector('#file').onchange = async e => {
      const f = e.target.files[0]; e.target.value = ''; if (!f) return;
      if (f.size > 10e6) { UI.toast('Tệp tối đa 10 MB'); return; }
      try { show(JSON.parse((await f.text()).replace(/^﻿/, '')), f.name.replace(/\.json$/i, '')); } catch (err) { prev.innerHTML = `<p class="small" style="color:var(--bad)">JSON lỗi: ${esc(err.message)}</p>`; }
    };
    main.querySelector('#urlForm').onsubmit = async e => {
      e.preventDefault(); const url = main.querySelector('#url').value.trim(); if (!/^https:\/\//i.test(url)) { UI.toast('Link phải bắt đầu bằng https://'); return; }
      prev.innerHTML = '<p class="small muted">Đang tải…</p>';
      try { const u = new URL(url); if (u.origin !== location.origin) throw Error('Chỉ tải gói cùng nguồn với ứng dụng; gói bên ngoài hãy tải file JSON rồi nhập thủ công.'); const r = await fetch(u, { cache: 'no-store', redirect: 'error', credentials: 'same-origin' }); if (!r.ok) throw Error('HTTP ' + r.status); const reader = r.body.getReader(); let size = 0; const decoder = new TextDecoder(); let text = ''; try { while (true) { const {done,value} = await reader.read(); if (done) break; size += value.byteLength; if (size > 10e6) throw Error('Tệp tối đa 10 MB'); text += decoder.decode(value,{stream:true}); } text += decoder.decode(); } finally { await reader.cancel().catch(()=>{}); } if (prev.isConnected) show(JSON.parse(text), u.pathname.split('/').pop().replace(/\.json$/i, '')); }
      catch (err) { prev.innerHTML = `<p class="small" style="color:var(--bad)">Không tải được: ${esc(err.message)}. Gói ngoài ứng dụng: tải JSON rồi nhập thủ công.</p>`; }
    };
    main.querySelector('#tpl').onclick = () => download('goi-du-lieu-mau.json', JSON.stringify(TEMPLATE_PACK, null, 2), 'application/json');
    main.querySelector('#csv').onclick = () => {
      const q = v => /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
      const rows = [['cat', 'jp', 'kana', 'vi', 'ex', 'tr'], ...DB.words.filter(w => !w.phrase).map(w => [w.cat, w.jp, w.kana, w.vi, w.ex, w.tr])];
      download('journey-tu-vung.csv', '﻿' + rows.map(r => r.map(x => q(String(x || ''))).join(',')).join('\n'), 'text/csv');
    };
    main.querySelectorAll('[data-tog]').forEach(c => c.onchange = () => { if (Packs.toggle(c.dataset.tog, c.checked)) { UI.toast('Đang tải lại…'); setTimeout(() => location.reload(), 400); } });
    main.querySelectorAll('[data-rb]').forEach(b => b.onclick = () => { if (confirm('Quay lại bản trước của gói này?') && Packs.rollback(b.dataset.rb)) { UI.toast('Đã quay lại — đang tải lại…'); setTimeout(() => location.reload(), 500); } });
    main.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { if (confirm('Gỡ gói này? (Tiến độ học các thẻ vẫn được giữ nếu cài lại.)') && Packs.remove(b.dataset.rm)) location.reload(); });
    main.querySelector('#hard').onclick = () => { UI.toast('Đang tải lại bản mới nhất…'); App.hardRefresh(); };
    main.querySelector('#chk').onclick = async () => {
      const msg = main.querySelector('#chkMsg');
      if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller) { msg.textContent = 'Bản mở trực tiếp từ tệp: hãy chép thư mục www mới đè lên để cập nhật.'; return; }
      msg.textContent = 'Đang kiểm tra…';
      try {
        const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }); const v = await r.json();
        if ((v.build ?? 0) <= App.BUILD && v.version === App.VERSION) { msg.textContent = 'Bạn đang dùng bản mới nhất.'; return; }
        msg.textContent = 'Có bản mới — đang kiểm tra…'; if (!await App.hardRefresh()) msg.textContent = 'Bản mới chưa sẵn sàng; thử lại sau.';
      }
      catch { msg.textContent = 'Không kết nối được máy chủ — thử lại khi có mạng.'; }
    };
  },
};
