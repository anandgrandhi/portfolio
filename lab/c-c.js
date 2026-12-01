/* Direction C — kinetic geometric storytelling: flat outlined shapes, true morphs, choreographed beats. */
(()=>{
'use strict';
const {clamp,mix,seg,E,ring,f,svg,T,O,A,X,K,G,cmix,SH,lerpPts,dPts}=CX.H;
const EDGE='style="stroke:var(--c-edge);stroke-width:1.8;stroke-linejoin:round"';

/* ═══ C · Daily Digest — "Every day counts" ════════════════════════════════════════════════════════════
   Seven different days arrive as seven different shapes. One by one they become the same shape — a
   checked day: a habit. Today's square jumps up and becomes the reminder itself; its empty slot fills when
   it lands; the number underneath climbs. */
CX.reg('C-dd',{title:'C · Daily Digest — Every day counts',idea:'Kinetic geometry: seven unlike days become one repeated shape, today becomes the reminder, and the number climbs underneath.'},(mount,{narrow,uid})=>{
  const C=[G.b,G.r,G.g,G.b,G.r,G.g,G.y],TYPES=[SH.circle(40),SH.rect(78,78,4),SH.tri(50),SH.pill(46,92),SH.star(48,22,4),SH.rect(70,70,35),SH.circle(40)];
  const SQ=SH.rect(76,76,20),SQs=SH.rect(56,56,15),PILL=SH.pill(560,112);
  const gap=narrow?96:120,X0=i=>600+(i-3)*gap,ROW=narrow?380:350,ROW2=narrow?400:330,TOP=narrow?200:150;
  const DAYS='MTWTFSS';
  const m=`<rect width="1200" height="760" rx="32" style="fill:var(--c-paper)"/>
  <g data-k="slot"><rect x="-28" y="-28" width="56" height="56" rx="15" fill="none" style="stroke:var(--c-ink3)" stroke-width="1.8" stroke-dasharray="5 6"/></g>
  ${C.map((c,i)=>`<g data-k="g${i}"><path data-k="p${i}" fill="${c}" ${EDGE}/><path data-k="ck${i}" d="M-14 1 L-4 11 L15 -10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1"/></g>`).join('')}
  ${[...DAYS].map((d,i)=>`<text data-k="dl${i}" x="${X0(i)}" y="${ROW+86}" text-anchor="middle" font-size="16" font-weight="500" style="fill:var(--c-ink3)">${d}</text>`).join('')}
  <g data-k="pillText"><circle data-k="bell" cx="-212" cy="0" r="34" fill="#fff" ${EDGE}/><path data-k="bellG" transform="translate(-212 0)" d="M0 -16 C-10 -16 -12 -8 -12 0 L-15 8 H15 L12 0 C12 -8 10 -16 0 -16Z M-4 11 A4 4 0 0 0 4 11Z" fill="#202124"/>
    <clipPath id="${uid}tx"><rect data-k="txc" x="-160" y="-40" width="0" height="80"/></clipPath>
    <g clip-path="url(#${uid}tx)"><text x="-158" y="-6" font-size="${narrow?24:28}" font-weight="500" fill="#202124">Reminder</text><text x="-158" y="26" font-size="${narrow?18:20}" fill="#202124" opacity=".8">Today’s Concept of the Day</text></g></g>
  <g data-k="num" transform="translate(600 ${narrow?640:600})"><clipPath id="${uid}nc"><rect x="-500" y="-110" width="1000" height="130"/></clipPath>
    <g clip-path="url(#${uid}nc)"><text data-k="numT" text-anchor="middle" font-size="${narrow?84:104}" font-weight="500" letter-spacing="-.03em" style="fill:var(--c-ink)">35k → 80k+</text></g>
    <text y="48" text-anchor="middle" font-size="18" style="fill:var(--c-ink2)">Daily active users</text></g>`;
  const s=svg(m,narrow?'240 60 720 700':'0 0 1200 760');mount.append(s);const k=K(s),D=5.0;
  function seek(t){
    for(let i=0;i<7;i++){
      const a=.05+i*.08,fall=E.accel(seg(t,a,a+.42)),land=a+.42,sq=Math.sin(Math.PI*seg(t,land,land+.16)),bounce=t>land?-Math.abs(ring(t-land-.08,1.4,6))*26:0;
      let x=X0(i),y=mix(-120,ROW,fall)+bounce,rot=mix(i%2?-90:120,0,E.std(seg(t,a,land+.1))),sx=1+sq*.22,sy=1-sq*.26;
      /* become a checked day */
      const mb=1.1+i*.1,mk=E.io(seg(t,mb,mb+.3));let pts=lerpPts(TYPES[i],SQ,mk);
      const pop=Math.sin(Math.PI*seg(t,mb+.26,mb+.44));sx*=1+pop*.1;sy*=1+pop*.1;
      A(k('ck'+i),'stroke-dashoffset',f(1-E.std(seg(t,mb+.3,mb+.5))));
      /* everything tightens into the final rhythm */
      const tight=E.io(seg(t,3.0,3.6));x=mix(x,600+(i-3)*(narrow?70:78),tight);y=mix(y,ROW2,tight);pts=lerpPts(pts,SQs,tight);
      let ck=mix(1,.74,tight);
      if(i===6){
        /* today: anticipation, a jump, and the morph into the reminder */
        const pre=Math.sin(Math.PI*seg(t,2.2,2.42)),jp=E.std(seg(t,2.38,2.9)),mp=E.io(seg(t,2.45,2.95));
        sx*=1+pre*.18;sy*=1-pre*.22;
        x=mix(x,600,jp);y=mix(y,TOP,jp)-Math.sin(Math.PI*jp)*60;rot=mix(0,-2.5,E.back(seg(t,2.7,3.1)))+ring(t-2.95,1.1,4)*3;
        if(t>=2.45)pts=lerpPts(lerpPts(TYPES[i],SQ,mk),PILL,mp);
        const land=Math.sin(Math.PI*seg(t,2.9,3.06));sx*=1+land*.04;sy*=1-land*.1;
        O(k('ck'+i),1-seg(t,2.42,2.5));
      }
      T(k('g'+i),`translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sx)} ${f(sy)})`);A(k('p'+i),'d',dPts(pts));
      T(k('ck'+i),`scale(${f(ck)})`);O(k('g'+i),t<a?0:1);
      O(k('dl'+i),seg(t,.6+i*.05,.9+i*.05)*(1-seg(t,2.9,3.2)));
    }
    /* today's slot: empty while it is away, filled when the reminder lands */
    const sl=seg(t,2.45,2.6),tight=E.io(seg(t,3.0,3.6));T(k('slot'),`translate(${f(mix(X0(6),600+3*(narrow?70:78),tight))} ${f(mix(ROW,ROW2,tight))})`);
    const fill=E.back(seg(t,3.25,3.6));O(k('slot'),sl);k('slot').firstElementChild.setAttribute('fill',fill>0?G.y:'none');k('slot').firstElementChild.setAttribute('stroke-dasharray',fill>0?'none':'5 6');
    T(k('slot').firstElementChild,`scale(${f(fill>0?mix(.4,1,fill):1)})`);
    /* reminder copy writes itself in; the bell rings */
    const g6=k('g6')._t;T(k('pillText'),`translate(600 ${TOP}) rotate(${f(mix(0,-2.5,E.back(seg(t,2.7,3.1)))+ring(t-2.95,1.1,4)*3)})`);
    O(k('pillText'),seg(t,2.85,2.95));A(k('txc'),'width',f(420*E.std(seg(t,2.95,3.45))));
    T(k('bellG'),`translate(-212 0) rotate(${f(t>3?ring(t-3,3,3)*16:0)} 0 -16)`);
    /* the number rises into view and climbs */
    const n=E.std(seg(t,3.4,3.9)),c=E.soft(seg(t,3.6,4.6));T(k('numT'),`translate(0 ${f((1-n)*120)})`);
    X(k('numT'),'35k → '+Math.round(mix(35,80,c))+'k'+(c>=1?'+':''));O(k('num'),n>0?1:0);
  }
  return {s,D,seek};
});

/* ═══ C · Career — "Four shapes" ═══════════════════════════════════════════════════════════════════════
   Each chapter is a shape and a behaviour. A square multiplies (scale). The grid turns and gathers into one
   circle with people in orbit (the customer). The circle crouches and launches a triangle (a venture). The
   triangle settles into a core, and every earlier shape takes its place in one connected system (AI). */
CX.reg('C-career',{title:'C · Career — Four shapes',idea:'Kinetic geometry: square → grid (scale), grid → circle with orbits (customer), circle → launched triangle (venture), triangle → a core that connects every earlier shape (AI).'},(mount,{narrow,uid})=>{
  const cx=narrow?600:740,cy=narrow?380:330;
  const ERA=[['2015–2020 · BYJU’S','Building the foundations for scale.',G.g],['2020–2022 · Amazon','Building Amazon’s EdTech business in India.',G.y],['2022–2026 · ARCHMATION','From product leadership to entrepreneurship.',G.r],['Present','Making AI operational.',G.b]];
  const SQ=SH.rect(120,120,10),SQs=SH.rect(40,40,6),CI=SH.circle(110),TRI=SH.tri(120,0),CORE=SH.circle(46),TINY=SH.rect(40,40,6);
  const cells=Array.from({length:16},(_,j)=>[(j%4-1.5)*52,(Math.floor(j/4)-1.5)*52]);
  const sat=[[G.g,'rect',200],[G.y,'circle',320],[G.r,'tri',80],[G.b,'circle',150],[G.b,'circle',250],[G.b,'circle',20]];
  const satPos=(a,r=220)=>[cx+Math.cos(a*Math.PI/180)*r,cy+Math.sin(a*Math.PI/180)*r*.62];
  const wrap=(txt,n)=>{const w=txt.split(' '),L=[''];w.forEach(x=>{if((L[L.length-1]+' '+x).trim().length>n)L.push(x);else L[L.length-1]=(L[L.length-1]+' '+x).trim()});return L};
  const m=`<rect width="1200" height="760" rx="32" style="fill:var(--c-paper)"/>
  <ellipse data-k="orbitE" cx="${cx}" cy="${cy}" rx="220" ry="${220*.62}" fill="none" style="stroke:var(--c-line)" stroke-width="1.6" pathLength="1" stroke-dasharray="1 1"/>
  <g data-k="links">${sat.map((_,j)=>`<path data-k="lk${j}" style="stroke:var(--c-ink3)" stroke-width="1.6" pathLength="1" stroke-dasharray="1 1"/>`).join('')}</g>
  ${cells.map((_,j)=>`<path data-k="c${j}" fill="${G.g}" ${EDGE}/>`).join('')}
  <g data-k="orbits">${Array.from({length:8},(_,j)=>`<circle data-k="o${j}" r="${j%3?9:12}" style="fill:var(--c-paper);stroke:var(--c-edge);stroke-width:1.8"/>`).join('')}</g>
  <path data-k="hero" ${EDGE}/>
  ${sat.map(([c,ty],j)=>`<g data-k="st${j}"><path d="${dPts(ty==='rect'?SH.rect(36,36,6):ty==='tri'?SH.tri(24,0):SH.circle(j<3?19:12))}" fill="${c}" ${EDGE}/></g>`).join('')}
  ${ERA.map(([a,b,c],i)=>`<g data-k="era${i}" transform="translate(${narrow?250:76} ${narrow?110:120})"><rect x="0" y="-12" width="12" height="12" rx="${i===1?6:i===2?0:3}" fill="${c}" ${EDGE} ${i===2?'transform="rotate(0)"':''}/><text x="22" y="0" font-size="15" style="fill:var(--c-ink2)">${a}</text>
    <text y="48" font-size="${narrow?30:36}" font-weight="500" letter-spacing="-.02em" style="fill:var(--c-ink)">${wrap(b,narrow?24:20).map((l,j)=>`<tspan x="0" dy="${j?'1.2em':0}">${l}</tspan>`).join('')}</text></g>`).join('')}
  <g transform="translate(${narrow?250:76} ${narrow?690:650})">${ERA.map(([a,,c],i)=>`<g transform="translate(${i*(narrow?130:150)} 0)"><rect data-k="tb${i}" width="${narrow?118:138}" height="4" rx="2" style="fill:var(--c-line)"/><rect data-k="tf${i}" width="0" height="4" rx="2" fill="${c}"/><text y="26" font-size="13" style="fill:var(--c-ink2)">${a.split(' · ').pop()}</text></g>`).join('')}</g>`;
  const s=svg(m,narrow?'230 40 760 720':'0 0 1200 760');mount.append(s);const k=K(s),D=7.0;
  const ST=[0,1.7,3.3,4.9];
  function seek(t){
    /* 1 · the square lands, then multiplies */
    const drop=E.accel(seg(t,.05,.5)),sq=Math.sin(Math.PI*seg(t,.5,.66));
    const split1=E.back(seg(t,.75,1.1)),split2=E.back(seg(t,1.05,1.45));
    cells.forEach(([dx,dy],j)=>{const n=k('c'+j);const quad=[Math.sign(dx)*30,Math.sign(dy)*30];
      const stage1=[quad[0]*split1,quad[1]*split1],p1=[mix(stage1[0],dx,split2),mix(stage1[1],dy,split2)];
      const sz=mix(mix(1,.48,split1),1,0);let pts=lerpPts(SQ,SH.rect(mix(120,56,split1),mix(120,56,split1),mix(10,8,split1)),1);pts=lerpPts(pts,SQs,split2);
      /* 2 · the grid turns and gathers into one */
      const g=E.io(seg(t,1.75+j*.015,2.35+j*.015)),rot=g*45;
      const x=cx+mix(p1[0],0,g),y=cy+mix(p1[1],0,g)+(1-drop)*-500;
      A(n,'d',dPts(pts,x,y,mix(1,.3,g),rot));A(n,'fill',cmix(G.g,G.y,g));O(n,t<.05?0:(g<.98?1:0))});
    /* hero shape: hidden until the grid gathers; circle → crouch → triangle → core */
    const born=seg(t,2.3,2.36),grow=E.back(seg(t,2.3,2.7));
    const crouch=Math.sin(Math.PI*seg(t,3.25,3.5)),launch=E.std(seg(t,3.45,3.95)),toTri=E.io(seg(t,3.45,3.85));
    const toCore=E.io(seg(t,4.95,5.45));
    let pts=lerpPts(CI,TRI,toTri);pts=lerpPts(pts,CORE,toCore);
    let hy=cy-Math.sin(Math.PI*launch)*90+crouch*14,hs=mix(.2,1,grow),hsx=1+crouch*.18,hsy=1-crouch*.2,hr=mix(0,12,E.back(seg(t,3.8,4.2)))*(1-toCore)+ring(t-3.95,1.2,4)*6*(1-toCore);
    const land=Math.sin(Math.PI*seg(t,3.92,4.06));hsy*=1-land*.12;hsx*=1+land*.08;
    A(k('hero'),'d',dPts(pts.map(([a,b])=>[a*hsx,b*hsy]),cx,hy,hs,hr));
    A(k('hero'),'fill',cmix(cmix(G.y,G.r,toTri),G.b,toCore));O(k('hero'),born);
    /* customers orbit the circle, then scatter as the venture launches */
    for(let j=0;j<8;j++){const a=j/8*360+t*40,p=E.back(seg(t,2.5+j*.05,2.8+j*.05)),sc=E.accel(seg(t,3.45,3.9)),r=170+sc*260;
      const n=k('o'+j);A(n,'cx',f(cx+Math.cos(a*Math.PI/180)*r));A(n,'cy',f(cy+Math.sin(a*Math.PI/180)*r*.55));O(n,p>0?1-sc:0);T(n,'');A(n,'r',f((j%3?9:12)*Math.max(.001,p)))}
    /* 4 · every earlier shape takes its place around the core, and is connected to it */
    const oe=E.std(seg(t,5.2,5.9));A(k('orbitE'),'stroke-dashoffset',f(1-oe));O(k('orbitE'),oe>0?1:0);
    sat.forEach(([c,ty,ang],j)=>{const a=5.4+j*.1,p=E.back(seg(t,a,a+.4)),[x,y]=satPos(ang+mix(-40,0,E.std(seg(t,a,a+.8))));
      T(k('st'+j),`translate(${f(x)} ${f(y)}) scale(${f(Math.max(.001,p))})`);
      const l=E.std(seg(t,a+.25,a+.6));A(k('lk'+j),'d',`M${cx} ${f(cy)} L${f(x)} ${f(y)}`);A(k('lk'+j),'stroke-dashoffset',f(1-l));O(k('lk'+j),l>0?1:0)});
    ERA.forEach((_,i)=>{const a=ST[i]+.15,b=i<3?ST[i+1]:99,vin=E.std(seg(t,a,a+.4)),vout=seg(t,b,b+.2);O(k('era'+i),Math.min(vin,1-vout));
      T(k('era'+i),`translate(${narrow?250:76} ${f((narrow?110:120)+(1-vin)*18)})`);A(k('tf'+i),'width',f((narrow?118:138)*seg(t,ST[i]+.1,i<3?ST[i+1]:D-.5)))});
  }
  return {s,D,seek};
});
})();
