/* ===== Kyle wants to skydive onto Thomas's moving boat: out on the wing at two thousand feet, fall, pull, and fly the chute down =====
   the boat runs a big lazy circle on open water. everything is set up on the first tick, so Start over and Restart just work */
const SKY={R:420,v:8,alt:600,min:457,near:300,late:65,deck:2.2,pay:10000,first:3000};
const jumpJob=()=>({leg:19,dir:1,jump:1,free:1,air:1,rev:0,reg:1,fish:'grouper',lb:0,mod:'',pay:0,wx:'clear',t0:2.4,t1:2.6,seed:rnd(99)});
const jumpRow=()=>`<button class="row_ sm" data-jump="1"><i>🪂</i><span class="mid"><b>Kyle's big jump</b><small>Skydive off your wing and land on Thomas's boat</small></span><strong>${money(SKY.pay)}</strong></button>`;
/* where the boat is, t seconds from the start of the run */
function jumpBoat(J,t){const a=J.a0+SKY.v/SKY.R*t;return{x:J.cx+Math.cos(a)*SKY.R,z:J.cz+Math.sin(a)*SKY.R,ps:Math.atan2(-Math.sin(a),-Math.cos(a))}}
/* a spot, measured along the boat and across it */
const jumpRel=(b,x,z)=>{const s=Math.sin(b.ps),c=-Math.cos(b.ps),dx=x-b.x,dz=z-b.z;return[dx*s+dz*c,dz*s-dx*c]};
const jumpOn=(al,ac)=>Math.abs(al)<12&&Math.abs(ac)<8;
function jumpInit(){const J=F.jm={cx:0,cz:-W.L*.4,a0:0,t:0,tries:0,out:0,said:{},res:null,at:0};
 F.job.buddy=false;jumpPlace(J);boatMeshes();stream(F.x,F.z,99)}
/* the airplane, back behind the boat and pointed at it */
function jumpPlace(J){const b=jumpBoat(J,J.t),f=[Math.sin(b.ps),-Math.cos(b.ps)],back=900;Object.assign(F,{x:b.x-f[0]*back,z:b.z-f[1]*back,y:SKY.alt,ps:b.ps,V:F.p.vs*1.5,air:true,phase:'cruise',rpm:.7,flap:0,flapA:0,done:0,wk:null});Object.assign(F,axes(F.ps,0,0));F.d=F.f.slice();syncAng();Object.assign(In,{x:0,y:0,thr:.6,flap:0,brake:0});cam=null;F.cf=null}
/* the same wake she leaves on the boat runs */
function jumpWake(J,dt){const w=J.w||(J.w={v:26,air:0});Object.assign(w,jumpBoat(J,J.t));w.t=J.t;wakeTick(w,dt)}
function jumpBtn(){let e=$('#jmp');if(e)return e;e=document.createElement('button');e.id='jmp';e.style.cssText='position:absolute;left:calc(env(safe-area-inset-left) + 104px);bottom:calc(env(safe-area-inset-bottom) + 18px);z-index:6;min-width:132px;height:72px;border-radius:18px;border:3px solid #fff8;font:800 17px/1.2 system-ui;color:#04263a;touch-action:none';
 e.addEventListener('pointerdown',v=>{v.preventDefault();v.stopPropagation();jumpGo()});$('#ui').appendChild(e);return e}
