/* ===== the basket. you take the helicopter and run the hoist in a bad sea: drag to fly, hold to lower, let go to bring it up.
   in a Coast Guard rescue you are offered it when the helicopter shows up. there is also a practice run only one account sees ===== */
const HT_USER='kginth',htMine=()=>!!(Cloud.in_&&String(Cloud.s.name||'').toLowerCase()===HT_USER);
const htRow=()=>`<button class="row_ sm" data-ht="1"><i>🚁</i><span class="mid"><b>Basket crew (practice)</b><small>Only you can see this one</small></span><strong>›</strong></button>`;
const HT_UP=22,HT_POS=[[-7,-5],[30,-32],[-16,-60]],HT_KIND={
 man:{who:'reg1',cold:45,gust:1,title:'Man in the water',vo:'041'},
 raft:{who:'htgal',cold:46,gust:1.5,shark:1,raft:1,her:1,title:'Next: the raft',vo:''},
 last:{who:'keep',cold:50,gust:1.9,rogue:1,title:'Last one',vo:''}};
/* who goes where. the first is right under you, the rest are a few seconds' flying apart */
const htList=(kinds,over)=>kinds.map((k,i)=>({...HT_KIND[k],at:HT_POS[i],sub:i?'Drag toward the arrow and hold to fly':'Drag to steer. Hold to go down, let go to come up',...(i||k!=='raft'?{}:{title:'SHARK',sub:'Your swimmer is going in. Get her out of there'}),...(i?{}:over)}));
let HT=null;
/* the second one has a raft, a shark, and your own rescue swimmer going out the door after her */
LOOK.htgal={...LOOK.gal,shades:0,long:1};
LOOK.rsw={shirt:[1,.42,.03],pants:[1,.42,.03],suit:1,slacks:1,snorkel:[1,.92,.1],hair:[.20,.13,.08],skin:[.80,.56,.42],boot:[.08,.09,.11],shoe:[.08,.09,.11]};
/* everybody is built to one scale, in the water or in the basket */
const HT_TALL=1.9;
const htSay=id=>{const c=VC[id];if(!c)return;const k=vName(id);if(voice&&AB[k])once_(k,1);else if(voice)auLoad(k);const e=$('#htR');if(e){e.innerHTML=`<b>${c[0]}</b>${c[1]}`;e.className='on';HT.rT=c[2]+1.6}};
const htMsg=(t,s,sec=2.4,bad=0)=>{const e=$('#htM');if(!e)return;e.innerHTML=t+(s?`<small>${s}</small>`:'');e.className='on'+(bad?' bad':'');HT.mT=sec};
const htBeeps=()=>[0,.22,.44,.66].forEach(a=>beep(880,.12,.08,'square',a));
function htStart(){const s=SAVE.sel;SAVE.sel=CGI;const j=rescueJob('drift');j.t0=2.7;j.t1=2.7;loadWorld(j);SAVE.sel=s;loaded='hoist';F.duty.menu=1;const q=F.duty.q[0];
 Object.assign(F,{air:true,phase:'cruise',V:0,rpm:0,gr:0,gd:0,t:60,la:5},axes(0,0,0));F.d=F.f.slice();sndStart();htBegin({list:htList(['man','raft','last']),x0:q.x+650,z0:q.z+200})}
/* from the plane: remember exactly where everything was, so you can drop straight back into your seat */
function htTake(q){const D=F.duty,n=Math.min(3,q.n),me=q.h==='me';htAskOff();q.ho=2;if(vBusy())hush(VQ.cur.o,.05);
 const snap={F:{...F},k:SEA.k,sea:D.sea,band:D.band,X:W.X,loaded,cls:document.body.className,ui:$('#ui').hidden};
 const kinds=n>=3?['man','raft','last']:n===2?(q.h==='swim'?['man','last']:['raft','last']):['man'];
 htBegin({list:htList(kinds,me?{who:'me',title:'There is the captain'}:{}),x0:q.x+7,z0:q.z+5,mission:{q,snap},boat:q.h==='skiff'?'lb1':q.h==='sail'?'wreck':''})}
