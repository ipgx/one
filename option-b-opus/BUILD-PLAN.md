# Build plan: Repose

Option B (MASS). The director's plan for the builder, hire 2 of 3, 20 December 2026, before the red team. Read it with `CONCEPT.md` (what and why) and `PRINCIPLES.md` (what governs).

**Do not start building until the owner has approved this option.** `../HOLD-BUILD.md` holds the build until the workflow is run with `ownerApproved: true`.

Every number here is decided. If one proves wrong in practice, change it in this file, say why in `BUILD-LOG.md`, and keep the concept.

Keys:
- R1–R7: research notes. CM: the mathematician's concept. FD: the fired director's files in `Delte_This/fired/`; this plan reuses FD's BUILD-PLAN §3 (the computation, the chain and its tests), §9.8 (pitfalls) and the style of its acceptance checks, as the gate asked (`reviews/direction-1.md`).
- DF: `_scratch/director-final/`. DG: `_scratch/director-2/`, this pass's measurements and the look model. The look model (`look2.html`) is raw WebGL2 written to judge forms, not shader code to copy; its known faults are listed in §2.6.
- L01–L15: the look frames, `concepts/look/`. L1–L16: the lines, CONCEPT §9.1.

Static files only, run from `python -m http.server`. three.js r170 from `vendor/three/` through an import map, for the renderer, cameras and buffers; the land and its passes are custom `ShaderMaterial`s and raw render targets. WebGL2 only. Nothing downloaded. No precomputed data file is shipped: every field is computed in the visitor's browser from `data/`.

---

## 1. Files and modules

```
option-b-opus/
  index.html                  the experience (the old index.html moves to Delte_This/index.original.html)
  plain.html                  untouched, byte for byte
  map.html                    kept; its 12 links to index.html re-pointed to plain.html (same anchors)
  css/repose.css              every style of the experience (the existing css/ files stay for plain.html and map.html)
  fonts/JetBrainsMono-400.woff2   copied from films/nli/assets/fonts/ (a copy inside the folder, not a download)
  js/repose/
    main.js                   boot, route choice, renderer, frame loop, window.__repose hooks
    route.js                  capability tests; DESKTOP-3D, PHONE-GPU, PHONE-CPU or FLAT-2D, and the REDUCED modifier
    data.js                   decoders for COVER, COUNTIES, PLATES, STUDY_PLATES, OC_SEGMENTS, SF_MOCK; toM, unplate, parsePath (R5 §2.3)
    sample.js                 mulberry32; alias sampling of homes by length × lanes (seed 20261220)
    loop.txt                  THE sixteen lines (CONCEPT §7.2): the single source for display, Worker and tests
    places.worker.js          graph, 20 m snapping, farthest-point places, cells, homes per place, intrazonal costs, routes (Dijkstra with predecessors)
    rows.worker.js            single-source Dijkstra rows, east to west; keeps its places' full node distances (Uint16, decametres); computes partial log-sum-exps for prices
    loop.worker.js            compiles loop.txt; the harness; the ladder; σ₂²; cross-ratio watch; county flows; edited code
    land.worker.js            combines partial prices into node prices Hn; rasterises road seeds for the land and the tile; CPU chamfer fallback
    stats.worker.js           from each readback: count, b, means, own-place share, the visitor's log, accepted swaps per second, the guess's answer
    stone.worker.js           loads plates and segments itself (importScripts) and rasterises the works' stone masks (§2.5)
    sun.js                    solar azimuth of sunrise and sunset for Orlando on today's date (NOAA formula); the beat's sun altitude schedule
    chain-ref.js              the CPU reference for one sweep and the relabel (FD §3.3)
    land-ref.js               the CPU reference for node prices, edge seeds and the chamfer walk; used by tests and the fallback
    cpuchain.worker.js        the CPU chain for PHONE-CPU and FLAT-2D
    gpu/state.js              state targets, sweep pass, relabel pass, readback copy, async readback (FD §3.3)
    gpu/land.js               land fields: seed upload, jump-flood walk, gauge reduction, horizon maps, rung storage and mixing (§2.3, §2.4)
    gpu/terrain.js            the land mesh and the tile mesh, the land material (§2.2)
    gpu/beads.js              the grains near the eye, the pour, the visitor's grain
    gpu/lines.js              the route, the standing thread and level, the move's ring and line, the guess mark (screen-space ribbons)
    gpu/sky.js                sky dome, sun disc
    camera.js                 rests (CONCEPT §3), log-distance paths, the hand descent, the GRAIN rule, free look, cuts with crossfade
    beats.js                  the state machine of §5, the beat clock, pause, autopilots
    words.js                  every visible string of CONCEPT §9, exactly; number words; formats; place names for A
    ui.js                     overlay DOM: words, count, signature, controls, the one readout, code band (editable), guess line, live region
    records.js                fetch and clean plain.html sections; study records; the check record; the index
    proof.js                  the mathematics band (CONCEPT §9.3) with the live slope and fall checks
    input.js                  pointer grammar (hold, move, look, click, descent, guess), keyboard (event.code), focus order
    sound.js                  Web Audio (CONCEPT §4.7)
    quality.js                tiers, frame-time monitor, persistence
    mark.js                   localStorage key repose.v1
    section.js                the PHONE-CPU and FLAT-2D renderer: Monge's second projection (canvas 2D)
  tests/
    run.mjs                   runs every *.test.mjs, exits 1 on any failure
    loop.test.mjs  chain.test.mjs  move.test.mjs  land.test.mjs  data.test.mjs  words.test.mjs   (§3.7)
  BUILD-LOG.md                the builder's running log
```

No other libraries. Never use `EffectComposer`, GSAP, Lenis or any scroll library. All world text is HTML.

---

## 2. The render pipeline

### 2.1 Renderer and frame order

