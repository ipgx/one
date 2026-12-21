**No critical findings. The preview runs clean at 60 fps at both sizes. Every beat can be reached with Next and Back, every number on screen matches CHECK.md, and nothing was written outside `preview/` against the rules. Two major findings, both in the words around the hand: a short hold ends the hold step with a sentence about a fall the visitor never saw, and the move step asks for a drag that does nothing.**

# Preview tester: Option B preview

Tested on 21 December 2026 at `http://localhost:4180/round-2/option-b-opus/preview/`, at 1440×900 and 1920×1080, with `../tools/shoot.mjs` (six runs). I also used a probe of my own, `_scratch/preview-tester/probe.mjs`: the same headless Chrome with the same flags. It adds a held mouse button, held keys, a read of the page's state every second, console warnings and HTTP status codes. All frames and logs are in `_scratch/preview-tester/`.

## 1. Console errors and failed requests

- **shoot.mjs:** `errors: []` and `failed: []` in all six runs.
- **Probe:** 0 errors, 0 exceptions and 0 responses of 400 or above. Each run logs 1 to 3 warnings, all the same shader-compiler one: `THREE.WebGLProgram: Program Info Log: … warning X4000: use of potentially uninitialized variable (f_hS)` (or `f_hSLod0`). They appear at the first frame and the first time the grains and the plinths are drawn (finding m2).
- **Requests.** The page loads five files, all with status 200 and all inside the option folder:
  - `vendor/three/build/three.module.js`
  - `preview/data/repose.js`
  - `preview/data/repose.json` (1.91 MB)
  - `plain.html`
  - `films/nli/assets/fonts/JetBrainsMono-400.woff2`

  Nothing leaves localhost. The page writes nothing: no storage, no cookies, no POST.

## 2. Frame rate and renderer

- **Renderer:** `ANGLE (NVIDIA GeForce RTX 4060 Laptop GPU, Direct3D11)`, WebGL2. Headless Chrome caps the frame rate at 60, so I could not measure any headroom above 60.
- **End of each shoot.mjs run:** 60 or 61 fps in every run.
- **Per beat.** The probe sampled every second, from 4.5 s after loading:

| Beat | 1440×900: mean / lowest fps, worst frame | 1920×1080 |
|---|---|---|
| 1 First light | 58.9 / 52, 66.5 ms | 59.1 / 54, 33.6 ms |
| 2 One of 512 | 57.8 / 49, 66.5 ms | 60 / 60, 17.1 ms |
| 3 The real morning | 60 / 60, 33.3 ms | 60 / 60, 33.3 ms |
| 4 The hold (with the hold itself) | 60 / 60, 17.4 ms | 60 / 60, 17.3 ms |
| 5 The move (with the second hold) | 60 / 60, 17.3 ms | 60 / 60, 17.2 ms |
| 6 Where the work opens | 60 / 60, 17.2 ms | 60 / 60, 17.1 ms |

- **Start.**
  - The first frame comes 1.4 to 1.5 s after the page is opened, and takes 1.25 to 1.35 s to draw.
  - For about a second after that, frames take 100 to 370 ms.
  - From about 4.5 s on, the page holds a steady 60 fps (finding m3).
- **125% display scaling.** I also ran 1920×1080 at 125% scaling, a 2400×1350 drawing buffer. It held 60 fps through beats 2 to 4 and the hold. First light dropped to 47 fps at its lowest.
- **Not tested:** weaker GPUs. The preview has no quality scaling, and the role does not ask for it.

## 3. Next and Back

- **Both directions, both sizes.** I clicked Next five times, then Back five times (frames `nb1440-*.png` and `nb1920-*.png`; caption crops in `strip-nb1440.png` and `strip-nb1920.png`). Steps went 1, 2, 3, 4, 5, 6 and back down to 1, and every caption was right.
- **The ends.** Next is disabled on step 6 and Back on step 1. Clicking either there does nothing.
- **Left alone.** The page plays all six steps by itself and reaches step 6 at 84.5 s after loading, about 83 s of play (`n1440-*.png`, `n1920-*.png`). This matches NOTES.md.
- **Keys.** The left and right arrow keys move between steps (probe g5).

