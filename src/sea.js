/* ===== the storm sea. big rolling swells, only on Coast Guard flights. one wave field for the picture and for everything floating on it =====
   the wave math (StormSea) is from Kyle's effects kit */
/* five wave trains crossing each other: peaked crests, broad troughs, and each train swells and dies along its own crest so no line runs to the horizon
   [length, height, direction, phase, fade out distance, how often the crest breaks up] */
/* how hard the water crowds into the crests, and how far the tall ones lean downwind */
const CHOP=9.5,LEAN=.040;
const SWT=[[138,5.9,1.93,.31,2000,.55],[96,3.7,1.30,2,1800,.63],[61,2.25,2.46,4,900,.51],[37,1.05,1.00,1.2,430,.70],[21,.42,2.80,5.1,210,.80]].map(([L,a,b,p,far,e])=>{const k=2*Math.PI/L;return{kx:k*Math.cos(b),kz:k*Math.sin(b),a,w:Math.sqrt(9.81*k),p,far,e}});
const SEA={k:0,want:0,T:0,on:false,N:128,S:32,i:null,j:null,tex:null,grids:null},fx9=n=>n.toFixed(7);
function seaRaw(x,z){let h=0,dx=0,dz=0;for(const q of SWT){const t0=q.kx*x+q.kz*z-q.w*SEA.T+q.p,t=t0-.40*Math.sin(t0),u=.5+.5*Math.sin(t),u14=Math.pow(u,1.4),sh=2*u14*u-.69,g=(q.kx*z-q.kz*x)*q.e+q.p*2.7+q.w*.11*SEA.T,E=.68+.52*Math.cos(g),ds=2.4*u14*Math.cos(t)*(1-.40*Math.cos(t0))*E,dE=-.52*Math.sin(g)*q.e*sh;h+=q.a*E*sh;dx+=q.a*(q.kx*ds-q.kz*dE);dz+=q.a*(q.kz*ds+q.kx*dE)}return[h,dx,dz]}
/* the water that ends up over (x,z) started a little way off: walk back to it, so what floats sits on the picture */
function seaAtXZ(x,z,k){let X=x,Z=z,r;for(let i=0;i<4;i++){r=seaRaw(X,Z);if(i===3)break;const c=CHOP*k*(i?1:.8),m=Math.max(0,r[0]*k),l=LEAN*m*m,nx=x-c*r[1]+.30*l,nz=z-c*r[2]-.954*l;X=(X+nx)/2;Z=(Z+nz)/2}let h=r[0],dx=r[1],dz=r[2];if(SEA.rg){const r=rogueAt(x,z);if(r){h+=r[0];dx+=r[1];dz+=r[2]}}return[h,dx,dz]}
/* how strong it is right here: calm over shallow water, in harbors and by the runways */
const seaK=(x,z)=>SEA.k<.01?0:SEA.k*sm(4,15,-height(x,z));
const calm=(x,z)=>.22*Math.sin(F.t*1.25+x*.03)+.16*Math.sin(F.t*.9+z*.04);
function seaAtP(x,z){const k=seaK(x,z);if(k<.01)return[calm(x,z)*.6,0,0];const r=seaAtXZ(x,z,k);return[r[0]*k,r[1]*k,r[2]*k]}
const seaY=(x,z)=>seaAtP(x,z)[0];
const SEAVS=`#version 300 es
precision highp float;precision highp sampler2D;in vec3 p;uniform mat4 VP;uniform vec3 eye;uniform vec4 uGrid;uniform sampler2D uDep;uniform float uST,uDuty;uniform vec4 uRg;out vec3 Wp,N,C,Big;out float Mt;
void cgw(inout vec3 r,vec2 x,float d,float far,vec2 k,float a,float w,float ph,float e){float f=1.-smoothstep(far*.55,far,d);if(f<.001)return;float t0=dot(x,k)-w*uST+ph,t=t0-.40*sin(t0),u=max(.5+.5*sin(t),.0001),u14=pow(u,1.4),sh=2.*u14*u-.69;vec2 n=vec2(-k.y,k.x);float g=dot(x,n)*e+ph*2.7+w*.11*uST,E=.68+.52*cos(g);r+=f*a*vec3(E*sh,k*(2.4*u14*cos(t)*(1.-.40*cos(t0))*E)+n*(-.52*sin(g)*e*sh));}
void main(){vec2 w=uGrid.xy+p.xz*uGrid.z;vec4 q=texture(uDep,(w/32.+.5)/128.);float d=length(w-eye.xz),k=uDuty*smoothstep(4.,15.,q.x);vec3 s=vec3(0.);
 ${SWT.map(q=>`cgw(s,w,d,${q.far.toFixed(1)},vec2(${fx9(q.kx)},${fx9(q.kz)}),${fx9(q.a)},${fx9(q.w)},${fx9(q.p)},${fx9(q.e)});`).join('')}
 float sw=s.x;vec2 swg=s.yz;
 if(uRg.z>0.){vec2 e=w-uRg.xy,D=vec2(-.30,.954),P=vec2(-D.y,D.x);float a=dot(e,D),l=dot(e,P),g=exp(-l*l/160000.),c=a>0.?1.7:.75,x=exp(-a*a/676.*c),b=a-55.,y=.30*exp(-b*b/676.),h=uRg.z*(x-y)*g,ds=uRg.z*(-2.*a/676.*c*x+2.*b/676.*y)*g;s+=vec3(h,ds*D+h*-2.*l/160000.*P);}
 C=q.xyz;Big=vec3(s.yz*k,s.x*.45*step(.001,k)*smoothstep(0.,.35,k));float up=max(0.,sw*k),lean=${LEAN}*up*up;vec2 at=w+swg*(${CHOP.toFixed(1)}*k)+vec2(-.30,.954)*lean;Wp=vec3(at.x,s.x*k-max(0.,d-1700.)*.0006,at.y);N=vec3(0.,1.,0.);Mt=0.;gl_Position=VP*vec4(Wp,1.);}`;
