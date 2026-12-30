/* hangar display: walk around the plane, far enough back for the wings, sitting in the gap above the list */
function shopCam(asp,a){const S=SPEC[F.p.id],tn=Math.tan((asp<1?1.05:.95)/2);
 if(asp>=1){const sh_=$('#panel .sheet'),W_=innerWidth||800,edge=sh_?sh_.getBoundingClientRect().right:W_*.5,open_=cl(1-edge/W_,.25,.6),nx=cl(edge/W_,0,.6),r=Math.max(13,S.s*1.15/(tn*asp*open_)),h=r*.19,o=nx*r*tn*asp,rx=Math.cos(a),rz=-Math.sin(a),x=F.x+Math.sin(a)*r,z=F.z+Math.cos(a)*r;return{ex:[x,F.y+h,z],at:[F.x-rx*o,F.y,F.z-rz*o]}}
 const sh_=$('#panel .pvbar')||$('#panel .sheet'),H=innerHeight||800,free=sh_?Math.max(120,sh_.getBoundingClientRect().top-56):H*.4,top=sh_?sh_.getBoundingClientRect().top:H*.45,mid=(Math.min(60,top*.2)+top-56)/2,
 ndc=cl(1-2*mid/H,0,.75),r=Math.max(15,S.s*1.14/(tn*asp),S.s*1.3/(tn*cl(free/H,.2,1)*2)),h=r*.19,dip=Math.atan(h/r)+Math.atan(ndc*tn);
 return{ex:[F.x+Math.sin(a)*r,F.y+h,F.z+Math.cos(a)*r],at:[F.x,F.y+h-r*Math.tan(dip),F.z]}}

/* ===== the hurricane homecoming. stop the airplane and the whole town runs out, like the end of a fighter movie ===== */
for(let i=0;i<8;i++){const S=[[.85,.20,.18],[.16,.40,.72],[.95,.72,.16],[.20,.55,.34],[.93,.93,.90],[.91,.35,.10],[.12,.16,.30],[.75,.40,.62]][i],sk=[[.86,.64,.48],[.62,.42,.28],[.90,.70,.56],[.45,.29,.18]][i%4],hr=[[.20,.13,.08],[.55,.36,.16],[.08,.06,.05],[.70,.68,.64]][(i+1)%4];
 LOOK['fan'+i]={shirt:S,pants:[[.22,.26,.34],[.70,.64,.50],[.30,.30,.32]][i%3],skin:sk,hair:hr,...(i%3===0?{cap:S}:{}),...(i%2?{long:1}:{}),shoe:[.3,.22,.18]}}
