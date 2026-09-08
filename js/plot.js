export function drawPlot(canvas, track, cursorIdx) {
  const ctx = canvas.getContext('2d'); const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  for (let g = 1; g <= 4; g++) { const y = (h / 5) * g; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

  const pts = track.data.pts;
  for (let i = 1; i < pts.length; i++) {
    if (pts[i].speed - pts[i - 1].speed < -10) {
      ctx.fillStyle = 'rgba(255,79,163,0.12)';
      ctx.fillRect(((i - 1) / 100) * w, 0, (1 / 100) * w + 2, h);
    }
  }

  const drawLine = (fn, color, width = 2) => {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
    pts.forEach((p, i) => {
      const x = (i / 100) * w; const y = h - 18 - fn(p) * (h - 38);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  };
  drawLine((p) => p.speed / 270, '#38e0ff', 2.4);
  drawLine((p) => p.rpm / 9000, '#ff4fa3', 1.6);
  drawLine((p) => (p.latG + 1.5) / 3, '#32ff9f', 1.4);

  const legend = [['SPEED','#38e0ff'],['RPM','#ff4fa3'],['LAT G','#32ff9f'],['BRAKE ZONE','rgba(255,79,163,0.5)']];
  ctx.font = '11px monospace'; let lx = 14;
  legend.forEach(([txt, col]) => { ctx.fillStyle = col; ctx.fillRect(lx, 12, 10, 4); ctx.fillStyle = '#d6e4ff'; ctx.fillText(txt, lx + 14, 18); lx += 96; });

  const cx = (cursorIdx / 100) * w;
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.setLineDash([4,4]);
  ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke(); ctx.setLineDash([]);
}
