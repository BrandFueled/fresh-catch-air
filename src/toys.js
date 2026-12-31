/* ===== cockpit stuff to buy. one thing swings from the hook, two sit on the dash ===== */
const TOYS=[
 {id:'dice',slot:'hang',n:'Fuzzy dice',d:'Classic. Swings when you bank.',p:500},
 {id:'tree',slot:'hang',n:'Pine tree freshener',d:'Smells like the inside of a truck.',p:300},
 {id:'shark',slot:'hang',n:'Tiny shark',d:'He is always watching the windshield.',p:1800},
 {id:'medal',slot:'hang',n:'Coast Guard medal',d:'Not for sale. Rescue somebody.',earn:()=>!!(SAVE.cg&&SAVE.cg.ppl)},
 {id:'hula',slot:'dash',n:'Hula girl',d:'Hips do not stop in turbulence.',p:1500},
 {id:'bkyle',slot:'dash',n:'Kyle bobblehead',d:'Agrees with everything you do.',p:2500},
 {id:'bdonny',slot:'dash',n:'Donny bobblehead',d:'Orange hat, big beard, cold one.',p:3000},
 {id:'bthomas',slot:'dash',n:'Thomas bobblehead',d:'Dreads. No worries.',p:3000},
 {id:'antler',slot:'dash',n:"Donny's antler",d:'Not for sale. Make Donny a trade.',earn:()=>!!SAVE.dnN}];
const toyS=()=>SAVE.toy||(SAVE.toy={own:[],hang:'',dash:[]});
const toyHas=t=>t.earn?t.earn():toyS().own.includes(t.id);
const toyOn=t=>t.slot==='hang'?toyS().hang===t.id:toyS().dash.includes(t.id);
const toyRows=()=>`<h3>Cockpit</h3><p class="fine">Tap the camera in flight to see the cockpit. One thing hangs, two sit on the dash.</p>${TOYS.map(t=>{const has=toyHas(t),on=has&&toyOn(t);return`<button class="row_ ${on?'on':''}" data-toy="${t.id}" ${!has&&(t.earn||SAVE.cash<t.p)?'disabled':''}><span class="mid"><b>${t.n}</b><small>${t.d}</small></span><strong>${has?(on?'On':'Put up'):t.earn?'Earn it':money(t.p)}</strong></button>`}).join('')}`;
/* true when something changed */
function toyTap(id,b){const t=TOYS.find(q=>q.id===id),S=toyS();if(!t)return false;
 if(!toyHas(t)){if(t.earn||SAVE.cash<t.p)return false;if(!b.dataset.sure){b.dataset.sure=1;b.querySelector('strong').textContent='Tap again';return false}SAVE.cash-=t.p;S.own.push(id);chime()}else if(toyOn(t)){if(t.slot==='hang')S.hang='';else S.dash=S.dash.filter(x=>x!==id);return true}
 if(t.slot==='hang')S.hang=id;else S.dash=S.dash.concat(id).slice(-2);return true}

