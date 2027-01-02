# Graph Report - mcp-3d  (2027-01-01)

## Corpus Check
- 9 files · ~68,923 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 662 nodes · 1288 edges · 39 communities (28 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1f39ddfc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- it
- K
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
- .sub
- le
- sr
- .addAttribute
- .copy
- ct
- vercel.json
- zs
- vt
- j
- MCP 3D
- oe
- ue
- q
- zt
- package.json
- .update
- projects-data.js
- oembed.js
- rr
- Fs
- serve.sh
- .draw
- middleware.js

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
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 18_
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

## Communities (39 total, 10 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (63): buildStrandsPalette(), easePower2InOut(), flushResumeCallbacks(), getOptimizedDPR(), getTargetBgFps(), hexToRgb(), hexToRgbArr(), initAcidSquares() (+55 more)

### Community 1 - "_"
Cohesion: 0.04
Nodes (41): _, ae(), at, bs(), ce(), dt, Ei, Et (+33 more)

### Community 2 - "it"
Cohesion: 0.17
Nodes (3): Ds(), it, St

### Community 3 - "K"
Cohesion: 0.08
Nodes (12): be(), br, gt, K, kr, nn(), nr, rn (+4 more)

### Community 4 - "U"
Cohesion: 0.05
Nodes (17): ai(), ci(), di(), _e(), gi(), hi(), ii(), li() (+9 more)

### Community 5 - "ar"
Cohesion: 0.08
Nodes (8): ar, dr(), kt(), mr, Ot, pr(), Ut(), yr

### Community 6 - "pt"
Cohesion: 0.11
Nodes (8): bi(), _i(), pt, Se(), Si(), Ti(), vi(), zi()

### Community 7 - "ks"
Cohesion: 0.10
Nodes (3): ge(), ks, me()

### Community 8 - "V"
Cohesion: 0.11
Nodes (3): De(), qi(), V

### Community 9 - "tn"
Cohesion: 0.15
Nodes (6): fr(), A(), E(), m(), ns(), tn

### Community 10 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 11 - "W"
Cohesion: 0.22
Nodes (3): on, un, W

### Community 12 - ".intersectMeshes"
Cohesion: 0.16
Nodes (3): cr, Ee(), ki()

### Community 13 - "ke"
Cohesion: 0.16
Nodes (4): ji(), ke, we(), xe()

### Community 14 - ".sub"
Cohesion: 0.24
Nodes (3): er, Lt, ur()

### Community 16 - "sr"
Cohesion: 0.21
Nodes (7): sr(), C(), et(), L(), N(), tt(), xs()

### Community 18 - ".copy"
Cohesion: 0.17
Nodes (4): he(), ri(), ui(), ye()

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

### Community 23 - "j"
Cohesion: 0.33
Nodes (4): v(), j(), tr, R()

### Community 24 - "MCP 3D"
Cohesion: 0.33
Nodes (5): Estrutura, Execução local / interna, Integração direta com Notion (`/embed`), MCP 3D, Projetos incluídos

### Community 27 - "q"
Cohesion: 0.09
Nodes (8): As(), en, p(), gr, q, sn, Vr(), ze

### Community 28 - "zt"
Cohesion: 0.24
Nodes (4): Ie(), Ne(), or, zt

### Community 29 - "package.json"
Cohesion: 0.22
Nodes (8): description, name, private, scripts, dev, start, type, version

### Community 32 - "oembed.js"
Cohesion: 0.40
Nodes (5): ALLOWED_HOSTS, ALLOWED_PARAMS, escapeAttr(), handler(), TITLES

### Community 38 - "middleware.js"
Cohesion: 0.67
Nodes (3): config, middleware(), timingSafeEqual()

## Knowledge Gaps
- **56 isolated node(s):** `ALLOWED_HOSTS`, `ALLOWED_PARAMS`, `TITLES`, `fe`, `pe` (+51 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 183 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `it`, `K`, `U`, `ar`, `pt`, `ks`, `V`, `tn`, `.z`, `W`, `.intersectMeshes`, `ke`, `.sub`, `le`, `sr`, `.addAttribute`, `.copy`, `ct`, `zs`, `vt`, `j`, `oe`, `ue`, `q`, `zt`, `.update`, `rr`, `Fs`, `.draw`, `.computeBoundingSphere`?**
  _High betweenness centrality (0.724) - this node is a cross-community bridge._
- **Why does `V` connect `V` to `webgl-backgrounds.js`, `_`, `K`, `.computeBoundingSphere`, `.intersectMeshes`, `ke`, `.sub`, `sr`, `.copy`, `zt`, `.update`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Why does `ks` connect `ks` to `K`, `_`, `q`, `webgl-backgrounds.js`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **What connects `ALLOWED_HOSTS`, `ALLOWED_PARAMS`, `TITLES` to the rest of the system?**
  _56 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06265389876880985 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.041742286751361164 - nodes in this community are weakly interconnected._
- **Should `K` be split into smaller, more focused modules?**
  _Cohesion score 0.07765151515151515 - nodes in this community are weakly interconnected._