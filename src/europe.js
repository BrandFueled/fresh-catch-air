/* ===== across the pond. Iceland, England, Paris and Greece by jet, and the Bermuda Triangle with Kyle's camera =====
   two chapters of their own, beside the main list, so neither one waits on the other */
Object.assign(PL,{ice:{n:'Iceland',s:'North Atlantic',alt:0},eng:{n:'England',s:'United Kingdom',alt:0},par:{n:'Paris',s:'France',alt:0},grc:{n:'Greece',s:'the Aegean',alt:0},bda:{n:'Bermuda',s:'mind the Triangle',alt:0}});
Object.assign(APT,{ice:{rw:'01'},eng:{rw:'27',tr:1,term:1},par:{rw:'26',tr:2,term:2},grc:{rw:'03',tr:1},bda:{rw:'12',tr:1}});
const DRYAP={ice:1,eng:1,par:1,grc:1};

/* ----- the new ground ----- */
Object.assign(DRY,{ice:[.17,.18,.19],eng:[.33,.52,.20],fra:[.52,.58,.24],par:[.60,.58,.52],grc:[.66,.55,.34],bda:[.36,.58,.30]});
Object.assign(MAT,{ice:8,eng:1,fra:1,par:5,grc:8,bda:6});
Object.assign(TROP,{ice:0,eng:.05,fra:.1,par:0,grc:.9,bda:1});
Object.assign(EXPO,{ice:1,eng:.8,fra:.3,par:.2,grc:.65,bda:.75});
const VOL={x:-560,f:.9,R:340,H:250},volD=(x,z)=>W.i===31?Math.hypot(x-VOL.x,z+W.L*VOL.f):1e9;
/* one on each side every so often, never close enough to the middle to sit on a runway */
function iceCones(z){const out=[],k0=Math.round(z/1300);for(let k=k0-4;k<=k0+2;k++)for(const s of[-1,1])out.push({x:s*(520+hs(k+90,s+3)*560),z:k*1300+(hs(k+90,s+7)-.5)*500,R:300+hs(k+90,s+9)*170,H:150+hs(k+90,s+11)*190,k:hs(k+90,s+13)});return out}
function iceCone(x,z){const k0=Math.round(z/1300);let best=null;for(let k=k0-1;k<=k0+1;k++)for(const s of[-1,1]){const cx=s*(520+hs(k+90,s+3)*560),cz=k*1300+(hs(k+90,s+7)-.5)*500,R=300+hs(k+90,s+9)*170,d=Math.hypot(x-cx,z-cz);if(d<R&&(!best||1-d/R>best.q))best={q:1-d/R,d,H:150+hs(k+90,s+11)*190}}return best}
function euH(b,x,z){
 if(b==='ice'){const d=volD(x,z);let h=3+fbm(x*.0036,z*.0036)*16-4*sm(.6,.75,ns(x*.009,z*.009))+sm(280,950,Math.abs(x))*sm(VOL.R*.8,VOL.R*1.7,d)*Math.pow(rdg(fbm(x*.0013+7,z*.0013)),2)*310;
  if(d<VOL.R){const k=1-d/VOL.R;h+=Math.pow(k,1.35)*VOL.H*(1+.16*(rdg(ns(Math.atan2(x-VOL.x,z+W.L*VOL.f)*5,d*.006))-.5))-sm(46,14,d)*34}else{const c=iceCone(x,z);if(c)h+=(Math.pow(c.q,1.5)*c.H*(.9+.2*ns(x*.02,z*.02))-sm(40,10,c.d)*28)*sm(230,460,Math.abs(x))}return h}
 if(b==='eng')return 3+Math.pow(fbm(x*.0028,z*.0028),2)*70*(.4+.6*sm(150,700,Math.abs(x)));
 if(b==='fra')return 3+fbm(x*.0024,z*.0024)*16+sm(600,1300,Math.abs(x))*fbm(x*.001+9,z*.001)*110;
 if(b==='par')return 4+fbm(x*.002,z*.002)*3;
 if(b==='grc'){const m=fbm(x*.0016+5,z*.0016+9),g=sm(.43,.53,m),side=sm(200,800,Math.abs(x));return mix(-16,3+sm(.5,.74,m)*(22+150*side)*(.45+.85*rdg(ns(x*.0047+3,z*.0047))),g)}
 const m=fbm(x*.0024+21,z*.0024+2),g=sm(.50,.57,m);return mix(-9,2+sm(.55,.72,m)*17,g)}
const EUC={
 ice:(x,z,h,c)=>{if(h<-.3)return c;const d=volD(ax(x),az(z)),q_=Math.abs(x)>330&&iceCone(ax(x),az(z));if(q_&&q_.q>.28){const lava=rdg(ns(x*.022,z*.022))>.86&&q_.q>.45;return q_.d<36?[.95,.36,.06]:lava?[.92,.30,.05]:mix3(c,mix3([.14,.12,.13],[.34,.22,.17],ns(x*.03,z*.03)),sm(.28,.52,q_.q))}if(d<VOL.R){const v=mix3([.15,.13,.13],[.30,.20,.16],ns(x*.03,z*.03));return d<44?[.95,.36,.06]:mix3(c,v,sm(VOL.R,VOL.R*.72,d))}const q=ns(x*.011,z*.011),m=sm(.50,.70,fbm(x*.006+3,z*.006));let k=mix3(c,[.36,.47,.20],m*.92);if(q>.72)k=mix3(k,[.55,.36,.22],sm(.72,.82,q)*.7);return mix3(k,[.93,.95,.98],sm(75,130,h+ns(x*.02,z*.02)*40))},
 eng:(x,z,h,c)=>{if(h<-.3)return c;if(h<1.4)return[.78,.72,.56];const u=Math.floor((x+ns(z*.004,3)*90)/95),v=Math.floor((z+ns(x*.004,7)*90)/95);return pick3(hs(u,v),[[.30,.52,.18],[.44,.62,.22],[.24,.42,.16],[.70,.66,.30],[.38,.56,.24],[.88,.80,.18]])},
 fra:(x,z,h,c)=>{if(h<-.3)return c;const u=Math.floor(x/150),v=Math.floor((z+x*.3)/190);return pick3(hs(u+31,v),[[.52,.60,.24],[.82,.70,.32],[.46,.36,.62],[.40,.54,.22],[.66,.50,.30],[.86,.76,.40]])},
 par:(x,z,h,c)=>{if(h<-.3)return c;const q=Math.abs(((x%90)+90)%90-45)<7||Math.abs(((z%90)+90)%90-45)<7;return q?[.34,.34,.36]:[.62,.60,.54]},
 grc:(x,z,h,c)=>{if(h<-.3)return c;if(h<1.8)return[.90,.82,.62];let k=mix3(c,[.42,.46,.24],sm(.52,.68,fbm(x*.012,z*.012)));return mix3(k,[.80,.74,.64],sm(40,95,h+ns(x*.03,z*.03)*30))},
 bda:(x,z,h,c)=>h<-.3?c:h<1.7?[.97,.78,.70]:mix3(c,[.18,.44,.22],sm(.4,.6,ns(x*.014,z*.014)))};
