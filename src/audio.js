/* ===== recorded sound: the menu tune, takeoff songs, the mountain tune, waves, gulls, tower chatter, cabin and thunder =====
   small files in audio/, fetched after the first tap. until one arrives (or if it never does) the built in sounds carry on alone.
   number = loop length in seconds. every loop file runs half a second past its end, so the seam never shows */
const AUD={menu:28.8,waves:44,tower:60,cabin:30,thunder:36,mountain:82.2742,gulls:0,takeoff:0,theme:0,chill:0,flyby:0,water1:0,water2:0,above:0,summit:0,storm:0,cgtheme:0,cgrescue:0,cgdown:0,'cg-squall':13,'cg-rain':10,'cg-rotor':10,'cg-thunder':0,'cg-release':0,'cg-mayday':0},AB={},AL={},AF={};let themed=0;
function auLoad(k){if(!HOSTED||!snd||AB[k]||AF[k]>Date.now())return;AF[k]=1e15;fetch('audio/'+k+'.mp3?v='+(k==='theme'?4:2)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>{/* songs are unpacked at a lower rate. same to the ear on a phone, a third less memory */let c=snd.c;if(/menu|mountain|theme|chill|water|above|summit|storm|cgrescue|cgdown/.test(k))try{c=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,64,/^cg/.test(k)?24000:32000)}catch(e){}const p=c.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n)})).then(b=>{AB[k]=b}).catch(()=>{AF[k]=Date.now()+45000})}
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
/* two more. one for the high country, on the way out of a mountain town or coming up on one, now and then.
   one for bad weather: rescues, snow over the passes, storm chases and hurricanes. never both on one flight */
const MTOWN=['co','vail','den','mso','tel'],roughAir=()=>!!(F.duty||F.job.chase||W.X.hurr||W.snow||W.wxk==='storm');
function pickSong(){const a=MTOWN.includes(W.from),b=MTOWN.includes(W.to),n=LS.get('sx',0);F.sx={k:''};if(F.job.quick)return;LS.set('sx',n+1);const mt=a||b;if(roughAir()&&!(W.snow&&mt&&n%2))F.sx={k:'storm'};else if(mt&&n%3!==2)F.sx={k:'summit',late:b&&(!a||n%2===1)}}
function sxNow(){if(!F.sx)pickSong();const q=F.sx,p=cl(-F.z/W.L,0,1),s=F.t-F.la;if(!q.k||SONG.end[q.k])return'';if(SONG.cur&&SONG.cur.k===q.k)return q.k;if(F.phase!=='cruise')return'';if(q.k==='storm')return s>(F.duty?22:46)&&p<.7?'storm':'';return(q.late?p>.52:s>44&&p<.5)?'summit':''}
function songTick(on,th,st){const c=snd.c,t=c.currentTime,S=SONG;if(S.f!==F){S.f=F;S.at={};S.end={};S.gap=0;F.sg=null}/* after a takeoff song, a while of nothing but airplane */if(th)S.gap=t+45;
 const up=on&&music&&overIt()&&!S.end.above&&F.air&&F.phase==='cruise'&&F.la!=null&&F.t-F.la>18&&!(F.climb&&!F.climb.done&&!F.climb.hi)&&F.y>W.deck+(S.cur&&S.cur.k==='above'?-40:110);
 if(up&&th&&AB.above){hush(snd.th,1.6);th=false}
 let w=null,v=0;if(on&&music&&!th&&!F.job.quick&&F.done!==2&&(F.air||F.V<4&&F.phase==='cruise')&&F.la!=null&&F.t-F.la>7){
  if(up){w='above';v=.62}
  else if(sxNow()){if(!mtnNow()&&t>S.gap){w=F.sx.k;v=w==='storm'?.50:.54}}
  else if(isWater()&&!roughAir()&&!(mtnNow()&&AL.mountain)){if(!F.sg){F.sg='water'+(1+(LS.get('sg',0)&1));LS.set('sg',LS.get('sg',0)+1)}if(S.end[F.sg]&&t>S.gap){const o=F.sg==='water1'?'water2':'water1';if(!S.end[o])F.sg=o}if(!S.end[F.sg]&&t>S.gap){w=F.sg;v=.50}}
  if(F.phase==='approach')v*=.6;v*=(radioT>0?.75:1)*(1-Math.min(w==='storm'?.22:.6,st*1.2))}
 /* have the next one ready before it is needed, and let go of what is not */
 if(on&&F.air&&music){if(overIt()&&F.y>W.deck*.45&&!S.end.above)auLoad('above');if(F.sx&&F.sx.k&&!S.end[F.sx.k]&&(!F.sx.late||-F.z>W.L*.4))auLoad(F.sx.k);if(F.sg&&!S.end[F.sg])auLoad(F.sg)}
 if(!on)for(const k of['water1','water2','above','summit','storm'])if(AB[k]&&!(S.cur&&S.cur.k===k)){AB[k]=null;AF[k]=0}
 const q=S.cur;if(q&&q.k!==w){S.at[q.k]=q.off+t-q.t0;hush(q,F.done||!on?.5:1.5);S.cur=null}
 if(w&&!S.cur){if(!AB[w])auLoad(w);else{const s=c.createBufferSource(),g=c.createGain(),off=S.at[w]||0;s.buffer=AB[w];g.gain.value=0;s.connect(g);g.connect(snd.m);const o={k:w,s,g,on:1,off,t0:t,f:F};s.onended=()=>{if(o.on){o.on=0;if(S.f===o.f){S.end[w]=1;S.gap=snd.c.currentTime+45}if(S.cur===o)S.cur=null;if(AB[w]){AB[w]=null;AF[w]=0}}};s.start(0,Math.min(off,AB[w].duration-1));S.cur=o}}
 if(S.cur)S.cur.g.gain.setTargetAtTime(v,t,S.cur.k==='above'?2.2:1.6)}
