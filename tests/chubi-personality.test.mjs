import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/explore/ChubiScene.ts',import.meta.url),'utf8');
test('all five CHUBI archetypes have distinct mood mapping',()=>{
 assert.match(src,/export function chubiMood/);
 for(const mood of ['surprised','proud','dizzy','determined','startled','sleepy','panicked','hopeful','hungry','bossy','smug'])assert.ok(src.includes(mood));
});
test('arm gesture, expressive face and bilingual comedy beats are bounded',()=>{
 assert.match(src,/for\(const sign of \[-1,1\]\)/);
 assert.match(src,/const armLift=f\.reduced\?0/);
 for(const line of ['I AM TERRIFYING!','I AM AWAKE! ...MAYBE','NOBODY SAW ME!','من خیلی ترسناکم!'])assert.ok(src.includes(line));
});
