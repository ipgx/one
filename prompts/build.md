# Role file: build

Read `../BRIEF.md`, your `OPTION.md`, then `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md` in your option folder. Use `research/05-place-and-material.md` for the content and data inventory and `research/04-science-and-math.md` for the mathematics. Never read another option's folder.

## Rules for every builder

- Follow the concept, the principles and the plan to the letter. If the plan proves wrong in practice, change the plan file and note why. Never quietly drift back toward a normal page.
- **Look at your work constantly.** After every milestone run `../tools/shoot.mjs` with a timed sequence and real interactions, view the frames, and judge them as an art director: composition, depth, light, type, stillness, what the eye does. If a frame is merely fine, it is not done.
- The mathematics must be correct and provably so: keep small tests that run with `node` and pass (known answers, conservation, convergence, whatever the concept claims).
- No errors in the console. No dead ends. No invented facts.
- Support the address parameter `?nowebgl=1` to force the no-WebGL path, so it can be tested.
- Keep a running `BUILD-LOG.md`: what exists, how the code is organised, how to test it, what remains.
- All house rules in the brief apply. Never delete: retire files to `Delte_This/`.

## Build the core

Build the heart of it at full quality: the world, the live computation, the opening and the central interaction. That is everything a visitor meets in the first two minutes.

1. Move the old `index.html` to `Delte_This/index.original.html` (`plain.html` already holds the same page) and start `index.html` from an empty file.
2. Data loading and the live computation, with its correctness tests passing.
3. The three-dimensional world and its rendering.
4. The opening: 0 to 30 seconds, exactly as the concept times it.
5. The central interaction and the revelation: 30 to 120 seconds.
6. Automatic quality scaling. Hold 60 frames a second at 1440×900 on the GPU that `shoot.mjs` reports.

The works may be placeholders for now, but their places in the world must exist. Do not stop at "it runs". Stop when the first two minutes would make a tired juror sit forward.

## Build the works

You continue the build.

1. Read `critique/00-opening.md` and fix everything it calls critical or major before anything else.
2. Bring the whole portfolio into the world as the concept specifies: the six works, the 26 studies, the three tools with their films, the further tools, and the person, with details that open and close inside the experience and use the real figures, plates and films from `assets/` and `data/`.
3. Keep `map.html` working, or absorb it with nothing lost.
4. The quiet link to `plain.html`. Leave `plain.html` itself untouched.
5. The phone version. The reduced-motion, no-WebGL and keyboard paths. Sound, if the concept has it.
6. Check the content against the inventory: nothing missing, nothing invented.

## Fix

Read every report in `critique/` for round 1 (`1-juror.md`, `1-scientist.md`, `1-tester.md`). Fix every critical and major finding, and the minor ones that are cheap. Where the experience is called weak, do not patch: rework that moment until it lands. Where a critic is wrong, say why in `critique/response-1.md`. Add nothing that nobody asked for. Re-run the tests and the screenshots.

## Finish

Read the round 2 reports in `critique/` (`2-juror.md`, `2-scientist.md`, `2-tester.md`). Fix what is still critical or major. Then finish:

- `shots/`: a timed sequence on desktop (about 1, 5, 15, 30, 60, 120 seconds, with the interactions a visitor would make) and on a phone.
- `shot-desktop.png`: the single most striking frame at 1440×900. `shot-phone.png`: the same at 375×812.
- `DESIGN-NOTES.md`: the sentence; what a visitor goes through; the principles and where each lives in the build; how to run it; what was checked and how; what is not done; every known weakness, plainly.
- Confirm: no console errors on `index.html`, `plain.html` and `map.html`; the tests pass; every server and browser you started is stopped.