/* models. hanging ones hang down from 0, dash ones stand up from 0 */
const toyNeck={bkyle:.062,bdonny:.062,bthomas:.062,hula:.040};
function toyBuild(id){const A=MB(),B=MB(),sk=[.84,.60,.44],wh=[.97,.96,.93],dk=[.06,.06,.07],gold=[1,.78,.22];
 if(id==='dice'){for(const[x,y,z]of[[-.022,-.050,0],[.024,-.082,.012]]){A.bar([0,0,0],[x,y+.018,z],.0022,wh,2);A.box(x,y,z,.036,.036,.036,[1,.97,.97],2);for(const[a,b]of[[0,0],[-.009,.009],[.009,-.009]])A.box(x+a,y+b,z+.019,.006,.006,.002,[.85,.08,.08],2)}}
 else if(id==='tree'){A.bar([0,0,0],[0,-.035,0],.0018,wh,2);const g=[.10,.55,.22];for(const[y,w]of[[-.035,.024],[-.055,.032],[-.078,.040]]){A.tri([0,y,.002],[-w,y-.034,.002],[w,y-.034,.002],g,2)}A.box(0,-.120,0,.012,.018,.004,[.45,.28,.14],2)}
 else if(id==='shark'){A.bar([0,0,0],[0,-.058,0],.0018,wh,2);const g=[.52,.60,.66];A.blob(0,-.078,0,.052,.020,.018,g,12,7);A.blob(.004,-.086,.004,.040,.011,.014,wh,10,5);A.tri([-.006,-.060,0],[.018,-.062,0],[.012,-.040,0],g,2);A.tri([-.048,-.078,0],[-.078,-.054,0],[-.066,-.080,0],g,2);A.tri([-.048,-.078,0],[-.074,-.100,0],[-.064,-.076,0],g,2);for(const s of[-1,1])A.blob(.032,-.074,s*.016,.0045,.0045,.0045,dk,6,4);A.box(.034,-.090,.012,.022,.004,.004,[.75,.1,.1],2)}
 else if(id==='medal'){A.bar([0,0,0],[-.014,-.050,0],.0035,[.91,.25,.09],2);A.bar([0,0,0],[.014,-.050,0],.0035,[.09,.20,.55],2);for(let i=0;i<20;i++){const a=i/20*6.283,b=(i+1)/20*6.283;A.tri([0,-.080,.002],[Math.cos(a)*.034,-.080+Math.sin(a)*.034,.002],[Math.cos(b)*.034,-.080+Math.sin(b)*.034,.002],gold,2)}A.box(0,-.080,.004,.036,.009,.002,[.91,.25,.09],2);A.box(0,-.080,.004,.009,.036,.002,[.91,.25,.09],2)}
 else if(id==='antler'){A.box(0,.010,0,.085,.018,.040,[.36,.22,.12]);const h=[.90,.83,.66];for(const s of[-1,1]){A.bar([s*.012,.018,0],[s*.048,.060,0],.007,h);A.bar([s*.048,.060,0],[s*.052,.112,-.008],.0055,h);A.bar([s*.030,.040,0],[s*.026,.078,0],.0045,h);A.bar([s*.050,.082,-.004],[s*.082,.104,-.006],.0045,h)}}
 else if(id==='hula'){A.box(0,.006,0,.064,.012,.050,[.45,.28,.16]);for(const s of[-1,1])A.bar([s*.010,.012,0],[s*.010,.042,0],.006,sk);for(let k=0;k<14;k++){const a=k/14*6.283;B.bar([Math.cos(a)*.016,.008,Math.sin(a)*.014],[Math.cos(a)*.034,-.030,Math.sin(a)*.030],.0048,k%2?[.40,.72,.20]:[.62,.80,.22])}B.blob(0,.030,0,.015,.030,.012,sk,9,6);B.blob(0,.040,.008,.018,.008,.008,[1,.36,.55],8,4);B.blob(0,.080,0,.019,.020,.018,sk,10,7);B.blob(0,.084,-.008,.024,.026,.018,[.14,.08,.05],10,7);B.blob(.017,.094,.008,.008,.008,.008,[1,.3,.4],6,4);for(const s of[-1,1])B.bar([s*.012,.046,0],[s*.044,.062,.006],.0042,sk)}
 else{const kind=id,shirt=kind==='bkyle'?[.22,.30,.38]:kind==='bdonny'?[.36,.40,.22]:[.95,.62,.18],pants=kind==='bthomas'?[.20,.55,.62]:[.30,.33,.40],skin=kind==='bthomas'?[.48,.30,.19]:sk;
  A.box(0,.006,0,.070,.012,.052,[.16,.11,.08]);for(const s of[-1,1]){A.bar([s*.011,.012,0],[s*.011,.030,0],.0085,pants);A.bar([s*.022,.056,0],[s*.034,.036,.004],.0062,shirt)}A.blob(0,.044,0,.023,.022,.017,shirt,10,6);
  if(kind==='bdonny'){A.bar([.034,.034,.010],[.034,.056,.010],.008,[.85,.12,.10]);for(let k=0;k<8;k++)A.blob(Math.sin(k*2.4)*.018,.036+hs(k,3)*.022,.014,.006,.005,.004,[.22,.26,.14],6,4)}
  /* the head, which is most of him */
  B.blob(0,.038,0,.038,.038,.035,skin,14,9);for(const s of[-1,1]){B.blob(s*.013,.045,.032,.0075,.0080,.004,wh,8,5);B.blob(s*.013,.045,.036,.0038,.0042,.002,dk,6,4)}B.blob(0,.035,.036,.007,.006,.007,sh(skin,.94),7,4);B.blob(0,.020,.032,.016,.0062,.005,[.30,.08,.07],9,4);B.blob(0,.0225,.035,.012,.0028,.003,[1,1,.96],8,3);
  if(kind==='bkyle'){const h=[.93,.76,.38];B.blob(0,.011,.016,.031,.012,.023,[.76,.58,.42],12,6);for(const s of[-1,1])B.blob(s*.013,.045,.0375,.0042,.0046,.002,[.10,.48,.95],6,4);B.blob(0,.066,-.008,.043,.024,.040,h,12,6);for(let k=0;k<16;k++){const a=1.3+k/15*3.7,x=Math.sin(a)*.038,z=Math.cos(a)*.035;B.bar([x,.064,z],[x*1.18,.018+hs(k,5)*.014,z*1.15],.0065,sh(h,.88+hs(k,2)*.24))}B.bar([.022,.078,.018],[-.030,.060,.035],.008,h)}
  else if(kind==='bdonny'){B.blob(0,.008,.012,.037,.026,.029,[.46,.28,.16],12,7);B.blob(0,.070,-.002,.040,.022,.038,[1,.45,.05],12,6);B.box(0,.063,.040,.046,.006,.024,[1,.45,.05])}
  else{B.blob(0,.068,-.006,.040,.020,.036,[.10,.07,.05],12,6);for(let k=0;k<26;k++){const a=1.9+k/25*5.6,y=.062+hs(k,2)*.014,x=Math.cos(a)*.036,z=Math.sin(a)*.033;B.bar([x,y,z],[x*1.55,y-.052-hs(k,5)*.022,z*1.45],.0055,k%3?[.12,.08,.05]:[.30,.18,.08])}B.blob(0,.058,.031,.026,.005,.006,[.85,.14,.10],9,3)}}
 return{a:A.o,b:B.o}}
