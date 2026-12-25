import {TitanReport} from './TitanReport';
import type {Transfer} from './TitanFlow';
import {TitanStrategy,initialPlans} from './TitanStrategy';
import type {Crisis} from './TitanCrisis';
import {TitanCrisis,crisisPresets} from './TitanCrisis';
import {TitanFlow} from './TitanFlow';
import {TitanMatrix} from './TitanMatrix';
import {useState} from 'react';
import './titan.css';
export type TitanEntity={id:string;en:string;fa:string;assets:number;liabilities:number;cash:number;income:number;expenses:number;color:string};
export const titanSeed:TitanEntity[]=[{id:'personal',en:'Private capital',fa:'سرمایه شخصی',assets:420000,liabilities:65000,cash:48000,income:12000,expenses:7800,color:'#a5d5ff'},{id:'enterprise',en:'Enterprise',fa:'مجموعه تجاری',assets:860000,liabilities:310000,cash:125000,income:68000,expenses:51000,color:'#7187a6'},{id:'property',en:'Property group',fa:'مجموعه املاک',assets:1250000,liabilities:480000,cash:32000,income:18000,expenses:11000,color:'#b4b1d6'}];
export function Titan({fa}:{fa:boolean}){
 const [ledger,L]=useState<{entities:TitanEntity[];history:Transfer[]}>({entities:titanSeed,history:[]});
 const {entities,history}=ledger;
 const E:import('react').Dispatch<import('react').SetStateAction<TitanEntity[]>>=action=>L(old=>({...old,entities:typeof action==='function'?action(old.entities):action}));
 const [selected,S]=useState('all'),[mode,M]=useState<'net'|'cash'>('net');
 const [crisis,CrisisSet]=useState<Crisis>(crisisPresets[0]);
 const [plans,P]=useState(initialPlans);
 const transfer=(from:string,to:string,n:number)=>L(old=>{const a=old.entities.find(e=>e.id===from),b=old.entities.find(e=>e.id===to);if(!a||!b||from===to||!Number.isFinite(n)||n<=0||n>a.cash||n>a.assets||b.assets+n>1e9||old.history.length>=100)return old;const round=(v:number)=>Math.round(v*100)/100;return {entities:old.entities.map(e=>e.id===from?{...e,assets:round(e.assets-n),cash:round(e.cash-n)}:e.id===to?{...e,assets:round(e.assets+n),cash:round(e.cash+n)}:e),history:[{id:old.history.length+1,from:a,to:b,amount:n},...old.history]}});
 const active=entities.some(e=>e.id===selected)?selected:'all';
 const scope=active==='all'?entities:entities.filter(e=>e.id===active);
 const sum=(k:'assets'|'liabilities'|'cash'|'income'|'expenses')=>scope.reduce((s,e)=>s+e[k],0);
 const assets=sum('assets'),debt=sum('liabilities'),cash=sum('cash'),net=assets-debt,flow=sum('income')-sum('expenses');
 const money=(n:number)=>new Intl.NumberFormat(fa?'fa-IR':'en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
 const metrics=[{en:'Gross assets',fa:'کل دارایی',v:money(assets)},{en:'Liabilities',fa:'بدهی‌ها',v:money(debt)},{en:'Liquid cash',fa:'نقدینگی',v:money(cash)},{en:'Monthly net flow',fa:'جریان خالص ماهانه',v:money(flow)}];
 const max=Math.max(1,...scope.map(e=>Math.abs(mode==='net'?e.assets-e.liabilities:e.cash)));
 return <main className="titan" dir={fa?'rtl':'ltr'}><header><small>FINANCIAL COMMAND / V</small><h1>TITAN.</h1><p>{fa?'مرکز فرماندهی مالی':'Total financial command'}</p></header><nav className="titan-controls" aria-label={fa?'انتخاب مجموعه':'Entity scope'}><button aria-pressed={active==='all'} onClick={()=>S('all')}>{fa?'نمای تجمیعی':'Consolidated'}</button>{entities.map(e=><button key={e.id} aria-pressed={active===e.id} onClick={()=>S(e.id)}>{fa?e.fa:e.en}</button>)}</nav><section className="titan-panel titan-hero"><div><small>{fa?'ثروت خالص':'Net worth'}</small><h2>{money(net)}</h2><p>{fa?'نسبت بدهی به دارایی':'Debt to assets'}: {assets?(debt/assets*100).toFixed(1)+'%':'—'}</p></div><svg viewBox="0 0 180 180" role="img" aria-label={fa?'نشان هندسی تایتان':'Titan geometric emblem'}><g fill="none" stroke="#304158"><circle cx="90" cy="90" r="80" strokeDasharray="2 5"/><circle cx="90" cy="90" r="65"/><path d="M90 10L159 50V130L90 170 21 130V50Z"/></g><path d="M90 35L140 64 90 93 40 64Z" fill="#c6d6ed"/><path d="M40 64L90 93V151L40 122Z" fill="#26384f" stroke="#9fb4d0"/><path d="M140 64L90 93V151L140 122Z" fill="#7187a6" stroke="#c6d6ed"/></svg></section><div className="titan-metrics">{metrics.map(m=><article className="titan-panel" key={m.en}><small>{fa?m.fa:m.en}</small><strong>{m.v}</strong></article>)}</div><section className="titan-panel"><small>01 / ENTITY OVERVIEW</small><h2>{fa?'ساختار سرمایه':'Capital structure'}</h2><div className="titan-controls"><button aria-pressed={mode==='net'} onClick={()=>M('net')}>{fa?'ثروت خالص':'Net worth'}</button><button aria-pressed={mode==='cash'} onClick={()=>M('cash')}>{fa?'نقدینگی':'Cash'}</button></div>{scope.map(e=>{const v=mode==='net'?e.assets-e.liabilities:e.cash;return <article className="titan-entity" key={e.id}><div><strong>{fa?e.fa:e.en}</strong><strong>{money(v)}</strong></div><div className="titan-track"><i style={{width:Math.abs(v)/max*100+'%',background:e.color}}/></div><small>{fa?'دارایی':'Assets'} {money(e.assets)} · {fa?'بدهی':'Debt'} {money(e.liabilities)}</small></article>})}</section><TitanMatrix fa={fa} entities={entities} E={E}/><TitanFlow fa={fa} entities={entities} scope={scope} onTransfer={transfer} history={history}/><TitanCrisis fa={fa} scope={scope} c={crisis} C={CrisisSet}/><TitanStrategy fa={fa} scope={scope} crisis={crisis} plans={plans} P={P}/><TitanReport fa={fa} scope={scope} crisis={crisis} plans={plans} history={history}/><footer>{fa?'داده‌های فرضی؛ نقدینگی بخشی از دارایی است. بدون اتصال بانکی یا معامله واقعی.':'Illustrative data; cash is included in assets. No live banking or trading.'}</footer></main>
}