function htBegin(cfg){const{x0,z0}=cfg;W.X={...W.X,gray:(cfg.mission?cfg.mission.snap.X:W.X).gray*.4};Object.assign(F,{x:x0,z:z0,y:30});SEA.rg=null;SEA.k=F.duty.sea=.82;F.duty.band=.6;stream(x0,z0,80);
 mode='hoist';$('#panel').hidden=true;$('#ui').hidden=true;$('#toasts').replaceChildren();$('#radio').classList.remove('on');document.body.className='hoisting';htMeshes();
 HT={cfg,list:cfg.list,mission:cfg.mission,x0,z0,hx:x0,hz:z0,vx:0,vz:0,tx:x0,tz:z0,bx:x0,bz:z0,bvx:0,bvz:0,len:4,by:HT_UP-5,hold:0,n:0,saved:0,dunks:0,t:0,cx:x0,cz:z0,flashT:6};htUI();
 for(const id of['041','042','043','044','045','046','047','048','049','050'])auLoad(vName(id));auLoad('cg-thunder');htStage(0)}
/* back in the plane. if you got them all it counts, if not the crew finishes the job */
function htBack(){const H=HT,m=H.mission,o=m.snap,win=H.won;htRemove();HT=null;PH=null;flash=0;Object.assign(F,o.F);SEA.rg=null;SEA.k=o.k;F.duty.sea=o.sea;F.duty.band=o.band;W.X=o.X;loaded=o.loaded;document.body.className=o.cls;$('#ui').hidden=o.ui;mode='fly';cam=null;parts=[];if(F.duty.lock)F.duty.lock.rt=-6;
 if(win){const q=m.q,r=q.r;if(r){Object.assign(r,{at:1,x:q.x,z:q.z,y:q.y+34,up:1,v:0})}dutyDone(q,1)}
 else if(H.saved&&m.q.r){const q=m.q;q.got=H.saved;q.r.up=Math.max(q.r.up,H.saved/q.n);q.r.one=1}}
/* the offer, when the helicopter comes into view. ignore it and you stay where you are */
let HTA=null;
function htAskOff(){if(HTA){HTA.el.remove();HTA=null}}
function htStay(){const q=HTA.q;htAskOff();q.ho=2;if(F.duty&&F.duty.lock)F.duty.lock.rt=0}
function htAskOn(q){q.ho=1;const el=document.createElement('div');el.id='htAsk';el.innerHTML=`<b>Helicopter is on scene</b><div><button data-a="stay">Stay in the plane</button><button class="go" data-a="fly">Fly the helicopter</button></div><span><i></i></span>`;
 for(const k of['pointerdown','touchstart','mousedown'])el.addEventListener(k,e=>e.stopPropagation(),{passive:true});
 el.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b||!HTA||mode!=='fly')return;tap();b.dataset.a==='fly'?htTake(HTA.q):htStay()});
 document.body.appendChild(el);HTA={q,el,t:0};beep(660,.12,.05,'triangle');beep(990,.12,.05,'triangle',.12)}
function htAskTick(dt){const D=F&&F.duty,L=D&&D.lock;
 if(HTA){const q=HTA.q;if(!D||!D.q.includes(q)||q.done||F.down||F.done||mode!=='fly'){htAskOff();q.ho=0;return}if(!L||L.q!==q){htAskOff();q.ho=2;return}HTA.t+=dt;HTA.el.querySelector('i').style.width=cl(1-HTA.t/10,0,1)*100+'%';if(HTA.t>=10)htStay();return}
 if(mode!=='fly'||!L||L.out||L.ev||ASK||F.down||F.done||D.lk<.6)return;const q=L.q,r=q.r;if(q.by!=='helo'||q.ho||q.done||q.stay||!q.n||!r||r.k!=='helo'||r.up>=.6||Math.hypot(r.x-q.x,r.z-q.z)>150)return;htAskOn(q)}
