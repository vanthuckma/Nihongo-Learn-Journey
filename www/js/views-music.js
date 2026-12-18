'use strict';
/* Nhạc tiếng Nhật: 50 bài dễ nghe, dễ hát. Đồng dao có lời (phạm vi công cộng); nhạc phổ biến chỉ có từ vựng + liên kết YouTube. */
/* Nhạc & lời bài hát do người dùng tự thêm: lưu trong IndexedDB của thiết bị (không đưa lên mạng). */
const Media = (() => {
  let dbp = null, keys = new Set();
  const open = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('nihongo-media', 1); r.onupgradeneeded = () => r.result.createObjectStore('songs'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('songs', mode), st = t.objectStore('songs'); const q = fn(st); t.oncomplete = () => res(q?.result); t.onerror = t.onabort = () => rej(t.error || new Error('Giao dịch bị hủy')); }); };
  const get = id => tx('readonly', st => st.get(id));
  let queue = Promise.resolve();
  function put(id, patch) { const job = queue.then(() => putInternal(id, patch)); queue = job.catch(()=>{}); return job; }
  async function putInternal(id, patch) { if (patch.audio) { const all = await tx('readonly', st => st.getAll()); const old = await get(id); const bytes = all.reduce((n,x)=>n+(x.audio?.size||0),0) - (old?.audio?.size||0) + patch.audio.size; if (bytes > 250e6) throw Error('Thư viện nhạc tối đa 250 MB. Hãy xóa bớt nhạc đã lưu.'); } const cur = (await get(id)) || {}; const v = { ...cur, ...patch, updated: Date.now() }; await tx('readwrite', st => st.put(v, id)); keys.add(id); return v; }
  function del(id, field) { const job = queue.then(() => delInternal(id, field)); queue = job.catch(()=>{}); return job; }
  async function delInternal(id, field) { const cur = await get(id); if (!cur) return; delete cur[field]; if (field === 'audio') delete cur.audioName; if (!cur.audio && !cur.lyrics && !cur.lrc) { await tx('readwrite', st => st.delete(id)); keys.delete(id); } else await tx('readwrite', st => st.put(cur, id)); }
  async function load() { try { const k = await tx('readonly', st => st.getAllKeys()); keys = new Set(k || []); } catch { keys = new Set(); } return keys; }
  return { get, put, del, load, has: id => keys.has(id), supported: !!window.indexedDB };
})();
Media.load().then(() => { if (typeof App !== 'undefined' && App.route?.name === 'music' && !App.route.args.length) App.render(); });
// LRC timestamps, multiple timestamps per line, optional global offset.
function parseSongLrc(text) {
  const offset = Number(String(text).match(/\[offset:([+-]?\d+)\]/i)?.[1] || 0) / 1000;
  return String(text).split(/\r?\n/).flatMap(line => {
    const stamps = [...line.matchAll(/\[(\d{1,3}):([0-5]\d)(?:[.:](\d{1,3}))?\]/g)];
    const lyric = line.replace(/\[[^\]]*\]/g, '').trim();
    return lyric ? stamps.map(m => ({ time: Math.max(0, +m[1]*60 + +m[2] + Number('0.'+(m[3] || '0')) + offset), lyric })) : [];
  }).sort((a,b) => a.time-b.time);
}


