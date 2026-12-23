# How round 2 was made

This file tells what happened, in order. It is the record, not a pitch. Where it says "the owner", that is the person whose portfolio this is. The three sites: [ZERO](https://ipgx.github.io/zero/) (the reference board), [ZERO POINT ONE](https://ipgx.github.io/zero-point-one/) (round 1), [ONE](https://ipgx.github.io/one/) (this round).

## 1. Why there was a round 2

Round 1 asked three models for three redesigns of the same portfolio from one brief. All three came back as the same page: a menu, a headline on the left, an animated road map on the right, stacked sections. Only the colours differed. The owner rejected all three as having no revelation, no emotion and no presence. The cause was the brief: it kept the page skeleton and handed out three colour themes.

## 2. The new brief

[`BRIEF.md`](BRIEF.md) removes the skeleton. Each option must be an experience in real-time 3D, built on one true thing about how people move, computed live from the real data. It sets seven tests (the sentence; five, thirty and one hundred and twenty seconds; truth; presence; no template; humility; portfolio) and bans the usual landing-page parts. The owner's own page is kept untouched as `plain.html` in every option.

Each option was given a different territory so that the three could not converge again:

| Option | Model | Seed |
|---|---|---|
| A | Claude Fable 5.2, max effort | LIFE: an organism that finds a network with no plan |
| B | Claude Opus 5.5, max effort | MASS: sand, and the least work of moving it |
| C | GPT 6.3 Astra through the Codex CLI, ultra effort | TIME: what a person can still reach |
| D | Claude Opus 5.6, max effort; the owner added it on 21 December 2026 | TENSION: a region that hangs from its own roads |

## 3. One team for each option

Every job is one agent with one role file from [`prompts/`](prompts/). No team reads another team's folder.

1. Six researchers, one strand each: the awarded web, design taste, art and architecture, the science of the seed, the place and the material, awe and voice (`research/`).
2. Three concept writers with different vantages: the mathematician, the architect, the dramatist (`concepts/`).
3. A director chooses one and writes `CONCEPT.md`, `PRINCIPLES.md` and `BUILD-PLAN.md`. A red team attacks it. The director decides every point.
4. Then, only after the owner approves: the build, critics, fixes.

Option D runs the same steps with one more review: a reviewer reads the six research notes, opens their sources, redoes their key computations and can fire a researcher, because the owner asked for thorough research. Its card (`option-d-opus56/OPTION.md`) explains the whole process to the new model and hands on what the first three teams learnt.

## 4. A reviewer after every job, with the power to fire

The owner asked for it in these words: "another agent reviews their work" and "fire agents if you do not like their work and hire others". The rules are in [`prompts/gate.md`](prompts/gate.md). After each job a reviewer who did not make the work reads or runs it and returns KEEP or FIRE. A fired agent is replaced by a different one, who reads the review and does the job their own way. A job has at most three hires. The supervisor reads each stage too and can overrule the reviewer. Every verdict is in each option's `reviews/`.

Fired so far:

| Who | By whom | Why, in short | Review |
|---|---|---|---|
| Option C: all three first concept writers | The supervisor, overruling the reviewer | All three wrote the same small puzzle about two travellers, and used the road network as a floor drawing instead of computing from it | `option-c-gpt/reviews/concepts-1.md` |
| Option C: the composer (a replacement) | The reviewer | Its opening read as copies of a street map, a diagram to tidy rather than something overhead | `option-c-gpt/reviews/concepts-2.md` |
| Option A: the dramatist | The reviewer | The visitor starts in a dark low hall and the vast thing is withheld for 58 seconds | `option-a-fable/reviews/concepts-1.md` |
| Option B: the first director | The reviewer | In the director's own test frames the opening was a dark, featureless ceiling and then a beige lump: awe described in words, never rendered | `option-b-opus/reviews/direction-1.md` |

## 5. Scouting the internet

Eight scouts opened about 290 websites in a real browser and kept what stopped them: six in a first pass (awards, 3D studios, science, art, the strange web, portfolios) and two in a second pass for work from 2024 to 2026 only. A curator ranked the strongest 36 ([`references/BOARD.md`](references/BOARD.md), [the board](references/board.html)). Every site gathered is on [ZERO](https://ipgx.github.io/zero/).

What the board found: craft is not the cause of awe, and neither is new technology. The pieces that stop people put one true thing at the centre, show all of it, and let the visitor's own hand cross the scale. Only six pieces from 2024 to 2026 scored 8 or more out of 10.

## 6. Previews before builds

The owner's rule: "do not begin to build before my approval", and later "lets build a preview of it first before you go in full details". So each option gets a preview: a quick sketch of the first sight, the one gesture and what the visitor finds out ([`prompts/preview.md`](prompts/preview.md)). It is made by a small swarm: one agent checks the data, three sketch rival looks side by side, a reviewer picks one, a builder makes the full preview and four mockup frames, a juror and a tester go through it, the reviewer keeps or fires the builder, then fixes.

## 7. The live floor and the project managers

The owner watched the work on a live page ([`swarm-view/`](swarm-view/)): a floor seen from above with one named bot for each agent, moving while it works, and a "Work ended" zone for those that finished, were fired or were cut off. Clicking a bot opens its record. Each option has a project manager that is a live agent on that option's own model (FABLE, OPUS, ASTRA): the owner talks to it directly, and it tells the owner in its own words when a stage ends.

## 8. What went wrong

- The machine crashed once (a Windows stop error) with every agent running, probably from memory. Work in flight was lost; everything on disk survived. After that, hidden test browsers were capped at three, and browsers and GPT steps wait when memory is low.
- Two captures running at once could photograph each other's page. A scout caught it; the tool was fixed.
- Some websites locate a visitor by internet address, so a few captures showed the capture machine's own town. Those pictures are not published.
- Option A's model (Fable) reached its usage limit in the middle of its preview, before its director had answered the red team. At the owner's request GPT 6.3 Astra makes Option A's preview from that director's concept, and finishes the concept stage (the answer to the red team, then the review). The director's own version is kept unchanged.
- The public reference board fell behind the research for a while because it was pushed by hand. It is now rebuilt and pushed every five minutes.

## 9. Where things stand

This section is rewritten when the state changes.

| Option | Concept | Preview | Build |
|---|---|---|---|
| A | "Grown once, over water", written by the director. GPT 6.3 Astra is finishing the answer to the red team and the review | Being made by GPT 6.3 Astra | Not started |
| B | "Repose", by the replacement director; kept by the reviewer | Made, reviewed and fixed | Not started |
| C | "The Hundred-Year Afternoon", kept by the reviewer | Made, reviewed and fixed | Not started |
| D | In research | After the concept | Not started |

No option has been built. The builds wait for the owner's approval.