function htStage(n){const H=HT,S=H.list[n];Object.assign(H,{n,sx:H.x0+S.at[0],sz:H.z0+S.at[1],cold:S.cold,grab:0,on:0,clear:0,strain:0,over:0,next:0,st:0,shR:14,bit:0,rg:S.rogue?2.5:1e9,tried:0,far:n>0?1:0});
 const k=S.who;H.sm={...hostMesh(k),tall:HT_TALL};H.bm=H.sm;H.rs=S.raft?{s:0,t:0,x:0,y:HT_UP,z:0,man:{...hostMesh('rsw'),tall:HT_TALL}}:null;H.told=0;htMsg(S.title,S.sub,3.2);htSay(S.vo);if(S.raft)H.raftAt={x:H.sx,z:H.sz}}
/* you made it over to them: now the shark, the swimmer and the waves get going */
function htThere(){const H=HT,S=H.list[H.n];H.far=0;if(S.shark)htMsg('SHARK','Your swimmer is going in. Get her out of there',2.4,1);else if(S.rogue)H.rg=5,htMsg('THERE HE IS','Big waves. Get the basket up when you hear it',2.4)}
/* someone still out there, waiting their turn */
function htWaiting(P,sd,S,x,z,t){const y=swell(x,z),m={...hostMesh(S.who),tall:HT_TALL};
 if(S.raft){put(P,meshes.raft,IA(x,y-.15,z,t*.15,Math.sin(t*1.3)*.08,Math.sin(t*1.8)*.1,.85));person(P,m,x,y-.9,z,Math.PI,{sit:1,arm:2.6+Math.sin(t*5)*.5,el:.3,arm2:.7,out:.6})}
 else{const by_=y-2.5;put(P,meshes.htvest,IA(x,by_,z,0,0,0,HT_TALL));person(P,m,x,by_,z,Math.PI,{arm:2.7+Math.sin(t*6)*.35,el:.3,arm2:2.3,el2:.5,out:.5,out2:.4})}
 if(!sd&&t%.9<.14)put(P,meshes.mark,IA(x,y+2.9,z,0,0,0,.4))}
function htMeshes(){if(meshes.htfin)return;const M=MB(),g=[.20,.24,.28];for(const s of[1,-1]){const a=[0,0,-.8],b=[0,0,.9],c=[0,1.7,.45];s>0?M.tri(a,b,c,g):M.tri(a,c,b,g)}M.blob(0,-.55,.1,.55,.42,2.4,[.12,.16,.20],10,6,0,0);meshes.htfin=mesh(M.o);const V=MB(),o=[1,.46,.04];V.blob(0,1.22,-.14,.30,.34,.16,o,8,6,12,0);V.blob(0,1.22,.14,.30,.34,.16,o,8,6,12,0);for(const s of[-1,1])V.blob(s*.2,1.52,0,.11,.09,.2,o,6,4,12,0);meshes.htvest=mesh(V.o);const G=MB();G.cone(0,-.4,0,.62,.55,.25,12,[.02,.14,.06]);G.blob(0,0,0,.46,.4,.46,[.12,1,.28],10,6,12,0);meshes.htdot=mesh(G.o)}
function htUI(){htRemove();const d=document.createElement('div');d.id='hoist';d.innerHTML=`<div class="hth"><button id="htX" aria-label="Leave">✕</button><div><b id="htT"></b><div class="htbar"><i id="htC"></i></div><small>Time before the cold gets them</small></div></div><div id="htR"></div><div id="htM"></div><div id="htA"></div><div class="htm" id="htG"><span>Grabbing</span><div class="htbar"><i></i></div></div><div class="htm" id="htS"><span>Hold steady</span><div class="htbar"><i></i></div></div><button id="htW">HOLD<small>to lower</small></button><div id="htE" hidden></div>`;document.body.appendChild(d);
 let pid=null,px=0,py=0;const stop=e=>e.stopPropagation();for(const k of['touchstart','touchmove','touchend','mousedown','click'])d.addEventListener(k,stop,{passive:true});
 d.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target.closest('button,#htE'))return;pid=e.pointerId;px=e.clientX;py=e.clientY;HT.ox=px;HT.oy=py;HT.stick=null;try{d.setPointerCapture(pid)}catch(_){}});
 d.addEventListener('pointermove',e=>{e.stopPropagation();if(e.pointerId!==pid||!HT)return;const k=34/Math.max(320,Math.min(innerWidth,innerHeight));HT.tx+=(e.clientX-px)*k*1.1;HT.tz+=(e.clientY-py)*k*1.4;px=e.clientX;py=e.clientY;HT.stick={x:px-HT.ox,y:py-HT.oy}});
 const up=e=>{if(e.pointerId===pid){pid=null;if(HT)HT.stick=null}};d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);
 const w=d.querySelector('#htW'),hold=v=>e=>{e.preventDefault();e.stopPropagation();if(!HT)return;HT.hold=v;w.classList.toggle('down',!!v);if(v)try{w.setPointerCapture(e.pointerId)}catch(_){}};
 w.addEventListener('pointerdown',hold(1));for(const k of['pointerup','pointercancel','lostpointercapture'])w.addEventListener(k,hold(0));d.addEventListener('contextmenu',e=>e.preventDefault());
 d.querySelector('#htX').onclick=()=>HT.mission?htBack():htExit();d.querySelector('#htE').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a==='again'){if(HT.mission)htBegin(HT.cfg);else{htExit(1);htStart()}}else HT.mission?htBack():htExit()})}
