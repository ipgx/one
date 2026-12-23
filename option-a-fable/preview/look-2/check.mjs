// Holds rule.js against the checked data: node check.mjs   (reads ../data/body.json, writes nothing)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeRule, radii, ceiling } from './rule.js';

const body = JSON.parse(fs.readFileSync(new URL('../data/body.json', import.meta.url), 'utf8')), rule = makeRule(body), S = body.snaps;
const fromR = r => Float64Array.from(r, v => (v / 100) ** 4), top = h => ceiling(Math.max(...h));
const worst = (a, b) => { let m = 0; for (let i = 0; i < a.length; i++) m = Math.max(m, Math.abs(a[i] - b[i])); return m; };

// 1. the first sight: the untouched sheet at step 10 hangs where the data says
const twin = rule.newBody(fromR(S[10].rT)); rule.solve(twin);
const h10 = rule.heights(twin), d1 = worst(h10, S[10].HT);
const flow = rule.flow(twin).sort();
assert.ok(flow[0] >= 0 && Number.isFinite(flow.at(-1)) && flow[Math.floor(0.95 * rule.E)] > 25 * flow[Math.floor(0.05 * rule.E)]);
console.log(`step 10, untouched: highest place drawn at ${top(h10).toFixed(1)} km (data ${top(S[10].HT).toFixed(1)}); worst node ${d1.toFixed(2)} km off`);
assert.ok(d1 < 0.6 && Math.abs(top(h10) - 28.0) < 0.3);

// 2. the rule: six steps on, the twin is the data's step 16
let t0 = performance.now(); for (let i = 0; i < 6; i++) { rule.grow(twin); rule.solve(twin); } const ms = (performance.now() - t0) / 6;
const d2 = worst(radii(twin.D).map(r => r * 100), S[16].rT), h16 = rule.heights(twin);
console.log(`step 16, untouched: worst tube ${d2.toFixed(2)} of 100 off; highest place ${top(h16).toFixed(1)} km (data ${top(S[16].HT).toFixed(1)}); ${ms.toFixed(1)} ms a step`);
assert.ok(d2 < 1.5 && Math.abs(top(h16) - top(S[16].HT)) < 0.5);

// 3. the hand: the first rehearsed line is 155 tubes, and it lowers the sky as CHECK.md says (28.0 to 21.7 km)
const [[ax, ay], [bx, by]] = body.strokes[0], tubes = rule.tubesNear(ax, ay, bx, by), mine = rule.newBody(fromR(S[10].rT));
rule.touch(mine, tubes); rule.solve(mine);
// body.json keeps places to 10 m, so a tube whose midpoint is 3 km from the line to within 10 m can fall either side: those are left out of the comparison
const theirs = new Set(S[10].r.flatMap((r, e) => r - S[10].rT[e] > 1 ? [e] : [])), edge = [...new Set([...tubes, ...theirs])].filter(e => !(theirs.has(e) && tubes.includes(e)));
const rm = radii(mine.D).map(r => r * 100), d3 = worst(rm.filter((_, e) => !edge.includes(e)), S[10].r.filter((_, e) => !edge.includes(e))), hm = rule.heights(mine);
console.log(`first line: ${tubes.length} tubes (data ${theirs.size}), ${edge.length} on the 3 km edge; worst other tube ${d3.toFixed(2)} of 100 off; highest place ${top(hm).toFixed(1)} km (data ${top(S[10].H).toFixed(1)})`);
assert.equal(theirs.size, 155); assert.ok(edge.length <= 2 && d3 < 1.5 && Math.abs(top(hm) - top(S[10].H)) < 0.4);
console.log('ok');
