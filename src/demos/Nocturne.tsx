import {useState} from 'react';
import {works,initialComposition} from './NocturneModel';
import {NocturneArtwork} from './NocturneArtwork';
import './nocturne.css';
export function Nocturne({fa}:{fa:boolean}){
 const [composition,C]=useState(()=>initialComposition());const t=(en:string,f:string)=>fa?f:en;const w=works.find(w=>w.id===composition.work)??works[0];
 return <section className="nocturne" dir={fa?'rtl':'ltr'}><header><div><h2>NOCTURNE</h2><small>{t('THE ART OF IMMERSION','هنر غوطه‌وری')}</small></div><small>058 / MASTERPIECE</small></header><NocturneArtwork composition={composition} fa={fa}/><h3>{fa?w.fa:w.en}</h3><nav aria-label={t('Artworks','آثار هنری')}>{works.map(w=><button key={w.id} aria-pressed={composition.work===w.id} onClick={()=>C(initialComposition(w.id))}>{fa?w.fa:w.en}</button>)}</nav><footer>{t('Original procedural digital artworks.','آثار دیجیتال برداری اختصاصی.')}</footer></section>
}
