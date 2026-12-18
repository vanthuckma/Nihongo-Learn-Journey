'use strict';
/* Chuẩn hóa toàn bộ nội dung học thành một kho DB duy nhất.
   - data/content.js (bản 5.x) giữ nguyên để không đổi ID từ cũ → tiến độ cũ vẫn dùng được.
   - data/*-v6.js bổ sung nội dung mới. */
const DB = (() => {
  const hash = s => { let h = 0x811c9dc5; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };

  const CATS = [
    { key: 'Từ nối', label: 'Từ nối & biểu đạt', short: 'Từ nối', jp: '接続表現', group: 'topic', color: '#B77947', icon: '🔗', desc: '11 nhóm theo chức năng' },
    { key: 'N5', label: 'Từ vựng N5', short: 'N5', jp: '入門', group: 'level', color: '#1f9d6b', icon: '🌱', desc: 'Nền tảng: chào hỏi, số đếm, sinh hoạt' },
    { key: 'N4', label: 'Từ vựng N4', short: 'N4', jp: '初級', group: 'level', color: '#2b8fd6', icon: '🌿', desc: 'Sơ cấp: đi lại, mua sắm, công việc cơ bản' },
    { key: 'N3', label: 'Từ vựng N3', short: 'N3', jp: '中級', group: 'level', color: '#7a5cd6', icon: '🌸', desc: 'Trung cấp: báo cáo, giải thích, tin tức' },
    { key: 'N2', label: 'Từ vựng N2', short: 'N2', jp: '中上級', group: 'level', color: '#d65c8a', icon: '🎋', desc: 'Trung cao: văn bản công việc, họp, đàm phán' },
    { key: 'N1', label: 'Từ vựng N1', short: 'N1', jp: '上級', group: 'level', color: '#c2453b', icon: '🗻', desc: 'Cao cấp: văn viết, quản lý, chuyên sâu' },
    { key: 'IT & tự động hóa', label: 'IT & tự động hóa', short: 'IT', jp: 'IT・自動化', group: 'topic', color: '#2f6fd6', icon: '💻', desc: 'Lập trình, hệ thống, xử lý ảnh, báo lỗi' },
    { key: 'Điện & PLC', label: 'Điện & PLC', short: 'PLC', jp: '電気・PLC', group: 'topic', color: '#e0a21b', icon: '⚡', desc: 'Ladder, I/O, cảm biến, tủ điện' },
    { key: 'Cơ khí & nhà máy', label: 'Cơ khí & nhà máy', short: 'Cơ khí', jp: '機械・工場', group: 'topic', color: '#e07a2f', icon: '⚙️', desc: 'Đồ gá, dung sai, bảo trì, chất lượng' },
    { key: 'Công trường & xây dựng', label: 'Công trường (現場)', short: '現場', jp: '現場・建設', group: 'topic', color: '#d4552f', icon: '🦺', desc: 'An toàn, KY, chào buổi sáng, thi công' },
    { key: 'Văn phòng & khách hàng', label: 'Văn phòng & khách hàng', short: 'Văn phòng', jp: 'オフィス', group: 'topic', color: '#4a6fa5', icon: '🏢', desc: 'Kính ngữ, email, họp, điện thoại' },
    { key: 'Đời sống', label: 'Đời sống ở Nhật', short: 'Đời sống', jp: '生活', group: 'topic', color: '#3c9d5d', icon: '🏠', desc: 'Thủ tục, bệnh viện, nhà ở, mua sắm' },
    { key: 'Katakana', label: 'Từ ngoại lai (カタカナ語)', short: 'カタカナ語', jp: 'カタカナ語', group: 'topic', color: '#8a5cd6', icon: '🔤', desc: 'Từ mượn hay dùng trong công việc' },
    { key: 'Mẫu câu kaiwa', label: 'Mẫu câu kaiwa', short: 'Mẫu câu', jp: '会話フレーズ', group: 'topic', color: '#e04f7a', icon: '💬', desc: 'Câu nói người Nhật dùng hằng ngày' },
    { key: 'Bài hát', label: 'Từ vựng qua bài hát', short: 'Bài hát', jp: '歌で覚える', group: 'topic', color: '#e8833a', icon: '🎵', desc: 'Từ hay gặp trong các bài hát tiếng Nhật' },
    { key: 'Hiragana', label: 'Hiragana', short: 'ひらがな', jp: 'ひらがな', group: 'kana', color: '#e06b9a', icon: 'あ', desc: 'Bảng chữ mềm' },
    { key: 'Bảng Katakana', label: 'Katakana', short: 'カタカナ', jp: 'カタカナ', group: 'kana', color: '#5c7cd6', icon: 'ア', desc: 'Bảng chữ cứng' },
    { key: 'Kanji N5', label: 'Kanji N5', short: '漢字N5', jp: '漢字', group: 'kanji', color: '#1f9d6b', icon: '日', desc: 'Chữ Hán cơ bản' },
    { key: 'Kanji N4', label: 'Kanji N4', short: '漢字N4', jp: '漢字', group: 'kanji', color: '#2b8fd6', icon: '会', desc: '' },
    { key: 'Kanji N3', label: 'Kanji N3', short: '漢字N3', jp: '漢字', group: 'kanji', color: '#7a5cd6', icon: '術', desc: '' },
    { key: 'Kanji N2', label: 'Kanji N2', short: '漢字N2', jp: '漢字', group: 'kanji', color: '#d65c8a', icon: '寸', desc: '' },
    { key: 'Kanji N1', label: 'Kanji N1', short: '漢字N1', jp: '漢字', group: 'kanji', color: '#c2453b', icon: '妥', desc: '' },
  ];
  const catMap = Object.fromEntries(CATS.map(c => [c.key, c]));
  const cat = k => catMap[k] || { key: k, label: k, short: k, jp: '', group: 'custom', color: '#6b7080', icon: '📝', desc: '' };

  /* ---------- Gói nội dung cập nhật (nhập trong app, lưu trên máy) ---------- */
  let packs = [];
  try { packs = JSON.parse(localStorage.getItem('journey-packs-v1') || '[]'); if (!Array.isArray(packs)) packs = []; } catch (e) { packs = []; }
  packs = packs.filter(p => p && p.enabled !== false);

  /* ---------- Từ vựng ---------- */
  const all = (typeof words !== 'undefined' ? words : []).map(w => ({ ...w }));
  const seen = new Set(all.filter(w => catMap[w.cat]?.group !== 'kana').map(w => w.jp + '|' + w.kana));
  const addRows = (catKey, text, prefix) => {
    for (const line of String(text).split('\n')) {
      const t = line.trim(); if (!t || t.startsWith('#')) continue;
      const [jp, kana, vi, ex = '', tr = ''] = t.split('|').map(x => x.trim());
      if (!jp || !vi) continue;
      const key = jp + '|' + kana; if (seen.has(key)) continue; seen.add(key);
      all.push({ id: prefix + hash(catKey + '|' + key), cat: catKey, jp, kana: kana || '', vi, ex, tr });
    }
  };
  for (const [c, text] of Object.entries(window.V6_VOCAB || {})) addRows(c, text, 'v6-');
  for (const [c, text] of Object.entries(window.V6_JLPT || {})) addRows(c, text, 'jl-');
  for (const p of packs) for (const w of (p.words || [])) {
    if (!w || !w.jp || !w.vi) continue;
    const c = String(w.cat || 'Từ của tôi').slice(0, 40), key = w.jp + '|' + (w.kana || '');
    if (seen.has(key)) continue; seen.add(key);
    all.push({ id: 'pk-' + hash(c + '|' + key), cat: c, jp: String(w.jp), kana: String(w.kana || ''), vi: String(w.vi), ex: String(w.ex || ''), tr: String(w.tr || ''), pack: p.id });
  }
  /* Từ vựng trong bài hát: bộ thẻ riêng 'Bài hát' */
  const songs = window.V6_SONGS || [], sgSeen = new Set();
  for (const sg of songs) for (const line of String(sg.vocab || '').split('\n')) {
    const [jp, kana = '', vi = ''] = line.split('|').map(x => x.trim()); if (!jp || !vi || sgSeen.has(jp)) continue; sgSeen.add(jp);
    all.push({ id: 'sg-' + hash(jp + '|' + kana), cat: 'Bài hát', jp, kana: kana === jp ? '' : kana, vi, ex: '', tr: '🎵 ' + sg.t, song: sg.id });
  }

  /* ---------- Kanji N5–N1 (data/kanji-jlpt.js) ---------- */
  const oldKanji = new Map(all.filter(w => catMap[w.cat]?.group === 'kanji').map(w => [w.jp, w]));
  for (const line of String(window.V6_KANJI || '').split('\n')) {
    const [lv, ch, hv, mean, on = '', kun = '', exs = ''] = line.split('|'); if (!ch || !/^N[1-5]$/.test(lv)) continue;
    const ex = exs ? exs.split(';').map(e => e.split('~')).filter(e => e[0]) : [];
    const k = { cat: 'Kanji ' + lv, jp: ch, kana: [on, kun].filter(Boolean).join('・'), vi: (hv ? hv + ' — ' : '') + mean, hv, mean, on, kun, exs: ex,
      ex: ex[0]?.[0] || '', tr: ex[0] ? ex[0][1] + ' — ' + ex[0][2] : '', kanji: true };
    const o = oldKanji.get(ch);
    if (o) Object.assign(o, k); else all.push({ id: 'kj-' + ch, ...k });
  }

  /* ---------- Mẫu câu kaiwa ---------- */
  const phrases = (window.V6_PHRASES || []).map(s => ({
    ...s,
    items: s.items.trim().split('\n').map(l => { const [jp, vi, note = ''] = l.split('|').map(x => x.trim()); return { id: 'ph-' + hash(jp), jp, vi, note, sit: s.id }; }).filter(x => x.jp && x.vi),
  }));
  for (const s of phrases) for (const p of s.items) {
    if (seen.has(p.jp + '|')) continue; seen.add(p.jp + '|');
    all.push({ id: p.id, cat: 'Mẫu câu kaiwa', jp: p.jp, kana: '', vi: p.vi, ex: p.note, tr: s.name, phrase: true, sit: s.id });
  }

  /* ---------- Ngữ pháp ---------- */
  const grammarList = [];
  const gSeen = new Set();
  const pushG = g => { const k = g.lv + '|' + g.p.replace(/\s/g, ''); if (gSeen.has(k)) return; gSeen.add(k); grammarList.push(g); };
  for (const [lv, text] of Object.entries(window.V6_GRAMMAR || {})) {
    for (const line of text.split('\n')) {
      const t = line.trim(); if (!t || t.startsWith('#')) continue;
      const [p, m, f = '', n = '', ...exs] = t.split('|').map(x => x.trim());
      const ex = []; for (let i = 0; i + 1 < exs.length; i += 2) if (exs[i]) ex.push([exs[i], exs[i + 1]]);
      pushG({ id: 'g-' + hash(lv + '|' + p), lv, p, m, f, n, ex });
    }
  }
  for (const p of packs) for (const g of (p.grammar || [])) {
    if (!g || !g.p || !g.m) continue; const lv = String(g.lv || 'Chủ đề');
    const ex = (Array.isArray(g.ex) ? g.ex : []).filter(e => Array.isArray(e) && e[0]).map(e => [String(e[0]), String(e[1] || '')]);
    pushG({ id: 'pg-' + hash(lv + '|' + g.p), lv, p: String(g.p), m: String(g.m), f: String(g.f || ''), n: String(g.n || ''), ex, pack: p.id });
  }
  if (typeof grammar !== 'undefined') grammar.forEach(([lv, p, m, e, t], i) => pushG({ id: 'g-old-' + i, lv, p, m, f: '', n: '', ex: [[e, t]] }));
  if (typeof lessons !== 'undefined') lessons.forEach(([c, title, n, e, v], i) => pushG({ id: 'lesson-' + i, lv: /^N[1-5]$/.test(c) ? c : 'Chủ đề', tag: c, p: title, m: n, f: '', n: '', ex: [[e, v]], lesson: true }));

  /* ---------- Hội thoại ---------- */
  const dialogList = [];
  if (typeof dialogs !== 'undefined') dialogs.forEach(([title, c, lines, meta], i) => dialogList.push({
    id: 'd' + i, title, cat: c, jp: meta?.jp || '', level: meta?.level || 'N4–N3', roles: meta?.roles || { A: 'A', B: 'B' },
    ...(meta ? Object.fromEntries(['ctx', 'note', 'keys', 'pats', 'check', 'vary'].filter(k => meta[k]).map(k => [k, meta[k]])) : {}),
    lines: lines.map(([r, jp, vi]) => ({ r, jp, vi })), legacyIndex: i,
  }));
  for (const d of (window.V6_DIALOGS || [])) dialogList.push({
    ...d, lines: d.lines.trim().split('\n').map(l => { const [r, jp, vi] = l.split('|').map(x => x.trim()); return { r, jp, vi }; }).filter(x => x.jp),
  });

  for (const p of packs) for (const d of (p.dialogs || [])) {
    if (!d || !d.title || !Array.isArray(d.lines)) continue;
    const lines = d.lines.map(l => Array.isArray(l) ? { r: l[0], jp: l[1], vi: l[2] } : l).filter(l => l && ['A', 'B'].includes(l.r) && l.jp).map(l => ({ r: l.r, jp: String(l.jp), vi: String(l.vi || '') }));
    if (!lines.length) continue;
    const id = 'pd-' + hash(p.id + '|' + d.title);
    if (dialogList.some(x => x.id === id)) continue;
    dialogList.push({ id, title: String(d.title), jp: String(d.jp || ''), cat: String(d.cat || 'Đời sống'), level: String(d.level || ''), roles: d.roles || { A: 'A', B: 'B' }, note: String(d.note || ''), lines, pack: p.id });
  }
  const phraseSits = phrases;
  for (const p of packs) for (const s of (p.phrases || [])) {
    if (!s || !s.name || !Array.isArray(s.items)) continue;
    const sid = 'pp-' + hash(p.id + '|' + s.name);
    const items = s.items.map(it => Array.isArray(it) ? { jp: it[0], vi: it[1], note: it[2] } : it).filter(it => it && it.jp && it.vi).map(it => ({ id: 'ph-' + hash(String(it.jp)), jp: String(it.jp), vi: String(it.vi), note: String(it.note || ''), sit: sid }));
    if (!items.length) continue;
    phraseSits.push({ id: sid, name: String(s.name), jp: String(s.jp || ''), icon: String(s.icon || '💬'), desc: String(s.desc || ''), items, pack: p.id });
    for (const it of items) { if (seen.has(it.jp + '|')) continue; seen.add(it.jp + '|'); all.push({ id: it.id, cat: 'Mẫu câu kaiwa', jp: it.jp, kana: '', vi: it.vi, ex: it.note, tr: s.name, phrase: true, sit: sid }); }
  }

  // Map each connective to the same vocabulary ID wherever possible.
  const connectorMap = new Map(), connectorGroups = [];
  for (const [title, jp, icon, entries] of (window.JOURNEY_CONNECTORS || [])) {
    const rows = entries.map(([term, kana, vi, note, ex, tr]) => {
      const normalized = term.replace(/^～/, '');
      let w = connectorMap.get(normalized);
      if (!w) {
        w = all.find(x => !x.kanji && /^N[1-5]$/.test(x.cat) && x.jp === normalized && (!x.kana || x.kana === kana || x.kana === normalized));
        if (!w) { w = { id: 'jc-' + hash(normalized + '|' + kana), cat: 'Từ nối', jp: term, kana, vi, ex, tr }; all.push(w); }
        connectorMap.set(normalized, w);
      }
      return { id: w.id, term, kana, vi, note, ex, tr };
    });
    connectorGroups.push({ title, jp, icon, rows });
  }
  for(const [catKey,rows] of Object.entries(window.JOURNEY_WORK||{})) addRows(catKey, rows, 'jw-');

  /* Mã nội dung: giống "content.id" trong version.json (tests/content.cjs tính cùng cách) — để đối chiếu bản đang chạy. */
  const contentId = () => { const t = JSON.stringify([all.filter(w => !w.pack && !String(w.sit || '').startsWith('pp-')), grammarList.filter(g => !g.pack), dialogList.filter(d => !d.pack), phrases.filter(p => !p.pack), songs, window.JOURNEY_COURSE, window.JOURNEY_CONNECTORS, window.JOURNEY_RELATIONS, window.JOURNEY_READINGS, window.JOURNEY_LISTENINGS, window.JOURNEY_WORK]); let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
  return { hash, contentId, CATS, cat, songs, packs, connectorGroups, words: all, phrases, grammar: grammarList, dialogs: dialogList, baseCount: all.length };
})();
