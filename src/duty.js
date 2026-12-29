/* ===== Coast Guard mode: search in bad weather, find them, and stay until somebody has them =====
   every incident works two ways. come down and drop a pack, or stay up and hold the signal. either one brings the crew in */
const CGI=PLANES.findIndex(p=>p.duty);ENG.cg={...ENG.porter,un:1,v:(ENG.porter.v||.1)*1.05};CAB.cg=.76;
const DUTY={
 last:{n:'Last known position',e:'🚤',d:'Find a missing skiff and guide the cutter to it',b:'Two people on a white skiff, overdue since this morning',pay:1800,leg:14,L:11500,wx:'squall',wm:.8,gm:.8,t0:2,t1:2.7,
  call:'Rescue 2305, two people overdue in a white skiff off the Banks. We have a weak beacon and not much else. Go find them.',
  q:[{h:'skiff',go:'the skiff',f:.45,x:[900,1300],n:2,by:'cutter',dr:1}],
  got:'Cutter has both of them. Cold, soaked and very happy to see a boat.'},
 drift:{n:'The long drift',e:'🟠',d:'A raft, a strong current and three people aboard',b:'Find a drifting life raft with three people aboard',pay:2200,leg:9,L:11500,wx:'rain',wm:1,gm:1,t0:2.3,t1:3,
  call:'Rescue 2305, sailboat went down overnight. Three in a raft, drifting fast. The beacon is moving, so trust the signal and not the map.',
  q:[{h:'raft',go:'the raft',f:.45,x:[260,620],n:3,by:'helo',dr:3.2}],
  got:'Three aboard. One of them is still holding the cooler.'},
 radio:{n:'Broken radio',e:'📡',d:'Fly above the storm and relay a disabled sailboat',b:'Hold above the clouds and relay two bearings on a sailboat',pay:2600,leg:8,L:13500,wx:'overcast',wm:1,gm:1,t0:2.9,t1:3.6,
  call:'Rescue 2305, a sailboat lost its mast and most of its radio. We only hear them from on top. Climb above the clouds and be our ears.',
  q:[{h:'sail',go:'the sailboat',f:.50,x:[200,480],n:2,by:'helo',dr:1,up:1}],
  got:'Two aboard, and a very wet dog. Nobody mentioned a dog.'},
 island:{n:'Cut-off island',e:'🏝️',d:'Medicine and a radio, two drops, one squall line',b:'Drop medicine and a radio at two camps cut off by the storm',pay:3000,leg:0,L:13000,wx:'storm',wm:1.1,gm:1,t0:1.7,t1:2.4,
  call:'Rescue 2305, the bridge is closed and two camps are cut off. One needs medicine, one needs a radio. Watch the cells between them.',
  q:[{h:'camp',go:'the first camp',f:.27,it:'Medicine for the first camp',n:0,ok:'They got it. Somebody down there is dancing.'},{h:'camp',go:'the second camp',f:.57,it:'A radio for the second camp',n:0,ok:'Radio check. Loud and clear. First thing they asked for was pizza.'}],
  got:'Both camps are set. Good flying in that mess.'},
 night:{n:'Night watch',e:'🌙',d:'Strobe lights in the dark. Not all of them are people',b:'Four people in the water after dark. Look for their strobes',pay:3600,leg:7,L:13500,wx:'storm',wm:1,gm:1,t0:4.55,t1:5,
  call:'Rescue 2305, four people in the water, wearing strobes. There are buoys out there too, so make sure what you are looking at.',
  q:[{h:'swim',go:'the strobes',f:.36,x:[180,520],n:4,by:'helo',dr:1.4,dark:1,decoy:2}],
  got:'Four aboard. All four. Go get some coffee.'},
 hurr:{n:'Hurricane window',e:'🌀',d:'Two crews, one hurricane. One of them is in the eye',b:'Two crews, one hurricane. One of them is in the eye',pay:4500,leg:9,L:14500,wx:'hurr',wm:1,gm:1,t0:2.4,t1:3.1,
  call:'Rescue 2305, two crews are down in this thing. One outside the wall, one drifting in the eye. Nobody will blame you for turning around.',
  q:[{h:'raft',go:'the first raft',f:.27,x:[260,560],n:3,by:'helo',dr:2.2},{h:'sail',go:'the crew in the eye',f:.5,x:[60,260],n:2,by:'helo',dr:.6}],
  got:'Five people are going home tonight. That was some flying.'}};
