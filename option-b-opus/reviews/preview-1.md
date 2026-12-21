VERDICT: KEEP

# Preview gate, review 1: Option B, preview builder hire 1 of 2

The owner's reviewer, 21 December 2026. One verdict, on the builder of `preview/index.html`.

**What I read, whole:**
- The rules: `../BRIEF.md`, `OPTION.md`, `../prompts/preview.md` and `../prompts/gate.md`.
- The concept: `CONCEPT.md` §0 to §4 and §9 to §11, with the decisions after the red team; `PRINCIPLES.md`; the opening of `BUILD-PLAN.md`.
- The work: `preview/index.html` (773 lines), `preview/NOTES.md`, `preview/data/CHECK.md`, `mockup-1.png` to `mockup-4.png` and `shot.png`.
- The critiques: `critique/preview-juror.md` and `critique/preview-tester.md`.
- The bar: from `../references/BOARD.md`, the ranking, "What is a cliché now" and "The level to reach", with the Persepolis, Messenger, Gaia DR4 and Life Universe frames; round 1's `../../option-b-opus/shot-desktop.png`.

**Earlier rulings:**
- `owner-ruling-1.md`: the look comes first, and the owner judges by frames.
- `direction-1.md` fired a director whose awe was claimed in words.
- `direction-2.md` kept the next one, with fixes 1 to 9.
- `preview-look.md` chose look 2 and ordered grafts 1 to 7 and drops 1 to 8. That list was this builder's brief, and I judged against it.

**What I ran.** Everything is in `_scratch/gate-preview-1/`.
- `shootx.mjs` is the look gate's copy of `../tools/shoot.mjs`, with a held mouse button (`down`, `up`).
- **Run A**, a first-time visitor at 1440 × 900: 52 frames over 90 s (`a-*.png`; sheets `sheet-a1.png` to `sheet-a5.png`).
  - I held the button for 10.5 s when invited (32.5 to 43 s).
  - I dragged when the move asked for a drag (55 s).
  - I held again for 7.5 s (61.5 to 69 s).
- **Run B**: `?beat=4`, a 2.5 s hold from 3.5 to 6 s (`b-*.png`, `sheet-b.png`).
- **Both runs:** no errors and no failed requests; 60 fps on ANGLE, RTX 4060 Laptop.
- **Measures:**
  - the look gate's `shade.py` on nine frames and three mockups;
  - the heap's colour in `a-41s`;
  - `crops-gate.png`: 2× crops of the faults;
  - `bars.png`: round 1, four board frames and the four mockups side by side.
- Times are seconds from navigation. The page's own clock starts about 1.4 s later.

## Awe check

What the owner would feel in run A:

- **0 to 3 s** (`a-1s` to `a-3s`). A dim, rippled plain at sunrise and one cobalt bead. Its trip draws itself across the plain. It is quiet, and nothing has happened yet.
- **3.6 to 10 s: the first shock.**
  - The ground under the bead drops into a round black hole kilometres wide (`a-3.6s`, `a-4.5s`).
  - Then hollows open outward to the horizon: black pits and lit crescents (`a-6s`; `a-8s`, which is `mockup-1`).
  - I have not seen this on a screen. It is vast and strange, and it happens to the visitor's own grain. The owner would stop here.
- **12 to 16 s.** The eye rises until the grain is a speck in a sea of scalloped hollows (`a-16s`).
  - This is the strongest image this option has made.
  - In `bars.png` it holds its own as a picture beside the board's frames. Beside round 1 it is another kind of thing.
- **18 to 31 s: the spell breaks.** This is the real morning, seen from high (`a-20s` to `a-30s`).
  - The near land is soft and blotched like camouflage, with sand mountains behind it.
  - A blue route climbs a valley, and a blue pole runs off the top of the frame.
  - L1 to L3 call the land a price and give the trip as 34.2 km. The picture shows neither. The visitor reads instead of feeling.
- **32.5 to 42 s: the hold.**
  - Under the hand, the whole land breaks into hollows (`a-35s`). This is the second shock, and the best use of the hand in this option.
  - The eye falls into the grain's own hollow with no cut (`a-36.5s`), and beads rain down the wall (`a-38s`).
  - The view settles on a lit wall over a dark floor, with a grey heap and three unlabelled blue lines (`a-41s`, which is `mockup-3`).
  - The fall is felt. The proof is a textbook figure laid over a photograph.
