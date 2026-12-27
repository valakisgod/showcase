import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('Studio is a compact attached popover, not the oversized full overlay',()=>{
 const css=read('src/explore/explore.css');
 assert.match(css,/\.vortex-studio-shell\{[^}]*inset-inline-end:12px/);
 assert.match(css,/\.explore \.vortex-studio-trigger\{width:44px;height:44px/);
 assert.match(css,/\.vortex-studio-panel\{[^}]*inset-inline-end:52px/);
 assert.match(css,/\.vortex-studio-panel\{[^}]*top:calc\(100% \+ 8px\)/);
 assert.match(css,/\.vortex-studio-shell\[data-open=true\]::after/);
 assert.match(css,/\.vortex-studio-row\{display:grid;grid-template-columns:45px minmax\(0,1fr\)/);
 assert.match(css,/max-height:min\(214px,46dvh\)/);
 assert.match(css,/\.vortex-studio-panel\{[^}]*animation:vortex-studio-drop/);
 assert.doesNotMatch(css,/max-height:min\(56dvh,410px\)/);
});
test('Studio provides connected press feedback and respects reduced motion',()=>{
 const css=read('src/explore/explore.css');
 assert.match(css,/@keyframes vortex-studio-tap/);
 assert.match(css,/@keyframes vortex-studio-drop/);
 assert.match(css,/@media\(prefers-reduced-motion:reduce\)\{\.vortex-studio-shell/);
 assert.match(css,/\.explore \.vortex-studio-trigger:focus-visible/);
});
test('Studio dismisses with outside pointer or Escape and preserves ARIA and preset controls',()=>{
 const stage=read('src/explore/EngineStage.tsx');
 for(const marker of ['ref={studioShellRef}','ref={studioTriggerRef}','aria-expanded={studioOpen}',"if(!studioShellRef.current?.contains(event.target as Node))setStudioOpen(false)","event.key==='Escape'","document.addEventListener('pointerdown',dismiss)","document.addEventListener('keydown',keyboard)","document.removeEventListener('pointerdown',dismiss)",'setStudioOpen(v=>!v)','aria-pressed={studioValue.palette===i}','aria-pressed={studioValue.density===i}','aria-pressed={studioValue.shape===i}','runtime.current?.refresh()'])assert.ok(stage.includes(marker),marker);
 assert.doesNotMatch(stage,/<strong>\{fa\?'VORTEX — تنظیمات'/);
 assert.doesNotMatch(stage,/Live preview · no canvas restart/);
 assert.match(stage,/Object\.assign\(studioRef\.current,next\)/);
 assert.match(stage,/setStudioValue\(\{\.\.\.studioRef\.current\}\)/);
 assert.match(stage,/aria-label=\{fa\?'استودیو شخصی‌سازی خطای دید':'Open VORTEX Studio customization'\}/);
});
