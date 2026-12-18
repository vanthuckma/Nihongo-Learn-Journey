'use strict';
/* Journey UI. All learner progress is persisted by Store, not by rendered HTML. */
const JV = (() => {
  const E=UI.esc,I=UI.icon,F=UI.fmt;
  const pct=(n,t)=>t?Math.min(100,Math.round(n/t*100)):100;
  const bar=(n,t)=>'<div class="jbar"><i style="width:'+pct(n,t)+'%"></i></div>';
  const href=(p)=>'#/'+p;
  const go=(p)=>App.go(p);
  const btn=(p,t,cl='')=>'<a class="btn '+cl+'" href="'+href(p)+'">'+t+'</a>';
  const mast=()=>'<img class="j-mascot" src="'+Journey.mascotImage()+'" alt="'+E(Journey.mascot()[1])+'">';
  const kinds={lesson:'Bài học',review:'Ôn tập tuần',examPractice:'Luyện thi',buffer:'Ngày dự phòng'};
  const header=(title,sub)=>'<div class="j-head"><h2>'+title+'</h2><p class="muted">'+sub+'</p></div>';
  const tile=(p,ic,title,sub,style='')=>'<a class="j-tile '+style+'" href="'+href(p)+'"><span class="j-tile-icon">'+I(ic)+'</span><span><b>'+title+'</b><small>'+sub+'</small></span>'+I('next')+'</a>';
  const task=(title,desc,n,t,p,ic)=>'<div class="j-task"><span class="j-task-icon '+(n>=t?'ok':'')+'">'+I(n>=t?'check':ic)+'</span><div><b>'+title+'</b><small>'+desc+'</small>'+bar(n,t)+'</div><a class="btn sm '+(n>=t?'ghost':'')+'" href="'+href(p)+'">'+(n>=t?'Xem lại':'Học')+'</a></div>';
  const page=(main,s)=>{main.innerHTML=s;};
  const linkDay=(d)=>'day/'+d.day;
  return {E,I,F,pct,bar,href,go,btn,mast,kinds,header,tile,task,page,linkDay};
})();
Views.home = {
  title:'Hôm nay',
  render(main) {
    const {E,I,F,bar,btn,mast,tile}=JV,d=Journey.current(),s=Journey.stage(d),j=Journey.state(),finished=Journey.progress(),
      due=Journey.due().length,checks=Journey.lessonChecks(d),n=checks.filter(([,a,b])=>a>=b).length,
      learned=Journey.learned([...Journey.allIds]).length,mastered=[...Journey.allIds].filter(id=>Store.mastered(id)).length,
      today=new Date(),weekly=Journey.weeklyIds().length,weekDay=today.getDay(),m=Journey.mascot();
    const start=E(j.started),heading=finished===180?'Bạn đã hoàn thành hành trình!':'Từng bước vững chắc, đến N2.';
    main.innerHTML='<section class="jhero"><div><div class="jhero-tag">日本語 · 180 DAYS</div><h2>'+heading+'</h2><p>Học chắc mà yêu tiếng Nhật.</p><p class="jhero-message">'+E(m[1])+'-chan cùng bạn tiến một bước nhỏ mỗi ngày.</p>'+btn('day/'+d.day,finished===180?'Xem tổng kết':'Tiếp tục ngày '+d.day+' '+I('next'),'jhero-btn')+'</div>'+mast()+'</section>'+
    '<div class="j-stats"><div><span>'+I('flame')+' Chuỗi học</span><strong>'+Store.streak()+'<small> ngày</small></strong></div><div><span>'+I('target')+' Hành trình</span><strong>'+finished+'<small>/180</small></strong></div><div><span>'+I('check')+' Nhớ lâu</span><strong>'+F(mastered)+'<small> thẻ</small></strong></div></div>'+
    '<section class="card j-focus"><div class="j-between"><span class="j-label">Giai đoạn '+d.stage+'/6</span><span class="j-label soft">'+E(s.jp)+'</span></div><h2>'+E(s.title)+'</h2>'+bar(finished,180)+'<p class="small muted">Bắt đầu '+start+' · '+F(learned)+'/'+F(Journey.allIds.size)+' thẻ lộ trình đã tiếp cận</p><div class="j-between"><b>Ngày '+d.day+' · '+E(d.theme)+'</b><b>'+n+'/'+checks.length+' mục</b></div>'+bar(n,checks.length)+'<div class="j-actions">'+btn('day/'+d.day,'Mở bài hôm nay '+I('next'))+btn('journey','Xem lộ trình','ghost')+'</div><a class="j-quick" href="#/jstudy/quick">'+I('play')+' Chỉ có 10 phút? Học 10 thẻ</a></section>'+
    '<h3 class="section-title">Ôn để nhớ lâu</h3><div class="j-grid">'+tile('review','refresh','Ôn đến hạn',F(due)+' thẻ cần ôn','mint')+tile('weekly','chart',weekDay===0?'Tổng kết Chủ nhật':'Ôn cuối tuần',F(weekly)+' thẻ đã học tuần này','peach')+'</div>'+
    '<h3 class="section-title">Học theo sở thích</h3><div class="j-grid">'+tile('cards','cards','Flashcard','Chỉ thẻ chưa học','mint')+tile('connectors','link','Từ nối','11 nhóm biểu đạt','peach')+tile('kaiwa','chat','Hội thoại','Công việc và đời sống','cream')+tile('n1','sparkle','N1 ứng dụng','Tự chọn, không bắt buộc','lavender')+'</div>'+
    '<section class="card j-milestones"><h3>Cột mốc của bạn</h3><div class="j-mstone-list">'+Journey.plan.milestones.map(m=>'<span class="'+(finished>=m.day?'achieved':'')+'"><b>'+ (finished>=m.day?'✓':m.day)+'</b><small>Ngày '+m.day+'</small></span>').join('')+'</div><p class="muted small">'+(finished===180?'Bạn đã đi hết hành trình.':('Mục tiêu tiếp theo: ngày '+(Journey.plan.milestones.find(m=>m.day>finished)?.day||180)))+'</p></section>'+
    '<section class="j-quote"><b lang="ja">'+E(d.reminder.split(' — ')[0])+'</b><p>'+E(d.reminder.split(' — ')[1]||'Tiến từng bước nhỏ.')+'</p></section>';
  }
};
Views.journey = {
  title:'Lộ trình 180 ngày',
  render(main,args) {
    const {E,bar,btn,I}=JV,cur=Journey.current(),j=Journey.state(),selected=Math.min(6,Math.max(1,+args[0]||cur.stage)),s=Journey.stages[selected-1],all=Journey.progress();
    main.innerHTML='<section class="j-path-header"><div><p class="j-label">JLPT N2</p><h2>180 ngày chinh phục N2</h2><p>'+all+' ngày hoàn thành · mục tiêu học 2 giờ/ngày</p>'+bar(all,180)+'</div>'+JV.mast()+'</section><div class="j-stages">'+Journey.stages.map(st=>{const count=Journey.days.filter(d=>d.stage===st.stage&&j.complete[d.day]).length;return '<a href="#/journey/'+st.stage+'" class="j-stage '+(st.stage===selected?'active':'')+'"><span class="j-stage-n">'+(count===30?'✓':st.stage)+'</span><span><b>'+E(st.title)+'</b><small>Ngày '+st.fromDay+'–'+st.toDay+' · '+count+'/30</small></span>'+I('next')+'</a>';}).join('')+'</div><section class="card"><h3>'+E(s.title)+'</h3><p class="muted small">'+E(s.gate)+'</p><div class="j-days">'+Journey.days.filter(d=>d.stage===selected).map(d=>'<a class="j-day '+(j.complete[d.day]?'done':d.day===cur.day?'current':d.kind!=='lesson'?'rest':'')+'" href="#/day/'+d.day+'" title="'+E(d.theme)+'"><b>'+d.day+'</b><span>'+ (j.complete[d.day]?'✓':d.kind==='review'?'Ôn':d.kind==='buffer'?'Nghỉ':d.kind==='examPractice'?'Thi':'Học')+'</span></a>').join('')+'</div><p class="small muted">Có thể mở bất kỳ ngày nào. Ngày chưa xong vẫn được giữ lại; không tự bỏ qua kiến thức.</p></section>'+btn('day/'+cur.day,'Tiếp tục ngày '+cur.day);
  }
};
Views.day = {
  title:a=>'Ngày '+Journey.day(a[0]).day,
  back:'journey',
  render(main,args) {
    const {E,I,F,bar,btn,task,kinds}=JV,d=Journey.day(args[0]),s=Journey.stage(d),j=Journey.state(),checks=Journey.lessonChecks(d),done=checks.filter(([,a,b])=>a>=b).length,
      dia=DB.dialogs.find(x=>x.id===d.dialogId),due=Journey.due().length;
    let body='';
    if(d.kind==='lesson') {
      const v=d.wordIds.length-Journey.fresh(d.wordIds).length,k=d.kanjiIds.length-Journey.fresh(d.kanjiIds).length,g=d.grammarIds.filter(id=>Store.s.done[id]).length;
      body=task('Flashcard từ vựng',v+'/'+d.wordIds.length+' thẻ đã học · mỗi lượt tối đa 30',v,d.wordIds.length,'jstudy/words/'+d.day,'cards')+
        task('Kanji',k+'/'+d.kanjiIds.length+' chữ đã học · cách đọc và nghĩa',k,d.kanjiIds.length,'jstudy/kanji/'+d.day,'book')+
        task('Ngữ pháp',g+'/'+d.grammarIds.length+' mẫu đã xác nhận hiểu',g,d.grammarIds.length,'jgrammar/'+d.day,'grammar')+
        task('Đọc hiểu','Đọc đoạn văn, trả lời câu hỏi; cần ≥80%',Journey.pass(d,'reading')?1:0,1,'jreading/'+d.day,'book')+
        task('Nghe hiểu','Nghe trước, xem bản chữ sau; cần ≥80%',Journey.pass(d,'listening')?1:0,1,'jlisten/'+d.day,'ear')+
        task('Kiểm tra cuối bài','Trắc nghiệm nội bộ · mục tiêu ≥80%',Journey.pass(d,'quiz')?1:0,1,'jquiz/'+d.day,'quiz');
    } else if(d.kind==='buffer') {
      body='<div class="card"><h3>Ngày dự phòng & củng cố</h3><p>Dành thời gian ôn các thẻ đến hạn, xử lý bài trước còn thiếu. Nghỉ ngắn nếu cần; không đánh dấu các bài cũ tự động.</p>'+btn('review','Mở ôn tập')+'</div>';
    } else {
      const pool=Journey.reviewPool(d),left=Journey.remainingReview(pool,Journey.reviewKey(d)).length;
      body=task('Ôn phạm vi đã học',F(pool.length-left)+'/'+F(pool.length)+' thẻ · chỉ lấy thẻ đã gặp',pool.length-left,pool.length,'jstudy/dayreview/'+d.day,'refresh')+
      task('Kiểm tra tổng hợp','Mục tiêu ≥80% · không phải điểm JLPT',Journey.pass(d,'quiz')?1:0,1,'jquiz/'+d.day,'quiz')+
      (d.kind==='examPractice'?'<div class="card"><h3>Luyện thi tổng hợp</h3><p class="muted">Dùng bộ thi thử nội bộ và luyện riêng từng kỹ năng. Kết quả không quy đổi điểm JLPT.</p>'+btn('exam','Mở luyện thi')+' '+btn('jreading/'+d.day,'Đọc hiểu','ghost')+' '+btn('jlisten/'+d.day,'Nghe hiểu','ghost')+'</div>':'');
    }
    main.innerHTML='<div class="j-day-head"><span class="j-label">Giai đoạn '+d.stage+' · '+E(kinds[d.kind]||d.kind)+'</span><h2>Ngày '+d.day+' <span class="muted">/ 180</span></h2><h3>'+E(d.theme)+'</h3><p class="muted small">Gợi ý '+d.minutes+' phút · tối thiểu 10 phút nếu bận</p>'+bar(done,checks.length)+'<p class="small">'+done+'/'+checks.length+' nhiệm vụ hoàn thành</p></div>'+
      '<a class="j-priority" href="#/jstudy/due">'+I('refresh')+' <span><b>Ôn trước khi học mới</b><small>'+F(due)+' thẻ đến hạn · ưu tiên nhớ lâu</small></span>'+I('next')+'</a>'+
      '<section class="card j-task-card">'+body+'</section>'+
      (dia?'<a class="j-dialog-link card" href="#/kaiwa/'+E(dia.id)+'"><img src="'+E(dialogImage(dia))+'" alt=""><span><small>Thực hành thêm · hội thoại & shadowing</small><b>'+E(dia.title)+'</b><small>'+E(dia.level)+'</small></span>'+I('next')+'</a>':'')+
      '<div class="j-day-actions"><button class="btn lg" id="jfinish" '+(!Journey.ready(d)||j.complete[d.day]?'disabled':'')+'>'+(j.complete[d.day]?'✓ Đã hoàn thành':Journey.ready(d)?'Hoàn thành ngày '+d.day:'Hoàn thành các mục trước')+'</button>'+
      (d.day<180?btn('day/'+(d.day+1),'Ngày sau','ghost'):'')+'</div><p class="small muted">“Đã học” nghĩa là thẻ đã được tự chấm, chưa đồng nghĩa với nhớ lâu. Các thẻ sẽ được chuyển sang lịch SRS.</p>';
    main.querySelector('#jfinish').onclick=()=>{if(Journey.finish(d)){UI.confetti(70);UI.toast('🎉 Hoàn thành ngày '+d.day+'!');App.go('journey/'+d.stage);}};
  }
};
Views.jgrammar={
  title:'Ngữ pháp trong ngày',back:a=>'day/'+Journey.day(a[0]).day,
  render(main,args){
    const {E,I,btn}=JV,d=Journey.day(args[0]);
    main.innerHTML='<h2>Ngày '+d.day+' · Ngữ pháp</h2>'+d.grammarIds.map(id=>{const g=Journey.grammar(id);return '<section class="card"><div class="j-between"><span class="j-label">'+E(g.lv)+'</span>'+UI.sayBtn(g.p)+'</div><h2 lang="ja">'+E(g.p)+'</h2><p><b>'+E(g.m)+'</b></p><p lang="ja">'+E(g.f)+'</p><p class="muted">'+E(g.n)+'</p>'+g.ex.map(([jp,vi])=>'<div class="j-example"><p lang="ja">'+E(jp)+' '+UI.sayBtn(jp,'','icon-btn sm')+'</p><small>'+E(vi)+'</small></div>').join('')+'<button class="btn '+(Store.s.done[id]?'ghost':'')+'" data-grammar="'+E(id)+'">'+(Store.s.done[id]?'✓ Đã hiểu':'Đánh dấu đã hiểu')+'</button></section>';}).join('')+btn('day/'+d.day,'Về bài hôm nay','ghost');
    main.querySelectorAll('[data-grammar]').forEach(b=>b.onclick=()=>{const id=b.dataset.grammar,was=!!Store.s.done[id];Store.markDone(id,!was);if(!was)Store.addXP(5);this.render(main,args);App.refreshStats();});
  }
};

