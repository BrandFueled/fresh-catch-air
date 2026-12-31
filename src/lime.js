/* ===== the run to the floating bar: Donny overhead, a wake behind, and a round with all three ===== */
const BAR={x:-420,z:BT.z0-BT.D+900},VIEWS=[[25,12.5],[13,6.5],[46,24]];
/* a spot on the bar, measured from its middle: x to the right, z toward whoever is arriving */
const barAt=(b,lx,lz)=>{const c=Math.cos(b.barPs),s=Math.sin(b.barPs);return[BAR.x+c*lx-s*lz,BAR.z+s*lx+c*lz]};
function limeMesh(){if(meshes.tbbar)return;const M=MB(),lime=[.46,.82,.20],dk=[.16,.50,.18],or=[1,.55,.28],trim=[.62,.86,.80],wd=[.66,.48,.28],fl=[.86,.95,.16];
 M.box(0,-.5,1,25,1.2,17,[.10,.36,.38]);M.box(0,.7,1,25.4,.5,17.4,[.90,.90,.86]);for(let k=-12;k<=12;k+=2)M.box(k,-.1,9.65,.3,1.1,.2,[.92,.92,.88]);
 M.box(0,1.2,-2,20,4.6,7,lime);for(let h=1.9;h<5.6;h+=.7)M.box(0,h,1.52,20.05,.06,.04,dk);M.box(0,5.8,-1.5,22.6,.35,9.4,trim);M.box(0,6.15,-1.5,22,.18,8.8,[.20,.26,.30]);
 for(const x of[-10,10])M.box(x,1.2,1.5,.3,4.6,.2,or);
 /* the windows, shutters thrown open */for(const x of[-7.8,-4.8,4.8,7.8]){M.box(x,2.4,1.55,1.3,2.3,.08,[.10,.20,.24]);M.box(x,4.7,1.57,1.5,.18,.1,or);M.box(x,2.25,1.57,1.5,.18,.1,or);for(const s of[-1,1])M.box(x+s*.98,2.4,1.62,.55,2.3,.1,dk)}
 /* the serving hatch and counter */M.box(0,2.3,1.53,5.6,2.2,.06,[.12,.10,.08]);M.box(0,2.2,2.0,6.2,.18,1,wd);M.box(0,1.2,1.9,6,1,.5,or);for(let k=-4;k<=4;k++)M.cone(k*.55,3.5+(k%2)*.25,1.64,.13,.09,.5,8,pick3(Math.abs(k)*.37,[[.9,.6,.15],[.2,.6,.4],[.75,.2,.2]]));
 M.box(0,4.75,1.62,6.6,1,.12,[.08,.34,.16]);txt(M,'LIME TIME',[0,5.25,1.72],[1,0,0],[0,1,0],.68,[1,1,.92],0,1.3);
 for(const x of[-11.6,11.6])M.bar([x,1.2,3.6],[x,5.8,2.8],.09,[.9,.9,.9]);
 /* lime floats tied off alongside, with customers */for(let k=0;k<6;k++){const x=13.6+(k%2)*2.6,z=-4+Math.floor(k/2)*4.4;M.bar([x,.2,z-1.5],[x,.2,z+1.5],.55,fl);M.blob(x,.2,z-1.6,.55,.5,.4,fl,8,5);M.blob(x,.2,z+1.6,.55,.5,.4,fl,8,5);if(k%3!==2){M.blob(x,.95,z,.35,.5,.3,pick3(k*.29,[[.85,.25,.2],[.15,.35,.75],[.98,.95,.9]]),8,5);M.blob(x,1.6,z,.24,.26,.24,[.78,.55,.40],8,5)}}
 meshes.tbbar=mesh(M.o);const C=MB();C.box(0,0,0,.34,.22,.16,[.08,.08,.09]);C.cone(0,.04,.06,.07,.07,.08,10,[.25,.3,.36]);meshes.tbcam=mesh(C.o)}
function donnyPlane(){if(!meshes.tbdonny)meshes.tbdonny=mesh(bake(buildPlane(PLANES[2],PAINT[4])))}
function goHome(b){const z=BT.z0-BT.D;b.home=1;b.done=0;b.v=0;b.sx=0;b.st=0;b.barPs=Math.atan2(BAR.x-b.x,-(BAR.z-b.z));b.ps=b.barPs;chapSay(runOf(b).home,runOf(b).homeWho||'Thomas',5)}
/* Donny, checking in from upstairs, straight across the bow */
function donnyTick(b,dt){const q=b.dn;if(!q){const far=(BT.z0-b.z)/BT.D;if(!b.home&&far>.59&&far<.68){b.dn={t:0};donnyPlane()}return}if(q.done)return;q.t+=dt;const f=[Math.sin(b.ps),-Math.cos(b.ps)],r=[-f[1],f[0]],s=q.t-4.2,lat=-(s*8+s*s*s*1.5),fwd=38+Math.max(0,q.t-6)*14;
 q.x=b.x+f[0]*fwd+r[0]*lat;q.z=b.z+f[1]*fwd+r[1]*lat;q.y=13.5+Math.abs(lat)*.05;q.ps=b.ps-1.5708;q.bank=Math.sin(q.t*3)*.12+(q.t>6?.5:0);
 if(q.t>2.6&&!q.said){q.said=1;burstN(.5,.16,240,'lowpass');chapSay(b.drinks?"Thomas! From up here your wake is spelling your drink order, son. Cursive.":"Thomas! Not ONE drink? Blink twice if the sober people have you.",'Donny',5.5)}if(q.t>10)q.done=1}
