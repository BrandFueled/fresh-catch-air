/* ===== Donny. a small airfield in Clinton, NC: pine walls, a parking lot, and a man in a deer stand =====
   fly supplies up, land, taxi into the lot, walk to the woods, trade for venison, fly it out */
PL.ctz={n:'Clinton',s:'North Carolina',alt:0};APT.ctz={rw:'06'};
LEGS[16]={a:'ilm',b:'ctz',L:8800,fish:'mutton',pay:2600,seg:[[0,'coast'],[.14,'piney']],wind:[4,1],t0:1.25,t1:2,wx:'clear',brief:'Up into farm country, to see a man about a deer.'};
LEGS[17]={a:'ctz',b:'wb',L:9200,fish:'mutton',pay:2600,seg:[[0,'piney'],[.82,'coast']],wind:[5,-1],t0:2.6,t1:3.4,wx:'clear',brief:'Venison, coming through.'};
NOFLOAT.push(16,17);
LOOK.donny={shirt:[.37,.39,.23],pants:[.34,.35,.22],camo:[[.16,.22,.11],[.45,.33,.19],[.58,.56,.38]],cap:[1,.45,.04],skin:[.90,.62,.48],beard:[.44,.28,.15],grin:1,slacks:1,boot:[.30,.21,.12],belly:.17,wide:1.17,tall:1.04,shoe:[.30,.22,.13]};
/* what he is out of this week, in order */
const DNI=[
 {n:'two sacks of corn',s:'corn',m:'sack',go:'Hand over the corn',r:'Now THAT is premium corn. Look at it. That corn went to college.'},
 {n:'a jug of doe pee',s:'doe pee',m:'jug',go:'Hand over the jug',r:"The GOOD stuff. You flew that in the cabin with the windows shut? You're a American hero."},
 {n:'a new grunt call',s:'grunt call',m:'box',go:'Hand him the grunt call',r:"HUURRNNK. Hear that? That's a ten pointer in love. Or it's just me. Either way."},
 {n:'camo toilet paper',s:'toilet paper',m:'box',go:'Hand over the toilet paper',r:"Camo. Now they'll never see me comin'. Or goin'."},
 {n:'a case of Vienna sausages',s:'sausages',m:'box',go:'Hand over the sausages',r:"That's fine dining, is what that is. I'm gonna eat these with my pinky out."}];
const DNHI=["WELL LOOK WHAT FELL OUTTA THE SKY! I seen you come in. So did them trees. They was hopin'.",
 "Shhhh. I got a eight pointer out here named Gerald and he's real sensitive about airplanes.",
 "Been up in that stand since four this mornin'. So far I've seen one squirrel and a Walmart bag.",
 "You landed that thing HERE? On purpose? Brother, I parallel parked once and had to lay down.",
 "Keep your voice down. HOW YOU DOIN'! Sorry. I'm bad at it too."];
const DNTR=["Fair's fair. Here's your venison. Backstrap, sausage, and one I didn't label.",
 "Got you a whole cooler of deer meat. Gerald's cousin. We don't talk about it at Thanksgivin'.",
 "Here's the venison. I'd tote it to the plane for you, but my hand's busy."];
const DNGO=["Donny called. He's out of {n} and says it's a emergency. With Donny it's always a emergency.",
 "This goes to Donny up in Clinton. {N}. Don't open nothin', bud. I mean it.",
 "Donny's strip is skinnier than his excuses. Take him {n} and come in a hair high."];
const DNOK={mamag:["VENISON. Oh honey, that's chili for the whole street. Did you eat? You're eating.","Look at all that. Tell Donny he is a sweet boy and to shave."],
 jimdawg:["Well butter my biscuit, deer sausage. Donny keep the good part? He did. He always does.","Now that's a cooler. I'd trade you a boat for another one. I will trade you a boat."]};
