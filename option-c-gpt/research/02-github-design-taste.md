# The minute that separates two people

Option C · TIME · Strand 2 · Design taste on GitHub · 20 December 2026

**Keep the departure line still.** Let me move my start time one minute. My arrival crosses the instant you have to leave. For the first time I can see why we cannot meet, although we can both get there. Give me the minute back and let me try again.

That is a useful test of design taste. Every choice of type, light, timing and camera position either helps me notice the crossing or competes with it. A beautiful transition that delays the crossing by five seconds could swallow the entire result.

## A specimen with a falsifiable answer

![Two hypothetical round trips to the same study pin. At an eight-minute delay an arrival dot sits 55 seconds below the latest departure line. At nine minutes it sits five seconds above. Time increases upward.](02-minute.png)

**Read this as two states of one instrument.** In the space, keep the camera, pin and departure line fixed and let one dot travel between those heights. Side by side is useful on paper. Inside the instrument the visitor should be able to overlay the two instants exactly.

I checked [Strand 4, result 2](04-science-and-math.md) against all 26 coordinates in [studies.js](../data/studies.js). Use Avante St. Cloud and City Kia as hypothetical starts and the Avis/Budget Osceola pin as the meeting point. Each traveler has a separate 60-minute round trip at up to 0.5 km/min on the flat map defined there, including across water. Subtract the later earliest arrival from the earlier latest departure. At an eight-minute offset this is the only qualifying pin, with **55.346 s** shared. At nine it misses by **4.654 s** and no pin qualifies. Other points in the plane can still work. These are illustrative limits. No trips, traffic speeds or appointments were observed.

One easily missed detail governs the scene. At 240 px per hour the gap is **0.31 px**. A shader cannot make that legible at true scale. The specimen uses 3 px per second, making the gap 14 px and the overlap 166 px, rounded for display. Magnify *both* intervals by the same factor around the departure line. Mark the scale change. If the framing has to change just as I cross, I lose the evidence.

## Which skills people install

I searched GitHub and followed the rule files and their references. SkillsMP and two curated lists supplied leads [1–3]. The figures below are rounded **installs** from the skills.sh All Time view, individual listings and Three.js pack on the read date. Its FAQ describes optional CLI telemetry. Repeat installs, offline use, active users and a universal ranking of taste are **UNVERIFIED**. A large count establishes a good place to look. It says little about fitness for this brief.

| Directory sample | Installs displayed | What I inspected |
|---|---:|---|
| designed-by-ai / design-mobile-apps | 2.1M | Workflow for generating screens with Sleek [4] |
| Anthropic / frontend-design | 1.3M | Direction, visual clichés and self-critique [5] |
| Remotion / remotion-best-practices | 1.1M | Router and frame-based animation rules [12] |
| Vercel / web-design-guidelines | 1.0M | Review instructions and actual command checklist [9] |
| Leonxlnx / design-taste-frontend | 921.4K | Three generations of rules [6] |
| Emil Kowalski / emil-design-eng | 552.3K | Interaction detail [10] |
| nextlevelbuilder / ui-ux-pro-max | 525.3K | Priorities and dials [7] |
| Paul Bakaus / impeccable | 501.8K | Modes and craft references [8] |
| Kowalski / animate · Kyle Zantos / design-motion-principles | 310.3K · 17.1K | Timing and contextual review [10–11] |
| CloudAI-X / animation · fundamentals · shaders · performance | 49.8K · 46.3K · 43.6K · 27.4K | Four separate Three.js rules [13] |

A revealing comparison comes from **Awesome Claude Design Skills** [3]. Its maintainers report running ten skills twice on 10 October 2026, plus two baseline runs, all with the same invented landing-page brief. Their similarity measure uses headline face, body face, accent family and background family. An orange serif makeover can move all four scores while preserving the same visitor action. A radical change in who controls time can move none. I read their method. Independent reproduction is **UNVERIFIED**. For this portfolio, compare recordings with the sound off and type covered. Can the critic tell what the visitor changed?

## What the rules actually teach

### A recognizable style can still be a template

