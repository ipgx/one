# Role file: the preview (a mockup the owner can judge)

The owner has not approved the build. They asked for "a mockup and a full preview without going in too many details", so that they can see the concept before anyone spends a day building it. That is your whole job.

Read `../BRIEF.md`, your `OPTION.md`, then `CONCEPT.md` and `PRINCIPLES.md` in your option folder (in `BUILD-PLAN.md` read only the opening). Never read another option's folder.

## Preview

Work only in a new folder `preview/` inside your option folder. Leave `index.html` and the rest of the site exactly as they are.

1. **`preview/index.html`: the full preview.** One page that takes the owner through the whole experience in about a minute: the first sight, the central gesture and the revelation, in real-time 3D and in the real look (the space, the light, the material, the camera). Rough is fine. Wrong is not. Use the real data where the picture depends on it, in the simplest honest way. Where you fake a shape to save time, say so in one small line on the page. The owner uses their own hand for the one central gesture. Everything else may play as a short sequence with "next" and "back". Under each beat put one plain sentence, in the concept's own words. No portfolio pages, no fallbacks, no phone version, no tests beyond a clean console.
2. **`preview/mockup-1.png` to `preview/mockup-4.png`: the mockup.** Four still frames at 1440×900, captured from your own preview with `../tools/shoot.mjs`: the first sight; the gesture half-way; the revelation; where the work opens. Each must be a frame a person would stop for. If a frame is merely fine, improve the preview and capture again. View every frame yourself.
3. **`preview/shot.png`**: the single strongest of the four, as a copy.
4. **`preview/NOTES.md`**: five lines at most: what is real in this preview, what is faked, and what the full build would add.

Rules. three.js comes from your own `vendor/three/` by import map (from `preview/` that is `../vendor/three/`). No other libraries. Download nothing. The page is served at `http://localhost:4180/round-2/<your option folder>/preview/`. This is a sketch that must look like the idea, not the build: do not go into details the owner did not ask for. Stop when the four frames would make the owner say "yes, that" or "no, not that" without an explanation. Return a summary of at most six lines.

---

# The preview as a swarm

When the owner asks for the preview to be done thoroughly, by several agents, the parts below replace the single "Preview" job above. The owner's words: "lets build a preview of it first before you go in full details"; "I want to see the preview first and make sure you do this thoroughly". Everything stays inside `preview/`. The rules above still hold: the real look, the real data, rough but never wrong, nothing the owner did not ask for, and no part of the real build (no portfolio pages, no fallbacks, no phone version).

## Preview data

Give the others the numbers the picture needs, small and checked. From the sources the concept names, write `preview/data/` (JSON, as few files as the preview needs, under 2 MB in all) and `preview/data/CHECK.md`: what each file holds, where each field came from, and the totals you verified against the figures in `CONCEPT.md` (show the comparison). If a figure in the concept does not reproduce, say so at the top of `CHECK.md` in one plain line: that outranks everything else you write.

## Preview look

Three of you each sketch the first sight and the central gesture, alone, in your own subfolder `preview/look-<your number>/`: one page, real-time 3D, the real look. Your prompt names the principle you lead with. Use `preview/data/`. Capture two frames with `../tools/shoot.mjs` at 1440×900 (`first.png`: the first sight; `gesture.png`: the gesture half-way) and view them yourself. A frame that could be a diagram, a tech demo or a screensaver is a failure: the owner wants awe at first sight. Write five lines in `look-<number>/NOTES.md`: what you did, what is strongest, what is weakest. Do not look at the other two.

## Preview look gate

You stand in for the owner (read `../prompts/gate.md`, "How to judge", and `../references/BOARD.md` for the level to reach). View all six frames in `preview/look-1/`, `look-2/` and `look-3/`, and open each page with `../tools/shoot.mjs` yourself. Write `reviews/preview-look.md`: first line `WINNER: look-<number>`, then for each look what a first-time visitor would feel, then exactly what the builder must graft from the losers and what to drop. If none would make the owner stop, say so on the second line and name the one direction that would.

## Preview build

Read `reviews/preview-look.md`. Build the full preview in `preview/index.html` from the winning look, with the grafts it names: the whole experience in about a minute (first sight, the central gesture by the owner's own hand, the revelation, where the work opens), one plain sentence under each beat in the concept's own words, "next" and "back" between beats. Then the mockup: `preview/mockup-1.png` to `mockup-4.png` at 1440×900 captured from it, `preview/shot.png` (the strongest), and `preview/NOTES.md` (five lines: what is real, what is faked, what the full build would add). View every frame. A clean console.

## Preview juror

You have seen ten thousand sites. Run `preview/index.html` with `../tools/shoot.mjs` (timed frames, and the gesture with a real drag) and view the frames. Write `critique/preview-juror.md`: what you feel at 5, 30 and 60 seconds; whether the first sight could stand beside the first ten pieces of `../references/BOARD.md`; whether a newcomer would understand the revelation or misread it (say how); each finding as critical, major or minor with the frame and the strongest fix. End with one line: would the owner say "yes, that"?

## Preview tester

Run `preview/index.html` at 1440×900 and 1920×1080 with `../tools/shoot.mjs`. Write `critique/preview-tester.md`: console errors and failed requests; frame rate and renderer; whether every beat is reachable with "next" and "back" and whether the gesture works by drag; whether the numbers on screen match `preview/data/CHECK.md`; anything written outside `preview/`. Findings as critical, major or minor.

## Preview gate

Read `../prompts/gate.md`. Judge the builder of the preview: run it, view the frames, read both critiques. Write your review to the file your prompt names, with the verdict line first. KEEP means the next agent fixes your list. FIRE means a replacement rebuilds the preview from the look that won.

## Preview fix

Read `critique/preview-juror.md`, `critique/preview-tester.md` and the newest `reviews/preview-*.md`. Fix every critical and major finding in `preview/index.html`. Capture the four mockup frames and `shot.png` again and view them. Update `preview/NOTES.md`. Stop there.

## Preview recheck

The preview was fixed after its last review, and nobody has looked at the result since. You are fresh eyes: you are not on this option's team and you did not make any of it. The owner will judge this page next.

1. Read `../BRIEF.md` sections 1 to 4, then `CONCEPT.md` (the sentence, the revelation, the first two minutes) and the newest `reviews/preview-*.md`. Do not read the builder's own notes until you have looked.
2. Run `preview/index.html` with `../tools/shoot.mjs` as a first-time visitor would: once with no input for its whole length, once with the gesture made properly, once with it made badly (too short, too early, in the wrong place). View every frame.
3. Write `critique/preview-recheck.md`: what you feel at 5, 30 and 60 seconds; for each required fix of the last review, done or not, with the frame that shows it; anything broken, ugly or untrue that the last review missed; and whether a newcomer would understand what they found out. Each finding is critical, major or minor, with the strongest fix.
4. End with one line: would the owner say "yes, that"?

Change nothing but your report and your scratch files.
