# Repose

Option B (MASS). The director's final concept, hire 2 of 3, written after the red team (`concepts/red-team.md`), 20 December 2026. It is final: the builder follows it, `PRINCIPLES.md` and `BUILD-PLAN.md` to the letter. **Nothing is built until the owner approves this concept** (`reviews/owner-ruling-1.md`, item 4).

**Keys.**
- R1 to R7: `research/01` to `research/07`. CM, CA, CD: the mathematician's, the architect's and the dramatist's concepts in `concepts/`.
- REV: the gate's review that fired the last director, `reviews/direction-1.md`. RULING: `reviews/owner-ruling-1.md`. FD: the fired director's files in `Delte_This/fired/`. RT: the fired pass's red-team memo, `Delte_This/fired/red-team.md`.
- **RT2**: this pass's red-team memo, `concepts/red-team.md`, with its wounds W1 to W12.
- DF: the fired director's measurements, `_scratch/director-final/`. DG: the first draft of this concept's measurements, `_scratch/director-2/` (on the old places).
- **DF2**: this final pass's measurements and look model, `_scratch/director-final-2/`. `world.cjs` (built by `make.sh` from the preview keeper's validated `build.cjs`, `places-block.cjs` and `part3.cjs`) computes everything on the real network with the new places: the ladders, the move, ten land fields at 1024², the dawn fields, the tiles, DG2 to DG12 again, the meeting, the guess, the shadow shares. Raw output `world-output.txt` and `world.json`; `routes.cjs` (road routes), `homes-h.cjs` (the land at every home), `lipcheck.cjs` (the law at dawn), `skytest2.cjs` (the sky), each with its `-output.txt`. The look model is `look3.html` with cameras in `views3.json`, shot by `shoot3.sh`.
- **F01 to F15, X04, X06, X08**: the final look frames in `concepts/look/final/`, rendered by `look3.html` from the real computation at the exact rests of §3. L01 to L15 in `concepts/look/` are the first draft's frames that RT2 judged; they stay as evidence.

---

## 0. The choice

### 0.1 The three concepts against the seven tests

| Test | Mathematician, *The most probable morning* | Architect, *Cut and Fill* | Dramatist, *Least Work* |
|---|---|---|---|
| 1. Sentence | **Pass.** "A sky made of a morning's trips, each grain as high as its trip is long" (CM §1). | **Weak.** "Ride a single grain in" names an event, not a thing; nothing says why a crater (CA §1). | **Pass.** "You become one grain in a real morning crossing from Seminole into Orange" (CD §1). |
| 2. 5 / 30 / 120 | **Fails at 5 s, strong at 120 s.** Its world was rendered twice and read as a dark ceiling and a beige lump (REV, awe check); its 120 s meeting of loop and chain is real (CM §3). | **Mixed.** The 5 s causeways are the road map at a low oblique (RT W5); the 50 s revelation sits on spokes that are not trips (CA §2). | **Weak at 5 s, strong at 90 s.** A mound crossing a groove is a toy; the hold at the county line is the best single beat in the three (CD §3). |
| 3. Truth | **Strongest.** Two computations that share no code meet live (CM §7.2, §7.3). Its §7.5 holds the deepest fact: the loop's prices never slope more than 1. | **Partial.** The crater's size is a drawing choice (CA §4.1); squared-distance sand and distance spokes are two problems on one screen (CA §7). | **Partial.** "The other way falls to 0" rests on splitting the Census flow by lanes, an assumption (CD §7, item 5). |
| 4. Presence | **Strong.** The visitor lives somewhere, holds, moves jobs (FD §5). | **Strong.** The first drag is kept as a thread of water (CA §5). | **Strong.** Furrows, a grain drafted by lot, a guess (CD §5). |
| 5. Template | **Widest margin.** The third axis is a quantity, but at 1:1 the sky is a cloud at thunderstorm size (REV). | **At risk.** A lagoon of road causeways seen low is a map (RT W5). | **At risk.** The region engraved in sand reads as a road map (FD §0.1). |
| 6. Humility | **Pass.** Twelve lines of code, stated limits (CM §9). | **Pass.** Twelve sentences, two limits (CA §9). | **Pass.** "I can't see those things" (CD §9). |
| 7. Portfolio | **Pass.** The code's inputs are the index (CM §6). | **Pass.** Six acts as islands (CA §6). | **Pass.** Four works within 8 km of the line (CD §6). |
| Own worst risk | The sky reads as weather. Proven true in pictures (REV). | The gathering reads as a particle morph. | The grains read as particles. |

### 0.2 Why the mathematician's, and what changed

I choose the mathematician's concept, because only it has a true thing deep enough to carry the whole experience: trip distribution is entropic optimal transport, a morning is the most probable arrangement of its trips, and two computations that share no code arrive at the same morning (CM §0, §7). The fired director chose it for the same reasons, and the gate agreed (REV, "the right concept").

What failed was its world: a sky of grains 2 to 26 km up is a cloud whatever its colour (REV). So I keep the mathematics and the gestures, and take the step the author named and then killed as a toggle (CM §7.5): **the loop's prices are a dune at the angle of repose.** The morning does not hang in the sky. It is the ground. RT2 judged this core "right and true" and the strongest thing this option has had; this final pass keeps it unchanged and rebuilds everything around it that RT2 wounded.

### 0.3 One step further than the author dared: the land is the price

- **The fact.** With cost equal to road distance, the price of a trip to work from a point x is the soft c-transform of the loop's job potentials: H(x) = −(1/β) ln Σ_j v_j e^(−β d(x, j)), where d(x, j) is the cost from x to place j (a straight walk to a road at one kilometre of price per kilometre, then the road) and v_j are the loop's column factors (CM §7.5; R4 §3, consequence 2). Planners know this sum as a logsum: the expected cost of the best destination when each is valued with chance in it (Ben-Akiva and Lerman 1985).
- **Its law.** From x to a point one kilometre away, every job is at most one kilometre farther, so H changes by at most one kilometre: its slope is at most 1, everywhere, at every β (the triangle inequality inside a soft minimum). CM verified the bound and its approach to 1 (CM A4: largest slopes 0.840, 0.987, 0.9997, 1.0000 at β = 0.3, 1, 3, 10).
- **The sand.** A slope limit is the defining law of a sandpile: dry sand will not rest steeper than its angle of repose, 34° (Wikipedia, "Angle of repose"). L. C. Evans read that rule as the Monge–Kantorovich constraint itself, with added grains rolling down transport rays (R3 P8, source [24]). So I draw one kilometre of price as tan 34° = 0.6745 km of height. The steepest slope the mathematics allows then stands at exactly 34°.
- **What holds the faces at the angle (RT2 W10).** The walk does: away from a road, the price rises one kilometre for each kilometre walked, so 82.8% of the real morning's land and 93.8% of the held land stand within 5% of the limit slope (DF2). The hold does something else: it **breaks the valley into a sea of hollows, one for each place.**
- **The held land, exactly (new in DF2).** Walking is priced like driving and no road is shorter than the straight line, so held, the land is, within the soft minimum, min over places of (|x − c_j| − g_j), with g_j = ln v_j / β: a cone at the limit slope around every place centre, sunk by that place's weight (DF2 `cones`: the held field minus this closed form has median −0.012 km, p99 0.455 km at the crests). Where two cones meet, the crest is a hyperbola whose foci are the two places. This is the geometry of semi-discrete optimal transport with Monge's own cost, the Apollonius diagram (Hartmann and Schuhmacher 2020); here the weights come from the loop on road distances. A specialist who sees "cones over points" is seeing the transport's own picture, not a drawing trick.
- **The result, measured on the real network with the new places (DF2).**
  - At the real morning (β = 0.1 per km) the land falls into one valley around the city: downtown 18.4 km of price below the land's mean, the ring 25–35 km out 9.0 km below, the ring 85–95 km out 0.3 km above.
  - Held (β = 2 per km) the valley breaks into 512 hollows: 499 strict minima on land against 511 centres on land, a median 0.09 km from a centre.
  - No trip anywhere falls farther than it travels: 0 violations among 262,144 trips in each of four states. On the network's own prices, held, the median trip falls 0.998 of its road length and 72% fall at least 95% of it; at the real morning the median trip falls 0.09 of its length.
  - The visitor's held trip, as the land draws it (the straight run down the wall to the floor of its hollow), meets its home's level within max(0.15 km, 3%) at 99.5% of 1,000 random homes, computed from exact prices.
  - After the visitor's move, held, a crater opens where the jobs went: its floor lies 4.3 km from the drop point, downtown stands 39.5 km of price (26.7 km drawn) above it, and the region more than 6 km below the land's median is a disc of equivalent diameter 93 km.
- **Why this is the strangest true version.** It reads as sand because its faces stand at the angle sand stands at. Nothing in it is sculpted: every crest, slip face and hollow is the loop's output, the land changes only when the loop's numbers change, and a mathematician can stop anywhere and check the one inequality that makes it sand.

### 0.4 Grafts (each makes the one idea stronger)

