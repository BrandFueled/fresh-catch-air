/* ===== the extras: folding wheels, sights off the route, friends who want a lift, storm chasing, photos, comments ===== */
const RGP=p=>p.id==='kingair'||p.id==='c172'||kin(p)==='jet'||p.id==='cg';
function gearTap(){if(!F||!RGP(F.p)||!F.air||F.belly)return;F.gd=F.gd?0:1;beep(F.gd?170:240,1.3,.03,'sawtooth',0,F.gd?115:320);setTimeout(()=>burstN(.08,.28,420),1500)}
/* turn a part around a hinge that is not at the middle */
const hinge=(ax_,a,p)=>{const m=ax_===2?rotZ(a,0,0,0):rotX(a,0,0,0),q=[0,1,2].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]);m[12]=p[0]-q[0];m[13]=p[1]-q[1];m[14]=p[2]-q[2];return m};

/* some days you leave from the far end and have to come back around */
const REVOK=[0,1,2,3,4,6,7,8,9];
function revPlace(){F.x=W.float?-145:0;F.z=W.float?-740:-606;F.ps=Math.PI;F.th=F.ph=0;Object.assign(F,axes(F.ps,0,0));F.d=F.f.slice();F.y=surface(F.x,F.z).y+gearH();stream(F.x,F.z,99)}

/* ===== things worth a look ===== */
const SEE={cruise:'the cruise ships',bison:'the bison herd',balloon:'the balloon festival',train:'that mile-long train',ski:'the ski slopes',arch:'the desert arch',pirate:'the pirate mini golf',seven:'the Seven Mile Bridge',bahia:'the Old Bahia Honda Bridge',betsy:'Betsy the giant lobster',gator:'Airboat Alley',stilts:'Stiltsville',launch:'the launch pad',shrimp:'the shrimp fleet',staug:'the St. Augustine lighthouse',ncship:'the battleship',peach:'the Peachoid',twine:'the giant ball of twine',denver:'the Denver skyline',denver2:'downtown Denver',redrocks:'Red Rocks',emm:'the golden M',emm2:'the Missoula M',flat:'the Flatirons',flat10:'the Flatirons',tower:'Devils Tower',horn:'the glacier and the falls',ramps:'the Dolphin interchange',marina:'Captains Row Marina',bells:'the Maroon Bells',wheel:'the big beach wheel',ravenel:'the Charleston bridge',goats:'Goat Island',hatteras:'the Cape Hatteras lighthouse',hatt2:'the Cape Hatteras lighthouse',lookout:'the Cape Lookout lighthouse',mhc:'the Morehead City docks',wright:'Kill Devil Hills',liberty:'the Statue of Liberty',montauk:'the Montauk lighthouse',divide:'the Continental Divide',gondola:'the Vail gondola',gate:'the Golden Gate Bridge',sfsky:'the San Francisco skyline',reef:'Alligator Reef lighthouse',reef1:'Alligator Reef lighthouse',reef2:'Alligator Reef lighthouse',reef7:'Alligator Reef lighthouse'};
const Cap=s=>s[0].toUpperCase()+s.slice(1),NOSEE=['talus','teltown','veil','msotown','gondola','ski','divide','reef2','reef7'],/* how high to aim and how far back to stand for the big ones */BIG={tower:[95,640],bells:[330,1500],horn:[230,1150],wheel:[52,430],peach:[40,380],denver:[70,900],denver2:[70,900],liberty:[60,420]};
{const r=LMK.find(l=>l.id==='reef');for(const[k,f]of[[1,.125],[2,.05],[7,.056]])LMK.push({...r,id:'reef'+k,leg:k,f})}
const sideOf=(x,z)=>((x-F.x)*Math.cos(F.ps)+(z-F.z)*Math.sin(F.ps))>0?'right':'left';
function placeLooks(){F.looks=[];if(F.job.quick||F.job.ride||F.job.chase||F.job.duty)return;const c=[];for(const l of lmMesh){const id=l.l.id;if(!SEE[id]||Math.abs(l.x)<85||l.z>-450||l.z<W.ap[1].z+F.apD+150||(W.stops||[]).some(T=>Math.abs(T.z-l.z)<420))continue;c.push({x:l.x,z:l.z,y:gnd(l.x,l.z),n:SEE[id],id})}
 c.sort(()=>Math.random()-.5);F.looks=c.slice(0,2);if(W.cyn){const Z=W.cyn.z+(W.dir>0?1:-1)*(W.cyn.hl+60),x=ax(cynX(Z)),z=az(Z);F.looks.push({cyn:1,x,z,y:60,n:W.cyn.n,t:0})}}
