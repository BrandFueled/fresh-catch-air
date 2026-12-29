/* ===== sound: engine, weather, radio, a little island music ===== */
let snd=null,sound=LS.get('sound',true),voice=LS.get('voice',true),music=LS.get('music',true);
function sndStart(){if(!sound)return;try{if(!snd){const c=new(window.AudioContext||window.webkitAudioContext)(),m=c.createGain();m.connect(c.destination);const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const noise=(type,f,q=.7)=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=c.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(m);s.start();return{fl,g}};
 const o1=c.createOscillator(),o2=c.createOscillator(),lp=c.createBiquadFilter(),eg=c.createGain();o1.type='sawtooth';o2.type='square';lp.type='lowpass';lp.frequency.value=320;eg.gain.value=0;const am=c.createGain(),lf=c.createOscillator(),ld=c.createGain(),o3=c.createOscillator(),g3=c.createGain();lf.type='triangle';lf.frequency.value=8;ld.gain.value=0;lf.connect(ld);ld.connect(am.gain);o3.type='sawtooth';g3.gain.value=0;o3.connect(g3);g3.connect(lp);o3.start();lf.start();o1.connect(lp);o2.connect(lp);lp.connect(am);am.connect(eg);eg.connect(m);o1.start();o2.start();
 const rf=c.createBiquadFilter(),rf2=c.createBiquadFilter(),rad=c.createGain();rf.type='highpass';rf.frequency.value=480;rf2.type='lowpass';rf2.frequency.value=2300;rad.gain.value=1.5;rad.connect(rf);rf.connect(rf2);rf2.connect(m);const mg=c.createGain();mg.gain.value=0;mg.connect(m);
 snd={lf,ld,o3,g3,whine:noise('bandpass',2600,3.5),c,m,b,o1,o2,lp,eg,mg,rad,wind:noise('bandpass',500),rain:noise('highpass',2500),hiss:noise('bandpass',1700,.9),sea:noise('lowpass',420),roar:noise('lowpass',400,.5),next:0,at:0,st:0}}snd.c.resume();snd.m.gain.value=1}catch(e){snd=null}}
function beep(f,d=.15,v=.08,type='sine',at=0,to,out){if(!snd||!sound)return;const c=snd.c,t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(out||snd.m);o.start(t);o.stop(t+d+.02)}
function burstN(d,v,f,type='lowpass',at=0,out){if(!snd||!sound)return;const c=snd.c,t=c.currentTime+at,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=snd.b;fl.type=type;fl.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(fl);fl.connect(g);g.connect(out||snd.m);s.start(t,Math.random());s.stop(t+d)}
const tap=()=>{beep(660,.05,.04,'triangle');beep(990,.06,.03,'triangle',.03)},chime=()=>[0,4,7,12].forEach((s,i)=>beep(523*Math.pow(2,s/12),.3,.07,'triangle',i*.07));
/* tower messages are text only and silent. the click, static and mumble were too harsh */
function stopSpeak(){if(snd){const h=snd.hiss.g.gain;h.cancelScheduledValues(snd.c.currentTime);h.setValueAtTime(0,snd.c.currentTime)}}
function blip(t){if(!snd||!sound||!voice)return;for(let k=0;k<Math.min(26,t.length/3);k++)if(Math.random()<.85){const f=150+hs(k,t.length)*70;beep(f,.07,.05,'triangle',k*.075,f*(.8+Math.random()*.35))}}
/* f base pitch, k how much it climbs with power, r the second voice, lp how muffled, lf/d the chug, t1/t2 tone shapes, rf/rg/rk engine roar */
const ENG={cub:{f:25,k:44,v:.2,r:1.507,lp:230,lk:420,g:.050,gk:.045,lf:8,lfk:24,d:.72,dk:.75,un:1,t1:'square',t2:'triangle',rf:260,rk:300,rg:.02,rgk:.05},
 c172:{f:41,k:50,v:.2,r:2.003,lp:260,lk:420,g:.045,gk:.050,lf:15,lfk:30,d:.12,dk:.6,t1:'sawtooth',t2:'square',rf:420,rk:500,rg:.03,rgk:.06},
 bvr:{f:16,k:24,v:.10,r:1.26,lp:140,lk:230,g:.095,gk:.075,lf:7,lfk:14,d:.80,dk:.35,un:1,t1:'sawtooth',t2:'sawtooth',rf:180,rk:260,rg:.05,rgk:.12},
 goose:{f:20,k:29,v:.12,r:1.5,r3:1.031,lp:170,lk:300,g:.060,gk:.050,lf:10,lfk:18,d:.42,dk:.5,t1:'sawtooth',t2:'triangle',rf:240,rk:360,rg:.05,rgk:.11},
 porter:{f:58,k:52,v:.12,r:3.01,lp:700,lk:1300,g:.018,gk:.024,lf:26,lfk:20,d:.10,dk:.5,jet:.55,wf:1150,wk:1500,t1:'triangle',t2:'sine',rf:900,rk:900,rg:.05,rgk:.08},
 extra:{f:38,k:82,v:.34,r:1.507,lp:420,lk:1500,g:.048,gk:.070,lf:16,lfk:40,d:.34,dk:.7,t1:'sawtooth',t2:'sawtooth',rf:600,rk:900,rg:.03,rgk:.08},
 stear:{f:14,k:25,v:.10,r:1.33,lp:200,lk:300,g:.080,gk:.070,lf:5.5,lfk:13,d:.92,dk:.35,un:1,t1:'square',t2:'sawtooth',rf:200,rk:200,rg:.04,rgk:.08},
 jet:{f:62,k:40,v:.05,r:2.01,lp:160,lk:200,g:.006,gk:.008,lf:30,lfk:20,d:.02,dk:.5,jet:1,wf:2300,wk:2600,t1:'sine',t2:'sine',rf:380,rk:1500,rg:.09,rgk:.20}};