const HERO_T=14,HERO_CROWD=['mamag','donny','thomas','keep','bob','reg1','reg2','fan0','fan1','fan2','fan3','fan4','fan5','fan6','fan7','htgal','hunt','lor','fan2','fan5','fan0','fan3'];
const heroWant=()=>F.done===1&&!F.dead&&!F.heroDone&&F.duty&&!F.down&&(F.duty.k==='hurr'||!!F.job.eye)&&F.duty.q.some(q=>q.ok);
let heroAu=null,heroBuf=null;
/* applause, whoops and a couple of whistles, made on the spot so there is nothing to download */
function crowdMake(c){const sr=22050,T=HERO_T+1,n=sr*T,b=c.createBuffer(2,n,sr),L=b.getChannelData(0),R=b.getChannelData(1),rnd_=Math.random,
 env=t=>Math.min(1,t/.9)*(t>3.8&&t<7.5?1.25:1),
 lay_=(g,at,amp,pan)=>{const i0=at*sr|0,a=amp*(1-pan),d=amp*pan;for(let i=0;i<g.length&&i0+i<n;i++){L[i0+i]+=g[i]*a;R[i0+i]+=g[i]*d}};
 const claps=Array.from({length:14},()=>{const g=new Float32Array(sr*.028|0),hi=.55+rnd_()*.3,lo=.25+rnd_()*.35;let px=0,h=0,l=0;for(let i=0;i<g.length;i++){const x=(rnd_()*2-1)*Math.exp(-i/(sr*(.0035+hi*.002)));h=hi*(h+x-px);px=x;l+=lo*(h-l);g[i]=l}return g});
 for(let k=0;k<T*150;k++){const t=rnd_()*(T-.1);lay_(claps[k%14],t,(.25+rnd_()*.65)*env(t),.15+rnd_()*.7)}
 const bp=(f,q)=>{const w=2*Math.PI*f/sr,al=Math.sin(w)/(2*q),a0=1+al,B=al/a0,A1=-2*Math.cos(w)/a0,A2=(1-al)/a0;let x1=0,x2=0,y1=0,y2=0;return x=>{const y=B*x-B*x2-A1*y1-A2*y2;x2=x1;x1=x;y2=y1;y1=y;return y}};
 for(let k=0;k<64;k++){const at=k<14?.2+rnd_()*1.6:k<30?3.8+rnd_()*2:rnd_()*(T-2.5),d=.55+rnd_()*1.1,f0=(k%3?190:320)+rnd_()*150,g=new Float32Array(d*sr|0),F1=bp(620+rnd_()*260,5),F2=bp(1050+rnd_()*450,7),up=.2+rnd_()*.45;let ph=rnd_();
  for(let i=0;i<g.length;i++){const u=i/g.length,f=f0*(1+up*Math.sin(Math.PI*Math.min(1,u*1.25)))*(1+.025*Math.sin(u*d*34));ph+=f/sr;const s=2*(ph%1)-1;g[i]=(F1(s)+F2(s)*.8)*Math.min(1,u*9)*Math.min(1,(1-u)*3.5)}
  lay_(g,at,(.5+rnd_()*.5)*env(at+.5),.1+rnd_()*.8)}
 for(const at of[1.1,4.4,4.9,8.3,11]){const g=new Float32Array(sr*.42|0);let ph=0;for(let i=0;i<g.length;i++){const u=i/g.length,f=u<.45?1700+u*2400:2780-(u-.45)*900;ph+=f/sr;g[i]=Math.sin(ph*6.2832)*Math.min(1,u*14)*Math.min(1,(1-u)*5)}lay_(g,at+rnd_()*.2,.07,.2+rnd_()*.6)}
 for(const D of[L,R]){const F_=bp(850,.7);for(let i=0;i<n;i++){const t=i/sr;D[i]+=F_(rnd_()*2-1)*.22*env(t)*(1+.35*Math.sin(t*2.3)+.2*Math.sin(t*5.1))}}
 let pk=0;for(const D of[L,R])for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(D[i]));for(const D of[L,R])for(let i=0;i<n;i++)D[i]*=.8/(pk||1);return b}
