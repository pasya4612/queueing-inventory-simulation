import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
export const seed=12345;
export const dist={
 single: [[1,.10],[2,.20],[3,.30],[4,.25],[5,.10],[6,.05]],
 arrival:[[1,.25],[2,.40],[3,.20],[4,.15]],
 able:[[2,.30],[3,.28],[4,.25],[5,.17]],
 baker:[[3,.35],[4,.25],[5,.20],[6,.20]],
 demand:[[0,.10],[1,.25],[2,.35],[3,.21],[4,.09]],
 lead:[[1,.60],[2,.30],[3,.10]]
};
export function rng(s){return ()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function sample(u,d){let sum=0;for(const [x,p] of d){sum+=p;if(u<sum)return x}return d.at(-1)[0]}
function avg(xs){return xs.reduce((a,b)=>a+b,0)/xs.length}
export function singleTrial(random,n=200){
 let arr=0,end=0,busy=0;const rows=[];
 for(let i=1;i<=n;i++){const u=random(),v=random(),iat=i===1?0:1+Math.floor(u*8);arr+=iat;const service=sample(v,dist.single);const start=Math.max(arr,end),idle=Math.max(0,start-end);end=start+service;busy+=service;rows.push([i,u,v,iat,arr,service,start,end,start-arr,end-arr,idle]);}
 const wait=avg(rows.map(r=>r[8]));return {rows,wait,util:busy/end,length:rows.reduce((a,r)=>a+r[8],0)/end}
}
export function dualTrial(random,n=200){
 let arr=0,ableEnd=0,bakerEnd=0,ab=0,bb=0;const rows=[];
 for(let i=1;i<=n;i++){const u=random(),a=random(),b=random(),iat=i===1?0:sample(u,dist.arrival);arr+=iat;const ao=ableEnd,bo=bakerEnd;const able=ao<=arr&&bo<=arr||ao<=bo;const server=able?'Able':'Baker',service=sample(able?a:b,able?dist.able:dist.baker),start=Math.max(arr,able?ao:bo),end=start+service;if(able){ableEnd=end;ab+=service}else{bakerEnd=end;bb+=service}rows.push([i,u,a,b,iat,arr,ao,bo,server,service,start,end,start-arr,end-arr,ableEnd,bakerEnd,able?service:0,able?0:service])}
 const horizon=Math.max(ableEnd,bakerEnd);return {rows,wait:avg(rows.map(r=>r[12])),able:ab/horizon,baker:bb/horizon,length:rows.reduce((s,r)=>s+r[12],0)/horizon}
}
export function inventoryTrial(random,M,N,n=25){
 let end=3,pending=8,days=2;let sold=0,demanded=0;const rows=[];
 for(let i=1;i<=n;i++){const u=random(),v=random(),oldPending=pending,oldDays=days,receipt=oldDays<=1?oldPending:0;const opening=end+receipt,demand=sample(u,dist.demand),sales=Math.min(opening,demand),shortage=demand-sales;end=opening-sales;const order= i%N===0&&oldPending-receipt===0?Math.max(0,M-end):0;const lead=order>0?sample(v,dist.lead):0;pending=oldPending-receipt+order;days=order>0?lead:Math.max(0,oldDays-1);sold+=sales;demanded+=demand;rows.push([i,u,v,receipt,opening,demand,sales,end,shortage,oldPending,oldDays,order,lead,pending,days])}
 return {rows,ending:avg(rows.map(r=>r[7])),avgDemand:demanded/n,avgShortage:avg(rows.map(r=>r[8])),fillRate:demanded?sold/demanded:1}
}
export function experiments(){
 const single=Array.from({length:250},(_,i)=>singleTrial(rng(seed+i)));
 const dual=Array.from({length:200},(_,i)=>dualTrial(rng(seed+500+i)));
 const policies=[[10,5],[20,8],[75,15]].map(([M,N])=>{
  const runs=Array.from({length:250},(_,i)=>inventoryTrial(rng(seed+1000+i),M,N));
  return {M,N,ending:avg(runs.map(x=>x.ending)),demand:avg(runs.map(x=>x.avgDemand)),shortage:avg(runs.map(x=>x.avgShortage)),fillRate:avg(runs.map(x=>x.fillRate))}
 });
 return {single,dual,policies,sampleSingle:singleTrial(rng(seed)),sampleDual:dualTrial(rng(seed+500)),sampleInventory:inventoryTrial(rng(seed+1000),10,5)};
}
export async function writeData(root=new URL('../',import.meta.url)){
 const x=experiments(),csv=(headers,rows)=>[headers,...rows].map(r=>r.join(',')).join('\n')+'\n';
 await fs.writeFile(new URL('data/single_replications.csv',root),csv(['run','average_wait_min','utilization','average_queue_length'],x.single.map((r,i)=>[i+1,r.wait,r.util,r.length])));
 await fs.writeFile(new URL('data/dual_replications.csv',root),csv(['run','average_wait_min','able_utilization','baker_utilization','average_queue_length'],x.dual.map((r,i)=>[i+1,r.wait,r.able,r.baker,r.length])));
 await fs.writeFile(new URL('data/inventory_policy_comparison.csv',root),csv(['M','N','average_ending_inventory','average_demand','average_shortage','mean_fill_rate'],x.policies.map(r=>[r.M,r.N,r.ending,r.demand,r.shortage,r.fillRate])));
 return x;
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
 const x=await writeData();
 console.log(JSON.stringify({singleWait:avg(x.single.map(r=>r.wait)),dualWait:avg(x.dual.map(r=>r.wait)),policies:x.policies},null,2));
}
