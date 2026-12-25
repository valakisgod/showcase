import {useState} from 'react';
import {retry,type Mission,type Agent} from './OmnipotentModel';
import {recoveryPlan} from './OmnipotentRecovery';

export default function OmnipotentResilience({mission,onChange,lang}:{mission:Mission;onChange:(m:Mission)=>void;lang:'fa'|'en'}){
 const fa=lang==='fa',t=(en:string,fr:string)=>fa?fr:en;
 const plan=recoveryPlan(mission);
 const [review,setReview]=useState<{mission:Mission;id:Agent}|null>(null);
 const names:Record<Agent,string>={architect:t('Architect','معمار'),researcher:t('Researcher','پژوهشگر'),analyst:t('Analyst','تحلیلگر'),strategist:t('Strategist','استراتژیست'),guardian:t('Guardian','نگهبان'),builder:t('Builder','سازنده'),verifier:t('Verifier','اعتبارسنج'),memory:t('Memory','حافظه')};
 return <section className="omni-panel omni-resilience" dir={fa?'rtl':'ltr'}>
 <h2>{t('Immortal Core','هسته بازیابی')}</h2>
 <p>{t('Manual simulated recovery; no automatic execution.','بازیابی دستی شبیه‌سازی‌شده؛ بدون اجرای خودکار.')}</p>
 <div className="omni-execution-metrics"><span>{t('Failed agents','عامل‌های شکست‌خورده')}: {plan.failures.length}</span><span>{t('Downstream impact','اثر زنجیره‌ای')}: {plan.affected.length}</span><span>{t('Remaining compute','بودجه باقی‌مانده')}: {plan.remaining}</span><span>{t('Estimated retry cost','هزینه برآوردی تلاش مجدد')}: {plan.retryCost}</span></div>
 {!plan.failures.length&&<p role="status">{t('No failed agents','عامل شکست‌خورده‌ای وجود ندارد')}</p>}
 {plan.failures.map(f=><article className="omni-panel" key={f.id}><h3>{names[f.id]}</h3><p>{t('Attempts','تلاش‌ها')}: {f.attempts}/3</p><p>{t('Affected agents','عامل‌های متأثر')}: {f.affected.map(id=>names[id]).join(' / ')||'—'}</p><p>{t('Retry cost','هزینه تلاش مجدد')}: {f.cost}</p>
 <p>{[f.exhausted?t('Attempts exhausted','سقف تلاش‌ها'):null,!f.affordable?t('Insufficient budget','بودجه ناکافی'):null,f.suspended?t('Suspended','تعلیق شده'):null].filter(Boolean).join(' · ')||t('Eligible for review','آماده بررسی')}</p>
 <button type="button" disabled={!f.retryable} onClick={()=>setReview({mission,id:f.id})}>{t('Review recovery','بررسی بازیابی')}</button>
 {review?.mission===mission&&review.id===f.id&&f.retryable&&<div><p>{t('Return this agent to pending? Compute is charged when started, not now.','عامل به حالت انتظار بازگردد؟ هزینه هنگام شروع کسر می‌شود، نه اکنون.')}</p><button type="button" onClick={()=>{onChange(retry(mission,f.id));setReview(null)}}>{t('Confirm','تأیید')}</button><button type="button" onClick={()=>setReview(null)}>{t('Cancel','انصراف')}</button></div>}</article>)}
 </section>;
}
