import {CinematicEntrance} from './entrance/CinematicEntrance';
import {useEffect,useState} from 'react';
export function App(){const [fa,setFa]=useState(false);useEffect(()=>{document.documentElement.lang=fa?'fa':'en';document.documentElement.dir=fa?'rtl':'ltr'},[fa]);return <main><header><strong>SHOWCASE</strong><button onClick={()=>setFa(v=>!v)}>{fa?'English':'فارسی'}</button></header><CinematicEntrance fa={fa}/><article id="gallery"><h2>{fa?'گالری':'Showroom'}</h2><p>{fa?'نمونه‌های تعاملی به‌زودی اضافه می‌شوند.':'Interactive demos are coming soon.'}</p></article></main>}
