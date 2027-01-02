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
function chapSay(t,who,sec=4){let e=$('#csay');if(!e){e=document.createElement('div');e.id='csay';e.style.cssText='position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 132px);z-index:6;pointer-events:none;text-align:center;color:#fff;font:600 15px/1.35 system-ui';document.body.appendChild(e)}e.innerHTML=t?`<span style="display:inline-block;background:#062a3ae0;border:2px solid #ffc845;border-radius:14px;padding:8px 14px">${who?`<b style="color:#ffc845">${who}: </b>`:''}${t}</span>`:'';e.t=t?sec:0;e._y=0;e.style.top='calc(env(safe-area-inset-top) + 132px)';saySpot(e)}
const sayBusy=()=>{const e=$('#csay');return!!(e&&e.t>0)};
function chapSayTick(dt){const e=$('#csay');if(e&&e.t>0&&(e.t-=dt)<=0)e.innerHTML='';saySpot(e)}
/* one column: tower or radio on top, the chatter under it, then the task banner and big messages. nothing sits on anything else */
function saySpot(e){const c=$('#cue'),m=$('#msg');if(c&&c.style.top)c.style.top='';if(m&&m.style.top)m.style.top='';if(!e||!e.firstChild)return;
 let over=0;for(const q of[$('#radio'),$('#ask')])if(q&&q.offsetHeight&&(q.id==='ask'?!q.hidden:q.classList.contains('on')))over=Math.max(over,q.getBoundingClientRect().bottom+8);
 const box=e.firstChild;let b=box.getBoundingClientRect();if(over&&b.top<over){e.style.top=Math.round(e.getBoundingClientRect().top+over-b.top)+'px';b=box.getBoundingClientRect()}
 let top=b.top,low=b.bottom;for(const q of[c,m])if(q&&q.offsetHeight){let r=q.getBoundingClientRect();if(r.top<low+8&&r.bottom>top){q.style.top=Math.round(low+8)+'px';r=q.getBoundingClientRect()}if(r.top<low+40)low=Math.max(low,r.bottom)}}
function chapClean(){dockEnd();photoOff();for(const k of['#boat','#csay','#jmp','#sky','#ski']){const e=$(k);if(e)e.remove()}if(F&&F.sk2&&mode==='ski'){F.sk2=null;PH=null}if(F&&F.jm&&mode==='sky'){F.jm=null;PH=null}if(F&&(F.grab||F.boat||F.bail)){F.grab=null;F.bail=null;F.wk=null;F.boat=null;PH=null;SEA.k=0}}

/* Thomas lives on St. John turquoise. Bermuda sits in deep blue, so the colour drops away as you head offshore */
function deepBlue(p){if(!F||!F.job)return 0;if(F.boat)return sm(.1,.34,(BT.z0-F.boat.z)/BT.D);if(F.job.boat||!(W.i>=36&&W.i<=38))return 0;return(W.from==='kw'?sm(.06,.2,p):1)*(W.to==='kw'?sm(.94,.8,p):1)}

