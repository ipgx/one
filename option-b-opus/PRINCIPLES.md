# Principles: Repose

Option B (MASS). Nine art and architecture principles for the director's final concept, hire 2 of 3, after the red team, 20 December 2026. They govern the build; they are not a moodboard. Each gives:
- **the principle** in one line;
- **where it comes from**, with its source;
- **what it does to a person**;
- **how the build embodies it**, exactly;
- **how a critic checks it**, with a number or a hook that can fail.

Keys: R1–R7 are `research/01` to `research/07`; RT2 is `concepts/red-team.md`; DF2 is this pass's measurements in `_scratch/director-final-2/`; F01–F15 are the final look frames in `concepts/look/final/`; L1–L16 are the lines in CONCEPT §9.1. Hooks (`window.__repose.*`) are specified in BUILD-PLAN §9.6. The draft these replace is in `Delte_This/director-2-draft/PRINCIPLES.md`; RT2's charges against P3, P5, P6, P7 and P9 are answered below.

---

## P1. The law makes the form

**The principle.** No form in the land is drawn. Every hollow, crest and slope is the loop's output, and the one law that makes it sand (no slope steeper than repose) is a theorem about prices, not a rule imposed on a mesh. It holds in every frame, the opening included.

**Where it comes from.**
- Robert Hooke's anagram (1675, decoded 1705): as the flexible line hangs, so the rigid arch stands, inverted; Gaudí's hanging model for the Colònia Güell church (R3 P8, sources [21], [22]).
- Chladni's sand figures, where sand gathers on the still lines of a vibrating plate (R3 P8, source [23]).
- L. C. Evans, "Partial Differential Equations and Monge–Kantorovich Mass Transfer", §11: the sandpile's slope limit read as the Monge–Kantorovich constraint, added grains rolling down transport rays (R3 P8, source [24]).
- The angle of repose of dry sand, 34° (Wikipedia, "Angle of repose"; antlion pits dug with walls at that angle).

**What it does to a person.** A visitor sees sand and believes it before knowing why. A specialist recognises a law, not an illustration, and can test it anywhere, even while the land is still opening.

**How the build embodies it.**
- The land's height at every point is H(x) from the loop's live column factors, carried over the ground by the walk (CONCEPT §7.3); at first light it is softmin₂(L0, W_t), the plain and the places whose rows have arrived. Both are soft minima of 1-Lipschitz functions. The vertex shader reads only the land textures; no noise, curve or sculpted asset enters the height.
- Every displayed field is one computed field or a mix of two with one weight for the whole land (never a per-place clock), so every frame keeps the bound.
- Texture belongs to shading only: ripples, grainflow streaks, glints and the works' relief perturb normals and albedo, never positions.
- One kilometre of price is drawn as tan 34° = 0.6745 km of height, so the bound stands at the angle of repose.
- The land changes only when the loop's numbers change: rows arriving at first light, the ladder during the warming and the holds, the re-solve after a move, the struck step.

**How a critic checks it.**
1. `__repose.slopeAudit()` samples 100,000 pairs of neighbouring land samples (grid and tile, axes and diagonals, land cells only) in the current state and returns the largest |ΔH| / |Δx| in km of price per km. It must be at most 1.001 in every state. Through B0 it is sampled at 10 Hz by `?test=1` and logged; the maximum over the opening must be at most 1.001 (DF2: 0.9987 in every dawn field, 0.9994 in mixes of consecutive fields).
2. `__repose.fallAudit()` returns, for every grain, H(home) − H(job) against the trip's road length. Violations (fall greater than length by more than 0.01 km) must be 0 of 262,144 in every state (DF2: 0 in four states).
3. `__repose.landHash()` changes on a frame only if `__repose.state().vHash` changed, a row arrived, or a ladder mix moved; with β fixed and no move, the hash is constant for 60 s while the grains trade.
4. The vertex shader string in `js/repose/gpu/terrain.js` and every file of the field code (`land.worker.js`, `land-ref.js`, `gpu/land.js`) contain no `noise`, `fbm` or `simplex`; those appear only in the fragment shader's material block.

---

## P2. Every axis is a quantity

**The principle.** Plan position is ground at 1:1; height is the price of a trip to work in kilometres, at one stated scale; a trip stood on end is drawn at the same scale, so the land and a trip can be compared by eye.

**Where it comes from.**
- Gaspard Monge, *Géométrie descriptive* (1799): plan and elevation at right angles recover a solid exactly; it came from the mind that framed cut and fill (R3, source [55]).
- The Samrat Yantra at the Jantar Mantar, Jaipur (completed 1734): you stand inside the instrument and your position is the reading; its resolution is stated (R3 P9, source [25]).

