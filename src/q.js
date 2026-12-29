/* ===== Quick Delivery: a rolling start, one good dare, one landing ===== */
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const QR=[
 {id:'sunset',n:'Sunset',dir:1,t0:3,t1:3.6,wx:'clear',wm:.5,gm:.5},
 {id:'sunrise',n:'Sunrise',dir:-1,t0:1,t1:1.45,wx:'clear',wm:.6,gm:.6},
 {id:'breezy',n:'Breezy',dir:1,t0:2,t1:2.3,wx:'squall',wm:1.7,gm:1},
 {id:'moon',n:'Moonlight',dir:-1,t0:4.75,t1:5,wx:'clear',wm:.6,gm:.5},
 {id:'drizzle',n:'Drizzle',dir:-1,t0:2.1,t1:2.5,wx:'rain',wm:.9,gm:.6}];
const QC={skim:['Water skim','skim the water for 3 seconds'],qdrop:['Bait drop','drop bait on the charter boat'],balloon:['Golden balloon','snag the golden balloon']};
BETS.push({id:'skim',ch:1,t:'Skim the water for 3 seconds',f:()=>F.won,p:.5},{id:'qdrop',ch:1,t:'Drop bait on the charter boat',f:()=>F.won,p:.5},{id:'balloon',ch:1,t:'Catch the golden balloon',f:()=>F.won,p:.5});
const qrun=j=>QR.find(r=>r.id===j.q),qPrev=j=>`${qrun(j).n} · ${j.truck?"Bob's truck run":QC[j.bet][0]} · ${PL[jobTo(j)].n}`;
function mkQuick(){const l=SAVE.qLast||{},n=SAVE.qn||0,c=n<3?['skim','qdrop','balloon'][n]:pick(Object.keys(QC).filter(k=>k!==l.c)),r=n<3?QR[n]:pick(QR.filter(q=>q.id!==l.r)),f=n?pick(FISH.filter(q=>q.r<=(n>4?3:2))):fishBy('yellowtail'),truck=n>3&&SAVE.junk.bobkey&&Math.random()<.18?1:0,to=r.dir>0?'kw':'isl';
 SAVE.nq={quick:1,q:r.id,leg:0,dir:r.dir,t0:r.t0,t1:r.t1,wx:r.wx,wm:n?r.wm:.25,gm:n?r.gm:.2,fish:f.id,lb:lbOf(f),to:truck?'bobp':pplAt(to)[0],truck,bet:c,mod:'',seed:rnd(99),pay:Math.round((300+(f.r-1)*45)*(r.id==='breezy'||r.id==='drizzle'?1.12:1)/10)*10};store();return SAVE.nq}
const nextQ=()=>SAVE.nq&&QR.some(r=>r.id===SAVE.nq.q)?SAVE.nq:mkQuick();
const quickJob=j=>({...j,L:Math.round(2600*Math.pow(PLANES[SAVE.sel].vmax/57,.8))});
/* a spot for the dare that is really over open water, with room to climb out */
function mkCh(k,z0,z1){const wet=(x,z,r)=>{for(let q=-r;q<=r;q+=40)for(const s of[-18,0,18])if(height(x+s,z+q)>-.5)return false;return true};
 if(k==='balloon'){const s=hs(W.job.seed||F.t*9,3)<.5?-1:1;return{k,x:s*135,z:mix(z0,z1,.45),y:F.phase==='cruise'?Math.max(120,F.y+20):88,s,n:0}}
 for(let i=0;i<16;i++)for(const x of[0,40,-40,80,-80,130,-130,180,-180]){const z=mix(z0,z1,(i%2?-1:1)*Math.ceil(i/2)/16+.45);if(z>z0||z<z1)continue;if(k==='skim'?wet(x,z,200):wet(x,z,40))return{k,x,z,y:0,w:1,n:0}}return null}
