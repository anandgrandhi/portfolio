/* Portfolio: data rendering, case reading and one coordinated scroll controller.
   The hero's time-based performance lives in hero.js; everything scroll-driven lives here. */
'use strict';
const $=(q,root=document)=>root.querySelector(q), $$=(q,root=document)=>Array.from(root.querySelectorAll(q));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
/* Scrolling is native: the browser owns the scroll position (wheel, trackpad, touch, keys, anchors,
   the case dialog's own scroller). Everything below only reads scrollY once per frame and draws. */
const ns='http://www.w3.org/2000/svg';
const clamp=n=>Math.max(0,Math.min(1,n));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
const num=i=>String(i+1).padStart(2,'0');
const featured=[0,1,2,5,3,4], secondary=[6,7,8,9];
/* Era colour per project, matching the career journey: BYJU’S green, Amazon yellow, Archmation red, applied-AI consulting blue. */
const eras={0:'yellow',1:'blue',2:'blue',5:'red',3:'green',4:'blue',6:'yellow',7:'red',8:'yellow',9:'yellow'};
const covers={
  0:[['assets/daily-digest/product-flow.webp','Daily Digest product flow']],
  1:[['assets/athena/dashboard.webp','Arete dashboard'],['assets/athena/tasks.webp','Arete task management']],
  2:[['assets/whitetable/architecture.webp','GrowthOS architecture'],['assets/whitetable/assistant.webp','WhiteTable Intelligence interface']],
  5:[['assets/archmation-creative/fashion-workflow.webp','Fashion generation workflow'],['assets/archmation-creative/furniture-workflow.webp','Furniture visualisation workflow']],
  3:[['assets/byjus/mobile-journeys.webp','BYJU’S guided learning journeys'],['assets/byjus/interactive-light.webp','Interactive light reflection']],
  4:[["https://miro.medium.com/v2/resize%3Afit%3A1400/1%2APC7cYhrIRZ1DkdGVDLUZAg.png","HR onboarding automation with Google Drive — n8n workflow reference"],["https://n8niostorageaccount.blob.core.windows.net/n8nio-strapi-blobs-prod/assets/image_6d2f4eb981.png","Task-tracker alerts using Google Sheets and Gmail — n8n workflow reference"]]
};
/* Card copy comes from content.json (Editorial Master). */
/* Short-lived effects register a ticker; update() runs them and keeps a frame queued only while any is live. */
const tickers=new Set();
function animate(fn){tickers.add(fn);queue()}
let works=null,data=null, chapters=[], active=-1, raf=0, layout=true, opener=null, copyTimer=0;
/* Google text motion: split a block into word spans; CSS staggers them by --i. Text content is unchanged. */
function splitWords(el,kind,base){if(!el||el.dataset.split)return;el.dataset.split=kind;const words=el.textContent.trim().split(/\s+/);el.setAttribute('aria-label',el.textContent.trim());el.innerHTML=words.map((w,i)=>'<span class="word" aria-hidden="true" style="--i:'+i+'">'+esc(w)+(i<words.length-1?' ':'')+'</span>').join('');el.classList.add('split','split-'+kind);if(base)el.style.setProperty('--base',base)}
const media=(src,alt,first=false)=>'<img src="'+esc(src)+'" alt="'+esc(alt)+'" width="800" height="600" loading="'+(first?'eager':'lazy')+'" decoding="async">';
const cover=(id,first=false)=>'<div class="visual '+(covers[id].length>1?'pair':'')+'">'+covers[id].map(([s,a])=>media(s,a,first)).join('')+'</div>';
const company=p=>p.companyUrl?'<a class="company-link" href="'+esc(p.companyUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(p.organisation||p.company)+' ↗</a>':'<span class="company-name">'+esc(p.organisation||p.company)+'</span>';
function bindMedia(root){
  $$('img',root).forEach(img=>{const fail=()=>{if(!img.isConnected)return;const msg=document.createElement('span');msg.className='media-failure';msg.textContent=img.alt+' — image unavailable';img.replaceWith(msg)};img.addEventListener('error',fail,{once:true});if(img.complete&&!img.naturalWidth&&img.currentSrc&&img.loading!=='lazy')fail()});
}
function render(d){
  data=d;
  /* Open editorial gallery: each project is a stage (original illustration + the real artifacts) beside its copy. */
  /* The first two projects are full compositions (illustrations.js + sequence.js); the rest use a quiet holding
     layout — their real artifacts on white — until their own compositions are designed. */
  const copy=(p,i,id)=>'<div class="chapter-copy"><p class="eyebrow">'+num(i)+' · '+company(p)+'</p><h3>'+esc(p.title)+'</h3>'+(p.category?'<p class="scope">'+esc(p.category)+'</p>':'')+'<p>'+esc(p.summary)+'</p>'+(p.outcomes?.length?'<dl class="outcomes">'+p.outcomes.map(([v,l])=>'<div><dt>'+esc(v)+'</dt><dd>'+esc(l)+'</dd></div>').join('')+'</dl>':'')+'<button class="button text" type="button" data-case="'+id+'">View case study <span aria-hidden="true">↗</span></button></div>';
  /* One continuous sequence: a sticky stage of real artifacts (works.js) beside the six projects' copy. */
  $('#chapters').innerHTML='<div class="works" id="works"><div class="works-stage" aria-hidden="true"><div class="ws-frame"></div><ol class="ws-index">'+featured.map((id,i)=>'<li data-era="'+eras[id]+'"><i></i><span>'+num(i)+'</span></li>').join('')+'</ol></div><div class="works-steps">'+
    featured.map((id,i)=>{const p=d.projects[id];return '<article class="chapter work-step" id="project-'+num(i)+'" data-era="'+eras[id]+'">'+copy(p,i,id)+'</article>'}).join('')+'</div></div>';
  $('#more-list').innerHTML=secondary.map(id=>{const p=d.projects[id];return '<div class="more-row"><button class="more-open" type="button" data-case="'+id+'"><span>'+esc(p.title)+'</span><span aria-hidden="true">↗</span></button>'+company({...p,organisation:p.label||p.organisation})+'</div>'}).join('');
  chapters=$$('.chapter');
  $$('.more-open>span:first-child').forEach(lift);$$('.button').forEach(roll);
  bindMedia($('#work'));
  works=window.Works?Works.mount($('#works'),featured.map(id=>d.projects[id])):null;
  observeReveals();layout=true;queue();
  /* Deep links to a project resolve once the projects exist (they are rendered from content.json). */
  const target=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target&&$('#chapters').contains(target)){const go=()=>target.scrollIntoView({block:'start',behavior:'instant'}),y=()=>Math.abs(target.getBoundingClientRect().top)<4;go();
    /* Late font swaps above can move it; re-aim only if the reader hasn't scrolled away themselves. */
    let at=scrollY;Promise.all([document.fonts?.ready,new Promise(r=>addEventListener('load',r,{once:true})).catch(()=>{})]).then(()=>{if(Math.abs(scrollY-at)<2&&!y())go()});setTimeout(()=>{if(Math.abs(scrollY-at)<2&&!y())go()},1200)}
}
function setActive(i){if(i!==active&&data)active=i}
const SCENE_KINDS=['dailyDigest','athena'];
const SCENE_ART={dailyDigest:{src:'assets/daily-digest/reminder.webp'},athena:{a:'assets/athena/dashboard.webp',b:'assets/athena/tasks.webp'}};
const SCENE_ALT={dailyDigest:'Daily Digest on Amazon Academy: the reminder, the in-app Daily Digest entry, learning tips and the behaviour model behind it',athena:'Arete for Athena Education: the counselling services wheel, the student dashboard, task management and the grade-by-grade roadmap'};
const dialog=$('#case-dialog'), scroll=$('#case-scroll');
function figure(a){return a?.src?'<figure class="case-figure">'+media(a.src,a.caption)+'<figcaption>'+esc(a.caption)+(a.kind?' · '+esc(a.kind):'')+'</figcaption></figure>':''}
function gallery(g){if(!g?.images?.length)return '';return '<figure class="case-figure"><div class="gallery">'+g.images.map(a=>'<div class="gallery-item">'+(a.webm?'<video autoplay muted loop playsinline preload="metadata" width="800" height="600" aria-label="'+esc(a.title)+'"><source src="'+esc(a.webm)+'" type="video/webm"></video>':media(a.src,a.title))+'<span>'+esc(a.title)+'</span></div>').join('')+'</div><figcaption>'+esc(g.caption)+'</figcaption></figure>'}
function framework(f){if(!f)return '';return '<div class="framework"><h4>'+esc(f.title)+'</h4><ol>'+f.steps.map(([a,b])=>'<li><strong>'+esc(a)+'</strong> — '+esc(b)+'</li>').join('')+'</ol><p class="eyebrow">'+esc(f.caption)+'</p></div>'}
function stats(a){return a?.length?'<div class="stats">'+a.map(([v,l])=>'<div class="stat"><b>'+esc(v)+'</b><span>'+esc(l)+'</span></div>').join('')+'</div>':''}
/* Case study v2 (Editorial Master): one reading column; media sits directly after the paragraph it illustrates. */
function items(run){const compact=run.every(([,d])=>String(d||'').length<130);return '<ul class="items '+(compact?'compact':'stacked')+'">'+run.map(([t,d])=>'<li><b>'+esc(t)+'</b>'+(d?'<span>'+esc(d)+'</span>':'')+'</li>').join('')+'</ul>'}
function table(t){return '<div class="case-table" role="table"><div class="tr th" role="row">'+t.head.map(h=>'<span role="columnheader">'+esc(h)+'</span>').join('')+'</div>'+t.rows.map(r=>'<div class="tr" role="row">'+r.map(c=>'<span role="cell">'+esc(c)+'</span>').join('')+'</div>').join('')+'</div>'}
function recframework(f){return '<figure class="case-figure recframework"><figcaption>'+esc(f.caption)+'</figcaption><ol class="rf">'+f.columns.map(c=>'<li class="rf-col"><p class="rf-n">'+esc(c.n)+'</p><h4>'+esc(c.title)+'</h4><ul>'+c.items.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+(c.exit&&c.exit.length?'<p class="rf-exit"><span aria-hidden="true">→</span>'+c.exit.map(esc).join(' ')+'</p>':'')+'</li>').join('')+'</ol></figure>'}
function outcomesGrid(rows){return '<dl class="case-outcomes">'+rows.map(([l,v])=>'<div><dt>'+esc(v)+'</dt><dd>'+esc(l)+'</dd></div>').join('')+'</dl>'}
function blocks(list){let html='',run=[];const flush=()=>{if(run.length){html+=items(run);run=[]}};
  list.forEach(b=>{if(b.item){run.push(b.item);return}flush();
    if(b.p)html+='<p>'+rich(b.p)+'</p>';else if(b.h4)html+='<h4>'+esc(b.h4)+'</h4>';else if(b.table)html+=table(b.table);
    else if(b.figure)html+=figure(b.figure);else if(b.gallery)html+=gallery(b.gallery);else if(b.framework)html+=framework(b.framework);
    else if(b.recframework)html+=recframework(b.recframework);else if(b.outcomes)html+=outcomesGrid(b.outcomes)});
  flush();return html}