/* Flashcard entry separates new learning from revision. */
Views.cards={
  title:'Flashcard',
  render(main){
    const {E,I,F,tile,bar,btn}=JV,d=Journey.current(),groups=[['JLPT','level'],['Chuyên ngành & đời sống','topic'],['Kanji','kanji'],['Kana','kana'],['Từ của tôi','custom']];
    const row=c=>{
      const ws=DB.words.filter(w=>w.cat===c.key),fresh=ws.filter(w=>Store.isNew(w.id)).length;if(!ws.length||c.key==='Từ nối')return '';
      return '<a class="j-deck" href="#/jstudy/new/'+encodeURIComponent(c.key)+'" style="--deck:'+E(c.color)+'"><span class="j-deck-icon">'+E(c.icon)+'</span><span><b>'+E(c.label)+'</b><small>'+F(fresh)+' chưa học · '+F(ws.length-fresh)+' đã học</small>'+bar(ws.length-fresh,ws.length)+'</span>'+I('next')+'</a>';
    };
    main.innerHTML='<section class="j-focus card"><h2>Học từ chưa biết</h2><p class="muted">Thẻ đã tự chấm sẽ rời hàng đợi học mới. Nếu quên, bạn gặp lại trong mục Ôn tập.</p><div class="j-actions">'+btn('jstudy/words/'+d.day,'Từ mới ngày '+d.day)+btn('review','Ôn tập','ghost')+'</div></section>'+
      '<div class="j-grid">'+tile('connectors','link','Từ nối','11 nhóm','peach')+tile('relations','phrase','Cặp từ','Gần nghĩa, trái nghĩa, từ ghép…','mint')+'</div>'+
      groups.map(([label,key])=>'<h3 class="section-title">'+label+'</h3><div class="j-decks">'+(key==='custom'?[...new Set(DB.words.map(w=>w.cat))].filter(k=>!DB.CATS.some(c=>c.key===k)).map(DB.cat):DB.CATS.filter(c=>c.group===key)).map(row).join('')+'</div>').join('')+
      '<p class="muted small">N1 là kho tự chọn, không được tính bắt buộc vào 180 ngày.</p>';
  }
};

