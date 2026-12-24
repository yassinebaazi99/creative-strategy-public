'use strict';
// The plan is an independent workbook. Lesson completion, quiz attempts and
// campaign work represent different things and never mark one another done.
const xpSteps=EXECUTION.steps;
const xpPhase=i=>Math.floor(i/3);
const xpNumber=i=>String(i+1).padStart(2,'0');
const xpTitle=i=>EXECUTION.phases[xpPhase(i)];
const xpKey=(s,g)=>s.key+'.'+g.key;
let xpIndex=-1;

function xpBlank(name){
  return {name,checks:{},include:{},notes:{},path:[]};
}
function xpActive(){
  if(!S.execution?.projects?.length)S.execution={current:0,projects:[xpBlank('My first campaign')]};
  return S.execution.projects[S.execution.current];
}
function xpCount(project,step){
  const counts={done:0,total:0};
  for(const s of step?[step]:xpSteps){
    for(const g of s.groups){
      const k=xpKey(s,g);
      if(g.condition&&!project.include[k])continue;
      g.tasks.forEach((task,i)=>{
        ++counts.total;
        if(project.checks[k+'.'+i])++counts.done;
      });
    }
  }
  return counts;
}
function xpMetrics(project){
  const counts=xpSteps.map(s=>xpCount(project,s));
  return {...xpCount(project),counts,next:counts.findIndex(c=>c.done<c.total)};
}
function xpBadge(i,c){
  const completed=c.done===c.total;
  return `<span class="xpNum ${completed?'xpDone':''}" data-xbadge="${i}">${completed?ico('check',16):xpNumber(i)}</span>`;
}
function xpMeter(p){
  return `<span class="xpMeter" role="progressbar" aria-label="Checklist progress" aria-valuemin="0" aria-valuemax="${p.total}" aria-valuenow="${p.done}"><i style="width:${100*p.done/p.total}%"></i></span>`;
}
function xpToolbar(project){
  const x=S.execution;
  return `<div class="xpTools">
    <div class="xpSwitch">${ico('work',16)}<select id="xpProject" aria-label="Current plan">${x.projects.map((p,i)=>`<option value="${i}" ${p===project?'selected':''}>${esc(p.name)}</option>`).join('')}</select>
    <button data-xcmd="rename" title="Rename plan" aria-label="Rename plan">${ico('pen',15)}</button></div>
    <button class="btn" data-xcmd="create">${ico('plus',16)} New plan</button>
    <button class="btn" data-xcmd="export" title="Export current checklist and notes">${ico('export',16)} Export</button>
  </div>`;
}
function xpFilm(s,extra=''){
  const [id,t]=s.anchor, l=by(id);
  return `<button class="xpFilm ${extra}" data-open="${+id}" data-t="${t}" title="${esc(ref(l)+' · '+l.title)}" aria-label="Open ${esc(l.title)} at ${fmt(t)}">
    <img alt="" src="${pic(l,s.still)}"><span>${ico('play',12)} ${fmt(t)}</span></button>`;
}
function xpOverview(project){
  const {done,total,next,counts}=xpMetrics(project);
  const actions=next<0?'Review results':done?'Continue':'Start here';
  const current=next<0?10:next;
  const stages=EXECUTION.phases.map((phase,j)=>{
    const first=j*3;
    const cover=xpSteps[first+[2,1,0,0][j]];
    return `<section class="xpPhase xpTone${j}" aria-label="${phase}">
      <h2>${ico(['search','target','layers','chart'][j],19)}${phase}${j<3?ico('right',18):ico('turn',18)}</h2>
      ${xpFilm(cover)}
      <ol start="${first+1}">${xpSteps.slice(first,first+3).map((s,n)=>{
        const i=first+n,c=counts[i];
        return `<li><button class="xpNode ${next===i?'xpNext':''}" data-xs="${i}">
          ${xpBadge(i,c)}
          <span><b>${esc(s.title)}</b><small>${esc(s.output)}</small></span>
          <span class="xpFraction" aria-label="${c.done} of ${c.total} actions checked">${c.done}/${c.total}</span>
        </button></li>`;
      }).join('')}</ol>
    </section>`;
  }).join('');
  return `<div class="xp xpOverview">
    <div class="xpHead">
      <div><div class="xpKicker">Ad Creative Program <span>+</span> Evolve</div>
        <h1>Execution plan</h1>
      </div>
      ${xpToolbar(project)}
    </div>
    <div class="xpSummary">
      <div class="xpSummaryText"><b>${next<0?'All selected actions complete':(done?'Next':'Start')+' · '+xpSteps[current].title}</b>
        <p>${next<0?'Return to your results or start a new plan.':xpSteps[current].intro}</p>
      </div>
      <div class="xpBar"><b>${done} <span>of ${total} actions</span></b>${xpMeter({done,total})}</div>
      <button class="btn primary" data-xs="${current}">${actions} ${ico('next',17)}</button>
    </div>
    <div class="xpPhases">${stages}</div>
    <div class="xpLoop">${ico('undo',19)}<b>What did the last test change?</b>
      <button data-xs="2">Customer research ${ico('up',14)}</button>
      <button data-xs="5">Next concept ${ico('up',14)}</button>
      <button data-xs="10">Review the evidence ${ico('up',14)}</button>
      ${go(4,by(4).chapters[7][0],ico('play',12)+' Open the review','xpReplay')}
    </div>
    <footer>Choose a numbered step to work through the checklist. Timestamps open the lesson reader. Add your own video for local playback. Optional sections only count when selected. Your plans stay on this device.</footer>
  </div>`;
}
function xpRail(project){
  const {counts,done,total}=xpMetrics(project);
  return `<aside class="xpRail" aria-label="Plan steps">
    <button class="xpBack" data-xs="-1">${ico('back',16)} Execution plan</button>
    <div class="xpProjectName">${esc(project.name)}</div>
    <div class="xpRailMeter">${xpMeter({done,total})}<small>${done}/${total}</small></div>
    ${xpSteps.map((s,i)=>`${i%3===0?'<h3>'+xpTitle(i)+'</h3>':''}
      <button class="xpRailLink xpTone${xpPhase(i)}" data-xs="${i}" ${i===xpIndex?'aria-current="step"':''}>
        ${xpBadge(i,counts[i])}<span>${esc(s.title)}</span>
      </button>`).join('')}
  </aside>`;
}
function xpSource([id,t]){
  const l=by(id), j=shelfOf(l.g), heading=shelfNames[j]+' · '+ref(l)+' · '+l.title;
  const ch=l.chapters.find(c=>c[0]===t);
  const detail=heading+(ch?' · '+ch[1]:'')+' · '+fmt(t);
  return `<button class="xpSource" data-open="${+id}" data-t="${t}" aria-label="Open ${esc(detail)}" title="${esc(detail)}">
    <span class="xpTime">${ico('play',11)} <time>${fmt(t)}</time></span>
    <span class="xpFrom xpCourse${j}">${['Ad Creative','Evolve','Evolve Copy'][j]} · ${esc(l.num)}</span>
    <span class="xpLessonName">${esc(l.title)}${ch?' <span>· '+esc(ch[1])+'</span>':''}</span>
  </button>`;
}
function xpFile(id){
  const doc=fileBy(id);
  return `<button class="xpFile" data-file="${id}">${ico('files',15)} <b>${doc.page?'Course page':esc(doc.ext.toUpperCase())}</b> ${esc(doc.title)}</button>`;
}
function xpTask(project,task,k){
  return `<div class="xpTask">
    <label><input type="checkbox" data-xcheck="${k}" ${project.checks[k]?'checked':''}><span>${esc(task.title)}</span></label>
    <div class="xpEvidence"><p>${esc(task.note)}</p>
      <div class="xpSources">${task.refs.map(xpSource).join('')}${task.docs.map(xpFile).join('')}</div>
    </div>
  </div>`;
}
function xpTable(key){
  const data=EXECUTION.maps[key];
  if(!data)return '';
  return `<div class="xpTable"><h4>${esc(data.title)}</h4>
    ${data.rows.map(([name,from,to,source])=>`<button data-open="${+source[0]}" data-t="${source[1]}" title="Open ${esc(by(source[0]).title)}">
      <b>${esc(name)}</b><span>${esc(from)}</span>${ico('right',15)}<span>${esc(to)}</span>
      <time>${ico('play',11)} ${fmt(source[1])}</time></button>`).join('')}
  </div>`;
}

