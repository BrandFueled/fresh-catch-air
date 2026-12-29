/* ===== drops on the way: fly to a spot, let one go, carry on. the arrow points at the next one ===== */
const STOP={
 elk:{n:'Hay for the elk',go:'Elk',it:'hay',yes:'Dinner is served'},
 bison:{n:'Hay for the bison',go:'Bison',it:'hay',yes:'They did not say thank you. They are bison'},
 cow:{n:'Hay for the cattle',go:'Cattle',it:'hay',yes:'The rancher owes you a steak'},
 camp:{n:'Supplies for hunting camp',go:'Hunting camp',it:'crate',yes:'The buddies found the jerky first'},
 fcamp:{n:'Supplies for fish camp',go:'Fish camp',it:'crate',yes:'Somebody already ate the good snacks'},
 boat:{n:'Ice for a charter boat',go:'Charter boat',it:'crate',wet:1,yes:'Back to fishing'},
 bar:{n:'Lunch for the sandbar',go:'Sandbar',it:'crate',wet:1,yes:'The whole sandbar is cheering'}};
const stopsOn=g=>g.wx==='marine'||g.wx==='hurr'?0:2;
function placeStops(){W.stops=F.stops=[];F.dropN=0;if(F.job.quick||W.job.free||W.wxk==='marine'||W.wxk==='hurr')return;
 const sd=W.i*31+(F.job.seed||0)%50,fs=W.st?(W.dir>0?W.st:W.st.map(f=>f==='pad'?f:Array.isArray(f)?[1-f[0],f[1]]:1-f).reverse()):W.X.twister?[.24,.42]:[.31,.57];
 fs.forEach((f0,n)=>{let kd='';if(Array.isArray(f0)){kd=f0[1];f0=f0[0]}if(f0==='pad'){const q=W.passes.find(q=>q[3]),x=ax(q[2]),z=az(ridgeZ(q[2],q[0]));if(z-W.ap[1].z>F.apD+260)W.stops.push({k:'stop',st:STOP.camp,id:'camp',x,z,y:height(x,z),left:2,items:[],ok:0});return}
  const flip=hs(sd,n+3)<.5?1:-1;let best=null,bs=1e9;
  for(let i=0;i<90;i++){const f=f0+(hs(i,n+sd)-.5)*(W.st?.03:.09),z=-W.L*f,x=(i%5===4?-1:1)*flip*(n?-1:1)*(130+hs(sd+i,n)*330);if(z-W.ap[1].z<F.apD+260)continue;
   if(padAt(x,z,90))continue;const h=height(x,z),lk=lakeAt(x,z,2.4),b=biomeHere(x,z);let k,s;
   if(!lk&&h<seaAt(x,z)-.5&&b!=='glades'){let ok=1;for(const[a,c]of[[30,0],[-30,0],[0,30],[0,-30]])if(height(x+a,z+c)>-.4)ok=0;if(!ok)continue;k=b==='keys'||b==='city'?(n%2?'bar':'boat'):n%2?'boat':'bar';s=hs(i,9)*.1}
   else{if(lk||h<seaAt(x,z)+1.2||b==='city'||b==='keys'||W.riv&&Math.abs(ax(x)-rvx(az(z)))<75||W.tel&&h<-100&&Math.abs(x-tvx(az(z)))<75||W.river&&Math.abs(az(z)-riverZ(ax(x)))<290)continue;s=steep(x,z)+steep(x+24,z)*.6+steep(x,z+24)*.6+steep(x-24,z-24)*.6;if(s>.75)continue;s+=h>190?.5:0;k=n%2&&!(W.st&&ALP[b])?'camp':ALP[b]?(b==='range'?'bison':'elk'):b==='farm'||b==='plains'?'cow':b==='coast'||b==='glades'?'camp':'elk';if(kd)k=kd}
   if(s<bs){bs=s;best={k:'stop',st:k==='camp'&&(b==='coast'||b==='glades')?STOP.fcamp:STOP[k],id:k,x,z,y:STOP[k].wet?0:h,left:2,items:[],ok:0}}}
  if(best)W.stops.push(best)});
 F.stops=W.stops;F.dropN=0;
 for(const T of W.stops){if(['elk','bison','cow'].includes(T.id)){if(!WL)WL={G:[],BF:[],see:{},wreck:null,mist:[]};WL.G=WL.G.filter(g=>Math.hypot(g.x-T.x,g.z-T.z)>130);T.g={sp:T.id,x:T.x,z:T.z,n:T.id==='elk'?13:15,s:Math.floor(hs(sd,T.x|0)*999),o:{tame:1,bull:T.id==='elk'},a:null};WL.G.push(T.g)}}
 if(!meshes.hay){let M=MB();M.box(0,0,0,2.3,1.2,1.3,[.86,.70,.30]);for(const q of[-.6,.6])M.box(q,-.02,0,.1,1.25,1.36,[.55,.30,.14]);meshes.hay=mesh(M.o);
  M=MB();M.box(0,0,0,1.7,1.3,1.7,[.93,.95,.93]);M.box(0,.5,0,1.76,.3,1.76,[1,.42,.22]);M.box(0,1.3,0,1.8,.2,1.8,[.10,.50,.58]);meshes.crate=mesh(M.o);
  M=MB();const tent=(x,z,w,l,h,c)=>{const a=[x-w,0,z+l],b=[x+w,0,z+l],t=[x,h,z+l],A=[x-w,0,z-l],B=[x+w,0,z-l],T=[x,h,z-l];M.quad(a,t,T,A,c);M.quad(b,B,T,t,sh(c,.86));M.tri(a,b,t,sh(c,.7));M.tri(B,A,T,sh(c,.7));M.tri([x-w*.3,0,z+l+.05],[x+w*.3,0,z+l+.05],[x,h*.7,z+l+.05],[.12,.10,.08])};
  tent(-9,-3,3.4,4,4.2,[1,.46,.10]);tent(-1,-10,3,3.6,3.8,[.32,.44,.26]);tent(8,-8,3,3.6,3.8,[.86,.76,.54]);
  for(let k=0;k<7;k++){const a=k*.9;M.blob(Math.cos(a)*1.3,.2,Math.sin(a)*1.3,.42,.34,.42,[.42,.41,.42],5,3)}M.cone(0,.1,0,.8,0,2.1,6,[1,.55,.12],2);M.cone(.2,.1,.1,.45,0,2.9,5,[1,.82,.30],2);
  /* the truck, with a cooler in the bed */
  M.box(13,1,4,3.4,1.5,8.4,[.70,.13,.10]);M.box(13,2.5,3,3.1,1.5,3.2,[.10,.15,.20],13);M.box(13,4,3,3.2,.2,3.2,[.70,.13,.10]);M.box(13,2.5,6.3,1.6,1,1.4,[.95,.97,.96]);for(const x of[11.4,14.6])for(const z of[1.2,6.8])M.blob(x,.9,z,.45,.9,.9,[.08,.08,.09],8,5);
  /* meat pole, because it is that kind of camp */
  M.bar([-15,0,5],[-15,5.4,5],.2,[.42,.30,.20]);M.bar([-15,0,12],[-15,5.4,12],.2,[.42,.30,.20]);M.bar([-15,5.3,4.4],[-15,5.3,12.6],.17,[.42,.30,.20]);for(let k=0;k<3;k++)M.box(-15,2.6,6.6+k*2,.7,2.5,.9,[.90,.86,.78]);
  for(let k=0;k<4;k++)M.box(-3+k*2,0,3.8+(k%2)*.8,1,.9,1,[.44,.32,.22]);meshes.camp=mesh(M.o)}}
