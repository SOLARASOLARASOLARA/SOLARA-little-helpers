// Exercise the app's actual save handler without a browser. Simulate the DOM
// boundary in text-only mode, intercept the resulting Blob and parse its scripts.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'../dist',file),'utf8');
const els={};
function stub(){
 return {style:{},classList:{toggle(){}},children:[{},{},{}].map(()=>({classList:{toggle(){}}})),append(){},setAttribute(){},querySelector(){return{}},focus(){},click(){},showModal(){},close(){}}
}
let result,mask=null;
const env={
 LaneBook:require('../dist/stories.js'),window:{scrollTo(){}},innerWidth:1300,
 document:{getElementById:id=>els[id]??=stub(),querySelector:stub,createElement:stub,addEventListener(){}},
 location:{protocol:'https:',hash:''},localStorage:{getItem:()=>mask,setItem:(k,x)=>{mask=x}},
 fetch:async f=>({ok:true,text:()=>read(f)}),Blob,URL:{createObjectURL:blob=>{result=blob;return 'blob:mock'}},setTimeout(){},console:{warn(e){assert.match(String(e),/THREE is not defined/)}}
};
async function test(){
 vm.runInNewContext(read('doors.js'),env);
 assert(els.port.hidden);
 for(let i=0;i<3;i++){
   els['house'+i].onclick();
   for(let j=0;j<8;j++){
     assert.equal(els.line.textContent,env.LaneBook.stories[i].pages[j]);
     els.next.onclick()
   }
   assert.equal(Number(mask),(1<<(i+1))-1);
 }
 assert(!els.post.hidden);els.about.onclick();els.forget.onclick();assert.equal(Number(mask),0);
 await els.copy.onclick();
 const html=await result.text();
 const shell=html.split('<script>')[0];
 assert(!shell.includes('<script src=')&&!shell.includes('<link rel="stylesheet"')&&!shell.includes('href="harbor.html"'));
 const parts=Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g));
 assert.equal(parts.length,7);
 for(const [,code] of parts)new vm.Script(code);
 assert(html.includes(read('LICENSE-three.txt')));
 if(process.argv[2])fs.writeFileSync(process.argv[2],html);
 console.log('PASS • reading fallback, lantern save, letter, reset, embedded offline HTML with license and seven parseable scripts');
}
test().catch(e=>{console.error(String(e).slice(0,500));process.exitCode=1});