function xpTrace(project){
  let key='start';
  const past=[];
  for(const label of project.path){
    const [question,,refs,options]=EXECUTION.tree[key];
    if(!Object.hasOwn(options,label))break;
    past.push({question,refs,label});
    key=options[label];
  }
  return {past,node:EXECUTION.tree[key],key};
}
function xpTree(project){
  const {past,node:[question,detail,refs,options],key}=xpTrace(project);
  const last=!Object.keys(options).length;
  return `<section class="xpTree" id="xpTree" data-node="${key}" aria-label="Evolve decision tree">
    <div class="xpTreeHead">${ico('network',18)} Evolve · Scaling decision tree
      ${past.length?'<button data-xrewind="0">Start over</button>':''}
    </div>
    ${past.length?`<ol>${past.map(({question,label},i)=>`<li><button data-xrewind="${i}" title="Revisit this answer"><span>${esc(question)}</span><b>${esc(label)} ${ico('edit',13)}</b></button></li>`).join('')}</ol>`:''}
    <div class="xpBranch ${last?'xpOutcome':''}" tabindex="-1" aria-live="polite">
      ${last?'<div class="xpKicker">Course example</div>':''}
      <h3>${esc(question)}</h3><p>${esc(detail)}</p>
      <div class="xpSources">${refs.map(xpSource).join('')}</div>
      ${last?`<button class="btn" data-xjump="decision" data-xrecord="yes">Record my decision ${ico('down',15)}</button>`:
        `<div class="xpChoices">${Object.keys(options).map(label=>`<button class="btn" data-xanswer="${esc(label)}">${esc(label)} ${ico('right',15)}</button>`).join('')}</div>`}
    </div>
  </section>`;
}
function xpGroup(project,s,g,i){
  const k=xpKey(s,g),enabled=!g.condition||project.include[k],n=g.tasks.length;
  const checked=g.tasks.filter((a,j)=>project.checks[k+'.'+j]).length;
  return `<section class="xpGroup ${enabled?'':'xpOff'}" id="xg-${g.key}" data-xgroup="${k}">
    <div class="xpGHead"><div>${g.condition?`<div class="xpWhen">Optional · ${esc(g.condition)}</div>`:''}
      <h2>${esc(g.name)} ${enabled?`<span data-xcount>${checked}/${n}</span>`:''}</h2>
    </div>${g.condition?`<label class="xpOpt"><input type="checkbox" data-xinclude="${k}" ${enabled?'checked':''}>Include<span> in plan</span></label>`:''}</div>
    ${enabled?`<div class="xpWork">
      <div class="xpTasks">${g.key==='decision'?xpTree(project):''}
        ${g.tasks.map((task,j)=>xpTask(project,task,k+'.'+j)).join('')}
        ${xpTable(g.key)}
      </div>
      <label class="xpNote"> <b>${ico('pen',15)} My notes</b>
        <span>${esc(g.prompt)}</span>
        <textarea data-xnote="${k}" rows="6" placeholder="Write here…">${esc(project.notes[k])}</textarea>
        <small>Saved on this device</small>
      </label>
    </div>`:''}
  </section>`;
}
function xpDetail(project){
  const i=xpIndex,s=xpSteps[i],c=xpCount(project,s);
  const core=s.groups.filter(g=>!g.condition||project.include[xpKey(s,g)]);
  return `<div class="xp xpDetail xpTone${xpPhase(i)}">
    ${xpRail(project)}
    <article class="xpBody">
      <div class="xpSubhead">
        <button class="xpBack" data-xs="-1">${ico('back',16)} All steps</button>
        <span class="xpKicker">${xpTitle(i)} · Step ${xpNumber(i)} of 12</span>
        <button class="xpExport" data-xcmd="export">${ico('export',15)} Export plan</button>
      </div>
      <div class="xpIntro"><div><h1>${esc(s.title)}</h1><p>${esc(s.intro)}</p>
        <span class="xpOutput">${ico(s.icon,16)} ${esc(s.output)}</span></div>
        ${xpFilm(s,'xpCover')}</div>
      <div class="xpProgress" aria-live="polite">${xpMeter(c)}<span>${c.done} of ${c.total} checked</span></div>
      <div class="xpPath">${core.map(g=>`<button data-xjump="${g.key}">${esc(g.name)}</button>`).join(ico('right',14))}</div>
      ${s.groups.map((g,j)=>xpGroup(project,s,g,j)).join('')}
      ${xpRelated(s)}
      <div class="xpEnd">
        <button class="btn" data-xs="${i-1}">${ico('left',15)} ${i?'Previous step':'All steps'}</button>
        <button class="btn primary" data-xs="${i===11?-1:i+1}">${i===11?'Review plan':xpNumber(i+1)+' · '+esc(xpSteps[i+1].title)} ${ico('next',15)}</button>
      </div>
      ${i===11?`<div class="xpLoop">${ico('undo',18)} <b>Return to</b>
        <button data-xs="2">Research</button><button data-xs="5">Next concept</button>
        <button data-xs="9">Launch setup</button><button data-xcmd="create">New plan ${ico('plus',14)}</button></div>`:''}
    </article>
  </div>`;
}
function renderPlan(){
  const project=xpActive();
  area.innerHTML=xpIndex<0?xpOverview(project):xpDetail(project);
  if(xpIndex>=0){
    const rail=$('.xpRail'), active=$('[aria-current="step"]',rail);
    if(active.offsetTop+active.offsetHeight>rail.clientHeight)rail.scrollTop=active.offsetTop-rail.clientHeight/2;
  }
}
function xpRefresh(){
  const project=xpActive(),c=xpCount(project,xpSteps[xpIndex]);
  $('.xpProgress').innerHTML=xpMeter(c)+`<span>${c.done} of ${c.total} checked</span>`;
  const rail=$('.xpRail'),top=rail.scrollTop;
  rail.outerHTML=xpRail(project);$('.xpRail').scrollTop=top;
  for(const block of $$('.xpGroup:not(.xpOff)')){
    $('[data-xcount]',block).textContent=$$('[data-xcheck]:checked',block).length+'/'+$$('[data-xcheck]',block).length;
  }
}
function xpOpen(i){
  xpIndex=i;
  returnRoute=null;
  navigate('plan');
  area.focus({preventScroll:true});
}
function xpName(create){
  const p=xpActive();
  modal(popupTitle(create?'New plan':'Rename plan')+`
    <form id="xpName">
      <label>Plan name<input maxlength="90" required name="title" value="${create?'':esc(p.name)}" placeholder="Product or campaign"></label>
      ${create?`<label class="xpClone"><input type="checkbox" name="carry"> Copy my notes from “${esc(p.name)}”</label>
        <p>All checks and decisions start fresh. The existing plan stays saved.</p>`:''}
      <button class="btn primary" type="submit">${create?'Create plan':'Save name'}</button>
    </form>`,'xpDialog');
  const form=$('#xpName');
  form.elements.title.focus();
  form.onsubmit=e=>{
    e.preventDefault();
    const name=form.elements.title.value.trim();
    if(!name){form.elements.title.focus();return}
    if(S.execution.projects.some(other=>(create||other!==p)&&other.name.toLowerCase()===name.toLowerCase())){
      form.elements.title.setCustomValidity('Choose a different plan name.');
      form.elements.title.reportValidity();
      form.elements.title.oninput=()=>form.elements.title.setCustomValidity('');
      return;
    }
    if(create){
      const other=xpBlank(name);
      if(form.elements.carry.checked){other.notes={...p.notes};other.include={...p.include}}
      S.execution.current=S.execution.projects.push(other)-1;
    }else p.name=name;
    save();pop.close();xpOpen(-1);
  };
}
function planEvent(d){
  if(d.xlesson!==undefined){
    const i=+d.xlesson,s=xpSteps[i],g=d.xsection;
    const other=/^\d+$/.test(g);
    if(other){xpStudyOpen.add(s.key+'.more');xpStudyOpen.add(s.key+'.'+g)}
    xpOpen(i);
    (other?$('[data-study="'+s.key+'.'+g+'"]'):$('#xg-'+g))?.scrollIntoView({block:'start'});
    return true;
  }
  if(d.page==='plan'){xpOpen(-1);return true}
  if(page!=='plan')return false;
  if(d.xs!==undefined){xpOpen(+d.xs);return true}
  if(d.xcmd){
    if(d.xcmd==='export')download('Creative Strategy plan.md',planReport(xpActive()));
    else xpName(d.xcmd==='create');
    return true;
  }
  if(d.xjump){
    const target=$('#xg-'+d.xjump);
    if(d.xrecord){
      const note=$('[data-xnote]',target);
      note.scrollIntoView({block:'center'});note.focus({preventScroll:true});
    }else target?.scrollIntoView({block:'start'});
    return true;
  }
  if(d.xrewind!==undefined||d.xanswer){
    const p=xpActive();
    if(d.xrewind!==undefined)p.path.length=+d.xrewind;
    else if(Object.hasOwn(xpTrace(p).node[3],d.xanswer))p.path.push(d.xanswer);
    save();$('#xpTree').outerHTML=xpTree(p);
    const branch=$('.xpBranch');
    branch.focus({preventScroll:true});branch.scrollIntoView({block:'nearest'});
    return true;
  }
  return false;
}
document.addEventListener('change',e=>{
  const el=e.target,d=el.dataset;
  if(el.id==='xpProject'){
    S.execution.current=+el.value;save();xpOpen(-1);
  }else if(d.xcheck){
    xpActive().checks[d.xcheck]=el.checked;save();xpRefresh();
  }else if(d.xinclude){
    const before=el.getBoundingClientRect().top;
    xpActive().include[d.xinclude]=el.checked;save();renderPlan();
    const box=$('[data-xinclude="'+d.xinclude+'"]');
    area.scrollTop+=box.getBoundingClientRect().top-before;box.focus({preventScroll:true});
  }
});
document.addEventListener('input',e=>{
  const k=e.target.dataset.xnote;
  if(k){xpActive().notes[k]=e.target.value;later()}
});
function planReport(project){
  const c=xpCount(project);
  let lines=['# Execution plan · '+project.name,'Ad Creative Program + Evolve',c.done+' of '+c.total+' actions checked'];
  for(const [i,s] of xpSteps.entries()){
    lines.push('## '+xpNumber(i)+' · '+s.title,s.intro,'Output · '+s.output);
    for(const g of s.groups){
      const k=xpKey(s,g),included=!g.condition||project.include[k];
      lines.push('### '+g.name+(included?'':' (not selected)'));
      if(g.condition)lines.push('Optional · '+g.condition);
      if(included){
        for(const [j,a] of g.tasks.entries()){
          const refs=a.refs.map(([lid,t])=>ref(by(lid))+' · '+by(lid).title+' · '+fmt(t));
          refs.push(...a.docs.map(id=>fileBy(id).title));
          lines.push('- ['+(project.checks[k+'.'+j]?'x':' ')+'] **'+a.title+'**  \n  '+a.note+'  \n  '+refs.join('  \n  '));
        }
        if(g.key==='decision'&&project.path.length){
          const {past,node}=xpTrace(project);
          lines.push('#### My path through the Evolve example',...past.map(v=>v.question+' → '+v.label),
            node[0]+' '+node[1]+' ('+node[2].map(([id,t])=>ref(by(id))+' · '+fmt(t)).join(', ')+')');
        }
      }
      if(project.notes[k])lines.push('**My notes**\n\n'+project.notes[k]);
    }
  }
  return lines.join('\n\n')+'\n\n';
}
function allPlanReports(){
  return S.execution?.projects?.map(planReport).join('\n')||'';
}

