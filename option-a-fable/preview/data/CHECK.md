**Two heights in CONCEPT.md do not reproduce: before any line is drawn the sky of the first sight is 28 km high at its highest place, not 22, and brought down to Kennedy Boulevard it is 81 km high, not 44.**

Every other figure checked reproduces. Four small differences are listed at the end of part 1.

# Preview data: what it holds and what was checked

Option A, round 2. Written by the preview data keeper on 20 December 2026. Two files, 1.81 MB together, made by `make.mjs` in this folder (`node make.mjs`, about 45 seconds, writes only here). It runs the concept's own model, unchanged, from `_scratch/`, and its states are the same as the director's own export to three figures (checked on every run).

## 1. What does not reproduce, and what it means for the frames

**The first sight is higher than the concept says.** CONCEPT.md prints the highest place at 22 km at step 10 and has the top go "from 22 km to 40 km" in the soft half minute. Those are the heights of the rehearsed visit *after* its first line is drawn. Before any line, which is the first sight, the highest place is at 28.0 km. The sketch frame `f1-first-sight-62km` drew the untouched sheet at the lower heights: at its arrival place the ceiling is 27.6 km up, and it was drawn at 19.8. The untouched sheet is close to a flat ceiling with one narrow funnel: its middle height is 9 km within 5 km of the low point, 22 km at 5 to 15 km, 25.5 km at 15 to 30 km, and 27 to 28 km everywhere beyond.

| Step | 10 | 16 | 22 | 28 | 34 | 44 | 55 | 70 | 84 | 110 | 150 | 300 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Highest place, untouched (`HT`), km as drawn | 28.0 | 38.8 | 45.8 | 49.1 | 49.6 | 48.0 | 44.7 | 42.6 | 42.1 | 42.4 | 43.4 | 44.9 |
| Highest place, rehearsed visit (`H`), km as drawn | 21.7 | 26.8 | 25.3 | 32.8 | 40.4 | 44.0 | 42.8 | 41.5 | 41.5 | 42.0 | 42.8 | 44.2 |

**The cause matters for the gesture: by the concept's own height, a line does not raise a welt. It lowers the sky.** The height is the pressure of the trips bound for the low point, and a thicker tube needs less pressure. Measured on the untouched sheet at step 10, as drawn:

| A line drawn at step 10 | The whole sheet, on average | Under the line | The most any node moves |
|---|---|---|---|
| Orlando to place 11, 27 km, starts at the low point | 10.6 km down | 11.9 km down | 15.3 km down |
| The first rehearsed line, 77 km, passes 4 km from the low point | 6.4 km down | 6.8 km down | 8.5 km down |
| Kissimmee to Melbourne, 82 km, 20 km from the low point | 0.1 km down | 0.1 km down | 0.8 km down |
| Daytona Beach to place 5, 32 km, 53 km from the low point | 0.0 | 0.0 | 0.2 km down |

So a welt is seen as density only (2.7 times the sheet, as the concept says). Far from the low point the sheet does not move. A line through the place where the sky comes down, which is where a first drag is likely to go, drops the whole sky within one step: by a quarter for the rehearsed line, by more than a third for a line from the low point itself. The water moves with it, because the twin is hung at the body's heights. CONCEPT.md says "A welt rises in the sky under the finger" and "The sky rises as it tears"; the second holds for the visited body by one kilometre (40.4 to 41.5 km across the tear) and not for the untouched one, which falls from 49.6 to 42.1.

**Where the work opens, the sky is higher than the concept says.** CONCEPT.md part 6 and PRINCIPLES.md 7 put the Kennedy Boulevard strip "under a sky 44 km high". 44 km is the sky over Orlando. Brought down to Kennedy Boulevard by the director's own formula and weight (`HK`, the field his frame e7 was drawn from), the highest place is at 81.0 km and the middle node at 62.1 km. Near the work it is lower: 14 to 23 km at 2 to 5 km away, 21 to 32 km at 5 to 10 km, 34 km (middle) at 10 to 20 km. Opening the work lifts the far sky by about half. The field is linear in that weight (0.15) before the ceiling; the data keeps the director's.

