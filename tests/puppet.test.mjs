import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const source=read('src/explore/PuppetScene.ts');
const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {puppetAction,puppetScene}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
test('puppet strings lift independently and toggle',()=>{
 const initial={left:false,right:false,free:false};
 const left=puppetAction(initial,1);
 assert.deepEqual(left,{left:true,right:false,free:false});
 assert.deepEqual(puppetAction(left,2),{left:true,right:true,free:false});
 assert.deepEqual(puppetAction(left,1),initial);
 assert.deepEqual(initial,{left:false,right:false,free:false});
});
test('release blocks string control until reconnect',()=>{
 const free=puppetAction({left:true,right:false,free:false},3);
 assert.equal(free.free,true);
 assert.deepEqual(puppetAction(free,2),free);
 assert.deepEqual(puppetAction(free,4),{left:false,right:false,free:false});
});
test('puppet registry, lazy factory, sound and keyboard wiring',()=>{
 assert.match(read('src/explore/works.ts'),/id:'puppet'/);
 assert.match(read('src/explore/EngineStage.tsx'),/puppet:.*import\('\.\/PuppetScene'\)/);
 assert.match(read('src/explore/EngineStage.tsx'),/work.id==='puppet'\?536/);
 assert.match(read('src/explore/sound.ts'),/puppet:\{notes:/);
});
test('puppet draws both motion modes and accepts all four controls',()=>{
 const texts=[];
 const grad={addColorStop(){}};
 const ctx=new Proxy({}, {get(_,key){if(key==='createLinearGradient')return ()=>grad;if(key==='fillText')return value=>texts.push(value);return ()=>{};},set(){return true;}});
 for(const reduced of [false,true]){
  const scene=puppetScene(false);
  const draw=(time,x,y,active)=>scene.draw(ctx,{width:360,height:640,time,progress:0,quality:.65,reduced,pointer:{x:x/360,y:y/640,active}});
  for(const [i,x] of [60,140,220,300].entries()){draw(i+1,x,536,true);draw(i+1.1,x,536,false);}
 }
 assert.ok(texts.includes('I am no longer your puppet.'));
 assert.ok(texts.includes('Every string is a command.'));
});
