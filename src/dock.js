/* ===== your own dock: every plane you own parked up, a sunset to sit and watch, and a pier to fish off ===== */
const DK={x:-640,z:-520},DKY=1.2;
/* name, $ at an average size, lbs low, lbs high, how it fights, how hard, colour, belly, how often */
const DKFISH=[['Yellowtail Snapper',60,1,6,'drifter',.7,[.55,.62,.75],[1,.86,.3],22],['Hogfish',120,2,12,'sulker',.9,[.90,.45,.35],[1,.8,.7],14],['Redfish',140,4,20,'sulker',1,[.85,.42,.22],[1,.85,.7],13],['Snook',180,5,25,'darter',1.05,[.62,.60,.35],[.96,.94,.8],12],['Barracuda',160,6,35,'darter',1.15,[.55,.65,.70],[.95,.96,.98],10],['Mahi-Mahi',320,8,40,'jumper',1.2,[.15,.65,.45],[1,.85,.15],9],['Permit',380,10,35,'darter',1.3,[.70,.76,.82],[.98,.92,.6],7],['Grouper',420,15,70,'sulker',1.3,[.40,.30,.24],[.75,.65,.5],7],['Tarpon',650,40,150,'jumper',1.55,[.66,.74,.80],[.96,.97,1],4],['Sailfish',1500,40,110,'jumper',1.75,[.10,.22,.55],[.85,.88,.95],2],['Kyle\'s sunglasses',5,1,1,'flicker',.6,[.08,.08,.09],[.3,.3,.35],4]];
const DECOR=[
 {id:'dk_lights',i:'💡',n:'String lights',d:'Instant vacation.',p:1200},
 {id:'dk_torch',i:'🔥',n:'Tiki torches',d:'Keeps off bugs. Mostly a lie.',p:1500},
 {id:'dk_ham',i:'🛏️',n:'Hammock',d:'Between two palms, the legal way.',p:2500},
 {id:'dk_bar',i:'🍹',n:'Tiki bar',d:'Open whenever Matt says so.',p:6000},
 {id:'dk_flam',i:'🦩',n:'Flamingo float',d:'Kyle claims he will not use it.',p:800}];
const dockRows=()=>`<button class="go" data-dock="1">Go to your dock</button><h3>Dress it up</h3><div class="tiles">${DECOR.map(kitTile).join('')}</div>`;

