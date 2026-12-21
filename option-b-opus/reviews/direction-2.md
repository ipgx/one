VERDICT: KEEP

# Direction gate, review 2: Option B, director hire 2 of 3

The owner's reviewer, 20 December 2026. One verdict, on the director.

**What I read, whole:**
- The rules: `../BRIEF.md`, `OPTION.md`, `../prompts/gate.md`, `../prompts/director.md` and `../prompts/preview.md`.
- The work: the three concepts, `concepts/red-team.md` (RT2), `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md`.
- The bar: from `../references/BOARD.md`, the ranking, "What is a cliché now" and "The level to reach", with the Persepolis and Tokyo-sky frames; and round 1's `../../option-b-opus/shot-desktop.png`.
- The pictures: all eighteen frames and both sheets in `concepts/look/final/`.
- The raw outputs in `_scratch/director-final-2/`: `world-output.txt`, `world.json`, `lipcheck`, `homes-h`, `routes`, `skytest2`, and `part3.cjs`, where the pour is made.

**Earlier rulings:**
- `reviews/direction-1.md` fired hire 1 because the awe was claimed in words: their own model showed a dark ceiling at 5 s and a beige lump at 12 s.
- `reviews/owner-ruling-1.md`:
  - the look comes first;
  - the director renders the true and the stretched versions at 5 s and 12 s;
  - the owner sees the frames;
  - nothing is built before the owner approves.

**What I checked:**
- **The numbers reproduce from the raw output.**
  - 499 strict minima against 511 centres, a median 0.09 km apart.
  - The guess: 7.80, 7.71 and 7.70 km at β = 2, 5 and 10, a spread of 1.27%.
  - The crater: its floor 4.26 km from the drop, 92.6 km across, downtown 39.5 km of price above it.
  - Held: the median trip falls 0.998 of its length, 72% at 0.95 or more, and no trip falls farther than it travels in any of the four states.
  - 81% of trips stay in their own place in the β = 2 table (`world.json`, `loop.base2.stay`).
- **The law at dawn.** `world-output.txt` logs dawn slopes up to 16.7. `lipcheck.cjs` pairs land with land only and finds 0.9987: the 16.7 is land against sea, as pitfall 21 says. The dawn field is a soft minimum of a constant and 1-Lipschitz functions, so the law also holds by proof.
- **The held land is the transport's own picture.** With walking priced as driving, the held land is exactly min_j(|x − c_j| − g_j): a cone at slope 1 around each place, an Apollonius diagram. The visitor's held trip, running straight down and falling its whole length, is one of Evans's transport rays. It is true, and deep enough for a specialist.

**What I ran:**
- **The director's look model** (`look3.html`), with their own views: L00, L02, L05, H-held, M10 and X-high. I shot them with `../tools/shoot.mjs` at 1440 × 900 into `_scratch/gate-direction-2/re-25s.png` to `re-50s.png`, sheet `re-sheet.png`.
  - Each matches its final frame: F01, F02, F04, F07, F10 and F13.
  - 61 fps on the RTX 4060 Laptop; the only error was a missing favicon.
  - The frames are honest.
- **`_scratch/gate-direction-2/frames.py`** measures the colour of shadowed land in a frame. **`crops.png`** holds 2× crops of the crests, the world's edge and the pour.
- **Caveat:** the look model draws stills of computed states and nothing moves in it. I judged the opening's motion from the sequence F01 to F06.

## Awe check

What a first-time visitor sees, beat by beat, in the director's frames at the director's rests:

- **0 to 1.5 s (F01).** A rippled desert at sunrise to every horizon, a gold band of sky, one blue point and a name. It is calm and complete, but seen before: ripples of one wavelength and a hard horizon line read as a shader desert. No awe yet.
- **1.6 to 7.5 s (F02 to F05).** The ground under the blue point drops into a hollow kilometres wide. Then hollows open outward, crest after crest, to the horizon.
  - In motion this is new: a desert forms itself around your point in six seconds.
  - In a still, F02's hollow is a flat dark-brown field across the middle of the frame.
  - The preview's look-2 agent found the same: "In a still, the dune sea can pass for an ordinary desert: the opening is an event only in motion" (`preview/look-2/NOTES.md`).
