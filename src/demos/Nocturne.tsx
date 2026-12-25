import {useState} from 'react';
import {works,initialComposition} from './NocturneModel';
import {NocturneControls} from './NocturneControls';
import {NocturneChamber} from './NocturneChamber';
import {NocturneArtwork} from './NocturneArtwork';
import './nocturne.css';
export function Nocturne({fa}:{fa:boolean}){
 const [composition,C]=useState(()=>initialComposition());const [immersive,I]=useState(false);const step=(delta:number)=>C(c=>initialComposition(works[(works.findIndex(w=>w.id===c.work)+delta+works.length)%works.length].id));const t=(en:string,f:string)=>fa?f:en;const w=works.find(w=>w.id===composition.work)??works[0];
 if(immersive)return <section className="nocturne" dir={fa?'rtl':'ltr'}><NocturneChamber composition={composition} fa={fa} onClose={()=>I(false)} onStep={step} onMotion={()=>C(c=>({...c,motion:!c.motion}))}/></section>;
 return <section className="nocturne" dir={fa?'rtl':'ltr'}><header><div><h2>NOCTURNE</h2><small>{t('THE ART OF IMMERSION','هنر غوطه‌وری')}</small></div><small>058 / MASTERPIECE</small></header><NocturneArtwork composition={composition} fa={fa}/><h3>{fa?w.fa:w.en}</h3><button className="nocturne-enter" onClick={()=>I(true)}>{t('Enter immersion','ورود به نمایش سینمایی')}</button><nav aria-label={t('Artworks','آثار هنری')}>{works.map(w=><button key={w.id} aria-pressed={composition.work===w.id} onClick={()=>C(initialComposition(w.id))}>{fa?w.fa:w.en}</button>)}</nav><NocturneControls composition={composition} fa={fa} onChange={C}/><footer>{t('Original procedural digital artworks.','آثار دیجیتال برداری اختصاصی.')}</footer></section>
}
