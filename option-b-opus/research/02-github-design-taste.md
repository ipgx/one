# Strand 2: design taste on GitHub

Option B (MASS). Research strand 2. All sources read on 20 December 2026.

## 0. The finding in one paragraph

The most used "taste" skills are very good at one job: removing the probable. Their 2026 lists predict every visible fault of round 1, down to the sampled colours (section 2). They cannot supply a concept: each is a grammar of pages, and the most installed database skill, run on our seed, returned the round-1 skeleton. Use them as a floor under the DOM layer and as a lint list. Take the concept from the seed, and the laws of motion from the physics and from the design engineers who write about direct manipulation.

## 1. What is out there (December 2026)

Stars come from the GitHub API on 20 Dec 2026. Installs come from the skills.sh all-time board and claudemarketplaces.com on the same day. Aggregators disagree, so read installs as orders of magnitude.

| Skill | Repository | Stars | Installs | What it is |
|---|---|---|---|---|
| frontend-design | anthropics/skills | 210,172 (repo) | 1.3M | one-file direction skill with the 2026 AI-look clusters |
| ui-ux-pro-max | nextlevelbuilder/ui-ux-pro-max-skill | 166,009 | 513K | searchable database: 80 styles, 192 palettes, 74 pairings, three dials |
| taste-skill | Leonxlnx/taste-skill | 131,629 | n/a | company-site builder with dealt choices and a browser gate |
| impeccable | pbakaus/impeccable | 128,836 | 488K | 24 commands, four modes including Experience, a dice script |
| hallmark | nutlope/hallmark | 71,645 (created Apr 2026) | 159K | 16-rule anti-slop floor, dealt themes, a linter |
| Emil Kowalski's skills | emilkowalski/skills | 66,981 | 285K (prototype) | animation and design-engineering skills |
| Web Interface Guidelines | vercel-labs/web-interface-guidelines | 1,453 | n/a | interface rules (also packaged in vercel-labs/agent-skills, 36,156 stars) |
| gsap-skills | greensock/gsap-skills | 20,213 | n/a | official GSAP usage (GSAP is banned in our build) |
| shader-dev | MiniMax-AI/skills | 14,025 (repo) | n/a | 36 GLSL techniques |
| threejs-skills | cloudai-x/threejs-skills | 5,461 | n/a | 12 three.js skills, written for r186 |
| shader-skills | gokayfem/shader-skills | 1,373 | n/a | GLSL with a bundler and a checker |

Curated lists: ComposioHQ/awesome-claude-skills (81,970 stars), travisvn/awesome-claude-skills (16,150), bergside/awesome-design-skills (4,116).

I read the rule files of the first six (files listed under Sources), plus the Vercel README, threejs-performance and webgl-pitfalls. Uizze's "ui-taste" (1.2M on skills.sh) keeps its rules behind a paid MCP: UNVERIFIED. Three of the top five design skills fight sameness the same way: a random deal plus a history file.

## 2. What they ban: the AI look, by generation

**First generation (2024 to 2025).** Inter, Roboto and system fonts, purple-to-blue gradients, glass, emoji icons, three equal cards, a centred hero and outer glows. Anthropic's blog (Nov 2025) names the cause distributional convergence: models sample the safe middle of their training data.

**Second generation (2026).** These are the substitutes models found once the first bans landed. Anthropic's current frontend-design names five clusters:

