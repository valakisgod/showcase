import {useState} from 'react';
import {metrics,type Agent,type Mission} from './OmnipotentModel';
import {createMission,OmnipotentMissions,type MissionDraft,type MissionRecord} from './OmnipotentMissions';
import {OmnipotentNexus} from './OmnipotentNexus';
import {OmnipotentWorkflow} from './OmnipotentWorkflow';
import {OmnipotentStrategy,type Strategy} from './OmnipotentStrategy';
import {OmnipotentMemory} from './OmnipotentMemory';
import OmnipotentGovernance from './OmnipotentGovernance';
import OmnipotentResilience from './OmnipotentResilience';
import OmnipotentChronicle from './OmnipotentChronicle';
import {OmnipotentSnapshots,copyMission,type Checkpoint} from './OmnipotentSnapshots';
import {OmnipotentObservatory} from './OmnipotentObservatory';
import './omnipotent.css';

const tabs=[['nexus','Neural nexus','شبکه عصبی'],['missions','Missions','مأموریت‌ها'],['workflow','Workflow','گردش کار'],['strategy','Strategy','راهبرد'],['memory','Memory','حافظه'],['governance','Governance','حاکمیت'],['recovery','Recovery','بازیابی'],['chronicle','Chronicle','تاریخچه']] as const;
export default function Omnipotent({lang='en'}:{lang?:'fa'|'en'}){
 const fa=lang==='fa',t=(en:string,fr:string)=>fa?fr:en;
 const [records,setRecords]=useState<MissionRecord[]>(()=>[createMission(1,{title:'01',objective:'Simulation',criteria:'Complete all agents',constraints:'',priority:2,budget:100})!]);
 const [selected,setSelected]=useState(1),[tab,setTab]=useState<typeof tabs[number][0]>('nexus');
 const [agentSelections,setAgentSelections]=useState<Record<number,Agent>>({});
 const [replayEpoch,setReplayEpoch]=useState<Record<number,number>>({});
 const [checkpoints,setCheckpoints]=useState<Record<number,Checkpoint[]>>({});
 const [strategies,setStrategies]=useState<Record<number,Strategy>>({});
 const record=records.find(r=>r.id===selected)??records[0],mission=record.engine,m=metrics(mission);
 const agent=agentSelections[record.id]??'architect';
 const setAgent=(id:Agent)=>setAgentSelections(old=>({...old,[record.id]:id}));
 const update=(fn:(m:Mission)=>Mission)=>setRecords(old=>old.map(r=>r.id===record.id?{...r,engine:fn(r.engine)}:r));
 const replace=(next:Mission)=>update(current=>current===mission?next:current);
 const add=(draft:MissionDraft)=>setRecords(old=>{if(old.length>=12)return old;const next=createMission(Math.max(...old.map(r=>r.id))+1,draft);return next?[...old,next]:old});
 return <section className="omni-unified" dir={fa?'rtl':'ltr'} lang={lang} data-state={m.failed?'failed':m.complete===8?'complete':m.running?'running':'idle'}>
 <header className="omni-command"><h2>OMNIPOTENT</h2><p>{t('Absolute Sovereign · local simulation','حاکم مطلق · شبیه‌سازی محلی')}</p><div className="omni-execution-metrics"><span>{t('Complete','تکمیل')}: {m.complete}/8</span><span>{t('Running','در حال اجرا')}: {m.running}</span><span>{t('Failed','شکست')}: {m.failed}</span><span>{t('Compute','بودجه')}: {m.remaining}</span></div></header>
 <nav className="omni-command-nav" aria-label={t('Workspaces','فضاهای کاری')}>{tabs.map(([id,en,fr])=><button key={id} type="button" aria-pressed={tab===id} onClick={()=>setTab(id)}>{t(en,fr)}</button>)}</nav>
 <div key={record.id}>
 <div hidden={tab!=='nexus'} className="omni-workspace"><OmnipotentNexus mission={mission} selected={agent} onSelect={setAgent} fa={fa}/></div>
 <div hidden={tab!=='missions'} className="omni-workspace"><OmnipotentMissions records={records} selected={selected} onSelect={setSelected} onCreate={add} fa={fa}/></div>
 <div hidden={tab!=='workflow'} className="omni-workspace"><OmnipotentWorkflow mission={mission} selected={agent} onSelect={setAgent} onChange={update} fa={fa}/></div>
 <div hidden={tab!=='strategy'} className="omni-workspace"><OmnipotentStrategy mission={mission} selected={strategies[record.id]??'economy'} onSelect={s=>setStrategies(old=>({...old,[record.id]:s}))} fa={fa}/></div>
 <div hidden={tab!=='memory'} className="omni-workspace"><OmnipotentMemory mission={mission} fa={fa}/></div>
 <div hidden={tab!=='governance'} className="omni-workspace"><OmnipotentGovernance mission={mission} onChange={replace} lang={lang}/></div>
 <div hidden={tab!=='recovery'} className="omni-workspace"><OmnipotentResilience mission={mission} onChange={replace} lang={lang}/><OmnipotentObservatory mission={mission} fa={fa}/></div>
 <div hidden={tab!=='chronicle'} className="omni-workspace"><OmnipotentChronicle key={replayEpoch[record.id]??0} mission={mission} lang={lang}/><OmnipotentSnapshots mission={mission} points={checkpoints[record.id]??[]} fa={fa} onCapture={()=>setCheckpoints(old=>{const points=old[record.id]??[];return points.length>=5?old:{...old,[record.id]:[...points,{id:points.length+1,engine:copyMission(mission)}]}})} onRestore={(expected,next)=>{if(expected!==mission)return;update(current=>current===expected?next:current);setReplayEpoch(old=>({...old,[record.id]:(old[record.id]??0)+1}))}}/></div>
 </div></section>;
}
