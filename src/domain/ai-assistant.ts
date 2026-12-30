import type {
  CartItem,
  ChatMessage,
  PendingBatchItem,
  Product,
} from './types';
import { calculateCartSummary } from './cart';
import { formatBRL } from './formatters';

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

export interface LocalAssistantReplyInput {
  prompt: string;
  catalog: readonly Product[];
  cartItems: readonly CartItem[];
}

export function buildLocalAssistantReply({
  prompt,
  catalog,
  cartItems,
}: LocalAssistantReplyInput): Omit<ChatMessage, 'id' | 'timestamp'> {
  const normalized = prompt.trim().toLowerCase();

  if (normalized.includes('carrinho')) {
    const summary = calculateCartSummary(cartItems);
    if (summary.totalItems === 0) {
      return {
        role: 'assistant',
        toolSteps: ['Consultando carrinho atual'],
        content:
          'Seu carrinho está vazio no momento. Posso sugerir uma build completa em estoque ou comparar placas de vídeo para você começar.',
      };
    }

    const lines = cartItems
      .map((item) => `${item.name} (${item.quantity}x — ${formatBRL(item.unitPrice * item.quantity)})`)
      .join(', ');

    return {
      role: 'assistant',
      toolSteps: ['Consultando carrinho atual'],
      content: `Seu carrinho possui ${summary.totalItems} ${summary.totalItems === 1 ? 'item' : 'itens'}: ${lines}. Subtotal atual: ${formatBRL(summary.subtotal)}. A finalização do pagamento é feita diretamente na tela de Carrinho & Checkout.`,
    };
  }

  if (normalized.includes('comparar') || normalized.includes('placa de vídeo') || normalized.includes('gpu')) {
    const gpus = catalog.filter((product) => product.category === 'GPU');
    if (gpus.length >= 2) {
      const [first, second] = gpus;
      return {
        role: 'assistant',
        toolSteps: ['Buscando produtos por preço', 'Analisando especificações técnicas'],
        content: `Comparativo em estoque: a ${first.name} (${formatBRL(first.price)}) entrega ${first.highlightSpecs.join(', ')} com foco em DLSS 3.5 e eficiência de 220W; já a ${second.name} (${formatBRL(second.price)}) oferece ${second.highlightSpecs.join(', ')} por ${formatBRL(Math.abs(first.price - second.price))} a menos, com 16GB de VRAM para texturas pesadas em 1440p.`,
      };
    }
  }

  if (normalized.includes('5.000') || normalized.includes('5000') || normalized.includes('econômic')) {
    const kitIds = ['prod-ryzen-7800x3d', 'prod-mobo-b650m', 'prod-ram-ddr5-32gb'];
    const selected = kitIds
      .map((id) => catalog.find((p) => p.id === id))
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
      pendingAction: {
        id: `batch-${Date.now()}`,
        title: `Ação pendente: adicionar ${batchItems.length} peças ao carrinho`,
        expiresInSeconds: 15 * 60,
        status: 'pending',
        items: batchItems,
      },
    };
  }

  const fullBuildIds = [
    'prod-rtx-4070-super',
    'prod-ryzen-7800x3d',
    'prod-mobo-b650m',
    'prod-ram-ddr5-32gb',
    'prod-ssd-nvme-2tb',
    'prod-psu-850w-gold',
  ];
  const fullBuildProducts = fullBuildIds
    .map((id) => catalog.find((p) => p.id === id))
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
  };
}
