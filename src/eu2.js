/* ===== the old cities, done properly: London on its river, Paris, and Athens under its rock ===== */
function grow(k,fn){return(M,x,y,z)=>{const i=M.o.length;fn(M,x,y,z);const o=M.o;for(let j=i;j<o.length;j+=10){o[j]=x+(o[j]-x)*k;o[j+1]=y+(o[j+1]-y)*k;o[j+2]=z+(o[j+2]-z)*k}}}
/* where a sight stands on this trip, in route coordinates */
const spotC={w:null,m:{}};const euSpot=id=>{if(spotC.w!==W){spotC.w=W;spotC.m={}}let s=spotC.m[id];if(s===undefined){const l=LMK.find(q=>q.leg===W.i&&q.id===id);s=spotC.m[id]=l?[l.x,-W.L*l.f]:null}return s};
const inLondon=z=>W.i===33&&z>-2700&&z<900,thames=z=>{const b=euSpot('bridge');return b?b[0]+50*Math.sin((z-b[1])/420):-9999};
const athD=(x,z)=>{const a=euSpot('temple')||euSpot('temple2');return a?Math.hypot(x-a[0],z-a[1]):1e9};
/* how much room each sight keeps clear of houses */
const ROOM={eiffel:170,eiffel2:170,arch:75,cathedral:95,louvre:120,sacre:110,clock:90,eye:95,stpaul:90,bridge:110,temple:190,temple2:190};
const euClear=(x,z)=>Object.entries(ROOM).every(([id,R])=>{const s=euSpot(id);return!s||Math.hypot(x-s[0],z-s[1])>R});
/* the avenues run out from the arch like spokes */
const avenue=(x,z)=>{const a=euSpot('arch');if(!a)return false;const dx=x-a[0],dz=z-a[1],d=Math.hypot(dx,dz);if(d>1400)return false;const t=((Math.atan2(dz,dx)%.524)+.524)%.524;return Math.min(t,.524-t)*d<24};

function londonCell(M,x,z,r){if(Math.abs(x-thames(z))<105||!euClear(x,z))return;
 if(r>.93){const H=70+hs(x|0,z|0)*70,g=pick3(r*31,[[.42,.62,.74],[.60,.72,.78],[.30,.46,.60]]);hit(x,z,13,13,4+H);if(r>.965)M.cone(x,4,z,17,1,H+40,4,g,13,.785);else M.blob(x,4+H*.5,z,15,H*.56,15,g,12,9,13,.2);return}
 if(r>.84){for(let k=0;k<9;k++)tree(M,x-22+(k%3)*22,3.6,z-22+Math.floor(k/3)*22,1.15,[.24,.46,.18]);return}
 for(const s of[-1,1]){const X=x+s*19,h=9+hs(X|0,z|0)*7,c=pick3(hs(z|0,X|0),[[.64,.30,.22],[.76,.66,.50],[.88,.85,.78],[.52,.26,.20],[.70,.55,.40]]);hit(X,z,11,28,4+h+4);M.box(X,4,z,22,h,56,c,3);M.box(X,4+h,z,23,.7,57,sh(c,.8));M.box(X,4+h+.7,z,13,2.6,54,[.27,.28,.32]);for(let k=-2;k<=2;k++)M.box(X,4+h+3,z+k*11,3,3,2,[.60,.34,.26])}}
function athensCell(M,x,z,r){if(athD(x,z)<200)return;for(let k=0;k<9;k++){const X=x-30+(k%3)*30+(hs(k,x|0)-.5)*9,Z=z-30+Math.floor(k/3)*30+(hs(z|0,k)-.5)*9,q=hs(X|0,Z|0),h=5+q*9,w=15+hs(k,z|0)*9;if(q>.9){cypress(M,X,3.6,Z,1.3);continue}const c=pick3(q*13,[[.98,.97,.93],[.94,.89,.78],[.96,.92,.84],[.90,.78,.62]]);hit(X,Z,w/2,w/2,4+h+2);M.box(X,4,Z,w,h,w*.85,c,3);if(q<.55)M.box(X,4+h,Z,w*.92,1.6,w*.78,[.74,.38,.24]);else M.box(X,4+h,Z,w*.5,2,w*.4,sh(c,.9))}}

