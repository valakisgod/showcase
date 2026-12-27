import type {Scene} from './engine';
export function eraserScene(fa:boolean):Scene{
let held=false,count=0;
const tiles=Array.from({length:96},(_,i)=>({x:20+i%12*27,y:165+Math.floor(i/12)*37,seed:i*17%101,at:-20}));
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),t=f.time,x=(f.pointer.x*f.width-(f.width-360*s)/2)/s,y=(f.pointer.y*f.height-(f.height-640*s)/2)/s;
if(f.pointer.active&&!held&&y>130&&y<490){let changed=false;for(const q of tiles){if(Math.hypot(q.x+13-x,q.y+18-y)<65){q.seed=(q.seed*13+37+count)%103;q.at=f.reduced?t-3:t;changed=true}}if(changed)count++}held=f.pointer.active;
c.fillStyle='#080d17';c.fillRect(0,0,f.width,f.height);c.save();c.translate((f.width-360*s)/2,(f.height-640*s)/2);c.scale(s,s);
const bg=c.createLinearGradient(0,0,0,640);bg.addColorStop(0,'#17182e');bg.addColorStop(.55,'#304b51');bg.addColorStop(1,'#0c1820');c.fillStyle=bg;c.fillRect(0,0,360,640);
c.fillStyle='#f1d8ae';c.beginPath();c.arc(270,115,31,0,Math.PI*2);c.fill();
for(const q of tiles){const a=Math.max(0,Math.min(1,(t-q.at-.4)/2.5)),kind=q.seed%4;c.save();c.translate(q.x+13,q.y+18);c.globalAlpha=a;c.scale(.3+.7*a,.3+.7*a);
c.fillStyle=['#486e65','#7c647e','#436a85','#a18a62'][kind];c.beginPath();c.moveTo(-13,0);c.lineTo(0,-12);c.lineTo(13,0);c.lineTo(0,12);c.closePath();c.fill();
if(kind===0){c.fillStyle='#243e39';c.fillRect(-2,-18,4,19);c.fillStyle='#90b68b';c.beginPath();c.moveTo(-9,-7);c.lineTo(0,-30);c.lineTo(9,-7);c.fill()}else if(kind===1){const h=12+q.seed%22;c.fillStyle='#b49baf';c.fillRect(-7,-h,14,h);c.fillStyle='#ffdc9e';c.fillRect(-3,-h+4,3,5);c.fillRect(2,-h+12,3,5)}else if(kind===2){c.strokeStyle='#a5d9e3';c.beginPath();c.moveTo(-9,0);c.quadraticCurveTo(0,-7,9,0);c.stroke()}else{c.fillStyle='#ead4a3';c.beginPath();c.moveTo(-10,0);c.lineTo(0,-19);c.lineTo(10,0);c.fill()}c.restore();
if(a<1&&!f.reduced){c.save();c.globalAlpha=1-a;c.fillStyle='#e7e2ff';for(let j=0;j<(f.quality<.8?2:4);j++){const v=j*2.4+q.seed;c.fillRect(q.x+13+Math.cos(v)*a*25,q.y+18+Math.sin(v)*a*25,2,2)}c.restore()}}
c.textAlign='center';c.fillStyle='#e7e1d7';c.font='14px sans-serif';c.fillText(fa?'هر پایان، آغاز جهانی دیگر است':'Every ending creates another world',180,505);c.font='12px sans-serif';c.fillText(fa?'جهان را لمس کن':'Touch the world to rewrite it',180,530);c.fillStyle='#a8d7bf';c.fillText((fa?'بازآفرینی: ':'RECREATIONS: ')+count,180,554);c.restore();
}};
}
