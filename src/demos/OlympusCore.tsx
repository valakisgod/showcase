import type {Region,RegionRecord} from './Olympus';
import type {TrainingPhase} from './OlympusArchitect';
import type {Recovery} from './OlympusRecovery';
import type {Snapshot} from './OlympusEvolution';
export const modules=[['atlas','Body atlas','نقشه بدن'],['nexus','Performance','عملکرد'],['architect','Training plan','برنامه تمرین'],['recovery','Recovery','ریکاوری'],['matrix','Scenarios','سناریوها'],['evolution','History','تاریخچه']] as const;
export type Module=typeof modules[number][0];
export function OlympusCore({fa,data,plan,recovery,history,active,onModule}:{fa:boolean;data:Partial<Record<Region,RegionRecord>>;plan:TrainingPhase[];recovery:Recovery[];history:Snapshot[];active:Module;onModule:(m:Module)=>void}){
 const n=(v:number)=>v.toLocaleString(fa?'fa-IR':'en-US',{maximumFractionDigits:1});
 const volume=Object.values(data).reduce((a,r)=>a+r.sets*r.reps*r.kg,0);
 const weeks=plan.reduce((a,p)=>a+p.weeks,0);
 const sessions=plan.reduce((a,p)=>a+p.weeks*p.sessions.length,0);
 const cards=[{en:'Recorded regions',fa:'نواحی ثبت‌شده',v:n(Object.keys(data).length)+' / 6',m:'atlas'},{en:'Recorded external volume (kg)',fa:'حجم خارجی ثبت‌شده (کیلوگرم)',v:n(volume),m:'nexus'},{en:'Planned weeks / sessions',fa:'هفته / جلسه هدف',v:n(weeks)+' / '+n(sessions),m:'architect'},{en:'Recovery records',fa:'ثبت‌های ریکاوری',v:n(recovery.length),m:'recovery'},{en:'Performance snapshots',fa:'ثبت‌های عملکرد',v:n(history.length),m:'evolution'}] as const;
 return <section className="olympus-panel olympus-core"><small>07 / OLYMPUS CORE</small><h2>{fa?'مرکز فرماندهی':'Command center'}</h2><p>{fa?'داده‌های مشترک این نشست؛ بدون ذخیره دائمی.':'Shared session data; no permanent storage.'}</p><div className="olympus-core-stats">{cards.map(c=><button key={c.m} onClick={()=>onModule(c.m)}><small>{fa?c.fa:c.en}</small><strong>{c.v}</strong></button>)}</div><nav className="olympus-core-nav" aria-label={fa?'ماژول‌های المپوس':'Olympus modules'}>{modules.map(([id,en,per],i)=><button key={id} aria-pressed={active===id} aria-controls={'olympus-module-'+id} onClick={()=>onModule(id)}><small>0{i+1}</small><span>{fa?per:en}</span></button>)}</nav></section>
}
