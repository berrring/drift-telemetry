function buildTelemetry(seed, maxSpd, sectors) {
  const pts = [];
  for (let i = 0; i <= 120; i++) {
    const t = i / 120;
    const cornerWave = Math.sin(t * Math.PI * (5 + seed * 1.4)) * 0.34 + Math.cos(t * Math.PI * 10 + seed) * 0.16;
    const speed = Math.round(Math.max(54, Math.min(maxSpd, maxSpd * (0.68 + cornerWave))));
    const prev = i > 0 ? pts[i - 1].speed : speed;
    const dSpeed = speed - prev;
    const brake = dSpeed < -1.5 ? Math.min(100, Math.round(Math.abs(dSpeed) * 14)) : 0;
    const throttle = brake > 10 ? 0 : Math.min(100, Math.max(18, Math.round(68 + dSpeed * 8)));
    const gear = speed < 72 ? 2 : speed < 112 ? 3 : speed < 156 ? 4 : speed < 204 ? 5 : 6;
    const rpm = Math.round(3600 + ((speed % 46) / 46) * 4900);
    const latG = Number((Math.sin(t * Math.PI * 8 + seed) * 1.36).toFixed(2));
    const lonG = Number((dSpeed * 0.16).toFixed(2));
    const delta = Number((Math.sin(t * Math.PI * 3.5 + seed) * 0.38 - 0.18 * t).toFixed(2));
    pts.push({ i, dist: i * 35, speed, throttle, brake, gear, rpm, latG, lonG, delta });
  }
  return { pts, sectors };
}

export const TRACKS = [
  { id: 'hakone', name: 'HAKONE TOUGE', car: 'RX-7 FD3S · 340 PS', lap: '02:14.821', ref: '02:15.291', data: buildTelemetry(1, 192, [
    ['S1 · HAIRPINS', '00:44.118', '-0.214', 'pb', 'Trail-brake held 14m deeper into T3'],
    ['S2 · TUNNEL SWEEP', '00:47.302', '+0.081', 'slow', 'Slight mid-corner lift on wet seam'],
    ['S3 · DOWNHILL', '00:43.401', '-0.337', 'fast', 'Early 3rd-gear exit traction'],
  ]) },
  { id: 'tsukuba', name: 'TSUKUBA TC2000', car: 'S2000 AP2 · 255 PS', lap: '00:59.442', ref: '00:59.610', data: buildTelemetry(2, 208, [
    ['S1 · DUNLOP', '00:21.104', '-0.118', 'fast', 'Clean curb ride at 118 km/h'],
    ['S2 · HAIRPIN', '00:19.038', '-0.052', 'pb', 'Peak 1.42G lateral load sustained'],
    ['S3 · FINAL CURVE', '00:19.300', '+0.002', 'slow', 'Full throttle 8m after apex'],
  ]) },
  { id: 'suzuka', name: 'SUZUKA WEST', car: 'GT-R R34 · 480 PS', lap: '01:52.194', ref: '01:52.628', data: buildTelemetry(3, 258, [
    ['S1 · ESSES', '00:38.551', '-0.281', 'pb', 'AWD rotation balance optimal'],
    ['S2 · SPOON CURVE', '00:37.243', '+0.036', 'slow', 'Rear temp slightly high on exit'],
    ['S3 · 130R RUN', '00:36.400', '-0.189', 'fast', '258 km/h Vmax before chicane'],
  ]) },
];
