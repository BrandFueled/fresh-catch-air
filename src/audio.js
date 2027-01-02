/* ===== recorded sound: the menu tune, takeoff songs, the mountain tune, waves, gulls, tower chatter, cabin and thunder =====
   small files in audio/, fetched after the first tap. until one arrives (or if it never does) the built in sounds carry on alone.
   number = loop length in seconds. every loop file runs half a second past its end, so the seam never shows */
const AUD={menu:28.8,waves:44,tower:60,cabin:30,thunder:36,mountain:82.2742,gulls:0,takeoff:0,theme:0,chill:0,flyby:0,water1:0,water2:0,above:0,summit:0,storm:0,goodday:0,beer:0,crane:0,cgtheme:0,cgrescue:0,cgdown:0,'cg-squall':13,'cg-rain':10,'cg-rotor':10,'cg-thunder':0,'cg-release':0,horizon:0,west:0,dusk:0},AB={},AL={},AF={};let themed=0;
function auLoad(k){if(!HOSTED||!snd||AB[k]||AF[k]>Date.now())return;AF[k]=1e15;fetch('audio/'+k+'.mp3?v='+(k==='theme'?4:2)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>{/* songs are unpacked at a lower rate. same to the ear on a phone, a third less memory */let c=snd.c;if(/radio|menu|mountain|theme|chill|water|above|summit|storm|cgrescue|cgdown|horizon|west|dusk|goodday|beer|crane/.test(k))try{c=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,64,/^cg|^radio/.test(k)?24000:/horizon|west|dusk|goodday|beer|crane/.test(k)?28000:32000)}catch(e){}const p=c.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n)})).then(b=>{AB[k]=b}).catch(()=>{AF[k]=Date.now()+45000})}
const auBad=k=>!HOSTED||!AB[k]&&AF[k]&&AF[k]<1e15;
/* a loop that starts when it is wanted and is put away once it has faded out */
function lay(k,v,rate=1,tc=.6){const c=snd.c,t=c.currentTime;let L=AL[k];if(!AB[k]){if(v>0)auLoad(k);return 0}
 if(!L){if(v<=.0005)return 0;const s=c.createBufferSource(),g=c.createGain();s.buffer=AB[k];s.loop=true;s.loopStart=.12;s.loopEnd=.12+AUD[k];g.gain.value=0;s.connect(g);g.connect(snd.m);s.start(0,k==='menu'?0:.12+Math.random()*(AUD[k]-1));L=AL[k]={s,g,q:t}}
 if(v>.0005)L.q=t;else if(t-L.q>tc*7){L.s.stop();L.s.disconnect();L.g.disconnect();delete AL[k];return 0}
 L.g.gain.setTargetAtTime(v,t,tc);if(rate!==1)L.s.playbackRate.setTargetAtTime(rate,t,.12);return 1}
function once_(k,v,pan=0){if(!AB[k]){auLoad(k);return null}const c=snd.c,s=c.createBufferSource(),g=c.createGain();s.buffer=AB[k];g.gain.value=v;s.connect(g);if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(snd.m)}else g.connect(snd.m);const o={s,g,on:1};s.onended=()=>{o.on=0;if(k==='theme'){AB.theme=null;AF.theme=1e15}};s.start();return o}
const hush=(o,tc=.35)=>{if(!o||!o.on)return;o.on=0;const t=snd.c.currentTime;o.g.gain.cancelScheduledValues(t);o.g.gain.setTargetAtTime(0,t,tc);o.s.stop(t+tc*7)};
/* the in flight songs. one at a time, they fade into each other and pick up where they left off */
const SONG={cur:null,at:{},end:{},gap:0};
const isWater=()=>[0,1,2,6,7,8,9,14,15].includes(W.i);
/* a low sun over a real layer of cloud: worth climbing for */
const sunLow=()=>{const p=cl(-F.z/W.L,0,1),t=mix(W.t0,W.t1,p);return t>2.72&&t<4.45||t>.72&&t<1.7},topSide=()=>W.cov>.6&&!W.X.hurr&&sunLow(),
 /* any cloud layer you climb out on top of gets the song, once a flight. sea fog is on the ground, so that one waits for the sunset */
 overIt=()=>!W.X.hurr&&(W.wxk!=='marine'||sunLow());
/* ----- the DJ. one song at a time, picked for the light, the land and the weather, never the same one twice in a row.
   a song gets a minute or two, then there is a stretch of nothing but airplane ----- */