function htRemove(){const e=$('#hoist');if(e)e.remove()}
function htExit(again){htRemove();HT=null;PH=null;SEA.rg=null;flash=0;loaded='';document.body.className='';if(again!==1){tab='fly';fv='home';menu()}else mode='menu'}
function htEnd(win){const H=HT,n=H.list.length,m=H.mission;H.over=1;H.won=win;H.hold=0;const t=Math.round(H.t),e=$('#htE'),who=H.list[H.n].her?'her':'him';e.hidden=false;if(win){chime();htSay('050')}else beep(110,.9,.2,'sawtooth',0,60);
 e.innerHTML=`<div><h2>${win?n===3?'All three aboard':n===2?'Both aboard':'Got him':`Lost ${who} in the swell`}</h2><p>${win?`${t} seconds. ${H.dunks?`Dumped somebody ${H.dunks} ${H.dunks===1?'time':'times'}.`:'Nobody went back in the water.'}`:`You got ${H.saved} of ${n}.${m?' The crew can finish it from here.':''}`}</p>${m?win?'<button class="go" data-a="out">Back to your plane</button>':'<button class="go" data-a="again">Try again</button><button data-a="out">Back to your plane</button>':'<button class="go" data-a="again">Go again</button><button data-a="out">Done</button>'}</div>`}
