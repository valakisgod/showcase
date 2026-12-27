import type {Scene} from './engine';
export function reflection(mode:number,current:number,delayed:number,t:number){return mode===0?-current:mode===1?-delayed:mode===2?current:Math.sin(t*1.7)*.8}
export function lyingMirrorScene(fa:boolean):Scene{
let mode=0,pose=0,held=false,escape=0,last=0,history:{t:number;p:number}[]=[];
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s,dt=Math.max(0,Math.min(.05,f.time-last));last=f.time;
if(f.pointer.active&&!held&&x>=20&&x<340&&y>=507&&y<=565){mode=Math.floor((x-20)/80);if(f.reduced)escape=mode===3?1:0;}
if(f.pointer.active&&y>=120&&y<480)pose=Math.max(-1,Math.min(1,(x-180)/100));held=f.pointer.active;
history.push({t:f.time,p:pose});while(history.length>1&&(history[1].t<f.time-.8||history.length>180))history.shift();
if(!f.reduced)escape=Math.max(0,Math.min(1,escape+dt*(mode===3?.6:-1.5)));
const reflected=reflection(mode,pose,history[0].p,f.reduced?1:f.time);
c.fillStyle='#0a0916';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
const g=c.createRadialGradient(180,260,5,180,260,260);g.addColorStop(0,'#342b4c');g.addColorStop(1,'#0a0916');c.fillStyle=g;c.fillRect(0,0,360,640);
c.fillStyle='#171d30';c.fillRect(165,125,155,300);c.strokeStyle='#b8a0cc';c.lineWidth=5;c.strokeRect(165,125,155,300);
function figure(px:number,py:number,p:number,col:string){c.save();c.translate(px,py);c.strokeStyle=col;c.fillStyle=col;c.lineWidth=8;c.lineCap='round';c.beginPath();c.arc(p*8,-57,16,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(p*8,-36);c.lineTo(0,28);c.moveTo(0,-24);c.lineTo(-30,-8+p*30);c.moveTo(0,-24);c.lineTo(30,-8-p*30);c.moveTo(0,28);c.lineTo(-17,68);c.moveTo(0,28);c.lineTo(17,68);c.stroke();c.restore();}
figure(88,300,pose,'#d7c6e8');
c.save();c.beginPath();c.rect(168,128,149,294);c.clip();figure(242,300,reflected,mode===3?'#ed8caa':'#8fcbd8');c.restore();
if(escape>0){c.strokeStyle='#edb3d4';c.lineWidth=1.5;for(let i=0;i<9;i++){const a=i*2.399;c.beginPath();c.moveTo(240,260);c.lineTo(240+Math.cos(a)*35*escape,260+Math.sin(a)*45*escape);c.lineTo(240+Math.cos(a+.2)*70*escape,260+Math.sin(a+.2)*100*escape);c.stroke();}figure(242-escape*95,300+escape*65,reflected,'#ed8caa');}
c.textAlign='center';c.fillStyle='#e7d8ed';c.font='12px sans-serif';c.fillText(fa?'برای حرکت شخصیت، صحنه را لمس کن.':'Touch the scene to move the figure.',180,475);
const labels=fa?['تقلید','فریب','شورش','فرار']:['Obey','Delay','Rebel','Escape'];labels.forEach((v,i)=>{const bx=20+i*80;c.fillStyle=i===mode?'#54405f':'#252437';c.fillRect(bx+3,510,74,54);c.strokeStyle='#9e83b5';c.strokeRect(bx+3,510,74,54);c.fillStyle='#e7d8ed';c.fillText(v,bx+40,541)});c.restore();
}};
}
