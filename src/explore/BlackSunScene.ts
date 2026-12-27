import type {Scene} from './engine';
export type Body={x:number;y:number;vx:number;vy:number;lost:boolean};
export function orbitStep(b:Body,mass:number,dt:number):Body{
 if(b.lost)return b;const r=Math.hypot(b.x,b.y);if(r<12+mass*2)return {...b,lost:true};
 const a=mass*18000/Math.pow(r*r+36,1.5),vx=b.vx-b.x*a*dt,vy=b.vy-b.y*a*dt;
 return {x:b.x+vx*dt,y:b.y+vy*dt,vx,vy,lost:false};
}
export function initialBodies():Body[]{return Array.from({length:12},(_,i)=>{const r=48+i*6,a=i*2.399,v=Math.sqrt(18000/r);return {x:r*Math.cos(a),y:r*Math.sin(a),vx:-v*Math.sin(a),vy:v*Math.cos(a),lost:false}})}
export function blackSunScene(fa:boolean):Scene{
 let bodies=initialBodies(),mass=1,held=false,last=0;
 return {draw(c,f){
 const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s,dt=Math.max(0,Math.min(.05,f.time-last));last=f.time;
 if(f.pointer.active&&!held&&x>=20&&x<340&&y>=507&&y<=565){const a=Math.floor((x-20)/80);if(a===3){mass=1;bodies=initialBodies()}else{mass=[1,4,9][a];if(f.reduced)for(let i=0;i<60;i++)bodies=bodies.map(b=>orbitStep(b,mass,1/60));}}held=f.pointer.active;
 if(!f.reduced)for(let i=0;i<3;i++)bodies=bodies.map(b=>orbitStep(b,mass,dt/3));
 c.fillStyle='#080916';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
 const g=c.createRadialGradient(180,280,8,180,280,220);g.addColorStop(0,'#542c56');g.addColorStop(1,'#080916');c.fillStyle=g;c.fillRect(0,0,360,640);
 for(let i=0;i<(f.quality<.8?45:100);i++){c.fillStyle='#c9b8e4';c.globalAlpha=.15+i%5*.1;c.fillRect(i*73.17%360,60+i*37.7%390,1,1);}c.globalAlpha=1;
 const r=12+mass*2;const halo=c.createRadialGradient(180,280,r,180,280,r+65);halo.addColorStop(0,'#ffb56b99');halo.addColorStop(1,'#ff8b4800');c.fillStyle=halo;c.fillRect(80,180,200,200);
 for(let i=0;i<5;i++){c.strokeStyle='#dca36b55';c.lineWidth=1+i*.3;c.beginPath();c.ellipse(180,280,r+8+i*7,(r+8+i*7)*.4,-.25,0,Math.PI*2);c.stroke();}
 c.fillStyle=mass===9?'#030308':'#ffd4a0';c.beginPath();c.arc(180,280,r,0,Math.PI*2);c.fill();c.strokeStyle='#ffcc94';c.lineWidth=2;c.stroke();
 bodies.forEach((b,i)=>{if(b.lost)return;const px=180+b.x,py=280+b.y*.78;c.strokeStyle='#a49bc055';c.beginPath();c.moveTo(px-b.vx*.4,py-b.vy*.31);c.lineTo(px,py);c.stroke();c.fillStyle=['#a6cde8','#d9ad88','#b8a4e7'][i%3];c.beginPath();c.arc(px,py,2+i%4,0,Math.PI*2);c.fill();});
 c.textAlign='center';c.font='13px monospace';c.fillStyle='#e7d2c3';c.fillText((fa?'جرم: ':'MASS: ')+mass+'×',180,100);c.fillText((fa?'اجرام باقی‌مانده: ':'BODIES LEFT: ')+bodies.filter(b=>!b.lost).length,180,465);
 const labels=fa?['ستاره','غول','سیاه‌چاله','از نو']:['Star','Giant','Black hole','Reset'];labels.forEach((label,i)=>{const bx=20+i*80;c.fillStyle='#292037';c.fillRect(bx+3,510,74,54);c.strokeStyle=mass===[1,4,9][i]?'#ffcf91':'#796781';c.strokeRect(bx+3,510,74,54);c.fillStyle='#ead9d0';c.font='11px sans-serif';c.fillText(label,bx+40,541)});c.restore();
 }};
}
