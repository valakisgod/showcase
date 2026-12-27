import type {Scene} from './engine';
export function approach(a:number,b:number,dt:number){return a+(b-a)*Math.min(1,Math.max(0,dt)*5)}
export function gaze(x:number,y:number,px:number,py:number){const d=Math.max(1,Math.hypot(px-x,py-y));return [4*(px-x)/d,4*(py-y)/d]}
export function nightmareScene(fa:boolean):Scene{
let mode=0,held=false,last=0,flip=0,breath=0,portal=0,eyes=0,px=180,py=280;
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s,dt=Math.min(.05,Math.max(0,f.time-last));last=f.time;
if(f.pointer.active&&!held&&x>=20&&x<340&&y>=510&&y<=565)mode=Math.floor((x-20)/80);held=f.pointer.active;if(y<490){px=x;py=y;}
const step=(a:number,b:number)=>f.reduced?b:approach(a,b,dt);
flip=step(flip,mode===1?1:0);breath=step(breath,mode===0?1:0);portal=step(portal,mode===2?1:0);eyes=step(eyes,mode===3?1:0);
const t=f.reduced?1:f.time,w=Math.sin(t*2)*18*breath;
c.fillStyle='#080811';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
c.save();c.translate(180,280);c.rotate(Math.PI*flip);c.translate(-180,-280);
const poly=(p:number[][],color:string)=>{c.fillStyle=color;c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fill();c.strokeStyle='#665068';c.lineWidth=1;c.stroke()};
poly([[20,95],[340,95],[255-w,180],[105+w,180]],'#201b31');poly([[20,465],[340,465],[255-w,365],[105+w,365]],'#302334');poly([[20,95],[105+w,180],[105+w,365],[20,465]],'#37263c');poly([[340,95],[255-w,180],[255-w,365],[340,465]],'#30263d');poly([[105+w,180],[255-w,180],[255-w,365],[105+w,365]],'#171321');
for(let i=0;i<8;i++){const q=i/8;c.strokeStyle='#79607855';c.beginPath();c.moveTo(20+320*q,465);c.lineTo(105+w+(150-2*w)*q,365);c.stroke();}
c.fillStyle='#090910';c.fillRect(150,225,60,140);c.strokeStyle='#9b748d';c.strokeRect(150,225,60,140);
if(portal>.01){c.save();c.beginPath();c.rect(150,225,60,140);c.clip();for(let i=0;i<12;i++){const z=((i/12+t*.16)%1);c.strokeStyle='rgba(190,100,230,'+(portal*(1-z))+')';c.strokeRect(180-80*z,295-130*z,160*z,260*z);}c.restore();}
for(let i=0;i<(f.quality<.7?8:16);i++){const a=i*2.399,ex=180+Math.cos(a)*(90+i%3*13),ey=270+Math.sin(a)*135;const [gx,gy]=gaze(ex,ey,px,py);c.globalAlpha=eyes;c.fillStyle='#d5a5b8';c.beginPath();c.ellipse(ex,ey,11,5,0,0,Math.PI*2);c.fill();c.fillStyle='#30142e';c.beginPath();c.arc(ex+gx,ey+gy,3,0,Math.PI*2);c.fill();}c.globalAlpha=1;c.restore();
c.textAlign='center';c.fillStyle='#d8bfd8';c.font='12px sans-serif';c.fillText(fa?'قوانین اتاق را تغییر بده.':'Rewrite the rules of the room.',180,490);
const labels=fa?['تنفس','وارونه','دروازه','چشم‌ها']:['Breathe','Invert','Portal','Watch'];labels.forEach((v,i)=>{const bx=20+i*80;c.fillStyle=i===mode?'#613d59':'#211c2c';c.fillRect(bx+3,510,74,54);c.strokeStyle='#9b748d';c.strokeRect(bx+3,510,74,54);c.fillStyle='#f0d7e5';c.fillText(v,bx+40,541)});c.restore();
}};
}
