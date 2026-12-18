// Kiểm tra dữ liệu: chạy `npm run check`
const vm = require('node:vm'), fs = require('node:fs'), assert = require('node:assert/strict');
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
ctx.localStorage = { getItem: () => null };
for (const f of ['content', 'vocab-v6', 'vocab-v6b', 'vocab-jlpt', 'vocab-n1', 'grammar-v6', 'grammar-v62', 'grammar-n1', 'kaiwa-v6', 'kaiwa-v61', 'kaiwa-v7', 'kaiwa-v8', 'kaiwa-v9', 'kaiwa-v10', 'phrases-v6', 'songs', 'kanji-jlpt', 'journey-course','journey-connectors','journey-relations','journey-practice','journey-work']) vm.runInContext(fs.readFileSync('www/data/' + f + '.js', 'utf8'), ctx, { filename: f });
vm.runInContext(fs.readFileSync('www/js/data.js', 'utf8') + ';globalThis.DB=DB', ctx);
const DB = ctx.DB;
assert.equal(new Set(DB.words.map(w => w.id)).size, DB.words.length, 'ID từ bị trùng');
for (const w of DB.words) { assert.ok(w.jp && w.vi, 'Thiếu jp/vi: ' + w.id); }
for (const g of DB.grammar) { assert.ok(g.p && g.m, 'Ngữ pháp thiếu: ' + g.id); assert.ok(g.ex.length, 'Ngữ pháp thiếu ví dụ: ' + g.p); }
assert.equal(new Set(DB.dialogs.map(d => d.id)).size, DB.dialogs.length, 'ID hội thoại trùng');
for (const d of DB.dialogs) for (const l of d.lines) assert.ok(['A', 'B'].includes(l.r) && l.jp && l.vi, 'Dòng hội thoại lỗi: ' + d.id);
assert.equal(DB.songs.length, 50, 'Cần 50 bài hát');
assert.equal(new Set(DB.songs.map(s => s.id)).size, DB.songs.length, 'ID bài hát trùng');
for (const s of DB.songs) { assert.ok(s.t && s.a && s.why && s.vocab, 'Bài hát thiếu thông tin: ' + s.id); if (s.kind === 'pop') assert.ok(!s.lyrics, 'Không được chép lời bài có bản quyền: ' + s.id); }
for (const lv of ['N3', 'N2']) assert.ok(DB.grammar.filter(g => g.lv === lv).length >= 100, 'Thiếu ngữ pháp ' + lv);
for (const lv of ['N5', 'N4', 'N3', 'N2']) assert.ok(DB.words.filter(w => w.cat === lv).length > 500, 'Thiếu từ ' + lv);
const vj = JSON.parse(fs.readFileSync('www/version.json', 'utf8'));
assert.ok(fs.readFileSync('www/js/main.js', 'utf8').includes(`const VERSION = '${vj.version}'`), 'main.js khác version.json (version)');
assert.ok(fs.readFileSync('www/js/main.js', 'utf8').includes(`const BUILD = ${vj.build};`), 'main.js khác version.json (build)');
assert.ok(fs.readFileSync('www/sw.js', 'utf8').includes(`'journey-b${vj.build}'`), 'sw.js khác version.json (build)');
const K = l => DB.words.filter(w => w.cat === 'Kanji ' + l).length; for (const [l, n] of [['N5', 79], ['N4', 166], ['N3', 367], ['N2', 367], ['N1', 1200]]) assert.ok(K(l) >= n, 'Thiếu kanji ' + l + ': ' + K(l)); console.log({ kanji: ['N5', 'N4', 'N3', 'N2', 'N1'].map(K) });
console.log({ songs: DB.songs.length, N5: DB.words.filter(w => w.cat === 'N5').length, N4: DB.words.filter(w => w.cat === 'N4').length, N3: DB.words.filter(w => w.cat === 'N3').length, N2: DB.words.filter(w => w.cat === 'N2').length });
console.log({ words: DB.words.length, grammar: DB.grammar.length, dialogs: DB.dialogs.length, phrases: DB.phrases.reduce((a, s) => a + s.items.length, 0) });

