import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('cinematic entry and exit preserve scene',()=>{
 const jsx=read('src/explore/Explore.tsx'),css=read('src/explore/explore.css');
 assert.match(jsx,/const enterImmersive=\(\)=>/);
 assert.match(jsx,/const exitImmersive=\(\)=>/);
 assert.match(css,/@keyframes cinematic-dive-in/);
 assert.match(css,/@keyframes cinematic-dive-out/);
 assert.match(jsx,/className="explore-exit" aria-label=/);
});

test('native canvas gestures remain unmodified by like and hold menus',()=>{
 const jsx=read('src/explore/Explore.tsx');
 assert.match(jsx,/Canvas long-press intentionally disabled/);
 assert.match(jsx,/no global double-tap handler/);
 assert.doesNotMatch(jsx,/doubleLike\(/);
 assert.match(jsx,/if\(!likes.state.liked\)void likes.toggle\(\)/);
 assert.match(jsx,/className="explore-double-heart"/);
});

test('safe hold on sound reveals semicircular share pause and animated like',()=>{
 const jsx=read('src/explore/Explore.tsx'),css=read('src/explore/explore.css');
 assert.match(jsx,/const beginSafeOrbit=/);
 assert.match(jsx,/pointer.current.held=true;showOrbitAt\(x,y\)\},350\)/);
 assert.match(jsx,/onPointerDown=\{e=>\{e.stopPropagation\(\);beginSafeOrbit/);
 for(const action of ['pause','share','like'])assert.match(jsx,new RegExp("'"+action+"'"));
 assert.match(jsx,/orbitCoords\.find\(o=>Math.hypot/);
 assert.match(jsx,/className=\{o.id==='like'\?'orbit-like':''\}/);
 assert.match(css,/orbit-heart-float/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});

test('mobile orbit menu has visible tap opener and enabled action hit targets',()=>{
 const jsx=read('src/explore/Explore.tsx'),css=read('src/explore/explore.css');
 assert.match(jsx,/className="orbit-open-button"/);
 assert.match(jsx,/aria-expanded=\{reveal\}/);
 assert.match(jsx,/showOrbitAt\(rect.left\+rect.width\/2,rect.top\+rect.height\/2\)/);
 assert.match(css,/\.immersive-orbs\.orbit-radial\[data-open=true\] button\{pointer-events:auto\}/);
 assert.match(css,/touch-action:none/);
});
