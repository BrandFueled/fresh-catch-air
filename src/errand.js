/* ===== errands for Mama G. short ones, all around Wilmington. she keeps finding more ===== */
Object.assign(STOP,Object.fromEntries(Object.entries({
 mg1:{n:'Casserole for Dwayne',go:"Dwayne's skiff",wet:1,sc:'skiff',yes:'He says it is perfect. He has not opened it'},
 mg2:{n:'Casserole for the surfers',go:'Surfers',wet:1,sc:'surf',yes:'Gone in nine seconds. No forks'},
 mg3:{n:'The good casserole for JimDawg',go:"JimDawg's truck",sc:'trk',yes:'He cried a little. He said it was allergies'},
 mg4:{n:'Ice for the party boat',go:'Party boat',wet:1,sc:'party',yes:'The whole boat sang happy birthday to the ice'},
 mg5:{n:'Balloons for the party',go:'Birthday party',sc:'fair',yes:'Most of them are still attached'},
 mg6:{n:'Candles. She forgot the candles',go:'The cake table',sc:'wed',yes:'Sixty-one candles. Somebody call the fire department'},
 mg7:{n:'Sweaters for the charter boat',go:'Charter boat',wet:1,sc:'cc',yes:'It is 88 degrees. They put them on anyway'},
 mg8:{n:'A scarf for the kayakers',go:'Kayakers',wet:1,sc:'kayak',yes:'One scarf, five kayakers. They will work it out'},
 mg9:{n:'Mittens for the campers',go:'Campers',sc:'camp',yes:'They did not ask questions. Nobody does'},
 mga:{n:'Tater salad for the church picnic',go:'Church picnic',sc:'fair',yes:'Somebody said amen before it landed'},
 mgb:{n:'Sweet tea for the sailors',go:'Lost sailors',wet:1,sc:'sail',yes:'They are still lost, but they are happy'},
 mgc:{n:'Paper plates. The nice ones',go:'Picnic tables',sc:'wed',yes:'Too nice to use. She will be proud'},
 mgd:{n:'Birthday card for the yacht folks',go:'Yacht folks',wet:1,sc:'yacht',yes:'There was a five dollar bill in it. They are touched'},
 mge:{n:'Biscuits for the road crew',go:'Road crew',sc:'trk',yes:'Work has stopped. Nobody is sorry'},
 mgf:{n:"Matt's jacket. He left it again",go:'Fish camp',sc:'camp',yes:'He says he was not cold. He is wearing it'}
 }).map(([k,v])=>[k,{at:'mamag',...v}])));
const ERR={
 cass:{n:'Casserole run',b:'Drop three casseroles around town, then bring the dishes home to Wilmington',pay:850,st:[[.23,'mg1'],[.41,'mg2'],[.58,'mg3']],say:["I made three casseroles and I need them delivered while they're hot. Don't you dare eat one.","Dwayne looked thin at the store. JimDawg did not, but he'll be upset if he doesn't get one."]},
 bday:{n:'Birthday emergency',b:'Get the ice, the balloons and the candles to a birthday party',pay:900,st:[[.23,'mg4'],[.41,'mg5'],[.58,'mg6']],say:["It's a surprise party and I am already late, so fly like you mean it.","I remembered the cake. I remembered the balloons. Honey, I forgot the candles."]},
 cold:{n:'It might get cold',b:'Hand out sweaters, a scarf and mittens. It is 88 degrees',pay:800,st:[[.23,'mg7'],[.41,'mg8'],[.58,'mg9']],say:["The news said there might be a breeze tonight. Take these. Take all of these.","I don't care what the thermometer says. People need sleeves."]},
 pic:{n:'Church picnic',b:'Tater salad, sweet tea and paper plates for the church picnic',pay:850,st:[[.23,'mgb'],[.41,'mga'],[.58,'mgc']],say:["If Linda's tater salad gets there before mine, I will never hear the end of it.","Keep it level. That's four hours of potatoes you're holding."]},
 odds:{n:'Odds and ends',b:"A birthday card, some biscuits and Matt's jacket",pay:900,st:[[.23,'mgd'],[.41,'mge'],[.58,'mgf']],say:["It's just a few little things. I wrote a list. The list is two pages.","Your brother left his jacket here again. I'm starting to think he does it on purpose."]}};
