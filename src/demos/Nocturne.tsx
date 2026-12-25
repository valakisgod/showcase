import {useState,useRef} from 'react';
import {works,initialComposition,captureEdition,changeComposition,type Edition,type WorkId} from './NocturneModel';
import {NocturneEditions} from './NocturneEditions';
import {NocturneCurator} from './NocturneCurator';
import {NocturneControls} from './NocturneControls';
import {NocturneChamber} from './NocturneChamber';
import {NocturneArtwork} from './NocturneArtwork';
import './nocturne.css';
export function Nocturne({fa}:{fa:boolean}){
 const [composition,C]=useState(()=>initialComposition());const [editions,E]=useState<Edition[]>([]),editionId=useRef(1);const [immersive,I]=useState(false);const [route,Q]=useState<WorkId[]>(()=>works.map(w=>w.id)),[curated,T]=useState(false);const step=(delta:number)=>C(c=>{const ids=curated&&route.length?route:works.map(w=>w.id);const index=ids.indexOf(c.work);return initialComposition(ids[index<0?0:(index+delta+ids.length)%ids.length])});const t=(en:string,f:string)=>fa?f:en;const w=works.find(w=>w.id===composition.work)??works[0];
 if(immersive)return <section className="nocturne" dir={fa?'rtl':'ltr'}><NocturneChamber route={curated&&route.length?route:works.map(w=>w.id)} composition={composition} fa={fa} onClose={()=>{I(false);T(false)}} onStep={step} onMotion={()=>C(c=>({...c,motion:!c.motion}))}/></section>;
 return <section className="nocturne" dir={fa?'rtl':'ltr'}><header><div><h2>NOCTURNE</h2><small>{t('THE ART OF IMMERSION','هنر غوطه‌وری')}</small></div><small>058 / MASTERPIECE</small></header><NocturneArtwork composition={composition} fa={fa}/><h3>{fa?w.fa:w.en}</h3><button className="nocturne-enter" onClick={()=>{T(false);I(true)}}>{t('Enter immersion','ورود به نمایش سینمایی')}</button><nav aria-label={t('Artworks','آثار هنری')}>{works.map(w=><button key={w.id} aria-pressed={composition.work===w.id} onClick={()=>C(initialComposition(w.id))}>{fa?w.fa:w.en}</button>)}</nav><NocturneControls composition={composition} fa={fa} onChange={C}/><NocturneCurator route={route} fa={fa} onChange={Q} onStart={()=>{if(route.length){C(initialComposition(route[0]));T(true);I(true)}}}/><NocturneEditions composition={composition} editions={editions} fa={fa} onCapture={()=>{const id=editionId.current++;E(old=>captureEdition(old,id,composition))}} onRestore={c=>C(old=>changeComposition(old,c))} onRemove={id=>E(old=>old.filter(e=>e.id!==id))}/><footer>{t('Original procedural digital artworks.','آثار دیجیتال برداری اختصاصی.')}</footer></section>
}
