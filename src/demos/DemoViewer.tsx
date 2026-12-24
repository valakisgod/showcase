import './micro.css';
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
const Obsidian=lazy(()=>import('./Obsidian').then(m=>({default:m.Obsidian})));
const Horizon=lazy(()=>import('./Horizon').then(m=>({default:m.Horizon})));
const Verdant=lazy(()=>import('./Verdant').then(m=>({default:m.Verdant})));
const Axis=lazy(()=>import('./Axis').then(m=>({default:m.Axis})));
const Fashion=lazy(()=>import('./Fashion').then(m=>({default:m.Fashion})));
export function DemoViewer({id,fa,onClose}:{id:string;fa:boolean;onClose:()=>void}){const ref=useRef<HTMLDialogElement>(null);const [mobile,setMobile]=useState(false);useMotionVisibility(ref,id);useEffect(()=>{const d=ref.current;const opener=document.activeElement instanceof HTMLElement?document.activeElement:null;const previousOverflow=document.body.style.overflow;d?.showModal();document.body.style.overflow='hidden';document.documentElement.dataset.demoOpen='true';return()=>{d?.close();document.body.style.overflow=previousOverflow;delete document.documentElement.dataset.demoOpen;if(opener?.isConnected)opener.focus({preventScroll:true})}},[]);return <dialog className="demo-viewer" ref={ref} onCancel={e=>{e.preventDefault();onClose()}} aria-label={fa?'پیش‌نمایش نمونه':'Demo preview'} style={{width:'min(96vw,1100px)',maxHeight:'90dvh',padding:16,border:'1px solid #79639c',borderRadius:16,background:'#100b19',color:'#fff'}}><div className="demo-toolbar" role="group" aria-label={fa?'کنترل پیش‌نمایش':'Preview controls'}><button onClick={()=>setMobile(false)} aria-pressed={!mobile}>{fa?'دسکتاپ':'Desktop'}</button><button onClick={()=>setMobile(true)} aria-pressed={mobile}>{fa?'موبایل':'Mobile'}</button><button className="demo-close" autoFocus onClick={onClose} aria-label={fa?'بستن':'Close'}>×</button></div><div className="demo-viewport" data-product={id} style={{maxWidth:mobile?390:'100%',margin:'auto'}}><Suspense fallback={<p role="status">{fa?'در حال بارگذاری نمونه…':'Loading demo…'}</p>}>{id==='fashion'?<Fashion fa={fa}/>:id==='estate'?<Axis fa={fa}/>:id==='verdant'?<Verdant fa={fa}/>:id==='obsidian'?<Obsidian fa={fa}/>:id==='horizon'?<Horizon fa={fa}/>:id==='restaurant'?<Ember fa={fa}/>:id==='finance'?<Ledger fa={fa}/>:id==='fitness'?<Pulse fa={fa}/>:id==='analytics'?<Nexora fa={fa}/>:id==='clinic'?<Vitalis fa={fa}/>:id==='corporate'?<Monolith fa={fa}/>:id==='booking'?<Tempo fa={fa}/>:id==='portfolio'?<Aura fa={fa}/>:id==='inventory'?<Atlas fa={fa}/>:id==='assistant'?<Sentient fa={fa}/>:null}</Suspense></div></dialog>}
