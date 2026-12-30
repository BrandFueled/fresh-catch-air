/* ===== challenges: a rolling start, one thing to pull off, one landing ===== */
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CHAL={skim:{n:'Skim the water',d:'Stay right on the surface for 3 seconds',e:'🌊',dir:1,t0:3,t1:3.6,wx:'clear',wm:.4,gm:.4,pay:300},
 qdrop:{n:'Bait drop',d:'Drop bait on the Got Fishues',e:'🎯',dir:-1,t0:1,t1:1.45,wx:'clear',wm:.5,gm:.5,pay:350},
 balloon:{n:'Balloon course',d:'Ten golden balloons. Pop at least seven',e:'🎈',dir:1,t0:2,t1:2.3,wx:'clear',wm:.5,gm:.4,pay:500}};
const chJob=k=>{const c=CHAL[k];return{quick:1,bet:k,leg:0,dir:c.dir,t0:c.t0,t1:c.t1,wx:c.wx,wm:c.wm,gm:c.gm,fish:'yellowtail',lb:0,mod:'',seed:rnd(99),pay:c.pay}};
const quickJob=j=>({...j,L:Math.round((j.bet==='balloon'?6100:2600)*Math.pow(PLANES[SAVE.sel].vmax/57,j.bet==='balloon'?1:.8))});
/* a spot for the dare that is really over open water, with room to climb out */
function mkCh(k,z0,z1){const wet=(x,z,r)=>{for(let q=-r;q<=r;q+=40)for(const s of[-18,0,18])if(height(x+s,z+q)>-.5)return false;return true};
 /* a slalom: side to side, up and down, and it tightens up as it goes. nobody gets the same one twice in a row */
 if(k==='balloon'){const sd=(W.job.seed||0)+7,n=cl(Math.round((z0-z1)/(330*F.p.vmax/57)),1,10),list=[];let s=hs(sd,3)<.5?-1:1,x=s*60,y=78;for(let i=0;i<n;i++){const e=i/Math.max(1,n-1),z=mix(z0-120,z1,n>1?i/(n-1):.5);if(i){s=hs(sd,i+20)<.80?-Math.sign(x||s):s;x=cl(s*mix(45,88,e)*(.75+hs(sd,i+4)*.45),-120,120);y=cl(y+(hs(sd,i+9)-.45)*mix(50,84,e)*(F.p.vmax>100?.6:1),F.p.vmax>100?70:46,150)}y=Math.max(y,gnd(x,z)+40);list.push({x,y,z,ph:hs(sd,i)*6})}return{k,list,i:0,c:0,need:Math.ceil(n*.7),x:list[0].x,y:list[0].y,z:list[0].z,n:0}}
 for(let i=0;i<16;i++)for(const x of[0,40,-40,80,-80,130,-130,180,-180]){const z=mix(z0,z1,(i%2?-1:1)*Math.ceil(i/2)/16+.45);if(z>z0||z<z1)continue;if(k==='skim'?wet(x,z,200):wet(x,z,40))return{k,x,z,y:0,w:1,n:0}}return null}
function launchQuick(j){sndStart();j=quickJob(j);loadWorld(j);loaded='x';F.job={...j};F.free=false;
 F.x=W.float?-145:0;F.z=-24;F.ps=0;F.th=0;F.ph=0;Object.assign(F,axes(0,0,0));F.d=F.f.slice();F.V=13.5;F.rpm=.95;F.flap=F.flapA=1;F.phase='roll';F.y=surface(F.x,F.z).y+gearH();Object.assign(In,{x:0,y:0,thr:1,flap:1,brake:0});acc=0;
 mode='fly';document.body.className='';$('#ui').hidden=false;$('#panel').hidden=true;$('#talk').hidden=true;cam=null;stick=null;$('#stick').style.display='none';if(snd)snd.m.gain.value=1;F.ch=mkCh(j.bet,-780,-W.L+1130)||mkCh('balloon',-780,-W.L+1130);F.task=F.ch;msg(CHAL[j.bet].n,CHAL[j.bet].d)}
