# Scout note: edge-3d

Ground: a top-up after the first board. Only pieces first published in 2024, 2025 or 2026. Real-time 3D that shows what a browser can do now (WebGPU and compute, large live simulations, Gaussian splats, path tracing), and above all real movement in real-time 3D.

One pass on 20 December 2026, about 19:40 to 20:45 US Eastern. 25 candidates: 8 kept, 12 rejected after viewing, 3 could not be viewed, 2 have no web page. Captures with `node ../tools/shoot.mjs` at 1440×900 on a laptop RTX 4060; every kept piece ran at about 60 frames a second. The tool is muted, so no sound was heard. Sources: Show HN threads on Hacker News, the three.js forum Showcase, Google Maps Mania, the Spark 2.0 release post (World Labs, 14 April 2026), Codrops, and GitHub and npm for dates. Nothing here is on `BOARD.md` or under "Left off the board".

**What this ground found.** Nothing here reaches 8. Four plain findings:

1. **The new thing a browser can do is hold a real place.** A captured street or skyline of 40 million splats now streams into a page in about ten seconds and can be walked at standing height. It is the 2023 splat viewer in "Left off the board", grown from one locomotive to a district.
2. **Real light for the real hour is solved.** A sky computed from a date and an hour over a real city (piece 2), and a city lit by its own live clock (piece 3).
3. **Real movement in real-time 3D since 2024 is thin.** The two best-known pieces are paused by their hosts (Live Tube Map, Airloom). One sits behind a terms-of-use box (Geneva 3D). Most of the rest are globes of dots beside a dashboard. What I could view and trust is small: one London train to ride (6.5) and the aircraft over one bay at their true heights (6). Mini Tokyo 3D (2019) still has no successor.
4. **WebGPU is not where the awe is.** None of the eight kept pieces needs it. Every WebGPU or compute piece I opened is a demo with a settings panel: fast, correct, and about nothing.

Order below is by awe score.

---

## Kept

### 1. 3DGS Spatial Viewer: six captured places in Japan
- **Maker, year, address:** Fujiwara Ryū (lileaLab), 2026. How I know the year: the Spark 2.0 release post of 14 April 2026 links it as a community example, and its 40-million-splat scene depends on the streaming that release introduced. https://works.lilea.net/spark/
- **First 30 seconds:** No title and no words. You stand at eye height in a street of white plaster storehouses and dark wooden fences in Tondabayashi. At 12 seconds it is there but soft, like a painting; by 30 it is sharp, and it reads as a photograph until you move. A small menu lists six places with their sizes, from 7 to 40 million splats. One is the railway crossing above the sea at Kamakura-Kokomae: gates up, wires overhead, nobody there. One button turns the street into loose points on black.
- **Mechanism of the awe:** A true place made physical, at the height of a person, in silence. Nothing is drawn: every surface is a measurement, and the points view shows that measurement bare, including where it thins out. The emptiness does work too. A crossing with no train and a street with no people feel like a held breath.
- **What a portfolio about how people move can learn:** Put the visitor at standing height in one real place before any map. Let them switch between the picture and the raw measurement behind it. An empty real place makes the visitor supply the movement.
- **Frames:** `edge-3d-lilea-d-50s.png` (best: the level crossing above the sea), `edge-3d-lilea-b-44s.png` (the street as points, with the list of places and their sizes)
- **Awe: 7.5**
- Not tried: a button labelled measure (計測).