/* ----- building it ----- */
function dockBuild(){const M=MB(),wd=[.62,.45,.28],dk=[.40,.28,.17],w=[.95,.94,.9],gr=[.20,.55,.22],tr=[.55,.42,.26];
 const deck=(x,z,wx,dz)=>{M.box(x,.6,z,wx,.6,dz,wd);for(let k=-wx/2+1;k<wx/2;k+=1.6)M.box(x+k,1.19,z,.07,.03,dz,dk);for(const a of[-1,0,1])for(const b of[-1,1])M.cone(x+a*(wx/2-.4),-3,z+b*(dz/2-.4),.35,.3,4.6,8,dk)};
 deck(0,0,30,18);deck(0,-21,3.6,24);deck(0,-35.5,10,6);deck(0,14,6,10);
 for(const x of[-13,13])for(const z of[-6.5,6]){const l=x<0?.5:-.5;M.bar([x,1.2,z],[x+l,7.4,z],.24,tr);for(let a=0;a<6;a++)M.bar([x+l,7.4,z],[x+l+Math.cos(a)*2.8,6.5,z+Math.sin(a)*2.8],.3,gr);M.blob(x+l,7.3,z,.4,.4,.4,tr,6,4)}
 /* the shack */M.box(-8,1.2,4.5,7,3.6,4.4,[.45,.78,.80]);M.cone(-8,4.8,4.5,6,0,2,4,[.86,.36,.26]);M.box(-8,1.2,2.25,1.4,2.7,.08,[.18,.30,.40]);M.box(-8,3.9,2.2,5.4,.85,.15,[.08,.24,.44]);txt(M,"MATT'S DOCK",[-8,4.32,2.1],[-1,0,0],[0,1,0],.34,[1,1,.94],0,1.3);
 for(const x of[-2.2,0,2.2]){M.box(x,1.2,-6,1.1,.5,1,w);M.box(x,1.7,-5.55,1.1,.45,.18,w);for(const s of[-1,1])M.box(x+s*.62,1.55,-6,.16,.14,1.1,w)}
 for(const x of[-1.1,1.1]){M.cone(x,1.2,-6.1,.06,.06,.75,6,dk);M.cone(x,1.95,-6.1,.34,.34,.06,10,wd);M.cone(x,2.01,-6.1,.07,.09,.22,8,[.8,.93,1])}
 for(const x of[-4.6,4.6])M.cone(x,1.2,-34,.18,.18,1.1,8,dk);M.box(3.8,1.2,-34.5,1,.7,.7,[.95,.96,.98]);M.box(3.8,1.9,-34.5,1.06,.14,.76,[.85,.2,.15]);
 if(kitOn('dk_lights'))for(const z of[-8.6,8.6]){for(const x of[-14.6,14.6])M.cone(x,1.2,z,.1,.1,4.2,6,dk);for(let k=0;k<=30;k++){const x=-14.6+k*.973,y=5.4-Math.sin(k/30*3.1416)*.9;if(k<30){const x2=-14.6+(k+1)*.973;M.bar([x,y,z],[x2,5.4-Math.sin((k+1)/30*3.1416)*.9,z],.018,dk)}M.blob(x,y-.16,z,.11,.14,.11,[[1,.86,.4],[1,.5,.4],[.5,.9,1]][k%3],6,4,11,0)}}
 if(kitOn('dk_torch'))for(const[x,z]of[[-2.6,9.5],[2.6,9.5],[-2.6,17],[2.6,17],[-14,-8],[14,-8]]){M.cone(x,1.2,z,.09,.07,1.8,6,tr);M.cone(x,3,z,.14,.22,.35,8,dk);M.blob(x,3.55,z,.17,.34,.17,[1,.55,.08],8,6,11,0);M.blob(x,3.5,z,.09,.2,.09,[1,.9,.35],6,4,11,0)}
 if(kitOn('dk_ham')){const q=[.95,.45,.25];for(let k=0;k<12;k++){const a=k/12,b=(k+1)/12,f=t=>[12.7,3.1-Math.sin(t*3.1416)*1.1,-6.5+t*12.5];M.bar(f(a),f(b),a>.18&&b<.83?.42:.05,q)}}
 if(kitOn('dk_bar')){M.box(9,1.2,-3,5,1.3,1.2,tr);M.box(9,2.5,-3,5.5,.14,1.7,wd);for(const x of[6.6,11.4])M.cone(x,1.2,-3,.12,.12,3.4,6,dk);M.cone(9,4.5,-3,4,0,1.5,8,[.80,.66,.30]);for(let k=0;k<5;k++)M.cone(7.4+k*.8,2.64,-3,.08,.11,.42,8,pick3(k*.23,[[.9,.3,.2],[.2,.7,.4],[.95,.75,.2]]));txt(M,'TIKI',[9,1.95,-3.65],[1,0,0],[0,1,0],.34,[1,.95,.6],0,1.3)}
 if(kitOn('dk_flam')){const p=[1,.45,.62];for(let a=0;a<12;a++){const q=a/12*6.283;M.blob(-19+Math.cos(q)*1.5,.15,-13+Math.sin(q)*1.5,.6,.4,.6,p,8,5)}M.bar([-19,.3,-14.5],[-19,2.4,-15],.24,p);M.blob(-19,2.55,-15.1,.4,.36,.45,p,8,6);M.bar([-19,2.5,-15.4],[-19,2.25,-15.9],.1,[.12,.1,.1])}
 return mesh(M.o)}
/* every plane you own, at its real size. floats tie up alongside, wheels go on the apron out back */
function dockPlanes(){const out=[],land=[],wet=[];for(const i of PORD){const p=PLANES[i];if(!SAVE.own.includes(p.id)||p.id==='cg')continue;const o=bake(buildPlane(p,paintOf(p),0,{tail:SAVE.tail}));let lo=9,x0=0,x1=0,z0=0,z1=0;for(let k=0;k<o.length;k+=10){lo=Math.min(lo,o[k+1]);x0=Math.min(x0,o[k]);x1=Math.max(x1,o[k]);z0=Math.min(z0,o[k+2]);z1=Math.max(z1,o[k+2])}(p.float?wet:land).push({m:mesh(o),lo,w:x1-x0,len:z1-z0,z0})}
 let z=22,row=[],wide=0;const flush=()=>{if(!row.length)return;let x=-(wide-3)/2,deep=0;for(const q of row){out.push({m:q.m,x:x+q.w/2,y:DKY-q.lo,z:z-q.z0,yaw:0});x+=q.w+3;deep=Math.max(deep,q.len)}z+=deep+4;row=[];wide=0};
 for(const q of land){if(wide+q.w>50)flush();row.push(q);wide+=q.w+3}flush();
 wet.forEach((q,k)=>{const s=k%2?1:-1;out.push({m:q.m,x:s*(16+q.w/2),y:-q.lo-.45,z:4-Math.floor(k/2)*17,yaw:0,float:1})});
 return{list:out,back:Math.max(z,30)}}

