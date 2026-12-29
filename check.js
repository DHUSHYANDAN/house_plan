// Run: node plan/check.js   -> validates house.js (overlaps, area, sizes, stacking, door reachability)
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['house.js', 'geom.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, f), 'utf8'), ctx);
const H = ctx.window.HOUSE, G = ctx.window.GEOM, B = H.building, P = H.plot, sb = H.setback, fi = G.fi;
let err = 0; const bad = m => { err++; console.log('  X ' + m); };

if (Math.abs(B.x - sb.left) > .01 || P.w - B.x - B.w < sb.right - .01) bad('side setbacks not met');
if (B.y < sb.front - .01) bad('front setback not met');
if (P.d - B.y - B.d < sb.rear - .01) bad('rear setback not met');
const fp = B.w * B.d, open = P.w * P.d - fp;
console.log(`Plot ${fi(P.w)} x ${fi(P.d)} = ${(P.w * P.d).toFixed(1)} sq ft`);
console.log(`Building ${fi(B.w)} x ${fi(B.d)} = ${fp.toFixed(1)} sq ft per floor, ${(fp * H.floors.length).toFixed(1)} total`);
console.log(`Open / future space = ${open.toFixed(1)} sq ft | rear yard ${fi(P.d - B.y - B.d)} deep`);

for (const F of H.floors) {
  const f = F.id, R = H.rooms.filter(r => r.f === f); let sum = 0;
  console.log(`\n${F.name}`);
  R.forEach((r, i) => {
    sum += r.w * r.d;
    if (r.x < -.01 || r.y < -.01 || r.x + r.w > B.w + .01 || r.y + r.d > B.d + .01) bad(`${r.id} outside footprint`);
    R.slice(i + 1).forEach(q => { if (r.x < q.x + q.w - .01 && q.x < r.x + r.w - .01 && r.y < q.y + q.d - .01 && q.y < r.y + r.d - .01) bad(`overlap ${r.id} / ${q.id}`); });
    const c = G.clear(H, r);
    console.log(`  ${r.n.padEnd(24)} ${(fi(c.w) + ' x ' + fi(c.d)).padEnd(15)} ${c.a.toFixed(0).padStart(4)} sq ft clear`);
    const mn = H.minClear[r.t];
    if (mn && (Math.min(c.w, c.d) < mn[0] - .01 || Math.max(c.w, c.d) < mn[1] - .01)) bad(`${r.id} smaller than min ${mn}`);
  });
  if (Math.abs(sum - fp) > 0.5) bad(`rooms cover ${sum.toFixed(1)} but footprint is ${fp.toFixed(1)} (gap)`);
  const segs = G.walls(H, f), adj = {};
  H.openings.filter(o => o.f === f).forEach(o => {
    const on = segs.filter(s => s.o === o.o && Math.abs(s.c - o.at) < .01 && s.a >= o.a - .01 && s.b <= o.b + .01);
    if (Math.abs(on.reduce((t, s) => t + s.b - s.a, 0) - (o.b - o.a)) > .01) bad(`${o.k} ${o.o}@${o.at} ${o.a}-${o.b} not fully on a wall`);
    if (o.k === 'door' || o.k === 'open') on.forEach(s => { const a = s.A ? s.A.id : "OUT", b = s.B ? s.B.id : "OUT"; (adj[a] = adj[a] || new Set()).add(b); (adj[b] = adj[b] || new Set()).add(a); });
  });
  const start = f === 'GF' ? 'OUT' : 'stair', seen = new Set([start]), q = [start];
  while (q.length) (adj[q.shift()] || []).forEach(n => { if (!seen.has(n)) { seen.add(n); q.push(n); } });
  R.filter(r => r.t !== 'shaft' && !seen.has(r.id)).forEach(r => bad(`${r.id} has no door access`));
}
for (const t of ['stair', 'shaft']) if (new Set(H.rooms.filter(r => r.t === t).map(r => [r.x, r.y, r.w, r.d].join())).size !== 1) bad(t + ' not aligned on all floors');
console.log(err ? `\n${err} problem(s)` : '\nOK all checks passed');
process.exit(err ? 1 : 0);
