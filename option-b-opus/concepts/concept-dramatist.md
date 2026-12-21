# Concept: the dramatist. *Least Work*

Option B (MASS), round 2. Concept writer, from the dramatist's vantage. 20 December 2026.
I read `../BRIEF.md`, `../OPTION.md` and `research/01` to `06`. I did not read any other option's folder. Four things in this concept are new, and I checked each at its source today (listed at the end):
- the Census counts of commuters crossing the Seminole–Orange line in both directions;
- softmax's 1/β called a temperature;
- Aristotle on recognition and reversal;
- the measured distances from the works to the county lines (`_scratch/concept-dramatist/lines.cjs`).

The working title, *Least Work*, is the one dry joke. It is a portfolio named after the least work, and it is also Monge's question of 1781.

---

## The arc in one breath

1. A counted desert. A low mound slides across a straight groove into a pit, and the only number on the screen does not move.
2. The visitor's hand moves sand but cannot add any. The first grain they touch turns blue.
3. The sand re-forms as Central Florida's model roads, and the groove turns out to be the line between Seminole and Orange counties.
4. A real morning crosses that line: 81,056 people one way and 36,530 the other, one grain per worker. The blue grain is drafted among them by lot.
5. At grain height, the other lane streams past.
6. The visitor **holds**, and the morning becomes the shortest one possible. Pairs who pass each other trade jobs and turn home, until no one passes anyone.
7. They **let go**, and the other lane comes back. That gap has a name in the model, and machine learning uses the same name.
8. Only then does a person speak. Four of his six works sit within 8 km of the line the visitor just crossed.

## What this concept adds to the research

1. **A new revelation about how people move, true and checkable.** In the least-work morning, no road carries people both ways. The Census counts tens of thousands crossing the same county line in both directions every day.
2. **A real stage, measured.** The Seminole–Orange line. Four of the six works sit beside it, and Schofield Road sits on the Lake–Orange line.
3. **One gesture carries the revelation.** Hold for least work; let go for people.
4. **A twist that needs no particle morph.** The research beat sheet ends on noise turning into a figure, which is the circuit's cliché (01 §6.2). Here the twist names the dial the visitor has already felt in their hand.

---

## 1. The sentence

> **It is a desert of 1,048,576 grains that can be moved but never added to, and you become one grain in a real morning crossing from Seminole County into Orange.**

What a visitor tells someone afterwards: *"If anyone could take any job, nobody would ever pass anybody on the road. I held it there with my hand, and when I let go, the other lane came back."*

A scientist adds: *"The gravity model that travel planners run is the Sinkhorn loop from machine learning, and its dial is a temperature."*

---

## 2. The revelation

**The true thing.** Each day, 81,056 people cross from Seminole County to work in Orange, and 36,530 cross the other way (US Census Bureau, release CB13-R.19, 2006–2010 American Community Survey).

Suppose anyone could take any job, and the region's morning were the shortest possible. Then no road would carry people in both directions. Any two people who pass each other on a road could swap jobs and, together, travel less. So the shortest morning has no one passing anyone.

The other lane, the traffic coming the other way, is therefore the visible measure of everything that matters besides distance: the job that fits, the partner's job, the school, the rent, the house someone loves. A gravity model cannot see these things, so it counts them as chance. Its dial for how much chance is β. In 1967 Wilson showed that the doubly constrained gravity model is the most probable spread of trips given the totals and the cost, which makes 1/β formally a temperature. Machine learning runs the same balancing loop (Sinkhorn; Cuturi 2013) and calls 1/β a temperature too.

**The proof, which fits on a napkin and is shown one key away.**
- Trip 1 runs a → … → u → v → … → b. Trip 2 runs c → … → v → u → … → d. They share the road uv, of length ℓ > 0, in opposite directions.
- Swap their jobs. Trip 1 now follows its own route to u, then trip 2's route from u to d. Trip 2 follows its own route to v, then trip 1's route from v to b.
- Every home and every job is unchanged, and the total length falls by 2ℓ. So a plan with a road used both ways is never the least.

This is Monge's own remark of 1781, that least-work routes never cross (04 §4), moved onto a road network. The net-flow form of the same fact is Beckmann's 1952 traffic field (04 §4).

**The exact moment.** It comes at about 85 to 95 seconds. The camera is at grain height inside the morning at the Seminole–Orange line, beside the visitor's blue grain, and the visitor is holding. The oncoming grains meet same-way grains at the crossings in pairs, and both turn home. The small number beside the blue grain, *the other way: 36,530*, falls past the visitor's guess to **0**. The far lane goes silent, and every crossing carries the morning one way.

The visitor recognises the image. It is the one-way crossing they watched in the first five seconds without knowing what it was (principle 4). Then they let go, and the other lane floods back around their grain.

**Why it cannot be unseen.** Everyone who drives to work sees the oncoming lane. After this, that lane is no longer just traffic. It is the size of everything people want besides a short drive.

**What it does not claim.**
- It does not claim that people should commute less, that reverse commuters are wasteful, or that anyone's swap would be shorter for them alone. It is shorter for the two of them together.
- It does not claim that traffic is optimal. The point is the opposite.
- It does not claim that the regional model reproduces these Census flows. The flows are the Census's, the theorem is general, and how the crossers are split across roads is my assumption, named on screen.

---

## 3. Second by second

### The feeling curve

