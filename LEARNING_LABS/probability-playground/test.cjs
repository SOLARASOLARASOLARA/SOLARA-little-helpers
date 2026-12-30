// Run with Node.js in the same directory as index.html. No dependencies.
const html=require("node:fs").readFileSync(__dirname+"/index.html","utf8");
const test=(engine,init,html)=>{
 const E=engine()
 let checks=0
 function ok(v,k){if(!v)throw Error(k);checks++}
 function stream(nums){let j=0;return ()=>nums[j++%nums.length]}
 const d=E.init(2,36),faces=[0,1,2,3,4,5].map(n=>(n+.5)/6)
 E.sample(d,40,stream(faces.flatMap(a=>faces.flatMap(b=>[a,b]))))
 E.assertState(d);ok(d.n===36,"36 pairs");ok(String(d.counts)==="1,2,3,4,5,6,5,4,3,2,1","pairs histogram");ok(String(d.scores)==="6,6","fair race")
 for(let k=0;k<11;k++)ok(Math.abs(d.p[k]-d.counts[k]/36)<1e-10,"pair theory")
 const die=E.init(1,6);E.sample(die,6,stream(faces));E.assertState(die);ok(die.counts.every(n=>n===1)&&die.scores.join()==='3,3','one die')
 for(let bias=0;bias<=100;bias+=5){const c=E.init(0,100,bias);E.sample(c,100,stream(Array.from({length:100},(_,k)=>(k+0.5)/100)));E.assertState(c);ok(c.counts[0]===bias&&c.p[1]===(100-bias)/100,"bias")}
 for(let x of ['0','12.3','-3','1x','1000001','',null,'2e2'])ok(E.targetFor(x)===null,'validation '+x)
 let el={},clockTime=0,frames=new Map(),index=0
 const parse=source=>{for(const t of source.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)){
 const id=t[1];el[id]={style:{},attrs:{},value:(t[0].match(/value="(.*?)"/)||[])[1],setAttribute(k,v){this.attrs[k]=v},checked:t[0].includes("checked"),hidden:t[0].includes("hidden"),get innerHTML(){return this.data||''},set innerHTML(v){this.data=v;parse(v)},textContent:''}
 }}
 parse(html)
 let root={querySelector(q){if(!el[q.slice(1)])throw Error(q);return el[q.slice(1)]}}
 let clock={performance:{now:()=>clockTime},requestAnimationFrame(fn){frames.set(++index,fn);return index},cancelAnimationFrame(n){frames.delete(n)}}
 function advance(ms){let tasks=Array.from(frames.values());frames.clear();clockTime+=ms;tasks.forEach(f=>f(clockTime))}
 let game=init(E,root,clock),s=game.state
 let click=id=>{if(!el[id].disabled)el[id].onclick();E.assertState(s())}
 ok(s().n===0&&el.detail.textContent.includes("No trials")&&el.v5.style.height==="0%","zero state")
 ok((el.pairs.innerHTML.match(/class="g"/g)||[]).length===6&&(el.pairs.innerHTML.match(/class="c"/g)||[]).length===6,"matrix")
 click("step");ok(s().n===1&&s().last.length===3,'step')
 click("ten");click("go");advance(200);ok(s().n===3&&game.playing(),"time")
 const delayed=Array.from(frames.values())[0]
 click("go");advance(1000);ok(s().n===3&&!game.playing(),'pause')
 click("go");delayed(clockTime+10);ok(frames.size===1&&s().n===3,'no duplicates')
 el.rate.value="14";el.rate.oninput();advance(16);ok(s().n===10&&!game.playing()&&frames.size===0,'exact finish')
 const counts=s().counts.slice();click('kilo');ok(s().n===10&&s().target===1000&&el.go.textContent==='Resume','extend')
 click('go');advance(16);ok(s().n===1000&&counts.every((v,i)=>s().counts[i]>=v),'extend preserves')
 click("mega");click("go");for(let n=0;n<260;n++)advance(16)
 E.assertState(s());ok(s().n===1000000&&frames.size===0&&s().history.length<=480,"one million")
 el.numbers.open=true;el.numbers.ontoggle();el.trail.open=true;el.trail.ontoggle()
 ok(el.data.innerHTML.includes('Expected count')&&el.milestones.innerHTML.includes('1,000,000'),'drill down')
 click('c0');ok(s().focus===0&&el.detail.textContent.includes('1/36'),'inspect')
 el.show.checked=false;el.show.onchange();ok(el.l0.hidden&&!el.detail.textContent.includes('Theory')&&!el.data.innerHTML.includes('Expected count'),'hide')
 click("go");ok(s().n===0&&game.playing(),'rerun');click("m0");advance(100);ok(!game.playing()&&!frames.size&&s().mode===0&&s().n===0,'switch cancels')
 el.bias.value='0';el.bias.oninput();click("step");ok(el.last.textContent==='Tails'&&s().counts[1]===1,"tails");click("fair");ok(s().bias===50&&!s().n,"fair reset")
 el.total.value='23.45';click("go");ok(!game.playing()&&!el.invalid.hidden,'invalid control')
 el.total.value='37';el.total.onchange();click('m1');click('go');advance(16);ok(s().mode===1&&s().n===37,'custom target')
 click('ten');ok(!el.invalid.hidden&&s().target===37,'lower rejected')
 click('reset');ok(el.invalid.hidden&&s().n===0&&!s().last,'reset')
 click('go');click('reset');advance(200);ok(!game.playing()&&s().n===0&&!frames.size,"cancel reset")
 el.rate.value='0';el.rate.oninput();click("go");for(let k=0;k<9;k++)advance(200);ok(s().n===0,'slow');advance(199);ok(s().n===0,'1.999 seconds');advance(1);ok(s().n===1,'half per second')
 return {checks,orderedPairs:d.counts,score:d.scores}
};
const src=html.split("<script>")[1].split("</script>")[0];
const factory=src.slice(src.indexOf("const playgroundEngine"),src.indexOf("mountPlayground(playgroundEngine(),"));
const {playgroundEngine,mountPlayground}=new Function(factory+"\nreturn {playgroundEngine, mountPlayground}")();
console.log(test(playgroundEngine,mountPlayground,html.split("<style>\n#solara-play")[0]));