### 2. three-geospatial: Tokyo under a computed sky
- **Maker, year, address:** Takram (most of the code by Shota Matsuda), 2025. How I know: the clouds package first appeared on npm on 23 February 2025 and the atmosphere package on 30 November 2024; the repository dates from August 2024. https://takram-design-engineering.github.io/three-geospatial/?path=/story/clouds-3d-tiles-renderer-integration--tokyo
- **First 30 seconds:** Within 15 seconds the photographed 3D city of Tokyo (Google's tiles) lies under drifting cumulus, with the Skytree on the horizon and cloud shadows crossing the river flats. A parameter panel holds two sliders: day of the year and time of day. I dragged the time from 7:30 to about 18:55 and the city went black under clouds lit red from below.
- **Mechanism of the awe:** Light. The sky is not a picture. The sun's position, the scattering in the air and the cloud shadows are computed for a date and an hour at that point on the globe, so the hand on one slider moves a whole day across a real city. It is a library demonstration with a debug panel, and it asks nothing of the visitor.
- **What a portfolio about how people move can learn:** Light the region for the visitor's real date and hour, then let them turn the hour. The same network at 7:30 and at dusk is two places. Compute the light and do not paint it.
- **Frames:** `edge-3d-takram-tokyo-b-58s.png` (best: afternoon, panel closed), `edge-3d-takram-tokyo-c-56s.png` (the same view at sunset)
- **Awe: 7.5**

### 3. Tokyo
- **Maker, year, address:** jeantimex (GitHub; profile name "Su"), 2026. How I know: the repository was created on 4 October 2026. three.js on WebGL. https://jeantimex.github.io/tokyo/
- **First 30 seconds:** A title and a tile counter for about 40 seconds ("city tiles 19 / 180"). Then you hang between glass towers above Tokyo Station: the brick station building, the fan of tracks, buses and cars moving and queueing at the lights, birds, long shadows. The shadows were long because it was 10:19 on a December morning in Tokyo. The settings show a live Tokyo clock driving the sun.
- **Mechanism of the awe:** A real city alive at its own hour, with almost no interface. The buildings are the Japanese government's open 3D city model (PLATEAU), and the roads and rails are OpenStreetMap. The traffic is simulated on the real road graph: by the README, cars keep left and obey signals and one-way streets. The page does not say on screen that the traffic is simulated.
- **What a portfolio about how people move can learn:** Open on the real place at its real hour with things already moving, and say nothing. Then do what this piece does not: mark what is simulated.
- **Frames:** `edge-3d-tokyo-b-84s.png` (best), `edge-3d-tokyo-45s.png` (the same view in an earlier run: the queues at the lights differ)
- **Awe: 7**
- Not seen: its night, and a train. The README says trains run the real lines.

### 4. Coit Tower, in the Spark 2.0 release
- **Maker, year, address:** World Labs (the Spark renderer, on WebGL2), capture by Vincent Woo, 2026. How I know: the release post is dated 14 April 2026. Post: https://www.worldlabs.ai/blog/spark-2.0 . The piece itself (use the whole link; without the camera values it opens upside down): https://wlt-ai-cdn.art/spark-2.0/260413/explore.html?url=https://wlt-ai-cdn.art/spark-2.0/rad/coit-40m-sh1-lod.rad&orient=1,0,0,0&scale=10&startPos=-0.858,2.203,-1.128&startQuat=-0.043,-0.909,-0.097,0.402&moveSpeed=1&splatCount=40%20M&credit=Vincent%20Woo&creditLink=https%3A%2F%2Fvincentwoo.com%2F&showHelp=true&showPaging=true&backgroundColor=cafefe&lodSplatScale=1.5&highDpi=true
- **First 30 seconds:** An aerial photograph of San Francisco, soft at 10 seconds and sharp by 25: Coit Tower in front, the Transamerica Pyramid and the downtown towers behind, "40 M splats" printed in the corner. The wheel flies you forward and down over the roofs of North Beach. Roof decks, bay windows and vents arrive as you approach, with no cut and no loading screen.
- **Mechanism of the awe:** Totality and an unbroken descent. A whole real district, photographed, from skyline to roof vent, arriving coarse first and then fine. It prints its count. It is a technology demonstration, and it asks nothing of the visitor except to fly.
- **What a portfolio about how people move can learn:** Let detail arrive as the visitor approaches, from the whole region down to one roof, and print how much is being drawn.
- **Frames:** `edge-3d-spark-coit-34s.png` (best: the tower and the skyline), `edge-3d-spark-coit-b-46s.png` (low over the roofs after flying forward)
- **Awe: 7**
- The same post has a lighthouse in Poland at 106 million splats (Andrii Shramko). Larger and plainer. Folded in here.

### 5. Dormant Memories
- **Maker, year, address:** Hugues Bruyère (Dpt., Montréal), 2026. How I know: it first appears in the Spark 2.0 post of 14 April 2026 and on World Labs' showcase, and by that account it uses Marble, which opened to the public in late 2025. https://smallfly.com/dormant_memories/
- **First 30 seconds:** A wall of live tiles, each a captured place ("places frozen in time", says the page): a salon front, a marigold, an old car, an alley. Open the salon and every object inside carries a floating label (salon chair, soap dispenser, brass bell, vintage telephone) while the building breaks into dust at its edges. Open the alley and it is a cloud of points over a wire grid, with one tall pane of glass standing in it. Through the pane the same alley is a photograph, in snow.
- **Mechanism of the awe:** One real place held in two states at once, with a hard border the visitor can walk around: measured points outside the pane, the photograph inside. In the salon, a machine's inventory of a room is pinned to the room. Strange, quiet, and exact about where the record ends. By the maker's account some versions of these places are generated, and the border is where the versions meet.
- **What a portfolio about how people move can learn:** Show the same place as record and as model in one view, with a visible border between them that the visitor moves. Name every object in the scene and let the names be the text.
- **Frames:** `edge-3d-dormant-c-42s.png` (best: the alley and the pane), `edge-3d-dormant-b-40s.png` (the labelled salon)
- **Awe: 7**
- Its first screen is a card grid. The work is inside the tiles.

### 6. Mesoscale Explorer
- **Maker, year, address:** Alexander Rose, David Sehnal, David S. Goodsell and Ludovic Autin (the Mol* project), 2024. How I know: the paper is in Protein Science, October 2024, with a preprint in September 2024. https://molstar.org/me/viewer (choose the example "Petworld HIV" and press Load)
- **First 30 seconds:** An empty laboratory tool with grey side panels. Load the example, and about 25 seconds later a whole HIV particle fills the screen, every atom a small sphere: a white membrane with dark red and pink proteins standing out of it. The panel says the model has 37.7 million atoms. Point at the membrane and a tag gives its name and its count: 12,911,036 elements. The wheel goes from the whole particle towards single atoms.
- **Mechanism of the awe:** One true thing shown whole, at the finest grain there is, with the count on the thing you point at. The list of parts at the right is also the legend, and each part has a switch to hide it. It is dressed as a lab tool, and that costs it the first ten seconds.
- **What a portfolio about how people move can learn:** Show all of it at the finest grain you have, and put the real count on whatever the pointer touches. Let the legend also be the control that peels layers away.
- **Frames:** `edge-3d-molstar-me-b-64s.png` (best: close, with the count tag), `edge-3d-molstar-me-b-40s.png` (the whole particle)
- **Awe: 7**
- Not tried: hiding a part to look inside.

### 7. ridealong
- **Maker, year, address:** Martin (the page says "vibecoded in london by martin"; Hacker News user mgranados), 2026. How I know: Show HN on 4 July 2026. deck.gl over TfL and National Rail data. https://ride.nexttrain.london/
- **First 30 seconds:** No introduction. The camera is already chasing one live Piccadilly line train towards Hyde Park Corner between blue blocks of London, with the London Eye and Parliament on the horizon. A small departure board counts the train in: "~1m", then "DUE". One button parks you above a station to wait for trains.
- **Mechanism of the awe:** One small real thing on the real clock. You are given a train before you are given a map. The board labels the position "MAP EST.", so an estimate is called an estimate. The craft is modest and there is only one train at a time.
- **What a portfolio about how people move can learn:** Hand the visitor one traveller to follow before showing the system, count down to its next arrival, and label modelled positions as modelled.
- **Frames:** `edge-3d-ridealong-b-16s.png` (best: the train, the landmarks and the board), `edge-3d-ridealong-b-44s.png` (waiting above the station)
- **Awe: 6.5**

### 8. Aeris
- **Maker, year, address:** kartik (GitHub: kewonit), 2026. How I know: the repository was created on 13 February 2026. deck.gl and MapLibre over community aircraft feeds. https://aeris.edbn.me
- **First 30 seconds:** A nearly black, tilted map of San Francisco Bay. 79 aircraft hang over it as tiny models at their true heights, coloured by altitude from green on the ground to violet above 40,000 feet. A "Random" button jumps to another airspace. Nothing else happens.
- **Mechanism of the awe:** Dark and quiet, and only the real records are bright. Height is shown twice, as height and as colour. It is sparse. With the aircraft this small the eye finds little to hold, and nothing is asked of the visitor.
- **What a portfolio about how people move can learn:** Give each record its true third dimension and one colour scale, on a ground dark enough that nothing else competes.
- **Frame:** `edge-3d-aeris-28s.png`
- **Awe: 6**

---

## Rejected (one line each)

- **Flight Viz** (Hao Jiang, 2026, flight-viz.com): 7,285 live flights as dots on a globe, behind a six-step welcome tour, beside a sidebar with a leaderboard and a visitor counter. The planetarium interface with a product tour on top.
- **Mini London 3D** (Kiran Baby, minilondon3d.xyz, year not checked): the Tube as a dark dashboard of coloured lines and station rings, with a "17 trains" pill and a "13 lines disrupted" pill. Flat in effect. Seen at about 00:50 London time, so nearly empty.
- **Rennes Transit Map** (Léo Nahelou, 2026, nahelou.github.io/rennes-transit-map): the look of Mini Tokyo 3D moved to a small city, with a statistics panel. Seen at 02:31 local time with 0 vehicles, so I cannot judge it moving. Keep one idea: a switch that says whether positions are real-time or from the timetable.
- **World Explorer** (Yangyang Xie, October 2026, axieyangb.github.io/world-explorer): builds any place on Earth from OpenStreetMap in about a minute, with the local hour and weather, then hands you a helicopter with a head-up display, a minimap and rockets. Strong engineering, about a 6, and the drivable toy world again.
- **4DV.ai** (4dv.ai, year not checked): a recorded scene, a rocket on its pad, that you can orbit while it plays. The idea matters (a recorded event you can walk around), but this is a sales page with a watermark across the picture and a contact button.
- **PocketWorld ship tracker** (pocketworld.org/ships, footer dated 2026): a product page with a menu bar, a headline and a button, then a flat map of ship icons under a wall of filters. Not 3D.
- **Moving Hamburg** (Ubilabs, demos.ubilabs.com/moving-hamburg): out by year. It existed by October 2021. A flat schematic at the default zoom. I declined its cookie prompt to see it.
- **Liquid Layers** (Grant Kot, June 2024, grantkot.com/ll): four coloured liquids in layers that slosh when scooped. Real physics and a lovely toy, but flat, computed on the processor and not the graphics card (the maker says so on Hacker News), and it is the fluid that the cursor stirs.
- **Flow** (holtsetio, GitHub profile name Niklas Niehus, 2025, holtsetio.com/lab/flow): the WebGPU compute showpiece of 2025. A box of swirling green bricks which, the maker says, imitates Refik Anadol. A data painting with no data in it.
- **Particle Life** (Nikita Lisitsa, 15 May 2025, lisyarus.github.io/webgpu/particle-life.html): 65,536 particles of 8 kinds on WebGPU. Cell-like blobs emerge from one rule of attraction. Flat, with sliders. A familiar toy at a larger count.
- **Cosmos Journeyer** (Barthélemy Paléologue, repository from 2021, now version 1.11.6, cosmosjourneyer.com): after 45 seconds still a title screen, a ring station against the Milky Way. A space game behind a menu, and the galaxy as the default sign of wonder. I did not reach its descent from orbit to the ground.
- **Rayzee** (Atul Mourya, 2026, atul-mourya.github.io/rayzee-renderer): a WebGPU path tracer inside an editor. A coffee maker of 235,303 triangles converges in 30 seconds with a denoiser. The light is right and the numbers are printed, but it is a product shot. The other path-tracing name of 2026, ThreeRT (Meshy), path-traces only in its own apps and falls back to plain three.js in a browser, by its own description on Codrops. I did not open it.

## Could not view

- **Live Tube Map** (Ben James, 2025, londonunderground.live; covered by Google Maps Mania on 14 April 2025): every Tube train live on a 3D map of London, by the accounts I read. The host shows only "This deployment is temporarily paused".
- **Airloom** (objectiveunclear.com/airloom.html; Hacker News, 28 November 2025, 273 points): a 3D map of air traffic. The page says the service is paused and shows one still picture.
- **Geneva 3D** (Arnaud Ricci, October 2026, geneva3d.ch): a whole canton with about 90,000 buildings, live transport, weather and aircraft, by Le Temps. Entry needs a ticked terms-of-use box, and I accepted nothing. The page also lost its 3D in the capture browser. Behind the gate I could see layer toggles and a time slider.
- **AP Transit 3D subway map** (January 2026): a phone app only (Mass Transit magazine, 5 January 2026). There is no browser piece to open.
- **God's Eye View** (Bilawal Sidhu, 2026): a globe of live flights, ships, satellites and cameras, dressed as a spy satellite. There is no hosted page: by its README the hosted version is a waiting list, and the rest must be installed and run, which the rules forbid.

## What is a cliché now, from this ground

- A globe of live dots (flights, ships, satellites) with a sidebar, now with a welcome tour.
- The spy-satellite dashboard over a 3D globe.
- The look of Mini Tokyo 3D copied to another city, with a statistics panel added.
- The real city from OpenStreetMap as a helicopter or driving game.
- A WebGPU fluid or particle box with a settings panel, stirred by the cursor.
- A path-traced product on a grey sweep.
- A gallery of captured places as a card grid.

## Notes for the curator

- Pieces 1 and 4 share a renderer (Spark 2.0) and a mechanism. If the board has room for one, take piece 1: eye height, the points view, and places chosen by one person.
- Piece 4 must be linked with its whole address. Without the camera values the scene opens upside down.
- Live transit was captured between 00:45 and 02:35 local time in London and Rennes. ridealong still had trains. Rennes had none.
- Tokyo (piece 3) was captured at 10:19 Tokyo time. I did not see its night.
- A human look is worth it for Live Tube Map and Airloom if they come back, for Geneva 3D behind its terms box, and for Rennes by day.
- Every frame named above is in `shots/`. The other 84 frames of this pass are in `Delte_This/edge-3d/`.
