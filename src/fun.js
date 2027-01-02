/* ===== Kyle's photos: the two of them grinning, with whatever you were looking at behind them ===== */
LOOK.me_c={...LOOK.me,cheese:1};LOOK.kyle_c={...LOOK.kyle,cheese:1};
function snapShot(q){if(F.keep)return;const cv=$('#cv'),asp=(cv.clientWidth||innerWidth)/(cv.clientHeight||innerHeight),fov=2*Math.atan(asp<1.333?.55/asp:.41),far=F.p.id==='kingair'||kin(F.p)==='goose'||kin(F.p)==='jet'||F.p.id==='cg',storm=q.r&&(q.r.storm||q.r.ch),y0=F.y;let ex,at,noPlane=0;flash=0;
 if(storm){const dx=q.x-F.x,dz=q.z-F.z,d=Math.hypot(dx,dz)||1,f=[dx/d,0,dz/d],k=far?1.35:1;ex=[F.x-f[0]*40*k-f[2]*6,Math.max(F.y+9,gnd(F.x-f[0]*40,F.z-f[2]*40)+3),F.z-f[2]*40*k+f[0]*6];at=[q.x,mix(F.y-4,q.y,q.r.ch?-.10:.5),q.z]}
 else if(q.self){/* never from up in the soup: that is what washed them out */if(F.y>W.deck-220)F.y=Math.max(gnd(F.x,F.z)+60,W.deck-240);const a=F.ps+Math.PI*.74,d=far?32:23,x=F.x+Math.sin(a)*d,z=F.z-Math.cos(a)*d;ex=[x,Math.max(F.y+4.5,gnd(x,z)+2),z];at=[F.x,F.y-3.6,F.z]}
 else{const g=q.pg??gnd(q.x,q.z),h=cl(q.ph??Math.max(q.y-g,q.r&&BIGHIT[q.r.id]?BIGHIT[q.r.id][2]+8:0),14,400),D=q.pd||cl(h*2.4,80,520),dx=F.x-q.x,dz=F.z-q.z,d=Math.hypot(dx,dz)||1,x=q.x+dx/d*D,z=q.z+dz/d*D,y=Math.max(gnd(x,z)+7,Math.min(g+h*.62,W.deck-180));ex=[x,y,z];at=[q.x,y,q.z];noPlane=1}
 PH={ex,at,fov,sel:1,noPlane,z:storm&&!q.r.ch};draw(0);F.photo=grab(720,540);PH=null;F.y=y0;flash=.9;burstN(.05,.35,3800,'highpass');setTimeout(()=>burstN(.05,.25,2600,'highpass'),70)}
/* drawn close to the lens, leaning in, teeth out */
function selfiePeople(P){const{ex,at}=PH,Fw=nrm([at[0]-ex[0],at[1]-ex[1],at[2]-ex[2]]),R=nrm(crs(Fw,[0,1,0])),U=crs(R,Fw),solo=F.volc&&!F.job.buddy;
 const one=(k,x,tilt,o)=>{const u=nrm([0,1,2].map(i=>U[i]*Math.cos(tilt)+R[i]*Math.sin(tilt))),f=Fw.map(v=>-v),r=nrm(crs(f,u)),p=[0,1,2].map(i=>ex[i]+Fw[i]*1.32+R[i]*x-U[i]*.14-u[i]*1.76);person(P,hostMesh(k),0,0,0,0,{...o,M:basis(r,u,f,p,1)})};
 one('me_c',solo?0:-.29,solo?.08:.15,{arm2:2.5,el2:1.5,out2:.75,arm:.15});if(!solo)one('kyle_c',.30,-.13,{arm:1.5,el:.12,out:.42,arm2:.15})}

