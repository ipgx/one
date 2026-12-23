// Preview data keeper, Option A, round 2. Writes land.json and body.json beside this file and prints the figures CHECK.md compares.
//   node make.mjs        (about a minute, Node 22)
// Reads ../../data and the concept's own model, unchanged, from ../../_scratch. Writes nothing outside this folder.
// The body part follows _scratch/director/export.mjs line for line (the rehearsed visit the concept's figures come from), and is checked against its output.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildWorld, grow, toKm, live, lenOf, PEAKS, BBOX, LON0, LAT0, KX, KY } from '../../_scratch/concept-mathematician/world.mjs';
import { loadData } from '../../_scratch/concept-mathematician/load.mjs';
import { mulberry } from '../../_scratch/research-4/lib.mjs';

const at = f => fileURLToPath(new URL(f, import.meta.url)), dir = at('../../data');
const assert = (ok, msg) => { if (!ok) throw new Error('CHECK FAILED: ' + msg); };
const say = (what, concept, here) => console.log(`${what} | ${concept} | ${here}`);
const save = (name, o) => { const s = '{\n' + Object.entries(o).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n') + '\n}\n'; fs.writeFileSync(at(name), s); return Buffer.byteLength(s); };
const r2 = v => +v.toFixed(2), r3 = v => +v.toFixed(3);
const dseg = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(px - ax - t * vx, py - ay - t * vy); };
const inRing = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
console.log('what | CONCEPT.md prints | computed here');

// ---------------------------------------------------------------- the land (data/)
const w = loadData(dir, ['counties.js', 'cover.js', 'studies.js', 'plate-kennedy.js', 'plate-schofield.js', 'plate-apopka.js', 'plate-oviedo.js', 'plate-votran.js']);

const MODEL = ['Orange', 'Polk', 'Marion', 'Volusia', 'Brevard', 'Lake', 'Osceola', 'Seminole', 'Sumter', 'Flagler', 'Indian River'];   // world.mjs MODEL_COUNTIES
// the land is the 11 outlines cut to the model's box, as the mesh is (world.mjs keeps a node only inside both)
const boxW = (BBOX[2] - BBOX[0]) * KX, boxH = (BBOX[3] - BBOX[1]) * KY, half = [boxW / 2, boxH / 2], rings = [], counties = []; let whole = 0, area = 0, cells = 0;
const shoelace = p => { let a = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) a += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return Math.abs(a) / 2; };
const clip = ring => { let p = ring; for (const [ax, sgn] of [[0, 1], [0, -1], [1, 1], [1, -1]]) { const lim = half[ax], o = [];   // Sutherland-Hodgman against the four sides of the box
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], ia = sgn * a[ax] <= lim, ib = sgn * b[ax] <= lim; if (ia) o.push(a); if (ia !== ib) { const t = (sgn * lim - a[ax]) / (b[ax] - a[ax]); o.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); } } p = o; } return p; };
for (const name of MODEL) {
  const f = w.COUNTIES.features.find(f => f.properties.name === name); assert(f && f.geometry.type === 'Polygon' && f.geometry.coordinates.length === 1, 'county ' + name);
  const ring = f.geometry.coordinates[0].map(([lon, lat]) => toKm(lon, lat)), cut = clip(ring);
  whole += shoelace(ring); area += shoelace(cut); rings.push(ring); counties.push({ name, ring: cut.flatMap(p => [r2(p[0]), r2(p[1])]) });
}
const onLand = (x, y) => Math.abs(x) <= half[0] && Math.abs(y) <= half[1] && rings.some(r => inRing(x, y, r));
for (let x = 0.5; x < boxW; x++) for (let y = 0.5; y < boxH; y++) if (onLand(x - half[0], y - half[1])) cells++;   // the architect's count (slab.mjs): cells of 1 km from the south-west corner
say('counties of the model', 'eleven', counties.length);
say('land area', '30,237 km2', `${area.toFixed(0)} km2 inside the model's box (${cells} by the architect's count of 1 km cells, where the figure comes from); the 11 outlines whole are ${whole.toFixed(0)} km2`);
say('the box', 'about 210 by 227 km', `${boxW.toFixed(1)} by ${boxH.toFixed(1)} km`);

// roads: every polyline of cover.js, in the mesh's own km, as integers of 10 m (first vertex absolute, then steps)
const roads = [], segs = []; let nLines = 0, nVerts = 0, roadKm = 0, first = null;
for (const r of w.COVER.roads) {
  const lines = [];
  for (const l of r.lines) {
    const o = []; let lon = 0, lat = 0, qx = 0, qy = 0, px, py;
    for (let i = 0; i < l.length; i += 2) {
      lon += l[i]; lat += l[i + 1]; const [x, y] = toKm(lon / 1e4, lat / 1e4);
      if (i) { roadKm += Math.hypot(x - px, y - py); segs.push([px, py, x, y]); } else first ??= [lon / 1e4, lat / 1e4];
      px = x; py = y; const ix = Math.round(x * 100), iy = Math.round(y * 100); o.push(ix - qx, iy - qy); qx = ix; qy = iy;
    }
    lines.push(o); nLines++; nVerts += l.length / 2;
  }
  roads.push({ cls: r.cls, lanes: r.lanes, lines });
}
say('road links in the model network', '25,976', w.COVER.meta.links);
say('road polylines, vertices (BUILD-PLAN)', '6,402 and 38,139', `${nLines} and ${nVerts}`);
say('first road vertex (BUILD-PLAN)', '(-82.2504, 29.4105)', `(${first[0]}, ${first[1]})`);
say('length of road drawn', 'about 16,250 km', roadKm.toFixed(0) + ' km');