function jumpTick(dt){if(!F.jm)jumpInit();const J=F.jm;if(mode!=='fly'||F.done)return;J.t+=dt;jumpWake(J,dt);const b=jumpBoat(J,J.t),d=Math.hypot(F.x-b.x,F.z-b.z);
 const say=(k,t,who,sec=4)=>{if(!J.said[k]){J.said[k]=1;chapSay(t,who,sec)}};
 if(!J.tries){if(J.t>1)say('a',"New plan. I skydive out of this thing and land on Thomas's boat.",'Kyle');if(J.t>6)say('b',"Is that a parachute or your laundry bag?",'Matt');if(J.t>11)say('c',"Drop out of the sky into my boat, mon. I moved the cooler.",'Thomas',5)}
 if(J.out||d<900&&F.y>SKY.min){J.out=Math.min(1,J.out+dt/2.5);F.wk={side:1,k:J.out,face:Math.PI};if(J.out>=1&&!J.tries)say('d',"I am on the wing. It is windy out here. Why is it so windy?",'Kyle')}
 const e=jumpBtn();e.hidden=!(J.out>=1&&d<SKY.near);if(e.hidden)return;const low=F.y<SKY.min,t=low?'Too low<br><small>climb to 1,500 ft</small>':'JUMP!<br><small>Kyle is ready</small>';if(e.dataset.s!==t){e.dataset.s=t;e.innerHTML=t;e.style.background=low?'#b9c7cc':'#58e08a'}}
function jumpGo(){const J=F&&F.jm;if(!J||mode!=='fly'||F.done||J.out<1||J.sk)return;if(F.y<SKY.min){chapSay("That is not skydiving, that is falling. Take him up.",'Thomas',3);return}
 const o=wingAt(1,1),a=axes(F.ps,0,0),v=F.V*.5,pf=[Math.sin(F.ps),-Math.cos(F.ps)];
 J.sk={x:F.x+a.r[0]*o[0]-a.f[0]*o[2],y:F.y+o[1],z:F.z+a.r[2]*o[0]-a.f[2]*o[2],vx:pf[0]*v,vy:0,vz:pf[1]*v,ps:F.ps,st:'free',t:0,open:0,sx:0,sy:0,pf,pv:F.V};
 J.res=null;J.at=0;J.card=0;J.snap=0;F.photo=null;mode='sky';stick=null;look=null;F.wk=null;$('#stick').style.display='none';$('#ui').hidden=true;$('#toasts').replaceChildren();$('#radio').classList.remove('on');document.body.className='';const e=$('#jmp');if(e)e.remove();skyUI();
 chapSay(pick(["GERONIMOOOO!","SEE YOU AT THE BOAT!","I CAN SEE MY COOLER FROM HERE!"]),'Kyle',2.5);beep(700,.9,.12,'sine',0,260)}
function jumpCard(){const J=F.jm,bonus=J.tries?0:SKY.first,tot=SKY.pay+bonus;if(!F.job.test){SAVE.cash+=tot;(SAVE.sd||(SAVE.sd={})).sky=1;store()}for(const k of['#jmp','#sky']){const e=$(k);if(e)e.remove()}chapSay('');
 card(`<div class="sheet end"><div class="ey">Aboard the No Worries</div><h2 class="grade">KYLE DROPPED IN</h2><div class="txtm"><i>🌴</i><div><small>Thomas</small><p>${J.tries?"He came down in the right boat. Eventually.":"Out of the sky and into my boat. I am keeping him, mon."}</p></div></div>${F.photo?`<figure class="pola" style="max-width:236px"><img alt="Kyle's selfie under the parachute" src="${F.photo}"><figcaption>Me, up here. Matt, way back there.</figcaption></figure><button class="lk" data-pic="kyle">Save this photo</button>`:''}<div class="pays"><div class="rw"><span>The jump</span><b>${money(SKY.pay)}</b></div>${bonus?`<div class="rw"><span>First try</span><b>+${money(bonus)}</b></div>`:`<div class="rw"><span>Splashes on the way</span><b>${J.tries}</b></div>`}</div><button class="go" data-jump="1">Do it again</button><button data-menu="1">Back to the Shack</button></div>`,'mid')}
