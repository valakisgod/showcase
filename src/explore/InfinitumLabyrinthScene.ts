import type {Scene} from './engine';

/** INFINITUM III — The Labyrinth: bounded, self-rewriting pseudo-3D maze. */
export const LABYRINTH_REALITIES=[
 {en:'The Breathing Walls',fa:'دیوارهای نفس‌کش',base:'#111027',glow:'#c49aff'},
 {en:'The Sunken Maze',fa:'هزارتوی غرق‌شده',base:'#092a38',glow:'#74eadc'},
 {en:'The Red Paradox',fa:'پارادوکس سرخ',base:'#30101e',glow:'#ff998b'},
 {en:'The Silent Observatory',fa:'رصدخانه خاموش',base:'#192239',glow:'#9dbfff'},
 {en:'The Golden Trap',fa:'تله طلایی',base:'#2c2332',glow:'#f9ce87'},
] as const;
export function labyrinthWorld(depth:number){return ((depth%LABYRINTH_REALITIES.length)+LABYRINTH_REALITIES.length)%LABYRINTH_REALITIES.length}
export function labyrinthEase(t:number){const x=Math.max(0,Math.min(1,t));return x*x*(3-2*x)}
export function labyrinthTurn(depth:number,choice:number){return (choice===0?-1:choice===2?1:0)*(Math.PI/2)+(depth%3-1)*.11}
export function labyrinthPath(depth:number,branch:number){return ((depth*13+branch*7)%11+11)%11}
export function infinitumLabyrinthScene(fa:boolean):Scene{
 let depth=0,from=0,to=0,phase=0,last=0,held=false,choice=1,angle=0,turnFrom=0,turnTo=0;
 const drawWorld=(c:CanvasRenderingContext2D,d:number,t:number,q:number,reduced:boolean,zoom:number,route:number)=>{
  const w=LABYRINTH_REALITIES[labyrinthWorld(d)];
  c.fillStyle=w.base;c.fillRect(-600,-850,1200,1700);
  const haze=c.createRadialGradient(0,-25,0,0,0,440);haze.addColorStop(0,w.glow+'4b');haze.addColorStop(1,w.base);c.fillStyle=haze;c.fillRect(-600,-850,1200,1700);
  c.save();c.scale(zoom,zoom);
  const rings=q<.8?7:10;
  for(let i=0;i<rings;i++){
   const k=Math.pow(.76,i),width=310*k,height=520*k,offset=Math.sin((d+route)*1.3+i*.8)*38*k;
   c.save();c.translate(offset,0);c.rotate(Math.sin(d+i*.3)*.07);
   c.strokeStyle=w.glow+(i%2?'46':'85');c.lineWidth=Math.max(.7,3*k);
   c.strokeRect(-width/2,-height/2,width,height);
   c.beginPath();c.moveTo(-width/2,-height/2);c.lineTo(-200,-330);c.moveTo(width/2,-height/2);c.lineTo(200,-330);
   c.moveTo(-width/2,height/2);c.lineTo(-200,330);c.moveTo(width/2,height/2);c.lineTo(200,330);c.stroke();
   c.restore();
  }
  // Three mutually exclusive choices appear as luminous arches; geometry never accumulates.
  for(let j=0;j<3;j++){
   const x=(j-1)*95,shift=reduced?0:Math.sin(t*.8+j*2+d)*4;
   c.save();c.translate(x,50+shift);
   const active=j===route;
   c.fillStyle=active?w.glow+'32':'#060917bb';c.strokeStyle=active?w.glow:'#9b83b9aa';c.lineWidth=active?3:2;
   c.beginPath();c.moveTo(-38,84);c.lineTo(-38,-40);c.quadraticCurveTo(0,-90,38,-40);c.lineTo(38,84);c.closePath();c.fill();c.stroke();
   c.fillStyle=active?'#fff5ff':w.glow;c.textAlign='center';c.font='bold 14px sans-serif';c.fillText(j===0?'←':j===1?'↑':'→',0,35);
   c.restore();
  }
  const lines=q<.8?5:9;
  for(let i=0;i<lines;i++){
   const k=Math.pow(.8,i),y=250*k;c.strokeStyle=w.glow+'55';c.lineWidth=1.4;
   c.beginPath();c.moveTo(-180*k,y);c.lineTo(180*k,y);c.stroke();
  }
  c.restore();
 };
 return {draw(c,f){
  const dt=Math.max(0,Math.min(.06,f.time-last));last=f.time;
  const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2;
  const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
  const tapped=f.pointer.active&&!held;held=f.pointer.active;
  if(tapped&&phase===0&&y>225&&y<475&&x>32&&x<328){
   choice=Math.max(0,Math.min(2,Math.floor(x/120)));from=depth;to=depth+1;
   turnFrom=angle;turnTo=angle+labyrinthTurn(depth,choice);
   phase=.0001;
  }
  if(phase>0){phase+=dt/(f.reduced?.15:1.08);if(phase>=1){depth=to;angle=((turnTo+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;phase=0}}
  c.fillStyle='#070915';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox+180*s,oy+320*s);c.scale(s,s);
  const k=phase?labyrinthEase(phase):0;
  c.rotate(f.reduced?0:phase?turnFrom+(turnTo-turnFrom)*k:angle);
  const current=phase?(k>.53?to:from):depth;
  const zoom=phase?1+Math.sin(k*Math.PI)*1.9:1;
  drawWorld(c,current,f.time,f.quality,f.reduced,zoom,labyrinthPath(current,choice)%3);
  if(phase){c.fillStyle='#070915';c.globalAlpha=(1-Math.abs(k-.5)*2)*.7;c.fillRect(-600,-850,1200,1700);c.globalAlpha=1}
  c.restore();
  c.save();c.translate(ox,oy);c.scale(s,s);
  const world=LABYRINTH_REALITIES[labyrinthWorld(depth)];
  c.textAlign='center';c.fillStyle='#f6eaff';c.font='600 13px sans-serif';c.fillText(fa?world.fa:world.en,180,76);
  c.font='11px sans-serif';c.fillStyle='#d5c9e6';c.fillText(fa?'یکی از سه مسیر را لمس کن':'Touch one of three paths',180,571);
  c.fillText((fa?'پیچ‌وخم ':'MAZE ')+String(depth+1).padStart(3,'0')+'  ·  ∞',180,596);
  c.restore();
 }};
}
