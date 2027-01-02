/* ===== Kyle wants to step off a moving airplane onto Thomas's moving boat. you fly it down low, he picks the moment (you do) =====
   the boat runs a big lazy circle on open water. everything is set up on the first tick, so Start over and Restart just work */
const JMP={R:420,v:13,low:28,deck:2.2,wide:9,pay:6000,first:2000};
const jumpJob=()=>({leg:19,dir:1,jump:1,free:1,air:1,rev:0,reg:1,fish:'grouper',lb:0,mod:'',pay:0,wx:'clear',t0:2.4,t1:2.6,seed:rnd(99)});
const jumpRow=()=>`<button class="row_ sm" data-jump="1"><i>🪂</i><span class="mid"><b>Kyle's big jump</b><small>Off your wing, onto Thomas's boat. Fly it really low</small></span><strong>${money(JMP.pay)}</strong></button>`;
/* where the boat is, t seconds from the start of the run */
function jumpBoat(J,t){const w=JMP.v/JMP.R,a=J.a0+w*t;return{x:J.cx+Math.cos(a)*JMP.R,z:J.cz+Math.sin(a)*JMP.R,ps:Math.atan2(-Math.sin(a),-Math.cos(a))}}
/* a spot, measured along the boat and across it */
const jumpRel=(b,x,z)=>{const s=Math.sin(b.ps),c=-Math.cos(b.ps),dx=x-b.x,dz=z-b.z;return[dx*s+dz*c,dz*s-dx*c]};
const jumpOn=(al,ac)=>Math.abs(al)<13&&Math.abs(ac)<JMP.wide;
function jumpInit(){const J=F.jm={cx:0,cz:-W.L*.4,a0:0,t:0,tries:0,out:0,said:{},k:null,res:null,at:0};F.job.buddy=false;
 const b=jumpBoat(J,0),f=[Math.sin(b.ps),-Math.cos(b.ps)];Object.assign(F,{x:b.x-f[0]*620,z:b.z-f[1]*620,y:70,ps:b.ps,V:F.p.vs*1.5,air:true,phase:'cruise',rpm:.7,flap:0,flapA:0,done:0,wk:null});Object.assign(F,axes(F.ps,0,0));F.d=F.f.slice();syncAng();Object.assign(In,{x:0,y:0,thr:.6,flap:0,brake:0});cam=null;F.cf=null;boatMeshes();stream(F.x,F.z,99)}
/* the same wake she leaves on the boat runs */
function jumpWake(J,dt){const w=J.w||(J.w={v:26,air:0});Object.assign(w,jumpBoat(J,J.t));w.t=J.t;wakeTick(w,dt)}
/* let go now and where does he come down? same sums as the real fall */
function jumpStart_(J){const o=wingAt(1,1),a=axes(F.ps,0,0),v=F.V*.75;return{x:F.x+a.r[0]*o[0]-a.f[0]*o[2],y:F.y+o[1],z:F.z+a.r[2]*o[0]-a.f[2]*o[2],vx:Math.sin(F.ps)*v,vy:Math.min(2,F.f[1]*F.V*.4)+1,vz:-Math.cos(F.ps)*v}}
function jumpStep(k,dt){k.vy-=9.8*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;k.z+=k.vz*dt;k.vx*=1-.25*dt;k.vz*=1-.25*dt}
function jumpGuess(J){const k=jumpStart_(J);let t=0;while(t<5&&!(k.vy<0&&k.y<=JMP.deck)){jumpStep(k,1/30);t+=1/30}return jumpRel(jumpBoat(J,J.t+t),k.x,k.z)}
function jumpBtn(){let e=$('#jmp');if(e)return e;e=document.createElement('button');e.id='jmp';e.style.cssText='position:absolute;left:calc(env(safe-area-inset-left) + 104px);bottom:calc(env(safe-area-inset-bottom) + 18px);z-index:6;min-width:132px;height:72px;border-radius:18px;border:3px solid #fff8;font:800 17px/1.2 system-ui;color:#04263a;touch-action:none';
 e.addEventListener('pointerdown',v=>{v.preventDefault();v.stopPropagation();jumpGo()});$('#ui').appendChild(e);return e}
