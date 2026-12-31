/* ===== the arm comes up and takes the plane, and Thomas goes out in his boat to get them ===== */
/* how close is close enough: 400 feet from the thing itself, not from a dot in the middle of it */
const CHD={suncity:[60,34],bigduck:[40,66],cthulhu:[60,115]},PIC_M=122;
const chapD=q=>{const[r,top]=CHD[q.r.id]||[40,40];return Math.hypot(Math.max(0,Math.hypot(q.x-F.x,q.z-F.z)-r),Math.max(0,F.y-top))};
const chapGot=()=>!(F.job.chap&&F.job.ride)||!!(F.rq&&F.rq.done===1);
LEGS[39]={a:'stj',b:'bda',L:7200,pay:14000,fish:'mahi',seg:[[0,'usvi'],[.1,'sea'],[.9,'bda']],wind:[5,1],t0:2.2,t1:3.1,wx:'clear',brief:'Go get them.'};

/* ----- the grab. a short scene: nothing to steer, nothing to do but watch it happen ----- */
function grabStart(){const l=lmMesh.find(q=>q.l.id==='cthulhu');if(!l)return;const f=[Math.sin(F.ps),-Math.cos(F.ps)],side=((l.x-F.x)*f[1]-(l.z-F.z)*f[0])>0?1:-1;
 F.grab={t:0,l,p0:[F.x,Math.max(F.y,45),F.z],ps:F.ps,f,cam:[F.x+f[1]*side*52-f[0]*20,0,F.z-f[0]*side*52-f[1]*20],tip:[l.x,60,l.z]};if(!F.job.test){SAVE.sunk=1;store()}
 mode='grab';stick=null;look=null;In.thr=0;$('#ui').hidden=true;$('#toasts').replaceChildren();$('#radio').classList.remove('on');document.body.className='';chapSay("SOMETHING'S GOT US!",'Kyle',4);beep(70,1.4,.25,'sawtooth',0,40)}
function grabTick(dt){const g=F.grab;if(!g)return;g.t+=dt;F.t+=dt;const t=g.t,a=sm(0,1.2,t),b=sm(1.4,3.8,t),base=[g.l.x,-4,g.l.z],fly=[g.p0[0]+g.f[0]*14*a,g.p0[1],g.p0[2]+g.f[1]*14*a],jit=t>1.2&&t<3.8?1:0,
  p=[0,1,2].map(i=>mix(fly[i],base[i],b)+(i===1?Math.sin(b*3.1416)*26:0)+Math.sin(t*23+i*2)*1.3*jit);
 F.x=p[0];F.y=p[1];F.z=p[2];F.air=true;Object.assign(F,axes(g.ps+Math.sin(t*5)*.4*jit,-.9*b+Math.sin(t*9)*.25*jit,Math.sin(t*7)*.7*jit+b*1.6));
 g.tip=[0,1,2].map(i=>mix([g.l.x,70,g.l.z][i],p[i],a));
 if(t>3.55&&!g.hit){g.hit=1;flash=.8;beep(55,.9,.35,'sawtooth',0,30);burstN(.3,.6,500,'lowpass')}
 PH={ex:[g.cam[0],Math.max(16,g.p0[1]*.55),g.cam[2]],at:[p[0],Math.max(p[1],4),p[2]],fov:1.05};
 if(t>4.6&&!g.card){g.card=1;chapSay('');card(`<div class="sheet end"><h2 class="grade">GRABBED!</h2><p>Matt and Kyle are floating on a wing and waving. Thomas heard the whole thing on the radio.</p><button class="go" data-boat="1">Take Thomas's boat and get them</button><button data-menu="1">Back to the Shack</button></div>`,'mid')}}

