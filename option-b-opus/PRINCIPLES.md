# Principles: Repose

Option B (MASS). Nine art and architecture principles for the director's concept, hire 2 of 3, 20 December 2026. They govern the build; they are not a moodboard. Each gives:
- **the principle** in one line;
- **where it comes from**, with its source;
- **what it does to a person**;
- **how the build embodies it**, exactly;
- **how a critic checks it**, with a number or a hook that can fail.

Keys: R1–R7 are `research/01` to `research/07`; DG is this pass's measurements in `_scratch/director-2/`; L01–L15 are the look frames in `concepts/look/`; L1–L16 are the lines in CONCEPT §9.1. Hooks (`window.__repose.*`) are specified in BUILD-PLAN §9.6. The style of the fired director's principles is kept on purpose (`reviews/direction-1.md`, "keep").

---

## P1. The law makes the form

**The principle.** No form in the land is drawn. Every hollow, crest and slope is the loop's output, and the one law that makes it sand (no slope steeper than repose) is a theorem about prices, not a rule imposed on a mesh.

**Where it comes from.**
- Robert Hooke's anagram (1675, decoded 1705): as the flexible line hangs, so the rigid arch stands, inverted; Gaudí's hanging model for the Colònia Güell church, photographed and turned upside down (R3 P8, sources [21], [22]).
- Chladni's sand figures, where sand gathers on the still lines of a vibrating plate (R3 P8, source [23]).
- L. C. Evans, "Partial Differential Equations and Monge–Kantorovich Mass Transfer", §11: the sandpile's slope limit read as the Monge–Kantorovich constraint, added grains rolling down transport rays (R3 P8, source [24]).
- The angle of repose of dry sand, 34° (Wikipedia, "Angle of repose", table; antlion pits dug with walls at that angle).

**What it does to a person.** A visitor sees sand and believes it before knowing why. A specialist recognises a law, not an illustration, and can test it anywhere.

**How the build embodies it.**
- The land's height at every point is H(x) = −(1/β) ln Σ_j v_j e^(−β d(x, j)) then the walk to the road (CONCEPT §7.3), from the loop's live column factors. The vertex shader reads only the land textures; no noise, curve or sculpted asset enters the height.
- Texture belongs to shading only: ripples, grainflow streaks and glints perturb normals and albedo, never positions (CONCEPT §4.2).
- One kilometre of price is drawn as tan 34° = 0.6745 km of height, so the theorem's bound, a slope of 1, stands at the angle of repose.
- The land changes only when the loop's factors change: at dawn (rows arriving, then the ladder), during holds (the ladder), and after a move (the re-solve).

**How a critic checks it.**
1. `__repose.slopeAudit()` samples 100,000 pairs of neighbouring land samples (grid and tile, axes and diagonals) in the current state and returns the largest |ΔH| / |Δx| in km of price per km. It must be at most 1.001 in every state: dawn, warm, held, moved, moved and held.
2. `__repose.fallAudit()` returns, for every grain, H(home) − H(job) against the trip's length (the best walk to a road, then the drive). Violations (fall greater than length by more than 0.01 km) must be 0 of 262,144 in every state (DG2 found 0 in four states).
3. `__repose.landHash()` changes on a frame only if `__repose.state().vHash` changed or a ladder mix moved; with β fixed and no move, the hash is constant for 60 s while the grains trade.
4. The vertex shader string in `js/repose/gpu/terrain.js` and every file of the field code (`land.worker.js`, `land-ref.js`, `gpu/land.js`) contain no `noise`, `fbm` or `simplex`; those appear only in the fragment shader's material block.

---

## P2. Every axis is a quantity

**The principle.** Plan position is ground at 1:1; height is the price of a trip to work in kilometres of road, at one stated scale; a trip stood on end is drawn at the same scale, so the land and a trip can be compared by eye.

**Where it comes from.**
- Gaspard Monge, *Géométrie descriptive* (1799): plan and elevation at right angles recover a solid exactly; it came from the mind that framed cut and fill (R3, source [55]).
- The Samrat Yantra at the Jantar Mantar, Jaipur (completed 1734): you stand inside the instrument and your position is the reading; its resolution is stated (R3 P9, source [25]).

**What it does to a person.** The strangeness is earned. After the visitor's own trip stands on end beside the land, they read heights as kilometres, and the held moment, when the tip meets their home's level exactly, is understood, not just seen.

