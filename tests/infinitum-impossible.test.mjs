import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('INFINITUM finale is registered independently and lazy-loaded',()=>{
 const works=read('src/explore/works.ts'),engine=read('src/explore/EngineStage.tsx');
 for(const id of ['infinitumDoor','infinitumCorridor','infinitumLabyrinth','infinitumFracture','infinitumImpossible'])assert.match(works,new RegExp("id:'"+id+"'"));
 assert.match(engine,/infinitumImpossible:\(\)=>import\('\.\/InfinitumImpossibleScene'\)/);
});
test('Impossible contains five laws, three choices and bounded camera/geometry',()=>{
 const s=read('src/explore/InfinitumImpossibleScene.ts');
 assert.match(s,/export function impossibleLaw\(depth:number,choice:number\)/);
 assert.match(s,/\)%5/);
 assert.match(s,/const rings=quality<\.8\?7:10/);
 assert.match(s,/for\(let i=4;i>=0;i--\)/);
 assert.match(s,/to=depth\+1/);
 assert.match(s,/f.reduced\?\.15:1.04/);
 assert.match(s,/Touch one of three symbols/);
 assert.match(s,/یکی از سه نشانه را لمس کن/);
});
