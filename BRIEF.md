# Round 2 brief: an experience, not a page

Four teams each build one option of a portfolio website for a travel demand modeler and transportation planner in Central Florida. Each team works alone, does its own research, defines its own art and architecture principles, and builds in real-time 3D. Read this whole brief, then your `OPTION.md`, then your role file.

| Option | Folder | Built by |
|---|---|---|
| A | `option-a-fable/` | Claude Fable 5.2, max effort |
| B | `option-b-opus/` | Claude Opus 5.5, max effort |
| C | `option-c-gpt/` | GPT 6.3 Astra through the Codex CLI, ultra effort |
| D | `option-d-opus56/` | Claude Opus 5.6, max effort (joined on 21 December 2026) |

## 1. The owner's words

The original wish, verbatim:

> "To create one of the most revolutionary, graphic designing, avant garde, out of the box design elements that are biomorphic, pristine, god like has elements from region, sci-fi like Dune and has roots of ancient times that overlaps with mathematics, artificial intelligence, humility of Andrej Karpathy. People need to have an elevated experience"

On round 1 (three finished options, all rejected), in the owner's words: "absolute junk options"; "this is not out of the box"; it "gives no revelation, no emotion and gives no presence"; "Make it strange, make it weird but make it something that one would feel the impact of".

For this round, in the owner's words: "tell each agent to do their own research"; "it should define art and architecture principles"; "three dimensional it"; "Leave no stone unturned, there are no limits of your thinking"; "create avant garde portfolio website that mathematicians, scientists all will leave their jaw dropped". The owner also asked for research on GitHub (UI/UX design skills, "taste"), on Awwwards, "and many more".

Added during the round, in the owner's words: "I want the feeling of awe when they see the portfolio website"; "another agent reviews their work"; "fire agents if you do not like their work and hire others"; "Scour the internet and search for designs".

## 2. Why round 1 failed

Look at `../option-a-fable/shot-desktop.png`, `../option-b-opus/shot-desktop.png`, `../option-c-gpt/shot-desktop.png`. Then never make that again.

- All three are the same thing: a menu bar, a headline on the left, an animated road map on the right, two buttons, then stacked sections. Only the colours differ.
- The visual is a decoration beside the text. Nothing asks anything of the visitor. Nothing is at stake. Nothing looks back.
- The one real idea (shortest paths spreading from downtown) is explained in a caption instead of being felt.
- It is flat. There is no space to be in.
- The cause was the brief: it kept the page skeleton and handed out three themes. This brief removes the skeleton.

## 3. The bar: seven tests

Every decision must pass all seven. The critics will apply them without mercy.

1. **The sentence test.** A visitor can say what it is in one sentence that has no "website", "page", "hero" or "section" in it. ("It is a ____ and you ____.")
2. **The 5 / 30 / 120 test.** Within 5 seconds: something they have not seen on a screen before. Within 30 seconds: they understand they are inside it and part of it. Within 120 seconds: the revelation, a true thing about how people move that they did not know and now cannot unsee.
3. **The truth test.** The central phenomenon is real mathematics or science, computed live in the browser from the real data, and correct. A specialist finds it deeper the longer they look. Every claim shown is sourced in your research notes. No pseudo-science, no decorative equations, no mysticism passed off as fact.
4. **The presence test.** It answers this visitor, now: their hand, their time, their choices change it and leave a mark. It is never the same twice.
5. **The template test.** Put your screenshot beside the three round-1 screenshots. If a stranger would say "same kind of site, new skin", start again.
6. **The humility test.** One person speaking, first person, plain words, very few of them. Show the small code and the real numbers. Say what the work cannot do. The grandeur belongs to the phenomenon; the words stay small.
7. **The portfolio test.** After three minutes a recruiter, a mathematician or a planner knows who this person is, what they have really done, and how to reach every detail. The works live *inside* the world as consequences of the idea. This is not a screensaver in front of a CV.

**Banned:** menu bars, a headline with buttons beside a picture, card grids, bento boxes, stat tiles, stacked marketing sections, gradient blobs, glass panels, a generic "particle network" background, typewriter text, cursor-follower gimmicks, scroll-jacked slideshows, anything that reads as a landing page. Also banned: copying a specific existing site, and any names, characters, art or logos from Dune. Evoke the feeling only.

## 4. What "three-dimensional" means here

A real space with depth, light and a camera that moves through it: something a person is *in*. Think as an architect: approach, threshold, chamber, revelation, return. Think about mass and void, the scale of one small thing against something vast, light and darkness, material, proportion, silence and sound. A flat picture with parallax does not count.

## 5. Art and architecture principles (required)

Your team must research art and architecture and then **define** five to nine named principles in `PRINCIPLES.md`. For each: the principle in one line; where it comes from (the artist, architect, building, work or tradition, with a source); what it does to a person; exactly how your build embodies it; and how a critic can check that it does. These principles govern the build. They are not a moodboard.

