WINNER: look-2
Look 2 would make the owner stop: at first light the plain falls open at your feet into a desert that looks photographed, and under the hold the whole land breaks into hollows to the horizon.

# Preview look gate: Option B

The owner's reviewer, 20 December 2026. I chose between the three sketches in `preview/look-1/`, `look-2/` and `look-3/`.

**What I read.**
- The rules: `../BRIEF.md`, `OPTION.md`, `../prompts/preview.md` and `../prompts/gate.md`.
- The concept: `CONCEPT.md` §0 to §4 and §9, with the decisions on W1 to W5, and `PRINCIPLES.md`.
- The sketches: `preview/data/CHECK.md`, and each look's `NOTES.md` and `index.html`, whole.
- Earlier rulings: `reviews/direction-1.md`, `owner-ruling-1.md`, and `direction-2.md`, which arrived during this review.
- The bar: `../references/BOARD.md`, with its top frames.

**What I ran.**
- Each page once, as a first-time visitor, with a real mouse hold. I used a copy of `../tools/shoot.mjs` that can keep the button down (`_scratch/gate-preview-look/shootx.mjs`, run by `run-all.sh`).
- Frames are `l1-*`, `l2-*` and `l3-*` in `_scratch/gate-preview-look/`, with sheets `sheet-l1.png` to `sheet-l3.png`. Times below are counted from navigation. Each page's own clock starts 1.5 to 2.5 s later, after its data loads.
- All three: no console errors, no failed requests, 61 fps on the RTX 4060 Laptop.
- I measured the shadow colour below each frame's real horizon (`shade.py`, the direction gate's method from `frames.py`):

| Look | Shadow colour | oklch hue | Chroma | Mean L |
|---|---|---|---|---|
| Look 1 | neutral grey | — | 0.004 to 0.016 | — |
| Look 2 | warm brown-mauve | 328° to 4° | 0.012 to 0.015 | 0.28 to 0.33 |
| Look 3 | violet | 289° to 299° | 0.022 to 0.029 | — |
| Board's Tokyo-sky frame | | 257° | 0.032 | |

## What a first-time visitor would feel

### Look 1, mass and material
- **0 to 5 s.** A flat brown floor under a gold band of sky, with nothing on it (`l1-1s` to `l1-5s`). It reads as loading.
- **6 to 14 s.** The floor drops into round funnels, the deepest first, out to the horizon (`first.png`, `l1-8s`).
  - This is the strangest sight in the three looks.
  - It is also the only lawful opening. A rising level over the held cones keeps every frame within the slope limit.
- **15 to 18 s.** The eye glides into a valley of huge, smooth slopes.
  - The far land rises as pale blue peaks that read as snow mountains (`l1-17s`).
  - It is beautiful, and it is a desktop wallpaper (`gesture.png`).
- **The hold.** The near slope rises and closes over the view. Held, the frame is a brown wall with a lit rim at the top (`l1-20s` to `l1-24.5s`). The hand hides the world instead of showing it.
- **Feeling:** one strange moment, then a pretty valley, then a wall. The shadows are neutral grey.

### Look 2, light
- **0 to 2 s.** Near black: the sun starts below the horizon (`l2-1s`).
- **3 to 5 s.** First light rakes a rippled plain to every horizon (`l2-3s`, `l2-5s`). It looks photographed.
- **6 to 9 s.** The plain falls open at your feet into black hollows and lit crescents: a dune sea in warm light to the horizon (`l2-7s`, `first.png`).
  - Of the six frames, this is the one the owner would stop for.
  - It looks real, which is what the owner asked for: "whichever way it look real and give the user shock & awe".
- **12 to 21 s.** Seen from high, the real morning is a murky brown valley, mostly in shadow (`l2-12s`, `l2-15s`).
  - Mountains run across the top, above a straight edge of the world.
  - L1 and L2 sit over a dark frame.
- **The hold.** The whole land breaks into a sea of black hollows and lit crescents to the horizon (`l2-24s` to `l2-29.8s`), then slumps back when let go.
  - The hand changes the whole region at once.
  - Of the three holds, only this one ends stronger than it starts. Look 1's ends in a wall and look 3's in a diagram.
- **Missing or wrong:**
  - There is no grain, no trip and no chamber.
  - The crests near the eye are soft.
  - The opening is the east-to-west front that the concept killed (drop 1).

