/* ===== recorded sound: the menu tune, the takeoff tune, waves, gulls, tower chatter, cabin and thunder =====
   small files in audio/, fetched after the first tap. until one arrives (or if it never does) the built in sounds carry on alone.
   number = loop length in seconds. every loop file runs half a second past its end, so the seam never shows */
const AUD={menu:28.8,waves:44,tower:60,cabin:30,thunder:36,gulls:0,takeoff:0,theme:0},AB={},AL={},AF={};let themed=0;
function auLoad(k){if(!HOSTED||!snd||AB[k]||AF[k]>Date.now())return;AF[k]=1e15;fetch('audio/'+k+'.mp3?v=1').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>{const p=snd.c.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n)})).then(b=>{AB[k]=b}).catch(()=>{AF[k]=Date.now()+45000})}
const auBad=k=>!HOSTED||!AB[k]&&AF[k]&&AF[k]<1e15;
/* a loop that starts when it is wanted and is put away once it has faded out */
function lay(k,v,rate=1,tc=.6){const c=snd.c,t=c.currentTime;let L=AL[k];if(!AB[k]){if(v>0)auLoad(k);return 0}
 if(!L){if(v<=.0005)return 0;const s=c.createBufferSource(),g=c.createGain();s.buffer=AB[k];s.loop=true;s.loopStart=.12;s.loopEnd=.12+AUD[k];g.gain.value=0;s.connect(g);g.connect(snd.m);s.start(0,k==='menu'?0:.12+Math.random()*(AUD[k]-1));L=AL[k]={s,g,q:t}}
 if(v>.0005)L.q=t;else if(t-L.q>tc*7){L.s.stop();L.s.disconnect();L.g.disconnect();delete AL[k];return 0}
 L.g.gain.setTargetAtTime(v,t,tc);if(rate!==1)L.s.playbackRate.setTargetAtTime(rate,t,.12);return 1}
function once_(k,v,pan=0){if(!AB[k]){auLoad(k);return null}const c=snd.c,s=c.createBufferSource(),g=c.createGain();s.buffer=AB[k];g.gain.value=v;s.connect(g);if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(snd.m)}else g.connect(snd.m);const o={s,g,on:1};s.onended=()=>{o.on=0};s.start();return o}
const hush=(o,tc=.35)=>{if(!o||!o.on)return;o.on=0;const t=snd.c.currentTime;o.g.gain.cancelScheduledValues(t);o.g.gain.setTargetAtTime(0,t,tc);o.s.stop(t+tc*7)};
const CAB={cub:1.06,c172:1,bvr:.80,goose:.85,porter:1.2,extra:1.28,stear:.72};
function auTick(on,T,V,qk){const c=snd.c,t=c.currentTime,q=mode==='pause'||mode==='photo',gd=['menu','end','walk','talk'].includes(mode);if(q||!sound)return;
 const A=on&&F.z<-W.L/2?W.ap[1]:W.ap[0],sea=!A.dry&&A.id!=='stl',agl=on?F.y-gnd(F.x,F.z):0,low=on&&agl<70&&saltAt(F.x,F.z)&&height(F.x,F.z)<0;
 /* bring files in a few at a time: the tune first, then whatever the next minute needs */
 auLoad('menu');if(AB.menu||auBad('menu')){auLoad('waves');auLoad('theme')}if(mode==='walk'||mode==='talk'||on)for(const k of['takeoff','cabin','tower','gulls'])auLoad(k);
 const th=snd.th&&snd.th.on;lay('menu',music&&gd?(mode==='menu'||mode==='end'?.62:.34):0,1,gd?.9:1.3);
 lay('waves',gd&&sea?(mode==='menu'?.16:.30):low?.26*(1-agl/70):0,1,1);
 /* gulls come and go, only by salt water */
 if(sea&&(gd||on&&F.y<90)){if(!(snd.gn>0))snd.gn=t+5+Math.random()*8;if(t>snd.gn){const g=once_('gulls',mode==='menu'?.13:gd?.24:.12,Math.random()*1.2-.6);if(g){snd.gl=g;snd.gn=t+38+Math.random()*45}}}else{hush(snd.gl,1);if(snd.gn<t+3)snd.gn=t+6}
 /* the other pilots on the radio, faint, at both ends of the trip */
 lay('tower',on&&voice&&!th&&!F.job.quick&&(F.phase==='taxi'||F.phase==='roll'||F.phase==='approach')&&F.done!==1?(radioT>0?.05:.11):0,1,.7);
 lay('cabin',on&&CAB[F.p.id]&&F.eng!=='dead'?(.07+T*.20)*(F.air?1:.6)*qk*(th?.6:1):0,on?(CAB[F.p.id]||1)*(.80+.18*T+V*.0014):1,.25);
 /* thunder rolls in as you get close, and rain when you are under it */
 let st=0;if(on){for(const s of F.storms){const d=Math.hypot(F.x-s.x,F.z-s.z);st=Math.max(st,sm(s.r*3.6,s.r*1.1,d)*.40)}if(F.tw)st=Math.max(st,sm(1700,400,Math.hypot(F.x-F.tw.x,F.z-F.tw.z))*.42);if(F.hu)st=Math.max(st,F.eye&&Math.hypot(F.x-F.hu.x,F.z-F.hu.z)<760?.04:.4);const un=F.y<W.deck?1:.15;st=Math.max(st,(F.wet||0)*.5,W.rain*.30*un)}lay('thunder',st,1,1);
 /* the roll: an airplane getting going, and the first time after opening the game, a tune to go with it */
 const roll=on&&!F.air&&In.thr>.45&&F.V>3&&F.phase!=='approach'&&!F.done;if(roll&&!F.tkS&&F.p.id!=='jet'){const o=once_('takeoff',.42);if(o){F.tkS=1;snd.tk=o}}if(on&&!F.air&&F.V<2)F.tkS=0;
 if(roll&&!themed&&music&&!F.job.quick){const o=once_('theme',.66);if(o){themed=1;snd.th=o}}
 if(!on||F.done===2){hush(snd.tk);hush(snd.th,.5)}if(!music)hush(snd.th,.2)}
