/* ===== Ski Kyle: a rope, a float plane, a martini, some ramps, one very annoyed manatee and a shark =====
   the course is laid out in its own terms: s is how far along it, u is how far left or right of the airplane's path.
   Matt drives. you carve Kyle around on the end of the rope, and at the end Matt takes off out of habit */
const SKI={rope:28,wide:17,end:1450,boat:250,pay:1000,refill:250,deck:1500,near:500,cooler:100,carve:50,splash:200,look:100,shark:640};
const skiSum=J=>Math.max(0,J.tricks+J.extra-SKI.refill*J.wipes);
const skiJob=()=>({leg:19,dir:1,ski:1,free:1,rev:0,reg:1,fish:'grouper',lb:0,mod:'',pay:0,wx:'clear',t0:2.3,t1:2.6,seed:rnd(99)});
const skiRow=()=>`<button class="row_ sm" data-ski="1"><i>🎿</i><span class="mid"><b>Ski Kyle</b><small>Tow him and his martini behind the float plane. Ramps and a manatee${SAVE.skiB2?`. Best ${money(SAVE.skiB2)}`:''}</small></span><strong>${money(SKI.pay)}+</strong></button>`;
const SKIT=[['cooler',60,6],['buoy',110,8],['buoy',150,-8],['buoy',190,8],['buoy',230,-8],['boat',262,3],['ramp',305,0],['manatee',390,0],['cooler',445,-10],['buoy',466,-1],['boat',495,8],['boat',540,-7],['ramp',600,9],['cooler',650,9],
 ['buoy',705,-9],['buoy',742,9],['buoy',779,-9],['boat',808,4],['manatee',845,-5],['skiff',895,10],['buoy',930,2],['ramp',965,-8],['boat',1025,0],['cooler',1080,11],['cooler',1108,0],['cooler',1136,-11],['boat',1165,-3],['manatee',1200,6],['manatee',1200,1.5,.55],['boat',1255,-9],['boat',1285,9],['buoy',1315,3],['buoy',1318,-10],['ramp',1360,0,1.35]];
const skiC=s=>16*Math.sin(s/230);
const skiAt=(J,s,u)=>[skiC(s)+u,J.z0-s];
/* ----- how it started: three guys at the floating bar and one bad idea ----- */
const SKIBAR=[['Kyle',"Gentlemen. I've had an idea.",2.4],['Matt',"Oh no.",1.8],['Kyle',"Water skiing. Behind your airplane.",2.8],['Matt',"Behind my WHAT.",2.2],['Thomas',"I have seen worse ideas, mon. Not many.",3],['Kyle',"I won't even put my drink down.",2.6],['Thomas',"Den I wait at the finish, to fish you out.",3],['Matt',"Fine. One run.",2.2]];
/* where each of them stands on the deck */
const SKIAT={Thomas:[-1.85,4.1],Matt:[-.35,4.0],Kyle:[1.5,4.6]};
const skiBarPos=J=>[skiC(0),J.z0+70];
function skiBarSay(J){const[who,t,d]=SKIBAR[J.bi];J.bt=0;chapSay(t,who,d+.5)}
function skiBarNext(){const J=F&&F.sk2;if(!J||J.st!=='bar'||J.bt<.25)return;if(++J.bi>=SKIBAR.length)skiBarEnd();else skiBarSay(J)}
function skiBarEnd(){const J=F&&F.sk2;if(!J||J.st!=='bar')return;J.st='wait';J.t=0;J.cx=null;flash=.5;chapSay("Rope's on. Hit it when you're ready, genius.",'Matt',5);skiPlane(J,0);skiCam(J,1);skiHud(J)}
function skiBarCam(J,dt){const[bx,bz]=skiBarPos(J),p=SKIAT[SKIBAR[Math.min(J.bi,SKIBAR.length-1)][0]],k=Math.min(1,dt*3),wide=J.bi===0;
 J.bx=J.bx==null?0:J.bx+((wide?0:p[0]*.28)-J.bx)*k;J.bd=J.bd==null?15:J.bd+((wide?14:13)-J.bd)*k;PH={ex:[bx+J.bx+.2,3.9,bz+J.bd],at:[bx+J.bx,3.15,bz+4.4],fov:innerWidth<innerHeight?.98:.72,noPlane:1,close:1}}
function skiBarDraw(P,J){limeMesh();tentMesh();const[bx,bz]=skiBarPos(J),t=F.t,y=1.2,who=SKIBAR[Math.min(J.bi,SKIBAR.length-1)][0],g=n=>who===n?.35+Math.sin(t*7)*.28:0;
 put(P,meshes.tbbar,basis([1,0,0],[0,1,0],[0,0,-1],[bx,Math.sin(t*1.1)*.05,bz]));
 const man=(n,k,o)=>{const[x,z]=SKIAT[n];if(n==='Kyle')J.pk=[bx+x,y+1.15,bz+z];person(P,hostMesh(k),bx+x,y,bz+z,Math.PI+(n==='Kyle'?.12:n==='Thomas'?-.18:0),o)},cup=(x,h,z)=>put(P,meshes.coco,basis([1,0,0],[0,1,0],[0,0,-1],[bx+x,h,bz+z],.022));
 man('Thomas','thomas',{arm:.9,el:1.25,arm2:.15+g('Thomas')*2.2,el2:.9});cup(-2.22,2.3,4.65);
 man('Matt','me',{arm:.15+g('Matt')*2,el:who==='Matt'?1:.22,arm2:.9,el2:1.25});cup(-.72,2.3,4.55);
 let h=null;man('Kyle','kyle_ski',{arm:.15+g('Kyle')*3,el:who==='Kyle'?.9:.22,out:who==='Kyle'?.5:.07,arm2:1.8,el2:.8,out2:1.5,hand:(q,m)=>{if(q===1)h=[0,1,2].map(i=>m[4+i]*-.29+m[8+i]*-.02+m[12+i])}});if(h)put(P,meshes.skmart,basis([1,0,0],[0,1,0],[0,0,-1],[h[0],h[1]-.04,h[2]],.66))}