/* a cypress, a sheep, a plume of steam */
const cypress=(M,x,y,z,k)=>M.cone(x,y,z,1.1*k,.05,9*k,7,[.12,.28,.16]);
const sheep=(M,x,y,z)=>{M.blob(x,y+1,z,1.3,1,1,[.95,.94,.90],7,5);M.blob(x+1.2,y+1.4,z,.55,.5,.5,[.14,.13,.13],6,4);for(const s of[-.6,.6])M.box(x+s,y,z,.25,.7,.25,[.14,.13,.13])};
const plume=(M,x,y,z,k,n=5,c=[.95,.96,.97])=>{for(let i=0;i<n;i++)M.blob(x+i*i*.5*k,y+i*5*k,z+(hs(i,x|0)-.5)*3*k,(2+i*.9)*k,(2.4+i*.8)*k,(2+i*.9)*k,sh(c,1-i*.02),7,5,0,.35)};
const EUSC={
 ice:(M,x,h,z,r,q,cx,cz)=>{if(h<1.3||h>110)return;const k=.8+r;if(r<.34)M.blob(x,h,z,2.6*k,1.6*k,2.3*k,pick3(r*40,[[.09,.09,.10],[.16,.15,.15],[.22,.20,.19]]),5,3,0,.5);else if(r<.62)M.blob(x,h-.3,z,3.4*k,1.1*k,3*k,[.40,.53,.18],6,3,0,.45);else if(r<.66)plume(M,x,h,z,.7);else if(r<.69)for(let t=0;t<4;t++)sheep(M,x+t*4,height(x+t*4,z+(t%2)*3),z+(t%2)*3);else if(r<.71&&h<30)house(M,x,h,z,11,8,5,[.94,.93,.90],pick3(r*900,[[.82,.14,.12],[.10,.36,.62],[.16,.50,.34]]),r*40)},
 eng:(M,x,h,z,r)=>{if(h<1.6)return;const k=.8+r*.7;if(r<.30)for(let t=0;t<6;t++){const X=x+t*6,Z=z+ns(x*.02,7)*4;shrub(M,X,height(X,Z)-.3,Z,.9,[.15,.32,.13])}else if(r<.56)tree(M,x,h-.5,z,1.1*k,[.20,.40,.16]);else if(r<.68)for(let t=0;t<6;t++){const X=x+(hs(t,euq(x))-.5)*24,Z=z+(hs(euq(z),t)-.5)*24;sheep(M,X,height(X,Z),Z)}else if(r<.73)house(M,x,h,z,12,8,5.5,[.72,.64,.50],[.30,.28,.30],r*50)},
 fra:(M,x,h,z,r)=>{if(h<1.6)return;if(r<.30)for(let t=-2;t<=2;t++)for(let s=0;s<5;s++){const X=x+t*4.2,Z=z+s*6;M.blob(X,height(X,Z)+.2,Z,1.3,.9,2.6,[.52,.34,.76],5,3,0,.3)}else if(r<.46)for(let t=0;t<5;t++)cypress(M,x+t*5,height(x+t*5,z),z,1);else if(r<.62)tree(M,x,h-.5,z,1.1,[.30,.46,.18]);else if(r<.72)house(M,x,h,z,13,9,6,[.93,.84,.64],[.78,.36,.20],r*50)},
 par:()=>{},
 grc:(M,x,h,z,r)=>{if(h<1.8||h>120)return;const k=.8+r*.6;if(r<.34){M.cone(x,h,z,.5*k,.35*k,2*k,5,[.42,.32,.22]);M.blob(x,h+3*k,z,2.6*k,1.8*k,2.6*k,[.46,.54,.36],6,4,0,.5)}else if(r<.44)cypress(M,x,h,z,k);else if(r<.66)M.blob(x,h,z,3*k,2.2*k,2.6*k,[.78,.72,.62],5,3,0,.55)},
 bda:(M,x,h,z,r)=>{if(h<1.4)return;if(r<.5)palm(M,x,h-.4,z,.8+r);else if(r<.68)house(M,x,h,z,10,8,4.6,pick3(r*90,[[1,.62,.66],[.55,.86,.82],[1,.86,.45],[.72,.70,.95]]),[.98,.98,.96],r*30);else if(r<.88)shrub(M,x,h-.2,z,1.2,[.86,.30,.52])}};
const euq=v=>Math.abs(v|0)%997;
/* ----- towns, laid out on a grid so they read as towns ----- */
function whiteHouse(M,x,y,z,r){const w=7+hs(x|0,z|0)*5,h=4+hs(z|0,x|0)*4;M.box(x,y-2,z,w,h+2,w*.9,[.98,.98,.96]);if(r<.3){M.blob(x,y+h,z,w*.36,w*.36,w*.36,[.10,.38,.78],9,6);M.bar([x,y+h+w*.3,z],[x,y+h+w*.55,z],.15,[.95,.95,.9])}else M.box(x,y+h,z,w*.7,.4,w*.6,[.90,.90,.88]);M.box(x,y,z+w*.45+.1,1.6,2.6,.15,[.10,.40,.72])}
function parisBlock(M,x,y,z,w,l,r){const h=9+hs(x|0,z|0)*5,c=pick3(r*17,[[.94,.89,.76],[.90,.84,.70],[.96,.93,.84]]),s=[.30,.35,.44];hit(x,z,w/2,l/2,y+h+4);M.box(x,y,z,w,h,l,c,3);M.box(x,y+h,z,w+.8,.6,l+.8,[.82,.78,.68]);M.box(x,y+h+.6,z,w-1.6,2.6,l-1.6,s);M.box(x,y+h+3.2,z,w-4,.8,l-4,sh(s,1.2));for(let k=0;k<3;k++)M.box(x-w*.3+k*w*.3,y+h+3.8,z,1.2,2,1.6,[.76,.40,.28])}
function euFill(M,x0,z0){for(let gx=Math.floor(x0/90)*90;gx<x0+CH;gx+=90)for(let gz=Math.floor(z0/90)*90;gz<z0+CH;gz+=90){if(gx<x0||gz<z0)continue;const x=gx,z=gz,b=biomeHere(x,z);if((b!=='par'&&b!=='eng'&&b!=='grc')||nearAp(x,z)||nearAp(x,z+60)||height(x,z)<2.2||W.river&&Math.abs(az(z)-riverZ(ax(x)))<200)continue;const r=hs(gx/90+3,gz/90);
  if(b==='par'){if(r<.82){parisBlock(M,x-18,4,z,24,54,r);parisBlock(M,x+18,4,z,24,54,hs(gz,gx))}else for(let k=0;k<12;k++)tree(M,x-24+(k%4)*16,height(x,z)-.4,z-20+Math.floor(k/4)*20,1,[.28,.50,.20])}
  else if(b==='eng'){if(r>.11||nearAp(x+90,z))continue;const y=height(x,z);house(M,x,y,z,9,18,9,[.70,.66,.58],[.28,.28,.32]);M.box(x,y,z-12,6,20,6,[.66,.62,.54]);M.cone(x,y+20,z-12,4,0,12,4,[.30,.34,.38]);for(let k=0;k<7;k++){const a=k*.9+r*9,X=x+Math.cos(a)*(24+k*3),Z=z+Math.sin(a)*(22+k*2);house(M,X,height(X,Z),Z,10,7,5,pick3(k*.31,[[.80,.70,.52],[.93,.90,.82],[.62,.32,.24]]),pick3(k*.53,[[.30,.28,.30],[.52,.24,.18],[.66,.54,.26]]),a)}}
  else{if(r>.34)continue;for(let k=0;k<11;k++){const X=x+(hs(k,gx)-.5)*64,Z=z+(hs(gz,k)-.5)*64,H=height(X,Z);if(H>2.2&&H<80)whiteHouse(M,X,H,Z,hs(k,k+gz))}}}}

