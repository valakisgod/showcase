import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const js=ts.transpileModule(read('src/explore/MemoryScene.ts'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {memoryChoice,memoryScene}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
test('memory choices select all four states',()=>{for(let i=0;i<4;i++)assert.equal(memoryChoice(0,i),i);assert.equal(memoryChoice(2,-1),2);assert.equal(memoryChoice(2,4),2)});
test('garden renders all memories in both motion modes',()=>{
const texts=[],gradient={addColorStop(){}};
const ctx=new Proxy({}, {get(_,k){if(k==='createLinearGradient'||k==='createRadialGradient')return ()=>gradient;if(k==='fillText')return v=>texts.push(v);return ()=>{}},set(){return true}});
for(const reduced of [true,false]){const scene=memoryScene(false);let time=0;for(const x of [60,140,220,300])for(const active of [true,false])scene.draw(ctx,{width:360,height:640,time:time+=.05,progress:0,quality:.65,reduced,pointer:{x:x/360,y:536/640,active}});}
for(const line of ['The first memory still lives.','The day everything bloomed.','The things we had to let go.','Silence is the final memory.'])assert.ok(texts.includes(line));
});
test('garden integration',()=>{assert.match(read('src/explore/works.ts'),/id:'memory'/);assert.match(read('src/explore/EngineStage.tsx'),/memory:.*import\('\.\/MemoryScene'\)/);assert.match(read('src/explore/sound.ts'),/memory:\{notes:/)});