const DORD=Object.keys(DUTY).filter(k=>!DUTY[k].hide),cgOpen=k=>{const i=DORD.indexOf(k);return!i||!!(SAVE.cg&&SAVE.cg.d&&SAVE.cg.d[DORD[i-1]])},cgUnlocked=()=>Object.keys(SAVE.best).length>=3||!!SAVE.cg;
const dutyJob=k=>{const D=DUTY[k];return{duty:k,leg:D.leg,dir:1,L:D.L,wx:D.wx,wm:D.wm,gm:D.gm,t0:D.t0,t1:D.t1,fish:'yellowtail',lb:0,mod:'',seed:rnd(999),pay:D.pay,rev:0}};
const dutyRow=()=>{if(!cgUnlocked())return'';const n=DORD.filter(k=>SAVE.cg&&SAVE.cg.d&&SAVE.cg.d[k]).length;return`<button class="row_ sm" data-fv="cg"><i>🛟</i><span class="mid"><b>Coast Guard</b><small>${n?`${SAVE.cg.ppl||0} people brought home. ${n} of ${DORD.length} rescues`:'Bad weather, people in the water, and a loaner plane'}</small></span><strong>›</strong></button>`};
const dutyUI=()=>`<div class="cgw"><div class="cgh"><button class="cgb" data-fv="home" aria-label="Back">‹ Back</button><b>COAST GUARD</b><small>Rescue 2305${SAVE.cg&&SAVE.cg.ppl?` · ${SAVE.cg.ppl} people home safe`:''}</small></div><p>Watch the fuel. The white mark is what it takes to get home. Stay past it and you might be the next one in the water.</p>${DORD.map((k,i)=>{const D=DUTY[k],o=cgOpen(k),dn=SAVE.cg&&SAVE.cg.d&&SAVE.cg.d[k];return`<button class="cgr ${dn?'dn':''}" data-cg="${k}" ${o?'':'disabled'}><em>${dn?'✓':i+1}</em><span><b>${D.n}</b><small>${o?D.d:'Finish the one before it'}</small></span><strong>${money(D.pay)}</strong></button>`}).join('')}</div>`;
/* ----- where everybody is ----- */
function placeDuty(){F.duty=null;const k=F.job.duty;if(!k)return;const D=DUTY[k],sd=(F.job.seed||0)+W.i*17,Q=[];
 D.q.forEach((o,n)=>{let b=null;for(let i=0;i<900&&!b;i++){const f=o.f+(hs(i,sd+n)-.5)*(o.h==='camp'?.22:.05),z=-W.L*f;
   if(o.h==='camp'){const x=ax(chain(az(z)))+(hs(sd+i,n)<.5?-1:1)*(34+hs(i,n+sd+3)*200);let ok=Math.abs(ax(x)-chain(az(z)))>30&&steep(x,z)<.5&&Math.abs(z)>1900&&z>W.ap[1].z+F.apD+500&&!Q.some(q=>Math.abs(q.z-z)<2600);for(let a=0;a<8&&ok;a++)if(height(x+Math.cos(a*.785)*17,z+Math.sin(a*.785)*17)<.9)ok=false;if(ok)b=[x,z,height(x,z)]}
   else{const x=(hs(sd,n+5)<.5&&W.i!==14?-1:1)*(o.x[0]+hs(sd+i,n)*(o.x[1]-o.x[0]));let ok=true;for(let a=0;a<8&&ok;a++)for(const r of[60,190])if(height(x+Math.cos(a*.785)*r,z+Math.sin(a*.785)*r)>-2)ok=false;if(ok)b=[x,z,0]}}
  if(!b)b=[(o.x||[300])[0],-W.L*o.f,o.h==='camp'?Math.max(1,height(300,-W.L*o.f)):0];
  const a=hs(sd,n+9)*6.283,camp=o.h==='camp';Q.push({...o,k:'duty',x:b[0],z:b[1],y:b[2],a,ea:hs(sd,n+11)*6.283,er:k==='last'?560:860,fix:0,pm:1e9,look:0,t:0,left:camp?3:2,items:[],ok:0,seen:camp?1:0,can:camp?1:0,st:{wet:!camp,go:o.go},dv:[Math.cos(a)*(o.dr||0),Math.sin(a)*(o.dr||0)],
   dc:Array.from({length:o.decoy||0},(_,j)=>{const c=hs(sd,j+30)*6.283+j*2.6,r=620+hs(sd,j+40)*420;return{x:b[0]+Math.cos(c)*r,z:b[1]+Math.sin(c)*r,t:0,done:0}})})});
 F.duty={D,k,q:Q,ppl:0,packs:0,fuel:1,cap:(CGX[k]||CGX.last).cap,need:0,sea:0};if(k==='kyle'&&F.job.down){const q=Q[0],L=W.L;let[x,z]=F.job.down;z=cl(z,-L+F.apD+1300,-2300);const ok=(x,z)=>{for(let a=0;a<8;a++)if(height(x+Math.cos(a*.785)*90,z+Math.sin(a*.785)*90)>-3)return false;return true};let b=null;for(let r=0;r<2200&&!b;r+=60)for(let a=0;a<10&&!b;a++){const X=x+Math.cos(a*.628)*r,Z=cl(z+Math.sin(a*.628)*r,-L+F.apD+1300,-2300);if(ok(X,Z))b=[X,Z]}if(b){q.x=b[0];q.z=b[1]}q.y=0;F.storms=F.storms.filter(s=>Math.hypot(s.x-q.x,s.z-q.z)>s.r+520)}SEA.k=F.duty.sea=(CGX[k]||CGX.last).sea;const E=Q.filter(q=>q.h!=='camp');F.storms=F.storms.filter(s=>!E.some(q=>Math.hypot(s.x-q.x,s.z-q.z)<s.r+520));W.shower=null;
 for(const q of Q)if(q.h==='camp'){W.stops.push({k:'x',done:1,ok:0,st:{},id:'camp',sc:'camp',x:q.x,z:q.z,y:q.y,left:0,items:[]});sceneMesh('camp')}sceneMesh('items');sceneMesh('cutter')}
