# Strand 5: the place and the material

Option A (LIFE). Read and computed on 20 December 2026.

**How to trust this note.** Every number in Part 1 was computed from the files in this folder by the scripts in `_scratch/research-5/` (for example `node _scratch/research-5/inspect.mjs data`). Part 2 was read from the sources at the end, marked [n]. The shared web-search budget ran out early, so most of Part 2 comes from known pages opened directly; several are Wikipedia pages, and I name what they cite. What I could not confirm is marked UNVERIFIED.

## Part 1. The material

### 1.1 The folder

- `index.html` is today a byte-identical copy of `plain.html` (91,076 bytes). Replace `index.html`. Never edit `plain.html`.
- `plain.html` and `map.html` resolve all 131 local references. They depend on `css/` (7 files), `js/` (9), `data/` (12), `assets/` (105 files, 30 MB) and `vendor/maplibre-gl.js` with its `.css` (v5.6.0). Do not edit, rename or move these. At run time they also call Google Fonts and OpenFreeMap tiles, nothing else.
- **Links that will break.** `map.html` has 8 links to `index.html` (the name, `#work`, `#studies` four times, `#tools`, `#about`) and `js/map.js` has one (line 152). Once `index.html` is the experience those anchors are gone: re-point all nine to `plain.html`.
- `vendor/three/build/three.module.js` is REVISION 170. Under `examples/jsm/` there are only `controls/OrbitControls.js`, `math/SimplexNoise.js`, 29 files in `postprocessing/` and 17 in `shaders/`. **Not there:** GPUComputationRenderer, fat lines (Line2), loaders, BufferGeometryUtils, a WebGPU build. The jsm files import the bare name `'three'`, so the import map is required.
- `tools/*.py` and `films/` are records, not runnable here: they read folders outside this one. `films/nli/build/map.json` holds Tampa Bay geometry whose volumes, by its own header, are made up. Never show it as a result.

### 1.2 `plain.html`

Real element ids (16): `top`, `cv-map`, `formats`, `work`, `studies`, `tools`, `about` and the nine sheets below. The 26 study ids are `data-id` values on `a.site` links, not element ids. Most sheets also carry six numbers, a method list and a software list; the whole text, in order, is in `_scratch/research-5/plain-outline.txt`.

| id | Sheet and title | Place (centre: lat, lon) | Status | Key numbers |
|---|---|---|---|---|
| `kennedy-blvd` | 01 Kennedy Boulevard widening | Eatonville and Maitland (28.6182, -81.3902) | Draft memorandum, Jul 2026 | 23 count stations; percent RMSE 26.64% to 21.96%; 3 alternatives for 2045 |
| `schofield-rd` | 02 Schofield Road corridor model | Lake and Orange county line (28.4487, -81.6677) | Draft methodology, no runs | 4.5 mi radius; 7 scenarios; 58 developments; 57 roadway projects |
| `nowocats` | 03 NOWOCATS subarea model review | Apopka (28.6687, -81.5365) | Review issued | 143.8 sq mi; 132 developments; RMSE 16.4% to 14.1% |
| `cfrpm-8` | 04 CFRPM v8 draft socioeconomic data QA/QC | Apopka, same centre | Review memo complete | 114 zones; 191 comments; 18 findings; 65 commented, 49 passed |
| `sidewalk-master-plan` | 05 Oviedo sidewalk master plan | Oviedo (28.6400, -81.1880) | In progress | 208 mi surveyed; 43.26 mi under 48 inches; 8,964 trip hazards |
| `transit` | 06 Transit access checks from GTFS | DeLand and Oviedo | Drafts | nearest stops 1.81 mi and 1.99 mi away; 3,687 LYNX stops screened |
| `studies` | 07 Traffic studies | 8 counties | mixed | 26 sites: TIA 10, TOA 2, TFA 3, other 11 |
| `shareflow-ai` | 08 ShareFlow AI concurrency map | Orange County | Prototype | 841 segments; 1,106 mi; 175 over capacity |
| `nli` | 09 Natural language interface for Visum | tested on the Tampa Bay model | Working prototype, v0.5.0 | 142 tools in 15 modules; 1,025 logged calls; 988 test cases |
| `impactlens` | 10 ImpactLens traffic study summary | no site | Concept, mock-up only | none: the data is illustrative |
| `about` | 11 About | | | |

