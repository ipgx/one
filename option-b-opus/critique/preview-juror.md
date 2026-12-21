# Preview juror: Option B

The preview juror, 21 December 2026. I judged `preview/index.html` against `../BRIEF.md`, `OPTION.md`, `CONCEPT.md`, `PRINCIPLES.md`, `reviews/preview-look.md` and `../references/BOARD.md`.

**What I ran.** Four runs at 1440 × 900, each as a first-time visitor. Frame names below are in `_scratch/preview-juror/` unless they start with `preview/`. Times are seconds from navigation; the page's own clock starts 1.4 s later.
- `r1`: my copy of `../tools/shoot.mjs` (`shootj.mjs`), which adds a held button and logs of the page's state. I held for 10 s when invited (34 to 44 s) and for 7.5 s at "Hold again" (63 to 70.5 s). Sheets: `s1a.png` to `s1e.png`.
- `r2`: `../tools/shoot.mjs` itself, with a real drag on the hold (at 34 s) and on the move's invitation (at 55.6 s). Sheet: `s2.png`.
- `r3`: a visitor who lets go after 2.5 s (34 to 36.5 s). Sheet: `s3.png`.
- `r4`: a burst of frames at the moment the trip stands on end in the hollow. Sheet: `s4.png`.
- **Console:** no errors and no failed requests in any run. 60 to 61 fps on the RTX 4060 Laptop (ANGLE, D3D11).
- **The bar:** ranks 1 to 10 of the board next to my frames, in `board-vs.png`. Crops: `crops-artifacts.png`, `crops-mockups.png` and `crop-words.png`.

## What I felt

- **At 5 s** (`r1-5s`): the plain has given way.
  - Black funnels with gold rims open around my blue trip, and more open toward the horizon. It is a jolt: something I have not seen on a screen, and it looks like a place.
  - By 8 s it is a dune sea of black hollows out to the horizon (`r1-8s`).
  - By 15 s, seen from above, it is a sea of scalloped hollows with my grain a blue speck among them (`r1-15s`). This is the best frame of the preview.
- **At 30 s** (`r1-30s`): the spell breaks.
  - From high, the land is pale and smeared and spotted with shadow. A blue route climbs a valley, and a blue pole runs off the top of the frame.
  - The words say "Your trip, stood on end: 34.2 km. From your home to your job the land rises 9.7 km." I can see neither thing. I am reading, not feeling.
- **At 60 s** (`r1-60s`): I watch an operation done for me.
  - The frame holds a murky relief, a blue ring, a line, and "Moved 16,006 jobs 44 km".
  - Just before, the words told me to drag a town's jobs. When I dragged (in run `r2`), nothing happened (`r2-56.2s`, `r2-57.5s`).
- **The hold** is the one thing after 15 s that works.
  - Under my hand the whole land breaks into hollows (`r1-36.5s`).
  - The eye falls, with no cut, into a sea of lit scallops (`r1-38s`).
  - Then it lands on a blue triangle (`r1-42s`).

## Beside the board's first ten

- **As a picture, yes.**
  - The first sight (`r1-5s`, `r1-8s`, `r1-15s`, `preview/mockup-1.png`, `preview/mockup-2.png`) is more arresting than nine of the ten. Those nine are plain to look at: a black grid of cells, a satellite map with a list of rivers, a dark city with lamps, a dark basemap with trains, mission telemetry, orange arcs, grass and arrows, a toy planet, and a disc of stars.
  - Only the black hole shader is the same kind of rendered spectacle.
  - Nothing in it copies a piece on the board or uses one of the board's clichés.
- **On what earned the ten their place, not yet.** The board asks what in the frame is true and what the visitor's hand changed ("The level to reach", item 10).
  - The truth is in the picture: each hollow is a place, and they open in the order the computation runs. But apart from the small note at top left, nothing lets a first-time visitor read it as truth until L1 at 18 s, and L1 sits over a smeared view.
  - The hand does nothing until 31 s. The rise to "one of 512" plays by itself, although its caption gives it as an order ("Rise above your grain"). The page has no wheel handler.
- So for 15 seconds it stands beside them as a spectacle. It falls behind Life Universe, River Runner and U.S. Gun Killings at the point where those hand the visitor the true thing.

## Would a newcomer understand the revelation?

Mostly not. They would misread it in four places.
1. **The land as a price.**
   - For 17 s it is a desert. L1 ("This land is a price") arrives over the smeared real morning.
   - L2 ("never steeper than dry sand can stand") arrives over soft, rounded land with no face that looks like a slip face.
   - The trip stood on end, the one thing that could tie height to kilometres, leaves the frame.
   - A newcomer takes "price" as a metaphor and the desert as scenery. That is the concept's own biggest risk (CONCEPT §11).
