'use strict';
// Circular map of the atlas. Uses the state and actions declared in studio.js.
const TAU=Math.PI*2;
const ring={hub:135,inner:165,outer:925,arc:940,band:955,edge:1050};
const wheel={x:0,y:0,k:.3,w:0,h:0,target:null,frame:0,cells:new Map(),slices:new Map(),built:false};
// Used only while a circle is too small for the full topic name.
const shortNames={
 'Programming & Git':'Code & Git','Distributed systems':'Distrib. systems','Software architecture':'Software design','Performance engineering':'Load & latency','APIs & integrations':'APIs & webhooks',
 'Frontend & accessibility':'Frontend & a11y','Cloud & infrastructure':'Cloud','Containers & orchestration':'Containers','CI/CD & release engineering':'CI/CD & releases',
 'Infrastructure as code & platforms':'IaC & platforms','Observability & SRE':'SRE & alerts','Capacity, cost & physical infrastructure':'Capacity & cost',
 'Identity & access management':'Identity & access','Cryptography & secrets':'Crypto & secrets','Infrastructure defense & detection':'Defense & detection','Privacy engineering':'Privacy','Abuse prevention':'Abuse & fraud',
 'Data quality & experimentation':'Data quality & tests','Elasticsearch':'Elastic','AI infrastructure':'AI serving','Marketplaces & ad systems':'Markets & ads',
 'Scientific computing & geospatial':'Science & geo','Monolith to microservices migration':'Monolith to services','Extracting authentication from a monolith':'Auth out of a monolith'
};
function svg(tag,attrs={},text){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(text)e.textContent=text;return e}
const at=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
function ringPath(r0,r1,a0,a1){
 const big=a1-a0>Math.PI?1:0,p=(r,a)=>at(r,a).map(v=>v.toFixed(1)).join(' ');
 return `M${p(r0,a0)}L${p(r1,a0)}A${r1} ${r1} 0 ${big} 1 ${p(r1,a1)}L${p(r0,a1)}A${r0} ${r0} 0 ${big} 0 ${p(r0,a0)}Z`;
}
function wrap(name,max){
 const lines=[];
 for(const word of name.split(' ')){const last=lines.length-1;if(last>=0&&(lines[last]+' '+word).length<=max)lines[last]+=' '+word;else lines.push(word)}
 return lines;
}
function label(lines,cls){
 const t=svg('text',{class:cls,'text-anchor':'middle'});
 lines.forEach((l,i)=>t.append(svg('tspan',{x:0,dy:i?'1.13em':0},l)));return t;
}
// Medals, plates and captions are drawn in screen pixels and scaled as a group.
const metal={Gold:1,Silver:.65,Bronze:.35};
function setPlates(g,...words){
 words=words.filter(Boolean);const key=words.join();if(g.dataset.key===key)return;
 g.dataset.key=key;g.replaceChildren();
 const widths=words.map(t=>t.length*7.2+13);let x=-widths.reduce((a,b)=>a+b+2)/2;
 words.forEach((t,i)=>{const p=svg('g',{class:'plate '+t,transform:`translate(${x+widths[i]/2})`});p.append(svg('rect',{x:-widths[i]/2,y:-10,width:widths[i],height:20,rx:5}),svg('text',{'text-anchor':'middle',y:4.5},t));g.append(p);x+=widths[i]+2});
}
function medal(tier,number){
 const g=svg('g',{class:'medal'}),r=22-6*metal[tier];
 g.append(svg('circle',{class:'coin',r:24}),svg('circle',{class:'face',r}),svg('path',{class:'half',d:`M${-r} 0A${r} ${r} 0 0 0 ${r} 0Z`}),svg('text',{class:'number','text-anchor':'middle',y:7},String(number)),svg('text',{class:'letter','text-anchor':'middle',y:9.5},tier[0]),svg('path',{class:'tick',d:'M-8 .5L-2.5 6.5L8.5 -6'}));
 return g;
}
// Spread topics evenly inside a slice, then give each the largest circle that fits.
function placeTopics(count,a0,a1){
 const span=a1-a0,edge=(x,y)=>{const r=Math.hypot(x,y),a=((Math.atan2(y,x)-a0)%TAU+TAU)%TAU;return a>span?-1:Math.min(r-ring.inner,ring.outer-r,r*Math.sin(Math.min(a,Math.PI/2)),r*Math.sin(Math.min(span-a,Math.PI/2)))};
 const free=[];
 for(let x=-ring.outer;x<=ring.outer;x+=20)for(let y=-ring.outer;y<=ring.outer;y+=20){const d=edge(x,y);if(d>45)free.push([x,y,d])}
 const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 let spots=[free.reduce((a,b)=>b[2]>a[2]?b:a)];
 while(spots.length<count)spots.push(free.reduce((best,p)=>{const d=Math.min(...spots.map(q=>dist(p,q)));return d>best.d?{p,d}:best},{d:-1}).p);
 for(let pass=0;pass<30;pass++){
  const sums=spots.map(()=>[0,0,0]);
  for(const p of free){let b=0,bd=Infinity;spots.forEach((q,i)=>{const d=dist(p,q);if(d<bd){bd=d;b=i}});sums[b][0]+=p[0];sums[b][1]+=p[1];sums[b][2]++}
  spots=sums.map((s,i)=>s[2]?[s[0]/s[2],s[1]/s[2]]:spots[i]);
 }
 // Nudge each spot toward more room.
 const room=(p,i)=>Math.min(edge(p[0],p[1]),...spots.map((q,j)=>j===i?Infinity:dist(p,q)/2));
 for(let step=24;step>2;step*=.8)for(let i=0;i<spots.length;i++)for(let t=0;t<8;t++){
  const [dx,dy]=at(step,t*TAU/8),p=[spots[i][0]+dx,spots[i][1]+dy];if(room(p,i)>room(spots[i],i))spots[i]=p;
 }
 return spots.map((p,i)=>({x:p[0],y:p[1],r:Math.min(room(p,i)-9,135)})).sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y));
}
function buildWheel(){
 const world=$('world'),defs=svg('defs'),plates=svg('g',{class:'plates'});world.replaceChildren(defs);
 let angle=-Math.PI/2;
 for(const s of sectors){
  const a0=angle,a1=angle+TAU*leaves(s).length/skills.length,mid=(a0+a1)/2;angle=a1;
  const g=svg('g',{class:'slice','data-id':s.id,role:'button',tabindex:0}),flip=Math.sin(mid)>0;
  g.style.setProperty('--c',s.color);
  const r=(ring.band+ring.edge)/2,from=at(r,flip?a1:a0),to=at(r,flip?a0:a1),big=a1-a0>Math.PI?1:0,id='rim-'+slug(s.short);
  defs.append(svg('path',{id,d:`M${from}A${r} ${r} 0 ${big} ${flip?0:1} ${to}`}));
  const text=svg('text',{class:'rim-label','text-anchor':'middle'}),path=svg('textPath',{href:'#'+id,startOffset:'50%'});path.append(svg('tspan',{dy:'.35em'},s.short));text.append(path);
  const done=svg('path',{class:'rim-progress'});
  g.append(svg('path',{class:'ground',d:ringPath(ring.inner-15,ring.outer+15,a0,a1)}),svg('path',{class:'band',d:ringPath(ring.band,ring.edge,a0,a1)}),done,text);
  world.append(g);wheel.slices.set(s.id,{g,a0,a1,done});
  placeTopics(s.children.length,a0,a1).forEach((spot,i)=>{
   const n=s.children[i],cell=svg('g',{class:'cell','data-id':n.id,role:'button',tabindex:0,transform:`translate(${spot.x} ${spot.y})`});
   cell.style.setProperty('--c',s.color);cell.classList.add('tier-'+n.tier);
   const titles=[n.name,shortNames[n.name]].filter(Boolean).map(name=>{
    const lines=wrap(name,Math.max(11,...name.split(' ').map(w=>w.length)));
    return {el:label(lines,'cell-title'),rows:lines.length};
   });
   // Even counts start half a step later, which keeps the bottom of the rim free for the plate.
   const total=n.children.length,step=TAU/total,first=-Math.PI/2+(total%2?0:step/2),path=svg('g',{class:'path'}),R=spot.r*.655;
   const arc=(from,to)=>`M${at(R,first+from*step)}A${R} ${R} 0 ${(to-from)*step>Math.PI?1:0} 1 ${at(R,first+to*step)}`,walked=svg('path',{class:'walked'});
   path.append(svg('path',{class:'orbit',d:arc(0,total-1)}),walked);
   const plate=svg('g'),stand=svg('g',{transform:`translate(${spot.x} ${spot.y})`}),count=svg('text',{class:'cell-count','text-anchor':'middle'}),rail=svg('circle',{class:'rail'});
   cell.append(svg('title',{},n.name+' ('+n.tier+')'),svg('circle',{class:'disc',r:spot.r}),rail,path,...titles.map(t=>t.el),count);
   const dots=n.children.map((k,j)=>{
    const dot=svg('g',{class:'dot tier-'+k.tier,'data-id':k.id}),name=svg('g',{class:'caption'}),tag=svg('g'),coin=medal(k.tier,j+1),text=label(wrap(k.name,16),'dot-label');
    text.setAttribute('y',27);name.append(text,tag);
    dot.append(svg('title',{},k.name+' ('+k.tier+')'),svg('circle',{class:'hit'}),coin,name);
    cell.append(dot);return {n:k,g:dot,name,tag,coin,a:first+j*step};
   });
   stand.append(plate);plates.append(stand);
   world.append(cell);wheel.cells.set(n.id,{n,g:cell,...spot,titles,plate,count,rail,path,walked,arc,dots});
  });
 }
 const hub=svg('g',{class:'hub','data-id':'atlas',role:'button',tabindex:0,'aria-label':'Show the whole circle'});
 hub.append(svg('circle',{r:ring.hub}),svg('text',{class:'hub-count','text-anchor':'middle',y:4}),svg('text',{class:'hub-note','text-anchor':'middle',y:48},'learned'));
 world.append(hub,plates);wheel.built=true;
 for(const c of wheel.cells.values())for(const t of c.titles){t.el.setAttribute('font-size',100);t.wide=Math.max(...[...t.el.children].map(l=>l.getComputedTextLength()))/100}
}
function paintWheel(){
 if(!wheel.built)buildWheel();
 $('world').querySelector('.hub-count').textContent=completed(root)+'/'+skills.length;
 for(const s of sectors){
  const v=wheel.slices.get(s.id),share=completed(s)/leaves(s).length;
  v.g.classList.toggle('chosen',s===sector);
  v.g.setAttribute('aria-label',s.name+', '+completed(s)+' of '+leaves(s).length+' skills learned');
  v.done.setAttribute('d',share?ringPath(ring.arc,ring.band,v.a0,v.a0+(v.a1-v.a0)*share):'');
 }
 for(const c of wheel.cells.values()){
  const done=completed(c.n),total=c.n.children.length,chosen=c.n===topic;
  c.g.classList.toggle('chosen',chosen);c.g.classList.toggle('done',done===total);
  c.g.setAttribute('role',chosen?'group':'button');
  c.g.setAttribute('aria-label',[c.n.name,c.n.tier,done+' of '+total+' skills learned',hint(c.n)].filter(Boolean).join(', '));
  c.count.textContent=done===total?'✓ All learned':done?done+' of '+total+' learned':total+' skills';
  setPlates(c.plate,c.n.tier,c.detail?'':hint(c.n));
  c.walked.setAttribute('d',c.dots.slice(1).map((d,i)=>state(c.dots[i].n)==='Learned'?c.arc(i,i+1):'').join(''));
  for(const d of c.dots){
   const now=state(d.n);
   for(const s of ['Learned','Learning'])d.g.classList.toggle(s.toLowerCase(),now===s);
   d.g.classList.toggle('chosen',d.n===skill);setPlates(d.tag,d.n.tier,hint(d.n));
   if(chosen){d.g.setAttribute('role','button');d.g.setAttribute('tabindex',0);d.g.setAttribute('aria-label',[d.n.name,d.n.tier,now,hint(d.n)==='Next'?'Next':''].filter(Boolean).join(', '))}
   else for(const a of ['role','tabindex','aria-label'])d.g.removeAttribute(a);
  }
 }
 measure();
}
const fitAll=()=>({x:0,y:0,k:Math.min(wheel.w,wheel.h)/(2*ring.edge+30)});
function viewOf(n){
 if(!n||n===root)return fitAll();
 if(n.type==='Skill')n=n.parent;
 if(n.type==='Topic'){const c=wheel.cells.get(n.id);return {x:c.x,y:c.y,k:.94*Math.min(wheel.w,wheel.h)/(2*c.r)}}
 // Fit the topics and the sector name, then move up if a corner control would cover a topic.
 const {a0,a1}=wheel.slices.get(n.id),cells=n.children.map(t=>wheel.cells.get(t.id)),[mx,my]=at(ring.edge,(a0+a1)/2);
 const l=Math.min(mx,...cells.map(c=>c.x-c.r)),r=Math.max(mx,...cells.map(c=>c.x+c.r)),t=Math.min(my,...cells.map(c=>c.y-c.r)),b=Math.max(my,...cells.map(c=>c.y+c.r+12));
 const fit=h=>{const k=Math.min(140/Math.max(...cells.map(c=>c.r)),.94*Math.min(wheel.w/(r-l),h/(b-t)));return {x:(l+r)/2,y:(t+b)/2+(wheel.h-h)/2/k,k}};
 const view=fit(wheel.h),box=$('wheel').getBoundingClientRect();
 const covered=[...document.querySelectorAll('.key,.zoom')].map(e=>e.getBoundingClientRect()).filter(q=>cells.some(c=>{
  const x=box.left+wheel.w/2+(c.x-view.x)*view.k,y=box.top+wheel.h/2+(c.y-view.y)*view.k;
  return Math.hypot(x-clamp(x,q.left,q.right),y-clamp(y,q.top,q.bottom))<c.r*view.k;
 }));
 return covered.length?fit(Math.min(...covered.map(q=>q.top))-box.top):view;
}
function camera(){
 const {x,y,k,w,h}=wheel;
 $('world').setAttribute('transform',`translate(${w/2} ${h/2}) scale(${k}) translate(${-x} ${-y})`);
 if(wheel.at!==k)for(const s of wheel.slices.values()){s.g.style.setProperty('--gap',clamp(7*k,2.5,9)/k);s.g.style.setProperty('--rim',clamp(42*k,11.5,26)/k)}
 if(wheel.at!==k)for(const c of wheel.cells.values()){
  const R=c.r*k,detail=R>145,near=k>fitAll().k*1.2,tagged=detail||R>=(near?36:60),counted=detail||R>=62;
  const shift=detail?clamp(R*.085,24,30):0,tag=detail?clamp(R/330,.75,1.2):clamp(R/100,.72,1),extra=detail?48*tag:counted?18:0;
  const sizes=c.titles.map(t=>Math.min(detail?clamp(R*.07,14,28):R<60?12.5:clamp(R*.18,14,20),(detail?.78:1.6)*R/t.wide,(detail?.42:counted?1.1:1.35)*R/(t.rows*1.13)));
  const use=c.titles.length>1&&sizes[0]<10?1:0,size=sizes[use],named=R>=27&&size>=8.5,high=c.titles[use].rows*1.13*size,top=-(high+extra+shift)/2-(tagged&&!detail?R*.03:0);
  c.titles.forEach((t,i)=>{
   t.el.style.display=named&&i===use?'':'none';
   if(named&&i===use){t.el.setAttribute('font-size',size/k);t.el.setAttribute('y',(top+.91*size)/k)}
  });
  if(c.detail!==detail){c.detail=detail;setPlates(c.plate,c.n.tier,detail?'':hint(c.n))}
  c.g.classList.toggle('mini',!named);c.g.classList.toggle('counted',counted);c.g.classList.toggle('detail',detail);
  c.plate.style.display=tagged?'':'none';
  if(tagged)c.plate.setAttribute('transform',`translate(0 ${(detail?top+high+14*tag:R+6*tag)/k}) scale(${tag/k})`);
  if(counted)c.count.setAttribute('transform',`translate(0 ${(detail?top+high+44*tag:top+high+15)/k}) scale(${(detail?tag:.9)/k})`);
  const band=clamp(R*.08,1.6,Math.min(4+R*.025,14))*metal[c.n.tier];
  c.rail.setAttribute('stroke-width',band/k);c.rail.setAttribute('r',c.r-band/2/k);
  const coin=(detail?clamp(R/270,.74,1.4):clamp(R*.135-1.5,1.6,13)/24),text=clamp(R/330,.71,1.15);
  c.g.classList.toggle('lettered',!detail&&coin>.29);
  c.path.setAttribute('transform',`translate(0 ${-shift/k})`);
  for(const d of c.dots){
   const [dx,dy]=at(detail?c.r*.655:c.r-1,d.a);
   d.g.setAttribute('transform',`translate(${dx} ${dy-shift/k})`);d.coin.setAttribute('transform',`scale(${coin/k})`);
   if(detail){d.g.children[1].setAttribute('r',Math.max(24,26*coin)/k);d.name.setAttribute('transform',`translate(0 ${(24*coin+3)/k}) scale(${text/k})`)}
  }
 }
 wheel.at=k;
 $('zoomOut').disabled=k<=fitAll().k*1.01;
}
function limit(){
 const min=fitAll().k,max=Math.min(wheel.w,wheel.h)/110;wheel.k=clamp(wheel.k,min,Math.max(min,max));
 const far=Math.hypot(wheel.x,wheel.y),room=wheel.k<=min*1.01?0:1000;if(far>room){wheel.x*=room/far;wheel.y*=room/far}
}
function flyTo(n,instant){
 wheel.target=n||root;cancelAnimationFrame(wheel.frame);
 if(!wheel.w)return;
 const to=viewOf(n),from={x:wheel.x,y:wheel.y,k:wheel.k};
 if(instant||matchMedia('(prefers-reduced-motion:reduce)').matches){Object.assign(wheel,to);camera();return}
 const start=performance.now(),ratio=to.k/from.k;
 const step=now=>{
  const t=clamp((now-start)/520,0,1),e=t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2,k=from.k*Math.pow(ratio,e);
  // Tie the pan to the zoom so the target stays in sight.
  const m=Math.abs(ratio-1)<.01?e:(1/k-1/from.k)/(1/to.k-1/from.k);
  wheel.k=k;wheel.x=from.x+(to.x-from.x)*m;wheel.y=from.y+(to.y-from.y)*m;camera();
  if(t<1)wheel.frame=requestAnimationFrame(step);
 };
 wheel.frame=requestAnimationFrame(step);
}
function zoomBy(factor,px=wheel.w/2,py=wheel.h/2){
 cancelAnimationFrame(wheel.frame);wheel.target=null;
 const wx=wheel.x+(px-wheel.w/2)/wheel.k,wy=wheel.y+(py-wheel.h/2)/wheel.k;
 const min=fitAll().k;wheel.k=clamp(wheel.k*factor,min,Math.max(min,Math.min(wheel.w,wheel.h)/110));
 wheel.x=wx-(px-wheel.w/2)/wheel.k;wheel.y=wy-(py-wheel.h/2)/wheel.k;limit();camera();
}
function measure(){
 const box=$('wheel').getBoundingClientRect();if(!box.width||!box.height)return;
 if(box.width===wheel.w&&box.height===wheel.h)return;
 const first=!wheel.w;wheel.w=box.width;wheel.h=box.height;
 if(first||wheel.target)flyTo(first?root:wheel.target,true);else{limit();camera()}
}
function pick(id){
 const n=nodes.get(id);if(!n)return;
 if(n===root){flyTo(root);return}
 if(n.type==='Sector'){sector=n;topic=null;skill=null}
 else if(n.type==='Topic'){sector=n.parent;topic=n;skill=null}
 else{topic=n.parent;sector=topic.parent;skill=n}
 render();remember();flyTo(n);
 const panel=$('panel');panel.scrollTop=0;
 if(skill&&getComputedStyle(panel).overflowY==='auto')panel.querySelector('[data-control="'+CSS.escape(skill.id)+'"]')?.scrollIntoView({block:'nearest'});
 if(skill&&getComputedStyle(panel).overflowY==='auto'){const row=panel.querySelector('[data-control="'+CSS.escape(skill.id)+'"]');panel.scrollTop+=row.getBoundingClientRect().top-panel.getBoundingClientRect().top-12}
}
function stepOut(){flyTo(!topic||wheel.target===sector||!wheel.target?root:sector)}
{
 const el=$('wheel'),fingers=new Map();let down=null;
 const spot=e=>{const b=el.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
 el.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(-clamp(e.deltaY*(e.deltaMode?30:1),-240,240)*(e.ctrlKey?.011:.0022)),...spot(e))},{passive:false});
 el.addEventListener('pointerdown',e=>{
  if(e.button)return;
  const p=spot(e);fingers.set(e.pointerId,p);el.setPointerCapture(e.pointerId);
  down=fingers.size===1?{p,id:e.target.closest('[data-id]')?.dataset.id,moved:false}:null;
 });
 el.addEventListener('pointermove',e=>{
  const old=fingers.get(e.pointerId);if(!old)return;const p=spot(e);
  if(fingers.size===1){
   if(down&&!down.moved&&Math.hypot(p[0]-down.p[0],p[1]-down.p[1])<6)return;
   if(down)down.moved=true;
   cancelAnimationFrame(wheel.frame);wheel.target=null;el.classList.add('dragging');
   wheel.x-=(p[0]-old[0])/wheel.k;wheel.y-=(p[1]-old[1])/wheel.k;limit();camera();
  }else if(fingers.size===2){
   const other=[...fingers].find(([id])=>id!==e.pointerId)[1],gap=q=>Math.hypot(q[0]-other[0],q[1]-other[1]);
   wheel.x-=(p[0]-old[0])/2/wheel.k;wheel.y-=(p[1]-old[1])/2/wheel.k;
   zoomBy(gap(p)/Math.max(1,gap(old)),(p[0]+other[0])/2,(p[1]+other[1])/2);
  }
  fingers.set(e.pointerId,p);
 });
 const up=e=>{
  if(!fingers.delete(e.pointerId))return;
  el.classList.remove('dragging');
  if(e.type==='pointerup'&&down&&!down.moved&&down.id)pick(down.id);
  down=null;
 };
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 // Assistive technology activates nodes without pointer events.
 el.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType){const id=e.target.closest('[data-id]')?.dataset.id;if(id)pick(id)}});
 el.addEventListener('keydown',e=>{
  const id=e.target.closest('[data-id]')?.dataset.id,move=60/wheel.k,pan={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if((e.key==='Enter'||e.key===' ')&&id)pick(id);
  else if(e.key==='+'||e.key==='=')zoomBy(1.4);
  else if(e.key==='-')zoomBy(1/1.4);
  else if(e.key==='0')flyTo(root);
  else if(e.key==='Escape')stepOut();
  else if(pan){wheel.target=null;wheel.x+=pan[0]*move;wheel.y+=pan[1]*move;limit();camera()}
  else return;
  e.preventDefault();
 });
 // Keyboard focus can land on something outside the view.
 el.addEventListener('focusin',e=>{
  const n=nodes.get(e.target.dataset?.id);if(!n||!e.target.matches(':focus-visible'))return;
  const a=e.target.getBoundingClientRect(),b=el.getBoundingClientRect(),x=(a.left+a.right)/2,y=(a.top+a.bottom)/2;
  if(x<b.left||x>b.right||y<b.top||y>b.bottom)flyTo(n);
 });
 $('zoomIn').onclick=()=>zoomBy(1.6);$('zoomOut').onclick=()=>zoomBy(1/1.6);$('zoomFit').onclick=()=>flyTo(root);
 new ResizeObserver(()=>{if(wheel.built)measure()}).observe(el);
}
