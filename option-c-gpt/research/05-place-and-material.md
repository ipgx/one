# Strand 5 · The place and the material

Option C · TIME · Evidence checked 20 December 2026

**A place can fall out of your day while it stays exactly where it is.** Give someone an hour in Horizon West. Between two appointments a quarter mile apart, can they fit in a third stop? Three actual portfolio sites give a surprisingly sharp answer to a deliberately simplified question. The visitor can spend the last seconds that change it. No invented commuter is needed.

## A local experiment the builder can reproduce

Use `STUDIES` numbers 15 → 25 → 16. Start at UR5 North Office, stop at Hamlin Lowe’s, finish at Silverleaf Lot 1 Multifamily. Treat their map pins as mathematical points. Choose a hypothetical maximum of 3 mph, 60 minutes between appointments and unrestricted movement over a sphere. These choices belong to the demonstration. None comes from a travel survey.

Use the haversine formula in `tools/plate_votran.py`, radius 3,958.7613 miles. Direct separation of 15 and 16 is 0.25014 mi. The legs via 25 measure 1.26737 and 1.49026 mi. At maximum speed that consumes 55.153 minutes. The earliest arrival at 25 is minute 25.347. The latest departure is minute 30.195. **The entire visit fits inside 4 minutes 51 seconds, rounded.** Four minutes fits. Five fails, even with no streets, signals or barriers to slow you. Reality may rule out both.

For each candidate P draw the vertical interval from `60 d(start,P)/v` to `T − 60 d(P,end)/v`, distances in miles, speed in mph and T in minutes. A required stay fits if and only if the upper endpoint minus the lower is at least the stay. Compare unrounded values. The interval is what a time prism means at one address. The pins are real. The appointments, speed and itinerary are hypothetical.

## Central Florida keeps several kinds of time

**An old coast under an inland journey.** Florida FWC traces the Lake Wales Ridge to beaches and dunes above sea level for more than a million years [1]. Forest Lake, study 06, is in the City of Lake Wales. A useful change of scale is to ask where the shore was, then return to the same pin. The folder contains no ancient coastline or elevation model. An exact former waterline through the site is UNVERIFIED.

**Even a spring has a travel time.** Rain can enter the Upper Floridan aquifer through diffuse leakage, drainage wells and karst openings. A USGS report on Orange County cites Toth and Fortich’s isotope work estimating a mean of approximately 17 years since recharge at both Wekiwa and Rock Springs [2]. A sample collected now carries a history. A mean cannot tell us when one drop entered. That distinction matters just as much for a traffic count.

**What survives of a journey.** The Florida Museum dates a dugout from DeLeon Springs to about 7,000 years ago [3]. Its separately described 21-foot Timucuan canoe dates to about 500 years ago. Keep the makers and dates separate. At Turtle Mound, the National Park Service records that people whom Spanish accounts call Surruque launched canoes eastward from its foot [4, p. 15]. A direction survives. The destination is UNVERIFIED.

Farther south, Old Haulover Canal approximates an ancient portage between Mosquito Lagoon and Indian River. The exact prehistoric crossing is lost. In 1843 Lt. Jacob Blake measured 725 yards between waters, with a high point only 8½ feet above water. His argument for a canal hinged on the labor of repeatedly unloading and loading [4, ch. 2 and p. 44]. Imagine holding a vessel still to unload. On a plan the point stops moving. In space-time the line goes straight up. There is no measured transfer duration here.

**How a road acquired several clocks.** At 701 Lake Lily Drive, Maitland, a state marker measures Fort Maitland, built in 1838, as “a day’s march” from Fort Mellon in Sanford. The US Army used the trail during the Second Seminole War. It curved west of Lake Lily and continued along today’s US 17-92. Orange County paved it in brick in 1915. It became part of the Dixie Highway. Asphalt covered the bricks in the 1960s and came off in 1998 [5]. This was military movement in wartime. It supplies no general walking budget.

In spring 1880 Mahlon Gore took two days to walk from Sanford to Orlando. On October 2 the first train arrived from Sanford [6, p. 11]. Access also depended on who could enter. Under segregation, the 1956 Green Book listed just two Orlando lodgings, the Wells Bilt Hotel and Sun-Glo Motel [6, p. 16]. Those are listings. A route to a door establishes nothing about admission.

