import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
test('language preference and document direction are synchronized',()=>{const app=read('src/App.tsx');assert.match(app,/localStorage\.getItem\('showcase-language'\)/);assert.match(app,/localStorage\.setItem\('showcase-language'/);assert.match(app,/document\.documentElement\.lang=fa\?'fa':'en'/);assert.match(app,/document\.documentElement\.dir=fa\?'rtl':'ltr'/)});
test('narrow viewport rules and local overflow safeguards exist',()=>{assert.match(read('src/styles.css'),/max-width:480px/);assert.match(read('src/entrance/void.css'),/width:min\(48px,100%\)/);assert.match(read('src/demos/nexora.css'),/\.nexora-table\{overflow-x:auto\}/)});