`THREE.WebGLRenderer({ antialias: tier ≤ T1, powerPreference: 'high-performance', alpha: false })`, `outputColorSpace = SRGBColorSpace`, `toneMapping = ACESFilmicToneMapping`, exposure 0.8 (the look model's curve, L01–L15). Per frame, in order:

1. **Sweeps** of the chain (`gpu/state.js`), at the beat's rate (§3.4).
2. **Land work**, only on frames where it is due: a jump-flood walk for a new field (§2.3), a gauge reduction, a horizon map (§2.4).
3. **Sky** (`gpu/sky.js`), depth test off.
4. **Terrain**: the land mesh, then the tile mesh (`gpu/terrain.js`), depth test on.
5. **Beads**, then **lines** (`gpu/beads.js`, `gpu/lines.js`).
6. The canvas is `aria-hidden`; the overlay DOM sits above it.

### 2.2 The land material (`gpu/terrain.js`)

**Meshes.**
- The land mesh: a 1024 × 1024 vertex grid over the box (x −113.1 to 97.6, y −100.8 to 124.9 km), plus a 40 km skirt on the three inland sides where the walk continues (§2.3), displaced in the vertex shader from the land texture(s). 512² on T3 and phones.
- The tile mesh: 1024 × 1024 vertices over 24 km centred on the current focus (the visitor's home from B3; the work at WORK; the crater's rim at RIM), 512² over 16 km on T2 and phones. The land mesh discards fragments inside the tile's box shrunk by 50 m; seams agree because both are the same function.
- Height: `z = REPOSE_V × mix(H_lo, H_hi, w)`, `REPOSE_V = tan(34°) = 0.6745`, where H_lo and H_hi are the two rung fields that bracket the current β and w is the position of ln β between them (§2.3). During dawn, z is the dawn field (§5.2, B0). Sea cells (LAND = 0) are set to the sea level: the land's lowest value minus 0.3 km.

**Fragment shader** (all lighting in linear space; the look model's values, which produced L01–L15):
- **Normal** from central differences of the mixed height at a footprint of max(0.75 texel, 0.0006 × distance), the tile's texture inside the tile.
- **Slope** s = |∇H| in km of price per km (1 is the limit).
- **Albedo** (0.66, 0.50, 0.33) × (0.93 + 0.14 × noise(p / 0.9 km)).
- **Grainflow streaks** where s > 0.85, fading in to 0.98: albedo × (1 + 0.16 × (noise(across / 18 m, along / 600 m) − 0.5)), the across coordinate perpendicular to the fall line; only within 3 km of the eye. In the held state, on walls whose place receives trips, the streak pattern advects downhill at 40 m per second (the held morning flowing, CONCEPT §4.2).
- **Ripples** where s < 0.55 (fading 0.55 → 0.9), within 14 km: the normal tilted by 0.22 × cos(phase) along the wind vector (0.8, 0.6), phase = (p · wind) / 60 m + 2.5 noise(p / 350 m) + 1.2 noise(p / 110 m).
- **Light:** sun colour (1.0, 0.70, 0.45) × 3.6, fading to 0 as the sun's altitude goes from +3.4° to −1.7°; sky ambient (0.16, 0.24, 0.42) × (0.55 + 0.45 nz) × 0.75; warm bounce (0.55, 0.36, 0.22) × 0.16 × (0.5 − 0.5 nz) × shadow + (0.30, 0.20, 0.12) × 0.05. Shadow from the horizon map (§2.4).
- **Glints:** on a 4 m cell hash, a facet normal perturbed by 0.6; contribution sun × pow(dot(facet, half), 1200) × 30 for 3% of cells, within 6 km of the eye, view-dependent only (never on a clock).
- **Stone** (the works, §2.5): albedo (0.085, 0.080, 0.075) for footprints and discs, (0.20, 0.19, 0.17) for lines and rings.
- **The coast's cut face:** where a land cell meets a sea cell, the mesh drops vertically to the sea level; that face is shaded with horizontal strata: albedo × {0.85, 1.0, 0.92} in bands 0.4 km tall.
- **Sea:** (0.015, 0.03, 0.045) mixed with the sky's reflection by Fresnel (0.03 + 0.97 (1 − cos)^5) × 0.7.
- **Aerial perspective:** f = 1 − exp(−d / 420 km × (0.35 + 0.8 e^(−z/9 km))), toward the sky's horizon colour in the view direction × 0.85, capped at 0.9.

### 2.3 Land fields (`land.worker.js`, `gpu/land.js`)

A **field** is the land for one β and one job state. Fields are made for the five rungs (β = 0.1, 0.2, 0.5, 1, 2) of every job state the visitor reaches (dawn = b = a; after each move). Making one field:

1. **Node prices** (CPU). `loop.worker` posts ln v_j for the rung. Each `rows.worker` holds the full node distances of its own places (Uint16 in decametres, 10 m resolution; 31,757 × K/W values) and returns, per node, the partial maximum and partial sum of exp(ln v_j − β d(n, j) − max) over its places. `land.worker` combines them: Hn(n) = −(1/β)(max + ln Σ). Places with b_j = 0 are skipped. Measured: 0.22 s for 31,757 nodes × 512 places in one Node thread (DG6).
2. **Edge seeds** (CPU, `land.worker`). For every edge (a, b) of length ℓ, sample at half-cell steps; the seed value at fraction t is min(Hn(a) + tℓ, Hn(b) + (1 − t)ℓ); write the minimum per cell into a Float32 grid (∞ elsewhere), for the land grid and, when a tile is needed, for the tile's grid (road samples from the tile's box plus a 10 km margin; seeds outside the tile are carried to its nearest border cell with the walk added, as `tile.cjs` does). About 160,000 samples; under 20 ms.
3. **The walk** (GPU, `gpu/land.js`). The seed grid is uploaded as RGBA32F (seed x, seed y, seed value, flag). A jump flood: passes with step k = 512, 256, …, 1 cells, then k = 2 and k = 1 again; in each pass every cell looks at itself and its 8 neighbours at offset k and keeps the seed that minimises |x − seed| + value. A last pass writes H(x) = |x − seed| + value into an R32F field. About 0.1 ms a pass at 1024² (estimate); 12 passes.
4. **The gauge** (GPU). Mean over land cells by a chain of 2 × 2 reductions to 1 × 1 (R32F), read back asynchronously; the field's shader offset is set so every field's land mean equals the dawn's cold field's mean (P3).
5. **The horizon map** (§2.4).

**Rung storage.** Desktop: five land fields (1024², R32F, 4 MB each) and five tile fields (4 MB each) for the current job state, plus the previous job state's five land fields kept until the next move settles (to animate the settling): 60 MB. Phones: 512² and 512², 1 MB each.

**Mixing.** w = (ln β − ln β_lo) / (ln β_hi − ln β_lo); the vertex shader reads both bracketing textures and mixes. Holds and warming are therefore continuous.

**The settling after a move** (CONCEPT §3, B5). The loop worker posts u, v after passes 1, 2, 3, 4, 5 and 6 (300 ms apart) and then every 10 passes until converged; each post makes a β = 0.1 field (steps 1–5, about 0.3 s each) and the land mixes from the previous post's field to the new one over 0.3 s. The visitor sees the land settle pass by pass.

**CPU fallback** (no float render targets, and the test reference, `land-ref.js`): a two-pass chamfer with a 7 × 7 causal mask over the grid, repeated until nothing changes (DG `dune.cjs`): 2.63 s at 1024² and about 0.7 s at 512² in Node (DG6).

### 2.4 Shadows (`gpu/land.js`)

A **horizon map** per field and sun direction: an R8 texture at the field's resolution, each texel marching toward the sun over the field (64 steps, step growing 3.5% a step from 20 m), keeping the minimum of 14 × (height above the field) / distance, smoothstepped to [0, 1]: a soft shadow edge, not stair-steps. Computed once per field per sun direction (about 1 to 2 ms at 1024², estimate). While the sun moves (B0, B8) or the land changes (dawn, settling), it is recomputed every frame at half resolution; during holds the two bracketing rungs' maps are mixed like the heights.

### 2.5 The works in stone (`stone.worker.js`)

`stone.worker` loads, with `importScripts`, after L1: `data/studies.js`; the six `plate-*.js` files; `data/study-plates.js`; `data/segments.js`; `data/mock-shareflow.js`. It decodes paths with `parsePath` and `unplate` (R5 §2.3) and rasterises, per work, a stone mask (R8: 255 footprints and discs, 160 lines and rings) in an OffscreenCanvas aligned to the land grid (2048² for the whole box) and to the tile when the tile covers a work. Kennedy's 3,509 footprints rasterise to 3,513 rings (`tile.cjs`). Held studies: the disc's rim only (a 60 m ring), nothing inside. Wylder Parkway: an arrow of stone at the box's southern edge pointing south. ShareFlow: the 175 segments with v/c > 1.0 in `SF_MOCK`, 40 m wide.

### 2.6 What the look model got wrong (fix in the build)

- **Stair-stepped shadow edges and crests** (L04, L09, L11): the look model marched shadows over a bilinear 0.21 km field per pixel. Use the horizon map (§2.4) with its soft edge, and the tile near the eye.
- **Flat walls in shadow** (L07): the sky ambient was constant. Add the bounce term (§2.2) and the grainflow streaks.
- **Ripple moiré near the eye** (L07, phone sheet): band-limit the ripples by the pixel footprint (fade them out where 60 m spans less than 4 px).
- **The sea level and the coast** were not drawn as cut faces. Draw them (§2.2).
- **Beads** were fixed points; the pour (B4) is not in any frame.

### 2.7 Beads and lines

**Beads** (`gpu/beads.js`): one `THREE.Points` over the grain state (N vertices, positions from `texelFetch` of HOMEPT and STATE); grains farther than 9 km from the eye (5 km on phones) are culled in the vertex shader. Size `clamp(1.08 / distance_km, 1.2, 5) px`, shaded as a lit sphere, pale (0.95, 0.82, 0.62). Position: the home point on the land, or, during a pour, the point at fraction `phase` on the straight line from home to the job place's centre, on the land (z = the land's height there + 6 m). The visitor's grain: 9 px, cobalt, always drawn.