// the 32 places: the table the model uses (world.mjs PEAKS), found again from the road density by research-5/peaks.mjs
const found = execFileSync(process.execPath, [at('../../_scratch/research-5/peaks.mjs'), dir], { encoding: 'utf8' }).split('\n').filter(l => /^\d+ \| /.test(l)).map(l => l.split(' | '));
let worst = 0; const NAMES = { 0: 'Orlando', 2: 'Daytona Beach', 3: 'Ocala', 4: 'Kissimmee', 9: 'Melbourne' };   // the only five the concept and the director's scripts name
const places = PEAKS.map(([lat, lon, mass], i) => {
  const [x, y] = toKm(lon, lat), [fx, fy] = toKm(+found[i][2], +found[i][1]); worst = Math.max(worst, Math.hypot(x - fx, y - fy)); assert(+found[i][3] === mass, 'place weight ' + i);
  return { lat, lon, x: r2(x), y: r2(y), mass, county: found[i][4].trim(), name: NAMES[i] ?? null };
});
assert(found.length === 32 && worst < 1, 'places differ from the road-density peaks');
say('places, from road density', '32', `${places.length}; the model's table is within ${worst.toFixed(2)} km of the peaks found again from cover.js, weights equal`);

// the works: place and size from each plate's own header
const P = w.PLATES, size = p => ({ w_km: r2(p.w * p.mPerUnit / 1000), h_km: r2(p.h * p.mPerUnit / 1000) }), centre = p => { const [x, y] = toKm(p.centre[0], p.centre[1]); return { lat: p.centre[1], lon: p.centre[0], x: r2(x), y: r2(y) }; };
const aoi = P.schofield.layers.find(l => l.id === 'aoi').rings[0], site = toKm(...P.votran.meta.site);
const works = [
  { no: '01', name: 'Kennedy Boulevard widening', ...centre(P.kennedy), shape: 'box', ...size(P.kennedy) },
  { no: '02', name: 'Schofield Road corridor model', ...centre(P.schofield), shape: 'ring', d_km: r2(2 * aoi.r * P.schofield.mPerUnit / 1000) },
  { no: '03', name: 'NOWOCATS subarea model review', ...centre(P.apopka), shape: 'box', ...size(P.apopka) },
  { no: '04', name: 'CFRPM v8 draft socioeconomic data QA/QC', ...centre(P.apopka), shape: 'box', ...size(P.apopka) },
  { no: '05', name: 'Oviedo sidewalk master plan', ...centre(P.oviedo), shape: 'box', ...size(P.oviedo) },
  { no: '06', name: 'Transit access checks from GTFS', ...centre(P.votran), shape: 'box', ...size(P.votran), site: [r2(site[0]), r2(site[1])] },
];
say('plate sizes: Kennedy, Schofield ring, Apopka, Oviedo, DeLand', '6.4 by 1.6; 14.5; 25 by 27; 11.5 by 13.2; 9 by 11 km', works.filter(k => k.no !== '04').map(k => k.shape === 'ring' ? k.d_km : `${k.w_km} by ${k.h_km}`).join('; '));
say('Kennedy Boulevard, place', '28.6182 N, 81.3902 W', `${works[0].lat} N, ${-works[0].lon} W`);
say('Apopka zones under review; Oviedo sidewalk segments, gaps', '114; 2,319 and 38', `${P.apopka.meta.reviewZones}; ${P.oviedo.meta.walkSegments} and ${P.oviedo.meta.gapsMissing}`);
say('nearest stops, DeLand and Oviedo', '1.81 and 1.99 miles', `${P.votran.meta.nearestStop.miles} and ${P.oviedo.meta.nearestMiles}`);

// the Kennedy Boulevard plate, whole, for the frame where a work opens: plate units of 2 m, north up from the south-west corner
const KP = P.kennedy, unit = KP.mPerUnit / 1000, [kcx, kcy] = toKm(KP.centre[0], KP.centre[1]), kx0 = kcx - KP.w * unit / 2, ky0 = kcy - KP.h * unit / 2;
const path = id => { const d = KP.layers.find(l => l.id === id).d, out = []; let cur; assert(d.replace(/[Ml]-?\d+ -?\d+|z|h0/g, '') === '', 'path grammar of ' + id);
  for (const m of d.matchAll(/([Ml])(-?\d+) (-?\d+)/g)) { if (m[1] === 'M') out.push(cur = [+m[2], KP.h - m[3]]); else cur.push(+m[2], 0 - m[3]); } return out; };
