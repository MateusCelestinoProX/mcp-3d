# Graph Report - mcp-3d  (2027-01-01)

## Corpus Check
- 8 files · ~68,684 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 658 nodes · 1284 edges · 37 communities (20 shown, 17 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5854d049`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- it
- zt
- U
- ar
- pt
- ks
- V
- tn
- .z
- W
- .intersectMeshes
- ke
- .scale
- le
- sr
- .addAttribute
- .copy
- ct
- vercel.json
- zs
- vt
- .constructor
- MCP 3D
- oe
- ue
- De
- .sub
- package.json
- .copy
- projects-data.js
- oembed.js
- .multiply
- ji
- serve.sh
- qi

## God Nodes (most connected - your core abstractions)
1. `_` - 208 edges
2. `requestAnimationFrame()` - 44 edges
3. `getOptimizedDPR()` - 36 edges
4. `U` - 35 edges
5. `V` - 33 edges
6. `resize()` - 29 edges
7. `ks` - 25 edges
8. `tn` - 23 edges
9. `W` - 19 edges
10. `sr()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `he()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 14_
- `ke` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 13_
- `sr()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 16_
- `R()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 23_
- `zs` --calls--> `le()`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 15 → community 21_

## Import Cycles
- None detected.

## Communities (37 total, 17 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (63): buildStrandsPalette(), easePower2InOut(), flushResumeCallbacks(), getOptimizedDPR(), getTargetBgFps(), hexToRgb(), hexToRgbArr(), initAcidSquares() (+55 more)

### Community 1 - "_"
Cohesion: 0.04
Nodes (41): _, ae(), at, bs(), ce(), dt, Ei, Et (+33 more)

### Community 2 - "it"
Cohesion: 0.17
Nodes (3): Ds(), it, St

### Community 3 - "zt"
Cohesion: 0.11
Nodes (12): be(), gt, Ie(), Ne(), nn(), or, rn, l() (+4 more)

### Community 4 - "U"
Cohesion: 0.05
Nodes (16): ai(), di(), gi(), hi(), ii(), li(), mi(), ni() (+8 more)

### Community 5 - "ar"
Cohesion: 0.09
Nodes (7): ar, dr(), kt(), mr, pr(), Ut(), yr

### Community 6 - "pt"
Cohesion: 0.07
Nodes (10): bi(), en, _i(), pt, Se(), Si(), sn, Ti() (+2 more)

### Community 7 - "ks"
Cohesion: 0.06
Nodes (8): br, ci(), ge(), K, kr, ks, me(), nr

### Community 9 - "tn"
Cohesion: 0.07
Nodes (12): As(), fr(), A(), E(), m(), p(), gr, ns() (+4 more)

### Community 10 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 11 - "W"
Cohesion: 0.07
Nodes (10): cs, Fs(), is, on, pn, rr, un, W (+2 more)

### Community 14 - ".scale"
Cohesion: 0.31
Nodes (3): he(), Lt, ur()

### Community 16 - "sr"
Cohesion: 0.17
Nodes (9): v(), sr(), C(), et(), j(), L(), N(), tt() (+1 more)

### Community 19 - "ct"
Cohesion: 0.29
Nodes (3): ct(), fi(), ve

### Community 20 - "vercel.json"
Cohesion: 0.25
Nodes (7): cleanUrls, headers, outputDirectory, rewrites, $schema, trailingSlash, version

### Community 21 - "zs"
Cohesion: 0.33
Nodes (3): bt(), Tt(), zs

### Community 22 - "vt"
Cohesion: 0.33
Nodes (3): Es(), Ms(), vt()

### Community 24 - "MCP 3D"
Cohesion: 0.33
Nodes (5): Estrutura, Execução local / interna, Integração direta com Notion (`/embed`), MCP 3D, Projetos incluídos

### Community 29 - "package.json"
Cohesion: 0.22
Nodes (8): description, name, private, scripts, dev, start, type, version

### Community 32 - "oembed.js"
Cohesion: 0.40
Nodes (5): ALLOWED_HOSTS, ALLOWED_PARAMS, escapeAttr(), handler(), TITLES

## Knowledge Gaps
- **55 isolated node(s):** `ALLOWED_HOSTS`, `ALLOWED_PARAMS`, `TITLES`, `fe`, `pe` (+50 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 182 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `it`, `zt`, `U`, `ar`, `pt`, `ks`, `V`, `tn`, `.z`, `W`, `.intersectMeshes`, `ke`, `.scale`, `le`, `sr`, `.addAttribute`, `.copy`, `ct`, `zs`, `vt`, `.constructor`, `oe`, `ue`, `De`, `.sub`, `.copy`, `.multiply`, `ji`, `qi`?**
  _High betweenness centrality (0.733) - this node is a cross-community bridge._
- **Why does `V` connect `V` to `webgl-backgrounds.js`, `_`, `ji`, `zt`, `qi`, `W`, `.intersectMeshes`, `.scale`, `sr`, `.copy`, `De`, `.sub`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Why does `ks` connect `ks` to `webgl-backgrounds.js`, `_`, `tn`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `ALLOWED_HOSTS`, `ALLOWED_PARAMS`, `TITLES` to the rest of the system?**
  _55 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06265389876880985 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.041742286751361164 - nodes in this community are weakly interconnected._
- **Should `zt` be split into smaller, more focused modules?**
  _Cohesion score 0.10507246376811594 - nodes in this community are weakly interconnected._