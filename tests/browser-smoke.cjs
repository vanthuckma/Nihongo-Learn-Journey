// Optional: npm install -D playwright; npx playwright install chromium; npm start in another terminal.
// Set CHROMIUM_PATH when using system Chromium, BASE_URL for own preview.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 const p=await ctx.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));const url=process.env.BASE_URL||'http://localhost:8080';
 const nav=async h=>{await p.goto(url+'/#/'+h);await p.locator('#main').waitFor();await p.waitForTimeout(200);};
 await nav('home');await p.getByText('Từng bước vững chắc, đến N2.').waitFor();await p.screenshot({path:'../journey-home.png',fullPage:true});
 assert.equal(await p.evaluate(()=>localStorage.getItem('nihongo-v6')),null);
 await p.getByRole('link',{name:'Tiếp tục ngày 1'}).click();await p.getByText('Ngày 1',{exact:false}).first().waitFor();await p.screenshot({path:'../journey-day.png',fullPage:true});
 await nav('jstudy/words/1');await p.locator('#jflip').waitFor();assert.equal(await p.locator('.j-word-picture').count(),0);assert.equal(await p.locator('.j-answer').count(),0);
 await p.locator('#jflip').click();await p.locator('.j-answer').waitFor();assert.equal(await p.locator('.j-word-picture').count(),1);await p.screenshot({path:'../journey-flash.png',fullPage:true});await p.locator('[data-grade="2"]').click();
 assert.equal(await p.evaluate(()=>Store.isNew('N50')),false);assert.ok(await p.evaluate(()=>Store.card('N50').due>Date.now()));
 await nav('jstudy/words/1');assert.ok(!(await p.locator('#jflip').innerText()).includes('食べる'));
 await nav('weekly');assert.ok((await p.locator('main').innerText()).includes('0/1'));await p.getByRole('link',{name:'Ôn thẻ đã học'}).click();await p.locator('#jflip').click();await p.locator('[data-grade="2"]').click();await nav('weekly');assert.ok((await p.locator('main').innerText()).includes('1/1'));
 await nav('connectors/11');await p.getByText('及び',{exact:true}).waitFor();assert.equal(await p.locator('.j-connector').count(),11);await p.locator('#conn-search').fill('つまり');assert.equal(await p.locator('.j-connector').count(),1);
 await nav('jreading/1');await p.locator('[data-answer="0"]').click();await p.locator('#nextq').click();await p.locator('[data-answer="1"]').click();await p.locator('#nextq').click();assert.ok((await p.locator('main').innerText()).includes('100%'));
 await nav('jlisten/1');await p.locator('[data-answer="1"]').click();await p.locator('#nextq').click();await p.locator('[data-answer="1"]').click();await p.locator('#nextq').click();assert.ok((await p.locator('main').innerText()).includes('100%'));
 await nav('jsettings');await p.locator('[data-mascot="cat"]').click();await nav('home');assert.ok((await p.locator('.jhero img').getAttribute('src')).includes('cat.webp'));
 await nav('jmilestone');assert.equal(await p.locator('.j-mitem').count(),6);assert.ok(await p.evaluate(()=>JourneyAssess.build(30).length)>=30);await nav('progress');assert.equal(await p.locator('.j-skill').count(),5);
 await nav('journey/6');assert.equal(await p.locator('.j-day').count(),30);
 await nav('learn');await nav('settings');await nav('exam');await nav('kaiwa');await nav('shadow');await nav('words/N2');await nav('grammar/N2');await nav('progress');await nav('data');await nav('update');
 await nav('home');await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller,{timeout:15000});
 await ctx.setOffline(true);await p.reload();await p.getByText('Từng bước vững chắc, đến N2.').waitFor();assert.equal(await p.evaluate(()=>Store.isNew('N50')),false);await ctx.setOffline(false);
 assert.deepEqual(err,[]);
 const desktop=await browser.newPage({viewport:{width:1280,height:850}});await desktop.goto(url+'/#/home');await desktop.getByText('Từng bước vững chắc, đến N2.').waitFor();await desktop.screenshot({path:'../journey-desktop.png',fullPage:true});
 await browser.close();console.log('browser smoke: mobile/home/course/card flip & grade/SRS/weekly/connectors/reading/listening/mascot/routes/offline/desktop OK');
})().catch(e=>{console.error(e);process.exit(1);});