function launchQuick(j){sndStart();j=quickJob(j);const key='q'+[j.q,j.bet,j.seed,SAVE.sel,SAVE.paint[PLANES[SAVE.sel].id],eqKey()].join();if(loaded!==key||!F||F.phase!=='taxi'||F.done||F.t>0)loadWorld(j);loaded='x';F.job={...j};F.free=false;F.noTr=true;
 SAVE.lastQ={...j};SAVE.qLast={r:j.q,c:j.bet};if(SAVE.nq&&SAVE.nq.seed===j.seed&&SAVE.nq.q===j.q&&SAVE.nq.bet===j.bet)SAVE.nq=null;SAVE.qn=(SAVE.qn||0)+1;store();
 F.x=W.float?-145:0;F.z=-24;F.ps=0;F.th=0;F.ph=0;Object.assign(F,axes(0,0,0));F.d=F.f.slice();F.V=13.5;F.rpm=.95;F.flap=F.flapA=1;F.phase='roll';F.y=surface(F.x,F.z).y+gearH();Object.assign(In,{x:0,y:0,thr:1,flap:1,brake:0});acc=0;
 mode='fly';document.body.className='';$('#ui').hidden=false;$('#panel').hidden=true;$('#talk').hidden=true;cam=null;stick=null;$('#stick').style.display='none';if(snd)snd.m.gain.value=1;F.ch=mkCh(j.bet,-780,-W.L+1130)||mkCh('balloon',-780,-W.L+1130);F.task=F.ch;oddRoll();
 const f=fishBy(j.fish);radio(j.truck?`${f.n} to ${PL[W.to].n}. I'm already here. Don't ask. Bet you can't ${QC[j.bet][1]}.`:`${f.n} to ${PL[W.to].n}. Bet you can't ${QC[j.bet][1]}.`,'Barnacle Bob')}

/* ===== Bob's bets, played fair ===== */
const HI=[5,10,11];
const fair=(b,j)=>{const x=j.wx||LEGS[j.leg].wx;if(b.ch)return!!j.quick;if(HI.includes(j.leg)&&['high','low','fresh'].includes(b.id))return false;if(x==='hurr'&&['dry','low','trick','quiz'].includes(b.id))return false;if(x==='storm'&&b.id==='dry')return false;if(LEGS[j.leg].L>12000&&b.id==='fresh')return false;return true};
const BOBW=["Well, there goes my lunch money.","Fine. FINE. Clasp's on the cooler.","I demand a rematch. Not today though.","That was luck. Expensive luck.","My accountant is a pelican and even he's upset.","Okay, that was cool. Don't tell anyone I said that."];
function winBet(){if(F.won||F.free)return;F.won=1;[0,7,12].forEach((s,i)=>beep(523*Math.pow(2,s/12),.2,.08,'triangle',i*.07));burstN(.06,.35,2600,'bandpass',.22);burstN(.05,.3,1200,'bandpass',.30);const c=$('#cool');c.classList.remove('pop_');void c.offsetWidth;c.classList.add('pop_');setTimeout(()=>{if(F&&!F.done)radio(draw1('bw',BOBW),'Barnacle Bob')},900)}
function chWin(T,amt,why){T.ok=1;F.task=null;cheer();if(F.job.quick)winBet();else cash(amt,why)}
const cheer=()=>{for(let k=0;k<9;k++)burstN(.35,.05,900+k*160,'bandpass',k*.05);beep(784,.12,.05,'square',.05);beep(988,.2,.05,'square',.18)};
const chMiss=(t,s)=>{F.task=null;msg(t,F.job.quick?'Delivery is still on':s)};
/* where a dropped cooler would land right now */
function splashAt(){let x=F.x,y=F.y-1.6,z=F.z,vx=F.d[0]*F.V,vy=F.d[1]*F.V,vz=F.d[2]*F.V;for(let i=0;i<160&&y>.4;i++){const d=.06;vy-=9.8*d;x+=vx*d;y+=vy*d;z+=vz*d;vx*=1-d*.12;vz*=1-d*.12}return[x,z]}
function taskTick(T,dt){
 if(T.k==='skim'){const c=F.y-gearH();T.in=c<10.5&&height(F.x,F.z)<-.2&&Math.abs(F.x-T.x)<170&&Math.abs(F.z-T.z)<430&&(F.air||F.V>14);F.skm=T.in;if(T.in){const a=Math.floor(T.n);T.n+=dt;if(Math.floor(T.n)>a)beep(520+a*130,.12,.09,'triangle');if(T.n>=3){F.skm=false;chWin(T,260,'Water skim')}}else if(F.z<T.z-440){F.skm=false;chMiss('Skipped it','Maybe next time')}}
 else if(T.k==='balloon'){T.x+=T.s*1.6*dt;const d=Math.hypot(F.x-T.x,F.y-T.y,F.z-T.z);if(d<27){F.tag=1;burst(T.x,T.y,T.z,34,[1,.8,.25,-1],26,1.6);burstN(.2,.4,1800);chWin(T,280,'Golden balloon')}else if(F.z<T.z-60)chMiss('It floated off','Maybe next time')}}
