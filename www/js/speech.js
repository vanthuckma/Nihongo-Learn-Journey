'use strict';
/* Giọng đọc tiếng Nhật (Web Speech API) + nhận diện giọng nói để luyện phát âm. */
const Speech = (() => {
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let voices = [], run = 0, cancelListen = null; const pending = new Set();
  const PREFER = [/premium|enhanced|拡張|高品質/i, /Kyoko|Otoya|O-ren|Hattori/i, /Nanami|Keita|Aoi|Daichi|Mayu|Naoki|Shiori/i, /Google/i, /Haruka|Ayumi|Ichiro|Sayaka/i];
  const score = v => { let sc = 0; PREFER.forEach((re, i) => { if (re.test(v.name)) sc += 50 - i * 8; }); if (/Online|Natural|Neural/i.test(v.name)) sc += 30; return sc; };

  function refresh() {
    if (!synth) return;
    voices = synth.getVoices().filter(v => /^ja([-_]|$)/i.test(v.lang)).sort((a, b) => score(b) - score(a));
    document.dispatchEvent(new Event('voices'));
  }
  if (synth) { refresh(); synth.addEventListener?.('voiceschanged', refresh); setTimeout(refresh, 600); setTimeout(refresh, 2000); }

  function pick(role) {
    const st = Store.settings, want = role === 'b' ? st.voiceB : st.voiceA;
    return voices.find(v => v.voiceURI === want) || (role === 'b' && voices.length > 1 ? voices[1] : voices[0]) || null;
  }
  function stop() { run++; cancelListen?.(); for (const end of [...pending]) end(false); if (synth) synth.cancel(); document.querySelectorAll('.speaking').forEach(e => e.classList.remove('speaking')); }

  /* Đọc một câu. Trả về Promise khi đọc xong (hoặc bị dừng). */
  function say(text, { role = 'a', rate, el, keep } = {}) {
    if (!keep) stop();
    const token = run;
    return new Promise(resolve => {
      if (!synth) { UI.toast('Thiết bị không hỗ trợ đọc tiếng Nhật'); return resolve(false); }
      const clean = String(text).replace(/[〜~＿_]+/g, '…').replace(/（[^）]*）|\([^)]*\)/g, '');
      const u = new SpeechSynthesisUtterance(clean);
      const v = pick(role); if (v) u.voice = v; u.lang = 'ja-JP';
      u.rate = Number(rate || Store.settings.rate || 1); u.pitch = role === 'b' && voices.length < 2 ? 0.85 : 1;
      if (el) el.classList.add('speaking');
      const end = ok => { pending.delete(end); if (el) el.classList.remove('speaking'); resolve(ok && token === run); };
      u.onend = () => end(true); u.onerror = () => end(false);
      pending.add(end);
      try { synth.speak(u); } catch { end(false); }
      if (!voices.length && !say.warned) { say.warned = true; setTimeout(() => { if (!voices.length) UI.toast('Chưa có giọng Nhật trên máy. Xem Cài đặt → Giọng đọc để cài thêm.', 5000); }, 800); }
    });
  }
  async function sequence(items, { onLine, gap = 350, pauseFor } = {}) {
    stop(); const token = run;
    for (let i = 0; i < items.length; i++) {
      if (token !== run) return false;
      onLine?.(i);
      const ok = await say(items[i].text, { role: items[i].role, el: items[i].el, keep: true });
      if (!ok || token !== run) return false;
      const wait = pauseFor ? pauseFor(items[i]) : gap;
      await new Promise(r => setTimeout(r, wait));
    }
    onLine?.(-1); return true;
  }

  /* ---------- Nhận diện giọng nói ---------- */
  const canListen = !!Rec;
  function listen({ timeout = 8000 } = {}) {
    return new Promise((resolve, reject) => {
      if (!Rec) return reject(Error('unsupported'));
      stop();
      const r = new Rec(); r.lang = 'ja-JP'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
      let done = false; const finish = (fn, v) => { if (done) return; done = true; cancelListen = null; clearTimeout(t); try { r.stop(); } catch { /* */ } fn(v); };
      const t = setTimeout(() => finish(resolve, []), timeout);
      cancelListen = () => { finish(resolve, []); try { r.abort(); } catch {} };
      r.onresult = e => { const alts = []; for (const res of e.results) for (const a of res) alts.push(a.transcript); finish(resolve, alts); };
      r.onerror = e => finish(reject, Error(e.error || 'error'));
      r.onend = () => finish(resolve, []);
      try { r.start(); } catch (e) { finish(reject, e); }
    });
  }

  /* So khớp câu nói với đáp án (0–100). So cả chữ Hán lẫn cách đọc kana nếu có. */
  const kata2hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const norm = s => kata2hira(String(s).normalize('NFKC')).replace(/[\s、。，．,.!?！？「」『』（）()・…〜~ー\-]/g, '').toLowerCase();
  function lev(a, b) {
    a = [...a]; b = [...b]; const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n);
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[n];
  }
  function similarity(heardList, targets) {
    let best = 0;
    for (const h of heardList) for (const t of targets) {
      if (!t) continue; const a = norm(h), b = norm(t); if (!a || !b) continue;
      best = Math.max(best, Math.round(100 * (1 - lev(a, b) / Math.max(a.length, b.length))));
    }
    return best;
  }

  /* Thông báo lỗi micro/nhận diện dễ hiểu. Không có nhận diện thì vẫn luyện bằng ghi âm + tự đánh giá (không đưa điểm giả). */
  function errMsg(e) {
    const c = String(e?.message || e || '');
    if (/not-allowed|denied|permission/i.test(c)) return 'Chưa cho phép dùng micro. iPhone: Cài đặt → Safari → Micro → Cho phép (hoặc chạm “aA” trên thanh địa chỉ).';
    if (/network/i.test(c) || !navigator.onLine) return 'Nhận diện giọng nói cần mạng trên thiết bị này. Khi offline, hãy ghi âm, nghe lại và tự đánh giá.';
    if (/no-speech|aborted/i.test(c)) return 'Chưa nghe thấy giọng nói. Hãy nói to, rõ hơn và thử lại.';
    if (/audio-capture/i.test(c)) return 'Không tìm thấy micro trên thiết bị.';
    return 'Không dùng được nhận diện giọng nói (' + c + '). Hãy dùng ghi âm và tự đánh giá.';
  }
  return { say, stop, sequence, listen, canListen, errMsg, similarity, get voices() { return voices; }, get supported() { return !!synth; }, refresh };
})();
