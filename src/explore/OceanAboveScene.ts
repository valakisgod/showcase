import type {Scene} from './engine';
export function surface(x:number,t:number,level:number,storm:number){return level+Math.sin(x*.025+t*2)*(8+storm*24)+Math.sin(x*.061-t*1.3)*(3+storm*9)}
export function oceanAboveScene(fa:boolean):Scene{
let mode=0,held=false,level=210,storm=0,last=0;
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s,dt=Math.min(.05,Math.max(0,f.time-last));last=f.time;
if(f.pointer.active&&!held&&x>=20&&x<340&&y>=510&&y<=565)mode=Math.floor((x-20)/80);held=f.pointer.active;
const t=f.reduced?1:f.time,k=f.reduced?1:Math.min(1,dt*2);
level+=([210,310+Math.sin(t*.8)*35,240,470][mode]-level)*k;storm+=((mode===2?1:0)-storm)*k;
c.fillStyle='#101323';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
const sky=c.createLinearGradient(0,0,0,490);sky.addColorStop(0,'#1c344b');sky.addColorStop(1,'#d7a47e');c.fillStyle=sky;c.fillRect(0,0,360,490);
c.fillStyle='#78566a';c.beginPath();c.moveTo(0,440);c.quadraticCurveTo(85,365,180,445);c.quadraticCurveTo(270,390,360,430);c.lineTo(360,490);c.lineTo(0,490);c.fill();
c.save();c.beginPath();c.moveTo(0,0);c.lineTo(360,0);for(let i=360;i>=0;i-=6)c.lineTo(i,surface(i,t,level,storm));c.closePath();c.clip();
const sea=c.createLinearGradient(0,0,0,level);sea.addColorStop(0,'#06172e');sea.addColorStop(.7,'#12506a');sea.addColorStop(1,'#54b8b7');c.fillStyle=sea;c.fillRect(0,0,360,500);
for(let i=0;i<(f.quality<.7?24:48);i++){const a=(i*73+t*(4+i%3))%360,b=(i*37)%Math.max(1,level-20);c.fillStyle='#b3e5e533';c.beginPath();c.arc(a,b,1+i%3*.5,0,Math.PI*2);c.fill();}
for(let i=0;i<2;i++){const a=((t*(12+i*4)+i*180)%480)-60,b=level*.42+i*35;c.save();c.translate(a,b);c.fillStyle='#102b43';c.beginPath();c.ellipse(0,0,42,13,0,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(-34,0);c.quadraticCurveTo(-55,-20,-65,-10);c.lineTo(-53,0);c.lineTo(-65,12);c.quadraticCurveTo(-48,16,-34,0);c.fill();c.beginPath();c.moveTo(5,5);c.quadraticCurveTo(-3,30,-15,21);c.lineTo(-10,5);c.fill();c.restore();}
c.restore();c.strokeStyle='#b6f2e7';c.lineWidth=2;c.beginPath();for(let i=0;i<=360;i+=4){const a=surface(i,t,level,storm);i?c.lineTo(i,a):c.moveTo(i,a)}c.stroke();
c.fillStyle='#181725';c.beginPath();c.arc(180,437,5,0,Math.PI*2);c.fill();c.fillRect(177,442,6,20);
c.fillStyle='#101323';c.fillRect(0,490,360,150);c.textAlign='center';c.font='12px sans-serif';c.fillStyle='#d2e7eb';c.fillText(fa?'اقیانوس را از آسمان پایین بکش.':'Bring the ocean down from the sky.',180,503);
const labels=fa?['آرامش','جزرومد','طوفان','سقوط']:['Calm','Tide','Storm','Fall'];labels.forEach((v,i)=>{const a=20+i*80;c.fillStyle=i===mode?'#235b70':'#1c293d';c.fillRect(a+3,510,74,54);c.strokeStyle='#558f9c';c.strokeRect(a+3,510,74,54);c.fillStyle='#d2e7eb';c.fillText(v,a+40,541)});c.restore();
}};
}
