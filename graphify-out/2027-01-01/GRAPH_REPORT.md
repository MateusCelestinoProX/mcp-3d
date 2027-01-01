# Graph Report - mcp-3d  (2027-01-01)

## Corpus Check
- 8 files · ~67,824 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 655 nodes · 1280 edges · 34 communities (22 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5a9f7f1c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- W
- zt
- U
- ar
- pt
- ks
- V
- tn
- .z
- .update
- .intersectMeshes
- ke
- le
- sr
- .addAttribute
- .copy
- ct
- vercel.json
- zs
- vt
- fr
- MCP 3D
- oe
- ue
- q
- .sub
- package.json
- projects-data.js
- oembed.js
- .multiply
- ji
- serve.sh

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
- `Fs()` --inherits--> `W`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 11 → community 2_

## Import Cycles
- None detected.

## Communities (34 total, 12 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (63): buildStrandsPalette(), easePower2InOut(), flushResumeCallbacks(), getOptimizedDPR(), getTargetBgFps(), hexToRgb(), hexToRgbArr(), initAcidSquares() (+55 more)

### Community 1 - "_"
Cohesion: 0.04
Nodes (42): _, ae(), at, bs(), ce(), dt, Ei, Et (+34 more)

### Community 2 - "W"
Cohesion: 0.08
Nodes (9): Ds(), it, on, or, rn, St, ui(), un (+1 more)

### Community 3 - "zt"
Cohesion: 0.15
Nodes (9): be(), gt, Ie(), Ne(), nn(), l(), h(), l() (+1 more)

### Community 4 - "U"
Cohesion: 0.05
Nodes (15): ai(), ci(), di(), gi(), hi(), ii(), li(), mi() (+7 more)

### Community 5 - "ar"
Cohesion: 0.09
Nodes (7): ar, dr(), kt(), mr, pr(), Ut(), yr

### Community 6 - "pt"
Cohesion: 0.09
Nodes (9): bi(), _i(), pn, pt, Se(), Si(), Ti(), vi() (+1 more)

### Community 7 - "ks"
Cohesion: 0.10
Nodes (3): ge(), ks, me()

### Community 8 - "V"
Cohesion: 0.09
Nodes (3): De(), qi(), V

### Community 10 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 11 - ".update"
Cohesion: 0.11
Nodes (5): cs, Fs(), is, rr, Ys()

### Community 13 - "ke"
Cohesion: 0.16
Nodes (5): er, ke, we(), xe(), ye()

### Community 16 - "sr"
Cohesion: 0.21
Nodes (7): sr(), C(), et(), L(), N(), tt(), xs()

### Community 18 - ".copy"
Cohesion: 0.14
Nodes (5): Lt, Ot, ri(), ur(), xn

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

### Community 23 - "fr"
Cohesion: 0.24
Nodes (8): fr(), A(), E(), m(), v(), j(), tr, R()

### Community 24 - "MCP 3D"
Cohesion: 0.33
Nodes (5): Estrutura, Execução local / interna, Integração direta com Notion (`/embed`), MCP 3D, Projetos incluídos

### Community 27 - "q"
Cohesion: 0.05
Nodes (13): As(), br, en, p(), gr, K, kr, nr (+5 more)

### Community 29 - "package.json"
Cohesion: 0.22
Nodes (8): description, name, private, scripts, dev, start, type, version

## Knowledge Gaps
- **53 isolated node(s):** `TITLES`, `fe`, `pe`, `Ei`, `J` (+48 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 181 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `W`, `zt`, `U`, `ar`, `pt`, `ks`, `V`, `tn`, `.z`, `.update`, `.intersectMeshes`, `ke`, `le`, `sr`, `.addAttribute`, `.copy`, `ct`, `zs`, `vt`, `fr`, `oe`, `ue`, `q`, `.sub`, `.multiply`, `ji`?**
  _High betweenness centrality (0.739) - this node is a cross-community bridge._
- **Why does `V` connect `V` to `webgl-backgrounds.js`, `_`, `W`, `ji`, `zt`, `.update`, `.intersectMeshes`, `sr`, `.copy`, `.sub`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Why does `ks` connect `ks` to `webgl-backgrounds.js`, `_`, `q`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `TITLES`, `fe`, `pe` to the rest of the system?**
  _53 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06265389876880985 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.04067796610169491 - nodes in this community are weakly interconnected._
- **Should `W` be split into smaller, more focused modules?**
  _Cohesion score 0.08170731707317073 - nodes in this community are weakly interconnected._