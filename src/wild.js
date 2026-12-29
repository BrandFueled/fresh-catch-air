/* ===== wildlife =====
   Placed once per flight from the map itself, so herds stay where you found them. Each animal is one small mesh per
   pose; poses are shared by the whole species. Nothing moves unless you are close enough to see it move. */
const SPEC_W={
 elk:{n:'Elk',e:'🦌',k:1.75,L:1.02,B:[.30,.36,.95],c:[.72,.56,.38],neck:[.33,.22,.14],rump:[.95,.89,.74],leg:[.30,.21,.14],run:11},
 bull:{n:'Bull elk',e:'🦌',k:2.1,L:1.05,B:[.33,.40,1.02],c:[.74,.57,.37],neck:[.28,.18,.11],rump:[.95,.89,.74],leg:[.28,.19,.12],ant:'elk',run:11},
 white:{n:'White elk',e:'🤍',k:2.0,L:1.05,B:[.33,.40,1.02],c:[.95,.94,.90],neck:[.90,.88,.83],rump:[1,1,.98],leg:[.84,.82,.78],ant:'elk',run:11,rare:1},
 moose:{n:'Moose',e:'🫎',k:2.05,L:1.35,B:[.38,.46,1.08],c:[.36,.25,.17],neck:[.29,.20,.14],rump:[.34,.24,.16],leg:[.56,.50,.43],ant:'moose',hump:.20,snout:1.5,run:8},
 calf:{n:'Moose',e:'🫎',k:1.2,L:1.25,B:[.28,.33,.72],c:[.50,.31,.18],neck:[.46,.28,.17],rump:[.50,.31,.18],leg:[.55,.42,.32],snout:1.2,run:9,as:'moose'},
 deer:{n:'Mule deer',e:'🦌',k:1.55,L:.80,B:[.22,.26,.70],c:[.58,.47,.36],neck:[.50,.40,.31],rump:[.97,.95,.90],leg:[.42,.33,.25],ant:'deer',ears:1.7,run:13,bound:1},
 pron:{n:'Pronghorn',e:'🦌',k:1.5,L:.82,B:[.24,.28,.70],c:[.80,.58,.34],neck:[.93,.86,.74],rump:[1,.98,.94],leg:[.84,.70,.52],ant:'prong',run:17},
 cow:{n:'Cattle',e:'🐄',k:1.7,L:.78,B:[.40,.44,1.0],c:[.36,.16,.09],neck:[.34,.15,.09],rump:[.36,.16,.09],leg:[.30,.14,.09],snC:[.92,.88,.82],tail:1,run:5},
 griz:{n:'Grizzly bear',e:'🐻',k:1.8,L:.56,B:[.46,.44,.92],c:[.45,.31,.18],neck:[.52,.37,.23],rump:[.36,.24,.14],leg:[.24,.16,.10],hump:.30,bear:1,run:9},
 black:{n:'Black bear',e:'🐻',k:1.5,L:.52,B:[.40,.40,.82],c:[.12,.11,.12],neck:[.13,.12,.13],rump:[.11,.10,.11],leg:[.09,.09,.09],bear:1,snC:[.55,.40,.26],run:9},
 cub:{n:'Grizzly bear',e:'🐻',k:.85,L:.52,B:[.38,.38,.68],c:[.50,.35,.21],neck:[.56,.40,.25],rump:[.42,.29,.17],leg:[.28,.19,.12],bear:1,run:9,as:'griz'},
 bison:{n:'Bison',e:'🦬',k:1.95,L:.72,B:[.40,.46,1.02],c:[.40,.27,.16],neck:[.17,.11,.07],rump:[.36,.24,.14],leg:[.18,.12,.08],hump:.44,ant:'bison',big:1,run:9},
 ram:{n:'Bighorn sheep',e:'🐏',k:1.5,L:.66,B:[.30,.32,.70],c:[.50,.40,.31],neck:[.46,.36,.28],rump:[.97,.95,.90],leg:[.36,.28,.21],ant:'ram',run:8},
 goat:{n:'Mountain goat',e:'🐐',k:1.5,L:.56,B:[.34,.38,.70],c:[.96,.95,.91],neck:[.96,.95,.91],rump:[.96,.95,.91],leg:[.90,.88,.82],hump:.12,ant:'goat',run:6},
 wolf:{n:'Gray wolf',e:'🐺',k:1.45,L:.66,B:[.18,.22,.62],c:[.45,.44,.43],neck:[.36,.35,.35],rump:[.40,.39,.38],leg:[.56,.53,.48],tail:1,run:12,rare:1},
 lion:{n:'Mountain lion',e:'🐆',k:1.5,L:.58,B:[.19,.22,.80],c:[.76,.58,.38],neck:[.76,.58,.38],rump:[.74,.56,.36],leg:[.72,.55,.37],tail:2,run:13,rare:1},
 foot:{n:'???',e:'👣',k:1.55,run:4,rare:1}};
