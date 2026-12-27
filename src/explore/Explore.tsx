import {lazy,Suspense,useEffect,useRef,useState,type PointerEvent} from 'react';
import {works,nextWork} from './works';
import './explore.css';
import {useLikes} from './likes';
import {OrbIcon} from './OrbIcon';
import {createSound} from './sound';
const engineModule=()=>import('./EngineStage');
const EngineStage=lazy(()=>engineModule().then(m=>({default:m.EngineStage})));
const ArtworkCover=lazy(()=>engineModule().then(m=>({default:m.ArtworkCover})));
const linkedIndex=()=>Math.max(0,works.findIndex(w=>location.hash==='#explore/'+w.id));
export function Explore({fa}:{fa:boolean}){
 const [index,setIndex]=useState(linkedIndex),[chaos,setChaos]=useState(false),[immersive,setImmersive]=useState(false),[discover,setDiscover]=useState(false),[genre,setGenre]=useState('All');
 const [paused,setPaused]=useState(false),[reveal,setReveal]=useState(false),[hoveredAction,setHoveredAction]=useState(''),[orbitPoint,setOrbitPoint]=useState({x:170,y:220}),[exiting,setExiting]=useState(false),[heartBurst,setHeartBurst]=useState<{x:number;y:number;id:number}|null>(null);
 const holdTimer=useRef<ReturnType<typeof setTimeout>|null>(null),exitTimer=useRef<ReturnType<typeof setTimeout>|null>(null),burstTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const pointer=useRef<{id:number;x:number;y:number;time:number;corner:boolean;held:boolean;moved:boolean}|null>(null),suppressSwipe=useRef(false),lastTap=useRef<{x:number;y:number;time:number}|null>(null);
 const cancelHold=()=>{if(holdTimer.current!==null){clearTimeout(holdTimer.current);holdTimer.current=null}};
 const closeReveal=()=>{cancelHold();pointer.current=null;setReveal(false);setHoveredAction('')};
 const enterImmersive=()=>{setExiting(false);closeReveal();setImmersive(true)};
 const exitImmersive=()=>{closeReveal();setExiting(true);if(exitTimer.current!==null)clearTimeout(exitTimer.current);exitTimer.current=setTimeout(()=>{setImmersive(false);setExiting(false)},360)};
 useEffect(()=>()=>{cancelHold();if(exitTimer.current!==null)clearTimeout(exitTimer.current);if(burstTimer.current!==null)clearTimeout(burstTimer.current)},[]);
 const start=useRef<number|null>(null);const wheelAt=useRef(0);const [search,setSearch]=useState('');useEffect(()=>{const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old}},[]);
 const work=works[index];const likes=useLikes(work.id);
 useEffect(()=>{setPaused(false);audio.current?.pause(false);closeReveal();setHeartBurst(null);lastTap.current=null},[work.id]);
 const likeFromOrbit=()=>{if(!likes.state||likes.busy)return;setHeartBurst({x:orbitPoint.x,y:orbitPoint.y,id:Date.now()});if(burstTimer.current!==null)clearTimeout(burstTimer.current);burstTimer.current=setTimeout(()=>setHeartBurst(null),650);if(!likes.state.liked)void likes.toggle()};
 const performAction=(action:string)=>{if(action==='like')likeFromOrbit();if(action==='share')void share();if(action==='pause'){const next=!paused;setPaused(next);audio.current?.pause(next)}};
 const onStagePointerDown=(e:PointerEvent<HTMLDivElement>)=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(!(e.target instanceof HTMLCanvasElement))return;
 pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY,time:Date.now(),corner:e.clientX<76&&e.clientY<76,held:false,moved:false};
 /* Canvas long-press intentionally disabled: scene pointer interactions always take priority. */
 };
 const onStagePointerMove=(e:PointerEvent<HTMLDivElement>)=>{const p=pointer.current;if(!p||p.id!==e.pointerId)return;const distance=Math.hypot(e.clientX-p.x,e.clientY-p.y);
 if(distance>14){p.moved=true;if(!p.held)cancelHold()}
 if(p.held){suppressSwipe.current=true;const target=document.elementFromPoint(e.clientX,e.clientY);setHoveredAction(target instanceof Element?(target.closest('[data-immersive-action]')?.getAttribute('data-immersive-action')||''):'')}
 };
 const onStagePointerEnd=(e:PointerEvent<HTMLDivElement>)=>{const p=pointer.current;if(!p||p.id!==e.pointerId)return;cancelHold();pointer.current=null;
 const dx=e.clientX-p.x,dy=e.clientY-p.y;
 if(immersive&&p.corner&&dx>85&&dy>65){suppressSwipe.current=true;exitImmersive();return}
 if(p.held){const target=document.elementFromPoint(e.clientX,e.clientY);const action=target instanceof Element?target.closest('[data-immersive-action]')?.getAttribute('data-immersive-action'):null;closeReveal();if(action)performAction(action);return}
 if(p.moved||Math.hypot(dx,dy)>20||Date.now()-p.time>300){lastTap.current=null;return}
 /* Canvas double-tap intentionally disabled to protect scene-specific interactions. */
 };

 const orbitButtons=useRef<Record<string,HTMLButtonElement|null>>({});
 const orbitPositions=()=>{const rect=document.querySelector('.explore-frame')?.getBoundingClientRect();if(!rect)return [];
 const right=orbitPoint.x>rect.width/2;const up=orbitPoint.y>rect.height/2;
 const angles=right?[135,180,225]:[45,0,-45];
 return ['pause','share','like'].map((id,i)=>({id,x:Math.max(34,Math.min(rect.width-34,orbitPoint.x+Math.cos(angles[i]*Math.PI/180)*95)),y:Math.max(34,Math.min(rect.height-34,orbitPoint.y+(up?-1:1)*Math.sin(angles[i]*Math.PI/180)*95))}));
 };
 const [orbitCoords,setOrbitCoords]=useState<{id:string;x:number;y:number}[]>([]);
 const beginSafeOrbit=(x:number,y:number,pointerId:number)=>{const rect=document.querySelector('.explore-frame')?.getBoundingClientRect();if(!rect)return;const local={x:Math.max(36,Math.min(rect.width-36,x-rect.left)),y:Math.max(36,Math.min(rect.height-36,y-rect.top))};
 pointer.current={id:pointerId,x,y,time:Date.now(),corner:false,held:false,moved:false};setOrbitPoint(local);cancelHold();
 holdTimer.current=setTimeout(()=>{if(pointer.current?.id!==pointerId||pointer.current.moved)return;pointer.current.held=true;const right=local.x>rect.width/2;const up=local.y>rect.height/2;const angles=right?[135,180,225]:[45,0,-45];setOrbitCoords(['pause','share','like'].map((id,i)=>({id,x:Math.max(34,Math.min(rect.width-34,local.x+Math.cos(angles[i]*Math.PI/180)*95)),y:Math.max(34,Math.min(rect.height-34,local.y+(up?-1:1)*Math.sin(angles[i]*Math.PI/180)*95))})));setReveal(true)},350);
 };
 const onSafeOrbitMove=(e:PointerEvent<HTMLButtonElement>)=>{const p=pointer.current;if(!p||p.id!==e.pointerId)return;if(!p.held&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>14){p.moved=true;cancelHold()}if(p.held){const rect=document.querySelector('.explore-frame')?.getBoundingClientRect();if(!rect)return;const x=e.clientX-rect.left,y=e.clientY-rect.top;const hit=orbitCoords.find(o=>Math.hypot(x-o.x,y-o.y)<34);setHoveredAction(hit?.id||'')}};
 const onSafeOrbitEnd=(e:PointerEvent<HTMLButtonElement>)=>{const p=pointer.current;if(!p||p.id!==e.pointerId)return;const wasHeld=p.held;const rect=document.querySelector('.explore-frame')?.getBoundingClientRect();const hit=wasHeld&&rect?orbitCoords.find(o=>Math.hypot(e.clientX-rect.left-o.x,e.clientY-rect.top-o.y)<34):null;closeReveal();if(hit)performAction(hit.id)};
 const [introOpen,setIntroOpen]=useState(true),[introCycle,setIntroCycle]=useState(0);
 useEffect(()=>{setIntroOpen(true);if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timeout=window.setTimeout(()=>setIntroOpen(false),3800);return()=>window.clearTimeout(timeout)},[work.id,introCycle]);
 const [shareStatus,setShareStatus]=useState('');const [shareUrl,setShareUrl]=useState('');
 useEffect(()=>{const sync=()=>{if(location.hash==='#explore'||location.hash.startsWith('#explore/')){setIndex(linkedIndex());setDiscover(false)}};window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[]);
 useEffect(()=>{setShareStatus('');setShareUrl('')},[work.id,discover]);
 const share=async()=>{const url=new URL(location.href);url.hash='explore/'+work.id;const value=url.href;try{if(navigator.share){await navigator.share({title:fa?work.fa:work.name,url:value});return}await navigator.clipboard.writeText(value);setShareStatus(fa?'لینک کپی شد':'Link copied')}catch(e){if(e instanceof DOMException&&e.name==='AbortError')return;setShareUrl(value)}};
 const audio=useRef<ReturnType<typeof createSound>|null>(null);const [sound,setSound]=useState(false),[haptic,setHaptic]=useState(false),[soundError,setSoundError]=useState(false);const soundRequest=useRef(0);
 useEffect(()=>()=>{soundRequest.current++;audio.current?.dispose();audio.current=null},[]);
 useEffect(()=>{audio.current?.world(discover?'':work.id)},[discover,work.id]);
 const toggleSound=async()=>{const request=++soundRequest.current;if(sound){audio.current?.disable();setSound(false);return}try{if(!audio.current)audio.current=createSound();const a=audio.current;a.world(discover?'':work.id);await a.enable();if(request!==soundRequest.current){a.disable();return}setSound(true);setSoundError(false)}catch{if(request===soundRequest.current){setSound(false);setSoundError(true)}}};
 const sensoryTouch=()=>{audio.current?.touch();if(haptic&&typeof navigator.vibrate==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)navigator.vibrate(12)};
 const next=()=>setIndex(i=>nextWork(i,works.length,chaos));
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.target instanceof HTMLElement&&e.target.closest('button,input,select'))return;if(discover)return;if(e.key==='ArrowDown'){e.preventDefault();setIndex(i=>nextWork(i,works.length,chaos))}if(e.key==='ArrowUp'){e.preventDefault();setIndex(i=>(i+works.length-1)%works.length)}if(e.key==='Escape'&&immersive)exitImmersive()};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[chaos,discover,immersive]);

 return <section className="explore" data-immersive={immersive} data-exiting={exiting} data-reveal={reveal} data-discover={discover} aria-label={fa?'اکسپلور زنده':'Living Explore'}>
 <header className="explore-head"><div className="explore-wordmark"><small>SHOWCASE / LIVING ART</small><strong>EXPLORE ∞</strong></div></header>
 {discover?<div className="explore-discover-scroll"><div className="explore-discover-title"><h2>{fa?'جهان‌های ناشناخته':'Discover worlds'}</h2><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={fa?'جستجوی اثر…':'Find an artwork…'} aria-label={fa?'جستجوی اثر':'Search artworks'}/></div><div className="explore-filters">{['All','Fantasy','Dark','Comedy','Surreal'].map((g,i)=><button key={g} aria-pressed={genre===g} onClick={()=>setGenre(g)}>{fa?['همه','فانتزی','تاریک','طنز','سوررئال'][i]:g}</button>)}</div><div className="explore-grid">{works.map((w,i)=>({w,i})).filter(({w})=>(genre==='All'||w.genre===genre)&&(!search.trim()||(w.name+' '+w.fa+' '+w.genre+' '+w.genreFa).toLowerCase().includes(search.trim().toLowerCase()))).map(({w,i})=><button key={w.id} onClick={()=>{setIndex(i);setDiscover(false)}}><span className="explore-poster" data-world={w.id} aria-hidden="true"><Suspense fallback={null}><ArtworkCover work={w} fa={fa}/></Suspense><b>{String(i+1).padStart(2,'0')}</b></span><strong>{fa?w.fa:w.name}</strong><small>{fa?w.genreFa:w.genre} · {w.seconds}s</small></button>)}</div></div>:<div className="explore-frame" onContextMenu={e=>{if(immersive)e.preventDefault()}} onPointerDown={onStagePointerDown} onPointerMove={onStagePointerMove} onPointerUp={onStagePointerEnd} onPointerCancel={closeReveal} onWheel={e=>{if(Math.abs(e.deltaY)<25||Date.now()-wheelAt.current<650)return;wheelAt.current=Date.now();if(e.deltaY>0)next();else setIndex(i=>(i+works.length-1)%works.length)}} onTouchStart={e=>{start.current=e.touches[0].clientY}} onTouchEnd={e=>{if(suppressSwipe.current){suppressSwipe.current=false;start.current=null;return}if(start.current===null)return;const d=start.current-e.changedTouches[0].clientY;start.current=null;if(Math.abs(d)>65){if(d>0)next();else setIndex(i=>(i+works.length-1)%works.length)}}} onTouchCancel={()=>{start.current=null}}>
 <div key={work.id} className="explore-poster explore-stage explore-world-enter" data-world={work.id} onClick={e=>{if(e.target instanceof HTMLCanvasElement)sensoryTouch()}}><Suspense fallback={<span role="status">{fa?'در حال بارگذاری…':'Loading…'}</span>}><EngineStage key={work.id} work={work} fa={fa} paused={paused} onPause={next=>{setPaused(next);audio.current?.pause(next)}}/></Suspense><div className="explore-portal" aria-hidden="true"><i/><b/></div></div>
 <div className="explore-intro" data-open={introOpen}>
 <button type="button" className="explore-live-mark" aria-expanded={introOpen} aria-controls="explore-work-detail" aria-label={fa?'نمایش یا پنهان کردن اطلاعات اثر':'Toggle artwork details'} onTouchStart={e=>e.stopPropagation()} onTouchEnd={e=>e.stopPropagation()} onClick={()=>{if(introOpen)setIntroOpen(false);else setIntroCycle(v=>v+1)}}><i aria-hidden="true"/>LIVE ART <span aria-hidden="true">/</span> {String(index+1).padStart(3,'0')}</button>
 <div id="explore-work-detail" className="explore-caption" aria-hidden={!introOpen}><small>{fa?work.genreFa:work.genre} · {work.seconds}s</small><h2>{fa?work.fa:work.name}</h2><span className="explore-hint">{fa?'لمس برای تعامل':'Touch to interact'}</span></div>
 </div>
 <aside className="explore-actions" onTouchStart={e=>e.stopPropagation()} onTouchEnd={e=>e.stopPropagation()}><button data-orb="sound" aria-label={fa?'صدا':'Sound'} aria-pressed={sound} onClick={()=>void toggleSound()}><OrbIcon kind="sound"/></button><button data-orb="orbit" disabled={typeof navigator.vibrate!=='function'} aria-label={fa?'لرزش':'Haptics'} aria-pressed={haptic} onClick={()=>setHaptic(v=>!v)}><OrbIcon kind="orbit"/></button><div className="explore-like"><button data-orb="heart" aria-label={likes.state?.liked?(fa?'پس گرفتن لایک':'Unlike'):(fa?'پسندیدن':'Like')} aria-pressed={!!likes.state?.liked} disabled={!likes.state||likes.busy} onClick={()=>void likes.toggle()}><span key={likes.pulse} className={likes.pulse?'orb-pulse':''}><OrbIcon kind="heart"/></span></button><span className="like-counter" aria-live="polite" title={likes.error?(fa?'خطای اتصال':'Connection error'):undefined}><span key={work.id+':'+likes.state?.count}>{likes.state?likes.state.count.toLocaleString(fa?'fa-IR':'en-US'):'—'}</span></span></div><button data-orb="share" aria-label={fa?'اشتراک اثر':'Share artwork'} onClick={()=>void share()}><OrbIcon kind="share"/></button><button data-orb="dimension" aria-label={fa?'حالت سینمایی':'Immersive mode'} onClick={enterImmersive}><OrbIcon kind="dimension"/></button></aside>{shareStatus&&<span role="status" className="explore-share-status">{shareStatus}</span>}{shareUrl&&<div className="explore-share-status"><input aria-label={fa?'لینک اثر':'Artwork link'} readOnly value={shareUrl} onFocus={e=>e.target.select()}/><button onClick={()=>setShareUrl('')}>×</button></div>}{soundError&&<span role="status" className="explore-hint">{fa?'صدا در دسترس نیست':'Audio unavailable'}</span>}<div className="explore-swipe-hint" aria-hidden="true">⌃</div>
 {heartBurst&&<div key={heartBurst.id} className="explore-double-heart" style={{left:heartBurst.x,top:heartBurst.y}} aria-hidden="true">♥</div>}
 {immersive&&<><button type="button" className="explore-exit" aria-label={fa?'خروج از تمام صفحه':'Exit immersive mode'} onClick={exitImmersive}><span aria-hidden="true">↙</span></button>
 <div className="immersive-sound"><button type="button" aria-label={fa?'صدا؛ نگه‌دار برای منوی هلالی':'Sound; hold for orbit menu'} aria-pressed={sound} onPointerDown={e=>{e.stopPropagation();beginSafeOrbit(e.clientX,e.clientY,e.pointerId);e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={onSafeOrbitMove} onPointerUp={e=>{const held=!!pointer.current?.held;onSafeOrbitEnd(e);if(!held&&!pointer.current?.moved)void toggleSound()}} onPointerCancel={closeReveal} onContextMenu={e=>e.preventDefault()}><OrbIcon kind="sound"/></button></div>
 <div className="immersive-orbs orbit-radial" data-open={reveal} aria-hidden={!reveal} style={{left:0,top:0,right:'auto'}}>{orbitCoords.map(o=><button key={o.id} type="button" className={o.id==='like'?'orbit-like':''} data-immersive-action={o.id} data-selected={hoveredAction===o.id} style={{position:'absolute',left:o.x,top:o.y,transform:'translate(-50%,-50%)'}} aria-label={o.id==='like'?(fa?'لایک':'Like'):o.id==='share'?(fa?'اشتراک اثر':'Share artwork'):(paused?(fa?'ادامه پخش':'Resume artwork'):(fa?'توقف پخش':'Pause artwork'))} onClick={()=>performAction(o.id)}>{o.id==='like'?<OrbIcon kind="heart"/>:o.id==='share'?<OrbIcon kind="share"/>:(paused?'▶':'Ⅱ')}</button>)}</div></>}
 </div>}
 <nav className="explore-dock" aria-label={fa?'ناوبری اکسپلور':'Explore navigation'}><button aria-pressed={!discover} onClick={()=>{setDiscover(false)}}>◎ <span>{fa?'آثار':'Feed'}</span></button><button aria-pressed={discover} onClick={()=>{setDiscover(true)}}>▦ <span>{fa?'کشف':'Discover'}</span></button><button aria-pressed={chaos} onClick={()=>{setChaos(v=>!v);setDiscover(false)}}>⤨ <span>{fa?'آشوب':'Chaos'}</span></button></nav>
 </section>
}
