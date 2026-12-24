'use strict';
const mod=g=>MODULES.find(m=>m.id===g), inModule=g=>COURSE.filter(l=>l.g===g), fileBy=id=>RESOURCES.find(a=>a.id===id);
const sectionFor=l=>Math.max(0,mod(l.g).sections.findLastIndex(([n])=>+l.num>=n));
const group=l=>l.g==='06'?String(sectionFor(l)):l.g+'-'+sectionFor(l);
const ref=l=>mod(l.g).title+' · '+(l.silent?'Reel ':'Lesson ')+l.num;
const solo=a=>+a.g>=11?!a.link:!COURSE.some(l=>l.g===a.g&&l.num===a.num);
const sequence=g=>[...inModule(g),...RESOURCES.filter(a=>a.g===g&&solo(a))].sort((a,b)=>+a.num- +b.num);
const durLabel=rows=>{let n=Math.round(rows.reduce((s,v)=>s+v.time,0)/60);return (n>=60?Math.floor(n/60)+'h ':'')+n%60+'m'};
let mapModule,bookModule,section=0,librarySection='all',libraryQuery='';
const wordCount=g=>inModule(g).length+(g==='08'?' silent reels':' lessons');
const chapterCover=['','0101','0210','0301','0401','0507','01','0709','0802'];
const badge=['','flag','target','film','layers','spark','network','work','eye'];
function cover(g){
 const l=by(({11:1101,12:1204,13:1310,14:1411,17:1706,21:2103})[+g]||chapterCover[+g])||inModule(g)[0];
 return g==='08'?pic(l,263):g==='05'?pic(l,970):pic(l,l.poster,'poster');
}
function materialSize(a){return a.size>=1e9?(a.size/1e9).toFixed(2)+' GB':a.size>=1e6?(a.size/1e6).toFixed(1)+' MB':Math.max(1,Math.round(a.size/1000))+' KB'}
function fileTile(a,compact=false){
 return '<button class="fileTile" data-file="'+a.id+'"><i class="fileIcon '+a.ext+'">'+ico(a.archive?'box':'files',19)+'</i><span><b>'+esc(a.title)+'</b><small>'+(compact?'':esc(mod(a.g).title)+' · '+a.num+' · ')+(a.archive?'Private archive':a.page?'Notes':a.ext.toUpperCase())+' · '+materialSize(a)+'</small></span>'+ico('right',15)+'</button>';
}
function entry(g){
 const rows=inModule(g);
 return rows.find(l=>l===L&&!S.done[l.id])||rows.find(l=>!S.done[l.id]&&S.pos[l.id]>3)||rows.find(l=>!S.done[l.id])||rows[0];
}
const shelfNames=['Ad Creative Program','Evolve','Evolve Copywriting'];
const shelfOf=g=>+g<10?0:+g<30?1:2;
const shelfModules=h=>MODULES.filter(m=>shelfOf(m.id)===h&&inModule(m.id).length);
const shelfFiles=()=>RESOURCES.filter(a=>shelfOf(a.g)===S.shelf&&!a.mediaOnly);
const onShelf=l=>shelfOf(l.g)===S.shelf;
function shelfEntry(){
 const rows=COURSE.filter(l=>onShelf(l)&&!l.silent);
 if(onShelf(L)&&!S.done[L.id]&&!L.silent)return L;
 return rows.find(l=>!S.done[l.id]&&S.pos[l.id]>3)||rows.find(l=>!S.done[l.id])||rows[0]
}
function courseLibrary(){
 if(librarySection!=='all'&&shelfOf(librarySection)!==S.shelf){librarySection='all';libraryQuery=''}
 const groups=shelfModules(S.shelf),rows=COURSE.filter(l=>onShelf(l)&&!l.silent),total=rows.filter(l=>S.done[l.id]).length;
 const resume=shelfEntry(),launch=resume.g,m=mod(launch),isNew=!S.pos[resume.id]&&!S.done[resume.id];
 const also='<button class="prior" data-map="'+launch+'">'+ico('flow',17)+'Module map</button>';
 const icon=g=>badge[+g]||['flag','target','search','user','goal','pen','film','chart','layers','eye','network','spark'][+g%12];
 const tabs=shelfNames.map((s,i)=>'<button data-shelf="'+i+'" aria-pressed="'+(i===S.shelf)+'">'+esc(s)+'</button>').join('');
 const files=shelfFiles();
 area.innerHTML='<div class="wrap library"><div class="shelves" aria-label="Programs">'+tabs+'</div><div class="libTop"><div><h1>'+shelfNames[S.shelf]+'</h1><p>'+groups.filter(g=>g.id!=='08').length+' modules &nbsp;·&nbsp; '+rows.length+' lessons &nbsp;·&nbsp; '+durLabel(rows)+'</p></div><div class="libActions"><button class="btn" data-act="files">'+ico('files',17)+files.length+' files'+ico('down',15)+'</button><button class="btn subtle" data-qcourse="'+S.shelf+'">'+ico('target',17)+'Quizzes</button></div></div>'+
 '<section class="spot" data-m="'+launch+'"><div class="spotVisual"><img alt="" src="'+(isNew&&launch==="11"?pic(by(1501),by(1501).poster,"poster"):isNew?cover(launch):pic(resume,resume.poster,'poster'))+'"></div><div class="spotText"><small>'+ico(icon(launch),16)+(isNew?'Up next':'Continue watching')+'</small><h2>'+esc(m.title)+'</h2><p>'+esc(isNew?m.about:resume.title)+'</p><div><button class="btn primary" data-lesson="'+resume.id+'">'+ico('play',16)+(isNew?'Start':'Resume')+' lesson '+resume.num+'</button>'+also+'</div></div></section>'+
 '<div class="libHeading"><h2>Modules</h2><small>'+total+' of '+rows.length+' lessons complete</small></div><div class="modules">'+groups.map((m,i)=>{
 const rows=inModule(m.id),n=rows.filter(l=>S.done[l.id]).length,j=entry(m.id);
 return '<section class="modCard" data-m="'+m.id+'"><button data-lesson="'+j.id+'" class="cover" aria-label="Open '+esc(m.title)+'"><span class="modFrame"><img loading="lazy" alt="" src="'+cover(m.id)+'"><span class="modNumber">'+ico(icon(m.id),15)+(m.id==='08'?'Footage':'Module '+pad(i+1))+'</span><span class="movie">'+ico('play',16)+'</span>'+(n?'<i style="width:'+n/rows.length*100+'%"></i>':'')+'</span><span class="modTitle"><b>'+esc(m.title)+'</b><small>'+wordCount(m.id)+' · '+durLabel(rows)+(n?' · '+n+' done':'')+'</small></span></button><button class="arrowMap" data-map="'+m.id+'" title="Open '+esc(m.title)+' map" aria-label="Open '+esc(m.title)+' map">'+ico('flow',18)+'</button></section>'
 }).join('')+'</div>'+(S.shelf===2?'<div class="toolRow"><button class="btn" data-filterg="38">'+ico('files',17)+'Copywriting toolkit</button><button class="btn" data-filterg="39">'+ico('book',17)+'Additional resources</button></div>':'')+'<section id="materials"><div class="libHeading"><h2>Course materials</h2><small id="fileCount"></small></div><div class="fileFilters"><label class="field">'+ico('search',17)+'<input type="search" id="findFile" aria-label="Find a course file" placeholder="Find a file or assignment" value="'+esc(libraryQuery)+'"></label>'+selectModule(librarySection,'filterFiles',true)+'</div><div class="files" id="fileList"></div></section></div>';
 $('#findFile').oninput=e=>{libraryQuery=e.target.value;listFiles()};listFiles()
}
function listFiles(){
 const q=libraryQuery.toLowerCase().trim(),files=shelfFiles(),arr=files.filter(a=>(librarySection==='all'||a.g===librarySection)&&(a.title+' '+a.file+' '+a.ext+' '+a.body).toLowerCase().includes(q));
 $('#fileCount').textContent=arr.length+' of '+files.length+' files';
 $('#fileList').innerHTML=arr.map(a=>fileTile(a)).join('')||'<p>No matching course files.</p>';
}
function selectModule(g,id,files=false){
 const options=files?MODULES.filter(m=>shelfFiles().some(a=>a.g===m.id)):MODULES.filter(m=>inModule(m.id).length&&(id!=='bookSelect'||m.id!=='08'));
 return '<select class="choose" id="'+id+'" aria-label="Choose a module">'+(files?'<option value="all">All modules</option>':'')+shelfNames.map((s,i)=>{const group=options.filter(m=>shelfOf(m.id)===i);return !group.length?'':'<optgroup label="'+esc(s)+'">'+group.map(m=>'<option value="'+m.id+'" '+(g===m.id?'selected':'')+'>'+esc(m.title)+'</option>').join('')+'</optgroup>'}).join('')+'</select>'
}

