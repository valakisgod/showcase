import {useState} from 'react';
import {seed,filterRows,markets,segments} from './OmnisModel';
import {OmnisData} from './OmnisData';
import {OmnisIntelligence} from './OmnisIntelligence';
import {OmnisDimensions} from './OmnisDimensions';
import {OmnisFuture} from './OmnisFuture';
import {OmnisRadar} from './OmnisRadar';
import {OmnisCommand} from './OmnisCommand';
import {OmnisOrbit} from './OmnisOrbit';
import './omnis.css';
export function Omnis({fa}:{fa:boolean}){
 const [rows,R]=useState(seed),[tab,T]=useState('command'),[period,P]=useState(12),[market,M]=useState('all'),[segment,S]=useState('all');
 const from=13-period,filtered=filterRows(rows,from,12,market,segment),previous=from-period>=1?filterRows(rows,from-period,from-1,market,segment):null;
 const labels:Record<string,string>={all:fa?'همه':'All',north:fa?'شمال':'North',central:fa?'مرکز':'Central',south:fa?'جنوب':'South',consumer:fa?'مصرف‌کننده':'Consumer',business:fa?'کسب‌وکار':'Business',enterprise:fa?'سازمانی':'Enterprise'};
 const select=(v:string,set:(v:string)=>void,options:readonly string[],label:string)=><label>{label}<select value={v} onChange={e=>set(e.target.value)}>{options.map(x=><option key={x} value={x}>{labels[x]}</option>)}</select></label>;
 return <section className="omnis" dir={fa?'rtl':'ltr'}><header className="omnis-cinematic"><OmnisOrbit fa={fa} active={tab} onNavigate={T}/><small>MASTERPIECE / 036</small><h1>OMNIS.</h1><p>EVERY SIGNAL. ONE CORE.</p><p>{fa?'داده‌های فرضی · محاسبات محلی':'Synthetic data · local computation'}</p></header><nav className="omnis-controls">{[{id:'command',name:'COMMAND CENTER'},{id:'core',name:'INTELLIGENCE CORE'},{id:'data',name:'DATA FORGE'},{id:'dimensions',name:'DIMENSION ENGINE'},{id:'future',name:'FUTURE MATRIX'},{id:'radar',name:'ANOMALY RADAR'}].map(t=><button key={t.id} aria-pressed={tab===t.id} onClick={()=>T(t.id)}>{fa?({command:'مرکز فرماندهی',core:'هسته تحلیل',data:'مدیریت داده',dimensions:'تحلیل چندبعدی',future:'پیش‌بینی',radar:'رادار ناهنجاری'} as Record<string,string>)[t.id]:t.name}</button>)}</nav><div className="omnis-controls"><label>{fa?'دوره':'Period'}<select value={period} onChange={e=>P(Number(e.target.value))}>{[3,6,12].map(v=><option key={v} value={v}>{v} {fa?'ماه':'months'}</option>)}</select></label>{select(market,M,['all',...markets],fa?'بازار':'Market')}{select(segment,S,['all',...segments],fa?'گروه':'Segment')}<button onClick={()=>{P(12);M('all');S('all')}}>{fa?'بازنشانی فیلتر':'Reset filters'}</button></div><div hidden={tab!=='command'}><OmnisCommand fa={fa} rows={rows} filtered={filtered} from={from} to={12} onNavigate={T}/></div><div hidden={tab!=='core'}><OmnisIntelligence fa={fa} rows={filtered} previous={previous} from={from} to={12}/></div><div hidden={tab!=='data'}><OmnisData fa={fa} rows={rows} onChange={R}/></div><div hidden={tab!=='dimensions'}><OmnisDimensions fa={fa} rows={filtered}/></div><div hidden={tab!=='future'}><OmnisFuture fa={fa} rows={filtered} from={from} to={12}/></div><div hidden={tab!=='radar'}><OmnisRadar fa={fa} rows={filtered}/></div></section>
}
