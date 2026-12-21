# Strand 4: the science and mathematics of the seed (Option B, MASS)

Researcher 4, 20 December 2026. *Measured* numbers come from the scripts in `_scratch/research-04/`: `verify.mjs` (14 self-checks, all pass), `bench.mjs` (CPU), `bench-gpu.html` (WebGL2, via `../tools/shoot.mjs`), `graph.cjs` (road graph). `UNVERIFIED` = no primary or solid secondary source opened (the shared search budget ran out mid-strand; later checks used direct fetches).

## 1. The seed, claim by claim

| Claim | Verdict | Correction or nuance |
|---|---|---|
| 1781, Monge asks for the least work to move earth into a hole (*déblais et remblais*) | True | First presented in 1776 (Bonnefous et al.); the surviving version is in the Académie's volume for 1781, printed 1784, pp. 666–704 (Universalis). Work = mass × distance. |
| That question founded optimal transport | True, but OT has two roots | Kantorovich did not know Monge's paper in 1942 (Kolouri et al.). The second root is freight planning: in 1930 Tolstoi solved a 10 × 68 Soviet rail-cargo problem to optimality (Schrijver). Optimal transport has a transportation-planning parent. |
| Kantorovich developed it in the 1940s | True | 1939: linear programming for a plywood trust. 1942: "On the translocation of masses" (mass may split; duality gives prices). Nobel 1975 with Koopmans, for the theory of optimum allocation of resources. |
| Now central to geometry and machine learning | True if worded with care | Figalli's 2018 Fields Medal citation names optimal transport. Do not say Villani's medal was "for OT" (UNVERIFIED). ML: §5. |
| The doubly-constrained gravity model (Furness balancing; Wilson 1967) is the same computation as Sinkhorn (Cuturi 2013) | **True, line for line** | Same iteration, same fixed point (test T7). Same *objective* (entropy-regularised OT) when friction is exp(−βc). With gamma, power or lookup friction factors, or K-factors, it is still Sinkhorn, but the implied cost is −ln F / β. Cuturi himself calls the regulariser "long known and favored in transportation theory" and cites Erlander & Stewart (1990), *The gravity model in transportation analysis*. |
| "Furness or Fratar" | Say Furness | Furness (1965) is exactly biproportional fitting. "Fratar" (1954) names growth-factor balancing in US practice and Cube; whether Fratar's original formula is identical: UNVERIFIED. |
| Moving one distribution into another is the core of generative models | True of the problem, not of the method | They learn a velocity field carrying noise to data; only some pair them optimally or run the loop itself (§5). |
| Herbert, Florence (Oregon), 1957, dunes burying roads | True in substance | He went to report on a USDA project fixing moving dunes with grasses, and warned his agent that such dunes could bury towns, rivers and highways. The unfinished article was printed in *The Road to Dune* (2005). Keep the novel off the site (the brief bans its names); the dune-and-highway fact stands alone. |
| Lake Wales Ridge: relict dunes, islands when the sea stood higher | Broadly supported | Wikipedia's origin paragraph (the peninsula almost all under water about two million years ago) is flagged as unsourced. Strand 5 should confirm from Florida Geological Survey Special Publication 59. |
| Cars raced on the hard sand of Ormond and Daytona | True | Racing from 1902; Segrave 203.79 mph in 1927; the beach-road course ran 1936–1958. |
| Lines cut into a desert by lifting stones away | True (Nazca) | Made by removing reddish-brown oxide-coated pebbles to show yellow-grey ground, about 500 BC–AD 500. |

## 2. Lineage

