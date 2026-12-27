import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('five VORTEX scenes are registered and lazy loaded',()=>{
 const w=read('src/explore/works.ts'),e=read('src/explore/EngineStage.tsx'),s=read('src/explore/VortexScene.ts');
 for(const id of ['vortexSpiral','vortexTunnel','vortexMaze','vortexPhantom','vortexWarp']){assert.ok(w.includes("id:'"+id+"'"));assert.ok(e.includes(id+":()=>import('./VortexScene')"))}
 assert.match(s,/VORTEX_TITLES/);
});
test('opt-in animation, pause and reduced-motion safeguards',()=>{
 const s=read('src/explore/VortexScene.ts');
 assert.match(s,/let playing=false/);
 assert.match(s,/playing=false/);
 assert.match(s,/playing=!playing/);
 assert.match(s,/playing&&!reduced/);
 assert.match(s,/if\(vortexMotionAllowed\(f\.reduced,playing\)\&\&\!staticPattern\)/);
 assert.match(s,/Math\.min\(\.05,f\.time-last\)/);
 assert.match(s,/kind===3/);
});