Views.music = {
  title: args => args[0] ? (DB.songs.find(s => s.id === args[0])?.t || 'Bài hát') : 'Nhạc tiếng Nhật',
  back: args => args[0] ? 'music' : 'learn',
  kind: '', lv: '', query: '', localOnly: false,
  cleanup: null,
  yt: s => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(`${s.t} ${s.a}`),
  vocab: s => String(s.vocab || '').trim().split('\n').map(l => { const [jp, kana = '', vi = ''] = l.split('|').map(x => x.trim()); return { jp, kana: kana === jp ? '' : kana, vi }; }).filter(x => x.jp && x.vi),
  lyrics: s => String(s.lyrics || '').trim().split('\n').map(l => { const [jp, vi = ''] = l.split('|').map(x => x.trim()); return { jp, vi }; }).filter(x => x.jp),
  render(main, args) { args[0] ? this.detail(main, args[0]) : this.list(main); },

  list(main) {
    const { esc, icon } = UI;
    const songs = DB.songs.filter(s => (!this.kind || s.kind === this.kind) && (!this.lv || s.lv === this.lv) && (!this.localOnly || Media.has(s.id)) && `${s.t} ${s.a}`.toLowerCase().includes(this.query.toLowerCase()));
    const doneN = DB.songs.filter(s => Store.s.done[s.id]).length;
    const n = Cards.counts('Bài hát');
    main.innerHTML = `<section class="card music-hero">
        <span class="music-ic">${icon('music')}</span>
        <div><h2>Học tiếng Nhật qua bài hát</h2><p class="small muted">${DB.songs.length} bài · ${doneN} bài đã nghe. Đồng dao có lời đầy đủ và giọng đọc; nhạc phổ biến có từ vựng chủ đề và liên kết nghe trên YouTube.</p>
        <a class="btn sm" href="#/study/cat:${encodeURIComponent('Bài hát')}">${icon('cards')} Flashcard từ bài hát (${n.learned}/${n.total})</a></div>
      </section>
      <details class="card"><summary>Nhạc mẫu offline (giai điệu luyện tập tự tạo)</summary><p class="small muted">Không phải bản thu J-pop. Tải về và chọn làm nhạc thử trong một bài để luyện thao tác A–B.</p><a class="btn ghost sm" href="audio/practice-original.mp3" download>Tải MP3 mẫu</a></details><div class="seg" id="kind">${[['', 'Tất cả'], ['doyo', '🎐 Có lời (đồng dao)'], ['pop', '🎤 Nhạc phổ biến']].map(([v, l]) => `<button data-k="${v}" class="${this.kind === v ? 'on' : ''}">${l}</button>`).join('')}</div>
      <div class="chips scroll">${['', 'Dễ', 'Vừa', 'Khó'].map(v => `<button class="chip-btn ${this.lv === v ? 'on' : ''}" data-lv="${v}">${v || 'Mọi độ khó'}</button>`).join('')}</div>
      <div class="row"><input id="songSearch" type="search" placeholder="Tên bài hát / ca sĩ" aria-label="Tìm bài hát" value="${esc(this.query)}"><button class="btn ghost sm" id="searchSong">Tìm</button><label class="switch"><input type="checkbox" id="localOnly" ${this.localOnly ? 'checked' : ''}> Đã lưu nhạc/lời</label></div><div class="song-list">${songs.map(s => `<a class="song ${Store.s.done[s.id] ? 'done' : ''}" href="#/music/${s.id}">
          <span class="song-no">${s.kind === 'doyo' ? '🎐' : '🎤'}</span>
          <span class="song-txt"><b lang="ja">${esc(s.t)}</b><small><span lang="ja">${esc(s.a)}</span> · ${esc(String(s.y))}</small></span>
          ${Media.has(s.id) ? '<span class="mine" title="Có nhạc/lời của bạn">🎧</span>' : ''}<span class="lv lv-${esc(s.lv)}">${esc(s.lv)}</span>${Store.s.done[s.id] ? `<span class="done-badge">${icon('check')}</span>` : ''}</a>`).join('') || '<p class="empty-txt">Không có bài nào.</p>'}</div>
      <p class="muted small">Lời bài hát phổ biến thuộc bản quyền của tác giả nên app không chép lại — hãy nghe trên YouTube hoặc các trang lời bài hát chính thức.</p>`;
    main.querySelector('#searchSong').onclick = () => { this.query = main.querySelector('#songSearch').value.trim(); this.list(main); };
    main.querySelector('#songSearch').onkeydown = e => { if (e.key === 'Enter') main.querySelector('#searchSong').click(); };
    main.querySelector('#localOnly').onchange = e => { this.localOnly = e.target.checked; this.list(main); };
    main.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { this.kind = b.dataset.k; this.list(main); });
    main.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { this.lv = b.dataset.lv; this.list(main); });
  },

  detail(main, id) {
    this.cleanup?.();
    const { esc, icon, sayBtn } = UI;
    const s = DB.songs.find(x => x.id === id);
    if (!s) { main.innerHTML = '<p>Không tìm thấy bài hát.</p>'; return; }
    const lyr = this.lyrics(s), voc = this.vocab(s);
    main.innerHTML = `<section class="card song-head">
        <p class="eyebrow"><span class="chip">${s.kind === 'doyo' ? '🎐 Đồng dao · có lời' : '🎤 Nhạc phổ biến'}</span> <span class="lv lv-${esc(s.lv)}">${esc(s.lv)}</span></p>
        <h2 lang="ja">${esc(s.t)}</h2><p class="muted"><span lang="ja">${esc(s.a)}</span> · ${esc(String(s.y))}</p>
        <p>💡 ${esc(s.why)}</p>
        <div class="row"><a class="btn" href="${this.yt(s)}" target="_blank" rel="noopener">${icon('play')} Nghe trên YouTube</a>${lyr.length ? `<button class="btn ghost" id="readAll">${icon('vol')} Đọc lời chậm</button><button class="btn ghost" id="stop">${icon('stop')}</button>` : ''}</div>
      </section>
      ${lyr.length ? `<h3 class="section-title">Lời bài hát <small class="muted">(lời 1 · thuộc phạm vi công cộng)</small></h3>
      <label class="switch"><input type="checkbox" id="vi" checked> Hiện nghĩa</label>
      <div class="lyrics" id="lyr">${lyr.map(l => `<div class="lyr"><p lang="ja">${esc(l.jp)} ${sayBtn(l.jp, '', 'icon-btn sm')}</p><small class="tr">${esc(l.vi)}</small></div>`).join('')}</div>`
      : `<div class="card note-card"><p class="small">🎧 Cách học: nghe 2–3 lần để quen giai điệu → học các từ dưới đây → nghe lại và cố bắt được các từ đó → hát theo (karaoke) từng đoạn.</p></div>`}
      <div id="mine"></div>
      <h3 class="section-title">Từ vựng ${s.kind === 'pop' ? 'theo chủ đề' : 'trong bài'} (${voc.length})</h3>
      <div class="word-list">${voc.map(w => `<div class="word song-word"><span class="w-jp" lang="ja">${UI.ruby(w.jp, w.kana)}</span><span class="w-vi">${esc(w.vi)}</span>${sayBtn(w.jp, '', 'icon-btn sm')}</div>`).join('')}</div>
      <div class="row"><a class="btn ghost" href="#/study/cat:${encodeURIComponent('Bài hát')}">${icon('cards')} Ôn bằng flashcard</a>
      <button class="btn ${Store.s.done[s.id] ? 'ghost' : ''}" id="done">${Store.s.done[s.id] ? '✓ Đã học bài này' : 'Đã nghe xong (+5 XP)'}</button></div>`;
    main.querySelector('#vi')?.addEventListener('change', e => main.querySelector('#lyr').classList.toggle('no-vi', !e.target.checked));
    const rows = [...main.querySelectorAll('.lyr')];
    main.querySelector('#readAll')?.addEventListener('click', () => Speech.sequence(lyr.map((l, i) => ({ text: l.jp, el: rows[i] })), { gap: 500, onLine: i => rows.forEach((r, j) => r.classList.toggle('now', i === j)) }));
    main.querySelector('#stop')?.addEventListener('click', () => { Speech.stop(); rows.forEach(r => r.classList.remove('now')); });
    this.mine(main.querySelector('#mine'), s);
    main.querySelector('#done').onclick = () => { if (!Store.s.done[s.id]) { Store.markDone(s.id); Store.addXP(5); App.refreshStats(); UI.toast('+5 XP 🎵'); } this.detail(main, id); };
  },

  /** Khu “Nhạc & lời của bạn”: chọn tệp mp3 và dán lời — chỉ lưu trên thiết bị này. */
  async mine(box, s) {
    if (!box) return; if (!Media.supported) { box.textContent = 'Thiết bị không hỗ trợ lưu nhạc local.'; return; }
    const { esc, icon, sayBtn } = UI;
    const m = (await Media.get(s.id).catch(() => null)) || {};
    if (!document.body.contains(box)) return;
    this.cleanup?.();
    const timed = parseSongLrc(m.lrc || '');
    const url = m.audio ? URL.createObjectURL(m.audio) : (s.audio || '');
    const lines = String(m.lyrics || '').split('\n').map(x => x.trim()).filter(Boolean);
    box.innerHTML = `<section class="card my-media">
      <h3>🎧 Nhạc & lời của bạn <small class="muted">(chỉ lưu trên máy này)</small></h3>
      ${url ? `<audio id="au" controls preload="metadata" src="${esc(url)}"></audio>
        <div class="row"><label class="switch"><input type="checkbox" id="loop"> Lặp lại</label>
        <select id="spd" aria-label="Tốc độ phát">${[0.5, 0.75, 0.9, 1, 1.25].map(r => `<option value="${r}" ${r === 1 ? 'selected' : ''}>${r}×</option>`).join('')}</select>
        <button class="btn ghost sm" id="markA">A</button><button class="btn ghost sm" id="markB">B</button><button class="btn ghost sm" id="clearAB">Xóa A–B</button><span id="abStatus" class="small muted"></span>
        ${m.audio ? `<button class="btn ghost sm" id="rmA">${icon('x')} Xóa nhạc</button>` : ''}</div>` : `<p class="small muted">Chọn tệp nhạc (mp3, m4a…) có trên điện thoại/máy tính để nghe ngay trong app, kể cả khi không có mạng.</p>`}
      <label class="btn ghost sm">${icon('music')} ${m.audio ? 'Đổi tệp nhạc' : 'Chọn tệp nhạc'}<input type="file" id="af" accept="audio/*" hidden></label>
      <label class="btn ghost sm">Import LRC<input type="file" id="lrcFile" accept=".lrc,.txt" hidden></label>
      ${timed.length ? `<button class="btn ghost sm" id="rmLrc">Xóa LRC</button><div class="lyrics timed-lyrics">${timed.map((l,i) => `<button class="lyr timed-line" data-time="${l.time}" lang="ja">${esc(l.lyric)}</button>`).join('')}</div>` : ''}
      ${lines.length ? `<h3 class="section-title">Lời bài hát</h3><div class="lyrics">${lines.map(l => { const [jp, vi = ''] = l.split('|'); return `<div class="lyr"><p lang="ja">${esc(jp)} ${sayBtn(jp, '', 'icon-btn sm')}</p>${vi ? `<small class="tr">${esc(vi)}</small>` : ''}</div>`; }).join('')}</div>` : ''}
      <details ${lines.length ? '' : 'open'}><summary class="small"><b>${lines.length ? 'Sửa lời' : 'Dán lời bài hát'}</b></summary>
        <p class="small muted">Mỗi dòng một câu. Muốn thêm nghĩa thì viết: <code>câu tiếng Nhật | nghĩa tiếng Việt</code></p>
        <textarea id="ly" lang="ja" placeholder="上を向いて歩こう | Hãy ngẩng mặt lên mà bước đi">${esc(m.lyrics || '')}</textarea>
        <button class="btn sm" id="saveLy">Lưu lời</button></details>
    </section>`;
    const au = box.querySelector('#au');
    this.cleanup = () => { if (au) { au.pause(); au.removeAttribute('src'); au.load(); } if (m.audio && url) URL.revokeObjectURL(url); this.cleanup = null; };
    box.querySelector('#lrcFile').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { if (f.size > 200000) throw Error('LRC tối đa 200 KB'); const lrc = await f.text(); if (!parseSongLrc(lrc).length) throw Error('Không có mốc thời gian hợp lệ'); await Media.put(s.id, { lrc }); if (box.isConnected) this.mine(box,s); } catch(err) { UI.toast(err.message); } };
    box.querySelector('#rmLrc')?.addEventListener('click', async () => { try { await Media.del(s.id,'lrc'); if (box.isConnected) this.mine(box,s); } catch(err) { UI.toast(err.message); } });
    if (au) {
      let a = null, b = null, active = -1;
      const status = () => { box.querySelector('#abStatus').textContent = a === null ? '' : `A ${a.toFixed(1)}s` + (b === null ? '' : ` – B ${b.toFixed(1)}s`); };
      box.querySelector('#markA').onclick = () => { a = au.currentTime; b = null; status(); };
      box.querySelector('#markB').onclick = () => { if (a === null || au.currentTime <= a + 0.25) return UI.toast('Đặt A trước, B sau A'); b = au.currentTime; au.currentTime = a; status(); };
      box.querySelector('#clearAB').onclick = () => { a = b = null; status(); };
      const rows = [...box.querySelectorAll('.timed-line')];
      rows.forEach(r => r.onclick = () => { if (Number.isFinite(au.duration)) au.currentTime = Math.min(+r.dataset.time, au.duration); });
      au.addEventListener('play', () => Speech.stop());
      au.addEventListener('error', () => UI.toast('Không phát được tệp nhạc trên thiết bị này'));
      au.addEventListener('timeupdate', () => { if (b !== null && au.currentTime >= b) au.currentTime = a; let i = timed.findIndex(l => l.time > au.currentTime); i = i < 0 ? timed.length-1 : i-1; if (i !== active) { rows[active]?.classList.remove('now'); rows[i]?.classList.add('now'); active = i; } });
    }
    if (au) { box.querySelector('#loop').onchange = e => { au.loop = e.target.checked; }; box.querySelector('#spd').onchange = e => { au.playbackRate = +e.target.value; }; }
    box.querySelector('#af').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      if (!f.size || !(f.type.startsWith('audio/') || /\.(mp3|m4a|aac|wav|ogg|flac)$/i.test(f.name))) { UI.toast('Chọn tệp âm thanh hợp lệ'); return; }
      if (f.size > 40e6) { UI.toast('Tệp tối đa 40 MB'); return; }
      try { await Media.put(s.id, { audio: f, audioName: f.name }); UI.toast('Đã lưu nhạc trên máy này 🎵'); if (box.isConnected) this.mine(box, s); } catch (err) { UI.toast('Không lưu được: ' + err.message); }
    };
    box.querySelector('#rmA')?.addEventListener('click', async () => { if (confirm('Xóa tệp nhạc của bài này khỏi máy?')) { try { await Media.del(s.id, 'audio'); if (box.isConnected) this.mine(box, s); } catch(err) { UI.toast(err.message); } } });
    box.querySelector('#saveLy').onclick = async () => { const t = box.querySelector('#ly').value.slice(0, 20000); try { if (t.trim()) await Media.put(s.id, { lyrics: t }); else await Media.del(s.id, 'lyrics'); UI.toast('Đã lưu lời'); if (box.isConnected) this.mine(box, s); } catch (err) { UI.toast('Không lưu được: ' + err.message); } };
  },
};
