# Repose

Option B (MASS). The director's concept, hire 2 of 3, 20 December 2026. It replaces the fired direction (`reviews/direction-1.md`; the fired files are in `Delte_This/fired/`). The red team attacks this file, `PRINCIPLES.md` and `BUILD-PLAN.md` next; after that the director decides every point and the documents become final.

**Keys.**
- R1 to R7: `research/01` to `research/07`. CM, CA, CD: the mathematician's, the architect's and the dramatist's concepts in `concepts/`.
- REV: the gate's review that fired the last director, `reviews/direction-1.md`. FD: the fired director's `CONCEPT.md`, now `Delte_This/fired/CONCEPT.md`. RT: the fired pass's red-team memo, `Delte_This/fired/red-team.md`. DF: the fired director's measurements in `_scratch/director-final/` (kept, as REV asked).
- **DG**: this pass's measurements, `_scratch/director-2/`. Scripts: `dune.cjs` (the land on the real network, four states and their variants), `dg.cjs` (trips against the land, the valley, the crater, timings), `dg7.cjs` (the ladder after a move), `dg8.cjs` (the opening's computation), `tile.cjs` (the fine land around one home, its trips, one work), `prof.cjs` (transects), `dg9.cjs` to `dg12.cjs` (trips against the visible land, the roads' detours, colder holds). Raw output: `dune-output.txt`, `dg-output.txt`, `dg7-output.txt` to `dg12-output.txt`. The look model: `look.html` and `look2.html` (raw WebGL2), cameras in `views.json` and `views2.json`, the shooting script `shootviews.sh`. Every script copies the fired graph, places, homes and costs line for line (the real CFRPM v7 network, K = 512 places, N = 262,144 grains, homes by length × lanes with seed 20261220), so DG numbers compare with R7, RT and DF.
- **L01 to L15**: the look frames in `concepts/look/`, rendered by `look2.html` from the real computation at the exact rests of §3 and §4. They are a look model, not the build (§0.6 lists what the build must do better).

---

## 0. The choice

### 0.1 The three concepts against the seven tests

| Test | Mathematician, *The most probable morning* | Architect, *Cut and Fill* | Dramatist, *Least Work* |
|---|---|---|---|
| 1. Sentence | **Pass.** "A sky made of a morning's trips, each grain as high as its trip is long" (CM §1). | **Weak.** "Ride a single grain in" names an event, not a thing; nothing says why a crater (CA §1). | **Pass.** "You become one grain in a real morning crossing from Seminole into Orange" (CD §1). |
| 2. 5 / 30 / 120 | **Fails at 5 s, strong at 120 s.** Its world was rendered twice and read as a dark ceiling and a beige lump (REV, awe check); its 120 s meeting of loop and chain is real (CM §3). | **Mixed.** The 5 s causeways are the road map at a low oblique (RT W5); the 50 s revelation sits on spokes that are not trips (CA §2). | **Weak at 5 s, strong at 90 s.** A mound crossing a groove is a toy; the hold at the county line is the best single beat in the three (CD §3). |
| 3. Truth | **Strongest.** Two computations that share no code meet live; the convergence rate is printed beside σ₂² (CM §7.2, §7.3). Its own §7.5 holds the deepest fact: the loop's prices never slope more than 1. | **Partial.** The crater's size is a drawing choice (CA §4.1); squared-distance sand and distance spokes are two problems on one screen (CA §7). | **Partial.** "The other way falls to 0" rests on splitting the Census flow by lanes, an assumption (CD §7, item 5). |
| 4. Presence | **Strong.** The visitor lives somewhere, holds, moves jobs (FD §5). | **Strong.** The first drag is kept as a thread of water (CA §5). | **Strong.** Furrows, a grain drafted by lot, a guess (CD §5). |
| 5. Template | **Widest margin.** The third axis is a quantity, but at 1:1 the sky is a cloud at thunderstorm size (REV). | **At risk.** A lagoon of road causeways seen low is a map (RT W5). | **At risk.** The region engraved in sand reads as a road map (FD §0.1). |
| 6. Humility | **Pass.** Twelve lines of code, stated limits (CM §9). | **Pass.** Twelve sentences, two limits (CA §9). | **Pass.** "I can't see those things" (CD §9). |
| 7. Portfolio | **Pass.** The code's inputs are the index (CM §6). | **Pass.** Six acts as islands (CA §6). | **Pass.** Four works within 8 km of the line (CD §6). |
| Own worst risk | The sky reads as weather. Proven true in pictures (REV). | The gathering reads as a particle morph. | The grains read as particles. |

### 0.2 Why the mathematician's, and what changes

I choose the mathematician's concept, because only it has a true thing deep enough to carry the whole experience: trip distribution is entropic optimal transport, a morning is the most probable arrangement of its trips, and two computations that share no code arrive at the same morning (CM §0, §7). The fired director chose it for the same reasons, and the gate agreed (REV, "the right concept").

What failed was its world. A sky of 262,144 grains at their trip lengths, 2 to 26 km up, is a cloud whatever its colour (REV, "why this belongs to the direction"). So I keep the mathematics and the gestures, and I take the step the author himself named and then killed as a toggle (CM §7.5): **the loop's prices are a dune at the angle of repose.** The morning does not hang in the sky. It is the ground.

### 0.3 One step further than the author dared: the land is the price

- **The fact.** With cost equal to road distance, the price of a trip to work from any point x is the soft c-transform of the loop's job potentials: H(x) = −(1/β) ln Σ_j v_j e^(−β d(x, j)), where d(x, j) is the distance from x to place j (a straight walk to the best road, then by road) and v_j are the loop's column factors (CM §7.5; R4 §3, consequence 2). Planners know this sum as a logsum: the expected cost of the best destination when each is valued with chance in it (Ben-Akiva and Lerman 1985; sources at the end).
- **Its law.** H can never change faster than the distance walked: from x to a point one kilometre away, every job is at most one kilometre farther, so H rises at most one kilometre (the triangle inequality, inside a soft minimum). The slope of the price is at most 1, everywhere, at every β. CM verified the bound and its approach to 1 (CM A4: largest slopes 0.840, 0.987, 0.9997, 1.0000 at β = 0.3, 1, 3, 10).
- **The sand.** A slope limit is the defining law of a sandpile: dry sand will not rest steeper than its angle of repose, 34° (Wikipedia, "Angle of repose", table). L. C. Evans read that rule as the Monge–Kantorovich constraint itself, with added grains rolling down transport rays (R3 P8, source [24]). So I draw one kilometre of price as tan 34° = 0.6745 km of height. The steepest slope the mathematics allows then stands at exactly 34°.
- **The result, measured on the real network (DG, `dune.cjs`).**
  - At the real morning (β = 0.1 per km) the land falls into one valley around the city: downtown lies 18.5 km of price below the land's mean, the ring 25–35 km out 9.4 km below, the ring 85–95 km out 0.4 km above (DG3).
  - Held cold (β = 2 per km) the valley fills and the land breaks into a level sea of hollows, one per place, each a cone whose walls stand at exactly 34°: the core within 50 km of downtown spans only 4.2 km of price from p10 to p90 (DG3), and 92.8% of the land stands within 5% of the limit slope (`dune.cjs`).
  - No trip anywhere falls farther than it travels: 0 violations among 262,144 trips in each of four states (DG2). On the road network's own prices, held cold, the median trip falls 1.00 of its length and 84% fall at least 95% of it; at the real morning the median trip falls 0.09 of its length (DG2).
  - **The roads' detours, measured (DG9).** Road distance is never shorter than the straight line, so the network's prices can be steeper than 1 over the ground. The land is therefore the price of a trip that may walk straight to its best road at one kilometre of price per kilometre, then drive; it is exactly 1-Lipschitz. A trip that keeps to its own road can cost more than the sand around it: held, at the median home by 1.3 km of price (p90 4.9 km); at the real morning by 0.1 km (p90 1.7 km). A held trip from any point to the place its land falls to, walking then driving, falls a median 0.96 of its length on the look model's 0.2 km grid (p10 0.88; DG12); the rest is the grid's resolution.
  - After the visitor's move, held cold, a crater opens where the jobs went: its floor lies 3.9 km from the drop point, downtown stands 43.8 km of price (29.6 km drawn) above the floor, and the region more than 6 km below the land's median is a disc of equivalent diameter 116 km (DG4).
- **Why this is the strangest true version.** It reads as sand because it obeys the law sand obeys. Nothing in it is sculpted. Every crest, slip face and hollow is the loop's output, the land moves only when the loop's numbers move, and a mathematician can stop anywhere and check the one inequality that makes it sand.

### 0.4 Grafts (each makes the one idea stronger)

1. **The hold**, from the dramatist (CD §3, principle 5), kept by REV: hold for order, let go for people. Here it is felt in the ground: held, the land stands up into dunes; let go, it slumps into the valley.
2. **Recognition at the reversal**, from the dramatist (Aristotle, *Poetics* XI; CD principle 4). The dune sea the visitor sees at first light is the held morning. The first hold brings it back.
3. **The guess**, from the dramatist (CD §9, interface lines; R6 §0; board mechanism 6), restored as REV required: one drag, skippable, before the second hold.
4. **Cut and fill by the visitor's hand**, from the architect's parti and the seed, kept by REV: the visitor moves a town's jobs; the second hold shows the hole the whole morning falls into.
5. **The chamber inside a hollow**, from the architect's crater (CA §4.2), now true: the walls are computed, and they stand at 34° because the price cannot be steeper.
6. **The trip stood on end**, from the fired direction (FD §0.5), kept by REV and given a new job: it is now the proof that the land is the trips. Stood on end at its job, a held trip reaches its home's level; released, it overshoots it.
7. **Works found by raking light**, from the mathematician and the fired direction (CM principle 6; FD §6), now legible: each work is dark stone uncovered in pale sand, at its real place and real geometry (L14).
8. **The check record with the Census numbers**, word for word, and the portfolio wiring (records cloned from `plain.html`, the name from the first frame, the index as the loop's inputs), all kept from FD §6 as REV required.

### 0.5 Killed

- The sky of grains, the body, the haze, the hall under the body, and every display constant they needed (FD §4.2). The morning is the ground.
- The rods and the Lightning Field level plane. The land itself settles pass by pass when the loop answers a move, and that settling is the cut-and-fill wave the rods only pointed at.
- Readouts during holds, the profile instrument on the main path, and the code during the land's settling (REV, smaller fault 3; "keep the felt moments quiet").
- From the architect: water, the ride, spokes, islands. From the dramatist: the county-line stage, the gates, the lot draft (the Census numbers stay in the check record).
- The evening inversion of the land that I tried in the look model (`_scratch/director-2/hf-*_eve.f32`). With homes equal to jobs the evening's prices are the morning's, so an inverted land would be a picture, not a computation.

### 0.6 The look, solved in pictures first (REV, "do differently" 1)

Every frame below is rendered from the real computation (DG fields at 1024² over the model box, a 1024² tile over 24 km around the visitor's default home) by `_scratch/director-2/look2.html`, at the rests of §3 and §4, 1440 × 900 unless marked. Judged beside round 1 (`../../option-b-opus/shot-desktop.png`) and the board's frames (`../references/shots/`): none is a dark ceiling, a smooth blob, fog, a starfield or a map.

| Frame | When | What a first-time visitor sees | Judged |
|---|---|---|---|
| ![](concepts/look/01-first-light-0.5s.png) L01 | 0.5 s | A level plain of rippled sand to every horizon, under a sky warming toward the sunrise on the right. One number. | Privation: vacuity, darkness, silence (Burke, R6 §1.4). The ripples say *sand* at once. Nothing like round 1. |
| ![](concepts/look/02-plain-2s.png) L02 | 2 s | The sun's rim clears the horizon. The plain is lit at a graze. | Still the plain. The waiting is deliberate; it lasts 1.5 s. |
| ![](concepts/look/03-the-plain-opens-5s.png) L03 | 5 s | Beyond about 17 km the plain has fallen in: a broken edge of hollows and crests runs across the whole view, and it is coming closer. | **The never-seen thing**: a desert opening itself, place by place, behind the light. |
| ![](concepts/look/04-cold-dune-sea-6.5s.png) L04 | 6.5 s | A sea of dunes to the horizon, lit crests, slip faces in blue shadow. | Awe at first sight: vastness, light, scale, silence. Stands beside the board's Persepolis and Igloo frames on its own terms. |
| ![](concepts/look/05-the-morning-12s.png) L05 | 12 s | From high in the south-west: the land has sunk into one great valley; colossal sand slopes rise to the rim; the city lies in the valley's shadow. | A landscape, not a diagram. It must never be shown from straight above. |
| ![](concepts/look/06-your-trip-30s.png) L06 | 30 s | The visitor's trip, a cobalt thread, runs from their grain across the sand to their job. Dark-stone footprints of a work lie on the slope at left. | Board mechanism 3: one trip, whole, alone, before anything else is asked. |
| ![](concepts/look/07-chamber-held.png) L07 | about 45 s, held | Inside a hollow: walls of sand rise on every side, lit along the rim; the sky is a disc; the visitor's trip runs straight down the wall to the floor where the camera stands. | The chamber, made by the visitor's own hold. |
| ![](concepts/look/08-chamber-released.png) L08 | about 50 s, released | The same eye after release: the walls have fallen away; open sand mountains; the trip runs off across them. | The reversal is legible in one frame pair. |
| ![](concepts/look/09-first-hold-high.png) L09 | first hold, high | The held land from high: a level sea of hollows to the horizon. | The recognition: it is the dawn's dune sea (L04). |
| ![](concepts/look/10-after-the-move.png) L10 | after the move | The real morning after downtown's jobs moved 40 km south-south-east: the valley has slid, a long smooth slope falls toward the drop. | The move is visible without words. |
| ![](concepts/look/11-second-hold-crater.png) L11 | second hold, high | The level sea of hollows again, and across it a colossal smooth wall falling into a crater. | The revelation's image: the work the move made. |
| ![](concepts/look/12-second-hold-rim.png) L12 | second hold, from downtown's rim | Standing where downtown's homes stand, looking down a slope of sand that runs 40 km into the crater. | Scale felt from inside it. |
| ![](concepts/look/13-return.png) L13 | the return | Evening light from the west over the moved land. | Weakest frame: busy. §3 recomposes it (§11, risk list). |
| ![](concepts/look/14-a-work-kennedy.png) L14 | a work named | Kennedy Boulevard's 3,509 building footprints as dark stone on the sand slopes, in raking light, from 4 km. | REV smaller fault 5 answered: the work is legible when named. |
| ![](concepts/look/15-phone-sheet.png) L15 | phone, 375 × 812 | The plain opening, the held dune sea, the chamber, the crater wall, the trip: the same world in portrait. | Not a scatter plot (RT W6). |

**What the look model does not do, and the build must** (BUILD-PLAN §2): crests here step on the 0.2 km grid and cast stair-stepped shadows; the walls in shadow are flat; the ripples alias into moiré near the camera; the morning's grains are drawn only as fixed beads; there are no avalanche streaks where the held morning flows; the haze and sky are a single gradient. None of these changes the forms, which come from the data.

---

## 1. The sentence

> **It is a desert made of what Central Florida's morning commute costs, never steeper than dry sand can stand; you hold it until every dune stands at the angle of repose, then move a town's jobs and watch the whole morning fall into the hole you made.**

What a visitor tells a friend: *"The ground was the cost of getting to work. When I held it, it turned into dunes, and my own trip ran straight down into a pit. When I moved downtown's jobs and held it again, a crater opened a hundred kilometres wide."*

What a scientist adds: *"The land is the Kantorovich potential of the planners' gravity model, computed live on the real road network and carried over the ground by a straight walk to the nearest useful road. It is 1-Lipschitz, so it is literally a sandpile at the angle of repose, as Evans showed. Held cold, every trip in the plan falls its own length."*

---

## 2. The revelation

Three true things, each felt in the ground before it is said.

1. **The cost of a morning is a landscape, and its steepest slope is a law.** Walking one kilometre cannot put any job more than one kilometre farther away, so the price of a trip to work never changes faster than one kilometre per kilometre. That bound is the angle of repose: the land the loop computes behaves exactly like sand (Evans, R3 P8). L2 says it at about 15 s; every frame proves it.
2. **The real morning is not the shortest one, and you can see the difference in your own trip.** Held cold, the land breaks into hollows, nearly every trip stays in its own place (90.5%, R7 D3), and each trip runs straight down a wall, falling as far as it goes (on the network's prices, median 1.00 of its length, DG2). Let go, and the land slumps into one valley around the city; trips cross it in every direction, the median one falling 0.09 of its length (DG2). The visitor's own trip, stood on end at its job, reaches their home's level when held and overshoots it when released. What the land does not explain is "everything that matters besides distance", which the model counts as chance (Wilson 1967; L4, L5).
3. **Moving jobs digs a hole the whole morning falls into, and no choice can fill it.** The visitor drags a town's jobs elsewhere. Held cold again, a crater opens where the jobs went, its walls at 34°, downtown's homes 43.8 km of price above its floor (DG4). The shortest possible morning grows from 5.92 to 8.64 km a trip (DF3), and trips from homes within 10 km of the old jobs now go 23.9 km instead of 4.0 (DG5). Held cold, the morning's work is how far all its trips fall on the network's prices: that is Monge's cost of 1781, earth moved times how far (R4 §1; L11, L12).

Then the bridge, kept as a bridge (RT W7): machine learning runs this same loop and calls the dial its temperature (Cuturi 2013; L13), and one step of it alone is the softmax in attention (Sander et al. 2022; L14).

**The exact moments** (desktop, a visitor who acts when invited; §3 gives every timing):
- **About 5 s.** The plain opens (L03), with no word on screen.
- **About 48 s.** Inside the visitor's own hollow, held, their trip stood on end meets their home's level (L07).
- **About 55 s.** Released: L4 and L5.
- **About 108 s.** The crater (L11, L12); L11 at release + 3 s.

**Why it cannot be unseen.** After this, a map of where jobs are is a map of slopes: every place is downhill from somewhere, and moving jobs tilts the whole country.

**What it does not claim.**
- That the land is Central Florida's measured morning. Homes and jobs follow the roads (L8). The check record compares the model with a Census count and shows how it fails.
- That people choose at random. The model counts what it cannot see as chance (L5).
- That real sand computes anything, or that dunes in nature are transport potentials. The claim is one inequality, shared.
- That the 34° is anything but my drawing choice: the mathematics bounds the slope at 1; I draw that bound at sand's angle.
- That anyone plans to move downtown's jobs. The move is the visitor's thought experiment.
- That diffusion models compute optimal transport. Only named methods run this loop (R4 §5, §8).
- That this entropy is heat. The temperature is formal (R4 §8).

---

## 3. Second by second

Desktop at 1440 × 900, normal motion. Times are seconds from the first frame, for a visitor who acts when invited; in brackets, for one who never touches anything. `BUILD-PLAN.md` §5 holds the state machine with every condition.

**Cameras** (all heights are above the land directly below the eye; bearings are compass degrees; the sun's bearing is today's sunrise azimuth for Orlando, 117° on 20 December, computed by `sun.js`):

| Rest | Where | Looks at | Vertical field of view |
|---|---|---|---|
| LOW | downtown + 40 km at bearing 250°, 1.2 km up | downtown + 30 km at bearing 70°, 0.5 km up | 58° |
| HIGH | downtown + 62 km at bearing 225°, 18 km up | downtown, on the land | 50° |
| GRAIN | the visitor's home + 2.7 km at the bearing that puts the nearest work in frame (§6), 0.9 km up | the midpoint of their route, on the land | 55° |
| CHAMBER | their place's centre + 0.7 km on the side opposite their home, 0.1 km up | 3.2 km from the centre toward their home, 1.0 km up | 80° |
| RIM | the move's source A + 3 km on the side away from B, 1.6 km up | the drop B, 6 km below the land there | 62° |
| WORK | the work's centre + 0.9 D at bearing 145°, 0.45 D up (D: the work's diagonal) | the work's centre | 50° |
| RETURN | downtown + 100 km at bearing 185°, 42 km up | downtown + 15 km at bearing 180° | 45° |

Moves take 3 to 6 s on cubic-bezier(.65, 0, .35, 1) in log-distance, with no roll. No scroll drives the camera except the one descent the visitor makes by hand (B3). Under reduced motion every move is a cut with a 250 ms crossfade.

### B0. 0 to 7.7 s: first light (approach)

- **0.0 s, the first frame, within 3 s of navigation.** LOW. A level plain of sand to every horizon, rippled, under a pre-dawn sky (L01). The sun stands at −1.0°. Bottom left, the only number: **262,144**, read back from the GPU. Bottom right, the signature and the controls: **Parag Gupta, PTP, RSP1** (it opens About); under it *The same facts, plainly*, *Index*, *Sound: off*, *Pause*, each its own link.
- **0.0 to 2.0 s.** The sun rises from −1.0° to +1.5°. The ripples catch it. Nothing else moves.
- **1.5 to 7.7 s, the plain opens.** A front sweeps from the box's east edge (x = +97.6 km) westward at 33.9 km per second. When the front passes a place's centre and that place's land is computed, the place falls in over 0.6 s (smoothstep): the plain drops into a cone-shaped hollow around the place's centre, the sand between hollows rises into crests, and every new wall stands at 34°. The front reaches the camera at 5.5 s (L03 is 5.0 s) and the west edge at 7.7 s. If a place's land is not ready when the front passes, it waits and opens when it is; the front never outruns the computation.
- **6.5 s.** The dune sea stands around the camera (L04). Sun at +4.5°.
- **Sound** is off. With sound on: a dry granular hiss whose rate follows the number of places opening per second, and one low swell (a booming dune, R3 P18) as the front passes under the camera.

### B1. 7.7 to 12 s: the morning warms

- From 6.5 s the camera rises and draws back to HIGH over 5.5 s.
- From 7.7 s the loop warms the morning down its ladder: β = 2 → 1 → 0.5 → 0.2 → 0.1 per km, one rung every 0.9 s, the land mixing between the fields of adjacent rungs. The crests round, the hollows merge, and the land sinks into one valley around the city. At 11.3 s it rests at β = 0.1 (L05).
- Sound: one long falling hiss, then silence.

### B2. 12 to 19 s: the law

- **12.0 s.** L1.
- **15.5 s.** L2.
- **19.0 s.** The invitation: *"Click the land to live there."* Keyboard: *"Press Enter to be dealt a home."* Phone: *"Tap to be dealt a home."*

### B3. 19 to 38 s: your trip (threshold)

- **The click** (or at 25.0 s a home dealt at random, weighted by homes): the grain whose home point lies nearest the click becomes the visitor's. It turns cobalt, the only accent. Its job is the chain's current assignment.
- **The descent, by hand.** The line changes to *"Scroll down to your grain."* (keyboard ↓, phone a downward drag). The wheel moves the camera along a fixed curve from HIGH to GRAIN, continuously, in log-distance: one notch is one tenth of the way. If no input arrives for 3.0 s, the descent runs itself over 5.0 s. This is the visitor's one change of scale by hand (board mechanism 4).
- **At GRAIN.** The fine land comes in around the home (BUILD-PLAN §2.3): crests, slip faces, the neighbours' grains as pale beads lying in the hollows of the roads (L06).
- **The trip, alone and whole.** Over 1.2 s the route draws itself, a cobalt thread laid on the sand: from the home, a straight walk to the best road for this job (often no walk at all), then along the real roads to the job's centre. The grain slides along it in 2.0 s.
- **Stood on end.** 0.4 s later, the route lifts from its start and stands upright at the job, at its full length drawn at the land's vertical scale (km × 0.6745). A cobalt hairline runs level from the home to the standing thread. The tip stands above that level: the land between home and job falls less than the trip is long.
- **0.4 s later, L3.**
- Sound: one soft sine tone when the grain arrives.

By 38 s the visitor lives somewhere, has watched their own trip drawn whole, and has seen that the land's height and their trip's length are related and not equal.

### B4. 38 to 66 s: the first hold (chamber)

- **38.0 s.** The invitation: *"Hold anywhere: the morning if only distance mattered."* Keyboard: *"Hold H, or Space on the world."*
- **The visitor holds** (pointer or touch held 250 ms without moving 6 px; Space while the world has focus; H toggles).
  - β climbs from 0.1 to 2.0 over 3.0 s along the ladder and stays while held. No readouts, no words.
  - The land rises and breaks into the dune sea. Around the visitor, their own place's hollow opens; the camera glides over 2.5 s from GRAIN to CHAMBER, down onto the hollow's floor.
  - Their trip becomes the held trip from their home: to the place the land falls to, walking then driving (their own place for 72% of homes, DG12). Its route redraws straight down the wall to the floor, the grain slides down it, and the trip stands on end at the floor: its tip meets the level hairline from the home (L07).
  - Within 9 km of the eye, every grain whose job lies in this hollow slides from its home down the walls to the floor along its route: the held morning poured into its pit. Farther away, nothing moves but the land.
  - The patter thins to silence once the land has settled.
  - If no hold has begun 8.0 s after the invitation: the line reads *"Holding it for you."* and the world holds itself for 4.0 s.
- **They let go.** β eases back to 0.1 over 2.0 s. The walls slump, the hollow opens out, the grains climb back to their homes, the camera rises 0.8 km (L08). The trip redraws to the chain's released assignment and stands on end again, overshooting the level. Then 1.0 s of stillness: no motion, no new words, no sound.
- **Release + 3.0 s, L4. + 4.5 s, L5. + 4.5 s, L6.**

### B5. 66 to 96 s: the move, the loop, yours

- **66 s (72 s).** The camera rises to HIGH over 4.0 s. The invitation: *"Drag a town's jobs somewhere else. The total stays the same."* Keyboard: *"Press M to move the jobs at the centre of the view; arrows set where they go; Enter drops."*
- **The drag.** The visitor presses at A and drags. A cobalt ring of radius 10 km marks the jobs that will move; a cobalt line runs from A to the pointer. On release at B (at least 5 km of ground from A), every job whose place centre lies within 10 km of A moves to the place nearest B. The line becomes *"Moved {16,842} jobs {52} km. The total stays the same."* If no drag has begun 7.0 s after the invitation, the world moves downtown's jobs to the point 40 km at bearing 160° over 1.5 s, and the line reads *"Moving jobs for you."*
- **The land answers.** The loop solves the moved morning at β = 0.1, warm-started from the morning before the move. The land settles pass by pass: passes 1 to 6 take 300 ms each and are drawn, then one pass a frame until the marginal error is under 10⁻⁵ (DG7: 140 passes). The valley's floor slides toward B and A's ground rises (L10): a cut-and-fill wave running through the sand. The ladder for the second hold (rungs 0.2 to 2) is solved behind it (DG7: 2.6 s in Node).
- **The code, after the land settles.** The code band slides in along the bottom: the sixteen lines of §7.2 with plain-word notes in the margin. 1.0 s later, L7; 4.5 s later, L8, small, under the code.
- **Yours.** The chain re-balances at 16 sweeps a frame. Each time the visitor's grain trades, its route redraws on the land (a cobalt line, visible from HIGH). After the third change (or 12.0 s after L7 with what exists), L9; 4.5 s later, L10. The code band folds away with L10.

### B6. 96 to 122 s: the guess and the second hold (revelation)

- **96 s (107 s).** *"Before you hold: how far will trips from homes near {A} go now? Drag up to guess."* A vertical drag anywhere sets a cobalt mark rising at A, with its value in km beside it (drawn at the land's scale). *Skip* is beside the line. Keyboard: ↑ ↓ set it, Enter confirms. If nothing happens for 8.0 s, the guess is skipped.
- **The hold, again.** *"Hold again."* Held: the land rises into the dune sea from dawn, and across it a crater opens around B, its walls at 34°, A's homes high on its wall (L11). If no hold has begun 6.0 s after the line, the world holds itself for 4.0 s.
- **Release.** 2.0 s of slumping, 1.0 s of stillness. Then the guess resolves in one line: *"They go {23.9} km now. Before your move, {4.0}. You guessed {18}."* (without a guess: the first two sentences).
- **Release + 3.0 s, L11. + 4.5 s, L12.**
- **Optional, any time after:** *"Stand on the rim"* (key R) cuts to RIM, held, for as long as the visitor holds (L12).

### B7. 122 to 150 s: temperature, softmax, the work

- **122 s (135 s).** 1.0 s of stillness, then L13. The words *"how much distance matters"* and *"1/β = {10.0} km"* stand under it for 6 s, the only readout in the arc.
- **129 s.** The code band returns in compact form; the row step's lines light; their margin note reads *"with every total 1, this step is a softmax"*. L14.
- **136 s.** L15. The symbols `a`, `b`, `km` and the returned `trips` become links with plain-word labels under the code: *the counts, the costs, the check*. 1.0 s later, under the name in the signature: *Senior Transportation Planner/Modeler at Traffic & Mobility Consultants in Orlando, Florida*, with *LinkedIn* and *the studies map*. A fifth control joins the others: *Arrive*.

### B8. 2.5 to 5 minutes: free, and the return

- **Free.** The hold works at any time. So does a move; each move re-solves the morning and settles the land again. The index (W), the code's symbols and clicks on dark-stone figures open the works (§6). L opens the mathematics.
- **The return.** It comes on *Arrive* (A), never forced. The camera rises over 6.0 s to RETURN. The sun sweeps over the same 6.0 s to today's sunset azimuth (243° on 20 December) at 6°; the land stays at the real morning, with the visitor's move in it. 1.0 s after the camera rests, L16. Under it, small: the count, unchanged.
- **After.** *Morning again* returns every moved job, sets a new seed, and plays B0 again from the plain. The visitor's mark stays (§5).

---

## 4. The space

### 4.1 What the place is

The world is the regional model's box at 1:1 in plan, 211 by 226 km, in local kilometres around downtown Orlando (−81.379, 28.541): x from −113.1 to 97.6, y from −100.8 to 124.9 (FD §4.1). Its ground is the morning's price.

| Part | What it is | Measure |
|---|---|---|
| **The land** | Sand whose height at each point is H(x), the price of a trip to work from x (§0.3, §7.3), drawn at 0.6745 km of height per km of price. | Real morning: downtown 18.5 km of price below the land's mean, 12.5 km drawn (DG3). Held: the core spans 4.2 km of price (DG3). |
| **The hollows** | Held cold, each place is a cone-shaped hollow around its centre, where the model gathers its jobs, as zone models do. | 512 hollows on the desktop, 256 on the phone; the default home's hollow is 4.5 km of price deep and about 9 km across (`tile.cjs` profile). |
| **The crests** | Where the cheapest place changes, and where the walk to the nearest road is longest, the land rises to a sharp crest. | Every crest is a meeting of two faces at 34°. |
| **The rim** | Where no road reaches, the price rises with the walk, and the land climbs out of reach toward the box's edges. | The ring 85–95 km out stands 0.4 km of price above the mean at the real morning (DG3). |
| **The coast** | The land ends at the Atlantic in a cut face showing horizontal strata of sand, down to a still, dark sea at the level of the land's lowest point. | The cut follows `counties.js` (about 200 m). |
| **The roads** | Never drawn. They are the floors of the land's narrow valleys, because the price rises with every metre walked away from a road. | 25,976 links. |
| **The works** | Dark stone uncovered in the sand at their real places, in their real geometry, as the Nazca lines were made by uncovering ground (R3 P1). | Kennedy's 3,509 footprints (L14); the 26 study discs, one mile across; §6. |
| **The grains** | 262,144 trips. At rest each lies as a pale bead at its home; within 9 km of the eye they are drawn, beyond they are not. One is the visitor's, in cobalt. | 2 to 6 px near the eye. |

### 4.2 How the land is drawn

- **Form.** The land field is H at the current β, mixed between the two ladder rungs that bracket it, on a 1024 × 1024 grid over the box (0.21 × 0.22 km), plus a fine 1024 × 1024 tile over 24 km around the current focus (23 m), both from the same formula (BUILD-PLAN §3.5). Nothing else is geometry.
- **Gauge.** Prices are fixed only up to a constant. Every state keeps the same mean height over the land, so a hollow is always paid for by a rise elsewhere: the sand is moved, never made.
- **Material.** Pale quartz sand under real light (§4.4). On faces within 5% of the limit slope, faint grainflow streaks run down the fall line, as on a real slip face. On faces gentler than 0.55 of the limit, wind ripples cross the slope. View-dependent glints, about one in 30 grain-cells, within 6 km of the eye. These are the material's own texture; they carry no data.
- **The held morning's flow.** Where the held morning flows (the walls of hollows that receive trips), the grainflow streaks move slowly downhill. Where it does not, they are still.

### 4.3 Scale

The plan is 1:1. The height is the price drawn at tan 34°. A hollow 4.5 km of price deep stands 3 km tall; the crater after the move stands 29.6 km under downtown (DG4); star dunes in nature reach about 500 m (Wikipedia, "Dune"). At every rest the land runs out of the frame on at least one side, and the near grains are at least 2 px wide (P5). The whole is never held in one glance; it is always counted.

### 4.4 Light

- **One sun**, on today's sunrise azimuth for Orlando (117° on 20 December), rising from −1.0° at 0 s to 8° by 30 s and to 14° by the chamber, then holding at 14°; at the return it sweeps to today's sunset azimuth at 6°. No view looks into it; at LOW it stands 47° to the right of the view's centre.
- **Cast shadows** across the whole land from a horizon map (BUILD-PLAN §2.4), with a soft edge.
- **Sky light** cool from above, **bounce** warm from lit sand into shadowed walls.
- **Aerial perspective** toward the horizon colour, denser near the ground, scale 420 km.
- No bloom, no halos, no chromatic aberration, no glitch.

### 4.5 Material and colour

| Material | Lit | Shadow |
|---|---|---|
| Sand | linear albedo (0.66, 0.50, 0.33), ±7% low-frequency variation | sky-lit, oklch about (0.42 0.03 255) at the deepest |
| Dark stone (the works) | linear albedo (0.085, 0.080, 0.075) | |
| Strata at the coast | bands of the sand albedo at 85%, 100% and 92% | |
| Sea | (0.015, 0.03, 0.045) with Fresnel sky reflection | |
| Sky | zenith (0.08, 0.17, 0.38), horizon toward the sun (1.10, 0.78, 0.52) | |
| **Accent**, only for what the visitor caused: their grain, route, standing thread and level, the move's ring and line, the guess mark | cobalt, sRGB #3D8BFF (oklch about 0.66 0.18 255) | self-lit, never shaded |

### 4.6 The camera

The rests are in §3. Between rests the camera moves on cubic-bezier(.65, 0, .35, 1) in the logarithm of the distance to its target, 3 to 6 s, no roll. When no gesture is bound, dragging on the sky turns the view up to ±30° in yaw and ±12° in pitch and springs back when a beat begins; ← and → do the same. During a hold the camera does not move except the CHAMBER glide of B4 and the RIM cut of B6.

### 4.7 Sound

- Off until chosen; *Sound: off/on* and S toggle it; gain ramps with a 20 ms time constant.
- **The land.** Granular hiss: 4 to 12 ms noise bursts through a band-pass, at a rate following the land's mean change of height per second (capped at 40 bursts a second), centred at 900 Hz, lower when the change is a fall.
- **The boom.** When a place opens at dawn under the camera's half of the view, and when the crater opens: a sine at 70 Hz with two partials, 1.5 s swell, as avalanching dunes boom (R3 P18).
- **The visitor's grain.** A soft sine, 0.3 s decay, pitched by its trip length: 300 Hz × 2^(km/20).
- **The held morning.** Once the held land has settled, silence: least work is silent (P8).
- No drone, no music, no score.

---

## 5. The visitor's role and the mark

The role turns three times.
1. **One who watches.** A plain falls into a desert and a number does not change.
2. **One grain.** They choose where they live, or are dealt a home, and watch their own trip drawn whole and stood on end. Holding, they stand inside their own place's hollow and watch their trip run straight down to them.
3. **The one who holds, then the one who moves.** They cannot place a grain or a dune. They can make distance all that matters, for as long as they hold; and they can move a town's jobs and see the hole it makes in everyone's morning.

**The mark** is kept in `localStorage` only (key `repose.v1`); nothing leaves the browser. It holds:
- the home grain's id, and its last five trip lengths;
- the date of the first visit and the number of visits;
- every move as (A, B, jobs moved, km);
- the last guess and the true value.

On a return visit:
- the home is dealt again automatically 2.0 s after L1;
- L3 gains a tail: *"Last time: {10.0}."*;
- each earlier move is drawn on the land as a faint cobalt line from A to B from the first frame, with one line in the signature's place for 6 s: *"You moved {16,842} jobs here on {20 December}."* The jobs themselves are not moved again until the visitor moves them.

**Never the same twice.** The chain's seed is the UTC minute of arrival, so everyone who arrives in the same minute starts from the same morning. The sun's bearing is today's. Their home, trip, guess and moves are their own.

---

## 6. The portfolio in the world

**The idea that places the works** (kept from FD §6). The loop needs three things: the counts (`a`, `b`: homes and jobs), the costs (`km`) and a check that what it moved lands where traffic was counted (`trips`). The owner's work is exactly those three things. The index lives in the code; the works lie in the land where they happened. The visitor's move makes the counts physical: it changes `b`.

**The person from the first frame.** The signature *Parag Gupta, PTP, RSP1* sits bottom right from the first frame and opens About. A name is not speech: the first person waits for L5.

**Every record is plain.html's own sheet** (kept from FD §6 word for word in method).
- At first use the page fetches `plain.html` once and parses it with `DOMParser`.
- Each record is a clone of the matching `section#<id>`, re-styled. The cloning strips `<script>` elements, `[data-mock]` interface animations, `.plate-box` figure-ground plates (the land draws those) and the *"(Sheet 01 / 11)"* counters.
- Every word, number, role, method, software name, figure with its imagery note, and film comes through unchanged. Nothing is retyped, so nothing can be invented.
- Each record ends with *This sheet, plainly* (`plain.html#<id>`).

| Index group (code symbol) | Plain label | Works | Uncovered in the land at |
|---|---|---|---|
| `a`, `b` | **the counts**: where homes and jobs are, and how many | CFRPM v8 draft socioeconomic data QA/QC (`#cfrpm-8`); Schofield Road corridor model (`#schofield-rd`); the 26 studies (`#studies`) | the Apopka plate's 167 zones, the 78 flagged ones as darker stone; Schofield's 7.24 km ring, development areas and 1,080 footprints; 26 one-mile discs |
| `km` | **the costs**: what travel between places costs | Oviedo sidewalk master plan (`#sidewalk-master-plan`); Transit access checks from GTFS (`#transit`); ShareFlow AI concurrency map (`#shareflow-ai`) | Oviedo's 2,319 walk segments as fine dark lines, the 38 gaps left as sand; the Votran plate at DeLand and the LYNX plate at Oviedo (rings, stops, one straight line to the nearest stop: 1.81 mi and 1.99 mi); the 175 of Orange County's 841 segments over v/c 1.0 as dark lines |
| `trips` | **the check**: does the moved traffic land where it was counted? | Kennedy Boulevard widening (`#kennedy-blvd`); NOWOCATS subarea model review (`#nowocats`); the Census comparison | Kennedy's 3.03-mile corridor and 3,509 footprints (L14); the Apopka plate read again (458 CFRPM v7 zones as fine lines) |
| margin of the code | **tools I built to run and read models** | Natural language interface for Visum (`#nli`); ImpactLens (`#impactlens`); ShareFlow AI (also above); the further and earlier tools (`#tools`) | none: these open from the code band, and the camera stays |

**The check record** opens with this, word for word (FD §6; numbers R7 D5), live numbers in braces:
> *In my morning, as many trips cross from Seminole into Orange as cross back: {5,806} each way, of {262,144}. The Census counted 81,056 people going to work from Seminole into Orange each day, and 36,530 the other way (American Community Survey, 2006–2010; my roads are the model's 2025 base). Homes and jobs are not where the roads are. Finding out where they are is the work.*

After a move the two model numbers are recomputed live and the sentence prints *"{a} one way and {b} the other"*.

**The 26 studies.** Each is a one-mile disc of dark stone at its real latitude and longitude, with its footprints and segments from `study-plates.js` as pale sand left standing. The nine held studies are rims with nothing inside; their records say *held back, draft* and show no trip figure. Wylder Parkway lies about 30 km south of the box: a dark-stone arrow at the southern edge, its record stating the distance. *26 studies in 8 counties* lists all 26 in plain.html's order (number, name, kind, jurisdiction, date, status). Each row opens a record built from `studies.js` and links to `map.html#<id>`. `map.html` keeps working; its twelve links to `index.html` are re-pointed to `plain.html` (R5 §2.1).

**Tools and films.** The three films (`assets/films/*.mp4`: 98, 68 and 52 s) play inside their records as `<video controls>`, muted until sound is on, with their posters and captions. Their facts come through unchanged, including *"No county review or adoption is on record"* and *concept, mock-up only*.

**How details open and close** (kept from FD §6).
- A click on dark stone, a code symbol or an index row opens the record band within 0.5 s and pauses the beat clock. Focus moves to its heading.
- The camera flies to the work's WORK rest behind the open band over 4.0 s, at a sun of 10°; the reading never waits for it. At WORK the work's stone is in raking light and fills at least a fifth of the frame's width (L14).
- Opening another record retargets the camera from where it is; it never flies back first.
- Esc or *Back* closes the band, flies the camera back over 3.0 s, returns focus and resumes the clock.

**One work found by light.** The GRAIN rest's bearing is chosen so that the nearest of the six works lies in raking light inside the frame (L06 shows Kennedy's footprints at the default home). The visitor finds one work before 40 s, as an archaeologist would, and can click it.

**For a recruiter in a hurry.** The first Tab stop is *The same facts, plainly*; the second is *Index*; the third is the name. *Index* lists everything: the six works, *26 studies in 8 counties*, *Tools and films*, *About*, *The mathematics*, *The studies map* and *The same facts, plainly*. Every record is one click from the index. The contact is two clicks from anywhere.

---

## 7. The computation

### 7.1 Data, prepared at load (all from `data/`; `BUILD-PLAN.md` §3–4)

Kept from FD §7.1 and R7, unchanged:
- **Network.** `cover.js` decoded at k = 10⁴: 31,757 nodes, 31,737 edges; chain ends snapped within 20 m; the largest piece holds 31,727 nodes (DG).
- **Places.** K = 512 on the desktop, 256 on phones, by farthest-point sampling from downtown Orlando; cells from one multi-source Dijkstra run.
- **Homes and jobs.** Each grain's home is a point on a road sampled by length × lanes with seed 20261220; its place is the cell of the nearer end. Homes per place `a` are the counts that result (28 to 5,864, R7 D2). Jobs `b = a` until the visitor moves them.
- **Costs.** One Dijkstra run per place (7.4 ms per place in Node, DG8), distances to every node kept (K × 31,757 Float32, 65 MB on the desktop; the phone keeps K = 256). The cost inside a place, c_ii, is 1.36 × the cell's lane-km-weighted mean road distance to its centre (CM §7.1).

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
- **Why it is correct.** Furness balancing and Sinkhorn's algorithm, line for line; Wilson's maximum-entropy table is the entropic optimal-transport plan with a = O, b = D, ε = 1/β, u = A·O, v = B·D (R4 §3; T7 identical to 6 × 10⁻¹⁴). Linear convergence by σ₂² per pass: 0.9562 at K = 512, β = 0.1 (R7 D3).
- **The ladder.** Rungs at β = 0.1, 0.2, 0.5, 1, 2 per km. Tolerances (mean absolute row error per grain): 10⁻⁵ for 0.1 and 0.2, 10⁻³ for 0.5 to 2. Each rung is warm-started from the rung below (or above, when warming at dawn). Measured in Node: from a cold start at β = 2, 140 passes in 0.15 s; warming 2 → 0.1, 0.92 s (DG8); after the autopilot's move, all five rungs in 2.6 s, means within 0.01 km of the 10⁻⁴ solutions (DG7).
- β stops at 2 per km, so `exp` never underflows in Float64 (e^(−2 × 318) ≈ 10⁻²⁷⁶).

### 7.3 The land: the price at every point

For each rung, from the loop's v:
1. **At every node** n of the big piece: Hn(n) = −(1/β) LSE_j (ln v_j − β d(n, c_j)), a log-sum-exp over the K places with the road distances kept from §7.1 (0.22 s for 31,757 nodes × 512 places in Node, DG6).
2. **Along every edge** (a, b) of length ℓ, at fraction t: H = min(Hn(a) + tℓ, Hn(b) + (1 − t)ℓ), the road metric inside the edge.
3. **Over the ground:** H(x) = min over road points r of (|x − r| + H(r)): a straight walk from x to the best road, at one kilometre of price per kilometre, then the drive. This is what keeps the land at the angle of repose: the network's own prices are steeper than 1 over the ground wherever the roads detour (DG9). Computed on the GPU by min-plus relaxation passes on the grid (BUILD-PLAN §3.5); the CPU fallback is a two-pass chamfer with a 7 × 7 mask (2.63 s at 1024² in Node, DG6; about 0.7 s at 512²).
4. **The gauge:** subtract the land's mean.

**Why it is correct.**
- Each term d(x, j) − g_j is 1-Lipschitz in x; a soft minimum of 1-Lipschitz functions is 1-Lipschitz; step 3 is an inf-convolution with the Euclidean cone, which keeps the bound and makes the ground exact (DG2: 0 trips falling farther than their road length, in all four states).
- Held cold, the network's prices tend to the Kantorovich potential, and every trip in the plan falls exactly its length (R4 §3, consequence 2: f_i + g_j = c_ij on every pair that carries trips). At β = 2: median fall 1.00 of length, 84.0% within 5%, 74.6% within 1% (DG2). On the land, a held trip from a point to the place its land falls to falls a median 0.96 of its walk-and-drive length on a 0.2 km grid (DG12).
- The sum of all falls, held cold, approaches the plan's total cost: Monge's work.

### 7.4 From below: the grains (kept from FD §7.3)

- **State.** 512 × 512 texels, one grain each, RGBA32F (job, home, flags, trip phase); RGBA16F if 32-bit float targets are missing.
- **One sweep is one full-screen pass.** The CPU draws r uniformly from 1 to N − 1 and a 32-bit sweep seed. Grain g pairs with h = g XOR r. Both compute Δ in one canonical order from the cost texture and the same uniform from a `uint` hash of (min(g, h), seed), top 24 bits; both swap jobs if U < e^(−β·Δ).
- **Why it is correct.** Each pair move is a Metropolis move with a symmetric proposal; the pairs in a sweep are disjoint; any two grains meet; swaps connect every arrangement with the same totals; the tables concentrate on the loop's table (Wilson). No pass creates or deletes a slot: the count cannot change.
- **The start is the shortest morning**: every grain's job is its own place, as at the dawn's held land.
- **Rates**: dawn 4 sweeps a frame; rest 8 a second; holds 16 a frame; releases 8 a frame for 2 s; after a move 16 a frame until the profile gap is at most 1.2 × the expected noise.
- **The visible grains**: within 9 km of the eye, each grain is drawn as a bead on the land at its home, or along its route at its trip phase when a hold pours it (B4).

### 7.5 The move (kept from FD §7.6)

- **Gesture.** Press on land inside the box at A; drag; release at B, at least 5 km of ground from A. A shorter drag does nothing.
- **Rule.** Every job whose place centre lies within 10 km of A, and is not the place Q nearest B, moves to Q. Homes never change. The total of jobs is read back, never computed by hand.
- **Readout.** *Moved {M} jobs {D} km*, D the mean road distance from the moved jobs' places to Q.
- **The autopilot's move.** A = downtown (place 0), B = 40 km at bearing 160°: 16,842 jobs, mean 51.8 km (DF3).

### 7.6 What the visitor sees, and where it comes from

| Seen | Source | How |
|---|---|---|
| The count, 262,144 | GPU state | read back every 30 frames: grains whose job is a valid place; no literal in the source |
| The land | the ladder's v at the bracketing rungs | §7.3, mixed by β |
| The route | the best access to the job's place (a straight walk to the road point that minimises walk plus road distance, within 6 km), then Dijkstra predecessors to the job's centre | drawn on the land; its length (walk plus drive) is printed |
| The standing thread | the route's length × 0.6745 | rises from the job's land height; the level hairline is at the home's land height |
| The crater | the moved morning's ladder at β = 2 | §7.3 |
| The guess's answer | the held plan: mean road km of trips from homes within 10 km of A | DG5 method |
| Seminole/Orange flows | the loop (check record) | sums over places whose centres lie in each county (`counties.js`) |

### 7.7 What is assumed, and what this cannot say

The mathematics layer says each in plain words (§9.3).
- There is no trip table in `data/`. Homes and jobs follow lane-km (L8).
- β = 0.1 per km is my choice and is not fitted.
- Jobs are gathered at each place's centre, as zone models gather them at centroids; the hollows are the places.
- A trip from a point may walk straight to its best road at one kilometre of price per kilometre, as a centroid connector does. Where the roads detour, the land is that walk's price, lower than the price of keeping to one's own road (held, by 1.3 km at the median home, DG9).
- The vertical scale is a drawing choice: one kilometre of price is tan 34° of height.
- This is the distribution step only: no generation, mode choice, assignment or congestion.
- The grains are model trips, not people. The trades are how the chain draws from the model's odds.
- The move is a thought experiment on the model's counts, not a forecast.

### 7.8 Cost per frame (RTX 4060 Laptop, 1440 × 900; the builder measures again)

| Job | Cost per frame |
|---|---|
| Land mesh 1024², displaced in the vertex shader | 0.3 to 2.5 ms (R1 §7: heightfield 1024², 0.28–2.49 ms) |
| Fine tile 1024² around the focus | 0.3 to 2.5 ms |
| Horizon map for shadows, only on frames where the land or the sun changed | about 1 to 2 ms (estimate; 1024² × 64 steps) |
| Sweeps, 16 a frame during holds | about 2 to 4 ms (FD §7.7) |
| Beads within 9 km, route, threads | under 0.3 ms |
| Sky | under 0.1 ms |
| Loop, prices, land fields, Dijkstra | 0 ms on the main thread (Workers; the relaxation passes on the GPU about 0.1 ms each) |
| **Total** | **about 4 to 11 ms of 16.7** |

---

## 8. Art and architecture principles

Nine principles govern the build. `PRINCIPLES.md` gives each one's line, source, effect, embodiment and check.

1. **The law makes the form.** Hooke's hanging chain, Gaudí's model, Chladni's figures, Evans's sandpile.
2. **Every axis is a quantity.** Monge, *Géométrie descriptive*; the Jantar Mantar.
3. **Nothing made, everything moved: every hollow has its rise.** De Maria, *The New York Earth Room*; Desert Breath.
4. **Order must be held.** Abramović and Ulay, *Rest Energy*; Wilson's most probable table.
5. **The whole beyond one glance, every part resolvable.** Kant, *Critique of Judgement* §26.
6. **The hold builds the chamber.** Chand Baori; the Egyptian temple; the antlion's pit.
7. **Raking light reveals what was always cut.** Chaco's roads; the Nazca lines.
8. **Silence is least work.** Burke on privation; Xenakis; booming dunes.
9. **One in the mass.** Ai Weiwei, *Sunflower Seeds*; Stan's Cafe, *Of All the People in All the World*.

---

## 9. The words

### 9.1 The sixteen lines

Exact text. Live values in braces with this session's examples; every number in braces is computed at run time, the count included. Lines fade in over 700 ms and out over 450 ms, opacity only, lower left, 20 px, at most 34 em, always over sky or over land the camera holds still. One line at a time, except the pairs L4–L5, L7–L8 and L9–L10, which stand together while both are fresh.

| # | Beat and time | Line |
|---|---|---|
| L1 | B2, 12.0 s | *This land is a price: what a trip to work costs from each point.* |
| L2 | B2, 15.5 s | *It is never steeper than dry sand can stand: a kilometre's walk can't put a job more than a kilometre farther.* |
| L3 | B3, stand + 0.4 s | *Your trip, stood on end: {10.0} km. From your home to your job the land falls {2.1} km.* When the job stands higher: *…the land rises {0.5} km.* |
| L4 | B4, release + 3.0 s | *What came back is everything that matters besides distance.* |
| L5 | L4 + 4.5 s | *I can't see those things, so the model counts them as chance.* |
| L6 | L5 + 4.5 s | *Held, nearly every trip ran straight downhill and fell almost exactly as far as it went.* |
| L7 | B5, code band + 1.0 s | *{Sixteen} lines balance this from above. The grains find it from below, trading at random.* |
| L8 | L7 + 4.5 s, small, under the code | *I placed homes and jobs where the roads are. I don't have the region's trip table.* |
| L9 | B5, third change (or L7 + 12.0 s) | *Yours went {10}, then {14}, then {7} km.* With two values: *Yours went {10}, then {14} km.* With none, L9 is skipped. |
| L10 | L9 + 4.5 s | *I can't say where you'll go. I can say what the land will look like.* |
| L11 | B6, release + 3.0 s | *The hole you saw is the work your move made. No choice of jobs can fill it.* |
| L12 | L11 + 4.5 s | *Monge defined this work in 1781: earth moved, times how far.* |
| L13 | B7, entry + 1.0 s | *Machine learning runs this same loop, and calls this dial its temperature.* |
| L14 | B7 | *That step alone is the softmax inside a language model's attention.* |
| L15 | B7 | *The math is {sixteen} lines. My work is what they need: the counts, the costs, the check.* |
| L16 | B8, the return + 1.0 s | *Nothing here was made. Every grain only moved.* |

Support for each line:
1. §7.3: H(x) is the soft c-transform of the job potentials, the composite cost of a trip to work from x (Ben-Akiva and Lerman 1985).
2. §0.3: H is 1-Lipschitz; drawn at tan 34°, the angle of repose of dry sand (Wikipedia, "Angle of repose").
3. The route's length equals the standing thread; the fall is H(home) − H(job), live.
4. Wilson 1967: the spread beyond least work is the model's dispersion.
5. The same: the model counts unobserved factors as chance.
6. DG2: held, the median trip falls 1.00 of its length; 84% fall at least 95% of it. The visitor watched their own trip do it.
7. The loop (§7.2) and the chain (§7.4); the line count from `loop.txt`.
8. R4 §6; R5 §2.4.
9. The stats Worker's log of the visitor grain's trades.
10. R7 D11: one grain's trip moves by about 13 km; the land, a function of the loop alone, does not move at all while the grains trade.
11. DG4, DF3: the held plan's cost after the move rises from 5.92 to 8.64 km a trip; no feasible plan is cheaper.
12. Monge (1781): the cost of moving earth is each part moved times the distance it travels (R4 §1).
13. Cuturi 2013; softmax temperature (CD source 3; R4 §5).
14. Sander et al. 2022 (R4 §5): with every total 1 and v = 1, the row step is a softmax.
15. The code's line count; R6 §6 sentence 9.
16. The count is read back unchanged; the move relabels jobs, never creates them.

The first person appears from L5 on. L8 is the one stated limit before the move, in small type.

### 9.2 Interface lines, readouts and labels

- **Invitations.** *Click the land to live there.* Keyboard: *Press Enter to be dealt a home.* Phone: *Tap to be dealt a home.* Then *Scroll down to your grain.* (keyboard: *Press ↓.*; phone: *Drag down.*)
- **The first hold.** *Hold anywhere: the morning if only distance mattered.* Keyboard: *Hold H, or Space on the world.* Autopilot: *Holding it for you.*
- **The move.** *Drag a town's jobs somewhere else. The total stays the same.* Keyboard: *Press M to move the jobs at the centre of the view; arrows set where they go; Enter drops.* After: *Moved {16,842} jobs {52} km. The total stays the same.* Autopilot: *Moving jobs for you.*
- **The guess.** *Before you hold: how far will trips from homes near {downtown} go now? Drag up to guess.* With *Skip*. Its answer: *They go {23.9} km now. Before your move, {4.0}. You guessed {18}.*
- **The second hold.** *Hold again.* Then, optional: *Stand on the rim* (R).
- **Controls.** *The same facts, plainly*; *Index*; *Sound: off* / *Sound: on*; *Pause* / *Play*; later *Arrive*; after the return, *Morning again*.
- **The one readout** (JetBrains Mono, 13 px, beside the count, 6 s at L13 only): *how much distance matters  1/β = {10.0} km*.
- **The signature.** From the first frame: *Parag Gupta, PTP, RSP1*. From L15: *Senior Transportation Planner/Modeler at Traffic & Mobility Consultants in Orlando, Florida*; *LinkedIn*; *the studies map*.
- **Place names** for A come from the nearest of the six works or study sites within 10 km (*Eatonville*, *Oviedo*, …), else from the county (*central Orange County*); the autopilot's A is *downtown*.

### 9.3 The mathematics, one key away (L)

A scrolling band in the voice face, MathML in `font-family: math`, live numbers in mono. It keeps FD §9.3 items 2, 3, 5, 6, 7 and 8 in substance, and replaces items 1 and 4:

1. **What runs here.** *A model morning of {262,144} trips among {512} places on the regional model's 25,976 links (CFRPM v7, 2025 base). A trip costs the road distance between the two places' centres; a trip inside its own place costs 1.36 times the place's mean road distance to its centre. Homes and jobs follow lane-kilometres of road. I don't have the region's trip table. β, how much distance matters, is 0.1 per km; I chose it.*
2. **The land.** *The height of every point is H(x) = −(1/β) ln Σ_j v_j e^(−β d(x, j)), the soft c-transform of the loop's job factors, then the walk to the nearest road. Planners call the sum a logsum. A kilometre's walk changes every distance by at most a kilometre, so H is 1-Lipschitz: its slope never exceeds 1. I draw one kilometre of price as tan 34° = 0.6745 km of height, so that bound stands at the angle where dry sand comes to rest. L. C. Evans read the sandpile's slope limit as the Monge–Kantorovich constraint itself.* With the live check: *steepest slope on screen {0.9996}* and *trips falling farther than they travel: {0} of {262,144}*.
3. **Held.** *As β grows, H tends to Kantorovich's price: f_i + g_j = c_ij on every pair that carries trips, so every trip falls exactly its length. At β = 2 on the network's prices: median {1.00}; within 5%: {84}%. On the land, where a trip may walk to its best road: median {0.96}.* And the detours: *Where the roads go around, a trip that keeps to its road costs more than the sand around it: held, by {1.3} km of price at the median home.* The sum of all falls against the plan's cost.
4. **From above, from below, the work a move makes, machine learning, older than all of it, what this cannot say**: FD §9.3 items 2, 3, 5, 6, 7 and 8, with the rods' sentences replaced by *"After a move the land settles pass by pass; the first six passes are drawn"*.
5. **Settings.** β, editable. The code, editable: the Worker runs exactly this text, with *Reset*. The seed. The quality tier.
6. **Sources**, each a link.

### 9.4 The voice

Kept from FD §9.4: first person, present tense, plain words, sentences under about 12 words where possible; no adjectives about the owner or the work; every number has a unit and a source one step away; a theorem is never hedged, a model always is; no eyebrows, arrows glued to links, middle dots, numbered markers or single accented words (R2 §6); curly quotes, U+2212, ×, a non-breaking space before units. **Type:** the voice is `"Sitka Text", Charter, "Iowan Old Style", Georgia, serif`; code, the count and the readout are JetBrains Mono 400 copied from `films/nli/assets/fonts/` into `fonts/`; mathematics is MathML in `font-family: math`; `font-synthesis: none`.

---

## 10. Phone, reduced motion, no WebGL, keyboard

**Phone, PHONE-GPU: the same world in three dimensions, lighter** (L15).
- **Computation.** K = 256 places; N = 65,536 grains in a 256² state. The mathematics says *"A phone carries a smaller morning: {65,536} trips among {256} places."* Its hollows are larger: 256 places instead of 512.
- **Drawing.** Pixel ratio at most 1.5. The land field 512², the fine tile 512² over 16 km. The horizon map at 512². Beads within 5 km.
- **Format.** Every rest is recomposed for a tall frame: LOW and HIGH keep the horizon at 45% of the height, so the land fills the lower half; CHAMBER looks up the wall at pitch +20° with a 90° vertical field of view; the RIM looks down 25°.
- **Gestures.** A tap deals a home. A downward one-finger drag is the descent. Press and hold (250 ms) holds. During B5 a one-finger drag on the land moves jobs; otherwise it turns the view. The guess is a vertical drag.
- **Words** sit in the lower 28% of the screen, which every phone rest composes as land in shadow or sky. Records and the index are full-screen sheets that scroll and close with *Back*.

**Phone without float render targets (PHONE-CPU), and no WebGL2 (FLAT-2D): the section.** Monge's second projection. A vertical section through the land along the line from the visitor's home through downtown to the box's far edge (before a home, through downtown west to east), drawn in a 2D canvas: the land's profile at 1:1 in length and the same 0.6745 in height, filled with sand; the hollows as V-notches at 34°; the sky above. 16,384 grains trade on the CPU (K = 256). The same beats and words: the hold switches the section between the real morning and the held one with a 300 ms crossfade; the move is a horizontal drag along the section; the guess a vertical drag. `plain.html` is the first link on the page. With no JavaScript, `<noscript>` shows one paragraph and the link to `plain.html`.

**Reduced motion** (`prefers-reduced-motion`; a modifier on every route; on the 3D routes it stays in 3D):
- Every camera move is a cut with a 250 ms crossfade; nothing animates longer than 300 ms.
- **First light** is not shown in motion: the plain holds for 1 s, then a cut to the dune sea (L04), then after 2 s a cut to the real morning at HIGH (L05).
- **The descent** is a cut to GRAIN on the first scroll or ↓.
- **Your trip** is shown already drawn and standing.
- **The holds** switch between two stills, the real morning and the held one, each computed first; the chamber is a cut.
- **The land's settling after a move** is two stills: before and after.
- Every word, record and link is present. *Pause* is always visible.

**Keyboard only.** Keys are matched on `event.code`.
- **Tab order:** *The same facts, plainly* → *Index* → *Parag Gupta, PTP, RSP1* → *Sound* → *Pause* → the world (Enter to be dealt a home; ← → to look; ↓ to descend) → the code symbols when present → *The mathematics* → *Arrive*.
- **Keys:** H toggles a hold everywhere; Space holds only while the world has focus; M starts a move from the view's centre, arrows set the drop 5 km a press, Enter drops, Esc cancels; ↑ ↓ set the guess; W index; L the mathematics; S sound; P pause; G find my grain; R stand on the rim; A arrive; Esc back; N skip to the next beat.
- **Screen readers.** The canvas is `aria-hidden`. A polite live region narrates each beat in one sentence, for example *"Held: the land has broken into hollows, one for each of 512 places; your trip falls 4.7 km on a trip of 4.7 km."* Focus rings appear at once. Nothing lives only on hover.

---

## 11. The seven tests, and the single biggest risk

1. **Sentence.** *"It is a desert made of what Central Florida's morning commute costs, never steeper than dry sand can stand; you hold it until every dune stands at the angle of repose, then move a town's jobs and watch the whole morning fall into the hole you made."* No "website", "page", "hero" or "section".
2. **5 / 30 / 120.**
   - **At 5 s:** a plain of sand is falling in behind the sunrise, place by place, and the edge is coming closer (L03); by 6.5 s a sea of dunes stands to the horizon (L04).
   - **By 30 s:** they know the land is a price that cannot be steeper than sand; they live somewhere; their own trip is drawn whole and stood on end (L06).
   - **By 120 s:** they have held the land into dunes from inside their own hollow and watched their trip fall as far as it goes; let go and read why it came back; moved a town's jobs; guessed; held again and seen the crater (L11). A passive visitor reaches L11 at about 125 s.
3. **Truth.** The land is computed live from the loop's factors and Dijkstra on the 25,976-link network; its one law (slope ≤ 1) is a theorem, checked on screen (*steepest slope*, *trips falling farther than they travel: 0*). The loop and the chain share no code and meet. Every sentence has its support in §9.1. A specialist finds more the longer they look: the Kantorovich limit of the held land, Evans's sandpile, the logsum, the convergence ratio beside σ₂², detailed balance, the cross-ratio invariant, the softmax.
4. **Presence.** Their home, their trip, their hand's descent, both holds, their move, their guess, and their marks on return. The seed is the minute they arrived; the sun is today's.
5. **Template.** No menu bar, headline, buttons beside a picture, sections or map. Beside the round-1 screenshots, L03, L04, L07 and L11 are another kind of thing: a desert that opens, a chamber, a crater.
6. **Humility.** Sixteen short lines; the first person from L5. Sixteen lines of code, shown and running. Real numbers. Stated limits: no trip table, β chosen, jobs at centroids, the vertical scale a choice, the model failing the Census check. The grandeur belongs to the land.
7. **Portfolio.** The name from the first frame. The loop's inputs are the index; the works lie as dark stone where they happened, and one is found by light at the visitor's home. Every record is plain.html's own sheet. The first two Tab stops reach everything.

**The single biggest risk: the land reads as scenery.** A beautiful desert can be admired without being understood, and then it is a terrain demo, the circuit's oldest trick. The defences are built into the arc, and each can fail a test:
- the plain opens in the order the computation finishes, never as a canned animation (A5);
- L1 and L2 come at 12 and 15.5 s, before the visitor is asked for anything;
- the visitor's own trip is drawn and stood on end against the land at 30 s, and held at about 48 s its tip meets the home's level, on screen (A9);
- the land changes only when the loop's numbers change (A7).
**Retire the risk first** (`BUILD-PLAN.md` §11, step 1): build B0 to B4 at full craft before anything else, and put the 5 s, 30 s and chamber frames in front of three people who know nothing of the project. If they cannot say *"the ground is what getting to work costs, and holding it made every trip run straight downhill"*, change the order of L1–L3 and the CHAMBER composition before building B5.

**Lesser risks.**
- **The warm land looks like mountains, not dunes** (L05, L10). Answer: the material (§4.2) and the light; and the arc spends its awe on the held land (L04, L07, L09, L11).
- **The return frame is weak** (L13). Answer: the RETURN rest looks along the moved valley from the south with the evening sun behind the camera's left shoulder; the builder renders it before step 6 and the director's final pass judges it.
- **The edges rise as a rim** where no road reaches. It is true; the rests keep it in haze.

---

## Sources new to this concept

All others are cited to R1–R7, CM, CA, CD, FD, RT and REV.

- Wikipedia, "Angle of repose" (read 20 December 2026): table row "Sand (dry) 34°"; antlion traps dug so that "the slope of the walls is effectively at the critical angle of repose for the sand". https://en.wikipedia.org/wiki/Angle_of_repose
- Wikipedia, "Dune" (read 20 December 2026): the slip face is "a side of a dune that the sand has slid down"; star dunes are "pyramidal sand mounds with slipfaces on three or more arms"; star dunes "up to 500 metres tall" in the Badain Jaran. https://en.wikipedia.org/wiki/Dune
- M. Ben-Akiva and S. Lerman, "Disaggregate travel and mobility choice models and measures of accessibility" (chapter; abstract read) and *Discrete Choice Analysis* (MIT Press, 1985, not read): the accessibility measure is the expected maximum utility, (1/λ) ln Σ exp(λV) for the logit model. https://www.taylorfrancis.com/chapters/edit/10.4324/9781003156055-39/disaggregate-travel-mobility-choice-models-measures-accessibility-moshe-ben-akiva-steven-lerman ; X. Dong, M. Ben-Akiva, J. Bowman and J. Walker, "Moving from trip-based to activity-based measures of accessibility", *Transportation Research A* (2006), relating it to destination logsums. https://xjdong.github.io/papers/2006_TRA_Activity%20Accessibility.pdf
- L. C. Evans, "Partial Differential Equations and Monge–Kantorovich Mass Transfer", §11 (via R3 [24]).