/* ----- in and out ----- */
let dockEl=null;
function dockStart(){sndStart();chapClean();card.keep=0;const s=SAVE.sel;loaded='dock';const j={leg:39,dir:1,fish:'mahi',lb:1,mod:'',seed:7,boat:1,reg:1,dock:1,free:1,pay:0,t0:3.72,t1:3.72,wx:'clear'};loadWorld(j);F.job={...j};SAVE.sel=s;dressMatt();
 const P=dockPlanes();meshes.dkbase=dockBuild();const A=MB();A.box(0,.55,(14+P.back)/2+2,90,.6,P.back-14+6,[.50,.50,.52]);for(let x=-42;x<=42;x+=14)for(let z=26;z<P.back;z+=14)A.cone(x,-3,z,.5,.45,3.6,8,[.40,.28,.17]);meshes.dkapron=mesh(A.o);
 const R=MB();R.bar([0,0,0],[0,1.5,-2.4],.03,[.12,.12,.14]);R.bar([0,1.5,-2.4],[0,-2.9,-7.4],.008,[.95,.96,.98]);meshes.dkrod=mesh(R.o);const B=MB();B.blob(0,.08,0,.2,.2,.2,[.9,.12,.1],8,5,0,0);B.blob(0,.25,0,.14,.12,.14,[.98,.98,.98],8,5,0,0);meshes.dkbob=mesh(B.o);
 F.dock={t:0,view:'sun',yaw:0,pit:0,planes:P.list,back:P.back,fs:null,say:5,n:0};F.air=false;F.boat=null;F.x=DK.x;F.z=DK.z;F.y=3;SEA.k=0;look=null;LK.y=LK.p=0;for(let i=0;i<80;i++)stream(F.x,F.z,4);mode='dock';$('#panel').hidden=true;$('#ui').hidden=true;$('#toasts').replaceChildren();$('#radio').classList.remove('on');$('#talk').hidden=true;document.body.className='';dockUI();dockCam(0)}
function dockEnd(){const D=F&&F.dock;if(dockEl){dockEl.remove();dockEl=null}if(!D)return;for(const q of D.planes)free(q.m);for(const k of['dkbase','dkapron','dkrod','dkbob','dkfish']){free(meshes[k]);delete meshes[k]}F.dock=null;PH=null}
function dockLeave(){chapClean();loaded='';tab='fly';fv='home';menu()}

/* ----- what you see ----- */
function dockCam(dt){const D=F.dock,p=innerWidth<innerHeight,V={sun:{at:[0,2.3,-7],d:p?13.5:14,el:.17,yaw:.62},planes:{at:[0,1,14+(D.back-22)*.5],d:cl(D.back*(p?1.5:.9),p?100:66,185),el:.7},fish:{at:[0,1.6,-39],d:p?15:12,el:.22}}[D.view];
 /* from the planes view you are out over the water looking back, so the evening sun is on them */
 const a=D.yaw+(V.yaw||0),el=cl(V.el+D.pit,.05,1.2),c=Math.cos(el)*V.d,at=[DK.x+V.at[0],V.at[1],DK.z+V.at[2]],tgt=[at[0]+Math.sin(a)*c,at[1]+Math.sin(el)*V.d,at[2]+(D.view==='planes'?-1:1)*Math.cos(a)*c];
 if(!D.cam||!dt)D.cam={ex:tgt,at};else{const k=1-Math.exp(-dt*4);for(let i=0;i<3;i++){D.cam.ex[i]+=(tgt[i]-D.cam.ex[i])*k;D.cam.at[i]+=(at[i]-D.cam.at[i])*k}}
 PH={ex:D.cam.ex.slice(),at:D.cam.at.slice(),fov:p?1.05:.8,noPlane:1}}