/* ----- the tower, curved and latticed, with the lawns at its feet ----- */
function eiffelNew(M,x,y,z){const H=300,C=[.55,.40,.26],C2=[.66,.50,.32],N=14,wAt=t=>3+62*Math.pow(1-t,2.6),P=(s,u,t,f=1)=>[x+s*wAt(t)*f,y+t*H,z+u*wAt(t)*f];
 M.box(x,y-3,z,170,3.4,300,[.34,.52,.22]);M.box(x,y+.45,z,26,.2,300,[.86,.80,.66]);for(let k=-6;k<=6;k++)for(const s of[-1,1])if(Math.abs(k)>3)tree(M,x+s*70,y,z+k*22,1.3,[.22,.42,.16]);
 for(const s of[-1,1])for(const u of[-1,1]){for(let k=0;k<N;k++){const a=k/N,b=(k+1)/N,r=4.6*(1-a)+.9;M.bar(P(s,u,a),P(s,u,b),r,[.80,.56,.24],12);if(a<.62){M.bar(P(s,u,a,.66),P(s,u,b,.66),r*.5,C);M.bar(P(s,u,a),P(s,u,b,.66),.7,C2);M.bar(P(s,u,a,.66),P(s,u,b),.7,C2)}}M.box(x+s*62,y-2,z+u*62,20,6,20,[.72,.68,.60])}
 for(let k=0;k<N;k++){const a=k/N,b=(k+1)/N;for(const s of[-1,1]){M.bar(P(-1,s,a),P(1,s,b),.65,C2);M.bar(P(1,s,a),P(-1,s,b),.65,C2);M.bar(P(s,-1,a),P(s,1,b),.65,C2);M.bar(P(s,1,a),P(s,-1,b),.65,C2);M.bar(P(-1,s,b),P(1,s,b),.8,C);M.bar(P(s,-1,b),P(s,1,b),.8,C)}}
 /* the arches under the first floor */for(const s of[-1,1])for(const ax_ of[0,1]){let p=null;for(let k=0;k<=12;k++){const q=-1+k/6,w=wAt(.07),Y=y+H*.03+Math.sqrt(Math.max(0,1-q*q))*H*.13,v=ax_?[x+s*w,Y,z+q*w]:[x+q*w,Y,z+s*w];if(p)M.bar(p,v,1.9,C2);p=v}}
 for(const[t,pad,th]of[[.19,1.22,7],[.39,1.25,6],[.90,1.7,5]]){const w=wAt(t)*pad*2;M.box(x,y+t*H-th/2,z,w,th,w,C2);M.box(x,y+t*H+th/2,z,w*1.05,1,w*1.05,C);for(const e of[-1,1]){M.box(x,y+t*H,z+e*w*.54,w*1.1,1.3,1,[1,.82,.40],12);M.box(x+e*w*.54,y+t*H,z,1,1.3,w*1.1,[1,.82,.40],12)}}
 M.blob(x,y+H,z,5,7,5,[.92,.80,.50],10,7,12);M.bar([x,y+H,z],[x,y+H+34,z],.9,C);M.blob(x,y+H+34,z,2.4,2.4,2.4,[1,.95,.7],8,5,12)}
function louvre(M,x,y,z){const c=[.90,.83,.68],r=[.30,.34,.44];M.box(x,y-3,z,190,3.5,170,[.82,.76,.62]);for(const[X,Z,w,l]of[[x,z-62,170,30],[x-72,z+5,28,108],[x+72,z+5,28,108]]){M.box(X,y,Z,w,22,l,c,3);M.box(X,y+22,Z,w+2,1,l+2,sh(c,.9));M.box(X,y+23,Z,w-6,6,l-6,r)}for(const X of[-72,0,72]){M.box(x+X,y,z-62,36,32,36,sh(c,1.04),3);M.cone(x+X,y+32,z-62,26,6,18,4,r,0,.785)}
 M.cone(x,y+.5,z+18,30,0,28,4,[.66,.86,.96],13,.785);for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])M.bar([x+a*21.2,y+.6,z+18+b*21.2],[x,y+28.6,z+18],.5,[.86,.90,.94]);for(const s of[-1,1]){M.cone(x+s*40,y+.5,z+34,12,12,.6,16,[.25,.55,.80]);M.cone(x+s*40,y+1,z+34,.8,.2,9,6,[.92,.96,1])}}
