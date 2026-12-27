import type {Scene} from './engine';
export type FoldMode='flat'|'left'|'right'|'both';
type Vec={x:number;y:number;z:number};
type Face={points:Vec[];fill:string;stroke?:string};
export function foldMode(action:number,current:FoldMode):FoldMode{
 return action===1?'left':action===2?'right':action===3?'both':action===4?'flat':current;
}
export function foldPoint(x:number,h:number,z:number,side:number,angle:number):Vec{
 return {x:x*Math.cos(angle)-side*h*Math.sin(angle),y:side*x*Math.sin(angle)+h*Math.cos(angle),z};
}
export function folderScene(fa:boolean):Scene{
 let mode:FoldMode='flat',held=false,last=0,left=0,right=0;
 const buildings=Array.from({length:36},(_,i)=>({x:-105+(i%6)*35,z:-105+Math.floor(i/6)*35,h:14+(i*19%45),active:(i*17%11)>3}));
 const project=(p:Vec)=>({x:180+.92*p.x+.32*p.z,y:327+.42*p.z-.91*p.y});
 return {draw(c,f){
 const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,t=f.time;
 const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
 if(f.pointer.active&&!held){
 if(y>=507&&y<=564&&x>=20&&x<340)mode=foldMode(1+Math.min(3,Math.floor((x-20)/80)),mode);
 else if(y>=125&&y<=420&&x>=25&&x<=335){const side=x<180?'left':'right';mode=mode===side?'flat':mode==='both'?(side==='left'?'right':'left'):mode==='flat'?side:'both';}
 }
 held=f.pointer.active;
 const dt=Math.max(0,Math.min(.05,t-last));last=t;
 const ease=f.reduced?1:1-Math.exp(-dt*5);
 left+=((mode==='left'||mode==='both'?Math.PI*.365:0)-left)*ease;
 right+=((mode==='right'||mode==='both'?Math.PI*.365:0)-right)*ease;
 const m=f.reduced?0:t;
 c.fillStyle='#080b17';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
 const bg=c.createLinearGradient(0,0,0,640);bg.addColorStop(0,'#11172d');bg.addColorStop(.55,'#25213a');bg.addColorStop(1,'#0a0c19');c.fillStyle=bg;c.fillRect(0,0,360,640);
 const glow=c.createRadialGradient(180,265,20,180,265,215);glow.addColorStop(0,'#8775b32e');glow.addColorStop(1,'#8775b300');c.fillStyle=glow;c.fillRect(0,60,360,420);
 for(let i=0;i<(f.quality<.8?22:54);i++){c.fillStyle='rgba(185,180,228,'+(.15+i%5*.08)+')';c.fillRect((i*73.37)%360,65+(i*41.51+m*1.5)%355,1+i%2,1+i%2);}
 // Floating drafting grid and a fixed hinge.
 c.strokeStyle='#655b842c';c.lineWidth=.8;
 for(let i=-6;i<=6;i++){c.beginPath();c.moveTo(180+i*21,412);c.lineTo(180+i*38,469);c.stroke();}
 for(let i=0;i<5;i++){c.beginPath();c.moveTo(18,414+i*13);c.lineTo(342,414+i*13);c.stroke();}
 const faces:Face[]=[];
 function face(points:Vec[],fill:string,stroke?:string){faces.push({points,fill,stroke});}
 function tile(x:number,z:number,side:number,angle:number){
 const p=(a:number,h:number,b:number)=>foldPoint(a,h,b,side,angle);
 const q=(a:number,b:number)=>p(a,0,b);
 face([q(x,z),q(x+35,z),q(x+35,z+35),q(x,z+35)],'#494056','#a794ae');
 face([p(x,-3,z+35),p(x+35,-3,z+35),q(x+35,z+35),q(x,z+35)],'#211c36');
 // Thin road markings follow the same fold transform.
 face([q(x+29,z),q(x+31,z),q(x+31,z+35),q(x+29,z+35)],'#c0aabe');
 face([q(x,z+29),q(x+35,z+29),q(x+35,z+31),q(x,z+31)],'#c0aabe');
 }
 function tower(x:number,z:number,h:number,side:number,angle:number,index:number){
 const p=(a:number,b:number,d:number)=>foldPoint(a,b,d,side,angle),w=20;
 const a=p(x,0,z),b=p(x+w,0,z),d=p(x,0,z+w),e=p(x+w,0,z+w);
 const A=p(x,h,z),B=p(x+w,h,z),D=p(x,h,z+w),E=p(x+w,h,z+w);
 const colors=['#987d9e','#bc98a8','#8e8bb7','#c2a38e'];
 face([a,b,B,A],'#50415e','#352d48');face([a,d,D,A],'#665675','#3b304d');face([b,e,E,B],'#77617d','#3b304d');face([d,e,E,D],colors[index%4],'#4a3a58');
 face([A,B,E,D],'#c6aec4','#705d87');
 // Windows are tiny coplanar quads offset outwards to keep them in front.
 for(let k=5;k<h-4;k+=f.quality<.8?16:8){for(let j=4;j<17;j+=7){face([p(x+j,k,z+w+.12),p(x+j+3,k,z+w+.12),p(x+j+3,k+4,z+w+.12),p(x+j,k+4,z+w+.12)],index%3?'#f0ca8f':'#9dd2df');}}
 if(h>43){const peak=p(x+w/2,h+12,z+w/2);face([A,B,peak],'#625172');face([B,E,peak],'#9c829e');face([E,D,peak],'#b99bb2');face([D,A,peak],'#78658a');}
 }
 for(const [i,b] of buildings.entries()){
 const side=b.x<0?-1:1,angle=side<0?left:right;
 tile(b.x,b.z,side,angle);
 if(b.active)tower(b.x+5,b.z+4,b.h,side,angle,i);
 }
 // Depth-sort the projected faces using a fixed orthographic camera.
 const depth=(a:Face)=>a.points.reduce((sum,p)=>sum-.29*p.x+.43*p.y+.77*p.z,0)/a.points.length;
 const ordered=faces.map(face=>({face,depth:depth(face)})).sort((a,b)=>a.depth-b.depth);
 for(const {face:a} of ordered){c.beginPath();a.points.forEach((v,i)=>{const p=project(v);if(i)c.lineTo(p.x,p.y);else c.moveTo(p.x,p.y)});c.closePath();c.fillStyle=a.fill;c.fill();if(a.stroke){c.strokeStyle=a.stroke;c.lineWidth=.65;c.stroke();}}
 const hingeA=project({x:0,y:.5,z:-105}),hingeB=project({x:0,y:.5,z:105});
 c.strokeStyle='#e3bb91';c.lineWidth=1.6;c.beginPath();c.moveTo(hingeA.x,hingeA.y);c.lineTo(hingeB.x,hingeB.y);c.stroke();
 // Readout reports the actual eased fold angle.
 c.textAlign='center';c.font='11px monospace';c.fillStyle='#d9bce3';c.fillText('L '+Math.round(left*180/Math.PI)+'°   /   R '+Math.round(right*180/Math.PI)+'°',180,109);
 c.font='13px sans-serif';c.fillStyle='#e5d7ee';
 const captions=fa?{flat:'جهان، یک صفحه است.',left:'نیمه چپ از زمین جدا شد.',right:'نیمه راست از زمین جدا شد.',both:'دو سوی جهان به هم نزدیک شدند.'}:{flat:'The world is a single sheet.',left:'The left half rises.',right:'The right half rises.',both:'Two sides of the world converge.'};
 c.fillText(captions[mode],180,480);
 const labels=fa?['چپ','راست','هردو','بازکردن']:['Left','Right','Both','Unfold'];
 const modes:FoldMode[]=['left','right','both','flat'];
 labels.forEach((v,i)=>{const bx=20+i*80,on=mode===modes[i];c.fillStyle=on?'#5c476d':'#1c1b31';c.fillRect(bx+3,510,74,54);c.strokeStyle=on?'#d9b4e1':'#625477';c.strokeRect(bx+3,510,74,54);c.fillStyle='#e5d7ee';c.font='12px sans-serif';c.fillText(v,bx+40,541)});
 c.fillStyle='#a99dc2';c.font='11px sans-serif';c.fillText(fa?'هندسه شهر را تا بزن و دوباره باز کن.':'Fold the geometry. Then open it again.',180,594);c.restore();
 }};
}
