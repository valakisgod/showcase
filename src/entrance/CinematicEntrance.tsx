import {LivingScene} from '../living/LivingScene';
import './entrance.css';
import {VoidStage} from './VoidStage';
import {useEffect,useRef} from 'react';

export function CinematicEntrance({fa}:{fa:boolean}){
  const heroRef=useRef<HTMLElement|null>(null);

  useEffect(()=>{
    const hero=heroRef.current;
    if(!hero||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;

    let raf=0;
    let tiltX=0;
    let tiltY=0;
    let glowX=50;
    let glowY=50;
    let hoverScale=1;

    const clamp=(value:number,min:number,max:number)=>Math.min(max,Math.max(min,value));
    const apply=()=>{
      raf=0;
      hero.style.setProperty('--hero-tilt-x',tiltX+'deg');
      hero.style.setProperty('--hero-tilt-y',tiltY+'deg');
      hero.style.setProperty('--hero-glow-x',glowX+'%');
      hero.style.setProperty('--hero-glow-y',glowY+'%');
      hero.style.setProperty('--hero-hover-scale',String(hoverScale));
    };
    const schedule=()=>{
      if(!raf)raf=requestAnimationFrame(apply);
    };
    const move=(event:PointerEvent)=>{
      if(event.pointerType!=='mouse'&&event.pointerType!=='pen')return;
      const rect=hero.getBoundingClientRect();
      const x=clamp((event.clientX-(rect.left+rect.width/2))/rect.width,-.5,.5);
      const y=clamp((event.clientY-(rect.top+rect.height/2))/rect.height,-.5,.5);
      tiltX=clamp(x*6,-3,3);
      tiltY=clamp(y*-4,-2,2);
      glowX=50+x*56;
      glowY=50+y*48;
      schedule();
    };
    const enter=(event:PointerEvent)=>{
      if(event.pointerType==='mouse'||event.pointerType==='pen'){
        hoverScale=1.003;
        schedule();
      }
    };
    const leave=()=>{
      tiltX=0;
      tiltY=0;
      glowX=50;
      glowY=50;
      hoverScale=1;
      schedule();
    };

    hero.addEventListener('pointermove',move,{passive:true});
    hero.addEventListener('pointerenter',enter,{passive:true});
    hero.addEventListener('pointerleave',leave,{passive:true});
    return()=>{
      hero.removeEventListener('pointermove',move);
      hero.removeEventListener('pointerenter',enter);
      hero.removeEventListener('pointerleave',leave);
      if(raf)cancelAnimationFrame(raf);
    };
  },[]);

  return <section ref={heroRef} className="cinematic" aria-labelledby="entrance-title"><LivingScene/><div className="cinematic-frame" aria-hidden="true"/><div className="cinematic-corner cinematic-corner-top" aria-hidden="true"/><div className="cinematic-corner cinematic-corner-bottom" aria-hidden="true"/><div className="cinematic-copy"><p className="eyebrow">SHOWCASE / DIGITAL STUDIO</p><h1 id="entrance-title">{fa?'فراتر از یک وب‌سایت':'Beyond the ordinary.'}</h1><p>{fa?'تجربه‌های دیجیتال، طراحی‌شده برای زندگی.':'Digital experiences, designed to come alive.'}</p><a className="entrance-cta" href="#gallery">{fa?'ورود به گالری':'Enter the showroom'} <span aria-hidden="true">↗</span></a></div><VoidStage fa={fa}/><div className="gateway-status" aria-label={fa?'وضعیت گالری':'Showroom status'}><span className="gateway-status-live"><i aria-hidden="true"/>{fa?'گالری زنده':'LIVE SHOWROOM'}</span><span>{fa?'۶۰ تجربه':'60 EXPERIENCES'}</span><span>{fa?'۱۲ جهان':'12 WORLDS'}</span><span>{fa?'آماده ورود':'READY TO ENTER'}</span></div><div className="cinematic-signature">{fa?'۱۲ تجربه دیجیتال · یک استودیو':'12 DIGITAL EXPERIENCES · ONE STUDIO'}</div><div className="cinematic-index" aria-hidden="true">01 / EXPERIENCE</div></section>;
}
