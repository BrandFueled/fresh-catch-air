/* ===== St. John. green volcanoes standing in turquoise water, and Thomas on his dock.
   float planes only: fly down from the Keys or Miami, set it on the bay, taxi over and hand him his grouper ===== */
PL.stj={n:'St. John',s:'U.S. Virgin Islands',alt:0};APT.stj={rw:'--'};
for(const[i,a,L,first]of[[18,'isl',15000,'keys'],[19,'kw',16000,'keys'],[20,'mia',15500,'city']])LEGS[i]={a,b:'stj',L,fish:'grouper',pay:3600+(i-18)*200,seg:[[0,first],[.1,'sea'],[.56,'usvi']],wind:[3,1],t0:1.8,t1:2.7,wx:'clear',brief:'Way down south to the green volcanoes of St. John.'};
DRY.usvi=[.20,.44,.17];MAT.usvi=6;TROP.usvi=1;EXPO.usvi=.5;
LOOK.thomas={shirt:[.99,.78,.16],pants:[.10,.52,.58],skin:[.50,.32,.22],dreads:[.17,.11,.07],grin:1,wide:.84,tall:.91,shoe:[.55,.36,.2]};
PEOPLE.thomas={n:'Thomas',at:'stj',e:'🤙',ok:["Dude. That was the smoothest thing I've seen since this morning's set.","Legend status, bro. Come back whenever the fish are biting.","Totally epic delivery. I'm gonna tell the turtles about you."],bad:["Bro, that landing was all whitewater. Still love you though.","Gnarly arrival, dude. The fish is fine. I'm a little shook."]};
const TJGO=["Thomas called from St. John. He needs white grouper and he says it's, like, super urgent, bro.","This one's going to Thomas, way down in the islands. White grouper. He said please twice and dude nine times.","Grouper for Thomas. He pays cash and whatever is in the blender. Fly safe."],
 TJHI=["Duuude! I saw you come around the volcano and I was like, no way. And you were like, way.","Yooo, welcome to paradise. Shoes are optional. Honestly kind of discouraged.","Brooo. That water landing? Glassy. Totally glassy. I almost cried a little.","Dude, I've been manifesting white grouper since Tuesday. It totally worked."],
 TJTHX=["WHITE grouper. Dude. DUDE. I'm gonna grill this so hard.","Oh man, look at this guy. That is a double overhead fish right there.","Bro, this is the most beautiful thing on the island, and have you seen the island?"];
