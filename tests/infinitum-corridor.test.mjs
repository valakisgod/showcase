import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('second INFINITUM artwork is independent and lazy-loaded',()=>{
 assert.match(read('src/explore/works.ts'),/id:'infinitumCorridor'/);
 assert.match(read('src/explore/EngineStage.tsx'),/infinitumCorridor:\(\)=>import\('\.\/InfinitumCorridorScene'\)/);
 assert.match(read('src/explore/works.ts'),/id:'infinitumDoor'/);
});
test('corridor supports bounded endless passages and reduced motion',()=>{
 const s=read('src/explore/InfinitumCorridorScene.ts');
 assert.match(s,/export function corridorWorld\(depth:number\)/);
 assert.match(s,/depth%CORRIDOR_REALITIES.length/);
 assert.match(s,/const rings=quality<\.8\?8:11/);
 assert.match(s,/if\(tapped&&phase===0/);
 assert.match(s,/to=depth\+1/);
 assert.match(s,/f.reduced\?\.15:\.85/);
 assert.match(s,/const d=phase\?\(k>\.53\?to:from\):depth/);
 assert.match(s,/gravity changes direction/);
 assert.match(s,/جهت جهان تغییر می‌کند/);
});