- **43 to 53 s.** Let go, the land becomes pale sand mountains under a navy sky, like moonlight, while L4 to L6 play (`a-46s` to `a-52s`).
- **54 to 81 s: the move and the crater.**
  - The words say "Drag a town's jobs somewhere else." My drag did nothing (`a-55.2s`, `a-56.5s`). Then "Moving jobs for you." (`a-58s`).
  - The camera then looks steeply down, with no horizon, at a soft funnel (`a-60s`).
  - Held again, the scallops read as forms hanging from a ceiling (`a-67s`).
  - The crater, which the concept calls the image of its revelation, does not land.
- **82 to 90 s.** A smeared, sand-coloured map of building footprints, with a dark card at the right (`a-88s`, which is `mockup-4`). It can be read, but nobody would stop for it.

**Run B: a short hold.**
- A 2.5 s hold breaks the land (`b-5.8s`), but the eye never falls, and the land slumps back (`b-7s`).
- L4, L5 and then L6 ("…fell exactly as far as it went") play over the real morning (`b-10s` to `b-15s`), and the move begins (`b-17s`).
- A first-time hand that presses to see what happens skips the revelation, and is then told it saw it.

**Honest feeling.**
- There is awe twice: at first light, and when the hand breaks the land. In between and after, there is confusion or flatness.
- The first sight passes the owner's own test: "whichever way it look real and give the user shock & awe".
- The revelation does not. Today it would have to be explained to him, as the juror says.

## Why KEEP, not FIRE

- **The core is right, and it is built.**
  - Two moments must carry the owner: first light under one grain, and the hand that breaks the whole land.
  - Both are the strongest this option has made, and they look like the concept's frames F02 to F07, not like a demo.
- **The look gate's orders were followed.** Grafts 1, 2, 5, 6 and 7 and drops 1 to 5 are done. I checked each in the code and in the frames:
  - **Begin with one:** the bead and its whole trip come before the ground opens (lines 86 to 88 and 656; `a-3s`).
  - **The fall with no cut:** `crossing()` runs through HIGH, MID and CHAMBER (lines 533 to 538).
  - **A lawful dawn:** a soft minimum of the plain and straight cones, each shifted by one constant, opened in DF2's order (lines 85 to 88, 163 to 167 and 178). The look gate killed the east-to-west front, and it is gone.
  - **Exact held land:** the closed form, read through 3 × 3 labels, with 0 misses in 200,000 points (CHECK.md).
  - **The data:** regenerated byte for byte from DF2 (CHECK.md).
  - **CHAMBER by the concept's rule** (lines 511 to 518):
    - the lit far wall fills about half of `a-41s`;
    - the triangle's four points sit inside a 60 px margin.
  - **Shadow lit by the sky:** hue 264° to 280°, chroma 0.030 to 0.045 at every rest I measured. The 512 view (`a-16s`) is just under, at 0.026.
  - **The sun on today's path:** 6° from first light, 20° at HIGH, 16° in the chamber.
- **It is honest.**
  - Every number on screen matches CHECK.md: the tester's table, and my frames `a-28s`, `a-60s` and `a-74s`.
  - The note at top left says what is staged.
  - NOTES.md lists its own weak spots, and they are the ones the critics found.
  - Outside `preview/` the builder wrote only its scratch, the old CHECK.md moved to `Delte_This/`, and its replies to the owner.
- **What fails is staging and craft, not the idea.**
  - Each failure below is one of: a camera rest, the order in which lines are drawn, a few lines of input handling, or shading in the same page.
  - A replacement told all this would rebuild this page around the same land, and arrive here a day later.
- **But the builder stopped too early.**
  - The role says: "If a frame is merely fine, improve the preview and capture again." `mockup-3` and `mockup-4` are not frames a person would stop for, and NOTES.md admits it.
  - A short hold and a drag at the move were never tried.
  - The fixes below are that unfinished work.

## Evidence

- **The frames:**
  - run A, `a-1s` to `a-90s`, with sheets `sheet-a1.png` to `sheet-a5.png`;
  - run B, `b-3s` to `b-17s`, with sheet `sheet-b.png`;
  - the builder's `mockup-1.png` to `mockup-4.png`;
  - `bars.png`.