// ---- Đồng bộ bản dựng: CHANGELOG, cache offline, ảnh hội thoại ----
const log = fs.readFileSync('CHANGELOG.md', 'utf8'), top = log.match(/^## ([0-9.]+) - (?:bản dựng|ban dung) (\d+)/m);
assert.ok(top && +top[2] === vj.build, 'CHANGELOG chưa có mục cho bản dựng ' + vj.build);
const sw = fs.readFileSync('www/sw.js', 'utf8'), files = [...sw.match(/const FILES = \[([\s\S]*?)\];/)[1].matchAll(/'\.\/([^']*)'/g)].map(m => m[1]);
for (const f of files) if (f) assert.ok(fs.existsSync('www/' + f), 'sw.js liệt kê tệp không tồn tại: ' + f);
// Tệp trong cache offline mà bị .gitignore chặn thì GitHub Pages thiếu tệp → bản mới không cài được trên máy người dùng.
try { if (!fs.existsSync('.git')) throw Object.assign(new Error('archive'),{status:128}); const ign = require('node:child_process').execFileSync('git', ['check-ignore', '--no-index', ...files.filter(Boolean).map(f => 'www/' + f)], { encoding: 'utf8' }).trim(); assert.equal(ign, '', 'Tệp cache offline bị .gitignore bỏ qua (sẽ thiếu trên GitHub): ' + ign.replace(/\n/g, ', ')); } catch (e) { if (e instanceof assert.AssertionError) throw e; if (e.status !== 1 && e.status !== 128 && e.code !== 'ENOENT') throw e; }
for (const f of fs.readdirSync('www/data')) assert.ok(files.includes('data/' + f), 'sw.js thiếu dữ liệu offline: data/' + f);
for (const f of fs.readdirSync('www/js')) assert.ok(files.includes('js/' + f), 'sw.js thiếu: js/' + f);
const html = fs.readFileSync('www/index.html', 'utf8'); for (const f of fs.readdirSync('www/data')) assert.ok(html.includes('data/' + f), 'index.html chưa nạp data/' + f);
const photo = new Set(fs.readFileSync('www/js/views-kaiwa.js', 'utf8').match(/const DLG_PHOTO = new Set\(\[([^\]]*)\]/)[1].match(/'[^']+'/g).map(x => x.slice(1, -1)));
for (const id of photo) { assert.ok(fs.existsSync(`www/images/kaiwa/${id}.webp`), 'Thiếu ảnh hội thoại: ' + id); assert.ok(files.includes(`images/kaiwa/${id}.webp`), 'sw.js thiếu ảnh: ' + id); assert.ok(DB.dialogs.some(d => d.id === id), 'Ảnh không có bài: ' + id); }
const noPhoto = DB.dialogs.filter(d => !photo.has(d.id) && !d.image).map(d => d.id);
// ---- ID ổn định: không ID nào được biến mất nếu chưa có dòng trong data/id-alias.js (giữ SRS khi sửa từ) ----
vm.runInContext(fs.readFileSync('www/data/id-alias.js', 'utf8') + ';globalThis.ID_ALIAS=ID_ALIAS', ctx);
const ALIAS = ctx.ID_ALIAS, cur = new Set([...DB.words.map(w => w.id), ...DB.grammar.map(g => g.id), ...DB.dialogs.map(d => d.id)]);
const snapPath = 'tests/ids-snapshot.txt', snap = fs.existsSync(snapPath) ? fs.readFileSync(snapPath, 'utf8').split('\n').filter(Boolean) : [];
const removed = fs.existsSync('tests/ids-removed.txt') ? new Set(fs.readFileSync('tests/ids-removed.txt', 'utf8').split(/\s+/).filter(Boolean)) : new Set();
const lost = snap.filter(id => !cur.has(id) && !ALIAS[id] && !removed.has(id));
if (process.env.NIHONGO_ROLLBACK && lost.length) console.warn(`Quay về bản cũ: ${lost.length} ID không còn trong bản này (tiến độ vẫn nằm trên máy người dùng).`);
else assert.equal(lost.length, 0, `${lost.length} ID đã biến mất (sẽ mất tiến độ của người học). Thêm vào www/data/id-alias.js: ` + lost.slice(0, 8).join(', '));
for (const [a, b] of Object.entries(ALIAS)) assert.ok(cur.has(b), 'id-alias trỏ tới ID không tồn tại: ' + a + ' → ' + b);
const snapNew = [...new Set([...snap, ...cur])].sort(); if (snapNew.length !== snap.length) { fs.writeFileSync(snapPath, snapNew.join('\n') + '\n'); console.log('ids-snapshot: thêm ' + (snapNew.length - snap.length) + ' ID'); }
// ---- version.json: schemaVersion + contentVersion (mã nội dung) — App hiển thị cùng mã ở Cài đặt (chế độ quản trị) để đối chiếu ----
const fnv = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
const contentId = DB.contentId();
const schemaV = +fs.readFileSync('www/js/store.js', 'utf8').match(/const SCHEMA = (\d+);/)[1];
const counts = { words: DB.words.length, grammar: DB.grammar.length, dialogs: DB.dialogs.length, phrases: DB.phrases.reduce((a, s) => a + s.items.length, 0), songs: DB.songs.length };
if (vj.schema !== schemaV || vj.content?.id !== contentId || JSON.stringify(vj.content?.counts) !== JSON.stringify(counts)) {
  fs.writeFileSync('www/version.json', JSON.stringify({ ...vj, schema: schemaV, content: { id: contentId, counts } }, null, 2) + '\n'); console.log('version.json: schema ' + schemaV + ', nội dung ' + contentId);
}
// ---- README: số liệu tự cập nhật theo dữ liệu thật (update.bat chạy tệp này trước khi đẩy lên GitHub) ----
const n = x => x.toLocaleString('de-DE');
const kanjiN = DB.words.filter(w => /^Kanji /.test(w.cat)).length;
const stats = `<!-- stats:start -->\n> **Bản dựng ${vj.build}** (${vj.version}) · ${n(DB.words.length)} thẻ (gồm ${n(kanjiN)} kanji) · ${n(DB.grammar.length)} mẫu ngữ pháp · ${DB.dialogs.length} bài hội thoại (${DB.dialogs.length - noPhoto.length} có ảnh riêng) · ${n(DB.phrases.reduce((a, s) => a + s.items.length, 0))} mẫu câu · ${DB.songs.length} bài hát\n<!-- stats:end -->`;
const readme = fs.readFileSync('README.md', 'utf8'), rd2 = readme.replace(/<!-- stats:start -->[\s\S]*?<!-- stats:end -->/, stats);
if (rd2 !== readme) { fs.writeFileSync('README.md', rd2); console.log('README: đã cập nhật số liệu'); }
console.log({ build: vj.build, offlineFiles: files.length, dialogsWithoutOwnImage: noPhoto });
require('./store.cjs');
