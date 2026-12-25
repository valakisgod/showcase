import {useState} from 'react';
import './cortex.css';
const modes=['plan','analyze','organize'] as const;
type Mode=typeof modes[number];
type Request={id:number;prompt:string;mode:Mode;done:boolean[]};
const templates={plan:[['Define objectives','تعریف هدف و نیازمندی‌ها'],['Break down the work','تقسیم کار به مراحل کوچک'],['Review results','بازبینی نتیجه']],analyze:[['Collect information','جمع‌آوری اطلاعات'],['Identify patterns','شناسایی الگوها'],['Summarize findings','جمع‌بندی یافته‌ها']],organize:[['Set priorities','تعیین اولویت‌ها'],['Organize tasks','مرتب‌سازی وظایف'],['Review progress','بررسی پیشرفت']]};
export function Cortex({fa}:{fa:boolean}){
 const [language,L]=useState<boolean|null>(null),rtl=language??fa,t=(en:string,ps:string)=>rtl?ps:en;
 const [mode,M]=useState<Mode>('plan'),[prompt,P]=useState(''),[requests,R]=useState<Request[]>([]),[active,A]=useState<number|null>(null);
 const current=requests.find(r=>r.id===active);
 const labels={plan:t('Plan','برنامه‌ریزی'),analyze:t('Analyze','تحلیل'),organize:t('Organize','مدیریت')};
 function start(){const clean=prompt.trim();if(!clean)return;const id=(requests[0]?.id??0)+1;R(old=>[{id,prompt:clean,mode,done:[false,false,false]},...old].slice(0,20));A(id);P('')}
 function toggle(index:number){R(old=>old.map(r=>r.id===active?{...r,done:r.done.map((v,i)=>i===index?!v:v)}:r))}
 return <article className="cortex" dir={rtl?'rtl':'ltr'} lang={rtl?'fa':'en'}>
 <header><svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#222c4c" stroke="#6677b5"/><path d="M22 8L35 16V28L22 36L9 28V16Z M9 16L35 28 M35 16L9 28 M22 8V36" stroke="#9cbbff" fill="none"/><circle cx="22" cy="22" r="4" fill="#c2b5ff"/></svg><div><strong>CORTEX</strong><small>INTELLIGENT WORKSPACE</small></div><button onClick={()=>L(!rtl)} aria-label={t('Switch language','تغییر زبان')}>{rtl?'EN':'FA'}</button></header>
 <small className="cx-status">● {t('SIMULATION ONLINE','محیط شبیه‌سازی فعال')}</small><h2>{t('What shall we build today?','امروز چی بسازیم؟')}</h2>
 <div className="cx-modes">{modes.map(m=><button key={m} aria-pressed={mode===m} onClick={()=>M(m)}>{labels[m]}</button>)}</div>
 <form onSubmit={e=>{e.preventDefault();start()}} className="cx-panel"><label>{t('Your objective','هدف شما')}<textarea rows={3} maxLength={500} value={prompt} onChange={e=>P(e.target.value)} placeholder={t('Describe your objective…','هدفت رو توضیح بده…')}/></label><div className="cx-line"><small>{prompt.length}/500 · {t('Local template engine','موتور الگوی محلی')}</small><button disabled={!prompt.trim()} type="submit">{t('Start','شروع')} ✦</button></div></form>
 {current&&<section className="cx-panel"><div className="cx-line"><h3>{t('Suggested workflow template','الگوی پیشنهادی عملیات')}</h3><small>{labels[current.mode]}</small></div><p className="cx-prompt">{current.prompt}</p>{templates[current.mode].map((task,i)=><label className="cx-task" key={i}><input type="checkbox" checked={current.done[i]} onChange={()=>toggle(i)}/><span className={current.done[i]?'cx-done':''}>{task[rtl?1:0]}</span></label>)}<progress value={current.done.filter(Boolean).length} max={3}/><small role="status">{current.done.filter(Boolean).length}/3 {t('steps completed','مرحله تکمیل شده')}</small></section>}
 <section className="cx-panel"><h3>{t('Request history','تاریخچه درخواست‌ها')}</h3>{!requests.length&&<p>{t('No requests yet','هنوز درخواستی ثبت نشده')}</p>}<div className="cx-history">{requests.map(r=><button key={r.id} aria-pressed={active===r.id} onClick={()=>A(r.id)}><span>{r.prompt}</span><small>{labels[r.mode]} · {r.done.filter(Boolean).length}/3</small></button>)}</div>{requests.length>0&&<button onClick={()=>{R([]);A(null)}}>{t('Clear demo history','پاک کردن تاریخچه آزمایشی')}</button>}</section>
 <small>{t('Simulation only. No AI service or external actions.','صرفاً شبیه‌سازی؛ بدون سرویس هوش مصنوعی یا عملیات خارجی.')}</small></article>
}
