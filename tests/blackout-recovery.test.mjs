import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function setup(){
 const listeners={},nodes={'boot-recovery':{hidden:false},root:{childElementCount:0},'boot-message':{textContent:''},'boot-retry':{hidden:true,addEventListener(_,fn){this.click=fn}}};
 let timeout,mutation,reloads=0,cleared=false,disconnected=false;
 class HTMLScriptElement{}
 runInNewContext(script,{document:{getElementById:id=>nodes[id]},window:{addEventListener:(k,fn)=>listeners[k]=fn,removeEventListener:k=>delete listeners[k]},MutationObserver:class{constructor(fn){mutation=fn}observe(){}disconnect(){disconnected=true}},HTMLScriptElement,setTimeout:fn=>{timeout=fn;return 1},clearTimeout:()=>{cleared=true},location:{reload:()=>reloads++}});
 return {nodes,timeout,mount(){nodes.root.childElementCount=1;mutation()},fail(){listeners.error({target:new HTMLScriptElement()})},get reloads(){return reloads},get cleared(){return cleared},get disconnected(){return disconnected}};
}
test('entry script failure offers manual recovery without automatic reload',()=>{const s=setup();s.fail();assert.equal(s.nodes['boot-retry'].hidden,false);assert.equal(s.reloads,0);s.nodes['boot-retry'].click();assert.equal(s.reloads,1)});
test('empty root timeout offers recovery; late mount clears it',()=>{const s=setup();s.timeout();assert.equal(s.nodes['boot-retry'].hidden,false);s.mount();assert.equal(s.nodes['boot-recovery'].hidden,true);assert.equal(s.cleared,true);assert.equal(s.disconnected,true)});
test('normal mount hides startup panel and cancels timeout',()=>{const s=setup();s.mount();assert.equal(s.nodes['boot-recovery'].hidden,true);assert.equal(s.cleared,true);assert.equal(s.reloads,0)});
