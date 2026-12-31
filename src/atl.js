/* ===== the long way over: dark water, towers of weather a long way off, the airlines up top, and something to read ===== */
const atlOn=()=>!!(F&&W&&W.job&&W.job.chap&&mode!=='menu'&&mode!=='boat');
const TRIVIA=[
 "Alcock and Brown made the first nonstop flight across the Atlantic, in 1919.",
 "Lindbergh took about 33 and a half hours to fly from New York to Paris.",
 "Flying east across the ocean is usually quicker, thanks to the jet stream.",
 "The Atlantic gets about an inch wider every year.",
 "The Sargasso Sea is the only sea with no coastline at all.",
 "The Gulf Stream moves more water than all the world's rivers put together.",
 "The Titanic lies about 12,500 feet down.",
 "A blue whale's heart weighs around 400 pounds.",
 "An ordinary puffy cloud can weigh about a million pounds.",
 "Amelia Earhart flew the Atlantic solo in 1932 and landed in a cow pasture.",
 "Airliners cross the North Atlantic on set tracks, like lanes on a highway."];
const TRIVL={
 31:["Iceland sits where two plates are pulling apart, about an inch a year.","The word geyser comes from a spring in Iceland called Geysir.","Iceland has no mosquitoes. Matt, take notes.","Glaciers cover about a tenth of Iceland."],
 32:["Iceland's parliament, the Althing, goes back to around the year 930.","Big Ben is really the nickname of the bell, not the tower.","The first work at Stonehenge started about 5,000 years ago."],
 33:["The Eiffel Tower grows about six inches on a hot day.","The Eiffel Tower was only supposed to stand for 20 years.","The tunnel under the English Channel is about 31 miles long."],
 34:["Greece has thousands of islands, and only a couple hundred have people on them.","Athens held the first modern Olympics, in 1896."],
 35:["The deepest spot in the Atlantic is more than 27,000 feet down.","Bermuda is closer to North Carolina than to any Caribbean island."]};
const hiLeg=()=>!!(F&&F.p&&F.job&&F.job.chap&&W.i>=31&&W.i<=35&&kin(F.p)==='jet');
/* other traffic: it slides past close enough to see, and it is solid enough to bump */
function atlTraffic(dt){const prog=-F.z/W.L;if(F.plnT==null)F.plnT=F.t+9;
 if(hiLeg()&&!F.tod&&F.y>1500&&W.L*(1-prog)<F.y*1.2+2500){F.tod=1;msg('Start down','Europe is closer than it looks')}
 if(!F.pln&&F.t>F.plnT&&F.y>420&&prog>.07&&prog<.84){const n=F.plnN=(F.plnN||0)+1,s=n%2?1:-1,cross=n%3===0;
  F.pln=cross?{x:F.x-s*900,dz:-750,y:F.y+35,vx:s*130,dv:0,t:F.t}:{x:F.x+s*95,dz:-620,y:F.y+12,vx:0,dv:34,t:F.t};
  if(n===1)chapSay(s>0?'Airliner out the right side. Wave.':'Airliner out the left side. Wave.','Matt',4)}
 const a=F.pln;if(!a)return;a.x+=a.vx*dt;a.dz+=a.dv*dt;if(!a.vx&&a.dz<-120)a.y+=cl(F.y+12-a.y,-170*dt,170*dt);
 const dx=F.x-a.x,dy=F.y-a.y,dz=-a.dz;if(Math.abs(dx)<30&&Math.abs(dy)<14&&Math.abs(dz)<42){const s=Math.sign(dx)||1;F.x=a.x+s*30;F.turb=Math.max(F.turb,.9);once('jetbump',()=>{burstN(.2,.3,220,'lowpass');msg('Too close','That one is full of people')},5)}
 if(F.t-a.t>24||a.dz>260){F.pln=null;F.plnT=F.t+9+hs(F.plnN,3)*9}}
function atlTick(dt){if(hiLeg()||atlOn()&&W.i>=31&&W.i<=35){if(F.air&&!F.done&&F.phase==='cruise')atlTraffic(dt);else F.pln=null}if(!W.job.chap||W.i<31||W.i>35||!F.job.story||!F.air||F.done||F.phase!=='cruise')return;
 if(!F.tvt){F.tvt=F.t+14;F.tvn=0;return}
 if(F.t<F.tvt||radioT>0||sayBusy()||F.bant&&F.bant.ex||F.t-(F.cht||-9)<5)return;const a=TRIVL[W.i]||[],list=[];for(let i=0;i<Math.max(a.length,TRIVIA.length);i++){if(a[i])list.push(a[i]);const k=(i+(W.i-31)*4)%TRIVIA.length;if(i<TRIVIA.length)list.push(TRIVIA[k])}
 if(F.tvn<list.length){F.tvt=F.t+45;F.cht=F.t;chapSay(list[F.tvn++],'Did you know',11)}}

