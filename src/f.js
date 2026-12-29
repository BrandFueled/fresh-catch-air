/* ===== game state ===== */
const $=s=>document.querySelector(s);
const SAVE=Object.assign({cash:0,open:0,own:['cub'],sel:0,best:{},xp:0,upg:{},paint:{cub:'cubyel',c172:'conch',bvr:'conch',goose:'marlin'},paints:['cubyel','conch'],fish:{},stamps:{},board:null,n:0,butter:0,tro:{},pals:{},junk:{},wx:0,wxs:0,day:'',boxes:[],eq:{perch:''},sb:{},qn:0},LS.get('save',{}));
const store=()=>{LS.set('save',SAVE);Cloud.touch()};if(!Array.isArray(SAVE.boxes))SAVE.boxes=[];SAVE.boxes=SAVE.boxes.filter(b=>b&&Array.isArray(b.items)&&b.items.length===3&&Array.isArray(b.up));if(!SAVE.eq)SAVE.eq={perch:''};if(!SAVE.sb)SAVE.sb={};
const RANKS=[[0,'Bait Runner'],[400,'Deckhand'],[1200,'First Mate'],[2800,'Captain'],[5500,'Commodore'],[10000,'Legend of the Keys']];
const rankOf=xp=>{let i=0;while(i<RANKS.length-1&&xp>=RANKS[i+1][0])i++;return i};
const In={x:0,y:0,thr:0,flap:0,brake:0},K={};
let mode='menu',last=0,acc=0,cam=null,parts=[],fish=[],flash=0,view=0,meshes={},stick=null,radioT=0,inv=LS.get('inv',false),rings=LS.get('rings',true),Q=1,ft=16,slow=0,qTry=null,B=null,frameN=0;