/* pose 0 stand, 1 graze, 2-5 walk, 6-7 run */
function beast(s,ps){const M=MB();if(s.n==='???'){const c=[.20,.13,.08],a=[0,0,.5,.18,-.5,-.18,.7,-.7][ps];M.loft([[-.20,.10,.10,1.05]],3,()=>[c,0]);M.vloft([[.78,.26,.20],[1.1,.33,.24],[1.55,.40,.26],[1.78,.24,.20],[1.86,.13,.14]],9,c);M.blob(0,2.0,-.05,.17,.21,.19,c,8,5);M.blob(0,1.97,-.20,.09,.09,.05,[.42,.30,.22],6,3);for(const q of[-1,1]){M.bar([q*.15,.85,0],[q*.16,.42,-q*a*.45],.12,c);M.bar([q*.16,.42,-q*a*.45],[q*.16,0,-q*a*.75+.05],.095,c);M.bar([q*.40,1.66,0],[q*.47,1.12,q*a*.5],.09,c);M.bar([q*.47,1.12,q*a*.5],[q*.44,.66,q*a*.8-.10],.075,c)}return M.o}
 const[w,h,l]=s.B,y=s.L+h*.75,hu=s.hump||0,gz=ps===1,rn=ps>5,ph=ps>1&&ps<6?(ps-2)*1.571:0,fr=s.big?1.32:1.06;
 M.loft([[-l*.98,w*.50*fr,h*.62*fr,y+.03],[-l*.62,w*.98*fr,h*1.04*fr+hu*.5,y+hu*.55],[-l*.22,w*fr,h+hu*.35,y+hu*.38],[l*.25,w*.96,h*.95,y],[l*.70,w*1.0,h*.96,y+.02],[l*.96,w*.62,h*.66,y+.04],[l*1.06,w*.16,h*.2,y+.08]],8,(i,q)=>[i>4?s.rump:i<1||s.big&&i<3?s.neck:q<-.75?sh(s.c,.82):s.c,0]);
 /* neck and head */
 const sn=(s.snout||1),nx=-l*.92,b=s.bear,hy=gz?(s.big?.52:.28):b?y+h*.35:s.big?y-.02:y+h*(s.L>.9?1.75:1.35),hz=gz?nx-(s.big?.22:.42*(s.L+.3)):b?nx-.30:s.big?nx-.26:nx-.36,hd=b?.24:s.big?.27:.15+.02*sn;
 M.bar([0,y+h*(s.big?0:.25),nx+.12],[0,hy,hz],s.big?.26:b?.24:w*.52,s.neck);M.blob(0,hy,hz-.04,hd,hd*(b?.92:1.05),hd*1.25,b||s.big?s.neck:sh(s.neck,1.1),7,5,0,.2);
 const dn=gz?-.16:-.07*sn,sc=s.snC||sh(s.neck,b?1.15:.9);M.bar([0,hy+(gz?-.02:-.01),hz-hd*.7],[0,hy+dn,hz-hd*.7-.24*sn*(b?.75:1)],hd*(b?.46:.55),sc);
 const er=s.ears||1;for(const q of[-1,1])if(b)M.blob(q*hd*.72,hy+hd*.82,hz+.04,.085,.085,.04,s.neck,6,3,0,.1);else M.tri([q*hd*.5,hy+hd*.55,hz+.02],[q*(hd*.7+.13*er),hy+hd*.8+.10*er,hz+.07],[q*hd*.4,hy+hd*.95,hz+.05],s.neck);
 /* what is on its head is how you know it from the air */
 const A=s.ant,ac=[.80,.70,.52],at=(q,x,Y,z)=>[q*x,hy+hd*.8+Y,hz+.02+z];if(A)for(const q of[-1,1]){
  if(A==='elk'){const m=[at(q,.06,0,0),at(q,.30,.34,.10),at(q,.46,.74,.34),at(q,.40,1.12,.62)];for(let i=0;i<3;i++)M.bar(m[i],m[i+1],.034-.006*i,ac);for(const[i,x,Y,z]of[[0,.16,.24,-.34],[1,.40,.50,-.26],[1,.50,.62,-.08],[2,.62,1.02,.12],[2,.58,1.18,.38]])M.bar(m[i],at(q,x,Y,z),.02,sh(ac,1.12))}
  else if(A==='moose'){M.bar(at(q,.08,-.04,0),at(q,.34,.06,.02),.045,ac);const p=[at(q,.32,.02,-.16),at(q,.62,.16,-.24),at(q,.86,.42,-.06),at(q,.80,.46,.24),at(q,.44,.14,.22)];for(let i=1;i<4;i++)M.tri(p[0],p[i],p[i+1],ac);for(let i=1;i<4;i++)M.bar(p[i],[p[i][0]+q*.10,p[i][1]+.16,p[i][2]+(i-2)*.10],.022,sh(ac,1.12))}
  else if(A==='deer'){M.bar(at(q,.05,0,0),at(q,.24,.28,.05),.02,ac);M.bar(at(q,.24,.28,.05),at(q,.22,.52,-.10),.016,ac);M.bar(at(q,.24,.28,.05),at(q,.36,.50,.10),.016,ac)}
  else if(A==='prong'){M.bar(at(q,.05,0,0),at(q,.10,.24,0),.026,[.1,.09,.09]);M.bar(at(q,.10,.24,0),at(q,.06,.32,.08),.016,[.1,.09,.09]);M.bar(at(q,.08,.13,0),at(q,.09,.18,-.09),.016,[.1,.09,.09])}
  else if(A==='ram'){let o=at(q,.07,.02,0);for(let i=1;i<8;i++){const t=i*.72,a=at(q,.10+i*.028,.04+Math.sin(t)*.17-.05,.13-Math.cos(t)*.17);M.bar(o,a,.062-i*.005,[.66,.55,.40]);o=a}}
  else if(A==='goat')M.bar(at(q,.05,0,0),at(q,.07,.25,.09),.018,[.08,.08,.08]);
  else if(A==='bison'){M.bar(at(q,.20,-.10,.02),at(q,.32,-.02,.02),.045,[.12,.10,.09]);M.bar(at(q,.32,-.02,.02),at(q,.31,.14,.0),.030,[.12,.10,.09])}}
 if(s.big)M.tri([-.10,hy-hd*.8,hz-.1],[.10,hy-hd*.8,hz-.1],[0,hy-hd*1.9,hz-.06],s.neck);if(A==='moose')M.bar([0,hy-hd*.7,hz],[0,hy-hd*1.9,hz+.04],.035,s.neck);
 if(s.tail){const lt=s.tail>1;M.bar([0,y+h*.3,l],[0,y-h*(lt?.7:.8),l+(lt?.55:.36)],lt?.045:.085,s.c);if(lt)M.bar([0,y-h*.7,l+.55],[0,y-h*.35,l+.92],.045,sh(s.c,.7))}
 /* legs, bent at the knee */
 for(let i=0;i<4;i++){const q=i%2?1:-1,f=i<2,z=f?-l*.66:l*.68,p=ph+(i===0||i===3?0:3.1416),sw=rn?(ps===6?(f?-.75:.75):(f?.55:-.55)):ps>1?Math.sin(p)*.42:0,kn=rn?.42:ps>1?Math.max(0,Math.cos(p))*.38:0,r=(b?.13:s.big?.085:.062)*(s.L>1.2?1.05:1),lg=s.L+.04,x=q*w*(s.big&&f?.85:.62),ky=y-h*.35-lg*.46*Math.cos(sw),kz=z+Math.sin(sw)*lg*.5,fz=kz+Math.sin(sw-kn*(f?-1:1)*1.1)*lg*.5;M.bar([x,y-h*.35,z],[x,ky,kz],r*1.45,f?s.neck:s.c);M.bar([x,ky,kz],[x,Math.max(0,kn*.22*lg),fz],r,s.leg)}
 return M.o}
