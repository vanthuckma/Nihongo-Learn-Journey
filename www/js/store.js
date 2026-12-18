'use strict';
/* Lưu tiến độ trên thiết bị (localStorage) + thuật toán lặp lại ngắt quãng (SRS, kiểu SM-2 rút gọn). */
const Store = (() => {
  const KEY = 'journey-v6', OLD = 'journey-v1', CUSTOM = 'journey-custom-v1', PACKS = 'journey-packs-v1';
  const MIN = 6e4, DAY = 864e5;
  const DEFAULTS = { goal: 50, newPerDay: 30, rate: 0.95, voiceA: '', voiceB: '', theme: 'light', furigana: true, autoplay: true, direction: 'jp', name: '', fontScale: 1, admin: false };
  let s;

  const dayKey = (d = new Date()) => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

  function blank() { return { v: 6, schema: SCHEMA, created: Date.now(), srs: {}, days: {}, done: {}, stars: {}, settings: { ...DEFAULTS }, quiz: { total: 0, ok: 0 }, shadow: {} }; }

  function migrateV1(o) {
    const iv = [0, 1, 3, 7, 14, 30];
    for (const [id, c] of Object.entries(o.cards || {})) {
      const lv = Math.max(0, Math.min(5, c.level | 0));
      s.srs[id] = { iv: iv[lv], ef: 2.5, reps: lv, lapses: 0, due: c.due || Date.now(), last: Date.now() };
    }
    for (const [k, v] of Object.entries(o.done || {})) if (v) s.done[/^lesson/.test(k) ? 'lesson-' + k.slice(6) : 'd' + k] = true;
    if (o.voicePrefs) { s.settings.voiceA = o.voicePrefs.a || ''; s.settings.voiceB = o.voicePrefs.b || ''; if (o.voicePrefs.rate) s.settings.rate = Number(o.voicePrefs.rate); }
    s.quiz = { total: o.total || 0, ok: o.correct || 0 };
    s.migratedFrom = 'v1';
  }

  /* Migration có phiên bản: mỗi bước nâng schema lên 1. Trước khi chạy, lưu bản gốc vào 'journey-premigrate-<schema cũ>'.
     Không xóa hay đổi ID thẻ trong migration — tiến độ SRS gắn với ID. */
  const SCHEMA = 7;
  const MIGRATIONS = {
    7: o => { o.srs = o.srs || {}; o.stars = o.stars || {}; o.done = o.done || {}; }, // 6 → 7: chuẩn hóa các nhánh dữ liệu, thêm số schema
  };
  function migrate(raw) {
    const from = Number(s.schema || s.v || 6);
    if (from >= SCHEMA) return; // dữ liệu từ bản mới hơn (vd. sau khi quay lại bản cũ): không hạ schema
    try { localStorage.setItem('journey-premigrate-' + from, raw); } catch { return; } // không sao lưu được thì không đổi cấu trúc
    const nSrs = Object.keys(s.srs || {}).length;
    try { upgrade(s); } catch (e) { console.error('migration', e); s = JSON.parse(raw); s.migrateError = String(e?.message || e); return; } // lỗi giữa chừng: dùng tiếp dữ liệu cũ, lần mở sau thử lại
    save(true);
    // Xác thực sau khi ghi: đọc lại, nếu mất thẻ SRS thì trả lại dữ liệu gốc.
    let back = null; try { back = JSON.parse(localStorage.getItem(KEY)); } catch { /* */ }
    if (!back || back.schema !== SCHEMA || Object.keys(back.srs || {}).length < nSrs) { try { localStorage.setItem(KEY, raw); } catch { /* */ } s = JSON.parse(raw); }
  }
  /* Bảng ID cũ → mới (data/id-alias.js): khi sửa chữ/cách đọc của từ đã có, tiến độ chuyển sang ID mới. Chạy lại nhiều lần vẫn an toàn. */
  function applyAliases(o) {
    const A = window.ID_ALIAS || {}; let n = 0;
    for (const [from, to] of Object.entries(A)) for (const k of ['srs', 'stars']) {
      if (!o[k] || o[k][from] == null) continue;
      if (o[k][to] == null) o[k][to] = o[k][from];
      delete o[k][from]; n++;
    }
    return n;
  }
  function upgrade(o) { let from = Number(o.schema || o.v || 6); while (from < SCHEMA) { from++; MIGRATIONS[from]?.(o); o.schema = from; } }

  function load() {
    const raw = localStorage.getItem(KEY);
    try { s = JSON.parse(raw); } catch { s = null; }
    if (raw && (!s || typeof s !== 'object')) { try { localStorage.setItem('journey-corrupt-' + Date.now(), raw); } catch { /* */ } } // giữ lại dữ liệu hỏng để khôi phục tay
    if (!s || typeof s !== 'object') {
      s = blank();
      try { const o = JSON.parse(localStorage.getItem(OLD)); if (o && typeof o === 'object') migrateV1(o); } catch { /* bỏ qua */ }
      s.schema = SCHEMA;
      save(true);
    } else migrate(raw);
    const b = blank();
    for (const k of Object.keys(b)) if (s[k] == null) s[k] = b[k];
    s.settings = { ...DEFAULTS, ...s.settings };
    if (applyAliases(s)) save(true);
  }

  let timer = 0;
  function save(now) {
    clearTimeout(timer);
    const write = () => {
      try { localStorage.setItem(KEY, JSON.stringify(s)); }
      catch (e) {
        const full = e?.name === 'QuotaExceededError' || e?.code === 22;
        if (Date.now() - (save.warned || 0) > 30e3) { save.warned = Date.now(); window.UI?.toast?.(full ? 'Bộ nhớ trình duyệt đã đầy nên chưa lưu được. Hãy xuất bản sao lưu và gỡ bớt gói dữ liệu.' : 'Chưa lưu được. Vui lòng thử lại.', 6000); }
      }
    };
    if (now) write(); else timer = setTimeout(write, 250);
  }
  window.addEventListener('pagehide', () => save(true));

  /* ---------- Thống kê ngày & XP ---------- */
  function today() { const k = dayKey(); return s.days[k] || (s.days[k] = { xp: 0, rev: 0, new: 0, quiz: 0, ok: 0 }); }
  function addXP(n, field) { const d = today(); d.xp += n; if (field) d[field] = (d[field] || 0) + 1; save(); }
  function streak() {
    let n = 0; const d = new Date();
    if (!(s.days[dayKey(d)]?.xp > 0)) d.setDate(d.getDate() - 1);
    while (s.days[dayKey(d)]?.xp > 0) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function bestStreak() {
    const keys = Object.keys(s.days).filter(k => s.days[k].xp > 0).sort(); let best = 0, cur = 0, prev = null;
    for (const k of keys) { const t = new Date(k + 'T00:00:00').getTime(); cur = prev && Math.round((t - prev) / DAY) === 1 ? cur + 1 : 1; best = Math.max(best, cur); prev = t; }
    return best;
  }
  const totalXP = () => Object.values(s.days).reduce((a, d) => a + (d.xp || 0), 0);
  function level() { const xp = totalXP(); let lv = 1, need = 100, acc = 0; while (xp >= acc + need) { acc += need; lv++; need = Math.round(need * 1.15); } return { lv, cur: xp - acc, need, xp }; }

  /* ---------- SRS ---------- */
  const card = id => s.srs[id];
  const isNew = id => !s.srs[id];
  const isDue = (id, now = Date.now()) => !!s.srs[id] && s.srs[id].due <= now;
  const mastered = id => (s.srs[id]?.iv || 0) >= 21;
  function schedule(c, g, now = Date.now()) {
    c = c ? { ...c } : { iv: 0, ef: 2.5, reps: 0, lapses: 0, due: now };
    if (g === 0) { if (c.reps > 0) c.lapses++; c.reps = 0; c.iv = 0; c.ef = Math.max(1.3, c.ef - 0.2); c.due = now + MIN; }
    else {
      if (g === 1) { c.iv = c.reps === 0 ? 0 : Math.max(1, Math.round(c.iv * 1.2)); c.ef = Math.max(1.3, c.ef - 0.15); }
      if (g === 2) c.iv = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.max(c.iv + 1, Math.round(c.iv * c.ef));
      if (g === 3) { c.iv = c.reps === 0 ? 4 : Math.max(c.iv + 2, Math.round(c.iv * c.ef * 1.3)); c.ef += 0.15; }
      c.iv = Math.min(c.iv, 365);
      c.reps++;
      c.due = c.iv === 0 ? now + 10 * MIN : startOfDay(now) + c.iv * DAY + 3 * 3600e3;
    }
    c.last = now;
    return c;
  }
  function grade(id, g) {
    const wasNew = isNew(id);
    s.srs[id] = schedule(s.srs[id], g);
    // Journal covers any deck, including legacy study pages. ISO local date keys.
    const day = dayKey();
    if(!s.journeyActivity || typeof s.journeyActivity !== 'object' || Array.isArray(s.journeyActivity)) s.journeyActivity={} ;
    if(!s.journeyActivity[day] || typeof s.journeyActivity[day]!=='object'||Array.isArray(s.journeyActivity[day])) s.journeyActivity[day]={};
    const log = s.journeyActivity[day];
    log[id] = { grade: g, at: Date.now() };

    addXP(g === 0 ? 1 : wasNew ? 4 : 2, wasNew ? 'new' : 'rev');
    return s.srs[id];
  }
  function previewLabel(id, g) {
    const c = schedule(s.srs[id], g), ms = c.due - Date.now();
    if (ms < 3600e3) return Math.max(1, Math.round(ms / MIN)) + ' phút';
    const d = c.iv; if (d < 30) return d + ' ngày'; if (d < 365) return Math.round(d / 30) + ' tháng'; return '1 năm';
  }
  const newToday = () => today().new || 0;

  /* ---------- Tiện ích ---------- */
  const toggleStar = id => { if (s.stars[id]) delete s.stars[id]; else s.stars[id] = Date.now(); save(); return !!s.stars[id]; };
  const markDone = (id, v = true) => { if (v) s.done[id] = Date.now(); else delete s.done[id]; save(); };

  const fnv = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
  const body = (state, custom, packs) => JSON.stringify({ state, custom, packs });
  function exportAll() {
    let custom = [], packs = []; try { custom = JSON.parse(localStorage.getItem(CUSTOM) || '[]'); packs = JSON.parse(localStorage.getItem(PACKS) || '[]'); } catch { /* */ }
    const appVersion = window.App ? App.VERSION + '+' + App.BUILD : '';
    return JSON.stringify({ app: 'nihongo-pro-journey', v: 6, schema: s.schema || SCHEMA, appVersion, exported: new Date().toISOString(), checksum: fnv(body(s, custom, packs)), state: s, custom, packs }, null, 1);
  }
  /* Kiểm tra tệp sao lưu TRƯỚC khi ghi bất cứ thứ gì: sai thì báo lỗi, dữ liệu hiện tại giữ nguyên. */
  function checkBackup(o) {
    if (!o || o.app !== 'nihongo-pro-journey' || !o.state || typeof o.state !== 'object' || Array.isArray(o.state)) throw Error('Tệp sao lưu không hợp lệ');
    if (o.checksum && o.checksum !== fnv(body(o.state, o.custom, o.packs))) throw Error('Tệp sao lưu bị hỏng hoặc đã bị sửa (sai mã kiểm tra)');
    if (Number(o.state.schema || 0) > SCHEMA) throw Error('Tệp sao lưu từ bản app mới hơn. Hãy cập nhật app rồi khôi phục lại.');
    for (const k of ['srs', 'days', 'stars', 'done']) if (o.state[k] != null && (typeof o.state[k] !== 'object' || Array.isArray(o.state[k]))) throw Error('Tệp sao lưu sai cấu trúc: ' + k);
    for (const k of ['journey','journeyActivity']) if(o.state[k]!=null && (typeof o.state[k]!=='object'||Array.isArray(o.state[k]))) throw Error('Dữ liệu Journey sai cấu trúc');
    for (const c of Object.values(o.state.srs || {})) if (!c || typeof c !== 'object' || !Number.isFinite(+c.due)) throw Error('Tệp sao lưu có thẻ SRS lỗi');
    if (o.custom != null && !Array.isArray(o.custom)) throw Error('Tệp sao lưu sai cấu trúc: custom');
    if (o.packs != null && !Array.isArray(o.packs)) throw Error('Tệp sao lưu sai cấu trúc: packs');
  }
  function importAll(text) {
    if (typeof text !== 'string' || text.length > 10e6) throw Error('Tệp sao lưu tối đa 10 MB');
    let o; try { o = JSON.parse(text, (k,v) => { if (['__proto__','constructor','prototype'].includes(k)) throw Error('Khóa không hợp lệ'); return v; }); } catch { throw Error('Tệp JSON không hợp lệ'); }
    checkBackup(o);
    const old = s, keys = [KEY, CUSTOM, PACKS, 'journey-preimport'];
    const before = new Map(keys.map(k => [k, localStorage.getItem(k)]));
    const backup = JSON.stringify({ at: Date.now(), data: exportAll() });
    clearTimeout(timer);
    const written = [];
    try {
      s = o.state; upgrade(s); load2(); applyAliases(s);
      const next = [[KEY, JSON.stringify(s)], ['journey-preimport', backup]];
      if (Array.isArray(o.custom)) next.push([CUSTOM, JSON.stringify(o.custom)]);
      if (Array.isArray(o.packs)) next.push([PACKS, JSON.stringify(o.packs)]);
      for (const [k,v] of next) { localStorage.setItem(k,v); written.push(k); }
    } catch (err) {
      s = old;
      let failed = false;
      for (const k of written.reverse()) { try { const v = before.get(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k,v); } catch { failed = true; } }
      throw Error(failed ? 'Khôi phục thất bại; không thể hoàn tác toàn bộ. Hãy dùng bản sao lưu đã xuất.' : 'Khôi phục thất bại; đã hoàn tác thay đổi.');
    }
  }
  function load2() { const b = blank(); for (const k of Object.keys(b)) if (s[k] == null) s[k] = b[k]; s.settings = { ...DEFAULTS, ...s.settings }; }
  function reset() { s = blank(); save(true); }

  load();
  return {
    get s() { return s; }, get settings() { return s.settings; }, save, CUSTOM, PACKS, dayKey, startOfDay, DAY,
    today, addXP, streak, bestStreak, totalXP, level, card, isNew, isDue, mastered, grade, schedule, previewLabel, newToday,
    toggleStar, markDone, exportAll, importAll, reset,
  };
})();