**Whose hour?** Census ACS 2020–24 five-year estimates give one-way means of 27.95 minutes in Orange County and 35.22 in Osceola for workers aged 16+ who commute [7]. Doubling either mean cannot establish an individual’s daily travel budget. Visit Orlando reports 76,663,200 visitors in 2025. Domestic leisure visitors stayed 2.9 nights on average, overseas visitors excluding Canada 8.5 [8]. The destination total cannot be added to vehicle counts. A visitor’s last possible departure and a resident’s repeated commute put different constraints on the same road.

**One address, two bulletins.** On October 8, 2024 at 6:15 p.m., Orange County listed Colonial High School, 6100 Oleander Drive, among Hurricane Milton shelters and advertised free LYNX service to shelters. The October 9, 3 p.m. bulletin said Colonial was full and all LYNX service, including ACCESS LYNX, had stopped as of 3. The county later reported sheltering over 2,600 people [9]. This counts people sheltered, a subset of the response. The bulletin time gives no exact instant the last space filled. Meanwhile Florida opened designated shoulders eastbound on I-4 from Tampa to SR 417, keeping both directions available for evacuations and supplies [10]. A road could gain capacity while a destination disappeared. This is historical evidence only.

**A clock that appears to run backward.** NASA had Crew-11 scheduled at Kennedy Space Center for 12:09 p.m. EDT July 31, 2025. Weather scrubbed that attempt. It lifted off from 39A at 11:43 a.m. EDT August 1 [11]. The clock face reads 26 minutes earlier. The event happened 23 hours 34 minutes later. Keep the date whenever the axis crosses midnight.

**Returning to the same beach.** At the Brevard stretch of Archie Carr National Wildlife Refuge, loggerheads nest April–September, green turtles May–October. Greens often nest higher toward the dunes. Even so, after Hurricane Dorian in 2019 UCF estimated losses of 6,700 of 15,305 pre-storm green nests and 2,260 of 10,808 loggerhead nests. Loggerhead peak nesting had passed. Surveyors saw greens laying again the very next day [12]. These are nest estimates. The survey cannot isolate timing as the sole cause.

## Portfolio inventory

Snapshot before redesign [13–15]. `index.html` and `plain.html` were identical, 91,076 bytes each. Preserve `plain.html` and `map.html`. The former has 16 HTML IDs. Its entry points include `#top`, `#cv-map`, `#formats`, `#work`, `#studies` and `#tools`. The remaining ten appear below. `#tools` is a heading band preceding the tool sheets. The study slugs are `data-id` values, **not HTML IDs**.

**`#about`, sheet 11.** Parag Gupta, PTP, RSP1. Senior Transportation Planner/Modeler at Traffic & Mobility Consultants in Orlando, Florida. Portfolio dated 2026. Reuse the LinkedIn href from `plain.html` selector `#about a[rel~="me"]`. No email or separate CV download appears. Practice covers TIA/TOA/TFA, concurrency, proportionate share, turn-lane warrants, Synchro 12 and HCM 7th Edition intersection analysis, LOS, critical movements and timing, county segments, FDOT Traffic Trends, significance tests, ITE 12th Edition trip generation, internal capture and pass-by. Regional models include TCRPM, TBRPM and CFRPM in PTV Visum and Cube. Also listed are ArcGIS Pro, R, Python, MapLibre GL JS, Leaflet, CorelDRAW, Excel, PMTiles, GeoJSON, shapely, pyproj and MCP integrations.

### Six works and all 32 report figures

Each row gives the exact parent ID. In `assets/figures/<folder>/figures.json` read `file,w,h,title,kind,attribution,shows`. Append `-s.jpg` or `-l.jpg` to `file`. Nine manifests, 64 JPEGs. Linked figures open the large files. Folder equals parent ID without `#`, except `#nli` uses `ai-tools`. Numbering below follows `plain.html`. Each folder restarts at 01. Buttons have `.fig[data-full]` and no individual IDs. Keep image credits and the distinction between analysis, concept research and mock-up.

