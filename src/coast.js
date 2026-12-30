/* ===== the coast up close: neighborhoods, country clubs, little towns and farms on the mainland =====
   one 400 m tile gets at most one, always in the same spot, never on an airport, a camp or a landmark */
const CZN={};
const CZ_TOWNS=['BEAUFORT','SWANSBORO','SEASIDE','OCEAN VIEW','HARBOR','SURF CITY','PORT ALBERT'];
function coastZone(cx,cz){if(!W.ap||!W.seg.some(s=>s[1]==='coast'))return null;const k=cx+','+cz;if(CZN.w!==W){for(const q in CZN)delete CZN[q];CZN.w=W}if(k in CZN)return CZN[k];CZN[k]=null;
 const r=hs(cx*19+5,cz*41+3),mv=W.i===9&&-az(cz*CH+200)>W.L*.6;
 let x=cx*CH+200+(hs(cx,cz*3+1)-.5)*70,z=cz*CH+200+(hs(cx*3+1,cz)-.5)*50;if(biomeHere(x,z)!=='coast')return null;
 const ok=(x,z,hw,hl)=>{let lo=1e9,hi=-1e9;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const X=x+i*hw/2,Z=z+j*hl/2,h=height(X,Z);if(biomeHere(X,Z)!=='coast'||nearAp(X,Z)||padAt(X,Z,30)||onRunway(X,Z))return false;lo=Math.min(lo,h);hi=Math.max(hi,h)}
  return lo>1.55&&hi<30&&hi-lo<14&&!(W.stops||[]).some(T=>Math.abs(T.x-x)<hw+70&&Math.abs(T.z-z)<hl+70)&&!LMK.some(l=>{if(l.leg!==W.i)return false;const[X,Z]=landmarkPos(l);return Math.abs(X-x)<hw+90&&Math.abs(Z-z)<hl+90})};
 /* a tile that runs into the water slides back onto land and gets a town with a dock on it */
 let shore=0;if(!ok(x,z,120,150)){let s=0;for(let q=1;q<=7&&!s;q++)for(const d of[-1,1]){const X=x+d*q*28;if(!s&&ok(X,z,100,140)){s=d;x=X}}if(!s)return null;for(let q=1;q<10;q++)if(height(x-s*(100+q*14),z)<-.4){shore=-s;break}}
 else for(const d of[-1,1])for(let q=1;q<9&&!shore;q++)if(height(x+d*(110+q*16),z)<-.4)shore=d;
 const kind=shore&&r<.55?'town':mv?(r<.24?'club':r<.66?'hood':r<.80?'farm':r<.90?'town':null):(r<.34?'hood':r<.56?'town':r<.67?'club':r<.80?'farm':null);if(!kind)return null;
 return CZN[k]={kind,x,z,hw:kind==='club'?150:120,hl:kind==='club'?175:150,shore,r:hs(cz*7+1,cx*11+2)}}
const inZone=(Z,x,z)=>Z&&Math.abs(x-Z.x)<Z.hw+10&&Math.abs(z-Z.z)<Z.hl+10;
/* flat things are laid over the ground and follow it */
const cG=(x,z,l)=>[x,Math.max(.4,height(x,z))+l,z];
function cPatch(M,x,z,rx,rz,a,col,l=.3,n=14){const C=Math.cos(a),S=Math.sin(a),P=(k,u)=>{const t=k/n*6.2832,X=Math.cos(t)*rx*u,Z=Math.sin(t)*rz*u;return cG(x+X*C-Z*S,z+X*S+Z*C,l)},c=cG(x,z,l);
 for(let k=0;k<n;k++){M.tri(c,P(k+1,.5),P(k,.5),col,0);M.tri(P(k,.5),P(k+1,.5),P(k+1,1),col,0);M.tri(P(k,.5),P(k+1,1),P(k,1),col,0)}}