/* until they are found the arrow only knows roughly. every good pass over the beacon tightens it up */
const dutyAim=q=>{if(q.seen)return{k:'duty',x:q.x,z:q.z,st:{go:Cap(q.go)}};const r=[q.er,170,0][Math.min(2,q.fix)];return{k:'duty',x:q.x+Math.cos(q.ea)*r,z:q.z+Math.sin(q.ea)*r,st:{go:q.fix?'Beacon':'Search area'}}};
const barH=v=>`<span class="rd"><i style="width:${Math.round(cl(v,0,1)*20)*5}%"></i></span>`,dDots=q=>Array.from({length:q.h==='camp'?3:2},(_,i)=>`<i class="${q.left>i?'on':''}"></i>`).join('');
const dutyCue=q=>q.h==='camp'?q.it+' '+dDots(q):q.ass?(q.by==='cutter'?'Cutter is on the way':q.r&&q.r.up>0?'Bringing them up':'Helicopter inbound'):q.seen?'Drop a pack or circle '+barH(q.t/18):q.up&&F.y>W.deck+40?`Hold the signal ${barH(q.rt/9)} ${(q.rn||0)+1} of 2`:`Find ${q.go} ${barH(q.sig||0)}`;
const dutyTip=q=>{if(q.ass)return'';if(q.seen){const s=stopD(q)<2300&&F.y-q.y<900?stopTip(q):'';return s==='Circle back, or keep going'?'Circle back around':s}if(q.up&&F.y<W.deck+40&&!q.fix)return'Climb above the clouds';if(q.up)return q.msg||'';return q.sig>.12&&q.fall>1.2?'Signal is fading. Turn back':''};
const cgSay=(t,w)=>radio(t,w||'Coast Guard');
/* ----- the search ----- */
function dutyFound(q,how){q.seen=1;q.can=1;q.t=0;msg(q.h==='me'?"That's him":(q.h==='swim'||q.h==='me')?'There they are':'Found them',q.h==='me'?'He is waving. Drop a pack or stay close':`${q.n} people. Drop a pack or stay close`);cgSay(how==='fix'?`That's a solid fix. ${q.by==='cutter'?'Cutter':'Helicopter'} is turning toward them. Get them a pack, or circle and hold the signal.`:`We see your report. ${q.by==='cutter'?'Cutter':'Helicopter'} is rolling. Get them a pack, or circle and hold the signal.`);[0,5,9].forEach((s,i)=>beep(620*Math.pow(2,s/12),.2,.06,'triangle',i*.09))}
function dutyAssist(q,how){if(q.ass)return;q.ass=1;q.can=0;q.left=0;const c=q.by==='cutter',a=q.ea+2.2,R=c?430:1500;q.r={k:c?'cutter':'helo',x:q.x+Math.cos(a)*R,z:q.z+Math.sin(a)*R,y:c?0:150,a,v:0,up:0,out:0,R0:R};cgSay(how==='pack'?`They've got your pack. ${c?'Cutter':'Helicopter'} is almost there.`:`Signal's good. ${c?'Cutter':'Helicopter'} has them in sight.`)}
function dutyDone(q,ok){const D=F.duty;q.done=ok?1:-1;if(ok)q.dt=F.t;if(F.task===q)F.task=null;if(ok){q.ok=1;D.ppl+=q.n;cheer();if(q.h==='me')msg('Got him',`Now get both of you home to ${PL[W.to].n}`);else if(q.n)msg(`${q.n} people safe`,q===D.q[D.q.length-1]?`Now get home to ${PL[W.to].n}`:'One more crew out there')}
 if(D.q.every(q=>q.done)){D.all=1;const w=D.q.filter(q=>q.ok).length;setTimeout(()=>{if(F&&F.duty===D&&w)cgSay(D.D.got)},ok&&q.n?2600:200)}else if(ok&&q.ok&&q.okl)cgSay(q.okl)}