const EORD=Object.keys(ERR),errNow=()=>EORD[(SAVE.mgN||0)%EORD.length];
const errJob=()=>{const k=errNow(),E=ERR[k],n=SAVE.mgN||0,sky=[[2,2.5],[2.7,3.3],[1,1.6],[3.3,3.9]][n%4];return{leg:15,dir:1,er:k,to:'mamag',fish:'mutton',lb:0,mod:'',seed:rnd(99),pay:E.pay,wx:['clear','clear','squall'][n%3],t0:sky[0],t1:sky[1],rev:0}};
const errRow=()=>`<button class="row_ sm" data-er="1"><i>👑</i><span class="mid"><b>Errands for Mama G</b><small>${ERR[errNow()].n}. Around Wilmington, three drops</small></span><strong>${money(payOf(errJob()))}</strong></button>`;
PEOPLE.mamag.ok.push("You got all of it? Every bit? I'm telling the whole street.","Come inside. I made you a plate. I made you two plates.","That was so nice of you. Now, while you're here.");
HOST.wb={n:'Mama G',sub:"Mama G's Porch",at:"Mama G's Porch",look:'mamag',wall:[.98,.97,.92],roof:[.34,.52,.56],aw:[.94,.54,.50],say:["Did you eat?"]};
LOOK.mamag={shirt:[.93,.52,.54],print:[1,.90,.80],pants:[.95,.93,.88],hair:[.58,.38,.21],long:1,skin:[.93,.74,.62],apron:[.98,.96,.90]};
/* a little beach town: cottages on stilts, palms, and the fishing pier up the shore */
function beachTown(M,L,y,z,spot){for(let k=0;k<16;k++)stilt(M,176+(k%2)*31+hs(k,2)*5,y-.3,z-150-Math.floor(k/2)*42,BCH[(k*3)%7],[[.42,.44,.46],[.34,.52,.56]][k%2],-1.57+(hs(k,1)-.5)*.3);for(let k=0;k<9;k++)palm(M,150+hs(k,1)*20,y,z-110-k*48,.95);spot(236,-470,'Sea Oats Snack Bar',[.98,.90,.66],[.90,.44,.34],20)}
LMK.push({id:'wbpier',leg:15,f:.16,x:240,n:'The fishing pier',e:'🎣',fact:'Everybody out there caught one bigger than yours yesterday.',b(M,x,y,z){const D=W.dir;let X=x;for(let k=0;k<70&&height(X,z)>-.6;k++)X+=6*D;const w=[.62,.50,.36];M.box(X+D*52,4.4,z,130,.5,6,w);for(let q=-10;q<116;q+=9)for(const s of[-1,1])M.cone(X+D*q,-6,z+s*2.5,.32,.32,11,6,[.44,.34,.25]);for(let q=-8;q<114;q+=6)for(const s of[-1,1])M.bar([X+D*q,4.9,z+s*2.9],[X+D*(q+6),6,z+s*2.9],.06,[.9,.88,.82]);M.box(X+D*112,4.4,z,16,.5,16,w);house(M,X-D*8,4.8,z,16,11,5,[.62,.80,.84],[.90,.44,.34]);hit(X+D*52,z,65,3.4,5.6,0,'building')}},
 {id:'ncship2',leg:15,f:.925,x:560,n:'Battleship North Carolina',e:'⚓',fact:'She earned 15 battle stars in World War II, then retired to Wilmington.',b(M,x,y,z){LMK.find(l=>l.id==='ncship').b(M,x,y,z)},shift:1});
BIGHIT.ncship2=BIGHIT.ncship;
for(const k of['lor','peach','sunny','rita','moon'])if(LOOK[k])LOOK[k].long=1;