/* ----- the boat run ----- */
const BT={D:5200,x0:-190,z0:-300};
/* the way out: hug the deep water west of the island, then point at Bermuda */
const btX=z=>{const d=BT.z0-z;return d<1100?mix(BT.x0,-300,sm(0,350,d)):mix(-300,0,sm(1100,2600,d))};
/* a navy blue forty-three footer: tower, outriggers, teak, and four big outboards */
function seaVee(){const M=MB(),navy=[.04,.09,.46],w=[.97,.97,.98],teak=[.74,.53,.30],tan=[.82,.68,.46],al=[.82,.86,.92],blue=[.06,.26,.74],glass=[.14,.26,.36];
 M.loft([[-7.2,.04,.22,1.62],[-6,.85,.62,1.25],[-4,1.6,.92,.82],[-1,1.98,1.02,.68],[3,2.02,1.02,.68],[6.1,1.86,.90,.76]],22,(i,q)=>[q>.62?w:q<-.62?w:navy,q>.62?0:11]);
 M.box(0,1.58,1.7,3.3,.14,8.8,teak);M.box(0,1.62,-3.7,2.2,.16,2.4,w);M.box(0,1.74,-5.1,.9,.1,1.2,teak);
 for(const s of[-1,1]){M.box(s*1.82,1.56,1.6,.36,.42,9,w);M.bar([s*1.82,1.98,-2.9],[s*.85,1.98,-5.6],.16,w);M.bar([s*.85,1.98,-5.6],[0,1.98,-6.9],.16,w)}
 /* console, windscreen, helm seats and the hardtop */M.box(0,1.7,-1.5,2.3,1.1,2.6,w);M.box(0,2.8,-1.2,2.1,.5,1.7,w);M.box(0,3.3,-1.7,2.0,.75,.1,[.55,.75,.88],13);M.box(0,2.85,-.3,1.4,.45,.25,glass,13);
 for(const s of[-.72,.72]){M.box(s,1.72,2.5,.9,.9,.8,w);M.box(s,2.62,2.5,.9,.22,.8,tan);M.box(s,2.84,2.85,.9,.7,.18,tan)}M.box(0,1.72,4.6,2.2,.12,.5,[.45,.22,.10]);
 for(const s of[-1,1]){M.bar([s*1.3,1.7,-1.9],[s*1.45,4.45,-1.4],.07,al);M.bar([s*1.3,1.7,1.0],[s*1.45,4.45,1.3],.07,al);M.bar([s*1.3,1.7,1.0],[s*1.45,4.45,-1.4],.05,al)}
 M.box(0,4.45,0,3.4,.2,3.8,w);M.box(0,4.38,0,3.0,.07,3.4,blue);
 /* the tower */for(const s of[-1,1])for(const[z0_,z1]of[[-1.5,-.35],[1.5,.75]]){M.bar([s*1.35,4.6,z0_],[s*.55,9.2,z1],.07,al)}
 for(const s of[-1,1]){M.bar([s*1.1,6,-1.05],[s*.85,7.4,.62],.04,al);M.bar([s*1.1,6,1.2],[s*.85,7.4,-.5],.04,al);M.bar([s*1.35,4.6,1.5],[s*1.35,1.7,4.2],.06,al)}
 M.box(0,6.6,.1,2.2,.1,1.9,blue);M.box(0,6.72,.1,2.3,.08,2.0,w);M.box(0,9.2,.2,1.5,.5,1.2,w);M.box(0,9.68,.2,1.55,.12,1.25,blue);for(const s of[-.6,.6])M.bar([s,9.7,.2],[s,11,.2],.04,al);M.box(0,11,.2,1.6,.14,1.5,w);M.box(0,10.94,.2,1.4,.06,1.3,blue);
 for(const s of[-1,1]){M.bar([s*1.5,4.6,.6],[s*4.6,12.5,4.4],.035,al);for(const h of[.35,.7])M.bar([s*(1.5+3.1*h),4.6+7.9*h,.6+3.8*h],[s*.6,9.4,.4],.012,al);M.bar([s*1.5,4.6,1.7],[s*1.9,7,2.4],.025,[.2,.2,.2])}
 /* four on the back */for(const X of[-1.38,-.46,.46,1.38]){M.box(X,.5,6.35,.4,1,.5,[.24,.26,.30]);M.box(X,.95,6.85,.7,1.05,1.0,w);M.box(X,2.0,6.85,.72,.5,1.04,blue);M.box(X,2.5,6.82,.56,.14,.82,sh(blue,1.2));M.box(X,.1,6.85,.22,.9,.4,w);txt(M,'300',[X,1.45,7.37],[1,0,0],[0,1,0],.26,blue,0,1.3)}
 M.box(0,.55,6.12,3.66,1.05,.16,blue);M.box(0,1.6,6.14,3.7,.16,.24,w);M.box(0,.55,6.25,3.7,.14,.42,w);for(const a of[-1,1])txt(M,'NO WORRIES',[a*2.06,1.0,.8],[0,0,-a],[0,1,0],.55,w,0,1.2);meshes.tbhull=mesh(M.o)}
