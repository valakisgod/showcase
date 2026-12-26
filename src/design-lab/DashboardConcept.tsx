import {useEffect,useState,type CSSProperties} from 'react';
const themes={prism:'#b39aff',sentinel:'#69e0b5',folio:'#e1bc7d',stride:'#84b9ff'};
export function DashboardConcept({id,fa,scenario=0}:{id:string;fa:boolean;scenario?:number}){
 const [range,setRange]=useState(0),[selected,setSelected]=useState(0),[resolved,setResolved]=useState<number[]>([]);
 useEffect(()=>{if(id==='prism'||id==='folio')setRange(scenario);},[id,scenario]);
 const t=(en:string,per:string)=>fa?per:en;const ink=themes[id as keyof typeof themes];if(!ink)return null;
 const labels=id==='prism'?[t('Revenue','درآمد'),t('Conversion','تبدیل'),t('Visitors','بازدید')]:id==='sentinel'?[t('Availability','دسترس‌پذیری'),t('Latency','تأخیر'),t('Nodes','گره‌ها')]:id==='folio'?[t('Income','درآمد'),t('Expenses','هزینه'),t('Balance','مانده')]:[t('Completed','تکمیل'),t('In progress','در جریان'),t('Backlog','در انتظار')];
 const values=id==='prism'?[['$84.2K','4.8%','12.6K'],['$112K','6.8%','18.2K'],['$62K','2.8%','8.4K']][scenario]:id==='sentinel'?['99.9%','24 ms','08']:id==='folio'?[['$42,800','$18,200','$24,600'],['$58,000','$34,000','$24,000'],['$36,000','$12,000','$24,000']][scenario]:['12','08','04'];
 const rows=id==='prism'?[t('Organic','طبیعی'),t('Direct','مستقیم'),t('Referral','ارجاع')]:id==='sentinel'?[t('Gateway','درگاه'),t('Database','پایگاه داده'),t('Worker','پردازشگر')]:id==='folio'?[t('Studio invoice','فاکتور استودیو'),t('Hosting','میزبانی'),t('Equipment','تجهیزات')]:[t('Research','پژوهش'),t('Prototype','نمونه اولیه'),t('Review','بازبینی')];
 const points=Array.from({length:9},(_,i)=>({x:i*40,y:105-((i*17+range*23+selected*13)%73)}));
 return <section className={'museum-dash museum-dash-'+id} style={{'--concept-ink':ink} as CSSProperties}>
 <header><b>{id.toUpperCase()} / 01</b><small>{t('SIMULATED DATA','داده شبیه‌سازی‌شده')}</small></header>
 <div className="museum-dash-metrics">{labels.map((l,i)=><button key={l} aria-pressed={selected===i} onClick={()=>setSelected(i)}><small>{l}</small><strong dir="ltr">{values[i]}</strong><span>↗ {i+2}.{range+1}%</span></button>)}</div>
 <div className="museum-dash-chart"><div className="museum-dash-heading"><b>{labels[selected]}</b><div className="museum-tabs">{['7D','30D','90D'].map((x,i)=><button key={x} aria-pressed={range===i} onClick={()=>setRange(i)}>{x}</button>)}</div></div>
 {id==='sentinel'?<div className="museum-node-map">{Array.from({length:8},(_,i)=><button key={i} aria-label={t('Node','گره')+' '+(i+1)} aria-pressed={selected===i%3} onClick={()=>setSelected(i%3)}><i style={{animationDelay:-i*.4+'s'}}/>N0{i+1}</button>)}</div>:id==='folio'||id==='stride'?<div className="museum-dash-bars">{points.map((p,i)=><div key={i}><i style={{height:(120-p.y)/1.2+'%'}}/><small>{i+1}</small></div>)}</div>:<svg key={range+'-'+selected} viewBox="0 0 320 130" className="museum-dash-line"><path d="M0 30H320M0 65H320M0 100H320" stroke="currentColor" opacity=".12"/><polygon points={'0,130 '+points.map(p=>p.x+','+p.y).join(' ')+' 320,130'} fill="currentColor" opacity=".09"/><polyline pathLength="1" points={points.map(p=>p.x+','+p.y).join(' ')} fill="none" stroke="currentColor" strokeWidth="2.5"/>{points.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="3" fill="currentColor"/>)}</svg>}
 </div><div className="museum-dash-rows">{rows.map((r,i)=><button key={r} aria-pressed={resolved.includes(i)} onClick={()=>setResolved(v=>v.includes(i)?v.filter(x=>x!==i):[...v,i])}><span>{r}</span><small>{resolved.includes(i)?t('Reviewed','بررسی شد'):t('Review','بررسی')}</small><i>{resolved.includes(i)?'✓':'○'}</i></button>)}</div>
 </section>
}
