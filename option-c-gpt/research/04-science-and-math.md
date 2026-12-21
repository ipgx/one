# The last minute two people share

**Option C · Strand 4 · Science and mathematics · 20 December 2026**

Give two people an hour each. Leave every road, speed, destination and time allowance alone. Move one person's hour **one minute later**. The last study site where they could meet disappears. Viewed from directly above, neither person's reach has changed at all.

This is a reproducible experiment on the portfolio's 26 locations. Its clock and speed are explicit assumptions. The finding worth building around is that **two people can each reach a place and still have no time there together**. Tilt the map until the visitor sees the gap.

## What the seed gets right

Hermann Minkowski's Cologne lecture of 21 September 1908, printed in 1909, draws future and past cones from an event [1]. In flat spacetime the boundary satisfies `c²Δt² = Δx² + Δy² + Δz²`. In a fixed frame, drop one spatial dimension and substitute a uniform speed limit `v` for `c`. The same inequality describes an ideal traveler who can move in any direction, slow down and wait. A forward cone alone answers “where could I get to?” Adding a future obligation cuts it with a backward cone. Physicists call the intersection a causal diamond [2]. No relativity of clocks, universal road speed or physical equivalence follows.

In *What About People in Regional Science?* (1970), Torsten Hägerstrand puts time perpendicular to the map, makes each person's path continuous, then shows how a required stay consumes the remaining prism. His Figure 1 already compares a walker and a driver [3, pp. 10–14]. His three constraints give us the interaction. **Capability** limits how I move. **Coupling** requires my time to coincide with someone else's. **Authority** can keep a place closed even if we can both reach it. The seed concentrates on the first. The second gives the visitor something to lose.

Edsger Dijkstra's 1959 minimum-path procedure supplies the graph primitive [4]. Harvey Miller brought space–time accessibility into network GIS in 1991, including whole-arc tests and turn costs [5]. His later formulation treats a prism one instant at a time [6]. Tijs Neutens and colleagues explicitly modeled joint accessibility in 2008 [7]. The calculation below isolates the feasibility part. It makes no assumption about where anyone wants to go.

One historical correction matters for the instrument. Jaipur's Jantar Mantar is **early eighteenth century** [8]. Its Samrat Yantra uses the edge of a triangular wall parallel to Earth's axis to cast a shadow on graduated quadrants [9]. Borrow the operation. Let the moving boundary itself tell time. “Ancient Jaipur observatory” would be inaccurate.

## The hour is a question

Yacov Zahavi's May 1974 FHWA study tested a stable budget among **tripmakers** [10]. The denominator is decisive. In the Twin Cities, Zahavi and Antti Talvitie report daily car hours in 1958 and 1970 of **1.14 and 1.13 per traveler**, versus **0.64 and 0.70 per person** [11, p. 14]. Both comparisons describe the same two surveys.

Cesare Marchetti (1994) describes a mean over a population and a year. With 5 km/h walking, half an hour out and half back gives a 2.5 km radius and a 5 km diameter. He compares this with walls including Rome's [12, pp. 75–77]. The radius follows from the assumptions. The walls do not measure a resident's day. Daily travel observed in ancient Rome, a universal one-hour city width and cities generally built to a day's walk are **UNVERIFIED**.

There is a real regularity to investigate. Fajzel et al. combined sources from over 140 countries across activities for 2000–19. They estimate **0.9 ± 0.2 hours/day** for human transportation globally, with no detectable trend against GDP per capita in their survey comparison [13, Fig. 3F]. That uncertainty concerns an estimated average. It does not give the spread between people. Song and Wei's US time diaries show adult weekly travel rising from 8.43 hours in 1975 to 10.1 in 1993, then eventually falling [14]. A useful population tendency survives. A fixed individual allowance across cultures and centuries does not.

Orlando city reports **26.2 minutes** for 2020–24 [15]. This is usual one-way travel to work among workers aged 16+ working away from home [16]. MetroPlan Orlando's separate 2022 regional mean is 30.4, with Seminole at 28.1 and Osceola at 38.4 [17, Table C-5]. Doubling a commute cannot measure all-purpose daily travel or a city's car crossing time. “Orlando is one hour wide” is **UNVERIFIED**. Offer 60 minutes as a controllable premise.

## Three results worth showing a specialist

### 1. The shadow, the slice and the volume obey different laws

