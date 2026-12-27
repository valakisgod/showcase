import type {Scene} from './engine';

/** INFINITUM V — The Impossible. Five camera laws, endlessly recombined. */
export const IMPOSSIBLE_REALITIES=[
 {en:'The Beginning of the End',fa:'آغاز پایان',sky:'#160e2b',glow:'#dda5ff'},
 {en:'The Ocean Above',fa:'اقیانوس بالا',sky:'#082a3a',glow:'#7ef2e7'},
 {en:'The Scarlet Clock',fa:'ساعت سرخ',sky:'#321321',glow:'#ffac91'},
 {en:'The Hollow Moon',fa:'ماه توخالی',sky:'#111d39',glow:'#b6c8ff'},
 {en:'The Golden Void',fa:'خلأ طلایی',sky:'#302333',glow:'#ffe1a1'},
 {en:'The Last Door',fa:'آخرین در',sky:'#1d1133',glow:'#f0b0fb'},
] as const;
export function impossibleWorld(depth:number){return ((depth%IMPOSSIBLE_REALITIES.length)+IMPOSSIBLE_REALITIES.length)%IMPOSSIBLE_REALITIES.length}
export function impossibleLaw(depth:number,choice:number){return ((depth*3+choice*7)%5+5)%5}
export function impossibleEase(t:number){const x=Math.max(0,Math.min(1,t));return x*x*(3-2*x)}
export function infinitumImpossibleScene(fa:boolean):Scene{
 let depth=0,from=0,to=0,phase=0,last=0,held=false,choice=1,law=0,angle=0,oldAngle=0,newAngle=0;
 const paint=(c:CanvasRenderingContext2D,d:number,time:number,quality:number,reduced:boolean,zoom:number,route:number)=>{
  const w=IMPOSSIBLE_REALITIES[impossibleWorld(d)];
  c.fillStyle=w.sky;c.fillRect(-620,-860,1240,1720);
  const haze=c.createRadialGradient(0,0,10,0,0,470);haze.addColorStop(0,w.glow+'4c');haze.addColorStop(1,w.sky);c.fillStyle=haze;c.fillRect(-620,-860,1240,1720);
  c.save();c.scale(zoom,zoom);
  const rings=quality<.8?7:10;
  for(let i=0;i<rings;i++){
   const k=Math.pow(.76,i),width=305*k,height=515*k,offset=Math.sin((d+route)*.9+i*.6)*35*k;
   c.save();c.translate(offset,0);c.rotate(Math.sin(d*.5+i*.4)*.1);
   c.strokeStyle=w.glow+(i%2?'44':'88');c.lineWidth=Math.max(.7,3*k);
   c.strokeRect(-width/2,-height/2,width,height);
   c.beginPath();c.moveTo(-width/2,-height/2);c.lineTo(-200,-330);c.moveTo(width/2,-height/2);c.lineTo(200,-330);
   c.moveTo(-width/2,height/2);c.lineTo(-200,330);c.moveTo(width/2,height/2);c.lineTo(200,330);c.stroke();
   c.restore();
  }
  // An impossible object that remembers previous worlds through its nested colors.
  const drift=reduced?0:Math.sin(time*.6+d)*4;
  c.translate(drift,0);
  for(let i=4;i>=0;i--){
   const k=Math.pow(.67,i),previous=IMPOSSIBLE_REALITIES[impossibleWorld(d-i)];
   c.save();c.rotate(i*.2+d*.12);c.strokeStyle=previous.glow+(i%2?'bb':'77');c.lineWidth=2.8*k;
   c.strokeRect(-100*k,-158*k,200*k,316*k);c.restore();
  }
  c.shadowBlur=22;c.shadowColor=w.glow;c.fillStyle='#060817';c.fillRect(-68,-108,136,216);c.strokeStyle=w.glow;c.lineWidth=4;c.strokeRect(-68,-108,136,216);c.shadowBlur=0;
  for(let j=0;j<3;j++){
   const x=(j-1)*38,active=j===route;c.fillStyle=active?w.glow+'b0':w.glow+'55';
   c.beginPath();c.arc(x,18,active?12:9,0,Math.PI*2);c.fill();
   c.fillStyle='#090c19';c.textAlign='center';c.font='bold 11px sans-serif';c.fillText(j===0?'←':j===1?'↑':'→',x,22);
  }
  c.restore();
 };
 return {draw(c,f){
  const dt=Math.max(0,Math.min(.06,f.time-last));last=f.time;
  const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2;
  const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
  const tapped=f.pointer.active&&!held;held=f.pointer.active;
  if(tapped&&phase===0&&x>65&&x<295&&y>170&&y<475){
   choice=Math.max(0,Math.min(2,Math.floor((x-65)/77)));
   from=depth;to=depth+1;law=impossibleLaw(depth,choice);
   oldAngle=angle;newAngle=angle+(choice-1)*Math.PI/2+(law===3?Math.PI/2:law===4?-Math.PI/2:0);
   phase=.0001;
  }
  if(phase>0){phase+=dt/(f.reduced?.15:1.04);if(phase>=1){depth=to;angle=((newAngle+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;phase=0}}
  c.fillStyle='#080916';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox+180*s,oy+320*s);c.scale(s,s);
  const k=phase?impossibleEase(phase):0,spin=phase?Math.sin(k*Math.PI):0;
  if(!f.reduced){
   c.rotate(phase?oldAngle+(newAngle-oldAngle)*k:angle);
   if(phase&&law===2)c.transform(1,spin*.22,spin*.14,1,0,0);
   if(phase&&law===4)c.scale(1-spin*.55,1+spin*.32);
  }
  const zoom=phase?1+spin*(law===0?2.9:law===1?1.7:2.3):1;
  paint(c,phase?(k>.53?to:from):depth,f.time,f.quality,f.reduced,zoom,choice);
  if(phase){c.fillStyle='#070914';c.globalAlpha=(1-Math.abs(k-.5)*2)*.75;c.fillRect(-620,-860,1240,1720);c.globalAlpha=1}
  c.restore();
  c.save();c.translate(ox,oy);c.scale(s,s);
  const world=IMPOSSIBLE_REALITIES[impossibleWorld(depth)];
  c.textAlign='center';c.fillStyle='#f8eeff';c.font='600 13px sans-serif';c.fillText(fa?world.fa:world.en,180,76);
  c.font='11px sans-serif';c.fillStyle='#d5c9e6';c.fillText(fa?'یکی از سه نشانه را لمس کن':'Touch one of three symbols',180,571);
  c.fillText((fa?'ناممکن ':'IMPOSSIBLE ')+String(depth+1).padStart(3,'0')+'  ·  ∞',180,596);
  c.restore();
 }};
}
