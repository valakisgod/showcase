import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';

const source=readFileSync(new URL('../src/explore/VortexScene.ts',import.meta.url),'utf8');
const transpiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const module={exports:{}};
new Function('module','exports',transpiled)(module,module.exports);
const {vortexScene}=module.exports;

function renderFrame(scene,time){
 const colors=[];
 let pathLines=0;
 const ctx={
  save(){},restore(){},translate(){},scale(){},rotate(){},fillRect(){},
  createRadialGradient(){return {addColorStop(){}}},
  beginPath(){},arc(){},clip(){},moveTo(){},lineTo(){pathLines++},
  stroke(){},fill(){},strokeRect(){},fillText(){},roundRect(){},closePath(){}
 };
 Object.defineProperty(ctx,'strokeStyle',{set(value){colors.push(value)},configurable:true});
 scene.draw(ctx,{time,progress:0,width:360,height:640,quality:1,pointer:{x:.5,y:.5,active:false},reduced:false});
 return {colors,pathLines};
}

test('live Studio selections modify the already mounted scene, not an abandoned settings object',()=>{
 const settings={palette:0,density:1,shape:1};
 const scene=vortexScene(0,false,settings);
 const before=renderFrame(scene,1);
 assert.ok(before.colors.includes('#cbb7fc'),'default spiral has Amethyst palette');
 Object.assign(settings,{palette:1,density:2,shape:2});
 const after=renderFrame(scene,1.016);
 assert.ok(after.colors.includes('#a7f3d0'),'same scene now draws Aurora after a live settings update');
 assert.ok(after.pathLines>before.pathLines,'same scene draws seven instead of five arms when density changes');
 scene.dispose();
});
test('EngineStage mutates the settings reference captured by the scene instead of swapping it',()=>{
 const stage=readFileSync(new URL('../src/explore/EngineStage.tsx',import.meta.url),'utf8');
 assert.match(stage,/Object.assign\(studioRef.current,next\)/);
 assert.doesNotMatch(stage,/studioRef.current=next/);
 assert.match(stage,/runtime.current\?\.refresh\(\)/);
});