Views.jstudy={
  title:a=>Journey.deck(a[0],a[1]).title,
  back:a=>Journey.deck(a[0],a[1]).back,
  render(main,args){
    const {E,I,F,bar,btn}=JV,mode=args[0]||'due',arg=args[1],deck=Journey.deck(mode,arg),ids=deck.ids.slice(0,deck.batch);
    let at=0,flipped=false,results=[],last=null; const back=deck.back;
    if(!ids.length){main.innerHTML='<section class="card j-empty">'+JV.mast()+'<h2>Không còn thẻ trong hàng đợi này</h2><p>Hãy chuyển sang ôn tập hoặc tiếp tục nhiệm vụ khác.</p>'+btn(back,'Quay lại')+'</section>';return;}
    const draw=()=>{
      if(at>=ids.length){
        const good=results.filter(x=>x>=2).length;
        main.innerHTML='<section class="card j-empty">'+JV.mast()+'<h2>よくできました！</h2><p>Đã học '+ids.length+' thẻ · '+good+' thẻ nhớ hoặc dễ</p><p class="muted">Thẻ vừa học đã vào lịch ôn. Bạn có thể tiếp tục lượt sau hoặc nghỉ ngắn.</p><div class="j-actions">'+btn(back,'Về nhiệm vụ')+btn('jstudy/'+mode+(arg?'/'+encodeURIComponent(arg):'')+'/'+Date.now(),'Học lượt tiếp','ghost')+'</div></section>';
        if(good>=ids.length*.8)UI.confetti(60);return;
      }
      const w=Journey.card(ids[at]); if(!w){at++;draw();return;}
      const d=Journey.details(w), pic=Journey.pictures(w), cat=DB.cat(w.cat);
      const vocabPicture=pic?'<img class="j-word-picture" src="'+E(pic)+'" alt="Hình minh họa nghĩa của '+E(w.jp)+'">':'';
      const connectorHTML=d.connectors.length?'<div class="j-note"><b>Cách dùng theo ngữ cảnh</b>'+d.connectors.map(c=>'<p><b>'+E(c.vi)+'</b> · '+E(c.note)+'</p><p lang="ja">'+E(c.ex)+' '+UI.sayBtn(c.ex,'','icon-btn sm')+'</p><small>'+E(c.tr)+'</small>').join('')+'</div>':'';
      const rel=d.relations.length?'<div class="j-note"><b>Liên hệ từ vựng</b>'+d.relations.map(r=>'<p>'+E(r[0])+': <span lang="ja">'+E(r[1])+' ↔ '+E(r[4])+'</span> · '+E(r[1]===w.jp?r[6]:r[3])+'</p>').join('')+'</div>':'';
      const ex=w.ex?'<div class="j-example"><b>Ví dụ</b><p lang="'+(w.phrase?'vi':'ja')+'">'+E(w.ex)+(w.phrase?'':' '+UI.sayBtn(w.ex,'','icon-btn sm'))+'</p><small>'+E(w.tr)+'</small></div>':'';
      const reading=w.kanji?'<p class="j-reading">On: '+E(w.on||'—')+' · Kun: '+E(w.kun||'—')+'</p>':'<p class="j-reading" lang="ja">'+E(w.kana||(!/[㐀-鿿]/.test(w.jp)?w.jp:''))+'</p>';
      main.innerHTML='<div class="j-study-top"><b>'+ (at+1)+'/'+ids.length+'</b>'+bar(at,ids.length)+'<span>'+E(cat.short)+'</span></div>'+
      '<section class="j-flash '+(flipped?'is-back':'')+'"><div class="j-between"><span class="j-label">'+E(cat.short)+'</span><button class="icon-btn '+(Store.s.stars[w.id]?'on':'')+'" id="jstar" aria-label="Đánh dấu sao">'+I('star')+'</button></div>'+
      (flipped?'<div class="j-answer"><h2 lang="ja">'+E(w.jp)+'</h2>'+reading+'<h3>'+E(w.vi)+'</h3>'+vocabPicture+UI.sayBtn(w.kanji?(w.on||w.kun||w.jp):w.jp,'Nghe phát âm','btn ghost sm')+ex+connectorHTML+rel+
      (!pic&&!w.ex&&!d.connectors.length?'<p class="muted small">Thẻ này chưa có ví dụ hoặc minh họa được kiểm định.</p>':'')+'</div>':
      '<button class="j-front" id="jflip" aria-label="Lật thẻ để xem nghĩa"><span lang="ja">'+E(w.jp)+'</span><small>Chạm để xem nghĩa</small></button>')+'</section>'+
      (flipped?'<div class="j-grades">'+[['Quên',0],['Khó',1],['Nhớ',2],['Dễ',3]].map(([t,g])=>'<button class="j-grade g'+g+'" data-grade="'+g+'"><b>'+t+'</b><small>'+E(Store.previewLabel(w.id,g))+'</small></button>').join('')+'</div><button class="btn ghost j-full" id="jhide">Xem lại mặt trước</button>':
      '<button class="btn lg j-full" id="jreveal">Lật thẻ '+I('next')+'</button>')+
      (last?'<button class="btn ghost sm" id="jundo">↶ Hoàn tác thẻ trước</button>':'');
      main.querySelector('#jstar').onclick=()=>{Store.toggleStar(w.id);draw();};
      const flip=()=>{flipped=true;draw();if(Store.settings.autoplay)Speech.say(w.kanji?(w.on||w.kun||w.jp):w.jp);};
      main.querySelector('#jflip')?.addEventListener('click',flip);main.querySelector('#jreveal')?.addEventListener('click',flip);
      main.querySelector('#jhide')?.addEventListener('click',()=>{flipped=false;draw();});
      main.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{
        const grade=+b.dataset.grade,dk=Store.dayKey(),j=Journey.state();Speech.stop();
        last={id:w.id,card:Store.card(w.id)?{...Store.card(w.id)}:null,day:{...Store.today()},dk,log:Store.s.journeyActivity?.[dk]?.[w.id],rev:deck.reviewKey?j.reviewed[deck.reviewKey]?.[w.id]:null,wrong:j.wrong[w.id]};
        Store.grade(w.id,grade);if(grade===0)j.wrong[w.id]=(j.wrong[w.id]||0)+1;else if(grade>=2&&j.wrong[w.id])j.wrong[w.id]=Math.max(0,j.wrong[w.id]-1);
        Journey.recordReview(deck.reviewKey,w.id);Store.save(true);results.push(grade);at++;flipped=false;App.refreshStats();draw();
      });
      main.querySelector('#jundo')?.addEventListener('click',()=>{if(!last)return;const h=last,j=Journey.state();if(h.card)Store.s.srs[h.id]=h.card;else delete Store.s.srs[h.id];Store.s.days[h.dk]=h.day;const log=Store.s.journeyActivity?.[h.dk];if(log){if(h.log)log[h.id]=h.log;else delete log[h.id];}if(deck.reviewKey&&j.reviewed[deck.reviewKey]){if(h.rev)j.reviewed[deck.reviewKey][h.id]=h.rev;else delete j.reviewed[deck.reviewKey][h.id];}if(h.wrong!=null)j.wrong[h.id]=h.wrong;else delete j.wrong[h.id];results.pop();last=null;at--;flipped=false;Store.save(true);App.refreshStats();draw();});
    };
    draw();
  }
};