const TJDRINK=['Painkiller','Rum Runner'];
ATC.approach.stj=['St. John radio. Water is flat by the dock and somebody is waving a flip flop.','Green mountains, blue water, one very excited man on a dock. You found it.'];
const tjJob=i=>({leg:i,dir:1,tj:1,to:'thomas',fish:'grouper',lb:lbOf(fishBy('grouper')),mod:'',seed:rnd(99),pay:LEGS[i].pay,rev:0});
const tjRow=()=>`<button class="row_ sm" data-fv="stj"><i>🏝️</i><span class="mid"><b>Thomas in St. John</b><small>White grouper to the islands. Float plane only</small></span><strong>›</strong></button>`;
const tjUI=()=>back('St. John')+`<p class="brief">Thomas wants white grouper. Fly it down, land on the bay and taxi to his dock. ${PLANES.some(p=>p.float&&SAVE.own.includes(p.id))?'':'You borrow a Beaver for this one.'}</p>`+[18,19,20].map(i=>`<button class="row_" data-tj="${i}"><i>🛫</i><span class="mid"><b>From ${PL[LEGS[i].a].n}</b><small>About ${mins(tjJob(i))} min</small></span><strong>${money(payOf(tjJob(i)))}</strong></button>`).join('');
/* wheels are no use down there */
function tjPlane(){if(PLANES[SAVE.sel].float)return 0;const own=PORD.filter(i=>PLANES[i].float&&SAVE.own.includes(PLANES[i].id)),i=own.length?own[own.length-1]:PLANES.findIndex(p=>p.id==='bvr');if(SAVE.swap==null)SAVE.swap=SAVE.sel;SAVE.sel=i;return own.length?1:2}
/* ----- the lay of the land ----- */
/* Old Smokey, two thirds of the way down, off the right wing. dz counts back from the dock */
const TJV={x:440,dz:4900,R:540,rim:80,top:274};
const TJP=[[-460,6300,420,270],[420,6000,340,210],[450,3700,440,300],[-520,4300,500,340],[-430,3300,340,220],[-830,650,520,330],[760,300,560,390],[-920,-550,480,270],[660,-1050,520,310],[-700,2500,460,260],[740,2250,520,300],[-60,-1750,620,360]];
const tjShore=dz=>-46+14*Math.sin((dz+300)/150);
function tjH(h,x,z){const dz=z-W.ap[1].z;if(dz>7200)return h;
 {const V=TJV,u=x-V.x,v=dz-V.dz,d=Math.hypot(u,v);if(d<V.R){const an=Math.atan2(v,u),r=1-Math.max(d,V.rim)/V.R;let e=-5+Math.pow(r,1.35)*340*(1+.2*(rdg(ns(an*3.1+7,d*.006))-.5)*sm(V.rim,V.rim+60,d));if(d<V.rim)e-=(V.rim-d)*1.15;h=Math.max(h,e)}}
 for(const[X,Z,R,H]of TJP){const u=x-X,v=dz-Z,d=Math.hypot(u,v);if(d<R){const an=Math.atan2(v,u),r=1-d/R;h=Math.max(h,-5+Math.pow(r,1.25)*H*(1+.32*(rdg(ns(an*2.4+X,d*.005))-.5))+7*sm(0,.15,r))}}
 /* the bay is always open water, all the way in */
 const bay=Math.max(-330-x,x+40,-920-dz,dz-2700);if(bay<80)h=mix(Math.min(h,-6.5),h,sm(0,80,bay));
 const sx=tjShore(dz),k=sm(-1050,-880,dz)*sm(620,420,dz)*sm(sx-26,sx-8,x)*sm(720,480,x);
 if(k>0){const hv=mix(-3,1.6+Math.max(0,x-sx)*.035+sm(70,400,x-sx)*(46+44*ns(x*.006,dz*.006)),sm(-9,7,x-sx));h=mix(h,Math.max(hv,x-sx>150?h:-9),k)}
 return h}
/* white sand, then jungle, with dark rock where it is steep */
function tjCol(c,x,z,h,st){{const V=TJV,u=x-V.x,v=z-W.ap[1].z-V.dz,d=Math.hypot(u,v);if(d<330&&h>60){const an=Math.atan2(v,u),rock=mix3([.20,.14,.12],[.33,.22,.16],ns(an*9,d*.03)),lava=sm(.66,.80,ns(an*6.5+2,d*.006))*sm(120,200,h);let q=mix3([.14,.32,.13],rock,sm(70,150,h));q=mix3(q,[1,.36,.05],lava*.9);if(d<V.rim+6)q=mix3([1,.50,.08],[.16,.08,.06],sm(30,V.rim,d));return q}}if(h<1.9)return h>-1?[.97,.91,.74]:c;const n=fbm(x*.012,z*.012);let q=mix3([.24,.50,.18],[.08,.29,.15],sm(.38,.62,n));q=mix3(q,[.36,.26,.20],sm(1.1,1.8,st));return mix3([.97,.91,.74],q,sm(1.9,3.4,h))}
const TJGRN=[[.10,.34,.16],[.16,.42,.16],[.24,.50,.18],[.08,.27,.17]];
function tjScatter(M,x,h,z,r,q){if(h<3.2){palm(M,x,h-.4,z,.9+r*.6);if(r<.5)palm(M,x+7,height(x+7,z+4)-.4,z+4,.8+r);return}
 for(let k=0;k<6;k++){const X=x+(hs(q,k)-.5)*62,Z=z+(hs(k,q+5)-.5)*62,H=height(X,Z);if(H<2.4||H>70&&Math.hypot(X-TJV.x,Z-W.ap[1].z-TJV.dz)<230)continue;tree(M,X,H-1.2,Z,1.2+hs(q+k,3)*1.3,TJGRN[Math.floor(hs(k,q)*4)])}
 if(r<.07&&h<60)house(M,x,h,z,10,8,4.6,pick3(r*40,[[.98,.97,.93],[1,.78,.66],[.66,.88,.86]]),[.80,.22,.14],r*60)}
