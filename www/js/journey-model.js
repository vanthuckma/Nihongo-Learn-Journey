'use strict';
/* Pure course model + offline SRS bridge. Store owns one card state per ID. */
const Journey = (() => {
  const plan = window.JOURNEY_COURSE;
  const days = plan.days, stages = plan.stages;
  const mascots = [
    ['pig','Momo','Heo'],['mouse','Nezu','Chuột'],['buffalo','Sui','Trâu'],['ox','Ushi','Bò'],
    ['tiger','Tora','Hổ'],['cat','Neko','Mèo'],['rabbit','Usa','Thỏ'],['dragon','Ryu','Rồng'],
    ['snake','Hebi','Rắn'],['horse','Uma','Ngựa'],['goat','Yagi','Dê'],['sheep','Hitsuji','Cừu'],
    ['monkey','Saru','Khỉ'],['rooster','Tori','Gà'],['dog','Inu','Chó'],['boar','Ino','Lợn rừng']
  ];
  const allIds = new Set(days.flatMap(d => [...d.wordIds,...d.kanjiIds]));
  const connectorRows = DB.connectorGroups.flatMap(g=>g.rows);
  const connectorIds = [...new Set(connectorRows.map(r=>r.id))];
  const baseCards = new Map(DB.words.map(w=>[w.id,w]));
  const card = id => baseCards.get(id) || DB.words.find(w => w.id === id);
  const grammar = id => DB.grammar.find(g=>g.id === id);
  const day = n => days[Math.max(0, Math.min(179, (Number(n)||1)-1))] || days[0];
  const unique = ids => [...new Set(ids)];
  const words = ids => { const set = new Set(ids); return DB.words.filter(w=>set.has(w.id)); };
  const state = () => {
    const s=Store.s;
    if(!s.journey || typeof s.journey !== 'object' || Array.isArray(s.journey)) s.journey={};
    const j=s.journey;
    for(const k of ['complete','scores','reviewed','wrong']) if(!j[k] || typeof j[k]!=='object'||Array.isArray(j[k])) j[k]={};
    if(!j.started) j.started=Store.dayKey();
    if(!mascots.some(m=>m[0]===j.mascot)) j.mascot='pig';
    if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(j.reminderTime||'')) j.reminderTime='20:30';
    return j;
  };
  const current = () => days.find(d => !state().complete[d.day]) || days[179];
  const progress = () => days.filter(d=>state().complete[d.day]).length;
  const mascot = () => mascots.find(m=>m[0]===state().mascot) || mascots[0];
  const mascotImage = () => 'images/journey/mascots/'+mascot()[0]+'.webp';
  const stage = d => stages[d.stage-1];
  const fresh = ids => unique(ids).filter(id => !!card(id) && Store.isNew(id));
  const learned = ids => unique(ids).filter(id => !!card(id) && !Store.isNew(id));
  const assigned = (d, key) => key==='kanji'?d.kanjiIds:d.wordIds;
  const due = () => DB.words.filter(w=>Store.isDue(w.id)).sort((a,b)=>Store.card(a.id).due-Store.card(b.id).due).map(w=>w.id);
  const scope = d => {
    const r=d.reviewScope;
    const from=d.stage===6?1:r?.fromDay??Math.max(1,d.day-6);
    const to=r?.toDay??d.day;
    return unique(days.filter(x=>x.day>=from&&x.day<=to).flatMap(x=>[...x.wordIds,...x.kanjiIds]));
  };
  const reviewPool = d => {
    const ids = learned(scope(d));
    if(d.kind==='examPractice'||d.stage===6) {
      // Final-stage practice prioritizes forgotten and due cards. Limit the daily review set, not the total course.
      const j=state(),saved=j.reviewSets?.[d.day];
      if(Array.isArray(saved)) return saved.filter(id=>!!card(id)&&!Store.isNew(id));
      const selected=ids.sort((a,b)=>(j.wrong[b]||0)-(j.wrong[a]||0) || Store.card(a).due-Store.card(b).due).slice(0,60);
      if(selected.length && days.slice(0,d.day-1).every(x=>j.complete[x.day])) { (j.reviewSets ||= {})[d.day]=selected;Store.save(); }
      return selected;
    }
    return ids;
  };
  const reviewKey = d => 'day-'+d.day;
  const dateRange = (now = new Date()) => {
    const a = new Date(now); a.setHours(0,0,0,0); a.setDate(a.getDate()-((a.getDay()+6)%7));
    const b = new Date(a); b.setDate(b.getDate()+6);
    return [Store.dayKey(a),Store.dayKey(b)];
  };
  const weeklyIds = (now=new Date()) => {
    const [from,to]=dateRange(now), log=Store.s.journeyActivity||{};
    return unique(Object.entries(log).filter(([k])=>k>=from&&k<=to).flatMap(([,v])=>Object.keys(v||{}))).filter(id=>!!card(id)&&!Store.isNew(id));
  };
  const weeklyKey = () => 'week-'+dateRange()[0];
  const reviewed = (key,id) => !!state().reviewed[key]?.[id];
  const remainingReview = (ids,key) => unique(ids).filter(id=>!reviewed(key,id));
  const recordReview = (key,id) => { if(key) (state().reviewed[key] ||= {})[id]=Date.now(); Store.save(); };
  const quizScore = (d,key) => state().scores[d.day]?.[key] || null;
  const score = (d,key,correct,total) => {
    if (!Number.isInteger(total)||total<=0) return;
    const row=state().scores[d.day] ||= {};
    const pct=Math.round(100*correct/total);
    if (!row[key]||pct>=row[key].pct) row[key]={correct,total,pct,at:Date.now()};
    Store.save(true);
  };
  const pass=(d,key)=> (quizScore(d,key)?.pct||0)>=80;
  const lessonChecks = d => {
    if(d.kind==='lesson') return [
      ['Từ vựng', d.wordIds.length-fresh(d.wordIds).length, d.wordIds.length],
      ['Kanji',d.kanjiIds.length-fresh(d.kanjiIds).length,d.kanjiIds.length],
      ['Ngữ pháp',d.grammarIds.filter(id=>Store.s.done[id]).length,d.grammarIds.length],
      ['Đọc hiểu',pass(d,'reading')?1:0,1],
      ['Nghe hiểu',pass(d,'listening')?1:0,1],
      ['Kiểm tra ngày',pass(d,'quiz')?1:0,1]
    ];
    if(d.kind==='buffer') return [['Tổng kết kiến thức đến hạn',due().filter(id=>allIds.has(id)).length?0:1,1]];
    const ids=reviewPool(d);
    return [['Ôn thẻ đã học',ids.length-remainingReview(ids,reviewKey(d)).length,ids.length],['Kiểm tra',pass(d,'quiz')?1:0,1]];
  };
  const ready = d => lessonChecks(d).every(([,n,total])=>n>=total);
  const finish = d => {
    if(!ready(d)) return false;
    if(!state().complete[d.day]) {state().complete[d.day]=Store.dayKey();Store.addXP(15);Store.save(true);}
    return true;
  };
  function deck(mode,arg) {
    const d=day(arg), key=String(arg||'');
    const byCat=()=>DB.words.filter(w=>w.cat===key).map(w=>w.id);
    if(mode==='quick') return {ids:due().length?due():fresh([...current().wordIds,...current().kanjiIds]),title:'10 phút mỗi ngày',back:'home',batch:10};
    if(mode==='words'||mode==='kanji')return {ids:fresh(assigned(d,mode)), title:mode==='words'?'Từ vựng ngày '+d.day:'Kanji ngày '+d.day,back:'day/'+d.day,batch:mode==='words'?30:15};
    if(mode==='new')return {ids:fresh(byCat()),title:DB.cat(key).label,back:'cards',batch:30};
    if(mode==='connect')return {ids:fresh(connectorIds),title:'Từ nối · thẻ mới',back:'connectors',batch:25};
    if(mode==='connreview')return {ids:remainingReview(learned(connectorIds),'connect-'+Store.dayKey()),title:'Ôn từ nối',back:'connectors',batch:30,reviewKey:'connect-'+Store.dayKey()};
    if(mode==='dayreview')return {ids:remainingReview(reviewPool(d),reviewKey(d)),title:'Ôn ngày '+d.day,back:'day/'+d.day,batch:30,reviewKey:reviewKey(d)};
    if(mode==='weekly')return {ids:remainingReview(weeklyIds(),weeklyKey()),title:'Ôn tổng hợp tuần',back:'weekly',batch:30,reviewKey:weeklyKey()};
    if(mode==='due')return {ids:due(),title:'Ôn đến hạn',back:'review',batch:40};
    if(mode==='hard')return {ids:DB.words.filter(w=>Store.card(w.id)&&(Store.card(w.id).lapses>=1||Store.card(w.id).iv===0||state().wrong[w.id])).map(w=>w.id),title:'Từ cần củng cố',back:'review',batch:30};
    if(mode==='n1')return {ids:fresh(DB.words.filter(w=>w.cat==='N1'&&w.ex).map(w=>w.id)),title:'N1 thực tế · từ mới có ví dụ',back:'n1',batch:20};
    return {ids:[],title:'Flashcard',back:'cards',batch:20};
  }
  // Cards are given a single ID even when in several modules. Never synthesize pronunciation or examples.
  const details = w => {
    const c=connectorRows.filter(r=>r.id===w.id);
    const rel=window.JOURNEY_RELATIONS.filter(r=>r[1]===w.jp||r[4]===w.jp);
    return {connectors:c,relations:rel};
  };
  const wordPictures = Object.fromEntries(['食べる','飲む','行く','帰る','買う','待つ','聞く','休む','学校','先生','水','読む','書く','話す','見る','寝る'].map((w,i)=>[w,'images/journey/words/w'+String(i+1).padStart(2,'0')+'.webp']));
  const factoryPictures=Object.fromEntries(['報告','修正','動作確認','通信','カメラ','露光時間','仕様書','処理時間','PLC','近接センサー','配線','ノギス','締付トルク','不良品','朝礼','保守'].map((w,i)=>[w,'images/journey/words/f'+String(i+1).padStart(2,'0')+'.webp']));
  const pictures = w => wordPictures[w.jp] || factoryPictures[w.jp] || null;
  const read = d => {const p=window.JOURNEY_READINGS.filter(x=>x[0]===d.stage);return p[(d.day-1)%p.length];};
  const listen = d => {const p=window.JOURNEY_LISTENINGS.filter(x=>x[0]===d.stage);return p[(d.day-1)%p.length];};
  const counts = () => ({word:unique(days.flatMap(d=>d.wordIds)).length,kanji:unique(days.flatMap(d=>d.kanjiIds)).length,grammar:unique(days.flatMap(d=>d.grammarIds)).length});
  return {plan,days,stages,mascots,state,current,progress,mascot,mascotImage,stage,day,card,grammar,words,allIds,connectorIds,fresh,learned,due,scope,reviewPool,reviewKey,weeklyIds,dateRange,weeklyKey,remainingReview,recordReview,quizScore,score,pass,lessonChecks,ready,finish,deck,details,pictures,read,listen,counts};
})();

