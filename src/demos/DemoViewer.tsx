import {Sentient} from './Sentient';
import {Atlas} from './Atlas';
import {Aura} from './Aura';
import {Tempo} from './Tempo';
import {Monolith} from './Monolith';
import {Vitalis} from './Vitalis';
import {Nexora} from './Nexora';
import {Pulse} from './Pulse';
import {Ledger} from './Ledger';
import {Ember} from './Ember';
import {Axis} from './Axis';
import {useEffect,useRef,useState} from 'react';
import {Fashion} from './Fashion';
export function DemoViewer({id,fa,onClose}:{id:string;fa:boolean;onClose:()=>void}){const ref=useRef<HTMLDialogElement>(null);const [mobile,setMobile]=useState(false);useEffect(()=>{const d=ref.current;d?.showModal();return()=>d?.close()},[]);return <dialog ref={ref} onCancel={e=>{e.preventDefault();onClose()}} aria-label={fa?'پیش‌نمایش نمونه':'Demo preview'} style={{width:'min(96vw,1100px)',maxHeight:'90vh',padding:16,border:'1px solid #79639c',borderRadius:16,background:'#100b19',color:'#fff'}}><div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:12}}><button onClick={()=>setMobile(false)} aria-pressed={!mobile}>{fa?'دسکتاپ':'Desktop'}</button><button onClick={()=>setMobile(true)} aria-pressed={mobile}>{fa?'موبایل':'Mobile'}</button><button onClick={onClose}>{fa?'بستن':'Close'}</button></div><div style={{maxWidth:mobile?390:'100%',margin:'auto'}}>{id==='fashion'?<Fashion fa={fa}/>:id==='estate'?<Axis fa={fa}/>:id==='restaurant'?<Ember fa={fa}/>:id==='finance'?<Ledger fa={fa}/>:id==='fitness'?<Pulse fa={fa}/>:id==='analytics'?<Nexora fa={fa}/>:id==='clinic'?<Vitalis fa={fa}/>:id==='corporate'?<Monolith fa={fa}/>:id==='booking'?<Tempo fa={fa}/>:id==='portfolio'?<Aura fa={fa}/>:id==='inventory'?<Atlas fa={fa}/>:id==='assistant'?<Sentient fa={fa}/>:null}</div></dialog>}
