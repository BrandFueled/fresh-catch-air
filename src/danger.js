/* ===== Coast Guard, part three: the lock-on circle, and everything out there trying to kill you ===== */
/* per rescue: how mean the air is, what happens while you circle, the odds of losing an engine on the way home, a waterspout near the target, seconds until it is too late */
const DGX={last:{lv:.9,ev:['rogue'],e1:0,tl:80},drift:{lv:1,ev:['rogue','strike','rogue'],e1:.45,sp:1,tl:75},radio:{lv:1,ev:['strike','rogue'],e1:.6,tl:76},island:{lv:.9,ev:[],e1:.4,tl:0},night:{lv:1.05,ev:['strike','rogue','strike'],e1:.65,sp:1,tl:72},hurr:{lv:1.25,ev:['rogue','strike','rogue'],e1:1,tl:74},kyle:{lv:1.1,ev:['rogue','strike'],e1:.5,sp:1,tl:80},swell:{lv:.85,ev:[],e1:0,tl:170}};
const dgx=()=>DGX[F.duty.k]||DGX.last,wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
function placeDanger(){SEA.rg=null;const D=F.duty;if(!D)return;const X=dgx(),q=D.q[0];D.dd={n:46+Math.random()*12,t:-9};D.rn=64+Math.random()*20;D.lk=0;D.lock=null;D.evq=X.ev.slice();if(X.sp&&!F.hu)F.tw={x:q.x+520,z:q.z,r:112,wet:1,dq:D.q[D.q.length-1],a:Math.random()*6.28}}
/* ----- a rogue wave: one wall of water, three times the size of the rest, headed downwind ----- */
function rogue(x,z,sec,A=21){const v=25;SEA.rg={x:x-SD[0]*v*sec,z:z-SD[1]*v*sec,v,e:0,A,life:sec+22}}
function rogueTick(dt){const r=SEA.rg;if(!r)return;const e=r.e+=dt;if(e>r.life){SEA.rg=null;return}r.cx=r.x+SD[0]*r.v*e;r.cz=r.z+SD[1]*r.v*e;r.k=r.A*sm(0,4.5,e)*(1-sm(r.life-6,r.life,e))}
function rogueAt(x,z){const r=SEA.rg;if(!r||!r.k)return null;const dx=x-r.cx,dz=z-r.cz,s=dx*SD[0]+dz*SD[1],l=dx*-SD[1]+dz*SD[0];if(Math.abs(s)>150||Math.abs(l)>900)return null;const g=Math.exp(-l*l/160000),c=s>0?1.7:.75,S2=676,e=Math.exp(-s*s/S2*c),u=s-55,w=.30*Math.exp(-u*u/S2),h=r.k*(e-w)*g,ds=r.k*(-2*s/S2*c*e+2*u/S2*w)*g,dl=h*-2*l/160000;return[h,ds*SD[0]+dl*-SD[1],ds*SD[1]+dl*SD[0]]}
const rogueH=(x,z)=>{const r=rogueAt(x,z);return r?Math.max(0,r[0])*SEA.k:0};
/* ----- lock on: the airplane circles by itself and you watch them ----- */
const LKO={R:122,V:39,h:42};
function lockOn(q){const D=F.duty;if(!D||D.lock||!F.air||F.sp||F.phase!=='cruise'||q.h==='camp'||q.done||F.y>W.deck-20||F.eng==='dead')return false;const a=Math.atan2(F.x-q.x,-(F.z-q.z)),dir=F.f[0]*Math.cos(a)+F.f[2]*Math.sin(a)>=0?1:-1;D.lock={q,dir,t:0,w:0,h:Math.max(LKO.h,Math.min(F.y,90)),up:0,ev:null,rt:0,V0:F.V};stick=null;$('#stick').style.display='none';In.x=In.y=0;F.brl=null;[0,7].forEach((s,i)=>beep(660*Math.pow(2,s/12),.12,.05,'triangle',i*.1));once('lk1',()=>msg('Locked on','The airplane circles by itself. Keep them in sight'),1e9);return true}
function lockOff(own){const D=F.duty,L=D&&D.lock;if(!L)return;if(L.ev&&L.ev.k==='strike'&&F.eng==='dead'&&D.fuel>0)F.eng='ok';D.lock=null;D.own=own?1:0;if(!own){D.rn=Math.max(D.rn,F.t+22);D.dd.n=Math.max(D.dd.n,F.t+12)}In.thr=Math.max(In.thr,.8)}
/* the flying, done for you. true means the usual physics can sit this one out */
function lockFly(dt,I){const D=F.duty,L=D&&D.lock;if(!L)return false;const q=L.q;L.t+=dt;if(D.fuel<=0){lockOff();return false}
 const dx=F.x-q.x,dz=F.z-q.z,r=Math.hypot(dx,dz)||1,a=Math.atan2(dx,-dz);let want,ff=0,ht;
 if(q.done&&!L.out)L.out=.01;
 if(L.out){L.out+=dt;const n=D.q.find(o=>!o.done),tx=n?n.x:0,tz=n?n.z:W.ap[1].z+400;want=Math.atan2(tx-F.x,-(tz-F.z));ht=70;if(L.out>.6&&(Math.abs(wrapA(want-F.ps))<.12||L.out>5||Math.abs(I.x)+Math.abs(I.y)>.3)){lockOff();F.wp=F.wq=0;return false}}
 else{const c=cl((r-LKO.R)/85,-.8,1.4);want=a+L.dir*(1.5708+c);ff=L.dir*F.V/Math.max(r,90)*sm(260,150,r);ht=L.up>0?68:LKO.h;L.up-=dt}
 const e=wrapA(want-F.ps);L.w+=(cl(e*1.5+ff,-.60,.60)-L.w)*Math.min(1,dt*3.2);F.ps+=L.w*dt;F.V+=((L.out?56:LKO.V)-F.V)*Math.min(1,dt*.7);
 const st=L.ev&&L.ev.k==='strike'&&F.eng==='dead';if(!st)F.rpm+=(.74-F.rpm)*Math.min(1,dt*1.5);else F.rpm*=1-dt*2;
 ht=Math.max(ht,seaRawK(F.x,F.z)+13,height(F.x,F.z)+34);let vy=cl((ht-F.y)*.95,-8,L.up>0?17:9);if(st)vy=-3.2-Math.min(4.2,L.ev.e*1.0);if(L.sag>0){L.sag-=dt;vy=Math.min(vy,-6)}
 L.vy=(L.vy||0)+(vy-(L.vy||0))*Math.min(1,dt*2.6);F.y+=L.vy*dt;F.vsi=L.vy;const g=Math.sin(F.t*2.3)*.035+Math.sin(F.t*5.1)*.018;
 F.ph+=(cl(Math.atan(F.V*L.w/9.8)*.86,-.95,.95)+g*1.6-F.ph)*Math.min(1,dt*3);F.th+=(cl(L.vy/F.V*.8,-.3,.42)+g-F.th)*Math.min(1,dt*3);
 Object.assign(F,axes(F.ps,F.th,F.ph));F.d=nrm([Math.sin(F.ps),L.vy/Math.max(F.V,20),-Math.cos(F.ps)]);F.gam=Math.asin(F.d[1]);F.x+=Math.sin(F.ps)*F.V*dt;F.z-=Math.cos(F.ps)*F.V*dt;F.stall=false;F.g=1.3;F.wp=F.wq=0;F.spT=0;F.drift=0;F.airv=0;F.grey=0;F.inv=0;In.thr=.8;F.thr=.8;
 if(st&&F.y<seaRawK(F.x,F.z)+3){D.lock=null;crash('The lightning took both engines.');return true}
 if(!L.out)lockEv(dt,L,r);return true}