/* Native local reminder adapter; web uses foreground reminder + calendar export. */
const JourneyReminder = (() => {
  const native = () => window.Capacitor?.isNativePlatform?.() && window.Capacitor?.Plugins?.LocalNotifications;
  async function apply() {
    const j=Journey.state(), plugin=native();
    if(!plugin) return 'web';
    try {
      await plugin.cancel({notifications:[{id:18001}]});
      if(!j.reminderEnabled)return 'off';
      const permission=await plugin.requestPermissions();
      if(permission.display!=='granted')return 'denied';
      const [hour,minute]=j.reminderTime.split(':').map(Number);
      await plugin.schedule({notifications:[{id:18001,title:'Nihongo Pro Journey',body:'少しずつ前へ。 Hôm nay học tiếng Nhật nhé!',schedule:{on:{hour,minute},allowWhileIdle:true}}]});
      return 'native';
    } catch(e) {return 'error';}
  }
  function tick() {
    const j=Journey.state(), now=new Date();
    if(!j.reminderEnabled||native()||document.hidden||j.lastReminder===Store.dayKey()||Journey.ready(Journey.current()))return;
    const [h,m]=j.reminderTime.split(':').map(Number);
    if(now.getHours()*60+now.getMinutes()>=h*60+m){j.lastReminder=Store.dayKey();Store.save();UI.toast('🌸 Đến giờ học rồi! Học 10 phút cùng '+Journey.mascot()[1]+' nhé.',7000);}
  }
  function start(){tick();setInterval(tick,30000);document.addEventListener('visibilitychange',tick);}
  function calendar() {
    const j=Journey.state(),now=new Date(),time=j.reminderTime.replace(':','')+'00';
    const start=Store.dayKey(now).replaceAll('-','')+'T'+time;
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Nihongo Journey//VI','BEGIN:VEVENT','UID:nihongo-journey-'+Date.now()+'@local','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'') ,'DTSTART:'+start,'DURATION:PT10M','RRULE:FREQ=DAILY;COUNT=180','SUMMARY:Học tiếng Nhật · Nihongo Journey','BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Đến giờ học tiếng Nhật','END:VALARM','END:VEVENT','END:VCALENDAR'];
    const url=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar'}));const a=document.createElement('a');a.href=url;a.download='Nihongo-Journey-180.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return {start,apply,calendar,native};
})();