function winBet(){if(F.won)return;F.won=1;[0,7,12].forEach((s,i)=>beep(523*Math.pow(2,s/12),.2,.08,'triangle',i*.07));msg('You did it','Now land at '+PL[W.to].n)}
function chWin(T){T.ok=1;F.task=null;cheer();winBet()}
const cheer=()=>{for(let k=0;k<9;k++)burstN(.35,.05,900+k*160,'bandpass',k*.05);beep(784,.12,.05,'square',.05);beep(988,.2,.05,'square',.18)};
const chMiss=t=>{F.task=null;msg(t,'Land and try again')};
/* where a dropped cooler would land right now */
function splashAt(g=.4){let x=F.x,y=F.y-1.6,z=F.z,vx=F.d[0]*F.V+(F.drift||0),vy=F.d[1]*F.V,vz=F.d[2]*F.V;for(let i=0;i<420&&y>g+.3;i++){const d=.06;vy-=9.8*d;x+=vx*d;y+=vy*d;z+=vz*d;vx*=1-d*.12;vz*=1-d*.12}return[x,z]}
function taskTick(T,dt){
 if(T.k==='skim'){const c=F.y-gearH();T.in=c<10.5&&height(F.x,F.z)<-.2&&Math.abs(F.x-T.x)<170&&Math.abs(F.z-T.z)<430&&(F.air||F.V>14);F.skm=T.in;if(T.in){const a=Math.floor(T.n);T.n+=dt;if(Math.floor(T.n)>a)beep(520+a*130,.12,.09,'triangle');if(T.n>=3){F.skm=false;chWin(T)}}else if(F.z<T.z-440){F.skm=false;chMiss('Skipped it','Maybe next time')}}
 else if(T.k==='balloon'){const N=T.list.length,d=Math.hypot(F.x-T.x,F.y-T.y,F.z-T.z),hit=d<24;if(!hit&&F.z>T.z-30)return;
  if(hit){T.list[T.i].hit=1;T.c++;T.st_=(T.st_||0)+1;burst(T.x,T.y,T.z,34,[1,.8,.25,-1],26,1.6);burstN(.2,.4,1800);beep(523*Math.pow(2,[0,2,4,7,9,12,14,16,19,24][Math.min(9,T.st_-1)]/12),.22,.09,'triangle')}else{T.st_=0;beep(200,.2,.05,'sawtooth',0,140)}
  T.i++;if(T.i<N){Object.assign(T,{x:T.list[T.i].x,y:T.list[T.i].y,z:T.list[T.i].z});if(N-T.i+T.c===T.need-1&&!hit)msg('Too many missed','Finish the course, then try again');return}
  if(T.c>(SAVE.bb||0)&&N===10){SAVE.bb=T.c;store()}if(T.c===N&&N>1)cash(400,'Perfect course');if(T.c>=T.need){T.ok=1;F.task=null;cheer();winBet();msg(T.c===N?'EVERY ONE':T.c+' of '+N,'Now land at '+PL[W.to].n)}else chMiss(T.c+' of '+N,'You need '+T.need+'. Land and try again')}}
const climbTip=T=>T.top?(T.a<9750?'Back up a little':''):F.V<F.p.vs*1.25?'Lower the nose a little':F.vsi<5?'Full power, nose up':'';
const cueFor=T=>T.k==='duty'?dutyCue(T):T.k==='climb'?`${T.top?'Hold 10,000 ft':'Climb to 10,000 ft'} <span class="rd"><i style="width:${Math.round((T.top?T.t/T.hold:cl((T.a-T.a0)/Math.max(1,1e4-T.a0),0,1))*20)*5}%"></i></span>`:T.k==='ride'?'Find '+T.r.n:T.k==='chase'?`${T.lap?'Close lap':'Wide lap'} <span class="rd"><i style="width:${Math.round(T.p*20)*5}%"></i></span> ${T.lap+1}/2`:T.land?T.st.n+'':T.k==='stop'?T.st.n+` <i class="${T.left>0?'on':''}"></i><i class="${T.left>1?'on':''}"></i>`:T.k==='skim'?`Skim the water <i class="${T.n>=1?'on':''}"></i><i class="${T.n>=2?'on':''}"></i><i class="${T.n>=3?'on':''}"></i>`:T.k==='balloon'?`Balloon ${T.i+1} of ${T.list.length} <small>Got ${T.c}</small>`:'Drop it on the boat';
const taskLab=T=>T.k==='duty'?{x:T.x,y:T.y+34,z:T.z,t:Cap(T.go)}:T.k==='ride'?{x:T.x,y:T.y+45,z:T.z,t:Cap(T.r.n)}:T.k==='chase'?{x:T.x,y:T.y+60,z:T.z,t:F.tw.wet?'Waterspout':'Tornado'}:T.k==='stop'?{x:T.x,y:T.y+30,z:T.z,t:T.land?'Land by the '+(T.st.go.split(' ').pop()==='boat'?'boat':T.st.go.toLowerCase()):T.st.go}:({x:T.x,y:T.y+(T.k==='balloon'?16:22),z:T.z,t:{skim:'Skim here',balloon:''+((T.i||0)+1),drop:'Drop here',qdrop:'Drop here'}[T.k]});
const dropNow=T=>{if(T.k==='stop'||T.k==='duty'){const s=splashAt(T.y);return Math.hypot(s[0]-T.x,s[1]-T.z)<BULL+Math.max(4,F.V*.22)}const s=splashAt();return Math.hypot(s[0]-T.x,s[1]-T.z-4)<17};
const taskTip=T=>T.k==='duty'?dutyTip(T):T.k==='climb'?climbTip(T):T.k==='ride'?(stopD(T)<T.R+500?'Get a good look at it':''):T.k==='chase'?chaseTip(T):T.k==='stop'?stopTip(T):T.k==='skim'?(F.z-T.z>460?'Aim for the buoys':T.in?'Hold it...':'Lower. Easy does it'):T.k==='balloon'?(T.i?'':'Fly through every balloon'):F.y-T.y>260?'Get under 800 feet':T.k==='qdrop'?(F.z-T.z>520?'Aim over the boat':dropNow(T)?'DROP NOW!':'Wait for it...'):T.quickHint?'Tap DROP when the marker meets the boat':'Drop just before the ring';