function exTick(dt){if(!F.looks||F.phase!=='cruise'||!F.air)return;for(const q of F.looks){if(q.done)continue;const d=Math.hypot(q.x-F.x,q.z-F.z),ah=stopAhead(q);
  if(!q.said&&ah&&d<(q.cyn?3600:2300)&&!ASK&&!(F.task&&(F.task.k==='climb'||stopD(F.task)<900)))once('look',()=>{q.said=1;radio(draw1(q.cyn?'cyn':'look',ATC[q.cyn?'canyon':'look']).replace('{n}',q.n).replace('{s}',sideOf(q.x,q.z)).replace(/^./,m=>m.toUpperCase()))},22);
  if(q.cyn){const c=cynD(F.x,F.z);if(c<100&&F.y<W.cyn.H-10){q.t+=dt;q.said=1;q.x=F.x;q.z=F.z-600;if(q.t>5){q.done=1;cash(500,'Canyon run');msg(q.n,'Now climb out and find your way back');sight('canyon')}}else if(F.z<az(W.cyn.z)-W.cyn.hl-700)q.done=1}
  else if(d<240&&F.y-q.y<260){q.done=1;cash(150,'Good look');F.lookN=(F.lookN||0)+1;if(q.said)radio(line('did'))}
  else if(F.z<q.z-700)q.done=1}}
const lookLabs=()=>(F.looks||[]).filter(q=>q.said&&!q.done&&stopAhead(q)&&!(q.cyn&&q.t>0)&&Math.hypot(q.x-F.x,q.z-F.z)<3400).slice(0,1).map(q=>({x:q.x,y:q.y+(q.cyn?90:70),z:q.z,t:q.cyn?q.n:Cap(q.n),go:1,see:1}));

/* ===== fly a friend ===== */
/* every photo trip is Kyle */
function mkRide(){const op=ORD.filter(i=>isOpen(i)&&i!==11),w='kyle',sky=pick([[2,2.4],[2.8,3.5],[1,1.6]]);
 if(SAVE.rides&&Math.random()<.25){const leg=pick(op.filter(i=>[0,1,2,6,8].includes(i)));return{leg,dir:1,ride:{w,storm:1,n:'a big thunderstorm'},wx:'squall',wm:.7,gm:.6,fish:'yellowtail',lb:0,mod:'',seed:rnd(99),t0:2.7,t1:3.5,pay:Math.round(LEGS[leg].pay*.06)*10}}
 const c=LMK.filter(l=>op.includes(l.leg)&&SEE[l.id]&&!NOSEE.includes(l.id)&&typeof l.f==='number'&&l.f>.1&&l.f<.76),l=(c.length?c[draw1('see'+c.length,c.map((_,i)=>i))]:null)||LMK.find(l=>l.id==='seven'),alp=[5,10,12,13].includes(l.leg);
 return{leg:l.leg,dir:1,ride:{w,id:l.id,n:SEE[l.id]},wx:alp?'alpine':pick(['clear','clear','squall']),fish:'yellowtail',lb:0,mod:'',seed:rnd(99),t0:sky[0],t1:sky[1],pay:Math.round(LEGS[l.leg].pay*.06)*10}}