/* Mini comprehension exercises and internal knowledge checks. */
function JourneyQuestions(main,{title,questions,back,context='',listen=null,solution='',onFinish}) {
  const {E,I,bar,btn}=JV;let idx=0,correct=0,answered=false,selected=-1;
  if(!questions.length){main.innerHTML='<div class="card j-empty"><h2>Chưa đủ thẻ đã học</h2><p>Hãy học từ vựng trước khi kiểm tra.</p>'+btn(back,'Quay lại')+'</div>';return;}
  function render(){
    if(idx>=questions.length){const score=Math.round(correct/questions.length*100);onFinish(correct,questions.length);
      main.innerHTML='<section class="card j-empty">'+JV.mast()+'<h2>'+score+'%</h2><p><b>'+correct+'/'+questions.length+' câu đúng</b></p><p>'+ (score>=80?'Tuyệt vời, đạt mục tiêu luyện tập!':'Hãy xem lại các lỗi và thử lần nữa nhé.')+'</p>'+
      (solution?'<details class="j-solution"><summary>Đọc bản chữ & bản dịch</summary>'+solution+'</details>':'')+btn(back,'Quay lại')+' <button class="btn ghost" id="retry">Làm lại</button></section>';
      main.querySelector('#retry').onclick=()=>{idx=0;correct=0;answered=false;selected=-1;render();};return;}
    const q=questions[idx];
    main.innerHTML='<div class="j-study-top"><b>'+ (idx+1)+'/'+questions.length+'</b>'+bar(idx,questions.length)+'<span>'+correct+' đúng</span></div>'+
    '<section class="card j-question"><h3>'+E(title)+'</h3>'+context+(listen?'<div class="j-listen"><span>'+I('ear')+'</span><button class="btn" id="jplay">'+I('vol')+' Nghe đoạn tiếng Nhật</button><p class="small muted">Nghe bao nhiêu lần tùy ý, không nhìn đáp án trước.</p></div>':'')+
    '<h2 lang="ja">'+E(q.q)+'</h2><div class="j-options">'+q.opts.map((v,i)=>'<button class="j-option '+(answered?(i===q.correct?'right':selected===i?'wrong':''):'')+'" data-answer="'+i+'" '+(answered?'disabled':'')+'>'+String.fromCharCode(65+i)+'. '+E(v)+'</button>').join('')+'</div>'+
    (answered?'<div class="j-feedback '+(selected===q.correct?'right':'wrong')+'"><b>'+(selected===q.correct?'✓ Chính xác!':'Chưa đúng')+'</b><p>'+E(q.explain)+'</p></div><button class="btn j-full" id="nextq">'+(idx===questions.length-1?'Xem kết quả':'Câu tiếp theo')+'</button>':'')+
    '</section>';
    main.querySelector('#jplay')?.addEventListener('click',()=>Speech.say(listen));
    main.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(answered)return;selected=+b.dataset.answer;answered=true;if(selected===q.correct)correct++;if(q.id&&selected!==q.correct){const j=Journey.state();j.wrong[q.id]=(j.wrong[q.id]||0)+1;Store.save();}Speech.stop();render();});
    main.querySelector('#nextq')?.addEventListener('click',()=>{idx++;answered=false;selected=-1;Speech.stop();render();});
  }
  render();
}
function practiceView(main,d,type){
  const p=type==='reading'?Journey.read(d):Journey.listen(d),[stage,title,jp,vi,qs]=p,{E}=JV;
  JourneyQuestions(main,{title,questions:qs.map(([q,opts,correct,explain])=>({q,opts,correct,explain})),back:'day/'+d.day,
    context:type==='reading'?'<div class="j-passage" lang="ja">'+E(jp)+'</div>':'',listen:type==='listening'?jp:null,
    solution:'<p lang="ja">'+E(jp)+'</p><p>'+E(vi)+'</p>'+UI.sayBtn(jp,'Nghe lại','btn ghost sm'),
    onFinish:(c,t)=>Journey.score(d,type,c,t)});
}
Views.jreading={title:'Đọc hiểu',back:a=>'day/'+Journey.day(a[0]).day,render(main,a){practiceView(main,Journey.day(a[0]),'reading');}};
Views.jlisten={title:'Nghe hiểu',back:a=>'day/'+Journey.day(a[0]).day,render(main,a){practiceView(main,Journey.day(a[0]),'listening');}};
Views.jquiz={
  title:a=>a[0]==='weekly'?'Kiểm tra tuần':'Kiểm tra ngày '+Journey.day(a[0]).day,
  back:a=>a[0]==='weekly'?'weekly':'day/'+Journey.day(a[0]).day,
  render(main,args){
    const isWeek=args[0]==='weekly',d=Journey.day(args[0]),ids=isWeek?Journey.weeklyIds():d.kind==='lesson'?[...d.wordIds,...d.kanjiIds]:Journey.reviewPool(d);
    if(!isWeek && d.kind==='lesson' && (Journey.fresh(d.wordIds).length||Journey.fresh(d.kanjiIds).length||d.grammarIds.some(id=>!Store.s.done[id]))) {
      main.innerHTML='<section class="card j-empty"><h2>Học hết phạm vi ngày trước</h2><p>Hoàn thành từ vựng, Kanji và ngữ pháp rồi trở lại bài kiểm tra.</p>'+JV.btn('day/'+d.day,'Quay lại')+'</section>';return;
    }
    const pool=Journey.words(ids).filter(w=>!Store.isNew(w.id)),limit=isWeek?30:d.quizTarget||15,questions=[];
    for(const w of UI.sample(pool,limit)){
      // Only distractors with distinct displayed meanings. No invented definitions.
      const distractors=[...new Set(UI.shuffle(DB.words.filter(x=>x.cat===w.cat&&x.id!==w.id&&x.vi!==w.vi).map(x=>x.vi)))].slice(0,3);
      if(distractors.length<2)continue;
      const opts=UI.shuffle([w.vi,...distractors]);
      questions.push({id:w.id,q:w.jp+' の意味は？',opts,correct:opts.indexOf(w.vi),explain:w.kana+' · '+w.vi+(w.ex?' · '+w.ex:'')});
    }
    // Lesson grammar recognition is included in the internal test when available.
    if(!isWeek&&d.kind==='lesson'){
      for(const id of d.grammarIds){
        const g=Journey.grammar(id);if(!g||!Store.s.done[id])continue;
        const alternatives=[...new Set(UI.shuffle(DB.grammar.filter(x=>x.lv===g.lv&&x.id!==g.id&&x.m!==g.m).map(x=>x.m)))].slice(0,3);
        if(alternatives.length<2)continue;const opts=UI.shuffle([g.m,...alternatives]);
        questions.push({q:g.p+' の意味は？',opts,correct:opts.indexOf(g.m),explain:g.m+' · '+(g.f||'')});
      }
    }
    JourneyQuestions(main,{title:'Chọn nghĩa phù hợp',questions:UI.shuffle(questions),back:this.back(args),onFinish:(c,t)=>{
      if(isWeek){const j=Journey.state();j.weeklyScores ||= {};j.weeklyScores[Journey.weeklyKey()]={correct:c,total:t,pct:Math.round(c/t*100),at:Date.now()};Store.save(true);}
      else Journey.score(d,'quiz',c,t);
      Store.s.quiz.total+=t;Store.s.quiz.ok+=c;Store.addXP(c);Store.save(true);App.refreshStats();
    }});
  }
};
Views.review={
  title:'Ôn tập',
  render(main){
    const {E,F,I,tile,btn}=JV,due=Journey.due().length,learned=DB.words.filter(w=>!Store.isNew(w.id)).length,mastered=DB.words.filter(w=>Store.mastered(w.id)).length,hard=Journey.deck('hard').ids.length;
    main.innerHTML='<section class="jhero j-review-hero"><div><div class="jhero-tag">復習 · SRS</div><h2>Nhớ lâu, không học lại từ đầu.</h2><p>'+F(due)+' thẻ tới hạn hôm nay</p>'+btn('jstudy/due','Ôn ngay '+I('next'),'jhero-btn')+'</div>'+JV.mast()+'</section>'+
      '<div class="j-stats"><div><span>Đã học</span><strong>'+F(learned)+'</strong></div><div><span>Nhớ lâu</span><strong>'+F(mastered)+'</strong></div><div><span>Đến hạn</span><strong>'+F(due)+'</strong></div></div>'+
      '<div class="j-grid">'+tile('jstudy/hard','refresh','Từ hay quên',F(hard)+' thẻ cần củng cố','peach')+tile('weekly','chart','Ôn tổng hợp tuần',F(Journey.weeklyIds().length)+' thẻ thực sự đã gặp','mint')+tile('study/stars','star','Đã đánh dấu',F(Object.keys(Store.s.stars).length)+' thẻ yêu thích','cream')+tile('progress','chart','Thống kê','Theo dõi tiến bộ','lavender')+'</div><section class="card"><h3>Lịch lặp lại ngắt quãng</h3><p>Quên → 1 phút; Khó → gặp lại sớm; Nhớ → tăng khoảng cách; Dễ → giãn dài hơn. Nhớ lâu được ghi nhận khi khoảng ôn đạt ít nhất 21 ngày. Đừng vội bấm Nhớ khi chưa chắc.</p></section>';
  }
};
Views.weekly={
  title:'Ôn tổng hợp tuần',back:'review',
  render(main){
    const {E,F,I,bar,btn}=JV,ids=Journey.weeklyIds(),key=Journey.weeklyKey(),left=Journey.remainingReview(ids,key),[from,to]=Journey.dateRange(),s=Journey.state().weeklyScores?.[key];
    main.innerHTML='<section class="card j-focus"><span class="j-label">毎週の復習</span><h2>Cuối tuần học chắc hơn</h2><p>'+from+' – '+to+' · theo giờ địa phương</p>'+bar(ids.length-left.length,ids.length)+'<p><b>'+F(ids.length-left.length)+'/'+F(ids.length)+' thẻ ôn trong tuần</b></p><div class="j-actions">'+btn('jstudy/weekly','Ôn thẻ đã học')+btn('jquiz/weekly','Kiểm tra tổng hợp','ghost')+'</div>'+(s?'<p>Kết quả gần nhất: '+s.pct+'% ('+s.correct+'/'+s.total+')</p>':'')+'</section>'+
    '<div class="card"><h3>Chỉ ôn nội dung bạn thật sự đã học</h3><p>Tổng hợp theo nhật ký tự chấm thẻ từ thứ Hai đến Chủ nhật. Ngày học bỏ lỡ không làm mất tiến độ. Lượt ôn hàng tuần không thay thế lịch SRS đến hạn.</p></div>';
  }
};
Views.connectors={
  title:'Từ nối · 接続表現',back:'learn',
  render(main,args){
    const {E,I,F,btn}=JV,groups=DB.connectorGroups,learned=Journey.learned(Journey.connectorIds).length;
    main.innerHTML='<section class="card j-focus"><span class="j-label">接続表現</span><h2>Nối ý, hiểu logic tiếng Nhật</h2><p>11 nhóm từ nối và biểu đạt · '+Journey.connectorIds.length+' mục riêng biệt. Một từ có thể dùng ở nhiều nhóm.</p>'+JV.bar(learned,Journey.connectorIds.length)+'<div class="j-actions">'+btn('jstudy/connect','Học thẻ mới')+btn('jstudy/connreview','Ôn đã học','ghost')+'</div></section>'+
      '<p class="muted small">Có cả liên từ, trợ từ và cách diễn đạt; đọc ghi chú sắc thái để dùng đúng trong hội thoại, email và báo cáo.</p>'+
      '<label class="j-search">Tìm từ nối<input type="search" id="conn-search" placeholder="VD: つまり, tuy nhiên…" aria-label="Tìm từ nối"></label><div id="conn-list"></div>';
    const list=main.querySelector('#conn-list');
    function draw(q=''){const match=UI.matcher(q);list.innerHTML=groups.map((g,i)=>{const r=g.rows.filter(x=>!q||match(x.term,x.vi,x.kana,x.note));return r.length?'<details class="j-connector" '+(q||+args[0]===i+1?'open':'')+'><summary><span class="j-gicon">'+g.icon+'</span><span><b>'+E(g.title)+'</b><small lang="ja">'+E(g.jp)+' · '+r.length+' biểu đạt</small></span>'+I('next')+'</summary><div>'+r.map(x=>'<article class="j-conn-row"><div class="j-between"><h3 lang="ja">'+E(x.term)+'</h3>'+UI.sayBtn(x.term.replace(/^～/,''))+'</div><b>'+E(x.vi)+'</b><p class="muted small">'+E(x.note)+'</p><p lang="ja">'+E(x.ex)+' '+UI.sayBtn(x.ex,'','icon-btn sm')+'</p><small>'+E(x.tr)+'</small></article>').join('')+'</div></details>':'';}).join('')||'<p>Không tìm thấy.</p>';}
    draw();main.querySelector('#conn-search').oninput=e=>draw(e.target.value.trim());
  }
};
Views.relations={
  title:'Cặp từ & biểu đạt',back:'learn',
  render(main,args){
    const {E,I}=JV,groups=[...new Set(window.JOURNEY_RELATIONS.map(r=>r[0]))],g=groups.includes(args[0])?args[0]:groups[0];
    main.innerHTML='<div class="j-head"><h2>Học từ theo mối quan hệ</h2><p class="muted">Gần nghĩa không có nghĩa luôn thay thế nhau. Học qua cặp và ví dụ đối chiếu.</p></div><div class="tabs scroll">'+groups.map(t=>'<a class="'+(t===g?'on':'')+'" href="#/relations/'+encodeURIComponent(t)+'">'+E(t)+'</a>').join('')+'</div>'+
      window.JOURNEY_RELATIONS.filter(r=>r[0]===g).map(r=>'<article class="card j-pair"><div class="j-pair-grid"><div><h2 lang="ja">'+E(r[1])+'</h2><small>'+E(r[2])+'</small><p>'+E(r[3])+'</p>'+UI.sayBtn(r[1])+'</div><span>↔</span><div><h2 lang="ja">'+E(r[4])+'</h2><small>'+E(r[5])+'</small><p>'+E(r[6])+'</p>'+UI.sayBtn(r[4])+'</div></div><div class="j-example"><p lang="ja">'+E(r[7])+' '+UI.sayBtn(r[7],'','icon-btn sm')+'</p><small>'+E(r[8])+'</small></div></article>').join('');
  }
};
Views.n1={
  title:'N1 ứng dụng',back:'learn',
  render(main){
    const {E,F,tile,btn}=JV,ws=DB.words.filter(w=>w.cat==='N1'&&w.ex),n=DB.words.filter(w=>w.cat==='N1').length;
    main.innerHTML='<section class="card j-focus"><span class="j-label">上級 · Học thêm tự chọn</span><h2>Tiếng Nhật nâng cao trong công việc</h2><p>Không bắt buộc trong lộ trình N2. Ưu tiên từ có ví dụ và văn phong công việc; toàn bộ kho N1 có '+F(n)+' từ.</p>'+btn('jstudy/n1','Học '+ws.length+' từ có ví dụ')+'</section><div class="j-grid">'+tile('words/N1','book','Từ vựng N1','Tra cứu toàn bộ','mint')+tile('grammar/N1','grammar','Ngữ pháp N1',DB.grammar.filter(g=>g.lv==='N1').length+' mẫu','peach')+tile('kanji/N1','book','Kanji N1','On, Kun, nghĩa','cream')+tile('kaiwa','chat','Hội thoại thực tế','IT, PLC, nhà máy','lavender')+'</div>';
  }
};
const originalLearn=Views.learn.render;
Views.learn.render=function(main){originalLearn.call(this,main);main.insertAdjacentHTML('afterbegin','<div class="j-grid">'+JV.tile('journey','target','Lộ trình 180 ngày','Mỗi ngày một nhiệm vụ','mint')+JV.tile('connectors','link','Từ nối','11 nhóm biểu đạt','peach')+JV.tile('relations','phrase','Cặp từ & từ ghép','Trái nghĩa, từ láy, phó từ…','cream')+JV.tile('n1','sparkle','N1 ứng dụng','Tự chọn','lavender')+'</div>');};
const originalSettings=Views.settings.render;
Views.settings.render=function(main,args){originalSettings.call(this,main,args);main.insertAdjacentHTML('afterbegin','<a class="j-settings-link card" href="#/jsettings">'+JV.mast()+'<span><b>Người bạn đồng hành & nhắc học</b><small>Chọn linh vật, lịch nhắc và mục tiêu Journey</small></span>'+UI.icon('next')+'</a>');};
Views.jsettings={
  title:'Cài đặt Journey',back:'settings',
  render(main){
    const {E,I,btn}=JV,j=Journey.state();
    main.innerHTML='<section class="card"><h2>Chọn bạn đồng hành</h2><p class="muted">Linh vật sẽ đồng hành cùng bạn trên trang hôm nay. Mặc định Momo-chan.</p><div class="j-mascot-grid">'+Journey.mascots.map(([id,name,vi])=>'<button class="j-mascot-option '+(j.mascot===id?'selected':'')+'" data-mascot="'+id+'" aria-pressed="'+(j.mascot===id)+'"><img src="images/journey/mascots/'+id+'.webp" alt=""><b>'+E(name)+'</b><small>'+E(vi)+'</small></button>').join('')+'</div></section>'+
    '<section class="card"><h2>Nhắc học mỗi ngày</h2><label class="j-edit-row"><span>Bật nhắc học</span><input id="reminder-on" type="checkbox" '+(j.reminderEnabled?'checked':'')+'></label><label class="j-edit-row"><span>Giờ học (địa phương)</span><input id="reminder-time" type="time" value="'+E(j.reminderTime)+'"></label><p class="small muted">PWA chỉ nhắc chắc chắn khi đang mở app. Bản native có thể dùng thông báo cục bộ sau khi cấp quyền; cần kiểm thử trên iPhone thật. Có thể xuất lịch 180 ngày để nhập vào ứng dụng Lịch.</p><div class="j-actions"><button class="btn" id="save-reminder">Lưu nhắc học</button><button class="btn ghost" id="download-calendar">Xuất lịch .ics</button></div><p class="small" id="reminder-status" role="status"></p></section>'+
    '<section class="card"><h3>Hành trình của bạn</h3><label class="j-edit-row"><span>Ngày bắt đầu</span><input type="date" id="journey-start" value="'+E(j.started)+'"></label><small class="muted">Ngày bắt đầu để theo dõi, không tự thay đổi tiến độ hoặc bỏ qua bài.</small><p><b>Đã hoàn thành '+Journey.progress()+'/180 ngày</b></p></section>';
    main.querySelectorAll('[data-mascot]').forEach(b=>b.onclick=()=>{j.mascot=b.dataset.mascot;Store.save(true);this.render(main);UI.toast('Đã chọn '+Journey.mascot()[1]+'-chan');});
    main.querySelector('#journey-start').onchange=e=>{if(e.target.value){j.started=e.target.value;Store.save(true);}};
    function save(){j.reminderEnabled=main.querySelector('#reminder-on').checked;j.reminderTime=main.querySelector('#reminder-time').value||'20:30';Store.save(true);}
    main.querySelector('#save-reminder').onclick=async()=>{save();const status=await JourneyReminder.apply();const node=main.querySelector('#reminder-status');if(node)node.textContent=({native:'Đã gửi yêu cầu lên lịch thông báo native.',off:'Đã tắt nhắc học.',web:'Đã lưu. Trên web hãy mở app đúng giờ hoặc xuất lịch .ics.',denied:'Chưa có quyền thông báo. Hãy kiểm tra cài đặt thiết bị.',error:'Không lập lịch được; hãy kiểm tra thiết bị.'})[status];};
    main.querySelector('#download-calendar').onclick=()=>{save();JourneyReminder.calendar();};
  }
};