**Lines** (`gpu/lines.js`): screen-space ribbons (two triangles a segment, offset in clip space), cobalt #3D8BFF, unlit:
- **the route**, 3 px (2.5 px on phones), draped on the land at +10 m; drawn depth-tested at full strength, then without depth test at 35% so the parts behind crests stay visible;
- **the standing thread**, 1.5 px, vertical from the job's land point to + route km × `REPOSE_V`;
- **the level**, 1 px, horizontal from the home's land point to the thread, at the home's height;
- **the move's ring** (radius 10 km around A, on the land) and **line** (A to the pointer), 2 px;
- **the guess mark**, 2 px vertical at A, with its km as HTML beside it.

---

## 3. The live computation and its tests

### 3.1 Places, homes and costs (FD §3.1, unchanged except where marked)

**Projection.** Origin O = (−81.379, 28.541); KX = 111.320 × cos(28.541°) = 97.79 km per degree; KY = 110.54 km per degree. The box is x −113.1 to 97.6 and y −100.8 to 124.9 km.

**Graph** (`places.worker.js`). Decode `COVER.roads` at k = 10⁴; nodes keyed by exact integer coordinates; snap every chain end to the nearest other chain's segment within 20 m; keep the largest component. Expect 31,757 nodes, 31,737 edges, a largest piece of 31,727 nodes (DG).

**Places.** Farthest-point sampling by straight-line distance over the largest component, starting at the node nearest (0, 0). K = 512 on the desktop; 256 in PHONE-* and FLAT-2D. Place 0 is downtown.

**Cells.** One multi-source Dijkstra run gives `lab[node]` and `dist[node]`.

**Homes** (`sample.js`). Seed 20261220. An alias table over segments weighted by length × lanes; each sample is a segment and a uniform t along it; its place is the `lab` of the nearer end. **Changed from FD:** the home is drawn at the road point itself (no offset): in this world the roads are the floors of the land's valleys, and the grains lie in them (L06). a_i counts samples per place; b = a until a move.

**Intrazonal cost.** c_ii = 1.36 × Σ(dist · lk/2) / Σ(lk/2) over the cell's edge ends (CM §7.1).

**Rows** (`rows.worker.js`, a pool of `clamp(navigator.hardwareConcurrency − 2, 1, 4)`). Places sorted by centre x, descending (east first), dealt round-robin. Each worker keeps its places' distances to every node as Uint16 decametres (32.5 MB in all on the desktop) and posts `{ place, row: Float32Array(K) }` per place. The diagonal of C is always c_ii. Expect 7.4 ms per row in Node (DG8): about 1 s on four workers.

**The route** (on demand, `places.worker`): the **best access** first: over road samples every 0.1 km within 6 km of the home point, the one minimising |home − r| + d(r, job centre), with d from the rows' node distances interpolated along the edge (DG10's `access`); then Dijkstra from that road point to the job place's centre, with predecessors. The route is the straight walk plus the polyline; its length is the sum. **The held trip** goes to the place j, among the 8 nearest centres, that minimises (best access to j) − g_j at the held rung, g_j = ln v_j / β (DG12). The drive's length must equal the row value to 10⁻⁶ km (T-network).

### 3.2 The loop and its harness (`loop.worker.js`) (FD §3.2 with a new ladder)

- **Compiling.** `const morning = new Function(text + '\nreturn morning;')()`, `text` the fetched `js/repose/loop.txt`. The page shows the same text; the Node tests read the same file.
- **The harness** (about 50 lines, shown in the mathematics band) calls `morning(a, b, C, beta, passes, u, v)` with u and v as copies (R7 §2) and measures the error after each call: Σ|r_i − a_i| / N.
- **The dawn order.** As soon as all rows exist: solve at β = 2 from u = v = 1 to 10⁻³ (DG8: 140 passes, 0.15 s); post; then warm down the ladder, each rung warm-started from the one above: β = 1 and 0.5 to 10⁻³, 0.2 to 10⁻⁵, 0.1 to 10⁻⁵ (DG8: 0.92 s in all); keep (u, v) at 0.1 as `balance0`.
- **After a move** (`{cmd: 'move', b}`, b measured by the stats Worker): u, v ← copies of `balance0`; post after passes 1 to 6 and every 10 passes to 10⁻⁵ at β = 0.1 (§2.3, the settling); then rungs 0.2 (10⁻⁵), 0.5, 1 and 2 (10⁻³), each warm-started from the rung below (DG7: all five in 2.6 s in Node, means within 0.01 km of 10⁻⁴ solutions). The new 0.1 balance becomes `balance0`.
- **σ₂²** (power iteration with deflation on diag(a)^−½ P diag(b)^−½, 300 iterations), the cross-ratio watch, the county flows and edited code: FD §3.2, unchanged.
- β stops at 2 per km: `exp` never underflows in Float64.

### 3.3 Prices and the land (`rows.worker.js`, `land.worker.js`, `gpu/land.js`)

The method is §2.3, steps 1 to 5, and CONCEPT §7.3. Its reference is `land-ref.js`, which must reproduce DG's `dune.cjs` ground field on the real network (T-land below).

### 3.4 The chain (FD §3.3, unchanged)

