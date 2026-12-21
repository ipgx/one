# Strand 2: design taste on GitHub

What the published skill files know, what they cannot give us, and what we take. Option A (seed: LIFE). Everything was read on 20 December 2026. Rule files were read as raw files, not from readmes, unless marked. `UNVERIFIED` marks what I could not confirm at the source.

## 1. The short version

- The most used design skills are pattern police for web pages. They are good at it. They hold no rule for a three-dimensional world, and their own authors say they set a floor.
- All three round-1 screens sit inside looks these files already list as machine defaults. The files explain the rejection. They cannot produce the replacement.
- The obvious rendering of our seed (a black dish, one glowing vein colour, bloom, small mono labels) is one of the listed looks. That is the main trap for Option A.
- What transfers is narrower and more useful: fluid-interface rules for presence, a film rule for the camera, an image discipline from one shader skill, copy rules for the voice, and exact motion numbers.

## 2. What is starred, installed and used

| Skill (repository) | Stars; installs | What it is |
|---|---|---|
| `frontend-design` (anthropics/skills) | 210,175; 1.3M | One prose file: subject first, plan, self-review |
| `ui-ux-pro-max` (nextlevelbuilder) | 166,010; 525.3K. **Installed here, v2.15.0** | A searchable database: 80 styles, 192 product profiles, 74 font pairings, 53 three.js rows |
| `design-taste-frontend` (Leonxlnx/taste-skill) | 131,634; 921.4K. **Installed here, v2.5.1**; upstream 2.6.0 of 17 Dec 2026 | A kit: dealt layouts, palettes, moments, scenes, a browser checker and a gate |
| `impeccable` (pbakaus) | 128,838; 501.8K; v4.13.16 | 24 commands, 63 detector rules, a playbook for new work |
| `emil-design-eng` (emilkowalski/skills) | 66,981; 552.3K | Motion and interaction rules with numbers |
| `web-design-guidelines` (vercel-labs) | 1.0M installs | About 100 review checks |
| 3D and shaders | threejs-skills 5,461; shader-skills 1,375; MiniMax-AI/skills 14,025 | API manuals; one tested GLSL library |
| Lists | VoltAgent/awesome-design-md 143,239 | Brand look-alikes as files |

Stars: GitHub API. Installs: skills.sh all-time figures, read through a page summary. `ui-taste` (uizze.sh, 1.2M installs) is listed there; its rule file did not open: UNVERIFIED.

Page skills have 130 to 210 thousand stars; 3D and shader skills have 1 to 14 thousand. The home pages of the two most starred taste tools are a menu, a headline, buttons and a picture (captures in `_scratch/research-2/`).

## 3. What they ban as the machine look

1. **2025, the first list.** Anthropic's write-up of 12 November 2025 names the cause, distributional convergence (sampling drifts to the most probable design), and the look: Inter, Roboto, Arial and system fonts, purple gradients on white, predictable layouts. It admits the model then converged on a new favourite, Space Grotesk.
2. **Taste Skill v1** (undated in its changelog) bans Inter, violet, pure black, three equal cards and stock names. It then prescribes as premium: magnetic buttons, tilt cards, bento grids, liquid glass, perpetual micro-animations, staggered reveals, scroll hijack.
3. **Late 2026, the reversal.** Taste Skill 2.5 bans most of that arsenal: tilt, magnetic, glass, scroll reveals, scroll-jacking, carousels, bounce, loaders. Anthropic's current file lists five clusters of generated design: (1) cream ground, high-contrast serif, terracotta accent; (2) near-black ground with one acid-green or vermilion accent; (3) broadsheet hairlines; (4) the identical rounded card kit; (5) template chrome: tracked capital eyebrow, middle-dot strings, tinted near-black, a mono face for small data labels, an arrow glued to links, one accented headline word. Impeccable lists nearly the same looks and adds glowing edges to the dark one; its detector has rules named `kicker-above-heading`, `italic-serif-display`, `dark-glow`, `cream-palette`, `hero-metric-layout`. The LLM UI Smells gist (Taylor Finley; noted by Simon Willison on 7 December 2026) adds mono tactical labels, fake telemetry and context leakage: the page explaining its own build to the visitor. It also names the second-order trap: the tasteful cream-and-serif reaction is now an average too.

