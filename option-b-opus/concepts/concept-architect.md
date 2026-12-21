# Concept: the architect. Cut and Fill

Option B, seed MASS. Vantage: the architect, who starts from the space. Written 2026-12-20 after reading `../BRIEF.md`, `OPTION.md` and research notes 01 to 06. Bracketed references point to those notes: [s4 §3] is strand 4, section 3; [s3 P7] is principle 7 in strand 3. Numbers marked *computed* were worked out for this concept from `data/` with the scripts in `_scratch/concept-architect/` (`facts.cjs`, `facts2.cjs`, `scale.cjs`; Appendix A). Anything that must be checked before it reaches a visitor is marked **sign-off** (Appendix B).

## The parti

**Cut and fill.** One level plain of sand lies on still water. The sand is a fixed quantity: 259,760 grains, ten for each of the regional model's 25,976 road links, so that each grain stands for 63 metres of real road. There are only two kinds of place. Where sand has been taken, the water shows: that is a cut. Where sand has been put, it stands above the water: that is a fill. The two always weigh the same, because nothing is added and nothing is lost.

The visitor arrives above the plain and watches it pour itself into Central Florida's road network. They cut it with one hand. They hold, all of it gathers into a single crater, and they are carried in as one grain. Inside the crater are the twelve lines that moved it. Every work is the same sand, sent back out across the water to the place where the work happened. At the end every grain goes home, the plain is level again, and the only thing left is the line the visitor drew.

Nothing in this world is built that is not moved. There are no buildings, panels or props: sand, water, one low sun, and the count.

## 1. The sentence

> It is every road in Central Florida's model poured out as sand on water, and you gather all of it into one crater and ride a single grain in.

As a visitor would tell a friend: "It's a lagoon made of every road in Central Florida. You pull the whole thing into one crater and ride a grain in."

## 2. The revelation

**The true thing.** In the plan that moves trips with the least total travel, no two paths cross. Monge noticed it in 1781, and the reason fits on a ruler: uncrossing two crossing paths shortens them unless all four ends lie on one line (the triangle inequality; test T9) [s4 §4]. On a road network the same fact says something everyone has seen and nobody has read: in the least-travel plan, no road carries trips of one kind in both directions at once. Two trips that pass each other on a shared stretch could swap destinations, keep every origin's and every destination's total, and together save twice the stretch they share. Beckmann's flow form of the problem says the same thing: it charges each road only for its net flow [s4 §4]. Real roads carry traffic both ways all day. So the way people actually spread over a region is not the cheapest plan. It is the most probable spread the totals and the cost allow (Wilson 1967), and one number, β, sets how far from least travel it sits [s4 §3]. Every two-way road is that number, made visible.

**The moment, about 50 seconds in.** The visitor has just held to gather the region. Before anything moves, the plan is drawn over the water: 1,024 straight spokes from roads all over Central Florida to the ring where everything will gather. None cross; a readout says *crossings 0*. Beside the spokes is one handle, β. The visitor pulls it down. The ring does not change and the sand does not change. The spokes begin to cross, pairs start to run in opposite directions across the water, and the haul climbs. At the first opposite pair the scene holds still for one second, and two sentences appear (§9, sentences 5 and 6). The visitor lets go, the handle springs back to least travel, and they are carried in along one of the spokes that crosses no other (their grain is always one of the 1,024). The ride is the proof in the body. The twelve lines in the crater are the proof on paper.

**Sign-off:** the mathematician confirms sentences 5 and 6 as worded, in particular "of one kind" (in the model, trips within one purpose and one period are interchangeable) and "at once".

## 3. Second by second

### 0 to 5 s: approach

- **On screen.** A level plain of sand, seen from high and to one side, the sun low across it. Every counted grain is a point of glitter. The plain runs out of the frame at the sides and fades into haze at the top. One number sits in the sky: 259,760. In one corner, small: the owner's name, a link that reads "The same facts, plainly" (`plain.html`), and "Sound: off". Nothing else.
- **What moves.** At about one second the ground starts to slide. Glints streak in straight lines toward lines that are not there yet. Between them the sand thins and dark water opens; the lines rise into causeways that throw long shadows. This is the loading, and it is the first transport, Level to Lagoon, solved in the first fraction of a second (about 300 GPU iterations at 0.13 ms [s4 §6]). There is no preloader and no counter.
- **The visitor** is asked for nothing.
- **Sound.** Silence; sound is off until chosen. With sound on, a dry hiss that grows with the number of grains moving.

### 5 to 30 s: threshold, the hand

- **About 7 s.** The lagoon settles: Central Florida's road network as sand causeways on still water, seen obliquely at low sun. Freeways run long and high; downtown is a massif; rural roads are low dikes; water lies everywhere between. The number moves to its corner and sentence 1 appears in the sky.
- **The first press.** In the same frame the sand under the hand is pushed aside: water shows in the cut, two berms bank up on either side, and the number in the corner does not change. The first grain touched turns black. It is theirs. Dragging cuts a furrow through causeways; it stays until the next transport. The path of the first drag is kept: it is their line (§5). Sentence 2 appears after the first cut.
- **If they do nothing** by about 15 s, sentence 2 appears anyway, a short furrow cuts itself once near the middle, and one grain is dealt to them at random.
- **About 25 s.** One control appears at the lower edge: *Gather* (hold anywhere for one second, or press Space).
- **Sound.** The hiss of the cut, then silence.

By 30 s the visitor has moved the world, watched it keep its count, and been given a grain.

### 30 to 120 s: the Field, the revelation, the ride, the chamber

