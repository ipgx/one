# Scout note: studios

Ground: the studios and individuals who make the strongest real-time 3D on the web, and their best single pieces.
Looked at 26 pieces with my own captures (`node ../tools/shoot.mjs`, 1440×900, laptop RTX 4060, about 60 fps on every piece), plus frames other scouts had already saved for studio-made pieces. Sources: the Awwwards annual winners (2024: Igloo Inc site and developer site of the year, Immersive Garden studio of the year; 2025: Lando Norris site of the year, Messenger developer site of the year, Immersive Garden agency of the year), the three.js forum Showcase (top of the year), Codrops case studies, makers' interviews.

**What this ground found.** The award circuit credits agencies, but the work that makes a person speak comes from individuals and two-person teams. The agencies' own sites are logo theatre. Three mechanisms carry the awe here:
1. **A whole world, small or endless, that the visitor is inside**: a planet you can walk around and come back to, a field with no edge.
2. **One small act by the visitor, answered by a hidden rule**: a click becomes a staircase, a balcony, a house on stilts.
3. **Truth you can see, including where it runs out**: photographs that become a place and fray where no camera looked, light that is computed and visibly converges, a city built from volunteers' data.

Order below is by awe score.

---

## Kept

### 1. Messenger
- **Maker, year, address:** abeto (Vicente Lucendo and Michael Sungaila), 2025. Awwwards developer site of the year 2025. https://messenger.abeto.co/
- **First 30 seconds:** A white page with a drawn envelope. Then a tiny round planet turns on a teal sea, crowded with houses, a harbour and a factory, under a block-letter title and a yellow BEGIN. You wake as a courier on a dock ("I slept in… better start today's deliveries") and run up a street that curves away over the horizon. Another real visitor, also a courier, runs past.
- **Mechanism of the awe:** You are present with strangers in a world small enough to understand whole. Walk straight and you come back to where you started, because there are no invisible walls. Other players are quiet figures who can talk only in emoji. The makers capped each world at ten players to keep it calm; Lucendo describes the mood he wanted as "between strangeness and calm" (Commarts). Players help each other find delivery addresses, and no tutorial tells them to.
- **What a portfolio about how people move can learn:** Make the world closed and walkable, so that a visitor can learn its whole size by going around it. Let errands be the reason to move. Let other people's movement be felt and not explained.
- **Frames:** `studios-messenger-14s.png` (best: the whole planet), `studios-messenger-b-52s.png` (inside: running past a sign toward the works)
- **Awe: 8**

### 2. Townscaper (free web demo)
- **Maker, year, address:** Oskar Stålberg, game 2020–21, web demo December 2021 (Unity WebGL). http://oskarstalberg.com/Townscaper/
- **First 30 seconds:** A teal sea and one small red house on a rock. You click the water and a block appears. Click again and the blocks rearrange themselves into stairs, stilts, balconies, a roof terrace and a little garden, with gulls overhead. After about twenty clicks I had a red house cluster on stilts that I did not design and could not have drawn.
- **Mechanism of the awe:** The visitor's hand matters, and an unseen rule answers it. A constraint solver (wave function collapse on an irregular grid) settles every click into architecture that fits its neighbours. The visitor makes the choices and the rule makes the order. No two towns are alike. Stålberg calls it more a toy than a game (Game Developer interview).
- **What a portfolio about how people move can learn:** Let one small act by the visitor (a home placed, a trip made) be resolved at once by the real rule that governs the system, and let the visitor watch the whole settle around it. The rule is the content.
- **Frames:** `studios-townscaper-b-62s.png` (best: after about twenty clicks), `studios-townscaper-25s.png` (the seed house before any click)
- **Awe: 8**

### 3. False Earth
- **Maker, year, address:** Ming Jyun Hung, 2026 (Codrops case study, April 2026). WebGPU; no WebGL2 fallback is mentioned. https://false-earth.mingjyunhung.com/
- **First 30 seconds:** A black screen with two short paragraphs about a surface that "extends in every direction" and a horizon that never comes closer, then a "calibrating" bar and START. Then an astronaut stands alone in an endless field of blue-grey grass under stars. You walk (WASD). A beam falls from the sky, and luminous cyan roses bloom around you and wither within seconds.
- **Mechanism of the awe:** Solitude, scale and time. The field never ends: it is rebuilt around the walker, and each blade is the same blade wherever you come back to it. Events from above leave marks on the ground and then fade. The only sound is footsteps that follow the walk (case study). The world records that someone passed.
- **What a portfolio about how people move can learn:** Every step leaves a trace that lasts a while and then fades. Movement writes on the ground, as desire paths do. Few words, one figure, a vast surface.
- **Frames:** `studios-falseearth-c-64s.png` (best: roses blooming around the astronaut), `studios-falseearth-c-50s.png` (alone in the field)
- **Awe: 7**

