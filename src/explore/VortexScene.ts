import type {Scene} from './engine';
export type VortexKind=0|1|2|3|4;
export const VORTEX_TITLES=[
 {en:'Hypnotic Spiral',fa:'مارپیچ هیپنوتیک'},
 {en:'Breathing Tunnel',fa:'تونل تنفسی'},
 {en:'Impossible Maze',fa:'هزارتوی ناممکن'},
 {en:'Phantom Motion',fa:'حرکت خیالی'},
 {en:'Reality Warp',fa:'پیچش واقعیت'},
] as const;
export const VORTEX_GUIDES=[
 {fa:'به نقطهٔ مرکزی نگاه کن؛ هر زمان خواستی توقف کن.',en:'Focus on the center dot; stop whenever you wish.'},
 {fa:'حلقه‌ها عمق را شبیه‌سازی می‌کنند؛ با جهت، حس حرکت عوض می‌شود.',en:'The rings suggest depth; reverse to change the motion.'},
 {fa:'این‌ها دایره‌های واقعی‌اند؛ راهنما ساختار را آشکار می‌کند.',en:'These are real circles; the guide reveals their geometry.'},
 {fa:'الگو کاملاً ثابت است؛ حرکت احتمالی از ادراک بیننده است.',en:'The pattern is completely static; any apparent motion is perceptual.'},
 {fa:'موج‌های ظریف حلقه‌ها را خم می‌کنند؛ حرکت اختیاری است.',en:'Gentle waves bend the rings; animation is optional.'},
] as const;
export function vortexMotionAllowed(reduced:boolean,playing:boolean){return playing&&!reduced}
export function vortexRingRadius(index:number,total:number,phase:number){return 12+(index+phase)*Math.min(190/Math.max(1,total),14)}
export function vortexScene(kind:VortexKind,fa:boolean):Scene{
 let playing=false,held=false,phase=0,direction=1,speed=.38,showGuide=false,last=0;
 const name=VORTEX_TITLES[kind],guide=VORTEX_GUIDES[kind],staticPattern=kind===2||kind===3;
 return {draw(c,f){
  const dt=Math.max(0,Math.min(.05,f.time-last));last=f.time;
  const scale=Math.min(f.width/360,f.height/640),ox=(f.width-360*scale)/2,oy=(f.height-640*scale)/2;
  const x=(f.pointer.x*f.width-ox)/scale,y=(f.pointer.y*f.height-oy)/scale;
  const tap=f.pointer.active&&!held;held=f.pointer.active;
  if(tap){
   if(y>495&&y<560){if(x<124){playing=false;phase=0}else if(x<245){if(staticPattern)showGuide=!showGuide;else if(!f.reduced)playing=!playing}else{if(staticPattern)showGuide=!showGuide;else direction*=-1}}
   else if(y>565){showGuide=!showGuide}
   else if(y>105&&y<490){if(staticPattern)showGuide=!showGuide;else if(x<115)speed=Math.max(.15,speed-.12);else if(x>245)speed=Math.min(.7,speed+.12);else playing=!playing}
  }
  if(vortexMotionAllowed(f.reduced,playing)&&!staticPattern)phase+=dt*speed*direction;
  c.fillStyle='#0d1020';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(scale,scale);
  c.fillStyle='#e7e5ff';c.textAlign='center';c.font='bold 17px sans-serif';c.fillText(fa?name.fa:name.en,180,57);
  c.fillStyle='#b9b7d5';c.font='11px sans-serif';c.fillText(staticPattern?(fa?'الگوی ثابت — بدون انیمیشن':'Static pattern — no animation'):(fa?'برای حرکت، پخش را لمس کن':'Tap Play for motion'),180,82);
  c.save();c.translate(180,296);
  c.beginPath();c.arc(0,0,158,0,Math.PI*2);c.clip();
  c.fillStyle='#12162c';c.fillRect(-160,-160,320,320);
  if(kind===0){
   // Continuous logarithmic arms: rotating geometry, no flashes.
   c.rotate(phase);for(let arm=0;arm<4;arm++){c.beginPath();for(let i=0;i<=200;i++){const radius=i*.83,a=arm*Math.PI/2+i*.077;const px=Math.cos(a)*radius,py=Math.sin(a)*radius;if(i===0)c.moveTo(px,py);else c.lineTo(px,py)}c.strokeStyle=arm%2?'#e7e5ff':'#a78bfa';c.lineWidth=13;c.stroke()}
  }else if(kind===1){
   const pulse=playing&&!f.reduced?Math.sin(phase*3)*.65:0;
   for(let i=22;i>=0;i--){const radius=vortexRingRadius(i,23,pulse);c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.strokeStyle=i%2?'#c4b5fd':'#4c3b88';c.lineWidth=6;c.stroke()}
  }else if(kind===2){
   // Fraser-style offset hatching on genuinely concentric circles.
   for(let ring=3;ring<=13;ring++){const rad=ring*11;c.beginPath();c.arc(0,0,rad,0,Math.PI*2);c.strokeStyle=showGuide?'#b8f5e4':'#e5ddff';c.lineWidth=showGuide?1:6;c.stroke();
    if(!showGuide)for(let k=0;k<ring*5;k++){const a=k*Math.PI*2/(ring*5)+ring*.12;c.save();c.translate(Math.cos(a)*rad,Math.sin(a)*rad);c.rotate(a+.65);c.fillStyle=k%2?'#18132b':'#9f82d4';c.fillRect(-4,-3,8,6);c.restore()}
   }
  }else if(kind===3){
   // Static peripheral-drift-inspired luminance sequence; never animated.
   const colors=['#17142c','#f7f0ff','#7d5fc2','#34304e'];
   for(let ring=2;ring<=11;ring++){const count=ring*10,rad=ring*13;for(let k=0;k<count;k++){const a=k*2*Math.PI/count+ring*.21;c.beginPath();c.arc(0,0,rad,a,a+2*Math.PI/count+.002);c.strokeStyle=showGuide?'#aaa5c9':colors[k%4];c.lineWidth=10;c.stroke()}}
  }else{
   const turn=vortexMotionAllowed(f.reduced,playing)?phase:0;
   for(let ring=19;ring>=0;ring--){const radius=vortexRingRadius(ring,20,0);c.beginPath();for(let k=0;k<=80;k++){const a=k*Math.PI*2/80;const distortion=playing&&!f.reduced?Math.sin(a*5+turn*3+ring*.3)*4:Math.sin(a*5+ring*.3)*2;const rr=radius+distortion;const px=Math.cos(a+turn*.12)*rr,py=Math.sin(a+turn*.12)*rr;if(k===0)c.moveTo(px,py);else c.lineTo(px,py)}c.strokeStyle=ring%2?'#9b8cff':'#d7caff';c.lineWidth=3;c.stroke()}
  }
  c.restore();
  // Fixed focal point. Optional guide reveals true geometry.
  c.beginPath();c.arc(180,296,4,0,Math.PI*2);c.fillStyle='#fff7e2';c.fill();
  c.strokeStyle='#696d93';c.lineWidth=1;c.strokeRect(20,136,320,320);
  const control=(cx:number,label:string,selected:boolean)=>{c.fillStyle=selected?'#594c92':'#282b4b';c.beginPath();c.roundRect(cx-49,508,98,42,12);c.fill();c.fillStyle='#f8f6ff';c.font='bold 12px sans-serif';c.fillText(label,cx,534)};
  control(70,fa?'توقف':'Stop',!playing);control(180,staticPattern?(fa?'راهنما':'Guide'):playing?(fa?'مکث':'Pause'):(fa?'پخش':'Play'),playing);control(290,staticPattern?(fa?'ساختار':'Reveal'):(fa?'جهت':'Reverse'),false);
  c.fillStyle='#b5b2ce';c.font='11px sans-serif';c.fillText(fa?guide.fa:guide.en,180,577,320);
  c.fillStyle='#b5b2ce';c.font='10px sans-serif';c.fillText(showGuide?(fa?'راهنما روشن است؛ برای بستن دوباره لمس کن':'Guide on; tap again to hide'):(fa?'در صورت ناراحتی فوراً توقف کن':'Stop immediately if uncomfortable'),180,597,320);
  if(!staticPattern){c.fillStyle='#a9c5e8';c.font='10px sans-serif';c.fillText((fa?'سرعت ':'Speed ')+Math.round(speed*100)+'%  '+(direction===1?'↻':'↺'),180,484)}
  if(f.reduced){c.fillStyle='#f5cda9';c.fillText(fa?'حالت کاهش حرکت فعال است':'Reduced motion enabled',180,618)}
  c.restore();
 }};
}
