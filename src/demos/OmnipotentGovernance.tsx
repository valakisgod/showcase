import { useState } from 'react';
import { agents, approve, type Mission } from './OmnipotentModel';

export default function OmnipotentGovernance({mission,onChange,lang}:{mission:Mission;onChange:(m:Mission)=>void;lang:'fa'|'en'}){
 const fa=lang==='fa';
 const t=(en:string,fr:string)=>fa?fr:en;
 const [review,setReview]=useState<Mission|null>(null);
 const [rejected,setRejected]=useState<Mission|null>(null);
 const eligible=mission.tasks.analyst.status==='complete'&&mission.tasks.strategist.status==='complete'&&!mission.approved;
 const valid=eligible&&review===mission;
 return <section className="omnipotent-governance" dir={fa?'rtl':'ltr'}>
 <h2>{t('Sovereign Authority','حاکمیت مرکزی')}</h2>
 <p>{t('Simulated mission authorization','مجوز شبیه‌سازی‌شده مأموریت')}</p>
 <p role="status">{mission.approved?t('Authorized','تأیید شده'):rejected===mission?t('Review declined; gate remains closed','درخواست رد شد؛ مسیر بسته است'):eligible?t('Awaiting review','در انتظار بررسی'):t('Prerequisites incomplete','پیش‌نیازها تکمیل نشده‌اند')}</p>
 <table><thead><tr><th>{t('Agent','عامل')}</th><th>{t('Prerequisites','پیش‌نیازها')}</th><th>{t('Authority','اختیار')}</th></tr></thead><tbody>{agents.map(a=><tr key={a.id}><td>{a.id.toUpperCase()}</td><td>{a.deps.length?a.deps.join(' / '):'—'}</td><td>{a.id==='guardian'?(mission.approved?t('Granted','مجاز'):t('Approval required','نیازمند تأیید')):t('Dependency gated','مشروط به وابستگی')}</td></tr>)}</tbody></table>
 <button type="button" disabled={!eligible} onClick={()=>{setReview(mission);setRejected(null)}}>{t('Review request','بررسی درخواست')}</button>
 {valid&&<div><p>{t('Authorize Guardian to proceed under existing dependency and budget rules?','مجوز ادامه فعالیت نگهبان با رعایت وابستگی‌ها و بودجه صادر شود؟')}</p><button type="button" onClick={()=>{onChange(approve(mission));setReview(null)}}>{t('Confirm approval','تأیید مجوز')}</button><button type="button" onClick={()=>{setRejected(mission);setReview(null)}}>{t('Decline','رد درخواست')}</button></div>}
 <h3>{t('Recorded approvals','مجوزهای ثبت‌شده')}</h3>
 <ol>{mission.events.map((e,i)=>e.action==='approve'?<li key={i}>{e.agent.toUpperCase()} — {t('Approved','تأیید شد')}</li>:null)}</ol>
 </section>;
}