**What it does to a person.** The strangeness is earned. After the visitor's own trip stands on end beside the land, they read heights as kilometres; held, the tip meets their home's level, and the right triangle in the sand is understood, not just seen (F10).

**How the build embodies it.**
- One constant, `REPOSE_V = Math.tan(34 * Math.PI / 180)`, scales every height: the land, the tile, the standing thread, the level hairline, the guess threads, the coast's cut face. The owner's comparison chose it over a stretched height (CONCEPT §0.6.1).
- The released trip is the road route from the home's own road point to its job's centre; its thread is its road length × `REPOSE_V`, rising from the land at the job; the level hairline runs from the home at the home's height.
- The held trip is the straight run from the home down to the centre of the hollow its land falls to; its thread is that length × `REPOSE_V`, standing at the floor.
- The heights of the home and of the job's centre used by the thread and the level come from exact prices (`priceAt`, BUILD-PLAN §3.3), not from the field textures.
- The phone's and the no-WebGL fallback, FLAT-2D, is Monge's second projection: a section at 1:1 in length and `REPOSE_V` in height.

**How a critic checks it.**
1. `__repose.inspect('visitor')` returns { routeKm, dijkstraKm, straightKm, threadDrawn, homeH, jobH, state }. Released: routeKm equals dijkstraKm within 0.1%. Held: routeKm equals straightKm within 0.1%. Always: threadDrawn equals routeKm × 0.6745 within 0.1%.
2. **T-meet** (Node, `land.test.mjs`): at 1,000 random homes, held at β = 2, |H(centre) + L − H(home)| ≤ max(0.15 km, 3% of L) of price at 95% of them or more, exact prices (DF2: 99.5%). Live: `__repose.meetAudit()` reports the same gap for the visitor's held trip, and it must pass.
3. `grep -c "REPOSE_V =" js/` returns 1, and no other vertical factor exists (`grep -n "heightScale\|exaggerat" js/` returns nothing).

---

## P3. Nothing made, everything moved

**The principle.** One number holds while everything moves: the trips are never made or lost, the jobs are moved and never made, and when a hollow fills with its grains it receives exactly the trips that go there.

**Where it comes from.**
- Walter De Maria, *The New York Earth Room* (1977): a work defined by its volume and weight, 250 cubic yards (R3 P3, source [5]).
- D.A.ST. Arteam, *Desert Breath* (1997): 89 cones from the sand of 89 pits (R3 P2, sources [3], [4]).
- Monge's *déblais et remblais* (1781): the earth dug and the earth filled, at least work (R4 §1).

**What it does to a person.** Conservation is felt before it is said: the count does not flicker while a desert opens and a town's jobs move, and the heap on the hollow's floor is the hollow's own trips, every one.

**How the build embodies it.**
- The count, *262,144 trips to work*, is read back from the grain state every 30 frames: grains whose job is a valid place. No literal appears in the source.
- A move relabels jobs; the total of `b` is read back from the GPU after it.
- The pour: during a hold, every grain within 9 km of the eye whose held job is a place in view slides to that place's floor and lies there in its heap; each heap holds exactly the grains whose held job is that place, within the drawn radius.
- Prices have no zero: the land's mean level is fixed by a stated convention (the gauge), said once in the mathematics band. It is not offered as evidence of conservation (RT2 W8).

**How a critic checks it.**
1. `grep -rn "262144\|262,144" js/` finds no literal; `__repose.count()` returns 262,144 in every beat on the desktop and 65,536 on PHONE-GPU.
2. After any move, `__repose.state().jobsTotal` equals the count.
3. During a hold, `__repose.pourAudit()` returns, for every heap in view, the number of beads in it and the number of grains within the drawn radius whose held job is that place; the two are equal.

---

## P4. Order must be held

**The principle.** The least-work morning exists only under sustained effort; let go and the most probable morning returns.

**Where it comes from.**
- Marina Abramović and Ulay, *Rest Energy* (1980): an arrow held taut between two bodies for about four minutes (R7 §3.2).
- A. G. Wilson (1967): the gravity model is the most probable spread of trips given the totals and the cost; least work is its cold limit (R4 §3).

**What it does to a person.** The visitor feels in their hand that order is imposed and that the real morning is the resting state. Holding the land into hollows and watching it slump when they let go is the revelation's second truth, felt before L4 says it.

