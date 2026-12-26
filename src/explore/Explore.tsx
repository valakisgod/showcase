import {useEffect,useRef,useState} from 'react';
import {works,nextWork} from './works';
import './explore.css';
export function Explore({fa}:{fa:boolean}){
 const [index,setIndex]=useState(0),[chaos,setChaos]=useState(false),[immersive,setImmersive]=useState(false),[discover,setDiscover]=useState(false),[saved,setSaved]=useState<string[]>([]),[onlySaved,setOnlySaved]=useState(false),[genre,setGenre]=useState('All');
 const start=useRef<number|null>(null);
 const work=works[index];
 const next=()=>setIndex(i=>nextWork(i,works.length,chaos));
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.target instanceof HTMLElement&&e.target.closest('button,input,select'))return;if(e.key==='ArrowDown'){e.preventDefault();setIndex(i=>nextWork(i,works.length,chaos))}if(e.key==='ArrowUp'){e.preventDefault();setIndex(i=>(i+works.length-1)%works.length)}if(e.key==='Escape')setImmersive(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[chaos]);
 const toggleSave=()=>setSaved(s=>s.includes(work.id)?s.filter(id=>id!==work.id):[...s,work.id]);
 return <section className="explore" data-immersive={immersive} aria-label={fa?'اکسپلور زنده':'Living Explore'}>
 <header className="explore-head"><strong>EXPLORE ∞</strong><button aria-pressed={chaos} onClick={()=>setChaos(v=>!v)}>⤨ {fa?'آشوب':'Chaos'}</button><button aria-pressed={discover} onClick={()=>setDiscover(v=>!v)}>{discover?(fa?'نمایش':'Feed'):(fa?'کشف آثار':'Discover')}</button></header>
 {discover?<><div className="explore-filters"><button aria-pressed={onlySaved} onClick={()=>setOnlySaved(v=>!v)}>{fa?'ذخیره‌ها':'Saved'}</button>{['All','Fantasy','Dark','Comedy','Surreal'].map((g,i)=><button key={g} aria-pressed={genre===g} onClick={()=>setGenre(g)}>{fa?['همه','فانتزی','تاریک','طنز','سوررئال'][i]:g}</button>)}</div><div className="explore-grid">{works.map((w,i)=>({w,i})).filter(({w})=>(genre==='All'||w.genre===genre)&&(!onlySaved||saved.includes(w.id))).map(({w,i})=><button key={w.id} onClick={()=>{setIndex(i);setDiscover(false)}}><span className="explore-poster" data-world={w.id} aria-hidden="true"/><strong>{fa?w.fa:w.name}</strong><small>{fa?w.genreFa:w.genre} · {w.seconds}s</small></button>)}</div></>:<div className="explore-frame" onTouchStart={e=>{start.current=e.touches[0].clientY}} onTouchEnd={e=>{if(start.current===null)return;const d=start.current-e.changedTouches[0].clientY;start.current=null;if(Math.abs(d)>65){if(d>0)next();else setIndex(i=>(i+works.length-1)%works.length)}}} onTouchCancel={()=>{start.current=null}}>
 <div className="explore-poster explore-stage" data-world={work.id}><span className="explore-placeholder">{fa?'پیش‌نمایش ساختاری؛ اثر در دست ساخت':'Structural preview · artwork in development'}</span></div>
 <div className="explore-caption"><small>{fa?work.genreFa:work.genre} / {work.seconds}s</small><h2>{fa?work.fa:work.name}</h2></div>
 <aside className="explore-actions"><button aria-label={fa?'ذخیره اثر':'Save artwork'} aria-pressed={saved.includes(work.id)} onClick={toggleSave}>{saved.includes(work.id)?'♥':'♡'}</button><button aria-label={fa?'حالت سینمایی':'Immersive mode'} onClick={()=>setImmersive(v=>!v)}>⛶</button><button aria-label={fa?'اثر قبلی':'Previous artwork'} onClick={()=>setIndex(i=>(i+works.length-1)%works.length)}>↑</button><button aria-label={fa?'اثر بعدی':'Next artwork'} onClick={next}>↓</button></aside>
 {immersive&&<button className="explore-exit" onClick={()=>setImmersive(false)}>{fa?'بازگشت':'Back'}</button>}
 </div>}
 </section>
}