- **The faults, in `preview/index.html`:**
  - **The level comes too late.** It is drawn only once the thread stands at full height: `if (H.stand > 0.97)`, line 690.
  - **A release ends the beat, fall or no fall.**
    - A hold longer than 1.2 s counts as used, so the autopilot never rescues it (lines 605 and 642).
    - On release, the fall runs backwards (line 681).
    - The words and the next beat follow anyway (lines 692 to 694).
  - **The move has no drag handler,** but its words ask for a drag (lines 696 and 701).
  - **Beat 3 stays at HIGH** (line 672). The thread, 34.2 × 0.6745 = 23 km tall, leaves the frame (line 674).
  - **The seam in the first sight** comes from `hS()`, which switches hard from the fine shadow bake to the coarse one (line 203). See `crops-gate.png`, top.
  - **The shelf at top right of `shot.png`** is the cap's flat top (`softmin2(…, uCap)`, line 177), drawn as sand and seen edge-on as a mesa. Beside it is a peak with a stepped flank (`crops-gate.png`, second).
  - **Crest teeth:** in the chamber (`a-38s`; `crops-gate.png`, third) and on the far crests at HIGH. There is also a flat band along the left horizon of the 512 view (`a-16s`; `crops-gate.png`, bottom).
  - **The navy sky at a 16° sun:** the exposure falls to about 0.43 (line 730) while the sky keys stay dark (lines 477 to 481).
  - **The heap is not lit like sand in shadow.** In `a-41s` it measures L 0.48, hue 38°, chroma 0.013: neutral grey. The floor beside it measures L 0.26, hue 265°, chroma 0.047: sky-lit. So the heap reads as a foreign object.
  - **The WORK rest** (lines 523 to 525) looks down at the moved real morning on the coarse field, smoothed by 0.26 km. Its folds lie across the street as dark stains (`a-88s`).
- **Shadow measures** (`shade.py`; hue in degrees, then chroma):

  | Frame | Hue | Chroma |
  |---|---|---|
  | `a-4.5s` | 276 | 0.033 |
  | `a-8s` | 280 | 0.030 |
  | `a-16s` | 280 | 0.026 |
  | `a-28s` | 273 | 0.032 |
  | `a-35s` | 274 | 0.031 |
  | `a-41s` | 268 | 0.043 |
  | `a-48s` | 264 | 0.045 |
  | `a-60s` | 269 | 0.036 |
  | `a-67s` | 269 | 0.035 |

- **Not checked by me:**
  - 1920 × 1080, Next and Back, and the keys (the tester covered these, and I rely on `critique/preview-tester.md`);
  - weaker GPUs (the preview has no quality scaling, and the role does not ask for it).

## Required fixes

The next agent must do all of these, in this order. When done:
- capture the four mockups and `shot.png` again at 1440 × 900, and view each;
- re-run runs A and B with the same actions (copy `shootx.mjs`, `shade.py` and `run-gate.sh` from `_scratch/gate-preview-1/` into your own scratch, then `sh run-gate.sh` there), and show that the fixes hold.

The critics' critical and major findings are folded in below. Where I name one, its own fix text is binding too.

**A. The revelation is witnessed** (`mockup-3`)

1. **The meeting happens on screen** (juror C1).
   - Draw the level from the home across the hollow first, while the grain slides down the wall.
   - Then raise the thread from the floor, so that its tip visibly arrives at the level and stops on it.
   - Hold that still for at least 1.0 s, with nothing else moving.
   - **Check:** a strip of 4 frames a second, from the start of the slide, shows the level before the thread starts to rise, and the tip on the level for at least four frames.
2. **L6 carries the two numbers** that the concept's own sentence carries (CONCEPT §10): *"…ran straight down {2.0} km and fell {2.0} km."* The values are in CHECK.md: 2.038 and 2.039.
3. **The heap reads as sand** (juror m1; look gate graft 3).
   - In shadow it takes the floor's sky-lit colour: oklch hue 220° to 300°, and lightness within 0.1 of the floor beside it. In sun it takes the lit sand's colour.
   - It settles as a cone at 34° with a point, not as a rounded blob.
   - On the way down and back up, beads must not read as white flakes (`a-38s`, `a-44s`).
   - **Check:** measure as in this review's Evidence.
4. **A new `mockup-3`** with fixes 1 to 3 in it. It must stop the owner without the caption.
   - If it still reads as a diagram, make the lines thinner, or the triangle smaller in the frame so that the far wall dominates, or both.
   - Keep all four points inside a 60 px margin.

**B. The hand is never lied to**

5. **A short hold still reaches the revelation** (juror C2; tester M1).
   - Once a hold has lasted 1.2 s, finish the descent, the pour, the slide and the meeting even if the hand lets go. Hand the rest to the autopilot with "Holding it for you."
   - Let the land slump only after the meeting has been held for 1.0 s.
   - Show L4 to L6 only after `H.reached` is true and `H.stand` has reached 1.
   - On the second hold, show the answer only once `H.hp` has reached 0.97.
   - **Check:** run B again (a 2.5 s hold). Its frames show the chamber and the meeting, and only then L4 to L6.
