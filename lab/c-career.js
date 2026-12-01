/* Career journey — two polished alternatives for review (B: conceptual editorial, D: product-led editorial).
   Both tell one continuous story: every chapter changes the same thing rather than starting a new one. */
(()=>{
'use strict';
const {clamp,mix,seg,E,ring,f,svg,T,O,A,X,K,G,cmix,grain,shadow}=CX.H;
const ERA=[
  {d:'2015–2020',co:'BYJU’S',t:'Building the foundations for scale.',c:G.g,lt:'#bfe3c9',dk:'#34a853',y:'2015'},
  {d:'2020–2022',co:'Amazon',t:'Building Amazon’s EdTech business in India.',c:G.y,lt:'#feefc3',dk:'#f9ab00',y:'2020'},
  {d:'2022–September 2026',co:'ARCHMATION',t:'From product leadership to entrepreneurship.',c:G.r,lt:'#fad2cf',dk:'#ea4335',y:'2022'},
  {d:'Present',co:'Applied AI',t:'Making AI operational.',c:G.b,lt:'#d2e3fc',dk:'#4285f4',y:'Now'}];
const wrap=(txt,n)=>{const w=txt.split(' '),L=[''];w.forEach(x=>{if((L[L.length-1]+' '+x).trim().length>n)L.push(x);else L[L.length-1]=(L[L.length-1]+' '+x).trim()});return L};
const tsp=(lines,x,lh='1.25em')=>lines.map((l,j)=>`<tspan x="${x}" dy="${j?lh:0}">${l}</tspan>`).join('');
const STYLE=`<style>.cj{--j-f1:#f4f7fd;--j-f2:#e6edf8;--j-ink:#1f2a44;--j-ink2:#5b6680;--j-line:#d5dcea}
:root[data-theme="dark"] .cj{--j-f1:#10151f;--j-f2:#18203a;--j-ink:#e8ecf5;--j-ink2:#9aa6c0;--j-line:#2c3552}</style>`;
const sphere=(id,c)=>`<radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".22" stop-color="${cmix(c,'#ffffff',.35)}"/><stop offset=".75" stop-color="${c}"/><stop offset="1" stop-color="${cmix(c,'#1a1f33',.35)}"/></radialGradient>`;

/* ═══ Career alternative 1 — conceptual editorial: "One form, four chapters" ══════════════════════════
   The same nine discs carry the whole career. They are laid as foundations (BYJU'S), examined through a lens
   that finds the people in them (Amazon), fanned into a stair towards a new horizon (ARCHMATION), and opened
   into an orbital system whose nodes keep every earlier colour (applied AI). A single timeline beneath fills
   continuously, so the four chapters read as one sentence. */
CX.reg('J1-career',{title:'Career alternative 1 — One form, four chapters (B)',idea:'Conceptual editorial: one set of forms is re-shaped by each chapter and keeps its earlier colours; a single continuous timeline carries the story.'},(mount,{narrow,uid})=>{
  const L=narrow?{vb:[640,1060],cx:330,cy:330,tx:48,ty:620,tl:[48,930,544]}:{vb:[1280,760],cx:840,cy:330,tx:72,ty:250,tl:[72,640,1136]};
  const [VW,VH]=L.vb,N=9,{cx,cy}=L;
  const K1=i=>({x:cx,y:cy+160-i*28,rx:160-i*5,ry:42-i*.8,th:15,fo:1,so:0,rot:0});
  const K2=i=>({x:cx,y:cy+150-i*25,rx:160-i*5,ry:42-i*.8,th:13,fo:1,so:0,rot:0});
  const K3=i=>({x:cx-190+i*48,y:cy+190-i*42,rx:88,ry:24,th:11,fo:1,so:0,rot:0});
  const K4=i=>({x:cx,y:cy,rx:64+i*30,ry:(64+i*30)*.32,th:0,fo:0,so:1,rot:-14});
  const lerp=(a,b,w)=>{const o={};for(const k in a)o[k]=mix(a[k],b[k],w);return o};
  const nodes=[[8,30,0],[6,150,1],[7,250,2],[5,325,3],[4,70,3],[3,205,3],[2,290,3],[1,110,3]];
  const npos=(ri,deg)=>{const r=64+ri*30,a=deg*Math.PI/180,x=Math.cos(a)*r,y=Math.sin(a)*r*.32,c=Math.cos(-14*Math.PI/180),s=Math.sin(-14*Math.PI/180);return [cx+x*c-y*s,cy+x*s+y*c]};
  const links=[[0,4],[4,1],[1,5],[5,2],[2,6],[6,3],[3,7],[7,0],[0,2],[1,3]];
  const [tlx,tly,tlw]=L.tl,seg4=tlw/4;
  const m=`<defs>${STYLE}
    <linearGradient id="${uid}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--j-f1)"/><stop offset="1" style="stop-color:var(--j-f2)"/></linearGradient>
    <radialGradient id="${uid}sun"><stop offset="0" stop-color="#f6aea9"/><stop offset=".7" stop-color="#ee675c"/><stop offset="1" stop-color="#ee675c" stop-opacity="0"/></radialGradient>
    <radialGradient id="${uid}core"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#aecbfa"/><stop offset=".7" stop-color="#4285f4" stop-opacity=".5"/><stop offset="1" stop-color="#4285f4" stop-opacity="0"/></radialGradient>
    <radialGradient id="${uid}lens" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".7" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fde293" stop-opacity=".35"/></radialGradient>
    <clipPath id="${uid}lc"><circle data-k="lclip" r="180"/></clipPath><clipPath id="${uid}hz"><rect width="${VW}" height="${cy+212}"/></clipPath>
    ${grain(uid+'g')}${ERA.map((e,i)=>sphere(uid+'o'+i,e.c)).join('')}
    <clipPath id="${uid}card"><rect width="${VW}" height="${VH}" rx="32"/></clipPath></defs>
  <g clip-path="url(#${uid}card)">
  <rect width="${VW}" height="${VH}" fill="url(#${uid}f)"/>
  <g clip-path="url(#${uid}hz)"><circle data-k="sun" cx="${cx+140}" r="240" fill="url(#${uid}sun)"/></g>
  <ellipse data-k="floor" cx="${cx}" cy="${cy+216}" rx="250" ry="24" fill="#1a1f33" opacity=".07"/>
  <circle data-k="core" cx="${cx}" cy="${cy}" r="96" fill="url(#${uid}core)"/>
  <g>${links.map((_,j)=>`<path data-k="ln${j}" fill="none" stroke="#4285f4" stroke-width="1.2" pathLength="1" stroke-dasharray="1 1"/>`).join('')}</g>
  <g>${Array.from({length:N},(_,i)=>`<g data-k="dc${i}"><ellipse data-k="db${i}"/><ellipse data-k="dt${i}"/><ellipse data-k="dh${i}" fill="#fff"/></g>`).join('')}</g>
  <g data-k="lens"><g clip-path="url(#${uid}lc)" data-k="inside">${Array.from({length:6},(_,r)=>Array.from({length:9},(_,c)=>`<circle data-k="pp${r}_${c}" cx="${cx-160+c*40+(r%2)*20}" cy="${cy+56-r*24}" r="${4.4+r*.3}" fill="${G.y}"/>`).join('')).join('')}</g>
    <circle data-k="lensFace" r="180" fill="url(#${uid}lens)" stroke="#fbbc04" stroke-opacity=".7" stroke-width="2"/><path data-k="handle" stroke="#5f6368" stroke-width="15" stroke-linecap="round"/></g>
  <g data-k="orb"><circle r="20" fill="url(#${uid}o1)"/></g>
  ${nodes.map(([,,e],j)=>`<g data-k="nd${j}"><circle r="${j<4?13:8}" fill="url(#${uid}o${e})"/></g>`).join('')}
  <rect width="${VW}" height="${VH}" filter="url(#${uid}g)"/>
  <g transform="translate(${L.tx} ${narrow?72:96})"><text font-size="13" letter-spacing=".08em" style="fill:var(--j-ink2)">EXPERIENCE</text><text class="serif" y="${narrow?44:48}" font-size="${narrow?30:34}" style="fill:var(--j-ink)">My professional journey.</text></g>
  ${ERA.map((e,i)=>`<g data-k="era${i}" transform="translate(${L.tx} ${L.ty})"><circle cx="5" cy="-5" r="5" fill="${e.c}"/><text x="18" font-size="14" letter-spacing=".04em" style="fill:var(--j-ink2)">${e.d} · ${e.co}</text>
    <text class="serif" y="${narrow?50:56}" font-size="${narrow?36:40}" style="fill:var(--j-ink)">${tsp(wrap(e.t,narrow?24:18),0,'1.28em')}</text></g>`).join('')}
  <g transform="translate(${tlx} ${tly})"><rect width="${tlw}" height="2" y="-1" style="fill:var(--j-line)"/>
    ${ERA.map((e,i)=>`<rect data-k="tf${i}" x="${i*seg4}" y="-1.5" width="0" height="3" rx="1.5" fill="${e.c}"/><circle data-k="tdot${i}" cx="${i*seg4}" r="6" fill="${e.c}" style="stroke:var(--j-f1)" stroke-width="3"/>
      <text data-k="tlab${i}" x="${i*seg4}" y="30" font-size="${narrow?13:14}" style="fill:var(--j-ink2)">${e.y}</text><text data-k="tco${i}" x="${i*seg4}" y="${narrow?50:52}" font-size="${narrow?13:14}" font-weight="500" style="fill:var(--j-ink)">${e.co}</text>`).join('')}</g>
  </g>`;
  const s=svg(m,`0 0 ${VW} ${VH}`,'cj');mount.append(s);const k=K(s),D=8.2;
  const ST=[0,1.9,3.6,5.3];
  function seek(t){
    const w2=i=>E.io(seg(t,2.0+i*.02,2.6+i*.02)),w3=i=>E.io(seg(t,3.65+i*.05,4.35+i*.05)),w4=i=>E.io(seg(t,5.35+(N-1-i)*.05,6.25+(N-1-i)*.05));
    for(let i=0;i<N;i++){
      const drop=E.back(seg(t,.15+i*.14,.6+i*.14));let p=K1(i);p.y-=(1-drop)*150;
      p=lerp(p,K2(i),w2(i));p=lerp(p,K3(i),w3(i));p=lerp(p,K4(i),w4(i));
      const c2=w2(i),c3=w3(i),c4=w4(i);
      const lt=cmix(cmix(cmix(ERA[0].lt,ERA[1].lt,c2*.5),ERA[2].lt,c3),ERA[3].lt,c4),dk=cmix(cmix(cmix(ERA[0].dk,ERA[1].dk,c2*.35),ERA[2].dk,c3),ERA[3].dk,c4);
      const top=cmix(dk,lt,.35+i/(N-1)*.5),side=cmix(dk,'#1a1f33',.12);
      const g=k('dc'+i);O(g,seg(t,.15+i*.14,.3+i*.14));T(g,`rotate(${f(p.rot)} ${f(p.x)} ${f(p.y)})`);
      const b=k('db'+i),tp=k('dt'+i),h=k('dh'+i);
      A(b,'cx',p.x);A(b,'cy',p.y+p.th);A(b,'rx',p.rx);A(b,'ry',Math.max(.01,p.ry));A(b,'fill',side);O(b,p.fo);
      A(tp,'cx',p.x);A(tp,'cy',p.y);A(tp,'rx',p.rx);A(tp,'ry',Math.max(.01,p.ry));A(tp,'fill',top);
      tp.style.fillOpacity=f(p.fo);tp.style.stroke=dk;tp.style.strokeWidth=f(2*p.so);tp.style.strokeOpacity=f(.55*p.so);
      A(h,'cx',p.x-p.rx*.25);A(h,'cy',p.y-p.ry*.25);A(h,'rx',p.rx*.45);A(h,'ry',Math.max(.01,p.ry*.35));O(h,.28*p.fo);
    }
    const li=E.std(seg(t,1.95,2.55)),lo=E.io(seg(t,3.5,4.1)),ly=cy+36,lx=mix(cx+(narrow?420:520),cx+6,li);
    const ox=mix(lx,cx-190+8*48,lo),oy=mix(ly,cy+190-8*42-40,lo),lr=mix(180,20,lo);
    O(k('lens'),li>0&&lo<1?1:0);A(k('lclip'),'cx',f(ox));A(k('lclip'),'cy',f(oy));A(k('lclip'),'r',f(lr));
    T(k('lensFace'),`translate(${f(ox)} ${f(oy)}) scale(${f(lr/180)})`);A(k('handle'),'d',`M${f(ox+lr*.7)} ${f(oy+lr*.7)} L${f(ox+lr*1.15)} ${f(oy+lr*1.15)}`);
    O(k('inside'),1-lo*1.6);for(let r=0;r<6;r++)for(let c=0;c<9;c++){const a=2.35+(r*9+c)*.008;O(k('pp'+r+'_'+c),seg(t,a,a+.2))}
    const oh=w4(8),[nx,ny]=npos(7,250);T(k('orb'),`translate(${f(mix(cx-190+8*48,nx,oh))} ${f(mix(cy+190-8*42-38,ny,oh))})`);O(k('orb'),lo>=1?1-seg(t,6.3,6.5):0);
    const su=E.std(seg(t,3.85,4.7)),sd=E.io(seg(t,5.4,6.2));A(k('sun'),'cy',f(cy+212+250-su*290+sd*310));O(k('sun'),su*(1-sd*.6));
    const co=E.out(seg(t,5.8,6.5));T(k('core'),`translate(${cx} ${cy}) scale(${f(Math.max(.001,co*(1+ring(t-6.5,1,3)*.08)))}) translate(${-cx} ${-cy})`);O(k('core'),co);
    nodes.forEach(([ri,deg],j)=>{const a=6.05+j*.06,p=E.back(seg(t,a,a+.35)),spin=Math.max(0,(t-6.05)*6*(1-seg(t,6.9,7.9))),[x,y]=npos(ri,deg+spin);
      T(k('nd'+j),`translate(${f(x)} ${f(y)}) scale(${f(Math.max(.001,p))})`);k('nd'+j)._p=[x,y]});
    links.forEach(([a,b],j)=>{const n=k('ln'+j),pa=k('nd'+a)._p,pb=k('nd'+b)._p;A(n,'d',`M${f(pa[0])} ${f(pa[1])} L${f(pb[0])} ${f(pb[1])}`);const r=E.std(seg(t,6.5+j*.04,6.95+j*.04));A(n,'stroke-dashoffset',f(1-r));O(n,r>0?.45:0)});
    O(k('floor'),.07*(1-w4(4)));
    ERA.forEach((_,i)=>{const a=ST[i]+.1,b=i<3?ST[i+1]+.05:99,vin=E.std(seg(t,a,a+.45)),vout=seg(t,b,b+.25);O(k('era'+i),Math.min(vin,1-vout));
      T(k('era'+i),`translate(${L.tx} ${f(L.ty+(1-vin)*16-vout*12)})`);
      A(k('tf'+i),'width',f(seg4*seg(t,ST[i]+.1,i<3?ST[i+1]:D-.8)));
      const on=t>=ST[i]+.1,pop=Math.sin(Math.PI*seg(t,ST[i]+.1,ST[i]+.4));T(k('tdot'+i),`translate(${f(i*seg4)} 0) scale(${f(on?1+pop*.5:.6)}) translate(${f(-i*seg4)} 0)`);
      O(k('tdot'+i),on?1:.35);O(k('tlab'+i),on?1:.45);O(k('tco'+i),on?1:.35)});
  }
  return {s,D,seek};
});

/* ═══ Career alternative 2 — product-led editorial: "One body of work" ════════════════════════════════
   A single rule runs the length of the career. As it reaches each date it lays down that chapter's real work,
   offset like prints on a table, with the chapter's line of text beneath; the rule never breaks, so the work
   reads as one continuous practice — from learning products at scale to operational AI. */
CX.reg('J2-career',{title:'Career alternative 2 — One body of work (D)',idea:'Product-led editorial: one unbroken rule runs through four chapters and lays down each chapter’s real work as it reaches it.'},(mount,{narrow,uid})=>{
  const IMG=[['byjus/interactive-maths','byjus/mobile-journeys','byjus/knowledge-graph'],['daily-digest/reminder','daily-digest/learning-tips','daily-digest/product-flow'],
    ['archmation-creative/virtual-photoshoot','archmation-operations/production-board','archmation-creative/food-workflow'],['whitetable/assistant','athena/dashboard','whitetable/architecture']];
  /* print positions per chapter: [dx, dy, w, h, rotate] relative to the chapter anchor */
  const PR=narrow?[[-40,0,240,150,-2],[92,-46,110,150,3],[24,112,190,118,-4]]:[[-34,-6,236,148,-2],[78,-58,118,164,3],[16,104,196,122,-4]];
  const WIDE={vb:[1440,860],line:[[60,200],[1380,200]]};
  const anchor=i=>narrow?[96,240+i*320]:[70+i*330,400];
  const VW=narrow?720:1440,VH=narrow?1540:760;
  const card=(k,w,h,src,dx,dy)=>`<g data-k="${k}"><g filter="url(#${uid}sh)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="10" fill="#fff"/>
    <clipPath id="${uid}${k}c"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="10"/></clipPath><image href="../assets/${src}.webp" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMin slice" clip-path="url(#${uid}${k}c)"/></g></g>`;
  const lineP=narrow?`M60 180 V${VH-60}`:`M60 220 H1380`;
  const stop=i=>narrow?[60,anchor(i)[1]-12]:[anchor(i)[0],220];
  const m=`<defs>${shadow(uid+'sh',14,16,.17)}</defs>
  <rect width="${VW}" height="${VH}" rx="32" style="fill:var(--c-paper)"/>
  <g transform="translate(${narrow?60:60} ${narrow?80:78})"><text font-size="13" letter-spacing=".08em" style="fill:var(--c-ink3)">EXPERIENCE</text><text class="serif" y="44" font-size="${narrow?34:36}" style="fill:var(--c-ink)">My professional journey.</text></g>
  <path d="${lineP}" style="stroke:var(--c-line)" stroke-width="2" fill="none"/>
  <path data-k="rule" d="${lineP}" stroke="#202124" style="stroke:var(--c-ink)" stroke-width="2" fill="none" pathLength="1" stroke-dasharray="1 1"/>
  ${ERA.map((e,i)=>{const [sx,sy]=stop(i),[ax,ay]=anchor(i);return `
    <g data-k="mk${i}" transform="translate(${sx} ${sy})"><circle r="8" fill="${e.c}" style="stroke:var(--c-paper)" stroke-width="3"/></g>
    <g data-k="yr${i}" transform="translate(${narrow?sx+30:sx} ${narrow?sy+12:sy-26})"><text class="serif" font-size="${narrow?40:34}" style="fill:var(--c-ink)">${e.y}</text></g>
    <g transform="translate(${narrow?540:ax+150} ${narrow?ay+120:ay})">${PR.map(([dx,dy,w,h],j)=>`<g data-k="p${i}_${j}">${card('c'+i+'_'+j,w,h,IMG[i][j],dx,dy)}</g>`).join('')}</g>
    <g data-k="tx${i}" transform="translate(${ax} ${narrow?ay+50:ay+226})"><circle cx="5" cy="-5" r="5" fill="${e.c}"/><text x="18" font-size="14" letter-spacing=".03em" style="fill:var(--c-ink2)">${narrow?e.co:e.d+' · '+e.co}</text>
      <text y="34" font-size="${narrow?24:21}" font-weight="500" letter-spacing="-.01em" style="fill:var(--c-ink)">${tsp(wrap(e.t,narrow?15:26),0,'1.3em')}</text></g>`}).join('')}`;
  const s=svg(m,`0 0 ${VW} ${VH}`);mount.append(s);const k=K(s),D=6.0;
  const AT=[.3,1.6,2.9,4.2];
  function seek(t){
    /* the rule draws continuously, easing into each chapter as it lays the work down */
    const total=E.soft(seg(t,.2,AT[3]+.4));A(k('rule'),'stroke-dashoffset',f(1-total));
    ERA.forEach((_,i)=>{const a=AT[i];
      const mk=E.back(seg(t,a,a+.35));T(k('mk'+i),`translate(${stop(i)[0]} ${stop(i)[1]}) scale(${f(Math.max(.001,mk))})`);
      const yr=E.std(seg(t,a+.05,a+.5));O(k('yr'+i),yr);T(k('yr'+i),`translate(${f(narrow?stop(i)[0]+30:stop(i)[0])} ${f((narrow?stop(i)[1]+12:stop(i)[1]-26)+(1-yr)*12)})`);
      PR.forEach(([dx,dy,w,h,r],j)=>{const b=a+.15+j*.13,p=E.std(seg(t,b,b+.6)),rr=E.back(seg(t,b,b+.7)),n=k('p'+i+'_'+j);
        T(n,`translate(${f(mix(dx-40,dx,p))} ${f(mix(dy+90,dy,p))}) rotate(${f(mix(r+10,r,rr))}) scale(${f(mix(.94,1,p))})`);O(n,seg(t,b,b+.12))});
      const tx=E.std(seg(t,a+.5,a+1));O(k('tx'+i),tx)});
  }
  return {s,D,seek};
});
})();
