'use strict';
const $ = id => document.getElementById(id);
const meta = [
 ['Systems','Systems & architecture','#257d6c','Follow a request from program code to the operating system, the network and a distributed service.'],
 ['Applications','Application engineering','#8654ac','Build software that keeps its promises across clients, APIs and asynchronous workflows.'],
 ['DevOps & SRE','Infrastructure, DevOps & SRE','#227ca4','Provision infrastructure, release changes safely and recover services under real operating constraints.'],
 ['Security','Security & privacy','#bf5667','Protect identities, applications and data across their full lifecycle.'],
 ['Data & AI','Data, analytics & AI','#ac6a19','Turn raw events into reliable data products, experiments and evaluated AI systems.'],
 ['Specialties','Industry specializations','#5069b2','Choose the branches that match the products and industries you want to work in.'],
 ['Management','Engineering management','#a14d28','Plan delivery, measure how work flows, modernize legacy systems and help engineers grow.'],
 ['AI-native','AI-native delivery & organization','#7a5c1e','Explore how agents may change delivery pipelines, the product lifecycle and the shape of engineering teams in 2027.']
];
const root={id:'atlas',type:'Atlas',name:'Technical skills',short:'CTO skills',color:'#176e60',children:[],parent:null};
const nodes=new Map([[root.id,root]]);
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function add(parent,type,name,fields={}) {
 const node={parent,type,name,short:name,color:parent.color,children:[],...fields,id:parent.id+'/'+slug(name)};
 nodes.set(node.id,node);parent.children.push(node);return node;
}
const priorityReasons={
 'Delivery management':'A credible forecast gives product and engineering time to change scope before a missed deadline affects customers.',
 'People management':'How a manager responds to bad news shapes whether engineers raise the next risk while there is still time to act.',
 'Software architecture':'Service and data boundaries determine which teams can ship independently and how expensive the next migration will be.',
 'Distributed systems':'A timeout can mean either failure or success. Understanding consistency, retries and overload helps a CTO prevent duplicate work and cascading outages.',
 'Backend services':'Core business rules live here. A CTO needs to spot designs that can oversell inventory, lose an update or expose another customer’s data.',
 'Testing & maintenance':'Choosing where to test and how to change legacy behavior lets a team ship quickly while protecting the workflows customers already depend on.',
 'CI/CD & release engineering':'Every release puts a change in front of customers. Small rollouts, good health signals and a recovery path limit the impact of a mistake.',
 'Observability & SRE':'User-facing objectives tell the team when reliability needs investment. Traces and alerts show where to intervene during an incident.',
 'AppSec & API security':'A working API can still expose customer records. Threat modeling and authorization tests make product boundaries verifiable before release.',
 'Identity & access management':'Every production system depends on who or what can act. Scoped access and rapid revocation limit the impact of a compromised identity.',
 'Databases & storage engines':'Transactions, indexes and recovery determine whether critical records remain correct, fast to access and recoverable after a failure.',
 'Data pipelines & analytics':'Product and AI decisions depend on trustworthy inputs. Reliable ingestion and reconciliation prevent duplicated or missing events from becoming business facts.',
 'Payments & commerce':'Start here if your product moves money. Ledger and reconciliation skills let you explain every balance after retries, refunds and delayed settlements.',
 'Extracting authentication from a monolith':'Every request depends on knowing who is calling. A staged migration lets the team replace that foundation without locking customers out or leaving revoked users with access.',
 'Acquiring & card payments':'Start here if your product accepts cards. Knowing who holds the money and who carries the loss helps you question fees, payout delays and provider contracts.',
 'Agentic delivery pipelines':'Agents can produce changes faster than people can review them. Independent checks and risk tiers determine how much of that speed can safely reach customers.',
 'AI-native PDLC & SDLC':'Faster coding exposes delays in decisions, review and release. Seeing the whole cycle helps a CTO invest where customers will notice the difference.',
 'Developer tools':'Start here if customers or partners integrate with your product. Stable SDKs and compatibility tests let them upgrade without breaking their own software.'
};
catalog.forEach((s,i)=>{
 const [short,name,color,desc]=meta[i];
 const sector=add(root,'Sector',name,{short,color,desc,tier:s.tier});
 s.topics.forEach(t=>{
   const topic=add(sector,'Topic',t.name,{tier:t.tier,lab:t.lab,about:t.about,guide:t.guide,ref:t.ref,refLabel:t.refLabel,practice:t.practice,priority:priorityReasons[t.name]});
   t.skills.forEach(v=>add(topic,'Skill',v.name,{tier:v.tier,desc:v.goal,about:v.about,concepts:v.concepts,practice:v.practice}));
 });
});
function lineage(n){const p=[];for(let a=n;a;a=a.parent)p.unshift(a);return p}

function makePrompt(n){
 const path=lineage(n);
 const management=['Engineering management','AI-native delivery & organization'].includes(path[1]?.name);
 const scope=path.map(a=>a.name).join(' > ');
 const goals=n.type==='Skill'?n.desc+' Cover '+n.concepts.join(', ')+'.':n.type==='Topic'?n.children.map(c=>c.desc).join(' '):n.children.map(c=>c.name).join(', ')+'.';
 const practice=n.practice||n.parent?.practice;
 const ref=practice?.ref||n.ref||n.parent?.ref;
 const project=practice?.lab||n.lab||n.parent?.lab||(n.type==='Sector'?n.children[0].lab:'Design, build, secure, deploy and operate a small service with a database and an observable user journey.');
 const examples=n.children.filter(k=>k.practice).map(k=>k.name+' using '+k.practice.tool);
 return [
 'Be my interactive '+(management?'engineering management coach':'technical tutor')+'. Teach me in English. My learning scope is '+scope+'.',
 'Learning targets: '+goals,
 ...(n.guide?['Lesson sequence: '+n.children.map((k,i)=>(i+1)+'. '+k.name).join(' → '),n.guide]:[]),
 ...(management&&n.type==='Skill'?[n.parent.guide]:[]),
 ...(practice?['Use '+practice.tool+' for the hands-on work. '+practice.why]:[]),
 ...(n.practice?['Teach these stages in order, one exercise per turn:\n'+n.practice.steps.map((s,i)=>(i+1)+'. '+s).join('\n')]:[]),
 ...(examples.length?['Practice the following skills in context: '+examples.join('; ')+'.']:[]),
 ...(ref?[(management?'Use this reference: ':'Use the official documentation for the version I am studying: ')+ref]:[]),
 management?'Start with a small fictional team. Give me enough context to make a decision, then change one constraint and ask me to adapt. For a broad scope, work through one topic at a time.':'Build a path from beginner foundations through independent implementation, production troubleshooting, and expert-level design and trade-offs. Test prerequisites before assuming them. For a broad scope, sequence its branches and work on one at a time.',
 'For the first turn, show a short roadmap, then ask one diagnostic question and wait. Adapt to my answer. In each later turn teach one idea with a concrete example, give one hands-on exercise, state how I can verify the result, and wait for my attempt before showing the answer.',
 'Review my attempts, explain specific mistakes, offer a hint and let me retry. Increase difficulty after I demonstrate understanding. Keep a compact record of mastered skills and the next step.',
 'Practice context: '+project+(n.type==='Skill'?' Use this scenario only to exercise '+n.name+'.':''),
 management?'Finish with an independent case. Assess how I used evidence, weighed trade-offs, communicated the decision and planned to check the outcome.':'Finish with an independent capstone, a failure or edge case, and a rubric covering correctness, debugging, design choices and trade-offs. For security exercises use defensive design, code review and verification.'
 ].join('\n\n');
}
function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
