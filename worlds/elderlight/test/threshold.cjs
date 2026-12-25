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
function visit(hash,quiet,fail=false){
 const files=['index.html',...Array.from(page.matchAll(/(?:href="([^"]+\.css)"|src="([^"]+\.js)")/g),m=>m[1]||m[2])];
 const els={},built=[];
 let focused,frame,drawn;
 function element(){return {style:{},classList:{toggle(){},add(){}},children:[{},{},{}].map(()=>({classList:{toggle(){}}})),
   append(){},setAttribute(){},querySelector(){return{}},getContext(){return{}},scrollIntoView(){},focus(){focused=this}}}
 const env={window:{scrollTo(){}},location:{hash,search:quiet?'?read':'',protocol:'https:'},URLSearchParams,
   document:{getElementById:id=>els[id]??=element(),body:{...element(),append:s=>files.push(s.src)},createElement:element,querySelector:element,addEventListener(){}},
   innerWidth:1000,devicePixelRatio:1,ResizeObserver:class{observe(){}},matchMedia:()=>({matches:false}),
   localStorage:{getItem:()=>null},LaneBook:book,console:{warn(e){if(!fail)throw e;assert.equal(e.message,'test fault')}},
   THREE:{...T,WebGLRenderer:class{
     domElement={addEventListener(){}};
     xr={setReferenceSpaceType(){},getController:()=>new T.Group()};
     setAnimationLoop(cb){frame=cb}setPixelRatio(){}render(scene){drawn=scene.name}
   }}};
 for(const name of ['makeLane','makeStill','makeMemory'])env[name]=(scene,id)=>{
   scene.name=name==='makeLane'?'street':book.stories[id??0].slug;
   built.push(scene.name);
   if(fail)throw Error('test fault');
   return global[name](scene,id)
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
visit('#coffee',true);
for(const s of book.stories)visit('#'+s.slug,false);
visit('',false);visit('#missing',false);visit('#coffee',false,true);