### 4. WebGL 3D Gaussian Splat Viewer
- **Maker, year, address:** Kevin Kwok (antimatter15), 2023, WebGL, open source. It renders the 2023 Gaussian splatting method of Kerbl et al. https://antimatter15.com/splat/
- **First 30 seconds:** No intro. A real, weathered Western Pacific 713 locomotive stands in a rail yard, as a photograph you are inside. The camera drifts around its front at 60 fps. Railings, number plates and rust are photographic, and where the capture had no photos the edges smear into brushstrokes.
- **Mechanism of the awe:** A true thing made physical. Photographs become a space with depth, and the moment the camera moves the brain stops reading it as a picture. Where the evidence runs out the image frays, so the limits of the data can be seen.
- **What a portfolio about how people move can learn:** Show the real place, captured and not drawn. Let the uncertain parts look uncertain. Honest edges earn trust.
- **Frames:** `studios-splat-8s.png` (best: the whole locomotive in the yard), `studios-splat-20s.png` (close on the front, edges fraying)
- **Awe: 7**

### 5. Bruno Simon's portfolio (2025 rebuild)
- **Maker, year, address:** Bruno Simon, 2025. three.js with its shading language (TSL). It switches to WebGPU when the browser supports it (Awwwards case study), so other browsers get a WebGL path. https://bruno-simon.com/
- **First 30 seconds:** A glowing ring on a dark grid. A small round platform rises with a red off-road truck, a lamp and blossoming trees, and a hand-written "click to start". Then you are driving through a park, smashing blocks, splashing through a river among autumn trees. "Server connected" appears, and there are achievements to earn.
- **Mechanism of the awe:** The visitor's hand, and the work as a place. The CV is a landscape you drive to, with real physics behind every crash. There is also a quieter mechanism: weather, seasons and day and night are shared, so every visitor sees the same rain or snow at the same moment (Awwwards case study). There are short public messages, a shared counter and a daily lap leaderboard. Strangers share one sky without meeting.
- **What a portfolio about how people move can learn:** Put the works where you arrive by moving. Run one clock for everyone, so that a visitor feels the world going on without them.
- **Frames:** `studios-bruno-b-26s.png` (best: in the river among autumn trees), `studios-bruno-14s.png` (the start platform)
- **Awe: 7**

### 6. Streets GL
- **Maker, year, address:** StrandedKitty, announced May 2023, open source (MIT), WebGL2. Built as an open alternative to F4 Map and OSM Buildings. https://streets.gl/
- **First 30 seconds:** A plain loading bar that names each model it fetches. Then midtown Manhattan from above in morning light: every building, park path and label from OpenStreetMap, with Central Park beside the towers. A "Time of day" switch (dynamic, morning, noon, evening) and "Search any place" sit at the edges.
- **Mechanism of the awe:** Scale and truth. The whole mapped planet is generated live in the browser from volunteers' data, under a computed atmosphere and sun. Typing any town in the world takes you there. Its weaknesses: the screen says the data was last updated on 24 September 2023, and the grey boxes read as "a map".
- **What a portfolio about how people move can learn:** The real network, from real data, at true scale, can carry a world by itself. Light and time of day turn a dataset into a place. State the date of the data.
- **Frames:** `studios-streets2-30s.png` (best: Manhattan in morning light)
- **Awe: 6**

### 7. Igloo Inc
- **Maker, year, address:** abeto with Bureaux, 2024. Awwwards site and developer site of the year 2024. https://www.igloo.inc/
- **First 30 seconds:** An igloo on a snow-covered mountain in a slow blizzard, wrapped in thin constellation lines. Its blocks lift apart along glowing, numbered seams. Scrolling dives the camera into ice and fog toward a single crystal.
- **Mechanism of the awe:** Material and light: cold, weight and translucency that feel real. Each project is shown as an object frozen in ice, with crystal growth generated per object (abeto, Awwwards case study). Particle links that swirl into shapes are synced to sound. It is high craft, but it is a corporate landing page and asks nothing of the visitor beyond scrolling.
- **What a portfolio about how people move can learn:** Give each work a body made of the same material as the world, grown by a rule so that no two are alike. Content becomes matter.
- **Frames:** `studios-igloo-14s.png` (best: blocks lifting on glowing seams), `studios-igloo-6s.png` (the igloo inside its lines)
- **Awe: 6**

### 8. noclip.website
- **Maker, year, address:** Jasper St. Pierre and contributors, 2018 to now, open source. A browser museum of video game levels. https://noclip.website/#zww/sea
- **First 30 seconds:** Outset Island from *The Wind Waker* simply appears in a browser tab: cliffs, huts, a pier and a gull. In 15 seconds the light moves from day to a gold sunset. There are no walls and no gravity, and you can fly anywhere.
- **Mechanism of the awe:** Memory and freedom. You return to a place you know, unguarded, and watch time pass over it. It holds levels from dozens of games.
- **What a portfolio about how people move can learn:** Let a visitor watch the same place change under passing time (morning, noon, night) without moving the camera. Free movement through a real place is a gift in itself.
- **Frames:** `studios-noclip-15s.png` (best: day), `studios-noclip-30s.png` (the same view at sunset)
- **Awe: 6**