function overview(p){if(!p.overview?.length)return '';const labels=['The challenge','My contribution',['Athena Education','WhiteTable'].includes(p.company)?'Deliverables':'Outcome'];return '<aside class="case-overview" aria-label="At a glance"><h3>At a glance</h3><dl>'+p.overview.map((v,i)=>'<div><dt>'+esc(labels[i])+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl></aside>'}
function caseV2(p){const c=p.case,S=c.sections;
  return '<article class="case-article v2"><header class="case-intro"><p class="crumb">'+esc(c.breadcrumb)+'</p><h2 id="case-title">'+esc(c.title)+'</h2><p class="lead">'+esc(c.category)+'</p>'+company(p)+'</header>'+overview(p)
   +(c.stats&&c.stats.length?'<dl class="case-stats">'+c.stats.map(([v,l])=>'<div><dt>'+esc(v)+'</dt><dd>'+esc(l)+'</dd></div>').join('')+'</dl>':'')
   +'<nav class="case-contents" aria-label="Case study contents">'+S.map((s,i)=>'<a href="#case-section-'+i+'">'+esc(s.nav||s.title)+'</a>').join('')+'</nav>'
   +S.map((s,i)=>'<section id="case-section-'+i+'"><p class="section-label">'+num(i)+'</p><h3>'+esc(s.title)+'</h3>'+blocks(s.blocks)+'</section>').join('')
   +(c.sources&&c.sources.length?'<section class="references"><p class="section-label">'+esc(c.referenceTitle||'References')+'</p><ul>'+c.sources.map(r=>'<li><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.label)+' ↗</a></li>').join('')+'</ul></section>':'')
   +'</article>'}
/* The contents rail follows the reader: the section crossing 35% of the case viewport is current. */
function caseSpy(){const links=$$('.case-contents a',scroll);if(!links.length)return;const y=scroll.getBoundingClientRect().top+scroll.clientHeight*.35;let on=0;links.forEach((a,i)=>{const el=$(a.getAttribute('href'),scroll);if(el&&el.getBoundingClientRect().top<=y)on=i});links.forEach((a,i)=>a.classList.toggle('on',i===on))}
function openCase(id,trigger){
  const p=data?.projects[id];if(!p)return;opener=trigger;
  const a=p.article||{}, chapters=p.chapters||[];
  dialog.dataset.era=eras[id]||'blue';
  $('#case-company').textContent=p.company;
  scroll.innerHTML=p.case?caseV2(p):'<article class="case-article"><div class="case-intro"><p class="eyebrow">'+esc(a.meta||p.engagement||p.company)+'</p><h2 id="case-title">'+esc(a.title||p.title)+'</h2><p class="lead">'+esc(a.subtitle||p.summary||p.problem)+'</p>'+(a.metric?'<p class="metric">'+esc(a.metric)+'</p><p>'+esc(a.metricLabel)+'</p>':'')+company(p)+'</div>'+overview(p)+stats(a.stats)+'<nav class="case-contents" aria-label="Case study contents">'+chapters.map((c,i)=>'<a href="#case-section-'+i+'">'+esc(c.label)+'</a>').join('')+'</nav>'+chapters.map((c,i)=>'<section id="case-section-'+i+'">'+(c.label&&c.label!==c.title?'<p class="section-label">'+esc(c.label)+'</p>':'')+'<h3>'+esc(c.title)+'</h3>'+c.paragraphs.map(t=>'<p>'+rich(t)+'</p>').join('')+figure(a.artifacts?.[i])+framework(a.frameworks?.[i])+gallery(a.galleries?.[i])+(a.slideshows?.[i]?gallery({caption:'Behavioural science principles',images:a.slideshows[i]}):'')+'</section>').join('')+(a.sources?.length?'<section class="sources"><h3>'+esc(a.referenceTitle||'References')+'</h3>'+a.sources.map(x=>'<a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+esc(x.label)+' ↗</a>').join('')+'</section>':'')+'</article>';
  bindMedia(scroll);
  /* Landscape media spans the full width of the case; portrait media pairs up two per row. */
  $$('.gallery-item',scroll).forEach(item=>{const m=$('img,video',item);if(!m)return;const mark=()=>{const w=m.naturalWidth||m.videoWidth,h=m.naturalHeight||m.videoHeight;if(w&&h&&h>w*1.05)item.classList.add('is-portrait')};if(m.tagName==='VIDEO')m.addEventListener('loadedmetadata',mark,{once:true});else if(m.complete)mark();else m.addEventListener('load',mark,{once:true})});
  $$('video',scroll).forEach(v=>{v.muted=true;if(reduced.matches){v.removeAttribute('autoplay');v.controls=true}else v.play?.().catch(()=>{v.controls=true})});
  dialog.showModal();scroll.scrollTop=0;caseProgress();caseSpy();$('#close-case').focus();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-case]');if(b)return openCase(Number(b.dataset.case),b);
  /* The whole project stage is a pointer shortcut to its case; keyboard users have the button. */
  const st=e.target.closest('.works-stage');if(st){const btn=$('.work-step.on [data-case]');if(btn)openCase(Number(btn.dataset.case),btn)}});
$('#close-case').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{ $$('video',scroll).forEach(v=>v.pause());scroll.replaceChildren();opener?.focus();});
/* Reading progress across the case. */
const caseBar=$('#case-progress-bar');
function caseProgress(){const r=scroll.scrollHeight-scroll.clientHeight;caseBar.style.transform='scaleX('+(r>0?Math.min(1,scroll.scrollTop/r):0).toFixed(4)+')'}
scroll.addEventListener('scroll',()=>{caseProgress();caseSpy()},{passive:true});
scroll.addEventListener('click',e=>{const a=e.target.closest('.case-contents a');if(!a)return;const el=$(a.getAttribute('href'),scroll);if(el){e.preventDefault();el.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})}});
$('#copy-email')?.addEventListener('click',async()=>{const btn=$('#copy-email'),addr=$('#email').textContent,status=$('#copy-status');try{await navigator.clipboard.writeText(addr);status.textContent='Copied';rollTo(btn,'Copied');btn.classList.add('done');haptic([10,40,10])}catch{status.textContent='Select and copy the email address.'}clearTimeout(copyTimer);copyTimer=setTimeout(()=>{status.textContent='';rollTo(btn,'Copy email');btn.classList.remove('done')},1600)});
/* Single visual vocabulary: flat isometric modules (Lottie-like), in the era colour. */
function svg(tag,attrs={}){const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el}
/* Career journey lives in journey.js: one system, one timeline; scroll chooses the chapter, each chapter performs. */
const journey=window.Journey&&$('#journey')?Journey.mount($('#journey')):null;
let lastTick=0;
const navLinks=$$('.navigation a'),indicator=$('.nav-indicator');
const navSections=navLinks.map(a=>$(a.getAttribute('href')));
let navActive=-2;
/* Geometry cache: document positions are measured only when layout changes (resize, fonts, content),
   never per frame, so scrolling costs one scrollY read and a handful of transform writes. */
let G=null;
const docTop=el=>el.getBoundingClientRect().top+scrollY;
function measureAll(){
  G={nav:navSections.map(docTop),status:statusSections.map(docTop),chapters:chapters.map(docTop),
    docH:document.documentElement.scrollHeight};
  window.Editorial&&Editorial.measure();journey&&journey.measure();works&&works.measure();
}
let lastY=scrollY,speed=0,lastT=0,quietTimer=0;
function update(t){
  raf=0;const needsLayout=layout;layout=false;
  const dt=lastTick?Math.min(.05,(t-lastTick)/1000):1/60;lastTick=t;
  if(needsLayout)measureAll();
  const h=innerHeight,top=scrollY,snap=reduced.matches,k=1-Math.exp(-dt*12);let again=false;
  let n=-1;G.nav.forEach((y,i)=>{if(y-top<=h*.35)n=i});if(top+h>=G.docH-4)n=2;
  $('#header').classList.toggle('scrolled',top>8);
  if(n!==navActive||needsLayout){navActive=n;navLinks.forEach((a,i)=>{if(i===n)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
  if(chapters.length){let i=0;G.chapters.forEach((y,j)=>{if(y-top<=h*.48)i=j});setActive(i)}
  /* Scroll speed (px/s, smoothed): scenes reached at speed settle instead of performing. */
  const now=performance.now(),gap=Math.min(.1,Math.max(1/240,(now-lastT)/1000));lastT=now;
  const inst=Math.abs(top-lastY)/gap;lastY=top;speed=speed*.6+inst*.4;
  /* when the scroll comes to rest, look again with zero speed so a scene the reader stopped on performs */
  clearTimeout(quietTimer);if(inst>0)quietTimer=setTimeout(()=>{speed=0;queue()},140);
  window.Editorial&&Editorial.update(h,top,speed,snap);
  journey&&journey.update(h,top,speed,snap);works&&works.update(h,top,speed,snap);
  status(h);
  if(tickers.size){tickers.forEach(f=>{if(f(t,dt)===false)tickers.delete(f)});if(tickers.size)again=true}
  if(again)queue();else lastTick=0;
}
/* Status pill (Desk): reflects where you are, using only text already on the page. */
const pill=$('#status'),pillText=$('#status-text'),statusSections=['#work','#experience','#exploring','#contact'].map(q=>$(q));
let pillKey='';
const dock=$('.dock');
function status(h){
  dock?.classList.toggle('away',scrollY<h*.45);
  if(!pill||!G)return;let s=-1;G.status.forEach((y,i)=>{if(y-scrollY<=h*.5)s=i});
  let text='',era='';
  if(s===0&&data&&active>=0){text=data.projects[featured[active]].company+' · '+num(active)+' / '+String(featured.length).padStart(2,'0');era=eras[featured[active]]}
  else if(s===1){const st=$('.jstep.on')||$('.jstep');text=$('.eyebrow',st).textContent;era=st.dataset.era}
  else if(s>=2){text=($('.eyebrow',statusSections[s])||$('h2',statusSections[s])).textContent;era='blue'}
  const key=text+era;if(key===pillKey)return;pillKey=key;
  pill.classList.toggle('on',!!text);if(text){scramble(pillText,text);$('#status-live').textContent=text}if(era)pill.dataset.era=era;
}
/* Theme toggle (Desk): light / dark, remembered per viewer when storage is available. */
const themeBtn=$('#theme-toggle');
function applyTheme(t){if(t==='dark')document.documentElement.dataset.theme='dark';else delete document.documentElement.dataset.theme;themeBtn?.setAttribute('aria-label',t==='dark'?'Switch to light theme':'Switch to dark theme');layout=true;queue();document.dispatchEvent(new Event('themechange'))}
themeBtn?.addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('desk-theme',t)}catch(e){}applyTheme(t)});
if(document.documentElement.dataset.theme==='dark')themeBtn?.setAttribute('aria-label','Switch to light theme');
function queue(){if(!raf)raf=requestAnimationFrame(update)}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{layout=true;queue()},{passive:true});reduced.addEventListener?.('change',()=>queue());
if('ResizeObserver'in window){const ro=new ResizeObserver(()=>{layout=true;queue()});ro.observe($('#journey'));ro.observe(document.body)}
document.fonts?.ready.then(()=>{layout=true;queue()});
/* Reveals: blocks below the fold rise in with Google timings; anything already in view plays immediately. */
let revealObserver;
function observeReveals(){
  const els=$$('.bridge,.section-heading,.chapter:not(.work-step),.more-row,.topics article,.contact-email');
  if(reduced.matches||!('IntersectionObserver'in window)){els.forEach(el=>el.classList.add('reveal-visible'));return}
  revealObserver??=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('reveal-pending');e.target.classList.add('reveal-visible');revealObserver.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -10% 0px'});
  els.forEach(el=>{if(el.dataset.observed)return;el.dataset.observed='true';[...el.children].forEach((c,i)=>c.style.setProperty('--order',i));if(el.getBoundingClientRect().top<innerHeight){el.classList.add('reveal-visible');return}el.classList.add('reveal-pending');revealObserver.observe(el)});
}
/* Text: hero title and body, then each section title. */
const heroEl=$('.hero');
/* The hero and the statement below it are one composition, choreographed in hero.js. */
$$('.section-heading h2').forEach(h=>splitWords(h,'title','.1s'));
observeReveals();queue();
fetch('content.json').then(r=>{if(!r.ok)throw Error('Content unavailable');return r.json()}).then(render).catch(()=>{$('#chapters').innerHTML='<p role="alert">Case studies could not be loaded. Please refresh the page or contact me directly.</p>'});