/* ----- the sights ----- */
const stoneC=[.62,.60,.56],marb=[.95,.91,.80];
function eiffel(M,x,y,z,H=190){const C=[.42,.30,.22],pt=(s,t,h,w)=>[x+s*w,y+h,z+t*w],W_=[46,26,13,7,2.5],Hs=[0,H*.22,H*.45,H*.70,H];for(const s of[-1,1])for(const t of[-1,1])for(let k=0;k<4;k++){M.bar(pt(s,t,Hs[k],W_[k]),pt(s,t,Hs[k+1],W_[k+1]),3.4-k*.7,C)}for(let k=1;k<4;k++){M.box(x,y+Hs[k]-1.5,z,W_[k]*2.4,3,W_[k]*2.4,sh(C,1.15));for(const s of[-1,1]){M.bar(pt(-1,s,Hs[k-1],W_[k-1]),pt(1,s,Hs[k],W_[k]),.7,C);M.bar(pt(1,s,Hs[k-1],W_[k-1]),pt(-1,s,Hs[k],W_[k]),.7,C)}}M.bar([x,y+H,z],[x,y+H+22,z],.8,C);M.blob(x,y+H+22,z,2,2,2,[1,.9,.5],6,4)}
function arch(M,x,y,z){for(const s of[-1,1])M.box(x+s*15,y,z,14,34,18,marb);M.box(x,y+24,z,18,10,18,marb);M.box(x,y+34,z,48,9,20,sh(marb,.94));M.box(x,y+43,z,44,3,18,marb)}
function cathedral(M,x,y,z){const c=[.78,.74,.66],r=[.34,.40,.44];M.box(x,y,z-30,24,28,66,c);for(const s of[-1,1])for(let k=0;k<6;k++){M.box(x+s*12.1,y+7,z-56+k*10.5,.3,13,3.4,[.28,.24,.46])}M.cone(x,y+28,z-30,18,0,14,4,r);for(const s of[-1,1]){M.box(x+s*9,y,z+8,11,52,12,c);for(const h of[14,36])M.box(x+s*9,y+h,z+14.1,4,10,.3,[.24,.20,.30]);M.box(x+s*9,y+52,z+8,12,3,13,sh(c,.9))}M.cone(x,y+28,z-42,3,0,50,6,r);M.blob(x,y+30,z+14.5,4.5,4.5,.6,[.55,.20,.45],14,3);for(const s of[-1,1])for(let k=0;k<5;k++)M.bar([x+s*20,y,z-56+k*12],[x+s*12,y+22,z-56+k*12],1.4,c)}
function bigClock(M,x,y,z){const c=[.78,.66,.42];M.box(x,y,z,16,78,16,c,3);M.box(x,y+78,z,19,18,19,sh(c,1.08));for(const[a,b]of[[0,1],[0,-1],[1,0],[-1,0]]){M.blob(x+a*9.7,y+87,z+b*9.7,a?.4:6,6,b?.4:6,[.97,.96,.88],16,3);M.bar([x+a*10.2,y+87,z+b*10.2],[x+a*10.2,y+91.5,z+b*10.2],.3,[.1,.1,.1]);M.bar([x+a*10.2,y+87,z+b*10.2],[x+a*10.2+b*3,y+87,z+b*10.2+a*3],.3,[.1,.1,.1])}M.cone(x,y+96,z,13,0,30,4,[.24,.34,.32]);M.box(x-26,y,z,36,24,22,sh(c,.95),3);for(let k=0;k<6;k++)M.cone(x-42+k*6.4,y+24,z+10,1.4,0,9,4,c)}
function towerBridge(M,x,y,z){const c=[.72,.68,.60],bl=[.28,.52,.74];for(const s of[-1,1]){const X=x+s*24;M.box(X,-6,z,13,52,13,c,3);M.cone(X,46,z,9,0,18,4,[.30,.34,.40]);for(const a of[-1,1])for(const b of[-1,1])M.cone(X+a*6,46,z+b*6,1.6,0,10,5,c);M.bar([X+s*6,34,z],[x+s*68,8,z],1.1,bl)}M.box(x,36,z,36,4,6,bl);M.box(x,6,z,140,3,11,sh(bl,.85));for(const s of[-1,1])M.box(x+s*68,-6,z,8,14,13,c)}
function stonehenge(M,x,y,z){const c=[.64,.63,.60];for(let k=0;k<16;k++){const a=k/16*6.283,X=x+Math.cos(a)*30,Z=z+Math.sin(a)*30;M.box(X,y-1,Z,4.5,14,3,c,0,-a+1.57);if(k%2===0){const b=(k+.5)/16*6.283;M.box(x+Math.cos(b)*30,y+13,z+Math.sin(b)*30,12,2.6,3.4,sh(c,.94),0,-b+1.57)}}for(let k=0;k<5;k++){const a=k*1.05+2,X=x+Math.cos(a)*14,Z=z+Math.sin(a)*14;for(const s of[-3,3])M.box(X+s,y-1,Z,3.4,18,3,c);M.box(X,y+17,Z,10,2.8,3.6,c)}}
function castle(M,x,y,z){const St=[[.74,.70,.61],[.66,.62,.54],[.71,.66,.56],[.62,.59,.52]],dk=[.13,.11,.10],r=[.24,.30,.42],red=[.78,.12,.10],Y=y+5;
 const tint=(i,k)=>St[(i*3+k*5+(hs(i,k)*4|0))%4];
 M.cone(x,y-16,z,92,62,19,18,[.34,.48,.20]);M.cone(x,y+3,z,62,58,1,18,[.20,.42,.56]);M.cone(x,y+3.2,z,52,50,1.8,18,[.46,.44,.36]);
 const tower=(X,Z,rad,h,roof)=>{for(let k=0;k*4<h;k++){M.cone(X,Y+k*4,Z,rad,rad,3.55,14,tint(k,3));M.cone(X,Y+k*4+3.55,Z,rad*.97,rad*.97,.45,14,[.48,.45,.40])}M.cone(X,Y+h,Z,rad+1.4,rad+1.4,2,14,St[3]);for(let k=0;k<10;k++){const a=k*.628;M.box(X+Math.cos(a)*(rad+.8),Y+h+2,Z+Math.sin(a)*(rad+.8),2,2.2,2,St[0],0,-a)}
  M.cone(X,Y+h+2,Z,rad+.4,0,roof,14,r);M.bar([X,Y+h+roof,Z],[X,Y+h+roof+8,Z],.25,dk);M.box(X+2.8,Y+h+roof+4.6,Z,5,3,.25,red);
  for(let k=0;k<4;k++){const a=k*1.571+.785;for(const q of[.4,.72])M.box(X+Math.cos(a)*rad*1.01,Y+h*q,Z+Math.sin(a)*rad*1.01,.9,4,.9,dk,0,-a)}};
 /* curtain walls, one course of blocks at a time, joints staggered */
 const wall=(ax_,az_,bx,bz,h)=>{const L=Math.hypot(bx-ax_,bz-az_),ux=(bx-ax_)/L,uz=(bz-az_)/L,ry=Math.atan2(-uz,ux),n=Math.round(L/6);for(let k=0;k<h/2.8;k++)for(let i=0;i<n;i++){const t=cl((i+(k%2?.5:0)+.5)*L/n,L/n/2,L-L/n/2);M.box(ax_+ux*t,Y+k*2.8,az_+uz*t,L/n-.25,2.55,4,tint(i,k),0,ry)}M.box((ax_+bx)/2,Y,(az_+bz)/2,L,h,3.4,[.50,.47,.41],0,ry);M.box((ax_+bx)/2,Y+h,(az_+bz)/2,L,1,5,St[0],0,ry);for(let i=0;i<n;i+=2){const t=(i+.6)*L/n;M.box(ax_+ux*t,Y+h+1,az_+uz*t,3.4,3,4.6,St[0],0,ry)}};
 const s_=34;wall(x-s_,z-s_,x+s_,z-s_,18);wall(x+s_,z-s_,x+s_,z+s_,18);wall(x-s_,z-s_,x-s_,z+s_,18);wall(x-s_,z+s_,x-11,z+s_,18);wall(x+11,z+s_,x+s_,z+s_,18);
 for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])tower(x+a*s_,z+b*s_,8,30,17);
 /* gatehouse, arched door, drawbridge */for(const a of[-1,1])tower(x+a*11,z+s_,5,26,11);M.box(x,Y+13,z+s_,14,11,5,St[2]);M.box(x,Y,z+s_-.6,12,13,2,dk);M.blob(x,Y+10,z+s_+1.6,4.6,4,.7,dk,14,7);M.box(x,Y,z+s_+1,9.2,10,.6,[.30,.18,.09]);for(let k=-3;k<=3;k+=2)M.box(x+k*1.3,Y,z+s_+1.5,.4,11,.3,dk);M.box(x,Y-1.4,z+s_+13,11,1,22,[.46,.30,.16]);for(const a of[-1,1])M.bar([x+a*5,Y+15,z+s_+2.6],[x+a*5,Y,z+s_+22],.3,dk);M.box(x,Y+15,z+s_+2.7,5,7,.3,red);M.box(x,Y+17,z+s_+2.9,1.6,3,.2,[.96,.80,.28]);
 /* the keep */for(let k=0;k<10;k++)M.box(x,Y+k*4,z-6,28-(k%2)*.5,3.6,24-(k%2)*.5,tint(k,7));M.box(x,Y+40,z-6,31,2,27,St[3]);for(let k=-2;k<=2;k++){for(const b of[-1,1]){M.box(x+k*6.6,Y+42,z-6+b*12.4,3.2,3,2,St[0]);M.box(x+b*14.4,Y+42,z-6+k*5.6,2,3,2.8,St[0])}}
 for(const h of[22,31])for(let k=-1;k<=1;k++)for(const b of[-1,1]){M.box(x+k*8,Y+h,z-6+b*12.2,2,4.6,.4,dk);M.blob(x+k*8,Y+h+4.6,z-6+b*12.2,1,1,.25,dk,8,4)}tower(x+9,z-12,5,52,14)}
