// Samantha's afternoon • the workbench and its handmade little helicopter
window.makeMemory=function(scene) {
  const T=THREE,PI=Math.PI,P=(...a)=>new T.Vector3(...a);
  let seed=3098;
  function rnd(){return ((seed=Math.imul(seed,22695477)+1|0)>>>0)/4294967296}
  function group(p,x=0,y=0,z=0,a=0){let o=new T.Group();p.add(o);o.position.set(x,y,z);o.rotation.y=a;return o}
  const room=group(scene,0,0,0,.454),heli=group(room,.057,0,.075,.344);heli.scale.x=.909;
  scene.background=new T.Color(0x241e32);
  const sun=new T.DirectionalLight(0xffcd81,2.7),key=new T.DirectionalLight(0xffecdb,2.25);
  sun.position.set(-3,6,-3);key.position.set(-5,6,4);
  room.add(sun,key,new T.HemisphereLight(0xffeae2,0xb57660,1.61));
  const rim=new T.DirectionalLight(0xcab4ff,.97);rim.position.set(4,2,3);room.add(rim);
  const palette=new Map();
  function mat(c){if(c?.isMaterial)return c;if(!palette.has(c))palette.set(c,new T.MeshStandardMaterial({color:c,roughness:.64}));return palette.get(c)}
  const basic=color=>new T.MeshBasicMaterial({color});
  const amber=new T.MeshStandardMaterial({color:0xefab42,roughness:.28,metalness:.19}),warm=basic(0xffdf99);
  const red=0xc63b2b, dark=0x382138,cream=0xffe0a0,green=0x1b766e, sky=0x92cbbd;
  // Fine wood grain in local geometry space; nothing loaded across the network.
  function texture(size,fn){
    if(typeof document==='undefined')return null;
    const cv=document.createElement('canvas');cv.width=cv.height=size;
    fn(cv.getContext('2d'),size);
    const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
  }
  const grain=texture(512,(c,S)=>{
    c.fillStyle='#fde7bf';c.fillRect(0,0,S,S);
    for(let i=0;i<1800;i++){
      const y=rnd()*S,w=rnd()*5+.5;
      c.strokeStyle=i%4?'rgba(149,60,29,'+(rnd()*.12)+')':'rgba(255,252,183,.28)';
      c.lineWidth=w*.57;c.beginPath();
      for(let x=0;x<=S;x+=4){let f=x*2*PI/S;
        c.lineTo(x,y+5*Math.cos(f+Math.sin(y*.05))+1.4*Math.sin(f*3+y*.031)+rnd()*.65);
      }c.stroke();
    }
  });
  const wood=color=>new T.MeshStandardMaterial({map:grain,color,roughness:.7});
  const pine=wood(0xf2b469),honey=wood(0xffda92),walnut=wood(0x9f5636),oak=wood(0xb47854),cherry=wood(0x82412d);
  const B=new T.BoxGeometry(),S=new T.SphereGeometry(1,16,12);
  function put(p,g,c,x,y,z,w=1,h=1,d=1){const o=new T.Mesh(g,mat(c));o.position.set(x,y,z);o.scale.set(w,h,d);p.add(o);return o}
  const box=(p,c,...a)=>put(p,B,c,...a);
  const bulb=(p,c,x,y,z,r,sy=r,sz=r)=>put(p,S,c,x,y,z,r,sy,sz);
  function tube(p,c,a,b,r,r2=r){
    const u=P(...a),v=P(...b),w=u.clone().lerp(v,.5);
    const m=put(p,new T.CylinderGeometry(r2,r,v.distanceTo(u),18),c,w.x,w.y,w.z);
    m.quaternion.setFromUnitVectors(P(0,1,0),v.sub(u).normalize());return m;
  }
  function plank(p,c,pts,z,d,bevel=.03){
    const shape=new T.Shape(pts.map(q=>new T.Vector2(q[0],q[1])));
    return put(p,new T.ExtrudeGeometry(shape,{depth:d,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3}),c,0,0,z-d/2);
  }
  function decal(p,x,y,z,w,h,tx,c=0xffffff,flat=true){
    const mesh=put(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,map:tx}),x,y,z);
    mesh.rotation.x=flat?-PI/2:0;return mesh
  }
  const aoTex=texture(128,(c,S)=>{let g=c.createRadialGradient(64,64,0,64,64,63);g.addColorStop(0,'rgba(44,13,31,.7)');g.addColorStop(.6,'rgba(44,13,31,.4)');g.addColorStop(1,'rgba(44,13,31,0)');c.fillStyle=g;c.fillRect(0,0,S,S)});
  const shadow=(p,x,z,w,h,y=.013)=>decal(p,x,y,z,w,h,aoTex);
  // Front of the workshop and sunset through a timber casement window
  box(room,dark,0,-.202,0,16,.22,9);
  for(let i=0;i<14;i++)box(room,wood([0xab7656,0xa06c55,0xae765f,0xb17954][i%4]),0,-.066,4.04-i*.591,15,.13,.584);
  const dusk=texture(512,(c,W)=>{
    let g=c.createLinearGradient(0,0,0,W);g.addColorStop(0,'#182748');g.addColorStop(.38,'#70638c');g.addColorStop(.6,'#fc9d74');g.addColorStop(.8,'#ffd088');g.addColorStop(1,'#603458');
    c.fillStyle=g;c.fillRect(0,0,W,W);
    c.fillStyle='#ffeac1';for(let j=0;j<240;j++)c.fillRect(rnd()*W,rnd()*W*.528,rnd()*1.51,.92);
    c.beginPath();c.arc(196,333,17,0,2*PI);c.fill();
    for(let j=0;j<3;j++){
      c.fillStyle=['#ac6c78','#704b6b','#3b3759'][j];
      c.beginPath();c.moveTo(0,W);for(let x=0;x<=W;x+=2)c.lineTo(x,362+j*38+18*Math.sin(x*.031+j*4)+8*Math.sin(.073*x+j)+rnd()*6);
      c.lineTo(W,W);c.closePath();c.fill();
    }
  });
  put(room,new T.PlaneGeometry(14,7),new T.MeshBasicMaterial({map:dusk}),0,2.985,-4.1);
  for(let x=-8;x<=8;x+=4)box(room,0x43283c,x,2.73,-3.53,.172,7.5,.22);
  for(let h of [.41,3.68])box(room,0x472c3d,0,h,-3.51,17,.203,.33);
  box(room,walnut,0,.288,-3.42,16,.162,.62);
  // Desk drawings on paper
  const print=texture(512,(c,s)=>{
    c.fillStyle='#ffedca';c.fillRect(0,0,s,s);
    c.strokeStyle='#edcba6';c.lineWidth=1;
    for(let i=0;i<s;i+=24){c.beginPath();c.moveTo(i,0);c.lineTo(i,s);c.moveTo(0,i);c.lineTo(s,i);c.stroke()}
    c.strokeStyle='#20678b';c.lineWidth=4;c.lineCap='round';
    const scribble=pts=>{for(let i=0;i<2;i++){c.beginPath();for(const q of pts)c.lineTo(q[0]+rnd()*5,q[1]+rnd()*5);c.stroke()}};
    scribble([[56,221],[363,226],[386,177],[420,181],[406,248],[203,272],[117,289],[72,262],[56,221]]);
    scribble([[118,209],[159,145],[223,136],[260,232],[110,223]]);scribble([[194,159],[183,101]]);
    scribble([[62,106],[323,94]]);scribble([[147,273],[147,319],[262,318]]);scribble([[102,317],[233,311],[239,274]]);
    c.font='italic 38px Georgia';c.fillStyle='#284467';c.fillText('For Grandpa',65,410);c.fillStyle='#ba3d36';c.fillText('♥',351,409);
  });
  const plan=group(room,.294,.003,.388,-.189);
  box(plan,cream,0,.001,0,2.86,.011,2.63);decal(plan,0,.009,0,2.85,2.616,print);
  // Helicopter fuselage, cabin and tapering tail
  shadow(heli,.226,0,3.38,2.19,.031);
  const body=[[-.598,.87],[-.414,.573],[-.208,.431],[.86,.42],[1.241,.525],[1.365,.692],[1.303,.927],[1.041,1.262],[.756,1.387],[-.094,1.394],[-.373,1.262]];
  plank(heli,pine,body,0,.838,.109);
  plank(heli,green,[[-.56,.761],[-.387,.53],[-.203,.384],[.904,.379],[1.279,.485],[1.434,.694],[1.401,.764]],0,1.028,.028);
  plank(heli,red,[[-1.909,1.003],[-1.851,1.162],[-.373,1.169],[-.308,.754]],0,.213,.044);
  plank(heli,red,[[-1.795,.914],[-2.072,1.574],[-1.851,1.574],[-1.59,1.049],[-1.548,.772],[-1.692,.772]],0,.279,.03);
  for(const i of [-1,1]) {
    const s=i*.521;
    plank(heli,cream,[[-1.97,1.31],[-2.01,1.405],[-1.788,1.405],[-1.747,1.31]],.178*i,.012,.006);
    plank(heli,cream,[[-1.21,1.167],[-1.08,1.167],[-.958,.873],[-1.1,.881]],i*.155,.007,.01);
    const z=i*.601;
    for(const x of [-.16,.838])tube(heli,walnut,[x,.551,i*.265],[x-.112,.107,z],.064);
    tube(heli,honey,[-.619,.112,z],[1.132,.112,z],.087);
    tube(heli,honey,[1.122,.112,z],[1.362,.243,z],.087);
    for(const a of [[-.619,.112],[1.128,.112],[1.36,.242]])bulb(heli,honey,a[0],a[1],z,.087);
    shadow(heli,.247,z,2.367,.318,.037);
    // blue lacquer windowpanes, inlay and highlights
    const glass=new T.MeshStandardMaterial({color:0x265f75,metalness:.28,roughness:.157});
    for(const pts of [[[-.29,.904],[-.257,1.21],[-.151,1.274],[.125,1.26],[.122,.904]],[[.316,.904],[.316,1.274],[.72,1.27],[.95,1.153],[1.118,.914]]]){
      plank(heli,honey,pts,s,.025,.042);
      plank(heli,glass,pts,s+i*.056,.018,.015);
    }
    for(const x of [-.22,.342,.425])tube(heli,basic(0xa6d4ce),[x,1.008,i*.603],[x+.104,1.221,i*.603],.011);
    tube(heli,walnut,[.711,.882,i*.586],[.711,1.331,i*.586],.031);
    for(const x of [-.162,.397])tube(heli,amber,[x,.821,i*.559],[x+.116,.821,i*.559],.017);
    tube(heli,cream,[-.383,.677,i*.562],[1.203,.677,i*.562],.021);
    tube(heli,red,[.111,.617,i*.536],[.111,.617,i*.601],.171);
    const star=[];for(let j=0;j<10;j++)star.push([.111+Math.sin(j*PI/5)*(j%2?.061:.136),.617+Math.cos(j*PI/5)*(j%2?.061:.136)]);
    plank(heli,cream,star,i*.613,.01,.004);
    tube(heli,amber,[1.375,.718,.322*i],[1.444,.718,.322*i],.093);
    bulb(heli,warm,1.441,.718,.322*i,.044,.071,.073);
  }
  tube(heli,walnut,[.256,1.442,0],[.256,1.59,0],.322,.269);
  tube(heli,amber,[.252,1.59,0],[.252,1.797,0],.085);
  const rot=group(heli,.253,1.79,0);
  box(rot,honey,0,0,0,3.52,.068,.157);
  for(const s of [-1,1]){box(rot,red,s*1.648,.001,0,.219,.075,.166);box(rot,red,s*1.422,0,0,.053,.078,.161)}
  tube(rot,amber,[0,-.057,0],[0,.084,0],.151,.108);bulb(rot,red,0,.099,0,.074,.047,.074);
  const rear=group(heli,-1.814,1.179,.209);
  box(rear,honey,0,0,0,.126,.86,.053);for(let s of [-1,1])box(rear,green,0,.389*s,.006,.135,.093,.056);
  bulb(rear,amber,0,0,.069,.092);
  // Bottle of glue, wonky crayons, a pot of brushes and stacked scrap timber
  const glue=group(room,2.203,0,-.746,.417);
  shadow(glue,0,0,1.06,.799);tube(glue,0xfff3d8,[0,.038,0],[0,.851,0],.302,.28);
  tube(glue,0xfff3d8,[0,.849,0],[0,.975,0],.28,.139);
  tube(glue,0xc94424,[0,.97,0],[0,1.091,0],.142);
  tube(glue,0xe56326,[0,1.09,0],[0,1.327,0],.092,.035);
  tube(glue,0x338796,[0,.135,0],[0,.73,0],.309,.298);
  tube(glue,cream,[0,.195,0],[0,.231,0],.312);
  tube(glue,cream,[0,.667,0],[0,.707,0],.308);
  const label=texture(128,(c,s)=>{c.fillStyle='#FDE3AE';c.beginPath();c.arc(64,64,62,0,PI*2);c.fill();c.fillStyle='#7A3724';c.font='bold 32px sans-serif';c.textAlign='center';c.fillText('GLUE',64,76)});
  decal(glue,0,.454,.314,.39,.39,label,0xffffff,false);
  const colors=[red,0x168ca3,0xf9b341,0x438b4b,0x774598];
  function crayon(x,z,i,a){
    const g=group(room,x,.077,z,a);
    shadow(g,0,0,1.27,.274,-.058);tube(g,colors[i],[-.461,0,0],[.422,0,0],.066);
    tube(g,colors[i],[.422,0,0],[.556,0,0],.066,.021);
    tube(g,cream,[-.303,0,0],[.317,0,0],.069);
    for(const p of [-.276,-.174,.224])tube(g,colors[i],[p,0,0],[p+.06,0,0],.072)
  }
  crayon(-1.948,1.094,1,.775);crayon(-1.634,1.268,0,1.052);crayon(2.035,1.145,2,-.569);
  const pot=group(room,-2.462,0,-1.317);
  shadow(pot,0,0,1.33,1.01);
  tube(pot,green,[0,.019,0],[0,.978,0],.273,.369);
  tube(pot,amber,[0,.941,0],[0,1.001,0],.388);
  tube(pot,dark,[0,1,0],[0,1.01,0],.326);
  for(let i=0;i<7;i++){
    const x=.135*(i-3),z=rnd()*.36-.18,y=1.463+rnd()*.474;
    tube(pot,colors[i%5],[x*.385,.951,z],[x,y,z],.046);
    tube(pot,amber,[x,y,z],[x*1.072,y+.149,z],.047,.035);
    bulb(pot,i%2?0xab6b45:0x664333,x*1.076,y+.213,z,.046,.096,.046)
  }
  for(const side of [-1,1]){
    const stack=group(room,side*3.31,0,.349,-.266);
    shadow(stack,0,0,2.5,1.27);
    for(let i=0;i<4;i++)box(stack,i%2?pine:walnut,.11*i,.091+i*.167,0,1.386,.153,.429).rotation.y=.396*rnd();
  }
  const jar=group(room,2.04,0,.355);
  shadow(jar,0,0,1.12,.88);
  tube(jar,red,[0,0,0],[0,.312,0],.224,.257);
  tube(jar,0xe0c190,[0,.315,0],[0,.359,0],.258);tube(jar,0xad241b,[0,.357,0],[0,.368,0],.224);
  bulb(jar,red,.213,.295,.135,.038,.121,.047);
  for(let j=0;j<20;j++){
    let a=rnd()*PI*2;
    const x=2.02*Math.cos(a),z=1.066*Math.sin(a);if(Math.abs(x)<1.11)continue;
    box(room,j%4?pine:honey,x,.037,z,.045+rnd()*.097,.036,.049).rotation.y=a+3*rnd()
  }
  // Brass afternoon door hidden in the books on the sill
  const door=group(room,.522,.381,-3.152);
  for(let j=0;j<8;j++){
    const x=.55+j*.234,h=1.06+rnd()*.495;
    const o=group(door,x,0,.087);
    o.rotation.z=-.081;
    box(o,[red,green,0x835231,0x935069][j%4],0,h*.5,0,.205,h,.64);
    for(let t of [.15,.87])box(o,amber,0,h*t,.321,.206,.033,.016)
  }
  box(door,0x27809a,0,.619,0,.759,1.232,.092);
  for(const s of [-1,1])box(door,amber,s*.396,.655,.029,.082,1.302,.173);
  box(door,amber,0,1.276,.033,.853,.073,.144);bulb(door,amber,.24,.58,.104,.069);
  box(door,warm,0,.912,.074,.483,.368,.031);
  box(door,walnut,0,.907,.113,.509,.034,.036);box(door,walnut,0,.901,.113,.039,.411,.028);
  // Suspended motes catch the light
  const motes=new Float32Array(90*3);for(let i=0;i<motes.length;){motes[i++]=rnd()*9-4.5;motes[i++]=rnd()*3.6;motes[i++]=rnd()*3.3-3.56}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(motes,3));
  const dust=new T.Points(geo,new T.PointsMaterial({size:.031,color:0xffe5b7,transparent:true,opacity:.67,depthWrite:false}));room.add(dust);
  let flight=0;
  function setBeat(n){
    flight=n;
    heli.position.y=n===5?.48:n===6?.66:n===7?.14:0;
    heli.rotation.z=n===5?.09:n===6?-.14:0;
    key.intensity=n>=4?1.34:2.25;
    warm.color.setHex(n>=4?0xffb25e:0xffdf99);
  }
  function update(seconds,reducedMotion=false){
    const t=reducedMotion?0:seconds;
    rot.rotation.y=-.39+flight*.31+(flight===5||flight===6?t*3:.27*Math.sin(.544*t));
    rear.rotation.z=.713+.51*Math.sin(.71*t);
    dust.position.y=.121*Math.sin(t*.3);dust.position.x=.134*Math.sin(t*.381);
  }
  // This is a keepsake of a past afternoon. Operating power does not erase it.
  function setState(powered,dreamCount){dust.visible=!!powered;warm.color.setHex(dreamCount>0?0xffeeb4:0xffcd6f)}
  update(0,true);return {setState,update,setBeat}
};