function toyMesh(id){const k='toy_'+id;if(!meshes[k]){const b=toyBuild(id);meshes[k]={a:b.a.length?mesh(b.a):null,b:b.b.length?mesh(b.b):null}}return meshes[k]}
const toyScale=s=>new Float32Array([s,0,0,0,0,s,0,0,0,0,s,0,0,0,0,1]);
/* dash things wobble on a spring: heads nod, the hula girl sways */
function toyDash(P,e,dt){const S=toyS(),op=SPEC[F.p.id].open,w=SPEC[F.p.id].ckw||.58,h=Math.min(dt,.04);
 S.dash.forEach((id,i)=>{const t=TOYS.find(q=>q.id===id);if(!t||!toyHas(t))return;const q=(F.tw_||(F.tw_=[{x:0,vx:0,z:0,vz:0},{x:0,vx:0,z:0,vz:0}]))[i],m=toyMesh(id),jolt=F.turb*26+F.rpm*(F.air?.9:2.4),T=performance.now()/1000;
  q.vx+=(-(q.x-cl(-F.ph*.45,-.5,.5))*55-q.vx*2.6+(Math.random()-.5)*jolt+Math.sin(T*2.1+i*2)*.7)*h;q.x=cl(q.x+q.vx*h,-.7,.7);q.vz+=(-q.z*60-q.vz*2.4+(Math.random()-.5)*jolt+((F.g||1)-1)*-6)*h;q.z=cl(q.z+q.vz*h,-.5,.5);
  const x=(i?-1:1)*Math.min(w*.34,.182),base=mul(mul(e,rotY(i?.28:-.28,x,-.352,-.83)),toyScale(op===2?.9:1.08));if(m.a)put(P,m.a,base);if(!m.b)return;
  const ny=toyNeck[id]||.05,head=mul(mul(mul(base,rotZ(q.x*(id==='hula'?.8:1),0,ny,0)),rotX(q.z*(id==='hula'?.3:1),0,0,0)),new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,id==='hula'?0:Math.sin(q.z*5)*.004,0,1]));put(P,m.b,head)})}
