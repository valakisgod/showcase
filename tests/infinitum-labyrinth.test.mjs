import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('third INFINITUM scene is isolated and lazy loaded',()=>{
 assert.match(read('src/explore/works.ts'),/id:'infinitumLabyrinth'/);
 assert.match(read('src/explore/EngineStage.tsx'),/infinitumLabyrinth:\(\)=>import\('\.\/InfinitumLabyrinthScene'\)/);
 assert.match(read('src/explore/works.ts'),/id:'infinitumCorridor'/);
 assert.match(read('src/explore/works.ts'),/id:'infinitumDoor'/);
});
test('three-way infinite maze uses bounded rendering and reduced-motion travel',()=>{
 const s=read('src/explore/InfinitumLabyrinthScene.ts');
 assert.match(s,/export function labyrinthWorld\(depth:number\)/);
 assert.match(s,/export function labyrinthTurn\(depth:number,choice:number\)/);
 assert.match(s,/export function labyrinthPath\(depth:number,branch:number\)/);
 assert.match(s,/const rings=q<\.8\?7:10/);
 assert.match(s,/for\(let j=0;j<3;j\+\+\)/);
 assert.match(s,/choice=Math.max\(0,Math.min\(2,Math.floor\(x\/120\)\)\)/);
 assert.match(s,/to=depth\+1/);
 assert.match(s,/f.reduced\?\.15:1.08/);
 assert.match(s,/Touch one of three paths/);
 assert.match(s,/یکی از سه مسیر را لمس کن/);
});