function skiInit(){const J=F.sk2={rope:SKI.rope+({otter:4,goose:9,alb:14}[PLANES[SAVE.sel].id]||0),z0:-W.L*.3,s:0,u:0,vu:0,v:0,y:0,vy:0,st:'wait',t:0,rt:0,sx:0,air:0,tk:null,nt:0,combo:0,pot:0,tricks:0,extra:0,fin:0,wipes:0,wipe:0,safe:0,said:{},line:0,items:SKIT.map(([k,s,u,k2],i)=>({k,s,u,big:k==='ramp'?k2||1:0,size:k==='manatee'?k2||1:1,i,done:0})),py:0,pth:0,pw:{},kw:{},best:0};
 F.job.buddy=false;F.photo=null;mode='ski';PH=null;stick=null;look=null;In.thr=0;$('#stick').style.display='none';$('#ui').hidden=true;$('#toasts').replaceChildren();$('#radio').classList.remove('on');document.body.className='';LV.boats=[];OC.s=[];OC.b=[];OC.set=null;/* the course is closed to traffic */boatMeshes();skiMeshes();skiPlane(J,0);for(let i=0;i<60;i++)stream(F.x,F.z,4);skiUI();skiCam(J,1);
 if(F.job.again)chapSay("Kyle has never skied. Kyle brought a martini. Hit it when he is ready.",'Matt',6);else{J.st='bar';J.bi=0;skiBarSay(J);skiBarCam(J,1);skiHud(J)}}
/* the airplane: on the rope's end, out in front. it hops over anything in its way */
function skiPlane(J,dt){const s=J.s+J.rope,x=skiC(s),z=J.z0-s,ps=Math.atan(16/230*Math.cos(s/230));let y=0;
 if(J.st==='ski')for(const it of J.items){const H={boat:12,ramp:4.5,manatee:3,buoy:3.5,skiff:5}[it.k];if(!H||Math.abs(it.u)>11)continue;const d=Math.abs(s-it.s);if(d<30)y=Math.max(y,H*Math.pow(Math.cos(d/30*1.5708),2))}
 if(J.st==='fly'||J.st==='drop'||J.st==='end')J.py=Math.min(60,J.py+Math.max(0,J.rt-.6)*4.2*dt);else J.py+=(y-J.py)*Math.min(1,dt*6||1);
 const th=J.st==='fly'||J.st==='drop'||J.st==='end'?Math.min(.22,J.rt*.09):0;
 Object.assign(F,{x,z,y:gearH()+J.py,ps,V:Math.max(J.v,0),air:J.py>.4,rpm:J.st==='bar'?.1:J.st==='wait'?.35:.85,phase:'cruise',done:0});Object.assign(F,axes(ps,th,(J.st==='ski'?Math.sin(J.s/90)*.02:0)))}
function skiGo(){const J=F&&F.sk2;if(!J||J.st!=='wait')return;J.st='ski';J.t=0;burstN(.5,.3,500,'lowpass');chapSay("HIT IT!",'Kyle',2)}
const skiSay=(J,k,t,who,sec=3)=>{if(J.said[k])return;J.said[k]=1;chapSay(t,who,sec)};
const skiPay=(n,t)=>{chime();chapSay(`${t} +$${n.toLocaleString()}`,'',1.7)};
function skiTrick(){const J=F&&F.sk2;if(!J||mode!=='ski'||!J.air||J.tk||J.wipe||J.st!=='ski')return;J.tk={n:J.nt%3,p:0};J.nt++;beep(500+J.combo*140,.18,.1,'sine',0,300)}
const TRICKS=[['HELICOPTER',150],['SUPERMAN',250],['BACKFLIP',350]];
const OUCH=["Kyle down. I repeat, Kyle is down.","I felt that one from up here.","Grab the rope, genius.","Ten out of ten. Beautiful. Do not do it again.","Did you lose the sunglasses? Priorities."];
/* where the shark is: fin first, then up alongside with his mouth open, then gone */
function skiShark(J){const S=J.sh;if(!S||S.t>=3.3||J.st!=='ski')return null;const t=S.t,a=sm(0,1.3,t),l=t>1.3&&t<2.4?Math.sin((t-1.3)/1.1*3.1416):0,g=sm(2.3,3.3,t),back=mix(mix(8.5,3.4,a),.2,sm(1.2,1.8,t))+g*9,u=S.u+S.side*(1.1*(1-l)+3.5*sm(1.2,1.7,t)*(1-g))+Math.sin(t*5)*.4*(1-l);
 return{s:J.s-back,u,y:-.5+l*1.15-g*1.8,yaw:Math.cos(t*5)*.3*(1-l)-S.side*1.35*l,pitch:.26*l,jaw:l*(t<2?1:Math.max(0,1-(t-2)*5))}}
function skiWipe(J,why){J.wipe=.001;J.wipes++;J.tk=null;J.pot=0;J.combo=0;J.air=0;J.vy=0;flash=.3;burstN(.6,.5,450,'lowpass');beep(220,.4,.12,'sine',0,-120);chapSay(why||OUCH[J.wipes%OUCH.length],why?'Thomas':'Matt',2.6)}
function skiHit(J){if(J.wipe||J.safe>0)return;for(const it of J.items){const ds=J.s-it.s,du=J.u-it.u;if(Math.abs(ds)>12)continue;
 if(it.k==='cooler'){if(!it.done&&J.y<2&&Math.abs(ds)<2.8&&Math.abs(du)<2.4){it.done=1;J.extra+=SKI.cooler;skiPay(SKI.cooler,"Thomas's cooler!")}}
 else if(it.k==='boat'){if(J.y<5&&Math.abs(ds)<6.5&&Math.abs(du)<2.9)return skiWipe(J,"Dat is a BOAT, mon. Go around the boat.")}
 else if(it.k==='buoy'){if(J.y<1.4&&Math.abs(ds)<1.2&&Math.abs(du)<1.1)return skiWipe(J)}
 else if(it.k==='skiff'){if(J.y<2.5&&Math.abs(ds)<3.4&&Math.abs(du)<2)return skiWipe(J,"You skied into Donny. Donny is upset, mon.")}
 else if(it.k==='manatee'){if(J.y<1.6*it.size&&Math.abs(ds)<2.8*it.size&&Math.abs(du)<2.3*it.size)return skiWipe(J,"You hit the manatee. He will remember dis.")}}}
