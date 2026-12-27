import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Reality Fracture is independently registered and lazy-loaded',()=>{
 assert.match(read('src/explore/works.ts'),/id:'infinitumFracture'/);
 assert.match(read('src/explore/EngineStage.tsx'),/infinitumFracture:\(\)=>import\('\.\/InfinitumFractureScene'\)/);
 assert.match(read('src/explore/works.ts'),/id:'infinitumLabyrinth'/);
});
test('fracture uses bounded mirror, rift and nested-world illusions with reduced motion',()=>{
 const s=read('src/explore/InfinitumFractureScene.ts');
 assert.match(s,/export function fractureWorld\(depth:number\)/);
 assert.match(s,/export function fractureKind\(depth:number\)/);
 assert.match(s,/const count=quality<\.8\?6:9/);
 assert.match(s,/if\(kind===0\)/);
 assert.match(s,/else if\(kind===1\)/);
 assert.match(s,/to=depth\+1/);
 assert.match(s,/f.reduced\?\.15:\.98/);
 assert.match(s,/Touch the fracture to cross/);
 assert.match(s,/شکاف واقعیت را لمس کن/);
});
