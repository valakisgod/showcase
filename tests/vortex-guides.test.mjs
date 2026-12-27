import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/explore/VortexScene.ts',import.meta.url),'utf8');
test('each VORTEX artwork has bilingual scene-specific instructions',()=>{
 assert.match(src,/export const VORTEX_GUIDES=/);
 for(const phrase of ['The pattern is completely static','These are real circles','The rings suggest depth','Gentle waves bend the rings','Focus on the center dot'])assert.ok(src.includes(phrase));
});
test('static illusions never advance motion and controls reveal structure',()=>{
 assert.match(src,/staticPattern=kind===2\|\|kind===3/);
 assert.match(src,/&&\!staticPattern\)phase/);
 assert.match(src,/if\(staticPattern\)showGuide=!showGuide/);
 assert.match(src,/phase=0/);
 assert.match(src,/180,577,320/);
});
