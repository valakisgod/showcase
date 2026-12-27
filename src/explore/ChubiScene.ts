import type {Scene} from './engine';

export const CHUBI_MEMBERS=[
 {id:'chubiNinja',en:'The Clumsy Ninja',fa:'نینجای پخمه',hintEn:'Tap cheeks, hat, or cape',hintFa:'لپ، کلاه یا شنل را لمس کن'},
 {id:'chubiDuel',en:'The Legendary Duel',fa:'دوئل افسانه‌ای',hintEn:'Tap to attempt a heroic duel',hintFa:'لمس کن تا دوئل افسانه‌ای شروع شود'},
 {id:'chubiSleep',en:'The Sleepy Guardian',fa:'نگهبان خواب‌آلود',hintEn:'Wake the sleepy guardian',hintFa:'نگهبان خواب‌آلود را بیدار کن'},
 {id:'chubiEscape',en:'The Great Escape',fa:'فرار بزرگ',hintEn:'Help the ninja escape',hintFa:'به فرار نینجا کمک کن'},
 {id:'chubiShogun',en:'The Tiny Shogun',fa:'شوگان کوچولو',hintEn:'Tap for a royal command',hintFa:'برای فرمان سلطنتی لمس کن'},
] as const;
export type ChubiVariant=0|1|2|3|4;
export function chubiReaction(variant:ChubiVariant,tap:number){return (tap+(variant*3))%4}
export function chubiMood(variant:ChubiVariant,active:boolean,beat:number){return variant===0?(active?'surprised':'proud'):variant===1?(active?'dizzy':'determined'):variant===2?(active?'startled':'sleepy'):variant===3?(active?'panicked':'hopeful'):(beat%4===2?'hungry':active?'bossy':'smug')}
export const CHUBI_STORIES=[
 {en:['A fierce ninja appears...','His hat has other plans!','The feared warrior wants a snack.'],fa:['نینجای ترسناک از راه رسید...','کلاهش نقشه‌های دیگری دارد!','جنگجوی مخوف گرسنه شد!']},
 {en:['The duel begins!','A mighty sword swing!','The belly wins. Again.'],fa:['دوئل شروع شد!','ضربهٔ شمشیر افسانه‌ای!','شکم دوباره برنده شد!']},
 {en:['Guard the sacred gate.','An intruder approaches!','It was just a butterfly.'],fa:['از دروازهٔ مقدس محافظت کن.','یک مهاجم نزدیک می‌شود!','فقط یک پروانه بود!']},
 {en:['The rooftop awaits.','One heroic leap!','The cape refuses to leave.'],fa:['پشت‌بام منتظر است.','یک پرش قهرمانانه!','شنل قصد رفتن ندارد!']},
 {en:['The shogun has a plan.','His subjects await orders.','The royal decree: more tea!'],fa:['شوگان نقشه‌ای دارد.','زیردستان منتظر فرمان‌اند.','فرمان سلطنتی: چای بیشتر!']},
] as const;
export function chubiStoryBeat(taps:number){return taps%3}
export function chubiBeat(t:number){const x=Math.max(0,Math.min(1,t));return x*x*(3-2*x)}
export function chubiTumble(t:number){const x=Math.max(0,Math.min(1,t));return x<.3?chubiBeat(x/.3)*.2:x<.8?.2+chubiBeat((x-.3)/.5)*Math.PI*1.6:(1-chubiBeat((x-.8)/.2))*(Math.PI*1.6+.2)}
export function chubiScene(variant:ChubiVariant,fa:boolean):Scene{
 let action=0,started=-100,last=0,held=false,wind=0,hatTilt=0,cheek=0;
 let cheekSpring=0,cheekVelocity=0,hatSpring=0,hatVelocity=0,capeSpring=0,capeVelocity=0;
 let score=0,streak=0,escapeStep=0,commandIndex=0,duelSide=0,awakeUntil=-100;
 let tumbleAt=-100,starAt=-100,hatPopAt=-100,escapeSnagAt=-100;
 let storyTaps=0,storyAt=-100;
 const spring=(value:number,velocity:number,target:number,dt:number):[number,number]=>{const step=Math.min(.05,dt);const v=(velocity+(target-value)*42*step)*Math.exp(-8*step);return [value+v*step,v]};
 const member=CHUBI_MEMBERS[variant];
 return {draw(c,f){
  const dt=Math.max(0,Math.min(.06,f.time-last));last=f.time;
  const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2;
  const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
  const tapped=f.pointer.active&&!held;held=f.pointer.active;
  if(tapped&&x>35&&x<325&&y>155&&y<525){
   action++;started=f.time;storyTaps++;storyAt=f.time;
   if(variant===0){cheekVelocity+=y>300&&y<425?160:0;hatVelocity+=y<300?120:0;capeVelocity+=x>210?100:-100;score++;if(y<300)hatPopAt=f.time}
   if(variant===1){const side=x<180?0:1;if(side!==duelSide){streak++;score+=streak}else{streak=0;tumbleAt=f.time;starAt=f.time}duelSide=side;cheekVelocity+=110}
   if(variant===2){awakeUntil=f.time+3;score++;hatVelocity+=140;starAt=f.time}
   if(variant===3){escapeStep=(escapeStep+1)%4;score++;capeVelocity+=escapeStep===3?-150:90;if(escapeStep===3)escapeSnagAt=f.time}
   if(variant===4){commandIndex=(commandIndex+1)%4;score++;hatVelocity+=85;starAt=f.time}
   if(variant===0){cheek=y>300&&y<425?1:0;hatTilt=y<300?1:0;wind=x>210?1:-1}
   else{cheek=variant===1?1:0;hatTilt=variant===2?1:0;wind=variant===3?-1:1}
  }
  const elapsed=f.time-started,react=Math.max(0,1-elapsed/1.5);
  if(!f.reduced){[cheekSpring,cheekVelocity]=spring(cheekSpring,cheekVelocity,0,dt);[hatSpring,hatVelocity]=spring(hatSpring,hatVelocity,0,dt);[capeSpring,capeVelocity]=spring(capeSpring,capeVelocity,0,dt)}else{cheekSpring=0;hatSpring=0;capeSpring=0}
  const awake=variant===2&&f.time<awakeUntil;
  const wobble=f.reduced?0:Math.sin(elapsed*17)*react;
  const bob=f.reduced?0:Math.sin(f.time*2.2)*2;
  const jump=variant===3&&react>0?Math.sin((1-react)*Math.PI)*(escapeStep===3?18:75):variant===1&&react>0?Math.sin((1-react)*Math.PI*2)*16:0;
  const slump=variant===2&&!awake?13:0;
  const command=variant===4&&react>0;
  const tumbleElapsed=f.time-tumbleAt,tumble=variant===1&&tumbleElapsed>=0&&tumbleElapsed<1.6&&!f.reduced?chubiTumble(tumbleElapsed/1.6):0;
  const hatPop=variant===0&&f.time-hatPopAt>=0&&f.time-hatPopAt<1.25&&!f.reduced?Math.sin(Math.PI*(f.time-hatPopAt)/1.25)*48:0;
  const snag=variant===3&&f.time-escapeSnagAt>=0&&f.time-escapeSnagAt<1.4;
  const sparkle=f.time-starAt>=0&&f.time-starAt<1.3;
  const mood=chubiMood(variant,variant===2?awake:react>0,commandIndex);
  const storyBeat=chubiStoryBeat(Math.max(0,storyTaps-1));
  const storyLine=CHUBI_STORIES[variant][fa?'fa':'en'][storyBeat];
  const armLift=f.reduced?0:react*Math.sin(Math.min(1,elapsed/1.5)*Math.PI)*40;
  c.fillStyle=['#251c46','#38243c','#183348','#29354c','#493044'][variant];c.fillRect(0,0,f.width,f.height);
  c.save();c.translate(ox,oy);c.scale(s,s);
  const g=c.createRadialGradient(180,275,10,180,320,290);g.addColorStop(0,['#6d4a9d','#9c536f','#527b9a','#617f9d','#9e6d9d'][variant]+'bb');g.addColorStop(1,'#11142600');c.fillStyle=g;c.fillRect(0,0,360,640);
  // Sakura and wind lines: fixed-count and cheap to render.
  for(let i=0;i<12;i++){
   const px=((i*73+f.time*(f.reduced?0:11))%430)-35,py=110+(i*53)%410;
   c.fillStyle=i%2?'#ffcadb88':'#d5bbff88';c.beginPath();c.ellipse(px,py,4,2,i*.5,0,Math.PI*2);c.fill();
  }
  // Distinct tiny story props: snack, opponent, butterfly, roof and tea.
  if(variant===0&&storyBeat===2&&storyTaps>0){c.fillStyle='#ffd2a2';c.beginPath();c.arc(275,462,17,0,Math.PI*2);c.fill();c.fillStyle='#a56751';c.fillRect(264,460,22,4)}
  if(variant===1&&storyBeat===1){c.strokeStyle='#ffdc8d';c.lineWidth=4;c.beginPath();c.moveTo(46,318);c.lineTo(92,267);c.stroke()}
  if(variant===2&&storyBeat===2&&storyTaps>0){c.fillStyle='#ffdfb4';c.beginPath();c.ellipse(267,285,12,8,-.4,0,Math.PI*2);c.ellipse(287,285,12,8,.4,0,Math.PI*2);c.fill()}
  if(variant===3){c.fillStyle='#283047';c.fillRect(0,490,360,24);c.fillStyle='#e7b4a1';for(let i=0;i<8;i++)c.fillRect(i*48,485,28,5)}
  if(variant===4&&storyBeat===2&&storyTaps>0){c.fillStyle='#f8e9d3';c.fillRect(265,458,33,24);c.strokeStyle='#f8e9d3';c.lineWidth=4;c.strokeRect(293,462,11,14);c.fillStyle='#c88866';c.fillRect(265,478,33,4)}
  c.fillStyle='#17132699';c.beginPath();c.ellipse(180,511,113,18,0,0,Math.PI*2);c.fill();
  c.save();c.translate(180+Math.sin(tumble)*32,387+bob-jump+slump+(tumble?Math.sin(Math.min(1,tumbleElapsed/1.6)*Math.PI)*62:0));c.rotate(wobble*.11+(variant===1?react*.23:0)+tumble);
  // Cape is drawn behind the character and ripples independently.
  const wave=f.reduced?0:Math.sin(f.time*4)*12+Math.max(-24,Math.min(24,capeSpring));
  c.fillStyle='#a97ce2';c.strokeStyle='#e3b8ff';c.lineWidth=3;
  c.beginPath();c.moveTo(-52,-56);c.quadraticCurveTo(-127+wave,-16,-113+wave+wind*react*25,105);c.quadraticCurveTo(-28+wave,124,3,68);c.closePath();c.fill();c.stroke();
  c.fillStyle='#7d4bb2';c.beginPath();c.moveTo(52,-56);c.quadraticCurveTo(126-wave,3,111-wave+wind*react*26,106);c.quadraticCurveTo(38,121,0,68);c.closePath();c.fill();
  // Character-specific gestures: duelist guard, startled wave, dangling escape and royal decree.
  for(const sign of [-1,1]){
   const lift=variant===1?armLift*(sign===duelSide*2-1?1:-.35):variant===2&&awake?armLift:variant===3?armLift*.8:variant===4&&command?armLift:armLift*.35;
   c.save();c.translate(sign*70,-8);c.rotate(sign*(.25-lift/85));
   c.fillStyle='#353b54';c.beginPath();c.ellipse(sign*11,21,19,44,sign*.15,0,Math.PI*2);c.fill();
   c.fillStyle='#f4c9a7';c.beginPath();c.arc(sign*14,52,15,0,Math.PI*2);c.fill();c.restore();
  }
  // Tiny feet and plump body.
  c.fillStyle='#20253c';c.beginPath();c.ellipse(-43,102,31,16,-.16,0,Math.PI*2);c.ellipse(43,102,31,16,.16,0,Math.PI*2);c.fill();
  c.fillStyle='#34394f';c.strokeStyle='#14182a';c.lineWidth=4;c.beginPath();c.ellipse(0,18,84,100,0,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle='#bca2dc';c.fillRect(-62,38,124,13);
  c.fillStyle='#f4c9a7';c.strokeStyle='#ad796a';c.lineWidth=2;
  c.beginPath();c.ellipse(0,-54,87,83,0,0,Math.PI*2);c.fill();c.stroke();
  // Cheeks are deliberately oversized, dangling and springy.
  const jiggle=f.reduced?0:Math.sin(elapsed*22)*react*cheek*9+Math.max(-18,Math.min(18,cheekSpring));
  for(const sign of [-1,1]){
   c.fillStyle='#f0b09d';c.beginPath();c.ellipse(sign*66,-30+jiggle,31,42+cheek*react*5,sign*.15,0,Math.PI*2);c.fill();
   c.fillStyle='#f58c9b88';c.beginPath();c.ellipse(sign*65,-20+jiggle,19,17,0,0,Math.PI*2);c.fill();
  }
  c.fillStyle='#1b1a2b';
  if(mood==='dizzy'){c.strokeStyle='#35233d';c.lineWidth=3;for(const sign of [-1,1]){c.beginPath();c.moveTo(sign*19-7,-79);c.lineTo(sign*19+7,-65);c.moveTo(sign*19+7,-79);c.lineTo(sign*19-7,-65);c.stroke()}}
  else if(mood==='panicked'||mood==='startled'){for(const sign of [-1,1]){c.fillStyle='#fff9ef';c.beginPath();c.ellipse(sign*27,-72,13,16,0,0,Math.PI*2);c.fill();c.fillStyle='#252035';c.beginPath();c.arc(sign*27,-72,5,0,Math.PI*2);c.fill()}}
  else if(variant===2&&!awake){for(const sign of [-1,1]){c.strokeStyle='#2e2430';c.lineWidth=3;c.beginPath();c.arc(sign*27,-71,9,0,Math.PI);c.stroke()}}
  else{for(const sign of [-1,1]){c.beginPath();c.ellipse(sign*27,-72,5,7,0,0,Math.PI*2);c.fill()}}
  c.strokeStyle='#6f4a56';c.lineWidth=2;c.beginPath();if(mood==='panicked'||mood==='startled'||mood==='hungry'){c.ellipse(0,-34,7,11,0,0,Math.PI*2)}else if(mood==='proud'||mood==='smug'){c.arc(0,-40,9,0,Math.PI)}else{c.arc(0,-37,7,0,Math.PI)}c.stroke();
  // Oversized samurai hat with independent wobble.
  c.save();c.translate(0,-112-hatPop);c.rotate((f.reduced?0:Math.sin(f.time*2.7)*.035)+hatTilt*react*.3+wobble*.08+Math.max(-.4,Math.min(.4,hatSpring/180)));
  c.fillStyle='#b98c52';c.strokeStyle='#e9c891';c.lineWidth=4;
  c.beginPath();c.moveTo(-122,13);c.quadraticCurveTo(0,-126,122,13);c.quadraticCurveTo(0,43,-122,13);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#8c603b';c.lineWidth=2;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*19,-36);c.lineTo(i*44,18);c.stroke()}c.restore();
  // Wooden sword, proudly held despite its enormous size.
  c.save();c.translate(78,20);c.rotate(variant===1&&react>0?-react*.7:-.2);c.fillStyle='#a7774e';c.fillRect(-6,-123,12,155);c.fillStyle='#e3c18b';c.fillRect(-3,-155,6,40);c.fillStyle='#543b3c';c.fillRect(-16,9,32,8);c.restore();
  if(variant===3&&(react>.35||snag)){c.strokeStyle='#f9d5a5';c.lineWidth=3;c.beginPath();c.moveTo(-110,-80);c.lineTo(-110,-175);c.stroke()}
  c.restore();
  if(sparkle&&!f.reduced){for(let i=0;i<6;i++){const a=i*Math.PI/3+f.time*2,rad=42+(f.time-starAt)*55;c.fillStyle=i%2?'#ffe5a0':'#ffb8dc';c.beginPath();c.arc(180+Math.cos(a)*rad,276+Math.sin(a)*rad,4,0,Math.PI*2);c.fill()}}
  if(variant===1&&tumbleElapsed>0&&tumbleElapsed<1.6){c.fillStyle='#ffe9ba';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText(fa?'وای شکمم!':'MY BELLY!',180,180)}
  if(command){c.fillStyle='#f9e4b7';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText(['!','✦','!!','★'][commandIndex],180,170)}
  if(variant===2&&!awake){c.fillStyle='#e4d7ff';c.font='bold 25px sans-serif';c.fillText('Z z z',236,227)}
  // Tiny progress feedback keeps each vignette playable without covering the character.
  c.textAlign='center';c.font='bold 12px sans-serif';c.fillStyle='#ffe2a9';
  const status=variant===0?(fa?'شیطنت':'Mischief'):variant===1?(fa?'کمبو':'Combo'):variant===2?(fa?'بیدارباش':'Wake-ups'):variant===3?(fa?'پرش':'Jumps'):(fa?'فرمان':'Orders');
  c.fillText(status+'  '+score,180,125);
  if(variant===1&&streak>1)c.fillText((fa?'زنجیره ':'CHAIN ')+streak,180,147);
  if(variant===3&&escapeStep===3&&react>0)c.fillText(fa?'شنل گیر کرد!':'CAPE STUCK!',180,165);
  if(variant===0&&react>0)c.fillText(fa?'من خیلی ترسناکم!':'I AM TERRIFYING!',180,183);
  if(variant===2&&awake)c.fillText(fa?'من بیدارم! ...فکر کنم':'I AM AWAKE! ...MAYBE',180,190);
  if(variant===3&&react>0&&escapeStep!==3)c.fillText(fa?'هیچ‌کس منو ندید!':'NOBODY SAW ME!',180,190);
  if(variant===4&&react>0)c.fillText((fa?['ایست!','حمله!','چای بیار!','بخواب!']:['HALT!','ATTACK!','TEA TIME!','NAP!'])[commandIndex],180,205);
  c.textAlign='center';c.fillStyle='#fff0fb';c.font='bold 16px sans-serif';c.fillText(fa?member.fa:member.en,180,80);
  c.fillStyle='#f0d7fa';c.font='12px sans-serif';c.fillText(fa?member.hintFa:member.hintEn,180,565);
  // Three-beat mini-story repeats, but each tap advances a distinct setup/twist/punchline.
  c.fillStyle='#18182dbb';c.fillRect(24,580,312,43);
  c.fillStyle='#fff0c8';c.font='12px sans-serif';c.fillText(storyTaps===0?(fa?'برای شروع داستان لمس کن':'Tap to start the story'):storyLine,180,601);
  c.fillStyle='#cfa8ff';c.font='10px sans-serif';c.fillText((fa?'صحنه ':'Scene ')+(storyTaps===0?0:storyBeat+1)+'/3',180,615);
  c.restore();
 }};
}
