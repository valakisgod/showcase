import type {Scene} from './engine';
export function flowerScene(fa:boolean):Scene{
let held=false,choice=-1,at=0;
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),t=f.reduced?0:f.time;
const x=(f.pointer.x*f.width-(f.width-360*s)/2)/s,y=(f.pointer.y*f.height-(f.height-640*s)/2)/s;
if(f.pointer.active&&!held&&x>30&&x<330&&y>370&&y<550){choice=Math.min(2,Math.floor((x-30)/100));at=t}held=f.pointer.active;
const age=choice<0?0:f.reduced?2:Math.max(0,t-at), wilt=Math.min(1,age*1.6);
c.fillStyle='#100c1c';c.fillRect(0,0,f.width,f.height);c.save();c.translate((f.width-360*s)/2,(f.height-640*s)/2);c.scale(s,s);c.beginPath();c.rect(0,0,360,640);c.clip();
const bg=c.createLinearGradient(0,0,0,640);bg.addColorStop(0,'#18142e');bg.addColorStop(1,'#30243a');c.fillStyle=bg;c.fillRect(0,0,360,640);
c.fillStyle='#080d20';c.fillRect(24,105,312,230);c.strokeStyle='#67516b';c.lineWidth=5;c.strokeRect(24,105,312,230);c.beginPath();c.moveTo(180,105);c.lineTo(180,335);c.stroke();
c.fillStyle='#e7d6a5';c.beginPath();c.arc(275,155,25,0,Math.PI*2);c.fill();for(let i=0;i<9;i++){c.fillStyle='#17192d';c.fillRect(27+i*35,230-i%3*20,30,105)}
c.fillStyle='#4b3549';c.fillRect(30,75,300,42);c.strokeStyle='#d3a8b8';c.strokeRect(30,75,300,42);c.textAlign='center';c.fillStyle='#f9d4db';c.font='bold 17px sans-serif';c.fillText(fa?'گل‌فروشی مرگ':'DEATH & BLOOMS',180,102);
const bob=f.reduced?0:Math.sin(t*2)*2;c.save();c.translate(180,265+bob);
c.fillStyle='#161321';c.beginPath();c.moveTo(-55,125);c.quadraticCurveTo(-65,30,-40,-20);c.quadraticCurveTo(0,-95,40,-20);c.quadraticCurveTo(65,30,55,125);c.closePath();c.fill();
c.strokeStyle='#665477';c.lineWidth=3;c.stroke();c.fillStyle='#e7ddc9';c.beginPath();c.ellipse(0,-8,28,34,0,0,Math.PI*2);c.fill();c.fillRect(-15,12,30,16);c.fillStyle='#201a2a';for(const e of [-12,12]){c.beginPath();c.ellipse(e,-10,8,10,0,0,Math.PI*2);c.fill()}c.beginPath();c.moveTo(0,0);c.lineTo(-4,8);c.lineTo(4,8);c.fill();c.strokeStyle='#544453';c.lineWidth=1.5;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*5,17);c.lineTo(i*5,27);c.stroke()}c.restore();
c.fillStyle='#614353';c.fillRect(16,390,328,94);c.fillStyle='#a27776';c.fillRect(12,382,336,13);
const names=fa?['رز','لاله','کاکتوس']:['Rose','Tulip','Cactus'];const colors=['#ed7695','#f5c46e','#7cce9b'];
for(let i=0;i<3;i++){const px=80+i*100,dead=choice===i&&i!==2,drop=dead?wilt:0;c.save();c.translate(px,378);c.fillStyle='#bb8271';c.beginPath();c.moveTo(-22,0);c.lineTo(22,0);c.lineTo(15,35);c.lineTo(-15,35);c.closePath();c.fill();c.strokeStyle=dead?'#92705b':'#6aa981';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(0,-30,drop*22,-58+drop*32);c.stroke();c.translate(drop*22,-58+drop*32);c.rotate(drop*1.4);c.fillStyle=dead&&drop>.5?'#8a6c68':colors[i];if(i===2){c.beginPath();c.ellipse(0,10,12,25,0,0,Math.PI*2);c.fill();c.strokeStyle='#d6ebbb';c.lineWidth=1;for(let j=0;j<7;j++){c.beginPath();c.moveTo(-10+j%2*20,j*5-6);c.lineTo(-15+j%2*30,j*5-9);c.stroke()}}else{for(let j=0;j<6;j++){c.beginPath();c.ellipse(Math.cos(j*Math.PI/3)*9,Math.sin(j*Math.PI/3)*9,9,6,j*Math.PI/3,0,Math.PI*2);c.fill()}c.fillStyle='#e5c494';c.beginPath();c.arc(0,0,5,0,Math.PI*2);c.fill()}c.restore();c.fillStyle=choice===i?'#ffe4b2':'#eee0e6';c.font='13px sans-serif';c.fillText(names[i],px,440);c.strokeStyle=choice===i?'#e7bfa2':'#9b748a';c.strokeRect(px-38,420,76,30)}
if(choice>=0){const px=80+choice*100;c.strokeStyle='#e4d8c6';c.lineWidth=6;c.beginPath();c.moveTo(180,350);c.quadraticCurveTo(px,345,px,310);c.stroke();if(choice===2){c.fillStyle='#ffe0a2';c.font='bold 20px sans-serif';c.fillText('!',px+22,303)}else for(let i=0;i<8;i++){c.fillStyle='#b48b82';c.globalAlpha=Math.max(0,1-age/3);c.fillRect(px+Math.sin(i*8)*age*15,320+age*18+i*3,3,3)}c.globalAlpha=1}
c.fillStyle='#f6e5ed';c.font='15px sans-serif';c.fillText(choice<0?(fa?'یه گل انتخاب کن':'Pick a flower'):choice===2?(fa?'آخ! این یکی منو کشت!':'Ouch! This one killed me!'):(fa?'خب... گل خشک هم می‌فروشیم.':'Well... we sell dried flowers now.'),180,505);c.font='11px sans-serif';c.fillStyle='#cbb4c9';c.fillText(fa?'انتخاب دیگری امتحان کن':'Try another flower',180,526);c.restore();
}};
}