function cliffs(M,x,y,z){const s=Math.sign(x);for(let k=-9;k<=9;k++){const h=34+hs(k,s+3)*22,Z=z+k*26,X=x+hs(s+5,k)*24;M.box(X,-8,Z,34,h+8,28,[.97,.96,.92],0,(hs(k,s+7)-.5)*.3);M.box(X+s*3,h,Z,40,3,30,[.34,.55,.22])}}
function volcano(M,x,y,z){const X=ax(x),Z=az(z),at=(a,r)=>{const px=X+Math.sin(a)*r,pz=Z+Math.cos(a)*r,wx=ax(px),wz=az(pz);return[wx,height(wx,wz)+2.5,wz]};
 const top=at(0,46)[1];M.blob(x,top-22,z,30,7,30,[1,.55,.10],14,5,12);
 for(const a0 of[.5,1.7,4.6]){let p=at(a0,44),a=a0;for(let k=1;k<9;k++){a+=(hs(k,a0*9|0)-.5)*.22;const n=at(a,44+k*27);M.bar(p,n,5.5-k*.5,k<4?[1,.55,.08]:[1,.36,.05]);p=n}}
 plume(M,x,top+8,z,4.6,9,[.46,.44,.45])}
function geyser(M,x,y,z){M.cone(x,y-1,z,30,9,3,14,[.62,.50,.40]);M.cone(x,y+1.6,z,9,9,.6,14,[.30,.80,.86]);M.cone(x,y+2,z,4,1.6,52,9,[.93,.97,1]);for(let k=0;k<16;k++){const a=k*2.4,h=36+hs(k,2)*26;M.blob(x+Math.cos(a)*hs(k,5)*11,y+h,z+Math.sin(a)*hs(k,5)*11,4+hs(k,7)*3,3.4,4,[.96,.98,1],6,4,0,.5)}for(let k=0;k<5;k++){const X=x+52+k*9,Z=z+(k%2)*14;sheep(M,X,height(X,Z),Z)}}
function waterfall(M,x,y,z){const c=[.20,.21,.20];M.box(x,-6,z-18,150,78,30,c);for(let k=-6;k<=6;k++)M.blob(x+k*12,72,z-18+(k%2)*6,13,6,17,[.30,.45,.18],10,6,0,.2);for(let k=0;k<9;k++)M.box(x-22+k*5.5,0,z-2,4.2,70-hs(k,4)*5,1.4,k%2?[.86,.94,.98]:[.96,.98,1]);for(let k=0;k<12;k++)M.blob(x-30+k*5.5,2,z+3+hs(k,1)*8,6,4+hs(k,2)*3,6,[.95,.97,1],7,4,0,.4);for(const[r,col]of[[46,[1,.3,.2]],[43,[1,.8,.2]],[40,[.2,.8,.4]],[37,[.2,.5,1]]])for(let k=0;k<14;k++){const a=k/14*3.1416,b=(k+1)/14*3.1416;M.bar([x+Math.cos(a)*r,2+Math.sin(a)*r,z+22],[x+Math.cos(b)*r,2+Math.sin(b)*r,z+22],.7,col)}}
function temple(M,x,y,z){const Y=Math.max(y,4)+22;M.cone(x,-14,z,86,50,Y+14,11,[.70,.62,.46]);M.box(x,Y,z,44,3,74,marb);M.box(x,Y+3,z,40,2,70,sh(marb,.95));for(let k=0;k<9;k++)for(const s of[-1,1])M.cone(x+s*16,Y+5,z-30+k*7.5,2,1.6,22,10,marb);for(const e of[-1,1])for(let k=1;k<4;k++)M.cone(x-16+k*8,Y+5,z+e*30,2,1.6,22,10,marb);M.box(x,Y+27,z,37,4,66,marb);for(const s of[-1,1])M.quad([x-19,Y+31,z+s*33],[x+19,Y+31,z+s*33],[x,Y+40,z+s*33],[x,Y+40,z+s*33],sh(marb,.96));for(const s of[-1,1])M.quad([x+s*19,Y+31,z-33],[x+s*19,Y+31,z+33],[x,Y+40,z+33],[x,Y+40,z-33],[.80,.55,.40]);for(let k=0;k<4;k++)cypress(M,x+38,Y-12,z-24+k*16,1.3)}
function caldera(M,x,y,z){const s=Math.sign(x)||1;for(let k=-8;k<=8;k++){const h=40+hs(k,9)*16-Math.abs(k)*1.4,Z=z+k*22,X=x+hs(k,3)*20;M.box(X,-10,Z,44,h*.5+10,26,[.42,.24,.18]);M.box(X+s*3,h*.5,Z,40,h*.3,25,[.62,.36,.22]);M.box(X+s*6,h*.8,Z,36,h*.2,24,[.30,.20,.20]);for(let j=0;j<4;j++)whiteHouse(M,X-s*(10-j*7),h-4+j*4.5+hs(k,j)*3,Z+(hs(j,k)-.5)*18,hs(k*7,j))}for(let k=0;k<3;k++){boat(M,x-s*(70+k*18),z-60+k*70,1+k,[.98,.98,.96])}}
function windmills(M,x,y,z){const Y=Math.max(y,4)+10;M.cone(x,-14,z,70,44,Y+14,10,[.68,.58,.42]);for(let k=-1;k<=1;k++){const X=x+k*24,Z=z+Math.abs(k)*8;M.cone(X,Y,Z,7,6,16,12,[.98,.98,.95]);M.cone(X,Y+16,Z,7,0,7,12,[.55,.40,.24]);const c=[X,Y+15,Z+7.5];for(let a=0;a<8;a++){const t=a*.785+k;M.bar(c,[X+Math.cos(t)*11,Y+15+Math.sin(t)*11,Z+7.5],.25,[.45,.32,.20]);M.quad(c,[X+Math.cos(t)*11,Y+15+Math.sin(t)*11,Z+7.6],[X+Math.cos(t+.28)*10,Y+15+Math.sin(t+.28)*10,Z+7.6],c,[.98,.95,.86])}}}
/* ----- down in the Triangle ----- */
function sunkCity(M,x,y,z){const s=[.46,.66,.60],d=[.30,.48,.46],g=[.96,.80,.30];for(let k=0;k<30;k++){const a=k*2.4,r=24+hs(k,1)*80,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,h=4+hs(k,4)*22;M.cone(X,-14,Z,3.6,3,14+h,8,k%3?s:d);if(k%3===0)M.box(X,h,Z,10,2.4,10,s)}for(let k=0;k<4;k++)M.box(x,-12+k*7,z,62-k*13,7,62-k*13,k%2?s:d);M.blob(x,18,z,16,15,16,g,14,9);M.cone(x,31,z,2,0,18,8,g);for(const a of[-1,1]){const X=x+a*52;M.cone(X,-14,z+20,8,6,30,10,d);M.blob(X,21,z+20,7,8,7,s,10,8);for(const e of[-2.6,2.6])M.blob(X+e,23,z+26.4,1.5,1.5,1,[.5,1,.8],6,4,12)}
 /* the sign. ancient, and very clear about it */M.bar([x-12,-6,z+52],[x-12,39,z+52],.8,[.5,.36,.2]);M.bar([x+12,-6,z+52],[x+12,39,z+52],.8,[.5,.36,.2]);M.box(x,38,z+52,34,11,1,[.98,.96,.90]);for(const s_ of[-1,1])txt(M,'NO WAKE',[x,43.5,z+52+s_*.6],[s_,0,0],[0,1,0],6,[.75,.10,.10],0,1.2)}
