import {useRef,useState} from 'react';
import './void.css';
import {useVoidMotion} from './useVoidMotion';

const worlds=[
  {id:'fashion',name:'ÉLAN',color:'#d5b48d',en:'Fashion',fa:'مد و پوشاک'},
  {id:'assistant',name:'SENTIENT',color:'#b48aff',en:'AI assistant',fa:'دستیار هوشمند'},
  {id:'analytics',name:'NEXORA',color:'#79aaff',en:'Analytics',fa:'تحلیل داده'}
];

export function VoidStage({fa}:{fa:boolean}){
  const [active,setActive]=useState(1);
  const ref=useRef<HTMLDivElement>(null);
  useVoidMotion(ref);
  return <div ref={ref} className="void-stage gateway-stage" style={{background:'radial-gradient(ellipse at center,'+worlds[active].color+'26,transparent 70%)'}}>
    <div className="gateway-stage-head"><span>{fa?'دروازه نمایشگاه':'SHOWROOM GATEWAY'}</span><span>{fa?'زنده / ۰۳ جهان':'LIVE / 03 NODES'}</span></div>
    <div className="void-orbit" aria-hidden="true"/>
    <div className="void-worlds">{worlds.map((w,i)=><a key={w.id} className="void-world" data-active={active===i} style={{borderColor:w.color,color:w.color}} href={'#demo-'+w.id} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();window.dispatchEvent(new CustomEvent('showcase:reveal',{detail:w.id}))}} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)}><small>{w.name}</small><div className={'void-art void-art-'+w.id} aria-hidden="true"><i/><i/><i/><i/></div><span>{fa?w.fa:w.en} ↗</span></a>)}</div>
    <small className="void-caption">{fa?'جهان‌های دیجیتال':'DIGITAL WORLDS / 01—03'}</small>
  </div>;
}
