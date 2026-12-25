import { agents, type Agent, type Mission } from './OmnipotentModel';

export function downstream(id:Agent):Agent[]{
 const affected=new Set<Agent>();
 const visit=(source:Agent)=>{for(const a of agents){if(a.id!==id&&!affected.has(a.id)&&(a.deps as readonly Agent[]).includes(source)){affected.add(a.id);visit(a.id)}}};
 visit(id);
 return agents.filter(a=>affected.has(a.id)).map(a=>a.id);
}
export function recoveryPlan(m:Mission){
 const remaining=m.budget-m.spent;
 const failures=agents.filter(a=>m.tasks[a.id].status==='failed').map(a=>{
 const attempts=m.tasks[a.id].attempts;
 const affected=downstream(a.id).filter(id=>m.tasks[id].status!=='complete');
 const suspended=!!m.suspended?.includes(a.id);
 return {id:a.id,attempts,affected,cost:a.cost,suspended,exhausted:attempts>=3,affordable:remaining>=a.cost,retryable:attempts<3&&remaining>=a.cost&&!suspended};
 });
 const affected=agents.filter(a=>failures.some(f=>f.affected.includes(a.id))).map(a=>a.id);
 const retryCost=failures.reduce((sum,f)=>sum+f.cost,0);
 return {failures,affected,remaining,retryCost,allAffordable:retryCost<=remaining,allRetryable:failures.every(f=>f.retryable)&&retryCost<=remaining};
}
