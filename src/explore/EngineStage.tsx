import {useEffect,useRef,useState} from 'react';
import {mountScene,type Scene} from './engine';
import {chessScene} from './ChessScene';
import {eyeScene} from './EyeScene';
import {mondayScene} from './MondayScene';
import {planetScene} from './PlanetScene';
import {deathScene} from './DeathScene';
import {helloScene} from './HelloScene';
import type {Work} from './works';
const factories:Record<Work['id'],(fa:boolean)=>Scene>={hello:helloScene,death:deathScene,planet:planetScene,monday:mondayScene,eye:eyeScene,chess:chessScene};
export function EngineStage({work,fa,onPause}:{work:Work;fa:boolean;onPause?:(paused:boolean)=>void}){const ref=useRef<HTMLCanvasElement>(null);const bar=useRef<HTMLDivElement>(null);const runtime=useRef<ReturnType<typeof mountScene>|null>(null);const [paused,setPaused]=useState(false);useEffect(()=>{if(!ref.current)return;const engine=mountScene(ref.current,factories[work.id](fa),work.seconds,p=>{if(bar.current)bar.current.style.transform='scaleX('+p+')'});runtime.current=engine;return()=>{engine.dispose();runtime.current=null}},[work.id,work.seconds,fa]);useEffect(()=>{runtime.current?.pause(paused)},[paused,work.id]);return <div className="engine-stage"><canvas ref={ref} tabIndex={0} onKeyDown={e=>{const n=Number(e.key);if(!['1','2','3','Enter',' '].includes(e.key))return;e.preventDefault();e.stopPropagation();const rect=ref.current?.getBoundingClientRect();if(!rect)return;const s=Math.min(rect.width/360,rect.height/640);const branch=work.id==='monday'||work.id==='chess';const x=branch&&n>=1&&n<=3?70+(n-1)*108:180;const y=branch?work.id==='monday'?520:550:300;runtime.current?.interact((x*s+(rect.width-360*s)/2)/rect.width,(y*s+(rect.height-640*s)/2)/rect.height)}} aria-label={fa?'اثر تعاملی؛ ورود برای تعامل، ۱ تا ۳ برای انتخاب مسیر':'Interactive artwork; Enter to interact, 1–3 to choose a branch'}/><button className="engine-pause" onClick={()=>{setPaused(!paused);onPause?.(!paused)}} aria-label={paused?(fa?'ادامه':'Resume'):(fa?'توقف':'Pause')}>{paused?'▶':'Ⅱ'}</button><div className="engine-progress" aria-hidden="true"><div ref={bar}/></div></div>}