**How the build embodies it.**
- The hold raises β from 0.1 to 2 over 3.0 s along the ladder and keeps it there while held; release eases it back over 2.0 s (CONCEPT §3, B4, B6).
- The hold is available from B4's entry onward in every state, by pointer, touch, Space on the world, or H.
- No readout, no word and no code appears during a hold.

**How a critic checks it.**
1. `__repose.beatLog()` shows `holdEnabled: true` in every state from B4's entry to the end.
2. 2.5 s after any release, `__repose.state().beta` is 0.1 and `landHash()` equals the warm rung's hash.
3. A filmstrip at 4 frames a second through a hold and release shows no text change between hold start and release + 3.0 s.

---

## P5. The whole beyond one glance, every part resolvable

**The principle.** At every resting view the land runs out of the frame and the nearest parts are resolvable: the whole is never held in one glance, but it is always counted.

**Where it comes from.** Kant, *Critique of Judgement* §26, after Savary on the pyramids: neither too far, where the tiers blur, nor too near, where the eye forgets the first tiers before it reaches the last (R6 §1.4, source [7]).

**What it does to a person.** The small self (Bai et al. 2017, R6 §1.2): vastness first, then the visitor's own grain and its hollow within it.

**How the build embodies it.**
- The rests of CONCEPT §3 are placed so that the land crosses at least one frame edge and the box's four corners are never all in frame.
- At the chamber the poured grains are beads 25 m across, at least 2 px within 9 km of the eye; the fine tile gives the land 23 m samples around the focus.
- The visitor rises from one grain to 512 hollows by their own hand (B1).
- The count stands as the only number from the first frame.

**How a critic checks it.**
1. `__repose.restAudit()` at LOW, HIGH, TRIP, CHAMBER, WORK and RETURN returns, for each: the share of the frame's border covered by land (at least 30%) and the number of the box's corners in frame (at most 3). At CHAMBER, held, it also returns the beads in frame at 2 px or more: at least 1,000.
2. The 5 s, 8.6 s and pull-out-end frames match F04, F06 and F07 in composition: horizon within 5% of the frame height of the look frame's, the grain within 10% of the frame width of its position there.
3. At the end of B1, the grain and at least 200 hollows' floors project inside the frame (`restAudit('HIGH').hollowsInFrame`).

---

## P6. The hold builds the chamber

**The principle.** The visitor's own act makes the room: held, the land around their home falls into their place's hollow, its walls stand at 34°, and they stand on its rim and look down into it.

**Where it comes from.**
- Chand Baori, Abhaneri: a stepwell built as an inverted pyramid, its flights of steps seen from the rim as one descending room, cooler at the bottom (R3 P16, source [19]).
- The Egyptian temple: toward the sanctuary, outside light falls and access narrows (R3 P16, source [28]).
- The antlion's pit, dug in sand with walls at the critical angle of repose (Wikipedia, "Angle of repose").

**What it does to a person.** Separation from the everyday, then quiet. The visitor looks down into the morning of the place they live, sees its trips gathered on the floor, and watches their own trip run straight down to them.

**How the build embodies it.**
- During the first hold the camera glides over 4.0 s to CHAMBER: from the held hollow's centre, march along the bearing 90° from the home's, on the side nearer the sun's azimuth, until the held land stops rising (R); the eye at 1.3 R along it, 0.4 R above the land; looking at (2 C_h + H)/3, 0.25 R up; lens 50° (CONCEPT §3). The sun is behind the eye's shoulder, so the far wall is lit.
- The hollow's grains pour to its floor (P3).
- With sound on, the low-pass closes from 12 kHz to 2.5 kHz as the walls rise.
- On release the walls slump, the camera sinks with the land, and the room opens (F11).