function sacre(M,x,y,z){const c=[.98,.96,.92],Y=y+38;M.cone(x,y-8,z,105,52,46,16,[.52,.72,.30]);for(let k=0;k<10;k++)M.box(x,y+k*3.8,z+100-k*5,18,1.4,6,[.90,.87,.80]);M.box(x,Y,z,46,22,50,c,3);const dome=(X,Z,r,h)=>{M.cone(X,Y+22,Z,r,r,h,14,c);for(let k=0;k<8;k++){const a=k*.785;M.box(X+Math.cos(a)*r,Y+22+h*.25,Z+Math.sin(a)*r,1.6,h*.55,1.6,[.32,.30,.34])}M.blob(X,Y+22+h,Z,r*1.02,r*1.45,r*1.02,c,14,9,0,.18);M.cone(X,Y+22+h+r*1.35,Z,r*.18,r*.12,r*.5,8,c);M.bar([X,Y+22+h+r*1.8,Z],[X,Y+22+h+r*2.3,Z],.4,[.95,.80,.30])};dome(x,z-6,13,20);for(const s of[-1,1]){dome(x+s*19,z+14,6,8);dome(x+s*19,z-24,6,8)}M.box(x,Y,z+27,30,16,6,c);for(let k=-1;k<=1;k++){M.blob(x+k*9,Y+9,z+30.2,3,6,.4,[.26,.22,.30],10,6)}}

/* ----- London ----- */
function parliament(M,x,y,z){const c=[.80,.66,.40],r=[.26,.34,.32];grow(1.35,bigClock)(M,x,y,z);
 M.box(x-22,y,z+95,30,26,150,c,3);M.box(x-22,y+26,z+95,26,5,146,r);for(let k=0;k<=12;k++)for(const s of[-1,1]){M.box(x-22+s*16,y,z+22+k*12.2,3,32,3,sh(c,.92));M.cone(x-22+s*16,y+32,z+22+k*12.2,2,0,9,4,c)}M.box(x-22,y,z+172,34,78,34,c,3);for(const a of[-1,1])for(const b of[-1,1])M.cone(x-22+a*17,y+66,z+172+b*17,4,0,30,6,c);M.bar([x-22,y+78,z+172],[x-22,y+108,z+172],.8,[.3,.3,.3]);M.box(x-15,y+100,z+172,13,8,.4,[.10,.18,.50]);M.box(x-15,y+102.8,z+172.3,13,2,.2,[.85,.12,.12])}
function londonEye(M,x,y,z){const R=78,C=[x,y+R+12,z],w=[.93,.95,.98],P=(a,d=0,r=R)=>[x+d,C[1]+Math.sin(a)*r,z+Math.cos(a)*r];M.box(x,y-3,z,60,3.6,190,[.66,.66,.62]);
 for(let k=0;k<32;k++){const a=k/32*6.2832,b=(k+1)/32*6.2832;M.bar(P(a),P(b),1.6,w);M.bar(P(a,0,R-6),P(b,0,R-6),.6,w);M.bar(C,P(a),.28,[.78,.82,.88]);if(k%1===0){const q=P(a,0,R+5);M.blob(q[0],q[1],q[2],3.6,3,4.6,[.55,.80,.95],9,6,13,.15)}}
 M.blob(C[0],C[1],C[2],5,5,5,[.85,.18,.16],10,7);for(const s of[-1,1]){M.bar([x+26,y,z+s*34],C,2.2,w);M.bar([x+26,y,z+s*12],C,1.4,w)}}
function stPauls(M,x,y,z){const c=[.90,.87,.78],g=[.52,.62,.60];M.box(x,y,z,38,28,96,c,3);M.box(x,y,z,74,28,30,c,3);M.box(x,y+28,z,34,3,92,g);M.cone(x,y+30,z,23,23,24,20,c,3);for(let k=0;k<20;k++){const a=k*.314;M.cone(x+Math.cos(a)*25,y+30,z+Math.sin(a)*25,1.5,1.3,22,7,sh(c,1.05))}M.cone(x,y+54,z,27,27,3,20,sh(c,.9));M.blob(x,y+60,z,22,32,22,g,20,11,0,.2);M.cone(x,y+89,z,6,5,13,10,c);M.blob(x,y+104,z,3.4,3.4,3.4,[.98,.82,.30],8,6,12);M.bar([x,y+106,z],[x,y+116,z],.6,[.98,.82,.30]);for(const s of[-1,1]){M.box(x+s*16,y,z+50,11,50,11,c,3);M.cone(x+s*16,y+50,z+50,6.5,0,18,8,g)}}

