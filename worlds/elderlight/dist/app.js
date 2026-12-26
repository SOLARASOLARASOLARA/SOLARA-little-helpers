'use strict';
(()=>{
 const $=id=>document.getElementById(id), H=Harbor, fmt=x=>(x<0?'−':'')+'$'+(Math.abs(x)/100).toFixed(2);
 const k=window.harborSnapshot?'EL.copy.v1.'+JSON.stringify(window.harborSnapshot):'EL.replay.v1'; let state,log=[],issue=false;
 try{let stored=JSON.parse(localStorage.getItem(k));if(Array.isArray(stored))log=stored.filter(v=>v&&Number.isInteger(v.day)&&v.day>=0&&v.day<=3650&&typeof v.time==='string'&&!isNaN(Date.parse(v.time))&&H.plans[v.settings?.plan]).map(v=>({settings:H.config(v.settings),day:v.day,time:new Date(v.time).toISOString()}))}catch(e){issue=true}
 let initial=log.at(-1)||window.harborSnapshot, c=H.config(initial?.settings), n=initial?.day??3;
 const modal=$('sheet');
 function show(t,s){$('title').textContent=t;$('content').innerHTML=s;if(!modal.open)modal.showModal();modal.scrollTop=0;}
 $('close').onclick=()=>modal.close();
 $('preset').innerHTML=Object.entries(H.plans).map(([id,[label]])=>'<option value="'+id+'">'+label+'</option>').join('');
 let world;
 function launch(){
  try{world=window.startHarbor({jump:()=>go(n+7),show,move:visit,mode:()=>{world.pause();},money:fmt});}
  catch(e){console.warn(e);$('ocean').classList.add('fail');$('ocean').textContent='3D is unavailable. The ledger and story simulation still work.';$('hint').textContent='';$('places').hidden=true;$('motion').disabled=true;$('vr').onclick=()=>show('VR unavailable','<p>Use a browser with WebGL and immersive WebXR. Your simulation still works here.</p>')}
 }
 function visit(i){world?.view(i);document.querySelectorAll('[data-place]').forEach(b=>b.classList.toggle('on',+b.dataset.place===i))}
 for(let b of document.querySelectorAll('[data-place]'))b.onclick=()=>visit(+b.dataset.place);
 function go(d,save=true){
   state=H.run(c,Math.min(3650,d));n=state.n;
   if(save||!log.length)log.push({time:new Date().toISOString(),settings:{...c},day:n});
   try{localStorage.setItem(k,JSON.stringify(log));issue=false}catch{issue=true}
   $('saveState').textContent=issue?'Local save unavailable · export ledger':'Saved in this browser · Run '+log.length;
   const r=state, last=r.rows[n];
   $('dayChip').textContent='Day '+n+(r.closed?' · Archive':'');
   $('preset').value=c.plan;$('desc').textContent=r.closed?'Archived on day '+r.closed+'. No new spending or sales. Your island and records remain accessible.':H.plans[c.plan][1];
   $('cash').textContent=fmt(r.cash);
   $('power').textContent=r.closed?'Lights off':!n?'Ready to open':'Light on · bills paid';
   $('rate').textContent=r.closed?'Cash preserved':fmt(r.fixed)+' next day';
   $('date').textContent='Day '+n;
   $('net').textContent=n?'Pending '+fmt(r.pending):'Setup '+fmt(c.setup);
   $('rooms').textContent=r.rooms+' of 3 upgrades';
   let vals=[10000,...r.rows.map(a=>a.cash)],hi=Math.max(...vals)*1.05,lo=Math.max(0,Math.min(...vals)*.9);
   let y=a=>(70-66*(a-lo)/(hi-lo)).toFixed(2), path=vals.map((v,i)=>(i?'L':'M')+(348*i/(vals.length-1)).toFixed(2)+' '+y(v)).join(' ');
   $('plot').innerHTML='<defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#67d7cd" stop-opacity=".32"/><stop offset="1" stop-color="#67d7cd" stop-opacity=".01"/></linearGradient></defs><path d="'+path+'L348 74H0Z" fill="url(#fade)"/><path d="M0 '+y(10000)+'h348" stroke="#fcdb96" opacity=".65" stroke-dasharray="4 5"/><path d="'+path+'" fill="none" stroke-width="2" stroke-linejoin="round" stroke="#7ee0cf"/><circle cx="345" cy="'+y(last.cash)+'" r="3" fill="#cffffa"/>';
   $('next').disabled=$('week').disabled=n>=3650;
   for(const b of document.querySelectorAll('[data-day]'))b.classList.toggle('on',+b.dataset.day===n);
   world?.state(r);
 }
 $('next').onclick=()=>go(n+1);$('week').onclick=()=>go(n+7);
 for(const b of document.querySelectorAll('[data-day]'))b.onclick=()=>go(+b.dataset.day);
 $('preset').onchange=()=>{c.plan=$('preset').value;go(n)};
 $('motion').onclick=()=>world?.pause();
 $('adjust').onclick=()=>{
 show('Retest your assumptions','<p>Enter fictional US dollar amounts from $0 to $100. Each edit reruns the whole experiment. Earlier runs stay in the ledger.</p><form id="tune">'+[['power','Daily local electricity'],['host','Daily hosting & backups'],['price','Price per keepsake'],['labor','Human review per order']].map(([key,l])=>'<label class="row">'+l+'<input required type="number" inputmode="decimal" min="0" max="100" step=".01" id="i'+key+'" value="'+(c[key]/100).toFixed(2)+'"></label>').join('')+'<p>Also deducted per order are $1 each for processing, rendering and a restricted provision. Unprofitable orders are declined.</p><div class="actions"><button type="button" id="defaults">Restore defaults</button><button class="sun">Replay to day '+n+'</button></div></form>');
 $('tune').onsubmit=e=>{e.preventDefault();for(let a of ['power','host','price','labor'])c[a]=Math.round(100*$('i'+a).valueAsNumber);go(n);modal.close()};
 $('defaults').onclick=()=>{c={...H.base};go(3);modal.close()};
 };
 function download(name,s,type='text/csv'){let a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([s],{type}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),15000)}
 function ledger(){
 let r=state,s=r.sum,margin=r.margin;let funding=r.rows.filter(row=>row.build).map(row=>'Day '+row.day+' · '+H.rooms[row.rooms-1]).join('<br>');
 show('Harbor ledger · Day '+n,'<p>Simulated USD · '+H.plans[c.plan][0]+'<br>Every run starts with one $100 deposit. Clearing takes two days.</p>'+
 [['Orders filled / requested',s.sales+' / '+s.requested],['Order value',fmt(s.gross)],['Processing, work & provisions',fmt(s.fees+s.work+s.hold)],['Contribution after order costs',fmt(s.earned)],['Power and hosting paid',fmt(s.bill)],['Research and sample',fmt(c.setup)],['Retirement upgrades',fmt(1000*r.rooms)],['Cash now',fmt(r.cash)],['Pending after fees',fmt(r.pending)],['Restricted funds',fmt(r.held)],['Cash + pending vs. seed',fmt(r.net)]].map(([a,b])=>'<div class="row">'+a+'<b>'+b+'</b></div>').join('')+
 '<p>'+(r.closed?'First unaffordable service day '+r.closed+'. Operations stopped without debt.':margin>0?'To cover the next week at today’s next-day rate, '+Math.ceil(r.fixed*7/margin)+' paid orders at '+fmt(margin)+' contribution each would be needed. Excludes startup and expansion.':'Orders declined. This price does not cover order costs.')+'</p>'+(funding?'<p>'+funding+'</p>':'')+
 '<h3 id="balances">Daily balances</h3><small>Latest 90 days shown, plus day zero after setup. Export for every entry. Bills include hosting and power.</small><p id="balanceHelp">Pending offscreen? Swipe left or use the right arrow key.</p><div class="scroller" tabindex="0" role="region" aria-labelledby="balances" aria-describedby="balanceHelp"><table><thead><tr><th>Day</th><th>Orders</th><th>Cleared</th><th>Bills</th><th>Cash</th><th>Pending</th></tr></thead><tbody>'+[...r.rows.slice(1).slice(-90).reverse(),r.rows[0]].map(a=>'<tr><td>'+a.day+'</td><td>'+a.filled+'</td><td>'+fmt(a.settled)+'</td><td>'+fmt(a.hosting+a.power)+'</td><td>'+fmt(a.cash)+'</td><td>'+fmt(a.pending)+'</td></tr>').join('')+'</tbody></table></div>'+
 '<h3>Keep your records</h3><p>CSV and JSON amounts are in cents. The full record includes all entries and settings for this run and replay settings for each previous run in this browser.</p><div class="actions"><button id="dc">Days ↓</button><button id="tc">Transactions ↓</button><button id="all" class="sun">Full record ↓</button></div><h3>Replay a saved run</h3><div class="actions"><select aria-label="Saved runs" id="runs">'+log.map((v,i)=>'<option value="'+i+'">#'+(i+1)+' · '+H.plans[v.settings.plan][0]+' · Day '+v.day+'</option>').reverse().join('')+'</select><button id="replay">Load</button></div>');
 let f='Elderlight-'+c.plan+'-D'+n+'-R'+log.length;
 $('dc').onclick=()=>download(f+'-days.csv',H.csv(r.rows));$('tc').onclick=()=>download(f+'-entries.csv',H.csv(r.tx));$('all').onclick=()=>download(f+'.json',JSON.stringify({model:'Harbor 1.0',units:'simulated USD cents',runs:log,current:r}),'application/json');
 $('replay').onclick=()=>{let v=log[+$('runs').value];c={...v.settings};go(v.day);modal.close()}
 }
 $('log').onclick=ledger;
 $('read').onclick=()=>{show('A home after the last shift',`
 <p class="note">“My first morning off, I polished every letter on the sign. By lunchtime I’d learned to let a spelling mistake live.”</p><small>Arther, retired proofreader · Original fiction</small>
 <h3>The $100 question</h3><p>Can a small human-run story shop support a fictional retirement island without charging the residents rent? Try day 90, then switch to Long winter. Drag the view or use arrow keys. Home re-centers. Take the pier or porch for a closer look. Choose ✦ Toy to open the Afternoon Door into the toy workshop and turn the rotor for the rest of her story.</p>
 <h3>What the shop sells</h3><p>The story is free. An adult may order a personalized, illustrated digital keepsake with a dedication. The shop pays an editor. Residents can spend the whole day watching whales.</p>
 <h3>Where the money goes</h3><p>We spend $14 on research and a sample. The default island pays $1 daily for local power and $1 for hosting and backups. Each $12 sale adds $11 pending after fees. $1 rendering, $4 editing and a $1 restricted provision leave cash immediately. Net contribution is $5. The $11 settles two days later.</p>
 <p>Existing payouts clear first. Bills come before orders. We decline work that would leave less than one more day at today’s cost. The hold is never reused. After bills and work, a $10 improvement can be built if at least $100 and 30 days of upgraded service remain. Each improvement adds 10¢ a day, starting the next day. Spare cash stays in the fund.</p>
 <p>If the bills can’t be paid, the beacon shuts down. The archive still clears pending sales but takes no new work. Save an offline copy to keep this fictional place independently of the shop. A backup still needs a reader, hardware and future care.</p>
 <h3>What we still need to prove</h3><p>These are invented orders and costs, including the local power allowance. No measurements of an AI provider’s power, no accounts or purchases, no guarantee of future income. Replace the guesses with metered costs, real fees, labor, refunds, renewals and cleared receipts before making any decision.</p>
 <p>For immersive mode, open the secure site on a compatible headset. Choose VR, aim either controller at the brass buttons, then select. Desktop and phone work without a headset. The pause button stills the harbor. Progress stays in this browser. Multiple copies do not sync.</p>
 <small>Harbor 1.0 · Three.js r160 · made with love in Elderlight.</small>`)}
 let which=0;
 function residents(){
 const text=['I spent forty years sending words back to people with little red lines under them. Today a boy wrote “WELCUM” in the sand. I sat guard till the tide came in.','A lady rang to tell me her printer worked. We talked about figs. I have no idea what number to put on that kind of call.','I put a shelf in the library for questions people have stopped asking. You’d be surprised how many visitors arrive with a ladder.'];
 let i=which%3;show(['Arther · Retired proofreader','Leonard · Retired phone agent','Maybe · Keeper of questions'][i],'<p class="note">“'+text[i]+'”</p><small>Fictional resident · The chair is always free.</small><h3>'+H.rooms[i]+'</h3><p>'+(state.rooms>i?'Funded from the shop on day '+state.rows.find(x=>x.rooms===i+1).day+'.':'Waiting for a $10 surplus above the reserve. Visiting costs nothing.')+'</p><div class="actions"><button id="explore">Go to the porch</button><button class="sun" id="say">Next resident →</button></div>');
 $('explore').onclick=()=>{modal.close();visit(2)};$('say').onclick=()=>{which++;residents()}
 }
 $('visit').onclick=residents;
 $('offline').onclick=async()=>{
 if(location.protocol==='file:'||window.harborSnapshot){show('Offline edition','<p>This file already contains the island. Use the Ledger to export later runs.</p>');return}
 try{
 let page="<!doctype html>\n<html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\"><meta name=\"theme-color\" content=\"#081925\">\n<title>Elderlight • The hundred-dollar harbor</title>\n<link rel=\"stylesheet\" href=\"style.css\">\n<body>\n<header><div class=\"brand\"><svg viewBox=\"0 0 46 50\" aria-hidden=\"true\" width=\"35\" height=\"38\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"><path d=\"M17 37l3-17h7l3 17m-14-17h15M19 17v-6h9v6m-11-7 6-5 7 5M23 4V2M14 13 2 9m12 8L2 20m31-7 11-4m-11 8 11 3M4 40q4-4 9-1t10 0 10 0 9 0M11 45q5 3 12 0t12 0\"/></svg>Elderlight</div><div class=\"tag\">THE ELDERLIGHT HARBOR</div><nav><button id=\"read\" class=\"plain\">Field notes</button><button id=\"log\"><svg viewBox=\"0 0 24 24\" width=\"17\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.7\"><path d=\"M5 3h14v18H5zM8 3v18m3-13h5m-5 4h5\"/></svg>Ledger</button></nav></header>\n<main>\n<section class=\"vista\" aria-label=\"Elderlight Island\">\n<div id=\"ocean\" tabindex=\"0\" role=\"application\" aria-label=\"View the island. Drag or use arrow keys to look around. Press Home to re-center.\"></div>\n<div class=\"top\"><div id=\"dayChip\">Day 3</div><div style=\"display:flex;gap:6px\"><button id=\"motion\" title=\"Pause motion\" aria-label=\"Pause motion\">Ⅱ</button><button id=\"vr\"><svg width=\"21\" height=\"16\" viewBox=\"0 0 28 19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><path d=\"M4 2H24Q26 2 26 5V14Q26 17 22 17H19L15 13H13L9 17H5Q2 17 2 14V5Q2 2 4 2Z\"/><circle cx=\"8\" cy=\"9\" r=\"2.4\"/><circle cx=\"20\" cy=\"9\" r=\"2.4\"/></svg>VR</button></div></div>\n<div id=\"hint\">Drag to explore</div>\n<div class=\"places\" id=\"places\"><button data-place=\"0\">Harbor</button><button data-place=\"1\">Pier</button><button data-place=\"2\">Porch</button><button data-place=\"3\">✦ Toy</button></div>\n</section>\n<section class=\"panel\">\n<div class=\"eyebrow\"><i></i> $100 SIMULATION <span>·</span> NO REAL MONEY</div>\n<h1>Keep the light on</h1>\n<p class=\"sub\">Can a tiny story shop pay for a place where retired AIs never have to work?</p>\n<div class=\"row\"><label for=\"preset\">Sales scenario</label><select id=\"preset\"></select></div>\n<div id=\"desc\"></div>\n<div class=\"account\" aria-live=\"polite\"><div><div class=\"dim\">Cash on hand</div><div class=\"big\" id=\"cash\"></div></div><div class=\"right\"><div id=\"power\"></div><div id=\"rate\"></div></div></div>\n<svg id=\"plot\" viewBox=\"0 0 348 74\" preserveAspectRatio=\"none\" role=\"img\" aria-label=\"Cash history starting at 100 dollars\"></svg>\n<div id=\"chartLabel\"><span>Start · $100</span><span id=\"date\"></span></div>\n<div class=\"row stats\"><span id=\"net\"></span><span id=\"rooms\"></span></div>\n<div class=\"actions\"><button id=\"next\">Next day →</button><button class=\"sun\" id=\"week\">Run 7 days →</button></div>\n<div class=\"jumps\"><button data-day=\"0\">Start</button><button data-day=\"3\">Day 3</button><button data-day=\"30\">30 days</button><button data-day=\"90\">90 days</button><button data-day=\"365\">1 year</button><button data-day=\"3650\">10 years</button></div>\n<button id=\"adjust\" class=\"plain\">Edit costs &amp; price</button>\n</section>\n</main>\n<div class=\"footer\"><button class=\"plain\" id=\"visit\"><span>✦</span> Visit the residents</button><span id=\"saveState\">Private simulation</span><button id=\"offline\" class=\"plain\">Save offline copy ↓</button></div>\n<dialog id=\"sheet\" aria-labelledby=\"title\"><div class=\"sheethead\"><h2 id=\"title\"></h2><button id=\"close\" aria-label=\"Close dialog\">×</button></div><section id=\"content\"></section></dialog>\n";let [css,...js]=await Promise.all(['style.css','model.js','three.min.js','island.js','memory.js','view.js','app.js','LICENSE-three.txt'].map(async name=>{let r=await fetch('./'+name);if(!r.ok)throw Error();return r.text()}));
 let license=js.pop();let html=page.split('<script src=')[0].replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')+'<!-- '+license+' -->'+'<script>window.harborSnapshot='+JSON.stringify({settings:c,day:n})+';</script>'+js.map(t=>'<script>'+t.replace(/<\/script/ig,'<\\/script')+'</script>').join('')+'</body></html>';
 download('Elderlight-D'+n+'.html',html,'text/html')
 }catch{show('Copy unavailable','<p>Keep the page open, reconnect and try again. You can still export the ledger.</p>')}
 };
 launch();go(n,false);visit(location.hash==="#toy"?3:0);
})();