const jumpAim=()=>{const b=jumpBoat(F.jm,F.jm.t);return{k:'x',x:b.x,z:b.z,y:0,st:{go:'Thomas'}}};
function jumpTip(){const J=F.jm;if(!J)return'';const b=jumpBoat(J,J.t),d=Math.hypot(F.x-b.x,F.z-b.z);return d>SKY.near?'Fly out over the boat':F.y<SKY.min?'Climb above 1,500 feet':J.out<1?'Hold it there while Kyle climbs out':''}
function jumpDraw(P){const J=F&&F.jm;if(!J||!F.job.jump||mode==='menu')return;boatMeshes();if(J.sk)skyDraw(P,J);const b=jumpBoat(J,J.t),f=[Math.sin(b.ps),-Math.cos(b.ps)],y=Math.sin(F.t*2.1)*.07,a=axes(b.ps,Math.min(.06,.03),0);put(P,meshes.tbhull,basis(a.r,a.u,a.f,[b.x,y+.12,b.z],1));
 person(P,hostMesh('thomas'),b.x-f[0]*1.1,y+1.8,b.z-f[1]*1.1,b.ps,{arm:1.1,el:.5,arm2:J.res==='deck'?2.6+Math.sin(F.t*7)*.4:1.1,el2:.5});
 if(J.res==='deck')worn(P,b.x-f[0]*3.9,y+1.8,b.z-f[1]*3.9,b.ps+Math.PI,{arm:2.7+Math.sin(F.t*8)*.4,el:.3,arm2:2.7+Math.cos(F.t*7)*.4,el2:.3});}
/* the wake, and the splash if he misses */
function jumpSprites(spr,amb){const J=F&&F.jm;if(!J||!F.job.jump||mode==='menu')return;
 boatSprites(spr,amb,J.w);
 const k=J.sk;if(J.res==='wet'&&J.at<1.6&&k)for(let i=0;i<30;i++){const a=i*2.4,d=(1+J.at*7)*(.3+hs(i,3));spr(k.x+Math.cos(a)*d,Math.max(.2,J.at*(9+hs(i,5)*9)-J.at*J.at*11),k.z+Math.sin(a)*d,.8+hs(i,1),[.95,.98,1,.8*(1-J.at/1.6)])}}
/* ----- in the air: the screen, the fall and the chute ----- */
function skyUI(){const old=$('#sky');if(old)old.remove();const d=document.createElement('div');d.id='sky';d.style.cssText='position:fixed;inset:0;z-index:5;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;font:600 14px system-ui';const box='background:#062a3acc;border:1px solid #2b6f80;border-radius:16px;';
 d.innerHTML=`<div style="position:absolute;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 12px);display:flex;gap:8px;align-items:center"><div style="${box}padding:8px 12px;min-width:74px">Height<br><b id="skH" style="font-size:20px"></b></div><div style="${box}padding:8px 12px;display:flex;gap:10px;align-items:center"><span id="skA" style="display:inline-block;color:#ffc845;font-size:20px">▲</span><span id="skD" style="white-space:nowrap"></span></div><button id="skC" aria-label="Take a photo" style="${box}margin-left:auto;width:44px;height:44px;color:#fff;font-size:18px">📷</button><button id="skX" aria-label="Leave" style="${box}width:44px;height:44px;color:#fff;font-size:18px">✕</button></div>
 <div id="skT" style="position:absolute;left:14px;right:14px;bottom:calc(env(safe-area-inset-bottom) + 116px);text-align:center;text-shadow:0 1px 4px #000"></div>
 <button id="skB" style="position:absolute;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 24px);min-width:180px;height:80px;border-radius:20px;border:3px solid #fff8;font:800 18px/1.2 system-ui;color:#04263a;touch-action:none"></button>`;
 document.body.appendChild(d);let pid=null,px=0,py=0;const S=()=>F.jm&&F.jm.sk;
 d.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target.closest('button')||pid!==null)return;pid=e.pointerId;px=e.clientX;py=e.clientY;try{d.setPointerCapture(pid)}catch(_){}});
 d.addEventListener('pointermove',e=>{if(e.pointerId===pid&&S()){S().sx=cl((e.clientX-px)/70,-1,1);S().sy=cl((e.clientY-py)/70,-1,1)}});const up=e=>{if(e.pointerId===pid){pid=null;if(S())S().sx=S().sy=0}};d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);d.addEventListener('contextmenu',e=>e.preventDefault());
 d.querySelector('#skB').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();skyPull()});
 d.drop=()=>{pid=null;if(S())S().sx=S().sy=0};d.querySelector('#skC').onclick=sideSnap;d.querySelector('#skX').onclick=()=>{chapClean();loaded='';tab='fly';fv='home';menu()}}