function cStrip(M,x0,z0,x1,z1,w,col,l=.35,m=4){const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz)||1,n=Math.max(1,Math.ceil(L/14)),qx=-dz/L*w/2,qz=dx/L*w/2;
 for(let i=0;i<n;i++){const ax_=x0+dx*i/n,az_=z0+dz*i/n,bx=x0+dx*(i+1)/n,bz=z0+dz*(i+1)/n;M.quad(cG(ax_+qx,az_+qz,l),cG(bx+qx,bz+qz,l),cG(bx-qx,bz-qz,l),cG(ax_-qx,az_-qz,l),col,m)}}
const cCar=(M,x,y,z,k,ry=0)=>{M.box(x,y+.3,z,2,1,4.4,[[.85,.2,.16],[.95,.95,.95],[.15,.4,.7],[.95,.75,.2],[.2,.22,.25]][k%5],0,ry);M.box(x,y+1.3,z,1.7,.7,2.2,[.12,.18,.24],13,ry)};
const CZ_ROOF=[[.36,.33,.34],[.55,.24,.18],[.28,.34,.44],[.44,.36,.28],[.30,.40,.34]],CZ_WALL=[[.96,.95,.90],[.66,.80,.88],[.97,.86,.62],[.94,.70,.66],[.72,.86,.72],[.90,.90,.92]],CZ_SHAKE=[[.62,.60,.56],[.70,.68,.64],[.55,.52,.47],[.95,.95,.92],[.66,.74,.82]];
const cWall=(i,mv)=>(mv?CZ_SHAKE:CZ_WALL)[Math.floor(i)%(mv?5:6)];
/* a house with its yard: drive, maybe a pool, a tree or two, sometimes a car */
function cLot(M,x,z,side,k,mv){const h=height(x,z);if(h<1.55)return;const r=hs(k,x|0),w=10+hs(k,3)*3,ry=1.5708;
 cPatch(M,x,z,12,11,0,sh([.36,.62,.24],.92+r*.18),.22,8);house(M,x,h-.3,z,w,8,4.6+(r>.7?2.4:0),cWall(r*19,mv),CZ_ROOF[Math.floor(r*53)%5],ry);
 cStrip(M,x-side*4,z+6.5,x-side*13,z+6.5,3,[.80,.78,.72],.34,0);if(r<.45)cCar(M,x-side*9,height(x-side*9,z+6.5),z+6.5,Math.floor(r*40),ry);
 if(r>.72){const px=x+side*9.5,y=height(px,z-4);M.box(px,y,z-4,5.4,.42,8.4,[.95,.95,.93]);M.box(px,y+.1,z-4,4.2,.42,7.2,[.16,.72,.86],13)}
 const tx=x+side*9,tz=z+(r-.5)*9;if(hs(k,7)<.75&&!(r>.72&&tz<z+1))tree(M,tx,height(tx,tz)-.5,tz,.7+r*.3,[.24,.50,.18]);shrub(M,x-side*6,height(x-side*6,z-5)-.3,z-5,.45,[.20,.44,.20]);
 if(mv&&r<.5)for(let i=-3;i<=3;i++){const Z=z+i*3.1;M.box(x-side*12.6,height(x-side*12.6,Z),Z,.25,1.1,.25,[.97,.97,.95]);if(i<3)M.box(x-side*12.6,height(x-side*12.6,Z+1.55)+.7,Z+1.55,.14,.14,3.1,[.97,.97,.95])}}
function cHood(M,Z,mv){const{x,z}=Z;let n=0;for(const sx of[-58,54]){const X=x+sx;cStrip(M,X,z-130,X,z+130,7.5,[.46,.47,.49]);cStrip(M,X,z-130,X,z+130,.6,[.95,.82,.34],.44);for(const s of[-1,1])for(let i=-3;i<=3;i++){const zz=z+i*36+(sx>0?14:0);if(Math.abs(zz-z)<128&&hs(i+sx,s+Z.r*99|0)>.1)cLot(M,X+s*24,zz,s,++n*7+(Z.r*999|0),mv)}}
 cStrip(M,x-58,z-130,x+54,z-130,7,[.46,.47,.49],.32);cStrip(M,x-58,z+4,x+54,z+4,7,[.46,.47,.49],.32);}