| Sheet and anchor | Owner’s work and status | Numbered images in order |
|---|---|---|
| 01 `#kennedy-blvd` | Kennedy Boulevard widening, Eatonville/Maitland. Apr–Jul 2026 draft. Refined 2025 base, checked 23 stations, areawide percent RMSE 26.64 → 21.96. Three 2045 alternatives, 2050 extrapolated. | [1 network and zones](../assets/figures/kennedy-blvd/01-study-area-network-l.jpg) · [2 TAZ splits before/after](../assets/figures/kennedy-blvd/02-taz-revisions-l.jpg) · [3 existing development aerial](../assets/figures/kennedy-blvd/03-existing-development-l.jpg) · [4 base 2025 volumes](../assets/figures/kennedy-blvd/04-base-year-volumes-l.jpg) |
| 02 `#schofield-rd` | Schofield Road corridor model, Lake/Orange. Nov 2026 draft methodology. Seven scenarios specified, 58 developments, 57 roadway projects inventoried. No runs or forecasts yet. | [5 study area and influence](../assets/figures/schofield-rd/01-study-area-influence-l.jpg) · [6 2050 land use](../assets/figures/schofield-rd/02-2050-land-use-l.jpg) · [7 road projects by horizon](../assets/figures/schofield-rd/03-roadway-projects-horizon-l.jpg) · [8 Hamlin Town Center development](../assets/figures/schofield-rd/04-hamlin-town-center-l.jpg) |
| 03 `#nowocats` | NOWOCATS subarea model review, Apopka. Apr 2025–Jan 2026, issued, study ongoing. Reviewed 132 developments and network coding. Consultant’s revised model reported 14.1% RMSE. | [9 lane discrepancies](../assets/figures/nowocats/01-lane-discrepancies-overview-l.jpg) · [10 north connector changes](../assets/figures/nowocats/02-centroid-connector-changes-l.jpg) · [11 north speed discrepancies](../assets/figures/nowocats/03-speed-limit-discrepancies-l.jpg) · [12 planned Apopka developments](../assets/figures/nowocats/04-apopka-planned-developments-l.jpg) |
| 04 `#cfrpm-8` | CFRPM v8 draft socioeconomic data QA/QC. Jun–Aug 2026, memo complete. Screened 7,264 zones, reviewed 114 around Apopka, 65 commented, 49 passed. | [13 flags by TAZ](../assets/figures/cfrpm-8/01-taz-qaqc-flag-map-l.jpg) · [14 draft dwellings vs 2020 Census](../assets/figures/cfrpm-8/02-du-vs-census-scatter-l.jpg) · [15 employment vs 2023 LODES](../assets/figures/cfrpm-8/03-employment-vs-lodes-scatter-l.jpg) · [16 stakeholder comment themes](../assets/figures/cfrpm-8/04-stakeholder-comment-themes-l.jpg) |
| 05 `#sidewalk-master-plan` | Oviedo sidewalk master plan. Mar–Nov 2026, draft. Survey QA, equity, crash and access review. 1,407 surveyed segments, 208 mi, 43.26 mi narrower than 48 inches. | [17 equity maps](../assets/figures/sidewalk-master-plan/01-equity-small-multiples-l.jpg) · [18 OSM/FDOT inventories](../assets/figures/sidewalk-master-plan/02-sidewalk-inventory-map-l.jpg) · [19 school walks and fast roads](../assets/figures/sidewalk-master-plan/03-school-walk-zones-l.jpg) · [20 canopy](../assets/figures/sidewalk-master-plan/04-tree-canopy-map-l.jpg). 18–20 are concept research. |
| 06 `#transit` | Transit access checks from GTFS. Oct–Dec 2026, draft TIA and memo. DeLand south access 1.81 mi to nearest stop. Oviedo boundary 1.99 mi. | [21 Votran area routes](../assets/figures/transit/01-votran-area-network-l.jpg) · [22 site vicinity](../assets/figures/transit/02-votran-site-vicinity-l.jpg) · [23 LYNX stops near UCF](../assets/figures/transit/03-lynx-ucf-stops-l.jpg) |
| 08 `#shareflow-ai` | ShareFlow AI concurrency map. Oct–Dec 2026 Orange County prototype. Specification, direction and QA. No recorded county adoption. | [24 v/c walls](../assets/figures/shareflow-ai/01-vc-walls-county-l.jpg) · [25 capacity edit, 174 over](../assets/figures/shareflow-ai/02-ui-table-edit-l.jpg) · [26 Reams half-mile lens](../assets/figures/shareflow-ai/03-half-mile-ring-reams-l.jpg) · [27 Segment Atlas](../assets/figures/shareflow-ai/04-segment-atlas-network-l.jpg) · [28 Appendix A 388 vs shapefile 841](../assets/figures/shareflow-ai/05-cms-segment-comparison-l.jpg) |
| 09 `#nli` | Natural language interface for Visum. Sep–Nov 2026 working v0.5.0. Built MCP server, 142 tools in 15 modules, 988 offline cases. | [29 log of 1,025 calls](../assets/figures/ai-tools/01-tool-calls-log-l.jpg) · [30 downtown Tampa TBRPM 2028 export](../assets/figures/ai-tools/02-webmap-downtown-tampa-l.jpg) · [31 Visum editor and assistant, v9.3 base 2020](../assets/figures/ai-tools/03-visum-chat-links-l.jpg) |
| 10 `#impactlens` | ImpactLens traffic study summary. Oct 2026 concept only. | [32 illustrative one-page executive summary](../assets/figures/impactlens/01-executive-summary-mockup-l.jpg) |

