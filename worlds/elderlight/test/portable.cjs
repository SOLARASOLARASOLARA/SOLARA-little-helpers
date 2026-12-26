// Exercise the app's actual save handler without a browser. Simulate the DOM
// boundary in text-only mode, intercept the resulting Blob and parse its scripts.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'../dist',file),'utf8');
// Boot only the exported scripts. No module loader or source files in the VM.
// A simulated file origin with persistent storage, then an unrelated fresh one.
function restore(parts,quiet){
 const disk=new Map();
 function boot(store){
  const els={},requests=[],warnings=[];
  const element=()=>({style:{},classList:{toggle(){},add(){}},
   children:Array.from({length:3},()=>({classList:{toggle(){}}})),
   append(){},setAttribute(){},querySelector(){return{}},focus(){},scrollIntoView(){},
   showModal(){this.open=true},close(){this.open=false},addEventListener(){},getContext(){return null}});
  const env={innerWidth:1000,URLSearchParams,scrollTo(){},
   document:{body:element(),getElementById:id=>quiet&&id==='viewMode'?null:(els[id]??=element()),
    querySelector:element,createElement:element,createElementNS:element,addEventListener(){}},
   location:{protocol:'file:',search:'',hash:''},
   localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},
   fetch(url){requests.push(url);throw Error('offline')},
   console:{warn:e=>warnings.push(String(e)),error:e=>warnings.push(String(e))}};
  env.window=env;
  const ctx=vm.createContext(env);
  for(const [,src] of parts)vm.runInContext(src,ctx);
  assert(env.offlineLane);
  assert.equal(els.copy.textContent,'Offline edition');
  if(quiet)assert(els.land.hidden);
  else{
   assert(els.port.hidden);
   assert.match(warnings.join(' '),/Error creating WebGL context/);
  }
  return {els,requests};
 }
 // A different reader receives the story while the sender's duet is paused.
 const fresh=new Map(),guest=boot(fresh),g=guest.els;
 assert.equal(g.count.textContent,'0 of 3 lanterns lit');
 g.house1.onclick();
 assert.equal(g.position.textContent,'1 / 8');
 assert.equal(g.saucer.hidden,true);
 for(let i=0;i<3;i++)g.next.onclick();
 g.leave.onclick();g.house1.onclick();
 assert.equal(g.saucer.hidden,false);
 g.saucer.onclick();
 assert.equal(g.position.textContent,'4 / 8');
 assert.match(g.next.textContent,/Visit his brother/);
 assert.equal(g.cupCue.hidden,true);
 const reload=boot(fresh);
 reload.els.house1.onclick();
 assert.equal(reload.els.saucer.hidden,true);
 g.next.onclick();
 assert.equal(g.who.textContent,'His brother');
 assert.equal(g.cupCue.textContent,'');
 g.leave.onclick();g.house1.onclick();
 assert.equal(g.saucer.hidden,true);
 assert.equal(fresh.size,0);
 assert.deepEqual([...guest.requests,...reload.requests],[]);
 console.log('PASS • fresh recipient, own bookmark, reload clears, solo crossing without inherited cue');
 const {els,requests}=boot(disk);
 els.copy.onclick();
 assert.match(els.inside.innerHTML,/without your lantern history/);
 els.close.onclick();
 assert.equal(els.count.textContent,'0 of 3 lanterns lit');
 const invite=()=>{
  els.house0.onclick();
  assert.equal(els.who.textContent,'Samantha');
  for(let i=0;i<3;i++)els.next.onclick();
  assert.match(els.next.textContent,/Visit Grandpa/);
  assert.equal(disk.size,0);
 };
 invite();els.leave.onclick();invite();els.next.onclick();
 assert.equal(els.who.textContent,'Grandpa');
 for(let i=0;i<3;i++)els.next.onclick();
 assert.equal(disk.get('elderlight.lanterns.v1'),'1');
 els.next.onclick();
 assert.equal(els.count.textContent,'1 of 3 lanterns lit');
 assert.deepEqual(requests,[]);
 for(const [store,n] of [[disk,1],[new Map(),0]]){
  const again=boot(store);
  assert.equal(again.els.count.textContent,n+' of 3 lanterns lit');
  assert.deepEqual(again.requests,[]);
 }
 console.log('PASS •',quiet?'reading':'illustrated without WebGL','offline VM, invitation, decline, return, reload 1, fresh 0');
}
async function visit(quiet,embedded,mode="normal",disk={value:null},reload=false){
const els={},requests=[];
const brand=stub();
function stub(){
 return {style:{},classList:{toggle(){},add(){}},children:[{},{},{}].map(()=>({classList:{toggle(){}}})),append(){},setAttribute(){},querySelector(){return{}},focus(){focus=this},scrollIntoView(opts){assert.equal(opts.behavior,'instant');scrolled=this},click(){},showModal(){this.open=true},close(){this.open=false;this.onclose?.()}}
}
let keydown,result,mask=disk.value,focus,scrolled,writes=0;
const env={
 LaneBook:require('../dist/stories.js'),window:{laneReading:quiet,scrollTo(){}},innerWidth:1300,
 document:{body:stub(),getElementById:id=>embedded&&id==="viewMode"?null:(els[id]??=stub()),querySelector:q=>q===".brand"?brand:stub(),createElement:stub,get activeElement(){return focus},addEventListener(type,fn){if(type==='keydown')keydown=fn}},
 location:{protocol:'https:',hash:''},localStorage:{getItem:()=>mask,setItem:(k,x)=>{
   writes++;
   if(mode==='readonly')throw Error('QuotaExceededError');
   disk.value=mask=x
 }},
 fetch:async f=>{
   requests.push(f);
   assert(!embedded);
   if(quiet)assert(['index.html','lane.css','stories.js','doors.js'].includes(f));
   return {ok:true,text:()=>read(f)}
 },Blob,URL:{createObjectURL:blob=>{result=blob;return 'blob:mock'}},setTimeout(){},console:{warn(e){assert.match(String(e),/THREE is not defined/)}}
};
 if(mode==='blocked')Object.defineProperty(env,'localStorage',{get(){throw Error('SecurityError')}});
 if(embedded){
   delete env.LaneBook;
   env.window={scrollTo(){}};
   env.location.protocol='file:';
   const context=vm.createContext(env);
   for(const [,code] of embedded)vm.runInContext(code,context);
   assert(env.window.laneReading);
   els.house0.onclick();brand.onclick({preventDefault(){}});
   assert.equal(focus,els.house0);
   assert.equal(els.copy.textContent,'Offline edition');
 }else vm.runInNewContext(read('doors.js'),env);
 if(mode==='readonly' && disk.value==='1'){
   assert.equal(els.count.textContent,'1 of 3 lanterns lit');
   els.about.onclick();els.forget.onclick();
   assert.equal(els.count.textContent,'0 of 3 lanterns lit');
   assert.match(els.saved.textContent,/Earlier lights may return/);
   assert.equal(disk.value,'1');
   return;
 }
 const limited=mode!=='normal';
 if(limited){
   assert.equal(writes,0);
   assert.equal(els.count.textContent,'0 of 3 lanterns lit');
   assert(els.post.hidden);
   if(mode==='blocked')assert.match(els.saved.textContent,/this visit/);
   else assert.doesNotMatch(els.saved.textContent,/stay|saved/i);
   if(reload)return;
 }
 if(quiet)assert(els.land.hidden);
 else assert(els.port.hidden);
 let cleanCopy;
 if(!embedded){
   await els.copy.onclick();
   cleanCopy=await result.text();
   requests.length=0;
 }
 const beforeMoon=[writes,mask,els.count.textContent];
 els.about.onclick();
 assert.match(els.inside.innerHTML,/Go to the moon/);
 assert.match(els.inside.innerHTML,/without your lantern history/);
 els.findMoon.onclick();
 assert(!els.notes.open && !els.kitchen.hidden);
 assert.equal(focus,els.moonMove);
 assert.equal(scrolled,els.moonMove);
 assert.match(els.moonPlace?.textContent??read('index.html'),/crescent on the sill/);
 els.kitchen.onclick();
 assert.equal(focus,els.who);
 assert.equal(els.who.textContent,'The man in the kitchen');
 assert(els.kitchen.hidden);
 els.about.onclick();
 assert(!els.inside.innerHTML.includes('findMoon'));
 els.close.onclick();
 els.leave.onclick();
 assert.deepEqual([writes,mask,els.count.textContent],beforeMoon);
 // Simulate repeat events explicitly. A held key must not accept a second voice.
 const press=(key,repeat=false)=>{
   let stopped=false;
   keydown({key,repeat,preventDefault(){stopped=true}});
   if(key==='Enter'&&!stopped&&focus!==els.conductor)focus.onclick();
 };
 for(const key of ['ArrowRight','Enter']){
   els.house1.onclick();
   if(key==='Enter')els.next.focus();
   for(let n=0;n<3;n++)press(key);
   assert.equal(els.position.textContent,'4 / 8');
   for(let n=0;n<6;n++)press(key,true);
   assert.equal(els.position.textContent,'4 / 8','repeat crossed invitation: '+key);
   assert.equal(els.tale.hidden,false);
   assert.deepEqual([writes,mask,els.count.textContent],beforeMoon);
   press(key);
   assert.equal(els.position.textContent,'5 / 8');
   press('ArrowLeft');press('ArrowLeft',true);
   assert.equal(els.position.textContent,'4 / 8');
   press('Escape');
   assert.equal(focus,els.house1);
   assert.deepEqual([writes,mask,els.count.textContent],beforeMoon);
 }
 // Only a directed visit carries the listener's choice across the invitation.
 const cup=expected=>{
   assert.equal(els.cupCue.hidden,!expected);
   assert.equal(els.cupCue.textContent,expected);
 };
 const untilCup=expected=>{
   for(let i=0;i<4;i++){cup('');els.next.onclick()}
   assert.match(els.line.textContent,/red cup/);
   cup(expected);
   els.next.onclick();cup('');
   els.prev.onclick();cup(expected);
   els.prev.onclick();cup('');
   els.leave.onclick();cup('');
 };
 for(const expected of ['Red cup · Clink!','Red cup · Silence.','']){
   els.about.onclick();els.findMoon.onclick();els.moonMove.onclick();
   els.kitchen.onclick();untilCup(expected);
   els.house1.onclick();untilCup('');
 }
 els.about.onclick();els.findMoon.onclick();els.moonMove.onclick();
 els.kitchen.onclick();els.leave.onclick();els.house1.onclick();untilCup('');
 els.moonMove.onclick();els.moonMove.onclick();
 assert.deepEqual([writes,mask,els.count.textContent],beforeMoon);
 els.moonMove.focus();
 for(const word of ['dish','smile','sill','dish','smile','sill']){
   els.moonMove.onclick();
   assert(els.moonPlace.textContent.includes(word));
   assert.equal(focus,els.moonMove);
   // PLAY.md, The understudy. Try both cues and both exits before the last page.
   if(word!=='sill'){
     for(const cross of [false,true]){
       els.house1.onclick();
       for(let i=0;i<3;i++)els.next.onclick();
       assert.match(els.next.textContent,/Visit his brother/);
       assert.equal(els.who.textContent,'The man in the kitchen');
       if(cross){
         els.next.onclick();
         assert.equal(els.who.textContent,'His brother');
         assert.match(els.line.textContent,/I got the red cup down/);
       }
       els.leave.onclick();
       assert.equal(focus,els.house1);
       assert.equal(els.toCat.hidden,false);
       els.toCat.onclick();
       assert.equal(focus,els.moonMove);
       assert(els.moonPlace.textContent.includes(word));
       assert.deepEqual([writes,mask,els.count.textContent],beforeMoon);
     }
   }
   if(word==='smile'){
     els.house0.onclick();els.leave.onclick();
     assert.equal(focus,els.house0);
     assert.equal(els.toCat.hidden,false);
     els.toCat.onclick();
     assert.equal(focus,els.moonMove);
     assert.equal(scrolled,els.moonMove);
     assert.match(els.moonPlace.textContent,/smile/);
   }
   if(word==='sill')assert(els.toCat.hidden);
   assert(!els.express.open);
   assert.deepEqual([writes,mask,els.count.textContent],beforeMoon)
 }
 function readTicket(){
   function reread(){
     const state=()=>[els.conductor.textContent,els.stub.textContent,els.flip.textContent,els.ride.hidden];
     const side=state();
     for(let i=0;i<2;i++){
       els.express.scrollTop=180;
       els.reread.focus();
       els.reread.onclick();
       assert(els.express.open);
       assert.equal(els.express.scrollTop,0);
       assert.equal(focus,els.conductor);
       assert.deepEqual(state(),side);
     }
   }
   const before=[mask,writes,els.count.textContent,els.post.hidden];
   assert(!els.express.open);
   // Model native Enter activation on the newly focused control.
   for(const exit of [els.pass,els.exitTicket]){
     els.ticket.focus();
     press('Enter');
     els.flip.focus();
     press('Enter');
     for(let i=0;i<3;i++)press('Enter',true);
     assert.equal(focus,els.conductor);
     assert.equal(els.conductor.textContent,'Pip’s reply');
     exit.focus();
     press('Enter');
     assert.equal(focus,els.ticket);
     press('Enter',true);
     assert(!els.express.open,'held Enter reopened the ticket');
     assert.equal(focus,els.ticket);
     assert.deepEqual([mask,writes,els.count.textContent,els.post.hidden],before);
   }
   els.ticket.onclick();assert(els.express.open);assert.equal(focus,els.conductor);
   assert.match(els.stub.textContent,/ticket punch/);
   reread();els.exitTicket.onclick();assert(!els.express.open);assert.equal(focus,els.ticket);
   els.ticket.onclick();els.flip.onclick();assert.match(els.stub.textContent,/my stop/);
   els.flip.onclick();assert.match(els.stub.textContent,/ticket punch/);
   els.flip.onclick();els.pass.onclick();assert.equal(focus,els.ticket);
   els.ticket.onclick();assert.match(els.stub.textContent,/ticket punch/);
   assert(els.ride.hidden);
   for(const exit of [els.pass,els.exitTicket]){
     els.flip.onclick();assert(!els.ride.hidden);
     reread();els.ride.onclick();assert.equal(focus,els.conductor);assert(els.ride.hidden);
     assert.match(els.stub.textContent,/long way round the bed/);
     assert.equal(els.tuck.hidden,false);
     els.tuck.open=true;
     assert.equal(els.postbag.open,false);
     els.postbag.open=true;
     reread();assert(els.tuck.open && els.postbag.open);
     els.tuck.open=false;els.tuck.ontoggle();assert.equal(els.postbag.open,false);
     els.tuck.open=true;els.postbag.open=true;
     els.flip.onclick();assert.match(els.stub.textContent,/my stop/);
     assert(els.tuck.hidden && !els.tuck.open && !els.postbag.open);
     els.ride.onclick();assert(!els.tuck.open);
     els.tuck.open=true;els.flip.onclick();
     els.ride.onclick();els.tuck.open=true;els.postbag.open=true;exit.onclick();assert.equal(focus,els.ticket);
     els.ticket.onclick();assert(!els.postbag.open);assert(els.tuck.hidden && !els.tuck.open);assert(els.ride.hidden);assert.match(els.stub.textContent,/ticket punch/);
   }
   els.pass.onclick();assert.deepEqual([mask,writes,els.count.textContent,els.post.hidden],before);
 }
 els.express.contains=e=>[els.conductor,els.exitTicket,els.flip,els.pass,els.reread,els.ride].includes(e);
 readTicket();
 // Simulated fold geometry, real toggle and status updates.
 assert.match(read('index.html'),/id="blanket" hidden/);
 els.blanket.hidden=true;
 els.ticket.onclick();els.flip.onclick();els.ride.onclick();
 els.tuck.ontoggle();assert(els.blanket.hidden);
 els.tuck.querySelector=()=>({getBoundingClientRect:()=>({bottom:100})});
 els.express.getBoundingClientRect=()=>({bottom:300});
 els.tuck.open=true;els.tuck.ontoggle();els.pass.onclick();
 assert.equal(els.blanket.hidden,false);
 assert.equal(focus,els.ticket);
 // A late close event must not pull a fast reader back from the moon.
 els.moonMove.focus();els.express.onclose();assert.equal(focus,els.moonMove);
 const step=()=>{els.moonMove.focus();els.moonMove.onclick();assert.equal(focus,els.moonMove);return els.moonPlace.textContent};
 assert.equal(step(),'Moon in the milk dish.');
 els.blanket.onclick();assert.match(els.moonPlace.textContent,/pancake/);
 assert.equal(els.blanket.textContent,'Hide blanket lines');
 assert.match(step(),/smile.*moustache/);
 assert.match(step(),/sill.*stars/);
 els.blanket.onclick();assert.equal(els.blanket.textContent,'Show blanket lines');
 assert.equal(els.moonPlace.textContent,'A crescent on the sill.');
 assert.deepEqual([writes,mask,els.count.textContent],beforeMoon);
 for(let i=0;i<3;i++){
   assert(els.post.hidden);els.wing.onclick();assert(!els.flight.open);
   els['house'+i].onclick();
   for(let j=0;j<8;j++){
     assert.equal(els.line.textContent,env.LaneBook.stories[i].pages[j]);
     assert.equal(els.repair.hidden,!(i===0 && j===7));
     if(!els.repair.hidden){
       assert.equal(els.repair.open,false);
       const saved=[mask,writes];
       els.repairLabel.focus();els.repair.open=true;
       press('ArrowLeft');
       assert.equal(focus,els.who);
       assert(els.repair.hidden && !els.repair.open);
       assert.deepEqual([mask,writes],saved);
       press('ArrowRight');
       assert(!els.repair.hidden && !els.repair.open);
       els.repair.open=true;
     }
     els.next.onclick()
   }
   if(limited){
     assert.equal(disk.value,null);
     assert.equal(els.count.textContent,i===2?'All three lanterns are lit':(i+1)+' of 3 lanterns lit');
     assert.match(els.saved.textContent,/this visit/);
     els.about.onclick();
     assert(els.inside.innerHTML.includes(els.saved.textContent));
     els.close.onclick();
    }else{
     assert.equal(Number(mask),(1<<(i+1))-1);
     assert.match(els.saved.textContent,/Lanterns saved/);
   }
 }
 assert(!els.post.hidden);assert(!els.express.open);
 assert.equal(focus,els.wing);assert.equal(scrolled,els.wing);assert(!els.flight.open);
 els.house1.onclick();els.leave.onclick();assert.equal(focus,els.house1);
 els.house2.onclick();for(let n=0;n<8;n++)els.next.onclick();
 assert.equal(focus,els.house2);assert.equal(scrolled,els.house2);
 let litCopy;
 if(!embedded){
   // Hand over a copy while three lights and a Clink! invitation are waiting.
   els.about.onclick();els.findMoon.onclick();els.moonMove.onclick();
   els.kitchen.onclick();
   for(let i=0;i<3;i++)els.next.onclick();
   els.leave.onclick();
   assert.equal(els.count.textContent,'All three lanterns are lit');
   await els.copy.onclick();
   litCopy=await result.text();
   els.house1.onclick();
   assert.equal(els.saucer.hidden,false);
   els.saucer.onclick();
   assert.equal(els.position.textContent,'4 / 8');
   cup('');els.next.onclick();cup('Red cup · Clink!');
   els.leave.onclick();
   requests.length=0;
 }
 const before=writes;
 els.wing.onclick();assert(els.flight.open);assert.equal(focus,els.flightTitle);
 els.walk.onclick();assert(!els.flight.open);assert.equal(focus,els.wing);
 els.wing.onclick();
 for(const [button,clue] of [['sendPlane',/breadcrumb/],['sill',/EXCELLENT WEATHER/]]){
   assert(!els.routes.hidden && els.again.hidden);
   els[button].onclick();assert.match(els.flightText.textContent,clue);
   assert(els.routes.hidden && !els.again.hidden);
   els.again.onclick();assert.match(els.flightText.textContent,/wind/);
 }
 els.exitFlight.onclick();assert(!els.flight.open);assert.equal(focus,els.wing);
 assert.equal(writes,before);assert.equal(Number(mask),limited?0:7);
 if(limited)await visit(true,embedded,mode,disk,true);
 els.express.contains=e=>[els.conductor,els.exitTicket,els.flip,els.pass,els.reread,els.ride].includes(e);
 readTicket();
 els.about.onclick();els.forget.onclick();assert.equal(Number(mask),0);assert(els.post.hidden);
 await els.copy.onclick();
 if(embedded){
   assert.deepEqual(requests,[]);
   assert.equal(els.title.textContent,'Offline lane');
   return;
 }
 const html=await result.text();
 assert(cleanCopy===litCopy && litCopy===html,'download changed with lanterns or paused duet');
 restore(Array.from(litCopy.matchAll(/<script>([\s\S]*?)<\/script>/g)),quiet);
 const shell=html.split('<script>')[0];
 assert(!shell.includes('<script src=')&&!shell.includes('<link rel="stylesheet"')&&!shell.includes('href="harbor.html"'));
 const parts=Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g));
 assert.equal(parts.length,quiet?3:7);assert(html.includes('long way round the bed'));
 for(const id of ['saucer','cupCue','repair','repairLabel','toCat','moonMove','moonPlace','blanket','moonChip','ticket','express','tuck','conductor','stub','exitTicket','ride','flip','reread','pass','wing','flight','sendPlane','sill','again','walk'])assert(shell.includes('id="'+id+'"'));
 assert.match(shell,/<details id="tuck" hidden>[\s\S]*Pip’s patch[\s\S]*<details id="postbag">\s*<summary>Dad’s side of the pocket<\/summary>[\s\S]*deliver that handshake/);
 for(const [,code] of parts)new vm.Script(code);
 if(quiet){
   assert.deepEqual(requests,['index.html','lane.css','stories.js','doors.js']);
   assert(!shell.includes('id="viewMode"'));
   assert.deepEqual(shell.match(/href="[^"]*"/g),['href="#"']);
   await visit(true,parts);
   await visit(true,parts,'readonly',{value:'1'});
   for(const mode of ['blocked','readonly'])await visit(true,parts,mode);
   console.log('PASS • storage denied and writes refused, all pages, notes, both endings, fresh reload before reset');
   if(process.argv[3])fs.writeFileSync(process.argv[3],html);
   console.log('PASS • quiet export and replay with no scene files, home, ticket, doors, lights, both landings and reset',result.size,'bytes');
   return;
 }
 assert(html.includes(read('LICENSE-three.txt')));
 console.log('Illustrated export',result.size,'bytes');
 if(process.argv[2])fs.writeFileSync(process.argv[2],html);
 console.log('PASS • reading fallback, ticket at zero and three lights, lantern save, plane choices, back, exit, reset, embedded offline HTML with license and seven parseable scripts');
}
visit(false).then(()=>visit(true)).catch(e=>{console.error(String(e.stack).slice(0,500));process.exitCode=1});