/* what he just went past */
function skiPass(J,was){for(const it of J.items){if(it.done||it.k==='cooler'||it.k==='ramp'||!(was<it.s&&J.s>=it.s))continue;it.done=1;if(J.wipe||J.safe>0)continue;const du=J.u-it.u;
 if(it.k==='buoy'){if(du*it.u>0){J.extra+=SKI.carve;skiPay(SKI.carve,'Nice carve')}}
 else if(it.k==='skiff'&&Math.abs(du)<6){J.extra+=SKI.splash;chapSay("Y'all soaked my sandwich!",'Donny',2.6);chime()}
 else if(it.k==='manatee'&&Math.abs(du)<6&&it.size>=1){J.extra+=SKI.look;skiSay(J,'look'+it.s,["He gave me a LOOK.","Same manatee. He followed us.","He brought his kid. This is personal now."][J.nm=(J.nm||0)%3],'Kyle',2.6);J.nm++}}}
function skiStory(J){const s=J.s;if(s>25)skiSay(J,'b',"Go OUTSIDE the orange balls, mon. Carve it!",'Thomas');if(s>265)skiSay(J,'r',"Is that a ramp? That is a ramp.",'Kyle',2.4);
 if(s>350)skiSay(J,'m1',"Manatee, dead ahead. Do not hit the manatee.",'Matt');if(s>860)skiSay(J,'d',"That is Donny. Splash him. Do not hit him.",'Matt');if(s>1050)skiSay(J,'c',"Drinks in the water! Grab dem, grab dem!",'Thomas');if(s>1310)skiSay(J,'big',"BIG one! Send it, mon!",'Thomas',2.4)}
function skiTick(dt){const J=F&&F.sk2;if(!J)return;F.t+=dt;J.t+=dt;const key=K.arrowleft||K.a?-1:K.arrowright||K.d?1:0,sx=J.wipe||J.st==='end'?0:key||J.sx;const sp=!!K[' '];if(J.st==='bar'){J.bt+=dt;if(sp&&!J.sp)skiBarNext();else if(J.bt>SKIBAR[J.bi][2]){J.bt=1;skiBarNext()}J.sp=sp;if(J.st==='bar'){J.t=0;skiPlane(J,dt);stream(skiBarPos(J)[0],skiBarPos(J)[1],2);skiBarCam(J,dt);skiHud(J);return}}if(sp&&!J.sp){if(J.st==='wait')skiGo();else if(J.st==='fly')skiFree();else skiTrick()}J.sp=sp;
 if(J.st==='wait'){J.v=0}
 else if(J.st==='ski'){const top=17.5+4.5*cl(J.s/SKI.end,0,1),was=J.s;J.safe=Math.max(0,J.safe-dt);
  /* the manatee is annoyed. he swims at you */
  for(const it of J.items){const d=it.s-J.s;if(it.k==='manatee'&&it.size>=1&&d>9&&d<48&&!J.wipe){it.u+=cl(J.u-it.u,-1,1)*2.6*dt;if(d<36&&it.s>800)skiSay(J,'chase',"Is the manatee CHASING him?",'Matt',2)}}
  if(J.wipe){J.wipe+=dt;J.v+=(5-J.v)*Math.min(1,dt*3);J.y=Math.max(0,J.y-6*dt);J.vu*=1-Math.min(1,dt*3);if(J.wipe>2.5){J.wipe=0;J.safe=2.2;J.y=0;J.v=11}}
  else{J.v+=(top-J.v)*Math.min(1,dt*1.3);J.vu+=(sx*15-J.vu)*Math.min(1,dt*(J.air?1.4:3.4))}
  J.s+=J.v*dt;J.u+=J.vu*dt;if(Math.abs(J.u)>SKI.wide){J.u=Math.sign(J.u)*SKI.wide;J.vu=0}
  /* a shark would like a word. he gets about three seconds */
  if(!J.sh&&J.s>SKI.shark&&!J.air&&!J.wipe){J.sh={t:0,side:J.u>0?-1:1,u:J.u};chapSay("SHARK, mon! SHARK!",'Thomas',1.5);burstN(.5,.3,500,'lowpass')}
  const S=J.sh;if(S&&S.t<3.3){const was_=S.t;S.t+=dt;S.u+=(J.u-S.u)*Math.min(1,dt*2.2);if(S.t<2.4&&!J.wipe)J.v+=(top+4-J.v)*Math.min(1,dt*2);if(was_<1.3&&S.t>=1.3){chapSay("NOT THE MARTINI!",'Kyle',1.4);burstN(.4,.35,700,'lowpass')}if(was_<3&&S.t>=3)chapSay("He only wanted the olive.",'Matt',2.2)}
  /* ramps, and the air after */
  let deck=0;if(!J.wipe&&!J.air)for(const it of J.items){if(it.k!=='ramp')continue;const d=J.s-it.s;if(Math.abs(J.u-it.u)<3.6&&d>-3.5*it.big&&d<=3.5*it.big){deck=2.2*it.big*(d+3.5*it.big)/(7*it.big);J.on=it}}
  if(!J.air){if(deck){J.y=deck}else if(J.on&&J.s>J.on.s&&!J.wipe){J.air=1;J.vy=9.4*J.on.big;J.combo=0;J.pot=0;J.on=null;burstN(.25,.25,900);if(!J.said.air){J.said.air=1;chapSay("Do a trick! I am filming!",'Matt',1.8)}}else if(!J.wipe){J.y=0;J.on=null}}
  if(J.air){J.vy-=9.8*dt;J.y+=J.vy*dt;if(J.tk){J.tk.p+=dt/.72;if(J.tk.p>=1){const[n,p]=TRICKS[J.tk.n];J.pot+=p;J.combo++;J.tk=null;chime();chapSay(`${n}!`,'',1)}}
   if(J.vy<1.5&&(J.shot||0)<(J.tk||J.combo?2:1))skiSnap(J);
   if(J.y<=0){J.y=0;J.air=0;for(let i=0;i<2;i++)burstN(.2,.22,600,'lowpass');if(J.tk&&J.tk.p<.82)skiWipe(J,"Land it FIRST, mon!");else{if(J.tk){J.pot+=TRICKS[J.tk.n][1];J.combo++;J.tk=null}if(J.combo){const n=Math.round(J.pot*(1+.2*(J.combo-1))/10)*10;J.tricks+=n;J.best=Math.max(J.best,J.combo);skiPay(n,J.combo>1?`STUCK IT, ${J.combo} TRICKS`:'STUCK IT')}J.pot=0;J.combo=0}}}
  skiHit(J);skiPass(J,was);skiStory(J);
  if(J.s>=SKI.end&&!J.wipe&&!J.air){J.st='fly';J.rt=0;J.bs=J.s+SKI.boat;chapSay("Uh oh. I took off. Force of habit.",'Matt',2.6)}}
 else if(J.st==='fly'){J.rt+=dt;J.v+=(23-J.v)*Math.min(1,dt*.8);J.s+=J.v*dt;J.vu+=(sx*9-J.vu)*Math.min(1,dt*2);J.u=cl(J.u+J.vu*dt,-11,11)*(1-Math.min(1,dt*(sx?0:.8)));const want=Math.max(0,J.py-6);J.vy=(want-J.y)*2;J.y+=J.vy*dt;
  if(J.rt>1.6)skiSay(J,'kite',"I AM A KITE! I AM A KITE!",'Kyle',2.4);if(J.y>6)skiSay(J,'tb',"I am under you, mon. Let go when it turns green!",'Thomas',2.6);
  if(J.s>J.bs+55){chapSay("I am not taking you to Miami. Let go.",'Matt',2.4);skiFree(1)}}
 else if(J.st==='drop'){J.rt+=dt;J.s+=J.dv*dt;J.u+=J.vu*dt;J.vy-=9.8*dt;J.y+=J.vy*dt;const ds=J.s-J.bs;
  if(J.y<=2.3&&Math.abs(ds)<10&&Math.abs(J.u)<6){J.y=2.2;J.fin=SKI.deck;J.res='deck';J.st='end';J.et=0;chime();burstN(.2,.4,700,'lowpass');chapSay("RIGHT IN THE BOAT! Are you KIDDING me?",'Thomas',3.2)}
  else if(J.y<=0){J.y=0;const d=Math.hypot(ds,J.u);J.res=d<28?'near':'far';J.fin=d<28?SKI.near:0;J.st='end';J.et=0;flash=.25;burstN(.7,.4,500,'lowpass');chapSay(d<28?"So close, mon! Swim, I got a towel.":"Dat is a long swim. I will finish my drink first.",'Thomas',3.2)}}
 else{J.rt+=dt;J.et+=dt;if(J.et>3.4&&!J.card){J.card=1;skiCard(J);return}}
 skiPlane(J,dt);skiWake(J,dt);stream(F.x,F.z,2);skiCam(J,dt);skiHud(J)}
