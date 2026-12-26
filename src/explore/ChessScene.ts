import type {Scene} from './engine';
export function chessScene(fa:boolean):Scene{
let choice=0,held=false,selectedAt=-1;
return {draw(c,f){
const {width:w,height:h,time:t,pointer:q,quality}=f;let p=f.reduced?.55:f.progress;
if(selectedAt>=0&&t-selectedAt>5)choice=0;
const s=Math.min(w/360,h/640),ox=(w-360*s)/2,oy=(h-640*s)/2;
const px=(q.x*w-ox)/s,py=(q.y*h-oy)/s;
if(q.active&&!held&&py>520&&py<578&&px>=15&&px<345){choice=1+Math.floor((px-15)/110);selectedAt=t;}held=q.active;if(choice)p=Math.min(.94,.40+Math.max(0,t-selectedAt)*.18);
const plan=choice||1,advance=Math.max(0,Math.min(1,(p-.34)/.34)),end=Math.max(0,Math.min(1,(p-.72)/.18));
c.fillStyle='#080911';c.fillRect(0,0,w,h);c.save();c.translate(ox,oy);c.scale(s,s);
const poly=(pts:number[][],color:string)=>{c.fillStyle=color;c.beginPath();pts.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fill()};
const glow=(a:number,b:number,r:number,col:string)=>{const g=c.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,col);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(a-r,b-r,r*2,r*2)};
const sky=c.createLinearGradient(0,0,0,640);sky.addColorStop(0,'#111326');sky.addColorStop(.6,'#332331');sky.addColorStop(1,'#090a12');c.fillStyle=sky;c.fillRect(0,0,360,640);
glow(180,175,145,'#b67b5144');for(let i=0;i<45;i++){c.fillStyle='#b9a8b966';c.fillRect(i*83%360,i*47%240,1,1)}
c.save();const z=1+.09*Math.sin(p*Math.PI);c.translate(180,330);c.scale(z,z);c.translate(-180,-330);
const project=(a:number,b:number)=>{const k=.35+b*.081;return [180+(a-4)*43*k,210+b*34]};
for(let j=0;j<8;j++)for(let i=0;i<8;i++){const pts=[project(i,j),project(i+1,j),project(i+1,j+1),project(i,j+1)];poly(pts,(i+j)%2?'#302936':'#79665e')}
function piece(a:number,b:number,side:number,kind:number,alpha=1){const [x,y]=project(a,b),k=.45+b*.075;const col=side?'#d9b477':'#a66b9c',dark=side?'#71523b':'#39243e';c.save();c.globalAlpha=alpha;c.translate(x,y);c.scale(k,k);c.fillStyle='#08091088';c.beginPath();c.ellipse(0,2,18,6,0,0,7);c.fill();poly([[-17,0],[-13,-8],[-8,-10],[-5,-32],[5,-32],[8,-10],[13,-8],[17,0]],dark);poly([[-10,-10],[-5,-32],[5,-32],[10,-10]],col);if(kind===2){poly([[-13,-34],[-12,-49],[-5,-42],[0,-55],[5,-42],[12,-49],[13,-34]],col)}else if(kind===1){poly([[-10,-34],[-13,-46],[-4,-52],[7,-45],[11,-34]],col)}else{c.fillStyle=col;c.beginPath();c.arc(0,-37,8,0,7);c.fill()}c.restore()}
const army:Array<{a:number;b:number;side:number;kind:number;alpha:number}>=[];
for(let side=0;side<2;side++){const dir=side?-1:1,base=side?7:1;for(let i=0;i<8;i++){const loss=end>0&&((plan===1&&side===0&&i%2===0)||(plan===2&&side===1&&i%3===0)||(plan===3&&side===0&&i%3===0));army.push({a:i+.5,b:base+dir*advance*(plan===2&&side===1?.5:2.1),side,kind:0,alpha:loss?1-end:1})}army.push({a:4.5,b:base-dir*.65,side,kind:2,alpha:plan===1&&side===0?1-end:1});army.push({a:3.5,b:base-dir*.55+dir*advance*(plan===3&&side===1?3:.6),side,kind:1,alpha:plan===3&&side===1?1-end:1})}
army.sort((a,b)=>a.b-b.b).forEach(v=>piece(v.a,v.b,v.side,v.kind,v.alpha));
if(p>.45&&p<.88){const strength=Math.sin((p-.45)/.43*Math.PI);glow(180,340,100,'rgba(255,178,99,'+(.35*strength)+')');for(let i=0;i<(quality<.8?22:55);i++){const a=i*2.399+t*.8,r=(i*17+t*65)%100;c.fillStyle=i%2?'#eec78c':'#bc80c6';c.globalAlpha=strength;c.fillRect(180+Math.cos(a)*r,340+Math.sin(a)*r*.55,2,2)}c.globalAlpha=1}
c.restore();
c.textAlign='center';c.fillStyle='#e7d0ac';c.font='bold 14px sans-serif';c.fillText(fa?'نبرد تاج‌ها':'WAR OF CROWNS',180,55);c.font='12px sans-serif';c.fillText(p<.34?(fa?'دو ارتش، یک تاج':'TWO ARMIES. ONE CROWN.'):p<.72?(fa?'سرنوشت را انتخاب کن':'CHOOSE THE FATE'):(fa?['','پیروزی به بهای سقوط','تاج حفظ شد','قربانی، مسیر را گشود'][plan]:['','VICTORY AT A COST','THE CROWN ENDURES','SACRIFICE OPENS THE WAY'][plan]),180,490);
const labels=fa?['حمله','دفاع','قربانی وزیر']:['ATTACK','DEFEND','SACRIFICE'];for(let i=0;i<3;i++){c.fillStyle=choice===i+1?'#795b43':'#292331';c.fillRect(15+i*110,520,105,58);c.fillStyle='#f0dbba';c.fillText(labels[i],67.5+i*110,554)}
c.restore();
},dispose(){choice=0;held=false}}}
