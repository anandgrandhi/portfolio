/* Direction D — product-led editorial: the real artifacts, composed like a magazine spread. */
(()=>{
'use strict';
const {clamp,mix,seg,E,ring,f,svg,T,O,A,X,K,G,cmix,shadow}=CX.H;
const STYLE=`<style>.d-ed{--d-panel:#efeafc;--d-panel2:#fff6dc}:root[data-theme="dark"] .d-ed{--d-panel:#221d33;--d-panel2:#2a2516}</style>`;
const card=(uid,k,w,h,src,rx=12,pos='xMidYMid slice')=>`<g data-k="${k}"><g filter="url(#${uid}sh)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${rx}" fill="#fff"/>
  <clipPath id="${uid}${k}c"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${rx}"/></clipPath>
  <image href="${src}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="${pos}" clip-path="url(#${uid}${k}c)"/></g></g>`;
const rotP=([x,y],[ox,oy],deg)=>{const a=deg*Math.PI/180;return [ox+x*Math.cos(a)-y*Math.sin(a),oy+x*Math.sin(a)+y*Math.cos(a)]};

/* ═══ D · Daily Digest — "The reminder, in context" ═════════════════════════════════════════════════════
   An editorial spread. The research (the behaviour model) is laid down first, the real reminder arrives on
   top of it, the learning-tips screen tucks in beneath; one annotation marks the moment that mattered, and
   the outcomes count up beside the story. */
CX.reg('D-dd',{title:'D · Daily Digest — The reminder, in context',idea:'Product-led editorial: the real reminder, research and learning screens composed as a spread, with one annotation and outcomes that count up.'},(mount,{narrow,uid})=>{
  const L=narrow?{vb:'0 0 640 1080',panel:[20,20,600,560],res:[150,190,230,248,-6],hero:[350,300,520,293,2.5],tips:[430,480,300,169,-3],
      copy:[36,650],met:[[36,860],[36,950],[330,950]],label:[60,560]}
    :{vb:'0 0 1200 760',panel:[520,32,648,696],res:[690,236,290,312,-5],hero:[880,370,560,315,2.5],tips:[960,600,340,191,-3],
      copy:[72,112],met:[[72,450],[72,570],[262,570]],label:[330,370]};
  const M=[['35k → 80k+','Daily active users',[35,80],'k → ','k+'],['+32%','Retention uplift',[0,32],'+','%'],['2.5×','Practice conversion',[1,2.5],'','×']];
  const m=`<defs>${STYLE}${shadow(uid+'sh',22,26,.2)}</defs>
  <rect width="${L.vb.split(' ')[2]}" height="${L.vb.split(' ')[3]}" rx="32" style="fill:var(--c-paper)"/>
  <clipPath id="${uid}pw"><rect data-k="pw" x="${L.panel[0]}" y="${L.panel[1]}" width="0" height="${L.panel[3]}" rx="28"/></clipPath>
  <rect clip-path="url(#${uid}pw)" x="${L.panel[0]}" y="${L.panel[1]}" width="${L.panel[2]}" height="${L.panel[3]}" rx="28" style="fill:var(--d-panel)"/>
  ${card(uid,'res',L.res[2],L.res[3],'../assets/daily-digest/behaviour-initiation.webp',10,'xMidYMin slice')}
  ${card(uid,'tips',L.tips[2],L.tips[3],'../assets/daily-digest/learning-tips.webp',12)}
  ${card(uid,'hero',L.hero[2],L.hero[3],'../assets/daily-digest/reminder.webp',16)}
  <circle data-k="ring" r="${narrow?44:54}" fill="none" stroke="${G.y}" stroke-width="5" pathLength="1" stroke-dasharray="1 1" stroke-linecap="round"/>
  <path data-k="lead" fill="none" style="stroke:var(--c-ink)" stroke-width="1.6" pathLength="1" stroke-dasharray="1 1"/>
  <g data-k="label"><rect x="-4" y="-22" width="${narrow?170:178}" height="34" rx="17" style="fill:var(--c-paper);stroke:var(--c-line)"/><circle cx="14" cy="-5" r="5" fill="${G.y}"/><text x="28" y="0" font-size="15" style="fill:var(--c-ink)">The daily reminder</text></g>
  <g data-k="copy" transform="translate(${L.copy[0]} ${L.copy[1]})">
    <text font-size="13" letter-spacing=".08em" style="fill:var(--c-ink3)">01 · AMAZON · DAILY DIGEST</text>
    <text class="serif" y="${narrow?50:58}" font-size="${narrow?34:32}" style="fill:var(--c-ink)">${['Turning declining','engagement into','sustained product usage.'].map((l,i)=>`<tspan data-k="tl${i}" x="0" dy="${i?'1.32em':0}">${l}</tspan>`).join('')}</text>
  </g>
  ${M.map(([v,l],i)=>`<g data-k="m${i}" transform="translate(${L.met[i][0]} ${L.met[i][1]})"><text data-k="mv${i}" font-size="${i?36:52}" font-weight="500" letter-spacing="-.02em" style="fill:var(--c-ink)">${v}</text><text y="${i?28:34}" font-size="14" style="fill:var(--c-ink2)">${l}</text><rect data-k="mr${i}" y="${i?44:52}" width="0" height="2" fill="${[G.y,G.b,G.g][i]}"/></g>`).join('')}`;
  const s=svg(m,L.vb,'d-ed');mount.append(s);const k=K(s),D=4.4;
  /* where the reminder's bell sits on the real screenshot, in the spread's coordinates */
  const bell=rotP([L.hero[2]*(.355-.5),L.hero[3]*(.30-.5)],[L.hero[0],L.hero[1]],L.hero[4]);
  function place(key,[x,y,w,h,r],a,from){const p=E.back(seg(1e9,0,1)),q=E.std(seg(a[0],a[1],a[2])),rr=E.back(seg(a[0],a[1],a[2]+.15));
    T(k(key),`translate(${f(mix(x+from[0],x,q))} ${f(mix(y+from[1],y,q))}) rotate(${f(mix(r+from[2],r,rr))})`);O(k(key),seg(a[0],a[1],a[1]+.12))}
  function seek(t){
    A(k('pw'),'width',f(L.panel[2]*E.emph(seg(t,0,.7))));
    place('res',L.res,[t,.25,.9],[-60,-40,-8]);place('hero',L.hero,[t,.45,1.1],[40,160,9]);place('tips',L.tips,[t,.75,1.3],[80,90,-8]);
    const r=E.std(seg(t,1.35,1.85));T(k('ring'),`translate(${f(bell[0])} ${f(bell[1])}) rotate(-90)`);A(k('ring'),'stroke-dashoffset',f(1-r));O(k('ring'),r>0?1:0);
    const lx=L.label[0],ly=L.label[1];A(k('lead'),'d',`M${f(bell[0]-(narrow?44:54)*.72)} ${f(bell[1]+(narrow?44:54)*.72)} C${f(bell[0]-80)} ${f(bell[1]+90)} ${f(lx+200)} ${f(ly-6)} ${f(lx+(narrow?168:176))} ${f(ly-6)}`);
    const ld=E.std(seg(t,1.7,2.1));A(k('lead'),'stroke-dashoffset',f(1-ld));O(k('lead'),ld>0?1:0);
    const lb=E.back(seg(t,2.0,2.35));T(k('label'),`translate(${lx} ${ly}) scale(${f(Math.max(.001,lb))})`);O(k('label'),lb>0?1:0);
    [0,1,2].forEach(i=>{const a=.05+i*.08,p=E.std(seg(t,a,a+.6));O(k('tl'+i),p);});T(k('copy'),`translate(${L.copy[0]} ${f(L.copy[1]+(1-E.std(seg(t,0,.7)))*16)})`);
    M.forEach(([v,,[a,b],mid,end],i)=>{const st=1.2+i*.22,c=E.soft(seg(t,st,st+1.2));O(k('m'+i),seg(t,st-.1,st+.2));
      const val=i===2?mix(a,b,c).toFixed(1):Math.round(mix(a,b,c));X(k('mv'+i),c>=1?v:(i===0?'35'+mid+val+(c>=1?'k+':'k'):i===1?'+'+val+'%':val+'×'));
      A(k('mr'+i),'width',f((i?120:200)*E.std(seg(t,st+.2,st+1))))});
  }
  return {s,D,seek};
});

/* ═══ D · Career — "Contact sheet" ══════════════════════════════════════════════════════════════════════
   Four chapters laid out like a designer's contact sheet. For each, the year rises, a coloured rule draws,
   and real work from that chapter is dealt onto the table; the four together read as one body of work. */
CX.reg('D-career',{title:'D · Career — Contact sheet',idea:'Product-led editorial: each chapter is told with its real work, dealt onto one table like a designer’s contact sheet.'},(mount,{narrow,uid})=>{
  const ERA=[['2015','BYJU’S','Building the foundations for scale.',G.g,['byjus/mobile-journeys','byjus/knowledge-graph','byjus/interactive-maths']],
    ['2020','Amazon','Building Amazon’s EdTech business in India.',G.y,['daily-digest/product-flow','daily-digest/learning-tips','daily-digest/reminder']],
    ['2022','ARCHMATION','From product leadership to entrepreneurship.',G.r,['archmation-operations/production-board','archmation-creative/virtual-photoshoot','archmation-creative/food-workflow']],
    ['Now','Present','Making AI operational.',G.b,['athena/dashboard','whitetable/architecture','whitetable/assistant']]];
  const COLW=narrow?320:330,col=i=>narrow?[30+(i%2)*350,i<2?40:720]:[60+i*345,70];
  const CARDS=[[-52,-14,250,166,-7],[52,34,210,236,5],[0,96,290,176,-2]];
  const wrap=(txt,n)=>{const w=txt.split(' '),L=[''];w.forEach(x=>{if((L[L.length-1]+' '+x).trim().length>n)L.push(x);else L[L.length-1]=(L[L.length-1]+' '+x).trim()});return L};
  const VB=narrow?'0 0 720 1400':'0 0 1440 800';
  const m=`<defs>${shadow(uid+'sh',16,18,.18)}</defs><rect width="${VB.split(' ')[2]}" height="${VB.split(' ')[3]}" rx="32" style="fill:var(--c-paper)"/>
  ${ERA.map(([y,co,ti,c,imgs],i)=>{const [x0,y0]=col(i);return `<g transform="translate(${x0} ${y0})">
    <clipPath id="${uid}yc${i}"><rect x="-4" y="0" width="${COLW}" height="96"/></clipPath>
    <g clip-path="url(#${uid}yc${i})"><text data-k="yr${i}" class="serif" y="80" font-size="72" style="fill:var(--c-ink)">${y}</text></g>
    <rect y="112" width="${COLW-24}" height="2" style="fill:var(--c-line)"/><rect data-k="ru${i}" y="111" width="0" height="4" rx="2" fill="${c}"/>
    <g transform="translate(${COLW/2-12} ${narrow?290:300})">${imgs.map((src,j)=>{const [dx,dy,w,h]=CARDS[j];return `<g data-k="cd${i}_${j}">${card(uid,'cdi'+i+'_'+j,w,h,'../assets/'+src+'.webp',10,'xMidYMin slice')}</g>`}).join('')}</g>
    <g data-k="tx${i}" transform="translate(0 ${narrow?530:600})"><circle cx="5" cy="-5" r="5" fill="${c}"/><text x="18" font-size="14" letter-spacing=".04em" style="fill:var(--c-ink2)">${co}</text>
      <text y="38" font-size="22" font-weight="500" letter-spacing="-.01em" style="fill:var(--c-ink)">${wrap(ti,24).map((l,j)=>`<tspan x="0" dy="${j?'1.3em':0}">${l}</tspan>`).join('')}</text></g></g>`}).join('')}`;
  const s=svg(m,VB);mount.append(s);const k=K(s),D=4.8;
  function seek(t){
    ERA.forEach((_,i)=>{const a=.15+i*.85;
      const yr=E.std(seg(t,a,a+.5));T(k('yr'+i),`translate(0 ${f((1-yr)*96)})`);
      A(k('ru'+i),'width',f((COLW-24)*E.std(seg(t,a+.1,a+.7))));
      CARDS.forEach(([dx,dy,w,h,r],j)=>{const b=a+.2+j*.12,p=E.std(seg(t,b,b+.5)),rr=E.back(seg(t,b,b+.6)),n=k('cd'+i+'_'+j);
        T(n,`translate(${f(mix(dx-260+(narrow?0:-i*40),dx,p))} ${f(mix(dy+260,dy,p))}) rotate(${f(mix(r-24,r,rr))})`);O(n,seg(t,b,b+.08))});
      const tx=E.std(seg(t,a+.55,a+1));O(k('tx'+i),tx);T(k('tx'+i),`translate(0 ${f((narrow?530:600)+(1-tx)*14)})`)});
  }
  return {s,D,seek};
});
})();
