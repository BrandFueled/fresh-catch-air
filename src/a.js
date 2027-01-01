'use strict';
/* ============================================================
   FRESH CATCH AIR
   1 helpers  2 world data + terrain  3 scenery + landmarks  4 airplanes + people
   5 renderer  6 flight model  7 words  8 sound  9 game (bar, HUD, menus)
   ============================================================ */
const cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,v)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const mix3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const hs=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const ns=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return mix(mix(hs(i,j),hs(i+1,j),u),mix(hs(i,j+1),hs(i+1,j+1),u),v)};
const fbm=(x,y)=>ns(x,y)*.6+ns(x*2.1+7,y*2.1+3)*.28+ns(x*4.3+1,y*4.3+9)*.12;
const LS={get(k,d){try{const v=localStorage.getItem('ff-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('ff-'+k,JSON.stringify(v))}catch(e){}}};
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const bags=LS.get('bags',{});/* draws every line once before any repeats, and remembers between flights */
const draw1=(k,a)=>{let b=bags[k];if(!Array.isArray(b)||!b.length||b.some(i=>!(i<a.length))){const l=bags['_'+k];b=a.map((_,i)=>i).sort(()=>Math.random()-.5);if(b.length>1&&b[b.length-1]===l)b.unshift(b.pop());bags[k]=b}const i=b.pop();bags['_'+k]=i;LS.set('bags',bags);return a[i]};
const money=n=>'$'+Math.round(n).toLocaleString('en-US');

/* ===== places and routes ===== */
const PL={
 isl:{n:'Islamorada',s:'Florida Keys',alt:0},kw:{n:'Key West',s:'Florida Keys',alt:0},mia:{n:'Miami',s:'Florida',alt:0},ilm:{n:'Wilmington',s:'North Carolina',alt:0},
 stl:{n:'St. Louis',s:'Missouri',alt:450},ks:{n:'Wichita',s:'Kansas',alt:1300},co:{n:'Golden',s:'Colorado',alt:5600},
 myr:{n:'Myrtle Beach',s:'South Carolina',alt:0},mur:{n:'Murrells Inlet',s:'South Carolina',alt:0},nj:{n:'the Jersey Shore',s:'New Jersey',alt:0},mv:{n:"Martha's Vineyard",s:'Massachusetts',alt:0},vail:{n:'Vail',s:'Colorado',alt:7800},sf:{n:'San Francisco',s:'California',alt:0},den:{n:'Denver',s:'Colorado',alt:5300},mso:{n:'Missoula',s:'Montana',alt:3200},tel:{n:'Telluride',s:'Colorado',alt:9070},obx:{n:'the Outer Banks',s:'North Carolina',alt:0},wb:{n:'Wrightsville Beach',s:'North Carolina',alt:0}};
/* airport extras: runway number, other traffic (0 to 3), big terminal */
const APT={isl:{rw:'05'},kw:{rw:'09',tr:1,term:1},mia:{rw:'08',tr:3,term:2},ilm:{rw:'06',tr:1,term:1},stl:{rw:'30',tr:2,term:2},ks:{rw:'19',tr:1,term:1},co:{rw:'29'},myr:{rw:'18',tr:1,term:1},mur:{rw:'02'},nj:{rw:'13',tr:2,term:2},mv:{rw:'24',tr:1},vail:{rw:'25'},sf:{rw:'28',tr:3,term:2},den:{rw:'34',tr:2,term:2},mso:{rw:'30',term:1},tel:{rw:'09'},obx:{rw:'06'},wb:{rw:'04'}};
/* time of day: 0 night, 1 dawn, 2 day, 3 golden hour, 4 dusk, 5 night. t0 to t1 plays out over the flight */
const LEGS=[
 {a:'isl',b:'kw',L:6600,fish:'yellowtail',pay:900,seg:[[0,'keys']],wind:[2,0],t0:2.6,t1:3.7,wx:'clear',brief:'Follow the Overseas Highway down to Key West and beat the sunset.'},
 {a:'isl',b:'mia',L:7400,fish:'mahi',pay:1400,seg:[[0,'keys'],[.3,'glades'],[.66,'city']],wind:[4,1],t0:3.2,t1:4.45,wx:'squall',brief:'Squalls over the Everglades, then the Miami skyline lighting up.'},
 {a:'isl',b:'ilm',L:20000,fish:'grouper',pay:3400,seg:[[0,'keys'],[.2,'sea'],[.46,'coast']],wind:[-6,2],t0:2.8,t1:3.65,wx:'overcast',brief:'The long haul home. It is pouring down here, so punch up through the clouds and ride the sunshine to Carolina.'},
 {a:'ilm',b:'stl',L:15000,fish:'wahoo',pay:3200,seg:[[0,'coast'],[.16,'forest'],[.55,'farm']],river:.83,wind:[7,1],t0:1.9,t1:2.2,wx:'rain',brief:'Rain the whole way under the clouds. There is blue sky on top of them.'},
 {a:'stl',b:'ks',L:13000,fish:'stonecrab',pay:3800,seg:[[0,'farm'],[.3,'plains']],river:.09,wind:[-10,2],t0:2.3,t1:3.5,wx:'windy',brief:'Big wheat, big wind, and a tornado watch.'},
 {a:'ks',b:'co',L:14500,fish:'hogfish',pay:6000,seg:[[0,'plains'],[.36,'foothill'],[.52,'mtn']],wind:[7,3],t0:2.7,t1:3.9,wx:'snow',brief:'Into the Rockies in the snow. It is 14 degrees. Pack more than flip flops.'},
 {a:'ilm',b:'myr',L:7200,fish:'lobster',pay:1900,seg:[[0,'coast']],wind:[5,-2],t0:1.1,t1:1.9,wx:'squall',brief:'A quick sunrise hop down the beach. Lobster Kyle wants lobster. Nobody is surprised.'},
 {a:'isl',b:'mur',L:17500,fish:'pinkshrimp',pay:3300,seg:[[0,'keys'],[.2,'sea'],[.44,'coast']],wind:[-5,1],t0:4.55,t1:5,wx:'clear',brief:'An all-nighter under the moon. Follow the city lights up the coast.'},
 {a:'ilm',b:'nj',L:15000,fish:'sword',pay:4400,seg:[[0,'coast'],[.45,'sea'],[.68,'coast']],wind:[8,2],t0:.75,t1:1.8,wx:'overcast',brief:"Steph's parents want swordfish. The weather wants a fight. Sunrise is waiting on top."},
 {a:'nj',b:'mv',L:11000,fish:'tuna',pay:4600,seg:[[0,'coast'],[.22,'sea'],[.72,'coast']],wind:[-11,2],t0:2.4,t1:3.4,wx:'windy',brief:'Big crosswind, whitecaps and a waterspout wandering around like it owns the place.'},
 {a:'co',b:'vail',L:13000,fish:'tilefish',pay:7500,seg:[[0,'foothill'],[.10,'mtn']],passes:[[.20,235,-150,1],[.36,430,190],[.61,350,-120]],hi:70,st:['pad',.505],wind:[11,2],t0:2,t1:2.5,wx:'snow',brief:'Over the Continental Divide. Get high early, stay off the back side of the ridges, and do not trust the clouds.'},
 {a:'vail',b:'sf',L:21000,fish:'kingfish',pay:12000,seg:[[0,'mtn'],[.22,'desert'],[.52,'mtn'],[.72,'bay']],wind:[7,2],t0:2.5,t1:3.7,wx:'marine',brief:'Mountains, red desert, more mountains, then a runway hiding under an ocean of fog. The big one.'},
 {a:'den',b:'mso',L:11900,fish:'mahi',pay:5200,seg:[[0,'front'],[.15,'rock'],[.43,'range'],[.64,'mont']],riv:1,passes:[[.795,150,70,0,-215]],st:[[.27,'camp'],[.51,'bison']],wind:[4,1],t0:2.3,t1:3.62,wx:'alpine',brief:'Up the Front Range, across Wyoming and down a river valley into Montana. Keep your eyes open.'},
 {a:'vail',b:'tel',L:8500,fish:'hogfish',pay:4800,seg:[[0,'mtn'],[.34,'rock'],[.62,'box']],passes:[[.50,390,120,1]],st:[.29,'pad'],wind:[4,1],t0:2.35,t1:3.35,wx:'alpine',brief:'A runway on top of a cliff. The air sinks right before the edge, so come in a little high.'},
 {a:'ilm',b:'obx',L:12000,fish:'cobia',pay:2600,seg:[[0,'coast']],st:[[.262,'tour'],[.655,'sport']],wind:[6,2],t0:2.7,t1:3.55,wx:'clear',brief:'Up the coast past Morehead City to the Outer Banks. The whole fleet got skunked, and the photo is in an hour.'},
 /* only for errands: Mama G's porch at the beach, around town, and into Wilmington */
 {a:'wb',b:'ilm',L:9600,fish:'mutton',pay:800,seg:[[0,'coast']],wind:[3,1],t0:2,t1:2.6,wx:'clear',brief:'Errands for Mama G.'}];
/* the order missions unlock */
const ORD=[0,1,2,6,14,7,8,9,3,4,5,10,11,12,13];
const openPos=()=>{let i=0;while(i<ORD.length-1&&SAVE.best[ORD[i]])i++;return i},isOpen=l=>SAVE.best[l]||ORD.indexOf(l)<=openPos();
/* cov: cloud cover, deck: cloud height in meters, st: storm cells */
const WX={
 clear:{n:'Clear',i:'☀️',cov:.22,deck:1150,gray:0,rain:0,st:0,gust:.6,wm:.7,pay:1},
 squall:{n:'Squalls',i:'🌦️',cov:.5,deck:1000,gray:.12,rain:0,st:4,gust:1.5,wm:1,pay:1.15},
 rain:{n:'Rain',i:'🌧️',cov:.95,deck:620,gray:.85,rain:.75,st:3,gust:2.2,wm:1,pay:1.25},
 storm:{n:'Thunderstorms',i:'⛈️',cov:.62,deck:850,gray:.4,rain:.25,st:8,gust:2.5,wm:1,pay:1.4},
 windy:{n:'High wind',i:'🌪️',cov:.4,deck:1100,gray:.12,rain:0,st:3,gust:3.3,wm:1.1,twister:1,pay:1.35},
 overcast:{n:'Rain below, sun on top',i:'🌥️',cov:.97,deck:820,gray:.88,rain:.75,st:2,gust:1.7,wm:1,pay:1.3},
 marine:{n:'Sea of fog',i:'🌁',cov:.96,deck:215,gray:.6,rain:0,st:0,gust:1.2,wm:.8,pay:1.35},
 hurr:{n:'Hurricane hunt',i:'🌀',cov:.97,deck:640,gray:.92,rain:1,st:0,gust:3,wm:1,hurr:1,pay:2.6},
 alpine:{n:'Mountain sun',i:'🏔️',cov:.42,deck:880,gray:.04,rain:0,st:0,gust:1.3,wm:1,pay:1.2},
 snow:{n:'Snow',i:'❄️',cov:.9,deck:760,gray:.5,rain:0,snow:1,st:0,gust:2.6,wm:1,pay:1.35}};
/* the weather rescues happen in. kept out of the list on purpose, so ordinary flights never draw it */
Object.defineProperty(WX,'gale',{value:{n:'Gale',i:'🌊',cov:.97,deck:560,gray:.97,rain:.8,st:5,gust:2.4,wm:1.15,pay:1}});
Object.defineProperty(WX,'atl',{value:{n:'Above the clouds',i:'🌥️',cov:.56,deck:800,gray:.1,rain:0,st:0,gust:.8,wm:.9,pay:1}});
Object.defineProperty(WX,'spout',{value:{n:'Waterspout',i:'🌪️',cov:.96,deck:900,gray:.97,rain:.42,st:3,gust:3.3,wm:1.1,twister:1,pay:1.35}});
Object.defineProperty(WX,'twist',{value:{n:'Tornado watch',i:'🌪️',cov:.96,deck:1000,gray:.97,rain:.30,st:3,gust:3.3,wm:1.1,twister:1,pay:1.35}});
const spoutJob=j=>!!j&&!!j.chase,rideOf=j=>j.ride||(j.chase?{w:'kyle',n:j.chase==='spout'?'that waterspout':'that tornado',ch:1}:null);
const PLANES=[
 {id:'cub',n:'Piper Super Cub',d:'Slow, forgiving, lands on a napkin.',price:0,thr:6,vmax:57,vs:18.5,turn:1.15,hold:1,float:0,tough:1.25,st:[2,2,5]},
 {id:'c172',n:'Cessna 172',d:'Quicker, steadier in wind, better cooler.',price:4000,thr:6.7,vmax:72,vs:22.5,turn:1,hold:1.3,float:0,tough:1.05,st:[3,3,4]},
 {id:'bvr',n:'DHC-2 Beaver',d:'Floats with wheels. Water or runway. Pays 15% more.',price:12000,thr:7.1,vmax:69,vs:21.5,turn:.92,hold:1.6,float:1,tough:1.35,load:1.15,st:[3,4,4]},
 {id:'goose',n:'Grumman Goose',d:'Twin engine flying boat. The king of the Keys. Pays 35% more.',price:45000,thr:8.4,vmax:88,vs:24.5,turn:.86,hold:2,float:1,tough:1.3,load:1.35,st:[4,5,3]},
 {id:'porter',n:'Pilatus Porter',d:'Bush plane. Lands and leaves in half the space of a Cub.',price:18000,thr:8.6,vmax:63,vs:15.6,turn:1.05,hold:1.5,float:0,tough:1.6,load:1.15,pt:'coral',st:[2,4,4]},
 {id:'extra',n:'Extra 300',d:'Aerobatic. Snaps into rolls, loops tight, loves being upside down.',price:26000,thr:10.4,vmax:92,vs:23.5,turn:1.1,roll:1.75,pit:1.3,hold:.9,float:0,tough:1.1,pt:'marlin',st:[4,1,2]},
 {id:'stear',n:'Stearman Biplane',d:'Open cockpit, two wings, loud wind. In no hurry at all.',price:8000,thr:6.4,vmax:54,vs:18,turn:1.12,roll:1.1,hold:1.05,float:0,tough:1.3,pt:'biplane',st:[1,2,4]},
 {id:'jet',n:'Citation Jet',d:'Small private jet. Long trips get short. Start down early.',price:90000,thr:16.5,vmax:175,vs:29,turn:.95,hold:1.9,float:0,tough:1.15,load:1.5,pt:'conch',st:[5,4,2]},
 /* on loan from the Coast Guard, only for rescue flights. never for sale */
 {id:'cg',n:'Rescue Plane',d:'Twin turboprop search plane.',price:1e9,duty:1,thr:9,vmax:92,vs:20.5,turn:.98,hold:2,float:0,tough:1.9,pnt:{id:'cg',a:[.97,.97,.96],b:[.91,.25,.09],c:[.09,.20,.44]},st:[4,4,5]},
 {id:'p51',n:'P-51 Mustang',d:'The dream. Warbird fast and rolls like it is nothing. Lands hot, so plan ahead.',price:250000,thr:11,vmax:150,vs:27,turn:1.05,roll:1.5,pit:1.2,hold:1,float:0,tough:1.25,load:1.3,pt:'warbird',st:[5,3,2]},
 {id:'kingair',n:'King Air 350',d:'Twin turboprop. Fast, smooth and roomy. The grown up airplane.',price:150000,thr:12.5,vmax:128,vs:23,turn:.96,hold:2,float:0,tough:1.3,load:1.6,pt:'conch',st:[4,5,5]},
 {id:'otter',n:'DHC-3 Turbo Otter',d:'A Beaver that ate well. Floats and wheels, giant cooler. Pays 55% more.',price:70000,thr:8.8,vmax:92,vs:21,turn:.9,hold:1.9,float:1,tough:1.6,load:1.55,pt:'reef',st:[4,5,4]},
 {id:'alb',n:'Grumman Albatross',d:'The giant flying boat. Shrugs off rough water. Pays 80% more.',price:200000,thr:11,vmax:116,vs:26,turn:.82,hold:2.2,float:1,tough:1.9,load:1.8,pt:'marlin',st:[4,5,3]},
 {id:'gulf',n:'Gulfstream G650',d:'The boss jet. Longer, faster and fancier than the Citation. Pays double.',price:450000,thr:20,vmax:195,vs:31,turn:.92,hold:2.1,float:0,tough:1.25,load:2,pt:'conch',st:[5,5,3]}];
/* in the hangar they line up by price */
const PORD=PLANES.map((_,i)=>i).filter(i=>!PLANES[i].duty).sort((a,b)=>PLANES[a].price-PLANES[b].price);
const PAINT=[{id:'biplane',n:'Barnstormer',a:[.80,.12,.10],b:[.97,.93,.80],c:[.12,.20,.42],p:0},{id:'cubyel',n:'Cub Yellow',a:[1,.76,.14],b:[.09,.15,.30],c:[.96,.95,.90],p:0},{id:'conch',n:'Conch White',a:[.97,.96,.93],b:[.11,.29,.70],c:[.42,.70,.95],p:0},{id:'reef',n:'Reef Teal',a:[.04,.6,.62],b:[1,.92,.74],p:800},{id:'coral',n:'Sunset Coral',a:[1,.4,.29],b:[1,.93,.78],p:800},{id:'mahi',n:'Mahi Green',a:[.36,.74,.18],b:[.02,.36,.66],p:1500},{id:'marlin',n:'Marlin Blue',a:[.03,.2,.52],b:[.55,.9,.95],p:1500},{id:'gold',n:'Diamond Shrimp Gold',a:[1,.74,.16],b:[1,.97,.86],c:[.55,.95,1],p:0,lock:1},
 {id:'warbird',n:'Warbird Silver',a:[.76,.79,.82],b:[.82,.11,.08],c:[1,.80,.10],p:0,only:'p51'}];
const UPG=[
 {id:'ice',n:'Bigger ice box',d:'Fish stay fresh longer',p:[1200,3500,8000]},
 {id:'eng',n:'Engine tune',d:'Climbs harder. Chrome exhaust, then a bigger prop',p:[1500,4000,9000]},
 {id:'tire',n:'Tundra tires',d:'Forgives hard landings. Fatter tires every time',p:[1000,3000,7000]},
 {id:'radar',n:'Weather radar',d:'See storms from farther out',p:[1200,3000,6500]},
 {id:'wick',n:'Lightning wicks',d:'Strikes do less damage. Whiskers on the wings',p:[1000,3000,7000]}];
const upg=id=>(SAVE.upg&&SAVE.upg[id])||0;

/* ===== the current flight's world ===== */
const RW={len:640,w:40,y:2.4};
let W=null;
/* job: {leg, dir (1 or -1), t0,t1, wx, fish, pay, mod, free, story} */
function setWorld(job){const g=LEGS[job.leg],d=job.dir||1,x=WX[job.wx||g.wx];
 const off=job.duty&&job.duty!=='island'?{seg:[[0,'coast'],[.045,'sea'],[.875,'coast']]}:{};/* rescues at sea go straight out over deep water */
 /* the jet needs room: chapter airfields get a long, wide runway */RW.len=job.chap?1500:640;RW.w=job.chap?56:40;
 W={...g,...off,open:!!off.seg,job,dir:d,i:job.leg,from:d>0?g.a:g.b,to:d>0?g.b:g.a,t0:job.t0??g.t0,t1:job.t1??g.t1,wxk:job.wx||g.wx,X:x,wind:[g.wind[0]*x.wm*d*(job.wm??1),g.wind[1]*x.wm*(job.wm??1)],gust:x.gust*(job.gm??1),L:job.L||g.L,snow:x.snow||0,rain:x.rain,cov:x.cov,deck:x.deck};
 /* crosswind on the runway, in knots, by where you land. it blows harder in rough weather */
 {const kt={isl:6,kw:6,mia:8,ilm:9,myr:11,mur:7,nj:13,mv:15,stl:9,ks:16,co:11,vail:12,sf:12,den:9,mso:8,tel:7,obx:10,wb:7,ctz:8,stj:6,ice:9,eng:8,par:7,grc:8,bda:8}[W.to]*({clear:.85,windy:1.1,storm:1.15,squall:1.05}[W.wxk]||1);W.cwk=job.quick?4:job.cw||Math.round(cl(kt,4,17));W.cw=W.cwk/1.944*(hs(W.i*3+(job.seed||1),8)<.5?-1:1);W.cwz=0;if(W.to==='ilm'&&!job.quick){W.cw=Math.abs(W.cw);W.cwz=W.cw*.364}/* at Wilmington it always blows down 35 */W.icy=!!W.snow&&(W.to==='co'||W.to==='vail'||W.to==='tel')}
 W.alp=[5,10,11,12,13].includes(W.i);W.tel=W.i===13;W.lakes=W.alp?makeLakes():[];
 W.float=seaplane();W.pads=[];W.ap=[{z:0,id:W.from},{z:-W.L,id:W.to}];for(const A of W.ap){A.dry=!!LAKE[A.id]||A.id==='ctz'||!!DRYAP[A.id];A.lake=W.float&&!!LAKE[A.id];A.wet=!A.dry||A.lake;A.nm=A.lake?LAKE[A.id]:PL[A.id].n}
 {const c=CYN[W.i];W.cyn=c?{...c,z:-W.L*c.f}:null}setPads()}
/* towns with no real water next to the runway. a seaplane uses the lake down the road instead */
const LAKE={ks:'Cheney Lake',co:'Evergreen Lake',vail:'Piney Lake',den:'Chatfield Lake',mso:'Seeley Lake',tel:'Trout Lake'},NOFLOAT=[4,5,13];
/* a deep canyon off to one side. it does not save any time, it is just worth seeing */
const CYN={10:{n:'Gore Canyon',f:.36,x:640,hl:640,H:250},11:{n:'Westwater Canyon',f:.44,x:-620,hl:900,H:190},12:{n:'Bighorn Canyon',f:.462,x:-660,hl:720,H:180}};
const cynX=Z=>W.cyn.x+80*Math.sin(Z/240)+22*Math.sin(Z/118+1);
/* how far from the middle of the canyon, or a big number if there is none here */
const cynD=(x,z)=>{const c=W.cyn;if(!c)return 1e9;const Z=az(z),o=Math.abs(Z-c.z)-c.hl;return o>330?1e9:Math.max(Math.abs(ax(x)-cynX(Z)),o)};
function cynH(h,X,Z){const c=W.cyn,o=Math.abs(Z-c.z)-c.hl;if(o>430)return h;const d=Math.abs(X-cynX(Z));if(d>560)return h;
 const k=sm(400,-60,o)*sm(520,190,d),rim=c.H+fbm(X*.006,Z*.006)*46;h=mix(h,Math.max(h,rim),k);
 const w=62+Math.max(0,h)*.13,j=(ns(X*.03,Z*.03)-.5)*22,t=cl((d+j*sm(26,60,d)-30)/w,0,1)*5,i=Math.floor(t),s=i>=5?1:(i+sm(.18,.82,t-i))/5;/* five ledges, floor to rim */
 return mix(h,mix(d<17?-2.2:mix(-2.2,3+d*.05,sm(17,30,d)),h,s),sm(430,250,o))}
/* reversed routes are the same land turned around */
const ax=x=>W.dir>0?x:-x,az=z=>W.dir>0?z:-W.L-z;
function biomeAt(z){z=az(z);const p=cl(-z/W.L,0,1),s=W.seg;let k=0;while(k<s.length-1&&p>=s[k+1][0])k++;
 const d=k?(p-s[k][0])*W.L:1e9;return d<600?[s[k-1][1],s[k][1],d/600]:[s[k][1],s[k][1],1]}
/* the Keys: a chain of islands with the highway running down it, reef on the ocean side */
const chain=z=>430+120*Math.sin(z/1100);
function keysLand(z){const f=-z/W.L;let l=ns(z*.0017+4,5.5);if(W.i===0)l*=1-sm(.4,.43,f)*(1-sm(.6,.63,f));return l}
const riverZ=x=>-W.L*W.river-220*Math.sin(x/620)-90*Math.sin(x/230);
/* the Carolina coast: a mainland harbor at Morehead City, then a ribbon of sand between the ocean and the sound */
const MHF=.37,MHX=300,bankX=z=>58+66*Math.sin(z/760)+24*Math.sin(z/310+2);
const banksMarsh=(x,z)=>{const X=ax(x),Z=az(z),f=-Z/W.L;return f<.24?X>420:f>.53&&X-bankX(Z)<-90};
function banksCol(c,x,z,h){const X=ax(x),Z=az(z),f=-Z/W.L,t=sm(.45,.53,f),o=X-bankX(Z);if(t<=0)return h>-.3&&h<.72&&X>420&&f<.24?[.45,.50,.17]:c;if(h>-.3&&h<.8&&o<-60)return[.47,.52,.20];const q=fbm(x*.021,z*.021);return mix3(c,mix3([.86,.79,.60],[.56,.60,.34],sm(.42,.62,q)*sm(1,2,h)),t*.92)}
function banksH(x,z){const f=-z/W.L,t=sm(.45,.53,f);let A=0,B=0;
 if(t<1){const n=sm(420,200,Math.abs(z+W.L*MHF)),c=mix(330+260*fbm(z*.0016,3)-130,MHX,n);if(x<=c)A=Math.min(3+fbm(x*.008,z*.008)*7*(1-n*.8),(c-x)*mix(.05,.16,n)+.3);else{const u=x-c,gap=sm(.70,.76,ns(z*.0021+8,2)),g=sm(.24,.18,f)*sm(0,50,u);A=u<330?mix(-3.4*sm(0,9,u),mix(-2.6,.6,sm(.47,.53,fbm(x*.0105,z*.0105))),g)-1.4*sm(280,330,u):u<500?mix(-3.2,3.6,sm(330,362,u)*(1-gap)*(1-sm(445,490,u)))-1.2*sm(470,500,u):Math.max(-16,-(u-500)*.045-3)}}
 if(t>0){const o=x-bankX(z),w=112+58*ns(z*.0019+3,6),e=w-Math.abs(o),cut=Math.max(sm(.60,.606,f)*sm(.625,.619,f),sm(.862,.872,f)*sm(.948,.936,f));
  if(e>0){const du=Math.exp(-Math.pow((o-w*.55)/24,2))*(3+4*ns(z*.012,4));B=Math.min(1.7+fbm(x*.011,z*.011)*3.4+du,e*.075+.25)}else B=o>0?Math.max(-16,e*.05-.4):Math.max(-3.4,e*.05-.3)+(1-sm(300,420,-e))*2.9*sm(.56,.62,fbm(x*.0085+9,z*.0085))*sm(20,60,-e);
  B=mix(B,-4.5,cut)}
 return t<=0?A:t>=1?B:mix(A,B,t)}
function bh(b,x,z){if(b==='atl')return -60;if(b==='ice'||b==='eng'||b==='fra'||b==='par'||b==='grc'||b==='bda')return euH(b,x,z);
 if(b==='keys'){const d=Math.abs(x-chain(z)),w=sm(.3,.55,keysLand(z))*330-100,e=(w-d)/70+(fbm(x*.007,z*.007)-.5)*2.9+1.5*sm(.60,.85,rdg(ns(x*.011+7,z*.0045)))*sm(1.9,.2,Math.abs((w-d)/70));
  let h=-3.2+7*sm(-1.4,1,e)-14*sm(300,1500,chain(z)-x-380)-6*sm(900,2600,x-chain(z));
  const m=fbm(x*.0034+31,z*.0034);h+=sm(.62,.74,m)*(x<250?7+Math.min(0,h+3)*-1:4.4);return Math.min(h,4.6)}
 if(b==='sea')return -22;
 if(b==='usvi'){const m=fbm(x*.0019+11,z*.0019+5),g=sm(.52,.60,m),side=sm(150,620,Math.abs(x));let h=-10+7.6*sm(.43,.52,m)+(fbm(x*.01,z*.01)-.5)*2.4;if(g>0)h=mix(h,2.2+sm(.55,.76,m)*(34+200*side)*(.5+.8*rdg(ns(x*.0046+3,z*.0046))),g);return h}
 if(b==='glades')return (fbm(x*.007,z*.007)-.42)*9;
 if(b==='city'){const c=820+90*Math.sin(z/600);{const q=Math.abs(x-canal(z));if(q<26&&W.i===1)return mix(-2.4,3,sm(10,24,q))}if(x>c){if(x>c+520&&x<c+820)return 2.6;return x>c+820?-9:-3.6}return 3}
 if(b==='coast'&&W.i===14)return banksH(x,z);
 if(b==='coast'){const c=330+260*fbm(z*.0016,3)-130;if(x>c&&(W.i===2||W.i>5&&W.i<9||W.i===15||W.i===17||W.i>20)){const u=x-c,gap=sm(.70,.76,ns(z*.0021+8,2));if(u<330){const m=fbm(x*.0105,z*.0105),cr=rdg(ns(x*.017+4,z*.017));return Math.min(mix(-2.6,.62,sm(.47,.53,m)*(1-sm(.86,.95,cr)))*sm(0,50,u)-.4*(1-sm(0,50,u)),.7)-1.9*sm(280,330,u)}return u<500?mix(-2.3,3.4,sm(330,362,u)*(1-gap)*(1-sm(445,490,u)))-1.2*sm(470,500,u):Math.max(-16,-(u-500)*.045-3)}return x>c?Math.max(-16,-(x-c)*.05-.5):Math.min(3+fbm(x*.008,z*.008)*9,(c-x)*.05+.4)}
 if(b==='piney')return 3+fbm(x*.0026,z*.0026)*7;
 if(b==='forest')return 3+fbm(x*.0022,z*.0022)*150*(.25+.75*sm(120,800,Math.abs(x)));
 if(b==='farm')return 3+fbm(x*.0024,z*.0024)*18;
 if(b==='plains')return 4+fbm(x*.0018,z*.0018)*9;
 if(b==='desert'){const n=fbm(x*.0017,z*.0017),m=fbm(x*.0017+40,z*.0017);return 5+n*14+(sm(.55,.585,m)*70+sm(.63,.655,m)*55)*sm(140,340,Math.abs(x))}
 if(b==='bay'){const n=fbm(x*.0011+3,z*.0011);return Math.min(240,(n-.46)*330*(.4+.6*sm(150,900,Math.abs(x)))+2)}
 if(b==='box')return alp(x,z,1.3,450,1250)*1.02-180;
 if(b==='mtn')return alp(x,z,1,200,1300);
 if(b==='rock')return alp(x,z,1.12,170,1150);
 if(b==='mont')return alp(x,z,1.05,300,1500);
 if(b==='front')return 5+fbm(x*.0018,z*.0018)*12+sm(500,1900,-x)*(alp(x,z,.9,0,1)-12);
 if(b==='range'){const m=fbm(x*.0021+40,z*.0021);return 6+fbm(x*.0016,z*.0016)*34+(sm(.60,.625,m)*48+sm(.66,.68,m)*40)*sm(260,520,Math.abs(x))+sm(900,2100,-x)*(alp(x,z,1.35,0,1)-12)}
 if(b==='foothill')return 4+Math.pow(fbm(x*.0022,z*.0022),2)*190*(.35+.65*sm(150,700,Math.abs(x)));
 return alp(x,z,1,200,1300)}
/* ===== the Rockies: warped ridgelines, so every range has its own shape and a few peaks tower over the rest ===== */
const canal=z=>-292+46*Math.sin(z/240)+18*Math.sin(z/95);
const rdg=v=>1-Math.abs(v*2-1);
function alp(x,z,k,v0,v1){const c=W.riv?rvx(z):-180*Math.sin(z/900),wx=x+(ns(x*.0013+5,z*.0013)-.5)*620,wz=z+(ns(x*.0013,z*.0013+8)-.5)*620,a=rdg(ns(wx*.00082+9,wz*.00082)*.72+ns(wx*.0019+3,wz*.0019)*.28),b=rdg(fbm(wx*.0026+17,wz*.0026)),e=rdg(ns(x*.0088,z*.0088+4)),pk=.34+1.25*Math.pow(ns(x*.00055+31,z*.00055),1.4);
 const H=11+fbm(x*.004,z*.004)*46+sm(v0,v1,Math.abs(x-c))*pk*k*(a*a*a*980+a*a*b*b*560+a*b*e*150+sm(.55,.85,rdg(ns(x*.021+2,z*.021)))*24*sm(.12,.4,a*b));return H>640?640+(H-640)*.35:H}
/* the river wanders down the valley and swings wide of the runways */
const rvx=z=>{const n=Math.max(sm(1900,1000,-z),sm(1900,1000,z+W.L+640));const m=mix(70*Math.sin(z/720)+105*Math.sin(z/275+1)+36*Math.sin(z/113)-30,-365+28*Math.sin(z/150),n);/* one big bend, out to the lodge and back */return mix(m,-482+22*Math.sin(z/210),Math.exp(-Math.pow((z+W.L*.80)/560,2)))};
/* lakes sit at their own height. g: 0 deep blue, 1 milky glacier turquoise */
function makeLakes(){const L=W.L,o=(x,f,rx,rz,lv,g)=>({x,z:-L*f,rx,rz,lv,g});if(W.i===10)return[o(-400,.285,110,130,78,.3),o(410,.50,140,210,78,.8),o(-430,.70,150,220,2,.15)];if(W.i===13)return[o(-330,.33,115,165,3,.35),o(520,.20,110,150,120,.5),o(390,.47,120,170,2,.2),o(ax(-430),.735,125,210,-169,.7)];if(W.i===12)return[o(-420,.215,170,250,2,.15),o(520,.285,120,160,150,.55),o(-900,.27,95,120,360,.05),o(430,.385,150,210,2,.3),o(620,.55,170,240,3,.1),o(470,.735,215,270,34,1),o(-482,.80,112,300,1.4,.45),o(1050,.67,140,180,210,.9)];const a=[];for(let k=0;k<16&&a.length<5;k++){const f=.1+.8*(k+hs(k,W.i))/16,b=biomeAt(az(-L*f))[0];if(b!=='mtn')continue;const s=hs(k,3)<.5?-1:1;a.push(o(s*(330+hs(k,5)*380),f,110+hs(k,6)*90,140+hs(k,7)*120,k%2?2:60+hs(k,8)*150,hs(k,9)))}return a}
const ridgeZ=(X,f)=>-W.L*f-110*Math.sin(X/420+f*9)-60*Math.sin(X/150);
const lakeD=(l,x,z)=>{const X=ax(x),Z=az(z);return Math.hypot((X-l.x)/l.rx,(Z-l.z)/l.rz)+(fbm(X*.008,Z*.008)-.5)*.5};
const lakeAt=(x,z,m=1.9)=>{if(!W.lakes.length)return null;const X=ax(x),Z=az(z);for(const l of W.lakes)if(((X-l.x)/l.rx)**2+((Z-l.z)/l.rz)**2<m)return l;return null};
/* Telluride: a mesa with the runway on top, a deep canyon on three sides, and a wall of mountain where the valley ends */
const tvx=Z=>-440+46*Math.sin(Z/310)+20*Math.sin(Z/97);
const seaAt=()=>W.tel?-999:0;
const gnd=(x,z)=>Math.max(seaAt(x,z),height(x,z));
function mesa(h,x,dz){const ox=Math.max(-238-x,x-900,0),oz=Math.max(dz-64,-RW.len-46-dz,0),T=RW.y-.2;let d=Math.hypot(ox,oz);if(d>0){const u=x+dz*.9,g=rdg(ns(u*.019,3.3)),g2=rdg(ns(u*.047+9,7.1));d=Math.max(.1,d+((ns(x*.022,dz*.022)-.5)*30+Math.pow(g,3)*30-g2*11)*sm(0,24,d));/* two ledges */d-=9*sm(12,15,d)*sm(27,19,d)+12*sm(40,46,d)*sm(66,54,d)}
 const top=T+sm(270,800,x)*(26+fbm(x*.006,dz*.006)*40),m=d<=0?top:d<48?mix(top,T-104,Math.pow(d/48,.72)):T-104-68*sm(48,215,d);if(d<120)h=Math.min(h,mix(T+sm(250,760,x)*640,h,sm(0,120,d)));return Math.max(h,m)}
/* San Francisco: a real strait under the Golden Gate, with a headland at each end for the deck to land on */
function ggH(h,X,Z){const u=Z+W.L*.925+(fbm(X*.004+9,Z*.002)-.5)*90,v=Math.abs(u),q=Math.abs(X+330+(fbm(Z*.006,X*.006+4)-.5)*60);
 if(v<520){const k=sm(330,455,v);h=mix(Math.min(h,-10),h,k)}
 const k=sm(300,90,q)*sm(350,440,v)*sm(820,560,v);return k>0?mix(h,Math.max(h,64+(fbm(X*.02,Z*.02)-.5)*8),k):h}
function height(x,z){const[a,b,t]=biomeAt(z),X=ax(x),Z=az(z);let h=a===b?bh(b,X,Z):mix(bh(a,X,Z),bh(b,X,Z),sm(0,1,t));
 /* hand-placed mountains: the wooded ridge under the Flatirons, and the big horn above the turquoise lake */
 if(W.i===12||W.i===10){const zc=-W.L*(W.i===12?.115:.07),u=(X+700)/210,v=(Z-zc)/340,q=u*u+v*v;if(q<6)h+=215*Math.exp(-q)*(1+.25*(ns(X*.02,Z*.02)-.5))}
 if(W.i===12){const u=X-930,v=Z+W.L*.752,d=Math.hypot(u,v);if(d<620){const an=Math.atan2(v,u),r=1-d/620;h=Math.max(h,34+Math.pow(r,1.25)*(690+130*rdg(ns(an*1.6+4,d*.004))-90*ns(an*4.5,d*.012)))}}
 if(W.tel){for(const s of[-1,1]){const d=Math.hypot(X+790,Z+W.L*.33+s*165);if(d<520)h=Math.max(h,16+Math.pow(1-d/520,1.2)*(s>0?690:640)*(1+.10*(rdg(ns(X*.012,Z*.012))-.5)))}
  const D=-Z-W.L-640;if(D>1500)h=Math.max(h,-172+sm(1950,2330,D)*(430+190*ns(X*.0032,4))+sm(2250,3600,D)*330*rdg(ns(X*.0016,Z*.0016)));
  if(Z<-W.L*.62-600&&D<1960){const d=Math.abs(x-tvx(Z));if(d<120)h=mix(-171,h,sm(20,120,d))}}
 if(W.hi){const a=W.passes[0][0],b=W.passes[W.passes.length-1][0],p=-Z/W.L;h+=W.hi*sm(a-.03,a+.03,p)*sm(b+.03,b-.03,p)}
 for(const l of W.lakes){const u=(X-l.x)/l.rx,v=(Z-l.z)/l.rz,q=u*u+v*v;if(q<6){const d=Math.sqrt(q)+(fbm(X*.008,Z*.008)-.5)*.5;h=d<1?l.lv-.25-(1-d)*(1-d*.3)*11:mix(l.lv+.7,h,sm(1,2.2,d))}}
 if(W.riv){const d=Math.abs(X-rvx(Z));if(d<360)h=mix(Math.min(h,.95+d*.011),h,sm(80,360,d))}
 if(W.river){const d=Math.abs(Z-riverZ(X));if(d<260)h=mix(-7,h,sm(150,260,d))}
 /* real passes: a whole ridge across the route, with a saddle to aim for and peaks on both sides of it */
 if(W.passes)for(const[f,H,sx,pad,xm]of W.passes){if(xm!=null&&X<xm)continue;const ms=xm!=null?sm(xm,xm+170,X):1;const hw=W.i===13?760:560,d=Math.abs(Z-ridgeZ(X,f));if(d<hw){const k=1-d/hw,rg=rdg(ns(X*.0042+f*50,Z*.0042)),lat=Math.abs(X-sx);h=Math.max(h,h*.35+ms*Math.pow(k,1.12)*(H+(110+330*rg+190*ns(X*.0021+f*31,3))*sm(70,520,lat))+26*(fbm(X*.012,Z*.012)-.5)*sm(0,.3,k))}if(pad){const e=Math.hypot(X-sx,Z-ridgeZ(sx,f));if(e<120)h=mix(H+12,h,sm(48,120,e))}}
 if(W.pass){const d=Math.abs(Z+W.L*W.pass+90*Math.sin(X/400));if(d<900)h=Math.max(h,sm(900,60,d)*(430+fbm(X*.004,Z*.004)*120+430*sm(90,700,Math.abs(X-60))))}
 if(W.cyn)h=cynH(h,X,Z);
 if(W.pads&&W.pads.length)h=padH(h,X,Z);
 if(W.to==='stj')h=tjH(h,x,z);
 if(W.i===11)h=ggH(h,X,Z);
 for(const A of W.ap){if(A.id==='stj')continue;const dz=z-A.z,out=Math.max(dz,-RW.len-dz);
  if(!(A.id==='tel'&&dz<0)&&out>0&&out<3600&&h>RW.y)h=Math.min(h,RW.y+Math.max(0,out-150)*.045+(W.passes?Math.max(0,out-650)*.62:0)+sm(150,480,Math.abs(x))*600);
  if(dz>520||dz<-(RW.len+500))continue;
  if(A.id==='tel'){h=mesa(h,x,dz);continue}
  const ox=Math.max(-90-x,x-(A.id==='ilm'?460:240),0),oz=Math.max(dz-150,-(RW.len+140)-dz,0),d=Math.hypot(ox,oz);h=mix(RW.y-.2,h,sm(0,300,d));
  if(A.id==='sph'){/* her own little basin for the boat */const q=Math.max(Math.abs(x-163)-12,Math.abs(dz-24)-20);if(q<6)h=mix(-4,h,sm(0,6,q))}
  if(!A.wet)continue;
  if(A.lake){/* a real lake: a crooked shoreline, wide in the middle */const v=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(dz+355)/470,3))),E=(ns(dz*.012,A.z*.001+4)-.25)*46*sm(45,130,Math.abs(dz+30))*v,wd=Math.max(x+93-E,-(x+145)-46-v*(60+110*ns(dz*.0062,8+A.z*.001)),Math.abs(dz+355)-448+(ns(x*.03,3)-.5)*40);if(wd<30)h=mix(-7,h,sm(0,30,wd));continue}
  const wx=A.id==='obx'?Math.abs(x+190)-93:Math.abs(x+145)-48,wz=Math.max(dz-90,-(RW.len+160)-dz),wd=Math.max(wx,wz);if(wd<30)h=mix(-6,h,sm(0,30,wd))}
 return h}
const onRunway=(x,z)=>W.ap.find(A=>!A.lake&&A.id!=='stj'&&Math.abs(x)<(A.id==='ctz'?15:RW.w/2+2)&&z<A.z+24&&z>A.z-RW.len-24)||onX2(x,z);
const nearAp=(x,z)=>W.ap.some(A=>A.lake?x>-112&&x<-14&&z<A.z+90&&z>A.z-90||x>-150&&x<240&&z<A.z+70&&z>A.z-70&&x<20:x>-230&&x<(A.id==='ilm'?480:250)&&z<A.z+(A.id==='tel'?70:180)&&z>A.z-(RW.len+(A.id==='tel'?60:200))||A.id==='ilm'&&!A.lake&&x>400&&x<1600&&Math.abs(z-A.z+233-(x-420)*.363)<75);/* keep the way in to 35 clear */
const inCorridor=(x,z)=>W.ap.some(A=>Math.abs(x)<230&&z<A.z+1900&&z>A.z-RW.len-1500);

/* ===== light for any time of day ===== */
const TK=[
 {top:[.012,.028,.085],hor:[.05,.10,.20],sc:[.30,.38,.60],amb:.56,el:.5,n:1},
 {top:[.27,.42,.70],hor:[1,.74,.58],sc:[1,.70,.48],amb:.80,el:.17,n:.12},
 {top:[.09,.38,.78],hor:[.70,.88,.95],sc:[1,.95,.84],amb:1,el:.78,n:0},
 {top:[.15,.38,.72],hor:[1,.80,.54],sc:[1,.76,.44],amb:.92,el:.27,n:0},
 {top:[.13,.14,.38],hor:[1,.45,.30],sc:[1,.42,.24],amb:.80,el:.055,n:.6},
 {top:[.012,.028,.085],hor:[.05,.10,.20],sc:[.30,.38,.60],amb:.56,el:.5,n:1}];
function skyAt(t,above){t=cl(t,0,5);const i=Math.min(4,Math.floor(t)),f=t-i,A=TK[i],B=TK[i+1];
 let top=mix3(A.top,B.top,f),hor=mix3(A.hor,B.hor,f),sc=mix3(A.sc,B.sc,f),amb=mix(A.amb,B.amb,f),n=mix(A.n,B.n,f),el=mix(A.el,B.el,f),az_=W.dir>0?-.35:.4,moon=0;
 if(i===4){if(f<.5){el=mix(.055,-.1,f*2);sc=B.sc.map((_,k)=>TK[4].sc[k]*(1-f*2))}else{moon=1;sc=TK[5].sc.map(v=>v*(f-.5)*2)}}
 if(i===0){if(f<.5){moon=1;sc=TK[0].sc.map(v=>v*(1-f*2))}else{el=mix(-.05,.17,f*2-1);sc=TK[1].sc.map(v=>v*(f*2-1))}}
 if(moon){el=.55;az_=-az_*1.6}
 const du=W.job&&(W.job.duty||spoutJob(W.job))&&W.X.wild!==0,g=(du?Math.max(.74,W.X.gray):W.X.gray)*(1-above),l=.25+.75*amb;if(du){/* rescue weather: navy overhead, steel on the horizon, not flat gray */const k=.45+.55*(1-n)*sm(.5,.95,amb),b=1+above*.85;top=[.050*k*b,.072*k*b,.108*k*b];hor=[.315*k*b,.405*k*b,.445*k*b];const y=(sc[0]+sc[1]+sc[2])/3;sc=[y*.115*b,y*.135*b,y*.165*b];return{top,hor,sc,amb:mix(.44,.80,k)*(1+above*.16),n:Math.max(n,.12),sun:nrm([Math.sin(az_),el,-Math.cos(az_)]),moon}}top=mix3(top,[.36*l,.42*l,.50*l],g*.85);hor=mix3(hor,[.62*l,.67*l,.72*l],g*.85);sc=sc.map(v=>v*(1-g*.8));
 return{top,hor,sc,amb,n,sun:nrm([Math.sin(az_),el,-Math.cos(az_)]),moon}}

const paintOf=p=>p.pnt||PAINT.find(q=>q.id===(SAVE.paint[p.id]||p.pt||'conch'))||PAINT[0];

/* ===== solid things. anything built while this list is open adds itself: center, half width, half depth, top, turn, what it is ===== */
let OB=null;const hit=(x,z,hw,hd,top,ry=0,k='building',bot)=>{if(OB&&(x||z))OB.push({x,z,hw,hd,top,bot,c:Math.cos(ry),s:Math.sin(ry),k,r:Math.hypot(hw,hd)})};