function heroSndStop(){if(!heroAu)return;const{s,g}=heroAu;heroAu=null;try{const t=snd.c.currentTime;g.gain.setTargetAtTime(0,t,.25);s.stop(t+1.6)}catch(e){}}
function heroSnd(){heroSndStop();if(!snd||!sound)return;try{const c=snd.c,s=c.createBufferSource(),g=c.createGain();s.buffer=heroBuf||(heroBuf=crowdMake(c));g.gain.value=.62;/* the back half goes round until Continue, and settles down if you sit and enjoy it */s.loop=true;s.loopStart=7.5;s.loopEnd=s.buffer.duration-.15;g.gain.setTargetAtTime(.3,c.currentTime+25,8);s.connect(g);g.connect(snd.m);s.start();heroAu={s,g}}catch(e){}}
const heroLevel=(x,z)=>{const s=surface(x,z);return s.k==='water'?null:s.y};
function heroStart(){const f=[Math.sin(F.ps),-Math.cos(F.ps)],r=[Math.cos(F.ps),Math.sin(F.ps)],at=(a,b)=>[F.x+f[0]*a+r[0]*b,F.z+f[1]*a+r[1]*b];
 const C=at(12,0),g0=heroLevel(...C),dock=g0==null,base=dock?surface(...C).y+.35:g0,gy=(x,z)=>dock?base:heroLevel(x,z)??base;
 /* a half ring round the two heroes, open toward the camera so they are never hidden */
 const P=HERO_CROWD.map((k,i)=>{const side=i%2?1:-1,row=i>>1,a=row<8?side*(.62+row%4*.55+hs(i,3)*.2):side*(1.0+(row%3)*.62),rr=row<4?2.4+hs(i,5)*.5:row<8?3.8+hs(i,7)*.7:5.2+hs(i,9),
   tf=12+Math.cos(a)*rr*.8,ts=Math.sin(a)*rr,sf=8+hs(i,11)*14,ss=side*(17+hs(i,13)*14);
  return{k,i,s:at(sf,ss),t:at(tf,ts),d:.15+hs(i,15)*1.3+(i<4?0:.4),v:6.2+hs(i,17)*2}});
 F.hero={t:0,next:2,go:0,f,r,C,gy,base,dock,P,at,said:0,view,fov:1.12,caps:Array.from({length:18},(_,i)=>({p:P[(i*5+1)%P.length],t:5+hs(i,21)*1.6+(i>11?3.4:0),vx:(hs(i,23)-.5)*3,vz:(hs(i,25)-.5)*3,vy:6.5+hs(i,27)*3,c:i%3}))};
 view=0;cam=null;F.rpm=0;F.V=0;F.thr=0;In.thr=0;radioT=0;$('#radio').classList.remove('on');closeAsk();document.body.classList.add('hero');
 const b=document.createElement('button');b.id='herogo';b.textContent='Continue';b.hidden=true;b.onclick=()=>{if(F.hero)F.hero.go=1};document.body.appendChild(b);
 msg('WELCOME HOME',F.duty.q.every(q=>q.ok)?'You brought everybody back':'Heck of a flight');heroSnd()}
function heroSay(who,text){$('#radio b').textContent=who;$('#radio span').textContent=text;$('#radio').classList.add('on');radioT=8}
const HERO_SAY=[['Mama G','THOSE ARE MY BOYS!'],['Donny','I drove four hours for this. Somebody hold my beer.'],['Kyle','Same time next week? I am kidding. Never again.'],
 ['Mama G','I am so proud of you. You are both grounded.'],['Donny','I brought venison. It has been in the truck since Tuesday. We are eating it anyway.'],['Thomas','Bro, I felt that one all the way down in St. John. So gnarly.'],
 ['Kyle','Put me down, I have a very delicate everything.'],['Donny','I would have flown it myself. Did not feel like it.']];
function heroTick(dt){if(!F.hero)heroStart();const H=F.hero;H.t+=dt;F.rpm=0;if(H.t>H.next){const q=HERO_SAY[H.said++%HERO_SAY.length];H.next=H.t+7.5;heroSay(q[0],q[1])}
 const b=$('#herogo');if(b&&H.t>2.5)b.hidden=false;if(H.go){heroStop();F.heroDone=1;finish()}}
function heroStop(){const H=F&&F.hero;if(H){view=H.view;F.hero=null;cam=null}document.body.classList.remove('hero');const b=$('#herogo');if(b)b.remove();$('#radio').classList.remove('on');radioT=0;heroSndStop()}
/* left the flight some other way: take it all down */
const heroClean=()=>{if((heroAu||$('#herogo'))&&mode!=='pause'&&(mode!=='fly'||!F.hero))heroStop()};
function heroCam(asp){const H=F.hero,k=sm(0,6,H.t),d=mix(20,10.2,k)*(asp<1?1:.8),a=mix(-.5,.34,sm(0,HERO_T,H.t))+sm(14,20,H.t)*Math.sin((H.t-14)*.16)*.4,c=Math.cos(a),s=Math.sin(a),f=[H.f[0]*c+H.r[0]*s,H.f[1]*c+H.r[1]*s],x=H.C[0]+f[0]*d,z=H.C[1]+f[1]*d,y=Math.max(H.gy(x,z)+1.5,H.base+mix(5,3.3,k));
 return{ex:[x,y,z],at:[H.C[0]-f[0]*1.5,H.base+2.1,H.C[1]-f[1]*1.5],fov:asp<1?1.14:.9}}
