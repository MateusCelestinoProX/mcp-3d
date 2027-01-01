/**
 * Catálogo unificado de projetos 3D do MCP 3D.
 * Fonte única usada por index.html, embed.html e gerador de links Notion.
 */
export const SHADERS = [
  { id: 'softaurora', label: 'Soft Aurora' },
  { id: 'darkveil', label: 'Dark Veil' },
  { id: 'plasmawave', label: 'Plasma' },
  { id: 'silk', label: 'Silk' },
  { id: 'topography', label: 'Topography' },
  { id: 'webthreads', label: 'Threads' },
  { id: 'ferrofluid', label: 'Ferrofluid' },
  { id: 'particles', label: 'Particles' },
];

export const PROJECTS = {
  'growbox': {
    id: 'growbox',
    cls: 'grow',
    order: '01',
    shortLabel: 'GrowBox',
    eyebrow: '01 • Micro-Grow Indoor',
    title: 'GrowBox',
    cardDesc: 'Cesto preto 100L com Quantum Board 65W roxa, driver externo, cooler 120 mm + carvão ativado, garrafa 500 mL interna e elétrica de 2 tomadas.',
    cardMeta: '69 × Ø 58 cm • ~R$ 330–430',
    subtitle: 'Cesto organizador preto 100L convertido em estufa estanque e discreta com Quantum Board 65W Samsung LM281B (espectro roxo), carvão ativado externo e irrigação interna segura por capilaridade.',
    file: 'projects/growbox.html',
    total: '~R$ 330 – R$ 430',
    defaultCam: 'cut34',
    cameras: [
      { id: 'cut34', label: '3/4 Corte' },
      { id: 'hero', label: 'Fechado' },
      { id: 'interior', label: 'Interior' },
      { id: 'topOpen', label: 'Topo Aberto' },
      { id: 'qb', label: 'QB 65W' },
      { id: 'exhaust', label: 'Exaustão' },
      { id: 'electric', label: 'Elétrica' },
    ],
    phases: [],
    kpis: [
      ['Dimensões', '69 × Ø 58 cm (base 54,5)'],
      ['Iluminação', 'QB 65W LM281B Roxa'],
      ['Exaustão', '120 mm 12V + Carvão 2,2 cm'],
      ['Ciclo de Luz', '18/6 Vega → 12/12 Flora'],
    ],
    flowTitle: 'Fluxo Elétrico & Ar',
    flows: [
      ['Tomada NBR', 'Filtro de Linha', 'T1: Timer', 'Driver QB 65W'],
      ['Filtro de Linha', 'T2: Fonte 12V', 'Cooler 24h Direto'],
      ['Entrada 9h (PVC 90°)', 'Copa LST', 'Carvão 3h (limpo)'],
    ],
    flowColors: [
      ['', '', 'blue', 'purple'],
      ['', 'green', 'green'],
      ['cyan', 'green', 'amber'],
    ],
    parts: [
      [1, 'Driver Bivolt (FORA)', 'incluso QB', 'Aletado de alumínio em cima da tampa — tira todo o calor do driver de dentro do cesto.'],
      [2, 'Quantum Board 65W Roxa', 'R$ 176,70', 'Samsung LM281B + Deep Red 660nm fixa com espaçador de 2 cm (perde só ~4 cm de altura).'],
      [3, '4 Parafusos + Espaçador', 'R$ 4–8', 'Inox nos 4 cantos atravessando a tampa até a placa com vão de ar de 2 cm.'],
      [4, 'Cooler 120 mm (3h)', 'R$ 12–25', '12V sem LED, 7 pás girando 24h direto fora do timer (pressão negativa).'],
      [5, 'Carvão Ativado (2,2 cm)', 'R$ 18–30', 'Cartucho PVC 100 mm externo + fita aluminizada + telas + grânulos de aquário.'],
      [6, 'Entrada PVC 90° (9h)', 'R$ 5–10', 'Cotovelo passivo sem cooler: barra luz externa e obriga o ar a sair pelo filtro.'],
      [7, 'Planta LST + Grade Ripada', 'Vaso R$ 20–35', '1 planta baixa, 8 topos radiais com clips laranjas e bandeja de runoff embaixo.'],
      [8, 'Garrafa 500 mL (INTERNA)', 'Corda R$ 11,70', 'Dentro do cesto ao lado do vaso (sem furo na parede), tampa azul + furo de ar + 2 pavios 6 mm.'],
      [9, 'T1: Timer → Driver QB', 'Timer ~R$ 25', 'Timer plugado entre o filtro de linha e o plugue do driver (18/6 → 12/12).'],
      [10, 'T2: Fonte 12V → Cooler', 'R$ 0–20', 'Ligada 24h direto na tomada 2. A tomada T3 (esquerda) permanece livre.'],
    ],
    notes: [
      'Interior forrado com manta SAMU ou spray branco fosco próprio para plástico PP (curar 48–72h).',
      'Encharque as cordas de algodão 6 mm por 2 min antes de instalar e nunca use vitamina crua de liquidificador na água.',
      'Mantenha a umidade abaixo de ~70–75% na floração para não saturar os poros do carvão ativado.',
    ],
  },

  'cubensis-box': {
    id: 'cubensis-box',
    cls: 'cube',
    order: '02',
    shortLabel: 'Cubensis Box',
    eyebrow: '02 • Micologia / Monotub v3.1 (Otimizado)',
    title: 'Cubensis Box',
    cardDesc: 'Otimizado v3.1: 55L real (~14,8 L úteis no bulk 10,2 cm), receita Bucket Tek completa c/ água fervente, 6× Ø 4,5 cm (difusão + convecção), LED USB colorido externo (1–3 W) e 3 fases no 3D.',
    cardMeta: '56 × 38 × 32 cm • ~R$ 183–302',
    subtitle: 'Monotub transparente 55L otimizado: volume real afunilado (~14,8 L no bulk), Bucket Tek completo (água fervente + pasteurização 12–24 h + squeeze test), 6× Ø 4,5 cm com troca passiva bidirecional e LED USB 5V colorido externo (1–3 W, sem calor interno).',
    file: 'projects/cubensis-box.html',
    total: '~R$ 183 – R$ 302 (s/ casing: ~R$ 175–290)',
    defaultCam: 'iso34',
    cameras: [
      { id: 'iso34', label: '3/4 Hero' },
      { id: 'closed', label: 'Fechada' },
      { id: 'side', label: 'Lateral' },
      { id: 'top', label: 'Topo' },
      { id: 'fae', label: 'Furos FAE' },
      { id: 'cake', label: 'Interior' },
    ],
    phases: [
      { id: 'colonization', label: 'Colonização' },
      { id: 'fruiting', label: 'Frutificação' },
      { id: 'harvest', label: 'Colheita' },
    ],
    kpis: [
      ['Bulk Real (10,2 cm)', '~14,8 L (caixa afunilada)'],
      ['Furos FAE', '6 × Ø 4,5 cm (polyfill)'],
      ['CO₂ / UR (Frut.)', '500–800 ppm • 95→85%'],
      ['LED USB / Temp.', '1–3 W externo • 21–24,5°C'],
    ],
    flowTitle: 'Física Validada (Difusão + Convecção)',
    flows: [
      ['Colonização', 'Fita não respirável', '24–27°C • 80–90% UR'],
      ['Frutificação', 'Polyfill / filtro sintético', 'O₂ ⇄ CO₂ nos 6 furos'],
      ['Umidade', '90–95% → 88–92% → 85–90%', 'Evaporação superficial'],
      ['Liner (rente)', 'Aparado ao topo', 'Sem gap / microclima'],
    ],
    flowColors: [
      ['', '', 'blue'],
      ['green', 'cyan', 'cyan'],
      ['', 'amber', 'green'],
      ['', 'green', 'green'],
    ],
    parts: [
      [1, 'Caixa PP Transparente 55L', 'R$ 60–90', 'Transparente (não leitosa) para leitura visual da condensação. Topo 56 × 38 × 32 cm (68,1 L retangular → 55 L úteis pelo afunilamento, base est. ~44,4 × 30,2 cm). Tampa fechada sem vedação hermética.'],
      [2, 'Tampa + LED USB 5V (externo, 12/12)', 'R$ 15–35', 'Fita/mini-barra LED USB fraca (1–3 W) por FORA sobre a tampa: estética colorida sem aquecer o ar interno. Azul (~470 nm) ou branco 6500K dão melhor guia vertical; cores quentes são estéticas. Desligado na colonização.'],
      [3, '6 Furos Ø 4,5 cm (Polyfill / Filtro)', 'R$ 12–22', '4 baixos (centro y=16,5 cm; borda inf. 14,25 cm → vão 2,45 cm acima de 11,8 cm c/ base 0,8 cm, ou 3,25 cm s/ casing) + 2 altos (y=24,8 cm; 4,95 cm da tampa). Rebarbar bordas. Fita não respirável na colonização; polyfill firme embaixo / solto em cima na frutificação.'],
      [4, 'Liner Preto (aparar rente)', 'R$ 0–5', 'Aparar RENTE ao topo do substrato/casing (11,8 cm c/ casing ou 11,0 cm s/ casing) para não reter condensação na borda. Encolhe junto com o bolo (anti-side-pin).'],
      [5, 'Substrato Bulk CVG 10,2 cm (~14,8 L reais)', 'R$ 35–55', 'Volume real est. ~14,8 L (21,7 L seria só retangular): ~4,9 L spawn + ~9,9 L CVG (1:2) ou 3,7 + 11,1 L (1:3). Bucket Tek (1 lote ≈ 7,6–9,5 L): 650 g coco baixo sal + ~1,9 L vermiculita + 1 xíc. gesso + 3,8–4,3 L água fervente. Fechar balde 12–24 h até esfriar.'],
      [6, 'Casing Fino 0,8 cm (opcional)', 'R$ 8–12', 'Camada fina (0,6–1,3 cm) opcional para microgotas homogêneas sem amolecer os corpos.'],
      [7, 'Psilocybe cubensis (morfologia)', 'Inóculo R$ 35–55', 'Estipes creme com anel, lamelas marrom-arroxeadas e chapéus dourado-âmbar. Colha logo antes/no rasgar do véu. (Preço ref. de seringa/cultura para preparo caseiro de ~3,7–4,9 L de spawn.)'],
      [8, 'Termo-Higrômetro (altura do bolo)', 'R$ 18–28', 'Posicionado a ~14,8 cm (evita viés quente/úmido do topo). Calibrar pelo teste do sal (75% UR / 6 h) e combinar com condensação nas paredes e morfologia.'],
    ],
    notes: [
      'Higiene e preparo (Bucket Tek): higienize caixa/utensílios com álcool 70%, adicione 3,8–4,3 L de água fervente no balde fechado por 12–24 h (até esfriar) e valide field capacity no squeeze test (1–3 gotas ao apertar forte).',
      'Troca gasosa passiva real: difusão molecular e convecção térmica nos 6 furos — o sentido líquido varia conforme a temperatura interna vs. ambiente.',
      'Colonização: 6 furos vedados com fita não respirável (24–27 °C, UR 80–90%, LED desligado); consolide 3–7 dias após 100%.',
      'Frutificação e pós-colheita: polyfill firme embaixo / solto em cima; CO₂ 500–800 ppm (<1.000; pin inicial pode tolerar 1.200–1.500 em algumas var.); LED USB 1–3 W externo em 12/12. Colha antes/no romper do véu e reidrate 6–12 h (escorrendo bem). Secagem diverge nas fontes: 35–46 °C (<49 °C) vs. ~55–57 °C.',
    ],
  },

  'hidroponic': {
    id: 'hidroponic',
    cls: 'hydro',
    order: '03',
    shortLabel: 'Tilápia 1.000L',
    eyebrow: '03 • Piscicultura Real (Chácara SV • Sobrevivencialismo)',
    title: 'Tilápia 1.000L',
    cardDesc: 'Baseado no vídeo real do canal Sobrevivencialismo: caixa 1.000L sobre base, overflow 50 mm c/ galão 20L, 3 bombonas 80L (decantador, tijolo/bidim/argila, sump JTB 3000) e Venturi 3/8".',
    cardMeta: '1.000L + 3×80L • R$ 1.559,84',
    subtitle: 'Projeto adaptado fielmente ao vídeo real (youtu.be/kO1466GX1FE): caixa 1.000L elevada em base de madeira, overflow 50 mm dentro de galão 20L, 3 bombonas 80L (decantador turbilhão, filtro tijolo/bidim/argila e sump c/ bomba JTB 3000) e retorno Venturi 25 mm.',
    file: 'projects/hidroponic.html',
    total: 'R$ 1.559,84 (ref. fev/2021)',
    defaultCam: 'overview',
    cameras: [
      { id: 'overview', label: 'Geral' },
      { id: 'tank', label: 'Caixa 1000L' },
      { id: 'decant', label: 'G1 Decant.' },
      { id: 'filter', label: 'G2 Filtro' },
      { id: 'sump', label: 'G3 Sump' },
      { id: 'venturi', label: 'Venturi' },
      { id: 'top', label: 'Topo' },
    ],
    phases: [],
    kpis: [
      ['Volume Real', '1.000L + 3×80L (1.240L)'],
      ['Bomba / Vazão', 'JTB 3000 (submersa)'],
      ['Lotação (Vídeo)', '60 juvenis (meta 100)'],
      ['Oxigenação', 'Venturi 25 mm (arruela 3/8")'],
    ],
    flowTitle: 'Circuito Hidráulico Real (PVC Soldável)',
    flows: [
      ['1.000L (base)', 'Overflow 50 mm + Galão 20L', 'G1 Decantador (fundo)'],
      ['G1 (turbilhão)', 'PVC 50 mm (topo)', 'G2 Filtro (descendente)'],
      ['G2 (camadas)', 'PVC 50 mm (fundo)', 'G3 Sump (tampa)'],
      ['G3 JTB 3000', 'Retorno 25 mm rígido', 'Venturi 3/8" + Joelho 45°'],
      ['Drenos (purga)', '50 mm (caixa) • 32 mm (G1)', 'Registros soldáveis'],
    ],
    flowColors: [
      ['cyan', 'amber', 'amber'],
      ['amber', '', 'cyan'],
      ['cyan', '', 'green'],
      ['green', 'green', 'cyan'],
      ['purple', '', 'purple'],
    ],
    parts: [
      [1, "Caixa d'Água 1.000L + Base", 'R$ 394,56', 'Caixa plástica 1.000L sobre base baixa de madeira/tábuas para ganhar altura gravitacional sobre as bombonas de 80L.'],
      [2, 'Dreno Fundo 50 mm + Registro', 'R$ 24,93+', 'Flange 50 mm + registro soldável na base da caixa 1.000L para limpeza e esvaziamento.'],
      [3, 'Overflow 50 mm + Galão 20L', 'PVC 50 mm', 'Tubo 50 mm dentro de galão 20L cortado (fresta inferior suga dejetos sem sugar peixes), tee 50 mm de segurança no topo e curvas 90°.'],
      [4, 'G1 (80L) — Decantador Turbilhão', 'R$ 60,00', 'Bombona de parede reta (veda melhor os flanges): entrada 50 mm perto do fundo com joelho 90° interno gerando turbilhão.'],
      [5, 'Dreno de Lodo 32 mm + Registro', 'R$ 43,45', 'Flange 32 mm (R$ 23,25) + registro 32 mm (R$ 20,20) na base do decantador G1.'],
      [6, 'G2 (80L) — Tijolo / Bidim / Argila', 'R$ 132,53', 'Fluxo descendente: tijolo no fundo → manta bidim geotêxtil (3 m, R$ 32,53) → tijolo → 20 kg argila expandida (R$ 40,00) + tijolos de peso.'],
      [7, 'G3 (80L) — Sump com Tampa', 'R$ 60,00', 'Recebe água limpa do fundo do G2 (50 mm). Tampa protege o retorno vertical de 25 mm.'],
      [8, 'Bomba Submersa JTB 3000', 'R$ 429,00', 'Fica submersa no Sump (G3) com adaptador 25 mm × 3/4" e 10 m de fio paralelo 1,5 mm (R$ 36,30).'],
      [9, 'Retorno 25 mm + Venturi 3/8"', 'R$ 66,35', 'Sem compressor nem choveiro: flange/registro 25 mm, luva com arruela 3/8" (R$ 0,45), tee de ar acima da água e joelho 45°.'],
      [10, '60 Tilápias (Juvenis 50 dias)', 'R$ 45,00', 'Estocagem real mostrada no vídeo (meta inicial 100 alevinos), aclimatação de 10–15 min e ração 2 mm (24% proteína).'],
    ],
    notes: [
      'Referência real: vídeo "Criação de TILÁPIA em caixa d’água? Vamos fazer juntos! - Chácara SV" (Sobrevivencialismo, fev/2021).',
      'Furação dos flanges de 50 mm feita com serra copo de 64 mm em bombonas de parede reta para vedação sem curva.',
      'Sistema fechado sem injeção contínua de torneira: se encher com água da rede pública, use desclorificador antes dos peixes.',
      'Total exato das peças da lista do vídeo: R$ 1.559,84 (inclui 4 m cano 50 mm, 1 m 32 mm, 6 m 25 mm, 7 flanges 50 mm, curvas, registros e conexões; peixes à parte).',
    ],
  },
};

export function buildNotionEmbedUrl(baseUrl, projectKey, opts = {}) {
  const cleanBase = String(baseUrl || '').replace(/\/+$/, '');
  const u = new URL(`${cleanBase}/embed`);
  u.searchParams.set('project', projectKey);
  if (opts.theme && opts.theme !== 'shader') u.searchParams.set('theme', opts.theme);
  if (opts.theme === 'shader' && opts.shader && opts.shader !== 'softaurora') u.searchParams.set('shader', opts.shader);
  if (opts.panel && opts.panel !== 'closed') u.searchParams.set('panel', opts.panel);
  if (opts.cam) u.searchParams.set('cam', opts.cam);
  if (opts.phase) u.searchParams.set('phase', opts.phase);
  if (opts.rotate === true || opts.rotate === '1') u.searchParams.set('rotate', '1');
  if (opts.pins === false || opts.pins === '0') u.searchParams.set('pins', '0');
  if (opts.ui && opts.ui !== 'full') u.searchParams.set('ui', opts.ui);
  return u.toString();
}