## 4. Does the gesture work by drag?

- **A drag: yes, at both sizes, but the autopilot does the hold.** Test: `?beat=4`, a 0.3 s drag at 3 s (`d1440-*.png`, `d1920-*.png`).
  - The page counts the drag as a tap. It starts the autopilot hold at once and shows "Holding it for you."
  - What follows: the land breaks into hollows, the camera falls into the visitor's hollow, the grains pour, the grain slides, and the held trip stands.
  - The autopilot lets go after 9.5 s. Lines L4 to L6 follow, and step 5 starts 10.5 s later.
- **The visitor's own hold: yes.** Test: mouse button held down for 8 s (probe g2, frames `g2-*.png`). After the press:
  - at about 3 s, the land is almost fully held (0.95), and fully at 5 s;
  - at about 6.5 s, the camera is in the hollow and the grain has slid;
  - at about 7.5 s, the held trip stands.

  On release the land comes back. L4 and L5 appear after 3 s, L6 after 7 s, and step 5 after 10.7 s. The H key gives the same result (probe g5).
- **The second hold, on the move step:** a drag after the step's 7th second starts the autopilot hold. The answer line, L11 and L12 follow (probe g4).

## 5. Numbers on screen, against CHECK.md

The probe read this text from the page. It can also be seen in the frames.

| On screen | When | CHECK.md | Match |
|---|---|---|---|
| 262,144 trips to work | always | trips 262,144 | yes |
| "its hollow is one of 512" | step 2 caption | 512 places | yes |
| "Your trip, stood on end: 34.2 km. … the land rises 9.7 km." | step 3, at 9 s | 34.206; 9.656 | yes |
| "Moved 16,006 jobs 44 km. The total stays the same." | step 5, at 4.6 s | 16,006; 43.921; total unchanged at 262,144 | yes |
| "Held, the average trip is 7.8 km now. Before your move, 5.5." | after the second hold | 5.49 → 7.802 | yes |
| "the price stops 2 km above the highest home's" | top note | caps = highest home + 2 km | yes |
| Kennedy sheet: title, place, dates, status, role, lede | step 6 | copied from `plain.html#kennedy-blvd` when the page runs, so identical by construction | yes |

- **Monge, 1781.** This is not a data figure, so CHECK.md does not cover it. Its source is `research/04-science-and-math.md`.
- **Drawn but not printed.**
  - Kennedy footprints: CHECK.md counts 3,509, but the page draws 3,502 (finding m7).
  - Kennedy corridor: 3.03 miles. CHECK.md gives 3.031; my sum of the three drawn parts is 3.032.

## 6. Written outside preview/

These are the changes in the option folder outside `preview/` between the look gate (20 December, 23:46) and the builder's last write (21 December, 01:10). The later writes, `critique/preview-juror.md` and an entry in `OWNER-REPLIES.md`, are the juror's.

| Path | Time | What it is | Allowed? |
|---|---|---|---|
| `_scratch/preview-build/` | — | The builder's scratch, about 305 MB, mostly 4 MB fields | Yes, by OPTION.md |
| `Delte_This/preview-data-v1/CHECK.md` | 00:55 | The old CHECK.md, moved rather than deleted | Yes, by the house rule |
| `OWNER-REPLIES.md` | 01:08 | Appended | Yes, by the run's instructions |

- Nothing else changed. `index.html`, `plain.html`, `map.html`, `data/` and the rest of the site are untouched.
- In round-2's shared folders (I did not open the other options), the files that changed in that window are in `swarm-view/` and `zero-site/`. None of them is a preview file.

## Findings

### Critical
None.

### Major

**M1. A short hold ends the hold step with a sentence about a fall that did not happen.**

Evidence: probe g3, frame `_scratch/preview-tester/g3-12.5s.png`.