const MTOWN=['co','vail','den','mso','tel'],WESTL=[4,5,10,11,12,13],roughAir=()=>!!(F.duty||F.job.chase||W.X.hurr||W.snow||W.wxk==='storm'),isWest=()=>WESTL.includes(W.i);
const skyT=()=>mix(W.t0,W.t1,cl(-F.z/W.L,0,1)),duskNow=()=>{const t=skyT();return t>2.95||t<.92},highNow=()=>(F.altFt||0)>1e4,eyeNow=()=>!!(F.hu&&Math.hypot(F.x-F.hu.x,F.z-F.hu.z)<930);
const DJ={water1:[95,135],water2:[95,135],west:[80,125],summit:[75,120],dusk:[100,150],storm:[90,140],above:[999,999],horizon:[999,999]},DJV={above:.64,dusk:.60,west:.52,summit:.54,storm:.50,water1:.50,water2:.50,horizon:.64},DJL=Object.keys(DJ);
/* how long before you break out each song has to start, so the good part lands in the sunshine */
const LEAD={above:3.5,dusk:2.4,west:2.2};
function djPick(){const S=SONG,P=[],add=(k,w)=>{if(!S.end[k]&&w>0)P.push([k,w])},p=cl(-F.z/W.L,0,1);
 if(W.X.hurr)add('storm',3);
 else if(roughAir()){add('storm',3);if(W.snow&&isWest())add('west',2.5);if(duskNow()&&highNow())add('dusk',2)}
 else{const dk=duskNow(),hi=highNow()||W.cov>.6&&F.y>W.deck+60;if(isWest()){add('west',3);if(MTOWN.includes(W.from)&&p<.36||MTOWN.includes(W.to)&&p>.55)add('summit',3)}if(isWater()){add('water1',dk?.45:2);add('water2',dk?.45:2)}if(dk)add('dusk',isWest()?3.5:5);if(hi)add('dusk',3)}
 if(!P.length)return'';const L=LS.get('dj',[]),h=Array.isArray(L)?L:[];for(const q of P){const i=h.indexOf(q[0]);if(i>=0)q[1]*=[.12,.4,.75][i]??1;if(S.n&&S.n[q[0]])q[1]*=.3}
 let r=Math.random()*P.reduce((a,q)=>a+q[1],0);for(const q of P)if((r-=q[1])<=0)return q[0];return P[0][0]}
