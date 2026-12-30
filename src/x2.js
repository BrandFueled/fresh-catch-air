/* ----- the crossing runway at Wilmington. the real field has 6/24 and 17/35, so this is 35, aimed 70 degrees left of 06.
   the wind comes straight down it, so there is always a way around the crosswind ----- */
const XR={ilm:{x0:420,z0:-233,x1:-70,z1:-411,w:40,nm:'35',far:'17',main:'06'}};
for(const k in XR){const r=XR[k];r.len=Math.hypot(r.x1-r.x0,r.z1-r.z0);r.ux=(r.x1-r.x0)/r.len;r.uz=(r.z1-r.z0)/r.len;r.ps=Math.atan2(r.ux,-r.uz)}
/* s is how far down the runway from its start, l is how far right of the middle */
const xrAt=(A,r,x,z)=>{const dx=x-r.x0,dz=z-A.z-r.z0;return{s:dx*r.ux+dz*r.uz,l:-dx*r.uz+dz*r.ux}};
const xrP=(A,r,s,l=0)=>[r.x0+r.ux*s-r.uz*l,A.z+r.z0+r.uz*s+r.ux*l];
const onX2=(x,z,pad=2)=>W.ap.find(A=>{const r=XR[A.id];if(!r||A.lake)return false;const q=xrAt(A,r,x,z);return q.s>-24&&q.s<r.len+24&&Math.abs(q.l)<r.w/2+pad});
/* the one at the far end of this trip, if you could use it */
const x2=()=>F&&!W.float&&!F.job.quick&&XR[W.to]?XR[W.to]:null;
/* where you stand against 35: d is the distance to run to the touchdown point, l is right of the line */
const x2Run=r=>{const q=xrAt(W.ap[1],r,F.x,F.z);return{d:90-q.s,l:q.l,yaw:Math.atan2(Math.sin(F.ps-r.ps),Math.cos(F.ps-r.ps))}};
/* the arrow takes you out to a fix first, then down the middle */
const x2Aim=()=>{const r=x2(),q=x2Run(r),far=Math.abs(q.l)>Math.max(260,q.d*.45)||q.d<-80,st=far?1300:Math.max(0,q.d-350),p=xrP(W.ap[1],r,90-st);return{x:p[0],z:p[1],st:{go:far&&q.d<1100?'Line up for '+r.nm:'Runway '+r.nm}}};
/* which one did you actually touch down on */
function x2Pick(){const r=x2();if(!r)return;const q=x2Run(r),on=onX2(F.x,F.z),m=Math.abs(F.x)<RW.w/2+2,a=Math.abs(q.yaw),b=Math.abs(Math.atan2(Math.sin(F.ps),Math.cos(F.ps)));
 if(on&&(!m||Math.min(a,3.1416-a)<Math.min(b,3.1416-b)))F.r35=1;else if(m)F.r35=0}
function x2Tap(){if(!x2())return;F.r35=F.r35?0:1;const r=x2();radio(F.r35?`Cleared for runway ${r.nm}. It points right into the wind. Follow the arrow round and line up.`:`Back to ${r.main} it is. Hold your crosswind correction.`,'Wilmington tower');tap()}
function x2Button(){const e=$('#rwy'),r=x2(),on=!!r&&mode==='fly'&&!F.done&&!F.down&&F.air&&F.z-W.ap[1].z<(F.apD||2400)+900&&F.z-W.ap[1].z>-2600&&!(F.y-RW.y<25&&onRunway(F.x,F.z));e.hidden=!on;if(on){const h=F.r35?`<b>Rwy ${r.nm}</b><i>into the wind</i>`:`<b>Rwy ${r.main}</b><i>tap for ${r.nm}</i>`;if(e._h!==h){e._h=h;e.innerHTML=h}e.classList.toggle('on',!!F.r35)}}
/* the second strip itself */
function buildCross(M,A){const r=XR[A.id];if(!r)return;const y=RW.y,ry=Math.atan2(r.ux,r.uz),white=[.96,.96,.92],bx=(s,l,w,len,c,top,h=.05,m=0)=>{const p=xrP(A,r,s,l);M.box(p[0],y+top-h,p[1],w,h,len,c,m,ry)};
 bx(r.len/2,0,r.w+9,r.len+26,[.46,.47,.48],.04,1.05,4);bx(r.len/2,0,r.w,r.len,[.25,.26,.28],.105,1.1,4);
 for(let k=0;k<r.len/38-1;k++)bx(46+k*36,0,1,18,white,.13);
 for(const s of[-1,1]){bx(r.len/2,s*(r.w/2-1),.9,r.len,white,.13);for(let k=0;k<5;k++)for(const e of[13,r.len-13])bx(e,s*(3.4+k*3),1.7,18,white,.13);bx(124,s*8,5,30,white,.13);
  for(let k=0;k<=12;k++){const p=xrP(A,r,k*r.len/12,s*(r.w/2+1.6));if(Math.abs(p[0])>RW.w/2+3)M.box(p[0],y,p[1],.6,.8,.6,k===0?[.2,1,.45]:k===12?[1,.2,.15]:[1,.92,.7],12)}}
 const R=[-r.uz,0,r.ux],U=[r.ux,0,r.uz],a=xrP(A,r,38),b=xrP(A,r,r.len-38);txt(M,r.nm,[a[0],y+.16,a[1]],R,U,15,white,0,1.25);txt(M,r.far,[b[0],y+.16,b[1]],R.map(v=>-v),U.map(v=>-v),15,white,0,1.25)}
