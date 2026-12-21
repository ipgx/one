# Strand 4: the science and mathematics of the seed (Option A, LIFE)

Read on 2026-12-20. "Measured here" means run today in Node 22 (the same V8 engine as Chrome) on our own data, with the code in `_scratch/research-4/`. `UNVERIFIED` means I could not open a primary source today.

**The finding in one paragraph.** The whole organism is one line: a tube grows with the flow through it and shrinks without it, `dD/dt = |Q|^mu - D` [2]. The exponent decides everything. Below 1 nothing is chosen. At exactly 1 the rule provably finds shortest paths [5]. Above 1 it builds trees, and which tree depends on its history [2][8][9]. Real vessels, and the organism's own veins, sit above 1, at 4/3 [7][12]. So "never the same twice" and "your touch leaves a mark" are not effects we add. They follow from proved results, and I measured them (section 5).

## 1. The seed, claim by claim

| Claim in `OPTION.md` | Verdict | What the source says |
|---|---|---|
| A brainless slime mold matched Tokyo's rail in about a day | True, with corrections | Tero and eight colleagues, *Science* 327:439-442, 22 Jan 2010 [1]. 36 food sources at city positions; the cell started at Tokyo; arena 17 cm wide; frames run to 26 hours. Cost, as length over the minimum spanning tree: 1.75 ± 0.30 (21 runs) against about 1.8 for rail. Efficiency: 0.85 ± 0.04 against 0.85. Fault tolerance: rail was better. One broken link isolates part of the rail net 4% of the time, the organism's 14 ± 4% (terrain imposed with light) or 20 ± 13% (without). Replicates differed. The paper's word is "comparable", not "the same map". |
| "No brain", "mold" | True; "mold" is a misnomer | One cell with many nuclei, in Amoebozoa. Not a fungus [18]. |
| Murray's law, 1926 | True | *PNAS* 12(3):207-214 [7]. Minimise pumping power plus the upkeep of blood volume: flow goes as radius cubed, so parent radius cubed equals the sum of daughters' cubed. Holds in small vessels and non-structural xylem, fails in large arteries (exponent 2 to 7/3). Equivalent to equal wall shear stress everywhere. In *Physarum* veins the measured exponent is 2.53 to 3.29 [12], which is mu between 1.2 and 1.6. |
| Loops give leaves resilience | True, and sharper than stated | With steady flow the optimum has no loops at all: a tree, or a featureless sheet [8]. Loops appear only when links get damaged or the load fluctuates [10][11][13]. Katifori cut the main vein of a lemon leaf and watched dye flow round the wound [10]. |
| Frei Otto's wet wool threads | Partly verified | Marek Kolodziejczyk dipped thread models in water at Otto's Institute for Lightweight Structures in Stuttgart (founded 1964) [22]. The usual details (about 8% slack, the name "minimal detour") are `UNVERIFIED`; strand 3 found the same gap. |
| D'Arcy Thompson | True as lineage | 1917, 793 pages; 1942, 1,116 pages. Criticised for sidelining selection [23]. His passage on vessel branching: not re-read today. |
| Many roads began as trails | True of some; not a law | The Vincennes Trace was a bison path 12 to 20 feet wide; part is now US 150 [25]. Helbing's walker model: feet wear a trail, trails draw feet, and the result is a minimal-detour system [24]. Many roads follow survey lines instead (strand 5). |
| Deltas, roots, fungi "follow kindred rules" | Loose | The exact kinship is flow reinforcement with decay. Rivers are the erosion version [8]. Deltas and roots: `UNVERIFIED`, do not claim. |
| Neural networks are "grown rather than designed" | `UNVERIFIED` today | Karpathy's essay refused the fetch; strand 6 to confirm. |

## 2. The mathematics

**The model** (Tero, Kobayashi, Nakagaki 2007 [2]). A graph of tubes. Tube *e* has length `L`, conductivity `D = pi r^4 / 8 eta` (Poiseuille), so radius goes as `D^(1/4)`.

- Flow: `Q = D (p_i - p_j) / L`. At every node the flows balance, except at sources and sinks. This is a linear system in the pressures (a weighted graph Laplacian).
- Growth: `dD/dt = f(|Q|) - D`, with `f = |Q|^mu`, or a saturating form. The 2010 paper used `f = |Q|^g / (1 + |Q|^g)` with g = 1.8, flow 2, a random pair of food nodes as source and sink at each step, a random fine mesh to start, and Tokyo as seven food nodes [1].
- The authors say the evidence for the growth law is "only qualitative" [2]. The form is assumed, not measured.