function radio(text,who,pic){$('#radio').classList.toggle('pic',!!pic);$('#rp').innerHTML=pic?art(pic):'';$('#radio b').textContent=who||(F&&F.phase==='approach'?PL[W.to].n+' tower':PL[W.from].n+' tower');$('#radio span').textContent=text;if(ASK)return;$('#radio').classList.add('on');radioT=Math.max(5,text.length*.075);squelch(text.length)}
function msg(t,s){const e=$('#msg');e.innerHTML=t+(s?`<small>${s}</small>`:'');e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
function toast(ic,t,s){const e=document.createElement('div');e.className='toast';e.innerHTML=`<i>${ic}</i><div><b>${t}</b><span>${s}</span></div>`;$('#toasts').replaceChildren(e);setTimeout(()=>e.remove(),6500)}
function once(k,fn,gap=1e9){const t=F.t;if(F.said[k]==null||t-F.said[k]>gap){F.said[k]=t;fn()}}
const line=k=>draw1(k,ATC[k]);
function ev(n,d){
 if(n==='lift'){if(!F.job.quick)once('lift',()=>{radio(line('lift'));msg('Airborne',In.flap?'Flaps up once you are climbing':'')},40)}
 else if(n==='cruise')F.said.chat=F.t-14;
 else if(n==='approach'&&F.job.quick){F.task=null;F.skm=false;msg('Runway ahead','Butter turns the cooler '+(F.won?'gold':'good'))}
 else if(n==='approach'){msg('Approach','Power back, flaps out, line up');radio(draw1('ap'+W.to,ATC.approach[W.to]))}
 else if(n==='ontop'){msg('On top','Smooth air and colder fish up here');radio(line('ontop'))}
 else if(n==='storm')once('storm',()=>radio(line('storm')),20);
 else if(n==='tornado')F.twisted=1,once('torn',()=>{msg('TORNADO','Turn away');radio(line('tornado'))},25);
 else if(n==='ice')once('ice',()=>radio(line('ice')),30);
 else if(n==='trick'){F.stunts++;const p=d==='loop'?120:70;msg(d==='loop'?'LOOP!':'BARREL ROLL!','');if(!F.free&&F.stuntPay<560){F.stuntPay+=p;cash(p,'Showing off')}trophy(d);once('tr'+d,()=>radio(line(d)),25)}
 else if(n==='spin'){msg('SPIN!','Push down and stop turning');radio(line('spin'))}
 else if(n==='recover'){msg('Saved it');trophy('spin');radio(line('recover'))}
 else if(n==='eye'){msg('The eye','Dead calm. Enjoy it');trophy('eye');cash(1500,'Hurricane hunter');radio(line('eye'))}
 else if(n==='twist'){}
 else if(['vne','blackout','toss','sputter','sinkair','wall'].includes(n))once(n,()=>{if(n==='vne')msg('TOO FAST','Power off, pull up gently');if(n==='blackout')msg('BLACKING OUT','Ease off the stick');radio(line(n))},n==='sinkair'?30:16);
 else if(n==='flapfast')once('ff',()=>msg('Flaps up!','You are too fast for flaps'),12);
 else if(n==='zap'){flash=.85;burstN(1.5,.6,480);once('zap',()=>radio(line('zap')),12)}
 else if(n==='stamp'){const nw=!SAVE.stamps[d.id];if(nw){SAVE.stamps[d.id]=1;F.newStamps=(F.newStamps||0)+1;store()}if(F.phase!=='approach'&&!F.done&&!(F.job.quick&&(F.task||!nw))){chime();toast(d.e,d.n+(nw?' · new stamp':''),d.fact)}}
 else if(n==='bounce'){msg('Bounce');radio(line('bounce'));burstN(.3,.4,300)}
 else if(n==='down'){burstN(.35,.3,400);beep(900,.18,.03,'sawtooth',0,300);splash(F.x,F.y-gearH(),F.z,surface(F.x,F.z).k==='water');if(F.phase==='approach'&&!F.said.down){F.said.down=1;msg(`${F.grade} · ${F.score}`+(F.nb?' · NEW BEST':''),F.job.quick?'':'Hold BRAKE');if(F.grade==='BUTTER'){chime();const w=surface(F.x,F.z).k==='water';for(let k=0;k<(w?46:22);k++)add(F.x+(k%2?1.4:-1.4),w?.3:RW.y+.2,F.z+2,(k%2?1:-1)*(w?3+Math.random()*9:Math.random()*2),w?3+Math.random()*8:.8+Math.random(),F.V*-.35+Math.random()*6,w?[.95,.99,1,.8]:[.82,.82,.84,.55],w?.6:.8,1.1,w?12:-.5,w?1.5:3)}if(!F.free&&(F.won||0)+(F.grade==='BUTTER'?1:0)){const c=$('#cool');c.classList.remove('pop_');void c.offsetWidth;c.classList.add('pop_')}const pr=SAVE.eq.perch;if(pr&&RIDEL[pr]){radio(draw1('rl'+pr+F.grade,RIDEL[pr][F.grade]),RIDEN[pr],pr);if(TELL[pr])TELL[pr][1]()}else radio(draw1('d'+F.grade,ATC.down[F.grade]))}}
 else if(n==='crash'){flash=.6;burstN(1.6,.8,700);burst(F.x,F.y,F.z,70,[1,.55,.15,-1],22,2.4);burst(F.x,F.y,F.z,40,[.15,.15,.18,.9],9,5);splash(F.x,F.y-1,F.z,surface(F.x,F.z).k==='water');radio(line('crash'))}}
/* particles */
function add(x,y,z,vx,vy,vz,c,r,life,g=0,grow=0){if(parts.length<500)parts.push({x,y,z,vx,vy,vz,c,r,l:0,m:life,g,grow})}
function burst(x,y,z,n,c,sp,r){for(let i=0;i<n;i++)add(x,y,z,(Math.random()-.5)*sp,Math.random()*sp*.7,(Math.random()-.5)*sp,c,r*(.4+Math.random()),.6+Math.random()*1.2,6,r)}
function splash(x,y,z,water){for(let i=0;i<30;i++)add(x+(Math.random()-.5)*4,y+.2,z+(Math.random()-.5)*4,(Math.random()-.5)*10,Math.random()*(water?11:4),(Math.random()-.5)*10,water?[.95,.99,1,.8]:[.75,.68,.55,.6],.5+Math.random(),1,14,2)}
/* jumping fish, dolphins, pelicans */
function fishMesh(col,belly){const M=MB();M.loft([[-1.5,.02,.03,0],[-.9,.24,.36,0],[0,.3,.46,0],[.9,.16,.24,0],[1.4,.04,.08,0]],10,(i,s)=>[s<-.2?belly:col,11]);M.tri([0,0,1.3],[0,.6,2.1],[0,0,1.8],col);M.tri([0,0,1.3],[0,0,1.8],[0,-.55,2.1],col);M.tri([0,.4,-.3],[0,.95,.35],[0,.3,.5],sh(col,.7));return mesh(M.o)}
let birds=[];
function updateFish(dt){if(fish.length<16&&Math.random()<dt*7&&F.y<260&&mode!=='menu'){const a=F.ps+(Math.random()-.5)*1.8,d=60+Math.random()*260,x=F.x+Math.sin(a)*d,z=F.z-Math.cos(a)*d;
  if(height(x,z)<-1.4){const big=Math.random()<.18,school=big?3:1+(Math.random()*3|0),h=Math.random()*6.28;for(let i=0;i<school;i++)fish.push({x:x+i*5-4,z:z+i*3,y:-.4,vx:Math.sin(h)*9,vz:-Math.cos(h)*9,vy:(big?11:8)+Math.random()*4,s:big?3:1.5+Math.random(),big,ps:h,d:i*.18,up:0})}}
 for(const f of fish){if(f.d>0){f.d-=dt;continue}if(!f.up){f.up=1;splash(f.x,0,f.z,true)}f.x+=f.vx*dt;f.z+=f.vz*dt;f.y+=f.vy*dt;f.vy-=14*dt;if(f.y<-1){f.dead=1;splash(f.x,0,f.z,true)}}fish=fish.filter(f=>!f.dead);
 if(!birds.length&&Math.random()<dt*.08&&F.y<400&&mode==='fly'&&F.phase==='cruise'){const s=Math.random()<.5?1:-1,x=F.x+s*(70+Math.random()*90),z=F.z-500,y=Math.max(18,F.y-20);for(let i=0;i<7;i++){const k=i-3;birds.push({x:x+k*7,z:z+Math.abs(k)*6,y:y+Math.abs(k)*.6,ph:i*.7})}}
 for(const b of birds){b.z-=(b.vz??13)*dt;b.x+=(b.vx||0)*dt;b.y+=(b.vy||0)*dt;if(b.vy)b.vy=Math.max(0,b.vy-dt*2.5)}{const c=F.ch;if(c&&c.w&&!c.g&&F.z-c.z<420&&mode==='fly'){c.g=1;for(let i=0;i<11;i++)birds.push({x:c.x+16+hs(i,3)*30,z:c.z-60+hs(i,5)*70,y:.6+hs(i,7),ph:i,vx:-6+hs(i,9)*18,vy:6+hs(i,2)*5,vz:4+hs(i,4)*9})}}birds=birds.filter(b=>b.z<F.z+120)}

/* ===== render ===== */
function drawSolids(P,sd){const near=c=>Math.hypot((c.x+.5)*c.size-F.x,(c.z+.5)*c.size-F.z);
 if(sd)for(const c of chunks.values())if(near(c)<sd+300&&(!sd||c.step<=40))put(P,c.m);
 for(const a of apMesh)if(Math.abs(a.z-F.z)<(sd?1400:7500))put(P,a.m);
 for(const l of lmMesh)if(Math.hypot(l.x-F.x,l.z-F.z)<(sd?700:6500))put(P,l.m);
 if(Math.abs(F.z)<1500)put(P,barMesh);
 const far_=sd?500:3800,jm=(k,x,y,z,ps,th,s)=>{if(Math.hypot(x-F.x,z-F.z)<far_){const a=axes(ps,th||0,0);put(P,k,basis(a.r,a.u,a.f,[x,y,z],s||1))}};for(const q of F.tr)if(q.on)jm(meshes.jets[q.k],q.x,q.y,q.z,q.ps,q.th);for(const q of JETS)jm(meshes.jets[q[4]%3],q[0],q[1],q[2],q[3]);
 for(const a of W.ap){jm(meshes.gaA,70,RW.y+1.95,a.z-58,-.5);jm(meshes.gaB,100,RW.y+1.95,a.z-56,.4)}
 if(F.bn){jm(meshes.gaA,F.bn.x,F.bn.y,F.bn.z,0);if(!sd||1)jm(meshes.ban,F.bn.x,F.bn.y+Math.sin(F.t*2)*.4,F.bn.z,0)}
 const C_=F.ch;if(C_&&C_.w){const bx=C_.x+(C_.k==='skim'?34:0),bz=C_.z,by=.18*Math.sin(F.t*1.4);jm(meshes.dboat,bx,by,bz,0);if(!sd&&Math.hypot(bx-F.x,bz-F.z)<420){const t=F.t*(C_.ok?9:2);person(P,meshes.reg1,bx+1.1,by+1.95,bz+4.6,-1.2,{arm:C_.ok?2.8+Math.sin(t)*.3:1.2+Math.sin(t)*.5,arm2:C_.ok?2.8+Math.cos(t)*.3:.2});person(P,meshes.reg2,bx-1.2,by+1.95,bz+5.6,-1.6,{arm:C_.ok?2.7+Math.cos(t)*.3:.3,arm2:C_.ok?2.9:.6});person(P,meshes.keep,bx-.6,by+1.95,bz-4,-1.3,{arm:C_.ok?2.8+Math.sin(t+1)*.3:.2})}
  if(C_.k==='skim'&&!sd)for(let k=-6;k<7;k++)for(const s of[-1,1])jm(meshes.buoy,C_.x+s*20,Math.sin(F.t*1.6+k)*.15,C_.z+k*32,0)}
 if(C_&&C_.k==='balloon'&&!C_.ok)jm(meshes.gbal,C_.x,C_.y+Math.sin(F.t*.8)*1.5,C_.z,F.t*.15);
 if(F.ghost)jm(meshes.isle,F.ghost.x,0,F.ghost.z,0);if(F.ufo){const u=F.ufo.t,o=u<2?(2-u)*90:u>12?(u-12)**3*60:0;jm(meshes.ufo,F.x+9+o,F.y+9+Math.sin(u*2)*2+o*.5,F.z-58,u*2)}
 if(F.job.truck&&!sd){const a=W.ap[1];if(Math.hypot(F.x,F.z-a.z)<900)person(P,meshes.bob,27,RW.y,a.z-150,-1.2,{arm:2.6+Math.sin(F.t*6)*.4,arm2:.5,el2:1.5})}
 const T_=F.task;if(T_&&(T_.k==='drop'||T_.k==='qdrop')){if(T_.w&&!C_)jm(meshes.dboat,T_.x,T_.y,T_.z,.6);if(T_.p){const m=basis([1,0,0],[0,1,0],[0,0,-1],[T_.p.x,T_.p.y,T_.p.z],3.4);put(P,meshes.cooler,mul(m,rotX(F.t*5,0,0,0)))}}
 if(F.done!==2)drawPlane(P);if(mode==='walk'||mode==='talk')drawPeople(P)}
function drawPlane(P){const A=F.air?{f:F.f,r:F.r,u:F.u}:axes(F.ps,F.th+(F.air||F.p.id!=='cub'?0:.13*(1-sm(8,20,F.V))),F.ph),m=basis(A.r,A.u,A.f,[F.x,F.y-(F.p.id==='cub'&&!F.air?.12*(1-sm(8,20,F.V)):0),F.z]),d=meshes;F.PM=m;put(P,d.body,m);
 put(P,d.flap,mul(m,rotX(F.flapA*.34,0,d.hinge[0],d.hinge[1])));const a=F.inp.x*.38;put(P,d.ail[0],mul(m,rotX(-a,0,d.hinge[0],d.hinge[1])));put(P,d.ail[1],mul(m,rotX(a,0,d.hinge[0],d.hinge[1])));
 put(P,d.elev,mul(m,rotX(-F.inp.y*.35,0,d.eh[0],d.eh[1])));put(P,d.rud,mul(m,rotY(-F.inp.x*.3,0,d.rh[0],d.rh[1])));
 F.spin=(F.spin||0)+(F.rpm>.02||F.V>3?.25+F.rpm*.9:0);for(const p of d.props)put(P,d.prop,mul(m,rotZ(F.spin,p[0],p[1],p[2])));drawRide(P,m)}
function person(P,h,x,y,z,yaw,o={}){const A=axes(yaw,o.lean||0,o.sway||0),bob=Math.abs(Math.cos(o.ph||0))*(o.amp||0)*.04,m=basis(A.r,A.u,A.f,[x,y+bob,z]),s=Math.sin(o.ph||0)*(o.amp||0),c=Math.cos(o.ph||0)*(o.amp||0);put(P,h.body,m);
 const leg=(q,s,c)=>{const t=mul(m,rotX(s*.62+(o.sit?1.35:0),q*.115,.84,0));put(P,h.leg,t);put(P,h.shin,mul(t,rotX(-Math.max(0,.12*(o.amp||0)-c*.85)-(o.sit?1.35:0),0,-.41,0)))};leg(-1,s,c);leg(1,-s,-c);
 const arm=(q,a,b,out)=>{const w=q*.292*(h.wide||1),t=mul(mul(m,rotX(a,w,1.44,0)),rotZ(q*(out||.07),0,0,0));put(P,h.arm,t);put(P,h.fore,mul(t,rotX(b,0,-.285,0)))};
 if(o.carry){arm(-1,.55,.95,-.02);arm(1,.55,.95,-.02);put(P,meshes.cooler,mul(m,rotX(0,0,1.0,-.50)))}else{arm(-1,(o.arm||0)-s*.55,(o.el??.22)+Math.max(0,-s)*.5,o.out);arm(1,(o.arm2||0)+s*.55,(o.el2??.22)+Math.max(0,s)*.5,o.out2)}}
function drawPeople(P){const[bx,bz]=barZ(),t=performance.now()/1000,y=RW.y,tk=mode==='talk';
 person(P,meshes.bob,B.bob[0],y,B.bob[1],B.bobYaw,{sway:Math.sin(t*1.1)*.045,lean:Math.sin(t*.8)*.025,arm:tk?.75+Math.sin(t*3.1)*.35:.15,el:tk?1.1+Math.sin(t*4.3)*.4:.35,arm2:.55+Math.sin(t*.6)*.05,el2:1.55,out2:.10});
 {const A=axes(B.bobYaw,0,0),m=basis(A.r,A.u,A.f,[B.bob[0],y,B.bob[1]]);put(P,meshes.mug,mul(m,rotX(0,.33,1.33,-.40)))}
 const H=atHome(),sx=bx-.4,sz=bz+.4;if(H){person(P,meshes.reg1,sx-.6,y-.36,sz-.8,3.1,{sit:1,arm:.7,el:.9,arm2:.6,el2:1.1});person(P,meshes.reg2,sx+.5,y-.36,sz+.8,0,{sit:1,arm:.8+Math.max(0,Math.sin(t*.7))*.6,el:1.2,arm2:.6,el2:.9});person(P,meshes.keep,bx+7.4,y,bz-3.2,-.6,{arm:.3,arm2:1.2+Math.sin(t*2)*.1,el2:1})}
 else{person(P,meshes.reg1,bx-5,y,bz-3.7,0,{arm:.8,el:1.2});person(P,meshes.reg2,bx+1.6,y,bz-5,1.5,{arm:.8+Math.max(0,Math.sin(t*.7))*.7,el:1.2});person(P,meshes.keep,bx+1,y+1,bz+3.2,0,{arm:.7,arm2:.9+Math.sin(t*3)*.1,el2:1})}
 person(P,meshes.me,B.x,B.y,B.z,B.yaw,{ph:B.ph,amp:B.v,carry:B.stage>=2})}
let SKY_=null;
function draw(dt){const cv=$('#cv'),dpr=Math.min(devicePixelRatio||1,2)*Q,w=Math.round(innerWidth*dpr),h=Math.round(innerHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const asp=w/h;
 const menu=mode==='menu'||mode==='end',T=performance.now()/1000,walk=mode==='walk'||mode==='talk';let ex,at,upv=[0,1,0];
 if(menu){const a=T*.10+.5,r=asp<1?20:17;ex=[F.x+Math.sin(a)*r,F.y+2.6,F.z+Math.cos(a)*r];at=asp<1?[F.x,F.y-(mode==='end'?.5:5.2),F.z]:[F.x,F.y,F.z]}
 else if(walk){const tk=mode==='talk',f=[Math.sin(B.cam),-Math.cos(B.cam)];let tx=B.x-f[0]*6.2,tz=B.z-f[1]*6.2,ty=B.y+3.1,lk=[B.x+f[0]*3,B.y+1.5,B.z+f[1]*3];if(tk){const d=nrm([B.bob[0]-B.x,0,B.bob[1]-B.z]);tx=B.bob[0]-d[0]*2.75-d[2]*.9;tz=B.bob[1]-d[2]*2.75+d[0]*.9;ty=RW.y+1.9;lk=[B.bob[0],RW.y+(asp<1?.72:1.4),B.bob[1]]}
  if(!cam){cam=[tx,ty,tz];cam.l=lk}const k=1-Math.exp(-dt*6);for(let i=0;i<3;i++){cam[i]+=([tx,ty,tz][i]-cam[i])*k;cam.l[i]+=(lk[i]-cam.l[i])*k}ex=[cam[0],Math.max(cam[1],RW.y+.8),cam[2]];at=cam.l}
 else{const big=F.p.id==='goose'?1.3:1,back=[17.5,34,10][view]*big,upk=[4.5,10,2.5][view]*big,lv=[Math.sin(F.ps),0,-Math.cos(F.ps)];if(!F.cf||!cam){F.cf=F.air?F.f.slice():lv;F.cu=[0,1,0];cam=[0,0,0]}
  const st=F.air?Math.max(sm(.60,.92,Math.abs(F.f[1])),sm(.30,-.15,F.u[1])):0,tf=F.air?nrm(mix3(F.f,F.d,.5)):lv,tu=nrm(mix3([0,1,0],F.u,Math.max(st,.20)));if(F.done!==2){F.cf=nrm(mix3(F.cf,tf,1-Math.exp(-dt*4.4)));F.cu=nrm(mix3(F.cu,tu,1-Math.exp(-dt*4)));}
  const cf=F.cf,cu=nrm([0,1,2].map(i=>F.cu[i]-cf[i]*dot(F.cu,cf)));if(F.done!==2)for(let i=0;i<3;i++)cam[i]=[F.x,F.y,F.z][i]-cf[i]*back+cu[i]*upk;
  const sk=RM?0:Math.min(1.2,F.turb*.9)+(F.shk||0)*.5+(F.done===2?Math.max(0,1-F.endT)*2:0)+(!F.air?F.rpm*.02+F.V*.0022:0),R=()=>(Math.random()-.5)*sk;ex=[cam[0]+R(),Math.max(cam[1],Math.max(0,height(cam[0],cam[2]))+2)+R(),cam[2]+R()];at=[F.x+cf[0]*16+cu[0]*1.2,F.y+cf[1]*16+cu[1]*1.2,F.z+cf[2]*16+cu[2]*1.2];upv=cu}
 const Fw=nrm([at[0]-ex[0],at[1]-ex[1],at[2]-ex[2]]),R=nrm(crs(Fw,upv)),U=crs(R,Fw);
 const fov=(asp<1?(menu||walk?1.05:1.22):.95)+(F.air?sm(30,90,F.V)*.08:0),tn=Math.tan(fov/2),nr=walk||menu?.3:mix(1.1,4,sm(60,400,F.y)),fr=46000;
 const Pm=new Float32Array([1/(tn*asp),0,0,0,0,1/tn,0,0,0,0,(fr+nr)/(nr-fr),-1,0,0,2*fr*nr/(nr-fr),0]),V=new Float32Array([R[0],U[0],-Fw[0],0,R[1],U[1],-Fw[1],0,R[2],U[2],-Fw[2],0,-dot(R,ex),-dot(U,ex),dot(Fw,ex),1]),VP=mul(Pm,V);
 /* light: time of day, storms, breaking out on top of the clouds */
 let gloom=0;for(const s of F.storms){const d=Math.hypot(F.x-s.x,F.z-s.z);if(F.y<s.top)gloom=Math.max(gloom,sm(s.r*2.4,s.r*.6,d))}
 const hd=F.hu?Math.hypot(ex[0]-F.hu.x,ex[2]-F.hu.z):1e9,inEye=1-sm(560,980,hd),above=Math.max(inEye,sm(W.deck-40,W.deck+160,ex[1])),prog_=cl(-F.z/W.L,0,1),L=SKY_=skyAt(mix(W.t0,W.t1,menu?0:prog_),above),gk=1-gloom*.5,cov=W.cov,night=L.n;
 const top=L.top.map(v=>v*gk),hor=L.hor.map(v=>v*(1-gloom*.42)),sc=L.sc.map(v=>v*(1-gloom*.8)),amb=L.amb*(1-gloom*.35)*(mode==='talk'?1.35:1),inC=cov>.5&&!inEye?(1-sm(20,120,Math.abs(ex[1]-W.deck)))*sm(.5,.9,cov):0;
 const vis=mix(3700,13500,sm(80,2400,ex[1]))*(1-gloom*.35)*(1-(W.rain*.35+W.snow*.25)*(1-above)),fogk=1/mix(vis,150,inC*.92);
 /* shadow map */
 const agl=F.y-surface(F.x,F.z).y,sr=menu?60:walk?55:cl(150+agl*.9,150,620),sdir=nrm([L.sun[0],Math.max(L.sun[1],.16),L.sun[2]]),shOn=agl<800?cl((L.sc[0]+L.sc[1])*.8,0,1)*(1-gloom*.7)*(1-W.X.gray*(1-above)*.75):0;let SM=I4;
 if(shOn>.02){const f=sdir.map(v=>-v),r=nrm(crs(f,[0,1,0])),u=crs(r,f),c0=walk?[B.x,B.y,B.z]:[F.x+Fw[0]*sr*.45*(menu?0:1),F.y-Math.min(agl,200)*.5,F.z+Fw[2]*sr*.45*(menu?0:1)],tx=2*sr/SHN,q=[Math.round(dot(r,c0)/tx)*tx,Math.round(dot(u,c0)/tx)*tx,dot(f,c0)],D=900;
  SM=new Float32Array([r[0]/sr,u[0]/sr,f[0]/D,0,r[1]/sr,u[1]/sr,f[1]/D,0,r[2]/sr,u[2]/sr,f[2]/D,0,-q[0]/sr,-q[1]/sr,-q[2]/D,1]);
  gl.bindFramebuffer(gl.FRAMEBUFFER,shF);gl.viewport(0,0,SHN,SHN);gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2.2,4);gl.useProgram(PD.p);attr(1);gl.uniformMatrix4fv(PD.u.VP,false,SM);drawSolids(PD,sr);gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
 gl.viewport(0,0,w,h);const wd=windAt(F.t,0);
 const U1=P=>{const u=P.u;gl.useProgram(P.p);gl.uniform3fv(u.uTop,top);gl.uniform3fv(u.uHor,hor);gl.uniform3fv(u.uSun,L.sun);gl.uniform3fv(u.uSunC,sc);gl.uniform1f(u.uAmb,amb);gl.uniform1f(u.uNight,night);gl.uniform1f(u.uFlash,flash);gl.uniform1f(u.uT,T%1000);gl.uniform2f(u.uWind,W.wind[0],W.wind[1]);gl.uniform1f(u.uFog,fogk);gl.uniform1f(u.uSnow,W.snow);gl.uniform3fv(u.eye,ex);
  if(u.VP){gl.uniformMatrix4fv(u.VP,false,VP);if(u.uSh){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shT);gl.uniform1i(u.uSh,0);gl.uniformMatrix4fv(u.uSM,false,SM);gl.uniform1f(u.uShOn,shOn)}gl.uniform1f(u.uFar,0);gl.uniform1f(u.uDrop,0)}};
 gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.depthMask(false);gl.disable(gl.DEPTH_TEST);U1(P2);attr(1);gl.bindBuffer(gl.ARRAY_BUFFER,skyB);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.uniform3fv(P2.u.cR,R);gl.uniform3fv(P2.u.cU,U);gl.uniform3fv(P2.u.cF,Fw);gl.uniform2f(P2.u.uTan,tn*asp,tn);gl.uniform1f(P2.u.uCld,Math.max(cov*.95*(1-above),inC));gl.uniform1f(P2.u.uMoon,L.moon);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);attr(4);
 const see=c=>{const dx=(c.x+.5)*c.size-ex[0],dz=(c.z+.5)*c.size-ex[2],d=Math.hypot(dx,dz);return d<c.size*1.15||(dx*Fw[0]+dz*Fw[2])/d>-.1||Fw[1]<-.6};
 const nearV=[...chunks.values()].filter(see),farV=[...fars.values()].filter(see),hugeV=[...huge.values()].filter(see);
 U1(P1);drawSolids(P1,0);for(const c of nearV)put(P1,c.m);
 for(const f of fish){if(f.d>0)continue;const a=axes(f.ps,Math.atan2(f.vy,9),f.big?0:.2);put(P1,f.m?meshes[f.m]:f.big?meshes.dolphin:meshes.fish,basis(a.r,a.u,a.f,[f.x,f.y,f.z],f.s))}
 for(const b of birds){const m=basis([1,0,0],[0,1,0],[0,0,-1],[b.x,b.y,b.z],1.5),k=Math.sin(T*5+b.ph)*.45;put(P1,meshes.bird,m);put(P1,meshes.wing,mul(m,rotZ(k,0,0,0)));put(P1,meshes.wing,mul(m,rotZ(3.1416-k,0,0,0)))}
 gl.uniform1f(P1.u.uFar,1850);gl.uniform1f(P1.u.uDrop,5);for(const c of farV)put(P1,c.m,FARM);gl.uniform1f(P1.u.uFar,6300);gl.uniform1f(P1.u.uDrop,14);for(const c of hugeV)put(P1,c.m,HUGM);
 U1(PW);for(const c of nearV)put(PW,c.w);gl.uniform1f(PW.u.uFar,1850);for(const c of farV)put(PW,c.w,FARM);gl.uniform1f(PW.u.uFar,6300);for(const c of hugeV)put(PW,c.w,HUGM);
 /* cloud deck */
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);if(cov>.15){U1(PL_);gl.uniform1f(PL_.u.uCov,cov);gl.uniform3f(PL_.u.uEye,F.hu?F.hu.x:0,F.hu?F.hu.z:0,F.hu?820:0);put(PL_,deckM,new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,ex[0],W.deck,ex[2],1]))}
 /* sprites */
 const q=[],spr=(x,y,z,r,c,sy=1,ax_)=>{const d=(x-ex[0])*Fw[0]+(y-ex[1])*Fw[1]+(z-ex[2])*Fw[2];if(d<1)return;const a=ax_?ax_[0]:[R[0]*r,R[1]*r,R[2]*r],b=ax_?ax_[1]:[U[0]*r*sy,U[1]*r*sy,U[2]*r*sy];q.push({d,x,y,z,a,b,c})},glow=(x,y,z,r,c,a)=>spr(x,y,z,r,[c[0],c[1],c[2],-a]);
 for(const p of parts){p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=p.g*dt;const f=1-p.l/p.m;if(f>0)spr(p.x,p.y,p.z,p.r+p.grow*(1-f),[p.c[0]*(p.c[3]<0?1:amb),p.c[1]*(p.c[3]<0?1:amb),p.c[2]*(p.c[3]<0?1:amb),p.c[3]*f])}parts=parts.filter(p=>p.l<p.m);
 const ccol=(k=1)=>[0,1,2].map(i=>cl((amb*.42+hor[i]*.2+sc[i]*.42)*k,0,1.1)),cc=ccol();
 /* puffy clouds around the deck */
 for(let i=Math.floor((-F.z-4200)/300);i<(-F.z+4200)/300;i++)for(const sd of(cov>.9&&ex[1]>W.deck-60?[0,1,2,3,4]:[0,1])){if(hs(i,W.i*9+1+sd*50)>cov*.85+.12)continue;if(F.hu&&Math.hypot((hs(i,3+sd*9)-.5)*5200-F.hu.x,-i*300-F.hu.z)<1000)continue;const x=(hs(i,3+sd*9)-.5)*5200,z=-i*300,y=W.deck+20+hs(i,5+sd)*90,r=55+hs(i,4+sd)*85,dd=Math.hypot(x-F.x,z-F.z),fa=sm(4200,2600,dd)*sm(40,170,Math.hypot(x-ex[0],y-ex[1],z-ex[2]));if(fa<=0)continue;
  for(let k=0;k<7;k++)spr(x+(hs(i,k+11)-.5)*r*3,y+(hs(k,i+7)-.25)*r*.8,z+(hs(i+k,13)-.5)*r*2,r*(.55+hs(k,i)*.5),[...cc,.62*fa],.72)}
 for(const s of F.storms){const d=Math.hypot(s.x-F.x,s.z-F.z);if(d>5200)continue;const fa=sm(5200,3600,d),lit=Math.sin(T*1.7+s.v*40)*Math.sin(T*9.1+s.v*9)>.86,H=s.top-s.base;
  for(let k=0;k<40;k++){const lv=k<15?hs(k,4)*.16:(k-14)/26,a=k*2.39,wide=k<15?1:lv>.86?.95:.42,rr=(k<15?Math.sqrt((k+.5)/15):Math.sqrt(hs(k,3)))*s.r*wide,g=lit?.75:mix(.17,.62,lv*lv)*(.35+.65*amb)+hs(k,5)*.05,tn_=lit?[g,g*1.03,g*1.15]:[g+sc[0]*.16*lv,g+sc[1]*.15*lv,g*1.12+sc[2]*.16*lv];spr(s.x+Math.cos(a)*rr,s.base+lv*H+Math.sin(a*1.7)*30,s.z+Math.sin(a)*rr*.8,s.r*(.62+hs(k,s.v*99|0)*.26+(lv>.86?.25:0)),[...tn_,.9*fa*sm(20,120,d+Math.abs(F.y-s.base-lv*H)*.5)],.9)}
  for(let k=0;k<30;k++){const x=s.x+(hs(k,5)-.5)*s.r*1.7,z=s.z+(hs(k,9)-.5)*s.r*1.3,yy=s.base*(1-((T*.9+hs(k,2))%1));spr(x,yy,z,1,[.5*amb+.06,.57*amb+.06,.66*amb+.08,.17*fa],1,[[R[0]*4,R[1]*4,R[2]*4],[-6,-60,0]])}
  if(lit){let x=s.x+(s.v-.5)*80,y=s.base+20,z=s.z;for(let k=0;k<8;k++){const nx=x+(Math.random()-.5)*70,ny=y-(s.base+20)/8,dx=(nx-x)/2,dy=(ny-y)/2;spr(x+dx,y+dy,z,1,[.9,.94,1,fa],1,[[R[0]*4,R[1]*4,R[2]*4],[dx*1.5,dy*1.5,0]]);x=nx;y=ny}glow(s.x,s.base,s.z,s.r*2.4,[.6,.7,1],.5*fa)}}
 if(F.hu&&hd<9000)for(let k=0;k<170;k++){const a=k*2.399+T*.02,q_=hs(k,3),rr=930+q_*q_*1500,H=mix(2500,1100,q_),lv=hs(k,5),x=F.hu.x+Math.cos(a)*rr*(1+lv*.12),z=F.hu.z+Math.sin(a)*rr*(1+lv*.12),y=300+lv*H,g=mix(.20,.80,lv)*(.4+.6*amb),d=Math.hypot(x-ex[0],y-ex[1],z-ex[2]);spr(x,y,z,250+hs(k,7)*170,[g+sc[0]*.12*lv,g+sc[1]*.12*lv,g*1.07+sc[2]*.12*lv,.8*sm(60,420,d)*sm(9000,7000,d)],.8)}
 if(F.tw){const g=F.tw,d=Math.hypot(g.x-F.x,g.z-F.z);if(d<5000){const fa=sm(5000,3500,d);for(let k=0;k<34;k++){const l=k/33,a=k*1.9+T*(7-l*4),r=16+l*l*130,wob=Math.sin(l*4+T*1.3)*40*l,c=.20*(.4+.6*amb)+l*.08;spr(g.x+Math.cos(a)*r*.45+wob,l*W.deck*.96,g.z+Math.sin(a)*r*.45,r*.9+12,[c*1.12,c*1.03,c,.75*fa],1.25)}for(let k=0;k<14;k++){const a=k*.9+T*4;spr(g.x+Math.cos(a)*70,12+hs(k,2)*26,g.z+Math.sin(a)*70,46,[.42*amb,.34*amb,.24*amb,.42*fa],.6)}}}
 const wet=Math.max(W.rain*(1-above),(F.wet||0)*(1-inEye)),snowy=W.snow&&-F.z>W.L*.36&&ex[1]<W.deck+100;
 if(!menu&&(wet>.1||snowy))for(let i=0;i<(snowy?110:130*Math.min(1,wet));i++){const v=F.air?0:1,sx=((hs(i,1)*80+T*wd[0])%80+80)%80-40,sz=((hs(i,2)*80+T*wd[1])%80+80)%80-40,sy=((hs(i,3)*50-T*(snowy?5:42))%50+50)%50-20;
  if(snowy)spr(ex[0]+sx+Fw[0]*22,ex[1]+sy,ex[2]+sz+Fw[2]*22,.2,[amb,amb,amb,.85]);else spr(ex[0]+sx+Fw[0]*25,ex[1]+sy,ex[2]+sz+Fw[2]*25,1,[.6*amb+.15,.68*amb+.15,.78*amb+.15,.28],1,[[R[0]*.08,R[1]*.08,R[2]*.08],[wd[0]*.03-Fw[0]*F.V*.012,1.6,wd[1]*.03-Fw[2]*F.V*.012]])}
 /* the airplane: prop blur, spray, trails, night lights */
 if(F.done!==2&&F.PM){const m=F.PM,off=(x,y,z)=>[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];
  if(F.rpm>.15)for(const p of meshes.props){const o=off(...p),k=meshes.R*1.02;spr(...o,1,[.55*amb,.56*amb,.58*amb,.13],1,[[m[0]*k,m[1]*k,m[2]*k],[m[4]*k,m[5]*k,m[6]*k]])}
  const s=SPEC[F.p.id].s,sy=SPEC[F.p.id].y;if(night>.1||gloom>.3){const n_=Math.max(night,gloom);glow(...off(-s,sy,-.8),1.3,[1,.12,.1],.8*n_);glow(...off(s,sy,-.8),1.3,[.1,1,.3],.8*n_);if(T%1.1<.12)glow(...off(0,sy+.3,-.6),4,[1,1,1],.9*n_);if(F.phase!=='cruise'&&!menu&&!walk)glow(...off(0,.2,-5),2.4,[1,.95,.8],.5*n_)}
  const sf=surface(F.x,F.z);if(!F.air&&sf.k==='water'&&F.V>2)for(const k of[-1.5,1.5]){const o=off(k,-1.5,-2+Math.random()*4);if(Math.random()<.8)add(o[0],.2,o[2],(Math.random()-.5)*2+m[0]*k*F.V*.12,1+F.V*.10,(Math.random()-.5)*2+m[2]*k*F.V*.12,[.95,.99,1,.55],.35,.8,7,2.2)}
  if(F.air&&F.y<14&&sf.k==='water'&&Math.random()<.5)add(F.x,.3,F.z,(Math.random()-.5)*6,2,(Math.random()-.5)*6,[.95,.99,1,.3],1,.8,3,3);
  if(F.air&&(Math.abs(F.ph)>.6||F.stall||Math.abs(F.g)>2.6))for(const k of[-s,s]){const o=off(k,sy,.3);add(...o,0,0,0,[1,1,1,.26],.12,.8,0,.5)}
  if(F.dmg>.6&&Math.random()<.4){const o=off(0,.3,-3);add(...o,0,2,0,[.2,.2,.22,.5],.6,1.4,-1,2)}}
 /* airport lights: approach lights, glide path lights, runway edges at night */
 const dk=Math.max(night,W.X.gray*(1-above)*.8,gloom);
 for(const a of W.ap){const dz=F.z-a.z;if(Math.abs(dz)>5200||ex[1]>2600)continue;const id=a===W.ap[1];
  if(dk>.12){for(let k=0;k<=16;k++)for(const s of[-1,1])glow(s*(RW.w/2+1.6),RW.y+.9,a.z-k*40,2.2,k===0?[.2,1,.45]:k===16?[1,.2,.15]:[1,.86,.55],.8*dk);for(let k=0;k<6;k++)glow(66+k*7.6,RW.y+1,a.z-9.5,1.2,[.25,.5,1],.7*dk);for(const l of labels)if(!l.ap&&!l.lm&&Math.abs(l.z-a.z)<800)glow(l.x-6.6,l.y-9,l.z,4,[1,.7,.3],.45*night);glow(112,RW.y+26,a.z-126,3,T%1.6<.2?[1,.2,.15]:[.1,0,0],1)}
  const hit=Math.floor(T*14)%22,fd=mix(1,.10,sm(900,3200,Math.hypot(dz,ex[1]*2.2)));for(let k=0;k<11;k++){const z=a.z+40+k*34,y=RW.y+1.2;glow(0,Math.max(y,height(0,z)+1.2),z,k===10-hit?7:2.4,[1,.96,.86],(k===10-hit?.95:.35+.4*dk)*fd)}
  if(id&&F.air){const zt=a.z-120,g=(F.y-gearH()-RW.y)/Math.max(30,F.z-zt+30);for(let k=0;k<4;k++)glow(-31-k*4,RW.y+1.4,zt,2.6,g>GS()*(.63+k*.19)?[1,1,1]:[1,.08,.05],.95)}
  if(id&&rings&&F.phase==='approach'&&F.air)for(let k=7;k>0;k--){const z=a.z-90+k*330;if(z>F.z-30||z<F.z-1500)continue;const y=glide(z),al=sm(1500,900,F.z-z)*.8;for(let j=0;j<16;j++){const t=j/16*6.283;glow(Math.cos(t)*19,y+Math.sin(t)*14,z,2.7,Math.abs(F.x)<19&&Math.abs(F.y-y)<16?[.3,1,.75]:[1,.75,.3],al)}}
  const l=Math.hypot(wd[0],wd[1])||1;for(let k=0;k<5;k++)spr(30+wd[0]/l*k*1.1,RW.y+9-k*(.5-Math.min(.4,l*.04)),a.z-70+wd[1]/l*k*1.1,.85-k*.09,k%2?[amb,amb,amb,1]:[amb,.42*amb,.15*amb,1])}
 if(night>.2){for(const l of lmMesh)if(l.l.id==='reef'||l.l.id==='staug'){const hh=l.l.id==='reef'?46:63,a=T*1.1;glow(l.x,Math.max(0,height(l.x,l.z))+hh,l.z,14,[1,.92,.7],.9*night);for(const s of[1,-1])spr(l.x+Math.cos(a)*90*s,Math.max(0,height(l.x,l.z))+hh,l.z+Math.sin(a)*90*s,1,[1,.94,.75,-.22*night],1,[[Math.cos(a)*90,0,Math.sin(a)*90],[0,5,0]])}}
 {const T_=F.task;if(T_&&T_.k==='qdrop'&&!T_.p&&!SAVE.dropOk&&F.air&&F.z-T_.z<700){const s=splashAt();for(let j=0;j<14;j++){const a=j/14*6.283;glow(s[0]+Math.cos(a)*13,1.2,s[1]+Math.sin(a)*13,3,[.4,1,.9],.95)}glow(s[0],1.5,s[1],5,[.4,1,.9],.8);T_.quickHint=1}
 if(F.ufo){const u=F.ufo.t,o=u<2?(2-u)*90:u>12?(u-12)**3*60:0;for(let j=0;j<8;j++){const a=j*.785+u*3;glow(F.x+9+o+Math.cos(a)*5,F.y+8.6+Math.sin(u*2)*2+o*.5,F.z-58+Math.sin(a)*5,2.4,j%2?[.4,1,.7]:[1,.5,.9],.9)}}if(F.ghost&&night>.1)glow(F.ghost.x,8,F.ghost.z,16+Math.sin(T*2)*4,[.5,1,.8],.9);
 if(SAVE.eq.wrench&&F.rpm>.5&&!menu&&F.PM&&Math.random()<.5){const m=F.PM;add(m[4]*-.6+m[8]*-2.5+m[12],m[5]*-.6+m[9]*-2.5+m[13],m[6]*-.6+m[10]*-2.5+m[14],F.d[0]*F.V*.4,-1,F.d[2]*F.V*.4,[1,.75,.2,-.8],.18,.5)}
 if(T_&&T_.k==='balloon')glow(T_.x,T_.y,T_.z,26,[1,.75,.25],.35);
 if(T_&&(T_.k==='drop'||T_.k==='qdrop')&&!T_.p)for(let j=0;j<22;j++){const a=j/22*6.283+T*.4;glow(T_.x+Math.cos(a)*26,T_.y+2+Math.sin(T*3)*.6,T_.z+Math.sin(a)*26,3,[1,.55,.3],.95)}if(F.eng==='dead'&&Math.random()<.5&&F.PM)add(F.x,F.y+.4,F.z,0,1.5,0,[.2,.2,.22,.4],.5,1.4,-1,2)}
 if(walk){const[bx,bz]=barZ();if(night>.1)for(let k=0;k<5;k++)glow(bx+2+k*1.1,RW.y+3.1,bz-2-k*1.4,1.8,[1,.75,.4],.5*night);const g=B.stage<1?[B.bob[0],RW.y+2.45,B.bob[1]]:[F.x,F.y+4.2,F.z];if(mode==='walk'){const b=Math.sin(T*4)*.18;glow(g[0],g[1]+b,g[2],.8+(B.stage?.8:0),[1,.72,.2],.95)}}
 if(F.done!==2&&shOn<.35){const s=surface(F.x,F.z),ha=F.y-s.y;if(ha<150){const k=.42*(1-ha/150),a=axes(F.ps,0,0);spr(F.x,s.y+.3,F.z,1,[0,0,0,k],1,[[a.r[0]*7,0,a.r[2]*7],[a.f[0]*4.5,0,a.f[2]*4.5]])}}
 q.sort((a,b)=>b.d-a.d);const n=q.length,buf=new Float32Array(n*54);let o=0;const C=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];
 for(const e of q)for(const[i,j]of C){buf[o++]=e.x+e.a[0]*i+e.b[0]*j;buf[o++]=e.y+e.a[1]*i+e.b[1]*j;buf[o++]=e.z+e.a[2]*i+e.b[2]*j;buf[o++]=i;buf[o++]=j;buf[o++]=e.c[0];buf[o++]=e.c[1];buf[o++]=e.c[2];buf[o++]=e.c[3]}
 gl.useProgram(P3.p);attr(3);gl.uniformMatrix4fv(P3.u.VP,false,VP);gl.bindBuffer(gl.ARRAY_BUFFER,sprB);gl.bufferData(gl.ARRAY_BUFFER,buf,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,3,gl.FLOAT,false,36,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,36,12);gl.vertexAttribPointer(2,4,gl.FLOAT,false,36,20);gl.drawArrays(gl.TRIANGLES,0,n*6);gl.depthMask(true);
 return{VP,ex}}