**How the build embodies it.**
- One constant, `REPOSE_V = Math.tan(34 * Math.PI / 180)`, scales every height: the land, the tile, the standing thread, the level hairline, the guess mark, the coast's cut face.
- The visitor's route is a straight walk to the best road (often none) and then the real Dijkstra path; its standing thread is its length × `REPOSE_V`, rising from the land at the job; the level hairline runs from the home at the home's land height (CONCEPT §3, B3).
- Held (β = 2), the visitor's trip goes to the place their land falls to, and its tip meets the level within the land's resolution (L07; DG12).
- The phone's and the no-WebGL fallback, FLAT-2D, is Monge's second projection: a section at 1:1 in length and `REPOSE_V` in height.

**How a critic checks it.**
1. `__repose.inspect('visitor')` returns {routeKm, dijkstraKm, threadDrawn, homeH, jobH}. routeKm equals dijkstraKm within 0.1%; threadDrawn equals routeKm × 0.6745 within 0.1%.
2. Held at β = 2: |jobH + routeKm − homeH| ≤ max(0.15 km, 3% of routeKm) of price for the visitor's held trip (DG12 measured a median gap of 4% on the look model's 0.2 km chamfer grid; the build's jump flood and 23 m tile must do better).
3. `grep -c "REPOSE_V =" js/` returns 1, and no other vertical factor exists (`grep -n "heightScale\|exaggerat" js/` returns nothing).

---

## P3. Nothing made, everything moved: every hollow has its rise

**The principle.** One number holds while everything moves; jobs are moved, never made; and the land keeps its volume, so a hollow dug in one place is paid for by a rise elsewhere.

**Where it comes from.**
- Walter De Maria, *The New York Earth Room* (1977): a work defined by its volume and weight, 250 cubic yards (R3 P3, source [5]).
- D.A.ST. Arteam, *Desert Breath* (1997): 89 cones from the sand of 89 pits; under a low sun cut and fill have opposite light signatures (R3 P2, sources [3], [4]).
- Monge's *déblais et remblais* (1781): the earth dug and the earth filled, at least work (R4 §1).

**What it does to a person.** Conservation is felt before it is said: the count does not flicker while a desert opens, and the crater the visitor causes is matched by the land rising around it.

**How the build embodies it.**
- The count, 262,144, is read back from the grain state every 30 frames: grains whose job is a valid place. No literal appears in the source.
- A move relabels jobs; the total of `b` is read back from the GPU after it.
- The gauge: every land field is shifted so its mean height over the land is the same constant (CONCEPT §4.2). Prices are defined only up to a constant; this choice makes the sand's volume constant.

**How a critic checks it.**
1. `grep -rn "262144\|262,144" js/` finds no literal; `__repose.count()` returns 262,144 in every beat on the desktop and 65,536 on PHONE-GPU.
2. After any move, `__repose.state().jobsTotal` equals the count.
3. `__repose.volume()` returns the land's mean height for the current field; across warm, held, moved and moved-held fields it is equal within 10⁻⁶ km.
4. At the second hold, the land inside the crater (more than 6 km of price below the median) has a volume deficit equal to the surplus outside it within 10⁻³ of either (the gauge, measured on the field).

---

## P4. Order must be held

**The principle.** The least-work morning exists only under sustained effort; let go and the most probable morning returns.

**Where it comes from.**
- Marina Abramović and Ulay, *Rest Energy* (1980): an arrow held taut between two bodies for about four minutes (R7 §3.2).
- A. G. Wilson (1967): the gravity model is the most probable spread of trips given the totals and the cost; least work is its cold limit (R4 §3).

**What it does to a person.** The visitor feels in their hand that order is imposed and that the real morning is the resting state. Holding the land into dunes and watching it slump when they let go is the revelation's second truth, felt before L4 says it.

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

**What it does to a person.** The small self (Bai et al. 2017, R6 §1.2): vastness first, then the visitor's own grain within it.

**How the build embodies it.**
- The rests of CONCEPT §3 are placed so that the land crosses at least one frame edge and the box's four corners are never all in frame.
- Within 9 km of the eye the grains are drawn as beads of at least 2 px; the fine tile gives the land 23 m samples around the focus.
- The count stands as the only number from the first frame.

**How a critic checks it.**
1. `__repose.restAudit()` at LOW, HIGH, GRAIN, CHAMBER, RIM, WORK and RETURN returns, for each: the share of the frame's border covered by land (at least 30%), the number of the box's corners in frame (at most 3), and the nearest bead's size in pixels (at least 2).
2. The 5 s, 6.5 s and 12 s timed screenshots match L03, L04 and L05 in composition: horizon within 5% of the frame height of the look frame's.

---

## P6. The hold builds the chamber

**The principle.** The visitor's own act makes the room: held, the land around them falls into their place's hollow, walls rise at 34° on every side, and the sky narrows to a disc.

