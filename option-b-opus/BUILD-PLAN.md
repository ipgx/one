# Build plan: Repose

Option B (MASS). The director's final plan for the builder, hire 2 of 3, after the red team, 20 December 2026. Read it with `CONCEPT.md` (what and why) and `PRINCIPLES.md` (what governs). The draft it replaces is in `Delte_This/director-2-draft/BUILD-PLAN.md`.

**Do not start building until the owner has approved this option.** `../HOLD-BUILD.md` holds the build until the workflow is run with `ownerApproved: true`.

Every number here is decided. If one proves wrong in practice, change it in this file, say why in `BUILD-LOG.md`, and keep the concept.

Keys:
- R1–R7: research notes. CM: the mathematician's concept. RT2: `concepts/red-team.md`.
- FD: the fired director's files in `Delte_This/fired/`. This plan reuses FD's BUILD-PLAN §3.3 (the chain), §3.6 (its tests) and §9.8 (pitfalls) word for word where it says so.
- DF2: `_scratch/director-final-2/`, this pass's measurements and look model (`look3.html`). Every number below marked DF2 was measured there on the real network. The look model is raw WebGL2 written to judge forms and light; its shader values are the starting values for the build's, and its known faults are listed in §2.6.
- F01–F15: the final look frames, `concepts/look/final/`. L1–L16: the lines, CONCEPT §9.1.

