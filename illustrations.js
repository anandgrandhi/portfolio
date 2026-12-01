/* Illustrations — bespoke scenes on one material system.
   Each scene is authored as a finished still composition, then given a short, time-based performance.
   API: Illo.create(kind, mount) → {duration, seek(t), play(), settle(), reset(), state}
     seek(t) is a pure function of time, so the lab can scrub it and the page can settle it instantly.
   Material: pale steel structure (flat fills, no outlines), white paper objects with a hairline edge,
   graphite fixings, and colour used only for state. Every scene shares the same stroke weights. */
(()=>{
'use strict';
const NS='http://www.w3.org/2000/svg';
const clamp=x=>x<0?0:x>1?1:x, mix=(a,b,t)=>a+(b-a)*t, seg=(t,a,b)=>clamp((t-a)/(b-a));
/* Cubic-bezier easing (Material motion curves). */
function bez(x1,y1,x2,y2){const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
  const X=t=>((ax*t+bx)*t+cx)*t,Y=t=>((ay*t+by)*t+cy)*t,dX=t=>(3*ax*t+2*bx)*t+cx;
  return x=>{if(x<=0)return 0;if(x>=1)return 1;let t=x;for(let i=0;i<6;i++){const d=dX(t);if(Math.abs(d)<1e-6)break;t-=(X(t)-x)/d}return Y(clamp(t))}}
const E={std:bez(.2,0,0,1),emph:bez(.05,.7,.1,1),accel:bez(.3,0,.8,.15),io:bez(.65,0,.35,1),out:bez(.22,1,.36,1)};
/* Damped oscillation for follow-through: starts at amp, settles to 0. */
const ring=(t,freq,decay)=>t<=0?0:Math.exp(-decay*t)*Math.sin(t*freq*Math.PI*2);
const f=v=>(+v).toFixed(2);
function svg(markup,cls,vb){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',vb);s.setAttribute('class','illo '+cls);s.setAttribute('aria-hidden','true');s.innerHTML=markup;return s}
const q=(root,id)=>root.querySelector('[data-k="'+id+'"]');
const T=(n,v)=>{if(n&&n._t!==v){n._t=v;n.setAttribute('transform',v)}};
const O=(n,v)=>{v=clamp(v).toFixed(3);if(n&&n._o!==v){n._o=v;n.style.opacity=v}};
const A=(n,k,v)=>{v=typeof v==='number'?f(v):v;if(n&&n['_'+k]!==v){n['_'+k]=v;n.setAttribute(k,v)}};

/* ——— shared component markup ——— */
const C={
  /* A structural pipe with rounded ends. */
  pipe:(d,w=12,cls='m-struct')=>`<path class="${cls} m-pipe" d="${d}" stroke-width="${w}"/>`,
  /* Pivot: steel boss with a graphite pin. */
  pivot:(x,y,r=9)=>`<g transform="translate(${x} ${y})"><circle class="m-joint" r="${r}"/><circle class="m-bolt" r="${(r*.42).toFixed(1)}"/></g>`,
  /* Collar where a pipe meets another. */
  collar:(x,y,w=22,h=10,rot=0)=>`<rect class="m-joint" x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${h/2}" transform="rotate(${rot} ${x} ${y})"/>`,
  /* Foot on the floor. */
  foot:(x,y,w=96)=>`<rect class="m-joint" x="${x-w/2}" y="${y}" width="${w}" height="14" rx="7"/><rect class="m-struct" x="${x-14}" y="${y-12}" width="28" height="14" rx="4"/>`,
};

/* ═══ Daily Digest — the daily assembler ════════════════════════════════════════════════════════════
   A day dial advances and releases a trolley; the trolley chooses one card from a library of content,
   carries it through a personalisation lens (where it takes on colour), and posts it into the display —
   the real Daily Digest reminder switches on and its bell rings. A return signal runs the feedback loop
   back to the dial and marks the day: one more day in the streak. */
function dailyDigest(mount,art){
  const W=1200,H=720;
  const cards=[ // shelf cards [x, shelfY, rot, band]
    [132,290,-5,'blue'],[208,290,4,'green'],
    [128,380,-3,'red'],[168,380,0,'grey',1],[210,380,6,'blue'],
    [132,470,3,'green'],[170,470,-4,'grey'],[208,470,2,'red']];
  const card=(x,y,r,band,key)=>`<g ${key?'data-k="pick"':''} transform="translate(${x} ${y-30}) rotate(${r})"><g data-k="${key?'pickBody':''}">
      <rect class="m-paper" x="-19" y="-25" width="38" height="50" rx="6"/>
      <rect class="m-band m-${band}" ${key?'data-k="band"':''} x="-19" y="-25" width="38" height="11" rx="6"/><rect class="m-band m-${band}" ${key?'data-k="band2"':''} x="-19" y="-19" width="38" height="5"/>
      <path class="m-ink" d="M-11 -2 H11 M-11 6 H6 M-11 14 H9"/></g></g>`;
  const dial={x:480,y:428,r:62},ticks=7,tickA=i=>-90+i*360/ticks;
  const tickPos=i=>{const a=tickA(i)*Math.PI/180;return [dial.x+Math.cos(a)*44,dial.y+Math.sin(a)*44]};
  const loop='M1152 352 H1170 Q1188 352 1188 334 V126 Q1188 108 1170 108 H578 Q560 108 560 126 V330 Q560 356 536 372';
  const m=`
  <defs>
    <clipPath id="dd-screen"><rect x="796" y="256" width="340" height="191" rx="8"/></clipPath>
    <clipPath id="dd-slot"><rect x="900" y="120" width="140" height="118"/></clipPath>
    <radialGradient id="dd-shadow"><stop offset="0" stop-color="#3c4043" stop-opacity=".16"/><stop offset="1" stop-color="#3c4043" stop-opacity="0"/></radialGradient>
  </defs>
  <!-- floor shadows -->
  <ellipse cx="170" cy="656" rx="120" ry="10" fill="url(#dd-shadow)"/><ellipse cx="480" cy="656" rx="80" ry="8" fill="url(#dd-shadow)"/><ellipse cx="966" cy="656" rx="150" ry="11" fill="url(#dd-shadow)"/>
  <!-- feedback loop (behind everything it crosses) -->
  ${C.pipe(loop,14)}
  <path data-k="loopLit" class="m-lit" d="${loop}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>
  ${C.collar(560,180,24,12,90)}${C.collar(1188,230,24,12,0)}
  <!-- base rail and feet -->
  ${C.pipe('M96 600 H1120',12)}
  ${C.foot(170,642,150)}${C.foot(480,642,96)}${C.foot(966,642,170)}
  <rect class="m-struct" x="156" y="600" width="28" height="42" rx="4"/><rect class="m-struct" x="952" y="600" width="28" height="42" rx="4"/><rect class="m-struct" x="466" y="600" width="28" height="42" rx="4"/>
  <!-- library: two posts, three shelves -->
  ${C.pipe('M96 180 V600',12)}${C.pipe('M244 180 V600',12)}
  ${C.pipe('M96 290 H244',8,'m-joint')}${C.pipe('M96 380 H244',8,'m-joint')}${C.pipe('M96 470 H244',8,'m-joint')}
  ${[290,380,470].map(y=>C.pivot(96,y,7)+C.pivot(244,y,7)).join('')}
  ${cards.map(c=>card(...c)).join('')}
  <!-- track -->
  ${C.pipe('M70 180 H1010',14)}
  ${C.pivot(70,180,10)}${C.pivot(1010,180,10)}${C.pivot(244,180,8)}${C.pivot(96,180,8)}
  <!-- trip rod from dial to the track latch -->
  <g data-k="rod">${C.pipe('M480 214 V362',8,'m-joint')}<rect class="m-dark" x="470" y="200" width="20" height="14" rx="4"/></g>
  ${C.pipe('M480 490 V600',12)}
  <!-- dial -->
  <g transform="translate(${dial.x} ${dial.y})">
    <circle class="m-joint" r="${dial.r+8}"/><circle class="m-paper" r="${dial.r}"/>
    ${Array.from({length:ticks},(_,i)=>`<g data-k="tick${i}" transform="rotate(${f(tickA(i)+90)})"><rect class="m-tick" x="-4" y="-54" width="8" height="17" rx="4"/></g>`).join('')}
    <circle class="m-struct" r="30"/>
    <g data-k="hand"><path class="m-hand" d="M0 8 V-34"/><circle class="m-yellow" cy="-34" r="5"/></g>
    <circle class="m-dark" r="7"/><circle class="m-joint" r="2.6"/>
  </g>
  <!-- intake on the dial where the loop arrives -->
  <rect class="m-joint" x="526" y="362" width="22" height="12" rx="6" transform="rotate(-34 537 368)"/>
  <!-- lens: personalisation -->
  <g data-k="lens" transform="translate(640 180)">
    ${C.pipe('M0 0 V78',8,'m-joint')}
    <g transform="translate(0 120)"><circle class="m-glass" r="40"/><circle class="m-rim" r="40" stroke-width="9"/><path class="m-glint" d="M-22 -14 A26 26 0 0 1 -8 -26"/></g>
  </g>
  ${C.pivot(640,180,9)}
  <!-- trolley arm: behind the display, so posting the card reads as going into the slot -->
  <g data-k="armOuter"><g data-k="armWrap"><rect data-k="arm" class="m-dark" x="-3" y="190" width="6" height="80" rx="3"/>
      <g data-k="claw"><rect class="m-dark" x="-14" y="-4" width="28" height="8" rx="4"/><path data-k="jawL" class="m-jaw" d="M-11 2 V12"/><path data-k="jawR" class="m-jaw" d="M11 2 V12"/></g></g></g>
  <!-- display -->
  ${C.pipe('M966 464 V600',22)}
  <rect class="m-struct" x="780" y="240" width="372" height="224" rx="18"/>
  <rect class="m-joint" x="788" y="248" width="356" height="207" rx="12"/>
  <g clip-path="url(#dd-screen)">
    <image data-k="art" href="${art.src}" x="796" y="256" width="340" height="191" preserveAspectRatio="xMidYMid slice"/>
    <rect data-k="off" class="m-off" x="796" y="256" width="340" height="191"/>
  </g>
  <rect class="m-dark" x="930" y="232" width="72" height="10" rx="5"/>
  <!-- bell -->
  <g transform="translate(1118 240)">${C.pipe('M0 0 V-26',6,'m-joint')}
    <g data-k="bell" transform="translate(0 -26)"><path class="m-dark" d="M-15 18 Q-15 -12 0 -14 Q15 -12 15 18 Z"/><rect class="m-dark" x="-19" y="16" width="38" height="6" rx="3"/><circle data-k="clapper" class="m-yellow" cy="25" r="5"/></g></g>
  <!-- trolley (moves) -->
  <g data-k="trolley">
    <rect class="m-dark" x="-26" y="166" width="52" height="28" rx="8"/><circle class="m-joint" cx="-13" cy="180" r="4"/><circle class="m-joint" cx="13" cy="180" r="4"/>
  </g>
  <!-- the return signal -->
  <circle data-k="signal" class="m-signal" r="9"/>
  <!-- personalisation glints -->
  <g data-k="spark" transform="translate(640 300)" class="m-spark"><path d="M54 -6 L66 -10 M54 6 L66 10 M50 16 L58 24"/></g>`;
  const s=svg(m,'illo-dd','20 76 1180 604');mount.append(s);
  const K=n=>q(s,n);
  const trolley=K('trolley'),arm=K('arm'),claw=K('claw'),jawL=K('jawL'),jawR=K('jawR'),pick=K('pick'),pickBody=K('pickBody'),band=K('band'),band2=K('band2');
  const hand=K('hand'),rod=K('rod'),lens=K('lens'),off=K('off'),bell=K('bell'),clapper=K('clapper'),signal=K('signal'),spark=K('spark'),loopLit=K('loopLit');
  const tick=Array.from({length:ticks},(_,i)=>K('tick'+i));
  const loopPath=s.querySelector('.m-pipe');const loopLen=loopPath.getTotalLength?loopPath.getTotalLength():0;
  const shelf={x:168,y:350},park=480,post=966;
  const carryLen=80,grabLen=128,dropLen=40;
  /* Timeline (seconds). */
  const D=3.0;
  function seek(t){
    t=Math.max(0,Math.min(D,t));
    /* 1 · the day turns: anticipation, then the hand sweeps to the seventh day with a little overshoot. */
    const a0=tickA(5),a1=tickA(6),pull=E.std(seg(t,0,.16))*(1-seg(t,.16,.22)),sweep=E.emph(seg(t,.17,.5));
    const handA=a0+90-6*pull+(a1-a0)*sweep+ring(t-.5,2.4,7)*5*seg(t,.5,.52);
    T(hand,`rotate(${f(handA)})`);
    /* the cam lifts the rod, which releases the trolley */
    const lift=Math.sin(Math.PI*seg(t,.38,.6));T(rod,`translate(0 ${f(-9*lift)})`);
    /* 2 · trolley: park → library (accelerate, then decelerate with the arm swinging behind) */
    const go1=E.io(seg(t,.5,.98)),go2=E.io(seg(t,1.38,1.98));
    let x=mix(park,shelf.x,go1);x=mix(x,post,go2);
    const vel=(seg(t,.5,.98)>0&&seg(t,.5,.98)<1?-1:0)+(seg(t,1.38,1.98)>0&&seg(t,1.38,1.98)<1?1:0);
    /* pendulum lag of the hanging arm: swings against acceleration, rings out after each stop */
    const swing=-vel*7*Math.sin(Math.PI*Math.max(seg(t,.5,.98),seg(t,1.38,1.98)))+ring(t-.98,1.6,6)*6*(t<1.38?1:0)+ring(t-1.98,1.6,5)*-8;
    T(trolley,`translate(${f(x)} 0)`);T(K('armOuter'),`translate(${f(x)} 0)`);
    /* 3 · arm length: carry height → reach down to the card → lift it → lower into the slot */
    const down=E.std(seg(t,.98,1.16)),up=E.std(seg(t,1.2,1.38)),drop=E.accel(seg(t,1.98,2.12));
    const back=E.std(seg(t,2.16,2.42));
    let L=mix(carryLen,grabLen,down);L=mix(L,carryLen,up);L=mix(L,carryLen+dropLen,drop);L=mix(L,carryLen-22,back);
    const sw=t>1.38||t<.98?swing:0;
    A(arm,'height',L);T(claw,`translate(0 ${f(190+L)})`);T(K('armWrap'),`rotate(${f(sw)} 0 180)`);
    /* jaws close on the card */
    const grip=E.std(seg(t,1.12,1.2))*(1-E.std(seg(t,2.08,2.14)));T(jawL,`translate(${f(4*grip)} 0)`);T(jawR,`translate(${f(-4*grip)} 0)`);
    /* 4 · the chosen card: on the shelf, then held in the claw (it straightens as it is lifted), then posted */
        if(t<1.18){T(pick,`translate(${shelf.x} ${shelf.y})`);O(pick,1)}
    else{const r=sw*1.0,lifted=E.std(seg(t,1.18,1.32));
      /* the card hangs from the claw, so it follows the arm's swing about the trolley axle */
      const th=sw*Math.PI/180,d=L+38,cx=x-Math.sin(th)*d,cy=180+Math.cos(th)*d;
      T(pick,`translate(${f(cx)} ${f(cy)}) rotate(${f(r*(.4+.6*lifted))})`);O(pick,t>2.14?0:1)}
    /* squash as the claw takes the weight */
    const sq=Math.sin(Math.PI*seg(t,1.16,1.32));T(pickBody,`scale(${f(1+.06*sq)} ${f(1-.08*sq)})`);
    /* 5 · personalisation: as the card passes behind the lens it takes on colour; the lens nods */
    const pass=seg(x,600,680)*(go2>0?1:0);
    [band,band2].forEach(b=>b&&b.classList.toggle('m-yellow',pass>.5));
    [band,band2].forEach(b=>b&&b.classList.toggle('m-grey',pass<=.5));
    T(lens,`translate(640 180) rotate(${f(go2>0&&go2<1?-6*Math.sin(Math.PI*seg(x,560,760)):ring(t-1.7,1.4,4)*3)})`);
    O(spark,Math.sin(Math.PI*seg(t,1.6,1.86)));T(spark,`translate(640 300) scale(${f(.8+.3*seg(t,1.6,1.86))})`);
    /* 6 · the display switches on top-down; the bell rings out */
    const on=E.emph(seg(t,2.12,2.42));A(off,'height',191*(1-on));A(off,'y',256+191*on);
    const ringT=t-2.18;T(bell,`translate(0 -26) rotate(${f(t>2.18?ring(ringT,3.2,3.4)*16:0)})`);T(clapper,`translate(${f(t>2.18?ring(ringT-.04,3.2,3.4)*-5:0)} 0)`);
    /* 7 · the return signal travels the feedback loop to the dial; the day is marked */
    const run=E.io(seg(t,2.24,2.82));
    if(loopLen&&run>0&&run<1){const p=loopPath.getPointAtLength(run*loopLen);A(signal,'cx',p.x);A(signal,'cy',p.y);O(signal,1)}else O(signal,0);
    A(loopLit,'stroke-dashoffset',1-run);O(loopLit,1-seg(t,2.8,3.0));
    tick.forEach((n,i)=>n.classList.toggle('on',i<6||t>=2.82));
    /* the new day's mark lands with a small squash-and-recover */
    const pop=Math.sin(Math.PI*seg(t,2.82,2.98));T(tick[6],`rotate(${f(tickA(6)+90)}) translate(0 -45.5) scale(${f(1+.35*pop)} ${f(1-.2*pop)}) translate(0 45.5)`);
  }
  return {s,D,seek};
}

/* ═══ Athena Education — the planner ═══════════════════════════════════════════════════════════════
   Loose records (grades, notes, activities) fall into a hopper and through a glass tube to a sorting
   wheel. The wheel turns a quarter at a time, filing each record down a chute onto one neat stack.
   With the record complete, the roller on the planning board turns and the student's plan — the real
   Arete screens — unfurls into place, each weighted bar bouncing once before it settles. */
function athena(mount,art){
  const sheets=[[74,96,-24],[196,70,18],[120,146,8],[240,128,-14]];
  const sheet=(i)=>`<g data-k="sh${i}"><rect class="m-paper" x="-26" y="-18" width="52" height="36" rx="5"/><path class="m-ink" d="M-16 -6 H14 M-16 2 H8 M-16 10 H12"/><rect class="m-band m-blue" x="-26" y="-18" width="8" height="36" rx="4"/></g>`;
  const stackSheet=(i)=>`<g data-k="st${i}"><rect class="m-paper" x="-64" y="-8" width="128" height="16" rx="4"/><rect class="m-blue" x="-64" y="-8" width="12" height="16" rx="4"/></g>`;
  const panel=(i,x,y,w,h,src)=>`<g data-k="pn${i}">
      <clipPath id="ath-c${i}"><rect data-k="pc${i}" x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>
      <g clip-path="url(#ath-c${i})"><image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/></g>
      <g data-k="bar${i}"><rect class="m-dark" x="${x-6}" y="-5" width="${w+12}" height="10" rx="5"/></g>
      <rect class="m-joint" x="${x-10}" y="${y-14}" width="${w+20}" height="18" rx="9"/><g data-k="roll${i}"><path class="m-rollmark" d="M${x} ${y-5} H${x+w}" stroke-dasharray="6 10"/></g>
    </g>`;
  const m=`
  <defs><radialGradient id="ath-shadow"><stop offset="0" stop-color="#3c4043" stop-opacity=".16"/><stop offset="1" stop-color="#3c4043" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="160" cy="756" rx="110" ry="9" fill="url(#ath-shadow)"/><ellipse cx="680" cy="756" rx="250" ry="11" fill="url(#ath-shadow)"/>
  <!-- planning board -->
  ${C.pipe('M474 160 V742',14)}${C.pipe('M926 160 V742',14)}
  <rect class="m-struct" x="452" y="150" width="496" height="520" rx="18"/><rect class="m-board" x="466" y="164" width="468" height="492" rx="10"/>
  ${Array.from({length:8},(_,r)=>Array.from({length:10},(_,c)=>`<circle class="m-hole" cx="${490+c*49}" cy="${190+r*62}" r="2.6"/>`).join('')).join('')}
  ${C.foot(474,742,90)}${C.foot(926,742,90)}
  <!-- shelf for the record stack -->
  ${C.pipe('M430 640 H624',10,'m-joint')}${C.pivot(430,640,7)}
  ${Array.from({length:4},(_,i)=>stackSheet(i)).join('')}
  <!-- hopper, tube, wheel -->
  <path class="m-struct" d="M70 196 H250 L184 272 H136 Z"/><rect class="m-joint" x="62" y="188" width="196" height="14" rx="7"/>
  <rect class="m-glass" x="134" y="272" width="52" height="150" rx="6"/><path class="m-rim" stroke-width="6" d="M134 272 V422 M186 272 V422"/>
  ${C.collar(160,272,64,12)}${C.collar(160,422,64,12)}
  ${C.pipe('M160 560 V742',14)}${C.foot(160,742,120)}
  <!-- chute -->
  ${C.pipe('M232 500 L404 620',16,'m-joint')}
  <g data-k="wheel" transform="translate(160 500)">
    <circle class="m-joint" r="78"/><circle class="m-struct" r="70"/>
    ${[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path class="m-cup" d="M-22 -70 V-44 Q-22 -36 -14 -36 H14 Q22 -36 22 -44 V-70"/></g>`).join('')}
    <circle class="m-dark" r="12"/><circle class="m-joint" r="4"/>
  </g>
  ${sheets.map((_,i)=>sheet(i)).join('')}
  <g data-k="fly">${sheet('f')}</g>
  <!-- plan: the real screens unfurl from the rollers -->
  ${panel(0,492,200,200,356,art.a)}${panel(1,716,236,200,356,art.b)}`;
  const s=svg(m,'illo-ath','30 40 940 740');mount.append(s);
  const K=n=>q(s,n);
  const sh=sheets.map((_,i)=>K('sh'+i)),st=[0,1,2,3].map(i=>K('st'+i)),fly=K('fly'),wheel=K('wheel');
  const pn=[{x:492,y:200,h:356},{x:716,y:236,h:356}];
  const D=3.6,neck=[160,276];
  function seek(t){
    t=Math.max(0,Math.min(D,t));
    /* 1 · records fall: accelerate, straighten as they funnel, vanish into the tube */
    sheets.forEach(([x,y,r],i)=>{const a=.05+i*.16,k=E.accel(seg(t,a,a+.55));
      const px=mix(x,neck[0],k),py=mix(y,neck[1],k),rr=mix(r,0,E.std(seg(t,a+.25,a+.55)));
      T(sh[i],`translate(${f(px)} ${f(py)}) rotate(${f(rr)}) scale(${f(mix(1,.82,k))})`);O(sh[i],1-seg(t,a+.5,a+.58))});
    /* 2 · the wheel turns a quarter per record — anticipation, step, settle — and files it down the chute */
    let ang=0;for(let i=0;i<4;i++){const a=1.0+i*.34,pre=Math.sin(Math.PI*seg(t,a-.1,a))*-5,step=E.emph(seg(t,a,a+.24));ang+=90*step+(step<=0?pre:0)+(t>a+.24?ring(t-a-.24,2.2,9)*4*(t<a+.34?1:0):0)}
    T(wheel,`translate(160 500) rotate(${f(ang)})`);
    /* the record in flight down the chute, then laid on the stack with a soft squash */
    let flying=-1;for(let i=0;i<4;i++){const a=1.12+i*.34;if(t>=a&&t<a+.3)flying=i}
    if(flying>=0){const a=1.12+flying*.34,k=E.accel(seg(t,a,a+.3));T(fly,`translate(${f(mix(236,520,k))} ${f(mix(500,626-flying*16-16,k))}) rotate(${f(mix(34,0,k))}) scale(${f(mix(.82,1,k))})`);O(fly,1)}else O(fly,0);
    st.forEach((n,i)=>{const a=1.42+i*.34,on=t>=a,sq=Math.sin(Math.PI*seg(t,a,a+.16));T(n,`translate(535 ${626-i*16}) scale(${f(1+.06*sq)} ${f(1-.25*sq)})`);O(n,on?1:0)});
    /* 3 · the plan unfurls: each roller turns, the weighted bar drops with overshoot and rings out */
    pn.forEach((p,i)=>{const a=2.5+i*.16,k=E.std(seg(t,a,a+.62)),bounce=t>a+.62?ring(t-a-.62,1.8,6)*.035:0,v=clamp(k)+bounce;
      const hh=p.h*Math.max(0,Math.min(1.04,v));A(K('pc'+i),'height',Math.max(.01,hh));T(K('bar'+i),`translate(0 ${f(p.y+hh)})`);
      O(K('bar'+i),k>0?1:0);A(K('roll'+i).firstElementChild,'stroke-dashoffset',f(-k*48))});
  }
  return {s,D,seek};
}

/* ═══ Career · BYJU'S — foundations for scale ═════════════════════════════════════════════════════════
   First station of one continuous works. A gantry crane hand-builds the first column of modules — each
   locks in and takes its colour. The column becomes a template: three more rise from the foundation at
   once. A telescoping deck runs across them, pennants go up over the new columns, and the yellow node the
   deck carried keeps rolling, onto the conveyor that leads to the next station. */
function careerByjus(mount){
  const COL=[390,540,690,840],ROW=j=>532-j*56,SUP=[452,506,560],SX=104,UP=280,BY=212;
  const band={1:['green','green','blue'],2:['green','blue','red'],3:['blue','red','green']};
  const block=(k,b,fill)=>`<g data-k="${k}"><g data-k="${k}s">
      <rect class="m-paper" x="-56" y="-26" width="112" height="52" rx="8"/>
      <rect class="m-band m-grey" x="-56" y="-26" width="112" height="12" rx="6"/><rect class="m-band m-grey" x="-56" y="-20" width="112" height="6"/>
      ${fill?`<g data-k="${k}f"><rect class="m-band m-${fill}" x="0" y="-26" width="112" height="12" rx="6"/><rect class="m-band m-${fill}" x="0" y="-20" width="112" height="6"/></g>`:''}
      <path class="m-ink" d="M-40 0 H-6 M-40 10 H-14"/><rect class="m-cell" x="8" y="-5" width="14" height="14" rx="3"/><rect class="m-cell" x="28" y="-5" width="14" height="14" rx="3"/>
    </g></g>`;
  const risen=c=>`<g data-k="col${c}">${[0,1,2].map(j=>`<g transform="translate(${COL[c]} ${ROW(j)})"><g data-k="c${c}r${j}">${block('x','',0).replace('m-grey','m-'+band[c][j]).replace('m-grey','m-'+band[c][j]).replace(/data-k="x[sf]?"/g,'')}</g></g>`).join('')}</g>`;
  const m=`
  <defs>
    <clipPath id="cb-rise"><rect x="300" y="100" width="680" height="459"/></clipPath>
    <radialGradient id="cb-shadow"><stop offset="0" stop-color="#3c4043" stop-opacity=".16"/><stop offset="1" stop-color="#3c4043" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="620" cy="612" rx="380" ry="12" fill="url(#cb-shadow)"/><ellipse cx="104" cy="606" rx="80" ry="7" fill="url(#cb-shadow)"/>
  <!-- gantry -->
  ${C.pipe('M20 212 V600',16)}${C.pipe('M1020 212 V600',16)}${C.pipe('M0 212 H1040',18)}
  ${C.collar(20,212,34,14)}${C.collar(1020,212,34,14)}${C.foot(20,600,96)}${C.foot(1020,600,110)}
  <!-- supply pallet -->
  <rect class="m-joint" x="40" y="586" width="128" height="12" rx="6"/><rect class="m-struct" x="50" y="594" width="16" height="10" rx="3"/><rect class="m-struct" x="142" y="594" width="16" height="10" rx="3"/>
  <!-- conveyor to the next station -->
  ${C.pipe('M1110 400 V600',12)}${C.foot(1110,600,80)}
  <rect class="m-joint" x="946" y="393" width="290" height="14" rx="7"/>
  <g data-k="rollers">${Array.from({length:10},(_,i)=>`<g transform="translate(${972+i*26} 389)"><circle class="m-struct" r="8"/><path class="m-rollmark" d="M-4 0 H4"/></g>`).join('')}</g>
  <rect class="m-dark" x="1214" y="356" width="8" height="34" rx="4"/>
  <!-- template outlines -->
  ${[1,2,3].map(c=>`<rect data-k="gh${c}" class="m-ghost" x="${COL[c]-56}" y="394" width="112" height="164" rx="10"/>`).join('')}
  <!-- columns that rise from the foundation -->
  <g clip-path="url(#cb-rise)">${[1,2,3].map(risen).join('')}</g>
  <!-- foundation -->
  <rect class="m-struct" x="290" y="572" width="680" height="28" rx="6"/><rect class="m-joint" x="300" y="559" width="660" height="16" rx="8"/>
  ${[1,2,3].map(c=>`<rect class="m-dark" data-k="lift${c}" x="${COL[c]-30}" y="563" width="60" height="6" rx="3"/>`).join('')}
  <!-- hand-built modules -->
  ${[0,1,2].map(j=>block('b'+j,0,'green')).join('')}
  <!-- deck: four telescoping segments, the yellow node rides its tip -->
  ${[0,1,2,3].map(i=>`<g data-k="dk${i}"><rect class="m-joint" x="0" y="-12" width="164" height="12" rx="4"/><rect class="m-dark" x="154" y="-12" width="10" height="12" rx="3"/></g>`).join('')}
  <!-- feeder: the stowed deck waits in a housing bolted to the gantry post -->
  ${C.pipe('M252 400 V600',12)}${C.foot(252,600,72)}<rect class="m-struct" x="184" y="371" width="152" height="30" rx="9"/><rect class="m-joint" x="184" y="371" width="152" height="8" rx="4"/>${C.pivot(204,390,6)}${C.pivot(316,390,6)}
  ${[1,2,3].map((c,i)=>`<g data-k="pn${c}" transform="translate(${COL[c]} 381)"><g data-k="pnf${c}"><path class="m-hand" style="stroke-width:3" d="M0 0 V-58"/><path class="m-${['blue','red','green'][i]}" d="M2 -58 L34 -48 L2 -38 Z"/></g></g>`).join('')}
  <g data-k="ball"><circle class="m-signal" r="14"/><path class="m-rollmark" style="stroke:rgba(60,64,67,.45)" d="M-6 0 H6"/></g>
  <!-- crane: trolley, cable, spreader with two clamps -->
  <g data-k="trolley"><rect class="m-dark" x="-30" y="-16" width="60" height="26" rx="7"/><circle class="m-joint" cx="-15" cy="-14" r="6"/><circle class="m-joint" cx="15" cy="-14" r="6"/></g>
  <g data-k="rig"><path data-k="cable" class="m-hand" style="stroke-width:3"/><g data-k="spread"><rect class="m-dark" x="-70" y="-5" width="140" height="10" rx="5"/><circle class="m-joint" r="7"/>
    <path data-k="clL" class="m-jaw"/><path data-k="clR" class="m-jaw"/></g></g>`;
  const s=svg(m,'illo-cb','-24 176 1284 456');mount.append(s);
  const K=n=>q(s,n);
  const B=[0,1,2].map(j=>({g:K('b'+j),s:K('b'+j+'s'),f:K('b'+j+'f')})),trolley=K('trolley'),rig=K('rig'),cable=K('cable'),spread=K('spread'),clL=K('clL'),clR=K('clR');
  const ball=K('ball'),rollers=K('rollers').children;
  const cyc=j=>.3+j*.78,D=4.8;
  function seek(t){
    t=Math.max(0,Math.min(D,t));
    /* crane: where the trolley is, how long the cable is, whether the clamps hold, which module it carries */
    let x=620,hook=UP,grip=0,carry=-1,sw=0;
    if(t<.3)x=620+Math.sin(Math.PI*seg(t,0,.3))*14; // anticipation: the trolley eases back before it sets off
    for(let j=0;j<3;j++){const a=cyc(j);if(t<a)break;const from=j?COL[0]:620;
      const g1=seg(t,a,a+.16),lo=seg(t,a+.16,a+.27),cl=seg(t,a+.27,a+.31),li=seg(t,a+.31,a+.41),g2=seg(t,a+.41,a+.57),dn=seg(t,a+.57,a+.67),op=seg(t,a+.68,a+.72),rs=seg(t,a+.72,a+.8);
      x=t<a+.41?mix(from,SX,E.io(g1)):mix(SX,COL[0],E.io(g2));
      const gy=SUP[j]-30,py=ROW(j)-30;
      hook=t<a+.27?mix(UP,gy,E.std(lo)):t<a+.41?mix(gy,UP,E.std(li)):t<a+.68?mix(UP,py,E.std(dn)):mix(py,UP,E.std(rs));
      grip=t<a+.68?E.std(cl):1-E.std(op);
      if(t>=a+.31&&t<a+.68)carry=j;
      const dir1=SX<from?-1:1;
      if(g1>0&&g1<1)sw=dir1*6*Math.sin(2*Math.PI*g1);else if(t<a+.41)sw=ring(t-a-.16,1.5,6)*-dir1*4;
      if(g2>0&&g2<1)sw=9*Math.sin(2*Math.PI*g2);else if(t>=a+.57)sw=ring(t-a-.57,1.5,6)*-6;
    }
    const park=seg(t,2.66,2.98);if(park>0){x=mix(COL[0],930,E.io(park));sw=park<1?7*Math.sin(2*Math.PI*park):ring(t-2.98,1.5,6)*-5}
    const L=hook-BY,th=sw*Math.PI/180;
    T(trolley,`translate(${f(x)} ${BY})`);T(rig,`translate(${f(x)} ${BY}) rotate(${f(sw)})`);A(cable,'d',`M0 0 V${f(L)}`);T(spread,`translate(0 ${f(L)})`);
    const o=58+(1-grip)*10;A(clL,'d',`M${-o} 0 V34 H${-o+6}`);A(clR,'d',`M${o} 0 V34 H${o-6}`);
    /* modules: on the pallet, in the clamps, or locked into the column (land with a squash; colour wipes in) */
    B.forEach((b,j)=>{const a=cyc(j);
      if(j===carry){const d=L+30;T(b.g,`translate(${f(x-Math.sin(th)*d)} ${f(BY+Math.cos(th)*d)}) rotate(${f(sw)})`)}
      else if(t<a+.31)T(b.g,`translate(${SX} ${SUP[j]})`);
      else T(b.g,`translate(${COL[0]} ${ROW(j)})`);
      const sq=Math.sin(Math.PI*seg(t,a+.66,a+.78)),lift=Math.sin(Math.PI*seg(t,a+.29,a+.37));
      T(b.s,`translate(0 ${f(26*sq*.08)}) scale(${f(1+.05*sq-.02*lift)} ${f(1-.09*sq+.04*lift)})`);
      T(b.f,`translate(-56 0) scale(${f(E.std(seg(t,a+.68,a+.86)))} 1)`)});
    /* template outlines slide out from the finished column */
    [1,2,3].forEach((c,i)=>{const k=E.std(seg(t,2.5+i*.08,2.86+i*.08));T(K('gh'+c),`translate(${f((COL[0]-COL[c])*(1-k))} 0)`);
      O(K('gh'+c),Math.min(seg(t,2.5,2.6),1-seg(t,3.05+i*.1,3.3+i*.1)))});
    /* columns rise together, staggered — overshoot, settle, and a squash on the lift plate */
    [1,2,3].forEach((c,i)=>{const a=2.92+i*.1,k=E.emph(seg(t,a,a+.42)),y=(1-k)*172-(t>a+.42?ring(t-a-.42,1.8,7)*5:0);
      T(K('col'+c),`translate(0 ${f(y)})`);const p=Math.sin(Math.PI*seg(t,a-.08,a+.06));T(K('lift'+c),`translate(0 ${f(p*3)})`)});
    /* deck telescopes across, each segment a beat behind the last */
    /* deck telescopes out of the housing: the leading segment first, the others drawn after it */
    const ext=[0,1,2,3].map(i=>E.std(seg(t,3.5+(3-i)*.05,3.9+(3-i)*.05)));
    [0,1,2,3].forEach(i=>T(K('dk'+i),`translate(${f(178+(124+i*160)*ext[i])} 393)`));
    /* pennants go up over the new columns */
    [1,2,3].forEach((c,i)=>{const a=3.86+i*.09,k=E.emph(seg(t,a,a+.3)),w=t>a+.3?ring(t-a-.3,1.3,4)*6:0;T(K('pnf'+c),`scale(1 ${f(Math.max(.001,k))}) rotate(${f(w)})`);O(K('pn'+c),k>0?1:0)});
    /* the yellow node rides the deck tip; when the deck stops it keeps going, and rolls to the stop */
    const tip=178+(124+480)*ext[3]+144,rel=seg(t,4.02,4.66),bx=t<4.02?tip:mix(926,1196,E.std(rel))-(t>4.66?ring(t-4.66,2,8)*-4:0);
    T(ball,`translate(${f(bx)} 367) rotate(${f(bx/14*57.3)})`);
    const rr=rel>0?bx/8*57.3:0;[...rollers].forEach(n=>T(n.lastElementChild,`rotate(${f(rr)})`));
  }
  return {s,D,seek};
}

const SCENES={dailyDigest,athena,careerByjus};
/* Performance tempo: scenes are authored at a comfortable tempo and played slightly faster on the page,
   so their key result lands while the reader is still looking at them. */
const TEMPO={dailyDigest:1.25,athena:1.35};
function create(kind,mount,opts={}){
  const raw=SCENES[kind](mount,opts.art||{}),k=opts.tempo??TEMPO[kind]??1;
  const S={s:raw.s,D:raw.D/k,seek:t=>raw.seek(t*k)};
  let raf=0,t0=0,cur=0,state='idle';
  const api={el:S.s,duration:S.D,get state(){return state},get time(){return cur},
    seek(t){cur=t;S.seek(t)},
    /* rate may change while playing (the page speeds a performance up while the reader keeps scrolling) */
    rate:1,
    play(rate){cancelAnimationFrame(raf);state='playing';if(rate)api.rate=rate;if(cur>=S.D)cur=0;let last=0;
      const step=n=>{const dt=last?Math.min(.05,(n-last)/1000):0;last=n;cur=Math.min(S.D,cur+dt*api.rate);S.seek(cur);if(cur<S.D)raf=requestAnimationFrame(step);else{state='settled';raf=0;api.onsettle?.()}};raf=requestAnimationFrame(step)},
    settle(){cancelAnimationFrame(raf);raf=0;state='settled';cur=S.D;S.seek(S.D)},
    reset(){cancelAnimationFrame(raf);raf=0;state='idle';cur=0;S.seek(0)}};
  S.seek(0);return api;
}
window.Illo={create,kinds:Object.keys(SCENES)};
})();
