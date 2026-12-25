import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const m=await import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(readFileSync(new URL('../src/demos/LeviathanModel.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText).toString('base64'));
test('dispatch and receipt conserve assets',()=>{const n=m.seedNetwork(),c={id:1,from:'core',to:'north',product:'alloy',quantity:100},s=m.dispatch(n,c);assert.notEqual(s,n);assert.equal(m.total(s),m.total(n));assert.equal(m.incoming(s,'north'),100);assert.equal(m.total(m.receive(s,1)),m.total(n));assert.equal(m.total(m.cancel(s,1)),m.total(n));assert.equal(m.dispatch(n,{...c,quantity:99999}),n)});
test('forecast and disruption are hypothetical',()=>{const n=m.seedNetwork();assert.equal(m.forecast(n,'reserve','alloy',7,1,false)[7].shortage,160);assert.deepEqual(m.routePath('core','west',{kind:'route',from:'core',to:'west'}),['core','south','west']);assert.equal(m.routePath('core','west',{kind:'facility',id:'west'}),null);assert.equal(n.cargo.length,0)});
test('optimizer respects capacity and conserves stock',()=>{const n=m.seedNetwork(),p=m.optimize(n,200,1);assert.ok(p.moves.length>0);assert.ok(p.after<p.before);assert.equal(m.total(p.state),m.total(n));for(const f of m.facilities)assert.ok(m.occupied(p.state,f.id)+m.incoming(p.state,f.id)<=f.capacity);assert.equal(n.cargo.length,0)});
test('snapshot is independent',()=>{const n=m.seedNetwork(),s=m.snapshot(n);s.stock.core.alloy=0;assert.notEqual(n.stock.core.alloy,0);assert.equal(m.report(n).length,7)});
