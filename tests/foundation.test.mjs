import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
test('HTML has mobile viewport and mount point',()=>{const html=readFileSync('index.html','utf8');assert.match(html,/name="viewport"/);assert.match(html,/id="root"/)});
test('relative asset base supports project Pages',()=>assert.match(readFileSync('vite.config.ts','utf8'),/base:'\.\/'/));
