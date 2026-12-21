**Two figures in CONCEPT.md do not reproduce with the homes the concept samples (seed 20261220): homes per place are 22 to 5,893, not 28 to 5,864, and the Seminole–Orange flow is 5,774 trips each way, not 5,806. Both came from R7, which gave each place its lane-km share instead of sampling grains. The preview draws neither.**

# Preview data: what is here and what was checked

From the preview data keeper, Option B, 20 December 2026. Everything here was recomputed from `data/` by `_scratch/preview-data/build.cjs`, which takes 83 s in Node. Its lines 4–96 are lines 8–100 of the director's `dg.cjs`, copied verbatim, so every number compares with DG. Raw results are in `_scratch/preview-data/checks.json`. A plan-view check rendered in Chrome through `load.js` is `_scratch/preview-data/plan-4s.png`.

## Read first: what the picture can get wrong

1. **By the concept's own rule, the warm trip walks.** CONCEPT 7.6 lets a trip walk in a straight line for up to 6 km to its best road, and a kilometre walked costs the same as a kilometre driven. No road is shorter than a straight line, so nearly every trip walks. Across 1,000 sampled homes, the median warm trip walks 5.9 km, 98.6% walk more than 1 km and 0.1% do not walk at all. So "often no walk at all" (B3) does not hold. By that rule the default home's warm trip walks 5.9 km and drives 2.0 km, 7.9 km in all. By road alone it is 10.3 km, as L06 drew it. `world.trips` has both: `warmByRoad` and `warmBestAccess`. The GRAIN rest looks at the road route.
2. **The held trip is exact.** From the default home it is a straight walk of 3.554 km down the wall to the floor of place 94, and the land falls 3.554 km, so the tip of the standing thread meets the home's level exactly. Across 1,000 homes on the exact land, the held trip's fall divided by its length has a median of 1.000 and a 10th percentile of 1.000. DG12's 0.96 came from its 0.2 km grid, as the concept says.
3. **Held, the land has no road valleys.** For the same reason, held land is the minimum over places of (|x − c_j| − g_j). That is a cone at the limit slope around each of the 512 place centres. It matches `fields.base2` to within 0.5 km at the 99th percentile (median 0.01 km). Road valleys appear only as the land warms. `world.places.g2` lets the dune sea be drawn at any sharpness from the same numbers, and `g2Move` does the same for the crater.
4. **At the default home, the job stands higher.** At the real morning the land rises 0.18 km from the home to the job, so L3 reads "…the land rises 0.2 km." The concept's "falls 2.1" was only an example.
5. **The edges stand high.** Where no road reaches, the held land climbs to 42 km of price above the mean (28.5 km drawn), and the warm land to 50 km (34 km drawn). The concept keeps these edges in haze.
6. **GRAIN shows only a corner of the work.** The rule puts the eye 2.7 km from the home, looking at the route's midpoint, with the sun out of frame. Under it, the best bearing is 0°, which frames 520 of Kennedy's 3,509 footprints. The work's centre is 53° off the axis.

## Files (1.33 MB in all)

| File | Size | What it holds |
|---|---|---|
| `land.json` | 1.18 MB | **The land.** H(x), the price of a trip to work from each point, in km of road, with mean 0 over land. Ten states: `fields.base2, base1, base05, base02, base01` (homes = jobs; β = 2, 1, 0.5, 0.2, 0.1 per km) and `move01, move02, move05, move1, move2` (after the move). `base2, base01, move01, move2` are 512 × 512; the rungs between are 256 × 256. Each field has `beta`, `landMin` and `landMax`. `tile.fields.base2` and `tile.fields.base01` are 256 × 256 over 16 km around the default home (62.5 m cells; `tile.box` gives x from −9 to 7 and y from 3.5 to 19.5), for GRAIN, CHAMBER and WORK. `mask` is 512 × 512 (1 = land, 0 = the Atlantic). `label` is 256 × 256 and gives the place each cell falls to on the held land. `box` and `vertical` (0.6745). |
| `world.json` | 0.15 MB | `count` (262,144). `places`: 512 centres (x, y), homes, jobs after the move, and the held potentials `g2` and `g2Move`. `home`: the look model's default home, grain 257,434 at (0.979, 11.380), in place 94. `trips`: three trips, each with route, km, walk, land heights and fall. `beads`: the 9,906 grains within 9 km of the home, each with the place it falls to when held (2,112 fall into place 94). `hollow`, `move` (with its readout line), `crater`, `guess` (with its readout line). `work`: Kennedy Boulevard, 3,513 rings with the 4 courtyards listed in `holes`, plus the corridor. `sun`. `rests`: the cameras of CONCEPT 3, computed. |
| `load.js` | 3.5 KB | `loadData()` returns both files decoded into typed arrays. `heightAt(field, box, x, y)` gives a bilinear height. No dependencies. |

**How to use them.**
- `import { loadData, heightAt } from '../data/load.js'`.
- Coordinates are km east (x) and north (y) of downtown Orlando (−81.379, 28.541).
- Grids run south to north and west to east, so texture u = (x − x0)/(x1 − x0) and v = (y − y0)/(y1 − y0). Sample each field with its own texture, because the 256² rungs blend fine with the 512² ones.
- Drawn height = value × 0.6745.
- The plain at dawn is height 0 (the gauge), so the opening moves sand and makes none.
- The dawn opens place by place. The front starts at x = 97.6 at 1.5 s and runs west at 33.9 km/s. A cell falls when the front passes `places.x[label]`.
- The sea sits at the field's `landMin`.
- Rests give [x, y, km above the land below]. Add the land height of the state on screen.

## Where each field came from