**How a critic checks it.**
1. `__repose.restAudit('CHAMBER')` while held: the lit far wall (sunlit land pixels beyond the hollow's centre) covers at least 30% of the frame. This replaces the draft's darkness check, which rewarded a dark frame (RT2 W4).
2. The same audit returns the screen positions of the thread's foot, its tip, the home and the level's far end: all four lie inside the frame with a 60 px margin.
3. `__repose.audio().lowpassHz` at CHAMBER, held, is at most 2,500.

---

## P7. The works are cut and filled into the sand

**The principle.** The works are found as an archaeologist finds a road: each work's subject is cut into the sand or raised from it, in stone, at its real place and geometry, and found by the light on its edges, never by a label on the land.

**Where it comes from.**
- Chaco Canyon's roads, identified mainly from the air in low-sun photographs by their faint relief and shadows; some are now nearly invisible on the ground (R3 P10, sources [14], [15]).
- The Nazca lines, made by lifting the dark surface stones to show the pale ground beneath (R3 P1, source [16]).
- Monge's *déblais et remblais*: cut and fill, the founding question of this option's mathematics (R4 §1).

**What it does to a person.** Discovery replaces labels. A street and its buildings appear as a cut and its plinths in the sand of the morning; the visitor recognises a place before reading its name.

**How the build embodies it.**
- Every work is rasterised from its plate into a mask at its real place and geometry: corridors, walks, rings and segment lines as **cuts**; footprints, flagged zones and study discs as **plinths** (CONCEPT §6). The mask perturbs the land's normals at its edges as a few metres of relief would, and gives the stone its albedo (0.30, 0.25, 0.20) for plinths, (0.24, 0.21, 0.18) for cuts. Relief belongs to shading; it never moves the surface (P1).
- At WORK the view looks down within 15° of the land's mean normal over the work, with the sun at 30° on today's path. The sun is not lowered for works: at 12° the land's own folds shadow about half of a work (RT2 W5; DF2).
- Nothing on the land is labelled; records open from the stone, the index and the code.

**How a critic checks it.**
1. At WORK, `__repose.restAudit('WORK')` returns stoneWidth (the share of the frame's width spanned by the work's stone pixels), stoneLit (the share of stone pixels in sunlight) and faceOnDeg (the angle between the view direction and the land's mean normal over the work): at least 0.35, at least 0.80 and at most 15 for each of the six works.
2. `__repose.sun().altitudeDeg` is 30 at every WORK rest.
3. No DOM text is anchored to a land position: `document.querySelectorAll('[data-land-anchor]').length` is 0.
4. The three-stranger test (CONCEPT §11) asks *"What is this?"* about F14 and the build's own WORK frame for Kennedy; two of three say a street, a road or buildings.

---

## P8. Silence is least work

**The principle.** The land sounds only when it moves; held and settled, it is silent.

**Where it comes from.**
- Burke, *Enquiry* (1757), Part II: privation (vacuity, darkness, silence) is great; a single strong sound after silence is grand (R6 §1.4, source [8]).
- Xenakis: all sound is an integration of grains (R3 P18, source [42]).
- Booming dunes: avalanching sand sounds for minutes, up to 105 dB (R3 P18, source [43]).

**What it does to a person.** The body hears the morning change, and hears order as silence.

**How the build embodies it.**
- Sound is off until chosen; one control and S toggle it.
- The granular rate follows the land's mean change of height per second (at first light, the places opening per second); the boom marks the first hollow opening and each crater opening (CONCEPT §4.7).
- Once the held land has settled (mean change under 1 m of price per second), the grains stop.

**How a critic checks it.**
1. `__repose.audio()` returns {on, grainsPerSec, booms, lowpassHz}. With sound on: grainsPerSec is 0 whenever the land's mean change has been under 1 m per second for 0.5 s; at least 20 while the land opens at first light; booms equals 1 by the end of B0, plus 1 per crater opening.
2. With sound off, no AudioContext exists (`__repose.audio().on` is false).

---

## P9. One in the mass

**The principle.** The visitor is one grain among 262,144, with a real home on a real road; the mass is seen once, poured into their hollow; and the only colour in the world belongs to what they caused.

**Where it comes from.**
- Ai Weiwei, *Sunflower Seeds* (Tate, 2010–11): over 100 million porcelain seeds, each painted by hand (R3 P4, source [11]).
- Stan's Cafe, *Of All the People in All the World*: one grain of rice per person, and each visitor is handed one (R6 §2.4).

**What it does to a person.** The self shrinks, then the vast turns personal: the visitor's grain lies in a heap of its neighbours' grains on the floor of their own hollow.

**How the build embodies it.**
- From the first frame, one grain is the visitor's: a real grain of the chain, with a home point sampled on a road and a job from the chain's state.
- At the chamber the hollow's grains are seen as beads, 25 m across, near-white, poured into a heap on the floor (F10). Beads are drawn nowhere else, because beads lying at their homes trace the roads (RT2 W8).
- Cobalt (sRGB #3D8BFF) marks only the visitor's grain, route, standing thread and level, the move's ring and line, and the guess threads (CONCEPT §4.5).
- The count carries its unit: *262,144 trips to work*.

**How a critic checks it.**
1. A pixel audit of every timed screenshot: pixels within 10° of the accent's hue and above 0.5 chroma fall only inside `__repose.accentMask()` (the screen boxes of accent objects, dilated by 3 px).
2. `__repose.inspect('visitor').home` lies on a road segment of `cover.js` within 1 m.
3. Outside holds, `__repose.beads().drawn` is 0 once the pour has returned (2.0 s after a release).
