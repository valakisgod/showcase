import {useState} from 'react';
import type {HelixVisit} from './HelixSchedule';
const slots=['09:00','10:30','12:00','14:00','15:30','17:00'];
const key=(d:Date)=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
export function HelixVisits({fa,visits,name,onCancel,onMove}:{fa:boolean;visits:HelixVisit[];name:(id:string)=>string;onCancel:(id:string)=>void;onMove:(id:string,date:string,time:string)=>void}){
 const t=(en:string,per:string)=>fa?per:en;
 const [expanded,E]=useState('');
 const [mode,M]=useState<'details'|'cancel'|'move'>('details');
 const [date,D]=useState('');
 const [time,T]=useState('');
 const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i+1);return key(d)});
 const fmt=(d:string)=>new Intl.DateTimeFormat(fa?'fa-IR':'en-US',{dateStyle:'long'}).format(new Date(d+'T12:00:00'));
 const sorted=[...visits].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 return <section className="helix-studio helix-visits"><div className="helix-heading"><h3>{t('My visits','نوبت‌های من')}</h3><span>{visits.length}</span></div>
 {!visits.length&&<p>{t('No demo visits yet.','هنوز نوبتی ثبت نشده است.')}</p>}
 {sorted.map(v=>{const open=expanded===v.id;const future=v.date>key(new Date());const free=(s:string)=>!visits.some(x=>x.id!==v.id&&x.doctor===v.doctor&&x.date===date&&x.time===s)&&!(v.date===date&&v.time===s);return <article className="helix-visit" key={v.id}>
 <button type="button" className="helix-visit-head" aria-expanded={open} onClick={()=>{E(open?'':v.id);M('details')}}><span><strong>{name(v.doctor)}</strong><small>{fmt(v.date)} · {v.time}</small></span><span>{future?t('Booked','رزرو شده'):t('Past','گذشته')} {open?'−':'+'}</span></button>
 {open&&<div className="helix-review"><span>{v.kind==='onsite'?t('In person','حضوری'):t('Remote','غیرحضوری')}</span>
 {future&&mode==='details'&&<div className="helix-kinds"><button type="button" onClick={()=>{D(days[0]);T('');M('move')}}>{t('Reschedule','تغییر زمان')}</button><button type="button" onClick={()=>M('cancel')}>{t('Cancel visit','لغو نوبت')}</button></div>}
 {future&&mode==='cancel'&&<><strong>{t('Cancel this demo visit?','این نوبت آزمایشی لغو شود؟')}</strong><button type="button" onClick={()=>{onCancel(v.id);E('')}}>{t('Confirm cancellation','تأیید لغو')}</button><button type="button" onClick={()=>M('details')}>{t('Keep visit','حفظ نوبت')}</button></>}
 {future&&mode==='move'&&<><label>{t('New date','تاریخ جدید')}<select value={date} onChange={e=>{D(e.target.value);T('')}}>{days.map(d=><option key={d} value={d}>{fmt(d)}</option>)}</select></label><div className="helix-slots">{slots.map(s=><button type="button" key={s} disabled={!free(s)} aria-pressed={time===s} onClick={()=>T(s)}>{s}</button>)}</div><button type="button" className="helix-primary" disabled={!days.includes(date)||!time||!free(time)} onClick={()=>{onMove(v.id,date,time);E('')}}>{t('Confirm new time','تأیید زمان جدید')}</button><button type="button" onClick={()=>M('details')}>{t('Back','بازگشت')}</button></>}
 </div>}</article>})}</section>
}
