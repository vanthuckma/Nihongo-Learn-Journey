// Tính checksum cho gói dữ liệu Nihongo Pro: node tools/pack-checksum.cjs goi.json [--write]
// Thuật toán giống Packs.checksum trong www/js/views-update.js (FNV-1a 32-bit trên JSON {words, grammar, dialogs, phrases}).
const fs = require('node:fs'); const f = process.argv[2]; if (!f) { console.log('Cách dùng: node tools/pack-checksum.cjs goi.json [--write]'); process.exit(1); }
const raw = JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/, ''));
const t = JSON.stringify({ words: raw.words || [], grammar: raw.grammar || [], dialogs: raw.dialogs || [], phrases: raw.phrases || [] });
let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
const sum = h.toString(16).padStart(8, '0'); console.log(sum);
if (process.argv.includes('--write')) { raw.checksum = sum; fs.writeFileSync(f, JSON.stringify(raw, null, 2)); console.log('Đã ghi checksum vào ' + f); }
