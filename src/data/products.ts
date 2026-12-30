import type { Product } from '@/domain/types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-rtx-4070-super',
    slug: 'placa-de-video-rtx-4070-super',
    name: 'Placa de Vídeo RTX 4070 Super',
    category: 'GPU',
    price: 4500,
    stock: 12,
    sellerId: 'seller-techcore',
    sellerName: 'TechCore Componentes',
    createdAt: '14/11/2026',
    description:
      'Equipada com arquitetura Ada Lovelace, 12GB de memória GDDR6X de alta largura de banda e sistema de arrefecimento dual fan silencioso. Projetada para renderização 3D, fluxos de trabalho criativos e jogos em 1440p com eficiência térmica e consumo controlado de 220W.',
    highlightSpecs: ['12GB GDDR6X', 'PCIe 4.0', 'Dual Fan'],
    specs: [
      { id: 'spec-gpu-1', key: 'Memória', value: '12GB GDDR6X' },
      { id: 'spec-gpu-2', key: 'Interface', value: 'PCIe 4.0 x16' },
      { id: 'spec-gpu-3', key: 'Barramento', value: '192-bit' },
      { id: 'spec-gpu-4', key: 'TDP', value: '220W' },
      { id: 'spec-gpu-5', key: 'Ray Tracing', value: 'Sim (3ª Geração)' },
      { id: 'spec-gpu-6', key: 'DLSS', value: '3.5 com Frame Generation' },
    ],
    images: [
      {
        src: '/images/gpu_rtx_4070_super.jpg',
        alt: 'Placa de Vídeo RTX 4070 Super — Vista principal',
      },
      {
        src: '/images/gpu_rtx_4070_super_back.jpg',
        alt: 'Placa de Vídeo RTX 4070 Super — Backplate em alumínio',
      },
      {
        src: '/images/gpu_rtx_4070_super_ports.jpg',
        alt: 'Placa de Vídeo RTX 4070 Super — Conectores de vídeo',
      },
      {
        src: '/images/gpu_rtx_4070_super_side.jpg',
        alt: 'Placa de Vídeo RTX 4070 Super — Perfil lateral',
      },
    ],
  },
  {
    id: 'prod-ryzen-7800x3d',
    slug: 'processador-ryzen-7-7800x3d',
    name: 'Processador Ryzen 7 7800X3D',
    category: 'CPU',
    price: 2390,
    stock: 7,
    sellerId: 'seller-techcore',
    sellerName: 'TechCore Componentes',
    createdAt: '09/11/2026',
    description:
      'Processador AMD Ryzen 7 com tecnologia 3D V-Cache de 96MB L3 para plataforma AM5. Entrega latência mínima e altíssima eficiência energética em cargas competitivas e compilação.',
    highlightSpecs: ['AM5', '8 Núcleos', '96MB L3'],
    specs: [
      { id: 'spec-cpu1-1', key: 'Socket', value: 'AM5' },
      { id: 'spec-cpu1-2', key: 'Núcleos / Threads', value: '8 / 16' },
      { id: 'spec-cpu1-3', key: 'Cache L3', value: '96MB 3D V-Cache' },
      { id: 'spec-cpu1-4', key: 'Clock Boost', value: 'Até 5.0 GHz' },
      { id: 'spec-cpu1-5', key: 'TDP', value: '120W' },
    ],
    images: [
      {
        src: '/images/cpu_ryzen_7_7800x3d.jpg',
        alt: 'Processador Ryzen 7 7800X3D',
      },
    ],
  },
  {
    id: 'prod-ssd-nvme-2tb',
    slug: 'ssd-nvme-2tb-pcie-4-0',
    name: 'SSD NVMe 2TB PCIe 4.0',
    category: 'SSD',
    price: 890,
    stock: 18,
    sellerId: 'seller-storage',
    sellerName: 'Storage Brasil',
    createdAt: '28/10/2026',
    description:
      'Unidade de armazenamento M.2 2280 PCIe Gen4 x4 com leitura sequencial de até 7000 MB/s e controlador de baixo aquecimento para sistemas de trabalho e jogos.',
    highlightSpecs: ['2TB', '7000 MB/s', 'M.2 2280'],
    specs: [
      { id: 'spec-ssd-1', key: 'Capacidade', value: '2TB' },
      { id: 'spec-ssd-2', key: 'Interface', value: 'PCIe 4.0 x4 NVMe 2.0' },
      { id: 'spec-ssd-3', key: 'Leitura Sequencial', value: '7000 MB/s' },
      { id: 'spec-ssd-4', key: 'Formato', value: 'M.2 2280' },
    ],
    images: [
      {
        src: '/images/ssd_nvme_2tb.jpg',
        alt: 'SSD NVMe 2TB PCIe 4.0',
      },
    ],
  },
  {
    id: 'prod-ram-ddr5-32gb',
    slug: 'memoria-ddr5-32gb-6000mhz',
    name: 'Memória DDR5 32GB 6000MHz',
    category: 'Memória RAM',
    price: 949,
    stock: 3,
    sellerId: 'seller-techcore',
    sellerName: 'TechCore Componentes',
    createdAt: '02/11/2026',
    description:
      'Kit dual-channel 2x16GB DDR5 com perfil EXPO/XMP de 6000MHz e latência baixa CL30. Dissipador de alumínio anodizado de perfil baixo compatível com air coolers robustos.',
    highlightSpecs: ['2x16GB', '6000MHz', 'CL30'],
    specs: [
      { id: 'spec-ram-1', key: 'Capacidade', value: '32GB (2x16GB)' },
      { id: 'spec-ram-2', key: 'Frequência', value: '6000MHz DDR5' },
      { id: 'spec-ram-3', key: 'Latência', value: 'CL30-36-36-76' },
      { id: 'spec-ram-4', key: 'Perfis', value: 'AMD EXPO / Intel XMP 3.0' },
    ],
    images: [
      {
        src: '/images/ram_ddr5_32gb.jpg',
        alt: 'Memória DDR5 32GB 6000MHz',
      },
    ],
  },
  {
    id: 'prod-mobo-b650m',
    slug: 'placa-mae-b650m-pro-wifi',
    name: 'Placa-mãe B650M Pro WiFi',
    category: 'Placa-mãe',
    price: 1380,
    stock: 9,
    sellerId: 'seller-techcore',
    sellerName: 'TechCore Componentes',
    createdAt: '21/10/2026',
    description:
      'Placa-mãe Micro-ATX socket AM5 com VRM de 12+2 fases, suporte a memória DDR5 até 7200MHz (OC), dois slots M.2 PCIe 4.0 e conectividade integrada Wi-Fi 6E + LAN 2.5G.',
    highlightSpecs: ['AM5', 'Micro-ATX', 'Wi-Fi 6E'],
    specs: [
      { id: 'spec-mobo-1', key: 'Socket', value: 'AM5' },
      { id: 'spec-mobo-2', key: 'Chipset', value: 'AMD B650' },
      { id: 'spec-mobo-3', key: 'Formato', value: 'Micro-ATX' },
      { id: 'spec-mobo-4', key: 'Memória', value: '4x DDR5 até 192GB' },
      { id: 'spec-mobo-5', key: 'Rede sem fio', value: 'Wi-Fi 6E + Bluetooth 5.3' },
    ],
    images: [
      {
        src: '/images/mobo_b650m_pro.jpg',
        alt: 'Placa-mãe B650M Pro WiFi',
      },
    ],
  },
  {
    id: 'prod-psu-850w-gold',
    slug: 'fonte-modular-850w-80-gold',
    name: 'Fonte Modular 850W 80+ Gold',
    category: 'Fonte',
    price: 749,
    stock: 14,
    sellerId: 'seller-techcore',
    sellerName: 'TechCore Componentes',
    createdAt: '15/10/2026',
    description:
      'Fonte de alimentação totalmente modular padrão ATX 3.0 com cabo nativo 12VHPWR, certificação 80 Plus Gold, capacitores japoneses 105°C e ventoinha zero-RPM silenciosa.',
    highlightSpecs: ['850W', '80+ Gold', 'ATX 3.0'],
    specs: [
      { id: 'spec-psu-1', key: 'Potência', value: '850W' },
      { id: 'spec-psu-2', key: 'Certificação', value: '80 Plus Gold' },
      { id: 'spec-psu-3', key: 'Padrão', value: 'ATX 3.0 / PCIe 5.0' },
      { id: 'spec-psu-4', key: 'Cabeamento', value: 'Full Modular' },
    ],
    images: [
      {
        src: '/images/psu_850w_gold.jpg',
        alt: 'Fonte Modular 850W 80+ Gold',
      },
    ],
  },
  {
    id: 'prod-rx-7800-xt',
    slug: 'placa-de-video-rx-7800-xt',
    name: 'Placa de Vídeo RX 7800 XT',
    category: 'GPU',
    price: 3690,
    stock: 2,
    sellerId: 'seller-techcore',
    sellerName: 'TechCore Componentes',
    createdAt: '10/10/2026',
    description:
      'Placa de vídeo RDNA 3 com 16GB de memória GDDR6 e refrigeração triple fan. Excelente relação desempenho por real para 1440p nativo e projetos com grande uso de VRAM.',
    highlightSpecs: ['16GB GDDR6', 'PCIe 4.0', 'Triple Fan'],
    specs: [
      { id: 'spec-gpu2-1', key: 'Memória', value: '16GB GDDR6' },
      { id: 'spec-gpu2-2', key: 'Interface', value: 'PCIe 4.0 x16' },
      { id: 'spec-gpu2-3', key: 'Barramento', value: '256-bit' },
      { id: 'spec-gpu2-4', key: 'TDP', value: '263W' },
    ],
    images: [
      {
        src: '/images/gpu_rx_7800_xt.jpg',
        alt: 'Placa de Vídeo RX 7800 XT',
      },
    ],
  },
  {
    id: 'prod-i7-14700k',
    slug: 'processador-core-i7-14700k',
    name: 'Processador Core i7-14700K',
    category: 'CPU',
    price: 2650,
    stock: 6,
    sellerId: 'seller-techcore',
    sellerName: 'TechCore Componentes',
    createdAt: '05/10/2026',
    description:
      'Arquitetura híbrida de 20 núcleos (8 Performance + 12 Efficient) e 28 threads atingindo até 5.6 GHz em Turbo Boost, ideal para edição de vídeo, compilação e multitarefa intensa.',
    highlightSpecs: ['LGA 1700', '20 Núcleos', '5.6 GHz'],
    specs: [
      { id: 'spec-cpu2-1', key: 'Socket', value: 'LGA 1700' },
      { id: 'spec-cpu2-2', key: 'Núcleos / Threads', value: '20 (8P + 12E) / 28' },
      { id: 'spec-cpu2-3', key: 'Clock Boost', value: 'Até 5.6 GHz' },
      { id: 'spec-cpu2-4', key: 'Cache Inteligente', value: '33MB' },
    ],
    images: [
      {
        src: '/images/cpu_core_i7_14700k.jpg',
        alt: 'Processador Core i7-14700K',
      },
    ],
  },
];

export const CATALOG_TOTAL_ADVERTISED_COUNT = 24;