// Extra recordings give context, but never count towards campaign completion.
const xpStudyOpen=new Set();
function xpRelated(s){
  if(!s.related.length)return '';
  const total=s.related.reduce((n,group)=>n+group.refs.length,0);
  const details=(id,label,body)=>`<details data-study="${s.key+'.'+id}" ${xpStudyOpen.has(s.key+'.'+id)?'open':''}><summary>${ico('right',15)}${esc(label)}</summary>${body}</details>`;
  const groups=s.related.map((group,i)=>details(i,group.title+' · '+group.refs.length,group.refs.map(xpSource).join(''))).join('');
  return `<div class="xpExtra">${details('more','Further study · '+total+' '+(total===1?'recording':'recordings'),groups)}</div>`;
}
document.addEventListener('toggle',e=>{
  const id=e.target.dataset?.study;
  if(id&&e.target.isConnected){
    if(e.target.open)xpStudyOpen.add(id);
    else xpStudyOpen.delete(id);
  }
},true);
function xpInPlan(l){
  const matches=xpSteps.flatMap((s,i)=>{
    const g=s.groups.find(g=>g.tasks.some(a=>a.refs.some(([id])=>id===l.id)));
    const other=s.related.findIndex(z=>z.refs.some(([id])=>id===l.id));
    if(!g&&other<0)return [];
    return [`<button data-xlesson="${i}" data-xsection="${g?g.key:other}">${xpNumber(i)} · ${esc(s.title)} ${ico('up',13)}</button>`];
  });
  return matches.length?`<div class="xpInPlan"><b>${ico('network',16)} Execution plan</b>${matches.join('')}</div>`:'';
}

