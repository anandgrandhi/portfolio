/* Editorial — the homepage sequence: hero (complexity → clarity), introduction, and the two featured
   project spreads (Daily Digest, Athena) composed from the real artifacts.
   Motion architecture:
     · Hero: a time-based performance on arrival; its baseline extends with scroll (reversible) into the
       rule that opens the introduction.
     · Spreads: each performs once (≈2 s) when it is meaningfully in view, then rests as a still composition.
       Fast scrolling, deep links, passed spreads and reduced motion get the finished composition at once.
   main.js calls Editorial.measure() on layout changes and Editorial.update() once per scroll frame. */
(()=>{
'use strict';
const {clamp,mix,seg,E,ring,f,svg,T,O,A,X,G,cmix,SH,lerpPts,dPts}=CX.H;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),NARROW=matchMedia('(max-width:768px)');
const $=(s,r=document)=>r.querySelector(s);

/* ═══ Hero — complexity becoming clarity ════════════════════════════════════════════════════════════════
   Nine unlike shapes are knotted around a tangled line. The knot draws in, lets go, and every piece finds
   its role: the line straightens into a baseline, and the shapes resolve into three clear forms on it —
   a product, an intelligent system, and an operation that scales. */
function hero(mount){
  const narrow=NARROW.matches,W=640,BL=430;
  const XS={p:142,s:322,o:506};
  const roles=[
    {to:SH.rect(118,118,28),x:XS.p,y:BL-59,c:G.b},                                     // product
    {to:SH.circle(40),x:XS.s,y:BL-86,c:G.y},                                           // system core
    {to:SH.circle(11),x:XS.s-82*Math.cos(.35),y:BL-86-82*Math.sin(.35),c:G.r,sat:-160}, // satellites
    {to:SH.circle(11),x:XS.s,y:BL-86-82,c:G.b,sat:-90},
    {to:SH.circle(11),x:XS.s+82*Math.cos(.35),y:BL-86-82*Math.sin(.35),c:G.g,sat:-20},
    {to:SH.circle(11),x:XS.s,y:BL-86+82,c:G.y,sat:90,hide:true},
    {to:SH.pill(132,34),x:XS.o,y:BL-17,c:'#34a853'},                                   // operations: a stack
    {to:SH.pill(132,34),x:XS.o,y:BL-55,c:'#5bb974'},
    {to:SH.pill(132,34),x:XS.o,y:BL-93,c:'#81c995'}];
  const chaos=[[SH.tri(64,0),G.r,300,214,28,1.1],[SH.rect(70,70,10),G.b,356,276,-22,1],[SH.circle(34),G.g,262,292,0,1],[SH.star(42,18,4),G.y,392,196,12,1],
    [SH.pill(96,36),G.b,318,176,58,1],[SH.circle(22),G.r,420,300,0,1],[SH.rect(56,56,28),G.y,236,226,40,1],[SH.tri(44,6),G.g,352,330,84,1],[SH.pill(120,40),G.r,300,250,-34,1]];
  const LINE_N=16,tangle=Array.from({length:LINE_N},(_,i)=>{const a=i*2.39996,r=40+((i*53)%90);return [320+Math.cos(a)*r*1.25,250+Math.sin(a)*r*.9]});
  const straight=Array.from({length:LINE_N},(_,i)=>[mix(-30,W+30,i/(LINE_N-1)),BL]);
  const lab=narrow?[['Products'],['Intelligent','systems'],['Scalable','operations']]:[['Products'],['Intelligent systems'],['Scalable operations']];
  const m=`<defs><filter id="hz-sh" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs>
    <ellipse data-k="shadow" cx="324" cy="${BL+8}" rx="230" ry="10" fill="#1a2a4a" opacity="0" filter="url(#hz-sh)"/>
    <path data-k="line" fill="none" class="hz-line" stroke-width="1.6" stroke-linecap="round"/>
    <circle data-k="orbit" cx="${XS.s}" cy="${BL-86}" r="82" fill="none" class="hz-orbit" stroke-width="1.4" pathLength="1" stroke-dasharray="1 1"/>
    ${roles.map((_,i)=>`<path data-k="s${i}" class="hz-shape"/>`).join('')}
    ${[XS.p,XS.s,XS.o].map((x,i)=>`<text data-k="l${i}" x="${x}" y="${BL+(narrow?44:40)}" text-anchor="middle" font-size="${narrow?24:15}" class="hz-label">${lab[i].map((t,j)=>`<tspan x="${x}" dy="${j?'1.2em':0}">${t}</tspan>`).join('')}</text>`).join('')}`;
  const s=svg(m,narrow?'70 170 500 360':'84 168 492 306','hz');mount.append(s);
  const k=n=>s.querySelector(`[data-k="${n}"]`),shapes=roles.map((_,i)=>k('s'+i)),line=k('line');
  const D=3.4;let ext=0;
  function lineD(P,ten){let d='M'+f(P[0][0])+' '+f(P[0][1]);
    for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2,t=ten;
      d+=' C'+f(p1[0]+(p2[0]-p0[0])/6*t)+' '+f(p1[1]+(p2[1]-p0[1])/6*t)+' '+f(p2[0]-(p3[0]-p1[0])/6*t)+' '+f(p2[1]-(p3[1]-p1[1])/6*t)+' '+f(p2[0])+' '+f(p2[1])}return d}
  function seek(t){
    const tension=Math.sin(t*9)*(1-seg(t,.4,1.0)),inhale=Math.sin(Math.PI*seg(t,.55,1.05));
    /* the line lets go first, from the middle outwards */
    const P=tangle.map((p,i)=>{const d=Math.abs(i-(LINE_N-1)/2)/((LINE_N-1)/2),k1=E.io(seg(t,.95+d*.25,1.95+d*.25));
      const q=[mix(p[0],straight[i][0],k1),mix(p[1],straight[i][1],k1)-Math.sin(Math.PI*k1)*24*(i%2?1:-1)];
      if(i===LINE_N-1)q[0]+=ext*700;return q});
    A(line,'d',lineD(P,1-E.std(seg(t,1.3,2.3))*.6));
    roles.forEach((r,i)=>{const [from,c0,x0,y0,rot0]=chaos[i],a=1.0+i*.07,k1=E.io(seg(t,a,a+1.05)),mk=E.io(seg(t,a+.1,a+.9));
      const cx=320,cy=250,ix=mix(x0,cx,inhale*.08),iy=mix(y0,cy,inhale*.08);
      let x=mix(ix,r.x,k1),y=mix(iy,r.y,k1)-Math.sin(Math.PI*k1)*(70+i*6),rot=mix(rot0+tension*3,0,E.std(seg(t,a,a+1.0)));
      /* satellites settle into orbit around the core */
      if(r.sat!==undefined){const o=E.out(seg(t,2.2,3.3)),ang=(r.sat-36*(1-o))*Math.PI/180;
        if(t>a+1.05){x=XS.s+Math.cos(ang)*82;y=BL-86+Math.sin(ang)*82}}
      const land=Math.sin(Math.PI*seg(t,a+.98,a+1.18)),sx=1+land*.08,sy=1-land*.12;
      const pts=lerpPts(from,r.to,mk).map(([u,v])=>[u*sx,v*sy+(r.sat===undefined?land*4:0)]);
      A(shapes[i],'d',dPts(pts,x,y,mix(1-inhale*.05,1,k1),rot));A(shapes[i],'fill',cmix(c0,r.c,E.std(seg(t,a+.2,a+.9))));
      O(shapes[i],(r.hide?1-seg(t,2.1,2.3):1)*seg(t,0,.25+i*.03))});
    const ob=E.std(seg(t,2.15,2.9));A(k('orbit'),'stroke-dashoffset',f(1-ob));O(k('orbit'),ob>0?1:0);
    O(k('shadow'),.07*E.std(seg(t,2.0,2.8)));
    [0,1,2].forEach(i=>{const a=2.5+i*.1;O(k('l'+i),E.std(seg(t,a,a+.5)));T(k('l'+i),`translate(0 ${f((1-E.std(seg(t,a,a+.5)))*8)})`)});
  }
  let cur=0,raf=0;
  return {el:s,D,seek,
    play(){const t0=performance.now();const step=n=>{cur=Math.min(D,(n-t0)/1000);seek(cur);if(cur<D)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)},
    settle(){cancelAnimationFrame(raf);cur=D;seek(D)},
    /* scroll-linked hand-off: the baseline runs out of the frame towards the introduction */
    extend(e){if(Math.abs(e-ext)<.001)return;ext=e;if(!raf||cur>=D)seek(cur)}};
}

