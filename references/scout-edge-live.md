# Scout note: edge-live

Ground: newsroom, observatory, museum and laboratory pieces, live data pieces and interactive essays, first published in 2024, 2025 or 2026. A top-up after the first board. Written 20 December 2026, one pass.

**Verdict.** I opened 22 candidates: the six that the first scouts could not view, and 16 new pieces from 2024 to 2026. Two reach the board's level: **Gaia DR4 · Variable Stars** (December 2026, 8) and **Happy Map** (February 2026, 7). Four more are kept below that line, each for one principle the builders can use (6.5 each). Of the six retries, two now show themselves and four still refuse an automated browser. Newsroom work is still thin: the Times blocked the capture browser outright, and much of the 2025 newsroom work that the year-end lists name is about war, politics or disasters, which I left out because the board is about design.

Every kept piece I saw in frames from `tools/shoot.mjs`, most with a click, a drag or the wheel. Kept frames are in `shots/` (two per piece). Every other frame, including those of rejected pieces, is in `Delte_This/edge-live/` under the same name. Capture lists and the log are in `_scratch/edge-live/`.

## The six pieces the first scouts could not view (tried again with a longer wait)

| Piece | Result this time |
|---|---|
| Incredible Space (Vince Lee, 2026) | **Could not view.** The server answers "Forbidden" (403) at 20, 45 and 75 seconds. |
| Route 66 Centennial (Unseen Studio for Expedia, 2026) | **Could not view.** Expedia's own bot check ("you have been blocked") at 20, 45 and 75 seconds. Its frames print the capture machine's network address: they are in `Delte_This/edge-live/` and must never be published. |
| Internet Roadtrip (Neal Agarwal, 2025) | **Could not view.** Cloudflare's "verify you are human" checkbox was still there at 15, 40 and 70 seconds. Left unclicked. |
| Cursor Camp (Neal Agarwal, April 2026) | **Could not view.** The same Cloudflare checkbox at 15, 40 and 70 seconds. Left unclicked. |
| The Spark (Ethan Chiu, 2026) | **Viewed.** With a longer wait it loads in about 30 seconds. Rejected below. |
| On the Hour (Whitney Museum, 2024 to now) | **Viewed, at the artwork's own address.** whitney.org's own script switches the hourly takeover off whenever the browser's user agent looks like a bot, which is why the art scout saw no project play. The script's schedule shows which work plays at every full hour this week: Peter Burr's *Sunshine Monument* (2024). I opened that work directly on artport.whitney.org. Kept below. |

## Kept

