'use strict';
const questionBy=new Map(QUESTIONS.map(v=>[v.id,v]));
const lessonBank=new Map(COURSE.map(l=>[l.id,QUESTIONS.filter(q=>q.lid===l.id)]));
const moduleBank=new Map(MODULES.map(m=>[m.id,inModule(m.id).flatMap(l=>lessonBank.get(l.id))]));
const quizLessonBtn=(l,text='Lesson quiz',cls='btn subtle')=>'<button class="'+cls+'" data-qlesson="'+l.id+'">'+ico('target',17)+esc(text)+'</button>';
const quizModuleBtn=g=>'<button class="link qmoduleLink" data-qmodule="'+g+'">'+ico('target',16)+'Quiz this module · '+moduleBank.get(g).length+' questions</button>';
const qCorrect=q=>S.results[q.id]?.ok===true,qMiss=q=>S.results[q.id]?.ok===false;
const qCourse=h=>shelfModules(h).filter(m=>moduleBank.get(m.id).length).flatMap(m=>moduleBank.get(m.id));
const qCount=a=>a.filter(qCorrect).length, qAnswered=a=>a.filter(q=>S.results[q.id]).length;
const qStat=a=>qCount(a)+' / '+a.length+' correct';
const qShuffle=a=>{a=a.slice();for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a};
const qButton=(attr,name,icon,cls='btn',disabled=false)=>'<button class="'+cls+'" '+attr+(disabled?' disabled':'')+'>'+ico(icon,16)+esc(name)+'</button>';
const qMeter=(a,b)=>'<div class="meter"><i style="width:'+(b?100*a/b:0)+'%"></i></div>';
const qScope=()=>qGroup?moduleBank.get(qGroup):qShelf===3?QUESTIONS:qCourse(qShelf);
const qRoundValid=()=>S.round?.ids?.length&&S.round.ids.every(n=>questionBy.has(n));

