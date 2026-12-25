import {useState} from 'react';
import {allowedTransitions,specialists,type ClinicVisit,type VisitStatus} from './AsclepiusModel';
export function AsclepiusFlow({fa,visits,onChange}:{fa:boolean;visits:ClinicVisit[];onChange:(id:string,next:VisitStatus)=>void}){
 const t=(en:string,per:string)=>fa?per:en;
 const [filter,F]=useState<VisitStatus|'all'>('all');
 const [doctor,D]=useState('all');
 const [confirm,C]=useState('');
 const labels:Record<VisitStatus,string>={scheduled:t('Scheduled','برنامه‌ریزی شده'),waiting:t('Waiting','در انتظار'),active:t('In consultation','در حال مراجعه'),done:t('Completed','تکمیل شده'),cancelled:t('Cancelled','لغو شده')};
 const actions:Record<VisitStatus,string>={scheduled:labels.scheduled,waiting:t('Check in','پذیرش'),active:t('Start visit','شروع مراجعه'),done:t('Complete visit','تکمیل مراجعه'),cancelled:t('Cancel','لغو')};
 const visible=visits.filter(v=>(filter==='all'||v.status===filter)&&(doctor==='all'||v.doctor===doctor)).sort((a,b)=>a.time.localeCompare(b.time));
 return <section className="asc-panel asc-flow"><h3>{t('Patient flow','گردش مراجعه‌کنندگان')}</h3><div className="asc-filters"><label>{t('Status','وضعیت')}<select value={filter} onChange={e=>{F(e.target.value as VisitStatus|'all');C('')}}><option value="all">{t('All','همه')}</option>{(Object.keys(labels) as VisitStatus[]).map(s=><option key={s} value={s}>{labels[s]}</option>)}</select></label><label>{t('Specialist','متخصص')}<select value={doctor} onChange={e=>{D(e.target.value);C('')}}><option value="all">{t('All','همه')}</option>{specialists.map(d=><option key={d.id} value={d.id}>{fa?d.fa:d.en}</option>)}</select></label></div>
 {!visible.length&&<p role="status">{t('No matching visits','مراجعه‌ای یافت نشد')}</p>}
 {visible.map(v=>{const d=specialists.find(x=>x.id===v.doctor);const busy=visits.some(x=>x.doctor===v.doctor&&x.status==='active');return <article className="asc-visit" key={v.id}><div className="asc-visit-head"><div><strong>{v.id} · {v.time}</strong><small>{fa?d?.fa:d?.en}</small></div><span data-status={v.status}>{labels[v.status]}</span></div><div className="asc-actions">{allowedTransitions(v.status).map(s=><button key={s} type="button" disabled={s==='active'&&busy} onClick={()=>{if(s==='cancelled')C(v.id);else{onChange(v.id,s);C('')}}}>{actions[s]}</button>)}</div>{v.status==='waiting'&&busy&&<small>{t('Specialist is occupied','متخصص در حال مراجعه دیگری است')}</small>}{confirm===v.id&&<div className="asc-confirm"><strong>{t('Cancel this demo visit?','این نوبت آزمایشی لغو شود؟')}</strong><button type="button" onClick={()=>{onChange(v.id,'cancelled');C('')}}>{t('Confirm cancellation','تأیید لغو')}</button><button type="button" onClick={()=>C('')}>{t('Keep visit','حفظ نوبت')}</button></div>}</article>})}</section>
}