2. **The hold as gravity.**
   - Held, hollows open, the eye falls into one, grains rain into a heap and my grain slides down the wall. That is what sand does.
   - "Fell exactly as far as it went" then reads as a truism about falling, not as "the price fell by exactly the distance".
3. **The triangle as false.**
   - The three blue lines have no labels, and they appear at the same moment (`r4-40.6s` to `r4-40.9s`).
   - The diagonal (the trip down the wall) is visibly longer than the vertical (the trip stood on end, drawn at 0.6745 of its length).
   - Anyone who compares the lengths on screen sees a trip that fell less far than it went.
4. **The crater backwards.**
   - Jobs move from the ring to the drop point, and a hole opens where they arrive (`r1-62s`).
   - With "nothing is made, everything is moved" in mind, a newcomer expects moved things to pile up where they land, as in cut and fill. Nothing says that a job nearby makes the trip cheaper, so the land falls there.
   - Some will read the hole as the place the jobs were taken from.

The owner models trips for a living and will follow more of this than a newcomer. But he asked for a preview he can judge without an explanation, and this revelation needs one.

## Findings

### Critical

**C1. The revelation is drawn, not witnessed.** Frames: `r4-40.6s`, `r4-40.9s`, `r1-42s`, `preview/mockup-3.png`.
- The level from the home appears only once the thread is already at full height. In `index.html` line 690, the level is drawn only when `H.stand > 0.97`.
- So the trip, stood on end, never rises to meet a level that is already there and stops on it. A finished triangle appears instead.
- With no labels, the triangle reads as a textbook figure laid over a photograph. That is the fault the look gate found in look 3.
- Together with misreadings 2 and 3 above, this means the core truth does not land.
- **Fix:**
  - Draw the level from the home across the hollow first, while the grain slides down the wall.
  - Then raise the thread from the floor so that its tip visibly arrives at the level and stops on it, and hold that still for a second.
  - After release, let L6 carry the two numbers that the concept's own screen-reader sentence carries (CONCEPT §10: "your trip runs straight down 2.0 km and falls 2.0 km").

**C2. A short hold misses the revelation, and is then told it saw it.** Frames: `r3-36.4s`, `r3-38s`, `r3-44s`, `r3-46s`. Logs: `r3-output.txt`.
- I held for 2.5 s. The land broke into hollows, then slumped when I let go.
- The eye never entered the hollow. After 1.9 s of holding the descent was 13% done; 1.4 s after release it was back to 0, and the hollow was never reached.
- Seven seconds later, L6 says "Held, your trip ran straight down to the hollow below your home and fell exactly as far as it went". At release + 10.5 s the beat moves on.
- The descent and the meeting take about 6.7 s of holding (`r4` log: the thread reaches full height between 6.55 and 6.85 s after the press).
- A first-time hand that presses to see what happens, then lets go, is the common case. It gets a sentence about something it never saw.
- **Fix:**
  - Once a hold has lasted 1.2 s, finish the descent and the meeting even if the hand lets go. Let the land slump only after the thread has met the level.
  - At the least, show L6 only once the meeting has been seen, and invite the hold again ("Hold anywhere") instead of moving on.

### Major

**M1. Beat 3 cannot show what its sentence says.** Frames: `r1-27s` to `r1-33s`, `r2-33s`.
- The standing thread is 34.2 × 0.6745 = 23 km tall, and it leaves the top of the frame.
- The level from the home runs under the land, which rises 9.7 km toward the job.
- So "your trip stands on end against it" shows a blue pole running off the screen. It reads as a map pin.
- **Fix:** for the last 6 s of the beat, use the concept's TRIP rest (CONCEPT §3: side-on to home and job, D = max(0.75 L, 1.6 T), the eye at mid-height). Then the thread's foot, its tip and the home are all in the frame.

**M2. The real morning is smeared, and it is where the land is named.** Frames: `r1-21s` to `r1-33s`, `crop-words.png`.
- The near land is out of focus, because the field is coarse this close to the eye. It is spotted like camouflage, and "one valley around the city" cannot be found in it.
- L1 and L2, the two sentences that say what the land is, sit over it at about 2.4:1 contrast by my measure.
- **Fix:**
  - Compose the real morning so that the nearest land in the frame is far enough away for the field's cells to stay under about 3 px, or lay the 47 m tile under the foreground.
  - Keep the city's floor and both walls of the valley in the frame.
  - Darken the foot under the words.