const djSaw=k=>{const L=LS.get('dj',[]),h=(Array.isArray(L)?L:[]).filter(x=>x!==k);h.unshift(k);LS.set('dj',h.slice(0,4))};
/* the song for coming up through the clouds: usually the one written for it, now and then something that suits the light */
const brkPick=()=>{const n=LS.get('bk',0);LS.set('bk',n+1);return duskNow()&&n%2?'dusk':isWest()&&n%3===2?'west':'above'};
function songTick(on,th,st){const c=snd.c,t=c.currentTime,S=SONG;if(S.f!==F){S.f=F;S.at={};S.end={};S.n={};S.gap=t+20;S.now=S.next='';S.brk='';S.brkOff=0;S.dk=null;S.vt=0;S.vz=0;S.bon=0;F.mom=0}
 const ok=on&&music&&!F.job.quick&&F.done!==2&&(F.air||F.V<4&&F.phase==='cruise')&&F.la!=null,thick=W.cov>.6&&overIt()&&F.y>W.deck*.4;
 /* ----- the moment: up through the gray and out into the sun ----- */
 if(ok&&!S.brk&&!S.brkOff&&F.air&&(thick||F.climb&&F.climb.hi||highNow()&&F.climb))S.brk=brkPick();
 /* climb rate with the bumps taken out */{const d=t-(S.vt||t);if(d>.04||!S.vt){if(d>.04&&d<1)S.vz=(S.vz||0)+((F.y-S.vy)/d-(S.vz||0))*Math.min(1,d/1.3);S.vt=t;S.vy=F.y}}
 const lead=LEAD[S.brk]||3,out_=W.deck+72,soon=thick&&S.vz>2&&(out_-F.y)/S.vz<lead,high=!thick&&highNow(),isB=S.now===S.brk&&!!S.now&&S.bon;
 let up=ok&&S.brk&&!S.end[S.brk]&&!S.brkOff&&F.phase==='cruise'&&F.t-F.la>10&&(isB?(thick?F.y>W.deck-(t-S.bt<14?320:60):highNow()||F.altFt>9200):(soon&&F.y>W.deck-160||thick&&F.y>out_||high));
 if(up&&th&&AB[S.brk]){hush(snd.th,1.2);th=false}
 if(thick&&!F.momT&&F.y>out_-8&&F.air&&F.phase==='cruise')F.momT=F.t;{const e=F.momT?F.t-F.momT:-1;F.mom=e<0?0:sm(0,1.6,e)*(1-sm(17,29,e))}
 /* after a takeoff song, a while of nothing but airplane */if(th)S.gap=t+45;
 let w='',tc=1.6,out=1.5;
 if(ok&&!th){
  if(up){w=S.brk;if(!S.bon){S.bon=1;S.bt=t;S.now=w;S.till=t+999;djSaw(w)}out=.8}
  else if(S.bon){S.bon=0;S.now='';S.gap=t+30;if(!thick||F.y<W.deck-60)out=1.1}
  if(!w&&F.t-F.la>7){
   /* the calm in the middle of a hurricane has its own */
   if(eyeNow()&&!S.end.horizon&&F.air){if(S.now!=='horizon'){S.now='horizon';S.till=t+999}out=2.4}else if(S.now==='horizon'){S.now='';S.gap=t+16;out=2.4}
   /* the sun goes down in the middle of a song: blend across instead of stopping */
   const dk=duskNow();if(S.dk===false&&dk&&S.now&&!['dusk','above','horizon'].includes(S.now)&&!roughAir()&&!S.end.dusk&&AB.dusk&&S.cur&&t-S.cur.t0>25){S.now='dusk';S.till=t+DJ.dusk[1];djSaw('dusk');S.mesh=t+9;S.dk=dk}else if(S.dk!==false||!dk||!S.now)S.dk=dk;
   if(S.now&&(t>S.till||S.end[S.now])){S.now='';S.gap=t+32+Math.random()*26;S.next='';out=3}
   if(!S.now&&t>S.gap-9&&!S.next&&F.phase==='cruise')S.next=djPick();
   if(!S.now&&S.next&&t>S.gap&&F.phase==='cruise'&&!mtnNow()&&AB[S.next]){S.now=S.next;S.next='';const q=DJ[S.now];S.till=t+q[0]+Math.random()*(q[1]-q[0]);S.n[S.now]=1;djSaw(S.now)}
   w=S.now||''}}
 if(t<(S.mesh||0)){tc=3.2;out=3.4}else if(!S.bon)tc=2.6;
 let v=0;if(w){v=DJV[w];if(S.bon){tc=.4;if(thick)v*=sm(W.deck-150,W.deck+40,F.y)}if(F.phase==='approach')v*=.6;v*=(radioT>0?.78:1)*(1-Math.min(w==='storm'||w==='horizon'?.2:.55,st*1.2))}
 /* fetch the next one before it is needed, let go of the rest */
 const dkSoon=on&&!roughAir()&&!duskNow()&&mix(W.t0,W.t1,cl(-F.z/W.L+.12,0,1))>2.95,keep=[S.now,S.next,S.brk&&!S.end[S.brk]?S.brk:'',dkSoon?'dusk':'',F&&F.hu&&!F.duty&&!S.end.horizon&&Math.hypot(F.x-F.hu.x,F.z-F.hu.z)<3600?'horizon':''];
 if(on&&F.air&&music)for(const k of keep)if(k&&!S.end[k])auLoad(k);
 const cg=F&&(F.duty||spoutJob(F.job))&&mode!=='menu';for(const k of DJL)if(AB[k]&&!(on&&keep.includes(k))&&!(S.cur&&S.cur.k===k)&&!(cg&&k==='horizon')&&!(regOn()&&(/^water/.test(k)||k===tuneNow()))){AB[k]=null;AF[k]=0}
 const q=S.cur;if(q&&q.k!==w){S.at[q.k]=q.off+t-q.t0;hush(q,F.done||!on?.5:out);S.cur=null}
 if(w&&!S.cur&&AB[w]){const s=c.createBufferSource(),g=c.createGain(),off=S.at[w]||0;s.buffer=AB[w];g.gain.value=S.bon?v:0;s.connect(g);g.connect(snd.m);const o={k:w,s,g,on:1,off,t0:t,f:F};s.onended=()=>{if(o.on){o.on=0;if(S.f===o.f){S.end[w]=1;S.gap=snd.c.currentTime+45}if(S.cur===o)S.cur=null}};s.start(0,Math.min(off,AB[w].duration-1));S.cur=o}
 if(S.cur)S.cur.g.gain.setTargetAtTime(v,t,tc)}