/* where he is, for the camera */
function skyKyleAt(J){const q=J.sk;if(J.res==='deck'){const b=jumpBoat(J,J.t);return[b.x-Math.sin(b.ps)*3.9,2.9,b.z+Math.cos(b.ps)*3.9]}return J.res==='wet'?[q.x,.5,q.z]:[q.x,q.y+1.2,q.z]}
function skyPull(){const J=F&&F.jm,q=J&&J.sk;if(!q||mode!=='sky'||q.st!=='free'||J.res)return;if(q.y<SKY.late){chapSay("TOO LOW! TOO LOW!",'Matt',2);return}
 q.st='chute';q.ot=0;burstN(.35,.35,700,'lowpass');chapSay(pick(["IT OPENED! I mean, obviously it opened.","Oh, this is lovely. I can see everything.","Chute's out. Nobody panic. Especially me."]),'Kyle',3)}
const SKYMISS={none:["The chute works better open, mon.","Did you forget something? Pull the ting!"],short:["Short! He landed in my wake.","Not enough, mon. He came down behind me."],long:["Long! He floated right past me.","Too far. Pull down and slow him up."],wide:["So close. Steer him right over me.","Wide one, mon. Line up behind the boat."]};
function skyTick(dt){const J=F&&F.jm,q=J&&J.sk;if(!q)return;J.t+=dt;q.t+=dt;F.t+=dt;jumpWake(J,dt);const b=jumpBoat(J,J.t);
 const kx=K.arrowleft||K.a?-1:K.arrowright||K.d?1:0,ky=K.arrowup||K.w?-1:K.arrowdown||K.s?1:0,sx=J.res?0:kx||q.sx,sy=J.res?0:ky||q.sy,dx=b.x-q.x,dz=b.z-q.z,hd=Math.hypot(dx,dz);
 if(!J.res){
  if(q.st==='free'){q.vy=Math.max(-45,q.vy-9.8*dt);
   /* he faces the boat, so pushing up always means toward it */
   if(hd>25)q.ps=wrapA(q.ps+wrapA(Math.atan2(dx,-dz)-q.ps)*Math.min(1,dt*2));const h=[Math.sin(q.ps),-Math.cos(q.ps)],tx=(-h[0]*sy-h[1]*sx)*22,tz=(-h[1]*sy+h[0]*sx)*22,k=Math.min(1,dt*1.2);q.vx+=(tx-q.vx)*k;q.vz+=(tz-q.vz)*k;
   if(q.y<330&&!J.said.pull){J.said.pull=1;chapSay("Pull it now, mon! PULL!",'Thomas',2.5);beep(880,.25,.14,'square',0,880)}}
  else{q.ot+=dt;q.open=Math.min(1,q.ot/1.1);q.ps=wrapA(q.ps+sx*.9*dt*q.open);const br=cl(sy,0,1),sp=13-8*br,h=[Math.sin(q.ps),-Math.cos(q.ps)],k=Math.min(1,dt*1.6);q.vx+=(h[0]*sp-q.vx)*k;q.vz+=(h[1]*sp-q.vz)*k;q.vy+=(-6-1.5*br-q.vy)*Math.min(1,dt*2.4);
   if(!q.snapped&&q.open>=1&&q.y>45){if(q.ot>2.2&&!q.posed){q.posed=1;chapSay("Hang on. Selfie.",'Kyle',1.6)}if(q.ot>3.4){q.snapped=q.ot;skySelfie(J,q)}}
   if(q.snapped&&q.ot>q.snapped+1.6&&!J.said.selfie){J.said.selfie=1;chapSay("Did you just take a selfie? FLY THE PARACHUTE.",'Matt',2.8)}
   if(q.snapped&&q.ot>q.snapped+4.5){const e=$('#skP');if(e)e.remove()}
   if(q.y<60&&hd<70&&!J.said['e'+J.tries]){J.said['e'+J.tries]=1;chapSay("Easy... easy... come to Thomas.",'Thomas',2.5)}}
  q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;
  const[al,ac]=jumpRel(b,q.x,q.z);
  if(q.y<=SKY.deck&&q.y>-1&&q.st==='chute'&&q.open>=1&&Math.abs(al)<12&&Math.abs(ac)<8){J.res='deck';q.y=SKY.deck;chime();burstN(.1,.4,700,'lowpass');chapSay(J.tries?"HE IS ON THE BOAT! Finally, mon!":"ON THE FIRST TRY! Did you see that!",'Thomas',3.5)}
  else if(q.y<=0){q.y=0;J.res='wet';J.tries++;flash=.25;burstN(.7,.4,500,'lowpass');const w=q.st!=='chute'||q.open<1?'none':Math.abs(ac)>=8?'wide':al<0?'short':'long';chapSay(SKYMISS[w][J.tries%2],'Thomas',3.6)}}
 else{J.at+=dt;
  if(J.res==='wet'){if(J.at>1.5&&!J.said['s'+J.tries]){J.said['s'+J.tries]=1;chapSay(pick(["He's fine. He's always fine.","Kyle. That is not the boat.","Did the sunglasses make it? Asking for me.","Swim, Kyle. Think about what you did."]),'Matt',2.6)}if(J.at>4.2)return skyBack()}
  else if(J.at>3&&!J.card){J.card=1;jumpCard();return}}
 /* the airplane carries on for a moment, then the world follows Kyle */
 const gone=q.t>1.6;if(!gone){F.x+=q.pf[0]*q.pv*dt;F.z+=q.pf[1]*q.pv*dt}else{F.x=q.x;F.z=q.z;F.y=q.y;F.rpm=0;F.V=16}F.air=true;stream(F.x,F.z,2);
 skyCam(J,q,b,gone);skyHud(J,q,b)}