/* he can lean out either side, so it only has to be off the nose or a wing, with no hill in between */
const clearView=(q,d)=>{if(((q.x-F.x)*F.f[0]+(q.z-F.z)*F.f[2])/d<-.15)return false;for(let k=1;k<7;k++){const t=k/8;if(height(mix(F.x,q.x,t),mix(F.z,q.z,t))>mix(F.y,q.y,t)+(BIG[q.r.id]?70:12))return false}return true};
const wantTxt=r=>r.w==='kyle'?`He wants a photo of ${r.n}`:`They want to see ${r.n}`;
function placeRide(){F.rq=null;const r=F.job.ride;if(!r)return;let x,z,y,R;if(r.storm){let s=F.storms.filter(s=>-s.z>W.L*.25&&-s.z<W.L*.62).sort((a,b)=>b.r-a.r)[0];if(!s){s={x:260,z:-W.L*.45,base:400,top:1900,r:215,v:.4};F.storms.push(s)}s.r=Math.max(s.r,215);s.top=Math.max(s.top,2300);F.storms=F.storms.filter(o=>o===s||Math.hypot(o.x-s.x,o.z-s.z)>1900);W.shower=null;({x,z}=s);y=s.base+260;R=s.r+1500}else{const l=lmMesh.find(l=>l.l.id===r.id);if(!l)return;({x,z}=l);{const b=BIG[r.id]||[34,430];y=gnd(x,z)+b[0];R=b[1]}}
 F.rq={k:'ride',x,z,y,R,r,t:0}}
function rideTick(dt){const q=F.rq;if(!q)return;const w=q.r.w,n=RIDERS[w].n;if(F.air&&(F.g>4||F.g<-.2||F.sp||F.u[1]<-.1))once('scare',()=>{F.scn=(F.scn||0)+1;radio(riderSay(w,'scare'),n)},18);
 if(q.done)return;if(F.phase==='cruise'&&F.air&&!F.task)F.task=q;if(F.phase!=='cruise'&&F.phase!=='approach')return;const d=Math.hypot(q.x-F.x,q.z-F.z);
 if(d<q.R+900&&stopAhead(q))once('rsee',()=>radio(riderSay(w,'see'),n));
 if(F.job.chap?F.air&&chapD(q)<PIC_M:d<q.R&&F.air&&(q.r.storm?d>q.R-880:1)&&clearView(q,d)){q.t+=dt;if(q.t>(F.job.chap?.1:.8)){q.done=1;F.task=null;if(w==='kyle'){F.snapQ=q;F.photoCap=q.r.n||'Us';cash(400,'Got the shot')}else cash(250,'Happy passenger');radio(riderSay(w,'got'),n)}}
 else if(!F.job.chap&&(F.z<q.z-1500||F.phase==='approach')){q.done=-1;F.task=null;radio(riderSay(w,'miss'),n)}}

