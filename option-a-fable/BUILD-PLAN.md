# Build plan: grown once, over water

Option A (LIFE), round 2. Written by the director before the red team. It follows `CONCEPT.md` part by part and `PRINCIPLES.md` rule by rule. Every number here is a starting value taken from a measurement or from the sketch that made the frames in `_scratch/director/shots/`; the sketch (`_scratch/director/view.html`) is the render pipeline below in its smallest form, and the builder starts from it.

Static files. No build step. three.js r170 from `vendor/three/` by import map. No other library. Nothing downloaded.

## 0. Before the plan is frozen

Three things are still open after this pass. They belong to the direction stage, not to the builder.

1. **A stranger judges the stills.** `f1-first-sight-62km`, `e2-welt` and the pair `e5-turn` / `e6-turn-plain-optics`, each in greyscale at 160 px, shown to someone who has not read the concept. Pass: "a sky", "something alive", "its reflection is missing". Fail: "a map", "a graph", "a desert".
2. **The ordinary hand is rehearsed.** One or two wobbling strokes of 20 to 50 km, drawn over 2 to 4 seconds, begun 5 to 25 seconds after load, landing where a first-time drag on the upper two thirds of the arrival frame lands; and the drag of someone trying to turn the view. Report km of own ridge for each, on meshes 48 and 64. The heretic's `visit.mjs` is the base.
3. **The supervisor confirms the two borders**: a surface lowest at one place, against Option C; a pale wet plain, against Option B.

## 1. Files

```
index.html                     the canvas, three DOM layers (words, record, key), the import map, script tags for data/counties.js and data/cover.js
css/once.css                   type and the three DOM layers. Nothing of plain.html's css is touched or reused.
js/once/params.js              every constant in this plan, named, in one place
js/once/main.js                boot: the gate, data, mesh, workers, the state machine, the frame loop
js/once/data.js                decodes the roads; the 32 places from road density; counties; later studies, plates, walls
js/once/mesh.js                the jittered triangular mesh cut to the 11 counties; faces; a grid hash of faces and of tube midpoints; gravity pairs
js/once/solver.js              envelope Cholesky: factor, solve
js/once/rule.js                RULE_LINE, step, heights, touch, build, and the measures (stain, own ridge, live length, energy)
js/once/body.worker.js         one body: its tubes, its clock target, strokes, where the sky comes down, snapshots, replay from a record
js/once/store.js               storage (read, write once, refused) and the address record (encode, decode)
js/once/sun.js                 the sun's azimuth over Orlando for a date; the arrival bearing
js/once/eye.js                 the camera: limits, wheel, turn, move, flights, the crossing
js/once/hand.js                pointer, touch and keys: draw, touch the water, press a place; the ray to the hung surface
js/once/render/gl.js           renderer, targets, the quality governor
js/once/render/body.js         sheet and vessel geometry; uploads at each step; blending between steps in the shader
js/once/render/ground.js       roads, plates, flakes, pencil lines, the land mask
js/once/render/compose.js      the one composite shader: sky, water, mirror, absorption
js/once/render/lines.js        plumb lines and hairlines
js/once/words.js               the twelve sentences, their forms, anchors and clocks
js/once/works.js               the catalogue, records lifted from plain.html, the key, the studies landing, the walls
js/once/sound.js               Web Audio, from the simulation only
js/once/still.js               the Canvas 2D plan: no WebGL, and the stills of reduced motion
js/once/selftest.js            ?selftest
tests/*.test.mjs               the same modules under node
```

Ports, not rewrites: `mesh.js` from `_scratch/concept-mathematician/world.mjs` (`buildWorld`) and `_scratch/research-4/lib.mjs` (`gridGraph`, `mulberry`); `solver.js` from `_scratch/research-4/direct.mjs` (`skyline`); `rule.js` from `world.mjs` (`grow`) and `_scratch/director/export.mjs` (`toFood`, `toNode`); the places from `_scratch/research-5/peaks.mjs`; the Canvas plan from the heretic's `view.html?mode=plan`. `index.html` starts from an empty file; the old one goes to `Delte_This/index.original.html`.

## 2. Data loading

