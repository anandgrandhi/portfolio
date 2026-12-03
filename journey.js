/* Career journey — "One form, four chapters".
   One system of sixteen blocks and one sphere carries the whole career on a single seekable timeline:
     BYJU'S      four elements organise into a structure, which divides and grows into a stepped architecture.
     Amazon      the structure unfolds into a responsive field; a customer (the sphere) arrives, the field
                 registers it, recognises a pattern, and rises in measurable steps behind it.
     ARCHMATION  the field breaks into an expressive spiral stair; the sphere experiments, then climbs it.
     Applied AI  the stair unwinds into one coordinated ring that keeps every chapter's signature, around an
                 intelligent core that links to each part.
   Rendered on canvas in an isometric projection. seek(t) is a pure function of time.
   Journey.mount(stage) drives it from scroll on the homepage; CX.reg exposes it to the motion lab. */
(()=>{
'use strict';
/* ── math & easing ─────────────────────────────────────────────────────────────────────────────── */
const sat=x=>x<0?0:x>1?1:x,seg=(t,a,b)=>sat((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,PI=Math.PI,D2R=PI/180;
const io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const out=k=>1-Math.pow(1-k,3),out5=k=>1-Math.pow(1-k,5),inQ=k=>k*k;
const back=(k,s=1.5)=>{const c=s+1,m=k-1;return 1+c*m*m*m+s*m*m};
/* spring settle: overshoot, one smaller rebound, rest — the follow-through used for arrivals */
const spr=(k,f=10,d=5.2)=>{if(k<=0)return 0;if(k>=1)return 1;const v=1-Math.exp(-d*k)*Math.cos(f*k);return v+(1-v)*Math.pow(k,6)};
/* impact deformation: 1 at contact, a short stretch rebound, then rest */
const land=(dt,dur=.42)=>dt<0||dt>dur?0:Math.exp(-dt*9)*Math.cos(dt*22)*(1-dt/dur);
const bump=k=>Math.sin(PI*sat(k));
/* ── colour ───────────────────────────────────────────────────────────────────────────────────── */
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const cm=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
const rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const WHITE=[255,255,255],INK=[24,32,58];
const C={g:hex('#34a853'),g1:hex('#81c995'),g0:hex('#ceead6'),gd:hex('#1e8e3e'),
  y:hex('#fbbc04'),y0:hex('#fde293'),y1:hex('#fdd663'),yd:hex('#f9ab00'),
  r:hex('#ea4335'),r0:hex('#f6aea9'),r1:hex('#ee675c'),rd:hex('#d93025'),o:hex('#fa7b17'),
  b:hex('#4285f4'),b0:hex('#aecbfa'),b1:hex('#669df6'),bd:hex('#1a73e8'),n:hex('#eceef1'),o0:hex('#fcad70'),p:hex('#f7a1c4')};
const shadeC=(c,k)=>[c[0]*(1-k),c[1]*(1-k*.92),c[2]*(1-k*.8)];

/* ── timeline ─────────────────────────────────────────────────────────────────────────────────── */
const START=[0,3.6,7.6,11.5],END=[3.6,7.6,11.5,15.8],D=END[3];
const N=16,IJ=b=>[b%4,b/4|0];
const INNER=[5,6,10,9],isInner=b=>INNER.includes(b);
/* BYJU'S: stepped architecture */
const G1=1.06,pos1=b=>{const [i,j]=IJ(b);return [(i-1.5)*G1,(j-1.5)*G1]};
const tier=b=>{const [i,j]=IJ(b),ei=i===0||i===3,ej=j===0||j===3;return ei&&ej?0:ei||ej?1:2};
const H1=[.42,.82,1.55],C1=[C.g0,C.g1,C.g];
const SCAT=[[-2.5,-.5,32],[.5,-2.6,-24],[-.7,2.3,58],[2.4,.9,-38]];
const parentOf=b=>{const [i,j]=IJ(b),pi=Math.min(2,Math.max(1,i)),pj=Math.min(2,Math.max(1,j));return pj*4+pi};
const ang=b=>{const [x,y]=pos1(b);return Math.atan2(y,x)};
const OUT=[...Array(N).keys()].filter(b=>!isInner(b)),EDGES=OUT.filter(b=>tier(b)===1).sort((a,b)=>ang(a)-ang(b)),CORN=OUT.filter(b=>tier(b)===0).sort((a,b)=>ang(a)-ang(b));
/* Amazon: a responsive field rising along one diagonal */
const G2=1.32,pos2=b=>{const [i,j]=IJ(b);return [(i-1.5)*G2,(j-1.5)*G2]};
const sOf=b=>{const [i,j]=IJ(b);return (i-j+3)/6};
const H2=b=>.28+1.95*Math.pow(sOf(b),1.6),C2=b=>{const s=sOf(b);return s<.5?cm(C.n,C.y0,s/.5):cm(C.y0,C.y,(s-.5)/.5)};
const PATH=[12,9,6,3],HOPS=[[5.55,.42],[6.03,.4],[6.49,.38]];
/* ARCHMATION: a spiral stair; step order follows the field's rise, so the tallest becomes the summit */
const ORDER=[...Array(N).keys()].sort((a,b)=>sOf(a)-sOf(b)||IJ(a)[1]-IJ(b)[1]),STEP=[];ORDER.forEach((b,k)=>STEP[b]=k);
const PHI0=191.25,DPHI=22.5,R3=1.95,Z3=.23,TWIST=20;
/* creative production: a warm, varied palette rather than one gradient */
const STEPC=[C.r0,C.r1,C.o0,C.r,C.r0,C.o,C.r1,C.rd,C.o0,C.r,C.r1,C.o,C.r0,C.r,C.o0,C.rd],stepC=k=>STEPC[k];
const nearRot=a=>{a=((a%180)+180)%180;return a>90?a-180:a};
const CLIMB=[[0,4,9.92,.3],[4,8,10.27,.28],[8,12,10.59,.26],[12,15,10.89,.3]];
/* Applied AI: one ring that keeps every chapter's signature */
const R4=2.55,SLOT_H=[.45,.7,.7,.45,.35,.6,.85,1.1,.45,.45,.45,.45,.7,.7,.7,.7],SLOT_Z=[0,0,0,0,0,0,0,0,.1,.22,.34,.46,0,0,0,0];
const SLOT_C=[C.g1,C.g,C.g,C.g1,C.y0,C.y1,C.y,C.yd,C.r0,C.r1,C.r,C.rd,C.b1,C.b,C.b,C.b1],SLOT_TW=[0,0,0,0,0,0,0,0,0,10,20,30,0,0,0,0];
const linkT=m=>13.3+m*.055;
const helixOff=t=>TWIST*io(seg(t,9.3,11.3));

function pose(b,t){
  let x,y,z=0,w,d,h,rot=0,c,a=1,hl=0;
  if(t<END[0]){
    const [px,py]=pos1(b),tr=tier(b);
    if(isInner(b)){
      const q=INNER.indexOf(b),[sx,sy,sr]=SCAT[q],tD=.12+q*.13,kf=seg(t,tD,tD+.55);
      a=t>=tD?1:0;x=sx;y=sy;rot=sr;w=d=h=.62;z=7*(1-inQ(kf));c=C.g;
      const L1=land(t-(tD+.55));h*=1-.2*L1;w*=1+.1*L1;d*=1+.1*L1;
      /* organise: crouch, hop into the grid while turning square to it, land and settle */
      const tA=1.15+q*.07,cr=io(seg(t,tA,tA+.16))*(1-seg(t,tA+.16,tA+.24)),k=seg(t,tA+.16,tA+.74),kp=mix(k,io(k),.55);
      h*=1-.24*cr;w*=1+.1*cr;d*=1+.1*cr;
      if(k>0){x=mix(sx,px,kp);y=mix(sy,py,kp);z=1.3*4*k*(1-k);rot=mix(sr,0,back(k,1.2));const s=mix(.62,1,io(k));w=d=s;h=s*(1+.14*bump(k));w*=1-.05*bump(k);d=w}
      const L2=land(t-(tA+.74));h*=1-.16*L2;w*=1+.07*L2;d*=1+.07*L2;
      /* growth: a breath in, then up with follow-through */
      h*=1-.1*bump(seg(t,2.8,2.95));h=mix(h,h*1.55,spr(seg(t,2.95,3.55)));
    }else{
      const p=pos1(parentOf(b)),rk=tr===1?EDGES.indexOf(b):CORN.indexOf(b),tE=tr===1?2.0+rk*.045:2.4+rk*.06,k=seg(t,tE,tE+.55);
      a=t>=tE?1:0;const kk=spr(k,9,6);x=mix(p[0],px,kk);y=mix(p[1],py,kk);z=.22*bump(k);w=d=mix(.9,1,io(k));h=.9;
      c=cm(C.g,C1[tr],io(seg(t,tE+.1,tE+.7)));
      const tg=tr===0?2.8:2.86;h=mix(.9,H1[tr],spr(seg(t,tg,tg+.6)));
    }
    return {x,y,z,w,d,h,rot,c,a,hl};
  }
  if(t<END[1]){
    const [px,py]=pos1(b),[qx,qy]=pos2(b),tr=tier(b);
    const cr=io(seg(t,3.6,3.82));
    const rk=(Math.atan2(py,px)/PI+1)*8+(isInner(b)?6:0),tU=3.82+rk*.022,k=seg(t,tU,tU+.7);
    x=mix(px,qx,out5(k));y=mix(py,qy,out5(k));z=.2*bump(k);w=d=mix(1,.92,io(k));
    h=mix(H1[tr]*(1-.12*cr),.26,out(k));c=cm(C1[tr],C.n,io(k));
    /* the customer lands: an impact, then a ripple that the whole field registers */
    const dt=t-4.95,p12=pos2(12);
    if(dt>0){const dist=Math.hypot(qx-p12[0],qy-p12[1]);h+=.3*Math.exp(-Math.pow(dist-4.4*dt,2)/.22)*Math.exp(-dt*1.4);if(b===12)z-=.12*land(dt,.5)}
    /* pattern recognised: a light passes along the diagonal the field will rise on */
    const s=sOf(b);if(t>5.0&&t<5.7)hl=.55*Math.exp(-Math.pow(s-(t-5.02)/.5,2)/.012);
    /* measurable improvement: each tile rises as the customer passes it */
    const tR=5.42+s*1.18,k2=seg(t,tR,tR+.65);h=mix(h,H2(b),spr(k2,9,5.5));c=cm(c,C2(b),io(seg(t,tR-.12,tR+.3)));
    return {x,y,z,w,d,h,rot,c,a,hl};
  }
  if(t<END[2]){
    const [qx,qy]=pos2(b),k0=STEP[b],cr=io(seg(t,3.6+4,7.82));
    const tF=7.95+k0*.065,k=seg(t,tF,tF+.8),th=(PHI0+k0*DPHI+helixOff(t))*D2R,hx=Math.cos(th)*R3,hy=Math.sin(th)*R3,hz=k0*Z3;
    x=mix(qx,hx,io(k));y=mix(qy,hy,io(k));z=mix(0,hz,io(k))+.75*bump(k);
    const rT=nearRot(PHI0+k0*DPHI),r0=rT+helixOff(t);rot=mix(0,r0,back(k,1.3));
    w=mix(.92,1.12+.12*Math.sin(k0*1.3),io(k));d=mix(.92,.5,io(k));h=mix(H2(b)*(1-.12*cr),.2,out(k));
    c=cm(C2(b),stepC(k0),io(seg(k,.15,1)));
    z-=.09*land(t-(tF+.8),.5);
    CLIMB.forEach(([,to,t0,du])=>{if(to===k0)z-=.12*land(t-(t0+du),.5)});
    return {x,y,z,w,d,h,rot,c,a,hl};
  }
  {
    const k0=STEP[b],cr=io(seg(t,11.5,11.72)),tW=11.78+(15-k0)*.04,k=seg(t,tW,tW+.9);
    const th0=PHI0+k0*DPHI+TWIST,th1=PHI0+k0*DPHI,thA=mix(th0,th1,back(k,1.1))*D2R;
    const r=mix(R3*(1-.06*cr),R4,out5(k));x=Math.cos(thA)*r;y=Math.sin(thA)*r;
    z=mix(k0*Z3*(1-.05*cr),SLOT_Z[k0],io(k));
    rot=nearRot(PHI0+k0*DPHI)+TWIST+(mix(th0,th1,back(k,1.1))-th0)+SLOT_TW[k0]*io(seg(t,tW+.5,tW+1.1));
    w=mix(1.12+.12*Math.sin(k0*1.3),.78,io(k));d=mix(.5,.62,io(k));h=mix(.2,SLOT_H[k0],spr(seg(t,tW+.45,tW+1.1),9,5.5));
    {const kc=io(seg(t,tW+.35,tW+1.0));c=cm(cm(stepC(k0),SLOT_C[k0],kc),WHITE,.4*bump(kc))}
    /* the core reaches each part: a lift with follow-through, and a brief light on its face */
    const tl=linkT(k0)+.3,dl=t-tl;if(dl>0)z+=.17*Math.exp(-dl*5)*Math.sin(dl*10);hl=.38*bump(seg(t,tl,tl+.5));
    return {x,y,z,w,d,h,rot,c,a,hl};
  }
}
/* top of a block at time t (for the sphere riding on it) */
const top=(b,t)=>{const p=pose(b,t);return p.z+p.h};
const at=(b,t)=>{const p=pose(b,t);return [p.x,p.y]};
function sphere(t){
  let x=0,y=0,z=0,r=.36,c=C.y,a=0,sx=1,sy=1,glow=0,sup=0,glass=0;
  const SR=.36;
  if(t<4.5)return {a:0};
  if(t<END[1]){
    a=1;
    if(t<4.95){const k=seg(t,4.5,4.95);[x,y]=at(12,t);sup=top(12,t);z=mix(7,sup+SR,inQ(k))}
    else{
      let cur=12;let done=false;
      for(const [i,[t0,du]] of HOPS.entries()){
        const from=PATH[i],to=PATH[i+1];
        if(t<t0-.09){cur=from;break}
        if(t<t0){cur=from;const cr=io(seg(t,t0-.09,t0));sy*=1-.18*cr;sx*=1+.1*cr;break}
        if(t<t0+du){const k=seg(t,t0,t0+du),kp=mix(k,io(k),.4),[fx,fy]=at(from,t0),[tx,ty]=at(to,t0+du);
          x=mix(fx,tx,kp);y=mix(fy,ty,kp);const z0=top(from,t0)+SR,z1=top(to,t0+du)+SR;z=mix(z0,z1,k)+.85*4*k*(1-k);
          sy*=1+.12*bump(k);sx*=1-.06*bump(k);sup=mix(top(from,t),top(to,t),k);done=true;break}
        cur=to}
      if(!done){[x,y]=at(cur,t);sup=top(cur,t);z=sup+SR;
        let L=land(t-4.95,.5);HOPS.forEach(([t0,du],i)=>{L+=land(t-(t0+du),.45)*(i===2?1.2:.8)});sy*=1-.2*L;sx*=1+.12*L;z-=SR*.2*L}
      glow=.9*out(seg(t,6.9,7.45))}
    return {x,y,z,r,c,a,sx,sy,glow,sup,glass};
  }
  if(t<END[2]){
    a=1;const SRr=SR;
    /* experiment: crouch, launch, hover while the system reconfigures beneath */
    const [bx,by]=at(3,t),z0=top(3,t)+SRr,cr=io(seg(t,7.6,7.84))*(1-seg(t,7.84,7.9));
    c=cm(C.y,C.o,io(seg(t,8.0,9.0)));glow=.9*(1-seg(t,7.6,7.9));
    if(t<7.86){x=bx;y=by;z=z0;sy*=1-.24*cr;sx*=1+.13*cr;sup=top(3,t)}
    else if(t<9.35){const k=seg(t,7.86,8.6);x=mix(bx,0,io(k));y=mix(by,0,io(k));z=mix(z0,3.5,out(k))+.07*Math.sin((t-8.6)*5)*seg(t,8.6,8.9);
      sy*=1+.16*bump(seg(t,7.86,8.25));sx*=1-.08*bump(seg(t,7.86,8.25));sup=0}
    else{
      const [s0x,s0y]=at(ORDER[0],t);
      if(t<9.8){const k=seg(t,9.35,9.8);const zt=top(ORDER[0],9.8)+SRr,zh=3.5+.07*Math.sin((9.35-8.6)*5);x=mix(0,s0x,io(k));y=mix(0,s0y,io(k));z=mix(zh,zt,inQ(k))+.4*bump(k)*.5;sup=top(ORDER[0],t)}
      else{
        let cur=0,done=false;
        for(const [from,to,t0,du] of CLIMB){
          if(t<t0-.06){cur=from;break}
          if(t<t0){cur=from;const crr=io(seg(t,t0-.06,t0));sy*=1-.16*crr;sx*=1+.09*crr;break}
          if(t<t0+du){const k=seg(t,t0,t0+du),kp=mix(k,io(k),.4),[fx,fy]=at(ORDER[from],t),[tx,ty]=at(ORDER[to],t);
            x=mix(fx,tx,kp);y=mix(fy,ty,kp);z=mix(top(ORDER[from],t),top(ORDER[to],t),k)+SRr+.55*4*k*(1-k);sy*=1+.12*bump(k);sx*=1-.06*bump(k);
            sup=mix(top(ORDER[from],t),top(ORDER[to],t),k);done=true;break}
          cur=to}
        if(!done){[x,y]=at(ORDER[cur],t);sup=top(ORDER[cur],t);z=sup+SRr;
          let L=land(t-9.8,.45);CLIMB.forEach(([,,t0,du],i)=>{L+=land(t-(t0+du),.45)*(i===3?1.3:.75)});sy*=1-.2*L;sx*=1+.12*L;z-=SRr*.2*L}
      }
    }
    return {x,y,z,r,c,a,sx,sy,glow,sup,glass};
  }
  /* Applied AI: the sphere becomes the core */
  a=1;const s15=ORDER[15],[ax,ay]=at(s15,t),az=top(s15,t)+SR,cr=io(seg(t,11.5,11.72))*(1-seg(t,11.72,11.9));
  const k=seg(t,11.9,12.75),zc=3.55;
  x=mix(ax,0,io(k));y=mix(ay,0,io(k));z=mix(az,zc,io(k))+.5*bump(k);sy*=1-.18*cr;sx*=1+.1*cr;
  r=mix(SR,.3,io(seg(t,12.72,12.9)));r=mix(r,.62,spr(seg(t,12.9,13.5),8,5.5));
  {const kc=io(seg(t,12.2,13.0));c=cm(cm(C.o,C.b,kc),WHITE,.35*bump(kc))}glass=io(seg(t,12.8,13.4));glow=1.2*io(seg(t,13.0,13.6))+.5*bump(seg(t,14.2,14.9));sup=0;
  return {x,y,z,r,c,a,sx,sy,glow,sup,glass};
}
/* ── camera: one frame per chapter, eased between ─────────────────────────────────────────────── */
const FR=[[0,-.3,4.2,3.0],[0,-.55,4.9,3.4],[0,-1.7,4.1,3.75],[0,-1.2,4.4,3.8]];
const FRN=[[0,-.3,4.25,3.3],[0,-.55,5.05,3.8],[0,-1.85,3.3,4.4],[0,-1.2,3.8,4.1]];
function frame(t,narrow){const F=narrow?FRN:FR;let f=F[0];
  for(let c=1;c<4;c++){const k=io(seg(t,START[c]+.05,START[c]+1.3));if(k>0)f=f.map((v,i)=>mix(v,F[c][i],k))}return f}

/* ── renderer ─────────────────────────────────────────────────────────────────────────────────── */
const ISO=.866;
function scene(canvas,{narrow=false}={}){
  const ctx=canvas.getContext('2d');let W=1,H=1,dpr=1,dark=false;
  function size(){const r=canvas.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.max(1,r.width),h=Math.max(1,r.height);if(w===W&&h===H&&d===dpr)return;dpr=d;W=w;H=h;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)}
  let u=1,ox=0,oy=0;
  const P=(x,y,z)=>[ox+(x-y)*ISO*u,oy+((x+y)*.5-z)*u];
  function corners(p){const cs=Math.cos(p.rot*D2R),sn=Math.sin(p.rot*D2R),hw=p.w/2,hd=p.d/2;
    return [[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]].map(([a,b])=>[p.x+a*cs-b*sn,p.y+a*sn+b*cs])}
  function poly(pts){ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath()}
  function shadow(x,y,z,rx,alpha,zg=0){
    const [sx,sy]=P(x,y,zg),lift=Math.max(0,z-zg),R=rx*u*(1+lift*.22),A=alpha/(1+lift*.9);if(A<.004)return;
    ctx.save();ctx.translate(sx,sy);ctx.scale(1,.5);const g=ctx.createRadialGradient(0,0,0,0,0,R);
    g.addColorStop(0,`rgba(${dark?'0,0,0':'26,34,64'},${A})`);g.addColorStop(.55,`rgba(${dark?'0,0,0':'26,34,64'},${A*.45})`);g.addColorStop(1,'rgba(26,34,64,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R,0,PI*2);ctx.fill();ctx.restore()}
  function block(p){
    if(p.a<=0||p.w<=.001||p.h<=.001)return;
    const cs=corners(p),z0=p.z,z1=p.z+p.h,bot=cs.map(([x,y])=>P(x,y,z0)),tp=cs.map(([x,y])=>P(x,y,z1));
    const topC=cm(cm(p.c,WHITE,.3),WHITE,p.hl),edge=[];
    for(let e=0;e<4;e++){const a=cs[e],b=cs[(e+1)%4],nx=b[1]-a[1],ny=-(b[0]-a[0]),L=Math.hypot(nx,ny)||1,vx=nx/L,vy=ny/L;
      /* outward normal; visible when it faces the viewer (+x+y) */
      const cx=(a[0]+b[0])/2-p.x,cy=(a[1]+b[1])/2-p.y,sgn=(vx*cx+vy*cy)>0?1:-1,fx=vx*sgn,fy=vy*sgn;
      if(fx+fy<=.001)continue;
      const shade=sat((fx-fy+1)/2),fc=shadeC(cm(p.c,WHITE,p.hl*.4),.05+shade*.17);
      const q=[bot[e],bot[(e+1)%4],tp[(e+1)%4],tp[e]],gy0=Math.min(q[2][1],q[3][1]),gy1=Math.max(q[0][1],q[1][1]);
      const g=ctx.createLinearGradient(0,gy0,0,gy1);g.addColorStop(0,rgb(cm(fc,WHITE,.08)));g.addColorStop(1,rgb(shadeC(fc,.07)));
      ctx.fillStyle=g;poly(q);ctx.fill();edge.push([tp[e],tp[(e+1)%4]])}
    const g=ctx.createLinearGradient(tp[0][0],Math.min(...tp.map(q=>q[1])),tp[0][0],Math.max(...tp.map(q=>q[1])));
    g.addColorStop(0,rgb(cm(topC,WHITE,.12)));g.addColorStop(1,rgb(topC));ctx.fillStyle=g;poly(tp);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1;ctx.beginPath();edge.forEach(([a,b])=>{ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])});ctx.stroke();
  }
  function orb(s){
    const [cx,cy]=P(s.x,s.y,s.z),R=s.r*u;
    if(s.glow>0){const g=ctx.createRadialGradient(cx,cy,R*.8,cx,cy,R*2.6);g.addColorStop(0,rgb(s.c,.2*s.glow));g.addColorStop(1,rgb(s.c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R*2.6,0,PI*2);ctx.fill()}
    ctx.save();ctx.translate(cx,cy+R*(1-s.sy));ctx.scale(s.sx,s.sy);
    const g=ctx.createRadialGradient(-R*.36,-R*.42,R*.04,0,0,R*1.08);
    g.addColorStop(0,rgb(cm(s.c,WHITE,.78)));g.addColorStop(.32,rgb(cm(s.c,WHITE,.22)));g.addColorStop(.78,rgb(s.c));g.addColorStop(1,rgb(shadeC(s.c,.32)));
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R,0,PI*2);ctx.fill();
    if(s.glass>0){/* the core: an inner light and a rim, so it reads as a lens on the whole system */
      const gi=ctx.createRadialGradient(R*.1,R*.25,0,R*.1,R*.25,R*.8);gi.addColorStop(0,`rgba(255,255,255,${.45*s.glass})`);gi.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle=gi;ctx.beginPath();ctx.arc(0,0,R,0,PI*2);ctx.fill();
      ctx.strokeStyle=`rgba(255,255,255,${.6*s.glass})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,R*.86,PI*.95,PI*1.6);ctx.stroke();
      ctx.strokeStyle=rgb(cm(s.c,WHITE,.6),.5*s.glass);ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,R*.05,R*.98,R*.3,0,0,PI*2);ctx.stroke()}
    ctx.restore()}
  function seek(t){
    dark=document.documentElement.dataset.theme==='dark'||!!canvas.closest('.dark');
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    const [fx,fy,hw,hh]=frame(t,narrow);u=Math.min(W/(2*hw),H/(2*hh));ox=W/2-fx*ISO*u;oy=H/2-fy*u;
    const blocks=[...Array(N).keys()].map(b=>pose(b,t)),s=sphere(t);
    /* ground: one soft pool under the whole system, then each part's contact shadow */
    const vis=blocks.filter(p=>p.a>0);
    const pool=sat((t-.55)/.6);if(vis.length&&pool>0){const [gx,gy]=P(0,0,0);ctx.save();ctx.translate(gx,gy);ctx.scale(1,.5);const R=3.6*u,g=ctx.createRadialGradient(0,0,0,0,0,R);
      g.addColorStop(0,dark?`rgba(255,255,255,${.035*pool})`:`rgba(26,34,64,${.045*pool})`);g.addColorStop(1,'rgba(26,34,64,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R,0,PI*2);ctx.fill();ctx.restore()}
    vis.forEach(p=>{const rx=(p.w+p.d)*.42;shadow(p.x,p.y,p.z,rx*1.25,dark?.28:.12);shadow(p.x+.05,p.y+.05,p.z,rx*.8,dark?.3:.13)});
    /* Applied AI: the ground orbit and the core's pulse */
    if(t>14.1){const k=io(seg(t,14.1,14.9));ringIso(1.35,0,.32*k,k);const pk=seg(t,14.25,15.2);if(pk>0&&pk<1)ringIso(mix(.9,3.5,out(pk)),0,.4*(1-pk),1,2)}
    if(s.a>0&&s.sup<s.z-s.r-.05&&s.sup===0)shadow(s.x,s.y,s.z-s.r,s.r*1.3,dark?.4:.2,0);
    const order=vis.map(p=>[p,p.x+p.y+p.z*.001]).sort((a,b)=>a[1]-b[1]);
    /* Paint links behind solids: block faces occlude the lines naturally. */
    /* links: drawn from the core to each part as it is reached */
    if(t>13.2&&s.a>0){const [cx,cy]=P(s.x,s.y,s.z);
      for(let b=0;b<N;b++){const k0=STEP[b],p=blocks[b],k=io(seg(t,linkT(k0),linkT(k0)+.32));if(k<=0)continue;
        const [tx,ty]=P(p.x,p.y,p.z+p.h),ex=mix(cx,tx,k),ey=mix(cy,ty,k);
        ctx.strokeStyle=rgb(SLOT_C[k0],.5);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(ex,ey);ctx.stroke();
        ctx.fillStyle=rgb(cm(SLOT_C[k0],WHITE,.2));ctx.beginPath();ctx.arc(ex,ey,k<1?3.2:2.4,0,PI*2);ctx.fill()}}
    order.forEach(([p])=>block(p));
    if(s.a>0){if(s.sup>0)shadow(s.x,s.y,s.z-s.r,s.r*1.05,dark?.5:.28,s.sup);orb(s)}
  }
  function ringIso(r,z,alpha,prog=1,lw=1.2){if(alpha<=0||prog<=0)return;const [cx,cy]=P(0,0,z);ctx.save();ctx.translate(cx,cy);ctx.scale(1,.5/ISO);ctx.beginPath();ctx.arc(0,0,r*u*ISO*Math.SQRT2,-PI/2,-PI/2+PI*2*prog);ctx.restore();ctx.strokeStyle=rgb(C.b,alpha);ctx.lineWidth=lw;ctx.stroke()}
  size();
  return {size,seek};
}

/* ── homepage controller: scroll chooses the chapter, each chapter performs in time ───────────── */
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),NARROW=matchMedia('(max-width:768px)');
let J=null;
function mount(root){
  const art=root.querySelector('.journey-art'),canvas=document.createElement('canvas');art.append(canvas);
  const steps=[...root.querySelectorAll('.jstep')],years=[...root.querySelectorAll('.journey-years li')];
  let sc=scene(canvas,{narrow:NARROW.matches}),cur=0,target=0,raf=0,last=0,active=-1,tops=[],stageTop=0,stageH=1,vis=false,first=true;
  let mobileArts=[],mobileRaf=0,mobilePlaying=-1,mobileStarted=null,mobileDone=new Set(),mobileObserver=null;
  function stopMobile(){cancelAnimationFrame(mobileRaf);mobileRaf=0;mobilePlaying=-1;mobileStarted=null}
  function clearMobile(){stopMobile();mobileObserver?.disconnect();mobileObserver=null;mobileArts.forEach(a=>a.host.remove());mobileArts=[];mobileDone.clear()}
  function mobileDraw(a,t){a.renderer.seek(t)}
  function setupMobile(){
    if(!NARROW.matches||mobileArts.length)return;
    mobileArts=steps.map((step,i)=>{const host=document.createElement('div'),c=document.createElement('canvas');host.className='journey-mobile-art';host.setAttribute('aria-hidden','true');host.append(c);step.prepend(host);const renderer=scene(c,{narrow:true});renderer.seek(END[i]);return {host,renderer,i}});
    if('IntersectionObserver' in window)mobileObserver=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting||reduced.matches)continue;const a=mobileArts.find(a=>a.host===e.target);if(a&&!mobileDone.has(a.i)){if(mobilePlaying>=0){const previous=mobileArts[mobilePlaying];if(previous)mobileDraw(previous,END[previous.i]);stopMobile()}mobilePlaying=a.i;mobileDone.add(a.i);mobileStarted=null;const tickMobile=t=>{if(mobilePlaying!==a.i)return;if(mobileStarted===null)mobileStarted=t;const k=sat((t-mobileStarted)/Math.min(2600,(END[a.i]-START[a.i])*1000));mobileDraw(a,mix(START[a.i],END[a.i],k));if(k<1)mobileRaf=requestAnimationFrame(tickMobile);else stopMobile()};mobileRaf=requestAnimationFrame(tickMobile)}}},{threshold:.6});
    mobileArts.forEach(a=>mobileObserver?.observe(a.host));
  }
  setupMobile();
  const draw=()=>{if(NARROW.matches)return;sc.seek(cur);years.forEach((li,i)=>li.style.setProperty('--p',sat((cur-START[i])/(END[i]-START[i]-.4)).toFixed(3)))};
  function tick(n){const dt=last?Math.min(.05,(n-last)/1000):0;last=n;
    const dir=Math.sign(target-cur);cur+=dir*dt*(dir>0?(active>0&&cur<START[active]?2.4:1):2.2);if((target-cur)*dir<=0)cur=target;draw();
    if(cur!==target)raf=requestAnimationFrame(tick);else{raf=0;last=0}}
  const run=()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}};
  const api={
    measure(){const y=scrollY;tops=steps.map(s=>{const r=s.getBoundingClientRect();return [r.top+y,r.height]});const r=root.getBoundingClientRect();stageTop=r.top+y;stageH=r.height;
      if(NARROW.matches){setupMobile();mobileArts.forEach(a=>{a.renderer.size();if(a.i!==mobilePlaying)mobileDraw(a,END[a.i])})}else{sc.size();draw()}},
    narrow(){cancelAnimationFrame(raf);raf=0;last=0;cur=target=0;active=-1;first=true;if(NARROW.matches)setupMobile();else{clearMobile();sc=scene(canvas,{narrow:false});draw()}},
    update(h,y,speed,snap){
      /* a chapter is current once its text reaches the reading line */
      const line=h*(NARROW.matches?.78:.6);let k=-1;tops.forEach(([tp,ht],i)=>{if(tp-y+Math.min(ht*.35,h*.22)<line)k=i});
      const stTop=stageTop-y;vis=stTop<h&&stTop+stageH>0;
      if(k===-1&&stTop<h*.32)k=0; /* the stage is fully in view before the first text reaches the line */
      if(k!==active){active=k;steps.forEach((s,i)=>s.classList.toggle('on',i===k))}
      if(NARROW.matches){if(snap||reduced.matches){stopMobile();mobileArts.forEach(a=>mobileDraw(a,END[a.i]))}return}
      const want=k<0?0:END[k];
      const initial=first;first=false;
      if(snap||reduced.matches||(initial&&k>=0&&scrollY>0)){cur=target=k<0?END[0]:want;cancelAnimationFrame(raf);raf=0;last=0;draw();return}
      if(!vis){if(cur!==want||target!==want){cur=target=want;cancelAnimationFrame(raf);raf=0;last=0;draw()}return}
      if(want===target)return;
      /* fast scrolling, or jumping several chapters, arrives at the previous chapter's end and performs only the last */
      /* (speed is a noisy signal on wheels and trackpads: only a sustained fling forward skips the performance) */
      if(!vis||(want>target&&speed>4200)){cur=target=want;cancelAnimationFrame(raf);raf=0;draw();return}
      if(want>target&&k>1&&cur<END[k-2])cur=END[k-2];
      if(want<target&&cur>want+(END[k+1]-START[k+1])*1.2)cur=want+.0001;
      api.speed=speed;target=want;run()},
    destroy(){cancelAnimationFrame(raf);raf=0;last=0;clearMobile();canvas.remove();NARROW.removeEventListener?.('change',onNarrow)},
    get state(){return {cur,target,active}}};
  const onNarrow=()=>{api.narrow();api.measure()};NARROW.addEventListener?.('change',onNarrow);
  draw();J=api;return api;
}
window.Journey={mount,scene,D,START,END,get api(){return J}};
/* motion-lab registration */
if(window.CX)CX.reg('J1-career',{title:'Career journey — One form, four chapters',idea:'Sixteen blocks and one sphere carry the whole career: an architecture (BYJU’S), a responsive field that rises behind its customer (Amazon), an expressive spiral the sphere climbs (ARCHMATION), and one coordinated ring around an intelligent core (applied AI).'},(m,{narrow})=>{
  const c=document.createElement('canvas');c.className='jx-canvas'+(narrow?' narrow':'');m.append(c);const s=scene(c,{narrow});
  new ResizeObserver(()=>{s.size()}).observe(c);return {s:c,D,seek:t=>{s.size();s.seek(t)}}});
})();
