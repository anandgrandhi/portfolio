/* Illustrated systems — one visual grammar for the whole homepage.
   Pale steel rails and pivots, a thin strand, coloured nodes, one large accent shape per project.
   Everything here is a pure function of scroll: main.js computes one number per drawing and calls
   draw(); this file owns no timers, listeners or animation loops, so every state is reversible and
   a fast scroll lands on the correct frame immediately.

   Works.scene(mount, kind, art)  — a project stage (viewBox 600×480) with its real artifacts layered above.
     draw(ride) — ride is the strand node's descent in viewBox units (scroll-linked by main.js):
                  the node drops down its strand, lands, the accent shape grows out of it, the
                  artifacts settle in, and the project's own mechanism organises alongside.
   Works.thread(mount, opts)    — the tangled strand of nodes that resolves into a calm sequence.
     draw(r)    — r 0 tangled → 1 resolved. */
(()=>{
'use strict';
const NS='http://www.w3.org/2000/svg';
const clamp=x=>x<0?0:x>1?1:x, mix=(a,b,t)=>a+(b-a)*t;
const ease=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)}, out=x=>1-(1-clamp(x))**3;
const back=x=>{x=clamp(x);const c=1.6;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const span=(v,a,b)=>clamp((v-a)/(b-a));
const f1=v=>(+v).toFixed(1);
function el(tag,attrs,parent){const n=document.createElementNS(NS,tag);if(attrs)for(const k in attrs)n.setAttribute(k,attrs[k]);if(parent)parent.append(n);return n}
const rand=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};

/* ——— shared kit ——— */
function kit(svg){
  const rail=(d,parent=svg,cls='')=>el('path',{d,class:'k-rail '+cls},parent);
  const pivot=(x,y,parent=svg,r=8)=>{const g=el('g',{class:'k-pivot',transform:'translate('+x+' '+y+')'},parent);el('circle',{r},g);el('circle',{r:r*.4,class:'k-pin'},g);return g};
  /* A path that draws in: setDraw(path) then path.draw(k). */
  const drawable=p=>{p.setAttribute('pathLength','1');p.style.strokeDasharray='1 1';p.draw=k=>{const v=(1-clamp(k)).toFixed(4);if(p._v!==v){p._v=v;p.style.strokeDashoffset=v}};p.draw(0);return p};
  /* Length lookup for moving things along a path (sampled once, so nothing is measured per frame). */
  const lut=(p,n=120)=>{const L=p.getTotalLength(),a=[];for(let i=0;i<=n;i++){const q=p.getPointAtLength(L*i/n);a.push([q.x,q.y])}return u=>{const f=clamp(u)*n,i=Math.min(n-1,Math.floor(f)),k=f-i;return [mix(a[i][0],a[i+1][0],k),mix(a[i][1],a[i+1][1],k)]}};
  return {rail,pivot,drawable,lut};
}
const setT=(n,x,y,s=1,r=0,sx)=>{const v='translate('+f1(x)+' '+f1(y)+')'+(r?' rotate('+f1(r)+')':'')+(sx!==undefined?' scale('+sx.toFixed(3)+' '+s.toFixed(3)+')':s!==1?' scale('+s.toFixed(3)+')':'');if(n._t!==v){n._t=v;n.setAttribute('transform',v)}};
const setO=(n,o)=>{const v=clamp(o).toFixed(3);if(n._o!==v){n._o=v;n.setAttribute('opacity',v)}};
const setC=(n,cls,on)=>{if(n._c?.[cls]===on)return;(n._c??={})[cls]=on;n.classList.toggle(cls,on)};

/* ——— project scenes ———
   disc: the accent shape the node grows into. art: artifact centre and width in viewBox units.
   build(svg,K) returns update(m), m = the mechanism's own 0→1 progress. */