function dutyTick(dt){fuelTick(dt);dutyWx(dt);if(F.done&&!F.down&&F.done!==1)return;if(F.phase==='roll'&&F.V>8)once('dgo',()=>cgSay(pick(['Rescue 2305, cleared for takeoff. Bring them home.','Cleared for takeoff. Wind is all over the place. Go get them.',"You're cleared. Everybody else is staying inside today."])),1e9);const D=F.duty,air=F.air&&F.phase==='cruise';
 for(const q of D.q){/* the current does what it wants */if(q.dr&&!q.ass&&F.t>8){const x=q.x+q.dv[0]*dt,z=q.z+q.dv[1]*dt;if(height(x+q.dv[0]*30,z+q.dv[1]*30)<-1.5){q.x=x;q.z=z}else{q.dv[0]*=-1;q.dv[1]*=-1}}
  for(const p of q.items)if(!p.dn){p.vy-=9.8*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vx*=1-dt*.12;p.vz*=1-dt*.12;p.r=(p.r||0)+dt*5;p.a=(p.a||0)+dt;const s=surface(p.x,p.z),g=Math.max(s.y,q.st.wet?0:-1e9);if(p.y<=g+.3){p.y=g;p.dn=1;p.wet=s.k==='water';dutyLand(q,p)}}else if(q.ok!==1&&q.dr){p.x+=q.dv[0]*dt;p.z+=q.dv[1]*dt}
  respTick(q,dt)}
 if(F.done)return;const q=D.q.find(q=>!q.done);if(!q){if(F.task&&F.task.k==='duty')F.task=null;return}
 if(F.phase==='approach'){for(const o of D.q)if(!o.done){if(o.ass){o.done=1;o.ok=1;D.ppl+=o.n}else o.done=-1}D.late=1;if(!D.all){D.all=1;cgSay(D.q.some(o=>o.ok)?D.D.got:'Another crew is taking it from here. Come on in and get some rest.')}return}
 if(!air)return;F.task=q;const d=q.d=Math.hypot(q.x-F.x,q.z-F.z);
 if(q.ass)return;
 if(F.z<q.z-1700)once('dpast'+D.q.indexOf(q),()=>cgSay(q.h==='camp'?'You went past them. Turn around if you can.':q.seen?'Do not lose them. Come back around.':'Signal is behind you now. Turn around if you can.'),1e9);
 if(F.z<q.z-3600||F.z<W.ap[1].z+F.apD+60&&d>1500){q.done=-1;F.task=null;cgSay('We will send another crew to that one. Keep going.');if(D.q.every(q=>q.done))D.all=1;return}
 if(q.h==='camp'){if(d<2600)once('dcamp'+D.q.indexOf(q),()=>cgSay('Orange smoke marks the camp. Put it as close as you can.'),1e9);return}
 for(const o of q.dc)if(!o.done){const e=Math.hypot(o.x-F.x,o.z-F.z);if(e<520&&F.y<760){o.t+=dt;if(o.t>.7){o.done=1;cgSay("That one's just a buoy. Keep looking.")}}}
 if(!q.seen){const s=cl(1-(d-150)/3000,0,1);q.fall=s<(q.sig||0)-1e-5?(q.fall||0)+dt:0;q.sig=s;
  /* the beacon ticks faster and higher as you close in */
  if(s>.03&&radioT<=0){q.bt=(q.bt||0)-dt;if(q.bt<=0){q.bt=mix(2.2,.42,s);beep(480+s*520,.085,.03,'sine')}}
  if(d<3000)once('dsig'+D.q.indexOf(q),()=>cgSay(q.up&&F.y<W.deck?'We lose them down in the clouds. Climb on top and hold steady.':'Picking up a beacon. It gets faster as you get closer.'),1e9);
  if(q.up&&F.y>W.deck+40){/* on top of the weather: hold one spot in the sky, then another */
   const a=Math.atan2(F.x-q.x,F.z-q.z),far=!q.b1||Math.hypot(F.x-q.b1[0],F.z-q.b1[1])>800;q.msg=d>2300?'Get closer to the signal':q.rn&&!far?'Move along for a second bearing':'';if(d<2300&&far){q.rt=(q.rt||0)+dt;if(q.rt>=9){q.rt=0;q.rn=(q.rn||0)+1;beep(880,.2,.06,'triangle');if(q.rn===1){q.b1=[F.x,F.z];cgSay("First bearing is good. Keep going, we need one more from another spot.")}else{q.fix=2;q.seen=1;q.can=1;dutyAssist(q,'relay');msg('Both bearings in','Helicopter is headed down to them')}}}return}
  /* a pass: the signal peaks, then drops off */
  if(d<q.pm)q.pm=d;else if(d>q.pm+150&&q.pm<1500){const p=[F.x,F.z];if(!q.lp||Math.hypot(p[0]-q.lp[0],p[1]-q.lp[1])>420){q.lp=p;q.fix++;q.pm=1e9;if(q.fix>=2)return dutyFound(q,'fix');msg('First fix','Come back across the signal');cgSay('Good, that narrows it down. Turn around and cross it once more.')}else q.pm=d}
  const eye=F.hu&&Math.hypot(q.x-F.hu.x,q.z-F.hu.z)<760,clr=eye||W.cov<.6||F.y<W.deck+30,rng=q.dark?820:D.k==='last'?820:660,fr=((q.x-F.x)*F.f[0]+(q.z-F.z)*F.f[2])/(d||1);
  if(d<rng&&clr&&fr>-.25){q.look+=dt;if(q.look>.9)dutyFound(q,'eyes')}else q.look=Math.max(0,q.look-dt)}
 else{const R=1200+Math.max(0,F.y-300)*.7;if(d<R)q.t+=dt;if(q.t>=18)dutyAssist(q,'hold')}}
function dutyDrop(q){if(!q.can||q.left<=0||q.ass||q.items.some(p=>!p.dn)||stopD(q)>2600)return;const e=dropEta(q),v={vx:F.d[0]*F.V+(F.drift||0),vy:F.d[1]*F.V,vz:F.d[2]*F.V};if(e.off<130+F.V*1.2){const h=Math.max(1,(F.y-q.y)/40+1.2);v.vx+=(q.x-e.at[0])*.45/h;v.vz+=(q.z-e.at[1])*.45/h}q.left--;q.items.push({x:F.x,y:F.y-1.8,z:F.z,...v});tap();burstN(.25,.2,600);if(snd&&sound)once_('cg-release',.95)}
function dutyLand(q,p){const d=Math.hypot(p.x-q.x,p.z-q.z),ft_=Math.round(d*3.28/10)*10,D=F.duty;splash(p.x,p.y,p.z,!!p.wet);burstN(.3,.3,900);if(q.done||q.ass)return;
 if(d<HIT){D.packs++;if(q.h==='camp'){q.okl=q.ok;const s=D.q.find(o=>!o.done&&o!==q);W.stops.forEach(T=>{if(T.x===q.x&&T.z===q.z)T.ok=1});q.done=1;q.ok=1;if(F.task===q)F.task=null;cheer();msg(d<BULL?'BULLSEYE':'Delivered',s?'One more camp':`Now get home to ${PL[W.to].n}`);cgSay(DUTY[D.k].q[D.q.indexOf(q)].ok);if(!s)D.all=1}else{msg(d<BULL?'Right to them':'They can reach it','Help is almost there');dutyAssist(q,'pack')}}
 else if(q.left>0)msg('Missed by '+ft_+' feet','Come back around and try again');else{q.can=0;msg('Missed by '+ft_+' feet',q.h==='camp'?'Another crew will bring more':'Out of packs. Circle and hold the signal');if(q.h==='camp'){q.done=-1;if(F.task===q)F.task=null;if(D.q.every(o=>o.done))D.all=1}}}