- **30 to 42 s, the Field.** The visitor holds; if they have not, the gathering starts by itself at 40 s. Four hundred hairline rods rise out of the water across the region, one for each block of 10.5 by 11.3 km, each doubled by its reflection. They are the loop at work. Each rod's tip is the ratio of what its block holds to what it must send or receive. The first six passes are slow, about 400 ms each [s2 §9]. On a row pass every sending rod snaps to one height while the receiving rods jump; on a column pass the reverse. The jumps shrink by the same factor every pass, which is what linear convergence looks like [s4 §3]. Then the passes run at frame rate until every tip lies in one level plane, and the rods sink back into the water. With sound on: one low stroke per slow pass, each quieter than the last by the measured factor, then silence.
- **42 to 55 s, the spokes and the revelation.** As in §2. The ring stands at the point where gathering costs least: 9.2 km west and 5.3 km north of downtown Orlando, the centre of mass of the road (*computed*; for squared distance, any fixed shape placed with its centre on the mass's centre gives the least squared haul). Sentences 3 to 6. If the visitor never touches the handle, it lowers itself slowly once and returns.
- **55 to 62 s, the ride.** The camera drops behind the black grain and is carried with it in a straight line across the water at constant speed. Neighbours move alongside; in the exact plan none could touch it [s4 §4]. Causeways dissolve behind; the ring rises ahead out of arriving sand. The grain lands in the inner wall. With sound on, the hiss of every grain at once, falling to silence on arrival. Esc skips.
- **62 to 70 s, inside.** The camera steps down the inner slope to the edge of the pool. Walls of all the sand rise on every side at the slope dry sand holds. The sky is a disc. One arc of the wall is lit by the low sun and doubled in the pool; the rest is shadow. Sound narrows.
- **70 to 120 s, the chamber.** Over the dark half of the pool, the twelve lines appear. The update is set in MathML; four names stand beside it: Kruithof 1937, Sinkhorn 1964, Furness 1965, Cuturi 2013. A small plot shows the error against the pass on a log scale: a straight line. Sentences 7 and 8, then 9, then 10 and 11 beside the code. The code can be edited (ε, the number of passes) and run again; the Field then rises in miniature on the pool. Its two inputs can also be switched to a cloud of noise and one of the report figures: the same lines then move the pool's sand from one to the other, and nothing else in the code changes. The index appears below the code.

### 2 to 5 min: the works, the return

- **The index** lies on the dark water, as a list, not a bar: six acts, "26 studies in 8 counties", "Tools and films", "Who", and "The same facts, plainly". One more control, *Walk me through*, visits the six acts in order and waits at each until the visitor moves on.
- **Choosing a work.** Half of the crater's sand pours out across the water in straight lines to where the work happened and draws it there, at its own stated scale. The crater, lowered by half, stays in view on the horizon: the hole that paid for the hill. The camera glides after the sand (a glide, not a second ride). The work's facts appear in one column over calm water, as `plain.html` gives them.
- **Studies, tools, films, the person:** §6.
- **The return.** The visitor chooses *Put it back*, or the guided path ends, or presses End. Each grain goes home to its own road, along the reverse of the plan that brought it. The camera rises to the only view from straight above that the visit allows: all of Central Florida's road at once. Then it falls a power of ten every two seconds [s6 §4] to the black grain, lying on its own 63 metres of road, and the grain's record appears. The causeways flatten into the level plain. The visitor's line stays as a thread of water across it. Sentence 12. The count. Silence.

## 4. The space

### 4.1 Site, count and scale

- **Extent.** The plain is the extent of the regional model, 211 by 226 km (`COVER.meta.bbox`) [s5 §2.3], held as a 512 × 512 grid of cells 412 by 441 m (*computed*). Beyond its edges the water runs to the horizon.
- **The count.** 259,760 = 10 × 25,976 links, computed at load from `COVER.meta.links` and never typed. The model's road centre line is 16,248 km (*computed*; [s5] gets 16,287 km by its own method), so one grain is 62.6 m of road; the site says "63 metres". Ten per link lets half the sand draw Kennedy Boulevard's 3,509 buildings with about 30 grains each; one per link would give each building three.
- **Height** is how many grains lie in a place, on one scale shared by the land and the crater. At that scale the level plain is 5 m deep. In the lagoon, 12.2% of cells carry road; the median road cell holds 7.1 grains and stands 36 m above the water; the densest cell, downtown, holds 119 and stands 600 m (*computed*). At an 8° sun a 36 m causeway throws a 256 m shadow, so every road draws itself in light. Each work is drawn at its own scale, which it states on screen.
- **The crater is not sized by taste.** All 259,760 grains in one ring at the slope dry sand holds (34°, a display value to be sourced before it is printed), proportioned so that the crest stands 25° above the eye at the pool's centre, come out 16.6 km across, with walls 2.3 km high around a pool 3 km across (*computed*, 5 m scale). Size goes with the cube root of volume, so any legible height scale from 2 to 10 m gives a ring 12 to 21 km across. The room is as big as the sand.

Section through the crater (horizontal distances to scale; heights as stated):

```
         crest +2.3 km                                  crest +2.3 km
              /\                                             /\
             /  \                                           /  \
            /    \                                         /    \
 ~~~~~~~~~~/      \~~~~~~~~~~~~~~~~~~ pool ~~~~~~~~~~~~~~~/      \~~~~~~~~~~  water = datum
           |<6.8 km>|<------------- 3.0 km ------------>|<6.8 km>|
           |<--------------------------- 16.6 km --------------------->|
```

### 4.2 The parts

**The Level.** The datum: every grain spread evenly, 5 m of sand over the water, across the model's whole square. Arrival and end. It is close to the truth of the place: the highest point on the peninsula, Sugarloaf Mountain, is 95 m above the sea [s5 §1.1].

**The Lagoon.** Home. Each grain lies on its own 63 m of road. Water shows wherever there is no road. The camera stays low and oblique here and never looks straight down until the return, so the lagoon reads as a landscape of causeways and shadows, not as a map. All three round-1 screenshots were maps [BRIEF §2].

**The Field.** Scaffolding. Four hundred hairline rods, tips catching the sun, doubled in the water. They exist only while the loop runs, like the timber centring of an arch, and sink when it settles.

**The Crater.** The chamber. Approach: the ride. Threshold: the crest, crossed while being carried. Inside: the edge of the pool, walls on every side, the sky reduced to a disc about 130° across, one lit arc, low sound. Here the one small thing (a black grain somewhere in the wall, a person at the water's edge) stands against the vast thing (every road in the model, in one ring). The words and the code live here, over dark water. The walls obey the slope sand holds: dig them and they avalanche into the pool, mass conserved. That slope limit is where real sand and the mathematics meet: Evans reads the angle-of-repose rule as the Monge–Kantorovich constraint, with added grains rolling down transport rays [s3 P8].

**The Islands.** Each work, drawn where it happened, at its own stated scale, by half the sand; the lowered crater stays in view. The studies, and ShareFlow's segments with the water standing at v/c 1.0, are islands too (§6).

**The Line.** The visitor's first drag, kept, and cut into the level plain at the end as a thread of water.

### 4.3 The procession at a glance

| Part | Against the datum | Enclosure | Light | Sound | Camera |
|---|---|---|---|---|---|
| Level | at it | open to the horizon | raking, even | silence | high, oblique |
| Lagoon | sand above, water at | open | raking, long shadows | silence | high, oblique |
| Field | hairlines above | open | glints on rod tips | one stroke a pass | high, oblique |
| Ride | moving across | a channel of neighbours | speed streaks | every grain at once | behind the grain |
| Crater | walls above, pool at | enclosed, sky a disc | one lit arc, dark pool | low-pass, near silence | eye height at the pool |
| Islands | fill above | open | raking | silence | oblique, at the work's scale |
| Return | all of it, then level | open | raking | silence | straight down once, then to one grain |

### 4.4 Material

- **Sand.** Rendered quartz under real light, never a flat colour: warm where lit, cool in shadow. Each counted grain is one glint (rare, bright, from a randomly tilted facet, as in Journey's sand [s1 §7]). There is no other glitter, so the sparkle of the land is the count.
- **Water.** One flat plane at the datum: a mirror with Fresnel falloff, reflecting the sky and the lit sand (planar reflection at a third of the resolution, as in the Deguigne portfolio [s1 §2]). It is never painted. It shows only where grains are absent.
- **Why water.** It is the most level thing in nature, so it makes the datum physical, and it is true to the place without a word of invention: about half the Florida platform is under the sea today, the ridges here were islands, and the Winter Park sinkhole of 1981 is now a lake [s5 §1.1].
- **The one accent is a material.** The visitor's grain and line are black sand among pale. Every other value comes from light on sand and water, which keeps clear of the cream-and-rust and near-black-and-acid looks that round 1 fell into [s2 §2, §7 T2].

### 4.5 Light

- One sun, held at 8° above the horizon so every causeway throws a shadow seven times its height [s3 P10].
- Its bearing is the real sun's bearing over Orlando at this minute (a standard solar-position formula; **sign-off**: within 1° of a reference calculator). When the sun is down in Orlando, the light keeps its bearing and turns cool and dim.
- Everyone looking in the same minute sees the same light, and nobody sees the same light twice [s1 §8].
- No bloom, no glow, no halos [s1 §6; s2 T16]. In the crater the lit arc moves with the real sun; the camera turns so that the words always sit over the dark half of the pool [s2 T10].

### 4.6 Sound

Off until chosen; one control; M mutes [BRIEF §8].
- **Moving sand.** A Web Audio granular hiss: grain rate follows the number of grains in motion (a GPU count read a few frames late), pitch follows their mean speed [s3 P18].
- **The loop.** One low stroke per visible pass, its loudness following the residual, so a listener hears the constant ratio of linear convergence; silence when it settles [s6 §7].
- **Depth.** The crater low-passes everything. Outside, nothing plays while nothing moves. No drone and no score [s6 §1.3].

### 4.7 The camera

Rules:
1. No roll, no free flight, no scroll-linked moves [s2 §6].
2. Straight down exactly once, at the return.
3. Travel on one curve, cubic-bezier(.65, 0, .35, 1); first moves 3 to 6 s, later ones 1.5 to 3 s [s2 §9].
4. Dragging on sand cuts; dragging on sky turns the view within limits; arrow keys turn it too.
5. Words appear only where the camera guarantees calm, dark ground: the sky at arrival, the dark half of the pool, calm water beside an island.
6. Kant's distance at every rest: single grains resolvable at 2 px or more, the whole running out of frame [s6 §1.4, §7].
7. Under reduced motion every move is a cut with a 200 to 300 ms crossfade [s2 §9].

Regimes:
- **Arrival and Field:** about 20 km up, looking 12° down, across the sun.
- **Ride:** just behind the black grain and 1.5° above its path, looking along it; 50° field of view; constant speed after a short ease; 4 to 6 s.
- **Crater:** eye at the pool's edge; turn freely, tilt limited.
- **Islands:** height about the size of the work, oblique, across the sun.
- **Return:** straight up until the whole square fills the frame, then down a power of ten every 2 s to the grain.

## 5. The visitor's role and the mark

- **Hand.** Pressing cuts: furrow, berms, water, count unchanged. In the crater, digging a wall starts an avalanche.
- **Grain.** The first grain touched, or one dealt at random, is the only black grain. *Find my grain* works at any moment and opens its record, for example "63 metres of a two-lane collector in Seminole County": class and lanes from `cover.js`, county by point in polygon from `counties.js`, and v/c only where a wall exists, given "as Orange County reports it" [s5 §2.4].
- **Hold.** Gathers everything.
- **β.** Asks what if, and shows the price.
- **Choices.** Which works, in what order; editing the code and running it again.
- **Time.** The light's bearing is the sun's, now.
- **The mark.** The first drag is stored in `localStorage`; nothing leaves the browser [s1 §8]. At the end it is cut into the level plain as a thread of water. On a later visit the plain arrives with the old line in it and one line of data ("You were here on 20 December. Your grain is 63 metres of …"), holds for three seconds, then pours itself into the lagoon again.
- **Never the same twice.** The bearing of the light, the cuts, the grain, the order of the works, the earlier lines.

## 6. The portfolio in the world

The works are what the loop needs in order to be right. The twelve lines take three inputs: what leaves each zone, what arrives at each zone, and the cost between them. The six works are the hard parts of those inputs, and of checking what comes out. That is why they are islands of the same sand, sent out from the room where the loop lives ("The math is a dozen lines. The work is the counts" [s6 §6]).

**Six acts.** Titles as on the sheets of `plain.html`; each verb comes from that sheet's own role line; numbers word for word [s5 §2.2].

| Act, as listed | Island (data) | What the sand shows | Words carried |
|---|---|---|---|
| Validate a subarea model for the Kennedy Boulevard widening | `PLATES.kennedy`, 6.4 × 1.6 km at 1:1 | 3,509 buildings as sand blocks; the 3.03-mile corridor as a channel of water; the original 26 TAZs and their splits as fine cuts | Eatonville and Maitland; Apr to Jul 2026; draft memorandum. 23 count stations; percent RMSE 26.64% to 21.96%; volume/count 1.06; 4 new TAZs; 3 alternatives for 2045. Figures 1 to 4. |
| Scope the Schofield Road corridor model | `PLATES.schofield`, 15 km square | the 4.5-mile (7.24 km) area of influence as a ring of water; 58 development areas as low heaps; projects by horizon; 1,080 buildings | Lake and Orange counties; Nov 2026; draft methodology, no runs. 7 scenarios; 58 developments; 57 projects, 20 to code; 117 source pages. Figures 5 to 8. |
| Review the NOWOCATS subarea model | `PLATES.apopka`, 25 × 27 km | 458 CFRPM v7 zones as a mosaic of low cells; the 14 lane locations marked, 8 corrections accepted | Apopka and northwest Orange County; Apr 2025 to Jan 2026; review issued, study ongoing. 143.8 sq mi; 132 developments; RMSE 16.4% to 14.1%. Figures 9 to 12. |
| Check CFRPM v8 draft socioeconomic data | the same plate, read again | 114 review zones; zones carrying 1, 2, or 3 or more flags cut progressively lower | City of Apopka; Jun to Aug 2026; review memo complete. 7,264 draft TAZs screened; 191 comments; 18 findings; 65 zones commented, 49 passing; −1.5% against BEBR. Figures 13 to 16. |
| Map Oviedo's sidewalks | `PLATES.oviedo`, 11.5 × 13.2 km | 2,319 walk segments as thin lines of sand; the 38 gaps marked missing as breaks of water; LYNX routes 13 and 104 with stops | City of Oviedo; Mar to Nov 2026; in progress, draft memos. 208 mi surveyed; 1,407 segments; 46 checks; 26 projects; 43.26 mi narrower than 48 in; 29 fatal and serious crashes. Figures 17 to 20. |
| Measure transit access from GTFS | `PLATES.votran` and `PLATES.lynx` | around each site the ring (1 mile for the Votran check, half a mile for the LYNX check) is open water with no stop inside; the stops stand outside as single grains; one hairline measures the nearest | DeLand and Oviedo; Oct to Dec 2026; drafts. 0 Votran stops within 1 mi, nearest 1.81 mi straight line; 3,687 LYNX stops, 0 within 0.5 mi, nearest 1.99 mi. Figures 21 to 23. |

The CFRPM v8 check is the work on the counts the loop is fed, its rows and columns. It is where sentence 11 ("converged doesn't mean right") bites hardest.

**Opening the details.** Each island's column holds: the title; place, dates, status; role, methods and software word for word; the numbers; its figures (full size on request, each with its own imagery note); the credits and the figures note that must travel with the work [s5 §2.2]; and "This sheet, plainly" (`plain.html#<id>`). Keyboard: Tab through the index, Enter to go, Esc back to the crater.

**The 26 studies in 8 counties.** Half the sand splits by published daily trips. Sixteen studies (58,526 trips a day in all) become islands at their sites. Wylder Parkway alone takes 60% of that sand, and its island stands in open water 30 km beyond the southern edge of the model, 160 km from downtown (*computed*; [s5 §2.4]). The nine held studies are rings drawn on the water's surface with no sand, each marked "held back, draft"; the one study with neither trips nor a hold is a ring marked "no trip figures". Islands state their own trip definitions (Daly–Sumter's are net new [s5 §2.4]). Each opens its record from `studies.js` (name, kind, place, county, use, size, scope, date, status, horizon, published trips, documents, location image) and *Open in the studies map* (`map.html#<id>`). Kinds, as words: TIA 10, TOA 2, TFA 3, other 11.

**Tools and films.**
- **ShareFlow AI concurrency map** (prototype). Half the sand draws Orange County's 841 segments, height by v/c, on a bed set so the water stands at exactly v/c 1.0. The 175 segments over capacity stand above the water; the other 666 lie under it, counted and unseen (*computed* from the tool's own data; it matches `plain.html`). The busiest, I-4 from the Osceola line to the Beachline, carries 222,000 vehicles a day [s5 §1.3]. Words: 841 segments; 1,106 mi; 175 over capacity; 68 fields; 501 proportionate-share rows; about 3,000 vehicle-hours of delay saved per peak hour (estimate); "No county review or adoption is on record." Film, 98 s. Figures 24 to 28.
- **Natural language interface for Visum** (MCP server, v0.5.0). Film, 68 s. Words: 142 tools in 15 modules; 1,025 logged calls using 116 of them; 988 offline test cases; one TBRPM export of 13,474 links. Figures 29 to 31.
- **ImpactLens** (a concept, mock-up only, illustrative data). Film, 52 s. Figure 32.
- **More tools and earlier tools:** a plain list, as on `plain.html`.
- **Films play on the crater's pool.** The visitor turns to face it and the film lies on the water like a projection, heard only if sound is on. The same film is also a page `<video>` with controls and captions, for anyone who wants it flat.

**Who.** Name, credentials, title and employer exactly as `plain.html` prints them ("Parag Gupta, PTP, RSP1"; "Senior Transportation Planner/Modeler at Traffic & Mobility Consultants in Orlando, Florida"), with practice, software and earlier tools. Contact goes through the LinkedIn link and the studies map, the only two routes the page itself gives [s5 §2.2]. The credentials are not expanded.

**Always in reach.** From the first second, the corner colophon carries the name and credentials, *Works* (opens the index from anywhere; the sand goes straight there, no gathering required), *Contact*, *Studies map*, *The same facts, plainly*, and *Sound*. `map.html` stays, with its 12 links re-pointed from `index.html` to `plain.html` [s5 §2.1].

## 7. The computation

**What runs live, on which data, by which algorithm.**

| Job | Data | Method | Cost (RTX 4060 Laptop, 1440 × 900) |
|---|---|---|---|
| Forms | `cover.js`, `PLATES`, `STUDIES`, `SF_MOCK`, `counties.js` | each form rasterised to a density on a 512² grid; the land and the crater share one grid, each island has its own box | CPU at load, tens of ms (estimate) |
| Transport plans | two densities | log-domain separable Sinkhorn on the GPU; Gaussian kernel (cost = squared distance); ε-scaling from 16 cells down to 1 or 2; warm starts; the entropic map T(x) by two extra blurs [s4 §6] | 0.13 ms an iteration at 512² [s4 §6]; about 0.04 s per plan at load; 5 to 10 times slower on integrated graphics (unmeasured) |
| Grains | 259,760 in a 512² float texture | x(t) = (1 − t)·x₀ + t·T(x₀) on one shared eased clock; drawn as points through `gl_VertexID` | update 0.23 to 0.33 ms for 1M grains; draw 0.25 to 2.1 ms for 262k [s1 §7] |
| Height | grain positions | additive splat into a 1024² float target, a small blur, a displaced grid with sand shading | splat about 0.3 to 1 ms (estimate); terrain 0.28 to 2.49 ms [s1 §7] |
| Water | the datum | planar reflection at a third of the resolution, Fresnel, sun glitter | about 0.5 to 1 ms (estimate) |
| The Field | each pass's row and column scalings | 20 × 20 block reduction through a mip chain, read back late with a pixel-pack buffer and a fence [s4 §6] | under 0.1 ms |
| Spokes, crossings, β | 1,024 marked grains, the visitor's always among them | exact least-distance assignment (auction, or small-ε Sinkhorn then rounding) with uncrossing swaps, in a Worker; the β what-if is a warm-started dense 1,024² Sinkhorn with one sampled destination per grain; crossings counted by sweep line | 2.1 ms an iteration [s4 §6]; about 0.1 s per handle move |
| Gathering point | road length | the length-weighted centroid, closed form | at load |
| Count and haul | grain state | GPU sums of the alive flags (always 259,760) and of the mean of \|T(x₀) − x₀\| | under 0.1 ms |
| Avalanche | height near the hand | mass-conserving slope-limited relaxation; grains ride the sand they sit on | local, about 0.2 ms (estimate) |
| Noise to figure | a report figure's luminance | the same Sinkhorn, inputs swapped | as a plan |
| Sun | the clock | solar position for 28.54° N, 81.38° W | none |

**Budget.** At rest, about 3 to 5 ms a frame. During a transport add 0.5 to 1 ms; while a plan is solving add 0.65 to 2.6 ms (5 to 20 iterations a frame). That is under 10 ms on the target laptop. Quality steps down by measured frame time and the step is remembered [s1 §2]: sky-only reflection, then a 512² height grid, then one grain in two drawn with Sinkhorn at 256², then one in four. The count never changes with quality; the grain record says how many are drawn.

**Why it is correct.**
- The doubly constrained gravity model balanced by Furness is Sinkhorn's algorithm, line for line, with the same fixed point; with exponential friction they share one objective (T7, identical to 6 × 10⁻¹⁴) [s4 §1, §3].
- The entropic map tends to the optimal map as ε → 0 [s4 §6]; every solve ends at σ of 1 to 2 cells. On a grid the Gaussian kernel is exactly the heat kernel [s4 §6].
- Straight paths on a shared clock are McCann's displacement interpolation; at the squared-distance optimum no two grains collide [s4 §4].
- The marked spokes solve the distance problem exactly, then remove any crossing by swapping; each swap strictly shortens the total, so it ends with none (T9) [s4 §4].
- Placing the ring's centre on the road's centre of mass minimises the squared haul over every placement, because squared cost splits into a shape term and a translation term.
- Every pitfall in [s4 §6] is designed out: totals renormalised after every edit, the log domain, ε-scaling, densities floored at 10⁻⁹ of the mean, pairwise sums, late readback.

**New tests**, added to strand 4's `verify.mjs`, which already holds T1 to T11:

| Test | Checks |
|---|---|
| T12 | the count is 259,760 after every transport, at every quality step, and after the return |
| T13 | in every state the height field integrates to the count: cut equals fill |
| T14 | at least travel the 1,024 spokes have 0 crossings, and no random swap lowers their total |
| T15 | rod tips equal block ratios computed on the CPU to 10⁻⁶, and lie within 10⁻³ of the plane only at convergence |
| T16 | the gathering point is the centroid, and moving it 1 km in any direction raises the squared haul |
| T17 | on the ShareFlow island exactly 175 segments stand above the water |
| T18 | after the return every grain is within one cell of where it arrived |
| T19 | the sun's bearing is within 1° of a reference calculator on ten dates |

**What it cannot do, said on screen.** There is no trip table anywhere in `data/`: no productions, attractions or skims [s4 §6; s5 §2.4]. So the sand stands in for trips and the site says so (sentence 10), and the region's real distribution is not reproduced. The 3,204 v/c walls use six county definitions and are never summed or ranked [s5 §2.4]. Most of the sand moves by squared distance, which is fast on a grid; the 1,024 marked spokes move by distance, which is exact, so their crossings mean what they say. A label says which is which.

## 8. Art and architecture principles

Nine candidates. Each gives the line, the source, what it does to a person, how this build embodies it, and how a critic checks it.

**1. Cut shows the water; fill stands on it.**
- *Source.* The Nazca lines, drawn by lifting dark pebbles to show the pale ground; Heizer's Double Negative, two trenches left by pushing about 240,000 tons of rock aside [s3 P1]; Desert Breath, 89 cones made from the sand of 89 pits [s3 P2].
- *Does.* Absence is felt as weight; the eye pairs hill and hole before any word.
- *Build.* One height field of grain density over one water plane. Nothing else is geometry. Water appears only where grains are not.
- *Check.* T13 in every state; turn off the grain splat and the whole plain is water, so no water is painted.

**2. One quantity.**
- *Source.* De Maria, The New York Earth Room (1977), defined by its volume and weight; Gonzalez-Torres, "Untitled" (Portrait of Ross in L.A.) (1991), 175 lb of sweets kept at weight [s3 P3].
- *Does.* A number takes on a body.
- *Build.* 259,760, computed from the data, read back from the GPU, in one corner, always; the haul beside it after each plan.
- *Check.* The literal 259760 appears nowhere in the source; T12.

**3. A level plane over uneven ground.**
- *Source.* De Maria, The Lightning Field (1977): 400 poles of different heights whose tips define one level plane [s3 P7].
- *Does.* An invisible law is felt as calm.
- *Build.* The Field's 400 rods level only when the loop has balanced; the water itself is the datum; on ShareFlow's island the water stands at v/c 1.0.
- *Check.* T15; T17.

**4. The room is made of everything outside it.**
- *Source.* The Egyptian temple, where light falls and access narrows toward the sanctuary; Chand Baori, the stepwell as an inverted pyramid, cooler at the bottom [s3 P16]; Bete Giyorgis at Lalibela, cut from the top down and standing in its own trench [s3 P1]; Kant, Critique of Judgement §26: the sublime as what the imagination cannot take in at once but reason can still count [s6 §1.4].
- *Does.* Separation from the everyday; vastness that forces a rebuild of understanding, which is what awe needs [s6 §1.1].
- *Build.* The crater holds all the sand, its size computed from the count. Inside, the sky is a disc, light falls and sound is low-passed. The words live only here and beside the islands.
- *Check.* The crater integrates to the count at the land's scale (T13); measured mean luminance and the audio cut-off both drop across the crest.

**5. One in the mass.**
- *Source.* Ai Weiwei, Sunflower Seeds (Tate, 2010–11), every seed painted by hand [s3 P4]; Stan's Cafe, Of All the People in All the World, one grain of rice per person and one handed to each visitor [s6 §2.4]; Maya Lin's wall, where visitors see themselves among the names [s3 P4].
- *Does.* The self shrinks, then the vast turns personal.
- *Build.* The visitor's grain is the only black grain; any grain picked opens a real record; the ride carries the visitor's grain; the end comes down to it.
- *Check.* Ten random picks return records from the data; the black grain's last record names the road it lies on.

**6. Raking light reveals.**
- *Source.* The Chaco roads, found mainly from the air in low-sun photographs; some are now nearly invisible on the ground [s3 P10].
- *Does.* Discovery replaces labels.
- *Build.* One sun at 8°, on the real bearing over Orlando now; no text on the land; every road known by its shadow.
- *Check.* T19; zero labels on terrain; raise the sun in a debug build and the network fades.

**7. Never all at once.**
- *Source.* Ryōan-ji: 15 stones, at most 14 visible from the veranda [s3 P19].
- *Does.* An unexplained rightness, and the urge to move.
- *Build.* One island at a time; the crater walls hide the land; the whole region from above only once, at the return.
- *Check.* No timed screenshot before the return shows all six works, or the whole lagoon from straight above.

**8. The path is the drawing.**
- *Source.* A 4.4 km Nazca line, invisible as a whole and known only by walking it (Ruggles and Saunders, Antiquity, 2012) [s3 P13].
- *Does.* Authorship: the mark answers this visitor.
- *Build.* The visitor's first drag, stored, becomes a thread of water in the level plain; a later visit arrives with it.
- *Check.* The stored line reproduces the drawn one; a fresh browser shows none.

**9. Swept back, not destroyed.**
- *Source.* The act of the Tibetan sand mandala: swept to the centre and given back to moving water. The act only, never the imagery [s3 P14].
- *Does.* Completion; conservation felt as care.
- *Build.* The return runs every plan in reverse: each grain to its own road, then to its own place in the level plain.
- *Check.* T18 and T12.

## 9. The words

Twelve sentences, in this order. Everything else on screen is data: the count and the haul, the code, and each work's facts word for word.

| # | Where and when | Sentence | Support |
|---|---|---|---|
| 1 | sky, about 7 s | 259,760 grains, each 63 metres of road in Central Florida's regional model. | computed at load from `cover.js` (CFRPM v7, 2025 base network) |
| 2 | after the first cut | Nothing here is made; it is only moved. | the world's own law; the count proves it |
| 3 | spokes drawn | In the plan with least travel, no two paths cross. | Monge; T9 [s4 §4] |
| 4 | β pulled down | Only who goes where has changed. | fixed totals; β changes only the plan [s4 §3] |
| 5 | first opposite pair | If trips only saved distance, no road would carry traffic both ways at once. | Beckmann's flow form [s4 §4]; **sign-off** |
| 6 | a beat later | Real roads do; in the model, one number sets how much. | β; Wilson 1967; Evans 1973 [s4 §3]; **sign-off** |
| 7 | crater, with the code | This is the loop I run to send trips between zones. | Furness = Sinkhorn [s4 §3]; the studies' scopes cite CFRPM v7 trip distribution (`studies.js`); **sign-off** on CFRPM's balancing step |
| 8 | under it | It is twelve lines, found at least five times since 1937. | Kruithof 1937, Deming and Stephan 1940, Sinkhorn 1964, Furness 1965, Sheleikhovskii and Bregman 1967 [s4 §7] |
| 9 | after the plot | Some image generators run the same loop to pair noise with pictures. | Diffusion Schrödinger Bridge; OT-CFM [s4 §5]; the names sit in the notes |
| 10 | beside the code | I don't have the region's trip table here, so the sand stands in. | [s4 §6; s5 §2.4] |
| 11 | beside the plot | Converged doesn't mean right; it means every row and column adds up. | [s6 §6] |
| 12 | the end | Everything is back where it began, except the line you drew. | T18 |

**Rules for all other text.** First person and plain wherever there is a voice. No adjective about the owner or the work; no virtue words. Every number has a unit and a source one step away. Tabular figures, curly quotes, U+2212 for minus. No eyebrows, arrows glued to links, middle-dot strings, numbered markers or single accented words [s2 §6]. Outside a work's own column, no more than about 12 words on screen at once [s6 §5].

**Type.** Nothing may be downloaded [BRIEF §8], and the faces strand 2 recommends (Atkinson Hyperlegible Next and Mono) are not in the folder. The folder holds JetBrains Mono and Inter, and Inter is banned as a default [s2 §2]. Proposal: JetBrains Mono, already here, for the twelve lines and the two numbers. For the voice, serifs already installed on nearly every machine and all drawn by one hand, Matthew Carter: `Charter, "Sitka Text", Georgia, serif` (**sign-off**: availability, attribution, and a test on the real scene). The update is set in `font-family: math`.

## 10. Phone, reduced motion, no WebGL

**Phone (375 px wide).** The same world, lighter, designed for a thumb.
- Portrait: the scene fills the top three-fifths; the words sit below it in the page, on dark ground, and scroll normally.
- The count stays 259,760. Grains are computed on the GPU where float render targets exist, otherwise on the CPU, with a 128² CPU Sinkhorn in a Worker (1.25 ms an iteration [s4 §6]). One grain in four is drawn, and the grain record says so.
- One finger cuts; a long press gathers; β is a native slider under the scene.
- 10 × 10 rods, 256 spokes, sky-only reflections.
- The ride becomes a 3-second glide that follows the black grain from above.
- The crater is seen from its crest, looking down into the pool; the code sits under the scene.
- Works open one at a time, facts below; films play as page video.

**Reduced motion.** Every camera move becomes a cut with a 200 to 300 ms crossfade. Each transport is three stills: before, the plan drawn as spokes, after. The Field is two stills, mid-balance and at convergence, beside the error plot. There is no ride: a still of the spokes with the visitor's own spoke drawn in black, then a cut into the crater. Every word is present. Anything moving for more than 5 s has a visible pause [s2 §6; WCAG 2.2.2].

**No WebGL2.** `index.html` shows one still of the lagoon rendered by this build (kept in `shots/`), the twelve sentences, the twelve lines in MathML, and the index, linking to `plain.html` anchors and to `map.html`. `plain.html` is the first link on the page.

**Keyboard.** The first tab stop is *The same facts, plainly*. Then *Sound*, *Gather* (Space), β (arrow keys), the index (Tab, Enter, Esc), *Put it back* (End), *Find my grain* (G) and *Pause* (P). A keyboard cut: Enter on *Cut* cuts at the centre of the view and the arrows move it. The canvas is `aria-hidden`. A polite live region speaks the count, the haul, the balance ("balanced after 41 passes", for example) and the current place.

## 11. The seven tests

1. **Sentence.** "It is every road in Central Florida's model poured out as sand on water, and you gather all of it into one crater and ride a single grain in." It needs no "website", "page", "hero" or "section".
2. **5 / 30 / 120.** At 5 s: ground flowing in straight lines into causeways on water, under real light, while a number refuses to change. By 30 s they have cut it, watched the count hold and been given a grain. At about 50 s: the spokes, the first crossing, the sentence. At 55 s they are carried in. By 120 s they have read the twelve lines that did it.
3. **Truth.** Every transport is optimal transport computed live from `data/`. The loop on screen is the loop that runs. The one stand-in, sand for trips, is said aloud. The crossing claim is a theorem with a test, and T1 to T19 pass. A specialist goes deeper the longer they look: the slope of the convergence plot, the rods' alternation, the entropic blur at the end of each solve, the 1,024 exact spokes, the centroid.
4. **Presence.** Their hand cuts; their grain is carried; their β shows its price; their line stays; their light is the sun's bearing now; a second visit arrives with their old line. Nothing is the same twice.
5. **Template.** There is no menu bar, no headline, no buttons beside a picture, no map beside text and no stacked sections. A timed screenshot shows a lagoon of sand causeways at low sun, or a crater of sand around a pool. The network is seen from straight above once, at the end, as sand on water.
6. **Humility.** Twelve sentences, twelve lines of code, real counts, and two stated limits (no trip table here; converged is not right). The grandeur is the crater's. The words stay small and come after the awe [s6 §1.2].
7. **Portfolio.** From the first second the colophon reaches every work, study, tool and film, the person, and the plain page. By about 75 s the index lies on the water. A recruiter's path at three minutes: *Works*, an act, its facts and figures, its plain sheet, *Contact*.

### The single biggest risk

**The gathering is so large that it reads as the circuit's particle morph [s1 §6], and the one true thing about how people move lands as a caption: round 1's failure in a new medium.** The defence is the order (the phenomenon first, the sentence on the exact frame of the first crossing, then the ride along a spoke that crosses none, then the code) and the instruments that keep the plan legible: spokes, the crossings readout, β, the haul, the rods. The test is blunt. At 120 s, a tester who has read nothing else must be able to say why two paths never cross and what a road carrying traffic both ways means. If they cannot, cut spectacle until they can.

Smaller risks: frame time on integrated graphics with water and 260,000 grains (unmeasured; the quality steps exist for it); the lagoon read as a map at rest (the camera rule); motion sickness on the ride (straight, constant, no roll, skippable, absent under reduced motion); two cost functions on screen at once (labelled); type without downloads.

## Appendix A. Numbers worked out for this concept (*computed*)

| Quantity | Value | How |
|---|---|---|
| Grains | 259,760 | 10 × `COVER.meta.links` |
| Road centre line | 16,248 km | sum of chain lengths with the existing projection constants (`facts.cjs`) |
| Road per grain | 62.6 m | 16,248 km ÷ 259,760 |
| Grid | 512 × 512, cells 412 × 441 m | bbox 211 × 226 km |
| Cells with road | 12.2% | `scale.cjs` |
| Grains per road cell | median 7.1, 90th percentile 13.7, 99th 34.9, max 119 | `scale.cjs` |
| Causeway height at the 5 m scale | median 36 m, max 600 m | `scale.cjs` |
| Gathering point | 9.24 km W, 5.28 km N of downtown (−81.4735, 28.5888) | length-weighted centroid (`facts2.cjs`) |
| Spread of the road about it | RMS 67.5 km, mean 59.2 km | `facts2.cjs` |
| Crater at the 5 m scale, 34°, crest at 25° | 16.6 km across, walls 2.3 km, pool 3.0 km | `scale.cjs`; 12.2 to 20.9 km across for scales of 2 to 10 m |
| ShareFlow data | 841 segments; 175 over v/c 1.0; median 0.698; max 2.014; max AADT 222,000 | `facts2.cjs` |
| Works, km east and north of downtown | Kennedy (−1.1, 8.5); Schofield (−28.2, −10.2); Apopka (−15.4, 14.1); Oviedo (18.7, 10.9); LYNX (−0.6, −12.3); Votran (6.3, 56.8) | plate centres (`facts.cjs`) |
| Studies | 26: TIA 10, TOA 2, TFA 3, other 11; 9 held; 16 with trips, 58,526 a day; Wylder Parkway 160 km from downtown | `facts.cjs` |

## Appendix B. Sign-off list

- Sentences 5 and 6 (the mathematician), and sentence 7: confirm that CFRPM's distribution step balances to attractions.
- The slope of repose, 34°, is a display value: source it before printing it anywhere.
- The solar bearing formula (T19).
- Moves between islands: every island's grain positions are defined by its plan from the crater, so returns retrace exactly. A direct move from one island to another is a straight line between two such positions and is not itself an optimal plan. Label it, or route it through the crater.
- Study islands are sized by trip figures that are not all one quantity; each island states its definition.
- The Matthew Carter faces: availability and attribution.
