import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
test('entrance links to showroom and includes accessible heading',()=>{const s=readFileSync('src/entrance/CinematicEntrance.tsx','utf8');assert.match(s,/href="#gallery"/);assert.match(s,/aria-labelledby="entrance-title"/);assert.match(s,/id="entrance-title"/)});
test('entrance respects reduced motion',()=>assert.match(readFileSync('src/entrance/entrance.css','utf8'),/prefers-reduced-motion/));
