import type {Scene} from './engine';

/** INFINITUM IV — Reality Fracture: recursive mirrors and camera-space discontinuities. */
export const FRACTURE_REALITIES=[
 {en:'Mirror of Ash',fa:'آینه خاکستر',sky:'#170f2b',glow:'#d6a0ff'},
 {en:'The Submerged Reflection',fa:'بازتاب غرق‌شده',sky:'#082b3d',glow:'#81e9ec'},
 {en:'Crimson Elsewhere',fa:'ناکجای سرخ',sky:'#351321',glow:'#ff9ca2'},
 {en:'The Golden Rift',fa:'شکاف طلایی',sky:'#2c2333',glow:'#ffdc95'},
 {en:'The Blue Absence',fa:'غیاب آبی',sky:'#111d3a',glow:'#9bbdff'},
] as const;
export function fractureWorld(depth:number){return ((depth%FRACTURE_REALITIES.length)+FRACTURE_REALITIES.length)%FRACTURE_REALITIES.length}
export function fractureEase(t:number){const x=Math.max(0,Math.min(1,t));return x*x*(3-2*x)}
export function fractureKind(depth:number){return ((depth%3)+3)%3}
export function infinitumFractureScene(fa:boolean):Scene{
 let depth=0,from=0,to=0,phase=0,last=0,held=false,mode=0;
 const paint=(c:CanvasRenderingContext2D,d:number,time:number,quality:number,reduced:boolean,zoom:number)=>{
  const w=FRACTURE_REALITIES[fractureWorld(d)],kind=fractureKind(d);
  c.fillStyle=w.sky;c.fillRect(-560,-820,1120,1640);
  const haze=c.createRadialGradient(0,0,10,0,0,460);haze.addColorStop(0,w.glow+'4c');haze.addColorStop(1,w.sky);c.fillStyle=haze;c.fillRect(-560,-820,1120,1640);
  c.save();c.scale(zoom,zoom);
  const count=quality<.8?6:9;
  for(let i=0;i<count;i++){
   const k=Math.pow(.78,i),wide=290*k,tall=480*k,skew=(kind===1?1:-1)*Math.sin(d*.7+i*.65)*32*k;
   c.save();c.translate(skew,0);c.rotate((kind===2?-1:1)*i*.055);
   c.strokeStyle=w.glow+(i%2?'43':'88');c.lineWidth=Math.max(.7,3*k);
   c.beginPath();c.moveTo(-wide/2,-tall/2);c.lineTo(wide/2,-tall/2);c.lineTo(wide/2+skew,tall/2);c.lineTo(-wide/2+skew,tall/2);c.closePath();c.stroke();
   c.restore();
  }
  // Three distinct spatial illusions: mirror, rift, nested world.
  const drift=reduced?0:Math.sin(time*.6+d)*4;
  c.translate(drift,0);
  if(kind===0){
   c.shadowBlur=24;c.shadowColor=w.glow;c.fillStyle='#070915';c.fillRect(-94,-150,188,300);c.strokeStyle=w.glow;c.lineWidth=5;c.strokeRect(-94,-150,188,300);c.shadowBlur=0;
   c.save();c.translate(0,0);c.scale(-1,1);
   for(let j=0;j<5;j++){const k=Math.pow(.62,j);c.strokeStyle=w.glow+(j%2?'77':'aa');c.lineWidth=2;c.strokeRect(-76*k,-127*k,152*k,254*k)}
   c.restore();
  }else if(kind===1){
   c.shadowBlur=25;c.shadowColor=w.glow;c.strokeStyle=w.glow;c.lineWidth=5;c.beginPath();c.moveTo(-44,-170);c.lineTo(32,-102);c.lineTo(-18,-31);c.lineTo(55,40);c.lineTo(-38,170);c.stroke();c.shadowBlur=0;
   c.fillStyle=w.glow+'50';c.beginPath();c.moveTo(-44,-170);c.lineTo(32,-102);c.lineTo(-18,-31);c.lineTo(55,40);c.lineTo(-38,170);c.lineTo(-70,35);c.closePath();c.fill();
  }else{
   for(let j=0;j<5;j++){const k=Math.pow(.68,j),rot=j*.22; c.save();c.rotate(rot);c.strokeStyle=w.glow+(j%2?'99':'55');c.lineWidth=3*k;c.strokeRect(-110*k,-165*k,220*k,330*k);c.restore()}
   c.fillStyle=FRACTURE_REALITIES[fractureWorld(d+1)].glow+'aa';c.beginPath();c.arc(0,0,24,0,Math.PI*2);c.fill();
  }
  c.restore();
 };
 return {draw(c,f){
  const dt=Math.max(0,Math.min(.06,f.time-last));last=f.time;
  const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2;
  const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
  const tapped=f.pointer.active&&!held;held=f.pointer.active;
  if(tapped&&phase===0&&x>70&&x<290&&y>135&&y<485){from=depth;to=depth+1;mode=fractureKind(depth);phase=.0001}
  if(phase>0){phase+=dt/(f.reduced?.15:.98);if(phase>=1){depth=to;phase=0}}
  c.fillStyle='#080916';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox+180*s,oy+320*s);c.scale(s,s);
  const k=phase?fractureEase(phase):0;
  if(!f.reduced&&phase){c.rotate((mode===0?-1:1)*Math.sin(k*Math.PI)*.52);c.transform(1,(mode===1?.24:0)*Math.sin(k*Math.PI),0,1,0,0)}
  const zoom=phase?1+Math.sin(k*Math.PI)*2.5:1;
  paint(c,phase?(k>.53?to:from):depth,f.time,f.quality,f.reduced,zoom);
  if(phase){c.fillStyle='#070914';c.globalAlpha=(1-Math.abs(k-.5)*2)*.75;c.fillRect(-560,-820,1120,1640);c.globalAlpha=1}
  c.restore();
  c.save();c.translate(ox,oy);c.scale(s,s);
  const world=FRACTURE_REALITIES[fractureWorld(depth)];
  c.textAlign='center';c.fillStyle='#f8eeff';c.font='600 13px sans-serif';c.fillText(fa?world.fa:world.en,180,76);
  c.font='11px sans-serif';c.fillStyle='#d5c9e6';c.fillText(fa?'شکاف واقعیت را لمس کن':'Touch the fracture to cross',180,571);
  c.fillText((fa?'شکاف ':'FRACTURE ')+String(depth+1).padStart(3,'0')+'  ·  ∞',180,596);
  c.restore();
 }};
}
