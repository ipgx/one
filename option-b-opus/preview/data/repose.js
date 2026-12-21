// Preview data (Option B, "Repose"), from DF2's computation: decodes repose.json into typed arrays. No dependencies. See CHECK.md.
//   import { loadRepose, heightAt } from './data/repose.js';   const D = await loadRepose();
//   D.fields.base01.data   Float32Array n*n, km of price, mean 0 over land; drawn height = value * D.V (km)
//   rows run south to north, columns west to east; cell (i, j) has its centre at x0 + (i + 0.5) (x1 - x0) / n
const unz = async b64 => new Uint8Array(await new Response(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
const arr = async (b64, T) => { const u = await unz(b64); return new T(u.buffer, 0, u.byteLength / T.BYTES_PER_ELEMENT); };

// a grid is stored as Int8 steps of round(H / q): along each row, and down the first column
async function grid({ i8, ...f }) {
  const d = await arr(i8, Int8Array), n = f.n, q = new Int32Array(n * n), data = new Float32Array(n * n);
  for (let k = 0; k < n * n; k++) q[k] = d[k] + (k % n ? q[k - 1] : k ? q[k - n] : f.first);
  for (let k = 0; k < n * n; k++) data[k] = q[k] * f.q;
  return { ...f, data };
}

export async function loadRepose(url = new URL('repose.json', import.meta.url)) {
  const r = await fetch(url); if (!r.ok) throw new Error(`repose.json: ${r.status}`);
  const D = await r.json();
  for (const k of Object.keys(D.fields)) D.fields[k] = await grid(D.fields[k]);
  D.tile.base01 = await grid(D.tile.base01);
  D.mask.data = await arr(D.mask.u8, Uint8Array);
  D.labels.heldData = await arr(D.labels.held, Uint16Array);
  D.labels.movedData = await arr(D.labels.moved, Uint16Array);
  const xy = await arr(D.beads.i16, Int16Array), pl = await arr(D.beads.u16, Uint16Array), n = D.beads.n;
  D.beads.x = new Float32Array(n); D.beads.y = new Float32Array(n); D.beads.place = pl;
  for (let q = 0; q < n; q++) { D.beads.x[q] = D.beads.origin[0] + xy[2 * q] / 1000; D.beads.y[q] = D.beads.origin[1] + xy[2 * q + 1] / 1000; }
  const R = D.work.rings, lens = await arr(R.u16, Uint16Array), uv = await arr(R.i16, Int16Array), [ax, bx, ay, by] = R.affine, rings = [];
  for (let o = 0, k = 0; k < lens.length; k++) { const ring = new Float32Array(2 * lens[k]); for (let p = 0; p < lens[k]; p++, o++) { ring[2 * p] = ax + bx * uv[2 * o]; ring[2 * p + 1] = ay + by * uv[2 * o + 1]; } rings.push(ring); }
  D.work.rings = rings; D.work.holes = R.holes;   // rings: [x0, y0, x1, y1, ...] km; holes: indices of rings that are courtyards
  return D;
}

// bilinear value of a decoded grid at (x, y) km over box {x0, x1, y0, y1}
export function heightAt(f, box, x, y) {
  const n = f.n, d = f.data, fx = Math.min(n - 1, Math.max(0, (x - box.x0) / (box.x1 - box.x0) * n - 0.5)), fy = Math.min(n - 1, Math.max(0, (y - box.y0) / (box.y1 - box.y0) * n - 0.5));
  const i = Math.min(n - 2, Math.floor(fx)), j = Math.min(n - 2, Math.floor(fy)), u = fx - i, v = fy - j;
  return (d[j * n + i] * (1 - u) + d[j * n + i + 1] * u) * (1 - v) + (d[(j + 1) * n + i] * (1 - u) + d[(j + 1) * n + i + 1] * u) * v;
}