const kennedy = { x0: r3(kx0), y0: r3(ky0), unit_km: unit, w: KP.w, h: KP.h, buildings: path('figure'), roadways: path('segments'), zones: path('taz'), corridor: path('corridor'),
  breaks: KP.labels.map(l => [l.x, KP.h - l.y, l.text]) };
const abs = ring => { const o = []; let u = 0, v = 0; for (let i = 0; i < ring.length; i += 2) o.push([kx0 + (u += ring[i]) * unit, ky0 + (v += ring[i + 1]) * unit]); return o; };
const offRoad = (list, flip) => { const ds = []; for (const ring of list) for (const [x, y] of abs(ring)) { const yy = flip ? 2 * kcy - y : y; let d = Infinity; for (const [ax, ay, bx, by] of segs) if (Math.abs(ax - x) < 3 && Math.abs(ay - yy) < 3) d = Math.min(d, dseg(x, yy, ax, ay, bx, by)); ds.push(d); } return ds.sort((a, b) => a - b)[ds.length >> 1]; };   // median distance to the nearest model road, km
const off = offRoad(kennedy.corridor, false), offWays = offRoad(kennedy.roadways, false), offFlipped = offRoad(kennedy.roadways, true); assert(off < 0.1 && offWays < 0.1 && offFlipped > 3 * offWays, 'Kennedy plate does not sit on the model roads');
const corrKm = kennedy.corridor.reduce((s, ring) => s + abs(ring).reduce((a, p, i, q) => i ? a + Math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1]) : 0, 0), 0);
say('Kennedy plate', '6.4 by 1.6 km, 3,509 buildings', `${r2(KP.w * unit)} by ${r2(KP.h * unit)} km, ${KP.meta.buildings} buildings in ${kennedy.buildings.length} outlines; its corridor (${(corrKm / 1.609344).toFixed(2)} of the header's ${KP.meta.corridorMiles} miles) lies ${(off * 1000).toFixed(0)} m from the nearest model road, its other roadways ${(offWays * 1000).toFixed(0)} m (medians; ${(offFlipped * 1000).toFixed(0)} m if the plate were upside down)`);

// the studies
const studies = w.STUDIES.map(s => { const [x, y] = toKm(s.lng, s.lat); return { no: s.no, id: s.id, name: s.name, kind: s.kind, county: s.county, size: s.size, status: s.status, date: s.date, lat: s.lat, lon: s.lng, x: r2(x), y: r2(y), trips: s.trips ? s.trips[0] : null, held: !!s.held, on_land: onLand(x, y) }; });
const shown = studies.filter(s => s.trips !== null), shownIn = shown.filter(s => s.on_land), sg = studies.find(s => s.id === 'spring-garden');
say('traffic studies, counties', '26 in 8', `${studies.length} in ${new Set(studies.map(s => s.county)).size}`);
say('studies on the land', '25, and Wylder Parkway outside', `${studies.filter(s => s.on_land).length}; outside: ${studies.filter(s => !s.on_land).map(s => s.name).join(', ')}`);
say('studies that show daily trips', '16, 15 of them on the land (BUILD-PLAN)', `${shown.length}, ${shownIn.length} on the land`);
say('largest and smallest of those on the land', '6,280 and 98 daily trips', `${Math.max(...shownIn.map(s => s.trips))} and ${Math.min(...shownIn.map(s => s.trips))}`);
say('held back; with none', 'nine; one', `${studies.filter(s => s.held).length}; ${studies.filter(s => s.trips === null && !s.held).length}`);
say('Spring Garden', '171 homes near DeLand, a draft', `${sg.size}; ${sg.kind}; ${sg.status}; ${w.STUDIES.find(s => s.id === sg.id).where.split(', ').pop()}`);
say('buildings in the study discs', '8,165', w.STUDIES.reduce((a, s) => a + (s.buildings || 0), 0));
const plain = fs.readFileSync(at('../../plain.html'), 'utf8'), words = ['Parag Gupta, PTP, RSP1', 'Travel demand modeler and transportation planner', '26 study sites in 8 Florida counties', '23 count stations', '21.96%, against 26.64% before validation', 'were carried into 2045 runs for No-Build, Build 1 and Build 2'];
say('words the beats print, in plain.html', 'the name and title; 26 sites in 8 counties; 23 count stations; 26.64% to 21.96%; three runs for 2045', words.map(p => `${plain.includes(p) ? 'found' : 'MISSING'}: "${p}"`).join('; ')); assert(words.every(p => plain.includes(p)), 'a phrase is not in plain.html');