**Small differences, inside the concept's own "about".**
- Land: 30,237 km² is a count of 1 km cells inside the model's box (the architect's `slab.mjs`; it reproduces). The exact area of the 11 outlines cut to the box is 30,265 km². The outlines whole are 30,625 km²: 360 km² of them lie outside the box, and so outside the mesh.
- The box is 210.5 by 225.7 km in the mesh's own measure. The concept says "about 210 by 227".
- Another start with no hand: the concept prints 7.5 to 12.4% (the mathematician) and "3 to 12%" (the key). His own pair on this mesh reproduces at 11.2%. Of two fresh starts, one gives 9.2% and one 13.2%, just outside both ranges.
- "Vessels up to 3 km across": the widest of the set body is 2.68 km.

## 2. The files

| File | Bytes | Holds |
|---|---|---|
| `land.json` | 440,944 | What is: the model's box, 11 county outlines, every road line, the 32 places, the six works, the Kennedy Boulevard plate whole, the 26 studies. |
| `body.json` | 1,364,432 | What the rule computed on mesh 64: the mesh, one rehearsed visit and its untouched twin at 12 steps, where each hangs, the tubes that differ, the figures. |
| `make.mjs` | 32,549 | Makes both and prints the comparison in part 5. Not loaded by any page. |

**Units.** Every length is km, x east and y north of the centre of the model's box, so 1 unit is 1 km, as in CONCEPT.md part 4. Three things are packed as whole numbers and say so beside themselves in the file (`roads_how`, `kennedy_how`, `how`).

```js
const [land, body] = await Promise.all(['land.json', 'body.json'].map(f => fetch('data/' + f).then(r => r.json())));   // '../data/' from a look folder
const S = body.snaps[10];                                               // the first sight: S.rT hung at S.HT, for the sky and for the water
const radius = Float32Array.from(S.rT, r => r / 100);                   // 1 = conductivity 1 = a tube drawn 1.5 km in radius; the sheet's density goes as radius squared
const z = Float32Array.from(S.HT, h => 200 * (1 - Math.exp(-h / 200))); // km above the water (the ceiling of CONCEPT.md part 7)
for (const g of land.roads) for (const l of g.lines) for (let i = 0, x = 0, y = 0; i < l.length; i += 2) { x += l[i]; y += l[i + 1]; /* (x / 100, y / 100) km; g.cls, g.lanes */ }
const K = land.kennedy; for (const o of K.buildings) for (let i = 0, u = 0, v = 0; i < o.length; i += 2) { u += o[i]; v += o[i + 1]; /* (K.x0 + u * K.unit_km, K.y0 + v * K.unit_km) km */ }
// a stroke, as the page raises its own copy: for every tube whose midpoint is within 3 km of the path, r = Math.min(99, r * 2.34)   (thirty times the conductivity, never past 0.95)
```

**Which arrays for which beat.**