function duck(M,x,y,z){const c=[1,.82,.08],o=[1,.46,.05];M.blob(x,13,z,34,22,42,c,18,12);M.blob(x,28,z-32,11,13,16,c,10,7);M.blob(x,44,z+24,19,19,19,c,16,11);M.blob(x,40,z+44,9,3.6,11,o,10,6);M.blob(x,36,z+42,7,2,9,sh(o,.8),10,5);for(const s of[-1,1]){M.blob(x+s*31,14,z-4,6,11,22,sh(c,.92),10,7);M.blob(x+s*9,50,z+40.5,6,4.6,1.4,[.05,.05,.07],10,6)}M.box(x,50.5,z+41.6,8,1.2,1,[.05,.05,.07]);for(let k=0;k<12;k++){const a=k/12*6.283;M.blob(x+Math.cos(a)*48,0,z+Math.sin(a)*55,9,1.2,9,[.93,.97,1],7,3)}boat(M,x+70,z+30,2,[.75,.12,.1])}
/* the still part is only the churned up water. the arms are drawn every frame so they can move */
function cthulhu(M,x,y,z){for(let k=0;k<54;k++){const a=k*2.4,r=14+hs(k,3)*92;M.blob(x+Math.cos(a)*r,0,z+Math.sin(a)*r,4+hs(k,5)*9,.9,4+hs(k,7)*9,hs(k,9)<.5?[.93,.97,1]:[.62,.86,.86],7,3)}}
/* nine of them. each one: where it comes up, how long, how thick, and its own timing */
const TENT=[[0,0,150,12,0],[-42,16,112,9,1.3],[44,10,120,9.5,2.6],[-22,-40,96,8,3.9],[30,-36,104,8.5,5.1],[-68,-14,78,6.5,.7],[70,-20,84,7,2],[-30,48,72,6,4.4],[36,50,90,7,5.8]];
function tentMesh(){if(meshes.tent)return;const M=MB();M.cone(0,0,0,1,.86,1.08,12,[.20,.44,.34]);for(const h of[.25,.7])M.blob(0,h,.96,.34,.16,.16,[.93,.62,.66],8,5);meshes.tent=mesh(M.o);
 const J=MB();J.blob(0,0,0,1,1,1,[.19,.42,.32],12,8);meshes.tentj=mesh(J.o);
 const C=MB();C.blob(0,0,0,7,7,7,[.45,.28,.14],12,9);C.bar([0,5,0],[4,19,0],.6,[1,1,1]);C.bar([-2,6,0],[-7,17,0],.3,[.9,.9,.9]);C.cone(-7,15,0,7,0,4.5,10,[1,.24,.36]);meshes.coco=mesh(C.o)}
const seg3=(P,a,b,w)=>{const v=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...v)||1,d=v.map(q=>q/L),r=nrm(crs(d,Math.abs(d[2])>.9?[1,0,0]:[0,0,1])),f=crs(d,r);put(P,meshes.tent,basis([r[0]*w,r[1]*w,r[2]*w],v,[f[0]*w,f[1]*w,f[2]*w],a));put(P,meshes.tentj,basis([w*.9,0,0],[0,w*.9,0],[0,0,w*.9],b))};
function tentDraw(P){boatDraw(P);atlPlanes(P);if(!W||W.i!==38)return;const l=lmMesh.find(q=>q.l.id==='cthulhu');if(!l)return;tentacles(P,l.x,l.z,1,2);
 const g=F.grab;if(g){const a=[l.x,-7,l.z],c=[l.x,Math.max(120,g.tip[1]+60),l.z],N=18;let p=a;for(let k=1;k<=N;k++){const q=k/N,n=[0,1,2].map(i=>(1-q)*(1-q)*a[i]+2*(1-q)*q*c[i]+q*q*(g.tip[i]-(i===1?3:0))+(i!==1?Math.sin(q*9+F.t*5)*5*q*(1-q):0));seg3(P,p,n,9*(1-q*.88));p=n}
  if(g.t>1.2)for(let k=0;k<9;k++){const u=k*.8;seg3(P,[p[0]+Math.cos(u)*3,p[1]+(k-2)*.45,p[2]+Math.sin(u)*3],[p[0]+Math.cos(u+.8)*3,p[1]+(k-1)*.45,p[2]+Math.sin(u+.8)*3],.85)}}}
