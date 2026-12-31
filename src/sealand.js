/* ===== Coast Guard, part four: the hurricane that takes you with it, and the rescue you have to land for ===== */

/* ----- the hurricane: nobody flies back out of this one. reach the wall and it takes both engines, and Kyle comes in after you ----- */
/* the hit that takes the engines: three strobes, a bolt, two engines letting go and the whole airplane rattling */
let zapAu=null;
function zapMake(c){const sr=22050,T=3,n=sr*T,b=c.createBuffer(2,n,sr),L=b.getChannelData(0),R=b.getChannelData(1),r=Math.random,
 put_=(i,v,pan)=>{if(i<n){L[i]+=v*(1-pan)*2;R[i]+=v*pan*2}},
 bang=(at,amp,pan,f0)=>{const i0=at*sr|0;let ph=0,l=0,h=0;for(let i=0;i<sr*1.6;i++){const t=i/sr;ph+=(28+f0*Math.exp(-t*5))/sr;l+=.11*((r()*2-1)-l);h+=.62*((r()*2-1)-h);
   put_(i0+i,amp*(Math.sin(ph*6.2832)*Math.exp(-t*3)*.9+l*2.4*Math.exp(-t*3.4)+h*1.5*Math.exp(-t*28)),pan)}};
 bang(0,1,.5,95);bang(.21,.8,.2,120);bang(.47,.85,.8,80);
 for(let k=0;k<90;k++){const at=.05+r()*r()*1.5,i0=at*sr|0,a=(.18+r()*.4)*(1-at/1.8),pan=.15+r()*.7;let l=0;for(let i=0;i<sr*.012;i++){l+=.45*((r()*2-1)-l);put_(i0+i,l*a*Math.exp(-i/(sr*.003)),pan)}}
 for(const D of[L,R])for(let i=0;i<n;i++)D[i]=Math.tanh(D[i]*1.7)*.97;return b}
/* side: -1 left engine, 1 right, nothing for both */
function shakeTick(dt){const v=Math.min(1.3,Math.max(F.quake||0,F.rough||0));F.calm=Math.max(0,(F.calm||0)-dt);
 if(v>.3&&!F.calm){F.shT=(F.shT||0)+dt;if(F.shT>2){F.calm=8;F.shT=0}}else F.shT=Math.max(0,(F.shT||0)-dt);
 F.sv=F.calm?Math.min(v,Math.max(.14,(F.calm-7)*1.3)):v}
function zapHit(side){flash=1;F.calm=0;F.shT=0;F.zap={t:0,x:.2+Math.random()*.6,n:0,e:side?[side*3]:[-3,3]};F.quake=RM?0:1.7;
 if(snd&&sound)try{const c=snd.c,s=c.createBufferSource();s.buffer=zapAu||(zapAu=zapMake(c));s.connect(snd.m);s.start();once_('cg-thunder',.7)}catch(e){}
 for(const e of F.zap.e){const x=F.x+F.r[0]*e,y=F.y+F.r[1]*e,z=F.z+F.r[2]*e,vx=F.d[0]*F.V*.8,vy=F.d[1]*F.V*.8,vz=F.d[2]*F.V*.8;
  for(let i=0;i<34;i++)add(x,y,z,vx+(Math.random()-.5)*17,vy+(Math.random()-.4)*15,vz+(Math.random()-.5)*17,i%3?[1,.55+Math.random()*.3,.12,-1]:[.85,.92,1,-1],.5+Math.random()*.8,.35+Math.random()*.6,6,1.4)}}
