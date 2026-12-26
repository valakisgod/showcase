import {useEffect,useState,type CSSProperties} from 'react';
const themes={forma:'#c9b9a2',terra:'#9dc4a5',vector:'#82b9ff',noir:'#d9b477'};
export function WebConcept({id,fa,scenario=0}:{id:string;fa:boolean;scenario?:number}){
 const [active,setActive]=useState(0),[detail,setDetail]=useState(false),[count,setCount]=useState(0),[saved,setSaved]=useState<number[]>([]);
 useEffect(()=>{if(id==='forma'||id==='vector')setActive(scenario);},[id,scenario]);
 const t=(en:string,per:string)=>fa?per:en;
 const names=id==='forma'?['MONOLITH','COURTYARD','HORIZON']:id==='terra'?['ALPINE','DESERT','COAST']:id==='vector'?['INTERFACE','SYSTEMS','MOTION']:['NO. 01','NO. 02','NO. 03'];
 const ink=themes[id as keyof typeof themes];if(!ink)return null;
 return <section className={'museum-web museum-web-'+id} style={{'--concept-ink':ink} as CSSProperties}>
 <header><b>{id.toUpperCase()}<sup>®</sup></b><span>STUDIO / 0{active+1}</span><button aria-expanded={detail} onClick={()=>setDetail(v=>!v)}>{detail?'−':'☰'}</button></header>
 {detail&&<nav>{names.map((n,i)=><button key={n} onClick={()=>{setActive(i);setDetail(false)}}>{n}</button>)}</nav>}
 <div className="museum-web-hero" data-scene={active}>
 <div className="museum-web-art" aria-hidden="true">
 {id==='forma'?<svg viewBox="0 0 360 240"><path d="M25 210L25 100L150 35L150 210Z" fill="#a99b85"/><path d="M150 35L330 90V210H150Z" fill="#514b43"/><path d="M150 65L300 110V185H150Z" fill="#1b2428"/>{[0,1,2,3].map(i=><path key={i} d={'M'+(175+i*34)+' 80V210'} stroke="#c5b59c" strokeWidth="3"/>)}</svg>:id==='terra'?<svg viewBox="0 0 360 240"><circle cx="255" cy="65" r="32" fill="#e9cda0"/><path d="M0 180L90 55L180 180L260 100L360 200V240H0Z" fill="#557a70"/><path d="M0 210L120 125L210 200L290 150L360 210V240H0Z" fill="#233e3c"/><path d="M0 230Q140 160 360 220V240H0Z" fill="#a2c6ad"/></svg>:id==='vector'?<svg viewBox="0 0 360 240">{[0,1,2,3].map(i=><g key={i} className="museum-vector-ring" style={{animationDelay:-i+'s'}}><ellipse cx="180" cy="120" rx={55+i*22} ry={25+i*14} fill="none" stroke="currentColor" opacity={.8-i*.15} transform={'rotate('+(i*45)+' 180 120)'}/></g>)}<path d="M180 65L230 120L180 175L130 120Z" fill="currentColor" opacity=".3"/></svg>:<svg viewBox="0 0 360 240"><ellipse cx="180" cy="205" rx="100" ry="12" fill="#0008"/><path d={['M135 70H225L240 195H120ZM155 70V45Q180 15 205 45V70','M145 35H215V190H145ZM155 20H205V35','M110 100Q180 45 250 100L230 175H130Z'][active]} fill="#927044" stroke="#e6c795" strokeWidth="2"/></svg>}
 </div><div className="museum-web-copy"><small>0{active+1} / 03 — {id.toUpperCase()}</small><h2>{names[active]}</h2><p>{id==='forma'?t('Space, light and silence.','فضا، نور و سکوت.'):id==='terra'?t('Beyond the familiar.','فراتر از آشناها.'):id==='vector'?t('Engineering the invisible.','مهندسی نامرئی.'):t('Objects of quiet luxury.','اشیای لوکس و آرام.')}</p></div></div>
 <div className="museum-web-nav">{names.map((n,i)=><button key={n} aria-pressed={active===i} onClick={()=>setActive(i)}>{n}</button>)}</div>
 {id==='terra'&&<button aria-pressed={saved.includes(active)} onClick={()=>setSaved(v=>v.includes(active)?v.filter(x=>x!==active):[...v,active])}>{saved.includes(active)?t('Remove destination','حذف مقصد'):t('Save destination','ذخیره مقصد')} · {saved.length}</button>}{id==='noir'?<><button disabled={!count} onClick={()=>setCount(c=>Math.max(0,c-1))}>{t('Remove item','حذف محصول')}</button><button onClick={()=>setCount(c=>c+1)}>{t('Add to collection','افزودن به مجموعه')} · {count}</button></>:<button onClick={()=>setDetail(v=>!v)}>{detail?t('Close index','بستن فهرست'):t('Explore collection','کاوش مجموعه')} ↗</button>}
 </section>
}
