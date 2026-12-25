import { useState } from 'react';
import { agents, approve, setSuspended, type Agent, type Mission } from './OmnipotentModel';

export default function OmnipotentGovernance({mission,onChange,lang}:{mission:Mission;onChange:(m:Mission)=>void;lang:'fa'|'en'}){
 const fa=lang==='fa';
 const t=(en:string,fr:string)=>fa?fr:en;
 const [override,setOverride]=useState<{mission:Mission;id:Agent;suspend:boolean}|null>(null);
 const [review,setReview]=useState<Mission|null>(null);
 const [rejected,setRejected]=useState<Mission|null>(null);
 const eligible=mission.tasks.analyst.status==='complete'&&mission.tasks.strategist.status==='complete'&&!mission.approved;
 const valid=eligible&&review===mission;
 return <section className="omnipotent-governance" dir={fa?'rtl':'ltr'}>
 <h2>{t('Sovereign Authority','حاکمیت مرکزی')}</h2>
 <p>{t('Simulated mission authorization','مجوز شبیه‌سازی‌شده مأموریت')}</p>
 <p role="status">{mission.approved?t('Authorized','تأیید شده'):rejected===mission?t('Review declined; gate remains closed','درخواست رد شد؛ مسیر بسته است'):eligible?t('Awaiting review','در انتظار بررسی'):t('Prerequisites incomplete','پیش‌نیازها تکمیل نشده‌اند')}</p>
 <table><thead><tr><th>{t('Agent','عامل')}</th><th>{t('Prerequisites','پیش‌نیازها')}</th><th>{t('Authority','اختیار')}</th><th>{t('Control','کنترل')}</th></tr></thead><tbody>{agents.map(a=><tr key={a.id}><td>{a.id.toUpperCase()}</td><td>{a.deps.length?a.deps.join(' / '):'—'}</td><td>{a.id==='guardian'?(mission.approved?t('Granted','مجاز'):t('Approval required','نیازمند تأیید')):t('Dependency gated','مشروط به وابستگی')}</td><td><button type="button" onClick={()=>setOverride({mission,id:a.id,suspend:!mission.suspended?.includes(a.id)})}>{mission.suspended?.includes(a.id)?t('Restore','بازگردانی'):t('Suspend','تعلیق')}</button></td></tr>)}</tbody></table>
 {override?.mission===mission&&<div><p>{override.id.toUpperCase()} — {override.suspend?t('Block new starts? Running tasks are unaffected.','شروع جدید مسدود شود؟ عملیات جاری تغییر نمی‌کند.'):t('Restore normal start rules?','قواعد عادی شروع بازگردند؟')}</p><button type="button" onClick={()=>{onChange(setSuspended(mission,override.id,override.suspend));setOverride(null)}}>{t('Confirm','تأیید')}</button><button type="button" onClick={()=>setOverride(null)}>{t('Cancel','انصراف')}</button></div>}
 <button type="button" disabled={!eligible} onClick={()=>{setReview(mission);setRejected(null)}}>{t('Review request','بررسی درخواست')}</button>
 {valid&&<div><p>{t('Authorize Guardian to proceed under existing dependency and budget rules?','مجوز ادامه فعالیت نگهبان با رعایت وابستگی‌ها و بودجه صادر شود؟')}</p><button type="button" onClick={()=>{onChange(approve(mission));setReview(null)}}>{t('Confirm approval','تأیید مجوز')}</button><button type="button" onClick={()=>{setRejected(mission);setReview(null)}}>{t('Decline','رد درخواست')}</button></div>}
 <h3>{t('Decision ledger','دفتر تصمیمات')}</h3>
 <ol>{mission.events.map((e,i)=>['approve','suspend','restore'].includes(e.action)?<li key={i}>{e.agent.toUpperCase()} — {e.action==='suspend'?t('Suspended','تعلیق شد'):e.action==='restore'?t('Restored','بازگردانی شد'):t('Approved','تأیید شد')}</li>:null)}</ol>
 </section>;
}