/* ----- the crew that does the hard part ----- */
function respTick(q,dt){const r=q.r;if(!r)return;r.t=(r.t||0)+dt;
 if(r.k==='cutter'){if(!r.at){const dx=q.x-r.x,dz=q.z-r.z,d=Math.hypot(dx,dz)||1,v=Math.min(30,8+d*.12);r.ps=Math.atan2(dx,-dz);r.v=v;if(d<19)r.at=1;else{r.x+=dx/d*v*dt;r.z+=dz/d*v*dt}}else{r.v=0;r.up+=dt/5;if(r.up>=1&&!r.dn){r.dn=1;dutyDone(q,1)}}return}
 if(!r.at){const dx=q.x-r.x,dz=q.z-r.z,d=Math.hypot(dx,dz)||1,v=Math.min(95,7+d*.22);r.ps=Math.atan2(dx,-dz);r.v=v;r.y=mix(r.y,q.y+28+Math.min(120,d*.16),Math.min(1,dt*1.4));if(d<3)r.at=1;else{r.x+=dx/d*v*dt;r.z+=dz/d*v*dt}}
 else if(r.up<1){r.v=0;r.up+=dt/(4+q.n*1.6);r.y=mix(r.y,q.y+28+Math.sin(r.t)*.5,Math.min(1,dt*1.5));r.x=q.x+Math.sin(r.t*.7)*.6;if(r.up>=1)dutyDone(q,1)}
 else{r.out+=dt;r.v=Math.min(70,r.out*9);const A=q.ea+1.1,want=Math.atan2(Math.cos(A),-Math.sin(A));r.ps+=Math.atan2(Math.sin(want-r.ps),Math.cos(want-r.ps))*Math.min(1,dt*.9);r.x+=Math.sin(r.ps)*r.v*dt;r.z-=Math.cos(r.ps)*r.v*dt;r.y+=Math.min(9,r.out*2)*dt}}