function skiFree(auto){const J=F&&F.sk2;if(!J||J.st!=='fly'||!auto&&J.y<5)return;J.st='drop';J.dv=J.v*.92;J.vy=Math.max(0,J.vy*.6)+2.5;J.vu*=.4;beep(700,.5,.1,'sine',0,250);if(!auto)chapSay("GERONIMOOO!",'Kyle',1.8)}
/* where would he come down if he let go now */
function skiGuess(J){let s=J.s,y=J.y,vy=Math.max(0,J.vy*.6)+2.5,t=0;while(y>2.3&&t<6){vy-=9.8/30;y+=vy/30;s+=J.v*.92/30;t+=1/30}return s-J.bs}
function skiWake(J,dt){const p=J.pw,k=J.kw,s=J.s+J.rope;Object.assign(p,{x:skiC(s),z:J.z0-s,ps:F.ps,v:J.v*1.2,air:J.py>.4,t:J.t});wakeTick(p,dt);Object.assign(k,{x:skiC(J.s)+J.u,z:J.z0-J.s+6,ps:Math.atan2(J.vu,J.v||1),v:J.v*.7,air:J.y>.3||J.wipe>0,t:J.t});wakeTick(k,dt)}
function skiCam(J,dt){const x=skiC(J.s)+J.u,z=J.z0-J.s,k=Math.min(1,dt*6),high=J.st==='fly'||J.st==='drop';
 J.cx=J.cx==null?x:J.cx+(x-J.cx)*k;
 if(J.st==='end'){const bx=skiC(J.bs),bz=J.z0-J.bs;PH=J.res==='deck'?{ex:[bx+15,8,bz+14],at:[bx,3,bz+2],fov:1.05}:{ex:[x+14,6,z+16],at:[(x+bx)/2,2,(z+bz)/2],fov:1.1};return}
 const S=J.sh,q=S&&J.st==='ski'?sm(0,.5,S.t)*(1-sm(2.6,3.4,S.t)):0,ex=[mix(J.cx,skiC(J.s),.15),(high?7:10)+J.y*(high?1:.5)+q*1.5,z+(high?16:14)+q*4],at=[mix(J.cx,skiC(J.s+40),.4),(high?1.2:.5)+J.y*(high?.55:.4),z-23];PH={ex,at,fov:1.2}}
