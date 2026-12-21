# Principles: grown once, over water

Option A (LIFE), round 2. Eight art and architecture principles. They govern the build: where the plan is silent, the builder decides by them, and where a frame is weak, they say which repairs are forbidden. Each has a check a critic can run without asking anyone.

Sources marked "strand 3" or "strand 6" are in `research/`. Two were opened today for this file and are listed at the end.

**When two of them pull apart, the earlier one wins.** A frame that needs a glow to read (against 2) or a curve placed by hand (against 1) is rebuilt, not decorated. A moment that only reads with a caption (against 8) is restaged.

---

## 1. Found, not drawn

**The principle.** Every form in the world is the answer to an equation the rule already solves. Nobody places a curve.

**Where it comes from.** Robert Hooke, published 1705: as the flexible line hangs, so, turned over, the rigid arch stands. Gaudí's 1:10 model for the church of the Colònia Güell: hemp cords and bags of lead shot, photographed and turned upside down. Frei Otto's institute in Stuttgart, from 1964: soap films, sand, and wet threads that pull together into shared paths. D'Arcy Thompson, 1917: form is a "diagram of forces". (All strand 3, principle 9.) Its nearest kin in engineering is the force density method for cable nets (Linkwitz and Schek, early 1970s), in which the shape of a net is the solution of one linear system; I read that in summaries only.

**What it does to a person.** A drawn curve reads as taste. A found one reads as law, and the eye trusts it before the mind knows why.

**How the build embodies it.** The body's plan is the rule's. Its height is the pressure that carries the trips bound for one place, which is the unknown the rule solves at every step. So the hall, its funnel, its vault and every vessel's slope are computed, and the whole of it re-hangs when the visitor presses another place. This is Gaudí's model the right way up: a net pinned at one point and lifted at thirty-one others. The only curves written by a person are the flight of the eye (van Wijk and Nuij's formula) and the rounding of a computed chain of tubes through its own nodes.

**How a critic checks it.**
- Search the code for a hand-placed path, a keyframe or a modelled surface. There is none beyond the two named above.
- Press three different places. Every node of the body moves each time.
- `?selftest`, test 17: no peak and no pit off a place. Test 28: the height is zero where the sky comes down and positive at every other place.

## 2. Light is the ground; matter is what light did not spend

**The principle.** One sun. Nothing glows. Every colour of the body is the light it kept from passing.

**Where it comes from.** Louis Kahn, "Silence and Light", Zurich, 1969: matter is light that has been spent, and the shadow belongs to the light. The Beer-Lambert law (Bouguer 1729, Lambert 1760, Beer 1852): light falls off exponentially with the depth of absorbing matter. The living organism, whose colour is its thickness: lemon in thin sheets, amber to brown in thick veins. (Strand 3, principle 1.)

**What it does to a person.** The eye stops reading a graphic and reads a substance. A thing that spends light has weight. A thing that glows is a screen.

**How the build embodies it.** The body is drawn as kilometres of tissue along each ray, and the frame is the sky multiplied by `exp(-k x thickness)`, with blue spent first. The ground is lit through the body: lemon under the sheet, white where it has torn, amber in a vessel's shadow. The tear is seen first as light arriving on the ground.

**How a critic checks it.**
- Search the code: no emissive material, no bloom pass, no additive blend onto the frame.
- Halve a vessel's flow in the self-test view: it gets paler, not dimmer.
- Sample one ground pixel under the sheet at step 10 and again when a hole has opened over it: it goes from lemon to white.

## 3. Once

**The principle.** One body for each browser, one soft half minute, and no way to start again.

**Where it comes from.** Buon fresco: pigment goes onto wet plaster and becomes part of the wall as it sets; the painter works one day's patch, the giornata, and what has set can only be cut out (the heretic's reading; the oldest known are Minoan, about 1600 BC). Zumthor's Bruder Klaus Field Chapel: 112 trunks, concrete rammed round them, one fire of three weeks, and the room is what the fire left (strand 3, principle 6).

**What it does to a person.** An act that cannot be repeated is done with the whole of one's attention, and believed afterwards.

**How the build embodies it.** The body is written to storage when it sets, with its twin, its lines and its date. Every later visit starts from it. The interface has no reset. The far side of the water is where things can be grown again, and nothing made there is saved.

**How a critic checks it.**
- Search the code for a write to the stored body once it exists. There is none.
- Open the page, draw, wait for it to set, close, open again: the same body, with "Grown here on" and the first date.
- The key holds no control that clears it. An address that carries a record opens that record's body and leaves the stored one alone.

## 4. The water is the control

**The principle.** What the hand did is shown by the one image nobody questions, a reflection, and by letting the visitor switch it with a finger.

**Where it comes from.** Maya Lin's memorial wall, polished so that the visitor's face is among the names; the mirrored ceiling of Eliasson's *Weather Project*, where people lay down to find themselves small overhead (both strand 6). The blink comparator, invented by Carl Pulfrich at Zeiss in 1904: two photographs of the same sky, switched back and forth, so that whatever differs jumps; Clyde Tombaugh found Pluto with one at Lowell Observatory in 1930 (read today). Kramar and Alim, 2021, on why they could not make this comparison with a living network: there are never two identical ones.

**What it does to a person.** A wrong reflection is seen at once and cannot be explained away. A difference you turn on and off with your own finger is believed, and it is yours.