### Sheet 07 · `#studies` and all study images

`#studies .site[data-id]` opens `map.html#<id>`. Image paths follow `assets/studies/<id>.jpg` except where a dash marks no image. Month is in 2026. Names match the index. TIA means traffic impact analysis, TOA traffic operations analysis, TFA transportation facilities analysis.

| No. | ID | Study | Month · county · kind · status | Report image |
|---|---|---|---|---|
|01|`lake-barton-apartments`|Lake Barton Apartments|12 · Orange · Concurrency study · Revised|Colonial/Semoran, 1 mi|
|02|`avis-budget-osceola`|Avis/Budget - Osceola|12 · Osceola · Parking study · Draft|Vine/John Young, five parcels|
|03|`zuni-road-estates`|Zuni Road Estates|11 · Osceola · TIA · Report|Zuni north of Jack Brack|
|04|`pleasant-hill-road-charter-school`|Pleasant Hill Road Charter School|11 · Osceola · TIA · Draft|Pleasant Hill/Fountainbleu|
|05|`horizon-west-building-7`|Horizon West Building 7|11 · Osceola · Trip generation memo · Memo|Old Lake Wilson outline|
|06|`forest-lake`|Forest Lake|11 · Polk · Methodology · In progress|—|
|07|`spring-garden`|Spring Garden|10 · Volusia · TIA · Draft|SR 15A, six intersections|
|08|`daly-sumter-warehouse`|Daly - Sumter Warehouse|10 · Sumter · TFA · Report|I-75/CR 475, 2 mi|
|09|`avante-st-cloud`|Avante - St. Cloud|10 · Osceola · TIA · Revised|13th Street aerial inset|
|10|`mt-dora-south-connector`|Mt. Dora South Connector|09 · Lake · TIA · Draft|Wekiva Parkway, 4.55 mi|
|11|`dfh-s-eichelberger-rd`|DFH - S Eichelberger Rd|09 · Lake · TFA · In progress|—|
|12|`mission-rise-sr-19-revels-road`|Mission Rise - SR 19 & Revels Road|08 · Lake · Signal warrant and intersection control evaluation · Draft|SR 19/Revels|
|13|`cvs-babcock-street`|CVS - Babcock Street|08 · Brevard · TIA · Revised|Babcock/St. Johns Heritage|
|14|`7-eleven-waterford`|7-Eleven Waterford|07 · Orange · Concurrency study · In progress|—|
|15|`ur5-north-office`|UR5 North Office|06 · Orange · TOA · Revised|Avalon, ¼ mi|
|16|`silverleaf-lot-1-multifamily`|Silverleaf Lot 1 Multifamily|06 · Orange · TOA · Revised|Porter/Avalon, ½ mi|
|17|`mccaffrey-property`|McCaffrey Property|06 · Lake · TFA · Report|CR 33 near Okahumpka|
|18|`crittenden-alt-key-1775931`|Crittenden, Alt Key 1775931|05 · Lake · Traffic memo · Final|CR 33 narrow parcel|
|19|`crittenden-alt-key-1038464`|Crittenden, Alt Key 1038464|05 · Lake · Traffic memo · Final|CR 33 outlined site|
|20|`city-kia`|City Kia|05 · Orange · Concurrency study · Revised|Taft Vineland, 1 mi|
|21|`winter-garden-christian-academy`|Winter Garden Christian Academy|04 · Orange · TIA · Draft|—|
|22|`interlake-commerce-park`|Interlake Commerce Park|04 · Lake · TIA · Signed and sealed|CR 561/Frankies|
|23|`crossroads-cornell-parcel`|Crossroads Cornell Parcel|04 · Orange · TIA · Draft|West Kelly Park Road|
|24|`chesak-maxey-properties`|Chesak-Maxey Properties|04 · Lake · TIA · Signed and sealed|SR 429/CR 437, two rings|
|25|`hamlin-lowe-s`|Hamlin Lowe's|02 · Orange · Concurrency study · Revised|Hamlin Groves, 1 mi|
|26|`wylder-parkway`|Wylder Parkway|01 · St. Lucie · Methodology · Memo|Midway to Glades Cut-Off alignment|