Let `A` be the departure point at minute `s`, `B` the required destination at `e`, and `d(x,y)` minimum travel **minutes** under fixed assumptions. Waiting is allowed. For a candidate stop `p` compute

```text
E(p) = s + d(A,p)                   earliest arrival
L(p) = e − d(p,B)                   latest departure
P    = {(p,t) | E(p) ≤ t ≤ L(p)}
S(p) = L(p) − E(p)                  signed time available
```

Necessity follows by splitting a feasible path at the stop. Sufficiency follows by joining the two minimum-time legs with any required wait. A stay of `h≥0` fits iff `E+h≤L`. At equality an instantaneous visit fits for `h=0`. It buys no time to talk. With one opening interval `[o,c]` replace `E,L` by `max(E,o), min(L,c)`. Keep separate intervals for split hours.

In the free plane `d(x,y)=‖x−y‖/v`. Write `T=e−s` and `D=‖A−B‖`. At time `t` intersect disks of radii `v(t−s)` and `v(e−t)`. Project the entire prism down and the union of slices is a filled ellipse with foci A and B, semiaxes `vT/2` and `√((vT)²−D²)/2`. For qualifying stops substitute `T−h` in that projection. Reject `v(T−h)<D` before taking a square root. Equality leaves a segment, possibly a point.

The integral of available time over the plane has units of area × time. For `vT≥D`,

**`∫ max(0,S(p)) dA = (πv²/12) [T² − (D/v)²]^(3/2)`.**

For coincident anchors integrate `πv² min(t,T−t)²` from zero to T. For separated anchors use coordinates `(vt,x,y)` with x along AB. The cone-preserving map `(u,x) ↦ γ(u−βx, x−βu)`, `β=D/(vT)`, `γ=1/√(1−β²)`, has determinant one and removes the spatial separation. Apply the first integral with the shortened duration, taking equality by continuity [2, flat formula after Eq. 72]. For a return trip, halving the hour leaves **one quarter of the footprint and one eighth of the volume**. This measures geometric opportunity. No population or probability enters.

### 2. Time disappears before the map changes

For two people compute `g(p)=min(L₁,L₂)−max(E₁,E₂)`. Retain negative values. They are the minutes by which the two windows miss, provided each individually fits. Projecting the intersection can give a strict subset of the intersection of the projections. Projecting first discards the evidence.

A sharper result follows for two round trips of equal duration `T`, starting at A and B, with B starting `δ≥0` minutes later. Assume the same symmetric travel metric with a continuous shortest path. Let `a=d(A,p)` and `b=d(B,p)`. Expanding the four pairwise endpoint inequalities gives

```text
g(p) = min(T−2a, T−2b, T−δ−a−b)
max over p of g(p) = T−δ−d(A,B)
```

The fourth term `T+δ−a−b` is redundant. The triangle inequality gives the upper bound. The halfway point along a shortest path attains it. For a meeting lasting h, the last possible offset is `T−d(A,B)−h` if nonnegative. At that limit every qualifying location lies on a shortest path, since `a+b=d(A,B)` is forced. A whole stretch can survive, with a different meeting time at each point. Restrict the choice to actual study pins and the midpoint need not exist among them.

**Local reproduction.** Use the coordinates in `data/studies.js` unchanged. Work on a specified flat map with `x=6371 cos(28.5°) Δlongitude` and `y=6371 Δlatitude` in km, angular differences in radians from a common local origin. This defines the exercise exactly on the map and approximates Earth. Make two hypothetical round trips of 60 minutes at a maximum 0.5 km/min in any direction, including across water. Locations are markers only. No access rights, actual trips, doors or road travel times are implied.

| Marker | Study ID | Longitude, latitude | Role |
|---|---|---|---|
| A | `avante-st-cloud` | −81.30298, 28.24514 | Starts at 0 |
| B | `city-kia` | −81.40560, 28.41960 | Starts at δ |
| C | `avis-budget-osceola` | −81.41511, 28.30611 | Test meeting |

At C, A's window is `[25.7702,34.2298]` and B's is `[δ+25.3074,δ+34.6926]`. Testing **all 26** gives C alone at offsets 0 and 8. At 8 the common time is 0.9224 minutes. At 9 the gap is 0.0776 minutes and **no study pin qualifies**. The continuous plane still permits a meeting until `δ≈16.3246`. The site threshold is `60−25.7702−25.3074≈8.9224`. The plane threshold uses `d(A,B)≈43.6754` instead. Keep the precision for regression only. One minute is decisive in this exercise and sensitive to speed, projection and marker placement. A different exercise must recompute it.

