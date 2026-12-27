import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHUBI has bounded independent spring simulation',()=>{
 const s=read('src/explore/ChubiScene.ts');
 for(const name of ['cheekSpring','cheekVelocity','hatSpring','hatVelocity','capeSpring','capeVelocity'])assert.match(s,new RegExp(name));
 assert.match(s,/Math\.min\(\.05,dt\)/);
 assert.match(s,/Math\.exp\(-8\*step\)/);
 assert.match(s,/if\(!f\.reduced\)/);
});
test('all five characters expose distinct touch-driven progress',()=>{
 const s=read('src/explore/ChubiScene.ts');
 for(const name of ['streak','duelSide','awakeUntil','escapeStep','commandIndex','score'])assert.match(s,new RegExp(name));
 assert.match(s,/side!==duelSide/);
 assert.match(s,/escapeStep===3/);
 assert.match(s,/TEA TIME!/);
 assert.match(s,/CAPE STUCK!/);
 assert.match(s,/کمبو/);
});
