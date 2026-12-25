import {useState} from 'react';
import './helix.css';
import {HelixSchedule,type HelixVisit} from './HelixSchedule';
import {HelixVisits} from './HelixVisits';
const doctors=[
 {id:'morgan',en:'Dr. Morgan',fa:'دکتر مورگان',specialty:'Cardiology',specialtyFa:'قلب و عروق',initial:'M'},
 {id:'ellis',en:'Dr. Ellis',fa:'دکتر الیس',specialty:'Dermatology',specialtyFa:'پوست',initial:'E'},
 {id:'carter',en:'Dr. Carter',fa:'دکتر کارتر',specialty:'General medicine',specialtyFa:'پزشکی عمومی',initial:'C'}
];
export function Helix({fa}:{fa:boolean}){
 const [selected,setSelected]=useState('morgan');
 const [query,setQuery]=useState('');
 const [view,setView]=useState<'discover'|'schedule'|'visits'>('discover');
 const [visits,setVisits]=useState<HelixVisit[]>([]);
 const t=(en:string,per:string)=>fa?per:en;
 const doctor=doctors.find(d=>d.id===selected)!;
 const visible=doctors.filter(d=>[d.en,d.fa,d.specialty,d.specialtyFa].some(v=>v.toLowerCase().includes(query.trim().toLowerCase())));
 return <section className="helix" dir={fa?'rtl':'ltr'}>
 <header className="helix-brand"><span className="helix-mark" aria-hidden="true">H</span><div><strong>H E L I X</strong><small>PRIVATE HEALTH STUDIO</small></div></header>
 <div className="helix-hero"><div><small>CARE, REIMAGINED.</small><h2>{t('A better way to experience care.','تجربه‌ای متفاوت از مراجعه به کلینیک')}</h2><p>{t('Explore our fictional specialist directory.','متخصصان نمونه را بررسی کنید.')}</p></div><svg viewBox="0 0 220 140" aria-hidden="true">{Array.from({length:12},(_,i)=><ellipse key={i} cx="110" cy="70" rx={95-i*4} ry={45-i*2} transform={'rotate('+i*15+' 110 70)'} fill="none" stroke="#b3d6c1" opacity=".35"/>)}<circle cx="110" cy="70" r="20" fill="#d3ebc6"/><path d="M100 70h20M110 60v20" stroke="#174c45" strokeWidth="4" strokeLinecap="round"/></svg></div>
 <nav className="helix-nav" aria-label={t('Patient navigation','ناوبری مراجعه‌کننده')}>{(['discover','schedule','visits'] as const).map(v=><button type="button" key={v} aria-pressed={view===v} onClick={()=>setView(v)}>{v==='discover'?t('Specialists','متخصصان'):v==='schedule'?t('Schedule','نوبت‌دهی'):t('My visits','نوبت‌های من')}{v==='visits'&&<small>{visits.length}</small>}</button>)}</nav>
 <div className="helix-panel" hidden={view!=='discover'}>
 <div className="helix-heading"><h3>{t('Specialists','متخصصان')}</h3><span>{visible.length}</span></div>
 <input className="helix-search" type="search" aria-label={t('Search specialists','جستجوی متخصصان')} placeholder={t('Name or specialty','نام یا تخصص')} value={query} onChange={e=>setQuery(e.target.value)}/>
 <div className="helix-doctors">{visible.map(d=><button type="button" key={d.id} aria-pressed={selected===d.id} onClick={()=>setSelected(d.id)}><span className="helix-avatar">{d.initial}</span><span><strong>{fa?d.fa:d.en}</strong><small>{fa?d.specialtyFa:d.specialty}</small></span><span aria-hidden="true">{selected===d.id?'✓':'○'}</span></button>)}</div>
 {!visible.length&&<p role="status">{t('No matching specialists.','متخصصی یافت نشد.')}</p>}
 <div className="helix-selection" aria-live="polite"><small>{t('Selected specialist','متخصص انتخاب‌شده')}</small><strong>{fa?doctor.fa:doctor.en}</strong><span>{fa?doctor.specialtyFa:doctor.specialty}</span></div>
 <button type="button" className="helix-next" onClick={()=>setView('schedule')}>{t('Choose visit time','انتخاب زمان مراجعه')} <span aria-hidden="true">{fa?'←':'→'}</span></button></div>
 <div className="helix-panel" hidden={view!=='schedule'}><HelixSchedule key={selected} fa={fa} doctor={selected} doctorName={fa?doctor.fa:doctor.en} visits={visits} onBook={v=>setVisits(prev=>prev.some(x=>x.id===v.id)?prev:[...prev,v])}/>
 </div><div className="helix-panel" hidden={view!=='visits'}><HelixVisits fa={fa} visits={visits} name={id=>{const d=doctors.find(x=>x.id===id);return d?(fa?d.fa:d.en):id}} onCancel={id=>setVisits(prev=>prev.filter(v=>v.id!==id))} onMove={(id,date,time)=>setVisits(prev=>{const v=prev.find(x=>x.id===id);if(!v||prev.some(x=>x.id!==id&&x.doctor===v.doctor&&x.date===date&&x.time===time))return prev;return prev.map(x=>x.id===id?{...x,date,time,id:[x.doctor,date,time].join('/')}:x)})}/>
 </div><footer>{t('Fictional demonstration • No medical advice or real booking','نمونه فرضی • بدون توصیه پزشکی یا رزرو واقعی')}</footer>
 </section>;
}
