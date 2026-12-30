'use strict';
const statePrefix='skills-atlas.v1.';
const resumeKey='skills-atlas.roadmap.place.v1';
const viewKey='skills-atlas.view.v1';
const datePrefix='skills-atlas.learned-at.v1.';
const notePrefix='skills-atlas.note.v1.';
const sectors=root.children;
const skills=[...nodes.values()].filter(n=>n.type==='Skill');
const leaves=n=>n.type==='Skill'?[n]:n.children.flatMap(leaves);
let noticeTimer;
function notice(message){$('feedback').textContent=message;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('feedback').textContent='',4000)}
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function write(key,value){try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);return true}catch{notice('Allow local storage to save your progress.');return false}}
const state=n=>read(statePrefix+n.id)||'Not started';
const completed=n=>leaves(n).filter(k=>state(k)==='Learned').length;
const badge=n=>element('span','badge '+n.tier,n.tier);
const begun=t=>t.children.some(k=>state(k)!=='Not started');
// One topic per sector and one skill per topic: finish what is started, then Gold, Silver, Bronze.
function nextIn(n){
 const open=n.children.filter(k=>completed(k)<leaves(k).length);
 if(n.type==='Topic')return open.find(k=>state(k)==='Learning')||open[0];
 return open.find(begun)||['Gold','Silver','Bronze'].map(t=>open.find(k=>k.tier===t)).find(Boolean);
}
const hint=n=>state(n)==='Learning'?'Learning':nextIn(n.parent)===n?'Next':'';
const status=n=>element('span','status '+hint(n),hint(n));
let saved={};try{saved=JSON.parse(read(resumeKey)||'{}')||{}}catch{}
const linked=nodes.get(decodeURI(location.hash.slice(1)));
const trail=linked?lineage(linked):[];
let sector=trail.find(n=>n.type==='Sector')||sectors.find(s=>s.id===saved.sector)||sectors[0];
let topic=trail.find(n=>n.type==='Topic')||sector.children.find(t=>t.id===saved.topic)||(saved.topic===null?null:sector.children[0]);
let skill=trail.find(n=>n.type==='Skill')||topic?.children.find(k=>k.id===saved.skill)||null;
let view=read(viewKey)==='wheel'?'wheel':'list';
let restoring=true,scrollTimer;
function remember(){if(restoring)return;write(resumeKey,JSON.stringify({sector:sector.id,topic:topic?.id||null,skill:skill?.id||null,y:scrollY}))}
function renderPreservingFocus(){
 const id=document.activeElement?.dataset?.control;
 render();
 if(id)document.querySelector('[data-control="'+CSS.escape(id)+'"]')?.focus({preventScroll:true});
}
function setLearned(n,on){
 for(const k of leaves(n)){
  const was=state(k)==='Learned';
  if(!write(statePrefix+k.id,on?'Learned':null))break;
  if(!on)write(datePrefix+k.id,null);else if(!was)write(datePrefix+k.id,new Date().toISOString());
 }
 if(on)navigator.storage?.persist?.().catch(()=>{});
 if(n.type==='Skill'){topic=n.parent;skill=n}else{topic=n;skill=null}
 renderPreservingFocus();remember();
}
function check(n){
 const el=document.createElement('input');el.type='checkbox';
 const done=completed(n),total=leaves(n).length;el.checked=done===total;el.indeterminate=done>0&&done<total;
 const title=(n.type==='Topic'?'Mark all skills in ':'Mark ')+n.name+' as learned';
 el.title=title;el.setAttribute('aria-label',title);el.dataset.control='done-'+n.id;
 el.onchange=()=>setLearned(n,el.checked);return el;
}
function lesson(n){
 const details=element('details','lesson'),summary=element('summary','','Study prompt');details.append(summary);
 const prompt=makePrompt(n),pre=element('pre','',prompt),actions=element('div','actions');
 const start=element('a','action primary','Study in ChatGPT');start.target='_blank';start.rel='noopener noreferrer';start.href='https://chatgpt.com/?'+new URLSearchParams({q:prompt});
 const copy=element('button','action','Copy prompt');copy.onclick=async()=>{try{await navigator.clipboard.writeText(prompt);notice('Prompt copied.')}catch{const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);notice('Use Copy to copy the selected prompt.')}};
 actions.append(start,copy);details.append(actions,pre);return details;
}
function chooseSector(next){sector=next;topic=sector.children[0];skill=null;window.scrollTo(0,0);renderPreservingFocus();remember()}
function select(n){
 const anchor=document.querySelector('[data-control="'+CSS.escape(n.id)+'"]');
 const priorY=anchor?.getBoundingClientRect().top;
 if(n.type==='Topic'){topic=n===topic?null:n;skill=null}else{skill=n===skill?null:n}
 renderPreservingFocus();
 const next=document.querySelector('[data-control="'+CSS.escape(n.id)+'"]');
 const panel=$('panel'),box=view==='wheel'&&getComputedStyle(panel).overflowY==='auto'?panel:window;
 if(priorY!==undefined&&next)box.scrollBy(0,next.getBoundingClientRect().top-priorY);
 remember();
}
function practiceBlock(p){
 const box=element('section','technology-practice'),steps=element('ol');
 p.steps.forEach(s=>steps.append(element('li','',s)));
 const ref=element('a','action',p.tool+' documentation');ref.href=p.ref;ref.target='_blank';ref.rel='noopener noreferrer';
 box.append(element('h4','',p.tool+' · hands-on sequence'),element('p','',p.why),steps,element('p','',p.lab),ref);
 return box;
}
function noteField(n){
 const field=element('label','note','My notes'),area=element('textarea');
 area.rows=3;area.placeholder='What did you build? What is still unclear?';area.dataset.control='note-'+n.id;area.value=read(notePrefix+n.id)||'';
 area.oninput=()=>write(notePrefix+n.id,area.value.trim()?area.value:null);
 field.append(area);return field;
}
function topicBody(n){
 const body=element('div','topic-body');body.append(element('p','',n.about));
 if(n.priority)body.append(element('p','',n.priority));
 if(n.ref){const link=element('a','action',n.refLabel||'Official documentation');link.href=n.ref;link.target='_blank';link.rel='noopener noreferrer';body.append(link)}
 if(n.practice)body.append(practiceBlock(n.practice));
 const list=element('div','skills');n.children.forEach(k=>list.append(makeSkill(k)));
 const challenge=element('details','lesson');challenge.append(element('summary','','Practice challenge'),element('p','',n.lab));body.append(list,challenge,lesson(n));return body;
}
function renderPanel(){
 const panel=$('panel'),n=topic||sector,back=element('button','crumb',topic?'‹ '+sector.name:'‹ Whole circle'),line=element('div','panel-title'),meta=element('div','head-meta');
 panel.style.setProperty('--c',sector.color);back.dataset.control='panel-back';
 back.onclick=()=>pick(topic?sector.id:root.id);
 line.append(element('h2','',n.name));if(topic)line.append(check(topic));
 meta.append(badge(n),element('span','',completed(n)+' of '+leaves(n).length+' skills learned'));
 panel.replaceChildren(back,line,meta);
 if(topic){panel.append(topicBody(topic));return}
 panel.append(element('p','',sector.desc),lesson(sector));
 const list=element('div','panel-topics');
 for(const t of sector.children){const b=element('button','',t.name);if(hint(t))b.append(status(t));b.append(badge(t),element('small','',completed(t)+'/'+t.children.length));b.onclick=()=>pick(t.id);list.append(b)}
 panel.append(list);
}
function setView(next){
 if(next===view)return;
 view=next;write(viewKey,view);render();
 if(view==='list'&&topic)document.querySelector('[data-control="'+CSS.escape(topic.id)+'"]')?.scrollIntoView({block:'start'});
 else window.scrollTo(0,0);
 if(view==='wheel')flyTo(root,true);
 remember();
}
function exportProgress(){
 const data={};
 for(const k of skills){const s=read(statePrefix+k.id),learnedAt=read(datePrefix+k.id),note=read(notePrefix+k.id);if(s||note)data[k.id]={...(s&&{state:s}),...(learnedAt&&{learnedAt}),...(note&&{note})}}
 const link=element('a'),d=new Date(),day=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(v=>String(v).padStart(2,'0')).join('-');
 link.href=URL.createObjectURL(new Blob([JSON.stringify({app:'skills-atlas',version:1,exportedAt:d.toISOString(),skills:data},null,2)],{type:'application/json'}));
 link.download='skills-atlas-progress-'+day+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000);
 notice('Exported '+Object.keys(data).length+' skills.');
}
// Importing only adds: it never lowers a status or removes a note.
function mergeProgress(file){
 if(file?.app!=='skills-atlas'||typeof file.skills!=='object'||!file.skills)throw new Error('format');
 const rank={'Not started':0,Learning:1,Learned:2};let used=0,skipped=0;
 for(const [id,v] of Object.entries(file.skills)){
  const n=nodes.get(id);if(n?.type!=='Skill'||!v||typeof v!=='object'){skipped++;continue}
  used++;
  if(Object.hasOwn(rank,v.state)&&rank[v.state]>rank[state(n)]&&!write(statePrefix+id,v.state))break;
  if(state(n)==='Learned'&&typeof v.learnedAt==='string'&&!isNaN(Date.parse(v.learnedAt))&&!read(datePrefix+id))write(datePrefix+id,v.learnedAt);
  if(typeof v.note==='string'&&v.note.trim()){const mine=read(notePrefix+id)||'';if(!mine.includes(v.note))write(notePrefix+id,mine?mine+'\n\n'+v.note:v.note)}
 }
 return {used,skipped};
}
async function importProgress(input){
 const file=input.files[0];input.value='';if(!file)return;
 try{const {used,skipped}=mergeProgress(JSON.parse(await file.text()));render();notice('Imported '+used+' skills.'+(skipped?' Skipped '+skipped+' unknown.':''))}
 catch{notice('This file is not a Skills Atlas export.')}
}
function makeSkill(n){
 const wrap=element('div'),row=element('div','skill-line'+(state(n)==='Learned'?' complete':''));
 const label=n.practice&&!n.name.includes(n.practice.tool)?n.name+' · '+n.practice.tool:n.name;
 const button=element('button','skill-name',label);button.dataset.control=n.id;button.setAttribute('aria-expanded',String(n===skill));button.onclick=()=>select(n);
 row.append(check(n),button);if(hint(n))row.append(status(n));row.append(badge(n));wrap.append(row);
 if(n!==skill)return wrap;
 const panel=element('div','skill-detail');panel.append(element('p','',n.about),element('h4','','What it covers'));
 const list=element('ul');n.concepts.forEach(c=>list.append(element('li','',c)));panel.append(list,element('h4','','Learning goal'),element('p','',n.desc));
 if(state(n)!=='Learned'){
  const b=element('button','action',state(n)==='Learning'?'In progress':'Mark in progress');b.dataset.control='learning-'+n.id;b.setAttribute('aria-pressed',String(state(n)==='Learning'));
  b.onclick=()=>{write(statePrefix+n.id,state(n)==='Learning'?null:'Learning');renderPreservingFocus();remember()};panel.append(b);
 }
 const when=state(n)==='Learned'&&read(datePrefix+n.id);
 if(when)panel.append(element('p','learned-on','Learned on '+new Date(when).toLocaleDateString('en',{day:'numeric',month:'long',year:'numeric'})));
 if(n.practice)panel.append(practiceBlock(n.practice));
 panel.append(lesson(n),noteField(n));wrap.append(panel);return wrap;
}
function render(){
 const count=skills.filter(k=>state(k)==='Learned').length;$('globalCount').textContent=count+' / '+skills.length+' learned';$('globalMeter').max=skills.length;$('globalMeter').value=count;
 document.body.dataset.view=view;
 for(const b of document.querySelectorAll('[data-view-button]'))b.setAttribute('aria-pressed',String(b.dataset.viewButton===view));
 if(view==='wheel'){$('timeline').replaceChildren();$('sectionHead').replaceChildren();renderPanel();paintWheel();return}
 $('panel').replaceChildren();
 const nav=$('sectors');nav.replaceChildren();
 for(const s of sectors){
  const button=element('button','sector',s.short);button.dataset.control=s.id;button.style.setProperty('--c',s.color);button.setAttribute('aria-current',String(s===sector));button.onclick=()=>chooseSector(s);
  button.append(element('small','',s.tier+' · '+completed(s)+'/'+leaves(s).length+' learned'));nav.append(button);
 }
 $('route').style.setProperty('--c',sector.color);
 const meta=element('div','head-meta');meta.append(badge(sector),element('span','',sector.children.length+' topics · '+completed(sector)+' of '+leaves(sector).length+' skills learned'));
 $('sectionHead').replaceChildren(meta,element('h1','',sector.name),element('p','',sector.desc),lesson(sector));
 const stops=$('timeline');stops.replaceChildren();
 sector.children.forEach((n,i)=>{
  const done=completed(n),total=n.children.length;
  const stop=element('article','stop'+(done===total?' done':'')),station=element('div','station'),line=element('div','topic-line');
  const toggle=element('button','topic-toggle');toggle.dataset.control=n.id;toggle.setAttribute('aria-expanded',String(n===topic));toggle.onclick=()=>select(n);
  const meta=element('span','topic-meta');meta.append(badge(n));if(hint(n))meta.append(status(n));meta.append(element('span','',done+' / '+total+' learned'));toggle.append(element('span','topic-title',n.name),meta);
  const tools=[n,...n.children].filter(k=>k.practice).map(k=>k.practice.tool);
  if(tools.length)toggle.append(element('small','tech-list',tools.join(' · ')));
  line.append(toggle,check(n));station.append(line);
  if(n===topic)station.append(topicBody(n));
  stop.append(element('span','milestone',done===total?'✓':String(i+1)),station);stops.append(stop);
 });
}
render();
history.scrollRestoration='manual';
requestAnimationFrame(()=>{window.scrollTo(0,linked?0:Math.max(0,Number(saved.y)||0));restoring=false});
addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(remember,150)},{passive:true});
addEventListener('pagehide',remember);
document.addEventListener('visibilitychange',()=>{if(document.hidden)remember()});
addEventListener('storage',e=>{if(e.key===null||e.key.startsWith(statePrefix)||e.key.startsWith(datePrefix))renderPreservingFocus()});
for(const b of document.querySelectorAll('[data-view-button]'))b.onclick=()=>setView(b.dataset.viewButton);
$('exportProgress').onclick=()=>{$('dataMenu').open=false;exportProgress()};
$('importProgress').onclick=()=>{$('dataMenu').open=false;$('importFile').click()};
$('importFile').onchange=e=>importProgress(e.target);
addEventListener('click',e=>{if(!$('dataMenu').contains(e.target))$('dataMenu').open=false});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))(async()=>{
 let accepted=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(accepted)location.reload()});
 try{
  const reg=await navigator.serviceWorker.register('./sw.js');
  const offer=()=>{if(!reg.waiting||!navigator.serviceWorker.controller)return;$('update').hidden=false;$('updateNow').onclick=()=>{accepted=true;reg.waiting?.postMessage('activate')}};
  offer();
  reg.addEventListener('updatefound',()=>{const next=reg.installing;next?.addEventListener('statechange',()=>{if(next.state==='installed')offer()})});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})});
 }catch{notice('Offline mode is unavailable. Reload the page to try again.')}
})();
