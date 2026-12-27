import type {Scene} from './engine';
export function timeScene(fa:boolean):Scene{
let held=false,mode=2,clock=0,last=0;
const rates=[-1,0,1,3];
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),dt=Math.max(0,Math.min(.05,f.time-last));last=f.time;clock+=dt*rates[mode];
const x=(f.pointer.x*f.width-(f.width-360*s)/2)/s,y=(f.pointer.y*f.height-(f.height-640*s)/2)/s;
if(f.pointer.active&&!held&&x>=20&&x<340&&y>475&&y<555){mode=Math.floor((x-20)/80);if(f.reduced)clock+=rates[mode]*.7}held=f.pointer.active;
const t=clock,phase=((t%8)+8)%8/8;
c.fillStyle='#080713';c.fillRect(0,0,f.width,f.height);c.save();c.translate((f.width-360*s)/2,(f.height-640*s)/2);c.scale(s,s);c.beginPath();c.rect(0,0,360,640);c.clip();
const bg=c.createRadialGradient(180,280,10,180,280,330);bg.addColorStop(0,'#352346');bg.addColorStop(.5,'#17152d');bg.addColorStop(1,'#080713');c.fillStyle=bg;c.fillRect(0,0,360,640);
const color=['#80d9ff','#e1d6ef','#d9b477','#ff947e'][mode];
for(let i=0;i<(f.quality<.8?35:80);i++){const angle=i*2.399+t*.12,r=25+i*2.5;const px=180+Math.cos(angle)*r,py=280+Math.sin(angle)*r*1.35;c.globalAlpha=.2+.5*(.5+.5*Math.sin(i+t));c.fillStyle=color;c.fillRect(px,py,1+i%3,1+i%2)}c.globalAlpha=1;
function dial(px:number,py:number,r:number,offset:number){c.save();c.translate(px,py);c.strokeStyle='#ad8d65';c.lineWidth=3;c.fillStyle='#151321';c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();c.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;c.strokeStyle='#b9a5a0';c.lineWidth=i%3===0?2:1;c.beginPath();c.moveTo(Math.sin(a)*r*.77,Math.cos(a)*r*.77);c.lineTo(Math.sin(a)*r*.9,Math.cos(a)*r*.9);c.stroke()}for(const [a,len,w] of [[t*.8+offset,r*.65,2],[t*.13+offset,r*.45,3]]){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(a)*len,-Math.cos(a)*len);c.stroke()}c.restore()}
for(let i=0;i<6;i++){const a=i*Math.PI/3+t*.09;dial(180+Math.cos(a)*125,280+Math.sin(a)*160,18+i%3*5,i)}
c.save();c.translate(180,280);c.rotate(Math.sin(t*.3)*.08);c.strokeStyle='#e2c29b';c.lineWidth=4;c.strokeRect(-48,-98,96,7);c.strokeRect(-48,91,96,7);c.beginPath();c.moveTo(-40,-91);c.bezierCurveTo(-40,-35,0,-12,0,0);c.bezierCurveTo(0,12,-40,35,-40,91);c.lineTo(40,91);c.bezierCurveTo(40,35,0,12,0,0);c.bezierCurveTo(0,-12,40,-35,40,-91);c.closePath();c.fillStyle='#c9b8ff15';c.fill();c.strokeStyle='#c9b8ff';c.lineWidth=2;c.stroke();c.save();c.clip();c.fillStyle=color;c.fillRect(-45,-88,90,75*(1-phase));c.beginPath();c.moveTo(-40,91);c.lineTo(0,91-65*phase);c.lineTo(40,91);c.fill();for(let i=0;i<10;i++){c.fillRect(Math.sin(i*8)*2,((i*13+t*55)%80+80)%80,2,2)}c.restore();c.restore();
c.textAlign='center';c.font='bold 14px sans-serif';c.fillStyle=color;c.fillText((fa?['زمان معکوس','زمان متوقف','زمان عادی','زمان شتاب‌گرفته']:['TIME REVERSED','TIME FROZEN','TIME FLOWING','TIME ACCELERATED'])[mode],180,455);
const labels=fa?['معکوس','توقف','عادی','سریع']:['Reverse','Freeze','Normal','Fast'];for(let i=0;i<4;i++){const px=20+i*80;c.fillStyle=i===mode?'#54405f':'#171426';c.fillRect(px+3,480,74,60);c.strokeStyle=i===mode?color:'#6a597a';c.strokeRect(px+3,480,74,60);c.fillStyle='#f0e5f6';c.font='19px sans-serif';c.fillText(['«','Ⅱ','▶','»'][i],px+40,503);c.font='11px sans-serif';c.fillText(labels[i],px+40,524)}c.restore();
}};
}
