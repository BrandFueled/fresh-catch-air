/* ----- the little locals. they hang about on the walk to the shop and clear off when you get close ----- */
const CRKIND={ice:'puffin',eng:'sheep',par:'pigeon',bda:'crab',ks:'hen',stl:'pigeon',ctz:'hen',co:'raven',den:'raven',vail:'raven',tel:'raven',mso:'raven',sph:'fly'};
const CRNUM={puffin:5,sheep:3,pigeon:6,crab:5,hen:5,raven:4,fly:6,gull:5};
function critMesh(k){const key='cr_'+k;if(meshes[key])return key;const M=MB(),eye=[.05,.05,.06];
 const legs=(c,h,w)=>{for(const s of[-1,1])M.bar([s*w,0,0],[s*w,h,0],.012,c)};
 if(k==='crab'){const r=[.86,.27,.16];M.blob(0,.09,0,.17,.07,.12,r,10,6);for(const s of[-1,1]){for(let i=0;i<3;i++)M.bar([s*.13,.08,-.05+i*.06],[s*.28,0,-.08+i*.09],.016,r);M.bar([s*.1,.1,-.08],[s*.2,.15,-.19],.022,r);M.blob(s*.21,.16,-.21,.055,.045,.055,r,7,5);M.bar([s*.04,.13,-.09],[s*.05,.21,-.1],.012,r);M.blob(s*.05,.22,-.1,.022,.022,.022,eye,6,4)}}
 else if(k==='sheep'){const w=[.93,.91,.86],d=[.14,.12,.12];for(const s of[-1,1])for(const z of[-.24,.24])M.bar([s*.18,0,z],[s*.18,.4,z],.045,d);M.blob(0,.62,.02,.33,.3,.47,w,12,8);M.blob(0,.82,-.5,.13,.15,.18,d,9,6);M.blob(0,.95,-.45,.13,.08,.11,w,8,5);for(const s of[-1,1]){M.blob(s*.15,.85,-.45,.09,.03,.05,d,6,4);M.blob(s*.06,.86,-.66,.022,.022,.022,w,6,4)}M.blob(0,.66,.5,.08,.09,.08,w,7,5)}
 else if(k==='fly'){for(const s of[-1,1]){const c=[.98,.58,.12];M.tri([0,0,-.02],[s*.2,.06,-.11],[s*.17,.05,.02],c);M.tri([0,0,.01],[s*.17,.05,.02],[s*.11,.03,.12],[.98,.8,.2]);M.tri([0,0,-.02],[s*.17,.05,.02],[s*.2,.06,-.11],c);M.tri([0,0,.01],[s*.11,.03,.12],[s*.17,.05,.02],[.98,.8,.2])}M.bar([0,0,-.09],[0,0,.09],.014,eye)}
 else{const body={gull:[.96,.96,.97],pigeon:[.55,.58,.66],puffin:[.07,.07,.09],hen:[.72,.36,.17],raven:[.08,.08,.11]}[k],wing={gull:[.55,.6,.68],pigeon:[.38,.4,.48],puffin:[.07,.07,.09],hen:[.55,.24,.1],raven:[.14,.14,.2]}[k],beak={gull:[.98,.72,.1],pigeon:[.3,.3,.32],puffin:[.98,.42,.08],hen:[.98,.72,.15],raven:[.2,.2,.22]}[k],feet=k==='raven'?[.15,.15,.16]:[.96,.55,.14];
  legs(feet,.13,.05);M.blob(0,.23,.02,.11,.11,.18,body,10,7);if(k==='puffin')M.blob(0,.22,-.07,.085,.09,.1,[.96,.96,.96],9,6);M.blob(0,.38,-.12,.075,.075,.08,body,9,6);if(k==='puffin')for(const s of[-1,1])M.blob(s*.05,.385,-.15,.035,.045,.04,[.96,.96,.96],7,5);
  M.bar([0,.37,-.18],[0,.36,-.27],k==='puffin'?.035:.018,beak);for(const s of[-1,1]){M.blob(s*.055,.41,-.17,.012,.012,.012,eye,5,4);M.blob(s*.1,.25,.04,.035,.07,.15,wing,8,5)}M.tri([-.05,.25,.16],[.05,.25,.16],[0,.3,.34],wing);M.tri([.05,.25,.16],[-.05,.25,.16],[0,.3,.34],wing);
  if(k==='hen'){M.blob(0,.47,-.12,.02,.04,.05,[.9,.14,.1],6,4);M.blob(0,.31,-.18,.018,.035,.018,[.9,.14,.1],6,4)}}
 meshes[key]=mesh(M.o);return key}