/* ===== storm chasing: hang around near the scary thing until the gauge fills ===== */
const chaseJob=()=>SAVE.chN%2?{leg:4,dir:1,chase:'cell',wx:'twist',wm:.6,gm:.5,L:9500,t0:2.7,t1:3.4,fish:'yellowtail',lb:0,mod:'',seed:rnd(99),pay:2200}:{leg:0,dir:1,chase:'spout',wx:'spout',wm:.5,gm:.4,t0:2.7,t1:3.5,fish:'yellowtail',lb:0,mod:'',seed:rnd(99),pay:1500};
/* two laps: a wide one, then a close one. only real circling counts, and turning back unwinds it */
function placeChase(){if(!F.job.chase)return;const wet=F.job.chase==='spout',r=wet?170:205,k=F.p.vmax>100?1.45:1;F.tw={x:0,z:-W.L*.49,r,wet};F.cq={k:'chase',x:0,y:150,z:F.tw.z,lap:0,sw:0,p:0,lim:[r*5.6*k,r*3.6*k],R:[r*3.7*k,r*2.75*k]}}
function chaseTick(dt){const q=F.cq;if(!q||q.done)return;q.x=F.tw.x;if(F.phase==='cruise'&&F.air&&!F.task)F.task=q;if(!F.air)return;/* Kyle is along for the picture. he wants it on the close lap */if(F.phase==='cruise'&&F.t-(F.la||F.t)>9)once('kp0',()=>radio(pick(['Camera is ready. Get me close and I will do the rest.','I brought the good camera. Please do not let the good camera get wet.','If we die, I want it noted that this was your idea. Get closer though.']),'Kyle'));if(q.lap&&!F.kp&&q.p>.30&&q.d<q.lim[1]&&F.u[1]>.1){F.kp=1;F.snapQ={x:q.x,z:q.z,y:W.deck*.40,r:{w:'kyle',storm:1,ch:1}};cash(400,'Got the shot');radio(riderSay('kyle','got'),'Kyle')}const dx=F.x-q.x,dz=F.z-q.z,d=q.d=Math.hypot(dx,dz),a=Math.atan2(dx,dz);
 if(q.a!=null&&d<q.lim[q.lap]){const b=Math.floor(q.p*6),e=Math.atan2(Math.sin(a-q.a),Math.cos(a-q.a));q.sw+=e;q.p=Math.min(1,Math.abs(q.sw)/6.283);if(Math.floor(q.p*6)>b)beep(520+Math.floor(q.p*6)*80,.12,.07,'triangle')}q.a=a;
 if(q.p>=1){if(!q.lap){q.lap=1;q.sw=q.p=0;cash(250,'First lap');msg('One more, closer','Tighten up. Do not touch it')}else{q.done=1;F.task=null;F.won=1;cash(600,'Storm reading');msg('Got the reading','Now get out of there and land');cheer()}}
 else if(F.z<q.z-2300){q.done=-1;F.task=null;if(!F.kp)radio(riderSay('kyle','miss'),'Kyle');msg('It got away','Land and we will try another one')}}
const chaseTip=q=>{const n=F.tw.wet?'waterspout':'tornado',r=F.tw.r;return q.d<r*1.75?'Too close! Turn away':q.d<q.lim[q.lap]?(q.p<.06&&!q.lap?'Turn and fly a circle around it':'Keep circling'):q.d<q.lim[q.lap]+900?(q.lap?'Closer. Tighten your circle':q.p>.02?'Too wide. Come back in':''):q.p>.02||q.lap?'Turn back to the '+n:''};
/* a ring of buoys shows about where to fly */
function drawChase(P,sd){const q=F.cq;if(!q||q.done||sd||mode==='walk'||mode==='talk')return;const R=q.R[q.lap],n=16;for(let k=0;k<n;k++){const a=k/n*6.283,x=Math.sin(a)*R,z=q.z+Math.cos(a)*R,d=Math.hypot(x-F.x,z-F.z);if(d>3000)continue;const h=height(x,z),y=h<0?Math.sin(F.t*1.5+k)*.3:h+.3;put(P,meshes.mark,basis([1,0,0],[0,1,0],[0,0,-1],[x,y,z],2.4+d*.0012))}}