// ---------------------------------------------------------------- the body (the rule, on mesh 64): _scratch/director/export.mjs
for (const n of [48, 80]) { const m = buildWorld(dir, n, { beta: 2 }); say(`mesh ${n}`, n === 48 ? '1,742 nodes, 5,015 tubes, cell 4.5 km' : '4,916 nodes, 14,380 tubes, cell 2.7 km', `${m.g.V} nodes, ${m.g.E} tubes, cell ${m.cell.toFixed(2)} km, ${m.K} places`); }
const N = 64, MUL = 30, RHO = 3, TOP = 0.95, T0 = 10, GAP = 6, SET = 300;
const world = buildWorld(dir, N, { beta: 2 }), { g, MX, MY, foods, mass, M, K, pairs, sk } = world, R = { mu: 4 / 3, cap: 1, I0: 5 };
say('mesh 64', '3,127 nodes, 9,098 tubes, cell 3.3 km', `${g.V} nodes, ${g.E} tubes, cell ${world.cell.toFixed(2)} km, ${K} places`);
const tubesOf = pts => { const s = []; for (let e = 0; e < g.E; e++) for (let i = 1; i < pts.length; i++) if (dseg(MX[e], MY[e], pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]) < RHO) { s.push(e); break; } return s; };
const apply = (D, tubes) => { const o = Float64Array.from(D); for (const e of tubes) o[e] = Math.min(TOP, o[e] * MUL); return o; };
const Pl = k => [g.X[foods[k]], g.Y[foods[k]]], dPl = (i, j) => Math.hypot(Pl(i)[0] - Pl(j)[0], Pl(i)[1] - Pl(j)[1]);
const rnd = mulberry(101), strokes = []; while (strokes.length < 4) { const i = Math.floor(rnd() * 12), j = Math.floor(rnd() * 12); if (i !== j && dPl(i, j) >= 30 && dPl(i, j) <= 110) strokes.push([Pl(i), Pl(j)]); }   // the heretic's joiner 0

const Wm = Array.from({ length: K }, () => new Float64Array(K)); for (const [a, b, wt] of pairs) { Wm[a][b] = wt; Wm[b][a] = wt; }
const bv = new Float64Array(g.V), xv = new Float64Array(g.V);
const solves = D => { const c = Float64Array.from(D, (d, e) => d / g.L[e]); sk.factor(c); const X = []; for (let k = 0; k < K; k++) { bv.fill(0); bv[foods[k]] = 1; sk.solve(bv, xv); X.push(Float64Array.from(xv)); } return X; };
const toFood = (X, d) => { const h = new Float64Array(g.V); for (let k = 0; k < K; k++) if (k !== d) { const wt = Wm[k][d], xk = X[k], xd = X[d]; for (let v = 0; v < g.V; v++) h[v] += wt * (xk[v] - xd[v]); } const o = h[foods[d]]; return h.map(p => p - o); };
const toNode = (D, X, node, wgt = 0.15) => { const c = Float64Array.from(D, (d, e) => d / g.L[e]); sk.factor(c); bv.fill(0); bv[node] = 1; sk.solve(bv, xv); const xh = Float64Array.from(xv), h = new Float64Array(g.V); for (let k = 0; k < K; k++) { const wt = wgt * mass[k] / M, xk = X[k]; for (let v = 0; v < g.V; v++) h[v] += wt * (xk[v] - xh[v]); } const o = h[node]; return h.map(p => p - o); };

const want = [10, 16, 22, 28, 34, 44, 55, 70, 84, 110, 150, SET], T = {}, B = {};
grow(world, { ...R, steps: SET, seed: 1, onStep: (i, D) => { if (want.includes(i + 1)) T[i + 1] = Float64Array.from(D); } });
let D = T[T0], t = T0; for (const s of strokes) { D = apply(D, tubesOf(s)); B[t] = Float64Array.from(D); D = grow(world, { ...R, steps: GAP, D0: D, t0: t }); t += GAP; }
B[t] = Float64Array.from(D);
grow(world, { ...R, steps: SET - t, D0: D, t0: t, onStep: (i, Dn) => { if (want.includes(i + 1)) B[i + 1] = Float64Array.from(Dn); } });

