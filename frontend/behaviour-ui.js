import { scenarios, groups, agents, frameAt } from './behaviours.js';
import { routeMessage } from './routing.js';

const $ = id => document.getElementById(id);
const map = $('factory-map');
const view = $('view-map');
const catalog = document.createElement('div');
catalog.className = 'behaviour-catalog';
catalog.innerHTML = '<h3>Explore MAS behaviours</h3><p>Choose a feature to open a separate, scripted demonstration on this map.</p>' + groups.map((group, i) => '<fieldset><legend>' + group + '</legend><div>' + scenarios.filter(s => s.group === i).map(s => '<button type="button" data-demo="' + s.id + '" aria-pressed="false" aria-controls="behaviour-detail">' + s.name + '</button>').join('') + '</div></fieldset>').join('');
view.insertBefore(catalog, view.children[1]);
const detail = document.createElement('div');
detail.id = 'behaviour-detail';
detail.className = 'behaviour-detail';
detail.hidden = true;
detail.innerHTML = `<div class="demo-toolbar">
  <button id="demo-exit">? Back to behaviours</button>
  <h3 id="demo-title" tabindex="-1"></h3>
  <div class="demo-controls"><button id="demo-play" class="primary">Play scenario</button>
  <button id="demo-next">Next step</button><button id="demo-restart">Replay from start</button>
  <span id="demo-progress"></span></div></div>`;
const notes = document.createElement('div');
notes.className = 'demo-notes';
notes.hidden = true;
notes.innerHTML = '<p id="demo-definition"></p><div id="demo-explanation" aria-live="polite" aria-atomic="true"></div>';
$('map-scroll').after(notes);
catalog.after(detail);
const layer = document.createElement('div');
layer.id = 'behaviour-layer';
layer.hidden = true;
map.append(layer);
let active, index = 0, timer, trigger;
const liveControls = [document.querySelector('.controlbar'), $('new-order')].filter(Boolean);
const savedInert = new Map();
function pause() {
  clearInterval(timer);
  timer = undefined;
  layer.classList.remove('demo-playing');
  $('demo-play').textContent = 'Play scenario';
  $('demo-play').setAttribute('aria-pressed', 'false');
}
function render() {
  const frame = frameAt(active, index);
  const visible = agents.filter(([id]) => id !== 'C' || frame.statuses.C !== 'Not registered');
  const involved = new Set(frame.links.flat());
  const positions = Object.fromEntries(agents.map(([id,, x,y]) => [id,[x * 10,y * 6]]));
  const halfWidth = 76 * 1000 / (map.clientWidth || 1000);
  const halfHeight = 82 * 600 / (map.clientHeight || 650);
  const bounds = visible.map(([id]) => ({ id, left:positions[id][0]-halfWidth, right:positions[id][0]+halfWidth, top:positions[id][1]-halfHeight, bottom:positions[id][1]+halfHeight }));
  layer.innerHTML = '<svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="demo-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#24634b"/></marker></defs>' + frame.links.map(([from,to]) => {
    const path = routeMessage(bounds.find(b=>b.id===from),bounds.find(b=>b.id===to),bounds,1000,600);
    return '<polyline points="' + path.map(p=>p.x+','+p.y).join(' ') + '" marker-end="url(#demo-arrow)"/>';
  }).join('') + '</svg>' + visible.map(([id,name,x,y,art]) => '<div class="demo-node ' + (involved.has(id) ? 'demo-active' : '') + (['Disconnected','Unavailable'].includes(frame.statuses[id]) ? ' demo-offline' : '') + '" style="left:' + x + '%;top:' + y + '%"><span class="network-art" style="background-position:' + (art % 4 * 100 / 3) + '% ' + (Math.floor(art / 4) * 50) + '%" aria-hidden="true"></span><strong>' + name + '</strong><small>' + frame.statuses[id] + '</small></div>').join('') + '<div class="demo-map-caption"><strong>' + active.name + ' · Step ' + (index+1) + '</strong><span>Highlighted agents and arrows show this step’s interactions.</span></div>';
  $('demo-title').textContent = active.name;
  $('demo-definition').textContent = active.definition;
  $('demo-progress').textContent = 'Step ' + (index+1) + ' of ' + active.steps.length + (index === active.steps.length-1 ? ' · Complete' : '');
  $('demo-explanation').innerHTML = '<strong>' + frame.title + '</strong><p>' + frame.detail + '</p><ol class="demo-messages">' + frame.links.map(([from,to]) => '<li>' + agents.find(a => a[0]===from)[1] + ' → ' + agents.find(a => a[0]===to)[1] + '</li>').join('') + '</ol>';
  $('demo-next').disabled = index === active.steps.length-1;
  $('demo-play').disabled = index === active.steps.length-1;
}
function next() {
  if (!active || index >= active.steps.length-1) return;
  index++;
  if (index === active.steps.length-1) pause();
  render();
}
function open(id, button) {
  pause();
  active = scenarios.find(s => s.id === id);
  if (!active) return;
  index = 0; trigger = button;
  for (const control of liveControls) {
    if (!savedInert.has(control)) savedInert.set(control, control.inert);
    control.inert = true;
  }
  history.replaceState(null, '', '#demo=' + id);
  view.classList.add('demo-mode');
  map.classList.add('demo-map');
  catalog.hidden = true;
  notes.hidden = detail.hidden = layer.hidden = false;
  catalog.querySelectorAll('[data-demo]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.demo === id)));
  render();
  if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) play();
  $('demo-title').focus({ preventScroll:true });
  detail.scrollIntoView({ block:'start', behavior:'instant' });
}
function close() {
  if (!active) return;
  pause(); active = undefined;
  for (const [control, inert] of savedInert) control.inert = inert;
  savedInert.clear();
  history.replaceState(null, '', location.pathname + location.search);
  view.classList.remove('demo-mode'); map.classList.remove('demo-map');
  catalog.hidden = false;
  notes.hidden = detail.hidden = layer.hidden = true;
  layer.innerHTML = '';
  catalog.querySelectorAll('[data-demo]').forEach(b => b.setAttribute('aria-pressed','false'));
  trigger?.focus();
}
catalog.addEventListener('click', event => {
  const button = event.target.closest('[data-demo]');
  if (button) open(button.dataset.demo, button);
});
$('demo-next').onclick = () => { pause(); next(); };
$('demo-restart').onclick = () => { pause(); index=0; render(); };
$('demo-play').onclick = () => {
  if (timer) return pause();
  play();
};
function play() {
  layer.classList.add('demo-playing');
  $('demo-play').textContent = 'Pause scenario';
  $('demo-play').setAttribute('aria-pressed','true');
  timer = setInterval(next, 4500);
}
$('demo-exit').onclick = close;
document.addEventListener('keydown', event => { if (event.key === 'Escape' && active) close(); });
document.addEventListener('click', event => {
  if (event.target.closest('[data-view]')) close();
  // Keep live mutation controls from changing the real factory while studying a demo.
  if (active && event.target.closest('[data-action],#new-order')) {
    event.preventDefault(); event.stopImmediatePropagation();
  }
}, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
window.addEventListener('resize', () => { if (active) render(); });
const linkedDemo = new URLSearchParams(location.hash.slice(1)).get('demo');
if (scenarios.some(s => s.id === linkedDemo)) open(linkedDemo, catalog.querySelector('[data-demo="' + linkedDemo + '"]'));