1. a warm cream ground (near #F4F1EA) with a high-contrast serif and a terracotta accent (near #D97757);
2. near-black with one acid-green or vermilion accent;
3. a broadsheet: hairline rules, zero radius, dense columns;
4. the SaaS card kit: identical rounded cards, one radius, rgba(0,0,0,.1) shadows, gradient washes;
5. template chrome: tracked all-caps eyebrows, "A · B · C" meta strings, "WORD — fragment" labels, tinted near-black (#0B0B0B, #111), monospace small data labels, and "→" glued to links.

It also bans one accented word in a headline, 01/02/03 markers on content that is not a sequence, and the big-number hero.

Copy tells (taste-skill's copy-tells.md, dated November 2026): invented specifics, stat strips, two-fragment headings, "not X but Y" and its substitutes, virtue words (honest, calm, quiet, thoughtful, simply), a dry joke closing each paragraph, and the page talking about itself.

Fonts (hallmark): Inter, Roboto, Open Sans, Lato, Poppins, Source Sans, Nunito, Montserrat, Raleway, Work Sans, DM Sans, Plus Jakarta Sans and system-ui are banned as defaults. Playfair Display, Cormorant Garamond, DM Serif Display, Fraunces, Instrument Serif, Recoleta, Space Grotesk, Hubot Sans, Bebas Neue and Unbounded are saturated as display faces, and Geist, Instrument Sans and Mona Sans as body faces. Taste-skill also bans Space Grotesk.

**Round 1 measured against these lists** (pixels sampled from the three `shot-desktop.png` files):

- **B:** ground #E5DAC6, accent #C83D11, an italic serif subtitle, a tracked "(PORTFOLIO, 2026)" eyebrow, monospace labels, a four-figure stat strip and "→" on both buttons. That is clusters 1 and 5 plus a stat strip.
- **A:** ground #060A08 (tinted near-black) and accent #7CF0DC on the one italic word "moves.". That is cluster 2 plus an accented word.
- **C:** navy #080F1E with gold #F3C58B on the italic phrase "of travel.", a "PORTFOLIO ◆ 2026" eyebrow, monospace coordinates and "FIG. 01". That is cluster 5 plus an accented phrase.

All three put a map beside a headline. For Experience surfaces, impeccable counts the tools the audience works with every day as part of the rut. The lists would have flagged every surface fault of round 1, but not the real failure (the same skeleton, nothing at stake), because none of them tests for it.

## 3. What they prescribe, and their dials

**Type.**
- One or two families, never three, at most four files.
- Body at least 16 px. Measure at most 62 characters (taste), 45 to 75 (impeccable) or under 80 (frontend-design). Read text at a line height of 1.5 to 1.8.
- Display tracking −0.5% to −4.5%, with a floor of −0.04em. Display weight 400 to 500 (taste). Sentence case.
- Tabular numerals, curly quotes, the ellipsis character, and a non-breaking space before units (Vercel).
- On dark grounds, a little more leading, tracking and weight (impeccable).
- `font-synthesis: none` and metric-matched fallbacks (hallmark).

**Colour.**
- 90 to 95% neutral, with one accent at most (taste).
- 4 to 6 named hex values drawn from the subject's materials (frontend-design).
- No violet: taste rotates any OKLCH hue between 270 and 330 out of that band. No #000, and no tinted #0B0B0B in its place.
- Light or dark comes from the physical scene of use, not the category (impeccable).

**Layout.** Page grammars only: one section per screen, 60 to 80 words a screen (taste, hallmark).

**Motion.**
- One orchestrated moment. No section fades and no scroll reveals.
- Transform and opacity; impeccable also allows blur, clip-path and mask.
- Bounce only after momentum (Apple, Emil).
- Exits at 60 to 70% of the entrance.
- Staggers 30 to 80 ms apart, under about 300 ms in total, never uniform (Emil).
- A pause for anything moving more than 5 s (WCAG 2.2.2).
- Reduced motion keeps the meaning (impeccable).

| Use | Value | Source |
|---|---|---|
| UI ease-out | cubic-bezier(.2,.8,.2,1) | taste `--ease` |
| Entrance settle | cubic-bezier(.22,1,.36,1) | taste |
| Travel only | cubic-bezier(.65,0,.35,1) | taste `--m-ease-io` |
| Strong ease-out | cubic-bezier(0.23,1,0.32,1) | Emil |
| On-screen move | cubic-bezier(0.77,0,0.175,1) | Emil |
| Confident arrival | cubic-bezier(0.16,1,0.3,1) | impeccable |
| M3 standard / emphasised-decelerate / emphasised-accelerate | (0.2,0,0,1) / (0.05,0.7,0.1,1) / (0.3,0,0.8,0.15) | material-web tokens |
| Hover in / out / press | 150 / 120 / 90 ms | taste |
| Press, tooltip, dropdown, modal | 100–160, 125–200, 150–250, 200–500 ms | Emil |
| Feedback, state, view change, authored entrance | 100–150, 150–300, 300–500, 500–800 ms | impeccable |
| M3 durations | 50–200, 250–400, 450–600, 700–1000 ms | material-web tokens |

**Dials and levels.**
- Taste-skill v1 sets DESIGN_VARIANCE 8, MOTION_INTENSITY 6 and VISUAL_DENSITY 4. Thresholds switch rules on: variance above 4 bans a centred hero, and motion above 5 adds magnetic buttons and perpetual micro-animations.
- ui-ux-pro-max copies the same three axes as 1 to 10 flags. At motion 8 to 10 it attaches GSAP pin, Flip and SplitText snippets.
- Taste-skill 2.5 deals choices by the kind of business, never by taste. impeccable has four modes (Persuade, Operate, Read, Experience), bolder and quieter commands, and a dice script. Hallmark has genres; Emil has a frequency table.
- frontend-design has one sentence: "Spend your boldness in one place."

## 4. What design engineers write about craft

- **Emil Kowalski.**
  - How often an action happens decides its motion. A hundred times a day or more: none. Tens of times: little. Occasional: standard. Rare or first-time: may delight.
  - Never animate keyboard-initiated actions, and never use ease-in for UI.
  - Never animate from scale(0); start at 0.9 to 0.95 with opacity. Press scale 0.95 to 0.98.
  - Springs keep their velocity when interrupted, while keyframes restart.
  - Choreography is cutting moving parts and running the rest in parallel. A uniform stagger moves like a metronome.
- **Rauno Freiberg** (*Invisible Details of Interaction Design*, 2023). Physical metaphors; keep a gesture's momentum and angle; everything interruptible; respond at once; spatial consistency; weigh frequency against novelty; fidgety play is legitimate.
- **Apple** (*Designing Fluid Interfaces*, WWDC 2018).
  - Kill latency, and detect changes in motion rather than waiting on timers. Gestures can be redirected mid-flight.
  - On release, project momentum with the deceleration people know from scrolling, then retarget.
  - Springs are set by damping ratio and response: 100% damping by default, 80% only after momentum.
  - Light input, amplified output. Animation is an ongoing behaviour, not a timed curve.
  - Motion stretching reduces strobing.
- **Jakob Nielsen** (1993, after Miller 1968 and Card et al. 1991). 0.1 s feels like direct control, 1 s keeps the flow, 10 s loses attention.
- **Matthew Butterick.** 45 to 90 characters a line; leading 120 to 145% of the point size.
- **Val Head** (A List Apart, 2015, updated 2020). Vestibular triggers: large-area zoom, 3D rotation at scale, parallax, scroll-jacking, and motion not tied to the user's speed. Size, opposite direction, mismatched speeds and large perceived distance make them worse. Opacity, colour and blur are safe.
- **Paul Graham** (*Taste for Makers*, 2002). Good design is suggestive, resembles nature, and is often strange and daring; the strangeness comes from pursuing truth.
- **Bret Victor** (*Inventing on Principle*, 2012). Makers need an immediate connection to what they make. This is from summaries; I did not check the exact wording.
- **Frank Chimero** (*The Web's Grain*, 2015). Work with the material's grain.

## 5. Blind spots: polish, not concept

1. **They are grammars of pages.** Taste-skill opens with the hero alone on the first screen and one section per screen. Hallmark requires a headline, one sentence and the main action visible at 1280×800. I gave ui-ux-pro-max "portfolio scientist immersive 3D desert". It returned *Hero-Centric Design* (full-bleed hero, value-proposition strip, proof, call to action), slate greys with safety orange, and Archivo with Space Grotesk. That is round 1. Applied literally, these skills rebuild what the owner rejected.
2. **They subtract; they do not add.** Their authors concede it. The specific must come from the input, never from style rules, and a ban without a positive move sends the model to the nearest substitute (copy-tells). Distinctive choices come from the subject's materials and vernacular (frontend-design).
3. **Their tells have a half-life.** Taste-skill v1's cures (magnetic buttons, perpetual micro-animations, Geist, Satoshi and Outfit, and "messy" invented figures such as 47.2%) are now bans or marked saturated. Cream-and-terracotta is what models produced after the purple ban. Today's anti-slop rule is tomorrow's slop.
4. **They contradict each other.**
   - Space Grotesk: recommended by ui-ux-pro-max for our query, banned by taste, saturated in hallmark.
   - `maximum-scale=1`: allowed by Vercel, forbidden by ui-ux-pro-max.
   - Shader scenes: tech pages only in taste; impressive on a creative portfolio in impeccable.
5. **Randomness is their cure for sameness.** Dice escape the average but do not find the truth. We have a seed: a true thing replaces the dice.
6. **They know nothing of space.** Camera, light, depth, sound and duration are absent. The 3D skills are API and budget manuals; ui-ux-pro-max's three.js rules even recommend GSAP scroll-scrubbed camera paths.
7. **They lint what can be linted.** Presence, revelation and awe cannot be linted. Round 1 minus its chrome would still fail.
8. **They assume a buyer with one main action.** Our visitor is a participant, the action is a gesture in the world, and the portfolio's job is to make every detail reachable.

## 6. Craft checklist our build must pass

**Concept** (no skill checks these; our critics must):
1. **Removal test.** Delete the world and the portfolio loses its argument. Delete any one effect: if nobody misses it, cut it (impeccable).
2. **Mirror test.** Would another planner's portfolio, prompted the same way, come out the same? If yes, change a decision (hallmark; frontend-design).
3. **One boldness.** Name the one memorable thing; everything else stays quiet.
4. **Last pass.** Remove one accessory before shipping (frontend-design, after Chanel).

**Surface** (grep the build):
5. None of the following:
   - eyebrows, or tracked-caps labels;
   - "→" glued to link text;
   - middle-dot meta strings;
   - 01/02/03 markers, unless the content is a real sequence;
   - a single accented word;
   - a stat strip;
   - gradient text, glass, or a card kit;
   - #000, #0B0B0B or #111 as black;
   - monospace, except for code and measured numbers.
6. No `transition: all`; no animated width, height, top or left; no `maximum-scale`; `font-synthesis: none`.

**Type:**
7. At most two families plus the system math font.
   - Body at least 16 px; at most 60 to 75 characters a line; leading 1.45 to 1.6; tracking no tighter than −0.04em.
   - Tabular figures on every number that changes.
   - Curly quotes, the ellipsis character, U+2212 for minus, × for multiplication, and a non-breaking space between a number and its unit.

**Light and contrast:**
8. Colour comes from rendered light on the material, with one accent at most. Text passes WCAG AA (4.5:1, or 3:1 at 24 px and above) at the worst frame of motion, not only on a still.

**Motion:**
9. Only the visitor and the computation move anything. Nothing blinks or drifts as decoration.
10. Direct manipulation answers in the same frame. Everything is interruptible and can be retargeted; input is never locked during a transport.
11. The transport eases the shared clock, never the individual paths.
12. Exits at about 60 to 70% of the entrance. No uniform stagger. No bounce without momentum.
13. Anything moving for more than 5 s has a visible pause. Reduced motion gets cuts and stills with every word present. No scroll-linked camera and no scroll-jacking.

**Access and speed:**
14. Full keyboard path; a focus ring that appears instantly; the canvas `aria-hidden` with DOM equivalents; plain.html one step away; sound off until chosen.
15. 60 fps at 1440×900, device pixel ratio at most 2 with automatic scaling, the loop stopped on a hidden tab, no allocation per frame, float render targets checked with a half-float fallback, and the first frame within 3 s.

**Process:**
16. Judge from timed screenshots and motion filmstrips, never one still (frontend-design; impeccable).

## 7. Traps

- **T1. Page-grammar transfer** rebuilds round 1 (§5.1).
- **T2. The desert palette.** Sand, a serif and rust is cluster 1, as round 1 B shows (#E5DAC6 with #C83D11). Night with one bright accent is cluster 2.
- **T3. The count as chrome.** It must not become a monospace label or a strip of figures.
- **T4. The map as the hero.** The audience's own tool is the rut.
- **T5. Yesterday's cure.** Magnetic buttons, perpetual loops, glow, Geist and Satoshi now read as generated.
- **T6. Rules that fight.** Settle by the brief, then accessibility, then the newest list.
- **T7. Version drift.** threejs-skills targets r186, and ui-ux-pro-max pins 0.185.1 with `THREE.Timer`. Our vendor build is r170.
  - I checked the file: `Clock` exists, `Timer` does not, and `examples/jsm/misc` is not vendored (no GPUComputationRenderer). Write the ping-pong targets by hand.
  - r170 has WebGLRenderTarget, BatchedMesh.addInstance, GLSL3, and AgX and Neutral tone mapping.
  - It requests `EXT_color_buffer_float` and `OES_texture_float_linear` at start. The second is missing on many phones, so use NearestFilter on state textures, with HalfFloat as the fallback.
- **T8. Particle ceilings.** ui-ux-pro-max's "start at 3,000 particles" assumes CPU updates. With grain state in float textures, measure at 2^16, 2^18 and 2^20 grains.
- **T9. Library habits.** GSAP, ScrollTrigger, Lenis and scroll-scrubbed cameras are pushed by v1 and by ui-ux-pro-max. All are banned here.
- **T10. Contrast in motion.** Glass is banned, so words need a region the camera guarantees is calm.
- **T11. The font race.** Glyphs sampled into grains before the font loads take the fallback's shapes.
- **T12. Armed gates.** Taste-skill's Stop hook gates company-site rules, and ui-ux-pro-max `--persist` writes folders. Arm neither in our folder.
- **T13. Over-correction in words.** A drumbeat of fragments; humility claimed by adjectives (humble, honest, quiet); "rather than" standing in for "not".
- **T14. Loader against threshold.** Taste bans intros. Our threshold must be part of the world, skippable, and never a wait.
- **T15. Fake mathematics.** Equations set in the interface sans fail a mathematician at a glance.
- **T16. Glow for light.** Glows and zero-offset coloured halos are listed tells. Light comes from a light source, with shadows that have an offset.

## 8. Type for MASS

Faces are recommended in order; all are free. Decide by setting the real first sentence and the real count on the real scene. Hallmark rightly says a face's reputation is no reason.

**Primary: Atkinson Hyperlegible Next with Atkinson Hyperlegible Mono.**
- **Facts.** Braille Institute with Applied Design, released 10 February 2025. OFL-1.1 (I checked both repositories). Seven weights with italics on a variable weight axis. The source declares `tnum`, `pnum`, `frac`, `sups` and `case` (I checked the .glyphs file).
- **Why this face.** The count and the code must be read exactly, and this face was drawn to keep confusable characters apart for low-vision readers. That courtesy suits the humility test, and the face is on no banned or saturated list.
- **Settings.** Voice at 18–20 px, leading 1.55, weight 400 (one step heavier on a dark ground), at most 60 characters a line. The count at one large size with `tabular-nums`. Code in Mono at 14–15 px.
- **Risk.** It can read as institutional.

**Alternate 1: Overpass with Overpass Mono.**
- **Facts.** An open interpretation of FHWA Highway Gothic, made by Delve Withrington, Dave Bailey and Thomas Jockin for Red Hat in 2015, OFL. plain.html already loads it.
- **Why.** Continuity with the plain path, in the alphabet of the road.
- **Risk.** Road-sign costume. Tabular figures: UNVERIFIED.

**Alternate 2: Source Serif 4 with JetBrains Mono.**
- **Facts.** Adobe's reading of Pierre-Simon Fournier's 18th-century French transitional types (Monge's century), OFL, five optical sizes. JetBrains Mono is already in `films/nli/assets/fonts/`.
- **Risk.** A serif on a warm ground is cluster 1, so use it only on a ground that is not cream.

**Mathematics.** Native MathML for the Sinkhorn update; it has been Baseline since January 2023. Set it in `font-family: math`. Which font each browser resolves that to (for example Cambria Math on Windows) is UNVERIFIED: my search budget ran out.

**Letters made of grains.**
- A heavy, monoline weight. This physical need overrides the page rule against 700, because hairlines dissolve.
- Strokes at least about 3 grain spacings wide; a rule of thumb to test.
- Sample only after `document.fonts.load()` resolves.
- Words lying on the ground are stretched like pavement words. MUTCD 2003, Fig. 3B-20 shows "ONLY" with letters 2.4 m (8 ft) tall. My own geometry: from camera elevation θ, stretch by 1/sin θ, which is ×2.9 at 20°.

## 9. Motion for MASS

| Event | How often | Duration | Curve | Grounds |
|---|---|---|---|---|
| Hand pushes sand | continuous | nothing added; same frame; never later than 100 ms | none: the simulation integrates the pointer | Nielsen; Apple; Rauno |
| Hand lets go | often | until rest | momentum projected at deceleration 0.998 per ms; damping 1.0, or 0.8 after a flick | Apple |
| Plan executes, first time | rare | 4–6 s | shared clock eased with (.65,0,.35,1); straight paths | Emil's frequency table; taste's travel curve; mass has inertia |
| Plan executes, later | occasional | 1.5–3 s, growing with mean grain travel | same | Emil |
| Balancing iterations | per step | first 5–8 steps at 300–600 ms each, as hard steps, then frame rate | step | taste: every change is a state, a step or real data |
| Camera procession | rare | 3–8 s a move | (.65,0,.35,1); no roll; under reduced motion, a cut with a 200–300 ms crossfade | Val Head; brief |
| Words appear | once per place | 500–800 ms in; exit at 60–70% | (0.16,1,0.3,1) | impeccable; Material |
| Controls | often | 100–160 ms in, 120 out; press 90 ms at scale .97 | (0.23,1,0.32,1) | Emil; taste |
| Sound | on choice | gain ramps with `setTargetAtTime`, τ 10–30 ms | n/a | common practice; the number is UNVERIFIED |

Streak fast grains along their velocity instead of using bloom. Strand 4 to confirm: straight paths on a shared clock are McCann's displacement interpolation, and easing the clock only reparametrises time.

## What this means for our option

1. **Floor, not frame.** Apply these skills only to the DOM layer (words, controls, the plain path), never to structure. *Finding: §5.1, the round-1 skeleton returned by ui-ux-pro-max.*
2. **Bans as a check.** A ten-line grep for eyebrows, "→", middle dots, monospace labels, `transition: all`, `maximum-scale` and #0B0B0B/#111, run before every critique round. *Finding: Emil's learn-taste (a check beats a sentence); the §2 clusters.*
3. **Light, not swatches.** Render the sand physically (r170 has AgX and Neutral tone mapping) under low raking light, which shows mass. Sample any flat colour from the render. No cream-and-terracotta fills, no lone acid accent. *Finding: clusters 1 and 2; round 1 B and A; impeccable's scene-of-use rule.*
4. **One number.** The count is the one typographic event: large, in the voice face with tabular figures, living in the world. *Finding: stat-strip and monospace-costume tells.*
5. **Type by test.** Atkinson Hyperlegible Next and Mono first, with Overpass or Source Serif 4 as alternates, judged on the real scene. *Finding: §8; hallmark's lists.*
6. **Words in the sand.** Heavy monoline glyphs, sampled after the fonts load, stretched by 1/sin θ on the ground. *Finding: MUTCD pavement letters; T11.*
7. **Real mathematics, live code.** MathML for the update. The dozen lines are editable and re-run within a frame. *Finding: Bret Victor; T15.*
8. **The law of motion.** Only the hand and the plan move sand; everything else is still. Write it into PRINCIPLES.md. *Finding: taste's never-list; Vercel's necessity rule; frontend-design's one moment.*
9. **The hand.** Same-frame response, projected momentum, light input and amplified output: the god-like hand. Then a cut to the scale of one grain. *Finding: Apple; Nielsen.*
10. **The transport.** Straight paths on a shared eased clock, 4–6 s the first time and shorter on repeats, always interruptible. *Finding: Emil's frequency table; Rauno; §9.*
11. **Streaks, not glow.** Velocity streaks for fast grains; light from a light source, with offset shadows. *Finding: Apple on motion stretching; impeccable on halos.*
12. **A designed still path.** Reduced motion and phones get cuts and a before-and-after with the plan's lines and the count. A pause is always visible. *Finding: Val Head; WCAG 2.2.2.*
13. **Words against the tells.** At most 60 to 80 words a view. No virtue words: humility shows as a stated limit, and each line ends on information. *Finding: copy-tells and its over-correction table.*
14. **Critique with the skills' own tests.** Mirror test against the round-1 shots, removal test, motion filmstrips, one accessory removed. *Finding: hallmark, impeccable, frontend-design.*
15. **Stay unarmed.** No taste gate or `--persist` in our folder, and every three.js API checked against r170. *Finding: T7, T12.*

## Sources

Read 20 December 2026 unless marked.

Local, read only:
- tasteskill 2.5.1: `~/.claude/skills/design-taste-frontend/` (SKILL.md, references/motion.md, copy-tells.md, system.md, layout-v4.md, library/type.json)
- ui-ux-pro-max 2.15.0: `~/.claude/plugins/cache/ui-ux-pro-max-skill/ui-ux-pro-max/2.15.0/.claude/skills/ui-ux-pro-max/` (SKILL.md, references/quick-reference.md, data/styles.csv, data/stacks/threejs.csv; I ran scripts/search.py)
- Round-1 screenshots: `../../option-{a-fable,b-opus,c-gpt}/shot-desktop.png` (pixels sampled)
- `vendor/three/build/three.module.js` (r170 API checks)

Web:
- Frontend Design, SKILL.md. https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md
- Improving frontend design through Skills (Anthropic, 12 Nov 2025). https://claude.com/blog/improving-frontend-design-through-skills
- taste-skill README. https://raw.githubusercontent.com/Leonxlnx/taste-skill/HEAD/README.md
- taste-skill v1 SKILL.md. https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/HEAD/skills/taste-skill-v1/SKILL.md
- impeccable skill and references. https://github.com/pbakaus/impeccable/tree/HEAD/.agents/skills/impeccable
- hallmark skill and fonts.md. https://github.com/nutlope/hallmark/tree/HEAD/skills/hallmark
- Emil Kowalski, skills. https://github.com/emilkowalski/skills
- Web Interface Guidelines. https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/README.md
- threejs-performance SKILL.md. https://raw.githubusercontent.com/cloudai-x/threejs-skills/HEAD/skills/threejs-performance/SKILL.md
- shader-dev, webgl-pitfalls. https://raw.githubusercontent.com/MiniMax-AI/skills/HEAD/skills/shader-dev/reference/webgl-pitfalls.md
- GitHub REST API (stars). https://api.github.com/repos/{owner}/{repo}
- skills.sh all-time board. https://skills.sh
- Most-installed Design and UI/UX skills. https://claudemarketplaces.com/best/skills/design-ui
- Material Web motion tokens. https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/latest/sass/_md-sys-motion.scss
- Rauno Freiberg, Invisible Details of Interaction Design (2023). https://rauno.me/craft/interaction-design
- Apple, Designing Fluid Interfaces (WWDC 2018). https://developer.apple.com/videos/play/wwdc2018/803/
- Jakob Nielsen, Response Times: The 3 Important Limits. https://www.nngroup.com/articles/response-times-3-important-limits/
- Matthew Butterick, Line length. https://practicaltypography.com/line-length.html
- Matthew Butterick, Line spacing. https://practicaltypography.com/line-spacing.html
- Val Head, Designing Safer Web Animation for Motion Sensitivity. https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/
- Paul Graham, Taste for Makers. https://paulgraham.com/taste.html
- Bret Victor, Inventing on Principle. https://worrydream.com/InventingOnPrinciple/ (via secondary summaries)
- Frank Chimero, The Web's Grain. https://frankchimero.com/blog/2015/the-webs-grain/
- Atkinson Hyperlegible Next and Mono repositories. https://github.com/googlefonts/atkinson-hyperlegible-next and https://github.com/googlefonts/atkinson-hyperlegible-next-mono
- Overpass (typeface). https://en.wikipedia.org/wiki/Overpass_(typeface) (via search listing)
- Source Serif gets optical sizes (Adobe, 2021). https://blog.adobe.com/en/publish/2021/03/04/source-serif-gets-optical-sizes
- MDN, MathML; MDN, font-family. https://developer.mozilla.org/en-US/docs/Web/MathML and https://developer.mozilla.org/en-US/docs/Web/CSS/font-family
- MUTCD 2003, Fig. 3B-20 (ODOT mirror; the FHWA site timed out). https://www.odot.org/traffic/mutcd2003/htmVersion/htm/fig3b-20_longdesc.htm