Static files only, run from `python -m http.server`. three.js r170 from `vendor/three/` through an import map, for the renderer, cameras and buffers; the land, the sky and their passes are custom `ShaderMaterial`s and raw render targets. WebGL2 only. Nothing downloaded. No precomputed data file is shipped: every field is computed in the visitor's browser from `data/`.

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
    sample.js                 mulberry32; alias sampling of homes by length × lanes (seed 20261220); the dealt home from the UTC minute
    loop.txt                  THE sixteen lines (CONCEPT §7.2): the single source for display, Worker and tests
    places.worker.js          graph, 20 m snapping, density grid, density-scaled farthest-point places, cells, homes per place,
                              intrazonal costs, road routes (Dijkstra with predecessors), the held trip
    rows.worker.js            single-source Dijkstra rows in the dawn order (§3.1); keeps its places' node distances (Uint16, decametres);
                              partial log-sum-exps for prices
    loop.worker.js            compiles loop.txt and its struck variant; the harness; the ladder; σ₂²; cross-ratio watch; county flows; edited code
    land.worker.js            node prices (rungs, the dawn's arrived rows, the struck step); edge seeds; priceAt(x, y); CPU chamfer fallback
    stats.worker.js           from each readback: count, b, means, own-place share, the visitor's log, accepted swaps per second, the guess's answer
    stone.worker.js           loads plates and segments itself (importScripts) and rasterises the works' cut and plinth masks (§2.5)
    sun.js                    today's sun over Orlando (NOAA equations): the azimuth for each altitude on today's morning path; sunrise and sunset azimuths
    chain-ref.js              the CPU reference for one sweep and the relabel (FD §3.3)
    land-ref.js               the CPU reference for node prices, the dawn field, edge seeds and the chamfer walk; used by tests and the fallback
    cpuchain.worker.js        the CPU chain for PHONE-CPU and FLAT-2D
    gpu/state.js              state targets, sweep pass, relabel pass, pour phase, readback copy, async readback (FD §3.3)
    gpu/land.js               land fields: seed upload, jump-flood walk, the dawn cap, gauge reduction, horizon maps, rung storage and mixing
    gpu/terrain.js            the land mesh and the tile mesh, the land material (§2.2)
    gpu/sky.js                the atmosphere table, the sky dome, the sun disc, the light values for the land (§2.2)
    gpu/beads.js              the pour (beads and heaps) and the visitor's grain
    gpu/lines.js              the route, the standing thread and level, the move's ring and line, the guess threads (screen-space ribbons)
    camera.js                 rests (CONCEPT §3: LOW, PULL-OUT, HIGH, TRIP, CHAMBER, WORK, RETURN), log-distance paths, the hand's pull-out,
                              free look, cuts with crossfade
    beats.js                  the state machine of §5, the beat clock, pause, autopilots
    words.js                  every visible string of CONCEPT §9, exactly; number words; formats; place names for A
    ui.js                     overlay DOM: words, count, signature, controls, the one readout, code band (editable, strikable), guess line, live region
    records.js                fetch and clean plain.html sections; study records; the check record; the index
    proof.js                  the mathematics band (CONCEPT §9.3) with the live slope, fall and meet checks
    input.js                  pointer grammar (pull-out, hold, move, look, click, guess, strike), keyboard (event.code), focus order
    sound.js                  Web Audio (CONCEPT §4.7)
    quality.js                tiers, frame-time monitor, persistence
    mark.js                   localStorage key repose.v1; the share link (#move=)
    section.js                the PHONE-CPU and FLAT-2D renderer: Monge's second projection (canvas 2D)
  tests/
    run.mjs                   runs every *.test.mjs, exits 1 on any failure
    loop.test.mjs  chain.test.mjs  move.test.mjs  land.test.mjs  places.test.mjs  data.test.mjs  words.test.mjs   (§3.7)
  BUILD-LOG.md                the builder's running log
```

No other libraries. Never use `EffectComposer`, GSAP, Lenis or any scroll library. All world text is HTML.

---

## 2. The render pipeline

### 2.1 Renderer and frame order

`THREE.WebGLRenderer({ antialias: tier ≤ T1, powerPreference: 'high-performance', alpha: false })`, `outputColorSpace = SRGBColorSpace`, tone mapping done in the land and sky shaders themselves (the look model's ACES curve, §2.2), so `toneMapping = NoToneMapping`. Per frame, in order:

1. **Sweeps** of the chain (`gpu/state.js`), at the beat's rate (§3.4).
2. **Land work**, only on frames where it is due: a jump-flood walk for a new field (§2.3), a gauge reduction, a horizon map (§2.4).
3. **The sky table**, only on frames where the sun moved (§2.2).
4. **Sky dome** (`gpu/sky.js`), depth test off.
5. **Terrain**: the land mesh, then the tile mesh (`gpu/terrain.js`), depth test on.
6. **Beads**, then **lines** (`gpu/beads.js`, `gpu/lines.js`).
7. The canvas is `aria-hidden`; the overlay DOM sits above it.

### 2.2 The land material and the light (`gpu/terrain.js`, `gpu/sky.js`)

**Meshes.**
- The land mesh: a 1024 × 1024 vertex grid over the box (x −113.1 to 97.6, y −100.8 to 124.9 km), plus a 40 km skirt on the three inland sides where the walk continues, displaced in the vertex shader from the land texture(s). 512² on T3 and phones.
- The tile mesh: 1024 × 1024 vertices over 24 km centred on the current focus (the visitor's home in B0 to B4; the work at WORK), 512² over 16 km on T2 and phones; at WORK a 2048² mask over 8 km gives the stone its edges (§2.5). The land mesh discards fragments inside the tile's box shrunk by 10 m; seams agree because both are the same function.
- Height: `z = REPOSE_V × field`, where field is the dawn field (B0), the mix of the two rung fields bracketing the current β (w is the position of ln β between them), or a mix of two job states during a settling or the strike. `REPOSE_V = tan(34°) = 0.6745`. Sea cells (LAND = 0, after filling the mask's inland holes, §4) are set to the sea level: the land's lowest value minus 0.3 km.

**The atmosphere (`gpu/sky.js`).** Single scattering in a spherical atmosphere, all lengths in km:
- Earth radius 6,360; top of the atmosphere 6,420.
- Rayleigh scattering (5.802, 13.558, 33.1) × 10⁻³ per km at sea level, scale height 8.
- Mie scattering 4.0 × 10⁻³ per km, extinction 1.11 × that, scale height 1.2, phase Cornette–Shanks with g = 0.8.
- Ozone absorption (0.650, 1.881, 0.085) × 10⁻³ per km, density a tent rising from 0 at 10 km to 1 at 25 km and back to 0 at 40 km. Without it the twilight zenith turns green (DF2 `skytest`; pitfall 26).
- Sun irradiance 20 (arbitrary units); 16 samples along the view ray, 8 toward the sun.

DF2's `skytest2-output.txt` gives the reference colours: at 20°, zenith (0.055, 0.108, 0.209); at 5°, the horizon away from the sun (0.825, 0.516, 0.127).
- **The sky table**: a 256 × 128 RGBA16F target, rendered by a fragment pass when the sun moves. Columns are the azimuth from the sun (0 to 180°, mirrored); rows are the elevation with el = sign(v) × v² × 90°, v in [−1, 1], so the horizon gets most rows. The sky dome samples it.
- **Sun colour at the land**: 6.4 × e^(−τ), τ the optical depth from the ground toward the sun (CPU, per sun change).
- **Sky light on an upward face**: the cosine-weighted mean of the table over the upper hemisphere (64 directions, CPU per sun change). If its luminance is under 0.12 × the sun colour's luminance, add the difference in the zenith colour's chromaticity (the shadow fill: shade is sky-lit, never grey).
- **Aerial perspective**: per land fragment, transmittance and in-scatter along the view ray to the surface with 4 samples, using a 64-entry table of the sun's optical depth against height (per sun change).

**Fragment shader** (all lighting in linear space; the look model's values, which produced F01 to F15):
- **Normal** from central differences of the height at a footprint of max(0.75 texel, 0.0006 × distance), the tile's texture inside the tile.
- **Slope** s = |∇H| in km of price per km (1 is the limit).
- **Albedo** (0.66, 0.50, 0.33) × (0.93 + 0.14 × noise(p / 0.9 km)).
- **Grainflow streaks** where s > 0.85, fading in to 0.98: albedo × (1 + 0.16 × (noise(across / 18 m, along / 600 m) − 0.5)), the across coordinate perpendicular to the fall line; only within 3 km of the eye. In the held state, on walls whose place receives trips, the pattern advects downhill at 40 m per second.
- **Ripples** where s < 0.55 (fading 0.55 → 0.9), fading out from 6 to 14 km from the eye: the normal tilted by 0.22 × cos(phase) along the wind vector (0.8, 0.6), phase = (p · wind) / 60 m + 2.5 noise(p / 350 m) + 1.2 noise(p / 110 m).
- **Light:** sunColour × max(n·L, 0) × shadow + skyLight × (0.62 + 0.38 n_z) + sunColour × (0.62, 0.45, 0.30) × 0.10 × (0.55 − 0.45 n_z) × sunUp (warm bounce), all times albedo. sunUp = smoothstep(−0.02, 0.03, L_z). Shadow from the horizon map (§2.4).
- **Glints:** on a 4 m cell hash, a facet normal perturbed by 0.6; contribution sunColour × pow(dot(facet, half), 1200) × 30 for 3% of cells, within 6 km of the eye, view-dependent only (never on a clock), none on stone.
- **Stone and relief** (the works, §2.5): inside the work mask, the normal is tilted by the mask's gradient: n = normalize(n − (∇mask × 0.004 km × sign, 0)), sign +1 for plinths (255), −1 for cuts (160); the albedo becomes (0.30, 0.25, 0.20) for plinths and (0.24, 0.21, 0.18) for cuts.
- **The coast's cut face:** where a land cell meets a sea cell, the mesh drops vertically to the sea level; that face is shaded with horizontal strata: albedo × {0.85, 1.0, 0.92} in bands 0.4 km tall.
- **Sea:** (0.010, 0.022, 0.035) mixed with the sky's reflection by Fresnel (0.03 + 0.97 (1 − cos)^5) × 0.8.
- **Aerial perspective** applied last: colour × transmittance + in-scatter.
- **Tone mapping:** x × exposure through the ACES fit (2.51x² + 0.03x) / (2.43x² + 0.59x + 0.14), then gamma 1/2.2. Exposure = 0.55 × clamp(1.92 / Y(sunColour), 0.35, 2.0), Y the luminance; 1.92 is the sun colour's luminance at 5°.

### 2.3 Land fields (`land.worker.js`, `gpu/land.js`)

A **field** is the land for one β and one job state, or a dawn field. Fields are made for the five rungs (β = 0.1, 0.2, 0.5, 1, 2) of every job state the visitor reaches (dawn = b = a; after each move), for the struck step at the current β, and for the dawn's updates. Making one field:

1. **Node prices** (CPU). `loop.worker` posts ln v_j for the rung. Each `rows.worker` holds the full node distances of its own places (Uint16 in decametres; 31,757 × K/W values) and returns, per node, the partial maximum and partial sum of exp(ln v_j − β d(n, j) − max) over its places. `land.worker` combines them: Hn(n) = −(1/β)(max + ln Σ). Places with b_j = 0 are skipped. About 0.22 s for 31,757 nodes × 512 places in one Node thread (DG6).
2. **Edge seeds** (CPU, `land.worker`). For every edge (a, b) of length ℓ, sample at half-cell steps; the seed value at fraction t is min(Hn(a) + tℓ, Hn(b) + (1 − t)ℓ); write the minimum per cell into a Float32 grid (∞ elsewhere), for the land grid and, when a tile is needed, for the tile's grid (road samples from the tile's box plus a 10 km margin; seeds outside the tile are carried to its nearest border cell with the walk added; the tile's border ring also takes the land field there). About 160,000 samples; under 20 ms.
3. **The walk** (GPU, `gpu/land.js`). The seed grid is uploaded as RGBA32F (seed x, seed y, seed value, flag). A jump flood: passes with step k = 512, 256, …, 1 cells, then k = 2 and k = 1 again; in each pass every cell looks at itself and its 8 neighbours at offset k and keeps the seed that minimises |x − seed| + value. A last pass writes W(x) = |x − seed| + value into an R32F field. About 0.1 ms a pass at 1024² (estimate); 12 passes.
4. **The dawn cap** (dawn fields only): the last pass writes softmin₂(L0, W) = m − ½ ln(e^(−2(L0 − m)) + e^(−2(W − m))), m = min(L0, W), with L0 = 3.5 km of price.
5. **The gauge** (GPU; not during B0). Mean over land cells by a chain of 2 × 2 reductions to 1 × 1 (R32F), read back asynchronously; the field's shader offset is set so every field's land mean is 0.
6. **The horizon map** (§2.4).

**The dawn's fields.** For the dawn, Hn_t(n) = −½ ln Σ over arrived places of e^(−2 d(n, c_j)) (v = 1), kept per node as a running (max, sum) pair, updated in O(nodes) per arriving row. The land worker makes one dawn field per update, 10 updates a second (all rows arrived since the last update in one), and the display mixes from the previous dawn field to the new one over 0.1 s (0.6 s for the first). When every row has arrived and the loop has solved β = 2 (§3.2), the display mixes over 1.0 s from the last dawn field to the held field shifted by alignHeld = the mean over place centres of (dawn field − held field). At the end of the mix the gauge is applied: the land and every camera height shift by the same constant in one frame.

**Rung storage.** Desktop: five land fields (1024², R32F, 4 MB each) and five tile fields for the current job state, plus the previous job state's five land fields kept until the next move settles (to animate the settling), plus one struck field: 64 MB. Phones: 512² and 512², 1 MB each.

**Mixing.** w = (ln β − ln β_lo) / (ln β_hi − ln β_lo); the vertex shader reads both bracketing textures and mixes. Every mix uses one weight for the whole land, so it keeps the law (P1).

**The settling after a move** (CONCEPT §3, B5). The loop worker posts u, v after passes 1 to 6 (300 ms apart) and then every 10 passes until converged; each post makes a β = 0.1 field (steps 1–6) and the land mixes from the previous post's field to the new one over 0.3 s.

**The struck step** (B7). The loop worker posts v = 1; the land worker makes the β = 0.1 field from it; the land mixes to it over 2.0 s, and back over 2.0 s on restore.

**CPU fallback** (no float render targets, and the test reference, `land-ref.js`): a two-pass chamfer with a 7 × 7 causal mask over the grid, repeated until nothing changes: about 3.5 s at 1024² and 0.9 s at 512² in Node (DF2).

### 2.4 Shadows (`gpu/land.js`)

A **horizon map** per field and sun direction: an R8 texture at the field's resolution, each texel marching toward the sun over the field (64 steps, step growing 3.5% a step from 20 m), keeping the minimum of 10 × (height above the field) / distance, smoothstepped to [0, 1]: a soft shadow edge. Computed once per field per sun direction (about 1 to 2 ms at 1024², estimate). While the sun moves (B0 to B2, B8) or the land changes (dawn, warming, settling, strike), it is recomputed every frame at half resolution; during holds the two bracketing rungs' maps are mixed like the heights.

### 2.5 The works in sand (`stone.worker.js`)

`stone.worker` loads, with `importScripts`, after L1: `data/studies.js`; the six `plate-*.js` files; `data/study-plates.js`; `data/segments.js`; `data/mock-shareflow.js`. It decodes paths with `parsePath` and `unplate` (R5 §2.3) and rasterises an R8 mask per work: **255 for plinths** (footprints, development areas, the Apopka plate's 78 flagged zones, study discs), **160 for cuts** (corridors, walk segments, zone outlines, rings, stops, the straight lines to the nearest stop, ShareFlow's segments, 30 m wide). Holes (rings wound the other way) are cleared after their footprint is filled. Masks: one 2048² over the whole box for every work; and, for the work in focus, a 2048² mask over the WORK tile (8 km, 3.9 m texels). Kennedy's 3,509 footprints rasterise from 3,513 rings with 4 holes (DF2). Held studies: a 60 m cut ring only, nothing inside. Wylder Parkway: a cut arrow at the box's southern edge pointing south. ShareFlow: the 175 segments with v/c > 1.0 in `SF_MOCK`.

### 2.6 What the look model got wrong (fix in the build)

- **Shadows** are ray-marched per pixel over the field in the look model, and they step where the field is coarse. Use the horizon map (§2.4) and the tile near the eye.
- **One ripple wavelength.** Add a second band at 23 m, mixed by noise, so the ripples do not tile.
- **No streak motion.** Advect the streaks in the held state (§2.2).
- **No cloud.** Leave it: the computed sky is the board's "computed sky" mechanism; clouds would be decoration.
- **The heap** in the look model is placed by a hash per arrival; keep that, never a golden-angle spiral (pitfall 25).
- **Sea cells** inside the land (gaps between county polygons) drew shafts until DF2 filled them; fill them in `main.js` (§4).

### 2.7 Beads and lines

**Beads** (`gpu/beads.js`): one `THREE.Points` over the grain state (N vertices, positions from `texelFetch` of HOMEPT and STATE), culled in the vertex shader unless the grain is pouring (pour phase > 0) and lies within 9 km of the eye (5 km on phones).
- **Size** in world units: 25 m across, so gl_PointSize = 0.025 km / distance / pixel angle, clamped to [2, 6] px.
- **Shading:** near-white (0.92, 0.90, 0.86), lit by the sun colour and the sky light, with a small specular highlight.
- **Position:** p = home + (centre − home) × min(1, phase × 4.2 km / max(d, 0.3 km)), d the home's distance to the centre of the place its held land falls to, on the land at +20 m.
- **The heap:** a grain that has arrived lies in its place's heap, at radius 0.016 × √m × √u × 1.15 km and angle 2π u′ around the centre, m its order of arrival and u, u′ hashes of its index.
- **Phase:** rises from 0 to 1 over 3.0 s from the moment β reaches 2 in a hold; on release it falls back to 0 over 2.0 s, and the beads fade out over the last 0.5 s.

The visitor's grain is drawn always: 9 px, cobalt, on top.

**Lines** (`gpu/lines.js`): screen-space ribbons (two triangles a segment, offset in clip space), cobalt #3D8BFF, unlit, depth-tested:
- **the route**, 3 px (2.5 px on phones), draped on the land at +6 m;
- **the standing thread**, 2 px, vertical from the job's centre at H(centre) to + route km × `REPOSE_V`;
- **the level**, 1.5 px, horizontal from the home at H(home) to the thread;
- **the move's ring** (radius 10 km around A, on the land) and **line** (A to the pointer), 2 px;
- **the guess threads**, 2 px, vertical at A: the guess, and after the answer the before and after threads beside it, 0.4 km apart, each with its km as HTML beside it.

H(home) and H(centre) for the thread and level come from `priceAt` (§3.3), in the field's gauge.

---

## 3. The live computation and its tests

### 3.1 Places, homes, costs and routes (`places.worker.js`, `sample.js`)

**Projection.** Origin O = (−81.379, 28.541); KX = 111.320 × cos(28.541°) = 97.79 km per degree; KY = 110.54 km per degree. The box is x −113.1 to 97.6 and y −100.8 to 124.9 km.

**Graph.** Decode `COVER.roads` at k = 10⁴; nodes keyed by exact integer coordinates; snap every chain end to the nearest other chain's segment within 20 m; keep the largest component. Expect 31,757 nodes, 31,737 edges, a largest piece of 31,727 nodes.

**Homes** (`sample.js`). Seed 20261220. An alias table over the largest piece's edges weighted by length × lanes; each sample is an edge and a uniform t along it; the home is the road point itself. a_i counts samples per place; b = a until a move.

**The dealt home.** At load, the visitor's grain is `Math.floor(mulberry32(minute)() × N)`, minute = the number of whole UTC minutes since 1970 at arrival. With a mark (§9.7) it is the marked grain. `?home=x,y` picks the grain nearest (x, y). Homes are already weighted by sampling, so a uniform grain is a home dealt by homes.

**Places, by density (RT2 W3)** (`places.test.mjs` pins every number):
1. **Density.** A 256 × 256 grid over the box. Every edge of the largest piece adds its length × lanes to the cells along it (samples every 0.2 km). Three passes of a separable box blur of radius r = round(√((4 / cell)² + 0.25) − 0.5) cells (4 km sigma), then divide by the cell's area; floor at 1% of the maximum.
2. **Farthest-point sampling in the scaled metric.** Place 0 is the node of the largest piece nearest (0, 0). Each node c carries a weight w_c = √(density at c) and its straight distance m_c to the nearest place so far. Place q is the node maximising m_c × w_c; after each pick, update m_c with the new place. K = 512 on the desktop, 256 on PHONE-* and FLAT-2D, by the same rule.
3. **Cells** by one multi-source Dijkstra run: `lab[node]`, `dist[node]`. A home's place is the `lab` of its edge's nearer end.

Expected on the desktop (DF2):
- homes per place: minimum 25, median 445, maximum 2,306;
- by distance from downtown, the median homes per place is 367, 391, 464 and 474, and the median spacing to the nearest other centre is 2.87, 4.29, 5.59 and 5.15 km (0–20, 20–40, 40–70, beyond 70 km);
- 511 centres on land.

**Intrazonal cost.** c_ii = 1.36 × Σ(dist · lk/2) / Σ(lk/2) over the cell's edge ends (CM §7.1).

**Rows** (`rows.worker.js`, a pool of `clamp(navigator.hardwareConcurrency − 2, 1, 4)`).
- **The dawn order.** The visitor's own place first, then every other place by straight distance from the home, dealt round-robin to the workers.
- Each worker keeps its places' distances to every node as Uint16 decametres and posts `{ place, row: Float32Array(K), nodeDist }` per place. The diagonal of C is always c_ii.
- Expect about 7.4 ms per row in Node (DG8): about 1 s on four workers.

**Routes** (on demand, `places.worker`):
- **The released route** is the road route from the home's own road point: along its edge to the nearer end that minimises (offset + d(end, job)), then Dijkstra predecessors to the job place's centre. Its length is the road length. No walk is drawn: DF2 found the old best-access rule walked a median 5.9 km, at its search cap (pitfall 20).
- **The held trip** goes to the place j*, among the 8 nearest centres, that minimises |home − c_j| − g_j at β = 2 (g_j = ln v_j / β). It is the straight segment from the home to c_j*, length |home − c_j*|: the steepest way down the held cone.
- For the default home (`?home=1,11.4`), DF2 gives:
  - the home itself at (0.979, 11.380), on its own place 91, whose centre lies 2.476 km away by road;
  - a real-morning job sampled at place 176, 34.206 km by road, where the land rises 9.66 km;
  - its held place 180, 2.038 km straight, where the land falls 2.039 km;
  - its hollow 4.50 km across, the rim's median 2.15 km of price above the floor.

### 3.2 The loop and its harness (`loop.worker.js`)

- **Compiling.** `const morning = new Function(text + '\nreturn morning;')()`, `text` the fetched `js/repose/loop.txt`. The page shows the same text; the Node tests read the same file.
- **The struck variant.** `text` with its lines 9 to 13 (the column step's loop) removed, compiled the same way; v stays at 1. The code band shows those lines struck through.
- **The harness** (about 50 lines, shown in the mathematics band) calls `morning(a, b, C, beta, passes, u, v)` with u and v as copies (R7 §2) and measures the error after each call: Σ|r_i − a_i| / N.
- **The first solve.** As soon as all rows exist (7.5 s on the schedule): solve at β = 2 from u = v = 1 to 10⁻³; post (the dawn's end, §2.3). Then warm down the ladder, each rung warm-started from the one above: β = 1 and 0.5 to 10⁻³, 0.2 to 10⁻⁵, 0.1 to 10⁻⁵; keep (u, v) at 0.1 as `balance0`. The warming display waits for its rungs.
- **After a move** (`{cmd: 'move', b}`, b measured by the stats Worker): u, v ← copies of `balance0`; post after passes 1 to 6 and every 10 passes to 10⁻⁵ at β = 0.1 (the settling); then rungs 0.2 (10⁻⁵), 0.5, 1 and 2 (10⁻³), each warm-started from the rung below. The new 0.1 balance becomes `balance0`.
- **σ₂²** (power iteration with deflation on diag(a)^−½ P diag(b)^−½, 300 iterations), the cross-ratio watch, the county flows and edited code: FD §3.2, unchanged.
- β stops at 2 per km: `exp` never underflows in Float64.

### 3.3 Prices, the land and `priceAt` (`rows.worker.js`, `land.worker.js`, `gpu/land.js`)

The method is §2.3 and CONCEPT §7.3. Its reference is `land-ref.js`, which must reproduce DF2's `world.cjs` fields on the real network (T-land).

**`priceAt(x, y)`** (land.worker, exact): the minimum over road samples (every 0.1 km along every edge, bucketed on a 2 km grid) within 12 km of (x, y) of |(x, y) − r| + min(Hn(a) + tℓ, Hn(b) + (1 − t)ℓ), minus the field's gauge. Do not prune on the walk alone: prices can be negative. The thread, the level and T-meet use it. The tile must agree with it: |tile(x) − priceAt(x)| ≤ 0.03 km of price at 1,000 random points of the tile (T-tile).

### 3.4 The chain (FD §3.3, unchanged)

The sweep pass, the canonical (lo, hi) order, the uint hash, the CPU seed schedule, `chain-ref.js`, the relabel pass, the copy pass and async readback are FD BUILD-PLAN §3.3 word for word, with one change: the state's fourth channel holds the grain's **pour phase** in [0, 1], advanced by a pass during holds (§2.7). The height pass is removed.

**Rates** (sweeps): B0 and B1 4 a frame at β = 2; the warming 8 a frame; rest 8 a second; holds 16 a frame; releases 8 a frame for 2 s; after a move 16 a frame until the gap between the grains' and the loop's trip-length profiles is at most 1.2 × the expected noise; the strike 8 a frame for 2 s at v = 1.

### 3.5 The move (FD §3.4, unchanged in method)

- **Gesture.** Press on land inside the box at A; drag; release at B at least 5 km of ground from A.
- **Rule.** Q = the place nearest B; sources = places other than Q whose centres lie within 10 km of A. If no source holds a job: *"Nothing to move there."* for 3 s.
- **Apply:**
  1. the relabel pass;
  2. the next readback measures b (assert sources 0, Q + M);
  3. D = Σ b_j C[j, Q] / M;
  4. the line *"Moved {M} jobs {D} km. The total stays the same."*;
  5. post `{cmd: 'move', b}`;
  6. store the move in the mark.
- **Keyboard:** M, arrows (5 km a press), Enter, Esc.
- **The autopilot's move:** A = place 0's centre, B = 40 km at bearing 160°, animated over 1.5 s. DF2: M = 16,006 from 34 places, D = 43.9 km, Q = place 34 at (9.466, −38.048).
- **The shared move** (`#move=ax,ay,bx,by` in the URL, local km): parsed at load; applied at B5's entry by the same rule, with the shared line (CONCEPT §9.2).

### 3.6 Statistics (`stats.worker.js`)

From each readback (job for every grain):
- the count (grains with 0 ≤ job < K, which the UI shows) and b_j;
- the mean trip and the own-place share;
- the visitor's trip km with a change log;
- accepted swaps per second;
- the Seminole/Orange flows;
- the profile gap against the loop's;
- **the guess's answer**: the held (β = 2) loop table's mean trip cost, Σ p_ij c_ij / N, after the move and before it. DF2: 7.80 and 5.49 km.

The answer prints one decimal.

### 3.7 Correctness tests

Run with `node tests/run.mjs`. All must pass before any screenshot round. FD §3.6's tests are kept: T1–T8, T-rate, T-softmax, T-attention, T-hash, T-xor, T-canonical, T-conservation, T-equilibrium, T-network, T-data, T-words. New or changed:

| Test | Checks |
|---|---|
| T-places | The density places on the real network at K = 512 reproduce DF2: homes per place min 25, median 445, max 2,306; ring medians of homes per place within ±35% of the overall median; the median spacing within 20 km at most 0.6 × the median beyond 40 km; place 0 is the node nearest (0, 0). At K = 256 the same two ratio checks hold. |
| T-land | `land-ref.js` on the real network (b = a) reproduces DF2's fields: at β = 0.1, ring means within 0.2 km of downtown −18.39, 25–35 km −9.03, 85–95 km +0.27 (relative to the land's mean); at β = 2, the core's p10–p90 spread within 0.2 km of 6.04; within 5% of the limit slope, at least 93% held and 82% at β = 0.1. |
| T-lip | For every land field the build makes in a full autopilot run (every dawn update and the mixes between consecutive ones, the mix to the held field, five rungs, the settling posts, five moved rungs, the struck field): over all pairs of neighbouring land cells (axes and diagonals), |ΔH| ≤ |Δx| × 1.0001 + 10⁻⁴ km. DF2: 0.9987 at dawn, 0.9994 in mixes, 1.0000 held. |
| T-dawn | With the default home: the first dawn field lies below L0 − 0.05 only within 4 km of the visitor's own place's centre; adding a row never raises any cell; with all 512 rows, between 40% and 50% of the land lies below L0 − 0.05 (DF2: 44% at L0 = 3.44); the field's cells outside the land are ignored by every audit. |
| T-fall | For every grain in states warm, held, moved-warm, moved-held, on the network's prices: Hn(home) − Hn(job centre) ≤ road length + 0.01 km, violations 0. Held, the median fall over length is at least 0.99, with at least 70% at 0.95 or more. DF2: 0.998 and 72.3%. |
| T-meet | At 1,000 random homes (sample seed 4242), held at β = 2, with the held trip of §3.1: \|priceAt(c) + L − priceAt(home)\| ≤ max(0.15, 0.03 L) km at 95% or more. DF2: 99.5%. |
| T-tile | For the default home's tile, held and warm: \|tile − priceAt\| ≤ 0.03 km at 1,000 random points; the tile's steepest neighbour slope ≤ 1.001. |
| T-gauge | After B0, the land mean of every field is 0 within 10⁻⁶ km. |
| T-ladder | After the autopilot's move, all five rungs solve within 10 s in Node; the means at β = 0.1 and 2 are 19.64 and 7.80 km within 0.02 (DF2). |
| T-crater | After the autopilot's move, held (β = 2): the field's lowest land cell lies within 6 km of B (DF2: 4.26); downtown's land (0–3 km) stands at least 34 km of price above it (39.5); the region more than 6 km below the median has an equivalent diameter between 75 and 110 km (92.6). |
| T-guess | The held mean trip after the autopilot's move is 7.80 ± 0.05 km, before it 5.49 ± 0.05; re-solved at β = 5 and 10, the after value changes by less than 2% (DF2: 7.71, 7.70; spread 1.27%). |
| T-strike | The struck loop (lines 9 to 13 removed) returns v = 1 and rows that sum to a; its β = 0.1 land is identical (10⁻⁶ km) whether or not a move has been applied. |
| T-route | Five random released routes: the polyline length equals the Dijkstra road length to 10⁻⁶ km, and the route starts at the home's road point. Five held trips: straight, length = \|home − c_j*\|. |
| T-jfa | On the real network, the GPU walk equals `land-ref.js`'s chamfer within 0.05 km of price at 99.9% of 10,000 random cells (run in the browser by `selfTest`). |

In-browser checks, through `window.__repose.selfTest()`, run by `?test=1` or `eval`. Any failure prints `console.error`, so `shoot.mjs` exits 1: T-parity and T-gpu-conservation (FD §3.6), T-jfa, T-tile, a slope audit of the current field, and the dawn's slope log.

---

## 4. Data loading

1. **`index.html`** contains, in order:
   - `<link rel="stylesheet" href="css/repose.css">`;
   - the import map `{"imports": {"three": "./vendor/three/build/three.module.js", "three/addons/": "./vendor/three/examples/jsm/"}}`;
   - `<script src="data/cover.js"></script>` and `<script src="data/counties.js"></script>`;
   - `<script type="module" src="js/repose/main.js"></script>`;
   - a `<noscript>` paragraph linking to `plain.html`;
   - the overlay DOM skeleton: words, count, signature with the role line, controls, the hidden live region.
2. **`main.js`**:
   - choose the route (§9.1);
   - build the renderer;
   - compute the land mask from `COUNTIES` (point in polygon at cell centres), then fill every non-land component that does not touch the box's edge and is smaller than 400 cells (in `counties.js` there are 47, the largest 78 cells, 3.5 km²; DF2);
   - compute the sky table and the light for the sun at 2.5° on today's path;
   - draw the first frame: the plain at L0 with the sun at 2.5°.
   - Target: the first frame under 1.0 s after `DOMContentLoaded` on localhost; hard limit 3 s (A1).
3. **Then, in parallel:** start `places.worker`: the graph, the homes, the dealt grain, the density places, the cells, the homes per place, the intrazonal costs. It posts the dealt home first; the grain appears on the plain (fading in over 0.3 s if after the first frame). Then the CSR arrays go to the row pool, and the visitor's released route to its own place goes to the main thread for the dawn's trip.
4. **Rows stream in** in the dawn order. The land worker opens them on the schedule (CONCEPT §3, B0) and makes the dawn fields (§2.3). When all rows exist, `loop.worker` solves β = 2 and warms down the ladder (§3.2). `land.worker` and `gpu/land.js` make the held field first, then the four warmer rungs. The beat clock waits for anything late, and logs the wait.
5. **When L1 appears**, `stone.worker` loads the plates and studies (§2.5). The main thread loads `studies.js` too, for the index.
6. **`plain.html`** is fetched in an idle callback after 20 s, or at the first record open, and parsed once (CONCEPT §6).
7. **Fonts.** `@font-face { font-family: "JetBrains Mono"; src: url(../fonts/JetBrainsMono-400.woff2) format("woff2"); font-display: swap }`. The voice uses installed serifs and loads nothing.
8. **Workers are classic.** The first line of each is `self.window = self;`, then `importScripts(...)` (R7 §4).

---

## 5. The beats as a state machine

### 5.1 The beat clock

The beat clock advances only while the page is visible, *Pause* is off, and no record, index or mathematics band is open. **It also waits for computation:** a state whose entry needs a row, a field, a ladder or a route that is not ready holds its entry until it is, and every later time shifts by the same delay. Every state's entry and exit is logged to `window.__repose.beatLog()` with the clock, the wall time and the enabled inputs.

### 5.2 The states (DESKTOP-3D, normal motion)

Times are beat-clock seconds at entry for a visitor who acts when invited; brackets give the passive visitor's. Camera rests are CONCEPT §3's table. Sun altitudes are CONCEPT §3's schedule, on today's path.

| State | Entry | What happens | Inputs | Exit |
|---|---|---|---|---|
| **B0 PLAIN** | 0.0 | LOW; the plain at L0; the grain; the count, signature with role line, controls; the trip draws over 1.0 s from 0.6 s | look-drag | the first row (1.6) |
| **B0 OPEN** | 1.6 | the first hollow opens over 0.6 s (boom); from 2.6 s rows open on k(t) = round(512 × ((t − 2.6)/4.9)²); dawn fields 10 a second; slope logged at 10 Hz | look-drag | all rows open (7.5) |
| **B0 SETTLE** | 7.5 | the loop solves β = 2; the mix to the held field over 1.0 s; then the gauge | look-drag | mixed (8.6) |
| **B1 PULLOUT** | 8.6 | the pull-out line; the hand drives the PULL-OUT camera (§5.5); no autopilot for 4.0 s, then it completes over 5.0 s | wheel, drag, pinch, ↑ ↓, ← → | the eye at 50 km [17.6] |
| **B2 WARM** | pull-out end [17.6] | the ladder 2 → 0.1, 0.9 s a rung; the chain warms; L1 at +0.5; the route redraws at +4.5; L2 at +5.0 | hold not yet; look | L2 + 4.5 s [27.1] |
| **B3 TRIP** | [27.1] | camera to TRIP over 4.0 s with the living-elsewhere line; the trip stands at +4.0 (rising 1.0 s); L3 at +5.4 | click land (live there), look | L3 + 4.5 s [41.5] |
| **B4 INVITE** | [41.5] | *Hold anywhere: the morning if only distance mattered.* | hold, click land | a hold, or [49.5] (*"Holding it for you."*, 4.0 s autopilot hold) |
| **B4 HELD** | hold | β 0.1 → 2 over 3.0 s; camera → CHAMBER over 4.0 s; the held trip (straight) draws, the grain slides 2.0 s; the pour (phase 0 → 1 over 3.0 s once β = 2); the thread stands at the floor and meets the level; sun to 16°; low-pass closes; no words | release | release |
| **B4 RELEASED** | release | β → 0.1 over 2.0 s; walls slump; the camera keeps its height above the land; pour returns and fades; trip redraws by road and stands, overshooting; 1.0 s stillness; L4 +3.0, L5 +7.5, L6 +12.0 | hold (again) | L6 + 4.5 s [65.5] |
| **B5 MOVE** | [65.5] | camera to HIGH 4.0 s; the invitation (or the shared move) | drag on land, M, hold | a move, or [76.5] autopilot (*"Moving jobs for you."*) |
| **B5 SETTLE** | move | readout line; passes 1–6 at 300 ms with fields, then to convergence; the second ladder solved behind | hold, look | converged at β = 0.1 |
| **B5 CODE** | settled | the code band slides in; L7 at +1.0, L8 at +5.5; the chain at 16 sweeps a frame | hold, look, code edits | L10 shown and 4.5 s [102] |
| **B5 YOURS** | inside CODE | each trade of the visitor's grain redraws its route; L9 after the third change, or at L7 + 12.0 with two; L10 at L9 + 4.5 (or L7 + 12.0); the band folds away with L10 | as CODE | with CODE |
| **B6 GUESS** | [102] | the guess line and *Skip*; a vertical drag raises the guess thread at A | drag, ↑ ↓, Enter, Skip | a guess, Skip, or [110] |
| **B6 HOLD2** | guess done | *Hold again.*; held: the moved ladder, the crater (boom) | hold | release, or [116] autopilot 4.0 s hold |
| **B6 ANSWER** | release [120] | 2.0 s slump, 1.0 s stillness; the answer line and threads at +3.0; L11 at +7.5; L12 at +12.0 | hold | L12 + 4.5 s [136.5] |
| **B7 STRIKE** | [136.5] | 1.0 s stillness; L13 with the readout 6.0 s; at +7.5 the compact code band and the strike line; struck (K, click, or autopilot at +13.5): land mixes 2.0 s to the struck field, L14 at strike + 2.0; restore at strike + 7.0 (or K), land mixes back 2.0 s | K, click on the struck lines, hold | restore + 2.0 s [161] |
| **B7 WORK** | restore + 2.0 | L15; the symbols become links; the signature gains *LinkedIn* and *the studies map*; *Arrive* appears | everything | none (free) |
| **B8 FREE** | L15 | hold, moves (each re-solves and settles), click land to live there, K, index, records, mathematics, *Share this morning* after a move | everything | *Arrive* |
| **B8 RETURN** | Arrive | camera to RETURN over 6.0 s; the sun sweeps to today's sunset azimuth at 6°; L16 1.0 s after rest | index, *Morning again* | *Morning again* → B0 with a new seed and jobs restored |

### 5.3 Reduced motion (any route)

Every camera move is a cut with a 250 ms crossfade; nothing animates longer than 300 ms.
- B0: the plain with the grain and its drawn trip for 1.0 s, then a cut to the first hollow, then after 1.5 s a cut to the held field (computed first).
- B1: the first input, or 4.0 s, cuts to HIGH.
- B2: a cut from held to the β = 0.1 field.
- B3: the trip is shown drawn and standing.
- B4 and B6: the holds switch between two stills (the warm field and the held field); the chamber is a cut; the pour is the heap, without motion.
- B5 and B7: the settling and the strike are two stills each.

Every word, record and link is present; *Pause* is always visible.

### 5.4 Autopilots

- **The pull-out** completes after 4.0 s idle in B1.
- **The first hold** at B4's entry + 8.0 s, for 4.0 s.
- **The move** at B5's entry + 11.0 s.
- **The guess** is skipped at B6's entry + 8.0 s.
- **The second hold** 6.0 s after *Hold again.*, for 4.0 s.
- **The strike** at B7's entry + 13.5 s, restored 7.0 s later.

A fully passive visitor reaches the crater at about 117 s and L15 at about 161 s.

### 5.5 Camera rules (`camera.js`)

- **The rests** are CONCEPT §3's table, computed from the current home, places, fields and sun.
- **The pull-out.**
  - Let s0 be the LOW eye's distance from the grain, b0 its bearing from the grain, and u in [0, 1].
  - Distance s = s0 × (50 km / s0)^u. Height above the land below the eye h = exp((1 − u) ln h0 + u ln 14) km, h0 the eye's height above the land below it at B1's entry (at least 0.05 km, by the rule below). Vertical field of view 55° − 5° × u. Target: the grain. Bearing b0 + orbit, orbit in [−60°, +60°].
  - Inputs:
    - wheel: Δu = +0.1 per 100 of deltaY (positive deltaY rises), smoothed with τ = 0.25 s;
    - vertical drag: Δu = +Δy / 300 px (dragging down rises);
    - pinch: Δu = −Δ(finger distance) / 300 px;
    - ↑ +0.1, ↓ −0.1;
    - horizontal drag: orbit 1° per 4 px; ← → 5° a press.
  - After 4.0 s without input in B1, u eases to 1 over 5.0 s on cubic-bezier(.65, 0, .35, 1).
  - Nothing else is driven by the wheel.
- **Paths** between rests ease the logarithm of the distance to the target on cubic-bezier(.65, 0, .35, 1), 3 to 6 s, no roll.
- **Free look:** drag on sky, or anywhere when nothing else is bound: ±30° yaw, ±12° pitch, springing back when a beat begins; ← → the same.
- **During B0** the LOW eye's height is held at 0.30 km above the plain's level L0, whatever the land does below it, except that it never goes below the land + 50 m (when the plain's level lifts at the end of B0, the eye rises with any land that climbs under it).
- **Through a release** the CHAMBER eye keeps its height above the land below it, so it sinks with the slump.
- **The eye never goes below the land + 50 m**; every rest is checked by `restAudit()` (P5).

### 5.6 The phone (PHONE-GPU)

The same states and times. Rests recomposed for 375 × 812 as CONCEPT §10 says. The tile is 512² over 16 km; the pour within 5 km; the horizon map 512²; the sky table 128 × 64.

---

## 6. How works open and close (FD §6, unchanged except where marked)

1. **Triggers:** an index row (*Index*, or W); a code symbol's list (`a`, `b`, `km`, `trips`) or the tools note; **a click on stone** (a ray against the land, inside a work's mask); a study row.
2. **On open:** within 0.5 s the record band slides in (opacity 0 → 1 and 24 px → 0 over 500 ms on (0.16, 1, 0.3, 1)); focus moves to the record's `h2`; the beat clock pauses. Behind the band, the camera flies to the work's WORK rest over 4.0 s, the sun easing to 30° on today's path (a cut under reduced motion); the tile and the 8 km work mask move to the work. Opening another record retargets from where the camera is.
3. **The record band** sits on the left: 40% of the width, at least 420 px, full height, flush left, a solid band of oklch(0.20 0.012 245) at 92% opacity, no blur, radius or shadow; 48 px padding; text at most 60 ch, scrolling inside itself.
4. **Content** (`records.js`): FD §6 item 4 word for word (works, tools and About cloned from plain.html with the documented removals; the 26 studies from `STUDIES`; the check record first in the check; images `-s.jpg` with `-l.jpg` in a `<dialog>`; films as `<video controls preload="metadata" poster=…>` from `assets/films/`, muted until sound is on; every record ends with *This sheet, plainly*).
5. **On close** (Esc, *Back*): the band goes out in 330 ms, the camera flies back over 3.0 s, focus returns to the control that opened the record, the clock resumes.
6. **Under `file://`** the fetch of `plain.html` fails; records become links to `plain.html#<id>`.

---

## 7. Quality scaling

T0 is the target: the RTX 4060 Laptop at 1440 × 900.

| Tier | Pixel ratio | Antialias | Sweeps at full rate | Land mesh and field | Tile | Horizon map | Sky table | Pour within |
|---|---|---|---|---|---|---|---|---|
| T0 | min(dpr, 2) | on | 16 | 1024² | 1024² over 24 km | 1024² | 256 × 128 | 9 km |
| T1 | min(dpr, 1.5) | on | 12 | 1024² | 512² over 20 km | 1024² | 256 × 128 | 9 km |
| T2 | 1.0 | off | 8 | 768² | 512² over 16 km | 512² | 128 × 64 | 7 km |
| T3 | 0.8 | off | 6 | 512² | 512² over 16 km | 512² | 128 × 64 | 5 km |

- **Start tier** from `WEBGL_debug_renderer_info`: "Intel", "UHD", "Iris" or "Radeon(TM) Graphics" start at T2; "Apple M" at T1; others at T0; `?tier=` overrides.
- **The monitor:** the median frame time over the last 90 visible frames; above 18.5 ms for 2 s, step down; below 11 ms for 10 s, step up once a session, never above the start tier + 1; step-ups never turn antialias on.
- **Persistence:** the tier is stored in `repose.v1` with the renderer string.
- **Never changes N or K.** A tier change rebuilds the fields at the new resolution in the background and swaps when ready. The mathematics shows the tier.

---

## 8. The phone version

**Route.** PHONE-* applies when `matchMedia('(pointer: coarse)').matches && innerWidth <= 820`, or `innerWidth < 700`, or `?phone=1`. PHONE-GPU: WebGL2 with `EXT_color_buffer_float` or `EXT_color_buffer_half_float`; K = 256 (density places), N = 65,536, fields 512² (T3's settings). PHONE-CPU: no float render targets; K = 256, N = 16,384 in `cpuchain.worker.js`, drawn by `section.js` (§9.2).

**Layout at 375 × 812 (PHONE-GPU).** The canvas fills the screen; the page does not scroll in the experience. The lower 28% is the text area: the words at 17 px / 1.5 (at most 30 ch), the count at 14 px mono, the signature with its role line, *The same facts, plainly*, *Index*, *Sound*, *Pause*. The code appears there as a horizontally scrolling block (13 px). Records and the index are full-screen sheets.

**Memory.** Node distances Uint16 (16 MB at K = 256); fields 1 MB each (five rungs × land and tile, two job states, struck: 22 MB); work masks 1024² for the box and 1024² for the work tile. Keep the whole under 120 MB, because iOS kills pages that overspend (R1 §2).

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

Monge's second projection: a vertical section of the land along the line from the visitor's home through downtown to the box's far edge. The land profile is H sampled every 100 m along the line (from `land-ref.js` at 512² on the CPU), drawn at 1:1 in length and `REPOSE_V` in height, filled with the sand albedo under a flat sky gradient; hollows are V-notches at 34°; the visitor's grain a 5 px cobalt dot at its home on the profile; the trip stood on end as a cobalt vertical line at the job's position if it lies within 2 km of the section (else its length printed). At first light the profile is a level line that notches open from the home outward on the same schedule. FLAT-2D: 1440 × 900, the section in the middle 60%, the words below. PHONE-CPU: the section in the upper 72%. The same beats and words; the pull-out widens the section's span from 10 km to the whole line by hand; the hold cross-fades the profile between warm and held in 300 ms; the move is a horizontal drag along the section; the guess a vertical drag; K strikes. The first Tab stop and a visible link at the top left: *The same facts, plainly*.

### 9.3 No JavaScript

`<noscript>` shows one paragraph and the plain link: *"This is a model morning of Central Florida's trips to work, computed live as a desert of sand. Without JavaScript, the same facts are here:"* followed by *The same facts, plainly*.

### 9.4 Keyboard and pointer

All key handlers test `event.code`, because `shoot.mjs` sends `key` and `code` both set to its argument.

| Key or gesture | Action |
|---|---|
| `KeyH` | toggle hold, everywhere |
| `Space` | hold (keydown and keyup), only while the world element has focus |
| `ArrowUp`, `ArrowDown` | rise and descend in B1; set the guess in B6; set the drop during a keyboard move |
| `ArrowLeft`, `ArrowRight` | orbit in B1; look elsewhere; set the drop during a keyboard move |
| `KeyM` | start a keyboard move from the view's centre |
| `Enter` | live at the view's centre (B3 onward), apply a keyboard move, confirm a guess, or open the focused item |
| `KeyK` | strike or restore the column step (B7 onward) |
| `KeyW` | index |
| `KeyL` | the mathematics |
| `KeyS` | sound |
| `KeyP` | pause |
| `KeyG` | find my grain (TRIP) |
| `KeyA` | arrive |
| `Escape` | back, or cancel a keyboard move |
| `KeyN` | skip to the next beat |
| pointer press, still for 250 ms (within 6 px) | hold until released |
| wheel, vertical drag, pinch in B1 | the pull-out |
| horizontal drag in B1 | orbit |
| vertical drag in B6 GUESS | the guess |
| pointer drag from land in B5 MOVE or B8 | move jobs |
| pointer drag from sky, or anywhere when nothing else is bound | look |
| click on land in B3 to B8 (not on stone) | live there |
| click on stone | open the work's record |
| click on the struck lines in B7 or B8 | strike or restore |

- **Tab order:**
  1. *The same facts, plainly*;
  2. *Index*;
  3. *Parag Gupta, PTP, RSP1*;
  4. *Sound*;
  5. *Pause*;
  6. the world, a focusable element named *"The land. Arrow keys rise and look; H holds."*;
  7. the code symbols when present;
  8. *The mathematics*;
  9. *Share this morning*;
  10. *Arrive*.
- **Focus rings** appear at once: 2 px, oklch(0.93 0.01 80), offset 3 px.

### 9.5 Access, and where words may sit

- The canvas is `aria-hidden="true"`. A polite live region speaks one sentence per beat from `words.js`.
- Every number shown is text. The voice is at least 20 px on desktop and 17 px on phones. `font-synthesis: none`. No `maximum-scale`.
- **Words sit over sky or over land the camera holds still, in the lower-left area** (lower 28% on phones). `__repose.contrastAudit()` measures each text box against the composited pixels beneath it: at least 4.5:1, or 3:1 at 24 px and above. Where a rest fails, move the camera, never put the text on a panel.

### 9.6 URL parameters and hooks

**Parameters:**
- `?nowebgl=1`, `?phone=1`, `?tier=0..3`;
- `?seed=<int>`; `?home=x,y` (local km);
- `?beat=open|held|warm|trip|chamber|move|hold2|strike|free|return`, which fast-forwards (rows and fields complete, the autopilot's move applied where the beat follows it) and jumps the camera;
- `?test=1` runs `selfTest()` at load;
- `#move=ax,ay,bx,by`, a shared move (§3.5).

**`window.__repose`** is always present:

| Hook | Does |
|---|---|
| `hold(on)` | starts or stops a hold |
| `move(ax, ay, bx, by)` | applies a move between local-km points |
| `home(x, y)`, `guess(km)`, `strike(on)`, `rise(u)` | sets a home; sets a guess; strikes or restores the column step; sets the pull-out's u |
| `beat()`, `beatLog()`, `jump(name)` | the current state; the log with enabled inputs; a jump |
| `state()` | `{ beta, rung, vHash, jobsTotal, count, fieldsReady, rowsArrived, tier, struck }` |
| `count()` | the read-back count |
| `slopeAudit()` | P1: the largest \|ΔH\|/\|Δx\| over 100,000 neighbour land pairs of the current field and tile |
| `dawnLog()` | P1, A5: each dawn update's time, rows arrived, the place ids added, and its slope audit |
| `fallAudit()` | P1, T-fall: violations, median fall/length, share ≥ 0.95, for the current state |
| `meetAudit()` | P2: the visitor's held trip L, priceAt(home), priceAt(centre) and the gap |
| `pourAudit()` | P3: for every heap in view, its beads and the grains whose held job is that place within the drawn radius |
| `landHash()` | P1: a hash of the current mixed field's samples on a 64² lattice |
| `inspect(who)` | P2: `'visitor'` → { routeKm, dijkstraKm, straightKm, threadDrawn, homeH, jobH, home, state }; a number n → n random grains' homes and jobs |
| `restAudit(name?)` | P5, P6, P7: border coverage, corners in frame, beads at 2 px or more, hollows in frame, lit far wall share and the four points (CHAMBER), stoneWidth, stoneLit and faceOnDeg (WORK) |
| `sun()` | `{ azimuthDeg, altitudeDeg }` |
| `audio()` | `{ on, grainsPerSec, booms, lowpassHz }` |
| `beads()` | `{ drawn, pouring }` |
| `accentMask()` | P9: screen boxes of accent objects |
| `contrastAudit()`, `wordAudit()` | A20, and one block of words at a time |
| `records()` | A22 |
| `cameraLog()`, `holdLog()` | the camera's path with the input that drove each change; each hold's β ramp |
| `selfTest()` | T-parity, T-gpu-conservation, T-jfa, T-tile, slope audit |

### 9.7 The mark (`mark.js`)

`localStorage['repose.v1']` holds `{ v: 1, first: ISO date, visits, home: grainIndex, log: [km × 5], moves: [{a: [x, y], b: [x, y], m, d}], guess: {km, truth}, tier, renderer }`. The grain index is stable because places and homes use fixed seeds (§3.1). Nothing is sent anywhere. *Share this morning* writes the last move into `location.hash` as `#move=ax,ay,bx,by` (one decimal) and copies the URL with `navigator.clipboard.writeText`, with the line *"Link copied."* for 2 s.

### 9.8 Pitfalls already found

FD §9.8 items 1 to 11 and 13 stand: the `window` global in Workers; the signed hash; asymmetric Δ; shared warm-start arrays; culled points; undisposed float targets; `NearestFilter` on float state textures; r170's missing `Timer` and `GPUComputationRenderer`; `event.code`; holds and moves by `eval` in tests; the font race; tone mapping with render targets.

From the first draft's look model (DG):
14. **Integer uniform precision.** A uniform used by both stages must have the same precision: put `precision highp int;` in both shaders, or the program fails to link.
15. **The box is not square.** 210.7 × 225.7 km: every lookup from km to texture coordinates needs separate x and y extents.
16. **Gradients exceed 1 at crests.** Central differences across a crest give a vector longer than 1 even though the field is 1-Lipschitz. Test the law with pairwise differences, never with \|∇H\|.
17. **`shoot.mjs` timing is not page time.** Drive frames with `--do "t:eval:..."` and shoot after them; never assume a frame from a time alone.
18. **Large binaries over the test server are slow.** The build ships no binaries and computes every field.
19. **The walk's chamfer is approximate.** Compare it with the jump flood by T-jfa, never by eye.

New in DF2:
20. **The best-access walk was an artefact.** Minimising walk plus road within 6 km made 99% of real-morning trips walk over 1 km (median 5.9 km, at the cap). Released trips are drawn by road from the home's own road point; held trips are straight.
21. **Audits must skip the sea.** A cell outside the land mask next to a hollow is not a slope; DF2's first dawn audit reported 16.7 that way. Every slope audit pairs land with land.
22. **Gaps between county polygons** drew narrow shafts to the sea from HIGH. Fill non-land components under 400 cells that do not touch the box's edge (47 in `counties.js`, all under 4 km²).
23. **Cap after the walk.** Capping the node prices before the walk draws the road network as valleys on the first frame. The dawn cap is softmin₂(L0, W).
24. **The release drops the land under the chamber** by several kilometres at the real morning. A camera held in absolute height ends up far above the land, looking down at grains lining roads (DF2 frame `shots/P-30s.png`). The CHAMBER eye keeps its height above the land.
25. **A golden-angle heap** reads as a sunflower pattern, not sand. Scatter the heap by a hash.
26. **A sky without ozone** turns the twilight zenith green (DF2 `skytest`). Keep the ozone term.
27. **The held place is not the own place** for about a third of homes (own place held 67%, DF2). The dawn trip goes to the own place (the chain's start); the held trip goes to the place the land falls to. Both are right; label neither as the other.

---

## 10. Acceptance checks

The builder runs all of these before declaring a phase done, and the critics run them again. Run from the option folder at `http://localhost:4180/round-2/option-b-opus/`. If it is down, run `python -m http.server 4291` in the option folder, use `http://localhost:4291/`, and stop the server afterwards.

| # | Check | How | Pass |
|---|---|---|---|
| A1 | First frame within 3 s | `node ../tools/shoot.mjs <url> shots/a1 --at 1,2,3` | The 2 s frame shows the plain, the grain, the count *262,144 trips to work*, the name and the role line. |
| A2 | No errors | `shoot.mjs` exit 0 for index (desktop, `--mobile`, `--reduce`, `?nowebgl=1`, `?test=1`), `plain.html`, `map.html` | exit 0; `errors` and `failed` empty |
| A3 | Frame rate | `fps` at the end of runs of 15, 60 and 170 s (the last with both holds, the move and the strike), at 1440 × 900 and `--size 1920x1080` | ≥ 58 at 1440 × 900; ≥ 50 at 1920 × 1080; renderer recorded |
| A4 | The count never changes | frames at 2, 15, 60, 120 s, after `eval:__repose.move(0,0,13.7,-37.6)`, during a strike and after `eval:__repose.jump('return')` | "262,144 trips to work" in every frame |
| A5 | The opening | `?home=1,11.4`, `--at 0.5,2,3.6,5.3,6.6` beside F01 to F05; `eval:__repose.dawnLog()` | 0.5 s: the plain and the grain; 2 s: the trip drawn and one hollow under the grain; 5.3 s: hollows to the horizon and the ground open around the grain. The log shows the visitor's own place first, places in distance order, and every update's slope ≤ 1.001; the trip finished before the second place opened. No plan view, no road lines, no front sweeping across the land. |
| A6 | The held sea and the pull-out | `?home=1,11.4`: `--at 9,12` beside F06; a run with `--do "11:wheel:0,600;12:wheel:0,600"`; a passive run shot at 18 beside F07; `cameraLog()` | The held sea to the horizon with the far land in haze. The camera rises with the wheel and not before; with no input it holds still until 12.6 s. At the end the grain and at least 200 hollows are in frame (`restAudit('HIGH').hollowsInFrame`). |
| A7 | The morning | `--at 18,23,26` beside F08 | One valley around the city from HIGH; L1 during the warming, L2 after; `landHash()` constant from the warming's end for 5 s. |
| A8 | Your trip | `?home=1,11.4&beat=trip`, shots at 3 and 8 beside F09 | The route by road on the land, the thread standing at the job, the level from the home; L3 with live numbers; `inspect('visitor')` passes P2 check 1. |
| A9 | The first hold | `?home=1,11.4&beat=chamber`, `--do "4:eval:__repose.hold(true);12:eval:__repose.hold(false)"`, shots at 3, 11, 16 | At 11 s, beside F10: the P6 checks; `meetAudit()` passes; `pourAudit()` passes; at least 1,000 beads at 2 px or more; no words besides the count, the signature and the controls. At 16 s, beside F11: β = 0.1, the walls gone, the beads gone; L4 within 4 s after. Repeated at `?home=-14.3,-35.1` beside F12. |
| A10 | Release returns | `holdLog()` and `landHash()` after A9 | No held frame after release + 2.0 s; hash equal to the warm rung's (P4). |
| A11 | The move | `?beat=move`, `eval:__repose.move(0,0,13.7,-37.6)`, shots every 0.5 s for 4 s, then at 10 s | The land visibly settles over the first six passes (frames differ); then the code band; `state().jobsTotal` = count; the readout reads 16,006 ± 2% jobs, 44 km. |
| A12 | The crater | `?beat=hold2`, `--do "4:eval:__repose.hold(true);10:eval:__repose.hold(false)"`, shot at 9 beside F13 | The crater's cone across the view; T-crater's numbers on the live field. |
| A13 | The guess | `?beat=hold2` with `eval:__repose.guess(7)` | The answer line reads *Held, the average trip is {7.8} km now. Before your move, {5.5}. You guessed 7.0.*, and three threads stand at A. |
| A14 | Mathematics | `node tests/run.mjs` | exit 0 |
| A15 | GPU self-test | `?test=1 --at 10` | exit 0 (T-parity, T-gpu-conservation, T-jfa, T-tile, slope audit, the dawn's slope log) |
| A16 | Keyboard | Tab through, then W, Kennedy, Enter, Esc; ↑ in B1; H; M, arrows, Enter; K in B7 | The first three stops are *The same facts, plainly*, *Index* and the name; records open with focus on `h2`; Esc returns focus; every key works as §9.4. |
| A17 | Phone | `--mobile --at 1,3,6,10,30,60` and `--do` a pinch-out at 10 s | 3D in portrait; the grain and the first hollow by 3 s; words readable in the lower 28%; `scrollWidth` ≤ 375; the pull-out answers the pinch. |
| A18 | Reduced motion | `--reduce --at 0.5,2,4,12,30` | Every frame a still: the plain with the grain and trip, the first hollow, the held sea, HIGH, the standing thread. Words present. |
| A19 | No WebGL | `?nowebgl=1 --at 2,6,15,40` | The section, notched open from the home outward by 8 s; the words; the plain link first; a hold (H) cross-fades the profile. |
| A20 | Contrast | `eval:__repose.contrastAudit()` at each beat | Minimum ≥ 4.5:1 (≥ 3:1 for text ≥ 24 px). |
| A21 | Bans | `grep -rnE` over `index.html css/repose.css js/repose/` | No matches for: `→` in link text; ` · `; `transition: all`; `#000\b\|#0B0B0B\|#111\b`; `maximum-scale`; `262144\|262,144`; `gsap\|lenis\|ScrollTrigger\|EffectComposer`; `text-transform:\s*uppercase`; `fillText\|TextGeometry\|CSS2DRenderer` (outside `section.js`). |
| A22 | The portfolio | `eval:__repose.records()`; each work opened in turn | All 42 plain.html ids reachable; each of the six works, three tools and About matches plain.html's section text after the documented removals; 26 study records, each linking `map.html#<id>`; each film reaches `readyState ≥ 2` when opened; at each work's WORK rest, `restAudit('WORK')` gives stoneWidth ≥ 0.35, stoneLit ≥ 0.80, faceOnDeg ≤ 15 (P7). |
| A23 | Nothing invented | read every string in `words.js` and the check record | Each number is live, from plain.html, or from R7 §3 with its source in the record. |
| A24 | Untouched | `cmp plain.html Delte_This/index.original.html`; open `map.html` | Identical; the map loads, and its links point to `plain.html#…`. |
| A25 | Sound | `eval:__repose.audio()` before and after `key:KeyS` | No context before; grains follow the land's change; one boom by the end of B0; 0 grains a second once held and settled. |
| A26 | The mark and the share | choose a home, move jobs, reload; then open the copied `#move=` link in a fresh profile | L3 ends *"Last time: {x}."*; the move's line lies on the land from the first frame; the signature's line names the move for 6 s. The shared link plays B5 with the shared move and its line. |
| A27 | Hidden tab | `document.hidden` stubbed, or by hand | The beat clock, sweeps and field work stop. |
| A28 | Stability | a 5-minute run (`--at 300`) with three moves and two strikes by `eval` | No context loss; heap at 300 s ≤ 1.2 × the 60 s heap where `performance.memory` exists; GPU fields of superseded job states disposed. |
| A29 | Principles | every check in PRINCIPLES.md, P1 to P9 | all pass |
| A30 | Not scenery, not a terrain demo, not a map | the opening at `--at 0.5,2,3.6,5.3,9,18,23,32` and the chamber, crater and work frames, beside `../../option-*/shot-desktop.png`, the board's top ten (`../references/BOARD.md`, "The level to reach"), the Persepolis and Igloo frames, and F01 to F15; a filmstrip at 2 frames a second through B2, B5 and B7 | No frame could be called "a terrain demo", "a map", "fog", "a blob", "a dark ceiling" or "a landing page" (judged; the critics and the gate judge again); no stretch longer than 6 s in which nothing changes on screen but text; the three-stranger test of CONCEPT §11 passes. |
| A31 | Hitches | frame times through B0, B5 SETTLE, both holds and the strike (`performance.now()` deltas logged by `?test=1`) | p99 frame time ≤ 20 ms in each, with at most one field build per frame. |

Art direction is part of acceptance. After every milestone, run the opening and look at every frame beside F01 to F15 and the round-1 screenshots. A milestone is not done while any frame fails A30.

---

## 11. Order of work (the opening first)

1. **Housekeeping.**
   - Move `index.html` to `Delte_This/index.original.html`.
   - Copy JetBrains Mono into `fonts/`.
   - Re-point `map.html`'s 12 links to `plain.html`.
   - Start `BUILD-LOG.md`.
   - Write `js/repose/loop.txt` exactly as CONCEPT §7.2.
2. **The mathematics in Node.**
   - Write `chain-ref.js`, `land-ref.js` and `tests/` (§3.7) until every Node test passes: T-places, T-land, T-lip, T-dawn, T-fall, T-meet, T-gauge, T-ladder, T-crater, T-guess, T-strike and T-route.
   - The places, rows, loop and land code run under Node.
   - Time the rows, the ladder, the prices and one dawn update; log them against DG6 to DG8 and DF2.
3. **GPU land, sky and state.**
   - `gpu/land.js`: seeds, jump flood, the dawn cap, gauge, horizon maps, rung mixing.
   - `gpu/sky.js`: the table, the light values, aerial perspective; check the colours against `skytest2-output.txt`.
   - `gpu/state.js`: sweeps, relabel, pour phase, readback.
   - Pass T-jfa, T-tile, T-parity and T-gpu-conservation in the browser (`?test=1`).
   - **Time the dawn chain in a browser on a T2 machine** (an Intel or Iris laptop, or `?tier=2` with CPU throttling 4× in DevTools): the first frame, the dealt grain, the trip, the first row. Log the times. If the first row is later than 1.6 s, the beat clock waits; record by how much.
4. **The opening at full craft (B0 to B2).**
   - Build: the plain, the grain, the trip, the dawn fields on schedule, the settle to the held field, the pull-out by hand, the warming, HIGH; the land material and light (§2.2) with the fixes of §2.6; the count, the signature with its role line, the controls; L1 and L2.
   - Shoot `--at 0.5,2,3.6,5.3,6.6,9,18,23` (driven by `eval`, §9.8 item 17) and judge beside F01 to F08 and round 1, until A5, A6, A7 and A30 pass.
   - **This step and the next retire the biggest risk (CONCEPT §11). Do not start step 6 until both have.**
5. **Your trip and the first hold (B3 to B4).**
   - Build: TRIP, living elsewhere, the standing thread and level, L3; the hold, the CHAMBER rule, the held trip, the pour and heaps, the release, L4 to L6; sound for the land.
   - Pass A8, A9 and A10.
   - Then run the three-stranger test (CONCEPT §11) with the 2 s, 5 s, 17 s and chamber frames and the question about F14.
6. **The move, the settling, the code, yours, the guess and the second hold (B5 to B6).**
   - Build: the relabel, the ring and line, the settling fields, the code band and margin notes, L7 to L12, the guess threads and the answer.
   - Pass A11, A12 and A13.
7. **Temperature, the strike and the work (B7).**
   - Build: L13, the readout, the compact code band, the strike and restore with the struck field, L14 and L15, the signature's links, *Arrive*.
8. **Quality scaling (§7), A3 and A31.** *This ends "Build the core".*
9. **The works and records (§2.5, §6).**
   - Build: the cut and plinth masks, the WORK rest and its sun, studies, ShareFlow, tools and films, the check record, About, the index, and the mathematics band (CONCEPT §9.3) with its live slope, fall and meet checks.
   - Pass A22 and A23.
10. **The return, the mark and the share (B8, §9.7).**
    - Render RETURN and judge it beside F15 before keeping it.
    - Pass A26.
11. **Phone (PHONE-GPU, then PHONE-CPU), reduced motion, FLAT-2D, keyboard and access.** Pass A16 to A20.
12. **A1 to A31**, then the critique rounds.
