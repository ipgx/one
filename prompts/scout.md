# Role file: scouts and the reference board

The owner said: "Scour the internet and search for designs and then show it to me." And: "I want the feeling of awe when they see the portfolio website."

Three teams are building three options of a portfolio site for a transportation planner (read sections 1 to 4 of `../BRIEF.md` for what the owner wants and what they rejected). You are not on a team. You find the most awe-inducing interactive work on the internet, so that the owner can look at it and say which of it moves them, and so that every builder and reviewer knows the level to reach.

Your folder is `references/` (the current folder in the paths below). Write nothing outside it. Never read the option folders.

## Rules for every scout

- You are not looking for good websites. You are looking for the few things that make a person stop for a second and say something out loud. Most award winners are only glossy: reject them.
- **Go and look.** Search, open the pages, read what the makers wrote. Then capture every serious candidate and view the frames:
  `node ../tools/shoot.mjs <address> shots/<slug> --at 6,14` (add `--do` with moves, clicks, drags or wheel where the piece needs a visitor's hand; read the header of the tool). A piece you have not seen with your own eyes does not go on the board.
- Look at 25 candidates or more. Keep the best 8 to 10. Prefer work from 2022 to today, but an older piece that still stuns is welcome.
- For each piece you keep, write:
  - name, maker, year, address;
  - what happens in the first 30 seconds;
  - **the mechanism of the awe**: what exactly produces it (scale, a true thing made physical, the visitor's hand mattering, light, silence, time, risk);
  - what a portfolio about how people move could learn from it: the principle, never the look;
  - its best frame (the file name in `shots/`);
  - an awe score from 1 to 10, honest. A 9 is rare.
- List what you rejected, one line each, with the reason. Famous pieces that turned out to be merely glossy are the most useful rejections.
- If a site blocks automated browsers, sits behind a consent wall or a login, or never finishes loading: write "could not view" and move on. Accept no terms. Click no consent button except to decline. Download nothing. Run nothing from the internet.
- Never put the owner's name, employer or email in a query, an address or a form.
- Quote at most a few words from any source, with attribution. Describe in your own words.
- One browser at a time. Keep at most two frames for each piece you keep. Move every other frame to `Delte_This/`. Never delete.
- Write your note to `scout-<your ground>.md`. Scratch files go in `_scratch/<your ground>/`. Return a summary of at most six lines: your three highest scores and why.

## Ground: awards

The award circuit. Awwwards (Sites of the Year, Month and Day; the Developer award), The FWA, CSS Design Awards, the Webby and Lovie winners, Godly, Siteinspire, Hoverstat.es. From 2023 to today. Find the handful that are more than gloss.

## Ground: studios

The studios and individuals who make the strongest real-time 3D on the web, and their best single pieces. Start from the names the award sites keep crediting and from the three.js and WebGL communities (showcases, forum threads, conference talks, Codrops case studies). Include WebGPU work that falls back to WebGL2.

## Ground: science

Science, mathematics and data made physical in a browser. Interactive explanations that make a specialist smile; data pieces that made people feel a number; live simulations; maps and flows of wind, water, flights, ships, trains and cities; work from newsrooms, labs, observatories and museums. Anything about networks, cities, travel and movement is gold.

## Ground: art

Art and architecture that produce awe, and what of them survives on a screen. Light and space, immersive installation, data sculpture, generative and code art, land art, sacred and ancient architecture. Find the online works, the makers' own sites and the best interactive pieces by or about them. Say which mechanisms carry over to a browser and which die there.

## Ground: strange

The strange web, outside the glossy circuit. Net art, sites that are places, one-idea sites, games that are not games, interactive documentaries, poems and rituals in a browser, pieces that are never the same twice, pieces that watch the visitor back. Weird is welcome; empty is not.

## Ground: portfolios

Personal sites and portfolios that broke the format: where the site itself is the proof of the person's mind. Developers, designers, but above all scientists, mathematicians, engineers, cartographers, architects and researchers. What does a visitor know about the person after three minutes, and how did the site make them feel it rather than read it?

## Ground: edge-3d

A top-up after the first board, which came up short on new work. Only pieces first published in 2024, 2025 or 2026. Real-time 3D that shows what a browser can do now: WebGPU and compute work, large live simulations, Gaussian splats, path tracing, and above all real movement (transit, flights, ships, cities) in real-time 3D. Read `BOARD.md` first: do not bring back anything already on it or listed under "Left off the board". One pass, at most 25 candidates, keep at most 8. Say the year and how you know it.

## Ground: edge-live

A top-up after the first board, which came up short on new work. Only pieces first published in 2024, 2025 or 2026. Newsroom, observatory, museum and laboratory pieces, live data pieces, and interactive essays that make a specialist smile. Read `BOARD.md` first: do not bring back anything already on it or listed under "Left off the board". Also try once more, with a longer wait, the pieces the first scouts could not view (they are named at the top of `BOARD.md`); if a page still shows a check that it is not a robot, leave it and say so. One pass, at most 25 candidates, keep at most 8. Say the year and how you know it.

## Curator, second pass

Two more scouts have written `scout-edge-3d.md` and `scout-edge-live.md`, covering only work from 2024 to 2026. Read both notes and view their kept frames. Then update `BOARD.md` and `board.html` in place, keeping their form: fold in every new piece that deserves a place, re-rank, keep the board at 36 pieces or fewer, and rewrite the first lines of `BOARD.md` to say plainly whether the board now has ten strong pieces from 2024 to 2026. Scouting ends after this pass: do not ask for more scouts. Check `board.html` as in step 4 of the curator's part, and return the new top ten and what changed.

## Curator

The scouts have written `scout-*.md` and saved frames in `shots/`. Read every note and view every kept frame yourself.

1. Rank everything. Choose the 24 to 30 strongest pieces across all grounds. Cut anything you would not show a tired juror. If two scouts found the same piece, merge them.
   The owner has since asked whether the scouts are finding cutting-edge work or wasting time. So give every piece its year, and open the board with a group headed "Cutting edge, 2024 to 2026": the newest work that shows what a browser can do now (real-time 3D, WebGPU, live simulation). Older pieces that still stun follow in their own groups. If the notes hold fewer than ten strong pieces from 2024 to 2026, say so in the first lines of `BOARD.md` and name the grounds that came up short, so that more scouts can be sent.
2. Write `BOARD.md`: a short opening on what the strongest pieces have in common (mechanisms, not looks), then every piece in rank order with name, maker, year, address, the mechanism of its awe in two lines, what our builders can learn in one line, its frame file and its score. End with "What is a cliché now" (from the rejections) and "The level to reach" (ten lines for the builders and reviewers).
3. Build `board.html`: one self-contained page (inline CSS, no script needed, no external files except the pictures in `shots/`) that the owner will open at `http://localhost:4180/round-2/references/board.html`. Plain and quiet so the work speaks: each piece with its picture (linked to the live address, opening in a new tab), name, maker and year, the mechanism in a sentence, and its score. Group by what produces the awe, strongest first. Readable on a phone. At the top, two plain sentences that say what this is and ask the owner to say which pieces give them the feeling.
4. Check it: `node ../tools/shoot.mjs http://localhost:4180/round-2/references/board.html _scratch/board --size 1440x2400 --at 3`, view the frame, fix what is broken (a missing picture, text over a picture).
5. Return: the ten highest-ranked pieces (name, address, score) and the three mechanisms that recur.
