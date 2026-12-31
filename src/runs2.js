/* ===== three more reasons Thomas has to get the boat out: a sandbar, a volcano and some friendly pirates ===== */
LOOK.pete={shirt:[.78,.12,.10],pants:[.12,.12,.15],skin:[.80,.58,.42],hair:[.12,.09,.07],cap:[.07,.07,.08],wide:1.18,tall:1.06,grin:1,shoe:[.2,.12,.08]};
const RUNX=['sand','volc','pirate'];
const runDone=k=>!!(SAVE.run&&SAVE.run[k]);
const runOpen=k=>{const i=RUNX.indexOf(k);return chapOpen('bm')&&(i?runDone(RUNX[i-1]):!!SAVE.best[38])};
const WZ=()=>BT.z0-BT.D;
const stand=(P,k,x,y,z,ps,o)=>person(P,hostMesh(k==='kyle'?KY_():k),x,y,z,ps,o);
const toward=(b,x,z)=>Math.atan2(b.x-x,-(b.z-z));
const hail2=(P,b,t,y,z,dx)=>{for(const[k,x,q]of[['me',dx-1.4,0],['kyle',dx+1.4,1.7]])stand(P,k,x,y,z,toward(b,x,z),{arm:2.5+Math.sin(t*6+q)*.5,el:.3,arm2:q?2.4+Math.sin(t*5)*.4:.6})};

/* a puddle jumper with floats, parked where it should not be, and later on the end of a rope */
function towMesh(){if(!meshes.tbtow)meshes.tbtow=mesh(bake(buildPlane(PLANES[2],PAINT[1])))}
function rope(P,a,c,w){if(!meshes.tbrope){const M=MB();M.box(0,-.5,0,1,1,1,[.96,.93,.82]);meshes.tbrope=mesh(M.o)}const v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],L=Math.hypot(...v)||1,d=v.map(q=>q/L),r=nrm(crs(d,[0,1,0])),u=crs(r,d);put(P,meshes.tbrope,basis([r[0]*w,r[1]*w,r[2]*w],[u[0]*w,u[1]*w,u[2]*w],[d[0]*L,d[1]*L,d[2]*L],[(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2],1))}
function volcMesh(){if(meshes.tbvolc)return;const M=MB(),r=[.20,.16,.15],r2=[.28,.22,.18],lava=[1,.42,.05],g=[.17,.40,.15];
 M.cone(0,-4,0,95,46,48,22,g);M.cone(0,44,0,46,17,46,22,r);M.cone(0,90,0,17,13,3,22,r2);M.cone(0,92.6,0,12,12,.6,18,lava);
 for(let k=0;k<7;k++){const a=k*.9+.4,p=(R,y)=>[Math.sin(a)*R,y,Math.cos(a)*R];M.bar(p(16,91),p(33,66),1.5,lava);M.bar(p(33,66),p(47+hs(k,3)*8,44-hs(k,5)*8),1,[1,.62,.08])}meshes.tbvolc=mesh(M.o);
 const B=MB();B.blob(0,0,-5,13,1.4,8,[.16,.13,.12],14,6);B.blob(7,.2,-2,3,2.2,3,r2,9,6);B.blob(-8,.2,-6,4,3,3,r,9,6);meshes.tbledge=mesh(B.o);
 const K_=MB();K_.blob(0,0,0,1.7,1.5,1.6,[.22,.12,.09],8,6);K_.blob(.5,.5,.3,.9,.8,.9,lava,7,5);meshes.tbrock=mesh(K_.o)}