**Anthropic** [5] asks for a decision grounded in the subject, one memorable gesture and a critique against the brief. The interesting part of the file is how far its warnings have moved beyond purple gradients. A cream field with an elegant serif and clay accent, near-black with acid green, rigid newspaper columns, identical soft cards, one italicized word, spaced capitals and monospace labels can each signal a borrowed identity. Its alternative is deliberate type roles, a compact named palette and one well-timed event. Here an actual delay is a good reason to use fixed-width digits. A county name gives us no such reason.

**Taste has changed substantially** [6]. Advice attributed to it needs a version.

| Rule file | Concrete prescriptions | Consequence for TIME |
|---|---|---|
| Classic v1 | Variance 8, motion 6, density 4 on ten-point scales. Above 4 variance, the rule pushes the heading away from center toward a split or asymmetric layout. Above 5 motion it prescribes endless small animations. One accent under 80% saturation. Discourages Inter for expressive work. | Its defaults can reproduce round 1 with extra movement. Keep one accent with an identifiable job. |
| Installed 2.5 | A hero occupies a screen, sections take one or two screens, edges align, captions under visuals are banned. Twelve columns, 24 px gutters falling to 12, spacing steps from 4 to 128 px. Press 90 ms, hover in/out 150/120 ms, panel 200 ms, UI curve `cubic-bezier(.2,.8,.2,1)`. Rejects violet, blinking, scroll hijacking and fabricated results. | Keep the viewport checks and the ban on invented evidence. The required structure, dummy contacts and missing captions would break the portfolio. Preserve attribution, units and the real contact. |
| GitHub 2.6 | Separates a legacy kit path, lets the brief govern, favors one dominant subject, examines peers and tries compositions against supplied material. | Choose the view by testing whether someone can see the last shared second. A style draw cannot settle that. |

**UI/UX Pro Max** [7] orders accessibility, touch and performance first. It puts charts tenth. Here the chart carries the question, so its labels and alternatives belong in the first pass. Its three optional scales run 1–10 with bands 1–3, 4–7 and 8–10. Variance ranges from centered simplicity through balance to asymmetry and bento grids. Motion goes from small responses through stagger to pinned choreography. Density changes spacing from 24–96 through 16–64 to 8–32 px. My shorthand for the scene is **8 / 2 / 2** and for reading a study **3 / 1 / 6**. These express priorities. Do not run the generator, import its animation stack or let a high variance score choose the layout.

**Impeccable** [8] offers a better distinction. It assigns a mode to the surface. Its Experience mode permits a decisive display gesture. Operate and Read reward stable type, predictable spacing and legibility. The same piece can move between them. Use a four-unit spacing base, a deliberate color role for emphasis and an unmoving hit area even if a child moves. Its craft file challenges decorative glass, gradient lettering, nested cards and redundant labels above headings.

**Interface Design** [8] explicitly targets tools and data interfaces. Its substitution test asks what would be lost by replacing the design with a conventional one. Apply it to a map. Replacing the 3D view with a plan must hide a consequential fact, here the vertical separation of two visits to the same point. If the map answers everything, the camera trip is expendable. The high-install mobile skill [4] orchestrates an external design service. Sending it the portfolio would add no evidence about this question.

### The engineer's question is when to stop moving

**Rauno Freiberg** [15] describes the precision of a pinch anchored where fingers meet and the value of showing a lightweight action *during* a swipe. Start the time drag at the selected pin, preserve the offset between finger and mark, and update the interval while dragging. A release should end the edit. No coast past the requested minute. A tap or a step control must do the same job.

**Emil Kowalski** [10, 15] works from frequency and origin. A disclosure appearing from its trigger preserves the connection between the action and result. A tooltip delay can protect against the first accidental hover, then impede comparison of nearby targets. Use a stable, visible readout once a site is selected. His animation rule skips keyboard choreography. **Kyle Zantos** [11] treats experimental portfolio motion and high-frequency controls differently. This is his synthesis of designers' work. The distinction is more useful here than one global speed limit.

**Jakub Krehel** [15] shows how tabular figures stop a changing number from pushing its neighbors. **Matthew Butterick** [16] distinguishes equal advances from the separate question of whether figures align vertically or have ascenders and descenders. **Vercel** [9] turns that detail into a review item alongside visible focus, real buttons for actions, links for navigation, explicit transition properties and pause controls. Read the referenced command file. The small skill entry is primarily a pointer.

### Type, light and spacing to try first