/* ----- the words across the top ----- */
function chapSay(t,who,sec=4){let e=$('#csay');if(!e){e=document.createElement('div');e.id='csay';e.style.cssText='position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 132px);z-index:6;pointer-events:none;text-align:center;color:#fff;font:600 15px/1.35 system-ui';document.body.appendChild(e)}e.innerHTML=t?`<span style="display:inline-block;background:#062a3ae0;border:2px solid #ffc845;border-radius:14px;padding:8px 14px">${who?`<b style="color:#ffc845">${who}: </b>`:''}${t}</span>`:'';e.t=t?sec:0}
function chapSayTick(dt){const e=$('#csay');if(e&&e.t>0&&(e.t-=dt)<=0)e.innerHTML=''}
function chapClean(){for(const k of['#boat','#csay']){const e=$(k);if(e)e.remove()}if(F&&(F.grab||F.boat)){F.grab=null;F.boat=null;PH=null;SEA.k=0}}

/* ----- the boat run ----- */
const BT={D:5200,x0:-190,z0:-300};
/* the way out: hug the deep water west of the island, then point at Bermuda */
const btX=z=>{const d=BT.z0-z;return d<1100?mix(BT.x0,-300,sm(0,350,d)):mix(-300,0,sm(1100,2600,d))};
function boatMeshes(){if(meshes.tbhull)return;const M=MB(),w=[.97,.97,.95],tl=[.06,.62,.66];hullM(M,11,3.6,w,tl);
 M.box(0,1.9,.6,1.3,1.3,1.1,[.92,.93,.93]);M.box(0,3.2,.15,1.35,.5,.08,[.10,.18,.24],13);for(const a of[-1,1])for(const z of[-.5,1.7])M.bar([a*.95,1.9,z],[a*.9,4.5,z],.07,[.86,.88,.9]);M.box(0,4.5,.6,2.5,.14,3,[1,.78,.16]);
 for(const a of[-.7,.7]){M.box(a,1.1,5.9,.75,1.5,1,[.10,.11,.13]);M.box(a,.2,6.1,.25,1,.35,[.20,.21,.23])}M.box(0,2,4.1,2.2,.7,1,[.96,.96,.96]);M.box(0,2.7,4.1,2.25,.14,1.05,[.85,.20,.16]);
 for(const a of[-1.2,1.2])M.bar([a,2.2,4.8],[a*1.5,6.6,6],.03,[.2,.2,.2]);for(const a of[-1,1])txt(M,'NO WORRIES',[a*1.86,1.35,.6],[0,0,-a],[0,1,0],.5,[.05,.30,.36],0,1.1);meshes.tbhull=mesh(M.o);
 const C=MB();C.box(0,-.1,0,1.3,.9,.9,[.86,.14,.12]);C.box(0,.8,0,1.35,.2,.95,[.97,.97,.95]);meshes.tbcool=mesh(C.o);
 const L=MB();L.bar([-3,.1,0],[3,.25,0],.55,[.46,.30,.18]);L.bar([1,.2,0],[2,1.1,.6],.2,[.40,.26,.16]);meshes.tblog=mesh(L.o);
 const S=MB();S.blob(0,0,0,.35,.55,1.5,[.20,.55,.80],8,5);S.blob(0,-.12,.1,.28,.35,1.1,[.95,.93,.60],8,5);S.quad([0,0,1.3],[0,.8,2.2],[0,0,1.8],[0,-.8,2.2],[.14,.40,.62]);meshes.tbfish=mesh(S.o);
 const H=MB();H.blob(0,0,0,3.4,2.2,9,[.20,.27,.36],14,9);H.blob(0,-.7,-.5,3,1.6,8,[.80,.84,.86],12,7);H.quad([0,.3,8],[-4,.6,11.5],[0,.3,10],[4,.6,11.5],[.18,.24,.32]);meshes.tbwhale=mesh(H.o);
 /* what is left of the airplane */const P=MB();P.box(0,-.35,0,12,.5,2.6,[.96,.96,.94],0,.35);P.box(5.2,-.3,-1.9,1.8,.56,2.65,[.10,.28,.70],0,.35);P.bar([-4,-1,5],[-4.6,4.4,6.4],.5,[.96,.96,.94]);P.box(-4.5,3.6,6.2,3.6,.3,1.3,[.10,.28,.70],0,.35);meshes.tbwreck=mesh(P.o)}
