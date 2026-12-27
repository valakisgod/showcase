import type {Scene} from './engine';
export type Creature={x:number;y:number;vx:number;vy:number;kind:number};
export function evolve(a:Creature,all:Creature[],dt:number):Creature{
 let vx=a.vx,vy=a.vy;for(const b of all){if(a===b)continue;const dx=b.x-a.x,dy=b.y-a.y,r=Math.hypot(dx,dy);if(r>1&&r<70){const force=r<22?-35:a.kind===b.kind?12:-8;vx+=dx/r*force*dt;vy+=dy/r*force*dt;}}
 const speed=Math.hypot(vx,vy);if(speed>45){vx*=45/speed;vy*=45/speed;}
 let x=a.x+vx*dt,y=a.y+vy*dt;if(x<30||x>330){vx=-vx;x=Math.max(30,Math.min(330,x));}if(y<130||y>440){vy=-vy;y=Math.max(130,Math.min(440,y));}return {...a,x,y,vx,vy};
}
export function painterScene(fa:boolean):Scene{
 let all:Creature[]=[],kind=0,held=false,last=0;
 const colors=['#8fe9db','#d4a0f4','#ffcb86'];
 return {draw(c,f){
 const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s,dt=Math.max(0,Math.min(.05,f.time-last));last=f.time;
 if(f.pointer.active&&!held){if(y>=510&&y<=565&&x>=20&&x<340){const a=Math.floor((x-20)/80);if(a===3)all=[];else kind=a;}else if(x>=30&&x<=330&&y>=130&&y<=440){const angle=all.length*2.399;all=[...all.slice(-39),{x,y,vx:Math.cos(angle)*24,vy:Math.sin(angle)*24,kind}];}}held=f.pointer.active;
 if(!f.reduced)all=all.map(a=>evolve(a,all,dt));
 c.fillStyle='#090d1c';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
 const bg=c.createRadialGradient(180,280,10,180,280,230);bg.addColorStop(0,'#26233f');bg.addColorStop(1,'#090d1c');c.fillStyle=bg;c.fillRect(0,0,360,640);
 c.strokeStyle='#73618a';c.strokeRect(25,125,310,320);
 for(let i=0;i<all.length;i++){const a=all[i];for(let j=i+1;j<all.length;j++){const b=all[j];if(Math.hypot(a.x-b.x,a.y-b.y)<60){c.strokeStyle=colors[a.kind]+'33';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}}}
 all.forEach((a,i)=>{const col=colors[a.kind],angle=Math.atan2(a.vy,a.vx);c.save();c.translate(a.x,a.y);c.rotate(angle);c.fillStyle=col+'22';c.beginPath();c.arc(0,0,16,0,Math.PI*2);c.fill();c.strokeStyle=col;c.lineWidth=1.5;c.beginPath();if(a.kind===0){c.ellipse(0,0,9,4,0,0,Math.PI*2);}else if(a.kind===1){c.moveTo(10,0);c.lineTo(-7,-7);c.lineTo(-4,0);c.lineTo(-7,7);c.closePath();}else{for(let k=0;k<6;k++){const q=k*Math.PI/3;c.moveTo(0,0);c.lineTo(Math.cos(q)*9,Math.sin(q)*9);}}c.stroke();c.fillStyle=col;c.fillRect(2,-1,2,2);c.restore();});
 c.textAlign='center';c.font='13px sans-serif';c.fillStyle='#ddd0eb';c.fillText((fa?'موجودات: ':'CREATURES: ')+all.length+'/40',180,100);c.fillText(fa?'برای خلق موجود، بوم را لمس کن.':'Tap the canvas to create life.',180,479);
 const labels=fa?['شناگر','پرنده','ستاره','پاک کردن']:['Swimmer','Glider','Star','Clear'];labels.forEach((label,i)=>{const bx=20+i*80;c.fillStyle='#292039';c.fillRect(bx+3,510,74,54);c.strokeStyle=i===kind?colors[i]:'#746481';c.strokeRect(bx+3,510,74,54);c.fillStyle='#e7d8ed';c.font='11px sans-serif';c.fillText(label,bx+40,541)});c.restore();
 }};
}