const DOCKSAY=[['Kyle',"This is the best seat in the Keys and I'm not moving."],['Thomas',"No worries, no hurries, mon."],['Donny',"You could shoot a buck from this porch. I'm not saying I would."],['Kyle',"Golden hour. Everybody hold still."],['Matt',"Nobody tell Mama G we're not working."],['Barnacle Bob',"I insured this dock. In my head."]];
const DOCKDOG=[['Kyle',"Why is the dog in my chair?"],['Kyle',"I'm not a dog person. He knows. He does it anyway."],['Matt',"Biscuit, go sit on Kyle."]];
function dockTick(dt){const D=F.dock;if(!D)return;D.t+=dt;F.t+=dt;fishTick(dt);dockCam(dt);if(D.view==='sun'){D.say-=dt;if(D.say<=0){const L=kitOn('dog')&&D.n%2?DOCKDOG:DOCKSAY,[who,t]=L[(D.n>>1)%L.length];D.n++;D.say=14;chapSay(t,who,4.5)}}}
function dockDraw(P){const D=F&&F.dock;if(!D||mode!=='dock')return;const at=(x,y,z,yaw=0,s=1)=>{const a=axes(yaw,0,0);return basis(a.r,a.u,a.f,[DK.x+x,y,DK.z+z],s)},man=(k,x,z,yaw,o,y=DKY)=>person(P,hostMesh(k),DK.x+x,y,DK.z+z,yaw,o),t=D.t;
 put(P,meshes.dkbase,at(0,0,0));put(P,meshes.dkapron,at(0,0,0));
 for(const q of D.planes)put(P,q.m,at(q.x,q.y+(q.float?Math.sin(t*1.3+q.x)*.07:0),q.z,q.yaw));
 const sit=(k,x,o)=>man(k,x,-5.9,0,{sit:1,sway:Math.sin(t*.7+x)*.02,...o},DKY-.3);
 if(D.view==='fish'){const s=D.fs&&D.fs.st;man('me',0,-37.2,0,{arm:s==='reel'?1.35+Math.sin(t*14)*.07:1,el:.6,arm2:s==='reel'?1.2:.3,el2:.7,lean:s==='reel'?-.14:0});
  put(P,meshes.dkrod,at(.3,DKY+1.35,-37.6));if(s&&s!=='cast'){const j=s==='bite'?-.25:s==='reel'?Math.sin(t*11)*.3:Math.sin(t*2)*.05;put(P,meshes.dkbob,at(.3+(s==='reel'?Math.sin(t*5)*.8:0),j,-45))}
  if(D.got){put(P,meshes.dkfish,at(2.2,DKY+2+Math.sin(t*9)*.08,-37.6,1.5708+Math.sin(t*5)*.25,D.got.s))}
  sit('kyle',0,{arm:.6,el:1.2,arm2:.5,el2:1})}
 else{sit('me',-2.2,{arm:.7,el:1.1,arm2:.4,el2:.9});sit('kyle',0,{arm:.5,el:1,arm2:.9+Math.max(0,Math.sin(t*.8))*.5,el2:1.2});sit('thomas',2.2,{arm:.6,el:1.2,arm2:.6,el2:1.2})}
 /* gulls on the pilings, looking for handouts */{const k=critMesh('gull');[[-2.1,DKY,-36.4,2.2],[1.9,DKY,-35.2,4.1],[-4.6,DKY+1.1,-34,.4]].forEach(([x,y,z,w],i)=>put(P,meshes[k],at(x,y,z,w+Math.sin(t*.5+i*2)*.7,1.4)))}
 if(kitOn('dog'))dogSit(P,DK.x+(D.view==='fish'?-1.3:-3.5),DKY,DK.z+(D.view==='fish'?-35:-5.6),D.view==='fish'?.2:-.3,Math.max(0,Math.sin(t*1.1)-.93)*2)}

