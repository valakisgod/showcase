import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('immersive scene remains mounted and camera entry/exit are reversible',()=>{
 const jsx=read('src/explore/Explore.tsx'),css=read('src/explore/explore.css');
 assert.match(jsx,/const enterImmersive=\(\)=>/);
 assert.match(jsx,/const exitImmersive=\(\)=>/);
 assert.match(jsx,/setTimeout\(\(\)=>\{setImmersive\(false\);setExiting\(false\)\},360\)/);
 assert.match(css,/@keyframes cinematic-dive-in/);
 assert.match(css,/@keyframes cinematic-dive-out/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.doesNotMatch(jsx,/>Back<|>بازگشت</);
 assert.match(jsx,/className="explore-exit" aria-label=/);
});

test('double tap likes from canvas without toggling an existing like',()=>{
 const jsx=read('src/explore/Explore.tsx');
 assert.match(jsx,/onPointerDown=\{onStagePointerDown\}/);
 assert.match(jsx,/onPointerUp=\{onStagePointerEnd\}/);
 assert.match(jsx,/now-last.time<330/);
 assert.match(jsx,/if\(!likes.state.liked\)void likes.toggle\(\)/);
 assert.match(jsx,/className="explore-double-heart"/);
});

test('corner-to-center exit and 350ms hold-drag selection coexist with canvas gestures',()=>{
 const jsx=read('src/explore/Explore.tsx');
 assert.match(jsx,/corner:e.clientX<76&&e.clientY<76/);
 assert.match(jsx,/p.corner&&dx>85&&dy>65/);
 assert.match(jsx,/setReveal\(true\)\}\},350\)/);
 assert.match(jsx,/document.elementFromPoint\(e.clientX,e.clientY\)/);
 for(const action of ['orbit','share','pause'])assert.match(jsx,new RegExp('data-immersive-action="'+action+'"'));
 assert.match(jsx,/className="immersive-sound"/);
 assert.match(jsx,/aria-pressed=\{sound\}/);
 assert.match(jsx,/onTouchStart=\{e=>e.stopPropagation\(\)\}/);
});