### Look 3, scale
- **0 to 5 s.** Black, then a flat salmon floor with a blue dot on the horizon (`l3-3s`).
- **8 to 11 s.** A pastel dune sea with lilac shadows, and the grain a blue dot in the middle (`first.png`, `l3-11s`). It is pretty, like an illustration, and its crests are stair-stepped (`edges.png`, bottom).
- **14 to 26 s.** A pale, hazy valley under a wall of pale mountains (`l3-17s` to `l3-26s`). The trip is a blue line and its standing thread a tall blue pole: a diagram on a postcard.
- **The hold.** One continuous fall from the region into the grain's own hollow, while its grains pour down the walls (`gesture.png`, `l3-28s`, `l3-30s`).
  - It is the whole idea in one move, and the best use of the hand in the three looks.
  - It ends on the hollow's floor, facing a flat grey wall in shadow (`l3-34s`). On the wall are radial streaks, a blue right triangle and a puff of white grains: a textbook figure.
- **Feeling:** the most understood, and the least felt.

## Why look 2

The owner judges by the first sight, and asked for it to look real. Look 2 is the only one that looks photographed at first sight: one low sun, black shadow, warm sand, ripples, and a sky darkening to violet. Its hold is the only gesture whose held state is grander than its start.

What look 2 lacks, the other two have already built:
- the visitor's own grain and its trip;
- the fall into the visitor's hollow;
- a lawful opening;
- sharp crests.

Each graft below names the lines to take.

## Required: what the builder grafts

From look 3:
1. **Begin with one.**
   - The visitor's cobalt grain lies on the plain from the first frame. Its trip is drawn whole before the ground opens (look 3, lines 391–405 and 447–456; CONCEPT §3 B0, 0.6 to 1.6 s).
   - Draw the grain as a small, self-lit cobalt bead. Look 3's lines 396–401 draw a map pin, with a dark ring and a glow.
2. **The fall into the visitor's own hollow, by the hold, with no cut.**
   - Keep look 2's start. The hold first breaks the whole land into hollows, seen from high, during the ladder's 3 s.
   - Then, still held, the eye falls along one continuous path into the visitor's hollow. Use look 3's `crossing()` (lines 471–490), with its keys recomputed for the right hollow (drop 2).
   - It comes to rest on the rim, at the concept's CHAMBER rest: the sun behind the eye's shoulder, the far wall lit over at least 30% of the frame (CONCEPT §3; P6 check 1).
   - Do not use look 3's eye on the floor (`l3-34s`), which faces a wall in shadow.
3. **The pour** (look 3, lines 345–389). The hollow's grains run down the walls into a heap on the floor.
   - Each bead goes to the hollow its home's land falls to, as look 3 already does.
   - Make a heap, not a scatter: beads that touch and stack, shaded like the sand and never brighter than the lit sand (direction-2 fix 5).
4. **The trip down the wall, and the triangle** (look 3, lines 552–565).
   - Held, the trip runs straight down the wall, stands on end at the floor and meets the level from the home.
   - Draw it with thin cobalt lines and no labels.
   - All four points sit in the frame with a 60 px margin (P6 check 2).

From look 1:

5. **A lawful first light.** Every frame of the opening keeps the slope law.
   - Look 1 shows how. It takes a minimum of 1-Lipschitz pieces (the held cones |x − c| − g and a level), then shifts it by a constant: lines 44–55, 102–115 and 126.
   - Open the places in the concept's order, not look 1's deepest-first order: under the visitor's grain first, then outward by distance from the home. The land is softmin(L0, the arrived places) (CONCEPT §3 B0; the W1 decision).
6. **Sharp crests near the eye.**
   - Within about 10 km of the eye, compute the held cones exactly (look 1, lines 164 and 179–185; look 3, lines 99–112).
   - Use the 62.5 m warm tile near the home (look 1, lines 127–128 and 165–170).
   - Look 2's crests near the eye are soft because its fields have cells of 0.41 to 0.82 km.
7. **Mass in the motion.**
   - Keep the heavy spring, so the land lags the hand and settles (look 1, lines 279–280).
   - Keep the grainflow streaks, which run down the slip faces only while the land moves (lines 217–223).

## Required: what the builder drops