/* ===== photos ===== */
let PH=null,PM_={y:.7,p:.18,d:24},PIC=null;
/* Kyle leans out the window: one frame from just behind the airplane, looking at whatever he asked for */
function grab(w,h){const c=$('#cv'),o=document.createElement('canvas'),A=w?w/h:c.width/c.height,sw=Math.min(c.width,c.height*A),sh_=sw/A;o.width=w||c.width;o.height=h||c.height;const x=o.getContext('2d');x.drawImage(c,(c.width-sw)/2,(c.height-sh_)/2,sw,sh_,0,0,o.width,o.height);const z=o.width/390;x.font=`800 ${13*z}px ui-rounded,system-ui,sans-serif`;x.textAlign='right';x.shadowColor='#0008';x.shadowBlur=6*z;x.fillStyle='#fffd';x.fillText('Fresh Catch Air',o.width-12*z,o.height-12*z);return o.toDataURL('image/jpeg',.88)}
async function savePic(url){const b=atob(url.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const f=new File([u],'fresh-catch-air.jpg',{type:'image/jpeg'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}const a=document.createElement('a');a.href=url;a.download='fresh-catch-air.jpg';document.body.appendChild(a);a.click();a.remove()}
function photoMode(){if(PM_.from){mode='photo';$('#panel').hidden=true;$('#photo').hidden=false;return}mode='photo';PM_={y:F.ps+Math.PI-.75,p:.16,d:F.p.id==='kingair'||kin(F.p)==='goose'||kin(F.p)==='jet'||F.p.id==='cg'?28:21};$('#panel').hidden=true;$('#ui').hidden=true;$('#toasts').replaceChildren();$('#photo').hidden=false}
/* PM_.from is the side mission the picture is being taken in. The mission holds still, and is drawn as itself */
function photoCam(){const s=PM_.from,t=s?PM_.at():[F.x,F.y,F.z],c=Math.cos(PM_.p)*PM_.d,x=t[0]+Math.sin(PM_.y)*c,z=t[2]-Math.cos(PM_.y)*c,y=t[1]+Math.sin(PM_.p)*PM_.d,m=mode,keep=PH;PH={ex:[x,Math.max(y,gnd(x,z)+1.2),z],at:[t[0],t[1]+(s?0:.4),t[2]],fov:1.0,noPlane:PM_.np,close:s?1:0};if(s)mode=s;draw(0);mode=m;PH=s?keep:null}
/* the camera button in the side missions. it circles Kyle (or the boat), not the airplane */
function sideSnap(){const m=mode,o=$('#'+m);if(!o||!F)return;let at,y,d=9,p=.14,np=0;
 if(m==='ski'){const J=F.sk2;if(!J||!J.pk)return;at=()=>J.pk;if(J.st==='bar'){y=Math.PI-.3;np=1;d=7}else{y=J.st==='end'?Math.PI-.75:.85;d=8}}
 else if(m==='sky'){const J=F.jm,q=J&&J.sk;if(!q)return;at=()=>skyKyleAt(J);y=q.ps+.6;d=8;np=q.t>1.6?1:0}
 else if(m==='boat'){const b=F.boat;if(!b)return;at=()=>[b.x,b.y+2.4,b.z];y=b.ps+.75;d=14;np=1}
 else return;
 if(o.drop)o.drop();for(const k in K)K[k]=0;o.style.display='none';const say=$('#csay');if(say)say.style.display='none';$('#toasts').replaceChildren();
 PM_={y,p,d,from:m,at,np,min:3.5};mode='photo';$('#panel').hidden=true;$('#photo').hidden=false}
function photoOff(){for(const k of['#boat','#sky','#ski','#csay']){const e=$(k);if(e)e.style.display=''}PM_={y:.7,p:.18,d:24};$('#photo').hidden=true}
function photoEnd(){const s=PM_.from;if(s){photoOff();$('#panel').hidden=true;mode=s;if(snd&&sound){snd.c.resume();snd.m.gain.value=1}return}$('#photo').hidden=true;$('#ui').hidden=false;mode='pause';cam=null;pauseUI()}
function photoTake(){photoCam();PIC=grab();burstN(.05,.35,3800,'highpass');$('#photo').hidden=true;mode='pause';card(`<div class="sheet end"><h2>Nice shot</h2><img class="pic" alt="Your photo" src="${PIC}"><button class="go" data-pic="save">Save photo</button><button data-pic="again">Take another</button><button data-pic="done">Done</button></div>`,'mid')}
{const e=$('#photo'),pt=new Map();let gap=0;const g=()=>{const a=[...pt.values()];return a.length>1?Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]):0};
 e.addEventListener('pointerdown',v=>{if(v.target.closest('button'))return;v.preventDefault();pt.set(v.pointerId,[v.clientX,v.clientY]);gap=g()});
 e.addEventListener('pointermove',v=>{const q=pt.get(v.pointerId);if(!q)return;if(pt.size===1){PM_.y+=(v.clientX-q[0])*.0075;PM_.p=cl(PM_.p+(v.clientY-q[1])*.006,-1.1,1.35)}pt.set(v.pointerId,[v.clientX,v.clientY]);if(pt.size>1){const n=g();if(gap>10&&n>10)PM_.d=cl(PM_.d*gap/n,PM_.min||9,90);gap=n}});
 for(const n of['pointerup','pointercancel'])e.addEventListener(n,v=>{pt.delete(v.pointerId);gap=g()});
 e.addEventListener('wheel',v=>{PM_.d=cl(PM_.d*(1+v.deltaY*.001),PM_.min||9,90)},{passive:true});
 e.addEventListener('click',v=>{const b=v.target.closest('button');if(!b)return;b.dataset.p==='take'?photoTake():photoEnd()})}

