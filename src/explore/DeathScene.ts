import type {Scene} from './engine';
export function deathScene():Scene{return {draw(c,f){
const {width:w,height:h,time:t,progress:p,pointer:q,quality}=f;
const s=Math.max(w/360,h/640);c.fillStyle='#08070d';c.fillRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.scale(s,s);const zoom=1+.08*Math.sin(p*Math.PI);c.scale(zoom,zoom);c.translate(-180,-320);
const poly=(points:number[][],color:string)=>{c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
const glow=(x:number,y:number,r:number,color:string)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
const sky=c.createLinearGradient(0,0,0,640);sky.addColorStop(0,'#160e20');sky.addColorStop(.6,'#281522');sky.addColorStop(1,'#08090e');c.fillStyle=sky;c.fillRect(-40,-50,440,740);
glow(180,153,140,'#a3394c88');c.strokeStyle='#c45d62';c.lineWidth=3;c.beginPath();c.arc(180,153,56,0,7);c.stroke();c.fillStyle='#100b17';c.beginPath();c.arc(180,153,53,0,7);c.fill();
for(let j=0;j<4;j++){const a=18+j*22,b=360-a,top=20+j*38; c.strokeStyle=['#110d18','#211726','#342333','#49313d'][j];c.lineWidth=12-j*2;c.beginPath();c.moveTo(a,460);c.lineTo(a,top+105);c.quadraticCurveTo(a,top+35,180,top);c.quadraticCurveTo(b,top+35,b,top+105);c.lineTo(b,460);c.stroke()}
for(let side of [-1,1]){const x=180+side*146;poly([[x-17,0],[x+17,0],[x+12,460],[x-12,460]],'#14121d');for(let i=0;i<6;i++){c.fillStyle='#302330';c.fillRect(x-19,50+i*65,38,5)}poly([[x-25,455],[x+25,455],[x+32,475],[x-32,475]],'#251e29')}
for(let i=0;i<8;i++){const y=425+i*29;c.strokeStyle='#38232d';c.lineWidth=1;c.beginPath();c.moveTo(-40,y);c.lineTo(400,y);c.stroke()}for(let i=-5;i<=5;i++){c.beginPath();c.moveTo(180+i*8,415);c.lineTo(180+i*95,680);c.stroke()}
for(let i=0;i<5;i++){const y=440+i*15;poly([[100-i*12,y],[260+i*12,y],[270+i*12,y+13],[90-i*12,y+13]],i%2?'#29212c':'#39303a')}
poly([[112,440],[106,220],[126,188],[138,220],[180,169],[222,220],[234,188],[254,220],[248,440]],'#100e18');poly([[125,430],[122,240],[180,199],[238,240],[235,430]],'#47303b');poly([[133,427],[132,247],[180,212],[228,247],[227,427]],'#211521');
const lift=f.reduced?1:Math.min(1,Math.max(0,(p-.2)*4));const awake=q.active?1:lift;const headY=286-12*awake;
poly([[146,305],[117,349],[103,444],[180,460],[257,444],[243,349],[214,305]],'#0c0b13');poly([[146,310],[163,350],[147,440],[111,443],[130,350]],'#241b2a');poly([[214,310],[197,350],[213,440],[249,443],[230,350]],'#2b1d2b');poly([[164,343],[180,365],[196,343],[205,447],[155,447]],'#14121d');
c.save();c.translate(180,headY);poly([[-43,28],[-39,-17],[-23,-43],[0,-58],[24,-43],[40,-17],[43,28],[20,48],[-20,48]],'#302332');poly([[-34,22],[-27,-18],[0,-44],[27,-18],[34,22],[16,39],[-16,39]],'#08080e');poly([[-20,4],[-14,-9],[14,-9],[20,4],[12,26],[-12,26]],'#302832');for(const side of [-1,1]){glow(side*10,3,18,q.active?'#ff3e4dcc':'#c94b5666');c.fillStyle=q.active?'#fff0c4':'#e86670';c.fillRect(side*10-5,2,10,2+awake*2)}c.restore();
for(const side of [-1,1]){const x=180+side*73;poly([[x-15,356],[x+15,356],[x+20,367],[x-20,367]],'#57404a');poly([[x-11,368],[x+11,368],[x+8,439],[x-8,439]],'#211b25');for(let i=0;i<4;i++){c.strokeStyle='#85747b';c.lineWidth=2;c.beginPath();c.moveTo(x-7+i*4,350);c.lineTo(x-5+i*4,361);c.stroke()}}
for(let i=0;i<8;i++){const x=i<4?24+i*20:336-(i-4)*20,y=490+(i%4)*19;const flicker=1+.15*Math.sin(t*9+i*3);glow(x,y-17,30*flicker,'#ff994744');c.fillStyle='#8c6b63';c.fillRect(x-3,y-10,6,16);c.fillStyle='#ffc48a';c.beginPath();c.ellipse(x+Math.sin(t*8+i),y-16,2.5,7*flicker,0,0,7);c.fill()}
for(let i=0;i<(quality<.8?16:36);i++){const a=i*2.399+t*.18;const x=q.active?q.x*360+Math.cos(a)*(35+i*4):(i*97+t*12)%440-40;const y=q.active?q.y*640+Math.sin(a)*(35+i*4):440+(i*29)%200+Math.sin(a)*16;glow(x,y,30+i%4*12,'#8e78951a')}
const vignette=c.createRadialGradient(180,300,120,180,320,350);vignette.addColorStop(0,'#00000000');vignette.addColorStop(1,'#000000d9');c.fillStyle=vignette;c.fillRect(-40,-50,440,740);c.restore();
}}}
