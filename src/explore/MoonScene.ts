import type {Scene} from './engine';
export type MoonState='sky'|'stolen'|'returned';
export function moonAction(state:MoonState,action:number):MoonState{
 return action===1&&state!=='stolen'?'stolen':action===2&&state==='stolen'?'returned':action===3?'sky':state;
}
export function moonScene(fa:boolean):Scene{
 let state:MoonState='sky',held=false,shade=0,last=0;
 const clamp=(v:number)=>Math.max(0,Math.min(1,v));
 return {draw(c,f){
 const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,t=f.time;
 const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
 if(f.pointer.active&&!held){
 let a=0;
 if(y>=507&&y<=565&&x>=20&&x<340)a=1+Math.min(2,Math.floor((x-20)/107));
 else if(Math.hypot(x-(242-79*shade),y-(148+190*shade))<58)a=state==='stolen'?2:1;
 if(a)state=moonAction(state,a);
 }
 held=f.pointer.active;
 const dt=clamp((t-last)/.05)*.05;last=t;
 const target=state==='stolen'?1:0;
 shade+=(target-shade)*(f.reduced?1:1-Math.exp(-dt*2.7));
 const m=f.reduced?0:t,b=shade;
 const mx=242-79*b,my=148+190*b,mr=44-27*b;
 c.fillStyle='#080916';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
 const sky=c.createLinearGradient(0,0,0,640);sky.addColorStop(0,'#070d22');sky.addColorStop(.58,'rgb('+Math.round(42-27*b)+','+Math.round(49-32*b)+','+Math.round(77-47*b)+')');sky.addColorStop(1,'#0c0b19');c.fillStyle=sky;c.fillRect(0,0,360,640);
 // Stars, lunar halo and drifting cloud silhouettes.
 for(let i=0;i<(f.quality<.8?36:78);i++){const sx=(i*67.37+19)%350+5,sy=(i*41.51+23)%300+12;c.fillStyle='rgba(225,227,255,'+(.18+(i%7)*.09)*(1-.4*b)+')';c.fillRect(sx,sy,i%9===0?2:1,i%9===0?2:1);}
 const halo=c.createRadialGradient(mx,my,mr*.5,mx,my,mr*3.1);halo.addColorStop(0,'rgba(250,229,179,'+(.32-.09*b)+')');halo.addColorStop(1,'rgba(246,205,147,0)');c.fillStyle=halo;c.fillRect(mx-mr*3.1,my-mr*3.1,mr*6.2,mr*6.2);
 const moon=c.createRadialGradient(mx-mr*.27,my-mr*.3,0,mx,my,mr);moon.addColorStop(0,'#fff6d8');moon.addColorStop(.76,'#e3cf9f');moon.addColorStop(1,'#a99a88');c.fillStyle=moon;c.beginPath();c.arc(mx,my,mr,0,Math.PI*2);c.fill();
 c.save();c.beginPath();c.arc(mx,my,mr,0,Math.PI*2);c.clip();for(let i=0;i<9;i++){c.fillStyle='rgba(111,106,119,.14)';c.beginPath();c.ellipse(mx+Math.sin(i*2.4)*mr*.7,my+Math.cos(i*1.7)*mr*.65,mr*(.09+i%3*.045),mr*.10,i,0,Math.PI*2);c.fill();}c.restore();
 for(let i=0;i<4;i++){const xx=((i*103+m*4)%460)-80,yy=190+i*30;c.fillStyle='rgba(116,116,151,'+(.10*(1-b))+')';c.beginPath();c.ellipse(xx,yy,74,10,0,0,Math.PI*2);c.fill();}
 // Three depth layers of procedurally generated gothic buildings.
 for(let layer=0;layer<3;layer++){
 const base=415+layer*37,step=34+layer*14;
 for(let j=-1;j<Math.ceil(360/step)+1;j++){
 const bx=j*step+(layer%2)*13,wide=step-3,h=70+((j+20)*43+layer*31)%120,top=base-h;
 c.fillStyle=['#202538','#181b30','#101322'][layer];c.fillRect(bx,top,wide,base-top+60);
 c.beginPath();c.moveTo(bx-3,top);c.lineTo(bx+wide*.5,top-29-((j+10)%3)*12);c.lineTo(bx+wide+3,top);c.closePath();c.fill();
 if((j+layer)%4===0){c.fillRect(bx+wide*.5-2,top-48,4,22);c.fillRect(bx+wide*.5-8,top-43,16,2);}
 for(let k=0;k<Math.floor(h/24);k++){for(let col=0;col<2;col++){
 const wx=bx+7+col*(wide-19),wy=top+10+k*23,on=(j*7+k*3+col+layer)%4!==0;
 c.fillStyle=on?'rgba(246,172,99,'+(.20+.65*b)+')':'#090c19';
 c.beginPath();c.moveTo(wx,wy+12);c.lineTo(wx,wy+4);c.quadraticCurveTo(wx+3,wy-3,wx+6,wy+4);c.lineTo(wx+6,wy+12);c.closePath();c.fill();
 }}
 }}
 // Foreground roof and cloaked thief.
 c.fillStyle='#090b17';c.beginPath();c.moveTo(0,465);c.lineTo(115,384);c.lineTo(205,435);c.lineTo(360,399);c.lineTo(360,500);c.lineTo(0,500);c.closePath();c.fill();c.strokeStyle='#40354b';c.lineWidth=2;c.stroke();
 const px=148,py=383,lean=Math.sin(m*1.6)*2;
 c.strokeStyle='#9c7d80';c.lineCap='round';c.lineWidth=6;c.beginPath();c.moveTo(px-5,py-5);c.lineTo(px-12,py+19);c.moveTo(px+5,py-5);c.lineTo(px+17,py+13);c.stroke();
 c.fillStyle='#513752';c.beginPath();c.moveTo(px-9,py-47);c.quadraticCurveTo(px-30-lean,py-15,px-43-lean,py+10);c.lineTo(px+22,py+5);c.lineTo(px+10,py-45);c.closePath();c.fill();c.strokeStyle='#88617b';c.lineWidth=1;c.stroke();
 c.fillStyle='#251c32';c.beginPath();c.arc(px,py-51,15,0,Math.PI*2);c.fill();c.strokeStyle='#78566d';c.stroke();c.fillStyle='#f8d8a2';c.fillRect(px+3,py-53,4,2);c.fillRect(px+10,py-53,3,2);
 c.strokeStyle='#b59489';c.lineWidth=4;c.beginPath();c.moveTo(px+8,py-34);c.lineTo(px+19,py-40-18*b);c.lineTo(px+27,py-45-18*b);c.stroke();
 // Captured moon travels into the thief's hands; city reacts by lighting windows.
 if(b>.05){for(let i=0;i<(f.quality<.8?10:22);i++){const a=i*2.4+m*.6,r=mr+8+(i%5)*5;c.fillStyle='rgba(255,215,145,'+(.55*b)+')';c.fillRect(mx+Math.cos(a)*r,my+Math.sin(a)*r,2,2);}}
 c.fillStyle='#eee3ce';c.textAlign='center';c.font='13px sans-serif';c.fillText(state==='stolen'?(fa?'شهر تاریک شد؛ اما چراغ‌ها روشن شدند.':'The sky went dark. The city lit up.'):state==='returned'?(fa?'ماه دوباره به خانه برگشت.':'The moon has found its way home.'):(fa?'امشب، ماه مال من است.':'Tonight, the moon is mine.'),180,479);
 const labels=fa?['دزدیدن','بازگرداندن','از نو']:['Steal','Return','Reset'];labels.forEach((v,i)=>{const xx=20+i*107,on=i===0?state!=='stolen':i===1?state==='stolen':true;c.fillStyle=on?'#382b43':'#171522';c.fillRect(xx+3,510,100,54);c.strokeStyle=on?'#c2a080':'#52465a';c.strokeRect(xx+3,510,100,54);c.fillStyle=on?'#ffe9c3':'#877b8a';c.font='12px sans-serif';c.fillText(v,xx+53,541);});
 c.fillStyle='#b7a7c7';c.font='11px sans-serif';c.fillText(fa?'ماه را لمس کن تا سرنوشت شهر عوض شود.':'Tap the moon to change the fate of the city.',180,594);c.restore();
 }};
}