function wakeTick(b,dt){b.tr=b.tr||[];b.trT=(b.trT||0)-dt;if(!b.air&&b.v>4&&b.trT<=0){b.trT=.08;const f=[Math.sin(b.ps),-Math.cos(b.ps)];b.tr.push({x:b.x-f[0]*6.6,z:b.z-f[1]*6.6,ps:b.ps,v:b.v,t:b.t});if(b.tr.length>36)b.tr.shift()}}
function boatSprites(spr,amb){const b=F&&F.boat;if(!b||!b.tr)return;const k0=.45+.55*amb,w=a=>[.94*k0,.98*k0,k0,a],lane=(x,z,ps,wd,ln,a)=>{const sx=Math.cos(ps),sz=Math.sin(ps);spr(x,.3,z,1,w(a),1,[[sx*wd,0,sz*wd],[sz*ln,0,-sx*ln]])};
 for(const p of b.tr){const age=b.t-p.t,q=1-age/2.9;if(q<=0)continue;const a=q*Math.min(1,p.v/16),ln=1.5+p.v*.06,sx=Math.cos(p.ps),sz=Math.sin(p.ps);lane(p.x,p.z,p.ps,1.7+age*1.5,ln,a*.55);for(const e of[-1,1]){const o=2.2+age*6.5;lane(p.x+sx*o*e,p.z+sz*o*e,p.ps-e*.16,.8+age*.7,ln*1.2,a*.6)}}
 if(!b.air&&b.v>14){const f=[Math.sin(b.ps),-Math.cos(b.ps)];for(const e of[-1,1])for(let j=0;j<4;j++)lane(b.x+f[0]*(3.5-j*2.6)-f[1]*e*(1.9+j*.5),b.z+f[1]*(3.5-j*2.6)+f[0]*e*(1.9+j*.5),b.ps-e*.2,.55+j*.2,1.9,(.5-j*.09)*Math.min(1,b.v/30))}}
/* tied up: three drinks, three grins and one photograph */
function barScene(b,dt){b.scene=(b.scene||0)+dt;const t=b.scene,[dx,dz]=barAt(b,-17,7);b.x=dx;b.z=dz;b.y=Math.sin(b.t*2.1)*.06;b.ps=wrapA(b.barPs);b.v=0;b.tr=[];
 const R=runOf(b);if(!b.said.ui){b.said.ui=1;const e=$('#boat');if(e)e.style.display='none'}R.lines.forEach(([at_,who,text],i)=>{if(t>=at_&&!b.said['l'+i]){b.said['l'+i]=1;chapSay(text,who,3)}});
 const e=barAt(b,.2,14.6),a=barAt(b,.1,4.5);PH={ex:[e[0],3.6,e[1]],at:[a[0],2.85,a[1]],fov:innerWidth<innerHeight?1.05:.8,noPlane:1};F.x=BAR.x;F.z=BAR.z;F.y=2;
 const snap=R.lines[R.lines.length-1][0]+2;
 if(t>snap&&!b.shot){b.shot=1;flash=0;draw(0);F.photo=grab(720,620);flash=.9;burstN(.05,.35,3800,'highpass');setTimeout(()=>burstN(.05,.25,2600,'highpass'),70)}
 if(t>snap+1.2&&!b.card){b.card=1;boatEnd()}}
function barDraw(P,b,t){if(!b.home)return;if(runOf(b).dest==='dock'){dockMesh();const a=axes(b.barPs,0,0);put(P,meshes.tbdock,basis(a.r,a.u,a.f,[BAR.x,0,BAR.z],1));if(b.scene!=null)for(const[k,lx,lz,o]of DOCKCAST[b.run]){const[x,z]=barAt(b,lx,lz);person(P,hostMesh(k==='kyle'?KY_():k),x,1.2,z,b.barPs+Math.PI,o)}return}limeMesh();tentMesh();const at=(x,z,y,ps,s=1)=>{const a=axes(ps,0,0);return basis(a.r,a.u,a.f,[x,y,z],s)};put(P,meshes.tbbar,at(BAR.x,BAR.z,Math.sin(t*1.1)*.05,b.barPs));
 if(b.scene==null)return;LOOK.me_s={...LOOK.me,grin:1};LOOK.kyle_s={...LOOK.kyle,grin:1};const face=b.barPs+Math.PI,lift=Math.max(0,Math.sin(t*1.7))*.18;
 for(const[k,lx,lz,o,glass]of[['thomas',-1.35,4.3,{arm:.9+lift,el:1.25,arm2:.15},.82],['me_s',.05,4.1,{arm:.15,arm2:.9+lift,el2:1.25},-.82],['kyle_s',1.3,4.9,{arm:.85+lift,el:1.25,arm2:1.55,el2:.15,out2:.25},.82]]){const[x,z]=barAt(b,lx,lz);person(P,hostMesh(k),x,1.2,z,face,o);const[gx,gz]=barAt(b,lx+glass*.42,lz+.55);put(P,meshes.coco,at(gx,gz,2.3+lift*.6,b.barPs,.022))}
 if(!b.shot){const[x,z]=barAt(b,.82,5.65);put(P,meshes.tbcam,at(x,z,2.55,b.barPs))}}