/* drawn flat over the picture, under the buttons, so it reads from the cockpit too */
function zapDraw(z){let cv=$('#zap');if(!z){if(cv)cv.remove();return}
 if(!cv){cv=document.createElement('canvas');cv.id='zap';cv.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none';$('#cv').after(cv)}
 const W_=cv.width=cv.clientWidth,H_=cv.height=cv.clientHeight,g=cv.getContext('2d'),t=z.t,a=t<.09?1:t<.17?0:t<.3?1:t<.38?.25:t<.52?.9:Math.max(0,.9-(t-.52)*3);
 if(t<.07){g.fillStyle='rgba(240,246,255,.85)';g.fillRect(0,0,W_,H_)}
 if(!a)return;const k=t<.17?1:t<.38?2:3,path=(x0,y0,x1,y1,m,j)=>{const P=[[x0,y0]];for(let i=1;i<m;i++){const u=i/m;P.push([mix(x0,x1,u)+(hs(i,k*7+j)-.5)*W_*.13,mix(y0,y1,u)+(hs(i,k*13+j)-.5)*H_*.03])}P.push([x1,y1]);return P},
  line=(P,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()},
  main=path(W_*z.x,-10,W_*(.5+(k-2)*.06),H_*.53,11,1),all=[[main,1],[path(main[3][0],main[3][1],W_*(z.x<.5?.9:.1),H_*.44,6,3),.5],[path(main[6][0],main[6][1],W_*(z.x<.5?.12:.88),H_*.66,6,5),.4]];
 g.lineCap=g.lineJoin='round';for(const[P,s]of all){line(P,26*s,`rgba(90,130,255,${.28*a})`);line(P,11*s,`rgba(150,190,255,${.7*a})`);line(P,4.5*s,`rgba(255,255,255,${a})`)}
 const gx=main[main.length-1][0],gy=main[main.length-1][1],R_=Math.min(W_,H_)*.3,gr=g.createRadialGradient(gx,gy,0,gx,gy,R_);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(.25,`rgba(255,200,90,${.8*a})`);gr.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=gr;g.fillRect(gx-R_,gy-R_,R_*2,R_*2)}
function zapTick(dt){if(!F)return zapDraw(null);F.qt=(F.qt||0)+dt;if(!F.air||F.done)F.rough=0;
 if(F.e1&&F.PM&&!F.down&&mode==='fly'&&Math.random()<dt*34){const m=F.PM,p=meshes.props[F.e1<0?0:1]||meshes.props[0],s=Math.sign(p[0])===F.e1?1:-1,x=p[0]*s;add(m[0]*x+m[4]*p[1]+m[8]*(p[2]+2)+m[12],m[1]*x+m[5]*p[1]+m[9]*(p[2]+2)+m[13],m[2]*x+m[6]*p[1]+m[10]*(p[2]+2)+m[14],0,1.2,0,[.09,.09,.10,.72],1.25,2.6,-.7,4.4);if(F.air&&Math.random()<.14)add(m[0]*x+m[4]*p[1]+m[8]*(p[2]+1)+m[12],m[1]*x+m[5]*p[1]+m[9]*(p[2]+1)+m[13],m[2]*x+m[6]*p[1]+m[10]*(p[2]+1)+m[14],0,.5,0,[1,.5,.12,-1],.5,.18,0,1)}
if(F.quake>0)F.quake=Math.max(0,F.quake-dt*.75);shakeTick(dt);const z=F.zap;if(!z||mode!=='fly')return zapDraw(null);z.t+=dt;const t=z.t;
 flash=t<.09?1:t<.17?.12:t<.3?.9:t<.38?.1:t<.5?.75:flash;
 /* both engines burning for a few seconds */
 if(t<4&&(z.n+=dt)>.05){z.n=0;for(const e of z.e)add(F.x+F.r[0]*e,F.y+F.r[1]*e,F.z+F.r[2]*e,F.d[0]*F.V*.55,1+Math.random()*2,F.d[2]*F.V*.55,t<1.4&&Math.random()<.5?[1,.5,.1,-1]:[.13,.13,.15,.8],.7,1.1,-1,2.6)}
 if(t>4)F.zap=null;else if(t>.9)zapDraw(null);else zapDraw(z)}

const KEYE={wx:'hurr',call:"This is Kyle. They told me not to fly into a hurricane. So anyway, I'm flying into a hurricane. Hang on, buddy.",
 q:[{h:'me',go:'the captain',f:.5,x:[60,200],n:1,by:'helo',dr:.5,dark:1},{h:'raft',go:'South Wind',f:.55,x:[80,240],n:2,by:'helo',dr:.4,call:"Got him. The two he went in for are still out here. Somebody has to finish it, and it's you."}],
 got:"Everybody's out of the eye. He's asking if anybody saved his airplane. Nobody did."};
function stormTakes(dt){const D=F.duty,H=F.hu;if(D.k!=='hurr'||!H||!F.air||F.done||F.phase!=='cruise')return;
 if(!F.forced){if(F.t<8||height(F.x,F.z)>-4||Math.hypot(F.x-H.x,F.z-H.z)>1550&&F.z>H.z+500)return;F.forced=F.t;D.lock=null;F.eng='dead';F.zaps++;F.dmg=Math.min(.9,F.dmg+.25);F.brl=null;F.sp=0;zapHit();if(D.lt)D.lt.t=SEA.T;msg('LIGHTNING STRIKE','Both engines are gone. Put it down');
  for(let i=0;i<30;i++)add(F.x+(Math.random()-.5)*8,F.y,F.z+(Math.random()-.5)*8,(Math.random()-.5)*22,(Math.random()-.5)*22,(Math.random()-.5)*22,[.8,.9,1,-1],.5,.7,6);
  setTimeout(()=>{if(F&&F.duty===D&&!F.down)vo('forced')},1300);setTimeout(()=>{if(F&&F.duty===D&&!F.down)cgSay('Rescue 604, both engines are out and they are not coming back. Put it down flat. We will get somebody to you.')},3400);return}
 /* the storm shoves you down, however high you were */F.y-=Math.max(0,F.y-55)*.11*dt}

/* ----- the boat plane: a hull under the belly and a float under each wing ----- */
function hullMesh(){if(meshes.hull)return;const w=[.97,.97,.96],o=[.91,.25,.09],n=[.09,.20,.44],M=MB();
 M.loft([[-6.3,.10,.10,-.42],[-5.4,.70,.38,-.78],[-3.8,1.04,.56,-.96],[-.6,1.14,.60,-.96],[1.0,1.08,.56,-.94],[1.1,.96,.36,-.74],[3.2,.62,.28,-.42],[5.4,.10,.08,.46]],18,(i,s)=>s<-.45?[n,11]:s<-.15?[o,11]:[w,11],0,.7);
 for(const s of[-1,1]){const X=s*7.1;M.loft([[-2.3,.04,.05,-.34],[-1.7,.28,.28,-.46],[.1,.34,.32,-.46],[1.3,.05,.05,-.3]],12,(i,q)=>q<-.2?[n,11]:[o,11],X);for(const z of[-1.2,.2])M.bar([X,-.2,z],[X,1.55,z*.5-.3],.07,w)}
 meshes.hull=mesh(M.o)}

/* ----- on the water ----- */
const SEAH=1.15;/* how high the airplane sits when it floats */
const seaQ=()=>F.duty&&F.duty.D.boat?F.duty.q.find(q=>q.sea&&q.seen&&!q.done):null;
/* coming down onto it. soft, level and not too fast, or the sea has something to say */
function seaTouch(){const c=seaY(F.x,F.z)+SEAH;if(F.y>c)return;const p=F.p,s=seaAtP(F.x,F.z),fx=Math.sin(F.ps),fz=-Math.cos(F.ps),rise=s[1]*fx+s[2]*fz,sink=-F.vsi+Math.max(0,rise)*F.V*.22,bank=Math.abs(F.ph),spray=n=>{for(let k=0;k<n;k++)add(F.x+(Math.random()-.5)*6,c-.8,F.z+(Math.random()-.5)*6,(Math.random()-.5)*11+fx*F.V*.3,4+Math.random()*10,(Math.random()-.5)*11+fz*F.V*.3,[.86,.94,.97,.55],1.2,1.6,9,2.6)};
 F.y=c;
 if(F.eng==='dead'||bank>.45||F.th<-.14||sink>11)return crash('You hit the sea too hard. It won.');
 if(sink>6||bank>.26||F.V>p.vs*1.85){F.y=c+.6;F.d=nrm([F.d[0],.11,F.d[2]]);F.V*=.86;F.dmg=Math.min(1,F.dmg+(sink>6?.2:.08));F.shk=1;F.cld=1;spray(30);burstN(.5,.6,600);msg('Skipped off a wave',sink>6?'Softer. Ease up just before you touch':bank>.26?'Keep the wings level':'Too fast. Power back');if(F.dmg>=1)crash('The sea broke the airplane.');return}
 F.wtr={t:0,slap:-9};F.air=false;F.V=Math.min(F.V,23);F.spT=0;F.sp=0;F.brl=null;spray(50);burstN(.9,.55,700);msg(sink<3?'Beautiful':'You are down','Now taxi to them');once('seadown',()=>cgSay('You are on the water. I cannot believe it. Take it slow and go get them.'),1e9)}
/* taxiing on a moving sea. run along the waves and it is a ride, run into them and it is a fight */
function waterRun(dt,I){const p=F.p,w=F.wtr,D=F.duty;w.t+=dt;F.thr=cl(I.thr,0,1);F.rpm+=(F.thr-F.rpm)*Math.min(1,dt*1.4);
 let fx=Math.sin(F.ps),fz=-Math.cos(F.ps);const s=seaAtP(F.x,F.z),rise=s[1]*fx+s[2]*fz,side=s[1]*-fz+s[2]*fx;
 F.V=Math.max(0,F.V+(5.8*Math.pow(F.rpm,1.8)*(1-F.dmg*.2)-.0072*F.V*F.V-.3-(I.brake?3.5:0)-rise*2)*dt);
 F.ps+=I.x*dt*.62*(F.V>12?12/F.V:1);fx=Math.sin(F.ps);fz=-Math.cos(F.ps);
 F.x+=(fx*F.V+SD[0]*.35)*dt;F.z+=(fz*F.V+SD[1]*.35)*dt;F.y+=(seaY(F.x,F.z)+SEAH-F.y)*Math.min(1,dt*8);
 F.th+=(cl(rise*.75,-.32,.32)+sm(9,23,F.V)*.07-F.th)*Math.min(1,dt*3);F.ph+=(cl(-side*.65,-.3,.3)+Math.sin(F.t*1.3)*.04-F.ph)*Math.min(1,dt*2.5);
 Object.assign(F,axes(F.ps,F.th,F.ph));F.d=[fx,0,fz];F.gam=0;F.vsi=0;F.stall=false;F.air=false;F.gr=F.gd=0;F.turb=0;F.airv=0;F.wp=F.wq=0;F.drift=0;F.g=1;F.inv=0;F.grey=0;
 if(F.V>3&&Math.random()<dt*F.V*2.2){const e=Math.random()<.5?-1:1;add(F.x+fz*-e*1.4+fx*2,F.y-1,F.z+fx*e*1.4+fz*2,-fz*e*(2+Math.random()*5),2+Math.random()*F.V*.3,fx*e*(2+Math.random()*5),[.88,.94,.97,.45],.9,1.3,8,2.2)}
 if(F.V>12&&F.V*rise>5&&w.t>w.slap+1.4){w.slap=w.t;F.V*=.76;F.dmg=Math.min(1,F.dmg+.08);F.shk=1;F.cld=1;burstN(.6,.65,500);for(let k=0;k<40;k++)add(F.x+fx*5+(Math.random()-.5)*5,F.y,F.z+fz*5+(Math.random()-.5)*5,(Math.random()-.5)*12,5+Math.random()*11,(Math.random()-.5)*12,[.88,.94,.97,.55],1.1,1.7,11,2.4);msg('Slammed into a wave','Run along the waves, not into them');if(F.dmg>=1)return crash('The sea broke the airplane.')}
 if(w.t>w.slap+.5)F.shk=0;
 if(F.V>p.vs*1.1&&I.y>.2){F.wtr=null;F.air=true;F.y+=1.4;F.V+=2;Object.assign(F,axes(F.ps,.16,0));F.d=nrm([fx,.17,fz]);F.gam=.17;D.lift=F.t;burstN(.7,.4,900);const q=D.q.find(q=>q.sea);msg('Airborne',q.done===1?'Get them home':'You left them down there. Go back')}}
/* what happens while you sit beside the raft */
function seaPick(q,dt){const D=F.duty;if(!F.wtr)return;const d=Math.hypot(q.x-F.x,q.z-F.z);if(d>38)return;
 if(F.V>=5){once('seaslow',()=>msg('Too fast','Power off and drift up to them'),8);return}
 q.load=(q.load||0)+dt;if(q.load<4.5)return;q.load=0;q.got=(q.got||0)+1;beep(660+q.got*120,.2,.07,'triangle');
 if(q.got<q.n){msg(`${q.got} aboard`,'Hold it here');if(q.got===1)cgSay('First one is in. Keep it steady.');return}
 q.sk=0;dutyDone(q,1);D.all=1;msg('All aboard','Full power, then lift off when she is fast')}
const seaCue=q=>!F.wtr?'Land on the water by them':Math.hypot(q.x-F.x,q.z-F.z)>38?`Taxi to the raft · ${Math.round(Math.hypot(q.x-F.x,q.z-F.z)*3.28/10)*10} ft`:`Getting them aboard <span class="rd"><i style="width:${Math.round(cl((q.load||0)/4.5,0,1)*20)*5}%"></i></span> ${(q.got||0)+1} of ${q.n}`;
function seaTip(){const p=F.p,q=F.duty.q.find(q=>q.sea),up=inv?'pull down':'push up';if(F.wtr)return q.done?(F.V>p.vs*1.1?Cap(up)+' to lift off':'Full power. Run along the waves'):F.V>5&&Math.hypot(q.x-F.x,q.z-F.z)<110?'Power off':'';
 return F.y<90?`${Math.round(p.vs*1.35*1.944)} kt, wings level, ease it on`:'Get low. Land along the waves, not into them'}
