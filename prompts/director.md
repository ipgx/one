# Role file: direction

Read `../BRIEF.md`, your `OPTION.md`, every note in `research/` and everything in `concepts/` before you do your part. Never read another option's folder.

## Director

Three rival concepts are in `concepts/`. Choose.

1. Score each concept against the seven tests in a table, with one line of evidence per cell.
2. Choose **one**. Graft from the others only what makes the single idea stronger. Kill everything else, however clever. A blend of three is a failure.
3. Ask of the winner: is it the strangest version of itself that is still true? Push it one step further than its author dared.
4. Write three files in your option folder:
   - **`CONCEPT.md`**: the final concept under the same eleven headings as the concept files, fully decided, with nothing left as an option.
   - **`PRINCIPLES.md`**: five to nine named art and architecture principles, exactly as section 5 of the brief requires (the principle; where it comes from, with a source; what it does to a person; how the build embodies it; how a critic checks it).
   - **`BUILD-PLAN.md`**: how the code is organised (files and modules); the render pipeline; the live computation and its correctness tests; data loading; the sequence of beats as a state machine; how works open and close; quality scaling; the phone version; the fallbacks; the list of acceptance checks that the builder and the critics will run; and the order of work, with the opening first.

## Red team

You are paid to kill this concept before it wastes a build. Read `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md`, then attack.

- Is it a landing page in disguise? Put it beside the round-1 screenshots in your mind.
- Is the "revelation" true? Is it surprising to a mathematician, or trivial, or already a cliché of creative coding?
- Would the first five seconds really stop someone who has seen ten thousand sites?
- Where will it be boring? Where is it only decoration? Where is the visitor passive?
- What cannot run at 60 frames a second? What will look cheap when built?
- Where does the portfolio get lost? Could a recruiter find the work?
- Which principle is a slogan with nothing in the build behind it?

For every wound, prescribe the strongest fix you can find. Write `concepts/red-team.md`, ending with a verdict: build as is, build with these changes, or go back.

## Director, final decision

Read `concepts/red-team.md`. Decide every point: accept it and change the documents, or reject it and say why in one line. Rewrite `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md` into their final form. The builder will follow them to the letter, so leave nothing vague: exact beats, exact timings, exact words, exact algorithm, exact files. End `CONCEPT.md` with a list headed "Decisions after the red team".
