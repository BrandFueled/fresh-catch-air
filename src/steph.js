/* ===== Steph's Plants and Zodiac, Key West. her own strip, a greenhouse, and the dive boat Got Plants?
   ten plant runs that open after Telluride. every one is two stops: let one go on the way, land with the other ===== */
PL.sph={n:'Key West',s:"Steph's strip",alt:0};APT.sph={rw:'07'};
LOOK.steph={shirt:[.12,.66,.68],pants:[.96,.93,.86],hair:[.40,.23,.11],long:1,skin:[.88,.66,.50],smile:1,mermaid:1,maidTee:1,flippers:[1,.78,.06],shoe:[.80,.45,.35],tall:.96,wide:.92};
HOST.sph={n:'Steph',sub:"Steph's Plants and Zodiac",at:"Steph's Plants and Zodiac",look:'steph',wall:[.99,.90,.84],roof:[.16,.55,.55],aw:[.30,.68,.42],say:["Hi! Watch the ferns."]};
RIDERS.steph.look='steph';
PEOPLE.donny={n:'Donny',at:'ctz',e:'🦌',ok:["WELL LOOK AT THAT. Fish AND it ain't even my birthday.","Smoothest thing I seen since Gerald walked by. Don't tell Gerald.","You put her down between my pines. I'm proud of you and a little scared."],bad:["You trimmed two trees on the way in. They had it comin'."]};
/* what waits on the way down. at:'' so ordinary flights never draw them */
for(const[k,v]of Object.entries({
 spmg:{n:'A peace lily for Mama G, Wilmington',go:"Mama G's",sc:'wed',yes:'She already named it. It is Harold'},
 spgp:{n:"Lobster bags for Got Plants?",go:'Got Plants?',wet:1,sc:'gotplants',yes:'Six lobsters aboard. Her personal best'},
 spturt:{n:'Sea grape for the turtle rescue',go:'Turtle rescue',wet:1,sc:'dive',yes:'The turtle is sitting under it already'},
 spant:{n:'A fern for Anthony',go:'Anthony',sc:'camp',yes:'He hung it high. The goats are studying it'},
 splor:{n:'A lemon tree for Miss Loretta',go:'Miss Loretta',sc:'fair',yes:'She says the sweet tea has been waiting'},
 spjim:{n:'A bonsai for JimDawg',go:'JimDawg',sc:'trk',yes:'He has never been so gentle with anything'},
 spmatt:{n:"Mint for Matt Best's porch",go:'Matt Best',sc:'wed',yes:'Mojitos at six. You are invited'},
 spclass:{n:"Snorkels for Steph's class",go:'Field trip boat',wet:1,sc:'dive',yes:'Twenty kids just cheered. Loudly'},
 spearl:{n:'Sunflowers for Earl',go:'Earl',sc:'comb',yes:'He stopped the combine. That never happens'},
 spbday:{n:'Party balloons for Got Plants?',go:'Got Plants?',wet:1,sc:'gotplants',yes:'The party is officially on the water'}
}))STOP[k]={at:'',...v};
const ARIES_END='Steph says the stars said you would pull it off.';
const PLANT={
 21:{b:'ctz',L:21000,pay:8200,to:'donny',drop:['spmg',.73],fish:'yellowtail',
  seg:[[0,'keys'],[.2,'sea'],[.44,'coast'],[.84,'piney']],t:'A lily for Mama G',
  task:'Drop a peace lily to Mama G in Wilmington, then take Donny his fish in Clinton',
  say:"Hi! I'm so glad you're here. Mama G is a Gemini, so she gets one lily and two opinions about it. Donny just wants fish."},
 22:{b:'mia',L:7600,pay:8600,to:'johnny',drop:['spgp',.24],fish:'mahi',seg:[[0,'keys'],[.3,'glades'],[.66,'city']],t:'Money tree for Johnny',
  task:'Drop lobster bags to Got Plants?, then get Johnny his money tree in Miami',
  say:"We're diving for lobster today, so drop me the bags on your way. Then Johnny wants a money tree. Of course he does."},
 23:{b:'stj',L:16000,pay:9800,to:'thomas',drop:['spturt',.3],fish:'grouper',seg:[[0,'keys'],[.1,'sea'],[.56,'usvi']],t:'A hibiscus for Thomas',
  task:'Drop sea grape to the turtle rescue, then take Thomas a hibiscus in St. John',
  say:"Thomas asked for a flower that matches his vibe. The turtle people need a sea grape. Be gentle, the hibiscus gets airsick.",
  meet:["Duuude, is that a hibiscus? From the plant lady? I've heard legends.","Okay it's going by the hammock. It's gonna have the best life of any of us."]},
 24:{b:'myr',L:18000,pay:10200,to:'lobkyle',drop:['spant',.5],fish:'lobster',seg:[[0,'keys'],[.2,'sea'],[.44,'coast']],t:'Flytrap for Lobster Kyle',
  task:'Drop a fern to Anthony, then take Lobster Kyle a Venus flytrap in Myrtle Beach',
  say:"Lobster Kyle wants a plant that eats things. My students voted yes, fourteen to two. Anthony gets a nice calm fern."},
 25:{b:'nj',L:22000,pay:11400,to:'stephp',drop:['splor',.56],fish:'sword',seg:[[0,'keys'],[.15,'sea'],[.34,'coast'],[.66,'sea'],[.82,'coast']],t:'An orchid for my parents',
  task:"Drop a lemon tree to Miss Loretta, then take an orchid to Steph's parents",
  say:"This orchid is for my parents, so no barrel rolls. I mean it. Fine, one. No, none."},
 26:{b:'ilm',L:20000,pay:11800,to:'mamag',drop:['spjim',.55],fish:'mutton',seg:[[0,'keys'],[.2,'sea'],[.46,'coast']],t:'Tomatoes for Mama G',
  task:'Drop a bonsai to JimDawg, then land in Wilmington with tomato plants for Mama G',
  say:"Libra means you like things balanced. Good, because you've got twelve tomato plants and a very small tree."},
 27:{b:'ctz',L:21000,pay:12200,to:'donny',drop:['spmatt',.72],fish:'mutton',seg:[[0,'keys'],[.2,'sea'],[.44,'coast'],[.84,'piney']],t:'A corn plant. A real one',
  task:'Drop mint to Matt Best, then take Donny an actual corn plant in Clinton',
  say:"Donny said he needs corn. I teach, so I asked a follow-up question, and here we are. He's a Virgo. He'll read the care card."},
 28:{b:'stj',L:16000,pay:12600,to:'thomas',drop:['spclass',.3],fish:'grouper',seg:[[0,'keys'],[.1,'sea'],[.56,'usvi']],t:'Field trip to St. John',
  task:'Drop snorkels to the class field trip, then take Thomas a night blooming cactus',
  say:"My class is out on a boat and forgot the snorkels. If you fly smooth I'm using you as the good example on Monday.",
  meet:["Bro, a bunch of kids waved at you. You're famous now. Sorry, it's a lot.","A cactus that blooms at night. Dude. That's a plant with a schedule like mine."]},
 29:{b:'co',L:26000,pay:13600,to:'kyle',drop:['spearl',.66],fish:'hogfish',seg:[[0,'keys'],[.1,'sea'],[.22,'forest'],[.45,'farm'],[.6,'plains'],[.8,'foothill'],[.9,'mtn']],t:'A cactus Kyle cannot kill',
  task:'Drop sunflowers to Earl in Kansas, then take Kyle a cactus in Golden',
  say:"Kyle's an Aries like me, so he'll say he doesn't need instructions. That's why it's a cactus."},
 30:{b:'isl',L:6800,pay:15000,to:'bobp',drop:['spbday',.34],fish:'kingfish',seg:[[0,'keys']],t:'Aries birthday party',
  task:'Drop balloons to Got Plants?, then land the birthday palm at the Shrimp Shack',
  say:"It's Aries season and the Shack is throwing a party. My students made the card. You're carrying the palm, so no pressure. Some pressure."}};
