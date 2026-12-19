const fs=require('fs'),vm=require('vm'),assert=require('assert')
let html=fs.readFileSync('The_Light_in_the_Hall.html','utf8'),script=html.split('<script>')[1].split('</script>')[0]
let capture={},sh=[],uniforms={},els={},events={},draws=[]
let gl=new Proxy({
shaderSource:(a,s)=>{sh.push(s);fs.writeFileSync(sh.length===1?'shader.vert':'shader.frag',s)},
getShaderParameter:()=>true,getProgramParameter:()=>true,
getUniformLocation:(p,k)=>k,uniform3fv:(k,x)=>uniforms[k]=x,uniform2f:(k,...v)=>uniforms[k]=v,
bufferData:(a,m)=>{fs.writeFileSync('tri.bin',m);assert(m.every(Number.isFinite))},
viewport:(a,b,w,h)=>{capture.w=w;capture.h=h},
drawArrays:(a,b,N)=>{draws.push([capture.w,capture.h,N,...uniforms.cam,...uniforms.right,...uniforms.up,...uniforms.fwd,...uniforms.lens].join(' '))}}, {get:(t,k)=>t[k]||function(){}})
class Elem{
constructor(){this.hidden=false;this.style={};this.children=[];this.clientWidth=795;this.clientHeight=611}
getContext(){return gl}addEventListener(k,f){events[k]=f}appendChild(e){this.children.push(e)}setAttribute(k,v){this[k]=v}focus(){}setPointerCapture(){}
}
let ctl=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].map(key=>Object.assign(new Elem(),{dataset:{key}}))
const ctx={document:{getElementById:id=>els[id]??(els[id]=new Elem()),createElement:()=>new Elem(),addEventListener:(k,f)=>events[k]=f,querySelectorAll:()=>ctl},console,devicePixelRatio:1,addEventListener:(k,f)=>events[k]=f,scrollTo(){},requestAnimationFrame:()=>1,cancelAnimationFrame(){},performance};ctx.window=ctx
vm.createContext(ctx);vm.runInContext(script,ctx)
function pins(){console.log(els.spots.children.map(e=>e.hidden?'—':[parseInt(e.style.left),parseInt(e.style.top)]))}
fs.writeFileSync("flat",els.reader.innerHTML.split("<button")[0])
pins();assert(!els.status?.textContent)
for(let i=0;i<5;i++){els.spots.children[i].onclick();assert(els.story.innerHTML.includes('0'+(i+1)+' / 05'));pins()}
els.view.clientWidth=365;els.view.clientHeight=235;els.home.onclick();pins()
for(let i=0;i<5;i++){els.spots.children[i].onclick();pins()}
els.all.onclick();assert(els.main.hidden);els.back.onclick();assert(!els.main.hidden)
els.next.onclick();assert(els.story.innerHTML.includes('Three pies'))
events.keydown({key:'ArrowUp',preventDefault(){}});events.keyup({key:'ArrowUp'})
els.world.onpointerdown({pointerId:1,clientX:0,clientY:0});els.world.onpointermove({clientX:83,clientY:0});els.world.onpointerup()
assert(draws.at(-1)!==draws.at(-2));ctl[3].onclick({detail:0})
fs.writeFileSync('cam',draws.join('\n'))
console.log('All page, pointer and mode transitions passed',draws.length)
