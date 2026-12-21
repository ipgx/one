# The minute that costs you the nearer stop

Option C · TIME · Research strand 6 · 20 December 2026

**It is a clock made of Central Florida roads, and you can stand still in it long enough to lose a place.**

Try a small bet. There is time for one four-minute visit. Two places fit. You leave one minute later. Which place would you give up?

I found a bend in the supplied geometry where the nearer point goes first. Keep the floor still, including both marks. Let the visitor see their own vertical line getting longer as the time available for the visit gets shorter. The instant the two no longer fit together is the whole show. A visitor should be able to put the minute back and prove it.

## A reproducible scene on one real line

![On a winding model line A is nearer in a straight line but farther along the road. After a minute of waiting, a four-minute visit to A puts the return 41 seconds past the deadline. B leaves 23 seconds to spare.](06-return-window.png)

Harvey Miller’s account of time geography [1, figs. 1–2] gives us two anchors, a place and time to start and a place and time to finish. A path shows one sequence of events. A prism contains the possible paths between the anchors. At a candidate stop, the earliest arrival and the latest departure enclose an interval. A visit needs enough of that interval to do something. On a map both *waiting* and *visiting* look like a point. In this space both have height.

**Measured from the file.** Use `COVER.roads[12].lines[605]`, a local-class chain in the CFRPM v7 2025 base drawing [2]. Start at vertex 16 (−81.8126, 28.9242). A is vertex 3 (−81.8083, 28.9480) and B is vertex 27 (−81.7934, 28.8914). Indices start at zero, longitude first. I selected this example for the reversal. It says nothing about how often this happens. A and B are test points, with no business, bus stop or person attributed to them.

**Assumed for this experiment.** Follow just this line out and back, both directions allowed, constant 30 mph, four minutes there, back at the start by minute 16. No other routes, turns onto other roads, traffic delays or parking time. The drawing merges directions, joins lines, simplifies them and rounds coordinates. It cannot establish a legal route, actual speeds, a fastest path or anyone’s daily itinerary. The seconds below describe the calculation only.

| Point | Direct miles | Miles along line | Back if leaving at 0 | Back if leaving at 1 | Margin after waiting |
|---|---:|---:|---:|---:|---:|
| A | 1.665 | 2.922 | 15m 41s | 16m 41s | 41s late |
| B | 2.547 | 2.653 | 14m 37s | 15m 37s | 23s left |

At half a mile per minute each mile out costs four minutes for the round trip. The limit slides from 3 miles to 2.75 miles. A lies between those limits. B stays inside. With the later start you can still get to A and back, even spend about 3m 19s there. **You lose the ability to finish a four-minute visit.** Let the visitor shorten the stay to three minutes and see A return. This last move separates understanding from remembering which dot won.

Here is the whole decision in minutes, valid for fixed travel times on the chosen paths. Keep full precision through the comparison. Round only the reported margin.

```js
const margin = (leave, out, stay, back, due) => due - (leave + out + stay + back)
console.assert(margin(1, 5.5, 4, 5.5, 16) === 0) // Exactly on time counts.
```

For a repeatable check in the console after loading `data/cover.js`, use this spherical distance convention. The sphere radius is a choice for the sketch. Sum adjacent distances along the chain. The direct distances skip intervening vertices.

```js
const raw = COVER.roads[12].lines[605]
const rad = Math.PI / 180
let x = 0, y = 0
const pt = []
for (let i = 0; i < raw.length; i += 2) {
  x += raw[i]
  y += raw[i + 1]
  pt.push([x / 1e4 * rad, y / 1e4 * rad])
}
function miles([a,b], [c,d]) {
  const h = Math.sin((d-b)/2)**2 + Math.cos(b)*Math.cos(d)*Math.sin((c-a)/2)**2
  return 2 * 3959 * Math.asin(Math.sqrt(h))
}
const at = [0]
for (let i = 1; i < pt.length; i++) at.push(at[i-1] + miles(pt[i-1], pt[i]))
const direct = i => miles(pt[16], pt[i])
const along = i => Math.abs(at[16] - at[i])
const spare = (i, wait, stay = 4) => 16 - wait - stay - 4 * along(i)
console.assert(direct(3) < direct(27) && along(3) > along(27))
console.assert(spare(3,0) > 0 && spare(27,0) > 0 && spare(3,1,3) > 0)
console.assert(Math.round(60*spare(3,1)) === -41 && Math.round(60*spare(27,1)) === 23)
```