function boatStart(t){const test=t||!!(F&&F.job&&F.job.test),s=SAVE.sel;sndStart();chapClean();card.keep=0;loaded='boat';const j={leg:39,dir:1,fish:'mahi',lb:1,mod:'',seed:rnd(99),boat:1,reg:1,test,pay:14000,t0:2.2,t1:3.1};loadWorld(j);F.job={...j};SAVE.sel=s;
 const D=BT.D,items=[],logs=[],fsh=[];for(let k=0;k<16;k++){const f=.08+.84*(k/16);items.push({x:btX(BT.z0-D*f)+(hs(k,11)-.5)*150,z:BT.z0-D*f})}
 for(let k=0;k<22;k++){const f=.14+.74*(k/22);logs.push({x:btX(BT.z0-D*f-70)+(hs(k,23)-.5)*170,z:BT.z0-D*f-70,a:hs(k,4)*3})}
 for(const f of[.2,.45,.72])fsh.push({x:btX(BT.z0-D*f),z:BT.z0-D*f});
 F.boat={x:BT.x0,z:BT.z0,ps:0,v:0,y:0,vy:0,vs:0,air:0,at:0,th:0,ph:0,thr:.7,st:0,sx:0,tips:0,drinks:0,bonus:0,sea:.25,t:0,cam:0,items,logs,fsh,said:{},cool:0,done:0};
 F.air=false;F.x=BT.x0;F.z=BT.z0;F.y=1;SEA.k=.25;boatMeshes();for(let i=0;i<80;i++)stream(F.x,F.z,4);mode='boat';$('#panel').hidden=true;$('#ui').hidden=true;$('#toasts').replaceChildren();$('#radio').classList.remove('on');document.body.className='';boatUI();
 chapSay("Hang on, mon. I'm coming. Drag to steer, and mind the logs.",'Thomas',5.5)}
function boatUI(){const d=document.createElement('div');d.id='boat';d.style.cssText='position:fixed;inset:0;z-index:5;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;font:600 14px system-ui';const box='background:#062a3acc;border:1px solid #2b6f80;border-radius:16px;';
 d.innerHTML=`<div style="position:absolute;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 12px);display:flex;gap:8px;align-items:center"><div style="${box}padding:8px 12px;display:flex;gap:10px;align-items:center"><span id="btA" style="display:inline-block;color:#ffc845;font-size:20px">▲</span><span id="btD"></span></div><div style="${box}padding:10px 12px" id="btM">$0</div><button id="btX" aria-label="Leave" style="${box}margin-left:auto;width:44px;height:44px;color:#fff;font-size:18px">✕</button></div>
 <div id="btT" style="position:absolute;left:14px;bottom:calc(env(safe-area-inset-bottom) + 24px);width:84px;height:200px;${box}touch-action:none"><div style="position:absolute;top:8px;width:100%;text-align:center">Throttle</div><div id="btK" style="position:absolute;left:10px;right:10px;height:38px;border-radius:12px;background:#ffc845"></div></div>
 <button id="btB" style="position:absolute;right:14px;bottom:calc(env(safe-area-inset-bottom) + 24px);width:104px;height:76px;${box}color:#fff;font:600 14px system-ui">🍹<br>Have a drink</button>`;
 document.body.appendChild(d);let pid=null,px=0,tid=null;const B=()=>F.boat,th=d.querySelector('#btT');
 const setT=e=>{const r=th.getBoundingClientRect();if(B())B().thr=cl(1-(e.clientY-r.top-40)/(r.height-60),0,1)};
 th.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();tid=e.pointerId;try{th.setPointerCapture(tid)}catch(_){}setT(e)});th.addEventListener('pointermove',e=>{if(e.pointerId===tid)setT(e)});for(const k of['pointerup','pointercancel'])th.addEventListener(k,()=>tid=null);
 d.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target.closest('button,#btT'))return;pid=e.pointerId;px=e.clientX;try{d.setPointerCapture(pid)}catch(_){}});
 d.addEventListener('pointermove',e=>{if(e.pointerId===pid&&B())B().sx=cl((e.clientX-px)/70,-1,1)});const up=e=>{if(e.pointerId===pid){pid=null;if(B())B().sx=0}};d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);d.addEventListener('contextmenu',e=>e.preventDefault());
 d.querySelector('#btB').onclick=boatDrink;d.querySelector('#btX').onclick=()=>{chapClean();loaded='';tab='fly';fv='ch_bm';menu()}}
