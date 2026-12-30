import type { ChatSession } from '@/domain/types';

export const INITIAL_CHAT_SESSIONS: ChatSession[] = [
  {
    id: 'session-rtx-build',
    title: 'PC Gamer RTX custo-benefício',
    updatedAt: 'Agora',
    messages: [
      {
        id: 'msg-user-1',
        role: 'user',
        timestamp: '10:22',
        content: 'Monte um PC gamer com uma RTX custo-benefício usando peças em estoque',
      },
      {
        id: 'msg-ai-1',
        role: 'assistant',
        timestamp: '10:22',
        toolSteps: [
          'Buscando produtos por preço',
          'Validando compatibilidade AM5 e DDR5',
          'Preparando lote de 6 peças',
        ],
        content:
          'Encontrei uma configuração completa e 100% compatível com os melhores preços disponíveis em estoque agora. Selecionei a RTX 4070 Super combinada com a plataforma socket AM5 (Ryzen 7 7800X3D + placa-mãe B650M), memória DDR5 de 6000MHz e fonte 850W 80+ Gold com folga térmica e elétrica.',
        pendingAction: {
          id: 'action-rtx-batch-1',
          title: 'Ação pendente: adicionar 6 peças ao carrinho',
          expiresInSeconds: 14 * 60,
          status: 'pending',
          items: [
            {
              productId: 'prod-rtx-4070-super',
              name: 'Placa de Vídeo RTX 4070 Super',
              category: 'GPU',
              image: '/images/gpu_rtx_4070_super.jpg',
              quantity: 1,
              unitPrice: 4500,
              inStock: true,
            },
            {
              productId: 'prod-ryzen-7800x3d',
              name: 'Processador Ryzen 7 7800X3D',
              category: 'CPU',
              image: '/images/cpu_ryzen_7_7800x3d.jpg',
              quantity: 1,
              unitPrice: 2390,
              inStock: true,
            },
            {
              productId: 'prod-mobo-b650m',
              name: 'Placa-mãe B650M Pro WiFi',
              category: 'Placa-mãe',
              image: '/images/mobo_b650m_pro.jpg',
              quantity: 1,
              unitPrice: 1380,
              inStock: true,
            },
            {
              productId: 'prod-ram-ddr5-32gb',
              name: 'Memória DDR5 32GB 6000MHz',
              category: 'Memória RAM',
              image: '/images/ram_ddr5_32gb.jpg',
              quantity: 1,
              unitPrice: 949,
              inStock: true,
            },
            {
              productId: 'prod-ssd-nvme-2tb',
              name: 'SSD NVMe 2TB PCIe 4.0',
              category: 'SSD',
              image: '/images/ssd_nvme_2tb.jpg',
              quantity: 1,
              unitPrice: 890,
              inStock: true,
            },
            {
              productId: 'prod-psu-850w-gold',
              name: 'Fonte Modular 850W 80+ Gold',
              category: 'Fonte',
              image: '/images/psu_850w_gold.jpg',
              quantity: 1,
              unitPrice: 749,
              inStock: true,
            },
          ],
        },
      },
    ],
  },
  {
    id: 'session-ram-ddr5',
    title: 'Comparativo RAM DDR5 32GB',
    updatedAt: 'Ontem',
    messages: [
      {
        id: 'msg-ram-u1',
        role: 'user',
        timestamp: '16:40',
        content: 'Qual memória DDR5 de 32GB vale mais a pena para Ryzen 7000?',
      },
      {
        id: 'msg-ram-a1',
        role: 'assistant',
        timestamp: '16:40',
        toolSteps: ['Buscando produtos por preço', 'Detalhes e specs'],
        content:
          'Para a plataforma AM5 (Ryzen 7000), o ponto ideal de estabilidade e latência é 6000MHz CL30. Temos em estoque o kit Memória DDR5 32GB 6000MHz (2x16GB CL30) por R$ 949,00 com suporte nativo AMD EXPO.',
      },
    ],
  },
  {
    id: 'session-psu-rtx',
    title: 'Fonte ideal para RTX 4070',
    updatedAt: '22/12',
    messages: [
      {
        id: 'msg-psu-u1',
        role: 'user',
        timestamp: '11:15',
        content: 'Qual fonte recomendada para uma RTX 4070 Super com folga para upgrades?',
      },
      {
        id: 'msg-psu-a1',
        role: 'assistant',
        timestamp: '11:15',
        toolSteps: ['Detalhes e specs', 'Buscando produtos por preço'],
        content:
          'A RTX 4070 Super consome 220W de TDP. Embora 650W já atenda, a Fonte Modular 850W 80+ Gold padrão ATX 3.0 (R$ 749,00) entrega cabo nativo 12VHPWR, operação silenciosa e margem segura para futuros upgrades de GPU.',
      },
    ],
  },
];

export const AI_QUICK_SUGGESTIONS: readonly string[] = [
  'Montar PC até R$ 5.000',
  'Comparar placas de vídeo',
  'Ver meu carrinho',
] as const;
