# Research strand 3: art and architecture

Option A, seed LIFE. Written 20 December 2026.

**How this was done.** 38 web searches, then about 85 pages opened directly once the shared search budget ran out. Seven screen captures made with `tools/shoot.mjs` were looked at; they are in `_scratch/research-3/`. I also looked again at round 1's `shot-desktop.png`. Modern sources are paraphrased. Anything not confirmed on a page I opened is listed in section 5.

## 1. The finding that should steer the rest

Round 1 was a glowing network on black, seen from above. The obvious picture for our seed, bright veins in a dark void, is the same picture. Saraceno's spider-web room (looked at: silver threads in glass frames, a black hall, one small lamp under each) shows how good the dark version can be. From above it would still read as round 1 in a new skin.

Five sources point the other way, and they agree:

- **In the 2010 Tokyo experiment, light was the terrain.** The mould avoids bright light, so the team lit the dish where mountains and lakes are, and the mould went round (Tero and colleagues, *Science* 327; National Geographic's report).
- **Kahn, Zurich, 12 February 1969:** light gives presence; matter is light that has been spent; the shadow belongs to the light.
- **The real organism is bright yellow on pale gel** (looked at Barnett's photographs). Thin sheets are lemon, thick veins amber to brown. Its colour is its thickness.
- **Boullée's cenotaph for Newton (1784) turns day inside out:** sunlight through holes in a 150 m shell makes a night sky within (looked at the section drawing). Egyptian temples, the sanctum at Khajuraho and Ando's Water Temple all make a visitor walk toward darkness to earn it.
- **The desert film the owner names is a bright film.** Its cameraman shot in real sun at Wadi Rum because no lamp could match it.

So: **a pale world with a dark heart.** The dish is a field of light, and water is the brightest thing in it. The organism is the only thing with colour, and the colour is spent light. Darkness exists in one place, inside the vein, and the visitor has to go there. This is principle 1. It is the single choice most likely to pass the template test.

## 2. Twenty candidate principles

Each gives the source, what it does to a person, how to build it in the browser in 3D, and a critic's check.

### Procession and threshold

**1. Light is the terrain; matter is spent light.**
- *Source.* Kahn's lecture "Silence and Light". Turrell, who treats light as a thing in itself and leaves the viewer watching their own seeing. Tero 2010. The Beer–Lambert law (Bouguer 1729, Lambert 1760, Beer 1852): light falls off exponentially with the depth of absorbing matter.
- *Does.* The eye stops reading a graphic and starts reading a substance.
- *Build.* A backlit gel plain. Ocean and lakes are pure light. Draw the organism's thickness into an off-screen buffer, then shade each pixel `exp(-k * thickness)` with a different `k` for red, green and blue. No glow.
- *Check.* Halve a vein's flow and it gets paler, not dimmer. Emissive materials on the organism: none. A real plasmodium also scatters light, so call this absorption-style shading, not a physical model.

**2. Darkness is earned.**
- *Source.* Egyptian temples: the floor climbs from the entrance to the sanctuary, light falls room by room, and the sanctuary, kept in total darkness, stands for the mound of creation. Kandariya Mahadeva (c. 1025–1050): three halls that rise, then a sanctum with almost no daylight. Rani ki Vav (Patan, 11th century): seven levels of stairs down 28 m toward water, an inverted temple. Ando's Water Temple (Awaji, 1991): a stair cut down through the middle of a lotus pond. His Church of the Light (1989): a wall at 15° makes you enter sideways.
- *Does.* The body knows it has crossed into somewhere that matters before the mind is told.
- *Build.* Five stations on one camera path: approach over the plain, the vein's mouth (the first dark thing on screen), the chamber inside, the rise through its opening, the return. Field of view, brightness and enclosure change at each.
- *Check.* Mean screen brightness at least halves at the threshold. No cut anywhere.

**3. *Ma*: the interval is designed.**
- *Source.* *Ma* (間) means gap or pause; the character is a gate with the sun, once the moon, in it. Isozaki's exhibition "MA: Space-Time in Japan" ran in Paris from 12 October to 11 December 1978. Ryōan-ji: 15 stones on 25 × 10 m of raked gravel. Van Tonder, Lyons and Ejima (*Nature* 419, 2002) ran a medial-axis transform on the empty gravel and found a branching tree whose trunk passes near the centre of the viewing hall. Shuffle the stones and it is gone. Barragán, accepting the Pritzker Prize in 1980, listed the words his profession had dropped: beauty, silence, serenity, amazement.
- *Does.* Tuned emptiness feels calm. Blank emptiness feels unfinished.
- *Build.* Most of every frame is unmarked gel. A beat of stillness before each event. Words appear only in the pauses.
- *Check.* Over 60% of pixels in each key frame carry no mark. The pauses can be timed.

**4. Hide, then reveal.**
- *Source.* Stroll gardens are made to be seen from a path with fixed stopping points. From the Ryōan-ji veranda at least one stone is always hidden. Borobudur (c. 780–833): walled galleries with 2,672 relief panels, then three bare circular terraces open to the sky. Lean's mirage shot in *Lawrence of Arabia* (1962): a rider stays a dot for most of two minutes.
- *Does.* The visitor assembles the whole in their own head, which is where revelation happens.
- *Build.* Open close and low on one advancing front. Withhold the overhead view and use it once.
- *Check.* No frame in the first 30 seconds shows the whole region.

### Monument and scale

**5. One small true thing against something vast.**
- *Source.* Boullée drew figures the size of commas at the foot of his sphere (looked at). Holt's *Sun Tunnels* (1973–76): four concrete pipes 18 ft long and 9 ft across; in the photograph one person stands beside them on an empty plain (looked at). Fraser: scale needs a human in the same frame. Smithson separated size from scale; scale is a relation.
- *Does.* Awe needs a ruler.
- *Build.* Let the owner's work be the ruler: the 3-mile Kennedy Boulevard corridor and the 4.5-mile Schofield area of influence (both figures are in `plain.html`), drawn at true size on the plain.
- *Check.* Every wide frame holds one thing of stated real size.

**6. The room is the cast of what lived there.**
- *Source.* Zumthor's Bruder Klaus Field Chapel (Wachendorf, 2005–07): 112 spruce trunks stood as a tent, concrete was rammed round them in 50 cm lifts to 12 m, a fire smouldered for three weeks, and the trunks came out. What remains is a charred, ribbed void open to rain. Heizer's *Double Negative* (1969): two cuts 30 ft wide and 50 ft deep, about 240,000 tons removed. The work is what is not there.
- *Does.* You stand inside an absence and read the thing that made it.
- *Build.* Inside the vein, model nothing by hand. Build the wall from the simulation's own flow paths, with one opening overhead.
- *Check.* Change the flow and the wall changes.

**7. It asks for a body and for time.**
- *Source.* De Maria's *Lightning Field* (1977): 400 steel poles over one mile by one kilometre, their tips in a level plane; visits are overnight, six people at most. Serra's *The Matter of Time* (1994–2005): the time of walking plus the time of remembering. McCall's *Line Describing a Cone* (1973): thirty minutes for a dot to become a cone of light that people walk into. Tarkovsky wrote of the pressure of time inside a shot.
- *Does.* What cannot be skimmed is taken seriously.
- *Build.* One continuous take. The visitor can feed and steer but cannot fast-forward. The mould's streaming reverses about every 100 seconds; at 60× a full cycle of about 200 seconds lasts 3.3 seconds, a resting breath. Print the time scale on screen like a map's scale bar.
- *Check.* Scrolling faster changes nothing. The pulse matches the printed scale.

### Instruments as buildings

**8. The instrument is the building.**
- *Source.* Jantar Mantar, Jaipur (1734): 19 masonry instruments; the great sundial stands 27 m high and its shadow moves about 1 mm a second, so time is watched with the naked eye. The Pantheon (c. 126 CE): one opening in the dome, a sphere of 43.3 m, a disc of light that tells the hour. Marey's smoke machine (1901): 58 threads of smoke that draw the air's path round an obstacle.
- *Does.* A reading you take yourself is believed.
- *Build.* No panels, tiles or charts. The real road network lies on the gel as a fine shadow. A vein on its shadow is agreement; a shadow alone or a vein alone is the disagreement. Numbers appear only where the visitor points.
- *Check.* Hide all text. The result is still readable.

### Form that is found, not drawn

**9. Found, not drawn.**
- *Source.* Hooke, published 1705: *ut pendet continuum flexile, sic stabit contiguum rigidum inversum* (as the cable hangs, so, turned over, the arch stands). Gaudí's 1:10 model for the Colònia Güell church: hemp cords and bags of lead, photographed and turned upside down. Frei Otto's Stuttgart institute (from 1964): soap films, sand, and wet threads that pull together into shared paths. D'Arcy Thompson (1917): form is a "diagram of forces".
- *Does.* A drawn curve reads as taste. A found curve reads as law.
- *Build.* No path placed by a designer anywhere in the world.
- *Check.* Search the code for hand-placed curves. Move one food source and the whole form shifts.

**10. Use thickens, neglect dissolves.**
- *Source.* Wolff: bone grows where it is loaded and is lost where it is not (a tennis arm, an astronaut). Thompson reads the struts of the femur as the stress lines of a crane. Nervi and Arcangeli's 1949 patent laid floor ribs along the lines of principal bending moment (Gatti Wool Factory, Rome). Tero's model: tubes with faster flow widen, slow ones vanish. Murray (1926): the cube of a vessel's radius equals the sum of the cubes of its branches; built transport routes rarely obey it.
- *Does.* Thickness becomes evidence.
- *Build.* Vein radius comes from computed flow and nothing else.
- *Check.* Plot radius against flow from the running page.

**11. Loops are life.**
- *Source.* Alexander, *A City is Not a Tree* (*Architectural Forum*, April 1965). In a tree, sets nest or stay apart. In a semilattice they overlap. On 20 elements a tree holds at most 19 further subsets; a semilattice can hold more than a million. Cities that grew are semilattices, planned ones are trees, and a tree cuts life apart. The 2010 paper measured the same quality as fault tolerance.
- *Does.* Gives the visitor something to lose.
- *Build.* A drag severs a vein. Flow reroutes where a loop exists. Where none does, the land beyond goes pale. Then make the same cut on the real network.
- *Check.* The cut test, on a case from strand 4 small enough to work by hand.

**12. The mass has a shape no member has.**
- *Source.* Xenakis. *Metastaseis* (1953–54): 61 players, no two with the same part; its sketch of sliding lines became the Philips Pavilion (1958). *Pithoprakta* (1955–56): 46 solo strings, each treated as a gas molecule under the Maxwell–Boltzmann distribution. The title means actions through probability.
- *Does.* The moment a crowd becomes a form is felt in the stomach. It is also what a travel model is.
- *Build.* Many small carriers of flow, each obeying one local rule. The vein is their sum.
- *Check.* Follow one carrier and learn nothing. Watch ten thousand and see the spine.

### Pattern and infinity

**13. Rule, not picture.**
- *Source.* LeWitt, 1967: "The idea becomes a machine that makes the art." Girih patterns: five tile shapes whose edges are not shown, only the lines drawn across them; at the Darb-i Imam shrine (1453) the result has the properties of a Penrose tiling (Lu and Steinhardt, 2007). The Hall of the Two Sisters at the Alhambra: at least 5,000 small cells combined by a few rules. The "hat" (Smith, Myers, Kaplan and Goodman-Strauss, 2023): one shape that tiles the plane and never repeats.
- *Does.* Seeing how little makes so much is the humility the owner asked for.
- *Build.* Show the twenty or so lines that grow the organism once, as the only formula in the world, with one constant the visitor can change.
- *Check.* The text shown is the text that runs.

**14. The pattern stays; the matter goes.**
- *Source.* Ise Shrine: rebuilt every 20 years since 690, for the 62nd time in 2013, next in 2033. Sand mandalas: weeks of work from the centre outward, then swept up and poured into a river. *Double Negative* went to its museum on condition that it be left to erode.
- *Does.* Loss makes attention. Recurrence makes belief.
- *Build.* Every visit grows from a new seed and dissolves at the end. What returns each time, the spine, is the claim.
- *Check.* Two loads never match frame for frame. The strongest links do.

**15. Levels of scale.**
- *Source.* Alexander's first property of living structure (*The Nature of Order*, 2002–04): a full range of sizes with small steps between neighbours. The 31 m tower of Kandariya Mahadeva carries a cluster of 84 miniature spires. Borobudur sets 72 pierced stupas round one.
- *Does.* The eye never falls into a gap, so the thing feels alive at any distance.
- *Build.* Veins in clear size classes from spine to hair, with new computed detail at each zoom.
- *Check.* Zoom ×3 three times. Each time there is something new and true.

### Light, data, and the people looking

**16. It answers you, and it keeps the mark.**
- *Source.* Haacke's *Condensation Cube* (1963–65): a sealed box of water that a visitor entering the room changes. Eliasson's *Beauty* (1993): a rainbow in mist that depends on where you stand. *Rain Room* (2012): the rain stops round your body. Penone (1968–2003): a cast of his hand grips a tree trunk and the tree grows round it. Long (1967): a line in a field made only by walking it. As few as 15 passes wear a path. Denes's *Tree Mountain* (1992–96): about 11,000 trees, each planted by one person, protected for 400 years.
- *Does.* Two different things: weather (it responds now) and scar (it remembers).
- *Build.* The hand is a lamp the organism avoids. Pressing leaves food. One scar per visit is kept in the browser and shown, dated, next time.
- *Check.* A return visit shows the mark.

**17. Legible, or it is a lava lamp.**
- *Source.* Anadol's *Unsupervised* at MoMA (2022–23) drew these reviews: Saltz under the headline *MoMA's Glorified Lava Lamp*, Davis under *An Extremely Intelligent Lava Lamp*, and Lossin, who called it a huge screensaver that hides what it costs and what it watches. O'Doherty on Eliasson's *Weather Project* (two million visitors): people drunk on their own reflection. *Rain Room* at MoMA: a three-hour queue for ten minutes. Ikeda's *data-verse* (2018–20) runs from atoms to the cosmos, and reviewers call his work an assault. teamLab renders its rooms live, not from a recording.
- *Does.* Spectacle without a question flatters and is forgotten.
- *Build.* Anything on screen can be asked what it is and answers with a datum and its source. Say plainly what the organism cannot know.
- *Check.* One still frame and one sentence explain the piece.

### Film

**18. Announce the vast with the small.**
- *Source.* The sound of *Dune* (2021): Mangini and Green made about 3,200 sounds, almost all from real recordings, and dropped a monster roar for a faint insect-like flutter that arrives before the creature. Vermette, who designed both films, works as the architect who has to live there (walls angled against wind, thick for cool) and says his director rejects anything already seen. The second film used Scarpa's Brion tomb as a location. Whitehurst on *Annihilation* (2018): the alien is a Mandelbulb, a form that is mathematical and reads as hallucination.
- *Does.* The mind builds something larger than can be shown.
- *Build.* Before the real network appears: one small sound, one hair-thin shadow. Argue every design choice from what the organism needs.
- *Check.* The loudest and brightest moments are not the revelation.

**19. Each vein a voice.**
- *Source.* Zumthor: a room gathers sound and gives it back, like an instrument. Cardiff's *Forty Part Motet* (2001): forty loudspeakers with one singer in each, so walking changes the choir. Saraceno wires webs so their tremors can be heard.
- *Does.* Sound gives a space a body, and makes where you stand a choice.
- *Build.* Off until chosen. Each large vein gets a voice made in Web Audio from filtered noise, its pitch tied to radius, placed in space round the camera.
- *Check.* Stop the simulation and there is silence.

**20. The dead metaphor, taken literally.**
- *Source.* Harris's film *Organism* (1975; 15 years of work, 20 minutes): Manhattan in time-lapse with its traffic arteries as a bloodstream. *Koyaanisqatsi* (1982) used his footage. Geddes studied under T. H. Huxley, then brought the region into planning under the mottos "diagnosis before treatment" and "conservative surgery". The legend on the owner's page already reads Freeway, Arterial, Collector.
- *Does.* The visitor sees that the trade has always called roads a body.
- *Build.* The few words on screen are the trade's own: arterial, collector, corridor, congestion, desire line.
- *Check.* Every label is a term found in the data or in `plain.html`.

## 3. Precedents nobody would expect

- **Tokyo, twice.** In 1960 Tange called the radial city a relic and drew Tokyo as a line across the bay, strung with transport loops like vertebrae, speaking of cells and metabolism. In 2010 a real organism drew Tokyo's railways.
- **Roads that ignore cost.** Kantner (1997) tested Chacoan roads against least-cost paths and found that in his study area almost none line up. A people with no pack animals or wheels built wide, straight roads toward buttes. The Great North Road runs about 50 km to a badlands canyon. Roads carry meaning as well as trips; an organism knows only cost.
- **A processional avenue on the St. Johns.** At Mount Royal, Putnam County, the Bartrams (1766) described an avenue about three-quarters of a mile long with raised banks, running from a mound to a pond.
- **The same rule at the largest scale known.** Burchett and colleagues (2020) gave 37,662 galaxies to a Physarum-inspired model and traced the cosmic web.
- **A building run by cells.** In Huyghe's *After ALife Ahead* (Münster, 2017) the growth of living cells in an incubator drove what visitors saw, and a shell's pattern opened a window in the roof.
- **An ocean that answers and is never understood.** In Lem's *Solaris* (1961) the science of the living ocean decays into cataloguing. That is the humility the seed needs.
- **Biomorphic is a word from 1935** (Grigson; Barr used it in 1936) for shapes that look alive. Ours has to be alive by process, not by look.
- **Artists already keep this organism.** Barnett has worked with it since 2008 and has groups of people act out its rules.

## 4. What this means for our option

Brackets give principle numbers.

1. **Pale world, dark heart** (1, 2). Backlit gel. Water as pure light, because light was the forbidden ground in the experiment. Organism shaded by absorption. Darkness only inside the vein. It must not read as sand, which is Option B's ground: keep it wet and glossy, with a meniscus at the rim. Strand 4 should confirm how strongly the mould avoids light, and at which wavelengths.
2. **No map for 30 seconds** (4, 5). Open low and close on one advancing front. Rise to the overhead view once, as the frame of the revelation.
3. **Two verbs: light and food** (16). Pointer or finger is a lamp the organism routes around. Pressing lays food at a real place.
4. **The works are the ruler** (5). Draw the 3-mile corridor, the 4.5-mile ring and the other study areas at true size. One person's work is a hair on the organism. That is the humility, shown and not said.
5. **The works are what it must reach** (6, 10). Each of the six works is a food source. Its vein leads to its chamber, where the real figure plates hang under the single opening.
6. **A shadow under the organism** (8). The real network as a fine shadow on the gel is the whole comparison, read by eye.
7. **The cut** (11). Let the visitor sever a link in the organism, then in the real network. This is what is at stake.
8. **Print the time scale** (7). Pulse at the real rhythm, compressed about 60× to a breath, and state the growth rate separately. Give a quiet key that goes straight to the works, so a recruiter is not held hostage.
9. **The rule on the chamber wall** (13). The running code, short, with one constant to change.
10. **New seed each visit; the spine returns** (14). Offer "grow it again". A sceptic can run the proof.
11. **One scar** (16). Keep one dated mark per visit in the browser.
12. **Sound from the simulation only** (12, 18, 19). Off by default. Voices tied to vein radius and placed in space. The real network is announced by something small. Silence at the threshold.
13. **A designed edge** (3, 15). The world ends at the dish rim and at the real coast. Nothing beyond.
14. **A key always one keystroke away** (17, 20). It says what each thing is and where it comes from, in the trade's own words, and links to `plain.html`.
15. **Roads carry more than cost** (section 3). Where organism and network disagree, say so, and say that the organism knows only cost. This is the honest opening for the answer to "what do I add?". The words must stay within what `plain.html` supports.

## 5. Not confirmed

- Otto's wool-thread models: the water-dipped models by Marek Kolodziejczyk at Stuttgart and the three network types (direct, minimal, least detour) were seen only in search summaries. The date 1991 and any slack percentage are `UNVERIFIED`.
- The Tokyo paper's "36 places" and "26 hours" come from Wikipedia and a search summary, not the paper. Strand 4 should confirm.
- Lean's lens is given as 430, 450, 482 and 500 mm by different sources; "nearly two minutes" has one source.
- Boullée's lamp for the night effect: sources disagree. The daytime stars are in the drawing.
- Water Temple: 1991 on Japan's tourism site, 1989 on Google Arts.
- *Tree Mountain*: 11,000 trees in most sources, 10,000 in two.
- Penone's cast is bronze on his own site, steel on Wikipedia.
- That David Smith, who found the hat, is a hobbyist: `UNVERIFIED`.
- Kahn's wording differs between published versions of the lecture; Tarkovsky's phrase and Saltz's headline were seen only in other writers' accounts.
- Sennett's claim that Harvey's circulation of the blood (1628) gave planners the words artery and vein: `UNVERIFIED`. Not used.
- Zumthor's nine headings in *Atmospheres*: only the line on sound (p. 29) was seen cited.
- Stonehenge's Altar Stone: its 2024 Scottish source is now disputed. Not used.

## Sources

All opened on 20 December 2026. "(summary)" means seen only as a search result's summary.

**The seed's own facts**
- Tero et al., Rules for biologically inspired adaptive network design, *Science* 327: https://pubmed.ncbi.nlm.nih.gov/20093467/ (summary)
- National Geographic, Slime mould attacks simulates Tokyo rail network: https://www.nationalgeographic.com/science/article/slime-mould-attacks-simulates-tokyo-rail-network
- ScienceDaily on the same paper: https://www.sciencedaily.com/releases/2010/01/100121141051.htm
- Physarum polycephalum: https://en.wikipedia.org/wiki/Physarum_polycephalum
- Heather Barnett, The Physarum Experiments (looked at): https://heatherbarnett.co.uk/work/the-physarum-experiments/
- Heather Barnett, Being Slime Mould: https://heatherbarnett.co.uk/work/being-slime-mould/
- UC Santa Cruz on Burchett et al. 2020: https://news.ucsc.edu/2020/03/cosmic-web/ (summary)
- Beer–Lambert law: https://en.wikipedia.org/wiki/Beer%E2%80%93Lambert_law
- Murray's law: https://en.wikipedia.org/wiki/Murray%27s_law
- Biomorphism: https://en.wikipedia.org/wiki/Biomorphism

**Procession and threshold**
- Pritzker Prize, Luis Barragán 1980: https://www.pritzkerprize.com/laureates/1980
- Ma (negative space): https://en.wikipedia.org/wiki/Ma_(negative_space)
- Festival d'Automne 1978 programme, MA: https://www.festival-automne.com/storage/medias/Publish__archive_pdf__FAP_1978_AP_01_JP_DDP.pdf (summary)
- Kahn, Silence and Light, Park Books edition: https://www.park-books.com/en/product/louis-i-kahn-silence-and-light/811 (summary)
- ArchDaily, Louis Kahn and the Power of Shadow: https://www.archdaily.com/362554/light-matters-louis-kahn-and-the-power-of-shadow
- Exploratorium, Turrell in his own words: https://annex.exploratorium.edu/lightandland/turrell-quotes.html
- Egyptian temple: https://en.wikipedia.org/wiki/Egyptian_temple
- Kandariya Mahadeva Temple: https://en.wikipedia.org/wiki/Kandariya_Mahadeva_Temple
- Rani ki Vav: https://en.wikipedia.org/wiki/Rani_ki_Vav
- Japan National Tourism Organization, Honpukuji: https://www.japan.travel/en/spot/491/ (summary)
- Church of the Light: https://en.wikipedia.org/wiki/Church_of_the_Light
- Ryōan-ji: https://en.wikipedia.org/wiki/Ry%C5%8Dan-ji
- Van Tonder, Lyons and Ejima, *Nature* 419: https://www.nature.com/articles/419359a (summary)
- Japanese garden: https://en.wikipedia.org/wiki/Japanese_garden
- Borobudur: https://en.wikipedia.org/wiki/Borobudur
- Bruder-Klaus-Feldkapelle: https://de.wikipedia.org/wiki/Bruder-Klaus-Feldkapelle
- Brion tomb: https://en.wikipedia.org/wiki/Brion_tomb
- Atmosphere (architecture and spatial design): https://en.wikipedia.org/wiki/Atmosphere_(architecture_and_spatial_design)

**Monument and scale**
- Étienne-Louis Boullée: https://en.wikipedia.org/wiki/%C3%89tienne-Louis_Boull%C3%A9e
- The Marginalian, Boullée's cenotaph, with the BnF drawings (looked at): https://www.themarginalian.org/2021/03/18/etienne-louis-boullee-newton-cenotaph/
- Dia, The Lightning Field: https://www.diaart.org/visit/visit-our-locations-sites/walter-de-maria-the-lightning-field
- Holt/Smithson Foundation, Sun Tunnels (looked at): https://holtsmithsonfoundation.org/sun-tunnels
- Holt/Smithson Foundation, Spiral Jetty: https://holtsmithsonfoundation.org/spiral-jetty
- Double Negative: https://en.wikipedia.org/wiki/Double_Negative_(artwork) and https://www.moca.org/visit/double-negative
- Guggenheim Bilbao, The Matter of Time: https://www.guggenheim-bilbao.eus/en/the-collection/works/the-matter-of-time
- Line Describing a Cone: https://en.wikipedia.org/wiki/Line_Describing_a_Cone

**Instruments as buildings**
- Jantar Mantar, Jaipur: https://en.wikipedia.org/wiki/Jantar_Mantar,_Jaipur
- Pantheon, Rome: https://en.wikipedia.org/wiki/Pantheon,_Rome
- Étienne-Jules Marey: https://en.wikipedia.org/wiki/%C3%89tienne-Jules_Marey
- Kantner, Ancient Roads, Modern Mapping, *Expedition* 39(3): https://www.penn.museum/sites/expedition/ancient-roads-modern-mapping/
- Solstice Project, Chaco Cosmology: https://solsticeproject.org/chaco-cosmology/
- Mount Royal (Florida): https://en.wikipedia.org/wiki/Mount_Royal_(Florida)

**Form that is found**
- Catenary (Hooke): https://en.wikipedia.org/wiki/Catenary
- Church of Colònia Güell: https://en.wikipedia.org/wiki/Church_of_Col%C3%B2nia_G%C3%BCell
- Frei Otto: https://en.wikipedia.org/wiki/Frei_Otto and https://www.pritzkerprize.com/laureates/2015
- ZKM, Frei Otto. Thinking by Modeling: https://zkm.de/en/exhibition/2016/11/frei-otto-thinking-by-modeling
- On Growth and Form: https://en.wikipedia.org/wiki/On_Growth_and_Form
- Wolff's law: https://en.wikipedia.org/wiki/Wolff%27s_law
- Halpern, Billington and Adriaenssens, The ribbed floor slab systems of Pier Luigi Nervi: https://collaborate.princeton.edu/en/publications/the-ribbed-floor-slab-systems-of-pier-luigi-nervi/ (summary)
- Alexander, A City is Not a Tree (full text): https://www.patternlanguage.com/archive/cityisnotatree.html
- A City is Not a Tree: https://en.wikipedia.org/wiki/A_City_is_Not_a_Tree
- Alexander, the fifteen properties: https://www.livingneighborhoods.org/ht-0/fifteen.htm
- Metastaseis: https://en.wikipedia.org/wiki/Metastaseis_(Xenakis)
- Pithoprakta: https://en.wikipedia.org/wiki/Pithoprakta
- Philips Pavilion: https://en.wikipedia.org/wiki/Philips_Pavilion

**Pattern and infinity**
- Artforum, LeWitt's Paragraphs on Conceptual Art: https://www.artforum.com/features/paragraphs-on-conceptual-art-211354/ (summary)
- Girih tiles: https://en.wikipedia.org/wiki/Girih_tiles
- Muqarnas: https://en.wikipedia.org/wiki/Muqarnas
- Kaplan, An aperiodic monotile: https://cs.uwaterloo.ca/~csk/hat/
- National Geographic on Ise Jingu: https://www.nationalgeographic.com/travel/article/this-japanese-shrine-is-torn-down-every-20-years (summary)
- Sand mandala: https://en.wikipedia.org/wiki/Sand_mandala

**Light, data and their critics**
- MOCA, Condensation Cube: https://www.moca.org/artworks/condensation-cube
- QAGOMA, Eliasson's Beauty: https://collection.qagoma.qld.gov.au/page/curators-perspective-beauty (summary)
- The Weather Project: https://en.wikipedia.org/wiki/The_Weather_Project
- Rain Room: https://en.wikipedia.org/wiki/Rain_Room
- Penone, the artist's catalogue: https://giuseppepenone.com/en/works/1250-continuera-a-crescere-tranne-che-in-quel-punto
- A Line Made by Walking: https://en.wikipedia.org/wiki/A_Line_Made_by_Walking
- Desire path: https://en.wikipedia.org/wiki/Desire_path
- Agnes Denes: https://en.wikipedia.org/wiki/Agnes_Denes
- Lossin, Refik Anadol's "Unsupervised", e-flux: https://www.e-flux.com/criticism/527236/refik-anadol-s-unsupervised
- Davis, An Extremely Intelligent Lava Lamp, Artnet: https://news.artnet.com/art-world/refik-anadol-unsupervised-moma-2242329 (summary)
- Studio International on Ikeda: https://www.studiointernational.com/ryoji-ikeda-review-180-studios-london-ear-shredding-eye-rending-fires-up-the-mind (summary)
- teamLab, Flowers in Layered Ultrasubjective Space: https://www.teamlab.art/w/flowers_layered/ (summary)
- Studio Tomás Saraceno, Webs of At-tent(s)ion (looked at): https://studiotomassaraceno.org/webs-of-at-tentsion/
- Tomás Saraceno: https://en.wikipedia.org/wiki/Tom%C3%A1s_Saraceno
- Skulptur Projekte archive, Huyghe: https://skulptur-projekte-archiv.de/en-us/2017/projects/186/
- MoMA, The Forty Part Motet: https://www.moma.org/collection/works/87291 (summary)

**Film**
- Dezeen, Vermette interview: https://www.dezeen.com/2024/03/19/dune-part-two-production-design-patrice-vermette-interview/
- Motion Picture Association, the Dune sound team: https://www.motionpictures.org/2022/03/dune-oscar-nominated-sound-team-on-sandworms-ornithopters-more/
- Inverse, Fraser interview: https://www.inverse.com/entertainment/dune-2-greig-fraser-interview
- American Cinematographer on Lawrence of Arabia: https://theasc.com/magazine/mar99/best/n1.htm (summary)
- A paper on Tarkovsky's long takes and "time-pressure": https://philarchive.org/archive/WITAHD (summary)
- The New Criterion, on Saltz's review of Anadol: https://newcriterion.com/generate-pdf.php?post_id=147239 (summary)
- VFX Blog, the visual effects of Annihilation: https://vfxblog.com/2018/03/12/mandelbulbs-mutations-and-motion-capture-the-visual-effects-of-annihilation (summary)
- Organism (1975 film): https://en.wikipedia.org/wiki/Organism_(1975_film)
- Koyaanisqatsi: https://www.wikipedia.org/wiki/Koyaanisqatsi (summary)
- Solaris (novel): https://en.wikipedia.org/wiki/Solaris_(novel)

**The city as a body**
- Patrick Geddes: https://en.wikipedia.org/wiki/Patrick_Geddes
- Kenzō Tange: https://en.wikipedia.org/wiki/Kenz%C5%8D_Tange
- Metabolism (architecture): https://en.wikipedia.org/wiki/Metabolism_(architecture)
