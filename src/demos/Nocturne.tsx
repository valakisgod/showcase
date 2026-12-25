import {useState,useRef,useEffect} from 'react';
import {works,initialComposition,captureEdition,changeComposition,type Edition,type WorkId} from './NocturneModel';
import {NocturneEditions} from './NocturneEditions';
import {NocturneCurator} from './NocturneCurator';
import {NocturneControls} from './NocturneControls';
import {NocturneChamber} from './NocturneChamber';
import {NocturneArtwork} from './NocturneArtwork';
import './nocturne.css';
const tabs=[['gallery','Gallery','گالری'],['studio','Studio','استودیو'],['curator','Curator','چیدمان'],['editions','Editions','مجموعه']] as const;
export function Nocturne({fa}:{fa:boolean}){
 const [composition,C]=useState(()=>initialComposition());const [editions,E]=useState<Edition[]>([]),editionId=useRef(1);const [immersive,I]=useState(false);const [route,Q]=useState<WorkId[]>(()=>works.map(w=>w.id)),[curated,T]=useState(false);const [tab,B]=useState<typeof tabs[number][0]>('gallery');const opener=useRef<HTMLElement|null>(null);
 useEffect(()=>{if(!immersive&&opener.current){opener.current.focus({preventScroll:true});opener.current=null}},[immersive]);
 const enter=(custom:boolean)=>{opener.current=document.activeElement instanceof HTMLElement?document.activeElement:null;T(custom);I(true)};
 const step=(delta:number)=>C(c=>{const ids=curated&&route.length?route:works.map(w=>w.id);const index=ids.indexOf(c.work);return initialComposition(ids[index<0?0:(index+delta+ids.length)%ids.length])});const t=(en:string,f:string)=>fa?f:en;const w=works.find(w=>w.id===composition.work)??works[0];
 return <section className="nocturne" dir={fa?'rtl':'ltr'}>
 <div className="nocturne-workspace" hidden={immersive}>
 <header><div className="nocturne-brand"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="24" r="21" stroke="currentColor" fill="none" strokeDasharray="2 4"/><path d="M24 5L39 19L33 38H15L9 19Z M24 5V25L39 19M24 25L33 38M24 25L15 38M24 25L9 19" fill="none" stroke="currentColor"/></svg><div><h2>NOCTURNE</h2><small>{t('THE ART OF IMMERSION','هنر غوطه‌وری')}</small></div></div><small>058 / MASTERPIECE</small></header>
 <nav className="nocturne-tabs" aria-label={t('Workspaces','محیط‌های کاری')}>{tabs.map(([id,en,f])=><button key={id} aria-pressed={tab===id} onClick={()=>B(id)}>{t(en,f)}</button>)}</nav>
 <div className="nocturne-summary"><span>{t('Artworks','آثار')} · {works.length}</span><span>{t('Route','مسیر')} · {route.length}</span><span>{t('Editions','نسخه‌ها')} · {editions.length}/6</span></div>
 <div className="nocturne-workspace-panel" hidden={tab!=='gallery'&&tab!=='studio'}><NocturneArtwork composition={immersive?{...composition,motion:false}:composition} fa={fa}/><h3>{fa?w.fa:w.en}</h3><button className="nocturne-enter" onClick={()=>enter(false)}>{t('Enter immersion','ورود به نمایش سینمایی')}</button><nav aria-label={t('Artworks','آثار هنری')}>{works.map(w=><button key={w.id} aria-pressed={composition.work===w.id} onClick={()=>C(c=>c.work===w.id?c:initialComposition(w.id))}>{fa?w.fa:w.en}</button>)}</nav></div>
 <div className="nocturne-workspace-panel" hidden={tab!=='studio'}><NocturneControls composition={composition} fa={fa} onChange={C}/><button disabled={editions.length>=6} onClick={()=>{const id=editionId.current++;E(old=>captureEdition(old,id,composition))}}>{t('Capture edition','ثبت نسخه')} · {editions.length}/6</button></div>
 <div className="nocturne-workspace-panel" hidden={tab!=='curator'}><NocturneCurator route={route} fa={fa} onChange={Q} onStart={()=>{if(route.length){C(c=>c.work===route[0]?c:initialComposition(route[0]));enter(true)}}}/></div>
 <div className="nocturne-workspace-panel" hidden={tab!=='editions'}><NocturneEditions composition={composition} editions={editions} fa={fa} onCapture={()=>{const id=editionId.current++;E(old=>captureEdition(old,id,composition))}} onRestore={c=>{C(old=>changeComposition(old,c));B('studio')}} onRemove={id=>E(old=>old.filter(e=>e.id!==id))}/></div>
 <footer>{t('Original procedural digital artworks.','آثار دیجیتال برداری اختصاصی.')}</footer></div>
 {immersive&&<NocturneChamber route={curated&&route.length?route:works.map(w=>w.id)} composition={composition} fa={fa} onClose={()=>{I(false);T(false)}} onStep={step} onMotion={()=>C(c=>({...c,motion:!c.motion}))}/>}
 </section>
}
