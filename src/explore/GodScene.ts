import type {Scene} from './engine';
export function godScene(fa:boolean):Scene{
let awake=false,held=false,changed=0,from=0;
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),t=f.reduced?0:f.time;
const blend=()=>f.reduced?Number(awake):from+(Number(awake)-from)*Math.min(1,Math.max(0,(t-changed)/2.5));
const x=(f.pointer.x*f.width-(f.width-360*s)/2)/s,y=(f.pointer.y*f.height-(f.height-640*s)/2)/s;
if(f.pointer.active&&!held&&x>30&&x<330&&y>160&&y<550){from=blend();awake=!awake;changed=t}held=f.pointer.active;
const a=blend(),breath=Math.sin(t*.7)*2;
c.fillStyle='#080d1a';c.fillRect(0,0,f.width,f.height);c.save();c.translate((f.width-360*s)/2,(f.height-640*s)/2);c.scale(s,s);c.beginPath();c.rect(0,0,360,640);c.clip();
const sky=c.createLinearGradient(0,0,0,640);sky.addColorStop(0,'#10152c');sky.addColorStop(.6,'#66516b');sky.addColorStop(1,'#172a34');c.fillStyle=sky;c.fillRect(0,0,360,640);
c.fillStyle='#e3c9b0';c.beginPath();c.arc(267,128,42,0,Math.PI*2);c.fill();
for(let j=0;j<3;j++){c.fillStyle=['#51485f','#343d50','#263b46'][j];c.beginPath();c.moveTo(0,430);for(let i=0;i<=12;i++)c.lineTo(i*32,280+j*38+Math.sin(i*2.7+j)*45);c.lineTo(360,640);c.lineTo(0,640);c.fill()}
c.save();c.translate(180,420);c.rotate(-a*.14);c.translate(-180,-420+breath-a*32);
const rock=c.createLinearGradient(0,260,0,530);rock.addColorStop(0,'#83958b');rock.addColorStop(.5,'#465b59');rock.addColorStop(1,'#253c42');c.fillStyle=rock;
c.beginPath();c.moveTo(-20,480);c.quadraticCurveTo(10,360,78,345);c.quadraticCurveTo(115,290,181,345);c.quadraticCurveTo(212,365,235,320);c.quadraticCurveTo(285,280,318,328);c.lineTo(337,350);c.lineTo(326,362);c.lineTo(340,380);c.lineTo(320,387);c.quadraticCurveTo(325,425,280,440);c.quadraticCurveTo(220,495,150,505);c.lineTo(-20,550);c.closePath();c.fill();
c.strokeStyle='#a5b3a0';c.lineWidth=2;c.beginPath();c.moveTo(264,348);c.quadraticCurveTo(285,357,305,345);c.stroke();
if(a>.05){c.globalAlpha=a;c.fillStyle='#f9d99b';c.beginPath();c.ellipse(285,348,15,3+a*5,0,0,Math.PI*2);c.fill();c.fillStyle='#19282d';c.beginPath();c.ellipse(285,348,3,3+a*4,0,0,Math.PI*2);c.fill();c.globalAlpha=1}
c.strokeStyle='#263f42';c.lineWidth=3;for(let i=0;i<8;i++){const px=15+i*29;c.beginPath();c.moveTo(px,390+Math.sin(i)*25);c.lineTo(px+12,425);c.lineTo(px+3,451);c.stroke()}
for(let i=0;i<18;i++){const px=16+i*10,py=345-42*Math.exp(-((px-115)**2)/2400)+Math.sin(i)*3;const h=10+i%4*5;c.fillStyle='#23343c';c.fillRect(px-4,py-h,8,h);c.fillStyle='#a4a08c';c.beginPath();c.moveTo(px-6,py-h);c.lineTo(px,py-h-7);c.lineTo(px+6,py-h);c.fill();c.fillStyle='#ffd38a';c.fillRect(px-1,py-h+4,2,3)}
for(let i=0;i<5;i++){const px=35+i*35,py=350-40*Math.exp(-((px-115)**2)/2400);c.fillStyle='#728d70';c.beginPath();c.moveTo(px-7,py);c.lineTo(px,py-22);c.lineTo(px+7,py);c.fill()}
c.strokeStyle='#d5c9a0';c.lineWidth=2;c.beginPath();c.moveTo(5,350);c.quadraticCurveTo(100,300,190,354);c.stroke();for(let i=0;i<9;i++){const q=(i/9+t*.025)%1;c.fillStyle='#ffe3a3';c.fillRect(5+185*q,350-100*q*(1-q),2,2)}
c.restore();
for(let i=0;i<(f.quality<.8?22:48);i++){const px=(i*97.3+t*(2+i%4))%360,py=240+(i*53)%290-a*((i*17+t*10)%70);c.globalAlpha=.2+a*.45;c.fillStyle=a>.5?'#f4cf9a':'#d5e0c8';c.fillRect(px,py,1+i%2,1+i%2)}c.globalAlpha=1;
c.textAlign='center';c.fillStyle='#f4e7d6';c.font='15px sans-serif';c.fillText(awake?(fa?'زمین بیدار شد':'The earth has awakened'):(fa?'آن‌ها نمی‌دانند زمین زنده است':'They do not know the earth is alive'),180,520);c.font='12px sans-serif';c.fillStyle='#d6c6c7';c.fillText(awake?(fa?'لمس کن تا دوباره بخوابد':'Touch to lull it back to sleep'):(fa?'لمس کن تا بیدار شود':'Touch to awaken'),180,542);c.restore();
}};
}
