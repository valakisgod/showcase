import {useEffect,useRef,useState} from 'react';
import {MasterpiecePanel} from './MasterpiecePanel';
import {SystemConcept} from './SystemConcept';
import {BrandConcept} from './BrandConcept';
import {ExperimentalConcept} from './ExperimentalConcept';
import {DashboardConcept} from './DashboardConcept';
import {WebConcept} from './WebConcept';
import {MobileConcept} from './MobileConcept';
type Work={id:string;name:string;en:string;fa:string};
export function DesignViewer({items,initial,fa,onClose}:{items:Work[];initial:number;fa:boolean;onClose:()=>void}){
 const [scenario,setScenario]=useState(0);
 const ref=useRef<HTMLDialogElement>(null);
 const item=items[initial];
 const props={id:item.id,fa,scenario};
 const Concept=['zenith','crystal','framework','riot'].includes(item.id)?SystemConcept:['roast','nexum','velour','kinetic'].includes(item.id)?BrandConcept:['phantom','eclipse','singularity','nebula'].includes(item.id)?ExperimentalConcept:['prism','sentinel','folio','stride'].includes(item.id)?DashboardConcept:['forma','terra','vector','noir'].includes(item.id)?WebConcept:MobileConcept;
 useEffect(()=>{const dialog=ref.current;const opener=document.activeElement as HTMLElement|null;const overflow=document.body.style.overflow;dialog?.showModal();document.body.style.overflow='hidden';return()=>{dialog?.close();document.body.style.overflow=overflow;opener?.focus()}},[]);
 return <dialog ref={ref} className="lab-viewer" aria-label={fa?'نمایش طرح':'Design viewer'} onCancel={e=>{e.preventDefault();onClose()}}>
 <div className="lab-viewer-toolbar"><div><strong>{item.name}</strong><small>{fa?item.fa:item.en}</small></div><button className="museum-back" autoFocus onClick={onClose} aria-label={fa?'بازگشت':'Back'}>{fa?'بازگشت':'Back'}</button></div>
 <div className="lab-viewer-stage" data-fit={true} data-live={true}><div className="museum-live-layout"><Concept key={item.id} {...props}/><MasterpiecePanel key={'master-'+item.id} id={item.id} fa={fa} scenario={scenario} setScenario={setScenario}/></div></div>
 </dialog>
}