A measured mechanism sits behind this. Zhang and colleagues (2025) trace mode collapse to typicality bias in human preference data. Ban the first favourite and the mass moves to the second.

**Round 1 against these files** (by eye; no detector was run):

| Screen | Listed looks it matches |
|---|---|
| A (dark, mint lines) | cluster 2 with glow; serif headline with one italic coloured word; capital eyebrow; a big metric with a label; mono chips; arrows in both buttons |
| B (sand, rust lines) | cluster 1; capital mono labels; a strip of four figures; decorative coordinates; a caption that explains the drawing |
| C (navy, gold) | dark with glow; italic gold accent line; eyebrow; compass rings, orbiting discs, coordinates and figure numbers as furniture; particle waves |

All three share a menu bar, a theme switch and arrow buttons. All three laid a serif or display face over the owner's own Overpass. Fixing every listed tell would leave the same site. Impeccable's playbook makes the point in its own terms: a template skeleton stays a template whatever world is painted on it.

## 4. What they prescribe: numbers worth keeping

- **Type.** One or two families with fixed jobs (Anthropic, Taste). Body 16 px or more, line height 1.5 to 1.8, at most 62 characters, nothing under 13 px, sentence case, no tracked capitals (Taste). Display at most 6 rem, tracking no tighter than -0.04 em (Impeccable). Butterick: 15 to 25 px, line height 1.2 to 1.45, 45 to 90 characters. Tabular figures, curly quotes, a no-break space before a unit (Vercel, Krehel).
- **Colour.** Interface 90 to 95 percent neutral, one accent under 3 percent of a screen, ink never pure black, no violet (Taste). Light or dark chosen from the physical scene, never from the category (Impeccable).
- **Spacing.** One scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (Taste).
- **Layout.** One section per screen, equal edges, the hero alone on the first screen. Taste's own note says this comes from measuring 327 company sites. It is the genre median written as a rule, and the one part we must not import.
- **WebGL.** One renderer; pixel ratio capped (1.5 in Taste, 2 in ui-ux-pro-max); about 1.5 megapixels; noise, particles and ray marching at half resolution; a still under every canvas (Taste). Instancing from 50 repeats, no geometry made per frame, loop paused when hidden, reduced motion read live (ui-ux-pro-max).
- **Dials and levels.** Taste v1 and ui-ux-pro-max: variance, motion, density, 1 to 10 (v1 defaults 8, 6, 4). Taste 2.x deals instead: seeded draws with a history, never chosen by taste (2.6 draws from 56 site and 20 dashboard directions). Impeccable: four modes (Persuade, Operate, Read, Experience), commands that act as dials (`bolder`, `quieter`, `distill`, `overdrive`) and a dice roll over candidate worlds. Kowalski: a four-step frequency ladder that decides whether a thing may animate at all. No skill has a dial for truth, stakes or presence.

## 5. Blind spots

