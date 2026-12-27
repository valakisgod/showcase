import type {Scene} from './engine';
export function doorScene(fa:boolean):Scene{
let world=0,opened=-100,held=false;
const colors=['#ffc47b','#66e8e0','#c5a1ff'];
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),t=f.reduced?0:f.time;
const x=(f.pointer.x*f.width-(f.width-360*s)/2)/s,y=(f.pointer.y*f.height-(f.height-640*s)/2)/s;
if(f.pointer.active&&!held&&x>75&&x<285&&y>130&&y<490){world=world%3+1;opened=t}held=f.pointer.active;
const a=world?f.reduced?1:Math.min(1,Math.max(0,(t-opened)*1.5)):0, hue=colors[(world||1)-1];
c.fillStyle='#070914';c.fillRect(0,0,f.width,f.height);c.save();c.translate((f.width-360*s)/2,(f.height-640*s)/2);c.scale(s,s);c.beginPath();c.rect(0,0,360,640);c.clip();
const sky=c.createLinearGradient(0,0,0,640);sky.addColorStop(0,'#090719');sky.addColorStop(.58,'#17243c');sky.addColorStop(1,'#060b15');c.fillStyle=sky;c.fillRect(0,0,360,640);
for(let i=0;i<55;i++){const px=(i*137.51)%360,py=(i*73.17)%340;c.globalAlpha=.25+.5*(.5+.5*Math.sin(i+t*.7));c.fillStyle='#e6e9ff';c.fillRect(px,py,i%9===0?2:1,1)}c.globalAlpha=1;
for(let i=0;i<22;i++){const yy=370+i*i*.55; c.strokeStyle='rgba(121,160,204,.16)';c.beginPath();for(let j=0;j<=36;j++){const xx=j*10,wy=yy+Math.sin(j*.55+i+t*.7)*(2+i*.12);if(j===0)c.moveTo(xx,wy);else c.lineTo(xx,wy)}c.stroke()}
const glow=c.createRadialGradient(180,300,10,180,300,180);glow.addColorStop(0,hue+'55');glow.addColorStop(1,hue+'00');c.fillStyle=glow;c.fillRect(0,100,360,400);
c.save();c.beginPath();c.rect(111,160,138,272);c.clip();c.fillStyle='#110e1b';c.fillRect(111,160,138,272);
if(world){c.fillStyle=world===1?'#40234b':world===2?'#082e42':'#1b103e';c.fillRect(111,160,138,272);
if(world===1){c.fillStyle='#ffd19b';c.beginPath();c.arc(180,235,32,0,Math.PI*2);c.fill();for(let i=0;i<6;i++){c.fillStyle=i%2?'#49223e':'#271c37';c.beginPath();c.moveTo(100,432);c.lineTo(115+i*27,270+Math.sin(i*2)*38);c.lineTo(160+i*27,432);c.fill()}}
if(world===2){for(let i=0;i<12;i++){const px=117+i*12;c.strokeStyle='#64e7c9';c.lineWidth=2;c.beginPath();c.moveTo(px,432);c.quadraticCurveTo(px+Math.sin(t+i)*20,340,px,290+i%3*20);c.stroke()}for(let i=0;i<18;i++){c.fillStyle='#b8fff0';c.beginPath();c.arc(115+(i*37)%130,170+(i*53-t*12+100000)%250,1+i%3,0,Math.PI*2);c.strokeStyle='#80e5dd';c.stroke()}}
if(world===3){for(let i=0;i<8;i++){c.save();c.translate(180,290);c.rotate(i*.42+t*.08);c.strokeStyle=hue;c.globalAlpha=.45;c.beginPath();c.ellipse(0,0,60,15+i*3,0,0,Math.PI*2);c.stroke();c.restore()}c.fillStyle='#f0dcff';c.beginPath();c.arc(180,290,13,0,Math.PI*2);c.fill()}
}
c.fillStyle='#211c2e';c.fillRect(111,160,138*(1-a),272);c.restore();
c.strokeStyle=hue;c.lineWidth=3;c.strokeRect(108,157,144,278);c.strokeStyle='#73677e';c.lineWidth=7;c.strokeRect(101,150,158,292);
for(let i=0;i<(f.quality<.8?18:36);i++){const px=180+Math.sin(i*7.3+t*.35)* (35+i*2),py=170+(i*19+t*8)%300;c.fillStyle=hue;c.globalAlpha=.25+.4*Math.sin(i+t)**2;c.fillRect(px,py,2,2)}c.globalAlpha=1;
c.fillStyle='#10101d';c.beginPath();c.ellipse(180,487,24,7,0,0,Math.PI*2);c.fill();c.fillStyle='#c9a98b';c.beginPath();c.arc(180,445,10,0,Math.PI*2);c.fill();c.fillStyle='#252136';c.beginPath();c.moveTo(170,454);c.lineTo(190,454);c.lineTo(199,480);c.lineTo(161,480);c.closePath();c.fill();c.strokeStyle='#b9a2c6';c.lineWidth=2;c.beginPath();c.moveTo(175,480);c.lineTo(174,490);c.moveTo(185,480);c.lineTo(186,490);c.stroke();
c.fillStyle='#f5eaff';c.textAlign='center';c.font='14px sans-serif';c.fillText(world?(fa?['','سرزمین خاکستر','اقیانوس فراموشی','جهان ستارگان'][world]:['','Land of Ash','Ocean of Oblivion','Astral Realm'][world]):(fa?'در را لمس کن':'Touch the door'),180,520);c.font='11px sans-serif';c.fillStyle='#b8a7cc';c.fillText(world?(fa?'دوباره لمس کن؛ جهانی دیگر':'Touch again; another world'):(fa?'هر در، یک جهان':'Every door, a world'),180,540);c.restore();
}};
}