function boatDrink(){const b=F.boat;if(!b||b.done)return;if(b.tips>=2.6){chapSay("That's enough, mon. Somebody has to drive.",'Thomas');return}b.tips=Math.min(3,b.tips+1);b.drinks++;chapSay(["Cheers. Just the one, yeah?","Why is there two of that log?","Whoa. The ocean is doing a thing."][Math.min(2,Math.ceil(b.tips)-1)],'Thomas')}
function boatPay(n,t){const b=F.boat;b.bonus+=n;chime();chapSay(`${t} +$${n}`,'',2.2)}
function boatOnce(k,t,who='Thomas',sec=4){const b=F.boat;if(b.said[k])return;b.said[k]=1;chapSay(t,who,sec)}
function boatTick(dt){const b=F.boat;if(!b)return;b.t+=dt;F.t+=dt;const D=BT.D,far=cl((BT.z0-b.z)/D,0,1),wx=0,wz=BT.z0-D,dist=Math.hypot(wx-b.x,wz-b.z);
 b.sea=.25+.85*sm(.12,.32,far)*sm(.94,.78,far);b.tips=Math.max(0,b.tips-dt/28);b.cool=Math.max(0,b.cool-dt);
 /* the wheel. after a drink or two it is late, and it wanders */
 const key=K.arrowleft||K.a?-1:K.arrowright||K.d?1:0,inp=b.done?0:key||b.sx;b.st+=(inp-b.st)*Math.min(1,dt*(b.tips>.2?2.4/b.tips:9));
 const wob=(Math.sin(b.t*1.9)*.34+Math.sin(b.t*.8+2)*.2)*b.tips;b.ps=cl(b.ps+(b.st+wob*(b.done?0:1))*dt*.85*cl(b.v/12,.25,1),-1.9,1.9);if(Math.abs(b.x)>520&&b.x*Math.sin(b.ps)>0)b.ps-=Math.sign(b.x)*dt*1.4;
 if(!b.air)b.v+=((b.done?0:b.thr*42)-b.v)*Math.min(1,dt*(b.done?2.5:.75));
 const f=[Math.sin(b.ps),-Math.cos(b.ps)],ox=b.x,oz=b.z;b.x+=f[0]*b.v*dt;b.z+=f[1]*b.v*dt;
 if(height(b.x,b.z)>-.9){b.x=ox;b.z=oz;b.v*=.6;b.ps=Math.atan2(btX(oz-120)-ox,120);/* she noses back round toward the channel */boatOnce('reef'+(b.t/8|0),'Not the island, mon! Go around.')}
 /* the waves. run hard over a big one and she leaves the water */
 const s={dk:sm(4,15,-height(b.x,b.z))},r=oRide(s,b.x,b.z,b.ps,11,3.6),vs=(r.y-(b.ry??r.y))/Math.max(dt,.001);b.ry=r.y;b.hop=(b.hop??2)-dt;
 if(!b.air){b.y=r.y;if(b.v>27&&b.sea>.7&&b.hop<=0&&vs<b.vs-.5&&b.vs>.6){b.air=1;b.vy=cl(3+b.vs*1.6+(b.v-27)*.22,4,10);b.at=0;b.hop=3.5}}
 else{b.at+=dt;b.vy-=13*dt;b.y+=b.vy*dt;if(b.y<=r.y&&b.vy<0){const hard=-b.vy;b.y=r.y;b.air=0;for(let i=0;i<7;i++)oBurst(s,b.x+(Math.random()-.5)*6,b.z+(Math.random()-.5)*8,2.2,{up:1.4,y:r.y});burstN(.2,.3,600,'lowpass');if(b.at>.8)boatPay(150,'BIG AIR!');if(hard>8){b.v*=.72;if(b.tips>.3){b.tips=Math.max(0,b.tips-1);chapSay('There goes my drink.','Thomas')}}}}
 b.vs=vs;b.th=b.air?cl(b.vy*.035,-.3,.35):r.th+Math.min(.12,b.v*.003);b.ph=r.ph*.7-b.st*b.v*.006;
 b.wk=(b.wk||0)-dt;if(!b.air&&b.v>9&&b.wk<=0){b.wk=.09;for(const q of[-1,1])oBurst(s,b.x-f[0]*6-f[1]*q*1.4,b.z-f[1]*6+f[0]*q*1.4,.7+b.v*.02,{y:r.y,up:.5})}
 /* what is out here */
 for(const c of b.items)if(!c.got&&Math.hypot(c.x-b.x,c.z-b.z)<8){c.got=1;boatPay(200,pick(["Kyle's cooler!",'A dry bag!','The good camera case!','One of their shoes!']))}
 for(const c of b.logs)if(!b.air&&!b.cool&&Math.hypot(c.x-b.x,c.z-b.z)<4.6){b.cool=1.4;b.v*=.3;flash=.35;burstN(.3,.25,300,'lowpass');chapSay('LOG! My poor gel coat.','Thomas',2.5)}
 for(const c of b.fsh){const d=Math.hypot(c.x-b.x,c.z-b.z);if(d<330&&!c.seen){c.seen=1;chapSay('Look at dem jump! Run through the middle.','Thomas')}if(!c.got&&d<20){c.got=1;boatPay(300,'A mahi jumped in the boat!')}}
 if(far>.5&&!b.wh)b.wh={x:b.x-80,z:b.z-190,t:0};if(b.wh){const w=b.wh;w.t+=dt;w.x+=9*dt;if(!b.cool&&!b.air&&w.t<20&&Math.hypot(w.x-b.x,w.z-b.z)<9){b.cool=2;b.v*=.2;flash=.35;chapSay('THAT WAS A WHALE.','Thomas',3)}else boatOnce('whale','Whale! Big one, crossing. Give her room.')}
 if(far>.24)boatOnce('waves',"Big water here. She'll fly if you let her.");if(far>.82)boatOnce('arms',"I see arms in the water. Not people arms.");
 /* the arms again, between him and them */
 if(!b.cool)for(const[ox_,oz_]of TENT){const x=wx+150+ox_,z=wz-90+oz_;if(Math.hypot(x-b.x,z-b.z)<9){b.cool=1.5;b.v*=.35;b.ps+=(b.x<x?-.5:.5);flash=.4;chapSay('It slapped the boat!','Thomas',2.5);break}}
 if(dist<130&&!b.done){boatOnce('kyle',"THOMAS! Over here! I still have the camera!",'Kyle');if(b.v>14)boatOnce('slow','Ease off the throttle or you will run them over.')}
 if(dist<24&&b.v<13&&!b.done){b.done=.001;chapSay("I got you, mon. Climb in.",'Thomas',3);chime()}
 if(b.done){b.done+=dt;if(b.done>2.6&&!b.card){b.card=1;boatEnd()}}
 /* camera, up and behind */
 b.cam+=(b.ps-b.cam)*Math.min(1,dt*3);const cf=[Math.sin(b.cam),-Math.cos(b.cam)],back=25,cx=b.x-cf[0]*back,cz=b.z-cf[1]*back,cy=Math.max(oRide(s,cx,cz,b.ps,4,4).y+6,b.y*.5+10.5);
 F.x=b.x;F.z=b.z;F.y=b.y+1;PH={ex:[cx,cy,cz],at:[b.x+cf[0]*14,b.y*.6+2,b.z+cf[1]*14],fov:innerWidth<innerHeight?1.15:.95,noPlane:1};
 const u=$('#boat');if(u&&!b.card){put_('#btD',`Matt and Kyle ${(dist/1852).toFixed(1)} nm`);$('#btA').style.transform=`rotate(${Math.atan2((far<.4?btX(b.z-350):wx)-b.x,far<.4?350:-(wz-b.z))-b.ps}rad)`;put_('#btM','$'+b.bonus.toLocaleString());const k=$('#btK'),h=200-78;k.style.top=(30+h*(1-b.thr))+'px'}}
