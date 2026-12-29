/* ===== logins, cloud saves and updates. Only on the hosted game; everywhere else saves stay on the device ===== */
const BUILD='__BUILD__',SUPA_URL='https://ouudywhxruebzpuiixdj.supabase.co',SUPA_KEY='sb_publishable_dVV37ZzhXeRDvYid-ypbUA_vlAjPCkB',HOSTED=/(^|\.)github\.io$|^localhost$/.test(location.hostname);
/* s = {at,rt,exp,user,name,rev,tag,dirty}. rev is the last cloud version this phone agreed with */
const Cloud={s:LS.get('cloud',null),ok:false,busy:false,seq:0,err:'',timer:0,wait:null,rp:null,
 get in_(){return!!(HOSTED&&this.s&&this.s.rt)},
 put(o){this.s=Object.assign(this.s||{},o);LS.set('cloud',this.s)},
 mail:u=>`pokerip.${u.toLowerCase()}@brandfueled.com`,
 async raw(path,o={},tok){const r=await fetch(SUPA_URL+path,{...o,headers:{apikey:SUPA_KEY,'Content-Type':'application/json',...(tok?{Authorization:'Bearer '+tok}:{}),...(o.headers||{})}}),t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}if(!r.ok){const e=new Error((j&&(j.msg||j.message||j.error_description||j.error))||'HTTP '+r.status);e.status=r.status;throw e}return j},
 keep(j,name){const id=j.user&&j.user.id,same=this.s&&this.s.user===id;if(!same)this.s=null;this.put({at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,user:id,name,...(same?{}:{rev:0,tag:'',dirty:0})})},
 refresh(){if(Date.now()<this.s.exp-60000)return Promise.resolve();return this.rp||(this.rp=this.raw('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:this.s.rt})}).then(j=>this.keep(j,this.s.name)).catch(e=>{if(e.status===400||e.status===401||e.status===403){this.put({at:'',rt:''});this.ok=false;toast('🔑','Log in again','Your progress is safe on this phone. Log in to keep backing it up.')}throw e}).finally(()=>{this.rp=null}))},
 async req(path,o){await this.refresh();return this.raw(path,o,this.s.at)},
 async sign(up,u,p){const j=await this.raw(up?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:this.mail(u),password:p,...(up?{data:{username:u}}:{})})});if(!j||!j.access_token)throw new Error('Account made, but Supabase wants the email confirmed. Turn off "Confirm email" in Supabase, then log in.');this.ok=false;this.keep(j,u)},
 touch(){if(!HOSTED||!this.s||!this.s.user)return;this.seq++;if(!this.s.dirty)this.put({dirty:1});if(this.in_){clearTimeout(this.timer);this.timer=setTimeout(()=>this.push(),2500)}},
 async push(last){if(!this.in_||!this.ok||this.busy||this.wait||!this.s.dirty)return;this.busy=true;clearTimeout(this.timer);const q=this.seq,s=this.s,tag=Math.random().toString(36).slice(2),row={data:SAVE,rev:s.rev+1,tag,username:s.name},o={headers:{Prefer:'return=representation'},keepalive:!!last};this.put({tag});let again=false;
  try{let r;if(s.rev)r=await this.req(`/rest/v1/fca_saves?user_id=eq.${s.user}&rev=eq.${s.rev}&select=rev`,{...o,method:'PATCH',body:JSON.stringify(row)});else try{r=await this.req('/rest/v1/fca_saves?select=rev',{...o,method:'POST',body:JSON.stringify({user_id:s.user,...row})})}catch(e){if(e.status!==409)throw e;r=[]}
   if(this.s!==s)return;if(r&&r.length){this.put({rev:row.rev,dirty:this.seq===q?0:1});this.err='';again=this.seq!==q}else{this.ok=false;setTimeout(()=>this.sync(),50)}}
  catch(e){this.ok=false;this.err=String(e.message||e);if(this.in_)this.timer=setTimeout(()=>this.sync(),30000)}finally{this.busy=false;if(again){clearTimeout(this.timer);this.timer=setTimeout(()=>this.push(),2500)}acctLine()}},
 /* compare this phone with the cloud. Never overwrites progress without asking */
 async sync(){if(!this.in_||this.syncing||this.wait||this.busy)return;this.syncing=true;const s=this.s;
  try{const r=await this.req(`/rest/v1/fca_saves?user_id=eq.${s.user}&select=data,rev,tag`),c=r&&r[0];if(this.s!==s)return;this.err='';
   if(!c){this.put({rev:0,dirty:1});this.ok=true}
   else if(c.rev===s.rev||(c.tag&&c.tag===s.tag)){this.put({rev:c.rev});this.ok=true}
   else if(!s.dirty&&s.rev||isNew(SAVE)){this.wait={c,auto:1}}
   else if(isNew(c.data)){this.put({rev:c.rev,dirty:1});this.ok=true}
   else this.wait={c}}
  catch(e){this.err=String(e.message||e)}finally{this.syncing=false}
  if(this.wait)cloudAsk();else if(this.ok)this.push();acctLine()},
 use(c){if(!c.data||typeof c.data!=='object')return;clearTimeout(this.timer);this.put({rev:c.rev,tag:c.tag||'',dirty:0});LS.set('save',c.data);location.reload()}};