/* ===== the phone. people check in, mostly Donny ===== */
const CALL={
thomas:{n:'Thomas, St. John',say:["Weather report, mon. The waves are firing. Miss you!","Surf's up, sky's blue, goat's on the dock again. Come down.","Bro. The grouper are biting and I am not. Come help.","Forecast is sunny with a chance of me doing nothing.","I made too many Painkillers. This is not a complaint.","Wind is offshore, vibes are onshore. Miss you, captain.","A barracuda looked at me funny. Just keeping you updated.","The volcano burped. Probably fine. Probably.","Double overhead today, bro. I'm watching it from a hammock.","My dreads got caught in the outboard. Little trim. All good.","When you coming back? The stool misses you.","Weather report: gorgeous. Full report: also gorgeous.","A turtle stole my flip flop. Respect to him.","I learned a new knot. I cannot undo it. Bring a knife."]},
donny:{n:'Donny',say:["Just checkin' in. Ain't seen nothin'. Gonna see nothin' a while longer.","Bud, I'm whisperin' cause I'm in the stand. HEY. Sorry, squirrel.","You seen my good knife? Never mind. I'm sittin' on it.","I got camo so good I can't find my own legs.","Cracked a cold one for you. Drank it for you too.","If you fly over Clinton, don't. You'll spook 'em.","My trail cam got four hundred pictures of the same raccoon.","Tammy at the feed store asked about you. I told her you was taller.","I found a boot in the woods. Just one. I been thinkin' about it all day.","Deer pee on my good shirt again. Smells like success.","Truck won't start. That's alright, I live here now.","I shot my shot. I missed. The deer laughed, I heard him.","Bring corn. Bring more corn than that. You know the corn.","My beard caught a cricket. We're friends now.","Mama says I need a haircut. Mama can climb up here and say it.","It's colder than a well digger's lunchbox out here.","I been up this tree since four. Don't know which four.","You ever eat a gas station egg? Asking for a fella I know. Me.","Sky's pretty today. Don't tell nobody I said that."],
  /* and one long story that carries on every time he calls about it */
  saga:["Bud. BUD. Seen a buck today big as a golf cart. I'm callin' him Big Randy.","Update on Big Randy. He ate my corn and looked me dead in the eye.","Big Randy got my sandwich. Right out the bag. This is personal now.","Built me a taller stand for Big Randy. Built it on a slant. Workin' on it.","Big Randy was standin' under my stand while I slept. I got his picture. He took it, I think.","Had Big Randy dead to rights and my phone rang. It was you. Don't call.","Put my orange hat down for one minute. Big Randy's wearin' it on them antlers.","Me and Big Randy shared a honeybun today. I don't wanna talk about what that means.","I ain't gonna shoot Big Randy. He's family. Now his cousin, I don't know that fella."]},
mamag:{n:'Mama G',say:["I saw you on the news! Be careful!","My heart just dropped and I don't even know why. Level that thing out.","Honey, was that you? The whole street heard it.","You fly like your uncle drove. We don't talk about how that ended. Sold the car.","I've got chili on and nerves shot. Slow down.","Gladys says she saw a plane doing tricks. Tell me it wasn't you.","I did not raise... well, somebody raised you to fly better than that.","Do you have a coat? What if you fall? Wear a coat.","The man on channel five said 'reckless.' He had your picture!","Call me when you land. I mean it. Not text. Call."]},
jim:{n:'JimDawg',say:["Just ate. Thought you oughta know.","Somethin' bit my line and took the whole pole. Good pole, too.","It's so hot the fish are askin' for ice.","I ain't busy. I'm just real still.","You still flyin'? Well alright then. That's all I had.","Found a ham in my truck. Don't remember the ham."]}};
function phone(who,key,list,cap){const C=CALL[who];[0,.14,.5,.64].forEach(t=>beep(t%.5<.1?1180:940,.09,.04,'triangle',t));radio(draw1('call_'+key,list||C.say),'📞 '+C.n)}
const WEST=['co','vail','den','tel','ks'];
function callTick(dt){const j=F.job;if(j.duty||j.quick||F.done||F.wg&&(F.wg.st===1||F.wg.st===2))return;const c=F.ph_||(F.ph_={t:0,at:35+Math.random()*55,n:0,hard:0,mom:0});
 if(!F.air||F.phase!=='cruise')return;c.t+=dt;
 /* a climb or a dive she would not care for */
 if(F.th>.55||F.f[1]<-.5)c.hard+=dt;else c.hard=Math.max(0,c.hard-dt);
 if(!c.mom&&c.hard>1.6&&radioT<=4&&!ASK){c.mom=1;if(Math.random()<.75){c.pend=1;c.wait=1.5}}
 if(c.pend&&(c.wait-=dt)<=0&&radioT<=0&&!ASK){c.pend=0;return phone('mamag','mom')}
 if(c.n>=(W.L>12000?2:1)||c.t<c.at||radioT>0||ASK||F.task&&!F.task.p&&Math.hypot(F.task.x-F.x,F.task.z-F.z)<1200)return;
 c.n++;c.at=c.t+80+Math.random()*60;if(Math.random()<(c.n>1?.6:.3))return;
 if(!j.dn&&WEST.includes(W.to)&&Math.random()<.5)return phone('donny','west',["I hear you're in Colorado. Blast me an elk!","You're out west? Get me an elk. A big dumb one.","Colorado, huh. They got beer up there or just the thin kind of air?","If you see an elk, tell him Donny says come on down.","Elk. E, L, K. Don't come home without one."]);
 const r=Math.random(),who=r<.55&&!j.dn?'donny':r<.80&&!j.tj?'thomas':r<.90?'jim':'donny';if(who==='donny'&&j.dn)return;
 if(who==='donny'){const i=SAVE.saga||0;if(i<CALL.donny.saga.length&&Math.random()<.6){SAVE.saga=i+1;store();return phone('donny','saga'+i,[CALL.donny.saga[i]])}}
 phone(who,who)}

