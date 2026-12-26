// Real loader, door logic and Three.js scene builders. Fake DOM and renderer.
// Local file lengths include index.html. No estimate of wire bytes or energy.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const file=n=>path.join(__dirname,'../dist',n);
const read=n=>fs.readFileSync(file(n),'utf8');
const page=read('index.html');
const loader=page.match(/<script>([\s\S]+?)<\/script>/)[1];
const book=require(file('stories.js'));
global.window=global;
const T=global.THREE=require(file('three.min.js'));
for(const src of ['elderlane.js','memory.js','eldertales.js'])require(file(src));
function visit(hash,quiet,fail=false,measure=false,reduced=false,lanterns=false,outage=false){
 const events={},tools={};let keydown;
 const files=['index.html',...Array.from(page.matchAll(/(?:href="([^"]+\.css)"|src="([^"]+\.js)")/g),m=>m[1]||m[2])];
 const els={},built=[];
 let focused,frame,drawn,sceneNow,updates=0,draws=0;
 function element(){return {style:{},classList:{toggle(){},add(){}},children:[{},{},{}].map(()=>({classList:{toggle(){}}})),
   showModal(){this.open=true},close(){this.open=false},append(){},setAttribute(){},querySelector(){return{}},getContext(){return{}},scrollIntoView(){},focus(){focused=this}}}
 const env={window:{scrollTo(){}},location:{hash,search:quiet?'?read':'',protocol:'https:'},URLSearchParams,
   document:{getElementById:id=>els[id]??=element(),body:{...element(),append:s=>files.push(s.src)},createElement:element,querySelector:q=>q===".tools"?tools:element,get activeElement(){return focused},addEventListener(k,cb){if(k==="keydown")keydown=cb}},
   innerWidth:1000,devicePixelRatio:1,ResizeObserver:class{observe(){}},matchMedia:()=>({matches:reduced}),
   localStorage:{getItem:()=>null},LaneBook:book,console:{warn(e){if(!fail)throw e;assert.equal(e.message,'test fault')}},
   THREE:{...T,WebGLRenderer:class{
     domElement={addEventListener(k,cb){events[k]=cb}};
     xr={setReferenceSpaceType(){},getController:()=>new T.Group()};
     setAnimationLoop(cb){frame=cb}setPixelRatio(){}render(scene){draws++;sceneNow=scene;drawn=scene.name}
   }}};
 for(const name of ['makeLane','makeStill','makeMemory'])env[name]=(scene,id)=>{
   scene.name=name==='makeLane'?'street':book.stories[id??0].slug;
   built.push(scene.name);
   if(fail)throw Error('test fault');
   const art=global[name](scene,id),update=art.update;
   art.update=(...args)=>{updates++;return update(...args)};
   return art
 };
 const key='elderlight.lanterns.v1';
 let disk=null,denyRead=false,deny=false,reads=0,writes=0,input=0,output=0;
 if(lanterns)env.localStorage={
   getItem(k){assert.equal(k,key);reads++;if(denyRead)throw Error("SecurityError");input+=Buffer.byteLength(disk??'');return disk},
   setItem(k,v){
     assert.equal(k,key);assert.match(v,/^[0-7]$/);writes++;output+=Buffer.byteLength(v);
     if(deny)throw Error('QuotaExceededError');
     disk=v
   }
 };
 vm.runInNewContext(loader,env);
 assert.equal(files.at(-1),'doors.js');
 if(quiet)assert.deepEqual(files,['index.html','lane.css','stories.js','doors.js']);
 else assert.equal(files.length,8);
 vm.runInNewContext(read('doors.js'),env);
 const n=book.stories.findIndex(s=>'#'+s.slug===hash);
 const first=n<0?'street':book.stories[n].slug;
 const visible=!quiet&&!fail;
 frame?.(100);
 console.log(hash||'home',quiet?'reading':fail?'fault':'illustrated',files.length,files.reduce((a,f)=>a+fs.statSync(file(f)).size,0),'bytes, initial builders:',built.join(',')||'none');
 if(fail)assert(els.port.hidden);
 else assert.deepEqual(built,visible?[first]:[]);
 assert.equal(drawn,visible?first:undefined);
 if(outage){
   const keypress=key=>keydown({key});
   const lose=()=>events.webglcontextlost({preventDefault(){}});
   const restore=()=>events.webglcontextrestored();
   const right=()=>keypress('ArrowRight');
   right();right();right();frame(150);
   const line=els.line.textContent;
   els.port.focus();lose();
   assert.equal(els.line.textContent,line);
   assert.equal(els.position.textContent,'4 / 8');
   assert.equal(writes,0);
   const start=draws;
   frame(200);
   console.log('during outage',els.pictureStatus.textContent,'focus on speaker',focused===els.who);
   right();frame(250);
   console.log('after arrow',els.position.textContent,els.pictureStatus.textContent,'draws',draws-start);
   assert.equal(focused,els.who);
   assert.equal(els.position.textContent,'5 / 8');
   assert.equal(els.line.textContent,book.stories[n].pages[4]);
   assert(els.port.hidden&&tools.hidden&&els.hint.hidden);
   assert.match(els.pictureStatus.textContent,/Picture paused/);
   assert.equal(draws,start);
   assert.equal(writes,0);
   restore();frame(300);
   assert.equal(draws,start+1);
   assert.equal(els.pictureStatus.textContent,'');
   assert(!els.port.hidden&&!tools.hidden&&!els.hint.hidden);
   assert.match(els.hint.textContent,/Drag/);
   assert.equal(els.position.textContent,'5 / 8');
   frame(350);assert.equal(draws,start+(reduced?1:2));
   els.next.focus();lose();
   assert.equal(focused,els.next);
   right();right();assert.equal(writes,0);
   right();assert.equal(disk,'2');assert.equal(writes,1);
   keypress('Escape');assert.equal(focused,els.house1);
   restore();frame(400);
   assert.equal(drawn,'street');assert.equal(writes,1);
   assert.match(els.hint.textContent,/Tap a cottage/);
   console.log('PASS picture returns, coffee light, street, reduced motion',reduced);
   return
 }
 if(lanterns){
   function check(label,value,expected){
     console.log(label,disk,'reads, writes, bytes in/out',reads,writes,input,output);
     assert.equal(disk,value,label);
     assert.deepEqual([reads,writes,input,output],expected,label);
     reads=writes=input=output=0
   }
   function finish(i){
     els['house'+i].onclick();
     for(let j=0;j<7;j++)els.next.onclick();
     assert.equal(els.position.textContent,'8 / 8');
     els.leave.onclick()
   }
   function clear(){els.about.onclick();els.forget.onclick()}
   check('entry',null,[1,0,0,0]);
   finish(0);check('first','1',[1,1,0,1]);
   finish(0);check('repeat','1',[1,0,1,0]);
   finish(1);check('second','3',[1,1,1,1]);
   finish(2);check('third','7',[1,1,1,1]);assert.equal(focused,els.wing);
   clear();check('clear','0',[0,1,0,1]);
   deny=true;finish(1);check('refused','0',[1,1,1,1]);
   assert.match(els.saved.textContent,/this visit/);
   deny=false;finish(1);check('retry','2',[1,1,1,1]);
   assert.match(els.saved.textContent,/Lanterns saved/);
   disk='0';finish(0);check('after another tab cleared','1',[1,1,1,1]);
   assert.equal(els.count.textContent,'1 of 3 lanterns lit');
   disk='5';finish(1);check('after another tab added','7',[1,1,1,1]);
   assert.equal(focused,els.wing);
   deny=true;clear();assert.equal(els.count.textContent,'0 of 3 lanterns lit');
   deny=false;finish(2);check('retry after failed clear','4',[1,2,1,2]);
   clear();deny=true;finish(0);deny=false;finish(2);
   check('keep unsaved light','5',[2,3,2,3]);
   denyRead=true;finish(1);check('read failed','5',[1,0,0,0]);
   assert.match(els.saved.textContent,/this visit/);
   denyRead=false;finish(1);check('read recovered','7',[1,1,1,1]);
   // One reader clears the helicopter, another lights coffee, the first finishes the boat.
   for(const refused of [false,true]){
     clear();finish(0);check('helicopter only','1',[1,2,1,2]);
     deny=refused;clear();
     check('clear attempt',refused?'1':'0',[0,1,0,1]);
     assert.equal(els.count.textContent,'0 of 3 lanterns lit');
     if(refused)assert.match(els.saved.textContent,/this visit/);
     disk=String(Number(disk)|2);deny=false;
     finish(2);check(refused?'delayed clear with coffee':'direct clear with coffee','6',[1,1,1,1]);
     assert.equal(els.count.textContent,'2 of 3 lanterns lit');
     assert.match(els.saved.textContent,/Lanterns saved/);
   }
   deny=true;clear();clear();deny=false;
   disk='7';denyRead=true;finish(1);
   check('failed read while clear pending','7',[1,2,0,2]);
   denyRead=false;finish(1);check('relit coffee and new helicopter','3',[1,1,1,1]);
   return
 }
 if(measure){
   // Synthetic 16 ms callbacks. Count calls into real scene updates and the renderer stub.
   let ms=100;
   function batch(label,expected){
     const u=updates,d=draws;
     for(let i=0;i<12;i++)frame(ms+=16);
     console.log(label,'12 callbacks',updates-u,'updates',draws-d,'renders');
     assert.deepEqual([updates-u,draws-d],[expected,expected],label)
   }
   if(reduced){
     assert.equal(els.motion.title,'Resume motion');
     batch('reduced motion on entry',0);
     els.next.onclick();
     batch('reduced motion page turn',1);
     assert.equal(els.line.textContent,book.stories[n].pages[1]);
     batch('reduced motion at rest',0);
     return
   }
   batch('moving',6);
   const pose=()=>{
     const values=[];
     sceneNow.traverse(o=>{
       values.push(...o.position.toArray(),...o.quaternion.toArray());
       if(o.isPoints)values.push(...o.position.toArray(),...o.geometry.attributes.position.array.slice(0,3))
     });
     assert(values.length>=6);
     return values
   };
   const before=pose();
   els.motion.onclick();
   assert.equal(els.motion.title,'Resume motion');
   batch('pause',0);
   batch('at rest',0);
   assert.deepEqual(pose(),before,'pause should hold the last pose');
   els.center.onclick();
   batch('recenter',1);
   assert.deepEqual(pose(),before,'recenter should hold the last pose');
   if(n>=0){
     els.next.onclick();
     batch('turn page',1);
     assert.equal(els.line.textContent,book.stories[n].pages[1]);
     assert.equal(drawn,first);
     const still=pose();
     batch('reading',0);
     assert.deepEqual(pose(),still)
   }
   env.document.hidden=true;
   els.motion.onclick();
   batch('hidden',0);
   env.document.hidden=false;
   batch('visible again',6);
   assert.notDeepEqual(pose(),before);
   return
 }
 if(n<0)return;
 assert.equal(focused,els.who);
 assert.equal(els.line.textContent,book.stories[n].pages[0]);
 els.next.onclick();assert.equal(els.position.textContent,'2 / 8');
 els.leave.onclick();frame?.(200);
 assert.equal(focused,els['house'+n]);
 if(visible)assert.equal(drawn,'street');
 els['house'+n].onclick();frame?.(300);
 if(!fail)assert.deepEqual(built,visible?[first,'street']:[]);
 assert.equal(drawn,visible?first:undefined);
}
for(const reduced of [false,true])visit('#coffee',false,false,false,reduced,true,true);
visit('#coffee',true);
for(const s of book.stories)visit('#'+s.slug,false);
visit('',false);visit('#missing',false);visit('#coffee',false,true);
for(const hash of ['#toy','','#coffee','#boat'])visit(hash,false,false,true);
visit('#toy',false,false,true,true);

for(const quiet of [true,false])visit('',quiet,false,false,false,true);