function critSetup(){const k=CRKIND[W.from]||'gull',[tx,tz]=B.bob,dx=tx-B.x,dz=tz-B.z,L=Math.hypot(dx,dz)||1,fx=dx/L,fz=dz/L,list=[];
 const at=[[.16,-1.9],[.27,2.3],[.42,-2.9],[.55,3.3],[.68,-2.2],[.36,1.7]];
 for(let i=0;i<CRNUM[k];i++){const[t,o]=at[i],along=Math.min(t*L,L-2),x=B.x+fx*along-fz*o+(Math.random()-.5),z=B.z+fz*along+fx*o+(Math.random()-.5);list.push({x,z,hx:x,hz:z,y:0,yaw:Math.random()*6.28,ph:Math.random()*9,st:0,t:0})}
 F.crit={k,list,w:W,last:performance.now()}}
function critDraw(P){if(!F||!B||(mode!=='walk'&&mode!=='talk')||B.dn)return;if(!F.crit||F.crit.w!==W)critSetup();
 const C=F.crit,k=C.k,key=critMesh(k),now=performance.now(),dt=Math.min(.05,(now-C.last)/1000),T=now/1000;C.last=now;
 for(const c of C.list){const d=Math.hypot(B.x-c.x,B.z-c.z),g=gY(c.x,c.z);let y=g,ph=0,th=0,yaw=c.yaw;
  if(k==='fly'){c.x=c.hx+Math.sin(T*.9+c.ph)*.9;c.z=c.hz+Math.cos(T*.7+c.ph*2)*.9;y=gY(c.x,c.z)+1+Math.sin(T*2.3+c.ph)*.35+(d<2?.9:0);yaw=T*.9+c.ph;th=Math.sin(T*17+c.ph)*.5}
  else if(c.st===0){const bird=k!=='crab'&&k!=='sheep';if(bird){const q=Math.sin(T*2.2+c.ph);ph=q>.55?-(q-.55)*1.5:0;if(Math.sin(T*.6+c.ph*3)>.96)y+=Math.abs(Math.sin(T*9))*.09}else if(k==='sheep')ph=Math.sin(T*.5+c.ph)>.3?-.2:0;else{c.x=c.hx+Math.sin(T*1.3+c.ph)*.5;yaw=0}
   if(d<(k==='sheep'?2.4:3.6)){c.st=1;c.t=0;const a=Math.atan2(c.x-B.x,-(c.z-B.z))+(Math.random()-.5)*.8;c.yaw=a}}
  else{c.t+=dt;const sx=Math.sin(c.yaw),sz=-Math.cos(c.yaw);
   if(k==='crab'){if(c.t<1.6){c.x+=sx*2.4*dt;c.z+=sz*2.4*dt}yaw=c.yaw+1.5708+Math.sin(T*30)*.1;if(c.t>7&&d>6){c.st=0;c.hx=c.x}}
   else if(k==='sheep'){if(c.t<1.8){c.x+=sx*1.5*dt;c.z+=sz*1.5*dt;y+=Math.abs(Math.sin(T*9))*.07}if(c.t>3&&d>3.5)c.st=0}
   else{c.x+=sx*(3+c.t*2)*dt;c.z+=sz*(3+c.t*2)*dt;c.y+=(k==='hen'?(c.t<.7?1.6:-1.6):2.6+c.t*1.5)*dt;if(k==='hen')c.y=Math.max(0,c.y);y+=c.y;th=Math.sin(T*24+c.ph)*.45;ph=.25;
    if(k==='hen'){if(c.t>2&&d>5){c.st=0;c.y=0;c.hx=c.x;c.hz=c.z}}else if(c.t>14&&Math.hypot(B.x-c.hx,B.z-c.hz)>6){c.st=0;c.y=0;c.x=c.hx;c.z=c.hz}else if(c.t>3.5)continue}}
  const a=axes(yaw,th,ph);put(P,meshes[key],basis(a.r,a.u,a.f,[c.x,y,c.z],k==='sheep'?1.15:k==='fly'?1.5:1.35))}}
