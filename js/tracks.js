function genLap(seed, maxSpd, sectors) {
  const pts = [];
  for (let i = 0; i <= 100; i++) {
    const t = i / 100;
    const wave = Math.sin(t * Math.PI * (6 + seed)) * 0.28 + Math.cos(t * Math.PI * 11 + seed) * 0.14;
    const speed = Math.round(Math.max(58, Math.min(maxSpd, maxSpd * (0.68 + wave))));
    const rpm = Math.round(3200 + ((speed % 52) / 52) * 5100);
    const latG = Number((Math.sin(t * Math.PI * 9 + seed) * 1.38).toFixed(2));
    const delta = Number((Math.sin(t * Math.PI * 4 + seed) * 0.42 - 0.14 * t).toFixed(2));
    pts.push({ i, dist: i * 40, speed, rpm, latG, delta });
  }
  return { pts, sectors };
}

export const TRACKS = [
  { id: 'hakone', name: 'Hakone Touge', lap: '02:14.82', car: 'RX-7 FD3S', data: genLap(1, 188, [['S1 Hairpins','00:44.12','-0.21s'],['S2 Tunnel Sweep','00:47.30','+0.08s'],['S3 Downhill','00:43.40','-0.34s']]) },
  { id: 'tsukuba', name: 'Tsukuba TC2000', lap: '00:59.44', car: 'S2000 AP2', data: genLap(2, 206, [['S1 Dunlop','00:21.10','-0.12s'],['S2 Hairpin','00:19.04','-0.05s'],['S3 Final Curve','00:19.30','+0.11s']]) },
  { id: 'suzuka', name: 'Suzuka West', lap: '01:52.19', car: 'GT-R R34', data: genLap(3, 254, [['S1 Esses','00:38.55','-0.28s'],['S2 Spoon Curve','00:37.24','+0.04s'],['S3 130R Run','00:36.40','-0.19s']]) },
];
