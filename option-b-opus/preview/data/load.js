// Preview data (Option B, "Repose"): decodes land.json and world.json into typed arrays. No dependencies. See CHECK.md.
//   import { loadData, heightAt } from '../data/load.js';
//   const { land, world } = await loadData();
//   land.fields.base2.data   Float32Array n*n, km of price, mean 0 over land; drawn height = value * land.vertical (km)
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

export async function decodeLand(L) {
  const fields = {}, tileFields = {};
  for (const [k, f] of Object.entries(L.fields)) fields[k] = await grid(f);
  for (const [k, f] of Object.entries(L.tile.fields)) tileFields[k] = await grid(f);
  const { u8, ...mask } = L.mask, { u16, ...label } = L.label;
  return { ...L, mask: { ...mask, data: await arr(u8, Uint8Array) }, label: { ...label, data: await arr(u16, Uint16Array) }, fields, tile: { ...L.tile, fields: tileFields } };
}

export async function decodeWorld(W) {
  const { i16, u16, ...beads } = W.beads, b = await arr(i16, Int16Array), heldPlace = await arr(u16, Uint16Array);
  const x = new Float32Array(heldPlace.length), y = new Float32Array(heldPlace.length);
  for (let q = 0; q < heldPlace.length; q++) { x[q] = beads.origin[0] + b[2 * q] / 1000; y[q] = beads.origin[1] + b[2 * q + 1] / 1000; }
  const R = W.work.rings, lens = await arr(R.u16, Uint16Array), uv = await arr(R.i16, Int16Array), [ax, bx, ay, by] = R.affine, rings = [];
  for (let o = 0, r = 0; r < lens.length; r++) { const ring = new Float32Array(2 * lens[r]); for (let p = 0; p < lens[r]; p++, o++) { ring[2 * p] = ax + bx * uv[2 * o]; ring[2 * p + 1] = ay + by * uv[2 * o + 1]; } rings.push(ring); }
  return { ...W, beads: { ...beads, x, y, heldPlace }, work: { ...W.work, rings, holes: R.holes } }; // rings: Float32Array [x0, y0, x1, y1, ...] km; holes: ring indices that are courtyards
}

export async function loadData(base = new URL('.', import.meta.url)) {
  const get = f => fetch(new URL(f, base)).then(r => { if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.json(); });
  const [L, W] = await Promise.all([get('land.json'), get('world.json')]);
  return { land: await decodeLand(L), world: await decodeWorld(W) };
}

// bilinear value of a decoded grid at (x, y) km; box is land.box for land.fields, land.tile.box for land.tile.fields
export function heightAt(f, box, x, y) {
  const n = f.n, d = f.data, fx = Math.min(n - 1, Math.max(0, (x - box.x0) / (box.x1 - box.x0) * n - 0.5)), fy = Math.min(n - 1, Math.max(0, (y - box.y0) / (box.y1 - box.y0) * n - 0.5));
  const i = Math.min(n - 2, Math.floor(fx)), j = Math.min(n - 2, Math.floor(fy)), u = fx - i, v = fy - j;
  return (d[j * n + i] * (1 - u) + d[j * n + i + 1] * u) * (1 - v) + (d[(j + 1) * n + i] * (1 - u) + d[(j + 1) * n + i + 1] * u) * v;
}