- **8.6 to 17.6 s (F06, F07).** First the held dune sea, with far mountains in haze. Then the visitor rises by their own wheel and sees a sea of scalloped hollows to the horizon, finer over the city. F07 is the strongest frame this option has made: strange, vast and true. Awe lands here.
- **18 to 47 s (F08 to F10).** The land slumps into one valley between colossal walls, and reads more as an alpine range than as a desert. The trip stood on end and the chamber's right triangle are clear, but they are diagrams laid over terrain.
- **About 117 s (F13).** The crater: one great cone falling into a hole among the hollows. Shock.

**Honest feeling:**
- Intrigue at once. Real strangeness by 5 to 8 seconds, if the motion reads. Awe at the sea of hollows and at the crater.
- Between those, the real morning looks like CG mountains with blue lines on them.
- Beside round 1 it is another kind of thing.
- Beside the board's top ten it is not there yet in craft. But it carries more of the board's mechanisms than anything this option has made:
  - one true thing computed live;
  - it begins with one;
  - the hand makes the change of scale;
  - this visitor's minute and today's sun;
  - a guess;
  - a mark that travels;
  - few words.

**Why KEEP and not FIRE:**
- **The look was solved in pictures.** Hire 1 was fired for awe claimed in words. This director rendered fifteen frames at the exact rests, plus the owner's comparison (X04, X06, X08), and judged them honestly: F15 is "acceptable, not great", F08 "reads as mountains", F02 is "dark inside".
- **The last gate's orders were followed.** They did every "do differently" in `direction-1.md`, including the one direction hire 1 did not dare: the land is the loop's price, at the angle of repose.
- **No wound was ducked.** Every RT2 wound has a measurement or a reason. The two partial rejections (W3's spacing ratio, W5's low sun) are argued with numbers that reproduce.
- **What still fails can be repaired.** It is composition and craft: the first hollow's light, the world's edge, the crests, the pour, the shadow colour and the far land. Each is a number or a decision the next agent can make.
  - A third director, told all this, would rebuild these same documents around the same core.
  - The gate's rule: do not fire for flaws the next agent can repair.
- **The owner judges next.** The owner sees the frames before anything is built (RULING item 4), so the owner is the next judge of awe.

## The direction gate's questions

1. **Strongest or safest?** The strongest: the mathematician's concept, pushed one step to "the land is the price" (CONCEPT §0.2, §0.3).
2. **The strangest true version?** Yes. Every crest, slip face and hollow is the loop's output, and the one inequality that makes it sand holds in every frame.
3. **The first five seconds?** A sunrise desert, then the ground opens under the visitor's point and hollows spread to the horizon. It stops a juror only in motion (fixes 1, 2 and 7).
4. **Is the revelation real, and felt?** It is real. It is felt in the hold (the land breaks into hollows and your trip falls its length) and in the move (the crater). Captions name it: L1, L2, L4 to L6, L11. Acceptable.
5. **Is the visitor needed?** Yes:
   - a home dealt by their minute;
   - the hand's rise;
   - two holds, a move and a guess;
   - the struck step;
   - the mark and the share link.
6. **Are the principles binding?** Yes, each with a hook that can fail. P3's pour check is ambiguous (fix 5).
7. **Is the plan exact, and can it hold 60 fps?** Exact to the line. A budget of 5 to 12 ms a frame is plausible; the dawn's field updates are the risk (fix 9).
8. **Was any wound ducked?** None. One accepted fix is not met in the frames: the shadow colour (fix 6).
9. **Does the real work live inside the world?** Yes:
   - the name and role are on screen from the first frame;
   - *Index* is the second Tab stop;
   - every record is cloned from plain.html;
   - the works are cut and fill at their real places (F14).

## Evidence

- **The core:** CONCEPT lines 36–49 (the land is the price), 121–147 (the revelation), 171–179 (first light) and 413–415 (the lawful dawn).
- **The decisions:** CONCEPT lines 647–731. The owner's comparison and the choice of true slope are lines 95–107.
- **The frames:**
  - the director's: `concepts/look/final/F01` to `F15`, `X04`, `X06`, `X08`, `SHEET-final-arc.png` and `SHEET-owner-comparison.png`;
  - mine: `_scratch/gate-direction-2/re-sheet.png` and `crops.png`.