### 9. Splash (with WebGPU-Ocean and WaterBall)
- **Maker, year, address:** matsuoka-601, 2025 (Codrops case study February 2025). WebGPU only, with an MLS-MPM fluid solver and screen-space fluid rendering. https://splash-fluid.netlify.app/ (also https://webgpu-ocean.netlify.app/, https://waterball.netlify.app/)
- **First 30 seconds:** A slab of water, 70,000 particles, sloshes in an invisible box under a photographed beach sky, refracting the floor grid. Dragging turns the camera. A slider squeezes the box and the water surges and settles.
- **Mechanism of the awe:** Truth in your hand. It is real continuum physics, not an animation, and a specialist sees the incompressible surge and the settling. The presentation is a debug page, so a non-specialist sees blue jelly.
- **What a portfolio about how people move can learn:** Let the visitor disturb a real system and watch it find equilibrium again, as traffic does after an incident. Show the particle count.
- **Frames:** `studios-splash-8s.png` (best)
- **Awe: 5**

### 10. three-gpu-pathtracer
- **Maker, year, address:** Garrett Johnson, 2022 to now, WebGL2, open source. Model: NASA/JPL Perseverance rover. https://gkjohnson.github.io/three-gpu-pathtracer/index.html
- **First 30 seconds:** The rover appears as speckled noise ("2.47 samples"). Over about 20 seconds the noise resolves into a clean, softly lit photograph ("16 samples"). A developer panel sits on the right.
- **Mechanism of the awe:** Time and light. The picture becomes true the longer you look, and the counter says how true it is. It is quiet, and it is honest.
- **What a portfolio about how people move can learn:** Converge in front of the visitor, as an assignment model iterates toward equilibrium, and show the iteration count. Waiting is rewarded with accuracy.
- **Frames:** `studios-pathtracer2-6s.png` (best: the noise, beside the second frame), `studios-pathtracer2-24s.png` (converged)
- **Awe: 5**

---

## Rejected (one line each)

- **Lando Norris** (OFF+BRAND, Awwwards site of the year 2025, landonorris.com): a portrait photo with a 3D helmet ribbon sweeping across the face. Brand theatre that asks nothing of the visitor. This year's top prize is gloss.
- **Lusion's own site** (lusion.co): glossy toy shapes tumbling in a rounded frame under a headline. A showreel.
- **Oryzo** (Lusion, oryzo.ai): a beautifully lit parody product page for a cork coaster. Witty about gloss, but still gloss.
- **Choo-Choo World** (Lusion, 2022, choochooworld.com): a toy train set with tutorial cards. Cute, with trains and nothing true at stake.
- **Active Theory's own site** (activetheory.net): a chrome logo in a particle swirl, "scroll down", a menu pill. Logo theatre.
- **Immersive Garden's own site** (immersive-g.com; agency of the year 2025): paper-relief transitions behind a project list. Elegant and empty.
- **Unseen Studio** (unseen.co): pastel arches over still water with "Creating the unexpected" and a menu bar. The round-1 skeleton in pastel.
- **Basement Studio** (basement.studio): a 3D model of their office under a menu bar. A showroom.
- **Coastal World** (coastalworld.com): a cartoon island world behind a login. A game lobby.
- **Terrain Rider** (theshanergy, 2026, terrainrider.com): real Whistler terrain and real trails, ridden with physics and other players. On screen it is a generic bike game, and the real place is not felt.
- **AFK City** (2026, afkcity.com): a mobile-game menu over a skyline of famous towers. A city-builder cliché.
- **Hard Road** (2026, hardroad.xyz): a game launcher with marketing cards, still generating terrain after 36 seconds.
- **Roadarium** (2026, app.roadarium.com): a learner-driver app with a city picker and a feature list. I did not get past the picker in two tries.
- **WebGPU-Ocean and WaterBall** (matsuoka-601, 2025): the same solver as Splash with a plainer presentation. Folded into Splash.
- **Slow Roads** (anslo, slowroads.io): **could not view**. Both frames of the earlier run show only a Cloudflare human-verification page. I clicked nothing, because bot checks are not to be bypassed.

## Seen in other grounds' frames (not re-captured)

- **Mini Tokyo 3D** (Akihiko Kusanagi; `science-minitokyo3d-22s.png`): every Tokyo train moving live on its timetable in 3D. It is real-time 3D by one person and probably the most relevant single piece for this owner. If the science note does not carry it, it belongs on the board.
- **WebGL Water** (Evan Wallace, 2011; the portfolios scout has since moved its frame) and **Persepolis Reimagined** (Getty; `awards-persepolis-b-44s.png`): left to those scouts.