/* Lần đầu mở app (giữ tinh thần màn hình chào của Nihongo Pro): tên, bạn đồng hành, ngày bắt đầu, nhắc học.
   Không đụng tới SRS hay tiến độ; có thể mở lại từ Cài đặt. */
Views.welcome={
  title:'Chào mừng',
  render(main){
    const {E}=JV,st=Store.settings,j=Journey.state();
    const done=()=>{Store.s.onboarded=true;Store.save(true);App.refreshStats();};
    main.innerHTML='<section class="card welcome j-welcome">'+JV.mast()+
      '<h2>Chào mừng đến Nihongo Journey!</h2><p class="muted center"><span lang="ja">一歩ずつ、N2へ。</span><br>Từng bước vững chắc, đến N2 trong 180 ngày.</p>'+
      '<label class="field">Tên của bạn (để chào bằng tiếng Nhật)<input id="w-name" value="'+E(st.name||'')+'" placeholder="Ví dụ: Minh" maxlength="20"></label>'+
      '<h3>Chọn bạn đồng hành</h3><div class="j-mascot-grid">'+Journey.mascots.map(([id,name,vi])=>'<button class="j-mascot-option '+(j.mascot===id?'selected':'')+'" data-mascot="'+id+'" aria-pressed="'+(j.mascot===id)+'"><img src="images/journey/mascots/'+id+'.webp" alt=""><b>'+E(name)+'</b><small>'+E(vi)+'</small></button>').join('')+'</div>'+
      '<h3>Lịch học</h3><label class="j-edit-row"><span>Ngày bắt đầu</span><input type="date" id="w-start" value="'+E(j.started)+'"></label>'+
      '<label class="j-edit-row"><span>Nhắc học mỗi ngày</span><input id="w-rem" type="checkbox" '+(j.reminderEnabled?'checked':'')+'></label>'+
      '<label class="j-edit-row"><span>Giờ học</span><input id="w-time" type="time" value="'+E(j.reminderTime)+'"></label>'+
      '<p class="small muted">Mỗi ngày gồm từ mới, Kanji, ngữ pháp, đọc/nghe và kiểm tra ngắn. Tiến độ lưu trên thiết bị này; nhớ xuất sao lưu định kỳ trong Cài đặt.</p>'+
      '<button class="btn lg wide" id="w-go">Bắt đầu hành trình 🚀</button><p class="center"><a href="#/home" id="w-skip" class="small muted">Bỏ qua</a></p></section>';
    main.querySelectorAll('[data-mascot]').forEach(b=>b.onclick=()=>{j.mascot=b.dataset.mascot;main.querySelectorAll('[data-mascot]').forEach(x=>{const on=x===b;x.classList.toggle('selected',on);x.setAttribute('aria-pressed',on);});main.querySelector('.j-mascot').src=Journey.mascotImage();});
    main.querySelector('#w-skip').onclick=done;
    main.querySelector('#w-go').onclick=async()=>{
      st.name=main.querySelector('#w-name').value.trim();
      const s=main.querySelector('#w-start').value;if(/^\d{4}-\d{2}-\d{2}$/.test(s))j.started=s;
      j.reminderEnabled=main.querySelector('#w-rem').checked;j.reminderTime=main.querySelector('#w-time').value||'20:30';
      done();if(j.reminderEnabled)JourneyReminder.apply().catch(()=>{});
      UI.confetti();UI.toast((st.name?st.name+'さん、':'')+'がんばりましょう！');App.go('home');
    };
  }
};

