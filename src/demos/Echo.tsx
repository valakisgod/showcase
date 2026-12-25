import {useState,useRef} from 'react';
import './echo.css';
const projects=[{name:'AFTERIMAGE',en:'Visual identity inspired by motion and reflection.',fa:'هویت بصری با الهام از حرکت و بازتاب.'},{name:'FRAGMENTS',en:'Experimental geometric composition.',fa:'ترکیب هندسه و طراحی تجربی.'},{name:'NO SIGNAL',en:'Digital design inspired by signal distortion.',fa:'طراحی دیجیتال با الهام از اختلال سیگنال.'}];
export function Echo({fa}:{fa:boolean}){
 const [lang,L]=useState<boolean|null>(null),rtl=lang??fa,t=(en:string,ps:string)=>rtl?ps:en;
 const [active,A]=useState(0),[name,N]=useState(''),[message,M]=useState(''),[sent,S]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const categories=rtl?['هویت بصری','هنری','دیجیتال']:['Branding','Art','Digital'];
 const p=projects[active];
 return <article className="echo" dir={rtl?'rtl':'ltr'} lang={rtl?'fa':'en'}>
 <header><strong>ECHO®</strong><span>INDEPENDENT STUDIO</span><button onClick={()=>L(!rtl)} aria-label={t('Switch language','تغییر زبان')}>{rtl?'EN':'FA'}</button></header>
 <small>● {t('AVAILABLE FOR WORK','آماده همکاری')}</small><h2>{t('Ideas that leave a trace.','ایده‌هایی که باقی می‌مانند.')}</h2><p>{t('Independent designer. Visual identity & digital experiences.','طراح مستقل، هویت بصری و تجربه دیجیتال.')}</p>
 <svg viewBox="0 0 320 180" role="img" aria-label={p.name}><rect width="320" height="180" fill={['#a54c30','#b6aa90','#272b30'][active]}/>
 {active===0?Array.from({length:10},(_,i)=><ellipse key={i} cx="160" cy="90" rx={25+i*12} ry={12+i*7} transform="rotate(-35 160 90)" stroke="#f6c6a1" fill="none"/>):active===1?Array.from({length:7},(_,i)=><rect key={i} x={80+i*20} y={25+i*7} width="75" height="90" transform={'rotate('+i*12+' 160 90)'} fill={i%2?'#292521':'#e6dcc5'} stroke="#8b806d"/>):Array.from({length:15},(_,i)=><path key={i} d={'M0 '+(20+i*10)+' L100 '+(20+i*10)+' L160 '+(Math.sin(i)*40+90)+' L220 '+(20+i*10)+' H320'} stroke="#e99865" fill="none"/>)}
 <text x="15" y="165" fill="white" fontSize="10">ECHO / 0{active+1}</text></svg>
 <div className="echo-row"><div><small>{t('SELECTED WORK','پروژه منتخب')} / 0{active+1}</small><h3>{p.name}</h3></div><button onClick={()=>dialog.current?.showModal()}>{t('Details','جزئیات')} ↗</button></div>
 <div className="echo-tabs">{categories.map((c,i)=><button key={i} aria-pressed={i===active} onClick={()=>A(i)}>{c}</button>)}</div>
 <div className="echo-row"><button aria-label={t('Previous project','پروژه قبلی')} onClick={()=>A((active+2)%3)}>←</button><span>0{active+1} / 03</span><button aria-label={t('Next project','پروژه بعدی')} onClick={()=>A((active+1)%3)}>→</button></div>
 <dialog ref={dialog} aria-label={p.name}><button className="echo-close" aria-label={t('Close','بستن')} onClick={()=>dialog.current?.close()}>×</button><small>{categories[active]}</small><h3>{p.name}</h3><p>{t(p.en,p.fa)}</p></dialog>
 <section><h3>{t('Capabilities','مهارت‌ها')}</h3><div className="echo-tabs">{categories.map(c=><span key={c}>{c}</span>)}</div></section>
 <form onSubmit={e=>{e.preventDefault();S(true)}}><h3>{t('Let’s collaborate','شروع همکاری')}</h3><label>{t('Name','نام')}<input required value={name} onChange={e=>{N(e.target.value);S(false)}}/></label><label>{t('Project brief','شرح پروژه')}<textarea required value={message} onChange={e=>{M(e.target.value);S(false)}}/></label><button>{t('Send demo inquiry','ثبت درخواست آزمایشی')}</button>{sent&&<p role="status">{t('Demo only. Nothing was sent.','صرفاً آزمایشی؛ اطلاعات ارسال نشد.')}</p>}</form>
 </article>
}