/* ═══ Spreads — the real work, art-directed ═════════════════════════════════════════════════════════════
   Layout values are percentages of a fixed-aspect stage, authored separately for wide and narrow screens. */
const SPREADS={
  dailyDigest:{
    alt:'Daily Digest on Amazon Academy: the reminder, the in-app Daily Digest entry, learning tips and the behaviour model behind it',
    tone:'dd',
    wide:{ar:[760,640],layers:[
      ['research','assets/daily-digest/behaviour-initiation.webp',[0,4,33,43.5],{pos:'top'}],
      ['phone','assets/daily-digest/product-ecosystem.webp',[64,0,32,44],{pos:'52% 50%',zoom:1.5}],
      ['hero','assets/daily-digest/reminder.webp',[15,28,77,51.4],{}],
      ['tips','assets/daily-digest/learning-tips.webp',[49,69.5,45,29.6],{}]],
      panel:[8,8,92,92],ring:['hero',.355,.30,44],label:[50.5,33.5]},
    narrow:{ar:[390,470],layers:[
      ['phone','assets/daily-digest/product-ecosystem.webp',[57,3,38,40],{pos:'52% 50%',zoom:1.5}],
      ['hero','assets/daily-digest/reminder.webp',[5,26,90,42.4],{}],
      ['tips','assets/daily-digest/learning-tips.webp',[30,67,64,30.6],{}]],
      panel:[0,10,100,90],ring:['hero',.355,.30,26],label:[45,28.5]},
    label:'The daily reminder',count:true},
  athena:{
    alt:'Arete for Athena Education: the counselling services wheel, the student dashboard, task management and the grade-by-grade roadmap',
    tone:'ath',
    wide:{ar:[760,640],layers:[
      ['wheel','assets/athena/ecosystem.webp',[0,6,52,61.75],{wheel:true}],
      ['roadmap','assets/athena/grade-12.webp',[6,73,54,24],{pos:'top'}],
      ['dash','assets/athena/dashboard.webp',[44,4,26.5,55.9],{}],
      ['tasks','assets/athena/tasks.webp',[71,19,26.5,55.9],{}]],
      panel:[4,10,96,90]},
    narrow:{ar:[390,500],layers:[
      ['wheel','assets/athena/ecosystem.webp',[-16,1,60,46.8],{wheel:true}],
      ['dash','assets/athena/dashboard.webp',[50,5,43,60],{}],
      ['tasks','assets/athena/tasks.webp',[7,43,39,54.1],{}],
      ['roadmap','assets/athena/grade-12.webp',[58,70,38,22],{pos:'0 0',hideNarrow:true}]],
      panel:[0,8,100,92]}}
};
/* choreography: [delay, duration, from-x%, from-y%, from-rotate, from-scale] per layer role */
const ENTER={research:[.15,.8,0,6,0,.98],phone:[.35,.85,0,-6,0,1],hero:[.3,.9,0,10,0,.96],tips:[.55,.85,6,0,0,.98],
  wheel:[.1,1.3,0,0,-75,.92],dash:[.35,.9,0,9,0,.97],tasks:[.55,.9,0,12,0,.97],roadmap:[.75,.8,-5,0,0,1]};

