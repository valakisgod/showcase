import type {Week} from './Apex';
import type {Actual} from './ApexActual';
import type {LoadEntry} from './ApexLoad';
export const modules=[['plan','Cycle','چرخه'],['actual','Execution','عملکرد'],['load','Load','بار تمرینی'],['calendar','Calendar','تقویم'],['scenario','Scenarios','سناریو']] as const;
export type Module=typeof modules[number][0];
export function ApexCommand({fa,weeks,selected,actual,records,active,onSelect,onModule}:{fa:boolean;weeks:Week[];selected:number;actual:Record<number,Actual>;records:Record<number,Record<number,LoadEntry>>;active:Module;onSelect:(id:number)=>void;onModule:(m:Module)=>void}){
 const n=(v:number)=>v.toLocaleString(fa?'fa-IR':'en-US',{maximumFractionDigits:1});
 const logged=weeks.filter(w=>actual[w.id]!==undefined),planned=logged.reduce((a,w)=>a+w.sets,0),done=logged.reduce((a,w)=>a+actual[w.id].sets,0);
 const entries=logged.flatMap(w=>Object.entries(records[w.id]||{}).filter(([i])=>Number(i)<actual[w.id].sessions).map(([,e])=>e)),count=logged.reduce((a,w)=>a+actual[w.id].sessions,0);
 const stats=[{label:fa?'ست برنامه کل':'Cycle planned sets',value:n(weeks.reduce((a,w)=>a+w.sets,0))},{label:fa?'هفته‌های دارای ثبت':'Recorded weeks',value:n(logged.length)+' / '+n(weeks.length)},{label:fa?'تحقق ست در هفته‌های ثبت‌شده':'Recorded-week set completion',value:planned?n(done/planned*100)+'%':'—'},{label:fa?'بار ثبت‌شده (AU)':'Recorded load (AU)',value:entries.length?n(entries.reduce((a,e)=>a+e.minutes*e.rpe,0)):'—'}];
 return <section className="apex-panel apex-command"><small>06 / ELITE COMMAND CENTER</small><h2>{fa?'مرکز فرماندهی':'Command center'}</h2><div className="apex-command-stats">{stats.map(s=><article key={s.label}><small>{s.label}</small><strong>{s.value}</strong></article>)}</div><p>{fa?'پوشش ثبت بار جلسات':'Session load coverage'}: {n(entries.length)} / {n(count)}</p><label className="apex-date">{fa?'هفته فعال':'Active week'}<select value={selected} onChange={e=>onSelect(Number(e.target.value))}>{weeks.map((w,i)=><option key={w.id} value={w.id}>{fa?'هفته':'Week'} {n(i+1)}</option>)}</select></label><nav className="apex-module-nav" aria-label={fa?'ماژول‌های تمرین':'Training modules'}>{modules.map(([id,en,per],i)=><button key={id} aria-pressed={active===id} aria-controls={'apex-module-'+id} onClick={()=>onModule(id)}><small>0{i+1}</small><span>{fa?per:en}</span></button>)}</nav></section>
}
