import type {Scene} from './engine';
export function memoryChoice(current:number,action:number){return action>=0&&action<4?action:current}
const palettes=[['#101a32','#697b9b','#e2c4dc'],['#182d32','#638f78','#c8e8a3'],['#382132','#b47763','#f8c17d'],['#11182d','#4b5c82','#d9eaff']];
export function memoryScene(fa:boolean):Scene{
 let choice=0,held=false,blend=1,previous=0,last=0;
 const nodes=[{x:91,y:234},{x:145,y:160},{x:218,y:160},{x:271,y:234}];
 return {draw(c,f){
 const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,t=f.time;
 const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
 if(f.pointer.active&&!held){const a=y>=510&&y<=565&&x>=20&&x<340?Math.floor((x-20)/80):nodes.findIndex(p=>Math.hypot(x-p.x,y-p.y)<35);const next=memoryChoice(choice,a);if(next!==choice){previous=choice;choice=next;blend=0;}}
 held=f.pointer.active;const dt=Math.max(0,Math.min(.05,t-last));last=t;blend=f.reduced?1:Math.min(1,blend+dt*1.6);const m=f.reduced?0:t;
 c.fillStyle='#101321';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
 function atmosphere(i:number,alpha:number){c.save();c.globalAlpha=alpha;const p=palettes[i],g=c.createLinearGradient(0,0,0,640);g.addColorStop(0,p[0]);g.addColorStop(.7,p[1]);g.addColorStop(1,p[0]);c.fillStyle=g;c.fillRect(0,0,360,640);c.fillStyle=p[2];c.beginPath();c.arc(180,116,43,0,Math.PI*2);c.fill();c.restore();}
 atmosphere(previous,1);atmosphere(choice,blend);
 const p=palettes[choice];
 for(let k=0;k<3;k++){c.fillStyle=['#172535','#17212d','#101923'][k];c.beginPath();c.moveTo(0,440+k*17);for(let i=0;i<=12;i++)c.lineTo(i*30,395+k*24+Math.sin(i*1.7+k)*18);c.lineTo(360,640);c.lineTo(0,640);c.closePath();c.fill();}
 const branch=(ax:number,ay:number,bx:number,by:number,w:number)=>{c.strokeStyle='#493943';c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(ax,ay);c.quadraticCurveTo(ax+(bx-ax)*.35,by+20,bx,by);c.stroke();};
 branch(180,449,180,220,25);
 nodes.forEach((n,i)=>{branch(180,300-i%2*45,n.x,n.y,12);for(let j=0;j<5;j++){const a=j*1.25+i;branch(n.x,n.y,n.x+Math.cos(a)*39,n.y-24-Math.abs(Math.sin(a))*35,3);}});
 for(let i=0;i<(f.quality<.8?36:80);i++){const n=nodes[i%4],a=i*2.399,r=15+(i*13)%53;c.fillStyle=p[2];c.globalAlpha=.3+(i%5)*.13;c.beginPath();c.ellipse(n.x+Math.cos(a)*r,n.y+Math.sin(a)*r*.7,3+i%3,2+i%2,a,0,Math.PI*2);c.fill();}c.globalAlpha=1;
 nodes.forEach((n,i)=>{const r=i===choice?22:14,g=c.createRadialGradient(n.x,n.y,1,n.x,n.y,r*2);g.addColorStop(0,palettes[i][2]);g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(n.x-r*2,n.y-r*2,r*4,r*4);c.strokeStyle=palettes[i][2];c.lineWidth=1.5;c.beginPath();c.arc(n.x,n.y,r,0,Math.PI*2);c.stroke();c.fillStyle='#fff';c.font='12px monospace';c.textAlign='center';c.fillText(String(i+1),n.x,n.y+4);});
 for(let i=0;i<(f.quality<.8?18:40);i++){const xx=(i*79.17+Math.sin(m+i)*15+360)%360,yy=100+(i*37.7+m*(4+choice*2))%340;c.fillStyle=p[2];c.globalAlpha=.45;c.fillRect(xx,yy,2,choice===3?3:2);}c.globalAlpha=1;
 c.textAlign='center';c.font='14px sans-serif';c.fillStyle='#f0e5df';const lines=fa?['اولین خاطره، هنوز زنده است.','روزی که همه چیز شکوفا شد.','چیزهایی که باید رها می‌کردیم.','سکوت، آخرین خاطره است.']:['The first memory still lives.','The day everything bloomed.','The things we had to let go.','Silence is the final memory.'];c.fillText(lines[choice],180,480);
 const labels=fa?['آغاز','شکوفه','وداع','سکوت']:['Dawn','Bloom','Farewell','Silence'];labels.forEach((v,i)=>{const bx=20+i*80;c.fillStyle=i===choice?'#54465c':'#1a2030';c.fillRect(bx+3,510,74,54);c.strokeStyle=palettes[i][2];c.strokeRect(bx+3,510,74,54);c.fillStyle='#eee6e4';c.font='11px sans-serif';c.fillText(v,bx+40,541);});c.restore();
 }};
}
