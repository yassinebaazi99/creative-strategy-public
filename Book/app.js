'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const ico=(name,z=18,extra='')=>'<svg class="ico '+extra+'" aria-hidden="true" width="'+z+'" height="'+z+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[name]||ICONS.circle)+'</svg>';
const pad=n=>('0'+n).slice(-2);
function fmt(t){t=Math.max(0,Math.floor(t||0));return (t>=3600?Math.floor(t/3600)+':':'')+pad(Math.floor(t/60)%60)+':'+pad(t%60)}
const by=n=>COURSE.find(l=>+l.id===+n);
const pic=lessonVisual;
const area=$('#area'),side=$('#side'),pop=$('#popup');
const key='ecom.creativestrategy.study.1';
let stored=window.savedProgress||{};
try{if(!window.savedProgress)stored=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
const S=Object.assign({id:1101,shelf:1,results:{},read:{},rate:1,volume:1,cc:false,done:{},pos:{},memo:{},drafts:[{}],draft:0,checks:{},marks:[],collapsed:{}},stored);
let page='lessons',L=by(S.id)||COURSE[0],tab='overview',vid=null,active=-1,ci=-1,stage=-1,saveTimer,timeout,fadeTimer,notifyTimer,filterText='',stickyFollow=true,closing=false,returnRoute=null,planPhase=0,mapPick=0,review=0,bookTab='plan',lastSave=0;
const outline=moduleOutline;
const go=(n,t,copy,cl='link')=>'<button class="'+cl+'" data-open="'+(+n)+'" data-t="'+t+'">'+copy+'</button>';
const iconbtn=(cmd,img,label,extra='',size=18)=>'<button class="icon '+extra+'" data-act="'+cmd+'" title="'+esc(label)+'" aria-label="'+esc(label)+'">'+ico(img,size)+'</button>';
const stamp=(l,t)=>go(l.id,t,ico('play',12)+'<time>'+fmt(t)+'</time>','stamp');
const header=$('#top nav');
function notify(txt){$('#notify').textContent=txt;$('#notify').classList.add('on');clearTimeout(notifyTimer);notifyTimer=setTimeout(()=>$('#notify').classList.remove('on'),2400)}
function save(){
 clearTimeout(saveTimer);lastSave=Date.now();
 if(window.webkit?.messageHandlers?.saveCourse){window.webkit.messageHandlers.saveCourse.postMessage(JSON.stringify(S));return}
 try{localStorage.setItem(key,JSON.stringify(S))}catch{notify('Cannot save in this browser. Export your workbook before closing.')}
}
function later(){clearTimeout(saveTimer);if(window.webkit?.messageHandlers?.saveCourse){save();return}saveTimer=setTimeout(save,240)}
function sheet(){return matchMedia('(max-width:1060px)').matches}
function menu(){
 header.innerHTML=[['library','layers','Library'],['plan','network','Plan'],['lessons','book','Lessons'],['map','flow','Course map'],['quiz','target','Quizzes'],['book','work','Workbook']].map(([v,g,name])=>'<button data-page="'+v+'" '+(v===page?'aria-current="page"':'')+'>'+ico(g,18)+name+'</button>').join('');
 $('#outline').innerHTML=ico('side',19);$('.global').innerHTML=ico('search',17)+'<span>Search lessons</span><kbd>⌘ K</kbd>';
 document.body.classList.toggle('elsewhere',page!=='lessons');
}
function imageBox(l,showTime=true){
 const pct=Math.min(100,100*(S.pos[l.id]||0)/l.time);
 return '<span class="thumb"><img src="'+pic(l,l.thumb,'thumb')+'" alt="">'+(showTime?'<span class="num">'+fmt(l.time)+'</span>':'')+(pct>1&&showTime?'<i style="width:'+pct+'%"></i>':'')+'</span>'
}
function tileTitle(l){return l.title.replace('Winning ad breakdown ','Ep. ').replace('How I made a winning ad from scratch','A winning ad from scratch').replace('How to set up the Creative Strategy workspace','Workspace setup').replace('Creative Strategy workspace overview','Workspace overview')}

function completed(){return '<button class="btn '+(S.done[L.id]?'checked':'')+'" data-act="complete" aria-pressed="'+!!S.done[L.id]+'">'+ico(S.done[L.id]?'done':'circle',17)+(S.done[L.id]?'Completed':'Mark complete')+'</button>'}
function dispose(){
 closeReader();
 if(vid){if(!vid.ended&&vid.currentTime>0)S.pos[L.id]=vid.currentTime;vid.pause();let old=vid;vid=null;old.removeAttribute('src');old.load()}
 save();clearTimeout(fadeTimer);clearTimeout(timeout);document.body.classList.remove('cinema','showSide');
}
function navigate(where,which,t,autoplay=false,keep=false){
 const oldtab=tab;dispose();if(pop.open)pop.close();page=where;
 if(page==='lessons'){
  L=by(which||S.id)||COURSE[0];S.id=+L.id;if(returnRoute?.page!=="quiz")S.shelf=shelfOf(L.g);S.collapsed[group(L)]=false;if(L.g!=='06')S.lastNew=true;save();tab=keep&&!L.silent?oldtab:'overview';active=-1;ci=-1;stage=-1;filterText='';stickyFollow=true;review=0;
 }
 menu();area.scrollTop=0;
 if(page==='lessons'){outline(true);lesson(t,autoplay)}
 if(page==='library')courseLibrary();
 if(page==='plan')renderPlan();
 if(page==='quiz')quizPage();
 if(page==='map')renderMap();
 if(page==='book')workbook();
}
function skeleton(){
 return '<div class="wrap"><div class="pagehead"><div class="titleblock"><div class="crumb"><button class="index" data-map="'+L.g+'">'+esc(mod(L.g).title)+'</button><i></i>'+(L.silent?'Reel ':'Lesson ')+L.num+'<i></i>'+(L.audio?'Audio · ':'')+fmt(L.time)+'</div><h1>'+esc(L.title)+'</h1></div><div class="actions">'+completed()+'</div></div><div class="lessonGrid"><div class="study"><div id="player"></div><button class="mobileList" data-act="mobileChapters">'+ico("bullets",16)+'<span></span>'+ico("down",16)+'</button><div class="tabs"></div><div id="notes"></div><div class="nextLesson"></div></div><aside class="railpane"><section class="chapters"><div class="chapterHead"><h2>'+(L.silent?'Scenes':'Chapters')+'</h2><small>'+L.chapters.length+' sections</small></div><div class="chapterList">'+L.chapters.map(([t,name],i)=>go(L.id,t,'<span class="dot"></span><span><b>'+esc(name)+'</b><time>'+fmt(t)+'</time></span>','chapterBtn')).join('')+'</div></section><div class="rel"><h3>Connected lessons</h3>'+L.links.filter(([n])=>by(n)).map(([n,t,text])=>go(n,t,imageBox(by(n),false)+'<span><small>'+esc(by(n).g===L.g?(L.silent?'Reel ':'Lesson ')+by(n).num:ref(by(n)))+' &nbsp;·&nbsp; '+fmt(t)+'</small><b>'+esc(text)+'</b></span>','related')).join('')+'</div></aside></div></div>';
}
function lesson(t,autoplay){
 area.innerHTML=skeleton();if(returnRoute){$('.titleblock').insertAdjacentHTML('afterbegin','<button class="link goback" data-act="return">'+ico('back',14)+'Back to '+returnRoute.name+'</button>')}
 const list=inModule(L.g),ix=list.indexOf(L),prev=list[ix-1],next=list[ix+1];
 $('.nextLesson').innerHTML=(prev?'<button class="link" data-lesson="'+prev.id+'">'+ico('left',16)+'Previous lesson</button>':'<span></span>')+(next?'<button class="btn primary" data-lesson="'+next.id+'">Next lesson'+ico('next',16)+'</button>':'<button class="btn primary" data-page="library">All modules'+ico('next',16)+'</button>');
 if(L.audio)$('#player').classList.add('audio');
 const start=t??(S.pos[L.id]>3&&S.pos[L.id]<L.time-3?S.pos[L.id]:(L.offset||0));
 player(start,autoplay);renderTabs();sync(start,true);
}
function player(start,autoplay){
 const p=$('#player');
 const ctrl=(act,s,label,cl='')=>'<button data-act="'+act+'" aria-label="'+label+'" title="'+label+'" class="'+cl+'">'+ico(s,20)+'</button>';
 const controls='<div class="controls"><button id="pp" data-act="play" aria-label="Play" title="Play (Space)">'+ico('play',21)+'</button>'+ctrl('rewind','jump','Back 10 seconds (J)','skip')+ctrl('forward','forward','Forward 10 seconds (L)','skip')+'<div class="time"><time id="elapsed">'+fmt(start)+'</time><span>/</span><span>'+fmt(L.time)+'</span></div><div class="spacer"></div>'+ctrl('mute','volume','Mute (M)')+'<input id="vol" aria-label="Volume" type="range" min="0" max="1" step=".05" value="'+S.volume+'"><button data-act="speed" id="rate" title="Playback speed">'+S.rate+'×</button>'+ctrl('captions','cc','Captions (C)',S.cc?'lit':'')+ctrl('cinema','focus','Theater view (T)','theater')+ctrl('fullscreen','expand','Fullscreen (F)')+'</div>';
 p.innerHTML='<video playsinline preload="metadata" aria-label="'+esc(L.title)+'" poster="'+pic(L,L.poster,'poster')+'"></video><img class="poster" src="'+pic(L,L.poster,'poster')+'" alt=""><div class="shade"></div><button tabindex="-1" class="stage" data-act="play" title="Play or pause"><span class="bigplay">'+ico('play',30)+'</span></button><div id="livecap" hidden></div><div class="transport"><div class="seek"><div class="rail"><i></i>'+L.chapters.slice(1).map(([s])=>'<em style="left:'+(100*s/L.time)+'%"></em>').join('')+'</div><input type="range" min="0" max="'+L.time+'" step="0.05" value="'+start+'" aria-label="Seek in video"><time class="hoverclock" hidden></time></div>'+controls+'</div><div id="speeds" hidden></div><div id="fail" hidden><h3>Local file unavailable</h3><p>Locate “'+esc(L.file)+'” on this Mac to play it. Your notes and transcript are still available.</p><button class="btn primary" data-act="locate">Locate video</button><input id="picker" type="file" accept="video/mp4" hidden></div>';
 if(L.silent)for(const el of $$('[data-act=captions],[data-act=mute],#vol',p))el.hidden=true;
 const v=vid=$('video',p);v.volume=S.volume;v.playbackRate=S.rate;v.defaultPlaybackRate=S.rate;
 const on=(ev,fn)=>v.addEventListener(ev,e=>{if(v===vid)fn(e)});
 on('loadedmetadata',()=>{v.playbackRate=S.rate;if(v._start!==undefined){v.currentTime=v._start;delete v._start}sync(v.currentTime,true)});
 on('timeupdate',()=>{if(v._start!==undefined)return;sync(v.currentTime);if(!v.paused&&!v.ended&&Date.now()-lastSave>3000){S.pos[L.id]=v.currentTime;save()}});
 on('seeked',()=>{sync(v.currentTime,true);if(!v.ended)S.pos[L.id]=v.currentTime;later()});
 on('play',()=>{p.classList.add('playing','started');$('.poster').hidden=!L.audio;$('#pp').innerHTML=ico('pause',21);$('#pp').title='Pause (Space)';$('#pp').setAttribute('aria-label','Pause');wake()});
 on('pause',()=>{p.classList.remove('playing','quiet');wake();$('#pp').innerHTML=ico('play',21);$('#pp').title='Play (Space)';$('#pp').setAttribute('aria-label','Play');if(v.currentTime)S.pos[L.id]=v.currentTime;save()});
 on('ended',()=>{S.pos[L.id]=0;S.done[L.id]=true;save();outline();$('.actions').innerHTML=completed();notify('Lesson complete')});
 on('error',()=>{$('#fail').hidden=false;$('.poster').hidden=!L.audio});
 on('volumechange',()=>{S.volume=v.muted?0:v.volume;$('#vol').value=S.volume;$('[data-act=mute]').innerHTML=ico(!S.volume?'muted':S.volume<.5?'speaker':'volume',20);later()});
 if(S.volume===0)$('[data-act=mute]').innerHTML=ico('muted',20);
 attachRecording(p,v,start,autoplay);
 p.addEventListener('mousemove',wake);p.addEventListener('focusin',wake);
 p.addEventListener('mouseleave',()=>{if((!v.paused||p.classList.contains('started'))&&$('#speeds').hidden)p.classList.add('quiet')});
 $('.seek input').oninput=e=>{v.currentTime=+e.target.value;$('.poster').hidden=!L.audio;sync(v.currentTime,true);wake()};
 $('.seek').onmousemove=e=>{const el=$('.seek'),time=$('.hoverclock'),r=el.getBoundingClientRect(),f=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),t=f*L.time;
 time.hidden=false;time.textContent=fmt(t)+'  '+(L.chapters[chapterIndex(t)]?.[1]||'');const margin=time.offsetWidth/2;time.style.left=Math.max(margin,Math.min(f*r.width,r.width-margin))+'px'};
 $('.seek').onmouseleave=()=>$('.hoverclock').hidden=true;
 $('#vol').oninput=e=>{v.muted=false;v.volume=+e.target.value};
}
function wake(){if(!vid||reading)return;const p=$('#player');p.classList.remove('quiet');clearTimeout(fadeTimer);fadeTimer=setTimeout(()=>{if(vid&&(!vid.paused||p.classList.contains('started'))&&$('#speeds').hidden&&!$('.transport:hover'))p.classList.add('quiet')},2600)}
function play(){if(reading){runReader();return}if(!vid)return;const v=vid;v.play().catch(e=>{if(v===vid&&e.name!=='AbortError')notify(e.name==='NotAllowedError'?'Press play to continue.':'Open the original video to continue.')})}
function seek(t,playing=true,scroll=true){
 if(reading){locateTime(t,scroll);return}
 if(!vid)return;const target=Math.max(0,Math.min(t,L.time-.01));if(!vid.readyState)vid._start=target;else vid.currentTime=target;
 $('.poster').hidden=!L.audio;sync(target,true);if(playing)play();wake();if(scroll&&($('#player').getBoundingClientRect().top<$('#top').offsetHeight||$('#player').getBoundingClientRect().bottom>innerHeight))area.scrollTop=0
}
const chapterIndex=t=>L.chapters.findLastIndex(c=>c[0]<=t+.04);
function cueAt(t){let a=0,b=L.captions.length-1;while(a<=b){const m=(a+b)>>1;if(L.captions[m][0]<=t)a=m+1;else b=m-1}return b}
function sync(t,force=false){
 if(reading)drawReader(t,force);
 if(!vid)return;
 $('#elapsed').textContent=fmt(t);$('.rail i').style.width=Math.min(100,t/L.time*100)+'%';$('.seek input').value=t;
 let i=chapterIndex(t);
 if(i!==active||force){
  active=i;$('.mobileList span').textContent=i<0?'Chapters':(i+1)+' / '+L.chapters.length+'   ·   '+L.chapters[i][1];$$('.chapterBtn').forEach((b,j)=>{b.classList.toggle('on',j===i);b.classList.toggle('past',j<i);if(i===j)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
  const el=$('.chapterBtn.on'),list=$('.chapterList');if(el&&list){const a=el.getBoundingClientRect(),b=list.getBoundingClientRect();if(a.top<b.top||a.bottom>b.bottom+3)list.scrollTop+=a.top-b.top-35}
 }
 if(tab==='overview'){
  const sp=L.points.map((p,j)=>[p[0],j]).sort((a,b)=>a[0]-b[0]).filter(([s])=>s<=t).at(-1)?.[1]??-1;
  if(sp!==stage||force){stage=sp;const current=$('.diagramNote');if(current){const pick=L.points[Math.max(0,stage)];current.hidden=false;current.innerHTML='<b>'+esc(pick[1])+'</b><p>'+esc(pick[2])+'</p>'}$$('.concept').forEach((el,j)=>el.classList.toggle('current',j===stage))}
 }
 const k=cueAt(t);
 if(k!==ci||force){ci=k;const row=L.captions[k];
  if(row&&S.cc)$('#livecap').innerHTML='<span>'+esc(row[2])+'</span>';
  if(tab==='transcript'){const old=$('.cue.active');if(old)old.classList.remove('active');const next=$('.cue[data-idx="'+k+'"]');if(next){next.classList.add('active');if(stickyFollow&&!filterText){const box=$('.cueBox');box.scrollTop+=next.getBoundingClientRect().top-box.getBoundingClientRect().top-64}}}
 }
 $('#livecap').hidden=!S.cc||!L.captions[k]||t>L.captions[k][1]+.13;
}
function renderTabs(){
 const tabs=L.silent?[['overview','film','Scene guide']]:[['overview','notes','Lesson notes'],['transcript','text','Transcript'],['practice','pen','Practice']];
 $('.tabs').innerHTML=tabs.map(([id,img,name])=>'<button class="'+(tab===id?'active':'')+'" data-tab="'+id+'" aria-pressed="'+(tab===id)+'">'+ico(img,17)+name+'</button>').join('')+(L.silent?'':quizLessonBtn(L,'Quiz','miniQuiz'))+iconbtn('bookmark','mark','Save a timestamp and note (B)');
 $('#notes').innerHTML=tab==='overview'?overview():tab==='transcript'?transcript():practice();
 if(tab==='transcript'){filterText='';cueList();$('#filter').oninput=e=>{filterText=e.target.value;cueList()}}
 if(tab==='practice')bindWriting();if(L.audio){for(const el of $$('#notes [data-act=gallery],#notes .still'))el.remove();$('#notes .guide')?.classList.add('audioGuide')}
 sync(vid._start??vid.currentTime,true);
}
function diagram(l,expanded=false){
 const n=l.points.length;
 let ar='<svg class="connector" viewBox="0 0 40 12" preserveAspectRatio="none"><path d="M1 6 Q20 4 37 6 M31 1L38 6 31 11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const flow=l.points.map(([t,label,body,img],i)=>'<div class="diagramCell" style="--i:'+i+'">'+(i?ar:'')+go(l.id,t,'<span class="glyph c'+i+'">'+ico(img,24)+'</span><b>'+esc(label)+'</b><time>'+fmt(t)+'</time>','concept')+'</div>').join('');
 return '<div class="board '+(l.g!=='06'&&!expanded?'compact ':'')+l.shape+(expanded?' expanded':'')+'" style="--n:'+n+'"><div class="flowrow">'+flow+'</div>'+(l.shape==='loop'?'<svg class="loopback" viewBox="0 0 500 30" preserveAspectRatio="none"><path d="'+(l.id==='04'?'M495 1 Q495 23 475 23H355Q333 23 333 2M326 9L333 2L340 9':'M495 1 Q495 23 474 23H26Q5 23 5 2M0 9L5 2L10 9')+'" stroke="currentColor" fill="none" stroke-width="1.5" stroke-linecap="round"/></svg>':'')+(!expanded&&l.g!=='06'?'<div class="diagramNote" hidden></div>':'')+'<div class="pointList">'+l.points.map(([t,label,body,img],i)=>'<div><i class="c'+i+'"></i>'+go(l.id,t,esc(label),'pointName')+'<p>'+esc(body)+'</p></div>').join('')+'</div></div>';
}
function overview(){
 const l=L;if(l.silent)return reelNotes(l)+xpInPlan(l);
 return '<p class="intro">'+esc(l.summary)+'</p><div class="divTitle"><h2>'+esc(l.diagram)+'</h2>'+iconbtn('diagram','expand','Enlarge the diagram')+'</div>'+diagram(l)+examplePanel(l)+linkedFiles(l)+xpInPlan(l)+
 (l.id==='16'?'<div class="notice">'+ico('info',18)+'<span>The workspace ZIP mentioned in this recording was not included in the Creative Strategy folder. The setup steps below document what the instructor demonstrates.</span></div>':'')+
 '<div class="divTitle"><h2>'+esc(l.guide)+'</h2><button class="link" data-act="gallery">'+ico('layers',15)+'Chapter cards</button></div><div class="guide">'+l.chapters.map(([t,title,copy,s],i)=>'<article><div class="chapterCopy">'+stamp(l,t)+'<h3>'+esc(title)+'</h3><p>'+esc(copy)+'</p><button class="link excerpt" data-excerpt="'+i+'">'+ico('text',14)+'Read at '+fmt(t)+'</button></div><button class="still" data-frame="'+i+'" aria-label="Enlarge chapter card at '+fmt(s)+'"><img loading="lazy" alt="'+esc(title)+' at '+fmt(s)+'" src="'+pic(l,s)+'"><span>'+ico('zoom',15)+'<time>'+fmt(s)+'</time></span></button></article>').join('')+
 '</div>'+pathPanel(l.g,l)+'<div class="practiceJump">'+ico('work',23)+'<div><h3>'+esc(l.action)+'</h3><small>'+l.work.length+(l.work.length===1?' step':' steps')+' from this lesson</small></div><button class="btn primary" data-tab="practice">Practice '+ico('right',16)+'</button></div>'+
 '<details class="sourceInfo"><summary>About this lesson</summary><p>Source file · '+esc(l.file)+'</p><p>Notes, diagrams and practice steps summarize the instructor’s explanations, demonstrations and accompanying files. The timestamps return to the recording. Ad claims and results reflect what the presenter shows and have not been independently verified.</p></details>'
}
function transcript(){
 return '<div class="searchLine"><label class="field">'+ico('search',17)+'<input placeholder="Search this transcript" type="search" id="filter" aria-label="Search this transcript"></label><button class="btn '+(stickyFollow?'subtle':'')+'" data-act="follow">'+ico('track',16)+'Follow recording</button>'+iconbtn('download','export','Export this transcript')+'</div><div class="captionText"><span id="matches"></span><small>'+esc(L.source||'Automatic transcript')+' · Approximate times</small></div><div class="cueBox" tabindex="0"></div>';
}
const fmtHighlight=(text,q)=>{let s=String(text),a=s.toLowerCase().indexOf(q.toLowerCase());return !q||a<0?esc(s):esc(s.slice(0,a))+'<mark>'+esc(s.slice(a,a+q.length))+'</mark>'+esc(s.slice(a+q.length))};
function cueList(){
 const q=filterText.trim().toLowerCase(),items=[];
 L.captions.forEach(([t,end,txt],k)=>{if(q&&!txt.toLowerCase().includes(q))return;
  items.push('<button class="cue '+(k===ci?'active':'')+'" data-idx="'+k+'" data-open="'+(+L.id)+'" data-t="'+t+'"><time>'+fmt(t)+'</time><span>'+fmtHighlight(txt,q)+'</span></button>')
 });
 $('#matches').textContent=q?items.length+' matches':'';
 $('.cueBox').innerHTML=items.join('')||'<p class="empty">No matching transcript lines.</p>';
 $('.cueBox').scrollTop=0;
}
const countDone=l=>l.work.reduce((a,b,i)=>a+!!S.checks[l.id+'.'+i],0);
function checkline(l,j){
 const [t,txt]=l.work[j],id=l.id+'.'+j;
 return '<div class="task"><label><input type="checkbox" data-check="'+id+'" '+(S.checks[id]?'checked':'')+'><span class="box">'+ico('check',15)+'</span><span>'+esc(txt)+'</span></label>'+go(l.id,t,(page==='book'?'L'+l.num+' &nbsp;':'')+ico('play',12)+fmt(t),'stamp')+'</div>'
}
function tasks(l){return '<div class="taskset">'+l.work.map((w,i)=>checkline(l,i)).join('')+'</div>'}
function memo(l){return '<label class="noteEntry"><b>My lesson notes</b><textarea rows="5" data-note="'+l.id+'" placeholder="Write your answers and observations here…">'+esc(S.memo[l.id])+'</textarea><small>Saved on this device</small></label>'}
function practice(){
 return '<div class="titleRow"><h2>'+esc(L.action)+'</h2><small id="howmany">'+countDone(L)+' of '+L.work.length+'</small></div><p class="hint">These practice steps are adapted from this lesson and its course materials. Select a timestamp to see the instructor’s example.</p>'+tasks(L)+memo(L)+'<div class="divTitle"><h2>Recall the diagram</h2><small>Based on “'+esc(L.diagram)+'”</small></div><div id="quiz">'+flash()+'</div><div class="endlinks"><button class="link" data-page="book">Open workbook '+ico('up',15)+'</button></div>'
}
function flash(){
 const pts=L.points,[t,name,txt,k]=pts[review];
 return '<div class="flash"><div class="titleRow"><span class="glyph c'+review+'">'+ico(k,23)+'</span><small>'+(review+1)+' of '+pts.length+'</small></div><h3>'+esc(name)+'</h3><div id="reveal" hidden><p>'+esc(txt)+'</p>'+stamp(L,t)+'</div><div class="titleRow"><button class="btn subtle" data-act="reveal">Reveal explanation</button><button class="link" data-act="nextCard">'+(review===pts.length-1?'Start over':'Next card')+ico('next',15)+'</button></div></div>'
}
function bindWriting(){
 $$('[data-note]').forEach(el=>el.oninput=()=>{S.memo[el.dataset.note]=el.value;later()});
 $$('[data-check]').forEach(el=>el.onchange=()=>{S.checks[el.dataset.check]=el.checked;save();if($('#howmany'))$('#howmany').textContent=countDone(L)+' of '+L.work.length;
 if(page==='book')refreshCounts()});
}
function modal(html,cl='',pause=false){
 if(pop.open)pop.close();if(pause&&vid){vid.pause();pauseReader()}
 pop.className=cl;pop.innerHTML=html;pop.showModal();
}
const popupTitle=title=>'<div class="popTitle"><h2>'+esc(title)+'</h2>'+iconbtn('close','x','Close')+'</div>';
function gallery(){
 modal(popupTitle('Chapter cards')+'<div class="gallery">'+L.chapters.map(([t,title,_,s],i)=>'<button data-frame="'+i+'"><img src="'+pic(L,s)+'"><div><time>'+fmt(s)+'</time>'+esc(title)+'</div></button>').join('')+'</div>','large',true);
}
let currentFrame=0;
function frame(i){
 currentFrame=(i+L.chapters.length)%L.chapters.length;
 const c=L.chapters[currentFrame],s=c[3];
 modal('<div class="viewerTop">'+iconbtn('gallery','layers','All cards')+'<b>'+esc(c[1])+'</b><span class="spacer"></span>'+iconbtn('close','x','Close')+'</div><button class="zoomable" data-act="zoom" aria-label="Zoom in or out"><img alt="'+esc(c[1])+'" src="'+pic(L,s)+'"></button><div class="viewerEnd">'+iconbtn('prevFrame','left','Previous frame')+'<span>'+(currentFrame+1)+' / '+L.chapters.length+'</span>'+iconbtn('nextFrame','right','Next frame')+'<span class="spacer"></span>'+go(L.id,s,ico('play',15)+'Play from '+fmt(s),'btn primary')+'</div>','viewer',true)
}
function bookmark(which){
 const old=S.marks.find(m=>String(m.key)===String(which));
 const m=old||{key:Date.now(),lesson:L.id,t:Math.floor(readerTime()),txt:''};
 const l=by(m.lesson),title=l.chapters.filter(c=>c[0]<=m.t).at(-1)?.[1]||l.title;
 modal(popupTitle(old?'Edit saved moment':'Save a moment')+'<div class="moment">'+imageBox(l,false)+'<div><small>'+esc(ref(l))+' · '+fmt(m.t)+'</small><h3>'+esc(title)+'</h3></div></div><textarea id="markNote" rows="5" aria-label="Note for this timestamp" placeholder="Add a note to this timestamp…">'+esc(m.txt)+'</textarea><div class="endlinks">'+(old?'<button class="link" id="deleteNote">Remove bookmark</button>':'<small>Find this in your workbook</small>')+'<button class="btn primary" id="saveMark">'+ico('mark',15)+'Save</button></div>','smallDialog',true);
 $('#markNote').focus();$('#saveMark').onclick=()=>{m.txt=$('#markNote').value.trim();if(!old)S.marks.unshift(m);save();pop.close();if(page==='book')workbook();notify('Moment saved to your workbook')};
 if(old)$('#deleteNote').onclick=()=>{S.marks=S.marks.filter(v=>v!==old);save();pop.close();if(page==='book')workbook();notify('Bookmark removed')}
}
function search(){
 modal('<div class="searchTop">'+ico('search',22)+'<input type="search" id="globalQuery" placeholder="Search videos, transcripts and files" aria-label="Search all lessons">'+iconbtn('close','x','Close')+'</div><div id="hits"></div>','searchpop',true);
 function update(){
  const q=$('#globalQuery').value.trim().toLowerCase(),res=[];let count=0;
  function hit(l,t,txt,source){
   count++;if(q&&res.length>=100)return;let context=txt;
   if(txt.length>210&&q){let start=Math.max(0,txt.toLowerCase().indexOf(q)-60);context=(start?'…':'')+txt.slice(start,start+200)+(txt.length>start+200?'…':'')}
   res.push(go(l.id,t,imageBox(l,false)+'<span><small>'+esc(ref(l))+' · '+esc(source)+' · '+fmt(t)+'</small><span>'+fmtHighlight(context,q)+'</span></span>'+ico('up',16),'hit'))
  }
  for(const l of COURSE)if((l.title+' '+l.file+' '+ref(l)).toLowerCase().includes(q))hit(l,l.chapters[0][0],l.title,l.audio?'Audio':'Video');
  if(q){
   const fileHits=RESOURCES.filter(a=>!a.mediaOnly&&(a.title+' '+a.file+' '+a.body).toLowerCase().includes(q));count+=fileHits.length;res.push(...fileHits.slice(0,Math.max(0,25-res.length)).map(a=>fileTile(a)));
   for(const l of COURSE)for(const [t,name,copy] of [...l.chapters,...(l.g==='06'?l.points:[])])if((name+' '+copy).toLowerCase().includes(q))hit(l,t,name+' — '+copy,'Lesson notes');
   for(const l of COURSE)for(const [t,name,copy] of special[l.id]?.[1]||[])if((name+' '+copy).toLowerCase().includes(q))hit(l,t,name+' — '+copy,'Lesson notes');
   for(const l of COURSE)for(const [t,end,text] of l.captions)if(text.toLowerCase().includes(q))hit(l,t,text,'Transcript');
   if(res.length<100)res.push(...fileHits.slice(res.filter(el=>el.includes('data-file=')).length).slice(0,100-res.length).map(a=>fileTile(a)));
  }
  $('#hits').innerHTML='<div class="hitCount">'+(q?count+' matches'+(count>100?' · First 100 shown':''):'All lessons')+'</div>'+res.join('')+(res.length?'':'<p class="empty">No matches. Try a shorter phrase.</p>');$('#hits').scrollTop=0;
 }
 $('#globalQuery').oninput=update;$('#globalQuery').focus();update()
}
const PHASES=[
 {name:'Kickoff',short:'Get the brand’s evidence',time:31,img:'flag',steps:[[4,0],[4,1],[13,0],[13,1]],refs:[[4,31,'Brand onboarding'],[4,99,'Audit the account'],[13,270,'What buyers said'],[7,122,'Inside a research file']]},
 {name:'Setup',short:'Understand the customer',time:183,img:'layers',steps:[[4,2],[2,0],[2,1],[2,2],[5,0],[6,1],[16,1]],refs:[[2,41,'The customer bridge'],[5,399,'Market awareness'],[6,513,'Market sophistication'],[14,1246,'Workspace structure'],[15,981,'Live workspace tour'],[16,815,'Brand research']]},
 {name:'Strategy',short:'Develop and produce the ad',time:433,img:'spark',steps:[[3,0],[3,1],[3,2],[3,3],[4,3],[4,4],[7,1],[7,3],[1,2]],refs:[[3,437,'Fuel and capture ideas'],[4,433,'Three concept routes'],[7,1466,'Assemble the argument'],[9,757,'Edit for the audience'],[11,1771,'Deliver the payoff'],[1,468,'Check the promise']]},
 {name:'Analysis',short:'Learn from the test',time:531,img:'chart',steps:[[4,5],[12,0],[12,1],[12,3],[16,4],[7,4]],refs:[[8,878,'Static test to video'],[10,241,'Read the comments'],[12,1187,'Diagnose a losing ad'],[16,1359,'Log a learning'],[7,3025,'Plan the next iteration']]}
];
function phaseFlow(isMap){
 let idx=isMap?mapPick:planPhase;
 return '<div class="phaseFlow '+(isMap?'fullFlow':'')+'">'+PHASES.map((p,i)=>'<button data-phase="'+i+'" aria-pressed="'+(i===idx)+'" class="phase '+(i===idx?'selected':'')+'"><span class="glyph c'+i+'">'+ico(p.img,22)+'</span><span><small>Phase '+(i+1)+'</small><b>'+p.name+'</b></span>'+(isMap?'':'<span class="phaseCount" data-count="'+i+'"></span>')+'</button>').join('')+
 (isMap?'<svg viewBox="0 0 1000 65" preserveAspectRatio="none" aria-hidden="true"><g stroke="#929bb9" stroke-width="2" fill="none" stroke-linejoin="round"><path d="M885 0 V25Q885 47 865 47H650Q627 47 627 25V2m-7 9 7-9 7 9"/></g></svg><span class="returnLabel">Apply the learning</span>':'')+'</div>'
}
function renderMap(){
 if(mapModule!=='06')return moduleMap();
 let x=PHASES[mapPick];
 area.innerHTML='<div class="wrap wide"><div class="mapSwitch">'+selectModule(mapModule,'mapSelect')+'</div><div class="pagehead"><div class="titleblock"><div class="crumb">Creative Strategy '+ico('right',13)+' Lesson 04</div><h1>The strategy loop</h1></div>'+go(4,20,ico('play',16)+'Watch the original diagram','btn')+'</div><p class="intro">Select a phase to see where the instructor puts it into practice. The last step feeds the next round of creative work.</p><div class="bigMap">'+phaseFlow(true)+'</div><div class="mapDetails"><div class="mapLeft"><small class="accent">Phase '+(mapPick+1)+'</small><h2>'+x.short+'</h2><p>'+esc(by(4).points[mapPick][2])+'</p>'+go(4,x.time,ico('play',15)+'Lesson 04 · '+fmt(x.time),'link')+'<button data-act="toPlan" class="btn primary">'+ico('work',16)+'Work through this phase</button></div><div class="branches">'+x.refs.filter(([n])=>by(n)).map(([n,t,label])=>{const l=by(n);let c=l.chapters.filter(c=>c[0]<=t).at(-1)||l.chapters[0];return go(n,t,'<div class="refShot"><img alt="" src="'+pic(l,c[3])+'"><span>'+ico('play',12)+fmt(t)+'</span></div><div><small>Lesson '+l.num+'</small><h3>'+esc(label)+'</h3></div>','refItem')}).join('')+'</div></div><div class="divTitle"><h2>Ad breakdowns</h2></div><div class="cases">'+COURSE.filter(l=>+l.id>=7&&+l.id<=13).map(l=>'<button data-lesson="'+l.id+'">'+imageBox(l,false)+'<span><small>Lesson '+l.num+'</small><b>'+esc(+l.id===7?'Flow Pouches':l.title.split(' · ').at(-1))+'</b></span>'+ico('up',16)+'</button>').join('')+'</div>'+pathPanel('06')+'</div>';
}
function refreshCounts(){
 $$('.phaseCount').forEach(el=>{const a=PHASES[+el.dataset.count].steps.filter(([n])=>by(n));el.textContent=a.filter(([n,j])=>S.checks[pad(n)+'.'+j]).length+'/'+a.length});
 $$('.detailCount').forEach(el=>{const l=by(el.dataset.lessonid);el.textContent=countDone(l)+' of '+l.work.length})
}
function workbook(){
 let txt='<div class="wrap wide workbook"><div class="pagehead"><div class="titleblock"><div class="crumb">Creative Strategy</div><h1>My workbook</h1></div><button class="btn" data-act="export">'+ico('export',16)+'Export notes</button></div><div class="tabs bookTabs">'+[['plan','bullets','Module practice'],['drafts','pen','Concepts'],['work','work','Practice & notes'],['saved','mark','Saved moments ('+S.marks.length+')']].map(([id,ic,title])=>'<button class="'+(bookTab===id?'active':'')+'" data-workbook="'+id+'">'+ico(ic,17)+title+'</button>').join('')+'</div>';
 if(bookTab==='plan')txt+='<div class="xpInvitation"><button class="link" data-page="plan">'+ico('network',17)+' Open the combined execution plan '+ico('right',16)+'</button></div>';
 if(['work','plan'].includes(bookTab))txt+='<div class="bookSwitch">'+selectModule(bookModule,'bookSelect')+'</div>';
 if(bookTab==='plan'&&bookModule!=='06'){txt+=chapterPlan(bookModule,true)}
 else if(bookTab==='plan'){
 const p=PHASES[planPhase];
 txt+='<p class="intro">This checklist groups practice from Creative Strategy into the four phases taught in lesson 04. Open a timestamp to study the demonstration. Your checks also appear under Practice.</p>'+phaseFlow(false)+'<div class="pagehead"><h2>'+p.short+'</h2>'+go(4,p.time,'Open the phase '+ico('up',15))+'</div><div class="taskset">'+p.steps.filter(([n])=>by(n)).map(([n,i])=>checkline(by(n),i)).join('')+'</div><div class="endlinks"><small>Your progress stays on this device.</small><button class="btn primary" data-phase="'+((planPhase+1)%4||2)+'">'+(planPhase===3?'Return to strategy':'Continue to '+PHASES[planPhase+1].name.toLowerCase())+ico('next',16)+'</button></div>';
 }else if(bookTab==='drafts'){txt+=draftForm()}else if(bookTab==='work'){
 txt+='<p class="hint">Open a lesson to review its practice steps and add your own notes.</p>'+readings(bookModule)+inModule(bookModule).map(l=>'<details class="detailBook" '+(L===l?'open':'')+'><summary>'+imageBox(l,false)+'<div><small>Lesson '+l.num+'</small><h3>'+esc(l.title)+'</h3></div><span class="detailCount" data-lessonid="'+l.id+'"></span>'+ico('down',17)+'</summary><div class="detailBody"><h3>'+esc(l.action)+'</h3>'+tasks(l)+memo(l)+'<button class="link" data-lesson="'+l.id+'">Open lesson '+ico('up',15)+'</button></div></details>').join('')
 }else{
 txt+=S.marks.length?S.marks.map(m=>{const l=by(m.lesson);return '<article class="saved">'+go(l.id,m.t,imageBox(l,false)+'<div><small>'+esc(ref(l))+' · '+fmt(m.t)+'</small><h3>'+esc(l.title)+'</h3></div>','openSaved')+'<button class="icon" aria-label="Edit bookmark" data-edit="'+m.key+'">'+ico('edit',17)+'</button><p>'+esc(m.txt)+'</p></article>'}).join(''):'<div class="emptyMarks">'+ico('mark',34)+'<h2>Save a moment from a lesson</h2><p>Use the bookmark beneath a video or press B to add a timestamp and a note.</p><button class="btn" data-page="lessons">Return to lesson</button></div>'
 }
 area.innerHTML=txt+'</div>';refreshCounts();bindWriting();bindDrafts();
}
function download(name,txt){
 if(window.webkit?.messageHandlers?.exportText){window.webkit.messageHandlers.exportText.postMessage({name,text:txt});return}
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);
}
function exportWork(){
 let txt='# Creative Strategy — My workbook\n\n## Creative Strategy module practice\n\n';
 for(const phase of PHASES){
  txt+='### '+phase.name+' · '+phase.short+'\n\n'+phase.steps.map(([n,j])=>{
   const l=by(n),[t,w]=l.work[j];return '- ['+(S.checks[l.id+'.'+j]?'x':' ')+'] '+w+' (Lesson '+l.id+' · '+fmt(t)+')'
  }).join('\n')+'\n\n';
 }
 for(const [i,d] of S.drafts.entries()){if(Object.values(d).some(x=>x.trim()))txt+=asMemo(d,i)}
 txt+='# Practice and notes\n\n';
 for(const l of COURSE){
  txt+='## '+ref(l)+' · '+l.title+(S.done[l.id]?' ✓':'')+'\n\n'+l.file+'\n\n'+(l.silent?'Silent source footage':l.action)+'\n\n'+l.work.map(([t,w],i)=>'- ['+(S.checks[l.id+'.'+i]?'x':' ')+'] '+w+' ('+fmt(t)+')').join('\n')+'\n\n';
  if(S.memo[l.id])txt+='### Notes\n\n'+S.memo[l.id]+'\n\n';
  for(const m of S.marks.filter(m=>+m.lesson===+l.id))txt+='- '+fmt(m.t)+' '+m.txt+'\n';
  txt+='\n'
 }
 txt+='# Written activities\n\n';
 for(const a of RESOURCES.filter(solo))txt+='- ['+(S.read[a.id]?'x':' ')+'] '+mod(a.g).title+' · '+a.file+'\n\n'+a.todo.map((item,i)=>'  - ['+(S.checks['file-'+a.id+'.'+i]?'x':' ')+'] '+item).join('\n')+'\n\n'+(S.memo['file-'+a.id]||'')+'\n\n';
 download('Creative Strategy workbook.md',txt+quizReport()+'\n\n'+allPlanReports())
}
function captionDownload(){download((ref(L)+' '+L.title).replaceAll('/','-')+'.txt',L.title+'\n'+L.file+'\n'+(L.source||'Automatic transcript')+'. Times are approximate. Check wording against the recording.\n\n'+L.captions.map(([s,e,t])=>'['+fmt(s)+'] '+t).join('\n'))}
function speed(){
 const el=$('#speeds');el.hidden=!el.hidden;el.innerHTML=[.5,.75,1,1.25,1.5,1.75,2].map(r=>'<button class="'+(r===S.rate?'active':'')+'" data-rate="'+r+'">'+r+'×</button>').join('');wake()
}
async function full(){
 if(document.fullscreenElement||document.webkitFullscreenElement){if(document.exitFullscreen)await document.exitFullscreen();else document.webkitExitFullscreen();return}
 const el=$('#player');
 try{if(el.requestFullscreen)await el.requestFullscreen();else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen();else if(vid.webkitEnterFullscreen)vid.webkitEnterFullscreen();else document.body.classList.toggle('cinema')}catch{document.body.classList.toggle('cinema')}
}
function jump(n,t){
 if(pop.open)pop.close();
 if(page!=='lessons')returnRoute={page,name:routeName(),y:area.scrollTop};
 if(page==='lessons'&&+L.id===+n){document.body.classList.remove('showSide');seek(t);return}
 navigate('lessons',n,t,true);
}
function handle(act){
 const v=vid;
 if(reading){
  if(act==='play'){runReader();return}
  if(act==='rewind'||act==='forward'){locateTime(readerTime()+(act==='rewind'?-10:10));return}
  if(['mute','captions','fullscreen','cinema','speed'].includes(act))return;
 }
 switch(act){
  case 'play':if(v.paused)play();else v.pause();wake();break;
  case 'rewind':seek(v.currentTime-10,!v.paused,false);break;
  case 'forward':seek(v.currentTime+10,!v.paused,false);break;
  case 'mute':if(v.volume===0){v.volume=.8;v.muted=false}else v.muted=!v.muted;wake();break;
  case 'captions':if(L.silent)return;S.cc=!S.cc;save();$('[data-act=captions]').classList.toggle('lit',S.cc);sync(v.currentTime,true);wake();break;
  case 'cinema':document.body.classList.toggle('cinema');area.scrollTop=0;break;
  case 'fullscreen':full();break;
  case 'speed':speed();break;
  case 'complete':S.done[L.id]=!S.done[L.id];save();outline();$('.actions').innerHTML=completed();notify(S.done[L.id]?'Lesson completed':'Lesson reopened');break;
  case 'outline':document.body.classList.toggle(sheet()?'showSide':'slim');break;
  case 'close':pop.close();break;
  case 'search':search();break;
  case 'diagram':modal(popupTitle(L.diagram)+diagram(L,true),'large',true);break;
  case 'gallery':gallery();break;
  case 'mobileChapters':mobileChapters();break;
  case 'concept':bookTab='drafts';navigate('book');break;
  case 'exportMemo':download('Creative Strategy concept '+pad(S.draft+1)+'.md',asMemo(S.drafts[S.draft],S.draft));break;
  case 'newDraft':makeDraft();break;
  case 'prevFrame':frame(currentFrame-1);break;
  case 'nextFrame':frame(currentFrame+1);break;
  case 'zoom':$('.zoomable').classList.toggle('zoomed');break;
  case 'reveal':$('#reveal').hidden=!$('#reveal').hidden;$('[data-act=reveal]').textContent=$('#reveal').hidden?'Reveal explanation':'Hide explanation';break;
  case 'nextCard':review=(review+1)%L.points.length;$('#quiz').innerHTML=flash();break;
  case 'follow':stickyFollow=!!filterText||!stickyFollow;$('[data-act=follow]').classList.toggle('subtle',stickyFollow);if(stickyFollow){$('#filter').value='';filterText='';cueList();sync(readerTime(),true)}break;
  case 'bookmark':bookmark();break;
  case 'download':captionDownload();break;
  case 'export':exportWork();break;
  case 'locate':$('#picker').click();break;
  case 'toPlan':bookModule='06';planPhase=mapPick;bookTab='plan';navigate('book');break;
  case 'return':{const back=returnRoute;returnRoute=null;navigate(back.page);area.scrollTop=back.y;break}
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,[data-act]');
 if(pop.open&&e.target===pop){let r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close();return}
 if(vid&&!e.target.closest('#speeds,#rate'))$('#speeds').hidden=true;
 if(!el)return;const d=el.dataset;
 if(d.act==='zoomDoc'){el.classList.toggle('widePaper');return}
 if(readerEvent(d))return;
 if(planEvent(d))return;
 if(quizEvent(d))return;
 if(libraryEvent(d))return true;
 if(d.act){handle(d.act);return}
 if(d.page){if(page==='library'&&d.page==='lessons'&&shelfOf(L.g)!==S.shelf){returnRoute=null;navigate('lessons',shelfEntry().id);return}if(d.page==='map'&&page!=='map'){mapModule=page==='book'?bookModule:page==='library'?shelfEntry().g:L.g;section=sectionFor(mapModule===L.g?L:entry(mapModule))}if(d.page==='book'&&page!=='book'){bookModule=(page==='map'?mapModule:page==='library'?shelfEntry().g:L.g);if(bookModule==='08')bookModule='03';if(page!=='map')section=L.g===bookModule?sectionFor(L):0}if(page===d.page){area.scrollTop=0;return}returnRoute=null;navigate(d.page);return}
 if(d.lesson){if(pop.open)pop.close();if(page!=='lessons')returnRoute={page,name:routeName(),y:area.scrollTop};else returnRoute=null;
 if(page==='lessons'&&L===by(d.lesson)){area.scrollTop=0;document.body.classList.remove('showSide');return}navigate('lessons',+d.lesson);return}
 if(d.group){S.collapsed[d.group]=!S.collapsed[d.group];outline();save();return}
 if(d.open){jump(d.open,+d.t);return}
 if(d.rate){S.rate=+d.rate;vid.playbackRate=S.rate;$('#rate').textContent=S.rate+'×';$('#speeds').hidden=true;save();wake();return}
 if(d.tab){const deep=$('.tabs').getBoundingClientRect().top<$('#top').offsetHeight;tab=d.tab;renderTabs();if(deep)$('.tabs').scrollIntoView({block:'start'});return}
 if(d.frame){frame(+d.frame);return}
 if(d.phase){const y=area.scrollTop;if(page==='map'){mapPick=+d.phase;renderMap()}else{planPhase=+d.phase;workbook()}area.scrollTop=y;return}
 if(d.workbook){bookTab=d.workbook;area.scrollTop=0;workbook();$('.bookTabs .active')?.scrollIntoView({block:'nearest',inline:'nearest'});return}
 if(d.edit){bookmark(d.edit);return}
});
addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(pop.open)return;document.body.classList.remove('showSide','cinema');if($('#speeds'))$('#speeds').hidden=true;return}
 if(e.target.matches('input,textarea,select,[contenteditable]')){if(e.key==='Enter'&&e.target.id==='globalQuery')$('#hits .hit,#hits .fileTile')?.click();return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search();return}
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(pop.open){if(pop.classList.contains('viewer')){if(e.key==='ArrowLeft')frame(currentFrame-1);if(e.key==='ArrowRight')frame(currentFrame+1)}return}
 if(e.key==='/'){e.preventDefault();search();return}
 if(!vid)return;
 if(e.key===' '&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible'))return;
 const a={' ':'play',k:'play',j:'rewind',l:'forward',arrowleft:'rewind',arrowright:'forward',m:'mute',f:'fullscreen',c:'captions',t:'cinema',b:'bookmark'}[e.key.toLowerCase()];
 if(a){e.preventDefault();handle(a)}
});
function persist(){if(vid&&readerTime()&&!vid.ended)S.pos[L.id]=readerTime();save()}
addEventListener('pagehide',persist);addEventListener('blur',persist);window.persist=persist;
mapModule=L.g;bookModule=L.g==='08'?'03':L.g;section=sectionFor(L);initLibraryControls();navigate('plan');
