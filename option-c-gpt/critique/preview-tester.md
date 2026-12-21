# Option C preview test · The Hundred-Year Afternoon

All beats are reachable at both sizes. The main risk is that a visitor stops pulling when the sun goes out and misses the explanation. No critical findings.

## Findings

**Major · The pull looks finished too early.** At 40 mph the sun disappears 57.33% through the stroke, as designed. Release there and both percentages are visible, neither endpoint is selected and the cue still says “Watch the halfway mark.” The visitor has already passed that mark. The two-sentence result and Try 36 mph appear only at Hours. Keep the geometry. After a partial release beyond half, point up again and say “Keep pulling up to reach Hours.” Preserve the first cut. [Cue and controls](../preview/water.js#L229-L254)

| Upward drag from Miles, cumulative CSS pixels | Near the ½ mark | Sun gone | Hours reached | Left to pull after dark |
|---|---:|---:|---:|---:|
| 1440 × 900 | [101](../_scratch/preview-tester/edge1440-7.8s.png) | [155](../_scratch/preview-tester/edge1440-9.9s.png) | [270](../_scratch/preview-tester/edge1440-12s.png) | 115 |
| 1920 × 1080 | [121](../_scratch/preview-tester/edge1920-7.8s.png) | [186](../_scratch/preview-tester/edge1920-9.9s.png) | [324](../_scratch/preview-tester/edge1920-12s.png) | 138 |

**Minor · Next silently restores 40 mph.** At [36 mph](../_scratch/preview-tester/edge1920-13.6s.png), “Turn around” also changes the threshold. [Back once](../_scratch/preview-tester/edge1920-20.8s.png) lands at 40. [Back twice](../_scratch/preview-tester/edge1920-22.1s.png) recovers 36. Make “Restore 40 mph” its own Next step before the turn so each click has a visible inverse. [Navigation](../preview/water.js#L320-L339)

**Minor · The turn sometimes falls below 60 fps.** The first two seconds of the 2.35-second turn measured 51 and 52 fps on first sampling, then 61 on repeat. Check moving frames again on the target laptop before tuning. The settled rate alone misses the dip.

## Runs

I ran [preview/index.html](../preview/index.html) with `../tools/shoot.mjs` in headless Chrome 159 at scale 1. Nine completed runs, 85 frames, **zero console errors and zero failed requests**. The default launch stalled before loading the preview. I used the builder’s [local Chrome launcher](../preview/Delte_This/gallery/local.cjs) for this localhost test. It uses a single process, in-process GPU and disabled Chrome sandbox. The renderer was ANGLE on NVIDIA GeForce RTX 4060 Laptop GPU (0x000028E0), Direct3D11 vs_5_0 ps_5_0, D3D11.

| Viewport | Settled fps | Turn fps | Repeat turn fps | Route |
|---|---:|---:|---:|---|
| 1440 × 900 | [61](../_scratch/preview-tester/buttons.json) | [51](../_scratch/preview-tester/turn1440.json) | [61](../_scratch/preview-tester/loop1440.json) | [Frames](../_scratch/preview-tester/buttons-grid1.jpg) |
| 1920 × 1080 | [61](../_scratch/preview-tester/fullhd.json) | [52](../_scratch/preview-tester/turn1920.json) | [61](../_scratch/preview-tester/loop1920.json) | [Frames](../_scratch/preview-tester/fullhd-grid1.jpg) |

The tool counts animation callbacks for two seconds after the last action. For moving samples the final action was the Turn around click. At rest the scene draws on demand.

**Controls passed.** Next reached Miles → Hours → 36 mph → gallery → Kennedy → Water. Back retraced every beat through the wordless opening, with the extra 40 mph stop above. Real mouse drags worked before and after the invitation, including [reversal at 36 mph](../_scratch/preview-tester/drag-grid1.jpg). The first cut stayed in place. Clicking the slit also opened the study. Back preserved the chosen road, including dark SR 436.

**Numbers passed.** I summed all eight sets of 120 folds in [folds.json](../preview/data/folds.json) and compared the frames with [CHECK.md](../preview/data/CHECK.md).

- One afternoon rounds to 1,043,872 vehicle-hours, 119 years plus 1,432.14506 hours. Miles and Hours below 40 mph read 43.48% and 60.96%. Below 36 mph they read 33.05% and 50.90% with daylight visible.
- The two one-mile strips stayed at 60 and 20 mph and ended at one and three minutes.
- [Kennedy, US 441, US 1 and SR 436](../_scratch/preview-tester/fullhd-grid0.3.jpg) gave 24, 13, 20 and 16 full windows out of 120. Window 18, 1, 1 and neither lit the blade, respectively. The regional 60.96% held.
- [Kennedy figure 2](../_scratch/preview-tester/fullhd-19.3s.png) matched the draft summary for 23 stations, with areawide percent RMSE falling from 26.64% to 21.96%.

**File scope passed.** The builder’s log and file times show only required owner replies and `_swarm/` logs outside `preview/` during the build. Root `index.html` and `plain.html` still have identical SHA-256 hashes. No pre-build snapshot was available. This test added this report, [test evidence](../_scratch/preview-tester/) and owner replies. No site files changed.
