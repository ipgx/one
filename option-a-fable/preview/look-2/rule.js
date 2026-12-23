// The concept's rule, copied out of _scratch/concept-mathematician/world.mjs (grow) and _scratch/research-4/direct.mjs (skyline),
// because those files import Node. The arithmetic is unchanged. check.mjs holds it against preview/data/body.json.
// Used by worker.js (the page) and check.mjs (Node). No DOM, no imports.

export function makeRule(body) {
  const X = body.X, Y = body.Y, A = Int32Array.from(body.A), B = Int32Array.from(body.B), V = X.length, E = A.length, R = body.rule;
  const L = Float64Array.from(A, (a, e) => Math.hypot(X[a] - X[B[e]], Y[a] - Y[B[e]]));
  const foods = body.foods, mass = body.mass, K = foods.length;

  // every pair of places is a separate demand, with gravity weights that sum to 1
  const pairs = [], Wm = Array.from({ length: K }, () => new Float64Array(K)); let wsum = 0;
  for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) { const d = Math.hypot(X[foods[a]] - X[foods[b]], Y[foods[a]] - Y[foods[b]]); const wt = mass[a] * mass[b] / Math.pow(d, R.gravity_beta); pairs.push([a, b, wt]); wsum += wt; }
  for (const p of pairs) { p[2] /= wsum; Wm[p[0]][p[1]] = Wm[p[1]][p[0]] = p[2]; }

  // exact solver: envelope Cholesky of the grounded Laplacian, nodes in their own order, the last node is the ground
  const n = V - 1, first = new Int32Array(n).map((_, i) => i);
  for (let e = 0; e < E; e++) { const a = A[e], b = B[e]; if (a < n && b < n) { if (a > b) { if (b < first[a]) first[a] = b; } else if (a < first[b]) first[b] = a; } }
  const off = new Int32Array(n + 1); for (let i = 0; i < n; i++) off[i + 1] = off[i] + (i - first[i] + 1);
  const Lf = new Float64Array(off[n]), y = new Float64Array(n);
  function factor(c) {
    Lf.fill(0);
    for (let e = 0; e < E; e++) { let a = A[e], b = B[e]; if (a === b) continue; const w = c[e]; if (a < n) Lf[off[a] + a - first[a]] += w; if (b < n) Lf[off[b] + b - first[b]] += w; if (a < n && b < n) { if (a < b) { const t = a; a = b; b = t; } Lf[off[a] + b - first[a]] -= w; } }
    for (let i = 0; i < n; i++) {
      const fi = first[i], oi = off[i] - fi; let d = Lf[oi + i];
      for (let j = fi; j < i; j++) { const fj = first[j], oj = off[j] - fj; let s = Lf[oi + j]; for (let k = fi > fj ? fi : fj; k < j; k++) s -= Lf[oi + k] * Lf[oj + k]; s /= Lf[oj + j]; Lf[oi + j] = s; d -= s * s; }
      if (!(d > 0)) throw new Error('not positive definite at row ' + i);
      Lf[oi + i] = Math.sqrt(d);
    }
  }
  function unit(node, x) {   // pressure everywhere for one unit entering at node and leaving at the ground
    y.fill(0);
    for (let i = node; i < n; i++) { const fi = first[i], oi = off[i] - fi; let s = i === node ? 1 : 0; for (let k = fi > node ? fi : node; k < i; k++) s -= Lf[oi + k] * y[k]; y[i] = s / Lf[oi + i]; }
    for (let i = n - 1; i >= 0; i--) { const fi = first[i], oi = off[i] - fi, v = y[i] / Lf[oi + i]; x[i] = v; for (let k = fi; k < i; k++) y[k] -= Lf[oi + k] * v; }
    x[n] = 0;
  }

  const c = new Float64Array(E), S = new Float64Array(E), U = Array.from({ length: K }, () => new Float64Array(E));
  const newBody = D => ({ D: Float64Array.from(D), P: Array.from({ length: K }, () => new Float64Array(V)) });
  // the pressures of a body as it stands: one factor, one solve for each place
  function solve(b) { for (let e = 0; e < E; e++) c[e] = b.D[e] / L[e]; factor(c); for (let k = 0; k < K; k++) unit(foods[k], b.P[k]); }
  function currents(b) {
    const D = b.D;
    for (let k = 0; k < K; k++) { const u = U[k], x = b.P[k]; for (let e = 0; e < E; e++) u[e] = D[e] / L[e] * (x[A[e]] - x[B[e]]); }
    S.fill(0);
    for (const [a, bb, wt] of pairs) { if (wt < 1e-7) continue; const ua = U[a], ub = U[bb]; for (let e = 0; e < E; e++) { const q = ua[e] - ub[e]; S[e] += wt * q * q; } }
    return S;
  }
  function grow(b) {
    const D = b.D, mu = R.mu, I2 = R.strength * R.strength, cap = R.ceiling, dt = R.dt;
    currents(b);
    for (let e = 0; e < E; e++) { const xm = Math.pow(I2 * S[e], mu / 2), f = xm / (1 + xm / cap); D[e] = Math.max(R.floor, (D[e] + dt * f) / (1 + dt)); }
  }
  // where it hangs: the pressure that carries the trips bound for one place, zero at that place, in km before the ceiling
  function heights(b, dest = 0) {
    const h = new Float32Array(V), xd = b.P[dest];
    for (let k = 0; k < K; k++) if (k !== dest) { const wt = Wm[k][dest], xk = b.P[k]; for (let v = 0; v < V; v++) h[v] += wt * (xk[v] - xd[v]); }
    const o = h[foods[dest]]; for (let v = 0; v < V; v++) h[v] = (h[v] - o) * body.zs;
    return h;
  }
  const touch = (b, tubes) => { for (const e of tubes) b.D[e] = touched(R, b.D[e]); };
  const flow = b => Float32Array.from(currents(b), Math.sqrt);
  return { V, E, K, L, newBody, solve, grow, heights, flow, touch, tubesNear: (ax, ay, bx, by) => tubesNear(body, ax, ay, bx, by) };
}

// A little tissue even on an empty path, so the rule can take it away (red team W5).
export const touched = (rule, d) => Math.min(rule.stroke_top, rule.stroke_times * d + 0.02);

// the hand's reach: every tube whose midpoint lies within 3 km of one piece of the path
export function tubesNear(body, ax, ay, bx, by, out = []) {
  const { X, Y, A, B } = body, vx = bx - ax, vy = by - ay, vv = vx * vx + vy * vy || 1, r2 = body.rule.stroke_within_km ** 2;
  for (let e = 0; e < A.length; e++) { const mx = (X[A[e]] + X[B[e]]) / 2, my = (Y[A[e]] + Y[B[e]]) / 2, t = Math.max(0, Math.min(1, ((mx - ax) * vx + (my - ay) * vy) / vv)), dx = mx - ax - t * vx, dy = my - ay - t * vy; if (dx * dx + dy * dy < r2) out.push(e); }
  return out;
}

// what the page draws from: the fourth root of conductivity (1 = a tube 1.5 km in radius)
export const radii = D => Float32Array.from(D, d => Math.sqrt(Math.sqrt(d)));
export const ceiling = h => 200 * (1 - Math.exp(-Math.max(h, 0) / 200));
