import type {Scene} from './engine';
export type Laws=[number,number,number];
export function rollLaw(laws:Laws,index:number,random:number):Laws{
 const next:Laws=[...laws];if(index>=0&&index<3&&Number.isInteger(index))next[index]=(next[index]+1+Math.min(1,Math.max(0,Math.floor(random*2))))%3;return next;
}
export function chanceScene(fa:boolean):Scene{
 let laws:Laws=[1,1,1],held=false,clock=0,last=0;
 return {draw(c,f){
 const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2;
 const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
 if(f.pointer.active&&!held&&y>=507&&y<=565&&x>=20&&x<340){const a=Math.floor((x-20)/80);laws=a===3?[1,1,1]:rollLaw(laws,a,Math.random());}held=f.pointer.active;
 const dt=Math.max(0,Math.min(.05,f.time-last));last=f.time;if(!f.reduced)clock+=dt*[.25,1,2.5][laws[1]];
 const palette=['#a797e8','#e7c68e','#9be6ed'],light=palette[laws[2]];
 c.fillStyle='#0a0b17';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
 const bg=c.createLinearGradient(0,0,0,640);bg.addColorStop(0,'#17132b');bg.addColorStop(1,'#080a14');c.fillStyle=bg;c.fillRect(0,0,360,640);
 c.fillStyle='#292139';c.beginPath();c.moveTo(180,35);c.quadraticCurveTo(95,65,112,150);c.lineTo(65,235);c.lineTo(295,235);c.lineTo(248,150);c.quadraticCurveTo(265,65,180,35);c.fill();
 c.fillStyle='#0c0b18';c.beginPath();c.ellipse(180,112,36,45,0,0,Math.PI*2);c.fill();c.fillStyle=light;c.fillRect(160,105,12,3);c.fillRect(188,105,12,3);
 const glow=c.createRadialGradient(180,302,5,180,302,145);glow.addColorStop(0,light+'55');glow.addColorStop(1,light+'00');c.fillStyle=glow;c.fillRect(35,157,290,290);
 c.strokeStyle=light;c.lineWidth=1.5;c.beginPath();c.ellipse(180,302,123,118,0,0,Math.PI*2);c.stroke();
 c.save();c.beginPath();c.ellipse(180,302,122,117,0,0,Math.PI*2);c.clip();
 for(let i=0;i<(f.quality<.8?22:48);i++){const a=i*2.399+clock*.4,r=22+(i*17)%90;const g=[-1,0,1][laws[0]];const px=180+Math.cos(a)*r,py=302+Math.sin(a)*r*.55+g*(18+Math.sin(clock+i)*12);c.fillStyle=light;c.globalAlpha=.3+i%5*.14;c.fillRect(px,py,2+i%3,2+i%3);}c.globalAlpha=1;
 c.fillStyle='#51445f';c.beginPath();c.ellipse(180,350,74,20,0,0,Math.PI*2);c.fill();
 for(let i=0;i<7;i++){const bx=121+i*17,by=342+[1,0,-1][laws[0]]*(8+Math.sin(clock+i)*7),h=18+i*13%42;c.fillStyle='#77658a';c.fillRect(bx,by-h,12,h);c.fillStyle=light;c.fillRect(bx+4,by-h+5,3,5);}c.restore();
 const names=fa?['جاذبه','زمان','نور']:['Gravity','Time','Light'];const values=fa?[['معکوس','شناور','عادی'],['کند','عادی','سریع'],['بنفش','طلایی','آبی']]:[['Reverse','Float','Normal'],['Slow','Normal','Fast'],['Violet','Gold','Blue']];
 for(let i=0;i<3;i++){const bx=45+i*100;c.fillStyle='#292039';c.fillRect(bx,430,70,62);c.strokeStyle=palette[i];c.strokeRect(bx,430,70,62);c.fillStyle=palette[i];for(let j=0;j<=laws[i];j++){c.beginPath();c.arc(bx+35+(j-laws[i]/2)*13,446,3,0,Math.PI*2);c.fill();}c.textAlign='center';c.font='11px sans-serif';c.fillText(values[i][laws[i]],bx+35,478);}
 [...names,fa?'از نو':'Reset'].forEach((v,i)=>{const bx=20+i*80;c.fillStyle='#241d32';c.fillRect(bx+3,510,74,54);c.strokeStyle='#8c779f';c.strokeRect(bx+3,510,74,54);c.fillStyle='#e7d8ed';c.font='12px sans-serif';c.textAlign='center';c.fillText(v,bx+40,541);});
 c.fillStyle='#c2adc9';c.font='12px sans-serif';c.fillText(fa?'قوانین جهان را دوباره انتخاب کن.':'Roll the laws of your universe.',180,594);c.restore();
 }};
}