const nextStop=()=>F.phase==='cruise'&&W.stops&&W.stops.find(T=>!T.done)||null;
/* which way is it, and are we over it. works from any direction, so circling back counts */
const stopD=T=>Math.hypot(T.x-F.x,T.z-F.z),stopAhead=T=>((T.x-F.x)*F.f[0]+(T.z-F.z)*F.f[2])>-25;
function stopTick(dt){if(!W.stops)return;for(const T of W.stops)for(const p of T.items)if(!p.dn){p.vy-=9.8*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vx*=1-dt*.12;p.vz*=1-dt*.12;p.r=(p.r||0)+dt*5;const g=Math.max(gnd(p.x,p.z),T.st.wet?0:-1e9);if(p.y<=g+.3){p.y=g;p.dn=1;p.r=0;p.wet=height(p.x,p.z)<seaAt(p.x,p.z);stopLand(T,p)}}
 if(F.done||F.job.quick)return;const T=nextStop();if(!T){if(F.task&&F.task.k==='stop')F.task=null;return}
 if(!F.task&&stopD(T)<2300&&(F.phase==='cruise')){F.task=T;if(!T.said){T.said=1;msg(T.st.n,'Follow the arrow. You have two')}}
 if(F.z<T.z-1150||T.left<=0&&T.items.every(p=>p.dn)&&!T.ok){T.done=1;if(F.task===T)F.task=null}}
