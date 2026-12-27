import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('every artwork shares the compact, accessible, revealable introduction',()=>{
 const jsx=read('src/explore/Explore.tsx'),css=read('src/explore/explore.css');
 assert.match(jsx,/<div className="explore-intro" data-open=\{introOpen\}>/);
 assert.match(jsx, /className="explore-live-mark" aria-expanded=\{introOpen\}/);
 assert.match(jsx, /aria-controls="explore-work-detail"/);
 assert.match(jsx, /aria-hidden=\{!introOpen\}/);
 assert.match(css, /\.explore-intro\{position:absolute;/);
 assert.match(css, /\.explore-intro \.explore-live-mark\{[^}]*pointer-events:auto/);
 assert.match(css, /\.explore-intro \.explore-caption\{position:static/);
 assert.match(css, /\.explore-intro\[data-open=false\] \.explore-caption/);
 assert.doesNotMatch(css, /\[data-world=[^\]]+\]~\.explore-caption/);
 assert.match(css, /\.explore\[data-immersive=true\] \.explore-intro\{display:none\}/);
});
