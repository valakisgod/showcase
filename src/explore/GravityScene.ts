import type {Scene} from './engine';
export function gravityScene(fa:boolean):Scene{
let direction=0,held=false,angle=0,last=0;
const bodies=Array.from({length:24},(_,i)=>({x:45+i*71%270,y:170+i*43%240,vx:0,vy:0,r:3+i%5}));
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),dt=Math.max(0,Math.min(.05,f.time-last));last=f.time;
const x=(f.pointer.x*f.width-(f.width-360*s)/2)/s,y=(f.pointer.y*f.height-(f.height-640*s)/2)/s;
if(f.pointer.active&&!held&&x>=20&&x<340&&y>485&&y<555){direction=Math.floor((x-20)/80);if(f.reduced)for(const p of bodies){p.x=direction===1?35:direction===3?325:p.x;p.y=direction===0?445:direction===2?150:p.y}}held=f.pointer.active;
const gx=[0,-1,0,1][direction],gy=[1,0,-1,0][direction];angle+=((direction*Math.PI/2)-angle)*Math.min(1,dt*4);
for(const p of bodies){p.vx=(p.vx+gx*180*dt)*Math.pow(.985,dt*60);p.vy=(p.vy+gy*180*dt)*Math.pow(.985,dt*60);p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<30+p.r||p.x>330-p.r){p.x=Math.max(30+p.r,Math.min(330-p.r,p.x));p.vx*=-.48}if(p.y<145+p.r||p.y>450-p.r){p.y=Math.max(145+p.r,Math.min(450-p.r,p.y));p.vy*=-.48}}
c.fillStyle='#080b19';c.fillRect(0,0,f.width,f.height);c.save();c.translate((f.width-360*s)/2,(f.height-640*s)/2);c.scale(s,s);c.beginPath();c.rect(0,0,360,640);c.clip();
const bg=c.createRadialGradient(180,300,20,180,300,330);bg.addColorStop(0,'#38305d');bg.addColorStop(1,'#080b19');c.fillStyle=bg;c.fillRect(0,0,360,640);
c.save();c.beginPath();c.rect(22,135,316,325);c.clip();
for(let side=0;side<4;side++){c.save();c.translate(180,297);c.rotate(side*Math.PI/2);for(let i=0;i<8;i++){const px=-150+i*39,h=35+(i*29+side*17)%90;c.fillStyle=side===direction?'#423b69':'#24283f';c.fillRect(px,155-h,32,h);c.strokeStyle='#69638a';c.strokeRect(px,155-h,32,h);for(let j=0;j<Math.floor(h/12);j++){c.fillStyle=(i+j+side)%3===0?'#f0ca88':'#596d98';c.fillRect(px+6,150-h+j*12,5,5);c.fillRect(px+20,150-h+j*12,5,5)}}c.restore()}
c.strokeStyle='#a8a4d3';c.lineWidth=1;c.strokeRect(29,144,302,307);
for(let i=0;i<bodies.length;i++){const p=bodies[i];c.save();c.translate(p.x,p.y);c.rotate(f.reduced?direction*Math.PI/2:angle+i*.3);c.fillStyle=i%3===0?'#ffd48a':'#a7c7ff';c.fillRect(-p.r,-p.r,p.r*2,p.r*2);c.restore()}
c.save();c.translate(180,297);c.rotate(f.reduced?direction*Math.PI/2:angle);c.strokeStyle='#d5bcff';c.lineWidth=3;c.beginPath();c.moveTo(0,-24);c.lineTo(0,24);c.lineTo(-8,15);c.moveTo(0,24);c.lineTo(8,15);c.stroke();c.restore();c.restore();
c.textAlign='center';c.fillStyle='#e7d8ff';c.font='14px sans-serif';c.fillText(fa?'جاذبه فقط یک انتخاب است':'Gravity is only a choice',180,475);
const labels=fa?['پایین','چپ','بالا','راست']:['Down','Left','Up','Right'];for(let i=0;i<4;i++){const px=20+i*80;c.fillStyle=i===direction?'#50416d':'#171a30';c.fillRect(px+3,490,74,55);c.strokeStyle=i===direction?'#d5bcff':'#575477';c.strokeRect(px+3,490,74,55);c.fillStyle='#f0e5ff';c.font='20px sans-serif';c.fillText(['↓','←','↑','→'][i],px+40,513);c.font='11px sans-serif';c.fillText(labels[i],px+40,533)}c.restore();
}};
}
