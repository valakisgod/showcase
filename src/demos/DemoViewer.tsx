import {useMotionVisibility} from '../living/useMotionVisibility';
import {lazy,Suspense,useEffect,useRef,useState} from 'react';
const Sentient=lazy(()=>import('./Sentient').then(m=>({default:m.Sentient})));
const Atlas=lazy(()=>import('./Atlas').then(m=>({default:m.Atlas})));
const Aura=lazy(()=>import('./Aura').then(m=>({default:m.Aura})));
const Tempo=lazy(()=>import('./Tempo').then(m=>({default:m.Tempo})));
const Monolith=lazy(()=>import('./Monolith').then(m=>({default:m.Monolith})));
const Vitalis=lazy(()=>import('./Vitalis').then(m=>({default:m.Vitalis})));
const Nexora=lazy(()=>import('./Nexora').then(m=>({default:m.Nexora})));
const Pulse=lazy(()=>import('./Pulse').then(m=>({default:m.Pulse})));
const Ledger=lazy(()=>import('./Ledger').then(m=>({default:m.Ledger})));
const Ember=lazy(()=>import('./Ember').then(m=>({default:m.Ember})));
const Axis=lazy(()=>import('./Axis').then(m=>({default:m.Axis})));
const Fashion=lazy(()=>import('./Fashion').then(m=>({default:m.Fashion})));
export function DemoViewer({id,fa,onClose}:{id:string;fa:boolean;onClose:()=>void}){const ref=useRef<HTMLDialogElement>(null);const [mobile,setMobile]=useState(false);useMotionVisibility(ref,id);useEffect(()=>{const d=ref.current;d?.showModal();document.documentElement.dataset.demoOpen='true';return()=>{d?.close();delete document.documentElement.dataset.demoOpen}},[]);return <dialog className="demo-viewer" ref={ref} onCancel={e=>{e.preventDefault();onClose()}} aria-label={fa?'پیش‌نمایش نمونه':'Demo preview'} style={{width:'min(96vw,1100px)',maxHeight:'90vh',padding:16,border:'1px solid #79639c',borderRadius:16,background:'#100b19',color:'#fff'}}><div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:12}}><button onClick={()=>setMobile(false)} aria-pressed={!mobile}>{fa?'دسکتاپ':'Desktop'}</button><button onClick={()=>setMobile(true)} aria-pressed={mobile}>{fa?'موبایل':'Mobile'}</button><button onClick={onClose}>{fa?'بستن':'Close'}</button></div><div style={{maxWidth:mobile?390:'100%',margin:'auto'}}><Suspense fallback={<p role="status">{fa?'در حال بارگذاری نمونه…':'Loading demo…'}</p>}>{id==='fashion'?<Fashion fa={fa}/>:id==='estate'?<Axis fa={fa}/>:id==='restaurant'?<Ember fa={fa}/>:id==='finance'?<Ledger fa={fa}/>:id==='fitness'?<Pulse fa={fa}/>:id==='analytics'?<Nexora fa={fa}/>:id==='clinic'?<Vitalis fa={fa}/>:id==='corporate'?<Monolith fa={fa}/>:id==='booking'?<Tempo fa={fa}/>:id==='portfolio'?<Aura fa={fa}/>:id==='inventory'?<Atlas fa={fa}/>:id==='assistant'?<Sentient fa={fa}/>:null}</Suspense></div></dialog>}