The sweep pass, the canonical (lo, hi) order, the uint hash, the CPU seed schedule, `chain-ref.js`, the relabel pass, the copy pass and async readback are FD BUILD-PLAN §3.3 word for word, with one change: the state's fourth channel holds the grain's **pour phase** in [0, 1] (0 at home, 1 at the job's centre), advanced by a pass at 0.5 a second while a hold pours (B4) and returned at 0.5 a second after release. The height pass is removed (no grain hangs in the air).

**Rates** (sweeps): dawn 4 a frame; rest 8 a second; holds 16 a frame; releases 8 a frame for 2 s; after a move 16 a frame until the gap between the grains' and the loop's trip-length profiles is at most 1.2 × the expected noise.

### 3.5 The move (FD §3.4, unchanged in method)

Press on land inside the box at A; drag; release at B at least 5 km of ground from A; Q = the place nearest B; sources = places other than Q whose centres lie within 10 km of A. If no source holds a job: *"Nothing to move there."* for 3 s. Apply: the relabel pass; the next readback measures b (assert sources 0, Q + M); D = Σ b_j C[j, Q] / M; the line *"Moved {M} jobs {D} km. The total stays the same."*; post `{cmd: 'move', b}`; store the move in the mark. Keyboard: M, arrows (5 km a press), Enter, Esc. The autopilot's move: A = place 0's centre, B = 40 km at bearing 160°, animated over 1.5 s (DF3: M = 16,842, D = 51.8 km).

### 3.6 Statistics (`stats.worker.js`)

From each readback (job for every grain): the count (grains with 0 ≤ job < K, which the UI shows); b_j; the mean trip and own-place share; the visitor's trip km with a change log; accepted swaps per second; the Seminole/Orange flows; the profile gap against the loop's; and, after a move and a second hold, **the guess's answer**: the mean road km of trips from homes within 10 km of A in the held (β = 2) loop table (DG5's method: 23.9 km for the autopilot's move, 4.0 before it).

### 3.7 Correctness tests

Run with `node tests/run.mjs`. All must pass before any screenshot round. FD §3.6's tests are kept: T1–T8, T-rate, T-softmax, T-attention, T-hash, T-xor, T-canonical, T-conservation, T-equilibrium, T-network, T-data, T-words. T-q, T-offset, T-landing and T-warm's rod clauses are removed with the features they tested. New:

| Test | Checks |
|---|---|
| T-land | `land-ref.js` on the real network (K = 512, b = a) reproduces DG's fields: at β = 0.1, the ring means of CONCEPT §0.3 within 0.2 km (downtown −18.5, 25–35 km −9.4, 85–95 km +0.4 relative to the land's mean); at β = 2, the core's p10–p90 spread within 0.2 km of 4.24. |
| T-lip | For every land field the build makes in a full autopilot run (dawn, five rungs, moved, five moved rungs): over all pairs of neighbouring cells (axes and diagonals), |ΔH| ≤ |Δx| × 1.0001 + 10⁻⁴ km. |
| T-fall | For every grain in states warm, held, moved-warm, moved-held: on the network's prices, Hn(home) − Hn(job centre) ≤ road length + 0.01 km, violations 0, and held the median fall/length ≥ 0.99 with ≥ 80% at 0.95 or more (DG2: 1.00 and 84.0%); on the land, H(home) − H(job centre) ≤ walk-and-drive length + one grid cell, violations 0 (DG10). |
| T-gauge | The land mean of every field equals the dawn cold field's within 10⁻⁶ km after the gauge. |
| T-ladder | After the autopilot's move: all five rungs solve within 10 s in Node; means at β = 0.1 and 2 equal 20.57 and 8.64 km within 0.02 (DF3, DG7). |
| T-crater | After the autopilot's move, held (β = 2): the field's lowest land cell lies within 6 km of B; downtown's land (0–3 km) stands at least 38 km of price above it (DG4: 43.8); the region more than 6 km below the median has an equivalent diameter between 90 and 140 km (DG4: 116). |
| T-guess | The guess's answer for the autopilot's move is 23.9 ± 0.5 km held, 4.0 ± 0.3 before (DG5). |
| T-jfa | On the real network, the GPU walk equals `land-ref.js`'s chamfer within 0.05 km of price at 99.9% of 10,000 random cells (run in the browser by `selfTest`). |
| T-route | Five random routes: the drive's polyline length equals the Dijkstra distance to 10⁻⁶ km; the walk is at most 6 km. Held, over 1,000 random homes, each held trip's land fall over its length has median ≥ 0.95 and p10 ≥ 0.85 (DG12 on the look model's coarser grid: 0.958 and 0.880). |

In-browser checks, through `window.__repose.selfTest()`, run by `?test=1` or `eval`. Any failure prints `console.error`, so `shoot.mjs` exits 1: T-parity and T-gpu-conservation (FD §3.6), T-jfa, and a slope audit of the current field.

---

## 4. Data loading

1. **`index.html`** contains, in order: `<link rel="stylesheet" href="css/repose.css">`; the import map `{"imports": {"three": "./vendor/three/build/three.module.js", "three/addons/": "./vendor/three/examples/jsm/"}}`; `<script src="data/cover.js"></script>`; `<script src="data/counties.js"></script>`; `<script type="module" src="js/repose/main.js"></script>`; a `<noscript>` paragraph linking to `plain.html`; the overlay DOM skeleton (words, count, signature, controls, the hidden live region).
2. **`main.js`**: choose the route (§9.1); build the renderer; compute the land mask from `COUNTIES` (point in polygon at cell centres, as `dune.cjs`); draw the first frame: the plain at level L0 (any constant) with the sun at −1.0°. Target: first frame under 1.0 s after `DOMContentLoaded` on localhost; hard limit 3 s (A1).
3. **Then, in parallel:** sample N homes (`sample.js`) and upload HOMEPT; start `places.worker` (graph, places, cells, homes per place, intrazonal costs); it sends the CSR arrays to the row pool.
4. **Rows stream in**, east first. When all exist: `loop.worker` solves the cold morning and warms down the ladder (§3.2); `land.worker` and `gpu/land.js` make the cold field first, then the four warmer rungs (§2.3). The dawn wave starts when the cold field exists (§5.2, B0).
5. **When L1 appears**, `stone.worker` loads the plates and studies (§2.5). The main thread loads `studies.js` too, for the index.
6. **`plain.html`** is fetched in an idle callback after 20 s, or at the first record open, and parsed once (§6).
7. **Fonts.** `@font-face { font-family: "JetBrains Mono"; src: url(../fonts/JetBrainsMono-400.woff2) format("woff2"); font-display: swap }`. The voice uses installed serifs and loads nothing.
8. **Workers are classic.** The first line of each is `self.window = self;`, then `importScripts(...)` (R7 §4).

---

## 5. The beats as a state machine

### 5.1 The beat clock

The beat clock advances only while the page is visible, *Pause* is off, and no record, index or mathematics band is open. **It also waits for computation:** a state whose entry needs a field, a ladder or a route that is not ready holds its entry until it is, and every later time shifts by the same delay. Every state's entry and exit is logged to `window.__repose.beatLog()` with the clock, the wall time and the enabled inputs.

### 5.2 The states (DESKTOP-3D, normal motion)

Times are beat-clock seconds at entry for a visitor who acts when invited; brackets give the passive visitor's. Camera rests are CONCEPT §3's table.

| State | Entry | What happens | Inputs | Exit |
|---|---|---|---|---|
| **B0 PLAIN** | 0.0 | LOW; the plain; sun −1.0° → +1.5° by 2.0 s; count, signature, controls | look-drag | 1.5 s and the cold field ready |
| **B0 WAVE** | 1.5 | the front from x = +97.6 km westward at 33.9 km/s; each place opens over 0.6 s (smoothstep) when the front passes its centre: z = L0 + (H_cold − L0) × open(place), with L0 the cold field's 70th percentile within 50 km of downtown and each cell keyed to the place of its jump-flood seed; boom at 5.5 s; sun to +4.5° by 6.5 s | look-drag | the front at the west edge (7.7 s) |
| **B1 WARM** | 6.5 camera, 7.7 land | camera LOW → HIGH over 5.5 s; β: 2 → 1 → 0.5 → 0.2 → 0.1, 0.9 s a rung, mixing (§2.3); sun to +8° by 12 s | none | β = 0.1 and the camera at HIGH (12.0) |
| **B2 LAW** | 12.0 | L1 at 12.0; L2 at 15.5; the invitation at 19.0 | click land (home), Enter, look | a home (or 25.0 dealt) |
| **B3 DESCENT** | home | the grain turns cobalt; *Scroll down to your grain.*; the hand dollies HIGH → GRAIN along a fixed curve, s += 0.1 a wheel notch, ↓ or 100 px of drag, eased with τ = 0.25 s; after 3.0 s without input, s → 1 over 5.0 s | wheel, ↓, drag | s = 1 |
| **B3 TRIP** | GRAIN | the tile at the home; the route draws over 1.2 s; the grain slides 2.0 s; the trip stands 0.4 s later (rising over 1.0 s); L3 0.4 s after it stands | look, hold not yet | L3 + 4.5 s (38.0) |
| **B4 INVITE** | 38.0 | *Hold anywhere: the morning if only distance mattered.* | hold | a hold, or 46.0 (*"Holding it for you."*, 4.0 s autopilot hold) |
| **B4 HELD** | hold | β 0.1 → 2 over 3.0 s; camera GRAIN → CHAMBER over 2.5 s; the visitor's trip → the held trip to the place their land falls to (§3.1); route redraws; pour phase rises; the thread stands at the floor (tip meets the level); sun to +14° over the hold; sound thins to silence; no words | release | release |
| **B4 RELEASED** | release | β → 0.1 over 2.0 s; walls slump; pour returns; camera up 0.8 km; trip redraws and stands; 1.0 s stillness; L4 at +3.0, L5 at +7.5, L6 at +12.0 | hold (again) | L6 + 4.5 s (66.0) |
| **B5 MOVE** | 66.0 | camera to HIGH 4.0 s; the invitation | drag on land, M, hold | a move, or 77.0 autopilot (*"Moving jobs for you."*) |
| **B5 SETTLE** | move | readout line; passes 1–6 at 300 ms with fields (§2.3), then to convergence; the ladder solved behind | hold, look | converged at β = 0.1 |
| **B5 CODE** | settled | the code band slides in; L7 at +1.0, L8 at +5.5; the chain at 16 sweeps a frame | hold, look, code edits | L10 shown and 4.5 s (96.0) |
| **B5 YOURS** | inside CODE | each trade of the visitor's grain redraws its route on the land (visible from HIGH); L9 after the third change or L7 + 12.0; L10 at L9 + 4.5; the code band folds away with L10 | as CODE | with CODE |
| **B6 GUESS** | 96.0 | the guess line and *Skip*; a vertical drag sets the mark at A | drag, ↑ ↓, Enter, Skip | a guess, Skip, or 104.0 |
| **B6 HOLD2** | guess done | *Hold again.*; held: the moved ladder, the crater (L11); RIM on R | hold, R | release, or 110.0 autopilot 4.0 s hold |
| **B6 ANSWER** | release | 2.0 s slump, 1.0 s stillness; the answer line; L11 at +3.0, L12 at +7.5 | hold, R | L12 + 4.5 s (122.0) |
| **B7 TEMPERATURE** | 122.0 | 1.0 s stillness; L13; the one readout for 6 s; L14 at +7.0 with the row step lit; L15 at +14.0; the symbols become links; the role line and links join the signature; *Arrive* appears | everything | none (free) |
| **B8 FREE** | L15 | hold, moves (each re-solves and settles), index, records, mathematics | everything | *Arrive* |
| **B8 RETURN** | Arrive | camera to RETURN over 6.0 s; the sun sweeps to today's sunset azimuth at 6°; L16 1.0 s after rest | index, *Morning again* | *Morning again* → B0 with a new seed and jobs restored |

### 5.3 Reduced motion (any route)

Every camera move is a cut with a 250 ms crossfade; nothing animates longer than 300 ms. B0: the plain for 1.0 s, then a cut to the cold dune sea (the cold field, computed first), then after 2.0 s a cut to HIGH at β = 0.1. B3: the first scroll or ↓ cuts to GRAIN; the trip is shown drawn and standing. B4 and B6: the holds switch between two stills (the warm field and the held field); the chamber is a cut. B5: the settling is two stills. Beads never pour. Every word, record and link is present; *Pause* is always visible.

### 5.4 Autopilots

The dealt home at 25.0 s (weighted by homes); the descent after 3.0 s idle; the first hold at 46.0 s (4.0 s); the move at 77.0 s; the guess skipped at 104.0 s; the second hold at 110.0 s (4.0 s). A fully passive visitor reaches L11 at about 125 s and L15 at about 150 s.

### 5.5 Camera rules (`camera.js`)

- The rests are CONCEPT §3's table. **The GRAIN rule:** among bearings from 90° to 180° in steps of 10° (the sun 117° stays to the right and behind), choose the one whose frame contains the most stone pixels of the nearest work within 12 km of the home; ties go to 120°.
- Paths ease the logarithm of the distance to the target on cubic-bezier(.65, 0, .35, 1), 3 to 6 s, no roll.
- The hand descent (B3) moves along the curve HIGH → GRAIN parameterised by s in log distance; nothing else is scroll-driven.
- Free look: drag on sky, or anywhere when no gesture is bound: ±30° yaw, ±12° pitch, springing back when a beat begins; ← → the same.
- The eye never goes below the land + 50 m; every rest is checked by `restAudit()` (P5).

### 5.6 The phone (PHONE-GPU)

The same states and times. Rests recomposed for 375 × 812 as CONCEPT §10 says (L15). The tile is 512² over 16 km; beads within 5 km; the horizon map 512².

---

## 6. How works open and close (FD §6, unchanged except where marked)

1. **Triggers:** an index row (*Index*, or W); a code symbol's list (`a`, `b`, `km`, `trips`) or the tools note; **a click on stone** (a ray against the land, inside a work's mask); a study row.
2. **On open:** within 0.5 s the record band slides in (opacity 0 → 1 and 24 px → 0 over 500 ms on (0.16, 1, 0.3, 1)); focus moves to the record's `h2`; the beat clock pauses. Behind the band, the camera flies to the work's WORK rest over 4.0 s, the sun easing to 10° (a cut under reduced motion); the tile moves to the work. Opening another record retargets from where the camera is.
3. **The record band** sits on the left: 40% of the width, at least 420 px, full height, flush left, a solid band of oklch(0.20 0.012 245) at 92% opacity, no blur, radius or shadow; 48 px padding; text at most 60 ch, scrolling inside itself.
4. **Content** (`records.js`): FD §6 item 4 word for word (works, tools and About cloned from plain.html with the documented removals; the 26 studies from `STUDIES`; the check record first in the check; images `-s.jpg` with `-l.jpg` in a `<dialog>`; films as `<video controls preload="metadata" poster=…>`, muted until sound is on; every record ends with *This sheet, plainly*).
5. **On close** (Esc, *Back*): the band goes out in 330 ms, the camera flies back over 3.0 s, focus returns to the control that opened the record, the clock resumes.
6. **Under `file://`** the fetch of `plain.html` fails; records become links to `plain.html#<id>`.