function birdMesh(t){const B=MB(),Wg=MB(),c={goose:[[.66,.57,.46],[.08,.08,.085],[.52,.44,.35],1.15],duck:[[.52,.48,.44],[.06,.32,.20],[.36,.33,.32],.62],eagle:[[.20,.13,.09],[.98,.97,.94],[.17,.11,.075],1.9],raven:[[.05,.05,.06],[.05,.05,.06],[.04,.04,.05],.95]}[t],[b,h,w,sp]=c,E=t==='eagle',G=t==='goose';
 B.loft([[-.62,.05,.05,.02],[-.40,.14,.14,.01],[0,.19,.18,0],[.40,.11,.10,.02],[.60,.03,.03,.04]],8,(i,q)=>[G&&q<-.3?[.86,.82,.74]:i<1&&E?h:b,0]);if(G){B.bar([0,.02,-.50],[0,.08,-1.05],.055,h);B.blob(0,.10,-1.10,.075,.075,.13,h,6,4);B.blob(0,.055,-1.08,.079,.04,.06,[.97,.97,.95],6,3);B.bar([0,.09,-1.2],[0,.07,-1.32],.03,[.05,.05,.05]);B.box(0,-.02,.52,.20,.05,.10,[.97,.97,.95])}else{B.blob(0,.06,-.66,.10,.10,.15,h,7,4);B.bar([0,.05,-.78],[0,.02,-.92],.035,E?[1,.76,.16]:t==='duck'?[.92,.68,.18]:[.05,.05,.05]);if(t==='duck')B.blob(0,.03,-.52,.105,.10,.03,[.97,.97,.95],6,3)}
 B.tri([-.10,.03,.45],[.10,.03,.45],[E?.26:.16,.03,.86],E?h:b);B.tri([-.10,.03,.45],[E?.26:.16,.03,.86],[E?-.26:-.16,.03,.86],E?h:b);
 Wg.quad([.10,.05,-.26],[sp*.52,.09,-.30],[sp*.52,.06,.18],[.10,.03,.24],w);Wg.quad([sp*.52,.09,-.30],[sp,.03,-.10],[sp*.94,.02,.16],[sp*.52,.06,.18],sh(w,E?.8:.66));if(E)for(let k=0;k<4;k++)Wg.tri([sp*.95,.03,-.10+k*.07],[sp*.95,.03,-.04+k*.07],[sp*1.13,.08,-.12+k*.10],sh(w,.6));return[B.o,Wg.o]}