1. `counties.js` and `cover.js` (613 KB together) are the only data before the first frame. From them: the land (11 counties), the mesh, the roads (6,402 lines, 38,139 vertices), and the 32 places, computed live as peaks of the density of non-freeway model road (km within 5 km, peaks at least 12 km apart). A test asserts they equal the table in `world.mjs` within 1 km.
2. After the first frame, by injected script tags: `studies.js`, `study-plates.js`, the six `plate-*.js`, `segments.js`, `mock-shareflow.js`.
3. After that, once: `fetch('plain.html')`, parsed with `DOMParser`. Each record takes its title, status, figures, method list, software list, figure buttons and film from the section with its id. No fact is typed into `works.js` except ids, coordinates and the first lines in `CONCEPT.md` part 6. If the fetch fails, a record shows its first line and a link to the same sheet in `plain.html`.
4. Asserts at load (from strand 5): 6,402 polylines; 38,139 vertices; the first road line decodes to (-82.2504, 29.4105); 26 studies, 16 with trips shown, 15 of them on the land.

## 3. The live computation

### 3.1 The world

| Constant | Value | From |
|---|---|---|
| Mesh | jittered triangular, jitter 0.5 cell, 48, 64 or 80 wide (cell 4.5, 3.3, 2.7 km) | mathematician |
| Mesh choice | one step is timed on the 48 mesh: under 5 ms gives 80, under 10 ms gives 64, otherwise 48 | CONCEPT part 7 |
| Mesh seed, start seed | both from the millisecond of arrival; the reference world is mesh 64, mesh seed 2, start 1 | |
| Start | every tube 0.5, times 0.9 to 1.1 | mathematician |
| Demand | every pair of the 32 places, weight mass times mass over distance squared, summed to 1 | mathematician |
| Rule | exponent 4/3, strength 5, saturating growth, dt 0.2, floor 0.000001 | mathematician |
| Touch | tubes with midpoint within 3 km of the path: `D = min(0.95, 30 * D)`, once for each stroke | heretic |
| Built line | the same tubes: `D = 0.95` | review 2 |
| Height | `h[v] = sum_k w[k][dest] * (p[k][v] - p[dest][v])`; for a point that is not a place, weights `0.15 * mass[k] / M` | mathematician |
| Drawn height | `z = 200 * (1 - exp(-s * h / 200))`. `s` is one constant for each mesh width, never changed during a visit: the value that brings the highest place of the reference world's set body to 50 km before the pressing, which draws it at 44 km (`zs` in `_scratch/director/view-data.js` for mesh 64) | CONCEPT part 7 |

`RULE_LINE` is one string. The worker compiles its inner update from it with `new Function`, and the page shows the same string under the water. The number in it is the only thing that can change.

### 3.2 The two workers

Two module workers, one for each body, started with the same mesh and seeds. They are the same code, so until the first stroke they hold the same numbers bit for bit (test 23). The twin never receives a stroke.

| Message to a worker | What it does |
|---|---|
| `init {mesh, places, pairs, seeds, D?}` | builds the solver; starts from the seeds, or from stored tubes |
| `goto {step}` | steps until it reaches that step, posting after each |
| `stroke {tubes, kind}` | applied before the next step |
| `dest {place or node}` | answered at once from the kept factor and the 32 kept pressure vectors: one more solve at most, under 1 ms |
| `number {mu}` | the twin's worker only, under the water |
| `record` | posts tubes quantised to two bytes each |

After each step a worker posts, as transferred arrays: tube widths, node heights for the place the sky comes down to, the flow in each tube (for the grains and the sound), and four figures: share alive, km of live vein, energy, milliseconds taken.

**The clock belongs to the page.** `target(t)` is piecewise linear: step 10 until the first stroke or 15 s; then 10 to 34 over 30 s, 34 to 84 over 24 s, 84 to 300 over 20 s; then 2.5 steps a second. The page sends `goto`. It draws one step behind the newest snapshot, blending the last two in the shaders, so the body moves at 60 frames a second whatever the step rate.

**A stroke in the frame it is drawn.** The page keeps the two snapshots it is drawing. A new piece of path gives a list of tubes from the grid hash; the page applies the stroke to both snapshots, uploads the changed tubes and the changed patch of the film texture, and sends the list to the body's worker. The next snapshot already holds it.

**After it sets.** At step 300 both workers post `record`, the page writes storage (part 8), and both go on at 2.5 steps a second on working copies. Under the water the twin's worker takes built lines, new starts and the number; on the way back up it is sent `init` with the stored twin.

### 3.3 Correctness