const dnN=()=>SAVE.dnN||0,dnItem=()=>DNI[dnN()%DNI.length],dnWho=()=>dnN()%2?'jimdawg':'mamag';
/* once he has given you the venison it stays yours until it is delivered, even if you quit */
const dnJob=()=>{const base={fish:'mutton',lb:0,mod:'',seed:rnd(99),pay:2600,rev:0};
 if(!SAVE.dn)return{...base,leg:16,dir:1,dn:1,to:'jimdawg',wx:'clear',t0:1.25,t1:2};
 const who=dnWho();return{...base,leg:who==='mamag'?17:16,dir:who==='mamag'?1:-1,dn:2,to:who,wx:['clear','clear','squall'][dnN()%3],t0:2.6,t1:3.4}};
const dnText=j=>j.dn===1?`Take Donny ${dnItem().n}. He is up in Clinton`:`Get Donny's venison to ${PEOPLE[j.to].n}`;
const dnRow=()=>`<button class="row_ sm" data-dn="1"><i>🌽</i><span class="mid"><b>${SAVE.dn?"Donny's venison":"Donny's deer stand"}</b><small>${SAVE.dn?`Waiting in Clinton. Fly it to ${PEOPLE[dnWho()].n}`:'Fly supplies to Clinton and bring back venison'}</small></span><strong>${money(payOf(dnJob()))}</strong></button>`;
/* ----- the airfield. A.z is the near end, the lot and the woods are on your right ----- */
const DNW=13,DNL={x:47,z:-385};
function buildClinton(A){const M=MB(),z=A.z,y=RW.y,L=[],white=[.95,.95,.91],yel=[1,.80,.16],asph=[.24,.25,.27],grav=[.55,.50,.42];
 const flat=(X,Z,w,l,c,h=.09,m=0)=>M.box(X,y+h-.05,Z,w,.05,l,c,m);
 /* mowed strip, then a narrow old runway */
 M.box(0,y-1.06,z-RW.len/2,45,1.07,RW.len+70,[.45,.55,.25],4);M.box(0,y-1,z-RW.len/2,DNW*2,1.06,RW.len,asph,4);
 for(let k=0;k<30;k++){const Z=z-70-hs(k,4)*230;flat((hs(k,2)-.5)*9,Z,.45,10+hs(k,8)*24,sh(asph,.55+hs(k,3)*.2),.075+k*.0002)}
 for(let k=0;k<18;k++)flat((hs(k,7)-.5)*22,z-hs(k,9)*RW.len,.18,5+hs(k,1)*12,sh(asph,.7),.07);
 for(let k=0;k<13;k++)flat(0,z-66-k*40,.7,18,white);
 for(const s of[-1,1]){flat(s*(DNW-.8),z-RW.len/2,.5,RW.len,white);for(let k=0;k<4;k++)for(const e of[13,RW.len-13])flat(s*(2.2+k*2.5),z-e,1.3,16,white);flat(s*5,z-124,3.4,24,white);
  for(let k=0;k<=16;k++)M.box(s*(DNW+1.6),y,z-k*40,.5,.7,.5,k===0?[.2,1,.45]:k===16?[1,.2,.15]:[1,.92,.7],12)}
 txt(M,'06',[0,y+.1,z-34],[1,0,0],[0,0,-1],10,white,0,1.2);txt(M,'24',[0,y+.1,z-RW.len+34],[-1,0,0],[0,0,1],10,white,0,1.2);
 /* windsock pole and the four little glide lights */
 M.cone(17,y,z-70,.18,.14,9,6,white);for(let k=0;k<4;k++)M.box(-16-k*1.7,y,z-120,1.1,.7,.8,[.92,.92,.9]);
 /* over to the parking lot */
 M.box(21,y-1,z+DNL.z+4,17,1.04,70,[.34,.35,.37],4);M.box(49,y-1,z-385,42,1.03,170,grav,4);flat(21,z+DNL.z+4,16,.4,yel);
 for(let k=0;k<8;k++){flat(64,z-312-k*21,.3,.3,white);flat(65,z-312-k*21,9,.3,white)}
 /* the whole office */
 house(M,59,y,z-292,15,9,4.6,[.86,.84,.78],[.52,.20,.16],0);txt(M,'CLINTON NC',[59,y+3.7,z-292+4.7],[1,0,0],[0,1,0],1.2,[.10,.14,.2]);txt(M,'CLINTON NC',[59,y+3.7,z-292-4.7],[-1,0,0],[0,1,0],1.2,[.10,.14,.2]);
 M.cone(44,y,z-294,1.5,1.5,2.4,10,[.9,.9,.88]);M.box(44,y+2.4,z-294,1,.3,1,[.8,.15,.1]);
 lotCar(M,66,y,z-326,[.72,.12,.10],0,1.571);lotCar(M,66,y,z-347,[.93,.93,.9],0,1.571);
 /* Donny's end: a ladder stand, a corn feeder, the camo truck and a sign */
 const c1=[.30,.34,.20],c2=[.45,.34,.20],c3=[.20,.26,.14],wood_=[.46,.33,.20],X=89,Z=z-405;
 for(const a of[-1,1])for(const b of[-1,1])M.bar([X+a*1.9,y,Z+b*1.9],[X+a*1.15,y+4.4,Z+b*1.15],.11,wood_);
 for(const b of[-1,1])M.bar([X-1.75,y+.8,Z+b*1.75],[X+1.3,y+3.6,Z+b*1.3],.06,wood_);
 M.box(X,y+4.3,Z,2.8,.18,2.8,wood_);for(let k=0;k<4;k++){const q=-1.04+k*.7,c=[c1,c2,c3,c1][k];M.box(X+1.3,y+4.48,Z+q,.1,1.1,.68,c);M.box(X+q,y+4.48,Z-1.3,.68,1.1,.1,[c3,c1,c2,c3][k]);M.box(X+q,y+4.48,Z+1.3,.68,1.1,.1,c)}
 for(const a of[-1,1])for(const b of[-1,1])M.bar([X+a*1.3,y+4.4,Z+b*1.3],[X+a*1.3,y+6.5,Z+b*1.3],.07,wood_);M.box(X,y+6.5,Z,3.3,.2,3.3,c3);
 for(const b of[-.45,.45])M.bar([X-2.9,y,Z+b],[X-1.35,y+4.4,Z+b],.07,wood_);for(let k=1;k<10;k++){const u=k/10;M.bar([X-2.9+1.55*u,y+4.4*u,Z-.45],[X-2.9+1.55*u,y+4.4*u,Z+.45],.05,wood_)}
 hit(X,Z,2.2,2.2,y+6.6);
 for(const a of[0,2.09,4.19])M.bar([85+Math.cos(a)*1.1,y,z-421+Math.sin(a)*1.1],[85,y+2.2,z-421],.07,[.3,.3,.32]);M.cone(85,y+1.8,z-421,.7,.7,1.2,10,[.25,.36,.22]);M.cone(85,y+3,z-421,.75,.1,.4,10,[.2,.2,.22]);
 for(let k=0;k<60;k++){const a=k*2.4,q=Math.sqrt(k/60)*2.6;M.box(85+Math.cos(a)*q,y,z-421+Math.sin(a)*q,.14,.07,.2,[1,.78,.20],0,a)}hit(85,z-421,1,1,y+3.4);
 lotCar(M,74,y,z-447,[.32,.36,.22],0,-.5);hit(74,z-447,2.6,3.6,y+3.4);
 {const sx=72,sz=z-374;M.bar([sx,y,sz-1.6],[sx,y+2.6,sz-1.6],.09,wood_);M.bar([sx,y,sz+1.6],[sx,y+2.6,sz+1.6],.09,wood_);M.box(sx+.06,y+1.3,sz,.1,1.4,3.8,[.92,.86,.68]);txt(M,"DONNY'S",[sx-.02,y+2.3,sz],[0,0,1],[0,1,0],.55,[.18,.10,.05]);txt(M,'NO TRESPASSIN',[sx-.02,y+1.75,sz],[0,0,1],[0,1,0],.34,[.55,.10,.06]);hit(sx,sz,.2,1.8,y+2.7)}
 /* Gerald. he has been here the whole time */
 {const gx=101,gz=z-393,t=[.62,.44,.26],d=[.40,.27,.16],gy=y;for(const a of[-.55,.55])for(const b of[-.22,.22])M.bar([gx+b,gy,gz+a],[gx+b,gy+1.05,gz+a*.9],.07,d);M.blob(gx,gy+1.35,gz,.42,.45,.95,t,8,5,0,.1);M.bar([gx,gy+1.45,gz-.7],[gx-.2,gy+2.15,gz-1.05],.17,t);M.blob(gx-.3,gy+2.25,gz-1.12,.34,.2,.22,t,7,4,0,.1);M.blob(gx-.62,gy+2.2,gz-1.12,.08,.08,.09,[.1,.07,.05],5,3);for(const s of[-1,1]){M.blob(gx-.2,gy+2.45,gz-1.12+s*.22,.05,.14,.08,d,5,3);M.bar([gx-.22,gy+2.42,gz-1.12+s*.1],[gx-.18,gy+2.95,gz-1.12+s*.5],.028,[.88,.82,.66]);for(const u of[.4,.75])M.bar([gx-.21,gy+2.42+.53*u,gz-1.12+s*(.1+.4*u)],[gx-.3,gy+2.75+.53*u,gz-1.12+s*(.1+.4*u)],.02,[.88,.82,.66])}M.blob(gx,gy+1.45,gz+.95,.12,.16,.1,[.97,.95,.9],5,3)}
 /* pines: two walls, a row at each end, and woods behind the stand */
 const GR=[[.13,.28,.16],[.17,.33,.17],[.21,.35,.15]];
 const P=(X,Z,k,q)=>pine(M,X+(hs(q,3)-.5)*3,y-.3,Z+(hs(q,7)-.5)*4,k*(.88+hs(q,11)*.3),GR[Math.floor(hs(q,13)*3)]);
 let q=0;const open=(s,d)=>s>0&&d<-272&&d>-498;
 for(const s of[-1,1])for(let d=96;d>-700;d-=8.5)for(const[off,k]of[[27,1.35],[36,1.6],[47,1.75]]){q++;if(!open(s,d))P(s*off,z+d,k,q)}
 for(const d of[100,112,124])for(let X=-24;X<=24;X+=7){q++;P(X+(d%8),z+d,1.05,q)}
 for(const d of[-742,-754,-766])for(let X=-24;X<=24;X+=7){q++;P(X+(d%8),z+d,1.05,q)}
 for(let X=58;X<=92;X+=8)for(const d of[-264,-274,-496,-508]){q++;if(!(d>-280&&X<70))P(X,z+d,1.4,q)}
 for(let X=96;X<=150;X+=8.5)for(let d=-262;d>-510;d-=8.5){q++;if(Math.abs(d+393)<8&&X<112)continue;P(X,z+d,1.55,q)}
 for(let k=0;k<520;k++){const s=k%2?1:-1,X=s*(56+hs(k,21)*180),d=170-hs(k,23)*930;if(s>0&&X<152&&d<-255&&d>-515)continue;q++;P(X,z+d,1.3+hs(k,25)*.6,q)}
 const top=y+13;hit(-40,z-302,18,398,top,0,'tree');hit(40,z-90,18,186,top,0,'tree');hit(40,z-599,18,101,top,0,'tree');hit(77,z-269,19,7,top,0,'tree');hit(77,z-502,19,7,top,0,'tree');hit(124,z-386,28,124,top,0,'tree');hit(0,z+112,30,15,y+11,0,'tree');hit(0,z-754,30,15,y+11,0,'tree');
 L.push({x:0,y:30,z,t:'Clinton',ap:1});return{m:M.o,labels:L}}