const HUGM=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,-14,0,1]);const FARM=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,-5,0,1]);

/* ===== HUD ===== */
const FL=['UP','HALF','FULL'],put_=(s,t)=>{const e=$(s);if(e._t!==t){e._t=t;e.textContent=t}};
function placeLabels(v,list,maxD){let i=0;const L=$('#labels').children;for(const l of list){const m=v.VP,w=m[3]*l.x+m[7]*l.y+m[11]*l.z+m[15],d=Math.hypot(l.x-F.x,l.z-F.z);if(w<=1||(d>(l.lm?2600:l.ap?3500:900)&&!l.go)||i>=L.length)continue;const x=(m[0]*l.x+m[4]*l.y+m[8]*l.z+m[12])/w,y=(m[1]*l.x+m[5]*l.y+m[9]*l.z+m[13])/w;if(Math.abs(x)>.82||y>.52||y<-.8)continue;const e=L[i++];e.textContent=l.t;e.className=l.lm?(SAVE.stamps[l.lm.id]?'':'new'):l.go?'go':'';e.style.display='block';e.style.left=(x*50+50)+'%';e.style.top=(50-y*50)+'%'}for(;i<L.length;i++)L[i].style.display='none'}
function hud(v){const p=F.p,agl=F.y-surface(F.x,F.z).y-gearH(),pr=cl(-F.z/W.L,0,1),gnd=mix(PL[W.from].alt,PL[W.to].alt,pr);
 put_('#spd b',''+Math.round(F.V*1.944));put_('#alt b',(Math.max(0,Math.round(((F.y-gearH()-RW.y)*3.281+gnd)/10)*10)).toLocaleString('en-US'));put_('#vsi',(F.vsi>.5?'▲ ':F.vsi<-.5?'▼ ':'')+(Math.round(Math.abs(F.vsi)*197/50)*50)+' fpm');
 $('#spd').classList.toggle('bad',F.stall||(F.air&&F.V<p.vs*1.08));
 const dz=W.ap[1].z-90,dd=Math.hypot(F.x,dz-F.z),br=Math.atan2(-F.x,-(dz-F.z))-F.ps;$('#arrow').style.transform=`rotate(${br}rad)`;put_('#dist',PL[W.to].n+' '+(dd/1852).toFixed(1)+' nm');
 $('#fresh i').style.width=F.fresh+'%';$('#fresh i').style.background=F.fresh>60?'#46e0a8':F.fresh>30?'#ffc845':'#ff6b57';$('#dmg i').style.width=(100-F.dmg*100)+'%';$('#fresh').style.display=F.free?'none':'';
 const wd=windAt(F.t,F.y),ws=Math.hypot(...wd),wa=Math.atan2(wd[0],-wd[1])-F.ps;$('#wind em').style.transform=`rotate(${wa}rad)`;put_('#wind span',Math.round(ws*1.944)+' kt wind');
 const J=F.job;if(J.mod==='rush'){const left=J.par-F.ft;put_('#clock',(left<0?'LATE ':'')+Math.floor(Math.abs(left)/60)+':'+String(Math.floor(Math.abs(left)%60)).padStart(2,'0'));$('#clock').style.color=left<15?'#ff8a73':'#ffe9c2'}else put_('#clock','');
 /* coach */
 let tip='',hot=0;const lane=W.float?'the buoy lane':'the runway',lx=W.float?-145:0,dT=F.z-(W.ap[1].z-90);
 const T0=F.task,qk=F.job.quick;if(qk&&In.flap===1&&F.phase==='cruise'&&agl>16&&!F.fu){F.fu=1;In.flap=0}
 if(F.phase==='taxi')tip=F.busy&&W.from!=='x'&&(APT[W.from]||{}).tr&&Math.abs(F.x)<60?'Hold. Jet on the runway':Math.abs(F.x-lx)>14?`Add a little power and taxi to ${lane}`:Math.abs(Math.sin(F.ps))>.2||Math.cos(F.ps)<0?'Turn to line up with the '+(W.float?'buoys':'runway'):F.flap?'Full power. Let the speed build':(hot=1,'Flaps to HALF, then full power');
 else if(F.sp)tip='SPIN! Push down, stop turning';
 else if(F.eng==='dead'&&F.air)tip='Glide at '+Math.round(p.vs*1.45*1.944)+' kt. '+(W.float?'Water or flat ground':'Find flat ground');
 else if(F.eng==='ice')tip='Tap CARB HEAT';
 else if(F.shk)tip='Too fast! Power off, pull gently';
 else if(F.busy&&F.phase==='approach'&&F.air&&dT<1500&&dT>-200)tip='Jet on the runway! Slow down or go around',hot=0;
 else if(F.airv<-4)tip='Sinking air. Turn away from the ridge';
 else if(F.phase==='roll'&&!F.air)tip=F.V>p.vs*(qk?1.02:1.12)?'Drag up to lift off':'Picking up speed. Lift off at '+Math.round(p.vs*1.12*1.944)+' kt';
 else if(F.stall)tip='STALL! Nose down, full power';
 else if(F.ice>.35)tip='Ice! Climb or drop out of the cloud';
 else if(F.turb>.25)tip='Rough air. Turn out of the dark cloud';
 else if(F.phase==='cruise'){if(F.flap&&agl>40&&!qk)tip='Flaps up',hot=1;else if(dT>0&&F.y>300&&F.y>dT*.30)tip='Start down. Power off and dive';else if(T0)tip=taskTip(T0);else if(!qk&&F.ft<30&&F.y<400)tip='Climb. Colder air keeps the fish fresh'}
 else if(F.phase==='approach'&&F.air){const d=dT,hi=F.y-glide(F.z);tip=F.y<RW.y+12&&d<160?'Power off. Gently pull up':d<-RW.len?'Missed it. Climb and come back around':F.V>p.vs*(d<(qk?750:1200)?1.65:3)?'Too fast. Power back':F.flap<2&&d<(qk?800:1500)?(hot=1,F.flap?'Flaps to FULL':'Flaps to HALF'):qk&&d>650?'Ease the power back':hi>32?'Too high':hi<(qk?-30:-20)?'Too low, add power':Math.abs(F.x)>30&&d<1400?(F.x>0?'Come left':'Come right'):'On the glide path. Nice'}
 else if(F.phase==='approach')tip=F.V>2?'Hold BRAKE':'';
 put_('#tip',tip);$('#tip').style.display=tip?'':'none';
 put_('#flap b',FL[In.flap]);$('#flap').classList.toggle('hot',!!hot);$('#flap').dataset.f=In.flap;$('#knob').style.bottom=(In.thr*100)+'%';put_('#thrv',Math.round(In.thr*100)+'%');$('#brake').style.display=!F.air||(F.phase==='approach'&&agl<14)?'':'none';
 $('#vig').style.opacity=cl(F.grey*1.05,0,1);{const b=$('#drop'),on=F.eng==='ice'||(F.task&&(F.task.k==='drop'||F.task.k==='qdrop')&&!F.task.p&&F.air&&F.z-F.task.z<1300);b.style.display=on?'':'none';if(on)put_('#drop',F.eng==='ice'?'CARB HEAT':'DROP')}$('#bz').style.display=F.busy&&F.phase==='approach'?'':'none';
 const X_=F.task&&!F.task.p?[{...taskLab(F.task),go:1}]:[];{const c=$('#cue'),on=F.task&&!ASK;c.style.display=on?'':'none';if(on){const h=cueFor(F.task);if(c._h!==h){c._h=h;c.innerHTML=h}}const k=$('#cool'),t=1+(F.won?1:0)+(F.grade==='BUTTER'?1:0);k.style.display=F.free?'none':'';k.className=k.className.replace(/\bt\d\b|\bw\b|\bbt\b|\btg\b/g,'').trim()+` t${t}${F.won?' w':''}${F.grade==='BUTTER'?' bt':''}${F.tag?' tg':''}`;document.body.classList.toggle('quiet',!!qk&&F.phase==='approach')}
placeLabels(v,X_.concat(F.job.quick&&F.task?[]:F.phase==='approach'&&F.job.quick?labels.filter(l=>l.ap):labels));if(frameN%5===0)radar()}
function radar(){const c=$('#radar'),x=c.getContext('2d'),S=c.width,m=S/2,rg=[2600,3800,5200,7000][upg('radar')],k=m/rg;x.clearRect(0,0,S,S);x.save();x.beginPath();x.arc(m,m,m-2,0,7);x.clip();x.fillStyle='#03202ed9';x.fillRect(0,0,S,S);x.strokeStyle='#5fe0d640';x.lineWidth=1.5;for(const r of[.5,.95]){x.beginPath();x.arc(m,m,m*r,0,7);x.stroke()}
 x.translate(m,m*1.25);x.rotate(-F.ps);x.scale(k,k);x.translate(-F.x,-F.z);
 for(const s of F.storms){for(const[r,c_]of[[1.3,'#46e0a870'],[.95,'#ffc845b0'],[.55,'#ff5a48']]){x.fillStyle=c_;x.beginPath();x.arc(s.x,s.z,s.r*r,0,7);x.fill()}}if(F.tw){x.strokeStyle='#ff4df0';x.lineWidth=50;x.beginPath();x.arc(F.tw.x,F.tw.z,170,0,7);x.stroke()}
 if(F.hu){x.strokeStyle='#ff5a48b0';x.lineWidth=900;x.beginPath();x.arc(F.hu.x,F.hu.z,1500,0,7);x.stroke()}if(F.task&&F.task.k!=='spot'){x.fillStyle='#ff7a59';x.beginPath();x.arc(F.task.x,F.task.z,130,0,7);x.fill()}for(const q of F.tr)if(q.on){x.fillStyle='#fff';x.fillRect(q.x-60,q.z-60,120,120)}x.fillStyle='#ffe9c2';for(const a of W.ap)x.fillRect(-60,a.z-RW.len,120,RW.len);x.strokeStyle='#ffe9c260';x.lineWidth=24;x.setLineDash([120,120]);x.beginPath();x.moveTo(0,0);x.lineTo(0,-W.L);x.stroke();x.setLineDash([]);
 for(const l of lmMesh){x.fillStyle=SAVE.stamps[l.l.id]?'#5fe0d6':'#ffc845';x.beginPath();x.arc(l.x,l.z,95,0,7);x.fill()}
 x.restore();x.fillStyle='#ff7a59';x.beginPath();x.moveTo(m,m*1.25-10);x.lineTo(m+7,m*1.25+8);x.lineTo(m-7,m*1.25+8);x.fill()}

