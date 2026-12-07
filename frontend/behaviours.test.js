import test from 'node:test';
import assert from 'node:assert/strict';
import { scenarios, agents, frameAt } from './behaviours.js';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { routeMessage } from './routing.js';

test('13 independent scenarios have valid interaction endpoints and observable state changes', () => {
  assert.equal(new Set(scenarios.map(s => s.id)).size,13);
  const ids = new Set(agents.map(a => a[0]));
  for (const s of scenarios) {
    const original = JSON.stringify(s);
    for (let i=0; i<s.steps.length; i++) {
      const frame = frameAt(s,i);
      for (const pair of frame.links) for (const id of pair) assert.ok(ids.has(id),id);
      assert.ok(Object.keys(frame.changes).every(id => ids.has(id)));
      assert.notDeepEqual(frame.statuses, i ? frameAt(s,i-1).statuses : {});
    }
    assert.equal(JSON.stringify(s),original);
    assert.deepEqual(frameAt(s,0),frameAt(s,0),'replay is deterministic');
  }
});
test('joining is isolated, parallel work advances together and cascade retains the baseline', () => {
  const find = id => scenarios.find(s => s.id===id);
  assert.equal(frameAt(find('coupling'),1).statuses.A,'Disconnected');
  assert.match(frameAt(find('coupling'),2).statuses.C,/Joined/);
  assert.equal(frameAt(find('communication'),0).statuses.C,'Not registered');
  const parallel = frameAt(find('parallel'),2);
  assert.match(parallel.statuses.A,/H3 · 25/);
  assert.match(parallel.statuses.B,/H3 · 25/);
  assert.match(frameAt(find('butterfly'),3).statuses.Customer,/0 of 200 jerseys/);
});

test('demo controls switch, advance, replay, pause, exit and never call the factory API', async () => {
  const elements = new Map(), listeners = new Map(), timers = new Map();
  let timerId=0;
  const buttons = scenarios.map(s => ({ dataset:{ demo:s.id }, attributes:{}, setAttribute(k,v){this.attributes[k]=v;}, focus(){} }));
  function element(id) {
    if (elements.has(id)) return elements.get(id);
    const classes = new Set();
    const el = { id, children:[{},{}], hidden:false, innerHTML:'', textContent:'', disabled:false,
      classList:{ add:c=>classes.add(c), remove:c=>classes.delete(c), contains:c=>classes.has(c) },
      append(){}, insertBefore(){}, after(){}, setAttribute(){}, focus(){}, scrollIntoView(){},
      querySelectorAll:()=>buttons, querySelector:()=>null,
      addEventListener(type, fn){this[type]=fn;}
    };
    elements.set(id,el); return el;
  }
  let created=0;
  const context = vm.createContext({ scenarios, groups:['a','b','c'], agents, frameAt, routeMessage, window:{addEventListener(){}},
    document:{ getElementById:element, querySelector:()=>element('controlbar'), createElement:()=>element('created-'+created++),
      addEventListener:(type,fn)=>listeners.set(type,fn), hidden:false },
    history:{replaceState(){}}, location:{hash:'',pathname:'/',search:''}, URLSearchParams,
    setInterval:fn=>{timers.set(++timerId,fn);return timerId;}, clearInterval:id=>timers.delete(id)
    // No fetch or EventSource: any attempted factory access fails this test.
  });
  const code = await readFile(new URL('./behaviour-ui.js',import.meta.url),'utf8');
  vm.runInContext(code.replace(/^import .*;$/gm,''),context);
  const catalog=element('created-0');
  for (const button of buttons) {
    catalog.click({target:{closest:()=>button}});
    assert.equal(element('demo-title').textContent,scenarios.find(s=>s.id===button.dataset.demo).name);
    assert.equal(catalog.hidden,true);
    assert.equal(timers.size,1);
    for (let i=0;i<3;i++) [...timers.values()][0]();
    assert.equal(timers.size,0);
    assert.equal(element('demo-next').disabled,true);
    element('demo-restart').onclick();
    assert.equal(element('demo-next').disabled,false);
    assert.match(element('demo-progress').textContent,/Step 1/);
    element('demo-next').onclick();
    assert.match(element('demo-progress').textContent,/Step 2/);
  }
  element('demo-play').onclick();
  let blocked=false;
  listeners.get('click')({target:{closest:selector=>selector.includes('data-action')?{}:null},preventDefault(){},stopImmediatePropagation(){blocked=true;}});
  assert.equal(blocked,true);
  element('demo-exit').onclick();
  assert.equal(catalog.hidden,false);
  assert.equal(timers.size,0);
  assert.equal(element('factory-map').classList.contains('demo-map'),false);
});