const seaRawK=(x,z)=>SEA.k<.01?0:Math.max(0,seaY(x,z));
/* ----- what goes wrong while you circle ----- */
const actB=(t,s,c)=>{const e=$('#act');if(!t){e.style.display='none';e._h='';return}const h=t+(s?`<small>${s}</small>`:'');if(e._h!==h){e._h=h;e.innerHTML=h}e.style.display='';e.className='fl'+(c?' '+c:'')};
function lockEv(dt,L,r){const D=F.duty;let v=L.ev;if(!v){L.rt+=r<LKO.R+60?dt:0;if(L.rt>2.6&&D.evq.length&&!(D.k==='hurr'&&D.eye>.4)&&!(L.q.r&&L.q.r.up>.8)&&!(L.q.by==='helo'&&L.q.ho!==2&&!L.q.stay&&L.q.r&&L.q.r.up<.6&&Math.hypot(L.q.r.x-L.q.x,L.q.r.z-L.q.z)<150)){L.rt=-4;const k=D.evq.shift();v=L.ev={k,e:0,n:0};if(k==='rogue')rogue(L.q.x,L.q.z,15.5,22);else{const s=F.dmg;F.zaps++;F.dmg=Math.min(.94,F.dmg+.12);flash=1;burstN(1.6,.7,420);once_('cg-thunder',1.1);F.eng='dead';F.shk=1;D.lt&&(D.lt.t=SEA.T);msg('LIGHTNING STRIKE','Both engines quit');cgSay('Rescue 604, we just lost your engines on the scope. Get them back!');for(let i=0;i<24;i++)add(F.x+(Math.random()-.5)*8,F.y,F.z+(Math.random()-.5)*8,(Math.random()-.5)*22,(Math.random()-.5)*22,(Math.random()-.5)*22,[.8,.9,1,-1],.5,.7,6)}}return}
 v.e+=dt;const e=v.e;
 if(v.k==='rogue'){if(e>6.6&&v.n<1){v.n=1;msg('ROGUE WAVE','Climb!');cgSay('That is a wall of water, and it is headed right at you. Climb!');[0,.2,.4,.6].forEach(a=>beep(880,.12,.07,'square',a))}
  if(v.n===1&&e<11.2){actB('CLIMB',(11.2-e).toFixed(0)+'','go')}
  if(v.n===1&&e>=11.2){v.n=3;actB();F.dmg=Math.min(1,F.dmg+.55);L.sag=.9;F.cld=1;F.shk=1;flash=.2;burstN(1.8,.8,300);burstN(.8,.5,1500);for(let i=0;i<120;i++)add(F.x+(Math.random()-.5)*26,F.y-6+Math.random()*12,F.z+(Math.random()-.5)*26,(Math.random()-.5)*20,4+Math.random()*16,(Math.random()-.5)*20,[.88,.94,.97,.5],.8+Math.random()*.9,1.5,13,2.2);if(F.dmg>=1){D.lock=null;return crash('The wave took the airplane.')}msg('It caught us','The airplane cannot take another one')}
  if(e>16&&v.w==null){v.w=1;if(L.q.r&&L.q.r.at)vo('swell',L.q)||cgSay('Big swell coming through. Hold the basket!')}
  if(e>21){actB();L.ev=null}}
 else{if(F.eng==='dead'){actB('RESTART','Tap fast '+'●'.repeat(v.n)+'○'.repeat(6-v.n),'bad');if(e%.5<dt)beep(520,.09,.05,'square')}
  if(v.n>=6&&!v.ok){v.ok=1;v.at=e;F.eng='ok';actB();burstN(.7,.4,500);beep(150,.5,.08,'sawtooth',0,330);msg('Engines are back','Nice hands');L.up=3}
  if(v.ok&&e>v.at+3)L.ev=null}}