for(const[i,P]of Object.entries(PLANT)){LEGS[i]={a:'sph',b:P.b,L:P.L,fish:P.fish,pay:P.pay,seg:P.seg,st:[[P.drop[1],P.drop[0]]],wind:[4,1],t0:[2,2.7,1.8,3,1.9,2.4,1.2,2.1,2.3,3.4][i-21],t1:[2.9,3.5,2.7,3.8,2.8,3.3,2,2.9,3.2,3.9][i-21],wx:['clear','squall','clear','clear','overcast','clear','clear','squall','clear','clear'][i-21],brief:P.task};ORD.push(+i)}
NOFLOAT.push(21,27);
ATC.approach.sph=['Key West. Look for the greenhouse and the little boat.'];
/* ----- what you carry: a plant in a pot ----- */
function plantMesh(){if(meshes.plant)return;const M=MB();M.cone(0,0,0,.14,.2,.26,10,[.80,.40,.24]);M.cone(0,.25,0,.21,.21,.05,10,[.70,.32,.20]);for(let k=0;k<9;k++){const a=k*2.4,h=.42+hs(k,3)*.3;M.bar([0,.28,0],[Math.cos(a)*.14,h,Math.sin(a)*.14],.014,[.20,.42,.18]);M.blob(Math.cos(a)*.18,h+.02,Math.sin(a)*.18,.11,.04,.08,k%2?[.18,.55,.24]:[.30,.66,.28],7,4,0,0)}M.blob(0,.72,0,.07,.06,.07,[1,.42,.55],7,5,0,0);meshes.plant=mesh(M.o)}
/* ----- Got Plants? her little dive boat. bow to -z ----- */
function gotPlants(M,x=0,y=0,z=0){const N=MB();hullM(N,9,3,[.98,.97,.93],[.10,.62,.64]);N.box(0,2.1,.9,1.7,1.6,2.2,[.99,.96,.90]);N.box(0,2.9,-.25,1.72,.6,.1,[.10,.16,.22],13);for(const s of[-1,1])N.bar([s*.9,2,2.4],[s*.9,4.2,2.4],.07,[.85,.87,.9]);N.box(0,4.2,1.4,2.4,.12,2.8,[.20,.55,.40]);
 /* dive flag, tanks and a few plants along for the ride */N.bar([0,4.3,2.6],[0,7,2.6],.06,[.9,.9,.9]);N.box(0,5.7,3.35,.08,1.1,1.5,[.86,.08,.10]);N.quad([.06,6.8,2.65],[.06,6.55,2.65],[.06,5.75,4.05],[.06,6.0,4.05],[1,1,1]);N.quad([-.06,6.0,4.05],[-.06,5.75,4.05],[-.06,6.55,2.65],[-.06,6.8,2.65],[1,1,1]);
 for(let k=0;k<3;k++)N.cone(-.8+k*.4,2.1,3.3,.17,.17,.8,8,[1,.78,.1]);for(let k=0;k<4;k++){N.cone(-.9+k*.6,2.1,-2.2,.2,.26,.35,8,[.80,.40,.24]);N.blob(-.9+k*.6,2.7,-2.2,.3,.32,.3,[.22,.56,.26],7,5,0,.3)}
 for(const s of[-1,1])txt(N,'GOT PLANTS?',[s*1.56,1.35,.3],[0,0,-s],[0,1,0],.52,[.06,.30,.36],0,1.1);
 const o=N.o;for(let i=0;i<o.length;i+=10){o[i]+=x;o[i+1]+=y;o[i+2]+=z}M.o.push(...o);return M}