- **The owner, as printed.** Parag Gupta, PTP, RSP1. Senior Transportation Planner/Modeler at Traffic & Mobility Consultants, Orlando, Florida. The only contact is LinkedIn: `https://www.linkedin.com/in/parag-gupta-ptp-rsp1-29413214a`. No email, no phone. `#about` also has a practice list (7), software (10) and earlier tools (3): RSLAM web application, Lee County Congestion Dashboard, TCRPM 5 dashboard.
- **Further tools (11), under `#tools`:** Stopline (Synchro MCP), ReportStudio, Segment Analysis (S), Q project map, Access Analysis Toolkit, CorelDRAW MCP figure tool, iTX trip generation calculator, Synchro LOS table builder, Cube Network Viewer, FlowCast intersection forecaster, County segment mappers.
- **Films (3):** `assets/films/shareflow.mp4` (98 s, 9.2 MB), `nli.mp4` (68 s, 3.9 MB), `impactlens.mp4` (52 s, 1.4 MB): 1280x720 with sound, each with a `.jpg` poster and a `.json`. Each tool sheet also has a scripted animation (`js/mock-*.js`) that lives only in `plain.html`.
- **Figures (32):** `button.fig` elements with `data-full`, `data-title`, `data-kind`, `data-shows`, `data-note`. Files are `assets/figures/<folder>/<name>-l.jpg` (up to 2,000 px) and `-s.jpg` (900 px), with a `figures.json` per folder. Fig. 1 to 4 `kennedy-blvd`; 5 to 8 `schofield-rd`; 9 to 12 `nowocats`; 13 to 16 `cfrpm-8`; 17 to 20 `sidewalk-master-plan`; 21 to 23 `transit`; 24 to 28 `shareflow-ai`; 29 to 31 `ai-tools` (the nli sheet); 32 `impactlens`.
- **Studies (26).** All fields are in `STUDIES`. Counties: Orange 8, Lake 8, Osceola 5, Brevard, Polk, St. Lucie, Sumter and Volusia 1 each. Trip figures are held back for 9: pleasant-hill-road-charter-school, forest-lake, spring-garden, mt-dora-south-connector, dfh-s-eichelberger-rd, mission-rise-sr-19-revels-road, 7-eleven-waterford, winter-garden-christian-academy, crossroads-cornell-parcel. Findings show for only the 7 final ones. Images: 22 in `assets/studies/`; four studies have none.
- **Numbers that look alike but are not.** Oviedo is 209 miles (City inventory), 208 (field survey) and 207.6 (plate). Apopka is 167 v8 zones in frame, 114 review zones and 458 v7 zones. ShareFlow is 1,106 miles by attribute; the drawn lines measure 1,083. Quote each with its own label.

### 1.3 `data/`: twelve files, seven globals

All are classic scripts that set `window.X`. North is up.

| File, global | KB | Structure | Counts | Coordinates |
|---|---|---|---|---|
| `cover.js`, `COVER` | 561 | `meta`, `roads[{cls, lanes, lines}]`, `walls[{vc, line}]` | roads: 16 buckets (4 classes x lanes 1 to 4), 6,402 polylines, 38,139 vertices, 16,287 km. walls: 3,204 lines, 23,181 vertices, 6,633 km, 266 over 1.00 | integers, first pair absolute then deltas, lon then lat: roads in 1e-4 degree, walls in 1e-5 |
| `segments.js`, `OC_SEGMENTS` | 322 | GeoJSON MultiLineString; `id, name, from, to, lanes, cls` | 841 features, 1,066 parts | lon, lat |
| `mock-shareflow.js`, `SF_MOCK` | 108 | `segs[i] = [id, svgPath, v/c, LOS, AADT, fee zone, funded]` | 841, joined one to one to `OC_SEGMENTS` by id; 175 over 1.00; AADT on 832 (42 to 222,000) | paths sit in a 1000x760 SVG box: take geometry from `segments.js` |
| `studies.js`, `STUDIES` | 38 | 26 records: `id, no, name, cat, kind, place, county, lat, lng, where, use, size, scope, date, status, horizon, trips, held, points, docs, img, buildings` | `trips` is `[daily, AM, PM]` or null: shown 16, held 9, none 1 | lat, lng |
| `study-plates.js`, `STUDY_PLATES` | 279 | `{id: [buildingsPath, segmentsPath]}` | 26 discs, 8,165 buildings; wylder-parkway is empty | 800 units = 1 mile across, site at (400, 400) |
| `counties.js`, `COUNTIES` | 52 | GeoJSON outlines; `name`, `at` | 33 counties, simplified to about 200 m | lon, lat |
| `plate-*.js`, `PLATES[k]` | 11 to 171 | `{w, h, mPerUnit, centre:[lon,lat], circle, layers:[{id, kind, d or rings}], labels, meta}`; `d` is SVG path data | six plates | plate units, not rotated |

