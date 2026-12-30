/* ===== Coast Guard, part two: fuel, weather, music, and what happens if you do not make it back ===== */
const CGX={/* tank in seconds of cruising, sea size, gold light on the horizon, crosswind at the end */
 last:{cap:338,sea:.88,gold:0,cw:11},drift:{cap:455,sea:.95,gold:0,cw:14},radio:{cap:445,sea:.85,gold:0,cw:12},island:{cap:246,sea:.55,gold:0,cw:14},night:{cap:470,sea:.9,gold:0,cw:13},hurr:{cap:478,sea:1.05,gold:0,cw:16},kyle:{cap:258,sea:1,gold:0,cw:13}};
let DOWN=null;
/* the one you do not pick from a menu */
DUTY.kyle={n:'Go get him',e:'🛟',d:'',pay:1000,leg:9,L:11500,wx:'gale',wm:1,gm:1,t0:4,t1:4.6,hide:1,b:"You're Kyle now. He's in the water and it's getting dark",
 call:"This is Kyle. I'm not really supposed to be flying this thing. His strobe is out there somewhere. Hang on, buddy, I'm coming.",
 q:[{h:'me',go:'the captain',f:.45,x:[200,400],n:1,by:'helo',dr:.7,dark:1}],got:"He's aboard. He's asking if anybody saved the airplane."};
const dutyJobA=dutyJob;
function rescueJob(k){const j=dutyJobA(k);if(k==='kyle'&&DOWN)Object.assign(j,{leg:DOWN.leg,L:DOWN.L,wx:'gale',t0:Math.min(4.5,Math.max(3.6,DOWN.t+.5)),t1:Math.min(5,Math.max(4.2,DOWN.t+1.1)),down:[DOWN.x,DOWN.z]});j.cw=CGX[k].cw;return j}
/* ----- fuel ----- */
const burnAt=t=>.30+.70*Math.pow(cl(t,0,1),1.25),homeNeed=()=>{const d=Math.hypot(F.x,F.z-(W.ap[1].z-90));return(d/(F.p.vmax*.80)*burnAt(.8)+22)/F.duty.cap};
function fuelTick(dt){const D=F.duty;if(!F.air&&F.phase!=='approach'&&F.la==null)return;D.fuel=Math.max(0,D.fuel-dt*burnAt(F.rpm)*(F.e1?.72:1)/D.cap);D.need=F.done?0:homeNeed();if(F.done||F.arr)return;
 const f=D.fuel,n=D.need;if(F.phase==='approach'&&F.z-(W.ap[1].z-90)<900)return;
 if(f<n*1.2&&!D.bingo){D.bingo=1;msg('BINGO FUEL','Just enough to get home');[0,.22,.44].forEach(a=>beep(740,.12,.07,'square',a));cgSay(D.q.some(q=>!q.done)?"Rescue 2305, you're at bingo fuel. Turn for home now, or stay and maybe don't make it. Your call.":'Bingo fuel. Come straight home, no sightseeing.')}
 else if(D.bingo&&f<n*.84&&!D.past){D.past=1;msg('NOT ENOUGH TO GET HOME','Ease the power back and pray for a tailwind');cgSay(D.q.some(q=>!q.done)?"You don't have the fuel to get back anymore. We're sending everybody we've got.":"It's going to be close. Pull the power back and stretch it.")}
 if(f<.07&&F.eng!=='dead'){once('fcough',()=>{burstN(.18,.3,300);beep(180,.3,.06,'sawtooth',0,70);F.rpm*=.35},2.6)}
 if(f<=0&&F.eng!=='dead'&&F.air){F.eng='dead';msg('OUT OF FUEL','Set it down as soft as you can');cgSay(height(F.x,F.z)<0?"We see you losing altitude. Put it down flat, into the swells. We know where you are.":"Both engines are out. Find something flat.");burstN(.9,.4,200)}}