/* ===== once in a great while Kyle climbs out on the wing for the shot ===== */
function wingTick(dt){const j=F.job,R=rideOf(j);if(!(j.buddy||R&&R.w==='kyle')||j.duty||j.quick||kin(F.p)==='jet'||F.done){wingOff();return}
 let w=F.wg;if(!w){w=F.wg={st:0,t:0,air:0,calm:0,bad:0,on:Math.random()<(SAVE.wingN?.3:.6),at:30+Math.random()*50,side:Math.random()<.5?-1:1}}
 if(!w.on||w.st===3)return;const level=Math.abs(F.ph)<.22&&Math.abs(F.th)<.20,cruising=F.air&&F.phase==='cruise';
 if(!w.st){if(!cruising)return;w.air+=dt;w.calm=level&&Math.abs(F.inp.x)<.2?w.calm+dt:0;if(w.air<w.at||w.calm<2||radioT>0||ASK||F.y<40||F.y>W.deck-40||-F.z>W.L*.7||F.task&&!F.task.p&&Math.hypot(F.task.x-F.x,F.task.z-F.z)<1500)return;
  w.st=4;w.t=0;w.btn=1;radio(draw1('ky_wing',KY.wing),'Kyle');return}
 /* he asks first and waits, so it never lands on you in the middle of a turn */
 if(w.st===4){w.t+=dt;if(!cruising||w.t>30)return wingEnd(w);actB('KYLE OUT?','Tap when ready');return}
 /* his weight drags that wing down a little. hold it up */
 {const a=w.side*(.045+.05*Math.sin(F.t*2.1)+(w.st===2?.02:0))*dt;F.r=nrm(rot(F.r,F.f,a));F.u=nrm(rot(F.u,F.f,a))}
 /* a wobble gets a warning and stops the clock. four seconds of it, or a spin, sends him back */
 const bad=F.stall||Math.abs(F.ph)>.55||Math.abs(F.th)>.40||F.g>2.6||F.g<.2;w.bad=bad?w.bad+dt:Math.max(0,w.bad-dt);
 if(!F.air||F.sp||Math.abs(F.ph)>1.5||w.bad>4){wingEnd(w);radio(draw1('ky_wingno',KY.wingno),'Kyle');msg('He is back inside','Barely. No photo');return}
 if(!bad)w.t+=dt;
 if(w.st===1){F.wk={side:w.side,k:cl(w.t/2,0,1),face:Math.PI};if(bad)actB('LEVEL OFF','Kyle is hanging on','bad');else actB('HOLD STEADY','He is climbing out','go');if(w.t>2){w.st=2;w.t=0;radio(draw1('ky_onwing',KY.onwing),'Kyle')}return}
 if(bad)actB('LEVEL OFF','Kyle is hanging on','bad');else actB('HOLD STEADY',Math.max(1,Math.ceil(6-w.t))+'','go');
 if(w.t>=6){wingEnd(w,1);wingShot(w);cash(750,'Wing shot');radio(draw1('ky_wingok',KY.wingok),'Kyle');wingView(w)}}
function wingGo(){const w=F.wg;tap();w.st=1;w.t=0;w.bad=0;if(view===2){w.view=2;view=0;cam=null}SAVE.wingN=(SAVE.wingN||0)+1;store();msg('HOLD IT STEADY','Kyle is climbing out on the wing')}
function wingEnd(w,keep){actB();w.btn=0;w.st=3;F.wk=null;if(!keep)wingView(w)}
function wingView(w){if(w.view){view=w.view;w.view=0;cam=null}}
function wingOff(){if(F.wg&&F.wg.st&&F.wg.st!==3)wingEnd(F.wg);F.wk=null}
function wingAt(k,side){const S=SPEC[F.p.id],x=side*S.s*.46*k;return[x,S.y+.10+.8*(1-k),S.le+S.ch*.42+(S.sw||0)*.46*k]}
function wingKyle(P){const g=F.wk;if(!g||!F.PM)return;const a=axes(g.face,0,Math.sin(F.t*4.3)*.09),o=wingAt(g.k,g.side),m=mul(F.PM,basis(a.r,a.u,a.f,o,1));if(F.job.jump){packMesh();put(P,meshes.jpack,m)}person(P,hostMesh('kyle_c'),0,0,0,0,{M:m,arm:1.55+Math.sin(F.t*7)*.08,el:.5,arm2:g.face?2.4+Math.sin(F.t*5)*.4:1.5,el2:g.face?.3:.6,out2:.4})}
function wingShot(w){planeM();const m=F.PM,at_=p=>[0,1,2].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]+m[12+i]),o=wingAt(1,w.side),ex=at_([w.side*(o[0]*w.side+4.5),o[1]+2.2,o[2]-9]),at=at_([o[0]*.55,o[1]+.4,o[2]]),cv=$('#cv'),asp=(cv.clientWidth||innerWidth)/(cv.clientHeight||innerHeight);
 F.wk={side:w.side,k:1,face:0};flash=0;PH={ex,at,fov:2*Math.atan(asp<1.333?.55/asp:.41)};draw(0);F.photo=grab(720,540);PH=null;F.wk=null;F.keep=1;F.capW='Kyle on the wing. Do not tell Mom.';flash=.9;burstN(.05,.35,3800,'highpass')}
