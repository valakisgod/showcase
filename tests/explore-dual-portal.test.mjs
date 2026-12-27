import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/explore/Explore.tsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/explore/explore.css',import.meta.url),'utf8');
test('Dual Portal exposes only Feed and Discover, retaining selected artwork',()=>{
 assert.match(src,/className="explore-dock explore-dual-portal"/);
 assert.match(src,/aria-pressed=\{!discover\}/);
 assert.match(src,/aria-pressed=\{discover\}/);
 assert.match(src,/onClick=\{\(\)=>\{setDiscover\(false\)\}\}/);
 assert.match(src,/onClick=\{\(\)=>\{setDiscover\(true\)\}\}/);
 assert.doesNotMatch(src,/Shuffle to a random artwork/);
});
test('Atlas retains filters, search and exact artwork selection',()=>{
 assert.match(src,/className="explore-grid explore-atlas-grid"/);
 assert.match(src,/className="explore-atlas-card"/);
 assert.match(src,/onClick=\{\(\)=>\{setIndex\(i\);setDiscover\(false\)\}\}/);
 assert.match(src,/setSearch\(e.target.value\)/);
 assert.match(src,/setGenre\(g\)/);
 assert.match(src,/Living stream/);
 assert.match(src,/World atlas/);
});
test('Mobile touch, keyboard and reduced motion are respected',()=>{
 assert.match(css,/\.explore-portal-tab:focus-visible/);
 assert.match(css,/\.explore-atlas-card:focus-visible/);
 assert.match(css,/@media\(max-width:380px\)/);
 assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);
});