// heights, in km as drawn before the ceiling: one constant, so that the highest place of the set body stands at 50
const XB = {}, XT = {}; for (const s of want) { XB[s] = solves(B[s]); XT[s] = solves(T[s]); }
const H300 = toFood(XB[SET], 0); let top = 0; for (const f of foods) top = Math.max(top, H300[f]); const ZS = 50 / top, press = h => 200 * (1 - Math.exp(-Math.max(h, 0) / 200));
const HB = {}, HT = {}; for (const s of want) { HB[s] = toFood(XB[s], 0).map(h => h * ZS); HT[s] = toFood(XT[s], 0).map(h => h * ZS); }
const ken = world.nearest(works[0].lat, works[0].lon), HK = toNode(B[SET], XB[SET], ken).map(h => h * ZS), HM = toFood(XB[SET], 9).map(h => h * ZS), HTM = toFood(XT[SET], 9).map(h => h * ZS);
const high = a => { let hi = 0; for (const f of foods) hi = Math.max(hi, a[f]); return hi; }, lowest = a => a.reduce((m, h) => Math.min(m, h), Infinity);
for (const a of [...Object.values(HB), ...Object.values(HT), HK, HM, HTM]) assert(lowest(a) > -1e-9, 'a height below the place the sky comes down to');
say('highest place above the low point, steps 10, 34, 55, set: before the ceiling', '23, 45, 48 and 50 km', [10, 34, 55, SET].map(s => high(HB[s]).toFixed(1)).join(', '));
say('the same, as drawn', '22, 40, 43 and 44 km', [10, 34, 55, SET].map(s => press(high(HB[s])).toFixed(1)).join(', '));
say('the same for the untouched twin, as drawn', '(not printed)', [10, 34, 55, SET].map(s => press(high(HT[s])).toFixed(1)).join(', '));
say('highest place as drawn, every step kept: body', '(not printed)', want.map(s => `${s}: ${press(high(HB[s])).toFixed(1)}`).join(', '));
say('highest place as drawn, every step kept: twin', '(not printed)', want.map(s => `${s}: ${press(high(HT[s])).toFixed(1)}`).join(', '));
const line1 = new Set(tubesOf(strokes[0]).flatMap(e => [g.A[e], g.B[e]])); let dAll = 0, dLine = 0, dMost = 0;
for (let v = 0; v < g.V; v++) { const d = press(HB[T0][v]) - press(HT[T0][v]); dAll += d / g.V; dMost = Math.min(dMost, d); if (line1.has(v)) dLine += d / line1.size; }
say('what the first rehearsed line does to the height, in the step it is drawn', '"A welt rises in the sky under the finger"', `the highest place goes from ${press(high(HT[T0])).toFixed(1)} to ${press(high(HB[T0])).toFixed(1)} km; the sheet moves ${dAll.toFixed(1)} km on average, ${dLine.toFixed(1)} km along the line, ${dMost.toFixed(1)} km at most`);

