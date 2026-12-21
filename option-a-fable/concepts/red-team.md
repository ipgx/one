# Red team: grown once, over water

Option A (LIFE), round 2. Written on 21 December 2026 against `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md` as the director left them at 23:05 on 20 December, before the final decision.

**How this was made.** I read the brief, `OPTION.md`, the three documents whole, both gate reviews (their rulings bind me too), the six research notes, the heretic's concept whole and the other two in part, and the head of the reference board. No earlier red team's work was on disk. I viewed the director's frames, the three round-1 screenshots beside them, the mathematician's first-sight sketch and the gate's turn frame. Then I ran what the plan leaves open and what I doubted: twelve small scripts and two copies of the director's sketch, in `_scratch/red-team/` (its `README.txt` lists each with its output file). "Measured here" means run tonight in Node 22 on `data/` or on the director's own `view-data.js`, or shot with `tools/shoot.mjs`. The model is the mathematician's, imported unchanged. I changed no file outside `_scratch/red-team/` and this memo.

Frames called `f1`, `f3`, `e5` and so on are the director's, in `_scratch/director/shots/`. Every `.out` file and every frame under `shots/` is mine, in `_scratch/red-team/`.

While I worked, the preview data keeper wrote `preview/data/CHECK.md` (23:41). Two of its findings bear on this memo. I use them and say where: the first sight stands 28 km high, not 22, and a line drawn near the low point drops the whole sky.

**The short of it.** I tried to kill it and could not kill the idea. Its law is true, and truer than its own hand shows. The picture holds 60 frames a second with room. It is not a landing page. But three things in the documents would waste a build:

1. **The turn cannot be seen from where the visitor stands.** In the director's own reference visit, not one kilometre of the visitor's missing reflection is inside the arrival frame.
2. **Most visitors are not the visitor that was rehearsed.** One line, which is what most people draw, ends with nothing of its own seven or eight times in ten.
3. **The first sight is pale, and by measurement khaki**, the colour review 2 forbade. Nothing in it has weight.

Each has a repair that I measured, or drew with the director's own sketch. Two constants do most of the work: the sky drawn at half its height or lower, and the sheet four times as dense. Ten wounds follow, the gravest first. Every fix has a letter, so that the director can take it or refuse it by name.

## 1. What I tried to break and could not

**1.1 The law is the rule's, not the formula's.** I expected to show that "early a touch is enough, late it is not" is made by the hand's own arithmetic: thirty times something early, thirty times nothing late. So I gave the heretic's six joiners (four lines each) five different hands, early and at step 300 (`hands.mjs`, mesh 48). Km of ridge the twin lacks, lowest / middle / highest:

| Hand | Conductivity under the first stroke | Early (steps 10 to 28) | Late (step 300, read at 600) |
|---|---|---|---|
| The plan's touch: thirty times, cap 0.95 | 0.95 | 80 / 102 / 169 | 0 / 3 / 3 |
| The plan's built line: set to 0.95 | 0.95 | 58 / 102 / 159 | 6 / 46 / 79 |
| Three times (1.3 times the radius) | 0.33 | 61 / 95 / 163 | 0 / 2 / 3 |
| A bead: the same small amount of new tissue at any time (0.02 on empty sky) | 0.22 | 57 / 92 / 157 | 0 / 0 / 3 |
| A gather that makes no tissue (70% of what lies 3 to 9 km away is moved under the finger) | 0.75 | 75 / 136 / 176 | 3 / 10 / 20 |

A hand a third as strong, and a hand that is the same absolute amount early and late, still place nine tenths as much ridge early (95 and 92 km against 102) and nothing late. The law holds, and at its true size: a built line late keeps about half. My attack failed. It left one finding, which is W5.

**1.2 The frame rate.** I copied the director's sketch and made it redraw every pass every frame (`perf.html`, `perf.out`). One frame costs 0.2 to 0.9 ms on the RTX 4060 at 1440 by 900; 3.0 to 4.8 ms on the Intel chip; 5.1 to 5.8 ms on the Intel chip at 2,080 by 1,250, which is the plan's cap of 2.6 million pixels. The pass along the sun is 0.8 to 1.2 ms on the Intel chip. The sketch has straight tubes and no grains, so the build will cost more, but there is a factor of three in hand on the weak GPU. The plan promised 30 frames a second there. It can hold 60. What can still hitch is in W10.

