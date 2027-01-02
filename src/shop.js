/* ===== the hangar store, split into aisles so there is not so much to look at at once ===== */
let aisle='planes';
const AISLES=[['planes','✈️','Planes'],['shop','🔧','Upgrades'],['crew','🐶','Cockpit'],['radio','📻','Jukebox'],['dock','🏝️','Dock']];
const kit=()=>SAVE.kit||(SAVE.kit={own:[],off:{}});
const kitHas=id=>kit().own.includes(id),kitOn=id=>kitHas(id)&&!kit().off[id];
const tile=(attr,icon,name,note,tag,on,dis)=>`<button class="tile ${on?'on':''}" ${attr} ${dis?'disabled':''}><i>${icon}</i><b>${name}</b><small>${note}</small><strong>${tag}</strong></button>`;
const kitTile=k=>{const has=kitHas(k.id),on=kitOn(k.id);return tile(`data-kit="${k.id}"`,k.i,k.n,k.d,has?(on?'On':'Off'):money(k.p),on,!has&&SAVE.cash<k.p)};
const KIT=[
 {id:'dog',i:'🐶',n:'Dog copilot',d:'Biscuit. Head out the window. Kyle is not a dog person.',p:4000},
 {id:'hat',i:'🏴‍☠️',n:'Pirate hat',d:'For Matt. Arr.',p:1500,m:1},
 {id:'patch',i:'👁️',n:'Eye patch',d:'For Matt. Depth perception not included.',p:800,m:1},
 {id:'glass',i:'🍸',n:'Nice vodka glass',d:'For Matt. On the ground only, officially.',p:1200,m:1},
 {id:'khaki',i:'👖',n:'New khakis',d:'His current pair has a history.',p:900,m:1}];
const shopRows=()=>{const pv=shopI(),p=PLANES[pv],mine=SAVE.own.includes(p.id);return`<p class="fine">For the <b>${p.n}</b>. Pick a different plane in the Planes aisle.</p>
 ${mine?`<h3>Paint</h3><div class="paint">${PAINT.filter(c=>(!c.lock||SAVE.dia)&&(!c.only||c.only===p.id)).map(c=>{const own=!c.p||SAVE.paints.includes(c.id),hx=v=>'rgb('+v.map(q=>Math.round(q*255)).join()+')';return`<button data-paint="${c.id}" class="${paintOf(p).id===c.id?'sel':''}" ${!own&&SAVE.cash<c.p?'disabled':''}><i style="background:linear-gradient(160deg,${hx(c.a)} 62%,${hx(c.b)} 62%)"></i>${c.n}<small>${own?'':money(c.p)}</small></button>`}).join('')}</div>`:''}
 <h3>Upgrades</h3>${UPG.filter(u=>u.id!=='ice'&&u.id!=='radar').map(u=>{const l=upg(u.id),c=u.p[l];return`<button class="row_" data-upg="${u.id}" ${c==null||SAVE.cash<c?'disabled':''}><span class="mid"><b>${u.n}</b><small>${u.d}</small><span class="pips">${[0,1,2].map(k=>`<i class="${k<l?'on':''}"></i>`).join('')}</span></span><strong>${c==null?'Maxed':money(c)}</strong></button>`}).join('')}
 <h3>Tail number</h3><p class="fine">Your own letters on every plane you own. ${SAVE.tailOwn?'Change it whenever you like.':money(500)+' once, then change it free.'}</p><div class="tail"><input id="tailIn" maxlength="6" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="N1MATT" value="${SAVE.tail||''}"><button data-tail="1" ${!SAVE.tailOwn&&SAVE.cash<500?'disabled':''}>Paint it</button></div>`};
const crewRows=()=>`<h3>Crew and outfits</h3><div class="tiles">${KIT.map(kitTile).join('')}</div>
 <h3>Cockpit</h3><p class="fine">One thing hangs, two sit on the dash.</p><div class="tiles">${TOYS.map(t=>{const has=toyHas(t),on=has&&toyOn(t);return tile(`data-toy="${t.id}"`,t.slot==='hang'?'🪝':'🎲',t.n,t.d,has?(on?'On':'Put up'):t.earn?'Earn it':money(t.p),on,!has&&(t.earn||SAVE.cash<t.p))}).join('')}</div>`;