function heroMesh(k){const id='hero_'+k;if(!meshes[id]){const M=MB();if(k==='dock')M.box(0,-.32,0,15,.32,17,[.50,.37,.24]);else{const c=[[1,.45,.05],[.96,.96,.93],[.12,.18,.40]][k];M.blob(0,0,0,.17,.10,.18,c,10,6);M.box(0,-.03,-.2,.2,.025,.14,c)}meshes[id]=mesh(M.o)}return meshes[id]}
function heroDraw(P){const H=F.hero,T=H.t,face=(x,z,tx,tz)=>Math.atan2(tx-x,-(tz-z)),[cx,cz]=H.C;
 if(H.dock){const A=axes(F.ps,0,0);put(P,heroMesh('dock'),basis(A.r,A.u,A.f,[cx,H.base,cz]))}
 for(const p of H.P){const h=hostMesh(p.k),dx=p.t[0]-p.s[0],dz=p.t[1]-p.s[1],D=Math.hypot(dx,dz),u=cl((T-p.d)*p.v/D,0,1),x=p.s[0]+dx*u,z=p.s[1]+dz*u,i=p.i;
  if(u<1){const run=T>p.d,up=i%3===0;person(P,h,x,H.gy(x,z),z,face(x,z,...p.t),{ph:run?(T-p.d)*11:0,amp:run?1:0,lean:run?-.14:0,...(up?{arm:2.7+Math.sin(T*9+i)*.3,arm2:2.6+Math.cos(T*8+i)*.3,out:.35,out2:.35}:{})})}
  else{const jump=i%3!==1?Math.max(0,Math.sin(T*(6.5+i%4*.5)+i*1.7))*.30:0,clap=i%3===1,w=Math.sin(T*15+i*2.1);
   person(P,h,x,H.gy(x,z)+jump,z,face(x,z,cx,cz),clap?{arm:1.25,el:.85,out:-.20+w*.17,arm2:1.25,el2:.85,out2:-.20+w*.17,sway:Math.sin(T*3+i)*.05}:{arm:2.6+Math.sin(T*9+i)*.4,el:.3,out:.34,arm2:2.75+Math.cos(T*8+i*2)*.35,el2:.3,out2:.34,sway:Math.sin(T*4+i)*.07})}}
 /* matt and kyle: climb out by the nose, then up on shoulders */
 const lift=sm(3.6,4.5,T),bob=Math.sin(T*5.2)*.13*lift,toCam=heroCam(1).ex;
 for(const[k,side,ph]of[['me_c',-1,0],['kyle_c',1,1.9]]){const run=sm(.3,3,T),[x,z]=H.at(mix(6.5,12,run),side*mix(2.4,1.05,run)),g=H.gy(x,z),yaw=face(x,z,toCam[0],toCam[2]),moving=T>.3&&T<3;
  person(P,hostMesh(k),x,g+lift*1.12+bob*(side<0?1:-1)*.6+bob*.5,z,yaw,{sit:lift>.5,ph:moving?T*7:0,amp:moving?.6:0,arm:2.5+Math.sin(T*7+ph)*.45,el:.35,out:.45,arm2:2.7+Math.cos(T*6+ph)*.4,el2:.3,out2:.45});
  if(lift>.05)for(const s of[-1,1]){const bx=x+Math.cos(yaw)*s*.40,bz=z+Math.sin(yaw)*s*.40;person(P,hostMesh('fan'+((s+1)/2+(side+1))),bx,H.gy(bx,bz)+Math.max(0,bob)*.35,bz,yaw,{arm:s<0?.3:2.6*lift,arm2:s<0?2.6*lift:.3,el:.3,el2:.3,out:.1,out2:.1})}}
 for(const c of H.caps){const u=T-c.t;if(u<0)continue;const x0=c.p.t[0],z0=c.p.t[1],g=H.gy(x0,z0),tl=(c.vy+Math.sqrt(c.vy*c.vy+4*4.9*1.9))/9.8,v=Math.min(u,tl),x=x0+c.vx*v,z=z0+c.vz*v,y=Math.max(g+.06,g+1.95+c.vy*v-4.9*v*v),A=axes(v*7,u<tl?Math.sin(v*6)*.9:0,u<tl?v*5:0);put(P,heroMesh(c.c),basis(A.r,A.u,A.f,[x,y,z]))}}