function cClub(M,Z){const{x,z}=Z,F1=[.40,.70,.25],F2=[.47,.78,.29],G=[.55,.86,.36],sand=[.96,.89,.66];
 [[-92,30,-.06],[-18,-20,.10],[62,34,-.12]].forEach(([dx,dz,a],i)=>{const X=x+dx,Zc=z+dz,ux=-Math.sin(a),uz=Math.cos(a),len=112;
  cPatch(M,X,Zc,34,len+16,a,[.27,.52,.20],.24,18);for(let k=-3;k<=3;k++)cPatch(M,X+ux*k*27,Zc+uz*k*27,21,23,a,k&1?F1:F2,.34+(k&1)*.03,12);
  const gx=X+ux*len,gz=Zc+uz*len,gy=height(gx,gz);cPatch(M,gx,gz,17,15,0,G,.46);M.bar([gx,gy+.4,gz],[gx,gy+6.5,gz],.12,[.95,.95,.92]);M.tri([gx,gy+6.5,gz],[gx+3.2,gy+5.6,gz],[gx,gy+4.7,gz],[.92,.16,.12]);M.tri([gx,gy+4.7,gz],[gx+3.2,gy+5.6,gz],[gx,gy+6.5,gz],[.92,.16,.12]);
  for(let b=0;b<3;b++){const bx=gx+(b-1)*19+(hs(i,b)-.5)*5,bz=gz-13-(b===1?9:0);cPatch(M,bx,bz,7,4.6,hs(b,i)*3,sand,.52,10)}
  const tx=X-ux*len,tz=Zc-uz*len;cPatch(M,tx,tz,7,9,a,G,.48,8);M.box(tx+9,height(tx+9,tz),tz,2.2,1.3,3.2,[.96,.96,.94]);M.box(tx+9,height(tx+9,tz)+2.6,tz,2.4,.2,3.4,[.14,.36,.26]);
  cStrip(M,tx+20,tz,gx+22,gz,2.2,[.80,.74,.58],.5);
  for(let k=0;k<9;k++){const t=-1+k/4.4,q=(k&1?1:-1)*(37+hs(k,i)*6),px=X+ux*len*t+uz*q,pz=Zc+uz*len*t-ux*q;tree(M,px,height(px,pz)-.6,pz,.8+hs(i,k)*.5,[.18,.42,.17])}});
 cPatch(M,x+22,z+96,26,19,.5,[.70,.66,.50],.5);cPatch(M,x+22,z+96,22,15,.5,[.10,.46,.66],.6);
 /* the clubhouse, the courts, the pool and the lot */
 const cx=x+112,cz=z-78,y=height(cx,cz);house(M,cx,y-.4,cz,30,17,9,[.97,.96,.92],[.16,.36,.28],1.5708);house(M,cx,y-.4,cz-25,13,11,6.5,[.97,.96,.92],[.16,.36,.28],1.5708);house(M,cx,y-.4,cz+25,13,11,6.5,[.97,.96,.92],[.16,.36,.28],1.5708);
 for(let k=-3;k<=3;k++)M.box(cx-10.5,y,cz+k*3.6,.6,5.4,.6,[.98,.98,.96]);M.box(cx-10,y+5.4,cz,3.2,.5,25,[.98,.98,.96]);
 const py=height(cx-28,cz+4);M.box(cx-28,py,cz+4,13,.5,23,[.90,.86,.76]);M.box(cx-28,py+.15,cz+4,9,.5,19,[.14,.70,.86],13);for(let k=0;k<6;k++)M.cone(cx-19,py+1.4,cz-5+k*4,1.5,0,.9,8,k&1?[.95,.95,.92]:[.90,.24,.18]);
 for(const s of[0,1]){const tx=cx-6,tz=cz+56+s*27,ty=height(tx,tz)+.35;M.box(tx,ty-.5,tz,27,.6,23,[.24,.52,.32]);M.box(tx,ty-.45,tz,24,.62,12,[.20,.42,.68]);for(const[w,d,dx,dz]of[[24,.25,0,6],[24,.25,0,-6],[.25,12,12,0],[.25,12,-12,0],[.5,14,0,0]])M.box(tx+dx,ty-.4,tz+dz,w,.63,d,[.97,.97,.95])}
 cStrip(M,cx+25,cz-35,cx+25,cz+35,19,[.30,.31,.34],.4);for(let k=0;k<16;k++)if(hs(k,Z.r*99|0)<.7){const X=cx+19+(k&1)*11,zz=cz-28+(k>>1)*8;cCar(M,X,height(X,zz)+.1,zz,k,1.5708)}}