**1.3 The owner's facts.** Twelve quoted figures and sentences in parts 6 and 9 are in `plain.html` word for word, and Spring Garden's 171 dwelling units are in `studies.js`. One figure is not a printed one: 3,509 buildings is a count from the Kennedy plate's data (strand 5). Review 2 and the data keeper checked more of them than I did.

**1.4 A landing page in disguise.** No. Beside the three round-1 screenshots (`shots/beside-round-1.png`) nobody would say "same kind of site". One state comes near the banned list: an open work is a picture with a card beside it (W6).

## 2. The wounds

### W1. The turn cannot be seen from where the visitor stands

The mirror image of a vein that hangs z km up and d km away lies at an angle of atan((z + 2.2) / d) below the horizon. The arrival frame ends 25 degrees below the horizon. The drawn mirror is 38% strong at 20 degrees and 11% at 39. So a vein 30 km up must be 70 km away before its image is in the frame at all. A sky 44 km high throws its reflection at the visitor's feet, where the water is nearly clear.

Measured on the director's reference visit (four long lines, the visit every frame was drawn from), from the arrival place of `f3` (`refvisit.out`, `imgdiff.out`):

| | Sky at the plan's height | Sky at half that |
|---|---|---|
| The visitor's own ridge, 68 km: mirror image inside the frame | 0 km | 33 km |
| Everything that differs as vein, tube for tube, 422 km: mirror image inside the frame | 172 km | 247 km |
| Pixels that change when the water switches between the twin and plain water (my re-shoot, no words) | 0.36% of the frame | 1.29% |

The director's own pair, `f3` and `f4`, differ in 0.59% of the frame. The staged pair `e5` and `e6` differ in 2.86%, and to get that the sketch brought the sky down to Melbourne and put the eye at 400 m, 54 km back. No beat of the plan takes a visitor there.

