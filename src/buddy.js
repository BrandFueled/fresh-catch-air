/* ----- bring Kyle. switch him on and he walks out with you, talks, and takes a picture ----- */
const KY={
 board:["Shotgun. I called it in the truck.","I packed one sandwich. It's mine.","Camera's charged. I checked twice. I checked once.","If you do a loop, warn me. If you do two, don't.","I'm not saying I could fly this. I'm saying I've watched you."],
 up:["Look at that. We're a bird now.","Smooth takeoff. I only said one prayer.","My ears popped. Tell my family.","Okay, this beats work."],
 chat:["Is that our house? No. Is that?","You ever notice clouds look touchable? Don't try it.","I've been holding this camera up for ten minutes. My arm quit.","What's that button? Never mind. I don't want to know.","If we see a whale, you circle it. That's the law.","I'd like to report that my sandwich is gone.","You're doing great. I'm saying that for both of us.","Somebody down there is waving. Or swatting a bug.","I could nap up here. You should not.","How far is it? Asking for my bladder."],
 see:["Hold it right there. Hold it. Hold it...","Oh, that's the one. Don't you dare bank.","Window side! Give me the window side!"],
 got:["Got it. That one's going on the fridge.","Nailed it. My thumb's only in half of it.","That's a magazine cover. A small magazine."],
 self:["Smile. It's a picture of the whole airplane. Don't ask how.","Look natural. We look great from out here.","One for the group chat."],
 scare:["WHOA. My sandwich just left me.","Is this on purpose?!","I take back every nice thing.","Pull something! Push something!"],
 low:["I can see the fish. I can see their faces.","Little low, chief. I'm just a passenger."],
 appr:["Seatbelt. Camera. Prayer. Ready.","There's the runway. Aim for the flat part.","No pressure. I'm only filming."],
 good:["Butter. I didn't even spill.","You've done this before. I can tell now.","I'd clap, but I'm holding the camera."],
 bad:["We're down. My spine is filing a report.","That wasn't a landing. That was a decision.","I got it on video. All three bounces."]};
const kyName=n=>/^Kyle/.test(n||'');
const kyOK=j=>!!j&&!j.duty&&!j.chase&&!j.ride&&!j.quick&&j.to!=='kyle';
function kyStart(){F.ky=F.job.buddy?{last:-99,air:0,lm:0,near:0,end:''}:null}
const kyRow=()=>`<button class="row_ sm kyrow ${SAVE.kyle?'on':''}" data-kyle="1"><i>📸</i><span class="mid"><b>Bring Kyle</b><small>${SAVE.kyle?'He is riding along. Rescues and his own photo runs not included':'He rides along, takes a photo and has opinions'}</small></span><strong>${SAVE.kyle?'On':'Off'}</strong></button>`;
/* he walks alongside you, a little off to one side so he is never in the way */
function kyWalk(dt){if(!F.job.buddy||!B)return;const s=Math.sin(B.cam),c=Math.cos(B.cam),tx=B.x+c*1.45+s*.9,tz=B.z+s*1.45-c*.9;if(!B.ky)B.ky={x:tx,z:tz,yaw:B.yaw,v:0,ph:0};const k=B.ky,dx=tx-k.x,dz=tz-k.z,d=Math.hypot(dx,dz),go=d>.35?Math.min(1,(d-.35)*1.3):0;k.v+=(go-k.v)*Math.min(1,dt*8);if(k.v>.03){k.yaw=Math.atan2(dx,-dz);const m=Math.min(d,7.8*k.v*dt);k.x+=Math.sin(k.yaw)*m;k.z-=Math.cos(k.yaw)*m;k.ph+=dt*11*k.v}else k.yaw=B.yaw}
function kyPerson(P,t){if(!F.job.buddy||!B||!B.ky)return;const k=B.ky;person(P,hostMesh('kyle'),k.x,gY(k.x,k.z),k.z,k.yaw,k.v>.05?{ph:k.ph,amp:k.v}:{sway:Math.sin(t*1.4+2)*.05,arm:1.15,el:1.5,arm2:1.1,el2:1.5})}
function kySay(k,gap=16){const q=F.ky;if(F.t-q.last<gap||radioT>0||ASK)return false;q.last=F.t;radio(draw1('ky_'+k,KY[k]),'Kyle');return true}
function kyTick(dt){const q=F.ky;if(!q||F.done)return;
 if(F.grade&&!q.end){const bad=F.grade==='ROUGH'||F.belly;q.end=draw1('ky_'+(bad?'bad':'good'),KY[bad?'bad':'good']);q.last=F.t;radio(q.end,'Kyle');return}
 if(!F.air){if(F.phase==='taxi'&&F.t>2.5&&!q.hi&&kySay('board',0))q.hi=1;return}
 q.air+=dt;
 if((F.g>3.6||F.g<-.2||F.sp||F.u[1]<-.1)&&F.t-(q.sc||-99)>18){q.sc=F.t;q.last=F.t;radio(draw1('ky_scare',KY.scare),'Kyle');return}
 if(F.phase==='approach'){if(!q.ap&&kySay('appr',9))q.ap=1;return}
 if(F.phase!=='cruise')return;
 if(!q.up&&q.air>7&&kySay('up',9))q.up=1;
 if(!q.low&&q.air>20&&F.y<14&&kySay('low'))q.low=1;
 /* the picture: a landmark if there is one, otherwise the two of you */
 if(q.lm<2&&!F.snapQ&&F.t-(q.shot||-99)>25){const l=lmMesh.find(l=>{const d=Math.hypot(l.x-F.x,l.z-F.z);if(d>650||d<60||l.kyShot===F)return false;const b=BIG[l.l.id]||[34,430];return clearView({x:l.x,z:l.z,y:gnd(l.x,l.z)+b[0],r:{id:l.l.id}},d)});
  if(l){q.near+=dt;if(!q.see&&kySay('see',8))q.see=1;if(q.near>1.6){q.near=0;q.see=0;q.lm++;q.shot=F.t;l.kyShot=F;const b=BIG[l.l.id]||[34,430];F.snapQ={x:l.x,z:l.z,y:gnd(l.x,l.z)+b[0],r:{id:l.l.id}};F.photoCap=l.l.n;q.last=F.t;radio(draw1('ky_got',KY.got),'Kyle')}}else q.near=0}
 if(!F.photo&&!F.snapQ&&q.air>34&&Math.abs(F.ph)<.4&&-F.z>W.L*.35){F.snapQ={self:1};F.photoCap='Us';q.last=F.t;radio(draw1('ky_self',KY.self),'Kyle')}
 if(q.air>24&&!F.task&&kySay('chat',42))return}