**The exponent is a phase transition.**

| mu | What survives | Depends on the start? | Source |
|---|---|---|---|
| below 1 | every route; a smooth sheet with loops, no hierarchy | no, one answer | [2][8] |
| exactly 1 | the shortest path, always | no (yes only on exact ties) | proved for any graph [5] |
| above 1 | one route per pair; a tree | yes | [2][8][9] |

For two competing tubes the state where both survive has eigenvalues -1 and mu - 1 [2]: stable below 1, unstable above. Above 1 the tube with the larger `D^(mu-1) / L^mu` at the start wins, so a longer tube can beat a shorter one.

**One map of exponents** (derived here; fixed points checked against [8]). If material costs `L D^gamma`, the best tube for a flow has `D` proportional to `|Q|^(2/(gamma+1))`. So `gamma = 2/mu - 1`, and the cost of carrying flow goes as `|Q|^Gamma` with `Gamma = 2 - mu`.

| | mu | gamma | Gamma | Angle of an even fork |
|---|---|---|---|---|
| Shortest paths, linear programs | 1 | 1 | 1 | 0° (no sharing) |
| Murray's vessels | 4/3 | 1/2 | 2/3 | 74.9° |
| Shortest total length (Steiner) | 2 | 0 | 0 | 120° |

The angle obeys `cos(theta) = 2^(2 Gamma - 1) - 1`. Banavar and colleagues proved that for Gamma below 1 there are no loops and every spanning tree is a local minimum; above 1 the minimum is unique [8][9].

**A quantity that must fall** (derived here, checked numerically, in line with [13]). For fixed demand,

`F = sum over tubes of L (Q^2 / D + D^gamma / gamma)`, with `gamma = 2/mu - 1` (at mu = 2 use `log D`),

never rises along the growth rule, because `dF/dt = - sum of L (D^(gamma+1) - Q^2)(D - |Q|^mu) / D^2` and the two brackets always share a sign. At mu = 1 with unit flow, F ends at twice the shortest path length. At mu = 4/3, F is Murray's own cost up to constants: pumping power plus volume. So the 2007 slime mold equation at 4/3 is a descent on the 1926 cost, and at rest radius cubed is proportional to flow: Kirchhoff's law at a junction is the cube law. With many demands, replace `Q^2` by the sum of squares over demands; that is the fluctuating-load model [10][11].

**Pseudo-code** (working code: `lib.mjs`, `direct.mjs`).

```
state: D[e] > 0 for every tube; K food nodes; one node grounded
each step, in a worker:
  c[e] = D[e] / L[e]
  factor the Laplacian of c                                # exact, envelope Cholesky
  for each food k:  solve Lap p = (1 unit in at k, out at ground);  u[k][e] = c[e] (p[a[e]] - p[b[e]])
  S[e] = sum over pairs (s,t) of w[s][t] * (u[s][e] - u[t][e])^2   # every pair, from K solves
  D[e] = max(floor, (D[e] + dt * S[e]^(mu/2)) / (1 + dt))  # the semi-implicit step of [2]
draw: radius[e] = D[e]^(1/4)
```

**Lineage, in order.** Kirchhoff 1847, the Laplacian and its tree count [20]. Thompson 1917 [23]. Murray 1926 [7]. Wardrop 1952 [27]. Frank and Wolfe 1956 [29]. Dijkstra 1959 [21]. Braess 1968 [28]. Helbing 1997 [24]. Nakagaki's maze 2000 [1]. Banavar 2000 [9]. Tero 2007 [2]. Bohn and Magnasco 2007 [8]. Katifori, Corson, Tero 2010 [10][11][1]. Bonifaci, Mehlhorn, Varma 2012 [5]. Hu and Cai 2013 [13]. Straszak and Vishnoi 2016 [6]. Akita 2017 [12]. Burchett 2020 [16]. Kramar and Alim 2021 [14]. In transport, separately: Yerra and Levinson 2005, 2006 [26].

## 3. What is contested or open