const SEAFS=(()=>{let s=WFS;const r=(a,b)=>{if(!s.includes(a))throw new Error('sea: '+a);s=s.replace(a,b)};
 r('uniform vec2 uPd;','uniform vec2 uPd;in vec3 Big;uniform float uDuty;');
 r('if(D<-.05)discard;','if(D<-1.2)discard;D=max(D,.05);');
 /* the big swells are real shapes now, so the painted ones step back */
 r('float sw=.020+.105*sea;','float sw=(.020+.105*sea)*(1.-min(uDuty,1.)*.85);');
 r(' g+=gm;',' g+=gm*mix(1.,1.18,min(uDuty,1.));g+=Big.xy*1.12;');
 /* deep navy troughs, petrol faces, and jade where light comes through under the lip */
 r('float tx=clamp(','float du=min(uDuty,1.)*smoothstep(3.,12.,D),face=dot(Big.xy,normalize(v.xz)),lip=smoothstep(-.6,4.2,Big.z+(n2(p*.045)-.5)*1.6);S=mix(S,mix(vec3(.004,.040,.100),mix(vec3(.008,.120,.185),vec3(.022,.44,.37),smoothstep(-.02,.38,face)*lip),smoothstep(-3.0,2.6,Big.z)),du*.92);float tx=clamp(');
 r('vec3 col=mix(base,','base+=vec3(.014,.42,.32)*lit*smoothstep(.0,.30,face)*lip*lip*du*(.55+.7*n2(p*.06+wd*uT*.2));vec3 col=mix(base,');
 /* torn white lips, and a net of foam sliding down the back */
 r('vec3 fc=vec3(.93,.96,.97)','float fo2=0.,thk=1.;if(du>.01){vec2 sd=vec2(-.30,.954),a=vec2(dot(p,sd),dot(p,vec2(-sd.y,sd.x)));float br=nl(a*vec2(.030,.013)+7.,1.,fw*.03),fr_=dot(Big.xy,sd);vec2 wq=vec2(n2(p*.13),n2(p*.13+31.))*2.4;float tear=nl(a*vec2(.050,.27)+wq*.55+vec2(uT*-.22,0.),1.,fw*.27),lc=n2(rt(p,.5)*.37+wq)*.46+nl(rt(p,1.1)*.83+wq,1.,fw*.83)*.32+nl(rt(p,2.3)*1.9,1.,fw*1.9)*.22,bub=lc;float cr2=smoothstep(1.2,3.9,Big.z+(br-.5)*3.6-fr_*1.6),lipf=cr2*smoothstep(.40,.66,lc*.56+tear*.34+cr2*.34);vec2 vq=p*.060+vec2(n2(p*.045),n2(p*.045+9.))*1.5;float ve=1.-abs(2.*nl(vq,1.,fw*.060)-1.),v2=1.-abs(2.*nl(p*.17+vec2(n2(p*.12+3.),n2(p*.12+5.))*1.2,1.,fw*.17)-1.),pt=smoothstep(.30,.54,nl(a*vec2(.012,.020)+3.,1.,fw*.02));float net=(smoothstep(.80,.97,ve)*.8+smoothstep(.82,.98,v2)*.6*(1.-smoothstep(120.,420.,d)))*pt*smoothstep(-2.0,2.2,Big.z)*smoothstep(.34,.60,lc*.65+tear*.35)*(1.-smoothstep(420.,1100.,d));float wr=smoothstep(.53,.74,nl(a*vec2(.0042,.085)+vec2(0.,n2(p*.011)*2.6),1.,fw*.085))*smoothstep(.36,.62,tear*.6+lc*.4)*(1.-smoothstep(900.,2600.,d));/* long white streaks down the wind */fo2=clamp(lipf+net*.92+wr*.40,0.,1.)*du;thk=.84+.24*smoothstep(.30,.70,bub*.6+tear*.4);}vec3 fc=mix(vec3(1.),vec3(1.20,1.32,1.40)*thk,du)*vec3(.93,.96,.97)');
 r('float fo=clamp(cap*.85','float fo=clamp(fo2+cap*mix(.85,.30,du)');
 return s})();
