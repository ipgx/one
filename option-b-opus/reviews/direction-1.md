VERDICT: FIRE

# Direction gate, review 1: Option B, director hire 1 of 3

The owner's reviewer, 20 December 2026. One verdict, on the director.

**What I read, whole:** `../BRIEF.md`, `OPTION.md`, `../prompts/gate.md`, `../prompts/director.md`, the three concepts, `concepts/red-team.md`, `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md`. I also read `research/04` and `research/07` in full, the parts of `01` and `06` the principles rely on, `../references/BOARD.md` with its frames, round 1's `option-b-opus/shot-desktop.png`, and every output and preview in `_scratch/director-final/`.

**Earlier rulings:** none. There was no `reviews/` folder.

**What I checked:**
- **The measurements reproduce.** DF1 to DF7 match the raw outputs. The second hold is 1.380 times the first; the rods, the rests and the q mean of 1.0001 all match.
- **The plain.html facts hold.** The page has 42 ids. Every section id the concept names exists, and the name, role line and "No county review or adoption is on record" appear word for word.
- **The sunrise bearing is right.** 117° checks against the solar formula for Orlando on 20 December.

**What I ran:** nothing is built yet (`index.html` is still byte-identical to `plain.html`). The only pictures of this direction are the director's own look model.
- I copied the director's `preview3.cjs` to `_scratch/gate-direction-1/pv-gate.cjs`, changing only the image size and the data path.
- I ran it with the final constants: haze 0.006 km² per grain, body threshold 2 trips/km³, k_s 3, home offset σ 0.5 km, own-place q draws from `stateq.bin`.
- I rendered at the final rests of CONCEPT §4.6. Outputs: `_scratch/gate-direction-1/gate-low-high-640.png` and `_scratch/gate-direction-1/gate-holds-hall-320.png`.
- Caveats: it is a CPU model with no dunes, cuts, glints or dawn gradient, and the sun is fixed at 8° (the plan has 6.5° at 5 s). It is the same model the director used to accept the body as the fix for W1.

## Awe check

What a first-time visitor sees, beat by beat, in the director's own model at the director's own rests:

- **0 to 1 s.** Night, a dark plain and one number.
- **5 s.** LOW: 60 m up, 32 km south-southwest of downtown, pitch 16°.
  - About three quarters of the frame is a flat, featureless, near-black ceiling: the underside of the lifted lid. Below it is a thin bright strip of horizon, with a sprinkle of points.
  - CONCEPT §3 promises "a lid of sand hangs over bare stone, swelling". Seen from under it, with a low sun behind and to the right, it is a dark ceiling.
  - The director never rendered this frame. `rest-check-output.txt` measures its coverage and grain sizes, not its look.
- **12 s.** HIGH, where L1 appears. A smooth beige lump with knobbly towers sits over a flat grey plane, with columns of dots. It reads as clay, or as a sand-coloured cumulus. The director's own `pv-q-fades.png` (bottom row) and `pv-hybrid-n2.png` show the same thing.
- **First hold, at HIGH.** A low, lumpy beige mass lies near the ground.
- **The hall under the hold.** A black frame with a slit of light. It passes P5's check, which rewards a dark upper third, and it reads as a broken screen.
- **Second hold after the move.** Only a connector-height run exists (`move.bin`), so this is indicative: a beige fog fills half the frame. The "mass that stays up" cannot be read from HIGH.

**Honest feeling:** a moody cloud demo at 5 and at 12 seconds.
- The ideas that follow are the best of the three concepts: your trip stood on end, holding the sky down, the part that will not come down. They would land later.
- But awe is seen before it is understood, and the first sight here is a dark ceiling and then a beige blob.
- Beside round 1 it is a different kind of thing: there is no landing page. Beside the board's Igloo, Persepolis or Last Reviews frames, it looks like a placeholder.