function fuelHud(){const e=$('#fuel'),D=F&&F.duty,on=!!D&&mode==='fly'&&!F.down;e.style.display=on?'':'none';if(!on)return;const f=Math.round(D.fuel*100);put_('#fuel b',f+'%');const i=$('#fuel i'),u=$('#fuel u');i.style.width=f+'%';const n=cl((D.need||0)*100,0,100);u.style.left=n+'%';u.style.display=F.air&&F.phase!=='approach'?'':'none';e.className='g fl'+(D.past||f<9?' red':D.bingo?' amb':'')}
/* ----- hitting the tops of the waves ----- */
function waveTick(dt){if(!F.air||F.done||SEA.k<.05)return;const c=seaY(F.x,F.z)+gearH()*.62;if(F.y>c+7||height(F.x,F.z)>-1)return;if(F.y<c+5&&c>2)once('wv',()=>msg('Watch the waves','Pull up'),9);if(F.y>c)return;if(rogueH(F.x,F.z)>7&&!F.duty.lock)return crash('The rogue wave took the airplane.');
 if(F.eng==='dead'||F.V<F.p.vs*1.08||F.vsi<-11)return crash(F.eng==='dead'?'Out of fuel, and out of sky.':'A wave reached up and got you.');
 F.y=c+.3;F.d=nrm([F.d[0],Math.max(F.d[1],.10),F.d[2]]);F.V*=1-dt*.9;for(let k=0;k<5;k++)add(F.x+(Math.random()-.5)*5,c-.6,F.z+(Math.random()-.5)*5,(Math.random()-.5)*9,5+Math.random()*7,(Math.random()-.5)*9,[.85,.93,.97,.55],1.2,1.1,9,2.6);
 once('slap',()=>{F.dmg=Math.min(1,F.dmg+.09);burstN(.35,.5,700);F.cld=1;msg('That was a wave','Pull up')},.8);if(F.dmg>=1)crash('A wave reached up and got you.')}
/* ----- going down ----- */
function dutyDown(why){if(!F.duty||F.down)return false;if(height(F.x,F.z)>-.6||onRunway(F.x,F.z))return false;const hi=F.y>45;F.done=2;F.crashed=why;F.endT=0;F.task=null;closeAsk();F.down={t:0,x:F.x,z:F.z,ps:F.ps,v:hi?0:Math.min(26,F.V*.5),hi,b:Math.random()*6,ln:-1,hb:0};F.air=false;F.th=F.ph=0;F.rpm=0;F.gr=F.gd=0;F.eng='dead';flash=0;
 DOWN={leg:W.i,L:W.L,x:F.x,z:F.z,wx:W.wxk,t:mix(W.t0,W.t1,cl(-F.z/W.L,0,1)),k:F.duty.k,ppl:F.duty.ppl,packs:F.duty.packs,why};
 document.body.classList.add('down');$('#msg').classList.remove('on');$('#radio').classList.remove('on');radioT=0;burstN(1.4,.75,420);burstN(.5,.6,1600);beep(70,1.1,.3,'sine',0,30);
 for(let k=0;k<90;k++){const a=Math.random()*6.283,s=Math.random();add(F.x+Math.cos(a)*3,seaY(F.x,F.z)+.5,F.z+Math.sin(a)*3,Math.cos(a)*(4+s*12)+Math.sin(F.ps)*8,6+Math.random()*13,Math.sin(a)*(4+s*12)-Math.cos(F.ps)*8,[.88,.95,.98,.6],1.4,1.9,10,3)}return true}
const DLN=()=>F.duty.k==='kyle'?[[1.6,"Well. Now you're both in the water."],[6,'"Did you check the fuel?"'],[9.5,'"Did YOU check the fuel?"'],[13.5,'']]:[[1.8,F.down.hi?'You got out. The airplane did not.':"You're in the water."],[5.6,'The Mayday went out. You think.'],[9.2,"It's a lot colder than it looks from up there."],[12.8,'Your strobe is still blinking.'],[16.2,'Somebody has to see it.']];
function downTick(dt){const q=F.down,L=DLN();q.t+=dt;const t=q.t;q.v*=1-Math.min(1,dt*1.5);F.x+=Math.sin(q.ps)*q.v*dt;F.z-=Math.cos(q.ps)*q.v*dt;const s=seaAtP(F.x,F.z),sk=sm(3.2,14,t),fx=Math.sin(q.ps),fz=-Math.cos(q.ps);
 F.ps=q.ps+Math.sin(t*.3)*.10;F.y=s[0]+.55-sk*sk*10.5-(q.hi?20:0);F.th+=((s[1]*fx+s[2]*fz)*.8-sk*.85-F.th)*Math.min(1,dt*2.2);F.ph+=((s[1]*-fz+s[2]*fx)*-.7+Math.sin(t*.9)*.05+sk*.28-F.ph)*Math.min(1,dt*2);
 /* you, floating */const ox=Math.cos(q.ps)*(5+t*.7)-fx*3,oz=Math.sin(q.ps)*(5+t*.7)-fz*3;q.mx=F.x+ox;q.mz=F.z+oz;q.my=seaY(q.mx,q.mz);
 const a=q.b+t*.09,R=mix(15,8.5,sm(0,14,t)),cx=q.mx+Math.cos(a)*R,cz=q.mz+Math.sin(a)*R;PH={ex:[cx,(q.cy=Math.max(seaY(cx,cz)+2.6,seaY((cx+q.mx)/2,(cz+q.mz)/2)+2.2,q.my+mix(6.5,2.6,sm(1,13,t)))),cz],at:[mix(F.x,q.mx,sm(1.5,6,t)),q.my+.9,mix(F.z,q.mz,sm(1.5,6,t))],fov:.95};
 if(sk>.02&&sk<.98&&Math.random()<dt*26)add(F.x+(Math.random()-.5)*7,s[0]+.2,F.z+(Math.random()-.5)*7,(Math.random()-.5)*2,1+Math.random()*2.5,(Math.random()-.5)*2,[.86,.94,.97,.5],.9,1.2,3,2);
 for(let i=0;i<L.length;i++)if(t>L[i][0]&&q.ln<i){q.ln=i;const e=$('#dl');e.classList.remove('on');setTimeout(()=>{e.textContent=L[i][1];if(L[i][1])e.classList.add('on')},380)}
 /* a heartbeat, slowing down */if(t>4&&t>q.hb){q.hb=t+mix(.86,1.7,sm(4,18,t));const v=.34*sm(4,8,t)*(1-sm(17,20,t));beep(58,.13,v,'sine',0,42);beep(50,.16,v*.75,'sine',.21,36)}
 $('#dk').style.opacity=sm(12.5,19,t);if(t>20)finish()}
