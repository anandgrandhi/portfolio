/* Sequence — the hero → introduction → Daily Digest → Athena passage of the homepage.
   Hybrid motion:
     · Spatial, scroll-linked and reversible: the strand of nodes under the introduction untangles as the
       Daily Digest composition arrives; its resolved line runs straight into the machine's track.
     · Performances, time-based: once a composition is meaningfully in view, it plays once — the yellow node
       rolls along the line into the machine, then the machine runs. Scenes then rest, finished, for reading.
     · Fast scrolling, deep links, scenes already passed and reduced motion get the settled state at once.
   main.js calls measure() on layout changes and update() once per scroll frame; nothing here reads layout
   per frame or runs a loop when idle. */
(()=>{
'use strict';
const NS='http://www.w3.org/2000/svg',clamp=x=>x<0?0:x>1?1:x,mix=(a,b,t)=>a+(b-a)*t;
const ease=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)};
const rand=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const f=v=>(+v).toFixed(1);
const ORDER=['blue','red','green','blue','red','yellow'];
const NARROW=matchMedia('(max-width:768px)');
const FRAMES={dailyDigest:{wide:'20 76 1180 604',narrow:'404 76 796 604'},athena:{wide:'30 40 940 740',narrow:'30 40 940 740'}};

function el(tag,a,p){const n=document.createElementNS(NS,tag);for(const k in a)n.setAttribute(k,a[k]);p&&p.append(n);return n}

/* The strand: tangled nodes that resolve into a sequence and feed the machine. */
function strand(article,illo){
  const svg=el('svg',{class:'strand','aria-hidden':'true'});article.prepend(svg);
  const line=el('path',{class:'s-line'},svg),ghosts=[0,1,2].map(()=>el('circle',{class:'s-ghost'},svg));
  const nodes=ORDER.map(c=>el('circle',{class:'s-node s-'+c},svg));
  const tail=el('path',{class:'s-tail'});/* measuring path for the roll, never drawn */svg.append(tail);tail.style.display='none';
  let g=null,lastR=-1,roll=0;
  function measure(){
    const ar=article.getBoundingClientRect(),W=ar.width,H=ar.height,m=illo.getScreenCTM();
    svg.setAttribute('viewBox','0 0 '+f(W)+' '+f(H));
    const pt=illo.createSVGPoint();pt.x=70;pt.y=180;const e=pt.matrixTransform(m);
    const narrow=NARROW.matches,ir=illo.getBoundingClientRect();
    let entry={x:e.x-ar.left,y:e.y-ar.top};
    if(narrow)entry={x:Math.max(ir.left-ar.left+6,entry.x),y:entry.y};
    const lineY=narrow?ir.top-ar.top-34:entry.y,endX=narrow?entry.x+18:entry.x,dir=narrow?-1:1;
    const span=narrow?W*.78:Math.max(160,endX*.86),gap=span/(ORDER.length-1);
    const res=ORDER.map((_,i)=>[endX-dir*(38+(ORDER.length-1-i)*gap),lineY]);
    const cx=narrow?W*.5:endX*.48,sx=narrow?W*.2:Math.min(endX*.2,150),sy=narrow?44:62;
    const tang=ORDER.map((_,i)=>[cx+(rand(i+21)-.5)*2*sx,lineY+(rand(i+40)-.5)*2*sy]);
    const lineStart=narrow?W+10:-10;
    /* the roll path: from the yellow node's resting place, to the end of the line, then into the track */
    const y0=res[ORDER.length-1];
    tail.setAttribute('d','M'+f(y0[0])+' '+f(y0[1])+' L'+f(endX)+' '+f(lineY)+(narrow?' C'+f(endX)+' '+f(lineY+26)+' '+f(entry.x)+' '+f(entry.y-26)+' '+f(entry.x)+' '+f(entry.y):' L'+f(entry.x)+' '+f(entry.y)));
    g={W,H,res,tang,lineY,endX,entry,lineStart,narrow,len:tail.getTotalLength(),r:narrow?7:9};
    nodes.forEach(n=>n.setAttribute('r',g.r));ghosts.forEach(n=>n.setAttribute('r',g.r*.8));
    lastR=-1;
  }
  function draw(r){
    if(!g||r===lastR&&roll===draw.lastRoll)return;lastR=r;draw.lastRoll=roll;
    const P=ORDER.map((_,i)=>{const k=ease((r-i*.07)/.6);const wave=Math.sin(k*Math.PI)*(i%2?-1:1)*20*(1-k);return [mix(g.tang[i][0],g.res[i][0],k),mix(g.tang[i][1],g.res[i][1],k)+wave]});
    /* the yellow node: resting on the line, or rolling into the machine */
    if(roll>0){const p=g.len?tail.getPointAtLength(roll*g.len):{x:g.entry.x,y:g.entry.y};P[ORDER.length-1]=[p.x,p.y]}
    nodes.forEach((n,i)=>{n.setAttribute('cx',f(P[i][0]));n.setAttribute('cy',f(P[i][1]))});
    ghosts.forEach((n,i)=>{const k=ease(r/.5);n.setAttribute('cx',f(g.tang[0][0]+(rand(i+60)-.5)*g.W*.18*(1+k)));n.setAttribute('cy',f(g.lineY+(rand(i+70)-.5)*120*(1+k*.5)));n.style.opacity=(1-k).toFixed(3)});
    /* line: Catmull-Rom through the anchors and nodes; tension falls as it resolves so loops relax into a line */
    const tg=1-ease(r),pts=[[g.lineStart,g.lineY+tg*18],...P.slice(0,roll>0?ORDER.length-1:ORDER.length),[g.endX,g.lineY]];
    if(g.narrow)pts.push([g.entry.x,g.entry.y]);else pts.push([g.entry.x,g.entry.y]);
    let d='M'+f(pts[0][0])+' '+f(pts[0][1]);
    for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2,t=.5+tg*.9;
      d+=' C'+f(p1[0]+(p2[0]-p0[0])/6*t)+' '+f(p1[1]+(p2[1]-p0[1])/6*t)+' '+f(p2[0]-(p3[0]-p1[0])/6*t)+' '+f(p2[1]-(p3[1]-p1[1])/6*t)+' '+f(p2[0])+' '+f(p2[1])}
    line.setAttribute('d',d);
  }
  return {measure,draw,setRoll(v){roll=v},get g(){return g}};
}

