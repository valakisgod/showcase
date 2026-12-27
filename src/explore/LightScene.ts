import type {Scene} from './engine';
type Point={x:number;y:number};
export const mirrors:readonly Point[]=[{x:112,y:182},{x:112,y:320},{x:248,y:320}];
const source={x:34,y:182},receiver={x:248,y:150};
const directions:readonly Point[]=[{x:1,y:0},{x:0,y:1},{x:-1,y:0},{x:0,y:-1}];
export const initialAngles=[0,2,1];
export function rotateMirror(angles:readonly number[],index:number):number[]{
 return angles.map((v,i)=>i===index?(v+1)%4:v);
}
export function traceLight(angles:readonly number[]):{path:Point[];lit:boolean;hits:number[]}{
 const path:Point[]=[source],hits:number[]=[];let p=source,d=0;
 const visited=new Set<string>();
 for(let step=0;step<16;step++){
 const v=directions[d];let distance=v.x>0?334-p.x:v.x<0?p.x-26:v.y>0?420-p.y:p.y-124;
 let next:Point={x:p.x+v.x*distance,y:p.y+v.y*distance},index=-1;
 const nodes=[...mirrors,receiver];
 for(const [i,n] of nodes.entries()){
 const dx=n.x-p.x,dy=n.y-p.y,along=dx*v.x+dy*v.y;
 if(along>0&&along<distance&&Math.abs(dx*v.y-dy*v.x)<.001){distance=along;next=n;index=i;}
 }
 path.push(next);
 if(index===3)return {path,lit:true,hits};
 if(index<0)break;
 hits.push(index);const key=index+':'+d;if(visited.has(key))break;visited.add(key);
 p=next;d=((angles[index]-d)%4+4)%4;
 }
 return {path,lit:false,hits};
}
export function lightScene(fa:boolean):Scene{
 let angles=[...initialAngles],held=false,open=0,last=0,moves=0;
 return {draw(c,f){
 const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,t=f.time;
 const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
 if(f.pointer.active&&!held){
 let action=-1;
 if(y>=507&&y<=565&&x>=20&&x<340)action=Math.min(3,Math.floor((x-20)/80));
 else action=mirrors.findIndex(p=>Math.hypot(x-p.x,y-p.y)<35);
 if(action===3){angles=[...initialAngles];moves=0;}
 else if(action>=0){angles=rotateMirror(angles,action);moves++;}
 }
 held=f.pointer.active;
 const beam=traceLight(angles),dt=Math.max(0,Math.min(.05,t-last));last=t;
 open+=((beam.lit?1:0)-open)*(f.reduced?1:1-Math.exp(-dt*3));
 const m=f.reduced?0:t;
 c.fillStyle='#070a11';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
 const bg=c.createLinearGradient(0,0,0,640);bg.addColorStop(0,'#0c1721');bg.addColorStop(.6,'#202a2d');bg.addColorStop(1,'#090d14');c.fillStyle=bg;c.fillRect(0,0,360,640);
 // Stone chamber, columns and incised masonry.
 for(let i=0;i<5;i++){const a=12+i*13;c.strokeStyle=i%2?'#344344':'#52615a';c.lineWidth=i===0?2:1;c.beginPath();c.moveTo(a,442);c.lineTo(a,134);c.quadraticCurveTo(a,45,180,28+i*14);c.quadraticCurveTo(360-a,45,360-a,134);c.lineTo(360-a,442);c.stroke();}
 for(let row=0;row<8;row++){for(let col=0;col<6;col++){const bx=col*60-(row%2)*30,by=122+row*40;c.strokeStyle='#46504b25';c.strokeRect(bx,by,60,40);}}
 for(const side of [0,1]){const xx=side?328:16;const g=c.createLinearGradient(xx,0,xx+16,0);g.addColorStop(0,'#18282e');g.addColorStop(.5,'#54615a');g.addColorStop(1,'#1c292f');c.fillStyle=g;c.fillRect(xx,135,16,307);c.fillRect(xx-4,132,24,8);c.fillRect(xx-4,435,24,10);}
 // Door and interior revealed by the receiver.
 const aperture=c.createRadialGradient(248,208,2,248,208,82);aperture.addColorStop(0,'rgba(151,245,199,'+(.10+.6*open)+')');aperture.addColorStop(1,'rgba(151,245,199,0)');c.fillStyle=aperture;c.fillRect(166,126,164,164);
 c.save();c.beginPath();c.moveTo(218,252);c.lineTo(218,177);c.quadraticCurveTo(248,134,278,177);c.lineTo(278,252);c.closePath();c.clip();c.fillStyle='#071c23';c.fillRect(216,143,64,111);
 if(open>.01){c.fillStyle='rgba(120,214,177,'+(.4*open)+')';c.fillRect(218,150,60,102);for(let i=0;i<6;i++){c.fillStyle='rgba(234,255,194,'+(.13*open)+')';c.fillRect(228+i*7,165,3,84);}}
 c.fillStyle='#3b4b49';c.fillRect(218-30*open,146,30,106);c.fillRect(248+30*open,146,30,106);c.strokeStyle='#849083';c.lineWidth=1;c.strokeRect(220-30*open,165,26,84);c.strokeRect(250+30*open,165,26,84);c.restore();
 c.strokeStyle='#849083';c.lineWidth=2;c.beginPath();c.moveTo(218,252);c.lineTo(218,177);c.quadraticCurveTo(248,134,278,177);c.lineTo(278,252);c.stroke();
 // Actual traced segments; wider translucent strokes create a light bloom.
 for(const width of [14,7,2]){c.beginPath();beam.path.forEach((p,i)=>{if(i)c.lineTo(p.x,p.y);else c.moveTo(p.x,p.y)});c.lineJoin='round';c.lineCap='round';c.lineWidth=width;c.strokeStyle=width===14?'#e7c78614':width===7?'#e7c78635':'#fff1c1';c.stroke();}
 for(let i=0;i<beam.path.length-1;i++){const a=beam.path[i],b=beam.path[i+1];for(let j=0;j<(f.quality<.8?2:5);j++){const u=(j/5+m*.65)%1;c.fillStyle='#fff9d6';c.fillRect(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,1.5,1.5);}}
 const circle=(p:Point,r:number,fill:string,stroke:string)=>{c.fillStyle=fill;c.strokeStyle=stroke;c.lineWidth=1.5;c.beginPath();c.arc(p.x,p.y,r,0,Math.PI*2);c.fill();c.stroke();};
 circle(source,9,'#ffe7a4','#fff4d5');circle(receiver,10,beam.lit?'#aaf4b7':'#162b31',beam.lit?'#e4ffb9':'#7e9687');
 mirrors.forEach((p,i)=>{circle(p,23,'#142228',beam.hits.includes(i)?'#c9b986':'#52666a');c.save();c.translate(p.x,p.y);c.rotate(angles[i]*Math.PI/4);c.fillStyle='#abc8c5';c.fillRect(-18,-3,36,6);c.fillStyle='#f0ffe9';c.fillRect(-18,-3,36,1.5);c.restore();c.fillStyle='#d3e2d3';c.font='11px monospace';c.textAlign='center';c.fillText(String(i+1),p.x,p.y+37);});
 for(let i=0;i<(f.quality<.8?12:34);i++){c.fillStyle='rgba(186,221,186,'+(.09+i%5*.03)+')';c.fillRect(28+(i*79.17)%304,96+(i*39.7-m*1.7+10000)%350,1,1);}
 c.textAlign='center';c.font='11px monospace';c.fillStyle='#a5bba8';c.fillText((fa?'حرکت: ':'MOVES: ')+moves,180,104);
 c.font='13px sans-serif';c.fillStyle=beam.lit?'#c9ffcc':'#e5e3cc';c.fillText(beam.lit?(fa?'معبد بیدار شد.':'The temple awakens.'):(fa?'نور را به نشان بالای در برسان.':'Guide the light to the seal.'),180,479);
 const labels=fa?['آینه ۱','آینه ۲','آینه ۳','از نو']:['Mirror 1','Mirror 2','Mirror 3','Reset'];
 labels.forEach((v,i)=>{const xx=20+i*80;c.fillStyle=i<3&&beam.hits.includes(i)?'#3f5149':'#19282e';c.fillRect(xx+3,510,74,54);c.strokeStyle='#758b7c';c.strokeRect(xx+3,510,74,54);c.fillStyle='#e2e8d5';c.font='11px sans-serif';c.fillText(v,xx+40,536);if(i<3){c.font='9px monospace';c.fillText(String(angles[i]*45)+'°',xx+40,551);}});
 c.fillStyle='#aabeb2';c.font='11px sans-serif';c.fillText(fa?'هر لمس، آینه را ۴۵ درجه می‌چرخاند.':'Each tap rotates a mirror by 45 degrees.',180,594);c.restore();
 }};
}