SCB.gotplants=M=>gotPlants(M);FLOAT.gotplants=[['sc_gotplants',0,0,.5,1.5]];
/* ----- the greenhouse and the dock out back. z is the near end of the runway ----- */
const SPB={x:158,dz:22};
function buildStephs(M,z,y,L){const fr=[.96,.97,.96],gl_=[.62,.86,.84],X=133,Z=z+46;
 M.box(X,y-1,Z,11,1.08,15,[.62,.56,.48]);for(const s of[-1,1])for(let k=0;k<=4;k++)M.bar([X+s*5,y,Z-7+k*3.5],[X+s*5,y+3.4,Z-7+k*3.5],.09,fr);
 for(let k=0;k<=4;k++){const q=Z-7+k*3.5;M.bar([X-5,y+3.4,q],[X,y+5.6,q],.09,fr);M.bar([X+5,y+3.4,q],[X,y+5.6,q],.09,fr)}
 for(const s of[-1,1]){M.bar([X+s*5,y+3.4,Z-7],[X+s*5,y+3.4,Z+7],.1,fr);M.box(X+s*5,y,Z,.14,.9,14,gl_)}M.bar([X,y+5.6,Z-7],[X,y+5.6,Z+7],.12,fr);
 /* benches full of green, a few of them blooming */
 for(const s of[-1,1])for(let k=0;k<9;k++){const q=Z-6+k*1.5,a=X+s*3.4;M.box(a,y,q,1.1,.9,1,[.55,.40,.26]);M.cone(a,y+.9,q,.25,.34,.45,8,[.80,.40,.24]);M.blob(a,y+1.65,q,.55,.5+hs(k,s+3)*.4,.55,[.18+hs(k,2)*.14,.52,.24],7,5,0,.4);if(hs(k,s+9)<.5)M.blob(a,y+2.2,q,.16,.14,.16,pick3(k*.3+s,[[1,.42,.55],[1,.80,.20],[.75,.45,.90]]),6,4,0,0)}
 txt(M,'GREENHOUSE',[X,y+4,Z-7.2],[-1,0,0],[0,1,0],.8,[.10,.35,.22]);
 /* out front: pots, a chalkboard with today's signs */
 for(let k=0;k<12;k++){const a=103+k*1.7+(k>5?9:0),q=z+29.5+(k%2)*.8;M.cone(a,y,q,.35,.5,.7,8,[.80,.40,.24]);M.blob(a,y+1.1,q,.7,.6,.7,[.20,.54,.26],7,5,0,.45)}
 M.box(120,y,z+22,2.6,2.6,.15,[.10,.14,.16]);M.box(120,y,z+22.1,2.9,2.8,.1,[.55,.38,.24]);['TODAY','ARIES  GO','LIBRA  RELAX','GEMINI  YES'].forEach((t,i)=>txt(M,t,[120,y+2.25-i*.56,z+21.9],[-1,0,0],[0,1,0],.24,i?[1,.96,.85]:[1,.78,.3]));
 /* dock and boat */
 const D=z+SPB.dz;for(let k=0;k<9;k++)M.box(142+k*1.9,y-.25,D,1.8,.25,3.4,[.66,.50,.32]);for(let k=0;k<9;k+=2)for(const s of[-1,1])M.cone(142+k*1.9,y-6,D+s*1.7,.22,.22,6.6,6,[.45,.33,.22]);
 gotPlants(M,SPB.x+4,.1,D+6);for(const[a,b]of[[124,58],[150,56],[174,48],[176,-2]])palm(M,a,y,z+b,1.1);
 L.push({x:SPB.x+4,y:14,z:D+6,t:'Got Plants?',ap:1})}