/* St. John runs on reggae: the two island songs back to back, from takeoff to the dock */
const jukeHear=()=>!!jukeKey()&&!(F.job&&(F.job.duty||spoutJob(F.job)))&&(mode!=='menu'||tab==='hangar'&&aisle==='radio');
const REG={cur:null,n:0,at:0},regOn=()=>!!(F&&F.job&&music&&(jukeHear()||(F.job.tj||F.job.reg)&&mode!=='menu'));
function regHush(tc){const q=REG.cur;if(!q)return;REG.at=q.off+snd.c.currentTime-q.t0;REG.cur=null;hush(q,tc)}
/* the Triangle has its own jukebox: each mission and its ride home share a song, the rest is island reggae */
const MINE=['goodday','beer','crane'],RUNTUNE={first:'goodday',city:'crane',duck:'beer',sand:'beer',volc:'water1',pirate:'crane'},LEGTUNE={36:'crane',37:'beer'};
const tuneNow=()=>{if(jukeHear())return jukeKey();const j=F.job;return(j.jump?'goodday':j.dock?'water1':j.boat?RUNTUNE[j.run]||'goodday':j.chap&&LEGTUNE[j.leg])||(REG.n%2?'water2':'water1')};
const tuneFree=keep=>{for(const k of MINE)if(k!==keep&&AB[k]){AB[k]=null;AF[k]=0}};
function regTick(){if(!regOn()){regHush(.6);REG.at=0;tuneFree();return}const c=snd.c,t=c.currentTime,k=tuneNow();
 if(REG.cur&&!REG.cur.on){REG.cur=null;REG.at=0;REG.n++}
 else if(REG.cur&&REG.cur.k!==k){regHush(.6);REG.at=0}
 tuneFree(k);auLoad(k);
 /* the other reggae side only loads near the end of this one, so a phone holds one at a time */const o=k==='water1'?'water2':k==='water2'?'water1':'';if(o){const q=REG.cur;if(q&&q.k===k&&AB[k]&&AB[k].duration-(q.off+t-q.t0)<30)auLoad(o);else if(AB[o]&&!(SONG.cur&&SONG.cur.k===o)){AB[o]=null;AF[o]=0}}

 if(!REG.cur&&AB[k]){const s=c.createBufferSource(),g=c.createGain(),off=Math.min(REG.at,AB[k].duration-1);s.buffer=AB[k];g.gain.value=0;s.connect(g);g.connect(snd.m);const o={k,s,g,on:1,off,t0:t};s.onended=()=>{o.on=0};s.start(0,off);REG.cur=o}
 if(REG.cur)REG.cur.g.gain.setTargetAtTime((radioT>0?.40:.52)*(mode==='talk'||mode==='end'?.75:1),t,.8)}