1. **Their makers say so.** Impeccable's floor file ends: "The floor holds mechanics, not direction." Its readme says it is strongest on interfaces that already exist. Taste Skill's opening aims at the site a good company would ship and rules out an art piece.
2. **Asked for our job, the installed tool returns round 1.** I ran ui-ux-pro-max's design-system search for a scientist's immersive 3D portfolio. It returned scroll-triggered storytelling (hook, three chapters, climax call to action), Brutalism, and Caveat with Quicksand. Its portfolio row prescribes three to five parallax layers and scroll reveals. Its biomimetic style is cellular pink, chlorophyll green, a four-second breathing loop and a 20 px blur. A community portfolio skill prescribes a hero formula and a call to action.
3. **No rule sees 3D.** Impeccable's 63 rules hold none for particles, WebGL, cameras or scroll scenes. The three.js skills are API manuals for r185 and r186; some advice does not fit our vendored r170 (no `Timer` in core, no GPU compute helper in `vendor/`).
4. **The lists contradict each other.** Outfit is recommended by Taste v1 and flagged by Impeccable. IBM Plex, Fraunces, Newsreader and Instrument Sans are dealt by Taste 2.5 and flagged by Impeccable. Kowalski's Apple file says start from the system font; three others ban the system look. Vercel asks for second person and title case; our brief asks for first person. Rules are local conventions. The brief wins.
5. **The best of them reaches for a concept and stops at a look.** Impeccable's new-work playbook is the strongest thing here. Name the mechanism in one sentence. Write down the category's usual page, its predictable opposite and the literal reading of the brief's own metaphor, and call all three the rut. Derive seven candidate worlds across at least three material families. Ask what a visitor would describe an hour after one screen, and fail it if the answer is a mood. But its world is a palette, type and composition for a page. None of these files asks what is true, what is computed, what the visitor changes, or what is revealed.

## 6. What design engineers add

- **Presence is response.** Apple's Designing Fluid Interfaces (WWDC 2018, session 803), carried into Kowalski's files: answer on pointer down; track the hand one to one, with no easing, while it is held; on release hand the velocity to a spring; start springs critically damped and allow about 0.8 damping only after a throw; resist softly at limits; let any motion be caught and reversed. Freiberg (2023): apply a gesture's effect from its first pixel, and let things be pleasant to fidget with.
- **Frequency sets duration.** Kowalski: seen 100 times a day, no animation; rare or first time, delight is allowed. Taylor's delight-impact curve says the same. Our experience is seen once, so its one great moment may be long. Its repeated acts may not.
- **The motivated move.** The smells gist borrows a film rule: a camera move must follow something that matters. In a 3D build this is literal.
- **Choreography.** One lead per event, one entrance per container, no uniform stagger, never block input (Kowalski).
- **The image.** gokayfem/shader-skills: make the picture readable before detailed (one dominant silhouette, strongest contrast at the focus, depth by value, saturation, atmosphere and scale; keep large forms still and animate small ones). Work in passes: shape, value, material, light, atmosphere, motion, performance. Debug by showing fields, not by guessing. Light in linear, tone map once, encode once, dither. No sine hashes. Measure median and 95th-percentile frame time on the richest camera path, and scale pixel count from measured GPU time inside a band.
- **Time.** Driscoll (2016) and Holmér (2024): `lerp(a, b, k)` per frame depends on frame rate; use `1 - exp(-lambda * dt)`. Fiedler (2004): step a simulation on a fixed interval with an accumulator and draw the blend.
- **The inner ear.** Craig (WebKit, 2017) lists the triggers: zooming and scaling, spinning, parallax, plane shifting, peripheral motion, constant motion near text. WCAG 2.2.2 requires a pause for anything that starts by itself and moves for more than five seconds beside other content.

## 7. Recommendations for our seed

### Type

The owner's `plain.html` is already set in one family: Overpass and Overpass Mono, loaded at run time from Google Fonts (Overpass 400, 600, 800, 900; Mono 400, 600). Overpass (Delve Fonts for Red Hat; SIL OFL 1.1 or LGPL 2.1) is modelled on Highway Gothic, the FHWA alphabet of United States road signs, first published in 1948. The owner chose the road's own letters. Keep them.

| Role | Stack | Why |
|---|---|---|
| Labels in the world, and the one voice | `Overpass, Bahnschrift, "DIN Alternate", "Franklin Gothic Medium", "Helvetica Neue", Arial, sans-serif`, weights 400 and 600 | The owner's face, so `plain.html` and the experience speak alike. On none of the flagged lists. A label in a moving scene has a road sign's problem: read in under a second at a small angle. The fallback keeps the lineage: Bahnschrift is Microsoft's 2017 digitisation of DIN 1451, the 1931 German road-sign standard, on Windows 10 and 11 |
| Code and aligned figures only | `"Overpass Mono", ui-monospace, "Cascadia Mono", Menlo, Consolas, monospace` | Mono is for real code and measurement (Impeccable; the gist), never a technical costume on labels |