/* ----- the hoist itself ----- */
function htStep(dt){const H=HT,S=H.list[H.n],D=F.duty;H.t+=dt;H.st+=dt;const T=H.t;
 if(H.far&&H.stick){const m=Math.hypot(H.stick.x,H.stick.y);if(m>30){H.tx+=H.stick.x/m*18*dt;H.tz+=H.stick.y/m*18*dt}}
 const lead=H.far?24:40;H.tx=cl(cl(H.tx,H.hx-lead,H.hx+lead),H.x0-32,H.x0+46);H.tz=cl(cl(H.tz,H.hz-lead,H.hz+lead),H.z0-76,H.z0+18);
 /* the pilot follows your calls, late and heavy, and the wind has its own ideas */
 const g=S.gust,puff=Math.max(0,Math.sin(T*.55+H.n*2)-.55)*2.2,wx=(Math.sin(T*1.3)*.7+Math.sin(T*2.9+1)*.4+puff*SD[0]*2.2)*g,wz=(Math.sin(T*1.7+2)*.6+Math.sin(T*3.3)*.35+puff*SD[1]*2.2)*g;H.puff=puff*g;
 H.vx+=((H.tx-H.hx)*4-H.vx*3.6+wx*.7)*dt;H.vz+=((H.tz-H.hz)*4-H.vz*3.6+wz*.7)*dt;if(H.far){const sp=Math.hypot(H.vx,H.vz);if(sp>12.5){H.vx*=12.5/sp;H.vz*=12.5/sp}if(Math.hypot(H.hx-H.sx,H.hz-H.sz)<11)htThere()}H.hx+=H.vx*dt;H.hz+=H.vz*dt;
 const was=H.len;H.len=cl(H.len+(H.hold?8.5:-(H.on?5:8))*dt,3,HT_UP+11);H.winch=Math.abs(H.len-was)>.001?1:0;
 /* a basket on a wire is a pendulum: long wire, slow wide swings */
 const k=14/Math.max(5,H.len),c=.75+(1-cl(H.len/20,0,1))*2,push=cl(H.len/14,.1,1)*1.5;H.bvx+=((H.hx-H.bx)*k-(H.bvx-H.vx)*c+wx*push)*dt;H.bvz+=((H.hz-H.bz)*k-(H.bvz-H.vz)*c+wz*push)*dt;H.bx+=H.bvx*dt;H.bz+=H.bvz*dt;
 let ox=H.bx-H.hx,oz=H.bz-H.hz,o=Math.hypot(ox,oz),mx=H.len*.82;if(o>mx){ox*=mx/o;oz*=mx/o;o=mx;H.bx=H.hx+ox;H.bz=H.hz+oz}
 H.by=HT_UP-1-Math.sqrt(Math.max(1,H.len*H.len-o*o));
 const wy=swell(H.bx,H.bz),wet=H.by<wy-.3;if(wet){H.by=Math.max(H.by,wy-2.2);const f=Math.min(1,dt*2.2);H.bvx+=(SD[0]*3.2-H.bvx)*f;H.bvz+=(SD[1]*3.2-H.bvz)*f;if(!H.wasWet){burstN(.5,.45,900);H.splash=1}}H.wasWet=wet;
 /* the swimmer drifts off downwind */
 if(!H.on&&!H.next){if(!H.far){H.sx+=SD[0]*.35*dt;H.sz+=SD[1]*.35*dt;const ax_=H.x0+S.at[0],az_=H.z0+S.at[1];H.sx=cl(H.sx,ax_-9,ax_+9);H.sz=cl(H.sz,az_-9,az_+9)}H.cold-=dt*(S.shark&&H.shR<6?1.5:1)}
 const sy=swell(H.sx,H.sz),near=Math.hypot(H.bx-H.sx,H.bz-H.sz),r=H.rs,ready=!r||r.s>=3,him=S.her?'her':'him';H.sy=sy;if(r)htSwimmer(dt);
 if(!H.on&&!H.next){const reach=r?4.4:3.1,low=H.by<sy+(r?2.6:1.7);
  /* with your swimmer in the water he catches the basket and hauls it in */
  if(r&&r.s===3&&near<5.8&&low){H.bvx+=((H.sx-H.bx)*3-H.bvx*3)*dt;H.bvz+=((H.sz-H.bz)*3-H.bvz*3)*dt}
  if(!ready&&near<4.4&&low&&!H.told&&r.s>0){H.told=1;htMsg('HOLD ON','Let your swimmer get to her',1.6)}
  if(ready&&near<reach&&low)H.grab+=dt/.75;else H.grab=Math.max(0,H.grab-dt*1.4);
  if(H.grab>=1){H.on=1;H.clear=0;H.strain=0;if(r)r.s=4;tap();chime();htMsg('GOT '+him.toUpperCase(),'Let go to bring '+him+' up',2);if(r)htSay('045')}}
 else if(H.on){if(H.by>sy+2.2&&!H.clear){H.clear=1;htSay('046')}
  const swing=Math.hypot(H.bvx-H.vx,H.bvz-H.vz);let s=-.35;if(swing>6.5)s=(swing-6.5)*.22;if(wet&&H.clear)s=1.3;H.strain=cl(H.strain+s*dt,0,1);
  if(H.strain>=1)htDump(S.her?'SHE SLIPPED OUT':'HE IS OUT','Back in after '+him);
  else if(H.len<=3.05){H.saved++;H.on=0;H.next=1.8;H.grab=0;chime();tap();htSay(['047','048','049'][H.saved-1]);htMsg(H.saved<H.list.length?'ABOARD':'THAT IS EVERYBODY',H.saved<H.list.length?`${H.list.length-H.saved} to go`:'',1.8)}}
 /* the shark closes in */
 if(S.shark&&!H.on&&!H.next&&!H.far){H.shR=Math.max(2.4,H.shR-dt*.75);if(H.shR<=2.5&&!H.bit){H.bit=1;H.cold-=11;H.shR=13;H.bit=0;F.shk=1;burstN(.9,.55,500);htMsg(S.raft?'IT HIT THE RAFT':'IT HIT HIM','Get '+him+' out of there',2,1);beep(130,.5,.2,'sawtooth',0,70)}}
 /* the walls of water */
 if(S.rogue){rogueTick(dt);if(!H.far)H.rg-=dt;if(H.rg<=0){H.rg=14;rogue(H.bx,H.bz,6.5,11);H.warn=6.5;htBeeps();htMsg('ROGUE WAVE','Basket up, now',3,1);htSay('044')}
  if(H.warn>0){H.warn-=dt;const h=rogueH(H.bx,H.bz);if(h>3&&H.by<swell(H.bx,H.bz)+.6&&!H.hitW){H.hitW=1;F.shk=1;burstN(1.6,.8,350);H.bvx+=SD[0]*16;H.bvz+=SD[1]*16;if(H.on)htDump('THE WAVE TOOK HIM','Back in after him')}if(H.warn<1&&H.warn>.9)F.shk=1}else H.hitW=0}
 if(H.next){H.next-=dt;if(H.next<=0){H.next=0;if(H.saved>=H.list.length)return htEnd(1);htStage(H.n+1)}}
 else if(H.cold<=0&&!H.on)return htEnd(0);
 /* weather you can feel */
 if((H.flashT-=dt)<=0){H.flashT=5+Math.random()*9;flash=.38;once_('cg-thunder',.8,Math.random()*1.4-.7)}
 if(H.cold<12&&!H.on&&!H.next&&(H.hb=(H.hb||0)-dt)<=0){H.hb=.75;beep(70,.12,.25,'sine');beep(60,.14,.2,'sine',.18)}
 if(H.winch&&(H.wn=(H.wn||0)-dt)<=0){H.wn=.11;beep(H.hold?210:260,.05,.018,'square')}}
