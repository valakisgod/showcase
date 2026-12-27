import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/explore/Explore.tsx',import.meta.url),'utf8');
const works=readFileSync(new URL('../src/explore/works.ts',import.meta.url),'utf8');

test('fresh Explore mounts pick random art unless opening an explicit artwork link',()=>{
 assert.match(src,/const linkedIndex=\(\)=>\{const direct=works.findIndex/);
 assert.match(src,/direct>=0\?direct:Math.floor\(Math.random\(\)\*works.length\)/);
 assert.match(src,/useState\(linkedIndex\)/);
 assert.match(src,/window.addEventListener\('hashchange',sync\)/);
});

test('both swipe directions and keyboard arrows select random non-current artworks',()=>{
 assert.match(src,/const next=\(\)=>setIndex\(i=>nextWork\(i,works.length,true\)\)/);
 assert.match(src,/const randomPrevious=\(\)=>setIndex\(i=>nextWork\(i,works.length,true\)\)/);
 assert.match(src,/if\(d>0\)next\(\);else randomPrevious\(\)/);
 assert.match(src,/if\(e.deltaY>0\)next\(\);else randomPrevious\(\)/);
 assert.match(src,/if\(e.key==='ArrowUp'\).*?randomPrevious\(\)/);
 assert.match(works,/if\(count<2\)return 0/);
 assert.match(works,/Math.floor\(random\(\)\*\(count-1\)\)/);
});

test('returning to visible Explore reshuffles, while shared artwork deep links remain stable',()=>{
 assert.match(src,/document.addEventListener\('visibilitychange',onVisibility\)/);
 assert.match(src,/if\(!location.hash\|\|location.hash==='#explore'\)setIndex\(i=>nextWork\(i,works.length,true\)\)/);
 assert.match(src,/className="explore-dock explore-dual-portal"/);
 assert.doesNotMatch(src,/Shuffle to a random artwork/);
 assert.doesNotMatch(src,/setDiscover\(false\);next\(\)/);
 assert.doesNotMatch(src,/setChaos\(/);
});
