import type {Scene} from './engine';
export function dojutsuScene(fa:boolean):Scene{
let eye=0,held=false,blink=-10,switched=true,next=4;
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),t=f.time;
if((f.pointer.active&&!held)||(!f.reduced&&t>=next&&t-blink>.8)){if(f.reduced){eye=(eye+1)%3}else if(t-blink>.8){blink=t;switched=false;next=t+4.5}}held=f.pointer.active;
const p=Math.max(0,Math.min(1,(t-blink)/.65)),lid=f.reduced?0:Math.sin(p*Math.PI)**2;
if(!switched&&p>=.5){eye=(eye+1)%3;switched=true}
const colors=['#ed344d','#b19ae8','#e5e3f4'],color=colors[eye],motion=f.reduced?0:t;
c.fillStyle='#090710';c.fillRect(0,0,f.width,f.height);c.save();c.translate((f.width-360*s)/2,(f.height-640*s)/2);c.scale(s,s);
const bg=c.createRadialGradient(180,300,10,180,300,260);bg.addColorStop(0,color+'38');bg.addColorStop(1,'#090710');c.fillStyle=bg;c.fillRect(0,0,360,640);
for(let i=0;i<(f.quality<.8?22:48);i++){const a=i*2.399+motion*.14,r=95+i*2.3;c.fillStyle=color;c.globalAlpha=.12+.25*(.5+.5*Math.sin(i+motion));c.fillRect(180+Math.cos(a)*r,300+Math.sin(a)*r,2,2)}c.globalAlpha=1;
const open=Math.max(.005,1-lid);c.save();c.beginPath();c.moveTo(20,300);c.bezierCurveTo(95,300-104*open,265,300-104*open,340,300);c.bezierCurveTo(265,300+86*open,95,300+86*open,20,300);c.closePath();c.clip();c.fillStyle=eye===2?'#e4e0ed':'#e0d9df';c.fillRect(15,190,330,220);
const dx=f.pointer.active?0:(f.pointer.x-.5)*8,dy=f.pointer.active?0:(f.pointer.y-.5)*5;c.translate(180+dx,300+dy);
const iris=c.createRadialGradient(0,0,3,0,0,76);iris.addColorStop(0,eye===0?'#700b1c':eye===1?'#7963b5':'#f3f1fa');iris.addColorStop(.8,color);iris.addColorStop(1,eye===2?'#b4aec8':'#22182d');c.fillStyle=iris;c.beginPath();c.arc(0,0,76,0,Math.PI*2);c.fill();
c.strokeStyle=eye===2?'#bcb6d2':'#221523';c.lineWidth=eye===1?2.4:1.5;
for(let i=0;i<(eye===1?5:eye===0?2:1);i++){c.beginPath();c.arc(0,0,eye===1?14+i*14:eye===0?35+i*28:45,0,Math.PI*2);c.stroke()}
if(eye===0){c.save();c.rotate(motion*.3);for(let i=0;i<3;i++){c.save();c.rotate(i*Math.PI*2/3);c.translate(0,-48);c.fillStyle='#170d19';c.beginPath();c.arc(0,0,9,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(-7,-3);c.quadraticCurveTo(-15,8,2,17);c.quadraticCurveTo(-5,8,7,3);c.fill();c.restore()}c.restore()}
if(eye!==2){c.fillStyle='#100b17';c.beginPath();c.arc(0,0,eye===0?13:7,0,Math.PI*2);c.fill()}else{c.strokeStyle='#c9c4da';for(let i=0;i<32;i++){const a=i*Math.PI/16;c.beginPath();c.moveTo(Math.cos(a)*48,Math.sin(a)*48);c.lineTo(Math.cos(a)*72,Math.sin(a)*72);c.stroke()}}
c.fillStyle='#ffffff88';c.beginPath();c.ellipse(-25,-30,13,6,-.4,0,Math.PI*2);c.fill();c.restore();
c.strokeStyle='#352331';c.lineWidth=5;c.beginPath();c.moveTo(20,300);c.bezierCurveTo(95,300-104*open,265,300-104*open,340,300);c.bezierCurveTo(265,300+86*open,95,300+86*open,20,300);c.stroke();
if(eye===2){c.strokeStyle='#a69ab8';c.lineWidth=1.4;for(let i=0;i<4;i++){c.beginPath();c.moveTo(24,275+i*17);c.lineTo(9,265+i*23);c.lineTo(0,270+i*21);c.stroke();c.beginPath();c.moveTo(336,275+i*17);c.lineTo(351,265+i*23);c.lineTo(360,270+i*21);c.stroke()}}
c.textAlign='center';c.fillStyle=color;c.font='bold 20px sans-serif';c.fillText((fa?['شارینگان','رینگان','بیاکوگان']:['SHARINGAN','RINNEGAN','BYAKUGAN'])[eye],180,435);c.fillStyle='#d5c9e2';c.font='12px sans-serif';c.fillText(fa?'لمس کن تا چشم بیدار شود':'Touch to awaken the next eye',180,460);for(let i=0;i<3;i++){c.fillStyle=i===eye?color:'#51465e';c.beginPath();c.arc(162+i*18,485,3,0,Math.PI*2);c.fill()}c.restore();
}};
}
