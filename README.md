# MCP 3D

Hub interativo de engenharia 3D em **WebGL puro** (zero dependências de runtime), interface **VisionOS glassmorphism**, **self-hosting em 1 comando** e **embed nativo completo para páginas do Notion (`/embed`)**.

## Projetos incluídos

1. **GrowBox (`projects/growbox.html`)** — Cesto organizador preto 100L (`69 × Ø 58 cm`), Quantum Board 65W Samsung LM281B, driver externo, cooler 120 mm + filtro de carvão ativado, garrafa 500 mL interna e elétrica de 2 tomadas.
2. **Cubensis Box v3.1 (`projects/cubensis-box.html`)** — Monotub PP transparente 55L (`56 × 38 × 32 cm`, bulk real `~14,8 L`), 6 furos Ø `4,5 cm`, Bucket Tek completo, LED USB 1–3 W externo e 3 fases alternáveis no 3D.
3. **Tilápia 1.000L (`projects/hidroponic.html`)** — Sistema real da Chácara SV (caixa 1.000L, overflow 50 mm c/ galão 20L, 3 bombonas 80L, bomba JTB 3000 e Venturi 3/8").

## Integração direta com Notion (`/embed`)

- No hub (`index.html`), clique em **Integrar Notion** (ou **Notion ↗** em qualquer card) para gerar o link pronto e visualizar o bloco real antes de colar.
- No Notion: digite **`/embed`**, cole a URL gerada e clique em **Embed link**.
- Rotas diretas:
  - `/embed/growbox` (ou `/embed?project=growbox`)
  - `/embed/cubensis-box` (ou `/embed?project=cubensis-box&phase=fruiting`)
  - `/embed/hidroponic` (ou `/embed?project=hidroponic`)
- Parâmetros suportados: `project`, `theme` (`dark`, `shader`, `transparent`, `light`), `shader`, `panel` (`open`/`closed`), `cam`, `phase`, `rotate` (`1`/`0`), `pins` (`1`/`0`), `ui` (`full`/`minimal`).
- Endpoint oEmbed: `/api/oembed?url=...`.

## Self-Hosting interno (1 comando)

### Opção 1 — Docker Compose (recomendado para VPS/rede interna)
```bash
docker compose up -d --build
# http://localhost:8080  (health: /healthz)
```

### Opção 2 — Script local (`python3` ou `npx serve`)
```bash
./serve.sh
# ou: MCP3D_PORT=9000 ./serve.sh
```

### Opção 3 — Vercel
Deploy automático via `main` com `vercel.json` configurado com `Content-Security-Policy: frame-ancestors ...` (sem `X-Frame-Options: SAMEORIGIN`) para liberar o iframe dentro do Notion.

## Estrutura

```text
mcp-3d/
├── index.html                  # Hub VisionOS + modal Integrar Notion
├── embed.html                  # Player dedicado p/ bloco /embed do Notion (3D + drawer)
├── api/oembed.js               # Endpoint oEmbed 1.0 (Vercel serverless)
├── vercel.json                 # Headers Notion iframe + rewrites /embed/:project
├── Dockerfile                  # Self-host nginx:alpine + healthcheck
├── docker-compose.yml          # Subida em 1 comando
├── nginx.conf                  # Gzip, clean URLs, /embed/:project e CSP Notion
├── serve.sh                    # Launcher local (python3 / npx / docker)
├── package.json                # Atalhos npm
├── js/
│   ├── projects-data.js        # Catálogo unificado e gerador de URLs Notion
│   ├── ogl.js                  # Engine OGL do Binaural Pro
│   └── webgl-backgrounds.js    # Shaders WebGL do Binaural Pro
└── projects/
    ├── growbox.html            # Player 3D GrowBox (WebGL otimizado)
    ├── cubensis-box.html       # Player 3D Cubensis Box v3.1
    └── hidroponic.html         # Player 3D Tilápia 1.000L
```
