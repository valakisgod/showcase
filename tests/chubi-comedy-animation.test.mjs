import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/explore/ChubiScene.ts',import.meta.url),'utf8');
test('comedy beats include bounded tumble and hat pop',()=>{
 assert.match(src,/export function chubiTumble/);
 assert.match(src,/tumbleElapsed\/1\.6/);
 assert.match(src,/hatPopAt/);
 assert.match(src,/Math\.sin\(Math\.PI\*\(f\.time-hatPopAt\)/);
});
test('cape snag, comic reactions, and motion preference are present',()=>{
 for(const term of ['escapeSnagAt','MY BELLY!','وای شکمم!','sparkle','!f.reduced'])assert.ok(src.includes(term));
 assert.match(src,/for\(let i=0;i<6;i\+\+\)/);
});
