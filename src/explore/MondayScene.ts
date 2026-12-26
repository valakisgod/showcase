import type {Scene} from './engine';
export function mondayScene(fa:boolean):Scene{
let choice=0,held=false,selectedAt=-1;
return {draw(c,f){
const {width:w,height:h,time:t,progress:p,pointer:q}=f;
if(selectedAt>=0&&t-selectedAt>3)choice=0;
const s=Math.min(w/360,h/640),ox=(w-360*s)/2,oy=(h-640*s)/2;
const px=(q.x*w-ox)/s,py=(q.y*h-oy)/s;
if(q.active&&!held&&py>485&&py<550&&px>=20&&px<=340){choice=Math.min(3,1+Math.floor((px-20)/107));selectedAt=t;}held=q.active;
c.fillStyle='#15121e';c.fillRect(0,0,w,h);c.save();c.translate(ox,oy);c.scale(s,s);
const rect=(x:number,y:number,a:number,b:number,col:string)=>{c.fillStyle=col;c.fillRect(x,y,a,b)};
const oval=(x:number,y:number,a:number,b:number,col:string)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()};
const line=(x:number,y:number,a:number,b:number,col:string,n:number)=>{c.strokeStyle=col;c.lineWidth=n;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()};
const g=c.createLinearGradient(0,0,0,640);g.addColorStop(0,'#2c283e');g.addColorStop(1,'#14131d');c.fillStyle=g;c.fillRect(0,0,360,640);
rect(18,70,126,180,'#121c32');for(let i=0;i<8;i++){const a=20+i*16,b=100+(i*29)%90;rect(a,b,13,150,'#222b42');for(let j=0;j<5;j++)if((i+j)%3!==0)rect(a+3,b+8+j*14,4,5,'#c7a86c')}rect(78,70,5,180,'#40394b');rect(18,155,126,5,'#40394b');
oval(280,105,39,39,'#171520');oval(280,105,34,34,'#c5bca7');for(let i=0;i<12;i++){const a=i*Math.PI/6;line(280+Math.sin(a)*27,105-Math.cos(a)*27,280+Math.sin(a)*30,105-Math.cos(a)*30,'#514653',2)}const angle=p*7*Math.PI*2;line(280,105,280+Math.sin(angle)*24,105-Math.cos(angle)*24,'#534553',2);line(280,105,280+Math.sin(angle/12)*16,105-Math.cos(angle/12)*16,'#534553',3);
rect(295,220,53,210,'#191923');rect(301,226,41,198,'#514353');oval(333,330,3,3,'#e5bf76');
const ending=choice!==0||p>.68;const run=choice===3&&ending;const shake=choice===2&&ending?Math.sin(t*35)*3:0;const cx=run?175+Math.min(190,Math.max(0,t-selectedAt)*180):175+shake,cy=315+(choice===1&&ending?Math.sin(t*16)*2:Math.sin(t*2)*2);
oval(175,420,65,13,'#0b0b13');rect(118,310,105,100,'#22202d');c.save();c.translate(cx,cy);rect(-32,-12,64,100,'#343044');line(-20,75,-28,120,'#d4cbb8',8);line(20,75,30,120,'#d4cbb8',8);line(-28,120,-13,120,'#22202a',10);line(30,120,44,120,'#22202a',10);
for(let i=0;i<5;i++){line(-18,10+i*8,18,10+i*8,'#d4cbb8',4)}line(0,3,0,52,'#d4cbb8',5);
oval(0,-53,34,37,'#e3dac6');rect(-19,-38,38,21,'#e3dac6');oval(-12,-54,9,12,'#24202c');oval(12,-54,9,12,'#24202c');oval(0,-39,3,5,'#24202c');for(let i=0;i<6;i++)rect(-15+i*6,-25,2,7,'#6d6467');line(-16,-28,16,-28,'#6d6467',2);
const sip=choice===1&&ending;line(-26,0,-49,39,'#d4cbb8',7);line(-49,39,-24,48,'#d4cbb8',7);line(26,0,46,sip?-30:40,'#d4cbb8',7);line(46,sip?-30:40,sip?12:65,sip?-32:48,'#d4cbb8',7);
if(sip){rect(5,-40,19,21,'#a96543');oval(14,-40,10,3,'#332329')}c.restore();
rect(25,371,310,14,'#796052');rect(37,385,10,73,'#403342');rect(315,385,10,73,'#403342');rect(45,305,91,57,'#15141e');rect(50,310,81,46,'#29413e');for(let i=0;i<6;i++)rect(55,315+i*6,20+(i*17)%47,2,'#83ba9b');rect(84,361,12,10,'#25232c');rect(225,350,25,21,'#a96543');oval(237,350,12,4,'#35262b');for(let i=0;i<3;i++){c.strokeStyle='#e7d6b944';c.lineWidth=2;c.beginPath();c.moveTo(230+i*6,346);c.quadraticCurveTo(224+i*6+Math.sin(t*3+i)*8,334,234+i*6,323);c.stroke()}
if(choice===2&&ending){for(let i=0;i<12;i++){const a=(i*67+t*75)%360,b=170+(i*31+t*40)%200;c.save();c.translate(a,b);c.rotate(t+i);rect(-9,-12,18,24,'#e4d7bd');c.restore()}}
if(run){rect(301,226,41,198,'#b7a16d');}
if(choice===1&&ending){for(let i=0;i<8;i++){const a=i*2.4+t*3;oval(cx+Math.cos(a)*50,cy-45+Math.sin(a)*50,2,2,'#ffe0a0')}}
c.textAlign='center';c.font='bold 14px sans-serif';c.fillStyle='#e7d6b9';c.fillText(fa?'دوشنبه، ساعت ۹ صبح':'MONDAY / 09:00',180,55);const labels=fa?['قهوه','اضافه‌کاری','فرار']:['COFFEE','OVERTIME','ESCAPE'];for(let i=0;i<3;i++){rect(20+i*107,485,102,65,choice===i+1?'#795644':'#332b3e');c.fillStyle='#fff0d6';c.font='12px sans-serif';c.fillText(labels[i],71+i*107,523)}c.fillStyle='#d9c6a9';c.font='13px sans-serif';c.fillText(ending?(fa?['باز هم دوشنبه!','قهوه ابدی!','کار تمام نمی‌شود!','فردا دوباره برگرد!'][choice]:['MONDAY AGAIN!','ETERNAL COFFEE!','WORK NEVER ENDS!','SEE YOU TOMORROW!'][choice]):(fa?'سرنوشتش را انتخاب کن':'CHOOSE HIS FATE'),180,580);c.restore();
},dispose(){choice=0;held=false}}}
