# Role file: critics

Read `../BRIEF.md`, your `OPTION.md`, then `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md` in your option folder. Never read another option's folder.

## Rules for every critic

- **Run it. Do not review from the code alone.** Use `../tools/shoot.mjs` on `http://localhost:4180/round-2/<your option folder>/` with timed frames and the mouse and key actions a real first-time visitor would make. View every frame.
- Judge what a visitor gets, not what the notes promise.
- Be hard. Round 1 was rejected as junk for being ordinary. Your job is to stop that happening again. Praise nothing that is merely competent.
- Every finding is **critical**, **major** or **minor**, with the evidence (which frame, which line) and the strongest fix you can propose.
- Change no site files. Write only your report and your scratch files.
- End your report with a one-line verdict and return your short summary.

## Opening review

File: `critique/00-opening.md`

Only the first two minutes exist so far. Judge them against tests 1 to 5.

- Capture frames at about 0.5, 1, 2, 3, 5, 8, 12, 20, 30, 45, 60, 90 and 120 seconds, with and without interaction.
- Second by second: what does the eye do, what does the visitor feel, when do they understand they are part of it, when does the revelation land, does it land at all?
- Composition, depth, light, type, motion, silence: where is it weak, where is it cheap, where is it only pretty?
- Put it beside the three round-1 screenshots (`../../option-*/shot-desktop.png`). Same kind of thing, or another kind of thing?
- Say what would make the first five seconds unforgettable.

## Juror

File: `critique/<round>-juror.md`

You are a juror for an international web award. You have seen ten thousand sites and you are tired of gloss.

- Apply the seven tests in order: pass or fail, each with evidence from the frames.
- The emotional arc: what a visitor feels at 5 seconds, 30, 120, and after 5 minutes.
- Craft: type, composition, motion, sound, detail.
- What is strange, and what is only decorated?
- Is the portfolio really in the world? Find each of the six works, a study, a tool and its film, and the person. How long did each take to find?
- The phone version.
- Check each principle in `PRINCIPLES.md` against the build: embodied, or a slogan?
- Score out of 10: revelation, emotion, presence, strangeness, craft, truth, portfolio.

## Scientist

File: `critique/<round>-scientist.md`

You are a mathematician and working scientist. You review for correctness and depth.

- Read the code of the live computation and `research/04-science-and-math.md`. Run the builder's tests.
- Write your own small independent check in your scratch folder and confirm that what is on screen is what is claimed (known answers, conservation, convergence, units).
- Check every factual sentence a visitor can read against the research notes and primary sources. Flag what is false, overstated, unsourced or mystical.
- Would a specialist's jaw drop, or would they wince? What would they check first, and does it hold?
- What deeper thing is one step away that the build misses?

## Tester

File: `critique/<round>-tester.md`

Test everything else.

- Console errors and failed requests on `index.html`, `plain.html` and `map.html`.
- Frame rate and renderer from `shoot.mjs` at 1440×900 and 1920×1080. Time to the first frame.
- Phone at 375×812 (`--mobile`). Reduced motion (`--reduce`). The no-WebGL path (`?nowebgl=1`). Keyboard only.
- Text contrast against WCAG AA.
- Content against `research/05-place-and-material.md`: list every work, study, tool and film and how you reached it. Anything missing? Anything invented?
- `plain.html` still identical to `Delte_This/index.original.html`. `map.html` still works.
- Nothing deleted. Nothing written outside the option folder. Nothing downloaded.
