import type {Scene} from './engine';
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const ease=(v:number)=>{v=clamp(v);return v*v*(3-2*v)};
export function helloScene():Scene{return {draw(c,f){
 const {width:w,height:h,time:t,progress:p,pointer,quality}=f;
 c.fillStyle='#100c24';c.fillRect(0,0,w,h);
 const s=Math.min(w/360,h/640);c.save();c.translate((w-360*s)/2,(h-640*s)/2);c.scale(s,s);
 const sky=c.createLinearGradient(0,0,0,640);sky.addColorStop(0,'#18112f');sky.addColorStop(.55,'#42315b');sky.addColorStop(1,'#101d2a');c.fillStyle=sky;c.fillRect(0,0,360,640);
 const moon=c.createRadialGradient(242,125,8,242,125,100);moon.addColorStop(0,'#fff1c8');moon.addColorStop(.23,'#d9bce6');moon.addColorStop(1,'#bba0e000');c.fillStyle=moon;c.fillRect(130,15,225,225);
 for(let layer=0;layer<3;layer++){c.fillStyle=['#342849','#231e38','#141c2b'][layer];for(let i=0;i<8;i++){const x=i*58-25+layer*17,y=310+layer*55;const bend=Math.sin(i*8)*23;c.beginPath();c.moveTo(x-12,y+100);c.quadraticCurveTo(x+bend,150,x-8,-20);c.lineTo(x+13,-20);c.quadraticCurveTo(x+bend+22,160,x+20,y+100);c.fill();for(let j=0;j<3;j++){c.beginPath();c.ellipse(x+Math.sin(i+j)*35,60+j*55,47,24,-.4,0,7);c.fill()}}}
 c.fillStyle='#17282c';c.beginPath();c.moveTo(0,440);c.quadraticCurveTo(180,390,360,450);c.lineTo(360,640);c.lineTo(0,640);c.fill();
 c.fillStyle='#60516b';c.beginPath();c.moveTo(158,424);c.quadraticCurveTo(210,480,310,640);c.lineTo(45,640);c.quadraticCurveTo(140,480,158,424);c.fill();
 for(let i=0;i<42;i++){const x=(i*83)%360,y=445+(i*37)%195;c.strokeStyle=i%2?'#344b45':'#253c39';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-8,y-10,x-12,y-17);c.moveTo(x,y);c.lineTo(x+8,y-14);c.stroke()}
 const phase=f.reduced?.55:p;const walk=ease(phase/.25),exit=ease((phase-.84)/.16);const cx=35+145*walk+180*exit,cy=430+Math.sin(t*9)*3*(1-walk+exit);const wave=phase>.32&&phase<.8||pointer.active;
 c.save();c.translate(cx,cy);c.fillStyle='#0a101d88';c.beginPath();c.ellipse(0,53,35,9,0,0,7);c.fill();
 const step=Math.sin(t*10)*10*(1-walk+exit);c.strokeStyle='#453c58';c.lineWidth=13;c.lineCap='round';for(const side of [-1,1]){c.beginPath();c.moveTo(side*12,18);c.lineTo(side*13+step*side,46);c.stroke();c.strokeStyle='#322b42';c.beginPath();c.moveTo(side*13+step*side,46);c.lineTo(side*13+step*side+8,48);c.stroke();c.strokeStyle='#453c58'}
 const coat=c.createLinearGradient(-30,-25,30,40);coat.addColorStop(0,'#ffe18a');coat.addColorStop(1,'#d38b38');c.fillStyle=coat;c.beginPath();c.moveTo(-17,-31);c.quadraticCurveTo(-31,-5,-33,28);c.quadraticCurveTo(0,39,33,28);c.lineTo(18,-31);c.fill();c.strokeStyle='#ac7135';c.lineWidth=2;c.beginPath();c.moveTo(0,-25);c.lineTo(0,31);c.stroke();for(let i=0;i<3;i++){c.fillStyle='#8c5c37';c.beginPath();c.arc(5,-9+i*12,2,0,7);c.fill()}
 c.strokeStyle='#e7ae4f';c.lineWidth=13;c.beginPath();c.moveTo(-19,-20);c.lineTo(-34,9);c.stroke();
 c.save();c.translate(20,-20);c.rotate(wave?-2.1+Math.sin(t*8)*.35:.25);c.strokeStyle='#efba5c';c.lineWidth=13;c.beginPath();c.moveTo(0,0);c.lineTo(0,27);c.stroke();c.fillStyle='#f5c2a2';c.beginPath();c.ellipse(0,33,6,9,0,0,7);c.fill();c.restore();
 c.fillStyle='#e6ac50';c.beginPath();c.ellipse(0,-57,35,39,0,0,7);c.fill();c.fillStyle='#f8c7a7';c.beginPath();c.ellipse(0,-53,26,29,0,0,7);c.fill();
 c.fillStyle='#523647';c.beginPath();c.moveTo(-25,-55);c.quadraticCurveTo(-30,-85,0,-81);c.quadraticCurveTo(27,-80,26,-54);c.quadraticCurveTo(7,-58,2,-70);c.quadraticCurveTo(-10,-54,-25,-55);c.fill();
 const blink=Math.sin(t*1.7)>.985;for(const side of [-1,1]){c.fillStyle='#473344';c.beginPath();c.ellipse(side*10+clamp(pointer.x)*2-1,-51,3,blink?0.7:4,0,0,7);c.fill();c.fillStyle='#e99c9a88';c.beginPath();c.ellipse(side*17,-43,5,3,0,0,7);c.fill()}c.strokeStyle='#a65f62';c.lineWidth=1.8;c.beginPath();c.arc(0,-43,6,.2,Math.PI-.2);c.stroke();c.restore();
 for(let i=0;i<(quality<.8?22:48);i++){const a=i*2.399+t*.2;const x=pointer.active?pointer.x*360+Math.cos(a)*(18+i*2):((i*71)%360)+Math.sin(a)*13;const y=pointer.active?pointer.y*640+Math.sin(a)*(18+i*2):100+(i*47)%430+Math.cos(a)*12;const alpha=.25+.65*(1+Math.sin(t*2+i))/2;c.fillStyle='rgba(255,230,151,'+alpha+')';c.beginPath();c.arc(x,y,1+i%3*.55,0,7);c.fill()}
 c.restore();
}}}
