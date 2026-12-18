const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const ctx={console,setTimeout,clearTimeout,Date};ctx.window=ctx;ctx.addEventListener=()=>{};ctx.document={addEventListener(){},querySelectorAll(){return[];}};ctx.localStorage={data:{},getItem(k){return this.data[k]??null;},setItem(k,v){this.data[k]=v;},removeItem(k){delete this.data[k];}};
vm.createContext(ctx);for(const m of fs.readFileSync('www/index.html','utf8').matchAll(/<script src="(data\/[^"]+)"/g))vm.runInContext(fs.readFileSync('www/'+m[1],'utf8'),ctx);
for(const f of ['data','store','ui'])vm.runInContext(fs.readFileSync('www/js/'+f+'.js','utf8'),ctx);
vm.runInContext('const Views={learn:{render(m){m.innerHTML="<p>learn</p>"}},settings:{render(m){m.innerHTML="<p>settings</p>"}}}, Speech={say(){},stop(){}},App={go(){},refreshStats(){}},dialogImage=()=> "images/dlg-it.jpg";',ctx);
for(const f of ['journey-model','views-journey'])vm.runInContext(fs.readFileSync('www/js/'+f+'.js','utf8'),ctx);
const {V,S,J}=vm.runInContext('({V:Views,S:Store,J:Journey})',ctx);
class Stub {
 constructor(dataset={}){this.dataset=dataset;this.innerHTML='';this.value='';}
 addEventListener(k,fn){this['on'+k]=fn;}
 insertAdjacentHTML(_,s){this.innerHTML=s+this.innerHTML;}
 querySelector(selector){this.nodes??={};const id=selector.replace(/^#/,'');if(!this.innerHTML.includes('id="'+id+'"'))return null;return this.nodes[selector]??=(new Stub());}
 querySelectorAll(selector){const name=selector.match(/^\[data-([a-z-]+)\]$/)?.[1];if(!name)return[];const nodes=[...this.innerHTML.matchAll(new RegExp('data-'+name+'="([^"]+)"','g'))].map(m=>new Stub({[name]:m[1]}));this.array=nodes;return nodes;}
}
const render=(name,args=[])=>{const m=new Stub();V[name].render(m,args);assert.ok(m.innerHTML.length>100,name);return m;};
for(const [name,args] of [['home',[]],['journey',['6']],['day',['1']],['day',['7']],['day',['151']],['day',['180']],['jgrammar',['1']],['cards',[]],['review',[]],['weekly',[]],['connectors',['11']],['relations',[]],['n1',[]],['jsettings',[]],['jreading',['1']],['jlisten',['1']],['jquiz',['1']],['learn',[]],['settings',[]]])render(name,args);
let m=render('jstudy',['words','1']);assert.ok(m.innerHTML.includes('食べる'));assert.ok(!m.innerHTML.includes('j-word-picture'));m.querySelector('#jflip').onclick();assert.ok(m.innerHTML.includes('j-word-picture'));m.array.find(b=>b.dataset.grade==='2').onclick();assert.ok(!S.isNew('N50'));assert.ok(J.weeklyIds().includes('N50'));assert.ok(!m.innerHTML.includes('食べる'));console.log('view generation: 19 route states; front/back/grade handlers OK (mock host, not browser layout)');