function downClear(){document.body.classList.remove('down');$('#dk').style.opacity=0;$('#dl').classList.remove('on');$('#dl').textContent='';PH=null}
function downCard(){const ky=F.duty.k==='kyle',D=DOWN,sv=F.duty.ppl;F.done=4;document.body.classList.add('down');$('#dl').classList.remove('on');
 card(ky?`<div class="sheet end cgc"><div class="ey">Rescue 2305</div><h2>Now there are two of you</h2><p>A helicopter crew pulled you both out an hour later. Nobody said a word the whole way home. Then everybody did.</p><button class="go" data-cg="kyle">Try that again, Kyle</button><button data-cg="${D.k}">Start the first rescue over</button><button data-menu="1">Back to the Shack</button></div>`
 :`<div class="sheet end cgc"><div class="ey">Last known position</div><h2>Somebody saw the strobe</h2><p>${sv?`The ${sv} you found made it home. You didn't.`:"The search is still on. Now it's for you."} Kyle heard the whole thing on the radio, and he's already running for the other plane.</p><button class="go" data-cg="kyle">Go get him</button><button data-cg="${D.k}">Start that rescue over</button><button data-menu="1">Back to the Shack</button></div>`,'mid')}
function kyleSettle(){const c=SAVE.cg||(SAVE.cg={d:{},ppl:0,packs:0,n:0}),q=F.duty.q[0],ok=q.ok,D=DOWN||{ppl:0,k:'last'},pay=ok?1000:0;if(ok){c.me=(c.me||0)+1;c.ppl+=D.ppl||0}SAVE.cash+=pay;store();chime();
 const say=ok?pick(["You owe me an airplane. And a coffee. Mostly the airplane.","I found you by the sound of you complaining. You're welcome.","Mom doesn't know. Mom does not need to know."]):"I couldn't find him. I'm going back out. Don't tell Mom anything yet.";
 return`<div class="ey">Back at ${PL[W.to].n}</div><h2 class="grade">${ok?'Got him':'Still out there'}</h2><div class="txtm"><i>🥶</i><div><small>Kyle</small><p>${say}</p></div></div>
 <div class="pays">${ok&&D.ppl?`<div class="rw"><span>People he saved first</span><b>${D.ppl}</b></div>`:''}<div class="rw"><span>Captains recovered</span><b>${ok?1:0}</b></div><div class="rw tot"><span>${ok?'Drinks fund':'Paid'}</span><b>${money(pay)}</b></div></div>
 ${ok?`<button class="go" data-cg="${D.k}">Fly ${DUTY[D.k].n} again</button>`:'<button class="go" data-cg="kyle">Go back out</button>'}<button data-fv="cg">Coast Guard</button><button data-menu="1">Back to the Shack</button>`}
/* ----- how rough it is right now ----- */
function dutyWx(dt){const D=F.duty,X=CGX[D.k]||CGX.last;let s=X.sea,b=.35+.4*Math.min(1,F.turb*2);if(F.hu){const d=Math.hypot(F.x-F.hu.x,F.z-F.hu.z);D.eye=1-sm(560,900,d);const wall=sm(2700,1600,d)*(1-D.eye);s=mix(mix(.72,1.2,wall),.72,D.eye);b=mix(.45+.55*wall,.06,D.eye)}else D.eye=0;D.sea=s;D.band=(D.band||0)+(b-(D.band||0))*Math.min(1,dt*.8);const up=sm(W.deck-60,W.deck+140,F.y);D.up=up}
/* ----- music: one for the briefing and the search, one for when you find them, one for when it goes wrong ----- */
const CGM={cur:null,at:{}};
function dutyMus(){if(!music||!sound)return null;if(mode==='menu')return fv==='cg'&&tab==='fly'?['cgtheme',.85]:null;const D=F&&F.duty;if(!D&&F&&spoutJob(F.job)){/* the waterspout chase borrows the same music: one for the way out, the big one while you circle it */if(mode!=='fly')return null;if(F.done===2)return['cgdown',.85];const c=F.cq,go=c&&!c.done&&(c.lap||c.p>.02||c.d<c.lim[0]);return go?['cgrescue',radioT>0?.80:.95]:['cgtheme',radioT>0?.72:.88]}if(!D||mode==='photo')return null;if(D.mdy)return['cgtheme',.22];if(F.down)return['cgdown',.95];if(mode==='end')return F.done===4||D.k!=='kyle'&&!D.q.some(q=>q.ok)||D.k==='kyle'&&!D.q[0].ok?['cgdown',.85]:['cgrescue',.80];
 const act=D.q.some(q=>q.seen&&!q.done&&q.h!=='camp'||q.ok&&q.dt!=null&&F.t-q.dt<16);D.act=act;return act?['cgrescue',radioT>0?.86:1.02]:['cgtheme',radioT>0?.74:.92]}
function cgmTick(){const c=snd.c,t=c.currentTime,m=mode==='pause'?null:dutyMus(),k=m&&m[0],q=CGM.cur;
 if(k){auLoad(k);if(k==='cgtheme'&&F&&(F.duty||spoutJob(F.job))&&mode==='fly'&&F.la!=null)auLoad('cgrescue');if(F&&F.duty&&(F.duty.bingo||F.dmg>.5))auLoad('cgdown')}
 if(q&&q.k!==k){CGM.at[q.k]=q.k==='cgtheme'?q.off+t-q.t0:0;hush(q,k==='cgdown'?.25:mode==='pause'?.1:.9);CGM.cur=null}
 if(k&&!CGM.cur&&AB[k]){const s=c.createBufferSource(),g=c.createGain(),off=Math.min(CGM.at[k]||0,AB[k].duration-2);s.buffer=AB[k];g.gain.value=0;s.connect(g);g.connect(snd.m);const o={k,s,g,on:1,off,t0:t};s.onended=()=>{if(o.on){o.on=0;CGM.at[k]=0;if(CGM.cur===o)CGM.cur=null}};s.start(0,off);CGM.cur=o}
 if(CGM.cur)CGM.cur.g.gain.setTargetAtTime(m[1],t,k==='cgtheme'?1.1:.5);
 if(!m&&!CGM.cur&&mode==='menu')for(const x of['cgtheme','cgrescue','cgdown'])if(AB[x]){AB[x]=null;AF[x]=0}return!!m}
function dutySnd(){maydayTick();if(mode==='menu'&&fv==='cg'||F&&F.duty&&mode!=='menu')auLoad('cg-mayday');const D=F&&F.duty,on=!!D&&mode==='fly',w=on&&!F.down?D.band||0:on?.8:0,e=on?1-(D.up||0)*.8:0;lay('cg-squall',w*.26*(.35+.65*e),1,.5);lay('cg-rain',on?Math.max(W.rain*(1-(D.up||0))*(1-(D.eye||0)),F.wet||0)*.34:0,1,.5);
 let h=1e9;if(on)for(const q of D.q)if(q.r&&q.r.k==='helo'&&q.r.out<60)h=Math.min(h,Math.hypot(q.r.x-F.x,q.r.y-F.y,q.r.z-F.z));lay('cg-rotor',h<900?.85*Math.pow(1-h/900,1.6):0,1,.3);if(on){auLoad('cg-thunder');auLoad('cg-release')}}
/* ----- weather you can see ----- */
const SD=[-.30,.954];
function stormSprites(spr,glow,ex,amb,night,T){const D=F.duty||(F.sky_||(F.sky_={k:'last',q:[]})),k0=.42+.58*amb,X=CGX[D.k]||CGX.last,up=D.up||0,eye=D.eye||0,low=1-up;
 /* spray torn off the crests, blowing downwind */
 if(SEA.k>.3&&F.y<520)for(let i=0;i<96;i++){const c=T*.42+hs(i,1),g=Math.floor(c),u=c-g,x=ex[0]+Math.sin(F.ps)*170+(hs(i,g+3)-.5)*620,z=ex[2]-Math.cos(F.ps)*170+(hs(g+7,i)-.5)*620,r=seaRaw(x,z);if(r[0]<2.9||height(x,z)>-8)continue;const y=r[0]*SEA.k,dx=x-ex[0],dz=z-ex[2],d=Math.hypot(dx,dz);if(d<14)continue;const a=.56*Math.sin(u*3.1416)*sm(2.9,5.4,r[0])*sm(430,200,d)*sm(14,40,d),L=7+u*13;for(let j=0;j<3;j++){const o=u*20+j*9;spr(x+SD[0]*o,y+1.2+u*3.2+j*1.1,z+SD[1]*o,1,[.80*k0+.12,.90*k0+.10,.95*k0+.10,a*(1-j*.27)],1,[[SD[0]*L,.8,SD[1]*L],[0,2.4+u*3.4+j,0]])}}
 /* gray curtains of rain sweeping across */
 if(low>.1&&eye<.8)for(let i=0;i<9;i++){const a=i*.698+T*.006+hs(i,5),R=1500+hs(i,2)*1500,x=ex[0]+Math.cos(a)*R,z=ex[2]+Math.sin(a)*R,w=230+hs(i,7)*330,H=430;spr(x,H*.78,z,1,[.20*k0,.26*k0,.34*k0,.40*low*(1-eye)*(.55+.45*Math.sin(T*.11+i*2))],1,[[-Math.sin(a)*w,0,Math.cos(a)*w],[60,H,20]])}
 /* one gold break in the clouds */
 const G=X.gold*(1-night*1.3)*low*(1-eye);if(G>.05){const bx=.42,bz=-.907,R=5200,cx=ex[0]+bx*R,cz=ex[2]+bz*R;glow(cx,980,cz,1500,[1,.62,.28],.42*G);glow(cx,1050,cz,620,[1,.82,.50],.55*G);for(let i=0;i<7;i++){const s=(i-3)*300+Math.sin(T*.07+i*2)*60,px=cx-bz*s,pz=cz+bx*s,ln=560;spr(px+bz*-s*.35,520,pz+bx*s*.35,1,[1,.74,.40,-.15*G*(.6+.4*Math.sin(T*.23+i*1.7))],1,[[-bz*(75+i%3*34),0,bx*(75+i%3*34)],[bz*-s*.55,ln,bx*s*.55]])}}
 /* lightning, out in the dark part of the sky. this kind only looks at you */
 const q=D.lt||(D.lt={n:T+1.5+Math.random()*2.5,t:-9});if(T>q.n&&eye<.6){q.t=T;q.n=T+3.5+Math.random()*6.5;const a=Math.atan2(F.f?F.f[0]:0,F.f?-F.f[2]:1)+(Math.random()-.5)*2.2,R=2100+Math.random()*1900;q.x=ex[0]+Math.sin(a)*R;q.z=ex[2]-Math.cos(a)*R;q.R=R;q.s=Math.floor(Math.random()*999);q.th=T+R/1150;q.y=up>.5?W.deck+120:W.deck+40;if(!RM)flash=Math.max(flash,.10)}
 const e=T-q.t;if(e<.9&&e>=0){const f=Math.exp(-e*4.6)*(.62+.38*Math.sin(e*70))*(RM?.35:1);glow(q.x,q.y,q.z,820,[.42,.58,1],.55*f);glow(q.x+260,q.y+40,q.z,460,[.50,.66,1],.40*f);glow(q.x,q.y-60,q.z,190,[.74,.86,1],.8*f);if(up<.5&&e<.42){let x=q.x,y=q.y,z=q.z;const n=11,h=q.y/n,px=-(q.z-ex[2])/q.R,pz=(q.x-ex[0])/q.R;for(let i=0;i<n;i++){const o=(hs(q.s,i)-.5)*150,x2=x+px*o,z2=z+pz*o,y2=y-h;for(const[w,al]of[[26,.30],[6,1]])spr((x+x2)/2,(y+y2)/2,(z+z2)/2,1,[.72,.84,1,-al*f],1,[[px*w,0,pz*w],[(x2-x)*.86,(y2-y)*.86,(z2-z)*.86]]);if(i===4||i===6){const b=(hs(q.s,i+20)-.5)*320;spr(x2+px*b*.5,y2-h*.6,z2+pz*b*.5,1,[.72,.84,1,-.7*f],1,[[px*4,0,pz*4],[px*b*.55,-h*.7,pz*b*.55]])}x=x2;y=y2;z=z2}}}
 if(q.th&&T>q.th){q.th=0;if(snd&&sound&&mode==='fly'){const v=once_('cg-thunder',cl(1.5-q.R/4200,.5,1.1)*(1-up*.5));if(!v)burstN(1.6,.22,160)}}
 /* the searchlight: a soft cone through the rain, locked on */
 for(const o of D.q){const r=o.r;if(!r||r.k!=='helo'||r.out>8)continue;const d=Math.hypot(o.x-r.x,o.z-r.z);if(d>520)continue;const lk=r.at?1:sm(520,120,d),wx=o.x+Math.sin(T*1.3)*26*(1-lk),wz=o.z+Math.cos(T*.9)*26*(1-lk),gy=seaY(wx,wz)+.8,nx=r.x+Math.sin(r.ps)*7.5,nz=r.z-Math.cos(r.ps)*7.5,ny=r.y-1.2,S=r.up>=1?1-r.out/8:1;for(let j=1;j<12;j++){const u=j/12;glow(mix(nx,wx,u),mix(ny,gy,u),mix(nz,wz,u),1.6+u*8.5,[1,.93,.72],(.15-.08*u)*S*(.55+night*.6))}spr(wx,gy,wz,1,[1,.95,.76,-.42*S],1,[[13,0,0],[0,0,13]])}
 /* you, in the water */
 if(F.down){const w=F.down,b=(T*.95)%1<.12;if(b){glow(w.mx+.5,w.my+1.5,w.mz,1.1,[1,1,1],.9);spr(w.mx,w.my+.5,w.mz,1,[.6,.75,.9,-.16],1,[[8,0,0],[0,0,8]])}}}
/* ----- its own corner of the menu ----- */
function cgScene(){const s=SAVE.sel;SAVE.sel=CGI;loadWorld(rescueJob('drift'));SAVE.sel=s;const q=F.duty.q[0];F.duty.menu=1;Object.assign(F,{air:true,phase:'cruise',V:55,rpm:.85,gr:0,gd:0,x:q.x-90,z:q.z+1400,y:34,t:60,la:5},axes(0,.02,.05));F.d=F.f.slice();SEA.k=F.duty.sea=.95;F.duty.band=.6;loaded='cg';stream(F.x,F.z,60)}
function cgMenuTick(dt){if(loaded!=='cg'||!F||!F.duty)return;F.t+=dt;F.z-=dt*34;if(F.z<-W.L*.74)F.z+=W.L*.36;const h=Math.max(16,seaY(F.x,F.z)+15);F.y+=(h+Math.sin(F.t*.5)*2-F.y)*Math.min(1,dt*.8);Object.assign(F,axes(Math.sin(F.t*.21)*.10,Math.sin(F.t*.6)*.03,Math.sin(F.t*.43)*.13));F.d=F.f.slice();dutyWx(dt);F.duty.sea=.95;SEA.k=.95}

/* ----- how a rescue starts: somebody on channel 16, then the briefing. once per rescue, not on every retry ----- */
const MDY={};
function dutyCall(){const f=F,k=F.duty.k,say=()=>radio(DUTY[k].call,k==='kyle'?'Kyle':'Coast Guard');if(k==='island'||k==='kyle'||MDY[k]||!snd||!sound||!AB['cg-mayday'])return say();MDY[k]=1;const o=once_('cg-mayday',.85);if(!o)return say();radio('Mayday coming in on channel 16. Listen.','Coast Guard');radioT=5.6;f.duty.mdy=1;MDY.o=o;MDY.f=f;MDY.at=snd.c.currentTime+5.1;MDY.say=say}
function maydayTick(){const o=MDY.o;if(!o)return;if(F!==MDY.f||mode!=='fly'){if(mode!=='pause'||F!==MDY.f){hush(o,.05);MDY.o=null}return}if(snd.c.currentTime>MDY.at){MDY.o=null;F.duty.mdy=0;MDY.say()}}