function handout(a){
 const fileName=esc(a.file);
 const contents=a.title+'\n\n'+a.body+'\n'+(a.todo.length?'\nPractice\n'+a.todo.map(t=>'- '+t).join('\n')+'\n':'');
 const saveFile=a.archive||a.mediaOnly?'':'<a class="btn primary" download="'+fileName+'" href="data:text/plain;charset=utf-8,'+encodeURIComponent(contents)+'">'+ico('export',16)+'Download text</a>';
 const linked=+a.g>=11?(a.link?by(a.link):null):inModule(a.g).find(l=>l.num===a.num),next=inModule(a.g).find(l=>+l.num>+a.num);
 const link=linked||next;
 const canWrite=solo(a),fileKey='file-'+a.id;
 const preview='<div class="docText"><div>'+esc(a.body)+'</div></div>';
 modal(popupTitle(a.title)+'<div class="docTools"><span>'+mod(a.g).title+' · '+a.num+' · '+(a.archive?'Private archive':a.page?'Notes':a.ext.toUpperCase())+' · '+materialSize(a)+'</span>'+saveFile+'</div><div class="filename">'+fileName+'</div>'+
 (canWrite?'<div class="docWork"><label><input type="checkbox" data-read="'+a.id+'" '+(S.read[a.id]?'checked':'')+'> Completed</label>'+(link?'<button class="link" data-lesson="'+link.id+'">Next lesson '+link.num+ico('right',15)+'</button>':'')+'</div>':linked?'<button class="link docLink" data-lesson="'+linked.id+'">'+ico('play',16)+esc(linked.title)+'</button>':'')+
 activitySteps(a)+preview+(canWrite?'<label class="noteEntry"><b>My response</b><textarea rows="5" data-note="'+fileKey+'" placeholder="Notes for this assignment…">'+esc(S.memo[fileKey])+'</textarea><small>Saved on this device</small></label>':''),'paper',true);
 pop.scrollTop=0;bindWriting();
 if(canWrite)$('[data-read]',pop).onchange=e=>{S.read[a.id]=e.target.checked;save();if(page==='lessons')outline();if(page==='map'||page==='book')refreshModule()};
}
function handoutRow(a){
 return '<button class="tile reading" data-file="'+a.id+'"><span class="thumb">'+ico('files',22)+'</span><span class="tilecopy"><small>'+a.num+' · '+(a.archive?'Private archive':a.page?'Notes':a.ext.toUpperCase())+(S.read[a.id]?ico('done',13)+' Done':'')+'</small><b>'+esc(a.title)+'</b></span></button>';
}
function linkedFiles(l){
 const list=l.docs.map(fileBy),ix=sequence(l.g).indexOf(l),prev=sequence(l.g)[ix-1],next=sequence(l.g)[ix+1];
 return (prev?.ext?'<div class="assignment"><b>Before this lesson</b>'+fileTile(prev,true)+'</div>':'')+(list.length?'<div class="assignment"><b>Lesson files</b><div class="fileStack">'+list.map(a=>fileTile(a,true)).join('')+'</div></div>':'')+(next?.ext?'<div class="assignment"><b>Next in this module</b>'+fileTile(next,true)+'</div>':'');
}
function moduleOutline(move=false){
 const old=$('.roster')?.scrollTop||0,g=L.g,rows=inModule(g),done=rows.filter(l=>S.done[l.id]).length,m=mod(g);
 let txt='<div class="progress"><button class="allCourses" data-page="library">'+ico('left',14)+'All modules</button><div class="progressHead"><h2>'+m.title+'</h2>'+iconbtn('outline','side','Toggle course outline','',17)+'</div><div class="progressLine"><span>'+done+' of '+rows.length+(g==='08'?' reels':' lessons')+' complete</span><strong>'+Math.round(100*done/rows.length)+'%</strong></div><div class="meter"><i style="width:'+100*done/rows.length+'%"></i></div></div><div class="roster">';
 m.sections.forEach(([s,name],i)=>{
  const items=sequence(g).filter(l=>sectionFor(l)===i);if(!items.length)return;
  const key=group(items[0]);
  txt+='<button class="group" data-group="'+key+'" aria-expanded="'+(!S.collapsed[key])+'">'+esc(name)+ico('down',15)+'</button><div '+(S.collapsed[key]?'hidden':'')+'>';
  for(const l of items)txt+=l.ext?handoutRow(l):'<button class="tile '+(l===L?'on':'')+'" '+(l===L?'aria-current="step"':'')+' data-lesson="'+(+l.id)+'" title="'+esc(l.title)+'">'+imageBox(l)+'<span class="tilecopy"><small>'+(l.silent?'Reel ':'Lesson ')+l.num+(S.done[l.id]?ico('done',13)+' Done':'')+'</small><b>'+esc(tileTitle(l))+'</b></span></button>';
  txt+='</div>';
 });
 side.innerHTML=txt+'</div>';$('.roster').scrollTop=old;
 if(move&&$('.tile.on')){const box=$('.roster'),a=$('.tile.on').getBoundingClientRect(),r=box.getBoundingClientRect();if(a.top<r.top||a.bottom>r.bottom)box.scrollTop+=a.top-r.top-48}
}
function reelNotes(l){
 return '<p class="intro">'+esc(l.summary)+'</p><div class="divTitle"><h2>Scene index</h2><button class="link" data-act="gallery">'+ico('layers',15)+'Chapter cards</button></div><div class="reelGrid">'+l.chapters.map(([t,name,body,s])=>go(l.id,t,'<img src="'+pic(l,s)+'" alt=""><b><time>'+fmt(t)+'</time> '+esc(name)+'</b><p>'+esc(body)+'</p>','reelScene')).join('')+'</div><div class="sourceInfo">Source file · '+esc(l.file)+'</div>';
}
function routeName(){return page==='plan'?'execution plan':page==='quiz'?'quiz':page==='book'?'workbook':page==='library'?'library':'course map'}
function selectCourse(g){
 mapModule=g;bookModule=g==="08"?"03":g;section=0;returnRoute=null;navigate('map');
}
function refreshModule(){
 const y=area.scrollTop;
 if(page==='map')renderMap();
 if(page==='book')workbook();
 area.scrollTop=y;
}
function routeTabs(g){
 return '<div class="pathSteps">'+mod(g).sections.map(([n,label],i)=>'<button data-path="'+i+'" class="'+(i===section?'chosen':'')+'"><span>'+pad(i+1)+'</span>'+esc(label)+'</button>').join('')+'</div>';
}
function chapterPlan(g,plan=false){
 const m=mod(g);if(section>=m.sections.length)section=0;
 const rows=sequence(g).filter(l=>sectionFor(l)===section);
 return '<p class="intro">'+esc(m.about)+'</p>'+(g==='08'?'':quizModuleBtn(g))+routeTabs(g)+'<div class="pathTitle"><h2>'+esc(m.sections[section][1])+'</h2>'+(g==='08'?'':plan?'<button class="link" data-map="'+g+'">View lesson map '+ico('flow',16)+'</button>':'<button class="link" data-workpath="'+g+'">Practise this section '+ico('next',16)+'</button>')+'</div><div class="pathList">'+rows.map(l=>{
 if(l.ext)return '<div class="mapLine"><div class="seqnum">'+l.num+'</div><div class="mapContent">'+fileTile(l,true)+(S.read[l.id]?'<small>Completed</small>':'')+'</div></div>';
 return '<div class="mapLine"><div class="seqnum '+(S.done[l.id]?'complete':'')+'">'+(S.done[l.id]?ico('done',18):l.num)+'</div><div class="mapContent"><button data-lesson="'+l.id+'" class="mapHeading">'+imageBox(l,false)+'<span><b>'+esc(l.title)+'</b><small>'+fmt(l.time)+(plan?' · <span class="detailCount" data-lessonid="'+l.id+'"></span> steps':'')+'</small></span>'+ico('up',17)+'</button>'+(plan?tasks(l):'<p>'+esc(l.summary)+'</p><div class="miniPath">'+l.points.map(([t,name,body,ic],i)=>go(l.id,t,ico(ic,15)+esc(name)+'<time>'+fmt(t)+'</time>','miniSpot c'+i)).join(ico('right',14))+'</div>')+'</div></div>'
 }).join('')+'</div>'+(section<m.sections.length-1?'<div class="endlinks"><span></span><button class="btn primary" data-path="'+(section+1)+'">Next section '+ico('right',16)+'</button></div>':'')
}
function moduleMap(){
 area.innerHTML='<div class="wrap wide"><div class="pagehead"><div class="titleblock"><div class="crumb">Course map</div><h1>'+esc(mod(mapModule).title)+'</h1></div>'+selectModule(mapModule,'mapSelect')+'</div>'+chapterPlan(mapModule)+pathPanel(mapModule)+'</div>'
}
function readings(g){
 const rows=RESOURCES.filter(a=>a.g===g&&solo(a));
 return rows.length?'<div class="divTitle"><h2>Written activities</h2></div><div class="fileStack">'+rows.map(a=>fileTile(a)).join('')+'</div>':'';
}
function initLibraryControls(){
 document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='filterFiles'){librarySection=el.value;listFiles()}
  if(el.id==='mapSelect'){mapModule=el.value;section=0;renderMap();area.scrollTop=0}
  if(el.id==='bookSelect'){bookModule=el.value;section=0;workbook();area.scrollTop=0}
 });
}
function libraryEvent(d){
 if(d.shelf!==undefined){S.shelf=+d.shelf;save();librarySection='all';libraryQuery='';courseLibrary();area.scrollTop=0;return true}
 if(d.filterg){librarySection=d.filterg;libraryQuery='';courseLibrary();$('#materials').scrollIntoView({block:'start'});return true}
 if(d.excerpt!==undefined){openExcerpt(+d.excerpt);return true}
 if(d.file){handout(fileBy(d.file));return true}
 
 if(d.map){let same=(bookModule===d.map&&page==='book')||(page==='lessons'&&L.g===d.map),s=page==='lessons'?sectionFor(L):section;selectCourse(d.map);if(same){section=s;renderMap()}return true}
 if(d.workpath){bookModule=d.workpath;bookTab='plan';navigate('book');return true}
 if(d.path){section=+d.path;if(page==='map')renderMap();else workbook();area.scrollTop=0;return true}
 if(d.act==='files'){$('#materials').scrollIntoView({block:'start'});$('#findFile').focus({preventScroll:true});return true}
 
 return false;
}