### Films and further tools

Each tool sheet has `[data-mock]` and `.tk-film video` without IDs. Under `assets/films/` each stem has MP4, JPG poster and JSON (`file,poster,seconds,w,h,sound,title,caption`). All three are H.264, 1280×720, 30 fps with AAC. Durations checked with ffprobe, scenes sampled locally.

- [`shareflow`](../assets/films/shareflow.mp4) · 98 s · 9,229,834 bytes. Walls, fields, lens, source formulas, leveling, funding scenarios, questions, editing and LOS report.
- [`nli`](../assets/films/nli.mp4) · 68 s · 3,911,198 bytes. Zoom, style, filter, validate, preview, undo and confirm a run. Example values.
- [`impactlens`](../assets/films/impactlens.mp4) · 52 s · 1,374,070 bytes. Long study condensed to segment bars, Synchro intersection results and report. Illustrative.

`ul.kit` follows ImpactLens. Its 11 entries have no IDs. Stopline (Synchro MCP) v0.1.0 builds networks via 40 tools. ReportStudio is an advanced report editor build. Segment Analysis (S) v3.9 tests significance and growth in six counties. Q project map is in progress. Access Analysis Toolkit v0.1.0 checks turn lanes. CorelDRAW MCP figure tool is finished. iTX trip generation calculator is in progress. Synchro LOS table builder exports traceable Excel tables. Cube Network Viewer compares binary networks. FlowCast forecasts intersection turns. County segment mappers include 600 Volusia segments.

Earlier work in `#about` includes RSLAM (Richmond Simplified Land use Allocation Model in R Shiny), Lee County Congestion Dashboard (15-minute peak maps) and TCRPM 5 dashboard. No individual IDs.

## What the files actually contain

All 12 `data/` scripts were opened and decoded, 2,074,861 bytes total [14]. They assign globals. Load needed scripts in order with classic `<script src="data/cover.js"></script>` tags before the consumer. Geographic pairs use WGS84 [longitude,latitude] in degrees. SVG uses its own units.

