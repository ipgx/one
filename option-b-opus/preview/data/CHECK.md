**Every figure from CONCEPT.md that the preview draws or prints reproduces exactly; the preview uses L0 = 3.5 (the concept's value), where DF2's dawn fields used 3.44 (direction-2 fix 8a).**

# Preview data: what is here and what was checked

From the preview builder, Option B, 21 December 2026, redone as `reviews/preview-look.md` requires ("regenerate `preview/data` from DF2's computation, and redo `CHECK.md` against the final CONCEPT.md").

**How it was made.**
- I copied DF2's `_scratch/director-final-2/world.cjs` to `_scratch/preview-build/world.cjs` and ran it with `L0=3.5` (141 s).
- I added only one line, at the end: it saves the held potentials g (base and moved) and the whole dawn order, which DF2's `world.json` leaves out.
- The run reproduces DF2 byte for byte: `hf-base01.f32`, `hf-move2.f32`, `tile-home-base01.f32`, `beads.f32`, `land.u8` and `routes.json` are identical. `world.json` matches in every block except `trips.dawn`, whose home height depends on L0.
- `_scratch/preview-build/pack.cjs` packs the run into `repose.json` and runs every check below. Its report is `_scratch/preview-build/pack-output.txt`.

## Files

| File | Size | What it holds |
|---|---|---|
| `repose.json` | 1.82 MB | Everything the preview draws (below). |
| `repose.js` | 3 KB | `loadRepose()` decodes it into typed arrays; `heightAt(field, box, x, y)` is bilinear. No dependencies. |
| `land.json`, `world.json`, `load.js` | 1.33 MB | The first data keeper's files, built on the old places. Kept only because the three look sketches load them. Their numbers predate the final concept; their check is now `Delte_This/preview-data-v1/CHECK.md`. |

**Inside `repose.json`.**
- **Coordinates.** Km east (x) and north (y) of downtown Orlando (−81.379, 28.541). Grids run south to north and west to east. Height drawn = price × `V` (0.6745 = tan 34°).
- **`fields`.** The land H(x) in km of price, gauged to mean 0 over land.
  - `base01` and `move01` are the real morning before and after the move, at 1024².
  - `base02`, `base05` and `base1` are the rungs between, averaged to 512².
  - Stored as Int8 steps of a 10 m or 5 m rounding.
- **`tile.base01`.** The real morning near the home: 24 km square at 512² (47 m), from DF2's 1024² tile.
- **`mask`.** 1024². 1 = land; 0 = the Atlantic and the land outside the counties.
- **`labels`.** At 1024², for the held land and for the moved held land: which place's cone is lowest at each cell centre.
- **`places`.** 512 centres, homes per place, the held potentials `g2` and `g2Move`, and the dawn `order`.
- **The rest.**
  - `home`, the three road `routes` and `trips`.
  - `hollow`, `move`, `crater`, `guess` and `stay`.
  - `caps`: each state's highest home price + 2 km.
  - `beads`: 16,474 grains, each with its home and the place its home's land falls to.
  - `work`: Kennedy's 3,513 rings and its corridor, from `data/plate-kennedy.js` via the old `world.json` (they do not depend on the places).

## What the page computes from it

- **The held land** is drawn as its closed form, min over places of (|x − c_j| − g_j). On the GPU it is the lowest of the 3 × 3 labels around a point.
- **First light** is staged. Each place digs a straight cone, |x − c| plus a shift that falls from L0 to 0 over 0.6 s. Rows arrive in DF2's order (the home's place 91 first, then by straight distance from the home) on the concept's schedule: 1.6 s, then k(t) = round(512 ((t − 2.6)/4.9)²). The land is softmin₂(L0, the arrived cones).
- **A constant shift and a minimum of 1-Lipschitz pieces keep the law.** The real dawn digs by road; a straight cone is a little wider. That is what the page's note means by "staged".
- **At the settle** the dawn mixes into the held land plus `align`, the mean over place centres of the dawn's floor minus the held floor.
- **The far land** is capped: softmin₂(H, cap), with one constant per frame, mixed with the same weights as the fields.

