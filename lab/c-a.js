/* Direction A — sophisticated illustrated miniature worlds (isometric dioramas). */
(()=>{
'use strict';
const {clamp,mix,seg,E,ring,f,svg,T,O,A,X,K,G,cmix,shadow}=CX.H;
const P=(x,y,z)=>[(x-y)*.866,(x+y)*.5-z];
const poly=a=>'M'+a.map(p=>f(p[0])+' '+f(p[1])).join('L')+'Z';
/* box faces: [front-left (y+d), front-right (x+w), top] */
function boxD(x,y,z,w,d,h){return [
  poly([P(x,y+d,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x,y+d,z+h)]),
  poly([P(x+w,y,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x+w,y,z+h)]),
  poly([P(x,y,z+h),P(x+w,y,z+h),P(x+w,y+d,z+h),P(x,y+d,z+h)])]}
const box=(b,c,k='',extra='')=>{const d=boxD(...b);return `<g${k?` data-k="${k}"`:''}${extra}>${d.map((p,i)=>`<path d="${p}" fill="${c[i]}"/>`).join('')}</g>`};
const setBox=(g,b)=>{const d=boxD(...b);const c=g.children;for(let i=0;i<3;i++)A(c[i],'d',d[i])};
function cyl(x,y,z,r,h,cTop,cSide,k=''){const [cx,cy]=P(x,y,z+h),[,cy0]=P(x,y,z),rx=r*1.2247,ry=r*.7071;
  return `<g${k?` data-k="${k}"`:''}><path d="M${f(cx-rx)} ${f(cy)}L${f(cx-rx)} ${f(cy0)}A${f(rx)} ${f(ry)} 0 0 0 ${f(cx+rx)} ${f(cy0)}L${f(cx+rx)} ${f(cy)}Z" fill="${cSide}"/><ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${cTop}"/></g>`}
const pt=(x,y,z)=>{const p=P(x,y,z);return f(p[0])+' '+f(p[1])};
/* A floating island: grass, soil, and a rocky underside. */
const island=(W,depth=34,apex=210,tint=['#b9d6a8','#cfe3c1','#e6f0dc'])=>(apex<=depth?'':`
  <path d="${poly([P(0,W,-depth),P(W,W,-depth),P(W*.62,W*.62,-apex)])}" fill="#b7a685"/>
  <path d="${poly([P(W,W,-depth),P(W,0,-depth),P(W*.62,W*.62,-apex)])}" fill="#cdbd9b"/>
  <path d="M${pt(W*.12,W,-depth-14)} L${pt(W*.55,W,-depth-30)}" stroke="#a6957a" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>
  <path d="M${pt(W,W*.3,-depth-22)} L${pt(W,W*.7,-depth-40)}" stroke="#b9a989" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>`)+`
  ${box([0,0,-depth,W,W,depth-6],['#c7b38f','#dac8a4','#e6f0dc'])}
  ${box([0,0,-6,W,W,6],tint)}`;
const tree=(x,y,s=1,k='')=>{const [bx,by]=P(x,y,0);return `<g${k?` data-k="${k}"`:''} transform="translate(${f(bx)} ${f(by)})"><g data-k="${k}s">
  <path d="M-2.5 0 V${-34*s} H2.5 V0Z" fill="#8d6e4c"/>
  <circle cx="${-9*s}" cy="${-42*s}" r="${19*s}" fill="#5bb974"/><circle cx="${10*s}" cy="${-46*s}" r="${17*s}" fill="#81c995"/><circle cx="${0}" cy="${-60*s}" r="${18*s}" fill="#a8dab5"/></g></g>`};

/* ═══ A · Daily Digest — "A morning at the desk" ═══════════════════════════════════════════════════════
   A study room on a floating island at dawn. The day breaks, the phone on the desk wakes with the day's
   reminder, the student turns to it, the lamp comes on, the book opens — and outside, the stepping stones
   of the week light one by one up to today. */
CX.reg('A-dd',{title:'A · Daily Digest — A morning at the desk',idea:'A miniature study room at dawn: the daily reminder arrives, study begins, and the week’s stepping stones light up to today.'},(mount,{narrow,uid})=>{
  const sky=[['#33406a','#f3b79c'],['#dce8fb','#fbfdff']];
  const stones=Array.from({length:7},(_,i)=>{const s=i/6;return [200+130*s-44*Math.sin(Math.PI*s),210+132*s]});
  const ph=P(156,60,38);
  const m=`<defs>
    <linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1"><stop data-k="s0" offset="0"/><stop data-k="s1" offset="1"/></linearGradient>
    <radialGradient id="${uid}glow"><stop offset="0" stop-color="#fff2c4" stop-opacity=".95"/><stop offset="1" stop-color="#fff2c4" stop-opacity="0"/></radialGradient>
    <radialGradient id="${uid}sun"><stop offset="0" stop-color="#fde293" stop-opacity=".9"/><stop offset="1" stop-color="#fde293" stop-opacity="0"/></radialGradient>
    <clipPath id="${uid}card"><rect x="0" y="0" width="1200" height="760" rx="32"/></clipPath>
    ${shadow(uid+'sh',10,14,.16)}</defs>
  <g clip-path="url(#${uid}card)">
  <rect width="1200" height="760" fill="url(#${uid}sky)"/>
  <g data-k="sun"><circle r="150" fill="url(#${uid}sun)"/><circle data-k="sunDisc" r="44"/></g>
  <g data-k="cloudA" opacity=".9"><ellipse cx="0" cy="0" rx="70" ry="22" fill="#fff"/><ellipse cx="-30" cy="-14" rx="34" ry="22" fill="#fff"/><ellipse cx="18" cy="-18" rx="40" ry="26" fill="#fff"/></g>
  <g data-k="cloudB" opacity=".75"><ellipse cx="0" cy="0" rx="52" ry="16" fill="#fff"/><ellipse cx="-14" cy="-12" rx="28" ry="18" fill="#fff"/></g>
  <g transform="translate(600 150) scale(1.3)">
    <path d="${poly([P(-10,370,-62),P(370,370,-62),P(370,-10,-62),P(-10,-10,-62)])}" fill="#1a2a4a" opacity=".05" transform="translate(0 14)"/>
    ${island(360,58,0)}
    ${[[40,250,1],[70,318,.8],[300,250,.9]].map(([x,y,s])=>{const p=P(x,y,0);return `<g transform="translate(${f(p[0])} ${f(p[1])})"><circle cx="-8" cy="-8" r="${12*s}" fill="#81c995"/><circle cx="7" cy="-10" r="${10*s}" fill="#a8dab5"/><circle cx="0" cy="-4" r="${9*s}" fill="#5bb974"/></g>`}).join('')}
    ${box([258,210,0,44,12,10],['#b8794a','#c98a59','#dca273'])}${box([258,206,10,44,4,12],['#b8794a','#c98a59','#dca273'])}
    ${tree(300,62,1.15,'tr1')}${tree(330,160,.8,'tr2')}
    <!-- room -->
    ${box([30,30,0,170,150,5],['#d6bb93','#e3cba6','#f2e2c6'])}
    <path data-k="sunPatch" d="${poly([P(124,46,5),P(178,46,5),P(196,124,5),P(142,124,5)])}" fill="#fff4c9"/>
    ${box([22,22,0,8,158,112],['#e6dccb','#f7f0e4','#efe5d5'])}
    ${box([30,22,0,170,8,112],['#fbf6ee','#e6dccb','#efe5d5'])}
    <path data-k="win" d="${poly([P(118,30,48),P(178,30,48),P(178,30,94),P(118,30,94)])}"/>
    <path d="M${pt(148,30,48)} L${pt(148,30,94)} M${pt(118,30,71)} L${pt(178,30,71)}" stroke="#fbf6ee" stroke-width="3" fill="none"/>
    <path d="${poly([P(30,56,58),P(30,100,58),P(30,100,92),P(30,56,92)])}" fill="#d2e3fc"/><path d="M${pt(30,64,70)} L${pt(30,92,70)} M${pt(30,64,78)} L${pt(30,86,78)}" stroke="#4285f4" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    ${box([30,116,66,12,52,4],['#c9a27a','#d9b58c','#e8c9a3'])}
    ${box([31,122,70,10,8,16],['#ea4335','#f28b82','#f6aea9'])}${box([31,131,70,10,7,13],['#4285f4','#8ab4f8','#aecbfa'])}${box([31,139,70,10,9,18],['#34a853','#81c995','#a8dab5'])}
    <!-- desk, lamp, book, phone -->
    ${box([96,32,0,96,40,36],['#b8794a','#c98a59','#dca273'])}
    <circle data-k="lampGlow" cx="${P(162,48,70)[0]}" cy="${P(162,48,70)[1]}" r="90" fill="url(#${uid}glow)"/>
    ${cyl(178,44,36,6,3,'#5f6368','#3c4043')}
    <path d="M${pt(178,44,39)} L${pt(178,44,72)} L${pt(162,48,78)}" stroke="#5f6368" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(${f(P(162,48,74)[0])} ${f(P(162,48,74)[1])}) rotate(-24)"><path d="M-12 6 L12 6 L7 -8 H-7Z" fill="#5f6368"/><ellipse data-k="bulb" cx="0" cy="6" rx="11" ry="3"/></g>
    <path d="${poly([P(110,40,36.2),P(128,40,37.5),P(128,62,37.5),P(110,62,36.2)])}" fill="#fff" stroke="#d6cfc2" stroke-width="1"/>
    <path data-k="page" fill="#fff" stroke="#d6cfc2" stroke-width="1"/>
    <g data-k="phone">${box([150,48,36,13,22,2.5],['#3c4043','#5f6368','#3c4043'])}<path data-k="screen" d="${poly([P(151.5,49.5,38.6),P(161.5,49.5,38.6),P(161.5,68.5,38.6),P(151.5,68.5,38.6)])}"/></g>
    <!-- student -->
    ${box([126,94,0,28,26,22],['#7b8794','#98a3ae','#b6bfc8'])}
    <g transform="translate(${f(P(140,104,22)[0])} ${f(P(140,104,22)[1])})">
      <path d="M-15 0 C-17 -24 -13 -40 0 -42 C13 -40 17 -24 15 0Z" fill="#4285f4"/>
      <path d="M8 -32 C20 -36 30 -44 36 -52" stroke="#e8a77f" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M8 -32 C20 -36 30 -44 36 -52" stroke="#4285f4" stroke-width="9" stroke-linecap="round" fill="none" stroke-dasharray="16 60"/>
      <g data-k="head"><circle cx="0" cy="-54" r="12" fill="#e8a77f"/><path d="M-12 -54 C-13 -66 -4 -70 2 -69 C10 -69 14 -62 12 -55 C8 -60 0 -60 -12 -54Z" fill="#3c2a21"/><circle cx="-6" cy="-47" r="6" fill="#3c2a21"/></g>
    </g>
    ${box([126,118,22,28,4,28],['#7b8794','#98a3ae','#b6bfc8'])}
    <!-- the week, as stepping stones, and today's flag -->
    ${stones.map(([x,y],i)=>`<g data-k="st${i}">${cyl(x,y,0,12,4,'#ddd7c8','#bfb7a4')}</g>`).join('')}
    <g data-k="flag" transform="translate(${f(P(...stones[6],4)[0])} ${f(P(...stones[6],4)[1])})"><g data-k="flagS"><path d="M0 0 V-40" stroke="#5f6368" stroke-width="2.4" stroke-linecap="round"/><path data-k="flagC" d="M1 -40 L24 -33 L1 -26Z" fill="${G.y}"/></g></g>
  </g>
  <!-- the reminder, in the room's own scale -->
  <path data-k="tether" fill="none" stroke="#9aa0a6" stroke-width="1.5" stroke-dasharray="2 5" stroke-linecap="round"/>
  <g data-k="bubble"><g data-k="bubbleS" filter="url(#${uid}sh)">
    <rect x="-150" y="-40" width="300" height="80" rx="20" fill="#fff"/>
    <circle cx="-110" cy="0" r="22" fill="${G.y}"/><path d="M-110 -11 C-117 -11 -119 -5 -119 1 L-121 6 H-99 L-101 1 C-101 -5 -103 -11 -110 -11Z M-113 9 A3 3 0 0 0 -107 9Z" fill="#202124"/>
    <text x="-78" y="-6" font-size="16" font-weight="500" fill="#202124">Reminder</text>
    <text x="-78" y="16" font-size="13" fill="#5f6368">Today’s Concept of the Day</text></g></g>
  </g>`;
  const s=svg(m,narrow?'190 30 820 760':'0 0 1200 760');mount.append(s);
  const k=K(s),D=5.4;
  const toScreen=(x,y,z)=>{const p=P(x,y,z);return [600+p[0]*1.3,150+p[1]*1.3]};
  const [px,py]=toScreen(156,60,40),bx=narrow?520:380,by=narrow?90:96;
  function seek(t){
    const day=E.soft(seg(t,0,1.7));
    A(k('s0'),'stop-color',cmix(sky[0][0],sky[1][0],day));A(k('s1'),'stop-color',cmix(sky[0][1],sky[1][1],day));
    const sa=mix(.1,.62,day);T(k('sun'),`translate(${f(mix(980,930,day))} ${f(mix(600,150,E.out(day)))})`);A(k('sunDisc'),'fill',cmix('#f29900','#fdd663',day));
    T(k('cloudA'),`translate(${f(250+t*10)} ${narrow?190:170})`);T(k('cloudB'),`translate(${f(1010-t*7)} ${narrow?250:250})`);
    A(k('win'),'fill',cmix('#f6c5a8','#d2e3fc',day));O(k('sunPatch'),day*.75);
    /* the phone wakes: a buzz (anticipation), then the screen lights */
    const buzz=t>1.5&&t<1.82?Math.sin(t*160)*1.6*(1-seg(t,1.5,1.82)):0;T(k('phone'),`translate(${f(buzz)} 0)`);
    A(k('screen'),'fill',t>=1.7?'#e8f0fe':'#202124');
    /* the reminder rises out of the phone and settles in the sky over the room */
    const b=E.back(seg(t,1.78,2.3));O(k('bubble'),seg(t,1.78,1.86));
    T(k('bubble'),`translate(${f(mix(px,bx,E.std(seg(t,1.78,2.2))))} ${f(mix(py,by,E.std(seg(t,1.78,2.2))))})`);T(k('bubbleS'),`scale(${f(mix(.15,1,b))})`);
    const bx2=mix(px,bx,E.std(seg(t,1.78,2.2))),by2=mix(py,by,E.std(seg(t,1.78,2.2)));
    A(k('tether'),'d',`M${f(px)} ${f(py-6)} Q${f((px+bx2)/2+60)} ${f((py+by2)/2+40)} ${f(bx2+120)} ${f(by2+40)}`);O(k('tether'),seg(t,2.1,2.4)*.8);
    /* the student turns to it (a small pull back first), then back to the desk */
    const turn=Math.sin(Math.PI*seg(t,1.95,3.0)),pre=Math.sin(Math.PI*seg(t,1.85,1.97));T(k('head'),`translate(${f(turn*4-pre*1.5)} ${f(-turn*1.5)}) rotate(${f(turn*8)} 0 -54)`);
    /* the lamp flickers on */
    const lamp=t<2.4?0:t<2.46?1:t<2.52?.2:t<2.6?1:t<2.64?.5:1;A(k('bulb'),'fill',lamp>.5?'#fdd663':'#9aa0a6');O(k('lampGlow'),lamp*.85);
    /* the book opens: the page turns over its spine */
    const th=Math.PI*(1-E.io(seg(t,2.6,3.2))),ex=128-18*Math.cos(th),ez=37.5+18*Math.sin(th);
    A(k('page'),'d',poly([P(128,40,37.5),P(ex,40,ez),P(ex,62,ez),P(128,62,37.5)]));
    /* the week lights up to today */
    stones.forEach((_,i)=>{const a=3.1+i*.17,on=seg(t,a,a+.12),pop=Math.sin(Math.PI*seg(t,a,a+.26))*(i===6?9:5);
      const g=k('st'+i);T(g,`translate(0 ${f(-pop)})`);g.lastElementChild.lastElementChild.setAttribute('fill',on>0?(i===6?G.y:cmix('#ddd7c8','#81c995',on)):'#ddd7c8')});
    const fl=E.back(seg(t,4.4,4.8));O(k('flag'),fl>0?1:0);T(k('flagS'),`scale(1 ${f(Math.max(.001,fl))})`);
    T(k('flagC'),`skewY(${f(ring(t-4.7,1.4,3)*10)})`);
    /* the breeze fades as the morning settles */
    const sway=Math.sin(t*2.2)*2.2*(1-seg(t,3.5,5.4));T(k('tr1s'),`rotate(${f(sway)})`);T(k('tr2s'),`rotate(${f(-sway*.8)})`);
  }
  return {s,D,seek};
});

/* ═══ A · Career — "An archipelago" ═════════════════════════════════════════════════════════════════════
   One world in four islands. Each surfaces and builds its own place: a campus that grows (BYJU'S), a town that
   is listened to (Amazon), a workshop that opens its doors (ARCHMATION) and a glass pavilion whose light
   reaches back to all the others (applied AI). Bridges are laid as each new island appears. */
CX.reg('A-career',{title:'A · Career — An archipelago',idea:'One continuous miniature world: four islands surface in turn, are joined by bridges, and the last one’s light reaches back to every earlier place.'},(mount,{narrow,uid})=>{
  const W=260,sc=narrow?.74:.72;
  const POS=narrow?[[230,250],[480,560],[230,870],[480,1180]]:[[230,470],[555,390],[880,310],[1205,230]];
  const ERA=[['2015–2020','BYJU’S','Foundations for scale',G.g],['2020–2022','Amazon','Customers and data',G.y],['2022–2026','ARCHMATION','Building a business',G.r],['Present','Applied AI','Making AI operational',G.b]];
  const corner=(i,x,y,z)=>{const p=P(x,y,z);return [POS[i][0]+p[0]*sc,POS[i][1]+(p[1]-130)*sc]};
  /* island contents */
  const campus=()=>{const B=[[40,40,60,60,104],[124,34,48,48,72],[54,128,70,52,56],[150,140,46,46,40]];
    return B.map((b,j)=>`<g data-k="b${j}">${box([b[0],b[1],0,b[2],b[3],b[4]],['#a8d5b5','#cbe8d3','#e9f5ec'])}<g data-k="bw${j}">${Array.from({length:7},(_,r)=>`<path d="M${pt(b[0]+6,b[1]+b[3],10+r*13)} L${pt(b[0]+b[2]-6,b[1]+b[3],10+r*13)}" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 6"/>`).join('')}</g></g>`).join('')+tree(210,70,.75)+tree(30,200,.7)};
  const HOUSES=[0,1,2,3,4,5].map(j=>{const a=-2.3+j*1.05;return [130+Math.cos(a)*84-15,130+Math.sin(a)*84-15]}).sort((a,b)=>(a[0]+a[1])-(b[0]+b[1]));
  const town=()=>`<ellipse cx="${P(130,130,0)[0]}" cy="${P(130,130,0)[1]}" rx="${46*1.22}" ry="${46*.707}" fill="#efe6cf"/>`+
    HOUSES.map(([x,y],j)=>`${box([x,y,0,30,30,22],['#ecdcb4','#f6ead0','#fbf3e1'])}${box([x-3,y-3,22,36,36,6],['#e0a800','#f5c33b','#fde293'])}<path data-k="hw${j}" d="${poly([P(x+9,y+30,7),P(x+20,y+30,7),P(x+20,y+30,15),P(x+9,y+30,15)])}" fill="#d5cdb8"/>`).join('')+
    `${cyl(130,130,0,4,40,'#5f6368','#5f6368')}<g transform="translate(${f(P(130,130,44)[0])} ${f(P(130,130,44)[1])})"><g data-k="dish"><path d="M-22 0 A22 9 0 0 0 22 0 Z" fill="${G.y}"/><path d="M0 0 L0 -14" stroke="#5f6368" stroke-width="2.5"/><circle cy="-15" r="3" fill="#5f6368"/></g></g>`;
  const workshop=()=>{const x=50,y=60,w=120,d=84,h=46,r=30;
    return `${box([x,y,0,w,d,h],['#ecccc7','#f6e0dc','#fbefed'])}
      <path d="${poly([P(x,y+d,h),P(x+w,y+d,h),P(x+w,y+d/2,h+r),P(x,y+d/2,h+r)])}" fill="#ea4335"/>
      <path d="${poly([P(x+w,y,h),P(x+w,y+d,h),P(x+w,y+d/2,h+r)])}" fill="#f6aea9"/>
      <path d="${poly([P(x+30,y+d,0),P(x+86,y+d,0),P(x+86,y+d,36),P(x+30,y+d,36)])}" fill="#3c4043"/>
      <path d="${poly([P(x+36,y+d,0),P(x+80,y+d,0),P(x+80,y+d,30),P(x+36,y+d,30)])}" fill="#fbbc04" opacity=".55"/>
      <path data-k="door" fill="#c6cbd1"/>
      ${[0,1,2].map(j=>`<g data-k="cr${j}">${box([190+(j%2)*18,170+(j>1?-18:0)+j*4,(j>1?16:0),16,16,16],['#d7b994','#e6cba8','#f1dcc0'])}</g>`).join('')}
      <g transform="translate(${f(P(214,110,0)[0])} ${f(P(214,110,0)[1])})"><path d="M0 0 V-74" stroke="#5f6368" stroke-width="2.6" stroke-linecap="round"/><g data-k="rflag"><path d="M1 -74 L30 -66 L1 -58Z" fill="${G.r}"/></g></g>`};
  const pavilion=()=>{const x=56,y=56,w=148,d=148,h=96;const L=(a,b)=>`M${pt(...a)} L${pt(...b)}`;
    return `${box([x-6,y-6,0,w+12,d+12,4],['#c9d5e6','#dbe5f2','#eef3fa'])}
      <path d="${poly([P(x,y,4),P(x+w,y,4),P(x+w,y,h),P(x,y,h)])}" fill="#d2e3fc" opacity=".35"/>
      <path d="${poly([P(x,y,4),P(x,y+d,4),P(x,y+d,h),P(x,y,h)])}" fill="#d2e3fc" opacity=".45"/>
      <g transform="translate(${f(P(130,130,50)[0])} ${f(P(130,130,50)[1])})"><circle data-k="halo" r="70" fill="url(#${uid}halo)"/><g data-k="orb"><ellipse rx="46" ry="15" fill="none" stroke="#8ab4f8" stroke-width="2"/><ellipse rx="46" ry="15" fill="none" stroke="#aecbfa" stroke-width="2" transform="rotate(60)"/><ellipse rx="46" ry="15" fill="none" stroke="#aecbfa" stroke-width="2" transform="rotate(-60)"/></g><circle data-k="core" r="20" fill="url(#${uid}core)"/></g>
      <path d="${poly([P(x,y+d,4),P(x+w,y+d,4),P(x+w,y+d,h),P(x,y+d,h)])}" fill="#e8f0fe" opacity=".28"/>
      <path d="${poly([P(x+w,y,4),P(x+w,y+d,4),P(x+w,y+d,h),P(x+w,y,h)])}" fill="#e8f0fe" opacity=".2"/>
      <path d="${[L([x,y,h],[x+w,y,h]),L([x+w,y,h],[x+w,y+d,h]),L([x+w,y+d,h],[x,y+d,h]),L([x,y+d,h],[x,y,h]),L([x,y+d,4],[x,y+d,h]),L([x+w,y+d,4],[x+w,y+d,h]),L([x+w,y,4],[x+w,y,h]),L([x,y+d,4],[x+w,y+d,4]),L([x+w,y+d,4],[x+w,y,4])].join(' ')}" stroke="#8ab4f8" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`};
  const BUILD=[campus,town,workshop,pavilion];
  const isl=i=>`<g data-k="is${i}" transform="translate(${POS[i][0]} ${POS[i][1]})"><g transform="scale(${sc}) translate(0 -130)">${island(W,46,0)}${BUILD[i]()}</g></g>`;
  const label=i=>{const [x,y]=POS[i],lx=narrow?(i%2?x-300:x+170):x-70,ly=narrow?y-20:y+150;
    return `<g data-k="lb${i}" transform="translate(${lx} ${ly})"><circle cx="5" cy="-4" r="5" fill="${ERA[i][3]}"/><text x="18" y="0" font-size="13" fill="var(--c-ink3)" letter-spacing=".02em">${ERA[i][0]}</text><text x="0" y="26" font-size="20" font-weight="500" fill="var(--c-ink)">${ERA[i][1]}</text><text x="0" y="48" font-size="14" fill="var(--c-ink2)">${ERA[i][2]}</text></g>`};
  /* bridges: planks laid along a sagging curve from one island's edge to the next */
  const BR=[0,1,2].map(i=>{const a=narrow?corner(i,i%2?0:W,i%2?W*.5:W*.5,0):corner(i,W,W*.35,0),b=narrow?corner(i+1,i%2?W*.5:W*.0,i%2?W:W*.5,0):corner(i+1,W*.35,W,0);
    const c=[(a[0]+b[0])/2,Math.max(a[1],b[1])+40];return Array.from({length:14},(_,j)=>{const u=(j+.5)/14,x=(1-u)**2*a[0]+2*u*(1-u)*c[0]+u*u*b[0],y=(1-u)**2*a[1]+2*u*(1-u)*c[1]+u*u*b[1];return [x,y]})});
  const beams=[0,1,2].map(i=>{const a=corner(3,130,130,58),b=corner(i,130,130,70);return [a,b]});
  const VB=narrow?'0 0 720 1460':'0 0 1440 800';const [vw,vh]=VB.split(' ').slice(2).map(Number);
  const m=`<defs>
    <linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--a-sky1)"/><stop offset="1" style="stop-color:var(--a-sky2)"/></linearGradient>
    <radialGradient id="${uid}core"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#8ab4f8"/><stop offset="1" stop-color="#4285f4"/></radialGradient>
    <radialGradient id="${uid}halo"><stop offset="0" stop-color="#8ab4f8" stop-opacity=".55"/><stop offset="1" stop-color="#8ab4f8" stop-opacity="0"/></radialGradient>
    <clipPath id="${uid}card"><rect width="${vw}" height="${vh}" rx="32"/></clipPath></defs>
  <style>.a-world{--a-sky1:#eaf1fc;--a-sky2:#fbfcfe}:root[data-theme="dark"] .a-world{--a-sky1:#0f1626;--a-sky2:#1a2236}</style>
  <g clip-path="url(#${uid}card)"><rect width="${vw}" height="${vh}" fill="url(#${uid}sky)"/>
  ${[[.12,.18,90],[.55,.12,70],[.8,.5,110],[.3,.75,80]].map(([x,y,r],j)=>`<g data-k="cl${j}" opacity=".7"><ellipse cx="${x*vw}" cy="${y*vh}" rx="${r}" ry="${r*.28}" fill="#fff"/><ellipse cx="${x*vw-r*.3}" cy="${y*vh-r*.18}" rx="${r*.45}" ry="${r*.3}" fill="#fff"/></g>`).join('')}
  <g data-k="beams">${beams.map(([a,b],j)=>`<path data-k="bm${j}" d="M${f(a[0])} ${f(a[1])} Q${f((a[0]+b[0])/2)} ${f(Math.min(a[1],b[1])-70)} ${f(b[0])} ${f(b[1])}" fill="none" stroke="#8ab4f8" stroke-width="1.8" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/><circle data-k="bd${j}" cx="${f(b[0])}" cy="${f(b[1])}" r="9" fill="none" stroke="#4285f4" stroke-width="2"/>`).join('')}</g>
  ${[3,2,1,0].map(i=>`<path data-k="shd${i}" transform="translate(${POS[i][0]} ${POS[i][1]+28}) scale(${sc}) translate(0 -130)" d="${poly([P(-6,266,-46),P(266,266,-46),P(266,-6,-46),P(-6,-6,-46)])}" fill="#1a2a4a" opacity=".05"/>`).join('')}
  <g transform="translate(${narrow?40:56} ${narrow?70:86})"><text font-size="13" letter-spacing=".08em" fill="var(--c-ink3)">EXPERIENCE</text><text class="serif" y="${narrow?46:54}" font-size="${narrow?34:42}" fill="var(--c-ink)">My professional journey.</text></g>
  ${(narrow?[0,1,2,3]:[3,2,1,0]).map(isl).join('')}
  ${BR.map((pl,i)=>pl.map(([x,y],j)=>`<rect data-k="pl${i}_${j}" x="${f(x-5)}" y="${f(y-3)}" width="10" height="6" rx="2" fill="#c7a77d"/>`).join('')).join('')}
  ${[0,1,2,3].map(label).join('')}
  </g>`;
  const s=svg(m,VB,'a-world');mount.append(s);const k=K(s),D=5.8;
  const A0=i=>.1+i*1.25;
  function seek(t){
    for(let i=0;i<4;i++){const a=A0(i),up=E.back(seg(t,a,a+.6)),bob=t>a+.6?ring(t-a-.6,.9,2.5)*3:0;
      T(k('is'+i),`translate(${POS[i][0]} ${f(POS[i][1]+(1-up)*90+bob)})`);O(k('is'+i),seg(t,a,a+.25));O(k('shd'+i),seg(t,a+.2,a+.6)*.05+0.0001);
      O(k('lb'+i),seg(t,a+.35,a+.7))}
    /* 1 campus grows: each building rises with a little overshoot */
    [[40,40,60,60,104],[124,34,48,48,72],[54,128,70,52,56],[150,140,46,46,40]].forEach((b,j)=>{const a=.55+j*.12,g=E.back(seg(t,a,a+.5)),h=Math.max(.1,b[4]*g);
      setBox(k('b'+j).firstElementChild,[b[0],b[1],0,b[2],b[3],h]);[...k('bw'+j).children].forEach((l,r)=>O(l,h>14+r*13?1:0))});
    /* 2 the dish listens; each house lights as it is heard */
    const sweep=seg(t,1.85,2.85),ang=Math.sin(sweep*Math.PI*2.2)*40;T(k('dish'),`scale(${f(Math.cos(ang*Math.PI/180)*.4+.6)} 1) rotate(${f(ang*.2)})`);
    HOUSES.forEach((_,j)=>A(k('hw'+j),'fill',t>1.95+j*.14?G.y:'#d5cdb8'));
    /* 3 the workshop door rolls up, stock appears, the flag goes up */
    const dr=E.std(seg(t,3.05,3.5)),x=50,y=60,d=84,top=36,bot=mix(0,32,dr);
    A(k('door'),'d',poly([P(x+30,y+d,bot),P(x+86,y+d,bot),P(x+86,y+d,top),P(x+30,y+d,top)]));
    [0,1,2].forEach(j=>{const a=3.4+j*.1,p=E.back(seg(t,a,a+.3));O(k('cr'+j),p>0?1:0);T(k('cr'+j),`translate(0 ${f((1-p)*-30)})`)});
    const fl=E.std(seg(t,3.6,4.0));T(k('rflag'),`translate(0 ${f((1-fl)*50)}) skewY(${f(ring(t-4,1.3,3)*8)})`);O(k('rflag'),fl>0?1:0);
    /* 4 the pavilion's core ignites; its light reaches every earlier island */
    const ig=E.out(seg(t,4.3,4.8));T(k('core'),`scale(${f(Math.max(.001,ig*(1+ring(t-4.8,1.2,4)*.1)))})`);O(k('halo'),ig);T(k('orb'),`rotate(${f(t*25)}) scale(${f(Math.max(.001,ig))})`);
    [0,1,2].forEach(j=>{const a=4.6+j*.14,r=E.std(seg(t,a,a+.6));A(k('bm'+j),'stroke-dashoffset',f(1-r));O(k('bm'+j),r>0?.9:0);
      const p=seg(t,a+.55,a+.85);O(k('bd'+j),p*(1-p)*4);A(k('bd'+j),'r',8+p*26)});
    /* bridges are laid as each island arrives */
    BR.forEach((pl,i)=>pl.forEach((_,j)=>{const a=A0(i+1)+.25+j*.035,p=E.back(seg(t,a,a+.2));const n=k('pl'+i+'_'+j);O(n,p>0?1:0);T(n,`translate(0 ${f((1-p)*-12)})`)}));
    [0,1,2,3].forEach(j=>T(k('cl'+j),`translate(${f(t*(j%2?-6:8))} 0)`));
  }
  return {s,D,seek};
});
})();