function pirMesh(){if(meshes.tbpir)return;const M=MB(),wd=[.36,.21,.10],dk=[.22,.13,.07],sail=[.08,.08,.09],red=[.82,.10,.08],w=[.96,.95,.9];
 M.loft([[-15,.1,1.5,3.6],[-10,3.2,2,2.4],[0,4.6,2.2,2.2],[9,4.2,2.1,2.8],[13,3.2,1.8,3.6]],16,(i,q)=>[q>.6?wd:q>.2?red:dk,0]);M.box(0,2.6,0,7.6,.25,20,wd);M.box(0,2.8,9.5,6.6,2.2,5,dk);for(const x of[-2,0,2])M.box(x,3.6,12.05,1.1,.9,.08,[1,.82,.35]);
 for(const[z,h]of[[-6,19],[4,23]]){M.cone(0,2.6,z,.32,.2,h,8,wd);for(const[y,wi,ht]of[[7,11,6],[14.5,8,4.5]]){M.box(0,y,z-.3,wi,ht,.14,sail);M.bar([-wi/2-.6,y+ht,z],[wi/2+.6,y+ht,z],.16,wd);M.blob(0,y+ht*.55,z-.45,.9,.9,.1,w,10,6);for(const s of[-1,1])M.bar([s*1.3,y+ht*.15,z-.45],[-s*1.3,y+ht*.45,z-.45],.14,w)}M.box(1.3,2.6+h-1.4,z,2.4,1.3,.08,red)}
 M.bar([0,3.4,-13],[0,6,-20],.18,wd);meshes.tbpir=mesh(M.o);
 const R=MB();R.loft([[-6,.05,.3,1.4],[-3,1.3,.8,.8],[2,1.6,.85,.6],[5,1.4,.7,.7]],14,(i,q)=>[q>.5?red:sail,0]);R.box(0,1.3,.6,2.4,.15,7,wd);R.box(0,1.4,1.4,1.6,1,1.2,dk);for(const x of[-.55,.55])R.box(x,.6,5.6,.7,1.6,.9,[.14,.14,.16]);R.cone(0,1.4,3.6,.07,.05,3.6,6,wd);R.box(.8,4.3,3.6,1.5,.9,.06,sail);R.blob(.8,4.75,3.6,.22,.22,.1,w,8,5);meshes.tbriv=mesh(R.o)}

/* the race: first one to the dock. lose it and it is best two out of three, and he slows down every time */
function raceSet(b){const c=Math.cos(b.barPs),s=Math.sin(b.barPs),r=b.race;b.x=r.x0;b.z=r.z0;b.v=0;b.ps=b.cam=b.barPs;b.tr=[];r.x=r.x0+c*9-Math.sin(b.barPs)*-7;r.z=r.z0+s*9-Math.cos(b.barPs)*7;r.v=0;r.wait=4;r.t=0;r.lost=0}
function raceTick(b,dt){const r=b.race;if(!r)return;r.t+=dt;
 if(r.wait>0){r.wait-=dt;b.v=0;b.x=r.x0;b.z=r.z0;b.ps=b.barPs;if(r.wait<=0){chapSay('GO!','Pirate Pete',1.5);beep(520,.5,.2,'square',0,520)}return}
 const dr=Math.hypot(BAR.x-r.x,BAR.z-r.z),dm=Math.hypot(BAR.x-b.x,BAR.z-b.z),lead=dm-dr;b.hud=Math.abs(lead)<6?'Neck and neck':lead>0?`Pete leads ${Math.round(lead*3.28)} ft`:`You lead ${Math.round(-lead*3.28)} ft`;
 let want=38-r.n*3+(lead>70?-5:lead<-70?5:0);if(dr<34)want=0;r.v+=(want-r.v)*Math.min(1,dt*(dr<34?3:.8));
 if(dr>8){const tx=BAR.x+Math.cos(b.barPs)*11,tz=BAR.z+Math.sin(b.barPs)*11,a=Math.atan2(tx-r.x,-(tz-r.z));r.ps=a;r.x+=Math.sin(a)*r.v*dt;r.z-=Math.cos(a)*r.v*dt}
 if(!r.won&&!r.lost&&dm<60){r.won=1;chapSay("WE GOT HIM! Pay up, Pete!",'Thomas',3);chime()}
 if(!r.won&&!r.lost&&dr<34){r.lost=.001;chapSay(r.n?"Ha! Best... four out of seven?":"Ha! Too slow! I'm a generous man. Best two out of three.",'Pirate Pete',3.5)}
 if(r.lost){r.lost+=dt;if(r.lost>3.6){r.n++;raceSet(b)}}}

