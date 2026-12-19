/*
 Local unit tests for Story Lantern, including speech transitions.
 Run: node check.cjs path/to/Story_Lantern.html
 A minimal DOM, voice and clipboard are simulated here. No browser is required.
*/
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'Story_Lantern.html','utf8');
const code=html.match(/<script>([\s\S]+?)<\/script>/)[1];
const tags={},spoken=new Set();
let marked='',collected='',listen=null,created='',blob=null,zoom='20px',saved='';
class FakeNode{
 constructor(tag='div',id=''){this.tagName=tag.toUpperCase();this.id=id;this.hidden=false;this.textContent='';this.value='';this.children=[];this.offsetHeight=100;this.style={setProperty:(k,val)=>zoom=val};
  this.classList={toggle:()=>{},add:k=>{if(k==='speaking')spoken.add(this)},remove:k=>{if(k==='speaking')spoken.delete(this)}};
 }
 getBoundingClientRect(){return {top:240,bottom:260}}
 add(n){this.append(n)}
 append(...ns){this.children.push(...ns)}
 replaceChildren(...ns){this.children=ns}
 focus(){}
 scrollIntoView(){}
 click(){if(this.download){saved=this.download;return}return this.onclick()}
 select(){marked=this.value}
 remove(){}
 set innerHTML(x){
  this._html=x;
  this.children=[...x.matchAll(/<(li|p|h3|blockquote)>([\s\S]*?)<\/\1>/g)].map(m=>{let el=new FakeNode(m[1]);el.textContent=m[2].replace(/<[^>]+>/g,'');return el});
 }
 get innerHTML(){return this._html}
}
for(const [,key] of html.matchAll(/ id="([^"]+)"/g)){assert(!tags[key],key);tags[key]=new FakeNode('div',key)}
const mock={
  getComputedStyle:()=>({getPropertyValue:()=>zoom}),scrollTo(){},addEventListener(){},scrollY:0,innerHeight:800,
  setTimeout(){return 1},clearTimeout(){},Blob,URL:{createObjectURL:b=>{blob=b;return'blob:ok'},revokeObjectURL(){}},
  Option:class{constructor(a,b){this.text=a;this.value=b}},
  speechSynthesis:{getVoices:()=>[{localService:false,lang:'en-NZ',default:true},{localService:true,lang:'en-US'}],speak:u=>listen=u,cancel:()=>listen=null},
  SpeechSynthesisUtterance:class{constructor(text){this.text=text}},
  document:{getElementById:s=>{assert(tags[s],s);return tags[s]},body:new FakeNode('body'),documentElement:new FakeNode('html'),createElement:q=>new FakeNode(q),
    querySelectorAll:q=>q==='.speaking'?[...spoken]:tags.text.children,addEventListener(){},execCommand:()=>false,activeElement:null},
  navigator:{clipboard:{writeText:async s=>collected=s}},
};mock.window=mock;
vm.createContext(mock);
const run=s=>vm.runInContext(s,mock);
run(code);
async function doTests(){
 const data=run('library'),main=data[0],stories=data.filter(x=>x.kind==='story');
 assert.equal(tags.prompts.children.length,4);
 tags.begin.click();
 assert.equal(tags.title.textContent,main.parts[0].title);
 for(let i=0;i<main.parts.length;i++){
  tags.sections.onchange({target:{value:String(i)}});
  assert.equal(tags.title.textContent,main.parts[i].title);
  assert.equal(tags.text.innerHTML,main.parts[i].html);
  assert.equal(tags.savebar.hidden,true);
  if(i>0){tags.previous.click();assert.equal(tags.title.textContent,main.parts[i-1].title);tags.next.click()}
  tags.playBtn.click();
  assert.equal(listen.lang,'en-US');
  assert.equal(listen.text,main.parts[i].title);
  let limit=0;
  while(listen&&run('page')===i){
    assert(listen.text.length>0&&listen.text.length<=150);
    listen.onend();assert(++limit<12000)
  }
  assert.equal(run('page'),Math.min(i+1,main.parts.length-1));
  tags.stopBtn.click();
 }
 tags.next.click();assert(!tags.home.hidden);
 tags.listen.click();listen.onend();assert.equal(spoken.size,1);
 let before=listen;
 tags.playBtn.click();assert(!listen);before.onend();assert(!listen);
 assert.equal(tags.playBtn.textContent,'Resume');
 tags.playBtn.click();assert.equal(listen.text,before.text);
 tags.stopBtn.click();assert.equal(spoken.size,0);assert(!listen);
 mock.speechSynthesis.getVoices=()=>[{localService:false,lang:'en-US'}];
 tags.playBtn.click();assert(!listen);assert(tags.notice.textContent.includes('No English'));
 tags.grow.click();assert.equal(zoom,'22px');tags.shrink.click();assert.equal(zoom,'20px');
 tags.homeBtn.click();
 for(const b of [...tags.prompts.children,...(tags.invite.onclick?[tags.invite]:[])]){
  b.click();assert(!tags.savebar.hidden);await tags.copy.click();let guide=run('library[work]');
  assert.equal(collected,guide.src);tags.save.click();assert.equal((await blob.text()).trim(),guide.src);
  assert(saved.endsWith('.txt'));
  tags.homeBtn.click();
 }
 tags.prompts.children[0].click();mock.navigator.clipboard=null;await tags.copy.click();
 assert.equal(marked,run('library[work].src'));assert(!tags.copytext.hidden);tags.homeBtn.click();
 if(stories.length){
    assert(!tags.voices.hidden);tags.left.value='0';tags.right.value='1';tags.compareBtn.click();assert(!tags.compare.hidden);
    assert.equal(tags.lhs.children[0].textContent,main.name);
    assert.equal(tags.rhs.children[0].textContent,stories[0].name);
    tags.left.value='1';tags.left.onchange();assert.notEqual(tags.lhs.children[0].textContent,tags.rhs.children[0].textContent);
    tags.homeBtn.click();
    for(const [i,b] of tags.versions.children.entries()){b.click();assert.equal(tags.title.textContent,stories[i].name);tags.homeBtn.click()}
 }else assert(tags.voices.hidden);
 console.log('Passed simulated DOM, reading, navigation, local voice, pause/resume, save, clipboard, fallback and shelf controls for',main.parts.length,'sections,',stories.length,'other voices and four guides.');
}
doTests().catch(e=>{console.error(e);process.exit(1)});