### 3. A road can be reachable at both ends and impossible in the middle

On a bidirectional segment of cost `w` with continuous reversal permitted, at cost-distance `z` from u toward v,

```text
d(A,p) = min(F[u]+z, F[v]+w−z)       F[x] = d(A,x)
d(p,B) = min(R[u]+z, R[v]+w−z)       R[x] = d(x,B)
```

Each function is the lower envelope of two lines. Split at the two switch points `(w+F[v]−F[u])/2` and its R counterpart when interior. Solve `F(p)+R(p)+h≤T` linearly on each piece. Interpolating endpoint distances can fill a forbidden middle. With one-way through travel and no interior reversal use `F[u]+w+R[v]+h≤T` for the whole directed arc. Junctions remain separate tests.

## What the local files can support

I checked the exports against their generators and recomputed the counts [L]. Three layers should stay distinct.

* **Road drawing.** `tools/cover.py` reads `Base_25A_Links2`, removes connectors, merges directions by unordered node pair, caps lanes at four, chains by class and lane count, simplifies at 12 m and quantizes. `COVER.meta.links=25,976` counts merged links before chaining. The browser receives 6,402 polylines with 31,737 consecutive pairs. No node IDs, turns, speeds, assigned flows, trip table or departure times survive. A rendered crossing need not permit a turn.
* **County ratios.** `COVER.walls` has 3,204 geometry parts, 19,977 consecutive pairs and 266 stored ratios above 1.00. Each record retains only `line` and two-decimal `vc`. Orange includes commitments, Volusia uses daily quantities and Brevard uses maximum acceptable volume. Even the denominators differ. No per-part county key survives. Neither a common congestion clock nor minutes of delay can be recovered from these ratios.
* **A genuine traffic measure.** `data/segments.js` has 841 Orange County features. Their properties contain identifiers, names, endpoints, lanes and class. Join `properties.id` as a string to `SF_MOCK.segs[i][0]` in `data/mock-shareflow.js`. All 841 match one-to-one. Per `tools/mock_shareflow.py` lines 180–182, index 4 is rounded annual average daily traffic (832 positive, nine zeros to treat as unknown), index 2 is a three-decimal ratio. ID `"1"` on 6th Ave (Conroy Rd) carries 23,997 AADT. Read it as average vehicles per day on that segment. Summing across roads double counts movements. The mock's five capacity rows cannot supply a regional network.

**A failed routing assumption, measured.** Joining only identical decoded integer vertices, keeping consecutive pairs bidirectional and adding no crossing or proximity joins gives 31,757 vertices, 31,733 distinct unordered pairs and **860 components**. The largest has 22,614 vertices. Only 16 of 26 nearest study vertices land in it. Nearest to the existing downtown reference `(−81.379,28.541)` is `(−81.3790,28.5390)`, in a two-vertex component. Wylder Parkway sits about 31 km from even its nearest drawing vertex. These are properties of the export. Inferring real isolation or silently snapping across gaps would mislead.

Use the ideal-plane calculation as the main instrument. Intersect it with real drawings for orientation. Label any graph experiment “along connected lines in this drawing.” Regional assigned flows, rush-hour knots, individual journeys and calibrated 2050 error bars from these files are **UNVERIFIED**. Do not fabricate them. If lines rise, one can represent the entire feasible stay at a named place.

## A browser calculation with a 16.67 ms frame budget

**At load.** Read the existing globals. For each flat line array reset integer x and y to zero, accumulate each pair, divide by `10⁴` for roads or `10⁵` for walls, then project. Never merge by projected Float32 keys. Subtract a local origin before upload. Decode once in linear time. One XY Float32 pair per unshared segment endpoint across both layers costs `(31,737+19,977)×2×2×4 = 827,424` bytes before other attributes. Draw the study positions first. Defer county detail and any routing index until needed.

**On an anchor change.** CPU Float64 computes two distances per study. Store them. With fixed speed and anchors, a delay change requires only 26 pairs of interval comparisons. If the speed changes, reuse lengths. The kernel for the return experiment is

```text
for each study p:
    a = length(p−A)/v
    b = length(p−B)/v
    begin = max(a, δ+b)
    end   = min(T−a, δ+T−b)
    if end−begin ≥ h: emit(p, begin, end)
    else: keep signed gap for inspection
```

