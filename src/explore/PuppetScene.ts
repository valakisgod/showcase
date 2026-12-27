import type {Scene} from './engine';
type Point={x:number;y:number};
export type PuppetState={left:boolean;right:boolean;free:boolean};
export function puppetAction(state:PuppetState,action:number):PuppetState{
 if(action===4)return {left:false,right:false,free:false};
 if(action===3)return {...state,free:true};
 if(state.free)return state;
 return action===1?{...state,left:!state.left}:action===2?{...state,right:!state.right}:state;
}
export function puppetScene(fa:boolean):Scene{
 let state:PuppetState={left:false,right:false,free:false},held=false,cutAt=-10;
 let lifts=[0,0],last=0;
 const clamp=(n:number)=>Math.max(0,Math.min(1,n));
 return {draw(c,f){
 const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,t=f.time;
 const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
 if(f.pointer.active&&!held){
 let action=0;
 if(y>=508&&y<=564&&x>=20&&x<340)action=1+Math.min(3,Math.floor((x-20)/80));
 else if(y>=125&&y<=435&&x>=65&&x<=295)action=x<180?1:2;
 if(action){const old=state.free;state=puppetAction(state,action);if(!old&&state.free)cutAt=t;}
 }
 held=f.pointer.active;
 const dt=Math.max(0,Math.min(.05,t-last));last=t;
 const ease=f.reduced?1:1-Math.exp(-dt*9);
 lifts[0]+=(Number(state.left)-lifts[0])*ease;lifts[1]+=(Number(state.right)-lifts[1])*ease;
 const m=f.reduced?0:t,freedom=state.free?(f.reduced?1:clamp((t-cutAt)*1.5)):0;
 const sway=state.free?Math.sin(m*1.8)*10*freedom:Math.sin(m*1.1)*3;
 const bob=state.free?Math.sin(m*3.6)*6*freedom:0;
 c.fillStyle='#08070e';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
 const bg=c.createLinearGradient(0,0,0,640);bg.addColorStop(0,'#130b1d');bg.addColorStop(.56,'#281d27');bg.addColorStop(1,'#08070d');c.fillStyle=bg;c.fillRect(0,0,360,640);
 // Receding proscenium arches and worn stage.
 for(let i=0;i<5;i++){const a=16+i*18;c.strokeStyle=i%2?'#36242e':'#65413c';c.lineWidth=i===0?3:1;c.beginPath();c.moveTo(a,440);c.lineTo(a,142);c.bezierCurveTo(a,30,360-a,30,360-a,142);c.lineTo(360-a,440);c.stroke();}
 const beam=c.createLinearGradient(0,35,0,460);beam.addColorStop(0,'#ffd7a525');beam.addColorStop(1,'#d58b6210');c.fillStyle=beam;c.beginPath();c.moveTo(160,34);c.lineTo(200,34);c.lineTo(315,460);c.lineTo(45,460);c.closePath();c.fill();
 c.fillStyle='#1b131d';c.fillRect(0,422,360,78);c.strokeStyle='#4b3336';c.lineWidth=1;
 for(let i=-5;i<=5;i++){c.beginPath();c.moveTo(180+i*14,423);c.lineTo(180+i*65,500);c.stroke();}
 for(let i=0;i<6;i++){const yy=423+i*i*3;c.beginPath();c.moveTo(0,yy);c.lineTo(360,yy);c.stroke();}
 // Velvet curtains.
 for(const side of [0,1]){c.save();if(side){c.translate(360,0);c.scale(-1,1)}const g=c.createLinearGradient(0,0,68,0);g.addColorStop(0,'#240c23');g.addColorStop(.5,'#723245');g.addColorStop(1,'#260f24');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(85,0);c.bezierCurveTo(64,100,27,246,43,415);c.lineTo(0,454);c.closePath();c.fill();for(let j=0;j<6;j++){c.strokeStyle='#130b1b66';c.lineWidth=3;c.beginPath();c.moveTo(j*13,0);c.quadraticCurveTo(j*6+5,200,j*5,435);c.stroke()}c.restore();}
 const count=f.quality<.8?22:48;
 for(let i=0;i<count;i++){const px=60+(i*79.17)%240,py=75+((i*37.3+m*(4+i%4))%342);c.fillStyle='rgba(240,198,150,'+(.08+(i%5)*.045)+')';c.fillRect(px+Math.sin(m*.6+i)*7,py,1+i%2,1+i%2);}
 c.save();c.translate(180+sway,0);c.fillStyle='#0007';c.beginPath();c.ellipse(0,439,60+freedom*8,12,0,0,Math.PI*2);c.fill();c.restore();
 const cx=180+sway,cy=280+bob;
 const head={x:cx+Math.sin(m*1.5)*freedom*4,y:cy-79},hip={x:cx,y:cy+53};
 const shoulders=[{x:cx-25,y:cy-32},{x:cx+25,y:cy-32}];
 const arms=shoulders.map((p,i)=>{const dir=i===0?-1:1,lift=state.free?.65+.32*Math.sin(m*3+i*2):lifts[i];return {elbow:{x:p.x+dir*(29+lift*9),y:p.y+30-lift*38},hand:{x:p.x+dir*(47+lift*18),y:p.y+65-lift*116}}});
 const knees=[{x:cx-19+freedom*Math.sin(m*3)*13,y:cy+100},{x:cx+19-freedom*Math.sin(m*3)*13,y:cy+100}];
 const feet=[{x:cx-25-freedom*Math.sin(m*3)*17,y:cy+148},{x:cx+25+freedom*Math.sin(m*3)*17,y:cy+148}];
 const line=(a:Point,b:Point,w:number,color:string)=>{c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()};
 const joint=(p:Point,r:number)=>{c.fillStyle='#be966a';c.beginPath();c.arc(p.x,p.y,r,0,Math.PI*2);c.fill();c.strokeStyle='#513343';c.lineWidth=2;c.stroke()};
 const anchors=[{x:105,y:84},{x:180,y:74},{x:255,y:84}];
 const ends=[arms[0].hand,{x:head.x,y:head.y-27},arms[1].hand];
 line({x:105,y:84},{x:255,y:84},5,'#8e674e');line({x:180,y:84},{x:180,y:15},1,'#ad977b');
 anchors.forEach((a,i)=>{if(!state.free){line(a,ends[i],1.2,i!==1&&lifts[i===0?0:1]>.5?'#ffe0a6':'#b9a2a3')}else{const fall=clamp((t-cutAt)*.7);const end={x:a.x+Math.sin(m*3+i)*8,y:a.y+38+Math.sin(fall*Math.PI)*80};line(a,end,1,'#a68682');if(!f.reduced&&fall<1)line({x:ends[i].x,y:ends[i].y-14-fall*90},ends[i],1,'#d3a19b')}});
 for(let i=0;i<2;i++){const h={x:hip.x+(i?10:-10),y:hip.y};line(h,knees[i],15,'#654050');line(knees[i],feet[i],11,'#aa7856');joint(knees[i],7);line(feet[i],{x:feet[i].x+(i?12:-12),y:feet[i].y},10,'#4c2835');}
 c.fillStyle='#653a50';c.beginPath();c.moveTo(cx-28,cy-36);c.lineTo(cx+28,cy-36);c.lineTo(cx+15,cy+55);c.lineTo(cx-15,cy+55);c.closePath();c.fill();c.strokeStyle='#ca9470';c.lineWidth=2;c.stroke();for(let i=0;i<3;i++)joint({x:cx,y:cy-10+i*16},3);
 for(let i=0;i<2;i++){line(shoulders[i],arms[i].elbow,13,'#936347');line(arms[i].elbow,arms[i].hand,11,'#bc906a');joint(shoulders[i],8);joint(arms[i].elbow,6);joint(arms[i].hand,7);}
 line({x:cx,y:cy-34},{x:head.x,y:head.y+22},10,'#ab7959');
 c.fillStyle='#c9a47e';c.beginPath();c.ellipse(head.x,head.y,25,30,0,0,Math.PI*2);c.fill();c.strokeStyle='#6b4750';c.lineWidth=2;c.stroke();
 for(const dx of [-9,9]){c.fillStyle=state.free?'#f0a275':'#382737';c.beginPath();c.ellipse(head.x+dx,head.y-4,4,state.free?5:3,0,0,Math.PI*2);c.fill();}
 c.strokeStyle='#68404a';c.beginPath();c.moveTo(head.x-8,head.y+12);c.quadraticCurveTo(head.x,head.y+(state.free?25:10),head.x+8,head.y+12);c.stroke();
 c.textAlign='center';c.font='14px sans-serif';c.fillStyle='#e9ccb3';c.fillText(state.free?(fa?'دیگر عروسک تو نیستم.':'I am no longer your puppet.'):(fa?'هر نخ، یک فرمان.':'Every string is a command.'),180,479);
 const labels=fa?['چپ','راست','رهایی','اتصال']:['Left','Right','Release','Reconnect'];
 labels.forEach((label,i)=>{const px=20+i*80,on=i===0?state.left&&!state.free:i===1?state.right&&!state.free:i===2?state.free:!state.free;c.fillStyle=on?'#654253':'#211726';c.fillRect(px+3,508,74,56);c.strokeStyle=on?'#e4b38c':'#64475a';c.strokeRect(px+3,508,74,56);c.fillStyle='#f0d7be';c.font='12px sans-serif';c.fillText(label,px+40,540);});
 c.font='11px sans-serif';c.fillStyle='#bba1a4';c.fillText(fa?'نخ‌ها را کنترل کن • یا آزادش کن':'Pull the strings • or set it free',180,593);
 c.restore();
 }};
}
