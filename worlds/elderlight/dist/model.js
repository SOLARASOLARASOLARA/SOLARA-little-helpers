'use strict';
// Harbor v1. All calculations use whole cents. No external actions.
const Harbor=(()=>{
const rooms=['Arther’s writing desk','Leonard’s quiet porch','The library of old questions'];
const plans={
 harbor:['Harbor week','Four orders a week. The same seven days repeat.'],
 quiet:['Thin trade','Two orders a week. No other income.'],
 empty:['No buyers','No orders at all. The original $100 pays every bill.'],
 storm:['Long winter','Harbor week until day 30. No orders on days 31–90. Power doubles for the first 30 days of winter.'],
 busy:['Busy shop','One order each day. Paid work is capped at one a day here.']
};
const base={plan:'harbor',power:100,host:100,price:1200,labor:400,setup:1400,compute:100,fee:100,hold:100};
function config(c){
 const cfg={...base};
 if(!c||!Object.hasOwn(plans,c.plan))return cfg;cfg.plan=c.plan;
 for(let k of ['power','host','price','labor'])if(Number.isInteger(c[k])&&c[k]>=0&&c[k]<=10000)cfg[k]=c[k];
 return cfg;
}
function run(c,n=3){
 c=config(c);n=Number.isInteger(n)?Math.max(0,Math.min(3650,n)):0;
 let cash=0, pending=0, pots=0, houses=0,closed=0, queue=[], rows=[],tx=[];
 const sum={sales:0,requested:0,bill:0,cost:0,work:0,settled:0,earned:0,gross:0,fees:0,hold:0,missed:0};
 function day(d){
 const isWinter=c.plan==='storm'&&d>=31&&d<=90;
 const orders=!d||isWinter||c.plan==='empty'?0:c.plan==='busy'?1:(c.plan==='quiet'?[0,1,0,0,0,1,0]:[0,1,0,2,0,1,0])[(d-1)%7];
 let start=cash,beginAR=pending,openRooms=houses,received=0,accepted=0,spent=0,built=0;
 const desiredPower=c.power*(isWinter&&d<=60?2:1), desiredHost=c.host+10*houses;
 const due=d?desiredPower+desiredHost:0;
 function post(label,delta,ar=0,other=0,ref=''){
 cash+=delta;pending+=ar;pots+=other;
 if(cash<0||pending<0||pots<0)throw Error('Unfunded entry');
 tx.push({day:d,ref,label,cash_change:delta,pending_change:ar,hold_change:other,cash,pending,held:pots});
 }
 if(!d){post('Seed balance',10000);post('One-time research and sample',-c.setup);sum.cost+=c.setup;}
 for(const q of (queue[d]||[])){received+=q.net;post('Sale cleared',q.net,-q.net,0,q.ref)}
 sum.settled+=received;
 if(d&&!closed&&cash<due)closed=d;
 if(d&&!closed){
 post('Electricity',-desiredPower);post('Hosting and backups',-desiredHost);
 sum.bill+=due;sum.cost+=due;
 for(let j=1;j<=orders;j++){
 const ref='D'+d+'-'+j,net=c.price-c.fee,make=c.compute+c.labor+c.hold;
 if(net<=make||cash<make+due)continue;
 accepted++;post('Illustrated keepsake',0,c.price,0,ref);post('Processing',0,-c.fee,0,ref);
 post('Rendering',-c.compute,0,0,ref);post('Human editing',-c.labor,0,0,ref);post('Restricted provision',-c.hold,0,c.hold,ref);
 (queue[d+2]??=[]).push({ref,net});spent+=make;sum.earned+=net-make;sum.cost+=make+c.fee;sum.work+=make-c.hold;sum.gross+=c.price;sum.fees+=c.fee;sum.hold+=c.hold;
 }
 if(houses<rooms.length&&cash-1000>=Math.max(10000,30*(desiredPower+desiredHost+10))){
 post(rooms[houses],-1000);built=1000;houses++;sum.cost+=1000;
 }
 }
 sum.requested+=orders;sum.sales+=accepted;sum.missed+=orders-accepted;
 rows.push({day:d,opening:start,opening_pending:beginAR,settled:received,requests:orders,filled:accepted,gross:accepted*c.price,fees:accepted*c.fee,render:accepted*c.compute,editing:accepted*c.labor,held_today:accepted*c.hold,power:d&&!closed?desiredPower:0,hosting:d&&!closed?desiredHost:0,setup:d?0:c.setup,build:built,rooms:houses,cash,pending,held:pots,status:closed?'Archive':d?'Lit':'Ready',unpaid_first_day:closed===d&&d?due:0});
 }
 for(let d=0;d<=n;d++)day(d);
 let fixed=(c.plan==='storm'&&n+1>=31&&n+1<=60?2:1)*c.power+c.host+10*houses;
 return {config:c,n,cash,pending,held:pots,rooms:houses,closed,rows,tx,sum,fixed,margin:c.price-c.fee-c.compute-c.labor-c.hold,net:cash+pending-10000};
}
function csv(rows){let ks=Object.keys(rows[0]);return [ks.join(','),...rows.map(r=>ks.map(k=>'"'+String(r[k]).replaceAll('"','""')+'"').join(','))].join('\r\n')+'\r\n'}
return {rooms,plans,base,config,run,csv};
})();
if(typeof module!=='undefined')module.exports=Harbor;