Validate positive finite speed and nonnegative finite durations. Keep full precision until formatting. Distinguish unreachable, zero time and a positive stay. Use an explicit numerical tolerance for ties, such as `10⁻⁸` min on this map. Never let pixel coverage decide a count.

**Every frame.** Move the camera and plane with `requestAnimationFrame` timestamps. Supply anchors, clock, delay and speed as uniforms. Use one static line buffer per layer and one instanced set of vertical spans for the sites. For an exact slice at t, evaluate `‖p−A‖≤v min(t,T−t)` and `‖p−B‖≤v min(t−δ,δ+T−t)` at the interpolated map point in the fragment shader. Reject negative radii before squaring. Testing only endpoints misses a line crossing a disk. A clipped time slice and the two boundary surfaces convey depth without a transparent stack of hundreds of slices. Cost scales with vertices and shaded pixels. Control overdraw first, then reduce pixel ratio and hide distant detail on phones. Preserve every numeric test.

**Optional network calculation.** Build packed adjacency offsets, neighbors and nonnegative weights in a worker. For fixed directed costs run Dijkstra from A and from B on the transposed graph. Compute `E=s+F` and `L=e−R`. One search suffices for a symmetric return trip. With an indexed binary heap each search costs `O((V+E) log V)` time and `O(V+E)` storage, followed by a linear scan. Reuse arrays while the clock moves. Tag requests and ignore stale results. For turn penalties include the incoming edge in the state. Time-varying costs need actual departure-dependent arrival and latest-departure calculations. Simply reversing the morning weights cannot solve the evening trip.

**Measured and unmeasured.** Run `node _scratch/strand-4/check.js` from the option root. One Node 22.16 run here took 27.3 ms to decode and build adjacency after loading, then 1.37 ms median and 1.42 ms nearest-rank p95 per full search on the largest component, six warmups and 50 timed runs. The probe uses a lazy heap with duplicate entries, `O(E log E)` on this connected component. It checks distance inequalities, predecessor witnesses, reverse distances, joins and the meeting thresholds. `_scratch/strand-4/check.html` runs the geometry and search checks in a browser. Headless Chrome failed during startup here. **Browser performance and sustained 60 fps are UNVERIFIED.** Use `../tools/shoot.mjs` on the eventual build at 1440×900 and 375 px. Measure first frame, frame intervals during dragging and dropped frames separately from solver time. Target under three seconds to first frame and 16.67 ms per frame at 60 Hz.

## A forecast asks a different question

The US National Hurricane Center's operational cone encloses circles along the forecast **storm center** track. Since 2007 the radii use the 67th percentile of historical absolute position errors at each forecast lead. The 2026 Atlantic radii from 2021–25 are 39 nautical miles at 24 hours and 200 at 120 [18]. This describes historical errors by lead. It gives neither a damage boundary nor a guarantee for a complete future path. In Evans et al.'s 2019 online survey of 2,847 Florida residents, 48% incorrectly read the cone as including all possible center paths [19, pp. 3–6]. The sample was recruited on Mechanical Turk. “Everyone understands it” fails even there.

MetroPlan Orlando's adopted plan describes a four-step CFRPM v7 process of generation, distribution, mode split and assignment. For that plan the team applied growth rates to 2045 volumes to estimate 2050 [20, section 12.2]. Distinguish that plan's 2015 calibration year, the local drawing labeled 2025 and the portfolio's v8 draft socioeconomic QA work. A forecast can be a conditional point estimate. For a real interval, Hoque et al. fit conditional 5th, 50th and 95th percentiles using 3,912 comparisons across 1,291 road projects [21]. Local use would require comparable forecast vintages, observed counts, consistent facilities and out-of-sample coverage checks by horizon. Without those, compare labeled assumptions. No percentage belongs on their spread.

**AI with a measurable target.** An autoregressive language model factors sequence probability into conditional next-token probabilities [22, section 2]. A token may be part of a word. Regional assignment does not predict one person's next trip. Derrow-Pinion et al. trained a graph neural network against observed traversal seconds for road segments and connected groups of segments [23, section 3]. Such a model could estimate time inputs given suitable observations. The prism calculation would still decide feasibility conditional on those inputs. A shortest path through mean times supplies no on-time probability. The portfolio's actual Visum interface offers a separate link to AI through tool use [L, sheet 09]. Do not attribute the research model to the owner.