**Where it comes from.**
- Chand Baori, Abhaneri: a stepwell built as an inverted pyramid, cooler at the bottom (R3 P16, source [19]).
- The Egyptian temple: toward the sanctuary, outside light falls and access narrows (R3 P16, source [28]).
- The antlion's pit, dug in sand with walls at the critical angle of repose (Wikipedia, "Angle of repose").

**What it does to a person.** Separation from the everyday, then quiet. The visitor stands inside the morning of the place they chose, and watches their own trip run straight down to them.

**How the build embodies it.**
- During the first hold the camera glides over 2.5 s from GRAIN to CHAMBER, onto the hollow's floor 0.7 km from its centre, looking up the wall toward the home (CONCEPT §3, B4; L07).
- Within 9 km of the eye, the grains whose held job is this place slide from their homes down the walls to the floor.
- With sound on, the low-pass closes from 12 kHz to 2.5 kHz as the walls rise.
- On release the walls slump and the camera rises 0.8 km: the room opens (L08).

**How a critic checks it.**
1. `__repose.restAudit('CHAMBER')` while held: the land's silhouette stands at least 20° above the horizon at both side edges of the frame, and the sky's region is bounded by land on both sides (no side edge pixel row of sky below 15% of the frame height).
2. The frame's mean luminance at CHAMBER, held, is at most 0.6 of the mean at GRAIN.
3. `__repose.audio().lowpassHz` at CHAMBER, held, is at most 2,500.

---

## P7. Raking light reveals what was always cut

**The principle.** The works are found as an archaeologist finds a road: dark stone uncovered in pale sand, drawn only by low light, with no label on the land.

**Where it comes from.**
- Chaco Canyon's roads, identified mainly from the air in low-sun photographs; some are now nearly invisible on the ground (R3 P10, sources [14], [15]).
- The Nazca lines, made by lifting dark pebbles to show the pale ground beneath (R3 P1, source [16]).

**What it does to a person.** Discovery replaces labels. The first work the visitor meets lies beside their own home, in the light of the morning they are watching (L06).

**How the build embodies it.**
- Every work is rasterised from its plate into a stone mask at its real place and geometry (Kennedy's 3,509 footprints, Schofield's ring, the Apopka zones, Oviedo's walks, the LYNX and Votran stops and rings, the 26 study discs, ShareFlow's 175 over-capacity segments; CONCEPT §6).
- The sun stays at or below 14° at every rest until the return.
- The GRAIN rest's bearing puts the nearest work in frame; the WORK rest frames a named work so that its stone fills at least a fifth of the frame's width (L14).

**How a critic checks it.**
1. `__repose.sun().altitudeDeg` is at most 14 at every rest before *Arrive*.
2. At GRAIN, the nearest work's stone covers at least 0.5% of the frame's pixels (`__repose.restAudit('GRAIN').stonePx`).
3. At WORK, the named work's stone spans at least 20% of the frame's width.
4. No DOM text is anchored to a land position: `document.querySelectorAll('[data-land-anchor]').length` is 0.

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
- The granular rate follows the land's mean change of height per second; the boom marks the dawn front passing the camera and the crater opening (CONCEPT §4.7).
- Once the held land has settled (mean change under 1 m of price per second), the grains stop.

**How a critic checks it.**
1. `__repose.audio()` returns {on, grainsPerSec, booms, lowpassHz}. With sound on: grainsPerSec is 0 whenever the land's mean change has been under 1 m per second for 0.5 s; at least 20 during the dawn opening; booms equals 2 by the end of B0 plus 1 per crater opening.
2. With sound off, the AudioContext is not created (`__repose.audio().on` is false and no context exists).

---

## P9. One in the mass

**The principle.** The visitor is one grain among 262,144, with a real home on a real road, and the only colour in the world belongs to what they caused.

**Where it comes from.**
- Ai Weiwei, *Sunflower Seeds* (Tate, 2010–11): over 100 million porcelain seeds, each painted by hand (R3 P4, source [11]).
- Stan's Cafe, *Of All the People in All the World*: one grain of rice per person, and each visitor is handed one (R6 §2.4).

**What it does to a person.** The self shrinks, then the vast turns personal.

**How the build embodies it.**
- The visitor's grain is a real grain of the chain, with a home point sampled on a road and a job from the chain's state.
- Cobalt (sRGB #3D8BFF) marks only their grain, route, standing thread and level, the move's ring and line, and the guess mark (CONCEPT §4.5).

**How a critic checks it.**
1. A pixel audit of every timed screenshot: pixels within 10° of the accent's hue and above 0.5 chroma fall only inside `__repose.accentMask()` (the screen boxes of accent objects, dilated by 3 px).
2. `__repose.inspect('visitor').home` lies on a road segment of `cover.js` within 1 m.