/* 1 falling, 2 swimming over, 3 at the raft, 4 riding up with her */
function htSwimmer(dt){const H=HT,r=H.rs;r.t+=dt;
 if(r.s===0){if(!H.far&&H.st>.9){r.s=1;r.t=0;r.x0=H.hx-.6;r.z0=H.hz;r.tx=H.sx-5;r.tz=H.sz+2.5;htSay('042');htMsg('SWIMMER AWAY','Your guy is going in',1.8)}}
 else if(r.s===1){const u=Math.min(1,r.t/1.15);r.x=mix(r.x0,r.tx,u);r.z=mix(r.z0,r.tz,u);r.y=mix(HT_UP-1,swell(r.tx,r.tz)-1.5,u*u)+Math.sin(u*Math.PI)*1.5;if(u>=1){r.s=2;r.t=0;burstN(1.1,.8,650);htSay('043')}}
 else if(r.s===2){const dx=H.sx-2.9-r.x,dz=H.sz+1.5-r.z,d=Math.hypot(dx,dz),v=Math.min(d,2.6*dt);if(d>.3){r.x+=dx/d*v;r.z+=dz/d*v}else{r.s=3;htMsg('HE IS WITH HER','Put the basket by him',2)}r.y=swell(r.x,r.z)-1.5}
 else if(r.s===3){r.x=H.sx-2.9;r.z=H.sz+1.5;r.y=swell(r.x,r.z)-1.5}
 else{r.x=H.bx-2;r.z=H.bz+.9;r.y=H.by-1.6}}
