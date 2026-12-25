import {useState} from 'react';
export type HelixVisit={id:string;doctor:string;date:string;time:string;kind:'onsite'|'remote'};
const slots=['09:00','10:30','12:00','14:00','15:30','17:00'];
function dateKey(d:Date){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function HelixSchedule({fa,doctor,doctorName,visits,onBook}:{fa:boolean;doctor:string;doctorName:string;visits:HelixVisit[];onBook:(v:HelixVisit)=>void}){
 const t=(en:string,per:string)=>fa?per:en;
 const [days]=useState(()=>Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i+1);return d}));
 const [day,setDay]=useState(dateKey(days[0]));
 const [time,setTime]=useState('');
 const [kind,setKind]=useState<HelixVisit['kind']>('onsite');
 const [review,setReview]=useState(false);
 const [notice,setNotice]=useState(false);
 const occupied=(s:string)=>visits.some(v=>v.doctor===doctor&&v.date===day&&v.time===s);
 const valid=!!time&&day>dateKey(new Date())&&!occupied(time);
 const fmt=(d:Date,options:Intl.DateTimeFormatOptions)=>new Intl.DateTimeFormat(fa?'fa-IR':'en-US',options).format(d);
 const chosen=days.find(d=>dateKey(d)===day)!;
 function confirm(){if(!valid||!review)return;onBook({id:[doctor,day,time].join('/'),doctor,date:day,time,kind});setTime('');setReview(false);setNotice(true)}
 return <section className="helix-studio" aria-label={t('Appointment studio','استودیوی نوبت‌دهی')}>
 <div className="helix-heading"><h3>{t('Appointment studio','استودیوی نوبت‌دهی')}</h3><span>{(day>dateKey(new Date())?slots.filter(s=>!occupied(s)).length:0)} {t('open','آزاد')}</span></div>
 <p>{doctorName}</p>
 <div className="helix-days">{days.map(d=><button type="button" key={dateKey(d)} aria-pressed={day===dateKey(d)} disabled={dateKey(d)<=dateKey(new Date())} onClick={()=>{setDay(dateKey(d));setTime('');setReview(false);setNotice(false)}}><small>{fmt(d,{weekday:'short'})}</small><strong>{fmt(d,{day:'numeric'})}</strong><small>{fmt(d,{month:'short'})}</small></button>)}</div>
 <div className="helix-slots">{slots.map(s=><button type="button" key={s} disabled={occupied(s)||day<=dateKey(new Date())} aria-pressed={time===s} onClick={()=>{setTime(s);setReview(false);setNotice(false)}}>{s}</button>)}</div>
 <div className="helix-kinds">{(['onsite','remote'] as const).map(k=><button type="button" key={k} aria-pressed={kind===k} onClick={()=>{setKind(k);setReview(false)}}>{k==='onsite'?t('In person','حضوری'):t('Remote consultation','مشاوره غیرحضوری')}</button>)}</div>
 {review&&valid?<div className="helix-review"><strong>{t('Review appointment','مرور نوبت')}</strong><span>{doctorName} · {fmt(chosen,{dateStyle:'long'})} · {time}</span><span>{kind==='onsite'?t('In person','حضوری'):t('Remote consultation','مشاوره غیرحضوری')}</span><button type="button" className="helix-primary" onClick={confirm}>{t('Confirm demo visit','تأیید نوبت آزمایشی')}</button><button type="button" onClick={()=>setReview(false)}>{t('Edit selection','ویرایش انتخاب')}</button></div>:<button type="button" className="helix-primary" disabled={!valid} onClick={()=>setReview(true)}>{t('Review visit','مرور نوبت')}</button>}
 <small role="status">{notice?t('Demo appointment recorded.','نوبت آزمایشی ثبت شد.'):''}</small>
 </section>
}