1781 Monge. 1930 Tolstoi (rail freight). 1931–32 Schrödinger asks how a cloud of particles most likely got from one observed distribution to another; the answer is entropic OT (Léonard 2014; years UNVERIFIED). 1937 Kruithof: telephone traffic between exchanges, the "double factor method", the first known balancing loop. 1939/1942 Kantorovich. 1940 Deming & Stephan: census tables. 1941 Hitchcock. 1952 Beckmann: a continuous traffic-flow model that is Monge's problem in disguise (Carlier). 1952 Wardrop; 1956 Beckmann, McGuire & Winsten: equilibrium assignment as a convex program. 1955–56 Voorhees: the gravity model. 1964 Sinkhorn. 1965 Furness. 1967 Wilson: the gravity model from entropy. 1967 Bregman proves Sheleikhovskii's balancing method for transportation constraints converges; Lamond & Stewart (1981) show Kruithof's and Furness's methods are special cases. 1973 Evans: β → ∞ gives the transportation LP. 1976/79 Sudakov claims Monge's original problem (gap). 1999 Evans & Gangbo, then Trudinger–Wang, Caffarelli–Feldman–McCann, Ambrosio: existence for Monge's cost. 2000 Benamou & Brenier: OT as least-kinetic-energy flow. 2013 Cuturi. 2021 Diffusion Schrödinger Bridge. 2022–24 flow matching, rectified flow, Stable Diffusion 3.

## 3. The mathematics, exactly

**Trip distribution (Wilson 1967).** *O_i* trips leave zone *i*, *D_j* arrive at *j*, ΣO = ΣD = *T*, cost *c_ij*. The number of ways *T* distinguishable trips can make the table {*T_ij*} is *W* = *T*! / ∏ *T_ij*!. Maximise ln *W* ≈ −Σ *T_ij* ln *T_ij* (Stirling) subject to the row totals, the column totals and a total cost Σ *T_ij c_ij* = *C*. The Lagrange conditions give

*T_ij* = *A_i O_i* · *B_j D_j* · exp(−β *c_ij*), with *A_i* = 1 / Σ_j *B_j D_j* e^(−β*c_ij*) and *B_j* = 1 / Σ_i *A_i O_i* e^(−β*c_ij*).

β is the multiplier on the cost budget: formally an inverse temperature. This is Boltzmann's counting applied to trips.

**Entropy-regularised OT (Cuturi 2013).** Minimise ⟨*C*, *P*⟩ − ε *H*(*P*) over plans with row sums *a* and column sums *b*. The solution is *P* = diag(*u*) *K* diag(*v*), *K* = e^(−*C*/ε); Sinkhorn alternates *u* = *a* ./ (*K v*), *v* = *b* ./ (*K*ᵀ *u*).

**Dictionary:** *a* = *O*, *b* = *D*, ε = 1/β, *u_i* = *A_i O_i*, *v_j* = *B_j D_j*, *K* = the friction matrix. The Furness loop *is* Sinkhorn. So is the US practice of running a production-constrained model and then adjusting attractions (*A′_j* ← *A′_j* · *A_j* / Σ_i *T_ij*): the factor *A′_j* cancels and what remains is Sinkhorn's column step (T7: identical to 6 × 10⁻¹⁴).

Five consequences a specialist can check:
1. For any positive friction matrix *F*, the result is the unique table with the right totals closest to *F* in Kullback–Leibler divergence.
2. The balancing factors are exponentiated Kantorovich prices: *f_i* = ε ln *u_i*, *g_j* = ε ln *v_j*. As ε → 0, *f_i* + *g_j* ≤ *c_ij*, with equality on every pair that carries trips.
3. Every iterate keeps the kernel's cross-ratios *P_ij P_kl* / (*P_il P_kj*) exactly (T6). Balancing changes the totals, never the relative pull between pairs.
4. β = 0 gives the product table *O_i D_j* / *T*: maximum entropy, cost ignored (T3). β → ∞ gives Kantorovich's optimum (Evans 1973; T8).
5. Convergence is linear. Each iteration multiplies the marginal error by σ₂², the squared second singular value of diag(*a*)^−½ *P* diag(*b*)^−½ (Knight 2008; measured 0.2007 in T5). It is never worse than the Birkhoff–Hopf bound tanh²(Δ/4), where Δ is the log of the largest cross-ratio of *K* (0.2136 in T5; Franklin & Lorenz 1989, UNVERIFIED citation).

**The whole algorithm** (JavaScript; the lines that matter):

```js
for (let t = 0; t < iters; t++) {
  for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < m; j++) s += K[i*m+j]*v[j]; u[i] = a[i]/s }  // origins
  for (let j = 0; j < m; j++) { let s = 0; for (let i = 0; i < n; i++) s += K[i*m+j]*u[i]; v[j] = b[j]/s }  // destinations
}  // trips T[i][j] = u[i] * K[i*m+j] * v[j]
```