let WL=null;
function wildMesh(sp){const K='an_'+sp;if(!meshes[K])meshes[K]=[0,1,2,3,4,5,6,7].map(k=>mesh(beast(SPEC_W[sp],k)));return meshes[K]}
/* decide who lives where. same map, same homes. the rare ones change every flight */
function loadWild(){WL=null;if(!W.alp||F.job.quick)return;const G=[],BF=[],sn=W.snow,L=W.L,put_a=(sp,X,Z,n,o={})=>{const x=ax(X),z=az(Z);if(nearAp(x,z))return;G.push({sp,x,z,n,s:Math.floor(hs(X,Z)*1e4),o,a:null})},ok=(X,Z,lo,hi,st)=>{const x=ax(X),z=az(Z),h=height(x,z);return h>lo&&h<hi&&steep(x,z)<st&&!lakeAt(x,z,2.1)&&!(W.riv&&Math.abs(X-rvx(Z))<44)&&!(W.tel&&h<-100&&Math.abs(x-tvx(Z))<40)},open_=(X,Z)=>{const x=ax(X),z=az(Z);return wood(x,z,height(x,z),biomeHere(x,z))<.3};
 const find=(k,z0,z1,x0,x1,t)=>{for(let i=0;i<22;i++){const X=(hs(k,i*3+1)<.5?-1:1)*mix(x0,x1,hs(k,i*3+2)),Z=-mix(z0,z1,hs(k,i*3+3))*L;if(t(X,Z))return[X,Z]}return null};
 const add_=(k,sp,n,z0,z1,x0,x1,t,o)=>{const p=find(k+W.i*100,z0,z1,x0,x1,t);if(p)put_a(sp,p[0],p[1],n,o)};
 const mead=(X,Z)=>ok(X,Z,W.tel?-175:1.4,150,.16)&&open_(X,Z),edge=(X,Z)=>ok(X,Z,W.tel?-175:1.2,190,.24),crag=(X,Z)=>ok(X,Z,150,430,1.1)&&steep(ax(X),az(Z))>.32;
 const seg=n=>{const s=W.seg.findIndex(q=>q[0]>n);return biomeAt(az(-L*n))[0]};
 for(let k=0;k<26;k++){const f=.07+k*.034,b=biomeAt(az(-L*f))[0],r=hs(k,W.i*7+2);if(b==='front'||b==='foothill'){if(k%2)add_(k,r<.5?'deer':'pron',4+Math.floor(r*5),f-.015,f+.015,110,420,mead)}
  else if(b==='range'){add_(k,k%3===0?'bison':'pron',k%3===0?12+Math.floor(r*8):6+Math.floor(r*6),f-.015,f+.015,90,420,mead)}
  else if(ALP[b]&&b!=='plains'){const t=k%5;if(t===0||t===2)add_(k,'elk',7+Math.floor(r*10),f-.017,f+.017,80,380,mead,{bull:1});else if(t===1)add_(k,'deer',3+Math.floor(r*4),f-.017,f+.017,90,420,edge);else if(t===3)add_(k,r<.55?'black':'griz',1,f-.017,f+.017,60,300,edge,{cubs:r>.82?2:0});else add_(k,r<.6?'ram':'goat',4+Math.floor(r*4),f-.02,f+.02,300,850,crag)}}
 /* moose stand in the shallows, ducks sit on the lakes, eagles turn above them */
 W.lakes.forEach((l,i)=>{for(let k=0;k<30;k++){const a=hs(i,k)*6.28,q=1.02,X=l.x+Math.cos(a)*l.rx*q,Z=l.z+Math.sin(a)*l.rz*q,h=height(ax(X),az(Z));if(h>l.lv-1.3&&h<l.lv+1){put_a('moose',X,Z,1,{calf:i%2,wade:l.lv});break}}
  if(l.lv<200)BF.push({t:'duck',X:l.x+(hs(i,1)-.5)*l.rx*.6,Z:l.z+(hs(i,2)-.5)*l.rz*.6,lv:l.lv,n:12+Math.floor(hs(i,3)*10),s:i});BF.push({t:'eagle',X:l.x,Z:l.z,lv:l.lv+75+hs(i,4)*50,R:85+hs(i,5)*60,n:1,s:i+50})});
 for(let k=0;k<5;k++)BF.push({t:'goose',Z:-L*(.16+k*.175+hs(k,W.i)*.05),lv:130+hs(k,9)*130,n:9+Math.floor(hs(k,4)*15),d:hs(k,5)<.5?-1:1,p:hs(k,6)*3200,s:k+80,X:0});
 for(let k=0;k<4;k++){const Z=-L*(.2+k*.2),X=(k%2?-1:1)*(420+hs(k,2)*200);BF.push({t:'raven',X,Z,lv:height(ax(X),az(Z))+70,R:46,n:2+k%2,s:k+120})}
 /* one surprise, sometimes two. nobody tells you */
 const sr=Math.random(),pickS=[['white',1,mead],['lion',1,edge],['wolf',6,mead],['griz',1,edge,{cubs:3}],['bull',1,mead,{big:1}]],q=pickS[Math.floor(sr*5)],zz=.2+Math.random()*.6;for(let k=0;k<30;k++){const X=(Math.random()<.5?-1:1)*(70+Math.random()*260),Z=-L*(zz+Math.random()*.06);if(q[2](X,Z)){put_a(q[0],X,Z,q[1],{...(q[3]||{}),rare:1});break}}
 if(Math.random()<.09)for(let k=0;k<30;k++){const X=(Math.random()<.5?-1:1)*(120+Math.random()*200),Z=-L*(.25+Math.random()*.6);if(edge(X,Z)&&!open_(X,Z)){put_a('foot',X,Z,1);break}}
 if(Math.random()<.35)BF.push({t:'goose',Z:-L*(.3+Math.random()*.5),lv:230,n:46,d:Math.random()<.5?-1:1,p:1500,s:200,X:0,big:1});
 for(const b of BF){b.x=ax(b.X);b.z=az(b.Z);b.a=Array.from({length:b.n},(_,i)=>({ox:0,oy:0,oz:0,ph:hs(i,b.s)*6.28,fr:.9+hs(b.s,i)*.25,st:0,y:0}))}
 WL={G,BF,see:{},wreck:null,mist:[]};
 for(let k=0;k<34;k++){const Z=-L*(.12+k*.025),X=(k%2?-1:1)*(520+hs(k,1)*620),h=height(ax(X),az(Z));if(h>210)WL.mist.push([ax(X),h*.72+30,az(Z),90+hs(k,3)*90])}
 /* both hide on the flattest bit of shoreline they can find */
 {const flat=(l,s)=>{let b=null,bs=9;for(let k=0;k<60;k++){const a=hs(k,s)*6.283,q=1.35+hs(s,k)*.45,x=ax(l.x+Math.cos(a)*l.rx*q),z=az(l.z+Math.sin(a)*l.rz*q),h=height(x,z);if(h<l.lv+1||nearAp(x,z)||Math.abs(x)<90||W.riv&&Math.abs(ax(x)-rvx(az(z)))<60)continue;const st=steep(x,z);if(st<bs){bs=st;b=[x,h,z]}}return bs<.35?b:null},order_=W.i===12?[7,3,4,0]:[0,1,2,3,4],sp=order_.map(i=>W.lakes[i]&&flat(W.lakes[i],i+5)).filter(Boolean);if(sp[0]){const M=MB(),[x,y,z]=sp[0];M.box(0,0,0,9,5.5,7,[.40,.27,.17],0,.4);M.quad([-5.5,5.3,4.6],[5.5,5.3,4.6],[5.5,8.6,0],[-5.5,8.6,0],[.28,.30,.24]);M.quad([5.5,5.3,-4.6],[-5.5,5.3,-4.6],[-5.5,8.6,0],[5.5,8.6,0],[.25,.27,.22]);M.box(3,5,0,1.2,5.4,1.2,[.45,.42,.40]);M.box(-1,.6,3.9,1.5,3,.2,[.95,.75,.35],2);free(meshes.cabin);meshes.cabin=mesh(M.o);WL.cabin=[x,y-.3,z];if(sp[1])WL.wreck=[sp[1][0],sp[1][1]+.8,sp[1][2]]}}
 for(const t of['goose','duck','eagle','raven'])if(!meshes['bd_'+t])meshes['bd_'+t]=birdMesh(t).map(mesh)}