function skyCam(J,q,b,gone){const h=[Math.sin(q.ps),-Math.cos(q.ps)],s=[Math.cos(b.ps),Math.sin(b.ps)],f=[Math.sin(b.ps),-Math.cos(b.ps)];
 if(J.res==='deck')PH={ex:[b.x+s[0]*20-f[0]*9,9,b.z+s[1]*20-f[1]*9],at:[b.x-f[0]*3,3,b.z-f[1]*3],fov:1.05};
 else if(J.res==='wet')PH={ex:[q.x+s[0]*24-f[0]*9,8,q.z+s[1]*24-f[1]*9],at:[q.x,2,q.z],fov:1.05};
 else{const ahead=(b.x-q.x)*h[0]+(b.z-q.z)*h[1],chute=q.st==='chute',
   /* falling: look past him at the boat. under the chute: sit just above him and look under his feet for the boat and the canopy never hides it */
   want=chute?cl(Math.atan2(q.y,Math.max(ahead,q.y*.5,8))*.65,.2,.75):cl(Math.atan2(q.y,Math.max(ahead,q.y*.35,1)),.35,1.2);q.pitch=q.pitch==null?want:q.pitch+(want-q.pitch)*.12;
  const c=Math.cos(q.pitch),n=Math.sin(q.pitch),ex=chute?[q.x-h[0]*17,q.y+7.5,q.z-h[1]*17]:[q.x-h[0]*(c*12-n*2.8),q.y+.5+n*12+c*2.8,q.z-h[1]*(c*12-n*2.8)];ex[1]=Math.max(3,ex[1]);PH={ex,at:[ex[0]+h[0]*c*60,ex[1]-n*60,ex[2]+h[1]*c*60],fov:chute?1.18:1.1}}
 if(gone)PH.noPlane=1}
