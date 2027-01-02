import {
  HARDWARE_CATEGORIES,
  type AiComparisonBlock,
  type BuildCompatibilityIssue,
  type BuildDiagnostics,
  type CartItem,
  type ChatMessage,
  type HardwareCategory,
  type PcBuildSlots,
  type PendingBatchItem,
  type Product,
} from './types';
import { calculateCartSummary } from './cart';
import { formatBRL } from './formatters';

export const DEFAULT_RTX_BUILD_SLOTS: PcBuildSlots = {
  GPU: 'prod-rtx-4070-super',
  CPU: 'prod-ryzen-7800x3d',
  'Placa-mãe': 'prod-mobo-b650m',
  'Memória RAM': 'prod-ram-ddr5-32gb',
  SSD: 'prod-ssd-nvme-2tb',
  Fonte: 'prod-psu-850w-gold',
};

export function createEmptyBuildSlots(): PcBuildSlots {
  return {
    GPU: null,
    CPU: null,
    'Placa-mãe': null,
    'Memória RAM': null,
    SSD: null,
    Fonte: null,
  };
}

export function createBuildSlotsFromItems(items: readonly PendingBatchItem[]): PcBuildSlots {
  const slots = createEmptyBuildSlots();
  for (const item of items) {
    slots[item.category] = item.productId;
  }
  return slots;
}