6. **The move's words are true** (juror M3; tester M2). Either:
   - open beat 5 with "Moving jobs for you." and drop the invitation to drag, or
   - let any drag start the timed move at once.
7. **"Rise above your grain"** (beat 2's line under the beat; juror m4) must not be an order the hand cannot follow. Either:
   - word it as what happens, or
   - let the wheel and ↑ drive the rise, completing it by itself after 4 s idle.
8. **Space after Next** (tester m1). After a mouse click on Next or Back, take the focus off the button.

**C. The frames the owner sees first are clean** (`mockup-1`, `mockup-2`, `shot.png`)

9. **No seam in the first sight** (juror M5).
   - In `hS()`, blend the fine bake into the coarse one over the outer tenth of the fine bake, instead of switching.
   - **Check:** a 2× crop of the new `mockup-1` at the same place shows no straight edge across the lit face.
10. **No plateau, shelf or stepped peak at any rest** (look gate drop 6; direction-2 fixes 2 and 4(a); NOTES.md weak spot 2).
    - Either draw the capped floor as its own pale material (the salt flat of fix 4(a)), so that it reads as a floor and not as a cliff, or keep it out of frame or deep in haze at LOW, HIGH and the crater.
    - Remove the stepped flank of the peak beside the shelf, and the flat band along the left horizon of the 512 view.
    - **Check:** at 2× zoom, the new `mockup-1`, `mockup-2` and `shot.png` show no straight land edge longer than 5% of the frame's width.
11. **Crests without teeth** (juror M5; tester m6).
    - Widen or supersample the shadow's edge.
    - If the teeth are steps of the far mesh, make the far mesh finer.
    - **Check:** 2× crops of ten crests in the new `mockup-2` and `mockup-3` show no periodic steps.
12. **The note at top left is one line,** as the role asks for "one small line" (juror m3). For example: *"Preview: the land is the price of a trip to work, computed from the real road network; first light, sky, haze, ripples and the heap are staged."*

**D. The middle shows what it says**

13. **The trip stood on end is in frame** (juror M1).
    - For the last 6 s of beat 3, fly to the concept's TRIP rest: side-on to home and job, D = max(0.75 L, 1.6 T), the eye at mid-height (CONCEPT §3).
    - While L3 shows, the thread's foot, its tip and the home's level are inside the frame with a 60 px margin.
14. **The real morning is not smeared** (juror M2).
    - At HIGH, no land in frame may have field cells over about 3 px. Either compose farther away, or lay the 47 m tile under the foreground.
    - Keep the city's floor and both walls of the valley in frame while L1 and L2 show.
    - Darken the foot under the words until L1 to L3 read clearly. The juror measured 2.4:1.
15. **The sky is blue, not navy, at a 16° to 20° sun** (juror m2). Tie the sky's exposure to the sun, so that the release frames (`a-46s` to `a-52s`) read as morning (CONCEPT §4.4).
16. **The crater reads as the hole the move made** (juror M4).
    - Frame the second hold from HIGH with the horizon in frame, as F13 was framed, with downtown high on the crater's wall.
    - When the land answers the move, add one sentence in the concept's terms (CONCEPT §0.3): a job nearby makes the trip to work cheaper, so the land falls where the jobs go.
    - **Check:** in the held frame, the crater's rim and the horizon are both in frame, and nothing reads as hanging from above.

**E. Where the work opens** (`mockup-4`)

17. **A frame a person would stop for** (juror m5; NOTES.md weak spot 5).
    - Give the work land fine enough that no fold reads as a stain. Either:
      - lighten the land's own shading at WORK, so that the plinths and the cut line carry the contrast, or
      - pack a fine tile around Kennedy, as DF2 had (2048² over 8 km, CONCEPT §0.6).
    - Keep the sun at 30°, so that each plinth casts a crisp shadow. The record card may stay.
    - **Check:** the stone spans at least 35% of the frame's width, with at least 80% of it in sun (P7 check 1), and no stain darker than the plinths' shadows crosses the corridor.

**F. Files**

18. `preview/NOTES.md` in five lines, as the role asks. It now has 29.
19. In `preview/data/CHECK.md`, write *"3,509 footprints, 3,502 with area"* (tester m7).
20. Give `hS()` a single return, so that the shader compiler's warning goes (tester m2).

**For the owner's showing.**
- Until these fixes land, the frames to show the owner are `mockup-1` and `shot.png`.
- `mockup-3` and `mockup-4` would each need an explanation.
