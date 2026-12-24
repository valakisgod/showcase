import {lazy,Suspense} from 'react';
import {Showroom} from './showroom/Showroom';
import {CinematicEntrance} from './entrance/CinematicEntrance';
import {useEffect,useState} from 'react';
const RuntimeProfiler=lazy(()=>import('./living/RuntimeProfiler').then(m=>({default:m.RuntimeProfiler})));
export function App(){const [debug]=useState(()=>new URLSearchParams(location.search).get('debug')==='1');const [fa,setFa]=useState(false);useEffect(()=>{document.documentElement.lang=fa?'fa':'en';document.documentElement.dir=fa?'rtl':'ltr'},[fa]);useEffect(()=>{const sync=()=>{document.documentElement.dataset.pageHidden=String(document.hidden)};sync();document.addEventListener('visibilitychange',sync);return()=>{document.removeEventListener('visibilitychange',sync);delete document.documentElement.dataset.pageHidden}},[]);return <main><header><strong>SHOWCASE</strong><button onClick={()=>setFa(v=>!v)}>{fa?'English':'فارسی'}</button></header><CinematicEntrance fa={fa}/><Showroom fa={fa}/>{debug&&<Suspense fallback={null}><RuntimeProfiler fa={fa}/></Suspense>}</main>}