ATC.approach.wb=ATC.approach.wb||['Wrightsville ahead. Smell that? Salt, and somebody waiting on venison.'];
ATC.approach.ctz=['Nobody in the tower, because there is no tower. Watch them pines.','Unicom here. By unicom I mean a lawn chair. Runway is all yours.'];
HITS.tree=['That was a pine tree.','The pines of Sampson County won that one.','Donny saw that. He is never going to let it go.'];
/* ----- getting out ----- */
const dnLot=()=>{const d=F.z-W.ap[1].z;return F.x>20&&F.x<74&&d<-298&&d>-475};
const dnOn=()=>F&&F.job.dn===1;
function dnTick(dt){if(!dnOn()||F.done)return;
 if(F.phase==='approach'&&F.air&&!F.dnSaid&&F.z-W.ap[1].z<1500){F.dnSaid=1;radio('I hear you! Come in a hair high, them pines is hungry.','Donny')}
 if(F.phase==='approach'&&!F.air&&F.grade&&F.V<16)F.phase='park';
 if(F.phase!=='park')return;if(F.air){if(F.y-RW.y>15)F.phase='approach';return}
 F.dnT=F.V<2.2?(F.dnT||0)+dt:0;
 /* in the lot, or stuck for good: hop out */
 if(F.V<2.2&&(dnLot()||F.belly||F.eng==='dead'||F.dnT>18))dnOut()}
