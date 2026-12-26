const signatures:Record<string,{notes:number[];type:OscillatorType;rate:number}>={hello:{notes:[261.63,329.63,392,523.25],type:'sine',rate:.8},death:{notes:[55,58.27,82.41],type:'triangle',rate:1.6},planet:{notes:[110,164.81,220,329.63],type:'sine',rate:1.1},monday:{notes:[130.81,155.56,146.83,98],type:'triangle',rate:.55},eye:{notes:[82.41,123.47,185,277.18],type:'sine',rate:1.3},chess:{notes:[65.41,98,130.81,155.56],type:'triangle',rate:.65}};
export function createSound(){
const ctx=new AudioContext(),master=ctx.createGain();master.gain.value=.12;master.connect(ctx.destination);
let timer:number|undefined,world='',step=0,enabled=false,dead=false;
const voices=new Set<OscillatorNode>();
function tone(hz:number,duration:number,type:OscillatorType,volume=.18){if(dead||ctx.state!=='running')return;const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime;o.type=type;o.frequency.value=hz;g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(volume,now+.035);g.gain.exponentialRampToValueAtTime(.0001,now+duration);o.connect(g);g.connect(master);voices.add(o);o.onended=()=>{voices.delete(o);o.disconnect();g.disconnect()};o.start();o.stop(now+duration+.02)}
function stop(){if(timer!==undefined)window.clearInterval(timer);timer=undefined;for(const o of voices){try{o.stop()}catch{}}}
function sync(){stop();if(dead||!enabled||document.hidden||!world||ctx.state!=='running')return;const sig=signatures[world];if(!sig)return;const tick=()=>{tone(sig.notes[step++%sig.notes.length],sig.rate*.85,sig.type);if(step%4===1)tone(sig.notes[0]/2,sig.rate*2,'sine',.09)};tick();timer=window.setInterval(tick,sig.rate*1000)}
document.addEventListener('visibilitychange',sync);
return {async enable(){await ctx.resume();if(dead)return;enabled=true;sync()},disable(){enabled=false;stop()},world(id:string){if(world===id)return;world=id;step=0;sync()},touch(){if(enabled&&!document.hidden&&world){const sig=signatures[world];if(sig)tone(sig.notes[sig.notes.length-1]*1.5,.22,'sine',.12)}},dispose(){dead=true;stop();document.removeEventListener('visibilitychange',sync);void ctx.close().catch(()=>{})}};
}