const SCENES=[
  /* 0 · Amazon Daily Digest — incoming signals travel a route and line up into a curated sequence. */
  {disc:[372,238,178],art:[[372,236,300]],build(svg,K){
    const route=K.rail('M34 40 C34 236 52 424 168 424 L318 424'),go=K.lut(route);K.drawable(route);
    K.pivot(34,40);const end=K.pivot(318,424,svg,7);
    const dots=Array.from({length:6},(_,i)=>{const c=el('circle',{r:7.5,class:'k-sig'},svg);return {c,slot:.6+i*.072}});
    return m=>{route.draw(span(m,0,.4));setO(end,span(m,.3,.45));
      dots.forEach((d,i)=>{const a=.08+i*.07,k=out(span(m,a,a+.46)),u=d.slot*k;const [x,y]=go(u);setT(d.c,x,y,k>0?1:.001);setO(d.c,span(k,0,.12));setC(d.c,'on',k>.985)})}}},
  /* 1 · Athena Education — scattered notes fall into an ordered set of plans. */
  {disc:[392,236,174],art:[[318,252,176],[462,214,176]],build(svg,K){
    const link=K.rail('M150 268 L222 268'),pv=K.pivot(150,268);K.drawable(link);
    const sheets=Array.from({length:8},(_,i)=>{const g=el('g',{class:'k-sheet'},svg);el('rect',{x:-15,y:-19,width:30,height:38,rx:4},g);el('path',{d:'M-8 -9 H8',class:'k-sheet-top'},g);el('path',{d:'M-8 -1 H6 M-8 6 H3'},g);
      const tx=58+(i%2)*46,ty=150+Math.floor(i/2)*56,sx=30+rand(i)*170,sy=70+rand(i+9)*340,r0=(rand(i+3)-.5)*70;return {g,tx,ty,sx,sy,r0}});
    return m=>{sheets.forEach((s,i)=>{const a=.04+i*.05,k=ease(span(m,a,a+.4));setT(s.g,mix(s.sx,s.tx,k),mix(s.sy,s.ty,k),1,mix(s.r0,0,k));setC(s.g,'on',k>.98)});link.draw(span(m,.5,.7));setO(pv,span(m,.45,.55))}}},
  /* 2 · WhiteTable — separate modules are drawn into one coordinated system. */
  {disc:[372,240,176],art:[[296,222,226],[438,334,246]],build(svg,K){
    const hub=[104,240],links=[],mods=[];
    const ang=[-90,-28,34,148,212];
    ang.forEach((a,i)=>{const r=a*Math.PI/180,tx=hub[0]+Math.cos(r)*74,ty=hub[1]+Math.sin(r)*74;const l=K.rail('M'+hub[0]+' '+hub[1]+' L'+f1(tx)+' '+f1(ty),svg,'thin');K.drawable(l);links.push(l);
      const g=el('g',{class:'k-mod '+(i%2?'alt':'')},svg);el('rect',{x:-17,y:-17,width:34,height:34,rx:9},g);mods.push({g,tx,ty,sx:tx+(rand(i+4)-.5)*150,sy:ty+(rand(i+7)-.5)*160,r0:(rand(i)-.5)*90})});
    const main=K.rail('M'+hub[0]+' '+hub[1]+' L200 240');K.drawable(main);const h=K.pivot(hub[0],hub[1],svg,10);
    return m=>{mods.forEach((d,i)=>{const a=.02+i*.06,k=ease(span(m,a,a+.38));setT(d.g,mix(d.sx,d.tx,k),mix(d.sy,d.ty,k),1,mix(d.r0,0,k));links[i].draw(span(m,a+.34,a+.5));setC(d.g,'on',span(m,a+.34,a+.5)>=1)});
      setO(h,span(m,.3,.42));main.draw(span(m,.55,.72))}}},
  /* 3 · ARCHMATION — modules pass through a production gate and come out finished. */
  {disc:[376,226,170],art:[[364,180,318],[404,322,292]],build(svg,K){
    const belt=K.rail('M20 446 L580 446');K.drawable(belt);
    const rollers=[60,140,220,300,380,460,540].map(x=>K.pivot(x,446,svg,6));
    const gate=el('g',{class:'k-gate'},svg);el('path',{d:'M126 446 V392 H174 V446',class:'k-rail thin'},gate);el('rect',{x:136,y:398,width:28,height:8,rx:3,class:'k-press'},gate);
    const mods=Array.from({length:6},(_,i)=>{const g=el('g',{class:'k-mod'},svg);el('rect',{x:-13,y:-13,width:26,height:26,rx:6},g);return {g,tx:216+i*58}});
    const press=gate.lastChild;
    return m=>{belt.draw(span(m,0,.3));rollers.forEach((r,i)=>setO(r,span(m,.05+i*.03,.15+i*.03)));setO(gate,span(m,.15,.3));
      let near=1e9;mods.forEach((d,i)=>{const a=.18+(5-i)*.07,k=ease(span(m,a,a+.42)),x=mix(-30,d.tx,k);setT(d.g,x,429-(1-k)*0,1);setO(d.g,span(k,0,.08));setC(d.g,'on',x>150);near=Math.min(near,Math.abs(x-150))});
      setT(press,0,near<20?(1-near/20)*10:0)}}},
  /* 4 · BYJU'S — loose learning nodes form one connected structure. */
  {disc:[378,234,174],art:[[372,204,316],[456,334,222]],build(svg,K){
    const pos=[[96,96],[56,196],[136,196],[36,300],[78,300],[118,300],[158,300]],edges=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];
    const es=edges.map(([a,b])=>{const p=el('path',{d:'M'+pos[a]+' L'+pos[b],class:'k-edge'},svg);K.drawable(p);return p});
    const stem=K.rail('M96 96 L214 96');K.drawable(stem);
    const ns=pos.map((p,i)=>({c:el('circle',{r:i?9:12,class:'k-node'},svg),tx:p[0],ty:p[1],sx:20+rand(i+2)*190,sy:60+rand(i+5)*360}));
    return m=>{ns.forEach((n,i)=>{const a=.03+i*.045,k=ease(span(m,a,a+.36));setT(n.c,mix(n.sx,n.tx,k),mix(n.sy,n.ty,k));setC(n.c,'on',k>.98)});
      es.forEach((p,i)=>p.draw(span(m,.42+i*.04,.56+i*.04)));stem.draw(span(m,.66,.8))}}},
  /* 5 · EMotorad — a task is handed from station to station until the route is complete. */
  {disc:[384,236,172],art:[[380,186,300],[430,326,262]],build(svg,K){
    const d='M44 70 H160 V178 H56 V288 H168 V404 H262',base=K.rail(d),done=el('path',{d,class:'k-done'},svg),go=K.lut(base);K.drawable(base);K.drawable(done);
    const st=[[44,70],[160,70],[160,178],[56,178],[56,288],[168,288],[168,404],[262,404]].map(([x,y])=>K.pivot(x,y,svg,7));
    const token=el('circle',{r:9,class:'k-token'},svg);
    return m=>{base.draw(span(m,0,.3));const k=ease(span(m,.25,.92));done.draw(k);const [x,y]=go(k);setT(token,x,y);setO(token,span(m,.22,.28));
      st.forEach((s,i)=>{setO(s,span(m,i*.03,.1+i*.03));setC(s,'on',k>=i/7-.002&&m>.25)})}}},
];

