/* ===== the boat rides: who needs Thomas this time, what goes wrong on the way, and the dock ===== */
const KY_=()=>F.boat&&F.boat.run==='city'?'kyle_sc':RIDERS.kyle.look;
const RUNS={
 first:{who:['me','kyle'],wreck:1,arms:1,donny:1,pay:14000,leg:39,name:'Matt & Kyle',
  open:()=>SAVE.sunk?"Hang on, mon. I'm coming.":"Matt and Kyle went in the drink off Bermuda. I'm going, mon.",
  hail:['Kyle',"THOMAS! Over here! I still have the camera!"],got:"I got you, mon. Climb in.",
  home:"Now we celebrate. Lime Time, one kilometer. First round is on Kyle.",dest:'bar',to:'Lime Time',
  lines:[[0,'Thomas',"Cheers, mon. To not getting eaten."],[2.4,'Kyle',"Hold still. Big smiles. This one goes on the fridge."]],
  cap:'Three at Lime Time. Nobody got eaten.',bye:'You two owe me a fish sandwich.'},
 city:{who:['kyle'],leg:36,pay:9000,name:'Kyle',duckless:1,
  open:()=>"Your man jumped out of a perfectly good airplane, mon. For treasure.",
  chat:[[9,'Matt',"Tell him he is SWIMMING home."],[30,'Matt',"One charged battery and he took it in the ocean. ONE."],[62,'Matt',"I am circling. I am burning gas. For THAT."],[100,'Matt',"If he found gold he owes me all of it."]],
  hail:['Kyle',"THOMAS! I found treasure! It might be a hubcap!"],got:"Get in the boat, Jacques Cousteau.",
  home:"Back to the dock. Matt is already there and he is not calm.",dest:'dock',to:'The dock',
  lines:[[0,'Matt',"YOU. JUMPED. OUT. OF. MY. AIRPLANE."],[2.6,'Kyle',"Worth it. Look at this hubcap."],[5,'Matt',"IT SAYS 1997 TOYOTA."]],
  cap:'Treasure recovered. Value: one hubcap.',bye:'I am billing him by the barnacle.'},
 duck:{who:['kyle'],leg:37,pay:10500,name:'Kyle',
  open:()=>"Kyle fell off the wing, mon. He say he is fine. He is not fine.",
  chat:[[10,'Kyle',"The duck came over to look at me. I don't love it."],[40,'Matt',"I said hold on. It was my one note."],[75,'Kyle',"Something brushed my leg. Hurry up. Hurry all the way up."]],
  hail:['Kyle',"THOMAS! I got the shot on the way down!"],got:"Come on, Big Bird. In the boat.",
  home:"Straight to the dock. Do not drip on my helm seat.",dest:'dock',to:'The dock',
  lines:[[0,'Kyle',"Best wing walk of my life."],[2.4,'Matt',"It was nine seconds long."],[4.6,'Kyle',"Nine GREAT seconds."]],
  cap:'Back on dry land, mostly.',bye:'That is one wet photographer. No refunds.'}};
const runOf=b=>RUNS[b&&b.run]||RUNS.first;

/* ----- things that happen out there. a different mix every ride ----- */
function bvInit(b){const k=['unit','sand','marlin','breach'];for(let i=k.length-1;i;i--){const j=Math.random()*(i+1)|0;[k[i],k[j]]=[k[j],k[i]]}
 b.ev=[[15,k[0]],[42,k[1]],[84,k[2]]].map(([t,k])=>({k,at:t+Math.random()*7}));b.evHome=k[3];b.unit=0;b.sands=[];b.ml=null;b.br=null;b.chatN=0}
function bvFire(b,k){const f=[Math.sin(b.ps),-Math.cos(b.ps)],r=[-f[1],f[0]],s=Math.random()<.5?-1:1,at=(a,c)=>({x:b.x+f[0]*a+r[0]*c,z:b.z+f[1]*a+r[1]*c});
 if(k==='unit'){b.unit=13;b.unitS=0;burstN(.3,.3,220,'lowpass');chapSay("NO. No no no. That is my LOWER UNIT!",'Thomas',3.5)}
 if(k==='sand'){const d=Math.max(110,b.v*3.4);b.sands.push({...at(d,s*4),hit:0},{...at(d+170,-s*24),hit:0});chapSay("Skinny water ahead, mon. See the pale patch? Go around.",'Thomas',3.5)}
 if(k==='marlin'){const d=Math.max(90,b.v*2.6);b.ml={...at(d,s*28),dx:-r[0]*s*13,dz:-r[1]*s*13,t:0};chapSay("MARLIN! Look at the SIZE of that fish!",'Thomas',3.5)}
 if(k==='breach'){const d=Math.max(130,b.v*3.2);b.br={...at(d,s*30),t:0,ps:b.ps+s*1.2};chapSay("Whale coming up! She's a whole school bus!",'Thomas',3.5)}}