- **What I did.** I held the mouse button for 1.6 s on step 4. The same happens for any hold from about 1.4 s to 7.5 s.
- **What happened during the hold.** The land rose only part way (held to 0.64). The camera never fell, the grain never slid, and the held trip never stood.
- **What happened on release.** The step played its ending anyway:
  - "What came back is everything that matters besides distance…";
  - then "Held, your trip ran straight down to the hollow below your home and fell exactly as far as it went.", over the morning view seen from high;
  - then step 5, 10.5 s later.

  Nothing on screen asks the visitor to keep holding, and the whole event needs about 8 s of holding.
- **The second hold does the same** (probe g7). After a 1.6 s hold on step 5, "Held, the average trip is 7.8 km now…" appears although the held land never fully rose.
- **Fix.** In `holdDynamics`, let a release end the step only if the hold has finished: on step 4, `H.stand` has reached 1; on step 5, `H.hp` has reached 0.97. On an earlier release, hand the rest to the autopilot as `tapHold` already does ("Holding it for you."), or show the invitation again with "Keep holding."

**M2. The move step asks the visitor to drag, and a drag does nothing.**

Evidence: probe g4, frame `_scratch/preview-tester/g4-3.4s.png`.

- **What the page says.** Step 5 opens with "Drag a town's jobs somewhere else. The total stays the same."
- **What I did.** Drags at 1.8 s and 5.1 s into the step changed nothing.
- **What happens instead.** The jobs move on a fixed timer ("Moving jobs for you." at 2.8 s). At that point the camera is still flying, and no town is marked to drag.
- **Fix: make the words true.** Either:
  - say what happens ("A town's jobs move somewhere else. The total stays the same."), or
  - let any drag start the timed move at once, the way a tap starts the hold.

  Either is one line.

### Minor

- **m1. Pressing Space after Next skips the hold** (probe g6). After a click on Next reaches step 4, the Next button keeps the keyboard focus. Holding Space then does not hold: on release it presses Next and jumps to step 5. The hint says "Space on the world", but nothing moves the focus there. Fix: after a mouse click on Next or Back, take focus off the button (`if (e.detail) e.currentTarget.blur()`).
- **m2. Shader warnings in the console.** Each run logs 1 to 3 warnings like `X4000: use of potentially uninitialized variable (f_hS)`. They come from ANGLE's HLSL compile of `hS()`, which returns from inside an `if`. They are not errors; shoot.mjs reports the console as clean. Fix: give `hS()` a single return.
- **m3. Stutter at start.**
  - The first frame takes 1.3 s.
  - Frames of 100 to 370 ms follow for about a second.
  - At 1440, there are 66 ms frames where first light turns into "One of 512".

  The plain is still while this happens, so little is lost.
- **m4. The small labels disappear on lit sand.** The text shadow keeps the 20 px lines readable, but not these. I measured each label against the sand around it:

| Label | Contrast | Frame |
|---|---|---|
| Step name above the caption (12 px, `#cbc3b6`) | 1.2:1 to 1.4:1 on steps 4 and 6 | `n1440-40s.png`, `n1440-88s.png` |
| Key hint "Hold H, or Space on the world." | 1.7:1 | `n1440-33s.png` |
| Role lines under the name | 2.2:1 | `n1440-88s.png` |

  Fix: darken the band under the words a little more, or make these labels brighter.
- **m5. The blue ring and the move line cross the top-left note** during the second hold (`g4-14s.png`, `n1440-68s.png`). Only a matter of looks.
- **m6. Far crests look torn.** Lit rims against shadow show saw-tooth edges at a distance (`g4-14s.png` top right, `zoom-crests-g4.png`); NOTES.md already lists this. The likely cause is the sun's shadow march over the coarse bake of the whole land (about 103 m a texel) plus its jitter.
- **m7. CHECK.md says 3,509 Kennedy footprints are drawn; the page draws 3,502.**
  - Seven rings in the source plate have no area. Four have only two points, and three are closed triangles that collapse to two points. The page skips them.
  - CHECK.md's opening line says every drawn figure "reproduces exactly".
  - Fix: write "3,509 footprints, 3,502 with area".