/* a single wall of water, steep on the side you come from, with a white top */
const WVP=[[-11,-.4],[-6,.7],[-2.6,2.5],[-.6,3.7],[.5,3.6],[1.6,2.2],[3.4,.6],[6,-.4]];
const waveH=d=>{for(let i=1;i<WVP.length;i++)if(d<WVP[i][0]){const[a,p]=WVP[i-1],[b,q]=WVP[i];return d<a?0:Math.max(0,mix(p,q,(d-a)/(b-a)))}return 0};
const WAVF=[.30,.52,.74];
function waveMesh(){const M=MB(),N=28,W2=75,h=i=>{const x=-W2+i*2*W2/N;return[x,cl((W2-Math.abs(x))/28,0,1)*(.86+.2*Math.sin(i*1.7))]},col=[[.03,.14,.30],[.03,.18,.36],[.04,.30,.46],[.16,.55,.62],[.96,.99,1],[.10,.40,.54],[.03,.16,.32]];
 for(let i=0;i<N;i++){const[x0,k0]=h(i),[x1,k1]=h(i+1);for(let j=0;j<WVP.length-1;j++){const[z0_,y0]=WVP[j],[z1,y1]=WVP[j+1],A=[x0,y0*k0,z0_],B=[x1,y0*k1,z0_],C=[x1,y1*k1,z1],D=[x0,y1*k0,z1];M.quad(A,D,C,B,col[j])}
  if(k0>.3)for(let q=0;q<9;q++){const x=x0+q*.6+hs(i,q)*.4,low=q%3===0;M.blob(x,(low?2.6+hs(q,i)*.7:3.62)*k0,low?1.1+hs(i,q+2)*.9:hs(q,i)*1.2-.5,.34+hs(i,q+4)*.3,.14+hs(q,i+3)*.18,.3+hs(i+1,q)*.25,[.97,.99,1],6,3)}}
 meshes.tbwave=mesh(M.o)}
function boatMeshes(){if(meshes.tbhull)return;seaVee();waveMesh();
 const C=MB();C.box(0,-.1,0,1.3,.9,.9,[.86,.14,.12]);C.box(0,.8,0,1.35,.2,.95,[.97,.97,.95]);meshes.tbcool=mesh(C.o);
 const L=MB();L.bar([-3,.1,0],[3,.25,0],.55,[.46,.30,.18]);L.bar([1,.2,0],[2,1.1,.6],.2,[.40,.26,.16]);meshes.tblog=mesh(L.o);
 const S=MB();S.blob(0,0,0,.35,.55,1.5,[.20,.55,.80],8,5);S.blob(0,-.12,.1,.28,.35,1.1,[.95,.93,.60],8,5);S.quad([0,0,1.3],[0,.8,2.2],[0,0,1.8],[0,-.8,2.2],[.14,.40,.62]);meshes.tbfish=mesh(S.o);
 const H=MB();H.blob(0,0,0,3.4,2.2,9,[.20,.27,.36],14,9);H.blob(0,-.7,-.5,3,1.6,8,[.80,.84,.86],12,7);H.quad([0,.3,8],[-4,.6,11.5],[0,.3,10],[4,.6,11.5],[.18,.24,.32]);meshes.tbwhale=mesh(H.o);
 /* what is left of the airplane */const P=MB();P.box(0,-.35,0,12,.5,2.6,[.96,.96,.94],0,.35);P.box(5.2,-.3,-1.9,1.8,.56,2.65,[.10,.28,.70],0,.35);P.bar([-4,-1,5],[-4.6,4.4,6.4],.5,[.96,.96,.94]);P.box(-4.5,3.6,6.2,3.6,.3,1.3,[.10,.28,.70],0,.35);meshes.tbwreck=mesh(P.o)}
function boatStart(t,run){run=RUNS[run]?run:'first';const test=t||!!(F&&F.job&&F.job.test),s=SAVE.sel;sndStart();chapClean();card.keep=0;loaded='boat';const j={leg:39,dir:1,fish:'mahi',lb:1,mod:'',seed:rnd(99),boat:1,reg:1,test,pay:14000,t0:2.2,t1:3.1};loadWorld(j);F.job={...j,run};SAVE.sel=s;
 const D=BT.D,items=[],logs=[],fsh=[];for(let k=0;k<16;k++){const f=.08+.84*(k/16);items.push({x:btX(BT.z0-D*f)+(hs(k,11)-.5)*150,z:BT.z0-D*f})}
 for(let k=0;k<22;k++){const f=.14+.74*(k/22);logs.push({x:btX(BT.z0-D*f-70)+(hs(k,23)-.5)*170,z:BT.z0-D*f-70,a:hs(k,4)*3})}
 for(const f of[.3,.66])fsh.push({x:btX(BT.z0-D*f),z:BT.z0-D*f});
 const z0=BT.z0-(run==='duck'?BT.D*.16:0),x0=run==='duck'?btX(z0):BT.x0;F.boat={run,x:x0,z:z0,ps:0,v:0,y:0,vy:0,vs:0,air:0,at:0,th:0,ph:0,thr:.7,st:0,sx:0,tips:0,drinks:0,bonus:0,sea:.25,t:0,cam:0,items,logs,fsh,said:{},cool:0,done:0};
 bvInit(F.boat);if(RUNS[run].init)RUNS[run].init(F.boat);F.bail=null;F.photo=null;look=null;LK.y=LK.p=0;F.air=false;F.x=x0;F.z=z0;F.y=1;SEA.k=.25;boatMeshes();for(let i=0;i<80;i++)stream(F.x,F.z,4);mode='boat';$('#panel').hidden=true;$('#ui').hidden=true;$('#toasts').replaceChildren();$('#radio').classList.remove('on');document.body.className='';boatUI();
 chapSay(runOf(F.boat).open()+" Drag to steer, second finger to look around.",'Thomas',5.5)}