Both families are already in [the film's font folder](../films/nli/assets/fonts/), with SIL Open Font License 1.1 notices [16]. Keep those notices with the files, and ensure the static deployment includes that directory. No import, CDN, installation or new font files. Use local `@font-face` URLs relative to the stylesheet. The following is a proposed setting.

| Role | Face and fallback | Size / leading | Setting |
|---|---|---|---|
| The question, once | `Inter-700.woff2`, system-ui | 30 / 36 px phone, 40 / 44 wide | Sentence case, tracking −0.025 em. Let the scene outweigh the words. |
| Voice and studies | `Inter-400.woff2`, system-ui | 16 / 24 phone, 18 / 28 wide | Left align, cap sustained reading at 65ch. Use 14 / 20 only for secondary notes. |
| Delay and duration | `JetBrainsMono-400.woff2`, ui-monospace, monospace | 20 / 28 and 26 / 32 | Reserve six characters for `+mm:ss`. Align colons. Put the changing verdict on its own baseline. |

**Measured locally.** At 20 px the bundled Inter Regular in a Node canvas measured `+08:00` at 69.22 px and `+11:11` at 51.53 px with default figures. The bundled JetBrains Mono measured 72 px for both and for `+09:00`. This is why it earns those six characters. If using Inter alone, test `font-variant-numeric: tabular-nums` on the shipped subset first. At a sign change, speak “less than a second” if appropriate. Rounding a tiny negative value to zero must never create a meeting.

Set text against a reserved patch of opaque ground clear of moving highlights. On `#10232B`, the specimen's `#F3F1E5` text, `#B4CBD0` secondary ink and `#FFBF70` arrival mark give calculated sRGB contrast ratios of **14.28, 9.55 and 9.97 to 1** [17]. The two light colors alone distinguish little against each other. Position, a solid interval versus a dotted gap, and plain words carry the result. Start with 4 px optical adjustments, 8 px within a control group, 16 px phone edges plus safe insets, 24 px between tasks, 32 px wide edges. Align the fixed time label and method text to one edge.

I inspected the accompanying static plate rendered from these local WOFF2 files at 2× a 375 px composition. The timing, pin count, text widths and contrast were checked independently of the browser. The headless capture failed during startup and the interactive browser was unavailable. Browser font shaping, real device fit and final composited contrast are **UNVERIFIED**.

### Motion specification

These are proposed starting ranges. The two curves and control ranges follow Kowalski [10]. The camera timing is a design hypothesis. The measurement rules follow from the experiment.

| Event | Duration and easing | Interruption rule |
|---|---|---|
| Finger, pointer, step key, numerical result | 0 ms transition, update on the next rendered frame | Compute both geometry and digits from one value. No catch-up tween. |
| Playing the illustrative clock | Linear in visible elapsed seconds, with the chosen time scale stated | Pause on request and while hidden. Reset the timestamp on return. Keep visitor dwell separate from simulated delay. |
| Press feedback | 100–140 ms, `cubic-bezier(.23,1,.32,1)` | Change ink immediately at press onset. Never move the hit area. |
| Study annotation | 160–200 ms in, 125–150 ms out, same ease-out | Reveal from the selected mark. Reverse from current opacity. No delay on the next site. |
| Deliberate change from plan to elevation | 650–850 ms, `cubic-bezier(.77,0,.175,1)` | Hold the model still, pivot about the pin. Allow immediate cancellation. Never trigger this during a drag. |
| Keyboard path and reduced motion | 0 ms for all decorative motion | Offer fixed views, explicit steps and a written outcome. |

**Remotion** [12] derives a rendered frame from frame index and fps and clamps its interval. Borrow reproducibility. In the browser sample an elapsed timestamp, since counting frames slows the clock on a loaded GPU. **CloudAI-X** [13] distinguishes elapsed time from integration, updates projection after resize and warns about transparent overdraw. Its examples target r186. I checked the local [r170 module](../vendor/three/build/three.module.js). It has no `THREE.Timer` export. Use animation-frame timestamps. Keep color math linear and apply the display conversion once at output.

**The most dangerous 3D shortcut** comes from a separate shader checklist [14]. A vertex can rise on the GPU while its pickable CPU geometry stays on the ground. The visitor can point exactly at their own future and select someone else's site. Share the time transform with picking, update culling bounds and test the highest point after resizing. Profile the view with the greatest overlap. A single draw call can still paint a pixel many times.

## Traps for the critic

- **Technical decoration.** Tiny technical capitals, a reticle, fake coordinates and a glowing cone can be as generic as the purple hero. Ask what each mark measures.
- **A mystery caused by missing labels.** Delay needs a reference start, units and assumptions at the moment of use. A no-caption rule would make this worse.
- **A false human crowd.** Road geometry and study pins do not supply observed personal itineraries. A visitor trace must be identifiable as their input. A modeled path needs its assumptions [18].
- **A false impossibility.** No qualifying study pin says nothing conclusive about every point between them. Never enlarge the conclusion with the lens.
- **A reward for waiting.** A recruiter must be able to open the work immediately. A film, a scroll sequence or a solved puzzle is an unacceptable admission price.

## Sources

All entries, linked rule files and local references read **20 December 2026**. GitHub links point to live branches. The installed versions below identify the local comparisons. The research used the files as evidence without installing or running any of the skills.

1. Vercel, [The Agent Skills Directory, All Time](https://www.skills.sh/) and [FAQ on ranking and telemetry](https://www.skills.sh/docs/faq). Directory snapshots for [Animate](https://www.skills.sh/emilkowalski/skills/animate), [Design Motion Principles](https://www.skills.sh/kylezantos/design-motion-principles/design-motion-principles) and [CloudAI-X’s Three.js pack](https://www.skills.sh/cloudai-x/threejs-skills).
2. SkillsMP, [Frontend, React & UI Design](https://skillsmp.com/use-cases/frontend-ui-design). FuturizeRush, [Awesome Design Skills for AI Agents](https://github.com/FuturizeRush/awesome-design-skill/blob/main/README.md).
3. zhuyansen, [Awesome Claude Design Skills](https://github.com/zhuyansen/awesome-claude-design-skills/blob/main/README.md), especially “Tested end to end”.
4. designed-by-ai, [Designing with Sleek](https://github.com/designed-by-ai/skills/blob/main/skills/design-mobile-apps/SKILL.md).
5. Anthropic, [Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md).
6. Leonxlnx, [Taste Skill v1](https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/taste-skill-v1/SKILL.md) and [Taste Skill 2.6](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md). Installed Taste 2.5 under `~/.claude/skills/design-taste-frontend/`, `SKILL.md` lines 22–56, 298–378, `references/system.md` and `references/motion.md`.
7. nextlevelbuilder, [UI/UX Pro Max — Design Intelligence](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md). Installed `~/.claude/plugins/cache/ui-ux-pro-max-skill/ui-ux-pro-max/2.15.0/.claude/skills/ui-ux-pro-max/`, `SKILL.md` lines 16–35 and 139–161, `references/quick-reference.md`.
8. Paul Bakaus, [Impeccable](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/SKILL.md), [Craft floor](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/reference/craft-floor.md), [Typeset](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/reference/typeset.md), [Layout](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/reference/layout.md), [Colorize](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/reference/colorize.md) and [Animate](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/reference/animate.md). Dammyjay93, [Interface Design](https://github.com/Dammyjay93/interface-design/blob/main/.claude/skills/interface-design/SKILL.md).
9. Vercel Labs, [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) and [Web Interface Guidelines review rules](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/references/command.md).
10. Emil Kowalski, [Emil Design Engineering](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md) and [Building Animations](https://github.com/emilkowalski/skills/blob/main/skills/animate/SKILL.md).
11. Kyle Zantos, [Design Motion Principles](https://github.com/kylezantos/design-motion-principles/blob/main/skills/design-motion-principles/SKILL.md).
12. Remotion, [Best Practices 4.0.550](https://github.com/remotion-dev/skills/blob/main/skills/remotion-best-practices/SKILL.md) and [Remotion Markup, animations](https://github.com/remotion-dev/skills/blob/main/skills/remotion-best-practices/remotion-markup/REFERENCE.md).
13. CloudAI-X, Three.js skills for [Fundamentals](https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-fundamentals/SKILL.md), [Animation](https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-animation/SKILL.md), [Shaders](https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-shaders/SKILL.md) and [Performance](https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-performance/SKILL.md).
14. cesartevisual, [Three.js Custom Shaders](https://github.com/cesartevisual/threejs-skills/blob/main/skills/threejs-shaders/SKILL.md), displacement and picking.
15. Rauno Freiberg, [Invisible Details of Interaction Design](https://rauno.me/craft/interaction-design), July 2023. Emil Kowalski, [Good vs Great Animations](https://emilkowal.ski/ui/good-vs-great-animations). Jakub Krehel, [Details that make interfaces feel better](https://jakub.kr/writing/details-that-make-interfaces-feel-better).
16. Rasmus Andersson, [Inter](https://rsms.me/inter/). JetBrains, [JetBrains Mono](https://www.jetbrains.com/lp/mono/). Matthew Butterick, [Alternate figures](https://practicaltypography.com/alternate-figures.html). Local [Inter OFL](../films/nli/assets/fonts/OFL-inter.txt) and [JetBrains Mono OFL](../films/nli/assets/fonts/OFL-jetbrains-mono.txt).
17. W3C, [Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/), especially 1.4.1, 1.4.3, 1.4.11, 2.2.2, 2.5.7 and 2.5.8.
18. Option C, [The last minute two people share](04-science-and-math.md), [The place and the material](05-place-and-material.md), [study coordinates](../data/studies.js), [portfolio](../plain.html), [studies map](../map.html) and [Three.js r170](../vendor/three/build/three.module.js).

## What this means for our option

Use these as pass/fail checks on the build. The timing gates come from the round brief. Bracketed numbers point to the evidence above.

- [ ] **At five seconds, freeze the image.** One interval should join two marks at a real pin. Cover the text. The meeting should still occupy the room. Reject a heading facing a decorative map. [3, 5, 8]
- [ ] **By 30 seconds, let me change one thing.** Grab the delay or tap “One minute later”. Keep the pin, camera and departure line still. My previous arrival stays as a thin labeled mark until I reset. [8, 15]
- [ ] **By 120 seconds, let me prove it twice.** Try eight minutes, nine, then eight again. Expect one eligible study pin, none, then the same one. Both individual footprints stay fixed. Show the two intervals and the subtraction on request. [12, 18]
- [ ] **Make the gap measurable.** Offer a fixed-scale close-up before the crossing. Verify 55 seconds together and 5 seconds too late against the same ruler. At exact contact say the travelers share an instant with no time to stay. [14, 18]
- [ ] **Test the characters that move.** Swap `+08:00` for `+11:11` on a 375 px screen, then zoom text to 200%. Neither the colon nor the pin should drift. Let long study names wrap clear of the number. [9, 15, 16]
- [ ] **Check the brightest frame and grayscale.** Require 4.5:1 for normal text and 3:1 for essential graphical boundaries against adjacent colors. Identify the gap by geometry and words with hue removed. [7–9, 17]
- [ ] **Make a finger as precise as a mouse.** Provide 44 × 44 CSS px controls with 8 px separation as our design target. WCAG 2.2 AA uses a 24 × 24 minimum with exceptions. Verify a single tap can do everything a drag does. [7, 17]
- [ ] **Stop and reverse.** Pause the running clock, hide and restore the tab, change direction mid-transition and compare equal elapsed times at 30 and 60 Hz. No jump, deferred action or unrequested audio. [9–13, 17]
- [ ] **Pick the highest visible endpoint.** Tilt, resize and tap again. The ID, displayed minute and selected geometry must agree. At 1440 × 900 target first frame under three seconds and 60 fps through the densest crossing. Reduce pixel ratio or overlapping surfaces before sacrificing the chosen mark. [13, 14]
- [ ] **Give stillness the same answer.** Test keyboard alone, reduced motion and WebGL2 disabled. Offer the comparison in text, visible focus, steps without camera travel and a first-focus link to [plain.html](../plain.html). Announce committed changes only. [7, 9, 17]
- [ ] **Open the actual work from the result.** At the pin disclose its draft parking study, clearly separated from the hypothetical trip. From the question of access, link to the real [GTFS checks](../plain.html#transit). Closing a study restores the exact offset and focus. [8, 9, 18]
- [ ] **By three minutes, verify the portfolio.** From within the experience trace a route to all six works, 26 studies across eight counties, the working map, three tools and films, further tools, credentials, CV and contact. Repeat before touching the clock. [6, 9, 18]