/* ===== comments: straight to Kyle. kept on the phone until they really go through ===== */
let cmBack='pause',cmBusy=false;
async function sendComments(){let q=LS.get('cq',[]);if(!Array.isArray(q)||!q.length)return true;for(const c of q.slice()){try{await Cloud.raw('/rest/v1/fca_comments',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(c)})}catch(e){if(e.status!==409)return false}q=LS.get('cq',[]).filter(x=>x.id!==c.id);LS.set('cq',q)}return true}
const uid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
function commentUI(note='',ok){card(`<div class="sheet end frm"><h2>Comments</h2>${ok?`<p>${note}</p><button class="go" data-cm="back">Back</button><button data-cm="more">Write another</button>`:`<p>Want something added, changed or fixed?</p><form id="cf"><label for="cm">Your comment</label><textarea id="cm" rows="5" maxlength="1000" placeholder="More sharks?"></textarea><p class="er" role="alert">${note}</p><button class="go" type="submit" ${cmBusy?'disabled':''}>${cmBusy?'Sending...':'Send to Kyle'}</button></form><button data-cm="back">Back</button>`}</div>`,'mid')}
document.addEventListener('submit',async e=>{if(e.target.id!=='cf')return;e.preventDefault();if(cmBusy)return;const t=$('#cm').value.trim();if(!t)return commentUI('Type something first.');const q=LS.get('cq',[]);q.push({id:uid(),name:Cloud.s&&Cloud.s.name||null,body:t.slice(0,1000),info:{v:BUILD,plane:F&&F.p.id,from:W&&W.from,to:W&&W.to,flying:cmBack==='pause',n:SAVE.n}});LS.set('cq',q);cmBusy=true;$('#cf .go').disabled=true;$('#cf .go').textContent='Sending...';const ok=await sendComments();cmBusy=false;commentUI(ok?'Sent. Kyle will see it.':'Saved on your phone. It will send itself when you have signal.',1)});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cm]');if(!b)return;const k=b.dataset.cm;if(k==='back')cmBack==='pause'?pauseUI():menu();else{if(k!=='more')cmBack=k;commentUI()}});
addEventListener('online',()=>sendComments());setTimeout(()=>sendComments(),4000);

/* ===== the note on the very first open ===== */
const welcome=()=>card(`<div class="sheet end hi"><h2>Welcome to Fresh Catch Air!</h2><p>Your lovely brother built this for you.</p><p>Note that anything can be added, changed, or removed so just let Kyle know in the "Comments" part of the Pause menu and he'll get right on it!</p><button class="go" data-hi="1">Let's fly</button></div>`,'mid');
/* one nudge to go see the good side of the clouds */
function topTick(){if(F.la==null&&F.air)F.la=F.t;if(F.phase!=='cruise'||!F.air||F.y>W.deck||F.t-(F.la||0)<32||radioT>0||ASK||F.job.quick||F.climb||!topSide())return;once('topside',()=>radio(line('top').replace('{a}',(Math.ceil(((W.deck+110-RW.y)*3.281+mix(PL[W.from].alt,PL[W.to].alt,cl(-F.z/W.L,0,1)))/500)*500).toLocaleString('en-US'))))}
function extraTick(dt){if(F.duty){dutyTick(dt);return oceanTick(dt)}if(F.job.ski){if(mode==='fly')skiInit();return}if(F.job.jump){oceanTick(dt);topTick();chapSayTick(dt);return jumpTick(dt)}oceanTick(dt);topTick();exTick(dt);rideTick(dt);chapTick(dt);chaseTick(dt);wingTick(dt);callTick(dt)}
