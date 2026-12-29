/* ===== looking around, the cockpit, and one particular charter boat ===== */
let look=null,ctlNext=null;const LK={y:0,p:0,h:0},EYE={cub:[0,1.02,-.30],c172:[0,1.04,-.25],bvr:[0,1.20,-.40],goose:[0,1.38,-1.15]};
const inCk=()=>view===2&&(mode==='fly'||mode==='pause')&&F.done!==2&&F.done!==4;
/* second finger down anywhere: drag to look, let go and it drifts home */
function lookStart(e){look={id:e.pointerId,x:e.clientX,y:e.clientY};LS.set('looked',1)}
function lookMove(e){const c=view===2;LK.y=cl(LK.y-(e.clientX-look.x)*.0085,c?-2:-3.6,c?2:3.6);LK.p=cl(LK.p+(e.clientY-look.y)*.006,c?-.9:-.6,c?.8:1.25);look.x=e.clientX;look.y=e.clientY;LK.h=.35}
function lookEase(dt){if(look)return;if((LK.h-=dt)>0)return;const k=Math.exp(-dt*4);LK.y*=k;LK.p*=k;if(Math.abs(LK.y)+Math.abs(LK.p)<.002)LK.y=LK.p=0}
/* ask once, before the first flight on this phone */
function withCtl(fn){if(LS.get('ctl',0))return fn();ctlNext=fn;card(`<div class="sheet end"><h2>How do you want to climb?</h2><button class="go" data-ctl="pull">Pull down<small>Like a real plane</small></button><button data-ctl="push">Push up<small>Point where you want to go</small></button><p class="fine">You can switch any time in Settings.</p></div>`,'mid')}
function setCtl(v){inv=v==='pull';LS.set('inv',inv);LS.set('ctl',1);const f=ctlNext;ctlNext=null;if(f)f()}
/* ---- cockpit: everything is measured from the pilot's eyes, nose to -z ---- */
const GA=[[-.078,'KNOTS'],[.112,'FEET']],GY=-.395,GR=.088,GZ=-.742;
function dial(M,x,y,r,n,z=GZ){const f=(R,c,d)=>{for(let i=0;i<30;i++){const a=i/30*6.2832,b=(i+1)/30*6.2832;M.tri([x,y,z+d],[x+Math.cos(a)*R,y+Math.sin(a)*R,z+d],[x+Math.cos(b)*R,y+Math.sin(b)*R,z+d],c,2)}};f(r*1.10,[.42,.44,.46],0);f(r,[.035,.045,.055],.002);
 for(let i=0;i<=n;i++){const a=3.927-i/n*4.712,c=Math.cos(a),s=Math.sin(a),l=i%2?.86:.80,w=r*.022;M.quad([x+c*r*l-s*w,y+s*r*l+c*w,z+.004],[x+c*r*l+s*w,y+s*r*l-c*w,z+.004],[x+c*r*.95+s*w,y+s*r*.95-c*w,z+.004],[x+c*r*.95-s*w,y+s*r*.95+c*w,z+.004],[.92,.94,.92],2)}}
