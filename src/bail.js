/* ===== Kyle leaves the airplane: a jump for treasure, or a wing stunt that runs out of wing ===== */
LOOK.kyle_sc={...LOOK.kyle,scuba:1,cap:null,shades:0,shirt:[.07,.08,.10],pants:[.07,.08,.10],shoe:[.07,.08,.10],flippers:[1,.78,.08]};
const BAILS={36:{run:'city',wait:7},37:{run:'duck',wait:12}};
function bailTry(){const c=BAILS[F.job.leg];if(!c||!F.job.story||!F.rq||F.rq.done!==1||mode!=='fly'||!F.air)return;F.bt=F.bt||F.t;if(F.t-F.bt<c.wait||F.y<25||height(F.x,F.z)>-1)return;bailStart(c.run)}
function bailStart(run){const f=[Math.sin(F.ps),-Math.cos(F.ps)];wingOff();F.wg={st:3};F.bail={run,t:0,f,v:Math.min(34,Math.max(20,F.v||28)),side:1,y0:F.y};if(!F.job.test){SAVE.resc=run;store()}
 mode='bail';stick=null;look=null;In.thr=0;$('#ui').hidden=true;$('#toasts').replaceChildren();$('#radio').classList.remove('on');document.body.className='';
 chapSay(run==='city'?"Is that GOLD down there? Hold my hat.":"Heading home? One more shot. I'm going out on the wing.",'Kyle',3)}
function bailTick(dt){const g=F.bail;if(!g)return;g.t+=dt;F.t+=dt;const t=g.t,duck=g.run==='duck',go=duck?3.4:2.2;
 F.x+=g.f[0]*g.v*dt;F.z+=g.f[1]*g.v*dt;F.air=true;Object.assign(F,axes(F.ps,0,duck&&t<go?Math.sin(t*7)*.05*(t/go):0));stream(F.x,F.z,2);
 F.wk=duck&&t<go?{side:g.side,k:cl(t/2,0,1),face:Math.PI}:null;
 if(!g.k&&t>=go){const a=axes(F.ps,0,0),o=duck?wingAt(1,g.side):[g.side*1.4,.4,0];g.k={x:F.x+a.r[0]*o[0]-a.f[0]*o[2],y:F.y+o[1],z:F.z+a.r[2]*o[0]-a.f[2]*o[2],vy:duck?0:4,vx:g.f[0]*g.v*.45+a.r[0]*g.side*5,vz:g.f[1]*g.v*.45+a.r[2]*g.side*5,t:0};
  chapSay(duck?"AAAAAAAA I GOT THE SHOT THOUGH":"CANNONBAAAAALL!",'Kyle',3);beep(duck?900:600,.9,.12,'sine',0,250)}
 if(t>(duck?1.6:.9)&&!g.m1){g.m1=1;chapSay(duck?"Kyle. You have one job. It is SITTING.":"Kyle, NO. Kyle. KYLE!",'Matt',duck?1.8:1.3)}
 const k=g.k;if(k&&!g.sp){k.t+=dt;k.vy-=16*dt;k.x+=k.vx*dt;k.z+=k.vz*dt;k.y+=k.vy*dt;k.vx*=1-.3*dt;k.vz*=1-.3*dt;if(k.y<=0){k.y=0;g.sp=t;flash=.25;burstN(.7,.4,500,'lowpass');chapSay(g.run==='city'?"ARE YOU KIDDING ME. ARE YOU ACTUALLY KIDDING ME.":"...Thomas. You busy? I dropped my Kyle.",'Matt',4)}}
 const s=[-g.f[1],g.f[0]];if(!k){const o=duck?20:16;PH={ex:[F.x+s[0]*o-g.f[0]*8,F.y+5,F.z+s[1]*o-g.f[1]*8],at:[F.x,F.y+1,F.z],fov:1.05}}
 else{if(!g.cam)g.cam=[k.x+s[0]*26-g.f[0]*6,k.z+s[1]*26-g.f[1]*6];PH={ex:[g.cam[0],Math.max(4,k.y*.75+6),g.cam[1]],at:[k.x,k.y+1,k.z],fov:1.0}}
 if(g.sp&&t-g.sp>3.4&&!g.card){g.card=1;chapSay('');card(`<div class="sheet end"><h2 class="grade">${duck?'KYLE OVERBOARD':'KYLE WENT DIVING'}</h2><p>${duck?'He had a great photo and no wing under him. Thomas is warming up the outboards.':'Matt has some thoughts. Thomas is warming up the outboards.'}</p><button class="go" data-boat="${g.run}">Take Thomas's boat and get him</button><button data-menu="1">Back to the Shack</button></div>`,'mid')}}
function bailDraw(P){const g=F&&F.bail;if(!g||mode!=='bail'||!g.k)return;const k=g.k,a=axes(F.t*.5,g.sp?0:Math.sin(k.t*3)*1.3,g.sp?0:k.t*(g.run==='duck'?4:1.2)),age=g.sp?g.t-g.sp:0;
 if(!g.sp||age>.5)person(P,hostMesh(g.run==='city'?'kyle_sc':'kyle'),0,0,0,0,{M:basis(a.r,a.u,a.f,[k.x,g.sp?-.7+Math.sin(g.t*4)*.1:k.y,k.z],1),arm:2.6+Math.sin(g.t*12)*.5,arm2:2.6+Math.cos(g.t*11)*.5,el:.3})}
function bailSprites(spr){const g=F&&F.bail;if(!g||mode!=='bail'||!g.sp)return;const q=g.t-g.sp;if(q>1.6)return;for(let i=0;i<30;i++){const a=i*2.4,d=(1+q*7)*(.3+hs(i,3));spr(g.k.x+Math.cos(a)*d,Math.max(.2,q*(9+hs(i,5)*9)-q*q*11),g.k.z+Math.sin(a)*d,.8+hs(i,1),[.95,.98,1,.8*(1-q/1.6)])}}