// the figures of the rehearsed visit
const stain = (Dx, U) => { let num = 0, den = 0; for (let e = 0; e < g.E; e++) { const x = Math.sqrt(Dx[e]), y = Math.sqrt(U[e]); num += g.L[e] * Math.abs(x - y); den += g.L[e] * y; } return 100 * num / den; };
const liveSet = Dx => { let mx = 0; for (const d of Dx) mx = Math.max(mx, d); const s = []; for (let e = 0; e < g.E; e++) if (Math.pow(Dx[e] / mx, 0.25) > 0.35) s.push(e); return s; };
const lacks = (a, b) => a.filter(e => !b.some(f => (MX[e] - MX[f]) ** 2 + (MY[e] - MY[f]) ** 2 < 25));
const lb = liveSet(B[SET]), lt = liveSet(T[SET]), own = lacks(lb, lt), ghost = lacks(lt, lb), kmOf = s => s.reduce((a, e) => a + g.L[e], 0);
const energy = D0 => { let E = 0; grow(world, { ...R, steps: 1, D0, t0: SET, onStep: (i, Dn, Sq) => { for (let e = 0; e < g.E; e++) { const d = Math.min(D0[e], 0.999999); E += g.L[e] * (25 * Sq[e] / d + 2 * Math.sqrt(d / (1 - d))); } } }); return E; };
const E0 = energy(Float64Array.from({ length: g.E }, () => 0.5)), eB = energy(B[SET]) / E0, eT = energy(T[SET]) / E0, vB = lenOf(g, live(g, B[SET])), vT = lenOf(g, live(g, T[SET]));
let nShared = 0, sum = 0, far = 0; const seen = new Set();
for (let e = 0; e < g.E; e++) if (Math.pow(B[SET][e], 0.25) > 0.3 && Math.pow(T[SET][e], 0.25) > 0.3) for (const v of [g.A[e], g.B[e]]) if (!seen.has(v)) { seen.add(v); const d = Math.abs(press(HB[SET][v]) - press(HT[SET][v])); nShared++; sum += d; far = Math.max(far, d); }
const mean10 = T[T0].reduce((a, d) => a + d, 0) / g.E;
say('ridge the twin lacks', '68 km', `${kmOf(own).toFixed(0)} km in ${own.length} tubes (ridge only the twin has: ${kmOf(ghost).toFixed(0)} km)`);
say('the body differs from the twin at step 300', '33.8%', stain(B[SET], T[SET]).toFixed(1) + '%');
say('live vein, body and twin', '1,211 and 1,096 km (115 km more)', `${vB.toFixed(0)} and ${vT.toFixed(0)} km (${(vB.toFixed(0) - vT.toFixed(0))} km more); the shortest tree is ${world.mst.toFixed(0)} km`);
say('energy, body and twin', '0.0470 and 0.0464 of a uniform start (1.3% higher)', `${eB.toFixed(4)} and ${eT.toFixed(4)} (${(100 * (eB / eT - 1)).toFixed(1)}% higher)`);
say('twin\'s own heights against the body\'s, on shared veins', '270 nodes, 1.12 km on average, 3.62 km at most', `${nShared} nodes, ${(sum / nShared).toFixed(2)} km, ${far.toFixed(2)} km`);
say('a stroke at step 10 against the sheet', '11 times its conductivity, 3.3 times its cross-section, about 2.7 times as dense', `${(TOP / mean10).toFixed(1)} times, ${Math.sqrt(TOP / mean10).toFixed(1)} times (mean conductivity ${mean10.toFixed(4)}), ${((0.10 + Math.sqrt(TOP)) / (0.10 + Math.sqrt(mean10))).toFixed(1)} times as dense by the sketch's own film, 0.10 + radius squared`);
say('thirty times buys back', 'about 19 steps of thinning', (Math.log(MUL) / Math.log(1.2)).toFixed(1) + ' steps at the fastest thinning (1.2 a step)');
say('the four rehearsed lines', '(the heretic\'s joiner 0)', strokes.map(s => Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]).toFixed(0)).join(', ') + ' km');
const widest = 2 * 1.5 * Math.pow(B[SET].reduce((m, d) => Math.max(m, d), 0), 0.25), ownAt = own.reduce((a, e) => [a[0] + MX[e] / own.length, a[1] + MY[e] / own.length], [0, 0]);
say('widest vessel of the set body', 'up to 3 km across', widest.toFixed(2) + ' km');
say('where the ridge the twin lacks lies', '(the turn was drawn with the sky brought down to Melbourne)', `centred (${ownAt[0].toFixed(0)}, ${ownAt[1].toFixed(0)}) km, on the fourth line, Kissimmee to Melbourne; Melbourne is at (${Pl(9).map(v => v.toFixed(0)).join(', ')})`);
const band = (a, lo, hi) => { const hs = []; for (let v = 0; v < g.V; v++) { const d = Math.hypot(g.X[v] - Pl(0)[0], g.Y[v] - Pl(0)[1]); if (d >= lo && d < hi) hs.push(press(a[v])); } return hs.sort((p, q) => p - q)[hs.length >> 1].toFixed(1); };
say('the sheet at the first sight (step 10, untouched): median drawn height by distance from the low point', '(not printed)', [[0, 5], [5, 15], [15, 30], [30, 50], [50, 75], [75, 120]].map(([lo, hi]) => `${lo} to ${hi} km: ${band(HT[T0], lo, hi)}`).join('; '));
const eye = [-34.1, -55.9], over = world.nearest(LAT0 + eye[1] / KY, LON0 + eye[0] / KX);
say('the arrival place of the sketch (f1)', '2.2 km up, 62 km from the low point', `${Math.hypot(eye[0] - Pl(0)[0], eye[1] - Pl(0)[1]).toFixed(0)} km from the low point; the untouched sheet there hangs ${press(HT[T0][over]).toFixed(1)} km up (${press(HB[T0][over]).toFixed(1)} after the first rehearsed line)`);
const other = [2, 3].map(seed => stain(grow(world, { ...R, steps: SET, seed }), T[SET]).toFixed(1)), his = stain(grow(world, { ...R, steps: 600, seed: 7 }), grow(world, { ...R, steps: SET, D0: T[SET], t0: SET })).toFixed(1);
say('another start, no hand, against the twin', '9% as the live figure; 7.5 to 12.4% in the mathematician\'s runs; 3 to 12% in the key', `${his}% for the mathematician's own pair on this mesh (start seeds 1 and 7, step 600; his log prints 11.2%); ${other.join('% and ')}% for start seeds 2 and 3 at step 300`);
// what a line does to the height, by the concept's own rule: three lines on the untouched sheet at step 10
const sag = (a, b) => { const Hs = toFood(solves(apply(T[T0], tubesOf([a, b]))), 0).map(h => h * ZS); let d = 0; for (let v = 0; v < g.V; v++) d += (press(Hs[v]) - press(HT[T0][v])) / g.V; return `${Math.hypot(a[0] - b[0], a[1] - b[1]).toFixed(0)} km long: the highest place ${press(high(HT[T0])).toFixed(1)} to ${press(high(Hs)).toFixed(1)} km, the sheet ${d.toFixed(1)} km on average`; };
say('a line drawn at step 10, and the height', '(not printed)', `the first rehearsed line, which passes ${Math.min(...tubesOf(strokes[0]).map(e => Math.hypot(MX[e] - Pl(0)[0], MY[e] - Pl(0)[1]))).toFixed(0)} km from the low point, ${sag(...strokes[0])}; Orlando to place 11 (Seminole), ${sag(Pl(0), Pl(11))}; Daytona Beach to place 5 (Volusia), far from the low point, ${sag(Pl(2), Pl(5))}`);
say('the set body brought down to another place: highest place as drawn', '(not printed)', `to Kennedy Boulevard ${press(high(HK)).toFixed(1)} km, to Melbourne ${press(high(HM)).toFixed(1)} km (to Orlando ${press(high(HB[SET])).toFixed(1)})`);

