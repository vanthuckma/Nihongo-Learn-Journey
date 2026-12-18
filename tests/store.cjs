// Kiểm thử Store: migration, ID alias, sao lưu/khôi phục. Chạy: node tests/store.cjs (tests/content.cjs cũng gọi tệp này)
const fs = require('node:fs'), assert = require('node:assert/strict'), path = require('node:path');
const SRC = fs.readFileSync(path.join(__dirname, '../www/js/store.js'), 'utf8').replace('const Store', 'globalThis.Store');
const ls = {};
globalThis.localStorage = { getItem: k => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); }, removeItem: k => { delete ls[k]; } };
globalThis.window = globalThis; globalThis.addEventListener = () => {}; globalThis.navigator = globalThis.navigator || {};
const boot = (src = SRC) => { const err = console.error; console.error = () => {}; try { (0, eval)(src); } finally { console.error = err; } return globalThis.Store; };
const reset = () => { for (const k of Object.keys(ls)) delete ls[k]; window.ID_ALIAS = {}; };

// 1) Nâng dữ liệu schema 6 → mới nhất: giữ SRS, tên; có bản sao lưu trước khi nâng
reset(); ls['journey-v6'] = JSON.stringify({ v: 6, srs: { a: { iv: 5, due: 1 } }, days: {}, settings: { name: 'Minn' } });
let S = boot(); assert.equal(S.s.srs.a.iv, 5); assert.equal(S.settings.name, 'Minn'); assert.ok(ls['journey-premigrate-6']); const schema = S.s.schema;
S = boot(); assert.equal(S.s.schema, schema, 'migration chạy lại phải giữ nguyên (idempotent)'); assert.equal(S.s.srs.a.iv, 5);
// 2) Lỗi giữa migration: không mất dữ liệu, lần sau chạy lại
reset(); ls['journey-v6'] = JSON.stringify({ v: 6, srs: { a: { iv: 2, due: 1 } }, days: {}, settings: {} });
S = boot(SRC.replace("7: o => {", "7: o => { throw Error('boom');")); assert.equal(S.s.srs.a.iv, 2); assert.ok(!JSON.parse(ls['journey-v6']).schema, 'dữ liệu gốc phải còn nguyên');
S = boot(); assert.equal(S.s.schema, schema); assert.equal(S.s.srs.a.iv, 2);
// 3) Dữ liệu hỏng được giữ lại
reset(); ls['journey-v6'] = '{hong'; boot(); assert.ok(Object.keys(ls).some(k => k.startsWith('journey-corrupt-')));
// 4) ID alias: chuyển tiến độ sang ID mới, không ghi đè ID mới đã có, chạy lại an toàn
reset(); ls['journey-v6'] = JSON.stringify({ v: 6, schema, srs: { o1: { iv: 9, due: 1 }, o2: { iv: 1, due: 1 }, n2: { iv: 4, due: 1 } }, stars: { o1: 1 }, days: {}, settings: {} });
window.ID_ALIAS = { o1: 'n1', o2: 'n2' }; S = boot();
assert.deepEqual(Object.keys(S.s.srs).sort(), ['n1', 'n2']); assert.equal(S.s.srs.n2.iv, 4); assert.ok(S.s.stars.n1);
S = boot(); assert.deepEqual(Object.keys(S.s.srs).sort(), ['n1', 'n2']);
// 5) Sao lưu: tệp sửa/hỏng/từ bản mới hơn bị từ chối và dữ liệu giữ nguyên; tệp đúng khôi phục được
reset(); ls['journey-v6'] = JSON.stringify({ v: 6, schema, srs: { a: { iv: 2, due: 1 } }, days: {}, settings: {} }); S = boot();
const ex = S.exportAll(), t = JSON.parse(ex); t.state.srs.a.iv = 99;
const newer = JSON.parse(ex); delete newer.checksum; newer.state.schema = 999;
const badShape = JSON.parse(ex); delete badShape.checksum; badShape.state.srs = [1];
for (const bad of [JSON.stringify(t), JSON.stringify(newer), JSON.stringify(badShape), '{oops', '{"app":"other"}']) assert.throws(() => S.importAll(bad));
assert.equal(S.s.srs.a.iv, 2); assert.ok(!ls['journey-preimport'], 'không được ghi gì khi tệp bị từ chối');
S.s.srs.b = { iv: 1, due: 1 }; S.importAll(ex); assert.ok(!S.s.srs.b); assert.ok(ls['journey-preimport']);
console.log('store: OK');
// B19: simulate quota failure after state has been written.
const originalSet = localStorage.setItem;
const beforeRestore = JSON.stringify(ls), beforeState = JSON.stringify(S.s);
const incoming = JSON.parse(S.exportAll()); delete incoming.checksum; incoming.state.settings.name = 'changed'; incoming.custom = [];
localStorage.setItem = (k,v) => { if(k === S.CUSTOM) throw Error('quota'); originalSet(k,v); };
assert.throws(()=>S.importAll(JSON.stringify(incoming)), /hoàn tác/);
localStorage.setItem = originalSet;
assert.deepEqual(JSON.parse(JSON.stringify(ls)), JSON.parse(beforeRestore));
assert.equal(JSON.stringify(S.s), beforeState);
assert.throws(()=>S.importAll('{"__proto__":{}}'));
console.log('restore rollback: OK');
