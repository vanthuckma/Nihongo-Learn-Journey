'use strict';
/* Shadowing & phát âm chuẩn: nghe → nói đè theo → ghi âm giọng mình để so sánh → chấm điểm bằng nhận diện giọng nói. */
const Tips = {
  /** Gợi ý phát âm tự động cho một câu tiếng Nhật. */
  of(jp) {
    const t = [];
    if (/っ|ッ/.test(jp)) t.push(['っ', 'Âm ngắt っ: dừng 1 nhịp trước phụ âm sau (きって = ki-t-te), không đọc thành “tư”.']);
    if (/ー|おう|こう|そう|とう|のう|ほう|もう|よう|ろう|ごう|ぞう|どう|ぼう|ぽう|きょう|しょう|ちょう|にょう|りょう|じょう|えい|けい|せい|てい|めい|れい|げい|ぜい|でい|べい/.test(jp)) t.push(['ー', 'Trường âm: kéo dài gấp đôi (こうじょう = ko-o-jo-o). Đọc ngắn sẽ thành từ khác.']);
    if (/ん/.test(jp)) t.push(['ん', 'ん là 1 nhịp riêng: こんにちは = ko-n-ni-chi-wa (5 nhịp).']);
    if (/(です|ます|ました|ません)[。、！？]?$|(です|ます)[かね。]/.test(jp)) t.push(['す', 'Cuối です／ます: âm “u” gần như câm → “des”, “mas”.']);
    if (/[きしちひぴ][かきくけこたちつてと]|[くすつふぷ][かきくけこさしすせそたちつてと]/.test(jp)) t.push(['ɨ', 'Nguyên âm i/u nằm giữa 2 phụ âm vô thanh thường bị câm: した → “sh’ta”, つくえ → “ts’kue”.']);
    if (/[ゃゅょャュョ]/.test(jp)) t.push(['ゃ', 'Âm ghép (きゃ, しゅ, ちょ…) chỉ là 1 nhịp, đọc liền không tách.']);
    if (/[らりるれろ]/.test(jp)) t.push(['ら', 'Âm ら行: đầu lưỡi chạm nhẹ lợi trên, giữa “l” và “r”, không rung lưỡi.']);
    if (/[？?]$|か[。？?]?$/.test(jp)) t.push(['↗', 'Câu hỏi: lên giọng nhẹ ở cuối câu.']);
    if (/は[、,]|は[^ぁ-ん]/.test(jp)) t.push(['は', 'Trợ từ は đọc là “wa”, へ đọc là “e”, を đọc là “o”.']);
    return t.slice(0, 4);
  },
};

const Rec = {
  supported: !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder),
  async record(maxMs = 12000, onStop) {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    return new Promise((resolve, reject) => {
      let mr, timer, settled = false; const chunks = [];
      const finish = (err) => {
        if (settled) return; settled = true; clearTimeout(timer);
        stream.getTracks().forEach(t => t.stop());
        if (err) reject(err); else resolve(URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })));
      };
      try {
        mr = new MediaRecorder(stream);
        mr.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
        mr.onstop = () => finish(); mr.onerror = e => finish(e.error || Error('Recorder error'));
        const stop = () => { if (mr.state !== 'inactive') mr.stop(); };
        mr.start(); timer = setTimeout(stop, maxMs); onStop?.(stop);
      } catch (e) { finish(e); }
    });
  },
};