function buildCockpit(p,paint){const M=MB(),O=MB(),S=SPEC[p.id],st=FUS[p.id],c=paint.a,ac=paint.b,g=p.id==='goose',w=g?.80:p.id==='bvr'?.70:.58,pan=[.17,.18,.20],trim=[.86,.80,.68],dk=[.10,.11,.12];
 /* dash */
 M.quad([-w,-1.1,-.75],[w,-1.1,-.75],[w,-.268,-.75],[-w,-.268,-.75],pan);M.quad([-w,-.272,-.70],[w,-.272,-.70],[w*.96,-.245,-1.12],[-w*.96,-.245,-1.12],dk);M.quad([-w,-.29,-.70],[w,-.29,-.70],[w,-.272,-.70],[-w,-.272,-.70],[ac[0]*.9,ac[1]*.9,ac[2]*.9]);M.quad([-w,-.29,-.75],[w,-.29,-.75],[w,-.29,-.70],[-w,-.29,-.70],dk);
 for(const q of GA){dial(M,q[0],GY,GR,q[1]==='KNOTS'?8:10);txt(M,q[1],[q[0],GY-GR*.80,GZ+.006],[1,0,0],[0,1,0],.0115,[.62,.70,.70],2)}
 dial(M,.265,-.345,.042,6);dial(M,.265,-.445,.042,6);dial(M,-.235,-.345,.042,6);dial(M,-.235,-.445,.042,6);for(const s of[-1,1])for(let k=0;k<2;k++)M.quad([s*.25+.013-.02,-.345-k*.1-.004,GZ+.006],[s*.25+.013+.02,-.345-k*.1+.012,GZ+.006],[s*.25+.013+.02,-.345-k*.1+.016,GZ+.006],[s*.25+.013-.02,-.345-k*.1,GZ+.006],[1,.55,.2],2);
 txt(M,'NO FISHING FROM THE WING',[.02,-.515,GZ+.006],[1,0,0],[0,1,0],.0135,[.9,.86,.72],2);
 for(let k=0;k<5;k++)M.box(-.10+k*.055,-.575,-.735,.012,.024,.02,[.75,.77,.79]);
 /* frame, roof, doors */
 const tb=(a,b,r,k=trim)=>M.bar(a,b,r,k);
 for(const s of[-1,1]){tb([s*w,-.26,-.86],[s*w*.86,.40,-.42],.017);tb([s*w*.62,-.24,-1.02],[s*w*.40,.41,-.50],.0095);tb([s*w,-.24,-.8],[s*w,-.24,.95],.022);tb([s*w*.86,.40,-.42],[s*w*.90,.40,.95],.022);tb([s*w,-.24,.38],[s*w*.88,.40,.42],.017);
  M.quad([s*w,-1,-.95],[s*w,-1,1],[s*w,-.24,1],[s*w,-.24,-.95],[c[0]*.80,c[1]*.80,c[2]*.80]);M.box(s*(w-.03),-.44,-.1,.05,.05,.42,dk)}
 M.quad([-w*.86,.41,-.46],[w*.86,.41,-.46],[w*.9,.42,1],[-w*.9,.42,1],[.88,.85,.78]);tb([-w*.86,.40,-.45],[w*.86,.40,-.45],.024);M.quad([-w,-1,1],[w,-1,1],[w,.42,1],[-w,.42,1],[.30,.31,.33]);M.quad([-w,-1,-.95],[w,-1,-.95],[w,-1,1],[-w,-1,1],[.22,.21,.20]);
 /* what you see of your own airplane */
 O.loft(st.slice(0,S.cab[0]+1),26,(i,s)=>s>.80?[[.15,.17,.19],0]:[ac,11],0,.84);
 for(const s of[-1,1]){foil(O,[s*w*1.06,S.y,S.le,S.ch],[s*S.s*.80,S.y+.02,S.le,S.ch],.22,0,1,c,mix3(c,[1,1,1],.35));foil(O,[s*S.s*.80,S.y+.02,S.le,S.ch],[s*S.s,S.y+.02,S.le+.1,S.ch*.9],.22,0,1,ac,ac);O.box(s*S.s,S.y,S.le+S.ch*.3,.16,.12,.3,s<0?[1,.12,.1]:[.1,1,.35],12);
  if(S.strut){const r=st[5][1],q=S.s*.57;O.bar([s*r*1.0,-.4,-.8],[s*q,S.y-.03,S.le+.5],.07,c,11);O.bar([s*r*1.0,-.4,-.62],[s*q,S.y-.03,S.le+S.ch*.62],.055,c,11)}
  if(g){O.loft([[-3.4,.40,.40,S.y+.02],[-3.2,.64,.64,S.y+.02],[-2.3,.66,.66,S.y+.02],[-1.6,.5,.5,S.y],[-.3,.06,.12,S.y+.06]],18,(i)=>i<1?[[.68,.71,.75],11]:i<2?[ac,11]:[c,11],s*2.2);O.loft([[-1.7,.04,.04,.15],[-1.2,.26,.24,.05],[.2,.28,.24,.05],[1.2,.05,.06,.2]],12,()=>[c,11],s*5.6);for(const z of[-.7,.3])O.bar([s*5.6,.25,z],[s*5.6,S.y,z],.05,c)}}
 const N=MB();N.tri([-.0045,-.016,0],[.0045,-.016,0],[0,GR*.80,0],[1,.48,.16],2);N.quad([-.007,-.007,.001],[.007,-.007,.001],[.007,.007,.001],[-.007,.007,.001],[.85,.87,.88],2);
 return{in:M.o,out:O.o,ndl:N.o}}