/* wake a group up the first time you get near it */
function wakeUp(g){g.a=[];const o=g.o,mk=(sp,i,R)=>{for(let t=0;t<8;t++){const a=hs(g.s+i*7,t)*6.28,r=Math.sqrt(hs(t,g.s+i))*R,x=g.x+Math.cos(a)*r,z=g.z+Math.sin(a)*r,h=height(x,z);if(h>seaAt(x,z)+.4&&steep(x,z)<1.2||o.wade!=null){const y=o.wade!=null?Math.max(h,o.wade-1.5):h;g.a.push({sp,x,y,z,yaw:hs(i,g.s)*6.28,to:0,v:0,ph:hs(g.s,i)*9,st:hs(i,g.s+3)<.6?1:0,t:hs(i,g.s+4)*9,sc:.88+hs(i,g.s+5)*.24,dl:.2+hs(i,g.s+6)*1.8,al:0,wade:o.wade!=null});return}}};
 const R=g.sp==='wolf'?16:g.n>3?14+g.n*1.7:7;for(let i=0;i<g.n;i++)mk(g.sp==='elk'&&(i%6===5)?'bull':g.sp,i,R);if(o.bull)mk('bull',90,R+16);if(o.calf)mk('calf',91,8);for(let i=0;i<(o.cubs||0);i++)mk('cub',92+i,6);if(o.big&&g.a[0])g.a[0].sc=1.45}