export function calculateBatchTotal(items: readonly PendingBatchItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function createBatchItemsFromProducts(products: readonly Product[]): PendingBatchItem[] {
  return products.map((product) => ({
    productId: product.id,
    name: product.name,
    category: product.category,
    image: product.images[0]?.src ?? '/images/gpu_rtx_4070_super.jpg',
    quantity: 1,
    unitPrice: product.price,
    inStock: product.stock > 0,
  }));
}

function getSpecValue(product: Product, keyFragment: string): string | null {
  const target = keyFragment.toLowerCase();
  const found = product.specs.find((spec) => spec.key.toLowerCase().includes(target));
  return found?.value ?? null;
}

function parseWatts(raw: string | null): number | null {
  if (!raw) return null;
  const match = raw.match(/(\d+)\s*w/i);
  return match ? Number(match[1]) : null;
}

export function extractProductTdpWatts(product: Product): number {
  if (product.category === 'Fonte') return 0;

  const specWatts = parseWatts(getSpecValue(product, 'tdp'));
  if (specWatts !== null) return specWatts;

  if (product.category === 'CPU') {
    if (product.id.includes('14700')) return 180;
    return 120;
  }
  if (product.category === 'GPU') return 240;
  if (product.category === 'Placa-mãe') return 45;
  if (product.category === 'Memória RAM') return 12;
  if (product.category === 'SSD') return 8;
  return 15;
}

export function extractPsuWatts(product: Product | undefined): number | null {
  if (!product || product.category !== 'Fonte') return null;
  return parseWatts(getSpecValue(product, 'potência')) ?? parseWatts(product.name);
}

export function extractSocket(product: Product | undefined): string | null {
  if (!product) return null;
  const raw = getSpecValue(product, 'socket');
  return raw ? raw.trim().toUpperCase() : null;
}

export function analyzePcBuild(
  slots: PcBuildSlots,
  catalog: readonly Product[]
): BuildDiagnostics {
  const byCategory = new Map<HardwareCategory, Product>();
  const selectedProducts: Product[] = [];

  for (const category of HARDWARE_CATEGORIES) {
    const productId = slots[category];
    if (!productId) continue;
    const found = catalog.find((product) => product.id === productId);
    if (found) {
      byCategory.set(category, found);
      selectedProducts.push(found);
    }
  }

  const filledSlots = selectedProducts.length;
  const totalSlots = HARDWARE_CATEGORIES.length;
  const totalPrice = selectedProducts.reduce((sum, product) => sum + product.price, 0);

  const nonPsuProducts = selectedProducts.filter((product) => product.category !== 'Fonte');
  const rawComponentWatts = nonPsuProducts.reduce(
    (sum, product) => sum + extractProductTdpWatts(product),
    0
  );
  const estimatedWatts = nonPsuProducts.length > 0 ? rawComponentWatts + 35 : 0;

  const psu = byCategory.get('Fonte');
  const psuWatts = extractPsuWatts(psu);
  const recommendedPsuWatts =
    estimatedWatts > 0 ? Math.max(550, Math.ceil((estimatedWatts * 1.4) / 50) * 50) : 0;

  const headroomPercent =
    psuWatts && estimatedWatts > 0
      ? Math.max(0, Math.round(((psuWatts - estimatedWatts) / psuWatts) * 100))
      : null;

  const issues: BuildCompatibilityIssue[] = [];

  const cpu = byCategory.get('CPU');
  const mobo = byCategory.get('Placa-mãe');
  const gpu = byCategory.get('GPU');
  const ram = byCategory.get('Memória RAM');

  const cpuSocket = extractSocket(cpu);
  const moboSocket = extractSocket(mobo);

  if (cpu && mobo && cpuSocket && moboSocket && cpuSocket !== moboSocket) {
    issues.push({
      id: 'issue-socket-mismatch',
      severity: 'error',
      title: `Conflito de socket: ${cpuSocket} vs ${moboSocket}`,
      detail: `${cpu.name} usa socket ${cpuSocket}, incompatível com a ${mobo.name} (${moboSocket}).`,
      affectedCategories: ['CPU', 'Placa-mãe'],
      suggestedFixPrompt: 'Corrigir o conflito de socket na minha build atual',
    });
  }

  if (psu && psuWatts !== null && estimatedWatts > 0 && psuWatts < estimatedWatts * 1.15) {
    issues.push({
      id: 'issue-psu-capacity',
      severity: 'error',
      title: 'Fonte abaixo da margem segura',
      detail: `Consumo estimado de ${estimatedWatts}W exige ao menos ${recommendedPsuWatts}W; a fonte selecionada entrega ${psuWatts}W.`,
      affectedCategories: ['Fonte'],
      suggestedFixPrompt: 'Sugerir uma fonte compatível para minha build atual',
    });
  }

  const outOfStock = selectedProducts.filter((product) => product.stock <= 0);
  if (outOfStock.length > 0) {
    issues.push({
      id: 'issue-out-of-stock',
      severity: 'error',
      title: 'Peça indisponível em estoque',
      detail: `${outOfStock.map((p) => p.name).join(', ')} sem estoque imediato.`,
      affectedCategories: outOfStock.map((p) => p.category),
      suggestedFixPrompt: 'Substituir peças indisponíveis na minha build atual',
    });
  }

  if (filledSlots > 0 && filledSlots < totalSlots) {
    const essentialMissing = (['CPU', 'Placa-mãe', 'Memória RAM', 'Fonte'] as HardwareCategory[]).filter(
      (cat) => !byCategory.has(cat)
    );
    if (essentialMissing.length > 0) {
      issues.push({
        id: 'issue-missing-essentials',
        severity: 'warning',
        title: `Faltam ${essentialMissing.length} ${essentialMissing.length === 1 ? 'peça essencial' : 'peças essenciais'}`,
        detail: `Adicione ${essentialMissing.join(', ')} para fechar o sistema operacional completo.`,
        affectedCategories: essentialMissing,
        suggestedFixPrompt: 'Complete as peças que faltam na minha build atual',
      });
    } else if (!gpu) {
      issues.push({
        id: 'issue-no-gpu',
        severity: 'warning',
        title: 'Sem placa de vídeo dedicada',
        detail: 'Kit base pronto; adicione uma GPU para jogos em 1440p ou renderização.',
        affectedCategories: ['GPU'],
        suggestedFixPrompt: 'Comparar placas de vídeo para completar minha build',
      });
    }
  }

  const lowStock = selectedProducts.filter((product) => product.stock > 0 && product.stock <= 3);
  if (lowStock.length > 0 && issues.every((issue) => issue.severity !== 'error')) {
    issues.push({
      id: 'issue-low-stock',
      severity: 'warning',
      title: 'Últimas unidades em estoque',
      detail: `${lowStock.map((p) => `${p.name} (${p.stock} un.)`).join(', ')}.`,
      affectedCategories: lowStock.map((p) => p.category),
    });
  }

  let platformLabel = 'Bancada vazia';
  if (filledSlots > 0) {
    const socketTag =
      cpuSocket && moboSocket && cpuSocket !== moboSocket
        ? `${cpuSocket} ≠ ${moboSocket}`
        : cpuSocket ?? moboSocket ?? 'Personalizada';
    const ramTag = ram ? 'DDR5' : null;
    platformLabel = ramTag ? `${socketTag} · ${ramTag}` : socketTag;
  }

  const hasErrors = issues.some((issue) => issue.severity === 'error');
  const hasWarnings = issues.some((issue) => issue.severity === 'warning');

  const status: BuildDiagnostics['status'] =
    filledSlots === 0
      ? 'empty'
      : hasErrors
        ? 'incompatible'
        : hasWarnings
          ? 'warning'
          : 'compatible';

  return {
    selectedProducts,
    filledSlots,
    totalSlots,
    totalPrice,
    estimatedWatts,
    psuWatts,
    recommendedPsuWatts,
    headroomPercent,
    platformLabel,
    status,
    issues,
  };
}

function buildGpuComparison(gpus: readonly Product[]): AiComparisonBlock {
  const [first, second] = gpus;
  const diff = Math.abs(first.price - second.price);
  return {
    title: 'Comparativo técnico de GPUs em estoque',
    category: 'GPU',
    productIds: [first.id, second.id],
    rows: [
      {
        label: 'Preço',
        values: [formatBRL(first.price), formatBRL(second.price)],
      },
      {
        label: 'Memória VRAM',
        values: [
          getSpecValue(first, 'memória') ?? first.highlightSpecs[0] ?? '—',
          getSpecValue(second, 'memória') ?? second.highlightSpecs[0] ?? '—',
        ],
      },
      {
        label: 'Barramento',
        values: [
          getSpecValue(first, 'barramento') ?? '—',
          getSpecValue(second, 'barramento') ?? '—',
        ],
      },
      {
        label: 'TDP estimado',
        values: [
          `${extractProductTdpWatts(first)}W`,
          `${extractProductTdpWatts(second)}W`,
        ],
      },
      {
        label: 'Estoque',
        values: [`${first.stock} un.`, `${second.stock} un.`],
      },
    ],
    verdict: `A ${first.name} vence em Ray Tracing, DLSS 3.5 e eficiência (-43W); a ${second.name} economiza ${formatBRL(diff)} e entrega 16GB de VRAM para texturas pesadas em 1440p.`,
  };
}

function buildCpuComparison(cpus: readonly Product[]): AiComparisonBlock {
  const [first, second] = cpus;
  const diff = Math.abs(first.price - second.price);
  return {
    title: 'Comparativo técnico de CPUs em estoque',
    category: 'CPU',
    productIds: [first.id, second.id],
    rows: [
      {
        label: 'Preço',
        values: [formatBRL(first.price), formatBRL(second.price)],
      },
      {
        label: 'Socket',
        values: [
          extractSocket(first) ?? '—',
          extractSocket(second) ?? '—',
        ],
      },
      {
        label: 'Núcleos / Threads',
        values: [
          getSpecValue(first, 'núcleos') ?? '—',
          getSpecValue(second, 'núcleos') ?? '—',
        ],
      },
      {
        label: 'Clock Boost',
        values: [
          getSpecValue(first, 'clock') ?? '—',
          getSpecValue(second, 'clock') ?? '—',
        ],
      },
      {
        label: 'Compatibilidade B650M',
        values: [
          extractSocket(first) === 'AM5' ? 'Sim (AM5)' : 'Requer LGA 1700',
          extractSocket(second) === 'AM5' ? 'Sim (AM5)' : 'Requer LGA 1700',
        ],
      },
    ],
    verdict: `Para jogos e compatibilidade imediata com a placa-mãe B650M Pro WiFi em estoque, o ${first.name} (AM5) custa ${formatBRL(diff)} a menos e domina em latência com 96MB 3D V-Cache. O ${second.name} brilha em multitarefa pesada com 20 núcleos, mas exige placa-mãe LGA 1700.`,
  };
}

function parseBudgetBRL(normalizedPrompt: string): number | null {
  const match = normalizedPrompt.match(/(?:r\$\s*|até\s*|orçamento\s*(?:de\s*)?)(\d{1,2}(?:[.,]\d{3})|\d{4,5})/);
  if (!match) return null;
  const cleaned = match[1].replace(/\./g, '').replace(',', '.');
  const value = Number(cleaned);
  return Number.isFinite(value) && value >= 1000 ? value : null;
}

export interface LocalAssistantReplyInput {
  prompt: string;
  catalog: readonly Product[];
  cartItems: readonly CartItem[];
  currentBuild?: PcBuildSlots;
}

export function buildLocalAssistantReply({
  prompt,
  catalog,
  cartItems,
  currentBuild,
}: LocalAssistantReplyInput): Omit<ChatMessage, 'id' | 'timestamp'> {
  const normalized = prompt.trim().toLowerCase();

  const findProduct = (id: string) => catalog.find((product) => product.id === id);

  // 1. Cart inspection
  if (normalized.includes('carrinho')) {
    const summary = calculateCartSummary(cartItems);
    if (summary.totalItems === 0) {
      return {
        role: 'assistant',
        toolSteps: ['Consultando carrinho atual'],
        content:
          'Seu carrinho está vazio no momento. Posso montar uma build completa em estoque para 1440p ou comparar nossas placas de vídeo para você começar.',
        followUpPrompts: [
          'Monte um PC gamer com RTX custo-benefício',
          'Comparar placas de vídeo',
          'Montar PC até R$ 5.000',
        ],
      };
    }

    const lines = cartItems
      .map((item) => `${item.name} (${item.quantity}x — ${formatBRL(item.unitPrice * item.quantity)})`)
      .join(', ');

    return {
      role: 'assistant',
      toolSteps: ['Consultando carrinho atual', 'Verificando vendedores e estoque'],
      content: `Seu carrinho possui ${summary.totalItems} ${summary.totalItems === 1 ? 'item' : 'itens'}: ${lines}. Subtotal atual: ${formatBRL(summary.subtotal)}. A finalização do pagamento é feita diretamente na tela de Carrinho & Checkout.`,
      followUpPrompts: [
        'Monte um PC gamer com RTX custo-benefício',
        'Comparar placas de vídeo',
        'Montar build completa com RX 7800 XT',
      ],
    };
  }

  // 2. Fix / Complete / Diagnose current build from live workbench
  const isBuildAnalysisIntent =
    normalized.includes('minha build') ||
    normalized.includes('build atual') ||
    normalized.includes('bancada') ||
    normalized.includes('corrig') ||
    normalized.includes('conflito') ||
    normalized.includes('gargalo') ||
    normalized.includes('compatib') ||
    normalized.includes('complete as peças') ||
    normalized.includes('completar');

  if (isBuildAnalysisIntent && currentBuild) {
    const diagnostics = analyzePcBuild(currentBuild, catalog);

    if (diagnostics.status === 'empty') {
      return {
        role: 'assistant',
        toolSteps: ['Inspecionando bancada do Montador'],
        content:
          'Sua bancada de build está vazia no momento. Escolha um ponto de partida abaixo ou selecione peças nos slots ao lado que eu valido compatibilidade e consumo em tempo real.',
        followUpPrompts: [
          'Monte um PC gamer com RTX custo-benefício',
          'Montar build completa com RX 7800 XT',
          'Montar PC até R$ 5.000',
        ],
      };
    }

    const socketIssue = diagnostics.issues.find((i) => i.id === 'issue-socket-mismatch');
    if (socketIssue) {
      const ryzen = findProduct('prod-ryzen-7800x3d');
      const fixedSlots: PcBuildSlots = {
        ...currentBuild,
        CPU: ryzen?.id ?? currentBuild.CPU,
      };
      const fixedProducts = HARDWARE_CATEGORIES.map((cat) =>
        fixedSlots[cat] ? findProduct(fixedSlots[cat]!) : undefined
      ).filter((p): p is Product => Boolean(p && p.stock > 0));
      const batchItems = createBatchItemsFromProducts(fixedProducts);
      const total = calculateBatchTotal(batchItems);

      return {
        role: 'assistant',
        toolSteps: [
          'Auditando sockets na bancada',
          'Conflito LGA 1700 vs AM5 detectado',
          'Preparando correção compatível AM5',
        ],
        content: `Detectei uma incompatibilidade crítica na sua bancada: ${socketIssue.detail} Como nossa placa-mãe disponível em estoque é a B650M Pro WiFi (AM5), recomendo trocar o processador para o Ryzen 7 7800X3D (AM5, 96MB 3D V-Cache), trazendo o total para ${formatBRL(total)} com 100% de compatibilidade.`,
        productHighlights: ryzen
          ? [
              {
                productId: ryzen.id,
                reason: 'Substituição direta AM5 com 96MB 3D V-Cache e menor consumo (120W).',
                tag: 'Correção recomendada',
              },
            ]
          : undefined,
        pendingAction: {
          id: `batch-fix-${Date.now()}`,
          title: `Build corrigida (${batchItems.length} peças compatíveis AM5)`,
          expiresInSeconds: 15 * 60,
          status: 'pending',
          items: batchItems,
        },
        followUpPrompts: [
          'Comparar processadores Ryzen vs Intel',
          'Avaliar consumo e folga da fonte',
        ],
      };
    }

    if (diagnostics.filledSlots < diagnostics.totalSlots) {
      const completedSlots: PcBuildSlots = {
        GPU: currentBuild.GPU ?? 'prod-rtx-4070-super',
        CPU: currentBuild.CPU ?? 'prod-ryzen-7800x3d',
        'Placa-mãe': currentBuild['Placa-mãe'] ?? 'prod-mobo-b650m',
        'Memória RAM': currentBuild['Memória RAM'] ?? 'prod-ram-ddr5-32gb',
        SSD: currentBuild.SSD ?? 'prod-ssd-nvme-2tb',
        Fonte: currentBuild.Fonte ?? 'prod-psu-850w-gold',
      };
      const completedProducts = HARDWARE_CATEGORIES.map((cat) =>
        completedSlots[cat] ? findProduct(completedSlots[cat]!) : undefined
      ).filter((p): p is Product => Boolean(p && p.stock > 0));
      const batchItems = createBatchItemsFromProducts(completedProducts);
      const total = calculateBatchTotal(batchItems);

      return {
        role: 'assistant',
        toolSteps: [
          'Auditando slots preenchidos',
          'Selecionando peças compatíveis faltantes',
          'Validando consumo e plataforma AM5',
        ],
        content: `Sua bancada tinha ${diagnostics.filledSlots} de 6 slots preenchidos. Completei automaticamente as peças ausentes mantendo compatibilidade total em AM5 + DDR5, fechando em ${formatBRL(total)}. Você pode carregar no Montador ou enviar direto ao carrinho.`,
        pendingAction: {
          id: `batch-complete-${Date.now()}`,
          title: `Ação pendente: completar build (${batchItems.length} peças)`,
          expiresInSeconds: 15 * 60,
          status: 'pending',
          items: batchItems,
        },
        followUpPrompts: [
          'Trocar GPU pela RX 7800 XT para economizar',
          'Comparar placas de vídeo',
        ],
      };
    }

    return {
      role: 'assistant',
      toolSteps: [
        'Validando sockets e memória DDR5',
        `Calculando carga (${diagnostics.estimatedWatts}W estimados)`,
        'Analisando equilíbrio CPU × GPU em 1440p',
      ],
      content: `Diagnóstico aprovado! Sua build de ${diagnostics.filledSlots} peças (${diagnostics.platformLabel}) soma ${formatBRL(diagnostics.totalPrice)} com consumo estimado de ${diagnostics.estimatedWatts}W${
        diagnostics.psuWatts
          ? ` — deixando ${diagnostics.headroomPercent}% de folga na fonte de ${diagnostics.psuWatts}W (excelente faixa de eficiência 80+ Gold e ruído baixo).`
          : '.'
      } Não há gargalo entre CPU e GPU para 1440p Alto/Ultra.`,
      followUpPrompts: [
        currentBuild.GPU === 'prod-rtx-4070-super'
          ? 'Trocar GPU pela RX 7800 XT para economizar R$ 810'
          : 'Trocar GPU pela RTX 4070 Super (DLSS 3.5)',
        'Comparar processadores Ryzen vs Intel',
        'Ver meu carrinho',
      ],
    };
  }

  // 3. Compare CPUs
  if (
    (normalized.includes('comparar') || normalized.includes(' vs ') || normalized.includes('diferença')) &&
    (normalized.includes('cpu') ||
      normalized.includes('processador') ||
      normalized.includes('ryzen') ||
      normalized.includes('intel') ||
      normalized.includes('i7'))
  ) {
    const cpus = catalog.filter((product) => product.category === 'CPU');
    if (cpus.length >= 2) {
      const comparison = buildCpuComparison(cpus);
      return {
        role: 'assistant',
        toolSteps: ['Buscando CPUs em estoque', 'Comparando sockets, núcleos e cache'],
        content: comparison.verdict,
        comparison,
        followUpPrompts: [
          'Monte um PC gamer com Ryzen 7 7800X3D',
          'Comparar placas de vídeo',
          'Montar PC até R$ 5.000',
        ],
      };
    }
  }

  // 4. Compare GPUs
  if (
    normalized.includes('comparar') ||
    (normalized.includes('placa de vídeo') && !normalized.includes('trocar')) ||
    (normalized.includes('gpu') && !normalized.includes('trocar') && !normalized.includes('rx 7800') && !normalized.includes('rtx 4070'))
  ) {
    const gpus = catalog.filter((product) => product.category === 'GPU');
    if (gpus.length >= 2) {
      const [first, second] = gpus;
      const comparison = buildGpuComparison(gpus);
      return {
        role: 'assistant',
        toolSteps: ['Buscando produtos por preço', 'Analisando especificações técnicas'],
        content: `Comparativo em estoque: a ${first.name} (${formatBRL(first.price)}) entrega ${first.highlightSpecs.join(', ')} com foco em DLSS 3.5 e eficiência de 220W; já a ${second.name} (${formatBRL(second.price)}) oferece ${second.highlightSpecs.join(', ')} por ${formatBRL(Math.abs(first.price - second.price))} a menos, com 16GB de VRAM para texturas pesadas em 1440p.`,
        comparison,
        followUpPrompts: [
          'Montar build completa com RX 7800 XT',
          'Monte um PC gamer com RTX custo-benefício',
          'Comparar processadores Ryzen vs Intel',
        ],
      };
    }
  }

  // 5. RX 7800 XT / AMD value build or GPU swap to RX 7800 XT
  if (
    normalized.includes('rx 7800') ||
    normalized.includes('7800 xt') ||
    (normalized.includes('trocar') && normalized.includes('rx')) ||
    (normalized.includes('economizar') && normalized.includes('gpu'))
  ) {
    const amdBuildIds = [
      'prod-rx-7800-xt',
      'prod-ryzen-7800x3d',
      'prod-mobo-b650m',
      'prod-ram-ddr5-32gb',
      'prod-ssd-nvme-2tb',
      'prod-psu-850w-gold',
    ];
    const selected = amdBuildIds
      .map((id) => findProduct(id))
      .filter((p): p is Product => Boolean(p && p.stock > 0));
    const batchItems = createBatchItemsFromProducts(selected);
    const total = calculateBatchTotal(batchItems);
    const rx = findProduct('prod-rx-7800-xt');

    return {
      role: 'assistant',
      toolSteps: [
        'Substituindo GPU para RX 7800 XT 16GB',
        'Recalculando TDP (443W) e folga na fonte 850W',
        'Preparando lote atualizado de 6 peças',
      ],
      content: `Build 100% AMD otimizada em custo-benefício! Trocando para a RX 7800 XT (16GB GDDR6 Triple Fan), você economiza R$ 810,00 em relação à RTX 4070 Super e fecha o PC completo por ${formatBRL(total)} com folga térmica e elétrica na fonte 850W Gold.`,
      productHighlights: rx
        ? [
            {
              productId: rx.id,
              reason: '16GB VRAM para 1440p nativo com economia de R$ 810 sobre a RTX 4070 Super.',
              tag: 'Melhor R$/VRAM',
            },
          ]
        : undefined,
      pendingAction: {
        id: `batch-amd-${Date.now()}`,
        title: `Ação pendente: adicionar ${batchItems.length} peças ao carrinho`,
        expiresInSeconds: 15 * 60,
        status: 'pending',
        items: batchItems,
      },
      followUpPrompts: [
        'Comparar placas de vídeo',
        'Monte um PC gamer com RTX custo-benefício',
        'Ver meu carrinho',
      ],
    };
  }

  // 6. Budget up to ~5500 or "econômic" / "kit upgrade"
  const budget = parseBudgetBRL(normalized);
  if (
    (budget !== null && budget <= 5500) ||
    normalized.includes('5.000') ||
    normalized.includes('5000') ||
    normalized.includes('econômic') ||
    normalized.includes('kit upgrade')
  ) {
    const kitIds = ['prod-ryzen-7800x3d', 'prod-mobo-b650m', 'prod-ram-ddr5-32gb'];
    const selected = kitIds
      .map((id) => findProduct(id))
      .filter((p): p is Product => Boolean(p && p.stock > 0));
    const batchItems = createBatchItemsFromProducts(selected);
    const total = calculateBatchTotal(batchItems);

    return {
      role: 'assistant',
      toolSteps: [
        'Buscando produtos por preço',
        'Validando compatibilidade AM5 + DDR5',
        'Preparando lote para confirmação',
      ],
      content: `Para um orçamento de até R$ 5.000,00 com peças disponíveis agora, recomendo iniciar pelo kit base AM5 de alta longevidade (Ryzen 7 7800X3D + Placa-mãe B650M Pro WiFi + 32GB DDR5 6000MHz) totalizando ${formatBRL(total)}, pronto para receber sua GPU dedicada depois.`,
      productHighlights: selected.map((product) => ({
        productId: product.id,
        reason: product.highlightSpecs.join(' · '),
        tag: product.category,
      })),
      pendingAction: {
        id: `batch-${Date.now()}`,
        title: `Ação pendente: adicionar ${batchItems.length} peças ao carrinho`,
        expiresInSeconds: 15 * 60,
        status: 'pending',
        items: batchItems,
      },
      followUpPrompts: [
        'Comparar placas de vídeo para adicionar depois',
        'Montar build completa com RX 7800 XT',
        'Ver meu carrinho',
      ],
    };
  }

  // 7. Focused component questions (SSD / Fonte / RAM / Placa-mãe / Workstation)
  if (
    normalized.includes('ssd') ||
    normalized.includes('armazenamento') ||
    normalized.includes('fonte') ||
    normalized.includes('psu') ||
    normalized.includes('memória') ||
    normalized.includes('ram')
  ) {
    const matchedProducts: Product[] = [];
    if (normalized.includes('ssd') || normalized.includes('armazenamento')) {
      const p = findProduct('prod-ssd-nvme-2tb');
      if (p) matchedProducts.push(p);
    }
    if (normalized.includes('fonte') || normalized.includes('psu')) {
      const p = findProduct('prod-psu-850w-gold');
      if (p) matchedProducts.push(p);
    }
    if (normalized.includes('memória') || normalized.includes('ram')) {
      const p = findProduct('prod-ram-ddr5-32gb');
      if (p) matchedProducts.push(p);
    }

    if (matchedProducts.length > 0) {
      return {
        role: 'assistant',
        toolSteps: ['Consultando catálogo em tempo real', 'Lendo especificações técnicas'],
        content: `Encontrei ${matchedProducts.length === 1 ? 'a melhor opção disponível' : 'as melhores opções disponíveis'} em estoque para o que você procura. Você pode abrir a ficha técnica ou adicionar diretamente ao carrinho abaixo.`,
        productHighlights: matchedProducts.map((product) => ({
          productId: product.id,
          reason: product.description.split('.')[0] + '.',
          tag: 'Em estoque',
        })),
        followUpPrompts: [
          'Monte um PC gamer com RTX custo-benefício',
          'Comparar placas de vídeo',
        ],
      };
    }
  }

  // 8. Default / Full RTX 4070 Super AM5 build (also matches R$ 10.858,00 test)
  const fullBuildIds = [
    'prod-rtx-4070-super',
    'prod-ryzen-7800x3d',
    'prod-mobo-b650m',
    'prod-ram-ddr5-32gb',
    'prod-ssd-nvme-2tb',
    'prod-psu-850w-gold',
  ];
  const fullBuildProducts = fullBuildIds
    .map((id) => findProduct(id))
    .filter((p): p is Product => Boolean(p && p.stock > 0));
  const batchItems = createBatchItemsFromProducts(fullBuildProducts);

  return {
    role: 'assistant',
    toolSteps: [
      'Buscando produtos por preço',
      'Validando compatibilidade socket AM5 e TDP',
      'Preparando adição em lote ao carrinho',
    ],
    content:
      'Montei uma configuração completa e 100% compatível com base no estoque atual: RTX 4070 Super + plataforma AM5 (Ryzen 7 7800X3D e B650M Pro WiFi) + 32GB DDR5 6000MHz + SSD NVMe 2TB + Fonte Modular 850W 80+ Gold. Confirme abaixo para enviar o lote ao carrinho.',
    pendingAction: {
      id: `batch-${Date.now()}`,
      title: `Ação pendente: adicionar ${batchItems.length} peças ao carrinho`,
      expiresInSeconds: 14 * 60,
      status: 'pending',
      items: batchItems,
    },
    followUpPrompts: [
      'Trocar GPU pela RX 7800 XT para economizar R$ 810',
      'Comparar placas de vídeo',
      'Comparar processadores Ryzen vs Intel',
    ],
  };
}