| Time | They feel | What is at stake | What turns |
|---|---|---|---|
| 0–5 s | stopped: "what is that?" | a mystery, because the number does not move | nothing yet; the question is planted |
| 5–30 s | power, and the touch answered | their mark, and their grain | the law: nothing can be added |
| 30–45 s | vastness | nothing personal | the plain was a region all along |
| 45–75 s | small, one among many | their grain, drafted by lot | they are one worker in a real count |
| 75–100 s | effort, then release | their guess, and whether their own grain turns home | least work exists only while they hold |
| 100–120 s | recognition, a chill | their idea of what AI does | the dial they felt has a name |
| 2–5 min | trust, and curiosity about the maker | whether the person is real | the works sit on the line they just crossed |
| end | tenderness, completion | their mark | the count is unchanged and their furrows stay |

### 0 to 5 seconds: the crossing

- **On screen.** The first frame arrives within 3 s, with no loader: the grains are already there. A dawn sun hangs about 8° above the horizon, and the camera looks along a straight groove toward it. Sand runs out of every edge of the frame. Near grains are 3 to 4 px, so each is resolvable, and the whole field is beyond one glance (Kant §26, 06 §1.4).
  - North of the groove is a low mound. Its shadow falls toward the camera.
  - South of it is a pit of the same volume, holding its shadow inside a lit rim. This is Desert Breath's pairing of cut and fill (03 P2).
  - One number sits bottom left: **1,048,576**. Nothing else.
- **What moves.** At 0.8 s the whole mound moves at once.
  - It slides across the ground in straight, parallel, non-crossing lines, like a single laminar sheet.
  - It crosses the groove and settles into the pit, on one shared eased clock lasting about 4 s.
  - It does not tumble and it does not fly. It looks like earth being moved by a plan, not falling.
  - By 4.8 s the pit is level and a faint scar marks where the mound stood. The number has not changed by one.
- **The visitor.** Watches. Their eye goes from the motion to the number and back. The number holds still.
- **What they hear.** Nothing, because sound is off until chosen. With sound on, a granular hiss swells with the grains in motion and stops when they stop.
- **What this plants.** It is the least-work morning in miniature: one way, nothing crossing. The visitor sees it again under their own hold at 90 s.

### 5 to 30 seconds: the hand

- **At 5 s.** A quiet link appears bottom right, *The same facts, plainly*, leading to `plain.html`. The cursor over the sand becomes the standard grab hand, which is an affordance, not a follower.
- **If there is no press by 9 s.** One line fades in under the count: *Drag to move sand. You can't add any.*
- **Press.**
  - In the same frame, the sand parts under the hand.
  - The grains bank into a rim, and the dark ground shows through. Every mark is a cut to the ground, like a Nazca line inverted (03 P1).
  - A drag carves a furrow with bright berms on both sides and a small bow wave ahead.
  - The grain nearest the first press turns the only colour in the work, a cool blue. A small "yours" label shows beside it once for 2 s.
  - A second number appears beside the count, *moved by you: 2,904*, and grows. The count never changes.
- **Escalation, and the god's hand.** After each gesture the camera eases upward by about 1.6 times (light input, amplified output; 02 §4).
  - The first drag moves a handful of grains, the second a dune, the third a ridge.
  - The groove is revealed running to the horizon both ways, and the visitor's furrows cross it.
- **Deeper, for those who find it.** A long press followed by a release somewhere else sends the rim's sand to the release point along least-work lines.
  - The plan is computed live (§7), and the cut stays where it was taken.
  - For a moment the loop's two inner lines appear at the side, with the error falling on a log axis.
- **Autopilot, if the visitor does nothing.** At 12 s and 20 s the computation makes two more one-way crossings elsewhere along the groove. The camera rises a little each time.
- **What they hear.** A close granular crunch under the hand, and the long hiss of each pour.

### 30 to 120 seconds: the region, the morning, the hold, the dial

**30–45 s: the region (approach).**
- At 30 s, or at the visitor's third gesture, the camera lifts over 5 s. Every grain flows in straight lines into the shape of Central Florida:
  - the 25,976 model roads, drawn as dark cuts with bright berms, because the sand is pushed aside;
  - the county lines as fine grooves;
  - the edge of the data as the edge of the sand, with void beyond.
- The visitor's furrows ride along, and the blue grain is tracked.
- While the plan solves, the loop's two inner lines run at the side. The first eight iterations step slowly, then the rest run at frame rate, and the error falls as a straight line on a log axis. Then they fade.
- Words: *These are the same grains, now the region's 25,976 model roads.*
- The opening groove is now one of the county lines. Nobody has said which one yet.

**45–75 s: the morning (threshold, then chamber).**
- The camera descends to the line between Seminole and Orange, low, looking along it. About 47 times a model road crosses it, counting each carriageway; these are the gates.
- Two works are in view without labels:
  - Kennedy Boulevard's corridor, 2.4 km south;
  - Oviedo, about 3 km north.
- 117,586 grains lift from the land near the line. Grains living on the Seminole side are pale; grains on the Orange side are a darker natural tone.
- They cross through the gates to jobs on the far side. The two streams pass each other in the same gates. The land thins where they leave and thickens where they arrive: the morning is an earthwork.
- Words: *Each day, 81,056 people cross from Seminole County to work in Orange, and 36,530 cross the other way.* The source is one key away.
- The blue grain is drafted by lot with the real odds: 68.9 % southbound, 31.1 % northbound.
- Words: *Here one grain is one worker, and one of them is yours.*
- The camera drops to grain height beside the blue grain. This is the chamber, and its walls are moving mass. Oncoming grains stream past, close and fast.
- A small number rides beside the blue grain: *the other way: 36,530*. If the blue grain is northbound, it reads 81,056.
- Sound: two granular textures. The oncoming one is panned and slightly brighter.

