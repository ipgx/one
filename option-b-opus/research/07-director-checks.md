# Strand 7: the director's checks

Option B (MASS). Written by the director on 20 December 2026, while choosing between the three concepts. This note records only what I verified myself. `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md` cite it as R7.

## 1. Measured on the real network (K = 512 places, N = 262,144 grains)

Script: `_scratch/director/check-512.cjs`. Raw output: `_scratch/director/check-512-output.txt`. It was run with Node on this laptop. The graph and the places follow `_scratch/concept-mathematician/verify-b.cjs`: the CFRPM v7 network from `data/cover.js`, chain ends snapped within 20 m, 512 places by farthest-point sampling from downtown Orlando, cells by a graph Voronoi diagram, and homes = jobs = each cell's lane-km. The intrazonal cost is 1.36 × the cell's lane-km-weighted mean road distance to its centre.

New in this script:
- the loop exactly as it will ship (linear domain, warm start);
- the grain chain run on the CPU exactly as the GPU pass will run it (XOR pairing, one shared uniform per pair, Metropolis acceptance);
- a start from the shortest morning;
- a hold anneal and a release.

| Id | Quantity | Value |
|---|---|---|
| D1 | Dijkstra per source, whole graph, in Node | 8.0 to 9.4 ms |
| D1 | Intrazonal trip length over the 512 places (p10 / median / p90) | 2.28 / 4.57 / 6.73 km |
| D1 | Longest road distance between places | 318 km |
| D2 | Homes per place, N = 262,144 (min / median / max) | 28 / 268 / 5,864 |
| D3 | Loop, average trip at β = 0.05 / 0.1 / 0.2 / 0.5 / 1 / 2 per km | 33.13 / 18.87 / 11.18 / 7.14 / 6.17 / 5.93 km |
| D3 | Share of trips that stay in their own place at the same β values | 5.7 / 13.5 / 29.1 / 60.5 / 81.2 / 90.5 % |
| D3 | Measured error ratio per pass at β = 0.1 | 0.9562; 220 passes to a relative error of 10⁻⁷ |
| D3 | Loop cost per pass at K = 512 in Node | 2.3 to 3.0 ms |
| D3 | Everyone working in their own place | 5.98 km. The loop at β = 2 reaches 5.93 km, so the plan where everyone stays home is close to the least-work plan but not exactly it. |
| D4 | Trips by height at β = 0.1 | 0–5 km 3.9%; 5–10 km 23.8%; 10–20 km 36.1%; 20–40 km 29.2%; 40–80 km 6.9%; over 80 km 0.2% |
| D5 | Model trips across the Seminole–Orange line at β = 0.1 | Seminole→Orange 5,806 and Orange→Seminole 5,806 of 262,144. They are equal because homes = jobs and road distances are symmetric. 16 places lie in Seminole and 45 in Orange. |
| D0 | Hash check: acceptance for a fixed Δ against e^(−βΔ) | 0.4972 against 0.4966 |
| D10 | Chain started from the shortest morning (average km / profile gap) at sweeps 0, 100, 400, 1,600, 3,200, 8,000 | 6.0/0.728, 12.6/0.239, 17.2/0.052, 18.7/0.0068, 18.9/0.0047, 18.9/0.0044. The noise floor is 0.0041. |
| D10 | Chain started at random (β = 0) | 96.7/0.779, 23.8/0.118, 19.6/0.018, 18.9/0.0038, 18.9/0.0040, 18.9/0.0034 |
| D10 | Chain cost per sweep, 262,144 grains, CPU in Node | 5.6 to 6.0 ms |
| D11 | At equilibrium, β = 0.1, over 600 sweeps | acceptance 6.44%; five grains' trip-length standard deviations 7.9, 19.3, 13.1, 9.2 and 15.7 km (median 13.1); each changed height 16 to 65 times; the whole morning's average 18.879 km with standard deviation 0.0187 km |
| D9 | Hold: β ramped exponentially from 0.1 to 2 per km over 2,880 sweeps | grains' average 18.9 → 12.47 (720 sweeps) → 9.29 (1,440) → 7.36 km (2,880). The loop gives 5.93 km at β = 2. |
| D9 | The same ramp over 720 sweeps | 9.15 km |
| D9 | Release, β set back to 0.1 | back to 15.9 km after 120 sweeps and 18.1 to 18.4 km after 480 |