function wildTick(dt){const w=WL;if(!w||mode!=='fly')return;const pd=(x,z)=>Math.hypot(x-F.x,z-F.z);
 for(const g of w.G){const d=pd(g.x,g.z);if(d>900)continue;if(!g.a)wakeUp(g);const low=F.air?F.y-height(g.x,g.z):0;
  for(const a of g.a){const dd=pd(a.x,a.z),hr=!g.o.tame&&dd<210&&low<115&&F.rpm>.12;if(hr&&!a.al){a.dl-=dt;a.st=0;if(a.dl<0){a.al=6+hs(a.ph*9,3)*6;a.to=Math.atan2(a.x-F.x,-(a.z-F.z))+(hs(a.ph*7,1)-.5)*1.1}}
   if(a.al>0){a.al-=dt;const S=SPEC_W[a.sp];a.v+=(S.run-a.v)*Math.min(1,dt*1.6);if(a.al<=0){a.al=0;a.dl=1+Math.random()*2;a.t=2}}
   else{a.t-=dt;a.v+=((a.st===2?(g.o.feed?3.4:1.1):0)-a.v)*Math.min(1,dt*2);if(a.t<0){const r=Math.random();a.st=r<.55?1:r<.72?0:2;a.t=3+Math.random()*7;a.to=Math.random()*6.28;if(g.o.feed){const q=g.o.feed,d2=Math.hypot(a.x-q[0],a.z-q[1]);if(d2>7+hs(a.ph*9,5)*9){a.st=2;a.t=1.2;a.to=Math.atan2(q[0]-a.x,-(q[1]-a.z))}else a.st=1}else if(Math.hypot(a.x-g.x,a.z-g.z)>34)a.to=Math.atan2(g.x-a.x,-(g.z-a.z))}}
   if(a.v>.15&&!a.wade){let e=Math.atan2(Math.sin(a.to-a.yaw),Math.cos(a.to-a.yaw));a.yaw+=e*Math.min(1,dt*2.6);const nx=a.x+Math.sin(a.yaw)*a.v*dt,nz=a.z-Math.cos(a.yaw)*a.v*dt,h=height(nx,nz),up=(h-a.y)/(a.v*dt+.001);const bad=h<seaAt(nx,nz)+.3||W.tel&&Math.abs(nx-tvx(az(nz)))<22||up>1.15||up<-1.5||lakeAt(nx,nz,.95)||nearAp(nx,nz);if(bad){a.to=a.yaw+1.9;a.v*=.85}else{a.x=nx;a.z=nz;a.y=h}a.ph+=a.v*dt*(a.v>4?.62:1.5)}}
  if(d<360)spot(g.a[0]&&(SPEC_W[g.sp].as||g.sp),g,d,dt)}
 for(const b of w.BF){const T=F.t;if(b.t==='goose'){const u=((T*15.5+b.p)%3400)-1700;b.cx=b.x+u*b.d;b.cz=b.z+Math.sin(u*.0021+b.s)*150;b.cy=Math.max(b.lv,height(b.cx,b.cz)+58)}
  else if(b.t!=='duck'){const a=T*(b.t==='eagle'?.115:.21)+b.s;b.cx=b.x+Math.cos(a)*b.R;b.cz=b.z+Math.sin(a)*b.R;b.cy=b.lv+Math.sin(T*.13+b.s)*18;b.an=a}
  else{b.cx=b.cx??b.x;b.cz=b.cz??b.z}
  const d=pd(b.cx,b.cz);b.dd=d;if(d>1000)continue;
  if(b.t==='duck'){if(!b.up&&d<230&&F.y-b.lv<110&&F.rpm>.1){b.up=.01;b.hd=Math.atan2(b.x-F.x,-(b.z-F.z))+.5}
   if(b.up){b.up+=dt;if(b.up>46&&d>420){b.up=0;b.cx=b.x;b.cz=b.z;b.a.forEach(q=>{q.y=0;q.st=0;q.ox=q.oz=0})}}
   b.a.forEach((q,i)=>{if(b.up&&b.up>q.fr*2.2-1.7+i*.05){if(!q.st){q.st=1;const p=birdAt(b,q,i);splash(p[0],b.lv,p[2],true)}const s=18+q.fr*3;q.y=Math.min(q.y+dt*(5.2+q.fr),62+i*1.4);q.ox+=Math.sin(b.hd+(q.fr-1)*1.6)*s*dt;q.oz-=Math.cos(b.hd+(q.fr-1)*1.6)*s*dt}})}
  /* everybody gives the propeller some room, each at their own moment */
  if(b.t!=='duck')b.a.forEach((q,i)=>{const p=birdAt(b,q,i),dx=p[0]-F.x,dy=p[1]-F.y,dz=p[2]-F.z,r=Math.hypot(dx,dy,dz),R=26+q.fr*12;if(r<R){const k=(R-r)*dt*1.9/Math.max(r,1);q.ox+=dx*k;q.oy+=(dy+4)*k;q.oz+=dz*k}else{const k=Math.exp(-dt*.35);q.ox*=k;q.oy*=k;q.oz*=k}});
  if(d<210&&b.t!=='raven')spot(b.t,b,d*1.2,dt)}
 if(w.wreck&&pd(w.wreck[0],w.wreck[2])<190)spot('wreck',w,150,dt);if(w.cabin&&pd(w.cabin[0],w.cabin[2])<190)spot('cabin',w,150,dt)}