**75–100 s: the hold (the revelation).**
- Words: *Hold to see the shortest morning, as if anyone could take any job.*
- Optionally, before holding, the visitor can drag the number down to their guess. It leaves a faint mark, because predicting first fixes the lesson (Kim et al. 2017, 06 §1.6).
- **Hold**, by mouse button, Space or touch. For about 3 s:
  - Each oncoming grain meets a same-way grain at a gate. The two trade destinations and turn home.
  - The number falls through the guess to **0**, and every gate carries one way.
  - If the blue grain was northbound, it meets its partner and turns home too. The visitor's own commute vanishes.
  - Words during the hold: *Any two people who pass on a road could swap jobs and, together, travel less.* Then: *So in the shortest morning, no one passes anyone.*
- **Let go.** The pairs part, and in about 2 s (exits run at 60–70 % of the entrance) the other lane returns. The number climbs back.
- One second of stillness, with nothing moving and nothing new to read (principle 7). Then: *The other lane is everything that matters besides distance.*
- Sound: under the hold the oncoming texture thins to silence and only one remains. On release it returns.
- Autopilot: if nobody holds by 95 s, the world holds once by itself for 3 s, with the same words.

**100–120 s: the dial (the twist).**
- Words: *I can't see those things, so the model counts them as chance.* Then: *Machine learning runs this same loop, and calls its dial a temperature.*
- The loop's two inner lines settle beside the line, as text and MathML, labelled *Furness, 1965 (trips)* and *Sinkhorn, 1964 (matrices)*. Pressing L opens the whole loop and the proof layer (§6).
- In Mode A (see decisions), the hold *was* the dial. The real morning is marked on it at β\*, and the visitor can now push the other way to β = 0. Distance stops mattering, both streams swell, and the two sand tones mix completely, like Smithson's grey sandbox (03 P12).
- Sound: one soft stroke per iteration of the loop, its loudness following the error, then silence.

### 2 to 5 minutes: the works, the person, the return

- **2:00.** The camera rises to a low oblique over the line. The person speaks for the first time, after the awe (Stellar et al. 2018, 06 §1.2): *I'm Parag Gupta, a transportation planner and modeler in Orlando.* Then: *Four of these six works sit within 8 km of this line.* Under it, small, as printed: *Parag Gupta, PTP, RSP1*, and *Senior Transportation Planner/Modeler at Traffic & Mobility Consultants in Orlando, Florida*.
- **The guided path.** It is a procession that pauses at each stop and resumes on a click, →, Space, or after about 15 s (Halloran, 06 §2.3). Each stop is the work's own shape from its plate, cut in the sand at its real place. Its sheet opens as HTML on the shadow side of the frame, never over moving sand (§6). The order:
  1. Kennedy Boulevard
  2. Oviedo, with the sidewalk plan and the LYNX check
  3. Apopka, with the CFRPM v8 QA/QC and the NOWOCATS review
  4. Schofield Road, where a second threshold reprises the revelation: 28,877 cross into Orange here and 4,844 cross out
  5. DeLand
  6. The 26 study discs, seen from higher up
  7. ShareFlow AI over Orange's channels
  8. The tools and films
  9. The person's sheet
- **At any moment.** W opens the full index, and Esc returns. Nothing is locked (Outer Wilds, 06 §2.1).
- **The return.** It comes on *Leave*, or at the end of the path.
  - Every grain sweeps home along the reverse plan to the plain. The line remains, and the visitor's furrows remain.
  - The camera comes down to the one blue grain.
  - Words: *There are still 1,048,576 grains.* Then: *You moved 23,512 of them, and they will stay where you left them.* Under them: the name, LinkedIn and the plain page.
- **What they hear.** Quiet. A film's sound plays only when chosen. The sweep is one long falling hiss, then silence.

---

## 4. The space

- **What it is.** A single counted mass of sand lying in a void: a monumental sand table seen at the scale of its own grains.
  - The mass is a thin skin, on average one to three grains deep, over a dark ground. Every mark, road and work is sand pushed aside to show the ground, with the removed sand banked beside it.
  - The sand covers only what the data covers. Its edge is the edge of the network's extent (210 × 226 km), and beyond it is nothing. Gaps stay visible: Seminole and Polk have no county v/c walls, and Wylder Parkway lies outside the box (05, recommendation 11).
- **Its parts.**
  1. **The plain** where the visitor arrives: the line, the mound and the pit.
  2. **The line.** A straight groove that is the Seminole–Orange line, crossed by about 47 gates where model roads cut it.
  3. **The region.** The same grains drawing 25,976 model roads, 33 county lines, the works' own shapes from their plates, and 26 study discs one mile across.
  4. **The chamber.** Grain height at a gate inside the morning, walled by moving grains, with dark ground below and a pale low sky.
  5. **The second threshold.** The Lake–Orange line at Schofield Road.
- **Scale.** The region is laid out at roughly 1:20,000, so a grain is about the size of a city block. The camera ranges over about four powers of ten:
  - grain height, where a grain fills a hand's width of the screen;
  - Kant's distance at arrival;
  - the line;
  - the whole region.