function loadCockpit(p,paint){const b=buildCockpit(p,paint);for(const k of['ckI','ckO','ckN','ckD'])free(meshes[k]);meshes.ckI=mesh(b.in);meshes.ckO=mesh(b.out);meshes.ckN=mesh(b.ndl);meshes.ckD=null;F.dg=''}
/* drawn last, on top of the finished outside world, with its own close-up lens */
function drawCockpit(U1,VPc,shut,amb,wetK,snowK,dt){const m=F.PM,E=EYE[F.p.id],e=mul(m,rotX(0,E[0],E[1],E[2])),kt=Math.round(F.V*1.944),ft=Math.max(0,F.altFt||0);
 gl.disable(gl.BLEND);gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);attr(4);U1(P1);gl.uniformMatrix4fv(P1.u.VP,false,VPc);gl.uniform1f(P1.u.uShOn,0);
 put(P1,meshes.ckO,m);if(F.rpm<.3)for(const p of meshes.props)put(P1,meshes.prop,mul(m,rotZ(F.spin||0,p[0],p[1],p[2])));put(P1,meshes.ckI,e);
 const nd=(x,t)=>put(P1,meshes.ckN,mul(e,rotZ(-(t*4.712-2.356),x,GY,GZ+.009)));nd(GA[0][0],cl(kt/(F.p.vmax*1.944*1.35),0,1.02));nd(GA[1][0],(ft%1000)/1000);
 const dg=kt+'|'+Math.round(ft/10)*10;if(dg!==F.dg&&frameN%4===0||!meshes.ckD){F.dg=dg;free(meshes.ckD);const M=MB(),[a,b]=dg.split('|');txt(M,a,[GA[0][0],GY-GR*.52,GZ+.006],[1,0,0],[0,1,0],.027,[1,.80,.32],2,1.1);txt(M,b,[GA[1][0],GY-GR*.52,GZ+.006],[1,0,0],[0,1,0],b.length>4?.022:.026,[1,.80,.32],2,1.1);meshes.ckD=mesh(M.o)}put(P1,meshes.ckD,e);
 /* a lucky mahi on a string, because of course */
 const T0=performance.now()/1000,L=F.lure||(F.lure={a:0,v:0});L.v+=(-(L.a+cl(F.ph,-1.1,1.1))*16-L.v*2.2+(Math.random()-.5)*(F.turb*60+F.rpm*1.2))*Math.min(dt,.04);L.a=cl(L.a+L.v*Math.min(dt,.04),-1.3,1.3);const h=mul(e,rotZ(L.a,.155,.395,-.60));put(P1,meshes.ckS,h);put(P1,meshes.lure,mul(mul(h,rotY(Math.sin(T0*.7)*.35,0,-.115,0)),new Float32Array([.68,0,0,0,0,.68,0,0,0,0,.68,0,0,0,0,1])));
 /* rain on the glass, blown up and out by the wind */
 const q=[],T=performance.now()/1000,n=Math.round(70*Math.min(1,wetK)+(snowK?45:0)),v=F.air?1:.25;for(let i=0;i<n;i++){const lf=.5+hs(i,7)*.9,t=T/lf+hs(i,3),j=Math.floor(t),u=t-j,x0=(hs(i,j%97)-.5)*1.1,y0=-.17+hs(j%89,i)*.5,x=x0*(1+u*.35*v),y=y0+u*u*.16*v,z=-1.0+(y+.2)*.62,r=.0035+hs(i,5)*.0045,s=snowK?1:1+u*3*v,p=(a,b,c)=>[e[0]*a+e[4]*b+e[8]*c+e[12],e[1]*a+e[5]*b+e[9]*c+e[13],e[2]*a+e[6]*b+e[10]*c+e[14]],o=p(x,y,z),k=(snowK?.75:.42)*(1-u);
  q.push({x:o[0],y:o[1],z:o[2],a:[e[0]*r,e[1]*r,e[2]*r],b:[e[4]*r*s+e[0]*x0*r*s,e[5]*r*s+e[1]*x0*r*s,e[6]*r*s+e[2]*x0*r*s],c:snowK?[amb,amb,amb,k]:[.62*amb+.2,.70*amb+.2,.78*amb+.22,k]})}
 gl.enable(gl.BLEND);gl.depthMask(false);shut(q,VPc)}
