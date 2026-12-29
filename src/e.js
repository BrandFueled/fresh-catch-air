/* ===== words ===== */
const ATC={
 start:{isl:["Islamorada traffic, morning Captain. Ice is loaded, tide is high, taxi when ready.","Captain, cleared to taxi. Lorelei's says you left your sunglasses there. Again.","Cleared to taxi. The Moose Lodge is running a pool on your landing. No pressure.","Morning Captain. Winds are light and the coffee is not. Taxi when ready.","Cleared to taxi. There's an iguana on taxiway Alpha. He was here first."],
  any:["Tower here. We smelled you before we saw you. Cleared to taxi.","Cleared to taxi, Captain. Please keep the fish seated until the seatbelt sign is off.","The whole tower chipped in for lunch, so nothing happens to that cooler.","Cleared to taxi. Nice landing earlier. The second one, I mean.","Taxi when ready. We told the fuel guy you tip in shrimp. He's thrilled."]},
 lift:["Positive climb. Looking good, fish guy.","Airborne. Flaps up when you're ready.","Nice and smooth. The grouper didn't feel a thing.","And up he goes. Somebody tell the pelicans.","Off the ground on the first try. We had a bet going."],
 cruise:["Pilot tip. It's colder up high, and so is your cargo.","Fun fact. An octopus has three hearts. Your engine has one, so be nice to it.","Why don't fish fly planes? They keep flaring too high. Sorry. Slow day in the tower.","Fun fact. Manatees and elephants are cousins. Only one of them likes the Keys.","Any landing you can walk away from is good. Any one where the ice stays in the cooler is great.","Fun fact. The Gulf Stream moves more water than all the rivers on Earth combined.","Radar contact. You're the only blip on my screen that smells like bait.","The three most useless things in flying. Altitude above you, runway behind you, and ice in someone else's cooler.","Fun fact. Dolphins sleep with half their brain at a time. So do I, on this shift.","What do you call a fish with no eye? Fsh. That one took me a second too.","A mullet just jumped in front of the tower. Nobody knows why they do that. Not even scientists.","Fun fact. Sea turtles can find the beach where they were born, decades later. You had to ask for directions twice.","Speed is life, altitude is life insurance. And fish are lunch.","Somebody on this frequency is humming Margaritaville. Captain, we know it's you.","We had a flight plan here for you but it's just a drawing of a fish.","If you're bored, do a barrel roll. I didn't say that. This is a recorded line."],
 ontop:["On top of the clouds. That view is why we do this.","There it is. Blue sky. Everybody down here is getting rained on.","Break out the good sunglasses. Oh right. They're at Lorelei's."],
 storm:["You're in the weather, Captain. Turn away from the dark stuff.","That cell is a mean one. Go around, go over, or go home.","Even your charter clients would be green right now. Turn out of it."],
 zap:["Lightning strike! Check your eyebrows.","That one's coming out of your tip jar."],
 tornado:["Captain, that is a tornado. Please do not photograph the tornado.","That thing is spinning faster than Bob's bar stool. Turn away."],
 ice:["You're picking up ice. Get out of that cloud, up or down.","Ice on the wings. It belongs in the cooler, Captain."],
 bounce:["That's one. We'll log the next one too.","Bounce! The fish are awake now."],
 roll:["Barrel roll! The fish are asking what just happened.","Saw that. Did not see that. Do it again.","Smooth. I'd clap but I'm holding a sandwich."],
 loop:["A loop! With a cooler! You absolute maniac.","That was a loop. In a fish plane. I love this job."],
 spin:["You're spinning! Stop turning, push the nose down, breathe.","That's a spin, Captain. Nose down. DOWN. I know it feels wrong."],
 recover:["Beautiful recovery. My heart rate will be along shortly.","And he saves it. The fish have found religion."],
 vne:["Way too fast! Pull the power or those wings are going on their own trip.","Captain, your airplane is making a noise I can hear from here. Slow down."],
 blackout:["Captain? Hello? Too many Gs. Ease off the stick.","He's napping. He is napping in a dive."],
 toss:["Something in the back just went thud. Several somethings.","Your ice is on the ceiling, isn't it."],
 sputter:["Engine's coughing. Turns out fuel likes to be right side up.","Roll it back over, Captain. Gravity is part of the fuel system."],
 sinkair:["You're behind the ridge in sinking air. Turn for the valley and climb.","That's a downdraft. Don't fight it straight up. Turn away from the hill."],
 wall:["That's the eyewall. Hold on to everything you like."],
 eye:["You're in the eye. Blue sky, birds, dead calm. Now you get to do it all again."],
 busy:["Heads up, jet on the runway. Slow down or go around.","Runway's occupied. Big fella is taking his time. Go around if you need to."],
 patient:["Good call going around. That's how you get to be an old pilot."],
 dead:["Engine failure! Fly the airplane first. Pick a flat spot and glide.","Prop stopped. Okay. You've got this. Nose down a little, find a field."],
 banner:["Traffic ahead, banner plane. Give it a read."],
 approach:{isl:["Welcome home, Captain. First round is on whoever bounces."],kw:["Runway's straight ahead. Duval Street will still be there after you park.","You're racing the sunset, and there's a crowd at Mallory Square watching."],mia:["Cleared to land. Lots of jets moving around, so eyes open.","Miami is a zoo today. Watch for jets on the runway."],ilm:["Welcome home. Somebody at UNCW still has your parking tickets.","The Cape Fear says hi. Mama G is parked out front. Do not bounce."],stl:["The big shiny arch is not a gate. Please go around it."],ks:["Gusty crosswind. Fly it all the way to the parking spot."],co:["It's fourteen degrees. Your brother brought you a coat. It's his. It's too small.","Runway is plowed, mostly. Cleared to land."],myr:["Lobster Kyle is waving at the wrong plane. Cleared to land."],mur:["Anthony left the dock light on. Cleared to land."],nj:["Cleared to land. Watch the jets. They're from New Jersey, they will not yield."],mv:["Everyone here is named after a boat. Cleared to land."],vail:["Emily has calculated your approach. She has notes. Cleared to land."],sf:["Runway is under the fog. It's there. We're fairly sure. Trust the rings."]},
 down:{BUTTER:["Butter. Absolute butter. I'm telling everyone.","That was so smooth I had to check the radar."],SMOOTH:["Very nice. The ice barely moved."],FIRM:["Firm, but fair. Welcome in."],ROUGH:["We felt that one up here in the tower."]},
 cold:["Temperature check. Miserable. That's the official reading.","Fun fact. Your eyelashes can freeze. Anyway, enjoy the mountains.","You hate this, don't you. We can tell from the way you're flying."],
 crash:["We'll tell them it was the wind.","The fish have filed a complaint.","Crash crew is rolling. They're bringing lemon and butter.","Bob wants to know if the cooler made it. Just the cooler."]};