## 6. Seeds

Each option has a seed in its `OPTION.md`: a territory and a true thing at its heart. The seeds are far apart on purpose: **A is LIFE, B is MASS, C is TIME, D is TENSION.** A seed is a starting point, not a cage. Verify every claim in it yourself. If your own research finds something stranger and truer, take it, as long as you stay out of the other territories and still pass every test.

## 7. What must stay true

- The copy in your folder is a **quarry** of real content and data, not a starting design. `index.html` is yours to replace completely.
- `plain.html` is the owner's original page, untouched: every fact, figure, study, film and the CV. Keep it working and link to it quietly from the experience (the same facts, without the theatre). Do not change its facts. It is also the route for screen readers, reduced motion and no-WebGL.
- Inside the experience the real work must be present and reachable: the six works (Kennedy Boulevard widening, Schofield Road corridor model, NOWOCATS subarea model review, CFRPM v8 draft socioeconomic data QA/QC, Oviedo sidewalk master plan, transit access checks from GTFS), the 26 traffic studies in 8 counties, the three tools with their films (ShareFlow AI concurrency map, natural language interface for Visum, ImpactLens), the further tools, and the owner's name, credentials and contact as they appear in `plain.html`.
- Real data is in `data/`: the regional model network (`cover.js`, 25,976 road links), county road segments with volume and capacity (`segments.js`), the studies (`studies.js`), counties, and the figure plates. Use it. Compute from it. Do not fake it.
- **Never invent** a fact, client, number, credential, quote or result. New words may only say what the research notes or the original page support.
- `map.html` (the studies map) must keep working, or be absorbed into the experience with nothing lost.

## 8. Technical frame

- Static files only. No build step, no server code. It must run from `python -m http.server`.
- Real-time 3D with WebGL2. three.js r170 is already in `vendor/three/` (`build/three.module.js`, post-processing and controls in `examples/jsm/`); load it with an import map. You may also write raw WebGL2. WebGPU only with a WebGL2 fallback. No other libraries. **Download nothing** from the internet into the project.
- Target 60 frames a second at 1440×900 on a laptop GPU, with automatic quality scaling so weaker machines still run. First frame within 3 seconds on localhost.
- A phone (375 px wide) gets a designed, lighter version of the same idea. It must not be broken or a dead end.
- `prefers-reduced-motion`, no WebGL2, or a keyboard-only visitor: a still, complete, readable path, with `plain.html` one step away. Text must meet WCAG AA contrast.
- Sound is allowed and can be powerful. Generate it in the browser (Web Audio), keep it off until the visitor chooses it, and give a clear way to silence it.
- A page is already served at `http://localhost:4180/round-2/<your option folder>/`. If that address is down, start your own server on your option's port and stop it when you finish.
- To look at your work: `node ../tools/shoot.mjs <url> <outPrefix> --at 1,5,15,40 --do "<timed mouse and key actions>"`. It runs headless Chrome on the real GPU, saves timed screenshots, and prints console errors and frame rate. Read its header for the options. **Look at your own screenshots** and judge them as an art director would.

## 9. House rules

- Work only inside your own option folder. Read `../BRIEF.md`, `../prompts/` and `../tools/`; change nothing outside your folder.
- Never delete a file. Anything retired moves to `Delte_This/` in your folder.
- Never touch the `T:` drive.
- Web research: never put the owner's name, employer or email in a search query, URL or form. Do not download or run anything from the internet. Reading pages and looking at them is fine. Quote sparingly, in a few words, with attribution.
- Keep tool output small. Do not print whole data files.
- Stop every server and browser you start.

## 10. Files each option leaves behind

`research/` (one note per research strand) · `concepts/` (the competing concepts and the red-team memo) · `CONCEPT.md` · `PRINCIPLES.md` · `BUILD-PLAN.md` · the built site (`index.html` and its code) · `critique/` (every critic's report) · `shots/` (timed screenshots of the finished experience) · `shot-desktop.png` and `shot-phone.png` · `DESIGN-NOTES.md` (what it is, how to run it, what was checked, what is not done).

## 11. The gate: every job is reviewed, and agents are fired

After every job a reviewer who stands in for the owner reads or runs the work and returns KEEP or FIRE (`prompts/gate.md`). A fired agent is replaced by a different one, who reads the review, moves the fired work to `Delte_This/fired/` and does the job their own way. A job has at most three hires. Reviews are in `reviews/` in your option folder: the required fixes in the newest review of the step before yours are binding on you.

Scouts are collecting the most awe-inducing interactive work on the internet in `../references/` (`BOARD.md` and `shots/`). When it exists, it is the level to reach. Learn the mechanism from it. Copy nothing.