function sndTick(){if(!snd)return;if(F&&F.p){const w=mode==='fly'&&!F.done&&!F.air&&F.V>5&&surface(F.x,F.z).k==='water'?Math.min(1,F.V/24):0;F.spray=(F.spray||0)+(w-(F.spray||0))*(w>(F.spray||0)?.12:.03)}const c=snd.c,t=c.currentTime,on=mode==='fly'&&F&&F.done!==2,T=on?F.rpm:0,V=on?F.V:0,E=ENG[F&&F.p?F.p.id:'cub']||ENG.cub,ck=on&&inCk(),opn=on&&SPEC[F.p.id].open===2,f=E.f+T*E.k+V*E.v,isl=mode==='menu'||mode==='walk'||mode==='end';
 /* settle into the cruise: after a quarter minute of steady flying the engine drops back and lets the wind have it. move the power, dive or hit weather and it comes right back */
 if(!on||!F.air||F.t<(snd.ft||0)||Math.abs(In.thr-(snd.lt??0))>.16||F.turb>.35||F.V>F.p.vmax*1.1||F.sp||F.phase==='approach'&&!snd.ap){snd.lt=In.thr;snd.lo=t}snd.ap=on&&F.phase==='approach';snd.ft=on?F.t:0;const qn=on?sm(13,22,t-(snd.lo??t)):0,qk=1-.72*qn,rc=AL.cabin?.72:1,thk=snd.th&&snd.th.on?.7:1;auTick(on,T,V,qk);
 if(snd.o1.type!==E.t1)snd.o1.type=E.t1;if(snd.o2.type!==E.t2)snd.o2.type=E.t2;snd.roar.fl.frequency.setTargetAtTime((E.rf+T*E.rk)*(ck&&!opn?.6:1)*(1-.35*qn),t,.12);snd.roar.g.gain.setTargetAtTime(on?(E.rg+T*E.rgk)*qk*rc*thk:0,t,.2);
 snd.o1.frequency.setTargetAtTime(f,t,.06);snd.o2.frequency.setTargetAtTime(f*E.r,t,.06);snd.o3.frequency.setTargetAtTime(f*(E.r3||1),t,.06);snd.g3.gain.setTargetAtTime(E.r3?.8:0,t,.1);snd.lp.frequency.setTargetAtTime((E.lp+T*E.lk)*(ck&&!opn?.72:1)*(1-.25*qn),t,.08);snd.eg.gain.setTargetAtTime(on?(E.g+T*E.gk)*qk*rc*thk:0,t,qn>0&&qn<1?.6:.1);
 /* the lope: how uneven it sounds, mostly at idle */snd.lf.frequency.setTargetAtTime(E.lf+T*E.lfk,t,.08);snd.ld.gain.setTargetAtTime(on?E.d*(1-T*E.dk)*(E.un&&T<.4?.7+.6*hs(Math.floor(t*9),3):1):0,t,.05);
 snd.whine.fl.frequency.setTargetAtTime((E.wf||1500)+T*(E.wk||2600),t,.25);snd.whine.g.gain.setTargetAtTime(on&&E.jet?(.02+T*.07)*E.jet*qk:0,t,.25);
 snd.wind.g.gain.setTargetAtTime(on&&F.air?(1-.35*qn)*(Math.min(.24,V*.0011+Math.max(0,V/F.p.vmax-.85)*.26)+Math.min(.1,F.turb*.13))*(opn?1.9:ck?.42:1):0,t,.15);const under=on&&F.y<W.deck?1:.1;snd.rain.g.gain.setTargetAtTime(on?((W.rain*.045*under)+(F.wet||0)*.08)*(AL.thunder?.5:1)+(F.skm?.16:0)+(F.spray||0)*.17:0,t,.2);
 snd.sea.g.gain.setTargetAtTime(isl&&!AL.waves?.05+.035*Math.sin(t*.7):0,t,.4);
 if(on&&F.stall&&t>snd.next){beep(880,.18,.08,'square');snd.next=t+.32}
 {const pan=isl&&music&&auBad('menu');snd.mg.gain.setTargetAtTime(pan?1:0,t,.5);if(!pan)return}
 /* steel pan over a lazy bass */
 const ch=[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],bt=60/92/2;if(snd.at<t-1)snd.at=t+.1;while(snd.at<t+.25){const s=snd.st++,a=snd.at-t,q=ch[(s>>3)%4],r=130.8,N=(k,d,v,y,m=1)=>beep(r*m*Math.pow(2,k/12),d,v,y,a,0,snd.mg);
  if(s%8===0||s%8===3||s%8===6)N(q[0]-12,.34,.075,'triangle');if(s%2===1)burstN(.04,.012,7000,'highpass',a,snd.mg);
  const h=hs(s%64,Math.floor(s/64)%4+3);if(h<.62){const k=q[Math.floor(h*97)%3]+(h>.4?12:0);N(k,.5,.035,'sine',4);N(k,.22,.014,'sine',12.02);N(k,.12,.010,'triangle',8)}
  snd.at+=bt*(s%2?.88:1.12)}}