/* One composition on the page: its illustration, optional strand, and its play-once state. */
function scene(article,kind,art){
  const mount=article.querySelector('.scene-art');
  const api=Illo.create(kind,mount,{art});const illo=api.el;
  const S=kind==='dailyDigest'?strand(article,illo):null;
  let state='idle',raf=0,top=0,height=1,lineOff=0;
  const fit=()=>illo.setAttribute('viewBox',FRAMES[kind][NARROW.matches?'narrow':'wide']);
  fit();
  function settle(){cancelAnimationFrame(raf);raf=0;state='settled';S?.setRoll(1);S?.draw(1);api.settle()}
  function reset(){cancelAnimationFrame(raf);raf=0;state='idle';S?.setRoll(0);api.reset()}
  function play(){
    state='playing';
    if(!S){api.play();api.onsettle=()=>{state='settled'};return}
    /* prelude: the yellow node rolls off the strand and into the machine (accelerating, then caught) */
    const D=460;let k0=0,last=0;
    const step=n=>{const dt=last?Math.min(50,n-last):0;last=n;k0=Math.min(1,k0+dt*api.rate/D);const k=k0,e=k<.7?(k/.7)**2*.78:.78+.22*(1-(1-(k-.7)/.3)**3);S.setRoll(e);S.draw(1);
      if(k<1)raf=requestAnimationFrame(step);else{raf=0;api.onsettle=()=>{state='settled'};api.play()}};
    raf=requestAnimationFrame(step);
  }
  return {
    article,kind,
    measure(){fit();const r=article.getBoundingClientRect();top=r.top+scrollY;height=r.height;if(S){S.measure();lineOff=S.g.lineY}},
    update(h,y,speed,snap){
      const t=top-y;
      /* a performance under way keeps pace with a reader who keeps scrolling, and relaxes when they stop */
      api.rate=1+Math.min(3,speed/450);
      /* spatial: the strand resolves as its line climbs from the bottom of the screen to ~60% height */
      const r=S?(snap?1:clamp((h*1.12-(t+lineOff))/(h*.3))):1;
      if(S&&state==='idle')S.draw(r);
      if(snap){if(state!=='settled')settle();return}
      if(state==='idle'){
        if(t+height<h*.3)return settle();                   // already passed (deep link, jump)
        /* meaningfully in view — its top is well inside the screen — perform, unless the reader is flying past */
        if(t<h*.8&&t+height>h*.3&&r>=1)return speed>1800?settle():play();
      }else if(state==='playing'&&(t>h||t+height<0))settle();
      else if(state==='settled'&&t>h*1.05)reset();          // reader went back above it: ready to perform again
    }
  };
}

let scenes=[];
window.Sequence={
  mount(list){scenes=list.map(([article,kind,art])=>scene(article,kind,art));
    /* decode the artifacts ahead of time so they never decode on the frame they appear */
    list.forEach(([,,art])=>Object.values(art).forEach(src=>{const i=new Image();i.src=src;i.decode?.().catch(()=>{})}));
    NARROW.addEventListener?.('change',()=>scenes.forEach(s=>s.measure()));return scenes},
  measure(){scenes.forEach(s=>s.measure())},
  update(h,y,speed,snap){scenes.forEach(s=>s.update(h,y,speed,snap))}
};
})();
