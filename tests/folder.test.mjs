import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const js=ts.transpileModule(read('src/explore/FolderScene.ts'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {foldPoint,foldMode,folderScene}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
test('fold angles preserve the hinge and local distances',()=>{
 for(const side of [-1,1]){
 const angle=Math.PI*.365;
 assert.deepEqual(foldPoint(0,0,20,side,angle),{x:0,y:0,z:20});
 const a=foldPoint(side*40,0,20,side,angle),b=foldPoint(side*40,30,20,side,angle);
 assert.ok(a.y>0);
 assert.ok(Math.abs(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)-30)<1e-8);
 }
});
test('fold control modes are reversible',()=>{
 assert.equal(foldMode(1,'flat'),'left');
 assert.equal(foldMode(2,'left'),'right');
 assert.equal(foldMode(3,'right'),'both');
 assert.equal(foldMode(4,'both'),'flat');
});
test('folder scene integration',()=>{
 assert.match(read('src/explore/works.ts'),/id:'folder'/);
 assert.match(read('src/explore/EngineStage.tsx'),/folder:.*import\('\.\/FolderScene'\)/);
 assert.match(read('src/explore/EngineStage.tsx'),/work.id==='folder'\?536/);
 assert.match(read('src/explore/sound.ts'),/folder:\{notes:/);
});
test('folder renders four modes at both quality levels',()=>{
 const texts=[];const gradient={addColorStop(){}};
 const ctx=new Proxy({}, {get(_,key){if(key==='createLinearGradient'||key==='createRadialGradient')return ()=>gradient;if(key==='fillText')return v=>texts.push(v);return ()=>{};},set(){return true;}});
 for(const reduced of [true,false]){
 const scene=folderScene(false);
 const draw=(time,x,y,active)=>scene.draw(ctx,{width:360,height:640,time,progress:0,quality:reduced?.65:1,reduced,pointer:{x:x/360,y:y/640,active}});
 for(const [i,x] of [60,140,220,300].entries()){draw(i+1,x,536,true);draw(i+1.05,x,536,false);}
 }
 for(const v of ['The left half rises.','The right half rises.','Two sides of the world converge.','The world is a single sheet.'])assert.ok(texts.includes(v));
});
