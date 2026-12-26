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
export function EngineStage({work,fa,onPause}:{work:Work;fa:boolean;onPause?:(paused:boolean)=>void}){const ref=useRef<HTMLCanvasElement>(null);const bar=useRef<HTMLDivElement>(null);const runtime=useRef<ReturnType<typeof mountScene>|null>(null);const [paused,setPaused]=useState(false);useEffect(()=>{if(!ref.current)return;const engine=mountScene(ref.current,factories[work.id](fa),work.seconds,p=>{if(bar.current)bar.current.style.transform='scaleX('+p+')'});runtime.current=engine;return()=>{engine.dispose();runtime.current=null}},[work.id,work.seconds,fa]);useEffect(()=>{runtime.current?.pause(paused)},[paused,work.id]);return <div className="engine-stage"><canvas ref={ref} aria-label={fa?'پیش‌نمایش موتور تعاملی':'Interactive engine preview'}/><button className="engine-pause" onClick={()=>{setPaused(!paused);onPause?.(!paused)}} aria-label={paused?(fa?'ادامه':'Resume'):(fa?'توقف':'Pause')}>{paused?'▶':'Ⅱ'}</button><div className="engine-progress" aria-hidden="true"><div ref={bar}/></div></div>}