const mtnNow=()=>AL.mountain&&snd.c.currentTime-AL.mountain.q<.2;
const CAB={cub:1.06,c172:1,bvr:.80,goose:.85,porter:1.2,extra:1.28,stear:.72};
function auTick(on,T,V,qk){const c=snd.c,t=c.currentTime,q=mode==='pause'||mode==='photo',gd=['menu','end','walk','talk'].includes(mode);if(q||!sound){vHold();if(CGM.cur){CGM.at[CGM.cur.k]=CGM.cur.off+t-CGM.cur.t0;hush(CGM.cur,.1);CGM.cur=null}const o=SONG.cur;if(o){SONG.at[o.k]=o.off+t-o.t0;hush(o,.1);SONG.cur=null}regHush(.1);return}
 const A=mode==='end'||on&&F.z<-W.L/2?W.ap[1]:W.ap[0],mt=mode!=='menu'&&A.dry&&A.id!=='ks',sea=!A.dry&&A.id!=='stl',agl=on?F.y-gnd(F.x,F.z):0,low=on&&agl<70&&saltAt(F.x,F.z)&&height(F.x,F.z)<0;
 /* bring files in a few at a time: the tune first, then whatever the next minute needs */
 auLoad('menu');if(AB.menu||auBad('menu')){auLoad('waves');auLoad('theme')}if(mode==='walk'||mode==='talk'||on){for(const k of['takeoff','cabin','tower','gulls','flyby',themed?'chill':'theme'])auLoad(k);if(mt)auLoad('mountain')}
 const cg=cgmTick();dutySnd();const th=snd.th&&snd.th.on;lay('menu',!cg&&music&&gd&&!regOn()&&!(mt&&AB.mountain)?(mode==='menu'||mode==='end'?.62:.34):0,1,gd?.9:1.3);
 /* Colorado and Montana have their own tune: on foot, through the takeoff, then it drifts off as you climb away */
 if(on&&F.air&&F.la==null)F.la=F.t;lay('mountain',!cg&&music&&!th&&!regOn()&&mt&&!F.job.quick?(gd?.42:on&&F.phase!=='approach'&&F.z>-W.L/2&&(F.la==null||F.t-F.la<24)?.46:0):0,1,on&&F.air?4:.9);
 lay('waves',gd&&sea?(mode==='menu'?.16:.30):low?.26*(1-agl/70)*(1+SEA.k*1.3):0,1,1);
 /* gulls come and go, only by salt water */
 if(sea&&(gd||on&&F.y<90)){if(!(snd.gn>0))snd.gn=t+5+Math.random()*8;if(t>snd.gn){const g=once_('gulls',mode==='menu'?.13:gd?.24:.12,Math.random()*1.2-.6);if(g){snd.gl=g;snd.gn=t+38+Math.random()*45}}}else{hush(snd.gl,1);if(snd.gn<t+3)snd.gn=t+6}
 /* the other pilots on the radio, faint, at both ends of the trip */
 lay('tower',on&&voice&&!th&&!F.job.quick&&(F.phase==='taxi'||F.phase==='roll'||F.phase==='approach')&&F.done!==1?(F.duty?.03:radioT>0?.05:.11):0,1,.7);
 lay('cabin',on&&CAB[kin(F.p)]&&F.eng!=='dead'?(.07+T*.20)*(F.air?1:.6)*qk*(th?.6:1)*(vBusy()?.65:1):0,on?(CAB[kin(F.p)]||1)*(.80+.18*T+V*.0014):1,.25);
 /* thunder rolls in as you get close, and rain when you are under it */
 let st=0;if(on){for(const s of F.storms){const d=Math.hypot(F.x-s.x,F.z-s.z);st=Math.max(st,sm(s.r*3.6,s.r*1.1,d)*.40)}if(F.tw)st=Math.max(st,sm(1700,400,Math.hypot(F.x-F.tw.x,F.z-F.tw.z))*.42);if(F.hu)st=Math.max(st,F.eye&&Math.hypot(F.x-F.hu.x,F.z-F.hu.z)<760?.04:.4);const un=F.y<W.deck?1:.15;st=Math.max(st,(F.wet||0)*.5,W.rain*.30*un)}lay('thunder',F&&F.duty?st*.3:st,1,1);songTick(on&&!regOn()&&!(F&&(F.duty||spoutJob(F.job)||F.job.tj||F.job.reg)),th,st);regTick();
 /* the roll: an airplane getting going, and the first time after opening the game, a tune to go with it */
 const roll=on&&!F.air&&In.thr>.45&&F.V>3&&F.phase!=='approach'&&!F.done;if(roll&&!F.tkS&&kin(F.p)!=='jet'){const o=once_('takeoff',.42);if(o){F.tkS=1;snd.tk=o}}if(on&&!F.air&&F.V<2)F.tkS=0;
 /* the big song gets the first takeoff of the day. after that a mellow one, except in the mountains, which have their own */
 if(roll&&music&&!regOn()&&!F.job.quick&&!F.duty&&!spoutJob(F.job)&&!F.job.tj&&!F.job.reg&&!F.muS&&!(snd.th&&snd.th.on)){let o=themed?null:once_('theme',.56);if(o)themed=1;else if(!(mt&&AB.mountain)&&t>(snd.mz||0))o=once_('chill',.60);if(o){F.muS=1;snd.th=o;o.t0=t;snd.mz=t+100}else if(mt&&themed)F.muS=1}
 /* that other airplane, timed so the loudest part lands as it goes by */
 {const p=LV.pl;if(on&&!W.float&&F.air&&p&&!F.fb&&F.t>25){const k=F.t-25,x=p.x+p.vx*k-F.x,z=p.z+p.vz*k-F.z,vx=p.vx-F.d[0]*F.V,vz=p.vz-F.d[2]*F.V,s=-(x*vx+z*vz)/(vx*vx+vz*vz+1),m=Math.hypot(x+vx*s,z+vz*s,p.y-F.y);if(s>0&&s<4.9&&m<800){const o=once_('flyby',.55*(1-m/950),x+vx*(s+2)>0?.5:-.5);if(o){F.fb=1;snd.fb=o}}}
  if((mode==='walk')&&!W.float&&!mt&&(APT[A.id]||{}).tr&&t>(snd.fz||(snd.fz=t+6))){if(once_('flyby',.22,.3))snd.fz=t+70}}
 {const q=snd.th;if(q&&q.on&&q.t0){const e=t-q.t0;if(e>36||F.air&&agl>90&&e>24)hush(q,1.7)}}
 if(!on||F.done===2){hush(snd.tk);hush(snd.th,.5);hush(snd.fb)}if(!music)hush(snd.th,.2)}
