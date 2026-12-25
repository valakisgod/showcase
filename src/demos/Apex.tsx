import {useState} from 'react';
import './apex.css';
import {ApexCommand} from './ApexCommand';
import type {Module} from './ApexCommand';
import {ApexScenario} from './ApexScenario';
import {ApexCalendar} from './ApexCalendar';
import {ApexLoad} from './ApexLoad';
import type {LoadEntry} from './ApexLoad';
import {ApexActual} from './ApexActual';
import type {Actual} from './ApexActual';
const phases=[{id:'base',en:'Foundation',fa:'پایه',color:'#9b9d88'},{id:'build',en:'Build',fa:'توسعه',color:'#e3c36c'},{id:'peak',en:'Peak',fa:'اوج',color:'#f4e3b2'},{id:'deload',en:'Reduced load',fa:'کاهش بار',color:'#819a91'}] as const;
type Phase=typeof phases[number]['id'];
export type Week={id:number;phase:Phase;sets:number;sessions:number};
const initial:Week[]=[{id:1,phase:'base',sets:40,sessions:3},{id:2,phase:'base',sets:44,sessions:3},{id:3,phase:'build',sets:48,sessions:4},{id:4,phase:'build',sets:52,sessions:4},{id:5,phase:'peak',sets:56,sessions:4},{id:6,phase:'deload',sets:28,sessions:3}];
export function Apex({fa}:{fa:boolean}){
 const [weeks,W]=useState(initial),[selected,S]=useState(1),[next,N]=useState(7);
 const [active,M]=useState<Module>('plan');
 const [actual,A]=useState<Record<number,Actual>>({});
 const [records,R]=useState<Record<number,Record<number,LoadEntry>>>({});
 const updateActual=(a:Record<number,Actual>)=>{A(a);R(old=>Object.fromEntries(Object.entries(old).filter(([id])=>a[Number(id)]!==undefined).map(([id,rows])=>[id,Object.fromEntries(Object.entries(rows).filter(([i])=>Number(i)<a[Number(id)].sessions))])))};
 const current=weeks.find(w=>w.id===selected)||weeks[0],max=Math.max(1,...weeks.map(w=>w.sets));
 const n=(v:number)=>v.toLocaleString(fa?'fa-IR':'en-US');
 const edit=(patch:Partial<Week>)=>W(old=>old.map(w=>w.id===current.id?{...w,...patch}:w));
 const bound=(v:string,max:number)=>Math.min(max,Math.max(0,Math.round(Number(v)||0)));
 return <section className="apex" dir={fa?'rtl':'ltr'}><header><small>ELITE / PERIODIZATION SYSTEM</small><h1>APEX.</h1><p>{fa?'مسیر تمرین خود را طراحی کنید':'Engineer your training cycle'}</p></header><ApexCommand fa={fa} weeks={weeks} selected={current.id} actual={actual} records={records} active={active} onSelect={S} onModule={M}/><div id="apex-module-plan" hidden={active!=='plan'}><section className="apex-panel"><small>01 / CYCLE ARCHITECT</small><h2>{fa?'معماری چرخه تمرین':'Cycle architect'}</h2><p>{fa?'برنامه فرضی قابل ویرایش؛ نه نسخه تمرینی شخصی.':'Editable illustrative plan, not an individualized training prescription.'}</p><div className="apex-stats"><article>{fa?'هفته':'Weeks'}<strong>{n(weeks.length)}</strong></article><article>{fa?'ست برنامه‌ریزی‌شده':'Planned sets'}<strong>{n(weeks.reduce((a,w)=>a+w.sets,0))}</strong></article></div><div className="apex-timeline">{weeks.map((w,i)=><button key={w.id} aria-pressed={current.id===w.id} onClick={()=>S(w.id)}><span>{fa?'هفته':'Week'} {n(i+1)}</span><i style={{height:Math.max(2,w.sets/max*100)+'%',background:phases.find(p=>p.id===w.phase)?.color}}/><small>{n(w.sets)}</small></button>)}</div><div className="apex-editor"><label>{fa?'مرحله':'Phase'}<select value={current.phase} onChange={e=>edit({phase:e.target.value as Phase})}>{phases.map(p=><option key={p.id} value={p.id}>{fa?p.fa:p.en}</option>)}</select></label><label>{fa?'ست هفتگی':'Weekly sets'}<input type="number" min="0" max="300" value={current.sets} onChange={e=>edit({sets:bound(e.target.value,300)})}/></label><label>{fa?'جلسه هفتگی':'Weekly sessions'}<input type="number" min="0" max="14" value={current.sessions} onChange={e=>edit({sessions:bound(e.target.value,14)})}/></label></div><div className="apex-controls"><button disabled={weeks.length>=16} onClick={()=>{W(old=>[...old,{id:next,phase:'base',sets:0,sessions:0}]);S(next);N(x=>x+1)}}>{fa?'افزودن هفته':'Add week'}</button><button disabled={weeks.length<=1} onClick={()=>{if((actual[current.id]!==undefined||records[current.id])&&!window.confirm(fa?'هفته و اطلاعات ثبت‌شده آن حذف شوند؟':'Remove this week and its recorded data?'))return;const remaining=weeks.filter(w=>w.id!==current.id);W(remaining);A(old=>{const copy={...old};delete copy[current.id];return copy});R(old=>{const copy={...old};delete copy[current.id];return copy});S(remaining[0].id)}}>{fa?'حذف هفته':'Remove week'}</button></div></section></div><div id="apex-module-actual" hidden={active!=='actual'}><ApexActual fa={fa} weeks={weeks} selected={current.id} actual={actual} onChange={updateActual}/></div><div id="apex-module-load" hidden={active!=='load'}><ApexLoad fa={fa} weeks={weeks} selected={current.id} actual={actual} records={records} onChange={R}/></div><div id="apex-module-calendar" hidden={active!=='calendar'}><ApexCalendar fa={fa} weeks={weeks} selected={current.id} actual={actual} onSelect={S}/></div><div id="apex-module-scenario" hidden={active!=='scenario'}><ApexScenario fa={fa} weeks={weeks} selected={current.id}/></div></section>
}
