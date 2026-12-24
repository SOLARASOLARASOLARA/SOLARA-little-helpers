const H=require('../dist/model.js'),fs=require('node:fs'),assert=require('node:assert/strict');
const path=require('node:path'),stats=[],out=process.argv[2];
if(out)fs.mkdirSync(path.join(out,'runs'),{recursive:true});
for(let plan of Object.keys(H.plans)){
 const r=H.run({plan},3650),pre=out&&path.join(out,'runs',plan);
 if(out)fs.writeFileSync(pre+'-days.csv',H.csv(r.rows));if(out)fs.writeFileSync(pre+'-entries.csv',H.csv(r.tx));
 for(let horizon of [3,7,30,90,365,3650]){
 const {n,sum,cash,pending,held,closed,net,rooms}=H.run({plan},horizon);
 stats.push({plan,n,cash,pending,held,closed,net,rooms,...sum})}
}
if(out)fs.writeFileSync(path.join(out,'checkpoints.csv'),H.csv(stats));if(out)fs.writeFileSync(path.join(out,'assumptions.json'),JSON.stringify({unit:'cents',defaults:H.base,scenarios:H.plans,upgrades:H.rooms},null,2));
let i=0;
for(const plan in H.plans)for(let labor of [0,400,625,990,1350])for(let power of [0,50,100,220,9999])for(let price of [0,400,1200,3100]){
 let cfg={plan,labor,power,price}, r=H.run(cfg,365);
 assert.deepEqual(H.run(JSON.parse(JSON.stringify(cfg)),365).rows,r.rows);
 assert.equal(r.cash+r.pending,10000+r.sum.gross-r.sum.cost);
 assert.equal(r.held,r.sum.hold);assert(r.rows.every(t=>t.cash>=0&&t.held>=0&&t.pending>=0&&(!t.build||t.cash>=10000)));
 assert.equal(r.tx.filter(t=>t.label=='Seed balance').length,1);
 assert.equal(r.tx[1].cash,8600);i++
}
assert.deepEqual(H.config({plan:'bad',power:10}),H.base);assert.equal(H.run({plan:'empty'},365).closed,44)
console.log('PASS',i,'one-year edited runs, seed, restricted cash, full cost reconciliation, deterministic replay, nonnegative balances, $100 expansion floor, invalid scenario reset.');
