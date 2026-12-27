import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const js=ts.transpileModule(read('src/explore/LightScene.ts'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {traceLight,rotateMirror,initialAngles,lightScene}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
test('initial puzzle is unsolved and correct reflections reach the seal',()=>{
 assert.equal(traceLight(initialAngles).lit,false);
 const solved=traceLight([1,1,3]);
 assert.equal(solved.lit,true);
 assert.deepEqual(solved.hits,[0,1,2]);
 assert.deepEqual(solved.path.at(-1),{x:248,y:150});
});
test('all 64 angle states terminate, only solved geometry lights seal',()=>{
 let wins=0;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
 const result=traceLight([a,b,c]);assert.ok(result.path.length<=17);
 if(result.lit){wins++;assert.deepEqual([a,b,c],[1,1,3]);}
 }
 assert.equal(wins,1);
});
test('mirror rotation wraps independently without mutating state',()=>{
 const a=[3,2,1];assert.deepEqual(rotateMirror(a,0),[0,2,1]);assert.deepEqual(a,[3,2,1]);
});
test('scene can solve and reset using input in both motion modes',()=>{
 const texts=[];const gradient={addColorStop(){}};
 const ctx=new Proxy({}, {get(_,key){if(key==='createLinearGradient'||key==='createRadialGradient')return ()=>gradient;if(key==='fillText')return v=>texts.push(v);return ()=>{};},set(){return true;}});
 for(const reduced of [true,false]){
 const scene=lightScene(false);let time=0;
 const draw=(x,active)=>scene.draw(ctx,{width:360,height:640,time:time+=.05,progress:0,quality:.65,reduced,pointer:{x:x/360,y:536/640,active}});
 for(const x of [60,140,140,140,220,220,300]){draw(x,true);draw(x,false);}
 }
 assert.ok(texts.includes('The temple awakens.'));
 assert.ok(texts.includes('Guide the light to the seal.'));
});
test('light world is registered, lazy loaded and has sound and keyboard wiring',()=>{
 assert.match(read('src/explore/works.ts'),/id:'light'/);
 assert.match(read('src/explore/EngineStage.tsx'),/light:.*import\('\.\/LightScene'\)/);
 assert.match(read('src/explore/EngineStage.tsx'),/work.id==='light'\?536/);
 assert.match(read('src/explore/sound.ts'),/light:\{notes:/);
});
