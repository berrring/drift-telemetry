import { drawGG, drawTrace } from './plot.js';
import { TRACKS } from './tracks.js';

let current = TRACKS[0];
let idx = 44;
let playing = null;

const tabs = document.getElementById('trackTabs');
const trace = document.getElementById('traceCanvas');
const gg = document.getElementById('ggCanvas');
const scrub = document.getElementById('scrub');
const playBtn = document.getElementById('playBtn');

function render() {
  const pt = current.data.pts[idx];
  const deltaStr = `${pt.delta > 0 ? '+' : ''}${pt.delta.toFixed(2)}s`;
  document.getElementById('kpiStrip').innerHTML = [
    ['BEST LAP / REF', current.lap, `vs ${current.ref}`],
    ['DELTA TO REF', deltaStr, pt.delta <= 0 ? 'Faster than ref' : 'Losing time'],
    ['SPEED / RPM', `${pt.speed} KM/H`, `${pt.rpm.toLocaleString()} RPM · ${current.car}`],
    ['TOTAL G LOAD', `${Math.hypot(pt.latG, pt.lonG).toFixed(2)} G`, `Lat ${pt.latG}G · Lon ${pt.lonG}G`],
  ].map(([l, v, s]) => `<div class="kpi"><span class="kpi-label">${l}</span><span class="kpi-val">${v}</span><span class="kpi-sub">${s}</span></div>`).join('');

  document.getElementById('distLbl').textContent = `${pt.dist.toLocaleString()} m`;
  document.getElementById('thrBar').style.width = `${pt.throttle}%`;
  document.getElementById('thrVal').textContent = `${pt.throttle}%`;
  document.getElementById('brkBar').style.width = `${pt.brake}%`;
  document.getElementById('brkVal').textContent = `${pt.brake}%`;
  document.getElementById('gearVal').textContent = String(pt.gear);
  document.getElementById('slipLbl').textContent = Math.abs(pt.latG) > 1.05 ? 'HIGH SLIP' : 'GRIP OPTIMAL';

  document.getElementById('sectors').innerHTML = current.data.sectors.map(([n, t, d, cls, note]) => `
    <div class="sector ${cls}">
      <div class="sector-name">${n}</div>
      <div class="sector-time">${t}</div>
      <div class="sector-delta ${cls}">${d}s</div>
      <div class="sector-note">${note}</div>
    </div>
  `).join('');

  drawTrace(trace, current, idx);
  drawGG(gg, pt, current.data.pts, idx);
  tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.id === current.id));
}

TRACKS.forEach((t) => {
  const b = document.createElement('button'); b.className = 'tab-btn'; b.dataset.id = t.id; b.textContent = t.name;
  b.onclick = () => { current = t; render(); };
  tabs.append(b);
});

scrub.oninput = (e) => { idx = Number(e.target.value); render(); };
trace.addEventListener('pointermove', (e) => {
  if (!e.buttons) return;
  const r = trace.getBoundingClientRect();
  idx = Math.max(0, Math.min(120, Math.round(((e.clientX - r.left) / r.width) * 120)));
  scrub.value = idx; render();
});
playBtn.onclick = () => {
  if (playing) { clearInterval(playing); playing = null; playBtn.textContent = '▶ PLAY'; return; }
  playBtn.textContent = '❚❚ PAUSE';
  playing = setInterval(() => { idx = (idx + 1) % 121; scrub.value = idx; render(); }, 90);
};
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { idx = Math.min(120, idx + 2); scrub.value = idx; render(); }
  else if (e.key === 'ArrowLeft') { idx = Math.max(0, idx - 2); scrub.value = idx; render(); }
});
render();
