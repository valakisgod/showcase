import type {Scene} from './engine';

/** INFINITUM I — The Door. A bounded, deterministic Canvas2D world generator. */
export const INFINITUM_WORLDS=[
 {name:'The Violet Archive',fa:'بایگانی بنفش',sky:'#160e32',glow:'#d6a5ff',floor:'#302052',kind:0},
 {name:'The Drowned Sky',fa:'آسمان غرق‌شده',sky:'#072c41',glow:'#78f1e4',floor:'#124d64',kind:1},
 {name:'The Ember Garden',fa:'باغ اخگر',sky:'#351222',glow:'#ffc17a',floor:'#592338',kind:2},
 {name:'The Clock Cathedral',fa:'کلیسای ساعت',sky:'#1c223c',glow:'#f4d18c',floor:'#343a57',kind:3},
 {name:'The Moon Orchard',fa:'باغ ماه',sky:'#151b32',glow:'#a3b8ff',floor:'#28375c',kind:4},
 {name:'The Impossible Sea',fa:'دریای ناممکن',sky:'#10334c',glow:'#e7a5fc',floor:'#195773',kind:5},
] as const;
export function worldIndex(depth:number){return ((depth%INFINITUM_WORLDS.length)+INFINITUM_WORLDS.length)%INFINITUM_WORLDS.length}
export function cameraEasing(t:number){const x=Math.max(0,Math.min(1,t));return x*x*(3-2*x)}
export function infinitumDoorScene(fa:boolean):Scene{
 let depth=0,transition=0,from=0,to=0,last=0,held=false,seed=1;
 const rand=(n:number)=>{const v=Math.sin(n*127.1+seed*311.7)*43758.5453;return v-Math.floor(v)};
 const paint=(c:CanvasRenderingContext2D,w:number,h:number,d:number,t:number,zoom:number,quality:number,reduced:boolean)=>{
 const world=INFINITUM_WORLDS[worldIndex(d)],cx=w/2,cy=h*.49;
 c.fillStyle=world.sky;c.fillRect(0,0,w,h);
 const haze=c.createRadialGradient(cx,cy,0,cx,cy,Math.max(w,h)*.8);haze.addColorStop(0,world.floor);haze.addColorStop(1,world.sky);c.fillStyle=haze;c.fillRect(0,0,w,h);
 // Perspective corridor; no accumulated geometry or unbounded DOM nodes.
 for(let i=7;i>=0;i--){const scale=Math.pow(.77,i)*zoom;const rw=w*.68*scale,rh=h*.76*scale;
 c.strokeStyle=i%2?world.glow+'28':world.glow+'50';c.lineWidth=Math.max(.6,2.4*scale);c.strokeRect(cx-rw/2,cy-rh/2,rw,rh);
 c.beginPath();c.moveTo(cx-rw/2,cy+rh/2);c.lineTo(0,h);c.moveTo(cx+rw/2,cy+rh/2);c.lineTo(w,h);c.stroke();
 }
 const floor=c.createLinearGradient(0,h*.66,0,h);floor.addColorStop(0,world.floor+'22');floor.addColorStop(1,world.floor);c.fillStyle=floor;c.beginPath();c.moveTo(cx-w*.14,cy+h*.12);c.lineTo(cx+w*.14,cy+h*.12);c.lineTo(w,h);c.lineTo(0,h);c.fill();
 const count=quality<.8?22:42;for(let i=0;i<count;i++){const x=rand(i+d*37)*w,y=rand(i*3+d*17)*h,rad=.7+rand(i*9+d)*2;c.globalAlpha=.2+.55*rand(i*5+d);c.fillStyle=world.glow;c.beginPath();c.arc(x+(reduced?0:Math.sin(t*.7+i)*3),y,rad,0,Math.PI*2);c.fill()}c.globalAlpha=1;
 c.save();c.translate(cx,cy);c.scale(zoom,zoom);
 const dw=Math.min(w*.44,175),dh=Math.min(h*.45,290);
 c.shadowBlur=30;c.shadowColor=world.glow;c.fillStyle='#070916';c.fillRect(-dw/2-8,-dh/2-8,dw+16,dh+16);c.shadowBlur=0;
 c.strokeStyle=world.glow;c.lineWidth=5;c.strokeRect(-dw/2,-dh/2,dw,dh);
 const portal=c.createLinearGradient(0,-dh/2,0,dh/2);portal.addColorStop(0,world.sky);portal.addColorStop(.55,world.floor);portal.addColorStop(1,world.glow);c.fillStyle=portal;c.fillRect(-dw/2+4,-dh/2+4,dw-8,dh-8);
 // Each doorway contains a miniature glimpse of the next reality.
 c.fillStyle=INFINITUM_WORLDS[worldIndex(d+1)].glow+'55';c.beginPath();c.ellipse(0,dh*.06,dw*.26,dh*.29,0,0,Math.PI*2);c.fill();
 c.strokeStyle=world.glow+'aa';c.lineWidth=1.5;for(let j=0;j<4;j++){c.beginPath();c.arc(0,0,20+j*17,0,Math.PI*2);c.stroke()}
 c.fillStyle='#fff4df';c.beginPath();c.arc(dw*.32,0,4,0,Math.PI*2);c.fill();
 c.restore();
 c.fillStyle='#f7edff';c.textAlign='center';c.font='600 13px sans-serif';c.fillText(fa?world.fa:world.name,cx,h*.13);
 c.font='11px sans-serif';c.fillStyle='#d5c6e8';c.fillText(fa?'برای عبور، در را لمس کن':'Touch the door to cross',cx,h*.89);
 c.fillText((fa?'دروازه ':'GATE ')+String(d+1).padStart(3,'0')+'  ·  ∞',cx,h*.93);
 };
 return {draw(c,f){
 const s=Math.min(f.width/360,f.height/640),ox=(f.width-360*s)/2,oy=(f.height-640*s)/2,x=(f.pointer.x*f.width-ox)/s,y=(f.pointer.y*f.height-oy)/s;
 const dt=Math.max(0,Math.min(.06,f.time-last));last=f.time;
 const tapped=f.pointer.active&&!held;held=f.pointer.active;
 if(tapped&&transition===0&&x>75&&x<285&&y>155&&y<460){from=depth;to=depth+1;transition=.0001;seed=to+1}
 if(transition>0){transition+=dt/(f.reduced?.18:1.05);if(transition>=1){depth=to;transition=0}}
 c.fillStyle='#080916';c.fillRect(0,0,f.width,f.height);c.save();c.translate(ox,oy);c.scale(s,s);
 if(transition>0){const k=cameraEasing(transition),zoom=1+k*4;paint(c,360,640,from,f.time,zoom,f.quality,f.reduced);
 c.fillStyle='#050712';c.globalAlpha=Math.max(0,1-Math.abs(k-.5)*2)*.75;c.fillRect(0,0,360,640);c.globalAlpha=1;
 if(k>.48){c.save();c.globalAlpha=Math.min(1,(k-.48)*5);paint(c,360,640,to,f.time,Math.max(.7,.7+(k-.48)*.6),f.quality,f.reduced);c.restore()}
 }else paint(c,360,640,depth,f.time,1,f.quality,f.reduced);
 c.restore();
 }};
}
