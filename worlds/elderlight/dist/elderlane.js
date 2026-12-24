// Elderlight • Afternoon Lane • shares the harbor sky and sea. Units are metres. All visual assets are procedural.
window.makeLane = function(scene) {
  const T=THREE, V=(...p)=>new T.Vector3(...p), PI=Math.PI, tau=2*PI;
  let seed=718;
  const R=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
  const sun=new T.DirectionalLight(0xffddbd,2.22);
  sun.position.set(-5,9,5); scene.add(sun,new T.HemisphereLight(0xffe9fd,0x6e82bf,1.44));
  const rim=new T.DirectionalLight(0x87b2ff,1.3);
  rim.position.set(3,3,-4); scene.add(rim);
  const mesh=(g,m,par=scene)=>{const o=new T.Mesh(g,m);par.add(o);return o};
  // Infinite skydome. Colors in this shader are display values.
  const moon=V(-.157,.088,-1).normalize();
  const shader=(geo,frag,vert='gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);')=>mesh(geo,new T.ShaderMaterial({
    side:T.DoubleSide,uniforms:{moon:{value:moon},t:{value:0}},
    vertexShader:`varying vec3 v;
    void main(){vec3 world=(modelMatrix*vec4(position,1.)).xyz;v=world-cameraPosition;${vert}}`,
    fragmentShader:`varying vec3 v; uniform vec3 moon; uniform float t;
    float h(vec2 p){return fract(sin(dot(p,vec2(17.21,132.9)))*7537.31);}
    float ridge(float x){return .5+.5*cos(x*3.2)*sin(x*2.1);}
    void main(){vec3 d=normalize(v);${frag}}`
  }));
  const sky=shader(new T.SphereGeometry(1,48,24),`
    float s=distance(d,moon);
    float a=atan(d.x,d.z);
    float elev=d.y+.014;
    vec3 night=mix(vec3(.22,.26,.55),vec3(.034,.047,.18),smoothstep(.02,.23,elev));
    vec3 col=mix(vec3(1.,.52,.38),night,smoothstep(-.05,.105,elev));
    col=mix(col,vec3(.045,.12,.26),smoothstep(.25,.86,elev));
    col+=vec3(.57,.28,.08)*exp(-s*8.);
    for(int i=0;i<2;i++){
      vec2 u=d.xz*vec2(123.,133.)+d.y*vec2(84.,-65.)+float(i)*.73;
      float r=h(floor(u));
      float blink=.9+.1*sin(t+r*65.);
      col+=step(.966,r)*blink*vec3(1.,.92,.83)*(1.-smoothstep(.02,.16,length(fract(u)-.5)))*smoothstep(.026,.12,d.y);
    }
    col=mix(col,vec3(1.,.91,.62),1.-smoothstep(.033,.034,s));
    float m1=.023*ridge(a*5.)+.012*ridge(a*14.)-.016;
    float m2=.021*ridge(a*4.+.6)+.007*ridge(a*23.)-.024;
    if(d.y<m1)col=vec3(.41,.34,.51)+vec3(.26,.08,.07)*exp(-s*6.);
    if(d.y<m2)col=vec3(.21,.24,.4)+vec3(.26,.08,.07)*exp(-s*6.);
    gl_FragColor=vec4(col,1.);`,'v=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;');
  sky.frustumCulled=false;sky.material.depthWrite=false;sky.renderOrder=-10;
  const SEA=-.61;
  const sea=shader(new T.PlaneGeometry(170,170),`
    vec3 p=cameraPosition+v;vec2 u=p.xz;
    float w=sin(u.y*22.+t*1.25+u.x*1.72+sin(u.x*3.8))+sin(u.y*32.-t*1.6-u.x*1.9);
    float ca=sin(4.1*u.x+w*.5+u.y*.5+t*.32);
    float q=dot(normalize(d.xz),normalize(moon.xz));
    float band=pow(max(0.,q),95.);
    float f=smoothstep(.018,.49,-d.y);
    vec3 c=mix(vec3(.31,.32,.53),vec3(.034,.14,.24),f);
    c=mix(c,vec3(.035,.36,.4),exp(-abs(length(u*vec2(1.,1.15))-4.7)*.6));
    c+=vec3(.018,.032,.032)*w;
    float wave=smoothstep(1.2,1.82,w+ca*.36);

    c+=vec3(.23,.51,.60)*wave*(1.-.68*f);
    c+=vec3(.92,.48,.21)*band*(.21+smoothstep(.55,1.26,w+.5*ca))*(1.-.9*f);
    for(int j=0;j<3;j++){
      vec2 src=j==0?vec2(-1.85,0.):(j==1?vec2(-.36,5.94):vec2(1.04,5.94));
      vec2 dst=src-cameraPosition.xz;
      float spread=dot(normalize(u-cameraPosition.xz),normalize(dst));
      c+=vec3(.91,.36,.055)*pow(max(0.,spread),170.)*max(0.,dot(normalize(dst),normalize(src-u)))*exp(-distance(u,src)*.55)*(.4+wave);
    }
    c=mix(vec3(.195,.23,.39)+vec3(.35,.12,.09)*band,c,smoothstep(.009,.078,-d.y));
    gl_FragColor=vec4(c,1.);
  `);
  sea.rotation.x=-PI/2;sea.position.y=SEA;
  // Merge static triangle geometry by shader so even the tiny shingles cost no extra draw calls.
  const batches={}, rock=new T.DodecahedronGeometry(1,0),cube=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1,0);
  const cyls={},pipe=(top=1,n=12)=>cyls[top+':'+n]??(cyls[top+':'+n]=new T.CylinderGeometry(top,1,1,n));
  const bake=(g,col,x,y,z,w,h,l,rx=0,ry=0,rz=0,kind='lit')=>{
    const b=batches[kind]??(batches[kind]=[[],[],[]]);
    const color=new T.Color(col),a=g.attributes,q=rx?.isQuaternion?rx:new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ'));
    const mat=new T.Matrix4().compose(V(x,y,z),q,V(w,h,l)),nm=new T.Matrix3().getNormalMatrix(mat),v=V();
    for(let i=0;i<(g.index?.count||a.position.count);i++){
      const n=g.index?g.index.getX(i):i;
      v.fromBufferAttribute(a.position,n).applyMatrix4(mat);b[0].push(v.x,v.y,v.z);
      v.fromBufferAttribute(a.normal,n).applyMatrix3(nm).normalize();b[1].push(v.x,v.y,v.z);
      b[2].push(color.r,color.g,color.b);
    }
  };
  const box=(...a)=>bake(cube,...a),cyl=(c,x,y,z,r,h,k=1,n=12,kind='lit')=>bake(pipe(k,n),c,x,y,z,r,h,r,0,0,0,kind),
    dot=(c,x,y,z,r,kind='lit')=>bake(ball,c,x,y,z,r,r,r,0,0,0,kind),
    line=(c,p,u,r=.03,kind='lit')=>{
      const a=V(...p),e=V(...u),mid=a.clone().lerp(e,.5),h=a.distanceTo(e),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),e.sub(a).normalize());
      bake(pipe(1,6),c,mid.x,mid.y,mid.z,r,h,r,q,0,0,kind);
    };
  const iron=0x1e2e42,brass=0xe59546,red=0xc33533,pale=0xf9dbac,cedar=0x864432,gold=0xffc35a;
  // Soft halos
  const glowMap=new Uint8Array(64*64*4);
  for(let i=0;i<4096;i++){
    const a=Math.max(0,1-Math.hypot((i%64)-31.5,Math.floor(i/64)-31.5)/32);
    glowMap.set([255,255,255,Math.round(255*a*a*a)],i*4)
  }
  const tex=new T.DataTexture(glowMap,64,64);tex.needsUpdate=true;tex.magFilter=T.LinearFilter;
  const lamps=[];
  function halo(x,y,z,r,lit=true){
    const o=new T.Sprite(new T.SpriteMaterial({map:tex,color:0xff932f,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
    o.position.set(x,y,z);o.scale.set(r,r,1);scene.add(o);if(lit) lamps.push(o);return o;
  }
  const paleLight=0xffe599, timber=0x552f34, trim=0xffe2ac;
  const light=(color,x,y,z,w,h,d,angle=0)=>box(color,x,y,z,w,h,d,0,0,angle,'emit');
  const disk=(c,x,y,z,r,d=.03,kind='lit',n=32)=>bake(pipe(1,n),c,x,y,z,r,d,r,PI/2,0,0,kind);
  const mound=(color,x,y,z,w,h,d)=>bake(rock,color,x,y,z,w,h,d,0,R()*3);
  const flagstone=(x,y,z,w,d,c)=>bake(pipe(.94,8),c,x,y,z,w,.066,d,0,.38+R()*.3);
  const pick=a=>a[Math.floor(R()*a.length)];
  const stone=[0xb49983,0x967e76,0xc8af98,0x998888,0xb29e95];
  const glass=0xffd477, leaf=[0x305f51,0x719646,0x399266,0x235d4a,0x587533];
  const bloom=[0xff9370,0xffdf79,0xffacc8,0xbb9dde,0xfff6db];
  // Low sea wall and stone laneway. The house thresholds sit at z=0.
  bake(pipe(.97,54),0x494058,0,-.49,.28,7.64,.8,5.39);
  bake(pipe(.99,54),0x4a7351,0,-.126,.28,7.41,.245,5.24);
  for(let i=0;i<81;i++){
    const a=i*tau/81,x=7.23*Math.sin(a),z=.28+5.07*Math.cos(a),r=.38+R()*.45;
    mound(pick([0x40425d,0x736480,0x4b5370,0x4b4956]),x,-.4,z,r,r*.78,r);
    mound(pick(leaf),x*.974,-.09,z*.968,r,.2+R()*.14,r*.81);
  }
  for(let k=0;k<3;k++){
    const z=2.5+k*.39;
    for(let i=0;i<20;i++){
      const x=-5.53+i*.58+.19*(k%2);
      flagstone(x,.015,z-.025*x*x,.324,.215,pick(stone));
    }
  }
  for(let i=0;i<6;i++)for(let j=-1;j<=1;j++)
    flagstone(.28*Math.sin(.6*i)+j*.5,.015,3.61+i*.34,.28,.196,pick(stone));
  function flowers(x,y,z,r,count){
    for(let k=0;k<count;k++){
      const a=k*2.4,u=x+Math.sin(a)*r*R(),v=z+Math.cos(a)*r*R(),h=y+.08+R()*.26;
      line(0x54844a,[u,y,v],[u+.035,h,v],.012);
      dot(pick(bloom),u+.035,h,v,.039+R()*.042);
    }
  }
  function bush(x,z,r){
    mound(0x285347,x,.018,z,r*1.24,.055,r);
    for(let i=-1;i<=1;i++)mound(pick(leaf),x+i*r*.54,r*.29,z+R()*.16,r*.7,r*(.4+R()*.48),r*.73);
    flowers(x,r*.6,z,r*.8,6);
  }
  function pine(x,z,h){
    cyl(timber,x,.29*h,z,.049*h,h*.58,.65,7);
    for(let j=0;j<4;j++){
      bake(pipe(.035,8),[0x183e44,0x1e5c55,0x307565,0x4a9170][j],x,h*(.38+.146*j),z,h*(.23-j*.026),h*.415,h*(.23-j*.026),0,j*1.36,.037);
    }
  }
  for(let s of [-1,1]){
    pine(5.74*s,-1.9,4.3);pine(6.42*s,-.39,3.04);pine(4.8*s,-2.7,3.65);
    pine(1.99*s,-3.2,s===1?4.67:3.53);pine(.94*s,-3.33,3.58);
    for(let k=0;k<8;k++)bush(s*(1.29+R()*3.45),3.64+R()*.64-(k%3)*.09,.27+R()*.2);
    for(let k=0;k<6;k++)bush(s*(5.04+R()*.7),k*.41-.42,.46+R()*.31);
    bush(s*1.91,.14,.64);bush(s*2.27,1.71,.38);
    // Finger-jointed wooden fence facing the lane
    for(let h of [.25,.47])box(0x905144,3.19*s,h,3.62,2.56,.09,.08);
    for(let j=0;j<8;j++){
      const x=(2.08+j*.326)*s;
      box(0xe0af85,x,.32,3.67,.191,.603,.079);
      bake(pipe(0,4),trim,x,.69,3.67,.139,.145,.139,0,PI/4);
    }
    for(let k=0;k<3;k++)bush((2.03+k*.71)*s,3.82,.34);
  }
  // A personal emblem in each attic, like a miniature shop sign.
  function badge(i,x,y){
    disk(timber,x,y,.097,.49,.106);
    disk(0xf5bc61,x,y,.157,.44,.064);
    disk([0x224568,0x913529,0x482746][i],x,y,.199,.379);
    if(i===0){
      mound(0xf59d3b,x-.068,y-.027,.272,.196,.117,.068);
      mound(0x90e3fa,x-.17,y-.016,.298,.097,.079,.069);
      box(0xfdd887,x+.134,y+.006,.26,.3,.046,.05,0,0,.27);
      disk(red,x+.261,y+.052,.294,.054);
      box(trim,x-.064,y+.123,.268,.027,.13,.036);
      box(trim,x-.064,y+.19,.268,.445,.027,.038,0,0,.067);
      for(let a of [-1,1])line(trim,[x-.069+a*.066,y-.092,.272],[x-.069+a*.092,y-.183,.272],.016);
      box(trim,x-.076,y-.177,.269,.315,.029,.039);
    }else if(i===1){
      disk(trim,x+.144,y-.043,.253,.093);
      disk(0x913529,x+.152,y-.043,.277,.051);
      bake(pipe(1.59,16),trim,x-.035,y-.074,.262,.111,.193,.061);
      box(0xffbe55,x-.034,y-.19,.271,.406,.032,.055);
      for(let j of [-1,0,1]){
        const u=x+j*.09-.029;
        line(trim,[u,y+.065,.28],[u+.034,y+.135,.28],.015);
        line(trim,[u+.034,y+.135,.28],[u,y+.216,.28],.015);
      }
    }else{
      for(let s of [-1,1]){
        box(0xf76356,x+s*.132,y-.019,.269,.268,.353,.043,0,0,s*.17);
        box(0xffe9ac,x+s*.121,y,.295,.227,.305,.03,0,0,s*.17);
        for(let j=-1;j<=1;j++)box(0xb77765,x+s*.121,y+j*.067,.313,.146,.014,.014,0,0,s*.17);
      }
      box(red,x+.158,y-.133,.326,.046,.189,.02,0,0,-.076);
    }
  }
  const targets=[],visited=[],chimneys=[];
  const gable=new T.BufferGeometry();
  gable.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,0,1,0],3));gable.computeVertexNormals();
  function cottage(i,x,eave,rise,wall,paint,roof){
    const y=eave+rise, chimney=x+(i===2?.875:-.865),roofH=rise*1.18;
    const target=mesh(cube,new T.MeshBasicMaterial({visible:false}));
    target.scale.set(2.86,eave+rise*.51,2.57);target.position.set(x,target.scale.y*.5,-1);targets.push(target);
    mound(0x243a39,x,.003,-.792,1.84,.051,1.61);
    box(wall,x,eave*.5,-1.12,2.66,eave,2.24);
    bake(gable,wall,x,eave,0,1.33,rise,1);
    bake(gable,wall,x,eave,-2.24,1.33,rise,1,0,PI);
    box(timber,x,.194,-1.12,2.72,.384,2.3);
    for(let b=0;b<6;b++)box(b%2?0xac8670:0x957260,x-1.1+b*.44,.19,.051,.423,.292,.112);
    box(timber,x,eave-.049,.024,2.74,.105,.097);
    for(let j of [-1,1])box(timber,x+j*1.274,eave*.5,.019,.123,eave,.127);
    box(0x9d5949,chimney,y-.611,-1.5,.41,1.713,.457);
    for(let j=0;j<6;j++)box(j%2?0xba7460:0x713e37,chimney,y+.19-j*.17,-1.25,.435,.04,.069);
    box(timber,chimney,y+.273,-1.5,.532,.177,.576);box(0xe0a77e,chimney,y+.35,-1.5,.559,.089,.608);
    chimneys.push([chimney,y+.4,-1.5]);
    // Individually laid shingles. Timber bargeboards contrast against the roof slopes.
    const angle=Math.atan(rise/1.33),slope=Math.hypot(1.57,roofH);
    for(let s of [-1,1]){
      box(timber,x+s*.786,y-roofH*.5,-1.076,slope+.03,.146,2.838,0,0,-s*angle);
      for(let row=0;row<7;row++)for(let j=0;j<8;j++){
        const k=(row+.53)/7;
        box(pick(roof),x+s*(1.57*k+.063),y-roofH*k+.096,-2.334+j*.362,slope/7+.025,.116,.351,0,0,-s*(angle-.091));
      }
      box(trim,x+s*.786,y-roofH*.5+.047,.379,slope+.138,.14,.143,0,0,-s*angle);
      box(paint,x+s*.786,y-roofH*.5-.052,.342,slope+.087,.084,.163,0,0,-s*angle);
      box(timber,x+s*.695,eave+.256,.045,.11,.684,.109,0,0,-s*.36);
      // Window panes and planter boxes
      const u=x+s*.861;
      box(timber,u,1.134,.075,.682,.963,.132);
      for(let b of [-1,1])for(let a of [-1,1])
        light(b===1?paleLight:glass,u+.146*a,1.131+b*.212,.151,.244,.372,.028);
      halo(u,1.124,.201,1.37);
      box(trim,u,1.619,.139,.731,.09,.178);
      box(0x883e29,u,.636,.194,.743,.201,.312);
      box(0xdc8250,u,.731,.197,.774,.063,.326);
      mound(0x446c35,u,.782,.22,.345,.112,.13);flowers(u,.764,.252,.315,8);
      bush(x+s*1.123,.586,.311);
      // Three little pots by each stoop.
      const p=x+s*.724;
      cyl(0xb85639,p,.19,.575,.147,.306,1.31,9);cyl(0xf49160,p,.327,.575,.211,.064,1,9);
      flowers(p,.339,.577,.17,6);
    }
    box(roof[0],x,y+.125,-1.11,.208,.19,2.98);
    dot(0xfbb052,x,y+.199,.387,.113);
    badge(i,x,eave+.449);
    // Round-topped door with porthole glass and a brass pull.
    for(let [c,r,d] of [[timber,.491,.091],[trim,.449,.131],[paint,.403,.164]]){
      disk(c,x,1.258,d,r,.047);
      box(c,x,.712,d,2*r,1.098,.046);
    }
    for(let j=-3;j<=3;j++)box(timber,x+j*.102,.715,.19,.008,1.062,.006);
    disk(timber,x,1.259,.216,.254);
    disk(glass,x,1.259,.238,.208,.023,'emit');
    for(let a of [-1,1])box(timber,x,1.259,.259,.402,.029,.021,0,0,a*.79);
    disk(timber,x+.262,.736,.214,.078);dot(0xffbf42,x+.262,.736,.262,.053);
    box(0xa08471,x,.102,.363,1.145,.201,.54);
    box(0xcdb08c,x,.204,.363,1.198,.08,.584);
    box(0xb46438,x,.251,.442,.717,.021,.298);
    for(let j=0;j<4;j++)for(let k of [-1,1])
      flagstone(x+k*.229+Math.sin(.87*j)*.146,.019,.872+j*(i===1?.408:.338),.259,.204,pick(stone));
    // Visiting lights a floating star lantern above the door.
    const lantern=new T.Group();scene.add(lantern);visited.push(lantern);
    lantern.position.set(x,2.006,1.165);lantern.userData.h=2.006;
    const body=mesh(new T.CylinderGeometry(.124,.099,.229,8),new T.MeshBasicMaterial({color:0xbbfff9}),lantern);
    for(let s of [-1,1]){
      const rim=mesh(new T.CylinderGeometry(s>0?.029:.084,.154,.091,8),new T.MeshLambertMaterial({color:brass}),lantern);
      rim.position.y=s*.135;
    }
    const aurora=halo(0,0,.085,1.78);aurora.material.color.setHex(0x48fadc);lantern.add(aurora);
  }
  cottage(0,-3.5,2.13,1.492,0x6fbbdb,0x1873a4,[0x223964,0x1b526f,0x397794,0x2c4873]);
  cottage(1,0,2.32,1.65,0xffbe5d,0x30766a,[0x92382a,0xb6442a,0xd1703c,0x862d2a]);
  cottage(2,3.5,2.189,1.412,0xe78185,0x97304b,[0x60264a,0x69365a,0x824569,0x442944]);
  // Copper lanterns and scalloped festoon wire.
  const poles=[-5.71,-1.75,1.75,5.71];
  for(let x of poles){
    const z=.881;
    cyl(iron,x,1.336,z,.066,2.67,.66,8);cyl(iron,x,.236,z,.12,.46,.787,8);
    for(let h of [.398,2.411,2.64])cyl(brass,x,h,z,.109,.068,1,8);
    cyl(iron,x,2.666,z,.194,.094,.88,6);
    cyl(0xffdf8a,x,2.863,z,.115,.34,1.284,6,'emit');
    cyl(iron,x,3.105,z,.227,.172,.17,6);
    dot(brass,x,3.215,z,.055);
    halo(x,2.822,z+.098,1.638);
  }
  for(let j=0;j<3;j++){
    let last;
    for(let i=0;i<=14;i++){
      const f=i/14,x=poles[j]*(1-f)+poles[j+1]*f,y=2.6-.6*4*f*(1-f),z=.882+.036*Math.sin(i*.6);
      const here=[x,y,z];
      if(last)line(iron,last,here,.012);
      if(i%2 && i!==7){
        line(iron,here,[x,y-.062,z],.016);
        dot(i%3?0xffeb9d:0xff9762,x,y-.087,z,.054,'emit');
      }
      last=here;
    }
  }
  for(const [kind,[pos,norm,col]] of Object.entries(batches)){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
    g.setAttribute('color',new T.Float32BufferAttribute(col,3));
    mesh(g,kind==='emit'?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true}));
    pos.length=norm.length=col.length=0;
  }
  const steam=[];
  for(let i=0;i<18;i++){
    const o=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,color:0xffdbc8}));
    scene.add(o);steam.push(o);
  }
  const fire=new Float32Array(63*3),dots=new T.BufferGeometry();
  dots.setAttribute('position',new T.BufferAttribute(fire,3));
  const sparks=new T.Points(dots,new T.PointsMaterial({color:0xffed98,size:.039,transparent:true,opacity:.884}));
  sparks.frustumCulled=false;scene.add(sparks);
  function update(seconds,paused=false){
    const t=paused?0:seconds;
    sea.material.uniforms.t.value=sky.material.uniforms.t.value=t;
    steam.forEach((o,i)=>{
      const j=Math.floor(i/6),[x,y,z]=chimneys[j],k=(i/6+t*.21+.213*j)%1,w=.397+1.52*k;
      o.position.set(x+.85*k*k+.078*Math.sin(8*k+t+j),y+k*1.68,z);
      o.scale.set(w,w,1);o.material.opacity=.55*(1-k);
    });
    visited.forEach((o,i)=>{o.position.y=o.userData.h+.036*Math.sin(1.5*t+i);o.rotation.z=.086*Math.sin(t+i)});
    for(let i=0;i<63;i++){
      fire[3*i]=5.378*Math.sin(i*57.56)+.32*Math.sin(.3*t+i);
      fire[3*i+1]=.77+.66*Math.sin(i*18.1+.52*t);
      fire[3*i+2]=2.83+1.59*Math.cos(i*3.38+.23*t);
    }
    dots.attributes.position.needsUpdate=true;
  }
  function setVisited(mask){visited.forEach((o,i)=>{o.visible=!!(mask & (1<<i))})}
  update(0);setVisited(0);return {targets,setVisited,update};
};