const dnTip=()=>{const d=F.z-W.ap[1].z;return F.V>9?'Hold BRAKE':d<-475?'Turn around. The parking lot is behind you':F.V<1.5?'A little power. Taxi into the parking lot':d>-292?'Roll down to the parking lot, then turn right':'Taxi into the parking lot on the right'};
/* the arrow goes down the runway first, so it never points you through the pines */
const dnAim=()=>{const z=W.ap[1].z,d=F.z-z,way=F.x<18&&d>-292?[0,-335]:F.x<18&&d<-480?[0,-440]:[DNL.x,DNL.z];return{k:'x',x:way[0],z:z+way[1],y:RW.y,st:{go:'Parking'}}};
function dnOut(){const z=W.ap[1].z,bob=[82,z-398],dx=bob[0]-F.x,dz=bob[1]-F.z,l=Math.hypot(dx,dz)||1,yaw=Math.atan2(dx,-dz);
 F.V=0;F.rpm=0;radioT=0;$('#radio').classList.remove('on');mode='walk';stick=null;look=null;In.x=In.y=0;In.thr=0;$('#stick').style.display='none';$('#cue').style.display='none';cam=null;document.body.className='walking';$('#ui').hidden=false;
 B={H:{n:'Donny',sub:'Deer hunter. Professional, he says'},who:hostMesh('donny'),x:F.x+dx/l*Math.min(13,l-4),z:F.z+dz/l*Math.min(13,l-4),y:RW.y,yaw,cam:yaw,ph:0,v:0,stage:0,bob,bobYaw:-1.5708,dn:1};
 put_('#barname',"Donny's stand, Clinton");hint('Find Donny. He is at the edge of the woods')}
