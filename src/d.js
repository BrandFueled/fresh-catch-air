/* ===== flight model =====
   The airplane has a real attitude (nose f, right wing r, roof u) and a separate path d that chases the nose.
   A little stick holds a gentle bank or climb. A lot of stick keeps going: rolls, loops and dives. */
let F=null;const seaplane=()=>PLANES[SAVE.sel].float;
const gearH=()=>(meshes.gear||1.9)-(F&&F.p&&RGP(F.p)?(1-(F.gr??1))*(kin(F.p)==='jet'?.82:.92):0);
const rot=(v,a,t)=>{const c=Math.cos(t),s=Math.sin(t),k=dot(a,v)*(1-c),x=crs(a,v);return[v[0]*c+x[0]*s+a[0]*k,v[1]*c+x[1]*s+a[1]*k,v[2]*c+x[2]*s+a[2]*k]};
function newFlight(job,plane){const p=PLANES[plane],w=W.float,dn=job.dn===2,ps=dn?0:w?-.9:-1.5708;
 const q={p,job,free:!!job.free,gr:1,gd:1,x:dn?0:w?-124:84,y:0,z:dn?-28:w?-30:-40,ps,th:0,ph:0,gam:0,V:0,thr:0,rpm:0,flap:0,flapA:0,air:false,t:0,ft:0,dmg:0,ice:0,fresh:100,phase:'taxi',done:0,crashed:'',vsi:0,stall:false,said:{},turb:0,endT:0,grade:'',bounces:0,
  storms:makeStorms(),tw:W.X.twister?{x:0,z:-W.L*.6,r:230}:null,hu:W.X.hurr?{x:0,z:-W.L*.5}:null,stamps:[],maxAlt:0,zaps:0,low:0,over:false,inp:{x:0,y:0},
  wp:0,wq:0,g:1,grey:0,out:0,sp:0,spT:0,rec:0,inv:0,rollA:0,loopA:0,stunts:0,stuntPay:0,eng:'ok',airv:0,bonus:0,evN:0,evT:job.bet==='quiz'?16:32,apD:job.quick?900:Math.min(3200*cl(p.vmax/80,1,1.7),W.L*(p.vmax>100?.42:.36),...(W.passes||[]).map(q=>W.L*(W.dir>0?1-q[0]:q[0])-690)),tr:[],busy:false,noTr:false};
 Object.assign(q,axes(ps,0,0));q.d=q.f.slice();return q}
