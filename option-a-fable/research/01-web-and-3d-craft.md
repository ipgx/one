# 01 · The awarded web and how it is built

Strand 1 research for Option A (seed: LIFE). Written 2026-12-20.

**How this was made.** I captured 42 live sites with `tools/shoot.mjs` and looked at every frame cited here (`_scratch/research-1/shots/`), read about sixty award pages and makers' write-ups, and measured our seed's techniques on this machine's two GPUs (`_scratch/research-1/bench.html`). Marks: **S** = seen in my own capture, **R** = read on the maker's or award body's own page, **M** = measured here. Anything else is marked UNVERIFIED.

**Limits.** The shared web-search allowance ran dry after eleven searches (fifteen in all by the end), so I walked the circuits by direct address. Not seen: the yearly winners of The FWA and CSS Design Awards, Active Theory (blank in headless Chrome), The HTML Review (server error), Rafaël Rozendaal's index. The Lovie page showed no website winners.

## 1. The finding

The strongest work of 2022 to 2026 does not put 3D beside a page. It replaces the page with one small, complete world, entered through one object and worked by one verb. The content is furniture in that world: a specimen in ice, a letter to deliver, a place on an island.

Our seed has a problem the brief does not name. Its obvious form (a flat dish, click to drop food, watch a simulated slime mold join the dots, Tokyo as a preset) was published at least twice in 2026 as demos made with AI coding tools, one with a copy-and-paste prompt. Section 6 shows what they leave undone. That gap is the opportunity.

## 2. What the circuit rewards

| Year | Awwwards Site of the Year | Awwwards Developer Site of the Year |
|---|---|---|
| 2022 | KPR | Persepolis Reimagined (Media.Monks for Getty) |
| 2023 | Lusion v3 | Lusion v3 |
| 2024 | Igloo Inc (abeto with Bureaux) | Igloo Inc |
| 2025 | Lando Norris (OFF+BRAND) | Messenger (abeto) |

All R, from the Awwwards hall of fame. Lusion says its site also took the yearly prize at The FWA and CSSDA (R). Igloo Inc also won the 2026 Webby for Best Visual Design, Aesthetic (R).

- **The developer prize goes to worlds:** a reconstructed city you approach, a studio's physics toys, objects frozen in ice, a planet you can walk round. Three of the four come from two small studios (R).
- **The 2025 split is the lesson.** Site of the Year is a racing driver's portrait among blob shapes, with a store button and a menu (S). Its makers say the hero has been widely copied since (R). The developer prize went to a fifteen-minute walk around a tiny planet.
- **Content is a tenth of the score.** Awwwards weights design 40%, usability 30%, creativity 20%, content 10% (R). The owner's complaint about round 1, no revelation, fits most winners too.
- **The drift is from pages to places and games.** On The FWA's front page for 9 to 15 December 2026 (S), two of six winners are tagged as games and one is a portfolio built as a moonlit manor that visitors walk through.
- Hoverstat.es (S) describes every site by its one navigation idea, a dial or a rosette of type. Siteinspire (S) stays editorial and flat.

## 3. Twelve examples