## 4. The deeper layer

- **Routes never cross.** With cost = distance, if routes *x₁→y₁* and *x₂→y₂* cross at *z*, the triangle inequality gives |*x₁−y₂*| + |*x₂−y₁*| ≤ |*x₁−y₁*| + |*x₂−y₂*|, strictly unless the points are collinear. So an optimal plan can always be uncrossed, and in general position it has no crossings. Monge made the remark himself (Bonnefous, Brenier & Mohayaee 2024). T9: 0 crossings (7 random pairs, all 5,040 plans). With *squared* distance, lines may cross, but grains moving at constant speed never collide: optimality gives ⟨*x_i − x_j*, *y_i − y_j*⟩ ≥ 0, so |*p_i*(*t*) − *p_j*(*t*)|² ≥ (1−*t*)²|*x_i − x_j*|² + *t*²|*y_i − y_j*|² > 0.
- **"Nothing is made, everything is moved" is an equation:** ∂ρ/∂*t* + ∇·(ρ*v*) = 0. It is the constraint in Benamou–Brenier's dynamic OT (minimise ∫∫ ρ|*v*|²), the Exner equation for sand beds (∂η/∂*t* = −(1/ε₀) ∇·*q_s*), the Lighthill–Whitham–Richards traffic model (1955–56, not re-read), and the law that a flow-matching network learns a velocity field for. One equation under dunes, traffic, transport and image generators.
- **Beckmann (1952)** wrote a city's travel as a flux field *y* with div *y* = residents − services and minimised ∫|*y*|; Carlier shows this equals W₁. On a road graph it is min-cost flow: minimise Σ ℓ_e |*f_e*| with node divergence = supply − demand. On a tree, W₁ = Σ_e ℓ_e |μ(below e) − ν(below e)|, one pass.
- **Two of the four steps are transport problems.** Distribution is entropic OT; assignment (Wardrop equilibrium, the Beckmann–McGuire–Winsten program) is congested transport (Carlier, Jimenez & Santambrogio 2008, UNVERIFIED citation). Generation makes the totals; distribution only moves them. "I do not make anything; I move what is already there" is literally true of step two, and only of step two.

## 5. The real link to AI

