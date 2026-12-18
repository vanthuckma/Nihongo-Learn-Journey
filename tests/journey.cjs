const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={console,setTimeout,clearTimeout,Date};ctx.window=ctx;ctx.addEventListener=()=>{};ctx.localStorage={_data:{},getItem(k){return this._data[k]??null;},setItem(k,v){this._data[k]=String(v);},removeItem(k){delete this._data[k];}};vm.createContext(ctx);
for(const m of fs.readFileSync('www/index.html','utf8').matchAll(/<script src="(data\/[^"]+)"/g))vm.runInContext(fs.readFileSync('www/'+m[1],'utf8'),ctx);
ctx.localStorage.setItem('nihongo-v6','{"sentinel":true}');
for(const f of ['data','store','journey-model'])vm.runInContext(fs.readFileSync('www/js/'+f+'.js','utf8'),ctx);
const {J,S,D}=vm.runInContext('({J:Journey,S:Store,D:DB})',ctx);
assert.equal(J.days.length,180);assert.equal(J.stages.length,6);
for(let i=0;i<180;i++)assert.equal(J.days[i].day,i+1);
const c=J.counts();assert.equal(c.word,5228);assert.equal(c.kanji,979);assert.equal(c.grammar,295);
for(const d of J.days){
 for(const id of [...d.wordIds,...d.kanjiIds])assert.ok(J.card(id),id);
 for(const id of d.grammarIds)assert.ok(J.grammar(id),id);
 if(d.dialogId)assert.ok(D.dialogs.some(x=>x.id===d.dialogId),d.dialogId);
}
assert.equal(D.connectorGroups.length,11);assert.ok(J.connectorIds.length>=35);
for(const id of J.connectorIds)assert.ok(J.card(id),id);
assert.equal(D.words.filter(w=>J.pictures(w)).length>=32,true); for(const w of D.words.filter(w=>J.pictures(w)))assert.ok(fs.existsSync('www/'+J.pictures(w)));
assert.equal(J.mascots.length,16);for(const m of J.mascots)assert.ok(fs.existsSync('www/images/journey/mascots/'+m[0]+'.webp'));
assert.equal(J.current().day,1);assert.equal(J.progress(),0);assert.equal(J.finish(J.day(1)),false);
const first=J.deck('words',1).ids[0];assert.ok(S.isNew(first));S.grade(first,2);assert.ok(!S.isNew(first));assert.ok(!J.deck('words',1).ids.includes(first));assert.ok(J.weeklyIds().includes(first));assert.ok(S.card(first).due>Date.now());
assert.ok(J.deck('weekly').ids.includes(first));J.recordReview(J.weeklyKey(),first);assert.ok(!J.deck('weekly').ids.includes(first));
assert.equal(J.weeklyIds(new Date(2000,0,1)).length,0);
const d=J.day(1);for(const id of [...d.wordIds,...d.kanjiIds])if(S.isNew(id))S.grade(id,3);
for(const id of d.grammarIds)S.markDone(id);
J.score(d,'reading',2,2);J.score(d,'listening',2,2);J.score(d,'quiz',14,15);
assert.ok(J.ready(d));assert.ok(J.finish(d));assert.equal(J.current().day,2);assert.equal(J.progress(),1);
J.state().mascot='cat';S.save(true);const exportText=S.exportAll();J.state().mascot='dog';S.importAll(exportText);assert.equal(J.state().mascot,'cat');
assert.equal(ctx.localStorage.getItem('nihongo-v6'),'{"sentinel":true}');
assert.equal(JSON.parse(exportText).app,'nihongo-pro-journey');
for(const p of [...ctx.JOURNEY_READINGS,...ctx.JOURNEY_LISTENINGS])for(const q of p[4]){assert.ok(q[1].length>=3);assert.ok(q[2]>=0&&q[2]<q[1].length);}
console.log('journey: 180 days + all IDs + new/known/SRS + weekly log + course gate + backup + independent storage OK');
console.log('course',c,'connectors',J.connectorIds.length,'relations',ctx.JOURNEY_RELATIONS.length,'readings',ctx.JOURNEY_READINGS.length,'listenings',ctx.JOURNEY_LISTENINGS.length,'N1',D.words.filter(w=>w.cat==='N1').length);