/* ----- Thomas's end of the bay ----- */
function buildStJohn(A){const M=MB(),z=A.z,L=[],wd=[.66,.50,.32],dz=z-300;
 for(let k=0;k<22;k++)M.box(-44-k*2.86,.75,dz,2.8,.35,5.2,sh(wd,.9+(k&1)*.14));
 for(let k=0;k<22;k+=4)for(const s of[-1,1])M.cone(-46-k*2.86,-5,dz+s*2.7,.32,.32,6.6,6,[.45,.33,.22]);
 /* his shack, his boards, his cooler */
 const Y=Math.max(1.4,height(-28,dz-13));house(M,-28,Y,dz-13,11,9,4.4,[.35,.80,.76],[.96,.55,.18],-1.57);txt(M,"THOMAS",[-33.8,Y+3.4,dz-13],[0,0,1],[0,1,0],1.2,[1,.96,.8]);
 for(let k=0;k<4;k++){const Z=dz+6+k*2;M.blob(-36,Y+1.7,Z,.14,1.8,.55,[[.96,.30,.22],[1,.82,.18],[.16,.68,.62],[.98,.96,.90]][k],8,6,0,0)}
 M.box(-49,1.1,dz+1.8,1.4,.8,.9,[.9,.2,.16]);M.box(-49,1.9,dz+1.8,1.45,.16,.95,[.97,.97,.95]);
 for(let k=0;k<3;k++){const X=-54-k*17;M.cone(X,1.1,dz-2.4,.14,.14,2.2,5,[.5,.36,.22]);M.blob(X,3.45,dz-2.4,.22,.32,.22,[1,.72,.24],6,4,12)}
 /* the village climbing the hill behind him */
 for(let k=0;k<30;k++){const X=8+hs(k,3)*190,Z=z+260-hs(k,7)*950;if(Math.hypot(X+28,Z-dz)<34)continue;const H=height(X,Z);if(H<1.2)continue;house(M,X,H-.3,Z,8+hs(k,2)*5,7+hs(k,4)*3,4+hs(k,6)*2,pick3(k*.17,[[1,.72,.62],[.62,.86,.86],[1,.88,.56],[.98,.97,.93],[.82,.90,.70]]),pick3(k*.29,[[.82,.22,.14],[.90,.92,.94],[.12,.48,.56]]),hs(k,9)*6.283)}
 for(let k=0;k<90;k++){const X=tjShore(-900+k*14.5)+8+hs(k,11)*30,Z=z-900+k*14.5;if(Math.abs(Z-dz)<9||Math.abs(Z-(dz-13))<12&&X<-18)continue;palm(M,X,height(X,Z)-.4,Z,.8+hs(k,12)*.8)}
 for(let k=0;k<240;k++){const X=30+hs(k,21)*220,Z=z+420-hs(k,23)*1300,H=height(X,Z);if(H<2.4)continue;tree(M,X,H-1,Z,1+hs(k,25)*1.4,TJGRN[k%4])}
 /* buoys down the lane */
 for(let k=0;k<=9;k++)for(const s of[-1,1])M.cone(-145+s*34,-.3,z-k*70,1.2,.2,2.8,7,k<1?[.2,.9,.45]:s>0?[1,.35,.12]:[1,.85,.15],12);
 for(let k=0;k<26;k++){const west=k%2,X=west?-262-hs(k,31)*60:-60-hs(k,33)*26,Z=z+420-hs(k,37)*1350;if(Math.abs(Z-dz)<34||height(X,Z)>-2.5)continue;boat(M,X,Z,hs(k,39)*6.283,pick3(k*.37,[[.97,.97,.95],[.92,.28,.22],[.10,.48,.62],[1,.80,.22]]),.55+hs(k,41)*.45)}
 L.push({x:-104,y:12,z:dz,t:"Thomas's dock",ap:1});L.push({x:TJV.x,y:TJV.top+70,z:z+TJV.dz,t:'Old Smokey',ap:1});sceneMesh('sail');oceanMesh('tuna');if(!meshes.tuna)meshes.tuna=fishMesh([.07,.16,.32],[.80,.84,.88]);tjMeshes();return{m:M.o,labels:L}}