Plates: **kennedy** 3200x800 at 2 m (3,509 buildings); **schofield** 3000x3000 at 5 m, circular, ring radius 1,448 units = 4.5 miles (1,080 buildings, development areas, projects by horizon); **apopka** 2500x2700 at 10 m (zone lines, flag fills for 50, 13 and 15 zones; `data-view` picks the layers); **oviedo** 2300x2640 at 5 m (2,319 sidewalk segments, 38 gaps, 21 stops); **lynx** 2000x2387 at 31 m (62 routes, 3,687 stops); **votran** 1800x2200 at 5 m (4 routes, 54 stops, two rings).

```js
// [lon, lat] from a packed line
const pts = (a, k) => { const o = []; for (let i = 0, x = 0, y = 0; i < a.length; i += 2) o.push([(x += a[i]) / k, (y += a[i + 1]) / k]); return o; };
for (const r of COVER.roads) for (const l of r.lines) road(pts(l, 1e4), r.cls, r.lanes);
for (const w of COVER.walls) wall(pts(w.line, 1e5), w.vc);
// plate units to lon, lat
const lon = (x, p) => p.centre[0] + (x - p.w / 2) * p.mPerUnit / (111320 * Math.cos(p.centre[1] * Math.PI / 180));
const lat = (y, p) => p.centre[1] - (y - p.h / 2) * p.mPerUnit / 110540;
```

**What the brief gets wrong.** It says `segments.js` holds volume and capacity. It does not. Volume to capacity is in `COVER.walls` (the ratio only) and, for Orange County, in `SF_MOCK` (ratio, level of service, AADT).

**What `cover.js` really is** (from `tools/cover.py`). The model layer had 74,386 links. Connectors were dropped and the two directions merged, giving the 25,976 links the page counts. Those were chained within each class and lane bucket, simplified to 12 m and rounded to about 11 m. Node numbers, speeds, capacities, volumes and directions were not kept. `lanes` is per direction, capped at 4. The walls come from six county layers; the file stores no county, so I inferred the index blocks from the outlines: Orange 0 to 1060, Lake 1061 to 1537, Osceola 1538 to 1738, Brevard 1739 to 2361, Volusia 2362 to 2942, Sumter 2943 to 3203. `COVER.meta.vc` gives six different definitions of the ratio, one per county. Seminole, Polk, Marion and Flagler have no walls.

**The model's extent.** Road length by county: Orange 3,211 km, Polk 2,542, Marion 1,947, Volusia 1,884, Brevard 1,674, Lake 1,369, Osceola 1,248, Seminole 903, Sumter 701, Flagler 470, Indian River 279. That is the nine counties of FDOT District 5 [28] plus Polk and part of Indian River, in a box of 210 x 227 km.

### 1.4 A graph can be rebuilt, and I tested it

`roads` is line work, not a graph. Joined only where vertices are identical it falls into 760 pieces, the largest with 82% of the length. The repair (`route.mjs`):

