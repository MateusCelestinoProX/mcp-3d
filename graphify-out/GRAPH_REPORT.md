# Graph Report - mcp-3d  (2027-01-01)

## Corpus Check
- 8 files · ~67,985 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 660 nodes · 1285 edges · 36 communities (24 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0fce1b4f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- it
- W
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
- .scale
- ct
- vercel.json
- zs
- vt
- .constructor
- MCP 3D
- oe
- ue
- q
- .sub
- package.json
- .constructor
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
- `j()` --indirect_call--> `v()`  [INFERRED]
  js/ogl.js → js/ogl.js  _Bridges community 12 → community 23_
- `he()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 14_
- `ke` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 13_
- `sr()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 16_
- `R()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 23_

## Import Cycles
- None detected.

## Communities (36 total, 12 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (63): buildStrandsPalette(), easePower2InOut(), flushResumeCallbacks(), getOptimizedDPR(), getTargetBgFps(), hexToRgb(), hexToRgbArr(), initAcidSquares() (+55 more)

### Community 1 - "_"
Cohesion: 0.04
Nodes (41): _, ae(), at, bs(), ce(), dt, Ei, Et (+33 more)

### Community 2 - "it"
Cohesion: 0.07
Nodes (8): cs, Ds(), Fs(), is, it, rr, St, Ys()

### Community 3 - "W"
Cohesion: 0.06
Nodes (15): be(), br, gt, K, kr, nn(), nr, on (+7 more)

### Community 4 - "U"
Cohesion: 0.05
Nodes (16): ai(), ci(), di(), gi(), hi(), ii(), li(), mi() (+8 more)

### Community 5 - "ar"
Cohesion: 0.08
Nodes (8): ar, dr(), kt(), mr, Ot, pr(), Ut(), yr

### Community 6 - "pt"
Cohesion: 0.09
Nodes (9): bi(), _i(), pn, pt, Se(), Si(), Ti(), vi() (+1 more)

### Community 7 - "ks"
Cohesion: 0.10
Nodes (3): ge(), ks, me()

### Community 8 - "V"
Cohesion: 0.09
Nodes (3): De(), qi(), V

### Community 9 - "tn"
Cohesion: 0.14
Nodes (7): fr(), A(), E(), m(), p(), ns(), tn

### Community 10 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 11 - "zt"
Cohesion: 0.33
Nodes (3): Ie(), Ne(), zt

### Community 12 - ".intersectMeshes"
Cohesion: 0.20
Nodes (3): cr, ki(), j()

### Community 13 - "ke"
Cohesion: 0.19
Nodes (4): ke, we(), xe(), xn

### Community 14 - ".copy"
Cohesion: 0.20
Nodes (3): he(), ui(), ye()

### Community 16 - "sr"
Cohesion: 0.21
Nodes (7): sr(), C(), et(), L(), N(), tt(), xs()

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

### Community 23 - ".constructor"
Cohesion: 0.40
Nodes (3): v(), tr, R()

### Community 24 - "MCP 3D"
Cohesion: 0.22
Nodes (8): Estrutura, Integração direta com Notion (`/embed`), MCP 3D, Opção 1 — Docker Compose (recomendado para VPS/rede interna), Opção 2 — Script local (`python3` ou `npx serve`), Opção 3 — Vercel, Projetos incluídos, Self-Hosting interno (1 comando)

### Community 27 - "q"
Cohesion: 0.09
Nodes (7): As(), en, gr, q, sn, Vr(), ze

### Community 29 - "package.json"
Cohesion: 0.18
Nodes (10): description, name, private, scripts, dev, docker:down, docker:up, start (+2 more)

## Knowledge Gaps
- **57 isolated node(s):** `TITLES`, `fe`, `pe`, `Ei`, `J` (+52 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 185 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `it`, `W`, `U`, `ar`, `pt`, `ks`, `V`, `tn`, `.z`, `zt`, `.intersectMeshes`, `ke`, `.copy`, `le`, `sr`, `.addAttribute`, `.scale`, `ct`, `zs`, `vt`, `.constructor`, `oe`, `ue`, `q`, `.sub`, `.constructor`, `.multiply`, `ji`?**
  _High betweenness centrality (0.728) - this node is a cross-community bridge._
- **Why does `V` connect `V` to `webgl-backgrounds.js`, `_`, `it`, `ji`, `W`, `.intersectMeshes`, `.copy`, `sr`, `.scale`, `.sub`, `.constructor`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Why does `ks` connect `ks` to `W`, `_`, `q`, `webgl-backgrounds.js`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **What connects `TITLES`, `fe`, `pe` to the rest of the system?**
  _57 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06265389876880985 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.041742286751361164 - nodes in this community are weakly interconnected._
- **Should `it` be split into smaller, more focused modules?**
  _Cohesion score 0.07149758454106281 - nodes in this community are weakly interconnected._