/* ----- fishing: cast, wait for the shadow, tap on the bite, then hold to keep the fish inside your bar ----- */
function fishCast(){const D=F.dock;if(!D||D.fs)return;D.got=null;free(meshes.dkfish);delete meshes.dkfish;D.fs={st:'cast',t:.8};burstN(.25,.12,1800,'highpass')}
function fishPick(){let n=Math.random()*DKFISH.reduce((a,f)=>a+f[8],0);for(const f of DKFISH)if((n-=f[8])<=0)return f;return DKFISH[0]}
function fishLose(t){F.dock.fs=null;fishHud();chapSay(t,'',3)}
function fishTap(){const D=F.dock,R=D&&D.fs;if(!R||R.st!=='bite')return;const k=R.fish,zh=.26;Object.assign(R,{st:'reel',zh,z:0,zv:0,f:.5,tgt:.5,tt:.4,p:.32,surge:2.2+Math.random()*2,warn:0,run:0,spd:.3+k[5]*.22,diff:k[5]});chime();fishHud()}
function fishTick(dt){const D=F.dock,R=D.fs;if(!R)return;
 if(R.st==='cast'){R.t-=dt;if(R.t<=0){R.st='wait';R.t=1.8+Math.random()*2.6;R.fish=fishPick();burstN(.2,.1,900,'lowpass');fishHud()}}
 else if(R.st==='wait'){R.t-=dt;if(R.t<=0){R.st='bite';R.t=1.15;burstN(.3,.22,700,'lowpass');fishHud()}}
 else if(R.st==='bite'){R.t-=dt;if(R.t<=0)fishLose('It got away. It looked smug about it.')}
 else{const k=R.fish[4],r=Math.random;R.zv=cl(R.zv+(R.hold?3.5:-2.9)*dt,-1.5,1.5);R.z+=R.zv*dt;if(R.z<0){R.z=0;R.zv=Math.abs(R.zv)*.25}if(R.z>1-R.zh){R.z=1-R.zh;R.zv=-Math.abs(R.zv)*.2}
  R.tt-=dt;if(R.tt<=0&&R.run<=0){if(k==='drifter'){R.tgt=cl(R.f+(r()-.5)*.7,.05,.95);R.tt=.8+r()*.9}else if(k==='darter'){R.tgt=R.f<.5?.55+r()*.4:.05+r()*.4;R.tt=.7+r()*.9}else if(k==='sulker'){R.tgt=r()<.75?.03+r()*.25:.55+r()*.3;R.tt=1+r()*1.5}else if(k==='jumper'){R.tgt=R.f<.8&&r()<.4?.93:.08+r()*.4;R.tt=.8+r()*1.1}else{R.tgt=R.f=.08+r()*.84;R.tt=.9+r()*.9}}
  R.surge-=dt;if(R.surge<=0&&R.warn<=0&&R.run<=0)R.warn=.7;if(R.warn>0){R.warn-=dt;if(R.warn<=0){R.run=1.1;R.tgt=R.f<.5?.95:.05}}else if(R.run>0){R.run-=dt;if(R.run<=0)R.surge=(4+r()*4)/R.diff}
  const v=R.spd*(R.run>0?2.4:1)*dt;R.f+=cl(R.tgt-R.f,-v,v);const on=R.f>=R.z-.015&&R.f<=R.z+R.zh+.015;R.p+=on?dt*.27:-dt*.17*(.8+R.diff*.35);R.on=on;
  if(R.p>=1)fishLand(R.fish);else if(R.p<=0)fishLose('The line went slack. It did not say goodbye.');else fishHud()}}
function fishLand(k){const D=F.dock,[name,pay,lo,hi]=k,u=Math.random()**1.6,lb=Math.round((lo+(hi-lo)*u)*10)/10,cash=Math.round(pay*(.7+u*.9)/5)*5,L=SAVE.fish||(SAVE.fish={}),e=L[name]||(L[name]={n:0,best:0}),rec=lb>e.best&&e.n>0;e.n++;e.best=Math.max(e.best,lb);SAVE.cash+=cash;store();chime();
 D.fs=null;free(meshes.dkfish);meshes.dkfish=fishMesh(k[6],k[7]);D.got={s:name.startsWith('Kyle')?.25:cl(.25+Math.cbrt(lb)*.11,.35,.9)};fishHud();chapSay(name.startsWith('Kyle')?`You caught Kyle's sunglasses. He wants them back. +$${cash}`:`${name}, ${lb} lbs!${rec?' New personal best.':''} +$${cash}`,'',4.5)}

