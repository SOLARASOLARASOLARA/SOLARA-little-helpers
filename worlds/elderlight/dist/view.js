'use strict';
window.startHarbor=({jump,show,move,mode,money})=>{
const $=id=>document.getElementById(id),v=$('ocean'), T=THREE;
const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local');
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));v.appendChild(renderer.domElement);
const camera=new T.PerspectiveCamera(44,1,.04,220), rig=new T.Group(),isle=new T.Scene(),memory=new T.Scene();
let scene=isle,island=makeIsland(isle),toy,place=0,az=0,el=0,drag=null,r,freeze=matchMedia('(prefers-reduced-motion: reduce)').matches,xr=false,session,secs=0,last=0;
const offsets=[[4,4.8,12,0,1.9,0],[.35,1.5,5.5,0,1.65,0],[1.4,1.55,2.1,-1.85,1.9,0],[3,2.7,5,0,1,0]];
const lines=['Samantha · “Grandpa, don’t look yet. I’ve glued the newspaper to the helicopter.”','Samantha · “I wanted to take you flying for once. See that crooked window? That’s your seat.”','Samantha · “I hope you play with it when I’m not looking.”','Archie · “Brrrrrrrrrrrrrrrrrrr.”'];
let line=0, step=0;
const bubble=document.createElement('div');bubble.className='bubble';bubble.hidden=true;v.after(bubble);
function moment(){bubble.innerHTML='<div class="talk" aria-live="polite">'+lines[line]+'</div><button>'+(line===3?'Back to the harbor':'Turn the rotor →')+'</button>';bubble.querySelector('button').onclick=turn;panel()}
function turn(){if(line===3){move(0);return}line++;step+=1;moment()}
const clamp=(n,l,h)=>Math.min(h,Math.max(l,n));
function position(){
 let [x,y,z,a,b,e]=offsets[place],far=place===0||place===3,aspect=camera.aspect;
 const dir=new T.Vector3(x-a,y-b,z-e),sph=new T.Spherical().setFromVector3(dir);
 if(far){sph.theta+=az;sph.phi=clamp(sph.phi-el,.6,1.53);
 const scale=xr?.91:Math.max(place===3?1.09:1.04,1.10/aspect);
 dir.setFromSpherical(sph).multiplyScalar(scale);x=a+dir.x;y=b+dir.y;z=e+dir.z;
 }else{sph.theta+=az;sph.phi=clamp(sph.phi-el,.4,2.5);dir.setFromSpherical(sph);a=x-dir.x;b=y-dir.y;e=z-dir.z}
 rig.position.set(x,y,z);rig.rotation.set(0,Math.atan2(x-a,z-e),0);
 if(!xr){
 camera.position.set(0,0,0);camera.rotation.set(Math.atan2(b-y,Math.hypot(a-x,e-z)),0,0);
 camera.fov=far?(place===3?42:44):67;camera.zoom=1;if(place===3&&v.clientHeight>520)camera.rotation.x-=.032;camera.updateProjectionMatrix();
 }
}
function resize(){if(xr)return;let w=v.clientWidth,h=v.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;position()}
function view(i){
 if(!Number.isInteger(i)||i<0||i>3)return;
 if(i===3&&!toy){try{toy=makeMemory(memory)}catch(e){show('Workshop closed','<p>Refresh the island to reload the workshop.</p>');return}}
 place=i;line=step=0;scene=place===3?memory:isle;scene.add(rig);az=el=0;position();
 bubble.hidden=place!==3;$('hint').hidden=place===3;
 v.parentNode.classList.toggle('story',i===3);
 if(place===3)moment();else panel()
}
function adjust(dx,dy){az+=dx;el=clamp(el+dy,-1,1);if(place===3){az=clamp(az,-.85,.55);el=clamp(el,-.16,.75)}position()}
v.onpointerdown=e=>{if(!xr){drag=[e.clientX,e.clientY,e.pointerId];v.setPointerCapture(e.pointerId)}};
v.onpointermove=e=>{if(drag&&drag[2]===e.pointerId){adjust((drag[0]-e.clientX)*.008,(e.clientY-drag[1])*.006);drag=[e.clientX,e.clientY,e.pointerId]}};
v.onlostpointercapture=v.onpointerup=v.onpointercancel=window.onblur=()=>drag=null;
v.onkeydown=e=>{let d={ArrowRight:[.15,0],ArrowLeft:[-.15,0],ArrowDown:[0,-.12],ArrowUp:[0,.12],Home:[0,0]}[e.key];if(!d||xr)return;e.preventDefault();if(e.key==='Home')az=el=0;adjust(...d)};
let plate=new T.Group();rig.add(camera,plate);plate.visible=false;
const art=document.createElement('canvas');art.width=1200;art.height=330;let ctx=art.getContext('2d'),texture=new T.CanvasTexture(art);texture.colorSpace=T.SRGBColorSpace;
const board=new T.Mesh(new T.PlaneGeometry(1.54,.4235),new T.MeshBasicMaterial({map:texture,transparent:true,depthTest:false,depthWrite:false}));board.renderOrder=150;plate.add(board);board.position.set(0,-.54,-1.46);board.rotation.x=-.34;
function panel(){
 if(!r)return;
 ctx.clearRect(0,0,1200,330);ctx.fillStyle='#081a28';ctx.fillRect(0,0,1200,330);ctx.textAlign='center';
 ctx.fillStyle='#ffdf9e';ctx.font='bold 45px sans-serif';ctx.fillText('Day '+r.n+'    •    '+money(r.cash)+'    •    '+(r.closed?'Archive':r.n?'Bills paid':'Ready')+'    •    '+r.rooms+'/3 upgrades',600,68,1150);
 ctx.font='34px sans-serif';ctx.fillStyle='#f2fbfa';ctx.fillText(place===3?lines[line]:['Elderlight  /  Select a button with either controller','The pier  /  Power first. The chair is always free.','The porch  /  Take the afternoon off.'][place],600,138,1140);
 ['View →',place===3?(line===3?'Home':'Rotor'):'+7 days',freeze?'Resume':'Pause','Exit VR'].forEach((s,i)=>{ctx.fillStyle='#ffdb91';ctx.fillRect(i*300+10,180,280,130);ctx.fillStyle='#10212c';ctx.font='bold 43px sans-serif';ctx.fillText(s,150+300*i,260,253)});texture.needsUpdate=true
}
const ray=new T.Raycaster(),controllers=[];
const laserGeo=new T.BufferGeometry().setFromPoints([new T.Vector3(0,0,0),new T.Vector3(0,0,-1)]);
for(let i=0;i<2;i++){
 let ctrl=renderer.xr.getController(i),laser=new T.Line(laserGeo,new T.LineBasicMaterial({color:0xffdaa0,transparent:true,depthTest:false}));laser.renderOrder=200;ctrl.add(laser);rig.add(ctrl);controllers.push({ctrl,laser});
 ctrl.addEventListener('select',()=>{if(!xr||!ctrl.visible)return;let h=hit(ctrl);if(!h||h.uv.y>150/330)return;
 const idx=clamp(Math.floor(h.uv.x*4),0,3);
 if(idx===0)move((place+1)%4);if(idx===1)place===3?turn():jump();if(idx===2)mode();if(idx===3)session?.end().catch(()=>{})});
}
function hit(ctrl){ctrl.updateWorldMatrix(true,false);ray.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);ray.ray.direction.set(0,0,-1).transformDirection(ctrl.matrixWorld);return ray.intersectObject(board,false)[0]}
function end(){xr=false;plate.visible=false;session=null;resize();$('hint').textContent='VR ended · Drag to explore'}
let supported=false;
if(navigator.xr)navigator.xr.isSessionSupported('immersive-vr').then(y=>supported=y).catch(()=>{});
$('vr').onclick=async()=>{
 if(!supported)return show('Visit in VR','<p>Immersive VR isn’t available in this browser. Open this private address on a WebXR headset with permission to enter VR. The same stops, story and ledger are available on screen.</p>');
 try{session=await navigator.xr.requestSession('immersive-vr');session.addEventListener('end',end,{once:true});xr=plate.visible=true;position();await renderer.xr.setSession(session);panel()}
 catch(e){try{await session?.end()}catch{}end();show('Still on screen','<p>The headset did not start. Check permission or use the pier and porch here.</p>')}
};
function motion(){let b=$('motion');b.title=freeze?'Resume motion':'Pause motion';b.setAttribute('aria-label',b.title);b.textContent=freeze?'▷':'Ⅱ';panel()}
motion();new ResizeObserver(resize).observe(v);resize();view(0);
renderer.domElement.addEventListener('webglcontextlost',()=>{$('hint').textContent='Graphics paused · Reload if needed';drag=null});
renderer.setAnimationLoop(ms=>{
 let dt=clamp((ms-last)/1000,0,.05);last=ms;if(!freeze)secs+=dt;
 if(xr)for(let {ctrl,laser} of controllers)if(ctrl.visible)laser.scale.z=hit(ctrl)?.distance||2.3;
 if(place===3)toy.update(secs+step*1.5,freeze);else island.update(secs,freeze);
 renderer.render(scene,camera)
});
return {view,state(next){r=next;island.setState(!r.closed,r.rooms);panel()},pause(){freeze=!freeze;motion()}}
}