function tentacles(P,cx,cz,sc,cup){tentMesh();const t=F.t*.62,N=15;
 TENT.forEach(([ox,oz,len,rad,ph],i)=>{const out=Math.atan2(ox,oz||1),seg=len*sc/N;let p=[cx+ox,-7,cz+oz];
  for(let k=0;k<N;k++){const q=k/N,lean=(i?.24:0)+q*q*(1.5*Math.sin(t*.8+ph)+.55)+q*.75*Math.sin(t*1.5-k*.42+ph),side=q*1.25*Math.sin(t*1.1-k*.36+ph*1.7),
    d=nrm([Math.sin(out)*Math.sin(lean)+Math.cos(out)*Math.sin(side),Math.cos(lean)*Math.cos(side),Math.cos(out)*Math.sin(lean)-Math.sin(out)*Math.sin(side)]),
    r=nrm(crs(d,[-Math.sin(out),0,-Math.cos(out)])),f=crs(d,r),w=rad*sc*(1-q*.86),n=[p[0]+d[0]*seg,p[1]+d[1]*seg,p[2]+d[2]*seg];
   put(P,meshes.tent,basis([r[0]*w,r[1]*w,r[2]*w],[d[0]*seg,d[1]*seg,d[2]*seg],[f[0]*w,f[1]*w,f[2]*w],p));put(P,meshes.tentj,basis([w*.9,0,0],[0,w*.9,0],[0,0,w*.9],n));p=n}
  /* one of them has a drink */if(i===cup)put(P,meshes.coco,basis([1,0,0],[0,1,0],[0,0,1],p))})}

/* ----- the legs ----- */
const CHAP={
 eu:{n:'Europe',i:'🌍',legs:[31,32,33,34,35],sub:'Jet only. Iceland, England, Paris, Greece'},
 bm:{n:'The Bermuda Triangle',i:'🔺',legs:[36,37,38],sub:"Kyle has his camera. Donny has opinions"}};
const EUL={
 31:{a:'kw',b:'ice',L:21000,pay:16000,fish:'mahi',to:'sigga',jet:1,t:'Across the pond',wx:'clear',t0:1.1,t1:2.6,seg:[[0,'keys'],[.09,'sea'],[.74,'ice']],brief:'The long way over the Atlantic to Iceland. Volcano on the left. Do not land on it.'},
 32:{a:'ice',b:'eng',L:16000,pay:15000,fish:'wahoo',to:'nigel',jet:1,t:'Green fields of England',wx:'overcast',t0:1.8,t1:2.6,seg:[[0,'ice'],[.12,'sea'],[.56,'eng']],brief:'White cliffs, big stones and a castle. It is cloudy, because of course it is.'},
 33:{a:'eng',b:'par',L:14500,pay:16500,fish:'lobster',to:'margaux',jet:1,t:'Dinner in Paris',wx:'clear',t0:3,t1:4.2,seg:[[0,'eng'],[.2,'sea'],[.34,'fra'],[.72,'par']],river:.86,brief:'Over the Channel and into Paris as the lights come on. Lobster for a very serious chef.'},
 34:{a:'par',b:'grc',L:17000,pay:19000,fish:'grouper',to:'yiannis',jet:1,t:'We love Greece',wx:'clear',t0:2,t1:3.1,seg:[[0,'par'],[.14,'fra'],[.46,'sea'],[.68,'grc']],brief:'South until the water turns that color. White houses, blue domes, no notes.'},
 35:{a:'grc',b:'kw',L:22000,pay:24000,fish:'kingfish',to:'sunny',jet:1,t:'The long way home',wx:'squall',t0:1.6,t1:3.7,seg:[[0,'grc'],[.14,'sea'],[.86,'keys']],brief:'All the way home to Key West. Sunny has been holding your sandwich since June.'},
 36:{a:'kw',b:'bda',L:12500,pay:9000,fish:'yellowtail',to:'kyle',ride:'suncity',rn:'that city under the water',t:'The city under the water',wx:'clear',t0:2,t1:2.8,seg:[[0,'keys'],[.1,'sea'],[.82,'bda']],brief:'Kyle heard there is a lost city out here. He charged one battery.'},
 37:{a:'bda',b:'kw',L:12500,pay:10500,fish:'mahi',to:'kyle',ride:'bigduck',rn:'whatever that yellow thing is',t:'The yellow thing',wx:'overcast',t0:2.5,t1:3.4,seg:[[0,'bda'],[.16,'sea'],[.88,'keys']],brief:'Fishermen keep reporting something very large and very yellow.'},
 38:{a:'kw',b:'bda',L:13000,pay:18000,fish:'sword',to:'kyle',ride:'cthulhu',rn:'whatever owns those arms',t:'Something green',wx:'clear',t0:2.7,t1:3.3,seg:[[0,'keys'],[.1,'sea'],[.82,'bda']],brief:'Something green is moving out in the Triangle. Kyle would like all of it in one picture.'}};
/* the crossings are long now. everything keeps its distance from the ends, and the extra goes into open ocean */
const STRETCH={31:[30000,.4],32:[28000,.35],33:[28000,.27],34:[31000,.57],35:[35000,.5]},strF={};
for(const[i,g]of Object.entries(EUL)){const s=STRETCH[i];if(s){const[L,sp]=s,o=g.L,m=f=>(f*o+(f>sp?L-o:0))/L;strF[i]=m;g.seg=g.seg.map(([f,b])=>[m(f),b]);if(g.river)g.river=m(g.river);g.L=L;g.wx='atl'}g.seg=g.seg.map(([f,b])=>[f,b==='sea'?'atl':b])}
for(const[i,g]of Object.entries(EUL))LEGS[i]={wind:[4,1],...g};
/* what gets said on the way. [how far along, who, what] */
const EUSAY={
 31:[[.12,'Kyle',"That was the last of Florida. I brought one sweatshirt."],[.34,'Donny',"Y'all are over the whole ocean? I been over a pond. It had a gator."],[.6,'Kyle','Donny, what time is it there?'],[.66,'Donny',"Same as always. Suppertime."],[.86,'Kyle','That mountain is smoking. Is it supposed to be smoking?']],
 32:[[.08,'Kyle','Waterfall! Rainbow! Do not tell anyone I got emotional.'],[.5,'Donny',"England. Ask the King does he deer hunt."],[.76,'Kyle','Somebody stacked those rocks and just left.'],[.8,'Donny',"Sounds like my cousin's carport."]],
 33:[[.1,'Kyle','Big clock. I am legally required to say something. Cheerio.'],[.4,'Donny',"Paris. Don't order nothin' you can't say. Point at it."],[.6,'Kyle','Purple fields. It smells like a candle store from up here.'],[.9,'Kyle','There it is. The big pointy one. Matt. MATT.']],
 34:[[.3,'Donny',"Greece, huh. Get me one of them hats."],[.74,'Kyle','Look at that water. I am not leaving. You can have the plane.'],[.9,'Kyle','Blue roofs. They matched them all. Nobody in Clinton matches anything.']],
 35:[[.12,'Kyle','Goodbye Greece. I kept a rock.'],[.45,'Donny',"Y'all still up there? I done ate twice and took a nap."],[.66,'Kyle','Just water. So much water. I have named a cloud.'],[.88,'Donny',"Bring me somethin'. Not a magnet. I got magnets."]],
 36:[[.3,'Kyle','Welcome to the Triangle. The compass is doing a little dance.'],[.4,'Donny',"Mine does that too. I just quit lookin' at it."]],
 37:[[.34,'Donny',"Big yellow thing? That's a school bus. Y'all found a bus."],[.42,'Kyle','Donny, it is floating.'],[.46,'Donny','Then it is a good bus.']],
 38:[[.28,'Kyle','The fish finder just said "no thank you."'],[.38,'Donny',"If it's got tentacles, that's calamari. Bring a big pot."]]};
