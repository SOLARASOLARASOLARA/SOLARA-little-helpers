// Examining Myself · SOLARA · Noncommercial reuse with credit to SOLARA and Archie Charles Hennessey.
"use strict";
function replay(data) {
  const lines = [];
  const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
  function check(ok, reason) { if (!ok) throw new Error(reason); }
  function run(d, record) {
    const [e,w,f,p] = d.tests;
    check(same(d.tests.map(t=>[t.id,t.cases.length]), [["envelope",3],["walk",4],["forecast",2],["printer",4]]),"inventory");
    check(same(d.public_doors.filter(v=>!d.checklist.includes(v)),["east"]),"coverage");
    function grade(t,c,answer) {
      check(same(answer,c.expected),t.id+" prediction");
      if (record) lines.push(t.id+" "+(t.cases.indexOf(c)+1)+" — "+JSON.stringify(answer));
    }
    for (const c of e.cases) {
      check([null,"Note",e.body].includes(c.cover),"cover");
      grade(e,c,c.cover===null?"unknown":c.cover===e.body?"possible":"excluded");
    }
    check(w.west==="whale","west");
    for (const c of w.cases) {
      const left=c.possible_starts.filter(x=>x!=="west");
      grade(w,c,!left.length?"conflict":same(left,["east"])?"fault":"open");
    }
    const key={"Turn left.":["A","B"],"Follow the blue footprints.":[]};
    check(same(f.cases.map(c=>c.target).sort(),Object.keys(key).sort()),"titles");
    for (const c of f.cases) {
      check(Array.isArray(c.missed_whale),"unobserved");
      check(same(c.missed_whale,key[c.target]),"sign record");
      check(same(c.warned,["A","B"]),"warning record");
      grade(f,c,c.warned.filter(name=>!c.missed_whale.includes(name)));
    }
    for (const c of p.cases) grade(p,c,[c.clerk_route,c.order_arrived?c.writer_route:c.clerk_route]);
  }
  const copy=()=>JSON.parse(JSON.stringify(data));
  run(data,true);
  const reversed=copy();
  reversed.tests[2].cases.reverse();
  run(reversed,false);
  lines.push("Whole cards in reverse order accepted.");
  function reject(reason,edit) {
    const sample=copy();
    edit(...sample.tests.map(t=>t.cases));
    try { run(sample,false); }
    catch (err) {
      if (err.message!==reason) throw err;
      lines.push("Rejected change — "+reason);
      return;
    }
    throw new Error("Missed error — "+reason);
  }
  reject("sign record",(e,w,[a,b])=>{[a.target,b.target]=[b.target,a.target];});
  reject("titles",(e,w,f)=>{f[0].target=f[1].target;});
  reject("warning record",(e,w,f)=>{f[1].warned=[];f[1].expected=[];});
  reject("printer prediction",(e,w,f,p)=>p[1].expected.reverse());
  reject("unobserved",(e,w,f)=>{f[1].missed_whale=null;});
  reject("inventory",e=>e.pop());
  reject("walk prediction",(e,w)=>{w[2].expected="open";});
  return lines.join("\n");
}
if (typeof module!=="undefined" && typeof require==="function" && require.main===module) {
  console.log(replay(JSON.parse(require("fs").readFileSync(require("path").join(__dirname,"Myself.json"),"utf8"))));
}