/* a picture of the best bit, from out beside him */
function skiSnap(J){const x=skiC(J.s)+J.u,z=J.z0-J.s,keep=PH;J.shot=J.tk||J.combo?2:1;skiPlane(J,0);PH={ex:[x+4.5,J.y+1.3,z+5.5],at:[x-.3,J.y+1,z-1],fov:2*Math.atan((innerWidth/innerHeight<1.333?.55/(innerWidth/innerHeight):.41)),close:1};flash=0;draw(0);F.photo=grab(720,540);PH=keep}
function skiUI(){const old=$('#ski');if(old)old.remove();const d=document.createElement('div');d.id='ski';d.style.cssText='position:fixed;inset:0;z-index:5;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;font:600 14px system-ui';const box='background:#062a3acc;border:1px solid #2b6f80;border-radius:16px;';
 d.innerHTML=`<div id="sjH" style="position:absolute;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 12px);display:flex;gap:8px;align-items:center"><div style="${box}padding:10px 12px;min-width:64px" id="sjM">$0</div><div style="${box}padding:16px 12px;flex:1"><div style="height:8px;border-radius:4px;background:#ffffff30;overflow:hidden"><div id="sjP" style="height:8px;width:0;background:#ffc845"></div></div></div><button id="sjC" aria-label="Take a photo" style="${box}width:44px;height:44px;color:#fff;font-size:18px">📷</button><button id="sjX" aria-label="Leave" style="${box}width:44px;height:44px;color:#fff;font-size:18px">✕</button></div>
 <div id="sjT" style="position:absolute;left:14px;right:14px;bottom:calc(env(safe-area-inset-bottom) + 116px);text-align:center;text-shadow:0 1px 4px #000"></div>
 <button id="sjB" style="position:absolute;right:16px;bottom:calc(env(safe-area-inset-bottom) + 24px);min-width:150px;height:82px;border-radius:22px;border:3px solid #fff8;font:800 20px/1.2 system-ui;color:#04263a;touch-action:none"></button>`;
 document.body.appendChild(d);let pid=null,px=0;const J=()=>F&&F.sk2;
 d.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target.closest('button')||pid!==null)return;if(J()&&J().st==='bar'){skiBarNext();return}pid=e.pointerId;px=e.clientX;try{d.setPointerCapture(pid)}catch(_){}});
 d.addEventListener('pointermove',e=>{if(e.pointerId!==pid||!J())return;const dx=e.clientX-px;J().sx=cl(dx/55,-1,1);if(Math.abs(dx)>55)px=e.clientX-Math.sign(dx)*55});
 const up=e=>{if(e.pointerId===pid){pid=null;if(J())J().sx=0}};d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);d.addEventListener('contextmenu',e=>e.preventDefault());
 d.querySelector('#sjB').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const j=J();if(!j)return;if(j.st==='bar')skiBarEnd();else if(j.st==='wait')skiGo();else if(j.st==='fly')skiFree();else skiTrick()});
 d.drop=()=>{pid=null;if(J())J().sx=0};d.querySelector('#sjC').onclick=sideSnap;d.querySelector('#sjX').onclick=()=>{chapClean();loaded='';tab='fly';fv='home';menu()}}
function skiHud(J){const b=$('#sjB');if(!b)return;put_('#sjM','$'+skiSum(J).toLocaleString());$('#sjP').style.width=cl(J.s/SKI.end,0,1)*100+'%';
 $('#sjM').style.visibility=$('#sjP').parentNode.parentNode.style.visibility=J.st==='bar'?'hidden':'';let t='',c='#ffc845';if(J.st==='bar')t='Skip ▸▸',c='#b9c7cc';else if(J.st==='wait')t='HIT IT!',c='#58e08a';else if(J.st==='ski'&&J.air)t=J.tk?TRICKS[J.tk.n][0]:'TRICK!',c=J.tk?'#b9c7cc':'#58e08a';else if(J.st==='fly'&&J.y>5){const g=Math.abs(skiGuess(J))<10;t=g?'LET GO NOW!':'Let go',c=g?'#58e08a':'#ffc845'}
 b.hidden=!t;if(t&&b.dataset.s!==t){b.dataset.s=t;b.textContent=t;b.style.background=c}
 put_('#sjT',J.st==='bar'?'Tap to hear the rest':J.st==='wait'?'Drag left or right to carve':J.st==='ski'&&J.s<120&&!J.air?'Drag left or right to carve':'')}
function skiCard(J){const e=$('#ski');if(e)e.remove();chapSay('');const tot=Math.max(0,SKI.pay+J.tricks+J.extra+J.fin-SKI.refill*J.wipes),best=!F.job.test&&tot>(SAVE.skiB2||0);if(!F.job.test){SAVE.cash+=tot;(SAVE.sd||(SAVE.sd={})).ski=1;if(best)SAVE.skiB2=tot;store()}
 const row=(n,v)=>`<div class="rw"><span>${n}</span><b>${v}</b></div>`;
 card(`<div class="sheet end"><div class="ey">${best?'New best run':'Ski Kyle'}</div><h2 class="grade">${J.res==='deck'?'KYLE STUCK THE LANDING':J.res==='near'?'SO CLOSE':'KYLE IS SWIMMING HOME'}</h2><div class="txtm"><i>🌴</i><div><small>Thomas</small><p>${J.wipes===0?"Never fell, never spilled. Who IS dis man?":J.wipes<4?"He only fell "+(J.wipes===1?'one time':J.wipes+' times')+". Proud of him, mon.":"He spent more time swimming than skiing. Respect."}</p></div></div>${F.photo?`<figure class="pola" style="max-width:212px"><img alt="Kyle in the air on his skis" src="${F.photo}"><figcaption>Matt took this. The martini is fine.</figcaption></figure><button class="lk" data-pic="kyle">Save this photo</button>`:''}<div class="pays">${row('For getting towed',money(SKI.pay))}${J.tricks?row('Tricks','+'+money(J.tricks)):''}${J.extra?row('Carves, coolers and splashes','+'+money(J.extra)):''}${J.fin?row(J.res==='deck'?'Landed in the boat':'Landed near the boat','+'+money(J.fin)):''}${J.wipes?row(`Martini refills (${J.wipes})`,'−'+money(SKI.refill*J.wipes)):row('Martini','Not a drop spilled')}${row('Total',money(tot))}</div><button class="go" data-ski="2">Go again</button><button data-menu="1">Back to the Shack</button></div>`,'mid')}
