# Concept, the mathematician's vantage: The most probable morning

Option B (MASS). One of three competing concepts, written from the truth outward. 20 December 2026.

How to read the evidence. **Verified** means I computed it this session with `_scratch/concept-mathematician/verify-a.mjs` (pure mathematics, seeded) and `verify-b.cjs` (the real network in `data/cover.js`); the raw output is in `_scratch/concept-mathematician/verify-output.txt`. **R1 to R6** point to `research/01` to `research/06`. A short list of sources new to this concept closes the file. **Assumed** marks a choice of mine that the words on screen must also say.

---

## 0. The deepest correct thing

The research found an identity: the planner's balancing loop (Furness 1965) is the machine-learning loop (Sinkhorn 1964; Cuturi 2013), line for line (R4 §3). That is a dictionary. The deeper thing is the reason the dictionary exists:

> **A morning is the most probable arrangement of its trips, given where they start, where they end and how much distance matters. Because a morning is a crowd, the most probable arrangement is the one it almost always shows.**

That single fact is Wilson's derivation (count every way the trips could fill the totals at a given total cost; the table with the most ways wins; R4 §3). It is Schrödinger's 1931/32 question about the most likely way a cloud of particles got from one distribution to another, whose zero-temperature limit is optimal transport and whose solution is computed by Fortet's 1938/40 iteration, of which Sinkhorn's is a special case (Chen, Georgiou & Pavon). It is also why the short loop works at all. And it can be computed two ways that share no code:

- **From above, the god's way.** The loop scales every row and every column until each place sends exactly what it has and receives exactly what it needs (Kruithof 1937, Sinkhorn 1964, Furness 1965; R4 §2).
- **From below, the grains' way.** A quarter of a million grains trade jobs two at a time, at random. Each trade is kept with probability min(1, e^(−β·Δkm)) (Metropolis et al. 1953). A trade changes no total: nothing is made, everything is moved.

They arrive at the same morning (verified, A2). This concept is a place where a visitor watches the two ways meet, and is one of the grains.

**Why a sky and not a desert of streams.** Streams of particles flowing from one shape to another are the circuit's cliché (R1 §6, item 2), and a plan seen from above reads as an animated map, which is round 1 again. A trip has one quantity that a map does not show: its length. Put that on the vertical axis, at 1:1 with the ground, and the third dimension carries the truth instead of decoration. The morning becomes a sky.

---

## 1. The sentence

**It is a sky made of a morning's trips, each grain hanging as high as its trip is long, and you decide how much distance matters, then find your own grain.**

---

## 2. The revelation

**The true thing.** No one is sent to the nearest job. The morning is not the shortest arrangement of trips but the most probable one, and that is exactly why it can be predicted when no one in it can.

- *Most probable, not shortest.* This is Wilson 1967 (R4 §3), with the least-work plan as the cold limit (Evans 1973, R4 §3 consequence 4). Real commutes also run longer than the least possible (Hamilton 1982; the size of the gap is disputed by White 1988, so no number goes on screen).
- *Predictable because no one is.* Verified (A2, 16,384 grains): one grain's trip ranged from 3.0 to 75.8 km (standard deviation 5.90 km) while the whole morning's average held at 18.15 km, with a standard deviation of 0.079 km over 3,000 sweeps. The part is seventy-five times less certain than the whole. With 262,144 grains the whole is about four times steadier again (√16).

**The exact moment, about 90 s in.** The visitor's own grain has just changed height three times, for example 14 km, then 9, then 22, each change a trade with a stranger's grain. Beside it, the loop's profile of the whole morning (how many trips of each length) lies on top of the grains' own profile. The gap between them is printed next to the gap that this many random grains are expected to show. Then one sentence: *"I can't say where you'll go; I can say what the morning will look like."*

**The turn that follows, about 130 s in.** The same short loop gets its other names: telephone exchanges in 1937, census tables in 1940, matrices in 1964, travel in 1965, machine learning in 2013 (R4 §7). Its first step, alone, is the softmax inside a language model's attention (Sander et al., R4 §5; the exact algebra, verified to 3 × 10⁻¹⁶, is in §7.5). One family of image generators runs the whole loop to turn noise into pictures (De Bortoli et al. 2021, R4 §5). At sunrise the visitor has already watched noise settle into a morning.

---

## 3. Second by second

### 0 to 5 s: dawn (the threshold)