| Beat | Use |
|---|---|
| First sight, before any line | `snaps[10].rT` hung at `snaps[10].HT`. The water holds the same. Not `r` and `H` of step 10: they already carry a line. |
| The gesture | The honest way is the rule run on the page, both bodies from one start, for example `(rT / 100) ** 4` of step 10. The rule is `grow()` in `_scratch/concept-mathematician/world.mjs` (lines 39 to 58, with the pair weights of lines 28 to 30) and the solver is `skyline()` in `_scratch/research-4/direct.mjs` (from line 12); both must be copied out, because their files import Node. Its numbers are in `rule`. Without it: the rehearsed visit, `r` hung at `H`, whose four lines are `strokes`, drawn at `stroke_steps`. `H` at steps 10, 16, 22 and 28 is taken in the step a line was drawn, when the sky is lowest. |
| The tear and the set | Steps 34 to 300, eight of them. |
| The revelation | Step 300: `r` above, `rT` in the water, both hung at `H` (the concept hangs the twin at the body's heights when seen from above). `own` lists the 21 tubes, 68 km, that have no reflection; they lie on the fourth line, Kissimmee to Melbourne, centred (51, -53). `HM` and `HTM` bring the sky down to Melbourne, as the sketch of the turn did. |
| Under the water | `rT` hung at `HT`. |
| Where the work opens | Step 300 hung at `HK`; `land.kennedy` at its foot. See part 1 before writing "44 km" beside it. |

**Three cautions.** `figures` (68 km, 1,211 and 1,096 km, 1.3%) belong to the rehearsed visit: if the owner draws their own line and the page prints 68, the page is wrong. The Kennedy plate has 3,513 outlines for 3,509 buildings: four of the outlines are holes inside a building. The DeLand box is centred on its plate (29.055 N, 81.315 W); the director's sketch centred it on the site, 3 km away, which is given as `site`.

## 3. Where each field came from

| Field | Source |
|---|---|
| `land.frame` | `world.mjs`: `BBOX` (which is `COVER.meta.bbox`) and its flat projection, `toKm`. |
| `land.counties` | `data/counties.js`: the outer ring of the 11 counties `world.mjs` names, cut to the box as the mesh is. |
| `land.places` | `world.mjs` `PEAKS`: lat, lon and weight (km of non-freeway model road within 5 km). Found again from `data/cover.js` by `_scratch/research-5/peaks.mjs` on every run: the same 32, weights equal. `county` is from that script. `name` is given for the five the director's scripts name (0 Orlando, 2 Daytona Beach, 3 Ocala, 4 Kissimmee, 9 Melbourne); nobody has named the others. |
| `land.works` | `no` and `name` as in CONCEPT.md part 6. Place and size from each plate's own header (`centre`, `w`, `h`, `mPerUnit` in `data/plate-kennedy.js`, `-schofield`, `-apopka`, `-oviedo`, `-votran`). Schofield's ring is its `aoi` layer. Works 03 and 04 share the Apopka plate. |
| `land.studies` | `data/studies.js`: `no`, `id`, `name`, `kind`, `county`, `size`, `status`, `date`, `lat`, `lng`, `held` (its figures are held back); `trips` is the first of its three (daily), or null where the file holds none. `on_land` is computed: inside the box and a county. |
| `land.roads` | `data/cover.js` `roads`: all 16 groups (class and lanes), 6,402 lines, 38,139 vertices, to 10 m. |
| `land.kennedy` | `data/plate-kennedy.js`: layers `figure` (buildings), `segments` (roadways), `taz` (zones), `corridor`, and the four named breaks. Turned north up. Checked against the model's roads: the corridor lies 2 m from the nearest one and its other roadways 4 m, as medians (81 m if the plate were upside down); the model's freeway crosses the corridor 30 to 90 m west of the Wymore Road break and an arterial crosses at the Forest City Road break. |
| `body.X, Y, A, B` | `world.mjs` `buildWorld(data, 64)`, mesh seed 2: 3,127 nodes, 9,098 tubes. |
| `body.faces` | The 5,972 triangles of that mesh, as the director's `export.mjs` lists them. |
| `body.foods`, `mass`, `ken` | The node of each place and its weight; the node nearest Kennedy Boulevard (it lies on a vein). |
| `body.strokes` | The heretic's reference visit (`visit.mjs`, joiner 0): four lines of 77, 91, 82 and 82 km, at steps 10, 16, 22, 28. |
| `body.snaps` | `grow()` at exponent 4/3, strength 5, ceiling 1, start seed 1. `r` is the visited body, `rT` the twin, as 100 times the fourth root of conductivity (within 0.005 of the full figure). `H`, `HT`: the pressure for the trips bound for Orlando, times `zs`. `HK`: bound for Kennedy Boulevard, weight 0.15. `HM`, `HTM`: bound for Melbourne. All in km before the ceiling, to 10 m. |
| `body.zs` | The one constant: the highest place of the visited, set body stands at 50 km before the ceiling. |
| `body.own`, `ghost` | Ridge (radius above 0.35 of the widest) of one body with none of the other's within 5 km. |
| `body.figures` | Computed from the full states, not from the rounded ones. |

## 4. Read back

After writing, `make.mjs` reads both files again and fails if any of this is untrue: the roads decode to 6,402 lines, 38,139 vertices and 16,241 km, starting at (-82.2504, 29.4105); every radius is within 0.005 and every height within 5 m of the full figure; every node of the mesh lies on the land of `land.json`, to 50 m; every place is within one cell of its node; at step 10 the body is its twin plus one line of 155 tubes; mesh, faces, heights and `own` equal the director's `view-data.js`, the states equal it to three figures and the roads to 10 m; the six phrases in the last row of part 5 are in `plain.html`. I also drew both files in plan and looked: the coast, the roads, the works and the veins sit where they should, and the Kennedy corridor lies on its model road, with the model's freeway crossing it beside Wymore Road.

## 5. The comparison

"Same" means equal at the precision the concept prints.

| Figure | CONCEPT.md prints | Computed here | |
|---|---|---|---|
| Counties of the model | eleven | 11 | same |
| Land | 30,237 km² | 30,237 by the same count; 30,265 exact | same |
| The box | about 210 by 227 km | 210.5 by 225.7 km | close |
| Road links | 25,976 | 25,976 | same |
| Road lines and vertices (BUILD-PLAN) | 6,402 and 38,139 | 6,402 and 38,139 | same |
| Length of road | about 16,250 km | 16,240 km | same |
| Places; plumb lines | 32; 31 | 32; one fewer | same |
| Mesh 48 | 1,742 nodes, 5,015 tubes, 4.5 km | 1,742, 5,015, 4.48 km | same |
| Mesh 64 | 3,127 nodes, 9,098 tubes, 3.3 km | 3,127, 9,098, 3.34 km | same |
| Mesh 80 | 4,916 nodes, 14,380 tubes, 2.7 km | 4,916, 14,380, 2.66 km | same |
| Plates, km | 6.4 by 1.6; ring 14.5; 25 by 27; 11.5 by 13.2; 9 by 11 | 6.4 by 1.6; 14.48; 25 by 27; 11.5 by 13.2; 9 by 11 | same |
| Kennedy Boulevard | 28.6182 N, 81.3902 W; 3,509 buildings | the same | same |
| Apopka zones; Oviedo segments and gaps; nearest stops | 114; 2,319 and 38; 1.81 and 1.99 miles | the same | same |
| Studies | 26 in 8 counties; 25 on the land, Wylder Parkway outside | the same | same |
| Studies showing daily trips | 15 on the land (16 in all, BUILD-PLAN); largest 6,280, smallest 98 | the same | same |
| Held back; with none | nine; one | 9; 1 | same |
| Spring Garden | 171 homes near DeLand, a draft | "171 DU on about 85 acres", "Draft", "near DeLand" | same |
| Buildings in the study discs | 8,165 | 8,165 | same |
| Highest place before the ceiling, steps 10, 34, 55, set | 23, 45, 48, 50 km | 23.0, 45.1, 48.2, 50.0 | same, for the visited body |
| The same as drawn | 22, 40, 43, 44 km | 21.7, 40.4, 42.8, 44.2 | same, for the visited body |
| **The first sight, before any line** | **22 km** ("from 22 km to 40 km") | **28.0 km** | **does not reproduce** |
| **The sky over the opened work** | **44 km** | **81.0 km at the highest place, 62.1 in the middle** | **does not reproduce** |
| Ridge the twin lacks | 68 km | 68 km, in 21 tubes | same |
| Body against twin at step 300 | 33.8% | 33.8% | same |
| Live vein | 1,211 and 1,096 km; 115 more | 1,211 and 1,096; 115 | same |
| Energy | 0.0470 and 0.0464; 1.3% higher | 0.0470 and 0.0464; 1.3% | same |
| Twin's own heights on shared veins | 270 nodes; 1.12 km; 3.62 km at most | 270; 1.12; 3.61 (3.62 from the director's rounded file) | same |
| A stroke at step 10 against the sheet | 11 times its conductivity; 3.3 times its cross-section; 2.7 times as dense | 10.6; 3.3; 2.7 | same |
| Thirty times buys back | about 19 steps | 18.7 | same |
| Widest vessel | up to 3 km across | 2.68 km | within |
| Arrival | 62 km from the low point | 62 km | same |
| A late line, Kissimmee to Melbourne (`built.mjs`, run unchanged) | 82 km; touched 0 km; built 65 km; two other lines 0 km | the same | same |
| The one number (`number.mjs`, run unchanged) | 5.9%; 28% and 4.0%; 99% alive, 0.18%, 0.00%; 0.02% | 5.90; 27.77 and 3.97; 99, 0.18, 0.00; 0.02 | same |
| Another start, no hand | 9% as the live figure; 7.5 to 12.4%; 3 to 12% | 11.2% (his pair); 9.2% and 13.2% | one start just outside |
| Words the beats print, in `plain.html` | name and title; 26 sites in 8 counties; 23 count stations; 26.64% to 21.96%; three runs for 2045 | found word for word ("26 study sites in 8 Florida counties") | same |

## 6. Not checked

- The heretic's figures over many visits (22 to 64%, under 1%, about half as much ridge), the threads to the studies (256 to 287 km), `twotubes`, `tiny`, and the three measures of the 2010 paper. None is in a preview frame.
- The timings of a step, and anything about frame rate.
- The sun, the mirror's curve and every other drawn constant: they are choices, not data.
- Mesh 48 and 80 beyond their counts. Every state here is mesh 64.
- Whether a line through the low point should be allowed to drop the sky. That is a decision for the director, not a number.
