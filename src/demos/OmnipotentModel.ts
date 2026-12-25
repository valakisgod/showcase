export const agents=[
{id:'architect',cost:8,deps:[]},
{id:'researcher',cost:12,deps:['architect']},
{id:'analyst',cost:10,deps:['researcher']},
{id:'strategist',cost:10,deps:['architect']},
{id:'guardian',cost:5,deps:['analyst','strategist']},
{id:'builder',cost:20,deps:['guardian']},
{id:'verifier',cost:10,deps:['builder']},
{id:'memory',cost:5,deps:['verifier']}
] as const;
export type Agent=typeof agents[number]['id'];
export type Status='pending'|'running'|'failed'|'complete';
export type Task={status:Status;attempts:number};
export type Mission={budget:number;spent:number;approved:boolean;suspended?:Agent[];tasks:Record<Agent,Task>;events:{agent:Agent;action:string;cost:number}[]};
export function seedMission(budget=100):Mission{if(!Number.isSafeInteger(budget)||budget<0||budget>1000)throw new RangeError('budget');return {budget,spent:0,approved:false,tasks:Object.fromEntries(agents.map(a=>[a.id,{status:'pending',attempts:0}])) as Mission['tasks'],events:[]}}
export type PolicyBlock='unknown'|'suspended'|'status'|'dependency'|'approval'|'budget';
export function policyBlocks(m:Mission,id:Agent):PolicyBlock[]{const a=agents.find(x=>x.id===id);if(!a)return ['unknown'];const blocks:PolicyBlock[]=[];if(m.suspended?.includes(id))blocks.push('suspended');if(m.tasks[id].status!=='pending')blocks.push('status');if(!a.deps.every(d=>m.tasks[d as Agent].status==='complete'))blocks.push('dependency');if(id==='guardian'&&!m.approved)blocks.push('approval');if(m.spent+a.cost>m.budget)blocks.push('budget');return blocks}
export function ready(m:Mission,id:Agent){return policyBlocks(m,id).length===0}
export function approve(m:Mission){if(m.approved||m.tasks.analyst.status!=='complete'||m.tasks.strategist.status!=='complete')return m;return {...m,approved:true,events:[...m.events,{agent:'guardian' as const,action:'approve',cost:0}].slice(-100)}}
export function start(m:Mission,id:Agent):Mission{if(!ready(m,id))return m;const a=agents.find(x=>x.id===id)!;return {...m,spent:m.spent+a.cost,tasks:{...m.tasks,[id]:{status:'running',attempts:m.tasks[id].attempts+1}},events:[...m.events,{agent:id,action:'start',cost:a.cost}].slice(-100)}}
export function settle(m:Mission,id:Agent,success:boolean):Mission{if(m.tasks[id]?.status!=='running')return m;return {...m,tasks:{...m.tasks,[id]:{...m.tasks[id],status:success?'complete':'failed'}},events:[...m.events,{agent:id,action:success?'complete':'fail',cost:0}].slice(-100)}}
export function retry(m:Mission,id:Agent):Mission{if(m.tasks[id]?.status!=='failed'||m.tasks[id].attempts>=3)return m;const a=agents.find(x=>x.id===id)!;if(m.spent+a.cost>m.budget)return m;return {...m,tasks:{...m.tasks,[id]:{...m.tasks[id],status:'pending'}},events:[...m.events,{agent:id,action:'retry',cost:0}].slice(-100)}}
export function metrics(m:Mission){const tasks=Object.values(m.tasks);return {complete:tasks.filter(t=>t.status==='complete').length,running:tasks.filter(t=>t.status==='running').length,failed:tasks.filter(t=>t.status==='failed').length,remaining:m.budget-m.spent,ready:agents.filter(a=>ready(m,a.id)).map(a=>a.id)}}

export function setSuspended(m:Mission,id:Agent,suspended:boolean):Mission{if(!agents.some(a=>a.id===id))return m;const current=m.suspended??[];if(current.includes(id)===suspended)return m;return {...m,suspended:suspended?[...current,id]:current.filter(a=>a!==id),events:[...m.events,{agent:id,action:suspended?'suspend':'restore',cost:0}].slice(-100)}}