/* ===== the walk: bar to airplane ===== */
function startWalk(){const[bx,bz]=barZ();mode='walk';B={x:bx-7,z:bz-21,y:RW.y,yaw:2.9,cam:2.9,ph:0,v:0,stage:0,bob:bobAt(),bobYaw:0,haggled:0};cam=null;document.body.className='walking';$('#ui').hidden=false;$('#panel').hidden=true;put_('#barname',atHome()?'The Shrimp Shack, Islamorada':'Shrimp Shack On Wheels, '+PL[W.from].n);hint('Find Barnacle Bob')}
const hint=t=>put_('#goal',t);
const gY=(x,z)=>{const[bx,bz]=barZ();if(x<-91&&x>-120&&Math.abs(z+30)<3)return 1.1;return height(x,z)};
function walkStep(dt){const ix=In.x,iy=In.y*(inv?-1:1),v=Math.min(1,Math.hypot(ix,iy));B.v+=((v>.12?v:0)-B.v)*Math.min(1,dt*10);
 if(v>.12){const want=B.cam+Math.atan2(ix,iy),d=Math.atan2(Math.sin(want-B.yaw),Math.cos(want-B.yaw));B.yaw+=d*Math.min(1,dt*9);if(iy>-.5)B.cam+=ix*dt*1.5;const sp=7.6*v*dt,nx=B.x+Math.sin(B.yaw)*sp,nz=B.z-Math.cos(B.yaw)*sp,[bx,bz]=barZ(),ok=(x,z)=>gY(x,z)>.6&&!(atHome()?(Math.abs(x-bx)<17.6&&z>bz+1.6&&z<bz+15)||(Math.abs(x-bx+.4)<1.9&&Math.abs(z-bz-.4)<1.3):Math.abs(x-bx-3)<8&&z>bz+1.4&&z<bz+6.6)&&Math.hypot(x-B.bob[0],z-B.bob[1])>.75&&!(B.stage<2&&Math.hypot(x-F.x,z-F.z)<4);if(ok(nx,B.z))B.x=nx;if(ok(B.x,nz))B.z=nz;B.ph+=dt*11*v}
 B.y+=(gY(B.x,B.z)-B.y)*Math.min(1,dt*14);const db=Math.hypot(B.x-B.bob[0],B.z-B.bob[1]);if(db<9)B.bobYaw=Math.atan2(B.x-B.bob[0],-(B.z-B.bob[1]));
 if(B.stage===0&&db<2.5)talk();if(B.stage===2&&Math.hypot(B.x-F.x,B.z-F.z)<(W.float?8.5:6.2))board()}
