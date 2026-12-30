import type { CartItem, Order } from '@/domain/types';

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    productId: 'prod-rtx-4070-super',
    slug: 'placa-de-video-rtx-4070-super',
    name: 'Placa de Vídeo RTX 4070 Super',
    category: 'GPU',
    image: '/images/gpu_rtx_4070_super.jpg',
    sellerId: 'seller-techcore',
    sellerName: 'TechCore Componentes',
    unitPrice: 4500,
    quantity: 1,
    maxStock: 12,
  },
  {
    productId: 'prod-ssd-nvme-2tb',
    slug: 'ssd-nvme-2tb-pcie-4-0',
    name: 'SSD NVMe 2TB PCIe 4.0',
    category: 'SSD',
    image: '/images/ssd_nvme_2tb.jpg',
    sellerId: 'seller-storage',
    sellerName: 'Storage Brasil',
    unitPrice: 890,
    quantity: 1,
    maxStock: 18,
  },
];

export const INITIAL_CUSTOMER_ORDERS: Order[] = [
  {
    id: 'order-8492',
    code: '#HS-8492',
    createdAt: '24/12/2026',
    status: 'PENDENTE',
    sellerName: 'TechCore Componentes',
    total: 5390,
    items: [
      {
        productId: 'prod-rtx-4070-super',
        productName: 'Placa de Vídeo RTX 4070 Super',
        image: '/images/gpu_rtx_4070_super.jpg',
        quantity: 1,
        unitPrice: 4500,
      },
      {
        productId: 'prod-ssd-nvme-2tb',
        productName: 'SSD NVMe 2TB PCIe 4.0',
        image: '/images/ssd_nvme_2tb.jpg',
        quantity: 1,
        unitPrice: 890,
      },
    ],
  },
  {
    id: 'order-8317',
    code: '#HS-8317',
    createdAt: '18/12/2026',
    status: 'CONFIRMADO',
    sellerName: 'TechCore Componentes',
    total: 2390,
    items: [
      {
        productId: 'prod-ryzen-7800x3d',
        productName: 'Processador Ryzen 7 7800X3D',
        image: '/images/cpu_ryzen_7_7800x3d.jpg',
        quantity: 1,
        unitPrice: 2390,
      },
    ],
  },
  {
    id: 'order-8104',
    code: '#HS-8104',
    createdAt: '05/12/2026',
    status: 'CANCELADO',
    sellerName: 'TechCore Componentes',
    total: 949,
    items: [
      {
        productId: 'prod-ram-ddr5-32gb',
        productName: 'Memória DDR5 32GB 6000MHz',
        image: '/images/ram_ddr5_32gb.jpg',
        quantity: 1,
        unitPrice: 949,
      },
    ],
  },
];

export const INITIAL_SELLER_ORDERS: Order[] = [
  {
    id: 'seller-order-8492',
    code: '#HS-8492',
    createdAt: '24/12/2026',
    status: 'PENDENTE',
    sellerName: 'TechCore Componentes',
    total: 4500,
    items: [
      {
        productId: 'prod-rtx-4070-super',
        productName: 'Placa de Vídeo RTX 4070 Super',
        image: '/images/gpu_rtx_4070_super.jpg',
        quantity: 1,
        unitPrice: 4500,
      },
    ],
  },
  {
    id: 'seller-order-8485',
    code: '#HS-8485',
    createdAt: '23/12/2026',
    status: 'PENDENTE',
    sellerName: 'TechCore Componentes',
    total: 3339,
    items: [
      {
        productId: 'prod-ryzen-7800x3d',
        productName: 'Processador Ryzen 7 7800X3D',
        image: '/images/cpu_ryzen_7_7800x3d.jpg',
        quantity: 1,
        unitPrice: 2390,
      },
      {
        productId: 'prod-ram-ddr5-32gb',
        productName: 'Memória DDR5 32GB 6000MHz',
        image: '/images/ram_ddr5_32gb.jpg',
        quantity: 1,
        unitPrice: 949,
      },
    ],
  },
  {
    id: 'seller-order-8471',
    code: '#HS-8471',
    createdAt: '22/12/2026',
    status: 'PENDENTE',
    sellerName: 'TechCore Componentes',
    total: 1380,
    items: [
      {
        productId: 'prod-mobo-b650m',
        productName: 'Placa-mãe B650M Pro WiFi',
        image: '/images/mobo_b650m_pro.jpg',
        quantity: 1,
        unitPrice: 1380,
      },
    ],
  },
  {
    id: 'seller-order-8401',
    code: '#HS-8401',
    createdAt: '18/12/2026',
    status: 'CONFIRMADO',
    sellerName: 'TechCore Componentes',
    total: 2390,
    items: [
      {
        productId: 'prod-ryzen-7800x3d',
        productName: 'Processador Ryzen 7 7800X3D',
        image: '/images/cpu_ryzen_7_7800x3d.jpg',
        quantity: 1,
        unitPrice: 2390,
      },
    ],
  },
  {
    id: 'seller-order-8390',
    code: '#HS-8390',
    createdAt: '14/12/2026',
    status: 'CONFIRMADO',
    sellerName: 'TechCore Componentes',
    total: 749,
    items: [
      {
        productId: 'prod-psu-850w-gold',
        productName: 'Fonte Modular 850W 80+ Gold',
        image: '/images/psu_850w_gold.jpg',
        quantity: 1,
        unitPrice: 749,
      },
    ],
  },
];