function htDump(t,s){const H=HT;H.on=0;H.grab=0;H.strain=0;H.clear=0;H.dunks++;H.cold-=6;if(H.rs){H.rs.s=3}else{const at=H.list[H.n].at;H.sx=cl(H.bx,H.x0+at[0]-8,H.x0+at[0]+8);H.sz=cl(H.bz,H.z0+at[1]-8,H.z0+at[1]+8)}burstN(1,.6,600);htMsg(t,s,2.2,1);tap()}
function htTick(dt){const H=HT;if(!H)return;if(!H.over){let n=Math.min(6,Math.ceil(dt/.02));for(let i=0;i<n&&!H.over;i++)htStep(dt/n)}else{H.t+=dt;rogueTick(dt)}
 F.t+=dt;F.x=H.hx;F.z=H.hz;F.y=30;F.duty.sea=SEA.k=.82;F.duty.band=.55;
 /* the view from just above and behind the open door */
 const f=Math.min(1,dt*3);H.cx+=(H.hx-H.cx)*f;H.cz+=(H.hz-H.cz)*f;const sh=.05+H.puff*.05+(H.warn>0&&H.warn<2.5?.35:0),j=a=>(Math.sin(H.t*31+a)+Math.sin(H.t*47+a*2))*sh*.5,tall=innerHeight>innerWidth;
 PH={ex:[H.cx+j(1),tall?33:29,H.cz+(tall?22:25)+j(2)],at:[H.cx,tall?7:10,H.cz-2],fov:tall?1.2:.95};
 /* the card on top */
 $('#htT').textContent=`Saved ${H.saved} of ${H.list.length}`;const c=$('#htC'),S=H.list[H.n],q=cl(H.cold/S.cold,0,1);c.style.width=q*100+'%';c.style.background=q<.3?'#ff5a3c':q<.6?'#ffb020':'#4fd8d0';
 const bar=(id,v)=>{const e=$(id);e.style.display=v>.02?'block':'none';e.querySelector('i').style.width=cl(v,0,1)*100+'%'};bar('#htG',H.on?0:H.grab);bar('#htS',H.on?H.strain:0);
 const w=$('#htW'),up=!H.hold&&H.len>3.2,say=H.hold?'\u25BC DOWN<small>let go = \u25B2 up</small>':up?`\u25B2 UP<small>${H.on?'bringing '+(S.her?'her':'him')+' in':'hold to go \u25BC'}</small>`:'HOLD \u25BC<small>let go = \u25B2 up</small>';if(w._s!==say){w._s=say;w.innerHTML=say}w.classList.toggle('up',up);
 if(H.mT>0&&(H.mT-=dt)<=0)$('#htM').className='';if(H.rT>0&&(H.rT-=dt)<=0)$('#htR').className='';
 const dx=H.sx-H.cx,dz=H.sz-H.cz,a=$('#htA'),out=!H.on&&!H.next&&(H.far||Math.abs(dx)>(tall?8.5:17)||dz<-16||dz>8);a.style.display=out?'block':'none';if(out)a.style.transform=`translate(-50%,-50%) rotate(${Math.atan2(dx,-dz)}rad)`}
