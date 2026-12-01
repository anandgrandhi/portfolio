/* Direction B — conceptual editorial illustration (abstract forms, soft light, grain, one strong metaphor). */
(()=>{
'use strict';
const {clamp,mix,seg,E,ring,f,svg,T,O,A,X,K,G,cmix,grain}=CX.H;
const STYLE=`<style>.b-ed{--b-f1:#eef2fb;--b-f2:#dde6f5;--b-ink:#1f2a44;--b-ink2:#5b6680;--b-pool:#cfdaf0}
:root[data-theme="dark"] .b-ed{--b-f1:#101626;--b-f2:#1b2440;--b-ink:#e8ecf5;--b-ink2:#9aa6c0;--b-pool:#25304d}</style>`;
const sphere=(id,c)=>`<radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".22" stop-color="${cmix(c,'#ffffff',.35)}"/><stop offset=".75" stop-color="${c}"/><stop offset="1" stop-color="${cmix(c,'#1a1f33',.35)}"/></radialGradient>`;

/* ═══ B · Daily Digest — "Ripples" ══════════════════════════════════════════════════════════════════════
   Engagement as a still pool. A single nudge a day falls; each leaves a ring that stays. The days come
   faster as the habit forms, and the rings settle into one steady pattern — with today's nudge held above. */
CX.reg('B-dd',{title:'B · Daily Digest — Ripples',idea:'Abstract and editorial: one small nudge falls each day, each leaves a lasting ring, and the rhythm quickens until it holds as a pattern.'},(mount,{narrow,uid})=>{
  const C=[G.b,G.r,G.g,G.b,G.r,G.g,G.y],cx=narrow?600:700,cy=narrow?560:520;
  const gaps=[.62,.54,.46,.4,.35,.31,.3];let acc=.25;const AT=gaps.map(g=>(acc+=g)-g);
  const R=i=>64+i*46;
  const m=`<defs>${STYLE}
    <linearGradient id="${uid}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--b-f1)"/><stop offset="1" style="stop-color:var(--b-f2)"/></linearGradient>
    <radialGradient id="${uid}pool" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--b-pool)"/><stop offset="1" style="stop-color:var(--b-pool)" stop-opacity="0"/></radialGradient>
    ${C.map((c,i)=>sphere(uid+'s'+i,c)).join('')}${grain(uid+'g')}
    <clipPath id="${uid}card"><rect width="1200" height="760" rx="32"/></clipPath></defs>
  <g clip-path="url(#${uid}card)">
  <rect width="1200" height="760" fill="url(#${uid}f)"/>
  <ellipse cx="${cx}" cy="${cy}" rx="520" ry="${520*.3}" fill="url(#${uid}pool)" opacity=".9"/>
  <filter id="${uid}bl" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
  <g filter="url(#${uid}bl)" opacity=".55">${C.map((c,i)=>`<ellipse data-k="rb${i}" cx="${cx}" cy="${cy}" fill="none" stroke="${c}" stroke-width="16"/>`).join('')}</g>
  <g data-k="rings">${C.map((c,i)=>`<ellipse data-k="r${i}" cx="${cx}" cy="${cy}" fill="none" stroke="${c}"/><ellipse data-k="w${i}" cx="${cx}" cy="${cy}" fill="none" stroke="${c}" stroke-width="1.2"/>`).join('')}</g>
  <ellipse data-k="well" cx="${cx}" cy="${cy}" fill="${G.b}" opacity=".12"/>
  ${C.map((c,i)=>`<g data-k="sp${i}">${[0,1,2,3,4].map(j=>`<circle data-k="sp${i}_${j}" r="${3+j%2*1.5}" fill="${c}"/>`).join('')}</g>`).join('')}
  <ellipse data-k="shadow" cx="${cx}" cy="${cy}" rx="34" ry="9" fill="#1a1f33" opacity=".12"/><ellipse data-k="refl" cx="${cx}" cy="${cy+26}" rx="22" ry="10" fill="${G.y}" filter="url(#${uid}bl)"/>
  ${C.map((c,i)=>`<g data-k="d${i}"><circle r="${i===6?40:18}" fill="url(#${uid}s${i})"/></g>`).join('')}
  <rect width="1200" height="760" filter="url(#${uid}g)" opacity=".9"/>
  <g transform="translate(${narrow?236:72} ${narrow?92:104})" data-k="copy">
    <text font-size="13" letter-spacing=".08em" style="fill:var(--b-ink2)">DAILY DIGEST · AMAZON ACADEMY</text>
    <text class="serif" y="${narrow?52:60}" font-size="${narrow?36:40}" style="fill:var(--b-ink)"><tspan x="0">Turning declining</tspan><tspan x="0" dy="1.3em">engagement into</tspan><tspan x="0" dy="1.3em">sustained product usage.</tspan></text>
  </g>
  <g transform="translate(${narrow?236:72} ${narrow?690:650})" data-k="metric"><text font-size="44" font-weight="500" style="fill:var(--b-ink)" data-k="num">35k</text><text y="30" font-size="14" style="fill:var(--b-ink2)">Daily active users</text></g>
  </g>`;
  const s=svg(m,narrow?'200 20 800 740':'0 0 1200 760','b-ed');mount.append(s);const k=K(s),D=5.6;
  const top=-60,ground=cy;
  function seek(t){
    let well=40;
    C.forEach((c,i)=>{const a=AT[i],fall=i===6?.55:mix(.5,.32,i/5),hit=a+fall;
      const d=k('d'+i);
      if(i<6){
        const k1=E.accel(seg(t,a,hit)),y=mix(top,ground,k1),sq=Math.sin(Math.PI*seg(t,hit,hit+.12));
        T(d,`translate(${cx} ${f(y-sq*6)}) scale(${f(1+sq*.5)} ${f(1-sq*.55)})`);O(d,t<a?0:1-seg(t,hit+.04,hit+.14));
      }else{
        /* today: it falls, touches the surface, and is held — a hover above its own ring */
        const k1=E.accel(seg(t,a,hit)),rise=E.out(seg(t,hit+.08,hit+.7)),y=t<hit?mix(top,ground-30,k1):mix(ground-30,ground-200,rise)+ring(t-hit-.7,.9,2.6)*6;
        const sq=Math.sin(Math.PI*seg(t,hit,hit+.14));T(d,`translate(${cx} ${f(y)}) scale(${f(1+sq*.35)} ${f(1-sq*.38)})`);O(d,t<a?0:1);
        const h=clamp((ground-y)/200);A(k('shadow'),'rx',f(40*(1-h*.4)));O(k('shadow'),t<a?0:.14-h*.06);O(k('refl'),t<hit?0:.5*h);
      }
      /* the persistent ring: it expands to its place and stays */
      const ex=E.out(seg(t,hit,hit+.9)),rr=R(i)*ex;A(k('r'+i),'rx',f(Math.max(.01,rr)));A(k('r'+i),'ry',f(Math.max(.01,rr*.3)));
      A(k('r'+i),'stroke-width',f(mix(6,2.4,ex)));O(k('r'+i),t<hit?0:mix(1,.9,ex));A(k('rb'+i),'rx',f(Math.max(.01,rr)));A(k('rb'+i),'ry',f(Math.max(.01,rr*.3)));O(k('rb'+i),t<hit?0:mix(.2,.75,ex));
      /* the passing wave: it carries on and fades */
      const w=E.out(seg(t,hit,hit+1.3)),wr=mix(R(i),520,w);A(k('w'+i),'rx',f(wr));A(k('w'+i),'ry',f(wr*.3));O(k('w'+i),t<hit?0:(1-w)*.6);
      /* splash: a crown of droplets on parabolas */
      for(let j=0;j<5;j++){const p=seg(t,hit,hit+.42),ang=(j/4-.5)*2.4,vx=Math.sin(ang)*120,vy=-Math.cos(ang)*(160+j%2*60);
        const n=k('sp'+i+'_'+j);A(n,'cx',f(cx+vx*p));A(n,'cy',f(ground+vy*p+380*p*p));O(n,p>0&&p<1?1-p*p:0)}
      if(t>hit)well+=10*E.std(seg(t,hit,hit+.5));
    });
    A(k('well'),'rx',f(well));A(k('well'),'ry',f(well*.3));
    const prog=seg(t,AT[0]+.5,AT[6]+.6);X(k('num'),Math.round(mix(35,80,E.soft(prog)))+'k'+(prog>=1?'+':''));
    O(k('copy'),seg(t,0,.4));T(k('copy'),`translate(${narrow?236:72} ${f((narrow?92:104)+(1-E.std(seg(t,0,.6)))*14)})`);
  }
  return {s,D,seek};
});

/* ═══ B · Career — "Becoming" ═══════════════════════════════════════════════════════════════════════════
   One sculptural form, re-formed by each chapter. Foundations are laid as a stack (BYJU'S); a lens finds the
   people inside it (Amazon); the stack fans into a stair towards a rising sun (ARCHMATION); and it opens into
   an orbital system with a living core, its earlier colours kept as nodes (applied AI). */
CX.reg('B-career',{title:'B · Career — Becoming',idea:'A single abstract form that is re-formed by every chapter: a stack, a lens, a stair, and finally an orbital system that keeps its earlier colours.'},(mount,{narrow,uid})=>{
  const N=9,cx=narrow?600:780,cy=narrow?470:400;
  const ERA=[['2015–2020 · BYJU’S','Building the foundations','for scale.',G.g],['2020–2022 · Amazon','Building Amazon’s EdTech','business in India.',G.y],['2022–2026 · ARCHMATION','From product leadership','to entrepreneurship.',G.r],['Present','Making AI','operational.',G.b]];
  const COL=[['#bfe3c9','#34a853'],['#feefc3','#f9ab00'],['#fad2cf','#ea4335'],['#d2e3fc','#4285f4']];
  const K1=i=>({x:cx,y:cy+170-i*30,rx:170-i*5,ry:44-i*.8,th:16,fo:1,so:0,rot:0});
  const K2=i=>({x:cx,y:cy+160-i*27,rx:170-i*5,ry:44-i*.8,th:14,fo:1,so:0,rot:0});
  const K3=i=>({x:cx-200+i*50,y:cy+200-i*46,rx:96,ry:26,th:12,fo:1,so:0,rot:0});
  const K4=i=>({x:cx,y:cy,rx:70+i*34,ry:(70+i*34)*.32,th:0,fo:0,so:1,rot:-14});
  const L=(a,b,w)=>{const o={};for(const k in a)o[k]=mix(a[k],b[k],w);return o};
  const nodes=[[8,30,G.b],[6,150,G.g],[7,250,G.y],[5,320,G.r],[4,70,G.b],[3,200,G.b],[2,290,G.b],[1,110,G.b]];
  const nodePos=(ri,deg)=>{const r=70+ri*34,a=deg*Math.PI/180,x=Math.cos(a)*r,y=Math.sin(a)*r*.32,c=Math.cos(-14*Math.PI/180),s=Math.sin(-14*Math.PI/180);return [cx+x*c-y*s,cy+x*s+y*c]};
  const links=[[0,4],[4,1],[1,5],[5,2],[2,6],[6,3],[3,7],[7,0],[0,2],[1,3]];
  const m=`<defs>${STYLE}
    <linearGradient id="${uid}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--b-f1)"/><stop offset="1" style="stop-color:var(--b-f2)"/></linearGradient>
    <radialGradient id="${uid}sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6aea9"/><stop offset=".7" stop-color="#ee675c"/><stop offset="1" stop-color="#ee675c" stop-opacity="0"/></radialGradient>
    <radialGradient id="${uid}core" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#aecbfa"/><stop offset=".7" stop-color="#4285f4" stop-opacity=".55"/><stop offset="1" stop-color="#4285f4" stop-opacity="0"/></radialGradient>
    <radialGradient id="${uid}lens" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".7" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fde293" stop-opacity=".35"/></radialGradient>
    <clipPath id="${uid}lc"><circle data-k="lclip" r="190"/></clipPath><clipPath id="${uid}hz"><rect x="0" y="0" width="1200" height="${cy+226}"/></clipPath>
    ${grain(uid+'g')}${sphere(uid+'oy',G.y)}${sphere(uid+'og',G.g)}${sphere(uid+'or',G.r)}${sphere(uid+'ob',G.b)}
    <clipPath id="${uid}card"><rect width="1200" height="760" rx="32"/></clipPath></defs>
  <g clip-path="url(#${uid}card)">
  <rect width="1200" height="760" fill="url(#${uid}f)"/>
  <g clip-path="url(#${uid}hz)"><circle data-k="sun" cx="${cx+150}" r="250" fill="url(#${uid}sun)"/></g>
  <ellipse data-k="floor" cx="${cx}" cy="${cy+230}" rx="260" ry="26" fill="#1a1f33" opacity=".07"/>
  <circle data-k="core" cx="${cx}" cy="${cy}" r="96" fill="url(#${uid}core)"/>
  <g data-k="links">${links.map(([a,b],j)=>`<path data-k="ln${j}" fill="none" stroke="#4285f4" stroke-width="1.2" pathLength="1" stroke-dasharray="1 1"/>`).join('')}</g>
  <g data-k="discs">${Array.from({length:N},(_,i)=>`<g data-k="dc${i}"><ellipse data-k="db${i}"/><ellipse data-k="dt${i}"/><ellipse data-k="dh${i}" fill="#fff"/></g>`).join('')}</g>
  <g data-k="lens"><g clip-path="url(#${uid}lc)"><g data-k="inside">${Array.from({length:6},(_,r)=>Array.from({length:9},(_,c)=>`<circle data-k="pp${r}_${c}" cx="${cx-160+c*40+(r%2)*20}" cy="${cy+60+r*-26}" r="${4.5+r*.3}" fill="${G.y}"/>`).join('')).join('')}</g></g>
    <circle data-k="lensFace" r="190" fill="url(#${uid}lens)" stroke="#fbbc04" stroke-opacity=".7" stroke-width="2"/><path data-k="handle" stroke="#5f6368" stroke-width="16" stroke-linecap="round"/></g>
  <g data-k="orb"><circle r="22" fill="url(#${uid}oy)"/></g>
  ${nodes.map(([,,c],j)=>`<g data-k="nd${j}"><circle r="${j<4?13:8}" fill="url(#${uid}o${({[G.y]:'y',[G.g]:'g',[G.r]:'r',[G.b]:'b'})[c]})"/></g>`).join('')}
  <rect width="1200" height="760" filter="url(#${uid}g)"/>
  ${ERA.map(([a,b,c,col],i)=>`<g data-k="era${i}" transform="translate(${narrow?236:72} ${narrow?120:470})"><circle cx="5" cy="-5" r="5" fill="${col}"/><text x="18" font-size="14" letter-spacing=".04em" style="fill:var(--b-ink2)">${a}</text><text class="serif" y="54" font-size="${narrow?34:38}" style="fill:var(--b-ink)"><tspan x="0">${b}</tspan><tspan x="0" dy="1.3em">${c}</tspan></text></g>`).join('')}
  <g transform="translate(${narrow?236:72} ${narrow?70:96})" data-k="eye"><text font-size="13" letter-spacing=".08em" style="fill:var(--b-ink2)">MY PROFESSIONAL JOURNEY</text></g>
  <g data-k="prog" transform="translate(${narrow?236:72} ${narrow?700:660})">${[0,1,2,3].map(i=>`<rect x="${i*46}" y="0" width="38" height="3" rx="1.5" style="fill:var(--b-ink2)" opacity=".25"/><rect data-k="pg${i}" x="${i*46}" y="0" width="38" height="3" rx="1.5" fill="${ERA[i][3]}"/>`).join('')}</g>
  </g>`;
  const s=svg(m,narrow?'200 20 800 740':'0 0 1200 760','b-ed');mount.append(s);const k=K(s),D=7.4;
  const ST=[0,1.7,3.2,4.8];
  function seek(t){
    const w2=i=>E.io(seg(t,1.8+i*.02,2.4+i*.02)),w3=i=>E.io(seg(t,3.25+i*.05,3.95+i*.05)),w4=i=>E.io(seg(t,4.85+(N-1-i)*.05,5.75+(N-1-i)*.05));
    for(let i=0;i<N;i++){
      const drop=E.back(seg(t,.1+i*.13,.55+i*.13));let p=K1(i);p.y-=(1-drop)*160;
      p=L(p,K2(i),w2(i));p=L(p,K3(i),w3(i));p=L(p,K4(i),w4(i));
      let c=COL[0];const c2=w2(i),c3=w3(i),c4=w4(i);
      const lt=cmix(cmix(cmix(c[0],COL[1][0],c2*.5),COL[2][0],c3),COL[3][0],c4),dk=cmix(cmix(cmix(c[1],COL[1][1],c2*.35),COL[2][1],c3),COL[3][1],c4);
      const tone=i/(N-1),top=cmix(dk,lt,.35+tone*.5),side=cmix(dk,'#1a1f33',.12);
      const g=k('dc'+i);O(g,t<.1+i*.13?0:seg(t,.1+i*.13,.25+i*.13));T(g,`rotate(${f(p.rot)} ${f(p.x)} ${f(p.y)})`);
      const b=k('db'+i),tp=k('dt'+i),h=k('dh'+i);
      A(b,'cx',p.x);A(b,'cy',p.y+p.th);A(b,'rx',p.rx);A(b,'ry',Math.max(.01,p.ry));A(b,'fill',side);O(b,p.fo);
      A(tp,'cx',p.x);A(tp,'cy',p.y);A(tp,'rx',p.rx);A(tp,'ry',Math.max(.01,p.ry));A(tp,'fill',top);
      tp.style.fillOpacity=f(p.fo);tp.style.stroke=dk;tp.style.strokeWidth=f(mix(0,2,p.so));tp.style.strokeOpacity=f(mix(0,.55,p.so));
      A(h,'cx',p.x-p.rx*.25);A(h,'cy',p.y-p.ry*.25);A(h,'rx',p.rx*.45);A(h,'ry',Math.max(.01,p.ry*.35));O(h,.28*p.fo);
    }
    /* the lens: slides in, finds the people, then collapses into a single orb that rides the stair */
    const li=E.std(seg(t,1.75,2.35)),lo=E.io(seg(t,3.1,3.7)),lx=mix(cx+520,cx+10,li),ly=cy+40;
    const ox=mix(lx,cx-200+8*50,lo),oy=mix(ly,cy+200-8*46-44,lo),lr=mix(190,22,lo);
    T(k('lens'),`translate(${f(ox-cx)} ${f(oy-ly)})`);O(k('lens'),li>0&&lo<1?1:0);A(k('lclip'),'cx',f(cx));A(k('lclip'),'cy',f(ly));
    T(k('lens').firstElementChild,'');T(k('lensFace'),`translate(${f(cx)} ${f(ly)}) scale(${f(lr/190)})`);
    A(k('handle'),'d',`M${f(cx+lr*.7)} ${f(ly+lr*.7)} L${f(cx+lr*1.15)} ${f(ly+lr*1.15)}`);O(k('handle'),1-lo);
    T(k('inside'),`translate(${f(cx-cx)} 0)`);O(k('inside'),1-lo*1.5);
    for(let r=0;r<6;r++)for(let c=0;c<9;c++){const a=2.15+(r*9+c)*.008;O(k('pp'+r+'_'+c),seg(t,a,a+.2))}
    const orbHide=w4(8);T(k('orb'),`translate(${f(mix(cx-200+8*50,nodePos(7,250)[0],orbHide))} ${f(mix(cy+200-8*46-40,nodePos(7,250)[1],orbHide))})`);O(k('orb'),lo>=1?1-seg(t,5.9,6.1):0);
    /* the sun of a new venture */
    const su=E.std(seg(t,3.45,4.3)),sd=E.io(seg(t,4.9,5.7));A(k('sun'),'cy',f(cy+226+260-su*300+sd*320));O(k('sun'),su*(1-sd*.6));
    /* the core ignites; nodes take their places; links draw between them */
    const co=E.out(seg(t,5.3,6.0));T(k('core'),`translate(${cx} ${cy}) scale(${f(Math.max(.001,co*(1+ring(t-6,1,3)*.08)))}) translate(${-cx} ${-cy})`);O(k('core'),co);
    nodes.forEach(([ri,deg],j)=>{const a=5.6+j*.06,p=E.back(seg(t,a,a+.35)),spin=(t-5.6)*6*(1-seg(t,6.4,7.4)),[x,y]=nodePos(ri,deg+Math.max(0,spin));T(k('nd'+j),`translate(${f(x)} ${f(y)}) scale(${f(Math.max(.001,p))})`);k('nd'+j)._p=[x,y]});
    links.forEach(([a,b],j)=>{const n=k('ln'+j),pa=k('nd'+a)._p,pb=k('nd'+b)._p;A(n,'d',`M${f(pa[0])} ${f(pa[1])} L${f(pb[0])} ${f(pb[1])}`);const r=E.std(seg(t,6.05+j*.04,6.5+j*.04));A(n,'stroke-dashoffset',f(1-r));O(n,r>0?.45:0)});
    A(k('floor'),'rx',f(mix(260,200,w3(4))*(1-w4(4)*.3)));O(k('floor'),.07*(1-w4(4)));
    /* the chapter label crossfades; a progress mark fills */
    ERA.forEach((_,i)=>{const a=ST[i]+.1,b=i<3?ST[i+1]+.05:99,vin=E.std(seg(t,a,a+.45)),vout=seg(t,b,b+.25);O(k('era'+i),Math.min(vin,1-vout));
      T(k('era'+i),`translate(${narrow?236:72} ${f((narrow?120:470)+(1-vin)*16-vout*12)})`);
      const pg=k('pg'+i);A(pg,'width',f(38*seg(t,ST[i]+.1,i<3?ST[i+1]:D-.6)))});
  }
  return {s,D,seek};
});
})();