function spread(article,kind){
  const S=SPREADS[kind],stage=article.querySelector('.spread');
  let L,els=[],ringEl,leadEl,labelEl,panel,D=2.4;
  function build(){
    L=NARROW.matches?S.narrow:S.wide;
    const [w,h]=L.ar;stage.style.aspectRatio=w+' / '+h;
    stage.innerHTML=`<div class="sp-panel sp-${S.tone}" style="left:${L.panel[0]}%;top:${L.panel[1]}%;width:${L.panel[2]}%;height:${L.panel[3]}%"></div>`+
      L.layers.map(([key,src,[x,y,lw,lh],o])=>`<figure class="sp-layer sp-${key}${o.wheel?' sp-wheel':''}" data-key="${key}" style="left:${x}%;top:${y}%;width:${lw}%;height:${lh}%">${
        o.wheel?`<img src="${src}" alt="" decoding="async" style="width:262.2%;left:-21.66%;top:-3.1%">`
        :`<img src="${src}" alt="" decoding="async" style="object-position:${o.pos||'50% 50%'};${o.zoom?`transform:scale(${o.zoom});transform-origin:${o.pos||'50% 50%'}`:''}">`}</figure>`).join('')+
      (S.wide.ring?`<svg class="sp-annot" viewBox="0 0 ${w} ${h}" aria-hidden="true"><circle class="sp-ring" r="1" pathLength="1" stroke-dasharray="1 1"/></svg><span class="sp-label"><i></i>${S.label}</span>`:'');
    panel=stage.querySelector('.sp-panel');els=[...stage.querySelectorAll('.sp-layer')];
    ringEl=stage.querySelector('.sp-ring');leadEl=stage.querySelector('.sp-lead');labelEl=stage.querySelector('.sp-label');
    if(ringEl){const [key,u,v,r]=L.ring,ly=L.layers.find(l=>l[0]===key)[2],cx=(ly[0]+ly[2]*u)/100*w,cy=(ly[1]+ly[3]*v)/100*h;
      ringEl.setAttribute('cx',f(cx));ringEl.setAttribute('cy',f(cy));ringEl.setAttribute('r',r);ringEl.setAttribute('transform',`rotate(-90 ${f(cx)} ${f(cy)})`);
      labelEl.style.left=L.label[0]+'%';labelEl.style.top=L.label[1]+'%'}
    /* counted outcomes */
    if(S.count)article.querySelectorAll('.outcomes dt').forEach(dt=>{dt.dataset.final??=dt.textContent});
  }
  const counts=()=>[...article.querySelectorAll('.outcomes dt')];
  function fmt(final,k){
    if(final.includes('→')){const m=final.match(/(\d+)k\s*→\s*(\d+)k/);if(!m)return final;return m[1]+'k → '+Math.round(mix(+m[1],+m[2],k))+'k'+(k>=1?'+':'')}
    const n=final.match(/[\d.]+/);if(!n)return final;const v=+n[0],dec=(n[0].split('.')[1]||'').length,a=final.includes('×')?1:0;
    return final.replace(n[0],mix(a,v,k).toFixed(dec))}
  function seek(t){
    const pw=E.emph(seg(t,0,.8));panel.style.clipPath=`inset(0 ${f((1-pw)*100)}% 0 0 round 28px)`;
    els.forEach(n=>{const [d,dur,fx,fy,fr,fs]=ENTER[n.dataset.key],k=E.std(seg(t,d,d+dur)),r=E.emph(seg(t,d,d+dur*1.15));
      n.style.transform=`translate(${f(fx*(1-k))}%,${f(fy*(1-k))}%) rotate(${f(fr*(1-r))}deg) scale(${f(mix(fs,1,k))})`;n.style.opacity=f(seg(t,d,d+.2))});
    if(ringEl){const r=E.std(seg(t,1.25,1.75));ringEl.style.strokeDashoffset=f(1-r);ringEl.style.opacity=r>0?1:0;
      const b=E.back(seg(t,1.6,1.95));labelEl.style.opacity=f(seg(t,1.6,1.7));labelEl.style.transform=`scale(${f(Math.max(.01,b))})`}
    if(S.count)counts().forEach((dt,i)=>{const a=.9+i*.18,k=E.soft(seg(t,a,a+1.1));dt.textContent=k>=1?dt.dataset.final:fmt(dt.dataset.final,k)});
  }
  build();
  let state='idle',raf=0,top=0,height=1,cur=0;
  const settle=()=>{cancelAnimationFrame(raf);raf=0;state='settled';cur=D;seek(D)};
  const reset=()=>{cancelAnimationFrame(raf);raf=0;state='idle';cur=0;seek(0)};
  function play(){state='playing';let last=0;const step=n=>{const dt=last?Math.min(.05,(n-last)/1000):0;last=n;cur=Math.min(D,cur+dt*api.rate);seek(cur);
    if(cur<D)raf=requestAnimationFrame(step);else{raf=0;state='settled'}};raf=requestAnimationFrame(step)}
  seek(0);
  const api={rate:1,
    rebuild(){build();seek(state==='idle'?0:cur)},
    measure(){const r=stage.getBoundingClientRect();top=r.top+scrollY;height=r.height},
    update(h,y,speed,snap){const t=top-y;
      api.rate=1+Math.min(2,speed/600);
      if(snap||reduced.matches){if(state!=='settled')settle();return}
      if(state==='idle'){
        if(t+height<h*.25)return settle();
        /* meaningfully in view: its top is inside the upper three quarters and most of it is on screen */
        if(t<h*.72&&t+height>h*.4)return speed>2200?settle():play();
      }else if(state==='playing'&&(t>h||t+height<0))settle();
      else if(state==='settled'&&t>h*1.02)reset();}};
  return api;
}