1. Give every distinct integer vertex a node (31,757).
2. Snap each chain end that touches nothing to the nearest other chain within 30 m, splitting that segment (about 3,370 snaps, nearly all within 15 m).
3. Add a node where two non-freeway chains cross with no shared vertex (1,930). Leave the 2,986 crossings that involve a freeway unjoined: they are bridges.

Result: 33,687 nodes, 38,969 edges, 99.94% of nodes reachable from downtown Orlando. Building it took 0.2 s and one shortest-path pass 16 ms, in plain JavaScript. With two-way nodes contracted it is about 8,400 nodes and 13,700 edges. Limit: step 3 joins a few real non-freeway bridges.

**Checks the builder can assert.** 6,402 polylines, 38,139 vertices; the decoded box equals `meta.bbox`. As lon, lat: the first road line decodes to (-82.2504, 29.4105), (-82.2492, 29.4082), (-82.2482, 29.4069); the first wall has v/c 1.3 and starts at (-81.53452, 28.49447). Walls cut at 0.5, 0.85 and 1.00 give 1,502, 1,218, 218 and 266. On the rebuilt graph, shortest road length from downtown Orlando (lat 28.541, lon -81.379) is 53.8 miles to Lakeland (28.041, -81.947), 53.6 to Daytona Beach (29.217, -81.056), 73.0 to Ocala (29.190, -82.131) and 68.0 to Melbourne (28.059, -80.627). Votran plate point (691, 546) decodes to lon -81.32574, lat 29.08006, the site. `assert.mjs` runs all of these.

### 1.5 What the data can honestly support

- **The real network in 3D.** 38,139 vertices is one draw call.
- **Food from the model itself.** There is no population, employment, zone value or trip table in the folder. But the density of the model's own non-freeway roads peaks where the cities are (`peaks.mjs`: kilometres of road within 5 km, peaks at least 12 km apart). Top ten: downtown Orlando 235, Lakeland 201, Daytona Beach 174, Ocala 170, Kissimmee 150, DeLand 150, Altamonte Springs 147, Winter Haven 139, Ocoee 138, Melbourne 135. The script lists 32 peaks with coordinates. The place names are my reading of the map: check them before printing. The proxy under-weights places with few public roads and many people: Walt Disney World ranks 30th.
- **The works as places.** 25 of 26 study sites lie within 670 m of a model road. Wylder Parkway (Port St. Lucie) is outside the model, as is Tampa Bay, where the Visum tool was tested.
- **A comparison on every edge.** Tube thickness against what was built: class and lanes sit on the same edges, so nothing has to be matched.
- **Measured load on part of it.** 3,038 of the 3,204 walls lie within 15 m of a model road. Orange County adds names, level of service and AADT.

### 1.6 What it cannot support

- Where people live and work, as data. Road density is a proxy and must be called one.
- Travel time. There are no speeds; any speed is an assumption to label.
- Terrain, lakes, coast, rail, airports, land use. County outlines are the only boundary.
- One scale of congestion: six definitions, different years.
- History: there is one network, the 2025 base.
- Every street: a planning model draws few local streets.

**A first look at the seed's question** (`spine.mjs`; equal weights, shortest by length: a sketch, not a result). Join all 496 pairs of the 32 centres by their shortest roads. The union is 3,983 km, 24.5% of the network. It is 57% arterial, against 34% in the whole network; freeways are 22% against 20%. Mean lanes per direction are 1.94 on it and 1.42 off it. The single most shared edge, used by 79 pairs, is a freeway link at lat 28.237, lon -81.643: by my reading of the map, Interstate 4 near US 27.

## Part 2. The place

### 2.1 Deep time and water

