// Run with node test/scenes.cjs. Exercises CPU scene state, not browser rendering or headset input.
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const dist = path.resolve(process.env.DIST || path.join(__dirname, '../dist'));
const load = name => require(path.join(dist, name));
global.window = global;
const T = global.THREE = load('three.min.js');
['elderlane.js', 'eldertales.js', 'memory.js'].forEach(load);

function all(scene, test) {
  const found = [];
  scene.traverse(o => { if (test(o)) found.push(o); });
  return found;
}
function validate(scene, name) {
  scene.updateMatrixWorld(true);
  const seen = new Set();
  let triangles = 0;
  scene.traverse(o => {
    assert(o.matrixWorld.elements.every(Number.isFinite), name + ' transform');
    const g = o.geometry;
    if (!g) return;
    const n = g.getAttribute('position').count;
    if (o.isMesh) triangles += (g.index?.count ?? n) / 3;
    if (seen.has(g)) return;
    seen.add(g);
    assert(n > 0, name + ' empty geometry');
    for (const a of Object.values(g.attributes)) assert(a.array.every(Number.isFinite), name + ' invalid vertex');
    if (g.index) assert(g.index.array.every(i => i >= 0 && i < n), name + ' invalid index');
  });
  assert(triangles > 0 && Number.isInteger(triangles), name + ' triangles');
  console.log(name, 'OK •', triangles, 'mesh triangles including hidden objects');
}

{
  const scene = new T.Scene(), lane = makeLane(scene), ray = new T.Raycaster();
  const cam = new T.PerspectiveCamera(45, 1.55, .04, 220);
  cam.position.set(0,4,12);
  cam.lookAt(0,1.55,0);
  cam.updateMatrixWorld();
  lane.update(2, false);
  validate(scene, 'Lane');
  assert.equal(lane.targets.length, 3);
  [-3.5,0,3.5].forEach((x,i) => {
    const p = new T.Vector3(x,1,.2).project(cam);
    assert([p.x,p.y,p.z].every(v => Math.abs(v) < 1), 'door outside frame');
    ray.setFromCamera(p,cam);
    assert(ray.intersectObjects(lane.targets,true)[0]?.object === lane.targets[i], 'wrong door ' + i);
  });
  lane.setVisited(0);
  const dark = all(scene,o => o.isGroup && !o.visible);
  lane.setVisited(7);
  const lights = dark.filter(o => o.visible).sort((a,b) => a.position.x-b.position.x);
  assert.equal(lights.length,3);
  for (const mask of [1,2,3,4,5,6,7,0]) {
    lane.setVisited(mask);
    lane.update(5,true);
    lights.forEach((o,i) => assert.equal(o.visible,Boolean(mask & (1<<i)), 'lantern mask ' + mask));
  }
}
for (const which of [1,2]) {
  const scene = new T.Scene(), room = makeStill(scene,which), tea = which === 1;
  const name = tea ? 'Tea' : 'Books';
  const groups = all(scene,o => o.isGroup);
  const second = groups.find(o => tea ? o.position.x === 1.34 && o.position.z === .567 : o.scale.x === .596);
  const receiver = groups.find(o => o.position.z === -.234 && o.position.y === .968);
  const boats = !tea && groups.find(o => o !== second && o.position.z === .019 && o.parent === second.parent);
  assert(second && (tea ? receiver : boats), name + ' props missing');
  room.update(2,false);
  for (const b of [0,1,2,3,4,5,6,7,99,-2]) {
    room.setBeat(b);
    assert.equal(second.visible,b>=4,name + ' second prop at beat ' + b);
    if (tea) assert.equal(receiver.position.y > 1,b>=2 && b<7,'receiver at beat ' + b);
    else assert.equal(boats.position.z < 0,b>=4,'boat crossing at beat ' + b);
    const positions = groups.map(o => o.position.clone());
    room.update(b+12,true);
    assert(groups.every((o,i) => o.position.equals(positions[i]) && o.position.toArray().every(Number.isFinite)), name + ' paused');
  }
  validate(scene,name);
}
{
  const scene = new T.Scene(), toy = makeMemory(scene);
  const dust = all(scene,o => o.isPoints)[0];
  const rotors = all(scene,o => o.isGroup && [1.79,1.179].includes(o.position.y));
  assert.equal(rotors.length,2);
  const initial = rotors.map(o => o.quaternion.clone());
  toy.setState(false,0);
  assert.equal(dust.visible,false);
  toy.update(2,false);
  assert(rotors.every((o,i) => !o.quaternion.equals(initial[i])), 'both rotors turn');
  toy.setState(true,1);
  assert.equal(dust.visible,true);
  toy.update(9,true);
  assert(rotors.every((o,i) => o.quaternion.equals(initial[i])), 'reduced motion restores rotor pose');
  validate(scene,'Workshop');
}
console.log('PASS • 3 door rays, 8 visit masks, both story tracks and bounds, toy rotor + power states');