let H=null,list=[],heroH=1,bridge=null,bridgeTop=0;
window.Editorial={
  hero(){const mount=$('#hero-art');if(!mount)return;H=hero(mount);
    const heroEl=$('.hero');heroEl.dataset.intro='done';
    if(reduced.matches){H.settle();heroEl.classList.add('hz-in');return}
    H.seek(0);document.fonts.ready.then(()=>{heroEl.classList.add('hz-in');setTimeout(()=>H.play(),120)})},
  mount(arr){list=arr.map(([article,kind])=>spread(article,kind));
    NARROW.addEventListener?.('change',()=>{list.forEach(s=>s.rebuild());if(H){const m=$('#hero-art');m.innerHTML='';H=hero(m);H.settle()}});return list},
  measure(){list.forEach(s=>s.measure());const he=$('.hero');heroH=he?he.offsetHeight:1;bridge=$('.bridge');bridgeTop=bridge?bridge.getBoundingClientRect().top+scrollY:0},
  update(h,y,speed,snap){
    if(H)H.extend(reduced.matches?0:E.std(clamp(y/(heroH*.7))));
    /* the introduction's rule continues the hero's baseline: it draws in from the right as the line leaves */
    if(bridge){const r=reduced.matches?1:E.std(clamp((h-(bridgeTop-y))/(h*.45)));bridge.style.setProperty('--rule',r.toFixed(3))}
    list.forEach(s=>s.update(h,y,speed,snap))}
};
Editorial.hero();
})();
