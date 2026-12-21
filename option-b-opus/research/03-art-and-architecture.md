# Strand 3: Art and architecture

Option B, seed MASS ("Nothing is made. Everything is moved."). Researcher 3 of 6. Sources read on 2026-12-20; numbers in brackets point to the list at the end. "Abstract" there means I read a search abstract, not the page itself. Anything I could not confirm is marked UNVERIFIED.

## The finding

The works that overwhelm people inside this seed all do one thing: they move material instead of adding it, and they let the body read the balance. Heizer pushed about 240,000 tons of rock into a canyon to leave two trenches [1]. The D.A.ST. Arteam built 89 cones from the sand of 89 pits [3]. The Nazca makers drew by moving pebbles aside [16]. De Maria's Earth Room is defined by a volume and a weight, not a shape [5].

One precedent is not a metaphor. In L. C. Evans's survey of Monge–Kantorovich mass transfer, the rule that sand cannot rest steeper than its angle of repose is reread "as the Monge–Kantorovich constraint", and added grains "roll downhill", just as transported mass moves "downhill" along transport rays [24]. A dune at rest can be a solved transport problem. Earn that sentence honestly and a mathematician will stop.

## Precedents nobody would expect

- **A road changed sculpture.** Tony Smith's night drive on the unfinished New Jersey Turnpike, early 1950s: "This drive was a revealing experience" [35].
- **A land artist worked for transport engineers.** Robert Smithson advised the engineers TAMS on the Dallas–Fort Worth airport in 1966–67, for about $400 a month; none of it was built [36].
- **The founder of cut-and-fill also founded the architect's drawing.** At Mézières, from about 1766, Monge solved a fortification problem with his own graphical method; his two planes of projection at right angles became *Géométrie descriptive* (1799) [55].
- **Road design is Monge's problem.** Earthwork planning tries to make cut volumes match fill volumes, and its cost is "hauled amount x hauled distance" [39]. (Mass-haul diagram area as the one-dimensional Wasserstein distance: UNVERIFIED; for strand 4.)
- **A woman won a prize for explaining sand moved by sound.** Chladni's sand figures (1787), shown to Napoleon in 1808, led to the Paris Academy prize that Sophie Germain won on 8 January 1816, the first woman to win one [23].
- **A soldier wrote the physics of moving sand.** Ralph Bagnold drove Ford cars into the Libyan desert from 1929 and published *The Physics of Blown Sand and Desert Dunes* in 1941; dunes on Mars carry his name [56].
- **Machine learning is finding the ancient cuts.** A 2024 AI-assisted survey added 303 figurative Nazca geoglyphs [16].

## Twenty candidate principles

