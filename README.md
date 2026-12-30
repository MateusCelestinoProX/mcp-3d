# MCP 3D

Hub interativo de engenharia 3D em **WebGL puro** com interface **Apple VisionOS glassmorphism** e shaders WebGL reais importados do projeto **Binaural Pro**.

## Projetos incluídos

1. **GrowBox (`projects/growbox.html`)** — Cesto organizador preto 100L (`69 × Ø 58 cm`, base `54,5 cm`), Quantum Board 65W Samsung LM281B com luz roxa, driver externo, cooler 120 mm com filtro de carvão ativado (`2,2 cm`), entrada passiva PVC 90°, grade ripada, vaso 10L em LST circular, garrafa 500 mL interna com pavios de algodão 6 mm e elétrica de 2 tomadas + T3 vazia.
2. **Cubensis Box v3 (`projects/cubensis-box.html`)** — Monotub PP transparente 55L (`56 × 38 × 32 cm`, headspace `20,2 cm`), 6 furos Ø `4,5 cm` (fita não respirável na colonização; polyfill firme embaixo / solto em cima ou discos filtrantes na frutificação), troca gasosa bidirecional por difusão + convecção térmica, liner preto `11,8 cm` aderido, bulk CVG `10,2 cm` (`~21,7 L` teóricos), casing fino `0,8 cm` opcional, gotículas de condensação, 3 fases alternáveis no 3D, termo-higrômetro na altura do bolo (`14,8 cm`), LED 6500K 12/12 e cotas reais.
3. **Hidroponic Full System (`projects/hidroponic.html`)** — Sistema RAS/Aquaponia (referências Embrapa): caixa d’água 500L (15–20 tilápias), captação de fundo (SLO), decantador radial (RFS), reator biológico MBBR K1 e sump com bomba 750–1.000 L/h.

## Estrutura

```text
mcp-3d/
├── index.html                  # Página glass com shaders Binaural Pro e 2 hero boxes
├── vercel.json                 # Headers estáticos com X-Frame-Options: SAMEORIGIN
├── js/
│   ├── ogl.js                  # Engine OGL do Binaural Pro
│   └── webgl-backgrounds.js    # Shaders WebGL do Binaural Pro
└── projects/
    ├── growbox.html            # Player 3D interativo do GrowBox
    ├── cubensis-box.html       # Player 3D interativo do Cubensis Box v3
    └── hidroponic.html         # Player 3D interativo do Hidroponic 500L
```

## Execução local

Abra `index.html` via qualquer servidor estático (ex.: `npx serve .` ou Vercel).