/* ——— Interaction layer (Framer University patterns, adapted) ———————————————— */
const fine=matchMedia('(hover:hover) and (pointer:fine)');

/* Haptic tap on phones. Android only: Safari on iPhone exposes no vibration API. */
function haptic(p){try{navigator.vibrate?.(p)}catch{}}
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.target.closest?.('.button,.dock a,.theme-toggle,.more-open,.progress a'))haptic(8)},{passive:true});

/* Label slide: two stacked copies of the label; on hover the first exits upward as the second rises.
   The arrow glyph becomes a pair too, so one copy leaves along its direction as the other arrives. */
const letters=text=>esc(text);
function roll(btn){
  if(btn.dataset.roll)return;const node=[...btn.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(!node)return;
  const text=node.textContent.trim(),s=document.createElement('span');btn.dataset.roll='1';s.className='roll';
  s.innerHTML='<span class="sr-only">'+esc(text)+'</span><span class="roll-a" aria-hidden="true">'+letters(text)+'</span><span class="roll-b" aria-hidden="true">'+letters(text)+'</span>';
  node.replaceWith(s);
  const g=[...btn.children].find(n=>n.matches('span[aria-hidden]')&&!n.classList.contains('roll'));
  if(g){const ch=g.textContent.trim();g.className='arr';g.dataset.glyph=ch==='↓'?'down':ch==='×'?'close':'diag';g.innerHTML='<span>'+esc(ch)+'</span><span>'+esc(ch)+'</span>'}
  if(btn.id==='copy-email')btn.insertAdjacentHTML('afterbegin','<svg class="copy-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.4 5.6 10.3 11.5 3.8"/></svg>');
}
function rollTo(btn,text){
  const r=$('.roll',btn);if(!r){btn.textContent=text;return}
  $('.sr-only',r).textContent=text;const a=$('.roll-a',r),b=$('.roll-b',r);
  if(reduced.matches){a.innerHTML=b.innerHTML=letters(text);return}
  b.innerHTML=letters(text);r.style.minWidth=Math.max(r.offsetWidth,b.scrollWidth)+'px';r.classList.add('swap');
  clearTimeout(r.t);r.t=setTimeout(()=>{a.innerHTML=b.innerHTML=letters(text);r.classList.remove('swap');r.style.minWidth=''},620);
}

/* Title ripple for the secondary project rows. Words stay unbreakable so titles still wrap cleanly. */
function lift(el){
  if(el.classList.contains('lift'))return;const text=el.textContent;let k=0;
  el.innerHTML='<span class="sr-only">'+esc(text)+'</span><span aria-hidden="true">'+text.split(/(\s+)/).map(w=>/^\s*$/.test(w)?w:'<span class="w">'+[...w].map(ch=>'<i style="--i:'+(k++)+'">'+esc(ch)+'</i>').join('')+'</span>').join('')+'</span>';
  el.classList.add('lift');
}

/* Mono-label scramble: letters cycle and resolve left to right when a label changes. */
const GLYPHS='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function scramble(el,text){
  if(!el||el.dataset.target===text)return;el.dataset.target=text;
  if(reduced.matches||!el.textContent.trim()){el.textContent=text;return}
  const chars=[...text],n=Math.max(1,chars.length);let start=0;
  animate(t=>{
    if(el.dataset.target!==text)return false;if(!start)start=t;const p=Math.min(1,(t-start)/520);
    el.textContent=chars.map((ch,i)=>!/[A-Za-z0-9]/.test(ch)||p>=.2+.8*i/n?ch:GLYPHS[(Math.random()*GLYPHS.length)|0]).join('');
    return p<1;
  });
}

/* Magnetic controls (iPadOS-style): the control leans toward the pointer and springs back. */
function magnetic(el,strength,max){
  el.addEventListener('pointermove',e=>{if(!fine.matches||reduced.matches)return;const r=el.getBoundingClientRect(),c=v=>Math.max(-max,Math.min(max,v)).toFixed(2)+'px';
    el.style.setProperty('--mx',c((e.clientX-r.left-r.width/2)*strength));el.style.setProperty('--my',c((e.clientY-r.top-r.height/2)*strength))});
  el.addEventListener('pointerleave',()=>{el.style.setProperty('--mx','0px');el.style.setProperty('--my','0px')});
}
$$('.hero .actions .button,#contact .button,#close-case').forEach(el=>magnetic(el,.28,6));
$$('.dock a,.theme-toggle').forEach(el=>magnetic(el,.22,4));
$$('#contact .button,#close-case').forEach(roll);

/* No cursor follower: the artwork stays unobstructed. Stages and rows are links in their own right. */