/* ---- Got Fishues ---- */
function buildFishues(){const M=MB(),k=2.1,h=[.06,.30,.52],w=[1,.98,.92];boat(M,0,0,0,h,k);for(const s of[-1,1]){const U=nrm([s*.6,1.5,0]);txt(M,'GOT FISHUES',[s*1.76*k,.62*k,1.5*k],[0,0,-s],U,.62*k,w,0,1.1)}txt(M,'GOT FISHUES',[0,.98*k,5.03*k],[1,0,0],[0,1,0],.30*k,w,0,1.1);txt(M,'GOT',[0,4.23*k,1.05*k],[1,0,0],[0,0,-1],.52*k,w,0,1.15);txt(M,'FISHUES',[0,4.23*k,2.1*k],[1,0,0],[0,0,-1],.42*k,w,0,1.15);return M.o}
/* park her on open water where you pass right by, going out of Islamorada or coming home */
function placeFishues(){F.gf=null;const i=W.ap.findIndex(a=>a.id==='isl');if(i<0||W.job.quick)return;const wet=(x,z)=>{for(const a of[-16,0,16])for(const b of[-16,0,16])if(height(x+a,z+b)>-.8)return false;return true};for(let n=0;n<30;n++)for(const x of[62,-62,95,-95,130,170,210]){if(W.float&&Math.abs(x+145)<60)continue;const z=i?W.ap[1].z+560+n*45:-820-n*45;if(wet(x,z)){F.gf={x,z,ry:x>0?.5:-.5};return}}}
function drawFishues(P,sd){const g=F.gf;if(!g)return;const d=Math.hypot(g.x-F.x,g.z-F.z);if(d>(sd?600:3600))return;const y=.2*Math.sin(F.t*1.3),A=axes(g.ry,Math.sin(F.t*1.1)*.02,Math.sin(F.t*.9)*.03);put(P,meshes.fishues,basis(A.r,A.u,A.f,[g.x,y,g.z],1));if(sd||d>520)return;const c=Math.cos(g.ry),s=Math.sin(g.ry),at=(a,b)=>[g.x+a*c-b*s,g.z+a*s+b*c],t=F.t*7,yw=Math.atan2(F.x-g.x,-(F.z-g.z));for(const[k,a,b,o]of[['reg1',-2.6,8,0],['keep',2.4,8.6,1],['reg2',0,-6,2]]){const p=at(a,b);person(P,meshes[k],p[0],y+2.75,p[1],yw,{arm:2.75+Math.sin(t+o)*.35,arm2:o===1?2.8+Math.cos(t)*.35:.3})}}
function fishuesTick(){const g=F.gf;if(!g||g.hi||!F.air||Math.hypot(g.x-F.x,g.z-F.z)>300||F.y>260)return;g.hi=1;F.cap={t:'The crew of the Got Fishues says hi',u:F.t+5};for(const t of[0,.42])for(const f of[233,294])beep(f,.3,.07,'sawtooth',t)}
/* the lucky mahi, seen side on, hanging by its lip */
function buildLure(){const M=MB(),y=[1,.86,.22],g=[.16,.70,.52],b=[.12,.46,.82],P=[[0,.004],[-.012,.018],[-.032,.026],[-.062,.022],[-.094,.010],[-.108,.005]];for(const s of[-1,1]){for(let i=0;i<P.length-1;i++){const[a,u]=P[i],[c,v]=P[i+1],z=s*.004;M.quad([0,a,z],[u,a,z*.5],[v,c,z*.5],[0,c,z],g,0);M.quad([0,a,z],[-u*.8,a,z*.5],[-v*.8,c,z*.5],[0,c,z],y,0)}M.quad([.018,-.014,s*.002],[.040,-.030,s*.002],[.030,-.080,s*.002],[.010,-.094,s*.002],b,0);M.tri([0,-.104,s*.002],[.030,-.142,s*.002],[.004,-.118,s*.002],b);M.tri([0,-.104,s*.002],[-.024,-.140,s*.002],[.004,-.118,s*.002],b);M.box(.006,-.020,s*.0055,.007,.007,.002,[.03,.04,.05])}return M.o}