---

## 7. Quality scaling

T0 is the target: the RTX 4060 Laptop at 1440 × 900.

| Tier | Pixel ratio | Antialias | Sweeps at full rate | Land mesh and field | Tile | Horizon map | Beads within |
|---|---|---|---|---|---|---|---|
| T0 | min(dpr, 2) | on | 16 | 1024² | 1024² over 24 km | 1024² | 9 km |
| T1 | min(dpr, 1.5) | on | 12 | 1024² | 512² over 20 km | 1024² | 9 km |
| T2 | 1.0 | off | 8 | 768² | 512² over 16 km | 512² | 7 km |
| T3 | 0.8 | off | 6 | 512² | 512² over 16 km | 512² | 5 km |

- **Start tier** from `WEBGL_debug_renderer_info`: "Intel", "UHD", "Iris" or "Radeon(TM) Graphics" start at T2; "Apple M" at T1; others at T0; `?tier=` overrides.
- **The monitor:** the median frame time over the last 90 visible frames; above 18.5 ms for 2 s, step down; below 11 ms for 10 s, step up once a session, never above the start tier + 1; step-ups never turn antialias on.
- **Persistence:** the tier is stored in `repose.v1` with the renderer string.
- **Never changes N or K.** A tier change rebuilds the fields at the new resolution in the background and swaps when ready. The mathematics shows the tier.