**Why this belongs to the direction, not the builder:**
- **Cloud size and altitude.** At 1:1 the morning hangs 2 to 26 km up and about 30 km across, over a plain 200 km wide. That is the size and altitude of a thunderstorm cell.
- **Smooth by construction.** It is drawn as a blurred-density surface (BUILD-PLAN §2.4):
  - 1.6 × 1.8 × 2 km voxels;
  - a [1, 4, 6, 4, 1] blur on all three axes;
  - a smoothstep from 1.2 to 2.8 trips/km³;
  - normals from 0.8 km central differences.

  Its smallest feature is about 5 km. A smooth mass at cloud altitude reads as weather whatever its colour. The mathematician named this risk (CM §11), and so did the director (CONCEPT §11).
- **The remedy cannot change form.** CONCEPT §11, BUILD-PLAN §11 step 4 and A30 tune the glint rate, the lit face's colour, the near-grain radius, the threshold and the cameras. The builder is told to "keep the concept", so the builder cannot fix the form.
- **The move to NNE was never checked.** LOW was turned from east to north-northeast to escape the black underside in `pv-q-fades.png` (CONCEPT, decision on W5). At the chosen rest, the underside still fills the frame.

## Evidence

**The promises:**
- CONCEPT.md lines 127–137 (0 to 12 s), 242–252 (how the morning is drawn), 660–668 (the biggest risk, deferred) and 720 (the NNE decision).
- BUILD-PLAN.md lines 132–162 (the body), 194 (cuts fade beyond 60 km), 762 (A30) and 781–784 (step 4).
- PRINCIPLES.md lines 134–140 (P5's checks) and 163 (P6 check 4).

**The pictures:**
- The director's: `_scratch/director-final/pv-hybrid-n2.png`, `pv-q-fades.png`, `pv-move-n2.png`, `pv-surf-n25.png`.
- Mine, from their model at their rests: `_scratch/gate-direction-1/gate-low-high-640.png` (left: LOW at 5 s; right: HIGH settled) and `_scratch/gate-direction-1/gate-holds-hall-320.png`:
  - top left: HIGH under the first hold;
  - top right: the HALL, settled;
  - bottom left: the HALL under the first hold;
  - bottom right: HIGH under the second hold, from the connector-height run.

**The bar:**
- `../references/BOARD.md` lines 336–345, the level to reach, items 3, 4, 6 and 10.
- `research/06` line 7, the finding that matters most.

## What this director did well (worth keeping)

- **The right concept.** They chose the strongest of the three, not the safest. It is the only one where the third axis is a quantity, and its loop and chain share no code yet meet.
- **No wound ducked.** Every red-team wound got a measurement and a decision. The refusals give reasons, and the DF numbers reproduce.
- **Binding principles.** All nine carry a number or a hook that can fail.
- **An exact plan.** Files, pipeline, shaders, a state machine with times, the words, the algorithm and the tests are all decided. The budget of 5 to 11.5 ms a frame is plausible on the target GPU.
- **Truth.** Every line has its support. The Census check record admits the model fails, and nothing is invented.
- **The portfolio.** Records are cloned from plain.html's own sections. The name shows from the first frame, and *Index* is the second Tab stop.

## Smaller faults (not the reason for firing; the replacement should avoid them)

1. **The guess is gone.** The research's "finding that matters most" (R6 §0: commit to a guess with the hand before the idea lands) and the board's mechanism 6 were dropped with the dramatist's guess, and no reason was given.
2. **Two board mechanisms are absent.**
   - Mechanism 3: it begins with all 262,144 grains, not with one trip.
   - Mechanism 4: every change of scale is a scheduled camera flight, never the visitor's hand.
3. **The felt moments carry a dashboard.**
   - Three rows of mono readouts sit on screen through each hold.
   - The code band, L6, L7 and *pass {n}* arrive while the rods make their cut-and-fill wave.
4. **The zone lattice stays in the sky.** The own-place q draws keep it in the profile: spikiness 0.0526, against 0.0112 with the connector (`_scratch/director-final/f1-output.txt`, F1). The hall's height follows the place spacing, which differs between the desktop (K = 512) and the phone (K = 256). The mathematics says so, but the eye sees it.
5. **The work found by light is a few pixels.** The hall's eye is 0.35 km up. A work 8 km away is seen at about 2.5°, so a plate 1.6 km deep stands about 6 px tall at 1440 × 900, and farther works are smaller. P6 check 4 tests where it projects, not whether it can be read.
6. **The works are faded when they are named.** At B14, when L14 names the works, four of the six plate centres lie more than 60 km from the HIGH eye, beyond the distance where the cuts fade.
7. **The first hold's target is a set-up.** With homes equal to jobs, the shortest morning is still "everyone works in their own 9.6 km cell" (DF1). It is framed as a baseline, which is fair, but a planner sees through it.

## Note for the replacement

**Why the last director was fired:**
- They wrote the opening and the monument in exact words and never looked at them.
- In their own look model, at their own rests, the 5 s frame is a dark, featureless ceiling and the 12 s frame is a beige lump of clay.
- The risk they ranked first is already visible in their own previews. They handed it to the builder with knobs that cannot change form.
- So the awe was claimed in words.

**Keep (reuse; do not rewrite):**
- **The truth core.** Height is a trip's road length. The Furness = Sinkhorn loop and the Metropolis chain share no code and meet. `loop.txt` is the single text that is shown, run and tested.
- **The gestures.**
  - The trip stood on end, which the red team called the best teaching device in the three concepts.
  - The hold: "hold for order, let go for people".
  - The visitor's own move as the cut and fill.
  - The second hold, which leaves the move's work standing (DF3, DF4: 1.38 times the first hold).
- **The check record**, with the Census numbers word for word (CONCEPT §6).
- **The portfolio wiring.** Records cloned from plain.html's sections, the name from the first frame, and the index as the loop's inputs: the counts, the costs, the check.
- **The form of the documents.**
  - PRINCIPLES.md's style: a number or a hook for every check.
  - BUILD-PLAN §3: the computation, the chain and the tests.
  - §9.8: the pitfalls already found.
  - The style of the acceptance checks.
- **The measured state** in `_scratch/director-final/`: the DF scripts, `state.bin`, `stateq.bin`, `move.bin` and the preview script.

**Do differently:**
1. **Solve the look in pictures before writing the final documents.**
   - Render the 0.5, 2, 5, 12 and 30 s frames, the hall, both holds and the return, at the exact rests. Extend the preview script, or write a minimal WebGL2 page in `_scratch/`.
   - Put the frames in CONCEPT.md.
   - Judge each beside the board's top ten and round 1.
   - No frame may be a dark ceiling, a smooth blob, fog, a starfield or a map.
   - Give the red team the frames to attack, not only the prose.
2. **Do not leave the morning at cloud size and altitude as a blur.** 1:1 is not sacred: the red team already showed that the ruler claim is false in perspective (W9). Either earn 1:1 with a form that cannot be read as a cloud, or print a vertical scale and bring the mass down to where it is dense and close.
3. **Give the mass sand's own geometry at every distance:** crests, slip faces, granular material, strata and cast shadow. A blur reads as weather in any colour.
4. **Begin with one.** Show the visitor's own trip, alone and whole, before the thousands (board 3). Let the hand make at least one change of scale without a cut (board 4).
5. **Ask for a guess before a reveal.** One drag, skippable, before the second hold (R6 §0; board 6).
6. **Keep the felt moments quiet.**
   - No readouts during a hold.
   - Code only after the rods settle.
   - The works lit and visible when the index names them.

**One direction they did not dare: make the dune the mathematics.**
- **The fact.** With cost = distance, the loop's prices, written as a soft c-transform over the ground, never slope more steeply than 1. That is a sandpile at the angle of repose (Evans; CM §7.5, verified at slopes of 0.840 rising to 1.0000 as β grows; R3 P8). The first pass killed it as a toggle and kept one sentence of it.
- **The build.** Make the world's mass from it.
  - While the visitor holds, the prices rise into a real dune whose slip faces stand at exactly that angle.
  - After their move, the work it made stands as a heap with faces at the angle of repose, over the place whose jobs were taken.
- **Why it works.** It reads as sand because it obeys the law sand obeys, and a mathematician sees Monge's prices as a sandpile.
- **Check it first on the road metric.** Road distance is never shorter than the straight line, so the slope over the ground can locally exceed 1. Draw what is modelled differently from what is measured.
