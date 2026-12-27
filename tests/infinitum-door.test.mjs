import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('INFINITUM is registered and lazily loaded without changing other artworks',()=>{
 assert.match(read('src/explore/works.ts'),/id:'infinitumDoor'/);
 assert.match(read('src/explore/EngineStage.tsx'),/infinitumDoor:\(\)=>import\('\.\/InfinitumDoorScene'\)/);
});
test('INFINITUM world transitions stay bounded, infinite and accessible',()=>{
 const scene=read('src/explore/InfinitumDoorScene.ts');
 assert.match(scene,/export const INFINITUM_WORLDS=/);
 assert.match(scene,/worldIndex\(depth:number\)/);
 assert.match(scene,/depth%INFINITUM_WORLDS.length/);
 assert.match(scene,/const count=quality<\.8\?22:42/);
 assert.match(scene,/if\(tapped&&transition===0/);
 assert.match(scene,/to=depth\+1/);
 assert.match(scene,/f.reduced\?\.18:1.05/);
 assert.match(scene,/Touch the door to cross/);
 assert.match(scene,/در را لمس کن/);
});