let qShelf,qGroup='',qMode='browse',qFind='';
function qHome(shelf,group=''){
 qShelf=shelf;qGroup=group;qMode='browse';qFind='';returnRoute=null;navigate('quiz')
}
function qStart(arr,name){
 if(!arr?.length)return;
 const ids=arr.map(q=>q.id);
 const order=ids.map(()=>qShuffle([0,1,2]));
 S.round={ids,name,order,index:0,answers:[],shelf:qShelf,group:qGroup};qMode='round';returnRoute=null;save();navigate('quiz')
}
function qStartLesson(id){
 const l=by(id);qShelf=shelfOf(l.g);qGroup=l.g;qFind='';qStart(lessonBank.get(l.id),l.title)
}
function qMix(bank){
 // Spread questions across lessons. Within each lesson, cover unseen material first.
 const bins=new Map();
 for(const q of qShuffle(bank)){
  if(!bins.has(q.lid))bins.set(q.lid,[]);
  bins.get(q.lid).push(q)
 }
 const rank=q=>!S.results[q.id]?0:qMiss(q)?1:2;
 let order=[];const lists=Array.from(bins.values());for(const a of lists)a.sort((a,b)=>rank(a)-rank(b));
 while(order.length<bank.length)for(const a of lists)if(a.length)order.push(a.shift());
 return order.sort((a,b)=>rank(a)-rank(b)).slice(0,10)
}
function quizPage(){
 if(qShelf===undefined)qShelf=S.shelf;
 if(qMode==='round'&&qRoundValid()){renderRound();return}
 const groups=(qShelf===3?MODULES:shelfModules(qShelf)).filter(m=>moduleBank.get(m.id).length);
 const title=qGroup?mod(qGroup).title:qShelf===3?'All courses':shelfNames[qShelf],bank=qScope(),n=bank.length,done=qCount(bank),wrong=bank.filter(qMiss).length;
 const r=qRoundValid()?S.round:null;
 const resume=r&&r.index<r.ids.length?'<button class="resumeQ" data-qresume="1">'+ico('play',18)+'<span><small>Resume · Question '+(r.index+1)+' of '+r.ids.length+'</small><b>'+esc(r.name)+'</b></span>'+ico('right')+'</button>':'';
 const tabs=[...shelfNames,'All courses'].map((s,i)=>'<button data-qcourse="'+i+'" aria-pressed="'+(i===qShelf&&!qGroup)+'">'+esc(s)+'</button>').join('');
 const ctrls=qButton('data-qstart="mix"','Mixed round · '+Math.min(10,n),'play','btn primary')+qButton('data-qstart="wrong"','Review missed · '+wrong,'undo','btn',!wrong)+qButton('data-qstart="apply"','Apply it','spark','btn');
 const back=qGroup?'<button class="link" data-qcourse="'+qShelf+'">'+ico('back',15)+'Modules</button>':'';
 const place=qGroup?'Find a lesson or concept':'Find a topic or lesson';
 area.innerHTML='<div class="wrap qwrap"><div class="qtop"><div><h1>Quizzes</h1><p>Try a situation, check what you remember, then revisit the source.</p></div>'+resume+'</div><div class="shelves qtabs">'+tabs+'</div>'+
 '<section class="qsummary"><div class="qscope"><small>'+esc(qGroup?shelfNames[qShelf]:'Practice')+'</small><h2>'+esc(title)+'</h2><div class="qbuttons">'+ctrls+'</div></div>'+
 '<div class="qstats"><div><b>'+done.toLocaleString()+' <span>/ '+n.toLocaleString()+'</span></b><span>correct</span></div>'+qMeter(done,n)+'<div><small>'+wrong+' to review</small><small>'+(n-qAnswered(bank)).toLocaleString()+' unseen</small></div></div></section>'+
 '<div class="qfilters">'+back+'<h2>'+(qGroup?'Lessons':'By module')+'</h2><label class="field">'+ico('search',16)+'<input type="search" aria-label="'+place+'" placeholder="'+place+'" id="qfind" value="'+esc(qFind)+'"></label></div><div id="qrows"></div><p class="qfoot">Each score uses the latest answer to each question. A new round replaces the current round and keeps your results. Questions are study aids based on the supplied lessons. Incorrect choices are for practice.</p></div>';
 const field=$('#qfind');
 function refresh(){
  let term=qFind.trim().toLowerCase(),prev='';
  $('#qrows').innerHTML=groups.filter(m=>!qGroup||qGroup===m.id).map(m=>{
   const qs=moduleBank.get(m.id),ls=inModule(m.id),all=!term||m.title.toLowerCase().includes(term);
   const filtered=ls.filter(l=>all||(l.title+' '+l.diagram+' '+l.chapters.map(c=>c[1]).join(' ')).toLowerCase().includes(term)||lessonBank.get(l.id).some(q=>q.q.toLowerCase().includes(term)));
   if(!filtered.length)return '';
   const h=shelfOf(m.id),label=qShelf===3&&!qGroup&&prev!==h?'<h3 class="qprogram">'+shelfNames[h]+'</h3>':'';prev=h;
   if(!qGroup&&!term)return label+'<div class="qrow"><button data-qmodule="'+m.id+'" class="qlead"><img loading="lazy" alt="" src="'+cover(m.id)+'"><span><b>'+esc(m.title)+'</b><small>'+ls.length+' lesson'+(ls.length===1?'':'s')+' · '+qStat(qs)+'</small></span></button>'+qMeter(qCount(qs),qs.length)+qButton('data-qfull="'+m.id+'"','Start · '+qs.length,'play','btn subtle')+'<button data-qmodule="'+m.id+'" aria-label="Choose lesson" class="qright">'+ico('right')+'</button></div>';
   return label+filtered.map(l=>{const items=lessonBank.get(l.id);return '<div class="qrow qlesson"><button class="qlead" data-qlesson="'+l.id+'">'+imageBox(l,false)+'<span><b>'+esc(l.title)+'</b><small>'+esc(ref(l))+' · '+qStat(items)+'</small></span></button>'+qMeter(qCount(items),items.length)+quizLessonBtn(l,'Start · '+items.length)+'<button class="qright" data-lesson="'+l.id+'" title="Open recording" aria-label="Open recording">'+ico('video',19)+'</button></div>'}).join('')
  }).join('')||'<p class="empty">No matching lessons.</p>'
 }
 field.oninput=()=>{qFind=field.value;refresh()};refresh()
}
function qSource(q){
 const l=by(q.lid);
 if(q.doc)return qButton('data-file="'+q.doc+'"','Read '+fileBy(q.doc).title,'files','link');
 return go(l.id,q.t,ico('play',15)+'Review at '+fmt(q.t),'link')
}
function qDifference(q,picked){
 const pair=q.pairs?.[picked];if(!pair||q.answer===picked)return '';
 return '<div class="diff"><h4>What your choice describes</h4><p><b>'+esc(pair[1])+'</b> · '+esc(pair[2])+'</p>'+go(q.lid,pair[0],ico('play',14)+'Compare at '+fmt(pair[0]),'link')+'</div>'
}
function qBack(){return '<button class="link" data-qback="1">'+ico('back',15)+'All quizzes</button>'}
function renderRound(){
 const r=S.round,i=r.index,n=r.ids.length,arr=r.ids.map(k=>questionBy.get(k)),right=arr.filter((q,j)=>r.answers[j]===q.answer).length;
 if(i>=n){
  const missed=arr.filter((q,j)=>r.answers[j]!==q.answer);
  area.innerHTML='<div class="wrap qround">'+qBack()+'<section class="qfinish"><span class="qkicker">Round complete</span><h1>'+right+' of '+n+' correct</h1><p>'+esc(r.name)+'</p>'+qMeter(right,n)+'<div class="qbuttons">'+(missed.length?qButton('data-qretry="missed"','Retry missed · '+missed.length,'undo','btn primary'):qButton('data-qstart="mix"','New mixed round','spark','btn primary'))+qButton('data-qretry="all"','Try again','turn')+qButton('data-qback="1"','Choose topic','layers')+'</div></section><div class="qrecap"><h2>Review answers</h2>'+arr.map((q,j)=>{const ok=q.answer===r.answers[j];return '<details '+(!ok&&j===arr.findIndex((k,b)=>k.answer!==r.answers[b])?'open':'')+'><summary class="'+(ok?'ok':'miss')+'">'+ico(ok?'done':'x',17)+'<b>'+esc(q.clue||q.q)+'</b>'+ico('down',16)+'</summary><p><b>'+esc(q.choices[q.answer])+'</b></p>'+(q.kind==='Recall'?'':'<p>'+esc(q.why)+'</p>')+qDifference(q,r.answers[j])+'<p class="qref">'+esc(by(q.lid).title)+'</p>'+qSource(q)+'</details>'}).join('')+'</div></div>';
  return
 }
 const q=arr[i],v=by(q.lid),picked=r.answers[i],answered=Number.isInteger(picked),ok=picked===q.answer;
 const at=esc(ref(v)),doc=q.doc?fileBy(q.doc):null;
 const hidden=S.recallFirst&&!answered&&!r.revealed?.[i];
 const practice='<label class="recallToggle" title="Try the question before seeing any choices"><input type="checkbox" data-recall="1" '+(S.recallFirst?'checked':'')+'> Recall first</label>';
 const reply=(r.notes||{})[i]||'';
 const think=hidden?'<div class="recallBox"><label for="response">Explain it in your own words</label><textarea id="response" maxlength="800" rows="3" placeholder="Write a thought, or answer out loud…">'+esc(reply)+'</textarea><p>Your note is private. Choose an option to score the question.</p><button class="btn primary" data-unhide="1">Show choices '+ico('right',14)+'</button></div>':reply?'<details class="myAnswer" '+(answered?'open':'')+'><summary>Your explanation</summary><p>'+esc(reply)+'</p></details>':'';
 const choices=r.order[i].map((j,k)=>{
  const hit=answered&&j===q.answer,miss=answered&&!ok&&j===picked;
  return '<button class="qchoice '+(hit?'hit':miss?'miss':'')+'" data-qpick="'+j+'" '+(answered?'disabled':'')+'><span>'+(hit?ico('check',19):miss?ico('x',19):'ABC'[k])+'</span><b>'+esc(q.choices[j])+'</b>'+(hit||miss?'<small>'+(hit?'Correct':'Your answer')+'</small>':'')+'</button>'
 }).join('');
 const transcript=!answered||doc?'':'<details class="qextract"><summary>Read the transcript here</summary><p>'+esc(v.captions.filter(c=>c[1]>q.t&&c[0]<q.t+22).map(c=>c[2]).join(' '))+'</p><small>'+esc(v.source||'Automatic transcript')+' · Approximate timing</small></details>';
 const more=answered?'<section class="qfeedback '+(ok?'good':'again')+'" aria-live="polite"><h3>'+ico(ok?'done':'undo',18)+(ok?'Correct':'Review this idea')+'</h3>'+(q.kind==='Apply'||q.kind==='Handout'?'<p>'+esc(q.why)+'</p>':'<p><b>'+esc(q.label)+'</b> · '+esc(q.kind==='Identify'?q.clue:q.why)+'</p>') +qDifference(q,picked)+'<div class="qreplay">'+qSource(q)+'<span>'+esc(doc?doc.title:v.title)+'</span></div>'+transcript+'</section>':'';
 area.innerHTML='<div class="wrap qround"><div class="qline">'+qBack()+'<div class="qtools">'+practice+'<span>'+right+' correct</span></div></div><div class="qname">'+esc(r.name)+'</div><div class="qline"><b>Question '+(i+1)+' of '+n+'</b><span>'+esc(q.kind)+'</span></div>'+qMeter(i+(answered?1:0),n)+
 '<article class="qcard"><div class="qkicker">'+(doc?'Copywriting toolkit':at)+'</div><h1>'+esc(q.q)+'</h1>'+(q.clue?'<p class="qclue">'+esc(q.clue)+'</p>':'') +think+(hidden?'':'<div class="qchoices">'+choices+'</div>')+more+'</article>'+
  '<div class="qbottom" '+(hidden?'hidden':'')+'><span>'+(answered?'Answer saved':'Choose one answer')+'</span>'+(answered?qButton('data-qnext="1"',i+1===n?'See results':'Next question','next','btn primary'):'<span class="qhint">A &nbsp; B &nbsp; C</span>')+'</div></div>';
}
document.addEventListener('change',e=>{
 if(!e.target.matches('[data-recall]')||page!=='quiz')return;
 S.recallFirst=e.target.checked;
 if(S.round.revealed)delete S.round.revealed[S.round.index];
 save();renderRound()
});
document.addEventListener('input',e=>{
 if(e.target.id!=='response'||page!=='quiz')return;
 const r=S.round;r.notes??={};r.notes[r.index]=e.target.value;
 S.recallNotes??={};S.recallNotes[r.ids[r.index]]=e.target.value;later()
});
function quizEvent(d){
 if(d.qcourse!==undefined){qHome(+d.qcourse);return true}
 if(d.page==='quiz'){qHome(page==='lessons'?shelfOf(L.g):page==='map'?shelfOf(mapModule):S.shelf);return true}
 if(d.qmodule){qHome(shelfOf(d.qmodule),d.qmodule);return true}
 if(d.qlesson){qStartLesson(d.qlesson);return true}
 if(d.qfull){qGroup=d.qfull;qShelf=shelfOf(qGroup);qStart(moduleBank.get(qGroup),mod(qGroup).title);return true}
 if(page!=='quiz')return false;
 const r=S.round;
 if(d.qresume){qMode='round';qShelf=r.shelf;qGroup=r.group;navigate('quiz');return true}
 if(d.qback){qHome(qShelf,qGroup);return true}
 if(d.qstart){
  const mode=d.qstart,bank=qScope();
  const list=mode==='wrong'?qShuffle(bank.filter(qMiss)):qMix(mode==='apply'?bank.filter(q=>q.kind==='Apply'):bank);
  qStart(list,(mode==='apply'?'Apply it':mode==='wrong'?'Review missed':'Mixed round')+' · '+(qGroup?mod(qGroup).title:shelfNames[qShelf]||'All courses'));return true
 }
 if(!r||qMode!=='round')return false;
 if(d.qretry){
  const rows=r.ids.map(n=>questionBy.get(n)).filter((q,j)=>d.qretry==='all'||r.answers[j]!==q.answer);
  qStart(rows,r.name);return true
 }
 if(d.unhide){r.revealed??={};r.revealed[r.index]=true;save();renderRound();$('.qchoice')?.focus({preventScroll:true});return true}
 if(d.qpick!==undefined){
  const j=r.index,q=questionBy.get(r.ids[j]);if(!q||Number.isInteger(r.answers[j]))return true;
  const answer=+d.qpick;r.answers[j]=answer;S.results[q.id]={ok:answer===q.answer,tries:(S.results[q.id]?.tries||0)+1};
  save();renderRound();const button=$('[data-qnext]');button.focus({preventScroll:true});
  button.scrollIntoView({block:'nearest'});return true
 }
 if(d.qnext&&Number.isInteger(r.answers[r.index])){r.index++;save();area.scrollTop=0;renderRound();area.focus({preventScroll:true});return true}
 return false
}
function quizReport(){
 let t='\n# Quiz results\n\n';
 for(const m of MODULES){
  const a=moduleBank.get(m.id);if(!a.length||!qAnswered(a))continue;
  t+='## '+shelfNames[shelfOf(m.id)]+' · '+m.title+'\n\n'+qStat(a)+' · '+qAnswered(a)+' attempted\n\n';
  for(const q of a)if(S.recallNotes?.[q.id]?.trim())t+='\n### '+by(q.lid).title+' · '+q.label+'\n\n'+(q.clue||q.q)+'\n\n'+S.recallNotes[q.id]+'\n\n';
  for(const q of a.filter(qMiss))t+='- '+(q.doc?fileBy(q.doc).title:by(q.lid).title+' · '+fmt(q.t))+' · '+q.label+' — '+q.why+'\n'
 }
 return t
}
document.addEventListener('keydown',e=>{
 if(page!=='quiz'||qMode!=='round'||pop.open||e.metaKey||e.ctrlKey||e.altKey||e.repeat||e.target.closest('textarea,input,select'))return;
 const k='abc'.indexOf(e.key.toLowerCase());if(k>=0){e.preventDefault();$$('.qchoice')[k]?.click()}
});