/* ----- the things in the water ----- */
function skiMeshes(){if(meshes.skrmp)return;
 const R=MB(),red=[.90,.18,.12],w=[.97,.97,.95],dk=[.25,.18,.12];for(let i=0;i<6;i++){const a=-3+i,b=a+1,c=i%2?w:red;R.quad([a,0,3.5],[b,0,3.5],[b,2.2,-3.5],[a,2.2,-3.5],c)}
 for(const x of[-3,3]){R.tri([x,0,3.5],[x,2.2,-3.5],[x,-.3,-3.5],dk);R.tri([x,0,3.5],[x,-.3,-3.5],[x,2.2,-3.5],dk)}R.quad([3,-.3,-3.5],[-3,-.3,-3.5],[-3,2.2,-3.5],[3,2.2,-3.5],dk);meshes.skrmp=mesh(R.o);
 const B=MB();B.cone(0,-.3,0,.9,.45,1.4,10,[1,.48,.05]);B.blob(0,1.45,0,.55,.55,.55,[1,.55,.08],10,6);B.bar([0,1.6,0],[0,3,0],.07,w);B.tri([0,3,0],[.9,2.7,0],[0,2.4,0],red);B.tri([0,3,0],[0,2.4,0],[.9,2.7,0],red);meshes.skbuoy=mesh(B.o);
 const M=MB(),g=[.48,.46,.43],g2=[.58,.55,.51],k=[.05,.04,.04];M.blob(0,.25,-.4,1.35,.95,2.5,g,12,8);M.blob(0,.75,1.9,.88,.78,.95,g,10,7);M.blob(0,.55,2.65,.62,.46,.48,g2,10,6);
 for(const s of[-1,1]){M.blob(s*.16,.74,3.06,.06,.05,.04,k,6,3);M.blob(s*.42,1.12,2.58,.11,.12,.08,[1,1,1],8,5);M.blob(s*.42,1.10,2.66,.055,.065,.04,k,6,3);M.bar([s*.68,1.40,2.52],[s*.20,1.20,2.72],.055,k);M.blob(s*1.35,.05,.9,.62,.14,.34,g,8,4)}
 for(let i=0;i<5;i++)for(const s of[-1,1])M.bar([s*.2,.52,3.02],[s*(.55+i*.06),.62-i*.08,3.15],.012,[.9,.9,.85]);M.blob(0,.15,-3,1.05,.16,.85,g,10,4);meshes.skman=mesh(M.o);
 const boatM=(hull,top)=>{const Q=MB();Q.loft([[-6.5,.05,.25,1.35],[-4.5,1.5,.75,.85],[-1,2.1,.95,.65],[5.5,2.0,.9,.65]],16,(i,q)=>[q>.6?w:hull,q>.6?0:11]);Q.box(0,1.35,.5,3.4,.14,9,[.74,.53,.30]);Q.box(0,1.45,.2,1.9,1.5,2.2,w);Q.box(0,2.3,-.95,1.8,.7,.1,[.14,.26,.36],13);for(const a of[-1.2,1.2])for(const b of[-.6,1.4])Q.bar([a,1.4,b],[a,4.4,b],.07,[.82,.86,.92]);Q.box(0,4.4,.4,3.1,.2,3.2,top);for(const a of[-.6,.6])Q.box(a,.1,5.8,.6,1.9,.8,[.14,.15,.17]);for(const a of[-1,1])Q.bar([a*1.5,4.5,.4],[a*3.6,8.5,3],.035,[.85,.87,.9]);return mesh(Q.o)};
 meshes.skboat0=boatM([.80,.12,.10],w);meshes.skboat1=boatM([.06,.42,.48],[1,.82,.18]);
 const S=MB();S.loft([[-3,.05,.2,.7],[-1.6,.9,.45,.4],[2.8,1,.45,.4]],12,(i,q)=>[[.35,.44,.22],0]);S.box(0,.75,.4,1.4,.12,.5,[.62,.46,.28]);S.box(0,.3,3.1,.4,1,.5,[.14,.15,.17]);S.bar([.8,1.2,.2],[3.2,3.4,-1.6],.03,[.1,.1,.1]);meshes.skskiff=mesh(S.o);
 const K_=MB();for(const x of[-.13,.13]){K_.box(x*1.35,0,-.1,.23,.07,1.8,[.98,.85,.12]);K_.bar([x*1.35,.04,-.98],[x*1.35,.28,-1.3],.1,[.98,.85,.12]);K_.box(x*1.35,.07,.05,.2,.09,.36,[.1,.1,.12]);K_.box(x*1.35,.06,-.6,.24,.03,.3,[.9,.18,.14])}meshes.skski=mesh(K_.o);
 const H=MB();H.bar([-.24,0,0],[.24,0,0],.035,[.96,.82,.14]);meshes.skbar=mesh(H.o);
 /* a very large martini, so you can see it from the airplane */
 const G=MB(),gl=[.86,.95,1],gin=[.80,.96,.72];G.cone(0,-.2,0,.17,.15,.035,12,gl);G.bar([0,-.18,0],[0,.14,0],.03,gl);G.cone(0,.12,0,.03,.3,.32,14,gl);G.cone(0,.435,0,.285,.29,.015,14,gin);G.bar([-.04,.34,0],[.2,.62,0],.014,[.95,.9,.7]);G.blob(.09,.49,0,.085,.075,.075,[.36,.50,.12],8,6);G.blob(.15,.5,0,.035,.035,.035,[.9,.15,.1],6,4);meshes.skmart=mesh(G.o);
 const J_=MB(),sk=[.36,.42,.48],belly=[.90,.92,.93],gum=[.45,.06,.07],tth=[1,1,.97];
 J_.blob(0,0,.1,.55,.56,1.75,sk,14,10);J_.blob(0,-.2,-.1,.47,.38,1.5,belly,12,8);J_.blob(0,.08,-1.35,.38,.3,.72,sk,12,8);
 const fin=(a,b,c,col)=>{J_.tri(a,b,c,col);J_.tri(a,c,b,col)};for(const s of[-1,1]){fin([s*.16,.45,-.4],[0,1.85,.6],[s*.1,.4,.85],s<0?sk:[.30,.35,.41]);fin([s*.1,.4,.85],[0,1.85,.6],[0,.45,1.0],sk);fin([s*.16,.45,-.4],[0,.5,-.5],[0,1.85,.6],sk)}fin([0,0,1.6],[0,1.15,2.75],[0,0,2.15],sk);fin([0,0,1.6],[0,0,2.15],[0,-.55,2.5],sk);
 for(const s of[-1,1]){fin([s*.4,-.15,-.45],[s*1.4,-.55,.35],[s*.4,-.2,.25],sk);J_.blob(s*.33,.18,-1.5,.075,.075,.075,[.02,.02,.02],6,4);J_.bar([s*.2,.34,-1.68],[s*.43,.24,-1.35],.035,[.15,.17,.2])}
 J_.blob(0,-.14,-1.5,.31,.1,.52,gum,10,6);for(let i=0;i<7;i++){const a=-1.5+i*.5,x=Math.sin(a)*.3,z=-1.5-Math.cos(a)*.5;fin([x-.05,-.07,z],[x+.05,-.07,z],[x,-.22,z],tth)}meshes.skshark=mesh(J_.o);
 const W_=MB();W_.blob(0,-.05,-.5,.31,.1,.56,belly,10,6);W_.blob(0,.01,-.5,.26,.06,.5,gum,10,6);for(let i=0;i<7;i++){const a=-1.5+i*.5,x=Math.sin(a)*.26,z=-.5-Math.cos(a)*.48;W_.tri([x-.05,.03,z],[x+.05,.03,z],[x,.17,z],tth);W_.tri([x-.05,.03,z],[x,.17,z],[x+.05,.03,z],tth)}meshes.skjaw=mesh(W_.o)}
