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
