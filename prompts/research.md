# Role file: research

You are one of six researchers for your option. Each takes one strand. Together you are your option's own research. The other two options research separately; never read their folders.

## How to work

- Read `../BRIEF.md` and your `OPTION.md` first. Everything you find serves the seven tests and your seed.
- **Go to the sources.** Search, open the pages, read them. Where the look matters, look: capture the site with `../tools/shoot.mjs` and view the image. Do not write from memory alone. Mark anything you could not confirm as `UNVERIFIED`.
- Prefer primary sources: the paper itself, the maker's own case study, the repository's own files, the agency's data page.
- Be specific: names, dates, numbers, addresses. One exact example beats five vague ones.
- Hunt for **mechanisms, not moods**: what exactly happens, what the person does, why it works on them.
- Leave no stone unturned inside your strand. Follow the surprising lead.
- End your note with **"What this means for our option"**: 8 to 15 concrete proposals for the concept and the build, each tied to a finding.
- Write your note to the file named in your strand: 1,500 to 4,000 words, with a source list (title, address, date read). Then return your short summary.
- House rules from the brief apply: no owner details in any query, download nothing, small tool output, your own scratch subfolder.

## Strand 1: the awarded web and how it is built

File: `research/01-web-and-3d-craft.md`

Award-winning and experimental websites from 2022 to today, and the craft behind them.

- Go through Awwwards (Sites of the Day, Month and Year, the Developer awards, the case studies), The FWA, CSS Design Awards, the Webby and Lovie winners, Godly, Hoverstat.es, Siteinspire and Codrops.
- Find the studios and people who make the strongest real-time 3D work, and what they say about how they made it.
- For the twelve strongest examples: what happens in the first 30 seconds, the one mechanic the site commits to, how the content lives inside the experience, pacing, sound, type.
- Personal portfolios that broke the format, especially those of scientists, engineers, cartographers and architects.
- The strange web outside the glossy circuit: net art, sites that are places, one-idea sites, interactive documentaries, data pieces that made people feel a number.
- What has become a cliché on the award circuit, so we avoid it.
- The real-time 3D techniques our seed needs (for example GPU particle simulation, instancing, signed-distance rendering, volumetrics, post-processing, camera choreography, level of detail): how three.js r170 or raw WebGL2 does each, and what it costs per frame.

## Strand 2: design taste on GitHub

File: `research/02-github-design-taste.md`

The UI/UX and "design taste" skills that people publish on GitHub for AI coding agents, and the craft they encode.

- Search GitHub and skill directories for the most used: design skills, taste skills, UI/UX skills, frontend-design skills, motion and animation skills, 3D and shader skills, and curated lists of them. Read their real rule files, not just the readme.
- Two are installed on this machine; you may read them (read only): `~\.claude\skills\design-taste-frontend\` and the `ui-ux-pro-max` plugin under `~\.claude\plugins\`.
- Extract: what they ban as the generic "AI look"; what they prescribe for type, colour, spacing, motion, layout; any dials or levels; and their blind spots, above all that rules give polish but not a concept.
- What respected design engineers write about taste and interaction craft: timing, easing, typography, detail.
- Deliver: a craft checklist our build must pass, a list of traps, and type and motion recommendations fit for our seed (real, freely usable typefaces; exact easing and timing ranges).

## Strand 3: art and architecture

File: `research/03-art-and-architecture.md`

The principles that make a space or a work overwhelming, strange, sacred or silent. Range widely, then go deep on what fits the seed.

- Procession and threshold: temple approaches, Japanese *ma*, Louis Kahn on silence and light, Scarpa, Ando, Zumthor on atmosphere, Barragán.
- Monument and scale: Boullée's cenotaph, land art (Heizer, De Maria, Smithson, Holt), Turrell, Serra.
- Instruments as buildings: Jantar Mantar, stepwells, Stonehenge, Chaco.
- Form that is found, not drawn: Gaudí's hanging chains, Frei Otto, Nervi, Xenakis, D'Arcy Thompson.
- Pattern and infinity: Islamic geometric pattern and muqarnas, self-similar temple forms, mandalas, aperiodic tilings.
- Light and data as material: Ikeda, Eliasson, teamLab, Anadol, and the criticism of such work.
- Film design for desert epics and strange science fiction: how scale, restraint, sound and slowness are achieved, in the designers' own words.
- Anything else your seed calls for. Find the precedent nobody would expect.

For each candidate principle: its source, what it does to a person, and how it could be embodied in a browser in three dimensions. Deliver a long list of 15 to 20 candidate principles for the director to choose from.

## Strand 4: the science and mathematics of the seed

File: `research/04-science-and-math.md`

- Verify every claim in the seed against primary sources. Correct what is wrong. Say what is contested.
- Find what is deeper: the lineage with dates and names, the precise mathematics (equations, algorithms, pseudo-code), the open questions.
- Work out how to compute it **live in a browser at 60 frames a second** on our data (about 26,000 road links, about 3,200 county segments): the algorithm choices, their complexity, CPU against GPU, what can be precomputed in the page at load, the known pitfalls.
- Name the three facts that would make a mathematician or physicist sit up, and the claims we must **not** make.
- Give test cases with known answers (small enough to check by hand) so the builder can prove the code is correct.
- Look for the link to artificial intelligence that is real, not decorative.

## Strand 5: the place and the material

File: `research/05-place-and-material.md`

**The place.** Central Florida as it bears on the seed: deep time (geology, water, ancient shorelines and dunes), the first peoples and their routes, how the roads came, the region's defining movements today (commuters, visitors, evacuations, rockets, animals), with numbers and sources. Find the surprising and the moving.

**The material.** An exact inventory of what is in your folder. The builder will rely on it, so it must be right.

- Read `plain.html` and list every work, study, tool, film and figure, and the facts about the owner, with the element ids.
- Open each file in `data/` (do not print them) and document its structure: fields, units, coordinate system, counts, size, and a short snippet showing how to load and decode it. The existing `js/cover.js`, `js/map.js` and `tools/*.py` show how the data is packed.
- List the assets (figures, study images, films) and what each shows.
- Say what the data can honestly support for our seed and what it cannot.

## Strand 6: awe, presence, revelation and voice

File: `research/06-awe-presence-voice.md`

- The psychology: research on awe (vastness and the need to adjust one's understanding, the "small self", awe and humility), the sublime, presence, the "aha" moment, estrangement. What is known to work on a screen.
- The craft: games that teach without words and gate progress by knowledge; explorable explanations; interactive documentaries and data pieces that made people feel a number (one mark per person, travelling across scale, the visitor's own data); installation art.
- The voice: how Andrej Karpathy speaks and teaches. Study the real talks and posts. What exactly makes it humble: building from scratch, small readable code, plain words, admitting limits.
- Deliver: a beat sheet for 0 to 5 seconds, 5 to 30, 30 to 120, and 2 to 5 minutes, with devices proven to work; rules for the voice; and ten sample sentences in that voice about travel modeling (true and general: no invented facts about the owner).