let PSW=null;
function seaInit(){try{PSW=prog(SEAVS,SEAFS,['p']);
 const n=64,P=[];for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++)P.push(i,0,j);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(P),gl.STATIC_DRAW);
 const ix=hole=>{const I=[],w=2*n+1;for(let j=-n;j<n;j++)for(let i=-n;i<n;i++){if(hole&&i>=-hole&&i<hole&&j>=-hole&&j<hole)continue;const a=(j+n)*w+i+n;(i+j)&1?I.push(a,a+w,a+1,a+1,a+w,a+w+1):I.push(a,a+w+1,a+1,a,a+w,a+w+1)}const b=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);return{b,n:I.length}};
 SEA.vb=vb;SEA.full=ix(0);SEA.ring=ix(30);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);
 SEA.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,SEA.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,SEA.N,SEA.N,0,gl.RGBA,gl.FLOAT,new Float32Array(SEA.N*SEA.N*4));for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.REPEAT]])gl.texParameteri(gl.TEXTURE_2D,k,v)}catch(e){PSW=null;SEA.err=String(e.message||e);if(window.console)console.warn('storm sea off:',e.message)}}
const md_=(a,n)=>((a%n)+n)%n;
function seaCell(i,j,o,q){const x=i*SEA.S,z=j*SEA.S,w=wat(x,z);o[q]=cl(-height(x,z),-4,30);o[q+1]=w[0];o[q+2]=w[1];o[q+3]=1}
/* a little map of how deep the water is around the plane. it wraps, so only the new edge gets worked out as you fly */
function seaMap(px,pz){const N=SEA.N,H=N/2,ci=Math.round(px/SEA.S),cj=Math.round(pz/SEA.S);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,SEA.tex);
 if(SEA.w!==W||SEA.i==null||Math.abs(ci-SEA.i)>=H||Math.abs(cj-SEA.j)>=H){const o=new Float32Array(N*N*4);for(let j=cj-H;j<cj+H;j++)for(let i=ci-H;i<ci+H;i++)seaCell(i,j,o,(md_(j,N)*N+md_(i,N))*4);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,N,N,gl.RGBA,gl.FLOAT,o);SEA.i=ci;SEA.j=cj;SEA.w=W}
 else{let n=0;while(SEA.i!==ci&&n++<3){const s=Math.sign(ci-SEA.i);SEA.i+=s;const i=s>0?SEA.i+H-1:SEA.i-H,o=new Float32Array(N*4);for(let j=SEA.j-H;j<SEA.j+H;j++)seaCell(i,j,o,md_(j,N)*4);gl.texSubImage2D(gl.TEXTURE_2D,0,md_(i,N),0,1,N,gl.RGBA,gl.FLOAT,o)}
  n=0;while(SEA.j!==cj&&n++<3){const s=Math.sign(cj-SEA.j);SEA.j+=s;const j=s>0?SEA.j+H-1:SEA.j-H,o=new Float32Array(N*4);for(let i=SEA.i-H;i<SEA.i+H;i++)seaCell(i,j,o,md_(i,N)*4);gl.texSubImage2D(gl.TEXTURE_2D,0,0,md_(j,N),N,1,gl.RGBA,gl.FLOAT,o)}}
 gl.activeTexture(gl.TEXTURE0)}
const seaOn=()=>!!(PSW&&F&&F.duty&&SEA.k>.02&&mode!=='walk'&&mode!=='talk');
function drawSea(U1){seaMap(F.x,F.z);U1(PSW);const u=PSW.u;gl.uniform1f(u.uDuty,SEA.k);gl.uniform1f(u.uST,SEA.T);{const r=SEA.rg;gl.uniform4f(u.uRg,r?r.cx||0:0,r?r.cz||0:0,r?r.k||0:0,0)}gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,SEA.tex);gl.uniform1i(u.uDep,3);gl.activeTexture(gl.TEXTURE0);attr(1);
 gl.bindBuffer(gl.ARRAY_BUFFER,SEA.vb);gl.vertexAttribPointer(0,3,gl.FLOAT,false,12,0);for(const[s,g]of[[4,SEA.full],[8,SEA.ring],[16,SEA.ring],[32,SEA.ring]]){const q=s*2;gl.uniform4f(u.uGrid,Math.round(F.x/q)*q,Math.round(F.z/q)*q,s,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.b);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0)}
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);attr(4)}