## What a screen can do

**Awe can begin with a rule that fails.** In Keltner and Haidt’s prototype [3], an encounter exceeds the observer’s usual scale and strains their existing way of understanding it. They call the latter need *accommodation*. Here the first scale is regional. The harder scale to take in is how many possible visits depend on one minute. The visitor’s first reasonable rule, that the closer point should be easier, can fail in front of them. This is a design hypothesis.

**Small can be vast.** Piff and colleagues [4, study 4] showed online participants three-minute videos. One showed colored droplets hitting milk, filmed at 5,000 frames per second and slowed 200-fold. Mean small-self ratings were 4.57 for the droplets, 4.93 for threatening natural events and 3.24 for countertop construction. The pooled awe contrast was significant. The difference between the two awe conditions was not significant. Content varied too, so this does not isolate playback speed. It gives us a reason to magnify the few seconds on either side of a boundary. A storm would be superfluous.

**Humility has narrower evidence than the slogan suggests.** In Stellar and colleagues’ online study [5, study 3], a two-minute zoom from Earth to larger bodies elicited a mean awe composite of 5.82 versus 2.29 out of seven for fence building. Happiness rose too. People in the zoom condition disclosed fewer strengths before moving to weaknesses, with no reliable increase in weaknesses. That is a specific behavior in a writing task. It gives no warrant to promise that a camera move makes visitors humble. The designer can practice humility immediately by showing how little information supports each line.

**The sublime and estrangement suggest opposite camera distances.** In §26 Kant [6] distinguishes taking in successive parts from holding them together in imagination. At a pyramid, stand too far away and lose the stones. Stand too close and the bottom slips from mind before the eye reaches the top. Keep the same small mark recognizable at both scales. Shklovsky [7] describes how habit dulls perception and how describing a familiar act afresh can restore it. Give standing still a visible length. Keep controls familiar so the strangeness belongs to waiting. These are readings of texts, separate from the experiments.

**Feeling present and having control are distinct.** Slater [8] distinguishes feeling located in a place from believing that events there concern you. He explicitly questions extending the same bodily account to desktop displays. In a screen experiment, Mizuhara and Uhlhaas [9] had people follow a target with a touchpad. Delayed feedback and partial occlusion of the cursor reduced reported agency. Keep the held point visible and respond immediately. Reserve slow movement for the surrounding view. Check whether visitors can tell which mark they changed after they let go.

**A convincing answer can be wrong.** Danek and Wiley [10] gave 70 people 37 magic tricks to explain. Even incorrect solutions could bring sudden pleasure and certainty. In Kim, Reinecke and Hullman’s chart experiment [11, fig. 6], visual prediction alone reduced absolute recall error for voting percentages by 2.30 percentage points against the visual baseline. Only prediction with explanation or personalized feedback significantly reduced trend error against that baseline. Their study measured chart learning. The transferable sequence worth testing here is to invite a guess, leave it beside the outcome, account for the difference and offer a changed case.

## How other works make a visitor responsible

**Teach one relation.** Jonathan Blow describes an early puzzle in *The Witness* [12] where the player infers how a drawn line must separate black and white spots. The rule can be shown in the consequences of a single stroke. In *Outer Wilds*, Alex Beachum [13] describes distributing clues across planets. Someone who already understands can act immediately. Let a first move teach vertical time. Let the learned rule open a quicker way to save the visit. Every work and the full CV remain accessible from the start.

**Let the same object carry the explanation.** In Vi Hart and Nicky Case’s *Parable of the Polygons* [14], only dissatisfied shapes move. First the reader moves them, then the simulation takes over and the reader can vary the threshold. A later trial begins with separation already present. The initial state matters. Here, preserve the old departure and the selected point between trials. Moving the clock while silently choosing a new route would destroy the comparison.

**Give a mark a defensible unit.** Nathan Yau [15] derived 1,440 minute-specific transition matrices from 2014 American Time Use Survey data. Each of 1,000 dots stands for a simulated person. He describes losing track of dots and drawing paths to recover where they went. Our 25,976 merged road links are an entirely different unit. Use one mark per possible visit at a specified point, one trace per visitor trial. There is no basis here for a crowd of observed commuters.