function bvTick(b,dt){const R=runOf(b),e=b.ev&&b.ev[0];if(e&&b.t>e.at&&!b.done&&!(b.dn&&!b.dn.done)&&Math.hypot(b.x,b.z-(BT.z0-BT.D))>260){b.ev.shift();bvFire(b,e.k)}
 if(b.home&&b.evHome){b.homeT=(b.homeT||0)+dt;if(b.homeT>7){bvFire(b,b.evHome);b.evHome=0}}
 const c=R.chat&&R.chat[b.chatN];if(c&&!b.home&&b.t>c[0]){const busy=$('#csay');if(!busy||!busy.innerHTML){b.chatN++;chapSay(c[2],c[1],4)}}
 if(b.unit>0){b.unit-=dt;b.unitS+=dt;if(b.unitS>7&&!b.unitB){b.unitB=1;chapSay("Do you KNOW what a lower unit costs? Do you?",'Thomas',3.5)}if(b.unit<=0){b.unitB=0;chapSay("Fixed. Zip tie and a prayer. Do not tell my mechanic.",'Thomas',3.5);chime()}}
 for(const s of b.sands)if(!s.hit&&!b.air&&Math.hypot(s.x-b.x,s.z-b.z)<15){s.hit=1;b.v=Math.min(b.v*.3,9);flash=.3;burstN(.4,.3,240,'lowpass');chapSay(pick(["SANDBAR! Who put that there?","We are parked. I did not want to be parked.","That was my skeg. I liked my skeg."]),'Thomas',3)}
 const m=b.ml;if(m){m.t+=dt;m.x+=m.dx*dt;m.z+=m.dz*dt;if(!m.got&&Math.hypot(m.x-b.x,m.z-b.z)<14&&Math.sin(m.t*2.2)>0){m.got=1;boatPay(250,'Marlin slapped the deck!')}if(m.t>7)b.ml=null}
 const w=b.br;if(w){w.t+=dt;if(w.t>1.4&&!w.up){w.up=1;burstN(.5,.3,300,'lowpass')}if(w.t>3.5&&!w.dn){w.dn=1;burstN(.6,.35,420,'lowpass')}if(!b.cool&&!b.air&&w.t>1.4&&w.t<3.8&&Math.hypot(w.x-b.x,w.z-b.z)<9){b.cool=2;b.v*=.25;flash=.35;chapSay("SHE LANDED ON MY BOW RAIL.",'Thomas',3)}if(w.t>6)b.br=null}}
function marlinMesh(){if(meshes.tbmarlin)return;const M=MB(),navy=[.05,.11,.36],blue=[.09,.30,.66],sil=[.86,.90,.94],stripe=[.34,.66,.92],fin=[.07,.16,.50],bill=[.16,.19,.30];
 M.loft([[-2.6,.05,.07,.02],[-2.1,.22,.30,.04],[-1.4,.40,.60,.04],[-.5,.46,.72,0],[.5,.38,.60,-.01],[1.4,.24,.38,0],[2.2,.11,.17,.02],[2.7,.07,.09,.03]],16,(i,s)=>[s<-.25?sil:s<.3?(i%2?stripe:blue):navy,11]);
 M.bar([0,.04,-2.5],[0,.10,-3.5],.07,bill);M.bar([0,.10,-3.5],[0,.15,-4.5],.035,bill);M.bar([0,-.10,-2.45],[0,-.04,-3.0],.04,sil);
 for(const s of[-1,1]){M.blob(s*.24,.14,-1.95,.05,.09,.09,[1,.85,.25],8,6);M.blob(s*.285,.14,-1.97,.02,.05,.05,[.02,.02,.03],6,4);
  M.tri([s*.40,-.2,-1.0],[s*1.15,-.85,.35],[s*.42,-.3,-.45],fin);M.tri([s*.2,-.62,-.6],[s*.34,-1.25,.25],[s*.18,-.62,-.25],fin)}
 /* the tall crest up front, running down the back */const top=[[-1.7,.45,.55],[-1.35,.60,1.05],[-.95,.68,.55],[-.45,.70,.30],[.15,.64,.22],[.8,.52,.17],[1.4,.36,.09]];for(let k=0;k<top.length-1;k++){const[z,y,h]=top[k],[z2,y2,h2]=top[k+1];M.quad([0,y,z],[0,y2,z2],[0,y2+h2,z2+.28],[0,y+h,z+.28],k<2?navy:fin)}
 M.tri([0,.3,1.6],[0,.75,2.15],[0,.2,2.05],fin);M.tri([0,-.35,1.3],[0,-.9,1.95],[0,-.25,1.8],fin);
 for(const s of[-1,1]){M.tri([0,0,2.55],[0,s*1.45,3.75],[0,s*.20,2.95],navy);M.tri([0,0,2.55],[0,s*.20,2.95],[0,0,3.05],navy)}
 meshes.tbmarlin=mesh(M.o)}