function htDraw(P,sd){const H=HT;if(!H)return;const t=H.t,IA_=(x,y,z,ps,th,ph,s)=>IA(x,y,z,ps,th,ph,s);
 /* the helicopter overhead, door side down */
 const m=IA_(H.hx-1.6,HT_UP+.6,H.hz-.6,1.5708,-cl(H.vz*.02,-.12,.12),cl(H.vx*.03,-.2,.2)+Math.sin(t*1.1)*.02,.95);put(P,meshes.helo,m);put(P,meshes.hrot,mul(m,rotY(t*23,0,2.32,-.2)));put(P,meshes.htail,mul(m,rotX(t*31,.34,2.9,8.7)));
 const top=[H.hx,HT_UP-1,H.hz],b=[H.bx,H.by,H.bz];
 const u=[top[0]-b[0],top[1]-(b[1]+1.4),top[2]-b[2]];put(P,meshes.cable,basis([1.8,0,0],u,[0,0,-1.8],[b[0],b[1]+1.4,b[2]]));
 put(P,meshes.basket,IA_(b[0],b[1],b[2],1.5708,cl((H.bvz-H.vz)*.03,-.3,.3),cl((H.bvx-H.vx)*.03,-.3,.3),2.4));
 if(H.on||H.next)person(P,H.bm,b[0],b[1]-.35,b[2],Math.PI,{sit:1,arm:1.3,arm2:1.3});
 if(!sd){/* a ring round the swimmer, and a spot on the water under the basket */
  if(!H.on&&!H.next)for(let k=0;k<14;k++){const a=k/14*6.283+t*.5,R=H.list[H.n].raft?4.6:3.1,x=H.sx+Math.cos(a)*R,z=H.sz+Math.sin(a)*R;put(P,meshes.mark,IA(x,swell(x,z)+.35,z,0,0,0,H.grab>0?.42+Math.sin(t*20)*.09:.3))}
  for(let k=0;k<4;k++){const a=k*1.5708+.785,x=H.bx+Math.cos(a)*1.5,z=H.bz+Math.sin(a)*1.5,y=swell(x,z)+.3;if(H.by>y+.6)put(P,meshes.htdot,IA(x,y+.15,z,0,0,0,1))}}
 const S=H.list[H.n],by_=H.sy-2.5+Math.sin(t*2.2)*.15,here=!H.on&&!H.next&&!(H.over&&H.cold<=0);
 if(S.raft)put(P,meshes.raft,IA(H.sx,H.sy-.15,H.sz,t*.15,Math.sin(t*1.3)*.08,Math.sin(t*1.8)*.1,.85));
 if(here&&S.raft){person(P,H.sm,H.sx,H.sy-.9,H.sz,Math.PI+Math.sin(t*.7)*.4,{sit:1,arm:2.6+Math.sin(t*7)*.5,el:.3,arm2:.7,out:.6})}
 else if(here){put(P,meshes.htvest,IA(H.sx,by_,H.sz,0,0,Math.sin(t*1.8)*.14,HT_TALL));if(!sd&&t%.9<.14)put(P,meshes.mark,IA(H.sx,H.sy+2.9,H.sz,0,0,0,.4));person(P,H.sm,H.sx,by_,H.sz,Math.PI+Math.sin(t*.7)*.5,{arm:2.7+Math.sin(t*6)*.35,el:.3,arm2:2.3+Math.sin(t*6+2)*.5,el2:.5,out:.5,out2:.4,sway:Math.sin(t*1.8)*.14})}
 const bt=H.cfg.boat&&meshes[H.cfg.boat];if(bt){const x=H.x0-13,z=H.z0-9;put(P,bt,IA(x,swell(x,z)-1.4,z,.9,.45+Math.sin(t*.8)*.06,.5,1.25))}
 for(let k=H.n+1;k<H.list.length;k++){const W_=H.list[k];htWaiting(P,sd,W_,H.x0+W_.at[0],H.z0+W_.at[1],t)}
 if(!S.raft&&H.raftAt){const q=H.raftAt;put(P,meshes.raft,IA(q.x,swell(q.x,q.z)-.15,q.z,t*.15,0,0,.85))}
 const r=H.rs;if(r&&r.s>0){const sw=r.s===2,a=sw?8:4;person(P,r.man,r.x,r.y,r.z,r.s===2?Math.atan2(H.sx-r.x,-(H.sz-r.z)):r.s===1?Math.PI:1.6,r.s===1?{arm:.5,el:1.4,arm2:.5,el2:1.4}:r.s===4?{arm:2.9,arm2:2.7,out:.3}:{lean:sw?.5:0,arm:1.9+Math.sin(t*a)*1.1,el:.3,arm2:1.9-Math.sin(t*a)*1.1,el2:.3,out:.5,out2:.5})}
 if(S.shark&&!H.next){const a=t*(H.shR<7?1.5:.8),x=H.sx+Math.cos(a)*H.shR,z=H.sz+Math.sin(a)*H.shR;put(P,meshes.htfin,IA(x,swell(x,z)+.15,z,a+Math.PI,0,0,1.6))}}