function stopLand(T,p){const d=Math.hypot(p.x-T.x,p.z-T.z),ft_=Math.round(d*3.28);splash(p.x,p.y,p.z,!!p.wet);if(T.st.it==='hay')burst(p.x,p.y+1,p.z,26,[.90,.74,.32,.9],9,1.6);burstN(.3,.3,900);
 if(d<75){T.ok=1;T.done=1;F.dropN++;F.task=null;const bull=d<26;cash(bull?300:150,bull?'Bullseye':'Drop made');msg(bull?'BULLSEYE':'Good drop',T.st.yes);cheer();T.cheer=F.t;if(T.g)T.g.o.feed=[p.x,p.z];if(T.g&&T.g.a)T.g.a.forEach(a=>a.t=hs(a.ph*9,2)*2)}
 else if(T.left>0&&!T.ok)msg('Missed by '+ft_+' feet','One left. Circle back for it');else if(!T.ok){T.done=1;F.task=null;msg('Missed by '+ft_+' feet','Keep flying. They will manage')}}
function dropStop(T){if(T.left<=0||T.items.some(p=>!p.dn)||stopD(T)>1300)return;T.left--;T.items.push({x:F.x,y:F.y-1.6,z:F.z,vx:F.d[0]*F.V+(F.drift||0),vy:F.d[1]*F.V,vz:F.d[2]*F.V});tap()}
const stopTip=T=>{const d=stopD(T),a=stopAhead(T);return T.items.some(p=>!p.dn)?'':!a?(d<1200?'Circle back, or keep going':''):d>1500?'':F.y-T.y>300?'Get lower':d>560?'Aim for the ring':dropNow(T)?'DROP NOW!':'Wait for it...'};
function drawStops(P,sd){if(!W.stops||mode==='walk'||mode==='talk')return;const I=(x,y,z,s,r=0)=>basis([Math.cos(r),0,Math.sin(r)],[0,1,0],[Math.sin(r),0,-Math.cos(r)],[x,y,z],s);
 for(const T of W.stops){const d=stopD(T);if(d>(sd?420:3000))continue;const t=F.t*(T.ok?9:2.2),by=.18*Math.sin(F.t*1.4),near=!sd&&d<650;
  const wave=(m,x,y,z,yaw,k)=>person(P,m,T.x+x,T.y+y,T.z+z,yaw,{arm:T.ok?2.8+Math.sin(t+k)*.3:1.3+Math.sin(t+k)*.7,arm2:T.ok?2.8+Math.cos(t+k)*.3:.2});
  if(T.id==='camp'){put(P,meshes.camp,I(T.x,T.y-.1,T.z,1.35));if(near){wave(meshes.hunt,4,0,6,2.8,0);wave(meshes.hunt,-5,0,7,3.3,1);wave(meshes.hunt,8,0,1,2.4,2)}}
  else if(T.st.wet){const B=T.id==='bar'?[[0,0,.6],[17,-9,1.4],[-16,-13,-.4],[-13,14,2.2],[15,15,-1]]:[[0,0,.6]];for(const[x,z,r]of B)put(P,meshes.dboat,I(T.x+x,by,T.z+z,1.25,r));if(near){wave(meshes.reg1,1.4,2.3+by,4,2.8,0);wave(meshes.reg2,-1.6,2.3+by,5,3.2,1)}}
  for(const p of T.items){const A=p.dn?I(p.x,p.y+(p.wet?by:0),p.z,T.st.it==='hay'?1.7:1.9,.6):mul(I(p.x,p.y,p.z,2.3),rotX(p.r,0,0,0));put(P,meshes[T.st.it],A)}}}