**The same loop runs inside these systems:**
- Diffusion Schrödinger Bridge (De Bortoli et al., NeurIPS 2021): generates images with an approximation of iterative proportional fitting (Furness's loop) on paths; each half-step trains a network.
- SB-CFM (Tong et al.): pairs noise with data in every minibatch by entropic OT, ε = 2σ².
- DINOv2 (Oquab et al. 2023): 3 Sinkhorn–Knopp iterations per step to balance the teacher's assignments (from SwAV, 2020).
- S-BASE (Clark et al. 2022): Sinkhorn spreads tokens evenly over experts, a doubly-constrained distribution with equal attractions.
- Sinkformers (Sander et al., AISTATS 2022): the first Sinkhorn iteration is exactly softmax. So a softmax attention head has the formula of a production-constrained gravity model, with logits = attractiveness − β·cost.

**The same problem, solved differently:** flow matching (Lipman et al. 2023) builds paths from OT displacement interpolation; rectified flow (Liu et al. 2023) wants straight paths; Stable Diffusion 3 (Esser et al. 2024) trains a rectified flow on *x_t* = (1−*t*)·*x₀* + *t*·noise. That is McCann's interpolation formula, but with a random pairing, not an optimal one. OT-CFM pairs optimally inside each minibatch. Wasserstein GAN (2017) trains on the dual of Monge's cost.

The honest sentence for the site: *the balancing loop I run to send trips between zones is the loop some image generators run to send noise to pictures; a telephone engineer used it in 1937.*

## 6. Computing it live at 60 frames a second on our data

**Data facts (measured).** `cover.js`: 16 road groups, 6,402 polylines, 38,139 vertices, simplified at 12 m (CFRPM v7 2025 base network, 25,976 links merged). As a graph: 31,757 nodes, 31,737 edges, 16,246 km of centre line, 25,175 lane-km (lanes as encoded, 1–4). It is drawing geometry, not a routable network: 860 separate pieces, the largest with 22,614 nodes (71%). `walls`: 3,204 segments carrying only v/c, no volumes or capacities, in six counties with six different v/c definitions. `segments.js`: 841 Orange County segments with names and lanes. Extent about 210 × 226 km. **There are no origins, destinations or trip tables anywhere in `data/`.**

| Job | Method | Cost (measured) |
|---|---|---|
| Trip table and the β dial | dense Sinkhorn on the CPU | 256 zones: 0.18 ms per iteration; 512: 0.58; 1,024: 2.1; 2,048: 8.3. A 6 × 6 county table: microseconds, so a full β sweep fits in a frame. |
| The sand, density to density | log-domain separable Sinkhorn on a grid, WebGL2, R32F targets | GeForce RTX 4060 Laptop (ANGLE D3D11): 512²: 0.08 ms (linear) / 0.13 ms (log) per iteration; 1,024²: 0.22 / 0.38 ms. Four passes per iteration, radius 9. CPU fallback: 128²: 1.25 ms; 256²: 9.9 ms; 512²: 47 ms. |
| Routes that provably never cross (up to ~2,000 marked grains) | small-ε Sinkhorn then rounding, or an auction; then swap any crossing pair | not measured. Each swap strictly lowers the total distance, so it terminates. |
| Network costs | Dijkstra with a binary heap | 4.9 ms per source over the largest piece (22,614 nodes); about 7 ms once snapped (estimate). |
| Many grains | 2¹⁸–2²⁰ instanced points; *x*(*t*) = (1−*t*)*x₀* + *t*·*T*(*x₀*) in the vertex shader | the count is constant by construction. Sorting 2¹⁸ keys (for sliced OT, if used): 28 ms. |

**Grid pipeline.** Each form becomes a density on a 512² grid (about 0.43 km per cell). Log-domain Sinkhorn with ε-scaling (kernel σ from about 16 cells, halved down to 1–2). The entropic map *T*(*x*) = Σ_y *y P*(*x*,*y*) / *a*(*x*) costs two more blurs (of *y·v* and of *v*); it estimates the Brenier map (Pooladian & Niles-Weed). Grains travel straight lines (McCann). When the visitor moves sand, warm-start from the last potentials; 5–20 iterations a frame make convergence visible. For blends of several forms use convolutional barycenters (Solomon et al. 2015, Algorithm 2: two blurs per input per iteration). On a 2-D grid the Gaussian kernel is exactly the heat kernel, so nothing is approximated except by the grid and the kernel's truncation.

**At load:** rasterise the forms (CPU); snap the graph and run Dijkstra only if network costs are used; run GPU Sinkhorn for each scripted transition (4 × 300 iterations × 0.13 ms ≈ 0.16 s on this GPU; allow 5–10× on integrated graphics, unmeasured); sample the grains.

**Pitfalls.**
1. Totals must match exactly. Renormalise after every edit, or the error stalls at the mismatch forever. The hand moves sand; it never adds any.
2. exp(−*C*/ε) underflows for small ε: the naive loop returns NaN at ε = 0.001 (T4); the log-domain loop is fine.
3. Convergence slows as ε → 0 (σ₂² → 1): use ε-scaling and warm starts (Schmitzer).
4. Entropic blur: the plan costs more than W₂² (T11: 401.9 against 400), and maps shrink toward the mean at large ε. End with σ at 1–2 cells.
5. Empty cells make ln 0: floor densities (for example 10⁻⁹ of the mean) or mask them.
6. Float32 sums over 262,144 cells: reduce pairwise (a mip chain), never serially.
7. Synchronous `readPixels` stalls the GPU: read error norms through a pixel-pack buffer with `fenceSync`, a few frames late.
8. `EXT_color_buffer_float` may be missing on some phones: detect it and fall back to the CPU at 64–128² (which devices: UNVERIFIED).
9. The six v/c definitions are not one quantity: never sum or rank across counties.
10. Shortest paths may feed costs but must stay invisible. Spreading trees and isochrones belong to Option C.

## 7. Three facts that make a specialist sit up

1. **Trip distribution is entropic optimal transport, and transport planners knew first.** The gravity model's balancing is Sinkhorn's algorithm; β = 1/ε; the balancing factors are exponentiated Kantorovich prices; Evans proved the β → ∞ limit in 1973, forty years before machine learning adopted the regulariser, and the ML paper says so. Wilson derived it by Boltzmann's counting, so β is an inverse temperature.
2. **The loop has been found at least five times** — telephone traffic (Kruithof 1937), census tables (Deming & Stephan 1940), a Soviet transport method (Sheleikhovskii, proved convergent by Bregman 1967), matrix theory (Sinkhorn 1964), British transport planning (Furness 1965) — and it now runs inside DINOv2, S-BASE expert routing and Schrödinger-bridge image generators. Softmax attention is its first half-step.
3. **Monge's own problem waited more than two centuries for a complete existence proof** (Evans & Gangbo, late 1990s), yet his remark that optimal routes never cross can be checked with a ruler. A transport economist (Beckmann 1952) rewrote the same problem as a traffic-flow field without knowing it was Monge's.

## 8. Claims we must not make

- "People minimise travel" or "the model shows travel is optimal". Observed travel is the finite-β compromise; the minimum is the β → ∞ limit. Excess-commuting studies measure that gap with the transportation LP (Hamilton 1982, White 1988: UNVERIFIED); put none of their numbers on the site.
- "Diffusion models compute optimal transport" or "Stable Diffusion runs Sinkhorn". The diffusion flow map is not the OT map in general (Lavenant & Santambrogio 2022, UNVERIFIED citation); say which generators run the loop, by name.
- "Traffic flows optimally" (Wardrop's equilibrium is not the system optimum); "Sinkhorn or machine learning invented it"; "Kantorovich solved Monge's problem" (he relaxed it); "Fratar = Furness"; "this entropy is heat" (it is combinatorial; the temperature is formal).
- Exact ages for the Lake Wales Ridge; anything about the novel; a Central Florida trip table built from zones or totals we do not have.

## 9. Test cases with known answers (all in `verify.mjs`, all passing)

| Test | Input | Known answer |
|---|---|---|
| T1 | *C* = [[0,1],[1,0]], *a* = *b* = (½,½), ε = 1 | *P₁₁* = 1/(2(1+e⁻¹)) = 0.365529 |
| T2 | same *C*, *a* = (0.6, 0.4), *b* = (½,½), ε = 1 | odds ratio fixed at e²; solve *x*(*x*−0.1) = e²(0.6−*x*)(0.5−*x*): *P* = [[0.4097, 0.1903], [0.0903, 0.3097]] |
| T3 | β = 0 (*K* = 1), *O* = (300, 200), *D* = (100, 400) | [[60, 240], [40, 160]] |
| T4 | *C* = [[8,4,7],[5,2,3],[9,4,8]], uniform | best of 6 plans: 0→0, 1→2, 2→1, cost 15; Sinkhorn at ε = 0.03 gives *P₁₂* = 0.33333, cost 5.000 (= 15/3); naive ε = 0.001 gives NaN, log-domain gives 0.333333 |
| T5 | T2 | error ratio per iteration 0.2007 = σ₂², under the bound 0.2136 |
| T6 | ε = 0.5, any marginals | *P₁₁P₂₂*/(*P₁₂P₂₁*) = e⁴ at every iterate |
| T7 | *F* = [[1,.5,.2],[.4,1,.6],[.1,.3,1]], *P* = (500,300,200), *A* = (200,350,450) | attraction-adjusted gravity model = Sinkhorn; *T₀₀* = 171.909 |
| T8 | T2 with falling ε | cost 0.2805 (ε=1), 0.1049 (0.3), 0.1000 (0.1) = LP optimum [[0.5,0.1],[0,0.4]] |
| T9 | 7 random pairs, cost = distance | exact plan has 0 crossings |
| T10 | δ₀ → uniform on {1,2,3} | W₁ = 2, W₂² = 14/3; W₂ midpoint of N(0,1) and N(4,1) is N(2,1) (a crossfade has variance 5) |
| T11 | 100-cell grid, bump at 20 → bump at 40, σ = 4, ε = 4 | *T*(20) = 40.000; mean displacement 20 |

## 10. Open questions

Unmeasured: integrated-GPU and phone timings. Out of reach in a browser: exact W₁ for more than a few thousand grains, so non-crossing is promised only for marked grains. UNVERIFIED items stay off the site until confirmed.

## What this means for our option

1. **Make the identity the spine.** Show the two inner lines once, labelled twice, "Furness 1965" and "Sinkhorn 1964", and run them on screen (§3, T7). It is the humility test's small code, and it is true.
2. **One instrument: the β dial.** At β = 0 every grain spreads everywhere (the product table, a haze); as β rises, the plan sharpens into Monge's lines. Show the transport cost and the entropy live (Evans 1973, T3, T8). This is the revelation in one gesture: travel sits between chaos and least work.
3. **Fix the grain count and print it** (for example 2²⁰ = 1,048,576). Every form is the same grains; never crossfade, always displace (T10, McCann).
4. **Let the visitor try to make two routes cross.** In distance-cost mode, solve the marked grains exactly and uncross; nobody can produce a crossing in the optimal plan. Monge's 1781 remark becomes something to test by hand (§4, T9).
5. **Draw the convergence.** Plot log₁₀ of the marginal error against iteration: a straight line with slope log₁₀ σ₂² per iteration. A mathematician recognises linear convergence on sight (T5).
6. **Engine:** GPU log-domain separable Sinkhorn at 512², entropic map by two blurs, grains on straight lines, warm starts for the hand, ε-scaling at load (§6: 0.13 ms per iteration). Phone: the county dial, a 128² CPU grid and 2¹⁶ grains; the same mathematics, smaller.
7. **Get one real O-D matrix or do not show a trip table.** A sourced 6 × 6 county-to-county commuting table would let the site fit β live and show where this region sits between random and least work. Without it, the identity stays as shown code plus tests (§6).
8. **Real masses from our data:** 25,175 lane-km of road and 3,204 v/c walls can each be a form the sand takes, shown "as each county reports it" (pitfall 9).
9. **Say the AI link plainly, once, with names:** Diffusion Schrödinger Bridge, DINOv2, S-BASE, Sinkformers. Never "diffusion = OT" (§5, §8).
10. **Put one equation on the ground:** ∂ρ/∂*t* + ∇·(ρ*v*) = 0, the law under dunes, traffic, transport and generators. It is the seed's sentence in mathematics (§4).
11. **Granular truth for the hand:** wet sand pales around a pressing foot because it dilates and draws water in (Reynolds 1885). A real behaviour for the touch.
12. **Write the humble line precisely:** "Trip distribution makes nothing. It moves trips that already exist." True of step two only (§4).

## Sources (all read 20 December 2026)

- Carlier, G., *Optimal Transportation and Economic Applications*, IMA lecture notes, 2010 (Monge, Beckmann 1952, Wardrop 1952, Beckmann–McGuire–Winsten 1956, Brenier 1991, Evans–Gangbo 1999, Benamou–Brenier 2000). https://www.ceremade.dauphine.fr/~carlier/IMA-transport-Lecture-Notes.pdf
- Cuturi, M., "Sinkhorn Distances", NIPS 2013. https://arxiv.org/abs/1306.0895 ; text: https://ar5iv.labs.arxiv.org/html/1306.0895
- Schrijver, A., "On the history of the transportation and maximum flow problems", *Math. Programming* 91 (2002) (summary via search index). https://homepages.cwi.nl/~lex/files/histtrpclean.pdf
- Bregman, L. M., "Proof of the convergence of Sheleikhovskii's method for a problem with transportation constraints", 1967. https://www.mathnet.ru/eng/zvmmf7341
- Lamond, B. & Stewart, N. F., "Bregman's balancing method", *Transportation Research B* 15(4), 1981. https://ideas.repec.org/a/eee/transb/v15y1981i4p239-248.html
- Evans, S. P., "A relationship between the gravity model for trip distribution and the transportation problem in linear programming", *Transportation Research* 7(1), 1973 (record; abstract via search index). https://trid.trb.org/View/120044
- Wilson, A. G., "A statistical theory of spatial distribution models", *Transportation Research* 1, 1967 (bibliographic record). https://www.bohrium.com/paper-details/a-statistical-theory-of-spatial-distribution-models/812449208383569927-14041
- "Iterative proportional fitting". https://en.wikipedia.org/wiki/Iterative_proportional_fitting
- "Trip distribution". https://en.wikipedia.org/wiki/Trip_distribution
- *Fundamentals of Transportation / Destination Choice* (Furness balancing). https://en.wikibooks.org/wiki/Fundamentals_of_Transportation/Destination_Choice
- "Transportation theory (mathematics)" (Tolstoi 1930, Hitchcock 1941, Kantorovich 1942). https://en.wikipedia.org/wiki/Transportation_theory_(mathematics)
- "Leonid Kantorovich". https://en.wikipedia.org/wiki/Leonid_Kantorovich
- IMU, Fields Medals 2018. https://www.mathunion.org/imu-awards/fields-medal/fields-medals-2018
- Kolouri, S. et al., "Transport-based analysis, modeling, and learning from signal and data distributions". https://ar5iv.labs.arxiv.org/html/1609.04767
- Bonnefous, A., Brenier, Y. & Mohayaee, R., "Monge-Ampère gravity, optimal transport theory and their link to the Galileons", 2024. https://ar5iv.labs.arxiv.org/html/2405.15035
- Léonard, C., "A survey of the Schrödinger problem and some of its connections with optimal transport", 2014. https://arxiv.org/abs/1308.0215
- Solomon, J. et al., "Convolutional Wasserstein Distances", SIGGRAPH 2015. https://people.csail.mit.edu/jsolomon/assets/convolutional_w2.compressed.pdf
- Schmitzer, B., "Stabilized Sparse Scaling Algorithms for Entropy Regularized Transport Problems". https://arxiv.org/abs/1610.06519
- Pooladian, A.-A. & Niles-Weed, J., "Entropic estimation of optimal transport maps". https://arxiv.org/abs/2109.12004
- De Bortoli, V. et al., "Diffusion Schrödinger Bridge", NeurIPS 2021. https://arxiv.org/abs/2106.01357
- Tong, A. et al., "Improving and generalizing flow-based generative models with minibatch optimal transport". https://arxiv.org/abs/2302.00482 ; https://ar5iv.labs.arxiv.org/html/2302.00482
- Lipman, Y. et al., "Flow Matching for Generative Modeling". https://arxiv.org/abs/2210.02747
- Liu, X., Gong, C. & Liu, Q., "Flow Straight and Fast". https://arxiv.org/abs/2209.03003
- Esser, P. et al., "Scaling Rectified Flow Transformers for High-Resolution Image Synthesis", 2024. https://arxiv.org/abs/2403.03206
- Oquab, M. et al., "DINOv2". https://ar5iv.labs.arxiv.org/html/2304.07193
- Caron, M. et al., "Unsupervised Learning of Visual Features by Contrasting Cluster Assignments" (SwAV). https://arxiv.org/abs/2006.09882
- Sander, M. E. et al., "Sinkformers". https://ar5iv.labs.arxiv.org/html/2110.11773
- Clark, A. et al., "Unified Scaling Laws for Routed Language Models", 2022. https://ar5iv.labs.arxiv.org/html/2202.01169
- Arjovsky, M. et al., "Wasserstein GAN". https://arxiv.org/abs/1701.07875
- "Dune (novel)", Origins. https://en.wikipedia.org/wiki/Dune_(novel) ; "Oregon Dunes National Recreation Area". https://en.wikipedia.org/wiki/Oregon_Dunes_National_Recreation_Area
- "Lake Wales Ridge". https://en.wikipedia.org/wiki/Lake_Wales_Ridge
- "Daytona Beach Road Course". https://en.wikipedia.org/wiki/Daytona_Beach_Road_Course ; "Ormond Beach, Florida". https://en.wikipedia.org/wiki/Ormond_Beach,_Florida
- "Nazca Lines". https://en.wikipedia.org/wiki/Nazca_Lines
- "Barchan". https://en.wikipedia.org/wiki/Barchan ; "Exner equation". https://en.wikipedia.org/wiki/Exner_equation ; "Dilatancy (granular material)". https://en.wikipedia.org/wiki/Dilatancy_(granular_material)
- Universalis, "Gaspard Monge: bibliographie" (via search index). https://www.universalis.fr/encyclopedie/gaspard-monge/4-bibliographie/