### 1. Gaia DR4 · Variable Stars (announced as "Gaia Motions")
- **Maker, year, address:** sednai (the name on its loading card and in its address), built on the data of ESA's Gaia DPAC. December 2026. https://gaia-motions.sedn.ai/
- **How I know the year:** the loading card shows a build dated 14 December 2026, and the data release it draws on (Gaia DR4) was published on 2 December 2026 (ESA's Gaia news page). A post by Ignacio León Pinedo, which I saw only as a search snippet, announced it together with DR4 under the name "Gaia Motions".
- **First 30 seconds:** a dark loading card in nine languages ("preparing GPU, compiling shaders"). Then a field of stars with the Sun at the centre and the Pleiades, Hyades and Praesepe labelled. Press play and every star begins to drift on its own path, some trailing a line. A dial reads +0.74 million years, and one sentence says that one second here is 27,000 years.
- **What happens next (four minutes):** the same stars as Gaia sees them on the whole sky, all streaming away from the point the Sun is heading for. Then the Galaxy's shear: over millions of years the disc around us visibly turns and smears, which is what Jan Oort read from star motions in 1927 (the piece says so). Then the camera pulls back to the whole Milky Way, with rings at 0.5, 1, 2, 4 and 8 kiloparsecs around the Sun. Finally every star slides onto a sphere around the Sun, and the sphere is unrolled into a flat sky map, the way a globe is peeled onto paper.
- **Mechanism of the awe:** measurement shown whole and moving. These are 1.73 million measured motions near the Sun (the piece says so), and 373,110 variable stars, each pulsing to a model fitted to its own Gaia light curve (the makers' announcement says so), so nothing is drawn for effect. Time is a dial with its rate printed on it. A law found in 1927 appears by itself out of the data. The move from 3D to sphere to flat map shows, in one unbroken motion, what a map projection is. A specialist can stop anywhere: every star can be clicked to its catalogue entry and light curve.
- **What a portfolio about movement can learn:** draw every measured trip moving on its own measured path, at a rate the screen states plainly ("one second here is one hour of the region's day"). Let a known law of traffic appear by itself out of the data instead of in a caption. And when the view changes from network to map, show the transformation instead of cutting to it.
- **Against it:** the interface is dense. A class panel with 30 rows, a time bar and a transport bar sit over the stars. It runs on WebGPU (its own readout says so); I did not check a WebGL fallback.
- **Best frames:** `shots/edge-live-gaia-motions-c-190s.png` (the pull-back to the Milky Way, rings in kiloparsecs around the Sun) and `shots/edge-live-gaia-motions-c-130s.png` (the Galaxy's shear).
- **Awe: 8.**

### 2. Happy Map
- **Maker, year, address:** Alvin Chang, The Pudding. February 2026. https://pudding.cool/2026/02/happy-map/
- **How I know the year:** the address is dated 2026/02, and FlowingData wrote about it on 6 March 2026.
- **First 30 seconds:** a hand-drawn island seen close, with small figures standing on it, each a little different. Zoom out and there are thousands of them, on coasts, mountains and rivers. One more step out and it is a whole archipelago in a blue sea. The maker speaks first, in the first person and in a few lines, about why he made it. Then the compass is explained: the north is for happy moments that answer an immediate desire, and the regions carry names such as "Sweet & Savory Treats" and "Employment & Job Transition". Click one figure and it opens into one person's sentence. The one the story opened was a 25-year-old in the United States, single, who had quit a job at an accounting firm for one with a great boss.
- **Mechanism of the awe:** one mark for one person, opened one at a time, arranged as geography. More than 10,000 people's real answers from a 2017 study (the piece says so) are placed by their meaning, so the land itself is a map of what makes people happy. The zoom from one person to the whole island has no cut. It is the same family as *Fifty Thousand Names*, but the space has meaning: distance means difference.
- **What a portfolio about movement can learn:** make each real trip or each real study one figure that can be opened into its own sentence, and let the layout of the land carry a true quantity (north means more immediate, here). The owner speaking first, briefly, in the first person, is the humility test done well.
- **Best frames:** `shots/edge-live-happy-map-c-54s.png` (one figure opened into its sentence) and `shots/edge-live-happy-map-22s.png` (the archipelago crowded with people).
- **Awe: 7.**

### 3. lo-pi radio
- **Maker, year, address:** The Pudding. November 2026. https://pudding.cool/projects/lopi/
- **How I know the year:** The Pudding's own story list dates it November 2026, and the digit counter agrees: it was at about 7.08 million and advanced about two digits a second, which puts digit one in early November.
- **First 30 seconds:** black. A small walk of coloured squares grows step by step, each step turned by the next digit of pi. A ribbon of digits runs along the bottom with the current one lit, over a counter reading "Digit #7,076,574 of ∞". The tagline says, in effect, that you will end before this song does. The music is generated from the digits (the capture browser is muted, so I did not hear it).
- **Mechanism of the awe:** one clock for everyone, and a song that is true when it says it never ends. Its audio engine re-syncs to the wall clock ("in sync · audio vs clock", in its code), so every listener is at the same digit: you arrive in the middle of something that started before you and will outlast you. Silence and a single growing path.
- **What a portfolio about movement can learn:** run one clock for every visitor so that they arrive into a system already in motion, print the exact count ("trip 7,076,574"), and let a true sequence choose each step of a path.
- **Best frames:** `shots/edge-live-lopi-20s.png` and `shots/edge-live-lopi-34s.png`.
- **Awe: 6.5** (sound not heard).

### 4. Sunshine Monument, an On the Hour work
- **Maker, year, address:** Peter Burr, for the Whitney Museum's On the Hour series. First shown from 20 September to 28 October 2024. The series' page: https://whitney.org/artport/on-the-hour . The work itself: https://artport.whitney.org/sunrise-sunset/peter-burr/index.html?hour=20
- **How I know the year:** the Whitney's own On the Hour page lists it for 2024 with those dates. whitney.org's script schedules it again at every full hour from 21 November 2026 to 2 January 2027.
- **First 30 seconds:** a black-and-white, dithered copy of the museum's own home page (its logo, "closed", "become a member", the search bar), with a red sun. A crowd of tiny coloured walkers climbs a zigzag line across the page, bunching in every valley, while one walker climbs a slope alone. A search bar asks what your relationship to sunshine says about your personality, and a red block says "we are addicted". After 30 seconds the museum's site returns.
- **Mechanism of the awe:** time decides, not the visitor. The work exists for 30 seconds at the top of each hour, over the museum's own information, and then it is gone: arrive at five past and you have missed it. The crowd that bunches at every low point is a small, true picture of people on a route.
- **What a portfolio about movement can learn:** let the real clock open the work (the 8:00 peak, the last train) and let it close again. If people are drawn moving, let them bunch where the path forces them to.
- **Best frames:** `shots/edge-live-onthehour-burr-12s.png` and `shots/edge-live-onthehour-burr-4s.png`.
- **Awe: 6.5** (the clock mechanism is an 8; the 30 seconds on screen are a 6).

### 5. Continuous Thought Machines, the maze demonstration
- **Maker, year, address:** Sakana AI (Luke Darlow, Ciaran Regan, Sebastian Risi, Jeffrey Seely, Llion Jones). May 2025. https://pub.sakana.ai/ctm/
- **How I know the year:** the page is dated May 2025, and so is its paper (arXiv 2505.05522).
- **First 30 seconds:** a research page with a black-and-white maze near the top. "Maze ready. Auto-solving." A real network, running in the page, crawls the corridors from a red pixel towards a green one. Its route is drawn as a line that changes colour with each thinking step, a bright patch shows where it is looking, and a strip of small heat maps shows each attention head. Click anywhere to move the start or the goal, and it solves again.
- **Mechanism of the awe:** the route is found in front of you, not shown afterwards: the search itself is the picture. The hand matters because the visitor sets the origin and the destination. The page says plainly that this is a much smaller model than the one in its results and may fail. That is the humility test.
- **What a portfolio about movement can learn:** this is the round-1 idea (shortest paths), done by the hand instead of a caption. Let the visitor set the origin and destination, and draw the search unfolding step by step, with the step count printed.
- **Best frames:** `shots/edge-live-ctm-30s.png` and `shots/edge-live-ctm-8s.png`.
- **Awe: 6.5.**

### 6. Watch a Brain Learn (Myriad, chapter 2)
- **Maker, year, address:** Aatish Bhatia and Arkarup Banerjee. 2026. https://aatishb.com/myriad/how-brains-learn
- **How I know the year:** it is an honourable mention in The Pudding Cup's 2026 list.
- **First 30 seconds:** a dark page and a glass cube full of gold threads, all bending toward one corner marked "love". Each thread is one run of learning. The story then hands you the controls: a "spark" with four neurons (two eyes, two flippers), wired by three numbers (straight, crossed and drive), which are the three axes of the cube. Guide it to the light by hand, and your own learning path is drawn in the same cube.
- **Mechanism of the awe:** a space of choices made into a room. Learning becomes a walk through that room, and the visitor's own walk is drawn beside the machine's. It echoes Braitenberg's *Vehicles* (1984), small machines whose straight or crossed wiring makes them look afraid or in love; a specialist will recognise them and enjoy it.
- **What a portfolio about movement can learn:** calibrating a travel model is also a walk through a space of parameters. Draw that space as a room, draw the real calibration runs as paths through it, and let the visitor try one of their own.
- **Best frames:** `shots/edge-live-myriad-b-8s.png` (the cube of learning paths) and `shots/edge-live-myriad-b-40s.png` (your own path).
- **Awe: 6.5.**

## Rejected

- **The Spark** (Ethan Chiu, 2026; one of the retries): a boy climbs into a toy jet under a spotlight, then flies over clouds and is offered "ride" or "fly". Lovely character craft; nothing true and nothing at stake. 6.
- **When Stars Grow Dark** (Fabian Jünemann, December 2026; built on Gaia DR4): a sound gate, then a narrated descent from the edge of the observable universe down to the Sun, one caption at a time, before its roughly 1,900 Gaia stars. Well made, but the descent is the form of *Powers of Ten*, and the Gaia piece above does the same data far better. 6.5.
- **Orbitviewer** (Rubin Observatory with Fil Studio, launched 7 July 2025): a live counter of "Rubin discoveries so far" (35,000), then a card grid to choose your graphics tier, then a card grid of tours, all before any sky. I stopped at the third door. The planetarium interface wrapped in a product's menus. 5.5.
- **NYC's Urban Textscape** (The Pudding, July 2025): every visible word on the city's streets, read from Street View and made searchable. "If you see something, say something" on a bus, "never forget" on a garbage truck. A good idea (a city indexed by what it says), told as a scroll story. 6.5.
- **Basilica of Saint Peter, digital twin** (Vatican, Microsoft and Iconem, November 2024): an aerial view of the dome, then an "Interactive Tutorial" gate and a 42-artefact checklist. I did not get past the tutorial in four tries; the scanned interior shows only faintly behind it. Seen only to the door. 5.5.
- **Dithering, Part 1** (Damar Aji Pramudita, visualrambling.space, 2025; Pudding Cup 2025 winner): a beautiful click-through explainer of an image technique. A graphics specialist smiles; nothing more is at stake. 6.
- **Optimising the Rail Cube** (Owen Lacey, 2026; Pudding Cup 2026 mention): a toy railway puzzle and the search for a layout that uses every piece, with a small train on a 3D track. Charming and small. 6.
- **Transformer Explainer** (Polo Club, Georgia Tech, 2024): GPT-2 running in the page, with its attention drawn as flowing bands. A good teaching tool and a diagram. 6.
- **Automating the Search for Artificial Life** (Sakana AI, December 2024): a paper page with galleries of lifeforms found by a model. There is no live world to touch. 5.5.
- **The FlyWire connectome** (Nature immersive, October 2024): a scrolling article around rendered images of a fly's neurons, under a cookie banner. The data itself lives in a separate research portal. 5.5.

## Could not view (new candidates)

- **Your Zodiac Sign Is 2,000 Years Out of Date** (Aatish Bhatia, Francesca Paris and Rumsey Taylor, New York Times Upshot, September 2025): the Times blocks the capture browser as a robot. By its makers' description, you enter your birthday and the sky shifts to show 2,000 years of the Earth's wobble. It is a "this visitor" piece, and it deserves a human look.
- **It's an Ocean World** (Woods Hole Oceanographic Institution, late 2025; Webby People's Voice 2026, Science): 403 to the capture browser. It is built on the Spilhaus projection, which shows all the oceans as one body of water.
- Not opened: **Weather Lab** (Google DeepMind, 2025), whose address redirects to a Google sign-in.

## What this ground adds to the board

1. **Measured data, shown whole and moving at a stated rate** (Gaia: "one second here is 27,000 years"). The rate is what makes the scale felt.
2. **One person per mark, laid out as land whose directions mean something** (Happy Map). The *Fifty Thousand Names* principle, given a geography.
3. **A clock the visitor does not own** (lo-pi radio, On the Hour). You arrive in the middle and leave before the end.

New clichés seen in this ground, 2024 to 2026: gates before the work (a sound gate, a graphics-tier menu, a tour menu, a tutorial); the narrated cosmic descent from the edge of the universe; chapter doors as a card grid with a newsletter box.

## Notes for the curator

- Only two pieces from this ground are at the board's level (8 and 7). This ground does not close the gap of ten strong pieces from 2024 to 2026 on its own.
- The edge-3d scout was capturing live transit and flights in 3D (a London Underground ride-along and a flight tracker) while I worked, so I left real-time movement in 3D to them.
- On the Hour belongs with SPIRITS and Longplayer under "a real clock". The Whitney hides it from automated browsers on purpose, so any later check has to open the work at its own artport address, as I did.
- The Route 66 frames in `Delte_This/edge-live/` show the capture machine's network address. Do not publish them.
