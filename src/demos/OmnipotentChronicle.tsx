import {useState} from 'react';
import {agents,type Agent,type Mission} from './OmnipotentModel';

export default function OmnipotentChronicle({mission,lang}:{mission:Mission;lang:'fa'|'en'}){
 const fa=lang==='fa',t=(en:string,fr:string)=>fa?fr:en;
 const [filter,setFilter]=useState<Agent|'all'>('all');
 const [cursor,setCursor]=useState<number|null>(null);
 const events=mission.events;
 const count=Math.min(cursor??events.length,events.length);
 const prefix=events.slice(0,count);
 const visible=prefix.map((event,index)=>({event,index})).filter(({event})=>filter==='all'||event.agent===filter);
 const retainedCost=events.reduce((sum,e)=>sum+e.cost,0);
 const cost=mission.spent-retainedCost+prefix.reduce((sum,e)=>sum+e.cost,0);
 const names:Record<Agent,string>={architect:t('Architect','معمار'),researcher:t('Researcher','پژوهشگر'),analyst:t('Analyst','تحلیلگر'),strategist:t('Strategist','استراتژیست'),guardian:t('Guardian','نگهبان'),builder:t('Builder','سازنده'),verifier:t('Verifier','اعتبارسنج'),memory:t('Memory','حافظه')};
 const actions:Record<string,string>={start:t('Started','شروع'),complete:t('Completed','تکمیل'),fail:t('Failed','شکست'),retry:t('Retry queued','تلاش مجدد'),approve:t('Approved','تأیید'),suspend:t('Suspended','تعلیق'),restore:t('Restored','بازگردانی')};
 return <section className="omni-panel omni-chronicle" dir={fa?'rtl':'ltr'}>
 <h2>{t('Eternal Record','تاریخچه مأموریت')}</h2>
 <p>{t('Read-only replay of the retained event window (up to 100 events). Not a full state restore.','بازپخش فقط‌خواندنی حداکثر ۱۰۰ رویداد اخیر؛ بدون بازگردانی کامل وضعیت.')}</p>
 <div className="omni-execution-metrics"><span>{t('Event cursor','موقعیت رویداد')}: {count}/{events.length}</span><span>{t('Compute spent at cursor','بودجه مصرفی در این نقطه')}: {cost}</span></div>
 <label>{t('Agent filter','فیلتر عامل')}<select value={filter} onChange={e=>setFilter(e.target.value as Agent|'all')}><option value="all">{t('All agents','همه عامل‌ها')}</option>{agents.map(a=><option key={a.id} value={a.id}>{names[a.id]}</option>)}</select></label>
 <label>{t('Replay position','موقعیت بازپخش')}<input type="range" min="0" max={events.length} value={count} disabled={!events.length} onChange={e=>setCursor(Number(e.target.value))}/></label>
 <div className="omni-actions"><button type="button" disabled={count===0} onClick={()=>setCursor(count-1)}>{t('Previous','قبلی')}</button><button type="button" disabled={count===events.length} onClick={()=>setCursor(count+1)}>{t('Next','بعدی')}</button><button type="button" onClick={()=>setCursor(null)}>{t('Follow live','دنبال کردن زنده')}</button></div>
 <ol className="omni-chronicle-list">{visible.map(({event,index})=><li key={index} data-action={event.action}><strong>{index+1}. {names[event.agent]}</strong><span>{actions[event.action]??event.action}</span><small>{t('Compute cost','هزینه پردازش')}: {event.cost}</small></li>)}</ol>
 {!visible.length&&<p role="status">{t('No matching events at this position','رویداد منطبق در این نقطه وجود ندارد')}</p>}
 </section>;
}