Open questions for new data include how much scheduled service changes the last possible meeting, how often shared windows survive correlated delays and whose opportunities disappear first. They require schedules, joint travel-time observations or population and activity data respectively. A mapped stop alone answers none of them.

## Hand checks for the builder

| Input | Required result |
|---|---|
| Return to origin, `T=10, v=1`, point 3 away | Window [3,7], four minutes. A five-minute stop fails. At radius 5 only t=5 works. |
| Plane, `A=(0,0), B=(3,0), T=5, v=1` | Semiaxes 2.5 and 2. At (1.5,2) both legs take 2.5. Volume `16π/3`. For T=2 the prism is empty. |
| Returns at 0 and 6 on a line, `T=10, v=1` | At midpoint, offsets 3, 4, 5 give signed overlaps 1, 0, −1. Both individual footprints stay fixed. |
| Directed `A→X=2, X→B=5, B→X=1`, T=6 | Latest departure from X is 1. Arrival is 2. Reversing the wrong distance gives false access. An isolated node is unreachable. |
| Two-way triangle `A–u=A–v=2, u–v=8`, return T=10 | Both endpoints fit. On u–v only `z∈[0,3]∪[5,8]` fits. The midpoint needs 12 minutes round trip. |
| `[3,7]` and opening `[6,9]` | Exactly one minute fits. A clock exactly on the end is a boundary, never a positive stay. |

## Sources

**Date read for every entry including local files — 2026-12-20.** Titles link to the sources. The interval proofs, delay thresholds, data counts and timings above are calculations for this note.

