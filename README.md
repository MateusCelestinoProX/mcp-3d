# MCP 3D

Hub interativo de engenharia 3D em **WebGL puro** com interface **Apple VisionOS glassmorphism** e shaders WebGL reais importados do projeto **Binaural Pro**.

## Projetos incluídos

1. **GrowBox (`projects/growbox.html`)** — Cesto organizador preto 100L (`69 × Ø 58 cm`, base `54,5 cm`), Quantum Board 65W Samsung LM281B com luz roxa, driver externo, cooler 120 mm com filtro de carvão ativado (`2,2 cm`), entrada passiva PVC 90°, grade ripada, vaso 10L em LST circular, garrafa 500 mL interna com pavios de algodão 6 mm e elétrica de 2 tomadas + T3 vazia.
2. **Cubensis Box (`projects/cubensis-box.html`)** — Monotub translúcido PP 55L (`56 × 38 × 32 cm`), 6 furos FAE com micropore, liner preto anti-side-pin, substrato bulk colonizado, camada casing, flush de 18 cogumelos *Psilocybe cubensis*, termo-higrômetro digital, LED 6500K e partículas de FAE/umidade.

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
    └── cubensis-box.html       # Player 3D interativo do Cubensis Box
```

## Execução local

Abra `index.html` via qualquer servidor estático (ex.: `npx serve .` ou Vercel).