function jumpTick(dt){if(!F.jm)jumpInit();const J=F.jm;if(mode!=='fly'||F.done)return;J.t+=dt;jumpWake(J,dt);const b=jumpBoat(J,J.t),d=Math.hypot(F.x-b.x,F.z-b.z);
 const say=(k,t,who,sec=4)=>{if(!J.said[k]){J.said[k]=1;chapSay(t,who,sec)}};
 if(!J.tries){if(J.t>1)say('a',"New plan. I climb out on the wing and jump onto Thomas's boat.",'Kyle');if(J.t>6)say('b',"That is not a plan. That is a news story.",'Matt');if(J.t>11)say('c',"Bring him down low, mon. I put out a cushion. No worries.",'Thomas',5)}
 if(J.out||d<700&&F.y<90){J.out=Math.min(1,J.out+dt/2.5);F.wk={side:1,k:J.out,face:Math.PI};if(J.out>=1&&!J.tries)say('d',"I am on the wing. It is windy out here. Why is it so windy?",'Kyle')}
 const e=jumpBtn();e.hidden=!(J.out>=1&&d<350);if(e.hidden)return;const high=F.y>JMP.low,good=!high&&jumpOn(...jumpGuess(J)),txt_=high?'Too high<br><small>get under 90 ft</small>':good?'JUMP NOW!':'Kyle: jump<br><small>line him up</small>';
 if(e.dataset.s!==txt_){e.dataset.s=txt_;e.innerHTML=txt_;e.style.background=high?'#b9c7cc':good?'#58e08a':'#ffc845'}
 if(good)say('g'+J.tries,"NOW, mon! Send him!",'Thomas',1.4)}
function jumpGo(){const J=F&&F.jm;if(!J||mode!=='fly'||F.done||J.out<1||J.k)return;if(F.y>JMP.low+12){chapSay("From up there? He is brave, not a bird. Lower, mon.",'Thomas',3);return}
 J.k=jumpStart_(J);J.res=null;J.at=0;J.pf=[Math.sin(F.ps),-Math.cos(F.ps)];J.pv=F.V;mode='jump';stick=null;look=null;F.wk=null;$('#stick').style.display='none';$('#ui').hidden=true;$('#toasts').replaceChildren();$('#radio').classList.remove('on');document.body.className='';chapSay(pick(["COWABUNGAAAA!","TELL MY COOLER I LOVE IT!","FOR THE GRAM!","I REGRET SOME OF THIS!"]),'Kyle',2);beep(700,.9,.12,'sine',0,260)}
/* he is in the air. the airplane flies itself for a moment */
const JUMPMISS={short:["Too soon, mon! You jumped in my wake.","He is behind the boat. Way behind. I will go get him."],long:["Too late! He landed in front. I almost ran him over.","Overshot, mon. Let go a little sooner."],wide:["Wide! Line up right over me.","That was a lovely jump into a different part of the ocean."]};
function jumpFall(dt){const J=F.jm;if(!J||!J.k)return;J.t+=dt;F.t+=dt;jumpWake(J,dt);const b=jumpBoat(J,J.t),k=J.k;
 F.x+=J.pf[0]*J.pv*dt;F.z+=J.pf[1]*J.pv*dt;F.y+=Math.max(0,55-F.y)*dt*.6;F.air=true;Object.assign(F,axes(F.ps,.06,0));stream(F.x,F.z,2);
 if(!J.res){jumpStep(k,dt);const[al,ac]=jumpRel(b,k.x,k.z);
  if(k.vy<0&&k.y<=JMP.deck&&k.y>0&&jumpOn(al,ac)){J.res='deck';burstN(.1,.5,700,'lowpass');chime();chapSay(J.tries?"HE IS ON THE BOAT! Finally, mon!":"ON THE FIRST TRY! No worries, mon!",'Thomas',3.5)}
  else if(k.y<=0){k.y=0;J.res='wet';J.tries++;flash=.25;burstN(.7,.4,500,'lowpass');const w=Math.abs(ac)>=JMP.wide?'wide':al<0?'short':'long';chapSay(JUMPMISS[w][J.tries%2],'Thomas',3.6)}}
 else{J.at+=dt;
  if(J.res==='wet'){if(J.at>1.5&&!J.said['m'+J.tries]){J.said['m'+J.tries]=1;chapSay(pick(["He's fine. He's always fine.","Kyle. KYLE. You still have the good sunglasses on.","I am not telling Mom about this one either.","Swim, Kyle. Think about what you did."]),'Matt',2.6)}if(J.at>4.2)return jumpBack()}
  else if(J.at>3.2&&!J.card){J.card=1;jumpCard()}}
 /* keep him and the boat in the same picture on the way down */
 const s=[Math.cos(b.ps),Math.sin(b.ps)],f=[Math.sin(b.ps),-Math.cos(b.ps)];
 if(J.res==='deck')PH={ex:[b.x+s[0]*20-f[0]*9,9,b.z+s[1]*20-f[1]*9],at:[b.x-f[0]*3,3,b.z-f[1]*3],fov:1.05};
 else if(J.res==='wet')PH={ex:[k.x+s[0]*30-f[0]*9,8,k.z+s[1]*30-f[1]*9],at:[k.x,2,k.z],fov:1.05};
 else{const m=[(k.x+b.x)/2,(k.y+2)/2+1,(k.z+b.z)/2],q=Math.max(30,Math.hypot(k.x-b.x,k.z-b.z)*1.25+16);PH={ex:[m[0]+s[0]*q-f[0]*8,Math.max(7,m[1]*.8+6),m[2]+s[1]*q-f[1]*8],at:m,fov:1.1}}}