/* Barnacle Bob owns the Shrimp Shack, and somehow the food truck in every other town */
const BOB={
 isl:["Welcome to the Shrimp Shack! I own the place. Don't check that.","There he is! Kitchen's closed, bar's open, order's ready.","Captain! I'd stand up, but I've been told not to.","You hear that? That's an order coming in. Or the fryer's on fire. Either way, let's move."],
 any:["Shrimp Shack On Wheels, baby! Don't ask who drove.","Captain! What took you so long? I've been here since Tuesday. What's today?","Different town, same Bob. The truck has no reverse, so I just keep going.","I parked here by accident and now I have regulars."],
 co:["It's freezing, Captain. The hot sauce is a popsicle."],vail:["A lift ticket costs WHAT? I could buy a boat. A bad one, but still."],mia:["Eighteen dollars for a beer. I put it on your tab."],
 yes:["Ha! All right. You drive a hard bargain for a man in sandals.","Fine! But you're buying next time. And the time after that."],
 no:["More money? I'm wounded. For that, it's a little less now.","You had me at hello and lost me at more."]};
const BOBSAY=["If the fish asks where we're going, lie.","I'm not saying I know the owner of the ocean. I'm saying he owes me.","Butter it and I'll name a sandwich after you.","I flew a plane once. The museum was very upset.","Rule one of delivery: count your fingers, then the shrimp.","The Goose is for sale. My dignity is also for sale. The Goose costs more.","Weather is just the sky having feelings.","You ever look at a pelican and think, that guy gets it?","My doctor said eat more fish. My doctor is a pelican.","Never trust a man who orders the chicken at a Shrimp Shack.","I sleep in the walk-in cooler. It's cheaper and I'm well preserved.","There's no I in shrimp. Wait. Hold on."];
/* who you deliver to, by town. text = what they send you afterwards */
const PEOPLE={
 mamag:{n:'Mama G',at:'ilm',e:'👑',ok:["Oh honey it's PERFECT. Did you eat? You look thin from up there.","My favorite pilot. Don't tell your brother.","I told the whole street. They came out to watch you land."],bad:["I'm sure it was very fresh when you left, sweetie."],gift:'mamag'},
 matt:{n:'Matt Best',at:'ilm',e:'🍻',ok:["Legend. Grill's already on.","Best delivery ever. Matt Best, best delivery. It writes itself.","Fish: 10. Landing: I closed my eyes."],bad:["Bro this fish has a tan."],gift:'matt'},
 dwayne:{n:'Dwayne',at:'ilm',e:'🎣',ok:["That'll do. That'll absolutely do.","Told the guys I caught it. You never saw me.","Solid. Same time next week?"],bad:["I've seen fresher fish on a pizza."],gift:'dwayne'},
 jimdawg:{n:'JimDawg',at:'ilm',e:'🐶',ok:["JIMDAWG EATS TONIGHT","Woof. That's the highest compliment I got.","You're a good man and an okay pilot."],bad:["JimDawg is not mad. JimDawg is disappointed."],gift:'jimdawg'},
 kyle:{n:'Kyle G',at:'co',e:'🥶',ok:["YOU MADE IT. Coat's in the truck. It's mine. It's too small.","Put it in the snow, it's fine, the whole state is a cooler.","Proud of you. Also you parked on my lawn."],bad:["We can still eat it if we don't talk about it."],gift:'kyle'},
 emily:{n:'Emily M',at:'vail',e:'📊',ok:["Freshness is up 12% over last delivery. I made a chart.","Great work. I'm not touching it though. Tongs only.","I ran the numbers. You're statistically my favorite."],bad:["The data on this fish is concerning."],gift:'emily'},
 zack:{n:'Zack P',at:'sf',e:'🔋',ok:["Amazing. I'd have picked it up myself but the Tesla is charging.","Dr. Zack approves. Yes, it's a real PhD. No, not in fish.","Peer reviewed and delicious."],bad:["This result does not replicate."],gift:'zack'},
 johnny:{n:'Johnny G',at:'mia',e:'💸',ok:["Beautiful. Quick question, what's your bank password. Kidding. Unless.","I already resold half of it. We're partners now. You get 2%.","Worth every penny of the money I owe you."],bad:["I'm gonna need a refund on the fish I didn't pay for."],gift:'johnny'},
 steph:{n:'Steph',at:'kw',e:'🌺',ok:["Yesss! Sunset dinner is saved.","You're the best. I told the whole dock.","This is why I live here."],bad:["We're going to call this one 'aged'."],gift:'steph'},
 stephp:{n:"Steph's parents",at:'nj',e:'🥯',ok:["Terrific. You want a bagel? Take a bagel. Take six.","You flew HERE? In THIS traffic?","He parked right out front. Nobody ever finds parking out front."],bad:["We've had worse. In 1987. Your father still talks about it."],gift:'stephp'},
 emilyp:{n:"Emily's parents",at:'mv',e:'⛵',ok:["Splendid. We'll have it on the porch.","Marvelous. The neighbors are pretending not to be jealous.","Emily sent us the chart. Congratulations on the chart."],bad:["How... rustic."],gift:'emilyp'},
 anthony:{n:'Anthony',at:'mur',e:'🐐',ok:["Money. That's dinner AND bragging rights.","The goats watched you land. They're impressed. They're never impressed.","Tie her up, beers are cold."],bad:["The goats wouldn't take it, man."],gift:'anthony'},
 lobkyle:{n:'Lobster Kyle',at:'myr',e:'🦞',ok:["LOBSTER KYLE THANKS YOU. *claw noises*","This is the greatest day of my life since yesterday.","I'm not crying, that's drawn butter."],bad:["Lobster Kyle has pinched for less."],gift:'lobkyle'},
 bobp:{n:'Barnacle Bob',at:'isl',e:'🍤',ok:["You brought fish TO the Shrimp Shack? Bold. I love it.","Straight to the fryer. No ceremony.","Put it on my tab. I also run the tab."],bad:["We'll call it the special."],gift:'bobp'},
 chef:{n:'a riverboat chef',at:'stl',e:'🎲',ok:["The passengers are applauding. The boat is also on fire a little, unrelated."],bad:["I'll put cheese on it."]},
 bride:{n:'a wheat farmer named Earl',at:'ks',e:'🌾',ok:["Never seen the ocean. Smells about how I figured.","My wife cried. Good cry. I think."],bad:["We'll feed it to the combine."]}};