const cueFor=T=>T.k==='skim'?`Skim the water <i class="${T.n>=1?'on':''}"></i><i class="${T.n>=2?'on':''}"></i><i class="${T.n>=3?'on':''}"></i>`:T.k==='balloon'?'Snag the golden balloon':T.k==='spot'?'Fly beside the storm':'Drop it on the boat';
const taskLab=T=>T.k==='spot'?{x:T.s_.x,y:T.s_.base+500,z:T.s_.z,t:'Check this storm'}:{x:T.x,y:T.y+(T.k==='balloon'?16:22),z:T.z,t:{skim:'Skim here',balloon:'Snag it',drop:'Drop here',qdrop:'Drop here'}[T.k]};
const dropNow=T=>{const s=splashAt();return Math.hypot(s[0]-T.x,s[1]-T.z-4)<17};
const taskTip=T=>T.k==='skim'?(F.z-T.z>460?'Aim for the buoys':T.in?'Hold it...':'Lower. Easy does it'):T.k==='balloon'?'Fly right through it':T.k==='spot'?(T.in?'Hold it there...':'Fly alongside the storm'):F.y-T.y>260?'Get under 800 feet':T.k==='qdrop'?(F.z-T.z>520?'Aim over the boat':dropNow(T)?'DROP NOW!':'Wait for it...'):T.quickHint?'Tap DROP when the marker meets the boat':'Drop just before the ring';

/* ===== landing score: how soft, how straight, how close to the mark ===== */
const aimZ=w=>W.ap[1].z-(w?170:125),scoreKey=j=>j.quick?j.q:'L'+j.leg+(j.dir>0?'':'r');
function landScore(down,water){const lx=water?-145:0,dx=Math.abs(F.x-lx),hd=Math.abs(Math.atan2(Math.sin(F.ps),Math.cos(F.ps)))*57.3,past=aimZ(water)-F.z,dead=F.eng==='dead'&&F.phase!=='approach';
 const soft=1-cl((down-.9)/4.8,0,1),al=(1-cl((dx-2.5)/(water?26:13),0,1))*.6+(1-cl((Math.min(hd,Math.abs(180-hd))-3)/18,0,1))*.4,pos=1-cl((Math.abs(past)-20)/260,0,1);
 let s=dead?70*soft+30*(1-cl((Math.abs(F.ph)*57.3-3)/20,0,1)):50*soft+20*al+30*pos;s=Math.round(cl(s-F.bounces*10,1,100));
 const ft_=Math.round(Math.abs(past)*3.281/10)*10,loss=[[50*(1-soft)+F.bounces*10,F.bounces?'Pretty close. Ease off the power sooner so she sticks the first time.':'Right on the mark. Start easing back a second earlier for a softer touch.'],[20*(1-al),dx>6?`Nice and soft. You were ${Math.round(dx*3.281)} ft ${F.x>lx?'right':'left'} of center.`:'Good spot. Point the nose straight down the '+(water?'lane':'runway')+' before you touch.'],[30*(1-pos),`${soft>.8?'Great flare':'Good line'}. You touched down ${ft_} ft ${past>0?'past':'short of'} the ${water?'marker buoys':'target'}.`]].sort((a,b)=>b[0]-a[0]);
 const pb=(SAVE.sb||{})[scoreKey(F.job)]||0;F.score=s;F.hint=s>=97?'That is about as good as it gets.':dead?'You landed an airplane with no engine. No notes.':loss[0][1];F.pb=pb;F.nb=!F.assist&&!F.free&&s>pb}
