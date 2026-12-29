/* ===== renderer ===== */
const COM=`uniform vec3 uTop,uHor,uSun,uSunC;uniform float uT,uFog,uFlash,uAmb,uNight,uSnow;uniform vec2 uWind;uniform vec3 eye;
vec3 skyc(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uTop,1.-exp(-h*3.2));float s=max(dot(d,uSun),0.);float lo=1.-smoothstep(0.,.5,uSun.y);c+=uSunC*(pow(s,5.)*(.10+.16*lo)+pow(s,50.)*.32);return c;}
vec3 grade(vec3 c){c=clamp(c,0.,1.);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.12);c=clamp(c,0.,1.);return mix(c,c*c*(3.-2.*c),.32);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;
const VS=`#version 300 es
in vec3 p,n,c;in float m;uniform mat4 VP,M;out vec3 Wp,N,C;out float Mt;void main(){vec4 w=M*vec4(p,1.);Wp=w.xyz;N=mat3(M)*n;C=c;Mt=m;gl_Position=VP*w;}`;
const HEAD=`#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 Wp,N,C;in float Mt;out vec4 o;uniform float uFar,uDrop;uniform sampler2DShadow uSh;uniform mat4 uSM;uniform float uShOn;${COM}
vec3 fogit(vec3 col,vec3 v,float d){float g=d*uFog;g=max(1.-exp(-g*g),smoothstep(13000.,21000.,d));vec3 f=v;f.y=max(f.y,.015);return mix(col,skyc(f),clamp(g,0.,1.));}
float shade(vec3 w){if(uShOn<.01)return 1.;vec3 q=(uSM*vec4(w,1.)).xyz*.5+.5;float e=max(abs(q.x-.5),abs(q.y-.5));if(e>.495||q.z>1.)return 1.;float s=0.,r=1./1536.;s+=texture(uSh,vec3(q.xy+vec2(-.7,-.3)*r,q.z));s+=texture(uSh,vec3(q.xy+vec2(.3,-.7)*r,q.z));s+=texture(uSh,vec3(q.xy+vec2(.7,.3)*r,q.z));s+=texture(uSh,vec3(q.xy+vec2(-.3,.7)*r,q.z));return mix(1.,mix(s*.25,1.,smoothstep(.40,.495,e)),uShOn);}
vec3 amb(vec3 n){return mix(vec3(.32)+uHor*.27,vec3(.40)+uTop*.42,n.y*.5+.5)*uAmb;}`;
const FS=HEAD+`
void main(){vec3 v=Wp-eye;float d=length(v);v/=d;if(uFar>.5&&length(Wp.xz-eye.xz)<uFar)discard;vec3 n=normalize(N);if(dot(n,v)>0.&&Mt<.5)n=-n;vec3 c=C;int m=int(Mt+.5);vec2 w=Wp.xz;float hy=Wp.y+uDrop;float nr=1.-smoothstep(120.,700.,d),spec=0.,refl=0.;vec3 glow=vec3(0.);
 if(m==6){float a=n2(w*.045),b=n2(w*.21);c*=.80+a*.24+b*.16;c+=(n2(w*1.4)-.5)*.10*nr;c=mix(c,c*vec3(1.16,1.06,.78),smoothstep(.55,.8,n2(w*.016+9.)));float s=1.-smoothstep(1.25,2.3,hy+(a-.5)*1.4+(b-.5)*.6);vec3 sand=vec3(.95,.87,.68)*(.93+n2(w*.8)*.09);sand=mix(sand,sand*vec3(.72,.70,.66),1.-smoothstep(.15,.7,hy));c=mix(c,sand,s);}
 else if(m==9){float a=n2(w*.03);c*=.78+a*.3+n2(w*.3)*.14;c=mix(c,vec3(.62,.56,.30),smoothstep(.5,.8,n2(w*.012)));c=mix(c,vec3(.20,.22,.13),1.-smoothstep(.0,.6,hy));float g=n2(w*.02-uWind*uT*.06);c*=.92+g*.16;}
 else if(m==1){vec2 q=w/vec2(150.,190.);vec2 id=floor(q),f=fract(q);float r=h2(id),r2=h2(id+31.);vec3 k=r<.26?vec3(.80,.64,.26):r<.52?vec3(.34,.50,.18):r<.66?vec3(.47,.35,.22):r<.84?vec3(.52,.62,.24):vec3(.86,.74,.34);float t=r2<.5?w.x:w.y;float row=sin(t*1.9);k*=1.+row*.09*(1.-smoothstep(50.,260.,d));k*=1.+sin(t*.35)*.04*(1.-smoothstep(300.,1200.,d));float g=n2(w*.018-uWind*uT*.05);k*=.86+g*.28;vec2 e=min(f,1.-f)*vec2(150.,190.);float ed=min(e.x,e.y);k=mix(vec3(.26,.36,.15),k,smoothstep(2.5,5.,ed));k=mix(vec3(.60,.52,.38),k,smoothstep(.8,2.,ed)*step(.4,r2)+step(r2,.4));c=k*(.92+n2(w*.12)*.14);}
 else if(m==7){vec2 q=w/320.;vec2 id=floor(q),f=(fract(q)-.5)*320.;float r=h2(id+5.),R=length(f);vec3 wh=mix(vec3(.88,.70,.30),vec3(.78,.60,.27),h2(id));float row=sin((r<.5?w.x:w.y)*1.8);wh*=1.+row*.08*(1.-smoothstep(50.,240.,d));float g=n2(w*.013-uWind*uT*.06)*.65+n2(w*.05-uWind*uT*.14)*.35;wh*=.74+g*.5;wh+=vec3(.16,.13,.05)*smoothstep(.56,.8,g);vec3 k=wh;if(r>.55){float in_=1.-smoothstep(146.,149.,R);vec3 p=mix(vec3(.30,.48,.17),vec3(.45,.56,.22),r2(id));p*=.9+.1*sin(R*.5)*(1.-smoothstep(200.,900.,d));float an=atan(f.y,f.x);p=mix(p,vec3(.55,.45,.28),step(.75,h2(id+9.))*step(0.,an)*step(an,1.57));k=mix(mix(vec3(.62,.55,.33),wh,.4),p,in_);}vec2 e=160.-abs(f);k=mix(vec3(.66,.58,.42),k,smoothstep(2.,4.,min(e.x,e.y)));c=k;}
 else if(m==5){vec2 g=mod(w,80.);float ew=step(g.x,12.),ns_=step(g.y,12.),st=max(ew,ns_);vec2 id=floor(w/80.);c=mix(vec3(.55,.55,.52),vec3(.40,.50,.30),step(.72,h2(id*1.7)))*(.88+n2(id*7.3)*.2+n2(w*.3)*.08);float side=step(g.x,15.)+step(g.y,15.);c=mix(c,vec3(.72,.71,.67),step(.5,side)*(1.-st));vec3 rd=vec3(.24,.25,.27);float dash=(ew*(1.-ns_)*step(abs(g.x-6.),.25)*step(.5,fract(w.y*.1))+ns_*(1.-ew)*step(abs(g.y-6.),.25)*step(.5,fract(w.x*.1)))*nr;rd=mix(rd,vec3(.95,.8,.3),dash);c=mix(c,rd,st);
  vec2 l=abs(mod(w+34.,40.)-20.);float pool=exp(-dot(l,l)*.006)*step(.5,side);glow+=vec3(1.,.66,.32)*pool*uNight*.75;float cr=step(.88,fract(w.y*.02+uT*.35*(g.x<6.?1.:-1.)))*ew*step(abs(abs(g.x-6.)-3.),.9);glow+=(g.x<6.?vec3(1.,.9,.7):vec3(1.,.12,.08))*cr*uNight*nr;}
 else if(m==8){float a=n2(w*.02),b=n2(w*.13);c*=.80+a*.26+b*.16;float sl=1.-n.y;float rk=smoothstep(.20,.36,sl+(b-.5)*.12);vec3 rock=mix(vec3(.46,.40,.38),vec3(.60,.50,.43),n2(vec2(w.x*.02,Wp.y*.11)))*(.8+n2(w*.35)*.3);c=mix(c,rock,rk);float line=mix(330.,60.,uSnow);float s=smoothstep(line-40.,line+90.,Wp.y+(a-.5)*120.+(b-.5)*30.-sl*120.*(1.-uSnow*.4));s=max(s,uSnow*smoothstep(.12,.5,a+b*.3)*.9*step(Wp.y,line+90.));c=mix(c,vec3(.93,.95,1.),s*(1.-rk*.55));}
 else if(m==0){c*=.95+n2(Wp.xz*1.3+Wp.y)*.08*nr;}
 else if(m==4){c*=.88+n2(w*.9)*.08+n2(w*.06)*.16+(n2(w*6.)-.5)*.12*nr;float ck=abs(n2(w*.11+n2(w*.5)*.4)-.5);c=mix(c*.62,c,mix(1.,smoothstep(.0015,.006,ck),nr));c=mix(c,c*.78,smoothstep(.55,.8,n2(vec2(w.x*.45,w.y*.015)))*.5);c=mix(c,c*.6,smoothstep(.80,.86,n2(w*.23+3.))*.5*nr);}
 else if(m==11){spec=.30;refl=.10;c*=1.06;}else if(m==13){spec=1.;refl=.85;}
 if(m==2){o=vec4(mix(grade(fogit(C*(.9+.25*uNight),v,d*.8)),vec3(1.),uFlash),1.);return;}
 if(m==12){o=vec4(mix(fogit(mix(C*(uAmb*.9),C*1.25,smoothstep(.0,.35,uNight)),v,d*.55),vec3(1.),uFlash),1.);return;}
 float sh=shade(Wp+n*.25);float k=max(dot(n,uSun),0.);float wrap=max(dot(n,uSun)*.6+.4,0.);
 vec3 L=amb(n)+uSunC*(k*.92*sh+wrap*.10);vec3 col=c*L;
 if(m==3){float u=abs(n.x)>.5?Wp.z:Wp.x;vec2 g=vec2(u/3.6,Wp.y/3.6);vec2 f=fract(g);float side=step(abs(n.y),.5),far=smoothstep(350.,900.,d);float win=step(.16,f.x)*step(f.x,.86)*step(.24,f.y)*step(f.y,.84)*side;vec3 r=reflect(v,n);vec3 gl=skyc(vec3(r.x,abs(r.y),r.z))*.55+.02;col=mix(col,mix(col,gl,.8),mix(win,.42*side,far));float lit=step(.52,h2(floor(g)+floor(Wp.xz/50.)*3.));vec3 wc=mix(vec3(1.,.74,.40),vec3(.75,.9,1.),step(.8,h2(floor(g)+7.)));col+=wc*mix(win*lit*1.15,(.12+.5*step(.6,h2(floor(vec2(u,Wp.y)/11.)+floor(Wp.xz/60.))))*side,far)*uNight;}
 if(m==10){vec3 r=reflect(v,n);col=mix(col,skyc(vec3(r.x,abs(r.y),r.z))*.6,.6);if(C.b>.3&&C.r<.25)col+=vec3(1.,.70,.34)*uNight*step(.25,h2(floor(Wp.xz/9.)));}
 if(refl>0.){vec3 r=reflect(v,n);float fr=pow(1.-max(dot(-v,n),0.),4.);vec3 e=r.y>0.?skyc(r):mix(uHor*.55,C*.2,.3)*uAmb;col=mix(col,e,clamp(refl*(.22+.78*fr),0.,1.));col+=uSunC*pow(max(dot(r,uSun),0.),70.)*spec*sh*1.3;}
 col+=c*glow+glow*.18;col=fogit(col,v,d);o=vec4(mix(grade(col),vec3(1.),uFlash),1.);}`.replace('r2(id)','h2(id+3.)');
const WFS=HEAD+`
void main(){vec3 v=Wp-eye;float d=length(v);v/=d;if(uFar>.5&&length(Wp.xz-eye.xz)<uFar)discard;float depth=C.x;if(depth<-.05)discard;vec2 q=Wp.xz*.09;float t=uT*.7;
 float a=n2(q+vec2(t*.5,t*.3)),b=n2(q*2.7-vec2(t,t*.4)),e=.35;
 float ax=n2(q+vec2(e,0)+vec2(t*.5,t*.3)),az=n2(q+vec2(0,e)+vec2(t*.5,t*.3)),bx=n2(q*2.7+vec2(e,0)-vec2(t,t*.4)),bz=n2(q*2.7+vec2(0,e)-vec2(t,t*.4));
 float ln=length(uWind);float rough=(.5+ln*.05)*(1.-smoothstep(150.,2200.,d)*.82);vec3 n=normalize(vec3((a-ax)*.9*rough+(b-bx)*.45*rough,1.,(a-az)*.9*rough+(b-bz)*.45*rough));
 float fr=.03+.97*pow(1.-max(dot(-v,n),0.),5.);vec3 r=reflect(v,n);r.y=abs(r.y);
 float pt=n2(Wp.xz*.011)*.6+n2(Wp.xz*.003+4.)*.6;vec3 sand=vec3(.62,.95,.80),teal=vec3(.05,.70,.72),deep=vec3(.010,.22,.42);
 vec3 base=mix(sand,teal,smoothstep(.2,3.4,depth+pt*1.6-.4));base=mix(base,deep,smoothstep(4.,14.,depth+pt*4.-1.));
 base*=.84+a*.26;float reef=smoothstep(.52,.72,n2(Wp.xz*.045)*.7+n2(Wp.xz*.13)*.3)*smoothstep(.6,1.5,depth)*(1.-smoothstep(4.,9.,depth));base=mix(base,vec3(.06,.36,.33),reef*.55);
 float sh=shade(Wp);base*=(amb(vec3(0,1,0))*.95+uSunC*max(uSun.y,.12)*.75*sh+uSunC*.06);
 vec3 col=mix(base,skyc(r),clamp(fr*.86+.05,0.,1.));col+=uSunC*pow(max(dot(r,uSun),0.),240.)*2.4*sh*(.4+.6*step(.42,b));
 float cst=sin(uT*.9+n2(Wp.xz*.03)*6.);float foam=(1.-smoothstep(.05,.75+.3*cst,depth))*smoothstep(.32,.7,n2(Wp.xz*.4+vec2(sin(uT+depth*5.),uT*.3)));vec3 fc=vec3(.96)*(amb(vec3(0,1,0))+uSunC*.6);col=mix(col,fc,foam*.85);
 float cap=smoothstep(.80,.93,b)*smoothstep(3.,9.,ln)*smoothstep(1.5,4.,depth)*(1.-smoothstep(200.,1300.,d));col=mix(col,fc,cap*.6);
 col=fogit(col,v,d);o=vec4(mix(grade(col),vec3(1.),uFlash),1.);}`;
/* the cloud deck: white on top, grey underneath */
const LFS=HEAD+`uniform float uCov;uniform vec3 uEye;
void main(){vec3 v=Wp-eye;float d=length(v);v/=d;vec2 q=Wp.xz*.00115+uWind*uT*.0006;float n=n2(q)*.5+n2(q*2.3+4.)*.27+n2(q*5.1)*.14+n2(q*11.)*.09;float th=mix(.78,.26,uCov);float a=smoothstep(th,th+.17,n);vec2 s=uSun.xz*.35;float n1=n2(q+s)*.5+n2((q+s)*2.3+4.)*.27+n2((q+s)*5.1)*.14+n2((q+s)*11.)*.09;float up=step(Wp.y,eye.y);
 float lit=clamp((n-n1)*2.6+.62,0.,1.);vec3 top=uSunC*(.35+.55*lit)+vec3(.34)*uAmb+uTop*.14;vec3 und=mix(vec3(.60),vec3(.34),smoothstep(th,th+.5,n)*uCov)*uAmb*.9+uSunC*.12+uHor*.10;vec3 c=mix(und,top,up);
 float solid=smoothstep(.86,.95,uCov);a=max(a,solid);float bump=n2(q*3.+uWind*uT*.0009)*.5+n2(q*7.)*.3+n2(q*17.)*.2;c*=mix(1.,.74+bump*.52,solid);c=mix(c,c+uSunC*.22*smoothstep(.5,.8,bump),solid*up);if(uEye.z>0.)a*=smoothstep(uEye.z*.86,uEye.z*1.25,length(Wp.xz-uEye.xy)+(bump-.5)*260.);float near_=smoothstep(30.,mix(420.,190.,solid),d),edge=1.-smoothstep(16000.,30000.,length(v.xz)*d);a*=near_*edge*.94;c=mix(c,skyc(vec3(v.x,.02,v.z)),1.-exp(-pow(d*uFog*.55,2.)));o=vec4(mix(grade(c),vec3(1.),uFlash)*a,a);}`;
const SVS=`#version 300 es
in vec2 p;out vec2 U;void main(){U=p;gl_Position=vec4(p,.9999,1.);}`;
const SFS=`#version 300 es
precision highp float;in vec2 U;out vec4 o;uniform vec3 cR,cU,cF;uniform vec2 uTan;uniform float uCld,uMoon;${COM}
void main(){vec3 d=normalize(cF+cR*U.x*uTan.x+cU*U.y*uTan.y);vec3 c=skyc(d);
 if(uNight>.15&&d.y>0.){vec2 q=vec2(atan(d.x,-d.z)*50.,d.y*62.);vec2 i=floor(q);float h=h2(i);vec2 f=fract(q)-.5-(vec2(h2(i+7.),h2(i+13.))-.5)*.6;c+=step(.955,h)*smoothstep(.13,.0,length(f))*(.55+.45*sin(uT*2.+h*90.))*clamp(d.y*4.,0.,1.)*(uNight-.15)*(1.-uCld);}
 if(d.y>.01){vec2 q=d.xz/(d.y+.10)*vec2(.75,1.5)+uWind*uT*.0012;float n=n2(q)*.5+n2(q*2.1+4.)*.27+n2(q*4.6)*.15+n2(q*10.)*.08;float k=smoothstep(.50,.86,n)*smoothstep(.02,.2,d.y);vec3 cc=mix(uHor*.75+uTop*.2,uSunC*.55+uHor*.5,.55);c=mix(c,cc,k*.55*(1.-uCld));}
 float s=dot(d,uSun);float disc=mix(smoothstep(.99905,.9995,s),smoothstep(.99955,.9997,s),uMoon);c=mix(c,mix(uSunC*1.25+.12,vec3(.95,.96,.9)*(.86+.14*n2(d.xy*90.)),uMoon),disc*(1.-uCld*.95)*smoothstep(-.02,.0,d.y));
 o=vec4(mix(grade(c),vec3(1.),uFlash),1.);}`;
/* soft sprites. alpha < 0 means additive glow */
const PVS=`#version 300 es
in vec3 p;in vec2 u;in vec4 c;uniform mat4 VP;out vec2 U;out vec4 C;void main(){U=u;C=c;gl_Position=VP*vec4(p,1.);}`;
const PFS=`#version 300 es
precision highp float;in vec2 U;in vec4 C;out vec4 o;float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){float r=length(U);if(C.a<0.){float g=pow(max(1.-r,0.),2.2)+smoothstep(.28,.05,r)*.8;o=vec4(C.rgb*g*-C.a,0.);return;}vec2 q=U*2.3+C.rg*9.+C.b*5.;float n=n2(q)*.65+n2(q*2.4)*.35;float a=smoothstep(1.,.45,r+(n-.5)*.75)*smoothstep(1.,.78,r)*C.a;o=vec4(C.rgb*(.88+.22*U.y+.2*(n-.5))*a,a);}`;
const DVS=`#version 300 es
in vec3 p;uniform mat4 VP,M;void main(){gl_Position=VP*M*vec4(p,1.);}`,DFS=`#version 300 es
precision mediump float;void main(){}`;

let gl,P1,P2,P3,PW,PL_,PD,skyB,sprB,shT,shF,deckM;const SHN=1536;
function prog(v,f,at){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}at.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}}
function initGL(cv){gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)return false;const at=['p','n','c','m'];
 P1=prog(VS,FS,at);PW=prog(VS,WFS,at);PL_=prog(VS,LFS,at);P2=prog(SVS,SFS,['p']);P3=prog(PVS,PFS,['p','u','c']);PD=prog(DVS,DFS,['p']);
 skyB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,skyB);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);sprB=gl.createBuffer();
 shT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shT);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SHN,SHN,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 shF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shT,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 const D=[],S=32000,n=24;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=(i/n*2-1)*S,b=((i+1)/n*2-1)*S,c=(j/n*2-1)*S,d=((j+1)/n*2-1)*S;for(const[x,z]of[[a,c],[b,d],[b,c],[a,c],[a,d],[b,d]])D.push(x,0,z,0,1,0,1,1,1,0)}deckM=mesh(D);return true}
function mesh(a){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return{b,n:a.length/10}}
const free=m=>{if(m&&m.b)gl.deleteBuffer(m.b)};
const I4=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function put(P,M,m){if(!M||!M.n)return;gl.bindBuffer(gl.ARRAY_BUFFER,M.b);gl.vertexAttribPointer(0,3,gl.FLOAT,false,40,0);if(P!==PD){gl.vertexAttribPointer(1,3,gl.FLOAT,false,40,12);gl.vertexAttribPointer(2,3,gl.FLOAT,false,40,24);gl.vertexAttribPointer(3,1,gl.FLOAT,false,40,36)}gl.uniformMatrix4fv(P.u.M,false,m||I4);gl.drawArrays(gl.TRIANGLES,0,M.n)}
const attr=n=>{for(let i=0;i<4;i++)i<n?gl.enableVertexAttribArray(i):gl.disableVertexAttribArray(i)};
function mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
const basis=(r,u,f,p,s=1)=>new Float32Array([r[0]*s,r[1]*s,r[2]*s,0,u[0]*s,u[1]*s,u[2]*s,0,-f[0]*s,-f[1]*s,-f[2]*s,0,p[0],p[1],p[2],1]);
const rotX=(a,x,y,z)=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,x,y,z,1])},rotY=(a,x,y,z)=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,x,y,z,1])},rotZ=(a,x,y,z)=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,x,y,z,1])};
function axes(ps,th,ph){const f=[Math.sin(ps)*Math.cos(th),Math.sin(th),-Math.cos(ps)*Math.cos(th)],r0=[Math.cos(ps),0,Math.sin(ps)],u0=crs(r0,f),c=Math.cos(ph),s=Math.sin(ph);return{f,r:[0,1,2].map(i=>r0[i]*c-u0[i]*s),u:[0,1,2].map(i=>u0[i]*c+r0[i]*s)}}

/* ground streaming: detailed tiles close in, big simple tiles out to the horizon */
const chunks=new Map(),fars=new Map(),huge=new Map(),FS_=1600;let apMesh=[],lmMesh=[],labels=[],barMesh=null;
function clearWorld(){JETS=[];for(const s of[chunks,fars,huge]){for(const c of s.values()){free(c.m);free(c.w)}s.clear()}for(const a of[...apMesh,...lmMesh])free(a.m||a);free(barMesh);barMesh=null;apMesh=[];lmMesh=[];labels=[]}
function loadFixed(){for(const A of W.ap){const a=buildAirport(A);apMesh.push({m:mesh(a.m),z:A.z});labels.push(...a.labels)}
 for(const l of LMK)if(l.leg===W.i){const[x,z]=landmarkPos(l),M=MB(),y=Math.max(0,height(x,z));l.b(M,x,y,z);lmMesh.push({m:mesh(M.o),x,z,l});labels.push({x,y:y+70,z,t:l.n,lm:l})}barMesh=mesh(buildBar())}
function stream(px,pz,max){const R=6;let left=max;
 for(const[store,size,Rr,F_]of[[chunks,CH,R,0],[fars,FS_,5,1],[huge,6400,4,2]]){const cx=Math.floor(px/size),cz=Math.floor(pz/size),want=[],keep=new Set();
  for(let j=-Rr;j<=Rr;j++)for(let i=-Rr;i<=Rr;i++){const d=Math.hypot(i,j);if(d>Rr+.3)continue;const k=(cx+i)+','+(cz+j);keep.add(k);const step=F_===2?640:F_?160:d<2.3?20:d<4.3?40:80,c=store.get(k);if(!c||step<c.step||step>c.step*2)want.push({k,x:cx+i,z:cz+j,step,d:c?d+4:d})}
  want.sort((a,b)=>a.d-b.d);let n=0,lim=F_?Math.max(1,max>50?999:1):left;for(const q of want){if(n++>=lim)break;const old=store.get(q.k);if(old){free(old.m);free(old.w)}const b=buildChunk(q.x,q.z,q.step,size);store.set(q.k,{x:q.x,z:q.z,step:q.step,size,m:mesh(b.m),w:mesh(b.w),obs:b.obs})}
  for(const[k,c]of store)if(!keep.has(k)){free(c.m);free(c.w);store.delete(k)}}}