- Use the identical link string `plain.html` uses: the cache is shared, nothing enters the project, no new third party appears. Self-hosting needs the owner's yes.
- Voice 18 to 20 px, line height 1.45 to 1.55, at most 62 characters. Labels 13 to 15 px, sentence case, tracking 0 to +0.02 em. `tabular-nums` on any number that changes; a no-break space before units.
- **No display type.** Nothing above 32 px (24 px on a phone), no weight above 600. The round-1 headlines ran to roughly 100 px (by eye). Small words make the humility test checkable.
- Never: Inter (present under `films/`, the most flagged default), a second serif voice (serif with mono is a listed look), an eyebrow, an italic accent word, tracked capital mono, an arrow glyph on a control.
- The canvas must not wait for fonts. Text is DOM, so a late swap costs nothing.
- UNVERIFIED: DIN Alternate on current macOS (from Modern Font Stacks' notes). Shoot a specimen with the link blocked before committing.

### Motion: two clocks

**Interface clock** (DOM labels, plaques, controls):

| Event | Time | Curve |
|---|---|---|
| Press | 90 to 160 ms, scale 0.97 to 0.985 | `cubic-bezier(.23,1,.32,1)` |
| Hover in, out (fine pointer only) | 150, 120 ms | `cubic-bezier(.2,.8,.2,1)` |
| Label appears, leaves | 180 to 240, 120 to 160 ms; 6 to 8 px rise | ease-out; exit faster |
| A work opens | 300 to 500 ms | `cubic-bezier(.32,.72,0,1)`, or a spring: damping 1.0, response 0.3 to 0.4 s |
| Stagger, only where a list is a list | 30 to 80 ms apart, uneven, 240 ms in all | |
| Keyboard-triggered | 0 ms | |

No bounce, overshoot or elastic curve. No ease-in on anything that answers the hand.

**World clock** (organism, camera, light, sound):

- Growth is computed on a fixed step with an accumulator, at most 4 or 5 steps a frame, drawn interpolated. Never tweened. State the real time scale once, as a measurement.
- Held things track one to one. Released things keep their velocity and coast by exponential decay (Apple's projection: travel = v/1000 * d/(1 - d), d near 0.998 per millisecond, 0.99 for a shorter throw). Limits give by about 0.2 of the overshoot and return.
- Things that follow use `x += (target - x) * (1 - exp(-dt * ln2 / h))`. Starting half-lives, ours: 60 to 120 ms for pointer attention, 120 to 300 ms for a camera on a moving subject.
- Flights across scale follow van Wijk and Nuij's optimal path (InfoVis 2003), the one d3 implements: curvature root 2, duration proportional to path length. At d3's default speed a pure zoom lasts about 0.71 s times ln(scale ratio): 3.3 s for 100 times, 4.9 s for 1,000 times. Write it from the paper; no libraries. Reach and North (2018) give a version that stays smooth at the endpoints and when the target changes mid-flight, which is what a catchable flight needs.
- Local camera moves: 1.2 to 2.4 s, `cubic-bezier(.65,0,.35,1)`. This range is our judgement. No source gives tokens beyond about a second (Material's longest is 1,000 ms; Impeccable's focal entrance 500 to 800 ms; Taste's entrance about 1.1 s). Tune it on timed shots.
- Sound fires on the same frame as its visible cause, and only for events that matter (Apple's causality, harmony, utility, in Kowalski's file).
- Reduced motion: fixed vantage points joined by cuts or 200 ms fades, finished states shown, nothing hidden.

## 8. The craft checklist our build must pass

**Direction**
1. One sentence names the mechanism and what the visitor does. [Impeccable; brief test 1]
2. The rut is written down and refused: the usual page, its dark-particle opposite, the seed's literal dish. [Impeccable]
3. Swap test: with another planner's name or another region's data the build would be visibly wrong. [Anthropic; Taste]

**First frame** (shots at 1 s and 5 s)
4. None of: menu bar, eyebrow, headline with buttons, figure strip, legend, caption, coordinates, figure numbers, theme switch, status dot, loader, enter gate. [brief; detectors; gist]
5. Memory test: a stranger shown one frame names a thing and an act an hour later, not a mood. [Impeccable]
6. Chrome budget, ours: at 5 s, text and controls cover at most 5 percent of the pixels and hold at most 12 words.
7. In greyscale and at 160 px wide: one dominant silhouette, highest contrast on the subject. [shader-skills]

**Image**
8. Light or dark is argued from the scene. Never near-black with one glowing accent. Never cream with rust. [Anthropic; Impeccable]
9. Depth comes from value, saturation, atmosphere and scale. No parallax layers. [shader-skills; brief]
10. Linear lighting, one tone map (AgX and Neutral exist in r170), one sRGB encode last (`OutputPass`), dither on long gradients. [shader-skills]
11. Every post pass has a reason. A glow has a source and a direction. [Impeccable; gist]

**Motion**
12. Every camera move follows the growth front, the hand or a work. The idle camera is still. [gist]
13. One authored moment: the revelation. [Anthropic; Impeccable]
14. Fixed-step simulation, exponential smoothing: the same result at 30, 60 and 144 Hz. [Fiedler; Driscoll]
15. Interface tokens as in section 7. [Kowalski; Taste]
16. Space pauses anything that moves by itself. A full stop steps it. [WCAG 2.2.2; Vercel]

**Presence**
17. Pointer down is answered in the same frame; held things track one to one; release keeps velocity; limits give; flights can be caught. [WWDC 803; Kowalski]
18. No cursor follower, magnetic control or pointer-tilt parallax. [brief; Taste]
19. Every drag has a click and a key twin. [Vercel; WCAG 2.5.7]
20. State lives in the address: seed, place, open work. [Vercel]

**Words**
21. All text is live DOM text, 13 px or more, 4.5:1 against the worst frame behind it, on a quiet region or a solid plate. No glass, no scrim. [Taste]
22. One family plus its mono. Nothing above 32 px. [section 7]
23. Copy lint: no ban words (elevate and revolutionary are on Taste's list), no virtue words about oneself, no invented specifics, no process talk; one admission per chamber; numbers in sentences with units. [Taste; gist]

**Performance and other paths**
24. Median and 95th-percentile frame time on the richest path; pixel count scales inside a GPU-time band; pixel ratio at most 1.5; heavy fields at half resolution; one renderer; the loop stops when hidden. [shader-skills; Taste; ui-ux-pro-max]
25. Reduced motion, no-WebGL and keyboard paths are designed stills with every work reachable; `plain.html` one step away. [Craig; Taste]
26. Phone: first frame within 3 s, 44 px targets, contact within two acts. [Taste; brief]

## 9. Traps for Option A

1. **The literal dish seen from above.** It is the brief's own picture, so it is the rut.
2. **Bioluminescence.** Black, one acid colour, bloom. A listed look; round 1 did it twice.
3. **Biomorphic as a skin.** Blobs, rounded corners, breathing loops with no cause: the database's own definition.
4. **Overcorrecting into the specimen sheet.** Cream paper, serif, rust labels. The gist warns against the apothecary catalogue.
5. **Instrument furniture.** Coordinates, figure numbers, capital mono tags, a pulsing live dot.
6. **Announcing the truth.** A badge that says it is computed in the browser is context leakage. Prove it by causation.
7. **Captions that explain the picture.** Round 1's failure, and Taste's first house rule.
8. **An enter gate or a loading show.**
9. **An installed skill used as the generator.** Taste's gate expects a hero, sections and a menu, and its description triggers on portfolio work. ui-ux-pro-max returns chapters and a call to action.
10. **Humility by adjective.** Honest, humble, simply, or the wry modest voice Taste calls the model's default.
11. **Decorative numbers and invented specifics.**
12. **The idle orbit, drift and pointer parallax.** Unmotivated, and a vestibular trigger.
13. **The post-processing shelf.** `vendor/` holds bloom, film grain, glitch, bokeh, halftone and afterimage passes. Stacking them is spectacle.
14. **A serif display over the owner's Overpass,** or any typeface chosen or avoided by list.
15. **Uniform reveals.** Things appear because the organism reached them.

## 10. What this means for our option

1. **Skills audit at the end; they never generate.** (Section 5; the gist is used the same way.) A critic runs four lists against the shots: Anthropic's five clusters, the eight smells, Impeccable's rule names, Taste's copy tells. Do not invoke the two installed skills on this folder.
2. **Give the director the rut before the concepts compete.** (Impeccable's playbook.) Out or rationed: the round-1 skeleton, the dark particle void, the dish from above. At most one concept may spend itself on the dish. Each concept card carries thesis, first frame, visitor path, signature interaction and honest risk.
3. **Decide light before form, from the scene.** (Clusters 1 and 2; Impeccable's floor.) A lit world, with a body that has shadow, wetness and thickness under one sun, matches neither listed look and forces real shading (a GTAO pass is in `vendor/`). Darkness needs a cause inside the story and no single-accent glow. The one strong colour is the organism's own pigment, which strand 4 must confirm.
4. **The first five seconds hold the thing itself and almost no words.** (Thesis-first screen; memory test; chrome budget.) Name, credentials and contact arrive as places the organism reaches.
5. **Write presence as a specification and test it.** (WWDC 803.) A same-frame answer to pointer down (a local recoil now, the slow reroute after), one-to-one drag, velocity hand-off, soft limits, catchable flights, keys for everything. Shoot with `--do` drags and compare neighbouring frames.
6. **Two clocks, one authored moment.** (Section 7.) Interface under 300 ms. World on simulated time. The revelation is the only choreography, and its order comes from a real variable (distance, flow, class), never a stagger index.
7. **Make the pause a scientist's control.** (WCAG 2.2.2; the seeded runs in Anthropic's algorithmic-art skill; Vercel's state in the address.) Space pauses, a full stop steps, the seed is in the address. Never the same twice, and any run can be repeated.
8. **Camera by rule.** (Gist; van Wijk and Nuij; Craig.) No move without a subject. Scale flights on the optimal path. A lens chosen on purpose, long over the dish and wide inside the vein, not the database's default 75 degrees. Reduced motion gets cuts.
9. **Keep the owner's letters.** (Section 7.) Overpass for labels and voice. Overpass Mono for the real update rule, shown as 15 lines or fewer of the code that is running. Register: technical and dry with proof (Taste's register 2), one admission per chamber, no virtue words. Caps, ours: 12 words at 5 s, 40 at any time.
10. **Truth without telemetry.** (Gist smells 2 and 3.) Every figure on screen is computed that frame, has a unit, and changes when the visitor acts. Anything else belongs in `plain.html`.
11. **Put image passes and debug views in the build plan.** (shader-skills.) The seven passes of section 6, in order. One key shows ids, normals, depth and lighting terms. Every shot the critics see is also checked in greyscale and as a thumbnail.
12. **Treat performance as taste.** (Frame budgets; Taste.) An adaptive pixel-count controller with a band and hysteresis that drops resolution before density. Report median and 95th percentile on the richest path in `DESIGN-NOTES.md`.
13. **Make portfolio coverage a timed test.** (Impeccable's coverage line; Vercel.) A critic who has never seen it reaches all six works, the studies and the three films in under 60 seconds by pointer, and again by keyboard. Each has an address.

## Sources

All read 20 December 2026.

**Installed here (read only)**
- tasteskill 2.5.1, `%USERPROFILE%\.claude\skills\design-taste-frontend\`: `SKILL.md`; `references/` motion, system, copy-tells, copy-voice, copy-registers, scenes, perf, effects-usage, layout-v4; `library/type.json`
- ui-ux-pro-max 2.15.0, `%USERPROFILE%\.claude\plugins\cache\ui-ux-pro-max-skill\`: `SKILL.md`; `data/` products, ui-reasoning, styles, motion, ux-guidelines, `stacks/threejs.csv`; one run of `scripts/search.py`

**Skill files and repositories**
- Anthropic, frontend-design and algorithmic-art `SKILL.md`: https://github.com/anthropics/skills/tree/main/skills
- Anthropic, Improving frontend design through Skills (12 Nov 2025): https://claude.com/blog/improving-frontend-design-through-skills
- Taste Skill readme and changelog: https://github.com/Leonxlnx/taste-skill
- Taste Skill v1 `SKILL.md`: https://github.com/Leonxlnx/taste-skill-classics
- Impeccable readme, `SKILL.md`, `reference/` new-work, new-work-world, craft-floor, animate, overdrive: https://github.com/pbakaus/impeccable
- Impeccable detector rule list: https://impeccable.style/slop
- Kowalski, emil-design-eng, choreograph, gestures, apple-design, learn-taste, review-animations: https://github.com/emilkowalski/skills
- Vercel, Web Interface Guidelines `command.md`: https://github.com/vercel-labs/web-interface-guidelines
- gokayfem, shader-skills (`SKILL.md`, composition-and-debugging, cinematic-shots, frame-budgets): https://github.com/gokayfem/shader-skills
- CloudAI-X, threejs-skills (readme, threejs-performance): https://github.com/CloudAI-X/threejs-skills
- sickn33, interactive-portfolio, 3d-web-experience, scroll-experience: https://github.com/sickn33/antigravity-awesome-skills
- Finley, LLM UI Smells and How to Avoid Them: https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb
- Willison on the gist (7 Dec 2026): https://simonwillison.net/2026/Dec/7/llm-ui-smells/
- Install and star counts: https://skills.sh/ and https://api.github.com/repos/

**Design engineers and research**
- Apple, Designing Fluid Interfaces, WWDC 2018 session 803: https://developer.apple.com/videos/play/wwdc2018/803/
- Freiberg, Invisible Details of Interaction Design (2023): https://rauno.me/craft/interaction-design
- Krehel, Details that make interfaces feel better: https://jakub.kr/writing/details-that-make-interfaces-feel-better
- Taylor, Family Values (8 Jul 2024): https://benji.org/family-values
- Butterick, Typography in ten minutes: https://practicaltypography.com/typography-in-ten-minutes.html
- Driscoll, Frame Rate Independent Damping using Lerp (7 Mar 2016): https://www.rorydriscoll.com/2016/03/07/frame-rate-independent-damping-using-lerp/
- Holmér, Lerp Smoothing is Broken (talk, 2024; found by search, not watched): https://acegikmo.substack.com/p/lerp-smoothing-is-broken
- Fiedler, Fix Your Timestep! (10 Jun 2004): https://gafferongames.com/post/fix_your_timestep/
- d3 zoom interpolation, after van Wijk and Nuij: https://github.com/d3/d3-interpolate/blob/main/src/zoom.js
- Reach and North, Smooth, Efficient, and Interruptible Zooming and Panning (29 Jan 2018): https://arxiv.org/abs/1801.09358
- Material motion tokens: https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md
- Craig, Responsive Design for Motion (WebKit, 15 May 2017): https://webkit.org/blog/7551/responsive-design-for-motion/
- W3C, Understanding SC 2.2.2 and SC 2.5.7: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html and https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- Zhang et al., Verbalized Sampling (arXiv 2510.01171, 2025): https://arxiv.org/abs/2510.01171

**Typefaces**
- Overpass readme and licence: https://github.com/RedHatOfficial/Overpass
- Highway Gothic: https://en.wikipedia.org/wiki/Highway_Gothic
- Microsoft, Bahnschrift: https://learn.microsoft.com/en-us/typography/font-list/bahnschrift
- Modern Font Stacks (CC0): https://github.com/system-fonts/modern-font-stacks

**Looked at** with `../tools/shoot.mjs`: https://impeccable.style/ and https://tasteskill.dev/ (saved in `_scratch/research-2/`); the three round-1 `shot-desktop.png` files named in the brief.
