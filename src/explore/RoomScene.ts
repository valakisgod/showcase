import type {Scene} from './engine';
export function roomScene(fa:boolean):Scene{
let path:number[]=[],held=false,changed=-10;
const palettes=[['#15132c','#a991ed'],['#102d35','#70d7cf'],['#38202c','#f0a779'],['#25283e','#9ab9ef']];
return {draw(c,f){
const s=Math.min(f.width/360,f.height/640),t=f.reduced?0:f.time;
const x=(f.pointer.x*f.width-(f.width-360*s)/2)/s,y=(f.pointer.y*f.height-(f.height-640*s)/2)/s;
if(f.pointer.active&&!held){if(y>475&&y<550&&x>110&&x<250){path.pop();changed=t}else if(y>170&&y<440&&x>25&&x<335){path.push(x<130?1:x>230?3:2);changed=t}}held=f.pointer.active;
const seed=path.reduce((v,n)=>(v*7+n)%997,0),depth=path.length,p=palettes[seed%4],a=f.reduced?1:Math.min(1,Math.max(0,(t-changed)*2));
c.fillStyle='#080916';c.fillRect(0,0,f.width,f.height);c.save();c.translate((f.width-360*s)/2,(f.height-640*s)/2);c.scale(s,s);c.beginPath();c.rect(0,0,360,640);c.clip();
c.fillStyle=p[0];c.fillRect(0,0,360,640);c.save();c.translate(180,300);c.scale(1+.25*(1-a),1+.25*(1-a));c.translate(-180,-300);
function room(px:number,py:number,w:number,h:number,n:number){const q=palettes[(seed+n)%4];c.fillStyle=q[0];c.fillRect(px,py,w,h);c.strokeStyle=q[1];c.lineWidth=Math.max(.5,w/180);c.strokeRect(px,py,w,h);const ix=px+w*.22,iy=py+h*.2,iw=w*.56,ih=h*.6;c.strokeRect(ix,iy,iw,ih);for(const [ax,ay,bx,by] of [[px,py,ix,iy],[px+w,py,ix+iw,iy],[px,py+h,ix,iy+ih],[px+w,py+h,ix+iw,iy+ih]]){c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()}for(let j=1;j<5;j++){const v=j/5;c.beginPath();c.moveTo(px+w*v,py+h);c.lineTo(ix+iw*v,iy+ih);c.stroke()}if(n<4)room(ix+iw*.32,iy+ih*.15,iw*.36,ih*.7,n+1)}
room(18,115,324,345,0);
for(let i=0;i<3;i++){const px=37+i*108,q=palettes[(seed+i+1)%4];c.fillStyle=q[0];c.fillRect(px,210,70,180);c.strokeStyle=q[1];c.lineWidth=2;c.strokeRect(px,210,70,180);room(px+8,220,54,160,2);c.fillStyle=q[1];c.beginPath();c.arc(px+61,305,2.5,0,Math.PI*2);c.fill();c.textAlign='center';c.font='11px sans-serif';c.fillText(String(i+1),px+35,405)}
c.restore();c.textAlign='center';c.fillStyle=p[1];c.font='bold 14px sans-serif';c.fillText((fa?'عمق ':'DEPTH ')+String(depth).padStart(3,'0'),180,145);
c.fillStyle='#ece4ff';c.font='13px sans-serif';c.fillText(fa?'یک در انتخاب کن':'Choose a doorway',180,470);
c.fillStyle='#201b35';c.fillRect(112,488,136,48);c.strokeStyle=p[1];c.strokeRect(112,488,136,48);c.fillStyle='#eee4ff';c.fillText(fa?'بازگشت یک اتاق':'One room back',180,517);c.restore();
}};
}