function scene(mount,kind,art,{handoff=false}={}){
  const S=SCENES[kind];if(!S)return {draw(){}};
  const svg=el('svg',{viewBox:'0 0 600 480',class:'work-svg','aria-hidden':'true',preserveAspectRatio:'xMidYMid meet'});mount.prepend(svg);
  const K=kit(svg),[cx,cy,R]=S.disc,top=18;
  /* The strand and its pulley: every project hangs from the same kind of fixture. */
  el('path',{d:'M'+cx+' '+(top-30)+' V'+cy,class:'k-strand'},svg);
  const disc=el('circle',{cx,cy,r:R,class:'k-disc'},svg);
  const update=S.build(svg,K);
  K.pivot(cx,top,svg,9);
  const node=el('circle',{r:12,class:'k-node-main'},svg);
  /* Real artifacts, positioned in the same coordinate system. */
  const imgs=[...art.querySelectorAll('img,.media-failure')];
  imgs.forEach((im,i)=>{const a=S.art[i]||S.art[S.art.length-1];im.style.left=(a[0]/6).toFixed(2)+'%';im.style.top=(a[1]/4.8).toFixed(2)+'%';im.style.width=(a[2]/6).toFixed(2)+'%'});
  let last=null;
  function draw(ride){
    if(ride===last)return;last=ride;
    const y=top+Math.max(0,ride),land=span(y,cy-6,cy+44),grow=back(span(y,cy+16,cy+130));
    /* Node: descends, squashes on landing, then is absorbed by the shape it becomes. */
    const sq=Math.sin(Math.PI*land);
    setT(node,cx,Math.min(y,cy),1-.32*sq,0,1+.38*sq);
    /* A handoff scene's node is the courier arriving: it only exists here once the courier has delivered it. */
    setO(node,(handoff&&ride<=0?0:1)*(1-span(grow,.25,.6)));
    const r=mix(12,R,grow);if(disc._r!==r){disc._r=r;disc.setAttribute('r',f1(Math.max(0,r)))}setO(disc,grow>0?1:0);
    imgs.forEach((im,i)=>{const k=out(span(y,cy+80+i*36,cy+210+i*36)),v=(1-k)*26;const t='translate(-50%,calc(-50% + '+v.toFixed(1)+'px)) scale('+(.95+.05*k).toFixed(3)+')';if(im._t!==t){im._t=t;im.style.transform=t;im.style.opacity=k.toFixed(3)}});
    update(span(y,top+40,cy+220));
  }
  return {draw,cx,cy,top};
}

