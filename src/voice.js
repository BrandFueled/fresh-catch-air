/* ===== Coast Guard radio: recorded voices on one channel, one at a time =====
   text lines go through the same queue, so nothing types over somebody who is talking.
   with sound or voices off (or a file that will not load) the words still show on the radio strip */
const VQ={F:null,t:0,q:[],cur:null,free:0,used:{},nx:null,nxI:-1,ld:0,set:[],own:0};
const vName=id=>'radio/cg-'+id,vOK=()=>!!(snd&&sound&&voice&&HOSTED),vLive=()=>!!(F&&F.duty&&!F.duty.menu),vBusy=()=>!!(VQ.cur&&VQ.cur.o&&VQ.cur.o.on);
/* what each rescue opens with: recorded lines, then whatever still needs saying in print */
const VSTART={last:['001 003 004'],drift:['091 092 010','Three aboard and drifting fast. Trust the signal, not the map.'],radio:['005','We only hear them from on top. Climb above the clouds and be our ears.'],
 island:['007 051 055'],night:['008','Two swimmers with strobes, and a raft with two more. There are buoys out there too, so make sure what you are looking at.'],
 hurr:['009 101 102','North Star needs a radio dropped. South Wind is in the eye. Nobody will blame you for turning around.'],swell:['006','Too far out for the helicopter. We put a hull on your airplane. Land out there and pull them in.']};
/* what you overhear while you are still looking, per target */
const VCH={last:[['081','082','086','087','088'],['089','085']],drift:[['095','093','097','098','099','094'],[]],radio:[['061','062','063','065','064','066'],[]],night:[[],['071','072','073','074','075']],hurr:[[],['106','107','108','016']]};
/* everything a rescue might play, so it can be fetched a few at a time */
const VCOM='002 013 017 018 020 031 038 039 040 041 042 044 046 047 048 049';
const VSET={last:'001 003 004 081 082 086 087 088 089 085 025 026 021 024 084 090 029 030',drift:'091 092 010 098 099 094 100 043 115 111 095 093 097',radio:'005 061 062 063 065 064 066 015 012 014 067 068 069 019 070',
 island:'007 051 055 052 053 054 056 057 058 059 060',night:'001 008 035 034 071 072 073 074 075 076 077 078 045 079',hurr:'009 101 102 105 103 104 106 107 108 016 109 110 114 043',swell:'006 115 120',kyle:'k01 035 045'};
function vReset(){if(vBusy())hush(VQ.cur.o,.05);const k=F&&F.duty&&F.duty.k,set=VSET[k]?(VSET[k]+' '+VCOM).split(' '):[];Object.assign(VQ,{F,t:0,q:[],cur:null,free:0,used:{},nx:null,nxI:-1,ld:0,set});
 const keep=new Set(set.map(vName));for(const n in AB)if(n.startsWith('radio/')&&!keep.has(n)){AB[n]=null;AF[n]=0}}
/* recorded lines. each plays once a flight unless `again`. false means there was nothing new to play */
function vsay(ids,o={}){if(!vLive())return false;if(VQ.F!==F)vReset();let any=false;for(const id of ids.split(' ')){if(!VC[id]||VQ.used[id]&&!o.again||VQ.q.some(i=>i.id===id))continue;VQ.used[id]=1;VQ.q.push({id,since:null,exp:VQ.t+(o.keep||30)});any=true}if(any)vPump();return any}
function vtext(t,w){if(VQ.F!==F)vReset();VQ.q.push({t,w,exp:VQ.t+30});vPump()}
function vPump(){if(VQ.cur||VQ.t<VQ.free||ASK||mode!=='fly')return;while(VQ.q.length&&VQ.q[0].exp<VQ.t)VQ.q.shift();const it=VQ.q[0];if(!it)return;
 if(!it.id){VQ.q.shift();VQ.own=1;radio(it.t,it.w);VQ.own=0;VQ.cur={o:null,it,end:VQ.t+Math.max(3.2,it.t.length*.075)};return}
 const n=vName(it.id),[who,sub,sec]=VC[it.id];if(vOK()&&!AB[n]&&!auBad(n)){auLoad(n);if(it.since==null)it.since=VQ.t;if(VQ.t<it.since+3)return}
 VQ.q.shift();const o=vOK()&&AB[n]?once_(n,1.3):null,dur=o?AB[n].duration:sec+.8;VQ.own=1;radio(sub,who);VQ.own=0;radioT=dur+2.8;VQ.cur={o,it,end:VQ.t+dur}}
