import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const js=ts.transpileModule(read('src/explore/OceanAboveScene.ts'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {surface,oceanAboveScene}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
test('waves remain bounded',()=>{for(let x=0;x<=360;x++)for(const storm of [0,1])assert.ok(Math.abs(surface(x,2,210,storm)-210)<=11+33*storm)});
test('all four modes render in both motion settings',()=>{const texts=[],g={addColorStop(){}};const ctx=new Proxy({}, {get(_,k){if(k==='createLinearGradient')return ()=>g;if(k==='fillText')return v=>texts.push(v);return ()=>{}},set(){return true}});for(const reduced of [true,false]){const scene=oceanAboveScene(false);let time=0;for(const x of [60,140,220,300])for(const active of [true,false])scene.draw(ctx,{width:360,height:640,time:time+=.05,progress:0,quality:.65,reduced,pointer:{x:x/360,y:536/640,active}})}assert.ok(texts.includes('Fall'))});