- **The faults:**
  - **The first hollow.** At 2 s (F02) it is one dark field. CONCEPT line 628 names the risk, and its fallback is to raise the sun's starting altitude to 6°.
  - **The world's edge.** In F07 (top left), F08 (top left) and F15 (right) the world ends in a flat table edge. F08 also shows a row of vertical posts along it (`crops.png`, top right and bottom left).
  - **The crests.** F07, F08, F09, F12 and F13 have sawtooth teeth on every crest (`crops.png`, top left).
    - CONCEPT line 107 names the stepping.
    - BUILD-PLAN §2.6's remedy, the horizon map and the tile, does not reach views beyond the 24 km tile. Most of HIGH and the crater lie there.
  - **The pour's look.** In F10 it is a loose scatter of white spheres over a dark floor (`crops.png`, bottom right).
  - **The shadow colour** (`frames.py`).
    - At dawn (F01 to F06) shadows are olive: oklch hue 60° to 86°, chroma 0.012 to 0.036.
    - At a 20° sun they are blue but faint: chroma 0.016 to 0.022.
    - CONCEPT line 276 promises "blue to violet … never neutral grey", and RT2 W9's accepted fix asked for chroma 0.06.
  - **The far land.** 12.7% of the land, in the real morning and held alike, stands above the highest home's price.
    - It rises to 50.7 km of price (34 km drawn) in the real morning, and to 45.2 km (30.5 drawn) held. Measured on `hf-base01.f32` and `hf-base2.f32` against `homes-h-output.txt`.
    - It makes F08, F09, F11 and F15 read as an alpine range. That is the director's own reason for rejecting the ×2 stretch: "mountains painted sand-coloured" (CONCEPT line 105).
  - **The pour's truth.** The documents and the model disagree.
    - P3 (PRINCIPLES lines 79 and 85) and CONCEPT §3 B4 (line 208) send each grain to its held job.
    - BUILD-PLAN §2.7 (line 167) and the look model (`part3.cjs` lines 126–128) send it to the hollow its home's land falls to.
    - The two differ. The land's hollows hold their own homes 67% of the time (`ownPlaceHeld` 0.671), against the table's 81%. The default home lives in place 91, and its land falls to place 180.

## Required fixes

The next agent must do all of these. Fixes 1, 2 and 4 come first: they decide the first sight and the resting state, and the owner should see their frames.

1. **The first hollow reads as a hole in a still.**
   - At 2.2 s, the hollow's sunlit inner wall and its lit rim are in frame, with at least 20% of the land inside the rim in direct sun.
   - First turn LOW so that the sun stands to the side: the view's azimuth 70° to 120° from the sun's. One inner wall is then lit and the other in shadow. If that is not enough, use the concept's own fallback: the sun at 6° from 1.6 s.
   - Add to A5: shown the 2 s still alone, two of three strangers answer "what just happened to the ground?" with "it opened" or "a hole".
2. **The world never shows its edge.**
   - No rest shows the box's edge or the skirt's end as a straight line, a plateau or posts.
   - Drop the land by the Earth's curvature in the vertex shader: d²/2R from the eye, R = 6,371 km. That is 0.2 km at 50 km and 0.8 km at 100 km.
   - Carry the skirt past the horizon at every rest, and remove whatever draws the posts.
   - Let aerial perspective dissolve the land into the sky at the horizon, with no hard line.
   - Add to A30: at LOW, HIGH, TRIP, CHAMBER, WORK and RETURN, no straight land edge longer than 5% of the frame's width, seen at 2× zoom.
3. **The crests are clean at every distance.**
   - No sawtooth or stair-step along crests at HIGH, TRIP or the crater.
   - Find the cause in the build: the look model ray-marches its shadows over the 0.2 km field. Remove it with one of:
     - the horizon map with a soft, filtered edge;
     - a 2048² land field;
     - for normals and shadows only, the held closed form: the soft minimum over the nearest places of |x − c_j| − g_j. DF2 matched it to a median 0.012 km, and P1 allows texture in shading.
   - Add to A30: 2× crops of ten crests at HIGH and at the crater show no periodic steps.