function boatUI(){const d=document.createElement('div');d.id='boat';d.style.cssText='position:fixed;inset:0;z-index:5;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;font:600 14px system-ui';const box='background:#062a3acc;border:1px solid #2b6f80;border-radius:16px;';
 d.innerHTML=`<div style="position:absolute;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 12px);display:flex;gap:8px;align-items:center"><div style="${box}padding:8px 12px;display:flex;gap:10px;align-items:center"><span id="btA" style="display:inline-block;color:#ffc845;font-size:20px">▲</span><span id="btD" style="white-space:nowrap"></span></div><div style="${box}padding:10px 12px" id="btM">$0</div><button id="btV" aria-label="Change view" style="${box}margin-left:auto;width:44px;height:44px;color:#fff;font-size:18px">🎥</button><button id="btC" aria-label="Take a photo" style="${box}width:44px;height:44px;color:#fff;font-size:18px">📷</button><button id="btX" aria-label="Leave" style="${box}width:44px;height:44px;color:#fff;font-size:18px">✕</button></div>
 <div id="btT" style="position:absolute;left:14px;bottom:calc(env(safe-area-inset-bottom) + 24px);width:84px;height:200px;${box}touch-action:none"><div style="position:absolute;top:8px;width:100%;text-align:center">Throttle</div><div id="btK" style="position:absolute;left:10px;right:10px;height:38px;border-radius:12px;background:#ffc845"></div></div>
 <button id="btB" style="position:absolute;right:14px;bottom:calc(env(safe-area-inset-bottom) + 24px);width:104px;height:76px;${box}color:#fff;font:600 14px system-ui">🍹<br>Have a drink</button>`;
 document.body.appendChild(d);let pid=null,px=0,tid=null;const B=()=>F.boat,th=d.querySelector('#btT');
 const setT=e=>{const r=th.getBoundingClientRect();if(B())B().thr=cl(1-(e.clientY-r.top-40)/(r.height-60),0,1)};
 th.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();tid=e.pointerId;try{th.setPointerCapture(tid)}catch(_){}setT(e)});th.addEventListener('pointermove',e=>{if(e.pointerId===tid)setT(e)});for(const k of['pointerup','pointercancel'])th.addEventListener(k,()=>tid=null);
 d.querySelector('#btV').onclick=()=>{const b=B();if(b)b.view=((b.view||0)+1)%3};
 d.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target.closest('button,#btT'))return;if(pid!==null){if(!look)lookStart(e);return}pid=e.pointerId;px=e.clientX;try{d.setPointerCapture(pid)}catch(_){}});
 d.addEventListener('pointermove',e=>{if(e.pointerId===pid&&B())B().sx=cl((e.clientX-px)/70,-1,1)});const up=e=>{if(e.pointerId===pid){pid=null;if(B())B().sx=0}};d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);d.addEventListener('contextmenu',e=>e.preventDefault());
 d.drop=()=>{pid=tid=null;if(B())B().sx=0};d.querySelector('#btC').onclick=sideSnap;d.querySelector('#btB').onclick=boatDrink;d.querySelector('#btX').onclick=()=>{chapClean();loaded='';tab='fly';fv='ch_bm';menu()}}