function talk(){B.stage=1;hint('');for(const e of $('#labels').children)e.style.display='none';mode='talk';stick=null;In.x=In.y=0;$('#stick').style.display='none';B.yaw=Math.atan2(B.bob[0]-B.x,-(B.bob[1]-B.z));const L=(BOB[W.from]||[]).concat(atHome()?[]:BOB.any),l=draw1('bob'+W.from,L);blip(l);order(l)}
function order(l){const j=F.job,f=fishBy(j.fish);sheetTalk(`<div class="who">Barnacle Bob <small>Owner, Shrimp Shack</small></div><p class="say">${l}</p>${ticket(j)}<button class="go" data-take="1">Take it</button>${B.haggled?'':'<button data-haggle="1">Ask for more money</button>'}`)}
function sheetTalk(h){const e=$('#talk');e.innerHTML=h;e.hidden=false}
function takeOrder(){$('#talk').hidden=true;B.stage=2;mode='walk';B.cam=Math.atan2(F.x-B.x,-(F.z-B.z));hint('Carry the cooler to your plane');chime()}
function haggle(){B.haggled=1;const y=Math.random()<.55,l=draw1(y?'by':'bn',y?BOB.yes:BOB.no);F.job.pay=Math.round(F.job.pay*(y?1.15:.93)/10)*10;blip(l);y?chime():beep(220,.3,.08,'sawtooth',0,150);order(l)}
function board(){F.tr=[];oddRoll();mode='fly';document.body.className='';$('#talk').hidden=true;cam=null;stick=null;$('#stick').style.display='none';In.x=In.y=0;F.t=0;burstN(.5,.2,300);radio(W.from==='isl'?draw1('st',ATC.start.isl):draw1('sa',ATC.start.any));msg(PL[W.to].n,F.free?'Free flight':W.X.n+' ahead')}