| Piece | First 30 seconds | The one mechanic | Where the content lives | Sound, type, craft |
|---|---|---|---|---|
| **Igloo Inc**, abeto, 2024 | S: an igloo alone on a snowfield, no words. Its blocks lift apart and glow. A few lines of small mono text sit in the corners. | Scroll moves the camera through three chambers: the igloo, a hall of ice blocks, a particle figure. | Each portfolio company is an object frozen in its own ice block, labelled like a specimen: catalogue number, leader line, readouts. The contact links are a particle figure that re-forms per link. | R: ice grown by a crystal-growth routine, so no two blocks match. Volumes from VDB through their own exporter. All interface drawn in WebGL; text scrambles by shifting an SDF texture. Sound tied to particle motion. S: two marks of chrome, wordmark and sound. |
| **Messenger**, abeto, 2025 | S: the whole world at once, a tiny planet turning in teal space with the title on it and one button. Then one line of first-person speech. | Walk round a planet small enough to circle. Deliver letters. | R: about seven districts. Other visitors share the planet, ten to a room, and can only signal with emotes. | R: score written alongside the game; a soundscape per district; a guitarist gets louder as you near, so the ear leads. One 16×16 texture holds every colour. Assets freed fast because iPhone Safari kills heavy pages. |
| **Bruno Simon's portfolio**, 2025 to 2026 | S: a lit disc in a dark void holding a car, a tree, a bench and a hand-lettered prompt. It opens onto an island. His name lies on the ground in 3D letters. | Drive. | R: the world replaces the page. Visitors leave small flames with a short message, 30 alive at once, machine-moderated. A shared counter, a lap board reset daily, and the same weather, hour and season for everyone. | R: three.js shading language on WebGPU with a WebGL fallback. About 78,400 one-triangle grass blades in one geometry. Spatial object sounds; one click sound, repitched. |
| **Why Zero**, Sindhur Dutta and Zero, 2026 | S: green ice, a 3D hand, and a three-word instruction to draw a zero. | The visitor's own gesture is the key. The hand performs the idea before a word is read. | UNVERIFIED past the gate. | R: three.js, GSAP, Blender. Site of the Month, September 2026. |
| **Emotion Agency**, 2026 | S: a pale gate with a wordmark, two lines of mono and two buttons, with and without audio. R: then a white ring opens and the camera moves in. | One canvas. Every address is a place in the scene or a flight between places. | R: about is a building in the landscape, contact a tree on a hill, projects a ring of 48 screens. Real text stays in the DOM. | R: 78,400 particles in 280×280 textures, physics at a fixed 60 Hz. A governor drops pixel ratio to 1.5, then multisampling. Precompiling shaders cut one stall from 1,555 ms to 1.5 ms. Leaving a place slows its music like a tape under a closing filter. |
| **Persepolis Reimagined**, Media.Monks for Getty, 2022 | S: the city small on the horizon at dusk across a field. A title, one round button, settings and sound. | R: scroll flies a fixed camera path to the gate. | R: the place is the content, checked with curators. | R: night turns to day as fog recedes. Rendered video hands over to WebGL through a chroma-key shader. Lightmaps, instancing, levels of detail. Score on period instruments. |
| **Tracing Art**, Resn for Getty, 2025 | S: a white field of scattered paintings, one sentence and one year at a time. | Follow one object through its owners. | S: the sentence sits beside the work it is about and says what the record does not know: a buyer's name is unknown. | S: a serif sentence, a year marker, no decoration. |
| **What the Rain Saw**, Canberk Polat, 2026 | S: a painted night street, a red umbrella, rain hanging in the air, one small italic line, no chrome. (The frame then froze in my capture.) | Scroll moves the camera between the drops. | R: strangers' lives, seen in windows. | R: a painterly filter held steady by taking 85% of each pixel from the last frame. 40,000 instanced drops in one draw call, 12,000 on phones. First version: 14 fps on integrated Intel at 720p; capping the filter radius cut 54 ms to 29 ms. Quality tiers only step down. |
| **River Runner**, Sam Learner, global version 2022 | S: a map; I clicked once in Illinois. | One click, one true path: the camera flies low along the real route of a raindrop to the sea. | S: a small panel names each stream with its length. Mine: the Sny, 75 km; the Mississippi, 1,977 km; total 2,063 km. | R: federal hydrography data. S: default type. The truth does the work. |
| **36 Points**, Sage Jenson, 2019 to 2022 | S: grey ribbed veins fill the screen edge to edge at 60 fps. A small credit box. | Letter and digit keys jump between 36 parameter sets; the tissue re-forms. | Nowhere. No scale, no place, no words. | R: Jenson's 2019 notes report 5 to 10 million particles in real time on a GTX 1070. This all-over texture is how Physarum usually looks on screen. |
| **Growing Neural Cellular Automata**, Mordvintsev and colleagues, Distill, 2020 | S: a lizard grown from one cell, a pause button, a step counter. | Click erases part of it and it grows back. Double-click plants a seed. | R: the article below explains the rule: 16 values per cell, about 8,000 learned parameters, no central control. | R: reimplemented in GLSL with 8-bit weights. The visitor wounds it and it heals. |
| **acko.net**, Steven Wittens | S: coloured 3D ribbons, no text. | Anamorphosis: as the camera moves, the ribbons resolve into the site's name from the one viewpoint where it reads. | S: the author's line, then essays. | S: a mathematician's site that opens on pure form. |