function birdAt(b,q,i){if(b.t==='goose'){const s=i%2?1:-1,r=Math.ceil(i/2),back=r*3.6+Math.sin(F.t*.4+q.ph)*.7,side=s*r*3.1+Math.sin(F.t*.33+q.ph*2)*.6,c=b.d;return[b.cx-back*c+q.ox,b.cy+Math.sin(F.t*.5+q.ph)*.7+q.oy,b.cz+side+q.oz]}
 if(b.t==='duck'){const a=i*2.4,r=2.5+Math.sqrt(i)*3.4;return[b.x+Math.cos(a)*r+q.ox,b.lv+.12+q.y,b.z+Math.sin(a)*r+q.oz]}return[b.cx+(i?Math.cos(q.ph+F.t*.3)*11:0)+q.ox,b.cy+i*5+q.oy,b.cz+(i?Math.sin(q.ph+F.t*.3)*11:0)+q.oz]}
function drawWild(P,sd){const w=WL;if(!w||mode==='walk'||mode==='talk')return;const far=sd?260:760,t=F.t;
 for(const g of w.G){if(!g.a||Math.hypot(g.x-F.x,g.z-F.z)>far+160)continue;for(const a of g.a){const d=Math.hypot(a.x-F.x,a.z-F.z);if(d>far)continue;const S=SPEC_W[a.sp],run=a.v>4,ps=a.v<.2?(a.al?0:a.st===1&&S.n!=='???'?1:0):run?(Math.sin(a.ph*3.6)>0?6:7):2+(Math.floor(a.ph*2.2)%4+4)%4,k=S.k*a.sc*1.32,A=axes(a.yaw,0,0),hp=run?Math.abs(Math.sin(a.ph*3.6))*(S.bound?.9:.3):0;let u=[0,1,0];if(!a.wade&&d<420){const h1=height(a.x+Math.sin(a.yaw)*1.4,a.z-Math.cos(a.yaw)*1.4),sl=cl((h1-a.y)/1.4,-.8,.8);const f=nrm([A.f[0],sl,A.f[2]]);A.f=f;u=nrm(crs(A.r,f))}else u=A.u;put(P,wildMesh(a.sp)[ps],basis(A.r,u,A.f,[a.x,a.y+hp-.04,a.z],k))}}
 if(w.wreck&&Math.hypot(w.wreck[0]-F.x,w.wreck[2]-F.z)<1400){const A=axes(.8,-.12,.24);put(P,meshes.gaA,basis(A.r,A.u,A.f,w.wreck,1))}if(w.cabin&&Math.hypot(w.cabin[0]-F.x,w.cabin[2]-F.z)<1800)put(P,meshes.cabin,basis([1,0,0],[0,1,0],[0,0,-1],w.cabin,1));
 if(sd)return;for(const b of w.BF){if(!(b.dd<980))continue;const[bm,wm]=meshes['bd_'+b.t],sc={goose:2.5,duck:1.8,eagle:3,raven:1.7}[b.t];b.a.forEach((q,i)=>{const p=birdAt(b,q,i),sw=b.t==='duck'&&!q.st,yaw=b.t==='goose'?b.d*1.5708:b.t==='duck'?(q.st?b.hd+(q.fr-1)*1.6:q.ph+Math.sin(t*.2+q.ph)*.5):b.an+3.1416,bk=b.t==='eagle'||b.t==='raven'?.34:0,A=axes(yaw,b.t==='duck'&&q.st&&q.y<40?.22:0,bk),m=basis(A.r,A.u,A.f,p,sc);put(P,bm,m);if(sw)return;
  const gl_=b.t==='eagle'?(Math.sin(t*.7+q.ph)>.72?1:.12):b.t==='raven'?(Math.sin(t*.9+q.ph)>.2?1:.15):1,fq={goose:7.2,duck:13,eagle:5.2,raven:7}[b.t]*q.fr,fl=Math.sin(t*fq+q.ph)*({goose:.55,duck:.75,eagle:.42,raven:.5}[b.t])*gl_+.10;put(P,wm,mul(m,rotZ(fl,0,0,0)));put(P,wm,mul(m,new Float32Array([-Math.cos(fl),Math.sin(fl),0,0,Math.sin(fl),Math.cos(fl),0,0,0,0,1,0,0,0,0,1])))})}}
