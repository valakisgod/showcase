import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('all five CHUBI members are bilingual and lazy loaded',()=>{
 const works=read('src/explore/works.ts'),engine=read('src/explore/EngineStage.tsx'),scene=read('src/explore/ChubiScene.ts');
 for(const id of ['chubiNinja','chubiDuel','chubiSleep','chubiEscape','chubiShogun']){
  assert.match(works,new RegExp("id:'"+id+"'"));
  assert.match(engine,new RegExp(id+":\\(\\)=>import\\('\\./ChubiScene'\\)"));
  assert.match(scene,new RegExp("id:'"+id+"'"));
 }
});
test('CHUBI uses bounded geometry, touch interaction and reduced motion',()=>{
 const scene=read('src/explore/ChubiScene.ts');
 assert.match(scene,/for\(let i=0;i<12;i\+\+\)/);
 assert.match(scene,/if\(tapped&&x>35/);
 assert.match(scene,/f.reduced\?0/);
 assert.match(scene,/member.hintFa:member.hintEn/);
 assert.match(scene,/cheek\*react/);
 assert.match(scene,/hatTilt\*react/);
});