/* the airlines, well above the cloud tops */
function atlMesh(){if(meshes.liner)return;const M=MB(),w=[.96,.96,.97],g=[.62,.65,.70],r=[.80,.16,.14];
 M.loft([[-19,.2,.2,0],[-16,1.6,1.5,0],[-12,2.1,2.1,0],[10,2.1,2.1,0],[17,.9,1,.6],[21,.15,.2,1.3]],12,()=>[w,11]);
 for(const s of[-1,1]){M.quad([s*1.8,-.5,-5],[s*19,.6,6],[s*19,.6,8],[s*1.8,-.5,3],w,11);M.quad([s*1.8,-.6,3],[s*19,.5,8],[s*19,.5,6],[s*1.8,-.6,-5],g,11);M.box(s*7,-1.8,-1,1.7,1.7,4.6,g);M.quad([s*.8,.5,13],[s*7.5,.9,19],[s*7.5,.9,20.4],[s*.8,.5,18],w,11);M.quad([s*.8,.4,18],[s*7.5,.8,20.4],[s*7.5,.8,19],[s*.8,.4,13],g,11)}
 for(const s of[-1,1]){const a=[s*.15,1.5,12],b=[s*.15,9,19],c=[s*.15,9,21.5],d=[s*.15,1.5,19];s>0?M.quad(a,b,c,d,r,11):M.quad(d,c,b,a,r,11)}meshes.liner=mesh(M.o)}
function atlPlanes(P){const a=F&&F.pln;if(!a||!atlOn()||!F.air)return;atlMesh();const ps=a.vx?Math.atan2(a.vx,0):0,z=F.z+a.dz;a.p=[a.x,a.y,z,ps];const q=axes(ps,0,0);put(P,meshes.liner,basis(q.r,q.u,q.f,[a.x,a.y,z],1.5))}
function atlSprites(spr,glow,ex,amb,night,T){if(!atlOn())return;
 const a=F.pln;if(a&&a.p){const[x,y,z,ps]=a.p,f=[Math.sin(ps),-Math.cos(ps)];for(let k=0;k<26;k++){const d=45+k*30,r=3+k*.8;for(const s of[-1,1])spr(x-f[0]*d+f[1]*s*(9+k*.3),y-1,z-f[1]*d-f[0]*s*(9+k*.3),r,[.97*amb+.03,.98*amb+.02,amb,.5*(1-k/26)],.8)}}
  if(hiLeg()&&F.air&&!F.done&&F.y>3800&&F.r){const q=F.trl&&F.t-F.trl.t<1?F.trl:F.trl={t:F.t,p:[]};if(F.t-q.t>.06){q.t=F.t;q.p.unshift([F.x,F.y,F.z,F.r[0],F.r[1],F.r[2]]);if(q.p.length>44)q.p.pop()}const k=sm(3800,5200,F.y);
  /* thin and close behind the engines, so you can see it from your own seat */for(let d=4;d<30;d+=.9)for(const s of[-1,1])spr(F.x-F.f[0]*d+F.r[0]*s*2.2,F.y+1.5-F.f[1]*d+F.r[1]*s*2.2,F.z-F.f[2]*d+F.r[2]*s*2.2,.4+d*.04,[.98*amb+.02,.99*amb+.01,amb,.6*k*(1-d/34)],.9);
  for(let i=2;i<q.p.length;i++){const[x,y,z,a,b,c]=q.p[i],u=i/44;for(const s of[-1,1])spr(x+a*s*2.4,y+b*s*2.4,z+c*s*2.4,1+u*5,[.97*amb+.03,.98*amb+.02,amb,.42*k*(1-u)],.85)}}else F.trl=null;
 /* thunderheads, far enough off that they are only ever scenery */
 const S=5200,i0=Math.round(-F.z/S);for(let i=i0-1;i<=i0+2;i++){if(i<1||hs(i,W.i+40)>.85)continue;const sd=hs(i,W.i+41)<.5?-1:1,x=sd*(1700+hs(i,42)*2100),z=-i*S-hs(i,43)*1800;if(-z<W.L*.1||-z>W.L*1.1)continue;
  const d=Math.hypot(x-ex[0],z-ex[2]),fa=sm(13000,9000,d)*sm(2600,3800,d);if(fa<=0)continue;const H=2100+hs(i,44)*900;
  for(let k=0;k<22;k++){const l=k/21,top=sm(.72,1,l),r=340+hs(i,k)*230+top*420,c=mix(.48,1.04,sm(0,.6,l))*(.45+.55*amb);spr(x+(hs(k,i+2)-.5)*(420+top*1500),W.deck*.55+l*H,z+(hs(i+k,5)-.5)*500,r,[c*.93,c*.95,c,.82*fa],mix(.85,.45,top))}
  const fl=(T*.37+hs(i,9)*7)%7;if(fl<.22)glow(x,W.deck+H*.3,z,520,[.8,.85,1],.8*fa*(fl<.07||fl>.13?1:.3))}
 /* steam off Iceland */
 if(W.i===31||W.i===32)for(const c of iceCones(F.z)){const d=Math.hypot(c.x-ex[0],c.z-ex[2]);if(d>4200||biomeHere(c.x,c.z)!=='ice'||c.k<.3)continue;const y=height(c.x,c.z)+20;for(let k=0;k<11;k++){const u=(T*.045+k/11+c.k)%1;spr(c.x+u*u*190+Math.sin(k*2+T*.3)*14*u,y+u*330,c.z+Math.cos(k*3)*30*u,18+u*85,[.50*amb+.05,.48*amb+.05,.50*amb+.05,.55*(1-u)*sm(0,.08,u)*sm(4200,3000,d)],.75)}glow(c.x,y,c.z,48,[1,.45,.08],.5+.15*Math.sin(T*3+c.k*9))}}