`tests/*.test.mjs` run under node and behind `?selftest`. All must pass before any frame is judged.

| # | Case | Known answer |
|---|---|---|
| 1 to 16 | strand 4's sixteen (`research/04`, section 6) | as listed there |
| 17 | no peak or pit off a place, at steps 25, 110 and 300 | 0 exceptions |
| 18 | the energy `sum L (x²/D + 2 sqrt(D/(1-D)))` between strokes | never rises |
| 19, 23 | with no stroke | the body equals its twin bit for bit; the difference is 0 |
| 20 | the reference built line, 60 steps at 2/3, then 300 at 4/3 | differs from the No-Build treated the same way by under 0.5% (0.02% measured) |
| 21 | at strength 5 on the reference world | cost 1.6 to 1.9, efficiency 0.84 to 0.91, one cut isolates 14 to 21% |
| 22 | share of the mesh alive at step 300 | over 95% at exponent 0.67; under 10% at 4/3 |
| 24 | two tubes at 4/3, k = 1.1, 1.15, 1.3 | the longer wins above 1.100, 1.150, 1.300 in radius |
| 25 | the reference visit (joiner 0: four lines at steps 10, 16, 22, 28) | 68 km of ridge the twin lacks, within 5; the same strokes at step 300 leave under 5% at step 600 |
| 26 | one part in a thousand at the start | under 0.1% at step 400 |
| 27 | the reference line, Kissimmee to Melbourne, at step 300 on the No-Build | touched: 0 km of new ridge at step 600; built: 55 to 75 km (65 measured) |
| 28 | the height field | zero where the sky comes down; positive at every other place; on the reference world the set body's highest place is drawn at 44 km, within 1 |
| 29 | a body regrown from its record | within 0.1% of the stored one |
| 30 | the sun over Orlando | azimuth 180 within 1 degree at local solar noon; 90 within 2 at an equinox sunrise |

"Ridge" is a live tube whose radius is over 0.35 of the widest. "Ridge the other lacks" has no ridge of the other body within 5 km. Both definitions are the heretic's and are printed in the key.

## 4. The render pipeline

One renderer. Linear light inside the composite, one soft shoulder for the sun's disc, one sRGB encode, a dither of half a level. No bloom, no emissive material, no additive blend onto the frame.

| Pass | Target | When | What |
|---|---|---|---|
| **S** | plan, 2,048², half-float | when a snapshot arrives or the sun moves | the near body drawn along the sun onto the ground plane: km of tissue between the sun and each ground point |
| **F** | plan, 1,024², half-float, two of them | when a snapshot arrives | the sheet's density: mesh faces filled with their nodes' values, then one separable blur of 1.5 km. Two, to blend between steps. |
| **A** | screen, half-float | every frame | the near body from the eye: the sheet adds into red; vessels write their outer and inner chords into green and blue by MAX, so joints and crossings are seamless |
| **B** | screen, half-float | every frame | the far body, mirrored in the water plane, drawn the same way at the near body's heights. While a finger is on the water it is the near body's own tubes that are drawn here, so the water is plain water. On release both are drawn for 0.6 s and blended. |
| **G** | screen, 8-bit, 4 samples | every frame | what lies on the ground: roads as instanced quads never thinner than a pixel, plates and pencil lines in blue, flakes |
| **Compose** | the frame | every frame | below |
| **Lines** | the frame | every frame | plumb lines, with their reflections at 0.35 of their strength |

**The sheet.** One indexed mesh of the mesh's faces. Per node, per snapshot: height and normal. Its density is read from F by plan position. Density of a face is `(0.10 + m²) * smoothstep(0.07, 0.11, m)`, where `m` is the smallest fourth root of conductivity among its three tubes: tissue per unit area goes as a tube's cross-section. Nodes on the land's edge are 0, so the sheet thins to nothing there. Thickness along the ray is density times `1 + 1.6 * (1 - c)²`, with `c` the cosine between the ray and the smoothed normal.