Views.shadow = {
  title: args => { if (!args[0]) return 'Shadowing'; const s = Views.shadow.source(args[0]); return s ? s.title : 'Shadowing'; },
  back: args => args[0] ? 'shadow' : 'learn',
  filter: 'dlg',
  source(key) {
    if (key.startsWith('ph:')) { const s = DB.phrases.find(p => p.id === key.slice(3)); return s && { key, title: s.name, jp: s.jp, level: '', lines: s.items.map(it => ({ jp: it.jp, vi: it.vi, r: 'A' })) }; }
    const d = DB.dialogs.find(x => x.id === key); return d && { key, title: d.title, jp: d.jp, level: d.level, cat: d.cat, lines: d.lines, roles: d.roles };
  },
  rec(key) { const s = Store.s.shadow || (Store.s.shadow = {}); return s[key]; },
  render(main, args) { args[0] ? this.player(main, args[0]) : this.hub(main); },

  hub(main) {
    const { esc, icon } = UI;
    const f = this.filter;
    const items = f === 'dlg' ? DB.dialogs.map(d => ({ key: d.id, title: d.title, sub: `${DB.cat(d.cat).short} · ${d.level} · ${d.lines.length} câu`, color: DB.cat(d.cat).color }))
      : DB.phrases.map(s => ({ key: 'ph:' + s.id, title: `${s.icon} ${s.name}`, sub: `${s.items.length} câu`, color: '#e8833a' }));
    const doneN = Object.keys(Store.s.shadow || {}).length;
    main.innerHTML = `<section class="card shadow-hero">
        <h2>🔁 Shadowing — nói như người bản xứ</h2>
        <p class="small">Shadowing là nói đuổi theo giọng mẫu, chậm hơn nửa nhịp, bắt chước cả <b>ngữ điệu, nhịp mora và chỗ ngắt hơi</b>. Mỗi ngày 10–15 phút giúp nghe nhanh hơn và nói tự nhiên hơn rõ rệt.</p>
        <ol class="steps small">
          <li><b>Nghe hiểu</b>: nghe câu, đọc nghĩa cho hiểu rõ.</li>
          <li><b>Lẩm nhẩm</b>: nói nhỏ theo, chưa cần nhìn chữ.</li>
          <li><b>Đọc đồng thời</b>: nhìn chữ và đọc cùng lúc với giọng mẫu.</li>
          <li><b>Shadowing</b>: ẩn chữ, nói đuổi theo; ghi âm lại và so với giọng mẫu.</li>
        </ol>
        <p class="small muted">${doneN} bài đã luyện · ${Speech.canListen ? '🎙 Thiết bị có nhận diện giọng nói (đo độ khớp, không phải điểm phát âm chuẩn)' : '⚠️ Trình duyệt này chưa hỗ trợ nhận diện giọng nói (dùng Chrome/Edge hoặc Safari mới)'}${Rec.supported ? ' · 🎧 Ghi âm so sánh được' : ''}</p>
      </section>
      <div class="seg">${[['dlg', `💬 Hội thoại (${DB.dialogs.length})`], ['ph', `🗂 Mẫu câu (${DB.phrases.length})`]].map(([v, l]) => `<button data-f="${v}" class="${f === v ? 'on' : ''}">${l}</button>`).join('')}</div>
      <div class="sh-list">${items.map(it => { const r = this.rec(it.key); return `<a class="sh-item" href="#/shadow/${encodeURIComponent(it.key)}" style="--c:${it.color}">
        <span class="sh-txt"><b>${esc(it.title)}</b><small>${esc(it.sub)}</small></span>
        ${r ? `<span class="sh-score ${r.best >= 85 ? 'great' : r.best >= 60 ? 'ok' : ''}">${r.best != null ? r.best + '% khớp' : '✓'}</span>` : `<span class="sh-go">${icon('next')}</span>`}</a>`; }).join('')}</div>`;
    main.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { this.filter = b.dataset.f; this.hub(main); });
  },

  player(main, key) {
    const { esc, icon, sayBtn } = UI;

    const src = this.source(key);
    if (!src) { main.innerHTML = '<p>Không tìm thấy bài.</p>'; return; }
    const st = { i: 0, rate: 0.9, view: 'text', scores: {}, recUrl: null, stopRec: null, busy: false };
    let generation = 0, recording = false, audio = null;
    const cleanup = () => { generation++; st.busy = false; st.stopRec?.(); st.stopRec = null; recording = false; if (audio) { audio.pause(); audio = null; } if (st.recUrl) { URL.revokeObjectURL(st.recUrl); st.recUrl = null; } Speech.stop(); };
    this.cleanup = cleanup;
    const L = src.lines;
    const role = l => l.r === 'B' ? 'b' : 'a';

    const draw = () => {
      const l = L[st.i], tips = Tips.of(l.jp), sc = st.scores[st.i];
      main.innerHTML = `<div class="study-top"><div class="progress"><i style="width:${(st.i) / L.length * 100}%"></i></div><span class="muted small">${st.i + 1}/${L.length}</span></div>
        <div class="sh-tools"><div class="seg" id="view">${[['text', '👀 Hiện chữ'], ['vi', '🇻🇳 Chỉ nghĩa'], ['blind', '🙈 Ẩn hết']].map(([v, t]) => `<button data-v="${v}" class="${st.view === v ? 'on' : ''}">${t}</button>`).join('')}</div>
        <select id="rate" aria-label="Tốc độ">${[0.6, 0.75, 0.9, 1, 1.05, 1.25].map(r => `<option value="${r}" ${Math.abs(r - st.rate) < .01 ? 'selected' : ''}>${r === 0.6 ? '🐢 ' : ''}${r}×</option>`).join('')}</select></div>
        <section class="card sh-card ${st.view}">
          ${src.roles && l.r ? `<p class="eyebrow">${esc(src.roles[l.r] || l.r)}</p>` : ''}
          <p class="sh-jp" lang="ja">${esc(l.jp)}</p>
          <p class="sh-vi">${esc(l.vi)}</p>
          <div class="row center sh-main">
            <button class="btn" id="play">${icon('vol')} Nghe</button>
            <button class="btn ghost" id="loop">🔁 Lặp ×3</button>
            <button class="btn ghost" id="slow">🐢 Chậm</button>
          </div>
          <div class="row center">
            ${Speech.canListen ? `<button class="btn mic" id="mic">${icon('mic')} Nói & đo độ khớp</button>` : ''}
            ${Rec.supported ? `<button class="btn ghost" id="rec">⏺ Ghi âm giọng tôi</button>` : ''}
          </div>
          <div id="res">${sc != null ? `<p class="score-inline ${sc >= 85 ? 'great' : sc >= 60 ? 'ok' : 'bad'}">${sc}% khớp</p>` : ''}</div>
          <div id="cmp"></div>
          <div class="row center self-rate" role="group" aria-label="Tự đánh giá câu này"><span class="small muted">Tự đánh giá:</span>
            <button class="btn ghost sm ${st.self?.[st.i] === 0 ? 'on' : ''}" data-self="0" aria-pressed="${st.self?.[st.i] === 0}">😅 Chưa được</button>
            <button class="btn ghost sm ${st.self?.[st.i] === 1 ? 'on' : ''}" data-self="1" aria-pressed="${st.self?.[st.i] === 1}">😊 Ổn rồi</button></div>
          ${Rec.supported ? '<p class="small muted center">Bản ghi âm chỉ nằm tạm trên máy này, không gửi đi đâu và mất khi rời trang.</p>' : ''}
        </section>
        ${tips.length ? `<section class="card tips"><h3>🎯 Mẹo phát âm câu này</h3>${tips.map(([k, v]) => `<p class="tip"><span class="tip-k" lang="ja">${esc(k)}</span>${esc(v)}</p>`).join('')}</section>` : ''}
        <div class="row sh-nav"><button class="btn ghost" id="prev" ${st.i ? '' : 'disabled'}>${icon('back')} Câu trước</button>
        <button class="btn ghost" id="auto">▶ Tự chạy cả bài</button>
        <button class="btn" id="next">${st.i + 1 < L.length ? 'Câu tiếp' : 'Hoàn thành'} ${icon('next')}</button></div>`;
      bind();
    };
    const sayLine = (rate = st.rate) => Speech.say(L[st.i].jp, { role: role(L[st.i]), rate, el: main.querySelector('.sh-jp') });
    const showScore = (score, heard) => {
      st.scores[st.i] = Math.max(score, st.scores[st.i] || 0);
      const msg = score >= 85 ? 'Văn bản nhận diện khớp cao. Hãy tự nghe lại ngữ điệu và nhịp.' : score >= 60 ? 'Văn bản nhận diện khớp một phần — nghe lại câu mẫu.' : 'Độ khớp văn bản thấp; có thể do nhận diện hoặc cách nói. Thử lại nếu muốn.';
      main.querySelector('#res').innerHTML = `<p class="score-inline ${score >= 85 ? 'great' : score >= 60 ? 'ok' : 'bad'}">${score}% khớp</p><p class="small">${msg}</p>${heard ? `<p class="small muted">Máy nghe được: <span lang="ja">${esc(heard)}</span></p>` : ''}`;
      App.refreshStats();
    };
    const listenScore = async () => {
      const mic = main.querySelector('#mic'); if (!mic) return; mic.classList.add('listening'); mic.disabled = true;
      try { const heard = await Speech.listen(); if (!mic.isConnected) return; if (heard.length) showScore(Speech.similarity(heard, [L[st.i].jp]), heard[0]); else UI.toast("Không nhận được văn bản; chưa có kết quả đánh giá."); }
      catch (e) { UI.toast(Speech.errMsg(e), 5000); }
      finally { mic.classList.remove('listening'); mic.disabled = false; }
    };
    function bind() {
      const $ = s => main.querySelector(s);
      main.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { cleanup(); st.view = b.dataset.v; draw(); });
      $('#rate').onchange = e => { st.rate = +e.target.value; };
      $('#play').onclick = () => sayLine();
      $('#slow').onclick = () => sayLine(0.6);
      $('#loop').onclick = async () => { cleanup(); const token = generation; for (let k = 0; k < 3 && token === generation; k++) { const ok = await Speech.say(L[st.i].jp, { role: role(L[st.i]), rate: st.rate, el: $('.sh-jp'), keep: k > 0 }); if (!ok || token !== generation) return; await new Promise(r => setTimeout(r, 1200 + [...L[st.i].jp].length * 160 / st.rate)); } };
      $('#mic')?.addEventListener('click', listenScore);
      main.querySelectorAll('[data-self]').forEach(b => b.onclick = () => { st.self = st.self || {}; const first = st.self[st.i] == null; st.self[st.i] = +b.dataset.self; main.querySelectorAll('[data-self]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); if (first && +b.dataset.self) { Store.addXP(1); App.refreshStats(); } });
      $('#rec')?.addEventListener('click', async e => {
        const b = e.currentTarget;
        if (st.stopRec) { st.stopRec(); return; }
        if (recording) return;
        cleanup(); recording = true; const token = generation;
        try {
          b.textContent = '⏹ Dừng ghi'; b.classList.add('rec-on');
          const url = await Rec.record(15000, stop => { if (token !== generation) stop(); else st.stopRec = stop; });
          if (token !== generation || !b.isConnected) { URL.revokeObjectURL(url); return; }
          recording = false; st.stopRec = null; if (st.recUrl) URL.revokeObjectURL(st.recUrl); st.recUrl = url;
          b.textContent = '⏺ Ghi âm lại'; b.classList.remove('rec-on');
          $('#cmp').innerHTML = `<div class="cmp"><p class="small"><b>So sánh:</b> nghe giọng mẫu rồi nghe giọng bạn — chú ý độ dài trường âm, っ và lên/xuống giọng.</p>
            <div class="row center"><button class="btn ghost sm" id="pa">${icon('vol')} Giọng mẫu</button><button class="btn ghost sm" id="pb">${icon('play')} Giọng tôi</button><button class="btn ghost sm" id="pab">⇄ Mẫu → Tôi</button></div></div>`;
          audio = new Audio(url);
          const playMine = () => new Promise(r => { if (token !== generation || !audio) return r(); audio.currentTime = 0; audio.onended = r; audio.play().catch(r); });
          $('#pa').onclick = () => sayLine(); $('#pb').onclick = () => { Speech.stop(); playMine(); };
          $('#pab').onclick = async () => { if (await sayLine()) { await new Promise(r => setTimeout(r, 300)); playMine(); } };
        } catch (err) { if (token !== generation) return; recording = false; st.stopRec = null; b.textContent = '⏺ Ghi âm giọng tôi'; b.classList.remove('rec-on'); UI.toast('Không ghi âm được: ' + err.message); }
      });
      $('#prev').onclick = () => { cleanup(); st.i--; draw(); };
      $('#next').onclick = () => { cleanup(); if (st.i + 1 < L.length) { st.i++; draw();  } else finish(); };
      $('#auto').onclick = auto;
      main.onkeydown = e => { if (e.key === ' ' && e.target.tagName !== 'SELECT') { e.preventDefault(); sayLine(); } else if (e.key === 'ArrowRight') $('#next').click(); else if (e.key === 'ArrowLeft' && st.i) $('#prev').click(); };
    }
    async function auto() {
      const b = main.querySelector('#auto');
      if (st.busy) { cleanup(); draw(); return; }
      cleanup(); st.busy = true; const token = generation;
      for (; st.i < L.length && st.busy; st.i++) {
        draw(); main.querySelector('#auto').textContent = '⏸ Dừng tự chạy';
        main.querySelector('#auto').onclick = () => { cleanup(); draw(); };
        const ok = await sayLine(); if (token !== generation) return; if (!ok || !st.busy) break;
        main.querySelector('#res').innerHTML = '<p class="turn-tip">🔁 Đến lượt bạn — nói lặp lại…</p>';
        if (Speech.canListen) { await listenScore(); await new Promise(r => setTimeout(r, 900)); }
        else await new Promise(r => setTimeout(r, 1300 + [...L[st.i].jp].length * 180 / st.rate));
        if (!st.busy || token !== generation) return;
        if (st.i + 1 >= L.length) { st.busy = false; finish(); return; }
      }
      if (token !== generation) return; st.busy = false; if (main.querySelector('#auto')) { draw(); }
      void b;
    }
    function finish() {
      cleanup(); main.onkeydown = null;
      const vals = Object.values(st.scores), avg = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
      const S = Store.s.shadow || (Store.s.shadow = {}), old = S[key];
      S[key] = { best: avg != null ? Math.max(avg, old?.best ?? 0) : old?.best ?? null, n: (old?.n || 0) + 1, last: Date.now() };
      Store.addXP(8); Store.save(); App.refreshStats(); UI.confetti();
      main.innerHTML = `<section class="card finish"><div class="big-emoji">🔁</div><h2 lang="ja">${UI.cheer()}</h2>
        <p>Đã shadowing ${L.length} câu${avg != null ? ` · độ khớp trung bình <b>${avg}%</b> (${vals.length} câu)` : ''}. +8 XP</p>
        <p class="small muted">Mẹo: luyện lại bài này 3–5 ngày liên tiếp, mỗi lần tăng tốc độ một nấc, đến khi nói được không cần nhìn chữ.</p>
        <div class="row center"><button class="btn" id="again">Luyện lại</button><a class="btn ghost" href="#/shadow">Chọn bài khác</a></div></section>`;
      main.querySelector('#again').onclick = () => Views.shadow.player(main, key);
    }
    draw();
  },
};