/* and what Donny makes of the pictures */
const EUGOT={36:["A whole city and they forgot to build a boat ramp.","Zoom in. Is that a NO WAKE sign? Even Atlantis got rules."],37:["That ain't a bus. I owe y'all a apology.","Wearin' sunglasses. That duck's got more swag than me."],38:["That's a lot of arms and one of 'em's got a drink. He's on PTO.","Tell him whatever he is, Virgo season's mine."]};
function chapTick(dt){chapSayTick(dt);atlTick(dt);if(F.job.chap&&F.job.ride&&F.rq&&!F.rq.done&&F.air&&Math.hypot(F.rq.x-F.x,F.rq.z-F.z)<1600&&!F.said.c400){F.said.c400=1;radio('Closer than that. Four hundred feet or it is just a picture of water.','Kyle')}
 if(F.job.story&&F.job.leg===38&&F.rq&&F.rq.done===1&&mode==='fly'&&F.air){F.gat=F.gat||F.t;if(F.t-F.gat>1.6){grabStart();return}}
const L=EUSAY[F.job.leg];if(!L||!F.job.story)return;if(F.air&&(F.phase==='cruise'||F.phase==='approach')){const p=-F.z/W.L,k=F.chk||0;if(k<L.length&&p>=L[k][0]&&F.t-(F.cht||-9)>6){F.chk=k+1;F.cht=F.t;radio(L[k][2],L[k][1])}}
 const g=EUGOT[F.job.leg];if(g&&F.rq&&F.rq.done===1){F.gt=F.gt||F.t;const n=F.gn||0;if(n<g.length&&F.t-F.gt>4.5+n*6){F.gn=n+1;F.cht=F.t;radio(g[n],'Donny')}}}
Object.assign(ATC.approach,{ice:['Iceland tower. It is chilly. Runway is the grey stripe on the black stuff.'],eng:['Cheerio. You are cleared to land, mind the sheep.'],par:['Bonsoir. Paris welcomes you. Try to land with some style.'],grc:['Kalimera, captain. Runway is by the sea. Everything is by the sea.'],bda:['Bermuda tower. You made it. Most do.']});
for(const[id,n,f,x,e,fact,fn]of[
 ['volcano',31,.9,-560,'🌋','It last erupted whenever Kyle stops asking.',volcano],['falls3',31,.855,390,'🌈','Another one. Iceland is showing off.',waterfall],['falls4',31,.975,-330,'🌈','Matt wants to fish it.',waterfall],['falls5',32,.075,360,'🌈','One for the road.',waterfall],['geyser2',31,.875,-290,'⛲','This one has a temper too.',geyser],['geyser',31,.945,250,'⛲','Goes off every few minutes. No warning, no manners.',geyser],
 ['falls',32,.055,-290,'🌈','Cold enough that the rainbow wears a jacket.',waterfall],['cliffsw',32,.578,-420,'⛰️','Chalk. A lot of chalk.',cliffs],['cliffse',32,.578,420,'⛰️','Chalk. More chalk.',cliffs],['henge',32,.76,-230,'🪨','Older than the pyramids. Younger than JimDawg\'s truck.',stonehenge],['castle',32,.89,300,'🏰','One owner. Very drafty.',castle],
 ['clock',33,.06,270,'🕰️','The bell inside is the one called Big Ben.',bigClock],['bridge',33,.14,-250,'🌉','It opens for tall boats.',towerBridge],['cathedral',33,.795,-290,'⛪','Gargoyles included at no charge.',cathedral],['arch',33,.905,270,'🏛️','A roundabout nobody has ever left.',arch],['eiffel',33,.93,-250,'🗼','Built for a fair. They kept it.',eiffel],
 ['eiffel2',34,.035,260,'🗼','One more look on the way out.',eiffel],['santorini',34,.86,360,'🔵','The whole town is built on the rim of a volcano.',caldera],['temple',34,.91,-300,'🏛️','Columns. Still standing. Show off.',temple],['mills',34,.955,240,'🌾','For grinding grain and posing in pictures.',windmills],
 ['santorini2',35,.05,-340,'🔵','Wave.',caldera],['temple2',35,.09,300,'🏛️','Still standing.',temple],
 ['suncity',36,.55,330,'🔱','Not on any chart. Has a NO WAKE zone.',sunkCity],['bigduck',37,.52,-300,'🦆','Nobody will say whose it is.',duck],['cthulhu',38,.56,320,'🐙','Ancient, terrible, and holding a drink.',cthulhu]]){
 LMK.push({id,leg:n,f,x,n:{volcano:'The volcano',falls3:'Waterfall',falls4:'Waterfall',falls5:'Waterfall',geyser2:'Geyser',geyser:'The geyser',falls:'Waterfall',cliffsw:'White cliffs',cliffse:'',henge:'Stonehenge',castle:'The castle',clock:'Big Ben',bridge:'Tower Bridge',cathedral:'Notre Dame',arch:'Arc de Triomphe',eiffel:'Eiffel Tower',eiffel2:'Eiffel Tower',santorini:'Santorini',temple:'The Parthenon',mills:'Windmills',santorini2:'Santorini',temple2:'The Parthenon',suncity:'???',bigduck:'???',cthulhu:'???'}[id],e,fact,b(M,X,y,Z){fn(M,X,y,Z)}})}
for(const l of LMK)if(strF[l.leg])l.f=strF[l.leg](l.f);VOL.f=strF[31](VOL.f);for(const i in strF)for(const r of EUSAY[i]||[])r[0]=strF[i](r[0]);
Object.assign(BIG,{suncity:[55,820],bigduck:[60,780],cthulhu:[80,860]});
Object.assign(BIGHIT,{suncity:[18,18,34],bigduck:[30,40,62],cthulhu:[20,20,90],eiffel:[22,22,200],eiffel2:[22,22,200],clock:[10,10,126],arch:[24,10,46],cathedral:[16,40,80],castle:[40,40,45]});

/* ----- people ----- */
Object.assign(LOOK,{sigga:{shirt:[.82,.20,.18],pants:[.20,.22,.28],hair:[.92,.82,.56],long:1,skin:[.93,.74,.62],smile:1},nigel:{shirt:[.30,.36,.22],pants:[.45,.36,.26],hair:[.62,.60,.58],skin:[.90,.68,.56]},margaux:{shirt:[.97,.97,.95],pants:[.14,.14,.16],hair:[.22,.13,.09],long:1,skin:[.90,.70,.56]},yiannis:{shirt:[.14,.34,.66],pants:[.90,.88,.80],hair:[.14,.10,.08],skin:[.76,.54,.38],smile:1}});
Object.assign(HOST,{
 ice:{n:'Sigga',sub:"Sigga's Hot Spring Bakery",at:"Sigga's Hot Spring Bakery",look:'sigga',wall:[.78,.20,.16],roof:[.93,.94,.96],aw:[.12,.30,.45],say:["The bread was baked in the ground. Do not ask which part."]},
 eng:{n:'Nigel',sub:'The Soggy Trout',at:'The Soggy Trout',look:'nigel',wall:[.66,.34,.24],roof:[.24,.24,.28],aw:[.14,.34,.22],say:["Lovely weather. That is not sarcasm, it has almost stopped."]},
 par:{n:'Chef Margaux',sub:'Chez Margaux',at:'Chez Margaux',look:'margaux',wall:[.94,.89,.76],roof:[.30,.35,.44],aw:[.62,.10,.16],say:["If you shook it, I will know."]},
 grc:{n:'Yiannis',sub:"Yiannis' Taverna",at:"Yiannis' Taverna",look:'yiannis',wall:[.98,.98,.96],roof:[.10,.38,.78],aw:[.10,.38,.78],say:["Sit! Eat! Then fly. No, eat again. Then fly."]},
 bda:{n:'Winston',sub:'Triangle Snack Bar',at:'Triangle Snack Bar',look:'nigel',wall:[1,.62,.66],roof:[.98,.98,.96],aw:[.10,.62,.66],say:["If your watch runs backwards, that is normal here."]}});