function actTap(){const D=F&&F.duty,L=D&&D.lock,v=L&&L.ev;if(!v)return;tap();if(v.k==='rogue'&&v.n===1){v.n=2;L.up=11;actB();burstN(.9,.35,700);msg('Full power','Hold on')}else if(v.k==='strike'&&F.eng==='dead'&&v.n<6){v.n++;burstN(.25,.4,350);beep(95,.22,.09,'sawtooth',0,130)}}
function lkTap(){const D=F&&F.duty;if(!D)return;if(D.lock){if(!D.lock.ev||F.eng!=='dead')lockOff(1)}else{const q=lockable();if(q)lockOn(q)}}
const lockable=()=>{const D=F&&F.duty;return D&&F.air&&F.phase==='cruise'&&!F.done?D.q.find(q=>q.h!=='camp'&&q.ass&&!q.done&&stopD(q)<900&&F.y<W.deck-20):null};
/* ----- the rest of the trip ----- */
function dangerTick(dt){const D=F.duty;rogueTick(dt);const X=dgx(),on=F.air&&!F.done&&!F.down;for(const q of D.q)if(q.la&&F.t>=q.la){q.la=0;lockOn(q)}D.lk=cl((D.lk||0)+(D.lock&&!D.lock.out&&!F.down?dt/1.5:-dt/1.1),0,1);if(!on)return;
 const lo=F.y<W.deck,eye=(D.eye||0)>.4,fin=F.phase==='approach'&&F.z-W.ap[1].z<900;
 /* the bottom drops out of the air */
 const d=D.dd;if(!D.lock&&!F.wtr&&!F.forced&&lo&&!eye&&!fin&&F.t>d.n&&F.la!=null){d.t=F.t;d.n=F.t+3.4+20+Math.random()*20/X.lv;d.s=(F.phase==='approach'?.55:1)*X.lv;d.r=Math.random()<.5?-1:1;F.wp+=d.r*1.1*X.lv;burstN(1.1,.35,260);if(F.y<190){msg('DOWNDRAFT','Pull up. Full power');beep(300,.4,.06,'sawtooth',0,120)}}
 /* rogue waves out in the open. fly low and you will meet one */
 if(!D.lock&&!F.wtr&&!F.forced&&!(D.D.boat&&D.q.some(q=>q.seen))&&!eye&&F.phase==='cruise'&&F.t>D.rn&&!SEA.rg&&SEA.k>.4){D.rn=F.t+48+Math.random()*30;if(height(F.x+F.f[0]*800,F.z+F.f[2]*800)<-14){const sec=9;rogue(F.x+F.f[0]*F.V*sec,F.z+F.f[2]*F.V*sec,sec,21);if(F.y<120)msg('ROGUE WAVE','Stay above 150 feet')}}
 /* and the airplane has had enough */
 if(D.all&&D.at_==null)D.at_=F.t+9+Math.random()*7;if(D.at_&&F.t>D.at_&&!F.e1&&!D.e1n&&F.phase==='cruise'&&!D.lock&&F.eng==='ok'){D.e1n=1;if(hs(F.job.seed||1,W.i+21)<X.e1){F.e1=hs(F.job.seed||1,W.i+5)<.5?-1:1;F.shk=1;burstN(1.1,.7,380);beep(120,.8,.09,'sawtooth',0,48);msg(F.e1<0?'LEFT ENGINE OUT':'RIGHT ENGINE OUT','It pulls to that side. Hold it straight');setTimeout(()=>{if(F&&F.duty===D)cgSay('Rescue 604, you are trailing smoke. Keep the speed up and bring everybody home.')},1800)}}
 if(F.e1&&F.PM&&Math.random()<dt*26){const m=F.PM,p=meshes.props[F.e1<0?0:1]||meshes.props[0],s=Math.sign(p[0])===F.e1?1:-1,x=p[0]*s;add(m[0]*x+m[4]*p[1]+m[8]*(p[2]+2)+m[12],m[1]*x+m[5]*p[1]+m[9]*(p[2]+2)+m[13],m[2]*x+m[6]*p[1]+m[10]*(p[2]+2)+m[14],0,1.2,0,[.10,.10,.11,.62],1.0,2.2,-.6,4)}}