const pplAt=pl=>Object.keys(PEOPLE).filter(k=>PEOPLE[k].at===pl);
/* the weather desk. first answer is the right one, the game shuffles them */
const QUIZ=[
 ['Which cloud makes thunderstorms?',['Cumulonimbus','Cirrus','Stratus'],'Cumulonimbus. The tall mean one.'],
 ['Temperature and dew point are the same. What is likely?',['Fog','Hail','A cold front'],'No spread means the air is full. Hello, fog.'],
 ['On a hot afternoon, a sea breeze blows...',['From sea to land','From land to sea','Straight up'],'Land heats up, air rises, the ocean fills in.'],
 ['A fast-falling barometer usually means...',['Bad weather coming','Clearing skies','Nothing at all'],'Falling pressure, rising trouble.'],
 ['A storm\'s flat anvil top is spreading out along the...',['Tropopause','Stratopause','Dew point'],'It hits the lid of the troposphere and spreads.'],
 ['What scale rates tornadoes?',['Enhanced Fujita','Saffir-Simpson','Beaufort'],'EF0 to EF5. Saffir-Simpson is for hurricanes.'],
 ['A Category 3 hurricane starts at...',['111 mph','96 mph','130 mph'],'111 mph and up is a major hurricane.'],
 ['Hurricanes in the Northern Hemisphere spin...',['Counterclockwise','Clockwise','Either way'],'Thank the Coriolis effect.'],
 ['Where are a hurricane\'s strongest winds?',['The eyewall','The eye','The outer bands'],'Right around the calm part. Nature is rude.'],
 ['Flash, then thunder 10 seconds later. How far?',['About 2 miles','About 10 miles','About half a mile'],'Five seconds per mile.'],
 ['Smooth lens-shaped clouds over mountains mean...',['Mountain waves','Tornadoes','Light winds'],'Lenticulars. Pretty, and very bumpy underneath.'],
 ['Hurricanes need ocean water of at least about...',['80°F','65°F','95°F'],'Around 80 degrees. The Keys call that Tuesday.'],
 ['Which U.S. spot sees the most waterspouts?',['The Florida Keys','Lake Michigan','Cape Cod'],'Hundreds a year. Home field advantage, Captain.'],
 ['In the standard atmosphere, 1,000 feet up is colder by about...',['3.5°F','1°F','10°F'],'Roughly 2 degrees Celsius per thousand feet.'],
 ['Rain that evaporates before it lands is called...',['Virga','Graupel','Mist'],'Virga. Rain with commitment issues.'],
 ['Why are microbursts deadly near a runway?',['Headwind flips to tailwind','They cause fog','They stop the engine'],'You gain speed, then lose it all at once.'],
 ['Which one counts as a cloud ceiling?',['Broken','Few','Scattered'],'Broken or overcast. Few and scattered do not count.'],
 ['High wispy cirrus clouds are made of...',['Ice crystals','Raindrops','Dust'],'It is well below freezing up there.'],
 ['Warm front rain is usually...',['Long and steady','Short and violent','Frozen'],'Slow lift, wide clouds, all-day drizzle.'],
 ['A line of storms ahead of a cold front is a...',['Squall line','Jet streak','Dry slot'],'Go around, not through.'],
 ['The warm dry wind down the east side of the Rockies is a...',['Chinook','Nor\'easter','Mistral'],'Also called the snow eater.'],
 ['A nor\'easter is named for...',['Where its wind comes from','Where it is going','Where it forms'],'Winds are always named for where they come from.'],
 ['Flying from high to low pressure without resetting your altimeter, you are...',['Lower than it says','Higher than it says','Exactly right'],'High to low, look out below.'],
 ['A hook echo on radar can mean...',['A tornado','Light snow','A flock of birds'],'Rotation wrapping rain around itself.'],
 ['A halo around the moon comes from...',['Ice crystals in high clouds','Pollution','Moon dust'],'Thin cirrostratus. Often rain in a day or so.'],
 ['Bigger hail means the storm has...',['Stronger updrafts','Colder ground','Less rain'],'The updraft juggles it until it is too heavy.'],
 ['To see a rainbow, the sun has to be...',['Behind you','In front of you','Straight up'],'Sun at your back, rain in front.'],
 ['The jet stream mostly blows...',['West to east','East to west','North to south'],'That is why flying home from California is quicker.'],
 ['Atlantic hurricane season officially starts...',['June 1','April 1','August 1'],'June 1 to November 30.'],
 ['Lake-effect snow needs cold air over...',['Warmer water','Frozen water','Dry land'],'The lake loads the clouds, the shore gets buried.'],
 ['Hot day, high airport. Your airplane performs...',['Worse','Better','The same'],'Thin air. That is density altitude.'],
 ['Wind "360 at 15" blows from the...',['North','South','West'],'360 is north, and wind is always from.'],
 ['With your back to the wind up here, low pressure is on your...',['Left','Right','Front'],'Buys Ballot\'s law. Works great on boats too.'],
 ['Clear, calm nights feel colder because...',['Heat escapes to space','The moon cools the air','Wind chill'],'No cloud blanket. Watch for morning fog.'],
 ['Which wing has the red light?',['Left','Right','Both'],'Red left, green right. Same as your boat.'],
 ['Runway 27 points roughly...',['West','East','South'],'Add a zero. 270 degrees is west.'],
 ['What actually makes a wing stall?',['Too much angle to the air','Low fuel','A quiet engine'],'Angle of attack. You can stall at any speed.'],
 ['Squawk 7700 means...',['Emergency','Lost radio','Ready to land'],'Let us keep that one in the drawer.']];
