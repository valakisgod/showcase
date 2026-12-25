import {useState} from 'react';
import {clinicAnalytics,specialists,type ClinicVisit} from './AsclepiusModel';
export function AsclepiusAnalytics({fa,visits}:{fa:boolean;visits:ClinicVisit[]}){
 const [doctor,D]=useState('all');const t=(en:string,per:string)=>fa?per:en;
 const a=clinicAnalytics(visits,doctor);const pct=(n:number|null)=>n===null?'—':n.toLocaleString(fa?'fa-IR':'en-US',{maximumFractionDigits:1})+'%';
 return <section className="asc-panel asc-analytics"><h3>{t('Operational analytics','تحلیل عملیات')}</h3><label>{t('Report scope','دامنه گزارش')}<select value={doctor} onChange={e=>D(e.target.value)}><option value="all">{t('All specialists','همه متخصصان')}</option>{specialists.map(d=><option key={d.id} value={d.id}>{fa?d.fa:d.en}</option>)}</select></label>
 <div className="asc-report-kpis">{[[t('Completion share','سهم تکمیل'),pct(a.completion)],[t('Cancellation share','سهم لغو'),pct(a.cancellation)],[t('Booked capacity','ظرفیت رزروشده'),pct(a.occupancy)]].map(([label,value])=><article key={label}><small>{label}</small><strong>{value}</strong></article>)}</div>
 <small>{t('Completion and cancellation use all recorded visits, including cancellations. Capacity excludes cancellations.','سهم تکمیل و لغو بر اساس همه رکوردها، شامل لغوشده‌ها است. ظرفیت، لغوشده‌ها را حذف می‌کند.')}</small>
 <h4>{t('Booked visits by time','نوبت‌های رزروشده بر اساس ساعت')}</h4>{a.slots.map(s=><div className="asc-bar" key={s.time}><span>{s.time}</span><progress max={doctor==='all'?specialists.length:1} value={s.count} aria-label={s.time}/><strong>{s.count}</strong></div>)}
 <h4>{t('Specialist comparison · entire clinic','مقایسه متخصصان · کل مرکز')}</h4>{specialists.map(d=>{const x=clinicAnalytics(visits,d.id);return <div className="asc-comparison" key={d.id}><strong>{fa?d.fa:d.en}</strong><span>{t('Completed','تکمیل')}: {x.done}/{x.total}</span><span>{t('Cancelled','لغو')}: {x.cancelled}</span><span>{t('Capacity','ظرفیت')}: {pct(x.occupancy)}</span></div>})}
 <small>{t('Single simulated day. These are operational counts, not clinical quality or waiting-time measures.','یک روز فرضی؛ این شاخص‌ها شمارش عملیاتی هستند، نه کیفیت درمان یا مدت انتظار.')}</small></section>
}