1. **Begin with one** (board mechanism 3; REV "do differently" 4; RT2 W1, W2). The first frame holds one grain, the visitor's; its trip is drawn whole before any second hollow opens; the ground opens under it first.
2. **The hand makes the change of scale** (board mechanism 4; RT2 W2). The visitor rises from their grain by hand until their hollow is one of 512.
3. **The hold**, from the dramatist (CD §3), kept by REV: hold for order, let go for people. Held, the valley breaks into hollows; let go, it slumps.
4. **Recognition at the reversal** (Aristotle, *Poetics* XI; CD principle 4). The hollows the visitor watched open at first light are the held morning; the first hold brings them back.
5. **The guess** (R6 §0; board mechanism 6), restored as REV required and corrected by RT2 W7: one drag, skippable, on a quantity least work fixes.
6. **Cut and fill by the visitor's hand**, from the architect's parti and the seed, kept by REV.
7. **The chamber**, from the architect's crater (CA §4.2): the visitor's own hollow seen from its rim, its walls at 34° because the price cannot be steeper.
8. **The trip stood on end**, from the fired direction (FD §0.5), kept by REV: held, the trip runs straight down the wall, and stood on end at the floor it reaches its home's level exactly; released, it overshoots.
9. **The works as cut and fill in the sand** (CM principle 6; FD §6; RT2 W5): each work's subject drawn in relief, a cut line or a raised plinth, found by light, never labelled.
10. **The check record with the Census numbers** and the portfolio wiring (records cloned from `plain.html`, the person from the first frame, the index as the loop's inputs), kept from FD §6.

### 0.5 Killed

- The sky of grains, the body, the haze and every display constant they needed (FD §4.2).
- The rods and the Lightning Field level plane. The land itself settles pass by pass when the loop answers a move.
- From the first draft (RT2): the east-to-west dawn wave (it broke the law and was canned, W1); the scroll-driven descent and its fixed curve (W2); the farthest-point places (W3); the camera on the hollow's floor (W4); paint-only works and the sun at 10° for works (W5); the guess about homes near the old jobs (W7); beads everywhere near the eye (W8); the gradient sky (W9); the optional *Stand on the rim* beat and its RIM rest (its frame was a featureless ramp, RT2 RT8; DF2's `shots/F-45s.png` could not compose it either); the GRAIN rest and its "work found by light" (the visitor's trip is now shown whole from the TRIP rest, and the works by the index).
- Readouts during holds, the profile instrument on the main path, and code during the land's settling (REV, smaller fault 3).
- From the architect: water, the ride, spokes, islands. From the dramatist: the county-line stage, the gates, the lot draft (the Census numbers stay in the check record).
- A stretched vertical scale (§0.6, the owner's comparison).

### 0.6 The look, solved in pictures (REV "do differently" 1; RT2's verdict)

Every frame is rendered by `_scratch/director-final-2/look3.html` from DF2's fields (1024² over the model box, tiles of 1024² over 24 km around the visitor's default home and 2048² over 8 km around Kennedy Boulevard) at the rests of §3, 1440 × 900. The look model now has the build's look in outline (BUILD-PLAN §2): a computed sky (single scattering with ozone), aerial perspective, sun light coloured by the air, shadow lit by the sky's own colour with warm bounce, works in relief, grains as beads 25 m across. Each frame was judged beside round 1's `../../option-b-opus/shot-desktop.png` and the board's top ten (`../references/BOARD.md`, "The level to reach"), Persepolis and Igloo included. None is a dark ceiling, a smooth blob, fog, a starfield or a map.

| Frame | When (passive visitor) | What a first-time visitor sees | Judged |
|---|---|---|---|
| ![](concepts/look/final/F01-first-light-0.5s.png) F01 | 0.5 s | A plain of rippled sand under a gold horizon, the ripples catching a sun 2.5° high. One cobalt grain in the middle distance. | A real place at first sight, quiet and complete. Nothing like round 1. Not empty: the ripples are the texture of the whole frame (RT2 RT8's flat floor is gone). |
| ![](concepts/look/final/F02-the-first-hollow-2s.png) F02 | 2.0 s | The grain's trip lies drawn across the plain; the plain in front has sunk into one vast round hollow, its far rim catching light, the grain sliding down its wall. | **The never-seen thing**: the ground opening under one grain. At sunrise the hollow's inside is in its own shadow; motion carries the form. |
| ![](concepts/look/final/F03-the-rows-arrive-3.6s.png) F03 | 3.6 s | Hollows have opened around the first; a lit slip face in front, crests marching away. | The land opens outward from the visitor, in the order the computation runs. |
| ![](concepts/look/final/F04-the-land-opens-5.3s.png) F04 | 5.3 s | A sea of dunes to a gold horizon, backlit crests, the grain on a crest with its trip. | The 5 s frame of the owner's comparison (§0.6.1). Stands beside the board's Persepolis frame on its own terms: atmosphere, light, depth. |
| ![](concepts/look/final/F05-the-land-opens-6.6s.png) F05 | 6.6 s | The same sea, farther hollows still opening at the horizon. | |
| ![](concepts/look/final/F06-the-held-sea-8.6-to-12.6s.png) F06 | 8.6 to 12.6 s | The held dune sea; the land where no road reaches has risen beyond it as hazy mountains. | The 12 s frame of the owner's comparison: a passive visitor still stands here at 12 s. |
| ![](concepts/look/final/F07-one-of-512-pull-out-end.png) F07 | 17.6 s | From 50 km and 14 km up: a sea of scalloped hollows, fine where the city is, wide outside it; the grain in its own. | Board mechanism 4: their hollow is one cell of the next thing. The city is visible in the grain of the sand (RT2 W3). |
| ![](concepts/look/final/F08-the-real-morning-high.png) F08 | 22 s | The real morning: the sea has slumped into one valley around the city, colossal slopes on both sides, the visitor's trip a cobalt line up the valley. | A landscape, not a diagram. |
| ![](concepts/look/final/F09-your-trip-stood-on-end.png) F09 | 32 s | The trip by road across the valley, and at its job a cobalt thread standing as tall as the trip is long; a level line from the home. | The trip, alone and whole, measured against the land. |
| ![](concepts/look/final/F10-chamber-held.png) F10 | 47 s, held | From the rim of the visitor's hollow, sun behind: the far wall lit, the floor in its own shadow; the hollow's grains poured into a pale heap on the floor; the visitor's trip runs straight down the wall; stood on end at the floor its tip meets the level from the home. A right triangle drawn in sand. | The revelation's proof, in frame, at the default home (RT2 W4). |
| ![](concepts/look/final/F11-chamber-released.png) F11 | 51 s, released | The same place let go: the hollow has slumped into open slopes, the trip leaves by road. | The reversal in one frame pair. |
| ![](concepts/look/final/F12-chamber-second-home.png) F12 | held | The same rule at a second home 37 km south-south-west (`?home=-14.3,-35.1`): a smaller hollow, the same triangle. | The rule composes any hollow (RT2 W4.6). |
| ![](concepts/look/final/F13-second-hold-crater.png) F13 | 118 s, second hold | From HIGH: the sea of hollows, and across it one colossal cone falling into the crater the move made. | The revelation's image: the work the move made. |
| ![](concepts/look/final/F14-a-work-kennedy.png) F14 | a work opened | Kennedy Boulevard from above: the 3.03-mile corridor as a cut line, 3,509 footprints as low plinths, on folded sand under a 30° sun. | Legible as a street and its buildings (RT2 W5). |
| ![](concepts/look/final/F15-the-return.png) F15 | the return | The moved land in evening light from the south-south-east. | Quiet; acceptable, not great. |

#### 0.6.1 The owner's comparison: true slope against stretched height (RULING item 3)

The ruling asks for both versions at 5 s and at 12 s, judged by what is seen. The alternative I can defend is a stretched height: the land drawn twice as tall, so its faces stand at 53.4°. I rendered it at the same rests:

| | True: one km of price = tan 34° | Stretched × 2 |
|---|---|---|
| 5 s | F04 | ![](concepts/look/final/X04-stretched-x2-5.3s.png) X04 |
| 12 s | F06 | ![](concepts/look/final/X06-stretched-x2-8.6s.png) X06 |
| HIGH, the real morning | F08 | ![](concepts/look/final/X08-stretched-x2-high.png) X08 |

**Decision: true slope.** Stretched, the dunes turn into rock spires: sand cannot stand at 53°, and the eye knows it, so the stretched land stops looking like sand and starts looking like mountains painted sand-coloured. True, it looks like a real desert, and its faces stand at the one angle the whole idea rests on. Nothing is stretched, so no factor has to be printed. The owner sees all six frames.

What the look model does not do, and the build must (BUILD-PLAN §2.6): crests step on the 0.2 km grid away from the tiles; the ripples are a single wavelength; there is no avalanche streak motion; the sky has no cloud; tone mapping is one curve. None of these changes the forms, which come from the data.

---

## 1. The sentence

> **It is a desert made of what a Central Florida morning's trip to work costs from every point, never steeper than dry sand can stand; you hold it and it breaks into a sea of hollows, one for each place, then you move a town's jobs and watch the whole morning fall into the hole you made.**

What a visitor tells a friend: *"The ground was the cost of getting to work. It opened under my own grain at sunrise. When I held it, it broke into hollows and my trip ran straight down into one. When I moved downtown's jobs and held it again, a crater opened ninety kilometres wide."*

What a scientist adds: *"The land is the Kantorovich potential of the planners' gravity model, computed live on the real road network and carried over the ground by a straight walk to the nearest road. It is 1-Lipschitz, so it is literally a sandpile at the angle of repose, as Evans showed. Held cold, it is an Apollonius diagram of the places, and every trip falls its own length."*

---

## 2. The revelation

Three true things, each felt in the ground before it is said.

1. **The cost of a morning is a landscape, and its steepest slope is a law.** Walking one kilometre cannot put any job more than one kilometre farther away, so the price of a trip to work never changes faster than one kilometre per kilometre. That bound is the angle of repose: the land the loop computes behaves exactly like sand (Evans, R3 P8). L2 says it at about 23 s; every frame proves it, the opening included.
2. **The real morning is not the shortest one, and you can see the difference in your own trip.** Held cold, the land breaks into hollows; four in five trips stay in their own place (81.0%, DF2), and each trip runs straight down a wall to its place, falling exactly as far as it goes. Let go, and the land slumps into one valley around the city; trips cross it in every direction, the median one falling 0.09 of its length. The visitor's trip, stood on end, meets their home's level when held and overshoots it when released. What the land does not explain is "everything that matters besides distance", which the model counts as chance (Wilson 1967; L4, L5).
3. **Moving jobs digs a hole the whole morning falls into, and no choice can fill it.** The visitor drags a town's jobs elsewhere. Held again, a crater opens where the jobs went, its walls at 34°, downtown 39.5 km of price above its floor. The shortest possible morning grows from 5.5 to 7.8 km a trip, and that figure is fixed by least work, not by how ties are broken: 7.80, 7.71 and 7.70 km at β = 2, 5 and 10 (DF2, RT2 W7). Held, the morning's work is the sum of how far all its trips fall: Monge's cost of 1781, earth moved times how far (R4 §1; L11, L12).

Then the bridge, felt rather than told (RT2 W11): machine learning runs this same loop and calls the dial its temperature (Cuturi 2013; L13). Strike the loop's column step and the morning becomes attention's own formula: the jobs the visitor moved stop counting, and the land slides back (Sander et al. 2022; L14).

**The exact moments** (desktop, a visitor who acts when invited; §3 gives every timing):
- **1.6 to 2.2 s.** The ground opens under the visitor's grain (F02), with no word on screen.
- **About 36 s.** Inside the visitor's own hollow, held, their trip stood on end meets their home's level (F10).
- **About 40 s.** Released: L4 and L5.
- **About 95 s.** The crater (F13); L11 at release + 7.5 s.

**Why it cannot be unseen.** After this, a map of where jobs are is a map of slopes: every place is downhill from somewhere, and moving jobs tilts the whole country.

**What it does not claim.**
- That the land is Central Florida's measured morning. Homes and jobs follow the roads (L8). The check record compares the model with a Census count and shows how it fails.
- That people choose at random. The model counts what it cannot see as chance (L5).
- That real sand computes anything, or that dunes in nature are transport potentials. The claim is one inequality, shared.
- That 34° is anything but my drawing choice: the mathematics bounds the slope at 1; I draw that bound at sand's angle.
- That anyone plans to move downtown's jobs. The move is the visitor's thought experiment.
- That diffusion models compute optimal transport. Only named methods run this loop (R4 §5, §8).
- That this entropy is heat. The temperature is formal (R4 §8).
- That the held trip's straight run is how anyone drives. On the land a trip may walk where there is no road at the price of driving; held, the cheapest way down is straight.

---

## 3. Second by second

Desktop at 1440 × 900, normal motion. Times are seconds from the first frame for a visitor who acts when invited; in brackets, for one who never touches anything. `BUILD-PLAN.md` §5 holds the state machine. The beat clock waits for the computation (BUILD-PLAN §5.1): every time below assumes it was ready.

**The sun.** One sun, always on today's real path over Orlando: for each altitude in the schedule, the azimuth today's sun has when it stands that high in the morning (`sun.js`, NOAA equations; on 20 December, 117° at sunrise, about 135° at 20°, about 148° at 30°). Altitudes: +2.5° at 0 s rising to +6° by 8.6 s; 12° by the end of the pull-out; 20° by the end of the warming and at HIGH, TRIP, the move and the crater; 16° at the chamber; 30° at WORK; the return sweeps over 6.0 s to today's sunset azimuth (243° on 20 December) at 6°.

**Cameras** (heights are above the land directly below the eye unless marked; bearings are compass degrees; az_s is today's sunrise azimuth; H is the visitor's home, C its own place's centre):

| Rest | Eye | Looks at | Vertical field of view |
|---|---|---|---|
| LOW | C + 4.6 km at bearing az_s + 128° (245° on 20 December), held 0.30 km above the plain's level L0 during B0 whatever the land does below it | the point (H + 2C)/3, 0.9 km below L0 | 55° |
| PULL-OUT | on the ray from the grain: distance s from the LOW eye's distance to 50 km; height above the land below the eye log-interpolated from its height at B1's entry to 14 km as s goes; bearing the LOW eye's bearing from the grain, turned by the hand up to ±60° | the grain | 55° to 50°, with s |
| HIGH | the pull-out's end: the grain + 50 km at the pull-out's bearing, 14 km up | the grain | 50° |
| TRIP | perpendicular to the line from home to job, on the side whose bearing is nearer the sun's azimuth, at distance D = max(0.75 L, 1.6 T) from the midpoint M of home and job (L the straight distance home to job, T the standing thread's drawn height), at height (z_home + z_tip)/2 absolute | M at the same absolute height | 50° |
| CHAMBER | from the held hollow's centre C_h, march along bearing b until the held land stops rising (50 m steps): R is that distance; the eye at C_h + 1.3 R along b, 0.4 R above the land; b = the home's bearing from C_h plus or minus 90°, whichever is nearer the sun's azimuth | (2 C_h + H)/3, 0.25 R above the land | 50° (phone 50°) |
| WORK | the work's centre + 0.15 D at bearing 185°, 0.75 D above the land (about 79° down); D the work's diagonal | the work's centre, on the land | 50° |
| RETURN | downtown + 90 km at bearing 160°, 20 km up | downtown | 45° |

Moves between rests take 3 to 6 s on cubic-bezier(.65, 0, .35, 1) in log-distance, with no roll. The only motion the hand drives is the pull-out (B1) and free look. Under reduced motion every move is a cut with a 250 ms crossfade.

### B0. 0 to 8.6 s: first light (approach)

- **0.0 s, the first frame, within 3 s of navigation.** LOW. A level plain of rippled sand to every horizon under a sunrise sky (F01). The visitor's grain, cobalt, lies on the plain in the middle distance: the home dealt by the UTC minute of arrival (§5). Bottom left, the only number: **262,144 trips to work**, read back from the GPU. Bottom right, the signature: **Parag Gupta, PTP, RSP1** (it opens About) and under it, small, *Senior Transportation Planner/Modeler at Traffic & Mobility Consultants in Orlando, Florida*; then *The same facts, plainly*, *Index*, *Sound: off*, *Pause*, each its own link.
- **0.6 to 1.6 s.** The grain's trip draws itself whole across the plain over 1.0 s: its road route from the home, along the real roads, to its job, which at first light is its own place's centre (the shortest morning the chain starts from).
- **1.6 to 2.2 s. The ground opens under the grain.** The first row of the computation arrives, the visitor's own place's: the land becomes the soft minimum of the plain and that place's price, and over 0.6 s the plain falls into one round hollow whose walls stand at 34°. The grain and its trip sink with the wall (F02).
- **2.6 to 7.5 s. The land opens outward.** The rest of the rows arrive in order of distance from the home, at the pace k(t) = round(512 × ((t − 2.6)/4.9)²) places opened by t. Each arrival digs its place into the plain; between neighbours the sand rises into crests (F03 to F05). The front of new hollows runs out to the horizon. Every frame obeys the law.
- **7.5 to 8.6 s.** With every row in, the loop solves the held morning (β = 2) in about 0.15 s. Over 1.0 s the hollows settle to the loop's depths and the plain's last level lifts: where no road reaches, the land rises far off into hazy mountains (F06).
- **Sound** is off. With sound on: one low swell when the first hollow opens (a booming dune, R3 P18), then a dry granular hiss whose rate follows the number of places opening per second.
- No words besides the corners.

### B1. 8.6 s to 17.6 s at most: the pull-out (threshold)

- **8.6 s.** The line: *"Scroll to rise above your grain."* Keyboard: *"Press ↑ to rise."* Phone: *"Pinch, or drag down, to rise."*
- **The hand changes the scale.** Wheel, vertical drag, pinch or ↑ ↓ move the eye along the PULL-OUT ray, in log-distance; a horizontal drag or ← → turns the bearing around the grain, up to ±60°. Nothing moves unless the hand moves it. The eye rises until the visitor's hollow is one of the 512 in the sea (F07).
- **[12.6 s]** If no input has arrived for 4.0 s, the pull-out completes itself over 5.0 s.
- The line fades when the eye reaches 50 km. The held land does not change during B1.

### B2. The morning warms (passive 17.6 to 27.1 s)

- **Entry.** The loop warms the morning down its ladder: β = 2 → 1 → 0.5 → 0.2 → 0.1 per km, 0.9 s a rung, the land mixing between rungs. The hollows round, merge and sink into one valley around the city. The chain warms with it, so the visitor's grain trades jobs. The sun climbs to 20°.
- **Entry + 0.5 s. L1.** *This land is a price: what a trip to work costs from each point.*
- **Entry + 4.5 s.** β rests at 0.1. The visitor's route redraws over 1.2 s to the job the grain now holds, by road (F08).
- **Entry + 5.0 s. L2.** *It is never steeper than dry sand can stand: a kilometre's walk can't put a job more than a kilometre farther.*

### B3. Your trip (passive 27.1 to 41.5 s)

- **Entry.** The camera flies to TRIP over 4.0 s. During the flight the line: *"Click the land to live somewhere else."* A click on land makes the home nearest the click the visitor's: the grain turns cobalt there and its trip redraws.
- **Entry + 4.0 s.** The trip stands on end: a cobalt thread rises from the job's land to the trip's length drawn at the land's scale (km × 0.6745), over 1.0 s. A cobalt hairline runs level from the home to the thread (F09).
- **Entry + 5.4 s. L3.** *Your trip, stood on end: {34.2} km. From your home to your job the land rises {9.7} km.* When the land falls: *…the land falls {2.1} km.*

### B4. The first hold (chamber; passive 41.5 to 65.5 s)

- **Entry.** The invitation: *"Hold anywhere: the morning if only distance mattered."* Keyboard: *"Hold H, or Space on the world."*
- **The visitor holds** (pointer or touch held 250 ms without moving 6 px; Space while the world has focus; H toggles). [49.5 s: *"Holding it for you."* and a 4.0 s hold.]
  - β climbs from 0.1 to 2 over 3.0 s along the ladder and stays while held. No readouts, no words.
  - The land rises and breaks into the sea of hollows from first light. The camera glides to CHAMBER over 4.0 s, onto the rim of the visitor's own hollow, the sun behind it.
  - The visitor's trip becomes the held trip: from the home straight down the wall to the floor of the hollow the home's land falls to. The grain slides down it in 2.0 s. Then it stands on end at the floor, and its tip meets the level from the home: a right triangle whose long side is the sand (F10).
  - The hollow's grains pour: within 9 km of the eye, every grain whose held job is a place in frame slides from its home straight down to that place's floor and settles in a heap there. The mass is seen once, here.
  - The patter thins to silence once the land has settled.
- **They let go.** β eases back to 0.1 over 2.0 s. The walls slump; the camera holds its height above the land below it, so it sinks with the slump; the heap streams back to the homes and fades as it goes. The trip redraws by road to the job the chain now gives it and stands on end again, overshooting the level (F11). Then 1.0 s of stillness: no motion, no new words, no sound.
- **Release + 3.0 s, L4. + 7.5 s, L5. + 12.0 s, L6.**

### B5. The move, the loop, yours (passive 65.5 to 102 s)

- **Entry.** The camera rises to HIGH over 4.0 s. The invitation: *"Drag a town's jobs somewhere else. The total stays the same."* Keyboard: *"Press M to move the jobs at the centre of the view; arrows set where they go; Enter drops."*
- **The drag.** The visitor presses at A and drags. A cobalt ring of radius 10 km marks the jobs that will move; a cobalt line runs from A to the pointer. On release at B (at least 5 km of ground from A), every job whose place centre lies within 10 km of A moves to the place nearest B. The line becomes *"Moved {16,006} jobs {44} km. The total stays the same."* [76.5 s: the world moves downtown's jobs to the point 40 km at bearing 160° over 1.5 s; *"Moving jobs for you."*]
- **The land answers.** The loop solves the moved morning at β = 0.1, warm-started from the morning before. Passes 1 to 6 take 300 ms each and are drawn; then one pass a frame to a marginal error under 10⁻⁵. The valley's floor slides toward B and A's ground rises: a cut-and-fill wave through the sand. The second hold's ladder is solved behind it.
- **The code, after the land settles.** The code band slides in along the bottom: the sixteen lines of §7.2 with plain-word notes in the margin. 1.0 s later, L7; 4.5 s later, L8, small, under the code.
- **Yours.** The chain re-balances at 16 sweeps a frame. Each time the visitor's grain trades, its route redraws on the land. After its third change (or 12.0 s after L7 with what exists), L9; 4.5 s later, L10. With fewer than two changes, L9 is skipped and L10 comes at L7 + 12.0 s. The code band folds away with L10.

### B6. The guess and the second hold (revelation; passive 102 to 136.5 s)

- **Entry.** *"Before you hold again: how long will the average trip be? Drag up to guess."* A vertical drag anywhere raises a cobalt thread at A, its height the guess in km at the land's scale, its value in km beside it. *Skip* is beside the line. Keyboard: ↑ ↓ set it, Enter confirms. [110.0 s: skipped.]
- **The hold, again.** *"Hold again."* Held: the sea of hollows rises, and across it the crater opens around B, its walls at 34°, downtown high on its wall (F13). The camera stays at HIGH. [116.0 s: a 4.0 s autopilot hold.]
- **Release.** 2.0 s of slumping, 1.0 s of stillness. Then the answer in one line, with two threads standing at A beside the guess, before and after: *"Held, the average trip is {7.8} km now. Before your move, {5.5}. You guessed {7.0}."* (without a guess: the first two sentences).
- **Release + 7.5 s, L11. + 12.0 s, L12.**

### B7. Temperature, softmax, the work (passive 136.5 to 161 s)

- **Entry.** 1.0 s of stillness, then L13. The words *"how much distance matters"* and *"1/β = {10.0} km"* stand beside the count for 6.0 s, the only readout in the arc.
- **Entry + 7.5 s.** The code band returns in compact form; the row step's lines light, with the margin note *"with every total 1, this step is a softmax"*; the column step's lines are marked. The line: *"Strike the column step: press K, or click its lines."* [Entry + 13.5 s: struck for the visitor.]
- **Struck.** The loop runs without its column step (v = 1) at the current β; over 2.0 s the land slides into attention's land, where every place counts as one, however many jobs it holds: the valley slides back toward the city as if the move had never happened. 2.0 s after the strike, L14. 7.0 s after the strike, or on K, the step returns and the land slides back to the moved morning.
- **The step's return + 2.0 s. L15.** The symbols `a`, `b`, `km` and the returned `trips` become links with plain-word labels under the code: *the counts, the costs, the check*. The signature gains *LinkedIn* and *the studies map*. A control joins the others: *Arrive*.

### B8. Free, and the return

- **Free.** The hold works at any time; so does a move (each re-solves the morning and settles the land), a click on land to live somewhere else, and K. The index (W), the code's symbols and clicks on stone open the works (§6). L opens the mathematics. After a move, *Share this morning* appears (§5).
- **The return.** It comes on *Arrive* (A), never forced. The camera rises over 6.0 s to RETURN; the sun sweeps over the same 6.0 s to today's sunset azimuth at 6°; the land stays at the real morning with the visitor's move in it (F15). 1.0 s after the camera rests, L16. Under it, small: the count, unchanged.
- **After.** *Morning again* returns every moved job, sets a new seed, and plays B0 again from the plain. The visitor's mark stays (§5).

---

## 4. The space

### 4.1 What the place is

The world is the regional model's box at 1:1 in plan, 211 by 226 km, in local kilometres around downtown Orlando (−81.379, 28.541): x from −113.1 to 97.6, y from −100.8 to 124.9. Its ground is the morning's price.

| Part | What it is | Measure (DF2) |
|---|---|---|
| **The land** | Sand whose height at each point is H(x), the price of a trip to work from x (§0.3, §7.3), drawn at 0.6745 km of height per km of price. | Real morning: downtown 18.4 km of price below the land's mean (12.4 km drawn). |
| **The hollows** | Held, each place is a cone-shaped hollow around its centre, where the model gathers its jobs, as zone models do. Places are small where homes are dense and large where they are thin, each holding about as many homes (§7.1). | 512 on the desktop, 256 on the phone. Place spacing 2.9 km within 20 km of downtown, 5.2 to 5.6 km beyond 40 km. The default home's hollow: 4.5 km across, its rim 2.15 km of price (1.45 km drawn) above its floor. |
| **The crests** | Where two places' prices are equal. Held, each crest is a hyperbola whose foci are the two places; every crest is a meeting of two faces at 34°. | |
| **The far land** | Where no road reaches, the walk makes the price climb: the land rises far from the roads into mountains of sand, true and expensive. They stand mostly south-west, west, north-west and north of the city, where the model's network is sparse. Rests keep them distant and in haze. | 13.8% of the held land and 17.4% of the real morning's stand more than 8 km of price above the land's mean. |
| **The coast** | The land ends at the Atlantic in a cut face of horizontal strata, down to a still, dark sea at the level of the land's lowest point. | The cut follows `counties.js` (about 200 m); the 47 small holes inside the county mask (gaps between polygons, all under 4 km²) are land. |
| **The roads** | Never drawn. At the real morning the price rises away from every road, so the land carries the network as faint valleys; held, the straight walk to each place hides it. | 25,976 links. |
| **The works** | Cut and fill in the sand at their real places and geometry: corridors and walks as cut lines, footprints and study discs as low plinths, stone-dark (§6). | Kennedy's 3,509 footprints and 3.03-mile corridor (F14); the 26 study discs, one mile across. |
| **The grains** | 262,144 trips. Seen as beads 25 m across only when a hold pours them down into their hollows near the eye; otherwise counted, not drawn. One is the visitor's, in cobalt, always drawn. | The default hollow pours 1,220 grains. |

### 4.2 How the land is drawn

- **Form.** The land field is H at the current β, mixed between the two ladder rungs that bracket it, on a 1024 × 1024 grid over the box (0.21 × 0.22 km), plus a fine 1024 × 1024 tile over 24 km around the current focus (23 m), both from the same formula (BUILD-PLAN §2.3). During B0 the field is the dawn field (§7.3). Nothing else is geometry.
- **Gauge.** Prices have no zero, so after B0 every field is shifted to the same mean height over the land. The mathematics says so once (§9.3).
- **Material.** Pale quartz sand under real light (§4.4). On faces within 5% of the limit slope, grainflow streaks run down the fall line, as on a slip face. On faces gentler than 0.55 of the limit, wind ripples cross the slope, band-limited by distance. View-dependent glints, about one in 30 grain-cells, within 6 km of the eye. These are the material's own texture; they carry no data and never move the surface.
- **The held morning's flow.** Where held trips flow (the walls of hollows that receive them), the grainflow streaks move slowly downhill. Elsewhere they are still.

### 4.3 Scale

The plan is 1:1. The height is the price drawn at tan 34°, true slope, chosen in the owner's comparison (§0.6.1). A hollow 2.15 km of price deep stands 1.45 km tall; the crater stands 26.7 km under downtown; star dunes in nature reach about 500 m (Wikipedia, "Dune"). The land at this scale reads as sand because its faces stand at sand's angle and the air between the eye and the far land is computed for kilometres. At every rest the land runs out of the frame on at least one side. The whole is never held in one glance; it is always counted.

### 4.4 Light

- **One sun** on today's real path (§3). No view looks into it; at LOW it stands about 40° to the right of the view's centre.
- **The sky is computed**: single scattering by air and haze with ozone absorption, for the sun's real altitude (BUILD-PLAN §2.2). At sunrise the horizon burns gold and the zenith stays blue; at 20° the sky is a clean blue with a pale horizon.
- **Sun light** is the sun's colour after its path through the air: orange at 2.5°, warm white at 20°.
- **Shadow is sky-lit**: shadowed sand keeps at least 12% of the sun's luminance in the zenith sky's own colour, blue to violet, with warm bounce from lit sand. Never neutral grey (RT2 W9).
- **Cast shadows** across the whole land from a horizon map with a soft edge.
- **Aerial perspective** from the same scattering, along each view ray.
- No bloom, no halos, no chromatic aberration, no glitch, no lens flare.

### 4.5 Material and colour

| Material | Lit | Shadow |
|---|---|---|
| Sand | linear albedo (0.66, 0.50, 0.33), ±7% low-frequency variation | sky-lit (§4.4) |
| Stone (the works) | linear albedo (0.30, 0.25, 0.20) for plinths, (0.24, 0.21, 0.18) for cut lines | |
| Grains (the pour) | near-white (0.92, 0.90, 0.86), a small specular highlight | |
| Strata at the coast | bands of the sand albedo at 85%, 100% and 92% | |
| Sea | (0.010, 0.022, 0.035) with Fresnel sky reflection | |
| **Accent**, only for what the visitor caused: their grain, route, standing thread and level, the move's ring and line, the guess thread and its answer | cobalt, sRGB #3D8BFF (oklch about 0.66 0.18 255) | self-lit, never shaded |

### 4.6 The camera

The rests are in §3. Between rests the camera moves on cubic-bezier(.65, 0, .35, 1) in the logarithm of the distance to its target, 3 to 6 s, no roll. When no gesture is bound, dragging on the sky turns the view up to ±30° in yaw and ±12° in pitch and springs back when a beat begins; ← and → do the same. During a hold the camera does not move except the CHAMBER glide of B4.

### 4.7 Sound

- Off until chosen; *Sound: off/on* and S toggle it; gain ramps with a 20 ms time constant.
- **The land.** Granular hiss: 4 to 12 ms noise bursts through a band-pass at 900 Hz, at a rate following the land's mean change of height per second (capped at 40 bursts a second), lower when the change is a fall. At dawn the rate follows the places opening per second.
- **The boom.** When the first hollow opens at dawn, and when the crater opens: a sine at 70 Hz with two partials, 1.5 s swell, as avalanching dunes boom (R3 P18).
- **The visitor's grain.** A soft sine, 0.3 s decay, pitched by its trip length: 300 Hz × 2^(km/20).
- **The chamber.** A low-pass closes from 12 kHz to 2.5 kHz as the walls rise.
- **The held morning.** Once the held land has settled: silence.
- No drone, no music, no score.

---

## 5. The visitor's role and the mark

The role turns three times.
1. **One grain.** At first light they are dealt a home and watch the ground open under it.
2. **The one who rises.** By their own hand they rise until their hollow is one of 512, then watch the morning warm and their own trip stand against the land. They may live somewhere else.
3. **The one who holds, then the one who moves.** They cannot place a grain or a dune. They can make distance all that matters, for as long as they hold; and they can move a town's jobs and see the hole it makes in everyone's morning.

**The mark** is kept in `localStorage` only (key `repose.v1`); nothing leaves the browser except a link the visitor chooses to share. It holds the home grain's id and its last five trip lengths, the date of the first visit and the number of visits, every move as (A, B, jobs moved, km), and the last guess with the true value.

On a return visit:
- the home is the same grain, not a new deal;
- L3 gains a tail: *"Last time: {34.2}."*;
- each earlier move is drawn on the land as a faint cobalt line from A to B from the first frame, with one line in the signature's place for 6 s: *"You moved {16,006} jobs here on {20 December}."* The jobs themselves are not moved again until the visitor moves them.

**Share this morning** (board mechanism 7, without a server; RT2 W12.2). After a move, the control copies a link ending `#move=ax,ay,bx,by` (local km, one decimal). Whoever opens it plays the arc unchanged until B5; there, instead of the invitation, that move is applied with the line *"Someone moved {16,006} jobs here and sent you this morning."*

**Never the same twice.** The visitor's home and the chain's seed come from the UTC minute of arrival, so everyone who arrives in the same minute starts from the same morning; the sun stands where today's sun stands. Their trip, guess, moves and marks are their own.

---

## 6. The portfolio in the world

**The idea that places the works** (kept from FD §6). The loop needs three things: the counts (`a`, `b`: homes and jobs), the costs (`km`) and a check that what it moved lands where traffic was counted (`trips`). The owner's work is exactly those three things. The index lives in the code; the works lie in the land where they happened. The visitor's move makes the counts physical: it changes `b`.

**The person from the first frame** (RT2 W6). The signature *Parag Gupta, PTP, RSP1* and the role line *Senior Transportation Planner/Modeler at Traffic & Mobility Consultants in Orlando, Florida* sit bottom right from the first frame; the name opens About. A signature is not speech: the first person waits for L5.

**Every record is plain.html's own sheet** (kept from FD §6).
- At first use the page fetches `plain.html` once and parses it with `DOMParser`.
- Each record is a clone of the matching `section#<id>`, re-styled. The cloning strips `<script>` elements, `[data-mock]` interface animations, `.plate-box` figure-ground plates (the land draws those) and the *"(Sheet 01 / 11)"* counters.
- Every word, number, role, method, software name, figure with its imagery note, and film comes through unchanged. Nothing is retyped, so nothing can be invented.
- Each record ends with *This sheet, plainly* (`plain.html#<id>`).

| Index group (code symbol) | Plain label | Works | In the sand at |
|---|---|---|---|
| `a`, `b` | **the counts**: where homes and jobs are, and how many | CFRPM v8 draft socioeconomic data QA/QC (`#cfrpm-8`); Schofield Road corridor model (`#schofield-rd`); the 26 studies (`#studies`) | the Apopka plate's 167 zones as cut outlines, the 78 flagged ones as low plinths; Schofield's 7.24 km ring as a cut ring, its development areas as plinths and its 1,080 footprints; 26 one-mile discs as low plinths |
| `km` | **the costs**: what travel between places costs | Oviedo sidewalk master plan (`#sidewalk-master-plan`); Transit access checks from GTFS (`#transit`); ShareFlow AI concurrency map (`#shareflow-ai`) | Oviedo's 2,319 walk segments as fine cut lines, the 38 gaps left as sand; the Votran plate at DeLand and the LYNX plate at Oviedo (rings and stops as cuts, one straight cut to the nearest stop: 1.81 mi and 1.99 mi); the 175 of Orange County's 841 segments over v/c 1.0 as cut lines |
| `trips` | **the check**: does the moved traffic land where it was counted? | Kennedy Boulevard widening (`#kennedy-blvd`); NOWOCATS subarea model review (`#nowocats`); the Census comparison | Kennedy's 3.03-mile corridor as a cut line and its 3,509 footprints as plinths (F14); the Apopka plate read again (458 CFRPM v7 zones as fine cut lines) |
| margin of the code | **tools I built to run and read models** | Natural language interface for Visum (`#nli`); ImpactLens (`#impactlens`); ShareFlow AI (also above); the further and earlier tools (`#tools`) | none: these open from the code band, and the camera stays |

**The check record** opens with this, word for word (FD §6; R7 D5), live numbers in braces:
> *In my morning, as many trips cross from Seminole into Orange as cross back: {5,257} each way, of {262,144}. The Census counted 81,056 people going to work from Seminole into Orange each day, and 36,530 the other way (American Community Survey, 2006–2010; my roads are the model's 2025 base). Homes and jobs are not where the roads are. Finding out where they are is the work.*

After a move the two model numbers are recomputed live and the sentence prints *"{a} one way and {b} the other"*.

**The 26 studies.** Each is a one-mile disc, a low plinth of stone, at its real latitude and longitude, with its footprints and segments from `study-plates.js` cut into it. The nine held studies are rims only, a cut ring with nothing inside; their records say *held back, draft* and show no trip figure. Wylder Parkway lies about 30 km south of the box: a cut arrow at the southern edge, its record stating the distance. *26 studies in 8 counties* lists all 26 in plain.html's order (number, name, kind, jurisdiction, date, status). Each row opens a record built from `studies.js` and links to `map.html#<id>`. `map.html` keeps working; its twelve links to `index.html` are re-pointed to `plain.html` (R5 §2.1).

**Tools and films.** The three films (`assets/films/*.mp4`: 98, 68 and 52 s) play inside their records as `<video controls>`, muted until sound is on, with their posters and captions. Their facts come through unchanged, including *"No county review or adoption is on record"* and *concept, mock-up only*.

**How details open and close.**
- A click on stone, a code symbol or an index row opens the record band within 0.5 s and pauses the beat clock. Focus moves to its heading.
- The camera flies to the work's WORK rest behind the open band over 4.0 s, the sun easing to 30° on today's path; the reading never waits for it. At WORK the view looks down within 15° of the land's mean normal over the work, and the work's stone spans at least 35% of the frame's width with at least 80% of it in sunlight (F14).
- Opening another record retargets the camera from where it is; it never flies back first.
- Esc or *Back* closes the band, flies the camera back over 3.0 s, returns focus and resumes the clock.

**For a recruiter in a hurry.** The name and role are on screen from the first frame. The first Tab stop is *The same facts, plainly*; the second is *Index*; the third is the name. *Index* lists everything: the six works, *26 studies in 8 counties*, *Tools and films*, *About*, *The mathematics*, *The studies map* and *The same facts, plainly*. Every record is one click from the index. The contact is two clicks from anywhere.

---

## 7. The computation

### 7.1 Data, prepared at load (all from `data/`; `BUILD-PLAN.md` §3 and §4)

- **Network.** `cover.js` decoded at k = 10⁴: 31,757 nodes, 31,737 edges; chain ends snapped within 20 m; the largest piece holds 31,727 nodes.
- **Places (RT2 W3).** K = 512 on the desktop, 256 on phones, by farthest-point sampling in a metric scaled by density: the density of lane-km of road (what homes are drawn from) on a 256² grid over the box, smoothed by a Gaussian of 4 km, floored at 1% of its peak; each next place is the node of the largest piece that maximises its straight distance to the places so far times the square root of the density there. Place 0 is the node nearest downtown. So places are small where homes are dense and large where they are thin, as zone systems are drawn: zones range from "very large areas in the exurb to as small as city blocks" (Wikipedia, "Traffic analysis zone"). Cells come from one multi-source Dijkstra run.
- **What the places look like (DF2).** Homes per place: median 445 (p10 163, p90 926; FD's farthest-point places ranged 28 to 5,864). By distance from downtown, the median homes per place is 367 (0–20 km), 391 (20–40), 464 (40–70) and 474 (beyond 70); the median spacing between neighbouring centres is 2.9, 4.3, 5.6 and 5.2 km.
- **Homes and jobs.** Each grain's home is a point on a road sampled by length × lanes with seed 20261220; its place is the cell of the nearer end. Jobs `b = a` until the visitor moves them.
- **Costs.** One Dijkstra run per place, distances to every node kept (the phone keeps K = 256). The cost inside a place, c_ii, is 1.36 × the cell's lane-km-weighted mean road distance to its centre (CM §7.1).

### 7.2 From above: the loop, exactly as shown and run

`js/repose/loop.txt` is the single text that is shown, run by the loop Worker, and loaded by the Node tests. Kept from FD §7.2 line for line:

```js
function morning(a, b, km, beta, passes, u, v) {
  const n = a.length, K = km.map(d => Math.exp(-beta * d));
  for (let t = 0; t < passes; t++) {
    for (let i = 0; i < n; i++) {
      let s = 0;
      for (let j = 0; j < n; j++) s += K[i * n + j] * v[j];
      u[i] = a[i] / s;
    }
    for (let j = 0; j < n; j++) {
      let s = 0;
      for (let i = 0; i < n; i++) s += K[i * n + j] * u[i];
      v[j] = b[j] / s;
    }
  }
  return (i, j) => u[i] * K[i * n + j] * v[j];
}
```

- **Sixteen lines.** The words compute the count from this text.
- **The row step and the column step.** Lines 4 to 8 are the row step (each home's trips sum to its homes); lines 9 to 13 are the column step (each place's trips sum to its jobs). Striking the column step (B7) runs the same text with lines 9 to 13 removed and v held at 1: each row is then a softmax over places, the production-constrained gravity model, attention's formula (Sander et al. 2022).
- **Why it is correct.** Furness balancing and Sinkhorn's algorithm, line for line; Wilson's maximum-entropy table is the entropic optimal-transport plan with a = O, b = D, ε = 1/β (R4 §3). Linear convergence by σ₂² per pass (R7 D3).
- **The ladder.** Rungs at β = 0.1, 0.2, 0.5, 1, 2 per km; tolerances (mean absolute row error per grain) 10⁻⁵ for 0.1 and 0.2, 10⁻³ for 0.5 to 2; each rung warm-started from its neighbour. DF2's means: 18.44, 10.90, 6.81, 5.81 and 5.49 km; after the autopilot's move, 19.64 and 7.80 km at β = 0.1 and 2.
- β stops at 2 per km, so `exp` never underflows in Float64.

### 7.3 The land: the price at every point

For each rung, from the loop's v:
1. **At every node** n of the largest piece: Hn(n) = −(1/β) LSE_j (ln v_j − β d(n, c_j)), a log-sum-exp over the places.
2. **Along every edge** (a, b) of length ℓ, at fraction t: min(Hn(a) + tℓ, Hn(b) + (1 − t)ℓ).
3. **Over the ground:** H(x) = min over road points r of (|x − r| + H(r)): a straight walk from x to the best road at one kilometre of price per kilometre, then the drive. Computed on the GPU by a jump flood (BUILD-PLAN §2.3).
4. **The gauge:** subtract the land's mean.

**The dawn's field (RT2 W1).** Before the loop can run, every place's row must exist. So at first light the land is H_t(x) = softmin₂(L0, W_t(x)), where softmin_β(a, b) = −(1/β) ln(e^(−βa) + e^(−βb)), the plain's level L0 = 3.5 km of price, and W_t is the walk (step 3) of the node prices Hn_t(n) = −(1/2) ln Σ over the places whose rows have arrived of e^(−2 d(n, c_j)) (β = 2, v = 1). A soft minimum of a constant and 1-Lipschitz functions is 1-Lipschitz, so every dawn frame obeys the law; adding a row only lowers the land, so the plain only falls. DF2 measured the steepest neighbour slope on land at 0.9987 in every dawn field and 0.9994 in mixes of consecutive fields. The field is not gauged during B0, so the plain stays at L0. When all rows are in and the loop has solved β = 2, the display mixes over 1.0 s to the held field, shifted by the mean over place centres of the difference so that the hollows' floors agree; then the gauge is applied to the land and the camera together, so nothing on screen jumps.

**The places open in the order the computation runs.** The row workers compute the visitor's own place first, then the rest by straight distance from the home. Rows finish in about a second on four workers, faster than an eye can follow, so the land worker opens them on a schedule: the first at 1.6 s, then k(t) = round(512 × ((t − 2.6)/4.9)²). A row that is late holds the schedule. The mathematics band says so.

**Why it is correct.**
- Each term d(x, j) − g_j is 1-Lipschitz in x; a soft minimum of 1-Lipschitz functions is 1-Lipschitz; step 3 is an inf-convolution with the Euclidean cone, which keeps the bound (DF2: 0 trips falling farther than their road length, in four states).
- Held cold, the network's prices tend to the Kantorovich potential: f_i + g_j = c_ij on every pair that carries trips, so every trip falls its length on the road prices (DF2: median 0.998, 72% within 5%). On the land, the held price is min_j(|x − c_j| − g_j) within the soft minimum (§0.3), so the steepest way down from a home is the straight run to its hollow's floor, and it falls exactly its length (DF2: 99.5% within max(0.15 km, 3%) at 1,000 homes, exact prices).
- The sum of all falls, held cold, approaches the plan's total cost: Monge's work.

### 7.4 From below: the grains (kept from FD §7.3)

- **State.** 512 × 512 texels, one grain each, RGBA32F (job, home, flags, pour phase); RGBA16F if 32-bit float targets are missing.
- **One sweep is one full-screen pass.** The CPU draws r uniformly from 1 to N − 1 and a 32-bit sweep seed. Grain g pairs with h = g XOR r. Both compute Δ in one canonical order from the cost texture and the same uniform from a `uint` hash of (min(g, h), seed), top 24 bits; both swap jobs if U < e^(−β·Δ).
- **Why it is correct.** Each pair move is a Metropolis move with a symmetric proposal; the pairs in a sweep are disjoint; any two grains meet; swaps connect every arrangement with the same totals; the tables concentrate on the loop's table (Wilson). No pass creates or deletes a slot: the count cannot change.
- **The start is the shortest morning**: every grain's job is its own place.
- **Rates**: dawn and pull-out 4 sweeps a frame at β = 2; the warming and rest 8 a frame during the ladder, then 8 a second; holds 16 a frame; releases 8 a frame for 2 s; after a move 16 a frame until the profile gap is at most 1.2 × the expected noise.

### 7.5 The move (kept from FD §7.6)

- **Gesture.** Press on land inside the box at A; drag; release at B, at least 5 km of ground from A. A shorter drag does nothing.
- **Rule.** Every job whose place centre lies within 10 km of A, and is not the place Q nearest B, moves to Q. Homes never change. The total of jobs is read back, never computed by hand.
- **Readout.** *Moved {M} jobs {D} km*, D the mean road distance from the moved jobs' places to Q.
- **The autopilot's move.** A = downtown (place 0), B = 40 km at bearing 160°: 16,006 jobs from 34 places, mean 43.9 km (DF2).

### 7.6 What the visitor sees, and where it comes from

| Seen | Source | How |
|---|---|---|
| The count, 262,144 trips to work | GPU state | read back every 30 frames: grains whose job is a valid place; no literal in the source |
| The land | the ladder's v at the bracketing rungs; at dawn the arrived rows | §7.3 |
| The route, released | the road route from the home's own road point to the job's centre (Dijkstra with predecessors) | drawn on the land; its length is printed. No walk is drawn (DF2 found the best-access walk rule walks a median 5.9 km, at its search cap: an artefact) |
| The route, held | the straight run from the home to the centre of the place its held land falls to | the steepest way down the cone |
| The standing thread | the route's length × 0.6745 | rises from the job's land; the level hairline is at the home's land height, both from exact prices (BUILD-PLAN §3.3) |
| The pour | the held place each grain within 9 km of the eye falls to | beads slide on straight lines to the floors |
| The crater | the moved morning's ladder at β = 2 | §7.3 |
| The guess's answer | the held (β = 2) loop's mean trip after and before the move | stats Worker |
| The struck step | the loop with v = 1 | §7.2 |
| Seminole/Orange flows | the loop (check record) | sums over places whose centres lie in each county |

### 7.7 What is assumed, and what this cannot say

The mathematics layer says each in plain words (§9.3).
- There is no trip table in `data/`. Homes and jobs follow lane-km (L8).
- β = 0.1 per km is my choice and is not fitted.
- Jobs are gathered at each place's centre, as zone models gather them at centroids; the hollows are the places. Places are drawn to hold about equal homes.
- A trip from a point may walk straight to a road at one kilometre of price per kilometre, as a centroid connector does. Held, that makes the cheapest way down straight.
- At first light the plain stands in for jobs not yet computed: a level of 3.5 km of price.
- The vertical scale is a drawing choice: one kilometre of price is tan 34° of height.
- This is the distribution step only: no generation, mode choice, assignment or congestion.
- The grains are model trips, not people. The trades are how the chain draws from the model's odds.
- The move is a thought experiment on the model's counts, not a forecast.

### 7.8 Cost per frame (RTX 4060 Laptop, 1440 × 900; the builder measures again)

| Job | Cost per frame |
|---|---|
| Land mesh 1024², displaced in the vertex shader | 0.3 to 2.5 ms (R1 §7) |
| Fine tile 1024² around the focus | 0.3 to 2.5 ms |
| Horizon map for shadows, only on frames where the land or the sun changed | about 1 to 2 ms (estimate) |
| Sky into a 256 × 128 table when the sun moves; aerial perspective from it per pixel | about 0.5 ms (estimate) |
| Sweeps, 16 a frame during holds | about 2 to 4 ms (FD §7.7) |
| Beads in the pour, routes, threads | under 0.3 ms |
| Loop, prices, land fields, Dijkstra | 0 ms on the main thread (Workers; the jump flood about 1.2 ms when a field is made) |
| **Total** | **about 5 to 12 ms of 16.7** |

---

## 8. Art and architecture principles

Nine principles govern the build. `PRINCIPLES.md` gives each one's line, source, effect, embodiment and check.

1. **The law makes the form.** Hooke's hanging chain, Gaudí's model, Chladni's figures, Evans's sandpile.
2. **Every axis is a quantity.** Monge, *Géométrie descriptive*; the Jantar Mantar.
3. **Nothing made, everything moved.** De Maria, *The New York Earth Room*; Desert Breath; Monge's cut and fill.
4. **Order must be held.** Abramović and Ulay, *Rest Energy*; Wilson's most probable table.
5. **The whole beyond one glance, every part resolvable.** Kant, *Critique of Judgement* §26.
6. **The hold builds the chamber.** Chand Baori; the Egyptian temple; the antlion's pit.
7. **The works are cut and filled into the sand.** Chaco's roads; the Nazca lines; Monge's *déblais et remblais*.
8. **Silence is least work.** Burke on privation; Xenakis; booming dunes.
9. **One in the mass.** Ai Weiwei, *Sunflower Seeds*; Stan's Cafe, *Of All the People in All the World*.

---

## 9. The words

### 9.1 The sixteen lines

Exact text. Live values in braces with the default home's examples; every number in braces is computed at run time. Lines fade in over 700 ms and out over 450 ms, opacity only, lower left, 20 px, at most 34 em, always over sky or over land the camera holds still. One line at a time, except the pairs L4–L5, L7–L8 and L9–L10, which stand together while both are fresh.

| # | Beat and time | Line |
|---|---|---|
| L1 | B2, entry + 0.5 s | *This land is a price: what a trip to work costs from each point.* |
| L2 | B2, entry + 5.0 s | *It is never steeper than dry sand can stand: a kilometre's walk can't put a job more than a kilometre farther.* |
| L3 | B3, stand + 1.4 s | *Your trip, stood on end: {34.2} km. From your home to your job the land rises {9.7} km.* When the job's land is lower: *…the land falls {2.1} km.* |
| L4 | B4, release + 3.0 s | *What came back is everything that matters besides distance.* |
| L5 | L4 + 4.5 s | *I can't see those things, so the model counts them as chance.* |
| L6 | L5 + 4.5 s | *Held, your trip ran straight down to its place and fell exactly as far as it went.* |
| L7 | B5, code band + 1.0 s | *{Sixteen} lines balance this from above. The grains find it from below, trading at random.* |
| L8 | L7 + 4.5 s, small, under the code | *I placed homes and jobs where the roads are. I don't have the region's trip table.* |
| L9 | B5, third change (or L7 + 12.0 s with two) | *Yours went {34}, then {12}, then {21} km.* With two values: *Yours went {34}, then {12} km.* With fewer, skipped. |
| L10 | L9 + 4.5 s (or L7 + 12.0 s) | *I can't say where you'll go. I can say what the land will look like.* |
| L11 | B6, release + 7.5 s | *The hole you saw is the work your move made. No choice of jobs can fill it.* |
| L12 | L11 + 4.5 s | *Monge defined this work in 1781: earth moved, times how far.* |
| L13 | B7, entry + 1.0 s | *Machine learning runs this same loop, and calls this dial its temperature.* |
| L14 | B7, strike + 2.0 s | *That step alone is the softmax inside a language model's attention.* |
| L15 | B7, the step's return + 2.0 s | *The math is {sixteen} lines. My work is what they need: the counts, the costs, the check.* |
| L16 | B8, the return + 1.0 s | *No job was made or lost here. They only moved.* |

Support for each line (each names the object it is true of, RT2 W10):
1. The land: H(x) is the soft c-transform of the job potentials, the composite cost of a trip to work from x (§7.3; Ben-Akiva and Lerman 1985).
2. The land: H is 1-Lipschitz (§0.3); drawn at tan 34°, the angle of repose of dry sand.
3. The visitor's released trip: its road length equals the standing thread; the rise or fall is H(job) − H(home) from exact prices.
4. The model: Wilson 1967, the spread beyond least work is the model's dispersion.
5. The model: it counts unobserved factors as chance.
6. The visitor's held trip, on the land: the straight run falls its length (DF2: 99.5% within max(0.15 km, 3%) at 1,000 homes); T-meet checks it live.
7. The loop (§7.2) and the chain (§7.4); the line count from `loop.txt`.
8. R4 §6; R5 §2.4.
9. The stats Worker's log of the visitor grain's trades.
10. R7 D11: one grain's trip moves by about 13 km; the land, a function of the loop alone, does not move while the grains trade.
11. The held plan after the move: its mean trip rises from 5.49 to 7.80 km (DF2), and no feasible plan is cheaper.
12. Monge (1781): the cost of moving earth is each part moved times the distance it travels (R4 §1).
13. Cuturi 2013; softmax temperature (R4 §5).
14. Sander et al. 2022 (R4 §5): with every total 1 and v = 1, the row step is a softmax; the visitor has just seen the land without the column step.
15. The code's line count; R6 §6 sentence 9.
16. The jobs total, read back after every move, equals the count; the move relabels jobs, never creates them.

The first person appears from L5 on. L8 is the one stated limit before the move, in small type.

### 9.2 Interface lines, readouts and labels

- **The pull-out.** *Scroll to rise above your grain.* Keyboard: *Press ↑ to rise.* Phone: *Pinch, or drag down, to rise.*
- **Living elsewhere.** *Click the land to live somewhere else.* (phone: *Tap the land to live somewhere else.*)
- **The first hold.** *Hold anywhere: the morning if only distance mattered.* Keyboard: *Hold H, or Space on the world.* Autopilot: *Holding it for you.*
- **The move.** *Drag a town's jobs somewhere else. The total stays the same.* Keyboard: *Press M to move the jobs at the centre of the view; arrows set where they go; Enter drops.* After: *Moved {16,006} jobs {44} km. The total stays the same.* Autopilot: *Moving jobs for you.* From a shared link: *Someone moved {16,006} jobs here and sent you this morning.* With no job inside the ring: *Nothing to move there.*
- **The guess.** *Before you hold again: how long will the average trip be? Drag up to guess.* With *Skip*. Its answer: *Held, the average trip is {7.8} km now. Before your move, {5.5}. You guessed {7.0}.*
- **The second hold.** *Hold again.*
- **The struck step.** *Strike the column step: press K, or click its lines.*
- **Controls.** *The same facts, plainly*; *Index*; *Sound: off* / *Sound: on*; *Pause* / *Play*; later *Arrive*; after a move *Share this morning*; after the return *Morning again*.
- **The count.** *{262,144} trips to work*, JetBrains Mono, 13 px.
- **The one readout** (JetBrains Mono, 13 px, beside the count, 6 s at L13 only): *how much distance matters  1/β = {10.0} km*.
- **The signature.** From the first frame: *Parag Gupta, PTP, RSP1* and *Senior Transportation Planner/Modeler at Traffic & Mobility Consultants in Orlando, Florida*. From L15: *LinkedIn*; *the studies map*.
- **Place names** for A come from the nearest of the six works or study sites within 10 km (*Eatonville*, *Oviedo*, …), else from the county (*central Orange County*); the autopilot's A is *downtown*.

### 9.3 The mathematics, one key away (L)

A scrolling band in the voice face, MathML in `font-family: math`, live numbers in mono. It keeps FD §9.3 items 2, 3, 5, 6, 7 and 8 in substance, with the rods' sentences replaced by *"After a move the land settles pass by pass; the first six passes are drawn"*, and these items written new:

1. **What runs here.** *A model morning of {262,144} trips among {512} places on the regional model's 25,976 links (CFRPM v7, 2025 base). A trip costs the road distance between the two places' centres; a trip inside its own place costs 1.36 times the place's mean road distance to its centre. Homes and jobs follow lane-kilometres of road; I drew the places so that each holds about as many homes, small where homes are dense. I don't have the region's trip table. β, how much distance matters, is 0.1 per km; I chose it.*
2. **The land.** *The height of every point is H(x) = −(1/β) ln Σ_j v_j e^(−β d(x, j)), the soft c-transform of the loop's job factors, with a straight walk to the nearest road. Planners call the sum a logsum. A kilometre's walk changes every distance by at most a kilometre, so H is 1-Lipschitz: its slope never exceeds 1. I draw one kilometre of price as tan 34° = 0.6745 km of height, so that bound stands at the angle where dry sand comes to rest. L. C. Evans read the sandpile's slope limit as the Monge–Kantorovich constraint itself. Prices have no zero. I keep the land's mean level fixed.* With the live check: *steepest slope on screen {0.9996}* and *trips falling farther than they travel: {0} of {262,144}*.
3. **First light.** *Before every place's costs exist, the land is the price with a stand-in job 3.5 km from everywhere: a plain. Each place's costs dig it as they arrive. They arrive in a second; I let them open in order of distance from your home, at the pace you saw.*
4. **Held.** *As β grows, H tends to Kantorovich's price: f_i + g_j = c_ij on every pair that carries trips, so every trip falls exactly its length. On the land the held price is the distance to a place's centre minus that place's weight: a cone at every place, and where two meet, a crest along a hyperbola. That is the geometry of semi-discrete optimal transport with Monge's own cost. Held, {81}% of trips stay in their own place. On the network's prices the median trip falls {0.998} of its length; on the land your trip runs straight down and falls all of it.* The sum of all falls against the plan's cost.
5. **The struck step.** *Without its column step the loop only makes each home's trips add up: each row is a softmax over places by cost, as in attention. Jobs stop counting, so a move changes nothing.*
6. **From above, from below, the work a move makes, machine learning, older than all of it, what this cannot say**: FD §9.3 items 2, 3, 5, 6, 7 and 8, with the assumptions of §7.7.
7. **Settings.** β, editable. The code, editable: the Worker runs exactly this text, with *Reset*. The seed. The quality tier.
8. **Sources**, each a link.

### 9.4 The voice

Kept from FD §9.4: first person, present tense, plain words, sentences under about 12 words where possible; no adjectives about the owner or the work; every number has a unit and a source one step away; a theorem is never hedged, a model always is; no eyebrows, arrows glued to links, middle dots, numbered markers or single accented words (R2 §6); curly quotes, U+2212, ×, a non-breaking space before units. **Type:** the voice is `"Sitka Text", Charter, "Iowan Old Style", Georgia, serif`; code, the count and the readout are JetBrains Mono 400 copied from `films/nli/assets/fonts/` into `fonts/`; mathematics is MathML in `font-family: math`; `font-synthesis: none`.

---

## 10. Phone, reduced motion, no WebGL, keyboard

**Phone, PHONE-GPU: the same world in three dimensions, lighter.**
- **Computation.** K = 256 places by the same density rule, so the phone shows the same pattern at a coarser grain; N = 65,536 grains in a 256² state. The mathematics says *"A phone carries a smaller morning: {65,536} trips among {256} places."*
- **Drawing.** Pixel ratio at most 1.5. The land field 512², the fine tile 512² over 16 km. The horizon map at 512². The sky table 128 × 64. Pour beads within 5 km.
- **Format.** Every rest is recomposed for a tall frame: LOW and HIGH keep the horizon at 40% of the height, so the land fills the lower part; CHAMBER keeps its rule with a 50° vertical field of view and the eye 10% farther back; TRIP fits home, job and tip to the width.
- **Gestures.** A pinch or a one-finger downward drag is the pull-out. Press and hold (250 ms) holds. A tap on land lives there (B3 onward). During B5 a one-finger drag on the land moves jobs; otherwise it turns the view. The guess is a vertical drag. K's strike is a tap on the code's marked lines.
- **Words** sit in the lower 28% of the screen, which every phone rest composes as land in shadow or sky. Records and the index are full-screen sheets that scroll and close with *Back*.

**Phone without float render targets (PHONE-CPU), and no WebGL2 (FLAT-2D): the section.** Monge's second projection. A vertical section through the land along the line from the visitor's home through downtown to the box's far edge, drawn in a 2D canvas: the land's profile at 1:1 in length and the same 0.6745 in height, filled with sand; the hollows as V-notches at 34°; the sky above. At first light the section is a level line that notches open, place by place, from the home outward. 16,384 grains trade on the CPU (K = 256). The same beats and words: the pull-out widens the section's span by hand; the hold switches the section between the real morning and the held one with a 300 ms crossfade; the move is a horizontal drag along the section; the guess a vertical drag. `plain.html` is the first link on the page. With no JavaScript, `<noscript>` shows one paragraph and the link to `plain.html`.

**Reduced motion** (`prefers-reduced-motion`; a modifier on every route; on the 3D routes it stays in 3D):
- Every camera move is a cut with a 250 ms crossfade; nothing animates longer than 300 ms.
- **First light** is not shown in motion: the plain with the grain and its trip for 1.0 s, then a cut to the first hollow, then after 1.5 s a cut to the held sea (F06).
- **The pull-out** is a cut to HIGH on the first input, or after 4.0 s.
- **The warming** is a cut from the held sea to the real morning.
- **Your trip** is shown already drawn and standing.
- **The holds** switch between two stills, the real morning and the held one, each computed first; the chamber is a cut; the pour is shown as the heap, without motion.
- **The settling after a move** and **the struck step** are two stills each: before and after.
- Every word, record and link is present. *Pause* is always visible.

**Keyboard only.** Keys are matched on `event.code`.
- **Tab order:** *The same facts, plainly* → *Index* → *Parag Gupta, PTP, RSP1* → *Sound* → *Pause* → the world (↑ ↓ rise and descend in B1; ← → look; Enter lives at the view's centre from B3) → the code symbols when present → *The mathematics* → *Share this morning* → *Arrive*.
- **Keys:** H toggles a hold everywhere; Space holds only while the world has focus; ↑ ↓ rise and descend in B1 and set the guess in B6; M starts a move from the view's centre, arrows set the drop 5 km a press, Enter drops, Esc cancels; K strikes and restores the column step; W index; L the mathematics; S sound; P pause; G find my grain (TRIP); A arrive; Esc back; N skip to the next beat.
- **Screen readers.** The canvas is `aria-hidden`. A polite live region narrates each beat in one sentence, for example *"The ground opens under your grain."*, *"Held: the land has broken into hollows, one for each of 512 places; four in five trips stay in their own place; your trip runs straight down 2.0 km and falls 2.0 km."* Focus rings appear at once. Nothing lives only on hover.

---

## 11. The seven tests, and the single biggest risk

1. **Sentence.** *"It is a desert made of what a Central Florida morning's trip to work costs from every point, never steeper than dry sand can stand; you hold it and it breaks into a sea of hollows, one for each place, then you move a town's jobs and watch the whole morning fall into the hole you made."* No "website", "page", "hero" or "section".
2. **5 / 30 / 120.**
   - **At 5 s:** one grain on a plain at sunrise, its trip drawn, the ground opened under it, and hollows spreading to the horizon (F01 to F04).
   - **By 30 s:** they have risen by their own hand until their hollow is one of 512, watched the land warm into one valley, read that it is a price that cannot be steeper than sand, and seen their own trip stood against it (F07 to F09).
   - **By 120 s:** they have held the land, stood on the rim of their own hollow and seen their trip fall exactly its length; let go and read why it came back; moved a town's jobs; guessed; and seen the crater (F13). A passive visitor reaches the crater at about 117 s.
3. **Truth.** The land is computed live from the loop's factors and Dijkstra on the 25,976-link network; its one law (slope ≤ 1) holds in every frame, the opening included, and is checked on screen. The loop and the chain share no code and meet. Every sentence names what it is true of (§9.1). A specialist finds more the longer they look: the Kantorovich limit, Evans's sandpile, the Apollonius crests, the logsum, the convergence ratio beside σ₂², detailed balance, the softmax.
4. **Presence.** Their home, their trip, their hand's rise, both holds, their move, their guess, the struck step, their marks on return, and a morning they can send. The seed is the minute they arrived; the sun is today's.
5. **Template.** No menu bar, headline, buttons beside a picture, sections or map. Beside the round-1 screenshots, F02, F07, F10 and F13 are another kind of thing: a ground that opens, a sea of hollows, a chamber, a crater.
6. **Humility.** Sixteen short lines; the first person from L5. Sixteen lines of code, shown and running. Real numbers. Stated limits: no trip table, β chosen, jobs at centroids, places drawn by density, the plain at first light a stand-in, the vertical scale a choice, the model failing the Census check. The grandeur belongs to the land.
7. **Portfolio.** The name and role from the first frame. The loop's inputs are the index; the works lie cut into the sand where they happened. Every record is plain.html's own sheet. The first two Tab stops reach everything.

**The single biggest risk: the land reads as scenery.** A beautiful desert can be admired without being understood, and then it is a terrain demo. The defences are in the arc, and each can fail a test:
- the land opens under the visitor's own grain, from the computation's own rows, in the first two seconds (A5);
- the visitor rises by hand and finds their hollow is one of 512 (A6);
- L1 and L2 arrive while the land warms, which is their evidence;
- the visitor's trip is stood against the land at about 32 s, and held at about 36 s its tip meets the home's level on screen (A9);
- the land changes only when the loop's numbers change (A7).

**Retire the risk first** (`BUILD-PLAN.md` §11, steps 4 and 5): build B0 to B4 at full craft before anything else, and put the 2 s, 5 s, 17 s and chamber frames in front of three people who know nothing of the project, adding one question about F14 (*"What is this?"*). If they cannot say *"the ground is what getting to work costs, and holding it made my trip run straight down"*, change the order of L1 to L3 and the CHAMBER composition before building B5.

**Lesser risks.**
- **The far land reads as mountains.** It does, and it is true: there is no cheap way to work from where no road reaches. The rests keep it distant and in haze (F06, F07); A30 judges it.
- **The real morning reads as mountains, not dunes** (F08). The arc spends its awe on the opening, the held sea and the chamber; the real morning is the resting state, shown from high.
- **The first hollow is dark inside at sunrise** (F02). It is the sun's truth; its far rim carries the form, and the motion of the fall reads at once. If the three strangers do not see a hole, raise the sun's starting altitude to 6°.
- **The return frame is plain** (F15). The builder renders RETURN before step 10 and the critics judge it.

---

## Sources new to this concept

All others are cited to R1–R7, CM, CA, CD, FD, RT, REV and RT2.

- Wikipedia, "Angle of repose" (read 20 December 2026): table row "Sand (dry) 34°"; antlion traps dug so that "the slope of the walls is effectively at the critical angle of repose for the sand". https://en.wikipedia.org/wiki/Angle_of_repose
- Wikipedia, "Dune" (read 20 December 2026): the slip face; star dunes "up to 500 metres tall" in the Badain Jaran. https://en.wikipedia.org/wiki/Dune
- Wikipedia, "Traffic analysis zone" (read 20 December 2026): zones range "from very large areas in the exurb to as small as city blocks"; "a zone of under 3,000 people is common". https://en.wikipedia.org/wiki/Traffic_analysis_zone
- V. Hartmann and D. Schuhmacher, "Semi-discrete optimal transport: a solution procedure for the unsquared Euclidean distance case", *Mathematical Methods of Operations Research* (2020), arXiv 1706.07650 (abstract read 20 December 2026): for Euclidean cost the optimal partition is an Apollonius diagram, whose cell boundaries in two dimensions are pieces of hyperbolas. https://arxiv.org/abs/1706.07650 ; and D. Bourne, B. Schmitzer and B. Wirth, "Semi-discrete unbalanced optimal transport and quantization" (2018), arXiv 1808.01962: with c(x, y) = |x − y| the generalized Laguerre cells form the Apollonius diagram. https://arxiv.org/abs/1808.01962
- M. Ben-Akiva and S. Lerman, *Discrete Choice Analysis* (MIT Press, 1985), via the chapter abstract cited in the first draft: the accessibility measure is the expected maximum utility, (1/λ) ln Σ exp(λV).
- E. Bruneton, "A qualitative and quantitative evaluation of 8 clear sky models" (2017), for the ozone absorption constants used in the sky (0.650, 1.881, 0.085) × 10⁻³ per km; cited from memory, not re-read today; the builder checks them against the paper before shipping.
- L. C. Evans, "Partial Differential Equations and Monge–Kantorovich Mass Transfer", §11 (via R3 [24]).

---

## Decisions after the red team

Every point of `concepts/red-team.md`, decided. "Accepted" means the documents now say it; a rejection gives its reason in one line.

**W1. The opening (binding).** Accepted, all four fixes and the check.
1. Begin with one: the visitor's grain from the first frame, dealt by the UTC minute; its road trip drawn whole at 0.6 to 1.6 s (F01, F02).
2. Rows outward from the home, each digging its place into the plain as it arrives; the field is a soft minimum of the plain and the arrived places, lawful in every frame. Changed in detail: the plain caps the walked field (softmin(L0, W_t)), not the node prices, because a cap before the walk would draw the road network as valleys at t = 0; L0 = 3.5 km of price. Paced at k(t) = round(512 × ((t − 2.6)/4.9)²) after a first hollow alone, and said in the mathematics band.
3. The loop's depths: the loop needs every row, so it solves at 7.5 s and the depths settle over 1.0 s (not pass by pass during the opening).
4. Update cost accepted as measured: O(nodes) per row, seeds and one jump flood per update, 10 updates a second.
- The check is adopted as A5 and T-dawn. DF2: steepest land slope 0.9987 in every dawn field, 0.9994 in mixes; the 5 s frame shows the ground open around the grain (F04). The chain is timed in a browser on a T2 machine before step 4.

**W2. Begin with one; the hand makes the change of scale (binding).** Accepted.
- The visitor starts at their grain at LOW and rises by hand: wheel, drag, pinch or ↑, the target held on the grain, the bearing free to ±60°. Nothing moves without the hand for 4.0 s; then it completes over 5.0 s.
- *Click the land to live somewhere else* comes after the pull-out (B3).
- Checks adopted: the trip is drawn before the second hollow opens (1.6 s against 2.6 s); during B1's first 4 s the camera changes only with input; at the end the grain and at least 200 hollows are in frame (F07).

**W3. The dune sea was the sampling (binding).** Fix accepted; its numeric check revised.
- Places by farthest-point sampling scaled by the square root of the road lane-km density, so each holds about as many homes (§7.1). DG2 to DG12 and DF3 re-run on them in DF2; every number in these documents is DF2's.
- The zoning practice is sourced (Wikipedia, "Traffic analysis zone").
- *"Held, nearly everyone works in their own place"*: accepted with the new number, *"four in five"* (81.0%), in the live region and the mathematics band. L6 is needed for W10.
- **Rejected: "the spacing beyond 70 km at least 2.0 times the spacing within 20 km".** With equal homes per place DF2 measures 1.79, because the outer ring holds towns and the box's edge. The check becomes T-places:
  - homes per place by ring within ±35% of the overall median (DF2: 367 to 474 against 445);
  - the core spacing at most 0.6 times the spacing beyond 40 km (DF2: 2.9 against 5.2 to 5.6).
- The held minima still sit on the centres (median 0.09 km).
- Judged beside L04 and L09: in F07 the city is visible in the grain of the sand.

**W4. The chamber (binding).** Accepted, all six fixes.
1. The eye stands on the hollow's rim, chosen by rule: 90° from the home's bearing, on the side nearer the sun. Lens 50°, on the phone too.
2. The pour is drawn: beads 25 m across, settling in a heap on the floor.
3. The thread's foot, its tip, the home and the level all sit in frame with a 60 px margin.
4. P6 check 2 is replaced by a legibility check: the lit far wall covers at least 30% of the frame, and the four points are in frame.
5. T-meet is adopted, measured on exact prices: 99.5% within max(0.15 km, 3%), so the words say "exactly".
6. Rendered at the default home (F10) and at a second home (F12). The second home was chosen as RT2's p10 by fall over length; on exact prices its fall over length is 1.000, so it shows the same meeting at another scale.

**W5. The works (binding).** Fixes 1 and 3 accepted. Fix 2 accepted with a different sun.
1. Relief: plinths and cut lines in the shading, with a stone albedo, so the works read by their edges' light and shade and under any sun.
2. Face-on: the WORK view looks down within 15° of the land's mean normal over the work (F14).
3. Each work's subject drawn: Kennedy's corridor as a cut line beside its footprints; Oviedo's walks as cut lines; Schofield's ring as a cut ring; the studies as plinths.
- **Rejected: the sun at 14° or lower at WORK.** At 12° the land's own folds cast shadow over about half of Kennedy's stone (DF2 frames `shots/B-65s.png`, `B-70s.png`; at 28° in `E-60s.png`, `E-65s.png` most of it is lit), which fails RT2's own "80% sunlit" check. WORK's sun is 30° on today's path.
- Checks adopted as A22: stone across at least 35% of the frame's width, at least 80% of it sunlit, view within 15°. The three-stranger test adds *"What is this?"* about F14.

**W6. The person (binding).** Accepted. The role line sits under the name from the first frame; *LinkedIn* and *the studies map* join at L15.

**W7. The guess (binding: truth).** Accepted.
- The visitor guesses the held average trip after their move, shown as threads at A.
- DF2: 7.80, 7.71 and 7.70 km at β = 2, 5 and 10, a spread of 1.27% (under 2%).
- The old question (23.9 km) is gone.

**W8. The mass (strongly advised).** Accepted, all five.
1. Beads are 25 m across, near-white, at least 2 px within 9 km.
2. Judged: beads back at their homes line the roads and read as a road map (DF2 frame `shots/P-30s.png`), so beads appear only in the pour and fade on the way home.
3. P3's evidence is now the count, the jobs total after every move, and the pour's count; the volume checks are gone.
4. The gauge is said once: *"Prices have no zero. I keep the land's mean level fixed."*
5. L16 is now about jobs: *"No job was made or lost here. They only moved."*

**W9. The look; the owner's ruling (strongly advised).** Accepted.
1. Sun 20° at HIGH, TRIP, the move and the crater, and 16° at the chamber. At 20° DF2 measures 38% of the held land in shadow (49% at 14°). Only the dawn is low. WORK's sun is 30° (W5).
2. Shadow is lit by the sky's own colour plus warm bounce, at least 12% of the sun's luminance.
3. The sky is computed: single scattering with ozone (DF2 `skytest2`: zenith blue at every altitude).
4. The ruling's comparison is rendered at 5 s, 12 s and HIGH (X04, X06, X08 against F04, F06, F08). Decision: true slope (§0.6.1). The look model serves as the preview the owner asked for.
5. A30 is judged beside Persepolis and Igloo as well as round 1.

**W10. The words' truth (strongly advised).** Accepted.
- The sentence now says the hold breaks the valley into a sea of hollows; §0.3 says the walk holds the faces at the angle.
- §4.1 no longer says the roads are the valleys' floors.
- L6 is about the visitor's held trip, which falls exactly its length on the land.
- Each line's support names what it is true of (§9.1).

**W11. Dead air (advised).** Accepted.
1. L1 comes during the warming.
2. B7's bridge is felt: one key strikes the column step and the land slides back, and the same key restores it; L14 follows the strike.
3. L9 is skipped with fewer than two changes.
- Each remaining still stretch with only text is 6 s or less (A30's filmstrip).

**W12. Smaller faults (advised).** Accepted, all four.
1. The count has its unit: *262,144 trips to work*.
2. *Share this morning*: a move travels in the URL hash.
3. A31: the p99 frame time stays at or under 20 ms through the opening, the settling and both holds.
4. The CHAMBER lens is 50°.

**Found in this pass, not in RT2.**
- **The trip's walk was false.** *"Often no walk at all"* was untrue: under the best-access rule 99% of real-morning trips walk over 1 km, and the median walk of 5.9 km sits at the search cap. The released trip is now drawn by road from the home's own road point; the held trip is the straight run down the cone.
- **The far land.** Where no road reaches, the land climbs to 30 to 50 km of price. It is kept true, not capped. The rests keep it in haze, and §11 names the risk.
- **The RIM rest and *Stand on the rim* are killed.** It was the weakest frame twice (L12; DF2's `shots/F-45s.png`).
- **Holes in the county mask** (47 gaps between county polygons, all under 4 km²) are land. They had drawn shafts to the sea.