// ---------------------------------------------------------------- write
const nb = Array.from({ length: g.V }, () => new Map()); for (let e = 0; e < g.E; e++) { nb[g.A[e]].set(g.B[e], e); nb[g.B[e]].set(g.A[e], e); }
const faces = []; for (let u = 0; u < g.V; u++) for (const [v, euv] of nb[u]) if (v > u) for (const [x, evx] of nb[v]) if (x > v && nb[u].has(x)) faces.push(u, v, x, euv, evx, nb[u].get(x));
const qr = a => Array.from(a, d => Math.round(100 * Math.pow(d, 0.25))), qh = a => Array.from(a, r2);
const snaps = {}; for (const s of want) snaps[s] = { r: qr(B[s]), rT: qr(T[s]), H: qh(HB[s]), HT: qh(HT[s]) };
Object.assign(snaps[SET], { HK: qh(HK), HM: qh(HM), HTM: qh(HTM) });
const figures = { visit: 'the rehearsed visit (four lines at steps 10, 16, 22, 28), not the visitor of the preview', ridge_twin_lacks_km: Math.round(kmOf(own)), ridge_only_twin_km: Math.round(kmOf(ghost)), differs_pct: r2(stain(B[SET], T[SET])),
  vein_km: Math.round(vB), vein_km_twin: Math.round(vT), energy: +eB.toFixed(4), energy_twin: +eT.toFixed(4), worse_pct: +(100 * (eB / eT - 1)).toFixed(1),
  top_km_drawn: Object.fromEntries(want.map(s => [s, r2(press(high(HB[s])))])), top_km_drawn_twin: Object.fromEntries(want.map(s => [s, r2(press(high(HT[s])))])) };

const landBytes = save('land.json', {
  about: 'Option A preview: the land. Lengths are km east (x) and north (y) of the centre of the model box; 1 unit = 1 km. County rings (x, y, x, y, ...) are cut to the box. Made by make.mjs from ../../data; see CHECK.md.',
  frame: { bbox: BBOX, lon0: LON0, lat0: LAT0, km_per_deg_lon: KX, km_per_deg_lat: KY, w_km: r2(boxW), h_km: r2(boxH), how: 'x = (lon - lon0) * km_per_deg_lon, y = (lat - lat0) * km_per_deg_lat' },
  totals: { counties: counties.length, land_km2: Math.round(area), land_km2_by_1km_cells: cells, road_links: w.COVER.meta.links, road_lines: nLines, road_vertices: nVerts, road_km: Math.round(roadKm), places: places.length, studies: studies.length, study_counties: new Set(studies.map(s => s.county)).size, studies_on_land: studies.filter(s => s.on_land).length, kennedy_buildings: KP.meta.buildings },
  counties, places, works, studies,
  roads_how: 'each line is integers of 0.01 km: x0, y0, then steps dx, dy. Decode: for (i = 0, x = 0, y = 0; i < line.length; i += 2) points.push((x += line[i]) / 100, (y += line[i + 1]) / 100)',
  roads,
  kennedy_how: 'plate units of 2 m, north up. Each outline: u0, v0, then steps du, dv. x = x0 + u * unit_km, y = y0 + v * unit_km. buildings are closed; roadways, zones and corridor are open lines; breaks are [u, v, name]',
  kennedy,
});
const bodyBytes = save('body.json', {
  about: 'Option A preview: the body. The concept\'s rule on mesh 64, one rehearsed visit and its untouched twin, at 12 steps. Lengths in km as in land.json. Made by make.mjs; see CHECK.md.',
  mesh: N, cell_km: r2(world.cell), set: SET, steps: want,
  rule: { mu: 4 / 3, strength: 5, ceiling: 1, dt: 0.2, start: 0.5, start_noise: 0.1, floor: 1e-6, gravity_beta: 2, start_seed: 1, mesh_seed: 2, stroke_times: MUL, stroke_within_km: RHO, stroke_top: TOP, built: TOP, code: '_scratch/concept-mathematician/world.mjs grow(), _scratch/research-4/direct.mjs skyline()' },
  how: 'r and rT are 100 * conductivity^(1/4): the drawn radius of a tube is r / 100 * 1.5 km, the sheet\'s density goes as (r / 100)^2, conductivity is (r / 100)^4. r is the visited body, rT its twin. H and HT are where each hangs, in km, before the ceiling: draw z = 200 * (1 - exp(-H / 200)). HK, HM, HTM (step 300 only): the body hung toward Kennedy Boulevard, the body and the twin hung toward Melbourne.',
  X: Array.from(g.X, r2), Y: Array.from(g.Y, r2), A: Array.from(g.A), B: Array.from(g.B),
  faces_how: 'six numbers a face: three nodes, then the three tubes (u-v, v-w, u-w)', faces,
  foods, mass, ken, zs: ZS,
  strokes: strokes.map(s => s.map(p => [r2(p[0]), r2(p[1])])), stroke_steps: [10, 16, 22, 28],
  own, ghost, figures, snaps,
});

