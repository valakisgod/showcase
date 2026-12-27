import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('VORTEX maps native hit targets through the letterboxed canvas coordinates',()=>{
 const stage=read('src/explore/EngineStage.tsx'),css=read('src/explore/explore.css');
 for(const token of ['ResizeObserver(sync)','const vortexScale=Math.min(vortexSize.width/360,vortexSize.height/640)','vortexPoint(item.x,529)','vortexPoint(180,585)','Math.max(44,98*vortexScale)','Math.max(44,42*vortexScale)'])assert.ok(stage.includes(token),token);
 assert.match(css,/\.vortex-access-controls\{position:absolute;inset:0/);
 assert.match(css,/pointer-events:none/);
 assert.match(css,/transform:translate\(-50%,-50%\)/);
 assert.match(css,/:focus-visible/);
});
test('VORTEX preserves static illusions while caching their geometry',()=>{
 const src=read('src/explore/VortexScene.ts');
 for(const token of ["const tiles=new Map<string,HTMLCanvasElement>()","document.createElement('canvas')","if(kind===2||kind===3)","const tile=staticTile(showGuide)","dispose(){tiles.clear()}"])assert.ok(src.includes(token),token);
 assert.match(src,/if\(vortexMotionAllowed\(f\.reduced,playing\)&&!staticPattern\)phase/);
 assert.match(src,/!f\.reduced/);
});
test('all animated VORTEX scenes have depth geometry without flashing',()=>{
 const src=read('src/explore/VortexScene.ts');
 assert.match(src,/Five layered continuous spiral arms/);
 assert.match(src,/Nested perspective rings/);
 assert.match(src,/Deformed concentric rings/);
 assert.match(src,/c\.createRadialGradient/);
 assert.doesNotMatch(src,/setInterval|setTimeout/);
});