/* more Kyle. the guys like him, so there is a lot of him. draw1 remembers what has been said */
{const MORE={
board:["I brought snacks. They're mostly gone.","I told Mom we're just going to the store.","Do these seats recline? Asking before we leave.","I call the window. All of the windows.","Hold on, let me get a before picture.","I wore my good shoes. Big mistake?","Preflight check: hat, camera, regret.","Are we allowed to leave? We're leaving. Great.","If anyone asks, I'm the co-pilot. Don't check.","I've got a good feeling. It might be the burrito.","Rule one: no surprises. Rule two: see rule one.","I read one article about flying, so you're covered."],
up:["Goodbye, ground. You were very nice.","I left my stomach on the runway. Grab it on the way back.","We're up! Nobody tell me how.","That was almost professional.","Everything down there looks like a model train.","I'm not scared. This is my excited face.","Wheels up, snacks out.","Nice. I only grabbed the seat a little."],
chat:["Do birds get mad when we pass them?","I've named that cloud Gary. We lost Gary.","If I were a fish, I'd be very nervous about us.","How do you know which way is Carolina? Don't say GPS.","I could do this for a living. The sitting part.","Fun fact: I have no fun facts.","My phone says we're in the ocean. My phone is worried.","Do you ever just honk? Is there a honk?","I'm writing a song about this. It's mostly humming.","That boat's going nowhere fast. Respect.","If we find an island, I'm claiming it.","I rate this flight four stars. Lost one for legroom.","You look very captain right now. Don't let it go to your head.","Somebody down there is having a worse day. Probably.","I've been counting boats. I lost count at boat.","Is it rude to fall asleep while you're working?","I packed sunscreen. I applied none of it.","What if clouds are just sky foam? Think about it.","I texted the group. Nobody cares. They're jealous.","My ears are doing a thing. Is that your thing or mine?","When we land I want a burger the size of this window.","You'd tell me if we were lost. You'd tell me, right?","I've been very brave for almost six minutes.","This view is wasted on your flying face.","Do the dials mean something, or are they for decoration?","I could be a weatherman. It's up there. Still up there.","If you let me drive, I'd only do one loop.","I ate the emergency granola bar. It was an emergency.","Look, a tiny car. Look, a tinier car. This is great content."],
see:["Ooh. Ooh ooh. Hold still.","Little closer. Not that close. That close.","Don't sneeze. Nobody sneeze.","That's the money shot. Steady hands, captain."],
got:["Got it. We both look incredible.","One take. I'm a professional now.","My eyes are closed in it. Keeping it anyway.","You blinked. In sunglasses. How?","That's going on the holiday card.","Frame it. Big frame. Gold one."],
self:["Cheese! Bigger. You look like you're filing taxes.","Lean in. Closer. Yes, I had onions.","Say fresh catch!","Our moms are gonna love this one.","Hold the smile. Hold it. I had the lens cap on.","Three, two, cheese."],
scare:["I've made a huge mistake coming with you.","Tell my truck I loved it.","That's not a normal sound! Was that me?","I just saw my whole life. Lot of snacks.","Okay, the sky is where the ground goes now.","My sunglasses are behind me. I'm still facing forward.","You did that on purpose. I saw you smile.","If we live, you're buying."],
low:["I could high five a dolphin from here.","We're so low I got spray in my sandwich.","That fish just looked me in the eye.","Is this flying or aggressive boating?"],
appr:["Seat belt's on. Eyes are optional.","Take your time. No, not that much time.","The runway is the long gray one. You're welcome.","I'll be quiet now. Starting now. Now.","If this goes well I'll pretend I never worried.","Gentle. Pretend I'm made of eggs."],
good:["Were we even flying? That was nothing.","Smooth like a new boat.","Chef's kiss. No notes.","I'd tip you, but you know.","That was so soft I thought we were still up.","Okay, I'm impressed. Don't make me say it again."],
bad:["Did we land or get dropped off?","My fillings would like a word.","Let's call that the first of two landings.","I'm fine. My hat is not.","The runway came up fast, huh? Rude of it.","I've had softer trips down a flight of stairs."],
wing:["Hold her steady. I'm going out there.","Don't ask. Just hold it level. I need this angle.","Nobody move. Especially you. Especially the airplane."],
onwing:["The light out here is unbelievable.","Little breezy! Keep it level!","If you roll this airplane I will haunt you.","I can see your forehead from here."],
wingok:["Back inside. Worth it. Never again. Maybe again.","Got the shot. My legs are pudding.","That's the best photo ever taken by a man on a wing."],
wingno:["NOPE. Coming in! Coming in!","You wiggled! I felt that! I'm getting back in!","My hat is gone. It's gone. Steady means steady."]};
for(const k in MORE)KY[k]=(KY[k]||[]).concat(MORE[k])}
