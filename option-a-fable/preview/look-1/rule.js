// The concept's rule, run live for this sketch, for the body and its twin. Runs as a worker; under Node it only exports.
// skyline(): _scratch/research-4/direct.mjs, unchanged. step(): grow() of _scratch/concept-mathematician/world.mjs, unchanged
// (exponent, strength, ceiling and dt come from preview/data/body.json). hang(): toFood() of _scratch/director/export.mjs.

function skyline(g, order) {   // envelope Cholesky of the grounded Laplacian; the last node of `order` is the ground
  const n = g.V - 1, rank = new Int32Array(g.V); order.forEach((v, i) => rank[v] = i);
  const first = new Int32Array(n).map((_, i) => i);
  for (let e = 0; e < g.E; e++) { const a = rank[g.A[e]], b = rank[g.B[e]]; if (a < n && b < n) { if (a > b) { if (b < first[a]) first[a] = b; } else if (a < first[b]) first[b] = a; } }
  const off = new Int32Array(n + 1); for (let i = 0; i < n; i++) off[i + 1] = off[i] + (i - first[i] + 1);
  const Lf = new Float64Array(off[n]), y = new Float64Array(n);
  const at = (i, j) => off[i] + (j - first[i]);
  return {
    factor(c) {   // c[e] = D[e] / L[e]
      Lf.fill(0);
      for (let e = 0; e < g.E; e++) { let a = rank[g.A[e]], b = rank[g.B[e]]; if (a === b) continue; const w = c[e]; if (a < n) Lf[at(a, a)] += w; if (b < n) Lf[at(b, b)] += w; if (a < n && b < n) { if (a < b) { const t = a; a = b; b = t; } Lf[at(a, b)] -= w; } }
      for (let i = 0; i < n; i++) {
        const fi = first[i], oi = off[i] - fi; let d = Lf[oi + i];
        for (let j = fi; j < i; j++) { const fj = first[j], oj = off[j] - fj; let s = Lf[oi + j]; for (let k = fi > fj ? fi : fj; k < j; k++) s -= Lf[oi + k] * Lf[oj + k]; s /= Lf[oj + j]; Lf[oi + j] = s; d -= s * s; }
        if (!(d > 0)) throw new Error('not positive definite at row ' + i);
        Lf[oi + i] = Math.sqrt(d);
      }
    },
    solve(b, x) {   // b, x by node; x[ground] = 0
      for (let i = 0; i < n; i++) { const fi = first[i], oi = off[i] - fi; let s = b[order[i]]; for (let k = fi; k < i; k++) s -= Lf[oi + k] * y[k]; y[i] = s / Lf[oi + i]; }
      for (let i = n - 1; i >= 0; i--) { const fi = first[i], oi = off[i] - fi, v = y[i] / Lf[oi + i]; x[order[i]] = v; for (let k = fi; k < i; k++) y[k] -= Lf[oi + k] * v; }
      x[order[n]] = 0;
    },
  };
}
const mulberry = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

export function makeWorld(B) {   // B: the mesh, places and rule numbers of body.json
  const V = B.X.length, E = B.A.length, R = B.rule, K = B.foods.length;
  const g = { V, E, A: Int32Array.from(B.A), B: Int32Array.from(B.B), L: Float64Array.from(B.A, (a, e) => Math.hypot(B.X[a] - B.X[B.B[e]], B.Y[a] - B.Y[B.B[e]])) };
  const sk = skyline(g, Array.from({ length: V }, (_, i) => i));
  const W = Array.from({ length: K }, () => new Float64Array(K)); let sum = 0;   // gravity weights of the pairs of places, summing to 1
  for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) sum += W[a][b] = W[b][a] = B.mass[a] * B.mass[b] / Math.hypot(B.X[B.foods[a]] - B.X[B.foods[b]], B.Y[B.foods[a]] - B.Y[B.foods[b]]) ** R.gravity_beta;
  for (const row of W) for (let b = 0; b < K; b++) row[b] /= sum;
  const c = new Float64Array(E), S = new Float64Array(E), rhs = new Float64Array(V), P = Array.from({ length: K }, () => new Float64Array(V));
  return {
    start() { const rnd = mulberry(R.start_seed); return Float64Array.from({ length: E }, () => R.start * (1 - R.start_noise + 2 * R.start_noise * rnd())); },
    solve(D) {   // the pressure at every node for each place: the unknown the rule solves anyway
      for (let e = 0; e < E; e++) c[e] = D[e] / g.L[e];
      sk.factor(c);
      for (let k = 0; k < K; k++) { rhs.fill(0); rhs[B.foods[k]] = 1; sk.solve(rhs, P[k]); }
      S.fill(0);
      for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) { const wt = W[a][b], pa = P[a], pb = P[b]; if (wt < 1e-7) continue;
        for (let e = 0; e < E; e++) { const q = c[e] * (pa[g.A[e]] - pb[g.A[e]] - pa[g.B[e]] + pb[g.B[e]]); S[e] += wt * q * q; } }
      return Float32Array.from(S, Math.sqrt);
    },
    step(D) {
      for (let e = 0; e < E; e++) { const x = Math.pow(R.strength * R.strength * S[e], R.mu / 2); D[e] = Math.max(R.floor, (D[e] + R.dt * x / (1 + x / R.ceiling)) / (1 + R.dt)); }
    },
    hang(d = 0) {   // after solve(D): where every node hangs, km before the ceiling. Zero where the sky comes down (place d).
      const h = new Float32Array(V);
      for (let k = 0; k < K; k++) if (k !== d) { const wt = W[k][d], pk = P[k], pd = P[d]; for (let v = 0; v < V; v++) h[v] += wt * (pk[v] - pd[v]); }
      const o = h[B.foods[d]]; for (let v = 0; v < V; v++) h[v] = (h[v] - o) * B.zs;
      return h;
    },
    touch(D, tubes) { for (const e of tubes) D[e] = Math.min(R.stroke_top, R.stroke_times * D[e] + 0.02); }, // red team W5a
  };
}
export const radius = D => Float32Array.from(D, d => 100 * Math.pow(d, 0.25));   // as body.json stores it

// The worker. One simulation until the first stroke, then two: the body, and the twin that never met the hand.
// After every post the pressures standing in the world are the body's, so a step can follow at once.
if (typeof WorkerGlobalScope !== 'undefined') {
  let w, D, T, flowT, step = 0;
  self.onmessage = ({ data: m }) => {
    if (m.body) {
      w = makeWorld(m.body); D = w.start();
      for (; step < 10; step++) { w.solve(D); w.step(D); }
      const flow = w.solve(D), r = radius(D), H = w.hang(); let dr = 0, dh = 0;
      for (let e = 0; e < r.length; e++) dr = Math.max(dr, Math.abs(r[e] - m.check.rT[e]));
      for (let v = 0; v < H.length; v++) dh = Math.max(dh, Math.abs(H[v] - m.check.HT[v]));
      postMessage({ step, r, rT: r, flow, flowT: flow, H, check: { dr, dh, ok: dr < 0.75 && dh < 0.3 } });
      return;
    } else if (m.tubes) {   // a stroke: the first one forks the twin
      if (!T) { T = D.slice(); flowT = w.solve(T); }
      w.touch(D, m.tubes);
    } else if (m.tick) {   // one step of the body's own clock
      w.step(D);
      if (T) { w.solve(T); w.step(T); flowT = w.solve(T); }
      step++;
    }
    const flow = w.solve(D);
    postMessage({ step, r: radius(D), rT: radius(T || D), flow, flowT: flowT || flow, H: w.hang(), stroke: !!m.tubes });
  };
}
