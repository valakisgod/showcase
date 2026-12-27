import type {Scene} from './engine';
export function mangekyoScene(fa:boolean):Scene{
let eye=0,held=false,blink=-10,switched=true,next=4;
const names=fa?['ایتاچی','ساسکه','اوبیتو','شیسویی','مادارا']:['ITACHI','SASUKE','OBITO','SHISUI','MADARA'];
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),t=f.time,m=f.reduced?0:t;
if((f.pointer.active&&!held)||(!f.reduced&&t>=next&&t-blink>.8)){if(f.reduced)eye=(eye+1)%5;else if(t-blink>.8){blink=t;switched=false;next=t+4.5}}held=f.pointer.active;
const p=Math.max(0,Math.min(1,(t-blink)/.65)),open=f.reduced?1:Math.max(.001,1-Math.sin(p*Math.PI)**2);
if(!switched&&p>=.5){eye=(eye+1)%5;switched=true}
c.fillStyle='#08060d';c.fillRect(0,0,f.width,f.height);c.save();c.translate((f.width-360*s)/2,(f.height-640*s)/2);c.scale(s,s);
const bg=c.createRadialGradient(180,300,10,180,300,250);bg.addColorStop(0,['#521023','#4d112a','#471522','#441c26','#5b1420'][eye]);bg.addColorStop(1,'#08060d');c.fillStyle=bg;c.fillRect(0,0,360,640);
for(let i=0;i<(f.quality<.8?20:48);i++){const a=i*2.399+m*.15,r=100+i*2.1;c.fillStyle='#e83850';c.globalAlpha=.15+.25*(.5+.5*Math.sin(i+m));c.fillRect(180+Math.cos(a)*r,300+Math.sin(a)*r,2,2)}c.globalAlpha=1;
function outline(){c.beginPath();c.moveTo(15,300);c.bezierCurveTo(100,300-110*open,260,300-110*open,345,300);c.bezierCurveTo(260,300+90*open,100,300+90*open,15,300);c.closePath()}
c.save();outline();c.clip();c.fillStyle='#ddd0d7';c.fillRect(0,180,360,240);c.translate(180,300);
const iris=c.createRadialGradient(0,0,8,0,0,79);iris.addColorStop(0,'#980d28');iris.addColorStop(.65,'#ef354b');iris.addColorStop(1,'#3b0a1c');c.fillStyle=iris;c.beginPath();c.arc(0,0,79,0,Math.PI*2);c.fill();
c.save();c.rotate(m*.18);c.fillStyle='#130b15';c.strokeStyle='#130b15';c.lineWidth=5;
const count=[3,6,3,4,3][eye];
for(let i=0;i<count;i++){c.save();c.rotate(i*Math.PI*2/count);c.beginPath();
if(eye===0){c.moveTo(0,0);c.bezierCurveTo(-12,-22,-55,-38,-53,-60);c.bezierCurveTo(-22,-47,13,-59,16,-75);c.bezierCurveTo(30,-43,14,-14,0,0);c.fill()}
else if(eye===1){c.moveTo(0,-12);c.quadraticCurveTo(-29,-42,0,-75);c.quadraticCurveTo(29,-42,0,-12);c.stroke()}
else if(eye===2){c.moveTo(0,0);c.quadraticCurveTo(9,-35,58,-52);c.lineTo(18,-74);c.quadraticCurveTo(-12,-35,0,0);c.fill()}
else if(eye===3){c.moveTo(-8,-8);c.lineTo(-8,-73);c.lineTo(19,-57);c.lineTo(37,-26);c.lineTo(8,-8);c.closePath();c.fill()}
else{c.moveTo(0,-20);c.lineTo(-13,-49);c.lineTo(-8,-73);c.lineTo(8,-73);c.lineTo(13,-49);c.closePath();c.fill();c.beginPath();c.arc(0,-45,10,0,Math.PI*2);c.fill()}
c.restore()}
if(eye===4){c.beginPath();c.arc(0,0,46,0,Math.PI*2);c.stroke()}c.beginPath();c.arc(0,0,eye===1?10:17,0,Math.PI*2);c.fill();c.restore();
c.fillStyle='#ffffff88';c.beginPath();c.ellipse(-28,-31,13,5,-.4,0,Math.PI*2);c.fill();c.restore();outline();c.strokeStyle='#51303f';c.lineWidth=5;c.stroke();
c.textAlign='center';c.fillStyle='#ef5365';c.font='bold 20px sans-serif';c.fillText(names[eye],180,432);c.font='12px sans-serif';c.fillStyle='#d5c3d2';c.fillText(fa?'لمس کن تا مانگکیو تغییر کند':'Touch to awaken the next Mangekyo',180,460);for(let i=0;i<5;i++){c.fillStyle=i===eye?'#ef5365':'#514052';c.beginPath();c.arc(144+i*18,485,3,0,Math.PI*2);c.fill()}c.restore();
}};
}
