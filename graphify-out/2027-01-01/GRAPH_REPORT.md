# Graph Report - mcp-3d  (2026-12-30)

## Corpus Check
- 4 files · ~62,967 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 635 nodes · 1264 edges · 28 communities (22 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `00257399`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- W
- q
- U
- ar
- pt
- ks
- V
- tn
- .z
- zt
- .intersectMeshes
- ke
- .copy
- le
- sr
- .addAttribute
- .sub
- ct
- vercel.json
- zs
- vt
- j
- MCP 3D
- oe
- ue
- .constructor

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
- `ke` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 13_
- `sr()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 16_
- `R()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 23_
- `zs` --calls--> `le()`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 15 → community 21_
- `Rt()` --calls--> `Ds()`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 2_

## Import Cycles
- None detected.

## Communities (28 total, 6 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (63): buildStrandsPalette(), easePower2InOut(), flushResumeCallbacks(), getOptimizedDPR(), getTargetBgFps(), hexToRgb(), hexToRgbArr(), initAcidSquares() (+55 more)

### Community 1 - "_"
Cohesion: 0.04
Nodes (42): _, ae(), at, bs(), ce(), dt, Ei, Et (+34 more)

### Community 2 - "W"
Cohesion: 0.06
Nodes (12): cs, Ds(), Fs(), is, it, on, rn, rr (+4 more)

### Community 3 - "q"
Cohesion: 0.07
Nodes (11): As(), br, p(), gr, K, kr, nr, q (+3 more)

### Community 4 - "U"
Cohesion: 0.05
Nodes (16): ai(), di(), _e(), gi(), hi(), ii(), li(), mi() (+8 more)

### Community 5 - "ar"
Cohesion: 0.08
Nodes (7): ar, dr(), kt(), mr, pr(), Ut(), yr

### Community 6 - "pt"
Cohesion: 0.06
Nodes (10): bi(), en, _i(), pn, pt, Se(), Si(), sn (+2 more)

### Community 7 - "ks"
Cohesion: 0.09
Nodes (4): ci(), ge(), ks, me()

### Community 8 - "V"
Cohesion: 0.08
Nodes (4): De(), ji(), qi(), V

### Community 9 - "tn"
Cohesion: 0.15
Nodes (6): fr(), A(), E(), m(), ns(), tn

### Community 10 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 11 - "zt"
Cohesion: 0.12
Nodes (10): be(), gt, Ie(), Ne(), or, l(), zr, h() (+2 more)

### Community 12 - ".intersectMeshes"
Cohesion: 0.18
Nodes (3): cr, Ee(), ki()

### Community 13 - "ke"
Cohesion: 0.17
Nodes (4): er, ke, we(), xe()

### Community 14 - ".copy"
Cohesion: 0.15
Nodes (4): Ot, ri(), ui(), ye()

### Community 16 - "sr"
Cohesion: 0.19
Nodes (8): nn(), sr(), C(), et(), L(), N(), tt(), xs()

### Community 19 - "ct"
Cohesion: 0.29
Nodes (3): ct(), fi(), ve

### Community 20 - "vercel.json"
Cohesion: 0.29
Nodes (6): cleanUrls, headers, outputDirectory, $schema, trailingSlash, version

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
Cohesion: 0.40
Nodes (4): Estrutura, Execução local, MCP 3D, Projetos incluídos

## Knowledge Gaps
- **40 isolated node(s):** `fe`, `pe`, `Ei`, `J`, `H` (+35 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 165 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `W`, `q`, `U`, `ar`, `pt`, `ks`, `V`, `tn`, `.z`, `zt`, `.intersectMeshes`, `ke`, `.copy`, `le`, `sr`, `.addAttribute`, `.sub`, `ct`, `zs`, `vt`, `j`, `oe`, `ue`, `.constructor`?**
  _High betweenness centrality (0.787) - this node is a cross-community bridge._
- **Why does `V` connect `V` to `webgl-backgrounds.js`, `_`, `W`, `ar`, `zt`, `.intersectMeshes`, `.copy`, `sr`, `.sub`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Why does `ks` connect `ks` to `webgl-backgrounds.js`, `_`, `q`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **What connects `fe`, `pe`, `Ei` to the rest of the system?**
  _40 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06265389876880985 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.04067796610169491 - nodes in this community are weakly interconnected._
- **Should `W` be split into smaller, more focused modules?**
  _Cohesion score 0.05858585858585859 - nodes in this community are weakly interconnected._