const isNew=d=>!d||!(d.n||d.qn||d.cash||Object.keys(d.best||{}).length||Object.keys(d.junk||{}).length);
const sumUp=d=>`${money(+d.cash||0)}, ${+d.n||0} deliveries, ${Object.keys(d.best||{}).length} missions done`;
/* only ever swap saves from the menu, never in the air or over an open cooler */
function cloudAsk(){const w=Cloud.wait;if(!w||mode!=='menu')return false;if(w.auto){if(isNew(SAVE)||!Cloud.s.dirty){Cloud.use(w.c);return true}w.auto=0}
 card(`<div class="sheet end"><h2>Two saves found</h2><p>You played on more than one device. Which one do you want to keep?</p><button class="pick" data-cl="this"><b>This phone</b><small>${sumUp(SAVE)}</small></button><button class="pick" data-cl="that"><b>Cloud save</b><small>${sumUp(w.c.data)}</small></button></div>`,'mid');return true}
let acErr='',acUser='',acBusy=false,codeMsg='';
const acctState=()=>!Cloud.in_?'':Cloud.err?'Not backed up yet. It will keep trying.':Cloud.s.dirty?'Saving...':'Backed up';
const acctLine=()=>{const e=$('#acst');if(e)e.textContent=acctState()};
const acctSet=()=>`${HOSTED?`<h3>Your account</h3>${Cloud.in_?`<div class="acc"><span><b>${Cloud.s.name}</b><small id="acst">${acctState()}</small></span><button data-cl="out">Log out</button></div>`:`<button class="row_" data-cl="login"><span class="mid"><b>Log in to back up your progress</b><small>Pick up where you left off on any phone</small></span></button>`}`:''}<button class="row_" data-cl="move"><span class="mid"><b>Move my save</b><small>Copy your progress to or from another copy of the game</small></span></button>`;
const acctHome=()=>HOSTED&&!Cloud.in_&&!isNew(SAVE)?`<button class="lk" data-cl="login">Log in to back up your progress</button>`:'';
const updHome=()=>Upd.ready?`<button class="wait upd" data-cl="update"><i>⬆️</i><span><b>New version ready</b><small>Tap to update. Your progress stays.</small></span></button>`:'';
/* the first time, once: pick a name so the game saves. easy to skip, and it stays in Settings */
let acNew=false;
const firstSave=()=>{if(!HOSTED||Cloud.in_||LS.get('askd',0))return false;acNew=true;acErr='';loginUI();return true};
function newUI(){card(`<div class="sheet end frm"><h2>Save your game</h2><p>Pick a username so you never lose your planes and money. It works on any phone.</p><form id="lf"><label for="lu">Username</label><input id="lu" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="16" value="${acUser}"><label for="lp">Password</label><input id="lp" type="password" autocomplete="new-password"><p class="er" role="alert">${acErr}</p><button class="go" type="submit" ${acBusy?'disabled':''}>${acBusy?'One second...':'Save my game'}</button></form><button data-cl="have" ${acBusy?'disabled':''}>I already have a username</button><button data-cl="skip">Not now</button><p class="fine">There is no email reset, so pick a password you will remember.</p></div>`,'mid')}
function loginUI(){if(acNew)return newUI();card(`<div class="sheet end frm"><h2>Back up your progress</h2><p>Same username and password work on any phone.</p><form id="lf"><label for="lu">Username</label><input id="lu" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="16" value="${acUser}"><label for="lp">Password</label><input id="lp" type="password" autocomplete="current-password"><p class="er" role="alert">${acErr}</p><button class="go" type="submit" ${acBusy?'disabled':''}>${acBusy?'One second...':'Log in'}</button></form><button data-cl="signup" ${acBusy?'disabled':''}>Create account</button><button data-cl="back">Not now</button><p class="fine">There is no email reset, so pick a password you will remember.</p></div>`,'mid')}
async function doLogin(up){if(acBusy)return;const u=$('#lu').value.trim(),p=$('#lp').value;acUser=/^[a-z0-9_]{0,16}$/i.test(u)?u:'';acErr=!/^[a-z0-9_]{3,16}$/i.test(u)?'Usernames are 3 to 16 letters, numbers or _.':p.length<6?'Passwords need at least 6 characters.':'';if(acErr)return loginUI();acBusy=true;loginUI();
 try{await Cloud.sign(up,u,p);acBusy=false;acErr='';await Cloud.sync();LS.set('askd',1);const f=acNew;acNew=false;if(!Cloud.wait){tab=f?'fly':'set';menu();if(Cloud.ok)toast('☁️',up?'Account made':'Logged in',up?'Your progress is backed up from here on.':'Your progress is synced.')}}
 catch(e){acBusy=false;const m=String(e.message||e);acErr=/invalid login/i.test(m)?'Wrong username or password.':/already/i.test(m)?'That username is taken. Try logging in.':/fetch|network|load failed/i.test(m)?'No connection. Try again when you have signal.':m.replace(/[<>&]/g,'').slice(0,140);loginUI()}}