function boatEnd(){const b=F.boat,pay=14000,tot=pay+b.bonus;if(!F.job.test){SAVE.cash+=tot;SAVE.best[38]=Math.max(tot,SAVE.best[38]||0);SAVE.sunk=1;SAVE.n++;store()}const u=$('#boat');if(u)u.remove();chapSay('');
 card(`<div class="sheet end"><div class="ey">Back aboard the No Worries</div><h2 class="grade">GOT 'EM</h2><div class="txtm"><i>🌴</i><div><small>Thomas</small><p>${b.drinks?"Don't tell nobody how I drove.":'Straight and sober. My mother would be proud.'} You two owe me a fish sandwich.</p></div></div><div class="pays"><div class="rw"><span>Rescue</span><b>${money(pay)}</b></div>${b.bonus?`<div class="rw"><span>Picked up on the way</span><b>+${money(b.bonus)}</b></div>`:''}<div class="rw tot"><span>Paid</span><b>${money(tot)}</b></div></div><button class="go" data-menu="1">Back to the Shack</button><button data-boat="1">Drive it again</button></div>`,'mid')}
function boatDraw(P){const b=F&&F.boat;if(!b||mode!=='boat')return;boatMeshes();const t=F.t,at=(x,z,y,ps,th=0,ph=0,s=1)=>{const a=axes(ps,th,ph);return basis(a.r,a.u,a.f,[x,y,z],s)},sea=(x,z)=>oRide({dk:sm(4,15,-height(x,z))},x,z,0,4,4).y,near=(x,z)=>Math.hypot(x-b.x,z-b.z)<700;
 put(P,meshes.tbhull,at(b.x,b.z,b.y-.5,b.ps,b.th,b.ph));const f=[Math.sin(b.ps),-Math.cos(b.ps)],man=(k,fwd,side,y,o)=>person(P,hostMesh(k),b.x+f[0]*fwd-f[1]*side,y,b.z+f[1]*fwd+f[0]*side,b.ps,o);
 man('thomas',-1.7,0,b.y+1.45,{arm:1.1,el:.5,arm2:1.1,el2:.5,sway:-b.st*.12});if(b.done>.6){man('me',2.4,-.8,b.y+1.3,{arm:2.6,el:.3});man(RIDERS.kyle.look,2.4,.9,b.y+1.3,{arm:.3,arm2:2.6,el2:.3})}
 for(const c of b.items)if(!c.got&&near(c.x,c.z))put(P,meshes.tbcool,at(c.x,c.z,sea(c.x,c.z)+.1,c.x,Math.sin(t*2+c.z)*.15,Math.sin(t*1.6+c.x)*.2,1.3));
 for(const c of b.logs)if(near(c.x,c.z))put(P,meshes.tblog,at(c.x,c.z,sea(c.x,c.z),c.a));
 for(const c of b.fsh)if(near(c.x,c.z))for(let i=0;i<9;i++){const q=(t*.8+i*.137)%1,x=c.x+(hs(i,2)-.5)*44+(q-.5)*9,z=c.z+(hs(i,7)-.5)*40;put(P,meshes.tbfish,at(x,z,sea(x,z)-1+Math.sin(q*3.1416)*5.5,1.57,Math.cos(q*3.1416)*1.1,0,1.3))}
 if(b.wh&&b.wh.t<22&&near(b.wh.x,b.wh.z))put(P,meshes.tbwhale,at(b.wh.x,b.wh.z,sea(b.wh.x,b.wh.z)-1.4+Math.sin(b.wh.t*.9)*1.3,1.57,Math.cos(b.wh.t*.9)*.12));
 const wz=BT.z0-BT.D;if(near(0,wz)){const y=sea(0,wz);put(P,meshes.tbwreck,at(0,wz,y+.3,0,Math.sin(t*1.3)*.05,Math.sin(t*.9)*.08));if(b.done<=.6)for(const[k,x,q]of[['me',-1.6,0],[RIDERS.kyle.look,1.8,1.7]])person(P,hostMesh(k),x,sea(x,wz)-.55,wz+.3,Math.atan2(b.x-x,-(b.z-wz)),{arm:2.5+Math.sin(t*6+q)*.5,el:.3,arm2:q?2.4+Math.sin(t*5)*.4:.6})}
 tentacles(P,150,wz-90,.75,-1)}
