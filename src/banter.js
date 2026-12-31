/* ----- the guys talking to each other. K Kyle, D Donny, M Matt, T Thomas. each string is one little conversation ----- */
const CHATWHO={K:'Kyle',D:'Donny',M:'Matt',T:'Thomas'};
const CHAT={
/* in the air. written so they work whether Kyle is in the seat or on the radio */
air:[
"K:Matt, quick question. Do fish know it's Tuesday?|M:It's not Tuesday.|K:Then they definitely don't.",
"D:Y'all see any deer from up there?|M:Donny, we're over water.|D:That ain't what I asked.",
"K:I made a playlist for this flight.|M:What's on it?|K:One song. Forty times.",
"D:I bought a new tree stand.|K:How high is it?|D:High enough I had to think about my choices.",
"M:Kyle, did you fuel the truck?|K:I looked at it.|M:That's not fueling.|K:It felt supported.",
"D:I been eatin' healthy.|M:Since when?|D:Since this mornin'. It's goin' bad.|K:Already?|D:I had a salad at me.",
"K:What's the most important thing about flying?|M:Stay calm.|K:I was gonna say snacks, but sure.",
"D:Matt, what's a fella do if a gator's in his yard?|M:Leave it alone.|D:Too late. Named him Kevin.",
"K:I think I'd be a great pilot.|M:You got lost in a parking garage.|K:It had a lot of levels.",
"T:How de sky treatin' you, bredren?|M:Smooth so far, Thomas.|T:Don't say dat too loud. She hear you.",
"D:I got a new truck horn.|K:What's it play?|D:Just one long apology.",
"M:Donny, you ever been on a boat?|D:Once. Didn't care for how it kept movin'.",
"K:Matt, if I retire, can I live in your shed?|M:What shed?|K:The one you're gonna build me.",
"D:Kyle, how's your aim these days?|K:Great with a camera.|D:Can't put a picture in the freezer.|K:You can print it and put it in there.",
"T:Matt, you eat yet?|M:Half a sandwich.|T:Where de other half?|K:No further questions.",
"M:We're making good time.|K:What do we do with it when we make it?|M:Waste it at the dock.|K:Beautiful.",
"D:I called a turkey so good yesterday.|M:Did he come?|D:He called me back and left a message.",
"K:I'm learning a second language.|D:Which one?|K:Boat.|D:Heck, I speak Truck.",
"D:Y'all want to hear my retirement plan?|K:Is it a deer stand with a fridge?|D:Who told you?",
"T:Donny, when you comin' down to de island?|D:Y'all got deer?|T:We got goats.|D:Give me a day to think about goats.",
"K:Matt, you ever talk to the airplane?|M:No.|K:I heard you call her sweetheart.|M:She was running rough.",
"M:Kyle, what did you pack?|K:The essentials.|M:Is that a ukulele?|K:An essential ukulele.",
"D:Doctor says I need more exercise.|K:What'd you tell him?|D:I drag a lot of corn.",
"T:Weather sweet today, mon.|K:How can you tell?|T:Goat is relaxed. When de goat worry, I worry.",
"K:If we saw a sea serpent, what's the plan?|M:Fly away.|K:I meant for the photo.|M:Of course you did.",
"D:I put a camera on my deer feeder.|M:See anything good?|D:Forty-one pictures of a raccoon bein' rude.",
"M:Donny, you ever get seasick?|D:I get seasick lookin' at a waterbed.",
"K:Do I look more like a captain or a first mate?|M:You look like a guy at a gas station.|K:A captain's gas station.",
"T:Kyle, you still owe me five dollar.|K:For what?|T:Me forget. But me remember de five.",
"D:What y'all haulin' today?|M:Fresh fish.|D:How fresh?|K:One of them winked at me.",
"K:I've been working out.|D:Where at?|K:Mostly carrying the cooler.|D:Full or empty?|K:I'd rather not say.",
"D:I got a new huntin' dog.|M:Is he any good?|D:He found the couch first try.",
"T:Matt, you fly like reggae today.|M:Is that good?|T:Slow, easy, and nobody crying.",
"K:Matt, what's your best fishing advice?|M:Be quiet.|K:What's your second best?|M:Be quieter.",
"D:Y'all ever wonder what a deer thinks about?|K:Probably you.|D:That's what keeps me up.",
"M:Kyle, you said you'd wash the airplane.|K:I said she could use a wash. Different thing.",
"T:Respect to de pilot.|M:Thank you, Thomas.|T:Also respect to de cooler. She work harder.",
"K:I've been thinking about my legacy.|D:And?|K:A sandwich at the marina named after me.|M:What's in it?|K:Regret and mayo.",
"D:I seen a buck wearin' a orange vest.|K:No you didn't.|D:He was smarter than me, Kyle.",
"D:Matt, what happens if your engine quits?|M:We glide.|D:What happens if the glide quits?|M:Don't call me anymore.",
"T:Kyle, you want to learn to surf?|K:Is there sitting?|T:Plenty sitting. Mostly on de bottom.",
"K:Mom asked if we're being safe.|M:What'd you say?|K:I sent her a picture of a cloud.",
"D:I'm wearin' camo to a weddin' Saturday.|M:Whose?|D:Don't know. They ain't seen me yet.",
"M:Thomas, how's the boat running?|T:Like a dream, mon.|M:A good dream?|T:De kind where you lose a shoe.",
"K:Name a fish scarier than a barracuda.|D:A wet one in your sleepin' bag.|K:That's oddly specific.|D:Don't go to Randy's camp.",
"T:Today me learn patience.|K:How?|T:Me wait on you to bring me snapper. Since de summer.",
"D:Y'all got a bathroom on that thing?|M:No.|D:Then how are you so calm?",
"K:I'm gonna start a podcast.|M:About what?|K:Stuff I saw out the window.|D:I'd listen. Once.",
"M:Donny, how was the hunt?|D:Real good. Saw nothin'. Nothin' saw me. We respect each other.",
"T:De secret to life is shade, mon.|K:That's it?|T:Shade and somebody else driving de boat.",
"D:I'm makin' chili.|K:What's in it?|D:Yes.",
"K:Matt, do a barrel roll.|M:You'd throw up.|K:I'd throw up with pride.",
"M:Kyle, what's that smell?|K:Success.|M:It's the bait, isn't it?|K:Successful bait.",
"D:My wife says I talk to that deer too much.|M:Do you?|D:Only when he starts it.",
"T:Matt, mi see you from de porch. Wave de wing.|M:You're in St. John.|T:Mi got very good porch.",
"K:If you could fly anywhere, where?|M:Where nobody asks me questions.|K:Cool. Is it nice there?",
],
/* Thomas is on his way out to get somebody */
out:[
"D:Thomas, you got them boys yet?|T:Not yet, mon. Me on de way.|D:Tell Kyle he owes me gas money. He knows why.",
"D:How fast that boat go?|T:Fast enough to lose a hat.|D:Whose hat?|T:Already gone, mon.",
"D:You scared of them big waves?|T:De waves and me have an understanding.|D:I got one of them with a skunk.",
"D:What you eat out there all day?|T:Mango, fish, and patience.|D:I'd starve on the patience part.",
"D:Them two ever just stay where you put 'em?|T:Never once, mon. Never once.",
"D:I'd help, but I'm in a tree.|T:You been in dat tree since last week.|D:It's a good tree, Thomas.",
],
/* everybody is aboard and heading in */
home:[
"K:Thomas, you're my hero.|T:Heroes accept tips.|K:You're my friend.|T:Friends accept bigger tips.",
"M:Thanks for coming, Thomas.|T:No worries. Next time park somewhere with a dock.",
"K:I'd like it noted that this wasn't my fault.|M:Whose was it?|K:Gravity's. Mostly.",
"T:Kyle, you smell like de bottom of de sea.|K:I was near it.|T:Stay near de back of de boat.",
"M:Don't tell Mom.|K:I already sent her a picture.|M:Of what?|K:You, looking wet.",
"T:Today's lesson, gentlemen?|M:Check the weather.|K:Bring two sandwiches.|T:Me give up.",
"K:Can I drive?|T:No.|K:Can I honk?|T:One likkle honk.",
"D:Y'all get picked up?|K:We're on the boat now.|D:Good. I was fixin' to do absolutely nothin' about it.",
"T:Who buying de first round?|M:Kyle.|K:My wallet is at the bottom of the ocean.|T:Convenient, mon.",
]};
const chatLine=(ex,i)=>{const s=ex.split('|')[i];return s?[CHATWHO[s[0]],s.slice(2)]:null};
const chatNew=(t,k)=>({at:t,n:0,ex:'',i:0,k});
function banterTick(dt){if(mode!=='fly'||!F.air||F.duty||F.job.quick||F.done)return;const c=F.bant||(F.bant=chatNew(F.t+28+Math.random()*20,'air'));
 if(F.phase!=='cruise'){c.ex='';return}
 if(radioT>0||ASK||c.ex&&sayBusy()){c.gap=.7;return}
 if(c.ex){if((c.gap-=dt)>0)return;const l=chatLine(c.ex,c.i++);if(!l){c.ex='';c.at=F.t+50+Math.random()*30;return}radio(l[1],l[0]);radioT=Math.max(3.8,l[1].length*.075);c.gap=.7;return}
 const busy=$('#csay'),task=F.task&&!F.task.p&&Math.hypot(F.task.x-F.x,F.task.z-F.z)<1200;
 if(c.n>=4||F.t<c.at||busy&&busy.t>0||task||F.wg&&F.wg.st||F.t-(F.cht||-99)<8)return;
 c.n++;c.ex=draw1('chat_air',CHAT.air);c.i=0;c.gap=0}
/* the same on Thomas's boat, in the words across the top. the rescue lines always come first */
function boatChat(dt){const b=F&&F.boat;if(!b||mode!=='boat'||b.scene!=null||b.race&&!b.race.won)return;const k=b.home?'home':b.done?'':'out';if(!k)return;
 if(!b.chat||b.chat.k!==k)b.chat=chatNew(k==='home'?7:24,k);const c=b.chat,e=$('#csay');
 if(e&&e.t>0){c.quiet=0;return}
 c.quiet=(c.quiet||0)+dt;c.at-=dt;
 if(c.ex){if(c.quiet<.5)return;const l=chatLine(c.ex,c.i++);if(!l){c.ex='';c.at=30+Math.random()*20;return}chapSay(l[1],l[0],Math.max(3.6,l[1].length*.07));c.quiet=0;return}
 if(c.n>=3||c.at>0||c.quiet<4)return;c.n++;c.ex=draw1('chat_'+k,CHAT[k]);c.i=0}