- **"Intelligence", "memory", "learning".** The organism records a food site in its tube widths within about 15 minutes [14]. Austin's commentary in the same journal asks whether anything was learned or whether this is physics, and calls the memory reactive [15].
- **The mechanism.** How flow thickens a tube is unknown [2]; the proposed softening agent is unidentified [14].
- **How well it matches infrastructure.** Across 14 regions the match to motorways was best for Belgium, Canada and China, not everywhere [17].
- **Three or more food sources.** The real cell needs coupled-oscillator dynamics; the random pair is a modelling shortcut [2].
- **Cities as organisms.** In 425 US cities road networks are decentralised, unlike vascular trees [31].
- **Open.** The Gilbert-Pollak conjecture on the Steiner ratio (2/√3) is still open [33]. A general convergence proof for mu other than 1: none found today (`UNVERIFIED`).

## 4. Computing it live

**Pitfall one: `cover.js` has no topology.** It holds 6,402 drawn lines (16,247 km), merged per class and lane count and simplified to 12 m. Nodes are gone. Measured here:

| Rebuild | Pieces | Largest piece, share of length |
|---|---|---|
| Line ends only | 1,201 | 61% |
| Every vertex a node, exact matches | 860 | 79% |
| Plus: split a segment where another line's end lies within 15 m (4,114 joins) | 5 | 99.93% |
| Plus: join the 1,934 plain crossings where neither line is freeway class | 3 | 99.97% |

Leave the 2,987 crossings that involve a freeway-class line unjoined; most should be bridges over (inferred from how the model codes roads, not checked). Some ramp ends will be missed, so say "topology rebuilt from drawn lines". The choice barely moves long trips: Orlando to Daytona is 87.2 to 87.4 km in every variant (about 82 km straight). After merging through two-way nodes: **7,953 junctions, 13,211 edges**, built in about 0.2 s (`cross.mjs`).

**Ground truth for that graph, measured here.** Junctions by number of arms: 283 dead ends, 5,106 three-way, 2,170 four-way, 394 more. Meshedness (loops over the planar maximum) 0.33. Bridges in the graph sense, where one closure cuts something off: 300 edges, 753 km, 4.6% of length (3 ms). One Dijkstra: 7 ms. Spanning trees: about 10^2,900 (10^2,100 to 10^4,100 across rebuilds), by Kirchhoff's determinant in about 0.3 s.

**Pitfall two: the obvious solver is too slow.**

| Solver | 64×64 mesh (4,096 nodes) | Road graph (7,953) |
|---|---|---|
| Conjugate gradients, diagonal preconditioner, warm start | 160 to 290 iterations, 18 to 33 ms | 300 to 3,000 iterations, 50 to 300 ms |
| Envelope Cholesky, refactored every step | factor 9.1 ms, then 0.55 ms per demand | factor 165 ms (Cuthill-McKee order), then 2.7 ms per demand |

Other mesh sizes, factor plus per demand: 48×48, 3.1 + 0.24 ms; 96×96, 46 + 1.8 ms; 128×128, 145 + 4.8 ms. The two solvers agree to 1 part in 10^10. Factoring an n×n mesh costs about n⁴ and a solve n³, so doubling n costs sixteen times.

1. **Grow the organism on a neutral mesh, not on the roads.** A jittered triangular mesh of about 64×64 over the land, as in the paper [1]. Otherwise it can only choose among roads that already exist and the comparison is empty.
2. **Simulate in a Web Worker; draw at 60 frames a second.** A whole step with 24 origins solved exactly (`step.mjs`): 9 ms on a 48×48 mesh, about 23 ms on 64×64, 90 to 260 ms on 96×96. The same step sometimes ran three times slower (a shared machine, or the process moved to slower cores). A visitor's laptop will do that too, so time the step in the page and pick the mesh from the result. The page interpolates radii between steps. A network settles in a few hundred steps, so pacing (three seconds or three minutes) is a design choice.
3. **K solves serve every pair.** Solve once per food (one unit in, out at the ground node). The flow of any pair is the difference of two of those, so K² pairs cost K solves and some arithmetic. Weight pairs by size over distance squared (a gravity rule, with its known faults [32]).
4. **Roads at load, in the background.** Rebuild, Dijkstra trees, bridges, tree count and Tero's three measures take about a second. "Which of our roads would it keep" runs at about four steps a second.
5. **The GPU draws; it does not solve.** Thousands of sweeps in 32-bit floats against a millionfold range of conductivity is the wrong tool (my judgement). The popular GPU "physarum" particle model (Jones 2010; Jenson 2019 [19]) is an approximation with no theorem, and it is the look everyone has seen.