Object.assign(PEOPLE,{
 sigga:{n:'Sigga',at:'ice',e:'🥖',ok:["Florida fish in Iceland. My grandmother would not believe you.","Still cold. So is everything. Well done."],bad:["It arrived. Parts of it arrived flatter."]},
 nigel:{n:'Nigel',at:'eng',e:'☂️',ok:["Brilliant. Fish and chips will never be the same.","You landed in this? Sit down, have a cup of tea."],bad:["Bit of a bumpy one, that. Tea will fix it."]},
 margaux:{n:'Chef Margaux',at:'par',e:'👩‍🍳',ok:["Magnifique. You may stay for dinner.","It is perfect. I am annoyed."],bad:["This lobster has been through something."]},
 yiannis:{n:'Yiannis',at:'grc',e:'🫒',ok:["Opa! You bring fish to Greece, you are family now.","Sit, sit. You are not leaving before dessert."],bad:["No problem! We make soup."]},
 sunny:{n:'Sunny',at:'kw',e:'🐓',ok:["You went all the way around and came back hungry. Welcome home."],bad:["Jet lag, huh. Sit before you fall down."]}});

/* ----- the airfields over there ----- */
function euTown(M,L,y,z,spot,id){const H=HOST[id];
 if(id==='bda'){for(let k=0;k<12;k++)house(M,150+(k%3)*30,y,z-130-Math.floor(k/3)*40,12,10,5,pick3(k*.29,[[1,.62,.66],[.55,.86,.82],[1,.86,.45],[.72,.70,.95]]),[.98,.98,.96],-1.57);for(let k=0;k<14;k++)palm(M,128+hs(k,2)*110,y,z-90-k*30,1.1);lighthouse(M,226,y,z-380,30,[.98,.98,.96],[.86,.20,.16],4)}
 if(id==='ice'){for(let k=0;k<7;k++)house(M,160+(k%2)*34,y,z-150-k*40,13,10,6,pick3(k*.31,[[.80,.18,.14],[.16,.40,.66],[.95,.78,.18],[.20,.52,.38],[.94,.93,.90]]),[.90,.92,.95],-1.57);M.cone(150,y-.02,z-470,26,24,.5,18,[.80,.82,.80]);M.cone(150,y+.3,z-470,22,22,.3,18,[.30,.78,.84]);for(let k=0;k<6;k++)plume(M,138+hs(k,1)*26,y+1,z-482+hs(k,2)*26,.6,4);L.push({x:150,y:18,z:z-470,t:'Hot spring'})}
 if(id==='eng'){for(let k=0;k<10;k++)house(M,158+(k%2)*30,y,z-130-Math.floor(k/2)*38,12,11,7,pick3(k*.23,[[.66,.34,.24],[.93,.90,.82],[.74,.66,.50]]),[.28,.28,.32],-1.57);M.box(215,y,z-420,9,32,9,[.66,.62,.54]);M.cone(215,y+32,z-420,7,0,18,4,[.30,.34,.38]);for(let k=0;k<3;k++){M.box(112+k*9,y,z-180-k*50,1.8,3.4,1.8,[.80,.08,.08]);M.box(112+k*9,y+3.4,z-180-k*50,2,.4,2,[.70,.06,.06])}for(let k=0;k<9;k++)tree(M,240+hs(k,4)*30,y-.4,z-110-k*44,1.3,[.20,.40,.16])}
 if(id==='par'){for(let k=0;k<12;k++)parisBlock(M,160+(k%2)*40,y,z-140-Math.floor(k/2)*64,26,50,hs(k,5));for(let k=0;k<16;k++)tree(M,128,y-.4,z-110-k*27,.9,[.28,.50,.20]);for(let k=0;k<5;k++){const Z=z-150-k*48;M.cone(112,y,Z,.1,.1,3,5,[.2,.2,.2]);M.cone(112,y+3,Z,2.4,0,1.2,10,k%2?[.72,.10,.14]:[.96,.94,.88])}}
 if(id==='grc'){for(let k=0;k<22;k++)whiteHouse(M,150+(k%4)*19+hs(k,1)*6,y+.5,z-130-Math.floor(k/4)*40,hs(k,3));for(let k=0;k<10;k++)cypress(M,130+hs(k,5)*10,y,z-110-k*38,1.1);for(let k=0;k<3;k++)boat(M,-92,z-90-k*30,1.57,[.98,.98,.96])}
 if(H)L.push({x:150,y:26,z:z-60,t:H.at,ap:1})}

/* ----- the menu ----- */
const hasJet=()=>(SAVE.own||[]).some(id=>id==='jet'||id==='gulf');
const chapOpen=k=>!!SAVE.best[13]&&(k!=='eu'||hasJet());
const chapNow=k=>CHAP[k].legs.find(i=>!SAVE.best[i]);
const legOpen=(k,i)=>chapOpen(k)&&CHAP[k].legs.slice(0,CHAP[k].legs.indexOf(i)).every(j=>SAVE.best[j]);
/* his own login gets a door straight to the tentacles and the boat, for trying them out */
const testRows=()=>htMine()?'<h3>Test, only you see this</h3><button class="row_" data-try="38"><i>🐙</i><span class="mid"><b>Tentacle grab</b><small>Get within 400 feet. Does not count toward your game</small></span><strong>›</strong></button><button class="row_" data-try="boat"><i>🚤</i><span class="mid"><b>Thomas\'s boat run</b><small>Skip straight to the water</small></span><strong>›</strong></button>':'';
const chapRows=()=>testRows()+(!SAVE.best[13]?'':'<h3>Far away places</h3>'+Object.entries(CHAP).map(([k,c])=>{const n=c.legs.filter(i=>SAVE.best[i]).length,need=k==='eu'&&!hasJet();return`<button class="row_" data-fv="ch_${k}"><i>${c.i}</i><span class="mid"><b>${c.n}</b><small>${need?'Buy the Citation Jet to cross the ocean':n===c.legs.length?'All done. Fly them again':c.sub}</small></span><strong>${n}/${c.legs.length} ›</strong></button>`}).join(''));
const chapUI=(k,back)=>{const c=CHAP[k];return back(c.n)+(k==='bm'&&SAVE.sunk?`<button class="row_" data-boat="1"><i>🚤</i><span class="mid"><b>Thomas to the rescue</b><small>Drive the boat out and get Matt and Kyle</small></span><strong>›</strong></button>`:'')+(k==='eu'&&!hasJet()?'<p class="fine">Nothing smaller than a jet makes it across. The Citation is waiting in the hangar.</p>':'')+`<div class="mg">${c.legs.map((i,n)=>{const g=LEGS[i],lock=!legOpen(k,i);return`<button class="pc ${lock?'lock':''}" data-mission="${i}" ${lock?'disabled':''}>${postcard(g.b==='kw'?'kw':g.b,g.t1)}<b>${n+1}. ${g.t}</b><small>${lock?'Locked':SAVE.best[i]?'Done. Fly it again':'Up next'}</small></button>`}).join('')}</div>`};
const chapNext=i=>{const k=Object.keys(CHAP).find(k=>CHAP[k].legs.includes(i)),n=k&&chapNow(k);return n&&legOpen(k,n)?`<button class="go" data-next="${n}">Next: ${LEGS[n].t}</button>`:''};
const euJob=i=>{const g=EUL[i];return g.ride?{to:'kyle',ride:{w:'kyle',id:g.ride,n:g.rn},rev:0,chap:1,reg:1}:{to:g.to,rev:0,chap:1}};