/* ===== try the approach again after a crash ===== */
function retryApproach(){const s=F.snap;if(!s||F.done!==2&&F.done!==4)return;F.assist=1;const w=W.float,z=W.ap[1].z-90+(F.job.quick?760:900*(F.p.vs/18.5));Object.assign(F,axes(0,-.04,0),{x:w?-145:0,z,y:glide(z),V:F.p.vs*1.55,rpm:.5,flap:1,flapA:1,air:true,done:0,endT:0,crashed:'',grade:'',score:0,bounces:0,stall:false,sp:0,spT:0,rec:0,grey:0,out:0,inv:0,turb:0,ice:0,shk:0,wp:0,wq:0,g:1,vsi:0,airv:0,eng:'ok',phase:'approach',dmg:Math.min(s.dmg,.5),fresh:s.fresh,task:null,skm:false,noTr:true,tr:[],busy:false,tw:null,storms:F.storms.filter(q=>q.z>z+900),cf:null});F.d=F.f.slice();syncAng();F.said={chat:F.t};
 Object.assign(In,{x:0,y:0,thr:.42,flap:1,brake:0});parts=[];flash=0;mode='fly';$('#panel').hidden=true;$('#ui').hidden=false;cam=null;stick=null;acc=0;if(snd)snd.m.gain.value=1;stream(F.x,F.z,40);msg('One more try','Line up and ease it down')}

/* ===== rare sights. nobody tells you about these ===== */
function oddRoll(){const t=(W.t0+W.t1)/2,night=t>4.3||t<.6,r=Math.random();F.odd=night&&r<.06?'ufo':!night&&r>.955?'shrimp':'';F.oddT=(F.job.quick?19:50)+Math.random()*12;F.ufo=null;
 F.ghost=null;if(night&&!F.job.quick&&SAVE.junk.radio)for(let k=0;k<40;k++){const z=-W.L*(.42+(k%10)*.03),x=(k%2?1:-1)*(620+k*14);if(height(x,z)<-2&&!inCorridor(x,z)){F.ghost={x,z,t:16,n:0};break}}}
const LONE=['Hello? You can hear me? Nobody ever hears me.','I have a chair. It is a good chair.','You sound nice. Your engine sounds nice.','Is it still 1987?','Do not hang up.'];
function oddTick(dt){if(F.odd&&F.ft>F.oddT&&F.air&&F.phase==='cruise'&&!ASK){if(F.odd==='shrimp'){const x=F.x+(Math.random()<.5?-1:1)*46,z=F.z-F.V*3.2-60;if(height(x,z)<-1.4){F.odd='';fish.push({x,z,y:-.5,vx:0,vz:-16,vy:25,s:11,big:1,m:'gshrimp',ps:0,d:0,up:0});setTimeout(()=>F&&!F.done&&radio(draw1('gs',['Captain, did you see a very large... never mind. Paperwork.','We have reports of a shrimp the size of a bus. We are ignoring them.'])),3200)}}else{F.odd='';F.ufo={t:0};radio('Captain, there is nothing beside your airplane. We checked. Do not wave at it.')}}
 if(F.ufo){F.ufo.t+=dt;if(F.ufo.t>15)F.ufo=null}
 const g=F.ghost;if(g&&!g.done&&F.phase!=='roll'&&F.air){g.t-=dt;const dx=g.x-F.x,dz=g.z-F.z,d=Math.hypot(dx,dz);if(d<230&&F.y<700){g.done=1;const nw=!SAVE.tro.island;trophy('island');if(nw&&!F.free)cash(1500,'Secret island');setTimeout(()=>radio('You came. Nobody ever comes. There is one chair, so do not stay long.','Lonely voice'),1500)}
  else if(g.t<=0&&!ASK&&F.z>g.z-500){g.t=11;let b=Math.atan2(dx,-dz)-F.ps;b=Math.atan2(Math.sin(b),Math.cos(b));const s=Math.abs(b)<.18?'Straight ahead.':b<0?(b<-1?'Hard left.':'Left a little.'):(b>1?'Hard right.':'Right a little.');radio(s+' '+LONE[g.n++%LONE.length],'Lonely voice')}}}