**Pacing.** Igloo's chambers pass in under a minute of steady scrolling (S); Messenger takes fifteen minutes (R). Each opens on one thing and waits.

## 4. Portfolios that broke the format

**World-builders (R).** Martin Laxenaire (2025) made his a puzzle: each scene unlocks the next, it can be skipped, and in one scene sphere size is invoice amount. Brice Deguigne (2026) makes every project 120,000 points sampled from a shape and picks one of four quality levels from the GPU's name. Houmahani Kane (2026) uses one sphere, and every project is that sphere reshaped; a plain directory serves people in a hurry. Daiki Fujita (2026) gives one site two readings, a calm page and a game; the cursor thins the page to show the dream beneath, and every sound is synthesised.

**Scientists and engineers (S).** Bartosz Ciechanowski writes essays in plain words with a live, draggable 3D model every few paragraphs; the Moon piece opens at the visitor's own date and hour. David Li shows a bare grid of interactive pieces and no biography; Flow gives a particle body a ground shadow in a white void and offers 66 thousand to 2 million particles. Andrej Karpathy: a photo, one line, then a dated timeline in first-person entries of one or two sentences. Bret Victor: four first-person sentences, then every work as a dated ledger running back two decades.

**Cartographers and planners.** One search found no personal site by a cartographer or planner that leaves the page format. Nearest: Mini Tokyo 3D (S), a live 3D Tokyo of trains from open transit data, 39 frames a second here behind a dozen buttons. The field is open.

## 5. The strange web: mechanisms

- **The site states its own condition.** Solar Protocol (S, R) is served from whichever solar-powered server has most sun, and tells you which one, its battery level and its weather. Its makers call it "A naturally intelligent network."
- **One living object, almost no interface.** earth.nullschool.net (S): the planet's wind; the only control is one word.
- **Feel a number by labour.** If the Moon Were Only 1 Pixel (S): black emptiness, a ruler, a counter in kilometres.
- **The infrastructure looks back.** Traffic Cam Photobooth (S; Webby, Weird, 2025): selfies through public traffic cameras, on a plain page that speaks to the visitor about the device they are using. Pointer Pointer (S, loading state only) finds your pointer and answers it.
- **Shared marks.** One Million Checkboxes (R): one grid everyone edits, built in two days. It needs a server. We have none.
- **A site as a living thing.** Laurel Schwulst's 2018 essay (R): a site can be a room, a shelf, a plant, a garden, a puddle.
- **A warning.** Human Terrain (S) shows population as 3D spikes, then lays a headline and a button over it: the banned layout.

## 6. Our seed already exists on the web, flat

- **The Railway** (R; Artificial Noodles for Sidechain Interactive, 16 April 2026; the post says AI-generated). Cream paper; click to place up to 32 crumbs; tendrils grow between them; right-click removes one. One million agents in a 1024×1024 RGBA32F texture (256 thousand on phones), a one-channel R16F trail at 55% of screen resolution, 3×3 blur, decay 0.945, deposit 0.006 by additive points, food weighted seven times trail.
- **A Tokyo-subway demo** (S, R; Kody Wildfeuer, 2026): gold glow on black, a slider panel, a frame counter, 100 thousand agents by transform feedback, published with a copyable prompt. In my 40-second capture the agents sat in glowing blobs on the food and no network joined them.
- **Interactive Physarum**, Etienne Jacob (R): 5.8 million particles on a 1280×736 map at 60 frames a second on an RTX 2060, with compute shaders. A pen blends two parameter sets around the cursor, so the hand changes the organism's physiology locally.
- **Polyphorm** (R): the same idea as science, a 3D Physarum model fitted to 37,600 galaxies to trace the cosmic web. For strand 4.
- My one search found no slime-mold site among award winners.