function tjMeshes(){if(meshes.wsurf0)return;
 {const M=MB();M.blob(0,0,0,1,.12,1,[1,.45,.06],14,4,12,.2);meshes.tjlava=mesh(M.o)}[[1,.30,.45],[.10,.82,.80],[1,.78,.10]].forEach((c,k)=>{const M=MB();M.blob(0,.12,0,.55,.14,1.7,[.97,.97,.95],10,5,0,0);M.bar([0,.2,-.2],[.35,4.6,.3],.07,[.2,.2,.22]);
 for(const s of[1,-1]){const a=[.03,.9,-.15],b=[.34,4.5,.3],d=[.55,1.4,1.7],m=[.62,3.1,1.1];s>0?(M.tri(a,b,m,c),M.tri(a,m,d,[.97,.97,.95])):(M.tri(a,m,b,c),M.tri(a,d,m,[.97,.97,.95]))}
 M.bar([-.1,.2,.5],[0,1.05,.55],.11,[.12,.14,.18]);M.bar([.2,.2,.3],[0,1.05,.55],.11,[.12,.14,.18]);M.blob(-.05,1.45,.55,.24,.42,.2,c,7,5);M.blob(-.05,2.02,.5,.17,.19,.17,[.72,.50,.36],7,5);M.bar([-.05,1.65,.45],[.22,1.9,.1],.07,[.72,.50,.36]);meshes['wsurf'+k]=mesh(M.o)})}
/* the lake of fire in the bottom of the bowl */
function tjSmoke(P){const x=TJV.x,z=W.ap[1].z+TJV.dz;if(Math.abs(F.z-z)>9000)return;put(P,meshes.tjlava,basis([1,0,0],[0,1,0],[0,0,1],[x,TJV.top-TJV.rim*1.15+14,z],44+Math.sin(F.t*2.2)*3))}
/* the plume: soft puffs that climb, swell and lean downwind */
function tjPlume(dt){const z=W.ap[1].z+TJV.dz;if(Math.abs(F.z-z)>9000||(F.vSm=(F.vSm||0)-dt)>0)return;F.vSm=.34;const g=.26+Math.random()*.14;
 add(TJV.x+(Math.random()-.5)*36,TJV.top-30,z+(Math.random()-.5)*36,9+Math.random()*7,27+Math.random()*9,(Math.random()-.5)*7,[g+.03,g,g-.01,.72],13,11,0,62)}