const syncAng=()=>{F.ps=Math.atan2(F.f[0],-F.f[2]);F.th=Math.asin(cl(F.f[1],-1,1));const r0=[Math.cos(F.ps),0,Math.sin(F.ps)],u0=crs(r0,F.f);F.ph=Math.atan2(-dot(F.r,u0),dot(F.r,r0))};
function makeStorms(){if(W.job.quick)return[];const a=[],n=Math.round(W.X.st*cl(W.L/9000,1,1.9)),sd=W.i*7+(W.job.seed||0);for(let i=0;i<n;i++){const f=.2+.6*(i+.5)/n;a.push({x:i%3===2?(hs(i,sd)-.5)*160:(i%2?1:-1)*(170+hs(i,sd+5)*330),z:-W.L*f+(hs(i,sd+3)-.5)*200,base:360+hs(i,sd)*140,top:1500+hs(i,sd+9)*1000,r:150+hs(sd,i+2)*95,v:hs(i,sd+7)})}return a}
function surface(x,z){const h=height(x,z);if(W.lakes.length){const l=lakeAt(x,z);if(l&&h<l.lv&&lakeD(l,x,z)<1.04&&!onRunway(x,z))return{y:l.lv,k:'water'}}if(onRunway(x,z))return{y:RW.y+.1,k:'runway'};if(x>60&&x<108&&W.ap.some(A=>!A.lake&&z<A.z+0&&z>A.z-72))return{y:RW.y+.06,k:'runway'};if(x>12&&x<72&&W.ap.some(A=>A.id==='ctz'&&z<A.z-298&&z>A.z-475))return{y:Math.max(h,RW.y)+.05,k:'runway'};if(h<seaAt(x,z))return{y:0,k:'water'};if(W.riv&&h<1.5&&Math.abs(ax(x)-rvx(az(z)))<16.5)return{y:1.35,k:'water'};{const q=padAt(x,z,4);if(q)return{y:h,k:'grass'}}return{y:h,k:'ground'}}
/* winds aloft: the weather desk can hand you a table, otherwise it just gets stronger up high */
const ALO=[914,1829,2743];
function tailAt(y){const a=F&&F.al;if(!a)return 22*sm(800,2600,y);const w=a.w;if(y<ALO[0])return w[0]*sm(250,ALO[0],y);if(y<ALO[1])return mix(w[0],w[1],sm(ALO[0]+250,ALO[1]-250,y));return mix(w[1],w[2],sm(ALO[1]+250,ALO[2]-250,y))}
function windAt(t,y=0){const g=W.gust,w=W.wind;const lo=1-sm(70,320,y),far=F?(F.z>-1500?.35:1):1,gs=Math.sin(t*.71)+.6*Math.sin(t*1.93+2);return[mix(w[0]+g*gs,W.cw*far*(1+.22*gs)+Math.min(g,2.2)*.28*gs*far,lo),mix(w[1]+g*.6*Math.sin(t*.53+1),W.cwz*far*(1+.22*gs),W.cwz?lo:0)-tailAt(y)]}
const CEIL=3900,steep=(x,z)=>Math.max(Math.abs(height(x+7,z)-height(x-7,z)),Math.abs(height(x,z+7)-height(x,z-7)))/14;
const vneOf=p=>p.vmax*1.28;
const up_h=()=>!!(F.brl&&F.brl.h);
function step(dt,I){const p=F.p;F.t+=dt;if(F.phase!=='taxi')F.ft+=dt;if(F.done){F.endT+=dt;if(F.done===2)F.V*=1-dt*2;else{F.V*=1-dt*2;F.rpm*=1-dt*1.5}return}
 if(F.wtr){F.inp.x+=(I.x-F.inp.x)*Math.min(1,dt*9);F.inp.y+=(I.y-F.inp.y)*Math.min(1,dt*9);waterRun(dt,I);return}
 trafStep();if(RGP(p)){const g=F.gr;F.gr+=cl(F.gd-F.gr,-dt*.55,dt*.55)}
 if(F.out>0){F.out-=dt;I={...I,x:0,y:0}}
 F.thr=cl(I.thr,0,1);F.flap=I.flap;F.flapA+=cl(F.flap-F.flapA,-dt*.9,dt*.9);F.inp.x+=(I.x-F.inp.x)*Math.min(1,dt*9);F.inp.y+=(I.y-F.inp.y)*Math.min(1,dt*9);
 const want=F.eng==='dead'||F.inv>(p.id==='extra'?60:9)?0:F.eng==='ice'?Math.min(F.thr,.42+.12*Math.sin(F.t*9)):F.thr;
 F.rpm+=(want-F.rpm)*Math.min(1,dt*(want>F.rpm?1.1:1.8));
 const vs=p.vs*(1-.11*F.flapA),vmax=p.vmax*(1-F.ice*.25),kd=p.thr/(vmax*vmax),sf=surface(F.x,F.z),gh=gearH(),floor=sf.y+gh,agl0=F.y-floor;
 const heavy=F.air?mix(.55,1,sm(0,70,agl0)):.40,eng=(1+.07*upg('eng'))*(1-F.dmg*.25)*(1-.30*sm(900,CEIL,F.y));
 let acc=p.thr*F.rpm*eng*(F.e1?.60:1)*heavy-kd*F.V*F.V*(F.air?1:.5)*(1+.42*F.flapA)*(F.air&&RGP(p)?mix(.90,1.22,F.gr):1);
 if(!F.air){const water=sf.k==='water';
  acc-=F.V>.2||F.rpm>.12?(water?.18+F.V*.018:sf.k==='ground'?.75:.22):0;if(F.belly){acc=Math.min(acc,0)-6;if(F.V>3&&Math.random()<.8)add(F.x+(Math.random()-.5),sf.y+.2,F.z+(Math.random()-.5)*2,(Math.random()-.5)*7,2+Math.random()*4,F.V*.3+(Math.random()-.5)*6,[1,.72,.25,-1],.35,.5,9)}if(I.brake&&!F.belly)acc-=water?4:W.icy&&F.z<-W.L*.5?1.9:6.5;
  if(F.job.quick&&F.grade){I={...I,x:I.x*.5,y:0};In.thr=0;acc=Math.min(acc,0)-8.5}if(kin(p)==='jet'&&!water&&!F.job.quick&&(F.phase==='taxi'||F.phase==='roll'))acc=Math.min(acc,62*62/(2*.52*RW.len)*cl(F.rpm,0,1));F.V=Math.max(0,F.V+acc*dt);
  if(W.tel&&sf.y<-7){crash('That was the end of the runway. Also the end of the mesa.');return}
  if(water&&!p.float){crash('You put wheels in the ocean. The fish are delighted.');return}
  {const far=F.z>-1500?.35:1,ice=W.icy&&F.z<-W.L*.5&&!water;F.ps+=I.x*dt*1.05*cl(F.V/5,0,1)*(F.V>16?16/F.V:1)+((W.cwz?W.cw*Math.cos(F.ps)+W.cwz*Math.sin(F.ps):W.cw)*far*.0085*sm(6,16,F.V))*dt*(water?.4:1);F.icy=ice}F.ph+=(0-F.ph)*Math.min(1,dt*6);
  /* a jet is heavy: about half the runway before she will fly */const jr=kin(p)==='jet'&&!water&&!F.job.quick&&(F.phase==='taxi'||F.phase==='roll'),vr=jr?62:vs*1.12;
  const w=F.V>(jr?vr*.96:vs*.8)?cl(I.y,0,1)*.2:0;F.th+=(w-F.th)*Math.min(1,dt*3);Object.assign(F,axes(F.ps,F.th,F.ph));{const g=[Math.sin(F.ps),0,-Math.cos(F.ps)];if(F.V>4&&F.grade&&!water){const k=1-Math.exp(-dt*(F.icy?.9:5));F.d=nrm([mix(F.d[0],g[0],k),0,mix(F.d[2],g[2],k)]);const sl=Math.abs(F.d[0]*g[2]-F.d[2]*g[0]);if(sl>.10&&Math.random()<.5)add(F.x,RW.y+.2,F.z,(Math.random()-.5)*4,1,(Math.random()-.5)*4,F.icy?[.95,.97,1,.7]:[.8,.8,.82,.5],.6,1,1,3)}else F.d=g}F.wp=F.wq=0;F.g=1;F.grey=Math.max(0,F.grey-dt);
  if(F.V>vr&&F.th>.035){F.air=true;F.gam=.03;F.d=nrm([F.d[0],.03,F.d[2]]);F.y=floor+.2;if(F.grade){F.grade='';F.score=0;F.said.down=0}ev('lift')}
  else{F.y=floor;if(F.V>12&&sf.k==='ground'&&steep(F.x,F.z)>.32){crash(W.tel?'You ran out of runway. Then you ran out of mesa.':'Off the runway and into the scenery.');return}}
  F.x+=F.d[0]*F.V*dt;F.z+=F.d[2]*F.V*dt;F.vsi=0;F.stall=false;
 }else if(F.duty&&lockFly(dt,I)){if(F.done)return}
 else{const w=windAt(F.t,F.y),agl=agl0,low=agl<9,fl=F.flapA/2;
  F.stall=F.V<vs&&agl>3;const auth=cl((F.V/vs)*(F.V/vs)*.9-.2,.12,1),tb=F.turb+W.gust*.045*(1-sm(1200,2200,F.y)*.7);
  let f=F.f,r=F.r,u=F.u;const all=(a,t)=>{f=rot(f,a,t);r=rot(r,a,t);u=rot(u,a,t)};
  if(F.sp){/* a spin: nose down, going around. push and stop turning to get out */
   F.V+=(vs*.95-F.V)*Math.min(1,dt*2);all([0,1,0],-F.sp*3.3*dt);const h=crs(f,[0,1,0]),hl=Math.hypot(...h);if(hl>.05)all(nrm(h),(-.78-f[1])*2.2*dt);all(f,((F.sp*.5+r[1])*2)*dt);
   F.rec+=(I.y<-.15||I.x*F.sp<-.2)?dt:-dt*.3;F.rec=Math.max(0,F.rec);F.d=nrm([f[0]*.4,-.85,f[2]*.4]);if(F.rec>.9){F.sp=0;F.rec=0;F.V=vs*1.2;F.d=f.slice();ev('recover')}}
  else{
   const rm=2.5*(p.roll||1)*(p.turn>1?1.1:p.turn)*(low?.26:mix(1,.62,fl)),pm=(p.pit||1)*Math.min(mix(1.25,.44,fl)*(low?.85:1),4.7*9.8/Math.max(F.V,20));
   /* hold it over for a steep, steady turn. flick the same way twice for a barrel roll, which finishes itself */
   {const s=Math.sign(I.x),k=F.fk||(F.fk={s:0,t:-9,up:1});if(Math.abs(I.x)<.35)k.up=1;else if(Math.abs(I.x)>.75&&k.up){k.up=0;if(k.s===s&&F.t-k.t<.65&&agl>40&&!F.brl&&u[1]>.2){F.brl={s,a:0,t:0};k.t=-9}else{k.s=s;k.t=F.t}}}
   const B_=F.brl;if(B_){B_.t+=dt;B_.a+=Math.abs(F.wp)*dt;const kp=Math.abs(I.x)>.6&&Math.sign(I.x)===B_.s;if(u[1]<-.9&&kp)B_.h=1;if(B_.h&&!kp){B_.h=0;B_.t=0;B_.a=Math.max(B_.a,3.2)}if(B_.a>5.2&&u[1]>.75&&!B_.h||!B_.h&&B_.t>5||F.stall)F.brl=null;else I={...I,x:B_.s,y:B_.h?I.y*.6:Math.max(I.y,u[1]>.3?.22:0)}}
   const up_=B_&&B_.h;
   const bk=Math.atan2(-r[1]*Math.sign(I.x||1),u[1]),hold=B_||u[1]<=0||bk<0?1:1-sm(.80,1.28,bk);
   const bump=(Math.random()-.5)*tb*2.4+(F.e1||0)*.34;
   if(u[1]<-.2&&!B_&&Math.abs(I.x)<.2&&Math.abs(I.y)<.25&&Math.abs(r[1])<.25)F.wp+=(r[1]>=0?1:-1)*9*dt;/* let go on your back and she rolls herself upright */
   F.wp+=up_?(-r[1]*3.4-F.wp)*Math.min(1,dt*7):(I.x*rm*auth*hold+r[1]*1.55*(u[1]<0&&Math.abs(I.x)>.5?.3:1)+bump-F.wp)*Math.min(1,dt*7);F.wq+=(I.y*pm*auth-F.wq)*Math.min(1,dt*6);
   if(!isFinite(F.wp))F.wp=0;
   all(f,F.wp*dt);all(r,F.wq*dt);
   const h=crs(f,[0,1,0]),hl=Math.hypot(...h);
   if(hl>.03)all(nrm(h),-(1.05*f[1]*hl*(1-.55*Math.abs(I.y))*auth+(F.stall?.95*(f[1]>-.35?1:0):0))*dt);else if(F.stall)all(r,-1.1*dt);
   /* the last few feet: the stick works like rudder pedals, so you can kick the nose straight */
   if(agl<7&&u[1]>.7)all([0,1,0],-I.x*.95*(1-agl/9)*dt);
   if(u[1]>0)all([0,1,0],-9.8*cl(-r[1]/Math.max(.4,u[1]),-2,2)/Math.max(F.V,18)*1.35*p.turn*hl*dt);
   if(F.V<vs*1.06&&!B_&&I.y>.45&&Math.abs(I.x)>.45&&agl>90){F.spT+=dt;if(F.spT>.55){F.sp=Math.sign(I.x);F.spT=0;ev('spin')}}else F.spT=Math.max(0,F.spT-dt);
   const sink=Math.max(0,(vs*1.22-F.V)/vs)*(agl<8?.14:.34)+(u[1]<0?-u[1]*(up_h()?.015:.16):0),t=nrm([f[0],f[1]-sink,f[2]]),k=Math.min(1,dt*2.7*cl(F.V/vs/1.2,.35,1.5)),od=F.d;
   F.d=nrm([od[0]+(t[0]-od[0])*k,od[1]+(t[1]-od[1])*k,od[2]+(t[2]-od[2])*k]);
   const dd=[0,1,2].map(i=>(F.d[i]-od[i])/dt*F.V/9.8),G=dot(dd,u)+u[1];F.g+=(G-F.g)*Math.min(1,dt*6);
   F.V=cl(F.V+(acc-9.8*F.d[1]*(F.d[1]>0?.5:1.05)-Math.pow(Math.max(0,Math.abs(F.g)-1),2)*.10)*dt,8,170)}
  /* square the axes back up */f=nrm(f);r=nrm(crs(f,u));u=crs(r,f);F.f=f;F.r=r;F.u=u;syncAng();F.gam=Math.asin(cl(F.d[1],-1,1));
  /* too fast, too many Gs, upside down too long */
  const vne=vneOf(p);if(F.V>vne){F.dmg+=((F.V/vne-1)*.9+.05)*dt;F.shk=1;ev('vne');if(F.dmg>=1)return crash('The wings left without you.')}else F.shk=0;
  if(F.flapA>.3&&F.V>p.vmax*1.12){F.dmg=Math.min(.95,F.dmg+.05*dt);ev('flapfast')}
  F.grey=cl(F.grey+(F.g>4.9?(F.g-4.7)*.42:-.5)*dt,0,1.05);if(F.grey>1&&F.out<=0){F.out=1.7;F.grey=.95;ev('blackout')}
  F.inv=u[1]<-.35?F.inv+dt:0;if(F.inv>(p.id==='extra'?60:9))ev('sputter');if(!F.free&&(F.g<(up_h()?-1.6:-.3)||F.g>4.6)){F.fresh=Math.max(0,F.fresh-3.2*dt);ev('toss')}
  if(Math.abs(I.x)>.45)F.rollA+=F.wp*dt;else F.rollA*=1-Math.min(1,dt*2.5);if(I.y>.4)F.loopA+=F.wq*dt;else F.loopA*=1-Math.min(1,dt*3);
  if(Math.abs(F.rollA)>6.1){F.rollA=0;ev('trick','roll')}if(F.loopA>6.0){F.loopA=0;ev('trick','loop')}
  /* air moving up and down over ridges: rising on the windy side, sinking behind them */
  let av=0;const bi=biomeAt(F.z);const gn=bi[0]==='mtn'||bi[1]==='mtn'||bi[1]==='foothill'?1:ALP[bi[0]]||ALP[bi[1]]?.5:0;if(gn&&agl<900){const sl=(height(F.x+70,F.z)-height(F.x-70,F.z))/140;av=(gn<1?cl(w[0]*sl*1.05,-3.2,3.2):cl(w[0]*sl*2.1,-15,10))*sm(10,70,agl)*(1-sm(200,900,agl));F.turb=Math.max(F.turb,gn*(W.snow?.34:.2)*(1-sm(120,520,agl))*sm(3,9,Math.abs(w[0]))*sm(60,140,agl));if(av<-6)ev('sinkair')}
  av+=thermal();
  /* the cliff edge: wind spills over the lip and takes the air down with it */
  if(W.to==='tel'){const q=F.z-W.ap[1].z;if(q>50&&q<560&&F.y<170){av-=2.6*sm(50,150,q)*sm(560,380,q);if(q<430)ev('lip')}}
  if(F.duty){if(F.eng==='dead')av-=4.4;av+=dutyAir()}F.airv+=(av-F.airv)*Math.min(1,dt*1.6);
  const lift=1+1.05*sm(50,260,agl)+(F.climb&&!F.climb.top&&F.task===F.climb&&F.d[1]>0?.95*cl(p.vmax/60,1,2):0)+(F.climb&&F.climb.done>0&&F.d[1]<0?.95*cl(p.vmax/60,1,2)*sm(350,900,agl):0)+(hiLeg()?1.5*sm(250,900,agl):0);let vy=F.V*F.d[1]*lift+(Math.sin(F.t*7.3)*7+Math.sin(F.t*3.1)*5)*F.turb+F.airv;if(F.task&&F.task.k==='skim'&&sf.k==='water'&&agl<4.5&&vy<0)vy*=Math.max(p.float?.3:.10,agl/4.5);F.vsi=vy;
  const wk=.3+.7*sm(2,80,agl);F.drift=w[0]*mix(.85,1,sm(2,80,agl));F.x+=(F.d[0]*F.V+F.drift)*dt;F.z+=(F.d[2]*F.V+w[1]*wk)*dt;F.y+=vy*dt;{const top=hiLeg()?8600:CEIL;if(F.y>top)F.y=top}F.maxAlt=Math.max(F.maxAlt,F.y);
  const s2=surface(F.x,F.z);if(F.y<=s2.y+gh)touchdown(s2,-vy,s2.y+gh);if(F.done)return;
  if(agl<34&&F.phase==='cruise')F.low+=dt;
 }
 if(solidStep(dt))return;if(F.duty){waveTick(dt);if(F.done)return}
 /* weather */
 let t=0,rainy=0;if(F.air){for(const s of F.storms){const d=Math.hypot(F.x-s.x,F.z-s.z);if(d>s.r*1.3)continue;const k=sm(s.r*1.3,s.r*.5,d);
   if(F.y<s.base){t=Math.max(t,k*.38);rainy=Math.max(rainy,k)}else if(F.y<s.top){t=Math.max(t,k);if(k>.5&&Math.random()<dt*.16)bolt();if(F.done)return}}
  const q=F.tw;if(q){if(q.dq){/* prowling around the people you came for */q.a+=dt*.035;if(Math.hypot(q.x-F.x,q.z-F.z)<1150&&F.y<W.deck)once('spw',()=>{msg('WATERSPOUT','Steer around it');cgSay('Waterspout near your search area. Give it plenty of room.')},60);const R=540+70*Math.sin(F.t*.07);q.x=q.dq.x+Math.cos(q.a)*R;q.z=q.dq.z+Math.sin(q.a)*R}else q.x=Math.sin(F.t*.11)*(F.job.chase?70:260);t=Math.max(t,spoutHit(q,dt));if(F.done)return}
  for(const s of F.spouts||[]){s.x=spAt(s);const dz=F.z-s.z,d=Math.hypot(s.x-F.x,dz);if(d<1150&&dz>0&&F.y<W.deck&&!s.told){s.told=1;msg('WATERSPOUT','Steer around it');beep(520,.2,.07,'triangle')}if(d<600&&(s.rt=(s.rt||0)-dt)<=0){s.rt=.55;burstN(.8,.5*(1-d/600),480)}t=Math.max(t,spoutHit(s,dt));if(F.done)return}
  const H=F.hu;if(H){const dx=F.x-H.x,dz=F.z-H.z,d=Math.hypot(dx,dz)||1,k=sm(2500,1700,d)*sm(760,1050,d);if(k>0){t=Math.max(t,k*.95);rainy=Math.max(rainy,k);F.x+=dz/d*24*k*dt;F.z-=dx/d*24*k*dt;if(k>.8&&Math.random()<dt*(F.duty?.04:.07))bolt();if(F.done)return;ev('wall')}if(d<700&&!F.eye){F.eye=1;ev('eye')}}
  const inDeck=W.cov>.6&&Math.abs(F.y-W.deck)<110;if(W.snow&&inDeck){F.ice=Math.min(1,F.ice+dt*.07);if(F.ice>.35)ev('ice')}else F.ice=Math.max(0,F.ice-dt*.05);
  if(W.cov>.45&&!F.over&&F.y>W.deck+160){F.over=true;ev('ontop')}}
 {const q=liveStep(dt,F.air);rainy=Math.max(rainy,q[0]);t=Math.max(t,q[1])}bushTick();
 F.wet=rainy;F.turb+=(t*.75-F.turb)*Math.min(1,dt*(t*.75>F.turb?3:1.2));if(t>.42)ev('storm');
 if(F.phase!=='taxi'&&!F.free){const cold=1-.6*sm(300,2600,F.y);F.fresh=Math.max(0,F.fresh-dt*(.13*cold*cl(9000/W.L,.45,1)+Math.min(.6,F.turb)*.95)/(p.hold*(1+.22*upg('ice'))))}
 for(const m of lmMesh)if(m.l.n&&F.air&&F.y<1300&&!F.stamps.includes(m.l.id)&&Math.hypot(F.x-m.x,F.z-m.z)<430){F.stamps.push(m.l.id);ev('stamp',m.l)}
 /* phases */
 const dest=W.ap[1];if(F.phase==='taxi'&&F.V>13)F.phase='roll';
 if((F.phase==='taxi'||F.phase==='roll')&&F.air&&(agl0>45||F.z<-(F.job.quick?420:900))){F.phase='cruise';ev('cruise')}
 if(F.phase==='cruise'&&!F.arr&&F.z<dest.z+F.apD&&!(F.cq&&!F.cq.done)){F.phase='approach';F.snap={fresh:F.fresh,dmg:F.dmg};ev('approach')}
 if(!F.air&&F.V<(F.job.quick&&F.grade?7:2.2)){if(F.phase==='approach'&&!F.job.tj&&Math.abs(F.z-(dest.z-RW.len/2))<RW.len/2+420&&Math.abs(F.x+40)<(W.to==='ilm'?520:330)){if(F.free){if(!F.arr){F.arr=1;F.phase='cruise';if(F.belly){F.belly=0;F.gd=F.gr=1;F.dmg=0;msg('They jacked you back up','Wheels down. Take off whenever you like')}else msg('Nice one','Take off again whenever you like');chime()}}else{F.done=1;ev('arrive')}}else if(F.eng==='dead'&&F.phase!=='taxi'&&F.job.dn!==1&&!F.job.tj){F.done=1;F.dead=1;ev('arrive')}}
}
/* how wide the funnel is at your height: skinny at the bottom, fat at the top */
const twR=(l,wet)=>wet?26+l*14+Math.pow(l,3)*150:34+l*l*120;
/* what a funnel does to you. hands back how rough it is */
function spoutHit(q,dt){let t=0;const dx=q.x-F.x,dz=q.z-F.z,d=Math.hypot(dx,dz);{const l=F.y/(W.deck*.96);if(l<1&&d<twR(l,q.wet))return crash(q.wet?'You flew straight into the waterspout.':'You flew straight into the tornado.')}if(d<q.r*2&&F.y<900){const k=sm(q.r*2,40,d);t=Math.max(t,k*1.3);F.x+=(dx/d*14-dz/d*18)*k*dt;F.z+=(dz/d*14+dx/d*18)*k*dt;F.dmg=Math.min(1,F.dmg+k*k*dt*.10);if(F.dmg>=1)return crash(q.wet?'The waterspout won. They usually do.':'The tornado won. They usually do.');if(k>.2)ev('tornado')}return t}
function bolt(){F.dmg=Math.min(1,F.dmg+.13*(1-.2*upg('wick')));F.zaps++;ev('zap');if(F.dmg>=1)crash('Lightning got the last word.')}
function touchdown(s,down,floor){if(F.duty&&s.k==='water'&&seaK(F.x,F.z)>.3)return;const p=F.p,tol=p.tough*(1+.12*upg('tire'))*(W.gust>2.4?1.12:1);
 if(s.k==='water'&&!p.float)return crash('Splash. Wheels and water do not mix.');
 if(F.u[1]<.2)return crash('Upside down is the one landing nobody walks away from.');
 if(Math.abs(F.ph)>.45)return crash('Wingtip hit first.');
 /* forgot the wheels: loud, expensive, survivable */if(RGP(p)&&F.gr<.85&&!F.belly){F.belly=1;F.gd=F.gr=0;floor=surface(F.x,F.z).y+gearH();F.dmg=Math.min(.9,F.dmg+.3);burstN(1.2,.6,900);for(let k=0;k<26;k++)add(F.x+(Math.random()-.5)*2,floor-.6,F.z,(Math.random()-.5)*10,2+Math.random()*6,(Math.random()-.5)*10,[1,.7,.2,-1],.4,.8,9)}
 if(F.th<-.22)return crash('Nose first. Pull up a little before you touch.');
 if(down>6.4*tol)return crash('Way too hard. Ease up just before you touch.');
 if(s.k==='ground'&&steep(F.x,F.z)>.22)return crash((W.tel&&F.y<0&&F.z-W.ap[1].z<160&&F.z-W.ap[1].z>0?'You found the cliff. The runway is on top of it.':'That hill is not a landing strip.'));
 F.y=floor;if(down>4.7*tol){F.air=true;F.y+=.5;F.d=nrm([F.d[0],.06,F.d[2]]);F.bounces++;F.dmg=Math.min(.9,F.dmg+.12);F.fresh=Math.max(0,F.fresh-6);ev('bounce');return}
 x2Pick();const h0=F.r35&&x2()?x2().ps:0,yaw=Math.abs(Math.atan2(Math.sin(F.ps-h0),Math.cos(F.ps-h0)));F.d=nrm([F.d[0]+F.drift/Math.max(F.V,8),0,F.d[2]]);
 F.air=false;F.susV=Math.min(3.4,.7+down*.55);F.sp=0;F.gam=0;F.th=Math.max(0,F.th*.5);F.V*=.96;
 let gi=down<1.4?0:down<2.6?1:down<3.9?2:3;if(F.belly)gi=3;const miss=s.k==='ground'&&F.phase==='approach'&&F.eng!=='dead';if(miss)gi=3;/* sideways tires squeal */if(s.k!=='water'&&F.phase==='approach'){if(yaw>.19)gi=Math.min(3,gi+1);if(yaw>.40)gi=3;if(yaw>.14){burstN(.35,.3,2600,'bandpass');for(let k=0;k<14;k++)add(F.x,RW.y+.2,F.z,(Math.random()-.5)*6,1+Math.random(),(Math.random()-.5)*6,[.8,.8,.82,.5],.8,1.2,0,3)}}const g=['BUTTER','SMOOTH','FIRM','ROUGH'][gi];if((F.phase==='approach'||F.eng==='dead')&&!F.grade){F.grade=g;landScore(down,s.k==='water');if(F.belly){F.score=Math.min(F.score,35);F.nb=false;F.hint='The wheels were still up. There is a GEAR button.';critic(line('belly'))}else if(miss){F.score=Math.min(F.score,40);F.nb=false;F.hint='You landed on the grass. The runway was right there.'}if(g==='ROUGH')F.fresh=Math.max(0,F.fresh-6)}ev('down',g)}