/* ----- the jukebox: buy it once, then any song, anywhere you fly or float ----- */
/* the three boat songs are not in here on purpose: they belong to Thomas's missions. an old pick of one falls back to the radio */
const SONGS=[['horizon','Golden Horizon'],['dusk','Scattered Clouds at Sunset'],['water1','Island reggae'],['water2','Island reggae, side two'],['west','Out West'],['summit','Summit'],['mountain','Mountain town'],['storm','Storm front'],['above','Above the clouds'],['cgtheme','Covenant']];
const JUKE_P=2500;
const jukeKey=()=>SAVE.jukeOwn&&SAVE.juke&&SONGS.some(s=>s[0]===SAVE.juke)?SAVE.juke:'';
const radioRows=()=>!SAVE.jukeOwn?`<h3>Jukebox</h3><p class="fine">Pick the song you fly to, instead of the radio picking for you.</p><div class="tiles one">${tile('data-juke="buy"','📻','Buy the jukebox','All your songs, one purchase',money(JUKE_P),0,SAVE.cash<JUKE_P)}</div>`:
 `<h3>Now playing</h3><p class="fine">Tap a song to hear it. It plays on every flight and boat ride until you pick Radio.</p><button class="row_ ${jukeKey()?'':'on'}" data-juke="off"><span class="mid"><b>Radio</b><small>The usual mix for wherever you are</small></span><strong>${jukeKey()?'':'▶'}</strong></button>${SONGS.map(([k,n])=>`<button class="row_ ${jukeKey()===k?'on':''}" data-juke="${k}"><span class="mid"><b>${n}</b></span><strong>${jukeKey()===k?'▶':''}</strong></button>`).join('')}`;

function storeUI(planes){return`<div class="aisles">${AISLES.map(([k,i,n])=>`<button data-aisle="${k}" class="${aisle===k?'on':''}"><i>${i}</i>${n}</button>`).join('')}</div>${aisle==='shop'?shopRows():aisle==='crew'?crewRows():aisle==='radio'?radioRows():aisle==='dock'?dockRows():planes}`}

/* returns true when something changed */
function storeTap(d,b){const sure=()=>{if(b.dataset.sure)return true;b.dataset.sure=1;const s=b.querySelector('strong');if(s)s.textContent='Tap again';return false};
 if(d.aisle){aisle=d.aisle;const s=$('#panel .sheet');if(s)s.scrollTop=0;return true}
 if(d.kit){const k=KIT.concat(DECOR).find(q=>q.id===d.kit),K=kit();if(!kitHas(k.id)){if(SAVE.cash<k.p||!sure())return false;SAVE.cash-=k.p;K.own.push(k.id);chime()}else K.off[k.id]=!K.off[k.id];if(k.m)dressMatt();store();return true}
 if(d.juke){if(d.juke==='buy'){if(SAVE.cash<JUKE_P||!sure())return false;SAVE.cash-=JUKE_P;SAVE.jukeOwn=1;chime()}else SAVE.juke=d.juke==='off'?'':d.juke;store();return true}
 if(d.tail){const v=($('#tailIn').value||'').toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,6);if(!SAVE.tailOwn){if(!v||SAVE.cash<500)return false;SAVE.cash-=500;SAVE.tailOwn=1}SAVE.tail=v;store();chime();loaded='';return true}
 return false}

/* ----- Matt's wardrobe. the stain stays until he pays for new pants ----- */
let ME0=null;
function dressMatt(){if(!ME0)ME0={...LOOK.me};const o={...ME0,stain:1};if(kitOn('khaki')){o.stain=0;o.pants=[.87,.77,.52]}if(kitOn('hat')){delete o.cap;o.pirate=1}if(kitOn('patch')){o.shades=0;o.patch=1}if(kitOn('glass'))o.glass=1;
 const sig=JSON.stringify(o);if(sig===JSON.stringify(LOOK.me))return;LOOK.me=o;LOOK.me_c={...o,cheese:1};for(const k of['me','me_s','me_c']){const h=meshes[k];if(h){for(const q of['body','arm','fore','leg','shin'])free(h[q]);delete meshes[k]}}hostMesh('me')}
function glassMesh(){if(meshes.vglass)return;const M=MB();M.cone(0,-.02,0,.028,.028,.012,10,[.86,.92,.96]);M.cone(0,-.008,0,.006,.006,.05,8,[.86,.92,.96]);M.cone(0,.04,0,.022,.052,.09,12,[.80,.93,1]);M.blob(.045,.128,0,.026,.026,.006,[.55,.85,.15],8,5);M.bar([0,.07,0],[-.035,.18,0],.005,[.9,.15,.15]);meshes.vglass=mesh(M.o)}

/* ----- Biscuit ----- */
function dogMesh(){if(meshes.dogH)return;const fur=[.80,.56,.28],w=[.97,.94,.87],dk=[.07,.05,.04],ear=[.55,.34,.16];const H=MB();H.blob(0,0,0,.17,.16,.16,fur,12,9);H.blob(0,-.05,-.15,.085,.072,.11,w,10,7);H.blob(0,-.02,-.255,.035,.03,.025,dk,8,5);for(const s of[-1,1]){H.blob(s*.068,.045,-.138,.026,.03,.018,w,7,5);H.blob(s*.068,.045,-.155,.015,.018,.008,dk,6,4)}H.blob(.012,-.13,-.2,.032,.012,.06,[1,.42,.48],8,4);H.blob(0,-.17,.04,.11,.07,.11,[.82,.12,.12],10,5);meshes.dogH=mesh(H.o);
 const E=MB();E.blob(0,-.10,0,.052,.12,.032,ear,9,7);meshes.dogE=mesh(E.o);
 const B=MB();B.blob(0,.34,.06,.17,.17,.3,fur,12,8);B.blob(0,.31,-.12,.14,.15,.14,w,10,7);for(const x of[-.1,.1])for(const z of[-.14,.24])B.bar([x,.3,z],[x,.02,z],.043,z<0?w:fur);B.bar([0,.42,.32],[.02,.66,.46],.035,fur);meshes.dogB=mesh(B.o)}