function boatDrink(){const b=F.boat;if(!b||b.done)return;if(b.tips>=2.6){chapSay("That's enough, mon. Somebody has to drive.",'Thomas');return}b.tips=Math.min(3,b.tips+1);b.drinks++;chapSay(["Cheers. Just the one, yeah?","Why is there two of that log?","Whoa. The ocean is doing a thing."][Math.min(2,Math.ceil(b.tips)-1)],'Thomas')}
function boatPay(n,t){const b=F.boat;b.bonus+=n;chime();chapSay(`${t} +$${n}`,'',2.2)}
function boatOnce(k,t,who='Thomas',sec=4){const b=F.boat;if(b.said[k])return;b.said[k]=1;chapSay(t,who,sec)}
function boatTick(dt){const b=F.boat;if(!b)return;b.t+=dt;F.t+=dt;const D=BT.D,far=cl((BT.z0-b.z)/D,0,1),wx=0,wz=BT.z0-D,dist=Math.hypot(wx-b.x,wz-b.z);
 b.sea=.22+.3*sm(.12,.32,far)*sm(.94,.78,far);b.tips=Math.max(0,b.tips-dt/11);b.cool=Math.max(0,b.cool-dt);
 /* the wheel. after a drink or two it is late, and it wanders */
 const key=K.arrowleft||K.a?-1:K.arrowright||K.d?1:0,inp=b.done?0:key||b.sx;b.st+=(inp-b.st)*Math.min(1,dt*(b.tips>.2?2.4/b.tips:9));
 const wob=(Math.sin(b.t*1.9)*.34+Math.sin(b.t*.8+2)*.2)*b.tips;{const np=b.ps+(b.st+wob*(b.done?0:1)+(b.unit>0&&!b.done?.13:0))*dt*.85*cl(b.v/12,.25,1);b.ps=b.home?wrapA(np):cl(np,-1.9,1.9)}if(!b.home&&Math.abs(b.x)>520&&b.x*Math.sin(b.ps)>0)b.ps-=Math.sign(b.x)*dt*1.4;
 if(!b.air)b.v+=((b.done?0:b.thr*46*(b.unit>0?.6:1))-b.v)*Math.min(1,dt*(b.done?2.5:.75));
 const f=[Math.sin(b.ps),-Math.cos(b.ps)],ox=b.x,oz=b.z;b.x+=f[0]*b.v*dt;b.z+=f[1]*b.v*dt;
 if(height(b.x,b.z)>-.9){b.x=ox;b.z=oz;b.v*=.6;b.ps=b.home?Math.atan2(BAR.x-ox,-(BAR.z-oz)):Math.atan2(btX(oz-120)-ox,120);/* she noses back round toward the channel */boatOnce('reef'+(b.t/8|0),'Not the island, mon! Go around.')}
 /* the waves. run hard over a big one and she leaves the water */
 const s={dk:sm(4,15,-height(b.x,b.z))},r=oRide(s,b.x,b.z,b.ps,13,4);let hump=0;
 for(let i=0;i<(b.home?0:WAVF.length);i++){const wz_=BT.z0-D*WAVF[i],wx_=btX(wz_),d=b.z-wz_,on=Math.abs(b.x-wx_)<66;
  if(d>0&&d<300&&Math.abs(b.x-wx_)<140&&!b.said['w'+i]){b.said['w'+i]=1;chapSay(['Big one ahead, mon. Hold on!','Here come another. See her?','Last big one. Send it!'][i],'Thomas',3.5)}
  if(on){hump=Math.max(hump,waveH(d));if(oz>wz_&&b.z<=wz_&&!b.air&&b.v>18){b.air=1;b.vy=6+Math.min(3,(b.v-18)*.14);b.at=0}}}
 const flat=Math.sin(b.t*2.1)*.07;if(!b.air)b.y=flat+hump;
 else{b.at+=dt;b.vy-=13*dt;b.y+=b.vy*dt;if(b.y<=flat+hump&&b.vy<0){const hard=-b.vy;b.y=flat+hump;b.air=0;for(let i=0;i<7;i++)oBurst(s,b.x+(Math.random()-.5)*6,b.z+(Math.random()-.5)*8,2.2,{up:1.4,y:0});burstN(.2,.3,600,'lowpass');if(b.at>.8)boatPay(150,'BIG AIR!');if(hard>8){b.v*=.72;if(b.tips>.3){b.tips=Math.max(0,b.tips-1);chapSay('There goes my drink.','Thomas')}}}}
 b.th=b.air?cl(b.vy*.03,-.22,.28):r.th*.25+Math.min(.08,b.v*.002)+(hump?cl((waveH(b.z-4-(oz-b.z))-hump)*.04,-.2,.2):0);b.ph=r.ph*.2-b.st*b.v*.006;
 b.wk=(b.wk||0)-dt;if(!b.air&&b.v>9&&b.wk<=0){b.wk=.09;for(const q of[-1,1])oBurst(s,b.x-f[0]*6-f[1]*q*1.4,b.z-f[1]*6+f[0]*q*1.4,.7+b.v*.02,{y:0,up:.5})}
 /* what is out here */
 for(const c of b.items)if(!c.got&&Math.hypot(c.x-b.x,c.z-b.z)<8){c.got=1;boatPay(200,pick(["Kyle's cooler!",'A dry bag!','The good camera case!','One of their shoes!']))}
 for(const c of b.logs)if(!b.air&&!b.cool&&Math.hypot(c.x-b.x,c.z-b.z)<4.6){b.cool=1.4;b.v*=.3;flash=.35;burstN(.3,.25,300,'lowpass');chapSay('LOG! My poor gel coat.','Thomas',2.5)}
 for(const c of b.fsh){const d=Math.hypot(c.x-b.x,c.z-b.z);if(d<330&&!c.seen){c.seen=1;if(!b.said.jump){b.said.jump=1;chapSay('Look at dem jump! Run through the middle.','Thomas')}}if(!c.got&&d<20){c.got=1;const n=2+(Math.random()*3|0);b.fishN=(b.fishN||0)+n;b.bonus+=n*100;chime();if(!b.said.mahi){b.said.mahi=1;chapSay(`${n} mahi jumped in the boat! $100 a fish`,'',2.6)}}}
 if(far>.5&&!b.wh)b.wh={x:b.x-80,z:b.z-190,t:0};if(b.wh){const w=b.wh;w.t+=dt;w.x+=9*dt;if(!b.cool&&!b.air&&w.t<20&&Math.hypot(w.x-b.x,w.z-b.z)<9){b.cool=2;b.v*=.2;flash=.35;chapSay('THAT WAS A WHALE.','Thomas',3)}else boatOnce('whale','Whale! Big one, crossing. Give her room.')}
 const R=runOf(b);bvTick(b,dt);if(R.tick)R.tick(b,dt);if(R.donny&&!b.home&&far>.38&&far<.6)boatOnce('pizza','I could sure use some Pizza Hut right now!');
 if(R.donny)donnyTick(b,dt);wakeTick(b,dt);
 if(R.arms&&!b.home&&far>.82)boatOnce('arms',"I see arms in the water. Not people arms.");
 /* the arms again, between him and them */
 if(R.arms&&!b.cool)for(const[ox_,oz_]of TENT){const x=wx+150+ox_,z=wz-90+oz_;if(Math.hypot(x-b.x,z-b.z)<9){b.cool=1.5;b.v*=.35;b.ps+=(b.x<x?-.5:.5);flash=.4;chapSay('It slapped the boat!','Thomas',2.5);break}}
 if(!b.home){
  if(dist<130&&!b.done){boatOnce('kyle',R.hail[1],R.hail[0]);if(b.v>14)boatOnce('slow','Ease off the throttle or you will run them over, mon.')}
  if(dist<(R.pickD||24)&&b.v<13&&!b.done){b.done=.001;chapSay(R.got,'Thomas',3);chime()}
  if(b.done){b.done+=dt;if(b.done>2.6)goHome(b)}}
 else{const d=Math.hypot(BAR.x-b.x,BAR.z-b.z);
  if(d<19&&b.scene==null){const k=19/(d||1);b.x=BAR.x+(b.x-BAR.x)*k;b.z=BAR.z+(b.z-BAR.z)*k;b.v*=.3}
  if(d<150&&b.v>16)boatOnce('slowbar',"Easy now. You don't hit the bar, you visit it.");
  if(b.tow&&!b.tow.on&&d<60)boatOnce('noplane'+(b.t/10|0),'We are not docking without the airplane, mon. Go get it.');if(d<36&&b.v<14&&!b.done&&!(b.tow&&!b.tow.on)&&!(b.race&&!b.race.won)){b.done=.001;chapSay(R.dest==='bar'?"Tie her off, boys. It's lime time.":'Tie her off. Watch your step.','Thomas',2.4);chime()}
  if(b.done){b.done+=dt;if(b.done>1.8){barScene(b,dt);return}}}
 /* camera: up and behind, and a second finger looks anywhere */
 lookEase(dt);b.cam=wrapA(b.cam+wrapA(b.ps-b.cam)*Math.min(1,dt*3));const far_=b.tow&&b.tow.on?1.5:1,[back,hi]=VIEWS[b.view||0].map(v=>v*far_),yaw=b.cam+LK.y,pt=cl(Math.atan2(hi,back)+LK.p,.04,1.4),len=Math.hypot(back,hi),lk=sm(0,1,Math.abs(LK.y)+Math.abs(LK.p)),ah=mix(back*.55,0,lk);
 const cf=[Math.sin(yaw),-Math.cos(yaw)],cx=b.x-cf[0]*Math.cos(pt)*len,cz=b.z-cf[1]*Math.cos(pt)*len,cy=Math.max(2.4,Math.sin(pt)*len)+b.y*.5;
 F.x=b.x;F.z=b.z;F.y=b.y+1;PH={ex:[cx,cy,cz],at:[b.x+cf[0]*ah,b.y*.6+2,b.z+cf[1]*ah],fov:innerWidth<innerHeight?1.15:.95,noPlane:1};
 const u=$('#boat');if(u&&!b.card){const gx=b.home?BAR.x:far<.4?btX(b.z-350):wx,gz=b.home?BAR.z:far<.4?b.z-350:wz;put_('#btD',b.race&&!b.race.won&&b.hud?b.hud:b.home?`${R.to} ${(Math.hypot(BAR.x-b.x,BAR.z-b.z)/1852).toFixed(1)} nm`:`${R.name} ${(dist/1852).toFixed(1)} nm`);$('#btA').style.transform=`rotate(${Math.atan2(gx-b.x,-(gz-b.z))-b.ps}rad)`;put_('#btM','$'+b.bonus.toLocaleString());const k=$('#btK'),h=200-78;k.style.top=(30+h*(1-b.thr))+'px'}}