/* fished out, dried off and back in his seat. go around */
function jumpBack(){const J=F.jm;J.k=null;J.res=null;J.out=0;PH=null;cam=null;F.cf=null;F.d=F.f.slice();syncAng();mode='fly';$('#ui').hidden=false;const e=$('#jmp');if(e){e.hidden=true;e.dataset.s=''}chapSay(pick(["Again. I nearly had it.","The water is nice, by the way. Again.","That one did not count. Go around."]),'Kyle',3.5)}
function jumpCard(){const J=F.jm,bonus=J.tries?0:JMP.first,tot=JMP.pay+bonus;if(!F.job.test){SAVE.cash+=tot;(SAVE.sd||(SAVE.sd={})).jump=1;store()}const e=$('#jmp');if(e)e.remove();chapSay('');
 card(`<div class="sheet end"><div class="ey">Aboard the No Worries</div><h2 class="grade">KYLE STUCK IT</h2><div class="txtm"><i>🌴</i><div><small>Thomas</small><p>${J.tries?"He got there. The ocean got him first, but he got there.":"Cleanest ting I ever caught, mon, and I catch a lot of tings."}</p></div></div><div class="pays"><div class="rw"><span>The jump</span><b>${money(JMP.pay)}</b></div>${bonus?`<div class="rw"><span>First try</span><b>+${money(bonus)}</b></div>`:`<div class="rw"><span>Splashes on the way</span><b>${J.tries}</b></div>`}</div><button class="go" data-jump="1">Do it again</button><button data-menu="1">Back to the Shack</button></div>`,'mid')}
const jumpAim=()=>{const b=jumpBoat(F.jm,F.jm.t);return{k:'x',x:b.x,z:b.z,y:0,st:{go:'Thomas'}}};
function jumpTip(){const J=F.jm;if(!J)return'';const b=jumpBoat(J,J.t),d=Math.hypot(F.x-b.x,F.z-b.z);return J.out>=1&&d<350?'':d>350?"Catch Thomas's boat. Come in low from behind":F.y>JMP.low?'Lower. Get under 90 feet':'Hold it there while Kyle climbs out'}
function jumpDraw(P){const J=F&&F.jm;if(!J||!F.job.jump||mode==='menu')return;boatMeshes();const b=jumpBoat(J,J.t),f=[Math.sin(b.ps),-Math.cos(b.ps)],y=Math.sin(F.t*2.1)*.07,a=axes(b.ps,Math.min(.06,.03),0);put(P,meshes.tbhull,basis(a.r,a.u,a.f,[b.x,y+.12,b.z],1));
 person(P,hostMesh('thomas'),b.x-f[0]*1.1,y+1.8,b.z-f[1]*1.1,b.ps,{arm:1.1,el:.5,arm2:J.res==='deck'?2.6+Math.sin(F.t*7)*.4:1.1,el2:.5});
 if(J.res==='deck')person(P,hostMesh(KY_()),b.x-f[0]*3.9,y+1.8,b.z-f[1]*3.9,b.ps+Math.PI,{arm:2.7+Math.sin(F.t*8)*.4,el:.3,arm2:2.7+Math.cos(F.t*7)*.4,el2:.3});
 else if(J.k){const k=J.k,q=axes(F.t*.5,J.res?0:Math.sin(J.at*3+F.t*3)*1.2,J.res?0:F.t*4);if(!J.res||J.at>.5)person(P,hostMesh(KY_()),0,0,0,0,{M:basis(q.r,q.u,q.f,[k.x,J.res?-.7+Math.sin(F.t*4)*.1:k.y,k.z],1),arm:2.6+Math.sin(F.t*12)*.5,arm2:2.6+Math.cos(F.t*11)*.5,el:.3})}}
/* the wake, and the splash if he misses */
function jumpSprites(spr,amb){const J=F&&F.jm;if(!J||!F.job.jump||mode==='menu')return;
 boatSprites(spr,amb,J.w);
 if(J.res==='wet'&&J.at<1.6)for(let i=0;i<30;i++){const a=i*2.4,d=(1+J.at*7)*(.3+hs(i,3));spr(J.k.x+Math.cos(a)*d,Math.max(.2,J.at*(9+hs(i,5)*9)-J.at*J.at*11),J.k.z+Math.sin(a)*d,.8+hs(i,1),[.95,.98,1,.8*(1-J.at/1.6)])}}
