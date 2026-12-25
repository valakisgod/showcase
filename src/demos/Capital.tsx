import {CapitalReport,budgetSeed} from './CapitalReport';
import {CapitalScenarios} from './CapitalScenarios';
import {CapitalBudget} from './CapitalBudget';
import {CapitalForecast} from './CapitalForecast';
import {useState} from 'react';
import './capital.css';
const months=[{en:'Jul',fa:'ژوئیه',income:4800,expense:3400},{en:'Aug',fa:'اوت',income:5100,expense:3650},{en:'Sep',fa:'سپتامبر',income:4900,expense:3200},{en:'Oct',fa:'اکتبر',income:5400,expense:3700},{en:'Nov',fa:'نوامبر',income:5600,expense:3900},{en:'Dec',fa:'دسامبر',income:5900,expense:4100}];
export function Capital({fa}:{fa:boolean}){
 const [rows,R]=useState(budgetSeed),[budgetIncome,BI]=useState(5900),[opening,O]=useState(12000);
 const [period,P]=useState(6),[selected,S]=useState(5);
 const data=months.slice(-period), active=months[selected];
 const money=(n:number)=>new Intl.NumberFormat(fa?'fa-IR':'en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
 const income=data.reduce((s,m)=>s+m.income,0),expense=data.reduce((s,m)=>s+m.expense,0);
 return <div className="capital" dir={fa?'rtl':'ltr'}><header><small>FINANCE / III — PREMIUM</small><h1>CAPITAL.</h1><p>{fa?'دید روشن‌تر، تصمیم دقیق‌تر':'Clarity before every decision.'}</p></header><section className="capital-panel"><small>{fa?'جریان نقدی خالص دوره':'Period net cash flow'}</small><h2>{money(income-expense)}</h2><div className="capital-controls">{[3,6].map(p=><button key={p} aria-pressed={p===period} onClick={()=>{P(p);S(5)}}>{p} {fa?'ماه':'months'}</button>)}</div><div className="capital-kpis"><div>{fa?'درآمد':'Income'}<strong>{money(income)}</strong></div><div>{fa?'هزینه':'Expenses'}<strong>{money(expense)}</strong></div><div>{fa?'نرخ پس‌انداز':'Savings rate'}<strong>{((income-expense)/income*100).toFixed(1)}%</strong></div></div><div className="capital-chart">{data.map((m,i)=><button key={m.en} aria-pressed={selected===6-period+i} aria-label={(fa?m.fa:m.en)+' '+money(m.income)+' / '+money(m.expense)} onClick={()=>S(6-period+i)}><span className="capital-bars"><i style={{height:m.income/6000*100+'%'}}/><i style={{height:m.expense/6000*100+'%'}}/></span><small>{fa?m.fa:m.en}</small></button>)}</div><p>{fa?active.fa:active.en} · {fa?'خالص':'Net'}: {money(active.income-active.expense)}</p></section><CapitalForecast fa={fa} opening={opening} O={O} budgetIncome={budgetIncome} budgetSpent={rows.reduce((s,r)=>s+r.spent,0)}/><CapitalBudget fa={fa} rows={rows} R={R} income={budgetIncome} I={BI}/><CapitalScenarios fa={fa}/><CapitalReport fa={fa} rows={rows} income={budgetIncome} opening={opening}/><footer>{fa?'داده‌های فرضی؛ بدون اتصال بانکی یا توصیه مالی.':'Illustrative data; no banking connection or financial advice.'}</footer></div>
}