LOOK.kyle_ski={...LOOK.kyle,shirt:[.97,.42,.08],pants:[.08,.38,.70],shoe:[.08,.08,.10],grin:1,cap:null,shades:0};
/* knees bent, leaning back on the rope */
function skiKyle(P,J){const h=hostMesh('kyle_ski'),x=skiC(J.s)+J.u,z=J.z0-J.s,T=h.tall||1,t=J.t;
 /* right hand is for the martini, whatever else is going on. it stays level. always */
 const hd={},body=(px,py,pz,ps,lean,sway,o)=>{J.pk=[px,py+1,pz];const A=axes(ps,lean,sway),b=o.bend||0,m=basis(A.r,A.u,A.f,[px,py-.84*(1-Math.cos(b))*T,pz],T);person(P,h,0,0,0,0,{...o,M:m,arm2:1.8,el2:.8,out2:1.75,hand:(q,f)=>{hd[q]=[0,1,2].map(i=>f[4+i]*-.29+f[8+i]*-.02+f[12+i])}});put(P,meshes.skmart,basis([1,0,0],[0,1,0],[0,0,-1],hd[1],1));return m};
 const skis=(px,py,pz,ps,lean=0,sway=0)=>{const A=axes(ps,lean,sway);put(P,meshes.skski,basis(A.r,A.u,A.f,[px,py,pz],T))};
 if(J.st==='wait'){body(x,-.95,z,0,.25,0,{bend:.9,arm:1.35,el:.1,arm2:1.35,el2:.1,out:-.16,out2:-.16});skis(x,-.15,z-1,0,.75);skiRope(P,J,hd[-1]);return}
 if(J.res==='deck'&&J.st==='end'){const bx=skiC(J.bs),bz=J.z0-J.bs;body(bx,2.2,bz+3.4,Math.PI,0,0,{arm:2.7+Math.sin(t*8)*.4,el:.3,arm2:2.7+Math.cos(t*7)*.4,el2:.3});return}
 if(J.st==='end'){body(x,-1.05+Math.sin(t*3)*.08,z,Math.PI,0,0,{arm:2.6+Math.sin(t*6)*.5,el:.4,arm2:.6,el2:1});put(P,meshes.skski,basis([.8,0,.6],[0,1,0],[.6,0,-.8],[x+1.6,.05,z+1],T));return}
 if(J.wipe){const q=J.wipe,spin=Math.min(q,.9)*9,down=q<.9;body(x,down?.3+Math.sin(q/.9*3.14)*1.8:-1+Math.sin(t*4)*.08,z,spin,down?spin*1.3:0,down?spin*.7:0,{arm:2.4+Math.sin(t*14)*.8,arm2:2.4+Math.cos(t*13)*.8,el:.5,el2:.5});
  for(const e of[-1,1])put(P,meshes.skski,basis([Math.cos(q*3),0,Math.sin(q*3)],[0,1,0],[Math.sin(q*3),0,-Math.cos(q*3)],[x+e*(.6+Math.min(q,1)*2),down?Math.sin(Math.min(q,1)*3.14)*2:.05,z+e*Math.min(q,1)*1.4],T*.9));return}
 if(J.safe>0&&Math.floor(t*9)%2)return;
 const tk=J.tk,p=tk?tk.p:0,e=tk?Math.sin(p*3.1416):0,yaw=Math.atan2(J.vu,(J.v||1)*1.6),roll=cl(J.vu*.026,-.34,.34);
 if(J.st==='fly'||J.st==='drop'){const dv=J.st==='drop';body(x,J.y,z,dv?t*3:0,dv?Math.sin(t*5)*.6:-.35,Math.sin(t*2.2)*.15,dv?{arm:2.5+Math.sin(t*10)*.6,arm2:2.5+Math.cos(t*9)*.6,el:.4,bend:.3}:{arm:2.75,el:.1,arm2:2.75,el2:.1,out:-.1,out2:-.1,bend:.25});if(!dv){skis(x,J.y,z,0,-.35,Math.sin(t*2.2)*.15);skiRope(P,J,hd[-1])}return}
 let ps=yaw,lean=J.air?.05:.24,sway=roll,o={bend:J.air?.75:.45,arm:1.35,el:.12,arm2:1.35,el2:.12,out:-.17,out2:-.17},py=J.y+(J.air?0:.07);
 if(tk){if(tk.n===0){ps+=p*6.2832;o.arm2=2.8}else if(tk.n===1){lean=-1.35*e;ps+=e*1.15;o={bend:.1,arm:2.9,el:0,arm2:2.9,el2:0}}else{lean=p*6.2832;py+=e*.6}}
 /* a flip turns about his middle, not his ankles */
 const c=tk&&tk.n?[0,(1-Math.cos(lean))*.9,-Math.sin(lean)*.9]:[0,0,0];body(x+c[0],py+c[1],z+c[2],ps,lean,sway,o);skis(x+c[0],py+c[1],z+c[2],ps,tk&&tk.n===1?lean*.18:lean,sway);
 put(P,meshes.skbar,basis([1,0,0],[0,1,0],[0,0,-1],hd[-1],1));skiRope(P,J,hd[-1])}
