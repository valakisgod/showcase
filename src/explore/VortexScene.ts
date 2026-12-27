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
export type VortexStudioSettings={palette:0|1|2|3;density:0|1|2;shape:0|1|2};
export const VORTEX_PALETTES=[
 {en:'Amethyst',fa:'آمتیست',tones:['#cbb7fc','#b9dee9','#9277d1','#f0c7e9','#8dc0da'],dark:'#1a1739',light:'#f1e4ff',accent:'#9f82d4',edge:'#8dc0da'},
 {en:'Aurora',fa:'شفق',tones:['#a7f3d0','#86dbe5','#68b9b7','#c3f1e9','#8ec6e4'],dark:'#112d32',light:'#effdf7',accent:'#4eb5a5',edge:'#88d9c8'},
 {en:'Ember',fa:'اخگر',tones:['#fbc9a8','#d9a8f3','#e9a29f','#ffe0c4','#d8b5ed'],dark:'#321928',light:'#fff3df',accent:'#c98177',edge:'#efb887'},
 {en:'Monochrome',fa:'تک‌رنگ',tones:['#f3f2f1','#c4c6cf','#979aa6','#dfe1e6','#b0b4be'],dark:'#1a1c24',light:'#f8f8f6',accent:'#979aa6',edge:'#c4c6cf'},
] as const;
export const VORTEX_DENSITIES=[{en:'Airy',fa:'خلوت'},{en:'Balanced',fa:'متعادل'},{en:'Dense',fa:'متراکم'}] as const;
export const VORTEX_SHAPES=[{en:'Soft',fa:'نرم'},{en:'Classic',fa:'کلاسیک'},{en:'Twisted',fa:'پیچیده'}] as const;
export function defaultVortexSettings():VortexStudioSettings{return {palette:0,density:1,shape:1}}
export function vortexDensityCount(density:VortexStudioSettings['density'],counts:readonly [number,number,number]){return counts[density]??counts[1]}
export function vortexMotionAllowed(reduced:boolean,playing:boolean){return playing&&!reduced}
export function vortexRingRadius(index:number,total:number,phase:number){return 12+(index+phase)*Math.min(190/Math.max(1,total),14)}
export function vortexScene(kind:VortexKind,fa:boolean,settings:VortexStudioSettings=defaultVortexSettings()):Scene{
 let playing=false,held=false,phase=0,direction=1,speed=.38,showGuide=false,last=0;
 const name=VORTEX_TITLES[kind],guide=VORTEX_GUIDES[kind],staticPattern=kind===2||kind===3;
 const tiles=new Map<string,HTMLCanvasElement>();
 const staticTile=(reveal:boolean)=>{
  const key=[reveal?'geometry':'illusion',settings.palette,settings.density,settings.shape].join(':');
  const cached=tiles.get(key);
  if(cached)return cached;
  // Only the two latest configurations can be cached: repeated adjustments stay bounded.
  if(tiles.size>=2)tiles.clear();
  const palette=VORTEX_PALETTES[settings.palette]??VORTEX_PALETTES[0];
  const tile=document.createElement('canvas');tile.width=320;tile.height=320;
  const t=tile.getContext('2d');if(!t)return null;
  t.translate(160,160);
  if(kind===2){
   // The contours are strictly concentric; rotated hatch cells fool the eye.
   const ringCount=vortexDensityCount(settings.density,[8,11,14]);
   for(let i=0;i<ringCount;i++){
    const ring=i+3,radius=18+(i+1)*132/(ringCount+1);
    t.beginPath();t.arc(0,0,radius,0,Math.PI*2);
    t.strokeStyle=reveal?palette.edge:palette.light;t.lineWidth=reveal?1.5:6;t.stroke();
    if(!reveal)for(let k=0;k<ring*6;k++){
     const a=k*Math.PI*2/(ring*6)+ring*.12;
     t.save();t.translate(Math.cos(a)*radius,Math.sin(a)*radius);t.rotate(a+[.42,.7,1.04][settings.shape]);
     t.fillStyle=k%2?palette.dark:palette.light;t.fillRect(-5,-3.3,10,6.6);
     t.restore();
    }
   }
   if(reveal){
    t.strokeStyle=palette.edge;t.lineWidth=.75;
    for(let i=0;i<12;i++){const a=i*Math.PI/6;t.beginPath();t.moveTo(0,0);t.lineTo(154*Math.cos(a),154*Math.sin(a));t.stroke()}
   }
  }else if(kind===3){
   // Four stationary "rotating snakes" wheels. No animation at any point.
   const colors=[palette.dark,palette.light,palette.accent,palette.tones[2]];
   for(const [cx,cy] of [[-75,-75],[75,-75],[-75,75],[75,75]]){
    t.save();t.translate(cx,cy);t.rotate((settings.shape-1)*.14);
    t.scale(settings.shape===0?1.05:1,settings.shape===2?.94:1);
    const wheelRings=vortexDensityCount(settings.density,[4,6,7]);
    for(let ring=1;ring<=wheelRings;ring++){
     const radius=8+ring*(46/wheelRings);
     const segments=ring*vortexDensityCount(settings.density,[10,12,14]);
     if(reveal){t.beginPath();t.arc(0,0,radius,0,Math.PI*2);t.strokeStyle=palette.edge;t.lineWidth=1.5;t.stroke();continue}
     for(let k=0;k<segments;k++){
      const a=k*Math.PI*2/segments+(ring%2?.08:-.08);
      t.beginPath();t.arc(0,0,radius,a,a+Math.PI*2/segments+.003);
      t.strokeStyle=colors[(k+ring)%4];t.lineWidth=7;t.stroke();
     }
    }
    t.restore();
   }
   if(reveal){t.strokeStyle=palette.edge;t.lineWidth=1;t.beginPath();t.moveTo(-145,0);t.lineTo(145,0);t.moveTo(0,-145);t.lineTo(0,145);t.stroke()}
  }
  tiles.set(key,tile);return tile;
 };
 return {draw(c,f){
  const dt=Math.max(0,Math.min(.05,f.time-last));last=f.time;
  const palette=VORTEX_PALETTES[settings.palette]??VORTEX_PALETTES[0];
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
  // A soft vignette provides depth without strobes or rapid luminance shifts.
  const background=c.createRadialGradient(0,-18,5,0,0,166);
  background.addColorStop(0,palette.dark);background.addColorStop(.64,'#171931');background.addColorStop(1,'#0b1021');
  c.fillStyle=background;c.fillRect(-160,-160,320,320);
  if(kind===0){
   // Bounded 3–7 ribbons, with tunable arm twist and no rapid flashing.
   c.rotate(phase);
   const colors=palette.tones,armCount=vortexDensityCount(settings.density,[3,5,7]);
   const twist=[.052,.071,.09][settings.shape];
   for(let arm=0;arm<armCount;arm++){
    c.beginPath();
    for(let i=0;i<=185;i++){
     const radius=i*.9,a=arm*Math.PI*2/armCount+i*twist;
     const px=Math.cos(a)*radius,py=Math.sin(a)*radius;
     if(i===0)c.moveTo(px,py);else c.lineTo(px,py);
    }
    c.lineCap='round';c.lineJoin='round';
    const width=Math.max(8,20-armCount*1.4);
    c.strokeStyle='#0a0c21';c.lineWidth=width+7;c.stroke();
    c.strokeStyle=colors[arm%colors.length];c.lineWidth=width;c.stroke();
    c.strokeStyle='#ffffff3d';c.lineWidth=1.6;c.stroke();
   }
  }else if(kind===1){
   // Nested perspective rings with a gentle axial "breathing" offset.
   const pulse=playing&&!f.reduced?Math.sin(phase*3)*2.8:0;
   const ringCount=vortexDensityCount(settings.density,[15,23,29]);
   for(let i=ringCount;i>=0;i--){
    const radius=vortexRingRadius(i,ringCount+1,pulse);
    c.beginPath();
    if(settings.shape===1)c.arc(0,0,radius,0,Math.PI*2);
    else for(let j=0;j<=64;j++){
     const a=j*Math.PI*2/64;
     const r=settings.shape===0?radius:radius*(1+.025*Math.cos(a*6));
     const px=Math.cos(a)*r,py=Math.sin(a)*r*(settings.shape===0?.86:1);
     if(j===0)c.moveTo(px,py);else c.lineTo(px,py);
    }
    c.closePath();
    c.strokeStyle=i%2?palette.accent:palette.tones[1];c.lineWidth=i%2?7:4;c.stroke();
    c.beginPath();c.arc(0,0,radius+2,-2.5,-.5);
    c.strokeStyle=palette.light+'55';c.lineWidth=1.3;c.stroke();
   }
   c.fillStyle='#111126';c.beginPath();c.arc(0,0,12,0,Math.PI*2);c.fill();
  }else if(kind===2||kind===3){
   // Pre-rasterized, strictly static geometry reduces mobile CPU and heat.
   const tile=staticTile(showGuide);
   if(tile)c.drawImage(tile,-160,-160);
  }else{
   // Deformed concentric rings; wave phase remains frozen until Play.
   const turn=vortexMotionAllowed(f.reduced,playing)?phase:0;
   const rings=vortexDensityCount(settings.density,[13,20,26]),lobes=[3,5,7][settings.shape];
   for(let ring=rings;ring>=0;ring--){
    const radius=vortexRingRadius(ring,rings+1,0);
    c.beginPath();
    for(let k=0;k<=72;k++){
     const a=k*Math.PI*2/72;
     const bend=Math.sin(a*lobes+turn*2.2+ring*.25)*(playing&&!f.reduced?3.5:1.75);
     const skew=Math.sin(a*3+ring*.18+turn)*1.5;
     const rr=radius+bend+skew,angle=a+turn*.09;
     const px=Math.cos(angle)*rr,py=Math.sin(angle)*rr;
     if(k===0)c.moveTo(px,py);else c.lineTo(px,py);
    }
    c.closePath();
    c.strokeStyle=ring%2?palette.tones[2]:palette.tones[1];c.lineWidth=ring%3===0?4:2.4;c.stroke();
   }
  }
  if(showGuide&&!staticPattern){
   c.strokeStyle='#a5e5d955';c.lineWidth=1;
   for(let i=1;i<=3;i++){c.beginPath();c.arc(0,0,i*38,0,Math.PI*2);c.stroke()}
   c.beginPath();c.moveTo(-154,0);c.lineTo(154,0);c.moveTo(0,-154);c.lineTo(0,154);c.stroke();
  }
  c.restore();
  // Fixed focal point. Optional guide reveals true geometry.
  c.beginPath();c.arc(180,296,4,0,Math.PI*2);c.fillStyle='#fff7e2';c.fill();
  c.strokeStyle='#777ba5';c.lineWidth=1;c.strokeRect(20,136,320,320);
  for(const px of [20,340])for(const py of [136,456]){c.strokeStyle='#b7a9e3';c.lineWidth=2;c.beginPath();c.moveTo(px+(px===20?0:-11),py);c.lineTo(px+(px===20?11:0),py);c.moveTo(px,py+(py===136?0:-11));c.lineTo(px,py+(py===136?11:0));c.stroke()}
  const control=(cx:number,label:string,selected:boolean)=>{c.fillStyle=selected?'#594c92':'#282b4b';c.beginPath();c.roundRect(cx-49,508,98,42,12);c.fill();c.fillStyle='#f8f6ff';c.font='bold 12px sans-serif';c.fillText(label,cx,534)};
  control(70,fa?'توقف':'Stop',!playing);control(180,staticPattern?(fa?'راهنما':'Guide'):playing?(fa?'مکث':'Pause'):(fa?'پخش':'Play'),playing);control(290,staticPattern?(fa?'ساختار':'Reveal'):(fa?'جهت':'Reverse'),false);
  c.fillStyle='#b5b2ce';c.font='11px sans-serif';c.fillText(fa?guide.fa:guide.en,180,577,320);
  c.fillStyle='#b5b2ce';c.font='10px sans-serif';c.fillText(showGuide?(fa?'راهنما روشن است؛ برای بستن دوباره لمس کن':'Guide on; tap again to hide'):(fa?'در صورت ناراحتی فوراً توقف کن':'Stop immediately if uncomfortable'),180,597,320);
  if(!staticPattern){c.fillStyle='#a9c5e8';c.font='10px sans-serif';c.fillText((fa?'سرعت ':'Speed ')+Math.round(speed*100)+'%  '+(direction===1?'↻':'↺'),180,484)}
  if(f.reduced){c.fillStyle='#f5cda9';c.fillText(fa?'حالت کاهش حرکت فعال است':'Reduced motion enabled',180,618)}
  c.restore();
 },dispose(){tiles.clear()}};
}