function crash(why){if(F.done)return;if(F.duty&&dutyDown(why))return;F.done=2;F.crashed=why;F.endT=0;ev('crash',why)}
const GS=()=>F&&F.job.quick?.06:.095;
const glide=z=>RW.y+gearH()+Math.max(0,z-(W.ap[1].z-90))*GS();

/* ===== a jet rolling down the taxiway beside the runway, never on it ===== */
function trafStep(){let i=0;for(const A of W.ap){if(A.lake||!(APT[A.id]||{}).tr||Math.abs(F.z-A.z)>3200)continue;A.jt=A.jt||F.t;const g=Math.min(62,F.t-A.jt);Object.assign(F.tr[i]||(F.tr[i]={}),{on:true,x:58,y:RW.y,z:A.z-150-g*6,ps:0,th:0,k:2,big:1});i++}
 F.tr.length=i;F.busy=false}

/* robot pilot, used to prove every route can be flown */
function bot(alt=260){const I={x:0,y:0,thr:1,flap:0,brake:0},dest=W.ap[1],lane=W.float?-145:0;let tb=null,tt=null;
 const aim=(tx,tz,k=2.2)=>{let e=Math.atan2(tx-F.x,-(tz-F.z))-F.ps;e=Math.atan2(Math.sin(e),Math.cos(e));I.x=cl(e*k,-1,1);tb=I.x*.8};
 const fin=()=>{if(F.air){if(tb!=null)I.x=cl((tb-F.ph)*.9+Math.sin(F.ph)*.62,-.6,.6);if(tt!=null)I.y=cl((tt-F.th)*1.8+Math.sin(F.th)*Math.cos(F.th)*(F.flapA>1?2.2:.8),-.8,.8)}return I};
 if(RGP(F.p))F.gd=F.air&&F.phase==='cruise'?0:1;if(F.job.rev&&(F.phase==='taxi'||F.phase==='roll')){if(!F.air){aim(lane,F.z+90,3);I.thr=1;I.flap=1;if(F.V>F.p.vs*1.15)I.y=.7}else{aim(lane,F.z+500);tt=.2;I.flap=F.y>25?0:1}return fin()}
 if(F.phase==='taxi'||F.phase==='roll'){if(!F.air){if(Math.abs(F.x-lane)>5&&F.V<14){aim(lane,F.z-14);I.thr=F.V<5?.35:0}else{aim(lane,F.z-90,3);I.thr=(Math.abs(I.x)<.4||F.V>14)?1:.25}I.flap=1;if(F.V>F.p.vs*1.15)I.y=.7}else{aim(lane,F.z-500);tt=.2;I.flap=F.y>25?0:1}return fin()}
 const thr=dest.z-90,dist=F.z-thr,hold=(y,g=170)=>tt=cl((y-F.y)/g-F.vsi*.008,-.4,.42);
 {const T=nextStop();if(T&&!T.land&&!(F.tw&&Math.abs(F.z-F.tw.z)<1500)&&F.phase==='cruise'&&F.air&&F.z>T.z-20&&F.z<T.z+2600){{const q=Math.max(0,F.z-T.z)/Math.max(F.V,20);aim(T.x-(F.drift||0)*q*1.05,T.z-(q<8?60:0),3)}let a=0;const D=stopD(T);for(let d=0;d<1100*Math.max(1,F.V/58);d+=70)a=Math.max(a,height(F.x+Math.sin(F.ps)*d,F.z-Math.cos(F.ps)*d)-d*.12);hold(Math.max(T.y+80,a+(D<700?50:90)),120);if(F.task===T){const s=splashAt(T.y);if(Math.abs(s[1]-T.z)<8&&Math.abs(s[0]-T.x)<60)useBtn()}I.thr=F.V>F.p.vmax*.8?.4:1;return fin()}}
 if(F.phase==='cruise'&&dist>(F.job.quick?760:Math.min(2300,F.apD-100))){let tx=0;for(const s of F.storms){const dz=F.z-s.z;if(dz>-s.r&&dz<1100&&Math.abs(F.x-s.x)<s.r*1.6)tx=s.x+(F.x>=s.x?1:-1)*s.r*1.75}if(F.tw&&Math.abs(F.z-F.tw.z)<1500)tx=F.tw.x>0?-600:600;aim(tx,F.z-500);let ah=0;for(let d=0;d<1500*Math.max(1,F.V/58);d+=150)ah=Math.max(ah,height(F.x+Math.sin(F.ps)*d,F.z-Math.cos(F.ps)*d));hold(Math.max(Math.min(alt,150+Math.max(0,dist-1200)*.16),ah+130));return fin()}
 const w=windAt(F.t,F.y),fx=W.float&&W.ap[1].lake?-145:0;
 if(F.air){const lk=Math.max(160,Math.min(400,dist));if(F.y-RW.y-gearH()<2.2&&dist<90)aim(F.x,F.z-100,2.5);else aim(F.x-(F.x-fx)*lk/220-(F.drift||0)/Math.max(F.V,12)*lk*1.05,F.z-lk,3.2);let want=(glide(F.z)-F.y)*.35-(dist>0?F.V*GS():1.6);if(dist<=0&&F.y>RW.y+gearH()+6)want=-2.6;
  tt=cl((want-F.vsi)*.035+F.th,-.3,.3);if(F.y-RW.y-gearH()<5&&dist<80)tt=cl((-1.2-F.vsi)*.05+F.th,-.06,.2);
  I.flap=dist<1500?2:0;I.thr=dist<20?0:cl((F.p.vs*(dist<1500?1.3:1.9)-F.V)*.3+.35,0,1)}else{aim(fx,F.z-(W.icy?60:100));I.thr=0;I.brake=1;I.flap=2}
 return fin()}