function cTown(M,Z,mv){const{x,z,shore}=Z,mx=x+(shore||0)*30,road_=[.46,.47,.49];cStrip(M,mx,z-140,mx,z+140,10,road_);cStrip(M,mx,z-140,mx,z+140,.7,[.95,.82,.34],.46);cStrip(M,mx-85,z,mx+85,z,8,road_);
 let n=0;for(const s of[-1,1])for(let i=-5;i<=5;i++){if(Math.abs(i)<1)continue;const zz=z+i*19,X=mx+s*17,y=height(X,zz)-.3,r=hs(i+9,s+(Z.r*99|0));if(y<1.2||r<.08)continue;const h=5+Math.floor(r*3)*2.6,c=r<.3?[.66,.32,.24]:cWall(r*31,mv);
  hit(X,zz,5.5,8,y+h+1);M.box(X,y,zz,11,h,16,c,h>8?3:0);M.box(X,y+h,zz,11.8,.7,16.8,sh(c,.7));M.box(X-s*6.4,y+3.1,zz,2,.35,13,CZ_WALL[1+(++n%4)]);for(let k=-1;k<=1;k++)M.box(X-s*5.6,y+.5,zz+k*5,.2,2.3,3.4,[.14,.22,.30],13);if(r>.5)cCar(M,mx+s*7.4,height(mx+s*7.4,zz),zz,n)}
 for(const s of[-1,1])for(let i=-3;i<=3;i++){const X=mx+s*(48+hs(i,s+3)*14),zz=z+i*38+(s>0?11:0);if(height(X,zz)>1.6&&Math.abs(zz-z)>16&&Math.abs(X-x)<Z.hw)cLot(M,X,zz,s,i*13+s*5+(Z.r*777|0),mv)}
 /* steeple and water tower, well clear of the way into the airport */
 {const X=mx-52,zz=z+6,y=height(X,zz)-.3;if(y>1.3&&!inCorridor(X,zz)){house(M,X,y,zz+14,11,18,7,[.98,.97,.94],[.30,.32,.36]);M.box(X,y,zz,6.5,13,6.5,[.98,.97,.94]);M.box(X,y+13,zz,4.6,3.4,4.6,[.92,.92,.90]);M.cone(X,y+16.4,zz,3,.05,11,6,mv?[.30,.32,.36]:[.96,.96,.94]);hit(X,zz,3.2,3.2,y+27)}}
 {const X=mx+78,zz=z-58,y=height(X,zz);if(y>1.3&&!inCorridor(X,zz)){const c=[.90,.93,.95];for(let k=0;k<4;k++){const a=k*1.5708+.785;M.bar([X+Math.cos(a)*7,y-.4,zz+Math.sin(a)*7],[X+Math.cos(a)*3,y+22,zz+Math.sin(a)*3],.35,[.62,.66,.70])}M.cone(X,y+20,zz,3,7.5,3,12,c);M.cone(X,y+23,zz,7.5,7.5,6,12,c);M.cone(X,y+29,zz,7.5,.4,3.4,12,[.20,.50,.66]);
   const nm=mv?'EDGARTOWN':CZ_TOWNS[Math.floor(Z.r*97)%CZ_TOWNS.length];for(const s of[-1,1])txt(M,nm,[X,y+26,zz+s*7.65],[s,0,0],[0,1,0],Math.min(2.6,11/(nm.length*.95)),[.10,.20,.34]);hit(X,zz,7.5,7.5,y+32)}}
 if(shore){/* a dock off the end of the cross street, with boats tied up and umbrellas on the sand */let q=40;while(q<320&&height(mx+shore*q,z)>.1)q+=6;if(q<320){const a=mx+shore*(q-10);cStrip(M,mx+shore*80,z,a,z,7,road_);
   for(let k=0;k<15;k++){const X=a+shore*k*5;M.box(X,.9,z,5.1,.35,4.4,sh([.66,.50,.34],.92+(k&1)*.14));if(k%3===0)for(const s of[-1,1])M.cone(X,-4,z+s*2,.32,.32,5.4,5,[.40,.30,.20])}
   for(let k=0;k<4;k++){const X=a+shore*(26+(k>>1)*24),zz=z+(k&1?1:-1)*9;if(height(X,zz)<-.6)boat(M,X,zz,1.5708,[[.1,.3,.6],[.75,.12,.1],[.95,.95,.95],[.1,.5,.45]][k])}
   for(let k=0;k<9;k++){const X=a-shore*(4+hs(k,2)*12),zz=z+(k-4)*13+(k>=4?9:-9),y=height(X,zz);if(y<.5||y>4)continue;M.bar([X,y-.2,zz],[X,y+2.2,zz],.1,[.9,.9,.9]);M.cone(X,y+2,zz,2.3,0,1,8,[[.92,.22,.18],[.98,.80,.16],[.16,.46,.82],[.96,.96,.94]][k%4])}}}}