/* Flashcard kiểu Nihongo Pro (giữ tính năng cơ bản): chiều thẻ, phiên ôn hôm nay, luyện tự do ngẫu nhiên. */
{
  const journeyCards=Views.cards.render;
  Views.cards.render=function(main,args){
    journeyCards.call(this,main,args);const st=Store.settings,{I}=JV;
    main.insertAdjacentHTML('beforeend','<section class="card j-classic"><h3>Luyện thẻ tự do</h3><p class="muted small">Kiểu thẻ áp dụng cho chế độ luyện tự do; thẻ chấm ở đây vẫn dùng chung lịch SRS.</p>'+
      '<div class="seg" role="radiogroup" aria-label="Kiểu thẻ">'+[['jp','Nhật → Việt'],['vi','Việt → Nhật'],['listen','🔊 Nghe → Nghĩa']].map(([v,l])=>'<button role="radio" aria-checked="'+(st.direction===v)+'" class="'+(st.direction===v?'on':'')+'" data-dir="'+v+'">'+l+'</button>').join('')+'</div>'+
      '<div class="j-actions"><a class="btn ghost" href="#/study/today">'+I('play')+' Phiên ôn kiểu cổ điển</a><a class="btn ghost" href="#/study/free:all">'+I('shuffle')+' Ngẫu nhiên</a></div></section>');
    main.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>{st.direction=b.dataset.dir;Store.save();this.render(main,args);});
  };
}
