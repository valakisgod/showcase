import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const js=ts.transpileModule(read('src/explore/MoonScene.ts'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {moonAction,moonScene}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
test('moon capture, return and reset are reversible',()=>{
 assert.equal(moonAction('sky',1),'stolen');
 assert.equal(moonAction('stolen',1),'stolen');
 assert.equal(moonAction('stolen',2),'returned');
 assert.equal(moonAction('sky',2),'sky');
 assert.equal(moonAction('returned',1),'stolen');
 assert.equal(moonAction('stolen',3),'sky');
});
test('moon world integration',()=>{
 assert.match(read('src/explore/works.ts'),/id:'moon'/);
 assert.match(read('src/explore/EngineStage.tsx'),/moon:.*import\('\.\/MoonScene'\)/);
 assert.match(read('src/explore/EngineStage.tsx'),/work.id==='moon'\?536/);
 assert.match(read('src/explore/sound.ts'),/moon:\{notes:/);
});
test('moon renders and changes captions in both motion modes',()=>{
 const texts=[];const gradient={addColorStop(){}};
 const ctx=new Proxy({}, {get(_,key){if(key==='createLinearGradient'||key==='createRadialGradient')return ()=>gradient;if(key==='fillText')return v=>texts.push(v);return ()=>{};},set(){return true;}});
 for(const reduced of [true,false]){
 const scene=moonScene(false);
 const draw=(time,x,y,active)=>scene.draw(ctx,{width:360,height:640,time,progress:0,quality:.65,reduced,pointer:{x:x/360,y:y/640,active}});
 draw(0,0,0,false);draw(1,242,148,true);draw(1.05,242,148,false);
 draw(2,180,536,true);draw(2.05,180,536,false);draw(3,287,536,true);
 }
 assert.ok(texts.includes('The sky went dark. The city lit up.'));
 assert.ok(texts.includes('The moon has found its way home.'));
 assert.ok(texts.includes('Tonight, the moon is mine.'));
});
