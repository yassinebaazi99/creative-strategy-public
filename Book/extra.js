'use strict';
const special={
 '04':['Three ways into a concept',[
    [453,'Imitation','Adapt an ad seen elsewhere for this brand.'],
    [463,'Ideation','Start with an idea that came out of the research.'],
    [469,'Iteration','Return to an earlier ad and develop another version.']
 ]],
 '05':['Examples at each level',[
    [759,'Most aware','Lead with the offer and when it ends.'],
    [819,'Product aware','Address a hesitation about the value of the harness.'],
    [1156,'Solution aware','Show how the humidifier differs from alternatives.'],
    [1240,'Problem aware','Start with the frustration of a dog pulling on a walk.'],
    [1759,'Unaware','Open on a story about athletes before introducing the pouch.']
 ]],
 '07':['Seven copywriting techniques',[
    [2759,'Intensification','Make the desire stronger.'],
    [2763,'Identification','Connect the message with who the viewer wants to be.'],
    [2767,'Gradualization','Build belief one step at a time.'],
    [2780,'Redefinition','Reframe the buyer’s objection.'],
    [2806,'Mechanization','Show how the product works.'],
    [2811,'Concentration','Explain why other approaches fall short.'],
    [2824,'Camouflage','Draw on the trust behind an existing belief.']
 ]]
};
function examplePanel(l){
 let html='';
 if(special[l.id]){
  const [title,list]=special[l.id];
  html+='<div class="divTitle"><h2>'+title+'</h2></div><div class="principles">'+list.map(([t,title,body],i)=>go(l.id,t,'<strong class="glyph c'+(i%5)+'">'+pad(i+1)+'</strong><span><b>'+esc(title)+'</b><span>'+esc(body)+'</span></span><time>'+ico('play',12)+fmt(t)+'</time>','principle')).join('')+'</div>';
 }
 if(l.stills?.length){
  const titles={'01':'The opening ad, moment by moment','08':'What the viewer sees','09':'One line over a moving image','10':'How the ad makes its case','11':'Two stories about dog walking','12':'What changed in the second cut?','13':'Two answers, two different ads'};
  html+='<div class="divTitle"><h2>'+esc(titles[l.id])+'</h2></div>';
  const shot=(s,i,tag=false)=>{let [t,label,x]=s;const [w,y]=({"01":[437,50],"08":[410,55],"09":[333,50],"10":[455,50],"11":[435,55],"12":[462,55],"13":[537,50]})[l.id];return go(l.id,t,'<span class="crop"><img loading="lazy" src="'+pic(l,t,'story')+'" style="width:'+w+'%;top:'+y+'%;left:'+((.5-x/100)*w+50)+'%" alt="'+esc(label)+'"><span>'+ico('play',12)+fmt(t)+'</span></span>'+(tag?'':'<b>'+esc(label)+'</b>'),'shot')};
  if(l.id==='12'){
   html+='<div class="versus">'+l.stills.map((r,i)=>'<div class="cut">'+shot(r,i,true)+'<div><small>Version 0'+(i+1)+'</small><h3>'+(i?'On-screen text':'Voiceover')+'</h3><p>'+(i?'Almost two minutes. More explanation comes before the first mention of the product.':'About a minute. The product appears around the halfway point.')+'</p>'+stamp(l,i?3090:974)+'</div></div>').join('')+'</div><div class="compare">'+stamp(l,3207)+'<span>Compare the format, duration and product timing.</span></div>';
  }else if(l.id==='13'){
   html+='<div class="survey">'+[[32.7,285,'Why did they buy?','Sunlight woke them too early.','Show waking before the alarm.',532,1],[23,341,'What worried them?','They were unsure the blinds would fit.','Show measuring and installation.',493,0]].map(([percent,t,question,answer,change,play,k],i)=>'<div class="surveyrow c'+i+'"><div><small>'+question+'</small><div class="measurement"><b>'+percent+'%</b>'+stamp(l,t)+'</div><div class="percentbar"><i style="width:'+percent+'%"></i></div><p>'+answer+'</p></div><span class="outcome">'+ico('right',18)+'<b>'+change+'</b></span>'+shot(l.stills[k],k,true)+'</div>').join('')+'</div><div class="compare">'+stamp(l,270)+'<span>The instructor reports these percentages for two separate survey questions.</span></div>';
  }else{
   html+='<div class="strip strip'+l.id+'" style="--cols:'+l.stills.length+'">'+l.stills.map((r,i)=>shot(r,i)).join('')+'</div>';
  }
 }
 if(['03','04','15','16'].includes(l.id))html+='<div class="writeIdea"><div>'+ico('pen',20)+'<b>What, why and how</b></div><button class="link" data-act="concept">Write a concept memo '+ico('next',15)+'</button></div>';
 return html;
}
const memoFields=[
 ['name','Concept name',1265],['avatar','Avatar',1268],['desire','Desire',1269],
 ['type','Type',1270,['Imitation','Ideation','Iteration']],['format','Format',1271,['Video','Image']],['level','Awareness',1273,['Most aware','Product aware','Solution aware','Problem aware','Unaware']],
 ['what','What are we trying to do?',1282,3],['why','Why are we doing it?',1288,3],['how','How are we going to do it?',1289,3],
 ['research','Research and links',1313,3],['batch','Test batch',1363],['result','Ad and test data',1371,3],['learning','What did we learn?',1375,3]
];
function draftForm(){
 const d=S.drafts[S.draft]||{};
 function field([key,label,time,opts]){
  const body=Array.isArray(opts)?'<select data-draft="'+key+'"><option value="">Choose…</option>'+opts.map(o=>'<option '+(o===d[key]?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select>':opts?'<textarea data-draft="'+key+'" rows="'+opts+'">'+esc(d[key]||'')+'</textarea>':'<input type="text" data-draft="'+key+'" value="'+esc(d[key]||'')+'">';
  return '<div class="draftField"><div><label for="draft-'+key+'">'+esc(label)+'</label>'+go(16,time,fmt(time),'miniTime')+'</div>'+body.replace(' data-draft=',' id="draft-'+key+'" data-draft=')+'</div>';
 }
 const first=memoFields.slice(0,6).map(field).join(''),memo=memoFields.slice(6,10).map(field).join(''),results=memoFields.slice(10).map(field).join('');
 return '<div class="draftIntro"><div><h2>My concept memo</h2><p>Use the fields from lesson 16. Each time links to the instructor’s example.</p></div>'+go(16,1261,ico('play',15)+'Watch the walkthrough','btn')+'</div><div class="draftPicker"><select id="whichDraft" aria-label="Choose concept">'+S.drafts.map((v,i)=>'<option value="'+i+'" '+(S.draft===i?'selected':'')+'>'+pad(i+1)+' · '+esc(v.name||'Untitled concept')+'</option>').join('')+'</select><button class="btn primary" data-act="newDraft">New concept</button></div><div class="draftGrid">'+first+'</div><div class="divTitle"><h2>The memo</h2>'+go(3,799,'See lesson 03 '+ico('up',15))+'</div><div class="draftNotes">'+memo+'</div><div class="divTitle"><h2>After the test</h2>'+go(16,1359,'Review learnings '+ico('up',15))+'</div><div class="draftGrid finish">'+results+'</div><div class="endlinks"><small>Saved on this device</small><button class="btn" data-act="exportMemo">'+ico('export',15)+'Export this concept</button></div>';
}
function bindDrafts(){
 const which=$('#whichDraft');if(!which)return;
 which.onchange=()=>{S.draft=+which.value;save();workbook()};
 $$('[data-draft]').forEach(el=>el.oninput=()=>{
  S.drafts[S.draft][el.dataset.draft]=el.value;
  if(el.dataset.draft==='name')which.options[S.draft].textContent=pad(S.draft+1)+' · '+(el.value.trim()||'Untitled concept');
  later();
 });
}
function asMemo(d,i){
 return '## '+pad(i+1)+' · '+(d.name||'Untitled concept')+'\n\nCreative Strategy · Lesson 16 · 21:01\n\n'+memoFields.slice(1).map(([k,label,t])=>'### '+label+' · '+fmt(t)+'\n\n'+(d[k]||'')+'\n\n').join('');
}
function makeDraft(){
 if(Object.values(S.drafts[S.draft]).some(s=>s.trim())){
  S.draft=S.drafts.length;S.drafts.push({});save();workbook();
 }else notify('This concept is ready to fill in.');
 $('#draft-name').focus();
}
function mobileChapters(){
 modal(popupTitle('Chapters')+'<section class="chapters">'+$('.chapterList').outerHTML+'</section>'+$('.rel').outerHTML,'smallDialog phoneChapters',true);
}
