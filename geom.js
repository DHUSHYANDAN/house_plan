// Shared geometry: wall segments + clear room sizes. Used by index.html and check.js.
(function (g) {
  const E = 1e-3;
  const fi = v => { const t = Math.round(v * 12); return Math.floor(t / 12) + "'" + (t % 12) + '"'; };
  const roomAt = (H, f, x, y) => H.rooms.find(r => r.f === f && x > r.x + E && x < r.x + r.w - E && y > r.y + E && y < r.y + r.d - E);
  const cache = {};

  // Every room edge becomes a wall segment. Boundary walls sit inside the footprint; shared walls are centred.
  function walls(H, f) {
    const key = f + JSON.stringify(H.rooms.length) + JSON.stringify(H.openings.length);
    if (cache[key] && cache[key].H === H) return cache[key].s;
    const W = H.wall, R = H.rooms.filter(r => r.f === f), O = H.openings.filter(o => o.f === f), L = {};
    const add = (o, c, a, b) => { const k = o + '|' + c.toFixed(3); (L[k] = L[k] || []).push([a, b]); };
    R.forEach(r => { add('h', r.y, r.x, r.x + r.w); add('h', r.y + r.d, r.x, r.x + r.w); add('v', r.x, r.y, r.y + r.d); add('v', r.x + r.w, r.y, r.y + r.d); });
    const out = [];
    for (const k in L) {
      const [o, cs] = k.split('|'), c = +cs;
      const os = O.filter(p => p.o === o && Math.abs(p.at - c) < 0.01);
      const pts = [...new Set([...L[k].flat(), ...os.flatMap(p => [p.a, p.b])].map(v => +v.toFixed(3)))].sort((a, b) => a - b);
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], m = (a + b) / 2;
        if (b - a < E || !L[k].some(([p, q]) => m > p - E && m < q + E)) continue;
        const A = o === 'h' ? roomAt(H, f, m, c - 0.05) : roomAt(H, f, c - 0.05, m);
        const B = o === 'h' ? roomAt(H, f, m, c + 0.05) : roomAt(H, f, c + 0.05, m);
        if (!A && !B) continue;
        const bnd = !A || !B, ext = bnd || A.out || B.out, t = ext ? W.ext : W.int;
        const off = bnd ? (A ? -t / 2 : t / 2) : 0;
        const op = os.find(p => m > p.a && m < p.b);
        out.push({ o, c, a, b, t, off, cc: c + off, k: op ? op.k : 'wall', op, A, B });
      }
    }
    cache[key] = { H, s: out };
    return out;
  }

  function sideT(H, f, o, c, a, b) {
    let m = 0;
    walls(H, f).forEach(s => {
      if (s.o === o && Math.abs(s.c - c) < 0.01 && s.b > a + E && s.a < b - E && s.k !== 'open' && s.k !== 'rail')
        m = Math.max(m, s.off ? s.t : s.t / 2);
    });
    return m;
  }
  function clearBox(H, r) {
    return {
      x1: r.x + sideT(H, r.f, 'v', r.x, r.y, r.y + r.d), x2: r.x + r.w - sideT(H, r.f, 'v', r.x + r.w, r.y, r.y + r.d),
      y1: r.y + sideT(H, r.f, 'h', r.y, r.x, r.x + r.w), y2: r.y + r.d - sideT(H, r.f, 'h', r.y + r.d, r.x, r.x + r.w)
    };
  }
  function clear(H, r) { const b = clearBox(H, r), w = b.x2 - b.x1, d = b.y2 - b.y1; return { w, d, a: w * d }; }

  g.GEOM = { fi, roomAt, walls, clearBox, clear };
})(typeof window !== 'undefined' ? window : globalThis);
