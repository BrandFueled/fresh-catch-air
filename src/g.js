/* ===== sound: engine, weather, radio, a little island music ===== */
let snd=null,sound=LS.get('sound',true),voice=LS.get('voice',true),music=LS.get('music',true);
function sndStart(){if(!sound)return;try{if(!snd){const c=new(window.AudioContext||window.webkitAudioContext)(),m=c.createGain();m.connect(c.destination);const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const noise=(type,f,q=.7)=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=c.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(m);s.start();return{fl,g}};
 const o1=c.createOscillator(),o2=c.createOscillator(),lp=c.createBiquadFilter(),eg=c.createGain();o1.type='sawtooth';o2.type='square';lp.type='lowpass';lp.frequency.value=320;eg.gain.value=0;o1.connect(lp);o2.connect(lp);lp.connect(eg);eg.connect(m);o1.start();o2.start();
 const rf=c.createBiquadFilter(),rf2=c.createBiquadFilter(),rad=c.createGain();rf.type='highpass';rf.frequency.value=480;rf2.type='lowpass';rf2.frequency.value=2300;rad.gain.value=1.5;rad.connect(rf);rf.connect(rf2);rf2.connect(m);const mg=c.createGain();mg.gain.value=0;mg.connect(m);
 snd={c,m,b,o1,o2,lp,eg,mg,rad,wind:noise('bandpass',500),rain:noise('highpass',2500),hiss:noise('bandpass',1700,.9),sea:noise('lowpass',420),next:0,at:0,st:0}}snd.c.resume();snd.m.gain.value=1}catch(e){snd=null}}
function beep(f,d=.15,v=.08,type='sine',at=0,to,out){if(!snd||!sound)return;const c=snd.c,t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(out||snd.m);o.start(t);o.stop(t+d+.02)}
function burstN(d,v,f,type='lowpass',at=0,out){if(!snd||!sound)return;const c=snd.c,t=c.currentTime+at,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=snd.b;fl.type=type;fl.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(fl);fl.connect(g);g.connect(out||snd.m);s.start(t,Math.random());s.stop(t+d)}
const tap=()=>{beep(660,.05,.04,'triangle');beep(990,.06,.03,'triangle',.03)},chime=()=>[0,4,7,12].forEach((s,i)=>beep(523*Math.pow(2,s/12),.3,.07,'triangle',i*.07));
/* text only voices: a radio key click, a bed of static and a muffled mumble you can almost understand */
function stopSpeak(){if(snd){const h=snd.hiss.g.gain;h.cancelScheduledValues(snd.c.currentTime);h.setValueAtTime(0,snd.c.currentTime)}}
function squelch(n=30){if(!snd||!sound||!voice)return;const c=snd.c,t=c.currentTime,L=Math.min(2.6,.5+n*.018),h=snd.hiss.g.gain;stopSpeak();burstN(.05,.24,2200,'bandpass');h.setValueAtTime(.04,t+.03);for(let k=0;k<L/.085;k++){const a=.08+k*.085+Math.random()*.02;if(Math.random()<.74){const f=135+hs(k,n)*85;for(const[m,v]of[[1,.020],[4.1+hs(k,3)*5,.012]])beep(f*m,.07,v,'sawtooth',a,f*m*(.85+Math.random()*.3),snd.rad)}}h.setValueAtTime(.04,t+L);h.setValueAtTime(.17,t+L+.01);h.exponentialRampToValueAtTime(.0008,t+L+.2)}
function blip(t){if(!snd||!sound||!voice)return;for(let k=0;k<Math.min(26,t.length/3);k++)if(Math.random()<.85){const f=150+hs(k,t.length)*70;beep(f,.07,.05,'triangle',k*.075,f*(.8+Math.random()*.35))}}
function sndTick(){if(!snd)return;const c=snd.c,t=c.currentTime,on=mode==='fly'&&F&&F.done!==2,T=on?F.rpm:0,V=on?F.V:0,f=30+T*52+V*.22,isl=mode==='menu'||mode==='walk'||mode==='end';
 snd.o1.frequency.setTargetAtTime(f,t,.06);snd.o2.frequency.setTargetAtTime(f*1.507,t,.06);snd.lp.frequency.setTargetAtTime(170+T*380,t,.08);snd.eg.gain.setTargetAtTime(on?.045+T*.06:0,t,.1);
 snd.wind.g.gain.setTargetAtTime(on&&F.air?Math.min(.22,V*.0011+Math.max(0,V-60)*.0022)+Math.min(.1,F.turb*.13):0,t,.15);const under=on&&F.y<W.deck?1:.1;snd.rain.g.gain.setTargetAtTime(on?(W.rain*.045*under)+(F.wet||0)*.08+(F.skm?.16:0):0,t,.2);
 snd.sea.g.gain.setTargetAtTime(isl?.05+.035*Math.sin(t*.7):0,t,.4);
 if(on&&F.stall&&t>snd.next){beep(880,.18,.08,'square');snd.next=t+.32}
 snd.mg.gain.setTargetAtTime(isl&&music?1:0,t,.5);if(!isl||!music)return;
 /* steel pan over a lazy bass */
 const ch=[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],bt=60/92/2;if(snd.at<t-1)snd.at=t+.1;while(snd.at<t+.25){const s=snd.st++,a=snd.at-t,q=ch[(s>>3)%4],r=130.8,N=(k,d,v,y,m=1)=>beep(r*m*Math.pow(2,k/12),d,v,y,a,0,snd.mg);
  if(s%8===0||s%8===3||s%8===6)N(q[0]-12,.34,.075,'triangle');if(s%2===1)burstN(.04,.012,7000,'highpass',a,snd.mg);
  const h=hs(s%64,Math.floor(s/64)%4+3);if(h<.62){const k=q[Math.floor(h*97)%3]+(h>.4?12:0);N(k,.5,.035,'sine',4);N(k,.22,.014,'sine',12.02);N(k,.12,.010,'triangle',8)}
  snd.at+=bt*(s%2?.88:1.12)}}