**Keep a reference through a change of scale.** Charles and Ray Eames [16] take a trip from a Chicago park out into space and back into the body. Josh Worth [17] ties interplanetary distance to one Moon pixel and offers travel at scaled light speed. The intervening emptiness takes time. Preserve the same origin and one legible minute interval through the change of view. Let people skip the journey and still see the comparison.

**Let the work use the very thing it explains.** Brett Gaylor’s *Do Not Track* [18] made tracking tangible by personalizing the documentary. Its opening could recognize a viewer’s country and device. Here the visitor can contribute the duration of a deliberate hold. There is no need for a location, identity, uploaded trip or persistent history.

**Show two versions of now.** Dan Graham’s *Present, Continuous, Past(s)* [19] combines immediate mirror reflection with delayed closed-circuit video. Rafael Lozano-Hemmer’s *Pulse Room* [20] gives a participant’s heartbeat to the closest bulb and shifts the stored pattern down the array on release. Borrow the sequence of recognition, release and rediscovery. Let the previous attempt stay as a fine outline while the next one moves. One person can recognize two versions of their own decision.

## Beat sheet

These times are targets for a first encounter. All actions are available immediately. Reading, background tabs and assistive navigation never spend the travel budget. The controlled studies above did not test a five-second website opening.

| Elapsed | What happens | How to tell whether it worked |
|---|---|---|
| 0 to 5 seconds | Start inside a bend. A road is underfoot and the very same bend hangs overhead at the return time. A line joins two copies of the starting point. A single minute is cut into its side. The region recedes beyond it. Show the owner’s name and a quiet full-record link. [1, 6, 16] | Freeze the view. Can someone point to the start and the deadline without a fly-through? |
| 5 to 30 seconds | Offer “Which visit would you keep?” Mark their choice. Holding the start spends up to one simulated minute, with the conversion visible. The point climbs in place. Release freezes it. A one-step alternative adds the same minute. Keep the original trace. [7, 9, 11, 19] | Ask what moved and what stayed fixed. A correct answer distinguishes departure from return. |
| 30 to 120 seconds | Let the eye follow each line out, up four minutes and home. At the deadline one return crosses above the cut. Show both margins and the bend together. Permit undo, then ask what happens with a three-minute stay. Offer the arithmetic in place. [1, 4, 10, 11, 14] | Before replay, can they restore A without changing speed or deadline and explain why? |
| 2 to 5 minutes | Follow a question from the model into a work. “Is there a stop nearby?” opens the GTFS evidence. “When does service run?” brings up the day-specific checks. Keep the selected trial on return. Expose all works, studies, films, further tools, role and contact by minute three even on the shortest path. [2, 13] | From a cold start, find a real plate, distinguish a draft from a run, open a film, reach contact and return to the same trial. |

## Voice and the order of proof

In Andrej Karpathy’s *micrograd* lecture [21, 11:21–13:12], he nudges a single input, asks which way the answer should go, tries smaller increments, points out the loss of numerical precision and checks the derivative by hand. At 1:22:28 he interrupts a working demonstration with a failure. For `b = a + a`, the forward value is right but the derivative comes out one instead of two. The example is small enough that the audience can catch the error themselves.

At 1:06:42 in *makemore* [22], he cuts the training set back to one name. With start and end markers, the four letters of *emma* yield five next-character examples. He prints the pairs. *A Recipe for Training Neural Networks* [23] advises inspecting the data first, establishing a simple baseline and deliberately fitting a tiny batch. In *microgpt* [24] the path from text to generated names fits in a single 200-line Python file. The common courtesy is giving the reader a way to disagree with the speaker and settle it cheaply.

### Rules for the writer

- Use **I** for a modeling choice and **you** for an action the visitor can take. Give the model no intentions.
- Start with one trip. Ask for the direction of change before offering decimal places.
- Give every number a unit and a status. Say whether it was supplied, measured from a drawing, assumed or calculated.
- Put the omission beside the result it affects. Name one change that could reverse the answer.
- Reveal the short calculation on demand. Let a counterexample do the work of a paragraph.
- Keep one sentence at the point of action. Leave the moment of recognition quiet. Preserve the exact roles, draft labels and limits in the original work sheets.