/* ===== loop ===== */
function frame(t){requestAnimationFrame(frame);if(!F||mode==='pause'){last=0;sndTick();return}let dt=last?Math.min(.08,(t-last)/1000):.016;last=t;
 In.x=K.arrowleft||K.a?-1:K.arrowright||K.d?1:stick?stick.ix:0;In.y=(K.arrowup?1:K.arrowdown?-1:stick?stick.iy:0)*(inv?-1:1);
 if(mode==='walk')walkStep(dt);if(mode==='menu')rideTick(dt);
 if(mode==='fly'){if(K.w)In.thr=Math.min(1,In.thr+dt*.6);if(K.s)In.thr=Math.max(0,In.thr-dt*.6);In.brake=K.brake||K.b?1:0;
  acc+=dt;while(acc>=1/60){step(1/60,In);acc-=1/60}
  evTick(dt);rideTick(dt);{const dT=F.z-(W.ap[1].z-90);if(F.busy&&F.phase==='approach'&&F.air&&dT<1500&&dT>0){F.gaF=F.gaF||(dT<900);once('busy',()=>radio(line('busy')),24)}if(F.gaF===true&&F.air&&(dT<-700||(F.vsi>4&&F.y>150&&dT<900))){F.gaF=2;cash(150,'Safe go-around');radio(line('patient'))}}
  if(F.phase==='cruise'&&!F.job.quick&&!F.task&&F.t-F.said.chat>48&&radioT<=0&&!ASK){F.said.chat=F.t;radio(W.snow&&-F.z>W.L*.5?line('cold'):line('cruise'))}
  if(F.maxAlt*3.281>12000)trophy('high');if(F.done&&F.endT>(F.done===2?1.8:F.job.quick?1.1:2.2))finish()}
 tick(dt);tuneQ(dt)}