/* things you find in Bob's mystery coolers. r is rarity 1 to 4 */
const JUNK=[
 ['flop','One Flip Flop (Left)','🩴',1,'The right one is in another state.'],['token','Moose Lodge Drink Token','🪙',1,'Good for one drink and four stories.'],['bobber','Lucky Bobber','🔴',1,'Has never once been lucky.'],['hotsauce','Unlabeled Hot Sauce','🌶️',1,'Bob says it is hot sauce. Bob is guessing.'],['koozie','Faded Koozie','🥤',1,'Says "Wayne\'s 40th". Nobody knows Wayne.'],['shades','Your Sunglasses','🕶️',1,'From Lorelei\'s. Finally.'],['duck','Captain Duck','🦆',1,'Outranks you.'],['map','Napkin Treasure Map','🗺️',1,'Leads to a Wawa.'],
 ['gnome','Fishing Gnome','🎅',2,'Caught more this year than you have.'],['radio','Haunted Marine Radio','📻',2,'Only picks up one guy. He is so lonely.'],['parrot','Retired Parrot','🦜',2,'Knows one word. It is "invoice".'],['trophy','2nd Place Trophy','🥈',2,'From a one-person contest.'],['compass','Compass That Points to Beer','🧭',2,'Has never been wrong.'],['shell','Conch That Talks Back','🐚',2,'You hear the ocean. The ocean has notes.'],['jacket','Kyle\'s Tiny Coat','🧥',2,'Still does not fit.'],
 ['wrench','Golden Wrench','🔧',3,'Makes engines nervous.'],['pearl','Suspicious Pearl','⚪',3,'It is warm. Why is it warm.'],['deed','Deed to a Sandbar','📜',3,'Yours twice a day, tides permitting.'],['tooth','Megalodon Tooth','🦷',3,'Somebody is missing this.'],['bottle','Message in a Bottle','🍾',3,'It says "stop littering".'],
 ['crown','Crown of the Conch Republic','👑',4,'You are legally a king from mile marker 80 to 82.'],['propel','Mystery Aviator Scarf','🧣',4,'Probably. Bob has a certificate. Bob made the certificate.'],['idol','Solid Gold Shrimp','🍤',4,'The most valuable crustacean on Earth.'],['bobkey','Key to Bob\'s Truck','🗝️',4,'So THAT is how it moves.']];
