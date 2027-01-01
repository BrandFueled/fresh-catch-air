/* ===== running into things ===== */
/* boats that move or float around: half width, half length, top, at size 1 */
const BSZ={dboat:[4.2,12.6,8.8],lb0:[3.1,9.3,6.5],lb1:[2,6,4.2],lb2:[2.1,7,5.6],sf0:[2.7,9,7],sf1:[2.7,9,7],sf2:[2.7,9,7],sc_shrimper:[3.6,10,9],sc_cutter:[2.3,8.6,7],sc_yachtm:[2.8,10.6,6.4],sc_tiki:[5.4,5.4,6],sc_sail:[1.4,4.6,4],wreck:[1.7,5.4,3]};
const DYN=[];
function dynSolids(){DYN.length=0;const add=(k,x,z,ps,s)=>{const b=BSZ[k];if(!b||Math.abs(x-F.x)>90||Math.abs(z-F.z)>90)return;DYN.push({x,z,hw:b[0]*s,hd:b[1]*s,top:b[2]*s,c:Math.cos(-ps),s:Math.sin(-ps),k:'boat',r:Math.hypot(b[0],b[1])*s})};
 if(F.gf)add('dboat',F.gf.x,F.gf.z,F.gf.ry,1);const C=F.ch;if(C&&C.w)add('dboat',C.x+(C.k==='skim'?34:0),C.z,0,1);
 for(const T of W.stops||[])if(T.st.wet)for(const[m,x,z,r,s]of FLOAT[T.sc]||FLOAT.cc)add(m,T.x+x,T.z+z,r,s);
 for(const b of LV.boats||[]){const u=F.t*b.w+b.ph,q=b.at(u);if(Math.abs(q[0]-F.x)>90||Math.abs(q[1]-F.z)>90)continue;const n=b.at(u+.02);add('lb'+b.m,q[0],q[1],Math.atan2(n[0]-q[0],-(n[1]-q[1])),1.28)}
 if(F.duty)for(const q of F.duty.q){if(q.h==='skiff'&&!(q.sk>.6))add('lb1',q.x,q.z,q.a+F.t*.03,1.25);if(q.h==='sail')add('wreck',q.x,q.z,q.a+F.t*.03,1.35);if(q.r&&q.r.k==='cutter')add('sc_cutter',q.r.x,q.r.z,q.r.ps||0,2.3)}
 oceanSolids(add);return DYN}
/* are we inside this one? gives back how far in, measured in its own directions */
const inSolid=(o,x,z,pad)=>{const dx=x-o.x,dz=z-o.z;if(Math.abs(dx)>o.r+pad||Math.abs(dz)>o.r+pad)return null;const a=dx*o.c-dz*o.s,c=dx*o.s+dz*o.c,p=o.hw+pad-Math.abs(a),q=o.hd+pad-Math.abs(c);return p>0&&q>0?[p,q,a,c]:null};
function eachSolid(x,z,fn){for(const o of W.solid||[])if(fn(o))return o;for(const c of chunks.values()){if(!c.obs.length||x<c.x*CH-40||x>c.x*CH+CH+40||z<c.z*CH-40||z>c.z*CH+CH+40)continue;for(const o of c.obs)if(fn(o))return o}return null}
const HITS={boat:['That was a boat.','You found a boat. The hard way.','The captain of that boat would like a word.'],lighthouse:['That was a lighthouse. It was lit and everything.'],building:['That was a building.','Somebody just got a new front door.']};
function solidStep(dt){if(F.done||F.y-Math.max(0,height(F.x,F.z))>400)return false;const fly=F.air,py=F.y-gearH()*.5,pad=fly?1.5:2.9;let out=false;
 const fx=Math.sin(F.ps),fz=-Math.cos(F.ps),half=(SPEC[F.p.id]||{s:5}).s*.85,MID=[[0,0,pad]],ALL=[[0,0,pad],[-half,0,.5],[half,0,.5],[-half*.5,0,.6],[half*.5,0,.6],[0,3.6,.8]];
 const test=o=>{if(py>o.top||F.y+1.5<o.bot)return false;let h=null,p;for(p of(fly||F.wtr||o.k==='boat'?MID:ALL)){h=inSolid(o,F.x-fz*p[0]+fx*p[1],F.z+fx*p[0]+fz*p[1],p[2]);if(h)break}if(!h)return false;
  if(fly||F.V>15){crash(pick(HITS[o.k]||HITS.building));out=true;return true}
  /* a slow bump: get pushed back out and swing the nose along the side of it */
  let nx,nz,d;if(h[0]<h[1]){const s=Math.sign(h[2])||1;nx=o.c*s;nz=-o.s*s;d=h[0]}else{const s=Math.sign(h[3])||1;nx=o.s*s;nz=o.c*s;d=h[1]}
  F.x+=nx*d;F.z+=nz*d;const into=-(fx*nx+fz*nz);if(into>.05){const turn=fx*nz-fz*nx;F.ps+=(turn>=0?1:-1)*into*dt*1.5;if(F.V>3)F.V+=(3-F.V)*Math.min(1,dt*6)}
  once('bonk',()=>{burstN(.16,.35,260);beep(120,.14,.08,'triangle',0,70);msg('Bonk',o.k==='boat'?'Steer around the boat':'Steer around it')},4);return false};
 eachSolid(F.x,F.z,test);if(!out)for(const o of dynSolids())if(test(o))break;return out}
/* on foot you cannot walk through walls or hulls either */
const wallAt=(x,z)=>!!eachSolid(x,z,o=>o.top>B.y+.7&&!(o.bot>B.y+2)&&!!inSolid(o,x,z,.42));