4. **Decide the far land in pictures.** About an eighth of the land, where no trip starts, stands up to 34 km tall and turns the real morning into mountains. Choose one option, render it at HIGH (the real morning), TRIP and RETURN, and show the owner the result beside F08.
   - **(a) Cap it lawfully.**
     - H′ = softmin₂(H, H_cap), with H_cap the highest home's price plus 2 km. A soft minimum of a constant and a 1-Lipschitz function keeps the law, and no home's price changes.
     - Draw the capped floor as its own material, for example a pale salt flat.
     - Say it once in the mathematics band: *"Where no trip starts, I stop the price at {x} km."*
     - Re-pin T-land and T-gauge.
   - **(b) Keep it, and recompose.** TRIP, the chamber's backdrop and RETURN keep the far land to at most 15% of any frame, in haze.
   - **Check, either way:** three strangers call the HIGH real-morning frame a desert or dunes, not mountains.
5. **The pour is true, and looks like sand.**
   - **(a) Make the documents say one thing**, and let `pourAudit()` test that thing. Choose one:
     - **(i)** Each bead goes to its grain's held job in the chain. Each heap then holds its place's held trips, as P3 says, and some beads slide over a crest.
     - **(ii)** Each bead goes to the hollow its home's land falls to. P3's sentence and check then say so, and P3's evidence rests on its count and jobs-total checks.

     I recommend (ii): it is what the look model drew, and it agrees with the visitor's own held trip. Edit CONCEPT §3 B4, P3 (PRINCIPLES lines 79 and 85) and BUILD-PLAN §2.7 together.
   - **(b) A heap, not a scatter.**
     - Beads touch and stack into a cone at 34°, its radius set by the count.
     - They are shaded with the sand's light and a contact shadow, and are never brighter than the lit sand around them.
     - Check: three strangers call it a heap of sand.
6. **Shadow lit by the sky, and measured.**
   - At every rest, dawn included, the mean oklch hue of shadowed land lies between 220° and 300°, with chroma at least 0.03.
   - These bounds are calibrated on the board: the Tokyo-sky frame measures 258° at 0.031, and Igloo 266° at 0.028.
   - Add the measure to A30, with `_scratch/gate-direction-2/frames.py` as its reference, so it can fail.
7. **The opening is not a shader demo.**
   - F01's successor has the two ripple bands of §2.6, glints that read as sand rather than as diamonds, and no hard horizon line (fix 2).
   - A30 judges the 0.5 s, 2 s and 5 s frames beside the board's Persepolis and Tokyo-sky frames, not only beside round 1.
8. **Four small fixes to the documents.**
   - **(a) L0.** The documents say L0 = 3.5 km of price, but DF2's fields and T-dawn's "44%" used 3.44 (`world-output.txt`). Pick one value and re-pin T-dawn.
   - **(b) Persepolis.** Strike the claim that F04 "stands beside the board's Persepolis frame" (CONCEPT line 82) until a build frame earns it.
   - **(c) L6 and the live region.** They say the held trip runs "to its place". For a third of homes, the land's hollow is not the place the chain assigns (pitfall 27). Say *"down to the hollow below your home"*, and never call it the visitor's job.
   - **(d) One drop point.** The autopilot's B is (13.681, −37.809), but A4 and A11 use (13.7, −37.6). Use one point.
9. **Time the dawn early.**
   - The dawn makes ten fields a second, each with a 16 MB seed upload and a horizon map.
   - In step 3's T2 timing, if any dawn frame takes longer than 20 ms, splat the seeds on the GPU from a compact vertex buffer instead of uploading a full 1024² RGBA32F grid.
   - A31 decides.

**For the owner's showing:**
- The frames to show are `concepts/look/final/SHEET-final-arc.png` and `SHEET-owner-comparison.png`.
- The known faults in them are fixes 1, 2 and 4: the first hollow's darkness, the world's edge, and the far land's mountains.