/* ===== landing score: how soft, how straight, how close to the mark ===== */
const aimZ=w=>W.ap[1].z-(w?170:125),scoreKey=j=>j.duty?'d'+j.duty:j.quick?'c'+j.bet:'L'+j.leg+(j.dir>0?'':'r');
function landScore(down,water){const lx=water?-145:0,r2=F.r35&&x2()?x2Run(x2()):null,dx=r2?Math.abs(r2.l):Math.abs(F.x-lx),hd=Math.abs(Math.atan2(Math.sin(r2?r2.yaw:F.ps),Math.cos(r2?r2.yaw:F.ps)))*57.3,past=r2?r2.d-35:aimZ(water)-F.z,dead=F.eng==='dead'&&F.phase!=='approach';
 const soft=1-cl((down-.9)/4.8,0,1),al=(1-cl((dx-2.5)/(water?26:13),0,1))*.6+(1-cl((Math.min(hd,Math.abs(180-hd))-3)/18,0,1))*.4,pos=1-cl((Math.abs(past)-20)/260,0,1);
 let s=dead?70*soft+30*(1-cl((Math.abs(F.ph)*57.3-3)/20,0,1)):50*soft+20*al+30*pos;s=Math.round(cl(s-F.bounces*10,1,100));
 const ft_=Math.round(Math.abs(past)*3.281/10)*10,loss=[[50*(1-soft)+F.bounces*10,F.bounces?'Bounced it. Cut the power sooner.':'Ease back a second earlier for a softer touch.'],[20*(1-al),dx>6?`A little ${(r2?r2.l>0:F.x>lx)?'right':'left'} of center. Line up earlier.`:'Straighten the nose before you touch down.'],[30*(1-pos),past>0?'A little long. Cut the power sooner.':'A little short. Carry a bit more power.']].sort((a,b)=>b[0]-a[0]);
 const pb=(SAVE.sb||{})[scoreKey(F.job)]||0;F.score=s;F.hint=s>=93?'':dead?'You landed with no engine.':loss[0][1];F.pb=pb;F.nb=!F.assist&&!F.free&&s>pb}
/* ===== try the approach again after a crash ===== */
function retryApproach(){const s=F.snap;if(!s||F.done!==2&&F.done!==4)return;F.assist=1;const w=W.float,z=W.ap[1].z-90+(F.job.quick?760:900*(F.p.vs/18.5));Object.assign(F,axes(0,-.04,0),{x:w?-145:0,z,y:glide(z),V:F.p.vs*1.55,rpm:.5,flap:1,flapA:1,air:true,done:0,endT:0,crashed:'',grade:'',score:0,bounces:0,stall:false,sp:0,spT:0,rec:0,grey:0,out:0,inv:0,turb:0,ice:0,shk:0,wp:0,wq:0,g:1,vsi:0,airv:0,eng:'ok',phase:'approach',dmg:Math.min(s.dmg,.5),fresh:s.fresh,task:null,skm:false,noTr:true,tr:[],busy:false,tw:null,storms:F.storms.filter(q=>q.z>z+900),cf:null});F.d=F.f.slice();syncAng();F.said={chat:F.t};
 Object.assign(In,{x:0,y:0,thr:.42,flap:1,brake:0});parts=[];flash=0;mode='fly';$('#panel').hidden=true;$('#ui').hidden=false;cam=null;stick=null;acc=0;if(snd)snd.m.gain.value=1;stream(F.x,F.z,40);msg('One more try','Line up and ease it down')}