- **Light.** Dawn, the sun 6 to 12° up in the east, raking across the view so that cuts hold shadow and berms catch light (03 P10). Grains glitter as in Journey's sand (01 §7). There is no bloom and no glow, and the light does not change at the revelation: the turn lives in motion and number, not in theatrics.
- **Material.** Quartz sand in two natural tones, pale and darker heavy-mineral, which make mixing visible. One cool blue marks only what the visitor caused. The ground is near-black but never #000, and lit by the sky.
- **The camera.** One continuous camera with five regimes:
  1. near, at arrival;
  2. rising with the hand;
  3. high over the region, at a low oblique, never flat top-down, so that the region is never a map;
  4. low along the line;
  5. grain height in the stream.
  - Moves take 3 to 8 s on cubic-bezier(.65,0,.35,1), with no roll. The visitor can orbit a little while at rest.
  - Under reduced motion every move is a cut.
  - No scroll drives the camera, and nothing is scroll-jacked.
- **Mass and void.** The architecture is cut and fill. Approach on the plain. The threshold is the line. The chamber is inside the morning. The revelation comes under the hold. The return is the sweep home.

---

## 5. The visitor's role and the mark

**The role turns three times.**
1. **The hand.** They move anything and make nothing, and the number proves it.
2. **One grain.** Drafted by lot into a real count, they are carried through a gate among 117,586 others. Their power is gone. This is the reversal: the hand that moved ridges is now one worker in a crowd.
3. **The one who holds.** Their power comes back in a different form. They cannot move anyone, but they can impose least work on the whole morning for as long as they hold, and they must let go to see people again. Least work exists only under effort.

**The mark.**
- The furrows they cut are kept in `localStorage` as a compressed height difference. Nothing leaves the browser.
- The blue grain's index is kept too, so on a return visit the camera finds it again.
- The guess they dragged.
- The number *moved by you*.

On return, the plain still carries their furrows: *Last time you moved 23,512 grains. They are where you left them.* This follows Pulse Room's fixed count that your mark joins (06 §2.4).

**Never the same twice.**
- The opening mound and pit are seeded by the UTC minute, so everyone arriving in the same minute sees the same first crossing: a shared world without a server (01 §8).
- The blue grain's lot differs on each visit.
- The furrows are the visitor's own.

---

## 6. The portfolio in the world

**The measured fact that makes this work.** I computed the distances from the plate centres in `data/plate-*.js` to the shared stretch of each county line in `data/counties.js`, which is simplified to about 200 m. The Seminole and Orange stretch is about 65 km long.

| Work | Plate centre | Distance to the line |
|---|---|---|
| Kennedy Boulevard | in Orange | 2.40 km from the Seminole line |
| Oviedo (sidewalks, and the LYNX check) | in Seminole | 3.15 km from the Orange line |
| Apopka (CFRPM v8 QA/QC, and NOWOCATS) | in Orange | 7.51 km from the Seminole line |
| Schofield Road | in Lake | 1.02 km from the Orange line |

Model roads cross the Seminole–Orange line at about 47 places, the Lake–Orange line at 17 and the Osceola–Orange line at 52 (counted on simplified geometry, each carriageway separately).

So the works are not set apart from the idea. They sit on the thresholds where the morning crosses.