/* ----- models ----- */
function dutyMesh(){const w=[.97,.97,.96],o=[.92,.28,.08],n=[.09,.20,.44],g=[.07,.11,.15],dk=[.14,.15,.17];let M=MB();
 /* the helicopter. orange, because you want to see it coming */
 M.loft([[-4.9,.30,.26,-.10],[-4.5,.72,.62,0],[-3.6,1.02,.98,.14],[-2.6,1.10,1.12,.20],[1.4,1.10,1.12,.20],[2.6,.80,.84,.40],[4.0,.40,.46,.66],[8.4,.20,.26,.98]],20,(i,s)=>i<3&&i>0&&s>.10&&s<.88?[g,13]:i===4||i===3?(s>.1&&s<.62&&i===3?[w,11]:s<-.55?[sh(o,.8),11]:[i===3?w:o,11]):[i>5?o:i<2?w:o,11],0,.86);
 M.loft([[-2.4,.30,.12,1.34],[-1.6,.64,.34,1.42],[1.2,.66,.36,1.42],[2.4,.20,.12,1.34]],14,()=>[o,11]);M.cone(0,1.7,-.2,.26,.20,.66,10,dk);for(const s of[-1,1]){txt(M,'COAST GUARD',[s*1.13,.02,-.1],[0,0,-s],[0,1,0],.40,s?w:w,0,1.2);M.box(s*1.10,.45,1.0,.05,.95,.95,g,13);M.bar([s*.8,-.8,-1.8],[s*1.3,-1.5,-1.8],.09,dk);wheel(M,s*1.34,-1.55,-1.8,.36,.13);M.bar([s*1.0,1.1,.9],[s*1.75,1.2,.9],.06,dk)}
 M.bar([0,.5,7.6],[0,-.4,7.4],.08,dk);wheel(M,0,-.5,7.4,.24,.09);slab(M,[[7.4,1.0],[8.5,3.2],[9.2,3.2],[8.8,1.0]],0,.10,o);foil(M,[-1.7,1.35,7.7,.8],[1.7,1.35,7.7,.8],.08,0,1,o,o);M.blob(0,-.55,-4.4,.2,.2,.24,dk,10,6,13,0);meshes.helo=mesh(M.o);
 M=MB();for(let k=0;k<4;k++){const a=k*1.5708,c=Math.cos(a),s=Math.sin(a),P=(r,q,y)=>[c*r-s*q,y,s*r+c*q];M.quad(P(.3,-.2,.06),P(8.4,-.2,.16),P(8.4,.22,.10),P(.3,.22,0),[.16,.17,.19]);M.quad(P(7.7,-.21,.17),P(8.4,-.21,.18),P(8.4,.23,.12),P(7.7,.23,.11),[1,.82,.2])}meshes.hrot=mesh(M.o);
 M=MB();for(let k=0;k<4;k++){const a=k*1.5708;M.bar([0,Math.cos(a)*.15,Math.sin(a)*.15],[0,Math.cos(a)*1.35,Math.sin(a)*1.35],.07,[.18,.19,.2])}meshes.htail=mesh(M.o);
 M=MB();M.box(0,0,0,1.5,.12,.9,[1,.62,.10]);for(const s of[-1,1]){M.box(0,.12,s*.44,1.5,.5,.06,[1,.62,.10]);M.box(s*.74,.12,0,.06,.7,.9,[1,.62,.10]);M.blob(s*.74,.62,0,.16,.16,.5,[.98,.30,.08],8,5)}meshes.basket=mesh(M.o);M=MB();M.box(0,0,0,.09,1,.09,[.2,.2,.22]);meshes.cable=mesh(M.o);
 /* life raft: two fat rings and half a tent */
 M=MB();const ring=(R,y,t,c)=>{for(let k=0;k<16;k++){const a=k/16*6.283,b=(k+1)/16*6.283,e=.39;M.bar([Math.cos(a)*R,y,Math.sin(a)*R],[Math.cos(b)*R,y,Math.sin(b)*R],t,k%4===0?[.98,.96,.9]:c)}};ring(2.5,.35,.36,[1,.36,.05]);ring(2.42,.86,.30,[1,.48,.08]);M.cone(0,.25,0,2.4,2.4,.1,14,[.16,.18,.22]);for(let k=0;k<7;k++){const a=.1+k*.42,b=a+.42,R=2.4;M.tri([Math.cos(a)*R,.95,Math.sin(a)*R],[Math.cos(b)*R,.95,Math.sin(b)*R],[0,2.7,.5],k%2?[1,.60,.10]:[1,.44,.06]);M.tri([Math.cos(b)*R,.95,Math.sin(b)*R],[Math.cos(a)*R,.95,Math.sin(a)*R],[0,2.7,.5],[.80,.32,.05])}meshes.raft=mesh(M.o);
 M=MB();hullM(M,10.5,3,[.97,.97,.95],[.12,.30,.46]);M.bar([0,1,-.8],[.4,3.6,-.7],.13,[.92,.92,.94]);M.bar([.4,3.6,-.7],[6.8,.4,1.6],.12,[.92,.92,.94]);M.tri([.6,3.3,-.6],[6.6,.3,1.5],[2.6,.25,4.6],[.96,.95,.90]);M.tri([.6,3.3,-.6],[2.6,.25,4.6],[6.6,.3,1.5],[.96,.95,.90]);M.box(0,1.7,1.4,1.9,.9,2.8,[.93,.93,.92]);M.box(0,1.95,1.4,1.95,.4,2.4,g,13);meshes.wreck=mesh(M.o);
 M=MB();M.cone(0,-.6,0,1.15,1.15,1.3,12,[.80,.14,.10]);M.cone(0,.7,0,.7,.28,2.5,8,[.80,.14,.10]);M.cone(0,3.2,0,.22,.22,.5,8,[1,.9,.7],2);meshes.cbuoy=mesh(M.o);
 M=MB();M.vloft([[-.2,.16,.12],[.1,.27,.20],[.42,.22,.17]],10,[1,.42,.06]);M.blob(0,.62,0,.15,.19,.16,[.84,.62,.48],9,6);M.blob(0,.72,.02,.16,.13,.17,[.98,.52,.10],9,5);for(const s of[-1,1])M.bar([s*.2,.35,0],[s*.52,.95,-.05],.06,[.20,.26,.34]);meshes.swim=mesh(M.o);
 M=MB();M.vloft([[1.02,.30,.27],[1.10,.335,.30],[1.34,.335,.285],[1.47,.27,.23]],16,[1,.40,.05]);for(const s of[-1,1]){M.box(s*.13,1.06,-.29,.17,.36,.10,[1,.46,.08]);M.blob(s*.17,1.52,-.02,.12,.15,.20,[1,.42,.06],9,6);M.box(s*.13,1.30,-.348,.13,.045,.02,[.92,.96,.98],2)}M.box(0,1.16,-.31,.36,.05,.05,[.12,.13,.15]);M.box(.24,1.44,-.24,.07,.10,.07,[.95,.95,.9],2);meshes.vest=mesh(M.o)}