const dutyAir=()=>{const d=F.duty.dd;if(!d)return 0;const e=F.t-d.t;return e<0||e>3.4?0:-10.5*(d.s||1)*Math.sin(e/3.4*3.1416)};
/* the clock. the longer it takes, the less boat there is */
function clockTick(q,dt){const X=dgx();if(!X.tl||q.ass||q.done||q.empty)return;if(q.tl==null){q.tl=q.tl0=X.tl}q.tl-=dt;if(q.tl<q.tl0*.52&&!q.sk&&!q.stay&&(q.h==='skiff'||q.h==='sail')){q.sk=.01;cgSay("We're getting off the boat. Both of us have life jackets.",'The skipper')}
 if(q.tl<q.tl0*.25)once('tl'+F.duty.q.indexOf(q),()=>{msg('Running out of time','Get a pack to them now');vo('low',q);cgSay(q.h==='me'?'His strobe is getting weak. Hurry.':'They cannot hang on much longer. Right now, Rescue.')},1e9);
 if(q.tl<=0){q.done=-1;q.can=0;if(F.task===q)F.task=null;msg('We lost the signal','Another crew is taking the search');vo('lost',q);cgSay('We lost them on the scope. Two boats are searching. You did what you could. Come home.');if(F.duty.q.every(o=>o.done))F.duty.all=1}}
const mmss=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
/* ----- the view while locked on: from outside the turn, over the wing, looking down at them ----- */
function lockCam(asp){const L=F.duty.lock||F.duty.lkL;if(!L)return null;F.duty.lkL=L;const q=L.q,dx=F.x-q.x,dz=F.z-q.z,r=Math.hypot(dx,dz)||1,ux=dx/r,uz=dz/r,p=asp<1,tx=-uz*L.dir,tz=ux*L.dir,B=p?35:30,S=p?-3:-15;
 /* high enough that the airplane sits below them in the picture, low enough to keep the horizon in it */let U=22;for(let i=0;i<4;i++)U=mix(U,cl(B*Math.tan(Math.min(1.2,Math.atan((F.y+U)/(r+B))+(p?.20:.17))),14,70),.7);L.U=(L.U??U)+(U-(L.U??U))*.08;
 const x=F.x+ux*B+tx*S,z=F.z+uz*B+tz*S,wy=Math.max(-3,seaY(q.x,q.z)),hv=q.r&&(q.r.at||q.r.k==='helo'&&Math.hypot(q.r.x-q.x,q.r.z-q.z)<150)?1:0;L.hv=(L.hv||0)+(hv-(L.hv||0))*.025;L.ay=(L.ay??wy)+(wy-(L.ay??wy))*.05;
 return{ex:[x,Math.max(F.y+L.U,seaY(x,z)+9),z],at:[q.x,L.ay+mix(3,8,L.hv),q.z],fov:p?mix(1.02,.86,L.hv):mix(.84,.70,L.hv)}}
function dangerHud(){const D=F&&F.duty,on=!!D&&mode==='fly'&&!F.down,L=on&&D.lock,b=$('#lkx');document.body.classList.toggle('lockd',!!L);if(!L||!L.ev)actB();const s=L?(L.out||L.ev&&F.eng==='dead'?'':'Fly it yourself'):on&&lockable()?'Lock on':'';b.style.display=s?'':'none';if(s&&b._t!==s){b._t=s;b.textContent=s}}
