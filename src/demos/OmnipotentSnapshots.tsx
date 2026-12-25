import {useState} from 'react';
import {metrics,type Mission} from './OmnipotentModel';
export function copyMission(m:Mission):Mission{return {...m,tasks:Object.fromEntries(Object.entries(m.tasks).map(([id,t])=>[id,{...t}])) as Mission['tasks'],events:m.events.map(e=>({...e})),suspended:[...(m.suspended??[])]}}
export type Checkpoint={id:number;engine:Mission};
export function OmnipotentSnapshots({mission,points,onCapture,onRestore,fa}:{mission:Mission;points:Checkpoint[];onCapture:()=>void;onRestore:(expected:Mission,next:Mission)=>void;fa:boolean}){
 const t=(en:string,fr:string)=>fa?fr:en;
 const [selected,S]=useState<number|null>(null),[review,R]=useState<{engine:Mission;id:number}|null>(null);
 const point=points.find(p=>p.id===selected),live=metrics(mission),saved=point?metrics(point.engine):null;
 return <article className="omni-panel"><h3>{t('Time machine','ماشین زمان')}</h3><p>{t('Session-only mission checkpoints','نقاط ذخیره موقت مأموریت')}</p>
 <button disabled={points.length>=5} onClick={onCapture}>{t('Capture checkpoint','ثبت نقطه ذخیره')} ({points.length}/5)</button>
 {points.map(p=><button key={p.id} aria-pressed={selected===p.id} onClick={()=>{S(p.id);R(null)}}>{t('Checkpoint','نقطه ذخیره')} {p.id}</button>)}
 {point&&saved&&<><table><thead><tr><th>{t('Metric','شاخص')}</th><th>{t('Saved','ذخیره‌شده')}</th><th>{t('Live','زنده')}</th></tr></thead><tbody>{(['complete','running','failed','remaining'] as const).map((k,i)=><tr key={k}><th>{[t('Complete','تکمیل'),t('Running','فعال'),t('Failed','شکست'),t('Compute','بودجه')][i]}</th><td>{saved[k]}</td><td>{live[k]}</td></tr>)}</tbody></table>
 {review?.engine===mission&&review.id===point.id?<><p>{t('Restore replaces the current simulated mission state and history.','بازیابی جایگزین وضعیت و تاریخچه فعلی مأموریت شبیه‌سازی‌شده می‌شود.')}</p><button onClick={()=>{onRestore(mission,copyMission(point.engine));R(null)}}>{t('Confirm restore','تأیید بازیابی')}</button><button onClick={()=>R(null)}>{t('Cancel','انصراف')}</button></>:<button onClick={()=>R({engine:mission,id:point.id})}>{t('Review restore','بازبینی بازیابی')}</button>}</>}
 </article>
}