/* the captain himself, cap and all, in a life vest. one arm for the strobe, one for waving */
function capAfloat(P,x,y,z,yaw,t,k=1){const sw=Math.sin(t*1.5)*.13,ln=-.16+Math.sin(t*.9)*.07,wv=2.75+Math.sin(t*4.6)*.30;person(P,meshes.me,x,y-1.28,z,yaw,{sway:sw,lean:ln,arm:wv,el:.35,out:.22,arm2:1.25+Math.sin(t*1.1)*.2,el2:.5,out2:.55,ph:t*3,amp:.5});const A=axes(yaw,ln,sw);put(P,meshes.vest,basis(A.r,A.u,A.f,[x,y-1.28,z],1))}
const IA=(x,y,z,ps,th=0,ph=0,s=1)=>{const a=axes(ps,th,ph);return basis(a.r,a.u,a.f,[x,y,z],s)};
const swell=(x,z)=>seaY(x,z);
function drawDuty(P,sd){const D=F.duty;if(!D||mode==='walk'||mode==='talk')return;if(F.down&&F.down.mx!=null){const w=F.down,s=seaAtP(w.mx,w.mz);if(w.t>1.2)capAfloat(P,w.mx,s[0]+Math.sin(w.t*2.1)*.07,w.mz,w.ps+2.4+Math.sin(w.t*.35)*.4,w.t)}const t=F.t,far=sd?420:3600;
 for(const q of D.q){if(q.h!=='camp'&&!(q.ok&&q.r&&q.r.k==='helo'&&(q.h==='swim'||q.h==='me'))){const d=stopD(q);if(d<far){const y=q.y+swell(q.x,q.z),a=q.a+t*.03,rl=Math.sin(t*1.1)*.10,pt=Math.sin(t*.8+1)*.09,left=q.ok?0:q.r&&q.r.up>0?Math.ceil(q.n*(1-q.r.up)):q.n,near=!sd&&d<760,wv=(k,x,z,yy,sit)=>person(P,[meshes.reg1,meshes.reg2,meshes.keep][k%3],q.x+Math.cos(a)*x+Math.sin(a)*z,y+yy,q.z-Math.sin(a)*x+Math.cos(a)*z,a+k*1.9,{sit,arm:2.7+Math.sin(t*6+k)*.35,arm2:q.seen?2.7+Math.cos(t*6+k)*.35:.4});
   if(q.h==='skiff'){put(P,meshes.lb1,IA(q.x,y-.1,q.z,a,pt+.05,rl+.20,1.25));if(near)for(let k=0;k<left;k++)wv(k,k?-1:.9,k?2.6:.8,1.55)}
   else if(q.h==='raft'){put(P,meshes.raft,IA(q.x,y-.1,q.z,a,pt,rl,1.25));if(near)for(let k=0;k<left;k++)wv(k,Math.cos(k*2.1+.4)*1.2,-Math.abs(Math.sin(k*2.1+.4))*1.3,-.1,1)}
   else if(q.h==='sail'){put(P,meshes.wreck,IA(q.x,y-.1,q.z,a,pt,rl-.10,1.35));if(near)for(let k=0;k<left;k++)wv(k,k?-.8:.7,k?5:4,1.7)}
   else if(q.h==='me'){if(left&&d<1300)capAfloat(P,q.x,y+Math.sin(t*2)*.07,q.z,a,t,1.35)}
   else if(d<1300)for(let k=0;k<left;k++){const b=k*1.7+q.a;put(P,meshes.swim,IA(q.x+Math.cos(b)*(3+k),y-.25+Math.sin(t*2+k)*.12,q.z+Math.sin(b)*(3+k),b,0,Math.sin(t*1.7+k)*.2,1.6))}}}
  for(const o of q.dc)if(Math.hypot(o.x-F.x,o.z-F.z)<far)put(P,meshes.cbuoy,IA(o.x,swell(o.x,o.z),o.z,0,Math.sin(t*1.3)*.16,Math.cos(t*1.1)*.16,1.5));
  for(const p of q.items){const by=p.dn&&p.wet?swell(p.x,p.z):0,A=p.dn?IA(p.x,p.y+by,p.z,.6,0,0,1.9):IA(p.x,p.y,p.z,0,Math.sin(p.r*.6)*.25,0,2.5);put(P,meshes.crate,A);if(!p.dn&&p.a>.35)put(P,meshes.chute,mul(A,new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,.6,0,1])))}
  if(!sd&&F.task===q&&q.can&&!q.ass&&!q.done){const d=stopD(q);if(d<3000){const s=1+d*.0011;for(let j=0;j<12;j++){const a=j/12*6.283+t*.12,x=q.x+Math.cos(a)*36,z=q.z+Math.sin(a)*36;put(P,meshes.mark,IA(x,q.st.wet?swell(x,z):height(x,z)+.4,z,0,0,0,s))}}}
  const r=q.r;if(r&&r.out<60&&Math.hypot(r.x-F.x,r.z-F.z)<far*1.2){if(r.k==='cutter')put(P,meshes.sc_cutter,IA(r.x,swell(r.x,r.z)*.6,r.z,r.ps,r.v>10?.05:0,Math.sin(t)*.05,2.3));
   else{const m=IA(r.x,r.y,r.z,r.ps,-cl(r.v/95,0,1)*.24+.03,Math.sin(t*.8)*.03,1.9);put(P,meshes.helo,m);put(P,meshes.hrot,mul(m,rotY(t*23,0,2.32,-.2)));put(P,meshes.htail,mul(m,rotX(t*31,.34,2.9,8.7)));
    if(r.at&&r.up<1){const n=q.n,u=r.up*n,f=u%1,h=(f<.5?1-f*2:(f-.5)*2),top=r.y-2.4,b=mix(q.y+1.2,top,cl(h*1.15-.05,0,1)),bx=r.x+Math.cos(r.ps)*2,bz=r.z+Math.sin(r.ps)*2;put(P,meshes.basket,IA(bx,b,bz,r.ps,0,Math.sin(t*1.4)*.08,1.5));put(P,meshes.cable,basis([1,0,0],[0,Math.max(.1,top+1.4-b-.8),0],[0,0,-1],[bx,b+.8,bz]));if(f>.5&&!sd)person(P,[meshes.reg1,meshes.reg2,meshes.keep][Math.floor(u)%3],bx,b-.5,bz,r.ps,{sit:1,arm:1.2,arm2:1.2})}}}}}