/* only drop sharpness if the phone is really struggling, and undo it if dropping did not help */
function tuneQ(dt){ft+=(dt*1000-ft)*.03;if(qTry){if(--qTry.n<=0){if(ft>qTry.ft*.88){Q=qTry.q;slow=-1e9}qTry=null}return}if(ft>25&&Q>.62&&++slow>120){qTry={q:Q,ft,n:120};Q-=.14;slow=0}}
function tick(dt){frameN++;flash=Math.max(0,flash-dt*2.4);stream(F.x,F.z,1);updateFish(dt);const v=draw(dt);if(mode==='fly')hud(v);else if(mode==='walk')placeLabels(v,[B.stage<2?{x:B.bob[0],y:RW.y+3,z:B.bob[1],t:'Barnacle Bob',go:1}:{x:F.x,y:F.y+4.6,z:F.z,t:'Your plane',go:1}]);sndTick();if(radioT>0&&(radioT-=dt)<=0)$('#radio').classList.remove('on')}
const LOOK={me:{shirt:[.50,.84,.86],pants:[.80,.72,.56],cap:[.97,.96,.93],shades:1,skin:[.84,.60,.44],hair:[.42,.28,.16],shoe:[.35,.25,.18],watch:1},
 bob:{shirt:[.10,.60,.64],print:[1,.55,.42],open:[.90,.60,.48],pants:[.76,.68,.52],capt:1,beard:[.94,.94,.92],skin:[.90,.58,.46],belly:.15,wide:1.16,tat:1,apron:[.86,.12,.13],shoe:[.35,.25,.18],eye:[.16,.42,.62]},
 reg1:{shirt:[1,.84,.44],print:[.1,.5,.6],pants:[.24,.36,.48],hair:[.80,.64,.38],belly:.05},reg2:{shirt:[.14,.38,.54],pants:[.62,.56,.45],cap:[1,.45,.3],skin:[.55,.37,.26],belly:.08},keep:{shirt:[.96,.95,.92],pants:[.15,.17,.2],hair:[.17,.11,.08],skin:[.74,.52,.38],slacks:1,apron:[.86,.12,.13]}};