None of these compares the grown network with a real one by any number, uses a real region's data, has depth, or carries a person's work.

## 7. Clichés of 2026

1. Dark ground, teal or gold glow, tiny mono labels, ticks, mist: CSSDA's pick on 20 December 2026 (S), the Tokyo demo (S), our round 1.
2. Works as image planes on a 3D curve: a ring of 48 screens, a helix, a barrel, a carousel, thumbnails tilted on a floor grid (Codrops titles, October to December 2026, R; Awwwards picks and Olafur Eliasson's archive, S).
3. Particles that morph into a shape per item (Igloo's links, Deguigne's projects).
4. Orbs, iridescent rings, glass avatars, particle galaxies (Godly S).
5. A splash gate with two buttons, with and without audio (Unseen S; Emotion, DKTON R).
6. A camera on a scroll rail used as a slideshow. As a procession it still works (Persepolis).
7. Text that scrambles into place (Igloo, Emotion).
8. A signature hero effect, soon copied everywhere (Lando Norris, R).
9. A slider panel and a frame counter beside a simulation (the Tokyo demo, David Li). It reads as a tech demo.

## 8. Techniques for our seed, with measured cost

Measured at 1440×900, pixel ratio 1, headless Chrome, ANGLE on Direct3D 11. Milliseconds per pass; a frame at 60 a second has 16.7. Wall clock and GPU timer queries mostly agreed within a few per cent.

| Technique, as built with our vendored three.js r170 or raw WebGL2 | RTX 4060 Laptop | Intel UHD, same laptop |
|---|---|---|
| Agent step: three sensor taps, turn, move, additive point deposit, 3×3 diffuse, decay. Raw WebGL2, RGBA32F state ping-pong, half-float trail. 262,144 agents, 1024² trail | 0.31 | 1.8 |
| Same, 1,048,576 agents | 1.1 | 6.0 (5.0 with a one-channel trail) |
| Same, 4,194,304 agents, 2048² trail | 3.7 | context lost |
| Same model by transform feedback (state needs no float target) | about 1.5 times slower | 1.2 to 1.3 times slower |
| Relief shading from the trail's gradient, 5 taps | 0.03 | 0.27 |
| Heightfield ray march, 64 steps, no early exit | 0.86; half size 0.39 | 12.7; one-channel trail 5.4, half size 2.6 |
| 3D-texture march (128³), 64 steps | 0.77; half size 0.20 | 6.5; half size 1.9 |
| One `InstancedMesh`: 25,976 eight-sided tubes (the order of our network), 415,616 triangles, lit, one draw call | 0.14 | 1.35 |
| Same, rewriting every instance matrix each frame | 0.75 | 2.3 |
| `EffectComposer`: render plus `OutputPass` | 0.18 | 1.7 |
| Adding `UnrealBloomPass` (half-size bright pass, five levels) | +0.10 | +1.7 |

With the GPU disabled, Chrome still offered WebGL2 on a software renderer, and the 262,144-agent step took 94 ms (M).

**The vendored build (checked in `vendor/three`).** Revision 170, WebGL only: no WebGPU renderer, no transform-feedback call. Add-ons present: `OrbitControls`, `SimplexNoise`, the post-processing passes and shaders. Absent: `GPUComputationRenderer`, fat lines, a CSS label renderer, text. So the simulation is hand-written: raw WebGL2 on three's context followed by `renderer.resetState()` (R), or two `WebGLRenderTarget`s. `compileAsync` and rendering into layers of a 3D texture exist.

**Pitfalls, each checked.**

1. **Blending into 32-bit float targets fails on many iPhones.** That extension is supported on 94% of devices overall and 56% on iOS; half-float blending is always allowed (R). Keep the trail in R16F.
2. **Half-float has ten bits of mantissa.** Between 4 and 8 the smallest step is about 0.004 (arithmetic), so a deposit of 0.006 barely registers. Keep trail values low.
3. **Use one channel.** RGBA16F to R16F cut the 64-step march on the Intel chip from 12.7 to 5.4 ms (M).
4. **Half size bought only twice the speed** on trail lookups, not four times (M).
5. **Lines are one pixel.** This machine reports a line-width range of 1 to 1 (M), as three's manual warns (R). Draw roads as instanced tubes or quads.
6. **`powerPreference` chose nothing here.** Chrome's launch flags decided the adapter (M). Measure; do not assume.
7. **The shoot tool's `--no-gpu` still used the RTX.** Software rendering came only with `--disable-gpu`. A context asked for with `failIfMajorPerformanceCaveat: true` came back null there and worked on both real GPUs (M). That is the gate to the still path.
8. **The tool shoots at pixel ratio 1.** This machine reports displays of 2560×1440 and 2560×1600, so real pixel counts are two to three times the test.
9. **Never read the trail back each frame.** `readPixels` and `getError` stall the page (R).
10. **Network formation is the real risk.** With common parameters (22.5° sensors, 45° turns, 9-pixel reach) and no food, my run thinned to a few strands (M). With strong food, the Tokyo demo trapped its agents (S).
11. **Quality steps down only**, judged over a couple of seconds (Polat, Deguigne R; drei's monitor averages ten 250 ms windows, R).

**Other techniques.** Organic joins: the quadratic smooth minimum blends distance fields like clay (Quilez, R); by my estimate it suits dozens of primitives, not 26 thousand links. Fog and light shafts: march from the depth buffer with blue-noise jitter; 50 steps can replace 250 (Heckel, R). The vendored `TAARenderPass` accumulates jittered frames when nothing moves: a free high-quality still.

## 9. What this means for our option

1. **Kill the dish.** A visitor placing flakes on a flat plate is a 2026 commodity (section 6). Keep the organism. Change what it eats and what it is measured against: food from the region's own data (strand 5 lists what exists; it is a proxy and must be called one), and a live score against the real road network.
2. **Open on one living object in a void, with no words and no navigation** (Igloo, earth, acko, Messenger, Bruno). The organism is already alive on the ground of the region. Chrome budget: the name, one line, a sound mark, a plain-page mark.
3. **Commit to one verb and teach it with one short imperative** (Why Zero, River Runner). By precedent the best are *feed* (hold to lay food: one act, one true consequence) and *cut* (drag across a vein and it reroutes, as Distill's lizard regrows). Cutting is a planner's question, what if this road closes, and no Physarum page has it.
4. **Make the works specimens the organism must reach** (Igloo, Bruno). Each of the six works is a body at its true coordinates. When a vein arrives, a catalogue-style label opens on a leader line with that work's real figures. The 26 studies are small flakes across eight counties. The three tools are organs with their films inside.
5. **Stage the revelation as a camera move, not a caption** (acko). The camera settles to the one view where the real network lies over the grown one. Agreement and disagreement show at once, with one number.
6. **One sentence at a time, beside the thing it is about, and say what is not known** (Tracing Art, Solar Protocol, Karpathy, Victor). The model's limits belong in the world, not in a footer.
7. **Never the same twice, without a server.** Seed growth from the visitor's own date and hour (Ciechanowski, Bruno's shared weather). Keep each visit's feeding and cuts in `localStorage` and show them as scars next time. Say plainly that marks are local.
8. **Two readings of one truth** (Fujita, Kane, The Fallen). Offer the experience or the plain page at the threshold, with keyboard focus on the silent option (Polat's Chasing the Moment). Keep a plain index of every work one key away.
9. **Real text in the DOM over the canvas** (Emotion, Kane), placed by projecting 3D anchors. It stays selectable, readable to screen readers and easy to hold at AA contrast.
10. **Sound as data** (DKTON, Fujita, abeto): synthesised, off until chosen, one master, one analyser. Growth fronts as filtered noise, a junction closing as a tick, total flow as a drone, louder near a work so the ear leads.
11. **Engine.** Simulate in 2D, render in 3D. Raw WebGL2 on three's context: fragment ping-pong, RGBA32F state, R16F trail at 1024², additive points; transform feedback as the fallback. Tiers from section 8: weak, 65 to 262 thousand agents, relief shading, no march; middle, 262 thousand to 1 million with bloom and a capped pixel count; strong, 1 to 4 million on a 2048² trail with a 64-step march.
12. **Roads in one draw call.** The network (25,976 links, packed as polylines of about 38 thousand vertices, per strand 5) as instanced tube segments with per-instance attributes (arrival, flow, agreement) animated in the vertex shader. Never rewrite matrices.
13. **Rails.** The performance-caveat gate; context-loss handling (the 4-million test killed the Intel context); downward-only tiers; a cap on drawing-buffer pixels; tests at `--scale 1.5` and on the Intel chip (`SHOOT_FLAGS="--force_low_power_gpu" node _scratch/research-1/shoot-flags.mjs …`).
14. **Look.** Neither gold on black nor sepia on cream: the flat demos own both. No ticks, no panel, no frame counter. Give the organism a body: thickness from flow, relief light, a cast shadow. Material and light are the free ground.
15. **Build the organism first, on the real data, with a debug view.** Formation is the schedule risk; rendering is cheap.

## Sources

All read or captured on 2026-12-20.

**Awards and galleries**
- Awwwards, winners of 2025: https://www.awwwards.com/annual-awards/winners
- Awwwards, hall of fame: https://www.awwwards.com/annual-awards/hall-of-fame/2022 (also /2023, /2024)
- Awwwards, Sites of the Month and of the Day: https://www.awwwards.com/websites/sites_of_the_month/, https://www.awwwards.com/websites/sites_of_the_day/
- Awwwards, Why Zero and Tracing Art: https://www.awwwards.com/sites/why-zero, https://www.awwwards.com/sites/tracing-art
- Webby winners, Best Visual Design (Aesthetic) and Weird: https://winners.webbyawards.com/winners/websites-and-mobile-sites/features-design/best-visual-design-aesthetic, https://winners.webbyawards.com/winners/websites-and-mobile-sites/general-desktop-mobile-sites/weird
- Lovie winners 2026: https://winners.lovieawards.com/
- The FWA, CSS Design Awards, Godly, Hoverstat.es, Siteinspire (front pages captured): https://thefwa.com/, https://www.cssdesignawards.com/, https://godly.website/, https://www.hoverstat.es/, https://www.siteinspire.com/
- Codrops case-study index: https://tympanus.net/codrops/tag/case-study/

**Makers' write-ups**
- abeto, Igloo Inc case study: https://www.awwwards.com/igloo-inc-case-study.html
- abeto, Messenger: https://www.awwwards.com/messenger.html
- Bruno Simon, case study: https://www.awwwards.com/brunos-portfolio-case-study.html
- Media.Monks, Persepolis Reimagined: https://www.awwwards.com/case-study-getty-persepolis-reimagined.html
- Lusion, studio spotlight: https://tympanus.net/codrops/2026/04/13/lusion-where-digital-craft-meets-ambitious-experimentation/
- OFF+BRAND story: https://tympanus.net/codrops/2026/08/17/creativity-at-enterprise-scale-without-compromise-the-offbrand-story/
- Emotion Agency: https://tympanus.net/codrops/2026/12/18/emotion-agency/
- Canberk Polat, What the Rain Saw and Chasing the Moment: https://tympanus.net/codrops/2026/12/02/what-the-rain-saw/, https://tympanus.net/codrops/2026/10/12/chasing-the-moment/
- DKTON: https://tympanus.net/codrops/2026/11/12/dkton/
- Houmahani Kane: https://tympanus.net/codrops/2026/11/26/houmahani-kane-portfolio/
- Daiki Fujita: https://tympanus.net/codrops/2026/12/09/daiki-fujita-portfolio-2026/
- Brice Deguigne: https://tympanus.net/codrops/2026/11/25/brice-deguigne-3d-portfolio/
- Martin Laxenaire: https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/

**Sites captured**
- https://www.igloo.inc/, https://messenger.abeto.co/, https://bruno-simon.com/, https://lusion.co/, https://landonorris.com/, https://why.zero.university/, https://emotion-agency.com/, https://whattherainsaw.byholm.co/, https://persepolis.getty.edu/, https://www.getty.edu/tracingart/, https://unseen.co/
- https://www.sagejenson.com/36points/, https://distill.pub/2020/growing-ca/, https://acko.net/, https://river-runner.samlearner.com/, https://earth.nullschool.net/, https://minitokyo3d.com/, https://solarprotocol.net/
- https://ciechanow.ski/, https://david.li/, https://karpathy.ai/, https://worrydream.com/, https://olafureliasson.net/uncertain
- https://joshworth.com/dev/pixelspace/pixelspace_solarsystem.html, http://www.fallen.io/ww2/, https://pudding.cool/2018/10/city_3d/, https://trafficcamphotobooth.com/, https://pointerpointer.com/
- https://kody-w.github.io/learnwithkody/demos/20-slime-mold.html

**The seed on the web**
- Artificial Noodles, The Railway: https://www-artificialnoodles-com.pages.dev/blog/the-railway
- Kody Wildfeuer, The Slime Mold: https://kody-w.github.io/learnwithkody/examples/slime-mold/
- Sage Jenson, physarum: https://cargocollective.com/sagejenson/physarum
- Etienne Jacob, explanation: https://bleuje.com/physarum-explanation/
- Polyphorm: https://github.com/CreativeCodingLab/Polyphorm

**Technique**
- three.js r170 manual, WebGLRenderer (also InstancedMesh, LineBasicMaterial): https://raw.githubusercontent.com/mrdoob/three.js/r170/docs/api/en/renderers/WebGLRenderer.html
- The vendored build: `vendor/three/build/three.module.js`, `vendor/three/examples/jsm/`
- MDN, WebGL best practices: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
- Khronos, EXT_float_blend: https://registry.khronos.org/webgl/extensions/EXT_float_blend/
- Web3D Survey, EXT_float_blend: https://web3dsurvey.com/webgl2/extensions/EXT_float_blend
- Maxime Heckel, volumetric lighting: https://blog.maximeheckel.com/posts/shaping-light-volumetric-lighting-with-post-processing-and-raymarching/
- Inigo Quilez, smooth minimum: https://iquilezles.org/articles/smin/
- drei, PerformanceMonitor: https://drei.docs.pmnd.rs/performances/performance-monitor

**Other**
- River Runner repository: https://github.com/sdl60660/river-runner
- Mini Tokyo 3D repository: https://github.com/nagix/mini-tokyo-3d
- Laurel Schwulst, essay: https://thecreativeindependent.com/essays/laurel-schwulst-my-website-is-a-shifting-house-next-to-a-river-of-knowledge-what-could-yours-be/
- Nolen Royalty, One Million Checkboxes: https://eieio.games/blog/one-million-checkboxes/
- My measurements: `_scratch/research-1/bench.html`, with `bench-hp.json`, `bench-lp2.json`, `bench-lp-r16.json`, `bench-sw2.json`