What follows from these numbers:
1. **The chain and the loop agree to within noise.** The grains' profile gap falls to the size expected from 262,144 independent draws (0.0041). The loop's profile and the grains' profile can therefore be printed side by side with that expected gap. This holds after about 1,600 sweeps from a random start, or about 3,200 sweeps from the shortest morning.
2. **The sky has an underside.** At β = 0.1, fewer than 4% of trips are shorter than 5 km.
3. **The hold works, with a visible lag.** At the cold end the grains trail the loop: 7.4 km against 5.9 km after 2,880 sweeps. That lag is the real behaviour of a Metropolis chain cooled quickly. It must be shown, not hidden.
4. **The whole is far steadier than the part.** One grain's trip moves by roughly 13 km. The morning's average moves by 0.02 km. That ratio is about √N.

## 2. Two bugs found in my own check, and why they matter to the build

1. **A signed hash accepts every swap.** I first wrote `h ^= h >>> 16; return h / 4294967296`. In JavaScript the XOR returns a signed 32-bit integer, so about half the uniforms were negative and always "accepted". The chain then sat at the β = 0 morning (an average of 87.8 km instead of 18.9 km). The fix was `(h >>> 0)`. The GPU hash must use `uint` arithmetic and convert only the top 24 bits to float. A test must compare the measured acceptance with e^(−βΔ) (D0 is that test).
2. **Warm-started solves share arrays.** Passing one solve's `u, v` into the next solve mutated the earlier result. The loop worker must copy `u` and `v` before reusing them.

## 3. Outside facts, read at source today

1. **US Census Bureau, release CB13-R.19, "Census Bureau Reports 216,000 Workers Commute into Orange County, Fla., Each Day", 5 March 2013**, from the 2006–2010 American Community Survey. https://www.census.gov/newsroom/archives/2013-pr/cb13-r19.html
   - Into Orange: 216,183. From Seminole, 81,056; from Osceola, 52,642; from Lake, 28,877.
   - Out of Orange: 75,286. To Seminole, 36,530; to Osceola, 16,242; to Lake, 4,844.
   - The release gives no margins of error, no total of Orange workers, and no count of residents who work inside the county.
   - These numbers first appeared in `concepts/concept-dramatist.md`. I re-read them at the source.
2. **Marina Abramović and Ulay, *Rest Energy* (1980), Amsterdam.** About four minutes, four minutes and ten seconds in Abramović's own account. The two held an arrow taut between the weight of their two bodies, "pointed right into my heart". Small microphones near their hearts made the quickening heartbeats audible. https://en.wikipedia.org/wiki/Rest_Energy_(performance_piece) (the page quotes Abramović; the collection holder is cited to Artforum).
3. **René Magritte, *Golconda* (1953), The Menil Collection, Houston.** Dozens of near-identical men in dark overcoats and bowler hats fill the air over red-roofed houses, spaced in a lattice that recedes in layers. Whether they are "falling, rising, or stationary" is left open. https://en.wikipedia.org/wiki/Golconda_(painting)

## 4. Facts about the local files

- `vendor/three/build/three.module.js` is r170 (1,314,681 bytes). It has `readRenderTargetPixelsAsync`, `compileAsync`, `AgXToneMapping`, `NeutralToneMapping`, `RedFormat`, `DataTexture` and `Clock`. It has no `Timer`.
- Every `data/*.js` file assigns a `window.X` global. A Worker has no `window`, so it must run `self.window = self` before `importScripts`.
- `plain.html` has 42 element ids. Each work and tool is a `<section id>` with a `header.work-head` (title, place, when, status, role) and a body. The About sheet is `section#about`. The 26 studies are `a.site` links to `map.html#<id>`, plus an index table. `plain.html` loads Overpass from Google Fonts. The experience must not.
- Fonts in the folder: Inter (banned as a default), and JetBrains Mono 400 at `films/nli/assets/fonts/JetBrainsMono-400.woff2`. Installed on this Windows machine: Sitka (variable, `SitkaVF.ttf`), Georgia, Cambria and Cambria Math, Bahnschrift, Consolas.
- `../tools/shoot.mjs` sends key events with `key` and `code` both set to the argument. Handlers must test `event.code` (for example `Space`, `KeyH`). It has no "hold" action, so holds are tested through an `eval` hook.