function dnTalk(n){const I=dnItem();if(!n){B.dnHi=draw1('dnhi',DNHI);blip(B.dnHi);sheetTalk(`<div class="who">Donny <small>${B.H.sub}</small></div><p class="say">${B.dnHi}</p><button class="go" data-dns="1">${I.go}</button>`)}
 else{const t=draw1('dntr',DNTR);chime();blip(t);sheetTalk(`<div class="who">Donny <small>${B.H.sub}</small></div><p class="say">${I.r}</p><p class="say"><b>${t}</b></p><button class="go" data-dns="2">Take the venison</button>`)}}
function dnStep(n){if(!B||!B.dn)return;if(n===1){B.gave=1;return dnTalk(1)}
 SAVE.dn=1;store();B.gave=1;B.stage=2;mode='walk';document.body.classList.remove('talking');$('#talk').hidden=true;B.cam=Math.atan2(F.x-B.x,-(F.z-B.z));B.bobYaw=Math.atan2(B.x-B.bob[0],-(B.z-B.bob[1]));hint('Carry the venison to your plane');chime()}
/* back aboard: the venison flight starts from the end of the same runway */
function dnLeave(){B=null;document.body.className='';$('#talk').hidden=true;stick=null;begin(dnJob(),false);radio('Go on, full power! Don\'t look at the trees, they like the attention.','Donny')}
/* ----- what you carry, and what he holds ----- */
function dnMeshes(){if(meshes.beer)return;let M=MB();M.cone(0,0,0,.05,.05,.14,10,[.86,.87,.9]);M.cone(0,.035,0,.053,.053,.065,10,[.10,.28,.62]);M.cone(0,.14,0,.046,.04,.012,10,[.7,.72,.76]);meshes.beer=mesh(M.o);
 M=MB();M.blob(0,.2,0,.34,.25,.21,[.74,.60,.36],9,6,0,.15);M.box(0,.4,0,.3,.07,.12,[.66,.52,.30]);M.box(0,.12,-.215,.4,.17,.02,[.95,.90,.74]);txt(M,'CORN',[0,.21,-.232],[-1,0,0],[0,1,0],.1,[.35,.22,.06]);meshes.sack=mesh(M.o);
 M=MB();M.box(0,0,0,.34,.38,.24,[1,.48,.06]);M.cone(.08,.38,0,.05,.05,.07,8,[.12,.12,.14]);M.bar([-.13,.38,0],[-.02,.46,0],.022,[1,.48,.06]);M.box(0,.09,-.125,.24,.17,.01,[.96,.95,.9]);meshes.jug=mesh(M.o);
 M=MB();M.box(0,0,0,.5,.32,.34,[.70,.54,.32]);M.box(0,.32,0,.1,.012,.35,[.82,.72,.5]);M.box(0,.09,-.175,.3,.13,.01,[.30,.34,.2]);meshes.box=mesh(M.o)}
