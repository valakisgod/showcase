import type {Scene} from './engine';
export function eyeScene(fa:boolean):Scene{
let depth=0,zoom=0,held=false,gx=0,gy=0;
return {draw(c,f){
const {width:w,height:h,time:t,pointer:q,quality}=f;
const s=Math.min(w/360,h/640),ox=(w-360*s)/2,oy=(h-640*s)/2;
const px=(q.x*w-ox)/s,py=(q.y*h-oy)/s;
gx+=(Math.max(-25,Math.min(25,(px-180)*.18))-gx)*.12;gy+=(Math.max(-18,Math.min(18,(py-300)*.15))-gy)*.12;
if(q.active&&!held){if(py>490&&py<550&&px>95&&px<265)depth=Math.max(0,depth-1);else if(Math.hypot(px-180-(depth===0?gx:0),py-300-(depth===0?gy:0))<65)depth=(depth+1)%3}held=q.active;
zoom=f.reduced?depth:zoom+(depth-zoom)*.075;
c.fillStyle='#060510';c.fillRect(0,0,w,h);c.save();c.translate(ox,oy);c.scale(s,s);
const glow=(x:number,y:number,r:number,col:string)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
const circle=(x:number,y:number,r:number,col:string)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
const eyeAlpha=Math.max(0,1-zoom);const cosmicAlpha=Math.max(0,1-Math.abs(zoom-1));const coreAlpha=Math.max(0,zoom-1);
if(eyeAlpha>.01){c.save();c.globalAlpha=eyeAlpha;c.translate(180,300);c.scale(1+zoom*4,1+zoom*4);c.translate(-180,-300);
glow(180,300,210,'#6d367b77');const blink=f.reduced?1:Math.max(.06,1-Math.pow(Math.max(0,Math.sin(t*.75)),60));c.translate(180,300);c.scale(1,blink);c.translate(-180,-300);
c.beginPath();c.moveTo(14,300);c.bezierCurveTo(95,165,265,165,346,300);c.bezierCurveTo(265,435,95,435,14,300);c.closePath();c.save();c.clip();const sclera=c.createRadialGradient(180,300,20,180,300,170);sclera.addColorStop(0,'#e1c4cf');sclera.addColorStop(1,'#3b213e');c.fillStyle=sclera;c.fillRect(0,170,360,260);
const a=180+gx,b=300+gy;circle(a,b,78,'#21152f');for(let i=0;i<(quality<.8?100:220);i++){const k=i*2.399+t*.018,r=29+i%13;c.strokeStyle=i%3===0?'#dca2f4':i%3===1?'#7951b4':'#402b78';c.lineWidth=1+i%3*.4;c.beginPath();c.moveTo(a+Math.cos(k)*r,b+Math.sin(k)*r);c.quadraticCurveTo(a+Math.cos(k+.12)*57,b+Math.sin(k+.12)*57,a+Math.cos(k)*76,b+Math.sin(k)*76);c.stroke()}circle(a,b,27+Math.sin(t*2)*3,'#05040c');circle(a-17,b-20,8,'#fff0ffbb');c.restore();c.strokeStyle='#a36b96';c.lineWidth=3;c.stroke();c.restore()}
if(cosmicAlpha>.01){c.save();c.globalAlpha=cosmicAlpha;glow(180,300,175,'#5d348a88');glow(180,300,70,'#f1bd9b88');for(let i=0;i<(quality<.8?220:480);i++){const r=5+i*.31,k=i*2.399+r*.045+t*.15;const a=180+Math.cos(k)*r,b=300+Math.sin(k)*r*.58;circle(a,b,i%11===0?2:1,i%3===0?'#ffc9a9':'#bda6ff')}circle(180,300,22,'#10091d');c.strokeStyle='#e3baff';c.beginPath();c.arc(180,300,25,0,7);c.stroke();c.restore()}
if(coreAlpha>.01){c.save();c.globalAlpha=coreAlpha;glow(180,300,160,'#4279c288');for(let j=0;j<12;j++){c.save();c.translate(180,300);c.rotate(j*Math.PI/6+t*.1);c.strokeStyle=j%2?'#b3edff':'#8c77ed';c.lineWidth=1.2;c.beginPath();for(let i=0;i<=100;i++){const a=i/100*Math.PI*2,r=72+24*Math.sin(a*5+t);const x=Math.cos(a)*r,y=Math.sin(a)*r*.45;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore()}circle(180,300,17,'#e9faff');c.restore()}
c.textAlign='center';c.font='12px sans-serif';c.fillStyle='#c9b8e4';c.fillText((fa?['واقعیت اول / چشم','واقعیت دوم / کهکشان','واقعیت سوم / هسته']:['REALITY I / THE EYE','REALITY II / GALAXY','REALITY III / THE CORE'])[depth],180,85);c.fillText(fa?'مرکز را لمس کن':'TOUCH THE CENTER',180,460);if(depth){c.fillStyle='#292039';c.fillRect(95,490,170,60);c.fillStyle='#e5d5ff';c.fillText(fa?'بازگشت به واقعیت قبلی':'RETURN TO PREVIOUS REALITY',180,525)}c.restore();
},dispose(){depth=0;zoom=0;held=false}}}
