/* ===== things that happen while you fly: weather desk, drops, storm spotting, and very rarely, trouble ===== */
let ASK=null;
const cash=(n,why)=>{F.bonus+=n;const e=document.createElement('div');e.className='pop';e.innerHTML=`+${money(n)}<small>${why}</small>`;$('#pops').appendChild(e);setTimeout(()=>e.remove(),2300);[0,7,12].forEach((s,i)=>beep(660*Math.pow(2,s/12),.18,.06,'triangle',i*.06))};
const trophy=()=>{};
const mixup=a=>a.map((v,i)=>[Math.random(),v,i]).sort((p,q)=>p[0]-q[0]);
function ask(o){ASK={...o,left:o.time||18,tot:o.time||18};const m=mixup(o.a);ASK.right=m.findIndex(q=>q[2]===(o.ok||0));if(o.keep){ASK.right=o.ok}const L=o.keep?o.a:m.map(q=>q[1]);$('#ask').innerHTML=`<b>${o.who||'Weather desk'}</b><p>${o.q}</p>${L.map((t,i)=>`<button data-a="${i}">${t}</button>`).join('')}<div class="tm"><i></i></div>`;$('#ask').hidden=false;$('#radio').classList.remove('on')}
function closeAsk(){ASK=null;$('#ask').hidden=true}
function answer(i){const A=ASK;if(!A||A.done)return;A.done=1;const ok=i===A.right,b=$('#ask').querySelectorAll('button');b.forEach((e,k)=>{e.disabled=true;if(k===A.right)e.classList.add('ok');else if(k===i)e.classList.add('no')});if(A.cb)A.cb(ok,i);
 if(A.quiz){if(ok){SAVE.wx=(SAVE.wx||0)+1;SAVE.wxs=(SAVE.wxs||0)+1;F.quizOk=(F.quizOk||0)+1;cash(Math.min(400,100+50*(SAVE.wxs-1)),SAVE.wxs>1?SAVE.wxs+' in a row':'Nice call');}else{SAVE.wxs=0;beep(200,.3,.06,'sawtooth',0,140)}store()}
 if(A.why){const p=document.createElement('p');p.className='why';p.textContent=(ok?'Yep. ':'Nope. ')+A.why;$('#ask').appendChild(p)}setTimeout(()=>{if(ASK===A)closeAsk()},A.why?3600:1300)}
function quiz(){const q=QUIZ[draw1('quiz',QUIZ.map((_,i)=>i))];ask({q:q[0],a:q[1],why:q[2],quiz:1})}
function useBtn(){const T=F.task;if(T&&T.k==='duty')return dutyDrop(T);if(T&&T.k==='stop')return dropStop(T);if(T&&(T.k==='drop'||T.k==='qdrop')&&!T.p){T.p={x:F.x,y:F.y-1.6,z:F.z,vx:F.d[0]*F.V+(F.drift||0),vy:F.d[1]*F.V,vz:F.d[2]*F.V};tap()}}
function evTick(dt){if(!F||F.done){if(ASK)closeAsk();return}
 F.ride=(F.ride||0)+((F.turb+W.gust*.03*(1-sm(1200,2200,F.y)))-(F.ride||0))*Math.min(1,dt*.15);
 if(ASK){if(!ASK.done){ASK.left-=dt;$('#ask .tm i').style.width=Math.max(0,ASK.left/ASK.tot*100)+'%';if(ASK.left<=0||F.phase!=='cruise'||F.sp||F.out>0){closeAsk()}}}
 stopTick(dt);climbTick(dt);extraTick(dt);
 const T=F.task;if(T){if(T.k==='skim'||T.k==='balloon')taskTick(T,dt);  else if(T.k==='drop'||T.k==='qdrop'){const p=T.p;if(p){p.vy-=9.8*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vx*=1-dt*.12;p.vz*=1-dt*.12;if(p.y<=gnd(p.x,p.z)+.4){const d=Math.hypot(p.x-T.x,p.z-T.z);splash(p.x,gnd(p.x,p.z),p.z,!!T.w);burstN(.3,.3,900);F.task=null;const ft_=Math.round(d*3.28);if(d<26){T.bull=1;msg('BULLSEYE',ft_+' feet off');for(let k=0;k<3;k++)splash(T.x,2,T.z,true);chWin(T)}else if(d<75){msg('Got it',ft_+' feet off. They hooked it');chWin(T)}else msg('Missed by '+ft_+' feet','Land and try again');if(d<75){SAVE.dropOk=1;store()}}}else if(F.z<T.z-90)chMiss('Missed the drop','They will order a pizza')}}
 /* one weather question, only on long flights, once things are calm */
 if(F.job.quick||F.free||F.duty||F.asked||W.L<12000||F.phase!=='cruise'||ASK||F.turb>.3||F.sp||F.climb&&!F.climb.done)return;
 if(F.z<-W.L*.42&&F.z-W.ap[1].z>F.apD+2200&&F.y-gnd(F.x,F.z)>160){F.asked=1;quiz()}}
