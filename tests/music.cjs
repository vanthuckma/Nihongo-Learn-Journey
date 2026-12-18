const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('www/js/views-music.js','utf8');
const fn=src.slice(src.indexOf('function parseSongLrc'),src.indexOf('Views.music ='));
const parse=vm.runInNewContext(fn+';parseSongLrc');
const result=parse('[offset:100]\n[00:02.50][00:04.00]日本語\n[00:01]こんにちは\n[ar:artist]');
assert.equal(result.length,3); assert.equal(result[0].time,1.1); assert.equal(result[1].time,2.6); assert.equal(result[2].lyric,'日本語'); assert.equal(parse('[00:99]bad').length,0); assert.equal(parse('plain').length,0); console.log('LRC parser: OK');