**The vessels.** A tube is a vessel by what it has over the sheet it lies in: `v = (r - film) * smoothstep(0.26, 0.42, r)`, with `r` the fourth root of its conductivity and `film` the larger `m` of its two faces; drawn if `v` is over 0.05. Drawn radius is `1.5 km * v`. A vessel is a camera-facing ribbon with round ends, whose chord at each pixel is `2 * R * sqrt(1 - rho²)`; the inner chord uses 0.78 of the radius. Three rules make it a vessel and not a pipe:
1. At a node with exactly two vessels, the two half tubes are one quadratic curve from midpoint to midpoint with the node as its control point, in 8 pieces.
2. At a node with three or more, a branch flares to at most 1.6 times its own radius where it joins.
3. Inside, grains stream to and fro along the tube with a period of 2 seconds (the organism's 100 to 130 second pulse, 60 times faster); their travel is the tube's computed flow times one constant.

**The composite**, for each pixel, with `d` the ray:

```
sky(d)      = mix(horizon, zenith, pow(|d.z|, 0.52)) + sun disc and glow, mirrored below the horizon
through(c, t) = c * exp(-0.9 * ( KT * (t.r + 0.3 * t.b) + KW * 0.9 * (t.g - t.b) ))      // sheet, inside, wall
              KT = (0.10, 0.34, 1.0)   KW = (0.42, 0.72, 1.25)
if d points at the sky:   c = sky(d)
else:  p = where d meets the water
       light  = ambient + sunlight * exp(-0.9 * KT * S(p))            // the ground is lit through the body
       ground = mix(open water, land, landmask(p)) * 0.85 * light, with G over it, faded to the horizon colour with distance
       F      = 0.02 + 0.98 * pow(1 + d.z, 2.4)                       // water is power 5; this is drawn stronger and the key says so
       c      = mix(ground, through(sky(d) * tint, B), F)
c = through(c, A)
```

Haze: every thickness is multiplied by `exp(-distance / 170 km)` where it is written, so far tissue fades into the sky. Colours as shot in the sketch: horizon (0.955, 0.958, 0.945), zenith (0.60, 0.745, 0.89), land (0.93, 0.925, 0.90), open water (0.66, 0.73, 0.77), ambient (0.50, 0.53, 0.56), sunlight (0.56, 0.53, 0.47), mirror tint (0.93, 0.95, 0.955). At night: zenith (0.10, 0.14, 0.24), horizon (0.34, 0.40, 0.50), sunlight (0.42, 0.47, 0.56), and the disc is the moon.

**Under the water** the same passes run with the roles of the two bodies exchanged and the vertical axis reversed in the shaders. There is no second scene.

**Debug views**, one key (D, only with `?debug`): the three thickness channels, S, F, the land mask, the normals.

## 5. The beats as a state machine

```
LOADING ──first frame──▶ WAITING ──first stroke, or 15 s──▶ SOFT ──step 34──▶ TEARING ──step 84──▶ SETTING ──step 300──▶ SET
SET ──water touched 0.3 s, or 40 s──▶ TURNED ──a stroke ends, or 20 s──▶ SECOND ──4 s──▶ LANDING ──all landed + 8 s──▶ FREE
LOADING ──a stored body, or ?body──▶ FREE          (a stored body skips to FREE; a record is replayed in 8 s, then FREE)
```

Beside it, three things that do not depend on the beat: the side of the water (above, crossing, below); where the sky comes down; which record is open. Under the water a fourth: the working body (No-Build, a build, a rehearsal).

| State | Words (19 px; low centre unless an anchor is named) | Enters |
|---|---|---|
| LOADING | the name lines, "Key", "Sound", "Plain" | |
| WAITING | at 6 s: "It is still soft. Draw on it." | first frame |
| SOFT | 2 s after the first stroke ends: "It is still soft. It keeps lines that join two places." Leaves at step 40. | the rule starts |
| TEARING, SETTING | none | |
| SET | at once: "It has set." for 4 s. At 6 s: "Touch the water.", anchored on the water at the mirror image of the midpoint of the longest stretch of ridge the twin lacks; clamped 60 px inside the frame; low centre if there is none | step 300 |
| TURNED | 2 s after the finger lifts: sentence 5, in its true form, at the same anchor. 7 s later: "Draw it again." | |
| SECOND | 2 s in: "A touch is no longer enough." | |
| LANDING | sentence 8 beside the first study; 6 s later sentence 9 at the same place | |
| FREE | once: "Go under." Under the water, once each: sentence 11 beside the trunk, then 6 s later sentence 12 | |

Every sentence fades in over 200 ms, stays at least 4 s, leaves over 160 ms, and never shares the screen with another. Which form of sentence 5: no stroke before the set gives "It set before you drew…"; strokes and no ridge along them gives "It kept none…"; ridge along them and under 5 km that the twin lacks gives "You drew where it was going anyway…"; otherwise the first form with the live figure.

## 6. The hand and the eye

**What a pointer does** is decided where it goes down.

| Goes down on | Then | Result |
|---|---|---|
| the hung surface, sheet or not | drags | a stroke: touch above the water, built line under it. The pencil is under the finger from the first pixel. |
| the water | holds | the water is plain water from that frame until release, then 0.6 s back |
| the water | drags more than 6 px | the same, and the eye moves over the land one to one |
| a flake, a plate or a study disc | lifts within 0.3 s, within 6 px | the sky comes down there; a work also opens |
| open sky beyond the land | drags | the eye turns |
| anywhere, right button or two fingers | drags | the eye turns; a pinch is the wheel |

**The ray to the hung surface.** On the page's own copy of the node heights: the ray is sampled every 0.5 km in plan out to 300 km; at each sample the face over that point comes from the grid hash and its height by barycentric weights; the first change of sign is refined twice. If the ray meets the water first, it is a touch on the water.

**The eye.** Position, yaw, pitch. One lens: 62 degrees vertical.

| Rule | Value |
|---|---|
| Arrival | the view looks 20 degrees to the right of the sun's azimuth; the eye is 62 km back from the low point along that line, 2.2 km up, looking at a point 9 km above the low point. If that place is not over the land it moves toward the low point in 2 km steps until it is. |
| Wheel | toward the point under the pointer: 12% of the distance for each notch, approached with a half-life of 90 ms; the speed at release is kept and decays |
| Limits above | height from 0.16 km to the smaller of 40 km and 0.8 of the surface over the eye's place; within 260 km of the centre; both limits give by 0.2 of the overshoot and return |
| Pitch | 80 degrees up and down |
| Crossing | a push held against the floor for 0.9 s, with no gap over 150 ms; or U. The eye goes from 0.16 km to -0.16 km in 0.8 s. The two bodies exchange which hangs at whose heights over 1.2 s. |
| Limits below | the same, mirrored |
| A flight | van Wijk and Nuij's path, 1.2 to 4.5 s by its length; any pointer, wheel or key stops it where it is |
| Idle | still |

## 7. Works

**The catalogue** (`works.js`): for each of the eleven sheets its id in `plain.html`, its centre, its plate and its true size; the 26 studies from `studies.js`; the 14 further and earlier tools by name.

**Opening.** Press the plate, or choose it in the key, or Tab to it and Enter.
1. The address becomes `#<id>`.
2. `dest` goes to the near body's worker: the live node (a tube over 0.01 at it) nearest the work's centre. The body re-hangs over 1.2 s. A blue hairline joins the plate's centre to that node's foot.
3. The eye flies to 0.6 km up, 6 km from that foot, with the plate between and the foot at the centre of the frame.
4. The plate's layers rise as blue relief, 40 m for each layer, over 0.5 s.
5. The record opens beside the plate's anchor: a solid plate #f4f2ec with ink #2a2620, 420 px wide, Overpass 16 px on 1.5, its first line at 19 px. On a phone it is a sheet from the bottom edge.

**Closing.** Esc, or the record's own word "Close", or a press elsewhere. The record leaves in 160 ms, the sky goes back to where it was, the eye flies back, the address clears.

**Figures and films.** A figure button opens its `-l.jpg` over the whole frame, with its title and note from `plain.html`; Esc closes it. A film is a `video` element in the record with its poster and its own controls.

**The studies landing** (state LANDING). The nearest to the eye first, then one every 0.4 s. Each becomes a place on both bodies if its trips are shown: weight `0.15 * daily / 6280`. A study that feeds stands at once as a blue plumb line as high as the field puts it, to the 200 km ceiling if no vein is near, and comes down as its thread grows. On a later visit they are places from step 0 of the replayed minute after loading. Wylder Parkway lands on the open water with "outside this model".

**The walls** stand only while ShareFlow is open: 841 fins from `segments.js` joined to `SF_MOCK` by id, 1.5 km high at a ratio of 1.00, blue, with a hairline at 1.00.

**The key** (K, or the word): one DOM panel, solid, scrollable, in this order: the six works; the 26 studies; the three tools with films, the eleven further tools, the three earlier ones; the person; "What this is" (the paragraph in `CONCEPT.md` part 9, and the table of computed and drawn); "This body" (date, seeds, mesh, strokes with their steps, the figures, the yardstick, the address); Under; Again; Step; Sound; Plain page; the studies map.

**`map.html`** keeps working. Its eight links to `index.html` and the one in `js/map.js` (line 152) are re-pointed to `plain.html`. Nothing else in `plain.html`, `map.html`, `css/`, `js/`, `data/` or `assets/` changes.

## 8. Once: storage and the address

- Key `once.v1` in `localStorage`, written one time, at step 300: `{when, mesh: [width, meshSeed], start, scale, strokes: [{step, kind, path}], body, twin, figures}`. Tubes are two bytes each on a log scale: 20 to 58 KB for the two bodies, 27 to 77 KB as stored in base64.
- On load: a stored body of the same data wins over everything except `?body`. No code path writes the key when it exists.
- If `localStorage` throws or is missing: the visit runs the same, and under the name when it sets: "This browser will not keep it."
- `?body=<record>`: base64url of `{when, mesh, start, strokes}`. The page regrows it in two workers, shows the minute as a replay of 8 seconds, and labels it "Grown from a record made on …". It is never stored.
- `?seed=<mesh seed>,<start>` fixes the seeds for a test and is not stored. `?rehearse=<start>` opens under the water with that rehearsal. `?sun=HH:MM` fixes Orlando's clock. `?nowebgl=1`, `?selftest`, `?debug`.

## 9. Quality, the phone, the other paths

**The gate.** A WebGL2 context asked for with `failIfMajorPerformanceCaveat: true`, and half-float colour targets. Without either: the still path.

**The governor.** Median frame time over windows of 2 s. Over 15 ms for two windows running, one step down, and never back up: (1) passes A and B at half size; (2) S from 2,048 to 1,024; (3) pixel ratio 1.5, 1.25, 1; (4) vessel curves from 8 pieces to 4. The drawing buffer is capped at 2.6 million pixels, 1.5 million on a phone. The loop stops when the page is hidden. Context loss shows the still path with one line.

**Budget**, to be measured before anything else is tuned: A and B together under 1 ms on the RTX 4060 and under 5 ms on the Intel chip at half size; compose under 0.5 and 2.5 ms; S and F under 1 and 4 ms, at most 11 times a second. The page reports median and 95th percentile under `?debug`.

**Phone, 375 px.** Portrait, the horizon a third of the way up. Mesh 48. A and B at half size from the start. One finger on the sky draws; one on the water touches and moves; two fingers pinch and turn. Targets 44 px. The key is a full sheet. Contact in two taps: the name, then LinkedIn.

**Reduced motion.** The clock does not run. "Step" (and a full stop) advances ten steps and redraws once. The eye has four stations joined by 200 ms fades. The mirror switches without a fade. No grains, no swell.

**No WebGL2.** `still.js`: the workers run the minute at once; a Canvas 2D plan shows the body in ink, the twin's own veins in blue, the drawn lines dashed, the plates in blue outline; a drag draws; the sentences, the key and the works are text beside it. `plain.html` is the first link.

**Keyboard.** Focus order: Plain, Key, Sound, then the works in the key's order. Arrow keys move a ground cursor one cell; its plumb line shows where on the sky a line would start; Enter starts and ends a line. W held touches the water. PageDown, PageUp, Q, E, U, K, R, [ and ], Space, full stop, Esc as in `CONCEPT.md` part 10. Every drag has a key twin. A live region carries the canvas's description.

**Sound.** Off until "Sound". One master gain, one white-noise buffer. Hiss: a band from 800 to 3,000 Hz whose gain is the share alive. Tear: a 30 ms grain for each tube that dies in a step, 40 at most. Chord: up to 12 voices for the widest vessels near the eye, each a band at `110 Hz * 2^(2 * (1 - r))` with Q 18, gain by radius over distance. From the water the twin's chord an octave down. Under the water a low-pass at 500 Hz. Two seconds of silence at the crossing.

## 10. Acceptance checks

The builder runs these with `../tools/shoot.mjs` and views every frame. The critics run them again.

**First sight**
1. First frame within 3 s of navigation on localhost. No loader, no gate, no counter.
2. At 5 s: thirteen words, under 5% of the pixels; no menu, headline, button, legend, panel or caption.
3. The 5 s frame in greyscale at 160 px: one dominant shape, the funnel on its reflection. A stranger says "a sky" or "something alive".
4. Beside the three round-1 screenshots nobody says "same kind of site".

**The hand**
5. A drag on the sky shows a welt and a pencil line in the next frame (shoot at 60 frames a second and compare neighbours).
6. A finger on the water changes the mirror in the next frame; with no stroke it changes nothing, pixel for pixel.
7. The reference visit, replayed from its record, ends with 68 km of ridge the twin lacks, within 5.
8. After the set, a stroke on empty sky leaves a pencil line that is gone in 10 s, and the figure in sentence 5 returns to where it was.

**The turn**
9. With all text hidden, a stranger at the turn who is told only "touch the water" says that part of the reflection comes and goes.
10. The set body from the arrival place, greyscale at 160 px, beside `_scratch/director/shots/b4-set-3s.png`: "a tree", "roots", "vessels", "glass". Not "a diagram", "wires", "pipes".
11. No frame above the water shows the body from above: in a recorded session the eye is always under the surface over its own place.
12. The crossing has no cut: no frame of it differs from its neighbour by more than the frames of the approach do.

**Truth**
13. `?selftest`: 30 of 30.
14. Every figure on screen is recomputed when the visitor acts, has a unit, and matches the key.
15. Searches of the code find no emissive material, no bloom, no additive blend onto the frame, no hand-placed path, and no write to a stored body.

**Once**
16. Reload after the set: the same body, "Grown here on" and the first date. Clear storage: a new body grows.
17. `?body=` opens that body on another profile and leaves the stored one alone.

**Works**
18. A critic who has never seen it reaches all six works, one study and all three films in under 60 s through the key, by pointer and again by keyboard only.
19. Every record's text equals the text of its section in `plain.html`, compared by script.
20. The Kennedy strip measures 6.4 by 1.6 units in the scene.
21. `plain.html` and `map.html` load with no console error, and `plain.html` is byte for byte what it was.

**Performance and the other paths**
22. 60 frames a second at 1,440 by 900 on the RTX 4060 through the whole first visit; the governor holds 30 or more on the Intel chip; median and 95th percentile reported.
23. Phone, 375 by 812: first frame within 3 s; draw, touch, pinch and a record all work; contact in two taps.
24. `--reduce`: nothing moves by itself; every sentence and every work is reachable.
25. `?nowebgl=1`: the plan, the sentences, the key; a drag draws; `plain.html` is the first link.
26. Keyboard only: a line can be drawn, the water touched, the far side reached, a work opened and closed.
27. Every text is 13 px or more and 4.5 to 1 against the worst frame behind it.
28. No console error on any path. Every server and browser that was started is stopped.

## 11. Order of work

The opening first. Each numbered step ends with frames viewed.

**The core (the first two minutes)**
1. `solver.js`, `mesh.js`, `rule.js` and their tests under node: 1 to 30 except those that need the page.
2. The arrival frame as a still: step 10 of the reference world, the sheet, the water, the sun, the plumb lines, the roads near the eye. Check 3. Nothing else is built until it passes.
3. The set body from the arrival place as a still: step 300 of the reference visit. Check 10. Vessels are redrawn until it passes.
4. The frame budget measured on both GPUs with those two stills moving the eye. The governor.
5. The two workers and the clock: the minute plays by itself from WAITING to SET. The tear is judged at steps 44, 55 and 70.
6. The hand: the ray, the stroke in its frame, the pencil, the touch on the water, the eye's wheel, move and turn.
7. The mirror with the twin, the words engine, and the beats to SECOND. Checks 5 to 9.
8. Storage, the return visit, the address record. Checks 16 and 17.

**The works**
9. Plates at true size, the press that brings the sky down, records from `plain.html`, figures, films, the key. Checks 18 to 21.
10. The studies landing, the walls, the open water's three things.
11. Under the water: the crossing, the built line, Again, the number. Checks 11 and 12.
12. The phone, reduced motion, the still path, the keyboard, sound. Checks 23 to 27.
13. `map.html`'s nine links. Every check again. `shots/`, `shot-desktop.png` (the arrival frame six steps after a first stroke), `shot-phone.png`.

If step 2 or step 3 cannot be made to pass, the builder stops and says so in `BUILD-LOG.md`. Nothing is added to a frame to rescue it.
