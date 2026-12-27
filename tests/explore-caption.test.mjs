import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('every artwork uses a single shared non-interactive introduction',()=>{
const jsx=read('src/explore/Explore.tsx'),css=read('src/explore/explore.css');
assert.match(jsx,/<div className="explore-intro"><div className="explore-live-mark">/);
assert.match(css,/\.explore-intro\{position:absolute;top:14px;inset-inline-start:14px;[^}]*pointer-events:none/);
assert.match(css,/\.explore-intro \.explore-caption\{position:static/);
assert.doesNotMatch(css,/\[data-world=[^\]]+\]~\.explore-caption/);
assert.match(css,/\.explore\[data-immersive=true\] \.explore-intro\{display:none\}/);
});
