export function drawPlot(canvas, track, cursorIdx) {
  const ctx = canvas.getContext('2d'); const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  for (let g = 1; g <= 4; g++) { const y = (h / 5) * g; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

  const drawLine = (fn, color, width = 2) => {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
    track.data.pts.forEach((p, i) => {
      const x = (i / 100) * w; const y = h - 18 - fn(p) * (h - 36);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  };
  drawLine((p) => p.speed / 270, '#38e0ff', 2.4);
  drawLine((p) => p.rpm / 9000, '#ff4fa3', 1.6);
  drawLine((p) => (p.latG + 1.5) / 3, '#32ff9f', 1.4);

  const cx = (cursorIdx / 100) * w;
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.setLineDash([4,4]);
  ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke(); ctx.setLineDash([]);
}