**The prototype files** in `_scratch/research-4/`: `graph.mjs` and `cross.mjs` (decode and rebuild), `lib.mjs` (conjugate gradients, Dijkstra, bridges, tree count, mesh), `direct.mjs` (envelope Cholesky), `tests.mjs`, `history.mjs`, `loops.mjs`, `step.mjs`, `stats.mjs`, `circuity.mjs`, `bench2.mjs` with its log. Those that read the network take `data` as their argument.

**Smaller pitfalls.** Floor `D` at 10^-6 of its starting value: the matrix stays solvable and a dead tube can regrow. Use the semi-implicit step; it is stable for any `dt`. The road graph has 25 self-loops (skip them) and 754 parallel edges (their conductances add). A regular mesh biases paths along its axes: jitter by half a cell and reseed each visit. At mu = 1 near-ties resolve slowly. With a random pair per step, F is not monotone. Tero's fault tolerance is the chance that one failed link disconnects something; whether failures are weighted by length is `UNVERIFIED` (supplement not read); we weight by length.

## 5. Three facts, and what we must not say

1. **The tube rule is a proven algorithm.** At mu = 1 it converges to the shortest path on any graph from any start [5]. The same dynamics solves linear programs, and with step size 1 it is IRLS, invented separately for sparse recovery [6]. Measured here: on the real network, west to east, 298 km, F/2 comes within 0.014% of Dijkstra's answer in 2,000 steps.
2. **There is a phase transition at exponent 1, and life sits on the far side.** Measured here (`history.mjs`, 48×48 mesh, 12 foods, one demand per origin, three starts differing by ±10%): runs share 100% of their network at mu 0.8 and 1.0, 71 to 84% at 4/3, 43 to 60% at 1.8. A patch lit for 150 steps (tubes there driven to the floor) is forgotten at mu = 1 (97% recovered and still closing) and permanent at 4/3 (87%). The road graph's 10^2,900 spanning trees are each a stable skeleton when every junction must be served [9].
3. **The same family of rule found the cosmic web.** A slime-mold-inspired agent algorithm turned 37,662 galaxies into a map of the unseen filaments between them, calibrated on the Bolshoi-Planck simulation; 346 Hubble quasar spectra then showed hydrogen absorption rising along that map from about the cosmic mean density [16]. (This is the agent model, not Tero's equation. Say so.)

Runner-up, and the bridge to the owner's field: transport researchers found the same law on their own. Reinvest each link's traffic revenue in that link and a hierarchy of roads appears from a plain grid, with no intent to create one, steered by economies of scale, boundaries and early asymmetry [26].

**Do not say:**

- that it "recreated the Tokyo rail map" or found "optimal" routes. The paper says comparable, runs differed, and rail was more fault tolerant [1]. The Ig Nobel citation overstates it [34].
- that it thinks, plans or decides, without the caveat [15]. Or that it is a mold or fungus.
- that nature finds the optimum. Above 1 the rule stops at one of astronomically many local minima.
- that our simulation shows what a real plasmodium would do on a Florida-shaped dish. It is Tero's model on our mesh. Nobody ran the dish.
- that roads obey Murray's law, or that cities are organisms [31].
- that Murray's 4/3 has anything to do with the 4/3 price of anarchy in selfish routing [28]. Coincidence.
- that the food was independent of the roads, if it comes from road density (strand 5). Compare only the links between the food, as Tero did.
- anything with the golden ratio, "720 sexes", or a salesman problem.

## 6. Test cases with known answers

All pass in `node _scratch/research-4/tests.mjs`. Port them behind a `?selftest` flag.

| # | Case | Known answer |
|---|---|---|
| T1 | Two tubes between source and sink, L = 1 and 2, D = (1, 1), mu = 1, flow 1, Euler dt 0.1 | Q = (2/3, 1/3); after one step D = (0.96667, 0.93333) |
| T2 | Same, run long, from D = (1, 1) or (0.01, 5) | D → (1, 0); F/2 → 1 |
| T3 | Two equal tubes, start a hair off symmetric | the gap grows as exp((mu - 1) t): rates -0.4, 0, 0.5, 1 for mu 0.6, 1, 1.5, 2 |
| T4 | L = (1, 1.1), mu = 1.2 | tube 1 wins only if D1/D2 > (1/1.1)^6 = 0.56447; below, the longer tube wins |
| T5 | L = (1, 1.1), mu = 0.8 | both survive: D = (0.67950, 0.46411) from any start |
| T6 | Equal tubes, mu = 1, D = (0.9, 0.3) | the ratio stays 3 forever |
| T7 | Wheatstone bridge of unit tubes, plus a dead end | cross tube and dead end carry no flow and decay as e^-t |
| T8 | F on a random mesh, mu = 0.7, 1, 4/3, 1.8 | never rises |
| T9 | mu = 1 on a random mesh | F/2 equals Dijkstra; all tube volume on that path |
| T10 | Foster's theorem | conductance × effective resistance, summed over edges, is nodes - 1 (triangle: 2/3 each, total 2) |
| T11 | Four cities on a unit square: three sides, then the ring | ring: length 4/3 of the tree, mean distance 0.8 of it, fault tolerance 1 against 0 |
| T12 | Spanning trees of 2×2, 3×3, 4×4 grids; K5 | 4; 192; 100,352; 125 |
| T13 | Murray, all constants 1, flow 1 | best radius (16/π²)^(1/6) = 1.08385; pumping is half of upkeep; even split: daughter radius 0.7937, total area ×1.26, fork 74.93° |
| T14 | Steiner: equilateral triangle; unit square | √3 against 2; 1 + √3 against 3 |
| T15 | Add a tube anywhere | resistance between two nodes never rises (Rayleigh's law; 300 random trials) |
| T16 | Braess, 4,000 drivers | 65 minutes each before the new link, 80 after [28] |

## 7. The link to artificial intelligence that is real

- **The rule is an optimiser of the same family as machine learning's.** It is steepest descent on a curved space with an entropy barrier, and it is IRLS [6]. Weights (tube widths) change by a local rule and a global cost falls: section 2 gives that cost.
- **Networks of resistors learn this way in the lab.** A network of variable resistors trained itself to classify and regress, each resistor using only local information, with no processor [30]. Equilibrium propagation is the theory: local updates that compute the same gradient as backpropagation [30].
- **Brains build networks by pruning, like the organism.** In mouse cortex (over 20,000 synapses, 41 animals) pruning is fast, then slow. Used as a design rule it beat growing a network: over 20-fold better fault tolerance, and better airline routing on real data [30].
- **The owner's daily algorithm is one of machine learning's.** Frank-Wolfe (1956) was first applied to traffic equilibrium in 1968 [27] and is now a standard tool for sparse optimisation [29].
- Do not call the organism a neural network. Say it is a network whose weights are set by use.

## 8. What this means for our option

1. **Two dials, both from the papers.** The exponent sets memory and hierarchy. Rest it at 4/3, Murray's value and the organism's measured one [12]: toward 1 the body braids and forgets, higher it hardens into trunks. Flow strength, with Tero's saturating growth, buys loops with length [1]: in my runs 1 loop at strength 0.2, 21 at 7 (`loops.mjs`).
2. **Prove presence with a twin.** Run a second, untouched simulation in the worker and print how much of the network the visitor has changed for good (13% in my trial).
3. **Make the hand light.** The organism avoids light, and the paper drew mountains and sea with it [1]. Where the visitor shines, tubes retreat, and at 4/3 what that changes stays changed.
4. **The revelation, stated small: nobody drew the hierarchy, and the spine is an early accident that stayed.** Let two runs disagree, then bring in the real network and score all three with Tero's measures. Print what comes out, whichever way it falls.
5. **Truth layer first.** Tero's flow model on a jittered mesh (48×48 to 64×64, chosen by measured step time) in a worker with the exact solver. No particle shader as the science.
6. **Draw tubes as tubes.** Radius is the fourth root of conductivity. At one junction show the cube law closing, in- against out-radii cubed.
7. **The 26 studies are flakes.** Drop each at its real place as a new origin; 16 have real trip counts. The body's response is a traffic study in the organism's language. The nine with held figures drop with no number.
8. **v/c is the wall stress of a road.** Vessels grow until stress is even. The 3,204 county segments run from 0.11 (5th percentile) through 0.52 (median) to 1.10 (95th); 266 exceed 1. Those are where a living network would be widening, and where the owner's concurrency work sits. Derived here, an analogy and not a published law: if delay depends on v/c and capacity has a unit cost, the cheapest network has equal v/c on like links. Print the six definitions.
9. **Show where there is no loop.** About 5% of road length is a bridge in the graph sense. In the organism, loops are the price of varied demand [10]: with one demand per origin my runs at 4/3 were pure trees, every tube a bridge; with every pair counted separately loops came back, and 94% of length was no longer a bridge. Let the visitor cut a tube and see which body survives.
10. **Answer "what do I add?" with three true differences.** The organism is handed its food; forecasting where food will be is the model. Its flow has no choices; people choose, and a new road can slow everyone (65 to 80 minutes), while a new tube never hurts (T15, T16). It can forget; we cannot unbuild.
11. **Use real time.** 26 hours in two minutes is ×780. The cell's pulse of 100 to 130 seconds [3] becomes six to eight beats a second: a basis for sound and flicker. Inside a vein the flow is a parabola, up to 1 mm/s, reversing each half period, about one wave across the whole body [2][3].
12. **Ship the proof.** `?selftest` prints T1 to T16; a small readout of F falls as the body grows.
13. **Guard the borders.** At mu = 1 the limit is an optimal-transport problem [4], which is Option B's ground. Use mu = 1 only as the test against Dijkstra, and stay off reachability cones (Option C).

## Sources (all read 2026-12-20)

1. Tero et al., "Rules for Biologically Inspired Adaptive Network Design", *Science* 327:439 (2010). Full text: https://pdodds.w3.uvm.edu/files/papers/others/2010/tero2010a.pdf
2. Tero, Kobayashi, Nakagaki, "A mathematical model for adaptive transport network in path finding by true slime mold", *J. Theor. Biol.* 244:553 (2007). https://eprints.lib.hokudai.ac.jp/repo/huscap/all/28041/JTB244-4.pdf
3. Alim et al., "Random network peristalsis in Physarum polycephalum…", *PNAS* 110:13306 (2013). https://pmc.ncbi.nlm.nih.gov/articles/PMC3746869/
4. Facca, Cardin, Putti, "Towards a stationary Monge-Kantorovich dynamics". https://arxiv.org/abs/1610.06325
5. Bonifaci, Mehlhorn, Varma, "Physarum Can Compute Shortest Paths", *J. Theor. Biol.* 309:121 (2012). https://arxiv.org/abs/1106.0423
6. Straszak, Vishnoi, "IRLS and Slime Mold: Equivalence and Convergence", https://arxiv.org/abs/1601.02712 ; "On a Natural Dynamics for Linear Programming", https://arxiv.org/abs/1511.07020
7. "Murray's law" (cites Murray, *PNAS* 12(3):207-214 and 12(5):299-304, 1926). https://en.wikipedia.org/wiki/Murray%27s_law
8. Bohn, Magnasco, "Structure, Scaling and Phase Transition in the Optimal Transport Network", *PRL* 98:088702 (2007). https://arxiv.org/abs/cond-mat/0607819
9. Banavar et al., "Topology of the Fittest Transportation Network", *PRL* 84:4745 (2000), as proved and restated in [8]. Record: https://infoscience.epfl.ch/record/141497
10. Katifori, Szöllősi, Magnasco, "Damage and fluctuations induce loops in optimal transport networks", *PRL* 104:048704 (2010). https://arxiv.org/abs/0906.0006
11. Corson, "Fluctuations and Redundancy in Optimal Transport Networks", *PRL* 104:048703 (2010). https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.104.048703
12. Akita et al., "Experimental models for Murray's law", *J. Phys. D* 50:024001 (2017), abstract. https://ora.ox.ac.uk/objects/uuid:3cc415fb-97ce-459c-864b-a72c1089217b
13. Hu, Cai, "Adaptation and Optimization of Biological Transport Networks", *PRL* 111:138701 (2013). https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.111.138701
14. Kramar, Alim, "Encoding memory in tube diameter hierarchy of living flow network", *PNAS* (2021). https://pmc.ncbi.nlm.nih.gov/articles/PMC7958412 ; university release https://www.tum.de/en/about-tum/news/press-releases/details/36462 (read as search summaries)
15. Austin, "A slime mold's remembrance of things past", *PNAS* 118(14) (2021). https://pmc.ncbi.nlm.nih.gov/articles/PMC8040657/
16. Burchett et al., "Revealing the Dark Threads of the Cosmic Web", *ApJL* 891:L35 (2020). https://arxiv.org/abs/2003.04393
17. Adamatzky et al., "Are motorways rational from slime mould's point of view?" (2012). https://arxiv.org/abs/1203.2851
18. "Physarum polycephalum". https://en.wikipedia.org/wiki/Physarum_polycephalum ; Reid et al., *PNAS* 109:17490 (2012), https://pmc.ncbi.nlm.nih.gov/articles/PMC3491460/
19. Jenson, "physarum" (2019), after Jones (2010). https://cargocollective.com/sagejenson/physarum
20. "Kirchhoff's theorem", https://en.wikipedia.org/wiki/Kirchhoff%27s_theorem ; "Resistance distance", https://en.wikipedia.org/wiki/Resistance_distance
21. "Dijkstra's algorithm". https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm
22. "Frei Otto", https://en.wikipedia.org/wiki/Frei_Otto ; thread models at the institute, as search summaries of a 2007 IASS paper on branching structures.
23. "On Growth and Form". https://en.wikipedia.org/wiki/On_Growth_and_Form
24. Helbing et al., "Active Walker Model for the Formation of Human and Animal Trail Systems", *Phys. Rev. E* 56:2527 (1997). https://arxiv.org/abs/cond-mat/9806097
25. "Buffalo Trace (road)". https://en.wikipedia.org/wiki/Buffalo_Trace_(road)
26. Yerra, Levinson, "The emergence of hierarchy in transportation networks", *Ann. Reg. Sci.* 39:541 (2005), https://ideas.repec.org/a/spr/anresc/v39y2005i3p541-553.html ; Levinson, Yerra, "Self-Organization of Surface Transportation Networks", *Transp. Sci.* 40:179 (2006), https://ideas.repec.org/a/inm/ortrsc/v40y2006i2p179-188.html
27. "John Glen Wardrop" (cites *Proc. ICE* 1(3):325-362, 1952), https://en.wikipedia.org/wiki/John_Glen_Wardrop ; "Route assignment", https://en.wikipedia.org/wiki/Route_assignment
28. "Braess's paradox", https://en.wikipedia.org/wiki/Braess%27s_paradox ; "Price of anarchy", https://en.wikipedia.org/wiki/Price_of_anarchy
29. "Frank-Wolfe algorithm". https://en.wikipedia.org/wiki/Frank%E2%80%93Wolfe_algorithm
30. Dillavou et al., "Demonstration of Decentralized, Physics-Driven Learning", https://arxiv.org/abs/2108.00275 ; Scellier, Bengio, "Equilibrium Propagation", https://arxiv.org/abs/1602.05179 ; Stern, Murugan, "Learning without neurons in physical systems", https://arxiv.org/abs/2206.05831 ; Navlakha, Barth, Bar-Joseph, "Decreasing-Rate Pruning…", *PLOS Comput. Biol.* (2015), https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1004347
31. Samaniego, Moses, "Cities as Organisms: Allometric Scaling of Urban Road Networks", *J. Transp. Land Use* 1(1) (2008). https://www.jtlu.org/index.php/jtlu/article/view/29
32. Simini et al., "A universal model for mobility and migration patterns", *Nature* 484:96 (2012). https://arxiv.org/abs/1111.0586
33. "Steiner tree problem". https://en.wikipedia.org/wiki/Steiner_tree_problem
34. "List of Ig Nobel Prize winners" (2008 Cognitive Science; 2010 Transportation Planning). https://en.wikipedia.org/wiki/List_of_Ig_Nobel_Prize_winners

**Limits of this note.** The shared web-search allowance ran out twice, so some items rest on abstracts or encyclopedia pages, as marked. Not opened today: the supplement to [1], Otto's book, Karpathy's essay, Beckmann's 1952 paper, Rayleigh's law in a textbook (checked numerically instead, T15). The benchmark foods were random points, not data.
