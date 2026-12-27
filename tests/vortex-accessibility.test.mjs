import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('VORTEX has keyboard and labelled real DOM controls',()=>{
 const s=read('src/explore/EngineStage.tsx');
 for(const key of ['vortex-access-controls','vortex-access-guide','aria-label={item.label}','const isVortex=','vortexTap(','slot===4?585:530'])assert.ok(s.includes(key),key);
 assert.match(s,/staticVortex\?/);
});
test('VORTEX hit targets have focus and touch affordances',()=>{
 const css=read('src/explore/explore.css');
 assert.match(css,/\.vortex-access-controls button:focus-visible/);
 assert.match(css,/touch-action:manipulation/);
});