// ---------------------------------------------------------------- read back what was written, and compare with the director's own export
const L = JSON.parse(fs.readFileSync(at('land.json'), 'utf8')), Bo = JSON.parse(fs.readFileSync(at('body.json'), 'utf8'));
let lines = 0, verts = 0, km = 0, x1, y1; for (const grp of L.roads) for (const l of grp.lines) { lines++; let x = 0, y = 0, px, py; for (let i = 0; i < l.length; i += 2) { x += l[i]; y += l[i + 1]; if (i) km += Math.hypot(x - px, y - py) / 100; else if (x1 === undefined) { x1 = x / 100; y1 = y / 100; } px = x; py = y; verts++; } }
const f0 = toKm(first[0], first[1]); assert(lines === nLines && verts === nVerts && Math.abs(km / roadKm - 1) < 2e-3 && Math.hypot(x1 - f0[0], y1 - f0[1]) < 0.01, 'roads do not decode');
let worstR = 0, worstH = 0; for (const s of want) for (let e = 0; e < g.E; e++) worstR = Math.max(worstR, Math.abs(Bo.snaps[s].r[e] / 100 - Math.pow(B[s][e], 0.25)), Math.abs(Bo.snaps[s].rT[e] / 100 - Math.pow(T[s][e], 0.25)));
for (const s of want) for (let v = 0; v < g.V; v++) worstH = Math.max(worstH, Math.abs(Bo.snaps[s].H[v] - HB[s][v]), Math.abs(Bo.snaps[s].HT[v] - HT[s][v]));
assert(worstR <= 0.005001 && worstH <= 0.005001 && Bo.X.length === g.V && Bo.A.length === g.E && Bo.faces.length % 6 === 0 && Bo.foods.length === 32, 'body.json does not decode');
const ringsBack = L.counties.map(c => { const o = []; for (let i = 0; i < c.ring.length; i += 2) o.push([c.ring[i], c.ring[i + 1]]); return o; }), near = (x, y) => [[0, 0], [0.05, 0], [-0.05, 0], [0, 0.05], [0, -0.05]].some(([dx, dy]) => ringsBack.some(r => inRing(x + dx, y + dy, r)));
assert(Bo.X.every((x, v) => near(x, Bo.Y[v])), 'a node of the mesh is off the land of land.json');
assert(L.places.every((p, k) => Math.hypot(p.x - Bo.X[Bo.foods[k]], p.y - Bo.Y[Bo.foods[k]]) < Bo.cell_km && p.mass === Bo.mass[k]), 'a place is not at its node');
const welt = Bo.snaps[10].r.filter((r, e) => r !== Bo.snaps[10].rT[e]).length; assert(welt > 0 && Bo.snaps[10].r.every((r, e) => r >= Bo.snaps[10].rT[e]), 'at step 10 the body is its twin plus one stroke');
say('written and read back', '(not printed)', `roads ${lines} lines, ${verts} vertices, ${km.toFixed(0)} km; radius within ${worstR.toFixed(4)}, height within ${worstH.toFixed(4)} km of the full figures; ${faces.length / 6} faces; at step 10 the body is its twin plus one line of ${welt} tubes`);
const dirFile = at('../../_scratch/director/view-data.js');
if (fs.existsSync(dirFile)) {
  const win = {}; new Function('window', fs.readFileSync(dirFile, 'utf8'))(win); const V = win.VIEW, same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]), q3 = a => Array.from(a, d => +d.toPrecision(3));
  let ok = same(V.X, Bo.X) && same(V.Y, Bo.Y) && same(V.A, Bo.A) && same(V.B, Bo.B) && same(V.faces, Bo.faces) && same(V.foods, Bo.foods) && same(V.own, Bo.own) && same(V.ghost, Bo.ghost) && V.ken === Bo.ken && Math.abs(V.zs - ZS) < 1e-9; const steps = [];
  for (const s of Object.keys(V.snaps)) { steps.push(s); ok &&= same(V.snaps[s].D, q3(B[s])) && same(V.snaps[s].T, q3(T[s])) && same(V.snaps[s].H, Bo.snaps[s].H); }
  ok &&= same(V.snaps[SET].HT, Bo.snaps[SET].HT) && same(V.snaps[SET].HK, Bo.snaps[SET].HK) && same(V.snaps[SET].HM, Bo.snaps[SET].HM) && same(V.snaps[SET].HTM, Bo.snaps[SET].HTM);
  const mine = L.roads.flatMap(grp => grp.lines.map(l => { const o = []; for (let i = 0, x = 0, y = 0; i < l.length; i += 2) o.push((x += l[i]) / 100, (y += l[i + 1]) / 100); return o; }));
  ok &&= mine.length === V.roads.length && mine.every((o, k) => o.length === V.roads[k][2].length && o.every((v, i) => Math.abs(v - V.roads[k][2][i]) < 0.0101));   // two ways of rounding to 10 m
  say('the director\'s own export (view-data.js), steps ' + steps.join(', '), '(the states the concept\'s frames were drawn from)', ok ? 'the same mesh, the same states to three figures, the same heights' : 'DIFFERS'); assert(ok, 'differs from the director\'s export');
}
const total = landBytes + bodyBytes;
say('size', 'under 2 MB in all', `land.json ${landBytes} bytes, body.json ${bodyBytes} bytes, together ${(total / 1e6).toFixed(2)} MB`); assert(total < 1.9e6, 'over the size budget');