/* a head with ears that flap, at a matrix. wind is how hard they blow */
function dogHead(P,m,wind){dogMesh();put(P,meshes.dogH,m);const t=F.t;for(const s of[-1,1])put(P,meshes.dogE,mul(mul(m,rotX(.9*wind+Math.sin(t*19+s)*.28*wind,s*.135,.09,.03)),rotZ(s*(.25+wind*.45),0,0,0)))}
function dogSit(P,x,y,z,yaw,hop=0){dogMesh();const a=axes(yaw,0,0),m=basis(a.r,a.u,a.f,[x,y+hop,z],1);put(P,meshes.dogB,m);dogHead(P,mul(m,rotX(0,0,.60,-.2)),.08)}
/* out the right hand window */
function dogWindow(P){if(!kitOn('dog')||!F||!F.PM||F.done===2||F.duty||kin(F.p)==='jet'||mode==='walk'||mode==='talk')return;const E=EYE[F.p.id],S=SPEC[F.p.id];if(!E)return;const x=(S.ckw||.62)+.2;dogHead(P,mul(F.PM,rotX(0,x,E[1]-.12,E[2]+.55)),F.air?1:cl((F.V||0)/30,0,1))}
/* trots along at Matt's left when he walks out to the plane */
function dogWalk(P,dt){if(!kitOn('dog')||!B)return;const s=Math.sin(B.yaw),c=Math.cos(B.yaw),tx=B.x-c*.95+s*.1,tz=B.z-s*.95-c*.1;if(!B.dog)B.dog={x:tx,z:tz};const d=B.dog;d.x+=(tx-d.x)*.09;d.z+=(tz-d.z)*.09;const run=Math.hypot(tx-d.x,tz-d.z)>.12;dogSit(P,d.x,B.y,d.z,B.yaw,run?Math.abs(Math.sin(performance.now()/90))*.09:0)}
const DOGKY=[['Kyle',"Is the dog going to be here the whole time?"],['Kyle',"He is looking at me. Make him stop."],['Kyle',"I'm not a dog person. I'm telling you again."],['Kyle',"He licked my lens. The LENS."],['Kyle',"Why does he get the window."],['Kyle',"Something is breathing on my neck."]];
const DOGMATT=["Biscuit likes you. Nobody can explain it.","He was here first.","He says you're in his seat.","Be nice. He's flying next."];
const kyleAboard=()=>!!(F.job.buddy||rideOf(F.job)&&rideOf(F.job).w==='kyle');
/* a little banter, twice a flight at most */
function gearSay(){if(mode!=='fly'||!F.air||F.duty||F.job.quick||F.done)return;const g=F.gq||(F.gq={at:F.t+22,n:0,p:0});if(F.t<g.at||radioT>0)return;
 if(kitOn('dog')&&kyleAboard()&&g.n<2){const q=pick(DOGKY);if(g.n++){radio(pick(DOGMATT),'Matt')}else radio(q[1],q[0]);g.at=F.t+(g.n<2?8:60)}
 else if(kitOn('patch')&&!g.p){g.p=1;g.at=F.t+40;radio(pick(["I can't see the right side. Is there a right side?","Depth perception is for people without style.","Landing with one eye. Nobody tell Mom."]),'Matt')}}

/* ----- keep the phone awake while there is something to watch ----- */
let AWlk=null,AWwait=0;
const wantAwake=()=>['fly','walk','talk','boat','bail','grab','sky','ski','hoist','dock'].includes(mode);
function awake(){const lk=navigator.wakeLock;if(!lk)return;if(wantAwake()){if(!AWlk&&!AWwait&&document.visibilityState==='visible'){AWwait=1;lk.request('screen').then(l=>{AWlk=l;AWwait=0;l.addEventListener('release',()=>{if(AWlk===l)AWlk=null})},()=>{AWwait=0})}}else if(AWlk){const l=AWlk;AWlk=null;l.release().catch(()=>{})}}
setInterval(()=>{try{awake()}catch(e){}},1500);for(const k of['visibilitychange','pointerdown'])addEventListener(k,()=>setTimeout(()=>{try{awake()}catch(e){}},80));