function skyHud(J,q,b){if(!$('#skB'))return;const ft=Math.max(0,Math.round(q.y*3.281/10)*10),d=Math.hypot(b.x-q.x,b.z-q.z);put_('#skH',ft.toLocaleString()+' ft');put_('#skD','Thomas '+Math.round(d*3.281/10)*10+' ft');$('#skA').style.transform=`rotate(${Math.atan2(b.x-q.x,-(b.z-q.z))-q.ps}rad)`;
 const btn=$('#skB'),free=q.st==='free';btn.hidden=!free||!!J.res;if(free&&!J.res){const t=q.y<SKY.late?'TOO LATE':q.y<330?'PULL NOW!':'Open chute';if(btn.dataset.s!==t){btn.dataset.s=t;btn.textContent=t;btn.style.background=q.y<SKY.late?'#b9c7cc':q.y<330?'#58e08a':'#ffc845'}}
 put_('#skT',J.res?'':free?'Drag to fall toward the boat. Open under 1,000 ft':'Drag left or right to steer. Pull down to slow up')}
/* fished out, dried off, and back up he goes */
function skyBack(){const J=F.jm;J.sk=null;J.res=null;J.out=0;J.lt=null;PH=null;const e=$('#sky');if(e)e.remove();jumpPlace(J);stream(F.x,F.z,99);mode='fly';$('#ui').hidden=false;chapSay(pick(["Again. I nearly had it.","Same again, but with more boat.","That one did not count. Take me up."]),'Kyle',3.5)}
const J_LINE=.013;
function chuteMesh(){if(meshes.jchute)return;const M=MB(),C=[[.96,.30,.22],[1,.82,.18],[.16,.68,.62]],N=9,pt=(i,z)=>{const x=(i-N/2)*.95;return[x,-Math.pow(x/4.3,2)*1.5+(z?-.18:.12),z?1.1:-1.1]};
 for(let i=0;i<N;i++){const A=pt(i,0),B=pt(i+1,0),D=pt(i,1),E=pt(i+1,1),c=C[i%3];M.quad(A,B,E,D,c);M.quad(A,D,E,B,sh(c,.75))}
 for(const i of[0,3,6,9])for(const z of[0,1])M.bar(pt(i,z),[i<5?-.25:.25,-4.6,0],J_LINE,[.12,.12,.14]);meshes.jchute=mesh(M.o)}
function skyDraw(P,J){const q=J.sk;if(!q||mode!=='sky'&&mode!=='end')return;chuteMesh();const a=axes(q.ps,0,0),ky=hostMesh(KY_()),h=a.f;
 if(J.res==='deck')return;
 if(J.res==='wet'){const c=axes(q.ps,0,.06*Math.sin(F.t*2));if(q.st==='chute')put(P,meshes.jchute,basis(c.r,c.u,c.f,[q.x-h[0]*4,1.75+Math.sin(F.t*1.7)*.08,q.z-h[2]*4],1));if(J.at>.5)worn(P,q.x,-.7+Math.sin(F.t*4)*.1,q.z,q.ps,{arm:2.6+Math.sin(F.t*12)*.5,arm2:2.6+Math.cos(F.t*11)*.5,el:.3});return}
 if(q.st==='free'){const w=Math.sin(F.t*9)*.06,m=basis(a.r,h,[0,-1,0],[q.x-h[0]*.9,q.y+.5,q.z-h[2]*.9],1.25);person(P,ky,0,0,0,0,{M:m,arm:.5+w,el:1.1,arm2:.5-w,el2:1.1,out:1.5,out2:1.5});packMesh();put(P,meshes.jpack,m)}
 else{const k=q.open,sw=axes(q.ps,0,J.snap?0:-q.sx*.22);worn(P,q.x,q.y,q.z,q.ps,J.snap?{arm:2.75,el:.25,arm2:1.75,el2:.15,out:.35,out2:.3}:{arm:2.75,el:.25,arm2:2.75,el2:.25,out:.35,out2:.35,sway:-q.sx*.12},J.snap?'kyle_sf':0);put(P,meshes.jchute,basis(sw.r,sw.u,sw.f,[q.x,q.y+2.2+3.6*k,q.z],.35+.65*k))}}
