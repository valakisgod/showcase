import type {Scene} from './engine';
export function advanceTime(v:number,dt:number,rate:number){return Math.max(0,Math.min(1,v+dt*rate/12))}
export function prisonerScene(fa:boolean):Scene{
let v=0,mode=2,last=0,held=false;const rates=[-1,0,1,3];
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s,dt=Math.max(0,Math.min(.05,f.time-last));last=f.time;
if(f.pointer.active&&!held&&x>=20&&x<340&&y>=507&&y<=565){mode=Math.floor((x-20)/80);if(f.reduced)v=advanceTime(v,3,rates[mode]);}held=f.pointer.active;if(!f.reduced)v=advanceTime(v,dt,rates[mode]);
c.fillStyle='#0a0c19';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
const g=c.createRadialGradient(180,280,10,180,280,220);g.addColorStop(0,'#705a4944');g.addColorStop(1,'#0a0c19');c.fillStyle=g;c.fillRect(0,0,360,640);
c.strokeStyle='#c2a277';c.lineWidth=3;c.beginPath();c.moveTo(92,130);c.bezierCurveTo(92,210,165,240,180,280);c.bezierCurveTo(195,320,268,350,268,430);c.lineTo(92,430);c.bezierCurveTo(92,350,165,320,180,280);c.bezierCurveTo(195,240,268,210,268,130);c.closePath();c.stroke();c.fillStyle='#a88b65';c.fillRect(76,120,208,10);c.fillRect(76,430,208,10);
c.fillStyle='#d5ad72';c.beginPath();c.moveTo(102,424);c.lineTo(180,424-65*v);c.lineTo(258,424);c.closePath();c.fill();
for(let i=0;i<(f.quality<.8?120:260);i++){const a=i*2.399,r=Math.sqrt((i*37%260)/260);let px=180+Math.cos(a)*r*19,py=164+Math.sin(a)*r*23;if(i%3!==0){px=180+Math.cos(a)*r*(i%4===0?32:19);py=190+(i*17%100)*.55;}const q=Math.max(0,Math.min(1,(v-(i%31)/31*.7)/.3));px+=(180-px)*Math.sin(q*Math.PI);py+=(400+(i%13)*2-py)*q;px+=(180+Math.sin(a)*30-px)*q*q;c.fillStyle=i%4===0?'#ffe6b0':'#bfa078';c.fillRect(px,py,2,2);}
c.textAlign='center';c.font='14px monospace';c.fillStyle='#e7d4b5';c.fillText(Math.round((1-v)*100)+'%',180,100);c.font='13px sans-serif';c.fillText(v>=1?(fa?'تنها شن باقی مانده است.':'Only sand remains.'):(fa?'زمان، زندان اوست.':'Time is his prison.'),180,479);
const labels=fa?['بازگشت','توقف','ادامه','شتاب']:['Reverse','Pause','Play','Fast'];labels.forEach((label,i)=>{const bx=20+i*80;c.fillStyle=i===mode?'#574539':'#252437';c.fillRect(bx+3,510,74,54);c.strokeStyle='#a58c70';c.strokeRect(bx+3,510,74,54);c.fillStyle='#e7d4b5';c.font='12px sans-serif';c.fillText(label,bx+40,541)});c.restore();
}};
}