/* ----- the side quest: go over the top. lower pays better ----- */
function tjVolc(dt){const z=W.ap[1].z+TJV.dz,u=F.x-TJV.x,v=F.z-z,d=Math.hypot(u,v);
 if(!F.air||F.phase==='park')return;
 if(!F.vSaid&&v<2900&&v>0){F.vSaid=1;radio("Yo, see the smoke off your right? That's Old Smokey. Go over the top and grab me a pic. Extra cash, bro.",'Thomas')}
 /* hot air off the crater throws you around */
 const k=sm(420,90,d)*sm(700,TJV.top,F.y);if(k>0){F.turb=Math.max(F.turb,k*1.1);F.y+=k*(6+Math.sin(F.t*5.3)*9)*dt;F.ph+=Math.sin(F.t*4.1)*k*.22*dt;
  if(Math.random()<dt*30*k){const a=Math.random()*6.283,r=Math.random()*40;add(TJV.x+Math.cos(a)*r,TJV.top-70,z+Math.sin(a)*r,(Math.random()-.5)*14,40+Math.random()*55,(Math.random()-.5)*14,[1,.35+Math.random()*.4,.05,1],1.6+Math.random()*2,2.2,22)}
  if((F.vRum=(F.vRum||0)-dt)<0){F.vRum=1.3;burstN(1.5,.5*k,150)}}
 if(!F.volc&&d<130&&F.y>TJV.top-30&&F.y<TJV.top+260){const low=1-cl((F.y-TJV.top)/260,0,1),pay=Math.round((500+low*1000)/50)*50;F.volc=pay;F.bonus+=pay;F.shk=1;F.snapQ={x:TJV.x,z:W.ap[1].z+TJV.dz,y:TJV.top,pg:0,ph:TJV.top,pd:TJV.top*3};F.photoCap='Buzzing Old Smokey';chime();msg('CRATER RUN',`+${money(pay)}${low>.7?' for being way too close':''}`);radio(low>.7?"DUDE. You almost cooked my grouper. That was the sickest thing ever.":"Yooo, you went right over the top! I can totally see you, bro.",'Thomas')}}
/* windsurfers carving, boats at anchor, fish in the air */
function tjDraw(P,sd){if(!W||W.to!=='stj'||!meshes.wsurf0||sd||mode==='menu')return;const z0=W.ap[1].z,t=F.t,I=(k,x,y,zz,ps,s=1,ph=0)=>{const a=axes(ps,0,ph);put(P,meshes[k],basis(a.r,a.u,a.f,[x,y,zz],s))};
 tjSmoke(P);if(Math.abs(F.z-z0)>4200)return;
 for(let i=0;i<9;i++){const side=i%3===0?-1:1,cx=side>0?-222:-296,cz=z0+150+i*190,w=.11+hs(i,4)*.05,u=t*w+i*1.7,x=cx+Math.sin(u)*(side>0?20:22),zz=cz+Math.sin(u*.5+i)*90,vx=Math.cos(u),ps=Math.atan2(vx*26*w,-(Math.cos(u*.5+i)*45*w));I('wsurf'+i%3,x,.1+Math.sin(t*2+i)*.08,zz,ps,1.5,vx>0?.22:-.22)}
 for(const[x,d,a]of[[-285,-80,.4],[-300,-420,1.8],[-265,-640,-.7],[-90,230,2.4],[-295,420,.9]])I('sc_sail',x,.05+Math.sin(t*1.2+d)*.08,z0+d,a,1.5,Math.sin(t+d)*.03);
 if(meshes.tuna)for(let i=0;i<30;i++){const per=2.6+hs(i,2)*2,u=t/per+hs(i,3),k=Math.floor(u),c=u-k;if(c>.36)continue;const q=c/.36,x=i%2?-190-hs(i,k)*110:-108+hs(i,k)*55,zz=z0+320-hs(k,i)*1100,ps=hs(i,k+4)*6.283,fx=Math.sin(ps),fz=-Math.cos(ps),a=axes(ps,.9*Math.cos(q*3.1416),0);put(P,meshes.tuna,basis(a.r,a.u,a.f,[x+fx*q*6,-.4+Math.sin(q*3.1416)*3.6,zz+fz*q*6],1.5))}}
/* ----- getting to the dock ----- */
const tjEnd=()=>[-113,W.ap[1].z-300];
function tjTick(dt){if(!F||!F.job.tj||F.done||mode!=='fly')return;tjPlume(dt);tjVolc(dt);const[x,z]=tjEnd(),d=Math.hypot(F.x-x,F.z-z);
 if(F.phase==='approach'&&F.air&&!F.tjSaid&&F.z-W.ap[1].z<1600){F.tjSaid=1;radio('Yo, I can see you! Set her down easy, then cruise on over to my dock.','Thomas')}
 if(F.phase==='approach'&&!F.air&&F.grade&&F.V<16)F.phase='park';
 if(F.phase!=='park')return;if(F.air){if(F.y>18)F.phase='approach';return}
 F.tjT=F.V<1.2?(F.tjT||0)+dt:0;
 /* alongside, or stopped a good long while: he wades out if he has to */
 if(F.V<3.2&&d<30||F.tjT>25||F.eng==='dead'&&F.V<1.5)tjMeet()}
