import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('all demo identities have matching micro design tokens and viewer routes',()=>{const registry=JSON.parse(read('src/showroom/registry.json'));const css=read('src/demos/micro.css');const viewer=read('src/demos/DemoViewer.tsx');assert.match(viewer,/import '\.\/micro\.css'/);assert.match(viewer,/data-product=\{id\}/);for(const d of registry){assert.ok(css.includes('[data-product='+d.id+']'));assert.ok(viewer.includes("id==='"+d.id+"'"));}});
test('demo responsive styles use named container queries',()=>{const shell=read('src/styles.css');assert.match(shell,/container:demo \/ inline-size/);for(const name of ['fashion','axis','ember','ledger','pulse','nexora','vitalis','monolith','tempo','aura','atlas','sentient']){const css=read('src/demos/'+name+'.css');assert.match(css,/@container demo/);assert.doesNotMatch(css,/@media\s*\(max-width:/);}});
test('design viewer has direct live mode and accessible back control',()=>{const viewer=read('src/design-lab/DesignViewer.tsx');assert.match(viewer,/data-live=\{true\}/);assert.match(viewer,/aria-label=\{fa\?'بازگشت':'Back'\}/);assert.match(read('src/design-lab/lab.css'),/object-fit:\s*contain/);});
