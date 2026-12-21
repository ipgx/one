VERDICT: KEEP

# The Hundred-Year Afternoon · Preview 1 · Builder 1 of 2

[Open all Option C previews](http://localhost:4180/round-2/option-c-gpt/_scratch/preview-gate-1/) · [Go straight to the full preview](http://localhost:4180/round-2/option-c-gpt/preview/)

## Awe check

I would stop for the [first sight](../preview/mockup-1.png). The brass stays within reach while a second rim of stone slips out from overhead. I can put out that distant sun with one pull. What makes me stay is the bright line inside my shadow, pointing back towards the sun I just buried. I turn because I want to know what could still be shining through the hole I made.

That earns its place beside [The Last Reviews](../../references/shots/awards-thelastreviews-c-44s.png). I can trace one light to one record and make it disappear. [Airfoil](../../references/shots/science-ciech-airfoil-b-12s.png) does one thing better. I can see what my hand changed right where I’m looking. Here I mistook the eclipse for the end of the measurement. Keep this builder’s space and fix that mistake first.

## Evidence

- **The traffic shapes the stone.** I replaced each fold’s two shares with the regional shares in memory. Compare [the real ridge](../_scratch/preview-gate-1/ridge-3.3s.png) with [the control](../_scratch/preview-gate-1/ridge-6.8s.png). The 108 px drop between folds 12 and 13 vanishes. The sun stays put. All eight sets of 120 folds sum to the [checked totals](../preview/data/CHECK.md). See [water.js, lines 110–132 and 161–179](../preview/water.js#L110).
- **Three different events look like two.** At 1440 × 900 my drag crossed [½ at 101 px](../_scratch/preview-gate-1/visit-8s.png), went [dark at 155 px](../_scratch/preview-gate-1/visit-14s.png) and reached [Hours at 270 px](../_scratch/preview-gate-1/visit-18s.png). At dark both shares already show, neither is selected and the arrow is gone. I still have 115 px to pull. At [36 mph](../_scratch/preview-gate-1/visit-24s.png) daylight returns while slower roads still take 50.90% of the hours.
- **The cut survives.** From [Kennedy](../_scratch/preview-gate-1/visit-34s.png) to [US 441](../_scratch/preview-gate-1/visit-38s.png) the light jumps sides. At [SR 436](../_scratch/preview-gate-1/once-20.2s.png) both sources go dark. I clicked the unlit slit, opened [figure 2](../_scratch/preview-gate-1/once-22.1s.png) and returned to [the same cut and regional reading](../_scratch/preview-gate-1/once-27s.png).

I reviewed the earlier rulings, both critiques, the three rejected desktops, all 71 board images, all four 1440 × 900 mockups and every timed capture. `shot.png` matches the strongest frame, mockup 1, byte for byte. I ran `../tools/shoot.mjs` at 1440 × 900 and 1920 × 1080 with staged and uninterrupted drags, clicks and keys. Default Chrome stalled before loading. The builder’s [local launcher](../preview/Delte_This/gallery/local.cjs) ran the preview with Chrome’s sandbox disabled. Both runs had zero console errors or failed requests and 61 fps at rest on the RTX 4060. The [tester](../critique/preview-tester.md) measured 51–52 fps on the first turn and 61 on repeat.

## Required fixes

1. **Show where Hours is.** After the wordless opening, mark the Miles and Hours stops beside the fixed ½ nick. Restore the upward cue on partial release. After crossing half at 40 mph, say “Keep pulling up to reach Hours.” Keep the first cut and the paired endpoint readings. Put only the active endpoint’s share at the edge. At 36 mph leave room for 50.90% just 8 px above the nick at 900 px high. Keep the speeds fixed and the one-minute and three-minute lengths visible. Preserve the actual eclipse timing. [water.js, lines 229–254](../preview/water.js#L229)
2. **Restore 40 mph before turning.** I agree with the [juror](../critique/preview-juror.md) that this is major. One press of Next takes me from [daylight](../_scratch/preview-gate-1/once-11.7s.png) to [darkness during the turn](../_scratch/preview-gate-1/once-13.2s.png). Give Restore 40 mph its own Next step. Let me see the restored eclipse at rest, then offer Turn around. Back must retrace both steps. The gallery uses 40 mph throughout. [water.js, lines 119 and 320–339](../preview/water.js#L320)
3. **Say what the road choice changes.** Replace “Start the first year at” with “Group the same afternoon by distance from”. Put the fixed 60.96% of hours below 40 mph beside the changing full-window count. Confirm 24, 13, 20 and 16 in road order. A newcomer should see the same driving regrouped, with no suggestion of four forecasts. [index.html, lines 87–95](../preview/index.html#L87)
4. **Name the study result.** Use “Model error against traffic counts at 23 stations” above the exact areawide percent RMSE change, 26.64% to 21.96%. Retain the July 2026 draft label. This is a check of the study model. [Original, line 64](../plain.html#kennedy-blvd) · [Preview, lines 104–107](../preview/index.html#L104)
5. **Verify the handoff.** Retry a release at extinction and a full pull at both desktop sizes. Check the turn while moving and the console. Recapture and view all four mockups, copy the strongest to `shot.png` and update the five-line `NOTES.md`. Stop at the preview.