/* the field guide fills itself in when you get a good look. rare things stay quiet */
const GUIDE=[['elk','Elk','🦌'],['bull','Bull elk','🫅'],['deer','Mule deer','🦌'],['pron','Pronghorn','🏃'],['moose','Moose','🫎'],['black','Black bear','🐻'],['griz','Grizzly bear','🐻'],['bison','Bison','🦬'],['ram','Bighorn sheep','🐏'],['goat','Mountain goat','🐐'],['goose','Canada geese','🪿'],['duck','Mallards','🦆'],['eagle','Bald eagle','🦅'],['wolf','Wolf pack','🐺',1],['lion','Mountain lion','🐆',1],['white','White elk','🤍',1],['cabin','Hidden cabin','🛖',1],['wreck','Lost bush plane','🛩️',1],['lodge','River lodge','🎣',1],['bench','Porter clearing','⛺',1],['canyon','Hidden canyon','🏜️',1],['foot','???','👣',1]];
/* you have to actually see it: on the screen, big enough to make out, with no hill in the way, for a beat */
function inSight(x,y,z,sz,rare){const m=F.vp,e=F.ex;if(!m||!e)return false;const w=m[3]*x+m[7]*y+m[11]*z+m[15];if(w<1)return false;const X=(m[0]*x+m[4]*y+m[8]*z+m[12])/w,Y=(m[1]*x+m[5]*y+m[9]*z+m[13])/w;if(Math.abs(X)>.86||Math.abs(Y)>.86)return false;const d=Math.hypot(x-e[0],y-e[1],z-e[2]);if(sz/d<(rare?.013:.0095))return false;for(let k=1;k<7;k++){const t=k/7.5;if(height(mix(e[0],x,t),mix(e[2],z,t))>mix(e[1],y,t)+1)return false}return true}
const RGN={front:'the Colorado plains',rock:'northern Colorado',range:'Wyoming',mont:'western Montana',mtn:'the high Rockies',box:'the Telluride canyon',foothill:'the Front Range'};
function sight(k){SAVE.seen=SAVE.seen||{};if(SAVE.seen[k])return;SAVE.seen[k]=1;store();let w='in '+(RGN[biomeHere(F.x,F.z)]||'the wild'),bd=900;for(const l of lmMesh){if(!l.l.n)continue;const d=Math.hypot(l.x-F.x,l.z-F.z);if(d<bd){bd=d;w='near '+l.l.n}}const e=GUIDE.find(q=>q[0]===k);(F.sights=F.sights||[]).push([k,w,e&&e[3]?1:0]);if(e&&!e[3]&&!(F.cap&&F.t<F.cap.u))F.cap={t:e[1],u:F.t+3.5}}
function spot(sp,g,d,dt){if(!sp||SAVE.seen&&SAVE.seen[sp]&&sp!=='elk')return;const e=GUIDE.find(q=>q[0]===sp),rare=!!(e&&e[3]);let p,sz=4;if(g.a&&g.a.length&&g.sp){const a=g.a[0];p=[a.x,a.y+1.5,a.z];sz=SPEC_W[a.sp].k*2.6}else if(g.cx!=null){p=[g.cx,g.cy??g.lv??0,g.cz];sz=g.t==='goose'||g.t==='duck'?7:5}else if(sp==='cabin'||sp==='wreck'){const c=g[sp];p=[c[0],c[1]+2,c[2]];sz=8}if(!p)return;const K='sn_'+sp;if(!inSight(...p,sz,rare)){g[K]=Math.max(0,(g[K]||0)-dt*.5);return}g[K]=(g[K]||0)+dt;if(g[K]<(rare?.55:.4))return;sight(sp);if(sp==='elk'&&g.a&&g.a.some(a=>a.sp==='bull'))sight('bull')}
const sightUI=()=>{const s=(F.sights||[]).slice().sort((a,b)=>b[2]-a[2])[0];if(!s)return'';const e=GUIDE.find(q=>q[0]===s[0]);if(!e)return'';const n=F.sights.length-1;return`<div class="txtm"><i>${e[2]}</i><div><small>New in your field guide</small><p>${e[0]==='foot'?'Something large, walking upright':e[1]}, ${s[1]}${n?`. ${n} more too`:''}</p></div></div>`};
const guideUI=()=>{const s=SAVE.seen||{},n=GUIDE.filter(g=>s[g[0]]).length;return`<h3>Field guide ${n}/${GUIDE.length}</h3><div class="guide">${GUIDE.map(g=>`<div class="${s[g[0]]?'':'no'}"><i>${s[g[0]]?g[2]:'?'}</i><b>${s[g[0]]?(g[0]==='foot'?'We do not talk about it':g[1]):g[3]?'Rare':'Not seen yet'}</b></div>`).join('')}</div>`};