### Ten original lines for a travel model

Use these lines individually within the stated example. They describe the assumptions and results of this exercise.

1. I’ll start with one trip.
2. Which point looks closer to you?
3. I measured the bends in the road.
4. I used the same speed both ways.
5. You still have to get back.
6. How long can you stay when you get there?
7. Try leaving a minute later.
8. You can reach both places, but only one leaves you four minutes there.
9. I left out every other route.
10. I can tell you what fits here, but I don’t know which trip you’d take.

## Sources and verification

All entries read **20 December 2026**. Titles link to the pages, papers or local material used. Lecture observations use the linked time-coded transcripts and course listing. **UNVERIFIED** — current live rendering and gesture timing of the reference sites. The supplied `shoot.mjs` could not capture *Parable* or *A Day* in this environment. The accounts above rely on the authors’ text, interviews and published methods. The diagram is an original plot of [2]. Visitor response to this proposal remains untested.

1. Harvey J. Miller (2017), [Time geography and space–time prism](https://bpb-us-w2.wpmucdn.com/u.osu.edu/dist/a/390/files/2017/03/Miller-time-geography-and-space-time-prism-1rp3u1q.pdf#page=3).
2. Option C, [CFRPM v7 cover data](../data/cover.js), [packing and simplification](../tools/cover.py), [coordinate decoder](../js/cover.js), [work sheets](../plain.html#work), [GTFS analysis](../plain.html#transit).
3. Dacher Keltner and Jonathan Haidt (2003), [Approaching awe, a moral, spiritual, and aesthetic emotion](https://greatergood.berkeley.edu/dacherkeltner/docs/keltner.haidt.awe.2003.pdf).
4. Paul K. Piff et al. (2015), [Awe, the Small Self, and Prosocial Behavior](https://www.apa.org/pubs/journals/releases/psp-pspi0000018.pdf#page=9).
5. Jennifer E. Stellar et al. (2018), [Awe and Humility](https://sites.lsa.umich.edu/whirl/wp-content/uploads/sites/792/2020/08/2018-Awe-and-Humility.pdf#page=6).
6. Immanuel Kant (1790), [Critique of Judgment, §26](https://www.sholetteseminars.com/wp-content/uploads/2018/01/Kant_Sublime.pdf#page=12).
7. Viktor Shklovsky (1917), [Art as Technique](https://paradise.caltech.edu/ist4/lectures/Viktor_Sklovski_Art_as_Technique.pdf).
8. Mel Slater (2009), [Place Illusion and Plausibility Can Lead to Realistic Behaviour in Immersive Virtual Environments](https://diposit.ub.edu/dspace/bitstream/2445/53086/1/617004.pdf).
9. Hiroaki Mizuhara and Peter Uhlhaas (2021), [The Role of Temporal Contingency and Integrity of Visual Inputs in the Sense of Agency](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2021.635202/full).
10. Amory H. Danek and Jennifer Wiley (2017), [What about False Insights?](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2016.02077/full).
11. Yea-Seul Kim, Katharina Reinecke and Jessica Hullman (2017), [Explaining the Gap](https://users.eecs.northwestern.edu/~jhullman/explaining_the_gap.pdf).
12. Matt Peckham (9 June 2016), [‘The Witness’ Creator Jonathan Blow on Science, Language and Reality](https://time.com/4355763/the-witness-jonathan-blow-interview/).
13. Cordial Kobold (26 June 2025), [Interview with Alex Beachum, creative director of Outer Wilds](https://medium.com/@cordialkobold/interview-with-alex-beachum-creative-director-of-outer-wilds-a01bb9631e20).
14. Vi Hart and Nicky Case (2014), [Parable of the Polygons](https://ncase.me/polygons/).
15. Nathan Yau (15 December 2015), [A Day in the Life of Americans](https://flowingdata.com/2015/12/15/a-day-in-the-life-of-americans).
16. Eames Office (1977), [Powers of Ten and the Relative Size of Things in the Universe](https://www.eamesoffice.com/the-work/powers-of-ten/).
17. Josh Worth (2014), [If the Moon Were Only 1 Pixel](https://www.joshworth.com/projects/if-the-moon-were-only-1-pixel) and [FAQs, creator’s reply of 28 September 2015](https://www.joshworth.com/posts/faqs-1-pixel-moon-map).
18. ARTE (2015), [Do Not Track](https://digitalproductions.arte.tv/en/do-not-track/) and [opening episode and interview with Brett Gaylor](https://www.theguardian.com/world/2015/apr/14/brett-gaylor-do-not-track-interactive-documentary-privacy).
19. Museo Reina Sofía, [Dan Graham](https://www.museoreinasofia.es/en/exhibition/dan-graham/), discussion of *Present, Continuous, Past(s)* (1974).
20. Rafael Lozano-Hemmer (2006), [Pulse Room](https://www.lozano-hemmer.com/artworks/pulse_room.php).
21. Andrej Karpathy (2022), [The spelled-out intro to neural networks and backpropagation](https://www.youtube.com/watch?v=VMj-3S1tku0&t=681s), [transcript](https://www.textpurr.com/transcript/the-spelled-out-intro-to-neural-networks-and-backpropagation-building-micrograd) and [Zero to Hero course](https://karpathy.ai/zero-to-hero.html).
22. Andrej Karpathy (2022), [The spelled-out intro to language modeling](https://www.youtube.com/watch?v=PaCmpygFfXo&t=4002s) and [transcript](https://www.textpurr.com/transcript/the-spelled-out-intro-to-language-modeling-building-makemore).
23. Andrej Karpathy (25 April 2019), [A Recipe for Training Neural Networks](https://karpathy.github.io/2019/04/25/recipe/).
24. Andrej Karpathy (12 February 2026), [microgpt](https://karpathy.github.io/2026/02/12/microgpt/).

## What this means for our option

1. **Build the first room around one bend.** Raise its copy to the deadline. Check that the same kink is identifiable from the floor and from above. [1, 6, 16]
2. **Let stillness draw.** In a deliberate hold, map five real seconds to one scenario minute and show that ratio. Release to pause. Give a single tap or key the same full-minute step. [7, 9, 18]
3. **Keep the deadline immovable.** Translate only the departure and resulting trip. At the proposed rate, A runs out of spare time about 1.56 real seconds into the hold (5 × 0.3111). B still fits when the hold ends. Test just before and after the crossing using unrounded values. [1, 2, 21]
4. **Invite a prediction.** Tap A or B, or focus either point and press Enter. Leave a small open circle there. Allow either visit immediately, even if the visitor skips the guess. [11–13]
5. **Keep the lost visit visible.** Show its overshoot beyond the deadline and the precise shortfall. A vanishing dot could equally mean a closed road. [1, 10, 11]
6. **Make the smallest difference large.** On request, expand the last minute either side of the deadline, retaining both endpoints and tick labels. Sound may stay off throughout. [4, 17]
7. **Leave one old attempt in place.** Use an outline for the previous trial and a solid path for the current one. Clear both on reset. Keep this memory local to the session. [9, 19, 20]
8. **Try to disprove the first reading.** Shorten only the stay. Both visits must fit again. A visitor who says the road got faster has found a fault in the explanation. [10, 14, 21]
9. **Give every mark a unit.** Count visits only at declared candidate points. Never count vertices as people, fill the view with inferred drivers or attach probabilities to this feasibility test. [1, 2, 15]
10. **Let a question open real evidence.** From distance, open `plain.html#transit` and `#sidewalk-master-plan`. From model assumptions, reach `#kennedy-blvd`, `#schofield-rd`, `#nowocats` and `#cfrpm-8`. Keep Schofield’s draft methodology and absence of runs visible. These are editorial links, with no claim that those studies produced this example. [2, 23]
11. **Keep the rest of the record one choice away.** Use `plain.html#studies` and `map.html` for the 26 sites in eight counties. From `plain.html#tools`, preserve the ShareFlow AI and Visum prototypes, ImpactLens concept, their films and further tools. Carry the original byline, credentials and contact into the space. Verify entry without solving anything. [2, 13]
12. **Make a still version tell the same truth.** At 375 px, with a keyboard or with reduced motion, align the two return times against one labelled deadline and offer step, undo and a three-minute visit. Put the full record one link away even without WebGL. Ask for the prediction again with a changed stay. That answer is the test. [2, 9–11, 22]