/* ----- the little pack on his back, and the selfie ----- */
function packMesh(){if(meshes.jpack)return;const M=MB(),c=[.93,.40,.10],dk=[.70,.24,.08],k=[.06,.06,.07];
 M.box(0,1.0,.26,.36,.42,.17,c);M.box(0,1.36,.27,.38,.09,.19,dk);M.box(0,1.04,.355,.24,.18,.04,dk);
 for(const s of[-1,1]){M.bar([s*.13,1.43,.22],[s*.14,1.52,0],.022,k);M.bar([s*.14,1.52,0],[s*.13,1.42,-.18],.022,k);M.bar([s*.13,1.42,-.18],[s*.14,1.02,-.215],.022,k)}M.bar([-.135,1.22,-.215],[.135,1.22,-.215],.018,k);meshes.jpack=mesh(M.o)}
LOOK.kyle_sf={...LOOK.kyle,grin:1};
function worn(P,x,y,z,ps,o={},look){const h=hostMesh(look||KY_()),A=axes(ps,o.lean||0,o.sway||0),m=basis(A.r,A.u,A.f,[x,y,z],h.tall||1);person(P,h,0,0,0,0,{...o,M:m});packMesh();put(P,meshes.jpack,m)}
/* he holds the phone out in front. the airplane is put where it makes the picture, way back over his shoulder, for that one frame */
function skySelfie(J,q){const h=[Math.sin(q.ps),-Math.cos(q.ps)],face=[q.x,q.y+1.72,q.z],ex=[q.x+h[0]*1.75,face[1]-.3,q.z+h[1]*1.75],side=[-h[1],h[0]],
 /* screen right is to his left. he sits left of middle so there is room for the airplane */
 at=[face[0]-side[0]*.34,face[1]+.08,face[2]-side[1]*.34],fw=nrm([at[0]-ex[0],at[1]-ex[1],at[2]-ex[2]]),rt=nrm(crs(fw,[0,1,0])),up=crs(rt,fw),d=nrm([0,1,2].map(i=>fw[i]+rt[i]*.55*.52+up[i]*.41*.38)),
 keep={x:F.x,y:F.y,z:F.z,f:F.f,r:F.r,u:F.u,rpm:F.rpm},asp=innerWidth/innerHeight;
 F.x=ex[0]+d[0]*62;F.y=ex[1]+d[1]*62;F.z=ex[2]+d[2]*62;F.rpm=.85;Object.assign(F,axes(Math.atan2(rt[0],-rt[2])+.45,.03,.16));
 J.snap=1;PH={ex,at,fov:2*Math.atan(asp<1.333?.55/asp:.41),close:1};flash=0;draw(0);F.photo=grab(720,540);J.snap=0;Object.assign(F,keep);
 flash=.75;burstN(.05,.3,3800,'highpass');setTimeout(()=>burstN(.05,.2,2600,'highpass'),70);
 const s=$('#sky');if(s){const e=document.createElement('figure');e.id='skP';e.style.cssText='position:absolute;left:14px;top:calc(env(safe-area-inset-top) + 196px);width:156px;margin:0;padding:6px 6px 4px;background:#fff;color:#062a3a;border-radius:6px;transform:rotate(-4deg);box-shadow:0 8px 22px #0007;text-align:center;font:600 12px system-ui;pointer-events:none';e.innerHTML=`<img alt="Kyle's selfie" src="${F.photo}" style="display:block;width:100%;border-radius:3px">Selfie!`;s.appendChild(e)}}
