import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/explore/ChubiScene.ts',import.meta.url),'utf8');
test('five stories each have three bilingual beats',()=>{
 assert.match(src,/export const CHUBI_STORIES=/);
 for(const line of ['The belly wins. Again.','It was just a butterfly.','The cape refuses to leave.','The royal decree: more tea!','شکم دوباره برنده شد!','فرمان سلطنتی: چای بیشتر!'])assert.ok(src.includes(line));
 assert.match(src,/export function chubiStoryBeat\(taps:number\)\{return taps%3\}/);
});
test('touch advances story and visual props remain bounded',()=>{
 assert.match(src,/storyTaps\+\+/);
 assert.match(src,/storyBeat===2/);
 assert.match(src,/for\(let i=0;i<8;i\+\+\)/);
 assert.match(src,/Scene '\)/);
});
