import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const js=ts.transpileModule(read('src/explore/PainterScene.ts'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {evolve,painterScene}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
test('creatures attract, repel and reflect',()=>{const a={x:100,y:200,vx:0,vy:0,kind:0};assert.ok(evolve(a,[a,{...a,x:140}],.1).vx>0);assert.ok(evolve(a,[a,{...a,x:110}],.1).vx<0);assert.ok(evolve({...a,x:329,vx:40},[],.1).vx<0)});
test('spawn cap and clear',()=>{const texts=[],g={addColorStop(){}};const ctx=new Proxy({}, {get(_,k){if(k==='createRadialGradient')return ()=>g;if(k==='fillText')return v=>texts.push(v);return ()=>{}},set(){return true}});const scene=painterScene(false);let time=0;const tap=(x,y)=>{for(const active of [true,false])scene.draw(ctx,{width:360,height:640,time:time+=.05,progress:0,quality:.65,reduced:true,pointer:{x:x/360,y:y/640,active}})};for(let i=0;i<45;i++)tap(180,250);assert.ok(texts.includes('CREATURES: 40/40'));tap(300,536);assert.equal(texts.filter(x=>x.startsWith('CREATURES:')).at(-1),'CREATURES: 0/40')});