function bake(b){const o=[...b.body],mv=(a,y,z)=>{for(let i=0;i<a.length;i+=10)o.push(a[i],a[i+1]+y,a[i+2]+z,a[i+3],a[i+4],a[i+5],a[i+6],a[i+7],a[i+8],a[i+9])};mv(b.flap,...b.hinge);b.ail.forEach(a=>mv(a,...b.hinge));mv(b.elev,...b.eh);mv(b.rud,...b.rh);for(const p of b.props)mv(b.prop,p[1],p[2]);return o}
function loadWorld(job){setWorld(job);loadRide();W.float=seaplane();clearWorld();const p=PLANES[SAVE.sel],b=buildPlane(p,PAINT.find(q=>q.id===(SAVE.paint[p.id]||'conch')));
 for(const k of['body','flap','elev','rud','prop'])free(meshes[k]);if(meshes.ail)meshes.ail.forEach(free);for(const k of['body','flap','elev','rud','prop'])meshes[k]=mesh(b[k]);meshes.ail=b.ail.map(mesh);Object.assign(meshes,{props:b.props,gear:b.gear,hinge:b.hinge,eh:b.eh,rh:b.rh,R:b.R});
 F=newFlight(job,SAVE.sel);F.y=surface(F.x,F.z).y+gearH();loadFixed();cam=null;flash=0;radioT=0;parts=[];fish=[];birds=[];closeAsk();Object.assign(In,{x:0,y:0,thr:0,flap:0,brake:0});stream(F.x,F.z,999)}