**How the build embodies it.** The twin hangs under the water where the reflection would be, from the first frame. Until the first stroke the mirror is exact. After it, the visitor's welts and veins have no reflection. While a finger is on the water it is plain water and gives the reflection back. On release it holds the twin again.

**How a critic checks it.**
- Hide all text. Give a stranger the turn frame and one instruction: touch the water. They say that part of the reflection comes and goes.
- With no stroke, the frame with a finger on the water and the frame without are the same, pixel for pixel.
- `?selftest`, test 23: with no stroke the body equals its twin bit for bit.

## 5. Under it above, over it below

**The principle.** The region is only ever seen from inside. The view from above exists only of the model, and it has to be reached.

**Where it comes from.** The seed's own order: the experimenter's view over the dish, and being inside it. Stroll gardens, made to be seen from a path with fixed stopping points, and Borobudur's walled galleries below its open terraces (strand 3, principle 4). Chirico and colleagues, 2018: of built scenes, a wide view revealed after an enclosed approach did best (strand 6). *Powers of Ten*, 1977: one unbroken move across scale (strand 6).

**What it does to a person.** The view from above, which every map gives away free, becomes a place. Reaching it, the visitor learns what it is a view of.

**How the build embodies it.** Above the water the body's surface is a soft ceiling for the eye, so no frame shows the grown body from above. The eye goes through the water by the visitor's own push, with no cut. Under it the twin hangs head down, the eye is between the surface and the twin, and the visitor looks down on a body for the first time, lit from below by the mirrored sun. That side is where lines are built and bodies are grown again.

**How a critic checks it.**
- Record a session above the water. In every frame the eye is lower than the body's surface over its own place.
- Shoot the crossing at 60 frames a second. No two neighbouring frames differ by more than neighbouring frames of the approach do.
- No camera move happens without a hand, except a flight to a work the visitor chose, and any input stops that.

## 6. Use thickens, neglect dissolves

**The principle.** Thickness is evidence. A thing is as wide as what passes through it, and as wide as the hand made it, and nothing else.

**Where it comes from.** Wolff: bone grows where it is loaded and is lost where it is not. Murray, 1926: the cube of a vessel's radius equals the sum of the cubes of its branches. Nervi's floor ribs, laid along the lines of principal bending moment. Tero's rule itself. (Strand 3, principle 10.)

**What it does to a person.** The visitor stops asking who designed the main line. They can see what did.

**How the build embodies it.** A vessel's radius is the fourth root of its computed conductivity times one stated constant. The sheet's density is the square root, a tube's cross-section. A stroke is thirty times what is there. There is no other source of width in the world, and no line weight chosen for looks.

**How a critic checks it.**
- `?selftest` prints drawn radius against conductivity for every live tube: one curve.
- Draw across a vessel of the set body. The swelling is gone in about 25 steps.
- The key states the constant (1.5 km for a conductivity of 1) and the size of a mesh cell beside it.

## 7. One small true thing against something vast

**The principle.** Every vast frame holds one thing of known real size, and it is the owner's work.

**Where it comes from.** Boullée drew figures the size of commas at the foot of his sphere. Holt's *Sun Tunnels*: four concrete pipes and one person on an empty plain. (Strand 3, principle 5.) On the board, the guard at the feet of the bulls in *Persepolis Reimagined*.

**What it does to a person.** Awe needs a ruler. Without one a large thing is only a picture of a large thing.

**How the build embodies it.** The plates lie at true place and true size: the Kennedy Boulevard study area is 1.6 km wide, at the foot of a vessel 3 km across, under a sky 44 km high. Nothing is enlarged to be seen. The name is 15 px. One person's work is small in this world, and that is shown, not said.

**How a critic checks it.**
- Measure the Kennedy strip in the scene: 6.4 by 1.6 units.
- No plate, flake or disc changes size with the distance of the eye.
- Every frame taken within 8 km of a work has its plate in it.

## 8. The words stay small

**The principle.** One person, first person, a few words, beside the thing. No sentence explains a picture.

**Where it comes from.** Lin's letters, under half an inch, read like a book and not a billboard. Karpathy, who states the size of a thing and puts its limit beside the claim. (Both strand 6.) *Tracing Art*, where one sentence sits beside the work it is about and says what the record does not know (strand 1).

**What it does to a person.** The grandeur stays with the thing. The voice is trusted because it does not raise itself.

**How the build embodies it.** Twelve sentences on a first visit, 19 px, one at a time, each an instruction of six words or fewer or a statement with a number the picture cannot give. The owner's own negatives are carried word for word. The key says what is a stand-in and what is drawn.

**How a critic checks it.**
- At 5 s: thirteen words on screen. At any time: never more than forty, and never two sentences at once apart from the name.
- Nothing is set above 20 px. Every text passes 4.5 to 1 against the worst frame behind it.
- Hide every sentence. The first stroke, the tear, the turn and the far side still read.

---

## Sources opened today

- Wikipedia, "Blink comparator" (Pulfrich, 1904; Tombaugh, Pluto, 1930): https://en.wikipedia.org/wiki/Blink_comparator
- Miki and Kawaguchi, "Extended force density method and its expressions", for the history of the force density method (Linkwitz and Schek, early 1970s; Schek 1974), read as a search summary: https://arxiv.org/abs/1104.3801

Both belong in `research/03-art-and-architecture.md` if this direction is kept. Not confirmed: which built roof the force density method was first used for. Nothing here depends on it.