/* two and a bit clean leaps: nose up on the way out, nose down on the way in */
const mlQ=m=>Math.sin(m.t*2.2),mlY=m=>mlQ(m)*5.2-.4;
function sandMesh(){if(meshes.tbsand)return;const M=MB();M.blob(0,0,0,16,.16,13,[.50,.86,.78],22,5);M.blob(1,.05,0,11,.2,8.5,[.93,.86,.62],18,5);M.blob(-2,.1,1,5,.3,3.5,[.98,.93,.72],12,5);for(const[x,z]of[[3,-2],[-4,3],[6,2]])M.blob(x,.3,z,.3,.18,.3,[.96,.96,.94],6,3);meshes.tbsand=mesh(M.o)}
function bvDraw(P,b,at,sea){sandMesh();for(const s of b.sands||[])if(Math.hypot(s.x-b.x,s.z-b.z)<600)put(P,meshes.tbsand,at(s.x,s.z,.02,0));
 const m=b.ml;if(m){if(mlQ(m)>-.3){marlinMesh();const h=Math.atan2(m.dx,-m.dz);put(P,meshes.tbmarlin,at(m.x,m.z,mlY(m),h,Math.cos(m.t*2.2)*.95,Math.sin(m.t*13)*.12,1.25))}}
 const w=b.br;if(w&&w.t<5){const q=cl((w.t-1)/3,0,1);put(P,meshes.tbwhale,at(w.x,w.z,-7+Math.sin(q*3.1416)*11,w.ps,.95-q*1.8,Math.sin(q*3.1416)*.5,1.15))}}
function bvSprites(spr,b){const R=runOf(b);if(R.spr)R.spr(spr,b);const w=b.br,puff=(x,z,n,sp,h)=>{for(let i=0;i<n;i++){const a=i*2.4,d=sp*(.3+hs(i,3));spr(x+Math.cos(a)*d,.5+hs(i,7)*h,z+Math.sin(a)*d,1+hs(i,1)*1.6,[.95,.98,1,.55])}};
 const m=b.ml;if(m&&Math.abs(mlY(m))<2.6)puff(m.x,m.z,9,3.6,2.2);
 if(w){if(w.t>1&&w.t<2)puff(w.x,w.z,14,6,4);if(w.t>3.4&&w.t<4.6)puff(w.x,w.z,26,11,6)}
 if(b.unit>0){const f=[Math.sin(b.ps),-Math.cos(b.ps)];for(let i=0;i<7;i++){const q=(F.t*1.3+i/7)%1;spr(b.x-f[0]*(7+q*9)+Math.sin(i*5)*q*2,2+q*5,b.z-f[1]*(7+q*9),.7+q*2,[.16,.15,.15,.75*(1-q)])}}}

/* ----- where a ride ends: the floating bar, or a plank dock with a shack ----- */
function dockMesh(){if(meshes.tbdock)return;const M=MB(),wd=[.62,.45,.28],dk=[.42,.30,.18],w=[.95,.94,.9],pink=[1,.62,.66],roof=[.98,.98,.96];
 M.box(0,.6,1,24,.6,17,wd);for(let k=-11;k<=11;k+=1.5)M.box(k,1.19,1,.06,.03,17,dk);for(const x of[-11.6,-6,6,11.6])for(const z of[-7,1,9.2])M.cone(x,-3,z,.35,.3,4.8,8,dk);
 M.box(-1,1.2,-3.5,9,4.4,5,pink);M.cone(-1,5.6,-3.5,7.4,0,2.6,4,roof);M.box(-3,1.2,-.95,1.5,2.9,.08,[.18,.30,.40]);for(const x of[0,2])M.box(x,1.6,-.95,1.3,1.4,.08,[.2,.35,.45]);
 M.box(0,3.7,-.8,6.2,1.1,.2,[.08,.24,.44]);txt(M,'BERMUDA DOCK',[0,4.25,-.66],[1,0,0],[0,1,0],.4,[1,1,.94],0,1.3);
 for(const[x,z]of[[9.6,-5],[10.4,4]]){M.bar([x,1.2,z],[x+.5,7,z],.22,[.55,.42,.26]);for(let a=0;a<6;a++)M.bar([x+.5,7,z],[x+.5+Math.cos(a)*2.6,6.3,z+Math.sin(a)*2.6],.28,[.20,.55,.22])}
 for(let k=0;k<3;k++)M.cone(-11,1.2,4+k*1.3,.45,.45,.9,10,[.85,.2,.15]);meshes.tbdock=mesh(M.o)}
function duckMesh(){if(meshes.tbduck)return;const M=MB(),y=[1,.85,.08];M.blob(0,1,0,2.4,1.8,3.2,y,14,9);M.blob(0,3.4,-1.9,1.5,1.4,1.4,y,12,9);M.box(0,2.9,-3.4,1.1,.35,1,[.95,.45,.05]);M.box(0,3.65,-3.22,2.3,.55,.12,[.05,.05,.06]);meshes.tbduck=mesh(M.o)}
/* what gets said and who is standing there when you tie up */
const DOCKCAST={city:[['me',-1.2,4.4,{arm:2.7,el:.5,arm2:2.7,el2:.5}],['kyle_sc',1.1,4.4,{arm:1.6,el:.9}],['thomas',-2.4,3.6,{arm:.2,arm2:.2}]],duck:[['me',-1.3,4.4,{arm:.5,el:1.5,arm2:.5,el2:1.5}],['kyle',.6,4.6,{arm:2.8,el:.2,arm2:2.8,el2:.2}],['thomas',2.1,3.6,{arm:.2,arm2:.2}]]};