- **Twice as wide.** At the last glacial maximum the sea stood about 100 m lower and the peninsula had about twice its present land area. It was drier, with few rivers. Fresh water stood only in sinkholes and limestone basins, and the first people, at least 14,000 years ago, gathered there [10].
- **Old shores.** The sand ridges were barrier islands, beach ridges and spits [9]. The Lake Wales Ridge is ancient beach and dune that has stood above the sea for over a million years [4]. Sugarloaf Mountain, 312 ft, the highest point of the peninsula, is in Lake County, inside the model [6].
- **A dry land in a wet one.** Scrub on these ridges gets about 53 inches of rain a year, but the sand holds none, so it is effectively arid. 85% of it on the Lake Wales Ridge is gone [7]. The Florida sand skink, 4 to 5 inches long with one-toed forelegs, moves through loose sand [8].
- **Water below.** The Floridan aquifer lies under all of Florida and averages 1,000 ft thick; of about 51 inches of rain a year, about 13 reach it [2]. Florida has 720 known springs, 33 of first magnitude. Silver Springs gives 359 million gallons a day, Volusia Blue Spring 102 [11].
- **The law of caves is the seed's law.** Palmer's standard paper on limestone caves: "Flow routes that acquire increasing discharge accelerate in growth", and the rest barely grow. A cave needs 10,000 to 100,000 years to reach a size a person can pass [3]. UNVERIFIED: rates for this aquifer.
- **Collapse.** Winter Park, 8 May 1981: a sinkhole 320 ft wide took a house and five Porsches while the aquifer stood at a record low [12].
- **Flat water.** The St. Johns runs north for 310 miles and falls less than 30 ft, about an inch a mile; tides can reverse it 161 miles upstream [1]. The Green Swamp, in Lake, Pasco, Polk and Sumter, is the head of four rivers and the pressure head of the aquifer [13]. Shingle Creek in Orange County is the northernmost head of the Everglades watershed [14].

### 2.2 First peoples and their routes

- **Windover**, near Titusville. At least 168 people were buried in a pond 7,000 to 8,000 years ago, staked under water in woven cloth. A boy with spina bifida had been cared for about fifteen years. A backhoe found them in 1982 while clearing for a housing development, and the developers moved the planned road [15].
- **At contact:** the Mayaca on the upper St. Johns and the Jororo in what is probably Polk and Osceola, fishers and gatherers; the Ais on the Indian River lagoon, 137 people by 1711 [17].
- **Water was the road.** In 1605 Alvaro Mexia mapped the Indian River with Ais help [17]. Two dugout canoes from De Leon Springs are dated 5,000 and 6,000 years [18]. UNVERIFIED: that they are the oldest in the hemisphere.
- **A mound as a sea mark.** Turtle Mound, built up from 800 to 1400 CE, holds over 35,000 cubic yards of shell and was seen 7 miles out at sea. Other mounds were levelled for road fill [16].
- **Trail, fort, town.** Fort Gatlin (9 November 1838) was probably sited on a main trail; the settlement became Orlando in 1857 [19]. The King's Road (1765 to 1775, to New Smyrna) is said to have begun as an Indian trail on a sand ridge [20]. UNVERIFIED: that sentence has no citation, and I could not confirm that US 17-92 follows the military road.

### 2.3 How the roads came

- **River, then rail.** Steamboats worked the St. Johns. The South Florida Railroad first ran from Sanford to Orlando on 11 November 1880 and reached Tampa in 1884. SunRail has used that line since 2014 [21].
- **Freeways.** Interstate 4, 132.3 miles, was built from 1958 to 1965 and roughly follows that railroad [22]. The Turnpike reached Orlando on 17 July 1963 [23].
- **The crossing chose the city.** In November 1963 Walt Disney flew over, saw the road network with both highways planned, and chose a site near Bay Lake: 27,443 acres, opened 1 October 1971 [24]. UNVERIFIED: the often-given date of 22 November.
- **Growth.** Orange County: 344,311 people in 1970, 1,429,908 in 2020 [25].
- **The loop closed in 2024.** The Wekiva Parkway, 25 miles, completed a beltway of over 100 miles, with 1.5 miles of wildlife bridges [26].

### 2.4 What moves today