1. `data/cover.js` (CFRPM v7, 2025 base) gives the graph: 31,757 nodes, with chain ends snapped within 20 m.
2. 512 places, by farthest-point sampling from downtown.
3. 262,144 homes on roads, sampled by length × lanes with seed 20261220; jobs = homes.
4. Road costs from 512 Dijkstra runs. The cost inside a place is 1.36 × the cell's mean distance to its centre.
5. The loop (CONCEPT 7.2), run down both ladders. The move is the autopilot's: every job within 10 km of place 0 goes to the place nearest the point 40 km away at bearing 160°.
6. Node prices Hn (CONCEPT 7.3, step 1).
7. The ground at 1024 × 1024: seeds along every edge, then the straight walk (a 7 × 7 chamfer, run until nothing changes, 4 to 5 passes).
8. Minus the land mean.
9. Averaged down to 512² or 256².
10. Stored as Int8 steps of round(H/q), deflated, base64. q is 5 m at 512², 10 m at 256² and 1 m on the tile. Decoded, the files differ from the computed fields by at most 3 m, 5 m and 1 m.

The tile repeats the director's `tile.cjs`. Its outer ring also takes the 1024² land, which removes an overestimate of up to 1.6 km at its edges. With that, it differs from the land by 0.05 km on average and 0.2 km at most.

The trips use the director's access search, with road points every 0.1 km. Land heights at single points are exact: the minimum over road points of walk + price. Kennedy comes from `data/plate-kennedy.js`, the mask from `data/counties.js`, and the sun from NOAA's solar position equations.

## The comparison

| Figure in CONCEPT.md | Concept | Recomputed | Holds |
|---|---|---|---|
| Network: nodes, edges, largest piece (7.1) | 31,757; 31,737; 31,727 | 31,757; 31,737; 31,727 | yes |
| Links (4.1) | 25,976 | 25,976 (`COVER.meta.links`) | yes |
| Places, trips (7.1) | 512; 262,144 | 512; 262,144 homes, and 262,144 jobs after the move | yes |
| **Homes per place (7.1, R7 D2)** | **28 to 5,864** | **22 to 5,893** | **no:** R7 used lane-km shares |
| Mean trip at β = 0.1 and 2; share staying in its own place (DG0, R7 D3) | 18.85 and 5.92 km; 13.5% and 90.5% | 18.852 and 5.924 km; 13.5% and 90.5% | yes |
| The move (B5, 7.5, DF3) | 16,842 jobs, 52 km | 16,842 jobs, 51.8 km; the total stays 262,144 | yes |
| Shortest morning, before and after the move (2) | 5.92 → 8.64 km | 5.924 → 8.644 km | yes |
| Real morning: downtown, ring 25–35 km, ring 85–95 km (0.3, DG3) | −18.5, −9.4, +0.4 km | −18.48, −9.37, +0.41 km | yes |
| Held: core from p10 to p90 (0.3, DG3) | spans 4.2 km | −5.70 to −1.46 (4.24 km) | yes |
| Held land within 5% of the limit slope (0.3) | 92.8% | 92.8% | yes |
| Slope never above 1 (0.3) | theorem | 1.000 on all ten 1024² fields along both axes; 1.009 in the files after rounding | yes |
| Trips falling farther than they travel, in 4 states (DG2) | 0 of 262,144 in each | 0, 0, 0, 0 | yes |
| Held: median fall/length, share ≥ 0.95, share ≥ 0.99; warm median (DG2) | 1.00, 84%, 74.6%; 0.09 | 1.000, 84.0%, 74.6%; 0.088 | yes |
| Crater: floor's distance from the drop; downtown above the floor, as price and drawn; width (DG4) | 3.9 km; 43.8 and 29.6 km; 116 km | 3.86 km; 43.83 and 29.56 km; 116.0 km | yes |
| The guess (DG5) | 4.0 → 23.9 km | 3.99 → 23.93 km (16,210 homes) | yes |
| Held trip ending in its own place (B4, DG12) | 72% | 72.4% of all homes; 70.1% of 1,000 by DG12's method | yes |
| Held trip's fall over its length (0.3, DG12) | median 0.96 on a 0.2 km grid | median 1.000 (p10 1.000) on the exact land | yes, and exactly |
| Price of keeping to one's own road, above the land (0.3, DG9) | held 1.3 km (p90 4.9); warm 0.1 km (p90 1.7) | held 1.32 km (p90 4.79); warm 0.03 km (p90 1.57); exact land, 1,000 homes | yes in kind; DG9's warm 0.1 comes from its grid |
| Default home's hollow (4.1) | 4.5 km deep, about 9 km across | rim 3.1 to 5.2 km above the floor (median 4.2); 8.6 km across (equal area) | yes, roughly |
| Kennedy (4.1, 6) | 3,509 footprints; 3.03-mile corridor | 3,513 rings, 4 of them courtyards (wound the other way, each inside a footprint), so 3,509; 3.031 miles | yes |
| **Seminole ↔ Orange at β = 0.1 (6, R7 D5)** | **5,806 each way; 16 and 45 places** | **5,774 each way; 16 and 45 places** | **no:** same cause as homes per place |
| Sun azimuths on 20 December (3, 4.4) | 117° and 243° | 116.9° and 243.1° (116.4° and 243.6° with refraction) | yes |
| Vertical scale (0.3) | tan 34° = 0.6745 | 0.67451 | yes |
| Box (4.1) | 211 × 226 km | 210.7 × 225.7 km | yes |
| LOW: when the front reaches the camera; the sun's angle from the view (B0, 4.4) | 5.5 s; 47° right | 5.49 s; 47.0° | yes |

**Not checked, because the preview draws none of them:** σ₂² = 0.9562; the timings (DG6–DG8); the chain (R7 D10, D11); CM A4's slopes; the study discs and the other works' counts; the Census numbers.