const saveCode=()=>'FCA1.'+btoa(unescape(encodeURIComponent(JSON.stringify(SAVE))));
function moveUI(){card(`<div class="sheet end frm"><h2>Move my save</h2><p>Copy the code here, open the other copy of the game, and paste it there.</p><button class="go" data-cl="copy">Copy my code</button><p class="er" role="status">${codeMsg}</p><label for="cd">Code</label><textarea id="cd" rows="4" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Paste a code here"></textarea><button data-cl="paste">Load this code</button><button data-cl="back">Back</button><p class="fine">Loading a code replaces the progress on this copy.</p></div>`,'mid')}
function readCode(t){try{const d=JSON.parse(decodeURIComponent(escape(atob(t.trim().replace(/^FCA1\./,'').replace(/\s/g,'')))));return d&&typeof d==='object'&&isFinite(d.cash)&&Array.isArray(d.own)&&d.own.every(x=>PLANES.some(q=>q.id===x))?d:null}catch(e){return null}}
let pend=null;
document.addEventListener('submit',e=>{if(e.target.id==='lf'){e.preventDefault();doLogin(acNew)}});
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-cl]');if(!b||b.disabled)return;const k=b.dataset.cl;
 if(k==='login'){acNew=false;acErr='';loginUI()}else if(k==='have'){acNew=false;acErr='';LS.set('askd',1);loginUI()}else if(k==='skip'){acNew=false;LS.set('askd',1);tab='fly';menu();toast('💾','Saved on this phone','You can add a username any time in Settings.')}else if(k==='signup')doLogin(true);else if(k==='back'){codeMsg='';pend=null;tab='set';menu()}
 else if(k==='this'){const c=Cloud.wait.c;Cloud.wait=null;Cloud.put({rev:c.rev,dirty:1});Cloud.ok=true;Cloud.push();menu()}
 else if(k==='that'){const c=Cloud.wait.c;Cloud.wait=null;Cloud.use(c)}
 else if(k==='out'){b.disabled=true;b.textContent='Saving...';for(let i=0;i<20&&Cloud.busy;i++)await new Promise(r=>setTimeout(r,250));if(!Cloud.ok)await Cloud.sync();if(Cloud.wait)return;await Cloud.push();if(Cloud.s.dirty){toast('📡','Not logged out','Could not back up your latest progress. Try again with signal.');return menu()}Cloud.s=null;LS.set('cloud',null);LS.set('save',{});location.reload()}
 else if(k==='move'){codeMsg='';moveUI()}
 else if(k==='copy'){const c=saveCode();let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch(x){}codeMsg=ok?'Copied.':'Copy the code in the box below.';moveUI();if(!ok){const t=$('#cd');t.value=c;t.focus();t.select()}}
 else if(k==='paste'){const d=readCode($('#cd').value);if(!d){codeMsg='That code did not work. Copy the whole thing and try again.';return moveUI()}pend=d;card(`<div class="sheet end"><h2>Load this save?</h2><p>The code has ${sumUp(d)}.</p><p>It replaces ${sumUp(SAVE)} on this copy.</p><button class="go" data-cl="load">Load it</button><button data-cl="back">Cancel</button></div>`,'mid')}
 else if(k==='load'&&pend){LS.set('save',pend);if(Cloud.s&&Cloud.s.user)Cloud.put({dirty:1});location.reload()}
 else if(k==='update'){b.disabled=true;try{const r=await navigator.serviceWorker.getRegistration();if(r)await r.update()}catch(x){}await Cloud.push();location.reload()}});
/* new version check. The game itself is fetched fresh on every open when there is signal */
const Upd={ready:false,at:0,async check(){if(!HOSTED||Date.now()-this.at<60000)return;this.at=Date.now();try{const j=await(await fetch('version.json?t='+Date.now(),{cache:'no-store'})).json();if(j.v&&j.v!==BUILD&&!this.ready){this.ready=true;if(mode==='menu'&&tab==='fly'&&fv==='home'&&$('.mcard'))menu()}}catch(e){}}};
if(HOSTED){if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)Cloud.push(true);else{Cloud.sync();Upd.check()}});addEventListener('online',()=>Cloud.sync());setTimeout(()=>{Cloud.sync();Upd.check()},60)}