- **Visitors.** 75,333,800 in 2024 [27]. The airport handled 57,675,573 passengers in 2025 [28].
- **Commuters, from our own data.** Interstate 4 from the Osceola County line to the Beachline carries 222,000 vehicles a day at v/c 1.78. Of Orange County's 841 segments, 175 are over capacity.
- **Flight.** For Hurricane Irma in 2017 about 6.5 million Floridians were ordered to leave. The shoulder of eastbound Interstate 4 was opened from Tampa to State Road 429 near Celebration: the coast emptied into this region [29].
- **Rockets.** 109 launches from the Space Coast in 2025, against 93 in 2024. Before 2020 the count passed 25 only twice [30].
- **A bear.** M34, a young male collared in 2009, walked more than 500 miles in nine months. In June 2010 he reached Interstate 4 near Celebration, walked west beside it toward Lakeland, came close to the pavement and pulled back, then turned south [31]. An underpass east of the State Road 557 interchange was finished by 2024, and a 44-foot-wide overpass was being built in June 2025 [32]. Vehicles killed 289 bears in Florida in 2025, and 4,694 from 2006 to 2025 (my sum of the yearly figures) [33].

## What this means for our option

1. **Grow it on the real graph.** Rebuild it in the page with the recipe in 1.4 (0.2 s) and run the organism on real roads. Ship the four distance checks as asserts. (Truth test.)
2. **Feed it what the model reveals.** Compute the 32 density peaks live and place food there, with the 25 reachable study sites and the works. Say plainly what the food is. Let the visitor add or move a flake. (Presence test.)
3. **Make the comparison the data can carry.** Tube thickness against built lanes and class, on every edge. The first look says a distance-minimising network runs on arterials far more than on freeways, and that planners gave those same links more lanes. A candidate revelation: the organism measures distance, people measure time, and the freeways are the difference. It needs Strand 4's model first.
4. **Build a chamber at the throat.** The most shared edge in the sketch is Interstate 4 near US 27. The busiest measured segment is Interstate 4 at the Osceola line. A collared bear could not cross that stretch. A vein for us, a wall for him. Two sentences, with sources. Do not draw his track: we have no data.
5. **Name the law once, in three bodies.** More flow, wider channel: the mould's tube, the cave under the road [3], and the owner's own trade, where a segment over capacity draws the money to widen it (ShareFlow: 175 of 841). The mould also prunes. Counties do not. That gap is an honest answer to what he adds.
6. **Spend the third dimension on data.** The region rises 95 m in 210 km and there is no terrain in the folder. Height should mean flow or v/c, as in the owner's wall drawing (Fig. 24).
7. **The dish is already his drawing.** Half-mile discs, a 4.5-mile circle, a lens. Let each work be a dish inside the dish, its plate at true scale, placed by the formula in 1.3.
8. **Descend the ladder for the reversal.** Region, Kennedy strip (3,509 buildings), Oviedo's sidewalks: arteries to capillaries, with 38 gaps and no bus stop within half a mile.
9. **Show the absences.** No walls in four counties, six definitions of v/c, nine studies with trips held back, one site outside the model. Leave them visibly blank and print each definition from `COVER.meta.vc`. (Humility test.)
10. **Let the visitor test resilience.** Cut a link and recompute which centres stay joined and how much longer the paths get: 16 ms a pass. The region supplies the cases: an evacuation on one road, a beltway closed in 2024.
11. **Use deep time as ground, not as medium.** Two sentences: twice as wide, water only in sinkholes, dunes a million years above the sea. Sand as material is Option B's.
12. **Keep his negatives.** The page already says no runs were made, no county review is on record, no product is built. Carry those sentences in unchanged.
13. **Protect the plain route.** Leave `plain.html` and everything it loads alone, and re-point the nine `index.html` links.

## Not confirmed

Besides the items marked UNVERIFIED: whether the Interstate 4 overpass has opened, and the wall index blocks (inferred: 3,179 of 3,204 agree with the outlines). For Strand 4: the experiment has already been run for United States interstates in agar [34].

## Sources

All read 20 December 2026. W = `https://en.wikipedia.org/wiki/`.