/* paused, or off to a card: stop talking. the line that was cut off gets said again */
function vHold(){const c=VQ.cur;if(!c||!c.o)return;if(c.o.on){hush(c.o,.05);if(mode==='pause'||mode==='photo'){c.it.since=null;c.it.exp=VQ.t+30;VQ.q.unshift(c.it)}}VQ.cur=null}
function vTick(dt){if(!vLive())return;if(VQ.F!==F)vReset();if(mode!=='fly')return;if(F.down){vHold();VQ.q=[];VQ.cur=null;return}VQ.t+=dt;const c=VQ.cur;
 if(c&&(c.o?!c.o.on||VQ.t>c.end+1.5:VQ.t>=c.end)){VQ.cur=null;VQ.free=VQ.t+.35}
 if(vOK()&&VQ.t>=VQ.ld){const id=VQ.set.find(i=>VC[i]&&!AB[vName(i)]&&!AF[vName(i)]);if(id)auLoad(vName(id));VQ.ld=VQ.t+.5}
 vWatch();vPump()}
/* things that are about where you are rather than something that just happened */
function vWatch(){const D=F.duty;if(!F.air&&!F.wtr||F.phase!=='cruise'||F.done||F.forced)return;const i=D.q.findIndex(q=>!q.done),q=D.q[i];if(!q)return;const d=Math.hypot(q.x-F.x,q.z-F.z);
 if(D.k==='hurr'&&F.hu&&(D.eye||0)>.6)vsay('104');
 if(q.h==='camp'){if(d<2600)vsay(i?'054':'052');else if(d<4200&&!i)vsay('053');return}
 if(q.ass)return;
 if(!q.seen){if(D.k==='night'&&i===1){if(d<1200)q.near=1;if(q.near&&d>1700)vsay('076');else if(d<1400)vsay('077')}if(D.k==='last'&&i===1&&d<450)vsay('084')}
 if(q.seen||F.t<12)return;if(VQ.nxI!==i){VQ.nxI=i;VQ.nx=VQ.t+(i?9:14);return}
 if(VQ.t>VQ.nx&&!VQ.cur&&!VQ.q.length){const id=((VCH[D.k]||[])[i]||[]).find(x=>!VQ.used[x]);if(id)vsay(id);VQ.nx=VQ.t+14+Math.random()*9}}
/* something just happened. true means a recorded line covered it, false means say it in print */
function vo(ev,q,how){if(!vLive())return false;const D=F.duty,k=D.k,i=q?D.q.indexOf(q):-1,cut=q&&q.by==='cutter';
 switch(ev){
 case'start':{const s=k==='kyle'&&F.job.eye?['k01']:VSTART[k];/* Kyle's own voice on the way into the hurricane */if(!s)return false;vsay(s[0]);if(s[1])vtext(s[1],'Coast Guard');return true}
 case'next':if(k==='drift'){vsay('111 018');vtext('Small boat north of you, two aboard, taking on water fast. Do not turn for home yet.','Coast Guard');return true}if(k==='radio'){vsay('018');return false}if(k==='hurr'&&!F.job.eye)return vsay('106');return false;
 case'found':if(q.h==='me'||q.sea)return false;return k==='night'?vsay(i?'078':'035'):k==='hurr'&&i===1?vsay('109'):false;
 case'assist':if(cut)return vsay(how==='pack'?'024':'021');if(how==='relay')return vsay('014 031 067 068');if(how==='hold')return vsay('039');return vsay(k==='drift'&&!i?'100 031':'031',{again:1});
 case'arrive':if(cut)return k==='last'&&vsay('090');return vsay(q.n>=2?'038 041':'038',{again:1});
 case'up':return vsay(k==='radio'&&!i?'042 069':k==='drift'&&!i||k==='hurr'?'042 043':k==='night'&&i===1?'045':k==='kyle'?'046':'042');
 case'one':return vsay('047',{again:1});
 case'swell':return vsay('044');
 case'done':if(q.stay)return vsay('105 103');if(q.sea)return vsay('120');if(cut)return vsay('029');if(q.n===1)return vsay('040',{again:1});vsay(q.n===2?'048':'049',{again:1});if(k==='hurr'&&q.h==='raft')vsay('110');else if(k==='night'&&i===1)vsay('079');else vsay('040',{again:1});if(k==='radio'&&!i)vsay('019');return true;
 case'all':if(k==='island'||k==='kyle')return false;vsay(k==='radio'?'070 020':k==='last'?'030 020':'020');return false;
 case'empty':vsay('025 026');return false;
 case'buoy':return vsay('034');
 case'firstfix':case'bearing':return vsay('013');
 case'relay':return vsay('015');
 case'move':return vsay('012');
 case'passed':return q.h!=='camp'&&vsay('002',{again:1,keep:8});
 case'drop':return k==='island'&&vsay('056',{again:1,keep:4});
 case'miss':return k==='island'&&vsay('057',{again:1,keep:8});
 case'camp':return vsay(i?'059 060':'058');
 case'lost':vsay('017',{again:1});return false;
 case'low':if(q.h==='raft'&&(k==='drift'||k==='swell'))vsay('115');return false;
 case'forced':vsay('114');return false}
 return false}
