import type {Scene} from './engine';
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const ease=(v:number)=>{v=clamp(v);return v*v*(3-2*v)};
export function planetScene():Scene{
let energy=0,previous=0;const settlements:Array<{a:number;b:number;born:number}>=[];
return {draw(c,f){
const {width:w,height:h,time:t,pointer:q,quality}=f;const p=f.reduced?.8:f.progress;
if(p<previous){settlements.length=0;energy=0}previous=p;
energy=q.active?Math.min(1,energy+.045):Math.max(0,energy-.012);
const s=Math.min(w/360,h/640);c.fillStyle='#050610';c.fillRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.scale(s,s);c.translate(-180,-320);
const glow=(x:number,y:number,r:number,col:string)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
glow(100,190,230,'#46367d55');glow(290,420,210,'#155b6d44');
for(let i=0;i<(quality<.8?65:130);i++){const x=i*137.51%360,y=i*83.73%640;c.fillStyle='rgba(225,235,255,'+(.2+.7*(1+Math.sin(t*1.3+i))/2)+')';c.fillRect(x,y,i%9===0?2:1,i%9===0?2:1)}
const birth=ease(p/.2),water=ease((p-.18)/.2),land=ease((p-.33)/.22),life=ease((p-.52)/.23),cities=ease((p-.7)/.2);const cx=180,cy=315,r=12+116*birth;
glow(cx,cy,r*1.8,'rgba(100,170,255,'+(.12+.25*birth)+')');glow(cx,cy,r*1.3,'rgba(255,155,75,'+(.55*(1-water))+')');
for(let i=0;i<3;i++){c.strokeStyle='rgba(170,190,255,'+(.13*birth)+')';c.lineWidth=.8;c.beginPath();c.ellipse(cx,cy,r+25+i*18,(r+25+i*18)*.28,-.35,0,Math.PI*2);c.stroke()}
c.save();c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.clip();const ocean=c.createRadialGradient(cx-r*.4,cy-r*.5,4,cx,cy,r*1.1);ocean.addColorStop(0,water>.5?'#5cbbd6':'#ffe6a1');ocean.addColorStop(.55,water>.5?'#205d9a':'#d66332');ocean.addColorStop(1,'#101d45');c.fillStyle=ocean;c.fillRect(cx-r,cy-r,r*2,r*2);
const spin=t*.12;const project=(a:number,b:number)=>{const z=Math.cos(a+spin)*Math.cos(b);return {x:cx+r*Math.sin(a+spin)*Math.cos(b),y:cy+r*Math.sin(b),z}};
for(let i=0;i<(quality<.8?420:800);i++){const a=i*2.399,b=Math.asin(2*(i+.5)/(quality<.8?420:800)-1),v=project(a,b);if(v.z<=0)continue;const n=Math.sin(a*2.3+Math.sin(b*5)*2)+Math.cos(b*7-a*1.4)+.45*Math.sin(a*8+b*9);if(n>.6&&land>0){c.globalAlpha=land*v.z;c.fillStyle=life>.5?(n>1.5?'#a1a46b':'#3b976d'):'#ad8055';c.beginPath();c.ellipse(v.x,v.y,4+v.z*4,4,0,0,7);c.fill()}if(cities>0&&n>.65&&n<1.4&&i%11===0){c.globalAlpha=cities*v.z;c.fillStyle='#ffe2a0';c.fillRect(v.x,v.y,1.8,1.8)}}
c.globalAlpha=1;
if(q.active&&cities>.2&&settlements.length<24&&(settlements.length===0||t-settlements[settlements.length-1].born>.24)){const dx=(q.x*w-w/2)/s/r,dy=(q.y*h-h/2)/s/r;if(dx*dx+dy*dy<.95){const b=Math.asin(dy),a=Math.asin(clamp((dx/Math.cos(b)+1)/2)*2-1)-spin;settlements.push({a,b,born:t})}}
for(const city of settlements){const v=project(city.a,city.b);if(v.z>0){glow(v.x,v.y,12,'#ffd56b88');c.fillStyle='#fff5bd';c.fillRect(v.x-1,v.y-1,3,3)}}
for(let i=0;i<10;i++){const y=cy-r+i*r*.22;c.strokeStyle='rgba(220,245,255,'+(.11*water)+')';c.lineWidth=5;c.beginPath();c.moveTo(cx-r,y);c.bezierCurveTo(cx-r*.4,y+12*Math.sin(t*.3+i),cx+r*.4,y-15,cx+r,y+5);c.stroke()}
const shade=c.createLinearGradient(cx-r,cy-r,cx+r,cy+r);shade.addColorStop(0,'#00000000');shade.addColorStop(.55,'#00000000');shade.addColorStop(1,'#020611e8');c.fillStyle=shade;c.fillRect(cx-r,cy-r,r*2,r*2);c.restore();
c.strokeStyle='rgba(133,210,255,'+(.35*water)+')';c.lineWidth=2;c.beginPath();c.arc(cx,cy,r+2,0,7);c.stroke();
if(energy>0){const x=180+(q.x*w-w/2)/s,y=320+(q.y*h-h/2)/s;glow(x,y,80*energy,'#ffda8266');for(let i=0;i<3;i++){c.strokeStyle='rgba(255,220,150,'+(.45*energy)+')';c.beginPath();c.arc(x,y,8+(t*55+i*24)%85,0,7);c.stroke()}}
c.restore();
},dispose(){settlements.length=0}}}
