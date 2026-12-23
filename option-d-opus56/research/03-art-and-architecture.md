# Strand 3: art and architecture

Option D, TENSION. Researcher 3, 21 December 2026.

**How to read this.** Numbers in brackets are sources; the list at the end says how far I read each one. *Computed* means my own few lines on the real network (scripts in `_scratch/art/`). They rebuild the joints from `data/cover.js`: 31,727 joints, 35,787 cords, 16,253 km, one connected net. Strand 4 must recompute any number before it goes on screen. The pictures are in `research/03-look-tests.jpg`.

## 1. What I found that the seed does not say

1. **Held by one hand, Central Florida is a thread.** Lifted at downtown Orlando it hangs 168 km deep and is at most 223 cords thick (computed). Trap 1 is real.
2. **Turn it, and past one exact speed it opens.** A hanging cord that is turned slowly stays straight. Past a threshold it leaves the vertical; Kolodner proved where in 1955 [1]. For this net, taken as one rope with its true weight at each depth, the threshold is one turn in 10.3 minutes (computed; the same code returns Kolodner's 1.4458 for a plain cord). Slower, it stays a thread. Faster, it opens over your head.
3. **From underneath, the open net is a rose.** It is not a map and not a tree. Every city block hangs as a petal (frame 4). The reason is exact. On a street grid, the places one mile away by road make a diamond. Hanging turns the diamond into a circle, so straight streets bend into petals.
4. **The petals can be counted, and the count never changes.** 4,061, from each of six places I lifted it by (computed). It has to be so: loops = cords − joints + 1. The tip of each petal is the spot from which both ways to your hand are equally long. Lift by another place and the tips move. None appears and none is lost. (About 850 of them are slivers, such as the gap between two carriageways. Clean those out before printing a number; the constancy survives any cleaning.)
5. **Architects do not hold a net by a point. They hold it by an eye.** At Montreal in 1967 Frei Otto's net met its masts through eye-shaped rope loops filled with clear plastic, so daylight came in exactly where the net was held [3]. Do that here and look up from inside: the cords are an iris around a pupil of light (frame 2). One charge against round 1 was that nothing looks back. This does, and it is only good practice. The owner asked for something biomorphic: the rose and the iris are, and neither is an organism, so Option A's ground is safe.
6. **Cut the cord that carries the most, and almost nothing falls.** One cord beside the hand holds 59% of the net. Cut it: 61% of the joints drop, none by more than 967 m out of 168 km. Slack loops catch it. I cut 14 heavy cords, one at a time: no place was ever lost, and the worst fall was 14 km (computed). The famous rise uses the same mechanism: in Cohen and Horowitz's net both safety strings hang limp until the cut [7].
7. **One of the great thread rooms came from driving.** Lygia Pape explored Rio in a VW Beetle and likened herself to a spider spinning its web through the city. She carried the idea into *Ttéia 1C* [4]. Roads became threads became light.

## 2. The look tests

The same net in eight pictures (`03-look-tests.jpg`): up to 105,553 strands at 61 frames a second, 1440×900, on this machine's laptop GPU. They are tests, not designs. To look again, open `_scratch/art/hung3.html` on the local server and call `show({...})` in the console.

**Works.** Frame 1, inside the still thread: a silver shaft, very quiet. Frame 2, held by a ring: the iris. Frame 3, turned, close under the ring, one low light: the strongest; the big roads are bundles that flare where the light crosses them. Frame 4: the rose.

**Fails.** Thick trunks seen from far away turn back into a tree, which is Option A's picture and round 1's. The net spread flat and seen from below is the road map. From outside it is a wire tent. Cords that glow by themselves are the neon network everyone has seen.

The net is the same in all eight. What separates awe from cliché here is where you stand and where the light comes from.

## 3. Six honest ways to give the net room (trap 1)

| Way | Precedent | What you must admit | My verdict |
|---|---|---|---|
| Stop lifting while the edges still lie on the land | Otto's peaked tents [3]; strand 5's frames 1 to 3 | Nothing: it is true | Good for the rise. From outside, still a tent |
| Go inside the thread | Zumthor's chapel [16] | Strands drawn apart | A good first room |
| Hold it by a ring | Otto [3] | The ring's width is our choice (6 km across in frame 3) | Use it |
| Turn it | Kolodner [1]; a spinning skirt, whose sharp peaks come from the turning itself [2] | Time is speeded up. I kept each place on its compass bearing; a solver must settle that | **The strongest. Two searches found no net or road network opened this way** |
| Many hands | Gaudí's net of cords, hung from a ceiling [44] | No single home | For "we all pull" |
| Spread it flat and say so | The muqarnas plan [30] | Cords drawn up to 41% too long | It is the map. One glance at most |

## 4. Twenty candidate principles

For each: where it comes from, what it **does** to a person, the **build**, the **check**.

### Approach

**1. One cord first.** An Egyptian temple began with a cord stretched between two stakes; the rite is pictured from about 3000 BC, and late texts have the king sighting the stars as he does it [11]. India's oldest geometry books, the Śulbasūtras, are rules for laying out altars with a measuring rope [12]. In Shinto a hung straw rope is enough to set sacred ground apart [13].
**Does:** one line in the dark makes a place. **Build:** the first thing seen is one lit cord, for three seconds at most, then the vast thing. **Check:** a stopwatch. A writer was fired for making people wait.

**2. Hide what holds it.** Homer's Zeus boasts that he could haul up earth and sea on a golden rope, tie it to a peak of Olympus and leave them to "hang in space" [14]. Some thirteen centuries later Procopius reached for that same rope inside Hagia Sophia: the dome, he wrote, seems to hang by it from heaven [15].
**Does:** the eye climbs, finds no support, and supplies something enormous. **Build:** cords leave the frame or end in light. Never draw a hand, a hook or a ceiling. **Check:** no frame shows an anchor.

**3. Stand under it.** Heizer's slot in Los Angeles slopes down until you walk beneath 340 tons of rock [17]. Zumthor's field chapel is the hollow left by a tent of 112 tree trunks, dried by a three-week fire and pulled out, open to the sky [16]. Vicuña's quipus hang 27 m from the ceiling of Tate's Turbine Hall [18].
**Does:** danger, then shelter. **Build:** the camera lives below and inside; the outside view passes in seconds. **Check:** in nine frames of ten the net is overhead.

**4. The eye.** Otto's glazed loops [3]. Turrell sharpens the rim of his ceiling openings until the roof shows no thickness [19].
**Does:** the one place where the net is held is the one place light comes in, and it seems to look. **Build:** a knife-thin ring of daylight, cords radiating from it. **Check:** shown cold, people say "an eye". The page never says it.

### Scale

**5. One small thing against it.** In Kassel all you see of De Maria's *Vertical Earth Kilometer* is the end of a brass rod, five centimetres across; the rest goes one kilometre straight down [20]. Boullée's vast sphere for Newton holds a tomb and empty space [22]. The cinematographer of *Dune* says his trick is to put a person beside the thing, because nobody can judge size without a reference [21].
**Does:** the visitor becomes small without being insulted. **Build:** one human-sized light stays in frame, and the true depth is printed beside it. **Check:** cover the light with a thumb, and the size should vanish.

**6. Slowness is size.** Foucault's 67 m pendulum [23] takes 16 seconds to swing and return. The 70-foot swings in Ann Hamilton's hall [38] take nine. This net would take ten minutes (computed). Film crews slow a miniature by the square root of its scale to make it look big (a craft rule; I found only practitioners saying so [24]).
**Does:** the body reads length from time, before any number. **Build:** nothing large completes a sway in under 16 seconds, and the page says how much time is speeded up. The curve of a swaying chain is not a sine wave. It is the zero-order Bessel function, first met in this very problem (Daniel Bernoulli, 1732 [25]). **Check:** a watch.

**7. Leave it empty.** Barragán told Kahn to plant nothing in the court of the Salk Institute, and so to win the sky as its façade [49]. The designer of *Arrival* kept the inside of the ship bare of every gadget [50].
**Does:** makes a silence in which a small thing is loud. **Build:** two thirds of every frame stays black; one sentence at a time. **Check:** count the pixels.

### Material

**8. Lit like silk, not like neon.** Pape's threads are invisible until light finds them [4]. Spotlights cross them at an angle, and they come and go as you move [5]. In the museum's photograph each bundle flares in one sharp band and its ends vanish into black [6].
**Does:** you move your head to see more, and then you are inside it. **Build:** a loaded road is a bundle of parallel strands; the highlight is computed from the strand's direction (Kajiya and Kay, 1989 [26]); one light, low, from the side. A light at the visitor's own position flattened everything in my test. **Check:** when the camera and the net stop, the light stops.

**9. Straight is chosen, curved is not.** Sandback drew whole rooms with single lines of yarn, for what he called pedestrian space: plain, everyday, on the floor with you [27]. Hesse hung knotted rope from thirteen points and let it fall as it liked [28].
**Does:** two states that need no legend. **Build:** roads in use are straight and lit; slack roads hang in true curves, heavier and darker. No colour code. **Check:** hide the words. A stranger can point to the roads in use.

**10. Found, not drawn.** D'Arcy Thompson called the form of an object "a diagram of forces" [29]. At Otto's institute, wet wool threads, each a little longer than the straight way, fused into shared trunks: much less total road for a small detour [53]. An architect's lab was already drawing road networks with thread.
**Does:** people trust a shape that nobody designed. **Build:** no point placed by hand, no noise added to look organic; a real solver settles it in view. **Check:** switch gravity off, and the shape must go.

**11. The plan is the vault seen from below.** The earliest known muqarnas plan is a 50 cm gypsum plate from 13th-century Iran: the flat projection of a quarter of a hanging vault [30]. The lotus ceiling at Dilwara was photographed in the 1880s the same way, straight up [31]; it is the nearest building I found to our rose.
**Does:** recognition arrives as a shock. **Build:** near the end, for one second, from one exact point, the rose relaxes into the region they know. **Check:** any longer and it is the map.

### The relation of the parts

**12. Every knot holds the whole.** Indra's net has a jewel at every knot, each reflecting all the others [32]. Christopher Alexander wrote that "the city is not, cannot and must not be a tree" [9]. Lifted from my home, the city *is* a tree with me at the top. The real city is everybody's tree at once.
**Does:** pride, then humility. **Build:** lift twice, from home and from somewhere you have never been: two buildings, one count of petals. **Check:** the two pictures cannot be laid over each other; the number is the same. (Two mathematicians answered in 1976 that a city is not Alexander's semilattice either [10]. Use the thought, not the proof.)

**13. Slack is what catches you.** In a simulated spider web, removing up to a tenth of the threads left it able to carry 3 to 10% *more* [8]. In our net the heaviest cut costs less than a kilometre.
**Does:** the road nobody uses turns out to be holding you. **Build:** the first cut. Dread, a short fall, loops snapping straight one after another. **Check:** the drop shown is the computed drop.

**14. The cut opens.** Lucio Fontana titled his slashed canvases *Expectation* and saw the cut as a beginning, not a wound [33]. The last Inca rope bridge is rewoven every year [35], and the old one is cut loose and given to the river [34]. A Japanese garden closes a path more gently still: one stone, tied with rope, set on the way not to take [36].
**Does:** violence expected, release received. **Build:** the visitor closes a road by setting down a tied stone, not with scissors. Then a held breath of one to two seconds. Then the rise, slowly. **Check:** time the breath.

**15. Strangers arrive as tremor.** In Saraceno's net, more than 20 m up, each person's step changes the tension for all the others, and you sense them by vibration, as a spider does [37]. In Hamilton's hall 42 swings moved one white cloth through ropes and pulleys [39]. A visitor noticed that people on the swings could not see how their pulls added up [40].
**Does:** company without faces. **Build:** the morning is thousands of small pulls. You feel them as sway before you are told what they are. **Check:** take the others away, and the net goes dead.

**16. Only loaded cords sing.** Bill Fontana put sensors in the Millennium Bridge and played it as one huge string instrument [42]. Galileo's father hung weights on strings and found that an octave takes four times the weight [43].
**Does:** you hear load before you understand it. **Build:** pluck a road: its pitch comes from its length and the square root of its load. A slack road makes no sound. **Check:** four times the load, one octave.

**17. The works are the weights.** Gaudí hung small bags of lead shot, each weighed for its point, and his net took its shape from them [44]. In 1748 Poleni hung 32 unequal weights on a chain to learn whether the cracked dome of St Peter's was safe. It was [46]. That is a modeler's day: hang the string first, before anyone cuts.
**Does:** the portfolio is not pinned to this world; it is why the world has this shape. **Build:** the six works, 26 studies and three tools are small dark weights tied on at their real places. The net dips there. Take one in the hand and it opens. **Check:** remove a work, and the shape changes.

**18. Puppet or god.** Kleist, writing on marionettes in 1810: limbs are pendulums that follow one held centre, and perfect grace belongs only to a body with no self-awareness or with an infinite one, the puppet or the god [41].
**Does:** the hand that lifted becomes a knot that is pulled. **Build:** same net, same ring. First you hold it; then the camera passes down through the eye and you hang from it. **Check:** no cut between the two.

**19. Turn gravity, not the model.** *Ut pendet continuum flexile, sic stabit contiguum rigidum inversum*: what hangs as a limp line will stand, turned over, as a stiff arch (Hooke, 1675 [46]). In *Arrival* the crew reach the chamber through a corridor where gravity turns, a last leap of faith [50].
**Does:** takes away the floor. **Build:** only if it earns its place. Turned over, the still net is a needle, and strand 5's frame 6 is a hedge of thorns. I would not make this the climax. **Check:** render it before anyone writes it down.

**20. Show the rigging.** Visitors to Eliasson's sun at Tate could walk to the end of the hall and see how it was built [47]. The opposite case is Anadol at MoMA, which one critic called a carbon-hungry screensaver: spectacle that hides what the machine is doing [48].
**Does:** gives an awe that survives inspection. **Build:** one place to stand behind it all: the cord count, the few lines of the solver, what was speeded up, what was left out. **Check:** a specialist finds the cheat listed before they find the cheat.

## 5. Corrections and cautions

- **Gaudí.** The seed is right about "a church", but the popular version is wrong. The Sagrada Família was not modelled with hanging chains; only the Colònia Güell church was. He is also reported to have mocked the idea that threads *generate* shapes: they only test stability [45]. The mirror on the floor: one blog, UNVERIFIED. Sources disagree on the scale (1:10 or 1:15), so give none.
- **Central Florida has its own ancient cord.** 87 pieces of handwoven palm-fibre cloth, from people buried over 7,000 years ago in a pond near Titusville, came to light after a backhoe hit the site in 1982 [51]. Wikipedia says the machine was there to build a road across the pond, and that the road was then moved [54]; NOVA says only a housing development [55]. The road is UNVERIFIED until strand 5 finds the excavators' own report. If it holds, it is the best regional fact we have. It is a cemetery: name the cloth, show nothing.
- **The petals have a regional cause.** 53% of the length of non-freeway roads runs within 5 degrees of north-south or east-west; chance would give 11% (computed). Florida's first official survey dates from around 1824 [52], and the surveyor's tool was a 66-foot chain [56]. So "these petals were laid out with a chain" is likely, not proven: the one-mile spacing barely shows in my test.
- **Living practices** (quipu, shimenawa, Indra's net, the whirling of the Mevlevi): take the structure, never show the object.
- **Not ours to use:** coloured nets over city squares (Echelman), red thread rooms (Shiota, from memory), square gold columns (Pape).
- **One spinning rope is already light art** (Paul Friedlander, Daniel Palacios [57]). Ours must read as a net that opens, not as a rope that hums.
- Do not quote Foucault's invitation to see the Earth turn. I found no primary source.
- My net ignores one-way streets, and it measures distance, not time.

## 6. Looked at and left out

True to the seed, but each a weaker form of something above: Isler's frozen hanging cloths, Olivier's string models kept taut by hidden lead weights, Duchamp's dropped metre of thread, Gego's walk-in wire net, Hepworth's strings, Nervi's ribs along lines of stress, Xenakis's string glissandi that became a pavilion. Not opened: Scarpa, Ando, stepwells, Chaco, Stonehenge, Jantar Mantar. Most are instruments of the sun, which is Option C's ground.

## 7. What this means for our option

1. **Make the turn the gesture.** Lift: a thread. Turn: nothing, nothing, then it opens. An exact threshold under the visitor's own hand (finding 2). At 30 times real speed it falls at one turn in about 20 seconds. A possible sentence: *It is Central Florida, hung from the place where you live, and you turn it until it opens.*
2. **Put the visitor underneath before it opens** (principle 3). They should look up at the opening, never across at it.
3. **Hold the net by a ring and make the iris an early sight** (finding 5, frame 2). Say nothing about eyes.
4. **Bundles from near, petals from far, trunks from far never** (look tests). This one rule keeps us off the tree and off the map.
5. **One low side light and no glowing lines** (principle 8). Budget: about 100,000 strands ran at 60 frames a second here.
6. **Print one number that never changes:** the count of petals, 4,061 before cleaning. Lift from home, lift from anywhere: same count (finding 4). A mathematician will know it as the first Betti number of the road network, and can check it.
7. **Let the visitor touch the tip of a petal:** *From here, both ways home are the same length.* It is a real place, and it moves when home moves (finding 4).
8. **Plan two cuts.** First: they expect ruin, it falls less than a kilometre, slack roads catch it (finding 6). Second, with everyone pulling: it rises, if strand 4 finds a road whose closing helps. If none exists, the first cut still stands on real data.
9. **Close roads with a tied stone, then hold the breath** (principle 14).
10. **Tie the works on as weights at their real places** (principle 17), so a recruiter finds them by going where the net dips.
11. **Nothing vast moves in under 16 seconds, and the page prints its time scale** (principle 6).
12. **Sound only from loaded cords** (principle 16): when a road closes, the others change pitch.
13. **Pass through the ring once, without a cut** (principle 18): that is the reversal, from the hand to the knot.
14. **One possible sequence.** Approach: a single lit cord, three seconds. Threshold: inside the still thread, the eye above. Chamber: the turn, the rose overhead. Revelation: the two cuts. Return: down through the ring, one second of the known map, then the rigging and the weights.

**For strand 4.** I treated the net as one rope. Do its branches open together, or one after another, the longest first? If one after another, the opening is a slow unfurling, and that would be better still.

## Sources

All read 21 December 2026. **O** = opened and read, or looked at. **X** = seen only as an extract in search results; confirm before quoting.

- **[1]** The heterogeneous helicoseir, arXiv 2202.13476 (states Kolodner's 1955 theorem and 1.4458). https://ar5iv.labs.arxiv.org/html/2202.13476 · O
- **[2]** Guven, Hanna, Müller, Whirling skirts and rotating cones, New J. Phys. 15 (2013), abstract. https://arxiv.org/abs/1306.2619 · O
- **[3]** L. Glaeser, The Work of Frei Otto, MoMA 1972, pp. 107 to 109. https://assets.moma.org/documents/moma_catalogue_2662_300299029.pdf · O
- **[4]** Kunstsammlung NRW, Lygia Pape: The Skin of ALL, exhibition guide 2022. https://www.kunstsammlung.de/press/Lygia_Pape_Skin_of_ALL_Exhibition_Guides_EN_Digital.pdf · O
- **[5]** ArtReview, Lygia Pape: Weaving Space Into Thought. https://artreview.com/lygia-pape-weaving-space-into-thought/ · O
- **[6]** Moderna Museet, Lygia Pape (photograph of Ttéia 1C). https://www.modernamuseet.se/stockholm/en/exhibitions/lygia-pape/ · O
- **[7]** Cohen and Horowitz, Nature 352, 699 (1991). https://astro.pas.rochester.edu/~aquillen/phy141/lectures/pdfs/CohenHorowitzNature1991.pdf · O
- **[8]** Cranford et al., Nature 482, 72 (2012). https://pugno.dicam.unitn.it/NP_PDF/175-NATURE12-spidersilk-web.pdf · O
- **[9]** C. Alexander, A City is Not a Tree (1965). https://www.patternlanguage.com/archive/cityisnotatree.html · O
- **[10]** Harary and Rockey, A City is Not a Semilattice Either (1976). https://ideas.repec.org/a/sae/envira/v8y1976i4p375-384.html · O
- **[11]** Miranda, Belmonte, Molinero, Uncovering Seshat (2008). https://e-journals.ku.lt/journal/AB/article/1250/file/pdf · O
- **[12]** MacTutor, The Indian Sulbasutras. https://mathshistory.st-andrews.ac.uk/HistTopics/Indian_sulbasutras/ · O
- **[13]** Encyclopedia of Shinto, shimenawa. https://d-museum.kokugakuin.ac.jp/eos/detail/?id=9616 · O
- **[14]** Homer, Iliad 8.18 to 27. https://americanliterature.com/author/homer/book/the-iliad/book-8-battlefield and https://poetryintranslation.com/PITBR/Greek/Iliad8.php · O
- **[15]** Procopius on Hagia Sophia (Mango's translation; its note 98 points to Iliad 8.19). https://projects.mcah.columbia.edu/medieval-architecture/htm/or/ma_or_gloss_proko.htm · O
- **[16]** NRW Skulptur, Brother Klaus Field Chapel. https://nrw-skulptur.net/en/skulptur/bruder-klaus-feldkapelle/ · O
- **[17]** LACMA, Levitated Mass. https://www.lacma.org/press/levitated-mass · O
- **[18]** Tate, Cecilia Vicuña: Brain Forest Quipu. https://www.tate.org.uk/whats-on/tate-modern/cecilia-vicuña · O
- **[19]** Perkins Eastman, Giving Flight to a Skyspace. https://www.perkinseastman.com/insights/giving-flight-to-a-skyspace/ · O
- **[20]** Dia, The Vertical Earth Kilometer. https://www.diaart.org/visit/visit/walter-de-maria-the-vertical-earth-kilometer-kassel-germany · O
- **[21]** PetaPixel, How the Dune: Part Two cinematographer makes everything look so big. https://petapixel.com/2024/03/14/how-dune-part-two-cinematographer-makes-everything-look-so-big/ · O
- **[22]** Public Domain Review, Designing the Sublime. https://publicdomainreview.org/essay/designing-the-sublime/ · O
- **[23]** J. Sommeria, on Foucault, C. R. Physique (2017); the swing time is my own sum. https://comptes-rendus.academie-sciences.fr/physique/item/10.1016/j.crhy.2017.11.003.pdf · O
- **[24]** Cinematography.com, Shooting miniatures. https://cinematography.com/topic/10575-shooting-miniatures/ · X
- **[25]** ProofWiki, Bernoulli's Hanging Chain Problem. https://www.proofwiki.org/wiki/Bernoulli%27s_Hanging_Chain_Problem/Historical_Note · X
- **[26]** Kajiya and Kay, Rendering Fur with Three Dimensional Textures (1989). https://history.siggraph.org/learning/rendering-fur-with-three-dimensional-textures-by-kajiya-and-kay · O
- **[27]** Fred Sandback Archive, Remarks on My Sculpture. https://www.fredsandbackarchive.org/texts-1986-remarks · O
- **[28]** Whitney, Eva Hesse, No title, 1970. https://whitney.org/collection/works/5551 · O
- **[29]** D'Arcy Thompson, On Growth and Form (1917), ch. 1. https://www.gutenberg.org/files/55264/55264-h/55264-h.htm · O
- **[30]** Dold-Samplonius and Harmsen, The Muqarnas Plate Found at Takht-i Sulayman (2005). https://pdfs.semanticscholar.org/ccd1/a65d2280fd66840163d82a1a106f5ca65f15.pdf · O
- **[31]** V&A, ceiling of the Luna Vasahi temple, Dilwara. https://collections.vam.ac.uk/item/O391977/ · O
- **[32]** Indra's net (citing Cook, Hua-yen Buddhism). https://en.wikipedia.org/wiki/Indra%27s_net · O
- **[33]** MoMA, Lucio Fontana, Spatial Concept: Expectation. https://www.moma.org/collection/works/79874 · O
- **[34]** NEH Humanities, Building a Bridge Without a Plan. https://www.neh.gov/humanities/2017/fall/feature/building-bridge-without-plan · O
- **[35]** UNESCO, Q'eswachaka bridge. https://ich.unesco.org/en/RL/knowledge-skills-and-rituals-related-to-the-annual-renewal-of-the-q-eswachaka-bridge-00594 · O
- **[36]** JAANUS, sekimori-ishi. https://projects.mcah.columbia.edu/jaanus/node/1454 · O
- **[37]** Divisare, Tomás Saraceno, in orbit (other sources say 25 m). https://divisare.com/projects/234191-tomas-saraceno-in-orbit · O
- **[38]** artcritical, Ann Hamilton at the Armory. https://artcritical.com/2012/12/20/ann-hamilton/ · O
- **[39]** Park Avenue Armory announcement, the event of a thread. https://museumpublicity.com/2012/11/21/park-avenue-armory-announces-ann-hamilton-the-event-of-a-thread/ · O
- **[40]** A visitor's account of the event of a thread. https://oss.adm.ntu.edu.sg/sng093/inspiring-interactive-art-the-event-of-a-thread/ · X
- **[41]** Kleist, On the Marionette Theatre. https://libcom.org/library/marionette-theatre-heinrich-von-kleist · O
- **[42]** Tate, Bill Fontana: Harmonic Bridge. https://www.tate.org.uk/whats-on/tate-modern/bill-fontana-harmonic-bridge · O
- **[43]** Linda Hall Library, Vincenzo Galilei. https://www.lindahall.org/about/news/scientist-of-the-day/vincenzo-galilei/ · O
- **[44]** The Gaudí Crypt, Colònia Güell. https://www.gaudicoloniaguell.org/en/cripta-gaudi/ · O
- **[45]** Form Finding Lab, Sagrada Família: the structure sometimes misunderstood (after J. Tomlow). https://formfindinglab.wordpress.com/2016/01/13/sagrada-familia-the-structure-sometimes-misunderstood/ · O
- **[46]** Block, DeJong, Ochsendorf, As Hangs the Flexible Line, Nexus 8 (2006). https://web.mit.edu/masonry/papers/block_dejong_ochs_NNJ.pdf · O
- **[47]** Studio Olafur Eliasson, The weather project. https://olafureliasson.net/artwork/the-weather-project-2003/ · O
- **[48]** e-flux Criticism, Refik Anadol's Unsupervised. https://www.e-flux.com/criticism/527236/refik-anadol-s-unsupervised · O
- **[49]** Salk Institute, virtual architecture tour. https://www.salk.edu/about/visiting-salk/virtual-architecture-tour/ · O
- **[50]** Below the Line, production design of Arrival. https://mande.net/btl/awards/contender-production-design-arrival · O
- **[51]** The History Center, Windover. https://www.thehistorycenter.org/?p=6300 · O
- **[52]** LABINS, Florida survey data. http://www.labins.org/survey_data/ · O
- **[53]** P. Schumacher, Parametricism (on Otto and M. Kolodziejczyk's wool threads). https://patrikschumacher.com/parametricism-a-new-global-style-for-architecture-and-urban-design/ · O
- **[54]** Wikipedia, Windover Archeological Site. https://en.wikipedia.org/wiki/Windover_Archeological_Site · O
- **[55]** NOVA, America's Bog People. https://www.pbs.org/wgbh/nova/bog/america.html · O
- **[56]** University of Wisconsin Extension, on Gunter's chain. https://forestry.extension.wisc.edu/files/2023/05/fem_045.pdf · O
- **[57]** On Friedlander: https://thingsworthdescribing.com/2013/04/11/kinetic-light-sculptures-by-paul-friedlander-scientific-artist/ and on Palacios: https://mymodernmet.com/daniel-palacios-waves/ · X

Could not open: a physics-society page on Vincenzo Galilei and an article on Isler (bot checks, not bypassed); the Smithsonian page on the Inca bridge (refused).
