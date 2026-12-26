'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {stories,visit}=require('../dist/stories.js');
const source=n=>fs.readFileSync(path.join(__dirname,'../dist',n),'utf8');
assert.equal(new Set(stories.map(s=>s.slug)).size,3);
for(const [id,t] of stories.entries()){
 assert.equal(t.names.length,2);
 assert.equal(t.pages.length,8);assert.equal(t.cues.length,t.pages.length);
 for(const a of [...t.pages,...t.cues])assert(a.trim());
 for(let mask=0;mask<8;mask++)for(let page=0;page<8;page++){
  const m=visit(mask,id,page);
  assert.equal(m,page===7?mask|1<<id:mask);
  assert.equal(visit(m,id,page),m)
 }
}
for(const bad of [NaN,-1,8,2.5,'4'])assert.equal(visit(bad,-1,0),0);
for(const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
 assert.equal(order.reduce((mask,id)=>visit(mask,id,7),0),7);
}
for (const file of ['index.html','harbor.html']){
 const html=source(file);
 for(const a of html.matchAll(/(?:src|href)="([^"]+)"/g))assert(source(a[1].split(/[?#]/)[0]||file),'missing local dependency '+a[1]);
 const ids=Array.from(html.matchAll(/ id="(.+?)"/g),m=>m[1]);
 assert.equal(ids.length,new Set(ids).size);
 for(const match of html.matchAll(/<script src="(.+?)"/g))new vm.Script(source(match[1]));
}
const loader=source('index.html').split('<script>')[1].split('</script>')[0];
for(const search of ['','?read','?view']){
 const scripts=[];
 const harbor={href:'harbor.html'};
 const lane={href:'./index.html'};
 vm.runInNewContext(loader,{window:{},location:{search},URLSearchParams,document:{
  querySelector:q=>{assert.equal(q,'a.harbor');return harbor},
  createElement:()=>({}),body:{append(el){assert.equal(el.async,false);scripts.push(el.src);new vm.Script(source(el.src))}}
 }});
 const quiet=search==='?read';
 assert.equal(harbor.href,quiet?'harbor.html?lane=read':'harbor.html');
 if(quiet)assert.match(harbor.ariaLabel,/Harbor with 3D/);
 const back=source('harbor.html').split('<script>')[1].split('</script>')[0];
 for(const query of ['','?lane=other',new URL(harbor.href,'https://example.invalid/').search]){
  lane.href='./index.html';
  vm.runInNewContext(back,{location:{search:query},URLSearchParams,document:{
    querySelector:q=>{assert.equal(q,'header a');return lane}
  }});
  assert.equal(lane.href,query==='?lane=read'?'./index.html?read':'./index.html');
 }
 assert.deepEqual(scripts,search==='?read'?['doors.js']:['three.min.js','elderlane.js','memory.js','eldertales.js','doors.js'])
}
console.log('PASS • 24 pages, 192 lantern transitions, six reading orders, corrupt masks, script parsing and local references');
