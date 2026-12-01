/* Motion core (shared by the homepage and the concept studio) — a seekable timeline per concept, shared easing and drawing helpers.
   A concept is fn(mount,{narrow,uid}) → {s, D, seek(t)}; seek is a pure function of time. */
(()=>{
'use strict';
const NS='http://www.w3.org/2000/svg';
const clamp=x=>x<0?0:x>1?1:x, mix=(a,b,t)=>a+(b-a)*t, seg=(t,a,b)=>clamp((t-a)/(b-a));
function bez(x1,y1,x2,y2){const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
  const X=t=>((ax*t+bx)*t+cx)*t,Y=t=>((ay*t+by)*t+cy)*t,dX=t=>(3*ax*t+2*bx)*t+cx;
  return x=>{if(x<=0)return 0;if(x>=1)return 1;let t=x;for(let i=0;i<8;i++){const d=dX(t);if(Math.abs(d)<1e-6)break;t-=(X(t)-x)/d}return Y(clamp(t))}}
/* Material-style curves, plus a gentle overshoot for arrivals. */
const E={std:bez(.2,0,0,1),emph:bez(.05,.7,.1,1),accel:bez(.3,0,.8,.15),io:bez(.65,0,.35,1),out:bez(.22,1,.36,1),back:bez(.34,1.45,.64,1),soft:bez(.4,0,.2,1)};
const ring=(t,freq,decay)=>t<=0?0:Math.exp(-decay*t)*Math.sin(t*freq*Math.PI*2);
const f=v=>(+v).toFixed(2);
function svg(markup,vb,cls=''){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',vb);s.setAttribute('class','cx '+cls);s.setAttribute('aria-hidden','true');s.innerHTML=markup;return s}
const T=(n,v)=>{if(n&&n._t!==v){n._t=v;n.setAttribute('transform',v)}};
const O=(n,v)=>{v=clamp(v).toFixed(3);if(n&&n._o!==v){n._o=v;n.style.opacity=v}};
const A=(n,k,v)=>{v=typeof v==='number'?f(v):v;if(n&&n['_'+k]!==v){n['_'+k]=v;n.setAttribute(k,v)}};
const S=(n,k,v)=>{if(n&&n['_s'+k]!==v){n['_s'+k]=v;n.style.setProperty(k,v)}};
const X=(n,v)=>{if(n&&n._x!==v){n._x=v;n.textContent=v}};
const K=root=>{const c={};return n=>c[n]||(c[n]=root.querySelector('[data-k="'+n+'"]'))};
/* Colour */
const G={b:'#4285f4',r:'#ea4335',y:'#fbbc04',g:'#34a853',ink:'#202124'};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const cmix=(a,b,t)=>{const A1=hex(a),B1=hex(b);return '#'+A1.map((v,i)=>Math.round(mix(v,B1[i],clamp(t))).toString(16).padStart(2,'0')).join('')};
/* Paper grain for editorial fields. */
const grain=id=>`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".09"/></feComponentTransfer></filter>`;
const shadow=(id,dy=18,sd=22,op=.18)=>`<filter id="${id}" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="${dy}" stdDeviation="${sd}" flood-color="#1a2a4a" flood-opacity="${op}"/></filter>`;
/* Count-up text in the reader's locale */
const count=(a,b,k)=>Math.round(mix(a,b,clamp(k)));

/* Morphable outlines: every shape is resampled to N points, starting at 12 o'clock, clockwise. */
const N=120;
function resample(poly,n=N){
  const L=[0];for(let i=1;i<=poly.length;i++){const a=poly[i-1],b=poly[i%poly.length];L.push(L[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  const tot=L[L.length-1];let start=0,best=1e9;poly.forEach((p,i)=>{const d=Math.atan2(p[0],-p[1]);const s=Math.abs(d)+(p[1]>0?9:0);if(s<best){best=s;start=i}});
  const out=[];let j=0;const off=L[start];
  for(let k=0;k<n;k++){let d=(off+k/n*tot)%tot;j=0;while(L[j+1]<d)j++;const a=poly[j],b=poly[(j+1)%poly.length],u=(d-L[j])/((L[j+1]-L[j])||1);out.push([mix(a[0],b[0],u),mix(a[1],b[1],u)])}
  return out}
function rrect(w,h,r){r=Math.min(r,w/2,h/2);const p=[],q=16,c=[[w/2-r,-h/2+r,-90],[w/2-r,h/2-r,0],[-w/2+r,h/2-r,90],[-w/2+r,-h/2+r,180]];
  p.push([0,-h/2]);c.forEach(([x,y,a0])=>{for(let i=0;i<=q;i++){const a=(a0+i*90/q)*Math.PI/180;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}});return resample(p)}
const SH={
  circle:(r)=>resample(Array.from({length:240},(_,i)=>{const a=i/240*Math.PI*2-Math.PI/2;return [Math.cos(a)*r,Math.sin(a)*r]})),
  rect:(w,h,r=0)=>rrect(w,h,r),
  pill:(w,h)=>rrect(w,h,h/2),
  tri:(s,r=10)=>{const v=[0,1,2].map(i=>{const a=-Math.PI/2+i*2*Math.PI/3;return [Math.cos(a)*s,Math.sin(a)*s+s*.18]});
    const p=[];v.forEach((c,i)=>{const n=v[(i+1)%3];for(let k=0;k<60;k++)p.push([mix(c[0],n[0],k/60),mix(c[1],n[1],k/60)])});return resample(p)},
  star:(R,r,k=4)=>resample(Array.from({length:k*2*30},(_,i)=>{const a=i/(k*60)*Math.PI*2-Math.PI/2,u=(i%30)/30,ph=Math.floor(i/30)%2,rr=ph?mix(r,R,u):mix(R,r,u);return [Math.cos(a)*rr,Math.sin(a)*rr]}))
};
const lerpPts=(a,b,t)=>a.map((p,i)=>[mix(p[0],b[i][0],t),mix(p[1],b[i][1],t)]);
const dPts=(p,x=0,y=0,s=1,rot=0)=>{const c=Math.cos(rot*Math.PI/180),sn=Math.sin(rot*Math.PI/180);return 'M'+p.map(([a,b])=>f(x+(a*c-b*sn)*s)+' '+f(y+(a*sn+b*c)*s)).join('L')+'Z'};

/* Registry and the player. */
const R={};let uid=0;
function reg(id,meta,fn){R[id]={id,...meta,fn}}
function create(id,mount,opts={}){
  const sc=R[id].fn(mount,{...opts,uid:'c'+(++uid)});
  let raf=0,cur=0,state='idle';
  const api={el:sc.s,duration:sc.D,rate:1,onframe:null,get state(){return state},get time(){return cur},
    seek(t){cur=Math.max(0,Math.min(sc.D,t));sc.seek(cur);api.onframe?.(cur)},
    play(){cancelAnimationFrame(raf);if(cur>=sc.D)cur=0;state='playing';let last=0;
      const step=n=>{const dt=last?Math.min(.05,(n-last)/1000):0;last=n;cur=Math.min(sc.D,cur+dt*api.rate);sc.seek(cur);api.onframe?.(cur);
        if(cur<sc.D)raf=requestAnimationFrame(step);else{raf=0;state='settled'}};raf=requestAnimationFrame(step)},
    pause(){cancelAnimationFrame(raf);raf=0;if(state==='playing')state='paused'},
    settle(){cancelAnimationFrame(raf);raf=0;state='settled';api.seek(sc.D)},
    reset(){cancelAnimationFrame(raf);raf=0;state='idle';api.seek(0)}};
  sc.seek(0);return api}
window.CX={reg,create,R,H:{NS,clamp,mix,seg,bez,E,ring,f,svg,T,O,A,S,X,K,G,cmix,grain,shadow,count,SH,lerpPts,dPts,resample}};
})();