const tjTip=()=>{const[x,z]=tjEnd(),d=Math.hypot(F.x-x,F.z-z);return d<60?'Ease off and pull into the dock':F.V>12?'Power back. Coast on the floats':F.V<1.5?"A little power. Pull into Thomas's dock":"Pull into Thomas's dock"};
const tjAim=()=>{const[x,z]=tjEnd();return{k:'x',x,z,y:RW.y,st:{go:'Dock'}}};
function tjMeet(){const[x,z]=tjEnd();F.V=0;F.rpm=0;F.x=x;F.z=z;F.ps=0;F.th=0;F.ph=0;Object.assign(F,axes(0,0,0));F.d=[0,0,-1];F.drift=0;radioT=0;$('#radio').classList.remove('on');mode='talk';stick=null;In.x=In.y=0;In.thr=0;$('#stick').style.display='none';$('#cue').style.display='none';cam=null;document.body.className='walking talking';$('#ui').hidden=false;hint('');for(const e of $('#labels').children)e.style.display='none';
 B={tj:1,H:{n:'Thomas',sub:'Dock captain. Wave enthusiast'},who:hostMesh('thomas'),x:-94,z,y:1.1,yaw:-1.5708,cam:-1.5708,ph:0,v:0,stage:1,bob:[-101,z],bobYaw:1.5708,lk:null};
 put_('#barname',"Thomas's dock, St. John");F.drink=pick(TJDRINK);tjTalk(0)}
function tjTalk(n){if(!n){const P=PLANT[F.job.pl],t=P?P.meet[0]:draw1('tjhi',TJHI);blip(t);sheetTalk(`<div class="who">Thomas <small>${B.H.sub}</small></div><p class="say">${t}</p><button class="go" data-tjs="1">${P?'Hand over the plant':'Hand over the white grouper'}</button>`)}
 else{const P=PLANT[F.job.pl],t=P?P.meet[1]:draw1('tjthx',TJTHX);chime();blip(t);sheetTalk(`<div class="who">Thomas <small>${B.H.sub}</small></div><p class="say">${t}</p><p class="say"><b>Here's your cash, only a little damp. And a ${F.drink}, for after you tie her up for the night.</b></p><button class="go" data-tjs="2">Cheers, Thomas</button>`)}}
function tjStep(n){if(!B||!B.tj)return;if(n===1){B.gave=1;return tjTalk(1)}B=null;document.body.className='';$('#talk').hidden=true;mode='fly';cam=null;F.done=1;ev('arrive')}
function tjPeople(P){const t=performance.now()/1000,[x,z]=B.bob,tk=mode==='talk';
 person(P,B.who,x,1.1,z,B.bobYaw,{sway:Math.sin(t*1.7)*.09,lean:Math.sin(t*.9)*.03,arm:.9+Math.sin(t*3)*.6,el:1.2+Math.sin(t*4.2)*.4,out:.35,arm2:B.gave?1.5:.5,el2:B.gave?1.6:.5,out2:.2});
 if(B.gave)put(P,F.job.pl?(plantMesh(),meshes.plant):meshes.cooler,basis([0,0,1],[0,1,0],[-1,0,0],[x+.9,1.1,z-1.2],1.3));
 if(F.job.buddy)person(P,hostMesh('kyle'),x-1.5,1.1,z+1.15,B.bobYaw+.35,{sway:Math.sin(t*1.3)*.05,arm:1.15,el:1.5,arm2:1.1,el2:1.5})}