function skiRope(P,J,a){const f=F.f;rope(P,a,[F.x-f[0]*5.5,F.y-f[1]*5.5+.4,F.z-f[2]*5.5],.035)}
function skiDraw(P){const J=F&&F.sk2;if(!J||!F.job.ski||mode!=='ski'&&mode!=='end')return;boatMeshes();skiMeshes();if(J.st==='bar'){skiBarDraw(P,J);return}const t=F.t,I=(m,x,y,z,ps=0,sc=1,ph=0,th=0)=>{const a=axes(ps,th,ph);put(P,meshes[m],basis(a.r,a.u,a.f,[x,y,z],sc))};
 for(const it of J.items){const d=it.s-J.s;if(d<-40||d>260)continue;const[x,z]=skiAt(J,it.s,it.u),bob=Math.sin(t*2+it.i)*.08;
  if(it.k==='ramp')I('skrmp',x,0,z,0,it.big);else if(it.k==='buoy')I('skbuoy',x,bob,z,0,1,Math.sin(t*1.7+it.i)*.1);
  else if(it.k==='cooler'){if(!it.done){I('tbcool',x,.25+bob*2,z,t*.6,1.5);I('skbuoy',x,.9+bob*2,z,0,.3)}}
  else if(it.k==='boat')I('skboat'+(it.i%2),x,bob,z,it.u>=0?.06:-.06,1,Math.sin(t*1.3+it.i)*.03);
  else if(it.k==='skiff'){I('skskiff',x,bob,z,.5);person(P,hostMesh('donny'),x,.55+bob,z+.4,.5+Math.PI,{arm:J.s>it.s?2.7+Math.sin(t*9)*.4:1.1,el:.5,arm2:.6,el2:1})}
  else if(it.k==='manatee'){const up=sm(75,40,d);I('skman',x,-1.5*it.size+1.45*up*it.size+bob,z,Math.atan2(J.u-it.u,14)*-.6,it.size,Math.sin(t*2.6)*.05*up,d<14&&d>-4?.18:0)}}
 const s=J.bs||SKI.end+SKI.boat;if(s-J.s<400){const[x,z]=skiAt(J,s,0);I('tbhull',x,.1,z);person(P,hostMesh('thomas'),x,1.85,z+1.1,Math.PI,{arm:2.6+Math.sin(t*6)*.5,el:.3,arm2:1,el2:.5})}
 const q=skiShark(J);if(q){const[x,z]=skiAt(J,q.s,q.u),a=axes(q.yaw,q.pitch,0),m=basis(a.r,a.u,a.f,[x,q.y,z],1.15);put(P,meshes.skshark,m);put(P,meshes.skjaw,mul(m,rotX(-q.jaw*.75,0,-.2,-1.0)))}
 skiKyle(P,J)}
function skiSprites(spr,amb){const J=F&&F.sk2;if(!J||!F.job.ski||mode!=='ski'&&mode!=='end')return;boatSprites(spr,amb,J.pw);boatSprites(spr,amb,J.kw);
 const x=skiC(J.s)+J.u,z=J.z0-J.s,w=a=>[.95,.98,1,a];
 /* the rooster tail off his skis */
 if(J.st==='ski'&&J.y<.2&&!J.wipe){const hard=cl(Math.abs(J.vu)/12,0,1),sd=-Math.sign(J.vu||0);for(let i=0;i<34;i++){const q=(i/34+J.t*2.4)%1;spr(x+sd*q*(.6+hard*3)+(hs(i,2)-.5)*(.4+q),.1+Math.sin(q*3.14)*(.25+hard*1.3)*(.6+hs(i,3)*.7),z+.7+q*3.5+hs(i,5)*.6,.07+q*.16,w((.25+hard*.35)*(1-q)))}}
 if(J.wipe&&J.wipe<1.2)for(let i=0;i<26;i++){const a=i*2.4,d=(1+J.wipe*6)*(.3+hs(i,3));spr(x+Math.cos(a)*d,Math.max(.2,J.wipe*(8+hs(i,5)*8)-J.wipe*J.wipe*10),z+Math.sin(a)*d,.6+hs(i,1),w(.8*(1-J.wipe/1.2)))}
 /* the shark churns up the water */
 const q=skiShark(J);if(q&&q.y>-1.6){const[sx_,sz_]=skiAt(J,q.s,q.u);for(let i=0;i<22;i++){const f=(i/22+J.t*3)%1,e=i%2?1:-1;spr(sx_+e*f*(.5+hs(i,2)),.08+Math.sin(f*3.14)*(.2+hs(i,3)*(q.jaw?1.4:.35)),sz_-.6+f*4,.1+f*.28,w(.6*(1-f)))}}
 /* the manatee blows */
 for(const it of J.items){if(it.k!=='manatee')continue;const d=it.s-J.s,c=(J.t*.9+it.i)%2.2;if(d<0||d>60||c>.7)continue;const[mx,mz]=skiAt(J,it.s,it.u);for(let i=0;i<6;i++)spr(mx+(hs(i,4)-.5)*c*2,1.6*it.size+c*3*(.4+hs(i,6)),mz+2.6*it.size,.18+c*.4,w(.7*(1-c/.7)))}}