So at 87 seconds "Touch the water." sits clamped at the bottom edge, the finger shows the visitor nothing of theirs, and the sentence with the figure follows all the same. Principle 4 has a real check, and the geometry fails it. An open work makes it worse: brought down to Kennedy Boulevard the far sky stands 62 km in the middle and 81 at the highest, not 44 (the keeper's figures).

- **W1a. Draw the sky at half its height, or lower.** The scale is the one declared constant of the hanging (`CONCEPT.md` part 7), so principle 1 is untouched. The highest place of the set body comes to about 22 km and the first sight to about 14. The gains for the reference visit are in the table. For ordinary visitors (W2) the middle visitor's differing vein with its mirror image in frame goes from 10 to 76 km for one swipe, 11 to 92 for two, 79 to 216 for four; at three tenths of the height it is 77, 98 and 248 (`blink-64.out`). It does not cost the hand: over the nine kinds of visitor in W2, 44 of 90 ended with nothing at the plan's height, 37 at 0.78 of it and 38 at half, and drags that went down on open sky fell from one in four to one in eleven. The frames are `shots/r1` (the set body and its image in one frame) and `shots/r3`.
- **W1b. Put the words where the answer is.** Anchor "Touch the water." on the mirror image, inside the frame, of the longest stretch that differs tube for tube. If none is in frame, the words are themselves a press target: pressing them is the visitor choosing a flight, and the eye flies (stoppable, as any flight) to the nearest place where the vein and its image are both in frame.
- **W1c. Run check 9 where the visitor is.** From the arrival place, on a visit of one swipe and a visit of two, which `hand.mjs` makes. Not on the reference visit from a chosen vantage.

In frame is not the same as seen: 172 km in frame was 0.36% of the pixels. Only a stranger with a finger on the water settles it.

### W2. The visitor most people will be ends with nothing

`BUILD-PLAN.md` part 0, item 2, was open. I ran it (`hand.mjs`). A first drag is made on the screen, on a surface seen from under at a slant. So I made the drags on the screen, from the arrival place, and turned them into strokes exactly as the plan specifies: the ray to the hung surface in 0.5 km steps, tubes within 3 km, thirty times, cap 0.95. Reference world, mesh 64, five arrival bearings, ten visitors of each kind, the plan's own height (`hand-64.out`). "Ridge the twin lacks" is the director's measure and the figure sentence 5 prints.

| Visitor | Ridge the twin lacks, km | End with none | Sentence 5: "kept none" / "going anyway" / the turn |
|---|---|---|---|
| One swipe of 250 to 600 px | 0 / 0 / 65 | 7 of 10 | 3 / 4 / 3 |
| One level drag meant to turn the view | 0 / 0 / 59 | 8 | 3 / 5 / 2 |
| One scribble | 0 / 0 / 56 | 7 | 2 / 5 / 3 |
| Two swipes | 0 / 29 / 70 | 3 | 0 / 3 / 7 |
| A drag to turn the view, then two swipes | 0 / 4 / 65 | 4 | 1 / 5 / 4 |
| Four swipes | 6 / 41 / 99 | 0 | 0 / 0 / 10 |
| Late: the rule started itself at 15 s; two swipes at 25 and 31 s | 0 / 0 / 41 | 8 | 4 / 4 / 2 |
| Informed: one straight drag between two plumb-line tops | 0 / 12 / 73 | 5 | 0 / 5 / 5 |
| Informed: two such drags | 0 / 28 / 78 | 2 | 0 / 2 / 8 |

What it says.

1. **One act of any kind: seven or eight in ten end with nothing of their own.** With the sky at 0.78 of the plan's height, six or seven; at half, five to nine. On mesh 48, half of the one-swipe visitors.
2. **Four swipes work.** Every four-swipe visitor on mesh 64 ended with ridge of their own, at all three heights. Two swipes did so for seven in ten here, nine at 0.78 and five at half: ten visitors is a small sample.
3. **The page's own hint does not help, and half the time it leads to the null.** "It keeps lines that join two places" is true, and a line between two places is the line the twin grows too. Over the three heights, informed visitors got "You drew where it was going anyway" 28 times in 60, and ended with nothing of their own about as often as visitors who swiped at random (26 of 60 against 29 of 60).
4. **The words and the picture will disagree.** Sentence 5 is chosen by the 5 km rule. The water shows tubes. Of the ten one-swipe visitors, seven get a sentence that says nothing is theirs, while the middle one differs from the twin by 85 km of vein tube for tube (`blink-64.out`). The page will print "The water agrees" while a finger on the water makes veins jump.
5. **One gesture has two meanings.** A press meets the hung surface on 43% of the frame, the water on 40%, open sky on 17%. Of 159 drags begun above the horizon, 39 went down on open sky, where the plan turns the eye. So one drag in four turns the view when the one before it drew a line for good, and the two patches of pale sky look alike.
6. **A drag is not a line.** A swipe of 250 to 600 px is 20 to 175 km on the hung surface (middle 87). In about one swipe in eight the ray jumps more than 15 km across an edge of the surface, and far more often in level drags and in drags between plumb-line tops (8 jumps in 10 drags, 17 in 30). The plan does not say what a stroke does there.
7. **On the phone's mesh the mark is the size of an accident.** On mesh 48 another start with no hand gives 38 and 43 km of ridge the twin lacks. The middle visitor has 30 km after two swipes and 50 after four (`hand-48.out`; 48 and 97 km with the sky at half height).
8. **The sky moves under the pen.** This is the keeper's finding (`CHECK.md`, part 1), not mine: a thicker tube needs less pressure, so a line near the low point drops the whole sky in one step, by 6 km for the first rehearsed line and 11 km for a line from the low point itself. `CONCEPT.md` says "a welt rises". My rehearsal hangs each later stroke on the sky as it then stands, so the table includes the effect. The plan does not say what the ray does while the surface it is aimed at falls.

- **W2a. Count the turn by what the water shows.** Tube for tube. Sentence 5: "The water keeps the one that grew without you. Your lines moved 85 km of it." The two null forms are printed only when under 5 km differs. The 5 km figure goes in the key as "new", beside the yardstick. With W1a, nine of ten one-swipe visitors then have at least 5 km of it mirrored inside the frame they are in (seven without W1a; the middle one goes from 10 km to 76).
- **W2b. Keep the hand drawing, and stop steering it to the null.** After the first stroke: "It is still soft. Draw again." Move "It keeps lines that join two places." to the tear, where each line is showing its fate and the sentence is an observation, not advice.
- **W2c. One meaning for a drag above the horizon.** It draws where the ray meets tissue and does nothing where it does not. Turning is the right button, two fingers, Q and E. A trackpad has no easy form of the first two: decide how it turns, and teach it.
- **W2d. Say what a stroke is when the ray jumps.** The stroke breaks. No line is drawn through the air.
- **W2e. Idle means idle.** The 15 seconds are counted from the last input of any kind. Eight of the ten late visitors above lost their body to a clock that started while they were looking.
- **W2f. Print the odds in the key**, in the voice: "In my rehearsals a visitor who drew one line ended with nothing new seven times in ten."
- **W2g. Keep the drop of the sky, and tame it.** It is the model's own answer to a hand, and it is felt. A stroke is mapped on the surface as it stood when the pointer went down. The sky re-hangs after the stroke, over the 1.2 seconds the plan already gives a re-hang. The words say what happens: the welt is density, and near the low point the sky comes down to the line.

### W3. The first sight has no weight

Measured on `f1` (`imgdiff.out`, `colour.out`, `funnel.out`, `flow.out`):

- **Value.** The darkest twentieth of the frame has a luminance of 0.70. The middle is 0.79. Only 0.3% of the pixels are darker than 0.5, and those are the plates' outlines, the plumb lines and the type. In each of the seven stills I measured, nineteen pixels in twenty are brighter than 0.56.
- **Colour.** The sheet's mean colour is #C1C19F, saturation 0.17. Of eight named colours the nearest is khaki, then sand. The concept's words are lemon and honey; the frame is 114 and 115 away from those and 23 from khaki. Review 2, fix 8: "The sheet is never khaki."
- **Form.** `f1` is not the first sight. It was drawn at the heights of the rehearsed visit after its first line (the keeper: the ceiling over the arrival place is 27.6 km up and was drawn at 19.8). The true first sight is a nearly flat ceiling with a narrow funnel: 77% of the height is reached within 15 km of the low point, so from 62 km the funnel is about 27 degrees wide in a frame 88 degrees wide. And it is six flat triangles: one mesh cell out, the surface is already 8.0 to 10.6 km up, a third of the sky's height at a slope of 70 degrees. The one dominant shape of the frame is a six-sided pyramid whose depth is set by the mesh.
- **Life.** The rule is held at step 10, where the widest twentieth of the tubes is 1.10 times the thinnest. There is nothing to draw from width. The only motion is a swell that the table of computed and drawn does not list. Nothing answers the pointer until it drags.

What a stranger would honestly say of `f1`: a hazy sky over a salt flat, poles in fog, a waterspout far off. Calm. "A sky" is on the director's pass list, and a sky is also what a wallpaper is. In greyscale at 160 px the darkest marks are the plate outlines, which read as scratches.

**The probe.** I changed two of the sketch's own parameters: the sheet four times as dense (`film=4`) and the sky at half the height `f1` drew, which is 0.39 of the true first sight. `shots/r3` is the result, and `shots/gray160-f1-left-r3-right-x4.png` sets it beside `f1`. The sheet is #A77829, saturation 0.75, nearest honey. A quarter of the frame is darker than 0.5. In greyscale there is a heavy ceiling, one bright slit of horizon, and the funnel standing on its reflection. It is still lit and still vast, which review 1 made binding. It is a probe and not a design: its lower third is nearest "sand" (#B68D52), so its water does not yet read as water.

- **W3a. Decide density and height on stills, with numbers, before the plan is frozen.** For the 5 second frame: at least a fifth of the pixels darker than 0.5; the sheet's mean saturation over 0.5; nearer honey than khaki. Add them to check 3. Draw the still from the untouched sheet.
- **W3b. Widen the stranger's fail words:** "clouds", "fog", "a storm", "a tornado", "dunes", "a desert". "A sky" passes only with "alive" or "a skin".
- **W3c. Show the flow.** At step 10 the busiest twentieth of the tubes carries 28 times the quietest, and 46% of the 328 strongest currents are ridge at step 300, where chance gives 4%. The grains the concept already puts inside vessels, with travel sized by computed flow, belong in the sheet from the first frame. Then second 1 shows something alive, and what it shows is where the body will be.
- **W3d. Draw the horn from the solution, not from six triangles.** While the sheet is whole, the pressure near the point where trips arrive falls as the logarithm of distance. Refine the mesh round the low point, or interpolate along that curve, and say in the key that the tip is cut at one cell.
- **W3e. The water must read as water at 160 px:** the sun's path of glitter on it and a sharp image in it. "Dunes" is a fail word for the lower third too.
- **W3f. List the swell** in the table of computed and drawn, as the heretic did.

### W4. "Once" punishes the wrong people

1. A recruiter opens the key at second 3 and reads a record for two minutes. The rule started by itself at 15 s, the body set at 89 s, and it was written to storage. Every later visit on that machine opens on a body that set without them: no soft sky, no line of theirs, and no way to draw one above the water. The portfolio path burns the experience, for good.
2. So does looking before touching. So does the owner's own first look at his site.
3. Reloading before the set starts a new sky, because nothing is stored until step 300. For 74 seconds the page that has "no way to start again" has one. Principle 3's check (search for a write) cannot see it.
4. A return visit starts at FREE. A visitor who left between the set (81 s) and the turn (87 to 105 s) is never offered the turn.
5. Safari clears storage a page has written after seven days without a visit (from memory, not opened tonight). "For good" is a week there.

- **W4a. Hold the clock** while the key, a record, a figure or a film is open.
- **W4b. A body that set with no stroke is not stored.** Nothing of the visitor is in it. The next visit is soft again.
- **W4c. Decide the reload in the open.** Either write the record (seeds and strokes, the format part 8 already has) from the first stroke, so that a reload regrows to where it was and goes on; or say in the key "It is kept from the moment it sets." I would write the record: a visitor who finds reload has found a reset.
- **W4d. Store the beat with the body.** A return visit resumes at the first beat not yet seen.
- **W4e. One line in the key** on browsers that clear storage.

### W5. The hand above the water hides its own best evidence

For about the first ten seconds the "touch" is a built vein. The sheet's mean conductivity is 0.093 at step 10 and 0.041 at step 16; thirty times those is 2.79 and 1.22; the cap makes both 0.95, which is the hand under the water. Review 2's own table shows it: its rows for the touch and the built line in the soft half minute are equal. A specialist who reads "thirty times" and "0.95" in the key will do that sum and conclude that the law is staged. It is not (1.1). The plan's hand cannot show that.

Late, the stroke makes nothing at all, thirty times a floor of 0.000001, so the page draws a pencil line and fades it on a ten-second timer. At the one moment that should be the rule's verdict, the visitor is shown a timer.

- **W5a. One term:** `D = Math.min(0.95, 30 * D + 0.02)`. Early it is the plan's stroke. Late it lays a real thread, drawn about 0.5 km in radius, and the rule takes it away in about five steps, two seconds, unless trips use it. The visitor watches the rule refuse. (0.02 is what I measured. Review 2 found that 0.10 already stays in part.)
- **W5b. Say it in the key:** "While it is soft, thirty times what is under your finger is a full vein. I tried a hand a third as strong, and a bead of the same size early and late. Early they place nine tenths as much. Late, nothing."
- **W5c. Self-test 31:** the reference four lines as a bead of 0.02 leave over 50 km of ridge the twin lacks when made early and under 5 km when made at step 300 (measured on mesh 48: 57 to 157, and 0 to 3).

### W6. The six works have no beat and no body in the world

- From the arrival place the plates are 2 to 34 pixels high (`plates.out`): Kennedy Boulevard 70 by 2, the DeLand site 97 by 2, Oviedo 162 by 5, Apopka 459 by 19, the Schofield ring 465 by 34. The person's disc is 9 pixels wide and under 1 high. They are the blue scratches in `f1` and `f3`. Principle 5 keeps the eye low, so a flat plate is always seen edge on. Principles 5 and 7 pull apart here, and by the director's rule 5 wins.
- The script from 0 to 130 s is: sky, tear, set, water, second try, studies, "Go under." A visitor who follows it for three minutes has met one study by name and none of the six works. The mathematician's concept put "Kennedy Boulevard widening" beside a plumb line at 6 s. That was killed with the feeding, and nothing took its place.
- The only door is the word "Key", which reads as a legend.
- An open work is a picture with a 420 px card beside it (`e7`). It is the state a recruiter spends longest in. The eye stops 0.6 km up and 6 km off, where the plate is a sliver and its 40 m relief cannot be read.
- The owner's first wish names artificial intelligence. The three tools that carry it lie off the land, which is honest, and the documents say nothing else about it.

- **W6a. Six blue plumb lines** from each plate to the hung surface over it, from the first frame. No demand is added: the height exists over every point. Blue stays the owner's colour, six stand among thirty-one grey, and a vertical is seen from any distance.
- **W6b. Let the tear name the works.** When the first hole opens over a plate and white light falls on it, its name lies beside its plumb line for four seconds, 15 px. Six names in the 44 seconds of the tear and the setting, each set off by a computed event. That is the stretch in which the hand has stopped working and the visitor only watches.
- **W6c. An open work stops the eye where the plate can be read:** more than 25 degrees above it, the plate at least two fifths of the frame wide, the vessel's foot still in frame.
- **W6d. Two levels of record.** At the plate: the first line and at most three figures, as words lying beside it. One word, "Sheet", opens the full text on its solid plate.
- **W6e. Test the word.** Show the first frame to someone and ask where this person's work is. If "Key" gets under half, the word is "Works".
- **W6f. One true sentence on artificial intelligence in the key**, from strand 4, part 7. A candidate: "It is a network whose weights are set by use: each tube follows a local rule, and one cost falls for the whole body. I do not call it a mind."

### W7. The set body is pipes by measurement, and it can be seen from above

- **Gauge** (`checks.out`). Along the reference body's 1,201 km of ridge the radius is 0.60 at the tenth percentile, 0.74 in the middle, 0.83 at the ninetieth, 0.89 at the widest. 88% of the length is within 30% of the widest radius (the twin: 94%). There are only 32 places to join, so there are few forks. It is a net of nearly equal ribs. The pass words "a tree" and "roots" ask the data for something it has not got, and the plan's remedies (curves, a wall, a flare of 1.6) are drawn, not found.
- **From above** (`above.out`). At the set the eye over the arrival place may rise to 33.8 km, and 22% of the vein is then lower than the eye (18 to 27% over two other places). Check 11 passes, and the picture review 2 forbade in its fix 2, a network over a road map, is one turn of the wheel away.

- **W7a. Judge it as what it is:** a net hung from thirty-two points. Pass: "a vault", "a net", "ribs", "glass", "vessels". Fail: "pipes", "wires", "a diagram", "a subway map". Spend the effort on the substance (wall, inside, grains), not on a taper.
- **W7b. Drop the flare, or list it as drawn.** Principle 6 says there is no other source of width.
- **W7c. Cap the eye at the smaller of 8 km and 0.8 of the surface over its place.** At 8 km, 1.7% of the vein is lower than the eye (3.9% with the sky at half height). The plan's own band for reading a plate ends at 8 km, so nothing is lost.
- **W7d. Thickness along the ray.** A vessel's chord is divided by the sine of the angle between the ray and the vessel, held under 4. The arrival view looks along the branches, where the plan's chord is shortest and the tissue is longest.

### W8. The far side is the same picture turned over, under a second sun

- `f2` was made by turning an upward view over; the director says so. Its middle luminance is 0.85, as above the water. The crossing changes nothing in the light.
- "Lit from below by the mirrored sun" is a second sun. Principle 2 begins "One sun."
- Strand 3's first finding was "a pale world with a dark heart", and its check for a threshold is that mean brightness at least halves. The director killed the inside of the vein, which was that heart, and put nothing dark in its place. Review 1 ruled only that darkness may not come first.
- It is built last (order of work, step 11). If time runs short it is the part that goes, and with it the built line, the number, and the only thing a returning visitor can do.

- **W8a. One sun under the water too.** Light comes down through the surface and is spent with depth, red first: the law of principle 2. The twin hangs head down into blue dark. It is lit and not backlit, so the composite needs one more term: light scattered by tissue toward the eye, `S * (1 - exp(-k * t))`. That is not a glow.
- **W8b. The surface from below is physics, and it is strange.** Looking up from under water the whole world above is squeezed into a disc 97 degrees across. Outside it the surface is a perfect mirror (total reflection, from 48.6 degrees off the vertical). So overhead there is a round window with the visitor's own body in it, and round it a mirror that holds the twin at full strength, with nothing drawn stronger than water. The land is drawn as glass for this, and the key says so.
- **W8c. Check:** mean luminance at least halves across the crossing and returns on the way up.
- **W8d. Build the crossing and one frame of the far side straight after the core**, not last. The owner's Kennedy sentence lives there, and so does the number, which review 1 called the jaw-drop for a scientist.

### W9. Principles whose checks do not bite

| Principle | What the document says | What is behind it | Repair |
|---|---|---|---|
| 1 Found, not drawn | Every form answers an equation | True of plan and height. The funnel is six triangles | W3d |
| 2 Light is the ground | "One sun." | A mirrored sun lights the far side | W8a |
| 3 Once | No way to start again | Reload before the set; untouched bodies are kept | W4b, W4c |
| 4 The water is the control | A wrong reflection is seen at once | At the arrival place none of it is in frame | W1 |
| 5 Under it above | No frame shows the body from above; checked by the eye being under the surface over its own place | 22% of the vein can lie below the eye | W7c; rewrite check 11 as "no more than 5% of the vein in frame is lower than the eye" |
| 6 Use thickens | Radius is one curve of conductivity, and nothing else gives width | The plan subtracts the film, applies a threshold, and flares branches by up to 1.6 | W7b; the check becomes "one curve once the sheet has gone" |
| 7 One small true thing | Every vast frame holds one thing of known size; the Kennedy strip lies "under a sky 44 km high" | In the arrival frame the plates are 2 to 34 px high. Brought down to Kennedy Boulevard the sky is 62 to 81 km high (the keeper) | W6a; W10, item 11 |
| 8 The words stay small | Hide every sentence and the turn still reads | `CONCEPT.md` itself says the turn needs "touch the water" | The check becomes: the stroke, the tear and the far side read with no words; the turn reads with one instruction |

### W10. Smaller defects in the plan

1. **The height line is wrong as printed.** `h[v] = sum_k w[k][dest] * (p[k][v] - p[dest][v])` is not zero where the sky comes down. Measured: -2.30 at the place, on a field that runs from -2.30 to +0.02 (`checks.out`). As printed the whole sky hangs under the water. The director's `export.mjs` subtracts the value at the place; `CONCEPT.md` part 7 and `BUILD-PLAN.md` 3.1 do not. Add `- h[dest]`. Test 28 would catch it, late.
2. **One simulation or two.** `CONCEPT.md` forks one simulation at the first stroke ("by construction"). `BUILD-PLAN.md` runs two workers from the start. Pick one. With two, the zero difference rests on test 23.
3. **A stroke lasts seconds and the clock runs.** "Once for each stroke" needs a set of the tubes this stroke has already thickened, and the record needs the step of each piece of path.
4. **"Ridge along them"** (which form of sentence 5) has no definition. A stroke that only crosses a vein has ridge near it. W2a replaces the measure.
5. **The mesh is chosen from one timed step.** Strand 4 saw the same step run three times slower. Take the middle of five. Computing before the first frame, measured here on one thread while other jobs ran: 0.21 s on mesh 48, 0.46 s on 64, 1.04 s on 80, before the data is decoded, the places are found, the workers start and the shaders compile. The concept says 0.2 to 0.6 s. Shoot check 1 on the mesh the machine picks.
6. **The tear can stutter.** A snapshot arrives up to 10.8 times a second, and its uploads and passes S and F land in one frame of every six. The governor reads the middle of 2-second windows, which cannot see that. Report the 95th percentile through TEARING, and spread S and F over the two frames after the upload.
7. **`?body=` is promised in 8 seconds.** Regrowing two bodies of 300 steps takes 6 s on mesh 64 and 10 s on mesh 80 on this laptop, and a record keeps its maker's mesh: on a phone, several times that. Say "as fast as this machine can" and show the step.
8. **Night has no frame.** A body that only absorbs, against a night sky, is a dark web on dark blue: round 1 without the glow. Shoot `f1` and `f3` at night before the freeze, or keep the day and say in the key that the sun's direction is true and its light is drawn at any hour.
9. **Standing things.** The ShareFlow walls and the plates' relief stand above the ground, but pass G is "what lies on the ground". The plan does not say how a wall hides a vessel or is hidden by one.
10. **The phone was not rehearsed by anyone, me included.** It runs mesh 48, where the mark is no larger than an accident (W2, point 7). A vertical swipe, which is how a phone is scrolled, is a stroke from its first pixel, and a swipe from the edge is the browser's own. Run `hand.mjs` in a frame of 375 by 812 before the phone's constants are fixed.
11. **The keeper's two heights.** "From 22 km to 40 km" is the visited body after its first line; the first sight is 28 km. "The sky rises as it tears" holds for the visited body by one kilometre and not for the untouched one, which falls from 49.6 to 42.1 km. And opening a work lifts the far sky by about half. Correct the words, and with W1a choose the weight for an opened work (0.15 today) so that the sky does not leap.

## 3. The role file's questions, in a line each

| It asks | Answer | Where |
|---|---|---|
| A landing page in disguise? | No. An open work is the one state near the banned list | 1.4, W6d |
| Is the revelation true? Surprising? A cliché? | True, and it survived a harder test than its authors gave it. For a mathematician the surprise is the threshold at 1, which the plan builds last. It is not the particle slime mold everyone has seen | 1.1, W5, W8d |
| Would the first five seconds stop them? | Not as drawn. With two constants changed it has a chance | W3 |
| Boring, decoration, passive? | 0 to 7 s nothing answers. From about 45 to 87 s the hand has stopped working. The return visit above the water is a statue. Decoration: the swell, the flare, the pencil's timed fade, the moon | W3, W5a, W6b, W7b, W10 |
| What cannot run at 60? What looks cheap? | The picture runs. Cheap: the funnel's facets, the plates as scratches, ribs of one gauge, the card | 1.2, W3d, W6, W7 |
| Where does the portfolio get lost? | The six works have no beat and no body, and the clock runs while a recruiter reads | W4a, W6 |
| Which principle is a slogan? | 7 at the arrival frame. 5 and 8 have checks that pass while the thing fails. 6's check fails on the plan's own formula. 2 is broken under the water. 3 has a hole | W9 |

## 4. Not checked, and not done

- No stranger saw any frame. I judged them having read everything, which is the wrong eye.
- Nothing is built. Every picture here is the director's sketch with parameters changed.
- My visitors are made up: drags placed evenly over the upper frame, ten of each kind (15 to 20 on mesh 48), on one world (mesh seed 2, start 1), each stroke applied at one step and not over the seconds a finger takes. Nobody yet knows what a real first-timer draws. The numbers show a direction. They do not set a constant: rerun `hand.mjs` and `blink.mjs` after deciding.
- My height scale is set from the untouched twin and is within 2% of the director's: the untouched sheet stands 27.6 km at step 10 in mine and 28.0 in the keeper's check. The first stroke of every visitor lands on that sheet. The files say which height each run used.
- The five hands were compared on mesh 48 only, six visitors, four long lines. The bead was not rehearsed with ordinary swipes, and a weaker hand will give a single line less.
- The lower sky was drawn at one half only and counted at 0.78, 0.5 and 0.3. I did not look for the best value.
- Timing is by wall clock with a one-pixel read-back, on the sketch. The Intel run used `--force_low_power_gpu`.
- Nothing under the water was drawn. W8b is physics I know, not a frame.
- I did not rerun the keeper's figures. I read them.
- Options B and C were not read. I did see `../early-looks-A-B.jpg` at the round-2 root, the supervisor's composite, which shows Option B's test frames: pale sand under a pale sky. `f1` is khaki, and the lower third of my `r3` is nearest sand. The supervisor should judge that border on these frames, as `BUILD-PLAN.md` part 0, item 3 already asks.
- No graphify graph was made: the direction stage is still changing its files.

## Verdict

**Build with these changes.**

Not "go back". The idea survived the hardest thing I could do to it: its law holds for a hand a third as strong and for a bead that is the same early and late. The twin in the water, the body that is kept, the height that is a pressure, and a key that says what is drawn are the best things in this option, and I would change none of them.

Not "build as is". As written, a visitor who draws one line gets the turn two or three times in ten, and from where that visitor stands it is off the bottom of the frame.

Before the plan is frozen, in the direction stage, with no build:

1. W1a to W1c and W2a to W2e, with W2g: the lower sky, the count by tube, the words, one meaning for a drag, the idle clock, the sky that drops.
2. W3a to W3e: two stills judged by a stranger. The 5 second frame, drawn from the untouched sheet, and the turn seen from the arrival place on a one-swipe visit.
3. W4a to W4d, W5a, W6a and W6b, W7c, W8a and W8d, W10 items 1, 2 and 11.

The rest belongs to the build.

If those two stills cannot be made to pass with the sky lower and the sheet denser, come back. Then this concept has no first sight, and review 2 has already said what follows.