const mtnNow=()=>AL.mountain&&snd.c.currentTime-AL.mountain.q<.2;
const CAB={cub:1.06,c172:1,bvr:.80,goose:.85,porter:1.2,extra:1.28,stear:.72};
function auTick(on,T,V,qk){const c=snd.c,t=c.currentTime,q=mode==='pause'||mode==='photo',gd=['menu','end','walk','talk'].includes(mode);if(q||!sound){if(CGM.cur){CGM.at[CGM.cur.k]=CGM.cur.off+t-CGM.cur.t0;hush(CGM.cur,.1);CGM.cur=null}const o=SONG.cur;if(o){SONG.at[o.k]=o.off+t-o.t0;hush(o,.1);SONG.cur=null}return}
 const A=mode==='end'||on&&F.z<-W.L/2?W.ap[1]:W.ap[0],mt=mode!=='menu'&&A.dry&&A.id!=='ks',sea=!A.dry&&A.id!=='stl',agl=on?F.y-gnd(F.x,F.z):0,low=on&&agl<70&&saltAt(F.x,F.z)&&height(F.x,F.z)<0;
 /* bring files in a few at a time: the tune first, then whatever the next minute needs */
 auLoad('menu');if(AB.menu||auBad('menu')){auLoad('waves');auLoad('theme')}if(mode==='walk'||mode==='talk'||on){for(const k of['takeoff','cabin','tower','gulls','flyby',themed?'chill':'theme'])auLoad(k);if(mt)auLoad('mountain')}
 const cg=cgmTick();dutySnd();const th=snd.th&&snd.th.on;lay('menu',!cg&&music&&gd&&!(mt&&AB.mountain)?(mode==='menu'||mode==='end'?.62:.34):0,1,gd?.9:1.3);
 /* Colorado and Montana have their own tune: on foot, through the takeoff, then it drifts off as you climb away */
 if(on&&F.air&&F.la==null)F.la=F.t;lay('mountain',!cg&&music&&!th&&mt&&!F.job.quick?(gd?.42:on&&F.phase!=='approach'&&F.z>-W.L/2&&(F.la==null||F.t-F.la<24)?.46:0):0,1,on&&F.air?4:.9);
 lay('waves',gd&&sea?(mode==='menu'?.16:.30):low?.26*(1-agl/70)*(1+SEA.k*1.3):0,1,1);
 /* gulls come and go, only by salt water */
 if(sea&&(gd||on&&F.y<90)){if(!(snd.gn>0))snd.gn=t+5+Math.random()*8;if(t>snd.gn){const g=once_('gulls',mode==='menu'?.13:gd?.24:.12,Math.random()*1.2-.6);if(g){snd.gl=g;snd.gn=t+38+Math.random()*45}}}else{hush(snd.gl,1);if(snd.gn<t+3)snd.gn=t+6}
 /* the other pilots on the radio, faint, at both ends of the trip */
 lay('tower',on&&voice&&!th&&!F.job.quick&&(F.phase==='taxi'||F.phase==='roll'||F.phase==='approach')&&F.done!==1?(radioT>0?.05:.11):0,1,.7);
 lay('cabin',on&&CAB[F.p.id]&&F.eng!=='dead'?(.07+T*.20)*(F.air?1:.6)*qk*(th?.6:1):0,on?(CAB[F.p.id]||1)*(.80+.18*T+V*.0014):1,.25);
 /* thunder rolls in as you get close, and rain when you are under it */
 let st=0;if(on){for(const s of F.storms){const d=Math.hypot(F.x-s.x,F.z-s.z);st=Math.max(st,sm(s.r*3.6,s.r*1.1,d)*.40)}if(F.tw)st=Math.max(st,sm(1700,400,Math.hypot(F.x-F.tw.x,F.z-F.tw.z))*.42);if(F.hu)st=Math.max(st,F.eye&&Math.hypot(F.x-F.hu.x,F.z-F.hu.z)<760?.04:.4);const un=F.y<W.deck?1:.15;st=Math.max(st,(F.wet||0)*.5,W.rain*.30*un)}lay('thunder',F&&F.duty?st*.3:st,1,1);songTick(on&&!(F&&(F.duty||spoutJob(F.job))),th,st);
 /* the roll: an airplane getting going, and the first time after opening the game, a tune to go with it */
 const roll=on&&!F.air&&In.thr>.45&&F.V>3&&F.phase!=='approach'&&!F.done;if(roll&&!F.tkS&&F.p.id!=='jet'){const o=once_('takeoff',.42);if(o){F.tkS=1;snd.tk=o}}if(on&&!F.air&&F.V<2)F.tkS=0;
 /* the big song gets the first takeoff of the day. after that a mellow one, except in the mountains, which have their own */
 if(roll&&music&&!F.job.quick&&!F.duty&&!spoutJob(F.job)&&!F.muS&&!(snd.th&&snd.th.on)){let o=themed?null:once_('theme',.56);if(o)themed=1;else if(!(mt&&AB.mountain)&&t>(snd.mz||0))o=once_('chill',.60);if(o){F.muS=1;snd.th=o;o.t0=t;snd.mz=t+100}else if(mt&&themed)F.muS=1}
 /* that other airplane, timed so the loudest part lands as it goes by */
 {const p=LV.pl;if(on&&F.air&&p&&!F.fb&&F.t>25){const k=F.t-25,x=p.x+p.vx*k-F.x,z=p.z+p.vz*k-F.z,vx=p.vx-F.d[0]*F.V,vz=p.vz-F.d[2]*F.V,s=-(x*vx+z*vz)/(vx*vx+vz*vz+1),m=Math.hypot(x+vx*s,z+vz*s,p.y-F.y);if(s>0&&s<4.9&&m<800){const o=once_('flyby',.55*(1-m/950),x+vx*(s+2)>0?.5:-.5);if(o){F.fb=1;snd.fb=o}}}
  if((mode==='walk')&&!mt&&(APT[A.id]||{}).tr&&t>(snd.fz||(snd.fz=t+6))){if(once_('flyby',.22,.3))snd.fz=t+70}}
 {const q=snd.th;if(q&&q.on&&q.t0){const e=t-q.t0;if(e>36||F.air&&agl>90&&e>24)hush(q,1.7)}}
 if(!on||F.done===2){hush(snd.tk);hush(snd.th,.5);hush(snd.fb)}if(!music)hush(snd.th,.2)}