/* ----- a proper castle: an outer wall, the old keep inside it, and the village at the gate ----- */
function fortress(M,x,y,z){grow(1.35,castle)(M,x,y,z);const St=[.70,.66,.58],r=[.56,.16,.14],Y=y+3,N=10;
 for(let k=0;k<N;k++){const a=k/N*6.2832+.31,b=(k+1)/N*6.2832+.31,A=[x+Math.cos(a)*112,z+Math.sin(a)*112],B=[x+Math.cos(b)*112,z+Math.sin(b)*112],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ry=Math.atan2(-(B[1]-A[1]),B[0]-A[0]);
  if(!(Math.sin((a+b)/2)>.9)){M.box((A[0]+B[0])/2,y-6,(A[1]+B[1])/2,L,23,6,sh(St,.94),0,ry);for(let i=1;i<9;i+=2)M.box(mix(A[0],B[0],i/9),Y+14,mix(A[1],B[1],i/9),L/11,4,7,St,0,ry)}
  M.cone(A[0],y-8,A[1],9,8,38,12,St);M.cone(A[0],y+30,A[1],10,0,20,12,r);M.bar([A[0],y+48,A[1]],[A[0],y+58,A[1]],.3,[.2,.2,.2]);M.box(A[0]+3,y+54,A[1],6,3.4,.3,k%2?[.86,.16,.12]:[.14,.30,.72])}
 for(let k=0;k<14;k++){const X=x-150+k*23+hs(k,3)*8,Z=z+150+(k%2)*26+hs(3,k)*10;house(M,X,height(X,Z),Z,12,9,6,pick3(k*.37,[[.95,.90,.80],[.80,.70,.52],[.66,.34,.26]]),pick3(k*.71,[[.30,.28,.30],[.52,.24,.18],[.62,.50,.24]]),hs(k,9)*.6)}}