/* ----- the buttons ----- */
const DKBOX='background:#062a3acc;border:1px solid #2b6f80;border-radius:16px;color:#fff;';
function dockUI(){const d=dockEl=document.createElement('div');d.id='dockui';d.style.cssText='position:fixed;inset:0;z-index:5;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;font:600 14px system-ui';
 d.innerHTML=`<div style="position:absolute;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 12px);display:flex;gap:8px;align-items:center"><div style="${DKBOX}padding:9px 14px">Your dock</div><div id="dkC" style="${DKBOX}padding:9px 14px;color:#ffc845"></div><button id="dkX" aria-label="Leave the dock" style="${DKBOX}margin-left:auto;width:44px;height:44px;font:600 18px system-ui">✕</button></div>
 <div id="dkbar" style="position:absolute;right:20px;top:24%;width:44px;height:46%;${DKBOX}overflow:hidden" hidden><div id="dkz" style="position:absolute;left:3px;right:3px;border-radius:10px;background:#3fd08a99"></div><div id="dkf" style="position:absolute;left:0;right:0;text-align:center;font-size:24px;height:30px;margin-bottom:-15px">🐟</div></div>
 <div id="dkp" style="position:absolute;right:72px;top:24%;width:10px;height:46%;${DKBOX}overflow:hidden" hidden><div style="position:absolute;left:0;right:0;bottom:0;background:#ffc845"></div></div>
 <div style="position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 18px);display:flex;flex-direction:column;gap:10px">
 <button id="dkgo" style="${DKBOX}min-height:74px;font:800 19px system-ui" hidden></button>
 <div style="display:flex;gap:8px">${[['sun','🌅 Sunset'],['planes','✈️ Planes'],['fish','🎣 Fish']].map(([k,n])=>`<button data-v="${k}" style="${DKBOX}flex:1;height:52px;font:600 14px system-ui">${n}</button>`).join('')}</div></div>`;
 document.body.appendChild(d);let pid=null,px=0,py=0;const D=()=>F.dock;
 d.querySelector('#dkX').onclick=dockLeave;
 for(const b of d.querySelectorAll('[data-v]'))b.onclick=()=>{const q=D();q.view=b.dataset.v;q.yaw=q.pit=0;q.fs=null;q.got=null;chapClear();fishHud()};
 d.addEventListener('pointerdown',e=>{e.stopPropagation();const q=D();if(!q||e.target.closest('[data-v],#dkX'))return;sndStart();const R=q.fs;
  if(q.view==='fish'&&(R||e.target.closest('#dkgo'))){e.preventDefault();if(!R)fishCast();else if(R.st==='bite')fishTap();else if(R.st==='reel')R.hold=1;return}
  if(pid===null){pid=e.pointerId;px=e.clientX;py=e.clientY;try{d.setPointerCapture(pid)}catch(_){}}});
 d.addEventListener('pointermove',e=>{const q=D();if(!q||e.pointerId!==pid)return;q.yaw-=(e.clientX-px)*.006;q.pit=cl(q.pit+(e.clientY-py)*.004,-.3,.8);px=e.clientX;py=e.clientY});
 for(const k of['pointerup','pointercancel'])d.addEventListener(k,e=>{const q=D();if(q&&q.fs)q.fs.hold=0;if(e.pointerId===pid)pid=null});
 d.addEventListener('contextmenu',e=>e.preventDefault());fishHud()}
const chapClear=()=>{const e=$('#csay');if(e)e.remove()};
function fishHud(){const d=dockEl,D=F&&F.dock;if(!d||!D)return;const q=s=>d.querySelector(s),R=D.fs,reel=!!R&&R.st==='reel',go=q('#dkgo');q('#dkC').textContent=money(SAVE.cash);
 for(const b of d.querySelectorAll('[data-v]'))b.style.borderColor=b.dataset.v===D.view?'#ffc845':'#2b6f80';
 go.hidden=D.view!=='fish';const label=!R?'Cast':R.st==='cast'?'Casting...':R.st==='wait'?'Wait for it...':R.st==='bite'?'BITE! Tap now':R.run>0?'Big run!':R.warn>0?'Here he goes...':'Hold to reel, let go to drop';if(go.textContent!==label)go.textContent=label;go.style.background=R&&R.st==='bite'?'#e8573f':reel?'#0d6680':'#062a3acc';
 q('#dkbar').hidden=q('#dkp').hidden=!reel;if(reel){q('#dkz').style.cssText+=`;bottom:${R.z*100}%;height:${R.zh*100}%;background:${R.on?'#3fd08acc':'#3fd08a66'}`;q('#dkf').style.bottom=R.f*100+'%';q('#dkp').firstChild.style.height=cl(R.p,0,1)*100+'%'}}
