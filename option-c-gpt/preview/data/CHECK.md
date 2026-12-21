# The Hundred-Year Afternoon · Preview data

All preview figures reproduce at the precision in [CONCEPT.md §§2–7](../../CONCEPT.md). At 40 mph the slower directions account for **43.48% of miles and 60.96% of hours**. The cars keep the same speeds throughout the pull.

## Reading the file

[`folds.json`](folds.json) is the only payload (48,768 bytes). Use `data["40"][0]` for the first view. The preview packs four starting roads at two cuts. Changing roads regroups the same driving.

| Field | Meaning and source |
|---|---|
| `"40"`, `"36"` | Dividing speeds in mph from the first pull and daylight scenes. Each contains four arrays in the start order below. |
| `data[cut][start][fold - 1]` | One of 120 folds, stored as `[M,H,B,T]`. M and H sum assigned vehicle-miles and vehicle-hours. B and T sum the same quantities where the original direction satisfies `m < cut * h`. All four are in ordinary units. |
| `strips[0]`, `strips[1]` | US 441 (78095 → 78170), then Oakland Ave (65310 → 68097). Each pair is the original `[m,h]` in **100,000ths**. Use `m/h` for mph and `60*h/m` for minutes per mile. The two equal miles take 1.00000003 and 3.00000570 minutes. These are normalized rates. |

For the horizon, sum columns over **one** start at the chosen cut before dividing. Never average fold percentages. For either the region or a fold, Miles is `B/M` and Hours is `T/H`. Move the edge to `F = B/M + pull * (T/H - B/M)`. Only the endpoints measure traffic. The nick stays at ½.

## Source and checks

Opened the local CFRPM v7 2025 PM assignment in `CFRPM7.gdb` read-only, using the [exporter’s source](../../tools/cover.py) and [assignment procedure](../../concepts/concept-heretic.md#how-to-cut-a-year). In `Loaded_A25`, use `Base_25A_Links_` fields A, B, ROAD_NAME, CENTROID and FAC_TYPE. Keep `CENTROID <> 1 AND (FAC_TYPE < 50 OR FAC_TYPE >= 60)`. Ordered keys match `Base_25A_Links2`. Use `Loaded_A25_PM_VMT` and `Loaded_A25_PM_VHT` directly as m and h, already traffic weighted. Two positive directions equal 40 mph exactly and stay outside the slower set.

Join A and B to `Base_25A_Nodes2.N`. Sort positive directions by squared distance between their endpoint midpoint and the chosen midpoint in US survey feet, then numeric A and B. Pack 8,760 vehicle-hours per fold. Split miles in proportion to hours. The 120th fold uses 0.163486879 of a pitch at full measuring height.

Recomputed with integer hundred-thousandths and exact fractions at splits. Checked all 3,840 fold values and both strips. Hours match exactly at source precision. The largest difference in miles is below 0.000000006 from rounding split amounts. Each of the eight arrays sums back to its source totals at five decimals.

| Check | Concept | Recomputed |
|---|---:|---:|
| Directions / zero pairs | 47,921 / 1,148 | 47,921 / 1,148 |
| Vehicle-miles / below 40 | 38,155,057.73293 / 16,589,195.61976 | 38,155,057.73293 / 16,589,195.61976 |
| Vehicle-hours / below 40 | 1,043,872.14506 / 636,319.04015 | 1,043,872.14506 / 636,319.04015 |
| Full years / remaining hours | 119 / 1,432.14506 | 119 / 1,432.14506 |
| Regional mph / mile median / hour median | 36.55 / 42.26 / 35.53 | 36.55 / 42.26 / 35.53 |
| Whole mph with opposite majorities | 36–42 | 36–42 |
| 40 mph pull at contact / half / extinction | 17.29% / 37.31% / 57.33% | 17.29% / 37.31% / 57.33% |

At 36 mph the slower totals are 12,610,170.02634 vehicle-miles and 531,347.50239 vehicle-hours. For optics only, `x = clamp((F - 0.5)/0.035, -1, 1)` and the visible disc fraction is `(acos(x) - x*sqrt(1-x*x))/π`. The 35 and 43 mph rows check the source only.

| Below | Concept · Miles / Hours / light at Hours | Recomputed · Miles / Hours / light at Hours |
|---|---|---|
| 35 mph | 31.15% / 48.95% / 68.83% | 31.15% / 48.95% / 68.83% |
| 36 mph | 33.05% / 50.90% / 33.78% | 33.05% / 50.90% / 33.78% |
| 40 mph | 43.48% / 60.96% / 0% | 43.48% / 60.96% / 0% |
| 43 mph | 55.04% / 71.05% / 0% | 55.04% / 71.05% / 0% |

## Behind at Hours and 40 mph

Full means F ≤ 0.465, dark means F ≥ 0.535. Only windows 1 and 18 can light the blade. Their shares and the Kennedy fold below also match §7.

| Start index and direction | Hours below in 1 / 18 | Full / partial / dark in concept | Recomputed | Blade lit by | Kennedy fold |
|---|---|---|---|---|---:|
| 0 · Kennedy Blvd 65941 → 60669 | 66.18% / 38.46% | 24 / 15 / 81 | 24 / 15 / 81 | 18 | 1 |
| 1 · US 441 78095 → 78170 | 11.90% / 57.37% | 13 / 14 / 93 | 13 / 14 / 93 | 1 | 71 |
| 2 · US 1 18090 → 10443 · middle mile | 38.92% / 70.33% | 20 / 15 / 85 | 20 / 15 / 85 | 1 | 41 |
| 3 · SR 436 90048 → 94131 · middle minute | 91.67% / 79.88% | 16 / 17 / 87 | 16 / 17 / 87 | Neither | 4 |

At Kennedy the concept’s 120 rising shares and 44 crossings both reproduce. [The review](../../reviews/direction-1.md) distinguishes the 66 moving shutters from 30 always dark and 24 always full. Keep the unclipped share for the coast. Folds 12 and 13 start at 74.04% and 40.79%. Fold 120 rises from 25.18% to 34.00%. Fold 2 ends dark at Kennedy (58.33%) and full at US 441 (39.12%).

For the work opening, [Kennedy figure 2](../../assets/figures/kennedy-blvd/02-taz-revisions-l.jpg) and the [draft summary](../../plain.html#kennedy-blvd) support the zone comparison and 23 stations with areawide percent RMSE falling from 26.64% to 21.96%. That check belongs to the study. The regional hours include free running and cannot tell us delay or headcount. [The concept’s validation caution](../../CONCEPT.md#7-the-computation) concerns overestimated peak hours in a separate run.
