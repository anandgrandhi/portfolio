/* Quiet editorial project gallery.
   The artwork is fixed within each chapter. Only the transition between adjacent
   compositions is scroll-linked. No per-artifact animation, scroll smoothing,
   timer, animation loop, or animated metrics. Desktop uses one shared stage;
   mobile uses the same compositions inline so reading space remains available. */
(()=>{
'use strict';
const clamp=n=>Math.min(1,Math.max(0,n));
const ease=n=>{n=clamp(n);return n*n*(3-2*n)};
const NARROW=matchMedia('(max-width:768px)');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const P=[
 {key:'dd',title:'Daily Digest',label:'Product flow',assets:[['daily-digest/product-flow.webp','Daily Digest daily activities and pathways to further practice']]},
 {key:'ath',title:'Athena Education',label:'Counselling workspace',assets:[['athena/dashboard.webp','Arete student dashboard'],['athena/tasks.webp','Arete task management']]},
 {key:'wt',title:'WhiteTable',label:'Agent architecture',assets:[['whitetable/architecture.webp','WhiteTable agent and workflow architecture']]},
 {key:'ar',title:'Archmation',label:'Generative production',assets:[['archmation-creative/virtual-photoshoot.webp','Virtual photoshoot output']]},
 {key:'by',title:'BYJU’S',label:'Learning products',assets:[['byjus/mobile-journeys.webp','Guided learning journeys'],['byjus/interactive-light.webp','Interactive light reflection']]},
 {key:'em',title:'EMotorad',label:'Operational workflow',assets:[['sop-flow.svg','Employee SOP and information workflow']]}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function markup(i,inline=false){
 const p=P[i];if(!p)return '';
 const photos=p.assets.map(([src,alt])=>'<figure class="ws-artifact"><img src="assets/'+esc(src)+'" alt="'+(inline?esc(alt):'')+'" loading="'+(inline?'lazy':'eager')+'" decoding="async"></figure>').join('');
 return '<div class="'+(inline?'ws-inline ':'wp ')+'wp-'+p.key+'" data-k="'+i+'"><div class="ws-composition"><div class="ws-artwork'+(p.assets.length>1?' ws-pair':'')+'">'+photos+'</div><div class="ws-caption"><span>'+esc(p.title)+'</span><span>'+esc(p.label)+'</span></div></div></div>';
}
/* Pure coordinate function: document-space positions; narrow fade zone only at
   chapter boundaries. It cannot accumulate lag, and is reversible by design. */
function position(tops,h,y,narrow,snap){
 if(!tops.length)return {active:0,from:0,to:0,blend:0,progress:0};
 const line=y+h*(narrow?.42:.46);
 let active=0;
 for(let k=1;k<tops.length;k++)if(line>=tops[k])active=k;
 const bottom=tops[active+1]??(tops[active]+h);
 const progress=active+clamp((line-tops[active])/Math.max(1,bottom-tops[active]));
 if(snap||narrow)return {active,from:active,to:active,blend:0,progress};
 const half=Math.min(66,h*.085);
 for(let k=1;k<tops.length;k++){
  const offset=line-tops[k];
  if(Math.abs(offset)<half)return {active,from:k-1,to:k,blend:ease((offset+half)/(2*half)),progress};
 }
 return {active,from:active,to:active,blend:0,progress};
}
function mount(root){
 const stage=root.querySelector('.works-stage'),frame=root.querySelector('.ws-frame');
 const steps=[...root.querySelectorAll('.work-step')],dots=[...root.querySelectorAll('.ws-index li')];
 frame.innerHTML=P.map((_,i)=>markup(i)).join('');
 const groups=[...frame.querySelectorAll('.wp')];
 let tops=[],active=-1,G=0,prev='',groupState=[],dotState=[];
 function draw(s){
  const {from,to,blend,progress}=s;G=progress;
  // Use a single opaque base plus a fading top layer: never a blank flash.
  const k=s.active;
  const key=from+':'+to+':'+Math.round(blend*100)+':'+k;
  if(key!==prev){
   prev=key;
   groups.forEach((g,i)=>{
    const on=i===from||i===to,opacity=i===from?1:i===to?blend:0;
    const state=String(on)+':'+Math.round(opacity*100)+':'+(i===to?2:1);
    if(groupState[i]===state)return;groupState[i]=state;
    g.style.visibility=on?'visible':'hidden';
    g.style.opacity=String(Math.round(opacity*100)/100);
    g.style.zIndex=i===to?'2':'1';
   });
  }
  if(k!==active){active=k;steps.forEach((el,i)=>el.classList.toggle('on',i===k));dots.forEach((d,i)=>d.classList.toggle('on',i===k));stage.dataset.active=String(k)}
  dots.forEach((d,i)=>{const v=String(Math.round(clamp(progress-i)*100)/100);if(dotState[i]!==v){dotState[i]=v;d.style.setProperty('--p',v)}});
 }
 const api={
  measure(){const y=scrollY;tops=steps.map(s=>s.getBoundingClientRect().top+y);draw(position(tops,innerHeight,y,NARROW.matches,reduced.matches))},
  update(h,y,speed,snap){if(!tops.length)return;draw(position(tops,h,y,NARROW.matches,snap||reduced.matches||speed>2600))},
  get state(){return {G,Gs:G,active:Math.max(0,active)}}
 };
 draw({active:0,from:0,to:0,blend:0,progress:0});
 window.Works.api=api;
 return api;
}
window.Works={mount,markup,position,projects:P};
})();