/* ----- the rock, and what the old Athenians put on top of it ----- */
function acropolisBig(M,x,y,z){const Y=4,T=Y+52,lime=[.80,.72,.58],m=[.97,.92,.80],ms=sh(m,.9);
 M.cone(x,Y-6,z,128,99,T-Y+4,17,sh(lime,.82));
 for(let j=0;j<3;j++)for(let k=0;k<30;k++){const a=(k+j*.37)/30*6.2832,r=124-j*11+hs(k,j+5)*14,h=14+hs(k+j,9)*24;M.box(x+Math.cos(a)*r,Y-6+j*16,z+Math.sin(a)*r,13+hs(j,k)*17,h,12+hs(k,j)*14,sh(j===1?[.74,.58,.40]:lime,.78+hs(k*3,j+1)*.34),0,-a+(hs(k,j+2)-.5)*.9)}
 for(let k=0;k<40;k++){const a=k*2.4,r=112+hs(k,31)*30;M.blob(x+Math.cos(a)*r,Y+4+hs(k,33)*26,z+Math.sin(a)*r,7,5,7,[.26,.36,.18],6,4,0,.5)}M.cone(x,T-2,z,104,104,3,22,[.86,.78,.60]);for(let k=0;k<34;k++){const a=k/34*6.2832,b=(k+1)/34*6.2832;M.bar([x+Math.cos(a)*101,T+1.5,z+Math.sin(a)*101],[x+Math.cos(b)*101,T+1.5,z+Math.sin(b)*101],2.6,[.90,.82,.64])}
 const col=(X,Z,h,r)=>{M.cone(X,T+7,Z,r,r*.8,h,10,m);M.box(X,T+7+h,Z,r*2.3,1.2,r*2.3,ms)};
 /* the Parthenon: eight across the ends, seventeen down the sides */
 for(let k=0;k<3;k++)M.box(x+14,T+1+k*2,z-8,62-k*3,2,128-k*3,k%2?ms:m);const px=x+14,pz=z-8;for(let i=0;i<8;i++)for(const s of[-1,1])col(px-25+i*50/7,pz+s*58,27,2.6);for(let i=1;i<16;i++)for(const s of[-1,1])col(px+s*25,pz-58+i*116/16,27,2.6);
 M.box(px,T+7,pz,30,22,84,sh(m,.82));M.box(px,T+35.4,pz,56,5.5,122,m);M.box(px,T+40.9,pz,58,1.4,124,ms);for(let k=-14;k<=14;k++)for(const s of[-1,1])M.box(px+s*28.1,T+36.4,pz+k*4.1,.5,3.6,1.8,[.66,.52,.36]);
 for(const s of[-1,1]){const Z=pz+s*61;M.quad([px-29,T+42,Z],[px+29,T+42,Z],[px,T+55,Z],[px,T+55,Z],m);M.quad([px+29,T+42,Z],[px-29,T+42,Z],[px,T+55,Z],[px,T+55,Z],m)}
 M.quad([px-29,T+42,pz-61],[px-29,T+42,pz+61],[px,T+55,pz+61],[px,T+55,pz-61],[.88,.66,.46]);M.quad([px+29,T+42,pz+61],[px+29,T+42,pz-61],[px,T+55,pz-61],[px,T+55,pz+61],[.84,.62,.44]);
 /* the porch of the maidens, and the gate with its long stair */
 M.box(x-62,T+1,z-30,26,18,40,m);M.box(x-62,T+19,z-30,29,3,43,ms);for(let k=0;k<6;k++)M.cone(x-47,T+1,z-47+k*7,1.5,1.2,14,8,m);M.box(x-47,T+15,z-29.5,6,2.4,40,ms);
 for(let i=0;i<6;i++)M.cone(x-20+i*8,T+1,z+86,2.2,1.8,20,10,m);M.box(x,T+21,z+86,50,4,12,ms);for(let k=0;k<14;k++)M.box(x,T-4-k*3.6,z+100+k*6,30,4,7,m);
 M.cone(x-40,T+1,z+40,.9,.9,22,8,[.55,.40,.24]);M.box(x-34,T+17,z+40,12,7.5,.4,[.12,.36,.80]);for(const h of[17.8,20.4,23])M.box(x-34,T+h,z+40.3,12,1.1,.2,[.96,.97,1]);
 for(let k=0;k<22;k++){const a=k*.83,d=138+hs(k,11)*40,X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d*1.25;if(k%3)cypress(M,X,Y-.4,Z,1.5);else tree(M,X,Y-.4,Z,1.5,[.36,.48,.24])}}
function etoile(M,x,y,z){M.cone(x,y-3,z,72,72,3.6,32,[.78,.74,.66]);M.cone(x,y+.6,z,50,50,.3,32,[.42,.42,.44]);for(let k=0;k<24;k++){const a=k*.2618;tree(M,x+Math.cos(a)*66,y,z+Math.sin(a)*66,1.1,[.24,.44,.18])}
 grow(1.55,(M,x,y,z)=>{arch(M,x,y,z);const c=[.80,.72,.56];for(const s of[-1,1])for(const e of[-1,1]){M.box(x+s*15,y+6,z+e*9.2,8,15,.6,c);M.blob(x+s*15,y+15,z+e*9.7,2.4,4.6,.7,sh(c,1.12),8,5);M.box(x+s*15,y+26,z+e*9.2,10,6,.5,c)}for(const e of[-1,1]){for(let k=-5;k<=5;k++)M.box(x+k*4,y+36,z+e*10.2,2.2,5,.4,c);M.box(x,y+33.4,z+e*10.4,50,1,.6,c);M.box(x,y+42.6,z+e*10.4,50,1.2,.8,sh(c,.9))}for(let k=0;k<3;k++)M.box(x+(k-1)*3.6,y+5,z,3.6,17,.3,[[.10,.24,.62],[.97,.97,.97],[.86,.14,.14]][k],12)})(M,x,y,z)}
function acropolis(M,x,y,z){grow(1.15,acropolisBig)(M,x,4,z)}
