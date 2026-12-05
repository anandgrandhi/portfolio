/* Local, source-linked portfolio exploration. No model calls, no storage, no tracking. */
(()=>{
'use strict';
const DECISIONS=[["Reduce the effort required to return.","A short, personalised daily experience addressed time constraints and decision friction. Contextual recommendations connected the activity to practice and other product features.",3],["Capture reliable information before recommending actions.","Sequence transcript extraction, evolving student context and personalised planning. Use business rules and counsellor approval to handle consequential decisions.",3],["Reuse the execution foundation, not isolated automations.","Shared knowledge, retrieval, orchestration and validation support multiple workflows while keeping consequential actions subject to appropriate review.",3],["Build shared standards before multiplying product formats.","Common product frameworks, knowledge architecture and multidisciplinary development processes supported the expanding portfolio.",1],["Fit automation into existing tools.","Use familiar applications and communication channels to minimise disruption while improving SOP retrieval, task ownership and follow-ups.",3],["Select workflows by commercial requirements.","Compare output quality, execution cost, reliability and intervention requirements. Standardise repeatable production methods and review checkpoints.",1],["Connect metrics to decisions, not just reporting.","Combine concept-level mastery, engagement and question patterns to help teachers prioritise instructional interventions.",0],["Standardise handoffs and asset reuse.","Structured briefs, named owners and traceable approvals improve coordination; searchable metadata supports reuse of approved assets.",0],["Adapt the path, not just the content.","Connect diagnostic performance, prerequisite relationships and mastery checkpoints to the next relevant activity.",0],["Fix recurring defects upstream.","Use rubrics, automated validation and structured feedback to address recurring errors before specialist review.",2]];
const CATEGORIES=['All','AI systems','Product interfaces','Operational workflows','Research & evaluation','Generative AI','Knowledge architecture'];
const CAT=[['Product interfaces','Research & evaluation'],['AI systems','Product interfaces'],['AI systems','Research & evaluation'],['Product interfaces','Knowledge architecture'],['Operational workflows','AI systems'],['Generative AI','Operational workflows'],['Research & evaluation','Product interfaces'],['Operational workflows','Product interfaces'],['Knowledge architecture','Product interfaces'],['Operational workflows','Research & evaluation']];
const QUESTIONS=[
['What are your strongest capabilities?',[0,3,2],[5,0,5]],
['How did you improve customer engagement?',[0],[6]],
['How do you evaluate AI systems?',[2,1],[4,4]],
['How do you identify opportunities for AI?',[1,2],[1,0]],
['How did you improve operational efficiency?',[9,4,7],[2,3,0]],
['What generative AI work have you done?',[5],[1]]
];
const TOPICS=[{match:/\b(strongest|capabilities|strengths|good at|expertise)\b/,preset:0,answer:"My work spans customer and product initiatives, business and operational transformation, and applied AI solutions. Daily Digest, BYJU’S and WhiteTable illustrate these complementary capabilities."},
{match:/\b(retention|engagement|daily digest|dau|practice conversion)\b/,preset:1,answer:"At Amazon, I defined Daily Digest around short personalised daily activities and behavioural interventions. DAU increased from 35k to 80k+ during the initiative, while feature open rates moved from 8% to 22–34%, activity completion from 41% to 68%, and practice conversion increased 2.5×. The isolated DAU contribution was not established."},
{match:/\b(eval|evals|evaluation|evaluate|guardrails|reliability|validation|rag|golden dataset|llm as a judge|regression testing)\b/,preset:2,answer:"My evaluation approach uses representative reference cases, deterministic checks and specialist review where appropriate. Golden datasets and LLM-as-a-judge can support broader evaluation; their use depends on the task and implementation stage. At WhiteTable, working components were tested using deterministic checks; key knowledge and software development workflows are undergoing implementation, and a 100-question benchmark and LLM judge are planned for the next evaluation phase."},
{match:/\b(opportunities for ai|identify opportunities|ai strategy|business problems|ai product strategy)\b/,preset:3,answer:"I begin with business constraints, repeated work and existing information flows. At Athena, I examined counselling activities and institutional knowledge to define AI product capabilities. At WhiteTable, I examined coordination, feedback and customer acquisition, then designed, developed and tested reusable AI workflows. Key knowledge and software development components are undergoing organisational implementation."},
{match:/\b(operational efficiency|operations|operational|workflow automation|automation|quality system)\b/,preset:4,answer:"At Amazon, I redesigned editorial review using acceptance criteria, automated checks and feedback. Reported improvements included publishing turnaround reduced by 40%, 98% editorial accuracy and review rounds reduced from eight to three. EMotorad and Archmation illustrate workflow design and coordination."},
{match:/\b(generative|photoshoot|photography|comfyui|flux|sdxl)\b/,preset:5,answer:"At Archmation, I developed reusable generative production workflows for photography, video, branding and visualisation. Model and workflow selection depended on output quality, cost, reliability and the level of human intervention."}];
const topic=q=>TOPICS.find(t=>t.match.test(norm(q)));
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const norm=s=>String(s??'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const stop=new Set('a an the what how did do does you your is are was were in of for to and on with about can me i have has my tell please work project projects'.split(' '));
const tokens=s=>norm(s).split(' ').filter(t=>t.length>1&&!stop.has(t));
const aliases={retention:'engagement return adoption daily digest',growth:'adoption engagement scale',evals:'evaluation validation reliability',eval:'evaluation validation',rag:'retrieval knowledge',agents:'agent orchestration',automation:'workflow operations',counselling:'athena counsellor student',leadership:'responsibilities teams contribution',metrics:'outcomes results',impact:'outcomes results',photography:'generative photoshoot',accuracy:'quality evaluation',adoption:'engagement usage'};
const topicTokens=s=>[...new Set(tokens(s).flatMap(t=>[t,...tokens(aliases[t]||'')]))];
function passages(projects){
 return projects.flatMap((p,id)=>p.case.sections.map((s,section)=>{const ps=s.blocks.flatMap(b=>b.p?[b.p]:b.item?[b.item.join(' — ')]:b.outcomes?[b.outcomes.map(x=>x.join(': ')).join('; ')]:[]);return {id,section,title:s.title,company:p.company,summary:p.summary,text:ps.join(' '),paragraphs:ps,project:p.title}}));
}
function answer(projects,query){
 const docs=passages(projects),q=norm(query),preset=QUESTIONS.find(x=>norm(x[0])===q)||QUESTIONS[topic(q)?.preset];
 if(preset)return preset[1].map((id,i)=>docs.find(x=>x.id===id&&x.section===preset[2][i])).filter(Boolean);
 const terms=topicTokens(query);if(!terms.length)return [];
 const scored=docs.map(doc=>{const h=norm(doc.company+' '+doc.project+' '+doc.title),body=norm(doc.text);let score=0;for(const t of terms){if(h.includes(t))score+=4;if(body.includes(t))score+=2;}return {doc,score}}).filter(x=>x.score>=4&&x.doc.text).sort((a,b)=>b.score-a.score);
 if(!scored.length)return [];
 const out=[],seen=new Set();for(const x of scored){if(seen.has(x.doc.id))continue;if(x.score<scored[0].score*.5)break;out.push(x.doc);seen.add(x.doc.id);if(out.length===3)break}return out;
}
function artifacts(projects){
 const list=[],seen=new Set();projects.forEach((p,id)=>p.case.sections.forEach((s,section)=>s.blocks.forEach(b=>{
 const media=b.figure?[{src:b.figure.src,title:b.figure.caption,kind:b.figure.kind}]:b.gallery?.images||[];
 for(const a of media){if(!a.src||!a.src.startsWith('assets/')||seen.has(a.src))continue;seen.add(a.src);list.push({id,section,src:a.src,title:a.title||b.gallery?.caption||s.title,company:p.company,categories:CAT[id]||[],kind:a.kind||''})}
 })));return list;
}
function orderedArtifacts(items,category,q=''){const found=items.filter(x=>(category==='All'||x.categories.includes(category))&&(!q||norm(x.title+' '+x.company+' '+x.categories.join(' ')).includes(q)));if(category==='Operational workflows'){const at=found.findIndex(x=>norm(x.title).includes('structured request intake'));if(at>=0){const [item]=found.splice(at,1);found.splice(Math.min(1,found.length),0,item)}}return found;}
function decisionMarkup(p){const id=window.PortfolioExplore?.projects?.indexOf(p)??-1;const d=DECISIONS[id];if(!d)return '';return '<aside class="pe-decision"><p class="eyebrow">Key product or operating decision</p><h3>'+esc(d[0])+'</h3><p>'+esc(d[1])+'</p><button type="button" class="pe-text-link" data-pe-section="'+d[2]+'">Read the reasoning ↓</button></aside>'}
function init(data){
 const projects=data.projects;window.PortfolioExplore.projects=projects;
 const suggestions=$('#pe-suggestions'),form=$('#pe-question-form'),input=$('#pe-question'),out=$('#pe-answer');if(!form||!out)return;
 suggestions.innerHTML=QUESTIONS.map(([q])=>'<button type="button">'+esc(q)+'</button>').join('');
 function ask(q){const docs=answer(projects,q),summary=topic(q)?.answer;out.innerHTML=docs.length?(summary?'<p class="pe-answer-label">Portfolio summary</p><p>'+esc(summary)+'</p>':'')+'<p class="pe-answer-label">Supporting passages from the portfolio</p>'+docs.map(d=>'<article class="pe-result"><p class="eyebrow">'+esc(d.company)+' · '+esc(d.title)+'</p><p>'+esc(d.paragraphs.slice(0,2).join(' ').slice(0,850))+'</p><button type="button" class="pe-text-link" data-case="'+d.id+'" data-source-section="'+d.section+'">Read source case study ↗</button></article>').join(''):'<p>I couldn’t find enough published information to answer that. Try a project, company or capability such as retention, evaluation or workflow automation.</p>';}
 form.addEventListener('submit',e=>{e.preventDefault();ask(input.value)});
 suggestions.addEventListener('click',e=>{const b=e.target.closest('button');if(b){input.value=b.textContent;ask(input.value)}});
 const items=artifacts(projects),filters=$('#pe-filters'),search=$('#pe-archive-search'),grid=$('#pe-artifacts'),count=$('#pe-archive-count'),more=$('#pe-more');let category='All',limit=8;
 filters.innerHTML=CATEGORIES.map(x=>'<button type="button" aria-pressed="'+(x==='All')+'">'+esc(x)+'</button>').join('');
 function render(){const q=norm(search.value),found=orderedArtifacts(items,category,q);count.textContent=found.length+' artifacts · showing '+Math.min(limit,found.length);grid.innerHTML=found.slice(0,limit).map(x=>'<button type="button" class="pe-artifact" data-case="'+x.id+'" data-source-section="'+x.section+'"><div class="pe-artifact-img"><img src="'+esc(x.src)+'" alt="" loading="lazy" decoding="async"></div><span class="pe-artifact-meta">'+esc(x.company)+'</span><span class="pe-artifact-title">'+esc(x.title)+' ↗</span></button>').join('');more.hidden=found.length<=limit;}
 filters.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;category=b.textContent;limit=8;[...filters.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()});search.addEventListener('input',()=>{limit=8;render()});more.addEventListener('click',()=>{limit+=8;render()});render();
 document.addEventListener('click',e=>{const b=e.target.closest('[data-pe-section]');if(!b)return;const section=$('#case-section-'+Number(b.dataset.peSection));section?.scrollIntoView({block:'start',behavior:'instant'})});
}
window.PortfolioExplore={init,decisionMarkup,answer,artifacts,decisions:DECISIONS,questions:QUESTIONS,orderedArtifacts};
})();