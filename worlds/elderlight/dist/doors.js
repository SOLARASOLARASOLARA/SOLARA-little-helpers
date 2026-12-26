'use strict';
(()=>{
const $=id=>document.getElementById(id),{stories,visit}=LaneBook;
const icons=[
 'M3 7h26M16 7v5M4 12l4 6h4c.3-4 2-6 6-6h3a8 8 0 0 1 8 8q0 3-5 3h-7q-4 0-5-3H8l-5-2ZM21 12v6h7m-11 5v4m8-4v4m-12 0h16l2-2M2 10v5',
 'M5 13h19v7a7 7 0 0 1-7 7h-5a7 7 0 0 1-7-7ZM24 15q7-2 6 3t-7 4M3 28h23M11 10c3-3-3-3 0-7M17 10c3-3-3-3 0-7',
 'M2 19l7 8h14l7-8H2Zm2 0 9-7 3-9 4 10 8 6m-20 0 8-6 8 6M11 12l5 7 5-7'
];
const stamp='elderlight.lanterns.v1';let mask=0,storage="unknown",id=-1,beat=0,world;
try{mask=visit(Number(localStorage.getItem(stamp)),-1,0)}catch{storage='blocked'}
function show(title,html){$('title').textContent=title;$('inside').innerHTML=html;if(!$('notes').open)$('notes').showModal();$('notes').scrollTop=0}
$('close').onclick=()=>$('notes').close();
$('menu').innerHTML=stories.map((s,i)=>'<button class="choice" id="house'+i+'"><span class="medal"><svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[i]+'"/></svg></span><span><strong>'+s.title+'</strong><em>'+s.label+'</em></span><span class="go" aria-hidden="true">→</span></button>').join('');
stories.forEach((s,i)=>$('house'+i).onclick=()=>open(i));
// Only unsaved endings travel forward. A stale tab must not relight old gifts.
// A delayed clear can remove only the lights this reader saw when clearing.
let pending=0,clearing=0;
function save(clear=false){
 if(clear){clearing|=mask;mask=pending=0}
 else{
  pending=visit(pending,id,beat);
  mask=visit(mask,id,beat)
 }
 if(storage==='blocked')return;
 try{
  let current;
  if(!clear){
   current=localStorage.getItem(stamp);
   mask=(visit(Number(current),-1,0)&~clearing)|pending
  }
  if(current!==String(mask))localStorage.setItem(stamp,String(mask));
  pending=clearing=0;storage='saved'
 }catch{storage='readonly'}
}
function storageNote(){
 if(storage==='blocked')return 'Storage unavailable. Lights last for this visit only.';
 if(storage==='readonly')return 'Changes last for this visit only. Earlier lights may return.';
 if(storage==='saved')return mask?'Lanterns saved in this browser.':'Lanterns cleared in this browser.';
 return 'Lanterns save here if your browser allows it.'
}
function lights(){
 let count=0;
 stories.forEach((s,i)=>{
  const done=!!(mask&1<<i),b=$('house'+i);count+=+done;
  b.classList.toggle('visited',done);b.querySelector('.go').textContent=done?'✓':'→';
  b.setAttribute('aria-label',s.title+' · '+s.label+(done?' · lantern lit':''));
  $('lights').children[i].classList.toggle('lit',done)
 });
 $('count').textContent=count===3?'All three lanterns are lit':count+' of 3 lanterns lit';
 $('post').hidden=count!==3;
 const note=storageNote();
 if($('saved').textContent!==note)$('saved').textContent=note
}
// Only the visitor chooses a landing. Nothing about this visit is saved.
const flight=$('flight');
// Only a newly lit third lantern offers the letter on the way out.
let offerPlane=false;
function landing(place){
 const start=place==='quay',sent=place==='workshop';
 $('flightTitle').textContent=start?'The gold plane':sent?'At the workshop':'On the sill';
 $('flightText').textContent=start?
  'On the quay, Arther and the girl hold out their plane. “You can pick a landing,” she says. “Or we can stay here and feel the wind.”':
  sent?'The plane leaves the quay, loops over the blue kitchen and skids across Samantha’s workbench. She spends the afternoon sewing a tiny parachute. “For the plane?” asks Arther. “For the pilot.” Out rolls a breadcrumb.':
  'You set the plane on the windowsill by the quay. Arther spends the afternoon making a sign. The girl reads it aloud. “FLIGHT DELAYED DUE TO EXCELLENT WEATHER.” They take their shoes off.';
 $('fold').setAttribute('transform',start?'translate(202 20) rotate(9)':sent?'translate(278 49)':'translate(42 17)');
 $('routes').hidden=!start;
 $('again').hidden=start;
 $('walk').textContent=start?'Leave the plane':'Return to Afternoon Lane';
 if(!flight.open)flight.showModal();
 flight.scrollTop=0;
 $('flightTitle').focus()
}
$('wing').onclick=()=>{if(id===-1&&mask===7)landing('quay')};
$('sendPlane').onclick=()=>landing('workshop');
$('sill').onclick=()=>landing('sill');
$('again').onclick=()=>landing('quay');
$('walk').onclick=$('exitFlight').onclick=()=>flight.close();
flight.onclose=()=>{if(id===-1&&mask===7)$('wing').focus()};
// On the sill, independent of the ticket and the lanterns.
const moonStops=[
 ['translate(21 39) rotate(48)','A crescent on the sill.'],
 ['translate(63 39)','Moon in the milk dish.'],
 ['translate(118 45) scale(.8)','The cat wears it as a smile.']
];
let moonStop=0,showLines=false;
const blankets=['Watch the stars together.','Float down. “I’m a pancake.”','Curl up. “I’m a moustache.”'];
function describeMoon(){
 $('moonPlace').textContent=moonStops[moonStop][1]+(showLines?' '+blankets[moonStop]:'')
}
$('blanket').onclick=()=>{
 showLines=!showLines;
 $('blanket').textContent=showLines?'Hide blanket lines':'Show blanket lines';
 describeMoon();
 keepBlanketInView($('blanket'))
};
$('moonMove').onclick=()=>{
 moonStop=(moonStop+1)%moonStops.length;
 const [pose]=moonStops[moonStop];
 $('moonChip').setAttribute('transform',pose);
 if(!moonStop)$('toCat').hidden=true;
 describeMoon()
};
// A pair of notes left outside. No visit to the booth or entry in storage.
const express=$('express');
function ticketSide(reverse,returning=false){
 $('conductor').textContent=returning?'Pip’s return':reverse?'Pip’s reply':'Leonard’s note';
 $('stub').textContent=returning?
  '“Yes.” Dad got off at the rug. He stood there in his socks until I asked what he was waiting for. “My little girl drives the last train. I walk her home.” He took my hand. We went the long way round the bed.':
  reverse?
  'You can read my side too. I held the ticket up to the lamp. A little moon fell on my pillow. I moved it along the wall, over the wardrobe and down Dad’s nose. He opened one eye. “Is this my stop?”':
  'I used to be the voice at the station. Today I spent all afternoon filing a ticket punch into the shape of a crescent. Here’s the first ticket, for Pip. You’re welcome to read it. “The Bedtime Express. One child. One moon. Either may sit by the window.”';
 $('postbag').open=false;
 $('tuck').open=false;
 $('tuck').hidden=!returning;
 $('ride').hidden=!reverse||returning;
 $('flip').textContent=returning?'Back to Pip’s reply':reverse?'Flip over':'Read Pip’s reply';
 $('flip').onclick=()=>ticketSide(returning||!reverse);
 if(!express.open)express.showModal();
 ticketTop()
}
function ticketTop(){
 express.scrollTop=0;
 $('conductor').focus({preventScroll:true})
}
// Keep the focused heading above the opening words, inside the ticket.
$('tuck').ontoggle=()=>{
 const fold=$('tuck');
 if(!fold.open)$('postbag').open=false;
 if(!express.open||fold.hidden||!fold.open)return;
 $('blanket').hidden=false;
 revealOpening(fold)
};
$('postbag').ontoggle=()=>{
 if(express.open&&$('tuck').open&&$('postbag').open)revealOpening($('postbag'))
};
function revealOpening(fold){
 const first=fold.querySelector('p').getBoundingClientRect();
 const bottom=express.getBoundingClientRect().bottom;
 if(first.bottom>bottom-8){
  const edge=Math.max(express.getBoundingClientRect().top,$('exitTicket').parentElement.getBoundingClientRect().bottom);
  const room=fold.getBoundingClientRect().top-edge-6;
  express.scrollTop+=Math.max(0,Math.min(room,first.bottom-bottom+12))
 }
};
$('reread').onclick=ticketTop;
$('ticket').onclick=()=>ticketSide(false);
$('ride').onclick=()=>ticketSide(true,true);
$('exitTicket').onclick=$('pass').onclick=()=>express.close();
// Keep the opener in sight first, then make room for the next reader.
function keepBlanketInView(anchor){
 const button=$('blanket');
 if(button.hidden||!window.innerHeight)return;
 const shift=button.getBoundingClientRect().bottom+6-window.innerHeight;
 if(shift>0 && anchor.getBoundingClientRect().top-shift>=6)
  window.scrollBy({top:Math.ceil(shift),behavior:'instant'})
}
express.onclose=()=>{
 if(id!==-1||express.open)return;
 const ticket=$('ticket');
 if(document.activeElement===document.body||express.contains(document.activeElement))ticket.focus();
 if(document.activeElement===ticket&&$('tuck').open)keepBlanketInView(ticket)
};
function render(){
 const t=stories[id];$('guide').hidden=!!t;$('tale').hidden=!t;
 $('toRead').textContent=t?'Read this page':'Choose a door';
 $('toBooth').hidden=!!t;
 $('page').setAttribute('aria-label',t?t.title:'Choose an Afternoon Door');
 $('land').setAttribute('aria-label',t?t.label:'A street of three seaside cottages');
 $('hint').textContent=t?'Drag to look around':'Tap a cottage · Drag to explore';
 const tag=$('repair');
 if(id===0 && beat===6 && document.activeElement===$('repairLabel'))$('who').focus({preventScroll:true});
 tag.open=false;
 tag.hidden=!(id===0 && beat===7);
 if(id===1&&beat>=4)saucer=null;
 $('saucer').hidden=!(id===1&&beat===0&&saucer!==null);
 const cue=id===1 && beat===4 && cupChoice;
 $('cupCue').hidden=!cue;
 $('cupCue').textContent=cue?(cue===1?'Red cup · Clink!':'Red cup · Silence.'):'';
 if(t){
  $('where').textContent=t.title+'  /  '+(beat<4?'Gift':'Return');
  $('who').textContent=t.names[+(beat>=4)];$('line').textContent=t.pages[beat];
  $('prev').disabled=beat===0;$('next').textContent=t.cues[beat];
  $('beats').innerHTML=t.pages.map((_,i)=>i<=beat?'<i class="lit"></i>':'<i></i>').join('');
  $('position').textContent=(beat+1)+' / 8';
  if(beat===7){
   const before=mask;
   save();
   if(before!==7 && mask===7)offerPlane=true
  }
 }
 lights();
 // A direct invitation builds only its room. The street waits for the first exit.
 try{world?.draw()}catch(e){world.stop();withoutPicture(e)}
}
// Move focus without selecting a gift, turning a page or opening the ticket.
function jump(target,anchor){
 $(target).focus({preventScroll:true});
 $(anchor).scrollIntoView({block:'start',behavior:'instant'})
}
$('toRead').onclick=()=>id<0?jump('house0','menu'):jump('who','page');
$('pageStart').onclick=()=>jump('who','words');
$('toBooth').onclick=()=>jump('ticket','booth');
$('toCat').onclick=()=>jump('moonMove','moonMove');
// Only an interrupted offer leaves a saucer. Zero is the solo reading.
let cupChoice=0,saucer=null;
$('saucer').onclick=()=>{
 if(id!==1||beat!==0||saucer===null)return;
 cupChoice=saucer;
 beat=3;
 render();
 jump('who','words')
};
function open(i,b=0,choice=0){
 if(i<0&&id===1&&beat===3)saucer=cupChoice;
 if(i===1&&choice)saucer=null;
 cupChoice=choice;
 if(i<0 && id>=0)$('toCat').hidden=moonStop===0;
 if(i>=0)$('kitchen').hidden=true;
 let old=id;id=i;beat=b;render();
 const invite=i<0 && offerPlane && mask===7;
 offerPlane=false;
 if(!world?.immersed()){
  const target=invite?$('wing'):i<0?$('house'+Math.max(0,old)):$('who');
  target.focus({preventScroll:true});
  if(i<0)target.scrollIntoView({block:invite?'center':'nearest',behavior:'instant'});
  else if(window.scrollY>24||innerWidth<851)window.scrollTo(0,0)
 }
}
function turn(step){
 beat+=step;
 render();
 if(world?.immersed())return;
 // The new disclosure comes before the page buttons. Let Tab find it.
 if(!$('repair').hidden){
  if(document.activeElement===$('next') || document.activeElement===$('prev'))
   $('who').focus({preventScroll:innerWidth<=850});
  if(innerWidth<=850 && $('repairLabel').getBoundingClientRect().bottom>innerHeight){
   $('words').scrollIntoView({block:'start',behavior:'instant'});
   return
  }
 }
 if(innerWidth>850)return;
 const who=$('who'),line=$('line');
 // Keep the reader's place when the new voice is already visible.
 if(who.getBoundingClientRect().top<0 ||
    line.getBoundingClientRect().top+parseFloat(getComputedStyle(line).lineHeight)>innerHeight){
  $('words').scrollIntoView({block:'start',behavior:'instant'})
 }
}
function advance(){if(id<0)return;if(beat===7)open(-1);else turn(1)}
function back(){if(beat>0)turn(-1);else open(-1)}
$('next').onclick=advance;$('prev').onclick=back;$('leave').onclick=()=>open(-1);
document.addEventListener('keydown',e=>{
 if(express.open||flight.open||$('notes').open||world?.immersed()||e.altKey||e.ctrlKey||e.metaKey)return;
 // Closing the ticket returns focus to its opener while Enter may still repeat.
 if(e.key==='Enter'&&e.repeat&&document.activeElement===$('ticket')){
  e.preventDefault();
  return
 }
 if(e.key==='Escape'&&id>=0)open(-1);
 if(document.activeElement!==$('port')&&id>=0){
  // Give each page, especially a second voice's invitation, a fresh press.
  if(e.repeat && (e.key==='ArrowRight'||e.key==='ArrowLeft'||
     (e.key==='Enter' && (document.activeElement===$('next')||document.activeElement===$('prev'))))){
   e.preventDefault();
   return
  }
  if(e.key==='ArrowRight')advance();
  if(e.key==='ArrowLeft')back()
 }
});
$('size').onclick=()=>{const large=document.body.classList.toggle('large');$('size').textContent=large?'Aa  Standard text':'Aa  Larger text';$('size').setAttribute('aria-pressed',String(large))};
$('kitchen').onclick=()=>open(1,0,moonStop);
$('about').onclick=()=>{
 const duet=id<0?`<section class="duet"><h3>The red cup · a game for two</h3>
 <p>Let your listener direct. Choose <b>Move the moon</b> until it’s in the milk dish for a clink, or on the cat for silence.</p>
 <p>Open <b>Coffee for two</b>. If you both choose <b>Visit his brother</b>, the reader makes the sound (or doesn’t) at “I got the red cup down.”</p>
 <p>Leave on page four and reopen Coffee for two to find your bookmark. Reloading clears the bookmark and the red cup cue.</p>
 <button id="findMoon">Go to the moon</button></section>`:'';

 const camera=world&&$('port').hidden?' The picture is paused. You can keep reading.':world?' With the picture focused, arrows move the camera and Home resets it. Pause stills the scene.':window.laneReading?'':' The picture is unavailable. All three stories work in reading view.';
 const harbor=window.offlineLane?'':' The separate Harbor has its own simulated ledger.';
 show('Afternoon Doors','<p><b>“May I show you what happened after you went home?”</b></p><p>In this fictional neighborhood, each person chooses which part of an afternoon to share. You can leave at any page. No resident has to earn a place here.</p>'+duet+'<p>Choose a story by title. Read each person’s four pages. A lantern lights on the last page. Light all three for a letter from the sky.</p><p>Use Tab and Enter to choose, left and right to turn pages and Escape to leave.'+camera+'</p><p>'+storageNote()+' Only the three lights are saved locally if possible. Downloads carry the stories without your lantern history. No account, recording or network AI is required by the story.'+harbor+'</p><p>Afternoon Lane'+(window.laneReading?' · Reading edition':' · Three.js r160')+'<br>Made with love in Elderlight.</p><button id="forget">Clear lanterns</button>');
 if(duet)$('findMoon').onclick=()=>{
   $('notes').close();
   $('kitchen').hidden=false;
   jump('moonMove','moonMove')
 };
 $('forget').onclick=()=>{save(true);open(-1);saucer=null;$('notes').close()}
};
$('copy').onclick=async()=>{
 if(location.protocol==='file:'||window.offlineLane)return show('Offline lane','<p>All three stories are here. Downloads carry the stories without your lantern history. Your browser may remember your lanterns.</p><p>Reloading clears the bookmark and the red cup cue. Open Coffee for two and turn to page four for a fresh invitation.</p><p>Keep the files together if you opened a folder copy.</p>');
 try{
  const text=async f=>{let r=await fetch(f);if(!r.ok)throw Error(f);return r.text()};
  const quiet=window.laneReading;
  const scene=quiet?[]:['LICENSE-three.txt','three.min.js','elderlane.js','memory.js','eldertales.js'];
  const [page,css,...scripts]=await Promise.all(['index.html','lane.css',...scene,'stories.js','doors.js'].map(text));
  let html=page.split('<script src=')[0]
   .replace('<link rel="stylesheet" href="lane.css">',()=>'<style>'+css+'</style>')
   .replace('href="index.html"','href="#"').replace(/<a href="harbor.html".*?<\/a>/,'');
  if(quiet)html=html.replace(/<a id="viewMode".*?<\/a>/,'');
  else html+='<!-- '+scripts.shift()+' -->';
  html+='<script>window.offlineLane=true;'+(quiet?'window.laneReading=true;':'')+'<\/script>';
  html+=scripts.map(s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'<\/script>').join('')+'</body></html>';
  let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=quiet?'Elderlight-Reading.html':'Elderlight-Afternoon-Lane.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }catch{show('Copy unavailable','<p>Try again when the connection returns. The stories are still open.</p>')}
};
function graphics(){
 const T=THREE,v=$('port'),r=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'});
 r.xr.enabled=true;r.xr.setReferenceSpaceType('local');r.setPixelRatio(Math.min(devicePixelRatio,1.65));v.append(r.domElement);
 const camera=new T.PerspectiveCamera(45,1,.04,205),rig=new T.Group(),ray=new T.Raycaster();
 rig.add(camera);let active,drag,xr=false,session,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,elapsed=0,prior=0,yaw=0,tilt=0,changed=true;
 const rooms={},clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function pose(){
  let [x,y,z,b]=id<0?[0,3.2,10.4,1.64]:id===0?[3,2.7,5,1]:[2.7,2.55,5.5,.8];
  let view=new T.Vector3(x,y-b,z),angles=new T.Spherical().setFromVector3(view);
  angles.theta+=yaw;angles.phi=clamp(angles.phi-tilt,.7,1.55);
  const distance=xr?(id<0?.72:.80):Math.max(1,(id<0?1.35:1.04)/camera.aspect);
  view.setFromSpherical(angles).multiplyScalar(distance);
  rig.position.copy(view);rig.position.y+=b;rig.rotation.y=angles.theta;
  if(!xr){camera.position.set(0,0,0);camera.rotation.set(angles.phi-Math.PI/2,0,0);camera.fov=id<0?45:42;camera.updateProjectionMatrix()}
  changed=true
 }
 function resize(){if(xr||!v.clientWidth||!v.clientHeight)return;r.setSize(v.clientWidth,v.clientHeight,false);camera.aspect=v.clientWidth/v.clientHeight;pose()}
 function draw(){
  if(!rooms[id]){
   const scene=new T.Scene();rooms[id]={scene,art:id<0?makeLane(scene):id===0?makeMemory(scene):makeStill(scene,id)}
  }
  if(active!==rooms[id]){active=rooms[id];active.scene.add(rig);yaw=tilt=0;pose()}
  if(id<0)active.art.setVisited(mask);else active.art.setBeat(beat);
  changed=true;if(xr)panel()
 }
 function reset(){yaw=tilt=0;pose()}
 function turn(h,t){yaw=clamp(yaw+h,-.7,.7);tilt=clamp(tilt+t,-.18,.56);pose()}
 function pick(e){
  if(id>=0)return -1;let b=v.getBoundingClientRect();ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},camera);
  const a=active.art.targets;return a.indexOf(ray.intersectObjects(a,false)[0]?.object)
 }
 $('center').onclick=reset;
 v.onpointerdown=e=>{if(!xr&&!drag){drag=[e.clientX,e.clientY,e.pointerId,yaw,tilt,false];v.setPointerCapture(e.pointerId)}};
 v.onpointermove=e=>{
  if(!drag){v.style.cursor=pick(e)<0?'grab':'pointer';return}
  if(drag[2]!==e.pointerId)return;
  let x=e.clientX-drag[0],y=e.clientY-drag[1];if(Math.hypot(x,y)>6)drag[5]=true;
  if(drag[5]){yaw=drag[3];tilt=drag[4];turn(-x*.006,y*.006)}
 };
 v.onpointerup=e=>{if(!drag||e.pointerId!==drag[2])return;const n=drag[5]?-1:pick(e);drag=null;if(n>=0)open(n)};
 window.onblur=v.onlostpointercapture=v.onpointercancel=()=>drag=null;
 v.onkeydown=e=>{
  const d={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,.09],ArrowDown:[0,-.09],Home:[0,0]}[e.key];
  if(!d||xr)return;e.preventDefault();if(e.key==='Home')reset();else turn(...d)
 };
 const plate=document.createElement('canvas');plate.width=1440;plate.height=498;
 const ctx=plate.getContext('2d'),tex=new T.CanvasTexture(plate);tex.colorSpace=T.SRGBColorSpace;
 const board=new T.Mesh(new T.PlaneGeometry(1.86,.64325),new T.MeshBasicMaterial({map:tex,depthTest:false,depthWrite:false,transparent:true}));
 rig.add(board);board.position.set(0,-.69,-1.48);board.rotation.x=-.39;board.renderOrder=400;board.visible=false;
 function panel(){
  let t=stories[id];ctx.fillStyle='#0a1927';ctx.fillRect(0,0,1440,498);ctx.textAlign='center';ctx.fillStyle='#ffdb95';ctx.font='bold 48px sans-serif';
  ctx.fillText(t?t.names[+(beat>=4)]+'     '+(beat+1)+'/8':'Afternoon Lane    •    '+$('count').textContent,720,68,1390);
  ctx.fillStyle='#fff7e6';ctx.font='44px Georgia';let line='',y=140;
  for(const word of (t?t.pages[beat]:'Pick a cottage. Aim at a button and select with either controller.').split(' ')){
   if(ctx.measureText(line+' '+word).width>1350){ctx.fillText(line,720,y);line='';y+=53}
   line+=(line?' ':'')+word
  }
  ctx.fillText(line,720,y);
  (t?['Lane','Back',beat===7?'Finish':'Next','Exit VR']:['Helicopter','Coffee','WELCUM','Exit VR']).forEach((s,i)=>{
   ctx.fillStyle='#ffdb95';ctx.fillRect(i*360+9,333,342,154);ctx.fillStyle='#0a1927';ctx.font='bold 46px sans-serif';ctx.fillText(s,i*360+180,427,319)
  });tex.needsUpdate=true
 }
 const controls=[];function hit(c){c.updateWorldMatrix(true,false);ray.ray.origin.setFromMatrixPosition(c.matrixWorld);ray.ray.direction.set(0,0,-1).transformDirection(c.matrixWorld);return ray.intersectObject(board,false)[0]}
 for(let i=0;i<2;i++){
  const c=r.xr.getController(i),laser=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3(0,0,-1)]),new T.LineBasicMaterial({color:0xffdb95,transparent:true,depthTest:false}));
  rig.add(c);c.add(laser);laser.renderOrder=402;controls.push([c,laser]);
  c.addEventListener('select',()=>{
   if(lost||!xr||!c.visible)return;let h=hit(c);if(!h)return;let x=h.uv.x*1440,y=(1-h.uv.y)*498;
   if(y<333||y>487||x%360<9||x%360>351)return;let p=Math.floor(x/360);
   if(p===3)session?.end().catch(()=>{});else if(id<0)open(p);else [()=>open(-1),back,advance][p]()
  })
 }
 function finish(){session=null;xr=board.visible=false;resize()}
 $('vr').onclick=async()=>{
  if(!navigator.xr)return show('Visit in VR','<p>For headset mode, open the secure site in a browser with immersive WebXR. Every story is also here on screen.</p>');
  try{
    session=await navigator.xr.requestSession('immersive-vr');session.addEventListener('end',finish,{once:true});xr=board.visible=true;reset();panel();await r.xr.setSession(session)
  }catch{try{await session?.end()}catch{}finish();show('Still on screen','<p>Couldn’t enter immersive VR. Check your headset and permission. The doors work here too.</p>')}
 };
 function motion(){let m=$('motion');m.title=paused?'Resume motion':'Pause motion';m.setAttribute('aria-label',m.title);m.textContent=paused?'▷':'Ⅱ';if(!paused)changed=true}
 $('motion').onclick=()=>{paused=!paused;motion()};motion();resize();new ResizeObserver(resize).observe(v);
 let lost=false;
 const tools=document.querySelector('.tools');
 r.domElement.addEventListener('webglcontextlost',e=>{
  e.preventDefault();
  if(!world||lost)return;
  lost=true;drag=null;
  const focused=document.activeElement;
  if([v,$('center'),$('motion'),$('vr')].includes(focused))
   $(id<0?'house0':'who').focus();
  v.hidden=tools.hidden=$('hint').hidden=true;
  $('pictureStatus').textContent='Picture paused. You can keep reading.';
  session?.end().catch(()=>{})
 });
 r.domElement.addEventListener('webglcontextrestored',()=>{
  if(!lost||!world)return;
  lost=false;
  v.hidden=tools.hidden=$('hint').hidden=false;
  $('pictureStatus').textContent='';
  // Refresh the current scene even at rest. Never replay a story or a save.
  resize();changed=true
 });
 r.setAnimationLoop(ms=>{
  if(lost||!active||document.hidden&&!xr||paused&&!xr&&!changed)return;
  if(!xr&&!changed&&ms-prior<32)return;
  if(!paused)elapsed+=clamp((ms-prior)/1000,0,.05);prior=ms;
  if(xr)for(const [c,l] of controls)if(c.visible)l.scale.z=hit(c)?.distance||2;
  // Hold this room's last frame through a page turn or a change of view.
  if(!paused)active.sample=elapsed;
  active.art.update(active.sample??0,active.sample===undefined);r.render(active.scene,camera);changed=false
 });
 return {draw,immersed:()=>xr,stop:()=>r.setAnimationLoop(null)}
}
if(window.laneReading || (window.offlineLane && new URLSearchParams(location.search).has('read'))){
 $('land').hidden=true;
 document.body.classList.add('reading');
 if($('viewMode')){
  $('viewMode').textContent='Visit the 3D lane';
  $('viewMode').href='?view';
  document.querySelector('.brand').href='?read'
 }
 if(location.protocol!=='file:')$('copy').textContent='Save reading copy'
}else try{world=graphics()}catch(e){withoutPicture(e)}
function withoutPicture(e){
 console.warn(e);world=null;document.querySelector('.tools').hidden=true;
 $('port').hidden=true;$('hint').hidden=true;
 $('land').hidden=true;
 document.body.classList.add('reading');
 if($('viewMode'))$('viewMode').textContent='Reload without 3D';
}
if(window.offlineLane){$('copy').textContent='Offline edition';document.querySelector('.brand').onclick=e=>{e.preventDefault();open(-1)}}
const entry=stories.findIndex(s=>location.hash==='#'+s.slug);
if(entry>=0)open(entry);else render()
})()