1. St. Johns River Water Management District, "St. Johns River". https://www.sjrwmd.com/waterways/st-johns-river/
2. The same, "Florida's aquifers". https://www.sjrwmd.com/water-supply/aquifer/
3. A. N. Palmer (1991), "Origin and morphology of limestone caves", GSA Bulletin 103(1), abstract. https://digitalcommons.usf.edu/kip_articles/4015/
4. Florida Fish and Wildlife Conservation Commission, "Lake Wales Ridge: history". https://myfwc.com/recreation/lead/lake-wales-ridge/history/
5. U.S. Fish and Wildlife Service, "Lake Wales Ridge National Wildlife Refuge" (background). https://www.fws.gov/refuge/lake-wales-ridge
6. Wikipedia, "Lake Wales Ridge", "Lake County, Florida". W Lake_Wales_Ridge
7. Wikipedia, "Florida scrub" (cites Myers 1990). W Florida_scrub
8. Wikipedia, "Florida sand skink" (cites Federal Register 1987). W Florida_sand_skink
9. Wikipedia, "Geology of Florida" (cites Scott 1997; Schmidt 1997). W Geology_of_Florida
10. Wikipedia, "History of Florida" (cites Purdy; Milanich). W History_of_Florida
11. Wikipedia, "List of major springs in Florida" (cites Florida Geological Survey Bulletin 66, 2004). W List_of_major_springs_in_Florida
12. Wikipedia, "Winter Park sinkhole" (cites Orlando Sentinel 1987). W Winter_Park_sinkhole
13. Southwest Florida Water Management District, "Green Swamp Wilderness Preserve". https://www.swfwmd.state.fl.us/recreation/green-swamp-wilderness-preserve
14. Wikipedia, "Shingle Creek (Florida)" (cites USGS 2005). W Shingle_Creek_(Florida)
15. Wikipedia, "Windover Archeological Site" (cites Doran et al., Nature 1986). W Windover_Archeological_Site
16. National Park Service, "Turtle Mound". https://www.nps.gov/cana/learn/historyculture/turtlemound.htm ; W Turtle_Mound
17. Wikipedia, "Mayaca people", "Jororo", "Ais people" (cite Hann 2003). W Mayaca_people
18. Wikipedia, "De Leon Springs State Park". W De_Leon_Springs_State_Park
19. Wikipedia, "Orlando, Florida". W Orlando,_Florida
20. Wikipedia, "Kings Road (Florida)". W Kings_Road_(Florida)
21. Wikipedia, "South Florida Railroad" (cites Turner 2003). W South_Florida_Railroad
22. Wikipedia, "Interstate 4". W Interstate_4
23. Wikipedia, "Florida's Turnpike". W Florida%27s_Turnpike
24. Wikipedia, "Central Florida Tourism Oversight District", "Walt Disney World" (cite Mannheim 2002). W Central_Florida_Tourism_Oversight_District
25. Wikipedia, "Orange County, Florida" (census table). W Orange_County,_Florida
26. FDOT, "Wekiva Parkway". https://wekivaparkway.com/
27. Visit Orlando, "Orlando welcomed 75.3 million visitors in 2024". https://www.visitorlando.org/about/corporate-blog/post/orlando-welcomed-753-million-visitors-in-2024/
28. Wikipedia, "Orlando International Airport"; "Florida Department of Transportation" (districts). W Orlando_International_Airport
29. Wikipedia, "Hurricane Irma" (cites the Florida House select committee report). W Hurricane_Irma
30. B. Byrne, Central Florida Public Media, 26 December 2025. https://www.cfpublic.org/space/2025-12-26/florida-rocket-launches-break-record-reaching-triple-digits-in-2025 ; Spaceflight Now, 20 November 2025.
31. Z. Sampson, Tampa Bay Times. https://www.wptv.com/news/protecting-paradise/floridas-animal-crossing-aims-to-break-barrier-of-i-4 ; A. Henderson, National Geographic, 4 August 2025. https://www.nationalgeographic.com/animals/article/florida-black-bears-hunt-vote-conservation
32. FDOT, "I-4 at SR 557". https://www.swflroads.com/i4-557 ; S. Newborn, WUSF, 26 June 2025. https://www.wusf.org/environment/2025-06-26/new-wildlife-crossing-overpass-over-interstate-4
33. As source 4, "Bear numbers". https://myfwc.com/wildlifehabitats/wildlife/bear/numbers/
34. A. Adamatzky and A. Ilachinski (2012), "Slime Mold Imitates the United States Interstate System", Complex Systems 21(1). https://www.complex-systems.com/abstracts/v21_i01_a01/