| File · bytes | Global and schema |
|---|---|
| `counties.js` · 52,958 | `COUNTIES` GeoJSON FeatureCollection. 33 Census outlines, 26 Polygon and 7 MultiPolygon. `properties.{name,at}`, representative label point. Simplified 0.002°, rounded 4 decimals. |
| `segments.js` · 329,266 | `OC_SEGMENTS` GeoJSON FeatureCollection. Orange only, 841 MultiLineStrings, 1,066 parts, 7,779 positions. `properties.{id,name,from,to,lanes,cls}`. String IDs, 377 collector, 410 arterial, 54 freeway. Simplified 0.00003°, rounded 5 decimals. No volumes or capacities here. |
| `studies.js` · 38,502 | `STUDIES` array, 26 sites, eight counties. `{id,no,name,cat,kind,place,county,lat,lng,where,use,size,scope,date,status,horizon,trips,held?,points,docs,img,buildings}`. String number, YYYY-MM, nullable horizon text. 10 TIA, 2 TOA, 3 TFA, 11 other. 32 document summaries `{cat,type,date,status}`. Seven sites have three finding strings each. 22 images `{src,w,h,alt,credit}` in pixels, else null. |
| `study-plates.js` · 286,182 | `STUDY_PLATES[id] = [buildingD,segmentD]`. Local SVG 800², center 400,400, radius 804.7 m, dashed ¼ mile at 200 units. 20 have both paths. Only buildings for 06/08/10/21/24. Site 26 has neither. Only Orange, Lake, Osceola, Volusia and Brevard supply road lines. Empty paths mean no geometry mapped. |
| `cover.js` · 574,891 | `COVER.meta` has `model,links,segments,over,counties,vc,bbox`. Bounds [−82.5356,27.6291,−80.3808,29.6707]. `roads` has 16 `{cls,lanes,lines}` groups. `walls` has 3,204 `{vc,line}` parts. |
| `mock-shareflow.js` · 110,971 | `SF_MOCK`. `box` 1000×760 local SVG, east right, south down, 69.05 mi/degree latitude, longitude scaled by cos(28.56°). `county` path, `segs` 841 rows, `zones` four [count,x,y], `lens` {c,r,z,bars} with three [id,angle°,vc], `reams` {c,z}. Centers/radius in drawing units, z zoom. |

`trips` holds 16 arrays [daily, AM peak hour, PM peak hour] of project trip generation. McCaffrey AM is null. Nine held records have `held:true` and null trips. Avis/Budget also has null trips. Never substitute zero or aggregate across horizons.

**Two different road products.** CFRPM v7 2025 base has 25,976 merged road links before drawing. `tools/cover.py` removes connectors, collapses opposite directions by unordered node pair, retains highest class and maximum lanes clipped to 1–4, chains by class and lanes, simplifies at 12 m in UTM 17N. The file holds 6,402 chains with 38,139 positions across freeway, arterial, collector and local. Joining adjacent positions in both directions and merging only identical coordinates yields 31,757 vertices in 860 components. The largest has 22,614 vertices. This measures fragmentation of the drawing. Original topology, direction, speeds, timed flows, trajectories and forecast distributions are absent.

Walls simplify at 4 m, 23,181 positions. No IDs, county tags or raw volumes survive. Of ratios rounded to two decimals, 266 exceed 1 and 15 equal 1. `meta.vc` distinguishes Orange peak direction including commitments, Lake peakVC, Osceola 2026 peak direction, Brevard volume/maximum acceptable volume, Volusia 2025 daily and Sumter 2023 peak direction/service volume. Comparing them as simultaneous congestion would mislead.

`SF_MOCK.segs` packs [id,SVG path,final v/c,LOS,AADT,fee zone,funding]. AADT is vehicles/day, nine zeros may encode missing values. Zones 1–4 cover 838 rows, three have code 0. Funding 0/1/2 means none/full/partial. `table` has only five [id,road,lanes,peak capacity,v/c,LOS] rows. `sum` has n, mi, over, avg (length-weighted). `run` has segments, fully, delay (vehicle-hours), co2 (kg) saved per peak hour and compare {value,worst,people} delay estimates. All 841 IDs join uniquely. Test strict >1 before rounding. Three decimals give 175, two give 171.

### Six SVG plates

`data/plate-<key>.js` adds `PLATES[key]` with `w,h,mPerUnit,centre,circle,layers,labels,meta`. Center in degrees. From center use 111320 cos(center latitude) m/degree east and 110540 north. Divide by m/unit, add east to half-width, subtract north from half-height, round. Layers have `id,kind,d` (fill, line, dots) or ring with `rings:[{cx,cy,r}]`. Labels use `x,y,text`. Counts below use metadata, independent of merged paths.

