import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(path)=>readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('language changes live FA/EN labels with descriptive accessible names',()=>{
 const app=read('src/App.tsx');
 assert.match(app,/className="studio-language-orb"/);
 assert.match(app, /key=\{fa\?'fa':'en'\}/);
 assert.match(app, /\{fa\?'FA':'EN'\}/);
 assert.match(app, /تغییر زبان به انگلیسی/);
 assert.match(app, /Switch to Persian/);
});

test('three major exhibitions retain collapse behaviour and compact labels',()=>{
 const app=read('src/App.tsx'),css=read('src/navigation.css');
 for(const name of ['#live','#design-lab','#explore'])assert.ok(app.includes('href="'+name+'"'));
 assert.match(css,/\.world-nav a\[aria-current=page\]\{flex:0 0 40px/);
 assert.match(css,/\.studio-language-face/);
 assert.match(css, /inset-inline-start:10px;inset-inline-end:64px/);
 assert.match(css, /prefers-reduced-motion:reduce/);
});

test('artwork heading compresses and details can be reopened without losing titles',()=>{
 const explore=read('src/explore/Explore.tsx'),css=read('src/explore/explore.css');
 assert.match(explore,/className="explore-wordmark"/);
 assert.match(explore,/className="explore-live-mark" aria-expanded=\{introOpen\}/);
 assert.match(explore,/aria-controls="explore-work-detail"/);
 assert.match(explore,/id="explore-work-detail"/);
 assert.match(explore,/setIntroOpen\(false\),3800/);
 assert.match(explore,/fa\?work.fa:work.name/);
 assert.match(css,/\.explore-head\{height:20px/);
 assert.match(css,/\.explore-intro\[data-open=false\] \.explore-caption/);
 assert.match(css,/\.explore-frame\{flex:1 1 0;min-height:0;max-width:500px/);
});