---

## 8. The phone version

**Route.** PHONE-* applies when `matchMedia('(pointer: coarse)').matches && innerWidth <= 820`, or `innerWidth < 700`, or `?phone=1`. PHONE-GPU: WebGL2 with `EXT_color_buffer_float` or `EXT_color_buffer_half_float`; K = 256, N = 65,536, fields 512² (T3's settings). PHONE-CPU: no float render targets; K = 256, N = 16,384 in `cpuchain.worker.js`, drawn by `section.js` (§9.2).

**Layout at 375 × 812 (PHONE-GPU).** The canvas fills the screen; the page does not scroll in the experience. The lower 28% is the text area: the words at 17 px / 1.5 (at most 30 ch), the count at 14 px mono, the signature with *The same facts, plainly*, *Index*, *Sound*, *Pause*. The code appears there as a horizontally scrolling block (13 px). Records and the index are full-screen sheets.

**Memory.** Node distances Uint16 (16 MB at K = 256); fields 1 MB each (five rungs × land and tile, two job states: 20 MB); stone masks 1024² for the box. Keep the whole under 120 MB, because iOS kills pages that overspend (R1 §2).

---

## 9. Fallbacks, keyboard, access, parameters, hooks, pitfalls

### 9.1 Route choice (`route.js`)

| Condition | Route |
|---|---|
| `?nowebgl=1`, no WebGL2, or a WebGL2 context that fails to create | FLAT-2D |
| WebGL2 without float or half-float render targets | FLAT-2D on desktop, PHONE-CPU on a phone |
| a phone, as in §8 | PHONE-GPU or PHONE-CPU |
| otherwise | DESKTOP-3D |

REDUCED is a modifier on every route; on DESKTOP-3D and PHONE-GPU it stays in 3D (§5.3). On `webglcontextlost`: stop the loop, keep the overlay, switch to FLAT-2D with the current home, β, moves and log.

### 9.2 FLAT-2D and PHONE-CPU (`section.js`)

Monge's second projection: a vertical section of the land along the line from the visitor's home through downtown to the box's far edge (before a home: west to east through downtown). The land profile is H sampled every 100 m along the line (from `land-ref.js` at 512² on the CPU), drawn at 1:1 in length and `REPOSE_V` in height, filled with the sand albedo under a flat sky gradient; hollows are V-notches at 34°; the visitor's grain a 5 px cobalt dot at its home on the profile; the trip stood on end as a cobalt vertical line at the job's position if it lies within 2 km of the section (else its length printed). FLAT-2D: 1440 × 900, the section in the middle 60%, the words below. PHONE-CPU: the section in the upper 72%. The same beats and words; the hold cross-fades the profile between warm and held in 300 ms; the move is a horizontal drag along the section; the guess a vertical drag. The first Tab stop and a visible link at the top left: *The same facts, plainly*.

### 9.3 No JavaScript

`<noscript>` shows one paragraph and the plain link: *"This is a model morning of Central Florida's trips to work, computed live as a desert of sand. Without JavaScript, the same facts are here:"* followed by *The same facts, plainly*.

### 9.4 Keyboard and pointer

All key handlers test `event.code`, because `shoot.mjs` sends `key` and `code` both set to its argument.

| Key or gesture | Action |
|---|---|
| `KeyH` | toggle hold, everywhere |
| `Space` | hold (keydown and keyup), only while the world element has focus |
| `ArrowDown` | the descent (B3); during a keyboard move, set the drop; during the guess, lower it |
| `ArrowUp` | during a keyboard move, set the drop; during the guess, raise it |
| `ArrowLeft`, `ArrowRight` | look; during a keyboard move, set the drop |
| `KeyM` | start a keyboard move from the view's centre |
| `Enter` | deal a home, apply a keyboard move, confirm a guess, or open the focused item |
| `KeyR` | stand on the rim (after the second hold, while held) |
| `KeyW` | index |
| `KeyL` | the mathematics |
| `KeyS` | sound |
| `KeyP` | pause |
| `KeyG` | find my grain (GRAIN) |
| `KeyA` | arrive |
| `Escape` | back, or cancel a keyboard move |
| `KeyN` | skip to the next beat |
| pointer press, still for 250 ms (within 6 px) | hold until released |
| wheel, or vertical drag, in B3 | the descent |
| vertical drag in B6 GUESS | the guess |
| pointer drag from land in B5 MOVE or B8 | move jobs |
| pointer drag from sky, or anywhere when nothing else is bound | look |
| click on land in B2 | home |
| click on stone | open the work's record |

- **Tab order:** *The same facts, plainly*, *Index*, *Parag Gupta, PTP, RSP1*, *Sound*, *Pause*, the world (a focusable element named *"The land. Press Enter to be dealt a home."*), the code symbols when present, *The mathematics*, *Arrive*.
- **Focus rings** appear at once: 2 px, oklch(0.93 0.01 80), offset 3 px.

### 9.5 Access, and where words may sit

- The canvas is `aria-hidden="true"`. A polite live region speaks one sentence per beat from `words.js`.
- Every number shown is text. The voice is at least 20 px on desktop and 17 px on phones. `font-synthesis: none`. No `maximum-scale`.
- **Words sit over sky or over land the camera holds still, in the lower-left area** (lower 28% on phones). `__repose.contrastAudit()` measures each text box against the composited pixels beneath it: at least 4.5:1, or 3:1 at 24 px and above. Where a rest fails, move the camera, never put the text on a panel.

### 9.6 URL parameters and hooks

**Parameters:** `?nowebgl=1`, `?phone=1`, `?tier=0..3`; `?seed=<int>`; `?home=x,y` (local km); `?beat=law|trip|held|move|hold2|free|return`, which fast-forwards (rows and fields complete, the home dealt, the autopilot's move applied where the beat follows it) and jumps the camera; `?test=1` runs `selfTest()` at load.

**`window.__repose`** is always present:

| Hook | Does |
|---|---|
| `hold(on)` | starts or stops a hold |
| `move(ax, ay, bx, by)` | applies a move between local-km points |
| `home(x, y)`, `guess(km)` | sets a home; sets a guess |
| `beat()`, `beatLog()`, `jump(name)` | the current state; the log with enabled inputs; a jump |
| `state()` | `{ beta, rung, vHash, jobsTotal, count, fieldsReady, tier }` |
| `count()` | the read-back count |
| `slopeAudit()` | P1: the largest |ΔH|/|Δx| over 100,000 neighbour pairs of the current field and tile |
| `fallAudit()` | P1, T-fall: violations, median fall/length, share ≥ 0.95, for the current state |
| `landHash()` | P1: a hash of the current mixed field's samples on a 64² lattice |
| `volume()` | P3: the current field's land mean |
| `inspect(who)` | P2: `'visitor'` → { routeKm, dijkstraKm, threadDrawn, homeH, jobH, home }; a number n → n random grains' homes and jobs |
| `restAudit(name?)` | P5, P6, P7: border coverage, corners in frame, nearest bead px, wall elevation at both sides (CHAMBER), stone pixels |
| `sun()` | `{ azimuthDeg, altitudeDeg }` |
| `audio()` | `{ on, grainsPerSec, booms, lowpassHz }` |
| `accentMask()` | P9: screen boxes of accent objects |
| `contrastAudit()`, `wordAudit()` | A20, and one block of words at a time |
| `records()` | A22 |
| `cameraLog()`, `holdLog()` | the camera's path; each hold's β ramp |
| `selfTest()` | T-parity, T-gpu-conservation, T-jfa, slope audit |

### 9.7 The mark (`mark.js`)

`localStorage['repose.v1']` holds `{ v: 1, first: ISO date, visits, home: grainIndex, log: [km × 5], moves: [{a: [x, y], b: [x, y], m, d}], guess: {km, truth}, tier, renderer }`. The grain index is stable because places and homes use fixed seeds (§3.1). Nothing is sent anywhere.

### 9.8 Pitfalls already found

FD §9.8 items 1 to 11 and 13 stand (the `window` global in Workers; the signed hash; asymmetric Δ; shared warm-start arrays; culled points; undisposed float targets; `NearestFilter` on float state textures; r170's missing `Timer` and `GPUComputationRenderer`; `event.code`; holds and moves by `eval` in tests; the font race; tone mapping with render targets). New, found in the look model (DG):

14. **Integer uniform precision.** A uniform used by both stages must have the same precision: put `precision highp int;` in both shaders, or the program fails to link ("Precisions of uniform … differ").
15. **The box is not square.** 210.7 × 225.7 km: every lookup from km to texture coordinates needs separate x and y extents; one shared extent put the look model's cameras inside the land.
16. **Gradients exceed 1 at crests.** Central differences across a crest give a vector longer than 1 even though the field is 1-Lipschitz. Test the law with pairwise differences (T-lip, `slopeAudit`), never with |∇H|.
17. **`shoot.mjs` timing is not page time.** Its `--at` clock and the page's `performance.now()` drift by a few seconds while large files load. Drive frames with `--do "t:eval:..."` and shoot after them; never assume a frame from a time alone.
18. **Large binaries over the test server are slow.** Python's server took over 20 s to serve 40 MB; the build ships no binaries and computes every field.
19. **The walk's chamfer is approximate.** A 7 × 7 mask gives directions in steps of about 9°; the jump flood keeps the exact Euclidean distance to its chosen seed. Compare them with T-jfa, never by eye.

---

## 10. Acceptance checks

The builder runs all of these before declaring a phase done, and the critics run them again. Run from the option folder at `http://localhost:4180/round-2/option-b-opus/`. If it is down, run `python -m http.server 4291` in the option folder, use `http://localhost:4291/`, and stop the server afterwards.

| # | Check | How | Pass |
|---|---|---|---|
| A1 | First frame within 3 s | `node ../tools/shoot.mjs <url> shots/a1 --at 1,2,3` | The 2 s frame shows the plain, the count and the signature. |
| A2 | No errors | `shoot.mjs` exit 0 for index (desktop, `--mobile`, `--reduce`, `?nowebgl=1`, `?test=1`), `plain.html`, `map.html` | exit 0; `errors` and `failed` empty |
| A3 | Frame rate | `fps` at the end of runs of 15, 60 and 130 s (the last with both holds and the move), at 1440 × 900 and `--size 1920x1080` | ≥ 58 at 1440 × 900; ≥ 50 at 1920 × 1080; renderer recorded |
| A4 | The count never changes | frames at 2, 15, 60, 120 s, after `eval:__repose.move(0,0,13.7,-37.6)` and after `eval:__repose.jump('return')` | "262,144" in every frame |
| A5 | The plain opens | `--at 0.5,2,5` beside L01, L02, L03 | 0.5 s and 2 s: the plain, nothing else but the count, signature and controls; 5 s: a broken edge of hollows across the view, the plain still in the foreground. No plan view, no road lines. |
| A6 | The dune sea | `--at 7,9` (shift by the logged wave start) beside L04 | Hollows and crests to the horizon; lit crests and blue-shadowed walls; `slopeAudit()` ≤ 1.001. |
| A7 | The morning | `--at 12,16` beside L05 | One valley around the city from HIGH; L1 at 12 s and L2 at 16 s; `landHash()` constant from 12 to 18 s. |
| A8 | Your trip | `?home=1,11.4`, `--do "20:click:720,450;21:eval:__repose.jump('trip')"`, shots at 28 and 36 | The route drawn on the land, the grain at its job, the thread standing with the level; L3 with live numbers; stone of the nearest work in frame (P7 check 2). |
| A9 | The first hold | `?home=1,11.4&beat=held`, `--do "4:eval:__repose.hold(true);10:eval:__repose.hold(false)"`, shots at 3, 9, 14 | At 9 s: CHAMBER (P6 checks); the thread's tip within max(0.15 km, 3% of the trip) of price of the level (P2 check 2); no words besides the count, signature and controls. At 14 s: β = 0.1, the walls gone; L4 within 4 s after. |
| A10 | Release returns | `holdLog()` and `landHash()` after A9 | No held frame after release + 2.0 s; hash equal to the warm rung's (P4). |
| A11 | The move | `?beat=move`, `eval:__repose.move(0,0,13.7,-37.6)`, shots every 0.5 s for 4 s, then at 10 s | The land visibly settles over the first six passes (frames differ); then the code band; `state().jobsTotal` = count; the readout reads 16,842 ± 2% jobs, 52 km. |
| A12 | The crater | `?beat=hold2`, `--do "4:eval:__repose.hold(true);10:eval:__repose.hold(false)"`, shots at 9 and `eval:__repose.jump('rim')` | At 9 s beside L11: the crater's wall across the view; T-crater's numbers on the live field; `volume()` equal to the warm field's. |
| A13 | The guess | `?beat=hold2` with `eval:__repose.guess(18)` | The answer line reads *They go {23.9 ± 0.5} km now. Before your move, {4.0 ± 0.3}. You guessed 18.* |
| A14 | Mathematics | `node tests/run.mjs` | exit 0 |
| A15 | GPU self-test | `?test=1 --at 8` | exit 0 (T-parity, T-gpu-conservation, T-jfa, slope audit) |
| A16 | Keyboard | Tab through, then W, Kennedy, Enter, Esc; H; M, arrows, Enter; ↓ in B3; R in B6 | The first three stops are *The same facts, plainly*, *Index* and the name; records open with focus on `h2`; Esc returns focus; every key works as §9.4. |
| A17 | Phone | `--mobile --at 1,5,9,30,60` and `--do` a tap at 20 s | 3D in portrait, beside L15; at 5 s the plain opening; words readable in the lower 28%; `scrollWidth` ≤ 375; a tap deals a home and the trip stands. |
| A18 | Reduced motion | `--reduce --at 0.5,2,4,12,30` | Every frame a still: the plain, the dune sea, the morning at HIGH, the standing thread. Words present. |
| A19 | No WebGL | `?nowebgl=1 --at 2,15,40` | The section, the words, the plain link first; a hold (H) cross-fades the profile. |
| A20 | Contrast | `eval:__repose.contrastAudit()` at each beat | Minimum ≥ 4.5:1 (≥ 3:1 for text ≥ 24 px). |
| A21 | Bans | `grep -rnE` over `index.html css/repose.css js/repose/` | No matches for: `→` in link text; ` · `; `transition: all`; `#000\b\|#0B0B0B\|#111\b`; `maximum-scale`; `262144\|262,144`; `gsap\|lenis\|ScrollTrigger\|EffectComposer`; `text-transform:\s*uppercase`; `fillText\|TextGeometry\|CSS2DRenderer` (outside `section.js`). |
| A22 | The portfolio | `eval:__repose.records()` | All 42 plain.html ids reachable; each of the six works, three tools and About matches plain.html's section text after the documented removals; 26 study records, each linking `map.html#<id>`; each film reaches `readyState ≥ 2` when opened; each work's WORK rest shows its stone across ≥ 20% of the frame's width. |
| A23 | Nothing invented | read every string in `words.js` and the check record | Each number is live, from plain.html, or from R7 §3 with its source in the record. |
| A24 | Untouched | `cmp plain.html Delte_This/index.original.html`; open `map.html` | Identical; the map loads, and its links point to `plain.html#…`. |
| A25 | Sound | `eval:__repose.audio()` before and after `key:KeyS` | No context before; grains follow the land's change; two booms in B0; 0 grains a second once held and settled. |
| A26 | The mark | choose a home, move jobs, reload | L3 ends *"Last time: {x}."*; the move's line lies on the land from the first frame; the signature's line names the move for 6 s. |
| A27 | Hidden tab | `document.hidden` stubbed, or by hand | The beat clock, sweeps and field work stop. |
| A28 | Stability | a 5-minute run (`--at 300`) with three moves by `eval` | No context loss; heap at 300 s ≤ 1.2 × the 60 s heap where `performance.memory` exists; GPU fields of superseded job states disposed. |
| A29 | Principles | every check in PRINCIPLES.md, P1 to P9 | all pass |
| A30 | Not scenery, not a terrain demo, not a map | the opening at `--at 0.5,2,5,7,9,12,20,30` and the chamber and crater frames, beside `../../option-*/shot-desktop.png`, the board's top ten (`../references/BOARD.md`, "The level to reach") and L01–L15 | No frame could be called "a terrain demo", "a map", "fog", "a blob", "a dark ceiling" or "a landing page" (judged; the critics and the gate judge again); the three-stranger test of CONCEPT §11 passes. |

Art direction is part of acceptance. After every milestone, run the opening and look at every frame beside L01–L15 and the round-1 screenshots. A milestone is not done while any frame fails A30.

---

## 11. Order of work (the opening first)

1. **Housekeeping.** Move `index.html` to `Delte_This/index.original.html`; copy JetBrains Mono into `fonts/`; re-point `map.html`'s 12 links to `plain.html`; start `BUILD-LOG.md`; write `js/repose/loop.txt` exactly as CONCEPT §7.2.
2. **The mathematics in Node.** `chain-ref.js`, `land-ref.js` and `tests/` (§3.7) until every Node test passes, T-land, T-lip, T-fall, T-gauge, T-ladder, T-crater and T-guess included; the places, rows and loop code run under Node; time the rows, the ladder and the prices, logged against DG6–DG8.
3. **GPU land and state.** `gpu/land.js` (seeds, jump flood, gauge, horizon maps, rung mixing) and `gpu/state.js` (sweeps, relabel, pour phase, readback). Pass T-jfa, T-parity and T-gpu-conservation in the browser (`?test=1`).
4. **The opening at full craft (B0 to B2).** The plain, the wave, the dune sea, the warming, HIGH; the land material (§2.2) with the fixes of §2.6; sky and sun; the count, signature and controls; L1 and L2. Shoot `--at 0.5,2,5,7,9,12,16,20` (driven by `eval`, §9.8 item 17) and judge beside L01–L05 and round 1 until A5, A6, A7 and A30 pass. **This step and the next retire the biggest risk (CONCEPT §11). Do not start step 6 until both have.**
5. **Your trip and the first hold (B3 to B4).** The hand descent, the tile, the beads, the route, the standing thread and level, L3; the hold, the CHAMBER glide, the pour, the release, L4 to L6; sound for the land. Pass A8, A9 and A10, then the three-stranger test (CONCEPT §11) with the 5 s, 30 s and chamber frames.
6. **The move, the settling, the code, yours, the guess and the second hold (B5 to B6).** The relabel, the ring and line, the settling fields, the code band and margin notes, L7 to L12, the RIM. Pass A11, A12 and A13.
7. **Temperature, softmax and the work (B7).** L13 to L15, the one readout, the signature's role line and links, *Arrive*.
8. **Quality scaling (§7) and A3.** *This ends "Build the core".*
9. **The works and records (§2.5, §6).** The stone masks, studies, ShareFlow, tools and films, the check record, About, the index, and the mathematics band (CONCEPT §9.3) with its live slope and fall checks. Pass A22 and A23.
10. **The return and the mark (B8, §9.7).** Render RETURN and judge it beside L13 before keeping it. Pass A26.
11. **Phone (PHONE-GPU, then PHONE-CPU), reduced motion, FLAT-2D, keyboard and access.** Pass A16 to A20.
12. **A1 to A30**, then the critique rounds.
