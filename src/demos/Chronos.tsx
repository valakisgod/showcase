import {useState} from 'react';
import './chronos.css';
const services=[{en:'Consultation',fa:'مشاوره تخصصی',minutes:30},{en:'In-person session',fa:'جلسه حضوری',minutes:60},{en:'Online session',fa:'جلسه آنلاین',minutes:45}];
const times=['09:00','10:30','11:30','14:00','15:30','17:00'];
export function Chronos({fa}:{fa:boolean}){
 const [language,setLanguage]=useState<boolean|null>(null),rtl=language??fa;
 const t=(en:string,ps:string)=>rtl?ps:en;
 const [service,S]=useState(0),[day,D]=useState(0),[time,T]=useState('');
 const [bookings,B]=useState<{day:number;time:string;service:number}[]>([]);
 const [notice,N]=useState(false);
 const date=(offset:number)=>{const d=new Date();d.setDate(d.getDate()+offset);return d};
 const format=(offset:number)=>new Intl.DateTimeFormat(rtl?'fa-IR':'en-GB',{weekday:'short',month:'short',day:'numeric'}).format(date(offset));
 const unavailable=(h:string,i:number)=>(day+i)%4===0||bookings.some(b=>b.day===day&&b.time===h);
 const confirm=()=>{const i=times.indexOf(time);if(i<0||unavailable(time,i))return;B(prev=>[...prev,{day,time,service}]);T('');N(true)};
 return <article className="chronos" dir={rtl?'rtl':'ltr'} lang={rtl?'fa':'en'}>
 <header><strong>◷ CHRONOS</strong><button onClick={()=>setLanguage(!rtl)} aria-label={t('Switch to Persian','تغییر زبان به انگلیسی')}>{rtl?'EN':'FA'}</button></header>
 <small>{t('MAKE TIME YOURS','فضایی برای زمان شما')}</small><h2>{t('Your next appointment','نوبت بعدی شما')}</h2><p>{t('Choose your preferred service.','خدمات مورد نظر خود را انتخاب کنید.')}</p>
 <div className="chronos-services">{services.map((s,i)=><button key={s.en} aria-pressed={service===i} onClick={()=>{S(i);N(false)}}><strong>{t(s.en,s.fa)}</strong><span>{s.minutes} {t('min','دقیقه')}</span></button>)}</div>
 <h3>{t('Select date','انتخاب تاریخ')}</h3><div className="chronos-days">{Array.from({length:5},(_,i)=><button key={i} aria-pressed={day===i} onClick={()=>{D(i);T('');N(false)}}>{format(i)}</button>)}</div>
 <h3>{t('Available times','ساعت‌های آزاد')}</h3><div className="chronos-times">{times.map((h,i)=><button key={h} disabled={unavailable(h,i)} aria-pressed={time===h} onClick={()=>{T(h);N(false)}}>{h}</button>)}</div>
 <section className="chronos-summary"><small>{t('Booking summary','خلاصه رزرو')}</small><h3>{format(day)} · {time||'--:--'}</h3><p>{t(services[service].en,services[service].fa)} · {services[service].minutes} {t('min','دقیقه')}</p><button className="chronos-confirm" disabled={!time} onClick={confirm}>{t('Confirm appointment','تأیید نوبت')}</button>{notice&&<p role="status">{t('Demo booking confirmed. No real appointment created.','رزرو آزمایشی موفق بود؛ نوبت واقعی ایجاد نشد.')}</p>}</section>
 {bookings.length>0&&<section><h3>{t('Your demo bookings','رزروهای آزمایشی شما')}</h3>{bookings.map(b=><div className="chronos-booking" key={b.day+'-'+b.time}><span>{format(b.day)} · {b.time} · {t(services[b.service].en,services[b.service].fa)}</span><button onClick={()=>{B(prev=>prev.filter(x=>x!==b));N(false)}}>{t('Cancel','لغو')}</button></div>)}</section>}
 </article>
}
