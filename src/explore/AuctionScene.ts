import type {Scene} from './engine';
export const costs=[15,25,40];
export type Auction={years:number;owned:number[]};
export function auctionAction(state:Auction,action:number):Auction{
 if(action===3)return {years:60,owned:[]};
 if(!Number.isInteger(action)||action<0||action>2||state.owned.includes(action)||state.years<costs[action])return state;
 return {years:state.years-costs[action],owned:[...state.owned,action]};
}
export function auctionScene(fa:boolean):Scene{
 let state:Auction={years:60,owned:[]},held=false,notice=-1;
 const colors=['#d9b36b','#a695e8','#8bd7c4'];
 return {draw(c,f){
 const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,t=f.reduced?0:f.time;
 const x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
 if(f.pointer.active&&!held){const a=y>=510&&y<=565&&x>=20&&x<340?Math.floor((x-20)/80):y>=310&&y<=440&&x>=30&&x<330?Math.floor((x-30)/100):-1;if(a>=0){const next=auctionAction(state,a);notice=next===state?a:-1;state=next;}}
 held=f.pointer.active;
 c.fillStyle='#0c0914';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
 const bg=c.createLinearGradient(0,0,0,640);bg.addColorStop(0,'#1b1127');bg.addColorStop(.65,'#35232d');bg.addColorStop(1,'#0c0914');c.fillStyle=bg;c.fillRect(0,0,360,640);
 for(let i=0;i<5;i++){const a=14+i*14;c.strokeStyle='#73534b55';c.lineWidth=2;c.beginPath();c.moveTo(a,455);c.lineTo(a,145);c.quadraticCurveTo(a,45,180,35+i*12);c.quadraticCurveTo(360-a,45,360-a,145);c.lineTo(360-a,455);c.stroke();}
 const aura=state.owned.length?colors[state.owned[state.owned.length-1]]:'#94738e';
 const g=c.createRadialGradient(180,210,8,180,210,110);g.addColorStop(0,aura+'55');g.addColorStop(1,aura+'00');c.fillStyle=g;c.fillRect(70,100,220,220);
 c.fillStyle='#1b1727';c.beginPath();c.moveTo(180,139);c.quadraticCurveTo(122,171,139,220);c.lineTo(108,292);c.lineTo(252,292);c.lineTo(221,220);c.quadraticCurveTo(238,171,180,139);c.fill();c.strokeStyle=aura;c.lineWidth=1.5;c.stroke();
 c.fillStyle='#0c0b16';c.beginPath();c.ellipse(180,193,25,33,0,0,Math.PI*2);c.fill();
 c.fillStyle=aura;c.fillRect(163,188,11,3);c.fillRect(186,188,11,3);
 for(let i=0;i<Math.floor((60-state.years)/10);i++){c.strokeStyle='#bba29b';c.beginPath();c.moveTo(158+i*8,202);c.lineTo(160+i*8,211+i%2*4);c.stroke();}
 if(state.owned.includes(0)){c.strokeStyle=colors[0];c.lineWidth=3;c.beginPath();c.moveTo(157,153);c.lineTo(151,133);c.lineTo(171,143);c.lineTo(180,124);c.lineTo(190,143);c.lineTo(209,133);c.lineTo(203,153);c.closePath();c.stroke();}
 if(state.owned.includes(1)){c.strokeStyle=colors[1];c.beginPath();c.ellipse(180,195,39,45,0,0,Math.PI*2);c.stroke();}
 if(state.owned.includes(2)){c.strokeStyle=colors[2];c.beginPath();c.arc(180,252,18,0,Math.PI*2);c.stroke();c.beginPath();c.moveTo(180,234);c.lineTo(180,270);c.moveTo(162,252);c.lineTo(198,252);c.stroke();}
 const names=fa?['تاج','چشم','کلید']:['Crown','Eye','Key'];
 for(let i=0;i<3;i++){const px=80+i*100,py=365+Math.sin(t*1.5+i)*4,owned=state.owned.includes(i);c.fillStyle='#211a2c';c.fillRect(px-43,315,86,125);c.strokeStyle=colors[i];c.strokeRect(px-43,315,86,125);c.globalAlpha=owned?.35:1;c.strokeStyle=colors[i];c.lineWidth=2.5;c.beginPath();if(i===0){c.moveTo(px-19,py+10);c.lineTo(px-23,py-15);c.lineTo(px-8,py-3);c.lineTo(px,py-22);c.lineTo(px+8,py-3);c.lineTo(px+23,py-15);c.lineTo(px+19,py+10);c.closePath();}else if(i===1){c.moveTo(px-25,py);c.quadraticCurveTo(px,py-27,px+25,py);c.quadraticCurveTo(px,py+27,px-25,py);c.closePath();}else{c.arc(px,py-12,9,0,Math.PI*2);c.moveTo(px,py-3);c.lineTo(px,py+22);c.lineTo(px+10,py+22);c.moveTo(px,py+13);c.lineTo(px+8,py+13);}c.stroke();c.globalAlpha=1;c.textAlign='center';c.font='12px sans-serif';c.fillStyle=colors[i];c.fillText(names[i],px,411);c.fillText(owned?(fa?'خریده شد':'Owned'):String(costs[i]),px,429);}
 c.fillStyle='#d9c8b7';c.textAlign='center';c.font='13px sans-serif';c.fillText((fa?'عمر باقی‌مانده: ':'YEARS LEFT: ')+state.years,180,101);c.fillStyle='#3c2938';c.fillRect(80,111,200,5);c.fillStyle=aura;c.fillRect(80,111,200*state.years/60,5);
 c.fillStyle='#e2d4d0';c.fillText(notice>=0?(fa?'خرید ممکن نیست.':'Purchase unavailable.'):(fa?'هر قدرت، بهایی دارد.':'Every power has a price.'),180,479);
 [...names,fa?'از نو':'Reset'].forEach((v,i)=>{const bx=20+i*80;c.fillStyle='#2d2235';c.fillRect(bx+3,510,74,54);c.strokeStyle=i<3?colors[i]:'#82748a';c.strokeRect(bx+3,510,74,54);c.fillStyle='#e4d7dd';c.font='12px sans-serif';c.fillText(v,bx+40,541);});c.restore();
 }};
}
