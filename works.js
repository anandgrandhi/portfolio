/* Selected work — one continuous, scroll-driven editorial sequence.
   A single sticky stage holds the real artifacts of all six featured projects; the copy scrolls natively beside it.
   Scroll position gives a continuous index G (project k occupies G∈[k,k+1)); the stage follows G with light smoothing,
   so it is scrubbed (reversible by construction), and large jumps resolve at once.
   Continuity comes from one panel that never leaves the stage: it morphs size, colour and shape from project to project
   while each project's artifacts perform their own story:
     Daily Digest   the research comes first; the reminder rises out of it; the bell is marked; the product connects outward.
     Athena         the services wheel rolls in and keeps turning with the scroll; the app rises in parallax; the roadmap pans.
     WhiteTable     scattered systems converge into one backbone, are connected, and a signal runs through them.
     ARCHMATION     the camera tracks through a generative workflow, pulls back, and the output develops in a wipe.
     BYJU'S         one learning product multiplies into a wall of them that keeps moving — scale.
     EMotorad       a question travels through the SOP workflow, and the operational outcomes drop out of it. */
(()=>{
'use strict';
const sat=x=>x<0?0:x>1?1:x,seg=(t,a,b)=>sat((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,out=k=>1-Math.pow(1-k,3),back=(k,s=1.6)=>{const c=s+1,m=k-1;return 1+c*m*m*m+s*m*m};
const f=n=>Math.round(n*100)/100;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),NARROW=matchMedia('(max-width:768px)');
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),cmix=(a,b,k)=>'rgb('+a.map((v,i)=>Math.round(mix(v,b[i],k))).join(',')+')';
const A='assets/';
/* frame (logical) sizes: every rectangle below is [left, top, width, height] in % of the frame */
const FRAME={wide:[760,640],narrow:[390,400]};
const PANEL=[
  {wide:[8,8,84,84],narrow:[0,3,100,94],l:'#f1edfb',d:'#24203f',r:28},
  {wide:[4,10,92,80],narrow:[0,3,100,94],l:'#fbf6ea',d:'#16302c',r:28},
  {wide:[10,12,80,76],narrow:[0,3,100,94],l:'#eef1f6',d:'#1b2230',r:36},
  {wide:[0,4,100,92],narrow:[0,3,100,94],l:'#1d1d22',d:'#0b0b0e',r:16},
  {wide:[2,4,96,92],narrow:[0,3,100,94],l:'#e6f4ea',d:'#13271b',r:28},
  {wide:[0,8,100,84],narrow:[0,3,100,94],l:'#e8f0fe',d:'#172238',r:28}];
const P=[
  {key:'dd',layers:[
    ['research',A+'daily-digest/behaviour-initiation.webp',[0,4,33,43.5],[2,3,44,40],{pos:'top'}],
    ['phone',A+'daily-digest/product-ecosystem.webp',[64,0,32,44],[56,0,40,38],{pos:'52% 50%',zoom:1.5}],
    ['hero',A+'daily-digest/reminder.webp',[15,28,77,51.4],[5,28,90,49],{}],
    ['tips',A+'daily-digest/learning-tips.webp',[49,69.5,45,29.6],[36,66,60,32],{}]],
    ring:{wide:[42.3,43.4,5.8],narrow:[37,42.7,6.8]},label:{wide:[50.5,37],narrow:[46,37]}},
  {key:'ath',layers:[
    ['wheel',A+'athena/ecosystem.webp',[0,6,52,61.75],[-12,3,62,60.5],{wheel:true}],
    ['roadmap',A+'athena/grade-12.webp',[6,73,54,24],null,{pos:'0 0'}],
    ['dash',A+'athena/dashboard.webp',[44,4,26.5,55.9],[52,6,40,69.5],{}],
    ['tasks',A+'athena/tasks.webp',[71,19,26.5,55.9],[10,34,36,62.5],{}]]},
  {key:'wt',layers:[
    ['arch',A+'whitetable/architecture.webp',[4,10,42,53],[2,4,48,50],{pos:'top'}],
    ['cat',A+'whitetable/agent-catalogue-1.webp',[30,46,36,40.6],[40,42,44,41],{pos:'top'}],
    ['asst',A+'whitetable/assistant.webp',[44,6,54,36],[44,6,54,30],{}],
    ['plan',A+'whitetable/work-planner-board.webp',[38,76,60,18.3],[2,80,70,17.5],{}]],
    links:[['asst','arch'],['arch','cat'],['cat','plan'],['plan','asst']]},
  {key:'ar',layers:[
    ['flow',A+'archmation-creative/fashion-workflow.webp',[4,8,64,42],[2,4,80,43],{}],
    ['shoot',A+'archmation-creative/virtual-photoshoot.webp',[34,48,62,33.7],[16,50,82,36.6],{}],
    ['ugc',A+'archmation-creative/ugc-demo.webp',[6,62,36,24],[2,74,40,22],{}]]},
  {key:'by',grid:['biology-journey','interactive-light','product-evolution','knowledge-graph','interactive-maths','lab-observation','lab-viva','mobile-journeys','lab-conclusion']},
  {key:'em',layers:[['flow',A+'sop-flow.svg',[4,16,92,31.6],[2,12,96,27],{contain:true}]],
    boxes:[20,208,396,584],chips:{wide:[[4,60,29,27],[35.5,60,29,27],[67,60,29,27]],narrow:[[5,46,90,15],[5,63,90,15],[5,80,90,15]]}}];

function works(root,projects){
  const stage=root.querySelector('.works-stage'),frame=root.querySelector('.ws-frame'),steps=[...root.querySelectorAll('.work-step')];
  const dots=[...root.querySelectorAll('.ws-index li')];
  let nar=NARROW.matches,FW=1,FH=1,G=-1,Gs=-1,raf=0,last=0,tops=[],active=-2,panel,groups=[],E={};
  const tf=(el,dx=0,dy=0,s=1,r=0,o=1)=>{el.style.transform=`translate(${f(dx*FW/100)}px,${f(dy*FH/100)}px) rotate(${f(r)}deg) scale(${f(s)})`;el.style.opacity=f(sat(o))};
  const rectCss=r=>`left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%`;
  function build(){
    nar=NARROW.matches;const L=nar?'narrow':'wide';
    
    let h='<div class="ws-panel"></div>';
    P.forEach((p,k)=>{
      h+=`<div class="wp wp-${p.key}" data-k="${k}">`;
      if(p.grid){const box=nar?[3,6,94,88]:[6,8,88,84],g=2,cw=(box[2]-2*g)/3,ch=(box[3]-2*g)/3;
        p.grid.forEach((n,i)=>{const c=i%3,r=i/3|0;h+=`<figure class="wl wl-tile" data-i="${i}" style="${rectCss([box[0]+c*(cw+g),box[1]+r*(ch+g),cw,ch])}"><img src="${A}byjus/${n}.webp" alt="" loading="lazy" decoding="async"></figure>`})}
      (p.layers||[]).forEach(([key,src,w,n,o])=>{const r=nar?n:w;if(!r)return;
        h+=`<figure class="wl wl-${key}${o.wheel?' wl-wheel':''}${o.contain?' wl-contain':''}" data-key="${key}" style="${rectCss(r)}">`+
          (o.wheel?`<img src="${src}" alt="" loading="lazy" decoding="async" style="position:absolute;max-width:none;width:262.2%;height:auto;left:-21.66%;top:-3.1%">`
          :`<img src="${src}" alt="" loading="lazy" decoding="async" style="object-position:${o.pos||'50% 50%'};${o.zoom?`transform:scale(${o.zoom});transform-origin:${o.pos||'50% 50%'}`:''}">`)+'</figure>'});
      if(p.key==='dd'){const [cx,cy,r]=p.ring[L],[lx,ly]=p.label[L];
        h+=`<span class="ws-ring" style="left:${cx}%;top:${cy}%;width:${r*2}%;"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" pathLength="1"/></svg></span><span class="ws-label" style="left:${lx}%;top:${ly}%"><i></i>The daily reminder</span>`}
      if(p.key==='wt'){h+='<svg class="ws-links" viewBox="0 0 100 100" preserveAspectRatio="none">'+p.links.map(()=>'<path pathLength="1" vector-effect="non-scaling-stroke"/>').join('')+'</svg>'+p.links.map(()=>'<i class="ws-node"></i><i class="ws-node"></i>').join('')+'<i class="ws-pulse"></i>'}
      if(p.key==='ar')h+='<i class="ws-scan"></i>';
      if(p.key==='em'){const pr=projects[5]?.outcomes||[];
        h+=p.boxes.map(()=>'<i class="ws-box"></i>').join('')+'<i class="ws-signal"></i>'+
          p.chips[L].map((r,i)=>`<i class="ws-drop" style="left:${r[0]+r[2]/2}%;top:${nar?r[1]-3:47.6}%;height:${nar?3:r[1]-47.6}%"></i><div class="ws-chip" style="${rectCss(r)}"><b>${pr[i]?.[0]??''}</b><span>${pr[i]?.[1]??''}</span></div>`).join('')}
      h+='</div>'});
    frame.innerHTML=h;panel=frame.querySelector('.ws-panel');groups=[...frame.querySelectorAll('.wp')];
    E=groups.map(g=>{const o={g};g.querySelectorAll('[data-key]').forEach(n=>o[n.dataset.key]=n);o.tiles=[...g.querySelectorAll('.wl-tile')];
      o.ring=g.querySelector('.ws-ring circle');o.ringBox=g.querySelector('.ws-ring');o.label=g.querySelector('.ws-label');
      o.links=[...g.querySelectorAll('.ws-links path')];o.nodes=[...g.querySelectorAll('.ws-node')];o.pulse=g.querySelector('.ws-pulse');o.scan=g.querySelector('.ws-scan');
      o.boxes=[...g.querySelectorAll('.ws-box')];o.signal=g.querySelector('.ws-signal');o.chips=[...g.querySelectorAll('.ws-chip')];o.drops=[...g.querySelectorAll('.ws-drop')];return o});
    /* WhiteTable connectors and EMotorad boxes are placed from the layer rectangles */
    const R=(k,key)=>{const l=P[k].layers.find(x=>x[0]===key);return nar?l[3]:l[2]};
    const c=r=>[r[0]+r[2]/2,r[1]+r[3]/2];
    const wt=E[2];wt.pts=P[2].links.map(([a,b])=>[c(R(2,a)),c(R(2,b))]);
    wt.links.forEach((p,i)=>{const [[x1,y1],[x2,y2]]=wt.pts[i],mx=(x1+x2)/2+(y2-y1)*.18,my=(y1+y2)/2-(x2-x1)*.18;p.setAttribute('d',`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`)});
    wt.nodes.forEach((n,i)=>{const [x,y]=wt.pts[i>>1][i&1];n.style.left=x+'%';n.style.top=y+'%'});
    const em=E[5],fr=R(5,'flow');em.boxPos=P[5].boxes.map(bx=>[fr[0]+(bx/760)*fr[2],fr[1]+(80/220)*fr[3],(155/760)*fr[2],(70/220)*fr[3]]);
    em.boxes.forEach((b,i)=>{const [x,y,w,hh]=em.boxPos[i];b.style.cssText=rectCss([x,y,w,hh])});
    steps.forEach(s=>s.querySelectorAll('.outcomes dt').forEach(dt=>{dt.dataset.final??=dt.textContent}));
  }
  /* ── the panel: one surface carried through every project ── */
  function panelAt(g){
    const dark=document.documentElement.dataset.theme==='dark',L=nar?'narrow':'wide',k=Math.max(0,Math.min(5,Math.floor(g))),e=g-k;
    let a=PANEL[k],b=PANEL[Math.min(5,k+1)],t=k<5?io(seg(e,.86,1.14)):0;
    if(g<0){a=b=PANEL[0];t=0}
    const ra=a[L],rb=b[L],r=ra.map((v,i)=>mix(v,rb[i],t));
    panel.style.cssText=`left:${f(r[0])}%;top:${f(r[1])}%;width:${f(r[2])}%;height:${f(r[3])}%;border-radius:${nar?0:f(mix(a.r,b.r,t))}px;background:${cmix(hex(dark?a.d:a.l),hex(dark?b.d:b.l),t)}`;
    const w=g<0?io(seg(g,-.55,-.05)):1;panel.style.clipPath=w<1?`inset(0 ${f((1-w)*100)}% 0 0 round ${nar?0:28}px)`:'';
  }
  /* ── each project's own choreography. e is local progress: <0 arriving, 0–1 present, >1 leaving ── */
  const IN=(e,k)=>k===0?seg(e,-.5,.05):seg(e,-.16,.12),OUT=(e,k)=>k===5?0:seg(e,.86,1.14);
  const MOT=[
    function dd(o,e,k){const a=io(IN(e,k)),x=io(OUT(e,k)),L=nar?3:2;
      const r=P[0].layers[0][L],dx=50-(r[0]+r[2]/2),dy=46-(r[1]+r[3]/2),k1=io(seg(e,.14,.42));
      tf(o.research,dx*(1-k1),dy*(1-k1)+12*(1-a)-10*x,mix(1.5,1,k1),0,a*(1-x));
      const kh=io(seg(e,.26,.5));tf(o.hero,0,34*(1-kh)-14*x,mix(1.07,1,kh),0,seg(e,.26,.34)*(1-x));
      const rd=seg(e,.46,.6);o.ring.style.strokeDashoffset=f(1-rd);o.ringBox.style.opacity=f((rd>0?1:0)*(1-x));
      const lb=seg(e,.56,.66);o.label.style.opacity=f(sat(lb*4)*(1-x));o.label.style.transform=`translateY(-50%) scale(${f(Math.max(.01,back(lb)))})`;
      const kp=io(seg(e,.58,.76));tf(o.phone,0,-28*(1-kp)-18*x,1,0,seg(e,.58,.66)*(1-x));
      const kt=io(seg(e,.64,.82));tf(o.tips,26*(1-kt),-22*x,1,0,seg(e,.64,.72)*(1-x));
      count(0,seg(e,.5,.86))},
    function ath(o,e,k){const a=io(IN(e,k)),x=io(OUT(e,k)),spin=(e-.2)*34;
      tf(o.wheel,-64*(1-a)-56*x,0,1,-170*(1-a)-150*x+spin,seg(e,-.16,-.04)*(1-seg(e,1,1.14)));
      const kd=io(seg(e,.08,.4)),kt=io(seg(e,.16,.48));
      tf(o.dash,0,58*(1-kd)-20*x,1,3*(1-kd),seg(e,.08,.16)*(1-x));tf(o.tasks,0,72*(1-kt)-30*x,1,-3*(1-kt),seg(e,.16,.24)*(1-x));
      if(o.roadmap){const kr=io(seg(e,.42,.64));tf(o.roadmap,-36*(1-kr)-30*x,0,1,0,seg(e,.42,.5)*(1-x));
        o.roadmap.firstChild.style.objectPosition='0 '+f(seg(e,.5,.92)*55)+'%'}},
    function wt(o,e,k){const x=io(OUT(e,k)),S={arch:[-34,-24,-12,.82],cat:[-30,34,9,.8],asst:[32,-30,8,.8],plan:[34,30,-9,.82]};
      ['arch','cat','asst','plan'].forEach((key,i)=>{const s=S[key],kk=io(seg(e,-.16+i*.06,.3+i*.06)),el=o[key];if(!el)return;
        const l=P[2].layers[i],r=nar?l[3]:l[2],cx=50-(r[0]+r[2]/2),cy=50-(r[1]+r[3]/2);
        tf(el,s[0]*(1-kk)+cx*.75*x,s[1]*(1-kk)+cy*.75*x,mix(s[3],1,kk)*(1-.3*x),s[2]*(1-kk),seg(e,-.16+i*.06,-.06+i*.06)*(1-x))});
      o.links.forEach((p,i)=>{const d=io(seg(e,.34+i*.07,.5+i*.07));p.style.strokeDashoffset=f(1-d);p.style.opacity=f((d>0?1:0)*(1-x))});
      o.nodes.forEach((n,i)=>{const d=seg(e,.34+(i>>1)*.07+(i&1)*.12,.4+(i>>1)*.07+(i&1)*.12);n.style.transform=`translate(-50%,-50%) scale(${f(Math.max(.01,back(d)))})`;n.style.opacity=f(sat(d*3)*(1-x))});
      const pt=seg(e,.62,.9);if(pt>0&&pt<1&&x<1){const seq=o.pts,u=pt*seq.length,j=Math.min(seq.length-1,u|0),q=io(u-j),[[x1,y1],[x2,y2]]=seq[j],mx=(x1+x2)/2+(y2-y1)*.18,my=(y1+y2)/2-(x2-x1)*.18,
        bx=(1-q)*(1-q)*x1+2*(1-q)*q*mx+q*q*x2,by=(1-q)*(1-q)*y1+2*(1-q)*q*my+q*q*y2;o.pulse.style.left=f(bx)+'%';o.pulse.style.top=f(by)+'%';o.pulse.style.opacity=1}else o.pulse.style.opacity=0},
    function ar(o,e,k){const a=io(IN(e,k)),x=io(OUT(e,k)),L=nar?3:2;
      const r=P[3].layers[0][L],big=nar?[2,6,96,56]:[5,12,90,62],kz=io(seg(e,.34,.6)),sc=mix(big[2]/r[2],1,kz);
      const dx=(big[0]+big[2]/2)-(r[0]+r[2]/2),dy=(big[1]+big[3]/2)-(r[1]+r[3]/2);
      tf(o.flow,dx*(1-kz)-46*x,dy*(1-kz)+10*(1-a),sc,0,a*(1-x));
      /* the camera tracks through the workflow, from inputs to outputs, before pulling back */
      const pan=seg(e,-.05,.42),zi=mix(1.85,1,kz);o.flow.firstChild.style.transform=`translateX(${f(mix(22,-22,pan)*(1-kz))}%) scale(${f(zi)})`;
      const w=io(seg(e,.5,.74));o.shoot.style.clipPath=`inset(0 ${f((1-w)*100)}% 0 0 round 10px)`;tf(o.shoot,-46*x,0,1,0,(w>0?1:0)*(1-x));
      const sl=P[3].layers[1][L];o.scan.style.cssText=`left:${f(sl[0]+sl[2]*w)}%;top:${sl[1]}%;height:${sl[3]}%;opacity:${w>0&&w<1?1:0}`;
      const ku=io(seg(e,.66,.84));tf(o.ugc,-46*x,18*(1-ku),1,0,seg(e,.66,.74)*(1-x))},
    function by(o,e,k){const a=io(IN(e,k)),x=io(OUT(e,k)),drift=seg(e,.5,1.14)-.5;
      const ks=io(seg(e,.1,.42));
      o.tiles.forEach((t,i)=>{const c=i%3,r=i/3|0,col=[1,-1,1][c]*(nar?5:7)*drift*2;
        if(i===4){/* one product first, large; then it takes its place among many */
          tf(t,0,col+8*(1-a),mix(nar?2.4:2.6,1,ks),0,a*(1-x))}
        else{const d=Math.max(Math.abs(c-1),Math.abs(r-1))+(c!==1&&r!==1?.5:0),st=.3+d*.1+i*.012,kk=seg(e,st,st+.22);
          tf(t,0,col,mix(.55,1,back(kk,1.2))*(1-.12*x),0,sat(kk*3)*(1-x))}})},
    function em(o,e,k){const a=io(IN(e,k));
      tf(o.flow,0,22*(1-a),1,0,a);
      const s=seg(e,.12,.5),u=s*3,j=Math.min(2,u|0),q=io(u-j),bp=o.boxPos,cx=i=>bp[i][0]+bp[i][2]/2,cy=bp[0][1]+bp[0][3]/2;
      o.signal.style.left=f(mix(cx(j),cx(j+1),q))+'%';o.signal.style.top=f(cy)+'%';o.signal.style.opacity=f(seg(e,.08,.14)*(1-seg(e,.5,.56)));
      o.boxes.forEach((b,i)=>{const lit=seg(e,.12+i*.12-.02,.12+i*.12+.04);b.style.opacity=f(lit)});
      o.chips.forEach((c,i)=>{const kk=seg(e,.52+i*.09,.7+i*.09);tf(c,0,12*(1-io(kk)),mix(.96,1,back(kk)),0,sat(kk*2.5));
        o.drops[i].style.transform=`scaleY(${f(io(seg(e,.48+i*.09,.56+i*.09)))})`})}];
  function count(k,p){const st=steps[k];if(!st)return;st.querySelectorAll('.outcomes dt').forEach((dt,i)=>{const fin=dt.dataset.final;if(!fin)return;const kk=sat((p-i*.12)/.7);
    if(kk>=1){if(dt.textContent!==fin)dt.textContent=fin;return}
    const m=fin.match(/(\d+)k\s*→\s*(\d+)k/);if(m){dt.textContent=m[1]+'k → '+Math.round(mix(+m[1],+m[2],kk))+'k';return}
    const n=fin.match(/[\d.]+/);if(!n)return;const dec=(n[0].split('.')[1]||'').length;dt.textContent=fin.replace(n[0],mix(fin.includes('×')?1:0,+n[0],kk).toFixed(dec))})}
  function draw(){
    panelAt(Gs);
    groups.forEach((g,k)=>{const e=Gs-k,on=e>-.6&&e<1.2;g.style.visibility=on?'visible':'hidden';if(on||g._e!==undefined&&g._e!==e&&(g._e>-.6&&g._e<1.2)){MOT[k](E[k],e,k);g._e=e}});
    /* outcomes light in step with the artwork; the index follows */
    steps.forEach((s,k)=>{const e=Gs-k;s.querySelectorAll('.outcomes>div').forEach((d,i)=>d.classList.toggle('lit',reduced.matches||e>.42+i*.12))});
    dots.forEach((d,i)=>d.style.setProperty('--p',f(sat(Gs-i))));
    const a=Math.max(0,Math.min(5,Math.floor(Gs+.12)));if(a!==active){active=a;steps.forEach((s,i)=>s.classList.toggle('on',i===a));dots.forEach((d,i)=>d.classList.toggle('on',i===a))}
  }
  function tick(n){const dt=last?Math.min(.05,(n-last)/1000):1/60;last=n;const d=G-Gs;
    Gs+=d*(1-Math.exp(-dt*api.k));if(Math.abs(G-Gs)<.0006)Gs=G;draw();if(Gs!==G)raf=requestAnimationFrame(tick);else{raf=0;last=0}}
  const api={k:10,
    measure(){if(nar!==NARROW.matches)build();
      const y=scrollY;tops=steps.map(s=>{const r=s.getBoundingClientRect();return [r.top+y,r.height]});
      /* the frame keeps its composed aspect and fits the stage at any viewport height */
      const [fw,fh]=FRAME[nar?'narrow':'wide'],idx=stage.querySelector('.ws-index'),aw=stage.clientWidth,ah=stage.clientHeight-(idx?idx.offsetHeight+14:0)-(nar?10:0);
      const sc=Math.min(aw/fw,ah/fh);FW=Math.max(1,fw*sc);FH=Math.max(1,fh*sc);frame.style.width=f(FW)+'px';frame.style.height=f(FH)+'px';draw()},
    update(h,y,speed,snap){
      if(!tops.length)return;
      const line=h*(nar?.74:.5);let g=-1;
      for(let k=0;k<tops.length;k++){const [t,ht]=tops[k];if(line>=t)g=k+Math.min(1.2,(line-t)/ht)}
      if(g===-1){const [t]=tops[0];g=-Math.min(1,(t-line)/(h*.6))}
      g=Math.min(g,5+(nar?1:.92));G=g;
      /* reduced motion: each project's finished composition, swapped at the boundaries */
      if(snap||reduced.matches){const k=Math.max(0,Math.min(5,Math.round(g-.36)));Gs=k+.8;G=Gs;cancelAnimationFrame(raf);raf=0;draw();return}
      api.k=10+Math.min(30,speed/120);
      if(Math.abs(G-Gs)>1.1){Gs=G;draw();return} /* fast travel resolves to the right state at once */
      if(!raf&&G!==Gs){last=0;raf=requestAnimationFrame(tick)}},
    get state(){return {G,Gs,active}}};
  build();Gs=G;draw();
  NARROW.addEventListener?.('change',()=>{build();api.measure()});
  window.Works=Object.assign(window.Works||{},{api});
  return api;
}
window.Works={mount:works};
})();
