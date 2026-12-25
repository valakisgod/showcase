import {agents,metrics,policyBlocks,type Mission,type Agent,type PolicyBlock} from './OmnipotentModel';
import {agentNames} from './OmnipotentNexus';
export function diagnose(m:Mission){
 const remainingCost=agents.reduce((sum,a)=>sum+(m.tasks[a.id].status==='complete'||m.tasks[a.id].status==='running'?0:a.cost),0);
 const extraAttemptCost=agents.reduce((sum,a)=>sum+Math.max(0,m.tasks[a.id].attempts-1)*a.cost,0);
 const exhausted=agents.filter(a=>m.tasks[a.id].status==='failed'&&m.tasks[a.id].attempts>=3).map(a=>a.id);
 const rows=agents.filter(a=>m.tasks[a.id].status==='pending').map(a=>({id:a.id,blocks:policyBlocks(m,a.id),waitingOn:a.deps.filter(d=>m.tasks[d as Agent].status!=='complete') as readonly Agent[]}));
 return {remainingCost,extraAttemptCost,exhausted,rows,headroom:m.budget-m.spent-remainingCost};
}
export function OmnipotentObservatory({mission,fa}:{mission:Mission;fa:boolean}){
 const t=(en:string,fr:string)=>fa?fr:en,d=diagnose(mission),m=metrics(mission);
 const names:Record<PolicyBlock,string>={unknown:t('Unknown','ناشناخته'),suspended:t('Suspended','تعلیق'),status:t('Status','وضعیت'),dependency:t('Dependency','پیش‌نیاز'),approval:t('Approval','مجوز'),budget:t('Budget','بودجه')};
 return <article className="omni-panel"><h3>{t('Observatory','رصدخانه')}</h3><dl>
 <dt>{t('Minimum remaining compute','حداقل پردازش باقی‌مانده')}</dt><dd>{d.remainingCost}</dd>
 <dt>{t('Compute headroom','مازاد بودجه')}</dt><dd>{d.headroom}</dd>
 <dt>{t('Additional attempt cost','هزینه تلاش‌های اضافه')}</dt><dd>{d.extraAttemptCost}</dd>
 <dt>{t('Ready agents','عامل‌های آماده')}</dt><dd>{m.ready.length}</dd></dl>
 <p>{d.exhausted.length?t('Retry limit reached; completion blocked.','سقف تلاش مجدد پر شده؛ تکمیل مسدود است.'):d.headroom<0?t('Insufficient compute.','بودجه ناکافی است.'):t('Compute estimate sufficient, subject to dependencies and approval.','برآورد بودجه کافی است؛ مشروط به پیش‌نیازها و مجوز.')}</p>
 {d.exhausted.map(id=><p key={id}>{agentNames[id][fa?1:0]}</p>)}
 {d.rows.map(r=><div key={r.id}><strong>{agentNames[r.id][fa?1:0]}</strong><p>{r.blocks.length?r.blocks.map(b=>names[b]).join(' · '):t('Ready','آماده')}</p>{r.waitingOn.length>0&&<small>{t('Waiting for','منتظر')} {r.waitingOn.map(id=>agentNames[id][fa?1:0]).join(' · ')}</small>}</div>)}
 <small>{t('Estimate assumes running tasks succeed and no further failures.','برآورد با فرض موفقیت وظایف فعال و نبود شکست جدید است.')}</small></article>
}