| Key · bytes | Viewbox @ m/unit · layers/labels | Material |
|---|---|---|
| kennedy · 134,624 | 3200×800 @2 · 5/4 | 3,509 buildings, zones, segments, 3.03 mi corridor, four breaks |
| schofield · 175,325 | 3000² @5 · 11/0 | Only circular clip. 4.5 mi ring, 5.9 mi corridor, 1,080 footprints ≥35 m long dimension, 20 development areas by 2030 and 34 later. Project features by horizon number 12 by 2030, 6 in 2031–35, 4 in 2041–50 and 33 unfunded/beyond. These differ from inventory totals. |
| apopka · 128,187 | 2500×2700 @10 · 9/0 | 458 v7 zones, 205 segments. v8 has 167 zones, 129 flag rows across 78 zones, 51 flagged within 114 reviewed. Two gaps. Automated flags differ from comments. |
| oviedo · 74,437 | 2300×2640 @5 · 7/1 | 2,319 City lines, 207.6 mi by stored lengths, 38 missing-gap centroids, 21 stops, UCF Superstop nearest. `#formats` says 209 inventory miles. Reconciliation UNVERIFIED. Keep field survey separate. |
| lynx · 158,050 | 2000×2387 @31 · 6/0 | 62 routes, 3,687 stops, Oviedo, 3 mi context, routes 13/104 highlighted |
| votran · 11,468 | 1800×2200 @5 · 5/2 | South access, ¼ and 1 mi rings, zero stops inside either, 54 framed, routes 30/31/60/61X, nearest 2669 WALMART DELAND. Neither transit plate contains schedules. |

```js
// First integer pair absolute, then deltas. Reset per line.
function decode(a, k) {
  let x = 0, y = 0
  return Array.from({length: a.length / 2}, (_, i) =>
    [(x += a[2*i]) / k, (y += a[2*i+1]) / k])
}
const roads = COVER.roads.flatMap(g => g.lines.map(l => decode(l, 1e4)))
const walls = COVER.walls.map(w => [w.vc, decode(w.line, 1e5)])
const labels = COUNTIES.features.map(f => f.properties.at)
const byId = new Map(SF_MOCK.segs.map(r => [r[0], r]))
const joined = OC_SEGMENTS.features.map(f => byId.get(f.properties.id))
console.assert(roads.length === 6402 && joined.filter(r => r[2] > 1).length === 175)
// js/plate.js, with two empty holders supplied by the caller
drawPlate(plateEl, PLATES.kennedy, {miles: 0.5})
drawDisc(discEl, STUDY_PLATES[STUDIES[0].id])
```

## Sources

All read 20 December 2026. Numbers in brackets refer to this list. Local addresses are relative to the option root.