function dutySprites(spr,glow,ex,amb,night,T){const D=F.duty;if(!D)return;stormSprites(spr,glow,ex,amb,night,T);const t=F.t,k0=.45+.55*amb,flat=(x,y,z,r,c)=>spr(x,y,z,1,c,1,[[r,0,0],[0,0,r]]);
 for(const q of D.q){const d=Math.hypot(q.x-ex[0],q.z-ex[2]),y=q.y+swell(q.x,q.z);
  if(q.h!=='camp'&&!q.done){/* strobes and flares, sized so they read from a long way up */
   if(((q.h==='swim'||q.h==='me')||night>.3||W.X.gray>.6)&&d<4200)for(let k=0;k<((q.h==='swim'||q.h==='me')?q.n:1);k++)if((t*1.35+k*.27)%1<.13)glow(q.x+Math.cos(k*1.7+q.a)*(3+k),y+1.8,q.z+Math.sin(k*1.7+q.a)*(3+k),3.4+d*.019,[1,1,1],1);
   if(q.seen&&(q.dark||night>.3)){const f=.8+Math.sin(t*23)*.12;glow(q.x,y+3.5,q.z,9+d*.012,[1,.22,.10],f);glow(q.x,y+3.5,q.z,3+d*.004,[1,.8,.6],1);for(let j=0;j<10;j++){const u=(t*.12+j/10)%1;spr(q.x+u*30,y+3+u*80,q.z+u*8,(4+u*16),[.55*(1-u*.4),.16,.12,.42*(1-u)])}}
   if(d<900)for(let j=0;j<5;j++){const a=j*1.7+q.a;flat(q.x+Math.cos(a)*4,.25,q.z+Math.sin(a)*4,3+Math.sin(t+j)*.6,[.85*k0,.92*k0,.95*k0,.18])}}
  for(const o of q.dc)if((t*.25+o.x)%1<.22)glow(o.x,swell(o.x,o.z)+5.4,o.z,2.6+Math.hypot(o.x-ex[0],o.z-ex[2])*.014,[.35,1,.5],.95);
  const r=q.r;if(!r||r.out>60)continue;const rd=Math.hypot(r.x-ex[0],r.z-ex[2]);if(rd>4200)continue;
  if(r.k==='helo'){if((t*1.1)%1<.12)glow(r.x,r.y-1.6,r.z,3+rd*.008,[1,.2,.12],1);if(night>.3||W.X.gray>.5){glow(r.x+Math.sin(r.ps)*7,r.y-.8,r.z-Math.cos(r.ps)*7,3.5+rd*.006,[1,.97,.86],.95);if(r.at&&r.up<1)flat(q.x,q.y+.6,q.z,15,[1*k0+.2,.97*k0+.2,.80*k0+.15,.34])}
   const lo=1-sm(24,60,r.y-q.y);if(lo>.02&&q.st.wet)for(let j=0;j<26;j++){const u=(t*.9+j/26)%1,a=j*2.4,R=9+u*30;flat(r.x+Math.cos(a)*R,.5+u*1.2,r.z+Math.sin(a)*R,2.6+u*5,[.90*k0,.95*k0,.97*k0,.55*(1-u)*lo])}}
  else for(let j=1;j<18;j++){const u=j/18,s=r.v/30*sm(0,.08,u);if(s<.03)break;for(const e of[-1,1]){const b=j*6.5,w=2.5+j*.9;flat(r.x-Math.sin(r.ps)*b+Math.cos(r.ps)*e*w,.35,r.z+Math.cos(r.ps)*b+Math.sin(r.ps)*e*w,2.8+j*.42,[.92*k0,.96*k0,.98*k0,.55*(1-u)*s])}}}}
/* ----- how it went ----- */
function dutySettle(){if(F.duty.k==='kyle')return kyleSettle();const j=F.job,D=F.duty,n=D.q.length,ok=D.q.filter(q=>q.ok).length,pay=Math.round(j.pay*ok/n/10)*10,all=ok===n,c=SAVE.cg||(SAVE.cg={d:{},ppl:0,packs:0,n:0}),i=DORD.indexOf(D.k),nx=DORD[i+1],first=all&&!c.d[D.k];
 SAVE.cash+=pay;c.ppl+=D.ppl;c.packs+=D.packs;c.n++;if(all)c.d[D.k]=(c.d[D.k]||0)+1;if(F.grade==='BUTTER')SAVE.butter++;const key=scoreKey(j);if(F.nb&&F.score>(SAVE.sb[key]||0))SAVE.sb[key]=F.score;store();chime();
 const say=!ok?"Another crew went out after you. Everybody's okay. Get some sleep and try it again.":all?(D.ppl?`${D.ppl} people are drinking bad coffee in our break room right now. That's you. You did that.`:'Two camps have what they need tonight because you showed up.'):`You got ${D.ppl?D.ppl+' of them':'one of them done'}. Another crew has the rest. That still counts for a lot.`;
 return`<div class="ey">${F.dead?'Down safe near ':'Back at '}${PL[W.to].n}</div><h2 class="grade">${all?(D.ppl?`${D.ppl} saved`:'Delivered'):ok?'Partway':'Still out there'}</h2><div class="txtm"><i>🛟</i><div><small>Coast Guard</small><p>${say}</p></div></div>
 <div class="pays">${D.ppl?`<div class="rw"><span>People rescued</span><b>${D.ppl}</b></div>`:''}${D.packs?`<div class="rw"><span>Packs delivered</span><b>${D.packs}</b></div>`:''}<div class="rw"><span>Landing</span><b>${F.grade?F.grade[0]+F.grade.slice(1).toLowerCase():'Down safe'}</b></div><div class="rw tot"><span>Paid</span><b>${money(pay)}</b></div></div>${first&&nx?`<p>New rescue: ${DUTY[nx].n}</p>`:''}
 ${all&&nx?`<button class="go" data-cg="${nx}">Next rescue: ${DUTY[nx].n}</button><button data-cg="${D.k}">Fly this one again</button>`:`<button class="go" data-cg="${D.k}">${all?'Fly it again':'Try it again'}</button>`}<button data-menu="1">Back to the Shack</button>`}