## Checks (pack.cjs, and the runs it repeats)

| Check | Result |
|---|---|
| Slope along both axes, every stored field and the tile | 1.0000 in each (the law holds after the Gaussian and the rounding) |
| Largest Int8 step (must be ≤ 127) | 23 (1024² fields), 89 (512² rungs), 24 (tile) |
| Rounding error | at most 5.0 m (1024²), 2.5 m (512²), 1.0 m (tile) |
| Gaussian on `base01`, `move01` and the tile (σ = 1.25 cells: 0.26 km, 59 m), to soften road grooves the screen cannot hold | moves the land by at most 0.328 km of price; a positive kernel keeps the slope law |
| 3 × 3 labels against all 512 places, 200,000 random points each | 0 misses, held and moved |
| Held field (DF2 `hf-base2`) minus the cones, over land | median −0.012 km, p99 0.456, \|max\| 0.757 (DF2 `cones`: −0.012, 0.455, 0.761) |
| The same with a soft minimum of the cones (β = 2) | median 0.023, p99 0.573: a worse fit, so the page keeps the hard minimum |
| Moved held field minus its cones | median −0.007, p99 0.476 (DF2: −0.007, 0.475) |
| Holes in the county mask not joined to the sea, filled as land | 47 (174 cells, 7.9 km²); CONCEPT counts 47 |
| Grains falling into the visitor's hollow | 1,220 of 16,474 |
| `align` | 7.792 km (DF2: 7.802 against its road-shaped dawn) |

## Against CONCEPT.md

| Figure (CONCEPT section) | Concept | Here | Holds |
|---|---|---|---|
| Trips; places (4.1, 7.1) | 262,144; 512 | 262,144; 512 | yes |
| Homes per place (7.1) | median 445, p10 163, p90 926 | 445, 163, 926 (min 25, max 2,306) | yes |
| L0, the plain at first light (7.3, 9.3) | 3.5 km of price | 3.5 | yes |
| First row, then the order (3 B0) | the home's own place, then by distance | place 91, then 381, 180, 465, 269, 504, … | yes |
| Default hollow: place, across, rim above floor (4.1) | 180; 4.5 km; 2.15 km of price (1.45 drawn) | 180; 4.496; 2.147 (1.448) | yes |
| Grains poured into it (4.1) | 1,220 | 1,220 | yes |
| Released trip by road; rise from home to job (9.1 L3) | 34.2 km; rises 9.7 km | 34.206; −6.379 − (−16.035) = 9.656 | yes |
| Held trip: straight run and its fall (0.3, 9.1 L6) | falls exactly its length | 2.038 km run, 2.039 km fall (exact prices) | yes |
| Held: trips in their own place (2) | 81.0% | 81% | yes |
| The move (3 B5, 7.5) | 16,006 jobs, 44 km, 34 places; total unchanged | 16,006; 43.921; 34; 262,144 | yes |
| The crater (0.3) | floor 4.3 km from the drop; downtown 39.5 km of price (26.7 drawn) above; 93 km across | 4.259; 39.536 (26.667); 92.6 | yes |
| The guess's answer (2, 3 B6) | 5.5 → 7.8 km | 5.49 → 7.802 | yes |
| Kennedy (6) | 3,509 footprints; 3.03-mile corridor | 3,509 footprints, 3,502 with area (the page draws these; 7 rings collapse to a line); 3.031 | yes |
| Vertical scale (4.3) | tan 34° = 0.6745 | 0.6745 | yes |
| Sunrise azimuth, 20 December (3) | 117° | 116.9° (the page computes today's) | yes |

**Not checked, because the preview draws none of them:** σ₂², the chain and its trades, the Seminole–Orange flows, the timings, the studies and the other works.