Each gives the principle, then **Source**, **Does** (its effect on a person), **Build** (in 3D, in the browser) and **Check** (a critic's test).

**P1. Cut, never add.** Every form is a removal; the removed matter lies visibly somewhere else.
- Source: Nazca lines, c. 500 BC–AD 500: dark pebbles removed to expose pale ground, 10–15 cm deep, over 1,300 km of line [16]. Double Negative (1969): two trenches 30 ft wide and 50 ft deep, 1,500 ft end to end [1]. Lalibela's churches were cut from the top down; Bete Giyorgis stands free in its own trench [18].
- Does: absence is felt as weight; you stand where the earth was.
- Build: one heightfield plus N grains (float textures, ping-pong on the GPU). Roads, figures and works exist only as cuts; each cut's sand sits in a berm beside it.
- Check: total cut equals total fill, to one grain, in every state (debug readout).

**P2. Every hill has its hole.** Pair each heap with the pit it came from.
- Source: Desert Breath (1997, near El Gouna): 89 cones from the sand of 89 pits, 8,000 m³ moved, about 10 ha [3]. In the artists' aerial photograph [4] each cone throws its shadow outward and each pit holds its shadow inside a lit rim: under a low sun, cut and fill have opposite light signatures.
- Does: the eye pairs hill and hole unprompted, so conservation is understood before any word.
- Build: origins as pits, destinations as heaps, joined by the moving grains; a low sun makes every pair legible.
- Check: a still at sun ≤ 10° shows both signatures; pit volume equals heap volume.

**P3. The quantity is the identity.** The work is a conserved number, not a shape.
- Source: The New York Earth Room (1977): 250 cubic yards, 22 in deep, 280,000 lb [5]. Artforum reports that the 1977 announcement allowed "various depths" if the yardage stayed the same (wording UNVERIFIED [6]). Gonzalez-Torres, "Untitled" (Portrait of Ross in L.A.), 1991: an ideal weight of 175 lb of sweets, taken by visitors and replenished [10].
- Does: a number takes on a body; the visitor weighs it in themselves.
- Build: one integer always on screen, small and still: the grain count, read back from the GPU buffer. Visitors move grains; nothing adds or deletes them.
- Check: the number is computed, never typed, and identical in every state.

**P4. One in the mass.** Any unit of the mass can be singled out, and it is something real.
- Source: Ai Weiwei's Sunflower Seeds (Tate, 2010–11): over 100 million porcelain seeds, each hand-painted by Jingdezhen artisans; over 150 tonnes; visitors heard them shift underfoot [11]. Maya Lin's wall lets visitors "see themselves with the names" [12].
- Does: the self shrinks, then the vast turns personal.
- Build: any grain can be picked and opens its real record (origin, destination, cost, work). One grain carries the visitor's mark in the only accent colour.
- Check: ten random picks all return records from the data; if a grain stands for many trips, it says how many.

**P5. The hidden kilometre.** Show the small visible end of a vast thing the visitor knows is there.
- Source: De Maria, The Vertical Earth Kilometer (Kassel, 1977): a brass rod 1 km long and 5 cm across, sunk in the ground, only its top disc showing [7].
- Does: knowing what lies below changes what a small mark weighs.
- Build: at rest the surface shows one small thing, the dozen lines of balancing code; a shaft lets the visitor descend into the machinery: the matrix, the 25,976 links.
- Check: the shaft reaches real data; nothing in it is illustration.

**P6. Pattern from above, forest from within.** The same field is a diagram from the air and a place to be lost in.
- Source: Eisenman's memorial in Berlin: 2,711 stelae, 0.2 to 4.7 m tall, on 1.9 ha of undulating ground [34]. The Lightning Field is visited only overnight, because it is meant to be walked in over time [8].
- Does: disorientation; the body becomes one unit of the field.
- Build: two camera regimes joined by one continuous descent: plan (it can be drawn as Monge's plan and elevation [55]) and grain-eye, the camera at grain height with the horizon closed by mass.
- Check: both regimes exist; in grain-eye no sky line shows above the mass ahead.

**P7. A level plane over uneven ground.** Unequal elements whose tips agree on one calm surface.
- Source: The Lightning Field (1977): 400 steel poles 220 ft apart, of varying height (average 20 ft 7½ in), so that their tips define a level plane [8]. In Dia's photograph a pole is a hairline, seen by its glint (my own look) [8]. De Maria: "The invisible is real" [9].
- Does: an invisible law is felt as calm.
- Build: one hairline rod per zone, tip height = modelled ÷ target total. A row pass snaps origin rods level while destination rods jump; a column pass does the reverse; the jumps shrink to nothing. Print the pass and the largest error.
- Check: the tips are the live ratios; the plane is reached at convergence, not before.

**P8. Let the sand compute.** The form is found by the material, not drawn.
- Source: Hooke's anagram (1675, decoded 1705): as the flexible line hangs, so the rigid arch stands, inverted [21]. Gaudí's 1:10 model for the Colònia Güell church: hemp ropes and lead-filled sacks, photographed and turned upside down [22]. Chladni's sand gathers on the still lines of a vibrating plate [23]. Evans, section 11: the sand-pile slope limit is the Monge–Kantorovich constraint [24].
- Does: the specialist recognises a law, not an illustration.
- Build: where the mathematics holds (cost = distance, the zero-entropy limit), dune height is the computed potential, slopes clamp at repose, and grains descend the steepest slope, which is the transport ray. Elsewhere, say plainly that it is an approximation.
- Check: no slope exceeds repose; grain paths follow the gradient; strand 4 signs off the claim.

**P9. The instrument you stand inside.** The building is an apparatus; your position is the reading, and it states its error.
- Source: Jaipur's Samrat Yantra (completed 1734): 27 m tall; its shadow moves about 1 mm a second; claimed accuracy two seconds, though the sun's penumbra is about 30 mm wide [25]. Holt's Sun Tunnels (1973–76): four concrete tubes on the solstice lines, pierced with four constellations, holes sized by star magnitude [26]. Kahn's Kimbell vaults are cycloids [27], the curve of fastest descent.
- Does: understanding through the body; candour earns trust.
- Build: standing at a zone reads its computed values; the world shows its resolution (zone size, tolerance) as plainly as Jaipur's blur.
- Check: moving changes a computed readout; the limits are stated in words.

**P10. Raking light reveals.** Faint cuts appear only under low light; discovery replaces labels.
- Source: Chaco's roads, straight regardless of terrain, were identified mainly from the air [14]; low-sun aerial photographs reveal them, and some seen in the 1980s are now nearly invisible on the ground [15].
- Does: the visitor finds a network that was always there.
- Build: roads are cuts a few grains deep: gone at high sun, drawn at low sun. The visitor's hand moves the light. No labels on the land.
- Check: road contrast rises as the sun drops; no text on the terrain.

**P11. The distance is the meaning.** What moved, and how far, is the monument.
- Source: Stonehenge's Altar Stone, about 6 tonnes, came over 700 km from north-east Scotland [13]. Chaco's builders brought about 200,000 beams from the Chuska Mountains and Mount Taylor [14]. Levitated Mass: 340 tons moved 105 miles over eleven nights [2].
- Does: reverence for effort; mass times distance is felt.
- Build: a second number beside the count: total haul (grains × distance), falling as the plan improves; each grain's brightness is its own distance.
- Check: the haul equals the sum of plan × cost, computed live.

**P12. Grey is the price.** Mixing shows what softness costs.
- Source: Smithson's sandbox in "A Tour of the Monuments of Passaic" (Artforum, December 1967): a child runs black and white sand to grey, and running back does not restore it (wording UNVERIFIED; secondary sources [37]).
- Does: unease and wonder at a visible trade-off.
- Build: colour each origin's grains; the visitor's dial on the dispersion parameter turns every destination from sharp (the strict plan) to fully grey (each origin spread in proportion to the destination totals).
- Check: each destination's colour mix equals the plan's column. (Mixing, not time.)

**P13. The path you walk is the drawing.** A figure known by moving through it; the visitor's path changes the world.
- Source: Ruggles and Saunders (Antiquity, 2012): a Nazca line 4.4 km long, invisible as a whole, fully known only by walking it [17].
- Does: knowledge through the body; authorship.
- Build: the visitor's drag pushes grains aside into a cut with berms; the cut becomes a cheaper link; the plan re-solves and grains reroute through it. The cut stays.
- Check: a drawn cut measurably changes costs and flows; it persists.

**P14. Swept back, not destroyed.** The ending returns the material.
- Source: Tibetan sand mandalas are swept to the centre, a little is given to onlookers, the rest is poured into moving water [41].
- Does: tenderness and completion; conservation felt as care.
- Build: the return sweeps every grain home along the reverse plan; the visitor keeps the record of their own grain. Take the act, never the imagery.
- Check: final count equals initial; the kept record is real.

**P15. Verbs, not objects.** Show what was done to the material.
- Source: Richard Serra's Verb List (1967–68): "actions to relate to oneself, material, place, and process" [40].
- Does: attention moves from things to transformations.
- Build: each of the six works is a verb the same grains perform (to widen, to calibrate, to check, to connect, to reach) into the work's real geometry from the plates. The index of works is a list of verbs.
- Check: no new asset appears for a work; every verb is true to plain.html.

**P16. Descent: light and sound narrow.** Approach, threshold, chamber and return, built as a going-down.
- Source: Egyptian temples: toward the sanctuary, outside light fell and access narrowed [28]. Chand Baori: an upside-down pyramid, 5–6 °C cooler at the bottom [19]. Zumthor's Bruder Klaus chapel (2007): concrete rammed in 24 pours around 112 trunks, the wood then burned out over about three weeks (one source says two), leaving a black cavity [20]. Ando's Church of the Light (1989): a cross cut through concrete [29].
- Does: separation from the everyday, anticipation, then quiet.
- Build: open surface → into a road cut → a chamber under the sand holding the works and the code → back up. Luminance and sound bandwidth fall with depth.
- Check: the camera's depth curve; measured luminance and low-pass cut-off fall along it.

**P17. Silence and one colour.** A strict palette, so that one accent is an event.
- Source: Barragán's 1980 Pritzker speech: "in my fountains, silence sings"; serenity is destroyed by "an indiscriminate palette" [31]. Kahn's lecture "Silence and Light" (ETH Zürich, 1969) [30]. Arrival's designer took Turrell's rooms as the model for "the simplicity and the sensorial experience" [32].
- Does: calm, attention, presence.
- Build: sand, shadow, one sun; one accent colour reserved for what the visitor caused.
- Check: at most three hues plus the accent; the accent appears only on visitor-caused things.

**P18. Sound is grains.** One grain of sound per grain moving.
- Source: Xenakis: "All sound is an integration of grains, of elementary sonic particles, of sonic quanta" (1963; English 1992) [42]. Booming dunes sound when sand avalanches, up to 105 dB, for minutes [43].
- Does: the body hears density; silence becomes meaning.
- Build: Web Audio granular synthesis: emission rate follows the number of grains moving, pitch follows distance; silence at convergence; off until chosen.
- Check: the rate tracks motion; silence when balanced; one mute control.

**P19. The empty space is composed.** The void carries structure; nothing is seen all at once.
- Source: Ryōan-ji: 15 stones, at most 14 visible from the veranda; the gravel's medial axis aligns with the main viewing point [33].
- Does: an unexplained rightness; the urge to move.
- Build: compute the skeleton of the open sand between the works; rest the camera at its root; no single view shows all six works.
- Check: compute the skeleton; test every resting view.

**P20. Unframed.** No frame around the experience; the planner's own material is the sublime.
- Source: Tony Smith on the turnpike: "There is no way you can frame it" [35]. Herbert Bayer's Mill Creek Canyon Earthworks (Kent, Washington, 1982): a 2.5-acre park that is also a stormwater detention dam [38].
- Does: the infrastructure sublime; respect, because the beauty does a job.
- Build: no chrome, no panels; one slow unlabelled passage along a scoured road at night, its distant lights real zones; then the landform shows that it computes.
- Check: zero interface in that passage; every light is a data point; switching off the computation leaves nothing.

## Read and set aside

- **Boullée's cenotaph for Newton (1784):** a 500 ft sphere whose pierced vault turns day into a starry night [44]. Overwhelming, but now a planetarium cliché.
- **Turrell's Roden Crater:** about 1.3 million cubic yards moved to reshape a crater bowl for seeing the sky [45]; perception, not transport.
- **Islamic pattern:** quasi-crystalline girih (Lu and Steinhardt, 2007; Darb-e Imam, 1453) [46]; at least 5,000 muqarnas cells in the Alhambra's Dos Hermanas dome [47]. Infinity sits badly with a finite, counted mass.
- **Light and data as material, and the critique.** Eliasson's Weather Project (2003–04): about two million visitors lay down to watch themselves in a mirrored ceiling; Brian O'Doherty called viewers "intoxicated with their own narcissism" [48]. Anadol's Unsupervised (MoMA, 2022) mapped 138,151 collection records in 1,024 dimensions [49]; a "lava lamp" jibe by Jerry Saltz is UNVERIFIED. The critique that matters: the viewer cannot read the data back, so it becomes weather. Ikeda aims to "materialise pure data" at "the thresholds of our perceptions" [50]; we add a modeller's rule: everything visible can be checked.
- **Film.** On Lawrence of Arabia's 65 mm format, wide-screen "flutter" pushed directors toward diagonal moves and long takes over quick cuts [53]: scale asks for slowness. The 1:4:9 monolith of 2001 (Clarke's ratio [51]) is too recognisable; Kubrick's "nonverbal" interview is UNVERIFIED. Woman in the Dunes (Teshigahara, 1964; camera Hiroshi Segawa; music Tōru Takemitsu): Ebert: "There has never been sand photography like this"; the score mocks rather than underlines [52]. Take the macro of sand and the refusal to underline.
- **Other territories:** thread networks and D'Arcy Thompson's grids (LIFE); Ise's rebuilding and Isozaki's *ma* (TIME). Not used. Not re-read, so UNVERIFIED: Nervi's isostatic ribs, Scarpa, Zumthor's *Atmospheres* headings, Frei Otto's sand experiments.

## Traps

- Quotations: the monolith, the mirrored sun, the starry dome, the raked Zen garden as screensaver.
- Toy traffic: Burden's Metropolis II (1,080 gravity-driven cars, up to 100,000 an hour [54]) is wonderful and literal; small cars would make a diorama.
- Data weather: imagery from data that cannot be read back.
- Sacred imagery: no mandala, sandpainting or glyph is reproduced; only the acts (lay down, sweep, return).
- Nothing from Dune.

## What this means for our option

1. **One sand world, cut and fill only** (P1, P2). One heightfield plus N grains; every road, figure and work is a cut whose sand sits in a berm or heap beside it; surface marks only where grains really moved. A debug view proves total cut = total fill.
2. **Low light in the visitor's hand** (P10, P2). Default sun about 6–12° high; dragging the sky moves it. Roads draw themselves only at low sun; cones cast shadows out, pits hold them in.
3. **Two numbers, never more** (P3, P11). Small, in one corner: the grain count, fixed and read from the GPU; total haul in grain-kilometres, falling as the plan converges.
4. **Convergence as a Lightning Field** (P7). One hairline rod per zone; tip = modelled ÷ target total; row and column passes settle them onto the plane at 1.0, with pass and largest error printed. Strand 4 confirms the quantity.
5. **Dunes as potentials, only where true** (P8). If strand 4 confirms, dune height comes from the potentials and grains roll down the transport rays; elsewhere the word "approximation" appears.
6. **The descent is the spine** (P16, P6, P20). God view as pattern → down the visitor's own road cut at grain-eye, a night drive whose few lights are real zones → a chamber under the sand with the works and the code → return. Light and sound narrow with depth.
7. **The visitor's cut is their mark** (P13, P4, P17). A drag moves grains aside, adds a cheaper link and re-solves the plan; the cut and one grain keep the accent colour and persist (localStorage).
8. **Every grain answers** (P4). Picking any grain opens its record; if one grain is many trips, it says the number.
9. **The six works are verbs** (P15). Each is the same grains performing one true verb into the work's real geometry from `data/plate-*.js`. The list of verbs is the index, beside the quiet link to `plain.html`.
10. **The hidden kilometre** (P5). The dozen lines of balancing code sit at the surface; a shaft descends into the cost matrix and the network's links.
11. **Sound as grains** (P18). Granular Web Audio follows the moving sand; silence at convergence; off by default, one mute.
12. **Palette** (P17). Sand, shadow, one sun, one accent for the visitor only. No glass, glow or gradient.
13. **Return as a sweep** (P14). The end sweeps all grains home along the reverse plan; the count is unchanged; the visitor keeps their grain's record.
14. **Never all at once** (P19). Place the six works so that no view holds them all; rest the camera on the skeleton of the void.

## Sources

All read 2026-12-20.

1. Double Negative (artwork), Wikipedia, https://en.wikipedia.org/wiki/Double_Negative_(artwork)
2. Levitated Mass, LACMA press page, https://www.lacma.org/press/levitated-mass
3. Desert Breath, Wikipedia, https://en.wikipedia.org/wiki/Desert_Breath
4. C. Jobson, "Desert Breath", Colossal, 20 Feb 2014 (photograph viewed), https://www.thisiscolossal.com/2014/02/desert-breath-a-monumental-land-art-installation-in-the-sahara-desert/
5. The New York Earth Room, Dia page and brochure, https://www.diaart.org/visit/visit-our-locations-sites/walter-de-maria-the-new-york-earth-room-new-york-united-states
6. J. Weiss, "Preservation: Walter De Maria's Earth Room", Artforum (paywalled; abstract), https://www.artforum.com/features/jeffrey-weiss-preservation-walter-de-marias-earth-room-512524/
7. The Vertical Earth Kilometer, Dia (abstract), https://www.diaart.org/visit/visit/walter-de-maria-the-vertical-earth-kilometer-kassel-germany
8. The Lightning Field, Dia (page and photograph viewed), https://www.diaart.org/visit/visit-our-locations-sites/walter-de-maria-the-lightning-field
9. Smarthistory, The Lightning Field, citing De Maria, Artforum, April 1980 (abstract), https://smarthistory.org/?p=15776
10. Felix Gonzalez-Torres Foundation, works list (abstract), https://www.felixgonzalez-torresfoundation.org/exhibitions/collection-installation2/works
11. Tate press release, The Unilever Series: Ai Weiwei, https://tate.org.uk/press/press-releases/unilever-series-ai-weiwei
12. Maya Lin, "Making the Memorial", New York Review of Books, 2 Nov 2000, https://www.nybooks.com/articles/2000/11/02/making-the-memorial/
13. UCL News, Altar Stone, Aug 2024; Clarke et al., Nature 632, 570–575 (abstract), https://www.ucl.ac.uk/news/2024/aug/stonehenge-altar-stone-came-scotland-not-wales
14. Chacoan Roads, US National Park Service, https://www.nps.gov/chcu/learn/historyculture/chacoan-roads.htm
15. Friedman, Sofaer and Weiner, "Remote Sensing of Chaco Roads Revisited", 2017 (abstract), https://www.cambridge.org/core/product/95BBDE6BA4A222A2A18A771DD5F54927/core-reader
16. Nazca Lines, Wikipedia, https://en.wikipedia.org/wiki/Nazca_Lines
17. University of Bristol news, Nazca labyrinth, 2012, https://bristol.ac.uk/news/2012/8983.html
18. Church of Saint George, Lalibela, Wikipedia (abstract), https://en.wikipedia.org/wiki/Church_of_Saint_George,_Lalibela
19. Chand Baori, Wikipedia, https://en.wikipedia.org/wiki/Chand_Baori
20. "A Saint and an Architect", Domus, 19 Sep 2007, and ArchDaily (abstracts), https://www.domusweb.it/en/architecture/2007/09/19/a-saint-and-an-architect.html
21. Catenary (Hooke), Wikipedia, https://en.wikipedia.org/wiki/Catenary
22. Church of Colònia Güell, Wikipedia, https://en.wikipedia.org/wiki/Church_of_Col%C3%B2nia_G%C3%BCell
23. Ernst Chladni and Sophie Germain, Wikipedia, https://en.wikipedia.org/wiki/Ernst_Chladni, https://en.wikipedia.org/wiki/Sophie_Germain
24. L. C. Evans, "Partial Differential Equations and Monge–Kantorovich Mass Transfer" (sections 1, 9, 11 read), https://math.berkeley.edu/~evans/Monge-Kantorovich.survey.pdf
25. Jantar Mantar, Jaipur, Wikipedia, https://en.wikipedia.org/wiki/Jantar_Mantar,_Jaipur
26. Sun Tunnels, Utah Museum of Fine Arts and Dia guide (abstract), https://umfa.utah.edu/sun-tunnels
27. Kahn Building, Kimbell Art Museum, SAH Archipedia (abstract), https://sah-archipedia.org/node/84831
28. Egyptian temple, Wikipedia, https://en.wikipedia.org/wiki/Egyptian_temple
29. Church of the Light, Wikipedia, https://en.wikipedia.org/wiki/Church_of_the_Light
30. Louis I. Kahn, Silence and Light: the lecture at ETH Zurich, 12 Feb 1969, Park Books (abstract), https://www.park-books.com/en/product/louis-i-kahn-silence-and-light/811
31. Luis Barragán, 1980 Pritzker acceptance speech (text extracted), https://www.pritzkerprize.com/sites/default/files/inline-files/1980_Acceptance_Speech.pdf
32. Arrival (film), Wikipedia, https://en.wikipedia.org/wiki/Arrival_(film)
33. Ryōan-ji, Wikipedia, https://en.wikipedia.org/wiki/Ry%C5%8Dan-ji; Van Tonder, Lyons and Ejima, Nature 419, 359–360 (abstract), https://www.nature.com/articles/419359a
34. Memorial to the Murdered Jews of Europe, Wikipedia (abstract), https://en.wikipedia.org/wiki/Memorial_to_the_Murdered_Jews_of_Europe
35. S. Wagstaff, "Talking with Tony Smith", Artforum, Dec 1966 (reprint read), https://www.kim-cohen.com/Assets/CourseAssets/Texts/Smith_Tony_NJT.pdf
36. Dallas-Fort Worth Regional Airport Project, 1966–67, Holt/Smithson Foundation, https://holtsmithsonfoundation.org/node/523
37. T. Zinguer, "History of the Sandbox", ACSA, on Smithson's Passaic essay (abstract), https://www.acsa-arch.org/chapter/history-of-the-sandbox-betweenthe-intimate-and-the-vast
38. Mill Creek Canyon Earthworks, Wikipedia, https://en.wikipedia.org/wiki/Mill_Creek_Canyon_Earthworks
39. Earthworks (engineering), "Mass haul planning", Wikipedia, https://en.wikipedia.org/wiki/Earthworks_(engineering)
40. Richard Serra, Verb List, MoMA (abstract), https://www.moma.org/collection/works/152793
41. Lehigh University news, sand mandala dismantling (abstract), https://news.lehigh.edu/sand-mandalas-dismantling-illustrates-impermanence-of-life
42. Xenakis and granular synthesis, iannis-xenakis.org, https://iannis-xenakis.org/en/?p=3702
43. Singing sand, Wikipedia, https://en.wikipedia.org/wiki/Singing_sand
44. M. Popova on Boullée, The Marginalian, 18 Mar 2021, https://www.themarginalian.org/2021/03/18/etienne-louis-boullee-newton-cenotaph/
45. Roden Crater, Wikipedia (abstract), https://en.wikipedia.org/wiki/Roden_Crater
46. Girih tiles and Darb-e Imam, Wikipedia, https://en.wikipedia.org/wiki/Girih_tiles, https://en.wikipedia.org/wiki/Darb-e_Imam
47. Muqarnas, Wikipedia, https://en.wikipedia.org/wiki/Muqarnas
48. The Weather Project, Wikipedia, https://en.wikipedia.org/wiki/The_Weather_Project
49. Refik Anadol, Wikipedia, https://en.wikipedia.org/wiki/Refik_Anadol
50. Ryoji Ikeda, datamatics, https://www.ryojiikeda.com/project/datamatics/
51. Monolith (Space Odyssey), Wikipedia, https://en.wikipedia.org/wiki/Monolith_(Space_Odyssey)
52. Woman in the Dunes, film and novel, Wikipedia, https://en.wikipedia.org/wiki/Woman_in_the_Dunes, https://en.wikipedia.org/wiki/The_Woman_in_the_Dunes
53. Lawrence of Arabia (film), Wikipedia, https://en.wikipedia.org/wiki/Lawrence_of_Arabia_(film)
54. Metropolis II (sculpture), Wikipedia, https://en.wikipedia.org/wiki/Metropolis_II_(sculpture)
55. Gaspard Monge, MacTutor, https://mathshistory.st-andrews.ac.uk/Biographies/Monge/
56. Ralph Bagnold, Wikipedia, https://en.wikipedia.org/wiki/Ralph_Bagnold