Object.assign(RUNS,{
 sand:{who:['me','kyle'],dest:'dock',pay:15000,name:'The sandbar',title:'Sandbar Sunday',pickD:48,
  open:()=>"Sandbar Sunday, mon. Except they brought the airplane.",
  chat:[[10,'Donny',"I got the tide chart. Says here... 'Tuesday.'"],[34,'Donny',"Depth is about one Kyle. Maybe a Kyle and a half."],[60,'Matt',"The tide is coming IN. Kyle is sitting on the cooler."],[88,'Donny',"If you can see the bottom, the bottom can see you."]],
  hail:['Kyle',"THOMAS! We parked! On purpose! Sort of!"],got:"Tie the plane on. And do not touch nothing.",
  home:"Towing an airplane. Easy on the throttle or that line is going to snap.",to:'The dock',
  lines:[[0,'Matt',"It was a perfect landing."],[2.4,'Kyle',"On a sandbar."],[4.6,'Matt',"A PERFECT sandbar landing."]],
  cap:'Sandbar Sunday. Nobody mention the tide.',bye:'Next time, park it in water or on land. Pick one.',
  draw(P,b,at,sea){const z=WZ(),t=F.t;sandMesh();towMesh();put(P,meshes.tbsand,at(0,z,.05,0,0,0,2));if(!b.home){put(P,meshes.tbtow,at(-6,z-2,2.1,.9,.04,.1));if(b.done<=.6)hail2(P,b,t,.45,z+9,8)}},
  always(P,b,at){const w=b.tow;if(!w)return;towMesh();put(P,meshes.tbtow,at(w.x,w.z,1.55+Math.sin(F.t*2)*.08,w.ps,0,Math.sin(F.t*1.6)*.05));if(w.on&&b.scene==null){const f=[Math.sin(b.ps),-Math.cos(b.ps)];rope(P,[b.x-f[0]*6.5,1.6,b.z-f[1]*6.5],[w.x+Math.sin(w.ps)*4,1.8,w.z-Math.cos(w.ps)*4],.07)}},
  tick(b,dt){const z=WZ(),d=Math.hypot(b.x,b.z-z);if(!b.home&&d<31){const k=31/(d||1);b.x*=k;b.z=z+(b.z-z)*k;b.v*=.6;boatOnce('bar'+(b.t/6|0),"Not ON the sand! One stuck vehicle is plenty.")}
   if(b.home&&!b.tow)b.tow={x:-6,z:z-2,ps:.9,on:1,s:0};const w=b.tow;if(!w||b.scene!=null)return;const dx=b.x-w.x,dz=b.z-w.z,L=Math.hypot(dx,dz);
   if(w.on){w.s=Math.max(0,w.s+(b.v>25?dt:-dt*2));if(L>18){const k=(L-18)/L;w.x+=dx*k;w.z+=dz*k}w.ps=Math.atan2(dx,-dz);
    if(w.s>.7&&!w.warn){w.warn=1;chapSay("That line is singing, mon. Ease off!",'Thomas',2.5)}if(w.s<=0)w.warn=0;
    if(w.s>2.4){w.on=0;w.s=0;burstN(.1,.4,1800,'highpass');chapSay("SNAP. There goes the airplane. Go back and get close to it, slow.",'Thomas',4.5)}}
   else if(L<19&&b.v<15){w.on=1;w.warn=0;chapSay("Got her again. GENTLE this time.",'Thomas',2.5);chime()}}},
 volc:{who:['me','kyle'],dest:'dock',pay:19000,name:'The volcano',title:'Volcano Vacation',pickD:28,
  open:()=>"They picnicking on a volcano, mon. A volcano.",
  chat:[[12,'Matt',"The sand is warm. Kyle says that's nice. It is not nice."],[44,'Kyle',"Is it supposed to smoke that much?"],[76,'Matt',"Thomas. It just burped."]],
  hail:['Matt',"THOMAS! The mountain is angry!"],got:"IN! IN THE BOAT! NOW!",
  home:"Hold on to something. Watch the sky and drive, mon, DRIVE.",to:'The dock',
  lines:[[0,'Kyle',"I got a great shot of the lava."],[2.4,'Matt',"You stood IN it."],[4.6,'Kyle',"Near it."]],
  cap:'Volcano Vacation. Eyebrows: mostly fine.',bye:'No more islands that smoke. That is a rule now.',
  init(b){b.rocks=[];b.rk=2},
  draw(P,b,at){volcMesh();const z=WZ();if(!b.home&&b.done<=.6)hail2(P,b,F.t,1.25,z-3,0)},
  always(P,b,at){volcMesh();const z=WZ();if(Math.hypot(b.x,b.z-z+170)<2200){put(P,meshes.tbvolc,at(0,z-170,0,0));put(P,meshes.tbledge,at(0,z,0,0))}for(const k of b.rocks)if(k.t<2)put(P,meshes.tbrock,at(k.x,k.z,85*(1-k.t*k.t/4),k.t*3,k.t*4,k.t*2,1.2))},
  tick(b,dt){const z=WZ(),vz=z-170,d=Math.hypot(b.x,b.z-vz);if(d<100){const k=100/(d||1);b.x*=k;b.z=vz+(b.z-vz)*k;b.v*=.6}
   const hot=b.home?d<800:(BT.z0-b.z)/BT.D>.78;if(hot&&b.scene==null){boatOnce('awake',"SHE'S AWAKE! Rocks coming down. Watch for the orange rings!");b.rk-=dt;if(b.rk<=0){b.rk=1.15+Math.random()*.7;const f=[Math.sin(b.ps),-Math.cos(b.ps)],s=(Math.random()-.5)*46,a=Math.max(18,b.v*2);b.rocks.push({x:b.x+f[0]*a-f[1]*s,z:b.z+f[1]*a+f[0]*s,t:0})}}
   for(const k of b.rocks){k.t+=dt;if(k.t>=2&&!k.sp){k.sp=1;burstN(.35,.25,380,'lowpass');if(Math.hypot(k.x-b.x,k.z-b.z)<9){b.v*=.45;flash=.4;chapSay(pick(["MY HARDTOP!","That one had my name on it!","Who is throwing these?!"]),'Thomas',2.2)}}}b.rocks=b.rocks.filter(k=>k.t<3.2)},
  spr(spr,b){const z=WZ(),t=F.t;for(let i=0;i<22;i++){const q=(t*.07+i/22)%1;spr(Math.sin(i*2.4)*q*30+q*q*70,94+q*110,z-170+Math.cos(i*3.1)*q*24,6+q*24,[.20,.17,.17,.8*(1-q)])}for(let i=0;i<10;i++){const q=(t*.8+i/10)%1;spr(Math.sin(i*5)*8*q,93+q*16,z-170+Math.cos(i*7)*8*q,1.4*(1-q)+.4,[1,.5,.05,1-q])}
   for(const k of b.rocks){if(k.t<2)for(let i=0;i<14;i++){const a=i*.449;spr(k.x+Math.cos(a)*6,.5,k.z+Math.sin(a)*6,.55+k.t*.2,[1,.45,.05,.9])}else for(let i=0;i<14;i++){const a=i*2.4,q=(k.t-2)/1.2,d=(1+q*8)*(.4+hs(i,3));spr(k.x+Math.cos(a)*d,.5+q*(8+hs(i,5)*8)-q*q*9,k.z+Math.sin(a)*d,1+hs(i,1),[.95,.98,1,.8*(1-q)])}}}},
 pirate:{who:['me','kyle'],dest:'dock',homeWho:'Pirate Pete',pay:22000,name:'The pirates',title:'Pirate Happy Hour',pickD:44,
  open:()=>"Matt and Kyle at a pirate party, mon. They say they can't leave.",
  chat:[[10,'Matt',"Very friendly pirates. They will not let us go home."],[40,'Kyle',"I've been made first mate. There's paperwork."],[72,'Donny',"Ask them pirates if they deer hunt."]],
  hail:['Pirate Pete',"AHOY! Your friends lost at dominoes! They're MINE now!"],got:"Pete. Race me for them.",
  home:"You want 'em? Beat me to the dock! Ready your engines!",to:'The dock',
  lines:[[0,'Pirate Pete',"A fair race. Drinks are on me."],[2.6,'Kyle',"Can I keep the hat?"],[4.8,'Matt',"You cannot keep the hat."]],
  cap:'Pirate Happy Hour. Everybody made it, including Pete.',bye:'Never play dominoes with a man who has a parrot budget.',
  draw(P,b,at){pirMesh();const z=WZ(),t=F.t;put(P,meshes.tbpir,at(0,z-6,Math.sin(t*.9)*.15,1.5708,0,Math.sin(t*.7)*.03));if(!b.home){hail2(P,b,t,2.75,z-6+2.2,-2);stand(P,'pete',5,2.75,z-3.6,toward(b,5,z-3.6),{arm:2.2+Math.sin(t*4)*.3,el:.6})}},
  always(P,b,at){const r=b.race;if(!r)return;pirMesh();const z=WZ();if(Math.hypot(b.x,b.z-z)<700)put(P,meshes.tbpir,at(0,z-6,0,1.5708));if(b.scene!=null)return;put(P,meshes.tbriv,at(r.x,r.z,Math.sin(F.t*2.3)*.08,r.ps||b.barPs,-Math.min(.1,r.v*.003)));const f=[Math.sin(r.ps||b.barPs),-Math.cos(r.ps||b.barPs)];for(const[k,a,s,y,o]of[['pete',-1.6,0,1.45,{arm:1.1,arm2:1.1,el:.5,el2:.5}],['me',.6,-.7,1.45,{arm:2.6,el:.3}],['kyle',.6,.7,1.45,{arm2:2.6,el2:.3}]])stand(P,k,r.x+f[0]*a-f[1]*s,y,r.z+f[1]*a+f[0]*s,r.ps||b.barPs,o)},
  tick(b,dt){const z=WZ();if(!b.home){if(Math.abs(b.x)<22&&Math.abs(b.z-z+6)<13){b.z=z+7;b.v*=.4}return}if(!b.race){b.race={x0:b.x,z0:b.z,n:0};b.evHome=0;raceSet(b)}raceTick(b,dt)},
  spr(spr,b){const r=b.race;if(!r||r.v<6||b.scene!=null)return;const f=[Math.sin(r.ps),-Math.cos(r.ps)];for(let i=1;i<14;i++)spr(r.x-f[0]*(6+i*3),.4,r.z-f[1]*(6+i*3),.8+i*.25,[.95,.98,1,.55*(1-i/14)])}}});
Object.assign(DOCKCAST,{sand:[['me',-1.3,4.4,{arm:.5,el:1.5,arm2:.5,el2:1.5}],['kyle',.6,4.6,{arm:.3,arm2:.3}],['thomas',2.1,3.6,{arm:.2,arm2:.2}]],
 volc:[['me',-1.3,4.4,{arm:1.2,el:1}],['kyle',.6,4.6,{arm:2.4,el:.8,arm2:.3}],['thomas',2.1,3.6,{arm:2.7,el:.3,arm2:2.7,el2:.3}]],
 pirate:[['me',-1.5,4.5,{arm:.9,el:1.25}],['kyle',0,4.7,{arm:2.8,el:.2,arm2:2.8,el2:.2}],['pete',1.6,4.2,{arm:.9,el:1.25}],['thomas',-.7,3,{arm:2.6,el:.3}]]});