function boatEnd(){const b=F.boat,R=runOf(b),pay=R.pay,tot=pay+b.bonus;if(!F.job.test){SAVE.cash+=tot;if(R.leg)SAVE.best[R.leg]=Math.max(tot,SAVE.best[R.leg]||0);else{SAVE.run=SAVE.run||{};SAVE.run[b.run]=Math.max(tot,SAVE.run[b.run]||0)}if(b.run==='first'&&SAVE.sunk)SAVE.best[38]=Math.max(tot,SAVE.best[38]||0);delete SAVE.resc;SAVE.n++;store()}const u=$('#boat');if(u)u.remove();chapSay('');
 const nx=CHAP.bm.legs.find(i=>!SAVE.best[i]),rx=RUNX.find(k=>!runDone(k)),go_=nx&&legOpen('bm',nx)?`data-next="${nx}">Next: ${LEGS[nx].t}`:!nx&&rx&&runOpen(rx)?`data-boat="${rx}">Next: ${RUNS[rx].title}`:'',next=!F.job.test&&go_?`<button class="go" ${go_}</button><button data-menu="1">Back to the Shack</button>`:'<button class="go" data-menu="1">Back to the Shack</button>';
 card(`<div class="sheet end"><div class="ey">Back aboard the No Worries</div><h2 class="grade">GOT ${R.who.length>1?"'EM":'HIM'}</h2>${F.photo?`<figure class="pola"><img alt="Photo from the dock" src="${F.photo}"><figcaption>${R.cap}</figcaption></figure><button class="lk" data-pic="kyle">Save this photo</button>`:''}<div class="txtm"><i>🌴</i><div><small>Thomas</small><p>${b.run==='first'?(b.drinks?"Don't tell nobody how I drove. ":'Straight and sober. My mother would be proud. '):''}${R.bye}</p></div></div><div class="pays"><div class="rw"><span>Rescue</span><b>${money(pay)}</b></div>${b.fishN?`<div class="rw"><span>${b.fishN} fish in the box, $100 each</span><b>+${money(b.fishN*100)}</b></div>`:''}${b.bonus-(b.fishN||0)*100?`<div class="rw"><span>Picked up on the way</span><b>+${money(b.bonus-(b.fishN||0)*100)}</b></div>`:''}<div class="rw tot"><span>Paid</span><b>${money(tot)}</b></div></div>${next}<button data-boat="${b.run}">Drive it again</button></div>`,'mid')}