- **Screen.** No loader: frame 0 already holds every grain. It is night. The camera is about 6 km up on the western edge of the region, looking east. Pale sand lies in low dunes along the roads (the homes, placed by lane-km). Near the camera single grains can be told apart (2 px or more, Kant's distance; R6 §1.4); far off they merge into texture. The Atlantic is a dark void on the horizon. One small number sits at the lower edge, read back from the GPU: **262,144**.
- **Moves.** At about 1 s the sun's rim clears the Atlantic. A line of low light sweeps west across the land. Where it passes, every grain leaps off the dune to a random job, so it rises to that trip's length, up to 318 km, most of them far above the frame. The dunes boil off the limestone. By 4 to 5 s the land has become a tall, side-lit, churning haze, and the haze has begun to fall and sort.
- **Truth in the choreography.** The dawn line is the computation arriving. Road distances are computed place by place, east to west, in Workers, and a place's sand lifts when its row of distances is known. On a slow machine the dawn is slower. The leap to random jobs is the maximum-entropy morning, distance switched off (β = 0). The fall is the grains' own trades at the default setting, run slowly enough to be seen.
- **Visitor.** Nothing is asked.
- **Hear.** Nothing: sound is off. A small speaker mark offers it. With sound on, a hiss rises with the dawn line and breaks into a patter.
- **Never seen before.** A land rising into a sky made of itself, then sorting.

### 5 to 30 s: the hand

- **Screen.** By about 8 s the haze has settled into strata: a dense band in the lowest 10 to 20 km over the cities, thinner layers above, single grains very high. The strata hold still while grains go on trading in small paired hops, one up and one down. The bared limestone shows, in the low light, the works and the 26 study discs cut into it. A hairline rod stands at each place, its tip on one level plane.
- **Words.** At about 8 s, line 1: *"Each grain is one trip, and hangs as high as the trip is long."*
- **Visitor, stirring.** Moving the pointer over the land stirs the sky above it. Every grain within about 3 km of the pointer's ground point is forced into a trade with a random partner anywhere. Those grains flare up or drop, and just as many grains elsewhere move to answer them. The response comes in the same frame. The strata heal in one or two seconds. The hand cannot make or remove a grain; it can only trade them.
- **Visitor, living somewhere.** A click on the land means *you live here*. The grain whose home is nearest the click lights in the one accent colour. A hairline runs from its home straight up to it, and a second runs from it down to its job. Both are labelled in km, and they are equal. It trades: 14 km, then 9, then 22.
- **Words.** At about 20 s, line 2 (*"Every place here has as many jobs as homes, and still 80% of trips go somewhere else"*, the share live) and line 3 (*"I put homes and jobs where the roads are; I don't have the region's trip table."*).
- **Hear.** With sound on, one soft tick per trade (rate-limited granular synthesis), its pitch set by the new height. The visitor's grain has its own tone.

### 30 to 120 s: the chamber and the revelation

- **Descent, about 30 s.** On the visitor's click, or by autopilot if they wait, the camera descends to their place. It falls through the long trips, then the medium layers, then the dense low band, to the limestone, at about one power of ten every 2 s (Eames; R6 §2.3). From the ground it looks up into the column of this one place's morning: hundreds of grains, thinning upward. The visitor's grain is among them.
- **The loop, about 45 s.** The code appears in HTML on a calm band of floor (§9 shows it). It runs again from a cold start, slowly at first (one pass every 400 ms for the first six passes, then at full speed). At each row pass every place's rod snaps to the plane at its home end. At each column pass the other ends jump, less each time (De Maria; R3 P7). Beside the code, the error falls on a log scale along a straight line drawn before it starts, whose slope comes from the second singular value σ₂² (Knight 2008; R4 §3). Verified on the real network at β = 0.1 per km: predicted 0.9556 per pass, measured 0.9556. Line 4: *"Twelve lines balance this from above; the grains find it from below by trading at random."* The line count in the words must equal the code shown (§9).
- **The meeting, about 60 s.** Two profiles of the whole morning, counting trips by length: the loop's as a thin curve, the grains' as a silhouette of sand. They coincide. Printed beside them are the measured gap and the gap expected from this many grains. Verified (A2): the trades sit a little below the independent-grain gap, 0.0071 against 0.0090, because they hold every total fixed.
- **The revelation, 75 to 90 s.** Line 5 (*"Yours went 14 km, then 9, then 22."*, live), then line 6 (*"I can't say where you'll go; I can say what the morning will look like."*).
- **The dial, 90 to 120 s.** The sky's top edge is a handle (also the Up and Down keys).
  - Pull it up and distance stops mattering. The sky swells past the top of the frame, every place sends to every place in proportion, and the patter becomes a roar.
  - Push it down and distance is everything. The sky sinks to a thin layer a few kilometres up: the trips inside each place. The trades stop, and it is silent.
  - The readout shows β per km, the average trip in km, and the share of trips that leave their place.
  - Verified with 256 places on the real roads: average trip 97.2 km at β = 0, 33.8 at 0.05, 20.1 at 0.1, 13.1 at 0.2, falling toward the least-work limit of 8.71 km.
- **Hear.** Patter, roar, silence. The silence at the cold end is the sound of the least-work plan (Burke on privation; R6 §1.4).

### 2 to 5 min: the turn, the works, the return

- **The turn, about 130 s.** The code's comments become names and years (line 7). The row step lights: *"That line, on its own, is the softmax in a language model's attention."* (line 8). Then: *"One kind of image generator, the Schrödinger bridge, uses this loop to turn noise into pictures."* (line 9).
- **Depth, on demand.** A quiet link, also a key, opens "the mathematics": the derivation in MathML, the dictionary, the attention algebra, the convergence rate, Monge's uncrossing test, the prices as a dune, and every source (§7.5).
- **The works.** The code's three symbols are the index (§6): *the counts* (`a`, `b`), *the costs* (`km`) and *the check* (`trips`). Each opens records. The visitor can also descend to a work's cut in the limestone. Every record is HTML: facts and figures from `plain.html`, its anchor there, and the film for tools.
- **The god's gesture, any time after 60 s.** The visitor drags a dune of jobs from one place to another. The total of jobs is fixed: what leaves one place arrives at another. The sky over the places that lost jobs rises. Verified: moving 20% of every place's jobs downtown raises the average trip from 20.1 to 24.9 km at β = 0.1.
- **The person.** Line 10 (*"The math is twelve lines; my work is what they need: the counts, the costs, the check."*), line 11 (Kennedy Boulevard), then the name, credentials, role and contact exactly as printed in `plain.html`.
- **The return, about 4 to 5 min, or "Arrive".** Every grain falls from its height and goes to its job. The dunes re-form at the jobs, each to exactly its size: the column totals made visible. With homes equal to jobs, **the land looks exactly as it did before dawn, and nearly every grain is somewhere else.** Line 12: *"Nothing here was made; every grain that rose came down somewhere else."* The camera rises to the whole region. The count has not changed. The visitor's grain glints in a dune 14 km from where it lay at dawn.

---

## 4. The space

**What it is.** The region's box, 210 by 226 km, at 1:1. The Atlantic is a void to the east. The ground is the Florida limestone platform (R5 §1.1), dark and matte. Its sand is quartz carried from the Appalachians (R5 §1.1), so the material itself is moved mass. Above the ground hangs the morning: each grain at its trip's road length in kilometres, at the same scale as the ground. There is no exaggeration anywhere. A ruler held to the screen works: a grain 20 km up went 20 km.

**Parts.**

| Part | What it is | What it carries |
|---|---|---|
| The limestone | bedrock, revealed when the sand lifts | the six works and the 26 study discs, cut in; held studies as empty discs; Wylder Parkway as an arrow at the south edge with its distance (R5) |
| The dunes | sand at rest, along the roads | homes at night, jobs at arrival; sizes are the exact totals |
| The sky | 262,144 grains at their trip lengths | the morning: density is count, height is km |
| The rods | one steel hairline per place, to a fixed height | the loop's balance; tips are modelled ÷ target, level when balanced (R3 P7) |
| The column | one place's sky seen from below | the chamber |

**Scale.** One grain, about 2 px at its nearest, against a sky up to 318 km tall and 210 km wide. The whole is never held in one glance, but it is always counted (Kant §26; R6 §1.4).

**Light.** One sun, low, from the east at dawn. Raking light finds the cuts, as at Chaco and Nazca (R3 P10). Grains glitter by perturbed normals, Journey's technique (R1 §7). The sky casts a faint shadow on the limestone, so the morning shades the land where it is thick. No bloom and no glow (R1 §8, item 11).

**Material.** Warm quartz with specular glitter, cool matte limestone, hairline steel. One accent colour, kept for what the visitor caused (R3 P17).

**Camera.** Five regimes on rails, with free look inside each:
1. Dawn: from the west, about 6 km up, looking east.
2. The god view: high and oblique over the whole region. This is the law.
3. The descent through the strata to a chosen place. This is the threshold.
4. The column: ground level, looking up. This is the chamber.
5. The return: rising to the whole.

Moves take 3 to 8 s on (.65, 0, .35, 1), with no roll (R2 §9). Under reduced motion every move is a cut.

---

## 5. The visitor's role, and the mark

**Role: first the god, then one grain.** The visitor begins with the god's powers. They stir the crowd and watch it heal. They decide how much distance matters for everyone. They move jobs across the region and watch the sky answer. Then they become one grain: a home of their choosing, and a trip that the crowd decides, trade by trade. The seed's reversal, the hand that moves mountains becoming one grain (OPTION.md), here is a theorem, not a metaphor: the god's loop and the grain's trades are the same truth seen from above and from below.

**Never the same twice.** Trades are seeded by the clock, so every visit is a different arrangement of the same morning. The visitor's grain lands somewhere new every time, while the profile, the averages and the shape of the sky return. That is the presence test and the truth at once.

**The mark.** The browser stores, in `localStorage` only, three things: the visitor's home, their grain's trips this visit, and any jobs they moved. On return the land still carries the moved jobs, and the grain rises from the same home to a new height: *"Last time: 14 km. Today: 31."* Nothing leaves the browser.

---

## 6. The portfolio in the world

**The code is the index.** The loop needs three things, and the owner's work is those three things. Three symbols in the code are links, with plain-word labels, focusable by keyboard.

| Symbol | Label | Works it opens (facts only from `plain.html`) |
|---|---|---|
| `a`, `b` | **the counts**: trips leaving and arriving at each place | CFRPM v8 draft socioeconomic data QA/QC (7,264 draft TAZs screened; 114 review zones, 65 drew comments and 49 passed all checks; draft citywide population 1.5% below BEBR; benchmarks from the 2020 Census, ACS, BEBR, LEHD LODES and school enrollment); Schofield Road corridor model (58 developments, 7 scenarios); NOWOCATS (132 approved and planned developments); Kennedy Boulevard (4 TAZs by splitting zones); the 26 studies (each estimates the trips a new site adds; 16 show figures, 9 are held back) |
| `km` | **the costs**: distance on the network | NOWOCATS (8 lane corrections, connector updates for 6 TAZs, 4 added local roads); Kennedy Boulevard (lanes and facility types corrected; 2045 No-Build, Build 1, Build 2); Schofield (57 projects, 20 to code); Oviedo sidewalk master plan (208 mi surveyed, 1,407 segments); transit access checks from GTFS (nearest Votran stop 1.81 mi straight-line; nearest of 3,687 LYNX stops 1.99 mi) |
| `trips` | **the check**: does the moved traffic land where it was counted? | Kennedy Boulevard (percent RMSE from 26.64% to 21.96% at 23 count stations; volume/count from 1.12 to 1.06); NOWOCATS (RMSE from 16.4% to 14.1%) |

Beside the code, one line, *"tools I built to run and read models"*, opens:
- ShareFlow AI concurrency map: prototype, 841 segments, film 98 s, "No county review or adoption is on record";
- the natural language interface for Visum: MCP server v0.5.0, 142 tools, film 68 s;
- ImpactLens: concept, mock-up only, film 52 s;
- the further and earlier tools, as listed in `plain.html`.

**The works on the land.** Each work's real geometry is decoded from `data/plate-*.js` (R5 §2.3) and cut into the limestone at its real place. It is seen when the sand lifts, in low light:
- Kennedy's 3.03-mile corridor strip;
- Schofield's 7.24 km circle and its development areas;
- the Apopka mosaic of 167 zones, 78 flagged;
- Oviedo's walk network and its 38 gaps;
- the LYNX stops and the Votran site and rings.

Descending to a cut opens the same record as the symbol does.

**The 26 studies.**
- Each is a one-mile disc at its real latitude and longitude, its building footprints cut from `study-plates.js`.
- The nine held studies are empty discs marked "held back, draft"; their trip figures are never shown (R5).
- Each record links to `map.html#<id>`.
- `map.html` keeps working, with its twelve links re-pointed to `plain.html` (R5 §2.1).

**The person.** Under the code, as a signature, from about 45 s:
- *Parag Gupta, PTP, RSP1. Senior Transportation Planner/Modeler at Traffic & Mobility Consultants in Orlando, Florida.*
- the LinkedIn link, the studies map and the plain version.

The same signature returns at the end.

**For a recruiter in a hurry.** One quiet line of links sits at the edge of the code band from the first second: *works, studies, tools, about, the plain version*. It is first in the tab order. In three minutes every work, study, tool, film and the contact are one or two steps away. The notes that must travel go into the records: the data credits, the figures note and each figure's imagery note (R5 §2.2).

---

## 7. The computation

### 7.1 Data, prepared at load in Workers (all from `data/`)

- **Network.** `cover.js` is decoded at k = 10⁴ into 31,757 nodes, 31,737 edges and 25,178 lane-km (verified, B0). Each chain end is snapped to another chain's segment within 20 m: 4,826 snaps. Each end is joined to both ends of that segment through the projection point, so shortest paths stay exact. The result is one piece holding 99.9% of the nodes and 100.0% of the lane-km.
- **Places.** K = 1,024 on desktop and 256 on a phone, chosen by farthest-point sampling starting from downtown Orlando. Cells come from one multi-source Dijkstra run (a graph Voronoi diagram), and each cell carries its lane-km.
- **Costs.** Road kilometres between places come from K single-source Dijkstra runs: 5.9 ms per source in Node (verified, B1), split across up to four Workers, so 1.5 to 6 s for 1,024 places (the browser time is unmeasured; open item R3). The longest is 318 km.
- **Intrazonal cost (assumed).** A trip inside its own place costs 1.36 × the cell's lane-km-weighted mean distance to its centre. The factor comes from a disc: a random trip inside it averages 128R/45π, which is 1.36 times the mean distance 2R/3 to the centre. The verified median is 7.54 km at K = 256 and smaller at K = 1,024.
- **Totals (assumed, and said on screen).** Homes and jobs are both given by each cell's share of lane-km, times N. There is no trip table, zone total or socioeconomic field anywhere in `data/` (R5 §2.4). The visitor can move jobs; the sum stays fixed. If research finds real totals (open item R1), they replace this assumption.
- **β (assumed, and said on screen).** The default is 0.1 per km, labelled "my choice, not fitted", unless a sourced statistic allows a fit (open item R2).

### 7.2 From above: the loop

It runs in a Worker, in Float64. It uses the linear domain while every e^(−β·km) stays above about 10⁻³⁰⁰ (up to β ≈ 2 per km over 318 km) and the log domain beyond that. Each change starts from the last potentials and scales ε (Schmitzer; R4 §6, pitfall 3). The code shown in §9 is the code that runs: the Worker executes the shown text, so an edit by a specialist changes the computation (Victor; R1 §8, item 5).

**Why it is correct.** It is Wilson's maximum-entropy table and the entropic optimal transport plan, with a = O, b = D, ε = 1/β, u = A·O and v = B·D (R4 §3). It converges linearly, by a factor σ₂² per pass (R4 §3, consequence 5). Verified on the real network: predicted 0.9556, measured 0.9556.

**Cost.** The research measured 0.18 ms per iteration at K = 256 and 2.1 ms at K = 1,024 in the linear domain (R4 §6). I measured 1.58 ms per iteration in the log domain at K = 256. All of it runs off the main thread.

**The cold end is slow.** The pass count grows as β rises (verified: 88 passes at β = 0.05, 362 at 0.1, 1,419 at 0.2, 3,665 at 0.3). The ε-scaling handles this. The screen says it plainly: at the cold end the loop gets there first and the grains follow.

### 7.3 From below: the grains

**State.** N = 2¹⁸ grains in a 512 × 512 R32F ping-pong texture holding each grain's job place. A static texture holds its home place. The costs sit in a K × K R32F texture (4 MB at K = 1,024).

**One sweep, one full-screen pass.**
1. Draw r uniformly from 1 to N − 1, the same r for all grains in this sweep.
2. Pair each grain g with h = g XOR r. XOR with r ≠ 0 is a perfect matching.
3. The pair computes Δ = km[home g, job h] + km[home h, job g] − km[home g, job g] − km[home h, job h].
4. Both grains hash the same uniform U from (min(g, h), sweep). They swap jobs if U < e^(−βΔ).

**Stirring.** Any pair with a grain inside the hand's radius swaps regardless of Δ. Both grains test the same condition, so they agree.

**Moving jobs.** A one-off pass re-labels m grains from job P to job Q.

**Why it is correct.**
- Each pair move satisfies detailed balance for π(σ) ∝ exp(−β Σ_g km[home g, job σ(g)]).
- The pairs are disjoint, so a sweep is a product of commuting reversible moves.
- Any two grains can meet (r = g XOR h).
- Swaps connect every arrangement with the same totals. At the level of grains this is because transpositions generate all permutations. At the level of tables, the basic 2 × 2 swap moves form a Markov basis (Diaconis & Sturmfels 1998).
- So the chain samples arrangements that fit the totals, each weighted by e^(−β · its total km). By Stirling's formula the tables of those arrangements concentrate on the loop's table (Wilson's counting, R4 §3).
- Totals are preserved by construction: the count is never typed, and it cannot change.

**Verified, A2.** From a random start (K = 12 places, N = 16,384, β = 0.08 per km), the gap between the grains' table and the loop's table, as total variation, ran 0.455 at sweep 0, 0.089 at 20, 0.029 at 50 and 0.018 at 100. At equilibrium it averaged 0.0168, below the 0.0236 of independent grains. Over 3,000 sweeps the averaged table sat 0.0013 from the loop's.

**Cost.**
- The research measured 0.23 to 0.33 ms for an update pass over 2²⁰ grains (R1 §7). The four random cost fetches per grain are unmeasured (open item R4).
- Plan 8 to 20 sweeps a frame, about 2 to 5 ms, scaled by measured frame time.
- At dawn, one sweep every three frames, so the settling can be seen.
- At the cold end the chain mixes slowly, like a glass; the build cools in steps (annealing) and shows the lag honestly.

### 7.4 What the visitor sees, and where it comes from

| Seen | Computed from | How |
|---|---|---|
| A grain's height | km[home, job], 1:1 | `texelFetch` in the vertex shader; the shown height eases toward it with τ = 0.15 s |
| A grain's ground position | a fixed point on a road in its home cell | sampled by lane-km at load |
| The two profiles (trips by length, 64 bins of 5 km) | the loop's table; the grains' jobs | CPU for the loop; additive point rendering into a 64 × 1 float target with `EXT_float_blend`, or a 1 MB read-back of the job texture every few frames |
| The gap and its expected value | total variation; ½√(2/(πN)) Σ√p_b using the loop's p_b | printed as a pair; the trades sit a little below the expected value (verified: 0.0071 against 0.0090) |
| The rods | the loop's row and column ratios at each pass | a uniform buffer |
| The count; the average trip; the share leaving their place | the job texture; the loop | read through a pixel-pack buffer with `fenceSync`, 2 to 3 frames late (R4 §6, pitfall 7) |
| The visitor's grain and its two hairlines | one grain's home and job | per frame |

### 7.5 For specialists: the deeper layers (verified)

- **Attention is a gravity model.** q·k/√d = |k|²/(2√d) − |q − k|²/(2√d) + |q|²/(2√d), and the last term is the same for every key. So softmax_j(q_i·k_j/√d) is one row of a production-constrained gravity model with cost |q − k|² (squared distance in the embedding space), attractiveness e^(|k|²/2√d) and β = 1/(2√d). Verified to 3.3 × 10⁻¹⁶ (A1). The research gives the first-iteration-is-softmax result (R4 §5); the algebra is two lines.
- **Monge's uncrossing, by hand.** In straight-line mode, 64 marked grains with unit mass are solved exactly by the Hungarian algorithm (64³ operations, instant): no two threads cross (Monge 1781; R4 §4, test T9). The visitor drags a job to force a crossing, and the cold plan re-pairs.
  - Verified, A3, 30 homes and 30 jobs:

    | β | 0 | 2 | 5 | 10 | 20 | 50 | 200 | exact optimum |
    |---|---|---|---|---|---|---|---|---|
    | Crossings | 112.9 | 75.3 | 44.2 | 27.6 | 18.0 | 9.5 | 4.6 | 0 |
    | Cost, × optimum | 1.77 | 1.55 | 1.31 | 1.14 | 1.06 | 1.014 | 1.002 | 1 |

  - The crossings are the temperature.
- **The prices are a dune at the angle of repose.** With cost equal to distance, write the loop's potential as a soft c-transform over the whole ground: φ(x) = −(1/β) log Σ_j b_j e^(−β(d(x, y_j) − g_j)). This is a soft minimum of the 1-Lipschitz functions d(x, y_j) − g_j, so its slope never exceeds 1 (45° at 1:1, Evans's normalised angle of repose; R3 P8). It reaches 1 as β rises. Verified, A4: largest slopes 0.840, 0.987, 0.9997 and 1.0000 at β = 0.3, 1, 3 and 10. A toggle lays this landscape over the limestone.
- **The atmosphere.** Every trip is weighted by e^(−β·length), the factor by which still air thins with height, e^(−mgh/kT) (Boltzmann distribution; barometric formula). With length drawn as height, the morning is formally an atmosphere, and β is its 1/kT. The word "formally" is required: the entropy here counts arrangements; it is not heat (R4 §8).
- **The limits.** β = 0 gives the product table a_i·b_j/N, maximum entropy (R4 test T3). β → ∞ gives the least-work plan (Evans 1973; R4 test T8). Optimal transport is the zero-temperature limit of Schrödinger's problem (Chen, Georgiou & Pavon).

### 7.6 Per frame, at 1440 × 900 on the RTX 4060 Laptop GPU

| Job | Cost | Source |
|---|---|---|
| 8 to 20 trade sweeps, 2¹⁸ grains | about 2 to 5 ms | R1 §7 update pass; the cost fetches are unmeasured |
| Draw 2¹⁸ grains | 0.25 to 2.11 ms | R1 §7 |
| Limestone and dunes, 1024² heightfield | 0.28 to 2.49 ms | R1 §7 |
| Histograms, rods, hairlines | under 0.5 ms (estimate) | |
| The loop and Dijkstra | 0 ms on the main thread | Workers |
| **Total** | **about 3 to 10 ms of 16.7** | |

Quality tiers run from 2¹⁶ to 2²⁰ grains and 4 to 20 sweeps, chosen by measured frame time and remembered. The loop stops on a hidden tab. No allocation per frame.

### 7.7 What is assumed, and what this cannot say

- **No trip table in `data/`.** Homes and jobs are placed by lane-km, and the screen says so (line 3). The morning shown is a true computation on the real roads with stated totals. It is not Central Florida's measured morning.
- **β is a choice** unless open item R2 fits it.
- **The intrazonal cost is a proxy.** Its size depends on K.
- **This is the distribution step only.** Generation, mode choice, assignment and congestion are absent, and the "the mathematics" layer says so. The doubly constrained model is the one that makes "nothing is made" literally true (R4 §4).
- **The grains are model trips, not counted people.** The line that defines a grain says "one trip", never "one person" (R6 §5, rule 11).

**The balanced region on the real roads** (verified, B2, K = 256; rows at β ≥ 0.5 hit the iteration cap and are indicative):

| β per km | 0 | 0.02 | 0.05 | 0.1 | 0.2 | 0.3 | 0.5 | 1 | → ∞ |
|---|---|---|---|---|---|---|---|---|---|
| Average trip, km | 97.2 | 63.0 | 33.8 | 20.1 | 13.1 | 11.0 | 9.5 | 8.8 | 8.71 (everyone in their own place) |
| Trips staying in their own place | 1% | 3% | 9% | 20% | 40% | 55% | 73% | 88% | 100% |

With 20% of every place's jobs moved downtown (B4): 24.9 km at β = 0.1, 18.8 at 0.3, and 17.4 near the least-work limit. Concentrating jobs doubles the least work.

### 7.8 Open items for the research and build teams

| Item | What | Status |
|---|---|---|
| R1 | Real homes and jobs, for example county totals from ACS or LODES read on a public page, never downloaded | Optional. Replaces the lane-km assumption and lets β be fitted. |
| R2 | A sourced statistic to fit the default β, for example a mean commute | Optional. Otherwise the 0.1 per km choice stays labelled. |
| R3 | Browser timings for Dijkstra at K = 1,024 and for the loop | Needed |
| R4 | GPU cost of four random cost fetches per grain per sweep | Needed |
| R5 | A check that `EXT_float_blend` and `EXT_color_buffer_float` are present, with CPU fallbacks | Needed |

---

## 8. Art and architecture principles (nine candidates)

**1. Every axis is a quantity.** Nothing in space is decorative: plan is home, height is trip length at 1:1, density is count.
- *Source:* Monge's two projections at right angles, *Géométrie descriptive* (1799), born of the same mind as cut and fill (R3 [55]); the Jantar Mantar, where your position is the reading and its error is stated (R3 P9 [25]).
- *Does:* trust; the space can be measured with a ruler.
- *Build:* z = km at 1:1, no exaggeration anywhere; the readouts give units.
- *Check:* pick any grain; its height equals its trip's road distance, read back.

**2. The quantity is the identity.** The work is a conserved number, not a shape.
- *Source:* De Maria, *The New York Earth Room* (1977), 250 cubic yards (R3 P3 [5]).
- *Does:* a number takes on a body.
- *Build:* the count is read from the GPU and shown alone at dawn; it is the same in every state.
- *Check:* the count is never typed, and it is identical before dawn, in the sky and at arrival.

**3. The same pile, every piece changed.** The form holds while every unit is replaced.
- *Source:* Felix Gonzalez-Torres, *"Untitled" (Portrait of Ross in L.A.)* (1991), sweets kept at an ideal weight while visitors take them (R3 [10]; R6 [34]).
- *Does:* tenderness and vertigo: it looks the same, and nothing is where it was.
- *Build:* at arrival, with homes equal to jobs, the dunes re-form exactly as before dawn, from different grains.
- *Check:* the dune volumes before and after are equal, and the share of grains back on their own dune is printed (small).

**4. A suspended multitude.** Identical anonymous units hanging in three dimensions above a town.
- *Source:* René Magritte, *Golconda* (1953), The Menil Collection: men in bowler hats suspended in a grid over red roofs.
- *Does:* estrangement. The most habitual act, the commute, is made strange (Shklovsky; R6 §1.7).
- *Build:* the sky of identical grains; difference appears only on what the visitor touches (Burke's uniformity; R6 §1.4). No person-shaped glyphs (R6 §2.3).
- *Check:* in any frame the grains share one shape, size and colour, except the visitor's own.

**5. A level plane over uneven ground.** Unequal elements whose tips agree on one calm surface, reached by a law.
- *Source:* De Maria, *The Lightning Field* (1977), 400 poles whose tips define a level plane (R3 P7 [8]).
- *Does:* an invisible law is felt as calm.
- *Build:* one hairline rod per place; tips are the loop's live ratios; they reach the plane only at convergence.
- *Check:* tip heights equal the printed ratios at every pass.

**6. Raking light reveals what was always cut.** Discovery replaces labels.
- *Source:* Chaco's roads, found from the air in low light (R3 P10 [14, 15]); the Nazca lines, made by moving stones aside (R3 P1 [16]).
- *Does:* the visitor finds the work as an archaeologist would.
- *Build:* the works and studies are cuts in the limestone, revealed when the sand lifts and drawn only by low light. No labels on the land.
- *Check:* cut contrast rises as the sun drops, and there is no text in the world.

**7. The whole beyond one glance; every part resolvable.**
- *Source:* Kant, *Critique of Judgement* §26, on the pyramids; Burke on uniformity and the artificial infinite (R6 §1.4 [7, 8]).
- *Does:* the small self, then humility (R6 §1.2).
- *Build:* camera distances where the nearest grains are 2 px or more and the sky runs out of frame; the total is given as a number.
- *Check:* screenshot tests at each regime.

**8. Silence at rest; sound is the trades.**
- *Source:* Xenakis's grains of sound (R3 P18 [42]); Burke, a strong sound after silence (R6 §1.4).
- *Does:* the body hears how much distance matters.
- *Build:* one granular tick per accepted trade (rate-limited), pitch by height; roar when distance doesn't matter, silence when it is everything; off until chosen, one mute.
- *Check:* the event rate tracks the acceptance rate, and it is silent at the cold end.

**9. The small working thing, shown whole.**
- *Source:* Karpathy's microgpt, one file with its limits stated (R6 §3); Ciechanowski's live figures (R1 §2, item 6).
- *Does:* candour earns trust; the specialist can test it.
- *Build:* the shown code is the running code and can be edited. The convergence line is predicted before it is measured. The gap is printed beside its expected value.
- *Check:* editing β in the code changes the sky; the predicted and measured rates are printed together.

---

## 9. The words

Twelve lines, about 180 words across five minutes. First person in three of them. No adjectives about the owner. Live numbers are in braces, with this session's verified values as examples.

1. *"Each grain is one trip, and hangs as high as the trip is long."* About 8 s.
2. *"Every place here has as many jobs as homes, and still {80}% of trips go somewhere else."* About 20 s. The share is the loop's, live.
3. *"I put homes and jobs where the roads are; I don't have the region's trip table."* About 20 s, small. R5 §2.4.
4. *"{Twelve} lines balance this from above; the grains find it from below by trading at random."* About 45 s.
5. *"Yours went {14} km, then {9}, then {22}."* About 75 s, live.
6. *"I can't say where you'll go; I can say what the morning will look like."* About 90 s. This is the revelation.
7. *"The loop was found for telephone exchanges in 1937, census tables in 1940, matrices in 1964, travel in 1965 and machine learning in 2013."* About 130 s. R4 §7.
8. *"That line, on its own, is the softmax in a language model's attention."* About 140 s. The row step is lit. R4 §5; §7.5.
9. *"One kind of image generator, the Schrödinger bridge, uses this loop to turn noise into pictures."* About 150 s. R4 §5.
10. *"The math is {twelve} lines; my work is what they need: the counts, the costs, the check."* About 160 s.
11. *"On Kennedy Boulevard, validation at 23 count stations brought percent RMSE from 26.64% to 21.96%."* About 170 s. From `plain.html`.
12. *"Nothing here was made; every grain that rose came down somewhere else."* At arrival.

The signature and readouts are not sentences: the name, credentials and role as printed; β per km; the average trip in km; the count.

**The code, as drafted.** It is nine lines. The words must state the true count of whatever code ships, so "{twelve}" in lines 4 and 10 becomes "nine" if this draft ships unchanged.

```js
function morning(a, b, km, beta) {               // a: trips leaving each place, b: arriving, km: road distance
  const K = km.map(row => row.map(d => Math.exp(-beta * d)));
  let u = a.map(() => 1), v = b.map(() => 1);
  for (let t = 0; t < 100; t++) {
    u = a.map((ai, i) => ai / K[i].reduce((s, k, j) => s + k * v[j], 0));      // each place sends what it has
    v = b.map((bj, j) => bj / K.reduce((s, row, i) => s + row[j] * u[i], 0));  // each place receives what it needs
  }
  return (i, j) => u[i] * K[i][j] * v[j];                                      // the morning: trips from i to j
}
```

The row step, *each place sends what it has*, is the line that is softmax (line 8). The comment names are replaced by authors and years at the turn.

---

## 10. Phone, reduced motion, no WebGL

**Phone (375 px, portrait): the elevation.** Monge's second projection suits a tall screen.
- The camera looks north. Across is west to east, and up is trip length at 1:1. The ground is a line at the bottom, and the sky stands above it.
- It uses 2¹⁶ grains on the GPU when `EXT_color_buffer_float` is present. Otherwise it runs 2¹⁴ grains on the CPU, drawn in a 2D canvas (a sweep of 16,384 grains takes about 1 ms in JS, verified in A2).
- K = 256. Dijkstra runs in one Worker. The loop is the same.
- Gestures: tap the ground line to live there; drag vertically on the sky to set the dial; drag a dune along the ground to move jobs.
- The code, the words and the works follow below in normal page flow. The page scrolls as a page; no camera is linked to scroll.
- It is the same idea and the same mathematics, made smaller and designed for the format.

**Reduced motion.**
- No dawn animation: the morning appears already settled.
- The dial switches between three stills (distance off, the default, distance everything) with crossfades of 300 ms or less (R2 §9).
- The trades update the numbers but not the drawing. The visitor's grain shows its trip lengths as text.
- Every word, code line, record and link is present. Anything that moves for more than 5 s has a pause (WCAG 2.2.2).

**No WebGL2.**
- The same elevation drawing in a 2D canvas, with 2¹⁴ grains trading on the CPU and the loop running as usual. The whole truth survives, because the loop was never on the GPU.
- `plain.html` is one step away.
- With no script at all, `plain.html` is the page.

**Keyboard only.** The tab order is: the quiet index, the code's three symbols, the dial (Up and Down), places (arrow keys, Enter to live there), "Arrive", the plain version. The canvas is `aria-hidden`. Every state has a DOM equivalent: the readouts, and the two profiles as a table on request. Focus rings appear at once.

---

## 11. The seven tests, and the single biggest risk

1. **Sentence.** "It is a sky made of a morning's trips, each grain hanging as high as its trip is long, and you decide how much distance matters, then find your own grain." No "website", "page", "hero" or "section".
2. **5 / 30 / 120.**
   - At 5 s: a land rises into a sky made of itself and begins to sort.
   - At 30 s: the visitor has stirred it and watched it heal, and lives somewhere, watching their own grain trade.
   - At 90 to 120 s: the two computations meet on screen, the visitor's grain does not, and line 6 lands. Then they hold the dial.
3. **Truth.**
   - The costs are computed live from the 25,976-link network.
   - Two independent computations run live, and their agreement is printed against its expected noise.
   - The convergence rate is predicted, then measured (0.9556 against 0.9556).
   - Every claim is sourced in R4 or in the new sources below. The assumptions are said on screen (lines 3 and 4).
   - The specialist finds more the longer they look: the uncrossing test, the prices as a 1-Lipschitz dune, the attention algebra, Schrödinger and Fortet, the cold-end slowdown.
4. **Presence.**
   - Their click is their home, and their grain's trips come from the live chain, different every visit.
   - Their stirs and moved jobs change the sky.
   - Their home, trips and moved jobs persist locally, and the grain rises to a new height next time.
5. **Template.** No menu bar, headline, buttons beside a picture, sections or map beside text. A three-dimensional sky over limestone. Beside the round-1 shots, a stranger sees a different kind of thing.
6. **Humility.**
   - Twelve short lines, first person in three of them.
   - The code is shown and can be edited.
   - The real number (Kennedy Boulevard) is shown.
   - The assumption is stated, and the limit is the revelation itself: "I can't say where you'll go".
   - The grandeur is the sky's, not the owner's.
7. **Portfolio.**
   - The code's three symbols are the index of the works.
   - The works are cut into the land where they happened.
   - A quiet line of links is first in the tab order.
   - Name, credentials, role and contact sign the code from about 45 s.
   - Every record carries `plain.html`'s facts, and `plain.html` and `map.html` are one step away.

**The single biggest risk: the sky reads as weather, not as the morning.** The whole concept hangs on one sentence being understood and believed inside 30 seconds: each grain hangs as high as its trip is long. If the visitor does not connect height to distance, the revelation at 90 s lands on a beautiful cloud. That is the "data weather" failure, imagery whose data cannot be read back (R3, read and set aside: Anadol). The answer is the visitor's own grain, which must work on the first click: two hairlines of equal, labelled length, one up from home and one across to the job, and a height that visibly changes when it trades. If that is not readable in the 30 s screenshot, nothing else matters. Test it first, before anything is made beautiful.

---

## Sources new to this concept

Everything else is cited to R1 to R6.

- N. Metropolis, A. W. Rosenbluth, M. N. Rosenbluth, A. H. Teller and E. Teller, "Equation of State Calculations by Fast Computing Machines" (1953). Authors and title read on Wikipedia, "Metropolis–Hastings algorithm", https://en.wikipedia.org/wiki/Metropolis%E2%80%93Hastings_algorithm . Journal from the standard record (J. Chem. Phys. 21(6): 1087–1092), not re-read.
- P. Diaconis and B. Sturmfels, "Algebraic algorithms for sampling from conditional distributions", *Annals of Statistics* 26(1): 363–397 (1998). Read only through a search summary and the Markov-bases review, arXiv 2306.06270: a generating set of moves connects all tables with fixed margins. The full text was not read.
- Y. Chen, T. T. Georgiou and M. Pavon, "Stochastic control liaisons: Richard Sinkhorn meets Gaspard Monge on a Schroedinger bridge", arXiv 2005.10963, abstract read: Schrödinger's 1931/32 thought experiment; optimal transport as the zero-temperature limit; Fortet's 1938/40 iteration, with Sinkhorn's as a special case.
- B. W. Hamilton, "Wasteful Commuting", *Journal of Political Economy* 90(5) (1982); M. J. White (1988); K. Small and S. Song. All via a search summary: real commutes exceed the theoretical minimum, and the size of the gap is disputed. No number is shown.
- René Magritte, *Golconda* (1953), The Menil Collection, Houston. https://en.wikipedia.org/wiki/Golconda_(painting) , read.
- Boltzmann distribution: p ∝ e^(−E/kT), the maximum-entropy distribution at fixed mean energy. https://en.wikipedia.org/wiki/Boltzmann_distribution , read. Barometric formula: P = P₀·e^(−Mgz/RT), scale height RT/Mg. https://en.wikipedia.org/wiki/Barometric_formula , read.
- Mean distances in a disc of radius R: 2R/3 to the centre, and 128R/(45π) between two random points. A standard result, not re-read this session.
