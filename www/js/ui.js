'use strict';
/* Tiện ích giao diện dùng chung: escape, icon, furigana, toast, pháo hoa giấy. */
const UI = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const P = {
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    cards: '<rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v13"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/>',
    grammar: '<path d="M4 6h16M4 12h10M4 18h7"/><path d="m15 18 3-6 3 6m-5-2h4"/>',
    ear: '<path d="M6 9a6 6 0 1 1 12 0c0 3-2 4-3 5.5S14 18 12 20a3 3 0 0 1-5-2"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-1.5 2-1.5 3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    vol: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    flame: '<path d="M12 22c4 0 7-2.7 7-7 0-3-1.5-5.5-3.5-7.5.2 2-1 3.5-2.5 3.5C14 7 12 4 9 2c.5 3-3 6-3.8 8.3C4.5 12.4 5 14 5 15c0 4.3 3 7 7 7z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
    play: '<path d="M7 4v16l13-8z"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    back: '<path d="M15 18l-6-6 6-6"/>', next: '<path d="M9 18l6-6-6-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>', eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3a3 3 0 0 1-3 4M7 5H4a3 3 0 0 0 3 4"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>', refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
    data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    phrase: '<path d="M7 8h10M7 12h6"/><path d="M5 3h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6l-5 4v-4H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  };
  const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

  const hasKanji = s => /[㐀-鿿々]/.test(s || '');
  /* Hiển thị furigana cho cả từ (đặt cách đọc trên toàn cụm). */
  function ruby(jp, kana, show = Store.settings.furigana) {
    if (!show || !kana || !hasKanji(jp) || jp === kana) return esc(jp);
    const k = kana.split(/[・、,]/)[0];
    // tách đuôi okurigana chung để furigana gọn hơn: 食べる/たべる → 食<rt>た</rt>べる
    let a = jp, b = k, tail = '';
    while (a.length > 1 && b.length > 1 && a.at(-1) === b.at(-1) && !hasKanji(a.at(-1))) { tail = a.at(-1) + tail; a = a.slice(0, -1); b = b.slice(0, -1); }
    let head = '';
    while (a.length > 1 && b.length > 1 && a[0] === b[0] && !hasKanji(a[0])) { head += a[0]; a = a.slice(1); b = b.slice(1); }
    return `${esc(head)}<ruby>${esc(a)}<rt>${esc(b)}</rt></ruby>${esc(tail)}`;
  }

  const chip = (catKey, extra = '') => { const c = DB.cat(catKey); return `<span class="chip" style="--c:${c.color}">${esc(c.icon)} ${esc(c.short || c.label)}${extra}</span>`; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const fmt = n => Number(n).toLocaleString('vi-VN');

  function ring(pct, size = 92, stroke = 9, label = '') {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${Math.round(p * 100)}%"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" class="ring-bg"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>${label ? `<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle">${label}</text>` : ''}</svg>`;
  }

  let toastT = 0;
  function toast(msg, ms = 2600) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms);
  }

  /* Pháo hoa giấy khi hoàn thành bài */
  function confetti(n = 140) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = $('#confetti'), ctx = cv.getContext('2d'), dpr = devicePixelRatio || 1;
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cv.style.display = 'block';
    const colors = ['#f2789f', '#ffb84d', '#5b8def', '#34c38f', '#b38cf2', '#ff6b6b'];
    const ps = Array.from({ length: n }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .35, vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 4, r: Math.random() * 6 + 4, c: pick(colors), a: Math.random() * 6, va: (Math.random() - .5) * .4, sakura: Math.random() < .35 }));
    let f = 0;
    (function tick() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of ps) {
        p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
        if (p.sakura) { ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .6, 0, 0, 7); ctx.fill(); } else ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
        ctx.restore();
      }
      if (++f < 150) requestAnimationFrame(tick); else { ctx.clearRect(0, 0, innerWidth, innerHeight); cv.style.display = 'none'; }
    })();
  }

  /* Nút đọc: data-say="text" data-role="a|b" */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]'); if (!b) return;
    e.stopPropagation(); Speech.say(b.dataset.say, { role: b.dataset.role || 'a', el: b });
  });
  const sayBtn = (text, label = '', cls = 'icon-btn', role = 'a') => `<button class="${cls}" data-say="${esc(text)}" data-role="${role}" aria-label="Nghe: ${esc(text)}" title="Nghe">${icon('vol')}${label ? `<span>${esc(label)}</span>` : ''}</button>`;

  const cheer = () => pick(['よくできました！', 'すごい！', 'その調子！', 'がんばったね！', 'さすが！', '完璧です！']);

  /* Tìm kiếm: romaji → hiragana, katakana → hiragana, bỏ dấu tiếng Việt. */
  const RK = (() => {
    const m = {}, V = 'aiueo', H = 'あいうえお';
    const rows = { k: 'かきくけこ', s: 'さしすせそ', t: 'たちつてと', n: 'なにぬねの', h: 'はひふへほ', m: 'まみむめも', r: 'らりるれろ', g: 'がぎぐげご', z: 'ざじずぜぞ', d: 'だぢづでど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ' };
    [...V].forEach((v, i) => m[v] = H[i]);
    for (const [c, k] of Object.entries(rows)) [...V].forEach((v, i) => m[c + v] = k[i]);
    Object.assign(m, { ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ', si: 'し', ti: 'ち', tu: 'つ', hu: 'ふ', zi: 'じ', di: 'ぢ', du: 'づ', la: 'ぁ', '-': 'ー' });
    const yo = { ky: 'き', sh: 'し', ch: 'ち', ny: 'に', hy: 'ひ', my: 'み', ry: 'り', gy: 'ぎ', j: 'じ', by: 'び', py: 'ぴ', sy: 'し', ty: 'ち', zy: 'じ', jy: 'じ', cy: 'ち' };
    for (const [c, k] of Object.entries(yo)) { m[c + 'a'] = k + 'ゃ'; m[c + 'u'] = k + 'ゅ'; m[c + 'o'] = k + 'ょ'; if (c === 'sh' || c === 'ch' || c === 'j') m[c + 'e'] = k + 'ぇ'; }
    m.shi = 'し'; m.chi = 'ち'; m.ji = 'じ';
    return m;
  })();
  function toKana(str) {
    const s = String(str).toLowerCase(); let out = '', i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === s[i + 1] && /[bcdfghjkmpqrstvwxyz]/.test(c) && c !== 'n') { out += 'っ'; i++; continue; }
      let hit = false;
      for (const L of [3, 2, 1]) { const k = s.substr(i, L); if (RK[k]) { out += RK[k]; i += L; hit = true; break; } }
      if (hit) continue;
      if (c === 'n') { out += 'ん'; i++; continue; }
      out += c; i++;
    }
    return out;
  }
  const hira = s => String(s).replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const fold = s => String(s).toLowerCase().normalize('NFKC').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').normalize('NFC');
  /** Hàm so khớp tìm kiếm: q có thể là kanji, kana, romaji hoặc tiếng Việt có/không dấu. */
  function matcher(q) {
    q = String(q).trim(); if (!q) return () => true;
    const fq = fold(q), kq = /^[a-z' -]+$/i.test(q) ? toKana(q.replace(/[' ]/g, '')) : null, hq = hira(q.normalize('NFKC'));
    return (...fields) => { const t = fields.join(' '); const f = fold(t); if (f.includes(fq)) return true; const h = hira(t); return h.includes(hq) || (kq && !/[a-z]/.test(kq) && h.includes(kq)); };
  }

  return { toKana, matcher, fold, esc, $, $$, icon, ruby, hasKanji, chip, shuffle, sample, pick, fmt, ring, toast, confetti, sayBtn, cheer };
})();
