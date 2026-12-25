import {useState} from 'react';
import {clinicMetrics,seedVisits,specialists,transitionVisit,bookSlot} from './AsclepiusModel';
import './asclepius.css';
import {AsclepiusAnalytics} from './AsclepiusAnalytics';
import {AsclepiusMatrix} from './AsclepiusMatrix';
import {AsclepiusFlow} from './AsclepiusFlow';
export function Asclepius({fa}:{fa:boolean}){
 const [visits,setVisits]=useState(seedVisits);
 const t=(en:string,per:string)=>fa?per:en;
 const m=clinicMetrics(visits);
 const metrics=[{label:t('Waiting','در انتظار'),value:m.waiting,tone:'amber'},{label:t('In consultation','در حال مراجعه'),value:m.active,tone:'cyan'},{label:t('Completed','تکمیل شده'),value:m.done,tone:'green'},{label:t('Scheduled','برنامه‌ریزی شده'),value:m.scheduled,tone:'cyan'}];
 const num=(n:number)=>n.toLocaleString(fa?'fa-IR':'en-US',{maximumFractionDigits:1});
 return <section className="asclepius" dir={fa?'rtl':'ltr'}>
 <header className="asc-brand"><span aria-hidden="true">✚</span><div><strong>ASCLEPIUS</strong><small>CLINICAL OPERATIONS</small></div></header>
 <div className="asc-hero"><div><small>OPERATIONAL INTELLIGENCE</small><h2>{t('Every visit. One clear view.','هر مراجعه، در یک نمای روشن')}</h2><p>{t('Single-clinic operations · Synthetic data','عملیات یک کلینیک · داده‌های فرضی')}</p></div><svg viewBox="0 0 240 120" aria-hidden="true">{Array.from({length:7},(_,i)=><path key={'h'+i} d={'M0 '+i*20+'H240'} stroke="#294253"/>)}{Array.from({length:13},(_,i)=><path key={'v'+i} d={'M'+i*20+' 0V120'} stroke="#294253"/>)}<path d="M0 65H55L70 40L88 92L110 18L132 65H240" stroke="#8ad9e3" strokeWidth="2" fill="none"/></svg></div>
 <div className="asc-metrics">{metrics.map(k=><article key={k.tone+k.label} data-tone={k.tone}><small>{k.label}</small><strong>{num(k.value)}</strong></article>)}</div>
 <section className="asc-panel"><h3>{t('Booked capacity','ظرفیت رزروشده')}</h3><strong>{num(m.booked)} / {num(m.capacity)} · {num(m.utilization)}%</strong><progress value={m.booked} max={m.capacity} aria-label={t('Booked capacity','ظرفیت رزروشده')}/><small>{t('All non-cancelled visits / fixed daily slots','همه نوبت‌های لغونشده / ظرفیت ثابت روزانه')}</small></section>
 <section className="asc-panel"><h3>{t('Specialist overview','نمای متخصصان')}</h3>{specialists.map(d=>{const n=visits.filter(v=>v.doctor===d.id&&v.status!=='cancelled').length;return <div className="asc-specialist" key={d.id}><div><strong>{fa?d.fa:d.en}</strong><small>{fa?d.faDept:d.enDept}</small></div><span>{num(n)} {t('visits','نوبت')}</span></div>})}</section>
 <AsclepiusFlow fa={fa} visits={visits} onChange={(id,next)=>setVisits(prev=>transitionVisit(prev,id,next))}/>
 <AsclepiusMatrix fa={fa} visits={visits} onBook={(doctor,time)=>setVisits(prev=>bookSlot(prev,doctor,time))}/>
 <AsclepiusAnalytics fa={fa} visits={visits}/>
 <footer>{t('Fictional operational demo · No patient records or clinical decisions','نمونه عملیاتی فرضی · بدون پرونده بیمار یا تصمیم بالینی')}</footer></section>
}