function boatDraw(P){const b=F&&F.boat;if(!b||mode!=='boat')return;boatMeshes();const t=F.t,at=(x,z,y,ps,th=0,ph=0,s=1)=>{const a=axes(ps,th,ph);return basis(a.r,a.u,a.f,[x,y,z],s)},sea=(x,z)=>calm(x,z)*.2,R=runOf(b),near=(x,z)=>Math.hypot(x-b.x,z-b.z)<700;
 put(P,meshes.tbhull,at(b.x,b.z,b.y+.12,b.ps,b.th,b.ph));
 for(const k of WAVF){const z=BT.z0-BT.D*k;if(near(btX(z),z))put(P,meshes.tbwave,at(btX(z),z,sea(btX(z),z)-.2,0))}const f=[Math.sin(b.ps),-Math.cos(b.ps)],man=(k,fwd,side,y,o)=>person(P,hostMesh(k),b.x+f[0]*fwd-f[1]*side,y,b.z+f[1]*fwd+f[0]*side,b.ps,o);
 if(b.scene==null)man('thomas',-1.1,0,b.y+1.8,{arm:1.1,el:.5,arm2:1.1,el2:.5,sway:-b.st*.12});if(b.scene==null&&!b.race&&(b.home||b.done>.6)){if(R.who.includes('me'))man('me',-3.6,-.8,b.y+1.8,{arm:2.6,el:.3});man(KY_(),-3.6,.9,b.y+1.8,{arm:.3,arm2:2.6,el2:.3})}bvDraw(P,b,at,sea);
 for(const c of b.items)if(!c.got&&near(c.x,c.z))put(P,meshes.tbcool,at(c.x,c.z,sea(c.x,c.z)+.1,c.x,Math.sin(t*2+c.z)*.15,Math.sin(t*1.6+c.x)*.2,1.3));
 for(const c of b.logs)if(near(c.x,c.z))put(P,meshes.tblog,at(c.x,c.z,sea(c.x,c.z),c.a));
 for(const c of b.fsh)if(near(c.x,c.z))for(let i=0;i<4;i++){const q=(t*.55+i*.27)%1,x=c.x+(hs(i,2)-.5)*44+(q-.5)*9,z=c.z+(hs(i,7)-.5)*40;put(P,meshes.tbfish,at(x,z,sea(x,z)-1+Math.sin(q*3.1416)*5.5,1.57,Math.cos(q*3.1416)*1.1,0,1.3))}
 if(b.wh&&b.wh.t<22&&near(b.wh.x,b.wh.z))put(P,meshes.tbwhale,at(b.wh.x,b.wh.z,sea(b.wh.x,b.wh.z)-1.4+Math.sin(b.wh.t*.9)*1.3,1.57,Math.cos(b.wh.t*.9)*.12));
 const wz=BT.z0-BT.D;barDraw(P,b,t);if(b.dn&&!b.dn.done&&b.dn.x!=null){const q=b.dn;put(P,meshes.tbdonny,at(q.x,q.z,q.y,q.ps,0,q.bank))}
 if(R.always)R.always(P,b,at);if(R.draw){if(near(0,wz))R.draw(P,b,at,sea)}else if(near(0,wz)){const y=sea(0,wz);if(b.run==='duck'){duckMesh();put(P,meshes.tbduck,at(17,wz-10,y-.7+Math.sin(t)*.3,3.9,0,0,3.3))}if(R.wreck)put(P,meshes.tbwreck,at(0,wz,y+.3,0,Math.sin(t*1.3)*.05,Math.sin(t*.9)*.08));if(!b.home&&b.done<=.6)for(const[k,x,q]of[['me',-1.6,0],[KY_(),1.8,1.7]].filter((_,i)=>R.who.length>1||i))person(P,hostMesh(k),x,sea(x,wz)-.55,wz+.3,Math.atan2(b.x-x,-(b.z-wz)),{arm:2.5+Math.sin(t*6+q)*.5,el:.3,arm2:q?2.4+Math.sin(t*5)*.4:.6})}
 if(R.arms)tentacles(P,150,wz-90,.75,-1)}