const TROPHY=[
 ['roll','Barrel of Fun','🌀','Do a barrel roll',250],['loop','Loop de Lobster','➰','Fly a full loop',400],['spin','Spin Doctor','😵','Recover from a spin',500],['dead','Dead Stick','🪂','Land with no engine',5000],['eye','In the Eye','🌀','Reach the eye of a hurricane',4000],['butter5','Bread and Butter','🧈','5 butter landings',500],['butter25','Butter Baron','🏅','25 butter landings',4000],['quiz10','Weather Nerd','🌡️','10 right at the weather desk',500],['quiz50','Chief Meteorologist','⛈️','50 right at the weather desk',5000],['bull','Bullseye','🎯','A perfect cooler drop',500],['high','Nosebleed Seats','🏔️','Climb to 12,000 feet',300],['twist','Too Close','🌪️','Tangle with a tornado and still deliver',800],['jet','After You','🛬','Go around for a jet and land after',400],['n10','Regular','📦','10 deliveries',500],['n50','Fish Express','🚚','50 deliveries',4000],['pals','Everybody Eats','💛','Deliver to every friend',5000],['stamps','Seen It All','🧳','Stamp every landmark',6000],['fishall','Full Cooler','🐟','Log every fish',5000],['junk','Hoarder','🧰','Collect every treasure',8000],['island','Channel 16','📻','Find the island nobody talks about',2500],['fin','Coast to Coast','🌉','Reach San Francisco',5000]];