/* ——— the strand: complexity → a readable sequence ——— */
const ORDER=['blue','yellow','red','green','blue','yellow','red'];
function thread(mount,{hand=-1}={}){
  const svg=el('svg',{class:'thread-svg','aria-hidden':'true'},mount);
  const path=el('path',{class:'t-strand'},svg),ghosts=[],nodes=[];
  for(let i=0;i<4;i++)ghosts.push(el('circle',{r:8,class:'t-ghost'},svg));
  ORDER.forEach(c=>nodes.push(el('circle',{r:10,class:'t-node t-'+c},svg)));
  let w=0,h=0,last=-1,pts=[];
  function size(){const b=mount.getBoundingClientRect();w=b.width;h=b.height;svg.setAttribute('viewBox','0 0 '+f1(w)+' '+f1(h));last=-1}
  /* Tangled positions are fixed per node; the resolved line is evenly spaced across the middle. */
  const T=ORDER.map((_,i)=>[(rand(i+21)-.5),(rand(i+40)-.5)]),G=ghosts.map((_,i)=>[(rand(i+60)-.5),(rand(i+70)-.5)]);
  const resolved=i=>{const a=w*(w<600?.1:.16),b=w-a;return [a+(b-a)*i/(ORDER.length-1),h/2]};
  function draw(r){
    if(!w)size();if(r===last)return;last=r;
    const cx=w/2,cy=h/2,sx=Math.min(w*.16,140),sy=h*.36,nr=w<600?7.5:10;
    pts=ORDER.map((_,i)=>{const k=ease(span(r,i*.06,.6+i*.06)),[tx,ty]=resolved(i),wave=Math.sin(k*Math.PI)*(i%2?-1:1)*h*.12;
      return [mix(cx+T[i][0]*sx*2,tx,k),mix(cy+T[i][1]*sy*2,ty,k)+wave*(1-k)]});
    nodes.forEach((n,i)=>{setT(n,pts[i][0],pts[i][1]);n.setAttribute('r',nr)});
    ghosts.forEach((g,i)=>{const k=ease(span(r,0,.5));setT(g,cx+G[i][0]*sx*2*(1+k),cy+G[i][1]*sy*2*(1+k*.6),1-k*.6);setO(g,1-k);g.setAttribute('r',nr*.8)});
    /* Strand: Catmull-Rom through the anchors and nodes, so the tangle loops and the line relaxes. */
    const tang=1-ease(r),A=[[-10,cy+tang*h*.12],...pts,[w+10,cy-tang*h*.1]];
    let d='M'+f1(A[0][0])+' '+f1(A[0][1]);
    for(let i=0;i<A.length-1;i++){const p0=A[i-1]||A[i],p1=A[i],p2=A[i+1],p3=A[i+2]||p2,t=.5+tang*.9;
      d+=' C'+f1(p1[0]+(p2[0]-p0[0])/6*t)+' '+f1(p1[1]+(p2[1]-p0[1])/6*t)+' '+f1(p2[0]-(p3[0]-p1[0])/6*t)+' '+f1(p2[1]-(p3[1]-p1[1])/6*t)+' '+f1(p2[0])+' '+f1(p2[1])}
    path.setAttribute('d',d);
  }
  return {draw,size,hand:()=>hand>=0?{node:nodes[hand],at:resolved(hand)}:null};
}

window.Works={scene,thread};
})();
