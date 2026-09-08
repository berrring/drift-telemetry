import { drawPlot } from './plot.js';
import { TRACKS } from './tracks.js';

let current = TRACKS[0];
let idx = 40;
const trackBtns = document.getElementById('trackBtns');
const chart = document.getElementById('chart');
const scrub = document.getElementById('scrub');

function render() {
  const pt = current.data.pts[idx];
  document.getElementById('kpis').innerHTML = [
    ['BEST LAP', current.lap, current.car],
    ['SPEED / RPM', `${pt.speed} km/h`, `${pt.rpm} RPM`],
    ['LATERAL G', `${pt.latG > 0 ? '+' : ''}${pt.latG} G`, Math.abs(pt.latG) > 1.0 ? 'High slip angle' : 'Balanced grip'],
  ].map(([l, v, s]) => `<div class="card"><div class="label">${l}</div><div class="kpi-val">${v}</div><div class="sub">${s}</div></div>`).join('');
  document.getElementById('distLbl').textContent = `${pt.dist} m`;
  const d = document.getElementById('deltaLbl');
  d.textContent = `${pt.delta > 0 ? '+' : ''}${pt.delta}s`;
  d.className = `label mono ${pt.delta <= 0 ? 'good' : 'bad'}`;
  document.getElementById('sectors').innerHTML = current.data.sectors
    .map(([name, time, delta]) => `<div class="sector-box"><div class="label">${name}</div><div class="mono" style="font-size:20px;margin:4px 0">${time}</div><div class="mono ${delta.startsWith('-') ? 'good' : 'bad'}">${delta}</div></div>`).join('');
  drawPlot(chart, current, idx);
  trackBtns.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.id === current.id));
}

TRACKS.forEach((t) => {
  const b = document.createElement('button'); b.className = 'btn'; b.dataset.id = t.id; b.textContent = t.name;
  b.onclick = () => { current = t; render(); };
  trackBtns.append(b);
});
scrub.oninput = (e) => { idx = Number(e.target.value); render(); };
chart.addEventListener('pointermove', (e) => {
  if (!e.buttons) return;
  const r = chart.getBoundingClientRect();
  idx = Math.max(0, Math.min(100, Math.round(((e.clientX - r.left) / r.width) * 100)));
  scrub.value = idx; render();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { idx = Math.min(100, idx + 2); scrub.value = idx; render(); }
  else if (e.key === 'ArrowLeft') { idx = Math.max(0, idx - 2); scrub.value = idx; render(); }
});
render();
