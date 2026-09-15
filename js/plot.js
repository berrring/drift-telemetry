export function drawTrace(canvas, track, cursorIdx) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const pts = track.data.pts;
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = '#1E232C'; ctx.lineWidth = 1;
  for (let g = 1; g <= 4; g++) {
    const y = (h / 5) * g;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  for (let x = 0; x <= 6; x++) {
    const px = (w / 6) * x;
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, h); ctx.stroke();
  }

  // Highlight braking zones
  for (let i = 0; i < pts.length; i++) {
    if (pts[i].brake > 20) {
      ctx.fillStyle = 'rgba(225,6,0,0.12)';
      ctx.fillRect((i / 120) * w, 0, w / 120 + 1, h);
    }
  }

  const plot = (fn, color, lw = 1.8) => {
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.beginPath();
    pts.forEach((p, i) => {
      const x = (i / 120) * w;
      const y = h - 18 - fn(p) * (h - 36);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  };

  plot((p) => p.throttle / 100, '#00D26A', 1.4);
  plot((p) => p.brake / 100, '#E10600', 1.4);
  plot((p) => p.rpm / 9000, '#FFD100', 1.2);
  plot((p) => p.speed / 270, '#FFFFFF', 2.4);

  const cx = (cursorIdx / 120) * w;
  ctx.strokeStyle = '#E10600'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  const py = h - 18 - (pts[cursorIdx].speed / 270) * (h - 36);
  ctx.beginPath(); ctx.arc(cx, py, 4.5, 0, Math.PI * 2); ctx.fill();
}

export function drawGG(canvas, pt, pts, cursorIdx) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const cx = w / 2, cy = h / 2;
  const r = Math.min(w, h) * 0.42;
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = '#252B36'; ctx.lineWidth = 1;
  [0.33, 0.66, 1.0].forEach((k) => {
    ctx.beginPath(); ctx.arc(cx, cy, r * k, 0, Math.PI * 2); ctx.stroke();
  });
  ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();

  // Trail
  ctx.strokeStyle = 'rgba(255,209,0,0.45)'; ctx.lineWidth = 1.5; ctx.beginPath();
  const start = Math.max(0, cursorIdx - 18);
  for (let i = start; i <= cursorIdx; i++) {
    const px = cx + (pts[i].latG / 1.6) * r;
    const py = cy - (pts[i].lonG / 1.6) * r;
    if (i === start) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  const x = cx + Math.max(-1, Math.min(1, pt.latG / 1.6)) * r;
  const y = cy - Math.max(-1, Math.min(1, pt.lonG / 1.6)) * r;
  ctx.fillStyle = Math.abs(pt.latG) > 1.05 ? '#E10600' : '#00D26A';
  ctx.beginPath(); ctx.arc(x, y, 6.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8E96A4'; ctx.font = '10px monospace';
  ctx.fillText('BRAKE', cx - 16, cy - r - 6);
  ctx.fillText('ACCEL', cx - 16, cy + r + 14);
}