**Each work is a verb on the same sand, true to `plain.html`** (Serra's Verb List, 03 P15). Every number on a sheet is copied from `plain.html`; none is recomputed.
- **Kennedy Boulevard widening: to widen.**
  - The 3.03-mile corridor is a cut beside the line.
  - Sheet: Eatonville and Maitland; April to July 2026; draft memo; role as printed; 23 count stations; percent RMSE 26.64 % to 21.96 %; volume/count 1.06; 4 new zones; 3 alternatives for 2045; figures 1 to 4.
- **CFRPM v8 draft socioeconomic data QA/QC: to count.**
  - The 114 review zones are a mosaic of sand cells, and each cell's volume is a total.
  - This is the work the loop cannot do for itself. The loop's inputs `a` and `b` are exactly these totals: where people live, where they work, how many.
  - Sheet: 7,264 draft zones screened; 191 comments; 18 findings; 65 zones commented, 49 passing; −1.5 % against BEBR.
- **NOWOCATS subarea model review: to correct.** Sheet: 143.8 sq mi; 132 developments; 14 lane locations; 8 lane corrections accepted; RMSE 16.4 % to 14.1 %.
- **Schofield Road corridor model: to draw the circle.**
  - The 7.24 km area of influence is cut around a site 1 km from the Lake–Orange line.
  - The sand inside the circle has not moved, because the status is *draft methodology, no runs*.
  - Sheet: 7 scenarios; 58 developments; 57 projects, 20 to code; 117 source pages.
- **Oviedo sidewalk master plan: to walk.**
  - The 2,319 walk segments are fine grooves; the 38 gaps are unbroken sand.
  - Sheet: 208 mi surveyed; 1,407 segments; 46 checks; 26 projects; 43.26 mi narrower than 48 in; 29 fatal and serious crashes.
- **Transit access checks from GTFS: to measure.**
  - A straight line is drawn in the sand from each site to its nearest stop: 1.81 mi to the nearest Votran stop at DeLand, and 1.99 mi to the nearest LYNX stop at Oviedo.
  - The sheet uses the memo's own words: *straight-line distance*.
- **The 26 studies.**
  - Each is a one-mile disc cut at its real place, with its buildings and segments from `study-plates.js`.
  - Opening a disc shows its name, kind, place, date, status and daily trips. The nine held studies are discs with no figures, marked *held back, draft*.
  - The index lists all 26, each linked to `map.html#<id>`. In `map.html`, the 12 links to `index.html` are re-pointed to `plain.html`.
- **ShareFlow AI concurrency map.**
  - It sits over Orange County's 841 channels. The 175 over capacity spill past their berms, using Orange's own v/c definition only, never compared across counties.
  - Sheet: as printed, including *No county review or adoption is on record*. Film: 98 s.
- **The natural language interface for Visum, and ImpactLens.**
  - They live with the loop, as the machinery under the surface (De Maria's buried kilometre, 03 P5).
  - NLI's facts as printed: 142 tools in 15 modules; 1,025 logged calls using 116 of them; 988 offline test cases; one TBRPM export of 13,474 links. Film: 68 s.
  - ImpactLens: *concept, mock-up only*. Film: 52 s.
  - The further tools and the earlier tools are listed in the person's sheet.
- **The person's sheet.** Name and credentials exactly as printed; practice; software; earlier tools; LinkedIn; the studies map; the plain page; the data credits and the note on figures and held trips.

**How a visitor opens the details.**
- Click or tap a shape.
- Use the guided path.
- Tab or W to reach the index, a plain HTML list of verbs and names, not a menu bar.
- Every item also links to its anchor in `plain.html` (`#kennedy-blvd` and the others).
- Films play in their sheets, muted until sound is on.
- Sheets sit on the shadow side of a frame that the camera holds still, so text always meets AA contrast without glass (02 T10).

**The proof layer (L).** One key away, for the mathematician and the planner:
- the whole loop, about twelve lines of JavaScript, running on whatever is on screen;
- the error on a log axis per iteration, with its measured slope against σ₂² (04 §3, T5);
- four chosen cells whose cross-ratio stays exactly constant across iterations (04 T6);
- the swap proof (§2);
- the five discoveries: Kruithof 1937, Deming and Stephan 1940, Sinkhorn 1964, Furness 1965, Cuturi 2013;
- line one alone as a softmax (Sinkformers);
- image generators on the same dial: random pairing at β = 0 (rectified flow, Stable Diffusion 3), least-work pairing (OT-CFM), and in between (SB-CFM, ε = 2σ²) (04 §5);
- the sources, including the split-by-lanes assumption.

---

## 7. The computation

**What runs live, on which data.**

1. **The grains.**
   - N = 2²⁰ positions live in an `RGBA32F` ping-pong texture: x, y, flags (moved-by-visitor, sand tone), and the blue grain's id.
   - They are drawn as points through `gl_VertexID` and kept on the ground: height comes from the sand surface plus one grain.
   - **The count is true by construction.** No pass creates or deletes a slot. The number on screen is read back, never typed.
   - The device tier (2¹⁶ to 2²⁰) is chosen once at load, from the GPU's name and a remembered setting. Automatic quality scaling may change pixel ratio, grid size and shading, **never the number of grains**.
2. **The sand surface.** Grains are splatted into a 1024² density texture and lightly blurred. The result shades the surface. Where density is zero, the dark ground shows.
3. **The hand.**
   - One fragment pass over the grain texture moves the grains inside the brush to its rim, plus a bow wave along the drag velocity.
   - It responds in the same frame, and it conserves the count trivially, because positions move and slots never change.
   - *moved by you* comes from a mip-chain reduction of the flag bit, read back a few frames late through a pixel-pack buffer and `fenceSync` (04 §6, pitfall 7).
4. **Every large motion.** The opening crossing, the region forming, the visitor's throws and the return sweep all use the same method.
   - Log-domain separable Sinkhorn runs on a 512² grid on the GPU (R32F) with the Gaussian kernel. On a grid that kernel is exactly the heat kernel, so the cost is squared distance with nothing approximated but the grid.
   - ε is scaled from about 16 cells down to 1 or 2, with warm starts.
   - The entropic map is T(x) = E[Y | X = x], obtained with two more blurs.
   - Grains travel x(t) = (1−t)·x₀ + t·T(x₀) on one shared eased clock (McCann's interpolation, 04 §6).
   - **Why grains never collide.** For squared cost, |x|²/2 − f_ε(x) is a log-sum-exp of affine functions of x, so it is convex, and T_ε is its gradient. A gradient of a convex function is monotone, so |x_t − x′_t|² ≥ (1−t)²|x − x′|² > 0 for t < 1.
   - The build checks this numerically, on a 4,096-grain sample over each transport, together with total cut = total fill.
5. **The morning at the line.**
   - The gates are computed at load by crossing the decoded roads from `cover.js` with the polygons in `counties.js` (method in my scratch script).
   - 117,586 grains are drawn from the land within about 12 km of the line, toned by side.
   - They are split across the gates by lanes. **This split is an assumption**, said in the source note: the Census counts how many cross, not where.
   - Paths run home → gate → job along the ground as straight segments. No routing is drawn: shortest-path trees and spreading belong to Option C (04, pitfall 10).
6. **The hold.** Two modes, the director's choice:
   - **Mode B (needs only the published release).** Exact pairwise trades. At hold progress h ∈ [0, 1], k(h) = ⌊36,530 · e(h)⌋ pairs have traded.
     - Every intermediate state is a feasible plan with the same homes and jobs and lower total travel.
     - At h = 1, opposing flow is zero at every gate. A debug readout counts it.
   - **Mode A (needs two more Census numbers of the same vintage: Seminole residents working in Seminole, and Orange residents working in Orange).** A 2 × 2 table balanced by the loop itself.
     - Every iterate keeps the cross-ratio P_SS·P_OO / (P_SO·P_OS) = e^(βΔc) (04 T6).
     - So the observed table is reproduced *exactly* at β\* = ln(observed odds ratio) / Δc. With no cost model, the dial can be shown directly as the log odds ratio θ = βΔc.
     - The hold raises β from β\* toward ∞, and each frame's plan takes 3 to 10 iterations, a matter of microseconds.
     - As β → ∞ the plan goes to Kantorovich's optimum, where Orange-to-Seminole is 0 and Seminole-to-Orange is 44,526 (Evans 1973, 04 §3).
     - Releasing returns to β\*. Pushing the other way reaches β = 0, the product table. In this mode the twist is literally true of the gesture.
7. **The proof layer** runs the displayed loop on the current problem: iterations, the error on a log axis, and the measured per-iteration ratio against σ₂².

**Why it is correct.**
- The balancing loop converges to the unique entropic transport plan (Sinkhorn 1964; Cuturi 2013).
- The Furness gravity model is the same iteration with the same fixed point (04 §3, T7).
- The swap theorem has the two-line proof in §2.
- The Census numbers are quoted, with their vintage. No number is shown that the data cannot produce.

**What it costs per frame** (target: RTX 4060 Laptop at 1440 × 900, measured in 01 and 04 except where marked):

| Item | Cost per frame |
|---|---|
| Grains, 1.05 M | 0.9–2.2 ms |
| Surface shading | 0.3–2.5 ms |
| Density splat and blur | about 0.5 ms (estimate) |
| Hand pass | under 0.3 ms (estimate) |
| Sinkhorn while a plan solves | 0.13 ms per 512² iteration, about 20 per frame, so about 2.6 ms |
| **Total** | **about 3 to 8 ms of 16.7**, with no bloom |

Weaker GPUs run 2¹⁸ grains and a 256² grid. A phone runs 2¹⁶ to 2¹⁷ grains and a 128² CPU grid in a Worker (1.25 ms per iteration, 04 §6). Nothing is sorted per frame.

---

## 8. Art and architecture principles

Eight candidates, from the dramatist's chair. Each one governs feeling and sequence.

**1. The count is the protagonist.**
- *Principle.* One number never changes in any state while everything else moves.
- *Source.* De Maria's *New York Earth Room* (1977), whose identity is a quantity: 250 cubic yards (03 P3). González-Torres, *"Untitled" (Portrait of Ross in L.A.)* (1991), kept at 175 lb (03, 06).
- *Does.* A still point against motion makes suspense first and trust second.
- *Build.* 1,048,576, read from the buffer, is the only text in the first five seconds.
- *Check.* Timed screenshots at every beat show the same number, and a debug view proves the GPU readback.

**2. Nothing flies.**
- *Principle.* All motion is earthwork across the ground. Grains never leave the surface.
- *Source.* Nazca lines, made by moving stones aside (03 P1). Heizer's *Double Negative* (03). This is also the line between us and the circuit's floating particle morphs (01 §6.2).
- *Does.* Mass reads as weight, not as data confetti.
- *Build.* Grain height equals surface height plus one grain. Marks are cuts through to dark ground, with the sand banked beside them.
- *Check.* In any frame, no grain sits more than one grain diameter above the local surface.

**3. The line people cross.**
- *Principle.* One straight, real threshold organises the piece. It is seen first and named later.
- *Source.* Tony Smith on the unfinished turnpike, "There is no way you can frame it" (03 [35]). Chaco's straight roads, read in low light (03 P10). The Nazca line known only by walking it (03 P13).
- *Does.* A line invites crossing, and crossing both ways becomes a fact about people.
- *Build.* The first frame's groove is the Seminole–Orange line. It is named at about 50 s. Schofield Road's line repeats it.
- *Check.* The 0 s frame contains the line, and no words identify it before 45 s.

**4. Recognition at the moment of reversal.**
- *Principle.* The first image returns as the revelation, now understood, at the same moment the visitor's power turns over.
- *Source.* Aristotle, *Poetics* XI (Butcher translation): "The best form of recognition is coincident with a Reversal of the Situation, as in the Oedipus."
- *Does.* The visitor's own memory proves the idea.
- *Build.* The 1-to-5 s crossing is one-way and non-crossing. Under the hold, the morning becomes exactly that, while the visitor, who once moved ridges, is one grain who can only hold.
- *Check.* A filmstrip shows that the 3 s and 90 s frames share direction and composition.

**5. Hold for order, let go for people.**
- *Principle.* Least work exists only under sustained effort. Release returns the most probable state.
- *Source.* Wilson (1967): the gravity model is the most probable spread of trips given the totals and the cost (04 §3). Apple's *Designing Fluid Interfaces*: gestures that can be interrupted and redirected (02 §4).
- *Does.* The visitor feels in their hand that efficiency is imposed and the real morning is the resting state.
- *Build.* The least-work state persists only while held, and it can be interrupted at any frame.
- *Check.* No least-work frame survives a release.

**6. Kant's distance, then one grain.**
- *Principle.* Every grain resolvable and the whole beyond one glance; then the plunge into a single grain. The person speaks only after.
- *Source.* Kant, *Critique of Judgement* §26 (06 §1.4). Bai et al. 2017 on the small self, and Stellar et al. 2018: humility follows the shrinking of the self (06 §1.2).
- *Does.* Awe first, then humility, then a voice.
- *Build.* The grain-height chamber comes at the gate. The first first-person sentence comes after the hold.
- *Check.* No first-person sentence appears before 100 s.

**7. Privation before each turn.**
- *Principle.* Silence and stillness frame the revelation and the twist.
- *Source.* Burke, *Enquiry* II, on vacuity, darkness, solitude and silence, and a single sound after pauses (06 §1.4). Jung-Beeman et al. 2004, on the damping of vision before insight; applying it here is the research's own inference (06 §1.6).
- *Does.* The turn can be heard and seen.
- *Build.* Sound is off by default and there is no music. One second of stillness precedes *The other lane…*, and again *Machine learning…*.
- *Check.* The motion and caption timeline shows at least 1 s with no motion and no new words before each of those two lines.

**8. Raking light, one accent.**
- *Principle.* Low light reveals cuts, and the only colour belongs to the visitor.
- *Source.* Chaco roads seen from the air under a low sun (03 P10). Desert Breath's opposite shadow signatures (03 P2). Barragán's 1980 Pritzker speech against "an indiscriminate palette" (03 P17).
- *Does.* Discovery without labels; the visitor finds themselves by colour.
- *Build.* The sun stands at 6 to 12°. There are two sand tones, the dark ground, and one blue used only for what the visitor caused.
- *Check.* At most three hues plus the accent, and the accent appears only on things the visitor caused.

---

## 9. The words

The visitor reads twelve sentences, all as HTML text, never drawn in WebGL. Three more are interface lines.

| When | Sentence | Source or check |
|---|---|---|
| 33 s | These are the same grains, now the region's 25,976 model roads. | `cover.js` meta: CFRPM v7, 2025 base |
| 50 s | Each day, 81,056 people cross from Seminole County to work in Orange, and 36,530 cross the other way. | Census release CB13-R.19, ACS 2006–2010 |
| 55 s | Here one grain is one worker, and one of them is yours. | by construction: 117,586 grains for 117,586 workers |
| hold | Any two people who pass on a road could swap jobs and, together, travel less. | the swap proof, §2 |
| hold | So in the shortest morning, no one passes anyone. | the same proof |
| +1 s after release | The other lane is everything that matters besides distance. | definition: the least-work plan sees only distance |
| 104 s | I can't see those things, so the model counts them as chance. | Wilson 1967; the limit, said plainly |
| 110 s | Machine learning runs this same loop, and calls its dial a temperature. | Cuturi 2013 (04); Wikipedia, "Softmax function" |
| 2:00 | I'm Parag Gupta, a transportation planner and modeler in Orlando. | `plain.html` #about |
| 2:04 | Four of these six works sit within 8 km of this line. | measured, §6 |
| end | There are still 1,048,576 grains. | read back from the GPU |
| end | You moved 23,512 of them, and they will stay where you left them. | live count; `localStorage` |

**Interface lines.**
- *Drag to move sand. You can't add any.* Shown only if idle at 9 s.
- *Hold to see the shortest morning, as if anyone could take any job.*
- *Guess first: drag the number to how many will still cross the other way.* Optional.

The quiet link reads *The same facts, plainly*.

**The proof layer's own lines**, one key away and not counted above:
- *Trip distribution makes nothing. It moves trips that already exist.*
- *Converged doesn't mean right. It means every row and every column adds up.*
- *The Census counts how many cross, not where. I split them across the 47 crossings by lanes.*
- *Line one alone is a softmax, the step transformers use to weigh one word against another.*

**The voice.**
- First person, present tense, plain words.
- Every number has its source one step away.
- No adjectives about the owner, and no virtue words.
- One limit is said aloud (*I can't see those things*).
- One joke, kept off the screen and in the title.
- Every rule in 06 §5 holds.

---

## 10. Phone, reduced motion, no WebGL

**Phone (375 px).** The same idea in portrait, lighter.
- The line is turned to run across the short side, so the two streams flow along the long side.
- 2¹⁶ to 2¹⁷ grains. *Here one grain is about four workers*, said on screen. The printed numbers stay the Census's own.
- The camera stays at a low oblique. The grain-height dive is a short 2 s glimpse, or none under reduced motion.
- One finger digs, and press-and-hold anywhere is the hold. In Mode A, a vertical drag is the dial.
- The guided path becomes a vertical procession of the works' shapes, each tap opening a full-screen sheet.
- Plans are solved on a 128² CPU grid in a Worker. The sound is the same.

**Reduced motion.** Every move is a cut with a crossfade of 300 ms or less, and transports show as before-and-after stills with the plan's lines drawn.
- The morning is two still streams through the gates, their widths in proportion to 81,056 and 36,530.
- The hold switches between two stills, *as counted* and *shortest*, and the number changes.
- Every word is present, and anything that moves for more than 5 s has a visible pause.

**No WebGL2, or no float render targets.** A still, complete path drawn in 2D canvas or SVG from the same data:
- the line and its gates, the two flows, the twelve sentences;
- the swap toggle, the proof layer as text;
- the full works index linking to `plain.html` anchors, and the studies map.
`plain.html` is one step away from every state. A skip link to it is the first Tab stop, visible on focus from the first frame.

**Keyboard.** Every action has a key; nothing lives only on hover. The focus ring appears instantly, and the canvas is `aria-hidden` with HTML equivalents.

| Key | Action |
|---|---|
| Space | hold |
| ↑ ↓ | guess, and the dial in Mode A |
| L | the loop |
| W | the index |
| S | sound |
| Enter | open a work |
| → | next stop |
| Esc | leave, or back |

---

## 11. The seven tests, and the biggest risk

1. **Sentence.** "It is a desert of 1,048,576 grains that can be moved but never added to, and you become one grain in a real morning crossing from Seminole County into Orange." It contains no website, page, hero or section.
2. **5 / 30 / 120.**
   - By 5 s: physical sand crossing a line in one laminar, non-crossing sheet, under a number that will not move.
   - By 30 s: their hand has cut the world, their grain is blue, and the sand they moved has become a region.
   - By 120 s: if anyone could take any job, no one would pass anyone, and the other lane is everything besides distance. They held it themselves.
3. **Truth.**
   - The live transport is exact entropic optimal transport on a grid, using the heat kernel.
   - The count holds by construction, and non-collision holds by convexity, with a proof and a numerical check.
   - The Census numbers are quoted at source with their vintage.
   - The swap theorem has a two-line proof. Furness equals Sinkhorn line for line (04 T7).
   - A specialist goes deeper: the convergence slope against σ₂², the cross-ratio invariant, β\* from the odds ratio in Mode A, and the image-generator pairing dial.
   - Every claim shown is sourced in 04, 05, 06 or the sources below.
4. **Presence.** Their furrows, their blue grain drafted by lot, their guess, their hold, and their return visit all answer this visitor. The opening is seeded by the minute, so it is never the same twice.
5. **Template.** No menu bar, no headline, no buttons, no map beside text. The first frame is sand at grain scale and a groove, and the region appears only after 30 s, engraved in sand at a low oblique. Beside round 1's three screenshots, a stranger would not call it the same kind of site.
6. **Humility.**
   - Twelve sentences, one person, first person.
   - The loop of about twelve lines and the real numbers are one key away.
   - The limit is said aloud, and the flaws are shown: *no runs* at Schofield, held studies without figures, ImpactLens a mock-up, ShareFlow with no county adoption.
   - The grandeur belongs to the morning.
7. **Portfolio.**
   - By 2:00 the name and role are on screen.
   - By about 3:00 the guided path has passed four works, all within 8 km of where the visitor stood.
   - The index (W) reaches all six works, the 26 studies, the tools and films, the person, the contact and `plain.html` from any moment.

**The single biggest risk: the grains read as particles.**
- If the first five seconds look like the circuit's particle morph, the experience loses its 5-second claim.
- If the morning at the line looks like a swarm rather than people passing each other, the hold becomes a visual effect instead of a revelation.
- Everything rests on mass reading as mass (ground-bound, lit, counted), and then as people (one grain, one worker, said once).

**How to retire the risk early.** Build only the 0–5 s crossing and the 90 s hold, rough, before anything else. Film both, and show the filmstrip to three people who know nothing of the project. If they cannot say "people stopped passing each other", change the staging before building the rest.

**Lesser risks, and their answers.**
- *The visitor never holds.* The world holds once, by itself, at 95 s.
- *The vintage.* 2006–2010 is the newest vintage I found on a readable Census page. A newer one replaces it only if it is read from a page, never downloaded.
- *The gate count.* It is approximate, computed on simplified geometry, and is said as "about 47".

---

## Decisions for the director

1. **Mode A or Mode B for the hold.**
   - Mode B ships with the published release alone.
   - Mode A needs two more Census numbers from the same 2006–2010 county-to-county table: Seminole to Seminole, and Orange to Orange. I could not find them on a readable page today. The table exists, described in Census working paper McKenzie 2013, but its files are downloads, and the brief forbids downloading.
   - Mode A makes the hold the loop's own dial, with the real morning marked on it. I recommend it, if a page can supply the two numbers.
2. **One grain per worker, in the morning only.** Elsewhere the grains are simply sand, and every form says what a grain is. I recommend keeping that strict.
3. **The guess.** It is optional in the text above. I would keep it: one drag, skippable, backed by research (06 §1.6).

---

## Sources added by this concept (all read 20 December 2026)

1. US Census Bureau, "Census Bureau Reports 216,000 Workers Commute into Orange County, Fla., Each Day", release CB13-R.19, 5 March 2013, ACS 2006–2010 5-year estimates. https://www.census.gov/newsroom/archives/2013-pr/cb13-r19.html
   - Into Orange: 216,183, of whom 81,056 from Seminole, 52,642 from Osceola and 28,877 from Lake.
   - Out of Orange: 75,286, of whom 36,530 to Seminole, 16,242 to Osceola and 4,844 to Lake.
   - The release gives no margins of error.
2. McKenzie, "County-to-County Commuting Flows: 2006-10", Census working paper, 2013. https://www.census.gov/library/working-papers/2013/acs/2013-McKenzie.html (seen in search results only; UNVERIFIED beyond its existence).
3. Wikipedia, "Softmax function". https://en.wikipedia.org/wiki/Softmax_function
   - "A value proportional to the reciprocal of β is sometimes referred to as the temperature."
   - In statistical mechanics softmax is the Boltzmann distribution, with β the inverse temperature.
   - Attention in transformers is a softmax-weighted sum.
4. Wikipedia, "Iterative proportional fitting". https://en.wikipedia.org/wiki/Iterative_proportional_fitting
   - Kruithof 1937 is the earliest.
   - Deming and Stephan 1940 used it for census crosstabulations.
   - Sinkhorn 1964 gave early proofs of uniqueness and convergence.
   - Its applications include trip distribution.
5. Aristotle, *Poetics*, ch. XI, translated by S. H. Butcher (Project Gutenberg 1974). https://www.gutenberg.org/files/1974/1974-h/1974-h.htm
6. Claude API documentation, migration guide to API version 2026-10-21: requests that send `temperature`, `top_p` or `top_k` return an error. https://platform.claude.com/docs/en/api/migration-2026-10-21
   - **Consequence:** the experience must not say that AI products expose a temperature dial. It says only that machine learning calls 1/β a temperature, which source 3 supports.
7. Measured in this folder: `_scratch/concept-dramatist/lines.cjs` and `shared-line.cjs`. They give the plate centres' distances to the county lines and the road crossings of the Seminole–Orange (47), Lake–Orange (17) and Osceola–Orange (52) lines, on `counties.js` simplified to about 200 m and `cover.js` roads simplified to 12 m.

Everything else cited here is from `research/01` to `06`, by strand and section.