function cFarm(M,Z,mv){const{x,z}=Z,y=height(x-50,z-60);[[-55,30,[.86,.70,.30]],[55,30,[.45,.66,.22]],[55,-80,[.56,.40,.24]]].forEach(([dx,dz,c],i)=>{for(let k=-3;k<=3;k++)cStrip(M,x+dx+k*13,z+dz-44,x+dx+k*13,z+dz+44,13.2,c,.4);for(let k=-4;k<=4;k++)cStrip(M,x+dx-34,z+dz+k*8,x+dx+34,z+dz+k*8,1.4,sh(c,.8),.56,0)});
 house(M,x-55,y-.3,z-60,18,12,8,[.72,.16,.12],[.78,.79,.81],Z.r*3);M.cone(x-34,height(x-34,z-66),z-66,3.4,3.4,14,10,[.82,.84,.87]);M.blob(x-34,height(x-34,z-66)+14,z-66,3.4,2.2,3.4,[.70,.73,.78],10,4,0,.2);
 house(M,x-82,height(x-82,z-84)-.3,z-84,10,8,5.4,cWall(Z.r*31,mv),CZ_ROOF[1],Z.r*5);
 for(let k=0;k<9;k++){const X=x-85+hs(k,4)*62,zz=z+6+hs(k,6)*56;M.cone(X,height(X,zz),zz,1.8,1.6,1.9,9,[.90,.76,.38])}
 for(let k=0;k<(mv?16:10);k++){const X=x+20+hs(k,8)*70,zz=z+2+hs(k,9)*56,yy=height(X,zz);if(mv){M.blob(X,yy+1,zz,1.1,.8,1.4,[.96,.95,.90],6,3,0,.25);M.blob(X,yy+1.3,zz+1.3,.5,.5,.6,[.16,.15,.15],5,3)}else{M.box(X,yy+.6,zz,1.2,1.2,2.4,k&1?[.34,.22,.14]:[.14,.13,.13],0,hs(k,1)*6)}}
 for(let i=-10;i<=10;i++){const X=x+i*10.5;for(const zz of[z-140,z+92])M.blob(X,height(X,zz)+.4,zz,5.6,1.1,1.1,[.60,.58,.54],5,3,0,.3)}}
function coastBuild(M,Z){if(!Z)return;const mv=W.i===9;(Z.kind==='hood'?cHood:Z.kind==='club'?cClub:Z.kind==='town'?cTown:cFarm)(M,Z,mv)}