/* the thing in your arms: supplies going up, the cooler otherwise */
const dnCarry=()=>{if(!F.job.dn)return null;dnMeshes();return F.job.dn===1&&!(B&&B.gave)?dnItem().m:null};
function dnPeople(P){dnMeshes();const t=performance.now()/1000,y=RW.y,tk=mode==='talk',[x,z]=B.bob,A=axes(B.bobYaw,0,0),m=basis(A.r,A.u,A.f,[x,y,z],B.who.tall||1);
 /* a big belly laugh every few seconds, and a swig now and then */const sip=!tk&&t%7>5.4,la=Math.max(0,Math.sin(t*9))*(t%4<1?.05:0);
 person(P,B.who,x,y+la,z,B.bobYaw,{sway:Math.sin(t*1.1)*.05,lean:Math.sin(t*.8)*.02,arm:tk?.7+Math.sin(t*3.3)*.5:.2,el:tk?1.2+Math.sin(t*4.6)*.45:.4,out:tk?.3:.1,arm2:sip?1.15:.55+Math.sin(t*.6)*.05,el2:sip?2.0:1.55,out2:.10});
 put(P,meshes.beer,mul(m,sip?rotX(.9,.30,1.55,-.33):rotX(0,.34,1.30,-.41)));
 if(B.gave){put(P,meshes[dnItem().m],basis([1,0,0],[0,1,0],[0,0,1],[x+1.1,y,z+1.2],1.4))}
 else put(P,meshes.cooler,basis([0,0,1],[0,1,0],[-1,0,0],[x+1.1,y,z-1.3],1.5));
 person(P,meshes.me,B.x,B.y,B.z,B.yaw,{ph:B.ph,amp:B.v,carry:!tk,item:B.stage>=2?null:dnItem().m})}
