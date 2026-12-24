// Elderlight • modular hand-built harbor. Units are metres. All visual assets are procedural.
window.makeIsland = function(scene) {
  const T=THREE, V=(...p)=>new T.Vector3(...p), PI=Math.PI, tau=2*PI;
  let seed=2084;
  const R=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
  const sun=new T.DirectionalLight(0xffe1b0,2.1);
  sun.position.set(-5,9,5); scene.add(sun,new T.HemisphereLight(0xffe9fd,0x6e82bf,1.44));
  const rim=new T.DirectionalLight(0x87b2ff,1.3);
  rim.position.set(3,3,-4); scene.add(rim);
  const mesh=(g,m,par=scene)=>{const o=new T.Mesh(g,m);par.add(o);return o};
  // Infinite skydome. Colors in this shader are display values.
  const moon=V(-.103,.054,-1).normalize();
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
  const shade=(x,z,w,d)=>cyl(0x364746,x,.013,z,w,.022,1,12);
  // Basalt foundation and natural shoreline
  cyl(0x39415a,0,-.51,0,4.42,.77,.92,24);cyl(0x50684c,0,-.117,0,4.15,.235,.985,28);
  for(let i=0;i<48;i++){
    const a=i*tau/48,r=4.19+R()*.22,x=Math.sin(a)*r,z=Math.cos(a)*r,l=.36+R()*.48;
    bake(rock,[0x374356,0x626073,0x444864,0x696376][i%4],x,-.445,z,l,l*.89,l*.8,R(),R());
    if(i%3)bake(rock,0x68733f,x*.925,-.09,z*.925,l*.76,.15,l*.9,0,a);
  }
  for(let i=0;i<9;i++){
    const x=(R()-.5)*24,z=(R()-.5)*23;if(Math.hypot(x,z)>6)bake(rock,0x434564,x,-.69,z,.62,.42,.63,R(),R());
  }
  for(let i=0;i<90;i++){
    const a=R()*tau,r=1.4+R()*2.5,x=r*Math.sin(a),z=r*Math.cos(a);
    if(z>-.3&&Math.abs(x)<1.3)continue;
    bake(rock,[0x65813b,0x326346,0x517653][i%3],x,.05,z,.15+R()*.25,.11+R()*.15,.26,0,a);
    if(i%2)dot(i%3?0xfdb346:0xf07652,x,.24,z,.055+R()*.046);
  }
  const pine=(x,z,h)=>{
    shade(x,z,h*.16);cyl(0x603a33,x,h*.18,z,.074*h,h*.35,.7,6);
    for(let y=0;y<3;y++)cyl([0x153d3d,0x236057,0x328571][y],x,h*(.39+y*.21),z,h*(.245-.038*y),.46*h,0,8);
  }
  [[-3.48,1.37,1.54],[-3.42,-1.33,2.08],[-2.9,-1.72,3],[-1.85,-3,2.5],[-.67,-3.5,2],[.27,-2.3,2.64],[1.3,-3.05,1.95],[2.31,-2.55,3.18],[2.93,-1.65,2.7],[3.42,.32,2.21],[3.2,1.32,1.52],[2.6,2.32,1.37],[-2.55,2.55,1.24]].forEach(p=>pine(...p));
  // Flagstones and dock
  for(let i=0;i<16;i++){
    let side=i%2?-1:1,f=(i>>1)/7;
    bake(rock,[0xd2ab85,0xc48b68,0xe0b68c][i%3],.34+f*(side>0?1.25:-2.18),.03,3-f*2.03,.29,.034,.25,0,R()*3);
  }
  for(let i=0;i<13;i++)box([0xa66745,0xbf8056,0x945638][i%3],.35,.09,3.36+i*.222,1.58+R()*.09,.088,.206,0,R()*.02);
  for(const x of [-.36,1.04]){
    box(cedar,x,-.076,4.74,.12,.24,2.92);
    for(let i=0;i<3;i++){
      const z=3.54+i*1.2;cyl(cedar,x,-.08,z,.089,1.29,1,9);cyl(0xe7cfa5,x,.57,z,.089,.018);
      for(let k=0;k<3;k++)cyl(0xe2ad77,x,.39+k*.039,z,.096,.033);
      if(i===2){cyl(iron,x,.605,z,.134,.075);cyl(gold,x,.75,z,.1,.22,1,8,'on');cyl(iron,x,.9,z,.16,.135,.07);halo(x,.77,z,1.28)}
      if(i!==2)for(let k=0;k<5;k++){
        const P=n=>[x,.43-.115*Math.sin(PI*n/5),z+n*.24];
        line(0xe3b374,P(k),P(k+1),.019)
      }
    }
  }
  // Tall lighthouse
  const X=-1.85;
  shade(X,0,1.15);
  cyl(iron,X,.185,0,1,.37,.96,16);
  for(let i=0;i<5;i++){
    const r=.89-i*.071;
    cyl(i%2?red:pale,X,.37+.72*(i+.5),0,r,.726,(r-.071)/r,16);
    if(i>0){
      const a=i%2?.92:.14;
      for(const [c,h,w,dr,k] of [[iron,.4,.21,-.03,'lit'],[gold,.28,.13,.012,'on']])
        box(c,X+Math.sin(a)*(r+dr),.76+.72*i,Math.cos(a)*(r+dr),w,h,.055,0,a,0,k);
    }
  }
  box(iron,X,.665,.868,.51,1.01,.12);box(0x257478,X,.658,.942,.4,.948,.04);
  dot(brass,X+.13,.66,.98,.041);
  for(let i=0;i<3;i++)box(0xb5a797,X,.08+i*.084,1.34-.17*i,.71,.17+i*.16,.2);
  cyl(iron,X,4.026,0,.53,.25,1.66,16);cyl(red,X,4.175,0,.9,.085,1,16);
  cyl(iron,X,4.27,0,.48,.15);
  const lanternY=4.66;
  cyl(0xffdf80,X,lanternY,0,.442,.65,1,12,'on');
  for(let i=0;i<12;i++){
    const a=i*tau/12,x=X+.824*Math.sin(a),z=.824*Math.cos(a);
    cyl(iron,x,4.392,z,.021,.38);
    line(iron,[x,4.58,z],[X+.824*Math.sin(a+tau/12),4.58,.824*Math.cos(a+tau/12)],.025);
    if(i%2===0)cyl(iron,X+.456*Math.sin(a),lanternY,.456*Math.cos(a),.033,.705);
  }
  cyl(iron,X,5.02,0,.625,.1);cyl(red,X,5.26,0,.636,.399,.14);
  cyl(brass,X,5.558,0,.038,.34);dot(brass,X,5.762,0,.079);
  halo(X,lanternY,.265,3.25);
  const group=new T.Group();scene.add(group);group.position.set(X,lanternY,0);
  const cone=mesh(new T.CylinderGeometry(1.5,.16,9,30,1,true),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:'varying float v;void main(){v=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying float v;void main(){gl_FragColor=vec4(1.,0.74,0.28,0.115*pow(1.-v,1.6));}'
  }),group);
  cone.rotation.z=-PI/2;cone.position.x=4.56;
  // Bookseller's cottage with separate shingles, side glazing, illuminated porch and exterior book stall.
  const C=1.6, trim=0x57372d, roof=0x9c3830;
  shade(C,0,1.44);
  box(iron,C,.111,0,2.36,.217,1.97);box(0xe29a5e,C,.83,0,2.19,1.37,1.845);
  for(let y=.27;y<1.52;y+=.144){
    box(0xad663a,C,y,0,2.22,.012,1.85);
  }
  for(let i=0;i<13;i++){
    const y=1.51+.085*i;
    box(i%2?0xe3a366:0xdd985f,C,y,0,2.19-i*.163,.088,1.845);
  }
  for(const s of [-1,1]){
    for(const z of [-.922,.922])box(trim,C+1.07*s,.84,z,.087,1.42,.077);
    for(const z of [-1.12,1.12])line(trim,[C+1.32*s,1.315,z],[C,2.665,z],.085);
    box(roof,C+s*.66,1.989,0,1.95,.106,2.34,0,0,-s*PI/4);
    for(let i=0;i<7;i++){
      const len=i%2?10:9;
      for(let j=0;j<len;j++){
        const w=2.37/len;
        box([0xab342f,0xc84234,0xce5634,0xc3382c,0xbf392d][Math.floor(R()*5)],C+s*(.049+i*.192),2.734-i*.194,(j-(len-1)/2)*w,.31,.057,w-.012,0,0,-s*.68);
      }
    }
    box(0x86322e,C+1.3*s,1.331,0,.122,.13,2.4);
  }
  box(0x742525,C,2.773,0,.15,.122,2.44);
  box(0x904339,C+.685,2.282,-.438,.34,1.365,.352);
  box(pale,C+.685,2.98,-.438,.4,.15,.41);
  box(iron,C+.685,3.07,-.438,.31,.05,.31);
  for(let k=0;k<4;k++)box(0xa05d40,C+.685,2.31+k*.162,-.438,.353,.022,.37);
  for(const side of [0,1,-1]){
    function wall(x,y,d,w,h,c,b=false){
      box(c,C+(side?side*(1.095+d):x),y,side?x:.923+d,side?.027:w,h,side?w:.027,0,0,0,b?'on':'lit');
    }
    function windowAt(x,y,w,h) {
      wall(x,y,.026,w+.086,h+.085,trim);
      wall(x,y,.046,w,h,gold,true);wall(x,y,.069,.037,h,trim);wall(x,y+.037,.069,w,.042,trim);
      wall(x,y-h*.5-.05,.078,w+.159,.073,pale);
    }
    if(side){windowAt(.29,.874,.52,.64);windowAt(-.421,.874,.52,.64)}
    else {
      windowAt(.31,.911,1.118,.68);
      wall(-.641,.669,.057,.61,1.172,trim);wall(-.641,.617,.091,.498,1.066,0x23706c);
      wall(-.64,.889,.122,.348,.353,gold,true);
      wall(-.64,.89,.14,.028,.355,trim);wall(-.64,.883,.14,.356,.025,trim);
      dot(0xffc27a,C-.477,.543,1.059,.035);
      box(cedar,C-.65,.11,1.15,.77,.133,.27);
      box(cedar,C-.65,.062,1.368,.79,.126,.19);
      // little display piles
      for(let i=0;i<12;i++){
        let h=.103+R()*.2;
        box([0xa53b37,0x277979,0x84568c,0xc7b562][i%4],C-.151+i*.083,.609+h/2,1.028,.07,h,.139);
      }
      box(cedar,C+.31,.542,1.01,1.326,.077,.31);
      for(let i=0;i<8;i++)box(i%2?0xf2d599:0xc66835,C-.226+i*.155,1.382,1.121,.151,.073,.439,.266);
      for(let i=0;i<8;i++)box(i%2?0xf2d599:0xc66835,C-.226+i*.155,1.246,1.314,.151,.144,.065);
      wall(0,1.94,.042,.584,.448,trim);wall(0,1.94,.074,.474,.341,0xffd581,true);
      wall(0,1.94,.101,.037,.352,trim);
      box(pale,C,1.695,1.035,.71,.059,.11);
      halo(C,1.94,1.109,1.49);halo(C+.31,1.006,1.209,1.92);
      halo(C+1.27,.84,.29,1.43);
    }
  }
  // Small reading chair, glass jar lanterns, book and ceramic mug.
  for(const n of [-1,1])for(const m of [-1,1])box(trim,-.724+.224*n,.226,2.31+.202*m,.07,.396,.07);
  for(let j=0;j<4;j++){
    box(0xcd7b43,-.724,.429,2.1+j*.139,.636,.07,.129);
    box(0xd2804e,-.946+j*.151,.682,2.033,.144,.614,.055,-.143);
  }
  box(brass,-.724,.863,2.033,.636,.05,.061);
  for(let j=0;j<2;j++)box(0xffeac2,-.806+j*.165,.482,2.32,.146,.038,.255,0,0,j?.096:-.096);
  cyl(0xcc4934,-.072,.124,2.309,.11,.201,1.05);
  dot(0x763628,-.072,.216,2.309,.083);
  const lamp=(x,z,h)=>{
    cyl(cedar,x,h/2,z,.038,h,.84);
    cyl(iron,x,h,z,.127,.075);
    cyl(gold,x,h+.138,z,.085,.203,1,8,'on');
    cyl(iron,x,h+.298,z,.158,.121,.1);
    halo(x,h+.167,z,1.39);
  };
  lamp(-1.796,1.91,.634);lamp(.405,1.012,.729);
  // A hanging line of warm bulbs between the tower and the cottage.
  const pt=i=>[-1.25+i*.151,2.53-.068*i-.388*Math.sin(i*PI/12),.229+i*.07];
  for(let i=0;i<12;i++) {
    line(iron,pt(i),pt(i+1),.013);
    if(i%2===0){const [x,y,z]=pt(i);dot(0xffdb8a,x,y-.036,z,.061,'on');halo(x,y-.041,z,.61)}
  }
  // Tiny boat at anchor, striped sails cut from triangular cloth.
  const sail=(x,z,s)=>{
    bake(rock,0xcc713b,x,SEA+.129,z,.55*s,.324*s,1.32*s,.06,.54,0);
    line(trim,[x,SEA+.23,z],[x,SEA+2.24*s,z],.029*s);
    for(let j=0;j<2;j++){
      const k=j?.716:-.81;
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute([0,.483,0,0,j?1.8:2.22,0,k*.67,.489,k],3));
      g.computeVertexNormals();bake(g,j?0xf9ae64:0xf5d5a8,x,SEA,z,s,s,s,0,0,0,'sails');g.dispose();
    }
    line(red,[x,SEA+2.196*s,z],[x+.231*s,SEA+2.12*s,z+.153*s],.062*s)
  };
  sail(-6.31,-1.66,.715);sail(5.79,-2.83,.878);
  // Dream 1. A reading desk on the green, open notebook and lamp.
  const upgrades=[[],[],[]];
  const addition=(i,col,x,y,z,w,h,l,rz=0)=>box(col,x,y,z,w,h,l,0,0,rz,'dream'+i);
  for(const a of [-1,1])for(const b of [-1,1])
    addition(0,trim,-.95+a*.398,.325,2.928+b*.193,.076,.594,.081);
  addition(0,0xbc7642,-.95,.62,2.928,.961,.086,.529);
  addition(0,pale,-.93,.679,2.93,.37,.023,.298);
  addition(0,0xb54333,-.927,.695,2.964,.018,.015,.207);
  cyl(iron,-1.251,.695,2.926,.096,.079,1,12,'dream0');
  cyl(brass,-1.251,.805,2.926,.026,.22,1,12,'dream0');
  cyl(0xffbf66,-1.251,.956,2.926,.146,.165,.58,10,'shine0');
  upgrades[0].push(halo(-1.251,.919,2.963,.96,false));
  // Dream 2. The striped porch and its row of five bulbs.
  for(const s of [-1,1]) {
    addition(1,trim,C+.3+s*.638,.663,1.58,.055,1.229,.055);
    addition(1,brass,C+.3+s*.638,1.28,1.58,.092,.1,.092);
  }
  for(let j=0;j<8;j++)box(j%2?0xf2d599:0xc66835,C-.226+j*.155,1.332,1.494,.151,.068,.387,.12,0,0,'dream1');
  addition(1,trim,C+.3,1.24,1.575,1.312,.05,.05);
  for(let i=0;i<5;i++) {
    const x=C-.23+i*.267;dot(0xffdc8f,x,1.171,1.625,.064,'shine1');
    upgrades[1].push(halo(x,1.175,1.68,.733,false));
  }
  // Dream 3. A bright teal neighborhood library with a pitched roof.
  const libX=1.931, libZ=2.54;
  addition(2,trim,libX,.406,libZ,.162,.802,.168);
  addition(2,0x147778,libX,1.096,libZ-.153,.93,.842,.064);
  for(const m of [-1,1]) {
    addition(2,0x147778,libX+.432*m,1.079,libZ,.071,.854,.408);
    addition(2,red,libX+.257*m,1.665,libZ,.673,.085,.584,-m*.49);
  }
  for(let i=0;i<3;i++)addition(2,0xf7d690,libX,.681+i*.393,libZ,.946,.053,.452);
  for(let i=0;i<2;i++)for(let j=0;j<8;j++){
    const h=.194+R()*.136;
    addition(2,[0xbd3933,0x4f668e,0xb27041,0xab5259,0x448466][(i*2+j)%5],libX-.319+.09*j,.716+i*.393+h*.5,libZ,.08,h,.222);
  }
  addition(2,0x317573,libX,1.525,libZ,.443,.15,.377);
  dot(gold,libX,1.559,libZ+.219,.084,'shine2');
  upgrades[2].push(halo(libX,1.559,libZ+.257,1.12,false));
  let hot;
  const extraLight=[];
  for(const [type,b] of Object.entries(batches)){
    const g=new T.BufferGeometry();
    ['position','normal','color'].forEach((name,i)=>g.setAttribute(name,new T.Float32BufferAttribute(b[i],3)));
    const m=type==='on'||type.startsWith('shine')?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true,side:type==='sails'?T.DoubleSide:T.FrontSide});
    if(type==='on')hot=m;
    const obj=mesh(g,m);obj.name='Elderlight '+type;
    if(type.startsWith('shine'))extraLight.push(m);
    if(type.startsWith('shine')||type.startsWith('dream'))upgrades[Number(type.at(-1))].push(obj);
  }
  // Fireflies on the headland.
  const dots=new Float32Array(42*3),pBase=[];
  for(let i=0;i<42;i++)pBase.push([R()*7-3.5,R()**2*2.12+.241,R()*3.1+.15]);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(dots,3));
  const points=new T.Points(geo,new T.PointsMaterial({size:.119,map:tex,color:0xffdb7b,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
  points.frustumCulled=false;scene.add(points);
  // Cloud lanterns conditionally lit by the simulation.
  const lanterns=[];
  for(let i=0;i<9;i++){
    let a=3.371+((i*4)%9)*.27+R()*.09;
    const l=new T.Group();scene.add(l);
    mesh(new T.CylinderGeometry(.119,.096,.275,6),new T.MeshBasicMaterial({color:i%3?0xffac4f:0xffd078}),l);
    const base=mesh(new T.CylinderGeometry(.078,.071,.039,6),new T.MeshBasicMaterial({color:0xa04634}),l);base.position.y=-.133;
    const glow=halo(0,0,0,1.11,false);l.add(glow);
    l.visible=false;
    l.position.set(Math.cos(a)*6.6,3.31+R()*1.95,Math.sin(a)*6.6);
    l.userData.y=l.position.y;lanterns.push(l);
  }
  let still=false;
  const update=(seconds,reducedMotion=false)=>{
    if(reducedMotion&&still)return;
    const t=reducedMotion?0:seconds;still=reducedMotion;
    sea.material.uniforms.t.value=sky.material.uniforms.t.value=t;
    group.rotation.y=-.084+t*.234;
    group.rotation.z=-.044;
    pBase.forEach(([x,y,z],i)=>{dots[i*3]=x+.22*Math.sin(i+.45*t);dots[i*3+1]=y+.14*Math.cos(.78*t+3.1*i);dots[i*3+2]=z+.21*Math.sin(t*.26+i*.75)});
    geo.attributes.position.needsUpdate=true;
    lanterns.forEach((l,i)=>{l.position.y=l.userData.y+.165*Math.sin(.398*t+2*i);l.rotation.z=.06*Math.sin(.43*t+i)});
  };
  const setState=(powered,dreamCount=0)=>{
    hot.color.setHex(powered?0xffffff:0x354953);
    lamps.forEach(o=>o.visible=!!powered);
    group.visible=!!powered;
    extraLight.forEach(m=>m.color.copy(hot.color));
    upgrades.forEach((objs,i)=>objs.forEach(o=>o.visible=i<dreamCount&&(!o.isSprite||powered)));
    lanterns.forEach((l,i)=>l.visible=i<3*dreamCount);
  };
  setState(true,0);update(0,false);return {update,setState};
};
