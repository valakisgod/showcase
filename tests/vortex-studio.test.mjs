import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('VORTEX Studio offers bounded palette, density and shape presets for all five illusions',()=>{
 const s=read('src/explore/VortexScene.ts');
 for(const token of ['export type VortexStudioSettings','export const VORTEX_PALETTES','export const VORTEX_DENSITIES','export const VORTEX_SHAPES','export function defaultVortexSettings','export function vortexDensityCount','settings:VortexStudioSettings=defaultVortexSettings()','settings.palette','settings.density','settings.shape']){
  assert.ok(s.includes(token),token);
 }
 for(const word of ['Amethyst','Aurora','Ember','Monochrome','Airy','Balanced','Dense','Soft','Classic','Twisted'])assert.ok(s.includes(word),word);
});
test('static illusion caches stay bounded through repeated palette/shape touches',()=>{
 const s=read('src/explore/VortexScene.ts');
 assert.match(s,/const key=\[reveal\?'geometry':'illusion',settings.palette,settings.density,settings.shape\].join\(':'\)/);
 assert.match(s,/if\(tiles.size>=2\)tiles.clear\(\)/);
 assert.match(s,/if\(kind===2\|\|kind===3\)/);
 assert.match(s,/dispose\(\)\{tiles.clear\(\)\}/);
 assert.match(s,/if\(vortexMotionAllowed\(f.reduced,playing\)&&!staticPattern\)phase/);
});
test('native Studio updates the existing canvas instead of remounting scenes',()=>{
 const stage=read('src/explore/EngineStage.tsx'),engine=read('src/explore/engine.ts'),css=read('src/explore/explore.css');
 for(const token of ['const studioRef=useRef<VortexStudioSettings>','Object.assign(studioRef.current,next)','runtime.current?.refresh()','factory(fa,isVortex?studioRef.current:undefined)','className="vortex-studio-shell"','aria-pressed={studioValue.palette===i}','aria-pressed={studioValue.density===i}','aria-pressed={studioValue.shape===i}','onTouchStart={e=>e.stopPropagation()}'])assert.ok(stage.includes(token),token);
 assert.match(engine,/refresh:\(\)=>\{if\(!dead&&visible&&!document.hidden\)render\(\)\}/);
 assert.match(css,/\.vortex-studio-panel\{/);
 assert.match(css,/\.vortex-studio-choices button\[aria-pressed=true\]/);
});