/* Bob's side bets: one per delivery */
const BETS=[
 {id:'butter',t:'Land it like butter',f:()=>F.grade==='BUTTER',p:.3},
 {id:'high',t:'Get above 8,000 feet',f:()=>F.maxAlt*3.281>8000,p:.2},
 {id:'trick',t:'Do one barrel roll or loop',f:()=>F.stunts>0,p:.2},
 {id:'quiz',t:'Get a weather desk question right',f:()=>F.quizOk>0,p:.15},
 {id:'low',t:'Fly under 110 feet for 10 seconds on the way',f:()=>F.low>10,p:.25},
 {id:'stamp',t:'Fly past a landmark',f:()=>F.stamps.length>0,p:.15},
 {id:'dry',t:'No lightning strikes, no bounces',f:()=>!F.zaps&&!F.bounces,p:.15},
 {id:'fresh',t:'Deliver at 75% fresh or better',f:()=>F.fresh>=75,p:.2}];
/* the fish. r = rarity 1 to 4 */
const FISH=[
 {id:'yellowtail',n:'Yellowtail Snapper',r:1,lb:[1,5],c:['#6fb7d8','#ffd23f','#ffb300'],s:'slim',fact:'Feeds mostly at night, which is why the good trips leave at sunset.'},
 {id:'mutton',n:'Mutton Snapper',r:1,lb:[3,16],c:['#e98b6d','#9fae6a','#d9503f'],s:'deep',fact:'Changes from solid to barred when it stops to rest.'},
 {id:'pinkshrimp',n:'Key West Pink Shrimp',r:1,lb:[5,40],c:['#ff9d8f','#ffc6b8','#f2705f'],s:'shrimp',fact:'Buries itself in the sand all day and comes out at night. Relatable.'},
 {id:'pompano',n:'Pompano',r:1,lb:[1,6],c:['#bcd2d8','#f7e08a','#8fb3bf'],s:'round',fact:'Skips across the surface like a thrown rock when a boat goes by.'},
 {id:'mahi',n:'Mahi-Mahi',r:2,lb:[8,55],c:['#2fc48d','#ffe04a','#1976c5'],s:'mahi',fact:'Lives fast. Most never see a fifth birthday.'},
 {id:'kingfish',n:'King Mackerel',r:2,lb:[8,60],c:['#5f8ea6','#d5e3e8','#3a6278'],s:'long',fact:'A big one is called a smoker, for what it does to your reel.'},
 {id:'grouper',n:'Black Grouper',r:2,lb:[8,80],c:['#6f6a55','#a29a7a','#4a4638'],s:'fat',fact:'Starts life female. Some switch later on.'},
 {id:'lobster',n:'Spiny Lobster',r:2,lb:[1,9],c:['#d8582f','#ffb35c','#8e2f1c'],s:'lob',fact:'Marches across the sea floor single file, like a tiny parade.'},
 {id:'cobia',n:'Cobia',r:2,lb:[15,90],c:['#5d4b3d','#d9cdb8','#38291f'],s:'long',fact:'Follows big rays around, waiting on leftovers.'},
 {id:'wahoo',n:'Wahoo',r:3,lb:[15,110],c:['#2a6fb0','#cfe6f2','#123f73'],s:'long',bars:1,fact:'One of the fastest fish in the sea, and it knows it.'},
 {id:'stonecrab',n:'Stone Crab',r:3,lb:[2,20],c:['#c9603a','#f7d9b8','#2a1c18'],s:'crab',fact:'You keep the claw and the crab goes home. It grows a new one.'},
 {id:'lionfish',n:'Lionfish',r:3,lb:[1,3],c:['#b5473a','#fff0dc','#7a241e'],s:'lion',bars:1,fact:'Invasive, venomous and delicious. Eating them helps the reef.'},
 {id:'hogfish',n:'Hogfish',r:3,lb:[2,20],c:['#e8764f','#ffd9a0','#a83c2c'],s:'hog',fact:'Not a hog. It is a wrasse with a very good publicist.'},
 {id:'tuna',n:'Blackfin Tuna',r:3,lb:[8,45],c:['#24344d','#c9d6de','#8a6b2e'],s:'tuna',fact:'One of the smallest tunas, and warm blooded where it counts.'},
 {id:'tilefish',n:'Golden Tilefish',r:4,lb:[8,50],c:['#58a7a0','#ffd34d','#d47a8a'],s:'long',dots:1,fact:'Digs its own house in the mud, hundreds of feet down.'},
 {id:'sword',n:'Swordfish',r:4,lb:[80,500],c:['#3b4a66','#b9c6d2','#1f2a40'],s:'sword',fact:'Heats its own eyes and brain so it can hunt in the cold and dark.'}];
const fishBy=id=>FISH.find(f=>f.id===id);
const RAR=['','Everyday','Prized','Rare','Legendary'];