1. Florida Fish and Wildlife Conservation Commission, [Lake Wales Ridge — History](https://myfwc.com/recreation/lead/lake-wales-ridge/history/).
2. Byrne, Smith and Repert, USGS (2012), [Potential for Denitrification near Reclaimed Water Application Sites in Orange County, Florida, 2009](https://pubs.usgs.gov/of/2012/1123/pdf/OFR_2012_1123.pdf#page=11), citing the 2002 isotope estimates.
3. Florida Museum, [Pine Canoe](https://www.floridamuseum.ufl.edu/100-years/object/pine-canoe/).
4. Susan Parker, NPS (2008), [Canaveral National Seashore Historic Resource Study](https://www.nbbd.com/godo/cns/Canaveral-Nat-Seashore-Research.pdf#page=52), chapters 2–4, mirrored scan.
5. Florida Division of Historical Resources, [Orange County historical markers, Lake Lily Drive](https://apps.flheritage.com/markers/markers.cfm?county=orange).
6. Dickinson and Kilby, [Weather, Water, Railroads, and Good Roads](https://www.thehistorycenter.org/wp-content/uploads/2025/04/Spring-2025_Reflections_lr.pdf#page=11), Orange County Regional History Center, Reflections, Spring 2025.
7. US Census Bureau via FRED, Mean Commuting Time for Workers (5-year estimate), [Orange](https://fred.stlouisfed.org/series/B080ACS012095) and [Osceola](https://fred.stlouisfed.org/series/B080ACS012097).
8. Visit Orlando, [Data and Trends](https://www.visitorlando.org/about/resources/data-trends/), 2025 visitor profiles.
9. Orange County, [Milton Updates](https://newsroom.ocfl.net/media-advisories/press-releases/2024/10/milton-updates/), October 8–11, 2024.
10. Florida Governor’s Office, [State Preparedness Efforts for Hurricane Milton](https://www.flgov.com/eog/news/press/2024/governor-ron-desantis-issues-updates-state-preparedness-efforts-hurricane-milton-4), FDOT operations.
11. NASA, Crew-11 [Remains on Schedule](https://www.nasa.gov/blogs/commercialcrew/2025/07/31/nasas-spacex-crew-11-remains-on-schedule-launch-less-than-20-minutes-away/), [Weather Review for Next Launch Attempt](https://www.nasa.gov/blogs/commercialcrew/2025/07/31/nasa-spacex-complete-weather-review-for-next-crew-11-launch-attempt/), [Liftoff](https://www.nasa.gov/blogs/commercialcrew/2025/08/01/liftoff-nasas-spacex-crew-11-begins-journey-to-international-space-station/).
12. UCF College of Sciences (2019), [Hurricane Dorian Washes Out More than 8,000 Sea Turtle Nests](https://sciences.ucf.edu/news/hurricane-dorian-washes-out-more-than-8000-sea-turtle-nests/).
13. [Original portfolio](../plain.html), [studies map](../map.html), `js/{site,tools,plate,map,cover}.js`, `js/mock-*.js`. Nine JS files, seven stylesheets. `vendor/` contains MapLibre and three.js r170.
14. [Packed data](../data/) itemized above. Packing code in `tools/{build,cover,mock_shareflow,plates,plate_*}.py`. External source archives UNVERIFIED. Keep Overture, OpenStreetMap, OpenFreeMap, OpenMapTiles, county and GTFS credits as applicable.
15. [Figures](../assets/figures/), [study images](../assets/studies/), [film files and descriptions](../assets/films/), `assets/favicon.svg` (four blocks and a point). `films/{nli,impactlens}/` contain production sources. Direct contact-sheet and sampled-frame review. Browser capture with `../tools/shoot.mjs` failed, so in-page rendering is UNVERIFIED.

## What this means for our option

1. Start between 15 and 16. Their near coincidence hides the cost of visiting 25. Rotate from overhead until the height of the available visit becomes visible [14].
2. Give the visitor four minutes at 25, then let them add one. Collapse the interval at the exact threshold. Leave the address lit so the loss is unmistakable [14].
3. Record a pause as a vertical line. Haulover gives the physical reason a transfer occupies height without much displacement [4].
4. Label the clock, date and units at every scale. Cross midnight once with Crew-11 and let the elapsed time keep rising [11].
5. Make the visitor’s trace the only observed trajectory. Keep it session-local. Leave the regional roads on the floor as context for the prism [14].
6. Join Kennedy’s `215`, `215.1` and `216` to ShareFlow by string ID. Reveal 1.048, 0.785 and 0.711 future v/c along one corridor. Keep the 2025 validation separate [13–14].
7. Let Schofield’s seven proposed scenarios end in blank result space. Lead back to Kennedy to see what validation actually required [13].
8. Peel Apopka’s v7 network review away from v8 input checks at the same center. Switch from lane corrections to flagged zones and their evidence [13–14].
9. Place a half-mile ring against Oviedo’s boundary. Reveal the 1.99-mile separation before showing the sidewalk review and transit sheets. No invented waiting times [13–14].
10. Offer the two dated Milton bulletins as a historical comparison. Change service and admission independently. Never use the scene for emergency routing [9–10].
11. Keep every project selectable even when the clock excludes it. Provide keyboard links to the same `map.html#<id>` sheets, films and `plain.html#about`. Time may constrain the experiment. It must never constrain access to the work [13–15].
