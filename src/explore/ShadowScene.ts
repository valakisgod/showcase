import type {Scene} from './engine';
export function shadowScene(fa:boolean):Scene{
let held=false,choice=0,changed=-10;
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),t=f.time,x=(f.pointer.x*f.width-(f.width-360*s)/2)/s,y=(f.pointer.y*f.height-(f.height-640*s)/2)/s;
if(f.pointer.active&&!held&&x>=20&&x<340&&y>490&&y<555){choice=1+Math.min(2,Math.floor((x-20)/107));changed=t}held=f.pointer.active;
const m=f.reduced?0:t,a=f.reduced?1:Math.min(1,Math.max(0,(t-changed)*4));
c.fillStyle='#0a0a13';c.fillRect(0,0,f.width,f.height);c.save();c.translate((f.width-360*s)/2,(f.height-640*s)/2);c.scale(s,s);
const bg=c.createLinearGradient(0,0,0,640);bg.addColorStop(0,'#141422');bg.addColorStop(.7,'#4d454a');bg.addColorStop(1,'#14121b');c.fillStyle=bg;c.fillRect(0,0,360,640);
c.fillStyle='#24232d';c.fillRect(0,420,360,220);c.strokeStyle='#51464d';for(let i=0;i<8;i++){c.beginPath();c.moveTo(0,130+i*40);c.lineTo(360,130+i*40);c.stroke()}
const light=c.createRadialGradient(80,165,5,80,165,290);light.addColorStop(0,'#ffe0a288');light.addColorStop(1,'#ffe0a200');c.fillStyle=light;c.fillRect(0,0,360,470);c.strokeStyle='#35313a';c.lineWidth=5;c.beginPath();c.moveTo(80,0);c.lineTo(80,138);c.stroke();c.fillStyle='#d5b58c';c.beginPath();c.moveTo(53,155);c.lineTo(107,155);c.lineTo(95,136);c.lineTo(65,136);c.closePath();c.fill();
function figure(px:number,py:number,scale:number,shadow:boolean){c.save();c.translate(px,py);c.scale(scale,scale);c.strokeStyle=shadow?'#111019':'#b9a2a3';c.fillStyle=shadow?'#111019':'#d5b6a4';c.lineWidth=shadow?12:8;c.lineCap='round';const jump=choice===2&&!shadow?Math.abs(Math.sin(m*5))*22*a:0;c.translate(0,-jump);c.beginPath();c.arc(0,-91,17,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(0,-69);c.lineTo(0,-20);c.moveTo(0,-20);c.lineTo(-15,22);c.moveTo(0,-20);c.lineTo(15,22);c.stroke();
let arms=[-22,-30,22,-30];if(choice===1)arms=shadow?[-15,-47,15,-47]:[-25,-100,25,-30];if(choice===2)arms=shadow?[-26,-65,28,-65]:[-30,-85,30,-85];if(choice===3)arms=shadow?[-28,-100,28,-100]:[-17,-25,17,-25];c.beginPath();c.moveTo(0,-60);c.lineTo(arms[0],arms[1]);c.moveTo(0,-60);c.lineTo(arms[2],arms[3]);c.stroke();if(shadow&&choice){c.fillStyle='#f4cba3';c.fillRect(-8,-95,4,2);c.fillRect(4,-95,4,2)}c.restore()}
figure(237,376,1.55,true);figure(106,395,1,false);
c.textAlign='center';c.fillStyle='#f4dfc5';c.font='13px sans-serif';const lines=fa?['همه‌چیز عادی به نظر می‌رسد…','سایه: خودت دست تکون بده!','سایه: من اضافه‌کاری نمی‌کنم.','سایه: حالا نوبت توئه تقلید کنی.']:['Everything seems normal…','Shadow: Wave it yourself!','Shadow: I do not work overtime.','Shadow: Your turn to copy me.'];c.fillText(lines[choice],180,460);
const labels=fa?['سلام','بپر','استراحت']:['Wave','Jump','Rest'];for(let i=0;i<3;i++){const px=20+i*107;c.fillStyle=choice===i+1?'#55414b':'#24212d';c.fillRect(px+3,495,100,48);c.strokeStyle='#a18a88';c.strokeRect(px+3,495,100,48);c.fillStyle='#f1d8c8';c.fillText(labels[i],px+53,524)}c.restore();
}};
}
