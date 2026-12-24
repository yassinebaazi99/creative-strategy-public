'use strict';
// No recordings are fetched. A file selected here is held in this tab only.
const localRecordings=new Map();
let reading=false, readerTimer=0, objectFile=null;
const palette=[['#e4e8ff','#34369b','#6c72e9'],['#f3e5fc','#602f88','#ab6ad3'],['#dff4eb','#115e53','#1d997b'],['#ffead4','#85431b','#df8637']];
function lessonVisual(l,t,tag='full'){
  const step=xpSteps.findIndex(s=>s.anchor[0]===l.id);
  const i=Math.max(0,l.chapters.findIndex(c=>c[3]===t));
  const [bg,ink,stroke]=palette[step<0?(Number(l.g)%4):Math.floor(step/3)];
  const text=(x,y,s,size=28,weight=640,anchor='start')=>
    `<text x="${x}" y="${y}" fill="${ink}" font-family="Helvetica,Arial,sans-serif" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`;
  const paths=ICONS[l.points[i%l.points.length]?.[3]]||ICONS.book;
  let shapes='';
  if(tag==='thumb'||tag==='story'){
    shapes=`<g transform="translate(232,92) scale(9)" stroke-width="1.6" fill="none" stroke="${ink}" stroke-linecap="round">${paths}</g>`;
  }else{
    const words=(tag==='poster'?l.title:l.chapters[i][1]).split(' '),lines=[''];
    for(const w of words){if(lines.at(-1).length+w.length>30&&lines.at(-1))lines.push('');lines[lines.length-1]+=(lines.at(-1)?' ':'')+w}
    shapes+=text(47,86,mod(l.g).title.toUpperCase()+'   /   '+l.num,19);
    shapes+=lines.slice(0,2).map((line,j)=>text(47,142+41*j,line.slice(0,34)+(j===1&&lines.length>2?'…':''),34,700)).join('');
    const n=Math.min(5,l.chapters.length);
    for(let j=0;j<n;j++){
      const x=82+j*506/Math.max(1,n-1),k=Math.round(j*(l.chapters.length-1)/Math.max(1,n-1));
      if(j<n-1)shapes+=`<path d="M${x} 266h${506/Math.max(1,n-1)}" stroke="${stroke}" stroke-width="4" stroke-dasharray="8 6"/>`;
      const symbol=ICONS[l.points[k%l.points.length]?.[3]]||ICONS.book;
      shapes+=`<circle cx="${x}" cy="266" r="35" fill="${j===Math.round(i*(n-1)/Math.max(1,l.chapters.length-1))?ink:'white'}"/><g transform="translate(${x-18} 248) scale(1.5)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke="${j===Math.round(i*(n-1)/Math.max(1,l.chapters.length-1))?'white':ink}">${symbol}</g>`;
    }
  }
  return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 382" width="680" height="382"><rect width="680" height="382" fill="${bg}"/>${shapes}</svg>`);
}
function pauseReader(){
  clearInterval(readerTimer);readerTimer=0;
  const btn=$('[data-reader="play"]');
  if(btn){btn.innerHTML=ico('play',15)+'Read along';btn.setAttribute('aria-pressed','false')}
}
function closeReader(){
  pauseReader();reading=false;
  if(objectFile){URL.revokeObjectURL(objectFile);objectFile=null}
}
function readerTime(){return vid?vid._start??vid.currentTime??0:0}
function locateTime(t,scroll=false){
  const next=Math.max(0,Math.min(L.time-.01,t));
  vid._start=next;S.pos[L.id]=next;sync(next,true);later();
  if(scroll&&($('#player').getBoundingClientRect().top<$('#top').offsetHeight||$('#player').getBoundingClientRect().bottom>innerHeight))$('#player').scrollIntoView({block:'nearest'});
}
function runReader(){
  if(readerTimer){pauseReader();return}
  const button=$('[data-reader="play"]');button.innerHTML=ico('pause',15)+'Pause';button.setAttribute('aria-pressed','true');
  if(readerTime()>L.time-.1)locateTime(0);
  let last=performance.now();
  readerTimer=setInterval(()=>{
    if(!reading||!vid){pauseReader();return}
    const now=performance.now(),next=readerTime()+(now-last)/1000*S.rate;last=now;
    vid._start=Math.min(L.time-.01,next);
    S.pos[L.id]=vid._start;sync(vid._start);
    if(Date.now()-lastSave>3500)save();
    if(next>=L.time){pauseReader();save()}
  },150);
}
function drawReader(t,force){
  const i=Math.max(0,chapterIndex(t)),ch=L.chapters[i],j=Math.max(0,cueAt(t)),line=L.captions[j];
  $('#readerTime').textContent=fmt(t)+' / '+fmt(L.time);
  $('#readerSeek').value=t;
  const group=$('#readerBody'),idx=i+'.'+j;
  if(!force&&group.dataset.pos===idx)return;
  group.dataset.pos=idx;
  $('#readerTitle').textContent=ch[1];
  $('#readerText').textContent=line?line[2]:ch[2];
  $('#readerNext').textContent=line?L.captions[j+1]?.[2]||'':'';
  $('#readerKicker').textContent=L.silent?'Scene '+(i+1):'Transcript · Chapter '+(i+1);
  const source=L.silent?L.chapters:L.captions,loc=L.silent?i:j;
  $('[data-reader="prev"]').disabled=loc===0;
  $('[data-reader="next"]').disabled=loc===source.length-1;
}
function mountReader(p,t){
  reading=true;
  p.classList.add('reading');
  p.insertAdjacentHTML('beforeend',`<section id="readerBody" aria-label="Interactive lesson">
    <div class="rdHeader"><b id="readerKicker"></b><time id="readerTime"></time></div>
    <h2 id="readerTitle"></h2>
    <div class="rdLines"><p id="readerText"></p><p id="readerNext"></p></div>
    <input id="readerSeek" type="range" min="0" max="${L.time}" step=".05" aria-label="Seek in lesson">
    <div class="rdButtons">
      <button data-reader="prev" aria-label="Previous line">${ico('left',19)}</button>
      <button data-reader="play" aria-pressed="false">${ico('play',15)} Read along</button>
      <button data-reader="next" aria-label="Next line">${ico('right',19)}</button>
      <select id="readSpeed" aria-label="Reading speed">${[.5,.75,1,1.25,1.5,1.75,2].map(v=>`<option value="${v}" ${S.rate===v?'selected':''}>${v}×</option>`).join('')}</select>
      <button data-reader="choose" title="Select a local recording. Nothing is uploaded.">${ico('film',16)} Open local video</button>
    </div>
  </section>`);
  $('#readerSeek').oninput=e=>locateTime(+e.target.value);
  $('#readSpeed').onchange=e=>{S.rate=+e.target.value;save()};
  vid._start=t;
  drawReader(t,true);
}
function attachRecording(p,v,start,autoplay){
  const picker=$('#picker');
  picker.accept='video/*,audio/*';picker.multiple=true;
  picker.onchange=()=>{
    const items=Array.from(picker.files||[]);if(!items.length)return;
    if(items.length===1)localRecordings.set(L.id,items[0]);
    else{
      const names=new Map(items.map(f=>[f.name.normalize().toLowerCase(),f]));
      for(const l of COURSE){
        const file=names.get(l.id+'.mp4')||names.get(l.file.normalize().toLowerCase());
        if(file)localRecordings.set(l.id,file);
      }
    }
    if(localRecordings.has(L.id))navigate('lessons',L.id,readerTime(),true,true);
    else notify('No match for this lesson. Choose one recording to attach it.');
  };
  if(!localRecordings.has(L.id)){
    mountReader(p,start);
    return;
  }
  const file=localRecordings.get(L.id);
  v._start=start;
  objectFile=URL.createObjectURL(file);
  v.src=objectFile;
  if(start>15)$('.poster').hidden=!L.audio;
  if(autoplay)play();
  p.insertAdjacentHTML('afterend',`<div class="rdLocal"><span>${ico('film',15)} Local · ${esc(file.name)}</span>
    <button data-reader="choose">Change</button><button data-reader="detach">Use reader</button></div>`);
}
function readerEvent(d){
  if(!d.reader)return false;
  if(d.reader==='choose')$('#picker').click();
  if(d.reader==='detach'){
    localRecordings.delete(L.id);navigate('lessons',L.id,readerTime(),false,true);
  }
  if(d.reader==='play')runReader();
  if(['prev','next'].includes(d.reader)){
    const cues=L.silent?L.chapters:L.captions,t=readerTime();
    const i=Math.max(0,L.silent?chapterIndex(t):cueAt(t));
    const next=cues[i+(d.reader==='next'?1:-1)];
    if(next)locateTime(next[0]);
  }
  return true;
}

