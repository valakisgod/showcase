import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(path)=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('pause and resume retain the scene and audio coordination',()=>{
 const engine=read('src/explore/EngineStage.tsx');
 const explore=read('src/explore/Explore.tsx');
 assert.match(engine,/className="engine-pause" data-paused=\{paused\}/);
 assert.match(engine,/onPause\?\.\(next\)/);
 assert.match(engine,/runtime\.current\?\.pause\(paused\)/);
 assert.match(explore,/paused=\{paused\} onPause=\{next=>\{setPaused\(next\);audio\.current\?\.pause\(next\)\}\}/);
 assert.match(engine,/aria-label=\{paused\?\(fa\?'ادامه پخش':'Resume artwork'\):\(fa\?'توقف پخش':'Pause artwork'\)\}/);
});

test('SVG pause and play use the same accessible floating orbit',()=>{
 const engine=read('src/explore/EngineStage.tsx');
 const css=read('src/explore/explore.css');
 assert.match(engine,/<svg key=\{paused\?'play':'pause'\} className="engine-pause-symbol"/);
 assert.match(engine,/onTouchStart=\{e=>e\.stopPropagation\(\)\}/);
 assert.match(engine,/onTouchEnd=\{e=>e\.stopPropagation\(\)\}/);
 assert.match(css,/\.explore-frame\{--explore-orb-edge:12px;--explore-orb-size:46px\}/);
 assert.match(css,/\.explore \.explore-actions\{inset-inline-end:var\(--explore-orb-edge\);--orb-size:var\(--explore-orb-size\)\}/);
 assert.match(css,/\.explore \.engine-stage > \.engine-pause\{/);
 assert.match(css,/inset-inline-end:var\(--explore-orb-edge\)/);
 assert.match(css,/width:var\(--explore-orb-size\);height:var\(--explore-orb-size\)/);
 assert.match(css,/radial-gradient\(circle at 30% 10%,#514060,#251b34 50%,#100c1b\)/);
 assert.match(css,/max-height:550px/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});