1. **Look 2's opening** (lines 53–59 and 76–78), and look 3's (lines 215–216).
   - Both multiply the heights by a clock that sweeps east to west. At the front, the land stands in cliffs far steeper than the law allows.
   - The concept killed this front (CONCEPT §0.5). RT2 measured its cliffs at 88° to 89° (`concepts/red-team.md`, lines 39–40 and 80). P1 forbids a per-place clock (PRINCIPLES, line 28).
2. **The old data.** `preview/data` predates the final concept.
   - Its places are plain farthest-point places, holding 22 to 5,893 homes each, and its default hollow is 8.6 km across (`CHECK.md`, lines 37, 58 and 73). Its dawn is the killed front.
   - The final concept's places each hold about as many homes: 25 to 2,306, and 2.9 km apart within 20 km of downtown. The default hollow is place 180: 4.5 km across, with 1,220 grains (DF2: `_scratch/director-final-2/world.json`, `run.places` = "dens").
   - So the dune sea in all six frames is the sea RT2 W3 called "the sampling".
   - Before the build, regenerate `preview/data` from DF2's computation, and redo `CHECK.md` against the final CONCEPT.md. Otherwise the owner approves a sea that the build will not have.
3. **Look 2's shadow colour.**
   - Keep its darkness (mean L about 0.3) and its contrast.
   - Shadow takes the sky's blue: oklch hue 220° to 300° and chroma at least 0.03, at every rest, dawn included (direction-2 fix 6).
   - Measure below the real horizon. `frames.py` mistook the page notes for the horizon, and `shade.py` takes the horizon row as an argument.
   - Neither look 1's neutral grey nor look 3's pale lilac.
4. **Look 2's murky middle.**
   - After first light the sun climbs as the concept schedules it: 12° by the end of the rise, 20° at HIGH, 16° at the chamber (CONCEPT §3).
   - Keep it below 34°, so the faces turned away from the sun stay in shadow. That is what draws the crescents.
   - No rest may be mostly shadow, as `l2-12s` is.
5. **The black start.**
   - The first frame is already the rippled plain at sunrise (CONCEPT §3 B0).
   - Turn the LOW view so that the sun stands 70° to 120° to the side, so the first hollow reads as a hole in a still (direction-2 fix 1). In look 2's view the sun stands about 47° from the view's direction (`CHECK.md`, LOW).
6. **Edges and mountains.**
   - No rest shows a straight edge of the world, a plateau or a row of posts (`edges.png`: look 2 from high, look 1's right horizon; direction-2 fix 2).
   - The far land never reads as a mountain range. That includes look 1's snow peaks (`l1-17s`), look 2's ridge seen from high, and look 3's pale wall (`l3-14s` to `l3-26s`).
   - Keep it to under 15% of any frame, in haze, or cap it lawfully (direction-2 fix 4).
7. **The rest of look 1's and look 3's surfaces.**
   - From look 1: the empty floor of the first five seconds, and the hold rest that fills the frame with a wall (line 250).
   - From look 3: the pastel palette, the stair-stepped crests (`edges.png`), the radial streaks (lines 309–311), and the standing thread as a pole in a hazy valley.
8. **Small things.**
   - Keep one small line on the page saying what is drawn; look 2's top-left line is the model. It must also say how the dawn is staged.
   - The count carries its unit: *262,144 trips to work* (CONCEPT §9.2).
   - Keep look 2's darker foot under the words.

## Evidence

- **The frames:**
  - the six frames in `preview/look-1/` to `look-3/`;
  - my runs, `_scratch/gate-preview-look/l1-*`, `l2-*` and `l3-*`, with `sheet-l1.png`, `sheet-l2.png` and `sheet-l3.png`;
  - `edges.png`: 2× crops of horizons and crests.
- **The measures:** `shade.py` and `_scratch/gate-direction-2/frames.py`.
- **The law at the opening:**
  - CONCEPT §0.5 and the W1 decision (lines 651–656);
  - PRINCIPLES P1 (lines 27–28);
  - `concepts/red-team.md`, lines 39–40 and 80.
- **The data:**
  - `preview/data/CHECK.md`, lines 37, 58 and 73;
  - CONCEPT §7.1 and the W3 decision (lines 663–671);
  - DF2's `world.json`: `run`, `homesPerPlace` and `hollow`.
- **The level:** `../references/BOARD.md`, "The level to reach", items 3 and 4; `reviews/direction-2.md`, fixes 1, 2, 4, 5 and 6.