**M3. The move asks for a drag, then refuses it.** Frames: `r2-56.2s`, `r2-57.5s`.
- "Drag a town's jobs somewhere else. The total stays the same." stays on screen for 2.2 s.
- My drag at 55.6 s did nothing, because beat 5 has no drag handler. Then "Moving jobs for you." took over.
- **Fix:** in the preview, open the beat with the autopilot's line and drop the invitation. The drag belongs in the build.

**M4. The crater does not read as a hole.** Frames: `r1-62s`, `r1-68s`, `r1-74s` to `r1-80s`.
- The hollow is already there after the move, before the second hold. The hold adds only scallops, so the concept's "held again, a crater opens" is never felt.
- Held, the view looks straight down with no horizon. The cones read as a ceiling of hanging forms, and hollow and bump keep flipping.
- The crater's scale (93 km across, downtown 26.7 km above its floor) has nothing to be measured against.
- Misreading 4 (a hole where the jobs arrive) goes unanswered.
- **Fix:**
  - Frame the second hold from the concept's HIGH rest with the horizon in the frame, as F13 was framed, and put the ring at downtown high on the crater's wall.
  - When the land answers the move, add one sentence in the concept's terms: a job nearby makes the trip to work cheaper, so the land falls where jobs go (CONCEPT §0.3).

**M5. A seam and stair-steps break "looks real" in the first sight.** Frames: `preview/mockup-1.png`, `r1-8s`, `preview/mockup-2.png`, `r1-15s`. Crops: `crops-mockups.png`, `crops-artifacts.png`.
- A straight vertical seam cuts the lit slip face right of centre. It is probably the hard switch from the fine shadow bake to the coarse one in `hS()` (`index.html` line 203).
- At the top right of the 512 view stand a stepped peak and a flat-topped shelf with a straight edge: the cap. The look gate banned both (`reviews/preview-look.md`, drop 6).
- The far crests are dashed and saw-toothed.
- **Fix:**
  - Blend the fine bake into the coarse one over the outer tenth of the tile, instead of switching.
  - In the first-sight and 512 views, keep the capped far land under haze or out of the frame.
  - Smooth the crest edges, by supersampling or by widening the edge.

### Minor

**m1. The heap reads as grey pebbles.** Frames: `r1-42s`, `preview/mockup-3.png`.
- It is darker than the sand and sits on the floor like a brain.
- **Fix:** give it the albedo of the lit sand, and let it settle as a small cone at 34°, which is what poured sand does.

**m2. The sky turns navy under a 16° sun.** Frames: `r1-46s` to `r1-54s`, `r2-47s`.
- The release reads as moonlight.
- **Fix:** tie the sky's exposure to the sun's altitude, so that the sky reaches the clean blue the concept gives at 20° (CONCEPT §4.4).

**m3. Four lines of notes sit at top left in every frame.** Frame: `r1-1s`.
- Up to four other blocks of text share the screen with them. The role asked for one small line.
- **Fix:** keep one line, for example "Preview: the land is the price of a trip to work, computed from the real network; first light, sky, haze and the heap are staged." Its first clause is the most useful thing a newcomer reads in the first 17 s.

**m4. "Rise above your grain" is an order the hand cannot follow.** Frames: `r1-13s`, `r1-15s`.
- The rise plays by itself.
- **Fix:** let the wheel and ↑ drive the rise, and complete it automatically after 4 s idle (CONCEPT §3 B1; the board's mechanism 4). Otherwise, word the caption as something that happens.

**m5. The work view is legible but smudged.** Frames: `r1-92s`, `preview/mockup-4.png`.
- Large soft shadows of the land lie across the street like stains, and the record is a dark card.
- **Fix:** at WORK, lighten the land's own shading so that the stone carries the contrast.

**m6. A drag at the hold is handed to the autopilot.** Frame: `r2-36s`.
- The page says "Holding it for you." This is fine for a preview, but it means the owner's own hand does not do the hold.

## What to keep

- First light (`r1-3s` to `r1-11s`): one hole under one trip, then the sea.
- The 512 view (`r1-15s`, `preview/mockup-2.png`). It is the right choice for `shot.png`.
- The hold that changes the whole region at once (`r1-36.5s`), and the fall into the hollow with no cut (`r1-38s`).
- Every number on screen matches `preview/data/CHECK.md`, and the console is clean.

Would the owner say "yes, that"? To the first fifteen seconds and to the moment the hold breaks the land, yes; to the revelation, not yet, because today it would have to be explained to him.
