import type {Scene} from './engine';

/** INFINITUM II: impossible corridors with progressive camera roll and shifting gravity. */
export const CORRIDOR_REALITIES=[
 {en:'The Upside-Down Hall',fa:'تالار وارونه',base:'#11132c',light:'#bb8dff'},
 {en:'The Glass Spiral',fa:'مارپیچ شیشه‌ای',base:'#092735',light:'#83f4ed'},
 {en:'The Crimson Stair',fa:'پلکان سرخ',base:'#32121f',light:'#ff9d8b'},
 {en:'The Clockwork Fold',fa:'تای زمان',base:'#262136',light:'#f6ce83'},
 {en:'The Hollow Sky',fa:'آسمان توخالی',base:'#101c38',light:'#9dc4ff'},
] as const;
export function corridorWorld(depth:number){return ((depth%CORRIDOR_REALITIES.length)+CORRIDOR_REALITIES.length)%CORRIDOR_REALITIES.length}
export function corridorEase(t:number){const x=Math.max(0,Math.min(1,t));return x*x*(3-2*x)}
export function corridorRoll(depth:number){return ((depth%8)-3)*Math.PI/12}
export function infinitumCorridorScene(fa:boolean):Scene{
 let depth=0,from=0,to=0,phase=0,last=0,held=false;
 function paint(c:CanvasRenderingContext2D,d:number,t:number,quality:number,reduced:boolean,scale:number){
  const world=CORRIDOR_REALITIES[corridorWorld(d)];
  c.fillStyle=world.base;c.fillRect(-450,-740,900,1480);
  const glow=c.createRadialGradient(0,0,10,0,0,420);glow.addColorStop(0,world.light+'55');glow.addColorStop(1,world.base);c.fillStyle=glow;c.fillRect(-450,-740,900,1480);
  c.save();c.scale(scale,scale);
  const rings=quality<.8?8:11;
  for(let i=0;i<rings;i++){
   const k=Math.pow(.76,i),w=300*k,h=500*k;
   const shift=Math.sin(d*.8+i*.55)*30*k;
   c.save();c.translate(shift,0);c.rotate(Math.sin(d*.5+i*.35)*.13);
   c.strokeStyle=world.light+(i%2?'4a':'88');c.lineWidth=Math.max(.7,3*k);
   c.strokeRect(-w/2,-h/2,w,h);
   c.beginPath();c.moveTo(-w/2,-h/2);c.lineTo(-180,-320);c.moveTo(w/2,-h/2);c.lineTo(180,-320);
   c.moveTo(-w/2,h/2);c.lineTo(-180,320);c.moveTo(w/2,h/2);c.lineTo(180,320);c.stroke();
   c.restore();
  }
  // An impossible staircase floats toward the central vanishing point.
  for(let i=0;i<7;i++){
   const k=Math.pow(.77,i),y=195*k;
   c.strokeStyle=world.light+'80';c.lineWidth=2*k+1;
   c.beginPath();c.moveTo(-120*k,y);c.lineTo(120*k,y);c.lineTo(98*k,y-14*k);c.stroke();
  }
  const drift=reduced?0:Math.sin(t*.7)*4;
  c.translate(drift,0);c.shadowBlur=23;c.shadowColor=world.light;c.strokeStyle=world.light;c.lineWidth=4;
  c.fillStyle='#070916';c.fillRect(-56,-90,112,180);c.strokeRect(-56,-90,112,180);c.shadowBlur=0;
  c.fillStyle=world.light+'22';c.fillRect(-51,-85,102,170);
  c.strokeStyle=world.light+'99';c.lineWidth=1.5;
  for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,0,13+i*13,23+i*16,d*.25,0,Math.PI*2);c.stroke()}
  c.fillStyle='#f8e6ff';c.beginPath();c.arc(36,5,4,0,Math.PI*2);c.fill();
  c.restore();
 }
 return {draw(c,f){
  const dt=Math.max(0,Math.min(.06,f.time-last));last=f.time;
  const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2;
  const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
  const tapped=f.pointer.active&&!held;held=f.pointer.active;
  if(tapped&&phase===0&&x>75&&x<285&&y>155&&y<475){from=depth;to=depth+1;phase=.0001}
  if(phase>0){phase+=dt/(f.reduced?.15:.85);if(phase>=1){depth=to;phase=0}}
  c.fillStyle='#070914';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox+180*s,oy+320*s);c.scale(s,s);
  const k=phase?corridorEase(phase):0;
  const d=phase?(k>.53?to:from):depth;
  const angle=(phase?corridorRoll(from)+(corridorRoll(to)-corridorRoll(from))*k:corridorRoll(depth));
  c.rotate(f.reduced?0:angle);
  const scale=phase?1+Math.sin(k*Math.PI)*2.1:1;
  paint(c,d,f.time,f.quality,f.reduced,scale);
  if(phase>0){c.fillStyle='#070914';c.globalAlpha=(1-Math.abs(k-.5)*2)*.75;c.fillRect(-450,-740,900,1480);c.globalAlpha=1}
  c.restore();
  c.save();c.translate(ox,oy);c.scale(s,s);
  const w=CORRIDOR_REALITIES[corridorWorld(depth)];
  c.textAlign='center';c.fillStyle='#f6eaff';c.font='600 13px sans-serif';c.fillText(fa?w.fa:w.en,180,76);
  c.font='11px sans-serif';c.fillStyle='#d5c9e6';c.fillText(fa?'در را لمس کن؛ جهت جهان تغییر می‌کند':'Touch the door; gravity changes direction',180,571);
  c.fillText((fa?'گذرگاه ':'PASSAGE ')+String(depth+1).padStart(3,'0')+'  ·  ∞',180,596);
  c.restore();
 }};
}