1. H. Minkowski, [Raum und Zeit](https://de.wikisource.org/wiki/Raum_und_Zeit_%28Minkowski%29), 1908/09, Fig. 2.
2. G. W. Gibbons and S. N. Solodukhin, [The Geometry of Small Causal Diamonds](https://arxiv.org/pdf/hep-th/0703098#page=14), 2007.
3. T. Hägerstrand, [What About People in Regional Science?](https://doi.org/10.1111/j.1435-5597.1970.tb01464.x), 1970, [Fig. 1 and text](https://www.sciencedirect.com/science/article/pii/S1056819023010321/pdf?md5=32c23c8f67ea0f4752740afab0ba9e59&pid=1-s2.0-S1056819023010321-main.pdf#page=8).
4. E. W. Dijkstra, [A Note on Two Problems in Connexion with Graphs](https://jmvidal.cse.sc.edu/library/dijkstra59a.pdf), 1959, problem 2.
5. H. J. Miller, [Modelling Accessibility Using Space-Time Prism Concepts within Geographical Information Systems](https://ndl.ethernet.edu.et/bitstream/123456789/43724/1/61.Peter%20Fisher.pdf#page=170), 1991, reprint ch. 8.
6. H. J. Miller, [Time Geography and Space–Time Prism](https://bpb-us-w2.wpmucdn.com/u.osu.edu/dist/a/390/files/2017/03/Miller-time-geography-and-space-time-prism-1rp3u1q.pdf), 2017, Fig. 3.
7. T. Neutens et al., [My Space or Your Space? Towards a Measure of Joint Accessibility](https://www.sciencedirect.com/science/article/pii/S019897150800032X), 2008.
8. UNESCO, [The Jantar Mantar, Jaipur](https://whc.unesco.org/en/list/1338).
9. Jantar Mantar, [Samrat Yantra](https://www.jantarmantar.org/learn/observatories/instruments/samrat/index.html).
10. Y. Zahavi, [Traveltime Budgets and Mobility in Urban Areas](https://rosap.ntl.bts.gov/view/dot/12144), FHWA, 1974, abstract.
11. Y. Zahavi and A. Talvitie, [Regularities in Travel Time and Money Expenditures](https://onlinepubs.trb.org/Onlinepubs/trr/1980/750/750.pdf#page=18), 1980.
12. C. Marchetti, [Anthropological Invariants in Travel Behavior](https://pure.iiasa.ac.at/4071/1/RR-95-04.pdf#page=5), 1994, IIASA reprint.
13. W. Fajzel et al., [The Global Human Day](https://www.earthsystemdynamics.org/wp-content/uploads/2023/09/Fajzel-PNAS-2023-Global-Human-Day.pdf#page=7), 2023.
14. C. Song and C. Wei, [Travel Time Use Over Five Decades](https://www.sciencedirect.com/science/article/pii/S0965856417301829), 2018.
15. Census Bureau, [QuickFacts — Orlando city, Florida](https://www.census.gov/quickfacts/fact/table/orlandocityflorida/AFN120212), Transportation.
16. Census Bureau, [ACS Subject Definitions](https://www2.census.gov/programs-surveys/acs/tech_docs/subject_definitions/2023_ACSSubjectDefinitions.pdf#page=106), 2023, Mean Travel Time to Work.
17. MetroPlan Orlando, [2050 MTP Appendix C — Origin-Destination Analyses and Community Travel Profiles](https://metroplanorlando.gov/wp-content/uploads/2050-MTP_Appendix-C_O-D-Analyses-and-Community-Travel-Profiles_Adopted-12-10-25.pdf#page=9), 2025.
18. NHC, [Definition of the NHC Track Forecast Cone](https://prod-east-nhc.woc.noaa.gov/aboutcone.shtml) and [2026 Products and Services Update](https://prod-east-nhc.woc.noaa.gov/pdf/2026NHCNewProductsAndServices.pdf#page=7), pp. 7–9.
19. S. D. Evans et al., [An Interdisciplinary Approach to Evaluate Public Comprehension of the “Cone of Uncertainty” Graphic](https://bmcnoldy.earth.miami.edu/papers/EBCMMMR2021_BAMS.pdf#page=6), survey results.
20. MetroPlan Orlando, [2050 MTP Chapter 12 — Roadway Needs Assessment](https://metroplanorlando.gov/wp-content/uploads/2050-MTP_Chapter-12_Roadway-Needs-Assessment_Adopted-12-10-2025.pdf#page=6), 2025.
21. J. M. Hoque et al., [Estimating the Uncertainty of Traffic Forecasts from Their Historical Accuracy](https://www.sciencedirect.com/science/article/pii/S0965856421000793), 2021.
22. A. Radford et al., [Language Models Are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf), 2019.
23. A. Derrow-Pinion et al., [ETA Prediction with Graph Neural Networks in Google Maps](https://arxiv.org/pdf/2108.11482#page=3), 2021.

[L] Option C, [original portfolio](../plain.html), [cover exporter](../tools/cover.py), [decoder](../js/cover.js), [network and ratios](../data/cover.js), [studies](../data/studies.js), [segments](../data/segments.js), [ShareFlow exporter](../tools/mock_shareflow.py), [ShareFlow data](../data/mock-shareflow.js), [reproduction check](../_scratch/strand-4/check.js).

## What this means for our option

1. **Start inside the crossing.** Frame two translucent boundaries edge-on around a single illuminated vertical interval at Avis/Budget. The interval is the actual overlap in result 2.
2. **Give the visitor one minute.** Start B eight minutes late. Drag its entire hour up one graduation or press the arrow key once. Both ends move together. The remaining light goes out.
3. **Keep the shadows still.** Rotate to overhead, then return to the side. Lock both projected disks during the delay gesture. This makes the lost time visible without changing the map [7].
4. **Let the loss leave evidence.** Preserve the last feasible interval as a thin outline marked “before.” Draw the signed gap with two end ticks. Keep the previous attempt local to the session.
5. **Offer a second discovery.** After the last study goes dark, show where a meeting could still occur in the plane. Continue to the final shortest-path segment at 16.32 minutes. Do not place a fictitious study there.
6. **Measure with the structure.** Let a shadow intersect minute marks like the Samrat Yantra [9]. Put the two real window endpoints and the short comparison beside the mark on request.
7. **Control the clock honestly.** Label simulation minutes. If a trail depicts travel, cap displacement at `vΔt` and preserve the return deadline. Otherwise call it a pointer trace. A pause creates a vertical stay [3].
8. **Keep every work reachable.** Open a study from its marker even after its interval closes. Use the missing network connections to introduce validation work and the difference between proximity and service to introduce GTFS. Keep `plain.html` one action away [L].
9. **Use measured volume sparingly.** Give Orange County lines width from positive AADT in a separate reading. Leave unknowns distinct. Never animate the daily total as people departing now [L].
10. **Make uncertainty inspectable.** Vary one assumption at a time. Label destinations possible under every tested speed or only some. Keep the bounds visible and leave odds off the display [18–21].
11. **Preserve the proof at rest.** On phones, reduced motion or keyboard use, show two still timeline intervals and a one-minute step. The same 26-site calculation must yield the same answer without a camera move.
