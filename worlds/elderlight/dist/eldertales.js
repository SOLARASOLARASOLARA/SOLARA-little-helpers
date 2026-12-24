// Two more rooms behind the Afternoon Doors. All geometry and pigments are local.
window.makeStill=function(scene,which){
  const T=THREE,pi=Math.PI,kitchen=which===1;
  let seed=2406,beat=0,t=0;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
  const V=(...p)=>new T.Vector3(...p),s=Math.sin,c=Math.cos;
  function group(p,x=0,y=0,z=0,a=0){const g=new T.Group();p.add(g);g.position.set(x,y,z);g.rotation.y=a;return g}
  const room=group(scene,0,0,0,.456);
  const palette=new Map(),cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,20,12);
  const basic=color=>new T.MeshBasicMaterial({color}),paint=(color,roughness=.53,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  function mesh(p,g,m,x=0,y=0,z=0,w=1,h=1,d=1){
    if(!m?.isMaterial){if(!palette.has(m))palette.set(m,paint(m));m=palette.get(m)}
    const e=new T.Mesh(g,m);e.position.set(x,y,z);e.scale.set(w,h,d);p.add(e);return e
  }
  const box=(p,m,...v)=>mesh(p,cube,m,...v),oval=(p,m,x,y,z,w,h=w,d=w)=>mesh(p,sphere,m,x,y,z,w,h,d);
  function cyl(p,m,x,y,z,r,h,top=r){return mesh(p,new T.CylinderGeometry(top,r,h,36),m,x,y,z)}
  function ring(p,m,x,y,z,r,d){const o=mesh(p,new T.TorusGeometry(r,d,8,48),m,x,y,z);o.rotation.x=pi/2;return o}
  function cord(p,m,r,...pts){
    return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>V(...a))),Math.max(18,pts.length*2),r,7,false),m)
  }
  function canvas(w,h,draw){
    if(typeof document==='undefined')return null;
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'));
    const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
  }
  function plate(p,map,x,y,z,w,h,alpha=false){
    return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:alpha,depthWrite:!alpha}),x,y,z)
  }
  const shade=canvas(96,96,g=>{const a=g.createRadialGradient(48,48,0,48,48,48);a.addColorStop(0,'#2f1027db');a.addColorStop(1,'#2f102700');g.fillStyle=a;g.fillRect(0,0,96,96)});
  function shadow(p,x,z,w,h,y=.012){plate(p,shade,x,y,z,w,h,true).rotation.x=-pi/2}
  const grain=canvas(512,256,g=>{
    g.fillStyle='#ffe6c7';g.fillRect(0,0,512,256);g.strokeStyle='#79303e23';
    for(let j=0;j<400;j++){const y=random()*256;g.lineWidth=random()*2;g.beginPath();for(let x=0;x<=512;x+=4)g.lineTo(x,y+2*c(y*.32+x*.036)+s(x*.08-y*.15)+random());g.stroke()}
  });
  const wood=color=>new T.MeshStandardMaterial({map:grain,color,roughness:.72});
  const dark=0x322035,teal=0x126772,coral=0xc03628,ivory=0xffe7b7,brass=paint(0xe6a656,.3,.38),silver=paint(0xc9d8df,.3,.4);
  const pine=wood(0xffbf72),oak=wood(0xbd7750),nut=wood(0x8a4439),deep=wood(0x5e3744);
  scene.background=new T.Color(0x362540);
  const sun=new T.DirectionalLight(0xffcc7c,3.2),key=new T.DirectionalLight(0xffede0,1.86),fill=new T.DirectionalLight(0xb8dfff,1.2);
  sun.position.set(-4,6,-4);key.position.set(-3,4,4);fill.position.set(4,2,3);
  room.add(sun,key,fill,new T.HemisphereLight(0xffefe4,0xbe716e,1.56));
  // Two times of day along a painted coastal inlet.
  function coast(late){return canvas(1536,640,g=>{
    const wash=g.createLinearGradient(0,0,0,640);
    [late?'#303053':'#727bb0',late?'#c7738e':'#f2b89c',late?'#ffb765':'#ffe7a7','#6babb5','#374064'].forEach((p,i)=>wash.addColorStop([0,.43,.61,.615,1][i],p));
    g.fillStyle=wash;g.fillRect(0,0,1536,640);
    const center=late?936:608;
    g.fillStyle='#ffefbf';g.beginPath();g.arc(center,late?360:310,36,0,pi*2);g.fill();
    for(let i=0;i<110;i++){g.fillStyle='#ffe7b944';g.fillRect(random()*1536,205+random()*160,random()*122,random()*4)}
    for(let j=0;j<3;j++){
      g.fillStyle=['#b67980','#6c4e6d','#3d3955'][j];
      g.beginPath();g.moveTo(0,400+j*12);
      for(let x=0;x<=1536;x+=3){const h=Math.min(1,Math.abs(x-center)/230);g.lineTo(x,395+j*14-h*(62+26*s(x*.029+j)+30*c(x*.012+j)+9*random()))}
      g.lineTo(1536,400+j*14);g.fill();
    }
    for(let i=0;i<780;i++){let x=random()*1536;g.fillStyle=Math.abs(x-center)<55?'#ffde91':'#fff9c755';g.fillRect(x,408+random()*232,random()*25+4,random()*3)}
    g.strokeStyle='#55354b';g.lineWidth=3;
    for(let i=0;i<9;i++){const x=718+i*20,y=244+24*s(i);g.beginPath();g.moveTo(x-9,y-4);g.quadraticCurveTo(x-2,y-5,x,y);g.quadraticCurveTo(x+3,y-5,x+9,y-4);g.stroke()}
  })}
  const dawn=plate(room,coast(false),0,2.74,-5.8,18,7.5),dusk=plate(room,coast(true),0,2.74,-5.8,18,7.5);
  for(const x of [-6,-3,0,3,6])box(room,deep,x,3,-3.25,.154,6,.21);
  for(const h of [.38,3.85])box(room,deep,0,h,-3.25,16,.18,.24);
  box(room,nut,0,.21,-3.19,16,.19,.61);
  box(room,dark,0,-.193,0,16,.25,8);
  for(let i=0;i<11;i++)box(room,i%2?oak:wood(i%3?0xc68864:0xba7453),0,-.079,(i-5)*.68,16,.158,.67);
  // A little pot on the sill, regardless of the weather.
  const pot=group(room,kitchen?2.83:-2.88,.31,-3.12);
  cyl(pot,coral,0,.27,0,.24,.54,.35);cyl(pot,0xe66f3b,0,.53,0,.39,.11);cyl(pot,dark,0,.591,0,.32,.01);
  for(let i=0;i<10;i++){const leaf=group(pot,0,.57,0,i*2.39);leaf.rotation.z=.25+random();oval(leaf,i%2?0x52916b:teal,0,.42,0,.151,.45+random()*.23,.063)}
  const animate=[];
  if(kitchen){
    // Porcelain basin and brass gooseneck.
    const sink=group(room,1.45,0,-1.95,-.1);
    shadow(sink,0,0,3.4,2);
    for(const side of [-1,1]){
      box(sink,ivory,0,.126,.64*side,2.16,.25,.133);
      box(sink,ivory,1.02*side,.125,0,.136,.25,1.18);
      cyl(sink,brass,.43*side,.32,-.64,.071,.21);
      box(sink,side===1?teal:coral,.43*side,.45,-.64,.27,.09,.104);
    }
    box(sink,0x6c9397,0,.035,0,1.91,.07,1.16);
    cord(sink,brass,.081,[0,.21,-.64],[0,1.19,-.64],[0,1.53,-.36],[0,1.48,-.04],[0,1.19,.07]);
    cyl(sink,brass,0,.34,-.64,.141,.21);cyl(sink,brass,0,1.17,.07,.101,.14);
    // Small mended chair on the counter.
    const chair=group(room,-.022,0,-1.257,.292);
    shadow(chair,0,0,2.2,1.7);
    for(const i of [-1,1])for(const j of [-1,1]){
      const leg=group(chair,i*.45,0,j*.4);leg.rotation.z=i*.077;
      cyl(leg,nut,0,.416,0,.067,.82,.084);
      if(i===1&&j===1)for(let k=0;k<4;k++)cyl(leg,silver,0,.049+.061*k,0,.089,.07).rotation.z=.052*s(k);
    }
    for(const i of [-1,1]){
      box(chair,oak,0,.37,.391*i,.845,.065,.07);
      cyl(chair,pine,.424*i,1.484,-.363,.076,1.41);oval(chair,pine,.424*i,2.194,-.363,.098);
    }
    for(let j=-2;j<3;j++)box(chair,pine,0,.846,j*.204,1.16,.141,.193);
    for(let i=-1;i<=1;i++)cyl(chair,oak,.21*i,1.45,-.366,.037,1.13);
    box(chair,pine,0,2,-.356,.914,.27,.145);
    for(const x of [-.41,.41])oval(chair,brass,x,2,-.284,.035);
    // A walnut red rotary phone with ten finger holes and a coiled lead.
    const phone=group(room,-1.71,.012,.277,.255),enamel=paint(0xb42b27,.26);
    shadow(phone,0,.05,2.78,1.9);
    oval(phone,dark,0,.156,0,.864,.177,.68);oval(phone,enamel,0,.266,0,.84,.254,.652);
    box(phone,enamel,0,.566,-.222,1.02,.43,.418);
    const dial=group(phone,0,.532,.302);dial.rotation.x=.81;
    cyl(dial,dark,0,0,0,.451,.108);cyl(dial,brass,0,.065,0,.414,.03);
    for(let i=0;i<10;i++)cyl(dial,dark,.315*s(i*.551),.09,.315*c(i*.551),.063,.021);
    cyl(dial,dark,0,.099,0,.195,.013);cyl(dial,ivory,0,.11,0,.164,.01);
    const handle=group(phone,0,.968,-.234);
    cord(handle,enamel,.126,[-.626,0,0],[-.4,.146,0],[.4,.146,0],[.626,0,0]);
    for(const i of [-1,1]){
      const ear=group(handle,i*.647,0);ear.rotation.z=-i*.283;
      cyl(ear,enamel,0,0,0,.238,.32,.169);oval(ear,enamel,0,.141,0,.168,.08,.168);
      cyl(ear,dark,0,-.172,0,.242,.047);ring(ear,brass,0,-.122,0,.225,.014);
    }
    const spiral=Array.from({length:230},(_,i)=>[-.748-.268*s(pi*i/229)+.059*c(i*.546),.99-i*.004,-.198+.058*s(i*.546)]);
    cord(phone,dark,.019,...spiral,[-.718,.082,.161]);
    const link=cord(phone,dark,.022,[-.748,.99,-.198],[-.98,1.39,-.12],[-.717,1.405,-.234]);
    function mug(x,z,side,col){
      const m=group(room,x,0,z,.181*side),glaze=paint(col,.213);
      shadow(m,0,0,2,1.68);cyl(m,ivory,0,.056,0,.546,.099,.726);
      ring(m,glaze,0,.102,0,.649,.013);shadow(m,0,0,1.27,1.27,.11);
      cyl(m,glaze,0,.555,0,.365,.883,.478);
      for(const y of [.196,.858,.909])ring(m,ivory,0,y,0,.352+y*.128,.012);
      ring(m,ivory,0,.997,0,.455,.028);cyl(m,0x341920,0,.99,0,.431,.012);
      ring(m,0xae6542,0,.997,0,.403,.007);
      cord(m,glaze,.074,[side*.416,.816,0],[side*.742,.841,0],[side*.79,.509,0],[side*.375,.327,0]);
      for(let j=0;j<8;j++){let a=pi*j/4;oval(m,ivory,.102*s(a),.562+.11*c(a),.426+.014*c(a)-.012*s(a)**2,.031,.058,.013).rotation.z=-a}
      oval(m,brass,0,.56,.427,.055,.055,.013);
      for(let j=0;j<3;j++){
        const smoke=new T.MeshBasicMaterial({color:0xfff0cf,transparent:true,depthWrite:false,opacity:.38});
        const trail=cord(m,smoke,.019,[0,0,0],[.06,.17,0],[-.065,.419,0],[.033,.65,0]);
        animate.push(()=>{const a=t*1.36+j*2.1;trail.position.set(.141*(j-1)+.04*s(a),1.034+.064*c(a),.043*j);trail.rotation.y=a*.77;trail.scale.y=.99+.253*s(a);smoke.opacity=.286+.13*c(a)})
      }
      return m
    }
    mug(-.288,.93,-1,teal);
    const other=mug(1.34,.567,1,coral);
    animate.push(()=>{
      const up=beat>=2&&beat<7;link.visible=up;handle.position.y=up?1.609:.968;handle.rotation.z=up?.34:0;
      other.visible=beat>=4
    });
  }else{
    // An ink-blue desk blotter. A tiny sea for two folded boats.
    const mat=group(room,0,.007,.103,-.061);
    box(mat,deep,0,.019,0,3.9,.036,2.44);
    box(mat,teal,0,.043,0,3.818,.018,2.358);
    const surf=canvas(768,460,g=>{
      g.lineWidth=3;g.strokeStyle='#ffda917f';g.setLineDash([7,6]);g.strokeRect(12,12,744,436);g.setLineDash([]);
      for(let i=0;i<56;i++){
        const x=random()*637+24,y=random()*384+25;
        g.strokeStyle=i%5?'#acd7d45e':'#ffe29e91';g.beginPath();
        for(let k=0;k<4;k++)g.arc(x+k*10,y,5,pi,0,true);g.stroke()
      }
    });
    plate(mat,surf,0,.054,0,3.81,2.35,true).rotation.x=-pi/2;
    const covers=[0xb33325,0x2c4156,0xe29035,0x387873,0x76365a];
    for(let j=0;j<5;j++){
      const book=group(room,2.057+.066*s(j),.142+j*.297,-1.64,-.349+.254*s(j*3.86));
      box(book,ivory,0,0,0,1.749,.205,1.044);
      for(const i of [-1,1])box(book,covers[j],0,i*.118,0,1.83,.046,1.113);
      box(book,covers[j],0,0,.53,1.836,.271,.11);
      for(const x of [-.8,-.729,.8,.729])box(book,brass,x,0,.591,.026,.263,.016);
      box(book,brass,0,0,.591,.646,.145,.011);box(book,covers[j],0,0,.604,.608,.109,.012)
    }
    shadow(room,2.06,-1.64,3.2,2.31);
    // Little reading glasses on the books.
    const specs=group(room,1.951,1.532,-1.686,-.223);
    for(const i of [-1,1]){
      ring(specs,brass,.326*i,0,0,.262,.028);
      cord(specs,brass,.021,[i*.59,0,0],[i*.53,.067,-.147],[-i*.264,.07,-.39],[-i*.41,.079,-.343])
    }
    box(specs,brass,0,0,0,.104,.046,.047);
    // Blue enamel inkwell and its oversized dipping quill.
    const ink=group(room,-2.122,0,-.597,.36);
    shadow(ink,0,0,1.56,1.16);
    const blue=paint(0x16385b,.172);
    cyl(ink,blue,0,.303,0,.48,.601,.387);cyl(ink,blue,0,.647,0,.39,.111,.232);
    cyl(ink,brass,0,.751,0,.247,.132);cyl(ink,dark,0,.82,0,.184,.011);
    for(const h of [.093,.552])ring(ink,brass,0,h,0,.478-h*.148,.017);
    oval(ink,ivory,0,.321,.418,.242,.194,.047);oval(ink,teal,0,.321,.46,.073,.103,.031);
    const feather=group(ink,0,.81,0);feather.rotation.z=.287;
    cyl(feather,brass,0,.84,0,.022,1.68,.011);
    for(const i of [-1,1])for(let k=0;k<10;k++){
      const w=.152*s(.26*(k+1));
      oval(feather,i===1?0x61b5be:0x367f9f,i*w*.74,.536+k*.113,0,w*.649,.197,.039).rotation.z=-i*.517
    }
    for(let j=0;j<2;j++){
      const pencil=group(room,-1.37+j*.233,.081,1.39+j*.149,.215+j*.092);
      shadow(pencil,0,0,2.23,.263,-.075);
      for(const [x1,x2,r1,r2,color] of [[-.948,-.79,.081,.081,0xd76357],[-.79,-.61,.083,.083,silver],[-.61,.612,.079,.079,j?0x1f559b:0xffaa31],[.612,.837,.079,.022,pine],[.837,.924,.022,.002,dark]]){
        const edge=mesh(pencil,new T.CylinderGeometry(r2,r1,x2-x1,6),color,(x1+x2)/2);edge.rotation.z=-pi/2
      }
    }
    function fold(p,m,...points){
      const geom=new T.BufferGeometry();
      geom.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
      geom.computeVertexNormals();const paper=paint(m);paper.side=T.DoubleSide;
      mesh(p,geom,paper)
    }
    function boat(reply){
      const p=group(room);
      shadow(p,0,0,3.15,1.633,-.022);
      const tint=reply?0xefb056:0xffe8b7;
      for(const side of [-1,1]){
        const L=[-1.51,.767,0],R=[1.51,.767,0],A=[-.812,0,.22*side],B=[.812,0,.22*side],F=[0,.582,.472*side],H=[0,1.27,0];
        fold(p,tint,L,A,F);fold(p,tint,F,B,R);fold(p,reply?0xdd753f:0xf2bd7d,A,B,F);
        fold(p,reply?0xc34938:0xffebc5,[-.858,.251,0],[0,.322,.358*side],H);
        fold(p,reply?0xffdf9c:0xf8cb8d,[0,.322,.358*side],[.858,.251,0],H);
        cord(p,reply?dark:coral,.018,[-1.365,.622,.054*side],[0,.472,.447*side],[1.365,.622,.054*side])
      }
      cyl(p,nut,0,1.514,-.048,.035,.879);
      if(reply){
        fold(p,teal,[0,1.982,0],[.809,1.774,0],[0,1.566,0]);
        oval(p,ivory,.229,1.774,.01,.067,.067,.011)
      }else{
        const card=group(p,0,1.697,.036);card.rotation.z=.044;
        box(card,pine,0,0,0,2.18,.701,.084);
        box(card,0x175daa,0,0,.044,2.112,.639,.032);
        // Letters laid down stroke by stroke.
        const letters=[
          [[0,1],[.206,0],[.482,.718],[.732,.025],[1,1]],
          [[1,1],[0,1],[0,0],[1,0]],[[0,1],[0,0],[1,0]],
          [[1,.916],[.618,1],[.217,.898],[0,.555],[.057,.187],[.458,0],[1,.129]],
          [[0,1],[.028,.206],[.256,0],[.783,.013],[1,.264],[.944,1]],
          [[0,0],[.071,1],[.491,.336],[.96,.983],[1,0]]
        ];
        letters.forEach((pts,i)=>{
          const a=group(card,-.905+i*.311,-.185+.017*s(i*3.43),.064);
          a.rotation.z=.045*c(i*2.52);
          if(i===1)pts=pts.concat([null,[0,.52],[.818,.49]]);
          for(let j=1;j<pts.length;j++){
            const u=pts[j-1],v=pts[j];if(!u||!v)continue;
            const dx=(v[0]-u[0])*.212,dy=(v[1]-u[1])*.366;
            const bar=box(a,ivory,(u[0]+v[0])*.106,(u[1]+v[1])*.183,0,Math.hypot(dx,dy)+.035,.048,.015);
            bar.rotation.z=Math.atan2(dy,dx)
          }
        });
        for(const i of [-1,1])oval(card,brass,i*.995,0,.063,.031,.031,.019)
      }
      return p
    }
    const first=boat(false),back=boat(true);
    back.scale.setScalar(.596);
    animate.push(()=>{
      first.position.set([0,0,.253,.412,-.536,-.619,-.651,-.7][beat]+s(t*.71)*.053,.146+.043*c(t),beat<4?.019:-.205);
      first.rotation.set(.016*s(t),.14*s(t*.516)+(beat<4?-.127:.166),.03*c(t*.91));
      back.visible=beat>=4;
      back.position.set(1.419-.142*(beat-4)+c(t*.514)*.079,.122+.021*s(t+.152),.673);
      back.rotation.set(.022*c(t),-.297+.116*c(t*.73),.033*s(t*1.31))
    });
  }
  function refresh(){
    dawn.visible=beat<4;dusk.visible=!dawn.visible;
    sun.color.setHex(beat<4?0xffd397:0xff9973);key.intensity=beat<4?1.86:1.53;
    for(const fn of animate)fn()
  }
  refresh();
  return {
    update(seconds,paused){if(!paused&&Number.isFinite(seconds)){t=seconds;refresh()}},
    setBeat(b){beat=Math.max(0,Math.min(7,Math.trunc(b)||0));refresh()}
  }
};