function pathPanel(g,l=null){
 const idx=l?l.routes:ROUTES.map((row,i)=>i).filter(i=>ROUTES[i][1].some(([n])=>by(n).g===g));
 if(!idx.length)return '';
 return '<div class="connections"><div class="divTitle"><h2>Across lessons</h2><small>'+idx.length+(idx.length===1?' path':' paths')+'</small></div>'+idx.map((r,i)=>{
 const [name,stages]=ROUTES[r];
 return '<details '+(!i?'open':'')+'><summary>'+ico('flow',18)+esc(name)+ico('down',15)+'</summary><div class="routeShelf">'+stages.map(([n,t,label])=>{
 const target=by(n),ch=target.chapters.find(c=>c[0]===t)||[...target.chapters].reverse().find(c=>c[0]<=t)||target.chapters[0];
 return go(n,t,'<span class="pathFrame"><img loading="lazy" alt="" src="'+pic(target,ch[3])+'"><time>'+ico('play',11)+fmt(t)+'</time></span><b>'+esc(label)+'</b><small>'+mod(target.g).title+' · '+target.num+'</small>','routeCard')
 }).join('<i>'+ico('right',14)+'</i>')+'</div></details>'
 }).join('')+'</div>';
}
function activitySteps(a){
 return a.todo.length?'<div class="taskset activitySet"><b>From the assignment</b>'+a.todo.map((w,i)=>{
 const key='file-'+a.id+'.'+i;
 return '<div class="task"><label><input type="checkbox" data-check="'+key+'" '+(S.checks[key]?'checked':'')+'><span class="box">'+ico('check',15)+'</span><span>'+esc(w)+'</span></label></div>'
 }).join('')+'</div>':'';
}
function openExcerpt(i){
 const t=L.chapters[i][0],start=Math.max(0,L.captions.findIndex(c=>c[1]>t));
 stickyFollow=true;tab='transcript';renderTabs();seek(t,false,false);
 const row=$('.cue[data-idx="'+start+'"]'),box=$('.cueBox');
 if(row&&box)box.scrollTop+=row.getBoundingClientRect().top-box.getBoundingClientRect().top-20;
 $('.tabs').scrollIntoView({block:'start'});
}

