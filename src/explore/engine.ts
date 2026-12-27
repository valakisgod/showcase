export type Frame={time:number;progress:number;width:number;height:number;quality:number;pointer:{x:number;y:number;active:boolean};reduced:boolean};
export type Scene={draw:(ctx:CanvasRenderingContext2D,frame:Frame)=>void;dispose?:()=>void};
export function pixelRatio(dpr:number,quality:number){return Math.max(1,Math.min(dpr||1,quality<.8?1.25:2))}
export function frameDelta(previous:number,now:number){return Math.max(0,Math.min(50,now-previous))}
export function loopProgress(time:number,duration:number){return duration>0?(time%duration)/duration:0}
export function mountScene(canvas:HTMLCanvasElement,scene:Scene,seconds:number,onProgress:(p:number)=>void){
 const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)return {dispose:()=>{},pause:(_:boolean)=>{},interact:(_x:number,_y:number)=>{},refresh:()=>{}};
 const motion=matchMedia('(prefers-reduced-motion: reduce)');let raf=0,last=0,time=0,width=1,height=1,quality=1,visible=true,paused=false,dead=false,slow=0,reported=-1;
 const pointer={x:.5,y:.5,active:false};let touch:{id:number;x:number;y:number;moved:boolean}|null=null;
 const resize=()=>{const rect=canvas.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);const ratio=pixelRatio(devicePixelRatio,quality);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0)};
 const render=()=>{const progress=loopProgress(time,seconds*1000);scene.draw(ctx,{time:time/1000,progress,width,height,quality,pointer,reduced:motion.matches});const bucket=Math.floor(progress*100);if(bucket!==reported){reported=bucket;onProgress(progress)}};
 const active=()=>!dead&&!paused&&visible&&!document.hidden&&!motion.matches;
 const tick=(now:number)=>{raf=0;if(!active())return;if(last){const raw=now-last;time+=frameDelta(last,now);slow=raw>24?slow+1:Math.max(0,slow-1);if(slow>45&&quality===1){quality=.65;resize()}}last=now;render();raf=requestAnimationFrame(tick)};
 const sync=()=>{if(raf)cancelAnimationFrame(raf);raf=0;last=0;if(dead)return;if(active())raf=requestAnimationFrame(tick);else if(visible&&!document.hidden)render()};
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});observer.observe(canvas);
 const size=new ResizeObserver(()=>{resize();if(!active())render()});size.observe(canvas);
 const move=(e:PointerEvent)=>{const rect=canvas.getBoundingClientRect();pointer.x=Math.max(0,Math.min(1,(e.clientX-rect.left)/Math.max(1,rect.width)));pointer.y=Math.max(0,Math.min(1,(e.clientY-rect.top)/Math.max(1,rect.height)));if(!active()&&visible&&!document.hidden)render()};
 const down=(e:PointerEvent)=>{if(e.pointerType==='touch'){touch={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};move(e);return}pointer.active=true;move(e)};
 const track=(e:PointerEvent)=>{if(touch?.id===e.pointerId&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)>12)touch.moved=true;move(e)};
 const up=(e:PointerEvent)=>{if(touch?.id===e.pointerId){const tap=!touch.moved&&e.type==='pointerup'&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)<=12;touch=null;if(tap){move(e);pointer.active=true;render()}}pointer.active=false;if(visible&&!document.hidden)render()};
 canvas.addEventListener('pointermove',track);canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointerleave',up);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);resize();render();sync();
 return {refresh:()=>{if(!dead&&visible&&!document.hidden)render()},interact:(x:number,y:number)=>{if(dead)return;pointer.x=x;pointer.y=y;pointer.active=true;render();pointer.active=false;render()},pause:(value:boolean)=>{paused=value;sync()},dispose:()=>{dead=true;if(raf)cancelAnimationFrame(raf);observer.disconnect();size.disconnect();canvas.removeEventListener('pointermove',track);canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointerleave',up);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',sync);scene.dispose?.()}};
}
